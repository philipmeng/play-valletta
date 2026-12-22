import * as T from 'three'
import {surface} from './storefront.js'
import {parked} from './parked.js'
import {sprigs} from './gardens.js'
import {streetTrees} from './lowerBarrakka.js'

// OSM node 5299896932. Positive local depth faces the seaward parking
// bays. Distances along the row follow the south edge of way 1575025030.
const centre=[347.24,-244.87]
const pale=0xe4ddca,iron=0x373b38,bronze=0x3d4240

function memorial(w,f){
  const y=f.grade(0)
  w.block(...centre,1.12,1.08,f.yaw)
  f.box(0,y+.756,0,1.062,1.671,1.054,'light')
  f.box(0,y+1.598,0,1.086,.043,1.077,'light')
  f.box(0,y+1.744,0,.844,.258,.834,'light')
  // The survey photograph cuts off just above the pavement. End the
  // inscription above the foot instead of stretching it to ground level.
  const panel=(coords,...args)=>surface(f,['md-preti',539,790,coords],...args)
  panel([164,483,352,478,358,786,165,788],0,y+.076,.53,1.062,1.503)
  panel([191,428,334,419,334,470,191,475],0,y+1.617,.421,.844,.254)

  // Profile rings of the bronze from the 8 October 2023 photograph.
  // The shoulders, hair, head and projecting arms have independent
  // cross sections. Only the front receives the photographic projection.
  const scale=.00554
  function casting(rows,depth){
    const front=[],rear=[],uv=[],faces=[],n=20
    for(const [j,[h,a,b,r,bias=0]] of rows.entries()){
      for(let i=0;i<=n;i++){
        const t=Math.PI*(i/n-.5),px=(a+b+(b-a)*Math.sin(t))/2
        const x=(px-286)*scale,v=y+1.877+(420-h)*scale,d=depth+bias
        front.push(x,v,d+Math.cos(t)*r)
        rear.push(x,v,d-Math.cos(t)*r)
        uv.push(px/539,1-h/790)
        const k=front.length/3-1
        if(i&&j)faces.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
      }
    }
    for(const side of [front,rear]){
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(side,3))
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      g.setIndex(side===front?faces:faces.slice().reverse());g.computeVertexNormals()
      f.solid(0,0,0,g,side===front?'md-preti':bronze)
    }
  }
  casting([[422,224,343,.158],[415,212,356,.182],[393,210,358,.188],
    [371,212,354,.18],[338,224,345,.153],[320,239,333,.123],[309,260,314,.088],[306,267,298,0]],-.049)
  casting([[315,248,316,.112],[299,255,313,.123],[279,256,306,.113],
    [261,261,300,.096],[247,265,293,.057],[243,272,289,.026],[243,276,281,0]],-.019)
  casting([[425,214,236,0],[419,208,253,.061],[408,205,272,.077],[396,206,278,.074],
    [387,219,272,.05],[383,232,260,0]],.124)
  casting([[423,350,357,0],[416,334,367,.047],[401,331,371,.068],
    [379,329,364,.081],[366,332,353,.046],[361,339,347,0]],.13)
  const shaft=new T.CylinderGeometry(.022,.016,.742,9).rotateZ(-1.074)
  f.solid(.181,y+2.181,.208,shaft,bronze)
  const palette=new T.SphereGeometry(1,18,9).scale(.297,.036,.145).rotateZ(.71).rotateX(-.32)
  f.solid(.247,y+2.132,.112,palette,bronze)
}

export function mattiaPreti(w,front){
  const f=front(centre,[346.252,-245.026])
  const level=(u,d)=>w.ground(...f.at(u,d))
  memorial(w,f)
  let seed=16519
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const stem=sprigs(w,rand)

  // Slatted timber backs on U-shaped pale stone benches. A central aisle is
  // maintained between the benches and the face of the monument.
  function bench(u,d,turn){
    const a=turn*Math.PI/2,at=(s,t)=>f.at(u+s*Math.cos(a)-t*Math.sin(a),d+t*Math.cos(a)+s*Math.sin(a))
    const frame=front(at(0,0),at(1,0)),y=frame.grade(0)
    for(const s of [-.916,.916]){
      frame.box(s,y+.174,0,.173,.49,.502,pale)
      frame.box(s,y+.653,-.234,.05,.574,.047,pale)
      for(const h of [.581,.732,.887])frame.ball(s,y+h,-.268,.013,.013,.012,iron)
    }
    frame.box(0,y+.414,0,2.071,.113,.508,pale)
    for(let i=0;i<3;i++)frame.box(0,y+.579+i*.154,-.195,2.071,.102,.041,i===1?0x936441:0x795337)
    w.block(...at(0,0),2.033,.486,frame.yaw,.964)
  }
  for(const r of [[-6.22,3,-1],[6.22,3,1],[-6.22,9,-1],[6.22,9,1],
    [-6.22,14.1,-1],[6.22,14.1,1],[0,8.5,2],[0,14.1,2],[-2.8,18,2],[3,18,2]])bench(...r)

  function bed(u,d,width,depth,high){
    const y=level(u,d),h=high?.51:.154
    f.box(u,y+h/2-.18,d,width,h+.294,depth,high?0x998368:'light')
    f.box(u,y+h-.045,d,width+.058,.091,depth+.058,pale)
    f.box(u,y+h+.002,d,width-.217,.017,depth-.217,0x74543c)
    w.block(...f.at(u,d),width,depth,f.yaw,high?0:.713)
    const count=Math.ceil(width*depth*9)
    for(let i=0;i<count;i++){
      const [x,z]=f.at(u+(width-.39)*(rand()-.5),d+(depth-.36)*(rand()-.5))
      const size=high?.27+.243*rand():.64+.268*rand()
      stem(x,y+h+.18,z,size,size*.796,i%2,rand()*6.28,.41*rand(),rand()-.5)
    }
    if(!high)for(let i=.32;i<width;i+=.37){
      const [x,z]=f.at(u-width/2+i,d)
      w.ball(x,y+h+.19,z,.413,.224+.11*rand(),.364,i%2?0x4c5b2c:0x455426,7)
    }
  }
  for(const s of [-1,1]){
    bed(s*5.36,-.095,6.37,.861,false)
    bed(s*7.97,8.42,2.092,10.24,true)
    bed(s*7.88,17.03,2.205,4.096,true)
    bed(s*6.313,20.42,7.99,.947,false)
    const [x,z]=f.at(s*8,7.956)
    const {tree,palm}=streetTrees(w,level(s*8,7.956)+.428,stem,rand)
    palm(x,z,2.325,2.221)
    for(const d of [4.1,12.24,17.01]){
      const [x,z]=f.at(s*8,d)
      tree(x,z,3.338+rand()*.894,1.54+rand()*.51,false)
    }
    for(const d of [1.11,7.07,13.56,19.78]){
      const u=s*6.79,y=level(u,d),x=u-s*.288
      f.column(u,y+1.551,d,.039,.055,3.231,pale)
      f.column(u,y+.181,d,.079,.091,.468,pale)
      f.box(x,y+3.104,d,.702,.092,.281,pale)
      f.box(x,y+3.048,d,.532,.027,.216,0xfff4d0)
      w.block(...f.at(u,d),.127,.127)
    }
  }
  for(const [u,c] of [[-8.67,0xa4adb1],[-3.47,0x354154],[1.75,0xdddcd7],[6.96,0x883b38]]){
    parked(w,...f.at(u,23.206),f.yaw-1.16,c)
  }
  for(const [u,c] of [[-8.21,0xdbddd7],[-4.03,0x384453],[5.08,0xaeafad],[9.19,0x5c2722]]){
    parked(w,...f.at(u,-2.538),f.yaw+.02,c)
  }
}
