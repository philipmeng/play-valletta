import {boatGrade} from './boatGrade.js'
import {pintoGrade} from './pintoGrade.js'
import {gendusGrade} from './gendus.js'
import {josephLevel} from './josephGrade.js'
import {gunpostGrade} from './gunpostGrade.js'
import {markGrade,markUpper} from './stMarkGrade.js'
import {sallyGrade,sallyUpper} from './bavariaGrade.js'
import {passageStep,inPassage} from './passage.js'
import {fossaLevel} from './fossaGrade.js'
import {ursulaLevel} from './ursulaGrade.js'
import {batteryLevel} from './batteryGrade.js'
import {hospitalFootway} from './hospitalPlan.js'
import {nicholasFootway,cushionHeight} from './nicholasPlan.js'
import {gateGrade} from './forecourtPlan.js'
import {peninsulaLevel} from './coast.js'
import {bellRise} from './barrakkaPlan.js'
import {descent,footway} from './lowerGrade.js'
import raw from './route.json' with {type:'json'}
import { allowed } from './roaming.js'
export { allowed }
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export const mix=(a,b,t)=>a+(b-a)*t
export const angle=a=>Math.atan2(Math.sin(a),Math.cos(a))
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
// Local eye-height datum calibrated at the upper end of the 2018 DTM.
// Match the two surveyed landings on St John Street. The 2018 DTM
// shows under one metre of change from z=75 to the Merchants crossing.
// Join the existing grades at Castille and at St Lucia on either side.
const merchantLevels=[[218,4.72],[234,4.36],[254,3.39],[278,3.055],[308,2.387],
  [337,1.767],[350,1.746],[365,1.612],[382,.795],[399,-.53],[419,-2.354],
  [430,-3.03],[478,-2.26],[508,-1.29],[535,-.25]]
const profile=[[0,0],[42,0],[63,-.66],[98,-.86],[132,-1],[165,-1.6]]
const slope=[[4,0],[16,.7],[40,2.7],[70,4.4],[100,5.86],[125,7.05],[148,7.6]]
function sample(points,v){
  for(let j=1;j<points.length;j++){
    const [x,y]=points[j-1],[u,h]=points[j]
    if(v<=u)return mix(y,h,clamp((v-x)/(u-x),0,1))
  }
  return points.at(-1)[1]
}
// A smoothed street profile from the two Malta height coverages, referenced to the
// bridge deck. Never drape the deck across the ditch or walk on top of the DSM.
export function ground(x,z,under=false){
  const base=roadHeight(x,z)
  const h=under?base:x>=299&&x<=319&&z>=-306&&z<=-293?markUpper(x,z,base):sallyUpper(x,z,base)
  return x<600?h:h+footway(x,z)+nicholasFootway(x,z)+hospitalFootway(x,z)+cushionHeight(x,z)+(x>780&&z>343?bellRise(x,z):0)
}
// Triq id-Dejqa falls between Ordnance Street and Melita, then rises
// again behind the law courts. DTM profile relative to the local bridge
// datum. Crossfall is slight across the lane, steep on the connecting streets.
const straitLevels=[[117,-.93],[126,-1.12],[134,-1.48],[145,-2.36],[165,-3.63],
  [184,-6.2],[200,-8.37],[214,-10.28],[231,-11.29],[246,-11.43],[280,-11.3],
  [310,-10.65],[345,-9],[385,-7.4],[425,-5.1],[465,-4.15],[500,-2.73]]
function straitLevel(x,z,base){
  const smooth=v=>v<=0?0:v>=1?1:v*v*(3-2*v)
  const axis=x<243?-56.47-.026*(x-118):-59.72-.0065*(x-243)
  const y=z-axis
  const t=smooth((x-116)/12)*smooth((500-x)/52)*smooth((y+44)/37)*smooth((44-y)/37)
  // Along Melita the 2018 centreline climbs throughout the block. A
  // single smoothstep between landings concentrated the rise at #139
  // (39%). Integrate a constant grade with four-metre easing at each end.
  const level=sample(straitLevels,x)+y*.011
  if(y>6.5&&y<47.5&&Math.abs(x-242.5)<13){
    const u=y-6.5,ramp=4,span=41-ramp
    const rise=u<ramp?u*u/(2*ramp):u>span?span-(41-u)**2/(2*ramp):u-ramp/2
    return mix(base,level,mix(t,1-rise/span,smooth((13-Math.abs(x-242.5))/6.6)))
  }
  return mix(base,level,t)
}
// The gridded height field blends the roofs and yards of the old prison
// site across the lane. Follow the 2018 ground samples down its centre.
// Keep both pavements at nearly the same level, fading out into the blocks.
const christopherLevels=[[216,-5.45],[220,-5.8],[224,-6.39],[232,-8.16],[240,-9.95],
  [248,-11.43],[256,-12.69],[260,-12.83],[268,-11.55],[274,-10.98],[280,-11.23],
  [286,-11.98],[292,-12.64],[296,-13.18],[302,-14.32],[306,-14.74],[314,-15.14]]
function christopherLevel(x,z,base){
  const dx=x-686.2-.018*(z-220)
  const t=clamp((15-Math.abs(dx))/8,0,1)*clamp((z-202)/14,0,1)*clamp((316-z)/10,0,1)
  return mix(base,sample(christopherLevels,z)-dx*.014,t*t*(3-2*t))
}
// The sample grid crosses the walls of the monastery and produces a
// pronounced lateral tilt at its doors. Fit the centre of Archbishop
// Street, flatten the East Street landing, then join the road at the lion.
const archbishopLevels=[[165,.344],[170,.29],[175,-.05],[184,-1.09],[192,-1.95],
  [200,-2.81],[208,-3.61],[216,-4.39],[221,-4.75],[224,-5.1],[232,-6.6],
  [240,-8.12],[248,-9.6],[256,-11.33],[265,-12.92],[270,-13.82],
  [272,-13.91],[279.65,-15.39],[283,-15.53],[285,-15.56]]
function archbishopLevel(x,z,base){
  const dx=x-601.18-.009*(z-221)
  const weight=clamp((15-Math.abs(dx))/9,0,1)*clamp((z-164)/10,0,1)*clamp((289-z)/5,0,1)
  return mix(base,sample(archbishopLevels,z)+dx*.011,weight*weight*(3-2*weight))
}
// The 1 m survey falls through the street near x833. The elevations of
// both junctions and the May 2025 sightline constrain the shallow dip.
// Keep one continuous carriageway from St Nicholas to Old Hospital.
const paulLine=[[798,-15.231],[809,-15.872],[820,-16.92],[830,-18.113],
  [836,-18.495],[843,-18.557],[855,-18.631],[862,-18.715]]
function lowerPaul(x,z,base){
  const dz=z-(164.29-(x-805.18)*.0241)
  const t=clamp(Math.min((x-798)/10,(862-x)/8,(11-Math.abs(dz))/6),0,1)
  return mix(base,sample(paulLine,x)-.013*dz,t*t*(3-2*t))
}
// Fit the downward continuation through Old Hospital Street to the 2018
// centreline samples. Otherwise the blend out of the St Paul landing
// concentrates almost the entire first drop in four metres of pavement.
const hospitalLine=[[163,-18.652],[166,-18.791],[168,-19.179],[170,-19.672],
  [173,-20.515],[176,-21.27],[180,-21.99],[184,-22.543]]
function hospitalDescent(x,z,base){
  const dx=x-856
  const t=clamp(Math.min((z-163)/4,(185-z)/6,(9-Math.abs(dx))/5),0,1)
  return mix(base,sample(hospitalLine,z)+dx*.016,t*t*(3-2*t))
}
// St Lucia drops from Old Bakery to Old Mint. The terrain grid runs
// obliquely across the roofs at the upper end. Carry one longitudinal
// section between both kerbs, blending out behind the building lines.
const luciaSection=[[-178,-17.55],[-170,-16.67],[-158,-16.03],[-146,-15.4],
  [-133,-13.6],[-119,-10.52],[-112,-9.2],[-107,-8.68],[-100,-7.82]]
function luciaDescent(x,z,level){
  const dx=x-427.56-.013*(z+110)
  const west=clamp((z+143)/21,0,1)*clamp((-95-z)/9,0,1)
  const fade=6.4+(dx<0?24*west:0)
  const t=clamp(Math.min((-100-z)/6,(z+178)/7,1-(Math.abs(dx)-5.6)/fade),0,1)
  return mix(level,sample(luciaSection,z)+dx*.012,t*t*(3-2*t))
}
// Keep one landing across the mouth of the St Patrick arch. The height
// grid blends this channel with the street running across the top step.
const patrickLine=[[406,-22.51],[412,-21.916],[416.45,-21.253],[421.81,-19.327],[424.68,-19.177],[428,-19.168]]
function patrickDescent(x,z,level){
  const dz=z+188.437-.058*(x-421.76)
  const t=clamp(Math.min((x-406)/7,(428-x)/5,(5.96-Math.abs(dz))/3.41),0,1)
  return mix(level,sample(patrickLine,x)+dz*.014,t*t*(3-2*t))
}
// The centre of Triq Melita is at 50 m in the 2018 DTM for the
// entire block beyond Merchants. Preserve the local game datum at the
// crossing and start the descent only beyond St Paul. Keep a small
// transverse fall before meeting the steeper side streets.
function melitaLevel(x,z,h){
  const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
  const amount=ease((z-112)/9)*ease((217-z)/19)*ease((x-219)/19)*ease((284-x)/20)
  const local=4.012-.012*(x-245)-.045*Math.max(0,z-174)
  return mix(h,local-Math.max(0,local-h)*ease((x-251)/8),amount)
}
// In Triq San Pawl the coarse surface mixed the descending side streets
// into the carriageway. The 2018 DTM has almost level transverse sections.
// Tie its downhill profile into the two existing crossing levels.
const paulProfile=[[250,3.958],[260,3.844],[265,3.676],[270,3.28],[279,2.332],
  [290,.99],[300,-.198],[310,-1.445],[322,-2.961],[330,-3.953],[337,-4.49],[342,-4.57]]
export const paulCentre=x=>172.326-.02719*(x-250.5)
// Along St Lucia the mapped height field used to put the Merchants
// landing below the middle of the lane. Read the two streets as a single
// surface. Columns run across the ridge in local x, rows follow the 2018
// terrain transects. Keep the two kerbs nearly level with one another.
const merkantiX=[353,379,402,421,437,454,477,493,512,532,550,589]
const merkanti=[
  [67, 2.28,2.89,2.83,2.58,2.46,2.32,2.2,2.15,2.09,1.83,1.44,.05],
  [89, 1.97,2.13,2.46,2.12,1.96,1.89,2.25,2.38,2.44,2.14,1.91,.57],
  [104,1.8,1.87,1.38,1.14,1.11,1.65,2.14,2.4,2.67,2.45,2.1,1.03],
  [112,1.75,1.76,1.17,.89,.92,1.51,2.06,2.32,2.58,2.57,2.25,1.06],
  [115,1.54,1.42,.91,.59,.61,1.16,1.83,2.16,2.43,2.39,2.19,1.05],
  [122,.6,.28,.04,-.5,-.52,.38,1.12,1.61,1.99,1.96,1.84,.94],
  [129,-.54,-.87,-1.17,-1.61,-1.61,-.57,.37,.81,1.43,1.35,1.38,.84],
  [136,-1.38,-1.87,-2.29,-2.85,-2.79,-1.68,-.31,.3,.97,.75,1.13,.75],
  [143,-2.08,-2.93,-3.44,-3.93,-3.84,-2.64,-1.07,-.48,.52,.55,.96,.65],
  [150,-2.97,-3.77,-4.38,-4.82,-4.76,-3.46,-1.81,-1.06,.15,.26,.72,.55],
  [158,-4.02,-4.78,-5.51,-6.04,-5.94,-4.62,-2.69,-1.59,-.13,.21,.53,.42],
  [164,-4.74,-5.52,-6.1,-6.57,-6.47,-5.06,-3.24,-2.08,-.19,.29,.56,.37]
]
function merkantiGrade(x,z,base){
  let i=1,j=1
  while(i<merkantiX.length-1&&x>merkantiX[i])i++
  while(j<merkanti.length-1&&z>merkanti[j][0])j++
  const tx=(x-merkantiX[i-1])/(merkantiX[i]-merkantiX[i-1])
  const a=merkanti[j-1],b=merkanti[j]
  const section=mix(mix(a[i],a[i+1],tx),mix(b[i],b[i+1],tx),
    clamp((z-a[0])/(b[0]-a[0]),0,1))
  const t=clamp(Math.min((x-353)/35,(589-x)/52,(z-42)/39,(166-z)/10),0,1)
  const road=mix(base,section,t*t*(3-2*t))
  // The two dining decks share the covered market's level entrance.
  // The survey stays at +3 m across the apron, then drops down its
  // eastern flank. Start that descent beyond the timber, not under it.
  if(x<=507||x>=568||z<=106||z>=142)return road
  const k=clamp(Math.min((x-507)/11,(568-x)/13,(z-106)/11,(142-z)/17),0,1)
  return mix(road,2.612,k*k*(3-2*k))
}
// The next block is narrower and has a shallow central run between
// two short descents. Join the surveyed landings independently of
// the first steps on the two streets running down to Grand Harbour.
export const gangCentre=x=>170.56-(x-347.36)*.01867
const gangProfile=[[346.8,-4.57],[350,-4.636],[355,-4.907],[362,-5.258],
  [371,-5.432],[382,-5.559],[391,-5.723],[399,-6.067],[409,-6.328],
  [418,-6.491],[424.2,-6.55]]
// St Lucia to Old Theatre. Keep the crown of the road level across
// its small width, easing into both existing landings and their steps.
const churchProfile=[[430,-6.55],[435,-6.46],[440,-6.141],[446,-5.747],
  [452,-5.213],[458,-4.742],[466,-4.062],[475,-3.356],[484,-2.797],
  [494,-2.016],[502,-1.337],[510,-.525],[514,-.012]]
export function roadHeight(x,z){
  const terrain=districtGrade(x,z)
  const base=x>353&&x<589&&z>42&&z<166?merkantiGrade(x,z,terrain):terrain
  if(x>431&&x<514&&z>151&&z<184){
    const dz=z-168.914+(x-431.5)*.0212
    const t=clamp(Math.min((x-431)/6,(514-x)/6,(13.83-Math.abs(dz))/8.11),0,1)
    return mix(base,sample(churchProfile,x)-.012*dz,t*t*(3-2*t))
  }
  if(x>346.8&&x<424.2&&z>155&&z<184){
    const dz=z-gangCentre(x)
    const t=clamp(Math.min((x-346.8)/4.5,(424.2-x)/4.7,(13-Math.abs(dz))/8.4),0,1)
    return mix(base,sample(gangProfile,x)-.009*dz,t*t*(3-2*t))
  }
  if(x<=251||x>=343||z<=153||z>=187)return base
  const dz=z-paulCentre(x)
  // Keep the first steps below the corner on the St John profile.
  const stairs=(179.54-z+Math.max(0,337-x)*.9)/4.61
  const t=clamp(Math.min((x-251)/9,(343-x)/4,(16-Math.abs(dz))/9,stairs),0,1)
  return mix(base,sample(paulProfile,x)-.009*dz,t*t*(3-2*t))
}
function districtGrade(x,z){
  if(x<40&&Math.abs(z)<81&&(x<0||z<69))return gateGrade(x,z,0)
  // The slope up to Castille eases towards the palace. Interpolate to a
  // shallow fall between Merchants Street and the two public squares.
  const t=clamp((x-345)/125,0,1)
  const uphill=mix(sample(slope,z),clamp((z-5)*.0138,0,1.94),t*t*(3-2*t))
  const level=peninsulaLevel(x,z,mix(sample(profile,x),-1.6,clamp(z/112,0,1))+uphill-descent(x,z))
  if(x<45&&z>=69&&z<=194)return gateGrade(x,z,level)
  if(x>286&&x<328&&z> -319&&z< -282)return markGrade(x,z,level)
  if(x>1011&&x<1162&&z> -166&&z< -82)return pintoGrade(x,z,level)
  if(x>540&&x<720&&z< -295){
    const lower=boatGrade(x,z,level)
    return x<710?lower:gunpostGrade(x,z,lower)
  }
  if(x>=710&&x<=883&&z>=-330&&z<=-88){
    const shore=gendusGrade(x,z,sallyGrade(x,z,level))
    return gunpostGrade(x,z,shore)
  }
  // The survey interpolates over the raised garden and the church
  // steps. Carry the approach grade across the paved ring instead.
  if(x>847&&x<865&&z>163&&z<185)
    return hospitalDescent(x,z,x<862&&z<176?lowerPaul(x,z,level):level)
  if(x>798&&x<862&&z>151&&z<176)return lowerPaul(x,z,level)
  // At the old museum the coarse survey sampled the ditch instead of
  // the pavement. Hold the street up to the counterscarp and drop within it.
  if(x>1016&&x<1046&&z> -49&&z< -21){
    const t=clamp(Math.min((x-1016)/8,(1046-x)/6,(z+49)/12,(-z-21)/4),0,1)
    return mix(level,-22.47+.046*(x-1038)+.055*(z+30),t*t*(3-2*t))
  }
  if(x>950&&x<1023&&z< -39&&z> -89)
    return josephLevel(x,z,fossaLevel(x,z,level))
  if(x>779&&x<981&&z< -6&&z> -88)return fossaLevel(x,z,level)
  if(x>568&&x<603&&z< -224&&z> -262){
    const t=clamp(Math.min((x-568)/9,(603-x)/9,(-z-224)/10,(z+262)/8),0,1)
    return mix(level,-12.482-.006*(x-586)-.002*(z+240),t*t*(3-2*t))
  }
  if(x>285&&x<601&&z>=167&&z<262){
    const local=x<349?batteryLevel(x,z,level):x>585?archbishopLevel(x,z,level):level
    return ursulaLevel(x,z,local)
  }
  if(x>219&&x<284&&z>=167&&z<217)return melitaLevel(x,z,batteryLevel(x,z,level))
  if(x>213&&x<349&&z>184&&z<274)return batteryLevel(x,z,level)
  if(x>585&&x<618&&z>164&&z<289)return archbishopLevel(x,z,level)
  if(x>670&&x<704&&z>202&&z<316)return christopherLevel(x,z,level)
  if(x>406&&x<428&&z> -196&&z< -182)return patrickDescent(x,z,level)
  if(x>389&&x<441&&z< -100&&z> -178)
    return luciaDescent(x,z,z> -110?straitLevel(x,z,level):level)
  if(z< -11&&z> -110&&x>116&&x<500)return straitLevel(x,z,level)
  if(x<=218||x>=535||z<=64||z>=167)return level
  // The terrain survey descends most sharply from Melita Street past
  // the old law courts, then levels out by St John's Square. Blend into
  // the adjoining street thresholds, leaving Castille and Treasury fixed.
  const smooth=v=>v<0?0:v>1?1:v*v*(3-2*v)
  const crossing=smooth((x-274)/50)*smooth((402-x)/47)
  const amount=smooth((x-218)/37)*smooth((513-x)/56)*smooth((z-64)/(34-17*crossing))*smooth((167-z)/42)
  const local=mix(level,sample(merchantLevels,x)-.008*(z-110),amount)
  if(x>219&&x<284&&z>112)return melitaLevel(x,z,local)
  return z>139?ursulaLevel(x,z,local):local
}
export function toLocal([lon,lat]){
  const e=(lon-14.5088112)*90280,s=(35.8959728-lat)*110960
  return {x:.8*e-.6*s,z:.6*e+.8*s}
}
export const route=[]
function push(p){
  const prev=route.at(-1)
  if(prev && dist(prev,p)<.02)return
  route.push({...p,d:prev?prev.d+dist(p,prev):0})
}
for(const f of raw.features)if(f.properties.category!=='stair test')f.geometry.coordinates.map(toLocal).forEach(push)
push({x:186.65,z:293.9})
export const length=route.at(-1).d
export function along(d,path=route){
  d=clamp(d,0,path.at(-1).d)
  let i=1
  while(path[i].d<d)i++
  const a=path[i-1],b=path[i],f=(d-a.d)/(b.d-a.d)
  const point={x:mix(a.x,b.x,f),z:mix(a.z,b.z,f),d}
  if((a.under||b.under)&&inPassage(point.x,point.z))point.under=true
  return point
}
export function project(p,path=route){
  let best={gap:Infinity,d:0}
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],dx=b.x-a.x,dz=b.z-a.z
    const t=clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz),0,1)
    const x=a.x+dx*t,z=a.z+dz*t,gap=Math.hypot(x-p.x,z-p.z)
    if(gap<best.gap)best={x,z,gap,d:mix(a.d,b.d,t)}
  }
  return best
}
// The square's frontal viewpoint lies across the fountain from the main
// route. Its short approach stays in the plaza and goes around the basin.
const viewpoint={x:114,z:142.7}
export const squareExit=323
export const squarePath=[]
for(let i=0;i<=48;i++){
  const t=i/48,s=1-t,end=along(squareExit)
  const point=(a,b,c,d)=>s*s*s*a+3*s*s*t*b+3*s*t*t*c+t*t*t*d
  const p={x:point(viewpoint.x,123,140,end.x),z:point(viewpoint.z,149.7,146,end.z)}
  const prev=squarePath.at(-1)
  squarePath.push({...p,d:prev?prev.d+dist(prev,p):0})
}
export const stops=[
  {d:0,title:'City Gate',mt:'Bieb il-Belt',yaw:.024,pitch:.125,note:'The eight-metre opening cuts through the bastions. On either side, tall steel blades mark the join between the new gate and the old walls.'},
  {d:80,title:'Parliament House',mt:'Il-Parlament',yaw:1.11,pitch:.21,note:'Walk sideways to line up the two limestone wings. The gap keeps the older walls of St James Cavalier visible from Republic Street.'},
  {d:120,title:'Royal Opera House',mt:'Pjazza Teatru Rjal',yaw:.53,pitch:.27,note:'The opera house was bombed in 1942. An open-air theatre now sits within the remains of its stone columns and terraces.'},
  {d:171,title:'South Street',mt:'Triq in-Nofsinhar',yaw:1.585,pitch:.168,note:'The street climbs away from the bustle of Republic Street. Look up at the painted timber balconies and the deep stone window reveals.'},
  {d:project(viewpoint).d,view:viewpoint,title:'Castille Square',mt:'Pjazza Kastilja',yaw:.04,pitch:.216,note:'Auberge de Castille once housed knights from Castile, León and Portugal. Look for the richly carved centre of its façade and the guards’ cannons.'},
  {d:434,title:'Upper Barrakka Gardens',mt:'Il-Barrakka ta’ Fuq',yaw:1.36,pitch:.035,note:'Once a retreat for the Italian knights, the gardens opened to the public in 1800. Follow the path to the arches above the harbour.'},
  {d:length,title:'Grand Harbour',mt:'Il-Port il-Kbir',yaw:1.18,pitch:-.16,note:'Across the water lie the Three Cities. Directly below the terrace, the Saluting Battery marks noon with a single gun.'}
]
export function area(d){return d<47?0:d<112?1:d<167?2:d<270?3:d<410?4:d<463?5:6}
// Keep repeated queries (including path searches) local. Static colliders
// are appended by the builders. Re-index if another builder has run.
const collisionIndexes=new WeakMap()
const cell=n=>Math.floor(n/8)
const key=(i,j)=>i+256*j
function nearby(items,p){
  let index=collisionIndexes.get(items)
  if(index?.length!==items.length){
    const grid=new Map()
    for(const b of items){
      const dx=Math.abs(b.a*b.c)+Math.abs(b.b*b.s)+1
      const dz=Math.abs(b.a*b.s)+Math.abs(b.b*b.c)+1
      const right=cell(b.x+dx),far=cell(b.z+dz)
      for(let i=cell(b.x-dx);i<=right;i++)for(let j=cell(b.z-dz);j<=far;j++){
        const k=key(i,j)
        if(!grid.has(k))grid.set(k,[])
        grid.get(k).push(b)
      }
    }
    index={length:items.length,grid}
    collisionIndexes.set(items,index)
  }
  return index.grid.get(key(cell(p.x),cell(p.z)))
}
export function collision(p,items,r=.34,height=0){
  if(p.under&&!inPassage(p.x,p.z,r))return true
  const candidates=items.length>64&&r<=1?nearby(items,p):items
  if(!candidates)return null
  for(const b of candidates){
    if(p.under&&b.sallyUpper)continue
    if(b.hop&&height>=b.hop)continue
    const x=p.x-b.x,z=p.z-b.z
    if(r<=1&&(Math.abs(x)>b.r||Math.abs(z)>b.r))continue
    const a=x*b.c-z*b.s,c=x*b.s+z*b.c
    const u=Math.max(Math.abs(a)-b.a,0),v=Math.max(Math.abs(c)-b.b,0)
    if(u*u+v*v<r*r)return b
  }
  return null
}
export function move(p,dx,dz,items,height=0){
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12))
  const attempt=(x,z)=>{
    const q={x:p.x+x,z:p.z+z}
    if(!passageStep(p,q)||!allowed(q)||collision(q,items,.34,height))return false
    if(p.under&&!q.under)delete p.under
    Object.assign(p,q);return true
  }
  for(let i=0;i<n;i++){
    if(attempt(dx/n,dz/n))continue
    attempt(dx/n,0);attempt(0,dz/n)
  }
}
