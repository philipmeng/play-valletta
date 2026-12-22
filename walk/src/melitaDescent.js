// From St Paul to St Ursula. The Volunteer Centre is part of the large
// residual street wall on the east. The blue hotel spans that wall and
// a separate footprint which turns the corner towards the brasserie.
import {paulPrince,paulPrinceCuts} from './paulPrince.js'
import {paulDimitri,paulDimitriCuts} from './paulDimitri.js'
import {melitaBagel,melitaBagelCuts,melitaBagelShortCuts} from './melitaBagel.js'
import {melitaVolunteer,melitaVolunteerCuts} from './melitaVolunteer.js'
import {melitaWeathered,melitaWeatheredCuts} from './melitaWeathered.js'

const low=14.30,breakAt=29.80
export function descentCuts(id,e){
  if(e===7&&id==='W5')return [...paulPrinceCuts,...paulDimitriCuts]
  if(e===0&&id==='W5')return [...melitaVolunteerCuts,...melitaBagelCuts]
  if(e===0&&id===1224769967)return melitaBagelShortCuts
  if(e===2&&id===540667356)return melitaWeatheredCuts
}
export function descentSideCuts(id,e){
  return descentCuts(id,e)?.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
export function descentFront(w,f,id,e,top){
  if(id==='W5'&&e===7){
    paulPrince(w,f,top)
    paulDimitri(w,f,top)
  }else if(id==='W5'&&e===0){
    melitaVolunteer(w,f,top)
    melitaBagel(w,f,false,low)
  }else if(id===1224769967&&e===0)melitaBagel(w,f,true,low)
  else if(id===540667356&&e===2)melitaWeathered(w,f,top)
  else return false
  return true
}

// A single narrow strip at the south-west corner of W5 drops down to
// the same level as Casa Asti. The junction follows its asymmetric lot.
export function masonry(w,[a,b],[p,q]){
  const L=Math.hypot(p-a,q-b),dx=(p-a)/L,dz=(q-b)/L
  const at=(u,d=0)=>[a+dx*u-dz*d,b+dz*u+dx*d]
  const reveal=(cuts,top)=>{
    const points=[]
    for(const [u,width,depth,h]of cuts){
      const l=u-width/2,r=u+width/2,y=w.ground(...at(u))+h
      points.push(at(l),at(l,-depth),at(r,-depth),at(r))
      const [x,z]=at(u,-depth/2)
      w.box(x,(y+top)/2,z,width,top-y,depth,'stone',-Math.atan2(dz,dx))
    }
    return points
  }
  return {at,reveal}
}
export const paulSouthRoofs=[[0,9.08,4.64],[9.08,18.43,9.55],[18.43,26.46,11.58],
  [26.46,36.03,14.66],[36.03,44.13,13.68],[44.13,51.075,12.72]]

export function melitaEastShell(w,ring,roof,build){
  const {at,reveal}=masonry(w,ring[0],ring[1])
  const p=masonry(w,ring[7],ring[0])
  // W5 is only a thin strip in front of Café Society at the St John end.
  // Meet its skew back exactly, then return into the much deeper lot.
  const rear=u=>u<=9.08?[342.1-u,178+.7*u/16.6]:p.at(u,-11.1)
  for(const [a,b,h]of paulSouthRoofs){
    const cuts=paulPrinceCuts.filter(([u])=>u>a&&u<b)
    const outline=[p.at(a),...p.reveal(cuts,h),p.at(b),rear(b)]
    if(a===9.08)outline.push([325.5,rear(b)[1]],ring[5])
    build([...outline,rear(a)],h)
  }
  const joint=at(breakAt),back=at(breakAt,-9.61),end=[back[0],ring[1][1]]
  build([ring[0],...reveal(melitaVolunteerCuts,roof),joint,back,end,...ring.slice(2,5),
    [325.5,rear(18.43)[1]],rear(18.43),rear(51.075),p.at(51.075),...p.reveal(paulDimitriCuts,roof)],roof)
  build([joint,...reveal(melitaBagelCuts,low),ring[1],end,back],low)
}

// The last thirteen metres at St Paul Street are lower than the pair
// of enclosed timber balconies. Keep the roof seam inside the house.
export function melitaWestShell(w,ring,face,top,bottom,shell,returns,mass){
  const f=face(2),p=face(4),end=31,joint=f.at(end),other=p.at((joint[1]-ring[4][1])/p.tz)
  const high=melitaWeatheredCuts.filter(([u])=>u<end),corner=melitaWeatheredCuts.filter(([u])=>u>=end)
  mass(w,[...ring.slice(0,3),...returns(f,high,top),joint,other,...ring.slice(5)],bottom,top,shell,ring)
  mass(w,[joint,...returns(f,corner,19),ring[3],ring[4],other],bottom,19,shell,[])
}
