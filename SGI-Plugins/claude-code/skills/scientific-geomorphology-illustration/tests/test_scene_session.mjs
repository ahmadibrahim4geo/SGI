import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {clone, derive, mutate, setCameraPoint} from '../interactive-workflow/camera-model.mjs';
import {prepareSession, mergeStudio, recordRendition, reopenRendition, viewFrom} from '../interactive-workflow/scene-session.mjs';
import {buildBrief} from '../interactive-workflow/scene-brief.mjs';
import {currentArt} from '../interactive-workflow/scene-request.mjs';

const catalog=JSON.parse(readFileSync(new URL('../references/styles/registry.json',import.meta.url),'utf8'));
const asset=(id,role)=>({id,name:`${id}.png`,role,width_px:1536,height_px:1024});
const returned=(scene,edit)=>{
  const next=mutate(scene,edit);
  next.studio_base_revision=scene.dialogue.revision;
  next.approval={status:'approved',revision:next.dialogue.revision};
  return next;
};

test('carry a text scene, portrait pixels and an explicit cutaway through the final brief',()=>{
  const scene=prepareSession({brief:{subject:'Desert basin',purpose:'Show the wadi',},request:{labels:false},
    screen_size:'4K',orientation:'portrait',representation:{type:'scientific-2d'}},catalog);
  const brief=buildBrief(scene,catalog);
  assert.equal(brief.style.style_id,'sgi-hybrid-illustration');
  assert.deepEqual(brief.output,{width_px:2160,height_px:3840,format:'png'});
  assert.equal(brief.representation.type,'scientific-2d');
  const studio=returned(scene,s=>{s.representation.type='cutaway';s.representation.transect_bearing_deg=90;});
  const updated=mergeStudio(scene,studio,catalog);
  const section=buildBrief(updated,catalog);
  assert.equal(section.project_id,brief.project_id);
  assert.equal(section.subject,'Desert basin');
  assert.equal(section.representation.type,'cutaway');
  assert.equal(section.labels,false);
  assert(section.preview_representation.transect.start.east<section.preview_representation.transect.end.east);
  assert.equal(section.preview_representation.transect.length_m,null);
  assert.equal(section.camera,null);
  assert.throws(()=>mergeStudio(updated,studio,catalog),/stale scene/);
});

test('a conversational camera brief carries requested values without island coordinates',()=>{
  const scene=prepareSession({brief:{subject:'Sea arch'},observer_side:'west',
    camera:{horizontal_distance_m:620,height_agl_m:75,pitch_down_deg:12,left_offset_deg:26,right_offset_deg:26,view_range_m:1400}},catalog);
  const brief=buildBrief(scene,catalog);
  assert.equal(brief.subject,'Sea arch');
  assert.equal(brief.camera_intent.observer_bearing_from_aim_deg,270);
  assert.equal(brief.camera_intent.gaze_bearing_deg,90);
  assert.equal(brief.camera_intent.horizontal_distance_m,620);
  assert.equal(brief.camera_intent.height_agl_m,75);
  assert.equal(brief.camera_intent.pitch_down_deg,12);
  assert.equal(brief.camera_intent.horizontal_fov_deg,52);
  assert.equal(brief.camera_intent.view_range_m,1400);
  assert.equal(brief.camera_intent.position,undefined);
  assert.equal(brief.preview_camera.camera_elevation_m,null);
  assert.equal(buildBrief(prepareSession({brief:{subject:'Sea arch'}},catalog),catalog).camera_intent,null);
});

test('GIS attachments can join an existing scene without modifying its protected source',()=>{
  const initial=prepareSession({brief:{subject:'Valley project'},gis_inventory:{datasets:[
    {name:'survey.gdb',format:'OpenFileGDB',layers:[{layer_name:'Banks',geometry:'Line String',preview:[{}]}]}
  ]}},catalog);
  assert.equal(initial.request.assets[0].gis_format,'File Geodatabase');
  const adjusted=returned(initial,s=>{
    s.request.assets.push({id:'boundary',name:'boundary.geojson',role:'study-area',gis_format:'GeoJSON',gis_status:'previewed'});
    s.request.spatial_scope='bounded';
  });
  const merged=mergeStudio(initial,adjusted,catalog);
  assert.deepEqual(merged.request.assets.map(asset=>asset.name),['survey.gdb','boundary.geojson']);
  assert.equal(merged.request.spatial_scope,'bounded');
  adjusted.request.assets[0].name='different.gdb';
  assert.throws(()=>mergeStudio(initial,adjusted,catalog),/different source bindings/);
});

test('bind protected map, scope and data roles to its original sheet',()=>{
  const map={...asset('map','protected-map'),crs:'EPSG:32636',extent:[20,30,40,50],scale:10000};
  const scene=prepareSession({operation:'protected-map',request:{target_asset_id:'map',assets:[
    map,asset('mask','edit-mask'),{id:'area',name:'boundary.gpkg',role:'study-area'},{id:'dem',name:'region.tif',role:'elevation-guide'}
  ]}},catalog);
  const studio=returned(scene,s=>{s.representation.type='panorama';s.style.style_id='classic-cartoon';s.brief.purpose='Add a delta';});
  const brief=buildBrief(mergeStudio(scene,studio,catalog),catalog);
  assert.deepEqual(brief.target,map);
  assert.deepEqual(brief.output,{width_px:1536,height_px:1024,format:'png'});
  assert.equal(brief.purpose,'Add a delta');
  assert.equal(brief.representation,null);
  assert.equal(brief.camera,null);
  assert(brief.locks.includes('legend')&&brief.locks.includes('outside-mask'));
  assert.match(brief.resolve_if_missing[0],/register the authorized mask/);
  studio.request.assets[0].extent=[10,20,30,40];
  assert.throws(()=>mergeStudio(scene,studio,catalog),/different source bindings/);
});

test('reopen the rendered anime using its own ID and keep its style during a camera change',()=>{
  const scene=prepareSession({operation:'style-only',request:{target_asset_id:'source',assets:[asset('source','edit-image')]},
    style:{style_id:'japanese-anime'}},catalog);
  const origin=buildBrief(scene,catalog);
  assert.equal(origin.target.id,'source');
  assert.equal(origin.camera,null);
  const rendered=recordRendition(scene,asset('anime','rendition'),catalog);
  assert.equal(currentArt(rendered),null);
  assert.throws(()=>reopenRendition(rendered,catalog),/No accepted drawing/);
  // A v1 artwork remains explicitly selectable after migration.
  const legacy={...clone(scene),schema_version:'1.0.0'};
  legacy.request.assets.push(asset('anime','rendition'));
  legacy.request.art={asset_id:'anime',revision:legacy.dialogue.revision};
  const reopened=reopenRendition(legacy,catalog,{legacy:true});
  assert.equal(currentArt(reopened),null);
  assert.equal(reopened.project_id,scene.project_id);
  const initial=derive(reopened);
  const studio=returned(reopened,s=>{
    setCameraPoint(s,'observer',-200,-600);
    s.style.style_id='classic-cartoon';
  });
  const camera=buildBrief(mergeStudio(reopened,studio,catalog),catalog);
  assert.equal(camera.target.id,'anime');
  assert.equal(camera.style.style_id,'japanese-anime');
  assert.equal(camera.approximate_hidden_geometry,true);
  assert.deepEqual(camera.preview_camera.aim,initial.aim);
  assert(Math.abs(camera.preview_camera.position.east_m+200)<1e-9);
  assert.equal(clone(scene).request.art,null);
});

test('a west-side view moves the observer and makes a north–south axis transverse',()=>{
  const source=prepareSession({operation:'camera-only',request:{target_asset_id:'anime',assets:[asset('anime','rendition')]},
    style:{style_id:'japanese-anime'},camera:{anchor_mode:'camera_locked',east_m:20,north_m:-900}},catalog);
  const aim=derive(source).aim;
  const fromWest=viewFrom(source,'west',catalog);
  const brief=buildBrief(fromWest,catalog);
  assert.deepEqual(brief.viewpoint,{observer_bearing_from_aim_deg:270,gaze_bearing_deg:90,
    screen_left_bearing_deg:0,screen_right_bearing_deg:180});
  assert.deepEqual(brief.preview_camera.aim,aim);
  assert.equal(brief.preview_camera.anchor_mode,'target_locked');
  assert.equal(brief.preview_camera.position.east_m,aim.east_m-source.camera.horizontal_distance_m);
  assert(Math.abs(brief.preview_camera.position.north_m-aim.north_m)<1e-9);
  assert.equal(brief.preview_camera.height_agl_m,source.camera.height_agl_m);
  assert.equal(brief.preview_camera.horizontal_fov_deg,derive(source).horizontal_fov_deg);
  assert.equal(brief.target.id,'anime');
  const output=asset('west','rendition');
  output.viewpoint_review={status:'verified',source_asset_id:'anime',revision:fromWest.dialogue.revision,
    source_inventory:'Three upstream peaks and two bank exposures',
    spatial_relationships:'River connects the outlet to both original bends in order',
    coverage:'Upstream gorge and downstream reach visible'};
  const candidate=recordRendition(fromWest,output,catalog);
  assert.equal(candidate.request.art,null);
  assert.equal(candidate.request.candidate.asset_id,'west');
});
