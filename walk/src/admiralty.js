// Admiralty House and the western end of Triq iż-Żekka. Heights use the
// same datum as the other routes. Only the basement follows the steep hill.
import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'
import {arc,pediment} from './merchantsStone.js'
import {annaDoor,annaWire,annaPipe,annaGrate,annaRail} from './annaStreet.js'
import {ledge,sash,metal,gallery} from './ursulaCentral.js'

const palace=5760253,block=730429475,pi=Math.PI,S=[-1,1]
const stone='stone',ivory='light',base='dark',black=0x202221,brass=0xb19463
const ink=0x232b29,pine=0x233e32,green=0x174d39,teal=0x30615a,smoke=0x606254
const earth=0x704530,slate=0x585c59,cream=0xe0d6bf,old=0x9b917a,bronze=0x594135
const rows={}
function row(id,e,levels,doors){
  rows[id*10+e]={levels,doors:doors.map(([centre,width,depth,height,c,r,kind])=>({centre,width,depth,height,c,r,kind}))}
}
row(palace,3,[[6,10.18]],[[10.84,2.804,1.732,5.184,pine,1.299,'portico']])
row(palace,0,[[8,10.18]],[[15.792,1.801,.825,3.704,green,.861],[28.985,1.373,.644,3.139,ink,.241]])
row(block,3,[[4,8.686],[5,9.338]],[[4.262,1.273,.614,3.272,pine,.528],
  [10.477,1.844,.728,3.585,green],[17.938,1.176,.711,3.136,ink,.483]])
row(block,2,[[1,2.613],[6,1.29],[9,9.322],[13,8.686]],[
  [2.489,1.612,.752,3.028,green,.526],[6.535,1.22,.675,3.173,ink],
  [10.34,1.274,.611,3.193,bronze,.456],[14.64,1.167,.801,3.143,green],
  [24.368,1.267,.685,3.046,green,0,'fan'],[30.472,1.758,.902,3.341,slate,0,'scaglia'],
  [34.478,1.194,.754,3.216,pine,0,'fan'],[43.791,1.493,.743,3.293,pine,.675],
  [48.272,1.295,.613,3.116,earth]])
row(block,1,[[4,2.613]],[[2.649,1.358,.716,3.115,ink],[7.676,1.486,.682,3.221,bronze,.654],
  [12.126,1.528,.707,3.124,slate]])
row(block,6,[[4,2.592],[7,-1.786],[9,-1.285]],[
  [2.434,1.596,.73,3.248,earth,.671],[6.575,1.865,.711,3.526,ink,.824],
  [10.376,1.645,.824,3.37,green,.565],[13.761,1.218,.655,2.907,slate],
  [20.663,1.535,.795,3.449,green,0,'hood'],[31.832,1.18,.678,2.876,pine]])
row(block,0,[[2,-1.285],[5,-3.071],[7,.633],[9,-1.167],[11,2.613]],[
  [3.849,2.536,.753,4.099,green,0,'service'],[8.063,1.691,.975,3.697,green,.685,'hub'],
  [16.38,1.191,.655,3.145,smoke],[21.686,1.75,.881,3.569,pine,.775],
  [25.116,1.269,.648,3.165,slate],[29.538,1.587,.754,3.061,earth],
  [34.001,1.483,.62,3.393,pine,.658],[38.493,1.296,.639,3.214,green],
  [43.056,1.615,.856,3.267,ink,.698]])

export const admiraltyCuts=(id,e)=>rows[id*10+e]?.doors
export function admiraltyRoofs(id,e,bays){
  const row=rows[id*10+e]
  if(!row)return
  let i=0
  for(const [end,y]of row.levels)while(i<end)bays[i++].roof=y
}
const sample=(key,h)=>q=>['ah-'+key,q.map((a,i)=>960*a/(i%2?h:1280))]
const arms=sample('arms',989),south=sample('south',1920),mint=sample('mint',1919)
const stair=sample('stairs',1714),corner=sample('melita',1714)
const images={
  badges:arms([480,68,735,68,745,213,466,213]),
  crown:arms([333,152,427,157,431,218,337,223]),
  leaf:arms([591,617,690,617,692,874,598,874]),
  bow:arms([462,298,788,298,797,389,448,389]),
  bowEnd:south([555,516,623,544,619,714,548,688]),
  shutter:south([764,1138,859,1098,872,1504,762,1519]),
  disc:south([1083,749,1241,694,1248,888,1088,939]),
  stone:south([864,1605,1021,1613,1023,1833,862,1826]),
  head:mint([337,719,392,717,392,751,335,777]),
  side:mint([343,535,395,551,392,679,343,671]),
  sash:mint([404,599,470,656,470,736,404,688]),
  braces:stair([585,610,694,568,696,757,569,799]),
  pane:stair([414,264,584,114,585,336,415,469]),
  return:stair([800,55,938,112,934,304,797,232]),
  apron:stair([365,543,649,365,649,431,365,584]),
  fan:stair([875,946,1006,938,1006,1014,875,1016]),
  lower:stair([870,1039,1014,1040,1008,1497,858,1465]),
  tile:corner([548,210,638,197,637,330,550,351]),
  glass:corner([393,552,584,495,584,614,393,673]),
  transom:corner([397,552,584,494,584,532,397,590]),
  panel:corner([418,692,571,651,568,717,418,752])
}
const map=(f,k,x,y,d,b,h,gain=1.18,more)=>f.paint(...images[k],x,y,d,b,h,{gain,...more})
function rim(f,x,y,d,b,h,t,c){
  for(const s of S){
    f.bar(x+s*(b-t)/2,y,d,t,h,.052,c)
    f.bar(x,y+s*(h-t)/2,d,b-t,t,.049,c)
  }
}
function ellipse(f,x,y,d,b,h,col){
  f.solid(x,y,d,new T.CircleGeometry(1,22).scale(b,h,1),col)
}
function ring(f,x,y,d,b,h,r,c){
  f.solid(x,y,d,new T.TorusGeometry(b,r,5,25).scale(1,h/b,1),c)
}
function carved(f,x,y,d,b=.39,h=.8){
  // The scroll rolls up into the horizontal shelf then turns under at the wall.
  const sh=new T.Shape()
  sh.moveTo(0,0);sh.lineTo(d,0);sh.lineTo(d,-h*.224)
  sh.bezierCurveTo(d*1.03,-h*.58,d*.69,-h*.536,d*.56,-h*.552)
  sh.bezierCurveTo(d*.288,-h*.616,d*.445,-h*1.082,d*.13,-h)
  sh.lineTo(.01,-h);sh.closePath()
  f.solid(x+b*.5,y,0,new T.ExtrudeGeometry(sh,{depth:b,curveSegments:6,bevelEnabled:false}).rotateY(-pi/2),stone)
  f.box(x,y-.043,d*.5,b+.096,.094,d+.086,ivory)
  map(f,'braces',x,y-h*.418,d+.015,b*.88,h*.306,1.32)
  for(const s of S){
    f.paint(...images.head,x+s*(b*.5+.006),y-h*.536,d*.699,d*.545,h*.472,{side:s,gain:1.31})
    f.ball(x+s*b*.5,y-h*.773,d*.197,.048,.103,.103,ivory,6)
  }
}
function detail(f,x,y,b,h,d=.187){
  f.box(x,y+h/2,d/2,b,h,d,pine)
  map(f,'shutter',x,y+.026,d+.008,b-.043,h-.052,1.98)
  rim(f,x,y+h/2,d+.037,b,h,.065,pine)
  f.bar(x,y+h/2,d+.052,.062,h,.072,pine)
  for(let j=1;j<23;j++)f.bar(x,y+j*h/23,d+.024,b,.021,.051,0x404835)
}
// Lower windows have a roundel, two reversed scrolls and a broken hood.
// The upper row alternates a triangular pediment and a segmental one.
function palaceWindow(f,x,y,upper,blank=false,open=false,pointed=false){
  const b=upper?1.615:1.409,h=upper?3.182:2.874
  f.box(x,y+h/2,.069,b+.321,h+.27,.137,ivory)
  if(blank)f.box(x,y+h/2,.147,b,h,.073,stone)
  else if(open||upper){
    const H=h*(open?.345:.292)
    f.box(x,y+h/2,.153,b,h,.097,ink)
    detail(f,x,y,b,h-H,.211)
    map(f,'bow',x,y+h-H,.214,b,H,1.61)
    for(const s of S)f.bar(x+s*b*.464,y+h-H/2,.254,.062,H,.072,pine)
    f.bar(x,y+h-H/2,.261,.051,H,.068,pine)
    f.bar(x,y+h-H*.473,.258,b,.046,.068,pine)
    glass(f.w,f,x,y+h-H,.238,b,H)
  }else detail(f,x,y,b,h,.201)
  for(const a of S){
    f.box(x+a*(b/2+.107),y+h/2,.164,.087,h+.136,.092,stone)
    f.box(x+a*(b/2+.166),y+h/2,.172,.063,h+.142,.131,ivory)
  }
  ledge(f,x,y-.013,b+.537,.352)
  if(upper){
    ledge(f,x,y+h+.496,b+.77,.388)
    pediment(f,x,y+h+.537,b+.627,.422,pointed,.215)
    f.box(x,y+h+.167,.17,b+.25,.148,.124,stone)
  }else{
    const v=y+h+.687
    arc(f,x,v,.192,1.55,.675,.158,.306,ivory)
    arc(f,x,v,.316,1.76,.791,.053,.228,stone)
    ellipse(f,x,v,.206,.436,.456,0xb89d75)
    ring(f,x,v,.249,.423,.455,.078,ivory)
    ring(f,x,v,.276,.341,.363,.036,stone)
    map(f,'disc',x,v-.285,.293,.569,.577,1.25)
    for(const s of S){
      f.box(x+s*.857,v-.048,.262,.356,.112,.294,stone)
      f.ball(x+s*.735,v-.357,.185,.131,.201,.092,ivory,8)
      ring(f,x+s*.735,v-.368,.278,.076,.083,.023,stone)
    }
  }
}
function pilaster(f,x,w=.548,baseY=-2.168,top=10.18){
  f.box(x,(top+baseY)/2,.145,w,top-baseY,.302,stone)
  for(const [y,h,d,b]of [[baseY+.041,.243,.43,.19],[baseY+.248,.131,.368,.118],
    [2.925,.155,.327,.129],[3.175,.283,.462,.206],[3.389,.121,.494,.282],
    [3.714,.14,.352,.105],[9.282,.418,.36,.069],[9.633,.165,.452,.106]]){
    f.box(x,y,d*.5,w+b,h,d,ivory)
  }
  map(f,'crown',x,9.084,.341,w+.078,.395,1.318)
}
function palaceCourses(f){
  const b=f.L,x=b/2
  for(const [y,h,d,c]of [[-2.775,.248,.151,stone],[-2.591,.098,.258,ivory],
    [2.908,.137,.202,stone],[3.102,.215,.248,ivory],[3.262,.11,.367,stone],[3.408,.113,.401,ivory],
    [3.883,.094,.235,stone],[9.522,.154,.277,ivory],[9.738,.206,.39,stone],
    [9.914,.147,.515,ivory],[10.093,.163,.57,stone]])f.box(x,y,d/2,b,h,d,c)
  for(let i=0;i<Math.floor(b/.338);i++)f.bar((i+.5)*.338,9.607,.292,.124,.124,.199,0xcfbc97)
  pilaster(f,.284);pilaster(f,b-.284)
}
// A ruled surface following any straight chord of a projecting wooden case.
// The mitre at Melita and the bowed middle of the palace use the same joinery.
function chord(f,x,z,X,Z){
  const L=Math.hypot(X-x,Z-z),a=(X-x)/L,b=(Z-z)/L,yaw=-Math.atan2(b,a)
  const point=(u,d)=>[x+a*u-b*d,z+b*u+a*d]
  const face={w:f.w,L,solid(u,y,d,g,c){
    const [p,q]=point(u,d)
    f.solid(p,y,q,g.rotateY(yaw),c)
  },box(u,y,d,W,h,t,c){
    const [p,q]=point(u,d)
    f.w.box(...world(p,y,q),W,h,t,c,f.yaw+yaw)
  }}
  function world(p,y,q){const [X,Z]=f.at(p,q);return [X,y,Z]}
  face.bar=face.box
  face.paint=sheet(f.w,face)
  return face
}
function band(f,front,y,c,thick){
  const shape=new T.Shape()
  shape.moveTo(front[0][0],0)
  for(const [x,z]of front)shape.lineTo(x,-z)
  shape.lineTo(front.at(-1)[0],0)
  shape.closePath()
  f.solid(0,y,0,new T.ExtrudeGeometry(shape,{depth:thick,bevelEnabled:false}).rotateX(-pi/2),c)
}
function pane(f,y,h,c,n,k,dark=false){
  const B=f.L,H=h-.756,v=y+.719
  f.box(B/2,y+h*.5,-.084,B+.031,h,.16,c)
  map(f,k,B*.5,v,.003,B-.031,H-.027,dark?1.31:1.025,{sx:n*2,sy:4})
  if(k!=='bowEnd'&&k!=='side')glass(f.w,f,B/2,v,.012,B-.044,H-.043)
  for(let i=0;i<=n;i++){
    f.bar(i*B/n,v+H*.5,.047,i===n||!i?.098:.061,H,.095,c)
  }
  for(const [Y,w,d]of [[y+.042,.081,.126],[y+.661,.071,.091],[v,.086,.133],
    [y+h-.478,.07,.08],[y+h-.173,.095,.103],[y+h-.06,.122,.181],[y+h+.042,.069,.226]])
    f.bar(B/2,Y,d*.22,B+.043,w,d,c)
  const count=Math.max(1,Math.floor(n/2))
  for(let j=0;j<count;j++)rim(f,B/count*(j+.5),y+.359,.026,B/count-.094,.435,.037,c)
}
function casework(f,x,y,b,h,d,n,k,supports=3){
  const c=k==='pane'?0x172f2a:k==='glass'?teal:pine
  const l=x-b/2,r=x+b/2
  f.box(x,y-.111,d/2,b+.109,.202,d+.116,ivory)
  f.box(x,y+h-.028,d/2,b+.201,.107,d+.17,ink)
  pane(chord(f,l,d,r,d),y,h,c,n,k)
  for(const s of S)pane(s===1?chord(f,r,d,r,0):chord(f,l,0,l,d),y,h,c,1,k==='pane'?'return':'side',true)
  for(let i=0;i<supports;i++)carved(f,l+.302+(b-.604)*i/(supports-1),y-.211,d*.963,.398,.91)
  if(k==='pane')for(const s of S)map(f,'apron',x+s*b*.241,y+.148,d+.064,b*.39,.423,.91)
}
function portico(f,o){
  const x=o.centre,g=f.grade(x),y=g+.769,Y=3.838
  const v=annaDoor(f,o,pine,o.r)
  // Five low stone treads fan out to the pavement. Keep the visual recess
  // closed at the original perimeter and register the raised stair edge.
  for(let i=0;i<5;i++){
    const d=.332*(5-i),h=.154*(i+1)
    f.box(x,v+h/2-.115,d*.5,3.317-i*.074,h+.229,d,stone)
    f.box(x,v+h,d-.036,3.379-i*.074,.046,.149,ivory)
  }
  f.box(x,y-.119,-o.depth*.48,o.width,.242,o.depth*.931,stone)
  f.w.block(...f.at(x,.825),5.044,1.667,f.yaw)
  for(const s of S){
    const u=x+s*2.046
    f.box(u,g+.238,.995,1.077,1.343,1.19,base)
    for(const [a,h,r]of [[.836,.171,.597],[.972,.147,.504],[1.115,.138,.474],[1.21,.095,.417]]){
      f.column(u,g+a,.996,r,r+.025,h,ivory,20)
    }
    const cap=2.311
    f.column(u,(g+1.239+cap)/2,.996,.349,.408,cap-g-1.239,ivory,32)
    for(const [a,r,h]of [[-.065,.385,.113],[.015,.424,.067],[.151,.468,.198],[.277,.508,.073]])
      f.column(u,cap+a,.996,r,r-.018,h,ivory,20)
    for(const [a,h,b]of [[.407,.17,1.123],[.565,.148,1.294],[.863,.444,1.041],[1.123,.108,1.277]])
      f.box(u,cap+a,.997,b,h,b,stone)
    f.box(u,(v+2.97)/2,.096,.693,2.97-v,.241,stone)
    pilaster(f,x+s*2.647,.41,g+.056)
    const a=x+s*1.423
    f.column(a,g+.299,1.786,.117,.139,.808,stone,8)
    f.column(a,g+.747,1.786,.064,.121,.103,ivory,8)
  }
  const profile=[[-2.723,1.411],[-1.214,1.497],[-.485,1.657],[.485,1.657],[1.214,1.497],[2.723,1.411]]
  for(const [d,H,t,c]of [[-.31,3.305,.145,stone],[-.202,3.45,.092,ivory],[-.085,3.542,.084,stone],
    [.087,3.626,.179,ivory],[.047,3.806,.069,stone],[.142,7.232,.095,ink]]){
    band(f,profile.map(([u,z])=>[x+u,z+d]),H,c,t)
  }
  const pts=[[-2.723,0],...profile,[2.723,0]]
  for(let j=1;j<pts.length;j++){
    const [a,z]=pts[j-1],[b,Z]=pts[j]
    pane(chord(f,x+a,z,x+b,Z),Y,3.393,pine,1,j===1||j===pts.length-1?'bowEnd':'bow',true)
  }
  carved(f,x,3.296,1.577,.601,1.282)
  map(f,'leaf',x,1.76,.576,.566,1.161,1.12,{sx:9,sy:14,relief:(s,t)=>.095*Math.sin(s*pi)*Math.sin(t*pi)})
  arc(f,x,v+o.height-o.r,.208,o.width+.189,o.r+.085,.098,.256,ivory)
  arc(f,x,7.163,.108,3.13,1.216,.177,.199,stone)
  for(const s of S){
    const u=x+s*.704
    f.solid(u,9.388,.429,new T.SphereGeometry(1,12,8).scale(.741,.827,.438),stone)
    f.column(u,10.013,.492,.561,.463,.235,ivory,12)
    for(let i=-2;i<=2;i++)f.ball(u+i*.208,10.203-Math.abs(i)*.045,.537,.126,.188,.102,stone)
    for(const t of S)ring(f,u+t*.587,9.087,.455,.187,.255,.074,ivory)
  }
  map(f,'badges',x,8.564,.858,3.154,1.686,1.16,{sx:34,sy:15,
    outer:s=>.636+.354*Math.min(1,Math.max(0,(Math.sin(s*pi*2)**2-.062)*3.4)),
    relief:(s,t)=>.151*Math.sin(s*pi*2)**2*Math.sin(t*pi)})
  label(f,x+1.731,g+2.079,.263,.457,.412,['OFFICE OF THE','ATTORNEY','GENERAL','53'])
}

function label(f,x,y,d,b,h,lines,c='#32332f',bg='#e5e0d2'){
  const a=document.createElement('canvas');a.width=512;a.height=Math.round(512*h/b)
  const k=a.getContext('2d')
  k.fillStyle=bg;k.fillRect(0,0,a.width,a.height);k.lineWidth=6
  k.strokeStyle=c;k.strokeRect(7,7,a.width-14,a.height-14)
  k.fillStyle=c;k.textAlign='center';k.textBaseline='middle'
  const step=a.height*.779/lines.length
  k.font='bold '+Math.min(step*.82,456/Math.max(...lines.map(s=>s.length))/.61)+'px Georgia'
  for(const [i,line]of lines.entries())k.fillText(line,a.width*.5,a.height*.5+step*(i-(lines.length-1)/2),451)
  const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
  f.box(x,y,d-.039,b+.031,h+.027,.073,0x958366)
  f.solid(x,y,d,new T.PlaneGeometry(b,h),new T.MeshLambertMaterial({map}))
}
function cellar(f,x,y,b,h){
  annaGrate(f,x,y,b,h)
  for(let i=-3;i<=3;i++)f.bar(x+i*.122*b,y+h/2,.133,.021,h,.025,ink)
  for(let i=0;i<4;i++)f.bar(x,y+(.5+i)*h/4,.144,b,.021,.022,black)
  f.box(x,y+h+.109,.135,b+.42,.198,.234,stone)
}
function admiral(f,edge,doors){
  palaceCourses(f)
  if(edge===3){
    portico(f,doors[0])
    for(const [i,x]of [2.548,6.222,15.473,19.096,22.718].entries()){
      palaceWindow(f,x,-1.926,false)
      palaceWindow(f,x,3.927,true,false,false,i===0||i===3)
      const y=f.grade(x)+.04
      cellar(f,x,y,1.198,Math.max(.393,-2.819-y))
      for(const s of S)map(f,'stone',x+s*1.073,y-.147,.027,.693,-2.736-y,1.17)
    }
  }else{
    const positions=[4.37,8.671,12.225,15.792,19.328,22.887,26.463,30.014]
    for(const [i,x]of positions.entries()){
      palaceWindow(f,x,-1.926,false,!i,i>=1&&i<=4)
      if([0,3,6,7].includes(i))palaceWindow(f,x,3.927,true,!i,false,i===0||i===7)
      else{
        pediment(f,x,7.894,2.319,.437,i%2===0,.207)
        if(i===1||i===5)annaGrate(f,x,8.61,.635,.409)
      }
      if(i===1||i===2)cellar(f,x,-4.441,1.002,1.084)
    }
    casework(f,10.448,3.911,6.217,3.508,1.226,6,'sash')
    casework(f,21.108,3.911,6.217,3.508,1.226,6,'sash')
    for(const x of [2.261,4.372,6.452]){
      f.box(x,-3.713,.028,1.858,1.886,.071,stone)
      f.box(x,-2.84,.052,1.799,.071,.085,base)
    }
    for(const x of [18.648,24.817,27.102,30.91])cellar(f,x,-5.824,.932,2.674)
    for(const x of [19.03,21.717,24.817,27.098,30.906]){
      const y=f.grade(x)+.158
      cellar(f,x,y,.947,Math.min(1.389,-6.416-y))
    }
    detail(f,21.706,-5.923,1.087,2.226)
    arc(f,21.706,-3.708,.099,1.081,.414,.097,.174,stone)
    for(const o of doors)annaDoor(f,o,o.c,o.r)
    for(const x of [16.871,25.958,31.817])f.box(x,-4.884,.071,.089,4.25,.153,stone)
    f.box(15.792,-3.059,.109,.578,.337,.184,base)
    annaWire(f,[[1.112,2.725,.246],[5.213,2.657,.29],[6.862,2.627,.283],[6.986,-1.566,.173],[7.379,-2.012,.17],[12.94,-2.121,.167]],.019,black,18)
  }
}
// The partly enclosed, bevelled case spans the Melita / Old Mint corner.
// Its front and the bevel are drawn from the Melita frame, with no second
// end panel on the Old Mint return.
function wrap(f,isMelita){
  const g=-9.519,b=4.067,d=.931,h=3.237
  const A=isMelita?-.32:f.L-b,B=isMelita?b:f.L+.32
  pane(chord(f,A,d,B,d),g,h,teal,5,'glass')
  f.box((A+B)/2,g-.121,.496,B-A+.107,.226,1.06,stone)
  f.box((A+B)/2,g+h+.011,.502,B-A+.129,.103,1.074,ink)
  pane(isMelita?chord(f,b,d,b,0):chord(f,A,0,A,d),g,h,teal,1,'glass')
  for(let j=0;j<3;j++)carved(f,isMelita?.631+j*1.514:f.L-.631-j*1.514,g-.224,.905,.377,.979)
  if(isMelita){
    pane(chord(f,-.949,.329,-.32,d),g,h,teal,1,'glass')
    for(const v of [g-.18,g+h-.054])f.box(-.272,v,.283,.985,.15,.994,v<g?stone:ink)
    carved(f,-.149,g-.234,1.079,.421,1.008)
  }
  const u=isMelita?.718:f.L-.718
  f.box(u,-5.194,.066,.821,7.659,.127,stone)
  f.solid(u,-4.251,.151,new T.SphereGeometry(1,9,6).scale(.509,.653,.19),stone)
  map(f,'tile',u,-5.043,.312,1.036,1.629,1.136,{sx:8,sy:12,relief:(s,t)=>.156*Math.sin(s*pi)*Math.sin(t*pi)})
  for(const s of S)ring(f,u+s*.383,-4.087,.31,.12,.141,.047,stone)
  f.box(u,-16.05,.108,.664,1.738,.25,base)
  ledge(f,u,-15.078,.764,.282)
  ellipse(f,u,-14.061,.273,.32,.32,0xb43532)
  f.bar(u,-14.061,.291,.534,.102,.037,0xe6dfd1)
}
function doors(f,entries){
  for(const o of entries){
    const {centre:x,width:b,height:h,depth:z,c,r,kind:k}=o
    const y=annaDoor(f,o,c,r)
    if(k==='service'){
      for(const s of S){
        const a=x+s*b*.233
        f.bar(a,y+3.101,-z+.148,.564,.682,.079,0x98633d)
        rim(f,a,y+3.101,-z+.198,.591,.731,.046,pine)
        for(const xx of S)f.bar(a+xx*.104,y+3.101,-z+.232,.031,.691,.031,green)
      }
    }
    if(k==='fan'||k==='scaglia'){
      map(f,'fan',x,y+h-.543,-z+.177,b-.121,.467,1.33)
      f.bar(x,y+h-.579,-z+.182,b,.088,.061,c)
      if(k==='fan'&&x<25)map(f,'lower',x,y+.182,-z+.16,b-.108,h-.842,1.281)
    }
    if(k==='hub'||k==='hood'||k==='scaglia'){
      const pale=k==='scaglia'?0xb5ac99:stone
      for(const s of S){
        const u=x+s*(b/2+.235)
        f.box(u,y+h/2,.109,.279,h,.219,pale)
        f.box(u,y+.343,.151,.358,.751,.309,pale)
        f.box(u,y+h-.239,.181,.384,.317,.367,pale)
      }
      ledge(f,x,y+h+.164,b+.952,.431)
      if(k==='scaglia'){
        label(f,x+1.683,y+2.242,.174,1.156,.265,['Casa Scaglia'])
        label(f,x+1.657,y+1.935,.163,.661,.275,['ARTS COUNCIL','MALTA'],'#f5ede4','#4d263b')
        label(f,x-.43,y+2.625,-z+.254,.209,.179,['16'],'#e9e9e4','#201f1e')
      }else if(k==='hub'){
        label(f,x-1.856,y+2.51,.182,.484,.319,['SERVIZZ.GOV','72'])
        for(const s of S){
          const u=x+s*1.682
          ellipse(f,u,y+2.019,.143,.382,.478,ink)
          ring(f,u,y+2.019,.157,.414,.501,.073,stone)
          for(let i=-2;i<=2;i++)f.bar(u+.116*i,y+2.019,.18,.019,.916-.062*i*i,.034,black)
        }
      }
    }
    if(!k&&!r)ledge(f,x,y+h+.301,b+.629,.249)
  }
}
function stacks(f,axes){
  for(const [x,y,dy,style,c,b=2.433]of axes){
    for(const [j,k]of [...style].entries()){
      const v=y+j*dy
      if(k==='g')gallery(f,x,v,b,c,b>3?5:3,Math.min(2.691,dy-.441),.892)
      if(k==='r'||k==='p'){
        sash(f,x,v+.076,1.171,2.216,c)
        metal(f,x,v,b-.222,k==='r'?black:cream,.594,k==='p')
      }
      if(k==='s'||k==='l'||k==='o')sash(f,x,v+.372,1.124,Math.min(2.026,dy-1.092),c,k==='s'?'':k)
      if(k==='t')sash(f,x,v+.31,.97,1.189,c)
    }
  }
}
function melita(f){
  wrap(f,true)
  for(const x of [3.885,8.069,12.121,16.314]){
    const y=-12.901
    sash(f,x,y,1.592,2.816,teal,'o')
    if(x>5){
      sash(f,x,-9.143,1.442,2.984,teal,x===8.069?'l':'o')
      ledge(f,x,-5.837,2.063,.293)
    }else sash(f,x,-5.204,1.451,2.726,teal,'l')
    if(x===12.121)annaGrate(f,x,-16.325,.969,1.991)
  }
  f.box(1.71,-11.685,.091,.392,1.308,.187,0xd6b66c)
  ellipse(f,10.112,-7.63,.125,.446,.531,0x7194a1)
  ring(f,10.112,-7.63,.172,.474,.573,.051,teal)
  f.bar(10.112,-7.63,.176,.036,1.056,.042,slate)
  f.bar(10.112,-7.63,.176,.904,.036,.042,slate)
  ledge(f,8.135,-13.041,2.414,.353)
  casework(f,21.979,-9.166,5.822,2.803,1.086,7,'sash')
  stacks(f,[[20.035,-13.056,3.824,'o-s',old],[23.853,-13.056,3.824,'l-lt',pine],
    [27.158,-13.259,3.103,'ogrt',green],[30.063,-13.259,3.103,'rolt',slate],
    [34.001,-13.259,3.103,'ggrt',pine,2.784],[37.038,-13.259,3.103,'lsot',cream],
    [40.192,-13.111,3.171,'rglst',cream],[43.056,-13.111,3.171,'ggost',pine,2.543],
    [45.811,-13.111,3.171,'olrlt',smoke]])
  for(const x of [18.734,27.97,32.122,36.079,40.716,45.485])annaGrate(f,x,f.grade(x)+.572,.975,1.514)
  annaPipe(f,18.152,f.grade(18.152),13.524)
  annaPipe(f,39.011,f.grade(39.011),15.645)
}
function mintHouses(f){
  // VAL 423 and 1313 face up the slope. The first door in that view
  // belongs under the two-light end window next to the green return.
  wrap(f,false)
  sash(f,31.836,-12.978,1.352,2.145,teal)
  sash(f,31.836,-5.287,1.421,2.887,teal,'l')
  for(const x of [17.518,20.663,23.93,27.044]){
    sash(f,x,-9.664,1.361,2.223,teal,x===20.663?'o':'l')
    sash(f,x,-5.984,1.341,2.488,teal,'l')
  }
  for(const x of [17.518,23.93]){
    f.box(x,-11.531,.061,1.428,2.112,.128,stone)
    f.box(x,-11.214,.147,1.17,.562,.079,base)
    ledge(f,x,-12.634,1.661,.256)
    ledge(f,x,-10.239,1.717,.252)
  }
  annaGrate(f,27.026,-12.287,.996,.837)
  f.box(27.021,-13.697,.065,1.441,.877,.127,base)
  for(const x of [16.326,22.272,25.61]){
    const y=f.grade(x)
    annaPipe(f,x,y,-2.809-y,0xb19070)
  }
  annaWire(f,[[25.61,-13.104,.147],[26.327,-13.19,.179],[26.594,-13.344,.087]],.061,0xc2ab82,5)
  ledge(f,20.663,-9.889,2.086,.468)
  for(const a of S)carved(f,20.663+a*.61,-10.064,.452,.235,.429)
  casework(f,10.006,-4.433,8.876,3.218,1.141,10,'pane',7)
  stacks(f,[[2.434,-6.654,3.03,'go',green],[6.575,-6.654,3.03,'s-l',earth],
    [10.376,-6.654,3.03,'--t',slate],[13.759,-6.654,3.03,'s-l',earth]])
  for(const x of [4.621,8.559,12.475])annaGrate(f,x,f.grade(x)+.511,.819,1.546)
}
function scaglia(f){
  // No. 15 is the last narrow door in the long case, immediately
  // downhill of the lettered Casa Scaglia surround. Six large consoles
  // and a smaller terminal stone project high above the handrail.
  const g=f.grade(24.368),Y=g+4.586
  casework(f,19.604,Y,8.532,3.069,1.176,12,'pane',7)
  for(const x of [13.115,16.035,19.228,22.276]){
    const v=Y-3.976
    detail(f,x,v,1.103,2.514)
    if(x<14)ledge(f,x,v+2.824,1.615,.221)
    if(x<20)cellar(f,x,f.grade(x)+.177,.838,1.076)
  }
  for(const x of [25.443,25.831,26.19]){
    f.box(x,Y-.748,.169,.268,.435,.207,0xc0b39b)
  }
  annaWire(f,[[13.178,Y-.886,.167],[19.137,Y-.924,.165],[24.203,Y-.924,.154],
    [25.738,Y-.864,.207],[25.612,Y-.355,.23],[27.489,Y-.2,.243],[30.376,Y+.669,.2]],.021,ink,14)
  f.ball(26.569,Y-1.027,.241,.128,.099,.117,cream,8)
  f.ball(26.569,Y-1.044,.342,.045,.045,.039,black,7)
  const c=f.grade(30.472)+4.746
  annaGrate(f,27.551,f.grade(27.551)+.865,.965,1.787)
  for(const x of [30.472,34.478]){
    sash(f,x,c,1.497,2.548,pine,'o')
    ledge(f,x,c-.036,2.143,.515)
    for(const s of S)carved(f,x+s*.673,c-.231,.43,.247,.643)
    pediment(f,x,c+2.966,2.158,.45,true)
    sash(f,x,c+4.011,1.261,2.129,pine,'l')
    if(x<31)sash(f,x,c+7.058,.974,1.225,slate)
  }
  annaWire(f,[[26.732,c-.69,.18],[26.711,c+.959,.391],[26.689,c+1.475,.876],[26.695,c+1.611,1.063]],.033,slate,9)
  f.ball(26.695,c+1.58,1.137,.132,.097,.234,old)
  for(const x of [37.344,40.391,46.27,50.328])annaGrate(f,x,f.grade(x)+.84,.967,1.856,true)
  for(const [x,y]of [[37.344,.785],[40.391,.785],[43.791,1.446],[48.272,1.446]]){
    sash(f,x,y,1.342,2.411,pine,x<44?'l':'o')
    ledge(f,x,y-.026,1.893,.348)
    if(x<42)for(const s of S)carved(f,x+s*.596,y-.201,.29,.192,.485)
    sash(f,x,y+3.786,1.176,1.81,smoke,'l')
  }
  annaPipe(f,42.047,f.grade(42.047),10.882)
  annaPipe(f,8.397,f.grade(8.397),12.191)
  for(const x of [2.489,6.535,10.34]){
    const y=x>9?-7.396:-8.293
    sash(f,x,y,1.114,2.09,green,'l')
    if(x>9)metal(f,x,y,1.641,ink,.494)
    else gallery(f,x,y+3.066,2.624,x<4?pine:smoke)
    if(x>9)sash(f,x,y+3.174,1.022,2.041,green)
    sash(f,x,y+6.062,.973,1.538,pine)
  }
}
function southStreet(f){
  // At the left of Vincentz's oblique view, two peaked hoods and the
  // central rounded pediment stand out against a plain upper storey.
  const v=-1.312
  for(const x of [6.874,14.328]){
    sash(f,x,v,1.293,2.744,pine,'o')
    ledge(f,x,v,1.869,.45)
    for(const s of S)carved(f,x+s*.581,v-.19,.395,.192,.716)
    pediment(f,x,v+3.065,2.274,.535,true)
    cellar(f,x,f.grade(x)+.037,1.06,1.039)
  }
  pediment(f,10.477,1.048,2.804,.864,false)
  for(const s of S)f.box(10.477+s*1.162,-.955,.142,.245,3.954,.287,stone)
  f.box(10.477,1.978,.226,.227,.264,.273,ivory)
  for(const x of [1.598,16.213])annaGrate(f,x,-1.936,.874,1.669,x<2?0:1)
  ledge(f,10.122,2.733,20.107,.236)
  for(const x of [2.041,6.854,10.463,14.345,18.386])sash(f,x,3.164,1.163,2.68,pine,x===14.345?'o':'l')
  for(const x of [4.084,12.68,16.27])annaGrate(f,x,6.914,.466,.551)
  annaPipe(f,15.676,-2.96,10.891,0x534b3f)
  annaWire(f,[[15.69,1.816,.165],[17.163,1.519,.215],[19.758,1.783,.116]],.023,black)
  annaWire(f,[[16.524,1.906,.156],[16.524,2.054,.689],[16.524,1.969,1.01]],.031,ink)
  f.column(16.524,1.687,1.01,.194,.138,.415,0xffe8c3,5)
  f.column(16.524,1.943,1.01,.026,.237,.159,ink,5)
  f.column(16.524,1.457,1.01,.161,.088,.082,ink,5)
  for(const s of S)f.bar(16.524+s*.149,1.685,1.081,.031,.441,.031,ink,-s*.117)
}
function lowerSteps(f){
  stacks(f,[[2.649,-12.426,3.065,'glgrt',green],[5.138,-12.426,3.065,'olslt',cream],
    [7.676,-11.667,3.278,'rglt',slate],[12.126,-10.696,3.032,'ogst',green],
    [15.301,-10.696,3.032,'lrot',old]])
  for(const x of [5.121,10.173,14.885])annaGrate(f,x,f.grade(x)+1.069,.944,1.473,true)
  annaPipe(f,9.557,f.grade(9.557),16.037)
}
function parapets(f,levels,bays){
  let l=0
  for(const [end,y]of levels){
    const r=end*f.L/bays.length
    ledge(f,(l+r)*.5,y-.146,r-l,.371)
    f.box((l+r)*.5,y+.142,.061,r-l,.473,.211,stone)
    f.box((l+r)*.5,y+.415,.097,r-l,.092,.304,ivory)
    l=r
  }
}
export function admiralty(w,face,id,edge,bays,piece){
  const plan=rows[id*10+edge]
  if(!plan)return false
  const f={...face,w,paint:sheet(w,face)}
  f.bar=(x,y,d,b,h,t,c,a=0,k=0)=>piece&&!k?piece(face,x,y,d,b,h,t,c,Math.min(b,h)<.077,a):face.box(x,y,d,b,h,t,c,a,k)
  if(id===palace){
    admiral(f,edge,plan.doors)
    return true
  }
  parapets(f,plan.levels,bays)
  doors(f,plan.doors)
  if(edge===0)melita(f)
  if(edge===1)lowerSteps(f)
  if(edge===2)scaglia(f)
  if(edge===3)southStreet(f)
  if(edge===6)mintHouses(f)
  return true
}
