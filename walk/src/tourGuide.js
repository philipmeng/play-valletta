import {grandTour} from './grandTour.js'
import {along,dist,project} from './route.js'
import {findPath} from './navigation.js'

export const tourLength=grandTour.path.at(-1).d

// Approach the nearest part of the walk on foot. At two-way portions such
// as the fort bridge, keep the original direction when resuming a pause.
export function joinTour(pos,colliders,resume){
  const {path,stops}=grandTour
  const saved=Number.isFinite(resume)&&resume>=0&&resume<=tourLength?along(resume,path):null
  const near=saved&&dist(pos,saved)<.75?saved:project(pos,path)
  if(near.d>=tourLength-.05)return null
  const connector=dist(pos,near)>.002?findPath(pos,near,colliders):null
  if(!connector?.length&&dist(pos,near)>.002)return null
  // The unmodified path remains shared for pauses and links to named stops.
  const offset=connector?connector.at(-1).d-near.d:0
  const points=connector?[...connector,...path.filter(p=>p.d>near.d+.0001).map(p=>({...p,d:p.d+offset}))]:path
  const index=stops.findIndex(s=>s.d>=near.d-.002)
  const stages=stops.map((s,i)=>({...s,d:s.d+offset,index:i}))
  return {points,stages,offset,index:Math.max(0,index),at:connector?0:near.d,hold:0,previous:null,linger:0}
}

// The time spent looking at a building stays long enough to read its note,
// even at 8×. Never jump over a marker on a long frame.
export function advanceTour(tour,seconds,speed){
  tour.linger=Math.max(0,tour.linger-seconds)
  const stage=tour.stages[tour.index]
  if(!stage)return true
  tour.at=Math.min(stage.d,tour.at+speed*seconds)
  if(tour.at>=stage.d){
    if(!tour.hold)tour.hold=stage.index===0?.15:Math.max(2.45,3.6-speed*.14)
    tour.hold=Math.max(0,tour.hold-seconds)
    if(!tour.hold){
      tour.previous=stage
      tour.linger=stage.index===0?5:2.7
      tour.index++
    }
  }
  return tour.index===tour.stages.length
}

export function tourCard(tour){
  const next=tour.stages[tour.index]??tour.stages.at(-1)
  const distance=Math.max(0,next.d-tour.at)
  const now=distance<=12
  const stage=now||tour.linger<=0?next:tour.previous
  return {stage,reading:now||stage!==next,distance:Math.round(distance)}
}
