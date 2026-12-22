import * as T from 'three'
import {terraceEdge} from './josephGrade.js'
import {parked} from './parked.js'
import {curtainLine} from './fossaGrade.js'
import {roadHeight} from './route.js'

// Way 319289178 and the two arms of 319289181. The stair counts are
// inferred from the DTM. The return crosses a flat landing just 1.7 m wide.
// Endpoints are distances north of the local x-axis and the two wall faces.
export const fossaFlights=[
  [9.16,45.65,50,902.72,911.1,903.39,912.16],
  [10.25,29.75,38,942.94,948.43,943.38,949.55],
  [33.18,48.16,20,938.09,944.12,938.22,944.04]
]
// Individual slab samples from the shadowed foreground of Furtschegger's
// 2015 photo. Vary the scale and alternate joints, keeping the limestone
// grain lengthwise. These are texture samples, not measured riser heights.
const flags=[
  [242,891,326,890,311,924,227,931],[327,889,400,888,401,923,317,928],
  [401,889,481,890,494,922,405,922],[305,859,371,858,363,885,299,887],
  [365,859,447,856,462,881,364,888],[373,816,436,814,443,842,378,845],
  [318,929,404,928,394,972,313,976],[360,833,447,831,449,846,360,849],
  [232,863,295,862,294,887,215,889],[319,817,372,816,373,831,322,831]
]
export function fossaStreets(w){
  for(const [a,b,count,l,r,u,v] of fossaFlights){
    const p=[],idx=[],uv=[]
    function face(A,B,C,D,sample){
      const n=p.length/3
      p.push(...A,...B,...C,...D)
      for(let i=0;i<8;i+=2)uv.push(sample[i]/679,1-sample[i+1]/986)
      idx.push(n,n+1,n+2,n,n+2,n+3)
    }
    // Stone flags overlap the continuous steering surface. Each nosing
    // is chamfered and the end joints alternate across the width of a step.
    for(let i=0;i<count;i++){
      const z=-a-(b-a)*i/count,d=(b-a)/count,t=(i+.5)/count
      const left=l+t*(u-l)+.036,right=r+t*(v-r)-.036
      let x=left
      for(let j=0;x<right-.001;j++){
        const end=Math.min(right,x+(i%2&&j===0?.59:1.11+.13*Math.sin(17*i+8*j)))
        const gap=right-end<.36?right:end
        const tile=flags[Math.floor((.5+.499*Math.sin(i*76.12+j*22.67))*flags.length)]
        const edge=[332,851,414,849,415,855,332,857],riser=[262,891,319,890,319,909,256,909]
        const side=X=>{
          const h=roadHeight(X,z)+.023,low=roadHeight(X,z-d)
          const front=Math.min(h-.005,low+.188)
          return [[X,h,z],[X,front,z-d+.027],[X,front-.013,z-d],[X,low-.061,z-d],[X,h-.054,z]]
        }
        // Bed a 9 mm mortar strip into each joint. The photographed
        // stones must still support a foot or ray centred on the seam.
        const L=side(x),R=side(gap-.009)
        const lower=a=>[a[0],a[1]-.007,a[2]]
        const B=side(gap),joint=[367,880,369,880,369,889,367,889]
        face(lower(R[0]),lower(B[0]),lower(B[1]),lower(R[1]),joint)
        face(lower(R[1]),lower(B[1]),lower(B[2]),lower(R[2]),joint)
        face(R[2],B[2],B[3],R[3],joint)
        face(L[0],R[0],R[1],L[1],tile)
        face(L[1],R[1],R[2],L[2],edge)
        face(L[2],R[2],R[3],L[3],riser)
        face(R[0],R[1],R[3],R[4],riser);face(L[4],L[3],L[1],L[0],riser)
        x=gap
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(idx);g.computeVertexNormals()
    w.mesh(g,'fn-treads')
  }

  // Il-Fossa runs below St Sebastian Street. Retain the drop, leave the
  // separate road along the foot of the masonry open for its whole length.
  upperRoad(w)
  const line=x=>[x,curtainLine(x)]
  for(let x=796;x<terraceEdge[0][0];x+=2){
    const [a,b]=line(x),[c,d]=line(Math.min(x+2,terraceEdge[0][0])),z=curtainLine(x+1)
    const top=roadHeight(x+1,z-1.05),foot=roadHeight(x+1,z+1.04)
    if(top<foot+.4)continue
    w.wall(a,b,c,d,foot-1.85,top-foot+2.56,1.35,'rough')
    w.wall(a,b,c,d,top+.66,.193,1.48,'light')
    w.wall(a,b,c,d,top-.29,.212,1.415,'stone')
    if(x%8===0){
      w.box(x+.064,top-.667,b+.709,.167,.305,.167,'dark')
      w.box(x+.064,top-.668,b+.8,.104,.237,.021,0x2c2822)
    }
    w.fence(a,b,c,d,1.365)
  }
}

// The two carriageways on St Sebastian Street are separated by short
// beds of clipped shrubs. The 2017 view looks over the verge and the
// parking strip. Keep a pedestrian path along the entire high parapet.
function upperRoad(w){
  const yaw=Math.atan(.046),island=x=>-85.921-.0298*(x-883)
  for(const [x,paint] of [[858.69,0xa8b2ac],[867.66,0x474b52],[873.38,0x9eaaaf],
    [883.87,0x9f2825],[894.54,0xd4d2c9],[914.22,0x35404b],[939.71,0xd9d4c8]]){
    const z=curtainLine(x)-3.169
    parked(w,x,z,yaw+(x>910?.062:0),paint)
  }
  for(const x of [851.21,855.99,861.39,865.127,870.52,875.905,881.29,886.672,
    892.054,897.436,902.53,907.413,911.76,917.18,922.16]){
    const z=curtainLine(x)-3.09
    w.box(x,roadHeight(x,z)+.011,z,.09,.015,1.99,0xd3cfc2,yaw)
  }
  // Short, pointed leaves with alternating sunlit and shaded surfaces.
  const points=[],colours=[],indices=[],colour=new T.Color()
  function leaf(a,b,c,d,tint){
    const n=points.length/3
    points.push(...a,...b,...c,...d)
    indices.push(n,n+1,n+2,n,n+2,n+3)
    for(let i=0;i<4;i++)colours.push(...colour.setHex(tint).multiplyScalar(i===0?.39:i===2?1:.78).toArray())
  }
  for(const [start,end]of [[844,866],[868.62,879.3],[882.42,909.1],[913.12,929.29]]){
    const n=Math.ceil(end-start),span=(end-start)/n
    w.fence(start,island(start),end,island(end),1.27)
    for(let i=0;i<n;i++){
      const x=start+span*(i+.5),z=island(x),y=roadHeight(x,z)
      w.box(x,y+.039,z,span+.012,.18,1.182,0x6b5441,.03)
      for(const s of [-1,1])w.box(x,y+.073,z+s*.61,span,.208,.128,i%3===2?0x974633:0xd6ccaf,.03)
      if(!i||i===n-1)w.box(i?end:start,y+.077,z,.127,.21,1.32,0xdbcfb9,.03)
      if(i<1||i%4===3||i===n-1)continue
      w.cyl(x,y+.403,z,.035,.063,.584,0x62482e,6)
      for(let j=0;j<7;j++){
        const a=j*2.399+x,t=.132*Math.sqrt(j)
        w.ball(x+Math.cos(a)*t,y+.74+.106*Math.sin(2*a),z+Math.sin(a)*t,.452,.282,.323,
          [0x2a4022,0x364e25,0x475c32][j%3],6)
      }
      for(let j=0;j<173;j++){
        const a=j*2.39996+z,l=.14+.86*((j*71)%173)/173,c=Math.cos(a),s=Math.sin(a)
        const X=x+l*c*.662,Z=z+l*s*.555,Y=y+1.11-.27*l*l+.092*Math.cos(j*37.1)
        leaf([X-.068*c,Y-.138,Z-.068*s],[X-.036*s,Y-.055,Z+.036*c],
          [X+.132*c,Y+.064,Z+.132*s],[X+.036*s,Y-.072,Z-.036*c],
          [0x516727,0x496331,0x667f41,0x809642,0x344923][j%5])
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colours,3))
  g.setIndex(indices);g.computeVertexNormals()
  const foliage=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  foliage.name='French Curtain · clipped shrubs'
  w.mesh(g,foliage)
}
