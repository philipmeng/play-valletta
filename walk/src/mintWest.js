// The two streets beside the Carmelite church. Distances increase west
// along West Street. The photographer at 121 faces along and back up the
// same wall. The change in direction at the white box is deliberate.
import * as T from 'three'
import {annaFrame,annaPipe,annaWire,annaDoor,annaGrate,annaRail} from './annaStreet.js'
import {sash,gallery,metal,ledge,pots} from './ursulaCentral.js'
import {surface} from './storefront.js'
import {arc} from './merchantsStone.js'

const priory=540662213,theatre=540662217,low=298475109
const ink=0x252928,cream=0xe3d9be,white=0xede9dc,night=0x21302c,green=0x254a3e
const oak=0x795741,slate=0x525a60,blue=0x394e79,indigo=0x233760,grey=0x777873
const pine=0x32614a,honey=0xbb8647,claret=0x6e3026,bronze=0xa48355,pearl=0xd1cdb5
const stone='stone',pale='light',old='dark',S=[-1,1],pi=Math.PI
const proof=(key,q,h=1280)=>['mw-'+key,960,h,q]
const cuts=a=>a.map(([centre,width,depth,height,col,r])=>({centre,width,depth,height,col,r}))
const square=cuts([
  [8.217,1.31,.48,3.05,0xdcd1ae],[11.42,1.4,.63,3.12,green,.35],
  [14.516,1.733,.65,3.48,green,.36],[19.943,1.186,.521,2.914,green,.47],
  [26.79,2.12,.71,4.06,night,.877],[31.409,1.344,.617,3.281,night],
  [34.372,1.484,.65,3.274,slate],[37.95,1.213,.454,2.98,night],
  [41.18,1.456,.691,3.724,green,.491],[44.457,1.391,.549,3.11,ink],
  [46.268,2.228,.613,3.112,0x343333],[51.81,1.339,.462,3.521,green,.27],
  [55.606,1.444,.645,3.33,night],[61.15,2.141,.544,3.519,oak,.522],
  [64.588,1.339,.499,3.217,night],[68.592,1.388,.381,2.94,0x42362c]
])
const mint=cuts([
  [7.43,1.34,.387,2.953,green,.37],[10.461,1.526,.631,2.88,honey],
  [13.945,1.42,.471,3.113,green],[19.878,1.458,.623,3.384,claret,.563],
  [23.105,1.366,.593,2.864,oak],[26.51,1.396,.545,3.161,night,.594],
  [31.183,1.499,.655,3.285,green,.47]
])
const upper=cuts([
  [2.172,1.317,.538,2.924,oak,.423],[7.216,1.245,.405,2.81,green],
  [10.68,1.306,.569,2.684,slate],[15.251,1.237,.466,3.271,green,.445],
  [21.476,1.485,.601,3.335,green,.727],[25.206,1.297,.463,2.81,oak],
  [30.203,1.58,.718,3.417,night,.538],[34.296,1.214,.45,2.787,grey],
  [40.497,1.784,.538,3.642,pine,.844],[44.49,1.45,.564,2.991,oak],
  [48.17,1.435,.53,2.824,claret],[53.714,1.538,.619,3.234,green,.48],
  [61.52,1.467,.612,2.921,night],[66.592,1.358,.44,2.816,slate],
  [70.419,1.278,.531,2.912,green],[74.565,1.463,.564,3.382,green,.59],
  [80.293,1.612,.694,3.597,oak,.689],[83.568,1.318,.533,2.824,green]
])
const west=cuts([
  [2.442,1.309,.471,2.815,blue],[6.018,1.496,.611,3.422,green,.605],
  [12.889,1.42,.592,3.262,oak,.479],[17.698,1.371,.522,2.89,ink],
  [22.698,1.489,.631,3.271,green],[28.07,1.588,.531,3.23,claret,.384],
  [31.45,1.297,.432,2.927,green],[37.357,1.464,.584,3.121,blue,.559],
  [41.331,1.242,.581,2.786,night],[45.921,1.867,.696,3.223,green,.344],
  [51.648,1.562,.531,3.319,oak],[55.847,1.259,.557,3.041,ink,.423],
  [60.958,1.422,.699,3.827,oak,.68]
])
const turn=cuts([[2.71,1.239,.391,3.133,oak],[6.565,1.492,.704,3.644,green,.704],
  [10.878,1.285,.417,2.858,night],[15.49,1.399,.409,3.17,pine,.486]])
// End indices are exclusive. Heights are on the same datum as the DTM.
// Terminate the square at the four surveyed stacks in carmelShops.
const rows={
  [priory]:{2:[mint,[[2,5.4],[4,2.793],[6,6.066],[7,1.019],[10,2.668]]],
    4:[square,[[3,6.128],[5,5.24],[9,2.372],[10,2.436],[13,6.24],[15,5.81],[17,4.257]]]},
  [theatre]:{4:[upper,[[2,.16],[5,1.27],[8,2.17],[12,5.689],[14,1.951],[17,5.869],[21,7.518]]]},
  [low]:{2:[west,[[3,-3.759],[5,-6.84],[8,-1.728],[11,-3.32],[13,.718],[16,4.413]]],
    3:[turn,[[2,4.413],[4,-.055],[5,-7.21]]]}
}
export const mintWestCuts=(id,e)=>rows[id]?.[e]?.[0]
export function mintWestRoofs(id,e,bays){
  const plan=rows[id]?.[e]
  if(!plan)return
  let first=0
  for(const [end,top] of plan[1])while(first<end)bays[first++].roof=top
}

function bands(f,profile,bays){
  let a=0
  for(const [end,y] of profile){
    const b=end*f.L/bays.length,x=(a+b)/2
    ledge(f,x,y-.392,b-a,.366)
    f.box(x,y-.059,.048,b-a,.161,.183,stone)
    f.box(x,y-.765,.052,b-a,.111,.182,pale)
    if(a>0){
      const x=[a-.062,a-.916,a+1.096].find(q=>f.doors.every(o=>Math.abs(o.centre-q)>o.width/2+.27))
      if(x!=null)annaPipe(f,x,f.grade(x)+.132,Math.min(y,bays.find(v=>v.centre>a-3).roof)-f.grade(x)-.849)
    }
    a=b
  }
}

function gate(f,o){
  const {centre:x,width:b,height:h,depth:d}=o
  const y=annaDoor(f,o,o.col,o.r)
  for(const s of S)f.bar(x+s*b*.236,y+1.211,-d+.182,.053,.131,.047,bronze)
  if(o.r){
    for(const s of S)f.box(x+s*(b*.5+.089),y+h-o.r,.114,.24,.128,.264,pale)
    f.box(x,y+h+.068,.112,.163,.199,.236,pale)
  }
}
function idle(f,x,y,b,h,col){
  f.box(x,y+h*.5,.057,b+.134,h+.139,.103,0x272723)
  f.box(x,y+h*.5,.117,b,h,.092,col)
  for(const s of S){
    for(const t of [.318,.745])f.bar(x+s*b*.242,y+t*h,.173,b*.392,h*.346,.065,col)
    f.ball(x+s*.166,y+h*.46,.203,.039,.039,.041,bronze)
  }
  ledge(f,x,y+h+.176,b+.354,.269)
}
// A different silhouette for each stack, above a level limestone sill.
function stack(f,x,y,b,levels){
  for(const [i,c]of levels.entries()){
    const v=y+i*3.418
    if(c==='rail'||c==='bare'||c==='open'){
      sash(f,x,v+.104,1.223,2.117,green,c==='open'?'o':'')
      if(c!=='bare')metal(f,x,v,b-.186,ink,.66,c==='open')
    }else gallery(f,x,v,b,c,b<2.241?3:b>3?5:4,2.303,.768)
  }
}
function cable(f,a,b,y,drop){
  annaWire(f,[[a,y,.227],[(2*a+b)/3,y-drop*.81,.3],[(a+2*b)/3,y-drop,.286],[b,y-.092,.206]],.018,0x363733,14)
}

// In VLT 25 only the central hood fits inside the frame. Trace its top
// edge, shell and flared sides, cropping above the timber sash. Carry the
// complete profile to the two outer lights rather than stretching the
// half-scrolls at the edges of the photograph.
function shellHood(f,x,y){
  const edge=[[292,254],[324,258],[352,257],[365,248],[380,216],
    [389,207],[407,203],[424,203],[448,211],[448.5,197],[456,189],
    [476,184],[493,185],[506,189],[513,196],[514,210],[535,205],
    [549,206],[569,214],[579,229],[593,251],[602,262],[624,266],
    [651,264],[669,265]]
  const shape=new T.PlaneGeometry(1,1,edge.length-1,12)
  const {position:p,uv}=shape.attributes
  for(let i=0;i<p.count;i++){
    const [u,top]=edge[i%edge.length],t=uv.getY(i)
    const s=(u-480)/189,side=Math.max(0,(Math.abs(s)-.353)/.647)
    const v=top*t+(294+54*side**.34)*(1-t)
    const d=.184+.181*t+.162*Math.exp(-((Math.abs(s)-.258)**2)/.019)*Math.sin(pi*t)
    p.setXYZ(i,(u-480)*.0093*(1-.081*(1-t)*side),(296-v)*.00872,d)
    uv.setXY(i,u/960,1-v/960)
  }
  shape.computeVertexNormals()
  f.solid(x,y,0,shape,'mw-shells')
  for(const s of S){
    f.box(x+s*.833,y-.901,.084,.161,1.712,.196,pale)
    annaWire(f,[[x+s*1.742,y+.31,.337],[x+s*1.638,y-.175,.249],
      [x+s*1.413,y-.397,.181],[x+s*.956,y-.424,.146]],.046,pale)
  }
}

// The stepped feet, fluted rolls and eroded upper blocks each stand at
// different depths on the limestone consoles beneath the balcony.
function bolinoConsole(f,x,y,j){
  const [l,r,b]=[[119,177,106],[311,364,304],[558,610,555],[755,802,746]][j]
  for(const [v,width,depth,h]of [[-.236,.604,1.131,.105],[-.333,.506,1.068,.09],
    [-1.52,.531,.593,.096],[-1.625,.419,.487,.107],[-1.724,.282,.4,.083]]){
    f.box(x,y+v,depth*.5,width,h,depth,pale)
  }
  f.ball(x,y-1.822,.245,.093,.112,.105,stone)
  const outline=new T.Shape()
  outline.moveTo(0,-.332);outline.lineTo(1.032,-.332)
  outline.bezierCurveTo(.788,-.46,.86,-.743,.612,-.859)
  outline.bezierCurveTo(.472,-.961,.672,-1.266,.537,-1.495)
  outline.lineTo(0,-1.495);outline.closePath()
  const block=new T.ExtrudeGeometry(outline,{depth:.401,bevelEnabled:false,curveSegments:10})
  f.solid(x+.2,y,0,block.rotateY(-pi/2),stone)
  surface(f,['mw-shells',960,960,[l,532,r,532,r-3,611,l,608]],x,y-.872,1.047,.412,.521,
    (s,t)=>-.389*(1-t)**3-.092*Math.sin(t*pi)+.01*Math.sin(4*pi*s))
  surface(f,['mw-shells',960,960,[b+4,613,b+53,614,b+54,689,b,689]],x,y-1.483,.589,.416,.613,
    (s,t)=>.129*Math.sin(pi*t)+.046*t+.022*Math.cos(s*8*pi))
}

function bolino(f){
  const x=26.79,y=f.grade(x),landing=y+7.318
  for(const s of S){
    const u=x+4.366*s
    if(s<0)annaGrate(f,u,y+.162,1.018,1.264)
    sash(f,u,s<0?y+1.85:y+3.769,1.314,s<0?3.818:1.899,green,'l')
    ledge(f,u,y+5.812,1.907,.375)
    f.box(x+s*1.279,y+1.839,.128,.236,3.731,.35,pale)
    f.box(x+s*1.265,y+3.224,.203,.496,.17,.433,stone)
  }
  ledge(f,x,y+4.347,3.071,.458)
  f.solid(x,y+5.409,.067,new T.CircleGeometry(.594,30),night)
  for(const [r,t,d]of [[.61,.073,.108],[.722,.062,.089],[.796,.03,.095]])
    f.solid(x,y+5.409,d,new T.TorusGeometry(r,t,6,30),pale)
  for(const s of S)for(let j=-2;j<=2;j++){
    const v=j*.199
    f.bar(x+v,y+5.409+v*s,.116,2*Math.sqrt(.594**2-2*v*v),.021,.028,ink,-s*pi/4)
  }
  f.box(x-1.613,y+1.684,.109,.447,.343,.106,0xb9ae98)
  surface(f,proof('bolino',[291,291,565,288,568,501,290,505],960),x-1.613,y+1.523,.17,.431,.332)
  ledge(f,x,landing-.176,13.653,.254)
  annaRail(f,x,landing,5.74,ink,1.062,true)
  for(const [j,u]of [-2.52,-1.055,1.055,2.52].entries()){
    bolinoConsole(f,x+u,landing,j)
  }
  for(const u of [-4.357,0,4.357]){
    const q=x+u,base=landing+3.763
    sash(f,q,landing+.098,1.444,3.532,0x35474c,'l')
    f.box(q,base-.092,.076,1.943,.209,.206,stone)
    shellHood(f,q,base)
  }
  ledge(f,x,2.042,13.597,.483)
  for(let i=-17;i<=17;i++)f.box(x+i*.378,1.729,.202,.169,.224,.264,stone)
}

// The plaque is left of the door in VLT 27. Neither the grille nor the
// rail is baked onto the masonry, so both still cast shadows at noon.
function xerri(f){
  const x=51.81,y=f.grade(x),v=y+4.646
  f.box(x-2.268,y+3.22,.09,1.072,.696,.154,pearl)
  const front=q=>proof('xerri',q,960)
  surface(f,front([305,342,464,339,464,443,305,446]),x-2.268,y+2.886,.177,1.041,.673)
  surface(f,front([639,465,849,462,869,890,652,890]),x,y+.141,-.319,1.296,2.535)
  f.box(x,y+2.799,.106,1.58,.157,.221,stone)
  surface(f,front([733,434,764,434,764,455,733,455]),x,y+2.727,.222,.205,.144)
  surface(f,front([634,302,847,306,848,430,637,433]),x,y+2.902,-.201,1.289,.611,null,.204)
  annaGrate(f,48.721,y+1.677,1.26,.68)
  sash(f,48.721,y+3.324,1.097,1.216,cream,'l')
  surface(f,front([152,56,321,54,330,278,147,273]),48.721,y+3.321,.224,1.08,1.227)
  sash(f,x,v+.104,1.341,2.421,white)
  annaRail(f,51.242,v,3.694,ink,.828,true)
  for(let k=-2;k<=2;k++)f.solid(51.242+k*.713,v+.491,.826,new T.TorusGeometry(.237,.013,5,17).scale(1,1.61,1),ink)
  gallery(f,48.322,v,2.155,white,3,2.432,.846)
  gallery(f,45.588,v,2.267,white,3,2.432,.86)
  surface(f,proof('cases',[232,114,396,183,396,291,231,226]),45.588,v+.089,.926,2.182,.579)
  surface(f,proof('rails',[339,456,418,378,417,474,340,536]),48.322,v+.807,.852,2.087,1.312)
  f.box(46.268,y+2.926,.134,1.587,.606,.105,ink,0,-.304)
  surface(f,proof('cases',[241,668,351,672,352,700,241,696]),46.268,y+1.916,-.361,.719,.184)
  annaGrate(f,46.268,y+3.32,1.387,1.041)
  for(const u of [51.71,48.64,45.593]){
    sash(f,u,v+3.384,1.133,1.767,cream,u===51.71?'o':'l')
    if(u===45.593)gallery(f,u,v+3.34,2.188,0x756651,3,2.404)
    sash(f,u,v+6.908,1.092,1.677,night,'l')
  }
  cable(f,43.667,54.255,y+4.343,.591)
}

function independence(f){
  const y=f.grade(9.64),v=y+3.714
  // Green, cream and powder blue on the apartment block at the east
  // edge of the square. Long single rails link the upper front rooms.
  for(const [j,u]of [1.857,5.031,8.217,11.42].entries()){
    if(j<2)idle(f,u,y,1.41,3.064,j?0x89909b:green)
    stack(f,u,v,2.34,[[grey,'rail',blue,'bare'],['rail',blue,'rail',blue],[cream,'rail',blue,'bare'],[pine,green,'rail','bare']][j])
  }
  for(const [a,b]of [[.02,1.06],[2.649,4.226],[5.822,7.39],[9.037,10.504]])
    for(let j=0;j<11;j++)f.box((a+b)/2,y+.127+j*.316,.044,b-a,.026,.097,0x9a896a)
  surface(f,proof('square',[63,201,112,213,110,230,60,217],640),5.031,v+3.492,.851,2.22,.551)
  for(const [u,b]of [[14.49,2.47],[19.91,1.794]]){
    sash(f,u,y+4.548,1.059,2.56,green,'l')
    metal(f,u,y+4.416,b,ink,.514)
    sash(f,u,y+8.314,1.33,2.669,green,'o')
    ledge(f,u,y+11.228,1.861)
  }
  for(const [b,h] of [[.83,1.01],[1.176,1.756]])annaGrate(f,17.107,y+(b<1?.23:1.822),b,h)
  gallery(f,17.19,y+8.177,3.469,0x364939,4,2.81,.969)
  arc(f,19.943,y+2.451,.178,1.413,.642,.138,.213,pale)
  ledge(f,19.943,y+3.421,2.042,.431)
  bolino(f)
  for(const [u,b,colours]of [
    [33.79,1.839,['open',night]],[36.157,2.751,[green,'bare']],
    [39.772,2.521,['rail',green,'rail']],[42.877,2.523,[night,cream,night]],
    [55.606,2.132,['open',cream,'bare']],[58.278,2.18,[white,'rail','bare']],[61.155,2.723,[white,'rail',grey]],
    [64.776,2.175,['rail',white,'rail']],[68.377,2.438,[white,grey,'bare']]
  ])stack(f,u,f.grade(u)+4.224,b,colours)
  // The iron door under the cross-shaped lantern in Balzan's third view.
  const u=31.409,g=f.grade(u)
  surface(f,proof('cross',[646,319,800,224,807,819,635,722]),u,g+.699,-.396,1.245,2.479)
  for(let i=-3;i<=3;i++)f.bar(u+i*.18,g+1.926,-.369,.022,2.427,.032,ink)
  for(let i=0;i<3;i++)f.bar(u,g+.998+i*.732,-.35,1.263,.025,.044,ink)
  const a=u-.922
  f.box(a,g+3.171,.311,.079,.079,.55,ink)
  f.box(a,g+2.946,.542,.256,.373,.243,0xefe1b8)
  for(const s of S)f.box(a,g+2.954+s*.219,.542,.341,.072,.334,ink)
  for(let i=0;i<4;i++){
    const t=i*pi/2
    f.bar(a+Math.sin(t)*.069,g+2.953+Math.cos(t)*.069,.671,.074,.094,.018,ink,-t)
  }
  cable(f,35.499,45.962,g+4.172,.413)
  xerri(f)
}

// The first two bays on the granite-grey plinth turn towards the
// Archbishop's Palace. Their paired green boxes are on the other face.
function foundation(f){
  const y=f.grade(38.51)
  const end=f.L
  for(const [v,b,t,d]of [[1.031,2.087,2.173,.182],[2.126,2.151,.173,.259],[2.269,1.936,.114,.218],
    [5.972,1.232,.594,.239],[6.382,1.511,.172,.304]]){
    f.box(end-b/2,y+v,d*.498,b,t,d,v<2.1?old:stone)
  }
  f.box(end-.782,y+8.244,.071,1.553,11.913,.121,stone)
  ledge(f,35.748,y+9.352,9.162,.286)
  for(const u of [34.27,37.526]){
    for(const [v,h]of [[2.65,2.072],[5.866,2.181],[9.795,2.973]]){
      sash(f,u,y+v,1.216,h,green,v<9?'l':'o')
      if(v>9)ledge(f,u,y+v+h+.381,1.928,.378)
    }
    annaGrate(f,u,y+.287,.784,.531)
  }
  // A narrow inscribed tablet on the rounded corner. The letters in
  // the crossing photo run uphill, above a lower parking restriction.
  f.box(end-.751,y+5.742,.191,.873,.552,.198,pale)
  surface(f,['ap-crossing',960,1280,[91,387,151,409,156,463,89,445]],end-.751,y+5.54,.302,.762,.418)
  for(const [u,k] of [[32.644,.459],[33.18,.36],[33.656,.288],[36.3,.32]]){
    f.column(u,f.grade(u)+k*.5,.356,k*.569,k*.428,k,0xac6b4c)
    pots(f,u,f.grade(u)+k,.335,k*.862)
  }
  cable(f,31.204,39.791,y+10.136,.718)
}

function oldMint(f){
  // VAL 668 looking down the left flank of the church. The first house
  // has flush paired windows before the ochre, dark and blue projections.
  const y=f.grade(3.47)
  for(let i=0;i<4;i++){
    const v=y+1.817+i*3.969
    for(const s of S)sash(f,3.085+s*.617,v,1.104,2.271,cream)
    ledge(f,3.085,v-.15,3.092,.301)
  }
  for(const u of [.579,5.609]){
    for(let i=0;i<37;i++)f.box(u,y+.253+i*.437,.078,.908,.41,.187,stone)
  }
  const a=f.grade(12.261)+3.86,b=f.grade(21)+4.094
  stack(f,7.751,a,2.11,[green,honey,oak])
  stack(f,11.46,a,2.575,[night,honey,oak])
  stack(f,14.245,a,2.164,['open','rail','bare'])
  stack(f,17.819,b,2.832,['rail',ink,honey,'bare'])
  stack(f,21.547,b,2.847,[indigo,night,oak,'rail'])
  stack(f,25.776,f.grade(25.8)+3.698,2.873,[green,'open',indigo])
  stack(f,30.749,f.grade(30.8)+4.282,3.013,['rail','rail',green])
  for(const x of [16.486,28.845])annaGrate(f,x,f.grade(x)+1.299,1.098,1.372,1)
  for(const x of [9.738,13.02,24.427])pots(f,x,f.grade(x)+4.549,.925,.627)
  cable(f,6.314,15.293,a+.512,.639)
  for(const t of [0,.071])cable(f,16.209,27.56,b+3.379+t,.609)
  foundation(f)
}

// Measured stepped eaves on the long wall from Archbishop to Old Theatre.
// The doorway order in the middle of this side is not individually known.
function theatreSide(f){
  const stacks=[
    [2.07,.16,[green,'rail','bare']],[6.65,.16,['open',green,'bare']],
    [10.821,1.27,[oak,'rail',oak]],[15.4,1.27,['rail',honey,'bare']],
    [19.774,1.27,[honey,green,'rail']],[23.919,2.17,['rail',night,'open']],
    [28.526,2.17,[night,oak,'bare']],[32.966,5.689,[cream,'rail',claret,'bare']],
    [37.739,5.689,['open',green,oak,'bare']],[42.718,5.689,[slate,cream,'rail','bare']],
    [47.128,5.689,[night,'rail',green,'bare']],[51.881,1.951,[green,'open','bare']],
    [55.741,1.951,['rail',cream,'bare']],[59.522,5.869,[oak,green,'rail']],
    [63.54,5.869,['open',night,cream]],[67.419,5.869,[green,oak,'bare']],
    [71.635,7.518,[cream,green,'rail','bare']],[75.307,7.518,['rail',oak,'open','bare']],
    [79.165,7.518,[green,'rail',honey,'bare']],[83.196,7.518,[night,green,'rail','bare']]
  ]
  for(const [j,[x,top,series]] of stacks.entries()){
    const y=Math.min(top-(series.length-1)*3.418-3.224,f.grade(x)+4.238)
    stack(f,x,y,[2.455,2.747,3.06,2.19,2.61][j%5],series)
    if(j&&stacks[j-1][1]===top)ledge(f,x,top-.975,1.761,.23)
  }
  for(const u of [4.628,12.985,18.377,23.487,27.573,37.407,42.865,50.698,56.549,59.227,64.187,72.603,77.37])
    annaGrate(f,u,f.grade(u)+1.147,1.115,1.479,u===27.573||u===56.549?1:0)
  for(const [u,b]of [[15.251,1.69],[30.203,2],[40.497,2.149],[74.565,1.88],[80.293,2.104]]){
    const o=upper.find(k=>k.centre===u)
    arc(f,u,f.grade(u)+o.height-o.r,.185,b,o.r+.17,.127,.171,pale)
  }
  for(const [a,b]of [[.7,12.505],[13.16,20.304],[28.248,43.426],[42.719,55.444],[69.797,83.741]])
    cable(f,a,b,f.grade((a+b)/2)+4.302,.662)
}

// East of Archbishop Street. The side without open shutters is West
// Street, fixed by the two differently oriented stone name tablets.
function filigree(f,x,y,b,whiteRail){
  const c=whiteRail?0xbdb9aa:ink
  annaRail(f,x,y,b,c,.611)
  for(let i=-3;i<=3;i++){
    const u=x+i*b/7
    for(const s of S){
      annaWire(f,[[u,y+.173,.635],[u+s*.146,y+.37,.636],[u+s*.124,y+.692,.637],
        [u,y+.84,.638],[u-s*.126,y+.759,.638],[u-s*.112,y+.64,.638],[u-s*.023,y+.69,.64]],.012,c)
    }
  }
}
function westEnd(f){
  const c=f.L-2.655,y=f.grade(c)
  for(const [x,v,b,order]of [
    [2.72,4.135,2.722,[slate,'rail',indigo]],[6.979,4.135,2.814,['rail',green,'bare']],
    [10.674,4.135,2.578,[oak,night,'open']],[14.551,3.941,2.816,[green,'rail']],
    [18.589,3.941,2.109,['open',oak]],[22.58,4.138,2.833,[oak,green,'rail']],
    [26.882,4.138,2.413,[night,'rail',grey]],[30.836,4.138,2.857,['rail',honey,'bare']],
    [35.791,3.823,2.8,[green,indigo,'bare']],[39.624,3.823,2.139,['open',cream,'rail']],
    [43.302,3.823,2.478,[night,'rail','bare']],[47.173,4.098,2.583,['rail',night,green]],
    [50.834,4.098,2.28,[slate,green,'rail']]
  ])stack(f,x,f.grade(x)+v,b,order)
  for(const x of [4.428,9.483,15.631,25.226,34.296,39.671,49.411,53.821])annaGrate(f,x,f.grade(x)+1.4,1.113,1.163)
  for(const [a,b]of [[1.363,10.808],[12.125,20.431],[28.421,38.214],[43.981,55.987]])
    cable(f,a,b,f.grade(a)+4.544,.552)
  ledge(f,60.322,y+7.747,12.287,.324)
  for(const u of [55.822,58.57,61.124]){
    sash(f,u,y+4.223,1.048,1.575,oak)
    sash(f,u,y+8.175,1.267,2.581,night)
    sash(f,u,y+11.942,1.326,2.154,green)
  }
  gallery(f,57.268,y+11.784,2.923,green,4,2.336)
  gallery(f,60.933,y+14.312,2.106,oak,3,1.88)
  idle(f,c,y+.794,1.221,2.345,0x5e5748)
  annaGrate(f,c,y+.156,.967,.477)
  for(const [v,r]of [[3.822,true],[7.736,false]]){
    sash(f,c,y+v+.049,1.141,2.312,night)
    filigree(f,c,y+v,2.328,r)
    for(const s of S)f.box(c+s*.851,y+v-.27,.247,.201,.316,.572,stone)
  }
  gallery(f,c,y+11.474,3.135,0x6a6a58,5,2.469,.893)
  surface(f,proof('iron',[402,120,658,59,663,172,403,227]),c,y+11.588,.966,2.917,.551)
  f.box(f.L-.496,y+4.132,.126,1.077,8.249,.281,pale)
  f.box(f.L-.512,y+1.016,.176,1.083,2.095,.439,stone)
  surface(f,proof('west',[444,574,532,562,534,610,444,621]),f.L-.503,y+4.322,.276,.921,.532)
}
function sideLane(f){
  const y=f.grade(2.6)
  ledge(f,3.723,y+7.746,7.741,.341)
  annaGrate(f,2.71,y+3.67,1.118,1.282,1)
  gallery(f,4.111,y+7.723,4.741,0x567269,6,2.792)
  for(const u of [2.431,5.912])sash(f,u,y+12.336,1.433,2.219,green,'o')
  f.box(.517,y+4.133,.126,1.077,8.249,.281,pale)
  f.box(.512,y+1.016,.176,1.083,2.095,.439,stone)
  surface(f,proof('west',[544,565,594,589,593,631,544,610]),.556,y+4.322,.277,.848,.537)
  for(const [u,v,cols]of [[10.701,4.332,[green,'bare']],[13.508,4.032,['rail',oak]]])
    stack(f,u,f.grade(u)+v,2.404,cols)
}

export function mintWest(w,face,id,e,bays){
  const row=rows[id]?.[e]
  if(!row)return false
  const f=annaFrame(w,face)
  f.doors=row[0]
  bands(f,row[1],bays)
  for(const o of row[0])gate(f,o)
  if(id===priory)(e===2?oldMint:independence)(f)
  else if(id===theatre)theatreSide(f)
  else (e===2?westEnd:sideLane)(f)
  f.finish()
  return true
}
