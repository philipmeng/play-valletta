import * as T from 'three'
import {parked} from './parked.js'
import {annaFrame,annaWire} from './annaStreet.js'
import {paulPaving} from './paulPaving.js'

const pi=Math.PI,iron=0x282725,pale='light',stone='stone'
const end=[342.105,174.968],angle=1.874
// Outline of St Peter in Rhododendrites' 70318. Coordinates are in a
// 461-pixel proof of the 1096 × 1478 detail beginning at (225,510).
// Each surface closes behind the folds, so the figure has a profile from
// both streets. Hands, cowl, rock, stem and crossbar are separate volumes.
export function carve(f,y,rows,dx=0,detail){
  const {cx=239,base=556,scale=.00448,depthScale=1,offset=0,key='pn-peter'}=detail??{}
  const N=24,p=[],uv=[],indices=[]
  for(const [j,[row,l,r,radius,depth=0]]of rows.entries()){
    for(let i=0;i<=N;i++){
      const a=2*pi*i/N-pi,u=(l+r)/2+(r-l)/2*Math.sin(a)
      const fold=(.012*Math.cos(10*a+j*.25)+.007*Math.cos(a*6-j*.18))*Math.min(1,radius*9)
      p.push(dx+(u-cx)*scale,(base-row)*scale,offset+(depth+(radius+fold)*Math.cos(a))*depthScale)
      if(detail)uv.push(u/detail.width,1-row/detail.height)
      else uv.push((225+u*1096/461)/4182,1-(510+row*1478/622)/2779)
      if(i&&j){
        const k=p.length/3-1
        indices.push(k-N-2,k-N-1,k-1,k-1,k-N-1,k)
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeVertexNormals()
  f.solid(0,y,0,g,key)
}
function alcantara(w,street){
  const [x,z]=end,c=Math.cos(angle),s=Math.sin(angle)
  const at=u=>[x+.292*s+u*c,z+.292*c-u*s]
  const f=street(at(0),at(1)),y=w.ground(x,z)
  w.block(x,z,1.263,1.318,angle)
  for(const [v,t,r,R,m]of [[.083,.33,.69,.755,'dark'],[.295,.112,.683,.712,stone],
    [1.176,1.674,.612,.669,pale],[2.046,.086,.632,.61,stone],[2.139,.106,.714,.63,pale],
    [2.24,.12,.772,.726,stone],[2.334,.074,.783,.791,pale],[2.412,.08,.68,.716,stone]])
    w.cyl(x,y+v,z,r,R,t,m,32)
  for(let i=-3;i<=2;i++){
    const a=angle+i*pi/3
    w.box(x+.614*Math.sin(a),y+1.213,z+.614*Math.cos(a),.506,1.377,.041,stone,a)
    w.box(x+.643*Math.sin(a),y+1.213,z+.643*Math.cos(a),.456,1.309,.03,pale,a)
  }
  const v=y+2.444
  carve(f,v,[[556,109,378,.32],[531,102,386,.37],[508,112,379,.337],[481,127,347,.348],
    [453,136,337,.332],[405,159,323,.314],[377,156,316,.297],[327,159,313,.294],
    [281,169,299,.279],[238,184,287,.258],[211,175,294,.229],[190,171,279,.223],
    [167,173,277,.205],[136,181,271,.198],[108,185,239,.167],[106,193,222,.116]])
  carve(f,v,[[159,233,248,.041],[138,218,264,.098],[122,204,276,.135],[111,202,280,.138],
    [103,204,284,.141],[96,204,277,.136],[84,212,276,.119],[71,217,269,.097],[60,230,254,.051],[57,236,245,.014]])
  carve(f,v,[[484,112,130,.031],[456,104,153,.118],[399,113,173,.17],[348,100,176,.189],
    [282,132,178,.146],[235,137,176,.107],[201,143,186,.09],[196,158,188,.067]])
  carve(f,v,[[308,159,172,.027,.163],[285,146,180,.064,.196],[223,136,190,.087,.218],
    [207,126,182,.088,.227],[186,129,160,.052,.267],[171,128,137,.02,.283]])
  carve(f,v,[[376,332,350,.043],[335,292,355,.093],[292,287,343,.137],[267,285,355,.152],
    [229,298,348,.098],[208,327,349,.051],[182,332,345,.047],[169,337,341,.019]])
  carve(f,v,[[523,268,358,.109,.094],[490,245,381,.194,.159],[450,264,392,.228,.181],
    [411,277,379,.209,.19],[380,306,361,.146,.14],[365,312,332,.053,.115]])
  const cross='light'
  f.box(.602,v+1.532,.09,.066,1.706,.072,cross,-.086)
  f.box(.648,v+2.045,.091,.53,.077,.073,cross,.28)
  // Tilt the nimbus towards the viewer below, leaving the face in front.
  const halo=(g,u=0,t=0)=>f.solid(-.092,v+2.306,-.106,g.translate(u,t,0).rotateX(.498).rotateY(.173),iron)
  halo(new T.TorusGeometry(.227,.018,7,36))
  for(let j=0;j<8;j++){
    const a=j*pi/4
    halo(new T.TorusGeometry(.062,.011,5,13),.165*Math.cos(a),.165*Math.sin(a))
  }
  annaWire(f,[[.198,v+1.443,.126],[.341,v+1.422,.118],[.568,v+1.434,.104]],.009,iron)
}

export const paulParking=[ [262.6,0x34414c],[280.66,0xaba599],[292.9,0x343335],
  [304.59,0xe1ded3],[319.3,0x783b34],[328.42,0x353f40] ]
export function paulStreet(w,street){
  paulPaving(w)
  alcantara(w,street)
  const f=annaFrame(w,street([249.62,166.77],[340.24,164.81]))
  for(const [x,c]of paulParking)parked(w,...f.at(x-249.62,2.241),f.yaw,c)
  for(const x of [21.6,44.7,68.1,89.3]){
    const v=f.grade(x)+7.462
    annaWire(f,[[x,v,.264],[x+.063,v-.491,3.36],[x+.218,v-.648,5.488],
      [x+.377,v-.538,7.263],[x+.529,v-.141,10.286]],.012,iron)
    f.column(x+.218,v-.843,5.488,.017,.019,.412,iron)
    f.column(x+.218,v-1.111,5.488,.049,.292,.154,0x403e36,16)
    f.column(x+.218,v-1.192,5.488,.312,.312,.039,iron,16)
    f.ball(x+.218,v-1.227,5.488,.193,.098,.193,0xe7d9bd)
  }
  f.finish()
}
