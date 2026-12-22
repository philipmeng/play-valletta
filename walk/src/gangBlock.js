import {masonry} from './melitaDescent.js'
import {luciaWest,luciaWestCuts,luciaWestRoofs} from './luciaWest.js'
import {luciaEastCuts,luciaEastRoofs} from './luciaEast.js'
import {paulGang,paulGangCuts,paulGangSide,paulGangSideCuts} from './paulGang.js'
import {paulHotel,paulHotelCuts,paulHotelSide,paulHotelSideCuts} from './paulHotel.js'
import {paulArkaCuts} from './paulArka.js'
import {luciaCuts} from './luciaSteps.js'
import {saintPaulCuts,saintPaulSideCuts} from './saintPaulCorner.js'

export const jasonsSpan=6.297
const length=Math.hypot(46.98,.84)
export const jasonsCuts=[[length-3.809,3.174,.454,3.082],[length-1.41,1.289,.39,3.082]]
export const cadenaCuts=[[2.282,2.468,2.614,3.183],[5.136,1.946,1.449,3.158]]
const west=[...paulHotelSideCuts,...luciaWestCuts],east=[...luciaEastCuts,...saintPaulSideCuts]
const north=[...paulGangCuts,...paulHotelCuts]
export const gangNorthRoofs=[[0,12.96,10.38],[12.96,17.12,12.84],[17.12,26.53,11.04],
  [26.53,38.52,10.35],[38.52,45.24,8.25],[45.24,51.46,7.76],[51.46,62.32,9.78],
  [62.32,73.18,7.45],[73.18,Math.hypot(79.78,1.64),10.66]]
export const gangSouthRoofs=[[0,13.72,10.22],[13.72,24.51,8.13],[24.51,28.89,6.21],
  [28.89,38.28,8.35],[38.28,47.61,8.16],[47.61,57.79,12.25],[57.79,69.04,12.62],
  [69.04,Math.hypot(77.4,1.3),5.67]]
export function gangCuts(id,e){
  if(id===730430042)return [paulGangSideCuts,north,west,cadenaCuts][e]
  if(id==='W6'&&e===3)return paulArkaCuts
  if(id==='W7')return e===5?jasonsCuts:[east,saintPaulCuts][e]
}

// Adjacent plots meet on a common line between the returns. Interpolate
// the seam itself since neither end of this block is quite a right angle.
const seam=([x,z],[p,q],L)=>u=>[x+(p-x)*u/L,z+(q-z)*u/L]
const portion=(cuts,a,b)=>cuts.filter(([x])=>x>=a&&x<b)
export function gangShell(w,ring,face,top,bottom,shell,returns,mass){
  const john=face(0),f=face(1),lucia=face(2)
  const start=john.at(42.4),end=lucia.at(8.4),rear=seam(start,end,f.L)
  // A lower band of roofs along St Lucia sits in front of the taller
  // rooms facing Merchants. Join to the hotel at its actual party wall.
  const inner=rear(f.L-6.297),corner=face(3).at(6.297)
  const back=seam(inner,corner,lucia.L-8.4)
  mass(w,[ring[0],start,inner,corner],bottom,top,shell,ring)
  for(const [l,r,h]of luciaWestRoofs){
    const cuts=portion(luciaWestCuts,l,r)
    const turn=r===luciaWestRoofs.at(-1)[1]?returns(face(3),cadenaCuts,h):[]
    mass(w,[lucia.at(l),...returns(lucia,cuts,h),lucia.at(r),...turn,back(r-8.4),back(l-8.4)],bottom,h,shell,[])
  }
  for(const [a,b,h]of gangNorthRoofs){
    const plot=a===0?[start,...returns(john,paulGangSideCuts,h),ring[1]]:[rear(a),f.at(a)]
    plot.push(...returns(f,portion(north,a,b),h),f.at(b))
    if(b===gangNorthRoofs.at(-1)[1])plot.push(...returns(lucia,paulHotelSideCuts,h))
    mass(w,[...plot,rear(b)],bottom,h,shell,[])
  }
}

export function gangFront(w,f,j,rest){
  if(j===0){rest(f.slice(0,42.4));paulGangSide(w,f)}
  if(j===1){paulGang(w,f);paulHotel(w,f)}
  if(j===2){paulHotelSide(w,f);luciaWest(w,f)}
}

export function gangSouthShell(w,ring,roof,build){
  const john=masonry(w,ring[0],ring[1]),lucia=masonry(w,ring[2],ring[3])
  const f=masonry(w,ring[3],ring[0])
  const side=luciaCuts(342702020,2).map(o=>[o.centre,o.width,o.depth,o.height])
  const start=lucia.at(19.37),end=john.at(5),rear=seam(start,end,gangSouthRoofs.at(-1)[1])
  build([end,ring[1],ring[2],...lucia.reveal(portion(side,0,19.37),roof),start],roof)
  for(const [a,b,h]of gangSouthRoofs){
    const plot=a===0?[start,...lucia.reveal(portion(side,19.37,Infinity),h),ring[3]]:[rear(a),f.at(a)]
    build([...plot,...f.reveal(portion(paulArkaCuts,a,b),h),f.at(b),rear(b)],h)
  }
}

// The wall east of the Baptist faces St Paul Street, backing onto the
// church. Leave the rear wing and Merchants Street at their own height.
export function saintPaulShell(w,ring,roof,build){
  const side=masonry(w,ring[0],ring[1]),f=masonry(w,ring[1],ring[2])
  const start=side.at(44),end=[450.8,start[1]]
  // Take one full bay round the corner at Azzopardi’s. Preserve the
  // wall behind the chapel and fit into the existing rear roof at 44 m.
  const returnWall=masonry(w,ring.at(-1),ring[0])
  const corner=returnWall.at(length-jasonsSpan)
  const back=seam(corner,side.at(44,-3.94),44)
  build([corner,back(44),end,...ring.slice(3)],roof)
  for(const [l,r,h]of luciaEastRoofs){
    const cuts=portion(luciaEastCuts,l,r)
    const turn=l===0?returnWall.reveal(jasonsCuts,h):[]
    build([side.at(l),...side.reveal(cuts,h),side.at(r),back(r),back(l),...turn],h)
  }
  build([start,...side.reveal(saintPaulSideCuts,12.2),ring[1],...f.reveal(saintPaulCuts,12.2),ring[2],end],12.2)
}
