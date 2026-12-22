import * as T from 'three'
import {annaDoor,annaPipe,annaGrate,annaWire,annaUnit,annaRail} from './annaStreet.js'
import {gallery,sash,metal,ledge,pots} from './ursulaCentral.js'
import {arc} from './merchantsStone.js'
import {surface,glass} from './storefront.js'
import {consoleStone} from './christopher.js'

// Triq Santa Luċija between Old Bakery and Old Mint. On the east façade u
// increases uphill, so no. 116 precedes 117, the private arch and 119.
const west=730429467,east=730429487,pi=Math.PI,S=[-1,1]
const stone='stone',light='light',iron=0x242628,pearl=0xd7d3bf,white=0xece9df
const green=0x27473c,pine=0x20382e,slate=0x586466,wood=0x54372b,espresso=0x372a25
const red=0x9c1f2a,ox=0x771522,dark=0x201e1e,linen=0xdfcda8,ochre=0x997453
const openings=rows=>rows.map(([centre,width,depth,height,paint,rise])=>({centre,width,depth,height,paint,rise}))
const W=openings([
  [2.506,1.284,.666,3.19,pine,.531],[5.899,1.658,.773,3.97,espresso,.767],
  [11.776,1.191,.644,3.237,iron,.555],[14.619,1.48,.748,3.5,espresso],
  [18.47,1.808,.794,3.91,wood,.82],[21.841,1.196,.65,2.913,pine,.578],
  [25.066,1.493,.686,3.59,wood,.493],[30.018,1.282,.639,3.228,iron],
  [33.927,1.644,.78,3.548,dark],[37.598,1.176,.679,3.074,green,.473],
  [41.693,1.34,.626,3.186,espresso],[46.238,1.607,.661,3.34,slate,.722],
  [50.474,1.189,.67,3.009,wood]
])
const E=openings([
  [2.933,2.781,.737,3.546,green],[6.585,1.21,.635,2.91,pine],
  [9.18,1.062,.636,2.658,iron],[19.604,1.638,.836,3.667,iron],
  [26.386,1.296,.655,2.932,ochre],[29.912,1.618,.774,3.476,espresso],
  [33.981,1.244,.661,2.808,wood],[37.676,2.092,.877,2.778],
  [42.134,1.813,.887,2.694],[45.105,1.109,.706,3.03,0x1d2631,.531],
  [47.697,1.505,.979,2.319]
])
const row=(id,e)=>id===west&&e===1?W:id===east&&e===3?E:undefined
export function luciaMintCuts(id,e){return row(id,e)}

// Level the caps across recognisable groups within the 13 survey samples.
// Keep the tall return aligned to the seven levels on Old Bakery Street.
const heightsW=[5.31,5.31,5.18,5.18,5.18,1.36,1.36,1.62,1.62,1.62,2.74,2.74,2.74]
const heightsE=[-.12,-.12,2.35,5.96,5.96,5.96,5.07,5.07,6.24,19.05,19.05,19.05,19.05]
export function luciaMintRoofs(id,e,bays){
  const r=row(id,e)
  if(!r)return
  const h=r===W?heightsW:heightsE
  for(let i=0;i<bays.length;i++)bays[i].roof=h[i]
}

const leg=q=>['lm-legligin',960,1226,q],lower=q=>['lm-lower',960,715,q]
const heart=q=>['lm-heart',960,1449,q]
const sign=leg([319,924,383,917,383,954,319,963])
const fascia=leg([675,999,744,1016,744,1039,674,1024])
const filigree=lower([792,477,917,474,918,628,792,599])
const walnut=leg([401,818,525,862,525,919,403,892])
const shutter=leg([130,951,217,968,222,1192,139,1202])
const curtain=leg([312,1009,348,1002,350,1141,313,1141])
const bracket=leg([618,1018,662,1043,665,1140,619,1145])
const plaque=['lm-plate',960,720,[225,271,790,176,777,477,216,563]]
function turn(f,u,d,a){
  const C=Math.cos(a),s=Math.sin(a)
  const at=(x,z)=>[u+x*C+s*z,d+z*C-x*s]
  return {
    solid(x,y,z,g,m){const [v,r]=at(x,z);f.solid(v,y,r,g.rotateY(a),m)},
    box(x,y,z,b,h,t,m,tilt=0){const [v,r]=at(x,z);f.solid(v,y,r,new T.BoxGeometry(b,h,t).rotateZ(tilt).rotateY(a),m)},
    column(x,y,z,...args){const [v,r]=at(x,z);f.column(v,y,r,...args)},
    ball(x,y,z,r,h,t,m){this.solid(x,y,z,new T.SphereGeometry(1,9,7).scale(r,h,t),m)}
  }
}
function frame(f,x,y,b,h,d,t,c){
  for(const s of S){
    f.bar(x+s*b/2,y+h/2,d,t,h+t,t,c)
    f.bar(x,y+h/2+s*h/2,d,b,t,t,c)
  }
}
function drain(f,u,top,col){
  const y=f.grade(u)+.22
  annaPipe(f,u,y,top-y-.342,col)
}
function lamp(f,u,h){
  const y=f.grade(u)+h
  f.box(u,y-.23,.091,.107,.659,.111,iron)
  for(const v of [0,-.413])annaWire(f,[[u,y+v,.112],[u,y+v*.474,.908],[u,y+.107,1.771]],.026,0x827363,5)
  f.box(u,y+.092,1.873,.352,.145,.598,0x847f75)
  f.box(u,y+.006,1.912,.299,.078,.448,0xece8cd)
}
function flag(f,x,y,d,c){
  f.box(x,y,.111,.152,.325,.164,iron)
  f.column(x,y+2.314,d,.024,.038,4.92,c,7)
  f.ball(x,y+4.797,d,.062,.071,.062,pearl)
}
function board(f,x,y,b,h,sample,d=.144){
  f.box(x,y+h/2,d,b,h,.143,ox)
  f.box(x,y+h/2,d+.079,b-.079,h-.075,.033,dark)
  surface(f,sample,x,y+.038,d+.098,b-.079,h-.075)
}
function menu(f,x,y,b,h){
  f.box(x,y+h/2,.148,b,h,.087,iron)
  f.bar(x,y+h*.818,.199,b*.594,.019,.015,white)
  for(let j=0;j<8;j++)f.bar(x,y+h*(.12+.076*j),.198,b*(.53+.189*Math.sin(j*1.7)),.009,.014,pearl)
}
// The three red openings are separate. Solid rectangular cuts receive
// stone spandrels, glazed fanlights and the actual shutters folded back.
function restaurant(f,cut){
  const {centre:x,width:b,depth:t,height:h}=cut
  const first=x<40,arched=x<44,r=first?.484:arched?.529:0
  const g=f.grade(x),cap=g+h-r,z=-t+.09,c=first?espresso:arched?linen:ox
  f.box(x,g+.037,-t/2,b,.129,t+.094,'paving')
  f.box(x,g-.116,.035,b+.085,.234,.146,'dark')
  f.box(x,g+h/2,z-.083,b,h,.108,dark)
  if(arched){
    const sp=new T.Shape();sp.moveTo(-b/2,r)
    for(let j=0;j<=22;j++)sp.lineTo(-Math.cos(j*pi/22)*b/2,Math.sin(j*pi/22)*r)
    sp.lineTo(b/2,r);sp.closePath()
    f.solid(x,cap,-t,new T.ExtrudeGeometry(sp,{depth:t+.014,bevelEnabled:false}),stone)
    arc(f,x,cap,.061,b,r,.064,.152,ox)
    arc(f,x,cap,z+.068,b-.123,r-.064,.068,.12,c)
    f.solid(x,cap,z,new T.CircleGeometry(1,24,0,pi).scale(b*.488,r,1),first?0x56463f:0x56524b)
  }
  for(const s of S){
    f.box(x+s*(b/2+.035),g+(h-r)*.5,.061,.081,h-r,.145,ox)
    const v=x+s*b*.244
    f.box(v,g+.28,z,b*.489,.47,.096,c)
    frame(f,v,g+.099,b*.395,.31,z+.057,.051,c)
    f.box(v,g+.5+(h-r-.5)/2,z-.004,b*.491,h-r-.5,.078,first?0x7d7567:0x44332a)
    if(first)surface(f,curtain,v,g+.539,z+.041,b*.41,h-r-.574)
    else{
      f.bar(v,g+1.28,z+.047,b*.441,.048,.063,c)
      for(let k=-1;k<=1;k++){
        const a=v+b*k*.113
        f.column(a,g+1.425,z+.062,.053,.057,.24,k?0x303023:0x5d3024)
        f.column(a,g+1.591,z+.062,.022,.026,.103,0x454429)
        f.bar(a,g+1.421,z+.113,.069,.077,.018,linen)
      }
    }
    glass(f.w,f,v,g+.56,z+.062,b*.412,h-r-.625)
    frame(f,v,g+.516,b*.454,h-r-.538,z+.077,.074,c)
  }
  f.bar(x,g+1.22,z+.099,.097,2.267,.061,c)
  f.ball(x+.094,g+1.027,z+.156,.042,.042,.053,ochre)
  if(!arched){
    board(f,x,g+h+.021,b+.366,.542,fascia)
    const u=x+b*.5+.983,y=f.grade(u)+.019
    f.box(u,y+1.095,.093,.907,2.183,.128,red)
    for(let j=0;j<12;j++)f.bar(u,y+1.43+j*.06,.184,.797,.049,.055,ox)
    frame(f,u,y+.147,.709,1.049,.172,.052,ox)
    menu(f,x+1.099,g+1.235,.428,.766)
    menu(f,x+2.61,g+1.937,.723,1.105)
    const p=x+1.419,G=f.grade(p)
    f.box(p,G+.174,.316,1.02,.397,.44,0x343331)
    pots(f,p,G+.287,.303,.994)
    f.w.block(...f.at(p,.318),1.036,.494,f.yaw)
    return
  }
  for(const s of S){
    const w=b*.49,v=x+s*(b*.5+w/2+.078),y=Math.max(g-.026,f.grade(v)-.011)
    const H=cap-y+r
    const p=new T.Shape();p.moveTo(-s*w/2,0);p.lineTo(-s*w/2,H-r)
    for(let j=1;j<=12;j++)p.lineTo(s*w*(j/12-.5),H-r+Math.sqrt(1-(1-j/12)**2)*r)
    p.lineTo(s*w/2,0);p.closePath()
    f.solid(v,y,.072,new T.ExtrudeGeometry(p,{depth:.109,bevelEnabled:false}),red)
    if(s<0)surface(f,first?shutter:bracket,v,y+.055,.182,w-.055,H-r-.102)
    for(const q of S)f.bar(v+q*(w/2-.03),y+(H-r)/2,.192,.061,H-r,.052,red)
    for(const t of [.107,.371,.713,.983])f.bar(v,y+(H-r)*t,.194,w-.08,.059,.051,red)
    f.bar(v+s*w*.359,y+.91,.234,.042,.221,.064,iron)
  }
  if(first){
    const a=x-.761
    f.box(a,g+3.215,.454,.056,.079,.928,iron)
    annaWire(f,[[a,g+3.49,.045],[a,g+3.293,.186],[a,g+3.307,.594],[a,g+3.205,.723]],.022,iron)
    for(const s of S)surface(turn(f,a+s*.048,.603,s*pi/2),sign,0,g+2.68,.009,.899,.511)
    f.box(a,g+2.935,.603,.101,.535,.928,ox)
    surface(f,leg([296,965,312,967,312,977,296,976]),x-1.041,g+2.579,.065,.211,.124)
  }else{
    board(f,x,g+h+.077,b+.025,.416,fascia)
    for(const s of S){
      f.box(x+s*.712,g+h+.345,.266,.059,.062,.302,iron)
      f.ball(x+s*.712,g+h+.289,.397,.091,.053,.08,0xffdf9c)
    }
  }
}
function legligin(f){
  const x=40.109,g=f.grade(x)
  f.box(x,g+1.553,.052,.597,1.234,.084,0x656856)
  frame(f,x,g+.933,.604,1.24,.111,.043,ox)
  for(const s of S)f.bar(x+s*.103,g+1.555,.134,.017,1.16,.018,iron)
  const d=.401
  for(const s of S)f.column(x,g+.514+s*.254,d,s<0?.373:.302,s<0?.302:.373,.514,0x49322a,16)
  for(const a of [.084,.299,.741,.941]){
    const r=.317+.139*Math.min(a,1-a)
    f.column(x,g+a,d,r+.01,r+.01,.051,0x393334,16)
  }
  f.w.block(...f.at(x,d),.709,.739,f.yaw)
  const v=45.105,y=f.grade(v)
  arc(f,v,y+2.499,.156,1.106,.528,.22,.129,white)
  for(const s of S)f.box(v+s*.663,y+1.256,.152,.224,2.498,.129,white)
  f.box(v,y+.129,.045,1.186,.263,.333,light)
  f.box(46.135,y+1.662,.116,.196,.294,.112,iron)
  const o=46.836,p=f.grade(o)
  f.solid(o,p+3.765,.149,new T.CircleGeometry(.389,28),ox)
  f.solid(o,p+3.765,.162,new T.CircleGeometry(.31,28),0x283759)
  for(const s of S)f.bar(o,p+3.765,.181,.665,.064,.029,ox,s*pi/4)
  annaWire(f,[[35.65,-8.869,.086],[37.96,-8.914,.086],[40.41,-8.545,.077],[43.61,-8.061,.099],[45.98,-7.824,.108]],.019,iron)
}

// One continuous stone slab and three rails follow the same plan, including
// the return over Old Bakery. Its handrail bows out below the mid-height.
function terrace(f,points,y,depth=.164,c=iron,belly=.059){
  const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,z)))
  shape.closePath()
  const floor=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}).rotateX(pi/2)
  f.solid(0,y,0,floor,light)
  for(const h of [.117,.852,.96]){
    const g=new T.CurvePath()
    for(let i=1;i<points.length;i++){
      const [x,d]=points[i-1],[u,v]=points[i]
      g.add(new T.LineCurve3(new T.Vector3(x,y+h,d),new T.Vector3(u,y+h,v)))
    }
    f.solid(0,0,0,new T.TubeGeometry(g,Math.max(28,points.length*3),h===.96?.026:.018,5,false),c)
  }
  for(let i=1;i<points.length;i++){
    const [x,d]=points[i-1],[u,v]=points[i],b=u-x,h=v-d,t=Math.hypot(h,b),count=Math.ceil(t/.157)
    for(let j=0;j<count;j++){
      const a=x+b*j/count,z=d+h*j/count
      if(belly)annaWire(f,[[a,y+.034,z],[a-h*belly/t,y+.331,z+belly*b/t],[a,y+.728,z],[a,y+.957,z]],.014,c,5)
      else f.column(a,y+.495,z,.011,.011,.956,c,5)
    }
  }
}
function round(f,x,y,b,d,c=iron,belly=0){
  const ends=b/2-d
  const pts=[]
  for(const s of S)for(let j=0;j<=7;j++){
    const a=(s<0?j:7-j)*pi/14
    pts.push([x+s*(ends+d*Math.cos(a)),d*Math.sin(a)])
  }
  terrace(f,pts,y,.159,c,belly)
  for(const s of S)consoleStone(f,x+s*(b/2-.491),y-.178,d*.949)
}
function niche(f){
  const u=f.L,g=f.grade(u-.718),y=-.96,R=1.127
  const outline=[[u,0],[u-1.7,0],[u-1.7,R]]
  for(let j=0;j<=14;j++)outline.push([u+R*Math.sin(j*pi/28),R*Math.cos(j*pi/28)])
  outline.push([u+R,-1.51],[u,-1.51])
  // Concave rear corner closes against the masonry, without crossing it.
  const plinth=new T.Shape(outline.map(([x,z])=>new T.Vector2(x,z)))
  plinth.closePath()
  const plate=new T.ExtrudeGeometry(plinth,{depth:.22,bevelEnabled:false}).rotateX(pi/2)
  f.solid(0,y,0,plate,stone)
  const rail=outline.slice(1)
  for(const h of [.041,.157,.87,.969])annaWire(f,rail.map(([x,z])=>[x,y+h,z]),h===.969?.03:.021,h<.1?light:iron,84)
  for(let j=1;j<rail.length;j++){
    const [x,z]=rail[j-1],[X,Z]=rail[j],b=X-x,h=Z-z,t=Math.hypot(b,h),n=Math.ceil(t/.132)
    for(let i=0;i<n;i++){
      const a=x+b*i/n,e=z+h*i/n
      annaWire(f,[[a,y+.055,e],[a-h*.089/t,y+.333,e+b*.089/t],[a,y+.792,e],[a,y+.973,e]],.013,iron,6)
    }
  }
  consoleStone(f,u-1.225,y-.213,.981)
  const side=turn(f,u,0,pi/2),q=turn(f,u,0,pi/4)
  consoleStone(side,1.073,y-.213,.954)
  consoleStone(q,0,y-.213,1.084)
  for(const r of [.259,.331])q.solid(0,y+.492,R+.067,new T.TorusGeometry(r,.016,6,22),iron)
  for(let k=0;k<16;k++){
    const a=k*pi/8
    q.solid(.303*Math.cos(a),y+.492+.303*Math.sin(a),R+.062,new T.TorusGeometry(.049,.011,4,8),iron)
  }
  // The photographed carving is laid on a convex surface inside a shell
  // recess. Columns, scallop, upper sunburst and cornice are separate.
  q.box(0,y+1.428,-.112,1.891,2.852,.949,stone)
  q.box(0,y+.225,.423,1.79,.44,.498,light)
  q.column(0,y+.416,.497,.559,.613,.15,light,16)
  q.column(0,y+.522,.481,.492,.527,.104,stone,16)
  surface(q,heart([330,549,663,550,660,1174,333,1176]),0,y+.452,.472,1.165,2.205,
    (s,t)=>.19*Math.sin(s*pi)*Math.sin((t+.074)*pi*.911),.562)
  for(const s of S){
    q.box(.61*s,y+1.059,.486,.075,2.049,.181,stone)
    for(const a of [.747,.942]){
      const x=s*a,d=a>.85?.223:.429
      q.column(x,y+1.509,d,.071,.084,2.239,light,10)
      for(let j=0;j<5;j++){
        const k=pi*j/4
        q.column(x+.075*Math.cos(k),y+1.509,d+.075*Math.sin(k),.012,.012,2.119,stone,5)
      }
      for(const [h,r,l]of [[.386,.118,.228],[.528,.102,.079],[2.544,.093,.096],[2.68,.138,.182],[2.821,.169,.093]])
        q.column(x,y+h,d,r,r,l,light,9)
    }
    q.box(s*.847,y+2.963,.263,.438,.249,.669,stone)
    q.box(s*.849,y+3.144,.258,.587,.104,.888,light)
  }
  arc(q,0,y+2.076,.457,1.166,.575,.073,.316,light)
  arc(q,0,y+2.076,.551,1.335,.665,.032,.146,stone)
  q.box(0,y+3.003,-.073,1.523,.557,.874,stone)
  q.solid(0,y+3.069,.362,new T.CircleGeometry(1,24,0,pi).scale(.853,.665,1),stone)
  surface(q,heart([340,215,652,215,654,476,349,462]),0,y+2.789,.414,1.153,.932,
    (s,t)=>.085*Math.sin(s*pi)*Math.sin(t*pi),.425)
  arc(q,0,y+3.03,.312,1.499,.697,.128,.706,stone)
  arc(q,0,y+3.098,.329,1.549,.711,.082,.776,light)
  q.box(0,y+3.924,.332,.382,.187,.256,stone)
  for(const s of S)q.solid(.231*s,y+3.886,.411,new T.TorusGeometry(.119,.032,6,11),light)
  f.box(u-.714,g+1.921,.037,1.009,.493,.087,white)
  surface(f,plaque,u-.714,g+1.685,.084,.995,.477)
}
function steepEnd(f){
  // Lower brown case over 116, shallow steel rail, one square attic light.
  gallery(f,37.676,-8.716,2.497,0x8a6047,2,2.251,.842)
  surface(f,walnut,37.676,-8.612,.913,2.424,.574)
  sash(f,37.676,-5.338,1.48,2.221,green,'o')
  annaRail(f,37.676,-5.387,2.346,iron,.431)
  ledge(f,37.676,-2.877,2.235,.328)
  sash(f,37.676,-1.497,1.52,1.179,white)
  for(const x of [35.76,39.659])sash(f,x,2.503,1.362,1.733,linen,'l')
  for(const y of [6.933,10.312,13.746,17.079])sash(f,39.422,y,1.217,1.353,pearl,'l')
  legligin(f)
  const x=42.793
  sash(f,42.134,-8.199,1.541,2.636,linen)
  annaRail(f,42.134,-8.231,1.718,iron,.328)
  for(const s of S)consoleStone(f,x+s*1.21,-4.563,.985)
  sash(f,x,-4.359,1.889,2.516,green,'l')
  annaRail(f,x,-4.37,3.423,iron,1.007,true)
  annaUnit(f,x-1.147,-4.349,.549)
  for(const [i,y]of [-.96,2.43,5.84,9.25,12.66,16.05].entries()){
    if(i<4){
      sash(f,x,y+.086,1.701,2.331,i?pearl:green,i?'':'o')
      round(f,x+.156,y,4.033,1.047,iron,i?.045:0)
      if(i===2)pots(f,x-.956,y+.888,1.146,.886)
    }else{
      sash(f,x-1.089,y+.568,1.238,1.936,white)
      sash(f,x+1.164,y+.568,1.238,1.936,white,'l')
    }
  }
  const end=f.L
  sash(f,50.598,-6.595,1.365,2.102,green,'l')
  sash(f,50.598,-3.732,1.284,2.074,green,'o')
  metal(f,50.598,-3.749,1.794,iron,.476)
  sash(f,51.034,-.918,1.67,2.306,slate)
  for(const y of [2.43,5.84,9.25,12.66,16.05])sash(f,50.997,y+.336,1.763,2.116,white)
  for(const y of [-.96,2.43,5.84,9.25,12.66,16.05]){
    ledge(f,(end+37.56)*.5,y-.152,end-37.56,.194)
    if(y>2.4)f.column(end-.22,y+1.47,.008,.236,.236,3.377,stone,10)
  }
  for(const y of [-3.952,5.66,12.46])ledge(f,48.45,y,2.46,.173)
  for(const y of [1.29,4.73,8.15,11.58,15.01])sash(f,46.714,y,.888,1.27,pearl,'l')
  drain(f,51.961,18.87,0x95826b)
  niche(f)
}

// Green shutters on the two projecting turrets, including the narrow side
// lights. The flutes sweep from the drip course in under each stone oriel.
function oriel(f,x,right){
  const y=-10.751,b=3.189,d=.974,h=15.851,wall=f.inset(-d)
  wall.bar=(u,v,z,a,k,t,c,r,p)=>f.bar(u,v,z+d,a,k,t,c,r,p)
  wall.w=f.w
  f.box(x,y+h*.5,d/2,b,h,d,stone)
  f.box(x,y-.116,d*.536,b+.187,.23,d+.166,light)
  const cup=new T.SphereGeometry(1,24,8,0,pi,pi*.5,pi*.5)
  f.solid(x,y-.176,.022,cup.scale(1.556,1.005,.95),light)
  for(let j=0;j<=20;j++){
    const a=pi*j/20,pts=[]
    for(let k=0;k<6;k++){
      const q=pi*k/10
      pts.push([x+1.541*Math.cos(a)*Math.cos(q),y-.194-1.013*Math.sin(q),.026+.971*Math.sin(a)*Math.cos(q)])
    }
    annaWire(f,pts,.026,0xb2a185,6)
  }
  for(const [i,v]of [-10.074,-5.656,-1.288,2.808].entries()){
    const H=i===3?1.728:2.544,c=!right&&i===0?pearl:green
    sash(wall,x,v,1.604,H,c,i===1?'o':i===2?'':'l')
    for(const s of S){
      const side=turn(f,x+s*b/2,d*.501,s*pi/2)
      side.box(0,v+H*.5,.016,.584,H,.044,c)
      for(let j=1;j<16;j++)side.box(0,v+j*H/16,.051,.546,.048,.031,pine)
    }
    f.box(x,v+H+.383,.512,b+.113,.153,d+.139,light)
  }
  ledge(f,x,5.174,b+.236,1.327)
  flag(f,x+(right?.931:-.931),5.2,.628,white)
}
function lowerSide(f){
  // The bottom block and the white-painted base under the twin oriels.
  for(const x of [2.745,6.327]){
    for(const [i,y]of [-11.556,-7.679,-3.943].entries()){
      sash(f,x,y,i?1.287:1.36,i?2.178:2.63,i===1?pearl:white,i===2?'l':'')
      if(i===0){
        f.box(x,y-.122,.439,2.489,.237,.931,stone)
        f.box(x,y+.137,.856,2.466,.251,.222,stone)
        f.box(x,y+.938,.853,2.521,.158,.314,light)
        for(let j=-4;j<5;j++){
          const u=x+.271*j
          f.column(u,y+.714,.844,.081,.052,.375,light)
          f.column(u,y+.414,.844,.066,.11,.269,light)
          f.ball(u,y+.472,.844,.103,.132,.102,stone)
        }
        for(const s of S){
          f.box(x+1.142*s,y+.497,.493,.182,.841,.919,stone)
          consoleStone(f,x+.759*s,y-.229,.874)
        }
      }
    }
  }
  for(const [x,b]of [[6.633,1.153],[2.913,2.83]])annaGrate(f,x,f.grade(x)+3.68,b,.544)
  f.box(11.797,-11.647,.062,2.381,2.68,.074,slate)
  surface(f,lower([605,478,637,478,638,546,607,538]),11.797,-12.957,.109,2.309,2.569)
  for(let j=0;j<=3;j++){
    f.bar(10.649+.768*j,-11.662,.138,.051,2.616,.054,slate)
    f.bar(11.804,-12.953+.86*j,.134,2.33,.043,.051,slate)
  }
  for(const y of [-9.46,-5.649,-1.84])sash(f,11.527,y,1.677,2.364,pearl,'l')
  drain(f,8.197,.023,0x978257)
  const m=19.604,g=f.grade(m)
  for(const s of S){
    const x=m+s*1.182
    for(let j=0;j<7;j++)f.box(x,g+.278+.512*j,.144,.426+(j%2?.238:0),.486,.32,light)
    f.box(x,g+3.909,.148,.489,.856,.324,light)
    f.box(m+s*1.08,-3.542,.119,.341,13.948,.237,stone)
  }
  f.box(m,g+3.889,.126,2.614,.413,.319,light)
  f.box(m,g+3.952,.23,.472,.658,.293,light)
  f.box(m-1.58,g+1.393,.133,.189,.437,.081,iron)
  annaGrate(f,17.65,g+.274,1.047,.911)
  const r=23.342,G=f.grade(r)
  f.box(r,G+1.961,.066,2.729,2.423,.092,dark)
  surface(f,filigree,r,G+.812,.119,2.686,2.313)
  for(const s of S){
    for(const j of [.311,.997])f.bar(r+s*j,G+1.968,.148,.037,2.318,.057,iron)
    for(let k=0;k<5;k++)f.solid(r+s*1.066,G+1.066+.428*k,.156,
      new T.TorusGeometry(.166,.012,4,11,pi*1.76).rotateZ(k*pi*.5),iron)
  }
  f.bar(r,G+1.954,.144,.036,2.316,.051,iron)
  oriel(f,15.637,false);oriel(f,23.492,true)
  for(const [i,y]of [-10.781,-6.367,-1.964,2.29].entries()){
    sash(f,m,y+.051,1.473,i===3?2.368:2.972,i===0?iron:green)
    if(i===1||i===2){
      round(f,m,y,2.687,.942,iron,.083)
      ledge(f,m,y+3.211,2.364,.439)
    }else annaRail(f,m,y,1.7,iron,.363)
  }
  for(const y of [-10.877,-6.544,-2.164,2.149])ledge(f,m,y,4.845,.223)
  // A small nude-toned timber case, a long bottle-green gallery, high vents.
  gallery(f,29.945,-9.378,2.965,0xb49873,4,2.496,.796)
  for(const s of S){
    sash(f,29.961+s*3.331,-8.986,1.292,2.403,pearl)
    sash(f,29.961+s*3.432,-4.858,1.252,2.633,green,'l')
  }
  gallery(f,29.933,-5.071,5.144,0x315447,7,2.821,.94)
  for(let j=0;j<4;j++)consoleStone(f,27.656+j*1.497,-5.277,.842)
  for(const x of [26.932,30.071,33.02])sash(f,x,-.751,1.257,1.299,pearl)
  for(const x of [26.772,30.067,33.493])sash(f,x,2.206,1.159,1.744,linen,'l')
  annaGrate(f,34.023,f.grade(34.023)+3.052,1.156,.644,1)
  drain(f,25.672,4.898,0x8b7861)
  drain(f,35.155,4.953,0x645747)
  annaWire(f,[[24.997,-9.405,.136],[26.671,-9.689,.115],[29.466,-9.968,.168],[32.923,-9.774,.142],[35.254,-9.647,.123]],.032,iron)
}
function opposite(f){
  const x=5.899
  for(const y of [-4.697,.844]){
    gallery(f,x,y,2.949,0x44302a,4,3.148,.991)
    for(const s of S){
      const u=x+s*2.616
      sash(f,u,y+.088,1.232,2.796,espresso)
      if(y<0)round(f,u,y,1.76,.736,pearl,.037)
    }
  }
  for(const j of [-1,0,1])consoleStone(f,x+j*1.243,-4.913,.938)
  annaGrate(f,8.965,-10.335,1.184,3.076,1)
  annaGrate(f,2.503,f.grade(2.503)+3.281,1.176,.497,1)
  // The high arch opposite 116 sits between two smaller dark wood cases.
  gallery(f,14.583,-7.644,2.768,pine,3,2.806,.785)
  gallery(f,21.598,-8.318,2.434,0x684438,3,2.953,.795)
  sash(f,18.47,-8.12,1.571,2.861,wood)
  metal(f,18.47,-8.161,2.65,iron,.523)
  for(const x of [11.468,14.414,17.773]){
    sash(f,x,-3.696,1.291,2.757,slate)
    if(x===14.414)metal(f,x,-3.737,2.191,0x605654,.653)
    sash(f,x,1.337,1.371,2.632,0x927966,'l')
  }
  gallery(f,20.749,-3.879,3.751,0xc6c2a9,5,3.161,.968)
  for(const u of [19.426,20.757,22.127])consoleStone(f,u,-4.111,.953)
  sash(f,19.457,1.126,1.227,2.335,pearl)
  for(const [u,y]of [[10.896,-7.514],[24.029,-8.328]])annaGrate(f,u,y,.955,1.994)
  drain(f,10.177,5.102,0x77503b)
  lamp(f,19.955,5.488);lamp(f,34.99,4.74)
  // The west side recedes behind the uphill traffic in the May 2025 view.
  // Row positions beyond the console of the pale gallery are estimates.
  for(const [u,y,b,c]of [[25.344,-9.058,2.629,linen],[29.949,-9.185,2.556,slate],[33.91,-9.384,2.789,espresso]]){
    gallery(f,u,y,b,c,3,2.877,.875)
    sash(f,u,y+4.069,1.35,2.387,c,'l')
    sash(f,u,y+7.301,1.226,1.697,pearl)
  }
  const u=33.927,g=f.grade(u)
  f.box(u-1.126,g+1.664,.233,.401,.597,.317,dark)
  for(const s of S)consoleStone(f,u+s*1.059,-9.605,.906)
  for(const [x,b,c]of [[37.493,1.339,pine],[41.756,1.49,wood],[45.923,1.27,slate],[50.323,1.491,green]]){
    const y=x<40?-10.719:-10.646
    sash(f,x,y,b,2.727,c)
    for(const [j,v]of [-6.495,-2.271].entries())sash(f,x,v,b,j?2.234:2.938,c,j?'l':'')
    if(x>40&&x<48)sash(f,x,.784,1.074,1.093,pearl)
    if(x===37.493)metal(f,x,y-.041,2.437,iron,.6)
  }
  annaRail(f,46.014,-10.732,11.237,iron,.788)
  for(const x of [40.832,43.721,46.146,48.98,51.079])consoleStone(f,x,-10.897,.771)
  for(const x of [39.487,44.06,48.441])annaGrate(f,x,f.grade(x)+1.72,.997,1.59)
  for(const x of [27.182,36.433,43.417,51.963])drain(f,x,x<40?1.24:2.561,0x80614b)
  annaWire(f,[[9.937,-6.542,.074],[12.35,-6.841,.143],[13.019,-6.746,.121],[15.79,-7.797,.162],[19.839,-8.067,.104],[22.797,-8.433,.161]],.016,iron)
}
export function luciaMint(w,face,id,e,bays,piece){
  const r=row(id,e)
  if(!r)return false
  const f={...face,w,bar:(x,y,d,b,h,t,c,a=0,p=0)=>piece&&!p?piece(face,x,y,d,b,h,t,c,Math.min(b,h)<.076,a):face.box(x,y,d,b,h,t,c,a,p)}
  let left=0
  for(let i=0;i<bays.length;i++){
    const {centre,width,roof}=bays[i]
    if(bays[i+1]?.roof===roof)continue
    const right=centre+width/2,m=(left+right)/2,B=right-left
    ledge(f,m,roof-.128,B,.378)
    f.box(m,roof+.128,.113,B,.535,.238,stone)
    f.box(m,roof+.423,.123,B,.101,.373,light)
    left=right
  }
  for(const cut of r)if(cut.paint)annaDoor(f,cut,cut.paint,cut.rise)
  else restaurant(f,cut)
  if(r===E){lowerSide(f);steepEnd(f)}
  else opposite(f)
  return true
}
