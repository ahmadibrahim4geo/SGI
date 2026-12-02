import {radians} from './camera-model.mjs';
import {mixColor} from './palette.mjs';
import {drawIslandObject, islandStroke} from './island-detail.mjs';
import {drawValleyFeatures} from './reference-valley.mjs';

export const REPRESENTATION_INFO={
  'scientific-2d':{en:'Standard scientific drawing (2D)',ar:'رسم علمي عادي 2D',enNote:'Explain the scene in a flat scientific plate at the chosen view.',arNote:'اعرض المشهد في لوحة علمية مسطّحة من زاوية العرض المختارة.'},
  panorama:{en:'Normal scene / panorama',ar:'مشهد عادي / منظور بانورامي',enNote:'See the whole landscape from the chosen camera, with depth and overlap.',arNote:'شاهد البيئة من زاوية الكاميرا المختارة، مع العمق والتراكب.'},
  'plan-view':{en:'Plan view',ar:'مسقط أفقي',enNote:'Look straight down to compare river routes, valleys and the coastline.',arNote:'انظر من أعلى لتقارن مسارات الأنهار والأودية وحدود الساحل.'},
  'block-diagram':{en:'Block diagram',ar:'كتلة مجسّمة',enNote:'View the surface and exposed edges of a terrain block together.',arNote:'شاهد سطح التضاريس وحواف الكتلة المكشوفة في رسم واحد.'},
  cutaway:{en:'Cutaway',ar:'منظور مقطوع',enNote:'Remove the near half along A–B to reveal a vertical terrain face.',arNote:'أزل النصف القريب على خط أ–ب لإظهار وجه رأسي عبر التضاريس.'},
  'process-sequence':{en:'Process sequence',ar:'تسلسل تطوّر الظاهرة',enNote:'See three conceptual stages for the selected landform, or the river meander example.',arNote:'شاهد ثلاث مراحل مفاهيمية للظاهرة المختارة، أو مثال تعرّج النهر.'},
  'shaded-relief':{en:'Shaded relief',ar:'تضاريس مظلّلة',enNote:'Look from above and change the direction of illumination to reveal slope and relief.',arNote:'انظر من أعلى وغيّر اتجاه الإضاءة لإبراز المنحدرات وشكل السطح.'},
  'annotated-panorama':{en:'Annotated panorama',ar:'بانوراما مشروحة',enNote:'Use labels and leaders for features that project into the camera frame.',arNote:'أضف أسماء وخطوط إشارة للظواهر التي تظهر في إطار الكاميرا.'},
};

const STYLE_PREVIEWS={
  'sgi-pictorial-atlas':{colors:['#c9ae77','#9cab77','#657e53','#958d71','#ded1af'],water:'#4b9bab',deep:'#28566d',forest:'#365d4c',ink:'#27423b',sky:'#cbdfdc',shade:1},
  'sgi-hybrid-illustration':{colors:['#ddba75','#a2aa5d','#687d42','#a28767','#e1cb9d'],water:'#3b9ba4',deep:'#23566c',forest:'#2e593a',ink:'#354736',sky:'#c6e4e3',shade:1.35},
  'classic-cartoon':{colors:['#f1d17e','#afc96b','#77a35e','#b99470','#e8d6ab'],water:'#40aeca',deep:'#2d759f',forest:'#478457',ink:'#233942',sky:'#d9f1ec',shade:.55,banded:true},
  'japanese-anime':{colors:['#ecd0a1','#a8bf84','#6d9a84','#8c889e','#dcd1d5'],water:'#689abf',deep:'#47658a',forest:'#557775',ink:'#394259',sky:'#e0e4f4',shade:.83,banded:true},
  'adjustable-realism':{colors:['#c4b495','#a7a573','#667954','#847d6e','#d0c7b3'],water:'#598c9a',deep:'#304e65',forest:'#465b46',ink:'#364438',sky:'#d5e2df',shade:1},
};

export function previewPalette(style,profile){
  const palette=profile?.preview??STYLE_PREVIEWS[style.style_id]??STYLE_PREVIEWS['sgi-pictorial-atlas'];
  if(style.style_id!=='adjustable-realism') return palette;
  const strength=style.realism_percent/100;
  return {...palette,shade:.36+strength*1.4,banded:strength<.4,forest:mixColor('#83916c',palette.forest,strength),
    colors:palette.colors.map((color,index)=>mixColor(STYLE_PREVIEWS['classic-cartoon'].colors[index],color,strength)),
    water:mixColor('#83adb1',palette.water,strength),deep:mixColor('#507a8b',palette.deep,strength)};
}

export function drawExploded(ctx,w,h,settings){
  const {palette,text,synthetic}=settings;
  drawTerrainBlock(ctx,w,h*.62,settings,false,true);
  const layouts=[
    [h*.66,mixColor(palette.water,palette.sky,.24),synthetic?text('المستوى المرجعي لسطح البحر','Sea level reference'):text('مستوى مرجعي توضيحي','Illustrative reference plane')],
    [h*.83,palette.colors[3],text('القاعدة التعليمية','Teaching base')]
  ];
  for(const [y,color,name] of layouts){
    polygon(ctx,[{x:w*.13,y},{x:w*.66,y:y-h*.075},{x:w*.88,y},{x:w*.35,y:y+h*.075}],color);
    ctx.fillStyle=palette.ink;ctx.textAlign='center';ctx.font='12px system-ui';ctx.fillText(name,w/2,y+4);
  }
  ctx.fillStyle=palette.ink;ctx.textAlign='center';ctx.fillText(text('الفواصل تفكيكية ولا تمثّل مسافات حقيقية','Graphic gaps are illustrative, not measured'),w/2,h-8);
}

export function transect(scene,limit,sample){
  const angle=radians(scene.representation.transect_bearing_deg??0);
  const dx=Math.sin(angle),dy=Math.cos(angle);
  const center=scene.target;
  function edgeDistance(direction){
    const x=Math.abs(dx)<1e-12?Infinity:Math.abs((Math.sign(dx*direction)*limit-center.east_m)/dx);
    const y=Math.abs(dy)<1e-12?Infinity:Math.abs((Math.sign(dy*direction)*limit-center.north_m)/dy);
    return Math.min(x,y)*.985;
  }
  const left=edgeDistance(-1),right=edgeDistance(1),length=left+right;
  const points=Array.from({length:141},(_,i)=>{
    const distance=length*i/140, offset=distance-left;
    const east=center.east_m+offset*dx,north=center.north_m+offset*dy;
    return {east,north,height:sample(east,north),distance};
  });
  return {points,length};
}

function polygon(ctx,points,fill){
  ctx.beginPath();
  points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
  ctx.closePath();ctx.fillStyle=fill;ctx.fill();
}

export function drawProfile(ctx,w,h,{scene,limit,sample,palette,text,synthetic,world,color,valley,waterways}){
  const {points,length}=transect(scene,limit,sample);
  const values=points.map(point=>point.height).filter(Number.isFinite);
  ctx.fillStyle=palette.sky;ctx.fillRect(0,0,w,h);
  if(!values.length || length<=0){ctx.fillStyle=palette.ink;ctx.fillText(text('لا توجد ارتفاعات صالحة على أ–ب','No elevations on A–B'),15,35);return;}
  const min=Math.floor(Math.min(...values,...(synthetic?[0]:[]))/100)*100;
  const max=Math.max(min+100,Math.ceil(Math.max(...values,...(synthetic?[0]:[]))/100)*100);
  const margin=Math.min(w*.15,58),span=Math.max(1,h-72);
  const factor=scene.representation.vertical_exaggeration??1;
  // Fit the horizontal axis to the available canvas. Relative vertical scaling is explicit.
  const plotWidth=w-margin-17;
  const zScale=Math.min(span/(max-min),plotWidth/length*factor);
  const actualRatio=zScale/(plotWidth/length);
  const plottedHeight=(max-min)*zScale;
  const bottom=Math.min(h-33,Math.max(47,Math.round((h+plottedHeight)/2)-10)),top=bottom-plottedHeight;
  const xy=(distance,z)=>({x:margin+distance/length*plotWidth,y:bottom-(z-min)*zScale});
  if(synthetic){ctx.fillStyle=palette.water;ctx.fillRect(margin,xy(0,0).y,plotWidth,bottom-xy(0,0).y);}
  let segment=[];
  const flush=()=>{
    if(segment.length<2){segment=[];return;}
    polygon(ctx,[...segment,{x:segment.at(-1).x,y:bottom},{x:segment[0].x,y:bottom}],palette.colors[2]);
    ctx.beginPath();segment.forEach((point,i)=>i?ctx.lineTo(point.x,point.y):ctx.moveTo(point.x,point.y));
    ctx.strokeStyle=palette.ink;ctx.lineWidth=2;ctx.stroke();segment=[];
  };
  points.forEach(point=>{if(point.height===null)flush();else segment.push(xy(point.distance,point.height));});flush();
  if(valley&&waterways.length){
    let previous=null;
    const river=waterways[0];
    ctx.fillStyle=palette.water;
    for(const point of points){
      const n=river.findIndex(r=>r.north<=point.north);
      if(n<1){previous=null;continue;}
      const a=river[n-1],b=river[n],channel=a.east+(b.east-a.east)*(a.north-point.north)/(a.north-b.north);
      const offset=point.east-channel;
      if(previous&&previous.offset*offset<=0){
        const fraction=Math.abs(previous.offset)/(Math.abs(previous.offset)+Math.abs(offset)||1);
        const p=xy(previous.point.distance+(point.distance-previous.point.distance)*fraction,point.height);
        ctx.fillRect(p.x-4,p.y-2,8,4);
      }
      previous={point,offset};
    }
  }
  if(world){
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i];
      const p=xy(a.distance,a.height),q=xy(b.distance,b.height);
      const shade=color((a.height+b.height)/2,.04,(a.east+b.east)/2,(a.north+b.north)/2);
      polygon(ctx,[p,q,{x:q.x,y:Math.min(bottom,q.y+13)},{x:p.x,y:Math.min(bottom,p.y+13)}],shade);
    }
    ctx.setLineDash([4,4]);ctx.strokeStyle=palette.deep;ctx.lineWidth=.75;
    ctx.beginPath();ctx.moveTo(margin,xy(0,0).y);ctx.lineTo(w-17,xy(0,0).y);ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.strokeStyle=palette.ink;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(margin,top);ctx.lineTo(margin,bottom);ctx.lineTo(w-17,bottom);ctx.stroke();
  ctx.fillStyle=palette.ink;ctx.font='12px system-ui';ctx.textAlign='left';ctx.direction='ltr';
  const tickStep=Math.max(100,Math.ceil((Math.max((max-min)/4,20/zScale))/100)*100);
  for(let z=Math.ceil(min/tickStep)*tickStep;z<=max;z+=tickStep){const y=xy(0,z).y;ctx.fillText(`${z} m`,3,y+4);}
  ctx.fillText('A',margin,bottom+17);ctx.fillText('B',w-27,bottom+17);
  ctx.textAlign='center';ctx.fillText(`${(length/1000).toFixed(2)} km · ${text('المبالغة الفعلية','Scale ratio')} ×${actualRatio.toFixed(2)}`,w/2,h-10);
}

export function drawTerrainBlock(ctx,w,h,{scene,limit,sample,palette,text,synthetic,color,waterways,world,details,valley,thumbnail},cutaway,exploded=false){
  const count=valley?(thumbnail?58:122):thumbnail?32:world?palette.technique==='facets'?43:95:35;
  const angle=radians(cutaway?(scene.representation.transect_bearing_deg??0)-90:valley?0:28);
  const dx=Math.cos(angle),dy=Math.sin(angle);
  const width=cutaway?limit*(valley ? .96 : .86):limit*.97/(Math.abs(dx)+Math.abs(dy));
  const center=cutaway?scene.target:{east_m:0,north_m:0};
  const farStart=cutaway?0:-width;
  const rows=[];
  for(let row=0;row<=count;row++){
    const v=width-(width-farStart)*row/count,line=[];
    for(let col=0;col<=count;col++){
      const u=width*(col/count*2-1),east=center.east_m+u*dx-v*dy,north=center.north_m+u*dy+v*dx;
      line.push({u,v,east,north,z:Math.abs(east)<=limit&&Math.abs(north)<=limit?sample(east,north):null});
    }
    rows.push(line);
  }
  const values=rows.flat().map(p=>p.z).filter(Number.isFinite);
  ctx.fillStyle=palette.sky;ctx.fillRect(0,0,w,exploded?h/.62:h);
  if(!values.length) return;
  const base=Math.min(...values)-(scene.representation.cut_depth_m??450);
  const exaggeration=scene.representation.vertical_exaggeration??1;
  const xy=(p,z)=>({x:p.u+p.v*.52,y:p.u*.17-p.v*.34-z*exaggeration});
  const bottomCorners=[rows[0][0],rows[0][count],rows[count][0],rows[count][count]].map(p=>xy(p,base));
  const surface=rows.flat().filter(p=>p.z!==null).map(p=>xy(p,p.z));
  const coords=[...surface,...bottomCorners];
  const xExtent=coords.reduce(([lo,hi],p)=>[Math.min(lo,p.x),Math.max(hi,p.x)],[Infinity,-Infinity]);
  const yExtent=coords.reduce(([lo,hi],p)=>[Math.min(lo,p.y),Math.max(hi,p.y)],[Infinity,-Infinity]);
  const scale=Math.min(w*.92/(xExtent[1]-xExtent[0]),h*.80/(yExtent[1]-yExtent[0]));
  const projectPoint=(p,z)=>{
    const projected=xy(p,z);
    return {x:w/2+(projected.x-(xExtent[0]+xExtent[1])/2)*scale,y:h*.45+(projected.y-(yExtent[0]+yExtent[1])/2)*scale};
  };
  const visibleSide=(a,b,right=false)=>{
    if(a.z===null||b.z===null)return;
    const fill=valley?mixColor(palette.colors[3],palette.ink,right ? .23 : .08):palette.colors[3];
    polygon(ctx,[projectPoint(a,a.z),projectPoint(b,b.z),projectPoint(b,base),projectPoint(a,base)],fill);
    if(valley){ctx.strokeStyle=fill;ctx.lineWidth=.65;ctx.stroke();}
    if(synthetic && Math.min(a.z,b.z)<0){
      ctx.beginPath();const start=projectPoint(a,Math.min(0,a.z)),end=projectPoint(b,Math.min(0,b.z));
      ctx.moveTo(start.x,start.y);ctx.lineTo(end.x,end.y);ctx.strokeStyle=palette.deep;ctx.lineWidth=1;ctx.stroke();
    }
  };
  for(let row=0;row<count;row++) for(let col=count-1;col>=0;col--){
    const cell=[rows[row][col],rows[row][col+1],rows[row+1][col+1],rows[row+1][col]];
    if(cell.some(p=>p.z===null))continue;
    const average=cell.reduce((sum,p)=>sum+p.z,0)/4;
    const shade=Math.max(-.19,Math.min(.19,(cell[3].z-cell[1].z)/900));
    const fill=color(average,shade,cell[0].east,cell[0].north);
    polygon(ctx,cell.map(p=>projectPoint(p,p.z)),fill);
    if(world||valley){ctx.strokeStyle=fill;ctx.lineWidth=.5;ctx.stroke();}
  }
  if(!exploded){
    for(let col=0;col<count;col++)visibleSide(rows[count][col],rows[count][col+1]);
    for(let row=0;row<count;row++)visibleSide(rows[row][count],rows[row+1][count],true);
  }
  for(const route of waterways){
    ctx.beginPath();let connected=false;
    route.forEach(point=>{
      const e=point.east-center.east_m,n=point.north-center.north_m;
      const u=e*dx+n*dy,v=n*dx-e*dy;
      if(Math.abs(u)>width||v<farStart||v>width){connected=false;return;}
      const p=projectPoint({u,v},point.height+9);
      connected?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);connected=true;
    });
    ctx.lineWidth=valley?Math.max(2,240*scale):1.8;ctx.strokeStyle=valley?palette.water:palette.deep;ctx.lineJoin='round';ctx.stroke();
  }
  if(valley&&scene.layers.forest) drawValleyFeatures(ctx,point=>{
    const e=point.east-center.east_m,n=point.north-center.north_m,u=e*dx+n*dy,v=n*dx-e*dy;
    return Math.abs(u)<=width&&v>=farStart&&v<=width?projectPoint({u,v},point.height):null;
  },palette,()=>scale);
  if(world){
    const onBlock=point=>{
      const e=point.east-center.east_m,n=point.north-center.north_m,u=e*dx+n*dy,v=n*dx-e*dy;
      return Math.abs(u)<=width&&v>=farStart&&v<=width?projectPoint({u,v},point.height):null;
    };
    ctx.save();
    for(const accent of details.paths){
      if(accent.layer!=='landforms'||!scene.layers.landforms)continue;
      islandStroke(ctx,accent.color,palette,.73);ctx.lineWidth=Math.max(.55,accent.width*scale);
      let drawing=false;ctx.beginPath();
      for(const point of accent.points){
        const p=onBlock(point);
        if(p){drawing?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);drawing=true;}
        else drawing=false;
      }
      ctx.stroke();
    }
    ctx.globalAlpha=1;
    for(const item of details.objects){
      if(!['forest','landforms'].includes(item.layer)||!scene.layers[item.layer])continue;
      const p=onBlock(item);
      if(p)drawIslandObject(ctx,item,p.x,p.y,item.size*scale,palette);
    }
    ctx.restore();
  }
  ctx.textAlign='center';ctx.font='12px system-ui';ctx.fillStyle=palette.ink;
  ctx.fillText(exploded?text('سطح التضاريس','Terrain surface'):cutaway?text('وجه قطع مفاهيمي · لا يدل على طبقات صخرية','Conceptual cut face · no inferred rock layers'):text('سطح التضاريس وحواف الكتلة','Terrain surface and exposed block edges'),w/2,h-15);
}

const islandProcesses={
  volcano:{ids:['volcano','hot-springs','black-beach'],labels:[['فتحة بركانية','Volcanic vent'],['تراكم اللابة','Lava accumulation'],['فوهة ومخروط','Crater and cone']]},
  ice:{ids:['mountain-peak','glacier','alpine-lake'],labels:[['تراكم الثلج','Snow accumulates'],['تقدّم الجليد','Ice advances'],['تراجع وبحيرة جليدية','Retreat and glacial lake']]},
  karst:{ids:['karst'],labels:[['تسرّب في الشقوق','Water enters joints'],['اتساع الشقوق بالإذابة','Dissolution widens joints'],['حفرة إذابة وتجويف','Sinkhole and cavity']]},
  dune:{ids:['dunes','dust-devil'],labels:[['نقل الرمل بالرياح','Wind transports sand'],['نشأة كثيب','Dune forms'],['تحرّك الكثيب','Dune migrates']]},
  coast:{ids:['rocky-coast'],labels:[['نحت قاعدة الجرف','Waves erode the cliff'],['تكوّن قوس بحري','Sea arch develops'],['عمود صخري منعزل','Isolated sea stack']]},
  delta:{ids:['river-mouth','coastal-plain','submarine-fan'],labels:[['نقل الرواسب','Sediment in transport'],['ترسيب عند المصب','Deposition near the mouth'],['نمو الدلتا وتفرّعها','Delta growth and branching']]}
};
export const processFor=target=>Object.keys(islandProcesses).find(key=>islandProcesses[key].ids.includes(target));
export function drawProcessSequence(ctx,w,h,{palette,text,world,scene}){
  ctx.fillStyle=palette.sky;ctx.fillRect(0,0,w,h);
  const narrow=w<430,columns=narrow?1:3,rows=narrow?3:1;
  const gap=9, panelW=(w-gap*(columns+1))/columns,panelH=(h-gap*(rows+1))/rows;
  const process=world?processFor(scene.target.id):null;
  const titles=process?islandProcesses[process].labels.map(l=>text(...l)):[text('١. تعرّج النهر','1. Meander'),text('٢. اختصار عند العنق','2. Neck shortcut'),text('٣. مجرى مهجور','3. Abandoned bend')];
  for(let stage=0;stage<3;stage++){
    const x=gap+(stage%columns)*(panelW+gap),y=gap+Math.floor(stage/columns)*(panelH+gap);
    ctx.fillStyle=palette.colors[1];ctx.fillRect(x,y,panelW,panelH);
    ctx.save();ctx.translate(x,y);ctx.scale(panelW/220,(panelH-22)/210);
    if(process)drawIslandProcess(ctx,process,stage,palette);
    else{
    ctx.beginPath();ctx.moveTo(66,0);ctx.quadraticCurveTo(68,51,100,78);
    if(stage===2)ctx.quadraticCurveTo(106,103,112,124);
    else {ctx.quadraticCurveTo(188,37,194,96);ctx.quadraticCurveTo(204,160,112,124);}
    ctx.quadraticCurveTo(79,172,76,210);ctx.lineWidth=11;ctx.strokeStyle=palette.deep;ctx.stroke();
    if(stage===1){ctx.beginPath();ctx.moveTo(100,78);ctx.quadraticCurveTo(106,103,112,124);ctx.lineWidth=5;ctx.stroke();}
    if(stage===2){ctx.beginPath();ctx.moveTo(123,70);ctx.quadraticCurveTo(185,45,192,100);ctx.quadraticCurveTo(198,158,137,136);ctx.strokeStyle=palette.water;ctx.lineWidth=9;ctx.stroke();}
    }
    ctx.restore();ctx.fillStyle=palette.ink;ctx.textAlign='center';ctx.font='12px system-ui';ctx.fillText(titles[stage],x+panelW/2,y+panelH-7);
  }
}

function drawIslandProcess(ctx,process,stage,palette){
  const ground=palette.colors[2], sand=palette.colors[0], sky=palette.sky, water=palette.water;
  const face=(points,color)=>polygon(ctx,points.map(([x,y])=>({x,y})),color);
  const stroke=(points,color,width)=>{
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  };
  ctx.fillStyle=sky;ctx.fillRect(0,0,220,210);
  if(process==='volcano'){
    const tip=158-stage*40;
    face([[0,179],[46,166],[94,tip],[103,tip+11],[114,tip+11],[123,tip],[183,166],[220,177],[220,210],[0,210]],ground);
    stroke([[111,203],[111,tip+20],[96,tip+8],[64,151+stage*6]],mixColor(sand,'#d86a42',.76),5);
    if(stage===1)stroke([[115,tip+6],[126,tip-31],[106,tip-42]],mixColor(sky,'#79636e',.66),8);
  }else if(process==='ice'){
    face([[0,161],[42,135],[81,46],[112,89],[143,66],[209,160],[220,177],[220,210],[0,210]],ground);
    face([[43,130],[81,46],[113,91],[143,66],[160,94],[131,127+stage*12],[105-stage*10,137+stage*9],[83,102]],mixColor(sky,'#e9f8fa',.77));
    if(stage>0)stroke([[120,122],[137,141],[159,146]],mixColor(sky,water,.56),7);
    if(stage===2)face([[118,150],[171,144],[188,156],[160,170],[114,168]],water);
  }else if(process==='karst'){
    const notch=stage*22;
    face([[0,92],[71,87],[88,87],[108,94+notch],[127,89],[164,90],[220,95],[220,210],[0,210]],ground);
    stroke([[105,94+notch],[104,129],[121,176]],water,3+stage*6);
    stroke([[49,110],[62,145],[62,165]],sand,2+stage);
    if(stage===2)face([[84,165],[108,147],[139,159],[155,182],[110,192],[78,184]],palette.ink);
  }else if(process==='dune'){
    const shift=stage*26;
    face([[0,170],[25,167],[55+shift,stage?143:166],[89+shift,stage?110:158],[112+shift,153],[161+shift*.56,173],[220,177],[220,210],[0,210]],sand);
    stroke([[27,87],[151+shift*.5,87],[140+shift*.5,78]],palette.ink,3);
    stroke([[151+shift*.5,87],[140+shift*.5,95]],palette.ink,3);
  }else if(process==='coast'){
    ctx.fillStyle=water;ctx.fillRect(0,130,220,80);
    face([[0,56],[107-stage*13,64],[112-stage*13,105],[96-stage*13,125],[106-stage*11,171],[0,186]],ground);
    if(stage>0)face([[89,133],[107,112],[129,104],[141,122],[135,170],[121,168],[122,132],[105,127]],ground);
    if(stage===2){ctx.fillStyle=water;ctx.fillRect(77,94,35,80);face([[142,164],[151,104],[169,99],[176,165]],ground);}
    stroke([[127,179],[154,174],[190,177]],sky,3);
  }else{
    ctx.fillStyle=water;ctx.fillRect(0,93,220,117);
    const spread=26+stage*19;
    face([[0,0],[220,0],[220,87],[112+spread,95+stage*16],[110,115+stage*22],[110-spread,95+stage*16],[0,87]],sand);
    stroke([[98,4],[126,39],[103,71],[110,115+stage*22]],water,9);
    if(stage>0){stroke([[105,79],[135,96],[143+stage*8,116+stage*13]],water,5);stroke([[104,85],[82,106],[67-stage*6,122+stage*10]],water,4);}
  }
}
