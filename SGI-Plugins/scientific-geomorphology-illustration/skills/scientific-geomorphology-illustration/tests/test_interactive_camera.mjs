import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {DEFAULT, clone, derive, cameraGeometry, setAnchorMode, setFovMode, setAngle, validate, mutate} from '../interactive-workflow/camera-model.mjs';
import {buildBrief} from '../interactive-workflow/scene-brief.mjs';

test('north crossing, asymmetric FOV and symmetric conversion', () => {
  const s = clone(DEFAULT); s.camera.azimuth_deg = 45; s.camera.left_offset_deg = s.camera.right_offset_deg = 50;
  assert.equal(derive(s).left_azimuth_deg, 355); assert.equal(derive(s).right_azimuth_deg, 95);
  setAngle(s, 'A', 90); assert.equal(derive(s).horizontal_fov_deg, 100); assert.equal(derive(s).left_azimuth_deg, 40);
  setFovMode(s, 'independent'); s.camera.left_offset_deg = 20; s.camera.right_offset_deg = 60;
  setFovMode(s, 'symmetric'); assert.equal(s.camera.left_offset_deg, 40); assert.equal(s.camera.right_offset_deg, 40);
  setAngle(s, 'A', 359); assert.equal(derive(s).left_azimuth_deg, 319);
});

test('camera and target anchors retain positions during mode switch', () => {
  const s = clone(DEFAULT); s.target.east_m = s.target.north_m = 0;
  s.camera.azimuth_deg = 90; s.camera.horizontal_distance_m = 1000;
  const first = derive(s); assert.ok(Math.abs(first.position.east_m + 1000) < 1e-8);
  setAnchorMode(s, 'camera_locked'); assert.deepEqual(derive(s).position, first.position);
  assert.deepEqual(derive(s).aim, first.aim);
  setAngle(s, 'A', 0); assert.ok(Math.abs(derive(s).aim.north_m - 1000) < 1e-8);
  const updated = derive(s);
  const feature = clone(s.target);
  setAnchorMode(s, 'target_locked');
  assert.ok(Math.hypot(derive(s).position.east_m-updated.position.east_m, derive(s).position.north_m-updated.position.north_m)<1e-8);
  assert.deepEqual(derive(s).aim, updated.aim);
  assert.deepEqual(s.target, feature);
});

test('exported state validates, invalid import fails, mutation invalidates approval', () => {
  const s = clone(DEFAULT); s.approval = {status: 'approved', revision: 1};
  const next = mutate(s, n => {n.style.style_id = 'japanese-anime';});
  assert.equal(next.approval.status, 'draft');
  assert.deepEqual(validate(JSON.parse(JSON.stringify(next))), next);
  next.camera.left_offset_deg = 91; assert.throws(() => validate(next));
});

test('aim tilt uses camera ground, AGL and target elevation independently of range', () => {
  const scene=clone(DEFAULT);
  Object.assign(scene.target,{east_m:0,north_m:0});
  Object.assign(scene.camera,{azimuth_deg:0,horizontal_distance_m:100,height_agl_m:30,pitch_mode:'aim_point'});
  const sample=(_east,north)=>north===0?70:140;
  const aimed=cameraGeometry(scene,sample);
  assert.equal(aimed.camera_elevation_m,170);
  assert.equal(aimed.horizontal_distance_to_feature_m,100);
  assert.equal(aimed.effective_pitch_down_deg,45);
  scene.camera.view_range_m=700;
  const extended=cameraGeometry(scene,sample);
  assert.deepEqual(extended,{...aimed,view_range_m:700});
  assert.equal(cameraGeometry(scene,(_east,north)=>north===0?null:140).effective_pitch_down_deg,null);
});

test('synthetic choices cannot replace an edited sheet or supply the requested subject', () => {
  const catalog=JSON.parse(readFileSync(new URL('../references/styles/registry.json',import.meta.url),'utf8'));
  const demo=clone(DEFAULT);
  demo.style={style_id:'pen-and-ink',realism_percent:null};
  demo.representation.type='exploded-view';
  const reference=buildBrief(demo,catalog);
  assert.equal(reference.subject,null);
  assert.equal(reference.representation,'block-diagram');
  assert.equal(reference.usage,'synthetic-preview-preferences-only');
  const protectedSheet=buildBrief(demo,catalog,'protected-sheet');
  assert.equal(protectedSheet.style.style_id,'pen-and-ink');
  assert.equal(protectedSheet.representation,undefined);
  assert.equal(protectedSheet.camera,undefined);
  assert(protectedSheet.preserve.includes('projection and view'));
  assert.equal(buildBrief(demo,catalog,'demo-reproduction').subject,'River valley');
});
