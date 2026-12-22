import * as T from 'three'
import {parked} from './parked.js'
import {annaFrame} from './annaStreet.js'

// OSM 141054723. There is a real opening at the centre of the low wall.
// The open carriage shelter (1433591519) is separate from the car park.
export const apron=[[921.76,128.15],[940.43,152.9],[953.3,151.31],[959.13,150.98],[977.1,150.53],[998.19,128.93]]
const green=0x20433b,steel=0x3c4742,white=0xe1ddce,iron=0x292b28
function wall(w,front,a,b){
  const f=annaFrame(w,front(a,b)),n=Math.ceil(f.L/2.56),step=f.L/n
  w.fence(...a,...b,.374)
  for(let i=0;i<n;i++){
    const x=step*(i+.5),y=f.grade(x)
    f.box(x,y+.331,0,step+.011,1.125,.416,'stone')
    f.box(x,y+.911,0,step+.018,.104,.469,'light')
    for(const v of [1.071,1.985])f.bar(x,y+v,0,step,.044,.049,green)
    for(let j=0;j<16;j++){
      const u=(i+j/16)*step
      f.bar(u,y+1.499,0,j?.022:.053,1.164,j?.023:.059,green)
      if(!j)f.ball(u,y+2.123,0,.07,.074,.07,green,6)
    }
  }
  for(const x of [0,f.L]){
    const y=f.grade(x)
    f.box(x,y+.934,0,.301,2.266,.471,'stone')
    f.box(x,y+2.087,0,.412,.126,.543,'light')
  }
  f.finish()
}
function lamp(w,x,z){
  const y=w.ground(x,z)
  w.block(x,z,.49,.49,0)
  for(const [v,b,t,h]of [[.07,.261,.262,.218],[.502,.143,.226,.74],[.91,.156,.156,.126],
    [2.314,.063,.107,2.901],[3.658,.152,.115,.254],[3.794,.18,.122,.067]])
    w.cyl(x,y+v,z,b,t,h,green,10)
  for(const s of [0,1,2,3]){
    const a=s*Math.PI/2,r=s===3?0:.51
    const X=x+r*Math.cos(a),Z=z+r*Math.sin(a),Y=y+4.028+(s===3?.401:0)
    if(r)w.box((x+X)/2,Y-.279,(z+Z)/2,.652,.061,.061,green,-a,.372)
    w.cyl(X,Y-.126,Z,.12,.05,.353,green,6)
    w.cyl(X,Y+.328,Z,.199,.111,.623,0xffefd2,6)
    w.cyl(X,Y+.712,Z,.052,.251,.194,green,6)
    w.ball(X,Y+.86,Z,.065,.127,.065,green,6)
    for(let j=0;j<6;j++){
      const t=j*Math.PI/3
      w.box(X+.157*Math.cos(t),Y+.329,Z+.157*Math.sin(t),.024,.679,.028,green,-t,-.128)
    }
  }
}
function shelter(w,front,ring){
  const f=annaFrame(w,front(ring[0],ring[1])),mid=f.L/2,roof=f.grade(mid)+3.452
  for(const u of [.128,3.681,7.253,f.L-.128])for(const d of [-.111,-4.263]){
    const p=f.at(u,d),floor=w.ground(...p)
    w.block(...p,.124,.124,f.yaw)
    f.box(u,(roof+floor)/2,d,.092,roof-floor+.103,.093,steel)
    f.box(u,floor+.147,d,.169,.361,.164,'dark')
    f.bar(u,roof-.362,d+(d<-2?.324:-.324),.068,.915,.074,steel,0,d<-2?-.831:.831)
  }
  for(const d of [-.111,-2.174,-4.263])f.bar(mid,roof-.078,d,f.L,.163,.102,iron)
  f.box(mid,roof+.057,-2.188,f.L+.496,.106,4.831,0x59574f)
  for(let j=0;j<80;j++)f.bar(mid+(j-39.5)*.143,roof+.114,-2.189,.046,.067,4.843,steel)
  for(let j=0;j<=9;j++)f.bar(mid+(j-4.5)*1.171,roof-.078,-2.201,.063,.109,4.696,iron)
  // Paint under the open roof follows the road camber.
  for(const u of [0,3.634,7.295,f.L]){
    const g=new T.PlaneGeometry(.079,4.5,1,16),p=g.attributes.position
    for(let j=0;j<p.count;j++){
      const [x,z]=f.at(u+p.getX(j),-2.192-p.getY(j))
      p.setXYZ(j,x,w.ground(x,z)+.018,z)
    }
    g.computeVertexNormals();w.mesh(g,white,0,0,0)
  }
  f.finish()
}
export function evansCourt(w,front,ring){
  for(const i of [0,1,3,4])wall(w,front,apron[i],apron[i+1])
  shelter(w,front,ring)
  lamp(w,945.31,154.32);lamp(w,973.718,153.855)
  for(const [x,z,a,c]of [[939.61,132.79,1.553,0xb6b9b6],[942.36,132.73,1.574,0x262b2f],
    [947.53,132.85,-1.531,0xd0ccc4],[963.987,132.967,1.524,0x365a72],
    [969.138,132.823,1.552,0xe3dfda],[972.044,133.16,1.491,0x9d3936],
    [965.232,147.05,-1.587,0x646569],[968.168,147.003,1.603,0xc1bbb4]])
    parked(w,x,z,a,c)
}

