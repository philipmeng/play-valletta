import {cityRim} from './forecourtPlan.js'
import {victoriaGrade} from './victoriaPlan.js'
import city from './peninsula.json' with {type:'json'}
import {roamOutline as centre} from './historicCore.js'
import {ditchCuts} from './fortPlan.js'
import {streetLevel} from './streetGrade.js'

export const gardenRim=[[699.12,314.07],[706.2,314.04],[783,321.78],[783.31,329.03],
  [761.51,376.31],[758.28,378.51],[688.04,343.5]]
export function contains(ring,x,z){
  let hit=false
  for(let j=ring.length-1,i=0;i<ring.length;j=i++){
    const a=ring[j],b=ring[i]
    if((a[1]>z)!==(b[1]>z)&&x<a[0]+(z-a[1])*(b[0]-a[0])/(b[1]-a[1]))hit=!hit
  }
  return hit
}
// Index polygon crossings by row. During a path search this avoids checking
// the entire coastline for every tested location.
export function areaTest(ring){
  const rows=new Map()
  for(let j=ring.length-1,i=0;i<ring.length;j=i++){
    const [x,z]=ring[i],[u,v]=ring[j]
    if(z===v)continue
    for(let k=Math.floor(Math.min(z,v)/8);k<=Math.floor(Math.max(z,v)/8);k++){
      if(!rows.has(k))rows.set(k,[])
      rows.get(k).push([x,z,v,(u-x)/(v-z)])
    }
  }
  return (x,z)=>{
    const row=rows.get(Math.floor(z/8))
    let odd=false
    if(row)for(const e of row)if((e[1]>z)!==(e[2]>z)&&x<e[0]+(z-e[1])*e[3])odd=!odd
    return odd
  }
}
export const onLand=areaTest(cityRim),onPeninsula=areaTest(city.peninsula)
const [overDitch,overSquare]=ditchCuts.map(areaTest)
export const isDitch=(x,z)=>(x>=997&&x<=1110&&z>=-57&&z<142&&overDitch(x,z))||
  (x>=967&&x<=998&&z>=-17&&z<15&&overSquare(x,z))
const clamp=t=>Math.max(0,Math.min(1,t))
const smooth=t=>clamp(t)**2*(3-2*clamp(t))
export function distanceToSegment(x,z,a,b){
  const dx=b[0]-a[0],dz=b[1]-a[1]
  const k=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1))
  return Math.hypot(x-a[0]-k*dx,z-a[1]-k*dz)
}
function gap(ring,x,z){
  if(contains(ring,x,z))return 0
  let d=Infinity
  for(let j=ring.length-1,i=0;i<ring.length;j=i++)d=Math.min(d,distanceToSegment(x,z,ring[j],ring[i]))
  return d
}
// Source pixels are heights in metres above sea level. Blend only outside
// the previously modelled central streets, whose thresholds are bespoke.
const [x0,z0,spacing,nx,nz,packed]=city.raster
const source=Uint8Array.from(atob(packed),c=>c.charCodeAt(0))
const heights=Float32Array.from(source)
// A diagonal seam of missing samples crosses Old Bakery and St Lucia.
// Bridge narrow inland voids only, using the original samples on both
// sides. Unbounded zeros, water and the quays retain their surveyed levels.
for(let k=0;k<source.length;k++){
  if(source[k]||k%nx<3||k%nx>=nx-3)continue
  let sum=0,count=0
  for(const step of [1,nx]){
    let a=1,b=1
    while(a<=3&&!source[k-step*a])a++
    while(b<=3&&!source[k+step*b])b++
    const left=source[k-step*a],right=source[k+step*b]
    if(a+b>4||!(left>=15&&right>=15)||Math.abs(left-right)>8)continue
    sum+=(b*left+a*right)/(a+b)
    count++
  }
  if(count)heights[k]=sum/count
}
const outside=new Float32Array(heights.length)
const mix=new Float32Array(heights.length)
const hastings=city.parks.find(([id])=>id===243915139)[1]
const bellStart=[797.38,363.40],bellEnd=[771.39,385.5]
for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  const x=x0+i*spacing,z=z0+j*spacing,k=i+j*nx
  const d=gap(centre,x,z)
  let h=0
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)
    h+=(a?1:2)*(b?1:2)*(heights[k+a*nx+b]??heights[k])
  // Carry the relative palace datum to the east, transitioning to the
  // actual sea datum for lower roads and the edge of the quays.
  const datum=48-5.4*smooth((x-203)/228)*smooth((h/16-3)/13)
  let value=Math.max(1.55,h/16)-datum
  const ease=(level,weight)=>{value+=(level-value)*weight}
  if(x>608&&x<872&&z>262){
    const garden=gap(gardenRim,x,z)
    if(garden<26)ease(-18.6,1-smooth((garden-3)/23))
    const bell=Math.min(Math.hypot(x-797.38,z-363.4)-15,distanceToSegment(x,z,bellStart,bellEnd)-7)
    ease(-22.6,1-smooth((bell-3)/14))
  }
  if(x>926&&z>-64&&z<167){
    const d=Math.hypot(x-Math.max(987,Math.min(1080,x)),z-Math.max(16,Math.min(z,77)))
    ease(-18.6,1-smooth((d-9)/42))
  }
  // Do not blur the deep floor of the triangular ditch into its two
  // approach roads. The kerbs stay on the surrounding 20–23 m plateau.
  if(x>943&&x<1015&&z> -35&&z<30){
    const dist=gap(ditchCuts[1],x,z)
    ease(-21.4+3.05*smooth((z+9)/29)+.13*(x-966)/29,1-smooth((dist-3.5)/13))
  }
  outside[k]=value
  const north=smooth((-z-43)/66)*smooth((x-107)/172)
  const south=smooth((z-106)/84)*smooth((x-238)/96)*(1-smooth((x-405)/119))
  const ursula=smooth((z-182)/49)*smooth((x-231)/69)
  // At Upper Barrakka the public arcade sits seven metres above the guns.
  // The usual 56 m blend dragged that upper level out across the muzzles
  // and Lascaris Wharf. Resume the actual survey beyond the terrace rail,
  // leaving a full grid cell between the blend and the walkable garden.
  const fromArcade=(x-181.6)*.43242+(z-283.5)*.90167
  const battery=smooth((fromArcade-18)/8)*smooth((x-116)/24)*smooth((229-x)/22)*smooth((384-z)/23)
  mix[k]=Math.max(north,south,ursula,battery,smooth((d-6)/(x>686&&Math.abs(z)<18?29:56)))
}
// Within the garden and at the bell, the rendered deck meets a flat landing.
// The banks outside are separated from the quayside by limestone walls.
export function peninsulaLevel(x,z,base){
  if(x<134&&x> -14&&z< -123&&z> -383){
    const d=Math.min(gap(hastings,x,z),Math.hypot(x-48.7,z+355.1)-4.1)
    const fade=14.1+8*smooth((x-94)/11)*smooth((z+207)/32)
    if(d<fade+.9){
      const y=2+.029*Math.max(0,Math.min(z+300,147))
      const strength=(1-smooth((d-.9)/fade))*smooth((-z-123)/20)
      const start=survey(x,z,base)
      return start+(y-start)*strength
    }
  }
  if(x>682&&x<808&&z>305&&z<395){
    const d=gap(gardenRim,x,z)
    if(d<.55)return -18.6
    if(Math.hypot(x-797.38,z-363.4)<14||distanceToSegment(x,z,bellStart,bellEnd)<5)return -22.6
  }
  return victoriaGrade(x,z,streetLevel(x,z,survey(x,z,base)))
}
function survey(x,z,base){
  const i=(x-x0)/spacing,j=(z-z0)/spacing,a=Math.floor(i),b=Math.floor(j)
  if(a<0||b<0||a>=nx-1||b>=nz-1)return base
  const k=a+b*nx,dx=i-a,dz=j-b
  const sample=m=>(m[k]*(1-dx)+m[k+1]*dx)*(1-dz)+(m[k+nx]*(1-dx)+m[k+nx+1]*dx)*dz
  const amount=sample(mix)
  if(!amount)return base
  return base+amount*(sample(outside)-base)
}
