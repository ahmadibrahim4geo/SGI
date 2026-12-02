import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {test} from 'node:test';
import {CAMERA_PREFERENCE_FIELDS,DEFAULT,REPRESENTATIONS,readScene,mutate} from '../interactive-workflow/camera-model.mjs';
import {INPUT_ROUTES,OPERATIONS,SCOPES_BY_OPERATION,currentArt} from '../interactive-workflow/scene-request.mjs';
import {CONSTRAINT_METHODS,CONSTRAINT_OPERATORS,CONSTRAINT_ORIGINS,CONSTRAINT_SCOPES,CONSTRAINT_STRENGTHS,GATES,makeConstraint} from '../interactive-workflow/scene-constraints.mjs';
import {prepareSession,applyDelta,mergeStudio,recordRendition,registerMaskReview,reopenRendition} from '../interactive-workflow/scene-session.mjs';
import {buildBrief} from '../interactive-workflow/scene-brief.mjs';
import {executeDrawing,scopedRepair} from '../interactive-workflow/scene-execution.mjs';

const read = path => JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'));
const catalog=read('../references/styles/registry.json');
const schema=read('../interactive-workflow/scene.schema.json');
const pixels={width_px:3840,height_px:2160,format:'png'};
const python=process.env.SGI_PYTHON??'python';
const basic={brief:{subject:'Alluvial fan',...pixels}};
const terms=(scene,path)=>scene.request.constraints.filter(c=>c.path===path&&c.resolution==='active');
const visible=(id,value)=>makeConstraint('content.visible',value,{id,operator:'include'});
const no=(id,value)=>makeConstraint('content.entities',value,{id,operator:'exclude'});
const small={width_px:8,height_px:8,format:'png'};
const demoAsset=(id,role,details={})=>({id,role,name:id+'.png',...details});
const adapter=(scene,render,overrides={})=>{
  const brief=buildBrief(scene,catalog);
  const operation=brief.target?'edit':'generate';
  const requested=`${brief.output.width_px}x${brief.output.height_px}`;
  return {render,capabilities:{id:'test-tool',model:'test-model',operations:['generate','edit'],edit_target:true,mask:true,guides:true,
    formats:['png'],geometry_controlled:true,size_preflight:{status:'supported',surface:'test-tool',model:'test-model',operation,requested,
      settings:{size:requested}},...overrides}};
};

const sampleArabic='ارسم ظاهرة المروحة الفيضية عند مخرج وادٍ جاف من سلسلة جبلية إلى سهل صحراوي. عايز مشهد بانورامي ثلاثي الأبعاد في المظهر، بأسلوب الكرتون الكلاسيكي. الكاميرا من الجنوب الغربي وتنظر نحو المروحة، على ارتفاع 800 متر فوق الأرض تحت الكاميرا، على مسافة أفقية 2500 متر، بميل 35 درجة لأسفل ومجال رؤية أفقي 60 درجة ومدى تغطية 4000 متر. اعملها 4K UHD أفقي 3840×2160 PNG. ممنوع المباني والأشجار والكتابات والأسهم، وممنوع إظهار مياه دائمة. لازم يكون مخرج الوادي وقمة المروحة واتجاه انتشار الرواسب ظاهرين. المشهد مفاهيمي ومش هرفع GIS أو DEM، وفوضتك في الإضاءة والألوان الطبيعية وتفاصيل السياق المتوافقة فقط.';
const sampleEnglish='Draw an alluvial fan at the mouth of a dry wadi where a mountain range meets a desert plain. Use a 3D-looking panorama in classic cartoon style. Place the camera southwest looking toward the fan, 800 m AGL, 2500 m horizontal distance, 35° downward tilt, 60° horizontal FOV, 4000 m coverage. Use 3840×2160 landscape PNG. Exclude buildings, trees, writing, arrows and perennial water. Show the wadi outlet, fan apex and sediment dispersal direction. This is conceptual without GIS or DEM. You may choose lighting, natural colors and compatible contextual details.';
const sample=(user_request)=>prepareSession({...basic,user_request,style:{style_id:'classic-cartoon'},representation:{type:'panorama'},
  observer_side:'southwest',camera:{horizontal_distance_m:2500,height_agl_m:800,pitch_down_deg:35,pitch_mode:'manual',
    horizontal_fov_deg:60,view_range_m:4000,north_reference:'conceptual'},
  request:{constraints:[no('no-buildings','building'),no('no-trees','tree'),no('no-water','perennial-water'),
    makeConstraint('text.enabled',false),makeConstraint('text.arrows',false),
    makeConstraint('content.stage','dry'),makeConstraint('content.setting','mountain-front-to-desert-plain'),
    makeConstraint('representation.appearance','3d-looking'),makeConstraint('scene.accuracy','conceptual'),
    makeConstraint('camera.aim_subject','alluvial-fan'),
    visible('outlet','outlet'),visible('apex','apex'),visible('dispersal','sediment-dispersal'),
    ...['lighting','palette.natural','content.context'].map(path=>makeConstraint(path,null,{strength:'delegated',origin:'delegated'}))]}},catalog);

test('T01 T02 T04 T08 T32: structured Arabic/English intake produces the same exact contract and mock tool input',async()=>{
  const ar=sample(sampleArabic),en=sample(sampleEnglish);
  assert.deepEqual(ar.request.constraints,en.request.constraints);
  for(const [scene,words] of [[ar,sampleArabic],[en,sampleEnglish]]) {
    const dispatch=await executeDrawing(scene,catalog,adapter(scene,async sent=>({receipt:sent.project_id})));
    assert.equal(dispatch.preflight.status,'READY');
    assert.equal(dispatch.preflight.question,null);
    assert.equal(dispatch.sent.user_request,words);
    assert.equal(dispatch.sent.subject,'Alluvial fan');
    assert.equal(dispatch.sent.input_route,'free-scene');
    assert.equal(dispatch.sent.style.style_id,'classic-cartoon');
    assert.equal(dispatch.sent.representation.type,'panorama');
    assert.equal(dispatch.sent.representation.appearance,'3d-looking');
    assert.deepEqual(dispatch.sent.output,pixels);
    assert.equal(dispatch.sent.assets.length,0);
    for(const [key,value] of Object.entries({observer_bearing_from_aim_deg:225,gaze_bearing_deg:45,
      horizontal_distance_m:2500,height_agl_m:800,pitch_down_deg:35,horizontal_fov_deg:60,view_range_m:4000})) {
      assert.equal(dispatch.sent.camera[key],value);
    }
    assert.equal(dispatch.sent.camera.position,undefined);
    assert.equal(dispatch.sent.camera.aim_subject,'alluvial-fan');
    assert.equal(dispatch.observed,null);
    assert.deepEqual(dispatch.sent.constraints.filter(c=>c.operator==='exclude').map(c=>c.id),['no-buildings','no-trees','no-water']);
    assert.equal(dispatch.sent.constraints.filter(c=>c.strength==='delegated').length,3);
    assert.equal(dispatch.sent.constraints.find(c=>c.path==='content.stage').value,'dry');
  }
  const noGeometry=await executeDrawing(ar,catalog,adapter(ar,()=>assert.fail('No dispatch'),{geometry_controlled:false}));
  assert.equal(noGeometry.preflight.status,'UNSUPPORTED');
});

test('T03 T05 T23 T30 T31: grouped blockers, research routing and observed tool capabilities',async()=>{
  const missing=prepareSession({mode:'guided',request:{constraints:[makeConstraint('content.phase',null,
    {resolution:'unresolved',user_reference:'Which process stage?'})]}},catalog);
  const noCall=()=>assert.fail('A blocked request reached the adapter');
  const blocked=await executeDrawing(missing,catalog,adapter(missing,noCall));
  assert.equal(blocked.preflight.status,'NEEDS_INPUT');
  assert.equal(blocked.preflight.reasons.length,3);
  assert.match(blocked.preflight.question,/Which process stage.*subject.*width and height/);
  const research=prepareSession({task:'development'},catalog);
  assert.equal((await executeDrawing(research,catalog,adapter(research,noCall))).sent,null);
  const artReference=demoAsset('ink-style','style-reference');
  const scene=prepareSession({...basic,request:{assets:[artReference]}},catalog);
  const absent=await executeDrawing(scene,catalog);
  assert.equal(absent.preflight.status,'UNSUPPORTED');
  assert.equal(absent.sent,null);
  const sizes={status:'unsupported',surface:'test-tool',model:'test-model',operation:'generate',
    requested:'3840x2160',examples:['1536x1024']};
  const unsupported=await executeDrawing(scene,catalog,adapter(scene,noCall,{size_preflight:sizes}));
  assert.deepEqual(unsupported.preflight.reasons[0].size_preflight.examples,['1536x1024']);
  const done=await executeDrawing(scene,catalog,adapter(scene,async sent=>{
    assert.equal(sent.edit_target,null);
    assert.deepEqual(sent.assets,[artReference]);
  }));
  assert.equal(done.sent.operation,'generate');
});

test('T06–T13 T16: observer and gaze, Studio transfer, limits and contradictions',()=>{
  const scene=prepareSession({...basic,observer_side:'west',camera:{height_agl_m:800,left_offset_deg:25,right_offset_deg:35}},catalog);
  const original=buildBrief(scene,catalog);
  assert.equal(original.camera.observer_bearing_from_aim_deg,270);
  assert.equal(original.camera.gaze_bearing_deg,90);
  assert.equal(original.camera.horizontal_fov_deg,60);
  assert.equal(scene.camera.fov_mode,'independent');
  const edited=mutate(scene,next=>{next.camera.height_agl_m=1200;});
  edited.studio_base_revision=scene.dialogue.revision;
  edited.approval={status:'approved',revision:edited.dialogue.revision};
  const merged=mergeStudio(scene,edited,catalog);
  assert(merged.camera_choices.includes('height_agl_m'));
  assert.equal(buildBrief(merged,catalog).camera.height_agl_m,1200);
  assert.equal(terms(merged,'camera.left_offset_deg')[0].value,25);
  assert.throws(()=>mergeStudio(merged,edited,catalog),/stale scene/);
  const west=buildBrief(prepareSession({...basic,camera:{gaze_bearing_deg:270}},catalog),catalog);
  assert.equal(west.camera.gaze_bearing_deg,270);
  assert.equal(west.camera.observer_bearing_from_aim_deg,undefined);
  for (const [input,expected] of [[360,0],[359,359]]) {
    const north=buildBrief(prepareSession({...basic,camera:{azimuth_deg:input,north_reference:'true'}},catalog),catalog);
    assert.equal(north.camera.azimuth_deg,expected);
    assert.equal(north.camera.north_reference,'true');
  }
  const large=buildBrief(prepareSession({...basic,camera:{height_agl_m:7000,horizontal_distance_m:25000}},catalog),catalog);
  assert.equal(large.camera.height_agl_m,7000);
  assert.equal(large.camera.horizontal_distance_m,25000);
  assert.deepEqual(large.preview_camera.unrepresented,['height_agl_m','horizontal_distance_m']);
  assert.equal(buildBrief(prepareSession(basic,catalog),catalog).resolved_camera,null);
  for(const camera of [{height_agl_m:-1},{pitch_down_deg:999},{horizontal_fov_deg:900},
    {pitch_mode:'aim_point',pitch_down_deg:35},{fov_mode:'symmetric',left_offset_deg:25,right_offset_deg:35},
    {pitch_mode:'manual',pitch_down_deg:35,require_centered_aim:true,horizontal_distance_m:2500,camera_elevation_m:800,aim_elevation_m:0}]) {
    assert.equal(buildBrief(prepareSession({...basic,camera},catalog),catalog).readiness.status,'CONFLICT');
  }
});

test('T17–T22 T38 T49: five sequential edits, atomic scope and revisions',()=>{
  let scene=sample(sampleArabic);
  let unchangedChecks=0;
  const step=(operation,updates,edit_scopes)=>{
    const before=scene;
    const paths=updates.map(([path])=>path);
    scene=applyDelta(before,{base_revision:before.dialogue.revision,operation,edit_scopes,allowed_paths:paths,
      constraints:updates.map(([path,value])=>{
        const prior=terms(before,path)[0];
        return {path,value,origin:'user-explicit',...(prior?{replaces:prior.id}:{})};
      })},catalog);
    for(const c of before.request.constraints.filter(c=>!paths.includes(c.path)&&c.resolution==='active')) {
      const inherited=scene.request.constraints.find(n=>n.id===c.id);
      assert.deepEqual({...inherited,inherited_from:undefined},{...c,inherited_from:undefined});
      unchangedChecks++;
    }
    assert.equal(scene.dialogue.parent_revision,before.dialogue.revision);
    assert.equal(scene.project_id,before.project_id);
  };
  step('camera-only',[['camera.height_agl_m',1200]]);
  step('camera-only',[['camera.observer_bearing_from_aim_deg',270],['camera.azimuth_deg',90]]);
  step('style-only',[['palette.rock_saturation','decreased']]);
  step('content-edit',[['text.arrows',{count:1,meaning:'sediment-dispersal'}]]);
  step('style-only',[['style.id','japanese-anime']]);
  assert.equal(scene.dialogue.revision,6);
  assert.equal(scene.dialogue.history.length,4);
  assert.equal(unchangedChecks,157);
  assert.equal(scene.request.user_request,sampleArabic);
  assert.equal(terms(scene,'text.enabled')[0].value,false);
  assert.equal(scene.request.constraints.find(c=>c.id==='text.arrows').resolution,'superseded');
  assert.equal(buildBrief(scene,catalog).camera.height_agl_m,1200);
  const snapshot=structuredClone(scene);
  assert.throws(()=>applyDelta(scene,{base_revision:6,operation:'camera-only',edit_scopes:['style'],
    allowed_paths:['style.id'],constraints:[{path:'style.id',value:'classic-cartoon'}]},catalog),/authorized/);
  assert.throws(()=>applyDelta(scene,{base_revision:5,operation:'camera-only'},catalog),/Stale/);
  assert.deepEqual(scene,snapshot);
  const target=demoAsset('source','edit-image',pixels);
  const content=prepareSession({operation:'content-edit',camera:{height_agl_m:1100},
    request:{assets:[target],target_asset_id:target.id}},catalog);
  const update=applyDelta(content,{operation:'compound-edit',base_revision:1,edit_scopes:['camera','content'],
    allowed_paths:['content.stage','camera.height_agl_m'],constraints:[
      {path:'content.stage',value:'dry'},{path:'camera.height_agl_m',value:1200,origin:'user-explicit',replaces:'camera.height_agl_m'}
    ]},catalog);
  assert.equal(update.request.operation,'compound-edit');
  assert.equal(buildBrief(update,catalog).target.id,'source');
  assert.deepEqual(buildBrief(update,catalog).output,pixels);
  assert.equal(buildBrief(update,catalog).camera.height_agl_m,1200);
  const bound=prepareSession({...basic,request:{assets:[{id:'aoi',name:'area',role:'study-area'}]}},catalog);
  const wider=applyDelta(bound,{operation:'camera-only',base_revision:1,allowed_paths:['camera.view_range_m'],
    constraints:[{path:'camera.view_range_m',value:4000}]},catalog);
  assert.equal(wider.request.spatial_scope,'bounded');
  assert.deepEqual(wider.request.assets,bound.request.assets);
  assert.throws(()=>applyDelta(bound,{operation:'content-edit',base_revision:1,allowed_paths:['scope.spatial'],
    constraints:[{path:'scope.spatial',value:'open'}]},catalog),/scope/);
});

test('T14 T15 T16 T24 T35–T40 T48: spatial contract, GIS metadata and registered profiles',()=>{
  const entities=[{id:'outlet',kind:'wadi outlet',role:'supporting',certainty:'conceptual'},
    {id:'ridge',kind:'ridge',role:'optional',certainty:'conceptual'}];
  const relations=[{from:'outlet',to:'ridge',type:'occluded-by',method:'geometry',validity:'supported',visibility:'optional'}];
  const fixture=constraints=>prepareSession({...basic,request:{constraints,science:{entities,relations}}},catalog);
  assert.equal(buildBrief(fixture([]),catalog).readiness.status,'READY');
  assert.equal(buildBrief(fixture([visible('show-outlet','outlet')]),catalog).readiness.status,'CONFLICT');
  const image=demoAsset('source','edit-image',pixels);
  const view=prepareSession({operation:'camera-only',request:{assets:[image],target_asset_id:'source'}},catalog);
  assert.equal(buildBrief(view,catalog).approximate_hidden_geometry,true);
  const inventory={datasets:[{format:'GTiff',name:'elevation.tif',raster:{crs:{authority:'EPSG:32636',
    horizontal_units:'metre',vertical_reference:'Local'},bands:[{units:'m',nodata:-9999}]}},
    {format:'GeoJSON',name:'region',layers:[{layer_name:'region',crs:{authority:'EPSG:32636'}}]}]};
  const map=demoAsset('source','protected-map',pixels);
  const guided=prepareSession({operation:'content-edit',request:{assets:[map],target_asset_id:'source'},
    gis_inventory:inventory,gis_roles:{'elevation.tif':'elevation-guide',region:'study-area'}},catalog);
  assert.equal(guided.request.input_route,'map-guides');
  assert.equal(guided.request.assets[1].gis_raster.bands[0].nodata,-9999);
  assert.equal(guided.request.assets[1].crs,'EPSG:32636');
  for(const type of REPRESENTATIONS) {
    const b=buildBrief(prepareSession({...basic,style:{style_id:'pen-and-ink'},representation:{type}},catalog),catalog);
    assert.equal(b.representation.type,type);
    assert.equal(b.style.style_id,'pen-and-ink');
  }
  for(const [style,value] of [[{style_id:'adjustable-realism'},60],[{style_id:'adjustable-realism',realism_percent:80},80]]) {
    assert.equal(buildBrief(prepareSession({...basic,style},catalog),catalog).style.realism_percent,value);
  }
  const impossible=prepareSession({...basic,request:{science:{entities,relations:[
    {from:'outlet',to:'ridge',type:'flows-to',visibility:'required',validity:'contradicted',condition:'uphill under the observed slope'}
  ]}}},catalog);
  assert.equal(buildBrief(impossible,catalog).readiness.status,'CONFLICT');
});

test('T28 T29: protected canvas conflicts survive normalization',async()=>{
  for(const output of [pixels,{...small,format:'jpeg'}]) {
    const scene=prepareSession({operation:'protected-map',brief:output,request:{
      target_asset_id:'map',assets:[demoAsset('map','protected-map',small)]}},catalog);
    const result=await executeDrawing(scene,catalog,adapter(scene,()=>assert.fail('Conflicted map should not dispatch')));
    assert.equal(result.preflight.status,'CONFLICT');
    assert.equal(scene.request.operation,'content-edit');
    assert(result.preflight.reasons.some(({constraint_ids})=>constraint_ids.some(id=>id.startsWith('lock.output.'))));
    assert.deepEqual(result.requested.output,output);
  }
});

test('An ordinary image can change canvas with an explicit output transform and verified tool support',async()=>{
  const target=demoAsset('source','edit-image',small);
  const scene=prepareSession({operation:'content-edit',request:{assets:[target],target_asset_id:'source'}},catalog);
  const delta={operation:'compound-edit',base_revision:1,edit_scopes:['output'],
    allowed_paths:['output.width_px','output.height_px','output.transform'],
    constraints:[{path:'output.width_px',value:16},{path:'output.height_px',value:16}]};
  assert.throws(()=>applyDelta(scene,delta,catalog),/Incompatible requirements/);
  const permitted=applyDelta(scene,{...delta,output_transform:'rescale'},catalog);
  const tool=adapter(permitted,async()=>({receipt:'mock resized canvas'}));
  assert.equal((await executeDrawing(permitted,catalog,tool)).preflight.status,'UNSUPPORTED');
  tool.capabilities.output_transforms=['rescale'];
  const dispatched=await executeDrawing(permitted,catalog,tool);
  assert.equal(dispatched.sent.output_transform,'rescale');
  assert.deepEqual(dispatched.sent.output,{width_px:16,height_px:16,format:'png'});
});

test('T46 T47: migration and schema match runtime vocabulary; full wording and unknown clauses survive',()=>{
  const p=schema.properties,q=p.request.properties,c=schema.$defs.constraint.properties;
  for(const [actual,expected] of [[q.operation.enum,OPERATIONS],[q.input_route.enum,INPUT_ROUTES],
    [p.camera_choices.items.enum,CAMERA_PREFERENCE_FIELDS],[p.representation.properties.type.enum,REPRESENTATIONS],
    [c.operator.enum,CONSTRAINT_OPERATORS],[c.origin.enum,CONSTRAINT_ORIGINS],[c.scope.enum,CONSTRAINT_SCOPES],
    [c.strength.enum,CONSTRAINT_STRENGTHS],[c.verification.enum,CONSTRAINT_METHODS]]) assert.deepEqual(actual,expected);
  const legacy={...structuredClone(DEFAULT),schema_version:'1.0.0',project_id:'saved',camera_choices:['azimuth_deg'],
    brief:{...pixels,subject:'A protected legacy drawing',purpose:'Original purpose'},request:{
      operation:'protected-map',spatial_scope:'bounded',labels:false,target_asset_id:'map',art:null,
      assets:[demoAsset('map','protected-map',pixels)]}};
  const migrated=readScene(legacy,catalog);
  assert.equal(migrated.schema_version,p.schema_version.const);
  assert.equal(migrated.request.original_asset_id,'map');
  assert.equal(migrated.request.operation,'content-edit');
  assert.deepEqual(migrated.request.edit_scopes,SCOPES_BY_OPERATION['content-edit']);
  assert.equal(terms(migrated,'camera.azimuth_deg')[0].value,35);
  assert.equal(terms(migrated,'text.labels')[0].value,false);
  assert.deepEqual(readScene(migrated,catalog),migrated);
  const long='وصف تفصيلي غير مختصر '.repeat(80);
  const novel=makeConstraint('content.unfamiliar_requirement',long);
  const modern=prepareSession({brief:{...pixels,subject:long,purpose:long},user_request:long,request:{constraints:[novel]}},catalog);
  assert.equal(buildBrief(modern,catalog).subject,long);
  assert.equal(modern.request.user_request,long);
  assert.deepEqual(terms(modern,novel.path)[0],novel);
});

function fixtureFiles(t) {
  const folder=mkdtempSync(join(tmpdir(),'sgi-acceptance-'));
  t.after(()=>rmSync(folder,{recursive:true,force:true}));
  const files=Object.fromEntries(['source','mask','white','clean','violation','second'].map(id=>[id,join(folder,id+'.png')]));
  const code=`from PIL import Image
import sys
a, b, c, d, e, f = sys.argv[1:]
source = Image.new("RGB", (8, 8), "white")
source.save(a)
mask = Image.new("L", (8, 8))
mask.putpixel((2, 2), 255)
mask.save(b)
Image.new("L", (8, 8), 255).save(c)
source.putpixel((2, 2), (0, 0, 255))
source.save(d, dpi=(300, 300))
source.putpixel((7, 7), (245, 0, 0))
source.save(e)
source.putpixel((7, 7), (0, 245, 0))
source.save(f)
`;
  const py=spawnSync(python,['-B','-c',code,...Object.values(files)],{encoding:'utf8'});
  assert.equal(py.status,0,py.error?.message??py.stderr);
  return files;
}
const sha=file=>createHash('sha256').update(readFileSync(file)).digest('hex');
const proof=(scene,report,overrides={})=>report.criteria.filter(c=>['visual-review','scientific-review'].includes(c.method))
  .map(c=>({project_id:scene.project_id,revision:scene.dialogue.revision,artifact_id:report.artifact_id,
    artifact_sha256:report.artifact_sha256,source_asset_id:scene.request.target_asset_id,
    source_sha256:scene.request.assets.find(a=>a.id===scene.request.target_asset_id)?.sha256,
    criterion_id:c.criterion_id,method:c.method,status:'VERIFIED',reviewer:'Synthetic fixture test',
    observations:[{region:[0,0,1,1],covers_entire_artifact:true,description:'Read known fixture pixels.',
      observed:Object.hasOwn(overrides,c.criterion_id)?overrides[c.criterion_id]:c.expected??true,
      source_comparison:'Compared to the original fixture.',basis:'Synthetic test assertions only.'}]}));

test('T33 T41–T45: actual decoder, stale evidence, partial result and bounded repair',async t=>{
  const files=fixtureFiles(t);
  const scene=prepareSession({brief:{subject:'Fixture',...small,dpi:300},request:{constraints:[no('no-building','building')]}},catalog);
  const asset=demoAsset('candidate','rendition');
  const options={file:files.clean};
  assert.throws(()=>recordRendition(scene,{...asset,width_px:7},catalog,options),/measured width_px/);
  assert.throws(()=>recordRendition(scene,{...asset,format:'jpeg'},catalog,options),/measured format/);
  const first=recordRendition(scene,asset,catalog,options);
  const firstReport=first.request.assets.at(-1).acceptance;
  assert.equal(firstReport.measurement.sha256,sha(files.clean));
  assert.equal(firstReport.criteria.find(c=>c.criterion_id==='output.dpi').status,'VERIFIED');
  assert.equal(first.request.art,null);
  const fake=structuredClone(first);
  fake.request.assets.at(-1).acceptance.status='accepted';
  fake.request.art=fake.request.candidate;
  assert.throws(()=>readScene(fake,catalog),/accepted rendition evidence/);
  const execution=await executeDrawing(scene,catalog,adapter(scene,async()=>({id:asset.id,file:files.clean})));
  const reviews=proof(scene,firstReport,{'no-building':[]});
  const passing=recordRendition(first,asset,catalog,{...options,reviews,execution});
  assert.equal(currentArt(passing).id,asset.id);
  assert.deepEqual(Object.values(passing.request.assets.at(-1).acceptance.gates),GATES.map(()=> 'VERIFIED'));
  assert.equal(reopenRendition(passing,catalog).request.target_asset_id,asset.id);
  const candidate=demoAsset('next','rendition');
  const stale=recordRendition(passing,candidate,catalog,{file:files.second,reviews,execution});
  assert.equal(stale.request.art.asset_id,asset.id);
  assert.equal(stale.request.assets.at(-1).acceptance.criteria.find(c=>c.criterion_id==='gate.visual').status,'NOT RUN');
  const pastRevision=applyDelta(passing,{operation:'style-only',base_revision:1,allowed_paths:['palette.rock'],
    constraints:[{path:'palette.rock',value:'ochre'}]},catalog);
  const revisionEvidence=recordRendition(pastRevision,candidate,catalog,{...options,reviews,execution});
  assert.equal(revisionEvidence.request.art.revision,1);
  assert.equal(revisionEvidence.request.candidate.revision,2);
  const fail=recordRendition(first,asset,catalog,{...options,
    reviews:proof(scene,firstReport,{'no-building':['building']}),execution});
  assert.equal(fail.request.assets.at(-1).acceptance.status,'rejected');
  assert.equal(fail.request.art,null);
  const partial=recordRendition(first,asset,catalog,{...options,execution,reviews:reviews.map(r=>
    r.criterion_id==='gate.science'?{...r,status:'PARTIAL'}:r)});
  assert.equal(partial.request.assets.at(-1).acceptance.status,'partial');
  const repair={strategy:'masked-local-edit',constraint_ids:['no-building'],status:'failed'};
  assert.equal(scopedRepair([repair],repair,['no-building']),true);
  assert.equal(scopedRepair([repair,repair],repair,['no-building']),false);
  assert.equal(scopedRepair([],{...repair,constraint_ids:['other']},['no-building']),false);
});

test('T25 T26 T27: reviewed mask, hashes and decoded outside-pixel failure',async t=>{
  const files=fixtureFiles(t);
  const map=demoAsset('source','protected-map',{...small,sha256:sha(files.source)});
  const makeMap=(file,registered=true)=>prepareSession({operation:'content-edit',request:{target_asset_id:'source',
    assets:[map,demoAsset('mask','edit-mask',{...small,sha256:sha(file)})],
    mask_review:registered?{source_asset_id:'source',mask_asset_id:'mask',source_sha256:sha(files.source),
      mask_sha256:sha(file),registered:true,revision:1,authorization:'Pixel (2,2) only',observation:'Pixel in the same grid'}:null}},catalog);
  const valid=makeMap(files.mask),options={sourceFile:files.source,maskFile:files.mask};
  assert.equal(buildBrief(makeMap(files.mask,false),catalog).readiness.status,'NEEDS_INPUT');
  const reviewed=registerMaskReview(makeMap(files.mask,false),{revision:1,mask_asset_id:'mask',registered:true,
    authorization:'Pixel (2,2) only',observation:'Placed in the common pixel grid.'},catalog,options);
  assert.equal(buildBrief(reviewed,catalog).readiness.status,'READY');
  const white=makeMap(files.white);
  const blocked=await executeDrawing(white,catalog,adapter(white,()=>assert.fail('Full mask must block dispatch')),
    {...options,maskFile:files.white});
  assert.equal(blocked.preflight.status,'UNSUPPORTED');
  for(const [file,expected] of [[files.clean,0],[files.violation,1]]) {
    const asset=demoAsset('map-preview','rendition');
    const candidate=recordRendition(valid,asset,catalog,{...options,file});
    const report=candidate.request.assets.at(-1).acceptance;
    const check=report.criteria.find(c=>c.criterion_id==='lock.source.protected_pixels');
    assert.equal(report.mask_review.status,'VERIFIED');
    assert.equal(report.pixel_mask.sha256.mask,sha(files.mask));
    assert.equal(check.status,expected?'FAILED':'VERIFIED');
    assert.equal(check.observed,expected);
    assert.equal(candidate.request.art,null);
    assert.throws(()=>registerMaskReview(candidate,{revision:1},catalog,options),/candidate already exists/);
  }
});
