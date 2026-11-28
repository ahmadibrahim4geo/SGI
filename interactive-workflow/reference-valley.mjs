import VALLEY_ANCHORS from '../references/valley-viewpoint-anchors.json' with {type:'json'};
import {clone, DEFAULT, setObserverSide} from './camera-model.mjs';
import {mixColor} from './palette.mjs';
import {drawIslandObject} from './island-detail.mjs';

export const VALLEY_MODEL='reference-valley';
export const VALLEY_PLATE_SOURCE={path:VALLEY_ANCHORS.source,sha256:VALLEY_ANCHORS.source_sha256};
export const VALLEY_LIMIT=5200;
const NORTH_ORIGIN=2300;
const [plateWidth,plateHeight]=VALLEY_ANCHORS.canvas_px;
const plateFrame={x:3,y:73,w:plateWidth-6,h:plateHeight-76};
let valleyPlate=null;
const valleyNames={
  P1:['القمة الغربية','West summit'],P2:['القمة الوسطى','Central summit'],P3:['القمة الشرقية','East summit'],
  H:['المنبع','Headwater'],B1:['المنعطف الأول','First bend'],B2:['المنعطف الثاني','Second bend'],D:['مجرى المصب','Downstream'],
  O1:['المكشف الأول','First outcrop'],O2:['المكشف الثاني','Second outcrop'],
};
const valleyClamp=(value,min=0,max=1)=>Math.max(min,Math.min(max,value));
const squared=value=>value*value;

function plateRGB(pixels,x,y){
  const col=Math.min(pixels.width-1,Math.max(0,Math.round(x*pixels.width/plateWidth)));
  const row=Math.min(pixels.height-1,Math.max(0,Math.round(y*pixels.height/plateHeight)));
  const offset=(row*pixels.width+col)*4;
  return [pixels.data[offset],pixels.data[offset+1],pixels.data[offset+2]];
}
const rgbHex=channels=>'#'+channels.map(channel=>channel.toString(16).padStart(2,'0')).join('');
const colorNear=(pixels,x,y)=>rgbHex([[-2,0],[2,0],[0,-2],[0,2],[0,0]].map(([dx,dy])=>plateRGB(pixels,x+dx,y+dy))
  .reduce((rgb,point)=>rgb.map((channel,i)=>channel+point[i]),[0,0,0]).map(channel=>Math.round(channel/5)));

export async function loadValleyPlate(url){
  const image=new Image();
  image.src=url;
  await image.decode();
  const canvas=document.createElement('canvas');
  canvas.width=Math.min(768,image.naturalWidth);
  canvas.height=Math.round(canvas.width*image.naturalHeight/image.naturalWidth);
  const context=canvas.getContext('2d',{willReadFrequently:true});
  context.drawImage(image,0,0,canvas.width,canvas.height);
  const pixels=context.getImageData(0,0,canvas.width,canvas.height);
  const sample=(x,y)=>colorNear(pixels,x,y);
  const sand=sample(674,720),bench=sample(1062,399),summit=sample(706,169);
  const base=mixColor(sand,sample(1193,420),.38),sourceSky=sample(1052,107),paper=sample(70,22);
  valleyPlate={image,pixels,palette:{colors:[sand,bench,summit,base,sample(889,719)],
    water:sample(1026,745),deep:sample(502,958),forest:sample(151,458),ink:sample(956,626),
    sky:mixColor(sourceSky,paper,.90),sourceSky,shade:1.05}};
}

export const valleyImageReady=()=>Boolean(valleyPlate);
export const valleyImagePalette=fallback=>valleyPlate?.palette??fallback;

function projectOntoPlate(east,north,height){
  const {position:[e,n,z],pitch_down_deg,focal_px}=VALLEY_ANCHORS.source_camera;
  const az=pitch_down_deg*Math.PI/180;
  const forward=north+NORTH_ORIGIN-n,up=height-z;
  const depth=forward*Math.cos(az)-up*Math.sin(az);
  if(depth<=0)return null;
  return {x:plateWidth/2+focal_px*(east-e)/depth,y:plateHeight/2-focal_px*(up*Math.cos(az)+forward*Math.sin(az))/depth};
}

function valleyPhotoArea(ctx,source,dest){
  const image=valleyPlate.image,sx=image.naturalWidth/plateWidth,sy=image.naturalHeight/plateHeight;
  ctx.drawImage(image,source.x*sx,source.y*sy,source.w*sx,source.h*sy,dest.x,dest.y,dest.w,dest.h);
}

export function isSourceValleyView(scene,pose){
  const c=scene.camera;
  return valleyImageReady()&&c.azimuth_deg===0&&c.left_offset_deg===34&&c.right_offset_deg===34&&
    pose.position.east_m===0&&pose.position.north_m===-4800&&c.height_agl_m===1000&&pose.effective_pitch_down_deg===16&&
    scene.layers.rivers&&scene.layers.forest&&!scene.layers.contours;
}

export function drawValleyPlate(ctx,w,h,{text,annotated=false,scientific=false}){
  const scale=Math.min(w/plateFrame.w,h/plateFrame.h),frame={x:(w-plateFrame.w*scale)/2,y:(h-plateFrame.h*scale)/2,w:plateFrame.w*scale,h:plateFrame.h*scale};
  const project=([x,y])=>({x:frame.x+(x-plateFrame.x)*scale,y:frame.y+(y-plateFrame.y)*scale});
  ctx.fillStyle='#ede6d6';ctx.fillRect(0,0,w,h);
  ctx.save();ctx.beginPath();ctx.rect(frame.x,frame.y,frame.w,frame.h);ctx.clip();
  if(scientific)ctx.filter='saturate(.81) contrast(1.08)';
  valleyPhotoArea(ctx,plateFrame,frame);
  ctx.filter='none';
  if(annotated||scientific){
    const tags=[['H',text('المنبع','Headwater'),[315,341]],['B1',text('المنعطف الأول','First bend'),[156,620]],
      ['B2',text('المنعطف الثاني','Second bend'),[1210,699]],['O1',text('المكشف الصخري','Outcrop'),[1065,304]]];
    ctx.lineWidth=Math.max(1,2.3*scale);ctx.strokeStyle='#fff5de';
    ctx.textBaseline='middle';ctx.textAlign='center';ctx.font=`650 ${Math.max(11,29*scale)}px system-ui`;
    for(const [id,name,destination] of tags){
      const anchor=project(VALLEY_LANDMARKS[id].pixel),box=project(destination);
      const badgeWidth=annotated?ctx.measureText(name).width+Math.max(9,16*scale):0;
      if(annotated)box.x=valleyClamp(box.x,frame.x+badgeWidth/2+3,frame.x+frame.w-badgeWidth/2-3);
      ctx.beginPath();ctx.moveTo(anchor.x,anchor.y);ctx.lineTo(box.x,box.y);ctx.stroke();
      ctx.beginPath();ctx.arc(anchor.x,anchor.y,Math.max(2,4.2*scale),0,2*Math.PI);ctx.fillStyle='#fff5de';ctx.fill();
      if(scientific)continue;
      const height=Math.max(17,40*scale);
      ctx.fillStyle='#143b42';ctx.fillRect(box.x-badgeWidth/2,box.y-height/2,badgeWidth,height);
      ctx.fillStyle='#fff';ctx.fillText(name,box.x,box.y);
    }
  }
  ctx.restore();
}

export function drawValleyProfileContext(ctx,w,h){
  // Keep an unaltered strip of the plate above the separately sampled profile.
  const crop={x:plateFrame.x,y:279,w:plateFrame.w,h:355};
  const height=Math.min(h,w*crop.h/crop.w);
  valleyPhotoArea(ctx,crop,{x:0,y:0,w,h:height});
  return height;
}

// Same source camera and ground plane as scripts/render_valley_viewpoint.py.
function traceValleyPoint([x,y],depth){
  const [w,h]=VALLEY_ANCHORS.canvas_px;
  const {position:[e,n,z],pitch_down_deg,focal_px}=VALLEY_ANCHORS.source_camera;
  const pitch=pitch_down_deg*Math.PI/180, u=(x-w/2)/focal_px,v=(h/2-y)/focal_px;
  const northRay=Math.cos(pitch)+v*Math.sin(pitch),upRay=-Math.sin(pitch)+v*Math.cos(pitch);
  const scale=depth===undefined?(25+.006*n-z)/(upRay-.006*northRay):(depth-n)/northRay;
  return {east:e+u*scale,north:n+northRay*scale-NORTH_ORIGIN,height:z+upRay*scale};
}

const tracedRiver=VALLEY_ANCHORS.river_upstream_to_downstream_px.map(pixel=>traceValleyPoint(pixel));
export const VALLEY_LANDMARKS=Object.fromEntries(VALLEY_ANCHORS.landmarks.map(anchor=>{
  const point=tracedRiver[anchor.river_index]??traceValleyPoint(anchor.pixel,anchor.depth_n);
  return [anchor.id,{...anchor,...point,cap:anchor.cap_pixel?traceValleyPoint(anchor.cap_pixel,point.north+NORTH_ORIGIN+100):null}];
}));
export const VALLEY_TARGETS=Object.entries(valleyNames).map(([id,[ar,en]])=>{
  const {east,north,height,kind}=VALLEY_LANDMARKS[id];
  return {id,ar,en,east_m:east,north_m:north, ...(kind==='peak'?{height}:{})};
});

const valleySouth={left_offset_deg:34,right_offset_deg:34,horizontal_distance_m:4800,height_agl_m:1000,pitch_down_deg:16};
const valleyLateral={left_offset_deg:46,right_offset_deg:46,horizontal_distance_m:6350,height_agl_m:3850,pitch_down_deg:30};
const valleyNorth={left_offset_deg:42,right_offset_deg:42,horizontal_distance_m:7000,height_agl_m:4100,pitch_down_deg:31};
const valleyViews={south:valleySouth,north:valleyNorth,west:valleyLateral,east:valleyLateral};

export function referenceValleyScene(scene,subject){
  scene.reference_model=VALLEY_MODEL;
  scene.brief.subject=subject;
  scene.target={id:'custom',east_m:0,north_m:0};
  scene.camera={...clone(DEFAULT.camera),...valleySouth,azimuth_deg:0};
  scene.representation.transect_bearing_deg=90;
  scene.representation.vertical_exaggeration=2;
  return scene;
}

export function turnValleyObserver(scene,side){
  const c=scene.camera;
  const automatic=c.pitch_mode==='manual'&&c.fov_mode==='symmetric'&&
    Object.values(valleyViews).some(profile=>Object.entries(profile).every(([key,value])=>c[key]===value));
  setObserverSide(scene,side);
  if(automatic)Object.assign(c,valleyViews[side]);
}

function valleyChannelEast(north){
  const last=tracedRiver.at(-1);
  if(north<=last.north){
    // The source frame ends at D. Continue its exit direction to the model edge.
    const before=tracedRiver.at(-2);
    return last.east+(last.east-before.east)*(north-last.north)/(last.north-before.north);
  }
  const index=tracedRiver.findIndex(point=>point.north<=north);
  if(index<=0)return tracedRiver[0].east;
  const a=tracedRiver[index-1],b=tracedRiver[index];
  return a.east+(b.east-a.east)*(a.north-north)/(a.north-b.north);
}

export const valleyHalfWidth=north=>74+87*valleyClamp((tracedRiver[0].north-north)/(tracedRiver[0].north-tracedRiver.at(-1).north));
const valleyFloor=north=>25+.006*(north+NORTH_ORIGIN);
export const VALLEY_WATERWAYS=[Array.from({length:231},(_,i)=>{
  const first=tracedRiver[0],north=first.north+(-VALLEY_LIMIT-first.north)*i/230;
  return {north,east:valleyChannelEast(north),height:valleyFloor(north)};
})];

export function valleyHeight(east,north){
  const originalNorth=north+NORTH_ORIGIN, separation=Math.abs(east-valleyChannelEast(north));
  const wash=280-120*valleyClamp((originalNorth+1600)/8500);
  const relief=(380+125*Math.cos(originalNorth/950))*(1-Math.exp(-Math.max(separation-wash,0)/2500))**1.58;
  let ridge=Math.max(...[['P1',2100,1700],['P2',2300,1650],['P3',1950,1350]].map(([id,width,depth])=>{
    const peak=VALLEY_LANDMARKS[id],de=east-peak.east,dn=north-peak.north;
    return (peak.height-120)*Math.exp(-1.65*Math.hypot(de/width,dn/depth)**1.1)*(.92+.08*Math.cos(7*Math.atan2(dn,de)));
  }));
  const head=tracedRiver[0];
  if(north<head.north)ridge*=valleyClamp(separation/1250)**1.6;
  const headFalloff=Math.exp(-squared((north-head.north-105)/750));
  for(const side of [-1,1]){
    const flank=(east-head.east-side*(580+(north-head.north)*.18))/620;
    ridge+=335*headFalloff*Math.exp(-squared(flank))*valleyClamp((separation-110)/440);
  }
  let z=valleyFloor(north)+relief+ridge+18*Math.sin(east/205+originalNorth/365)*Math.cos(east/415-originalNorth/254)*valleyClamp(separation/1000);
  for(const [id,slope,width] of [['O1',.10,620],['O2',-.17,510]]){
    const site=VALLEY_LANDMARKS[id],dn=north-site.north;
    const ramp=valleyClamp((east-site.east-dn*slope+44*Math.sin(originalNorth/135)+23*Math.sin(originalNorth/70))/620+.42);
    z+=Math.max(site.cap.height-105,50)*Math.exp(-squared(dn/width))*ramp*valleyClamp(separation/250);
  }
  return z;
}

export function valleyColor(height,shade,palette,east,north,reliefOnly=false){
  const ground=mixColor(palette.colors[0],palette.colors[3],valleyClamp(height/740));
  let surface=mixColor(ground,palette.colors[2],valleyClamp((height-470)/1230));
  if(valleyPlate&&!reliefOnly){
    const p=projectOntoPlate(east,north,height);
    if(p&&p.x>=plateFrame.x&&p.x<plateFrame.x+plateFrame.w&&p.y>=plateFrame.y&&p.y<plateFrame.y+plateFrame.h){
      const rgb=plateRGB(valleyPlate.pixels,p.x,p.y);
      const [r,g,b]=rgb;
      const background=b>r*1.35&&g>r*1.14&&b>g+13;
      const water=g>r*1.27&&b>r*1.18&&Math.abs(east-valleyChannelEast(north))>valleyHalfWidth(north)*.8;
      if(!background&&!water)surface=mixColor(surface,rgbHex(rgb),.67);
    }
  }
  return mixColor(surface,palette.ink,valleyClamp((height-1020)/3800),shade*palette.shade);
}

export const valleyFeatures=Object.values(VALLEY_LANDMARKS).flatMap(site=>{
  if(site.kind==='boulder')return [{...site,height:valleyHeight(site.east,site.north),kind:'rock',color:'rock',size:77}];
  if(site.kind!=='trees')return [];
  return Array.from({length:site.count},(_,i)=>{
    const angle=i*2.4,radius=37+Math.sqrt(i)*74;
    const east=site.east+Math.cos(angle)*radius,north=site.north+Math.sin(angle)*radius;
    return {east,north,height:valleyHeight(east,north),size:38+i%3*9,kind:'broadleaf',color:'forest'};
  });
});

export function drawValleyFeatures(ctx,project,palette,scale,overhead=false){
  for(const item of valleyFeatures){
    const p=project(item);
    if(p)drawIslandObject(ctx,item,p.x,p.y,Math.max(.8,item.size*scale(p)),palette,overhead);
  }
}

export function drawValleyProcess(ctx,w,h,{palette,text}){
  const gap=w*.019,cardWidth=(w-gap*4)/3,cardHeight=h-gap*2;
  const stages=[
    text('مجرى داخل السهل','Channel on valley floor'),
    text('نحت الضفة الخارجية','Outer-bank erosion'),
    text('ترسيب بالضفة الداخلية','Point-bar deposition'),
  ];
  ctx.fillStyle=palette.sky;ctx.fillRect(0,0,w,h);
  for(let stage=0;stage<stages.length;stage++){
    const x=gap+stage*(cardWidth+gap),y=gap,plot=cardHeight*.82;
    const cropHeight=455,cropWidth=valleyClamp(cropHeight*cardWidth/plot,265,710);
    const crop={x:1000-cropWidth/2,y:476,w:cropWidth,h:cropHeight};
    valleyPhotoArea(ctx,crop,{x,y,w:cardWidth,h:plot});
    if(stage){
      const target=stage===1?[1103,739]:[945,735];
      const markX=x+(target[0]-crop.x)/crop.w*cardWidth,markY=y+(target[1]-crop.y)/crop.h*plot;
      const radius=cardWidth*.07;
      ctx.beginPath();ctx.arc(markX,markY,radius,0,Math.PI*2);
      ctx.fillStyle=stage===1?'#ad501d55':'#ffdd7f77';ctx.fill();
      ctx.lineWidth=Math.max(3,cardWidth*.024);ctx.strokeStyle='#fff3ce';ctx.stroke();
      ctx.lineWidth=Math.max(1,cardWidth*.01);ctx.strokeStyle='#673820';ctx.stroke();
    }
    ctx.fillStyle=palette.ink;ctx.textAlign='center';ctx.font='600 '+Math.max(9,Math.min(14,cardWidth*.085))+'px system-ui';
    ctx.fillText(stages[stage],x+cardWidth/2,y+plot+(cardHeight-plot)*.62,cardWidth);
  }
}
