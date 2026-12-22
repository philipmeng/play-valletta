import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaUnit,annaWire,annaPipe} from './annaStreet.js'
import {sash,gallery,ledge,pots} from './ursulaCentral.js'
import {arc,crown} from './merchantsStone.js'
import {consoleStone} from './christopher.js'
import {surface} from './storefront.js'

// Triq il-Merkanti, south side. u increases uphill. The rustication and the
// carved heads straddle surveyed parcels, so the string courses are level.
const cream=0xe3d8bf,ivory=0xeee5cf,pine=0x365a4b,iron=0x242729,oak=0x824d29
const redwood=0x553325,aged='dark',pale='light',stone='stone',S=[-1,1]
const west=730425514,george=730425524,ivy=730425515,arches=730425516,shrine=730425532
const street={
  [west]:[3,[[2.068,1.946,.966,3.918],[5.968,1.682,.906,3.908]]],
  [george]:[5,[[3.149,1.864,1.024,3.691],[7.601,1.513,.878,2.985]]],
  [ivy]:[0,[[2.106,1.615,.892,3.739],[5.973,1.413,.861,3.243]]],
  [arches]:[2,[[2.123,1.797,.975,4.184],[6.184,1.616,.91,3.806]]],
  [shrine]:[4,[[2.947,2.294,.925,4.266],[6.622,1.486,1.05,3.382],[10.009,1.723,1.054,4.014]]]
}
const primary=(id,e)=>street[id]?.[0]===e
// Only the remaining sides in the two blocks. A height is the common
// parapet in world metres, or the height of the already modelled return.
// Depth readings in the shafts sometimes sample the floor of the well.
const lots={
  730422562:[1.42,0],730422563:[1.765,3,4],730422564:[6.07,1,2,3,4,5,6],
  730422565:[-1.93,1],730422567:[-2.203,0],730422568:[-.521,1],
  730422569:[2.289,1],730422570:[2.347,1],730422572:[3.64,4],
  730422573:[8.09,0,1],730422574:[8.395,6,7],730422575:[-.84,0],730422576:[3.68,1],
  730425510:[14.39,0,4,5,6,7],730425512:[12.14,0],730425513:[15.33,0,1],
  [west]:[15.31,0,1,3],[ivy]:[15.31,0,2],[arches]:[15.31,2],
  730425518:[10.57,2],730425519:[10.57,2],730425520:[14.27,0,2],
  730425521:[12.25,0,2,3,4],730425522:[14.46,0,3,4,7],730425523:[12.14,0,2],
  [george]:[15.31,0,2,3,4,5],730425525:[13.86,0,2,6],730425526:[6.18,1,3],
  730425527:[14.31,0,2,3],730425528:[11.72,0,1],730425530:[10.57,2],
  730425531:[10.57,1,2,3],[shrine]:[14.25,4],730425533:[13.53,0,2],730425534:[12.55,1,3]
}
const handled=(id,e)=>lots[id]?.includes(e,1)
export function merchantsEndCuts(id,e,L){
  if(!handled(id,e))return
  return primary(id,e)?street[id][1].map(([centre,width,depth,height])=>({centre,width,depth,height})):[]
}
export function merchantsEndRoofs(id,e,bays,L){
  if(!handled(id,e))return
  for(const b of bays){
    b.roof=lots[id][0]
    if(id===730422575&&b.centre<L*.26)b.roof=3.64
    if(id===730422563&&e===4&&b.centre>L*.71)b.roof=.55
    b.seed=1
  }
}

// Explicit open spans of the partly abutting walls. The other lengths touch
// a second cadastral ring. They keep the shell without another facing.
const openSpans={
  '730422567-0':[8.84,13.7],'730422572-4':[.08,8.57],'730422574-7':[0,4.92],
  '730422575-0':[0,3.31],'730422576-1':[0,8.34],'730425513-1':[0,2.45],
  '730425523-0':[8.39,15.22],'730425524-0':[10.19,29.28],'730425524-4':[0,4.161],
  '730425527-0':[7.44,12.98],'730425527-2':[3.03,15.08],'730425528-0':[4.16,8.31],
  '730425528-1':[8.54,15.35],'730425531-1':[4.31,15.45],'730425533-0':[3.47,8.98],
  '730425533-2':[0,6.8]
}
function court(f,id,e,bays,piece){
  const [l,r]=openSpans[id+'-'+e]??[0,f.L]
  // Small slate or limewashed lightwell windows with lintels and drains.
  // Work down from each roof. There are no street doors or shops inside.
  for(const {centre,width,roof} of bays){
    const a=Math.max(l,centre-width/2),b=Math.min(r,centre+width/2)
    if(b-a<.65)continue
    piece(f,(a+b)/2,roof-.112,.057,b-a,.149,.174,0xceb790)
  }
  const n=Math.max(1,Math.round((r-l)/4.54)),span=(r-l)/n
  const at=x=>bays.find(b=>Math.abs(b.centre-x)<=b.width/2+.001)??bays[0]
  if(r-l>3.29){
    const x=l+.276,y=f.grade(x),h=at(x).roof-y-.357
    piece(f,x,y+h/2,.086,.085,h,.081,id%3===0?0x977455:0x867e70)
  }
  if(span<2.45)return
  for(let i=0;i<n;i++){
    const x=l+(i+.5)*span,top=at(x).roof,y=f.grade(x),b=span<3.14?.657:.852
    const c=[0x65736b,0xd7cebe,0x88857b,0x7d5948][(id+e+i)%4]
    for(let Y=top-2.77,k=0;Y>y+2.32;Y-=3.637,k++){
      if(k>2&&(e+i)%2)break
      const h=(id+i+k)%3?1.327:.845
      piece(f,x,Y,.033,b+.16,h+.169,.074,0xbda98d)
      piece(f,x,Y,.076,b,h,.047,0x444a47)
      // The St Paul side of this block has pale French windows on
      // the inner returns. Reuse the photographed sash behind the bars.
      if(h>1&&id>=730425510)
        surface(f,['sp-turn',232,380,[181,127,195,130,194,167,181,166]],x,Y-h/2,.102,b-.032,h)
      piece(f,x,Y-h/2-.055,.106,b+.275,.094,.22,0xe0cdaf)
      piece(f,x,Y,.116,.05,h,.048,c,true)
      piece(f,x,Y+.11,.117,b,.057,.042,c,true)
    }
  }
}

const facade=quad=>['me-orthodox',960,1259,quad]
const doors=quad=>['me-door',960,960,quad]
const night=quad=>['me-light',1920,1440,quad]
const balcony=quad=>['me-gallery',1280,1752,quad]
const relief=(s,t)=>Math.sin(s*Math.PI)*Math.sin(t*Math.PI)*(.048+.019*Math.cos(s*Math.PI*7))
const carving=facade([275,151,326,151,327,171,275,171])
const scroll=balcony([37,271,105,271,79,443,40,445])
const shade=balcony([240,477,270,477,271,536,240,536])
function hood(f,u,y,b){
  f.box(u,y,.151,b+.264,.141,.325,pale)
  for(const s of S){
    f.box(u+s*b*.361,y+.174,.147,b*.482,.236,.298,stone)
    f.box(u+s*b*.446,y+.312,.175,b*.356,.105,.352,pale)
  }
  arc(f,u,y+.283,.213,b*.687,.222,.099,.34,stone,12)
  arc(f,u,y+.285,.284,b*.753,.284,.063,.19,pale,12)
  surface(f,carving,u,y+.061,.311,b*.65,.329,relief)
}
function wedge(f,u,y,b,h){
  for(let i=-1;i<2;i++){
    const w=b*.277,g=new T.Shape()
    g.moveTo(-w*.43,0);g.lineTo(w*.43,0);g.lineTo(w*.519,h);g.lineTo(-w*.519,h);g.closePath()
    const geo=new T.ExtrudeGeometry(g,{depth:i?.255:.287,bevelEnabled:false})
    geo.rotateZ(-i*.161)
    f.solid(u+i*w*.974,y,.045,geo,pale)
  }
}
function pilasters(f,u,y,H,b){
  const margin=b/2+.276,h=H-2.102,n=Math.round(h/.334)
  for(const side of S){
    const x=u+side*margin
    f.box(x,y+.694,.129,.649,1.768,.251,pale)
    f.box(x,y+1.58,.161,.682,.137,.319,stone)
    f.box(x,y+1.701,.154,.607,.109,.303,pale)
    for(let j=0;j<n;j++)f.box(x,y+1.751+(j+.5)*h/n,.124,.509,h/n-.022,.255,pale)
    for(const [v,W,h,D]of [[.399,.638,.127,.312],[.241,.721,.185,.353],[.109,.735,.139,.463]])
      f.box(x,y+H-v,D/2,W,h,D,stone)
  }
  ledge(f,u,y+H+.154,b+1.59,.553)
}
function bowed(f,x,y,b,col,d=.495){
  ledge(f,x,y,b+.243,d+.03)
  const n=Math.ceil(b/.137)
  for(let i=0;i<=n;i++){
    const a=x+(i/n-.5)*b
    annaWire(f,[[a,y,d-.078],[a,y+.236,d+.054],[a,y+.51,d+.02],[a,y+.998,d-.153]],.014,col,7)
  }
  for(const [v,dd] of [[.121,-.002],[.239,.054],[.94,-.127],[1,-.148]])
    f.bar(x,y+v,d+dd,b+.06,.033,.049,col)
  for(const s of S)f.bar(x+s*b/2,y+1,(d-.153)/2,.046,.047,d-.153,col)
}
function highLights(f,u,top,c){
  const b=1.396
  sash(f,u,top-6.46,b,2.509,c)
  hood(f,u,top-3.799,b+.241)
  sash(f,u,top-2.821,1.059,1.376,c,'l')
  arc(f,u,top-1.44,.124,1.101,.179,.115,.224,pale,10)
}
function heavyCase(f,u,y,b,c,n,h,d=.943){
  gallery(f,u,y,b,c,n,h,d)
  const supports=b>3.55?4:3
  for(let j=0;j<supports;j++){
    const x=u+(j/(supports-1)-.5)*(b-.379)
    consoleStone(f,x,y-.183,d)
    f.box(x,y-1.136,.175,.428,.148,.345,stone)
    for(const s of S){
      f.solid(x+s*.152,y-.406,d*.782,new T.TorusGeometry(.118,.022,4,15,5.78).rotateY(1.57),pale)
      f.solid(x+s*.149,y-.919,d*.299,new T.TorusGeometry(.089,.018,4,13,5.73).rotateY(1.57),pale)
    }
  }
  for(let j=0;j<n;j++)surface(f,shade,u+b*((j+.5)/n-.5),y+.824,d+.012,b/n-.124,h-1.374)
  // The first seen return of the case has the small raised square panel in
  // the long night view. The pane is framed separately above it.
  for(const s of S){
    f.bar(u+s*(b/2+.029),y+.369,d*.5,.059,.59,d*.75,c)
    f.bar(u+s*(b/2+.045),y+.369,d*.5,.074,.462,d*.604,c)
    f.bar(u+s*(b/2+.064),y+.369,d*.5,.068,.353,d*.47,c)
  }
}

// No. 83. The 2015 close photograph follows the two leaves behind their
// reveals. The crosses, letterbox, handles and bilingual plate are proud.
function portal(f,o){
  const {centre:x,width:b,height:h,depth:d}=o,y=f.grade(x),z=.054-d
  f.box(x,y+1.821,z-.113,b+.017,3.804,.174,redwood)
  f.box(x,y+.061,-d/2,b,.197,d+.224,stone)
  f.box(x,y+.224,-d*.635,b,.157,d*.738,pale)
  f.box(x,y+.364,-d*.764,b,.133,d*.479,pale)
  surface(f,doors([258,129,704,123,713,951,239,951]),x,y+.428,z,b-.017,h-.433)
  const gold=0xb69050
  for(const s of S){
    const a=x+s*b*.25
    f.bar(a,y+3.28,z+.023,.041,.336,.026,gold)
    f.bar(a,y+3.347,z+.027,.224,.042,.035,gold)
    f.bar(a,y+1.711,z+.048,.397,.034,.05,0x81705a)
    for(const t of S)f.bar(a+t*.179,y+1.716,z+.028,.054,.058,.079,0x786658)
    f.box(x+s*(b/2+.059),y+h/2,.063,.128,h,.163,pale)
    f.bar(x+s*(b/2-.048),y+h/2,z+.019,.091,h,.06,redwood)
    f.bar(x+s*.014,y+h/2,z+.017,.019,h,.034,0x3d211b)
  }
  const a=x-b*.249
  f.bar(a,y+2.548,z+.063,.698,.465,.103,redwood)
  surface(f,doors([282,361,443,360,441,468,282,465]),a,y+2.336,z+.119,.667,.436)
  annaWire(f,[[x+.927,y+.831,-.095],[x+.851,y+.841,-.095],[x+.851,y+1.139,-.721],[x+.932,y+1.139,-.721]],.023,iron,6)
  pilasters(f,x,y,6.483,b)
  f.box(x,y+h+.055,.11,b+.306,.135,.244,pale)
  // Dark circular well, projecting ring and an actual iron grid, all fitted
  // to the circle rather than mapped to the rectangular wall behind it.
  const center=y+4.696,r=.747
  f.solid(x,center,.046,new T.CircleGeometry(r,36),0x282725)
  for(const [radius,t,d,c]of [[r+.065,.074,.112,pale],[r-.015,.034,.094,0x604334]])
    f.solid(x,center,d,new T.TorusGeometry(radius,t,6,38),c)
  for(let i=-2;i<=2;i++){
    const off=i*.272,l=2*Math.sqrt(r*r-off*off)
    f.bar(x+off,center,.087,.027,l,.038,0x514139)
    f.bar(x,center+off,.093,l,.027,.032,0x514139)
  }
  wedge(f,x,center+.829,1.322,.762)
  f.box(x,y+6.727,.158,b+1.213,.167,.316,stone)
  for(const s of S)sash(f,x+s*.54,y+6.891,.521,.726,0x73513f)
  heavyCase(f,x,2.724,2.826,ivory,3,2.782,.973)
  for(const dx of [-1.22,0,1.22]){
    surface(f,facade([469,536,491,536,493,632,465,632]),x+dx,1.632,.368,.263,.856)
  }
  // The photographed lower room has a single long sunk panel. Above is a
  // six-light, four-bracket gallery with a separate panel under each light.
  f.bar(x,3.127,1.055,2.751,.631,.091,ivory)
  f.bar(x,3.116,1.121,2.562,.425,.057,0xd1c6a8)
  f.bar(x,3.114,1.156,2.49,.34,.044,ivory)
  heavyCase(f,x,7.195,4.082,cream,6,2.671,1.023)
  for(const side of S){
    const a=x+side*1.851
    f.bar(a,6.3,.468,.038,.318,.024,0x735d46)
    f.bar(a,6.365,.469,.133,.04,.025,0x735d46)
  }
  sash(f,x,12.495,1.126,1.362,cream,'l')
  arc(f,x,13.853,.127,1.17,.173,.107,.214,pale,12)
  // Blue-and-white staff set diagonally out from the street-facing stone.
  for(let i=0;i<14;i++){
    const d=.182+i*.192,Y=2.057+.192*i
    annaWire(f,[[x+1.489,Y,d],[x+1.489,Y+.192,d+.192]],.027,i%2?ivory:0x3b6694,2)
  }
  f.ball(x+1.489,4.759,2.89,.062,.062,.062,0xceb885)
  // On the downhill jamb a thin potted yucca reaches almost to the window.
  // Keep its base flush with the plinth and let the blades fan above it.
  const stem=x-1.923,g=f.grade(stem)
  f.column(stem,g+.177,.185,.198,.145,.413,0x975437)
  f.column(stem,g+.38,.185,.211,.213,.085,0xaa6d4b)
  f.column(stem,g+.419,.185,.198,.198,.028,0x493b2f)
  f.column(stem,g+1.348,.177,.041,.056,1.883,0x736349,7)
  for(let i=0;i<23;i++){
    const a=i*2.399,p=.325+(i%7)*.239,b=.459+(i%4)*.061
    const blade=new T.ConeGeometry(.055,b,4).translate(0,b/2,0)
    blade.rotateZ(p).rotateY(a)
    f.solid(stem,g+2.257,.165,blade,[0x375734,0x466039,0x677b4a][i%3])
  }
}
function copyShop(f,o){
  const {centre:x,width:b,height:h,depth:d}=o,y=f.grade(x),z=-d+.101
  f.box(x,y+h/2,z-.087,b+.026,h+.03,.101,iron)
  f.box(x,y+.053,-d/2,b,.152,d+.077,aged)
  surface(f,facade([737,984,828,984,837,1194,751,1194]),x,y+.109,z,b-.048,h-.102)
  for(let i=0;i<12;i++)f.bar(x,y+.156+.075*i,z+.018,b-.037,.051,.034,0x494b48)
  for(const s of S){
    f.bar(x+s*(b/2-.055),y+h/2,z+.018,.081,h-.046,.066,0x505455)
    f.box(x+s*(b/2+.152),y+2.245,.088,.289,4.548,.184,pale)
    f.box(x+s*(b/2+.168),y+4.537,.12,.371,.234,.24,pale)
  }
  f.box(x,y+h+.551,.123,2.019,.789,.24,0x51372b)
  surface(f,facade([711,900,867,900,867,953,711,953]),x,y+h+.201,.253,1.941,.678)
  f.bar(x,y+h+1.062,.372,.295,.078,.145,iron)
  for(const s of S)f.bar(x+s*.098,y+h+1.111,.242,.019,.028,.314,iron)
  wedge(f,x,y+4.268,1.333,.56)
  f.box(x,y+4.969,.093,2.204,.192,.214,pale)
  ledge(f,x,y+5.18,2.416,.431)
  sash(f,x,y+5.241,.964,1.527,cream)
  for(let i=-3;i<=3;i++)f.bar(x+i*.151,y+5.583,.327,.023,.753,.037,ivory)
  f.bar(x,y+5.974,.327,1.014,.049,.049,ivory)
  // The white projecting copy-service blade is readable on the walk from
  // the grocer. The other side was not photographed head on.
  const a=x+1.414,Y=y+4.251
  for(const s of S)f.bar(a,Y+s*.402,.462,.039,.042,.946,0x77594a)
  f.bar(a,Y,.524,.073,.769,.801,ivory)
  const side={solid:(u,t,D,g,m)=>f.solid(a+D,t,.524-u,g.rotateY(Math.PI/2),m)}
  surface(side,facade([918,850,950,822,960,890,932,901]),0,Y-.379,.044,.761,.738)
  const v=x+2.38
  f.box(v,y+1.823,.108,1.51,1.554,.216,oak)
  surface(f,facade([898,997,958,996,958,1067,896,1064]),v,y+1.163,.219,1.302,1.342)
  f.bar(v,y+1.867,.248,.037,1.192,.048,0x7d5a3b)
  f.bar(v,y+1.538,.248,1.296,.034,.046,0x7d5a3b)
  annaUnit(f,x-1.629,y+3.702,.345)
}
function upper(f,x,style,c=cream){
  sash(f,x,3.088,1.313,2.237,c)
  hood(f,x,5.488,1.549)
  if(style==='fan')annaUnit(f,x,2.609,.388)
  highLights(f,x,15.31,c)
}
function stationer(f,cuts){
  portal(f,cuts[0])
  copyShop(f,cuts[1])
  upper(f,7.601,'fan',0xe7e2d7)
  // The wall before the copy shop carries a small timber display. There
  // is no evidence for a third doorway in this parcel.
  upper(f,11.531,'flat',0xaca58d)
  annaPipe(f,12.981,f.grade(12.981),10.1,0xb1a189)
  f.box(5.389,-3.056,.122,.502,1.064,.248,0x8c362d)
  surface(f,facade([631,1043,672,1041,673,1123,632,1125]),5.389,-3.537,.251,.456,.967)
}
function vent(f,x,y,d,b,h,c){
  f.bar(x,y+h/2,d,b,h,.06,0x1e2726)
  for(let j=0,n=Math.round(h/.081);j<n;j++)f.bar(x,y+h*(j+.5)/n,d+.044,b,.048,.06,c,0,.27)
}
function marketEnd(f,[vented,door]){
  const u=door.centre,x=vented.centre,y=annaDoor(f,door,ivory,.784),z=annaDoor(f,vented,pine,.904)
  pilasters(f,u,y,4.808,door.width)
  annaGrate(f,u,y+5.068,1.17,1.241)
  heavyCase(f,u,2.714,2.769,0xd7be93,4,2.861)
  highLights(f,u,15.31,cream)
  for(const s of S){
    const a=x+s*1.093
    for(let i=0;i<10;i++)f.box(a,z+i*.334+.073,.114,.307,.318,.237,stone)
    vent(f,x+s*.477,z+1.248,-vented.depth+.212,.535,.588,0x566956)
  }
  for(const s of S)f.bar(x+.478,z+1.903+s*.146,-vented.depth+.249,.419,.262,.056,s===1?0xe3e0cb:0x9c4d42)
  annaGrate(f,x,z+4.152,1.11,1.406)
  ledge(f,x,z+4.092,1.966,.301)
  upper(f,x,'flat')
  annaPipe(f,3.866,y,5.96,0x92867b)
}
function creeper(f,x,y){
  // The vine stays against the masonry at pedestrian height, then broadens
  // over the ironwork. The woody centre is visible through the foliage.
  annaWire(f,[[x,y,.171],[x+.12,y+1.74,.139],[x-.08,y+3.226,.227],
    [x+.157,y+5.45,.369],[x-.39,y+7.04,.417],[x,y+8.282,.487]],.048,0x5e4937,16)
  const cluster=new T.IcosahedronGeometry(1,0)
  const leaves=[0x415934,0x606b36,0x45623a,0x668040,0x31512e]
  for(let i=0;i<154;i++){
    const a=i*.367+Math.sin(i*.058),h=.421+8.33*i/154
    const size=.091+.037*(1+Math.cos(4.31*i)),up=h>2.53
    const x0=x+.179*Math.sin(h*2.36)+Math.cos(a)*(up?.429:.181)+.174*Math.sin(4*i)
    const d=up?.359+.13*Math.cos(i):.154
    const g=cluster.clone().scale(size*1.48,size*1.37,size*.923).rotateZ(i*1.555)
    f.solid(x0,y+h,d,g,leaves[i%5])
    if(i%3===1&&h>3&&h<7.51){
      f.solid(x0,y+h+.061,d+.136,cluster.clone().scale(.089,.083,.074),i%2?0xb43355:0x92243b)
    }
  }
}
function honeyDoor(f,[door,small]){
  const x=small.centre,y=annaDoor(f,small,oak)
  annaGrate(f,x,y+3.479,1.366,1.077)
  for(let i=-3;i<=3;i++)
    annaWire(f,[[x+i*.167,y+3.477,.14],[x+i*.167,y+3.791,.289],[x+i*.167,y+4.439,.149]],.021,iron,5)
  wedge(f,x,y+4.572,1.371,.437)
  ledge(f,x,y+5.242,2.112,.297)
  sash(f,x,y+5.309,.944,1.379,oak)
  pots(f,x,y+5.331,.352,.812)
  upper(f,x,'flat',ivory)
  const u=door.centre,v=annaDoor(f,door,0x64442e,.681)
  pilasters(f,u,v,5.754,door.width)
  annaGrate(f,u,v+6.003,.916,1.077)
  heavyCase(f,u,2.716,2.827,cream,4,2.735)
  heavyCase(f,u,7.184,3.587,ivory,5,2.746)
  sash(f,u,12.411,1.211,1.444,ivory,'l')
  creeper(f,4.086,f.grade(4.086))
}
function arcaded(f,[a,b]){
  const y=annaDoor(f,a,0x735038,.819),z=annaDoor(f,b,0x535b54,.732)
  for(const o of [a,b]){
    const u=o.centre,h=o===a?y:z
    pilasters(f,u,h,-1.453-h,o.width)
    arc(f,u,h+o.height-(o===a?.819:.732),.154,o.width+.087,o===a?.878:.78,.117,.292,pale,16)
    sash(f,u,-1.029,1.473,2.529,ivory)
  }
  bowed(f,(a.centre+b.centre)/2,-1.19,6.921,ivory,.641)
  annaUnit(f,1.08,-.879,.467)
  heavyCase(f,a.centre,3.44,3.256,ivory,5,2.668)
  sash(f,b.centre,3.791,1.416,2.193,cream,'o')
  hood(f,b.centre,6.136,1.692)
  highLights(f,a.centre,15.31,cream)
  highLights(f,b.centre,15.31,ivory)
  annaPipe(f,7.981,z,11.17,0x957e68)
}
function grille(f,o){
  const {centre:x,width:b,depth:d,height:h}=o,y=f.grade(x)
  f.box(x,y+h/2,-d-.019,b+.013,h+.02,.049,0x202421)
  f.box(x,y+.124,-d/2,b,.317,d+.123,stone)
  const z=-d+.156
  for(let i=-5;i<=5;i++){
    const u=x+i*b*.094,H=2.018+.641*(1-Math.abs(i)/5)**2
    f.bar(u,y+.279+H/2,z,i%5?.02:.037,H,.048,iron)
    f.ball(u,y+.308+H,z,.037,.075,.036,iron,6)
    if(i%2===0)f.solid(u,y+1.915,z,new T.TorusGeometry(.082,.012,4,11).scale(1,1.7,1),0x383734)
  }
  for(const v of [.41,1.626,1.716])f.bar(x,y+v,z+.027,b,.04,.044,iron)
  for(const s of S)annaWire(f,[[x,y+2.903,z],[x+s*.23,y+2.574,z],[x+s*.472,y+2.355,z],[x+s*b*.5,y+2.291,z]],.018,iron)
  for(const s of S)f.box(x+s*(b/2+.126),y+1.941,.117,.236,4.093,.249,stone)
  annaGrate(f,x,y+h+.219,1.299,1.231)
  wedge(f,x,y+h+1.451,1.451,.593)
}
function last(f,[garage,gate,hall]){
  const x=garage.centre,y=annaDoor(f,garage,0x406959,.832),d=.166-garage.depth
  for(const s of S){
    const a=x+s*garage.width*.244
    f.bar(a,y+1.837,d,garage.width*.473,3.224,.045,0x42735e)
    vent(f,a,y+.2,d+.052,.926,1.028,0x395e50)
    vent(f,a,y+3.144,d+.051,.925,.276,0x47614f)
    for(let k=0;k<11;k++)f.box(x+s*1.298,y+.302*k+.163,.091,.306,.288,.188,stone)
  }
  surface(f,night([350,729,397,749,396,1110,354,1110]),x,y+.161,d+.026,2.109,2.986)
  f.bar(x,y+1.691,d+.073,.059,3.293,.059,0x304836)
  f.bar(x-.063,y+1.817,d+.144,.123,.047,.181,iron)
  arc(f,x,y+3.434,.145,garage.width+.112,.884,.178,.305,pale,16)
  f.box(x,y+4.521,.158,.311,.452,.297,stone)
  const sign=x+1.727
  f.box(sign,y+3.291,.192,.468,.741,.129,0x343d3c)
  surface(f,night([449,686,494,687,494,758,448,754]),sign,y+2.944,.267,.447,.694)
  heavyCase(f,x,-3.227,2.742,ivory,4,2.531)
  grille(f,gate)
  const z=annaDoor(f,hall,0x645043,.796)
  pilasters(f,hall.centre,z,6.391,hall.width)
  arc(f,hall.centre,z+3.217,.212,hall.width+.12,.89,.172,.262,stone)
  wedge(f,hall.centre,z+4.182,1.13,.651)
  sash(f,gate.centre,-2.872,1.286,2.063,ivory)
  bowed(f,gate.centre,-3.219,3.712,iron,.559)
  sash(f,hall.centre,-1.139,1.546,2.204,cream)
  heavyCase(f,hall.centre,1.336,2.793,ivory,4,2.596)
  // Three deep scrolls are especially prominent looking up the hill.
  // Apply the carved ogee to the exposed side rather than across the sill.
  for(const u of [hall.centre-1.207,hall.centre,hall.centre+1.207]){
    const side={solid:(x,t,d,g,m)=>f.solid(u-d,t,.388+x,g.rotateY(-Math.PI/2),m)}
    surface(side,scroll,0,.359,.158,.297,.765,relief)
  }
  for(const u of [x,gate.centre]){
    sash(f,u,1.472,1.391,2.349,cream)
    hood(f,u,3.984,1.533)
  }
  for(const u of [x,gate.centre,hall.centre])highLights(f,u,14.25,u===x?0xc5baa4:ivory)
  annaPipe(f,8.361,f.grade(8.361),12.503,0xaa9274)
}
export function merchantsEnd(w,face,id,e,bays,piece){
  if(!handled(id,e))return false
  if(!primary(id,e)){court(face,id,e,bays,piece);return true}
  const f=annaFrame(w,face),cuts=merchantsEndCuts(id,e,f.L)
  const l=id===shrine?1.147:0,r=f.L
  crown(f,0,r,lots[id][0],.441)
  for(const Y of id===shrine?[.112,5.832]:[2.066,6.474]){
    f.box((l+r)/2,Y,.074,r-l,.253,.171,stone)
    f.box((l+r)/2,Y+.168,.098,r-l,.084,.204,pale)
  }
  if(id===west)marketEnd(f,cuts)
  else if(id===george)stationer(f,cuts)
  else if(id===ivy)honeyDoor(f,cuts)
  else if(id===arches)arcaded(f,cuts)
  else last(f,cuts)
  f.finish()
  return true
}
