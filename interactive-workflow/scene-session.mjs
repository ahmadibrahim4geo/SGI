import {randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {CAMERA_PREFERENCE_FIELDS, freshScene, clone, mutate, normalize, OBSERVER_SIDES, readScene, reopenDrawing, setObserverSide, validate, validateTerrain} from './camera-model.mjs';
import {isProtected, makeRequest, requestReadiness, routeFor, SCOPES_BY_OPERATION, screenPixels, targetAsset} from './scene-request.mjs';
import {bindingConstraints, contractPath, equivalent, makeConstraint, reviseConstraints} from './scene-constraints.mjs';
import {buildBrief} from './scene-brief.mjs';
import {evaluateRendition, executionPreflight, inspectImage} from './scene-execution.mjs';
import {VALLEY_MODEL,referenceValleyScene,turnValleyObserver} from './reference-valley.mjs';

const nativeGISFormats={
  GTiff:'GeoTIFF', GeoJSON:'GeoJSON', GPKG:'GeoPackage', OpenFileGDB:'File Geodatabase',
  'ESRI Shapefile':'Shapefile', 'Shapefile ZIP':'Shapefile ZIP',
};

function bindGISInventory(input,request){
  let terrain;
  for(const dataset of input.gis_inventory?.datasets??[]){
    if(!Object.hasOwn(nativeGISFormats,dataset.format))continue;
    const role=input.gis_roles?.[dataset.name]??(dataset.terrain?'elevation-guide':dataset.layers?.length?'vector-guide':null);
    if(!role)continue;
    const single=dataset.layers?.length===1?dataset.layers[0]:dataset.raster;
    const crs=single?.crs?.authority??single?.crs?.name;
    request.assets.push({
      id:randomUUID(), name:dataset.name, role, gis_format:nativeGISFormats[dataset.format],
      gis_status:dataset.terrain||dataset.layers?.some(layer=>layer.preview?.length)?'previewed':'inspected',
      ...(crs?{crs}:{}), ...(single?.extent?{extent:single.extent}:{}),
      ...(single?.crs?{gis_horizontal_units:single.crs.horizontal_units??null}:{}),
      ...(dataset.raster?{gis_raster:dataset.raster}:{}),
      ...(dataset.layers?.length?{gis_layers:dataset.layers.map(layer=>({
        name:layer.layer_name,geometry:layer.geometry,crs:layer.crs?.authority??layer.crs?.name??null,
        preview_limited:layer.preview_limited
      }))}:{})
    });
    if(role==='elevation-guide'&&dataset.terrain){
      if(terrain)throw Error('Choose one DEM for the active camera preview');
      terrain=dataset.terrain;
    }
  }
  return terrain;
}

// Project the requested values into the bounded visual guide where possible. The
// recorded contract keeps the original values even when the guide cannot show them.
function projectCamera(scene,requested) {
  const preview={...scene.camera};
  const unrepresented=[];
  if (Number.isFinite(requested.horizontal_fov_deg)&&requested.left_offset_deg===undefined&&requested.right_offset_deg===undefined){
    requested={...requested,left_offset_deg:requested.horizontal_fov_deg/2,right_offset_deg:requested.horizontal_fov_deg/2};
  }
  if(requested.fov_mode===undefined&&Number.isFinite(requested.left_offset_deg)&&Number.isFinite(requested.right_offset_deg)&&
      requested.left_offset_deg!==requested.right_offset_deg) preview.fov_mode='independent';
  for(const [key,value] of Object.entries(requested)){
    if(!CAMERA_PREFERENCE_FIELDS.includes(key)||['left_offset_deg','right_offset_deg','fov_mode','anchor_mode','locked_aim','east_m','north_m'].includes(key)) continue;
    const before=preview[key];
    preview[key]=value;
    try { validate({...scene,camera:preview,request:undefined}); }
    catch { preview[key]=before; unrepresented.push(key); }
  }
  const coupled=['left_offset_deg','right_offset_deg','fov_mode','anchor_mode','locked_aim','east_m','north_m'];
  for(const key of coupled) if(Object.hasOwn(requested,key)) preview[key]=requested[key];
  try{validate({...scene,camera:preview,request:undefined});scene.camera=preview;}
  catch {
    for (const key of coupled) {
      if(Object.hasOwn(requested,key)) unrepresented.push(key);
      if(Object.hasOwn(scene.camera,key)) preview[key]=scene.camera[key]; else delete preview[key];
    }
    scene.camera=preview;
  }
  scene.preview_limits=unrepresented;
}

const contractValues=(scene,prefix)=>Object.fromEntries(scene.request.constraints
  .filter(c=>c.resolution==='active'&&c.operator==='eq'&&c.path.startsWith(prefix+'.')&&c.strength!=='default')
  .sort((a,b)=>Number(a.strength==='hard')-Number(b.strength==='hard'))
  .map(c=>[c.path.slice(prefix.length+1),c.value]));

const storedField = path => ({
  'scene.subject':['brief','subject'],'scene.purpose':['brief','purpose'],'text.labels':['request','labels'],
  'output.width_px':['brief','width_px'],'output.height_px':['brief','height_px'],'output.format':['brief','format'],
  'scope.spatial':['request','spatial_scope'],
  'style.id':['style','style_id'],'style.realism_percent':['style','realism_percent'],
  'representation.type':['representation','type'],
})[path];

function setStoredChoice(scene,path,value) {
  const field=storedField(path);
  if (!field) return;
  const [section,key]=field;
  if (section==='brief'&&key==='format'&&!['png','jpeg','webp'].includes(value)) return;
  scene[section][key]=value;
}

export function prepareSession(input, catalog) {
  const scene=freshScene(input.project_id??randomUUID());
  const requestedOperation=input.request?.operation??input.operation??'new-scene';
  const operation=requestedOperation==='protected-map'?'content-edit':requestedOperation;
  const request=scene.request={...makeRequest(operation),...clone(input.request??{}),operation,
    candidate:null,art:null,legacy_art:null};
  request.edit_scopes=input.request?.edit_scopes??SCOPES_BY_OPERATION[operation]??[];
  request.user_request=input.user_request??request.user_request;
  request.task=input.task??request.task;
  scene.dialogue.mode=input.mode??(input.camera?'expert':'quick');
  const inventoryTerrain=bindGISInventory(input,request);
  const terrain=input.terrain??inventoryTerrain;
  if(input.reference_model===VALLEY_MODEL){
    if(terrain||request.assets.length||request.operation!=='new-scene')throw Error('The reference valley is a separate illustrative scene');
    referenceValleyScene(scene,'Reference valley');
  }
  const source=targetAsset(scene);
  const map=isProtected(scene);
  request.input_route??=routeFor(request,map);
  request.original_asset_id??=source?.id??null;
  if(map||request.assets.some(asset=>asset.role==='study-area')) request.spatial_scope='bounded';
  const output=input.screen_size?screenPixels(input.screen_size,input.orientation):{};
  let recorded=clone(request.constraints);
  const add=(path,value,options={})=>{
    if(value===undefined||value===null||value===''||recorded.some(c=>c.path===path&&c.operator==='eq'&&
        c.resolution==='active'&&c.strength==='hard'&&equivalent(c.value,value)))return;
    const id=path.length<=80&&!recorded.some(c=>c.id===path)?path:randomUUID();
    recorded.push(makeConstraint(path,value,{id,...options}));
  };
  for(const [key,value] of Object.entries(output)) add('output.'+key,value);
  for(const [key,value] of Object.entries(input.brief??{})){
    add(['subject','purpose'].includes(key)?'scene.'+key:'output.'+key,value);
  }
  add('text.labels',request.labels);
  add('style.id',input.style?.style_id);
  add('style.realism_percent',input.style?.realism_percent);
  add('representation.type',input.representation?.type);
  for(const [key,value] of Object.entries(input.representation??{})) if(key!=='type') add('representation.'+key,value);
  if(input.target) add('scene.target',input.target);
  const camera=clone(input.camera??{});
  if(input.observer_side){
    if(!Object.hasOwn(OBSERVER_SIDES,input.observer_side)) throw Error('Choose a compass side for the observer');
    const from=OBSERVER_SIDES[input.observer_side];
    add('camera.observer_bearing_from_aim_deg',from,{unit:'deg'});
    if(camera.azimuth_deg===undefined&&camera.gaze_bearing_deg===undefined) {
      add('camera.azimuth_deg',normalize(from+180),{unit:'deg',origin:'inferred'});
      add('camera.anchor_mode','target_locked',{origin:'inferred'});
    }
  }
  for(const [key,value] of Object.entries(camera)){
    const angle=['azimuth_deg','observer_bearing_from_aim_deg','gaze_bearing_deg'].includes(key);
    add('camera.'+(key==='gaze_bearing_deg'?'azimuth_deg':key),angle&&Number.isFinite(value)?normalize(value):value,
      key.endsWith('_deg')?{unit:'deg'}:key.endsWith('_m')?{unit:'m'}:{});
  }
  request.constraints=recorded;
  scene.brief={...scene.brief,...output,...input.brief};
  if (source?.width_px) {
    scene.brief.width_px=source.width_px;
    scene.brief.height_px=source.height_px;
  }
  if (terrain) {
    scene.terrain=validateTerrain(terrain);
    scene.terrain_seed=null;
    scene.scene_type='data-guided';
    const {span_m:span}=scene.terrain;
    Object.assign(scene.camera,{horizontal_distance_m:Math.round(span*.26),view_range_m:Math.round(span*.40),height_agl_m:Math.round(span*.18)});
  }
  if(input.target) scene.target={...scene.target,...input.target};
  if(input.style) scene.style={realism_percent:input.style.style_id==='adjustable-realism'?catalog.defaults.realism_level:null,...input.style};
  if(input.representation) scene.representation={...scene.representation,...input.representation};
  const ordered=recorded.slice().sort((a,b)=>Number(a.strength==='hard')-Number(b.strength==='hard'));
  for(const constraint of ordered) if(constraint.resolution==='active'&&constraint.operator==='eq'&&constraint.origin!=='demo-only')
    setStoredChoice(scene,constraint.path,constraint.value);
  if(scene.style.style_id==='adjustable-realism') scene.style.realism_percent??=catalog.defaults.realism_level;
  if(map) {
    request.spatial_scope='bounded';
    scene.representation={...scene.representation,type:'plan-view',companion:null};
    scene.brief.format='png';
  }
  const requestedCamera=contractValues(scene,'camera');
  projectCamera(scene,requestedCamera);
  scene.camera_choices=CAMERA_PREFERENCE_FIELDS.filter(key=>Object.hasOwn(requestedCamera,key));
  return readScene(scene,catalog);
}

const scopeForPath=path=>{
  const group=path.split('.')[0];
  if(group==='camera') return 'camera';
  if(['style','palette'].includes(group)) return 'style';
  if(group==='output') return 'output';
  return 'content';
};

export function applyDelta(current, delta, catalog) {
  const scene=readScene(current,catalog);
  if(!scene.request||delta.base_revision!==scene.dialogue.revision)throw Error('Stale scene revision');
  const scopes=SCOPES_BY_OPERATION[delta.operation];
  if(!scopes||delta.operation==='new-scene') throw Error('Choose a supported edit operation');
  const requestedScopes=delta.edit_scopes??(delta.operation==='compound-edit'?[]:scopes);
  const paths=delta.allowed_paths??[];
  const changes=delta.constraints??[];
  if(!Array.isArray(requestedScopes)||!requestedScopes.length||requestedScopes.some(scope=>!scopes.includes(scope))||
      (delta.operation!=='compound-edit'&&requestedScopes.length!==scopes.length)||
      !Array.isArray(paths)||!Array.isArray(changes)||!paths.every(path=>typeof path==='string'&&contractPath.test(path)&&
      requestedScopes.includes(scopeForPath(path)))||changes.some(c=>!paths.includes(c.path))||
      (Object.hasOwn(delta,'science')&&!paths.includes('science.graph'))||
      (Object.hasOwn(delta,'output_transform')&&!paths.includes('output.transform'))) throw Error('Change outside the authorized edit paths');
  const updated=mutate(scene,next=>{
    if(next.request.art&&!isProtected(scene)) next.request.target_asset_id=next.request.art.asset_id;
    next.request.original_asset_id??=next.request.target_asset_id;
    if(next.request.target_asset_id||next.request.operation!=='new-scene'){
      next.request.operation=delta.operation;
      next.request.edit_scopes=requestedScopes;
    }
    next.request.constraints=reviseConstraints(scene.request.constraints,changes,scene.dialogue.revision);
    next.request.candidate=null;
    next.request.mask_review=null;
    if(Object.hasOwn(delta,'science')) next.request.science=clone(delta.science);
    if(Object.hasOwn(delta,'output_transform')) next.request.output_transform=delta.output_transform;
    const changedPaths=changes.map(c=>c.path);
    if(Object.hasOwn(delta,'science')) changedPaths.push('science.graph');
    if(Object.hasOwn(delta,'output_transform')) changedPaths.push('output.transform');
    next.dialogue.delta={operation:delta.operation,user_request:delta.user_request??'',changed_paths:[...new Set(changedPaths)],allowed_paths:paths,
      inherited_constraints:bindingConstraints(next.request.constraints).filter(c=>!changedPaths.includes(c.path)).map(c=>c.id)};
    for(const c of changes) if((c.operator==='eq'||c.operator===undefined)&&(!c.resolution||c.resolution==='active'))
      setStoredChoice(next,c.path,c.value);
    if(next.style.style_id!=='adjustable-realism') next.style.realism_percent=null;
    else next.style.realism_percent??=catalog.defaults.realism_level;
    if(changes.some(c=>c.path.startsWith('camera.'))) {
      const requested=contractValues(next,'camera');
      projectCamera(next,requested);
      next.camera_choices=CAMERA_PREFERENCE_FIELDS.filter(key=>Object.hasOwn(requested,key));
    }
  });
  const readiness=requestReadiness(updated);
  if(readiness.status==='CONFLICT') throw Error(readiness.reasons.map(item=>item.reason).join(' '));
  return readScene(updated,catalog);
}

export function mergeStudio(current, returned, catalog) {
  let source=readScene(current,catalog);
  const reviewed=readScene(returned,catalog);
  if (!source.request || source.project_id!==reviewed.project_id || returned.studio_base_revision!==source.dialogue.revision)
    throw Error('Studio choices belong to a different or stale scene');
  if (reviewed.approval.status!=='approved' || reviewed.dialogue.revision<source.dialogue.revision)
    throw Error('Review the current studio choices before applying them');
  if(reviewed.reference_model&&!source.reference_model)throw Error('The reference valley belongs to a separate scene');
  if (source.request.art && reviewed.request?.operation==='camera-only' &&
      reviewed.request.target_asset_id===source.request.art.asset_id &&
      reviewed.request.target_asset_id!==source.request.target_asset_id) source=reopenDrawing(source);
  const beforeAssets=source.request.assets;
  const afterAssets=reviewed.request?.assets??[];
  const additions=afterAssets.slice(beforeAssets.length);
  const expandedScope=additions.some(asset=>asset.role==='study-area')?'bounded':source.request.spatial_scope;
  const expandedRoute=routeFor({...source.request,assets:afterAssets},isProtected(source));
  if (afterAssets.length<beforeAssets.length||additions.some(asset=>!asset.gis_format)||
      !equivalent({...source.request,assets:[...beforeAssets,...additions],spatial_scope:expandedScope,input_route:expandedRoute},
        {...reviewed.request,input_route:expandedRoute}))
    throw Error('The studio copy has different source bindings; resolve them using the current conversation');
  const fixedView=isProtected(source)||source.request.operation==='style-only';
  const viewOnly=source.request.operation==='camera-only';
  const scopes=source.request.edit_scopes;
  const editable=scope=>source.request.operation==='new-scene'||scopes.includes(scope);
  const changes=[];
  const ignored=[];
  const compare=(path,before,after,allowed=editable(scopeForPath(path)))=>{
    if(equivalent(before,after)) return;
    if(!allowed) {ignored.push(path);return;}
    if(after!==undefined&&after!==null&&after!=='') changes.push(changeChoice(source,path,after));
  };
  for(const key of ['subject','purpose']) compare('scene.'+key,source.brief[key],reviewed.brief[key]);
  for(const key of ['width_px','height_px','format']) compare('output.'+key,source.brief[key],reviewed.brief[key],!targetAsset(source)&&editable('output'));
  compare('style.id',source.style.style_id,reviewed.style.style_id,editable('style')||isProtected(source));
  compare('style.realism_percent',source.style.realism_percent,reviewed.style.realism_percent,editable('style')||isProtected(source));
  for(const key of Object.keys(reviewed.representation))
    compare('representation.'+key,source.representation[key],reviewed.representation[key],!fixedView&&!viewOnly&&editable('content'));
  const metricGuide=Boolean(source.terrain||source.reference_model);
  for(const key of CAMERA_PREFERENCE_FIELDS) {
    if(!metricGuide&&['east_m','north_m','locked_aim'].includes(key))continue;
    compare('camera.'+key,source.camera[key],reviewed.camera[key],!fixedView&&editable('camera'));
  }
  const changedAngle=changes.find(c=>c.path==='camera.azimuth_deg');
  const observer=source.request.constraints.find(c=>c.path==='camera.observer_bearing_from_aim_deg'&&c.resolution==='active');
  if(changedAngle&&observer&&reviewed.camera.anchor_mode==='target_locked') changes.push(changeChoice(source,observer.path,normalize(changedAngle.value+180)));
  const approved=mutate(source, next=>{
    next.request.assets.push(...additions);
    next.request.spatial_scope=expandedScope;
    next.request.input_route=expandedRoute;
    next.brief={...next.brief,...reviewed.brief};
    if (source.request.operation==='style-only' || viewOnly) {
      next.brief.subject=source.brief.subject;
      next.brief.purpose=source.brief.purpose;
    }
    if (fixedView || viewOnly) {
      next.brief.width_px=source.brief.width_px;
      next.brief.height_px=source.brief.height_px;
    }
    if(isProtected(source))next.brief.format='png';
    if (editable('style')||isProtected(source)) next.style=reviewed.style;
    if (!fixedView&&editable('camera')) {
      if(!reviewed.reference_model)delete next.reference_model;
      next.camera=reviewed.camera;
      next.camera_choices=[...new Set([...(source.camera_choices??[]),...(reviewed.camera_choices??[]),
        ...CAMERA_PREFERENCE_FIELDS.filter(key=>!equivalent(source.camera[key],reviewed.camera[key]))])];
      next.preview_limits=source.preview_limits?.filter(key=>!changes.some(change=>change.path==='camera.'+key))??[];
      if(!viewOnly) next.target=reviewed.target;
    }
    if (!fixedView&&editable('content')) {
      if(reviewed.terrain){
        next.terrain=reviewed.terrain;
        next.scene_type='data-guided';next.terrain_seed=null;
      }
      next.representation=reviewed.representation;
    }
    for(const key of ['subject','purpose','width_px','height_px','format']){
      const path=(['subject','purpose'].includes(key)?'scene.':'output.')+key;
      if(ignored.includes(path)) next.brief[key]=source.brief[key];
    }
    if(changes.length||additions.length) {
      next.request.constraints=reviseConstraints(source.request.constraints,changes,source.dialogue.revision);
      next.request.mask_review=null;
      next.request.candidate=null;
    }
    next.dialogue.delta={changed_paths:changes.map(c=>c.path),allowed_paths:changes.map(c=>c.path),
      inherited_constraints:bindingConstraints(next.request.constraints).filter(c=>!changes.some(change=>change.path===c.path)).map(c=>c.id),
      ignored_paths:ignored};
  });
  const unchanged=['request','brief','camera','camera_choices','target','style','representation','terrain','reference_model'].every(key=>
    JSON.stringify(source[key])===JSON.stringify(approved[key]));
  approved.dialogue.revision=unchanged?source.dialogue.revision:Math.max(approved.dialogue.revision,reviewed.dialogue.revision);
  if(unchanged) {
    approved.dialogue={...source.dialogue,...(ignored.length?{ignored_paths:ignored}:{})};
  }
  approved.approval={status:'approved',revision:approved.dialogue.revision};
  const readiness=requestReadiness(approved);
  if(readiness.status==='CONFLICT') throw Error(readiness.reasons.map(item=>item.reason).join(' '));
  return readScene(approved,catalog);
}

export function recordRendition(current, asset, catalog, options={}) {
  const scene=readScene(current,catalog);
  if(!scene.request) throw Error('A drawing session is required');
  const stored=scene.request.assets.find(input=>input.id===asset.id);
  if(stored&&(stored.role!=='rendition'||stored.id!==scene.request.candidate?.asset_id||
      stored.id===scene.request.art?.asset_id||scene.request.candidate?.revision!==scene.dialogue.revision))
    throw Error('Give the rendition a new asset ID');
  const acceptance=evaluateRendition(scene,asset,buildBrief(scene,catalog),options);
  if(stored?.sha256&&stored.sha256!==acceptance.artifact_sha256) throw Error('Candidate bytes changed; give the rendition a new asset ID');
  const measurement=acceptance.measurement;
  const candidate={...asset,role:'rendition',acceptance};
  if(measurement) for(const key of ['width_px','height_px','format','sha256']) candidate[key]=measurement[key];
  if(stored) scene.request.assets[scene.request.assets.indexOf(stored)]=candidate;
  else scene.request.assets.push(candidate);
  scene.request.candidate={asset_id:asset.id,revision:scene.dialogue.revision};
  if(acceptance.status==='accepted') scene.request.art={...scene.request.candidate};
  return readScene(scene,catalog);
}

export function registerMaskReview(current, proposal, catalog, options={}) {
  const scene=readScene(current,catalog);
  if(!isProtected(scene)||proposal.revision!==scene.dialogue.revision)
    throw Error('Mask review needs the current protected source revision');
  if(scene.request.candidate?.revision===proposal.revision||scene.request.art?.revision===proposal.revision)
    throw Error('A candidate already exists for this revision. Keep its reviewed mask fixed.');
  const source=targetAsset(scene),mask=scene.request.assets.find(item=>item.id===proposal.mask_asset_id&&item.role==='edit-mask');
  if(!mask||!options.sourceFile||!options.maskFile) throw Error('Choose the source and authorization mask files');
  const map=inspectImage(options.sourceFile,options);
  const allowed=inspectImage(options.maskFile,options,['--mask']);
  if(map.width_px!==allowed.width_px||map.height_px!==allowed.height_px) throw Error('The mask must share the source pixel grid');
  for(const [asset,observed] of [[source,map],[mask,allowed]]) for(const key of ['width_px','height_px','sha256']){
    if(asset[key]!==undefined&&asset[key]!==observed[key]) throw Error('Registered source or mask differs from the selected file');
    asset[key]=observed[key];
  }
  scene.request.mask_review={mask_asset_id:mask.id,source_asset_id:source.id,source_sha256:source.sha256,mask_sha256:mask.sha256,
    revision:proposal.revision,registered:proposal.registered,authorization:proposal.authorization,observation:proposal.observation};
  return readScene(scene,catalog);
}

export function reopenRendition(current,catalog,{legacy=false}={}) {
  return reopenDrawing(readScene(current,catalog),legacy);
}

export function viewFrom(current, side, catalog) {
  const scene=readScene(current,catalog);
  if(scene.request?.operation!=='camera-only') throw Error('Open the current drawing as a camera-only scene first');
  if(!Object.hasOwn(OBSERVER_SIDES,side)) throw Error('Choose a compass side for the observer');
  const turn=scene.reference_model===VALLEY_MODEL?turnValleyObserver:setObserverSide;
  const oriented=clone(scene);
  turn(oriented,side);
  const paths=['camera.observer_bearing_from_aim_deg','camera.azimuth_deg','camera.anchor_mode'];
  const values=[OBSERVER_SIDES[side],oriented.camera.azimuth_deg,oriented.camera.anchor_mode];
  const constraints=paths.map((path,index)=>changeChoice(scene,path,values[index],'user-explicit'));
  const updated=applyDelta(scene,{base_revision:scene.dialogue.revision,operation:'camera-only',allowed_paths:paths,constraints},catalog);
  // The bounded guide retains the actual pivot and computed position.
  updated.camera=oriented.camera;
  return readScene(updated,catalog);
}

function changeChoice(scene,path,value,origin='user-confirmed'){
  const previous=scene.request.constraints.find(c=>c.path===path&&c.resolution==='active'&&c.operator==='eq');
  return {path,value,origin,user_reference:'Selected scene control',...(previous?{replaces:previous.id}:{})};
}

async function main(command, sourcePath, argument) {
  const json=async path=>JSON.parse((await readFile(path,'utf8')).replace(/^\uFEFF/,''));
  if(!sourcePath) throw Error('Usage: node scene-session.mjs prepare|brief|delta|merge|preflight|review-mask|record|reopen|view-from <input.json> [argument]');
  const source=await json(sourcePath);
  const catalog=await json(new URL('../references/styles/registry.json',import.meta.url));
  const commands={
    prepare:()=>prepareSession(source,catalog),
    merge:async()=>mergeStudio(source,await json(argument),catalog),
    record:async()=>{
      const {file,source_file,mask_file,reviews,...asset}=await json(argument);
      return recordRendition(source,asset,catalog,{file,sourceFile:source_file,maskFile:mask_file,reviews});
    },
    delta:async()=>applyDelta(source,await json(argument),catalog),
    'review-mask':async()=>{
      const {source_file,mask_file,...proposal}=await json(argument);
      return registerMaskReview(source,proposal,catalog,{sourceFile:source_file,maskFile:mask_file});
    },
    preflight:async()=>executionPreflight(buildBrief(source,catalog),argument?await json(argument):null),
    reopen:()=>reopenRendition(source,catalog,{legacy:argument==='--legacy'}),
    'view-from':()=>viewFrom(source,argument,catalog),
    brief:()=>buildBrief(clone(source),catalog),
  };
  if(!Object.hasOwn(commands,command)) throw Error('Unknown scene session command');
  console.log(JSON.stringify(await commands[command](),null,2));
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  main(...process.argv.slice(2)).catch(error=>{console.error(error.message);process.exitCode=1;});
}
