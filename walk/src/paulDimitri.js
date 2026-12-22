import * as T from 'three'
import {annaFrame,annaDoor,annaWire as wire,annaPipe,annaGrate} from './annaStreet.js'
import {shopText as text,trim,consoleBracket,ironRail,shutters} from './melitaShops.js'
import {arc,crown,pediment} from './merchantsStone.js'
import {surface,glass} from './storefront.js'

// W5 faces up St Paul Street. The step from the lower red galleries is
// visible at u51 in the surface survey. Coordinates increase towards Melita.
// The white stucco block between the green arch and the worn yellow bays
// carries its own name above the first row of shutters.
export const paulDimitriCuts=[
  [52.126,1.069,.804,3.133],[53.916,1.223,.816,2.922],
  [56.095,2.203,2.334,2.961],[58.282,1.199,.825,3.189],
  [60.167,1.298,1.066,3.213],[62.325,1.553,.932,2.792],
  [64.202,1.094,.77,2.603],
  [66.588,1.857,.812,3.138],[69.661,1.758,1.337,3.332],
  [72.006,1.118,.836,3.019],
  [74.604,1.825,1.87,3.289],[77.25,1.122,.827,2.939],
  [80.827,3.905,2.493,2.503],[85.11,1.277,.736,3.012],
  [88.30,1.532,2.025,3.088]
]
const S=[-1,1],pi=Math.PI,iron=0x282724,pale='light',stone='stone',dark=0x151919
const black=0x222629,green=0x215541,white=0xefece0,cream=0xd7c7a9,blue=0x2f557a
const worn=0x987859,red=0x934033,wood=0x704432,ash=0x7b776c,smoke=0x485555
const cut=i=>paulDimitriCuts[i]
const descriptor=([centre,width,depth,height])=>({centre,width,depth,height})
// Glazing from the neighbouring Volunteer Centre, using the same local
// samples as its Melita face. Only narrow pieces of glass are sampled.
const panes=[
  ['mp-paul',3264,2448,[154,968,382,979,356,1280,92,1261]],
  ['mp-paul',3264,2448,[2392,1124,2558,1140,2615,1420,2434,1418]],
  ['prv-angle',1920,1280,[684,776,701,770,700,810,684,815]],
  ['sw-priory-west',398,534,[310,135,355,113,357,254,316,264]]
]
function ledge(f,x,y,b,d,n=0,sculpted=false){
  f.box(x,y-.074,d*.474,b+.146,.159,d+.074,pale)
  f.box(x,y-.186,d*.471,b+.087,.091,d+.047,stone)
  if(n){
    for(let i=0;i<n;i++)consoleBracket(f,x+(i/(n-1)-.5)*(b-.318),y-.187,d-.02,sculpted?.329:.252,sculpted?.81:.552,sculpted)
  }else{
    for(const [p,k]of [[.27,.91],[.364,.826],[.482,.707]])f.box(x,y-p,d*k*.445,b*k,.149,d*k,pale)
  }
}
function sash(f,x,y,b,h,c,louvres=0){
  f.box(x,y+h/2,.046,b+.123,h+.122,.11,0x524638)
  surface(f,panes[Math.floor(2*x)%4],x,y,.109,b,h)
  glass(f.w,f,x,y,.128,b,h)
  trim(f,x,y+h*.5,.155,b,h,.075,c)
  f.bar(x,y+h*.5,.16,.047,h,.045,c)
  for(const a of [.331,.672])f.bar(x,y+h*a,.157,b,.042,.055,c)
  if(louvres)shutters(f,x,y,.189,b,h,c,louvres===2)
  for(const s of S)f.box(x+s*(b*.5+.114),y+h/2,.077,.142,h+.192,.176,stone)
  f.box(x,y-.075,.112,b+.406,.116,.249,pale)
  f.box(x,y+h+.129,.093,b+.387,.157,.206,stone)
}
function casework(f,x,y,b,d,h,N,c,n=3,mode=0){
  const lower=mode===2?.979:.835,t=h-.569
  ledge(f,x,y,b,d,n,mode===1)
  f.bar(x,y+lower/2,d*.496,b,lower,d,c)
  const panels=mode===1?3:mode===2?N:2
  for(let i=0;i<panels;i++){
    const B=mode===1?b*(i===1?.428:.286):b/panels
    const X=mode===1?x+(i-1)*b*.357:x+((i+.5)/panels-.5)*b
    trim(f,X,y+lower*.493,d+.036,B-.091,lower-.168,.052,c)
    if(B>.453)f.bar(X,y+lower*.493,d+.04,B-.209,lower-.293,.058,mode===2?0x383637:c)
  }
  for(let i=0;i<N;i++){
    const u=x+b*((i+.5)/N-.5),v=(i+Math.floor(x))%4
    f.bar(u,y+(lower+h)/2,d-.109,b/N,h-lower,.122,iron)
    surface(f,panes[v],u,y+lower,d-.037,b/N-.031,t-lower)
    surface(f,panes[(v+1)%4],u,y+t,d-.036,b/N-.031,h-t)
  }
  for(let i=0;i<=N;i++)f.bar(x+(i/N-.5)*b,y+(h+lower)/2,d,.076,h-lower,.087,c)
  for(const s of S){
    const u=x+s*b*.5
    f.bar(u,y+h/2,d/2,.068,h,d,c)
    for(const [a,bottom]of [[h-t,t],[t-lower,lower]]){
      f.bar(u+s*.041,y+bottom+a/2,d*.51,.022,a-.111,d-.212,mode===2?0xb7af96:smoke)
      for(const v of [.132,.898])f.bar(u+s*.056,y+bottom+a/2,d*v,.046,a,.052,c)
    }
    for(const v of [t,lower])f.bar(u+s*.045,y+v,d*.5,.069,.089,d,c)
  }
  for(const [a,W,H]of [[.014,.059,.092],[lower,.105,.103],[lower+.092,.063,.052],[t,.044,.079],[h,.109,.133],[h+.092,.229,.065],[h+.163,.301,.092]])
    f.bar(x,y+a,d*.494,b+W,H,d+W,c)
  glass(f.w,f,x,y+lower,d+.012,b-.048,h-lower)
}
function guard(f,x,y,b,d,c,rounded=false){
  if(!rounded){
    ledge(f,x,y,b,d)
    ironRail(f,x,y,b,d,true)
    return
  }
  // The white balconies on Allied House are bows, including the floor.
  for(const [offset,r,h]of [[.061,1,.123],[.164,.906,.083],[.258,.814,.108],[.367,.643,.118]]){
    const geo=new T.CylinderGeometry(1,.921,h,18,1,false,-pi/2,pi)
    f.solid(x,y-offset,.019,geo.scale(b*.527*r,1,(d+.055)*r),pale)
  }
  for(const z of [.036,.822,.934]){
    const pts=Array.from({length:13},(_,i)=>[x+b*.5*Math.cos(i*pi/12),y+z,d*Math.sin(i*pi/12)+.04])
    wire(f,pts,.022,c,17)
  }
  for(let i=0;i<=14;i++){
    const a=i*pi/14
    f.bar(x+b*.5*Math.cos(a),y+.476,d*Math.sin(a)+.04,.019,.935,.019,c)
  }
}
function pocket(f,i,back,side=stone){
  const [x,b,d,h]=cut(i),y=f.grade(x)
  f.box(x,y+h/2,-d+.02,b,h,.053,back)
  f.box(x,y-.018,-d*.5,b,.139,d+.075,'paving')
  f.box(x,y+h-.026,-d*.49,b,.069,d+.058,side)
  for(const s of S)f.box(x+(b*.5-.019)*s,y+h*.5,-d/2,.048,h,d,side)
  return {x,y,b,d,h,z:-d+.071}
}
function archFill(f,x,y,b,d,r,colour=stone){
  const p=new T.Shape().moveTo(-b*.5,r+.01)
  for(let i=0;i<=24;i++)p.lineTo(-b*.5*Math.cos(pi*i/24),r*Math.sin(pi*i/24))
  p.lineTo(b*.5,r+.01);p.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(p,{depth:d+.034,bevelEnabled:false}),colour)
}
function fixture(f,x,d,b,t){
  const [X,Z]=f.at(x,d)
  f.w.block(X,Z,b,t,f.yaw)
  if(f.w.colliders?.length)f.w.colliders.at(-1).paulDimitri=true
}
function threshold(f,x,y,b,h,depth=.17){
  f.box(x,y+h*.5-.153,depth*.462,b+.108,h+.305,depth+.058,stone)
  f.box(x,y+h-.041,depth*.504,b+.18,.083,depth+.079,pale)
}
function plate(f,x,y,num){
  text(f,x,y,.164,.214,.129,num,'#302f2b',null,'bold 1em Georgia')
}
// The ledge, yellow stools, low sliding shutter and double-sided coffee
// cup are visible from the top of the street. Inside, three stone steps
// descend to the vaulted room. Keep all of them inside the shell.
function stool(f,x,y,d){
  const mustard=0xf4bb16
  f.bar(x,y+.689,d,.324,.056,.332,mustard)
  f.bar(x,y+.718,d,.094,.004,.026,0x7d601d)
  for(const s of S){
    for(const t of S)f.bar(x+s*.147,y+.35,d+t*.129,.032,.702,.036,mustard,s*.088,-t*.082)
    f.bar(x+s*.156,y+.221,d,.028,.026,.321,mustard)
    f.bar(x,y+.221,d+s*.151,.322,.026,.026,mustard)
    f.bar(x,y+.627,d+s*.14,.293,.104,.031,mustard)
  }
}
function kirRoyal(f){
  const {x,y,b,d,h,z}=pocket(f,12,0x3e291e,0x9e7954)
  const charcoal=0x29232a,letter='#e5dcca'
  for(const s of S)f.box(x+s*(b/2+.053),y+h/2,.066,.11,h+.044,.159,charcoal)
  f.box(x,y+h+.216,.143,b+.324,.502,.343,charcoal,0,-.184)
  for(const a of [-1,1])f.bar(x,y+h+.203+a*.194,.361,b+.294,.026,.026,ash)
  text(f,x,y+h+.209,.382,2.56,.273,'KIR ROYAL',letter,null,'bold 1em Georgia')
  const sign=x+b*.5+.069,V=y+2.604
  for(let j=0;j<8;j++)f.bar(sign,V+.073*j,.372,.104,.058,.689,0x413638)
  for(const p of [.085,.698])f.bar(sign,V+.269,p,.057,.593,.043,charcoal)
  f.solid(sign,V-.32,.388,new T.CylinderGeometry(.291,.291,.083,22).rotateZ(pi/2),charcoal)
  for(const s of S){
    f.bar(sign+s*.06,V+.247,.372,.025,.218,.302,white)
    f.bar(sign+s*.06,V+.117,.372,.029,.033,.46,white)
    f.solid(sign+s*.067,V+.238,.563,new T.TorusGeometry(.066,.018,5,12).rotateY(pi/2),white)
    text(f,sign+s*.077,V+.248,.372,.206,.14,'KR','#342b29',null,'1em Georgia',s*pi/2)
    f.solid(sign+s*.047,V-.32,.388,new T.TorusGeometry(.219,.009,5,20).rotateY(pi/2),ash)
    text(f,sign+s*.052,V-.32,.388,.318,.211,'KR',letter,null,'1em Georgia',s*pi/2)
  }
  for(let i=0;i<4;i++)f.box(x,y+.347-i*.105,-.154-i*.241,b-.045,.113,.255,pale)
  const spring=y+h-.401
  archFill(f,x,spring,b-.06,d-.06,.397,0x9d744c)
  arc(f,x,spring,-.106,b-.159,.317,.085,.196,0x977150)
  for(let i=0;i<5;i++)f.bar(x,y+h-i*.044,-.003,b,.042,.053,0x454043)
  for(const a of [-1,1]){
    const u=x+a*1.511
    f.bar(u,y+.531,-1.624,.619,1.034,1.51,wood)
    f.bar(u,y+1.053,-1.614,.695,.104,1.533,0xae8157)
    for(const h of [1.61,1.954])f.bar(u,y+h,z+.13,.68,.048,.272,wood)
    for(let j=0;j<5;j++)f.column(u+j*.106-.222,y+1.727,z+.131,.041,.052,.176,j%2?green:cream)
    f.column(u,y+1.897,-1.37,.023,.063,.119,0xffdca3)
    f.ball(u,y+1.839,-1.37,.038,.064,.038,0xffeca0)
  }
  f.bar(x,y+1.331,z+.021,1.832,1.349,.045,0x292725)
  for(let j=0;j<9;j++)for(const s of S)
    f.bar(x+s*.432,y+1.858-j*.12,z+.052,.596+(j%3)*.071,.009,.011,0xb8aa93)
  stool(f,x+.984,y+.055,-1.642)
  const side=x+1.829,t=f.grade(side)+.051
  f.bar(side,t+1.045,.211,1.065,.067,.397,wood)
  for(const s of S)for(const a of S)f.bar(side+a*.473,t+.524,.221+s*.137,.03,1.041,.03,black)
  for(const a of S)stool(f,side+a*.24,t,.419)
  fixture(f,side,.318,1.087,.601)
  const vine=x-b*.5+.076
  for(const a of S)f.bar(vine+a*.045,y+2.227,.217,.009,.516,.011,white,a*.189)
  f.column(vine,y+1.958,.219,.097,.067,.138,0x89745c)
  for(let i=0;i<10;i++)f.ball(vine+.084*Math.sin(i*2.27),y+1.97-.041*(i%5),.228+.079*Math.cos(i*2.27),.058,.105,.048,i%2?0x658039:0x476130,6)
  glass(f.w,f,x,y+.39,-.423,b-.073,1.835)
  guard(f,x,y+3.288,2.735,.669,iron)
  sash(f,x,y+3.273,1.393,2.203,black,1)
}
// The downhill side of no. 339 has a high square grille in the left
// folding leaf. The close-up also resolves the arched wooden name board.
function dimitri(f){
  const {x,y,b,d,h,z}=pocket(f,14,0x33231b,cream),t=y+.342
  f.box(x,y+.152,-d*.49,b,.381,d+.041,'paving')
  threshold(f,x,y,b,.34,.097)
  f.bar(x,y+.179,.248,.931,.042,.286,ash)
  for(const s of S){
    f.bar(x+s*.414,y+.099,.247,.025,.184,.251,ash)
    const u=x+s*(b*.754+.028)
    f.bar(u,y+1.701,.094,b*.5,2.717,.105,white)
    trim(f,u,y+1.71,.157,b*.5-.084,2.585,.047,white)
    for(let j=0;j<3;j++){
      const v=t+.491+j*.891
      f.bar(u,v,.161,b*.5,.031,.048,black)
      f.bar(u+s*.315,v,.187,.044,.137,.067,black)
    }
    f.ball(u+s*.134,t+1.118,.219,.039,.051,.041,iron)
    if(s<0){
      f.bar(u,t+2.239,.172,.375,.426,.036,iron)
      for(let i=0;i<7;i++)f.bar(u+(i-3)*.049,t+2.239,.201,.011,.432,.02,ash)
    }
    f.bar(x+s*.133,y+h+.161,.145,.224,.113,.138,iron,.457*s)
    f.bar(x+s*.133,y+h+.146,.216,.162,.063,.017,0xecdba7,.457*s)
    f.bar(x+s*.593,t+.424,-.528,.069,.841,.068,wood)
    f.bar(x+s*.594,t+.841,-.784,.073,.071,.689,wood)
  }
  archFill(f,x,y+h-.411,b,d,.381,cream)
  f.solid(x,y+h-.439,-.263,new T.CircleGeometry(1,24,0,pi).scale(.744,.395,1),wood)
  text(f,x,y+h-.272,-.237,.906,.184,'DIMITRI','#ecd4a0',null,'bold 1em Georgia')
  f.bar(x,t+1.243,z+.026,1.292,1.293,.043,0x201d1c)
  trim(f,x,t+1.243,z+.06,1.281,1.283,.054,wood)
  for(let i=0;i<11;i++)f.bar(x,t+1.756-i*.097,z+.076,.798+.131*Math.sin(i*7.1),.009,.017,0xa99d8c)
  const board=x+1.806
  f.bar(board,t+1.423,.119,.524,.969,.177,white)
  f.bar(board,t+1.423,.212,.453,.863,.012,cream)
  for(let i=0;i<18;i++)f.bar(board,t+1.768-i*.04,.221,.276+(i%3)*.042,.005,.009,ash)
  f.bar(x,t-.316+h+.142,.041,.91,.302,.074,white)
  // Opening onto Melita. A broad sloped base turns into the old corner.
  f.box(90.959,y+.485,.097,1.271,1.238,.216,stone)
  f.box(90.963,y+1.103,.081,1.286,.167,.166,pale,0,-.388)
  f.box(90.96,y+1.221,.048,1.238,.106,.126,stone)
  f.bar(90.893,y+1.918,.091,.846,.718,.142,white)
  text(f,90.893,y+1.974,.166,.717,.155,'DIMITRI','#242125',null,'bold 1em Arial')
  f.bar(90.98,y+3.393,.069,1.14,.311,.121,white)
  text(f,90.98,y+3.466,.136,.894,.097,'TRIQ SAN PAWL','#49453e',null,'1em Georgia')
  text(f,90.98,y+3.331,.136,.736,.075,'ST PAUL STREET','#49453e',null,'1em Georgia')
  const X=91.154,D=.681,Y=f.w.ground(...f.at(X,D))
  f.column(X,Y+1.45,D,.031,.042,2.915,0x80827c,10)
  f.bar(X,Y+2.943,D,.678,.253,.038,white)
  text(f,X-.082,Y+2.939,D+.026,.451,.122,'Tow Zone','#282625')
  f.solid(X+.234,Y+2.948,D+.028,new T.CircleGeometry(.078,16),red)
  for(const a of S)f.bar(X+.234,Y+2.95,D+.039,.137,.021,.01,white,a*pi/4)
  for(const [r,a,z,c]of [[.352,.046,0,0x9a4533],[.313,.024,.019,0xb6b0a2]])
    f.solid(X,Y+2.432,D+z,new T.TorusGeometry(r,a,6,27).rotateY(.36),c)
  f.solid(X,Y+2.432,D+.027,new T.SphereGeometry(.305,20,12).scale(1,1,.352).rotateY(.36),mirror)
  fixture(f,X,D,.107,.107)
}
const mirror=new T.MeshStandardMaterial({color:0x678089,metalness:.37,roughness:.247})
function corner(f,top){
  const [x]=cut(14),g=f.grade(x)
  dimitri(f)
  // Shorter scrolled apron beneath the six-light gallery. A small
  // round-headed vent stands beside the first-floor door.
  const lo=g+3.683
  sash(f,x,lo+.043,1.155,2.176,white)
  ledge(f,x,lo,2.839,.778,2)
  f.bar(x,lo+.48,.759,2.853,.933,.086,0x202a27)
  for(const s of S)f.bar(x+1.385*s,lo+.481,.393,.089,.932,.738,0x26302b)
  for(let j=-1.5;j<=1.5;j++)trim(f,x+j*.688,lo+.495,.819,.563,.664,.061,0x3d433c)
  f.bar(x,lo+.966,.382,2.962,.083,.854,0x232c28)
  const v=89.681
  f.bar(v,lo+1.276,.063,.426,.721,.094,0x362f26)
  f.solid(v,lo+1.622,.132,new T.CircleGeometry(.216,12,0,pi),0x362f26)
  for(let j=-2;j<=2;j++)f.bar(v+j*.077,lo+1.353,.148,.014,.863,.032,iron)
  casework(f,88.101,lo+3.634,4.874,1.003,2.941,6,0x243730,4,1)
  sash(f,87.743,top-4.091,1.479,2.248,cream)
  sash(f,90.027,top-3.807,.835,1.851,white)
  const [a]=cut(13)
  annaDoor(f,descriptor(cut(13)),0x84ac8e,.494)
  f.bar(a+.862,g+2.019,.075,.284,.395,.11,0x7c9379)
  for(let i=0;i<6;i++)f.bar(a+.862,g+1.901+i*.049,.15,.212,.026,.034,0x475443)
  casework(f,a,lo+.018,2.06,.723,2.15,3,0x72977e,2)
  annaPipe(f,83.882,g+.082,10.902,0x9f5b43)
  kirRoyal(f)
  const [u]=cut(11)
  annaDoor(f,descriptor(cut(11)),0x747b6c,0,true)
  plate(f,u+.439,f.grade(u)+2.559,'335')
  guard(f,u,lo-.359,1.395,.474,iron,true)
  sash(f,u,lo-.344,.986,2.064,black)
  for(const U of [77.699,81.24]){
    casework(f,U,lo+2.786,2.366,.923,2.52,4,black,2,2)
    f.solid(U,lo+5.251,.07,new T.CircleGeometry(1,18,0,pi).scale(.649,.606,1),0x816e54)
    arc(f,U,lo+5.251,.076,1.311,.606,.102,.16,pale)
  }
  // Unpainted upper bay and the wrought iron terrace under the paired hoods.
  casework(f,79.212,lo+6.402,3.214,.862,2.388,4,worn,0)
  for(const U of [76.962,81.432]){
    sash(f,U,lo+6.462,.822,1.967,worn)
    guard(f,U,lo+6.421,1.024,.48,0xb09974,true)
  }
  const roof=top+2.691,mid=(76.5+85.57)*.5
  f.box(mid,(top+roof)/2-.014,-2.198,9.07,roof-top+.028,4.397,stone)
  for(let i=-1;i<=1;i++){
    const U=80.552+i*2.741
    sash(f,U,roof-4.001,1.267,2.294,ash,i===0?0:2)
    pediment(f,U,roof-1.335,1.787,.426,!!i)
  }
  ledge(f,80.552,roof-4.002,7.529,.813,6)
  ironRail(f,80.552,roof-4.001,7.511,.838,true)
  crown(f,76.5,85.57,roof,.421)
  for(let u=76.662;u<85.54;u+=.312)f.box(u,roof-.618,.113,.147,.216,.227,pale)
  crown(f,85.57,f.L,top,.317)
}
export function paulDimitri(w,face,top=20.27){
  const f=annaFrame(w,face)
  corner(f,top)
  allied(f,top)
  lower(f,top)
  f.finish()
}
function allied(f,top){
  const A=65.221,B=72.952,U=(A+B)/2,y=f.grade(69.661)
  // Smooth pale render, split around each entry. The painted block
  // has two short bowed iron guards and shutters beside its green bays.
  const lime=0xe6e1ce
  function fill(a,b,base){
    f.box((a+b)/2,(top+base)/2,.013,b-a,top-base,.058,lime)
  }
  let at=A
  for(let j=7;j<=9;j++){
    const [u,b,,h]=cut(j)
    fill(at,u-b/2,y-1.11);fill(u-b/2,u+b/2,f.grade(u)+h)
    at=u+b/2
  }
  fill(at,B,y-.457)
  annaDoor(f,descriptor(cut(9)),0x3b4c45,.535,true)
  const {x,b,d,h,z}=pocket(f,8,0x2e3433,white)
  const t=f.grade(x)
  f.box(x,t+.106,-d/2,b,.215,d+.063,pale)
  f.bar(x,t+1.631,z+.057,.054,2.893,.048,green)
  for(const s of S){
    trim(f,x+s*b*.241,t+1.641,z+.042,b*.449,2.761,.086,green)
    f.bar(x+s*.112,t+1.364,z+.118,.036,.613,.055,0xbabbac)
    f.box(x+s*(b/2+.082),t+h*.5,.086,.139,h+.117,.197,pale)
  }
  glass(f.w,f,x,t+.201,z+.061,b-.124,h-.29)
  f.bar(x+1.123,t+1.423,.106,.232,.433,.082,0x685d4d)
  for(let j=0;j<5;j++)f.bar(x+1.123,t+1.595-.08*j,.149,.171,.025,.017,cream)
  plate(f,x+1.179,t+2.142,'331')
  const q=pocket(f,7,0x65655a,lime)
  for(let j=0;j<23;j++)f.bar(q.x+(j-11)*.077,q.y+1.54,q.z+.057,.023,3,.041,0x879186)
  f.box(q.x,q.y+.338,-q.d*.5,q.b,.676,q.d+.085,pale)
  f.box(q.x,q.y+.686,.094,q.b+.169,.117,.236,pale)
  const base=y+4.031
  for(const n of [0,1]){
    const Y=base+n*7.316
    casework(f,68.432,Y,3.764,.897,2.683,5,green,4)
    sash(f,71.427,Y+.042,1.13,2.525,green,2)
    guard(f,71.427,Y,1.304,.572,white,true)
    if(n){
      f.solid(68.432,Y+2.894,.055,new T.CircleGeometry(1,20,0,pi).scale(1.117,.919,1),0xbab49e)
      arc(f,68.432,Y+2.894,.085,2.262,.934,.109,.139,pale)
      for(const u of [66.135,71.425])pediment(f,u,Y+2.891,1.479,.323,true)
    }
  }
  text(f,U,y+8.785,.091,3.424,.428,'ALLIED HOUSE','#292b29',null,'bold 1em Arial')
  crown(f,A,B,top,.268)
  // The green round-headed opening stands just before the white wall.
  const v=pocket(f,10,0x333532,0xa89772),sill=v.y+.127,spring=v.y+v.h-.819
  archFill(f,v.x,spring,v.b,v.d,.819)
  arc(f,v.x,spring,.076,v.b,.819,.081,.191,0x234032)
  for(const side of S){
    const u=v.x+side*(v.b/2+.438)
    f.bar(v.x+side*(v.b/2+.037),v.y+1.239,.088,.088,2.474,.173,green)
    f.bar(u,sill+1.134,.068,.818,2.294,.115,0x224132)
    f.solid(u,spring-.06,.124,new T.CircleGeometry(1,16,0,pi).scale(.404,.573,1),0x234638)
    trim(f,u,sill+1.163,.141,.728,2.127,.053,green)
    if(side===-1){
      f.bar(u,sill+1.37,.154,.66,.944,.029,0x1c6687)
      f.bar(u,sill+1.388,.17,.528,.388,.021,cream)
      for(let j=0;j<7;j++)f.bar(u+.015,sill+.291+j*.081,.176,.488,.08,.046,j%2?white:0x492632)
      for(let j=0;j<4;j++)f.bar(u-.207+j*.128,sill+.765,.203,.113,.341,.058,[red,blue,ash,green][j])
    }
  }
  f.box(v.x,sill-.047,-.481,v.b,.164,1.025,pale)
  f.box(v.x,sill+.076,-1.288,v.b,.312,1.179,pale)
  for(let j=0;j<4;j++)f.box(v.x,sill+.257+j*.193,v.z+.257,1.438,.168,.46,j%2?0xd1c8b8:white)
  f.bar(v.x,sill+1.496,v.z+.132,1.566,.935,.033,0x256983)
  glass(f.w,f,v.x,sill+.159,-1.1,v.b-.071,2.019)
  const lamp=76.126
  f.bar(lamp,spring,.187,.038,.052,.391,iron)
  f.column(lamp,spring-.192,.334,.143,.084,.306,0xeadcc0,6)
  f.column(lamp,spring+.024,.334,.048,.179,.117,iron,6)
  f.column(lamp,spring-.386,.334,.132,.037,.062,iron,6)
  guard(f,74.732,6.993,1.616,.629,ash)
  sash(f,74.732,7.021,1.052,2.311,green,2)
  // Aged white double-sided blade, seen almost square-on from uphill.
  const X=73.575,H=7.693,D=.803
  for(const j of S)f.bar(X,H+j*.575,.65,.044,.043,1.278,ash)
  f.bar(X,H,D,.075,1.334,.984,0x77766e)
  for(const j of S){
    f.bar(X+j*.038,H,D,.017,1.245,.91,white)
    text(f,X+j*.052,H+.424,D,.834,.176,'hypnos','#243c5e',null,'bold 1em Arial',j*pi/2)
    for(let i=0;i<3;i++)f.bar(X+j*.049,H+.033-.019*i,D,.013,.007,.847,0x9fa697)
    text(f,X+j*.053,H-.203,D,.781,.134,'Vitafoam','#a59880',null,'italic 1em Georgia',j*pi/2)
  }
  // Return of the weathered buff gallery above the display.
  casework(f,74.667,13.878,2.301,.767,2.571,3,0xb09068,2,1)
  sash(f,74.667,17.254,1.156,1.677,ash,1)
  crown(f,B,76.5,top,.292)
}
function lower(f,top){
  const q=pocket(f,2,0x729cae,0xf0efe5)
  const {x,y,b,h,z}=q
  f.box(x,y+h+.153,.074,b+.197,.389,.187,white)
  text(f,x+.128,y+h+.153,.177,1.336,.221,'Bluwash','#145d86')
  f.solid(x-.717,y+h+.153,.178,new T.CircleGeometry(.117,18),0xb21e32)
  f.bar(x-.662,y+h+.153,.18,.091,.126,.014,white)
  for(const s of S){
    f.box(x+s*(b/2+.062),y+h/2,.074,.108,h+.042,.133,blue)
    trim(f,x+s*b*.249,y+1.473,-1.37,b*.467,2.789,.054,0x4e7788)
    f.bar(x+s*.083,y+1.149,-1.324,.034,.314,.042,white)
  }
  for(const j of [-1,0,1]){
    const u=x+j*.688
    f.box(u,y+.703,z+.281,.656,1.233,.553,0xb3b6ad)
    f.bar(u,y+1.176,z+.566,.629,.169,.049,0x383c3e)
    f.bar(u,y+1.177,z+.596,.172,.054,.016,0x88bbcb)
    f.bar(u,y+.233,z+.568,.56,.118,.044,0x1682ab)
    f.solid(u,y+.719,z+.579,new T.CircleGeometry(.241,22),0x15252f)
    f.solid(u,y+.719,z+.592,new T.TorusGeometry(.253,.042,6,22),0x5c615e)
    f.solid(u,y+.719,z+.599,new T.TorusGeometry(.194,.011,5,22),0x9db9c8)
  }
  glass(f.w,f,x,y+.101,-1.309,b-.035,h-.113)
  f.bar(x,y+1.401,-1.281,.051,2.737,.033,white)
  plate(f,x+1.325,y+2.291,'324')
  for(const [i,c,r]of [[0,0x3c5543,.53],[1,0x6c6555,0],[3,0x645446,.394],[4,blue,.634],[5,0x604531,0],[6,green,.344]]){
    const [u,B,,H]=cut(i),a=f.grade(u)
    annaDoor(f,descriptor(cut(i)),c,r)
    if(i===4||i===1)threshold(f,u,a,B,.104)
    if(!r)f.box(u,a+H+.109,.122,B+.438,.139,.277,pale)
  }
  // Narrow service openings at the lower end, and the deep blue pair
  // visible beyond Allied House. Uncertain colours stay muted.
  const strings=[[52.746,0x364938],[56.389,0x384642],[60.111,blue],[63.258,0x95734f]]
  for(const [i,[u,c]]of strings.entries()){
    const t=5.277+i*.312
    if(i===1||i===2)casework(f,u,t,2.368,.743,2.395,4,c,2)
    else{
      sash(f,u,t+.112,1.078,2.066,c,i?1:0)
      guard(f,u,t,1.689,.568,ash)
    }
    if(i===0||i===2)sash(f,u,t+3.742,1.259,2.076,c,2)
    else casework(f,u,t+3.578,2.553,.908,2.492,4,c,3,1)
    sash(f,u,13.191,1.239,2.331,c,i>1?0:1)
    if(i>1)pediment(f,u,15.79,1.736,.281,false)
    if(i===3)casework(f,u,16.431,2.437,.918,2.642,4,0xb79164,3,1)
    else sash(f,u,16.937,1.141,1.969,0x73654f,i===0?0:1)
  }
  annaGrate(f,54.969,8.894,.524,.538)
  ledge(f,61.763,13.167,5.496,.67,5)
  ironRail(f,61.763,13.18,5.467,.683,true)
  crown(f,51.075,59.007,top-.36,.321)
  crown(f,59.007,65.221,top,.494)
  annaPipe(f,57.468,f.grade(57.468)+.092,16.792,0x776d62)
  wire(f,[[51.092,4.879,.13],[54.293,4.694,.148],[57.485,4.984,.149],[60.437,5.717,.119],
    [61.277,5.496,.198],[63.025,5.507,.139],[65.214,5.592,.17]],.014,iron,24)
}
