import {cityRim,endChains,tritonPool,taxiBox} from './forecourtPlan.js'
import {parisotRing} from './parisotPlan.js'
import {harbourMaster,lascarisPier,lascarisShoulder} from './harbourMasterPlan.js'
import {sanitaryOffice} from './sanitaryPlan.js'
import {arcadeParts,arcadeLot} from './porticelloPlan.js'
import {paulInfill,paulCourt} from './paulPlan.js'
import {victoriaBlocks} from './victoriaPlan.js'
import {basinCuts} from './basins.js'
import city from './peninsula.json' with {type:'json'}
import {roamBlocks as coreBlocks,sideStreets as centralStreets,streetWalls} from './historicCore.js'
import {fortBlocks} from './fortPlan.js'
import {barrakkaBlocks} from './barrakkaPlan.js'
import {onLand,contains} from './coast.js'
export {streetWalls,cornerCut} from './historicCore.js'
export const roamOutline=cityRim
export const roamEdges=endChains
// The Rosary niche closes the end of Sqaq Toni Bajada. The enclosed spaces
// behind it are school courtyards, not public shortcuts or map targets.
const schoolCourts=[
  [[929.59,39.13],[945.63,38.92],[945.63,38.60],[950.06,38.60],[950.06,39.71],[962.47,39.2],
    [964.94,85.28],[957.61,84.43],[955.11,46.73],[945,46.07],[928.73,46.68]],
  [[924.33,56.71],[944.61,57.03],[945.39,72.67],[949,72.26],[948.91,85.36],[925.33,85.98],[924.52,71.64]]
]
export const roamBlocks=[tritonPool,taxiBox,parisotRing,paulInfill,paulCourt,...schoolCourts,...coreBlocks,...city.lots.filter(l=>l[0]!==1329348838&&l[0]!==1433591519).flatMap(l=>l[0]===arcadeLot?arcadeParts(l[3]):[l[3]]),...victoriaBlocks,...fortBlocks,...barrakkaBlocks,...basinCuts,sanitaryOffice,harbourMaster,lascarisPier,lascarisShoulder]
// Several public streets have separate pedestrian, carriageway and stair
// sections. Preserve each polyline instead of drawing chords across blocks.
export const sideStreets=[
  {id:1026515962,name:'Triton Square',mt:'Pjazza Tritoni',points:[[-5,.8],[-40,1],[-44,13],[-53,21],[-64,24],[-76,19],[-84,9],[-85,0],[-78,-12],[-63,-19],[-49,-15],[-40,1]]},
  {id:186576146,name:'Nelson Avenue',mt:'Vjal Nelson',points:[[-81.84,42.62],[-73.24,47.75],[-66.4,62.1],[-125.4,144.4]]},
  ...centralStreets,...city.streets
  .filter(([,name])=>name)
  .map(([id,name,mt,kind,surface,points])=>{
    // The surveyed line clips the projecting palace steps. Trace the
    // pedestrian line between the portico and the opposite balconies.
    // Both the street and its steps are labelled Triq Sant’ Anna in
    // the extract. Match the bilingual names of the surrounding streets.
    if(id===27043780||id===24463026)name='St Anne Street'
    if(id===1447140967)points=[...points.slice(0,2),[599.67,-181.3],[599.85,-193.45],...points.slice(2)]
    return {id,name,mt,kind,surface,points}
  })]
// The model is static. Only test the solids overlapping the current cell.
const stride=12
const column=v=>Math.floor(v/stride)
const key=(i,j)=>i+256*j
const districtCells=new Map()
for(const ring of roamBlocks){
  const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1])
  const x0=column(Math.min(...xs)),x1=column(Math.max(...xs))
  const z0=column(Math.min(...zs)),z1=column(Math.max(...zs))
  for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++){
    const id=key(i,j)
    if(!districtCells.has(id))districtCells.set(id,[])
    districtCells.get(id).push(ring)
  }
}
export function allowed({x,z}){
  if(!Number.isFinite(x)||!Number.isFinite(z)||!onLand(x,z))return false
  const solids=districtCells.get(key(column(x),column(z)))
  if(solids)for(const ring of solids)if(contains(ring,x,z))return false
  return true
}
