import * as T from 'three'
import {surface,glass} from './storefront.js'
import {frame,balcony,light,casement} from './theatreStreet.js'
import {gallery,entry,lines,lintel,sash,kerb,rainpipe,consoleStone,house,returns} from './christopher.js'

const pale='light',stone='stone',dark='dark',iron=0x292928,ink=0x1e2423,cream=0xe1d3b3
const fern=0x235343,merlot=0x702732,honey=0xc69e55,spruce=0x243e37,clay=0x8a503b
const cabinet=0x554637,linen=0xe8e3d5,blue=0x2d3a65,bronze=0x83623c,S=[-1,1]
const corner=730425514,mid=730425513,lower=730425523
const cross=points=>['ro-crossing',630,514,points]
const windowPane=cross([416,106,427,107,428,122,416,123])
const grocery=cross([471,313,505,314,501,368,477,369])
const streetPlate=['ju-east',344,516,[93,246,110,242,110,256,93,260]]
const louvers=['ju-base',516,387,[91,30,125,20,126,120,91,129]]
const oldGrille=['ju-base',516,387,[93,221,119,221,119,267,94,267]]
const rail=['br-gates',351,470,[48,135,98,153,99,192,48,175]]
const pavement='paving'

// On the two clipped corners, use the 2019 and 2022 photographs as
// transverse sections. Front and back share a narrow stone profile at
// the silhouette. No rectangular picture plane behind the figures.
function sculpture(f,y,key,rows,scale,thickness,origin){
  const pos=[],uv=[],ix=[],cols=18
  for(const [v,left,right,weight=1] of rows){
    const center=(left+right)/2,r=(right-left)/2
    for(let i=0;i<=cols;i++){
      const a=2*Math.PI*i/cols,x=center-r*Math.cos(a)
      pos.push((x-origin)*scale,(rows[0][0]-v)*scale,thickness*Math.sin(a)*weight)
      uv.push(x/328,1-v/438)
      if(v!==rows[0][0]&&i){
        const k=pos.length/3-1,b=k-cols-1
        ix.push(b-1,b,k,k,k-1,b-1)
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ix);g.computeVertexNormals()
  f.solid(0,y,.352,g,key)
}
function roundSign(f,u,v,d){
  f.solid(u,v,d,new T.CylinderGeometry(.264,.264,.085,24).rotateX(Math.PI/2),iron)
  f.solid(u,v,d+.051,new T.CylinderGeometry(.246,.246,.03,24).rotateX(Math.PI/2),0xb12522)
  f.box(u,v,d+.071,.357,.084,.015,linen)
}
function campusCorner(w,front,f,upper){
  const u=upper?f.L:0,base=f.grade(u),[x,z]=f.at(u),side=upper?-1:1
  const fac=front([x-side*.707,z+.707],[x+side*.707,z-.707]).slice(.99985,1.9997)
  const y=base+(upper?3.248:3.057)
  // The white column runs all the way down to St Paul Street. At the
  // other end there is a chamfer and an iron rail above the string course.
  fac.column(0,base+(y-base)/2-.16,.095,.373,.399,y-base+.32,upper?stone:0xc8c5bc,upper?8:20)
  for(const [h,a,b,l]of [[-.374,.437,.371,.15],[-.258,.491,.418,.103],[-.143,.553,.499,.131],[-.039,.527,.559,.081]])
    fac.column(0,y+h,.093,a,b,l,pale,upper?8:20)
  if(upper){
    sculpture(fac,y,'ju-xavier',[[331,124,210],[312,124,212],[268,131,212],[208,141,214],[191,141,234],
      [169,154,229],[150,157,218],[142,137,220],[124,130,223],[108,138,216],[94,165,194,.74],
      [85,165,189,.58],[69,169,189,.45],[63,178,182,.01]],.00728,.22,177)
    sculpture(fac,y+1.336,'ju-xavier',[[148,117,152],[139,111,150],[127,110,130],[103,110,124],[86,104,118],[75,107,109]],.00728,.061,177)
    for(let j=-2;j<=2;j++)fac.solid(.139*j,y+.104,.531,new T.TorusGeometry(.071,.008,5,14),iron)
    roundSign(fac,0,y-.63,.506)
    fac.box(0,y-1.015,.546,.68,.152,.04,0xcfac4f)
    surface(fac,['ju-east',344,516,[111,307,145,301,145,313,111,317]],0,y-1.084,.571,.668,.144)
    f.box(u-1.284,y+.338,.135,1.036,.451,.193,pale)
    surface(f,streetPlate,u-1.284,y+.132,.235,.97,.427)
  }else{
    sculpture(fac,y,'ju-kostka',[[306,145,222],[276,144,218],[223,145,214],[176,141,213],
      [156,139,219],[146,142,237],[133,146,227],[108,143,219],[92,154,209],[83,175,199,.6],
      [68,172,204,.51],[55,177,198,.39],[50,184,193,.01]],.00744,.238,181)
    sculpture(fac,y+1.526,'ju-kostka',[[101,143,176],[84,141,167],[74,140,164],[66,144,159],[63,150,153]],.00744,.076,182)
    roundSign(f,1.075,base+3.627,.227)
  }
  w.block(...fac.at(0,.23),.852,.752,fac.yaw)
}
export function campusLane(w,f,front,piece){
  campusCorner(w,front,f,false);campusCorner(w,front,f,true)
  for(let i=0;i<11;i++){
    const u=3.066+i*4.544,y=f.grade(u)
    f.box(u,y+1.269,.068,.819,1.131,.104,iron)
    surface(f,oldGrille,u,y+.741,.137,.783,1.051)
    for(let k=-3;k<=3;k++)piece(f,u+k*.112,y+1.268,.167,.025,1.105,.033,iron,true)
    f.box(u,1.156,.106,1.79,.203,.296,pale)
    f.box(u,1.256,.147,1.91,.109,.339,stone)
    surface(f,louvers,u,1.342,.106,1.309,2.363)
    frame(f,u,2.52,.146,1.396,2.494,.082,0x383938)
    f.box(u,2.52,.177,.066,2.409,.093,0x393738)
    for(const offset of [.596,1.189,1.784])f.box(u,1.347+offset,.148,1.265,.05,.047,ink)
  }
  for(const end of [0,f.L-5.548]){
    f.box(end+2.774,.118,.108,5.548,.159,.256,stone)
    f.box(end+2.774,.273,.184,5.548,.138,.367,pale)
  }
  lines(f,.672,f.L-.482,7.919)
  rainpipe(f,13.078,15.123)
}


// Looking back at Republic from St Frederick in VAL 1148. A pair of
// shallow iron grilles, a pale bay on long brackets and a blue-over-red
// stack distinguish the first 23 metres from the near-black end bays.
export const laneDoors=[
  [1.492,1.29,.69,3.03],[4.26,1.416,.728,3.087],[6.07,1.267,.402,2.96],
  [8.113,1.342,.717,3.068],[13.118,1.242,.919,2.703],[17.473,1.507,.664,3.15],
  [21.797,1.655,1.249,3.408],[25.483,1.247,.735,2.88],[29.913,1.419,.958,3.229],
  [34.38,1.485,.591,3.042],[38.593,1.675,.641,3.119],[44.18,1.297,.899,3.424]
]
function juliet(f,x,y){
  f.column(x,y-.106,.055,.669,.411,.204,stone,14)
  f.column(x,y-.288,.055,.4,.188,.168,pale,14)
  for(const [v,r] of [[.03,.603],[.89,.612],[.965,.621]]){
    f.solid(x,y+v,.06,new T.TorusGeometry(r,.023,4,20,Math.PI).rotateX(Math.PI/2),iron)
  }
  for(let j=-5;j<=5;j++){
    const a=j*.264,u=x+.594*Math.sin(a),d=.058+.594*Math.cos(a)
    f.column(u,y+.494,d,.017,.017,.919,iron,6)
    if(j%2===0)for(const h of [.251,.734])
      f.solid(u,y+h,d,new T.TorusGeometry(.109,.013,4,10).scale(.787,1.425,1).rotateY(a),iron)
  }
}
export function spinolaLane(w,f,top){
  for(const [i,door]of laneDoors.entries()){
    const x=door[0],y=f.grade(x)
    entry(f,door,[cabinet,0x6e6960,0x44443f,0x716957,iron,merlot,ink,fern,ink,cabinet,spruce,ink][i],i!==2&&i!==4)
    if(i===1||i===3){
      const inner=f.inset(door[2]-.172)
      const shape=new T.CircleGeometry(.544,16,0,Math.PI).scale(1,.8,1)
      inner.solid(x,y+2.54,.127,shape,iron)
      for(let k=-4;k<=4;k++)inner.box(x+k*.098,y+2.673,.139,.023,.297,.035,bronze)
      casement(w,f,x,y+3.692,1.143,2.298,cabinet)
      juliet(f,x,y+3.686)
    }
  }
  for(const [i,x]of [2.413,5.735,9.17,12.514,16.884,21.945,25.818,29.901,34.042,38.578,44.206].entries()){
    const y=f.grade(x)
    if(i<3)sash(w,f,x,y+7.828,cabinet,i===2,1.08,2.078)
    sash(w,f,x,top-3.644,i<4?cabinet:ink,i===6,1.135,2.056)
    if(i!==4&&i!==9)sash(w,f,x,top-7.722,i%2?spruce:cabinet,i===8)
  }
  for(const [x,c,m,b,d]of [[12.471,honey,null,2.783,1.011],[16.868,merlot,blue,2.526,.927],
    [21.82,0x656458,spruce,2.747,.932],[25.692,spruce,null,2.339,.831],
    [30.123,ink,0x475149,2.79,1.052],[38.597,fern,ink,2.821,1.02],[44.224,ink,ink,3.075,.994]]){
    const y=f.grade(x)+4.693
    gallery(w,f,x,y,b,2.667,c,4,d)
    if(m)gallery(w,f,x,y+3.876,b,2.625,m,4,d+.044)
    else sash(w,f,x,y+4.211,c,true)
  }
  for(const x of [10.43,15.091,23.857,27.834,32.125,36.441,41.153]){
    const y=f.grade(x)
    surface(f,rail,x,y+.879,.097,.755,1.156)
    frame(f,x,y+1.463,.139,.869,1.267,.074,dark)
    for(let j=-2;j<=2;j++)f.box(x+j*.138,y+1.477,.183,.031,1.17,.043,iron)
  }
  for(const x of [33.985,41.081]){
    const y=f.grade(x)
    casement(w,f,x,y+4.144,1.29,2.292,spruce)
    balcony(f,x,y+4.119,1.982,.837,iron)
  }
  for(const x of [.296,10.185,15.242,23.714,32.347,40.722])rainpipe(f,x,top-.56)
  for(const x of [5.69,19.751,32.62,42.842])light(w,f,x,f.grade(x)+3.83,.742)
  for(const [a,b,h] of [[.12,10.25,3.346],[10.25,15.027,3.921],[15.027,23.392,3.664],[23.392,40.913,3.71],[40.913,f.L,3.483]]){
    lines(f,a,b,h)
    f.box((a+b)/2,top-.657,.106,b-a,.211,.227,stone)
    lintel(f,(a+b)/2,top-.224,b-a,.381)
  }
  surface(f,['br-street',470,313,[123,101,342,99,343,198,123,201]],f.L-.762,f.grade(f.L)+2.958,.095,1.08,.467)
}
const apertures={
  [corner]:[[2.662,2.38,2.79,3.604],[7.611,1.862,.882,3.522],[11.071,1.47,.895,3.162]],
  [mid]:[[1.711,1.52,.83,3.182],[5.891,1.936,1.058,3.618],[10.492,1.657,1.112,3.078]],
  [lower]:[[2.057,1.31,.747,2.942],[5.553,2.131,1.057,3.384],[10.398,1.521,.509,3.078],
    [14.603,1.57,1.181,3.354],[18.62,1.456,.705,2.914],[23.638,1.28,.843,3.123]]
}
const edgeOf=id=>id===corner?6:id===mid?2:id===lower?4:-1
export function laneCuts(id,edge){
  if(edge===edgeOf(id))return apertures[id].map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
function market(w,f){
  const aperture=apertures[corner][0],[u,b,d,h]=aperture,y=returns(f,aperture)
  f.box(u,y+1.723,-d+.06,b,3.566,.083,ink)
  surface(f,grocery,u,y+.127,.139-d,b-.079,3.201)
  for(let j=0;j<4;j++){
    const a=y+.24+j*.472
    f.box(u,a,-d+.513,b-.035,.083,.763,cabinet)
    for(let k=0;k<11;k++){
      const x=u+(k-5)*.182
      f.column(x,a+.166,-d+.788,.057,.067,.251,[0x91794d,0x8e533f,fern,cream][(j+k)%4],7)
      f.column(x,a+.298,-d+.788,.031,.042,.058,iron,7)
    }
  }
  for(const s of S){
    f.box(u+s*1.14,y+1.832,-.416,.124,3.558,.813,fern)
    f.box(u+s*.79,y+1.436,.071,.761,2.79,.081,spruce)
    for(let i=0;i<3;i++)for(let j=-1;j<=1;j++)
      f.box(u+s*.79+j*.208,y+.991+i*.557,.121,.152,.453,.041,[linen,cream,0xb99665,merlot][(i+j+2)%4])
    glass(w,f,u+s*.791,y+.606,.153,.655,1.664)
  }
  f.box(u,y+2.968,.098,2.587,.355,.232,merlot)
  surface(f,cross([469,308,516,310,513,316,470,314]),u,y+2.837,.222,2.461,.287)
  f.box(u,y+3.464,.051,2.39,.621,.106,ink)
  for(let i=-7;i<=7;i++)f.box(u+i*.145,y+3.464,.14,.026,.591,.033,iron)
  lintel(f,u,y+3.857,2.848,.302)
  light(w,f,u+1.535,y+3.025,.491)
}
function crates(w,f,u,y){
  for(let i=0;i<4;i++){
    const a=u+(i-1.5)*.492
    for(let j=0;j<2;j++){
      const v=y+.434+j*.402,d=.967-j*.476
      f.box(a,v,d,.472,.26,.468,i%2===0?0x19543f:0x32583c)
      for(let k=-2;k<=2;k++)f.box(a+.082*k,v,d+.236,.036,.169,.016,ink)
      for(let h=-1;h<=1;h++)for(let k=-1;k<=1;k++){
        const size=.065+((k+h+i+3)%3)*.011
        f.ball(a+h*.131,v+.161,d+k*.127,size,size*.865,size,[0xb94926,0xb5742b,0x809339,0xbd8626][(i+j*2)%4],6)
      }
    }
    f.box(a,y+.148,.981,.441,.391,.399,fern)
    f.box(a,y+.303,.501,.436,.741,.404,ink)
  }
  for(let i=0;i<13;i++)f.box(u+(i-6)*.197,y+2.933,.77,.199,.062,1.863,i%2?0x408785:linen,0,.309)
  for(const s of S)f.box(u+s*1.231,y+2.688,1.592,.035,.071,.086,iron)
  w.block(...f.at(u,.694),2.001,1.148,f.yaw)
}


// A continuous yellow gallery turns from St Christopher into Merchants.
// Treat the bend as its own four glazed facets with radial consoles.
function goldenBow(w,f,front){
  const y=f.grade(.139)+10.142,b=7.716,h=2.887
  const [x,z]=f.at(0)
  const start=front([x+2.161,z-.021],[x,z])
  const path=[start,...Array.from({length:4},(_,j)=>{
    const point=i=>[x-.99*Math.sin(i*Math.PI/8),z-.99*Math.cos(i*Math.PI/8)]
    return front(point(j),point(j+1))
  }),f.slice(0,b)]
  for(const [i,p] of path.entries()){
    const q=i===0||i===5?.99:0,u=p.L*.5,m=i>0&&i<5?1:Math.round(p.L/.685)
    const inner=i>0&&i<5?.678:.98
    p.box(u,y-.167,q-inner/2,p.L+.064,.287,inner+.144,stone)
    p.box(u,y-.025,q-inner/2,p.L+.083,.083,inner+.187,pale)
    p.box(u,y+.347,q-inner/2,p.L+.043,.722,inner,honey)
    p.box(u,y+1.694,q-.115,p.L+.059,1.961,.169,ink)
    p.box(u,y+h,q-inner/2,p.L+.107,.126,inner+.183,clay)
    for(let j=0;j<m;j++){
      const a=p.L*(j+.5)/m,bay=p.L/m
      surface(p,windowPane,a,y+.737,q-.022,bay,1.911)
      glass(w,p,a,y+.754,q+.037,bay-.019,1.934)
      for(const s of S)p.box(a+s*bay/2,y+h/2,q+.052,.059,h,.107,honey)
      frame(p,a,y+.383,q+.055,bay-.129,.466,.04,0xe0ba73)
      if((i===5&&j%2===0)||(i===0&&j===1))consoleStone(p,a,y-.276,1.051)
    }
    for(const [v,t] of [[.066,.115],[.68,.138],[2.108,.098],[2.675,.152],[2.796,.105]])
      p.box(u,y+v,q+.068,p.L+.057,t,.174,honey)
    if(i===2||i===4)consoleStone(p.inset(.936),u,y-.274,1.051)
    if(i===5)p.box(b,y+1.382,.548,.132,2.772,1.118,honey)
    if(i===0)p.box(0,y+1.382,.548,.132,2.772,1.118,honey)
  }
}
function quoins(f,cornerX,sign){
  const low=f.grade(cornerX)
  for(let i=0;i<21;i++){
    const b=i%2===0?.872:.751
    f.box(cornerX+sign*(b/2-.138),low+.154+i*.409,.107,b,.384,.271,stone)
  }
  for(const [a,t,d,b]of [[.291,.308,.442,1.011],[8.537,.261,.379,.891],[8.723,.139,.446,.986],[8.886,.151,.586,1.062],[9.073,.194,.671,1.154]])
    f.box(cornerX+sign*(b/2-.178),low+a,d/2,b,t,d,pale)
}
function crown(f,x,y,b){
  for(const s of S)f.box(x+s*b*.436,y-1.136,.123,.137,2.461,.208,pale)
  f.box(x,y+.114,.119,b+.169,.188,.259,pale)
  f.solid(x,y+.33,.139,new T.TorusGeometry(.325,.081,5,18),stone)
  for(const s of S){
    f.solid(x+s*.345,y+.428,.161,new T.TorusGeometry(.181,.042,5,15),pale)
    f.box(x+s*.493,y+.237,.171,.08,.242,.117,pale,0)
  }
}
export function harbourHouses(w,f,id,edge,bays,front){
  if(id===corner&&edge===5){
    const x=f.L-2.272,y=f.grade(x)
    quoins(f,f.L,-1)
    crates(w,f,f.L-3.643,y)
    for(const v of [4.818,9.832,14.281])sash(w,f,2.224,y+v,cabinet,false,1.282,2.585)
    gallery(w,f,2.463,y+4.389,2.792,2.761,honey,4,.812)
    f.box(x,y+1.837,.031,2.342,3.788,.08,spruce)
    surface(f,cross([350,326,374,329,374,348,350,349]),x,y+.428,.09,2.243,2.177)
    roundSign(f,f.L-.691,y+3.326,.439)
    surface(f,cross([406,342,424,340,424,354,406,355]),f.L-1.046,y+2.169,.269,.793,.537)
    lintel(f,f.L/2,bays[0].roof-.215,f.L,.331)
    return true
  }
  if(edge!==edgeOf(id))return false
  const end=f.L,roof=bays[0].roof
  if(id===corner){
    market(w,f);quoins(f,0,1)
    goldenBow(w,f,front)
    for(const [i,door] of apertures[id].entries()){
      const x=door[0],y=f.grade(x)
      if(i)entry(f,door,i===1?spruce:iron,true)
      if(i===0)gallery(w,f,x,y+4.611,2.643,2.581,0x997a54,4,.831)
      else sash(w,f,x,y+5.056,cabinet,i===1,1.424,2.586)
      sash(w,f,x,roof-3.014,cabinet,false,.903,1.513)
      if(i===2){
        sash(w,f,x,y+10.092,honey,false,1.448,2.714)
        crown(f,x,y+12.849,1.825)
      }
    }
    for(const h of [4.089,9.268])f.box(end/2,f.grade(6)+h,.09,end,.172,.203,stone)
  }else if(id===mid){
    for(const [i,door]of apertures[id].entries()){
      entry(f,door,[0x6c736b,iron,0x426055][i],true)
      const u=door[0],y=f.grade(u)
      if(i===1)gallery(w,f,u,y+4.857,2.831,2.91,honey,4,.94)
      else sash(w,f,u,y+4.722,spruce,false,1.525,2.667)
      sash(w,f,u,y+9.537,i===2?0x6d6657:cabinet,i===2,1.392,2.735)
      crown(f,u,y+12.369,1.762)
      sash(w,f,u,roof-2.781,spruce,false,.943,1.477)
    }
    for(const y of [1.004,5.552])lintel(f,end/2,y,end,.214)
  }else{
    for(const [i,door]of apertures[id].entries())entry(f,door,[clay,0x4d7777,iron,merlot,fern,ink][i],i!==0)
    const split=bays[2].centre-bays[2].width/2
    house(w,f,0,split,roof,0x483831,[2.014,5.621],['sg','os','ss'])
    house(w,f,split,end,bays[3].roof,0x283934,[10.723,14.472,18.991,23.367],['gros','soog'])
    light(w,f,8.331,f.grade(8.331)+3.789,.731)
  }
  if(id!==lower)lintel(f,end/2,roof-.208,end,.442)
  lines(f,.088,end-.043,id===mid?3.846:4.146)
  rainpipe(f,end-.175,bays.at(-1).roof-.264)
  return true
}


// The principal run and the landing follow the four nodes of OSM 27462482.
// Fifteen broad treads share the same smooth support surface as the camera.
// Split each at the nosing. Keep the last three metres open to the crossing.
export const gardenSteps=[[684.55,279.64,686.76,286.1,4],[686.76,286.1,687.44,302.37,11]]
function descent(w,front){
  const positions=[],ix=[]
  function face(a,b,c,d){
    const i=positions.length/3
    positions.push(...a,...b,...c,...d)
    ix.push(i,i+1,i+2,i,i+2,i+3)
  }
  for(const [x,z,X,Z,n] of gardenSteps){
    const f=front([x,z],[X,Z]),width=1.325
    const point=(u,d,offset)=>{
      const [a,b]=f.at(u,d)
      return [a,w.ground(a,b)+offset,b]
    }
    for(let i=0;i<n;i++){
      const a=f.L*i/n,b=f.L*(i+1)/n
      const end=d=>point(b,d,.109)
      const sole=d=>point(a,d,.021)
      for(let j=0;j<5;j++){
        const L=width*(j/2.5-1),R=L+width/2.5
        face(sole(L),sole(R),end(R),end(L))
        face(end(L),end(R),point(b+.031,R,.085),point(b+.031,L,.085))
        face(point(b+.031,L,.085),point(b+.031,R,.085),point(b+.032,R,-.047),point(b+.032,L,-.047))
        if(j===0||j===4){
          const d=j?R:L
          face(sole(d),end(d),point(b,d,-.058),point(a,d,-.058))
        }
      }
    }
    const d=width+.053,N=Math.ceil(f.L/1.687)
    for(let i=0;i<=N;i++){
      const u=f.L*i/N,[X,Y,Z]=point(u,d,0)
      w.cyl(X,Y+.476,Z,.031,.038,1.086,iron,8)
      w.cyl(X,Y+.109,Z,.074,.086,.19,iron,8)
      if(i===N)continue
      const v=f.L*(i+1)/N,q=point(v,d,0),h=q[1]-Y
      for(const y of [.467,1.007])f.box((u+v)/2,Y+y+h/2,d,Math.hypot(v-u,h)+.046,.046,.052,iron,Math.atan2(h,v-u))
    }
    w.fence(...f.at(0,d),...f.at(f.L,d),.106)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setIndex(ix);g.computeVertexNormals()
  w.mesh(g,pavement)
  const cross=front([698.88,304.74],[699.12,314.07])
  // Follow the changing fall at both sides of each stripe. Road paint is
  // just above the terrain and never forms a collision surface.
  for(let j=-3;j<=3;j++){
    const p=[],ix=[],mid=j*.572
    for(let k=0;k<=12;k++){
      for(const u of [-.166,.166]){
        const [x,z]=cross.at(-2.214+k*.409,mid+u)
        p.push(x,w.ground(x,z)+.039,z)
      }
      const i=k*2
      if(k)ix.push(i-2,i-1,i+1,i+1,i,i-2)
    }
    const stripe=new T.BufferGeometry()
    stripe.setAttribute('position',new T.Float32BufferAttribute(p,3))
    stripe.setIndex(ix);stripe.computeVertexNormals()
    w.mesh(stripe,0xc9c3b1)
  }
}
export function harbourPaving(w,front){
  for(const [x,z,X,Z,b]of [
    [677.64,49.65,676.64,2.99,1.074],[683.75,3.17,684.58,49.27,1.11],
    [677.95,101.24,676.91,54.12,1.176],[685.09,53.64,686.13,100.56,1.141],
    [680.73,164.31,680.56,112.49,1.068],[686.27,111.49,687.04,162.47,1.053],
    [682.12,215.79,681.27,168.29,1.031],[689.2,170.26,690.26,214.61,1.09],
    [681.73,259.56,682.92,221.32,1.135],[680.74,274.77,681.73,259.56,1.155],
    [690.55,222.93,692.92,296.39,1.286]
  ])kerb(w,x,z,X,Z,1,b)
  descent(w,front)
  // Suspended lamps on the long lines between crossings. The cable
  // dips under gravity and is fixed to both walls above wagon height.
  for(const [x,z,X,Z]of [[676.98,18,684.16,18.34],[677.27,38.2,684.35,37.96],[677.44,74,685.61,74.16],
    [680.62,132.44,686.52,132.66],[681.59,185.04,689.53,184.73],[682.417,239.92,691.1,240.01]]){
    const f=front([x,z],[X,Z]),a=f.grade(0)+7.841,c=f.grade(f.L)+7.862
    const line=new T.QuadraticBezierCurve3(new T.Vector3(0,a,0),new T.Vector3(f.L/2,(a+c)/2-1.057,0),new T.Vector3(f.L,c,0))
    f.solid(0,0,0,new T.TubeGeometry(line,14,.013,4),iron)
    const t=f.L/2,y=line.getPoint(.5).y
    f.column(t,y-.118,0,.03,.035,.248,iron,7)
    f.column(t,y-.271,0,.094,.259,.174,iron,12)
    f.column(t,y-.363,0,.288,.291,.041,iron,12)
    f.ball(t,y-.413,0,.189,.128,.189,0xdbd6bc,9)
  }
}
