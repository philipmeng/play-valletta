// The present Marsamxett road tunnel is a widened post-war crossing.
// The visible parapets are obstacles on Great Siege Road only. The bore
// constrains the lower player via the same half-width used by passage.js.
import * as T from 'three'
import {markAt as at,markStart as A,markEnd as B,markHalfWidth as R,markTop as H,
  markRim as P,markFloor as floor,markBank as bank,markApproach as west} from './stMarkGrade.js'

const pale='light',stone='stone',aged='dark',asphalt='street'
const rail=0x444641,cream=0xd5ceaf,drain=0x363938,oldJoint=0x95856a,sides=[-1,1]
const yaw=-Math.atan2(at(1)[1]-at(0)[1],at(1)[0]-at(0)[0])
const centre=v=>8.083+.431*v
export function stMarkBridge(w){
  function box(u,y,v,l,h,b,col,tilt=0){
    const [x,z]=at(u,v)
    w.box(x,y,z,l,h,b,col,yaw,tilt)
  }
  function beam(a,b,y,h,t,col){
    w.wall(...at(...a),...at(...b),y,h,t,col)
  }
  function fence(a,b,t,upper=false){
    w.fence(...at(...a),...at(...b),t)
    const item=w.colliders?.at(-1)
    if(item){item.markBridge=true;if(upper)item.sallyUpper=true}
  }
  // A ruled ribbon in the bridge frame. Rows can slope and turn in plan.
  function strip(rows,col){
    const pos=[],index=[]
    for(const [i,row] of rows.entries()){
      for(const [u,h,v] of row)pos.push(u,h,v)
      const j=2*i
      if(i)index.push(j-2,j-1,j,j,j-1,j+1)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(index);g.computeVertexNormals()
    const [x,z]=at(0)
    w.mesh(g,col,x,0,z,yaw)
  }
  const mid=(A+B)/2,l=B-A
  const rise=-Math.atan(.1004),run=(a,b,y,v,t,h,m)=>{
    const u=(a+b)/2
    box(u,floor(u)+y,v,(b-a)/Math.cos(rise),h,t,m,rise)
  }
  // Flat reinforced slab and chamfered shoulders, rather than the high
  // circular vault of the English Curtain. The floor falls away under it.
  box(mid,H-.174,0,l,.348,2*P,'paving')
  box(mid,H-.384,0,l,.083,R*2+.034,0x918574)
  for(const s of sides){
    const v=s*(R+P)/2
    box(mid,H-3.322,v,l,6.291,P-R,aged)
    const shape=new T.Shape([new T.Vector2(s*R,H-.378),new T.Vector2(s*(R-.534),H-.378),
      new T.Vector2(s*R,H-.942)])
    const g=new T.ExtrudeGeometry(shape,{depth:l,bevelEnabled:false}).rotateY(-Math.PI/2)
    const [x,z]=at(B)
    w.mesh(g,stone,x,0,z,yaw)
    // Footway kerbs and drainage run nearly flush to the lower roadway.
    run(A-.654,B+.694,.023,s*(R-.336),.673,.065,'paving')
    run(A-.654,B+.694,.036,s*(R-.684),.091,.104,pale)
    run(A-.675,B+.743,.018,s*(R-.828),.051,.018,0xc2a254)
    run(A+.025,B-.025,.443,s*(R-.024),.062,.788,stone)
    run(A+.025,B-.025,.851,s*(R-.035),.091,.047,pale)
    for(const h of [1.586,1.687])run(A+.201,B-.201,h,s*(R-.044),.063,.044,rail)
    for(let j=0;j<10;j++){
      const u=A+.284+(l-.568)*j/9
      box(u,floor(u)+1.634,s*(R-.055),.047,.198,.078,drain)
      box(u,floor(u)+.708,s*(R-.046),.133,.036,.017,j%2?cream:0xb78439)
    }
  }
  for(let j=0;j<7;j++){
    const u=A+.612+j*(l-1.224)/6
    box(u,H-.499,0,.101,.153,2*R-.763,0x756c5d)
    if(j%2){
      box(u,H-.617,0,.326,.139,1.353,rail)
      box(u,H-.699,0,.237,.051,1.231,0xffe8b5)
      for(const z of [-.699,.699])box(u,H-.608,z,.412,.158,.073,0x4c4a40)
    }
  }
  // The road across the top is oblique to the axis of St Mark. The
  // original street continues in the shared terrain at either margin.
  const span=[-P,P]
  strip(span.map(v=>[[centre(v)-3.337,H+.009,v],[centre(v)+3.337,H+.009,v]]),asphalt)
  for(const s of sides){
    const line=span.map(v=>[centre(v)+s*3.368,v])
    beam(...line,H+.005,.053,.115,pale)
    beam(...span.map(v=>[centre(v)+s*3.173,v]),H+.012,.013,.054,0xdbb756)
  }
  for(let j=0;j<=4;j++){
    const v=-P+.663+j*1.462
    beam(...[-.336,.336].map(t=>[centre(v+t),v+t]),H+.013,.011,.082,cream)
  }
  for(const s of sides){
    const u=s<0?A:B,cap=u-s*.253
    // A coping and a narrow pale fascia return over the lower opening.
    fence([cap,-P],[cap,P],.568,true)
    box(cap,H+.383,0,.498,.84,2*P,stone)
    box(cap,H+.847,0,.573,.109,2*P+.031,pale)
    box(cap,H+.152,0,.529,.126,2*P,pale)
    box(u+s*.042,H-.11,0,.164,.312,2*P+.035,pale)
    box(u+s*.031,H-.303,0,.084,.079,2*P,aged)
    for(let k=-3;k<=3;k++)box(cap,H+.839,k*1.026,.599,.139,.033,oldJoint)
    for(const t of sides){
      const p=t*(R+P)*.5,y=floor(u),h=H-y
      box(cap,H+.526,p,.64,1.052,.682,stone)
      box(cap,H+1.081,p,.693,.097,.742,pale)
      box(u+s*.044,(H+y)/2-.162,p,.139,h-.064,P-R,stone)
      for(let j=0;j<4;j++){
        box(u+s*.119,y+.437+j*.324,p,.044,.266,.169,j%2?0xf0e4bf:0x3e3b33)
      }
      box(u+s*.071,y+2.088,p,.073,.328,.303,aged)
    }
  }
  // Side retaining returns along the upper footway by the west mouth.
  // At the east mouth the slope and bend follow the shared grade line.
  for(const s of sides){
    const v=s*3.315
    const side=(a,b,hi,t)=>{
      const y=Math.min(floor(a[0]),floor(b[0]))-3.456
      beam(a,b,y,hi-y,t,aged)
      beam(a,b,hi-.063,.774,t-.048,stone)
      beam(a,b,hi+.711,.131,t+.041,pale)
      fence(a,b,t+.041)
    }
    const n=11
    for(let j=0;j<n;j++){
      const a=west+(A-west)*j/n,b=west+(A-west)*(j+1)/n
      const hi=w.ground(...at((a+b)/2,s*3.653))
      side([a,v],[b,v],hi,.719)
    }
    const count=16
    for(let j=0;j<count;j++){
      const a=s*(3.306+j*.662),b=s*(3.306+(j+1)*.662)
      const outer=(a+b)/2,hi=w.ground(...at(bank(outer)-.551,outer))
      side([bank(a),a],[bank(b),b],hi,.747)
    }
  }
}
