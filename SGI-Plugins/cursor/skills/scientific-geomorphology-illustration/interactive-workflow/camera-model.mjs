import {HYBRID_STYLE, SCENE_VERSION, isProtected, makeRequest, migrateRequest, sameView, validateRequest} from './scene-request.mjs';

export const LIMIT = 8500;
export const ISLAND_REVISION = 5;
export const MIN_VIEW_RANGE = 10;
export const MAX_VIEW_RANGE = 12000;
export const SCENE_STAGES = ['scene', 'style', 'review'];
export const REPRESENTATIONS = ['scientific-2d','panorama','plan-view','block-diagram','cutaway','process-sequence','shaded-relief','annotated-panorama'];
export const usesCamera=type=>['panorama','annotated-panorama','scientific-2d'].includes(type);
export const CAMERA_PREFERENCE_FIELDS=['azimuth_deg','horizontal_distance_m','height_agl_m','pitch_mode','pitch_down_deg',
  'left_offset_deg','right_offset_deg','view_range_m','anchor_mode','fov_mode','east_m','north_m','locked_aim'];
export const DEFAULT = Object.freeze({
  schema_version: SCENE_VERSION, project_id: 'synthetic-island-demo',
  scene_type: 'synthetic', terrain_seed: 73182, terrain_revision: ISLAND_REVISION,
  dialogue: {mode: 'guided', stage: 'scene', revision: 1},
  target: {id: 'river-valley', east_m: 500, north_m: -300},
  camera: {anchor_mode: 'target_locked', east_m: null, north_m: null,
    azimuth_deg: 35, left_offset_deg: 38, right_offset_deg: 38,
    fov_mode: 'symmetric', horizontal_distance_m: 8120, view_range_m: 11400,
    height_agl_m: 4700, pitch_down_deg: 31, pitch_mode: 'manual'},
  layers: {hillshade: true, contours: false, rivers: true, fov: true, forest: true, bathymetry: false, landforms:true, waves:true, weather:true},
  style: {style_id: HYBRID_STYLE, realism_percent: null},
  representation: {type: 'panorama', companion: null, transect_bearing_deg: 0, vertical_exaggeration: 1, cut_depth_m: 450, illumination_deg:315},
  brief: {subject: '', purpose: '', width_px: null, height_px: null, format: 'png'},
  approval: {status: 'draft', revision: null}
});

export const normalize = angle => ((angle % 360) + 360) % 360;
export const OBSERVER_SIDES = Object.freeze({
  north:0, northeast:45, east:90, southeast:135, south:180, southwest:225, west:270, northwest:315,
});
export function viewpointDirections(gaze) {
  return {observer_bearing_from_aim_deg:normalize(gaze+180), gaze_bearing_deg:normalize(gaze),
    screen_left_bearing_deg:normalize(gaze-90), screen_right_bearing_deg:normalize(gaze+90)};
}
export const shortestTurn = (from, to) => normalize(to - from + 180) - 180;
export const radians = degrees => degrees * Math.PI / 180;
export const bearing = (east, north) => normalize(Math.atan2(east, north) * 180 / Math.PI);
export const vector = (azimuth, distance) => ({east_m: Math.sin(radians(azimuth)) * distance,
  north_m: Math.cos(radians(azimuth)) * distance});
export const clone = value => JSON.parse(JSON.stringify(value));
export function freshScene(projectId) {
  const state = clone(DEFAULT);
  state.project_id = projectId;
  state.request = {...makeRequest(),input_route:'free-scene'};
  state.target = {id:'custom',east_m:0,north_m:0};
  state.camera = {...state.camera, azimuth_deg:0, left_offset_deg:30, right_offset_deg:30,
    horizontal_distance_m:1000, view_range_m:2500, height_agl_m:350, pitch_down_deg:20};
  return state;
}
export const viewRange = state => state.camera.view_range_m ??
  (state.terrain?Math.round(state.terrain.span_m*.21):(state.terrain_revision??1)<4?3570:DEFAULT.camera.view_range_m);

export function validate(state) {
  if (!state || state.schema_version !== SCENE_VERSION || !['synthetic','data-guided'].includes(state.scene_type)) throw Error('Unsupported scene specification');
  if (state.scene_type==='synthetic' && state.terrain_seed!==73182) throw Error('Unknown synthetic terrain');
  if (state.reference_model!==undefined && (state.reference_model!=='reference-valley'||state.scene_type!=='synthetic'||sameView(state))) throw Error('Invalid illustrative reference model');
  if (state.terrain_revision!==undefined && ![1,2,3,4,ISLAND_REVISION].includes(state.terrain_revision)) throw Error('Unknown terrain revision');
  if(state.camera_choices!==undefined&&(!Array.isArray(state.camera_choices)||state.camera_choices.some(key=>!CAMERA_PREFERENCE_FIELDS.includes(key))))
    throw Error('Invalid camera choices');
  const bound = state.scene_type==='data-guided' ? state.terrain?.span_m/2 : LIMIT;
  if (!Number.isFinite(bound) || bound<=0 || bound>LIMIT) throw Error('Invalid terrain extent');
  const c = state.camera, t = state.target;
  if (!c || !t || !['target_locked', 'camera_locked'].includes(c.anchor_mode) || !['symmetric', 'independent'].includes(c.fov_mode)) throw Error('Invalid camera mode');
  for (const [key, value] of Object.entries({azimuth: c.azimuth_deg, left: c.left_offset_deg, right: c.right_offset_deg,
    distance: c.horizontal_distance_m, range: viewRange(state), height: c.height_agl_m, pitch: c.pitch_down_deg,
    target_east: t.east_m, target_north: t.north_m})) if (!Number.isFinite(value)) throw Error(`Invalid ${key}`);
  if (c.left_offset_deg < 5 || c.left_offset_deg > 75 || c.right_offset_deg < 5 || c.right_offset_deg > 75 ||
      c.azimuth_deg < 0 || c.azimuth_deg >= 360 || !['manual','aim_point'].includes(c.pitch_mode) ||
      viewRange(state) < MIN_VIEW_RANGE || viewRange(state) > MAX_VIEW_RANGE ||
      c.horizontal_distance_m < 10 || c.horizontal_distance_m > 12000 || c.height_agl_m < 0 || c.height_agl_m > 5000 ||
      c.pitch_down_deg < -45 || c.pitch_down_deg > 90) throw Error('Camera value outside supported range');
  if (c.anchor_mode === 'camera_locked' && (!Number.isFinite(c.east_m) || !Number.isFinite(c.north_m))) throw Error('Camera position is required');
  if (c.locked_aim && ![c.locked_aim.east_m,c.locked_aim.north_m].every(n => Number.isFinite(n) && Math.abs(n) <= bound)) throw Error('Invalid locked aim point');
  if (c.fov_mode === 'symmetric' && Math.abs(c.left_offset_deg - c.right_offset_deg) > 1e-8) throw Error('Symmetric FOV sides differ');
  if (Math.abs(t.east_m) > bound || Math.abs(t.north_m) > bound) throw Error('Target outside terrain');
  const {dialogue, layers, style, representation, approval, brief} = state;
  if (!['guided', 'quick', 'expert'].includes(dialogue?.mode) || !SCENE_STAGES.includes(dialogue.stage) || !Number.isSafeInteger(dialogue.revision) || dialogue.revision < 1) throw Error('Invalid dialogue state');
  if (typeof t.id !== 'string' || !['hillshade','contours','rivers','fov'].every(id => typeof layers?.[id] === 'boolean') ||
      !['landforms','waves','weather'].every(id=>layers[id]===undefined||typeof layers[id]==='boolean')) throw Error('Invalid target or layers');
  if (typeof style?.style_id !== 'string' || (style.style_id === 'adjustable-realism'
    ? !Number.isInteger(style.realism_percent) || style.realism_percent < 10 || style.realism_percent > 100 || style.realism_percent % 10 !== 0
    : style.realism_percent !== null)) throw Error('Invalid style or realism level');
  if (!REPRESENTATIONS.includes(representation?.type)) throw Error('Invalid scientific representation');
  if (representation.companion!=null && (representation.companion!=='plan-view' || representation.companion===representation.type)) throw Error('Invalid supporting representation');
  for (const [key,min,max] of [['transect_bearing_deg',0,359],['vertical_exaggeration',1,3],['cut_depth_m',100,1600],['illumination_deg',0,359]]) {
    const value=representation[key];
    if(value!==undefined && (!Number.isFinite(value)||value<min||value>max)) throw Error(`Invalid ${key}`);
  }
  if (!(approval?.status === 'draft' && approval.revision === null) &&
      !(approval?.status === 'approved' && approval.revision === dialogue.revision)) throw Error('Invalid approval revision');
  if (brief && (typeof brief.subject !== 'string' || typeof brief.purpose !== 'string' ||
      ![brief.width_px, brief.height_px].every(n => n === null || (Number.isSafeInteger(n) && n >= 1)) ||
      !['png', 'jpeg', 'webp'].includes(brief.format))) throw Error('Invalid illustration brief');
  return validateRequest(state);
}

export function derive(state) {
  validate(state);
  const c = state.camera, v = vector(c.azimuth_deg, c.horizontal_distance_m);
  const anchor = c.locked_aim ?? state.target;
  const position = c.anchor_mode === 'target_locked'
    ? {east_m: anchor.east_m - v.east_m, north_m: anchor.north_m - v.north_m}
    : {east_m: c.east_m, north_m: c.north_m};
  const aim = c.anchor_mode === 'target_locked'
    ? {east_m: anchor.east_m, north_m: anchor.north_m}
    : {east_m: position.east_m + v.east_m, north_m: position.north_m + v.north_m};
  return {position, aim, left_azimuth_deg: normalize(c.azimuth_deg - c.left_offset_deg),
    right_azimuth_deg: normalize(c.azimuth_deg + c.right_offset_deg),
    horizontal_fov_deg: c.left_offset_deg + c.right_offset_deg, view_range_m: viewRange(state)};
}

export function cameraGeometry(state, elevation, aimHeight=elevation) {
  const pose=derive(state);
  const sample=point=>elevation(point.east_m,point.north_m);
  const ground=sample(pose.position);
  const aimElevation=aimHeight(pose.aim.east_m,pose.aim.north_m);
  const cameraElevation=Number.isFinite(ground) ? ground+state.camera.height_agl_m : null;
  const targetDistance=Math.hypot(state.target.east_m-pose.position.east_m,state.target.north_m-pose.position.north_m);
  const aimPitch=Number.isFinite(aimElevation) && cameraElevation !== null
    ? Math.atan2(cameraElevation-aimElevation,state.camera.horizontal_distance_m)*180/Math.PI : null;
  return {...pose, ground_elevation_m:ground, camera_elevation_m:cameraElevation, aim_elevation_m:aimElevation,
    horizontal_distance_to_feature_m:targetDistance, computed_pitch_to_aim_deg:aimPitch,
    effective_pitch_down_deg:state.camera.pitch_mode==='aim_point' ? aimPitch : state.camera.pitch_down_deg};
}

export function setAnchorMode(state, mode) {
  if (!['target_locked', 'camera_locked'].includes(mode)) throw Error('Invalid anchor mode');
  if (mode === state.camera.anchor_mode) return;
  const {position, aim} = derive(state);
  const bound=state.terrain?state.terrain.span_m/2:LIMIT;
  if (mode === 'target_locked' && (Math.abs(aim.east_m) > bound || Math.abs(aim.north_m) > bound)) throw Error('Aim point outside terrain');
  state.camera.anchor_mode = mode;
  state.camera.east_m = position.east_m;
  state.camera.north_m = position.north_m;
  state.camera.locked_aim = mode === 'target_locked' ? aim : null;
}

export function setObserverSide(state, side) {
  if (!Object.hasOwn(OBSERVER_SIDES,side)) throw Error('Choose a compass side for the observer');
  setAnchorMode(state,'target_locked');
  state.camera.azimuth_deg=normalize(OBSERVER_SIDES[side]+180);
}

export function setFovMode(state, mode) {
  if (!['symmetric', 'independent'].includes(mode)) throw Error('Invalid FOV mode');
  if (mode === 'symmetric') {
    const half = (state.camera.left_offset_deg + state.camera.right_offset_deg) / 2;
    state.camera.left_offset_deg = state.camera.right_offset_deg = half;
  }
  state.camera.fov_mode = mode;
}

export function setCameraPoint(state, kind, east, north) {
  const c=state.camera;
  const pose=derive(state);
  const position=kind==='observer' ? {east_m:east,north_m:north} : pose.position;
  const aim=kind==='aim' ? {east_m:east,north_m:north} : pose.aim;
  const dx=aim.east_m-position.east_m,dy=aim.north_m-position.north_m;
  const distance=Math.hypot(dx,dy);
  if(distance<10||distance>12000) throw Error('Observer and aim distance outside supported range');
  c.east_m=position.east_m;c.north_m=position.north_m;
  c.horizontal_distance_m=distance;c.azimuth_deg=bearing(dx,dy);
  c.anchor_mode=kind==='observer'?'target_locked':'camera_locked';
  c.locked_aim=kind==='observer'?aim:null;
  if(kind==='aim')state.target={id:'custom',east_m:east,north_m:north};
}

export function setAngle(state, handle, angle) {
  const c = state.camera;
  if (handle === 'A') c.azimuth_deg = normalize(angle);
  else if (handle === 'L' || handle === 'R') {
    const raw = handle === 'L' ? normalize(c.azimuth_deg - angle) : normalize(angle - c.azimuth_deg);
    const offset = Math.max(5, Math.min(75, raw > 180 ? 5 : raw));
    if (handle === 'L' || c.fov_mode === 'symmetric') c.left_offset_deg = offset;
    if (handle === 'R' || c.fov_mode === 'symmetric') c.right_offset_deg = offset;
  } else throw Error('Invalid handle');
  validate(state);
}

export function mutate(state, fn) {
  const next = clone(state); fn(next);
  next.dialogue.revision = (state.dialogue?.revision || 0) + 1;
  next.dialogue.parent_revision=state.dialogue.revision;
  if(state.dialogue.delta&&next.dialogue.delta!==undefined) {
    next.dialogue.history=[...(state.dialogue.history??[]),{revision:state.dialogue.revision,...state.dialogue.delta}];
    if(JSON.stringify(state.dialogue.delta)===JSON.stringify(next.dialogue.delta)) delete next.dialogue.delta;
  }
  next.approval = {status: 'draft', revision: null};
  return validate(next);
}

export function reopenDrawing(state, useLegacy=false) {
  const rendition=state.request?.art??(useLegacy?state.request?.legacy_art:null);
  if (!rendition) throw Error('No accepted drawing to reopen. Legacy drawings require an explicit selection.');
  if (isProtected(state)) throw Error('The protected sheet retains its existing view');
  if (!['panorama','annotated-panorama','scientific-2d'].includes(state.representation.type) && state.request.operation!=='style-only')
    throw Error('The saved representation must support viewpoint changes');
  const output=state.request.assets.find(asset=>asset.id===rendition.asset_id);
  return mutate(state,next=>{
    next.request.operation='camera-only';
    next.request.edit_scopes=['camera'];
    next.request.candidate=null;
    next.request.target_asset_id=output.id;
    next.request.original_asset_id??=output.id;
    next.brief.width_px=output.width_px;
    next.brief.height_px=output.height_px;
  });
}

export function readScene(source, catalog) {
  const state = clone(source);
  if (!state) throw Error('Missing scene');
  const legacyVersion=state.schema_version==='1.0.0';
  if(legacyVersion) state.schema_version=SCENE_VERSION;
  // Earlier exports included staleable derived fields and separate camera/layer steps.
  delete state.derived_camera;
  delete state.studio_base_revision;
  delete state.render_intent;
  delete state.usage;
  if (['camera','layers'].includes(state.dialogue?.stage)) state.dialogue.stage = 'scene';
  state.brief ??= clone(DEFAULT.brief);
  state.terrain_revision ??= 1;
  state.representation={...DEFAULT.representation,...state.representation};
  const modeAliases={'normal-scene':'panorama','standard-illustration':'panorama','sequential-illustration':'process-sequence','cutaway-illustration':'cutaway',
    'cross-section':'cutaway','exploded-view':'block-diagram'};
  state.representation.type=modeAliases[state.representation.type]??state.representation.type;
  if(state.representation.companion==='cross-section')state.representation.companion=null;
  state.layers={...DEFAULT.layers,...state.layers};
  if (state.camera) state.camera.view_range_m ??= viewRange(state);
  migrateRequest(state,legacyVersion);
  validate(state);
  if(state.scene_type==='data-guided') validateTerrain(state.terrain);
  else delete state.terrain;
  if (!catalog.profiles.some(profile => profile.id === state.style.style_id)) throw Error('Unknown style');
  return state;
}

export function validateTerrain(terrain){
  if(terrain?.schema!=='sgi-dem-grid-1' || !Number.isInteger(terrain.size) || terrain.size<3 || terrain.size>129 ||
      !Number.isFinite(terrain.span_m) || terrain.span_m<100 || terrain.span_m>17000 ||
      !Array.isArray(terrain.origin_m) || terrain.origin_m.length!==2 || !terrain.origin_m.every(Number.isFinite) ||
      typeof terrain.crs!=='string' || !terrain.crs || typeof terrain.source!=='string' ||
      !Array.isArray(terrain.elevations_m) || terrain.elevations_m.length!==terrain.size**2 ||
      terrain.elevations_m.some(value=>value!==null && !Number.isFinite(value)) ||
      !terrain.elevations_m.some(Number.isFinite)) throw Error('Invalid metric DEM grid');
  return terrain;
}
