import {randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {CAMERA_PREFERENCE_FIELDS, DEFAULT, freshScene, clone, mutate, readScene, reopenDrawing, setObserverSide, validateTerrain} from './camera-model.mjs';
import {makeRequest, screenPixels, targetAsset} from './scene-request.mjs';
import {buildBrief} from './scene-brief.mjs';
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

export function prepareSession(input, catalog) {
  const scene = freshScene(input.project_id??randomUUID());
  const request = scene.request={...makeRequest(input.operation), ...input.request};
  request.assets=clone(request.assets);
  const inventoryTerrain=bindGISInventory(input,request);
  const terrain=input.terrain??inventoryTerrain;
  if(input.reference_model===VALLEY_MODEL){
    if(terrain||request.assets.length||request.operation!=='new-scene')throw Error('The reference valley is a separate illustrative scene');
    referenceValleyScene(scene,'Reference valley');
  }
  const source = targetAsset(scene);
  const output = input.screen_size ? screenPixels(input.screen_size, input.orientation) : {};
  scene.brief = {...scene.brief, ...output, ...input.brief};
  if (source?.width_px) {
    scene.brief.width_px=source.width_px;
    scene.brief.height_px=source.height_px;
  }
  if (terrain) {
    scene.terrain = validateTerrain(terrain);
    scene.terrain_seed=null;
    scene.scene_type='data-guided';
    const {span_m:span}=scene.terrain;
    Object.assign(scene.camera,{horizontal_distance_m:Math.round(span*.26),view_range_m:Math.round(span*.40),height_agl_m:Math.round(span*.18)});
  }
  if (input.target) scene.target={...scene.target,...input.target};
  if (input.observer_side) setObserverSide(scene,input.observer_side);
  if (input.camera) scene.camera={...scene.camera,...input.camera};
  scene.camera_choices=CAMERA_PREFERENCE_FIELDS.filter(field=>Object.hasOwn(input.camera??{},field)||
    (field==='azimuth_deg'&&Boolean(input.observer_side)));
  if (input.style) scene.style={realism_percent:input.style.style_id==='adjustable-realism'?catalog.defaults.realism_level:null,...input.style};
  if (input.representation) scene.representation={...scene.representation,...input.representation};
  if (request.operation==='protected-map') {
    request.spatial_scope='bounded';
    scene.representation.type='plan-view';
    scene.representation.companion=null;
    scene.brief.format='png';
  }
  if (request.assets.some(asset=>asset.role==='study-area')) request.spatial_scope='bounded';
  return readScene(scene,catalog);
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
  if (afterAssets.length<beforeAssets.length||additions.some(asset=>!asset.gis_format)||
      JSON.stringify({...source.request,assets:[...beforeAssets,...additions],spatial_scope:expandedScope})!==JSON.stringify(reviewed.request))
    throw Error('The studio copy has different source bindings; resolve them using the current conversation');
  const fixedView=['protected-map','style-only'].includes(source.request.operation);
  const viewOnly=source.request.operation==='camera-only';
  const approved=mutate(source, next=>{
    next.request.assets.push(...additions);
    next.request.spatial_scope=expandedScope;
    next.brief={...next.brief,...reviewed.brief};
    if (source.request.operation==='style-only' || viewOnly) {
      next.brief.subject=source.brief.subject;
      next.brief.purpose=source.brief.purpose;
    }
    if (fixedView || viewOnly) {
      next.brief.width_px=source.brief.width_px;
      next.brief.height_px=source.brief.height_px;
    }
    if(source.request.operation==='protected-map')next.brief.format='png';
    if (!viewOnly) next.style=reviewed.style;
    if (!fixedView) {
      if(!reviewed.reference_model)delete next.reference_model;
      next.camera=reviewed.camera;
      next.target=reviewed.target;
      if(reviewed.terrain){
        next.terrain=reviewed.terrain;
        next.scene_type='data-guided';next.terrain_seed=null;
      }
      if (!viewOnly) next.representation=reviewed.representation;
    }
  });
  const unchanged=['request','brief','camera','target','style','representation','terrain','reference_model'].every(key=>
    JSON.stringify(source[key])===JSON.stringify(approved[key]));
  approved.dialogue.revision=unchanged?source.dialogue.revision:Math.max(approved.dialogue.revision,reviewed.dialogue.revision);
  approved.approval={status:'approved',revision:approved.dialogue.revision};
  return readScene(approved,catalog);
}

export function recordRendition(current, asset, catalog) {
  const scene=readScene(current,catalog);
  if(!scene.request || !asset.width_px || !asset.height_px) throw Error('A scene and measured rendition dimensions are required');
  if ((scene.brief.width_px && asset.width_px!==scene.brief.width_px) ||
      (scene.brief.height_px && asset.height_px!==scene.brief.height_px)) throw Error('Rendition dimensions differ from the drawing brief');
  if(scene.request.assets.some(input=>input.id===asset.id)) throw Error('Give the rendition a new asset ID');
  if(scene.request.operation==='camera-only'){
    const review=asset.viewpoint_review;
    if(review?.status!=='verified'||review.source_asset_id!==scene.request.target_asset_id||review.revision!==scene.dialogue.revision||
        !['source_inventory','spatial_relationships','coverage'].every(key=>typeof review[key]==='string'&&review[key].trim())){
      throw Error('A camera rendition requires a verified review of the selected source inventory, spatial relationships and coverage');
    }
  }
  scene.request.assets.push({...asset,role:'rendition'});
  scene.request.art={asset_id:asset.id,revision:scene.dialogue.revision};
  return readScene(scene,catalog);
}

export function reopenRendition(current,catalog) {
  return reopenDrawing(readScene(current,catalog));
}

export function viewFrom(current, side, catalog) {
  const scene=readScene(current,catalog);
  if(scene.request?.operation!=='camera-only') throw Error('Open the current drawing as a camera-only scene first');
  const turn=scene.reference_model===VALLEY_MODEL?turnValleyObserver:setObserverSide;
  return mutate(scene,next=>{
    turn(next,side);
    next.camera_choices=[...new Set([...(next.camera_choices??[]),'azimuth_deg'])];
  });
}

async function main(command, sourcePath, argument) {
  const json=async path=>JSON.parse((await readFile(path,'utf8')).replace(/^\uFEFF/,''));
  if(!sourcePath) throw Error('Usage: node scene-session.mjs prepare|merge|record|reopen|view-from|brief <input.json> [studio-choices.json|rendition.json|compass-side]');
  const source=await json(sourcePath);
  const catalog=await json(new URL('../references/styles/registry.json',import.meta.url));
  const commands={
    prepare:()=>prepareSession(source,catalog),
    merge:async()=>mergeStudio(source,await json(argument),catalog),
    record:async()=>recordRendition(source,await json(argument),catalog),
    reopen:()=>reopenRendition(source,catalog),
    'view-from':()=>viewFrom(source,argument,catalog),
    brief:()=>buildBrief(clone(source),catalog),
  };
  if(!Object.hasOwn(commands,command)) throw Error('Unknown scene session command');
  console.log(JSON.stringify(await commands[command](),null,2));
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  main(...process.argv.slice(2)).catch(error=>{console.error(error.message);process.exitCode=1;});
}
