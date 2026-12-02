import {coastOffset, islandTerrain, worldCoast, worldCover} from './island-world.mjs';
import {mixColor} from './palette.mjs';

const within=(value,min,max)=>Math.min(max,Math.max(min,value));
const noise=i=>{const q=Math.sin((i+.5)*127.1)*43758.5453;return q-Math.floor(q);};
const TAU=2*Math.PI;
const pigments={
  snow:['#f7f3e6',.83], ice:['#9acddd',.81], crater:['#554248',.75], basalt:['#6c514b',.75],
  dune:['#d6a76a',.79], limestone:['#c2baa2',.70], delta:['#9ea36b',.75], cliff:['#8d7966',.8],
  plateau:['#a68058',.67], marsh:['#6f946a',.75],
  beach:['#e7c38a',.83],'black-sand':['#4c5458',.90], shallows:['#6dc8be',.65], reef:['#70e0c5',.83],
  foam:['#e7f6f1',.90], wave:['#7fbdc6',.64], 'blue-ice':['#337d9f',.78], loam:['#92674f',.88],
  sandline:['#9c633c',.70], lava:['#ef6945',.87], vein:['#6c6150',.62], chalk:['#e7dbbb',.85],
  pool:['#279a96',.89], poolrim:['#eaddae',.84], shadow:['#263b40',.87], mist:['#e9f0eb',.88],
  storm:['#9cacb4',.81], dust:['#c6a87d',.86], smoke:['#958487',.80]
};
export function islandTint(base,key,palette,shade=0){
  const [pigment,strength]=pigments[key];
  if(['ink','pencil'].includes(palette.technique)){
    const wash=mixColor(pigment,base,.52);
    return mixColor(base,wash,strength,shade);
  }
  const flat=palette.banded||palette.technique==='facets';
  return mixColor(base,pigment,flat?Math.min(1,strength+.13):strength,shade);
}

export function makeIslandDetails(coastal=false){
  const paths=[], objects=[];
  const at=(east,north,lift=0)=>({east,north,height:islandTerrain(east,north,coastal)+lift});
  const sample=(count,make)=>Array.from({length:count},(_,i)=>make(i/(count-1),i));
  const line=(layer,color,width,points)=>paths.push({layer,color,width,points});
  const ellipse=(east,north,a,b,lift=3)=>sample(35,t=>at(east+a*Math.cos(t*TAU),north+b*Math.sin(t*TAU),lift));
  const shape=(kind,east,north,size,options={})=>objects.push({kind,...at(east,north,options.lift??0),size,...options});
  const sea=(east,north,height=1.5)=>({east,north,height});

  // Plant populations are seeded and anchored to the terrain. Species follow elevational zones.
  for(let i=0;i<5100;i++){
    const east=-5030+noise(i*4)*9690,north=-4320+noise(i*4+1)*8530;
    const h=islandTerrain(east,north,coastal), density=worldCover(east,north,h);
    if(density<.31||noise(i*4+2)>density*.7)continue;
    shape(h>630||north>1450?'pine':'broadleaf',east,north,13+noise(i*4+3)*24,{layer:'forest',phase:noise(i*7)});
  }
  for(let i=0;i<240;i++){
    const east=920+noise(i*3+4390)*1550,north=-3370-noise(i*3+4391)*1170;
    const height=islandTerrain(east,north,coastal);
    if(height<9||height>115)continue;
    shape(noise(i+5100)>.62?'palm':'reed',east,north,10+noise(i*3+4392)*16,{layer:'forest',phase:noise(i+3011)});
  }
  // Ice flow, moraines, and two water bodies.
  for(let i=0;i<15;i++){
    const n=1470+i*118,e=-2660+(3150-n)*.56+115*Math.sin(n/290),len=164+i*10;
    line('landforms',i%4===0?'snow':'blue-ice',i%4===0?17:9,sample(11,(t,j)=>at(e+(t-.5)*len,n-40*Math.sin(t*Math.PI)+(noise(i*31+j)-.5)*34,7)));
  }
  for(let i=0;i<4;i++)line('landforms','loam',13,sample(22,t=>at(-1760-220*Math.cos(t*Math.PI)+i*27,1210+275*Math.sin(t*Math.PI)-i*32)));
  objects.push({kind:'lake',...at(-1755,1330,12),size:245,ratio:.63,layer:'landforms',phase:.22});
  objects.push({kind:'lake',...at(3300,-1390,12),size:197,ratio:.74,layer:'landforms',phase:.61});
  shape('cave',3605,-1340,98,{layer:'landforms'});
  for(let i=0;i<15;i++){
    const e=2850+noise(i*3+717)*1160,n=-2390+noise(i*3+718)*1690;
    line('landforms','chalk',8,sample(11,t=>at(e+t*180,n+t*51+24*Math.sin(t*7),3)));
  }
  // Dune slip faces and secondary ridges.
  for(let i=0;i<10;i++){
    const e=-3530+i*260,n=-3430+(noise(i+600)-.5)*720;
    for(let j=0;j<2;j++)line('landforms',j?'sandline':'chalk',j?10:14,sample(20,t=>at(e+(t-.5)*290+t*t*180,n+(t-.5)*670-(t-.5)**2*470+j*52,4)));
  }
  for(let i=0;i<4;i++){
    line('landforms',i===0?'chalk':'loam',i===0?14:9,sample(28,t=>at(-4170-i*130+450*Math.sin(t*3.1),290+t*1740,6)));
  }
  for(let i=0;i<5;i++){
    const east=3215+i*48,north=1260-i*52;
    line('landforms','poolrim',15,ellipse(east,north,98-i*6,66-i*5,7));
    objects.push({kind:'spring',...at(east,north,8),size:82-i*5,ratio:.64,layer:'landforms',phase:i/5});
  }
  line('landforms','loam',49,sample(38,t=>at(2470+t*195,2180-t*1100,11)));
  line('landforms','lava',15,sample(38,t=>at(2470+t*195+42*Math.sin(t*7),2180-t*1100,14)));
  line('landforms','chalk',12,sample(61,t=>at(2470+321*Math.cos(t*TAU),2500+301*Math.sin(t*TAU),13)));
  for(let i=0;i<8;i++){
    const e=-110+i*134,n=-4370-(i%3)*185;
    line('landforms','pool',i%2?7:10,sample(17,t=>at(e+t*121,n+t*260+70*Math.sin(t*3.5),3)));
  }
  for(let i=0;i<4;i++){
    const e=1330+i*224,n=-3680-i*122;
    objects.push({kind:'lake',...at(e,n,10),size:142-i*10,ratio:.45,layer:'landforms',phase:i/4});
  }
  // Wave crests follow the coast before spreading into longer offshore swells.
  for(let i=0;i<37;i++)for(let row=0;row<3;row++){
    const start=i*TAU/37+noise(i+230)*.028;
    line('waves',row?'wave':'foam',row?13:20,sample(14,t=>{
      const a=start+t*(.068+noise(i+44)*.075);
      const r=worldCoast(a)+97+row*156+31*Math.sin(a*20);
      return sea(r*Math.cos(a),r*Math.sin(a));
    }));
  }
  for(let i=0;i<115;i++){
    const east=(noise(i*4+882)-.5)*16600,north=(noise(i*4+885)-.5)*16600;
    if(coastOffset(east,north)>-630)continue;
    const len=140+290*noise(i*4+884);
    line('waves',i%11===0?'foam':'wave',i%11===0?12:8,sample(7,t=>sea(east+t*len,north+len*.38*(t-.5)**2+t*49)));
  }
  // Volumes and spiral bands share fixed world coordinates, so the camera can orbit them.
  for(let i=0;i<18;i++){
    const e=-5920+noise(i*11+630)*11530,n=-1710+noise(i*11+632)*7750;
    const h=Math.max(islandTerrain(e,n,coastal)+260,1280)+110+noise(i*11+639)*720;
    if(Math.hypot(e-2470,n-2500)<1220)continue;
    objects.push({kind:'cloud',east:e,north:n,height:h+110,size:195+noise(i*11+635)*330,layer:'weather',phase:noise(i*11+633)});
  }
  for(let arm=0;arm<3;arm++){
    line('weather','storm',82,sample(48,t=>{
      const a=arm*TAU/3+t*6.7,r=300+t*1650;
      return sea(-6590+r*Math.cos(a),2460+r*Math.sin(a),1050+220*Math.sin(t*Math.PI));
    }));
    for(let i=0;i<22;i++){
      const t=i/22,a=arm*TAU/3+t*6.7,r=300+t*1650;
      objects.push({kind:'storm',east:-6590+r*Math.cos(a),north:2460+r*Math.sin(a),height:1050+220*Math.sin(t*Math.PI),
        size:82+102*t,layer:'weather',phase:noise(i+arm*71)});
    }
  }
  line('weather','dust',72,sample(95,t=>{
    const r=36+190*t,a=t*TAU*4.25;
    return at(-2750+r*Math.cos(a)+t*110,-3040+r*Math.sin(a),16+t*790);
  }));
  for(let i=0;i<12;i++){
    shape('dust',-2750+i*13,-3040+Math.sin(i)*52,53+i*13,{lift:22+i*64,layer:'weather',phase:noise(i)});
    shape('steam',3255+i*24,1210-i*14,34+i*2,{lift:42+22*(i%5),layer:'weather',phase:noise(i+70)});
    shape('smoke',2470+i*58,2500+i*15,113+i*15,{lift:140+i*61,layer:'weather',phase:noise(i+140)});
  }
  return {paths,objects};
}

export function islandStroke(ctx,key,palette,opacity=1){
  const base=key==='wave'||key==='foam'?palette.water:palette.colors[1];
  ctx.globalAlpha=opacity;
  ctx.strokeStyle=islandTint(base,key,palette);
  ctx.lineCap='round';ctx.lineJoin='round';
}

export function drawIslandObject(ctx,item,x,y,r,palette,overhead=false){
  const {kind,phase=0}=item;
  const leaf=kind==='pine'||kind==='broadleaf';
  if(r<.45||x<-r*4||x>ctx.canvas.width+r*4||y<-r*4||y>ctx.canvas.height+r*4)return;
  const oval=(cx,cy,rx,ry,color)=>{
    ctx.beginPath();ctx.ellipse(cx,cy,Math.max(.3,rx),Math.max(.3,ry),0,0,TAU);ctx.fillStyle=color;ctx.fill();
  };
  if(kind==='palm'||kind==='reed'){
    r=Math.min(r,23);
    if(r<1&&kind==='reed')return;
    const head=overhead?y:y-r*1.16;
    ctx.lineWidth=Math.max(.6,r*.13);ctx.strokeStyle=mixColor(palette.forest,'#b9ad66',.38+phase*.23);
    ctx.beginPath();
    if(!overhead&&kind==='palm'){ctx.moveTo(x,y);ctx.lineTo(x-r*.1,head);}
    for(let blade=0;blade<(kind==='palm'?6:4);blade++){
      const branch=blade/(kind==='palm'?5:3)-.5;
      ctx.moveTo(x,kind==='palm'?head:y);
      ctx.quadraticCurveTo(x+branch*r,head-r*.58,x+branch*r*2,head+(kind==='palm'?r*.27:-r*.64));
    }
    ctx.stroke();return;
  }
  if(leaf){
    const dark=mixColor(palette.forest,'#233b3b',.29+phase*.21);
    const light=mixColor(palette.forest,'#b3b878',.31+phase*.23);
    r=Math.min(r,31);
    if(!overhead){
      ctx.fillStyle=palette.ink;ctx.fillRect(x-r*.085,y-r*.6,Math.max(.65,r*.17),r*.69);
    }
    if(overhead||kind==='broadleaf'||['rounded','clay'].includes(palette.technique)){
      oval(x+r*.18,y-r*.11,r*.88,r*.64,dark);
      oval(x-r*.19,y-r*.52,r*.72,r*.62,light);
      if(r>3)oval(x+r*.29,y-r*.49,r*.5,r*.46,palette.forest);
    }else{
      for(let tier=0;tier<3;tier++){
        const base=y-r*(.22+tier*.34),width=r*(.8-tier*.17);
        ctx.beginPath();ctx.moveTo(x,base-r*.89);ctx.lineTo(x+width,base);ctx.lineTo(x-width,base);ctx.closePath();
        ctx.fillStyle=tier===2?light:dark;ctx.fill();
      }
    }
    return;
  }
  if(kind==='lake'||kind==='spring'){
    const aspect=overhead?item.ratio:item.ratio*.57;
    oval(x,y,r,r*aspect,islandTint(palette.water,'poolrim',palette));
    oval(x,y,r*.90,r*aspect*.84,islandTint(palette.water,'pool',palette));
    oval(x-r*.25,y-r*aspect*.25,r*.47,r*aspect*.36,islandTint(palette.water,'reef',palette));
    return;
  }
  if(kind==='cave'){
    oval(x,y,r,r*.7,islandTint(palette.colors[3],'chalk',palette));
    oval(x,y+r*.06,r*.79,r*.58,islandTint(palette.ink,'shadow',palette));
    return;
  }
  const key=kind==='storm'?'storm':kind==='dust'?'dust':kind==='smoke'?'smoke':'mist';
  const fog=islandTint(palette.sky,key,palette);
  const shadow=mixColor(fog,palette.deep,kind==='storm'?.54:.26);
  const glint=mixColor(fog,'#fffef5',kind==='dust'?.35:.71);
  ctx.globalAlpha=kind==='cloud'?.81:kind==='storm'?.67:kind==='dust'?.42:.43;
  for(let p=0;p<5;p++){
    const px=x+(p-2)*r*.31,py=y-Math.sin((p/5+phase)*Math.PI)*r*.32;
    const rise=r*(.17+noise(p+phase*12)*.15);
    oval(px,py+rise*.35,r*.40,rise*.74,shadow);
    oval(px-r*.04,py,r*.39,rise,fog);
    oval(px-r*.10,py-rise*.22,r*.29,rise*.78,glint);
  }
  ctx.globalAlpha=1;
}
