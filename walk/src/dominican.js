import {basilicaFlank} from './dominicFlank.js'
import {pastryShop,pastryDoor} from './jeffs.js'
import * as T from 'three'
import city from './peninsula.json' with {type:'json'}
import {sheet} from './republic.js'
import {glass,surface} from './storefront.js'

// Triq il-Merkanti. Offsets are metres from the mapped street walls.
// An inset has negative depth. Elevations of the larger roofs and cupolas
// follow the 2018 surface grid, independently of the steep pavement.
const stone='stone',pale='light',iron='iron',warm=0xdac39f,cream=0xe9daba,
  shade=0xaf9778,dark=0x2b2420,brown=0x573728,bone=0xd4c7a9,red=0x9e1720
const both=[-1,1],pi=Math.PI
const portal='do-portal',nic='do-nicholas',corner='do-corner',kween='do-kween',row='do-merchants'
const plot=id=>city.lots.find(v=>v[0]===id)[3]
const plate=(w,f)=>{
  const draw=sheet(w,f)
  return (key,q,...rest)=>draw(key,q.map((v,i)=>v*960/(i%2?key===corner?1919:1707:1280)),...rest)
}
// Silhouettes follow the outline of the photographed carving, omitting
// the street, passers-by, sky and connecting areas of blank masonry.
function carving(f,src,points,x,y,d,b,h){
  const X=points.map(v=>v[0]),Y=points.map(v=>v[1])
  const l=Math.min(...X),t=Math.min(...Y),W=Math.max(...X)-l,H=Math.max(...Y)-t
  const g=new T.ShapeGeometry(new T.Shape(points.map(([a,c])=>new T.Vector2(((a-l)/W-.5)*b,(1-(c-t)/H)*h))))
  const {position:p,uv}=g.attributes
  for(let i=0;i<p.count;i++)uv.setXY(i,(l+(p.getX(i)/b+.5)*W)/1280,1-(t+(1-p.getY(i)/h)*H)/1707)
  f.solid(x,y,d,g,src)
}
function bulk(w,ring,lo,hi,m=stone){
  const [x0,z0]=ring[0]
  const s=new T.Shape(ring.map(([x,z])=>new T.Vector2(x-x0,z0-z)))
  w.mesh(new T.ExtrudeGeometry(s,{depth:hi-lo,bevelEnabled:false}).rotateX(-pi/2),m,x0,lo,z0)
}
function stick(f,x,y,d,u,v,z,r,m){
  const a=new T.Vector3(u-x,v-y,z-d)
  const g=new T.CylinderGeometry(r,r,a.length(),5,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),a.normalize()))
  f.solid((x+u)/2,(y+v)/2,(d+z)/2,g,m)
}
function arc(f,x,y,d,r,t,m,span=pi,squash=1){
  const g=new T.TorusGeometry(r,t,r<.22?3:5,r<.22?8:span===pi?12:20,span).scale(1,squash,1)
  f.solid(x,y,d,g,m)
}
function cap(f,x,y,d,b,r,m=dark){
  const s=new T.Shape()
  s.moveTo(-b/2,0);s.absellipse(0,0,b/2,r,pi,0,true,0);s.closePath()
  f.solid(x,y,d,new T.ShapeGeometry(s,8),m)
}
function trim(f,x,y,d,b,h,t=.35){
  for(const [off,ht,reach,m] of [[-.35,.11,.53,shade],[-.19,.2,.7,pale],[-.01,.16,1,warm],[.11,.08,1.12,pale]]){
    f.box(x,y+off*h,d+t*reach/2,b+.024,ht*h,t*reach,m)
  }
}
function pilaster(f,x,lo,hi,b=.64,d=.28,ionic=false){
  f.box(x,(lo+hi)/2,d*.5,b,hi-lo,d,pale)
  for(const [y,h,extra] of [[lo+.4,.8,.11],[lo+.86,.12,.18],[lo+.96,.09,.1],[hi-.41,.35,.04],[hi-.18,.13,.18],[hi-.057,.103,.265]])
    f.box(x,y,(d+.06)*.5,b+extra,h,d+.105,pale)
  if(ionic){
    for(const s of both)arc(f,x+s*b*.38,hi-.38,d+.125,.132,.049,cream,2*pi)
    for(let n=-2;n<=2;n++)f.box(x+n*b*.11,hi-.606,d+.062,.04,.21,.076,warm)
  }
}
function tympanum(f,x,y,d,b,h){
  const s=new T.Shape([[-b/2,0],[b/2,0],[0,h]].map(p=>new T.Vector2(...p)))
  f.solid(x,y,d,new T.ExtrudeGeometry(s,{depth:.19,bevelEnabled:false}),stone)
  f.box(x,y,d+.095,b+.24,.155,.49,pale)
  for(const side of both)f.box(x+side*b*.25,y+h/2,d+.17,Math.hypot(b/2,h)+.17,.165,.49,pale,-side*Math.atan2(h,b/2))
}
const baluster=new T.LatheGeometry([[.067,0],[.097,.308],[.051,.491],[.068,.634]].map(p=>new T.Vector2(...p)),6)
function stoneRail(f,x,y,d,b,count){
  f.box(x,y+.044,d,b,.088,.3,pale)
  f.box(x,y+.77,d,b+.095,.125,.31,warm)
  for(let i=0;i<=count;i++){
    const u=x+(i/count-.5)*(b-.18)
    if(!i||i===count)f.box(u,y+.404,d,.21,.72,.254,pale)
    else{
      f.solid(u,y+.082,d,baluster,pale)
    }
  }
}
function ironRail(f,x,y,d,b,n,ornate=false){
  f.box(x,y+.077,d,b,.042,.042,iron)
  f.box(x,y+.918,d,b+.035,.06,.058,iron)
  for(let j=0;j<=n;j++){
    const u=x+(j/n-.5)*b
    f.box(u,y+.495,d,.026,.948,.026,iron)
    if(j===n||!ornate)continue
    const t=u+b/(2*n)
    f.solid(t,y+.661,d,new T.RingGeometry(.085,.104,10),iron)
    f.solid(t,y+.222,d,new T.RingGeometry(.082,.098,10),iron)
    f.box(t,y+.449,d,.022,.283,.021,iron)
    f.box(u,y+1,d,.082,.082,.035,iron,pi/4)
  }
}
function cross(w,x,y,z,k){
  w.box(x,y+k*.5,z,.105*k,k,.124*k,pale)
  w.box(x,y+k*.64,z,.58*k,.111*k,.124*k,pale)
}

// Ribbed painted shells step up from the masonry drums. The lanterns
// continue above the roof and remain visible from both ends of the street.
function dome(w,front,x,z,r,bottom,spring,rise,lantern,n){
  const angle=2*pi/n,drumH=spring-bottom
  const p=(a,l)=>[x+Math.sin(a)*l,z+Math.cos(a)*l]
  const drum=(y,h,r1,r2,m)=>w.mesh(new T.CylinderGeometry(r1,r2,h,n,1,false,-pi/n),m,x,y,z)
  drum(bottom+drumH/2,drumH,r,r,stone)
  for(const [dy,h,b,m] of [[.12,.31,.04,pale],[.41,.15,.19,warm],[drumH-.55,.19,.12,pale],[drumH-.25,.35,.28,pale],[drumH-.02,.13,.42,warm]])
    drum(bottom+dy,h,r+b,r+b,m)
  const frames=[]
  for(let i=0;i<n;i++){
    const a=angle*i,f=front(p(a-angle/2,r),p(a+angle/2,r)),u=f.L/2
    const h=(drumH-2)*.77,b=Math.min(1.57,f.L*.39)
    f.box(u,bottom+1+h/2,.039,b,h,.125,0x483730)
    const y=bottom+1+h
    cap(f,u,y,.099,b,.72)
    arc(f,u,y,.12,b/2+.084,.102,pale)
    for(const s of both){
      f.box(u+s*(b/2+.08),bottom+1+h/2,.067,.17,h,.21,pale)
      f.box(u+s*f.L*.429,bottom+drumH*.47,.076,.34,drumH-.64,.246,pale)
    }
    if(n===8)plate(w,f)(nic,[750,676,810,671,808,775,748,783],u,bottom+1,.113,b,h*.82,{sx:1,sy:1})
    else for(let j=-1;j<=1;j++)f.box(u+j*b*.28,bottom+1+h*.5,.121,.067,h,.052,cream)
    frames.push(a)
  }
  const k=lantern/r,apex=Math.acos(k)
  const shell=new T.SphereGeometry(r,n*3,9,0,2*pi,pi/2-apex,apex).scale(1,rise/r,1)
  w.mesh(shell,0xb76e59,x,spring,z)
  for(const angle0 of frames){
    const curve=new T.CatmullRomCurve3(Array.from({length:7},(_,i)=>{
      const t=apex*i/6,[a,b]=p(angle0-angle/2,r*Math.cos(t))
      return new T.Vector3(a-x,rise*Math.sin(t),b-z)
    }))
    w.mesh(new T.TubeGeometry(curve,9,.092,5),warm,x,spring,z)
  }
  const y=spring+rise*Math.sin(apex),h=2.84
  drum(y+.11,.28,lantern+.18,lantern+.38,pale)
  drum(y+h/2,h,lantern,lantern,stone)
  for(let j=0;j<n;j++){
    const a=j*angle,f=front(p(a-angle/2,lantern),p(a+angle/2,lantern)),u=f.L/2
    f.box(u,y+1.4,.035,f.L*.56,1.79,.094,dark)
    f.box(u,y+1.4,.12,.051,1.81,.073,bone)
    f.box(u,y+1.36,.108,f.L*.58,.052,.04,bone)
  }
  drum(y+h,.31,lantern+.22,lantern+.14,pale)
  w.ball(x,y+h+.1,z,lantern,.78,lantern,stone,12)
  cross(w,x,y+h+.84,z,1.24)
}

function belfry(w,front,f,u,top){
  // The tower is hollow on all four sides. The rope beam and bell can
  // be seen through the masonry instead of being printed in a black arch.
  const b=5.39,d=-3.77,h=6.92
  const ring=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([s,t])=>f.at(u+s*b/2,d+t*b/2))
  for(const [dy,a,t,m] of [[-1.62,b,3.23,stone],[-3.17,b+.26,.19,pale],[-.23,b+.19,.21,pale],[0,b+.48,.22,warm],[.234,b+.12,.26,stone],[h-.61,b,.72,stone],[h-.25,b+.19,.15,pale],[h-.045,b+.52,.24,warm],[h+.22,b+.1,.34,stone]])
    f.box(u,top+dy,d,a,t,a,m)
  for(const s of both)for(const t of both){
    f.box(u+s*2.09,top+h/2,d+t*2.09,1.211,h,1.211,stone)
    f.column(u+s*2.418,top+h+.718,d+t*2.418,.096,.226,.824,pale,7)
  }
  const archway=new T.Shape()
  archway.moveTo(-1.475,0);archway.absarc(0,0,1.475,pi,0,true)
  archway.lineTo(1.475,1.83);archway.lineTo(-1.475,1.83);archway.closePath()
  const masonry=new T.ExtrudeGeometry(archway,{depth:.69,bevelEnabled:false,curveSegments:6})
  for(let j=0;j<4;j++){
    const g=front(ring[j],ring[(j+1)%4]),x=b/2
    g.solid(x,top+4.535,-.68,masonry,stone)
    for(const s of both)pilaster(g,x+s*2.09,top+.4,top+h-.64,.58,.139,true)
    arc(g,x,top+4.535,.047,1.559,.117,pale)
    g.box(x,top+6.096,.097,.316,.41,.238,pale)
    stoneRail(g,x,top+.359,.011,3.13,10)
    if(j%2===0)stoneRail(g,x,top+h+.31,-.111,4.69,14)
  }
  f.box(u,top+4.53,d,.253,.273,b,iron)
  f.box(u,top+4.53,d,b,.268,.254,iron)
  f.column(u,top+3.785,d,.311,.749,1.31,0x42514a,12)
  f.column(u,top+3.095,d,.741,.921,.234,0x46564d,12)
  f.ball(u,top+2.934,d,.138,.237,.138,iron)
  arc(f,u,top-1.55,d+b*.5+.054,1.063,.09,pale,pi*2)
}

// Profiles of the robed figures at either side of the doorway. Each
// cross section projects the original photograph over a rounded surface,
// leaving a solid profile when the camera comes along the pavement.
const saints=[
  [[1225,477,524],[1200,469,531],[1176,462,533],[1128,465,535],[1092,469,539],[1054,472,540],[1038,479,533],[1027,494,519],[1010,498,523],[998,501,517],[995,507,514]],
  [[1241,1125,1174],[1227,1119,1184],[1204,1118,1181],[1150,1115,1179],[1120,1107,1173],[1105,1111,1167],[1097,1129,1156],[1077,1129,1154],[1067,1136,1151],[1063,1141,1145]]
]
function sculpture(f,x,y,d,h,s){
  const rows=saints[s>0?1:0],base=rows[0][0],scale=h/(base-rows.at(-1)[0])
  const mid=(rows[0][1]+rows[0][2])/2
  const g=new T.LatheGeometry(rows.map(([,l,r],i)=>new T.Vector2((r-l)*scale/2,(base-rows[i][0])*scale)),10)
  const {position:p,uv}=g.attributes
  for(let i=0;i<p.count;i++){
    const [v,l,r]=rows[i%rows.length],u=(l+r)/2+p.getX(i)/scale
    uv.setXY(i,u/1280,1-v/1707)
    p.setX(i,(u-mid)*scale);p.setZ(i,p.getZ(i)*.864)
  }
  g.computeVertexNormals()
  f.solid(x,y,d,g,portal)
}
function dominicEntrance(w,f,y){
  const draw=plate(w,f),x=f.L/2
  const b=2.72,h=6.04
  // Three recessed glazed lights are visible through the taller leaves.
  f.box(x,y+h/2,.019,b,h,.109,dark)
  draw(portal,[628,1158,792,1160,801,1498,627,1503],x,y+.11,.087,1.761,3.472,{gain:1.4})
  glass(w,f,x,y+1.27,.094,1.63,1.481)
  for(const s of both){
    const u=x+s*1.138
    f.box(u,y+3,.139,.47,6,.217,brown)
    draw(portal,[591,879,630,881,627,1516,580,1520],u,y+.018,.254,.462,5.952,{gain:1.23,mirror:s>0})
    f.box(x+s*1.582,y+.737,.19,.53,1.474,.425,stone)
    f.box(x+s*1.511,y+3.698,.19,.279,4.445,.397,pale)
    for(const t of [1.411,1.553,1.704,1.917]){
      f.box(x+s*t,y+3.745,.247,.065,4.54,.375,pale)
      f.box(x+s*t*.5,y+5.976+(t-1.411),.23,t+.011,.089,.414,pale)
    }
  }
  f.box(x,y+4.776,.144,1.812,2.406,.179,brown)
  draw(portal,[631,878,801,892,802,1101,630,1094],x,y+3.578,.241,1.799,2.397,{gain:1.32})
  trim(f,x,y+6.616,0,4.411,1.33,.426)
  // Cut away the background around the scrollwork and the bust.
  carving(f,portal,[[450,686],[498,686],[528,693],[565,659],[553,636],[571,617],[536,590],[549,539],[598,538],[624,527],[655,486],[700,460],[722,440],[758,439],[773,475],[811,498],[831,534],[875,553],[906,585],[887,631],[887,680],[898,712],[937,734],[974,719],[971,776],[941,805],[473,765]],
    x,y+6.568,.428,4.91,3.332)
  f.column(x,y+9.989,.22,.294,.561,.322,dark)
  f.ball(x,y+10.365,.226,.218,.341,.25,dark)
  carving(f,portal,[[667,433],[676,413],[703,396],[710,371],[729,363],[741,375],[746,404],[763,414],[773,453]],x,y+9.752,.492,1.041,.923)
  for(const q of [.619,.71])arc(f,x,y+7.76,.454,q,.041,pale,2*pi)
  tympanum(f,x,y+12.047,.35,f.L+.198,.852)
  // Limestone crown and the raised hand above it.
  sculpture(f,x,y+14.69,-.18,2.17,1)
  f.column(x,y+14.36,-.17,.452,.71,.695,pale)
  stick(f,x-.204,y+16.092,-.176,x-.531,y+16.678,-.141,.091,cream)
  stick(f,x+.405,y+15.989,-.17,x+.74,y+16.758,-.17,.048,cream)
  f.box(x+.619,y+16.522,-.17,.512,.062,.062,cream,-.37)
}
function niche(w,f,y,s){
  const draw=plate(w,f),x=f.L/2
  const door=x-s*.265
  f.box(door,y+1.571,.017,1.59,3.142,.099,brown)
  if(s<0)draw(portal,[52,1079,168,1105,132,1384,17,1382],door,y+.453,.084,1.214,2.598,{gain:1.2})
  else for(let j=0;j<2;j++)for(const a of both)
    f.box(door+a*.367,y+.746+1.535*j,.083,.584,1.258,.058,0x694738)
  for(const a of both)f.box(door+a*.877,y+1.601,.127,.219,3.202,.276,pale)
  f.box(door,y+3.189,.134,2.02,.228,.32,pale)
  for(const r of [.552,.672])arc(f,door,y+3.982,.208,r,.109,pale,2*pi)
  f.solid(door,y+3.982,.214,new T.CircleGeometry(.55,20),dark)
  for(let i=0;i<4;i++)f.box(door,y+3.982,.233,1.036,.035,.062,warm,i*pi/4)
  arc(f,door,y+4.209,.17,.988,.112,pale,pi,.735)
  const base=y+6.428
  f.box(x,base+1.538,.037,2.479,3.24,.098,shade)
  for(const a of both)f.box(x+a*1.217,base+1.506,.134,.184,3.068,.284,pale)
  tympanum(f,x,base+3.117,.162,2.843,.572)
  f.column(x,base-.257,.458,.793,.289,.776,warm)
  f.column(x,base+.139,.458,.817,.835,.177,pale)
  f.ball(x,base-.71,.457,.182,.243,.184,stone)
  sculpture(f,x,base+.203,.451,2.311,s)
}
function basilica(w,front){
  const ring=plot(141054695),f=front(ring[0],ring[1])
  const x=13.75,y=f.grade(x)+.706,top=y+14.21
  const boundary=[[0,-1.15],[5.46,-1.15],[6.02,-1.37],[7.03,-2.66],[9.54,-4.04],[10.29,-4.29],[17.21,-4.29],[17.96,-4.04],[20.47,-2.66],[21.48,-1.37],[22.04,-1.15],[27.5,-1.15],[27.5,-.05],[f.L,-.05]]
  const points=boundary.map(p=>f.at(...p))
  // The chapel domes sit on the lower western aisle. Keep the tower
  // and the crossing at full height behind the sanctuary.
  const aisle=top-2.85
  bulk(w,[...points,ring[2],ring[3]],-18,aisle)
  bulk(w,[...points,ring[2],f.at(5.46,-46.1),f.at(5.46,-7.17),f.at(0,-7.17)],aisle-.01,top)
  f.box(x,top+.91,-24.508,11.58,1.82,39.575,stone)
  const center=front(points[5],points[6])
  dominicEntrance(w,center,y)
  for(let j=0;j<11;j++){
    const g=front(points[j],points[j+1])
    trim(g,g.L/2,y+11.841,-.053,g.L+.127,1.74,.583)
    trim(g,g.L/2,top,-.012,g.L+.111,.915,.314)
    if([0,10,2,8,5].includes(j)){
      for(const s of both)pilaster(g,g.L/2+s*(g.L/2-.308),y-.916,y+11.329,.59,.236,true)
    }
    if(j===3||j===7)niche(w,g,y,j===3?-1:1)
  }
  // Stepped forecourt set behind the original continuous OSM perimeter.
  f.box(x,y-1.662,-2.69,17.064,3.324,4.49,pale)
  for(let j=0;j<3;j++)f.box(x,y-.227-.191*j,-.373+j*.323,4.21,.218,.393,pale)
  w.fence(...f.at(x-2.18,.357),...f.at(x+2.18,.357),.24)
  for(const s of both){
    const u=x+s*2.248
    f.box(u,y-.212,-.303,.839,1.539,.835,stone)
    for(const [v,b,h] of [[.269,.898,.243],[.45,.795,.127],[1.02,.662,1.038],[1.6,.871,.164],[1.762,.694,.153],[1.885,.601,.122]])
      f.box(u,y+v,-.303,b,h,b,pale)
    plate(w,f)(portal,[438,1314,512,1311,506,1419,428,1420],u,y+.616,.041,.514,.833,{gain:1.2})
    sculpture(f,u,y+1.926,-.309,1.838,s)
    ironRail(f,x+s*5.238,y+.002,-.581,5.239,20,true)
    const t=x+s*11.024
    belfry(w,front,f,t,y+18.032)
    const g=f.inset(1.15)
    for(const a of both)pilaster(g,t+a*1.512,y-1.833,y+11.434,.656,.277,true)
    g.box(t,y+7.19,.087,1.928,2.54,.233,0x3d3630)
    cap(g,t,y+8.457,.208,1.928,.898)
    arc(g,t,y+8.457,.178,1.002,.146,pale)
    g.box(t,y+5.742,.489,2.792,.263,1.079,pale)
    stoneRail(g,t,y+5.874,.916,2.703,9)
    for(const a of both)g.box(t+.824*a,y+5.411,.357,.309,.506,.766,stone)
    g.solid(t,y+3.677,.04,new T.CircleGeometry(.858,24),dark)
    for(let j=0;j<6;j++)g.box(t,y+3.677,.097,1.653,.034,.053,bone,j*pi/6)
    for(const r of [.288,.683,.902])arc(g,t,y+3.677,.13,r,r>.8?.13:.031,r>.8?pale:warm,2*pi)
    if(s>0){
      const lo=f.grade(t)+.067
      g.box(t,lo+1.041,.068,1.493,2.128,.097,brown)
      cap(g,t,lo+2.102,.126,1.492,.266)
      arc(g,t,lo+2.102,.157,.81,.095,pale,pi,.417)
    }
    const drum=s<0?aisle:top
    for(const v of [-10.06,-16.05,-22.1]){
      f.column(t,drum+.432,v,2.196,2.231,.925,stone)
      f.ball(t,drum+.884,v,1.981,1.286,1.982,0xab684e,10)
    }
  }
  const west=front(ring[3],f.at(0,-1.15))
  basilicaFlank(w,west,top)
  // Convent entrance occupies the narrow last strip east of the tower.
  const wing=front(points[12],points[13]),mid=wing.L/2
  residential(w,wing,mid,wing.grade(mid),top,2.212,1)
  dome(w,front,760.84,70.72,7.02,top+1.735,11.47,6.122,1.804,12)
}

function kiosk(w,front){
  // The kiosk and signpost sit on the Merchants Street face, not on the
  // cross street. Both are visible in the August 2026 photograph.
  const X=809.01,Z=107.56,y=w.ground(X,Z),paint=0x9a2022
  const corners=[[-1,-1],[-1,1],[1,1],[1,-1]].map(([a,b])=>[X+a*.494,Z+b*.494])
  w.block(X,Z,1.041,1.041)
  w.box(X,y+.174,Z,1.016,.446,1.016,paint)
  w.box(X,y+1.327,Z,.925,1.901,.925,0x262524)
  w.box(X,y+2.277,Z,1.023,.304,1.022,paint)
  w.ball(X,y+2.39,Z,.669,.204,.669,paint,12)
  for(let i=0;i<4;i++){
    const g=front(corners[i],corners[(i+1)%4])
    for(let j=0;j<=3;j++)g.box(.019+j*.317,y+1.258,.007,.047,1.813,.069,paint)
    for(let j=0;j<=8;j++)g.box(.494,y+.362+j*.221,.006,.984,.035,.062,paint)
    plate(w,g)(nic,[551,1666,603,1669,602,1680,551,1677],.494,y+2.205,.029,.776,.144,{gain:1.39,sx:1,sy:1})
  }
  w.cyl(807.74,y+1.26,108.12,.037,.054,2.625,iron,7)
  w.block(807.74,108.12,.141,.141)
  for(let j=0;j<2;j++){
    const a=front([808.244,108.1],[807.282,108.15])
    a.box(.48,y+2.52-.161*j,.02,.997,.145,.036,iron)
    plate(w,a)(nic,[665,1578,730,1575,730,1590,665,1592],.48,y+2.46-.161*j,.045,.964,.134,{sx:1,sy:1})
  }
}

function nicholas(w,front){
  const r=plot(139435732),f=front(r[2],r[3]),side=front(r[3],r[0])
  const b=19.927,x=f.L-b/2,y=f.grade(x)+.61,top=-.43
  const draw=plate(w,f)
  const line=y+10.42
  bulk(w,r,-21,line+.867)
  bulk(w,[f.at(0,-2.77),f.at(f.L,-2.77),r[0],r[1]],line+.846,top)
  // The last part of the OSM rectangle is a neighbouring domestic
  // elevation with pale galleries. The church proper ends at the scroll.
  const homes=f.L-b
  f.box(homes/2,(top+line)/2,-1.435,homes,top-line,2.861,pale)
  for(const [u,tone] of [[homes*.244,1],[homes*.722,2]])residential(w,f,u,f.grade(u),top,3.283,tone)
  trim(f,x,line,0,b+.14,1.74,.488)
  f.box(x,line-1.088,.092,b,1.367,.232,pale)
  f.box(x,line-1.782,.152,b,.196,.34,pale)
  for(let i=0;i<70;i++)f.box(x+(i-34.5)*.28,line-.614,.253,.135,.233,.163,bone)
  for(const s of both){
    const t=x+s*6.838
    for(const delta of [3.456,4.021,4.497,9.414])
      pilaster(f,x+s*delta,f.grade(x+s*delta)-.595,line-1.709,delta===9.414?.923:.438,.27)
    f.box(t,y+5.598,.059,1.655,3.485,.126,shade)
    draw(nic,[497,1253,600,1220,586,1496,489,1519],t,y+3.557,.13,2.187,4.426,{gain:1.18})
    for(const a of both)f.box(t+a*.682,y+5.659,.146,.127,2.811,.157,pale)
    arc(f,t,y+7.132,.186,1.234,.102,pale,pi,.51)
    for(const a of both)f.box(t+.733*a,y+2.124,.082,.114,1.667,.133,warm)
    for(const a of both)f.box(t,y+2.124+.835*a,.082,1.573,.11,.133,warm)
    f.box(t,y+.279,.039,2.654,1.783,.081,0xb7af98)
    const u=x+s*9.212
    f.box(u,line+.742,.058,1.159,1.427,.297,stone)
    trim(f,u,line+1.487,-.018,1.287,.861,.379)
    f.column(u,line+1.738,.082,.283,.199,.612,pale)
    f.ball(u,line+2.017,.082,.315,.354,.312,pale)
    const scroll=new T.Shape()
    scroll.moveTo(0,0);scroll.lineTo(0,4.13);scroll.bezierCurveTo(.656,1.498,2.67,1.113,3.54,1.47)
    scroll.bezierCurveTo(4.399,1.826,4.726,.58,3.636,.25);scroll.lineTo(0,0)
    const g=new T.ExtrudeGeometry(scroll,{depth:.387,curveSegments:7,bevelEnabled:false}).scale(s,1,1)
    f.solid(x+s*4.475,line+.219,-.024,g,pale)
    arc(f,x+s*8.292,line+1.206,.408,.404,.087,warm,pi*2)
  }
  // Grey, round-headed doors between paired narrow projecting pilasters.
  const width=2.82,doorY=y+4.361
  f.box(x,y+2.13,.126,width+.059,4.504,.263,0x4f4f50)
  cap(f,x,doorY,.272,width,1.316,0x39383b)
  draw(nic,[208,1538,264,1554,245,1701,184,1693],x,y+.217,.273,width-.034,3.853,{gain:1.15})
  f.box(x,y+2.468,.281,.062,4.573,.071,0x4a4745)
  for(const s of both){
    for(const dx of [1.64,2.221])pilaster(f,x+s*dx,y-.126,y+5.781,.385,.503,true)
    f.box(x+s*2.195,y+.532,.238,1.45,1.862,.552,0x77766f)
    for(let j=0;j<3;j++)f.box(x+s*2.195,y+1.371+j*.092,.282,1.568,.078,.636,0x8a867a)
    f.column(x+s*2.146,y+6.672,.485,.233,.284,.805,pale)
    f.ball(x+s*2.146,y+7.135,.485,.245,.33,.245,warm)
    stick(f,x+s*1.521,y+.589,.615,x+s*1.521,y+.058,1.343,.046,iron)
  }
  for(const radius of [1.413,1.527])arc(f,x,doorY,.317,radius,.078,0x908579,pi,.93)
  trim(f,x,y+6.321,.051,5.58,1.32,.919)
  for(let i=0;i<4;i++)f.box(x,y-.16-i*.171,.275+i*.378,3.32+i*.097,.231,.465,pale)
  w.block(...f.at(x,.781),3.856,1.723,f.yaw)
  // Central attic with the niche and saint aligned over the pierced doors.
  const crown=line+6.28
  f.box(x,(crown+line)/2,-.662,9.054,crown-line,1.674,pale)
  for(const s of both)for(const du of [3.392,3.931,4.355])pilaster(f,x+s*du,line-.233,crown-.212,.386,.383,true)
  trim(f,x,crown,.018,9.236,1.543,.726)
  tympanum(f,x,crown+.236,.112,6.367,1.042)
  const [cx,cz]=f.at(x)
  cross(w,cx,crown+1.263,cz,1.137)
  f.box(x,line+3.178,.213,2.479,3.928,.11,shade)
  for(const s of both)f.box(x+s*1.158,line+3.181,.31,.178,3.713,.321,pale)
  tympanum(f,x,line+5.108,.29,2.57,.648)
  f.column(x,line+.899,.52,.849,.229,.971,pale)
  f.column(x,line+1.429,.52,.953,.849,.174,warm)
  draw(nic,[314,926,361,871,344,1041,299,1065],x,line+1.56,.513,1.813,3.398,{gain:1.18})
  trim(side,(side.L+2.77)/2,top,-.024,side.L-2.77,.984,.328)
  trim(side,1.401,line,.02,2.801,1.74,.487)
  for(const u of [1.962,7.389,20.868,27.591]){
    const base=side.grade(u)
    side.box(u,base+6.171,.042,1.436,2.602,.087,shade)
    for(const s of both)side.box(u+s*.707,base+6.171,.053,.11,2.791,.11,pale)
    side.box(u,base+7.527,.068,1.679,.164,.172,stone)
  }
  const mid=15.361
  side.box(mid,side.grade(mid)+2.713,.059,2.576,5.437,.169,0x67432d)
  for(const s of both)pilaster(side,mid+s*1.467,side.grade(mid)-.383,side.grade(mid)+5.596,.337,.172)
  tympanum(side,mid,side.grade(mid)+5.717,.085,3.476,.818)
  dome(w,front,817.2,118.85,7.124,top-.06,8.458,7.412,1.994,8)
  f.box(f.L-2.627,4.06,-24.611,4.217,9.347,4.453,stone)
  trim(f,f.L-2.627,8.705,-22.597,4.499,1.28,.567)
  kiosk(w,front)
}
export function buildDominican(w,front){
  basilica(w,front)
  nicholas(w,front)
}

// Apartment fronts, considered in groups. The three proof sets record
// distinct styles of painted joinery and proportions of glass to woodwork.
const windows=[
  [corner,[627,1008,681,978,681,1021,628,1043],[627,1044,681,1024,680,1051,627,1068],0xccbe99,6],
  [row,[224,502,292,532,291,611,224,586],[225,596,287,622,287,672,225,650],0xc9b493,4],
  [kween,[503,162,909,232,914,376,501,317],[505,351,920,401,919,468,506,439],0xe2ca97,6]
]
function gallery(w,f,x,y,b,style){
  const draw=plate(w,f),[key,face,base,paint,n]=windows[style]
  f.box(x,y+1.128,.428,b,2.284,.864,paint)
  draw(key,face,x,y+.739,.872,b-.129,1.369,{gain:style===0?1:2.15})
  glass(w,f,x,y+.744,.88,b-.139,1.352)
  draw(key,base,x,y+.112,.869,b-.144,.551,{gain:style===0?1:2.26})
  for(let j=0;j<=n;j++)f.box(x+(j/n-.5)*(b-.084),y+1.413,.889,.05,1.419,.064,paint)
  for(const dy of [.045,.698,1.81,2.193,2.303])f.box(x,y+dy,.449,b+.109,.074,.965,paint)
  for(const a of both){
    draw(row,[182,497,218,496,219,583,186,587],x+a*(b/2+.007),y+.741,.454,.639,1.37,{gain:1.873,side:a,sx:1,sy:1})
    f.box(x+a*b*.364,y-.296,.316,.276,.493,.636,pale)
    f.box(x+a*b*.364,y-.139,.483,.304,.271,.707,stone,-.006,.293)
  }
  f.box(x,y-.065,.404,b+.076,.15,.964,pale)
}
function casement(w,f,x,y,b,c,balcony=true){
  f.box(x,y+1.143,.078,b,2.286,.149,0x363632)
  for(const s of [-1,0,1])f.box(x+s*(b-.063)/2,y+1.149,.174,.068,2.276,.088,c)
  for(const v of [.049,1.363,2.231])f.box(x,y+v,.164,b,.073,.083,c)
  glass(w,f,x,y+.041,.159,b-.08,2.163)
  f.box(x,y+2.349,.138,b+.251,.155,.312,pale)
  if(balcony){
    f.box(x,y-.087,.25,b+.401,.148,.66,pale)
    ironRail(f,x,y,.545,b+.357,10)
    for(const s of both)f.box(x+s*(b+.35)/2,y+.913,.291,.048,.054,.548,iron)
  }
}
function door(w,f,x,y,b,finish=0){
  const draw=plate(w,f),frame=[0xbca98b,0x796e61,0xc3b8a9,0x315243,0x776052,0x524239][finish]
  f.box(x,y+1.439,.035,b+.159,2.944,.112,shade)
  f.box(x,y+1.466,.099,b,2.887,.061,frame)
  if(finish===1){
    draw(row,[184,991,249,978,250,1093,184,1097],x,y+.062,.136,b,2.794,{gain:1.846,sx:2,sy:2})
    for(let j=0;j<14;j++)f.box(x,y+.196+j*.188,.145,b,.016,.029,0x796e61)
  }else if(finish===2){
    draw(row,[352,999,407,980,405,1100,353,1128],x,y+.061,.133,b,2.779,{gain:1.416})
    for(const s of [-1,0,1])f.box(x+s*b*.34,y+1.47,.144,.038,2.833,.054,0xbbac9e)
  }else if(finish===3){
    draw(corner,[704,1197,752,1205,755,1289,702,1276],x,y+.112,.139,b,2.701)
    f.box(x,y+2.912,.154,b+.334,.204,.298,0x23493d)
    f.box(x,y+1.484,.161,.068,2.714,.069,frame)
  }else if(finish===4||finish===5){
    const s=finish===4?0xd1b896:0x80624d
    f.box(x,y+2.593,.143,b-.119,.398,.048,dark)
    for(let j=-2;j<=2;j++)f.box(x+j*b*.172,y+2.587,.177,.03,.409,.052,s)
    for(const a of both)for(const dy of [.683,1.776]){
      f.box(x+a*b*.228,y+dy,.15,b*.381,.929,.075,s)
      f.box(x+a*b*.228,y+dy,.19,b*.322,.858,.049,frame)
    }
    f.ball(x+.104,y+1.345,.228,.051,.061,.063,0xc2a053)
  }else{
    draw(row,[72,1010,123,987,119,1099,74,1122],x,y+1.014,.132,b,1.843,{gain:1.296})
    f.box(x,y+.528,.15,b*.765,.804,.072,0xb7a287)
    f.box(x,y+.528,.194,b*.678,.728,.042,frame)
    cap(f,x,y+2.859,.134,b,.173,shade)
    arc(f,x,y+2.856,.157,b/2,.052,pale,pi,.346)
  }
  f.box(x+b*.617,y+1.278,.103,.138,.247,.081,iron)
  f.box(x,y+.031,.12,b+.111,.161,.289,pale)
  f.box(x,y+2.976,.081,b+.291,.167,.237,pale)
}
function residential(w,f,x,y,top,b,kind){
  const levels=Math.max(1,Math.round((top-y-3.42)/3.617)),dy=(top-y-3.55)/levels
  for(let j=0;j<levels;j++){
    const base=y+3.772+dy*j
    if(j%3===2&&kind!==2)casement(w,f,x,base,1.247,bone)
    else gallery(w,f,x,base,b,kind)
  }
  door(w,f,x,y,Math.min(2.219,b*.677),kind===2?1:5)
  trim(f,x,top,-.021,b+.616,.902,.414)
}
function lettering(f,x,y,d,b,h,label,bg,fg){
  const panel=document.createElement('canvas')
  panel.width=512;panel.height=96
  const ctx=panel.getContext('2d')
  ctx.fillStyle=bg;ctx.fillRect(0,0,512,96)
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillStyle=fg;ctx.font='bold 54px Georgia,serif';ctx.fillText(label,256,49,471)
  const map=new T.CanvasTexture(panel);map.colorSpace=T.SRGBColorSpace
  const mat=new T.MeshStandardMaterial({map,roughness:.83})
  mat.name=label
  f.solid(x,y,d,new T.PlaneGeometry(b,h),mat)
}
function counter(w,f,x,y,b,label,colour){
  const c=Number.parseInt(colour.slice(1),16)
  f.box(x,y+1.601,.032,b,3.256,.146,c)
  f.box(x,y+1.367,.109,b-.27,2.59,.043,0x2c2521)
  const u=x-b*.165
  surface(f,'cafe',x+b*.307,y+.09,.138,b*.272,2.511)
  surface(f,'pastizzi',u,y+.931,.159,b*.538,.722)
  surface(f,'pastizzi',u,y+1.699,.156,b*.538,.412)
  glass(w,f,u,y+.89,.189,b*.551,1.367)
  for(const a of [-.47,.132,.478])f.box(x+b*a,y+1.312,.142,.104,2.621,.156,c)
  for(const v of [.823,1.652,2.144])f.box(u,y+v,.178,b*.588,.059,.174,0xaf9a7e)
  f.box(u,y+.409,.146,b*.572,.75,.177,c)
  f.box(x,y+2.901,.159,b+.113,.589,.164,c)
  lettering(f,x,y+2.914,.248,b-.121,.504,label,colour,'#f6e9bf')
  f.box(x,y+3.272,.164,b+.279,.153,.516,pale)
}
function lamp(f,x,y){
  stick(f,x,y+.14,.05,x,y+.43,.4,.026,iron)
  f.column(x,y+.319,.413,.067,.245,.168,iron,5)
  f.column(x,y+.023,.413,.196,.115,.431,0xffedbb,5)
  f.column(x,y-.216,.413,.129,.051,.098,iron,5)
}
function kweenCorner(w,f,x,y){
  const draw=plate(w,f)
  f.box(x,y+1.623,.071,2.233,3.313,.166,dark)
  f.box(x,y+1.197,.181,.102,2.396,.103,brown)
  draw(kween,[624,1042,787,1033,783,1096,623,1093],x,y+1.845,.167,1.793,.531)
  for(const s of both){
    const u=x+s*1.324
    f.box(u,y+1.268,.119,.899,2.407,.132,red)
    f.box(u,y+.65,.199,.723,.882,.042,0x821721)
    draw(kween,[851,1053,923,1045,926,1161,854,1165],u,y+1.392,.191,.694,.891,{gain:1.23})
    for(let j=-2;j<=2;j++)for(const a of both)
      f.box(x+s*1.979,y+1.623+j*.429,.1,.054,.903,.063,brown,a*.61)
  }
  draw(kween,[612,963,832,953,837,1035,611,1038],x,y+2.416,.188,1.878,.641,{gain:1.22})
  f.box(x,y+3.926,.095,2.475,1.886,.159,0x241d20)
  cap(f,x,y+4.864,.182,2.475,.601)
  f.box(x,y+3.877,.191,1.299,1.617,.12,red)
  draw(kween,[632,643,684,643,684,693,633,693],x,y+3.076,.262,.951,1.577)
  f.box(x,y+3.131,.363,2.869,.121,.755,pale)
  ironRail(f,x,y+3.181,.714,2.766,15,true)
  for(let i=0;i<16;i++){
    const u=x+(i-7.5)*.171
    f.box(u,y+2.922,.728,.016,.412+(i%3)*.099,.013,cream)
    f.ball(u,y+4.102,.716,.141,.078,.089,i%2?0x304c38:0x546437,5)
    f.ball(u,y+3.167,.733,.137,.112,.097,0x455731,5)
  }
  stick(f,x+1.303,y+4.104,.662,x+2.012,y+4.877,1.197,.026,iron)
  // A small folded intersex-inclusive Progress Pride flag on the ironwork.
  const flag=new T.PlaneGeometry(.714,1.398,7,9)
  const p=flag.attributes.position
  for(let j=0;j<p.count;j++){
    const t=flag.attributes.uv.getY(j)
    p.setZ(j,.066*Math.sin(16*p.getX(j)+t))
    p.setY(j,p.getY(j)+p.getX(j)*.573)
  }
  const a=flag.attributes.uv
  for(let j=0;j<a.count;j++)a.setXY(j,(897+42*a.getX(j))/1280,1-(886-138*a.getY(j))/1707)
  flag.computeVertexNormals();f.solid(x+1.743,y+3.887,1.07,flag,kween)
  gallery(w,f,x,y+6.107,3.431,2)
  gallery(w,f,x,y+9.509,3.431,2)
  lamp(f,x-2.954,y+4.151)
}
function stretch(f,start,end,lo,hi,d=4.737){
  f.box((start+end)/2,(lo+hi)/2,.012-d/2,end-start,hi-lo,d,stone)
  trim(f,(start+end)/2,hi,-.01,end-start,1.012,.349)
}
function opposite(w,f,roof){
  const y=f.grade(7.871),top=y+20.847
  stretch(f,0,f.L,Math.min(roof-.105,y-2.581),top,1.27)
  const draw=plate(w,f)
  // Long front seen across the basilica in the 2017 crossing view.
  const u=12.21,g=f.grade(u)
  f.box(u,g+1.501,.065,3.778,3.072,.157,0x274d3d)
  draw(corner,[701,1193,754,1197,756,1292,702,1283],u,g+.062,.151,3.669,2.899)
  for(const t of [-1,0,1])f.box(u+t*1.811,g+1.486,.162,.103,2.951,.085,0x264837)
  f.box(u,g+3.001,.161,4.009,.248,.323,0x3a5b48)
  draw(corner,[756,1106,782,1096,786,1197,761,1199],14.676,f.grade(14.676)+2.124,.13,1.151,2.492)
  const mid=8.221,doorY=f.grade(mid)
  f.box(mid,doorY+1.602,.137,1.793,3.267,.105,0x51432e)
  cap(f,mid,doorY+3.199,.199,1.802,.912)
  arc(f,mid,doorY+3.199,.161,.947,.131,pale)
  counter(w,f,3.383,f.grade(3.383),3.128,'ST DOMINIC’S','#68412a')
  for(let j=0;j<4;j++){
    const base=y+4.291+j*4.01
    gallery(w,f,mid,base,j<2?4.581:2.571,0)
    for(const t of [2.761,12.948])casement(w,f,t,base,1.399,j%2?bone:0xb5a587)
  }
  trim(f,f.L/2,y+11.656,-.01,f.L,.691,.163)
  lamp(f,5.952,y+4.815)
}
export function merchantsShops(w,f,id,edge,bays,roof){
  if(id===730422577&&edge===2){opposite(w,f,roof);return true}
  if(id!==261426808||edge!==0)return false
  // Dispe's November 2026 view looking downhill records the order of the
  // open balcony, double doors, blind and stacked pale gallery fronts.
  const houses=[[0,10.57,16.76],[10.57,22.89,16.967],[22.89,29.197,11.263],[29.197,36.83,13.916],[36.83,f.L,15.206]]
  for(const [a,b,h] of houses){
    // The east return is slightly oblique. A rectangular backing at
    // full depth used to cut into the second Old Hospital Street window.
    const low=Math.min(roof-.213,f.grade(b)-1.416),top=f.grade((a+b)/2)+h
    if(b===f.L){
      f.box((a+b-.33)/2,(low+top)/2,-2.374,b-a-.33,top-low,4.74,stone)
      stretch(f,a,b,low,top,.214)
    }else stretch(f,a,b,low,top)
  }
  const tone=0xc9c0ac
  for(const x of [2.401,6.209,11.877,15.416,20.072,24.234,27.313,30.644,34.561,38.459]){
    const y=f.grade(x)
    if(x===6.209)counter(w,f,x,y,3.199,'BERT’S','#714430')
    else {
      const finish=({2.401:4,11.877:5,15.416:0,20.072:1,24.234:4,27.313:2,30.644:0,34.561:2,38.459:5,41.208:3})[x]
      door(w,f,x,y,[20.072,27.313,34.561].includes(x)?2.491:1.236,finish)
    }
    const n=x<22?4:x<29?2:3
    for(let j=0;j<n;j++){
      const v=y+3.552+j*3.154
      if(x===20.072&&!j||x===2.401||x===11.877||x===15.416||x===24.234||x===30.644)
        casement(w,f,x,v,1.383,tone,(x===20.072||x===2.401)&&!j)
      else gallery(w,f,x,v,2.612,x>29?2:1)
    }
  }
  for(const u of [4.395,16.877,29.309,38.445])lamp(f,u,f.grade(u)+3.947)
  // The last bay has its own open balcony, then two boxes above it.
  // Dispe 23 shows the corner pier returning past both levels.
  const last=f.L-2.788,base=f.grade(last)
  kweenCorner(w,f,last,base)
  for(const y of [6.036,9.423])gallery(w,f,last,base+y,3.327,2)
  casement(w,f,last,base+12.132,1.218,tone,false)
  f.box(f.L-.37,base+.492,.051,.714,1.325,.106,0x282529)
  for(const u of [last-2.376,f.L-.388]){
    f.box(u,base+7.707,.056,.436,13.017,.106,stone)
    trim(f,u,base+5.653,.067,.513,.315,.284)
  }
  return true
}
export function pastizzeriaRow(w,f,roof){
  const top=f.grade(9.537)+15.142
  stretch(f,0,f.L,roof-.191,top)
  for(const x of [1.987,5.784,9.443,13.368,16.031,19.531]){
    const y=f.grade(x)
    if(x===pastryDoor[0])pastryShop(w,f,x,y)
    else door(w,f,x,y,x===5.784?2.59:1.443,({1.987:4,5.784:1,9.443:3,13.368:5,16.031:0})[x])
    for(let j=0;j<3;j++){
      const v=top-3.498-(2-j)*3.411
      if(x===pastryDoor[0]&&!j)continue
      if(x===13.368||x===19.531&&j<2)gallery(w,f,x,v,2.682,j===1?0:1)
      else casement(w,f,x,v,1.324,j?0x315243:bone,j===0&&x!==16.031)
    }
  }
  lamp(f,17.521,f.grade(17.521)+4.005)
}
