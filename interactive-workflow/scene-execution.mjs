import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {buildBrief} from './scene-brief.mjs';
import {bindingConstraints, equivalent, gateForMethod, GATES, isDigest, VERIFY_STATES, verifyValue} from './scene-constraints.mjs';
import {isProtected, maskReviewIssue, targetAsset} from './scene-request.mjs';

const scriptPath = name=>fileURLToPath(new URL('../scripts/'+name,import.meta.url));
const observedDispatches = new WeakMap();
function runChecker(name,args,options,exitCodes=[0]) {
  const run=spawnSync(options.python??process.env.SGI_PYTHON??'python',['-B',scriptPath(name),...args],
    {encoding:'utf8',windowsHide:true});
  if(run.error||!exitCodes.includes(run.status)) throw Error(run.error?.message||run.stderr.trim()||`Checker exited ${run.status}`);
  return JSON.parse(run.stdout);
}
export const inspectImage=(file,options={},flags=[])=>runChecker('check_dimensions.py',[file,'--inspect',...flags],options);

export function executionPreflight(brief,tool) {
  if (!brief.readiness.render) return brief.readiness;
  const unsupported=(reason,paths=[],details={})=>({status:'UNSUPPORTED',outcome:'BLOCKED',render:false,question:null,
    reasons:[{reason,constraint_ids:bindingConstraints(brief.constraints).filter(c=>paths.includes(c.path)).map(c=>c.id),...details}]});
  if(!tool?.id) return unsupported('No active drawing tool is available.');
  const hard=bindingConstraints(brief.constraints);
  const operation=brief.target?'edit':'generate';
  if(!tool.operations?.includes(operation))return unsupported(`The active tool does not support ${operation}.`);
  if(brief.target&&!tool.edit_target)return unsupported('The active edit route cannot bind the selected source.');
  if(brief.requires_reviewed_mask&&!tool.mask)return unsupported('The active route cannot apply the authorized mask.');
  if(brief.assets.some(asset=>['style-reference','vector-guide','elevation-guide'].includes(asset.role))&&!tool.guides)
    return unsupported('The active tool cannot use the supplied guides.');
  if(!(tool.deliverables??['still-image']).includes(brief.deliverable))return unsupported('The active tool does not support this deliverable.');
  if(brief.output_transform&&!tool.output_transforms?.includes(brief.output_transform))
    return unsupported('The active tool does not support the authorized canvas transformation.',['output.transform']);
  if(!tool.formats?.includes(brief.output.format))return unsupported('The active tool does not support the requested file format.',['output.format']);
  const enginePaths=['execution.renderer','execution.model'];
  if(hard.some(c=>enginePaths.includes(c.path)&&!verifyValue(c,c.path.endsWith('renderer')?tool.id:tool.model)))
    return unsupported('The requested renderer or model is unavailable.',enginePaths);
  if(hard.some(c=>c.path.startsWith('camera.')&&c.verification==='geometry')&&!tool.geometry_controlled)
    return unsupported('The requested measured camera cannot be verified on this drawing route.',hard.filter(c=>c.path.startsWith('camera.')).map(c=>c.path));
  const pixels=`${brief.output.width_px}x${brief.output.height_px}`;
  const sizing=tool.size_preflight;
  const supported=sizing?.status==='supported'&&sizing.requested===pixels&&sizing.operation===operation&&
    sizing.surface===tool.id&&(sizing.model??null)===(tool.model??null);
  if(!supported) return unsupported('Exact requested dimensions are unsupported or unverified for the active tool.',
    ['output.width_px','output.height_px'],{size_preflight:sizing??null});
  return {status:'READY',render:true,question:null,reasons:[],tool:{id:tool.id,model:tool.model??null},
    settings:sizing.settings??{}};
}

export async function executeDrawing(scene,catalog,adapter,options={}) {
  const brief=buildBrief(scene,catalog);
  if(!brief.readiness.render) return {preflight:brief.readiness,requested:brief,resolved:null,sent:null,observed:null};
  const preflight=executionPreflight(brief,typeof adapter?.render==='function'?adapter.capabilities:null);
  if(!preflight.render) return {preflight,requested:brief,resolved:null,sent:null,observed:null};
  if(options.repair&&!scopedRepair(options.history??[],options.repair,options.repairAuthorization))
    return {preflight:{status:'UNSUPPORTED',render:false,reasons:[{reason:'Repair is outside its authority or exhausted this method.',
      constraint_ids:options.repair.constraint_ids??[]}]},requested:brief,resolved:null,sent:null,observed:null};
  if(brief.requires_reviewed_mask) {
    const block = reason=>({preflight:{status:'UNSUPPORTED',render:false,reasons:[{reason,constraint_ids:['lock.source.protected_pixels']}]},
      requested:brief,resolved:null,sent:null,observed:null});
    if(!options.sourceFile||!options.maskFile) return block('The protected edit needs access to the reviewed source and mask.');
    try {
      const files=[[options.sourceFile,brief.mask_review.source_sha256,[]],[options.maskFile,brief.mask_review.mask_sha256,['--mask']]];
      for(const [file,expected,flags] of files) {
        const measured=inspectImage(file,options,flags);
        if(measured.sha256!==expected||measured.width_px!==brief.target.width_px||measured.height_px!==brief.target.height_px)
          return block('The source or mask differs from the reviewed file.');
      }
    } catch(error) { return block(error.message); }
  }
  const camera=brief.resolved_camera?{...brief.resolved_camera,assurance:adapter.capabilities.geometry_controlled?
    'geometry-controlled':adapter.capabilities.geometry_guided?'geometry-guided':'prompt-based'}:null;
  const sent={operation:brief.target?'edit':'generate',tool:preflight.tool,settings:preflight.settings,
    edit_target:brief.target,assets:brief.assets.filter(asset=>asset.id!==brief.target?.id),
    mask:brief.mask_review??null,project_id:brief.project_id,revision:brief.revision,original_asset_id:brief.original_asset_id,
    input_route:brief.input_route,edit_scopes:brief.edit_scopes,locks:brief.locks,deliverable:brief.deliverable,
    user_request:brief.user_request,delta:brief.delta,subject:brief.subject,purpose:brief.purpose,science:brief.science,
    output_transform:brief.output_transform,
    elevation_guide:brief.elevation_guide,reference_model:brief.reference_model??null,
    constraints:brief.constraints.filter(c=>c.resolution==='active'&&c.origin!=='demo-only'),
    style:brief.style,representation:brief.representation,output:brief.output,camera};
  let candidate;
  try { candidate=await adapter.render(structuredClone(sent)); }
  catch(error) {
    return {preflight,requested:brief,resolved:{output:brief.output,camera},sent,observed:null,
      outcome:'FAILED',reason:error instanceof Error?error.message:String(error)};
  }
  let observed=null;
  if(candidate?.file&&candidate.id) {
    try {
      observed={artifact:inspectImage(candidate.file,options),camera:null};
    } catch(error) { observed={artifact:null,camera:null,reason:error.message}; }
  }
  const execution={preflight,requested:brief,resolved:{output:brief.output,camera},sent,observed,candidate};
  if(observed?.artifact) observedDispatches.set(execution,{sent:structuredClone(sent),
    artifact:identity(scene,candidate.id,observed.artifact.sha256)});
  return execution;
}

export function scopedRepair(history,repair,authorization) {
  if(!authorization||!repair?.strategy||!repair.constraint_ids?.length||
      repair.constraint_ids.some(id=>!authorization.includes(id))) return false;
  const key=entry=>[entry.strategy,[...entry.constraint_ids].sort()];
  return history.filter(entry=>entry.status==='failed'&&equivalent(key(entry),key(repair))).length<2;
}

const identity=(scene,id,sha)=>({project_id:scene.project_id,revision:scene.dialogue.revision,
  artifact_id:id,artifact_sha256:sha,source_asset_id:scene.request.target_asset_id});
const sameIdentity=(review,actual)=>Object.entries(actual).every(([key,value])=>review[key]===value);
const located = observation => Array.isArray(observation?.region)&&observation.region.length===4&&
  observation.region.every(point=>Number.isFinite(point)&&point>=0&&point<=1)&&
  observation.region[0]<observation.region[2]&&observation.region[1]<observation.region[3]&&
  typeof observation.description==='string'&&observation.description.trim().length>0&&
  Object.hasOwn(observation,'observed');

function readReview(reviews,actual,criterion,source,options) {
  const matches=reviews.filter(item=>item?.criterion_id===criterion.id&&sameIdentity(item,actual));
  if(matches.length!==1)return {status:'NOT RUN',reason:'Provide one review bound to this artifact and revision.'};
  const record=matches[0];
  if(!VERIFY_STATES.includes(record.status)||record.method!==criterion.method||
      (source?.sha256&&record.source_sha256!==source.sha256))
    return {status:'BLOCKED',reason:'Review method or source identity did not match.'};
  if(record.status!=='VERIFIED')return {status:record.status==='NOT APPLICABLE'?'BLOCKED':record.status,reason:record.reason||'Review incomplete.'};
  if(['geometry','tool-call'].includes(criterion.method)) {
    const observed=options.checkEvidence?.(criterion,record,actual);
    if(observed===undefined) return {status:'BLOCKED',reason:'No trusted host checker verified this tool or geometry claim.'};
    const pass=criterion.constraint?verifyValue(criterion.constraint,observed):observed===true;
    return {status:pass?'VERIFIED':'FAILED',observed};
  }
  if(typeof record.reviewer!=='string'||!record.reviewer.trim()||
     !Array.isArray(record.observations)||!record.observations.length||!record.observations.every(located)||
     (source&&!record.observations.some(item=>typeof item.source_comparison==='string'&&item.source_comparison.trim()))||
     (criterion.method==='scientific-review'&&!record.observations.some(item=>typeof item.basis==='string'&&item.basis.trim())))
    return {status:'BLOCKED',reason:'Review needs a reviewer, located observations and applicable comparison or scientific basis.'};
  const inspected=record.observations.filter(item=>item.covers_entire_artifact===true);
  const aggregate=criterion.constraint?.operator==='exclude'||criterion.constraint?.value===false;
  if(criterion.constraint?.path.startsWith('camera.')&&typeof criterion.constraint.value==='number')
    return {status:'PARTIAL',reason:'Visual inspection can establish approximate appearance. Numeric camera claims require geometry evidence.'};
  const pass=criterion.constraint?
    (aggregate?inspected.length>0&&record.observations.every(item=>
      (criterion.constraint.operator!=='exclude'||Array.isArray(item.observed))&&verifyValue(criterion.constraint,item.observed)):
      record.observations.some(item=>verifyValue(criterion.constraint,item.observed))):
    record.observations.every(item=>item.observed===true);
  return {status:pass?'VERIFIED':'FAILED',reviewer:record.reviewer,observations:record.observations};
}

export function evaluateRendition(scene,asset,brief,options={}) {
  const reviews=Array.isArray(options.reviews)?options.reviews:[];
  const source=targetAsset(scene);
  const report={measurement:null,pixel_mask:null,criteria:[]};
  if(options.file) {
    report.measurement=inspectImage(options.file,options);
    if(!isDigest(report.measurement.sha256))throw Error('Image inspector did not return a digest');
    for(const key of ['width_px','height_px','format','sha256']) {
      if(asset[key]!==undefined&&asset[key]!==report.measurement[key])throw Error(`Rendition declaration disagrees with measured ${key}`);
    }
  }
  const actual=identity(scene,asset.id,report.measurement?.sha256??null);
  Object.assign(report,actual);
  const dispatch=observedDispatches.get(options.execution);
  if(isProtected(scene)) {
    report.mask_review={status:maskReviewIssue(scene)?'NOT RUN':'VERIFIED',record:scene.request.mask_review};
  }
  if(source&&options.sourceFile) {
    report.source_measurement=inspectImage(options.sourceFile,options);
    if(source.sha256&&source.sha256!==report.source_measurement.sha256)throw Error('Source file differs from the registered source');
    for(const key of ['width_px','height_px']) if(source[key]!==undefined&&source[key]!==report.source_measurement[key])
      throw Error('Source dimensions differ from the registered source');
  }
  if(isProtected(scene)&&report.measurement&&options.sourceFile&&options.maskFile&&!maskReviewIssue(scene)) {
    const review=scene.request.mask_review;
    const mask=inspectImage(options.maskFile,options);
    if(mask.sha256!==review.mask_sha256) throw Error('Mask file differs from the reviewed mask');
    try {
      const flags=brief.deliverable==='geo-image'?['--georeferenced']:[];
      report.pixel_mask=runChecker('verify_map_preservation.py',[options.sourceFile,options.file,options.maskFile,
        '--expected-source-sha256',review.source_sha256,...flags],options,[0,1]);
      if(report.pixel_mask.sha256.edited!==actual.artifact_sha256||report.pixel_mask.sha256.mask!==review.mask_sha256||
          report.pixel_mask.sha256.source!==review.source_sha256) throw Error('Pixel check did not verify the recorded files');
    } catch(error) {
      report.pixel_mask={status:'blocked',reason:error.message};
    }
  }
  const automatic=[
    {id:'gate.delivery',gate:'delivery',method:'file-measurement',
      status:!report.measurement?'NOT RUN': ['width_px','height_px','format'].every(key=>
        brief.output[key]==null||brief.output[key]===report.measurement[key])?'VERIFIED':'FAILED'},
  ];
  if(brief.readiness.status!=='READY'||!brief.readiness.render) {
    automatic.push({id:'gate.contract',gate:'execution',method:'tool-call',status:'BLOCKED',reason:brief.readiness.reasons});
  }
  const criteria=[
    {id:'gate.execution',gate:'execution',method:'tool-call'},
    {id:'gate.science',gate:'science',method:'scientific-review'},
    {id:'gate.spatial',gate:'spatial',method:'visual-review'},
    {id:'gate.visual',gate:'visual',method:'visual-review'},
    ...bindingConstraints(brief.constraints).map(c=>({id:c.id,gate:gateForMethod(c.verification),method:c.verification,constraint:c})),
  ];
  if(scene.request.edit_scopes.includes('camera')) for(const id of ['inventory','relationships','coverage']) {
    criteria.push({id:'view.'+id,gate:'spatial',method:'visual-review'});
  }
  for(const lock of brief.locks.filter(lock=>!['dimensions','outside-mask'].includes(lock))) {
    criteria.push({id:'lock.review.'+lock,gate:'execution',method:'visual-review'});
  }
  if(brief.deliverable==='geo-image')criteria.push({id:'gate.georeferencing',gate:'delivery',method:'geometry'});
  if(brief.output_transform)criteria.push({id:'gate.transformation',gate:'delivery',method:'tool-call'});
  report.criteria=[...automatic,...criteria.map(criterion=>{
    const c=criterion.constraint;
    let result;
    if(c?.resolution==='unresolved') result={status:'BLOCKED',reason:'Constraint is unresolved.'};
    else if(criterion.method==='file-measurement') {
      const observed=report.measurement?.[c.path.slice(7)];
      const matches=c.path==='output.dpi'&&c.operator==='eq'?
        Array.isArray(observed)&&observed.length===2&&observed.every(dpi=>Math.abs(dpi-c.value)<=0.02):verifyValue(c,observed);
      result={status:!report.measurement?'NOT RUN':matches?'VERIFIED':'FAILED',observed};
    } else if(criterion.method==='pixel-mask') {
      const check=report.pixel_mask;
      const observed=check?.pixels?.changed_protected;
      result={status:!check?'NOT RUN':check.status==='blocked'?'BLOCKED':
        check.status==='passed'&&verifyValue(c,observed)?'VERIFIED':'FAILED',observed,reason:check?.reason};
    } else if(criterion.id==='gate.georeferencing'&&report.pixel_mask?.georeferencing) {
      const check=report.pixel_mask.georeferencing;
      result={status:{passed:'VERIFIED',failed:'FAILED',blocked:'BLOCKED'}[check.status],observed:check.delivered,reason:check.reason};
    } else if(['lock.output.geo_transform','lock.output.crs'].includes(criterion.id)&&report.pixel_mask?.georeferencing) {
      const check=report.pixel_mask.georeferencing;
      const observed=check.delivered?.[c.path==='output.crs'?'crs':'transform'];
      result={status:check.status==='blocked'?'BLOCKED':check.status==='passed'&&verifyValue(c,observed)?'VERIFIED':'FAILED',
        observed,reason:check.reason};
    } else if(dispatch&&sameIdentity(dispatch.artifact,actual)&&criterion.method==='tool-call'&&
        (criterion.id==='gate.execution'||['execution.renderer','execution.model'].includes(c?.path))) {
      const observed=c?(c.path==='execution.renderer'?dispatch.sent.tool.id:dispatch.sent.tool.model):true;
      result={status:!c||verifyValue(c,observed)?'VERIFIED':'FAILED',observed};
    } else {
      result=actual.artifact_sha256?readReview(reviews,actual,criterion,source,options):{status:'NOT RUN',reason:'Artifact bytes were unavailable.'};
    }
    const {id,gate,method}=criterion;
    return {criterion_id:id,gate,method,expected:c?.value,...result};
  })].map(({id,...check})=>({criterion_id:id??check.criterion_id,...check}));
  report.gates=Object.fromEntries(GATES.map(gate=>{
    const checks=report.criteria.filter(c=>c.gate===gate);
    return [gate,['FAILED','BLOCKED','PARTIAL','NOT RUN'].find(status=>checks.some(c=>c.status===status))??'VERIFIED'];
  }));
  const results=Object.values(report.gates);
  report.status=results.every(status=>status==='VERIFIED')?'accepted':results.includes('FAILED')?'rejected':
    results.includes('BLOCKED')?'blocked':results.some(status=>status==='VERIFIED'||status==='PARTIAL')?'partial':'candidate';
  report.lifecycle=report.status==='candidate'?['candidate']:['candidate','reviewed',report.status];
  return report;
}
