import {bindingConstraints, constraintConflicts, GATES, isDigest, makeConstraint, scienceIssues, validateConstraints, validateScience} from './scene-constraints.mjs';

// Conversation and studio share IDs and an explicit contract for the drawing surface.
export const HYBRID_STYLE = 'sgi-hybrid-illustration';
export const ASSET_ROLES = ['protected-map','edit-image','study-area','vector-guide','elevation-guide','style-reference','edit-mask','rendition'];
export const SCENE_VERSION = '2.0.0';
export const OPERATIONS = ['new-scene','content-edit','style-only','camera-only','compound-edit'];
export const INPUT_ROUTES = ['existing-map','map-guides','aoi-to-scene','free-scene'];
export const EDIT_SCOPES = ['content','style','camera','output'];
export const DELIVERABLES = ['still-image','geo-image','editable-model'];
export const SCOPES_BY_OPERATION = {'new-scene':[], 'content-edit':['content'], 'style-only':['style'],
  'camera-only':['camera'], 'compound-edit':EDIT_SCOPES};
export const MAP_LOCKS = ['dimensions','scale','projection','extent','frame','title','legend','labels','outside-mask'];
export const IMAGE_LOCKS = ['dimensions','framing','viewpoint','landmarks','spatial-relationships'];
export const assetId = value => typeof value === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}$/.test(value);
export const makeRequest = (operation='new-scene') => ({
  operation, task:'draw', input_route:null, deliverable:'still-image', edit_scopes:[],
  assets:[], target_asset_id:null, original_asset_id:null, labels:null, spatial_scope:'open', output_transform:null,
  constraints:[], user_request:'', science:null, mask_review:null, candidate:null, art:null, legacy_art:null
});
export const targetAsset = scene => scene.request?.assets.find(asset => asset.id === scene.request.target_asset_id);
export const isProtected = scene => targetAsset(scene)?.role==='protected-map'||scene.request?.operation==='protected-map';
export const sameView = scene => isProtected(scene)||scene.request?.operation==='style-only';
export const currentArt = scene => scene.request?.art?.revision === scene.dialogue.revision
  ? scene.request.assets.find(asset => asset.id === scene.request.art.asset_id) : null;
export const routeFor = (request, protectedMap) => protectedMap ?
  (request.assets.some(asset=>['vector-guide','elevation-guide','study-area'].includes(asset.role))?'map-guides':'existing-map') :
  (request.assets.some(asset=>asset.role==='study-area')?'aoi-to-scene':'free-scene');

export function migrateRequest(scene, legacyVersion) {
  const input=scene.request;
  if(!input||!legacyVersion) return;
  const protectedMap=isProtected(scene);
  const operation=input.operation==='protected-map'?'content-edit':input.operation;
  const next={...makeRequest(operation),...input,operation};
  next.input_route??=routeFor(next,protectedMap);
  if(next.original_asset_id===null) {
    const originals=next.assets.filter(asset=>['edit-image','protected-map'].includes(asset.role));
    if(originals.length===1) next.original_asset_id=originals[0].id;
  }
  next.original_asset_id??=next.target_asset_id;
  next.edit_scopes=SCOPES_BY_OPERATION[operation]??[];
  // v1 saved metadata does not establish artifact verification.
  next.legacy_art=next.art;
  next.art=null;
  const legacy=(path,value)=>{
    if(!next.constraints.some(c=>c.path===path)) next.constraints.push(
      makeConstraint(path,value,{origin:'inherited',user_reference:'Legacy recorded choice'}));
  };
  if(scene.brief.subject) legacy('scene.subject',scene.brief.subject);
  if(scene.brief.purpose) legacy('scene.purpose',scene.brief.purpose);
  if(next.labels!==null) legacy('text.labels',next.labels);
  for(const key of ['width_px','height_px','format']) {
    if (scene.brief[key]!=null) legacy('output.'+key,scene.brief[key]);
  }
  if(scene.style.style_id!==HYBRID_STYLE||operation==='style-only') legacy('style.id',scene.style.style_id);
  if(scene.style.realism_percent!=null) legacy('style.realism_percent',scene.style.realism_percent);
  if(scene.representation.type!=='panorama') legacy('representation.type',scene.representation.type);
  for(const key of scene.camera_choices??[]) if (scene.camera[key]!=null)
    legacy('camera.'+key,scene.camera[key]);
  scene.request=next;
}

export function validateRequest(scene) {
  const request = scene.request;
  if (!request) return scene;
  if (!assetId(scene.project_id) || !OPERATIONS.includes(request.operation) ||
      !['open','bounded'].includes(request.spatial_scope) ||
      !(request.labels === null || typeof request.labels === 'boolean') ||
      !Array.isArray(request.assets) || request.assets.length > 100) throw Error('Invalid drawing request');
  const ids = new Set();
  for (const asset of request.assets) {
    if (!assetId(asset?.id) || ids.has(asset.id) || !ASSET_ROLES.includes(asset.role) ||
        typeof asset.name !== 'string' || !asset.name.trim() || asset.name.length > 260) throw Error('Invalid scene asset');
    for (const key of ['width_px','height_px']) {
      if (asset[key] !== undefined && (!Number.isSafeInteger(asset[key]) || asset[key]<1)) throw Error('Invalid asset dimensions');
    }
    if ((asset.width_px === undefined) !== (asset.height_px === undefined)) throw Error('Asset dimensions must come as a pair');
    if (asset.sha256 !== undefined && (typeof asset.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(asset.sha256))) throw Error('Invalid asset digest');
    if (asset.crs !== undefined && (typeof asset.crs !== 'string' || asset.crs.length>1024)) throw Error('Invalid asset CRS');
    if (asset.extent !== undefined && (!Array.isArray(asset.extent) || asset.extent.length!==4 || !asset.extent.every(Number.isFinite) ||
        asset.extent[0]>asset.extent[2] || asset.extent[1]>asset.extent[3])) throw Error('Invalid asset extent');
    if(asset.gis_format!==undefined&&(!['GeoTIFF','Shapefile ZIP','GeoPackage','GeoJSON','File Geodatabase','Shapefile'].includes(asset.gis_format)||
        !['study-area','vector-guide','elevation-guide'].includes(asset.role)||
        !['attached','inspected','previewed'].includes(asset.gis_status)))throw Error('Invalid GIS asset');
    if (asset.scale !== undefined && (!(typeof asset.scale === 'string' && asset.scale.length<=80) && !(Number.isFinite(asset.scale)&&asset.scale>0))) throw Error('Invalid asset scale');
    ids.add(asset.id);
  }
  const target = targetAsset(scene);
  if (request.target_asset_id !== null && !target) throw Error('Unknown drawing target');
  if (!['draw','review','research','development'].includes(request.task)||
      !INPUT_ROUTES.includes(request.input_route)||!DELIVERABLES.includes(request.deliverable)||
      !Array.isArray(request.edit_scopes)||new Set(request.edit_scopes).size!==request.edit_scopes.length||
      request.edit_scopes.some(scope=>!SCOPES_BY_OPERATION[request.operation].includes(scope))||
      (request.operation==='compound-edit'&&request.edit_scopes.length===0)||
      (request.operation!=='compound-edit'&&request.edit_scopes.length!==SCOPES_BY_OPERATION[request.operation].length)||
      typeof request.user_request!=='string'||
      ![null,'rescale','crop','recompose','stretch'].includes(request.output_transform)) throw Error('Invalid request routing');
  const map=isProtected(scene);
  if ((request.operation==='new-scene'&&target)||
      (target&&!['protected-map','edit-image','rendition'].includes(target.role))||
      (request.original_asset_id!==null&&!ids.has(request.original_asset_id))||
      (['existing-map','map-guides'].includes(request.input_route)!==map)||
      (map&&request.spatial_scope!=='bounded')) throw Error('Drawing operation and target role disagree');
  validateConstraints(request.constraints);
  validateScience(request.science);
  const review=request.mask_review;
  if(review!==null&&(!assetId(review?.mask_asset_id)||!assetId(review.source_asset_id)||
      !isDigest(review.source_sha256)||!isDigest(review.mask_sha256)||review.registered!==true||
      !Number.isSafeInteger(review.revision)||review.revision<1||typeof review.authorization!=='string'||
      !review.authorization.trim()||typeof review.observation!=='string'||!review.observation.trim()))
    throw Error('Invalid mask review record');
  for(const key of ['art','candidate','legacy_art']) {
    const entry=request[key];
    if(entry!==null&&(!request.assets.some(asset=>asset.id===entry?.asset_id&&asset.role==='rendition')||
        !Number.isSafeInteger(entry?.revision)||entry.revision<1||entry.revision>scene.dialogue.revision))
      throw Error('Invalid artistic rendition');
  }
  const accepted=request.assets.find(asset=>asset.id===request.art?.asset_id);
  if (accepted) {
    const proof=accepted.acceptance;
    if(proof?.status!=='accepted'||proof.project_id!==scene.project_id||proof.artifact_id!==accepted.id||
       proof.revision!==request.art.revision||proof.artifact_sha256!==accepted.sha256||!isDigest(accepted.sha256)||
       proof.measurement?.sha256!==accepted.sha256||proof.measurement.width_px!==accepted.width_px||
       proof.measurement.height_px!==accepted.height_px||proof.measurement.format!==accepted.format||
       !Array.isArray(proof.criteria)||proof.criteria.some(check=>check.status!=='VERIFIED')||
       GATES.some(gate=>proof.gates?.[gate]!=='VERIFIED'||!proof.criteria.some(check=>check.gate===gate))||
       (request.art.revision===scene.dialogue.revision&&(proof.source_asset_id!==request.target_asset_id||
         bindingConstraints(effectiveConstraints(scene)).some(c=>!proof.criteria.some(check=>
           check.criterion_id===c.id&&check.method===c.verification)))))
      throw Error('Invalid accepted rendition evidence');
  }

  return scene;
}

export function screenPixels(tier, orientation) {
  if (!['landscape','portrait'].includes(orientation)) throw Error('Choose landscape or portrait for a screen preset');
  const presets = {'2K':[2560,1440], '4K':[3840,2160], 'DCI 2K':[2048,1080], 'DCI 4K':[4096,2160]};
  const size = presets[tier];
  if (!Array.isArray(size)) throw Error('Unknown screen preset');
  const [width_px,height_px] = orientation==='portrait' ? [...size].reverse() : size;
  return {width_px,height_px};
}

export function effectiveConstraints(scene) {
  const target=targetAsset(scene), map=isProtected(scene), request=scene.request;
  const constraints=[...request.constraints];
  const lock=(path,value,options={}) => constraints.push(makeConstraint(path,value,
    {id:'lock.'+path,origin:'source-lock',user_reference:target?.id??'',...options}));
  if(target?.width_px&&(map||!request.output_transform||!request.edit_scopes.includes('output'))) {
    lock('output.width_px',target.width_px);
    lock('output.height_px',target.height_px);
  }
  if(map) {
    lock('representation.type','plan-view');
    lock('output.format','png');
    lock('scope.spatial','bounded');
    lock('source.protected_pixels',0,{verification:'pixel-mask'});
  }
  if(!map&&request.assets.some(asset=>asset.role==='study-area')) lock('scope.spatial','bounded');
  if(request.deliverable==='geo-image'&&target?.crs){
    lock('output.crs',target.crs,{verification:'geometry'});
    if(target.geo_transform) lock('output.geo_transform',target.geo_transform,{verification:'geometry'});
  }
  return constraints;
}

export function plannedOutput(scene) {
  const choices = effectiveConstraints(scene).filter(c=>c.resolution==='active'&&c.operator==='eq'&&c.path.startsWith('output.'));
  const keys = [...new Set([...Object.keys(scene.brief).filter(k=>['width_px','height_px','format'].includes(k)),...choices.map(c=>c.path.slice(7))])];
  return Object.fromEntries(keys.map(key=>[key,choices.find(c=>c.path==='output.'+key&&c.strength==='hard')?.value??
    choices.find(c=>c.path==='output.'+key)?.value??scene.brief[key]]));
}

export function maskReviewIssue(scene) {
  const {mask_review:review,assets}=scene.request;
  const mask=assets.find(asset=>asset.id===review?.mask_asset_id&&asset.role==='edit-mask');
  const source=targetAsset(scene);
  if (!mask || !source?.sha256 || !mask.sha256 || review.source_asset_id!==source.id ||
      review.source_sha256!==source.sha256||review.mask_sha256!==mask.sha256 ||
      review.revision!==scene.dialogue.revision || review.registered!==true ||
      typeof review.authorization!=='string'||!review.authorization.trim()||
      typeof review.observation!=='string'||!review.observation.trim()||
      mask.width_px!==source.width_px||mask.height_px!==source.height_px||!source.width_px)
    return 'Review and register the authorized mask against the measured, hashed source for this revision.';
  return null;
}

export function requestReadiness(scene) {
  const request=scene.request, constraints=effectiveConstraints(scene);
  if(request.task!=='draw') return {status:'READY',reasons:[],render:false,question:null};
  const conflicts=[...constraintConflicts(constraints),...scienceIssues(request.science,constraints)];
  const hard=bindingConstraints(constraints).filter(c=>c.resolution==='active');
  const issue=(reason,...paths)=>({reason,constraint_ids:hard.filter(c=>paths.includes(c.path)).map(c=>c.id)});
  const camera=Object.fromEntries(hard.filter(c=>c.path.startsWith('camera.')&&c.operator==='eq').map(c=>[c.path.slice(7),c.value]));
  if(isProtected(scene)&&request.edit_scopes.includes('camera')) conflicts.push(issue('A protected map retains its view. Use a separate authorized derivative.'));
  if(isProtected(scene)&&request.output_transform) conflicts.push(issue('The protected map master cannot be resized, cropped or stretched.'));
  for(const [key,minimum,maximum] of [['height_agl_m',0,Infinity],['horizontal_distance_m',0,Infinity],
    ['view_range_m',0,Infinity],['pitch_down_deg',-90,90],['horizontal_fov_deg',0,180],
    ['left_offset_deg',0,180],['right_offset_deg',0,180]]) {
    const value=camera[key];
    if(value!==undefined&&(!Number.isFinite(value)||value<minimum||value>maximum||
      ((key.includes('fov')||key==='view_range_m')&&(value===minimum||value===maximum))))
      conflicts.push(issue(`Physically invalid camera value for ${key}.`,'camera.'+key));
  }
  if(scene.representation.type==='plan-view'&&Number.isFinite(camera.pitch_down_deg)&&camera.pitch_down_deg!==90)
    conflicts.push(issue('An oblique tilt cannot define an orthographic plan view.','representation.type','camera.pitch_down_deg'));
  const scope=hard.find(c=>c.path==='scope.spatial'&&c.operator==='eq');
  if(scope&&scope.value!==request.spatial_scope) conflicts.push(issue('The requested spatial scope disagrees with the scene boundary.','scope.spatial'));
  const stateValues={
    'scene.subject':scene.brief.subject,'scene.purpose':scene.brief.purpose,'text.labels':request.labels,
    'style.id':scene.style.style_id,'style.realism_percent':scene.style.realism_percent,
    'representation.type':scene.representation.type,
  };
  for(const [path,value] of Object.entries(stateValues)) {
    if(hard.some(c=>c.path===path&&c.operator==='eq'&&c.value!==value))
      conflicts.push(issue(`Stored scene settings disagree with the binding value for ${path}.`,path));
  }
  if(camera.fov_mode==='symmetric'&&camera.left_offset_deg!==undefined&&camera.right_offset_deg!==undefined&&camera.left_offset_deg!==camera.right_offset_deg)
    conflicts.push(issue('Symmetric FOV conflicts with unequal side angles.','camera.fov_mode','camera.left_offset_deg','camera.right_offset_deg'));
  if([camera.horizontal_fov_deg,camera.left_offset_deg,camera.right_offset_deg].every(Number.isFinite)&&
      Math.abs(camera.horizontal_fov_deg-camera.left_offset_deg-camera.right_offset_deg)>1e-8)
    conflicts.push(issue('Horizontal FOV differs from the two side angles.','camera.horizontal_fov_deg','camera.left_offset_deg','camera.right_offset_deg'));
  if(camera.observer_bearing_from_aim_deg!==undefined&&camera.azimuth_deg!==undefined&&
      (camera.observer_bearing_from_aim_deg+180)%360!==camera.azimuth_deg&&camera.anchor_mode==='target_locked')
    conflicts.push(issue('Observer bearing, gaze and target lock require consistent horizontal directions.','camera.observer_bearing_from_aim_deg','camera.azimuth_deg','camera.anchor_mode'));
  if(camera.pitch_mode==='manual'&&camera.require_centered_aim===true&&
      [camera.pitch_down_deg,camera.horizontal_distance_m,camera.camera_elevation_m,camera.aim_elevation_m].every(Number.isFinite)&&
      Math.abs(Math.atan2(camera.camera_elevation_m-camera.aim_elevation_m,camera.horizontal_distance_m)*180/Math.PI-camera.pitch_down_deg)>0.01)
    conflicts.push(issue('Manual tilt misses the required exact aim point.','camera.pitch_down_deg','camera.require_centered_aim'));
  if(conflicts.length) return {status:'CONFLICT',reasons:conflicts,render:false,question:null};
  const reasons=bindingConstraints(constraints).filter(c=>c.resolution==='unresolved')
    .map(c=>({constraint_ids:[c.id],reason:c.user_reference||`Resolve ${c.path}.`}));
  const target=targetAsset(scene), output=plannedOutput(scene);
  if(request.operation!=='new-scene'&&!target) reasons.push(issue('Choose the image or map to edit.'));
  if(!scene.brief.subject.trim()&&!target&&!hard.some(c=>c.path==='scene.subject'&&c.value))
    reasons.push(issue('Specify the drawing subject.','scene.subject'));
  if(!output.width_px||!output.height_px) reasons.push(issue('Resolve the final width and height.','output.width_px','output.height_px'));
  if(isProtected(scene)) {
    const maskIssue=maskReviewIssue(scene);
    if(maskIssue) reasons.push(issue(maskIssue,'source.protected_pixels'));
  }
  if(reasons.length) return {status:'NEEDS_INPUT',reasons,render:false,question:reasons.map(item=>item.reason).join(' ')};
  return {status:'READY',reasons:[],render:true,question:null};
}

export function drawingRequest(scene) {
  const request=scene.request;
  if (!request) return null;
  const target=targetAsset(scene), map=isProtected(scene);
  const locks=map?MAP_LOCKS:request.operation==='style-only'?IMAGE_LOCKS:
    request.operation==='camera-only'?['dimensions','landmarks','spatial-relationships','style','representation','scene-content']:
    request.operation==='content-edit'?['dimensions','viewpoint','unmodified-content']:[];
  return {
    project_id:scene.project_id,revision:scene.dialogue.revision,parent_revision:scene.dialogue.parent_revision??null,
    operation:request.operation,draw_task:request.task,input_route:request.input_route,edit_scopes:request.edit_scopes,
    target:target??null,target_role:target?.role??'none',original_asset_id:request.original_asset_id,
    preservation_policy:map?'authorized-mask':request.operation==='camera-only'?'scene-geometry':target?'inherited-locks':'open-new-scene',
    assets:request.assets.filter(asset=>asset.role!=='rendition'||asset.id===target?.id),
    labels:request.labels,spatial_scope:request.spatial_scope,locks,constraints:effectiveConstraints(scene),
    user_request:request.user_request,delta:scene.dialogue.delta??null,science:request.science,
    deliverable:request.deliverable,output_transform:request.output_transform,
    approximate_hidden_geometry:request.edit_scopes.includes('camera')&&!scene.terrain,
    requires_reviewed_mask:map,mask_review:request.mask_review,readiness:requestReadiness(scene)
  };
}
