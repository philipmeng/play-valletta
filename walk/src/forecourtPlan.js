import city from './peninsula.json' with {type:'json'}
import {bankGrade} from './bankGrade.js'

// Local metres. Stay inside Valletta relation 7510580, ending at the
// boarding kerb on Vjal Nelson and before the Biskuttin crossing.
export const triton=[-62.41,2.37]
export const basinRadius=16.51
export const tritonPool=Array.from({length:96},(_,i)=>{
  const bearing=i*Math.PI/48
  return [triton[0]+basinRadius*Math.cos(bearing),triton[1]+basinRadius*Math.sin(bearing)]
})
export const platform=[[-86.45,49.53],[-110,81],[-139,136],[-133.08,148.62]]
export const alley=[[-22.92,75.44],[-27.93,93.99],[-36.73,121.79],[-39.37,128.74]]
export const drop=[[-1.61,-4.63],[-17.83,-57.2],[-21.75,-69.05],[-51.77,-70.28],
  [-91.01,-52.85],[-100.84,-46.53],[-99.3,-12.86],[-98.5,13.86],[-96.18,23.4],
  [-88.28,30.6],...platform,[-112.28,160.68],[-81.46,129.18],[-59.84,143.83],
  [-55.26,155.88],[-61.56,174.4],[-52.77,177.41],[-44.29,153.65],[-37.34,130.22],
  [-21.03,75.24],[-10.59,35.53],[-1.82,6.23]]
export const gateFloor=[[0,-5.51],...drop,[0,7.07]]
export const bankReturn=[[45,69.85],[44.91,71.77],[16.58,73.26],[16.86,85.17],
  [10.28,119.57],[3.72,132.04],[46.4,151.8],[61.4,158.9]]
// Keep the existing bridge and garden polygons untouched in the input
// survey. Navigation, the player, saved positions and the map share this rim.
const cut=city.outline.findIndex(([x,z])=>x===-5.5&&z===-4.63)
const shoulder=city.outline.findIndex(([x,z])=>x===45&&z===69.85)
if(cut<0||shoulder<cut)throw Error('City Gate survey endpoints have changed')
export const cityRim=[...city.outline.slice(0,cut),...drop,...city.outline.slice(cut+2,shoulder),
  ...bankReturn,...city.outline.slice(shoulder+3)]
export const endChains=[[drop[6],drop[7]],[drop[12],drop[13]]]
export const taxiBox=[[-17.61,9.12],[-17.47,13.83],[-14.57,13.74],[-14.71,9.03]]
export const kiosks=[229529265,229529275,229529273,229529266,229529271,229529269,229529274,
  1120032009,1120032010,1120032011,1120032012]
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
// The 2018 DTM catches the canopy, the edge of the counterguard and
// the road under it in adjacent cells. Retain the surveyed fall along
// the platforms (43, 42, 41, 40 m) and the level pavement around the pool.
export function gateGrade(x,z,y){
  if(x>=45||z<20||z>194)return y
  if(x<0&&x<4-.134*z){
    const stand=z<=80?-5*ease((z-20)/60):-5-.05*(z-80)
    const station=stand*ease((-x-22)/36)
    // The ramp west of the portal follows the same fall as the
    // interior until the counterguard opens out at the far end.
    const entry=ease((x+44)/11)*ease((z-54)/19)*ease((104-z)/10)
    return bankGrade(x,z,station+entry*(-3.15*Math.min(1,Math.max(0,(z-75.44)/18.55))-station))
  }
  if(z<71||z>163)return y
  const rise=4.04+(z-76)*.019
  return y+(rise-y)*ease((45-x)/12)*ease((z-71)/12)*ease((163-z)/15)
}
