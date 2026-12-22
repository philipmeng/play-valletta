import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc,crown} from './merchantsStone.js'

// The shallow turn from Sant'Anna onto the steps looks like a cul-de-sac
// from Strait Street. The lane numbers are not a guide to which wall an
// entrance is on. All measurements here follow the actual polygon edges.
const west=261426836,high=261426826,east=261426810,bake=1473549041,elbow=1473549042
const plans={
  [west+'-1']:[[2.123,1.254,.573,2.972],[8.623,1.193,.426,2.715],[14.831,1.52,.574,3.196],
    [19.10,1.031,.446,2.746],[25.38,1.679,.493,2.881],[31.815,1.251,.523,2.836],[38.783,1.371,.562,2.817]],
  [east+'-3']:[[3.285,1.36,.438,2.951],[10.999,1.198,.512,2.761],[17.666,1.4,.415,2.724],
    [23.364,1.116,.523,2.628],[31.508,1.339,.422,2.972],[37.989,1.411,.452,2.776]],
  [high+'-2']:[[2.118,1.224,.512,2.811],[5.807,1.206,.412,2.554],[8.328,1.1,.641,2.498],
    [10.163,.843,.509,2.271],[12.238,.953,.684,1.976],[17.584,1.628,.614,2.887],[20.433,1.235,.452,2.681]],
  [high+'-3']:[[2.287,1.144,.586,2.956],[7.648,1.226,.564,2.741],[12.285,1.343,.535,3.197],
    [16.073,1.044,.411,2.618],[19.833,1.218,.551,2.931]],
  [bake+'-5']:[[1.911,1.283,.542,2.737],[6.753,1.186,.481,2.856]],
  [elbow+'-2']:[[2.278,1.036,.414,2.536],[5.528,1.292,.431,2.765]],
  [elbow+'-3']:[]
}
for(const key in plans)plans[key]=plans[key].map(([centre,width,depth,height])=>({centre,width,depth,height}))
export function annaCuts(id,edge){return plans[id+'-'+edge]}

const stone='stone',pale='light',aged='dark',iron=0x24282a,coal=0x16191b,silver=0x918f85
const cream=0xdccfae,green=0x26443e,leaf=0x526b3c,blue=0x426578,pine=0x203731
const umber=0x674334,grey=0x626d6d,wine=0x68342a,sage=0x879579,snow=0xede9df
const S=[-1,1],pi=Math.PI
const sign=q=>['an-joseph',651,868,q],night=q=>['an-evening',1370,859,q]
const streetName=sign([264,539,544,532,575,641,249,647])
const rough=sign([346,420,547,394,570,507,333,519])
const projecting=sign([154,576,178,564,175,635,153,647])
const sidePane=night([1034,296,1130,277,1155,398,1060,421])
const apron=night([1068,433,1160,417,1181,504,1092,513])
const darkGlass=night([919,115,995,46,1004,148,938,212])
const muted=night([590,561,607,561,606,584,591,584])

// Fine bars, applied panels, window catches and louvres share a single
// instanced draw per frontage. The wall, cases and reveals stay in the
// normal shadow and limestone batches.
const unit=new T.BoxGeometry(),finishMat=new T.MeshLambertMaterial()
finishMat.name='Sant’Anna timber and ironwork'
function frame(w,face){
  const parts=[]
  const bar=(x,y,z,b,h,t,c,a=0,p=0)=>parts.push([x,y,z,b,h,t,c,a,p])
  function finish(){
    if(!parts.length)return
    const mesh=new T.InstancedMesh(unit,finishMat,parts.length)
    const p=new T.Vector3(),s=new T.Vector3(),q=new T.Quaternion(),e=new T.Euler(),m=new T.Matrix4(),c=new T.Color()
    for(const [i,[u,y,d,b,h,t,col,rz,rx]]of parts.entries()){
      const [x,z]=face.at(u,d)
      q.setFromEuler(e.set(rx,face.yaw,rz,'YXZ'))
      mesh.setMatrixAt(i,m.compose(p.set(x,y,z),q,s.set(b,h,t)))
      mesh.setColorAt(i,c.setHex(col))
    }
    mesh.name='Sant’Anna shutters and fittings';mesh.receiveShadow=mesh.castShadow=true
    mesh.computeBoundingSphere();mesh.matrixAutoUpdate=false;w.scene.add(mesh)
    const {center,radius}=mesh.boundingSphere
    w.tick(()=>{mesh.visible=Math.hypot(center.x-w.camera.position.x,center.z-w.camera.position.z)<radius+117})
  }
  return {...face,w,bar,finish}
}
function rod(f,a,b,r,c=iron,n=6){
  const p=new T.Vector3(...a),v=new T.Vector3(...b).sub(p)
  const g=new T.CylinderGeometry(r,r,v.length(),n,1,true)
  p.addScaledVector(v,.5)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
  f.solid(p.x,p.y,p.z,g,c)
}
function wire(f,pts,r=.011,c=iron,n=10){
  // Assign the tube to its own street block, including on terraces
  // whose coordinates are measured from the city origin.
  const [u,,d]=pts[0]
  const path=new T.CatmullRomCurve3(pts.map(([x,y,z])=>new T.Vector3(x-u,y,z-d)))
  f.solid(u,0,d,new T.TubeGeometry(path,n,r,4,false),c)
}
function rim(f,x,y,d,b,h,t,c,z=.037){
  for(const s of S){
    f.bar(x+b/2*s,y,d,t,h+t,z,c)
    f.bar(x,y+h/2*s,d,b,t,z,c)
  }
}
function bevel(f,x,y,d,b,h,s,c){
  rim(f,x,y,d,b,h,s,coal,.021)
  rim(f,x,y,d+.005,b-.011,h-.011,s*.68,c,.032)
}
function pipe(f,x,y,h,c=0x806150){
  f.column(x,y+h/2,.126,.048,.05,h,c,8)
  for(let j=0;j<h-.29;j+=2.746)f.column(x,y+j+.177,.126,.066,.067,.069,c,8)
  wire(f,[[x,y+.288,.126],[x,y+.137,.126],[x+.076,y+.079,.153],[x+.136,y+.074,.186]],.048,c,6)
}
function lightBox(f,x,y,d){
  f.box(x,y,d,.116,.232,.102,0xe2ded2)
  for(const s of S){
    f.bar(x,y+s*.117,d,.103,.012,.088,0xffdd96)
    f.solid(x,y+.201*s,d-.052,new T.PlaneGeometry(.279,.312),f.w.mats.annaGlow)
  }
}
function fixtures(w){
  if(w.mats.annaNumber)return
  const c=document.createElement('canvas');c.width=256;c.height=166
  const k=c.getContext('2d')
  k.fillStyle='#eee9da';k.fillRect(3,3,250,159)
  k.strokeStyle='#584338';k.lineWidth=7;k.strokeRect(5,5,244,156)
  k.lineWidth=2;k.strokeRect(13,13,228,140)
  k.font='bold italic 118px Georgia';k.fillStyle='#28252a';k.textAlign='center';k.fillText('3',128,123)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  w.mats.annaNumber=new T.MeshStandardMaterial({map,side:T.DoubleSide})
  w.mats.annaNumber.name='St Anne’s no. 3'
  const cone=document.createElement('canvas');cone.width=cone.height=64
  const k2=cone.getContext('2d')
  for(let j=30;j>0;j--){
    k2.beginPath();k2.ellipse(32,32,j*.824,j,0,0,pi*2)
    k2.fillStyle='rgba(255,162,23,.033)';k2.fill()
  }
  const halo=new T.CanvasTexture(cone);halo.colorSpace=T.SRGBColorSpace
  w.mats.annaGlow=new T.MeshBasicMaterial({map:halo,transparent:true,depthWrite:false,opacity:.689,blending:T.AdditiveBlending})
  w.mats.annaGlow.name='Amber light on the door surround'
}
function entry(f,cut,col,r=0,plain=false){
  const {centre:x,width:b,height:h,depth:d}=cut
  const y=f.grade(x),z=-d+.074,H=h-r,cap=y+H
  f.box(x,y+.053,-d/2,b,.108,d+.057,plain?0x363738:'paving')
  f.box(x,y-.065,.068,b+.045,.223,.156,plain?0x373838:aged)
  f.box(x,y+.072+H/2,z-.047,b,H-.102,.084,col)
  rim(f,x,y+H/2,z+.026,b-.078,H-.091,.072,col,.068)
  f.bar(x,y+H/2,z+.031,.018,H-.086,.065,coal)
  if(r){
    const shape=new T.Shape()
    shape.moveTo(-b/2,h)
    for(let j=0;j<=18;j++){
      const a=pi*(1-j/18);shape.lineTo(b/2*Math.cos(a),H+r*Math.sin(a))
    }
    shape.lineTo(b/2,h);shape.closePath()
    f.solid(x,y,-d,new T.ExtrudeGeometry(shape,{depth:d+.067,bevelEnabled:false}),stone)
    f.solid(x,cap,z,new T.CircleGeometry(1,18,0,pi).scale(b/2,r,1),coal)
    arc(f,x,cap,.091,b,r,.104,.191,pale,14)
    for(let j=-3;j<=3;j++)rod(f,[x,cap,z+.068],[x+b*.484*Math.sin(.425*j),cap+r*Math.cos(.425*j),z+.068],.013,silver)
  }
  for(const s of S){
    const u=x+s*b*.244
    for(const [a,t]of [[.207,.243],[.548,.268],[.833,.161]]){
      bevel(f,u,y+.057+H*a,z+.013,b*.357,H*t,plain?.012:.027,col)
    }
    f.ball(u,y+.57*H,z+.051,.045,.044,.044,plain?snow:0xb29662)
    f.box(x+s*(b/2+.086),y+H/2,.071,.164,H,.152,plain?aged:pale)
  }
  f.box(x,cap+.037,r?z+.045:.066,b+.068+(r?0:.409),r?.076:.189,r?.079:.192,r?col:(plain?aged:stone))
  f.bar(x-.25*b,y+.396*H,z+.035,b*.192,.073,.02,plain?ivoryColour:0xb1a081)
  if(!plain)f.box(x-b/2-.198,y+1.473,.109,.083,.158,.077,iron)
  return y
}
const ivoryColour=0xddd3bf
function grate(f,x,y,b,h,style=0){
  f.box(x,y+h/2,.053,b,h,.059,0x252627)
  for(let j=-1;j<=1;j++)f.bar(x+j*.301*b,y+h/2,.113,.026,h,.023,iron)
  if(style){
    const l=Math.hypot(b,h),a=Math.atan2(h,b)
    for(const s of S)f.bar(x,y+h/2,.128,l,.024,.026,iron,s*a)
    for(const s of S)for(const t of S){
      const a=x+s*b*.421,d=y+h*(.5+t*.424)
      wire(f,[[a,d,.129],[a-s*b*.091,d,.129],[a-s*b*.109,d-t*h*.071,.129],[a-s*b*.033,d-t*h*.103,.129]],.011,iron,6)
    }
  }else for(const s of S)f.bar(x,y+h*(.5+s*.219),.127,b,.019,.029,iron)
  for(const s of S){
    f.box(x+s*(b+.075)*.5,y+h*.5,.093,.096,h+.111,.117,stone)
    f.box(x,y+h*(.5+s*.5),.117,b+.177,.088,.179,pale)
  }
}
function sash(f,x,y,b,h,c=green,closed=false,open=false){
  f.box(x,y+h/2,.042,b+.179,h+.119,.073,0x413f34)
  f.box(x,y+h/2,.091,b,h,.044,c)
  if(!closed){
    f.box(x,y+h/2,.131,b-.112,h-.11,.034,open?0x272828:0x414e51)
    if(!open)surface(f,muted,x,y+.066,.155,b-.132,h-.123)
    f.bar(x,y+h/2,.174,.039,h,.05,c)
    for(let j=1;j<4;j++)f.bar(x,y+h*j/4,.172,b,.025,.044,c)
    rim(f,x,y+h/2,.179,b-.087,h-.07,.067,c)
  }else{
    for(let j=1;j<15;j++)f.bar(x,y+.117+(h-.235)*j/15,.167,b-.161,.051,.057,c,0,.574)
    rim(f,x,y+h/2,.179,b-.094,h-.092,.063,c)
    f.bar(x,y+h/2,.191,.067,h,.054,c)
  }
  if(open){
    const a=f.at(x+b/2,.151),d=f.at(x+b*.727,.662)
    f.w.wall(...a,...d,y,h,.061,c)
  }
  for(const s of S)f.box(x+s*(b+.11)/2,y+h/2,.091,.124,h+.197,.129,stone)
  f.box(x,y-.054,.155,b+.318,.118,.262,pale)
  f.box(x,y+h+.099,.113,b+.329,.166,.191,stone)
}
function fan(f,x,y,d=.312){
  f.box(x,y+.289,d,.789,.541,.298,0xd1c9b7)
  f.solid(x-.095,y+.284,d+.155,new T.CircleGeometry(.217,16),0x4f534f)
  for(let j=-4;j<=4;j++)f.bar(x-.095,y+.285+j*.045,d+.157,.463,.014,.023,0xa9a69d)
  f.bar(x+.243,y+.396,d+.156,.159,.052,.021,0x854445)
  wire(f,[[x+.397,y+.268,d],[x+.481,y+.208,d-.038],[x+.471,y+.134,.106]],.029,0xddd4b9,5)
}

export function annaStreet(w,face,id,edge,topOrBays){
  const apertures=annaCuts(id,edge)
  if(!apertures)return false
  fixtures(w)
  const f=frame(w,face)
  let top=topOrBays
  if(Array.isArray(topOrBays)){
    top=id===east?-10.48:id===bake?-8.384:-9.412
    for(const bay of topOrBays)bay.roof=top
  }
  if(id===high&&edge===2)steps(f,apertures,top)
  else if(id===elbow&&edge===3)plainWall(f,top)
  else if(id===high||id===bake||id===elbow)junction(f,id,apertures,top)
  else lane(f,id,apertures,top)
  f.finish()
  return true
}
function rail(f,x,y,b,c=iron,d=.788,scroll=false){
  f.box(x,y-.071,d/2,b+.114,.159,d+.057,stone)
  f.box(x,y+.983,d,b+.086,.058,.057,c)
  for(let i=0,n=Math.ceil(b/.144);i<=n;i++){
    const u=x-b/2+i*b/n
    f.bar(u,y+.509,d,.023,1,.024,c)
    if(scroll&&i<n){
      const a=u+b/n*.5
      wire(f,[[u,y+.948,d],[a,y+.879,d],[u+.024,y+.842,d],[u+.026,y+.881,d]],.012,c,5)
      wire(f,[[u+b/n,y+.948,d],[a,y+.879,d],[u+b/n-.024,y+.842,d],[u+b/n-.026,y+.881,d]],.012,c,5)
    }
  }
  for(const s of S){
    f.bar(x+s*b/2,y+.977,d/2,.043,.044,d,c)
    for(let j=1;j<6;j++)f.bar(x+s*b/2,y+.493,j*d/6,.024,.988,.023,c)
    rod(f,[x+s*b*.427,y-.669,.032],[x+s*b*.427,y-.146,d*.824],.033,c)
  }
  f.bar(x,y+.109,d,b,.041,.041,c)
}
function support(f,x,y,d,c=stone){
  const path=new T.Shape()
  path.moveTo(0,0);path.lineTo(0,-.654)
  path.lineTo(.11,-.654);path.bezierCurveTo(.153,-.229,d-.162,-.461,d-.011,-.091)
  path.lineTo(d,0);path.closePath()
  const g=new T.ExtrudeGeometry(path,{depth:.208,bevelEnabled:false,curveSegments:5})
  g.rotateY(-pi/2);f.solid(x+.104,y,0,g,c)
  f.bar(x,y-.613,.109,.227,.088,.174,0xccbb9a)
}
function casework(f,x,y,b,c,wide=false,tilt=false){
  const h=wide?2.684:2.393,d=wide?.932:.817,z=d-.067
  const H=h-1.287,n=Math.round(b/.647)
  f.box(x,y-.108,d*.456,b+.136,.207,d+.143,stone)
  f.box(x,y-.024,d*.494,b+.182,.085,d+.121,pale)
  const count=wide?5:3
  for(let j=0;j<count;j++)support(f,x+(b-.248)*(j/(count-1)-.5),y-.214,d)
  f.box(x,y+h/2,z/2,b,h,z,c)
  f.box(x,y+.356,z+.016,b,.704,.055,c)
  f.box(x,y+.788+H*.5,z+.029,b-.054,H,.049,0x314044)
  if(c===green||c===pine){
    surface(f,darkGlass,x,y+.792,d-.006,b-.167,H-.031)
    for(let i=0;i<2;i++){
      const B=b*.5-.092
      if(c===green&&wide&&tilt)surface(f,apron,x+(i-.5)*b*.5,y+.081,z+.052,B,.537)
    }
  }
  for(let i=0;i<n;i++){
    const a=x+(i-(n-1)/2)*(b-.088)/n,B=(b-.088)/n
    rim(f,a,y+.358,d+.028,B-.052,.468,.034,c)
    f.bar(a,y+h-.339,d-.016,B-.049,.217,.046,c===cream?0x7c6446:0x253436)
    if(tilt&&i===1)f.bar(a,y+1.72,d+.121,B-.061,.634,.041,c,0,-.553)
  }
  for(let j=0;j<=n;j++)f.bar(x+(j/n-.5)*(b-.089),y+1.488,d+.027,.068,h-.849,.086,c)
  for(const [v,t,breadth]of [[.057,.116,.086],[.706,.069,.149],[h-.478,.059,.091],[h-.109,.159,.144],[h-.01,.058,.267]])
    f.box(x,y+v,(d+breadth*.524)/2,b+breadth,t,d+breadth*.551,c)
  for(const s of S){
    const a=x+s*(b/2+.013)
    f.box(a,y+.763+H/2,d*.508,.04,H,.631,0x586668)
    for(const k of [.087,.867])f.bar(a+s*.013,y+1.094,d*k,.087,h-.435,.062,c)
    for(const k of [.117,.609,h-.453,h-.227])f.bar(a+s*.036,y+k,d*.483,.046,.047,d*.881,c)
    const o=f.slice(0,1)
    o.solid=(_u,Y,_d,g,m)=>{g.rotateY(s*pi/2);f.solid(a+s*.037,Y,d*.472,g,m)}
    surface(o,c===green||c===pine?sidePane:projecting,0,y+.836,0,.546,H-.138)
    if(wide)f.bar(a+s*.027,y+.395,d*.494,.043,.476,.568,c)
  }
  if(wide){
    for(let i=0;i<20;i++)f.bar(x+(i/19-.5)*b,y+h+.033,d-.014,.037,.038,.413,c,0,.076)
    glass(f.w,f,x,y+.771,d+.014,b-.13,H)
  }
}
function pot(f,x,y,d,k=1,tall=false){
  f.column(x,y+.177*k,d,.211*k,.136*k,.354*k,0x88513b,9)
  f.column(x,y+.341*k,d,.233*k,.231*k,.052*k,0xa5634a,10)
  for(let i=0;i<10;i++){
    const a=i*2.403,v=.189*k*Math.sin(a)*1.116,t=.157*k*Math.cos(a)
    const b=.471*k+.172*k*Math.sin(a*.367)+(tall?.372*k:0)
    f.ball(x+v,y+b,d+t,.094*k,.153*k,.115*k,[leaf,0x365333,0x3b572b,0x778841][i%4],5)
    if(tall)rod(f,[x,y+.301*k,d],[x+v,y+b,d+t],.015*k,0x516239,4)
  }
}
function lantern(f,u,h){
  const y=f.grade(u)+h
  f.box(u,y,.104,.124,.621,.132,iron)
  wire(f,[[u,y-.193,.181],[u,y+.117,.373],[u,y+.271,.858],[u,y+.332,1.19]],.029,iron)
  f.box(u,y+.286,1.232,.279,.135,.577,0x4a504b)
  f.ball(u,y+.177,1.223,.132,.094,.235,0xffce70,8)
}

function greenDoor(f,cut){
  const {centre:x,width:b,height:h}=cut,y=entry(f,cut,sage,0,true)
  // Three panels per leaf, ivory ceramic pulls and a slot on the left.
  f.box(x,y+h+.133,.065,b+.678,.249,.209,aged)
  f.box(x,y+h+.129,.186,.192,.142,.042,cream)
  f.solid(x,y+h+.129,.211,new T.PlaneGeometry(.189,.129),'annaNumber')
  f.box(x+b/2-.055,y+1.695,-.193,.077,.174,.086,coal)
  f.ball(x+.091,y+.971,-cut.depth+.124,.021,.022,.028,0xab8545)
  for(const s of S){
    const u=x+s*(b/2+.281)
    f.box(u,y+1.32,.04,.381,2.713,.057,aged)
    lightBox(f,u,y+h-.163,.146)
    f.box(x+s*.361,y+.078,-.156,.718,.041,.353,0x36383d)
  }
  const Y=y+3.827
  sash(f,x,Y,1.27,2.061,sage,false,true)
  rail(f,x,Y,2.546,snow,.823,true)
  fan(f,x-.814,Y+.013,.331)
  lightBox(f,x-.904,Y+1.98,.217)
  f.box(x,Y+2.198,.559,2.866,.073,1.158,0x29513f,0,.159)
  for(let i=0;i<26;i++)f.bar(x+(i-12.5)*.107,Y+2.202,.594,.042,.044,1.135,0x456746,0,.159)
  for(const s of S){
    f.bar(x+s*1.268,Y+2.119,.574,.086,.086,1.163,umber,0,.159)
    rod(f,[x+1.258*s,Y+1.504,.046],[x+s*1.258,Y+2.053,.829],.041,umber)
  }
  for(let i=0;i<5;i++){
    const d=.949+i*.166
    wire(f,[[x-1.252,Y+.973,d],[x,Y+.897,d],[x+1.252,Y+.978,d]],.006,0xc8c5ad,5)
  }
  for(const s of S)f.bar(x+s*1.252,Y+.966,1.236,.042,.051,.903,snow)
  pipe(f,x-1.104,y+.138,7.45,0xc8baa4)
}
function landing(f,cut){
  const {centre:x}=cut,y=entry(f,cut,0x1d4954)
  f.box(x,y+.107,.233,1.093,.079,.374,iron)
  for(const s of S)f.bar(x+s*.434,y+.033,.383,.063,.151,.063,iron)
  const B=cut.width-.157
  f.box(x,y+1.703,-.286,B,1.571,.054,0x30373b)
  f.bar(x,y+1.705,-.235,.071,1.573,.041,0x20434e)
  rim(f,x,y+1.703,-.246,B,1.575,.059,0x1c4b57)
  glass(f.w,f,x,y+.917,-.19,B-.021,1.553)
  f.box(x-.861,y+1.201,.164,.229,.279,.123,0x483a35)
  pot(f,x-.991,f.grade(x-.991),.221,.92,true)
  pot(f,x+.779,f.grade(x+.779),.177,.645)
}
function gate(f){
  // A small wooden gate protects the lower landing alongside the main
  // handrail. Its pickets face downhill, perpendicular to the house.
  const x=8.729,y=f.grade(x)
  for(let i=0;i<6;i++)f.box(x,y+.342,.062+i*.143,.04,.651,.048,0x804c32)
  for(const k of [.14,.553])f.box(x+.025,y+k,.417,.044,.06,.806,0x895035)
  f.w.block(...f.at(x,.416),.059,.797,f.yaw)
  for(const [u,k,d]of [[12.712,.497,.091],[13.371,.698,.094],[13.958,.622,.09],[14.579,.581,.088]]){
    const g=f.grade(u)
    f.box(u,g+.181,d,.569,.473,.326,aged)
    pot(f,u,g+.41,d,k,true)
  }
}

// Looking uphill from the foot of the stairs, the right wall is almost
// unbroken. Square iron grilles interrupt it, rather than doors or shops.
function plainWall(f,top){
  const a=f.grade(f.L)-1.408,H=top-a
  const mat=f.w.mats.stone
  let block=stone
  if(mat?.clone){
    block=mat.clone();block.name='Pointed masonry on the steps'
    block.userData.uvScale=3.375;block.color.setRGB(1.25,1.19,1.242)
  }
  f.box(f.L/2,a+H/2,.035,f.L-.019,H,.036,block)
  crown(f,0,f.L,top,.266)
  for(const [i,u]of [1.678,5.358,9.318,13.373].entries()){
    const g=f.grade(u),y=-21.492
    grate(f,u,i?y:g+1.246,1.015,1.134,1)
    if(i===3)grate(f,u,g+.645,.751,.505)
    if(i===0)grate(f,u,-18.771,.927,1.259,1)
    else{
      const Y=-18.921
      f.box(u,Y+.652,.104,1.001,1.295,.069,0xd7b984)
      rim(f,u,Y+.652,.168,.907,1.214,.063,cream)
      for(const s of S){
        f.box(u+s*.584,Y+.661,.089,.178,1.463,.103,stone)
        bevel(f,u+s*.223,Y+.653,.148,.369,1.068,.011,cream)
      }
      f.box(u,Y+1.407,.129,1.389,.169,.165,pale)
      f.box(u,Y-.061,.139,1.284,.104,.219,stone)
    }
    for(let j=0;j<2;j++)sash(f,u,-15.786+3.167*j,1.015,1.693,j?cream:grey,i%2===1)
  }
  pipe(f,f.L-.363,f.grade(f.L-.373)+.205,H-2.201,0x60594e)
  for(let j=0;j<3;j++){
    const Y=-19.119+j*.05
    wire(f,[[.03,Y,.151],[4.523,Y-.177,.145],[7.18,Y-.111,.208],[12.214,Y+.151,.134],[15.203,Y+.29,.137]],.009,0x594738,16)
  }
  // A very worn grey marking next to the lower rail, kept below the grilles.
  const u=9.111,y=f.grade(u)+.901
  for(let i=0;i<3;i++){
    const a=u+i*.337
    wire(f,[[a,y-.043,.069],[a-.047,y+.312,.067],[a+.043,y+.381,.072],
      [a+.209,y+.124,.065],[a+.162,y-.018,.069],[a+.011,y+.018,.066],[a+.297,y+.095,.066]],.012,0x8c8477,9)
  }
  for(let j=0;j<2;j++){
    pot(f,.279+j*.471,f.grade(.289+j*.471),.151,.651,j===0)
  }
}
function steps(f,cuts,top){
  landing(f,cuts[0])
  greenDoor(f,cuts[1])
  for(let i=2;i<=4;i++){
    const v=cuts[i],u=v.centre,y=entry(f,v,0x648295)
    const h=v.height
    for(const s of S)f.box(u+s*(v.width+.027)/2,y+h/2,.134,.057,h,.114,0xb6d0d5)
    f.box(u,y+h-.046,.144,v.width+.079,.113,.127,0xb9d3dc)
    grate(f,u,y+h+.392,v.width-.179,.912)
    if(i!==4){
      f.box(u-.281,y+h+1.687,.173,.231,.343,.149,0xbaafa3)
      f.box(u+.044,y+h+1.624,.144,.259,.208,.143,0x918d85)
    }
  }
  gate(f)
  const end=entry(f,cuts[5],cream),e=cuts[5].centre
  f.box(e,end+2.997,.144,2.292,.267,.291,0xba7942)
  for(const s of S)f.bar(e+s*.265,end+1.173,.009,.031,1.322,.051,iron)
  entry(f,cuts[6],umber,.473)
  for(const x of [.459,7.32,13.122,19.053])pipe(f,x,f.grade(x)+.093,top-f.grade(x)-.379,x===.459?silver:0x846451)
  const y=f.grade(1.392)
  // Hard-edged quoin and the clean incised marble nameplate. The rough
  // areas above and below it are separate patches of the original stone.
  f.box(.517,y+3.221,.071,1.062,7.984,.107,aged)
  const a=.617,Y=y+3.495
  for(let i=0;i<10;i++){
    const h=Y-1.882+.383*i
    f.box(.538,h,.116,1.117,.366,.134,stone)
    if(i>2&&i<9)surface(f,rough,.538,h-.177,.197,1.092,.351)
  }
  f.box(a,Y,.206,.947,.371,.068,0xd6cdb6)
  surface(f,streetName,a,Y-.173,.247,.918,.344)
  wire(f,[[.063,Y+1.501,.274],[.689,Y+1.667,.237],[1.221,Y+1.56,.261],[1.574,Y+1.57,.131],[4.618,Y+1.667,.085]],.039,0x302f2e)
  // The rear wall rises behind the limestone stems above the alley.
  for(const u of [1.981,4.884,8.281,11.469,14.681,17.497,20.383]){
    const eastHalf=u<7.311
    const start=eastHalf?-16.702:u<13?-18.206:-18.053
    if(u>13){
      sash(f,u,start,1.147,2.173,cream,false,u===17.497)
      if(u===17.497)rail(f,u,start,1.783,iron,.503)
    }else if(u<3.14){
      sash(f,u,-19.842,1.128,2.275,blue)
      rail(f,u,-19.89,1.619)
    }
    const k=u<13?1:0
    for(let j=0;j<4;j++){
      const level=-14.056+j*3.109
      sash(f,u,level,1.08,j===3?1.596:2.042,j===3?0x8f877b:0xa7a89b,(j+Math.round(u))%5===0)
      if((j===0&&k&&u<5.3)||(j===1&&u===11.469))rail(f,u,level,1.562,iron,.633)
    }
    f.box(u,top-1.563,.072,1.432,1.413,.108,pale)
    f.box(u,top-1.576,.151,1.16,.922,.066,0x3e4c50)
    rim(f,u,top-1.576,.216,1.143,.961,.055,cream)
    f.bar(u,top-1.576,.224,.043,.957,.037,cream)
  }
  // Higher cases above the canopy, looking back from the street corner.
  casework(f,4.884,-16.671,2.496,0xaa8b5c)
  casework(f,8.564,-17.638,2.281,green)
  for(const h of [top-2.691,top-5.813])f.box(f.L/2,h,.084,f.L,.157,.163,pale)
  crown(f,0,f.L,top,.324)
}
function junction(f,id,cuts,roof){
  const right=id===high
  const y=right?-17.689:-18.341
  for(const [i,cut]of cuts.entries()){
    const c=right?[cream,pine,0x5e382b,green,grey][i]:id===bake?[wine,cream][i]:[pine,green][i]
    entry(f,cut,c,(right&&i===2||!right&&i===1)?.534:0)
  }
  if(right){
    // Walking away from Strait, the large pale-green box gives way to
    // two deep green pairs, then an inset row at the head of the stairs.
    for(const [k,x]of [1.176,4.628,9.894,14.631,17.829].entries())
      grate(f,x,f.grade(x)+1.101,k===0?.579:1.042,k===0?.722:1.291,k%2)
    // Looking up the stone flight, the recess between the buildings
    // frames a single bowed railing, an open white shutter and a shallow
    // ochre door head. The timber cases start beyond that sightline.
    sash(f,2.31,y+.104,1.212,2.212,snow,false,true)
    const curve=i=>[2.31+.795*Math.sin(i*1.296),.202+.464*Math.cos(i*1.296)]
    const bow=new T.Shape()
    bow.moveTo(-.788,0)
    for(let j=-7;j<=7;j++){
      const [u,d]=curve(j/7)
      bow.lineTo(u-2.31,d)
      f.bar(u,y+.604,d,.026,1.001,.029,0x514337)
      if(j===7)break
      const [n,h]=curve((j+1)/7)
      rod(f,[u,y+1.102,d],[n,y+1.102,h],.024,0x4b4135)
    }
    bow.lineTo(.788,0);bow.closePath()
    f.solid(2.31,y+.105,0,new T.ExtrudeGeometry(bow,{depth:.136,bevelEnabled:false}).rotateX(pi/2),pale)
    f.box(2.311,y-.863,.158,2.134,.174,.267,0xb68a48)
    sash(f,2.31,y+3.842,1.146,2.041,snow,true)
    sash(f,2.31,y+7.773,1.146,2.041,cream)
    sash(f,2.31,y+11.331,1.146,2.041,grey,true)
    sash(f,2.31,y+14.867,1.146,1.721,grey)
    for(const [x,b,c,t] of [[7.426,3.474,green,1],[12.909,3.638,green,0],[18.279,3.44,0x49623a,1]]){
      casework(f,x,y,b,c,true,t)
      casework(f,x,y+3.656,b-.064,green,true,!t)
      if(x<14)casework(f,x,y+7.308,b-.188,0x344848,false,true)
      else sash(f,x,y+7.644,1.431,2.193,green,true)
      sash(f,x,y+11.148,1.27,2.041,cream)
      sash(f,x,y+14.805,1.135,1.721,grey,true)
    }
    for(const x of [5.164,10.125,15.421,20.871]){
      for(let i=0;i<5;i++)sash(f,x,y+.222+i*3.648,1.011,i===4?1.448:1.964,cream,(i===3&&x>10))
      pipe(f,x-.799,f.grade(x-.799)+.191,roof-f.grade(x-.799)-.563,0x796352)
    }
    for(const h of [y-.598,y+10.694])f.box(f.L*.5,h,.086,f.L,.104,.212,pale)
    crown(f,0,f.L,roof)
  }else if(id===bake){
    grate(f,4.196,f.grade(4.196)+.729,.707,1.678,1)
    grate(f,8.637,f.grade(8.637)+.967,.985,1.281)
    sash(f,2.276,y,1.211,2.329,cream)
    rail(f,3.418,y,5.548,iron,.782)
    casework(f,7.542,y,2.707,cream,true)
    casework(f,2.518,y+3.699,3.619,umber,true)
    sash(f,6.693,y+3.714,1.463,2.097,grey,true)
    sash(f,8.486,y+3.714,1.115,2.097,cream)
    lantern(f,9.136,4.071)
    crown(f,0,f.L,roof)
  }else{
    grate(f,3.894,f.grade(3.894)+.827,1.039,1.091)
    grate(f,7.265,f.grade(7.265)+.906,.723,1.22)
    for(const [x,c]of [[1.81,cream],[5.563,0xb19370]]){
      casework(f,x,y,2.432,c)
      sash(f,x,y+3.751,1.248,2.044,pine)
      rail(f,x,y+3.734,2.095)
    }
    pipe(f,.269,f.grade(.269)+.047,roof-f.grade(.269)-.451)
    crown(f,0,f.L,roof)
  }
}

// The long residential stretch north of the Strait Street crossing.
// Keep each floor level over several openings while the thresholds follow
// the road. The wall across the street changes height at different points.
function lane(f,id,cuts,roof){
  const westFace=id===west
  for(const [j,cut]of cuts.entries()){
    const colors=westFace?[grey,pine,blue,green,umber,0x6b7774,wine]:[green,grey,0x4a392e,umber,blue,pine]
    entry(f,cut,colors[j],(j===2||j===5)?.476:0)
  }
  const screens=westFace?[4.62,6.646,11.791,16.947,21.573,23.491,28.888,34.467,36.239,40.972]:
    [1.623,5.834,8.648,13.631,15.661,20.528,25.619,27.289,29.272,33.989,36.288,40.772]
  for(const [i,u]of screens.entries()){
    const small=i%3===0
    grate(f,u,f.grade(u)+(small?.834:1.072),small?.719:1.071,small?.776:1.288,i%2)
  }
  // Separate joints, mail slots and plumbing are especially apparent
  // where the grade leaves more of the bottom storey exposed.
  const rows=westFace?[
    [0,9.654,-18.168,[2.087,5.393,8.139],'rsg',pine],
    [9.654,20.884,-18.457,[11.953,15.096,18.744],'sgs',grey],
    [20.884,29.687,-19.794,[22.416,25.306,28.251],'srs',green],
    [29.687,42.008,-21.43,[31.873,34.927,38.693],'rss',blue]
  ]:[
    [0,8.597,-21.994,[2.942,6.822],'rs',green],
    [8.597,19.764,-20.615,[10.992,14.293,17.512],'gsg',0x758880],
    [19.764,28.587,-19.916,[21.289,23.883,26.964],'sgs',0xa4774b],
    [28.587,42.011,-18.392,[30.941,34.36,37.111,40.258],'gsrs',0x43605d]
  ]
  for(const [k,[a,b,y,centres,order,paint]]of rows.entries()){
    f.box((a+b)/2,y-.418,.068,b-a,.093,.119,pale)
    const floors=Math.max(2,Math.floor((roof-y-.391)/3.372))
    const stride=(roof-y-.614)/floors
    for(const [i,x]of centres.entries()){
      for(let j=0;j<floors;j++){
        const Y=y+j*stride
        const kind=order[i],cap=j===floors-1
        if(kind==='g'&&!(cap&&j>1)){
          casework(f,x,Y,2.659,j===1&&!westFace?0x6f7569:paint,false,(i+j)%2===0)
        }else{
          const railHere=kind==='r'&&j<2
          sash(f,x,Y+(railHere?0:.253),railHere?1.293:1.113,railHere?2.309:1.926,paint,
            !railHere&&(i+j+k)%3===1,railHere&&j===0)
          if(railHere){
            rail(f,x,Y,1.824,iron,.662)
            if((k+j)%3===0)fan(f,x+.246,Y+.046,.271)
          }
        }
      }
    }
    if(k!==0)pipe(f,a,f.grade(a)+.115,roof-f.grade(a)-.553,k%2?silver:0x845240)
    if(k%2===0){
      const u=centres[0]+1.041,y=f.grade(u)
      f.box(u,y+2.821,.146,.358,.409,.172,0x9c9685)
      f.bar(u,y+2.821,.239,.218,.183,.017,0x7b786f)
      wire(f,[[u,y+2.602,.146],[u-.043,y+2.451,.127],[u-.273,y+2.428,.134],[u-.381,y+2.904,.132]],.017,0x6a6658,6)
    }
  }
  for(let j=0;j<2;j++){
    const A=westFace?-18.901:-22.751,B=westFace?-22.489:-19.301
    wire(f,[[.061,A+.092*j,.143],[6.774,A+.123*j-.211,.146],[13.82,A*.687+B*.313+.083*j,.124],
      [20.41,(A+B)/2+.032*j,.124],[33.582,A*.25+B*.75-.426+.106*j,.147],[f.L-.025,B+.093*j,.113]],.014,0x4f483b,23)
  }
  if(westFace){
    lantern(f,10.675,4.362)
    pot(f,7.462,f.grade(7.462),.169,.897)
    pot(f,8.04,f.grade(8.04),.171,.491)
  }else lantern(f,16.174,4.089)
  crown(f,0,f.L,roof,.33)
}

// Shared fittings for the continuation of this same apartment block.
export {frame as annaFrame,entry as annaDoor,wire as annaWire,pipe as annaPipe,
  fan as annaUnit,grate as annaGrate,rail as annaRail}
