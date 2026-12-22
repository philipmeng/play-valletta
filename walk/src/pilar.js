import * as T from 'three'
import {arc,crown,pediment} from './merchantsStone.js'
import {surface,glass} from './storefront.js'
import {annaDoor,annaGrate,annaPipe,annaRail,annaWire} from './annaStreet.js'

// The flat-fronted church is built between party walls. The curved roof
// behind the triangular head is quite separate from the street pediments.
const church=139435728, paired=298475116, aid=298475109,
  michael=298475097, east=298475111, jog=298475104
const stone='stone',pale='light',old='dark', pi=Math.PI, S=[-1,1],
  brass=0xaf8953,black=0x1d211f,ink=0x182023,cream=0xdac9a6,ivory=0xece5d4,
  olive=0x394637,green=0x234337,teal=0x276b73,sea=0x237887,
  red=0x8e2420,rust=0x733625,sage=0x888d78,walnut=0x4b3225,
  buff=0xd2a56d,honey=0xb68d51,linen=0xe6d7b6,grey=0x737d79

// Each run pairs a final (exclusive) LiDAR bay index with the upper edge
// of its façade. Empty arrays suppress generic openings on blind returns.
const rows=new Map()
function run(id,e,heights,door=[]){
  const cuts=door.map(([centre,width,depth,height,col,r=0,kind])=>({centre,width,depth,height,col,r,kind}))
  rows.set(id*100+e,{heights,cuts})
}
for(let e=0;e<4;e++)run(church,e,[[10,-1.611]],e?[]:[[5.606,2.234,.917,4.465,walnut]])
run(paired,1,[[2,-6.17]])
run(paired,2,[[1,-6.17]])
run(paired,3,[[3,-3.429],[5,-4.41],[8,-.712]])
run(paired,4,[[2,-.712],[4,-5.326]],[
  [2.17,2.483,.693,3.011,red,.46,'garage'],[5.496,1.28,.714,2.983,ivory],
  [8.795,2.367,.707,3.054,green,.539,'garage'],[12.931,2.37,.728,3.191,0x3f6857,.845,'garage'],
  [16.464,1.149,.653,2.951,green],[20.072,1.089,.528,2.273,walnut]])
run(paired,5,[[4,-5.326],[6,-3.519],[8,-.787],[10,-4.534],[14,-9.957]],[
  [2.079,1.204,.641,2.813,green],[6.886,1.831,.691,2.831,olive,.477],
  [12.291,1.303,.559,2.805,grey],[17.581,1.259,.609,3.134,walnut],
  [20.589,1.316,.581,2.976,teal],[25.683,1.417,.731,3.155,ivory,.51],
  [30.299,1.394,.617,3.171,green],[34.832,2.244,.766,2.861,0x594034,.759,'garage'],
  [39.003,1.186,.618,2.898,grey],[44.356,1.36,.655,2.97,olive],
  [48.269,1.223,.592,3.003,green],[54.281,1.34,.603,2.721,linen]])
run(paired,6,[[6,-9.957]],[
  [1.674,1.58,.627,2.938,olive],[7.872,1.581,.628,2.919,green],
  [11.289,1.549,.637,2.851,grey],[17.564,1.552,.623,2.741,green]])
run(paired,7,[[2,-9.957],[4,-6.17]])
run(aid,0,[[1,-.638],[3,-.578],[5,2.421],[7,-1.251],[10,-8.122],[13,-7.044],[16,-3.676]],[
  [3.19,1.33,.593,2.948,green],[8.823,1.15,.567,2.499,walnut],
  [12.684,1.23,.659,2.96,olive],[18.958,1.458,.669,3.089,0x664c3e,.464],
  [24.981,1.191,.626,2.763,grey],[32.756,1.17,.608,2.71,green],
  [39.284,1.14,.645,2.713,walnut],[46.638,1.29,.651,2.848,grey],
  [52.923,1.17,.68,2.704,olive],[60.742,1.214,.681,2.625,0x45362e]])
run(aid,1,[[5,-3.676]],[[4.343,1.33,.599,3.166,walnut],[10.414,1.331,.692,3.071,green,.531],[16.22,1.264,.637,2.83,grey]])
run(michael,0,[[2,-3.588],[4,-6.716]],[
  [2.168,1.404,.65,3.011,0x64412e],[6.633,1.284,.664,3.177,ivory,.581],
  [10.713,1.26,.624,2.977,0x6b252b],[15.307,1.425,.747,2.883,grey]])
run(michael,2,[[3,-5.461]],[[2.316,1.294,.596,2.953,green],[9.402,1.447,.557,2.965,0x26555c]])
run(michael,3,[[2,-5.461],[4,-3.008],[6,-1.965],[9,-1.731],[11,-.793],[13,-3.588]],[
  [2.246,1.245,.574,2.873,teal],[6.532,1.249,.571,2.935,green],[10.81,1.337,.612,3.026,walnut],
  [14.66,1.204,.62,2.759,ivory],[20.453,2.322,.658,3.117,0x4b4a40,.651,'garage'],
  [23.45,1.199,.635,2.827,olive],[28.912,1.179,.658,2.938,0x66382e],
  [32.974,1.328,.644,2.915,cream],[38.91,1.481,.707,3.187,walnut,.64],
  [44.942,1.391,.615,2.963,green],[51.986,1.296,.562,2.819,walnut]])
run(east,0,[[3,-2.689],[5,-9.932],[11,-12.678]],[
  [1.987,1.344,.641,3.192,walnut],[5.776,1.293,.631,2.947,green],[9.645,1.297,.618,2.915,0x73282a],
  [13.486,1.256,.515,2.784,ivory],[17.272,1.306,.631,3.162,teal,.655],
  [23.156,1.485,.64,2.789,olive],[30.826,1.42,.661,2.854,grey],[38.552,1.486,.68,2.871,olive]])
run(east,1,[[4,-12.678]],[[3.611,1.621,.68,2.797,green],[11.818,1.643,.68,2.891,olive]])
run(east,2,[[2,-12.678]])
run(jog,1,[[1,-3.896]])
export function pilarCuts(id,e,L){return rows.get(id*100+e)?.cuts}
export function pilarRoofs(id,e,bays,L){
  const r=rows.get(id*100+e)
  if(!r)return
  for(const [j,b] of bays.entries())b.roof=(r.heights.find(([k])=>j<k)??r.heights.at(-1))[1]
}
function rim(f,x,y,z,w,h,t,c,d=.039){
  for(const s of S){
    f.bar(x+s*w*.5,y,z,t,h+t,d,c)
    f.bar(x,y+s*h*.5,z,w-t,t,d,c)
  }
}
const proof=q=>['pi-pilar',1280,1707,q]
const water=q=>['pi-harbour',1280,854,q]
const roundel=proof([633,1403,765,1412,775,1574,650,1577])
const capital=proof([422,846,556,875,551,953,422,930])
function turning(f,x,y,d,profile,c,n=18){
  const path=profile.map(([a,b])=>new T.Vector2(a,b))
  f.solid(x,y,d,new T.LatheGeometry(path,n),c)
}
function scallop(f,x,y,b,h,d,c){
  const g=new T.Shape().moveTo(-b/2,0)
  for(let i=1;i<=20;i++){
    const t=pi*(1-i/20)
    g.lineTo(b*.5*Math.cos(t),h*Math.sin(t))
  }
  g.closePath()
  f.solid(x,y,.015,new T.ExtrudeGeometry(g,{depth:d-.015,bevelEnabled:false}),c)
}
// Clip the photographed carvings to their actual irregular silhouettes. The
// head, wings, volutes and blank scroll have distinct depths and cast shadows.
function relief(f,pts,u,y,d,b,h,dome){
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),
    y0=Math.min(...ys),y1=Math.max(...ys)
  const pts2=pts.map(([a,k])=>new T.Vector2((a-x0)/(x1-x0),(y1-k)/(y1-y0)))
  const g=new T.ShapeGeometry(new T.Shape(pts2)),p=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<p.count;i++){
    const a=p.getX(i),k=p.getY(i)
    uv.setXY(i,(x0+a*(x1-x0))/1280,1-(y1-k*(y1-y0))/755)
    p.setXYZ(i,(a-.5)*b,k*h,dome*Math.sin(pi*a)*Math.sin(pi*k))
  }
  g.computeVertexNormals()
  f.solid(u,y,d,g,'pi-angel')
}
function portal(f,o){
  const {centre:x,width:b,height:h,depth:d}=o,y=f.grade(x),z=-d+.091,v=y+.474
  const wood=0x452b22,bark=0x311d18,carve=0x684539
  f.box(x,v-.216,-d*.5,b,.477,d+.011,'paving')
  for(let j=0;j<3;j++){
    f.box(x,y+.083+.154*j,.887-.301*j,b+.548,.173,.34,stone)
    f.box(x,y+.162+.154*j,1.033-.301*j,b+.574,.041,.074,pale)
  }
  f.box(x,y+.287,.086,b+.551,.414,.195,stone)
  f.box(x,(v+y+h)*.5,z,b,h-.464,.16,bark)
  const m=z+.113
  for(const s of S){
    const a=x+s*b*.238
    f.bar(a,v+1.978,m,.951,3.911,.091,wood)
    rim(f,a,v+2.018,m+.051,.952,3.776,.072,carve,.067)
    for(const [k,H] of [[.372,.449],[1.726,2.046],[3.365,.893]]){
      f.bar(a,v+k,m+.07,.792,H,.061,bark)
      rim(f,a,v+k,m+.108,.839,H+.042,.052,carve,.066)
    }
    surface(f,roundel,a,v+2.914,m+.111,.852,.901)
    surface(f,proof([647,1580,925,1589,924,1625,651,1618]),a,v+2.721,m+.155,1.045,.155)
    for(const k of [1.034,2.459])f.box(a,v+k,m+.116,.364,.15,.102,wood)
    for(let j=0;j<2;j++)f.solid(a,v+1.763,m+.153+j*.022,
      new T.TorusGeometry(.288-j*.048,.041,6,18).scale(1,1.352,1),j?bark:carve)
    for(let k=0;k<14;k++){
      const t=pi*k/7
      f.ball(a+.294*Math.cos(t),v+1.763+.376*Math.sin(t),m+.167,.064,.075,.042,carve,6)
    }
    f.ball(a,v+1.778,m+.169,.134,.189,.073,wood,10)
    f.ball(a,v+1.78,m+.251,.05,.057,.049,brass)
    f.box(x+s*(b/2+.093),y+2.479,.084,.193,4.019,.158,stone)
    f.box(x+s*(b/2+.171),y+3.869,.161,.144,.38,.122,pale)
    for(let k=0;k<3;k++)f.ball(x+s*(b/2+.176),y+3.762+k*.104,.226,.039,.042,.034,stone)
  }
  for(let j=0;j<26;j++)f.box(x,v+.129+j*.145,m+.091,.13,.066,.085,carve,0,.456)
  f.box(x,y+h+.119,.122,b+.411,.251,.216,stone)
  const a=y+5.659
  scallop(f,x,a,3.216,.627,.212,stone)
  arc(f,x,a,.218,3.239,.604,.135,.291,pale)
  arc(f,x,a,.346,3.45,.71,.063,.129,stone)
  f.box(x,a-.092,.174,3.686,.138,.327,stone)
  f.box(x,a-.022,.213,3.833,.067,.388,pale)
  const face=[[320,338],[343,320],[433,290],[493,279],[471,253],[497,245],[534,250],[574,278],[588,276],[599,246],
    [624,225],[651,224],[678,240],[692,278],[709,272],[745,251],[783,248],[798,254],[774,277],[848,304],
    [910,343],[825,343],[824,330],[725,334],[687,338],[695,389],[659,372],[637,351],[618,370],[589,382],
    [593,341],[553,331],[468,336],[448,348],[437,326],[407,326]]
  relief(f,face,x,a-.167,.415,1.994,.552,.093)
  const plaque=[[283,541],[304,500],[376,473],[406,439],[453,436],[502,460],[562,455],[604,434],[652,431],
    [690,459],[791,481],[804,443],[868,443],[899,469],[948,485],[989,516],[987,572],[952,556],[945,627],
    [913,658],[821,651],[711,656],[631,642],[514,656],[364,653],[342,612],[330,543],[293,560]]
  relief(f,plaque,x,y+4.678,.26,2.256,.749,.051)
  for(const s of S)f.box(x+s*1.347,a-.423,.087,.216,.617,.186,stone)
}

function statueRecess(f,x,y,b,upper){
  const h=upper?2.308:2.101,r=b*.515
  f.box(x,y+h*.5,.028,b+.335,h+.157,.037,stone)
  scallop(f,x,y+h,b+.332,r+.194,.045,stone)
  const q=proof([108,1178,322,1186,308,1660,112,1661])
  surface(f,q,x,y,.195,b,h+r,(s,t)=>-.134*Math.sin(s*pi)*Math.sin(t*pi),r)
  // Keep the photographed half-dome hollow. The temporary cardboard
  // figures in VAL 686–687 are absent in the more recent exhibition view.
  for(const s of S){
    f.box(x+s*(b+.108)/2,y+h*.5,.191,.125,h+.092,.186,stone)
    f.box(x+s*(b+.203)/2,y+h*.5,.239,.038,h+.064,.111,pale)
    f.box(x+s*(b+.125)/2,y+h-.024,.22,.217,.136,.237,pale)
  }
  arc(f,x,y+h,.218,b,r,.097,.139,pale)
  arc(f,x,y+h,.189,b+.128,r+.078,.091,.147,stone)
  f.box(x,y-.074,.162,b+.291,.168,.312,pale)
  f.box(x,y+h+r+.021,.263,.227,.262,.148,stone)
  if(!upper){
    f.box(x,y+h+r+.496,.099,b+.071,.445,.227,stone)
    rim(f,x,y+h+r+.496,.234,b+.113,.508,.065,pale,.111)
    f.box(x,y+h+r+.761,.169,b+.252,.099,.302,stone)
    f.box(x,y-.166,.209,.397,.199,.182,stone)
    f.ball(x,y-.227,.261,.157,.108,.109,pale)
    for(const s of S)f.solid(x+s*.142,y-.134,.328,new T.TorusGeometry(.067,.022,5,9),pale)
  }
}
function order(f,x,base,cap,upper,flat=false){
  const H=cap-base,d=flat?.162:upper?.391:.492,R=flat?.278:upper?.291:.318
  if(flat)f.box(x,(base+cap)*.5,d*.5,R*2,H,d,stone)
  else{
    turning(f,x,base,d,[[R+.083,0],[R+.083,.102],[R+.056,.144],[R,.199],[R+.032,.233],[R,.277],
      [R-.046,H-.623],[R-.019,H-.581],[R+.009,H-.558],[R+.015,H-.511],[R+.026,H-.49],[R+.073,H-.123]],pale,20)
    if(!upper){
      // A small patch follows the cylindrical shaft through a half turn.
      const g=new T.PlaneGeometry(1,H-.97,18,3),p=g.attributes.position,uv=g.attributes.uv
      for(let j=0;j<p.count;j++){
        const t=(uv.getX(j)-.5)*pi,v=uv.getY(j),r=R+.006-v*.046
        p.setX(j,Math.sin(t)*r);p.setZ(j,Math.cos(t)*r)
        uv.setXY(j,(430+uv.getX(j)*73+24*(1-v))/1280,1-(1156+(1-v)*313)/1707)
      }
      g.computeVertexNormals()
      f.solid(x,base+.328+(H-.97)*.5,d,g,'pi-pilar')
    }
  }
  const D=d+(flat?.077:R)
  for(const [v,b,h,t,c]of [[-.031,2*R+.305,.087,D+.142,pale],[-.113,2*R+.216,.077,D+.068,stone],
    [-.517,2*R+.016,.073,D+.011,pale]]){
    f.box(x,cap+v,t/2,b,h,t,c)
  }
  f.box(x,cap-.285,d*.53,R*2+.056,.373,d+.08,stone)
  for(const s of S){
    const a=x+s*(R+.003),z=D+.047
    f.solid(a,cap-.262,z,new T.TorusGeometry(.116,.047,6,14),stone)
    f.solid(a,cap-.262,z+.048,new T.TorusGeometry(.068,.021,5,10),pale)
    f.ball(a,cap-.262,z+.068,.041,.039,.031,stone,7)
    f.ball(x+s*R*.413,cap-.358,z-.031,.066,.117,.064,stone)
    if(upper)for(let k=0;k<2;k++)f.ball(x+s*(.091+.103*k),cap-.28-.048*k,z+.044,.055,.111,.031,pale)
  }
  if(!upper)surface(f,capital,x,cap-.498,D+.057,R*1.431,.321)
}
function cupola(f){
  // The eight-sided drum sits over the crossing. DSM values climb from
  // 41–42 m at the parapet to 49 m at [642.5,-243], on the 2018 datum.
  const x=4.624,d=-14.542,y=-1.641,n=8,R=3.941
  const ring=(a,h,r,m)=>f.solid(x,y+a,d,new T.CylinderGeometry(r,r,h,n).rotateY(pi/8),m)
  ring(.132,.321,4.15,stone);ring(1.504,2.803,R,pale)
  ring(2.973,.154,4.08,stone);ring(3.107,.155,4.161,pale)
  for(let j=0;j<n;j++){
    const a=pi*j/4
    const slab=(t,k,v,b,h,s,m)=>{
      const [X,Z]=f.at(x+Math.sin(a)*t+Math.cos(a)*v,d+Math.cos(a)*t-Math.sin(a)*v)
      f.w.box(X,y+k,Z,b,h,s,m,f.yaw+a)
    }
    const t=R*Math.cos(pi/8)
    slab(t+.02,1.57,0,.957,1.636,.061,ink)
    for(const side of S){
      slab(t+.081,1.576,side*.546,.127,1.84,.206,stone)
      slab(t+.093,1.607,side*1.31,.21,2.611,.174,stone)
    }
    for(let k=0;k<3;k++)slab(t+.057,.9+.618*k,0,.924,.054,.052,walnut)
    slab(t+.042,1.58,0,.069,1.648,.081,walnut)
    slab(t+.106,2.435,0,1.317,.142,.261,stone)
  }
  const roof=new T.SphereGeometry(3.91,32,12,0,2*pi,0,pi/2).scale(1,.886,1)
  f.solid(x,y+3.15,d,roof,0xa5603c)
  for(let i=0;i<8;i++){
    const a=(i+.5)*pi/4
    const path=Array.from({length:9},(_,j)=>{
      const h=pi*j/16
      return [x+3.927*Math.sin(a)*Math.cos(h),y+3.157+3.476*Math.sin(h),d+3.927*Math.cos(a)*Math.cos(h)]
    })
    annaWire(f,path,.042,0xc68455,11)
  }
  f.column(x,y+6.676,d,.412,.469,.202,stone,12)
  f.ball(x,y+6.891,d,.167,.19,.171,0x73523a,8)
  f.box(x,y+7.167,d,.052,.582,.055,black)
  f.box(x,y+7.248,d,.382,.053,.054,black)
}
function pilarFront(f,o){
  const x=o.centre,L=f.L,y=f.grade(x),tier=y+7.726,top=-1.611
  // The shallow stair and pedestals share an apron, leaving a clear path
  // across the street while keeping the player off the ornamental bases.
  f.w.block(...f.at(x,.481),5.038,1.096,f.yaw)
  f.w.colliders.at(-1).pilar=true
  portal(f,o)
  for(const s of S){
    const a=x+s*2.041,xn=x+s*3.336,mid=x+s*4.313
    const g=Math.min(y,f.grade(x+s*5.48))
    f.box(mid,(y+1.552+g-.213)*.5,.104,2.481,1.765+y-g,.21,stone)
    f.box(mid,y+1.541,.173,2.545,.159,.345,stone)
    for(let k=0;k<4;k++)f.box(mid,y+.152+k*.335,.118,2.509,.326,.248,stone)
    f.box(a,(g+y+1.531)*.5-.08,.477,1.069,y-g+1.691,.978,stone)
    f.box(a,y+.095,.474,1.145,.337,1.043,old)
    f.box(a,y+1.525,.478,1.152,.131,1.067,pale)
    f.box(a,y+1.658,.479,1.027,.134,.982,stone)
    order(f,a,y+1.728,y+6.452,false)
    order(f,a,tier+.789,top-.756,true)
    for(const v of [4.542,5.212]){
      order(f,x+s*v,y+1.61,y+6.452,false,true)
      order(f,x+s*v,tier+.776,top-.77,true,true)
    }
    statueRecess(f,xn,y+2.577,1.109,false)
    statueRecess(f,xn,tier+1.82,1.117,true)
    f.box(x+s*1.324,tier+3.161,.146,.206,4.081,.276,pale)
    f.box(x+s*1.33,tier+4.883,.221,.357,.288,.412,stone)
    f.box(x+s*1.314,y+4.43,.119,.307,.695,.217,stone)
  }
  // The parapet, projecting centre and two side returns all have their
  // own shadow lines. The broad arched pediment is hollow underneath.
  for(const [a,b,d]of [[0,L,.362],[x-2.639,x+2.639,1.053],[.017,1.524,.504],[L-1.524,L-.017,.504]]){
    const u=(a+b)/2,h=b-a
    f.box(u,tier-.677,d*.421,h,1.26,d*.878,stone)
    for(const [v,k,m]of [[-1.244,.062,pale],[-1.089,.089,stone],[-.999,.057,pale],[-.73,.04,stone],[-.054,.112,old]])
      f.box(u,tier+v,d*.466,h+.038,k,d*.96,m)
    crown(f,a,b,tier-.077,d)
    f.box(u,tier+.692,.109,h,.873,.236,stone)
    f.box(u,tier+.849,.191,h+.058,.097,.394,pale)
    f.box(u,tier+.925,.167,h,.053,.342,old)
  }
  scallop(f,x,tier-.035,5.066,1.028,.321,stone)
  arc(f,x,tier-.031,.513,5.033,.966,.159,.916,pale,30)
  arc(f,x,tier-.032,.568,5.338,1.113,.141,1.114,stone,30)
  arc(f,x,tier-.037,.561,5.584,1.234,.064,1.181,old,30)
  // Rectangular upper light with four groups of square panes.
  const k=tier+1.189
  f.box(x,k+1.67,.034,2.437,3.334,.104,ink)
  surface(f,proof([561,297,690,329,716,499,563,464]),x,k,.097,2.239,3.278)
  rim(f,x,k+1.642,.157,2.353,3.32,.126,walnut,.113)
  for(let i=-2;i<=2;i++)f.bar(x+i*.377,k+1.65,.167,i?.028:.081,3.188,.067,walnut)
  for(let i=1;i<8;i++)f.bar(x,k+.411*i,.173,2.26,i===4?.092:.027,.043,walnut)
  glass(f.w,f,x,k,.207,2.272,3.289)
  for(const [a,b,h,d]of [[4.53,2.439,.158,.413],[4.811,2.934,.389,.314],[5.063,3.227,.157,.477],[5.19,3.364,.109,.596]])
    f.box(x,tier+a,d*.5,b,h,d,stone)
  crown(f,0,L,top,.574)
  crown(f,x-2.689,x+2.689,top,.961)
  f.box(x,top-.804,.142,L,.631,.332,stone)
  const s=new T.Shape().moveTo(-L*.494,-.074).lineTo(0,2.132).lineTo(L*.494,-.074).closePath()
  f.solid(x,top,-.67,new T.ExtrudeGeometry(s,{depth:.827,bevelEnabled:false}),stone)
  pediment(f,x,top-.018,L-.111,2.164,true,.407)
  arc(f,x,top+.051,.286,5.364,1.053,.123,.545,stone,24)
  arc(f,x,top+.051,.354,5.53,1.17,.104,.68,pale,24)
  cupola(f)
}

// Project individual pieces of existing sash glass rather than copying the
// contents of the whole façade onto the projecting gallery.
const panes=[
  ['mk-width',960,780,[782,312,822,307,822,391,781,399]],
  ['mk-corner',960,1330,[310,493,342,481,341,555,309,568]],
  ['mk-corner',960,1330,[630,314,693,358,693,442,631,412]]
]
function sash(f,x,y,b,h,c,shut=false,hood=true,sample=null){
  const mid=y+h/2
  f.bar(x,mid,.033,b+.085,h+.104,.079,ink)
  if(!shut||sample){
    surface(f,sample??panes[Math.abs(Math.floor(x+y))%3],x,y,.081,b,h)
    f.bar(x,mid,.118,.052,h,.051,c)
    f.bar(x,y+.672*h,.116,b,.052,.054,c)
    glass(f.w,f,x,y,.138,b,h)
  }else{
    const n=Math.min(17,Math.floor(h/.137))
    for(const s of S){
      const u=x+s*.244*b
      f.bar(u,mid,.087,b*.462,h,.073,c)
      rim(f,u,mid,.139,b*.436,h-.076,.055,c)
      for(let j=1;j<n;j++)f.bar(u,y+j*h/n,.131,b*.386,.021,.047,black)
      f.bar(u,y+h*.476,.146,b*.436,.101,.081,c)
    }
  }
  rim(f,x,mid,.128,b-.01,h-.014,.068,c,.056)
  f.box(x,y-.082,.118,b+.287,.123,.255,stone)
  if(hood){
    f.box(x,y+h+.091,.068,b+.267,.193,.182,stone)
    f.box(x,y+h+.231,.121,b+.457,.102,.274,pale)
    for(const s of S)f.box(x+s*(b+.139)*.5,mid,.079,.116,h+.218,.156,stone)
  }
}
function bracket(f,x,y,d){
  const p=new T.Shape().moveTo(0,0).lineTo(d,0).lineTo(d,-.143)
  p.bezierCurveTo(d-.014,-.306,.266,-.158,.251,-.502)
  p.lineTo(.184,-.613);p.lineTo(0,-.613);p.closePath()
  f.solid(x+.117,y,.012,new T.ExtrudeGeometry(p,{depth:.234,bevelEnabled:false,curveSegments:4}).rotateY(-pi/2),stone)
  f.box(x,y-.111,d*.484,.28,.069,d+.037,pale)
}
function gallery(f,x,y,b,c,option=''){
  const d=option==='broad'?1.019:.861,H=option==='broad'?2.741:2.535
  const n=b>3.33?5:b>2.5?4:3
  const knob=option==='yellow',lower=.734,cross=H-.709
  const B=b-.154,bay=B/n
  f.box(x,y-.094,d*.482,b+.129,.203,d+.062,stone)
  f.box(x,y+.015,d*.49,b+.166,.056,d+.119,pale)
  for(const a of [-.403,0,.403])bracket(f,x+b*a,y-.181,d-.049)
  f.bar(x,y+H*.493,d*.44,b-.092,H*.979,d*.89,0x232320)
  f.bar(x,y+.38,d*.501,b,.697,d,c)
  for(const s of S){
    const q=x+s*(b/2-.037)
    f.bar(q,y+H*.517,d*.5,.088,H-.108,.853*d,c)
    f.bar(q+s*.043,y+1.52,d*.482,.031,1.378,.611*d,0x334044)
    for(let j=0;j<4;j++)f.bar(q+s*.065,y+H*.492,d*(.057+.299*j),.054,H-.081,.054,c)
    for(const v of [.116,.698,.817,cross,H-.188])f.bar(q+s*.059,y+v,d*.498,.057,.072,d,c)
  }
  for(let j=0;j<3;j++){
    const len=j===1?B*.482:B*.222
    const u=x+(j-1)*B*.376
    rim(f,u,y+.371,d+.02,len,.407,.054,c,.049)
    f.bar(u,y+.363,d+.044,len-.123,.271,.053,c)
    f.bar(u,y+.219,d+.067,len-.131,.014,.012,option==='yellow'?honey:0x645c52)
  }
  if(!knob){
    surface(f,panes[Math.abs(Math.floor(x))%3],x,y+lower,d-.053,B,H-lower-.166)
    glass(f.w,f,x,y+lower,d+.003,B,H-lower-.166)
  }
  for(let j=0;j<=n;j++){
    const p=x-B/2+j*bay
    f.bar(p,y+H*.491,d+.032,j===0||j===n?.103:.071,H-.069,.081,c)
    if(j===n)break
    if(knob){
      f.bar(p+bay*.5,y+1.543,d-.021,bay-.039,1.624,.041,0xafaa99)
      for(let i=0;i<23;i++)f.bar(p+bay*.5,y+.863+i*.061,d+.018,bay-.069,.024,.025,0xdbd4ba)
    }
    f.bar(p+bay*.5,y+cross+.026,d+.061,bay,.028,.024,option==='yellow'?buff:c)
    if(j%2===0)f.bar(p+.082,y+1.196,d+.091,.013,.179,.016,brass)
  }
  for(const [v,t,z]of [[.106,.092,.099],[.694,.085,.149],[.771,.046,.137],[cross,.07,.104],[H-.18,.117,.128],[H-.063,.081,.186]])
    f.bar(x,y+v,d+.014,b+.084,t,z,c)
  f.bar(x,y+H-.022,d*.531,b+.272,.073,d+.259,0x493e32)
  if(knob)for(let j=0;j<23;j++)f.bar(x-b*.507+b*1.014*j/22,y+H+.027,d*.535,.064,.044,d+.27,0x827162)
}
function bowed(f,x,y,b,c){
  const r=.822,p=new T.Shape().moveTo(-b*.5,0)
  const rimAt=t=>[x-b*.5*Math.cos(t),.132+r*Math.sin(t)]
  for(let k=0;k<=18;k++){
    const [a,d]=rimAt(k*pi/18)
    p.lineTo(a-x,-d)
  }
  p.lineTo(b*.5,0);p.closePath()
  f.solid(x,y-.151,0,new T.ExtrudeGeometry(p,{depth:.158,bevelEnabled:false}).rotateX(-pi/2),stone)
  bracket(f,x,y-.146,.811)
  for(const h of [.067,.887,.968]){
    const path=Array.from({length:17},(_,j)=>{const [a,d]=rimAt(pi*j/16);return [a,y+h,d]})
    annaWire(f,path,h>.91?.033:.018,c,20)
  }
  for(let j=0;j<=14;j++){
    const q=j*pi/14,[a,d]=rimAt(q)
    f.bar(a,y+.493,d,.025,.967,.026,c)
    if(j===14)continue
    const [m,n]=rimAt(q+pi/28),[l,k]=rimAt(q+pi/14)
    annaWire(f,[[a,y+.729,d],[m,y+.862,n],[l,y+.729,k]],.012,c,5)
    annaWire(f,[[a,y+.192,d],[m,y+.103,n],[l,y+.192,k]],.012,c,5)
    if(j%2)f.ball(a,y+.511,d,.041,.081,.04,c,6)
  }
}
function numberTile(f,x,y,value){
  const key='Triq il-Punent '+value
  if(!f.w.mats[key]){
    const canvas=document.createElement('canvas')
    canvas.width=128;canvas.height=88
    const c=canvas.getContext('2d')
    c.fillStyle=value===50?'#855126':'#25272c';c.fillRect(0,0,128,88)
    if(value===50){c.fillStyle='#e8d196';c.fillRect(6,6,116,76)}
    c.fillStyle=value===50?'#322414':'#fcf3da';c.font='bold 65px Georgia'
    c.textAlign='center';c.textBaseline='middle';c.fillText(String(value),64,47)
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
    f.w.mats[key]=new T.MeshStandardMaterial({name:key,map,roughness:.647})
  }
  f.box(x,y,.147,.161,.111,.034,0x625643)
  f.solid(x,y,.166,new T.PlaneGeometry(.163,.113),f.w.mats[key])
}
function garage(f,o){
  const {centre:x,width:b,height:h,depth:d,col:c,r}=o,y=f.grade(x),H=h-r,z=-d+.085
  f.box(x,y+.031,-d/2,b,.119,d+.266,'paving')
  f.box(x,y+h*.5,z,b,h,.096,c)
  const top=new T.Shape().moveTo(-b*.5,h)
  for(let j=0;j<=22;j++){
    const t=pi*(1-j/22)
    top.lineTo(b*.5*Math.cos(t),H+r*Math.sin(t))
  }
  top.lineTo(b/2,h);top.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(top,{depth:d+.079,bevelEnabled:false}),stone)
  arc(f,x,y+H,.086,b,r,.129,.16,stone)
  for(let j=-5;j<6;j++)f.bar(x+j*b/12,y+H*.508,z+.057,.015,H-.069,.018,black)
  for(const s of S){
    f.bar(x+s*.034,y+h*.5,z+.062,.06,h-.086,.043,c)
    f.bar(x+s*(b/2+.085),y+H*.49,.056,.156,H+.033,.164,stone)
    f.ball(x+s*.121,y+1.047,z+.095,.039,.04,.033,black)
    for(const v of [.529,1.883])f.bar(x+s*b*.404,y+v,z+.084,b*.18,.061,.025,black)
    for(let i=0;i<4;i++)f.bar(x+s*.578,y+H-.168+i*.053,z+.078,.331,.026,.051,black)
  }
  if(c===red){
    f.bar(x,y+H-.046,z+.084,.327,.385,.043,black)
    rim(f,x,y+H-.046,z+.11,.337,.387,.043,c)
    for(const s of S)f.bar(x+s*.061,y+H-.043,z+.128,.019,.347,.01,grey)
  }
}
function westHouses(f,doors){
  const a=doors[0].centre,b=doors[1].centre,c=doors[2].centre,base=-13.329
  const seam=f.L/2
  for(let i=0;i<3;i++){
    const x=doors[i].centre,w=doors[i].width,g=f.grade(x)
    for(const s of S){
      const left=x+s*(w/2+.265)
      for(let j=0;j<9;j++){
        const h=(base-g-.248)/9
        f.box(left,g+(j+.5)*h,.062,.526,h-.017,.151,stone)
      }
    }
  }
  // In 2017 both carriage doors were green. The later DesignMT photograph
  // shows red paint on the door marked 50 and closed butter-coloured blinds.
  numberTile(f,a-1.542,f.grade(a)+1.646,50)
  numberTile(f,b+.874,f.grade(b)+1.393,51)
  numberTile(f,doors[4].centre+.733,f.grade(doors[4].centre)+1.547,54)
  f.box(seam/2,base-.244,.106,seam,.172,.246,stone)
  const floors=[base,-9.562,-5.774]
  for(const [i,y]of floors.entries()){
    const colours=i===0?[0xe6c072,black,0xcfcbb8]:i===1?[black,0x918978,ivory]:[0xc7af87,ivory,0xc5ac84]
    for(const [j,x]of [a,b,c].entries()){
      if(i%2===j%2)gallery(f,x,y,j===1?2.803:2.931,colours[j],!i&&!j?'yellow':'broad')
      else{
        sash(f,x,y+.063,1.187,2.306,ivory,!i)
        bowed(f,x,y,1.984,colours[j])
      }
    }
  }
  for(const x of [a,b,c])sash(f,x,-2.412,1.29,1.497,ivory,false,false)
  annaRail(f,5.48,-2.366,10.5,0x3a312d,.593)
  annaPipe(f,seam+.099,f.grade(seam)-.058,-.636-f.grade(seam),0x773a2c)
  for(const y of [-13.944,-9.965]){
    for(const x of [12.95,16.453])sash(f,x,y,1.049,y<-12?1.821:2.327,0x2c453a,true,false)
  }
  gallery(f,20.052,-10.019,2.826,0x1c322b)
  f.box(20.023,-11.585,.136,2.155,.113,.266,stone)
  f.solid(20.023,-11.101,.13,new T.CircleGeometry(.353,18),0xbb9a78)
  f.solid(20.023,-11.101,.149,new T.TorusGeometry(.345,.046,5,16),stone)
  for(const y of [-11.153,-7.283])annaWire(f,[[seam+.02,y,.133],[14.632,y-.095,.119],[18.421,y-.002,.102],[21.791,y-.211,.136]],.017,black)
  const q=seam+.439,g=f.grade(q)
  f.bar(q,g+2.956,.118,.231,.349,.17,ivory)
  annaWire(f,[[q,g+2.819,.152],[q+.235,g+2.563,.128],[q+.216,g+.27,.115]],.023,black)
}

// Along Marsamxett Road the recessed lower building at left of the
// Aragon row has two continuous rails. Short individual guards sit below.
function harbour(f,doors){
  for(const [i,x]of [1.674,4.802,7.872,11.289,14.443,17.564,20.687].entries()){
    const upper=water(i<3?[489,333,500,331,500,353,488,356]:[587,317,601,315,600,344,587,345])
    const lower=water([490,388,505,386,505,406,490,407])
    sash(f,x,-15.11,1.203,2.611,0x9d8a69,false,true,upper)
    sash(f,x,-19.033,1.279,2.389,linen,false,true,lower)
    annaRail(f,x,-19.062,1.556,black,.321)
    f.box(x,-12.231,.155,1.74,.093,.367,pale)
    if(!doors.some(o=>Math.abs(x-o.centre)<.8))annaGrate(f,x,f.grade(x)+1.12,1.192,1.874)
  }
  for(const [a,b,n]of [[.434,9.168,7],[10.027,21.961,9]]){
    annaRail(f,(a+b)/2,-15.126,b-a,black,.961)
    for(let j=0;j<n;j++)bracket(f,a+.236+(b-a-.472)*j/(n-1),-15.324,.907)
  }
  for(const x of [.191,9.618,f.L-.247]){
    const y=f.grade(x)
    f.box(x,(-10.5+y)/2,.061,.423,-10.203-y,.147,stone)
    for(let i=0;i<8;i++)f.box(x,y+.235+i*.432,.106,.448,.418,.213,stone)
  }
  f.box(f.L/2,-11.95,.101,f.L,.109,.238,stone)
  f.box(f.L/2,-15.531,.079,f.L,.147,.199,pale)
  f.box(f.L/2,-19.589,.064,f.L,.098,.187,stone)
  annaPipe(f,9.992,f.grade(9.992),-10.46-f.grade(9.992),0x7b6c5a)
}
function seawardEnd(f){
  const T=-5.461
  for(const x of [2.316,5.978,9.402]){
    if(x===5.978)annaGrate(f,x,f.grade(x)+1.393,1.156,1.407)
    for(const [j,y]of [-19.656,-15.562,-11.556].entries()){
      if(x===9.402&&j===2)gallery(f,x,y,2.909,sea)
      else{
        sash(f,x,y+.219,1.156,2.25,j===2?teal:green,true,j!==2)
        if(x===5.978&&j===1)annaRail(f,x,y,2.381,0x384246,.629)
      }
    }
    if(x<7)annaGrate(f,x,T-2.14,.887,.962)
  }
  f.box(f.L-.074,-14.747,.062,.431,18.482,.158,pale)
  annaPipe(f,4.39,f.grade(4.39),-6.017-f.grade(4.39),grey)
}
// On the transverse street, the two fronts descend in opposite local
// directions. Project floor bands independently of the ground at each sill.
// G closed gallery, O open ironwork, S shutter, W sash and Q barred light.
function wallBand(f,a,b,y,h,d,t,c,doors){
  let start=a
  for(const o of doors){
    const l=Math.max(a,o.centre-o.width/2-.145),r=Math.min(b,o.centre+o.width/2+.145)
    if(l>=r||y-h/2>f.grade(o.centre)+o.height+.157)continue
    if(l>start+.016)f.box((start+l)/2,y,d,l-start,h,t,c)
    start=r
  }
  if(start<b-.016)f.box((start+b)/2,y,d,b-start,h,t,c)
}
function house(f,a,b,T,cols,style,doors,levels,paint=green){
  const n=cols.length,v=(a+b)/2
  const low=Math.min(f.grade(a),f.grade(b))
  if(a>.18&&!doors.some(o=>Math.abs(o.centre-a)<o.width/2+.23))annaPipe(f,a+.066,f.grade(a)-.081,T-f.grade(a)-.303,style===1?rust:0x71614e)
  const first=Math.max(levels[0],Math.max(f.grade(a),f.grade(b),f.grade(v))+3.803)
  while(levels.length>1&&T-first<3.087+3.214*(levels.length-1))levels=levels.slice(0,-1)
  if(first>levels[0]+.01){
    const interval=Math.min(4.019,(T-first-3.148)/Math.max(1,levels.length-1))
    levels=levels.map((_,i)=>first+i*interval)
  }
  wallBand(f,a,b,low+.206,.811,.056,.132,style===3?old:stone,doors)
  if(style!==2)wallBand(f,a,b,first-.52,.135,.088,.19,stone,doors)
  if((style===1||style===4)&&!doors.some(o=>Math.abs(o.centre-b)<o.width/2+.668)){
    const x=b-.274
    for(let j=0;j<Math.floor((T-low-.276)/.503);j++){
      f.box(x,low+.237+j*.503,.082,j%2?.512:.354,.486,.178,pale)
    }
  }
  for(const [i,[x,pattern]]of cols.entries()){
    const g=f.grade(x)
    if(!doors.some(o=>Math.abs(o.centre-x)<1.309)&&levels[0]-g>2.76)
      annaGrate(f,x,g+1.071,style===2?.842:1.028,1.261)
    for(const [j,y]of levels.entries()){
      const kind=pattern[j]
      if(!kind||kind==='-'||y<g+2.892||y>T-1.438)continue
      const colour=(j===1&&style===3)?ivory:paint
      const b0=style===2?1.044:1.167,h=Math.min(kind==='S'?1.872:2.198,T-y-.738)
      if(kind==='G'&&T-y>3.084){
        gallery(f,x,y,Math.min((b-a)/n-.364,style===3?2.688:2.459),colour)
      }else if(kind==='Q')annaGrate(f,x,y+.176,.942,Math.min(1.327,h))
      else{
        sash(f,x,y+.123,b0,h,colour,kind==='S',style!==2)
        if(kind==='O')annaRail(f,x,y,style===4?2.508:1.911,black,style===2?.406:.732)
      }
    }
  }
}
function christopherWest(f,doors){
  house(f,0,16.161,-5.326,[[2.079,'SSW'],[6.886,'WSO'],[9.504,'SWQ'],[12.291,'SGW']],2,doors,[-14.969,-11.344,-8.001],green)
  house(f,16.161,24.241,-3.519,[[17.581,'WGO'],[20.589,'OSW']],1,doors,[-15.61,-11.586,-7.48],0x494b41)
  house(f,24.241,32.321,-.787,[[25.683,'OGOW'],[30.299,'WGGS']],3,doors,[-16.725,-12.87,-8.924,-4.963],0x815939)
  house(f,32.321,40.403,-4.534,[[34.832,'WSW'],[39.003,'GGO']],4,doors,[-17.281,-13.116,-9.139],0x526051)
  house(f,40.403,f.L,-9.957,[[44.356,'SS'],[48.269,'WO'],[51.172,'WW'],[54.281,'SS']],2,doors,[-17.942,-14.338],0x706b4c)
  for(let j=0;j<4;j++)f.box(42.12+j*3.415,-13.973,.096,.251,.232,.246,pale)
  annaWire(f,[[.511,-14.808,.129],[11,-15.72,.165],[23.99,-16.113,.137],[38.26,-17.89,.146],[55.976,-18.683,.151]],.021,ink,19)
}
function christopherEast(f,doors){
  house(f,0,8.417,-5.461,[[2.246,'WOGS'],[6.532,'SSWQ']],1,doors,[-19.782,-15.533,-11.556,-7.699],sea)
  house(f,8.417,16.832,-3.008,[[10.81,'SSWS'],[14.66,'OGGW']],4,doors,[-18.738,-14.688,-10.767,-6.711],0x9f744d)
  house(f,16.832,25.251,-1.965,[[18.554,'WOOW'],[22.877,'SWGW']],1,doors,[-17.884,-13.983,-9.89,-5.931],0x434c40)
  house(f,25.251,37.879,-1.731,[[28.912,'SGGO'],[32.974,'WOSW'],[36.263,'WSWS']],3,doors,[-17.593,-13.623,-9.608,-5.966],0x85593e)
  house(f,37.879,46.294,-.793,[[38.91,'WGGW'],[42.841,'SOSQ']],4,doors,[-17.028,-13.197,-9.276,-5.445],0x435b59)
  house(f,46.294,f.L,-3.588,[[48.421,'WSS'],[51.986,'GGO']],1,doors,[-15.48,-11.363,-7.337],grey)
  annaWire(f,[[.242,-18.27,.179],[14.11,-17.574,.137],[28.04,-16.754,.158],[43.53,-15.527,.146],[54.468,-14.716,.128]],.017,black,18)
}
function westRow(f,id,doors){
  if(id===michael){
    house(f,0,8.668,-3.588,[[2.168,'WGO'],[6.633,'GGO']],4,doors,[-15.234,-11.574,-7.961],0x836140)
    house(f,8.668,f.L,-6.716,[[10.713,'GGW'],[15.307,'WOW']],3,doors,[-16.673,-13.116,-9.852],0x79333b)
    return
  }
  house(f,0,11.558,-2.689,[[1.987,'WSWG'],[5.776,'OGGO'],[9.645,'WSSW']],3,doors,[-18.343,-14.356,-10.294,-6.185],0x893d3e)
  house(f,11.558,19.268,-9.932,[[13.486,'SG'],[17.272,'WO']],1,doors,[-19.166,-15.362],0x4c4d3a)
  house(f,19.268,f.L,-12.678,[[20.967,'SS'],[25.046,'WO'],[28.987,'WW'],[32.82,'SW'],[36.845,'OW'],[40.605,'SS']],2,doors,[-20.413,-16.76],0x57533f)
  for(const x of [23.156,30.826,38.552]){
    const y=f.grade(x)+3.14
    f.box(x,y,.124,2.009,.193,.301,stone)
    f.box(x,y+.136,.15,2.172,.087,.337,pale)
  }
}
function helpLane(f,doors){
  // VAL 698 and 1453 look back up this very narrow lane. The palace wall
  // opposite is almost bare. Brackets survive without a floor deck here.
  for(const [a,b,T,xs]of [
    [0,12.471,-.638,[3.19,8.823]],[12.471,20.788,2.421,[14.776,18.958]],
    [20.788,29.103,-1.251,[24.981,27.144]],[29.103,41.58,-8.122,[32.756,36.314,39.284]],
    [41.58,54.051,-7.044,[43.047,46.638,52.923]],[54.051,f.L,-3.676,[56.065,60.742,64.49]]]){
    const mid=(a+b)/2,g=f.grade(mid),Y=g+4.035
    wallBand(f,a,b,Y-.155,.226,.068,.158,old,doors)
    annaPipe(f,a+.291,f.grade(a)-.1,T-f.grade(a)-.331,a>42?0x653a2b:grey)
    for(const [j,x]of xs.entries()){
      if(x>62)continue
      const y=f.grade(x)
      if(!doors.some(o=>Math.abs(o.centre-x)<1))annaGrate(f,x,y+1.952,.668,.949)
      for(let k=0;k<3;k++){
        const v=T-3.316-k*3.635
        if(v<Y+.16)break
        if((j+k)%3===1)annaGrate(f,x,v,.857,1.256)
        else sash(f,x,v,.981,1.683,0x424a45,(j+k)%2===0,false)
      }
      if(x>35&&x<54)bracket(f,x,Y-.324,.598)
    }
  }
  for(const x of [42.101,54.79])f.box(x,f.grade(x)+3.161,.09,.22,.346,.28,pale)
  f.box(f.L-.217,-12.03,.07,.423,16.666,.144,stone)
  annaWire(f,[[29.98,-13.775,.083],[42.39,-15.19,.105],[54.68,-16.646,.095],[66.34,-17.863,.121]],.017,black,17)
}
function aidCorner(f){
  // VAL 702 and 1456: one carved upper hood and one small iron balcony,
  // with an exposed centre drain on the end seen above the palace wall.
  annaPipe(f,13.87,f.grade(13.87),-4.085-f.grade(13.87),rust)
  for(const x of [4.343,10.414,16.22]){
    sash(f,x,-16.614,1.112,2.353,0x475042,true)
    sash(f,x,-12.734,1.071,2.133,olive,true,false)
  }
  const x=10.414
  sash(f,x,-8.407,1.31,2.813,0x424546,false)
  pediment(f,x,-5.265,1.946,.327,false)
  for(const s of S)f.box(x+s*.796,-5.59,.129,.209,.248,.247,pale)
  sash(f,4.343,-8.271,1.216,2.686,green,false)
  annaRail(f,4.343,-8.277,1.588,black,.533)
  for(const s of S)bracket(f,4.343+s*.54,-8.479,.589)
  annaGrate(f,16.22,-7.877,.78,1.161)
}
function blindWall(f,id,e){
  if(id===jog){
    // The short turn between Eagle Street's two already-built walls.
    const y=f.grade(.96)
    annaPipe(f,.347,y+.012,-4.073-y,0x5b534a)
    for(let j=0;j<9;j++)f.box(f.L-.225,y+.216+j*.425,.062,j%2?.425:.302,.416,.145,stone)
    f.bar(.783,y+2.849,.123,.252,.289,.152,0xafa79a)
    annaWire(f,[[.433,y+3.521,.209],[.494,y+2.984,.204],[.783,y+3.009,.194]],.018,black)
  }else if(id===east){
    f.box(f.L/2,-19.571,.077,f.L,.157,.239,pale)
    for(const x of e===1?[2.276,5.615,9.653,13.092]:[1.926]){
      sash(f,x,-16.614,1.109,2.129,olive,true)
      if(e===1)annaGrate(f,x,-20.19,.918,1.225)
    }
    annaPipe(f,.328,-25.593,12.365,grey)
  }else if(id===church&&e===2){
    for(const x of [2.214,5.605,8.998])annaGrate(f,x,-6.831,.842,1.52)
  }else if(id===paired&&(e===1||e===7)){
    for(const x of e===7?[2.471,7.146,12.07]:[2.06,5.889]){
      annaGrate(f,x,-16.57,.862,1.113)
      if(e===7)sash(f,x,-13.789,.96,1.818,green,true,false)
    }
  }
}

export function pilar(w,face,id,e,bays,piece){
  const plan=rows.get(id*100+e)
  if(!plan)return false
  const bar=(x,y,d,b,h,t,c,a=0,p=0)=>piece&&!p&&typeof c==='number'?
    piece(face,x,y,d,b,h,t,c,Math.min(h,b)<.073,a):face.box(x,y,d,b,h,t,c,a,p)
  const f={...face,bar,w}
  const {cuts}=plan
  if(id===church&&!e){pilarFront(f,cuts[0]);return true}
  let start=0
  if(!(id===church&&e!==2)&&!(id===paired&&e===3)){
    for(const [end,top]of plan.heights){
      const next=f.L*Math.min(end,bays.length)/bays.length
      if(next>start)crown(f,start,next,top,id===aid?.289:.347)
      start=next
    }
  }
  for(const o of cuts){
    if(o.kind==='garage')garage(f,o)
    else annaDoor(f,o,o.col,o.r,id===aid&&e===0)
  }
  if(id===paired&&e===4)westHouses(f,cuts)
  else if(id===paired&&e===5)christopherWest(f,cuts)
  else if(id===paired&&e===6)harbour(f,cuts)
  else if(id===michael&&!e||id===east&&!e)westRow(f,id,cuts)
  else if(id===michael&&e===2)seawardEnd(f)
  else if(id===michael&&e===3)christopherEast(f,cuts)
  else if(id===aid&&!e)helpLane(f,cuts)
  else if(id===aid&&e===1)aidCorner(f)
  else blindWall(f,id,e)
  return true
}
