// A deliberately compressed fictional landscape in local metres. Sea level is z=0.
const mound=(e,n,x,y,a,b,h)=>h*Math.exp(-1.6*(((e-x)/a)**2+((n-y)/b)**2));
const smooth=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
const cap=(v,max=1)=>Math.max(0,Math.min(max,v));
const peaks=[
  [-2670,3090,1720,1900,2240],[-1300,3760,980,1120,1540],[-3520,2090,1220,1310,1250],
  [-1150,1430,1230,1350,1080],[-3500,-100,1250,1550,790],[1200,680,1500,1700,620],
];
const limestone=[[3040,-880,430,460,450],[3650,-1640,470,610,535],[2790,-1970,430,430,395],
  [4210,-590,480,490,340],[3350,-2510,530,470,285],[4000,-2070,320,390,335]];
export const worldRiver=n=>320+270*Math.sin(n/880)+175*Math.sin(n/415);
const alpineBrook=n=>-2470+(3070-n)*.84+120*Math.sin(n/250);
const forestBrook=n=>-2730+(-205-n)*1.95+140*Math.sin(n/290);
const eastBrook=n=>1930+(n-120)*1.05+135*Math.sin(n/390);
const riverPaths=[
  {from:3600,to:-5420,e:worldRiver},
  {from:3070,to:550,e:alpineBrook},
  {from:1540,to:120,e:n=>worldRiver(120)+(eastBrook(n)-eastBrook(120))*1.45},
  {from:-205,to:-1410,e:n=>worldRiver(-1410)+(forestBrook(n)-forestBrook(-1410))},
  {from:-3570,to:-5460,e:n=>worldRiver(n)+(Math.min(1850,-3570-n))*.63},
  {from:-3870,to:-5420,e:n=>worldRiver(n)-(Math.min(1500,-3870-n))*.54},
];

export function worldCoast(angle){
  return 5230+490*Math.sin(3*angle+.43)+295*Math.cos(5*angle-.68)+150*Math.sin(8*angle+.32)+72*Math.sin(17*angle);
}
export const coastOffset=(e,n)=>worldCoast(Math.atan2(n,e))-Math.hypot(e,n);
const iceAxis=n=>-2660+(3150-n)*.56+115*Math.sin(n/290);
const volcanoRadius=(e,n)=>Math.hypot(e-2470,(n-2500)*1.06);
const karstBasin=(e,n)=>mound(e,n,3300,-1390,355,305,1);
const plateauDistance=(e,n)=>Math.hypot((e-1760)/890,(n+2010)/740);
const marshDistance=(e,n)=>Math.hypot((e-1840)/860,(n+3960)/620);
export function islandTerrain(e,n,coastal=false){
  const inland=coastOffset(e,n);
  if(inland<0){
    const offshore=-inland;
    const shelfWidth=1170+350*Math.cos(Math.atan2(n,e)*2+.7);
    const slope=.59*cap(offshore-shelfWidth,1630);
    const basin=.19*Math.max(0,offshore-shelfWidth-1630);
    const canyon=mound(e,n,630+510*Math.sin((n+6380)/790),-6900,425,1880,790)*smooth(190,1450,offshore);
    const fan=mound(e,n,1180,-8020,1250,530,188);
    const seamount=mound(e,n,-2950,-7010,900,730,585);
    const ridge=mound(e,n,4430,-5860,1660,620,535);
    const stacks=mound(e,n,-5130,940,140,170,156)+mound(e,n,-5140,1330,165,155,139)+mound(e,n,-5320,1080,135,110,123);
    const bottom=.051*offshore+slope+basin+canyon;
    const reef=mound(e,n,4660,-3820,1050,620,1)*smooth(90,310,offshore);
    const reefRim=reef*(.32+.53*(.5+.5*Math.cos(e/190+n/260)));
    return -bottom*(1-reefRim)+Math.min(bottom*.91,fan+seamount+ridge)+stacks;
  }
  const foothill=26+154*smooth(0,2880,inland);
  const ranges=peaks.reduce((sum,[x,y,a,b,h])=>sum+mound(e,n,x,y,a,b,h),0);
  const r=volcanoRadius(e,n);
  const cone=1880*Math.exp(-((r/1450)**1.6))*(1+.064*Math.sin(Math.atan2(n-2500,e-2470)*9));
  const crater=820*Math.exp(-((r/257)**4));
  const rim=185*Math.exp(-(((r-305)/112)**2));
  const karst=limestone.reduce((sum,[x,y,a,b,h])=>sum+mound(e,n,x,y,a,b,h),0)-86*karstBasin(e,n);
  const desert=mound(e,n,-2370,-3410,1730,1090,1);
  const dunes=desert*88*(.52+.48*Math.sin((e+n*.52)/158+.6*Math.sin(n/435)))**2;
  const folds=(31*Math.sin(e/176+n/391)+35*Math.cos(n/235-e/370)+13*Math.sin(n/82-e/132)+
    19*Math.cos(e/228+n/114))*smooth(350,1520,ranges+cone);
  // The shore ramp varies with exposure.
  const shoreRamp=e<-2550&&n>160?smooth(0,360,inland)*.42+smooth(0,1640,inland)*.58:smooth(0,930,inland);
  let h=Math.max(.3,(foothill+ranges+cone-crater+rim+karst+dunes+folds)*shoreRamp);
  if(coastal){
    h+=(525-h)*.92*(1-smooth(.60,1.12,plateauDistance(e,n)));
    h+=(15-h)*.83*(1-smooth(.52,1.10,marshDistance(e,n)));
  }
  for(const route of riverPaths){
    if(n<route.to||n>route.from)continue;
    const main=route===riverPaths[0],delta=route.from<-3000;
    const width=main?410:delta?128:185;
    const bed=main?3+Math.max(0,n+5250)*.032:delta?2+Math.max(0,n+5260)*.010:25+Math.max(0,n+1700)*.066;
    const cut=Math.exp(-(((e-route.e(n))/width)**2))*smooth(route.from+125,route.from-650,n);
    h-=Math.max(0,h-bed)*cut;
  }
  const lake=Math.hypot((e+1755)/270,(n-1330)/190);
  if(lake<1.45)h=1240+(h-1240)*smooth(.7,1.45,lake);
  return Math.max(.3,h);
}

export function worldCover(e,n,h){
  if(h<34||h>1510)return 0;
  const humid=mound(e,n,-2330,-680,1840,1720,1)+mound(e,n,1610,-820,1160,2130,.9)+mound(e,n,-130,2050,720,890,.75);
  const margin=smooth(28,115,h)*(1-smooth(1070,1510,h));
  return cap(humid*margin);
}

export function worldMaterial(e,n,h,coastal=false){
  if(h<0){
    if(h>-84&&e>3150&&n<-2880)return 'reef';
    return h>-115?'shallows':null;
  }
  const inland=coastOffset(e,n);
  const r=volcanoRadius(e,n);
  if(inland<140&&n<-3000&&e<-870)return 'beach';
  if(h>1550&&e<400&&n>1920)return h>1900?'snow':'ice';
  if(e<0&&n>1100&&n<3550&&h>475&&Math.abs(e-iceAxis(n))<255+160*smooth(1190,2700,n))return 'ice';
  if(r<375&&h>790)return 'crater';
  if(r<1420&&h>310)return 'basalt';
  if(coastal&&plateauDistance(e,n)<.85)return 'plateau';
  if(coastal&&marshDistance(e,n)<.84)return 'marsh';
  if(n<-2240&&e<-1100&&e>-4250&&n>-4830)return 'dune';
  if(e>2440&&e<4660&&n>-2860&&n<-490)return 'limestone';
  if(n<-3400&&Math.abs(e-worldRiver(n))<1320)return 'delta';
  if(inland<335||inland<0){
    if(e<-2880&&n>110)return 'cliff';
    if(e>1200&&n>1900)return 'black-sand';
    return 'beach';
  }
  return null;
}

export function worldChannels(coastal=false){
  return riverPaths.map(route=>Array.from({length:111},(_,i)=>{
    const north=route.from+(route.to-route.from)*i/110,east=route.e(north);
    return {east,north,height:islandTerrain(east,north,coastal)};
  }).filter(point=>point.height>=0));
}

const site=(id,en,ar,east_m,north_m,group,options={})=>({id,en,ar,east_m,north_m,group,...options});
export const WORLD_GROUPS={
  interior:['الجبال والأودية والغابات','Mountains, valleys and forests'],
  volcano:['البركان والكارست','Volcanic and karst landscapes'],
  coast:['السهول والسواحل','Plains and coasts'],
  marine:['قاع البحر','Seafloor'],
  weather:['الطقس والبحر السطحي','Weather and surface ocean']
};
export const WORLD_TARGETS=[
  site('river-valley','River valley','الوادي النهري',500,-300,'interior'),
  site('mountain-peak','Glaciated summit','قمة جبلية جليدية',-2630,3060,'interior',{focus:4100}),
  site('glacier','Glacier tongue and crevasses','لسان جليدي وشقوق',-2180,2260,'interior',{focus:2950}),
  site('alpine-lake','Glacial lake and moraine','بحيرة جليدية وحطام جليدي',-1780,1340,'interior',{focus:2250}),
  site('forest','Broadleaf forest and ravine','غابة عريضة الأوراق ووادٍ ضيق',-2440,-580,'interior',{focus:2590}),
  site('conifers','Highland conifer forest','غابة مخروطيات جبلية',-840,2180,'interior',{focus:3400}),
  site('volcano','Volcanic crater','فوهة البركان',2470,2500,'volcano',{focus:4400}),
  site('hot-springs','Hot springs and terraces','ينابيع حارة ومصاطب',3300,1210,'volcano',{focus:2130}),
  site('karst','Limestone towers and sinkhole','أبراج كارستية وحفرة إذابة',3300,-1390,'volcano',{focus:2880}),
  site('coastal-plain','Coastal plain and floodplain','سهل ساحلي وسهل فيضي',1390,-3120,'coast',{focus:3450}),
  site('wetland','Coastal wetland and palm groves','أرض رطبة ساحلية ونخيل',1660,-3900,'coast',{focus:2230}),
  site('dunes','Coastal dune field','حقل كثبان ساحلية',-2500,-3530,'coast',{focus:3010}),
  site('river-mouth','Delta and distributaries','دلتا وفروع المصب',480,-4770,'coast',{focus:3860}),
  site('rocky-coast','Sea cliffs and stacks','جروف ساحلية وأعمدة صخرية',-4820,1080,'coast',{focus:2480}),
  site('sandy-beach','Sandy beach and surf','شاطئ رملي وخط الأمواج',-1990,-4790,'coast',{focus:2450}),
  site('black-beach','Black volcanic beach','شاطئ بركاني أسود',4400,2760,'coast',{focus:3350}),
  site('shelf','Continental shelf','الرف القاري',2210,-5680,'marine',{marine:true,focus:5200}),
  site('submarine-canyon','Submarine canyon','وادٍ غاطس في قاع البحر',770,-7110,'marine',{marine:true,focus:4700}),
  site('shelf-break','Shelf break and continental slope','حافة الرف والمنحدر القاري',-1730,-6540,'marine',{marine:true,focus:4800}),
  site('seamount','Seamount','جبل بحري',-2950,-7010,'marine',{marine:true,focus:4100}),
  site('submerged-ridge','Submerged ridge','حيد غاطس',4430,-5860,'marine',{marine:true,focus:4600}),
  site('submarine-fan','Submarine depositional fan','مروحة ترسيب بحرية',1180,-8020,'marine',{marine:true,focus:4100}),
  site('reef','Shallow reef and lagoon','شعاب ضحلة وبحيرة شاطئية',4830,-3370,'weather',{height:0,focus:3760}),
  site('cyclone','Offshore cyclone','إعصار بحري دوّار',-6590,2460,'weather',{height:1120,focus:5350}),
  site('dust-devil','Dust devil above the dunes','زوبعة غبار فوق الكثبان',-2750,-3040,'weather',{lift:280,focus:2900}),
  site('ocean-surf','Open-water swell','أمواج البحر المفتوح',2190,-6350,'weather',{height:0,focus:3600})
];

export function worldAimHeight(scene,e,n,sample){
  const landmark=WORLD_TARGETS.find(site=>site.id===scene.target.id&&Math.hypot(site.east_m-e,site.north_m-n)<.1);
  return landmark?.height??(worldCameraGround(scene,e,n,sample)+(landmark?.lift??0));
}

export function worldCameraGround(scene,e,n,sample){
  const ground=sample(e,n);
  return scene.layers.bathymetry?ground:Math.max(0,ground);
}
