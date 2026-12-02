// The portable contract stores intent independently of preview state and review.
export const CONSTRAINT_OPERATORS = ['eq','range','include','exclude','relation','preserve'];
export const CONSTRAINT_STRENGTHS = ['hard','soft','delegated','default'];
export const CONSTRAINT_ORIGINS = ['user-explicit','user-confirmed','inherited','delegated','default','inferred','demo-only','source-lock'];
export const CONSTRAINT_SCOPES = ['scene','view','artifact','execution'];
export const CONSTRAINT_METHODS = ['file-measurement','pixel-mask','geometry','visual-review','scientific-review','tool-call'];
export const GATES = ['execution','science','spatial','visual','delivery'];
export const VERIFY_STATES = ['VERIFIED','PARTIAL','FAILED','BLOCKED','NOT RUN','NOT APPLICABLE'];
export const contractPath = /^(?!(?:.*\.)?(?:__proto__|prototype|constructor)(?:\.|$))[a-z][a-z0-9_-]*(?:\.[a-z][a-z0-9_-]*)*$/;
const idPattern = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}$/;
export const equivalent = (left,right) => {
  if (left===right) return true;
  if (!left || !right || typeof left!=='object' || typeof right!=='object' || Array.isArray(left)!==Array.isArray(right)) return false;
  return Object.keys(left).length===Object.keys(right).length &&
    Object.keys(left).every(key=>Object.hasOwn(right,key)&&equivalent(left[key],right[key]));
};
const items = value => Array.isArray(value)?value:[value];
const contains = (values,value) => items(values).some(item=>equivalent(item,value));
export const verifyValue = (constraint,observed) => {
  const {operator,value} = constraint;
  switch (operator) {
    case 'eq': return equivalent(value,observed);
    case 'range': return Number.isFinite(observed)&&observed>=value[0]&&observed<=value[1];
    case 'include': return items(value).every(item=>contains(observed,item));
    case 'exclude': return items(value).every(item=>!contains(observed,item));
    default: return equivalent(value,observed);
  }
};
const fileFields=['width_px','height_px','format','dpi','icc_sha256'];
export const positivePixel = value=>Number.isSafeInteger(value)&&value>0;
export const isDigest = value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
export const gateForMethod = method=>({
  'file-measurement':'delivery','pixel-mask':'execution',geometry:'spatial','visual-review':'visual',
  'scientific-review':'science','tool-call':'execution',
})[method];
export function validateConstraints(constraints) {
  if (!Array.isArray(constraints)) throw Error('Invalid constraint list');
  const ids=new Set();
  for (const c of constraints) {
    if (!c || typeof c.id!=='string'||!idPattern.test(c.id) || /^(gate\.|view\.|lock\.)/.test(c.id) || ids.has(c.id) ||
        typeof c.path!=='string'||!contractPath.test(c.path) ||
        !CONSTRAINT_OPERATORS.includes(c.operator) || !CONSTRAINT_STRENGTHS.includes(c.strength) ||
        !CONSTRAINT_ORIGINS.includes(c.origin) || !CONSTRAINT_SCOPES.includes(c.scope) ||
        !CONSTRAINT_METHODS.includes(c.verification) || !Object.hasOwn(c,'value') ||
        !['active','unresolved','superseded'].includes(c.resolution) || typeof c.user_reference!=='string' ||
        (c.unit!==undefined&&typeof c.unit!=='string') ||
        (c.inherited_from!==undefined&&(!Number.isSafeInteger(c.inherited_from)||c.inherited_from<1)) ||
        (c.replaces!==undefined&&!idPattern.test(c.replaces??'')) ||
        (c.resolution==='superseded'&&!idPattern.test(c.superseded_by??''))) throw Error('Invalid constraint');
    if (c.resolution!=='superseded'&&c.operator==='range'&&(!Array.isArray(c.value)||c.value.length!==2||!c.value.every(Number.isFinite)||c.value[0]>c.value[1]))
      throw Error('Invalid constraint range');
    const property=c.path.split('.')[1];
    if (c.verification==='file-measurement'&&(!c.path.startsWith('output.')||!fileFields.includes(property)||c.path!==`output.${property}`))
      throw Error('Unknown file measurement');
    if (c.resolution==='active'&&c.operator==='eq') {
      if (['output.width_px','output.height_px'].includes(c.path)&&!positivePixel(c.value)) throw Error('Invalid requested pixels');
      if (c.path==='output.format'&&(typeof c.value!=='string'||!/^[a-z0-9-]+$/.test(c.value))) throw Error('Invalid requested file format');
      if (c.path==='output.dpi'&&(!Number.isFinite(c.value)||c.value<=0)) throw Error('Invalid requested DPI');
      if (c.path==='output.icc_sha256'&&!isDigest(c.value)) throw Error('Invalid requested profile digest');
    }
    ids.add(c.id);
  }
  for (const c of constraints) {
    if (c.replaces && !constraints.some(old=>old.id===c.replaces&&old.path===c.path&&old.superseded_by===c.id))
      throw Error('Invalid constraint replacement');
    if (c.resolution==='superseded'&&!constraints.some(next=>next.id===c.superseded_by&&next.replaces===c.id))
      throw Error('Invalid superseded constraint');
  }
}
export const bindingConstraints = constraints => constraints.filter(c=>c.strength==='hard'&&c.resolution!=='superseded');
export function makeConstraint(path,value,options={}) {
  const scope=path.startsWith('camera.')?'view':path.startsWith('output.')?'artifact':path.startsWith('execution.')?'execution':'scene';
  const method=scope==='artifact'&&fileFields.includes(path.slice(7))?'file-measurement':scope==='execution'?'tool-call':
    scope==='view'&&typeof value==='number'?'geometry':'visual-review';
  return {id:path,path,value,operator:'eq',strength:'hard',origin:'user-explicit',scope,
    resolution:'active',verification:method,user_reference:'',...options};
}
export function constraintConflicts(constraints) {
  const hard=bindingConstraints(constraints).filter(c=>c.resolution==='active');
  const conflicts=[];
  const conflict=(a,b,reason)=>conflicts.push({constraint_ids:[a.id,b.id],reason});
  for (const [index,a] of hard.entries()) for (const b of hard.slice(index+1)) {
    if (a.path===b.path) {
      const operators=[a.operator,b.operator];
      const fixed=operators.includes('eq')?(a.operator==='eq'?a:b):null;
      const other=fixed===a?b:a;
      const inclusive=operators.includes('include')?(a.operator==='include'?a:b):null;
      const exclusive=a.operator==='exclude'?a:b;
      if ((fixed && ['eq','range','include','exclude','preserve'].includes(other.operator)&&!verifyValue(other,fixed.value))||
          (a.operator==='range'&&b.operator==='range'&&(a.value[1]<b.value[0]||b.value[1]<a.value[0]))||
          (inclusive&&operators.includes('exclude')&&items(inclusive.value).some(item=>contains(exclusive.value,item))))
        conflict(a,b,`Incompatible requirements for ${a.path}.`);
    }
    const [first,second]=[a,b].sort((x,y)=>x.path.localeCompare(y.path));
    if(first.path==='text.enabled'&&first.operator==='eq'&&first.value===false&&second.path==='text.labels'&&
        (second.operator==='include'||(second.operator==='eq'&&second.value!==false)))
      conflict(first,second,'New labels conflict with the instruction to omit writing.');
    if(first.operator!=='eq'||second.operator!=='eq') continue;
    if(first.path==='representation.type'&&first.value==='annotated-panorama'&&
        ['text.enabled','text.labels'].includes(second.path)&&second.value===false)
      conflict(first,second,'Annotated panorama requires an agreed annotation policy.');
    if(first.path==='camera.pitch_down_deg'&&second.path==='camera.pitch_mode'&&second.value==='aim_point')
      conflict(first,second,'A manual pitch and automatic aim cannot both control tilt.');
  }
  return conflicts;
}

export function validateScience(graph) {
  if (graph==null) return;
  if (!Array.isArray(graph.entities)||!Array.isArray(graph.relations)) throw Error('Invalid scientific scene graph');
  const ids=new Set();
  for(const entity of graph.entities) {
    if (!entity||!idPattern.test(entity.id??'')||ids.has(entity.id)||typeof entity.kind!=='string'||!entity.kind.trim()||
        !['primary','supporting','optional','forbidden'].includes(entity.role)||
        !['observed','supported','inferred','conceptual','unknown'].includes(entity.certainty))
      throw Error('Invalid scientific entity');
    ids.add(entity.id);
  }
  for(const edge of graph.relations) {
    if (!edge||!ids.has(edge.from)||!ids.has(edge.to)||edge.from===edge.to||typeof edge.type!=='string'||!edge.type.trim()||
        !['required','optional','forbidden'].includes(edge.visibility)||
        (edge.method!==undefined&&!['geometry','scientific-review'].includes(edge.method))||
        (edge.validity!==undefined&&!['supported','contradicted','unknown'].includes(edge.validity)))
      throw Error('Invalid scientific relation');
  }
}

export function scienceIssues(graph,constraints) {
  if (!graph) return [];
  const entities=new Map(graph.entities.map(item=>[item.id,item]));
  const hard=bindingConstraints(constraints).filter(c=>c.resolution==='active');
  const required=item=>item.role==='primary'||item.visibility==='required'||
    hard.some(c=>c.path==='content.visible'&&c.operator==='include'&&contains(c.value,item.id));
  const issues=[];
  for(const edge of graph.relations) {
    const from=entities.get(edge.from),to=entities.get(edge.to);
    const relevant=hard.filter(c=>c.path.startsWith('content.')&&[edge.from,edge.to].some(id=>contains(c.value,id)));
    if(edge.validity==='contradicted'||
       (edge.type==='incompatible-with'&&required(from)&&required(to)&&edge.validity==='supported')||
       (edge.type==='occluded-by'&&edge.method==='geometry'&&edge.validity==='supported'&&required(from))||
       (edge.type==='requires'&&required(from)&&to.role==='forbidden')) {
      issues.push({constraint_ids:relevant.map(c=>c.id),reason:`${edge.from} ${edge.type} ${edge.to}${edge.condition?` (${edge.condition})`:''}.`});
    }
  }
  return issues;
}

export function reviseConstraints(constraints,updates,revision){
  const working=structuredClone(constraints);
  for (const change of updates) {
    const old=working.find(c=>c.id===change.replaces);
    if (change.replaces&&(!old||old.resolution==='superseded'||old.path!==change.path||old.origin==='source-lock'||
        !['user-explicit','user-confirmed'].includes(change.origin))) throw Error('An explicit change must name the active, replaceable constraint');
    const next = {...makeConstraint(change.path,change.value),...change};
    if(!change.id || next.id===old?.id) next.id=`${next.path}.${revision+1}.${working.length}`;
    if (old) { old.resolution='superseded'; old.superseded_by=next.id; }
    working.push(next);
  }
  for (const c of working.slice(0,constraints.length)) if(c.resolution!=='superseded') c.inherited_from??=revision;
  validateConstraints(working);
  return working;
}
