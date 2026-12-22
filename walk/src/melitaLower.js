import {batteryMidFront,batteryMidCuts} from './batteryMid.js'
import {lowerEastCuts,lowerEastFront} from './melitaLowerEast.js'
import {lowerWestCuts,lowerWestFront} from './melitaLowerWest.js'
import {ursulaWestCuts} from './ursulaWest.js'
import {surface} from './storefront.js'
import {annaFrame,annaWire} from './annaStreet.js'

const east=551049888, west=1224769966
export function lowerMelitaCuts(id,e,L){
  if(id===east)return lowerEastCuts(id,e,L)
  if(id===west)return lowerWestCuts(id,e,L)
  return batteryMidCuts(id,e,L)
}

export function lowerMelitaFront(w,f,id,e,top){
  if(id===east&&e<2)return lowerEastFront(w,f,id,e,top)
  if(e===1)return batteryMidFront(w,f,id,e,top)
  if(id!==west||e<2)return false
  if(e===2)cornerPlate(w,f)
  return lowerWestFront(w,f,id,e,top)
}

// The original full-height box obscured the roof break visible looking
// from the steps below Melita. The upper polygon preserves the St Ursula
// wall while pulling back from the corner and the downhill end of Battery.
export const lowerCornerRoof=8.45
export function batteryRoof(ring,face){
  const a=face(0),b=face(1),party=face(2)
  return [ring[0],a.at(4.34),[252.37,234.09],[252.09,247.02],
    [257,246.20],b.at(9.5),b.at(19.925),[266.41,241],
    party.at(6.65),ring[3]]
}
export function lowerMelitaShell(w,ring,face,top,bottom,shell,returns,mass){
  const a=face(0),b=face(1),c=face(3),roof=lowerCornerRoof
  const openings=ursulaWestCuts(east,3).map(({centre,width,depth,height})=>[centre,width,depth,height])
  const base=[ring[0],...returns(a,lowerEastCuts(east,0,a.L),roof),
    ring[1],...returns(b,lowerEastCuts(east,1,b.L),roof),
    ring[2],ring[3],...returns(c,openings,roof)]
  mass(w,base,bottom,roof,shell,ring)
  mass(w,batteryRoof(ring,face),roof,top,shell,[])
}

function cornerPlate(w,face){
  const f=annaFrame(w,face),x=1.835,base=f.grade(x),y=base+3.031
  // Bilingual slab just round the corner, on the face looking uphill
  // from the stairs. The junction box below is visible in the hotel views.
  f.box(x,y,.057,.719,.369,.087,'light')
  surface(f,['mb-tile',960,640,[311,241,641,240,646,376,304,375]],x,y-.166,.103,.683,.335)
  const u=.481
  f.box(u,base+.691,.146,.516,1.364,.304,0xafa89b)
  f.box(u,base+.753,.302,.479,1.163,.027,0xc3bdb0)
  f.box(u,base+1.38,.157,.534,.049,.336,0xa7a398)
  f.box(u+.154,base+.829,.326,.038,.081,.016,0x635d52)
  for(let i=0;i<5;i++)f.box(u-.044,base+1.131+i*.027,.322,.271,.008,.018,0x777569)
  f.box(1.257,y+.483,.068,.273,.402,.154,0xd6cbb6)
  annaWire(f,[[.06,base+3.71,.088],[.825,base+3.703,.101],
    [1.266,base+3.692,.083],[1.45,base+3.42,.089],
    [1.337,base+3.233,.093],[1.128,base+3.372,.113]],.013,0x574839)
  f.finish()
}
