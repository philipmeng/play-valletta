import * as T from 'three'
import {ursulaFrame,gallery,sash,metal,ledge,courses,pots} from './ursulaCentral.js'
import {annaDoor,annaGrate,annaPipe,annaRail,annaWire} from './annaStreet.js'
import {arc,pediment} from './merchantsStone.js'
import {consoleStone} from './christopher.js'
import {surface,glass} from './storefront.js'

// Edge 2 on both footprints runs downhill from the convent to the west.
// The cross street and the sharp fall from the upper tenement to the little
// two-storey corner are the most reliable anchors in the oblique photographs.
const east=261427492,west=1224770017,S=[-1,1],pi=Math.PI
const stone='stone',pale='light',aged='dark',iron=0x222626,bronze=0x675146,white=0xf0e9d7
const coal=0x23272b,green=0x204d41,pine=0x1e302c,ochre=0xb19561,ivory=0xe0ce99,ash=0x8f907c
const conventEnd=[
  [1.866,1.359,.479,3.163,0x514f44,.567],[5.686,1.555,.768,3.157,green],
  [9.412,1.41,.637,3.385,pine],[12.984,1.469,.758,3.59,0x344332],
  [16.517,1.46,.802,3.534,coal],[19.493,1.539,.695,3.488,coal],
  [29.297,2.128,1.411,3.909,0x282628,1.011]
]
const westEnd=[
  [2.041,1.17,.519,3.079,0x232725,.571],[5.709,1.459,.697,3.335,pine,.73],
  [9.431,1.388,.598,3.263,coal,.693],[12.517,1.14,.425,2.747,0x8b8977,.414],
  [15.841,1.832,.481,3.258,0x777466,.627],[19.553,1.388,.632,3.274,green,.635],
  [23.246,1.903,.459,2.875,0x827e6e],[26.788,1.343,.68,3.098,pine,.616],
  [30.273,1.829,.543,2.846,0x504735,.743],[33.644,1.364,.581,3.026,green,.62],
  [37.594,1.285,.558,2.895,coal,.298],[40.72,1.215,.487,2.792,0x444744],
  [43.282,1.273,.713,3.059,coal,.521]
]
const rowAt=(id,e)=>e!==2?null:id===east?conventEnd:id===west?westEnd:null
export function ursulaSouthCuts(id,edge){
  return rowAt(id,edge)?.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
function roofBands(row,bays){
  const parts=row===conventEnd?[[0,2,14.53],[2,6,16.984],[6,9,8.651]]:
    [[0,3,16.283],[3,5,13.325],[5,6,14.956],[6,8,10.879],[8,11,12.146]]
  return parts.map(([a,b,h])=>[a*bays[0].width,b*bays[0].width,
    h+bays.slice(a,b).reduce((sum,q)=>sum+q.ground,0)/(b-a)])
}
export function ursulaSouthRoofs(id,edge,bays){
  const row=rowAt(id,edge)
  if(!row)return
  for(const [l,r,y]of roofBands(row,bays))for(const b of bays)if(b.centre>=l&&b.centre<r){
    b.roof=y;b.seed=1
  }
}
export function ursulaSouth(w,face,id,edge,bays,piece){
  const row=rowAt(id,edge)
  if(!row)return false
  ursulaSouthRoofs(id,edge,bays)
  const f=ursulaFrame(w,face,row,bays,piece,roofBands(row,bays))
  row.forEach(([, , , ,c,r],i)=>annaDoor(f,f.cuts[i],c,r))
  if(row===conventEnd){tallHouse(f);lowCorner(f)}
  else{shutters(f);roundEnds(f)}
  return true
}

function fan(f,i,c){
  const {centre:x,width:b,depth:d,height:h}=f.cuts[i]
  const r=(f.cuts.length===7?conventEnd:westEnd)[i][5],y=f.grade(x)+h-r
  for(const scale of [.384,.746,.991])arc(f,x,y,-d+.163,b*scale-.059,r*scale-.022,.019,.018,c,15)
  for(let j=0;j<12;j++){
    const a=(j+.5)*pi/12
    f.solid(x+Math.cos(a)*b*.413,y+Math.sin(a)*r*.849,-d+.185,
      new T.TorusGeometry(.059,.009,3,9),c)
  }
  f.bar(x,y+.014,-d+.186,b,.054,.057,c)
}
function frame(f,i,c){
  const {centre:x,width:b,height:h}=f.cuts[i],y=f.grade(x)
  for(const s of S){
    f.bar(x+s*(b/2+.152),y+h*.5,.102,.263,h,.155,c)
    f.bar(x+s*(b/2+.051),y+h*.5,.18,.052,h,.061,c)
  }
  for(const [a,B,t,z] of [[-.067,.361,.165,.191],[.092,.638,.164,.255],[.229,.772,.091,.341]])
    f.bar(x,y+h+a,z/2,b+B,t,z,c)
}
function slit(f,x,y,b,h,c){
  sash(f,x,y,b,h,c,'l')
  for(const v of [.322,.688])f.bar(x,y+h*v,.226,b,.081,.059,c)
  ledge(f,x,y+h+.192,b+.434,.296)
}

// Continuous cornices and aprons follow a polygonal plan. Glass and
// joinery meet each mitre, including the curved end lights of VAL 1276.
function curved(f,x,y,points,h,c){
  const run=(dy,H,m,k=0)=>{
    const p=new T.Shape()
    p.moveTo(points[0][0],0)
    for(const [u,z]of points)p.lineTo(u,-z-k)
    p.lineTo(points.at(-1)[0],0);p.closePath()
    f.solid(x,y+dy,0,new T.ExtrudeGeometry(p,{depth:H,bevelEnabled:false}).rotateX(-pi/2),m)
  }
  run(-.211,.212,stone,.053);run(-.076,.09,pale,.103)
  run(.002,.731,c);run(.719,h-.741,0x333330,-.044)
  for(const [a,t,d]of [[.017,.062,.039],[.704,.079,.089],[.772,.061,.046],
    [h-.074,.096,.073],[h+.021,.081,.141]])run(a,t,c,d)
  const pane=['uh-street',613,925,[272,325,282,327,282,347,272,345]]
  for(const [i,[u,z]] of points.entries()){
    f.bar(x+u,y+h*.5,z+.023,.072,h,.103,c)
    if(!i)continue
    const [v,d]=points[i-1],tx=u-v,tz=z-d,b=Math.hypot(tx,tz),yaw=-Math.atan2(tz,tx)
    const m=(u+v)*.5,n=(z+d)*.5
    const panel={solid:(a,Y,k,g,M)=>f.solid(x+m-k*tz/b+a*tx/b,Y,n+k*tx/b+a*tz/b,g.rotateY(yaw),M)}
    const rail=(dy,w,t,D)=>panel.solid(0,y+dy,D,new T.BoxGeometry(w,t,.047),c)
    rail(.152,b-.047,.051,.026);rail(.571,b-.047,.051,.026)
    rail(h-.507,b,.059,.039)
    surface(panel,pane,0,y+.79,.004,b-.029,h-.851)
    glass(f.w,panel,0,y+.79,.012,b-.029,h-.851)
  }
  for(const s of S){
    const [u,d]=points[s<0?0:points.length-1]
    f.bar(x+u,y+h*.5,d/2,.058,h,d,c)
    f.bar(x+u+s*.044,y+(h+.792)/2,d*.5,.029,h-.992,d*.799,0x58574f)
    f.bar(x+u+s*.045,y+h-.507,d*.5,.039,.058,d,c)
  }
}

function tallHouse(f){
  const {grade:g,box,bar}=f,mid=g(15.997),y=mid+4.113,Y=mid+8.152,Z=mid+12.174
  for(const [u,c]of [[1.847,0x6c695e],[5.677,0x5c705c]]){
    const a=g(3.964)
    for(const j of [0,1,2]){
      const h=a+3.985+j*3.339
      if(u>4&&j<2)gallery(f,u,h,2.64,c,4,2.424)
      else sash(f,u,h+.066,1.15,2.19,c,j===2?'l':'')
    }
  }
  // Four large first-floor bays. On the right the garage-sized opening
  // beneath the rail is low and barred, and the smaller case is one bay over.
  let l=7.917
  for(const i of [2,3,4,5]){
    const {centre:x,width:b}=f.cuts[i]
    courses(f,l,x-b/2-.086,y-4.996,12,.401,stone);l=x+b/2+.089
    frame(f,i,i>3?0x45474a:0xc8baa1)
  }
  for(const [a,b]of [[l,21.281],[23.004,23.48]])courses(f,a,b,y-4.992,12,.401,stone)
  const floor=g(22.129)
  annaGrate(f,22.129,floor+.184,1.484,1.873)
  arc(f,22.129,floor+2.026,.156,1.554,.212,.153,.163,pale)
  for(let j=-3;j<=3;j++)bar(22.129+j*.187,floor+1.126,.153,.043,1.773,.039,0x584d43)
  for(const t of [y-.105,Y-.135,Z-.128])ledge(f,15.703,t,15.685,.216)
  for(const [j,u]of [9.493,13.073,16.588,21.758].entries()){
    if(j===2)gallery(f,u,y,2.079,0xa2ae97,3,2.728,.734)
    else{
      sash(f,u,y+.026,1.244,2.434,j===3?coal:ash)
      if(j!==1)metal(f,u,y,1.784,iron,.586,j===3)
    }
    if(j===1||j===2){
      gallery(f,u,Y,2.783,pine,4,2.714,.861)
      for(const s of S)consoleStone(f,u+s*1.021,Y-.183,.908)
      if(j===2)box(u-.301,Y+1.946,1.252,.684,.052,.849,0x536361,0,-.334)
    }else sash(f,u,Y+.218,1.199,2.012,coal)
    sash(f,u,Z+.021,1.243,2.495,0x706a5d,j===2?'o':'')
    pediment(f,u,Z+2.944,1.808,.348,true,.187)
    for(const s of S){
      f.ball(u+s*.777,Z+2.216,.237,.111,.179,.141,pale)
      f.ball(u+s*.743,Z+1.822,.215,.064,.164,.074,stone)
    }
    // Small bowed iron guard on the highest floor.
    box(u,Z-.061,.191,1.355,.163,.387,pale)
    f.column(u,Z-.074,.269,.68,.59,.124,stone,16)
    for(let i=0;i<=14;i++){
      const a=i*pi/14
      bar(u+.677*Math.cos(a),Z+.485,.269+.651*Math.sin(a),.025,.947,.027,iron)
    }
    for(const d of [.087,.982])annaWire(f,Array.from({length:15},(_,i)=>[
      u+.677*Math.cos(i*pi/14),Z+d,.269+.651*Math.sin(i*pi/14)]),.024,iron,15)
  }
  pots(f,21.958,y+.955,.664,.75)
  annaWire(f,[[18.736,y+.789,.173],[18.73,Y-.541,.632],[18.713,Y+.838,1.196]],.029,0x633b33,8)
  f.ball(18.715,Y+.921,1.206,.136,.149,.136,white,9)
  for(const u of [7.764,23.369])annaPipe(f,u,g(u),f.top(u)-g(u)-.362)
}

function lowCorner(f){
  const {box,grade:g}=f,x=29.297,y=g(x),top=f.top(x),h=y+4.791
  const [l,r]=f.bands.at(-1)
  ledge(f,(l+r)/2,h-.25,r-l,.358)
  ledge(f,(l+r)/2,top-.317,r-l,.343)
  for(const s of S){
    const u=x+s*3.45
    slit(f,u,y+.635,1.258,2.881,ochre)
    for(const k of S)box(u+k*.771,y+2.141,.133,.176,3.307,.142,stone)
    ledge(f,u,y+3.88,2.117,.349)
    for(const k of S)box(u+k*.948,h+1.557,.081,.113,3.091,.149,stone)
  }
  slit(f,x-3.45,h+.094,1.047,2.237,ash)
  slit(f,x+3.45,top-1.258,1.116,.915,0x7e7967)
  fan(f,6,0x908378)
  for(const s of S){
    const u=x+s*1.229
    box(u,y+1.592,.153,.334,3.546,.297,aged)
    f.column(u,y+1.682,.287,.107,.123,3.479,stone,11)
    consoleStone(f,u,h-.178,1.075)
    f.solid(u,h-.691,.892,new T.TorusGeometry(.201,.06,6,16),stone)
  }
  arc(f,x,y+2.898,.199,2.344,1.037,.16,.225,stone)
  consoleStone(f,x,h-.216,1.099)
  curved(f,x,h,[[-1.825,.461],[-1.349,.817],[-.7,1.026],[0,1.091],
    [.7,1.026],[1.349,.817],[1.825,.461]],2.793,0xc9bb9d)
  // Rounded engaged pier carried through both levels at the street corner.
  const u=r-.34,v=g(u)
  f.column(u,(top+v-.326)/2,-.107,.384,.397,top-v+.326,stone,18)
  for(const [Y,R]of [[h-.444,.479],[h-.24,.516],[h+.152,.408],[top-.135,.495]])
    f.column(u,Y,-.073,R,R-.048,.138,pale,18)
}

function shutters(f){
  const {grade:g,bar,box}=f,first=g(5.681)+4.121
  // Three dark doors, each with a white iron fan, below the tall shutters.
  let l=.093
  for(let j=0;j<3;j++){
    const {centre:x,width:b,height:h}=f.cuts[j],a=x-b/2
    fan(f,j,white)
    const head=first-1.301
    box((l+a)/2,head-1.826,.057,a-l,3.655,.084,0xbcbab0)
    box((l+a)/2,head,.106,a-l,.101,.153,white)
    l=x+b/2
    arc(f,x,g(x)+h-westEnd[j][5],.149,b+.155,westEnd[j][5]+.067,.159,.198,stone)
  }
  box((11.263+l)/2,first-3.127,.057,11.263-l,3.655,.084,0xbcbab0)
  for(const y of [first,first+4.167,first+8.219])ledge(f,5.58,y-.218,11.132,.253)
  for(const u of [2.084,9.474]){
    for(const t of [first,first+4.167])slit(f,u,t+.128,1.302,2.713,0x696258)
  }
  for(const u of [2.084,5.649,9.474])sash(f,u,first+8.522,1.066,1.771,ash)
  gallery(f,5.676,first,4.46,0x4d6256,6,2.883)
  gallery(f,5.676,first+4.167,4.03,ivory,5,2.739)
  // VAL 326. The two green cases are offset by almost a full light.
  const z=g(15.941)+3.742
  gallery(f,15.808,z,2.629,0x247855,4,2.42,.798)
  gallery(f,14.381,z+3.697,4.768,0x446e5c,6,2.506,.886)
  sash(f,12.427,z+.028,1.069,2.242,green)
  metal(f,12.427,z,1.228,0xa4a59c,.322)
  bar(15.415,z+1.716,1.084,.657,.062,.639,0x405e55,0,-.741)
  for(let i=0;i<3;i++)slit(f,19.345,z+i*3.319+.283,1.121,1.896,green)
  frame(f,5,0x55545a);fan(f,5,ash)
  for(const v of [11.469,18.02])annaPipe(f,v,g(v),f.top(v)-g(v)-.413)
}

function roundEnds(f){
  const {grade:g,bar,box}=f,t=g(26.788)+5.117
  // The case and white rail of no. 221 both have a quadrant at the end.
  // A small barred light and a two-leaf door occupy the bays below the rail.
  frame(f,7,ivory);fan(f,7,white)
  const X=26.788,Y=g(X)
  for(let i=-4;i<=4;i++)bar(X+i*.141,Y+.601,-.289,.021,1.032,.021,white)
  for(const s of S){
    bar(X,Y+.636+s*.477,-.29,1.227,.029,.032,white)
    for(const dy of [0,.419])annaWire(f,[[X,Y+.603+dy,-.29],[X+s*.257,Y+.823+dy,-.29],
      [X+s*.46,Y+.623+dy,-.29],[X+s*.366,Y+.519+dy,-.29]],.013,white,9)
  }
  sash(f,X,t-1.527,.683,.751,ochre)
  curved(f,23.211,t,[[-1.717,.292],[-1.561,.719],[-1.207,.959],[-.402,.959],
    [.402,.959],[1.207,.959],[1.561,.719],[1.717,.292]],2.848,ivory)
  for(const s of S)consoleStone(f,23.211+s*1.047,t-.164,.963)
  f.solid(22.264,t+3.899,.125,new T.TorusGeometry(.277,.061,6,20).scale(1,1.263,1),stone)
  for(const x of [26.788,30.273]){
    sash(f,x,t+.019,1.311,2.518,0xbeae91)
    ledge(f,x,t+2.852,1.832,.328)
  }
  const x=30.273
  annaGrate(f,x,g(x)+3.178,1.101,1.294)
  annaRail(f,x,t,2.273,white,.829,true)
  for(const s of S){
    const u=x+s*1.129
    f.column(u,t-.082,.419,.423,.391,.175,pale,14)
    consoleStone(f,x+s*.871,t-.214,.798)
    for(let j=0;j<=9;j++){
      const a=j*pi/9
      bar(u+s*.417*Math.sin(a),t+.488,.419-.409*Math.cos(a),.025,.97,.022,white)
    }
    for(const v of [.056,.967])annaWire(f,Array.from({length:13},(_,i)=>[
      u+s*.417*Math.sin(pi*i/12),t+v,.419-.409*Math.cos(pi*i/12)]),.021,white,14)
  }
  for(let j=-3;j<=3;j++)bar(31.281+j*.047,t+1.037,.478,.044,.782,.026,0x5b763b,j*.268)

  // Dark surround and grille followed by the warm cream gallery above
  // a much smaller bronze balcony, then the black case seen in VAL 329.
  const v=37.594,h=g(v)+3.591
  frame(f,9,0x514f51);fan(f,9,ash)
  sash(f,33.644,h+.275,.902,1.743,ash)
  sash(f,33.644,h+3.97,1.077,2.084,ivory)
  sash(f,v,h,1.204,2.316,0x4a4336)
  annaRail(f,v,h,2.091,bronze,.766,true)
  ledge(f,v,h-.217,2.103,.841)
  gallery(f,v,h+3.682,3.949,0xd2b476,5,2.718,.885)
  for(const s of S)consoleStone(f,v+s*1.142,h+3.488,.916)
  bar(v-.411,h+5.843,1.229,.735,.041,.783,0x988053,0,-.441)
  for(const y of [h+.027,h+3.71])sash(f,40.732,y,1.133,2.025,0x4c4e41)
  metal(f,40.732,h,1.784,0x38483d,.532)
  gallery(f,43.283,h-.044,2.858,coal,4,2.611,.813)
  sash(f,43.286,h+3.754,1.145,2.006,coal)
  for(const x of [21.036,32.234,35.502,41.77])annaPipe(f,x,g(x),f.top(x)-g(x)-.421)
  for(let i=-3;i<=3;i++)for(let j=0;j<3;j++)
    box(44.82+i*.062,h-.959+j*.069,.093,.042,.05,.032,0x433e35)
}
