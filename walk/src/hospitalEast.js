import * as T from 'three'
import {oldHospital} from './oldHospital.js'
import {sheet} from './republic.js'
import {glass,surface} from './storefront.js'
import {arc} from './merchantsStone.js'
import {ursulaFrame,sash,metal,ledge,pots} from './ursulaCentral.js'
import {annaDoor,annaWire,annaPipe,annaUnit,annaGrate} from './annaStreet.js'

// From the niche on Republic Street uphill to the north corner of Merchants.
// The station values refer to the long measured wall, not house numbers.
const here=(id,edge)=>id===261426803&&edge===3
const stone='stone',pale='light',old='dark',iron=0x313132,ink=0x232524
const forest=0x2f5144,cedar=0x774630,sage=0x728476
const port=0x842c36,brick=0x923e40,limed=0xd4ccb2,slate=0x4b6068
const pair=[-1,1]
const entries=[
  [5.824,1.252,.769,3.077,slate,.521],[11.846,1.641,.878,3.141,forest,.614],
  [17.748,1.318,.854,3.257,0x6e4a33,0],[22.163,1.499,.832,3.29,port,.577],
  [26.513,1.197,.788,2.842,0x494839,0],[31.231,1.301,.911,3.136,cedar,.438],
  [35.102,1.672,.957,3.475,0x51352b,.776],
  [64.964,1.453,.773,3.545,0x545041,.406],[70.943,1.414,.89,3.372,forest,.696],
  [78.177,1.497,.874,3.453,0x363531,0],[82.496,1.624,.895,3.219,0x594037,.771],
  [88.493,1.171,.816,2.932,slate,0]
]
// Absolute outlines, grouped on the 24 existing roof cells. The 2018
// sample on the last cell falls through to pavement level near the corner.
const bands=[[0,2,-8.57],[2,4,-5.67],[4,6,-6.64],[6,9,-8.54],
  [9,11,-4.21],[11,13,-5.12],[13,19,.255],[19,24,-.46]]
export function hospitalEastCuts(id,edge){
  if(here(id,edge))return entries.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
export function hospitalEastRoofs(id,edge,bays){
  if(!here(id,edge))return
  for(const [l,r,top] of bands)for(const bay of bays.slice(l,r)){bay.roof=top;bay.seed=1}
}

const part=q=>q.map((v,i)=>960*v/(i%2?900:675))
const light=part([115,282,151,292,152,365,115,362])
const side=part([164,303,183,323,185,387,165,377])
const bars=part([153,554,182,551,183,671,154,672])
const shutter=part([488,438,504,430,505,472,488,479])
const warm=part([69,710,95,696,96,783,69,791])
const corner=q=>['hw-crossing',564,752,q]

function scroll(f,x,y,d,width,carved){
  const s=new T.Shape()
  s.moveTo(.006,0);s.lineTo(d,0);s.lineTo(d,-.114)
  s.bezierCurveTo(.91*d,-.306,.616*d,-.191,.537*d,-.436)
  s.bezierCurveTo(.43*d,-.749,.287*d,-.65,.018,-.724)
  s.closePath()
  const g=new T.ExtrudeGeometry(s,{depth:width,bevelEnabled:false,curveSegments:5}).rotateY(-Math.PI/2)
  f.solid(x+width/2,y,.012,g,stone)
  f.box(x,y-.053,d/2,width+.098,.121,d+.073,pale)
  if(!carved)return
  for(const [a,b,r]of [[.803,-.233,.112],[.316,-.527,.14]]){
    f.solid(x,y+b,a*d,new T.CylinderGeometry(r,r,width+.039,12).rotateZ(Math.PI/2),pale)
    for(const s of pair)f.solid(x+s*(width/2+.028),y+b,a*d,
      new T.TorusGeometry(r*.609,.018,4,11).rotateY(s*Math.PI/2),stone)
  }
}

// Pairs of linen lines for the shuttered windows at Merchants. The shallow
// iron brackets remain separate from the timber transoms and stone sills.
function rack(f,x,y,b,d){
  for(const s of pair){
    const p=x+s*b/2
    f.bar(p,y,.44*d+.079,.028,.032,d,iron)
    f.bar(p,y-.076,.239,.027,.024,.35,iron,0,-.5)
    f.bar(p,y-.035,.124,.063,.243,.063,iron)
  }
  for(const v of [.497,.727,.956])annaWire(f,[[x-b/2,y,d*v],[x,y-.027,d*v],[x+b/2,y,d*v]],.007,0xaba794,5)
}

// Enclosed timber gallery in three planes. Individual top-hinged front
// lights open away from a recessed dark interior, as in facade-4.
function casework(f,x,y,b,c,n=4,h=2.626,d=.871,tilted=0,carved=false){
  const {box,bar,map}=f,low=.841,top=h-.506,span=(b-.121)/n
  box(x,y-.091,d*.484,b+.144,.173,d+.116,pale)
  for(const s of pair)scroll(f,x+s*(b/2-.279),y-.163,d-.049,.298,carved)
  if(b>3.09)scroll(f,x,y-.163,d-.049,.296,false)
  bar(x,y+h/2,d*.372,b-.113,h,d*.701,0x363735)
  bar(x,y+low/2,d/2,b,low,d,c)
  const tint=c===cedar?[.78,.59,.458]:c===forest?[.73,.86,.79]:[.787,.737,.673]
  for(const s of pair){
    const u=x+s*(b/2-.016)
    map('oh-street',side,u,y+low,d/2,d-.02,h-low,{side:s,gain:tint,mirror:s>0})
    for(const q of [.072,d*.482,d-.057])bar(u,y+h/2,q,.098,h,.066,c)
    for(const q of [top,low,.698,.154])bar(u,y+q,d/2,.085,.067,d,c)
    bar(u+s*.024,y+.419,d/2,.068,.375,d-.251,c)
  }
  for(let j=0;j<n;j++){
    const a=x+(j+.5-n/2)*span,isOpen=!!(tilted&(1<<j))
    const H=top-low,B=span-.044
    map('oh-street',j%2?light:side,a,y+low,isOpen?d-.174:d-.012,B,h-low-.037,
      {gain:isOpen?.334:tint,mirror:j%2===0})
    for(const s of pair){
      bar(a+s*(B-.071)*.5,y+.421,d+.028,.039,.529,.049,c)
      bar(a,y+.421+s*.251,d+.031,B-.038,.041,.054,c)
    }
    bar(a,y+.421,d+.026,B-.168,.36,.066,c)
    if(isOpen){
      const angle=-.489,co=Math.cos(angle),si=-Math.sin(angle)
      for(const s of pair)bar(a+s*(B/2-.021),y+top-H*.5*co,d+.046+H*.5*si,.053,H,.051,c,0,angle)
      for(const r of [.508,1])bar(a,y+top-H*r*co,d+.046+H*r*si,B,.05,.052,c,0,angle)
      bar(a+B*.397,y+top-H*co,d+.04+H*.5*si,.018,.025,H*si+.051,iron)
      f.solid(a,y+top-H*.5*co,d+.047+H*.5*si,new T.PlaneGeometry(B-.033,H).rotateX(angle),f.w.mats.shopGlass)
    }else glass(f.w,f,a,y+low,d+.011,B,h-low-.042)
  }
  for(let j=0;j<=n;j++)bar(x+(j-n/2)*span,y+h*.5,d+.026,j===0||j===n?.111:.063,h,.083,c)
  for(const [v,k,t]of [[.061,.106,.107],[low-.058,.114,.161],[low+.017,.061,.097],
    [top,.082,.11],[h-.123,.184,.127],[h-.01,.072,.215],[h+.05,.054,.336]])
    bar(x,y+v,d/2,b+t,k,d+t,c)
}

function guard(f,x,b,h,base=.543){
  const y=f.grade(x)+base
  f.box(x,y+h/2,.092,b+.188,h+.24,.156,stone)
  f.map('oh-street',bars,x,y,.177,b,h,{gain:[.675,.612,.553]})
  f.box(x,y-.047,.141,b+.343,.133,.275,pale)
  f.box(x,y+h+.121,.103,b+.245,.181,.192,pale)
  const n=Math.ceil(b/.163)
  for(let i=0;i<=n;i++)f.bar(x+b*(i/n-.5),y+h/2,.226,.024,h,.033,iron)
  for(const v of [.08,.47,.917])f.bar(x,y+v*h,.226,b+.095,.034,.047,iron)
}
function topiary(f,x){
  const y=f.grade(x)
  f.box(x,y+.278,.266,.365,.601,.358,0x373938)
  f.box(x,y+.557,.268,.412,.061,.398,0x47474a)
  f.column(x,y+.725,.269,.036,.038,.343,0x563a24,7)
  for(let i=0;i<8;i++){
    const a=i*2.4
    f.ball(x+.104*Math.sin(a),y+.926+.082*Math.sin(i*2),.271+.097*Math.cos(a),
      .183,.205,.167,[0x506e24,0x68812f,0x485d1b,0x5a7522][i%4],6)
  }
}

function streetEnd(f){
  const {box,grade}=f,y=grade(4)
  // Continue the rustication and cornice on the side of the corner niche.
  for(const [l,r] of [[.07,1.173],[3.18,4.966],[6.687,8.275]]){
    for(let i=0;i<12;i++)box((l+r)/2,y-.151+.314*i,.071,r-l,.302,.125,pale)
  }
  ledge(f,4.144,y+3.482,8.287,.356)
  guard(f,2.166,1.319,2.366)
  for(const [x,c]of [[2.166,slate],[5.824,limed]]){
    for(let j=0;j<4;j++){
      const v=y+3.79+j*3.255
      if(x>3&&j<2)casework(f,x,v,2.557,j===0?limed:sage,4,2.412,.776)
      else sash(f,x,v+.144,1.165,1.943,c,j===2?'o':j===1?'l':'')
    }
  }
  const base=grade(12.01)
  guard(f,9.541,.815,1.962,.848)
  guard(f,14.967,1.188,2.098,.827)
  for(const x of [10.544,13.147])topiary(f,x)
  for(const x of [9.596,11.846,14.969])for(let j=0;j<4;j++){
    const a=base+4.134+j*3.757,centre=x===11.846
    sash(f,x,a,centre?1.32:1.044,centre?2.321:1.856,centre?forest:sage,j===3?'l':(x>13&&j===1)?'o':'')
    if(centre&&j<=1){
      const b=j?2.186:2.683
      ledge(f,x,a-.028,b+.23,.865)
      metal(f,x,a,b,iron,.809,true)
      pots(f,x-.82,a+.862,.847,.634)
      for(const s of pair)scroll(f,x+s*(b/2-.121),a-.189,.727,.214,false)
    }
  }
  const wine=grade(21.2)
  guard(f,19.831,.854,1.882,.883)
  guard(f,24.107,.722,1.803,.925)
  for(let j=0;j<4;j++){
    const a=wine+4.215+3.487*j
    if(j<2)casework(f,22.163,a,2.767,j?brick:port,4,2.577,.929,j?6:3,true)
    else sash(f,22.163,a+.098,1.357,2.095,port,j===2?'o':'l')
    sash(f,17.993,a+.141,1.236,2.047,0x664339,j===2?'l':'')
    if(!j){ledge(f,17.993,a-.025,2.182,.679);metal(f,17.993,a,1.976,iron,.606,true)}
    if(j<3)annaGrate(f,19.887,a+.536,.572,1.086)
  }

  // The timber colours and runs of bays here follow the view downhill
  // past the circular blade. Distances to the tenements are approximate.
  const c=grade(31.231)
  guard(f,28.442,.886,1.926,.695)
  guard(f,33.154,.617,1.596,.819)
  for(let j=0;j<3;j++){
    const a=c+4.138+3.643*j
    if(j<2)casework(f,31.231,a,2.641,j===0?cedar:0x95705b,4,2.578,.953,j===0?2:0)
    else sash(f,31.231,a,1.358,2.062,cedar,'o')
    sash(f,26.576,a+.111,1.18,1.972,j===0?cedar:sage,j===0?'o':'')
    sash(f,35.102,a+.255,1.316,2.089,0x644635,j===1?'l':'')
    if(j!==1)annaGrate(f,28.442,a+.597,.79,1.178)
  }
  const y0=grade(35.102),axis=35.102
  arc(f,axis,y0+2.699,.139,1.883,.881,.164,.251,pale)
  for(const s of pair){
    const u=axis+s*1.039
    box(u,y0+1.369,.131,.216,2.723,.211,pale)
    box(u,y0+2.682,.174,.394,.145,.318,pale)
    box(u,y0+.184,.177,.331,.412,.298,old)
    box(u,y0+1.482,.203,.081,2.19,.108,stone)
  }
  box(axis,y0+3.652,.212,.279,.379,.306,pale)
  ledge(f,axis,y0+3.923,2.767,.377)
  f.map('oh-street',warm,36.852,y0+.265,.039,.884,3.608,{gain:1.023})
  // An upper timber case and drying poles above the curved green rail.
  casework(f,41.993,grade(41.993)+8.409,2.369,forest,4,2.648,.931,0,true)
  rack(f,41.993,grade(41.993)+7.372,2.172,.956)
}

function upperStreet(f){
  const {grade,box}=f
  const level=grade(70.24)
  // The roof steps up by some five metres beyond the hotel. Carry just
  // the three neighbouring window axes through to the top of that wall.
  // The existing Vincent elevation and its balconies finish below this.
  for(const [u,c]of [[56.617,0x465044],[59.431,0x314039],[61.647,0x947b62]]){
    sash(f,u,level+14.927,1.083,2.077,c,u===59.431?'l':'')
    sash(f,u,level+18.535,1.057,1.677,c)
  }
  // This stretch is strongly foreshortened in the photograph looking past
  // Kween. Keep the observed stacks and the survey datum, without inferring
  // house numbers or businesses from the lights in the distance.
  for(const [x,b,h,t]of [[63.353,.629,1.89,.948],[67.987,1.272,2.343,.623],
    [74.215,1.372,2.734,.434],[76.326,.608,1.336,1.158]])guard(f,x,b,h,t)
  for(let j=0;j<5;j++){
    const y=level+4.218+j*3.497
    if(j===0||j===2){
      casework(f,64.964,y,2.79,j===0?forest:sage,4,2.586,.839,j===0?4:0)
    }else{
      sash(f,64.964,y+.092,1.332,2.134,forest,j===3?'o':'')
      if(j===1){ledge(f,64.964,y-.019,2.138,.68);metal(f,64.964,y,2.061,forest,.645)}
    }
    if(j<4)sash(f,67.987,y+.328,1.132,1.921,0x4c5c50,j%2?'l':'')
    if(j<3)casework(f,70.943,y,2.878,[limed,forest,0x565345][j],5,2.601,.939,j===1?6:0)
    else sash(f,70.943,y+.201,1.274,1.853,slate,'o')
    sash(f,74.215,y+.217,1.352,2.072,slate,j===2?'o':'')
    if(j===1||j===2)rack(f,74.215,y+.321,1.757,.729)
    if(j===0||j===3){
      ledge(f,78.001,y-.017,2.009,.636)
      metal(f,78.001,y,1.93,iron,.582,j===0)
    }
    sash(f,78.001,y+.082,1.19,2.134,forest,j===1?'l':'')
  }
  ledge(f,70.816,level+3.861,16.692,.208)
  annaUnit(f,76.18,level+6.728)
  annaUnit(f,66.804,level+2.951)
  guard(f,80.494,.808,2.025,.795)
  guard(f,85.688,1.071,2.646,.447)
  const a=grade(84.448)
  for(let j=0;j<4;j++){
    const y=a+4.073+j*3.713
    if(j<=2)casework(f,82.496,y,2.516,[0x684133,0x584033,0x483e37][j],4,2.608,.898,j===0?4:0)
    else sash(f,82.496,y,1.157,2.243,0x413e32,'o')
    sash(f,85.688,y+.141,1.202,1.998,0x3e4f4a,j===0?'o':'')
    if(j!==2)sash(f,88.493,y+.138,1.002,1.978,0x586358,j===1?'l':'')
    else{box(88.493,y+1.048,.047,1.16,2.119,.062,old);annaGrate(f,88.493,y+.829,.722,.704)}
    if(j===0||j===2)rack(f,85.688,y+.211,1.429,.704)
  }
  annaGrate(f,88.493,grade(88.493)+3.219,.815,.518,1)
}

function crossing(f){
  const {grade,box,bar}=f,x=96.619,y=grade(x)
  const pane=corner([394,373,425,373,426,420,395,420])
  const front=corner([390,255,424,249,424,312,390,316])
  const architrave=corner([388,352,427,351,426,368,391,369])
  const plate=corner([471.4,364.2,494.3,363.3,494.4,374.6,471.5,375.2])
  // Stop the low courses at the two tall, dark double lights. The room-side
  // blind is screened off by a slender central meeting stile and four rows.
  for(const [l,r]of [[89.762,91.477],[92.981,95.932],[97.333,100.089]]){
    for(let i=0;i<5;i++)box((l+r)/2,y-1.084+i*.46,.065,r-l,.449,.098,i===2?stone:pale)
    box((l+r)/2,y+.971,.079,r-l,.065,.154,pale)
  }
  for(const u of [92.226,x]){
    const b=u===x?1.28:1.371,h=2.987,g=grade(u)
    box(u,g+1.529,.078,b+.134,h+.129,.142,old)
    bar(u,g+1.533,.154,b,h,.088,ink)
    surface(f,pane,u,g+.088,.203,b-.091,h-.123)
    glass(f.w,f,u,g+.091,.211,b-.098,h-.121)
    for(const s of [-1,0,1])bar(u+s*(b-.059)*.5,g+1.535,.231,.065,h,.049,iron)
    for(let i=0;i<=5;i++)bar(u,g+.063+i*.588,.235,b,.038,.048,iron)
    box(u,g+3.309,.069,b+.438,.549,.117,stone)
    surface(f,architrave,u,g+3.047,.131,b+.416,.507)
    box(u,g+.009,.106,b+.173,.175,.223,pale)
  }
  for(let j=0;j<4;j++){
    const a=y+4.827+j*3.58
    const b=1.186,h=2.064,c=j===0?0xdbd5b9:0x464140
    box(x,a+h*.5,.057,b+.266,h+.236,.094,stone)
    bar(x,a+h*.5,.109,b,h,.048,0x2d2d29)
    if(!j){
      surface(f,front,x,a,.14,b,h)
      for(let k=1;k<6;k++)bar(x,a+h*k/6,.166,b,.025,.031,c)
    }
    else{
      f.map('oh-street',shutter,x-b*.239,a+.038,.139,b*.439,h-.064,{gain:.617})
      f.map('oh-street',side,x+b*.234,a+.041,.139,b*.445,h-.081,{gain:.69})
      glass(f.w,f,x,a+.051,.154,b-.11,h-.098)
    }
    for(const t of [-1,0,1])bar(x+t*b*.476,a+h/2,.167,t?.063:.051,h,.081,c)
    for(const q of [0,.99])bar(x,a+h*q,.163,b,.063,.081,c)
    box(x,a-.052,.113,b+.228,.119,.241,pale)
    if(j<3)rack(f,x,a+.062,1.454,.734)
    sash(f,92.226,a-.089,1.114,2.014,0x514e48,j===1?'l':'')
    if(j===1)rack(f,92.226,a,1.543,.686)
  }
  annaUnit(f,96.164,y+11.294)
  annaUnit(f,92.003,y+7.213)
  for(let j=0;j<28;j++){
    const v=y+.234+j*.646
    box(99.564,v,.048,j%2?1.112:.953,.635,.079,stone)
  }
  // The photographed street tile and window above the socket are small
  // quadrilaterals from the licensed corner photograph, free of bystanders.
  box(99.298,y+3.238,.136,.927,.471,.115,pale)
  surface(f,plate,99.298,y+3.031,.196,.886,.423)
  bar(99.264,y+2.474,.157,.45,.234,.133,0x84765f)
  bar(99.264,y+2.522,.185,.431,.136,.144,0xa59479)
  annaPipe(f,100.063,y+.033,-.468-y,0x4a3b30)
  // Edge-on blue parking notice suspended from the crossing cable.
  bar(98.292,y+3.427,.393,.026,.629,.246,0x24334e)
  bar(98.292,y+3.855,.393,.026,.261,.023,iron)
  bar(98.292,y+3.912,.263,.027,.027,.367,iron)
  const notice=[454.5,356.4,458.3,355.5,458.1,374.9,453.7,377.3]
  for(const s of pair)f.map('hw-crossing',notice.map((p,i)=>p*960/(i%2?752:564)),
    98.292+s*.014,y+3.13,.393,.231,.604,{side:s,sx:2,sy:3})
  // Fastenings for the external cable chase, separate from the rain pipe.
  for(let k=0;k<13;k++)bar(98.622,y+1.413*k+.206,.153,.065,.026,.077,iron)
  bar(98.622,y+9.218,.153,.026,18.371,.041,iron)
  annaWire(f,[[97.202,y+.16,.144],[97.289,y+2.541,.173],[97.257,y+3.65,.151],
    [97.126,y+3.882,.196],[96.87,y+3.918,.193]],.016,0xdecdab)
  for(let k=0;k<6;k++)f.ball(x-.38+.051*Math.sin(2*k),y+8.331-k*.052,.217,
    .092-k*.008,.083,.086,k%2?0x3c5a27:0x53643b,5)
  annaWire(f,[[98.315,y+.072,.129],[98.32,y+3.99,.141],[98.26,y+7.775,.15],
    [98.257,y+14.132,.135],[98.147,-.534,.163]],.017,iron)
  for(const v of [3.934,3.985])annaWire(f,[[89.873,y+v-.608,.167],[92.125,y+v-.254,.163],
    [96.606,y+v-.093,.151],[98.694,y+v,.232],[100.123,y+v+.029,.159]],.022,iron)
}

export function hospitalEast(w,face,id,edge,bays,piece){
  if(!here(id,edge))return false
  const step=face.L/24
  const profile=bands.filter(([a,b])=>a<9||b>15).map(([a,b,top])=>[(a<9?a:Math.max(a,15))*step,b*step,top])
  const f=ursulaFrame(w,face,entries,bays,piece,profile)
  f.map=sheet(w,f)
  oldHospital(w,face,bays)
  for(const [i,c] of f.cuts.entries())annaDoor(f,c,entries[i][4],entries[i][5])
  streetEnd(f)
  upperStreet(f)
  crossing(f)
  for(const u of [3.673,8.238,16.507,24.907,29.591,37.306,69.156,75.748,79.604,89.786]){
    const y=f.grade(u)
    annaPipe(f,u,y+.032,f.top(u)-y-.15,u<25?0x725141:0x574d44)
  }
  for(const [l,r] of [[.632,8.212],[8.25,16.541],[16.555,25.022],[25.047,37.497],
    [62.601,70.26],[70.274,79.367],[79.403,89.887]]){
    const a=f.grade(l)+3.673,b=f.grade(r)+3.681
    annaWire(f,[[l,a,.193],[(l+r)*.5,(a+b)*.5-.067,.181],[r,b,.214]],.019,iron,9)
  }
  return true
}
