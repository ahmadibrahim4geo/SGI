import {ISLAND_REVISION, LIMIT} from './camera-model.mjs';
import {islandTerrain, worldChannels, WORLD_TARGETS} from './island-world.mjs';

const ridge = (x, y, cx, cy, sx, sy, height) => height * Math.exp(-(((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2) * 1.7);
export const riverEast = north => 420 + 300 * Math.sin(north / 780) + 120 * Math.sin(north / 260);
function legacyHeight(east, north) {
  const angle = Math.atan2(north, east);
  const radius = Math.hypot(east, north);
  const shore = 4700 + 450 * Math.sin(3 * angle + .5) + 280 * Math.cos(5 * angle - .8) + 180 * Math.sin(9 * angle);
  if (radius >= shore) return -30 - Math.min(170, (radius - shore) * .035);
  const taper = Math.min(1, (shore - radius) / 850);
  let h = 30 + 300 * Math.max(0, 1 - radius / shore);
  h += ridge(east, north, -1600, 1700, 1700, 2100, 1050);
  h += ridge(east, north, 900, 2400, 1300, 1600, 920);
  h += ridge(east, north, -2100, -900, 1700, 1200, 530);
  h += 90 * Math.sin(east / 460 + north / 710) * Math.sin(north / 500);
  const valley = Math.exp(-(((east - riverEast(north)) / 390) ** 2));
  h -= valley * Math.min(360, h * .74);
  return Math.max(2, h * taper);
}

const coastRadius=angle=>4850+600*Math.sin(3*angle+.7)+330*Math.cos(5*angle-.8)+190*Math.sin(9*angle);
const tributaries=[{from:2730,to:1060,east:north=>riverEast(north)-(north-1060)*1.05},
  {from:1930,to:360,east:north=>riverEast(north)+(north-360)*1.20}];
export function heightAt(east,north,revision=ISLAND_REVISION){
  if(revision>=4)return islandTerrain(east,north,revision>=5);
  if(revision===1) return legacyHeight(east,north);
  const distance=Math.hypot(east,north),shore=coastRadius(Math.atan2(north,east)),inland=shore-distance;
  if(inland<0){
    const offshore=-inland;
    const canyonCenter=680+350*Math.sin((north+6160)/720);
    const canyon=ridge(east,north,revision===2?680:canyonCenter,-6160,revision===2?520:410,1850,revision===2?310:545)*Math.min(1,offshore/750);
    if(revision===2)return -(offshore*.07+Math.max(0,offshore-850)*.17+canyon);
    const shelf=.045*offshore,breakSlope=.34*Math.max(0,Math.min(1450,offshore-930));
    const deepBasin=.15*Math.max(0,offshore-2380);
    const seamount=ridge(east,north,-2200,-6500,1050,910,440)*Math.min(1,offshore/1100);
    const submergedRidge=ridge(east,north,3980,-5550,1580,660,300)*Math.min(1,offshore/1300);
    const sedimentFan=ridge(east,north,1140,-7590,1150,650,95)*Math.min(1,offshore/1900);
    const bottom=shelf+breakSlope+deepBasin+canyon;
    return -Math.max(.5,bottom-Math.min(bottom*.78,seamount+submergedRidge+sedimentFan));
  }
  const foothills=65+150*Math.min(1,inland/3000);
  const mountains=ridge(east,north,-1600,1900,1900,1950,1100)+ridge(east,north,1250,2500,1450,1620,900)+ridge(east,north,-2650,-800,1400,1150,430);
  const texture=29*Math.sin(east/430+north/340)*Math.cos(north/565);
  const land=Math.max(2,(foothills+mountains+texture)*Math.min(1,inland/950));
  const channel=Math.exp(-(((east-riverEast(north))/530)**2));
  const valleyFloor=2+Math.max(0,north+4450)*.032;
  let surface=land*(1-channel)+Math.min(land,valleyFloor)*channel;
  for(const route of tributaries){
    if(north<route.to||north>route.from)continue;
    const lateral=Math.exp(-(((east-route.east(north))/220)**2));
    const strength=Math.min(1,(route.from-north)/580)*lateral;
    const floor=valleyFloor+(north-route.to)*.15;
    surface-=Math.max(0,surface-floor)*strength;
  }
  return surface;
}

export function forestCover(east,north,elevation){
  if(elevation<45 || elevation>800) return 0;
  return Math.min(1,ridge(east,north,-2050,-850,1560,1850,.95)+ridge(east,north,2180,-1200,1190,1870,.8)+ridge(east,north,680,2730,1350,1000,.48));
}

export function islandWaterways(revision=ISLAND_REVISION){
  if(revision>=4)return worldChannels(revision>=5);
  const channel=(start,end,eastAt)=>Array.from({length:94},(_,index)=>{
    const north=start+(end-start)*index/93,east=eastAt(north);
    return {east,north,height:heightAt(east,north,revision)};
  }).filter(point=>point.height>=0);
  const main=channel(4300,-5300,riverEast);
  if(revision===1) return [main];
  return [main,...tributaries.map(route=>channel(route.from,route.to,route.east))];
}

const LEGACY_TARGETS = [
  {id:'river-valley', en:'River valley', ar:'الوادي النهري', east_m:500, north_m:-300},
  {id:'mountain-peak', en:'Mountain peak', ar:'القمة الجبلية', east_m:-1500, north_m:1700},
  {id:'coastal-plain', en:'Coastal plain', ar:'السهل الساحلي', east_m:2000, north_m:-2600},
  {id:'rocky-coast', en:'Rocky coast', ar:'الساحل الصخري', east_m:-3300, north_m:2500},
  {id:'river-mouth', en:'River mouth', ar:'مصب النهر', east_m:riverEast(-4640), north_m:-4640},
  {id:'forest', en:'Forest on the valley slopes', ar:'غابة على منحدرات الوادي', east_m:-1970, north_m:-1020},
  {id:'shelf', en:'Continental shelf', ar:'الرف القاري تحت البحر', east_m:2900, north_m:-5600},
  {id:'submarine-canyon', en:'Submarine canyon', ar:'وادٍ غاطس في قاع البحر', east_m:680, north_m:-6300, marine:true},
  {id:'shelf-break', en:'Shelf break and slope', ar:'حافة الرف والمنحدر القاري', east_m:2270, north_m:-6540, marine:true},
  {id:'seamount', en:'Seamount', ar:'جبل بحري', east_m:-2200, north_m:-6500, marine:true},
  {id:'submerged-ridge', en:'Submerged ridge', ar:'حيد غاطس', east_m:3980, north_m:-5550, marine:true},
  {id:'submarine-fan', en:'Submarine depositional fan', ar:'مروحة ترسيب بحرية', east_m:1140, north_m:-7590, marine:true}
];
export const targetsFor=revision=>revision>=4?WORLD_TARGETS:LEGACY_TARGETS.slice(0,revision===1?5:revision===2?8:LEGACY_TARGETS.length);
export function makeGrid(steps = 48,revision=ISLAND_REVISION) {
  return sampleGrid(steps,LIMIT,(east,north)=>heightAt(east,north,revision));
}

export function sampleGrid(steps,limit,sample){
  const vertices = [];
  for (let y=0;y<=steps;y++) for (let x=0;x<=steps;x++) {
    const east = -limit + x * 2 * limit / steps, north = limit - y * 2 * limit / steps;
    vertices.push({east,north,height:sample(east,north)});
  }
  return {steps,vertices};
}

export function terrainContours(surface,levels){
  const {steps,vertices}=surface;
  return levels.map(level=>{
    const segments=[];
    for(let row=0;row<steps;row++)for(let col=0;col<steps;col++){
      const i=row*(steps+1)+col,cell=[vertices[i],vertices[i+1],vertices[i+steps+2],vertices[i+steps+1]];
      if(cell.some(point=>point.height===null))continue;
      const intersections=[];
      for(let k=0;k<4;k++){
        const a=cell[k],b=cell[(k+1)%4];
        if((a.height>=level)===(b.height>=level))continue;
        const f=(level-a.height)/(b.height-a.height);
        intersections.push({east:a.east+f*(b.east-a.east),north:a.north+f*(b.north-a.north),height:level});
      }
      if(intersections.length===2)segments.push(intersections);
      if(intersections.length===4){
        const centerHigh=cell.reduce((sum,p)=>sum+p.height,0)/4>=level;
        const firstHigh=cell[0].height>=level;
        const pairs=centerHigh===firstHigh?[[0,1],[2,3]]:[[0,3],[1,2]];
        for(const [a,b] of pairs) segments.push([intersections[a],intersections[b]]);
      }
    }
    return {level,segments};
  });
}

export function metricGrid(terrain){
  const steps=terrain.size-1;
  const vertices=terrain.elevations_m.map((height,index)=>({
    east:(index%terrain.size/steps-.5)*terrain.span_m,
    north:(.5-Math.floor(index/terrain.size)/steps)*terrain.span_m,
    height
  }));
  return {steps,vertices};
}

export function metricHeight(terrain,east,north){
  const x=(east/terrain.span_m+.5)*(terrain.size-1);
  const y=(.5-north/terrain.span_m)*(terrain.size-1);
  if(x<0 || y<0 || x>terrain.size-1 || y>terrain.size-1) return null;
  const i=Math.min(terrain.size-2,Math.floor(x)),j=Math.min(terrain.size-2,Math.floor(y));
  const index=j*terrain.size+i;
  const values=[index,index+1,index+terrain.size,index+terrain.size+1].map(k=>terrain.elevations_m[k]);
  const u=x-i,v=y-j;
  const weights=[(1-u)*(1-v),u*(1-v),(1-u)*v,u*v];
  if(values.some((value,k)=>value===null && weights[k]>1e-10)) return null;
  return values.reduce((sum,value,k)=>sum+(value??0)*weights[k],0);
}
