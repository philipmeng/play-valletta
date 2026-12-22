import * as T from 'three'
import {parked} from './parked.js'
import {plant} from './forni.js'
import {terraceEdge,josephFlight,stairZ,upperLevel,laneLevel} from './josephGrade.js'
import {surface} from './storefront.js'

// Reverse side of the houses at the very end of Republic Street. The high
// pavement turns twice round a lower car park. It never becomes a ramp.
const ink=0x202827
function revetment(w,front){
  for(let i=1;i<terraceEdge.length;i++){
    const a=terraceEdge[i-1],b=terraceEdge[i],f=front(a,b)
    const n=Math.ceil(f.L/1.17),step=f.L/n
    for(let j=0;j<n;j++){
      const u=(j+.5)*step,[x,z]=f.at(u)
      const y=upperLevel(x,z),base=laneLevel(x,z)-1.59
      const tilt=Math.atan2(upperLevel(...f.at(u+step/2))-upperLevel(...f.at(u-step/2)),step)
      f.box(u,(y+base)/2,0,step+.02,y-base+.18,.98,'rough')
      f.box(u,y+.33,0,step+.016,1.32,.848,i>3?'light':'stone',tilt)
      f.box(u,y+1.013,0,step-.006,.098,.913,i>3?'light':'dark',tilt)
      f.box(u,y-.268,.441,step+.04,.149,.221,'stone',tilt)
      if(i<=3&&j%6===2){
        f.box(u,y-.418,.504,.171,.239,.218,'dark')
        f.box(u,y-.422,.62,.114,.133,.023,0x3d3322)
      }
    }
    w.fence(...a,...b,1.018)
  }
}
function flight(w){
  const {from,to,steps}=josephFlight,d=(to-from)/steps
  const end=x=>laneLevel(x,stairZ(x))
  // The eased camera surface passes under the nosings. Each step has a
  // rounded lip and independent paving joints, staggered on successive rows.
  const patches=[[320,889,400,888,401,923,317,928],[365,859,447,856,462,881,364,888],
    [318,929,404,928,394,972,313,976],[360,833,447,831,449,846,360,849]]
  for(let j=0;j<steps;j++){
    const x=from+d*(j+.5),y=end(x+d/2)+.011,z=stairZ(x)
    const dz=(j%3-1)*.251
    w.box(x,y-.126,z,d+.003,.224,4.344,'stone')
    w.box(x-d*.5,y-.039,z,.032,.058,4.341,'light')
    let l=-2.172
    for(const [k,r]of [-1.22+dz,-.242+dz,.824+dz,2.172].entries()){
      const c=(l+r)/2
      const top={solid(u,h,v,g,m){
        g.rotateX(-Math.PI/2)
        w.mesh(g,m,x,y,z+c,-Math.PI/2)
      }}
      surface(top,['fn-treads',679,986,patches[(k+j)%4]],0,0,0,r-l-.009,d-.006)
      l=r
    }
  }
  // The dark rail in the photograph follows the stairs, independently
  // of the rectangular white parapet of the lookout above.
  for(const sign of [-1,1]){
    const side=x=>stairZ(x)+sign*1.766
    for(let i=0;i<=8;i++){
      const x=from+(to-from)*i/8,y=end(x)
      w.cyl(x,y+.43,side(x),.026,.036,1.058,ink,8)
      w.cyl(x,y+.093,side(x),.072,.091,.104,'iron',8)
    }
    for(const h of [.444,.965]){
      const pts=[[from-.21,end(from)+h],[from,end(from)+h],[to,end(to)+h],[to+.202,end(to)+h]]
      const path=new T.CurvePath()
      for(let i=1;i<pts.length;i++){
        const vertex=([x,y])=>new T.Vector3(x,y,side(x))
        path.add(new T.LineCurve3(vertex(pts[i-1]),vertex(pts[i])))
      }
      w.mesh(new T.TubeGeometry(path,54,h>.6?.039:.017,7,false),ink)
    }
    w.fence(from,side(from),to,side(to),.118)
  }
}
// Seven pots along the wall in the October 2017 close-up. Keep the
// high paving and planting separate from the way down to the lower road.
function landing(w,front){
  const f=front(terraceEdge[4],terraceEdge[5])
  for(let j=0;j<7;j++)plant(w,f,.696+j*.814,-.894,[1.32,1.139,1.03,1.19,.883,1.119,.981][j])
  const g=front([1012.2,-57.898],[1012.57,-59.64])
  const h=g.grade(.8)
  g.box(.827,h+.324,0,1.712,.899,.656,0xddd5bf)
  g.box(.842,h+.779,0,1.773,.093,.728,'light')
  w.fence(...g.at(0),...g.at(1.68),.721)
  for(let j=0;j<2;j++){
    const u=.409+.831*j
    g.box(u,h+.967,0,.799,.302,.483,0x8c4430)
    g.box(u,h+1.127,0,.861,.062,.518,0xb96242)
    for(let k=0;k<19;k++){
      const t=k*2.399
      g.ball(u+.348*Math.sin(t),h+1.222+.094*Math.cos(k*1.032),.166*Math.cos(t),.124,.266,.095,[0x264526,0x42572b,0x5b713b][k%3],5)
      if(k%4===0)g.ball(u+.295*Math.sin(t),h+1.452,.192*Math.cos(t),.042,.051,.048,0xb43936,5)
    }
  }
}
export const josephParking=[
  [962.77,-61.44,1.648,0xd3cfc2],[965.54,-61.63,1.643,0x434546],
  [971.36,-61.95,-1.494,0x8b2e28],[974.12,-62.226,1.644,0xb9b6aa],
  [976.926,-62.398,-1.476,0x3f535a],[982.302,-62.806,1.646,0x979795],
  [1013.982,-49.781,1.658,0x284f41],[1014.426,-45.334,1.662,0xb4b7ad]
]
export function josephSteps(w,front){
  revetment(w,front)
  flight(w)
  landing(w,front)
  for(const car of josephParking)parked(w,...car)
  for(let j=0;j<10;j++){
    const x=961.367+j*2.796,z=-61.301-.0677*(x-961.367)
    w.box(x,w.ground(x,z)+.011,z,4.68,.014,.075,1.638,0xd8d5c6)
  }
}
