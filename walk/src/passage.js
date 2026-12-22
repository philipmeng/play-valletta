import {sallyAt,sallyUV,sallyStart,sallyEnd,sallyHalfWidth} from './bavariaGrade.js'
import {markAt,markUV,markStart,markEnd,markHalfWidth} from './stMarkGrade.js'

// Both streets have ordinary pavement beyond each lip. The saved boolean
// is enough to select a floor because the two tunnel plans are disjoint.
function crossing(at,uv,start,end,halfWidth){
  const near=start-1.25,far=end+1.25
  const mouths=[near,far].map(u=>{
    const [x,z]=at(u)
    return {x,z}
  })
  return {uv,start,end,halfWidth,near,far,mouths}
}
export const sallyPassage=crossing(sallyAt,sallyUV,sallyStart,sallyEnd,sallyHalfWidth)
export const markPassage=crossing(markAt,markUV,markStart,markEnd,markHalfWidth)
export const passages=[sallyPassage,markPassage]
export const mouths=sallyPassage.mouths
export function passageAt(x,z,r=0){
  const p=x>761&&x<794&&z> -184&&z< -169?sallyPassage:
    x>298&&x<320&&z> -306&&z< -294?markPassage:null
  if(!p)return null
  const [u,v]=p.uv(x,z)
  return u>=p.near-1e-7&&u<=p.far+1e-7&&Math.abs(v)<=p.halfWidth-r?p:null
}
export const inPassage=(x,z,r=0)=>passageAt(x,z,r)!==null
export function passageStep(p,q){
  const span=p.under?passageAt(p.x,p.z):passageAt(q.x,q.z)
  if(!span)return !p.under
  const [u,v]=span.uv(q.x,q.z)
  if(u<span.near||u>span.far)return true
  if(!p.under){
    const [origin]=span.uv(p.x,p.z)
    if(origin>=span.start&&origin<=span.end)return true
  }
  if(Math.abs(v)>span.halfWidth-.34)return false
  q.under=true
  return true
}
