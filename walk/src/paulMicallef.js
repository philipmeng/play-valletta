import * as T from 'three'
import {annaFrame,annaWire,annaPipe} from './annaStreet.js'
import {trim,shopText,consoleBracket,shutters} from './melitaShops.js'
import {arc,crown} from './merchantsStone.js'
import {glass,surface} from './storefront.js'

// St Paul, measured downhill from the corner with Melita. The two shops
// flank the arch of no. 21. The red timber pair comes AFTER this group.
// Three tall shell cuts also take out the wall behind the recessed loggias.
export const paulMicallefCuts=[
  [16.906,1.642,1.064,2.944],[19.195,1.121,.944,3.47],
  [22.417,2.839,3.69,6.531],[25.182,1.376,1.073,6.802],[27.914,2.431,3.45,7.089],
  [30.348,.829,.864,2.793],[31.572,.972,.937,2.937],[33.267,1.771,.794,2.719],
  [34.976,1.044,.911,3.16],[37.134,1.307,.96,2.798],[39.869,2.449,.83,2.602],
  [42.984,1.448,.98,4.225],[46.854,.971,.819,2.354]
]
const [brown,blueDoor,cake,centre,cafe,worn,pink,shut,honey,ironDoor,cloth,carved,low]=paulMicallefCuts
const S=[-1,1],pi=Math.PI,stone='stone',pale='light',old='dark',iron=0x272824,dusk=0x1f2020,
  ink=0x232b2d,ash=0x858170,leaf=0x294339,brass=0xae884b,ochre=0xc3a16b,snow=0xf4ead8,
  blue=0x386080,blueLight=0x7896aa,wine=0x803136,rose=0x9e4751,oak=0x643629,
  dark=0x24312d,black=0x1b2525,white=0xe9e3d5,slate=0x6e7676,linen=0xe0cc9f
const pane=q=>['mc-gallery',568,424,q]
const panes=[pane([337,138,348,145,349,168,337,163]),pane([357,151,367,156,369,181,358,176]),
  pane([376,161,385,166,387,192,377,188]),pane([392,173,401,179,404,206,394,201])]
function sill(f,u,y,b,d=.227){
  f.box(u,y-.092,d*.34,b-.064,.137,d*.761,stone)
  f.box(u,y-.027,d*.45,b,.083,d,pale)
}
function fill(f,c,from,to,mat=stone){
  if(to>from)f.box(c[0],(from+to)*.5,-c[2]/2,c[1],to-from,c[2],mat)
}
function floor(f,c){
  const [x,b]=c,y=Math.max(f.grade(x-b/2),f.grade(x+b/2))+.078
  fill(f,c,y-.446,y,pale)
  f.box(x,y-.125,.063,b+.039,.237,.149,stone)
  f.box(x,y-.042,.087,b+.071,.076,.198,pale)
  return y
}
function plaque(f,u,y,d,b,n){
  f.bar(u,y,d,b,.143,.028,0x323232)
  shopText(f,u,y,d+.018,b*.819,.122,n,'#f1eee5',null,'bold 1em Georgia')
}
function bow(f,c,y,r){
  const [u,b,d]=c,sp=new T.Shape()
  sp.moveTo(-b/2,r+.013)
  for(let j=0;j<=20;j++)sp.lineTo(-Math.cos(j*pi/20)*b/2,Math.sin(j*pi/20)*r)
  sp.lineTo(b/2,r+.013);sp.closePath()
  f.solid(u,y,-d,new T.ExtrudeGeometry(sp,{depth:d+.021,bevelEnabled:false}),pale)
  arc(f,u,y,.089,b,r,.146,.207,pale)
  arc(f,u,y,.144,b+.271,r+.138,.051,.079,stone)
}
function door(f,c,col,r=0,tip=false){
  const [u,b,d,h]=c,Y=f.grade(u),g=floor(f,c),z=-d+.086,H=c===centre?6.61:Y+h,
    cap=H-r,lower=cap-g
  f.bar(u,(cap+g)/2,z-.064,b,lower,.102,col)
  for(const s of S){
    const x=u+s*b*.241
    for(const [v,l] of [[.174,.232],[.501,.337],[.829,.245]]){
      trim(f,x,g+v*lower,z,b*.361,l*lower,.051,col)
      trim(f,x,g+v*lower,z+.019,b*.309,l*lower-.068,.018,tip?brass:0x352e28,.023)
    }
    f.bar(x,g+.605*lower,z+.019,b*.36,.026,.026,col)
    const y=g+1.201
    f.ball(x,y,z+.079,.051,.058,.046,brass,8)
    if(c===centre||c===carved)f.solid(x,y-.071,z+.107,new T.TorusGeometry(.084,.014,6,16),brass)
    f.bar(u+s*b*.472,g+lower*.5,z+.035,.059,lower,.055,col)
    f.box(u+s*(b/2+.092),cap-lower*.5,.061,.177,lower+.195,.155,pale)
    if(r)f.box(u+s*(b/2+.106),cap-.031,.105,.264,.136,.224,pale)
  }
  f.bar(u,g+lower/2,z+.032,.044,lower,.057,col)
  f.bar(u,cap-.067,z+.035,b,.133,.064,col)
  if(r){
    bow(f,c,cap,r)
    f.solid(u,cap,z,new T.CircleGeometry(1,20,0,pi).scale(b/2,r,1),dusk)
    if(c===carved){
      for(let j=-2;j<=2;j++){
        const x=j*b*.16,t=r*Math.sqrt(1-(j*.32)**2)
        f.bar(u+x,cap+t*.5,z+.053,.027,t,.024,iron)
      }
      for(const j of [.27,.59])f.bar(u,cap+j*r,z+.056,b*Math.sqrt(1-j*j),.026,.025,iron)
    }else for(let j=-3;j<4;j++){
      const a=j*.404
      annaWire(f,[[u,cap,z+.065],[u+Math.sin(a)*b*.354,cap+Math.cos(a)*r*.5,z+.062],
        [u+Math.sin(a)*b*.49,cap+Math.cos(a)*r,z+.065]],.012,c===centre?white:ash,5)
      if(Math.abs(j)<3)f.solid(u+j*b*.133,cap+.234*r,z+.056,
        new T.TorusGeometry(b*.066,.011,4,13),c===centre?white:ash)
    }
  }else f.box(u,H+.072,.074,b+.384,.182,.186,stone)
  if(c===centre)plaque(f,u,cap-.071,z+.089,.191,'21')
  if(c===blueDoor)plaque(f,u+b*.5+.126,Y+1.725,.167,.204,'19')
  if(c===ironDoor){
    f.bar(u,cap-.231,z+.094,b-.092,.448,.073,ink)
    for(let j=-2;j<=2;j++)for(const s of S)annaWire(f,[[u+j*.229,cap-.242,z+.143],
      [u+j*.229+s*.094,cap-.242+s*.16,z+.143],[u+j*.229,cap-.242+s*.175,z+.143],
      [u+j*.229,cap-.242+s*.111,z+.143]],.013,ash,7)
    plaque(f,u,H+.115,.183,.182,'28')
  }
}
function windowLight(f,u,y,b,h,c,depth=.168,n=2){
  f.bar(u,y+h/2,depth-.096,b,h,.084,ink)
  for(let i=0;i<n;i++){
    const x=u+((i+.5)/n-.5)*b
    surface(f,panes[(Math.floor(u)+i)%4],x,y+.031,depth-.051,b/n-.03,h-.06)
    trim(f,x,y+h/2,depth,b/n-.028,h-.045,.053,c)
    for(let j=1;j<=3;j++)f.bar(x,y+j*h/4,depth,.93*b/n,.034,.037,c)
  }
  glass(f.w,f,u,y+.048,depth-.021,b-.05,h-.098)
}
function windowFrame(f,u,y,b,h,c,cap=true){
  f.box(u,y+h/2,.037,b+.205,h+.226,.089,pale)
  windowLight(f,u,y,b,h,c);sill(f,u,y,b+.366)
  if(cap)sill(f,u,y+h+.201,b+.497,.289)
}
function support(f,u,y,b,d,n,curved=false){
  f.box(u,y-.103,d*.493,b+.105,.162,d+.084,stone)
  f.box(u,y-.024,d*.478,b+.157,.071,d+.198,pale)
  for(let i=0;i<n;i++){
    const x=u+(i/(n-1)-.5)*(b-.418)
    if(curved)consoleBracket(f,x,y-.17,d*.959,.236,.582,true)
    else{
      f.box(x,y-.293,d*.441,.232,.249,d*.917,pale)
      f.box(x,y-.415,d*.29,.228,.105,d*.681,stone,0,-.284)
    }
  }
}
// Four-light timber cases have separate return lights. The blue gallery
// apron is slatted in alternating directions. The later red and dark
// fronts use fielded panels, with different transom and roof details.
function room(f,u,y,b,h,d,c,edge,n=4,style='panel',roof=edge){
  const step=(b-.095)/n,apron=h*.29,trans=h-.547,H=trans-apron
  f.bar(u,y+h/2,d*.45,b-.058,h-.072,d*.871,dusk)
  f.bar(u,y+apron/2,d/2,b,apron,d,c)
  for(let i=0;i<n;i++){
    const x=u+(i-(n-1)*.5)*step
    surface(f,panes[(i+Math.floor(u))%4],x,y+apron+.027,d-.044,step-.029,H-.059)
    f.bar(x,y+h-.348,d-.044,step-.015,.321,.047,style==='blue'?0x92a7b2:0x6b6960)
    if(style==='dark')f.bar(x,y+apron+H/2,d+.021,step,.026,.031,c)
    if(i)f.bar(x-step/2,y+(apron+h-.097)*.5,d,.061,h-apron-.097,.093,c)
  }
  glass(f.w,f,u,y+apron+.027,d-.021,b-.142,H-.101)
  for(const s of S){
    const x=u+s*(b/2-.037)
    f.bar(x,y+apron+H/2,d*.486,.055,H,d-.113,0x53605e)
    f.bar(x,y+h-.342,d*.478,.044,.328,d-.111,0x61625d)
    for(const z of [d-.021,.065])f.bar(x,y+h/2,z,.117,h,.118,c)
    for(const k of [.114,apron-.127,apron,trans,h-.155])f.bar(x,y+k,d*.507,.118,.067,d,c)
    f.bar(x+s*.052,y+apron*.5,d*.485,.054,apron-.291,d-.261,edge)
    f.bar(x+s*.077,y+apron*.5,d*.485,.026,apron-.353,d-.313,c)
  }
  const panels=style==='red'?2:style==='rib'?1:3
  for(let i=0;i<panels;i++){
    const centre=panels===3&&i===1,w=panels===3?b*(centre?.451:.218):b/panels-.132,
      x=u+(panels===3?(i-1)*.353*b:(i-(panels-1)*.5)*b/panels)
    trim(f,x,y+apron*.49,d+.023,w,apron-.173,.043,edge)
    trim(f,x,y+apron*.49,d+.043,w-.056,apron-.227,.037,c)
    if(style==='blue'||style==='rib'){
      const m=centre?4:style==='rib'?15:5
      for(let j=0;j<m;j++){
        const t=(j-(m-1)*.5)/m
        f.bar(x+(centre?0:t*(w-.081)),y+apron*.49+(centre?t*(apron-.254):0),d+.055,
          centre?w-.115:(w-.081)/m-.016,centre?(apron-.254)/m-.018:apron-.278,.031,edge)
      }
    }else f.bar(x,y+apron*.491,d+.041,w-.137,apron-.297,.055,c)
  }
  for(const [v,H,D,m]of [[.055,.087,.117,c],[apron-.027,.09,.134,c],[apron+.018,.047,.165,edge],
    [trans,.075,.118,c],[h-.142,.099,.19,c],[h-.054,.072,.251,edge],[h-.006,.046,.282,roof]]){
    f.bar(u,y+v,d*.493,b+D,H,d+D,m)
  }
}
function grill(f,u,y,b,h,curved=false){
  f.bar(u,y+h/2,.072,b,h,.106,dusk)
  for(let i=-3;i<=3;i++)f.bar(u+i*b*.139,y+h*.5,.154,.023,h,.03,iron)
  for(const a of [.138,.494,.825])f.bar(u,y+h*a,.162,b,.031,.026,ash)
  if(curved)arc(f,u,y+h-.178,.091,b,.181,.097,.113,pale)
}
function blueHouse(f){
  const y=floor(f,brown),[u,b,d,h]=brown
  f.bar(u,y+h/2-.068,-d+.059,b,h-.114,.1,oak)
  trim(f,u,y+h*.437,-d+.123,b-.287,h*.783,.083,0x4b3021)
  f.bar(u-.342,y+1.482,-d+.133,.406,.689,.042,0x433731)
  f.bar(u+.445,y+1.26,-d+.149,.113,.024,.033,brass)
  f.bar(u,y+2.633,-d+.113,b-.087,.191,.053,0x4b3425)
  for(const s of S)f.box(u+s*(b/2+.054),y+1.397,.037,.124,2.91,.113,pale)
  f.box(u,y+2.938,.046,b+.219,.149,.128,pale)
  door(f,blueDoor,0x225d80,.562)
  for(const [j,v]of [7.746,11.758,15.882].entries()){
    support(f,19.067,v,2.531,.866,3,true)
    room(f,19.067,v,2.511,2.984,.866,j?0x527797:blue,blueLight,4,j===2?'panel':'blue',slate)
    windowFrame(f,16.805,v+.161,1.072,2.003,blue,false)
    if(j<2)shutters(f,16.805,v+.179,.254,1.014,1.956,blue,true)
    if(j===2)sill(f,16.805,v+2.359,1.532,.233)
  }
  sill(f,18.085,7.678,4.853,.162)
  f.box(18.08,20.107,.071,4.912,.212,.213,pale)
  crown(f,15.647,20.513,19.772,.269)
  f.box(18.104,21.603,-4.089,4.723,2.718,1.803,stone)
  f.box(18.104,22.969,-4.08,4.778,.101,1.838,pale)
  annaWire(f,[[15.654,11.228,.141],[16.035,11.137,.154],[17.899,10.939,.123],[20.578,10.823,.15]],.015,iron)
  f.bar(20.343,6.843,.119,.24,.178,.163,0xccc5b3)
}

// Two different depths of hinged light, over the door at 19 and above
// the pink planked door farther down the hill.
function outward(f,x,y,z,b,h,c,tilt){
  const dy=h*Math.cos(tilt),dz=h*Math.sin(tilt)
  f.bar(x,y-dy/2,z+dz/2,b-.035,h-.053,.026,0x9ca6a4,0,-tilt)
  for(const s of S){
    f.bar(x+s*(b/2-.02),y-dy/2,z+dz/2,.045,h,.053,c,0,-tilt)
    f.bar(x,y-dy*(.5+s*.474),z+dz*(.5+s*.474),b,.045,.052,c,0,-tilt)
    f.bar(x+s*(b/2-.017),y-dy*.661,z+dz*.331,.012,.013,dz*.658,ash)
  }
}
function awning(f,x,y,b,hang,text){
  const D=1.716,r=.567,t=Math.atan2(r,D),L=Math.hypot(D,r)
  f.bar(x,y+r/2,D/2+.144,b,.036,L,snow,0,t)
  f.bar(x,y+r+.012,.133,b+.103,.091,.137,white)
  f.bar(x,y-.007,D+.149,b+.083,.051,.064,0xada597)
  for(const s of S){
    const u=x+s*(b/2-.07)
    f.bar(u,y+r/2-.055,D/2+.143,.033,.033,L,ash,0,t)
    f.bar(u,y+.038,D*.449,.031,.026,D*.823,ash,0,.042)
  }
  const p=new T.Shape(),n=Math.round(b/.221)
  p.moveTo(-b/2,0);p.lineTo(-b/2,-hang)
  for(let i=0;i<n;i++)p.quadraticCurveTo((i+.5)*b/n-b/2,-hang-.132,(i+1)*b/n-b/2,-hang)
  p.lineTo(b/2,0);p.closePath()
  f.solid(x,y-.011,D+.141,new T.ExtrudeGeometry(p,{depth:.018,bevelEnabled:false,curveSegments:5}),snow)
  if(text)shopText(f,x,y-hang*.523-.012,D+.163,b*.771,hang*.78,text,'#553d2c',null,'bold 1em Georgia')
}
function segafredo(f){
  const x=20.788,y=6.171,z=.739
  f.bar(x,y+.367,.598,.039,.038,1.096,iron)
  f.bar(x,y+.324,.113,.082,.28,.083,iron)
  for(const s of S){
    f.bar(x,y+.289,z+s*.201,.019,.17,.017,iron)
    f.solid(x,y+.414,z+s*.269,new T.TorusGeometry(.071,.011,4,14).rotateY(pi/2),iron)
  }
  const body=new T.CylinderGeometry(1,1,.096,36).rotateZ(pi/2).scale(1,.259,.454)
  f.solid(x,y,z,body,iron)
  for(const s of S){
    const turn=s*pi/2
    for(const [k,m,t]of [[1,white,.051],[.956,oak,.054],[.918,snow,.058]]){
      f.solid(x+s*t,y,z,new T.CircleGeometry(1,36).scale(.442*k,.253*k,1).rotateY(turn),m)
    }
    shopText(f,x+s*.062,y+.019,z+s*.206,.147,.349,'S','#b41e20',null,'italic bold 1em Georgia',turn)
    shopText(f,x+s*.064,y+.022,z-s*.065,.436,.222,'egafredo','#28221c',null,'bold italic 1em Arial',turn)
    shopText(f,x+s*.064,y-.081,z-s*.11,.242,.045,'ZANETTI','#8e3830',null,'bold 1em Arial',turn)
  }
}
function counter(f,c,pastries){
  const [u,b,d]=c,y=floor(f,c),height=pastries?6.024:5.617,H=height-y,mid=height-H/2,
    back=-d+.095,front=-.683,frame=pastries?0xadaca0:0x35342d
  fill(f,c,height,6.807,pale)
  f.box(u,mid,back,b,H,.111,0x514435)
  for(const s of S){
    f.bar(u+s*(b/2-.045),mid,-d/2,.079,H,d-.049,0xb99e78)
    f.bar(u+s*(b/2+.069),mid,.038,.109,H,.164,iron)
    f.bar(u+s*(b/2-.138),mid,front,.091,H,.094,frame)
    f.bar(u+s*(b/2-.019),mid,-.261,.037,H,.443,0x47443c)
  }
  f.bar(u,mid+H*.434,front,b-.11,.071,.091,frame)
  f.bar(u,y+.086,front,b-.145,.128,.102,frame)
  f.bar(u,y+H-.061,back/2,b,.088,d-.094,0x8a775f)
  for(const v of [-1.268,-2.74])f.column(u,y+H-.112,v,.149,.16,.044,0xffdaa4,12)
  // Dark, wood-lined interior and back shelving are deliberately set
  // behind the glass. Everything at ankle height is inside the opening.
  for(let i=0;i<4;i++){
    f.bar(u,y+.887+.4*i,back+.138,b-.196,.06,.307,oak)
    for(let j=-3;j<=3;j++){
      const t=(j*17+i*11+98)%5,H=.127+t*.024
      f.bar(u+b*j*.122,y+.923+.4*i+H/2,back+.163,.136,H,.133,[0xcbad75,0x8d543c,0x724331,0xb7b29c,0x8c9164][t])
    }
  }
  if(pastries){
    const x=u+.914
    trim(f,x,mid-.083,front,.881,H-.309,.066,frame)
    f.bar(x,y+.526,-1.337,.879,.856,.802,0x654b35)
    f.bar(x,y+1.507,-1.74,.905,1.295,.1,0x4e3828)
    f.bar(x,y+1.472,-.87,.921,.034,.035,brass)
    for(let i=0;i<3;i++){
      const v=y+.849+i*.379
      f.bar(x,v,-1.242,.827,.039,.676,0x968367)
      const tray=new T.PlaneGeometry(.777,.416).rotateX(-1.074)
      f.solid(x,v+.118,-1.178,tray,'shop-snacks')
      f.bar(x,v+.053,-.901,.807,.043,.062,0xd7bd84)
      f.bar(x-.197+i*.167,v+.075,-.851,.116,.068,.012,snow)
    }
    glass(f.w,f,x,y+.156,front+.013,.812,H-.367)
    f.bar(u-.422,y+1.158,front,.071,.48,.056,brass)
    // The little red ice cream pennant and dark menu by the display.
    f.bar(u-b/2-.011,y+2.299,.297,.026,.026,.531,iron)
    f.bar(u-b/2-.011,y+2.139,.383,.019,.286,.352,0xb1261e)
    for(const s of S)shopText(f,u-b/2-.011+s*.011,y+2.151,.384,.171,.164,'♡','#fff4e6',null,'bold 1em Arial',s*pi/2)
    f.bar(u+b/2-.157,y+.547,-.249,.272,.952,.089,oak)
    surface(f,'menu',u+b/2-.157,y+.121,-.194,.237,.846)
  }else{
    f.bar(u-.717,y+.513,-1.779,.636,1.008,2.048,0x674632)
    f.bar(u-.717,y+1.04,-1.803,.693,.061,2.122,0xd8c9ad)
    for(let j=0;j<2;j++){
      const z=-1.282-j*.861
      f.column(u+.02,y+.448,z,.041,.061,.749,iron)
      f.column(u+.02,y+.789,z,.166,.157,.055,oak)
      f.column(u-.56,y+1.132,z,.061,.046,.104,snow)
      f.column(u-.56,y+1.094,z,.097,.097,.015,snow)
    }
    glass(f.w,f,u-.711,y+.102,front,.757,H-.287)
  }
  f.bar(u,height+.136,.137,b+.315,.391,.262,0x272620)
  shopText(f,u,height+.139,.276,b*.867,.286,pastries?'DOLCERIA MICALLEF':'CAFE','#ceb38a',null,'bold 1em Georgia')
  shopText(f,u,height+.139,.278,b*.849,.258,pastries?'DOLCERIA MICALLEF':'CAFE','#493727',null,'bold 1em Georgia')
}
function railing(f,x,y,b,d,col){
  for(const v of [.063,.893])f.bar(x,y+v,d,b,.041,.05,col)
  for(let j=0;j<=14;j++){
    const u=x+(j/14-.5)*b
    f.bar(u,y+.491,d,.021,.882,.022,col)
    if(j<14)for(const a of [.183,.79])f.solid(u+b/28,y+a,d,
      new T.TorusGeometry(b/31,.009,4,10).scale(1,1.58,1),col)
  }
}
function loggia(f,c){
  const [u,b,d,h]=c,head=f.grade(u)+h,base=c===centre?7.263:6.813,depth=c===centre?.311:.64,wide=c===centre?1.061:1.859
  if(c===centre)fill(f,c,6.592,base,pale)
  const v=(head+base)/2
  for(const s of S){
    const W=(b-wide)/2
    f.bar(u+s*(wide+W)*.5,v,-depth/2,W,head-base,depth+.057,snow)
    f.bar(u+s*(wide/2+.017),v,-depth/2,.034,head-base,depth,ochre)
  }
  f.bar(u,v,-depth-.079,b,head-base,.131,ink)
  windowLight(f,u,base+.025,wide-.034,head-base-.039,0x8d7861,-depth+.053)
  f.bar(u,head-.036,-depth/2,wide,.067,depth,ochre)
  if(c===centre){sill(f,u,base,wide+.254);return}
  const col=0xb7b3a9,bw=wide+.19
  f.box(u,base-.089,.35,bw+.121,.178,.811,pale)
  for(const s of S)f.bar(u+s*bw*.5,base+.49,.387,.039,.963,.766,col)
  for(const s of S){
    const x=u+s*bw*.25
    f.bar(x,base+.513,.743,bw*.475,.797,.035,0x908d85)
    trim(f,x,base+.513,.776,bw*.474,.797,.049,col)
    for(let j=0;j<14;j++)f.bar(x+(j-6.5)*.063,base+.511,.769,.008,.74,.011,0xa49e92)
  }
  for(const v of [.071,1])f.bar(u,base+v,.756,bw+.077,.051,.066,col)
}
function micallef(f){
  // White limewash below the first shared slab, warm sandstone above.
  let left=20.57
  for(const c of [cake,centre,cafe]){
    const [u,b,,h]=c,right=u-b/2
    f.bar((left+right)/2,6.549,.016,right-left,6.896,.033,snow)
    f.bar(u,(10.182+f.grade(u)+h)/2,.017,b,10.182-f.grade(u)-h,.036,snow)
    left=u+b/2
  }
  f.bar((left+29.658)/2,6.395,.016,29.658-left,7.07,.033,snow)
  counter(f,cake,true);counter(f,cafe,false);door(f,centre,oak,.457)
  for(const c of [cake,centre,cafe])loggia(f,c)
  arc(f,centre[0],6.154,.097,1.87,.663,.087,.171,stone)
  awning(f,cake[0],5.965,3.134,.208,'DOLCERIA MICALLEF')
  awning(f,cafe[0],5.548,2.688,.186,'')
  segafredo(f)
  for(const [j,y]of [10.148,13.987].entries()){
    support(f,25.166,y,8.456,.928,8)
    for(const s of S){
      const main=s<0,paint=j?linen:main?0x9e9380:0xc7b798
      room(f,25.166+s*2.816,y,2.781,2.829,.923,paint,j?0xf2deac:0xc8bb9f,4,'panel',!j&&main?0x783a32:0x726757)
    }
    railing(f,25.166,y,2.872,.897,j?linen:white)
    f.bar(25.166,y+.653,.059,1.276,1.307,.089,j?0xbaa17d:0xada28f)
    trim(f,25.166,y+.616,.116,1.201,1.204,.055,j?linen:white)
  }
  crown(f,20.593,29.663,17.922,.399)
  f.box(25.134,18.236,.117,8.979,.119,.328,stone)
  f.box(24.526,19.416,-4.802,7.128,2.276,.38,stone)
  f.box(24.526,20.566,-4.799,7.206,.079,.397,pale)
}

export function paulMicallef(w,face,top){
  const f=annaFrame(w,face)
  exposedStone(f)
  blueHouse(f)
  outward(f,19.37,10.141,.919,.516,1.485,blueLight,.426)
  micallef(f)
  redFront(f)
  textiles(f)
  numberThirty(f)
  f.finish()
  return true
}

// Streaks and spalled blocks are concentrated at the broken course over
// the cloth shop. Give the metre-scaled ashlar one continuous colour wash
// per pier and lintel, keeping it out of the cut openings.
function exposedStone(f){
  if(!f.w.mats.stone?.clone)return
  const mat=f.w.mats.stone.clone()
  mat.vertexColors=true
  mat.name='St Paul · exposed courses'
  const noise=(x,y)=>{const t=Math.sin(147.1*x+102.73*y)*7535.099;return t-Math.floor(t)}
  function strip(l,r,base,top){
    const u=(l+r)/2,y=(base+top)/2
    const g=new T.PlaneGeometry(r-l,top-base,Math.ceil((r-l)*5),Math.ceil((top-base)*3.4))
    const p=g.attributes.position,col=[]
    for(let i=0;i<p.count;i++){
      const x=u+p.getX(i),v=y+p.getY(i),R=noise(x,v),high=top-v,
        rain=.103+.27*noise(Math.floor(x*2.7),1)+.084*R,
        corner=Math.exp(-Math.abs(x-35.74)*3.25)*.197,
        salt=Math.exp(-Math.abs(v-f.grade(x))*.819)*.218,
        eroded=Math.exp(-Math.abs(high-.938)*2.49)*(.088+.224*R)
      const m=1.03-salt-corner-rain*Math.exp(-high*.684)-eroded+.077*(R-.48)
      col.push(m,m+eroded*.248,m+eroded*.438)
      p.setZ(i,.004+R*.004)
    }
    g.setAttribute('color',new T.Float32BufferAttribute(col,3))
    f.solid(u,y,0,g,mat)
  }
  for(const [a,b,height,holes]of [[29.7,35.7,16.2,[worn,pink,shut,honey]],
    [35.7,41.37,12.2,[ironDoor,cloth]],[41.37,48,14.1,[carved,low]]]){
    let start=a
    for(const [x,w,,rise]of holes){
      strip(start,x-w/2,f.grade(x-w/2)-.29,height)
      strip(x-w/2,x+w/2,f.grade(x)+rise,height)
      start=x+w/2
    }
    strip(start,b,f.grade(b)-.28,height)
  }
}

function wallLamp(f,x,y){
  const z=1.223
  const square=(h,a,b,H,m)=>f.solid(x,y+h,z,new T.CylinderGeometry(a,b,H,4).rotateY(pi/4),m)
  f.bar(x,y+.412,.098,.091,.371,.106,iron)
  annaWire(f,[[x,y+.43,.083],[x,y+.57,.526],[x,y+.587,1.056],[x,y+.408,1.227]],.022,iron,11)
  annaWire(f,[[x,y+.247,.087],[x,y+.402,.592],[x,y+.271,.691],[x,y+.249,.534]],.012,iron,8)
  square(0,.328,.227,.584,0xc5bc9e)
  for(const s of S)for(const t of S)annaWire(f,[[x+s*.163,y-.284,z+t*.163],[x+s*.232,y+.279,z+t*.232]],.024,iron,2)
  square(.374,.067,.404,.194,iron)
  for(const v of [-.309,.282])square(v,v>0?.363:.267,v>0?.363:.267,.044,iron)
  f.ball(x,y+.523,z,.057,.074,.057,iron,7)
}
function roller(f,c,col){
  const [x,b,d,h]=c,y=floor(f,c),height=f.grade(x)+h-y
  f.bar(x,y+height/2,-d+.042,b,height,.083,col)
  for(let j=0;j<height-.038;j+=.081)f.bar(x,y+.041+j,-d+.093,b-.054,.022,.036,0x71695c)
  for(const s of S)f.bar(x+s*(b/2-.032),y+height/2,-d/2,.068,height,d+.059,ash)
  f.bar(x,y+.05,-d+.109,b,.079,.036,iron)
}
// Red repaint visible in the two downhill views. A narrow field of
// weathered stone divides it from the limewashed first-floor returns.
function redFront(f){
  door(f,worn,0x696458)
  door(f,pink,0x9a6162)
  for(const [i,c] of [worn,pink].entries()){
    const [u,b,d,h]=c,y=f.grade(u)+h
    grill(f,u,y-.613,b-.087,.552)
    f.bar(u,y-.643,.082,b+.078,.123,.159,i?0xa59277:0x958668)
    for(const v of [.363,1.385,2.024])f.bar(u,y-h+v,-d+.149,b-.068,.084,.053,0x695043)
  }
  roller(f,shut,0x635650);door(f,honey,0x907343,.412)
  const U=31.658
  f.box(U,13.173,.056,1.326,2.162,.096,stone)
  windowLight(f,U,12.091,1.117,2.202,0x785842,.139,1)
  arc(f,U,10.678,.069,1.471,.587,.181,.151,pale)
  for(const [j,y]of [5.382,8.362].entries()){
    support(f,U,y,2.195,.796,2)
    room(f,U,y,2.149,2.318,.781,wine,rose,3,'red',0x6e5850)
    if(!j)outward(f,U+.674,y+1.752,.836,.603,1.027,rose,.693)
  }
  windowFrame(f,33.571,5.112,.718,1.435,0x7f684f,false)
  windowFrame(f,34.967,5.114,.742,1.517,0x83725c,false)
  for(const u of [33.57,34.967])sill(f,u,6.916,1.087,.266)
  f.box(34.209,14.923,.067,2.913,2.497,.133,stone)
  sill(f,32.707,15.525,5.901,.213)
  sill(f,32.707,16.196,5.901,.139)
  annaPipe(f,29.874,f.grade(29.874)+.069,12.893,0x61493a)
  wallLamp(f,30.244,8.017)
  annaWire(f,[[29.676,12.678,.066],[29.867,11.739,.11],[30.114,11.458,.11],[30.45,11.365,.091],
    [32.229,11.399,.098],[34.682,10.991,.082],[35.939,10.82,.102]],.019,iron)
  // One unmarked close roller. No inference about a business at the
  // service entrances is needed to keep the surrounds legible.
  f.box(shut[0],f.grade(shut[0])+2.822,.153,1.979,.285,.35,0x877661)
}
function textiles(f){
  door(f,ironDoor,0x28312c);roller(f,cloth,0x504842)
  const [x,b]=cloth,top=f.grade(x)+cloth[3]
  grill(f,37.134,4.523,1.361,.824)
  grill(f,39.258,top+.603,.946,1.241,true)
  const u=x-.048
  f.bar(u,top+.291,.259,b+.27,.551,.557,0x776854)
  f.bar(u,top+.284,.548,b+.142,.478,.031,0xe7ddbf)
  shopText(f,u+.03,top+.365,.566,2.332,.264,'AZZOPARDI BROS.','#833f32',null,'900 1em Arial')
  shopText(f,u+.042,top+.169,.567,1.222,.19,'TEXTILES','#833f32',null,'900 1em Arial')
  shopText(f,u-1.155,top+.131,.567,.093,.11,'28','#833f32')
  for(const s of S){
    const t=u+s*.814
    f.bar(t,top+.585,.516,.047,.038,.342,iron)
    f.bar(t,top+.552,.681,.187,.102,.106,0x665d50,0,.437)
  }
  for(const a of [37.146,39.764])sill(f,a,9.748,1.881,.283)
  windowFrame(f,39.764,6.208,1.237,2.761,dark,false)
  room(f,37.156,5.821,2.405,2.718,.819,dark,0x40483f,4,'dark',0x565448)
  f.box(37.156,5.754,.441,2.504,.128,.967,pale)
  for(const s of S)f.bar(37.156+s*.834,5.534,.429,.044,.045,.944,iron,0,-.424)
  for(let j=0;j<9;j++){
    const x=36.133+j*.571
    f.box(x,11.199-.056*(j%3),.057,.545,.151,.143,j%3?stone:old)
  }
  f.box(38.532,12.131,.062,5.581,.148,.186,old)
  annaWire(f,[[35.418,10.821,.098],[36.587,10.79,.095],[39.381,10.702,.095],[41.406,10.359,.122],
    [41.28,8.171,.151],[41.211,5.273,.114],[41.114,4.103,.143]],.021,iron)
  for(const y of [4.867,5.404])f.bar(41.177,y,.139,.221,.198,.193,ash)
}
const blackSample=q=>['pn-black',1936,2592,q]
function numberThirty(f){
  door(f,carved,black,.773)
  const a=carved[0],g=f.grade(a)+.12,H=g+3.105
  for(const s of S){
    const u=a+s*.347
    f.solid(u,g+1.517,-.821,new T.TorusGeometry(.244,.027,5,22).scale(1,3.452,1),0x34362d)
    f.solid(u,g+1.517,-.79,new T.TorusGeometry(.177,.018,5,19),0x111a1b)
  }
  arc(f,a,H+.206,.144,1.819,.902,.105,.314,stone)
  f.box(a,H+1.077,.189,.246,.207,.276,pale)
  door(f,low,0x29483a)
  sill(f,low[0],3.241,1.608,.267)
  const mid=44.98
  f.box(mid,3.294,.068,.983,1.443,.119,pale)
  f.bar(mid,3.308,.141,.812,1.287,.106,slate)
  surface(f,blackSample([338,1935,403,1957,403,2079,341,2063]),mid,2.668,.197,.813,1.283)
  for(const s of S)for(let i=-3;i<=3;i++){
    const offset=i*.312,r=Math.min(.637,.403/.619),m=Math.max(-r,(-.403-offset)/.619),p=Math.min(r,(.403-offset)/.619)
    if(m<p)f.bar(mid+s*(offset+(m+p)*.3095),3.309+(m+p)/2,.21,.018,(p-m)*1.176,.023,0x7b796a,-s*.555)
  }
  sill(f,mid,2.604,1.099)
  windowFrame(f,mid,4.673,.801,1.914,dark,false)
  windowFrame(f,46.749,4.812,1.109,1.928,black)
  support(f,46.774,4.749,1.695,.759,2,true)
  railing(f,46.774,4.749,1.616,.734,0xb7b4a5)
  for(const s of S){
    for(let i=0;i<5;i++)f.bar(46.774+s*.803,5.236,.071+i*.141,.018,.85,.019,white)
    for(const j of [.047,.926])f.bar(46.774+s*.806,4.749+j,.393,.029,.031,.728,white)
  }
  support(f,a,4.967,1.999,.769,2)
  room(f,a,4.967,1.971,2.09,.754,black,0x394542,3,'rib',0x56473b)
  surface(f,blackSample([57,1694,166,1710,174,1778,61,1758]),a,5.084,.825,1.727,.364)
  windowFrame(f,42.992,8.443,1.207,2.495,black)
  // The common cornice runs over three deep reveals, even where the
  // bracketed upper gallery hides most of the two right-hand lights.
  for(const x of [44.896,46.747])windowFrame(f,x,8.443,1.222,2.495,dark)
  sill(f,44.884,11.347,5.825,.338)
  const U=45.401,v=7.771,b=3.052,d=.927
  support(f,U,v,b,d,3,true)
  room(f,U,v,b,2.753,d,black,0x394442,4,'dark',0x5c5142)
  const plinth=blackSample([99,1346,280,1354,285,1461,102,1442])
  surface(f,plinth,U,v+.064,d+.081,b-.224,.658)
  // East-facing return pane on the far end of the four-light case.
  const side=[285,1188,378,1181,383,1305,294,1316],win=new T.PlaneGeometry(.685,1.243),uv=win.attributes.uv
  for(let i=0;i<4;i++){
    const k=i>1?5-i:i
    uv.setXY(i,side[k*2]/1936,1-side[k*2+1]/2592)
  }
  f.solid(U+b/2+.012,v+1.498,d*.508,win.rotateY(pi/2),'pn-black')
  const ironSheet=new T.PlaneGeometry(b+.327,d+.15,120,1),p=ironSheet.attributes.position
  for(let i=0;i<p.count;i++)p.setZ(i,.021*Math.sin(p.getX(i)*77))
  ironSheet.computeVertexNormals()
  f.solid(U,v+2.806,d*.467,ironSheet.rotateX(-pi/2+.071),0x94846c)
  sill(f,44.683,13.459,6.557,.161)
  f.box(44.683,14.034,.086,6.567,.132,.211,stone)
  annaWire(f,[[41.06,4.819,.129],[41.693,4.313,.167],[42.745,4.429,.166],[43.531,4.21,.158],
    [45.74,4.186,.157],[47.989,3.943,.147]],.013,iron)
  annaWire(f,[[41.134,10.35,.123],[42.419,10.779,.11],[43.106,11.271,.295],[46.841,11.351,.312],
    [47.759,11.311,.168],[47.92,10.853,.141],[47.961,7.339,.117]],.015,iron)
}
