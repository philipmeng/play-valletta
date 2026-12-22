import {busStop} from './hospitalLower.js'
import {josephSteps} from './josephSteps.js'
import * as T from 'three'
import {squareCut} from './fortPlan.js'
import {parked} from './parked.js'

// See planning/fort-homes.md. The triangular ditch has its own floor.
// The narrow lay-by stays level with St Sebastian Street above it.
export function buildStElmoSquare(w,front){
  josephSteps(w,front)
  // The two Iermu flags face opposite directions on the split carriageway.
  // The mapped seat and bin are on the Examination Centre pavement.
  busStop(w,998.7,80.23,'Iermu','2392')
  busStop(w,1023.59,91.97,'Iermu','2371')
  const seat=front([996.89,82.597],[996.996,84.677])
  const level=seat.grade(1.04)
  for(const u of [.286,1.792]){
    seat.box(u,level+.21,0,.076,.639,.463,'iron')
    seat.box(u,level+.732,.213,.067,.584,.086,'iron')
  }
  for(let j=0;j<5;j++){
    seat.box(1.04,level+.478,.181-j*.099,2.079,.051,.086,0x8e6644)
    seat.box(1.04,level+.566+j*.093,.173,2.079,.083,.048,0x826345)
  }
  w.fence(...seat.at(0),...seat.at(2.079),.614)
  const binY=w.ground(997.97,78.69)
  w.cyl(997.97,binY+.413,78.69,.246,.21,.84,0x3f5547,15)
  w.cyl(997.97,binY+.84,78.69,.264,.275,.062,'iron',15)
  w.cyl(997.97,binY+.875,78.69,.193,.198,.017,0x262726,15)
  w.block(997.97,78.69,.553,.553)
  const bed=-30.5
  const [x,z]=squareCut[0],shape=new T.Shape(squareCut.map(([X,Z])=>new T.Vector2(X-x,z-Z)))
  const floor=new T.ShapeGeometry(shape).rotateX(-Math.PI/2)
  w.mesh(floor,'rough',x,bed,z)
  for(const [j,a] of squareCut.entries()){
    const b=squareCut[(j+1)%squareCut.length],f=front(a,b)
    const count=Math.ceil(f.L/1.35)
    for(let i=0;i<count;i++){
      const l=i*f.L/count,r=(i+1)*f.L/count,u=(l+r)/2
      const y=f.grade(l),h=f.grade(r),m=(y+h)*.5
      const pitch=Math.atan2(h-y,r-l),span=Math.hypot(r-l,h-y)
      // The coping follows the grade. Vertical seams remain plumb.
      const top=Math.min(y,h)+.56
      f.box(u,(bed+top)/2-.13,-.01,r-l+.009,top-bed+.26,.39,'rough')
      f.box(u,m+.418,0,span+.032,1.296,.447,j===3?'light':'stone',pitch)
      f.box(u,m+1.025,0,span+.035,.076,.473,0x967456,pitch)
      f.box(u,m+1.104,0,span+.021,.112,.509,0xb49774,pitch)
      f.box(u,m+.095,0,span+.041,.167,.502,'dark',pitch)
      if(i%5===0)f.box(l,y+.5,0,.28,1.179,.529,'stone')
    }
    w.fence(...a,...b,.49)
  }
  // Sparse vegetation is visible at the foot of the west wall in the
  // overhead view, against a largely bare limestone floor.
  for(let j=0;j<32;j++){
    const t=(j+.4)/32,s=.44+.38*Math.cos(j*3.07)
    const X=969.31+4.32*t+.52*Math.sin(j*2),Z=-4.55+11.78*t
    w.ball(X,bed+.23,Z,s,.19+.76*s,s*.912,j%3?0x616638:0x8a8552,7)
  }
  // Low wall dividing the small parking apron from the through lane.
  const rail=front([987.4,14.07],[984.97,22.98])
  for(let j=0;j<6;j++){
    const u=(j+.5)*rail.L/6,y=rail.grade(u)
    rail.box(u,y+.447,0,rail.L/6+.009,1.202,.394,'light')
    rail.box(u,y+1.076,0,rail.L/6+.038,.123,.487,0xa68362)
  }
  w.fence(...rail.at(0),...rail.at(rail.L),.43)
  // The red street box and slim steel standards are visible from the fort.
  const y=rail.grade(7.532)
  rail.box(7.532,y+.39,-.31,.135,.8,.13,'iron')
  rail.box(7.532,y+1.018,-.366,.52,.624,.329,0x98302a)
  rail.box(7.532,y+1.345,-.374,.548,.068,.364,0x6e2422)
  rail.box(7.532,y+1.188,-.535,.321,.058,.017,0x251f1b)
  rail.box(7.532,y+.962,-.537,.242,.169,.011,0xe4dcca)
  for(const [X,Z] of [[990.43,6.66],[999.12,-16.34]]){
    const base=w.ground(X,Z)
    w.cyl(X,base+2.868,Z,.037,.071,5.736,0x585958,9)
    w.cyl(X,base+.347,Z,.111,.131,.694,'iron',10)
    w.box(X+.441,base+5.701,Z,.976,.079,.068,0x575b5b)
    w.ball(X+1.05,base+5.653,Z,.339,.113,.213,0x696661,9)
    w.block(X,Z,.26,.26)
  }
  // Vary occupancy, leaving long views across the opening and a clear
  // turning lane. The parked vehicles' paint and models are estimates.
  for(const item of [
    [975.98,-11.71,.374,0x863d39],[983.37,-14.61,Math.PI+.374,0x455158],
    [989.14,-16.86,.374,0xd7d2c4],[994.65, -2.95,1.257,0x909698],
    [998.26,-13.64,1.257,0x394c59],[990.23,11.32,1.257,0xe1dfd1],
    [982.81,20.23,Math.PI-.216,0xc5c9c6],[983.65,16.47,-.245,0x686b6e]
  ])parked(w,...item)
}
