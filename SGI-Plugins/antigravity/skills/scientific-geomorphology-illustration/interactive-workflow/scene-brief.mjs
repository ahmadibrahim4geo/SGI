import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {DEFAULT, clone, cameraGeometry, readScene, usesCamera, viewpointDirections} from './camera-model.mjs';
import {targetsFor, heightAt, metricHeight} from './terrain.mjs';
import {worldAimHeight, worldCameraGround} from './island-world.mjs';
import {processFor, transect} from './representation.mjs';
import {drawingRequest, plannedOutput, sameView} from './scene-request.mjs';
import {VALLEY_MODEL,VALLEY_LIMIT,VALLEY_LANDMARKS,VALLEY_WATERWAYS,VALLEY_PLATE_SOURCE,valleyHeight} from './reference-valley.mjs';

const SCOPES=['new-subject','protected-sheet','style-only','demo-reproduction'];

export function buildBrief(source, catalog, scope='new-subject') {
  if(!SCOPES.includes(scope))throw Error('Unknown drawing scope');
  const scene = readScene(source, catalog);
  const {target, style, camera, representation, brief, approval} = scene;
  const feature = !scene.terrain&&targetsFor(scene.terrain_revision).find(item => item.id === target.id);
  const profile = catalog.profiles.find(item => item.id === style.style_id);
  const example = catalog.examples.find(item => item.style_id === style.style_id && item.realism_level === style.realism_percent);
  const resolvedStyle={...style,name_en:profile.name_en,name_ar:profile.name_ar,traits:profile.traits,
    example:example?.image??null,
    generation_prompt:profile.generation_prompt??null,
    level_traits:catalog.levels.find(item=>item.level===style.realism_percent)?.intended_traits??null};
  if(scene.request){
    const request=drawingRequest(scene);
    const fixed=sameView(scene);
    const valley=scene.reference_model===VALLEY_MODEL;
    const sample=scene.terrain?(e,n)=>metricHeight(scene.terrain,e,n):valley?valleyHeight:null;
    const section=!fixed&&representation.type==='cutaway';
    const line=section?transect(scene,scene.terrain?scene.terrain.span_m/2:valley?VALLEY_LIMIT:8500,sample??(()=>null)):null;
    const pose=!fixed&&(usesCamera(representation.type)||request.operation==='camera-only') ?
      cameraGeometry(scene,sample??(()=>null)) : null;
    const cameraTerms=request.constraints.filter(c=>c.path.startsWith('camera.')&&c.resolution==='active'&&
      c.operator==='eq'&&c.origin!=='demo-only'&&c.strength!=='default')
      .sort((a,b)=>Number(a.strength==='hard')-Number(b.strength==='hard'));
    const requestedCamera=Object.fromEntries(cameraTerms.map(c=>[c.path.slice(7),c.value]));
    const reference=requestedCamera.north_reference??(scene.terrain?'grid':'conceptual');
    const directions=Number.isFinite(requestedCamera.azimuth_deg)?viewpointDirections(requestedCamera.azimuth_deg):{};
    if(!Object.hasOwn(requestedCamera,'observer_bearing_from_aim_deg')) delete directions.observer_bearing_from_aim_deg;
    const cameraIntent=!fixed&&Object.keys(requestedCamera).length?{
      ...directions,...requestedCamera,north_reference:reference,
      ...(Number.isFinite(requestedCamera.left_offset_deg)&&Number.isFinite(requestedCamera.right_offset_deg)?
        {horizontal_fov_deg:requestedCamera.horizontal_fov_deg??requestedCamera.left_offset_deg+requestedCamera.right_offset_deg}:{}),
    }:null;
    const missing=request.readiness.reasons.map(item=>item.reason);
    const previewCamera=pose?{...camera,...pose,reference:scene.terrain?'local metric grid':valley?
      'illustrative reference valley':'conceptual preview',unrepresented:scene.preview_limits??[]}:null;
    const executableRepresentation=fixed?null:{type:representation.type,
      ...Object.fromEntries(request.constraints.filter(c=>c.path.startsWith('representation.')&&c.path!=='representation.type'&&
        c.resolution==='active'&&c.operator==='eq'&&c.origin!=='demo-only').map(c=>[c.path.slice(15),c.value])),
      ...(line&&sample?{transect:{start:line.points[0],end:line.points.at(-1),length_m:line.length}}:{})};
    return {
      ...request,
      subject:brief.subject||request.target?.name||null,
      purpose:brief.purpose||null,
      approval,
      style:valley?{...resolvedStyle,example:null}:resolvedStyle,
      representation:executableRepresentation,
      preview_representation:line?{transect:{start:line.points[0],end:line.points.at(-1),length_m:sample?line.length:null}}:null,
      camera:cameraIntent,
      requested_camera:cameraIntent,
      resolved_camera:cameraIntent?{...cameraIntent,assurance:'prompt-based'}:null,
      preview_camera:previewCamera,
      sent_camera:null,
      observed_camera:null,
      viewpoint:cameraIntent&&Number.isFinite(cameraIntent.azimuth_deg)?directions:null,
      camera_intent:cameraIntent,
      ...(request.operation==='camera-only'?{viewpoint_review_required:[
        'Inventory the selected source landmarks, visible footprints, channel order, confluences and fixed relations before drawing.',
        'Reproject the shared layout. Show the requested ground extent and account for each important landmark or natural occlusion.',
        'Reject disconnected geography, unexplained gaps, relocated landforms, freestanding geologic props and results that only look stylistically similar.'
      ]}:{}),
      elevation_guide:scene.terrain?{source:scene.terrain.source,crs:scene.terrain.crs,origin_m:scene.terrain.origin_m,
        span_m:scene.terrain.span_m,vertical_reference:scene.terrain.vertical_reference??null}:null,
      ...(valley?{reference_model:{id:VALLEY_MODEL,anchors:'references/valley-viewpoint-anchors.json',
        source_plate:VALLEY_PLATE_SOURCE,
        representation_source:'Use this original plate and the traced landmarks for every valley representation.',
        coordinate_reference:'Illustrative local metres. North is up and elevations are inferred.',
        downstream_continuation:'The source plate ends at D. The model continues the exit direction to its southern edge.',
        landmarks:Object.fromEntries(Object.entries(VALLEY_LANDMARKS).map(([id,{kind,east,north,height}])=>[id,{kind,east,north,height}])),
        channel_control_points:VALLEY_WATERWAYS[0].filter((_,i)=>i%10===0),
        ...(representation.type==='process-sequence'?{process:'Illustrate erosion on the outer bank and point-bar deposition on the inner bank at B2 in the same valley.'}:{})
      }}:{}),
      output:plannedOutput(scene),
      resolve_if_missing:missing,
    };
  }
  if(scope==='protected-sheet'||scope==='style-only')return {
    scope,style:resolvedStyle,approval,
    preserve:['source scene','projection and view','extent and framing','element positions','source dimensions','user locks'],
    apply:'Use the style only within the edit scope authorized by the user. Follow the supplied map or image and its lock contract.'
  };
  const {terrain} = scene;
  const sample=terrain?(east,north)=>metricHeight(terrain,east,north):(east,north)=>heightAt(east,north,scene.terrain_revision);
  const world=!terrain&&scene.terrain_revision>=4;
  const pose = world?cameraGeometry(scene,(e,n)=>worldCameraGround(scene,e,n,sample),(e,n)=>worldAimHeight(scene,e,n,sample)):cameraGeometry(scene,sample);
  const usesSection=representation.type==='cutaway';
  const section=usesSection?transect(scene,terrain?terrain.span_m/2:8500,sample):null;
  const unknown = [];
  const reproduceDemo=scope==='demo-reproduction';
  if (!brief.subject && !(reproduceDemo&&feature)) unknown.push('drawing subject from the conversation or source');
  if (brief.width_px === null || brief.height_px === null) unknown.push('final width and height');
  if (section && !section.points.some(point=>Number.isFinite(point.height))) unknown.push('valid elevation samples on A–B');
  if (['block-diagram','cutaway'].includes(representation.type)) unknown.push('whether to show subsurface and the basis for any geology');
  const process=world?processFor(target.id):null;
  if (representation.type === 'process-sequence'&&!brief.purpose) unknown.push('confirm illustrated process for the requested subject');
  if (usesCamera(representation.type)&&pose.camera_elevation_m===null&&(!scene.terrain||reproduceDemo)) unknown.push('verify elevation if applying measured camera settings');
  if (usesCamera(representation.type)&&camera.pitch_mode==='aim_point'&&pose.aim_elevation_m===null&&(!scene.terrain||reproduceDemo)) unknown.push('verify aim elevation if applying measured camera settings');
  return {
    scope,scene_type:scene.scene_type,
    usage: scene.terrain?'reference-grid-for-its-own-study-area':reproduceDemo?'reproduce-synthetic-demo':'synthetic-preview-preferences-only',
    source: terrain ? {name:terrain.source, crs:terrain.crs, origin_m:terrain.origin_m, span_m:terrain.span_m, vertical_reference:terrain.vertical_reference??null} : null,
    approval,
    subject: brief.subject || (reproduceDemo?feature?.en:null) || null,
    preview_target_feature: target,
    purpose: brief.purpose || null,
    representation: representation.type,
    representation_settings: {...representation,
      transect:section?{start:section.points[0],end:section.points.at(-1),length_m:section.length}:null,
      process_example:representation.type==='process-sequence'?(process??'conceptual meander → neck shortcut → abandoned bend'):null},
    displayed_layers: scene.layers,
    camera: {...camera, ...pose, elevation_m_in_source_vertical_reference: pose.camera_elevation_m,
      reference: 'local grid north; clockwise azimuth; downward pitch from horizontal'},
    style: resolvedStyle,
    output: {width_px: brief.width_px, height_px: brief.height_px, format: brief.format},
    resolve_if_missing: unknown,
    rendering_notes: [
      'Apply the existing scene logic, canvas feasibility and illustration quality gates.',
      'Build from the user’s requested place or supplied source. Synthetic target coordinates, island terrain, layers and sample transects describe the preview only unless the user explicitly asks to reproduce it. Treat camera settings as preferences until applicable to the requested subject.',
      'Read scene geometry and camera independently of style. Use any supplied camera-guide PNG for composition and the style example for visual treatment.',
      'Keep distance to the feature, height above ground under the camera, effective tilt, and requested forward coverage distinct. The range is a framing choice, not a verified visibility distance.',
      'Apply a section, plan view or process representation using its own geometry. Honor protected map elements and the data extent.',
      'Review the generated result for recognizable feature relationships and disclose any departure from the agreed viewpoint.'
    ]
  };
}

async function main(argument, option, scope) {
  if (!argument || (option&&option!=='--scope') || (option&&!scope)) throw Error('Usage: node interactive-workflow/scene-brief.mjs <scene.json|--demo> [--scope protected-sheet|style-only|new-subject|demo-reproduction]');
  const catalog = JSON.parse(await readFile(new URL('../references/styles/registry.json', import.meta.url), 'utf8'));
  let source;
  if (argument === '--demo') {
    source = clone(DEFAULT);
    source.style = {style_id: 'adjustable-realism', realism_percent: 80};
    source.brief = {subject: 'River valley', purpose: 'Show the valley in relation to its surrounding ridges', width_px: 1536, height_px: 1024, format: 'png'};
  } else {
    source = JSON.parse((await readFile(argument, 'utf8')).replace(/^\uFEFF/, ''));
  }
  console.log(JSON.stringify(buildBrief(source,catalog,scope??(argument==='--demo'?'demo-reproduction':'new-subject')),null,2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(...process.argv.slice(2)).catch(error => {console.error(error.message);process.exitCode=1;});
}
