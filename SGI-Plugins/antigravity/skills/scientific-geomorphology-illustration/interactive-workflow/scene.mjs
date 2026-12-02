import {DEFAULT, LIMIT, MIN_VIEW_RANGE, MAX_VIEW_RANGE, OBSERVER_SIDES, clone, derive, cameraGeometry, normalize, shortestTurn, bearing, radians, setAnchorMode, setFovMode, setCameraPoint, setObserverSide, viewpointDirections, mutate} from './camera-model.mjs';
import {heightAt, islandWaterways, targetsFor, makeGrid, terrainContours} from './terrain.mjs';
import {WORLD_GROUPS, worldMaterial, worldAimHeight, worldCameraGround} from './island-world.mjs';
import {REPRESENTATION_INFO, previewPalette} from './representation.mjs';
import {mixColor} from './palette.mjs';
import {drawIslandObject, islandStroke, islandTint, makeIslandDetails} from './island-detail.mjs';

const surface=document.getElementById('sgi-guide');
const $=id=>surface.querySelector(`#${id}`);
const map=$('map'),view=$('view'),mapCtx=map.getContext('2d'),viewCtx=view.getContext('2d');
const label=(ar,en)=>language==='ar'?ar:en;
const palette=previewPalette(DEFAULT.style);
const grid=makeGrid(114),mapGrid=makeGrid(164),waterways=islandWaterways(),islandDetails=makeIslandDetails(true);
const gridShades=grid.vertices.map((point,index)=>{
  const stride=grid.steps+1,step=2*LIMIT/grid.steps,col=index%stride,row=Math.floor(index/stride);
  const dx=(grid.vertices[index+(col<grid.steps?1:0)].height-grid.vertices[index-(col>0?1:0)].height)/(step*(col&&col<grid.steps?2:1));
  const dy=(grid.vertices[index-(row>0?stride:0)].height-grid.vertices[index+(row<grid.steps?stride:0)].height)/(step*(row&&row<grid.steps?2:1));
  return .33*(dx-dy)/Math.hypot(1,dx,dy);
});
const availableTargets=()=>targetsFor(DEFAULT.terrain_revision);
const elevation=(east,north)=>heightAt(east,north);
const targetHeight=(east,north)=>worldAimHeight(state,east,north,elevation);
const currentPose=()=>cameraGeometry(state,(east,north)=>worldCameraGround(state,east,north,elevation),targetHeight);
const mapShades=mapGrid.vertices.map(point=>.20*Math.tanh((elevation(point.east-150,point.north+150)-elevation(point.east+150,point.north-150))/370));
const contourLines=terrainContours(mapGrid,[-1800,-1350,-900,-450,-150,100,300,500,750,1050,1450,1850,2200]);
let state=clone(DEFAULT),language='ar',zoom=1,mapCenter={east:0,north:0},drag=null,scheduled=false,viewPending=false,cutaway=false;

function commit(change){
  try{
    state=mutate(state,change);
    $('message').textContent='';
  }catch(error){$('message').textContent=label('القيمة خارج نطاق التجربة.','That setting is outside the demonstration range.');}
  sync();
}

const DIAL_CENTER=160, DIAL_SIZE=320;
const HANDLE_RADII={A:38,L:63,R:85};
const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
const displayAngle=value=>normalize(Math.round(value));
const rangeRadius=metres=>102+26*Math.sqrt((metres-MIN_VIEW_RANGE)/(MAX_VIEW_RANGE-MIN_VIEW_RANGE));
const radiusRange=radius=>MIN_VIEW_RANGE+(MAX_VIEW_RANGE-MIN_VIEW_RANGE)*(clamp((radius-102)/26,0,1)**2);
function pointOn(radius, azimuth) {
  return {x:DIAL_CENTER+radius*Math.sin(radians(azimuth)),y:DIAL_CENTER-radius*Math.cos(radians(azimuth))};
}
const pointText=point=>`${point.x} ${point.y}`;

function compassTicks(){
  const minor=[], cardinal=[];
  for(let angle=0;angle<360;angle+=15){
    const major=angle%90===0;
    (major?cardinal:minor).push(`M ${pointText(pointOn(major?93:97,angle))} L ${pointText(pointOn(103,angle))}`);
  }
  $('dial-ticks').setAttribute('d',minor.join(' '));
  $('dial-cardinals').setAttribute('d',cardinal.join(' '));
}

function compass(pose) {
  const c=state.camera;
  const radius=rangeRadius(pose.view_range_m);
  const first=pointOn(radius,pose.left_azimuth_deg),last=pointOn(radius,pose.right_azimuth_deg);
  const arc=`${pointText(first)} A ${radius} ${radius} 0 0 1 ${pointText(last)}`;
  $('sector').setAttribute('d',`M ${DIAL_CENTER} ${DIAL_CENTER} L ${arc} Z`);
  $('range-arc').setAttribute('d',`M ${arc}`);
  for(const [id,angle] of [['axis',c.azimuth_deg],['axis-grab',c.azimuth_deg],['left-arm',pose.left_azimuth_deg],['right-arm',pose.right_azimuth_deg]]){
    const end=pointOn(radius,angle),line=$(id);
    line.setAttribute('x1',DIAL_CENTER);line.setAttribute('y1',DIAL_CENTER);
    line.setAttribute('x2',end.x);line.setAttribute('y2',end.y);
  }
  const sliders=[
    ['center',null,displayAngle(c.azimuth_deg),0,359,label('مركز البوصلة، اتجاه النظر','Compass center, heading')],
    ['A',pointOn(HANDLE_RADII.A,c.azimuth_deg),displayAngle(c.azimuth_deg),0,359,label('اتجاه النظر A','Heading A')],
    ['L',pointOn(HANDLE_RADII.L,pose.left_azimuth_deg),Math.round(c.left_offset_deg),5,75,label('الحد الأيسر L','Left angle L')],
    ['R',pointOn(HANDLE_RADII.R,pose.right_azimuth_deg),Math.round(c.right_offset_deg),5,75,label('الحد الأيمن R','Right angle R')],
    ['range',pointOn(radius,c.azimuth_deg),Math.round(pose.view_range_m),MIN_VIEW_RANGE,MAX_VIEW_RANGE,label('مدى المخروط إلى الأمام','Forward cone range')],
  ];
  for(const [name,position,value,min,max,nameLabel] of sliders){
    const handle=$(`handle-${name}`);
    if(position) handle.setAttribute('transform',`translate(${pointText(position)})`);
    handle.setAttribute('aria-label',nameLabel);
    handle.setAttribute('aria-valuemin',min);handle.setAttribute('aria-valuemax',max);handle.setAttribute('aria-valuenow',value);
    handle.setAttribute('aria-valuetext',name==='range'?`${value} ${label('متر','metres')}`:`${value}°`);
  }
  $('fov-readout').value=`A ${displayAngle(c.azimuth_deg)}° · FOV ${Math.round(pose.horizontal_fov_deg)}° · ${Math.round(pose.view_range_m)} m`;
}

function toMap(east,north,t){return {x:east*t.scale+t.ox,y:-north*t.scale+t.oy};}
function fromMap(x,y,t){return {east:(x-t.ox)/t.scale,north:(t.oy-y)/t.scale};}
function canvasPoint(event,canvas){const rect=canvas.getBoundingClientRect();return {x:(event.clientX-rect.left)*canvas.width/rect.width,y:(event.clientY-rect.top)*canvas.height/rect.height};}
function drawMapContours(ctx,w,h,transform){
  const labels=[];
  for(const {level,segments} of visibleContours()){
    ctx.beginPath();let tag;
    for(const [a,b] of segments){
      const p=toMap(a.east,a.north,transform),q=toMap(b.east,b.north,transform);
      ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
      if(!tag&&p.x>45&&p.x<w-53&&p.y>30&&p.y<h-36&&!labels.some(previous=>Math.hypot(previous.x-p.x,previous.y-p.y)<48)) tag=p;
    }
    ctx.strokeStyle='#ffffffb0';ctx.lineWidth=2.9;ctx.stroke();
    ctx.strokeStyle=level<0?'#173b64':'#514936';ctx.lineWidth=1.35;ctx.stroke();
    if(tag&&labels.length<10) labels.push({...tag,level});
  }
  ctx.font='bold 11px system-ui';ctx.textAlign='center';ctx.lineWidth=2.7;ctx.strokeStyle='#fff';ctx.fillStyle='#203446';
  for(const {x,y,level} of labels){
    const value=`${Math.round(level)} m`;
    ctx.strokeText(value,x,y-3);ctx.fillText(value,x,y-3);
  }
}

const worldDetailVisible=item=>Boolean(state.layers[item.layer])&&!(item.layer==='waves'&&state.layers.bathymetry);
function drawIslandPlan(ctx,transform,palette){
  ctx.save();
  for(const item of islandDetails.paths){
    if(!worldDetailVisible(item))continue;
    const {points,color,width,layer}=item;
    islandStroke(ctx,color,palette,layer==='weather'?.5:layer==='waves'?.63:.78);
    ctx.lineWidth=clamp(width*transform.scale,.55,9);
    ctx.beginPath();
    points.forEach((p,i)=>{const q=toMap(p.east,p.north,transform);i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y);});
    ctx.stroke();
  }
  for(const item of islandDetails.objects){
    if(!worldDetailVisible(item)||item.kind==='cloud'||item.kind==='steam'||item.kind==='smoke')continue;
    const p=toMap(item.east,item.north,transform);
    drawIslandObject(ctx,item,p.x,p.y,item.size*transform.scale,palette,true);
  }
  ctx.restore();
}

function project(world,camera,pitch,left,right,w,h){
  const a=radians(camera.azimuth_deg),p=radians(pitch),dx=world.east-camera.east,dy=world.north-camera.north,dz=world.height-camera.height;
  const rightVal=dx*Math.cos(a)-dy*Math.sin(a);
  const forward=dx*Math.sin(a)*Math.cos(p)+dy*Math.cos(a)*Math.cos(p)-dz*Math.sin(p);
  if(forward<5)return null;
  const up=dx*Math.sin(a)*Math.sin(p)+dy*Math.cos(a)*Math.sin(p)+dz*Math.cos(p);
  const min=-Math.tan(radians(left)),max=Math.tan(radians(right)),aspect=w/h,vertical=(max-min)/(2*aspect);
  return {x:(rightVal/forward-min)/(max-min)*w,y:(.5-up/forward/(2*vertical))*h,z:forward};
}
function drawIslandPerspective(faces,project,w,h){
  for(const path of islandDetails.paths){
    if(!worldDetailVisible(path))continue;
    const {points,color,width,layer}=path;
    const projected=points.map(project);
    for(let i=1;i<projected.length;i++){
      const a=projected[i-1],b=projected[i];
      if(!a||!b||Math.min(a.z,b.z)<120||Math.max(a.x,b.x)<0||Math.min(a.x,b.x)>w||Math.max(a.y,b.y)<0||Math.min(a.y,b.y)>h)continue;
      const z=(a.z+b.z)/2;
      faces.push({pts:[a,b],z:z-42,accent:color,line:clamp(w*width/z,.43,15),alpha:layer==='weather'?.42:layer==='waves'?.66:.81});
    }
  }
  for(const object of islandDetails.objects){
    if(!worldDetailVisible(object))continue;
    const p=project(object);
    if(!p||p.z<95)continue;
    const size=clamp(w*object.size/p.z,.35,object.layer==='weather'?h*.17:h*.11);
    if(p.x<-size*2||p.x>w+size*2||p.y<-size*2||p.y>h+size*2)continue;
    faces.push({object,p,size,z:p.z-(object.layer==='weather'?0:55)});
  }
}
function setTarget(preset){
  if((preset.marine||preset.id==='shelf')){
    zoom=Math.min(zoom,1);mapCenter={east:0,north:-250};
  }
  if(preset.group==='weather'){
    zoom=Math.min(zoom,1);mapCenter={east:0,north:0};
  }
  commit(s=>{
  const c=s.camera;if(c.anchor_mode==='camera_locked'){
    const dx=preset.east_m-c.east_m,dy=preset.north_m-c.north_m,dist=Math.hypot(dx,dy);
    if(dist<10||dist>12000)throw Error('Target distance outside range');c.horizontal_distance_m=dist;c.azimuth_deg=bearing(dx,dy);
  }else if(preset.focus){
    c.horizontal_distance_m=preset.focus;
    c.height_agl_m=Math.round(preset.focus*.64);
    c.view_range_m=Math.round(preset.focus*1.7);
    c.pitch_mode='aim_point';
  }
  s.target={id:preset.id,east_m:preset.east_m,north_m:preset.north_m};
  if(preset.marine||preset.id==='shelf')s.layers.bathymetry=true;
  if(preset.group==='weather'){
    s.layers.bathymetry=false;
    if(preset.height>0||preset.lift)s.layers.weather=true;
    if(preset.id==='ocean-surf')s.layers.waves=true;
  }
  c.locked_aim=null;
  });
}

function applyDialValue(name,value){
  const c=state.camera;
  if(name==='range'){
    const next=clamp(Math.round(value),MIN_VIEW_RANGE,MAX_VIEW_RANGE);
    if(next!==derive(state).view_range_m) commit(s=>{s.camera.view_range_m=next;});
  }else if(name==='A'){
    const next=displayAngle(value);
    if(next!==c.azimuth_deg) commit(s=>{s.camera.azimuth_deg=next;});
  }else{
    const key=name==='L'?'left_offset_deg':'right_offset_deg';
    const opposite=name==='L'?'right_offset_deg':'left_offset_deg';
    const next=clamp(Math.round(value),5,75);
    if(next!==c[key]) commit(s=>{
      s.camera[key]=next;
      if(s.camera.fov_mode==='symmetric') s.camera[opposite]=next;
    });
  }
}

function bindCompass(){
  compassTicks();
  const coordinates=event=>{
    const rect=$('compass').getBoundingClientRect();
    const x=(event.clientX-rect.left)*DIAL_SIZE/rect.width-DIAL_CENTER;
    const y=(event.clientY-rect.top)*DIAL_SIZE/rect.height-DIAL_CENTER;
    return {radius:Math.hypot(x,y),angle:bearing(x,-y)};
  };
  const dialValue=name=>({A:state.camera.azimuth_deg,L:state.camera.left_offset_deg,R:state.camera.right_offset_deg,range:derive(state).view_range_m})[name];
  for(const [id,name] of [['handle-center','A'],['handle-A','A'],['axis-grab','A'],['handle-L','L'],['handle-R','R'],['handle-range','range']]){
    const handle=$(id);
    handle.addEventListener('pointerdown',event=>{
      if(drag || event.button>0) return;
      event.preventDefault();
      const start=coordinates(event);
      handle.setPointerCapture(event.pointerId);
      drag={type:'compass',id,pointerId:event.pointerId,start,initial:dialValue(name),
        previous:start.radius>=12?start.angle:null,pendingCenter:id==='handle-center' && start.radius<12,rotation:0};
    });
    handle.addEventListener('pointermove',event=>{
      if(drag?.id!==id || drag.pointerId!==event.pointerId) return;
      const current=coordinates(event);
      if(name==='range'){
        applyDialValue(name,radiusRange(rangeRadius(drag.initial)+current.radius-drag.start.radius));
        return;
      }
      if(current.radius<12){drag.previous=null;return;}
      if(drag.pendingCenter){
        drag.initial=current.angle;drag.pendingCenter=false;
      }else if(drag.previous!==null){
        drag.rotation+=shortestTurn(drag.previous,current.angle);
      }
      drag.previous=current.angle;
      applyDialValue(name,drag.initial+(name==='L'?-1:1)*drag.rotation);
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture']){
      handle.addEventListener(event,e=>{if(drag?.id===id && drag.pointerId===e.pointerId) drag=null;});
    }
    handle.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key)) return;
      event.preventDefault();
      const sign=['ArrowRight','ArrowUp'].includes(event.key)?1:-1;
      const step=name==='range'?50:1;
      applyDialValue(name,dialValue(name)+sign*step*(event.shiftKey?10:1));
    });
  }
}

function bindMapDrag(){
  const pixelDistance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  map.addEventListener('pointerdown',event=>{
    if(drag || event.button>0) return;
    const point=canvasPoint(event,map),transform=mapTransform();
    const pose=derive(state),camera=toMap(pose.position.east_m,pose.position.north_m,transform);
    if($('map-tool').value==='pan') drag={type:'pan',center:{...mapCenter}};
    else {
      const tool=$('map-tool').value;
      const observerDistance=pixelDistance(point,camera);
      const rangeDistance=pixelDistance(point,mapRangeGrip(pose,transform));
      const tapRadius=16*map.width/map.getBoundingClientRect().width;
      if (rangeDistance<observerDistance && rangeDistance<tapRadius){
        drag={type:'map-range',camera,initial:pose.view_range_m,initialRadius:observerDistance};
      }else if(observerDistance<tapRadius){
        drag={type:'map-observer',camera};
      }else{
        const location=fromMap(point.x,point.y,transform);
        if(Math.abs(location.east)>LIMIT||Math.abs(location.north)>LIMIT) return;
        commit(s=>setCameraPoint(s,tool,location.east,location.north));
      }
    }
    if(drag){
      Object.assign(drag,{pointerId:event.pointerId,start:point,transform});
      map.setPointerCapture(event.pointerId);
    }
  });
  map.addEventListener('pointermove',event=>{
    if(!drag || drag.type==='compass' || drag.pointerId!==event.pointerId) return;
    const point=canvasPoint(event,map),dx=point.x-drag.start.x,dy=point.y-drag.start.y;
    if(drag.type==='pan'){
      mapCenter={east:drag.center.east-dx/drag.transform.scale,north:drag.center.north+dy/drag.transform.scale};
      schedule(true);
    }else if(drag.type==='map-range'){
      applyDialValue('range',drag.initial+(pixelDistance(drag.camera,point)-drag.initialRadius)/drag.transform.scale);
    }else if(drag.type==='map-observer' && Math.hypot(dx,dy)>=2){
      const location=fromMap(drag.camera.x+dx,drag.camera.y+dy,drag.transform);
      commit(s=>setCameraPoint(s,'observer',clamp(location.east,-LIMIT,LIMIT),clamp(location.north,-LIMIT,LIMIT)));
    }
  });
  for(const event of ['pointerup','pointercancel','lostpointercapture']){
    map.addEventListener(event,e=>{if(drag?.type!=='compass' && drag?.pointerId===e.pointerId) drag=null;});
  }
}

const landStops=[0,140,530,890,1300];
function terrainColor(height,shade,east,north){
  const treatment=shade*palette.shade;
  const material=worldMaterial(east,north,height,true);
  if(height<0){
    const depth=Math.min(1,-height/2300);
    const bottom=state.layers.bathymetry?mixColor(palette.water,palette.deep,depth**.72,treatment):palette.water;
    const tinted=material?islandTint(bottom,material,palette,treatment):bottom;
    return state.layers.bathymetry?tinted:mixColor(bottom,tinted,Math.max(.08,1+height/128)**.68);
  }
  const index=landStops.findIndex(stop=>stop>height);
  const upper=index<0?landStops.length-1:index,lower=upper-1;
  const blend=Math.min(1,(height-landStops[lower])/(landStops[upper]-landStops[lower]));
  const color=mixColor(palette.colors[lower],palette.colors[upper],blend,treatment);
  return material?islandTint(color,material,palette,treatment*.75):color;
}

function visibleContours(){
  return contourLines.filter(line=>line.segments.length&&(line.level>=0||state.layers.bathymetry));
}

function mapTransform(){
  const {position}=derive(state);
  const fit=Math.max(LIMIT,Math.abs(position.east_m)+400,Math.abs(position.north_m)+400);
  const scale=Math.min(map.width,map.height)*zoom/(2*fit);
  return {scale,ox:map.width/2-mapCenter.east*scale,oy:map.height/2+mapCenter.north*scale};
}

function mapRangeGrip(pose,transform){
  const angle=radians(state.camera.azimuth_deg);
  return toMap(pose.position.east_m+pose.view_range_m*Math.sin(angle),pose.position.north_m+pose.view_range_m*Math.cos(angle),transform);
}

function drawMap(pose){
  const ctx=mapCtx,{width:w,height:h}=map,transform=mapTransform(),{steps:n,vertices}=mapGrid;
  ctx.save();ctx.direction='ltr';
  ctx.fillStyle=palette.water;ctx.fillRect(0,0,w,h);
  for(let row=0;row<n;row++)for(let col=0;col<n;col++){
    const index=row*(n+1)+col,point=vertices[index];
    if(point.height<-130&&!state.layers.bathymetry)continue;
    const a=toMap(point.east,point.north,transform),far=vertices[index+n+2],b=toMap(far.east,far.north,transform);
    if(a.x>=w||a.y>=h||b.x<=0||b.y<=0)continue;
    ctx.fillStyle=terrainColor(point.height,mapShades[index],point.east,point.north);
    ctx.fillRect(a.x,a.y,b.x-a.x+.85,b.y-a.y+.85);
  }
  drawIslandPlan(ctx,transform,palette);
  waterways.forEach((route,index)=>{
    ctx.beginPath();
    route.forEach((point,i)=>{const p=toMap(point.east,point.north,transform);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});
    ctx.lineWidth=index?1.55:2.6;ctx.strokeStyle=palette.deep;ctx.stroke();
  });
  if(state.layers.contours)drawMapContours(ctx,w,h,transform);
  const camera=toMap(pose.position.east_m,pose.position.north_m,transform),aim=toMap(pose.aim.east_m,pose.aim.north_m,transform);
  ctx.beginPath();ctx.moveTo(camera.x,camera.y);
  for(let i=0;i<=48;i++){
    const angle=radians(pose.left_azimuth_deg+i*pose.horizontal_fov_deg/48);
    const far=toMap(pose.position.east_m+pose.view_range_m*Math.sin(angle),pose.position.north_m+pose.view_range_m*Math.cos(angle),transform);
    ctx.lineTo(far.x,far.y);
  }
  ctx.closePath();ctx.fillStyle='#75e0e94b';ctx.fill();ctx.strokeStyle='#075b75';ctx.lineWidth=2;ctx.stroke();
  const range=mapRangeGrip(pose,transform);
  ctx.beginPath();ctx.moveTo(camera.x,camera.y);ctx.lineTo(range.x,range.y);
  ctx.setLineDash([7,4]);ctx.stroke();ctx.setLineDash([]);
  ctx.font='bold 11px system-ui';ctx.textAlign='center';
  for(const [point,color,letter] of [[camera,'#17343b','C'],[aim,'#ae5018','T'],[range,'#6b4385','']]){
    ctx.beginPath();ctx.arc(point.x,point.y,letter?9:5,0,2*Math.PI);
    ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=1.6;ctx.stroke();
    ctx.fillStyle='#fff';ctx.fillText(letter,point.x,point.y+4);
  }
  ctx.fillStyle='#153f4d';ctx.textAlign='left';ctx.fillText('N ↑',13,23);
  const scale=10**Math.floor(Math.log10(130/transform.scale));
  ctx.fillRect(13,h-19,scale*transform.scale,3);ctx.fillText(`${scale} m`,13,h-25);
  ctx.restore();
}

function clipBehindAim(points,distance){
  const vertices=[];
  for(let i=0;i<points.length;i++){
    const a=points[i],b=points[(i+1)%points.length],from=distance(a),to=distance(b);
    if(from>=0)vertices.push(a);
    if((from<0)!==(to<0)){
      const t=from/(from-to);
      vertices.push({east:a.east+(b.east-a.east)*t,north:a.north+(b.north-a.north)*t,height:a.height+(b.height-a.height)*t});
    }
  }
  return vertices;
}

function drawPreview(pose){
  const ctx=viewCtx,{width:w,height:h}=view,c=state.camera;
  ctx.save();
  const background=ctx.createLinearGradient(0,0,0,h);
  background.addColorStop(0,palette.sky);background.addColorStop(1,palette.water);
  ctx.fillStyle=background;ctx.fillRect(0,0,w,h);
  if(pose.camera_elevation_m===null||pose.effective_pitch_down_deg===null){
    $('view-state').textContent=label('حرّك نقطة الوقوف أو التصويب داخل نطاق الجزيرة.','Move the observer or aim within the island extent.');
    ctx.restore();
    return;
  }
  const heading=radians(c.azimuth_deg),sine=Math.sin(heading),cosine=Math.cos(heading);
  const camera={east:pose.position.east_m,north:pose.position.north_m,height:pose.camera_elevation_m,azimuth_deg:c.azimuth_deg};
  if(!cutaway&&!state.layers.bathymetry){
    const fov=(Math.tan(radians(c.left_offset_deg))+Math.tan(radians(c.right_offset_deg)))*h/w;
    const horizon=clamp(h*(.5-Math.tan(radians(pose.effective_pitch_down_deg))/fov),0,h);
    if(horizon<h){
      const sea=ctx.createLinearGradient(0,horizon,0,h);
      sea.addColorStop(0,mixColor(palette.water,palette.sky,.42));
      sea.addColorStop(1,mixColor(palette.water,palette.deep,.18));
      ctx.fillStyle=sea;ctx.fillRect(0,horizon,w,h-horizon);
    }
  }
  const distance=point=>(point.east-pose.aim.east_m)*sine+(point.north-pose.aim.north_m)*cosine;
  const toScreen=point=>project(point,camera,pose.effective_pitch_down_deg,c.left_offset_deg,c.right_offset_deg,w,h);
  const faces=[];
  function addSurface(points,color){
    if(points.length<3) return;
    const pts=points.map(toScreen);
    if(pts.some(p=>!p)||pts.every(p=>p.x<0)||pts.every(p=>p.x>w)||pts.every(p=>p.y<0)||pts.every(p=>p.y>h))return;
    const depth=pts.reduce((sum,p)=>sum+p.z,0)/pts.length;
    faces.push({pts,z:depth,color});
  }
  const displaySurface=point=>state.layers.bathymetry||point.height>=0?point:{...point,height:0};
  const {steps:n,vertices}=grid;
  for(let row=0;row<n;row++)for(let col=0;col<n;col++){
    const i=row*(n+1)+col;
    for(const indices of [[i,i+1,i+n+2],[i,i+n+2,i+n+1]]){
      const [a,b,d]=indices.map(index=>vertices[index]);
      if(!state.layers.bathymetry&&Math.max(a.height,b.height,d.height)<-125)continue;
      const shade=indices.reduce((sum,index)=>sum+gridShades[index],0)/3,height=(a.height+b.height+d.height)/3;
      const terrain=terrainColor(height,shade,(a.east+b.east+d.east)/3,(a.north+b.north+d.north)/3);
      const shape=[a,b,d].map(displaySurface);
      addSurface(cutaway?clipBehindAim(shape,distance):shape,terrain);
    }
  }
  if(cutaway){
    const edge=offset=>({east:pose.aim.east_m+offset*cosine,north:pose.aim.north_m-offset*sine});
    for(let offset=-LIMIT*2;offset<LIMIT*2;offset+=85){
      const a=edge(offset),b=edge(offset+85);
      if([a,b].some(p=>Math.abs(p.east)>LIMIT||Math.abs(p.north)>LIMIT))continue;
      const first=displaySurface({...a,height:elevation(a.east,a.north)});
      const second=displaySurface({...b,height:elevation(b.east,b.north)});
      if(!state.layers.bathymetry&&first.height<=0&&second.height<=0)continue;
      const base=Math.min(first.height,second.height,0)-620;
      addSurface([first,second,{...b,height:base},{...a,height:base}],mixColor('#885e45','#bf8d65',clamp((first.height+second.height)/3000,.12,.75)));
    }
  }
  const visiblePoint=point=>!cutaway||distance(point)>=0?toScreen(point):null;
  drawIslandPerspective(faces,visiblePoint,w,h);
  waterways.forEach((route,index)=>{
    const projected=route.map(point=>visiblePoint({...point,height:point.height+18}));
    for(let i=1;i<projected.length;i++){
      const a=projected[i-1],b=projected[i];
      if(a&&b)faces.push({pts:[a,b],z:(a.z+b.z)/2-45,color:palette.deep,line:index?1.35:2.3});
    }
  });
  faces.sort((a,b)=>b.z-a.z);
  for(const face of faces){
    if(face.object){
      drawIslandObject(ctx,face.object,face.p.x,face.p.y,face.size,palette);
      continue;
    }
    ctx.beginPath();face.pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
    if(face.line){
      if(face.accent)islandStroke(ctx,face.accent,palette,face.alpha);
      else ctx.strokeStyle=face.color;
      ctx.lineWidth=face.line;ctx.stroke();ctx.globalAlpha=1;
    }else{
      ctx.closePath();ctx.fillStyle=face.color;ctx.fill();
      ctx.strokeStyle=face.color;ctx.lineWidth=.56;ctx.stroke();
    }
  }
  const aim=toScreen({east:pose.aim.east_m,north:pose.aim.north_m,height:pose.aim_elevation_m+20});
  if(aim&&aim.x>0&&aim.x<w&&aim.y>0&&aim.y<h){
    ctx.beginPath();ctx.arc(aim.x,aim.y,6,0,2*Math.PI);
    ctx.fillStyle='#d27536';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
  }
  $('view-state').textContent=cutaway?label('وجه قطع توضيحي عند نقطة التصويب.','Illustrative cut face at the aim point.'):
    label('المنظور يتغيّر مع موضع الكاميرا والارتفاع والميل.','The perspective follows the camera position, height and tilt.');
  ctx.restore();
}

const headings=[['الشمال','north'],['الشمال الشرقي','northeast'],['الشرق','east'],['الجنوب الشرقي','southeast'],
  ['الجنوب','south'],['الجنوب الغربي','southwest'],['الغرب','west'],['الشمال الغربي','northwest']];

function schedule(mapOnly=false){
  viewPending||=!mapOnly;
  if(scheduled)return;
  scheduled=true;
  requestAnimationFrame(()=>{
    scheduled=false;
    const pose=currentPose();
    drawMap(pose);
    if(viewPending)drawPreview(pose);
    viewPending=false;
    $('loading-state').hidden=true;
  });
}

function sync(){
  const c=state.camera,pose=currentPose();
  for(const [id,key] of cameraInputs) $(id).value=c[key];
  $('fov-mode').value=c.fov_mode;$('anchor').value=c.anchor_mode;$('pitch-mode').value=c.pitch_mode;
  $('manual-pitch').hidden=c.pitch_mode!=='manual';
  const directions=viewpointDirections(c.azimuth_deg);
  const from=label(...headings[Math.round(directions.observer_bearing_from_aim_deg/45)%8]);
  const toward=label(...headings[Math.round(c.azimuth_deg/45)%8]);
  const side=$('observer-side');
  side.value=[...side.options].find(option=>OBSERVER_SIDES[option.value]===directions.observer_bearing_from_aim_deg)?.value??'';
  $('viewpoint-direction').textContent=label(`من ${from} نحو ${toward} · ${displayAngle(c.azimuth_deg)}°`,
    `From the ${from}, facing ${toward} · ${displayAngle(c.azimuth_deg)}°`);
  $('camera-hint').textContent=c.anchor_mode==='target_locked'?
    label('ثبّت التصويب وحرّك نقطة الوقوف.','Keep the aim fixed as the observer moves.'):
    label('ثبّت نقطة الوقوف وغيّر التصويب.','Keep the observer fixed as the aim moves.');
  const tilt=pose.effective_pitch_down_deg;
  const angle=tilt===null?label('الميل يُضبط بعد اختيار موضع صالح','Set tilt after choosing a valid location'):
    label(`الميل ${Math.abs(tilt).toFixed(1)}° ${tilt<0?'لأعلى':'لأسفل'}`,`tilt ${Math.abs(tilt).toFixed(1)}° ${tilt<0?'up':'down'}`);
  $('tilt-readout').value=angle;
  const distance=Math.round(c.horizontal_distance_m),range=Math.round(pose.view_range_m),fov=Math.round(pose.horizontal_fov_deg);
  $('camera-example').textContent=label(
    `ارسم الظاهرة من جهة ${from}، على بُعد أفقي ${distance} م من نقطة التصويب وارتفاع ${c.height_agl_m} م فوق الأرض. اتجاه النظر ${displayAngle(c.azimuth_deg)}°، ${angle}، مجال الرؤية ${fov}° ومداه الأمامي ${range} م.`,
    `Draw the landform from the ${from}, ${distance} m horizontally from the aim and ${c.height_agl_m} m above ground. Use heading ${displayAngle(c.azimuth_deg)}°, ${angle}, a ${fov}° field of view and a ${range} m forward range.`);
  $('target-preset').value=state.target.id==='custom'?'':state.target.id;
  surface.querySelectorAll('[data-layer]').forEach(input=>{input.checked=state.layers[input.dataset.layer];});
  $('preview-cutaway').setAttribute('aria-pressed',String(cutaway));
  compass(pose);schedule();
}

function fillTargets(){
  const select=$('target-preset');
  select.replaceChildren();
  const custom=document.createElement('option');custom.value='';custom.disabled=true;
  custom.textContent=label('موضع من الخريطة','Point picked on the map');select.append(custom);
  const groups=new Map();
  for(const target of availableTargets()){
    if(!groups.has(target.group)){
      const group=document.createElement('optgroup');group.label=label(...WORLD_GROUPS[target.group]);
      groups.set(target.group,group);select.append(group);
    }
    const option=document.createElement('option');option.value=target.id;option.textContent=label(target.ar,target.en);
    groups.get(target.group).append(option);
  }
}

const representationSubjects={
  'scientific-2d':['كثبان هلالية ومكافئة','Barchan and parabolic dunes'],
  panorama:['البيئة الساحلية','Coastal environment'],
  'plan-view':['دلتا نهرية وتفرّعاتها','River delta and distributaries'],
  'block-diagram':['مخروط بركاني وحواف الكتلة','Volcanic cone and exposed block sides'],
  cutaway:['كارست وكهوف تحت السطح','Karst caves and the surface above them'],
  'process-sequence':['انعطاف نهري ← قطع العنق ← بحيرة هلالية','Meander bend → neck cutoff → oxbow lake'],
  'shaded-relief':['وادي جليدي وظلال المنحدرات','Glacial trough and illuminated slopes'],
  'annotated-panorama':['وادٍ نهري مع خطوط إشارة للمعالم','River valley with feature labels'],
};

function exampleCard(src,title,description){
  const figure=document.createElement('figure');figure.className='example-card';
  const image=document.createElement('img');image.src=src;image.alt=title;image.loading='lazy';
  const caption=document.createElement('figcaption'),heading=document.createElement('strong'),detail=document.createElement('small');
  heading.textContent=title;detail.textContent=description;
  caption.append(heading,detail);figure.append(image,caption);
  return figure;
}

function fillExamples(){
  const catalog=globalThis.SGI_STYLE_CATALOG,styles=$('style-preview'),representations=$('representation-options');
  const imageUrl=example=>example.preview_data??`../${example.thumbnail}`;
  styles.replaceChildren();representations.replaceChildren();
  for(const profile of catalog.profiles){
    const example=catalog.examples.find(entry=>entry.style_id===profile.id&&(profile.id!=='adjustable-realism'||entry.realism_level===60));
    if(example)styles.append(exampleCard(imageUrl(example),label(profile.name_ar,profile.name_en),label(profile.use_ar??'',profile.use_en??'')));
  }
  const levels=document.createElement('details');levels.className='realism-levels';
  const summary=document.createElement('summary');summary.textContent=label('درجات الواقعية المتدرّجة','Adjustable realism levels');
  const choices=document.createElement('div');choices.className='example-grid';
  for(const example of catalog.examples.filter(entry=>entry.realism_level).sort((a,b)=>a.realism_level-b.realism_level)){
    choices.append(exampleCard(imageUrl(example),`${example.realism_level}%`,''));
  }
  levels.append(summary,choices);styles.append(levels);
  for(const [mode,info] of Object.entries(REPRESENTATION_INFO)){
    const src=globalThis.SGI_REPRESENTATION_PREVIEWS?.[mode]??`../references/representations/${mode}.webp`;
    const card=exampleCard(src,info[language],label(...representationSubjects[mode]));
    card.dataset.representation=mode;
    card.id=`example-${mode}`;
    representations.append(card);
  }
}

const cameraInputs=[['azimuth','azimuth_deg'],['left','left_offset_deg'],['right','right_offset_deg'],['range-number','view_range_m'],
  ['distance','horizontal_distance_m'],['distance-number','horizontal_distance_m'],['height','height_agl_m'],['height-number','height_agl_m'],
  ['pitch','pitch_down_deg'],['pitch-number','pitch_down_deg']];
for(const [id,key] of cameraInputs){
  const input=$(id);
  input.addEventListener(input.type==='range'?'input':'change',()=>{
    if(!Number.isFinite(input.valueAsNumber)){sync();return;}
    if(key==='azimuth_deg')applyDialValue('A',input.valueAsNumber);
    else if(key==='left_offset_deg'||key==='right_offset_deg')applyDialValue(key==='left_offset_deg'?'L':'R',input.valueAsNumber);
    else commit(next=>{next.camera[key]=input.valueAsNumber;});
  });
}
$('observer-side').addEventListener('change',event=>commit(next=>setObserverSide(next,event.target.value)));
$('target-preset').addEventListener('change',event=>{
  const target=availableTargets().find(item=>item.id===event.target.value);
  if(target)setTarget(target);
});
$('pitch-mode').addEventListener('change',event=>commit(next=>{next.camera.pitch_mode=event.target.value;}));
$('anchor').addEventListener('change',event=>commit(next=>setAnchorMode(next,event.target.value)));
$('fov-mode').addEventListener('change',event=>commit(next=>setFovMode(next,event.target.value)));
$('preview-cutaway').addEventListener('click',()=>{cutaway=!cutaway;sync();});
$('map-home').addEventListener('click',()=>{mapCenter={east:0,north:0};zoom=1;schedule(true);});
$('world-overview').addEventListener('click',()=>{
  state=clone(DEFAULT);mapCenter={east:0,north:0};zoom=1;cutaway=false;sync();
});
surface.querySelectorAll('[data-layer]').forEach(input=>input.addEventListener('change',()=>{
  commit(next=>{next.layers[input.dataset.layer]=input.checked;});
}));
map.addEventListener('wheel',event=>{
  event.preventDefault();
  if(!drag){zoom=clamp(zoom*(event.deltaY<0?1.15:1/1.15),.7,4);schedule(true);}
},{passive:false});
$('language').addEventListener('click',()=>{
  language=language==='ar'?'en':'ar';
  surface.lang=language;surface.dir=language==='ar'?'rtl':'ltr';
  surface.querySelectorAll('[data-ar]').forEach(element=>{element.textContent=element.dataset[language];});
  $('language').textContent=language==='ar'?'English':'العربية';
  fillTargets();fillExamples();sync();
});
fillTargets();fillExamples();bindCompass();bindMapDrag();sync();
if(typeof location!=='undefined'&&location.hash.startsWith('#example-')){
  document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'start'});
}
