import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'
import {joinery,bead,tube,rim,cap,wire,apron,arch,fan,head,frame,
  door,grate,sashWindow,shelf,balcony,rollerDoor} from './oldBakery.js'

// Triq San Duminku. Facing the west wall, u increases downhill. Facing
// the east wall, it climbs towards Republic Street. Grouping is by actual
// changes of wall plane in the street survey, not by a common bay module.
const museum=298475108,redHouse=298475107,oval=298475110,gut=298475113,
  south=261426826,north=261426836
const stone='stone',ivory='light',old='dark',pi=Math.PI,S=[-1,1]
const ink=0x252626,iron=0x312f2b,straw=0xd9b474,pink=0xcaa58a,
  bone=0xddcfb0,linen=0xe1d7c1,sand=0xba966f,white=0xebe4ce,blue=0x23447c,
  black=0x171c20,teal=0x264339,fir=0x1d392f,tobacco=0x673f30,sienna=0x854432,
  smoke=0x7f8176,graphite=0x505a62,olive=0x56594a,claret=0x79292b,sky=0x7893b4
// centre, clear width, reveal depth, height, paint, arch rise, door detail
const profiles=new Map([
  [museum,[2,museumSide,[
    [1.803,1.351,.44,3.069,fir,.565,1],[4.724,1.811,.707,3.17,olive,.134],
    [8.815,1.145,.508,2.676,tobacco],[13.152,1.285,.494,2.923,0x462a28,.567],
    [16.058,1.09,.614,2.54,0x575344]]]],
  [redHouse,[2,redSide,[
    [1.58,1.09,.419,2.476,0x942523,0,1],[4.01,1.066,.575,2.912,linen],
    [6.884,1.518,.707,3.814,0x342c27,.694,1],[10.868,1.176,.492,2.869,fir]]]],
  [oval,[4,porticoSide,[
    [1.835,1.501,.661,3.568,teal,.654,1],[4.941,1.351,.524,2.881,bone],
    [7.295,1.076,.731,2.564,tobacco,.473],[10.063,2.352,.843,3.026,smoke,.204],
    [13.034,1.113,.51,2.771,claret,0,1],[16.808,2.936,1.164,3.271,smoke,0,2],
    [20.693,1.361,.479,2.75,0x3f6754]]]],
  [gut,[1,lowerWest,[
    [1.624,1.411,.623,3.506,tobacco,.681,1],[4.371,1.332,.754,3.298,0x745544],
    [8.598,1.424,.619,2.984,tobacco],[11.515,1.36,.523,3.421,0x922827,.602],
    [14.656,2.541,.661,2.831,0x635b51,.291],[18.51,1.484,.625,2.938,graphite,.554],
    [22.572,1.672,.489,3.352,olive,.633,1],[26.812,1.13,.537,2.799,teal],
    [29.373,1.359,.448,3.039,0x6c503a,.168],[32.457,1.094,.607,2.959,sienna,.55],
    [35.566,1.251,.582,2.838,tobacco],[39.17,1.274,.739,3.023,0x325241,.591]]]],
  [north,[3,lowerEast,[
    [1.489,1.031,.484,2.761,0x472725],[5.532,1.159,.601,2.671,olive],
    [8.295,1.497,.56,3.018,blue,.656,1],[11.397,2.21,.893,2.698,graphite],
    [14.511,1.044,.462,2.858,0x826b4d],[17.366,1.29,.515,3.473,0x4d2729,0,1],
    [20.53,1.954,.63,3.305,smoke,.573],[23.399,1.062,.456,2.737,0xb08b67],
    [26.24,1.88,.498,2.931,linen,.326],[28.929,1.241,.526,2.943,graphite,.574],
    [31.831,1.427,.589,2.721,0x235440],[34.51,1.416,.59,2.721,0x15382d],
    [36.768,.918,.432,2.443,tobacco],[39.337,2.053,.699,3.372,0x77403a,.651]]]],
  [south,[5,upperEast,[
    [1.929,1.642,.781,3.385,0x3e776b],[5.16,1.459,.643,2.941,0x827c65,.368],
    [8.657,1.305,.593,2.849,tobacco,.577],[12.068,1.75,.804,3.438,0x115736,.774,1],
    [15.882,2.268,1.31,3.706,graphite,.881,3],[20.185,1.278,.568,3.282,teal,.596],
    [23.193,1.353,.672,3.47,graphite,.602],[27.709,1.311,.59,3.377,bone,.582],
    [30.672,1.272,.482,2.535,teal],[34.892,1.19,.571,2.61,0x174c3b,0,1],
    [38.43,2.313,.7,2.54,sky,.211],[41.514,1.386,.65,3.212,0x718994,.62,1],
    [46.513,1.253,.557,2.973,0x282e4c,.526],[51.291,1.723,.895,3.271,teal,.774,1],
    [53.824,1.178,.531,2.619,smoke]]]]
])
export function dominicNorthCuts(id,edge){
  const row=profiles.get(id)
  if(row?.[0]===edge)return row[2].map(([centre,width,depth,height])=>({centre,width,depth,height}))
}

// UVs use the actual gallery panels, louvres, weathered returns and door
// casing visible at the two ends of this street. Only the photographed
// details in the two niches are given a shallow curved surface.
const patch=(key,W,H)=>q=>['dn-'+key,q.map((v,i)=>v*960/(i%2?H:W))]
const end=patch('corner',960,1285),lane=patch('street',1280,736)
const brown=end([136,629,232,594,232,650,133,682])
const transom=end([138,603,232,565,232,589,136,624])
const timber=end([127,694,232,662,232,728,127,754])
const beadEnd=end([241,597,280,601,277,658,240,650])
const louvre=end([732,409,790,434,790,555,733,540])
const hood=end([690,253,820,314,816,329,690,278])
const stonework=end([329,195,508,109,530,335,322,388])
const aged=end([694,648,822,694,818,803,699,767])
const darkTimber=lane([864,74,919,73,922,136,866,139])
const shutter=lane([59,144,104,184,96,444,43,417])
const gold=lane([152,407,232,408,227,493,154,494])
const cream=lane([164,267,234,271,231,376,165,379])
const plate=lane([704,608,745,608,745,637,705,636])
const abbey=lane([684,641,707,639,708,657,685,658])

function panel(f,x,b,y,h,uv,gain=.98){
  f.map(...uv,x,y,.018,b,h,{gain,sx:5,sy:5})
}
function flange(f,x,b,t,g=0){
  const y=f.grade(x)-.17
  f.box(x,(y+t)/2,.056,b,t-y,.136,stone)
  for(let j=y+.46;j<t-.5;j+=.61)f.bar(x,j,.128,b,.014,.012,0xa38365)
  if(g)f.box(x,y+.687,.087,b+.123,1.42,.183,ivory)
  cap(f,x,t,b+.216,.382)
}
function service(f,x,t,rust=false){
  const g=f.grade(x)-.21,c=rust?0x784b38:0x686358
  f.column(x,(g+t)/2,.163,.051,.051,t-g,c,9)
  for(let y=g+.603;y<t;y+=2.621){
    f.column(x,y,.163,.067,.064,.097,c,8)
    f.bar(x,y+.093,.127,.171,.033,.152,iron)
  }
  tube(f,[[x,t,.163],[x,t+.25,.163],[x+.376,t+.483,.161],[x+.414,t+.698,.163]],.052,c,10)
}
function cables(f,a,b,ref,drop=.17){
  const n=Math.ceil((b-a)/7.5)
  for(let j=0;j<n;j++){
    const x=a+(b-a)*j/n,z=a+(b-a)*(j+1)/n
    tube(f,[[x,f.grade(x)+ref,.151],[(x+z)/2,f.grade((x+z)/2)+ref-drop,.166],[z,f.grade(z)+ref,.151]],.018,iron,7)
    f.bar(x,f.grade(x)+ref,.184,.061,.122,.071,smoke)
  }
}
function blind(f,x,y,b,h,c=smoke,open=false){
  const s=open?.305:.022
  f.bar(x,y+h*.5,.037,b,h,.059,black)
  f.map(...brown,x,y,.072,b,h,{gain:.735,sx:3})
  for(const j of S){
    const u=x+j*b*(.25+s),w=b*.493
    f.bar(u,y+h*.5,.104,w,h,.048,c)
    f.map(...(c===graphite?shutter:louvre),u,y+.046,.134,w-.051,h-.105,
      {gain:c===sky?[1.3,1.93,2.73]:c===linen?[3.198,3.135,2.91]:[1.5,1.61,1.407],mirror:j<0})
    bead(f,u,y+h*.5,.143,w-.044,h-.037,.052,.046,c)
    for(let k=1;k<=2;k++)f.bar(u,y+h*k/3,.144,w,.045,.051,c)
    for(const k of [.26,.76])f.bar(u+j*w*.36,y+h*k,.171,.078,.035,.032,iron)
  }
  f.box(x,y-.056,.126,b+.225,.111,.257,stone)
}
function narrowWindow(f,x,y,b,h,c=fir){
  f.bar(x,y+.5*h,.058,b,h,.105,c)
  f.map(...brown,x,y+.04,.115,b-.059,h-.071,{gain:.816})
  f.bar(x,y+h*.631,.136,b,.036,.042,c)
  f.bar(x,y+.5*h,.138,.037,h,.041,c)
  f.box(x,y-.047,.103,b+.17,.089,.21,stone)
}
function oriel(f,x,y,b,n,c,detail={}){
  const {t=.812,h=2.546,angle=0,dark=false,bare=false,roll=false,hood=c}=detail
  const lower=h*.292,pane=h*.779,cell=(b-.077)/n,origin=x-b/2+.037
  const bright=c===linen||c===bone||c===pink||c===straw
  const glassSource=dark?darkTimber:brown
  const gain=dark?1.64:bright?[1.47,1.43,1.31]:[1.18,1.333,1.478]
  if(!bare)shelf(f,x,y,b+.062,t+.028,Math.max(2,Math.floor(b/1.48)+1),roll)
  f.bar(x,y+h/2,t*.475,b,h,t*.95,c)
  f.map(...glassSource,x,y+lower,t-.017,b-.073,pane-lower,{sx:n*2,sy:3,gain})
  f.map(...transom,x,y+pane,t-.014,b-.054,h-pane-.055,{sx:n*2,gain})
  f.map(...(bright?gold:timber),x,y+.047,t-.011,b-.086,lower-.082,{gain:bright?[1.96,1.94,1.89]:c===blue?[.512,1.277,3.465]:dark?[.306,.721,.657]:1.254})
  for(let j=0;j<=n;j++)f.bar(origin+j*cell,y+(h+lower)*.5,t+.003,.063,h-lower,.088,c)
  for(const s of S){
    const u=x+s*b*.5
    f.map(...(bright?cream:beadEnd),u+s*.006,y+lower,t*.475,t-.095,pane-lower,{side:s,gain})
    f.map(...transom,u+s*.009,y+pane,t*.475,t-.095,h-pane-.06,{side:s,gain})
    for(const z of [.044,t*.937])f.bar(u,y+h/2,z,.073,h,.089,c)
    for(const z of [.151,t-.151])f.bar(u+s*.012,y+lower*.501,z,.059,lower-.181,.046,c)
    for(const v of [.118,lower-.122])f.bar(u+s*.009,y+v,t*.494,.074,.042,t-.255,c)
  }
  for(const j of [0,1,n-1,n])f.bar(origin+j*cell,y+lower*.49,t+.016,.064,lower,.074,c)
  for(const [v,w]of [[.022,.113],[.109,.025],[lower-.051,.052],[lower+.031,.081],[pane,.074],[h-.068,.071],[h+.014,.089]]){
    f.bar(x,y+v,t+.018,b+.132,w,.097,c)
    for(const s of S)f.bar(x+s*b/2,y+v,t*.5,.092,w,t+.053,c)
  }
  f.bar(x,y+h+.132,t*.498,b+.231,.074,t+.262,hood,0,.049)
  f.bar(x,y+h+.083,t+.127,b+.234,.043,.029,hood)
  for(let j=0;j<Math.floor(b/.11);j++)f.bar(x-(b+.104)*.5+j*.111,y+h+.142,t+.131,.051,.068,.054,hood)
  glass(f.w,f,x,y+lower+.042,t-.004,b-.104,h-lower-.148)
  if(angle){
    // Hinged light with two stays over the clothes-drying arms.
    const p=pane-lower-.052,w=cell*2-.032,d=p*Math.sin(angle),a=p*Math.cos(angle),u=x+(n%2?.5*cell:0)
    f.bar(u,y+pane-a/2,t+d/2+.068,w,p,.034,0x596c6c,0,-angle)
    for(const s of S){
      f.bar(u+s*w/2,y+pane-a/2,t+d/2+.072,.048,p,.058,c,0,-angle)
      f.bar(u+s*w/2,y+pane-a+.031,t+d/2+.071,.022,.024,d+.019,white)
    }
    f.bar(u,y+pane-a,t+d+.094,w+.041,.048,.077,c)
  }
}
function bowed(f,x,y,b,h,lift=.21){
  narrowWindow(f,x,y,b,h)
  for(let n=0;n<=6;n++){
    const u=x+(n-3)*b/6
    tube(f,[[u,y,.172],[u,y+h*.268,.18+lift],[u,y+h*.663,.182+lift],[u,y+h,.159]],.017,iron,7)
  }
  for(const v of [.233,.642])f.bar(x,y+h*v,.163+lift,b+.048,.032,.043,iron)
  for(const s of S)rim(f,x+s*.24*b,y+h*.487,.212+lift,.168,.018,iron,12)
}
function openBlade(f,x,v,tex,b,h){
  const y=f.grade(x)+v
  f.bar(x,y,.624,.109,h+.066,b+.061,graphite)
  for(const s of S)f.map(...tex,x+s*.063,y-h/2,.624,b,h,{side:s,mirror:s<0,gain:1.89})
  for(const a of [-1,1])f.bar(x,y+a*h*.38,.163,.127,.051,.363,iron)
}
function bedroom(f,x,y,b,c){
  sashWindow(f,x,y+.08,b-.333,2.271,c,false,false)
  balcony(f,x,y,b,c,.494,2)
}
function ringed(f,x,y,b,h,t=.104,m=stone,d=.091){
  const g=new T.RingGeometry(.418,.5,32)
  g.scale(b,h,1)
  f.solid(x,y,d,g,black)
  f.solid(x,y,d-.014,new T.CircleGeometry(.467,30).scale(b,h,1),0x291f19)
  for(let i=-3;i<=3;i++)f.bar(x+.105*i*b,y,d+.018,.02,.914*h*Math.sqrt(1-(i*.218)**2),.032,iron)
  const r=new T.TorusGeometry(.5,t/b,6,32).scale(b,h,b)
  f.solid(x,y,d+.052,r,m)
}
function shortArch(f,o){
  const {centre:x,width:b,depth:t,height:h}=o,r=.881,g=f.grade(x),y=apron(f,o,.163,2,.202),k=g+h-r
  head(f,x,k,b,r,t)
  f.bar(x,(y+g+h)/2,-t+.041,b,g+h-y,.065,black)
  for(const s of S)f.box(x+s*(b+.258)/2,(g+k)/2-.056,.103,.278,k-g+.157,.226,stone)
  arch(f,x,k,.014,b,r,.246,.223,stone)
  arch(f,x,k,.102,b+.456,r+.228,.067,.195,old)
  // Curved sheet hood over the stone surround, including its open
  // underside and the thin tie rod spanning the two exposed ends.
  arch(f,x,k+.173,.176,b+.531,r+.239,.036,.617,0x5c5a53)
  f.bar(x,k+.171,.755,b+.559,.025,.026,iron)
  for(const s of S){
    f.bar(x+s*(b+.573)/2,k+.2,.434,.038,.041,.692,iron)
    for(let i=0;i<5;i++)f.bar(x+s*(b+.262)/2,g+.473+i*.482,.221,.254,.017,.021,0x9e805e)
  }
  f.bar(x,(g+h+y)/2,-t+.123,1.857,h-.376,.058,teal)
  for(const s of S)for(let j=0;j<2;j++)bead(f,x+s*.444,g+.986+1.478*j,-t+.165,.707,1.313,.057,.047,0x35493e)
  f.bar(x,y+.469,-.28,b-.11,.061,.063,iron)
  f.bar(x,y+.915,-.28,b-.11,.057,.057,ink)
  for(let k=-6;k<=6;k++){
    f.bar(x+k*.152,y+.437,-.281,.025,.91,.026,iron)
    if(k%2===0)rim(f,x+k*.152,y+.659,-.286,.13,.014,iron,12)
  }
}
function streetRect(f,x,y,b,h,c,t=.155){
  f.box(x,y+h/2,.088,b+.19,h+.145,.103,c)
  f.map(...brown,x,y,t,b,h,{gain:.649})
  bead(f,x,y+h/2,t+.014,b,h,.054,.059,c)
  f.bar(x,y+h*.736,t+.06,b,.058,.053,c)
}
function grateLight(f,x,y,b,h){
  streetRect(f,x,y,b,h,olive)
  for(let k=0;k<=5;k++)f.bar(x+(k/5-.5)*b,y+h*.5,.239,.025,h,.03,iron)
  for(let i=1;i<=4;i++)f.bar(x,y+i*h/5,.24,b,.024,.041,iron)
}
function emblem(f,x,y){
  f.ball(x,y,.096,.207,.178,.069,stone)
  for(const s of S){
    rim(f,x+s*.195,y-.014,.159,.123,.024,ivory,14)
    f.bar(x+s*.091,y+.087,.127,.077,.224,.091,0xb99b75,s*.613)
  }
  f.ball(x,y+.182,.131,.082,.073,.083,ivory)
}
function wrought(f,x,y,b,w,n,side=iron){
  balcony(f,x,y,b,side,w,n)
  const count=Math.ceil(b/.414)
  for(let i=0;i<count;i++){
    const u=x+(i+.5-count/2)*(b-.121)/count
    for(const k of [-1,1]){
      rim(f,u+k*.042,y+.459+k*.178,w+.011,.127,.014,side,11)
      f.bar(u+k*.065,y+.482,w+.013,.025,.324,.033,side,-.521)
    }
  }
}
export function dominicNorth(w,face,id,edge,top){
  const row=profiles.get(id)
  if(!row||row[0]!==edge)return false
  const {bar,finish}=joinery(w,face),doors=dominicNorthCuts(id,edge)
  const f={...face,w,bar,map:sheet(w,face),doors}
  for(const [i,o]of doors.entries()){
    const [,,,,paint,r=0,type=0]=row[2][i]
    if(type===3)shortArch(f,o)
    else if(type===2)rollerDoor(f,o)
    else door(f,o,paint,r,type===1)
  }
  row[1](f,top)
  finish()
  return true
}

// On the west, the pale first gallery has a tilted sash and the next
// dark blue box sits lower. The narrow lights go all the way down the
// door jambs. The limestone pier facing Republic Street continues round.
function museumSide(f,t){
  const g=f.grade(8.815),L=f.L
  flange(f,.292,.51,t,true)
  cap(f,L*.5,t-.217,L,.442)
  for(const x of [1.803,4.724]){
    const d=g+4.219
    if(x===1.803)oriel(f,x,d,2.13,4,teal,{dark:true})
    else bedroom(f,x,d,1.917,iron)
    blind(f,x,d+3.616,1.199,2.27,olive)
    sashWindow(f,x,t-4,1.347,2.243,teal,x>3,false)
  }
  for(const x of [7.241,10.524,11.785,14.783]){
    const y=f.grade(x)
    if(x===7.241)grateLight(f,x,y+.94,.809,2.28)
    else narrowWindow(f,x,y+1.211,.563,2.135,tobacco)
    if(x===10.524||x===14.783)narrowWindow(f,x,y+.131,.573,.557,olive)
  }
  for(const x of [8.815,13.152])narrowWindow(f,x,f.grade(x)+2.777,.983,.784,tobacco)
  oriel(f,8.815,g+3.914,2.394,4,pink,{angle:.489})
  oriel(f,13.152,f.grade(13.152)+3.913,2.354,4,blue,{dark:true,hood:0x293249})
  for(const x of [7.241,10.223,13.444,16.064]){
    narrowWindow(f,x,g+7.101,.895,1.528,smoke)
    blind(f,x,t-4.474,1.263,2.639,sky,x===13.444)
    cap(f,x,t-1.63,1.669,.241)
  }
  panel(f,11.348,1.285,g+3.66,3.188,stonework,1.62)
  openBlade(f,5.941,3.543,abbey,.875,.668)
  cables(f,.441,L-.119,3.642)
  service(f,6.305,t-1.25)
}
function redSide(f,t){
  const g=f.grade(2.73)
  cap(f,3.335,t-.373,6.67,.563)
  for(const x of [.266,5.38,8.12])flange(f,x,.352,t-.154,true)
  // VAL 259 and 1233 show an oval grille and a small angular light
  // above a red door. The yellow balcony has a red corrugated cap.
  ringed(f,1.58,g+3.416,1.147,1.263,.089,ivory)
  for(let j=-3;j<=3;j++){
    const l=.462*Math.sqrt(1-(j/4)**2),u=1.58+.092*j
    tube(f,[[u-.117*l,g+3.416-l,.182],[u,g+3.416,.369],[u+.117*l,g+3.416+l,.183]],.014,iron,7)
  }
  // Two slit-like archlets to either side of the deep square recess.
  grateLight(f,4.01,g+3.322,.654,.639)
  for(const x of [3.167,4.843]){
    f.bar(x,g+3.623,.052,.281,.951,.055,0x574135)
    arch(f,x,g+4.096,.017,.28,.189,.081,.161,ivory)
    fan(f,x,g+4.096,.081,.28,.191,0x5d4939)
    for(const s of S)f.box(x+s*.169,g+3.577,.071,.071,1.075,.164,ivory)
    f.box(x,g+3.091,.109,.411,.115,.237,stone)
  }
  f.bar(2.791,g+1.867,.092,.459,.459,.134,bone,pi/4)
  f.bar(2.791,g+1.867,.177,.318,.318,.058,iron,pi/4)
  f.bar(2.791,g+1.867,.218,.207,.207,.046,0x766450,pi/4)
  f.bar(2.791,g+1.867,.243,.063,.343,.026,iron)
  oriel(f,4.01,g+4.774,2.145,3,straw,{h:2.602,hood:0x9e3f32,roll:true})
  fan(f,4.01,g+7.791,.054,1.782,.769,0x907c60)
  arch(f,4.01,g+7.791,.016,1.782,.769,.134,.131,stone)
  for(let j=-4;j<=4;j++)f.bar(4.01+j*.198,g+7.674,.217,.037,.469,.049,0xd7c99e)
  f.bar(4.01,g+7.905,.224,1.811,.063,.075,0xdecfa8)
  blind(f,1.58,g+4.916,1.267,2.538,olive)
  oriel(f,1.58,g+8.159,2.157,3,bone,{angle:.172,h:2.813})
  oriel(f,4.18,g+8.778,2.106,3,0xb8aa8d,{h:2.662})
  for(const x of [1.58,4.01,6.884]){
    sashWindow(f,x,t-3.972,1.203,2.418,olive,false,false)
    cap(f,x,t-1.214,1.625,.242)
  }
  sashWindow(f,6.884,g+4.308,1.483,2.633,olive,true)
  wrought(f,6.884,g+4.203,2.128,.714,2)
  blind(f,6.884,g+8.423,1.286,2.294,olive)
  for(const x of [9.108,12.573]){
    const y=f.grade(x)
    narrowWindow(f,x,y+1.024,.706,1.474,olive)
    blind(f,x,y+4.218,.711,2.049,smoke)
    blind(f,x,t-4.985,1.008,2.967,teal)
  }
  grateLight(f,10.868,f.grade(10.868)+3.133,1.058,.605)
  oriel(f,10.868,g+3.982,2.299,4,0x203e31,{dark:true})
  sashWindow(f,10.868,g+7.621,1.253,2.414,fir,true)
  cap(f,10.78,t-.344,5.11,.379)
  service(f,8.629,t-1.09,true)
  openBlade(f,5.071,3.985,plate,1.027,.727)
  // The projecting boards are sampled from the approach photo, so the
  // faded lettering survives without a claim about present trading.
  cables(f,.059,f.L-.085,3.873)
  for(let j=0;j<4;j++){
    const x=9.411+j*.103
    tube(f,[[x,g+.265,.134],[x+.116,g+1.547,.195],[x-.281,g+3.162,.227],[x+.261,g+4.689,.354]],.022,0x4c442d,9)
    for(let k=0;k<22;k++){
      const u=x+.324*Math.sin(k*2.16+j*.462),h=g+.761+k*.173
      const z=.14+(k<10?.068:.16)*(1+Math.cos(j*2.13+k*.931))
      f.bar(u,h,z,.159,.082,.103,[0x41582a,0x69723a,0x606b2e,0x303e24][(j+k)%4],k*1.573,k*.348)
    }
  }
}
function porticoSide(f,t){
  const g=f.grade(1.835),a=f.L
  cap(f,6.025,t-.131,12.05,.352)
  oriel(f,1.835,g+6.352,2.643,4,teal,{dark:true})
  narrowWindow(f,1.835,g+3.887,.879,1.774,fir)
  for(let j=-2;j<=2;j++)f.bar(1.835+j*.171,g+4.056,.338,.03,.36,.036,iron)
  f.bar(1.835,g+4.226,.338,.896,.034,.035,iron)
  for(const s of S)f.ball(1.835+s*.573,g+3.464,.182,.058,.138,.071,ivory)
  for(let i=0;i<=10;i++)f.bar(1.835+(i-5)*.128,g+.509,.214,.022,.994,.036,linen)
  for(const v of [.37,.948])f.bar(1.835,g+v,.224,1.449,.039,.057,linen)
  for(const s of S)rim(f,1.835+s*.337,g+.67,.222,.239,.014,linen,16)
  f.w.block(...f.at(1.835,.114),1.544,.26,f.yaw)
  oriel(f,4.941,g+3.924,2.137,3,0xb2a18b)
  oriel(f,7.295,g+6.886,2.069,3,0x9a9176)
  blind(f,7.295,g+3.212,1.047,2.058,teal)
  oriel(f,10.063,g+4.055,2.421,4,fir,{dark:true})
  for(const x of [4.941,10.063])blind(f,x,g+7.591,1.336,1.996,olive)
  for(const x of [1.835,4.941,7.295,10.063])blind(f,x,t-3.252,1.114,1.751,smoke)
  service(f,6.189,t-1.428)
  const u=16.808,y=f.grade(u),v=y+6.708
  // VAL 261–262. An oval transom sits in a broken cornice. Each
  // enclosed balcony has different joinery and consoles, and the later
  // metal shutter stops short of the curved moulding over the entry.
  flange(f,11.466,.381,t)
  cap(f,(a+11.538)/2,t-.258,a-11.538,.268)
  for(const s of S){
    f.box(u+s*1.658,y+1.58,.114,.31,3.721,.281,stone)
    cap(f,u+s*1.633,y+3.555,.558,.448)
    f.box(u+s*1.655,y+3.92,.104,.228,1.003,.209,ivory)
  }
  f.box(u,y+3.503,.128,3.764,.271,.422,stone)
  cap(f,u,y+3.675,3.888,.506)
  ringed(f,u,y+4.673,2.345,1.662,.137,ivory,.112)
  for(const s of S)f.box(u+s*1.501,y+5.16,.139,.582,.213,.416,stone)
  arch(f,u,y+5.058,.054,2.731,.977,.226,.322,stone)
  arch(f,u,y+5.117,.192,2.838,1.057,.063,.264,ivory)
  const H=2.412
  blind(f,u,v+.25,1.474,H,olive,true)
  frame(f,u,v+.164,1.619,H+.14,.143,stone,.207)
  fan(f,u,v+H+.324,.143,1.633,.71,old)
  arch(f,u,v+H+.324,.102,1.584,.681,.133,.172,ivory)
  for(const [x,c]of [[13.034,0x293a30],[20.693,0xae9d83]]){
    if(x<16)bowed(f,x,y+3.138,1.277,2.472,.128)
    else{
      narrowWindow(f,x,y+3.254,1.137,2.303,0x5f3b2a)
      for(let j=-4;j<=4;j++)f.bar(x+j*.135,y+3.666,.189,.042,.86,.06,tobacco)
    }
    oriel(f,x,v-.182,x<16?2.623:2.403,4,c,{roll:true,h:2.823,dark:x<16})
    for(let j=-1;j<=1;j++){
      const p=x+j*.895
      rim(f,p,v-.594,.759,.176,.037,ivory,15)
      f.ball(p,v-.592,.766,.09,.092,.092,stone)
    }
  }
  blind(f,22.727,y+2.189,.869,1.329,teal)
  shelf(f,22.513,y+8.715,2.017,.786,2)
  for(const x of [13.034,u,20.693,22.578])narrowWindow(f,x,t-3.372,1.034,2.038,olive)
  flange(f,a-.367,.657,t,true)
  cables(f,.059,11.422,3.272)
  cables(f,11.442,a-.073,5.809)
}

// The floor above the old bars has a restrained timber box, two later
// additions at different heights and a sequence of narrow pale iron rails.
function lowerWest(f,t){
  const base=f.grade(5.314),L=f.L
  flange(f,.361,.684,t,true)
  cap(f,6.682,t-.163,13.362,.444)
  narrowWindow(f,1.624,base+4.412,1.097,2.323,tobacco)
  oriel(f,4.371,base+4.191,2.253,3,0x785a48,{h:2.822})
  oriel(f,8.598,base+3.737,2.623,4,0xaa9479)
  oriel(f,10.166,base+7.489,3.211,5,bone,{h:2.63})
  blind(f,11.515,base+4.124,1.075,1.804,smoke)
  narrowWindow(f,4.371,base+3.553,1.193,.441,fir)
  grateLight(f,6.293,base+1.643,.743,1.571)
  for(const x of [1.624,4.371,6.293]){
    narrowWindow(f,x,t-3.588,1.129,2.497,smoke)
    cap(f,x,t-.813,1.504,.265)
  }
  panel(f,7.136,1.124,base+.041,3.702,aged,1.368)
  for(const x of [12.991,21.436,31.11,L-.336])flange(f,x,.463,t-.083,true)
  for(const [a,b]of [[13.081,21.172],[21.331,31.111],[31.121,L]])cap(f,(a+b)/2,t-.35,b-a,.405)
  for(const [i,x]of [14.656,18.51,22.572,26.812,29.373,32.457,35.566,39.17].entries()){
    const y=f.grade(x),v=y+[4.001,4.451,4.181,4.443,4.036,3.884,4.382,4.37][i]
    if(i===1||i===3||i===5||i===6)bedroom(f,x,v,i===3?1.494:1.725,i===5?iron:white)
    else oriel(f,x,v,2.193+(i===2?.469:0),4,[smoke,bone,teal,pink,linen,bone,white,fir][i],{dark:i===2||i===7})
    if(i===0||i===3||i===6)oriel(f,x,v+3.673,2.573,4,i===0?0xa08a70:bone)
    else if(i===1||i===4)bedroom(f,x,v+3.424,1.821,black)
    else blind(f,x,v+3.654,1.099,2.221,olive)
    const bottom=Math.max(v+6.952,t-4.065),h=t-bottom-.944
    if(h>.823)sashWindow(f,x,bottom,1.119,h,olive,i%2===0,false)
  }
  for(const x of [16.65,20.464,24.952,27.99,30.86,34.063,37.241]){
    const g=f.grade(x)
    if(x===30.86)continue
    if(x===24.952||x===37.241)bowed(f,x,g+1.042,.951,1.395,.177)
    else grateLight(f,x,g+1.372,.757,1.181)
  }
  for(const x of [5.697,13.413,21.117,31.563,40.962])service(f,x,t-1.569,x===21.117)
  cables(f,.521,L-.241,3.509,.283)
  cables(f,.857,L-.324,7.225,.257)
}
// On the lower east façade the first shutter is the return visible in
// Buildings in Valletta 06. At the first party wall the shuttered rooms
// give way to the tiered galleries recorded in VAL 500–501.
function lowerEast(f,t){
  const L=f.L,g=f.grade(1.489)
  panel(f,3.328,6.582,g+3.391,6.117,aged,1.293)
  for(const x of [1.489,4.422]){
    blind(f,x,g+5.29,1.161,2.569,0x554e42)
    frame(f,x,g+5.287,1.221,2.637,.095,old,.168)
    cap(f,x,g+8.281,1.94,.345)
    f.map(...hood,x,g+8.073,.364,1.778,.234,{gain:2.019})
  }
  f.bar(1.413,g+4.162,.203,.578,.592,.41,0x978575)
  f.bar(1.413,g+4.162,.426,.483,.499,.044,0xab9f8d)
  service(f,3.472,g+5.956,true)
  f.box(.397,g+1.9,.038,.781,4.342,.118,stone)
  grate(f,4.103,g+.622,.512,.423)
  tube(f,[[.083,g+7.922,.181],[.526,g+4.75,.164],[1.035,g+4.701,.125],[1.065,g+4.398,.127]],.024,iron,11)
  wire(f,.521,6.749,g+4.699,2)
  for(const x of [2.014,5.132])narrowWindow(f,x,t-4.136,1.104,2.296,olive)
  cap(f,3.375,t-.782,6.721,.377)
  const a=6.875,b=15.681,c=24.592,d=35.869
  for(const x of [a,b,c,d])flange(f,x,.292,t-.119,true)
  for(const [l,r,h]of [[a,b,.305],[b,c,.604],[c,d,.184],[d,L,.517]])cap(f,(l+r)/2,t-h,r-l,.364)
  // The three-storey, originally unpainted gallery group at 107.
  const deck=f.grade(11.397)+3.883
  oriel(f,11.397,deck,2.489,4,0x4f4136,{dark:true})
  oriel(f,11.397,deck+3.089,4.355,6,0xb7ae9b,{h:2.812,angle:.328})
  oriel(f,11.397,deck+6.459,4.457,7,0xc29a6d,{h:2.804,hood:0x945535})
  for(const x of [8.295,14.511]){
    narrowWindow(f,x,deck+.444,.981,1.977,teal)
    blind(f,x,deck+3.616,1.041,1.842,smoke)
    narrowWindow(f,x,deck+7.01,1.093,1.729,linen)
    cap(f,x,deck-.081,1.538,.295)
  }
  grateLight(f,14.511,f.grade(14.511)+3.002,1.099,.581)
  service(f,15.253,t-1.93,true)
  tube(f,[[12.87,deck-.059,.283],[13.528,deck-.057,.176],[13.534,deck-1.185,.183],[15.211,deck-1.259,.179]],.052,0x684a34,9)
  // Triangular hood and sculpted mask at 109. Its iron balcony projects
  // beyond a short row of ochre gallery windows above the lower box.
  const u=17.366,y=f.grade(u)+3.48
  for(const s of S){
    f.box(u+s*.787,y-1.786,.117,.224,3.596,.218,old)
    f.box(u+s*.541,y+.506,.226,1.238,.169,.441,stone,-.397*s)
    f.box(u+s*.533,y+.597,.27,1.269,.062,.511,ivory,-.397*s)
  }
  emblem(f,u,y+.244)
  cap(f,u,y+.215,2.037,.351)
  blind(f,u,y+1.175,1.182,1.941,smoke)
  arch(f,u,y+3.188,.031,1.222,.393,.153,.152,stone)
  const e=f.grade(20.53)+4.058
  oriel(f,20.53,e,2.73,4,0xd0b082,{h:2.927})
  oriel(f,19.203,e+3.656,4.347,6,0x584c3d,{t:.658,h:2.411,bare:true})
  wrought(f,19.806,e+3.602,6.909,.91,5,0x834f34)
  for(const x of [17.554,20.497,23.399]){
    if(x===23.399)sashWindow(f,x,e+3.7,1.412,2.399,teal,true,false)
    blind(f,x,t-3.761,1.263,2.031,olive)
    cap(f,x,t-1.492,1.683,.239)
  }
  // Grey doors and round transoms go together. The second opening has
  // the proud cage grille picked out by both VAL 498 and VAL 497.
  const s=f.grade(27.321)+3.841
  oriel(f,27.681,s,3.462,5,graphite,{h:2.671,dark:true})
  oriel(f,27.681,s+2.773,3.66,5,straw,{h:2.811,bare:true})
  for(const x of [31.831,34.51]){
    const v=f.grade(x)+2.721
    f.bar(x,v+.779,.019,2.246,1.769,.081,graphite)
    for(const j of S)f.bar(x+j*.881,v-1.334,.075,.388,2.838,.153,graphite)
    ringed(f,x,v+.905,1.181,1.226,.124,0x5c6160,.13)
    if(x===31.831){
      for(let i=-3;i<=3;i++){
        const l=.551*Math.sqrt(1-(i/3.49)**2),p=x+i*.152
        tube(f,[[p,v+.905-l,.195],[p,v+.847,.371],[p,v+.905+l,.195]],.018,iron,8)
      }
      f.bar(x,v+.847,.373,1.067,.041,.041,iron)
    }
    cap(f,x,v+1.909,2.261,.41)
    blind(f,x,s+1.483,1.156,2.478,smoke)
  }
  narrowWindow(f,26.24,s+6.187,1.229,2.024,olive)
  narrowWindow(f,29.624,s+6.187,1.229,2.024,olive)
  for(const x of [31.833,34.514])narrowWindow(f,x,s+6.08,1.181,2.096,sky)
  balcony(f,30.441,s+6.029,10.045,iron,.654,6)
  // A blue gallery over a smaller weathered wooden enclosure. Finish
  // before the return to Strait Street so its balconies remain separate.
  const z=f.grade(39.337)+4.147
  oriel(f,39.337,z,2.222,3,0xa78157,{h:2.247})
  oriel(f,39.337,z+2.884,2.964,4,0x1f4e97,{dark:true})
  narrowWindow(f,36.862,z-.417,.804,1.612,teal)
  flange(f,L-.356,.622,t-.322,true)
  cables(f,6.78,L-.152,3.657)
  service(f,24.987,t-1.45)
  for(let j=0;j<=13;j++)f.box(36.21+j*.385,t-1.021,.112,.151,.217,.31,old)
}
const sacred=patch('lamp',960,888)([151,401,818,394,832,817,154,817])
const grotto=patch('grotto',960,1278)([162,164,785,163,777,1079,161,1075])
const greenPane=patch('lamp',960,888)([415,236,485,177,551,348,509,372])
function icons(f){
  // Both originals have the same recorded coordinates. Use the flanking
  // jambs here, keeping each image off the door and off the neighbouring
  // house. The raised faces follow a shallow elliptic relief.
  const u=36.491,v=f.grade(u)+1.733
  f.box(u,v+.278,.071,.52,.59,.111,ivory)
  f.map(...grotto,u,v,.134,.405,.566,{
    sx:16,sy:20,outer:s=>.844+.156*Math.sqrt(4*s*(1-s)),
    relief:(s,t)=>.013*Math.sin(s*pi)*Math.sin(t*pi)+.026*Math.exp(-((s-.504)**2*43+(t-.549)**2*48))
  })
  for(const s of S)f.box(u+s*.233,v+.223,.139,.063,.49,.085,ivory)
  arch(f,u,v+.472,.092,.405,.095,.061,.087,ivory)
  f.box(u,v-.018,.151,.56,.051,.15,stone)
  const x=33.875,y=f.grade(x)+2.097
  f.box(x,y+.153,.089,.646,.338,.119,stone)
  f.map(...sacred,x,y,.161,.587,.372,{
    sx:24,sy:15,outer:s=>.655+.345*Math.sqrt(4*s*(1-s)),
    relief:(s,t)=>.027*(Math.exp(-((s-.287)**2*51+(t-.659)**2*35))+Math.exp(-((s-.696)**2*48+(t-.684)**2*35)))+.012*Math.sin(s*pi)*Math.sin(t*pi)
  })
  f.box(x,y-.032,.134,.658,.061,.248,stone)
  // Small weathered lamp, rehung on the wall's short bent hook.
  tube(f,[[x-.116,y+.631,.102],[x-.11,y+.656,.246],[x-.088,y+.622,.356],[x-.052,y+.578,.342]],.013,iron,10)
  const h=y+.466,t=.311
  f.bar(x-.027,h,t,.134,.168,.132,0x244533,.272)
  f.map(...greenPane,x-.027,h-.082,t+.073,.132,.171,{gain:1.912})
  for(const s of S){
    f.bar(x-.028+s*.087,h,t+.024,.018,.229,.143,0x6e4734,.287+s*.155)
    for(let j=-1;j<=1;j++){
      const u=x+j*.079-(s>0?.06:0)
      rim(f,u,h+s*.147,.351,.03,.007,0x605244,9)
    }
  }
  f.bar(x-.061,h+.102,t,.242,.033,.204,0x523626,.286)
  f.bar(x-.001,h-.094,t,.157,.023,.139,0x503726,.286)
}
function linenRail(f,x,y){
  const cable=0x675647
  for(const v of [-1.24,1.24])f.bar(x+v,y,1.071,.035,.03,.643,cable)
  tube(f,[[x-1.238,y,1.363],[x,y-.028,1.373],[x+1.238,y,1.363]],.009,cable,6)
  // A still line of folded garments like the one below the tilted sash.
  for(const [i,[u,b,h,c]]of [[-.893,.491,.63,0x4d75a5],[-.377,.422,.672,0x35486d],[.071,.335,.449,linen],[.444,.376,.67,0x34343a],[.849,.283,.535,0x232630]].entries()){
    const g=new T.PlaneGeometry(b,h,7,7),p=g.attributes.position
    for(let j=0;j<p.count;j++){
      const a=p.getX(j)/b+.5,v=.5-p.getY(j)/h
      p.setXYZ(j,p.getX(j)+.131*v*v,h*(.5-v)-.037*Math.cos(a*7.82+i)*v,
        .031*Math.sin(17.34*a+i*2.81+v*1.29)+.092*v*v)
    }
    g.computeVertexNormals()
    f.solid(x+u,y-h/2-.012,1.371,g,c)
    for(const s of S)f.bar(x+u+s*b*.365,y-.025,1.392,.022,.067,.034,sand,.088*s)
  }
}
function air(f,x,y){
  f.bar(x,y,.284,.737,.589,.424,0xcec2a9)
  f.bar(x,y,.506,.652,.497,.032,0x5a584b)
  for(let j=-8;j<=8;j++)f.bar(x,y+.028*j,.532,.644,.015,.028,0xc4b99f)
  for(const s of S)f.bar(x+s*.282,y-.341,.245,.072,.066,.558,iron)
  tube(f,[[x+.358,y,.229],[x+.503,y-.082,.214],[x+.637,y-.249,.153],[x+.856,y-.258,.041]],.038,linen)
}
function upperEast(f,t){
  const L=f.L,g=f.grade(13.71)
  // The large housing block at the top of Strait Street has long bands
  // of shadow under the sills. White shutters and a hooded passage give
  // way to the projecting galleries of the smaller houses.
  const end=18.224
  cap(f,end/2,t-.65,end,.514)
  for(let j=0;j<40;j++)f.bar(.312+j*.449,t-1.044,.169,.126,.129,.263,0xb39265)
  for(const x of [.437,17.829])flange(f,x,.559,t-.401,true)
  for(const [i,x]of [1.929,5.16,8.657,12.068,15.882].entries()){
    blind(f,x,g+4.552,1.101,2.018,linen)
    blind(f,x,g+8.888,1.156,2.332,linen,i===3)
    narrowWindow(f,x,t-4.939,1.176,2.319,smoke)
    if(i!==4)cap(f,x,g+6.871,1.44,.246)
  }
  for(const x of [3.509,10.399,13.925])grateLight(f,x,f.grade(x)+1.154,.534,1.421)
  // The old turquoise entrance on the corner appears closed in VAL 497.
  // There is insufficient evidence for a present business there.
  f.bar(1.929,f.grade(1.929)+3.088,.033,1.816,.667,.102,0x386960)
  f.bar(1.929,f.grade(1.929)+3.088,.099,1.657,.526,.05,0x69786e)
  for(const x of [1.419,1.895,2.417])f.bar(x,f.grade(x)+3.088,.137,.024,.541,.036,teal)
  // Three attached salmon and cream fronts. VAL 492 shows a pronounced
  // bay on three brackets, drying poles, an outside cooler and iron cages.
  const y=f.grade(22.19)+4.173
  for(const x of [20.185,23.193]){
    oriel(f,x,y,x===23.193?2.411:2.189,4,x===23.193?bone:straw)
    for(const s of S)f.bar(x+s*.894,y+1.218,1.116,.038,.04,.729,0xb9af98)
    blind(f,x,y+4.032,1.117,2.435,linen)
    narrowWindow(f,x,t-3.955,1.084,2.362,teal)
  }
  bowed(f,25.499,f.grade(25.499)+1.643,1.176,1.771,.279)
  oriel(f,26.419,y+4.116,3.278,5,0xb3937b,{h:2.847})
  for(const x of [25.702,27.711])narrowWindow(f,x,t-3.724,.934,2.061,teal)
  const d=f.grade(30.672)+3.274
  oriel(f,30.672,d,2.586,4,0x153c32,{angle:.751,dark:true,h:2.791})
  oriel(f,30.672,d+2.944,2.615,4,pink,{bare:true,h:2.791})
  f.bar(30.672,d+2.911,.497,2.774,.089,.946,0x86432f)
  linenRail(f,30.672,d+1.094)
  blind(f,30.672,d+10.428,1.043,2.271,linen,true)
  narrowWindow(f,30.672,d+6.315,1.303,2.528,fir)
  bowed(f,32.744,f.grade(32.744)+1.049,.946,1.723,.232)
  air(f,32.43,d+.006)
  for(const x of [28.914,32.479,34.892])narrowWindow(f,x,d+.641,.689,1.356,teal)
  // The paired devotions were photographed 19 seconds apart near the
  // seam of the rendered and unrestored house fronts.
  const g0=f.grade(34.892)
  for(const s of S)f.bar(34.892+s*.848,g0+1.397,.085,.421,3.051,.159,0xa4a197)
  f.bar(34.892,g0+2.919,.066,2.141,.431,.135,0xa4a197)
  icons(f)
  oriel(f,34.892,g0+6.095,2.412,4,linen,{roll:true,h:2.621})
  narrowWindow(f,34.892,g0+10.22,1.073,2.281,fir)
  blind(f,34.892,t-3.871,1.043,2.018,smoke)
  cap(f,27.211,t-.334,18.224,.484)
  for(const x of [18.484,28.97,36.718])service(f,x,t-1.058,x===36.718)
  cables(f,.538,36.266,3.488,.194)
  // Blue shuttered house and a short green display window near Republic
  // Street. Its adjacent railings line up with those on the return.
  const p=f.grade(41.514)
  const a=36.898,b=45.54
  cap(f,(a+b)/2,t-.18,b-a,.433)
  flange(f,a,.316,t-.33)
  flange(f,b,.446,t-.33,true)
  for(const x of [38.43,41.514,44.096]){
    blind(f,x,p+4.213,1.257,2.307,sky,true)
    if(x===41.514)oriel(f,x,p+7.821,2.306,4,sky)
    else blind(f,x,p+7.832,1.172,2.189,sky,true)
    blind(f,x,t-3.533,1.083,1.563,sky,x!==41.514)
  }
  arch(f,41.514,p+2.643,.11,1.696,.799,.124,.206,ivory)
  emblem(f,41.514,p+3.625)
  for(const s of S)f.box(41.514+s*.884,p+1.194,.103,.173,2.821,.191,ivory)
  const xx=44.18,yy=f.grade(xx)+.874
  f.bar(xx,yy+.654,.046,1.151,1.39,.079,black)
  for(const s of S){
    f.bar(xx+s*.865,yy+.655,.192,.563,1.382,.068,0x16523b)
    bead(f,xx+s*.865,yy+.648,.235,.498,1.301,.051,.042,fir)
  }
  for(const s of [.031,.483,.916]){
    f.bar(xx,yy+s,.143,1.175,.049,.208,0x604327)
    for(let j=0;j<5;j++){
      const x=xx+(j-1.914)*.203
      const c=[0xba8656,0x648073,0x9c5651,0xac956c,bone][j]
      f.bar(x,yy+s+.124,.131,.116,.166,.079,c)
      f.bar(x,yy+s+.178,.193,.11,.055,.02,0xd7c4a8)
    }
  }
  glass(f.w,f,xx,yy,.234,1.157,1.384)
  f.box(xx,yy-.061,.183,1.426,.119,.392,stone)
  oriel(f,46.931,p+3.914,2.124,3,0xbfa07b)
  oriel(f,46.931,p+7.112,2.153,4,smoke)
  oriel(f,46.931,p+10.289,2.184,4,bone)
  blind(f,46.931,t-3.312,1.219,1.771,smoke)
  const h=t-11.682
  for(const x of [49.627,53.032]){
    for(const [j,v]of [h,t-7.826,t-4.14].entries()){
      sashWindow(f,x,v+.085,1.601,2.639,olive,false,false)
      if(j===0&&x===49.627)oriel(f,x,v,2.413,4,smoke)
      else wrought(f,x,v,2.447,.883,3,j===2?0x604238:iron)
    }
  }
  flange(f,L-.311,.598,t,true)
  cap(f,(45.542+L)/2,t-.165,L-45.542,.367)
  grateLight(f,48.747,p+1.458,.829,1.075)
  cables(f,36.865,L-.212,3.508)
  service(f,48.191,t-1.795,true)
}
