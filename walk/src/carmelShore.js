import * as T from 'three'
import {annaDoor,annaPipe,annaGrate,annaWire} from './annaStreet.js'
import {gallery,sash,metal,ledge,pots} from './ursulaCentral.js'
import {arc} from './merchantsStone.js'
import {surface,glass} from './storefront.js'
import {paint} from './hospitalLower.js'

// The same land-use ring covers quite different buildings. In particular
// the hardware store turns the acute west corner and the large apartment
// building turns the east one. All dimensions follow the existing edges.
const block=400118187,stone='stone',light='light',aged='dark',pi=Math.PI,S=[-1,1]
const black=0x202325,iron=0x343738,pearl=0xe6ddc7,ivory=0xedeae1,bronze=0x856141
const slate=0x505e66,pine=0x1e4036,green=0x175139,teal=0x1f5944,ink=0x182b2a
const ash=0x84877e,sand=0xb8a581,ochre=0xb6925e,steel=0xa2a5a1,sky=0x5177a7
const wood=0x6c4936,gold=0xb48642,blue=0x186996,cyan=0x3288a5
const W=7,THT=0,LUCIA=6,SEA=5
const plans={
  [THT]:[[[10,6.45],[11,-9.17]],[
    [3.569,1.813,.692,3.242,ink],[8.31,1.28,.639,3.057,green],
    [12.827,1.558,.773,3.572,pine,.593],[17.699,1.18,.694,3.128,wood],
    [21.63,1.379,.645,3.006,pine],[26.751,1.598,.762,3.416,ink,.741],
    [31.283,1.222,.673,3.04,slate],[35.63,1.587,.685,3.409,wood,.508],
    [38.606,1.306,.632,2.924,green],[42.316,1.46,.69,3.106,slate]
  ]],
  [SEA]:[[[5,-15.61],[7,-9.68],[9,-7.413]],[
    [2.42,2.397,.765,3.002,0x727774],[6.284,1.201,.648,3.177,green],
    [10.635,2.678,.753,3.11,0x53605c],[15.635,1.417,.688,3.012,0x433128],
    [18.096,1.156,.624,2.928,0x66706d],[21.51,1.492,.694,3.392,wood,.68],
    [25.864,1.371,.655,2.971,iron],[28.697,1.547,.712,3.231,0x846345],
    [31.234,.93,.788,2.744,'hardware']
  ]],
  [LUCIA]:[[[1,-7.413],[3,-5.139],[5,-5.585],[7,-4.387]],[
    [2.309,.95,.798,2.649,'hatch'],[5.008,1.496,.707,3.044,0x586149],
    [8.553,1.684,.776,3.554,wood,.708],[12.771,1.507,.685,3.124,green],
    [15.516,1.309,.653,2.972,ash],[19.695,1.758,.752,3.243,ink,.627],
    [23.961,1.333,.637,3.221,sand],[26.937,1.511,.696,3.379,pine,.622]
  ]],
  [W]:[[[2,-4.387],[5,-2.909],[8,-1.885],[9,-5.766],[17,6.45]],[
    [2.369,1.264,.679,3.043,wood],[5.995,1.523,.715,3.336,ash,.645],
    [9.525,1.463,.636,3.277,green],[12.806,1.262,.633,2.924,0x66706d],
    [16.736,1.783,.734,3.393,wood,.691],[20.424,1.23,.632,3.082,sand],
    [24.763,1.639,.779,3.305,pine,.687],[28.98,1.384,.664,3.076,ink],
    [32.814,1.577,.712,3.663,wood,.731],[35.709,1.202,.626,2.914,slate],
    [39.048,1.543,.661,3.421,sand,.714],[42.995,1.331,.648,2.955,green],
    [46.432,1.381,.699,3.238,ochre,.669],[49.556,1.408,.692,3.448,sky,.627],
    [52.375,1.276,.675,3.004,sky],[54.801,1.328,.661,3.058,pine],
    [59.179,1.607,.789,3.686,pine,.793],[61.884,1.217,.641,2.892,wood],
    [64.934,2.346,1.126,3.078,'kitchen'],[68.804,2.021,1.887,3.477,'gate']
  ]]
}
for(const p of Object.values(plans))p[1]=p[1].map(([centre,width,depth,height,col,r])=>({centre,width,depth,height,col,r}))
export const carmelShoreCuts=(id,e)=>id===block?plans[e]?.[1]:undefined
export function carmelShoreRoofs(id,e,bays){
  if(!carmelShoreCuts(id,e))return
  for(const [i,bay]of bays.entries())bay.roof=plans[e][0].find(([end])=>i<end)[1]
}
const modern=q=>['csh-modern',1920,1221,q],britto=q=>['csh-britto',960,717,q]
const litPane=modern([500,595,518,581,514,636,496,649])
const skyPane=modern([1024,332,1044,348,1045,382,1025,370])
const darkPane=modern([1017,502,1046,520,1045,558,1018,545])
const longPanel=modern([493,895,540,865,537,891,491,917])
function outline(f,x,y,d,b,h,t,c){
  for(const s of S){
    f.bar(x+s*b/2,y,d,t,h+t,t,c)
    f.bar(x,y+s*h/2,d,b,t,t,c)
  }
}
function pipe(f,x,top,c=bronze){
  const g=f.grade(x)+.119
  annaPipe(f,x,g,top-g-.293,c)
}
function sign(f,x,y,d,b,h,m){
  f.solid(x,y,d,new T.PlaneGeometry(b,h),m)
}
function trim(f,a,b,y){
  const x=(a+b)/2
  f.box(x,y-.284,.087,b-a,.101,.187,aged)
  ledge(f,x,y-.096,b-a,.31)
  f.box(x,y+.059,.073,b-a,.177,.198,stone)
  f.box(x,y+.167,.091,b-a,.076,.279,light)
}
function attic(f,a,b,g){
  for(const h of [g-.598,g-.442])f.box((a+b)/2,h,.068,b-a,.087,.154,stone)
}
function threshold(f,x,g,b,t,c){
  f.box(x,g+.031,-t/2,b,.143,t+.078,c)
  f.box(x,g-.111,.034,b+.039,.258,.112,aged)
}
// Filled shoulders close the square part of the shell above an arch.
function archTop(f,x,y,b,r,t,mat){
  const shape=new T.Shape();shape.moveTo(-b/2,r)
  for(let j=0;j<=20;j++)shape.lineTo(-Math.cos(j*pi/20)*b/2,Math.sin(pi*j/20)*r)
  shape.lineTo(b/2,r);shape.closePath()
  f.solid(x,y,-t,new T.ExtrudeGeometry(shape,{depth:t+.02,bevelEnabled:false}),mat)
}
function stPaulGate(f,o){
  const {centre:x,width:b,depth:t,height:h}=o,g=f.grade(x),cap=g+h-.918
  threshold(f,x,g,b,t,'paving')
  archTop(f,x,cap,b,.918,t,light)
  for(const s of S)f.box(x+s*(b/2+.024),g+1.345,-t/2,.059,2.716,t,stone)
  f.box(x,g+1.548,-t+.016,b,3.148,.049,0x29241e)
  f.box(x,g+3.223,-t+.016,1.489,.543,.049,0x3a3226)
  for(const s of S){
    f.bar(x+s*.689,g+1.44,-t+.087,.183,2.798,.119,0x514437)
    f.box(x+s*1.23,g+1.226,.117,.436,2.604,.255,light)
    for(const [y,w,h,d]of [[.128,.493,.326,.265],[2.236,.47,.077,.317],[2.344,.533,.137,.294],
      [2.446,.584,.061,.383],[2.81,.477,.097,.316],[2.908,.518,.082,.419]]){
      f.box(x+s*1.236,g+y,d/2,w,h,d,light)
    }
  }
  // Low fan and the shallow segmental pediment above it.
  for(const [r,w,d,t]of [[.918,b,.21,.099],[1.03,b+.22,.158,.068],[1.108,b+.349,.132,.079]])arc(f,x,cap,d,w,r,t,.26,light)
  arc(f,x,g+2.947,.179,2.984,1.021,.157,.362,light)
  arc(f,x,g+2.957,.285,3.167,1.141,.062,.289,light)
  arc(f,x,g+2.974,.079,2.887,.914,.203,.135,stone)
  for(const s of S){
    const u=x+s*1.227
    f.box(u,g+2.658,.119,.398,.463,.268,stone)
    f.box(u,g+2.681,.257,.316,.279,.032,0xbaa789)
  }
  const z=-t+.206
  for(let i=-6;i<=6;i++){
    const u=x+i*.149
    f.bar(u,g+1.145,z,.024,2.212,.036,black)
    f.column(u,g+2.287,z,0,.043,.118,black,5)
    if(i<6)f.solid(u+.074,g+1.814,z+.023,new T.TorusGeometry(.072,.011,4,10).scale(1,2.738,1),iron)
  }
  for(const j of [.211,.417,.923,1.606,2.091])f.bar(x,g+j,z,b,.044,.044,black)
  // Warm glass lantern recessed in the passage.
  f.column(x,cap+.64,-1.045,.015,.014,.535,iron)
  f.column(x,cap+.368,-1.045,.111,.089,.189,0xf7dfa9,6)
  f.column(x,cap+.508,-1.045,.031,.146,.109,iron,6)
  for(let j=0;j<6;j++)f.box(x+1.225,g+.503+j*.296,.291,.295,.211,.04,0x765d3e)
  const p=70.59
  f.box(p,g+1.732,.107,.916,3.462,.209,light)
  f.box(p,g+1.817,.235,.852,.529,.062,0xa39785)
  surface(f,britto([198,182,778,193,836,560,132,556]),p,g+1.561,.269,.832,.503)
  f.box(p-.186,g+2.207,.227,.334,.174,.054,pearl)
  surface(f,britto([261,51,479,63,472,167,248,155]),p-.186,g+2.128,.257,.314,.151)
  for(const h of [3.223,3.357])f.box(p,g+h,.186,.959,.102,.392,light)
}
// Tapered strip surfaces follow the photographed contour. Each gets the
// exact corresponding scan lines of the stone and a solid unprinted back.
function carving(f){
  const angle=.748,s=Math.sin(angle),c=Math.cos(angle),x=f.L-.053
  const q={solid(u,y,d,geo,m){f.solid(x+c*u+s*d,y,c*d-s*u,geo.rotateY(angle),m)}}
  const base=f.grade(f.L)+4.69
  const H=k=>base+(1036-k)*.002393,X=k=>(k-461)*.002411
  const square=(u,y,d,b,h,t,m)=>q.solid(u,y,d,new T.BoxGeometry(b,h,t),m)
  const bulb=(u,y,d,b,h,t,m)=>q.solid(u,y,d,new T.SphereGeometry(1,8,6).scale(b,h,t),m)
  function shape(rows,depth,bow){
    const n=18,g=new T.PlaneGeometry(1,1,n,rows.length-1),p=g.attributes.position,v=g.attributes.uv
    const points=[],N=14
    for(const [i,[line,a,b]]of rows.entries()){
      for(let j=0;j<=n;j++){
        const r=j/n,z=depth+bow*Math.sqrt(Math.max(0,4*r*(1-r))),col=a+(b-a)*r
        p.setXYZ(i*(n+1)+j,X(col),H(line)-base,z)
        v.setXY(i*(n+1)+j,col/960,1-line/1440)
      }
      for(let j=0;j<=N;j++){
        const t=j/N;points.push(X(a+(b-a)*t),H(line)-base,depth-bow*.717*Math.sqrt(Math.max(0,4*t*(1-t))))
      }
    }
    g.computeVertexNormals();q.solid(0,base,0,g,'csh-madonna')
    const back=new T.PlaneGeometry(1,1,N,rows.length-1)
    back.setAttribute('position',new T.Float32BufferAttribute(points,3))
    for(let k=0;k<back.index.count;k+=3){
      const u=back.index.getX(k)
      back.index.setX(k,back.index.getX(k+2));back.index.setX(k+2,u)
    }
    back.computeVertexNormals();q.solid(0,base,0,back,light)
  }
  square(0,base+.673,-.196,1.084,3.827,.817,light)
  for(const [v,b,h,d]of [[-.682,.393,.316,.389],[-.451,.542,.348,.453],[-.213,.628,.181,.57],[-.091,.738,.086,.647]])
    square(0,base+v,d/2,b,h,d,light)
  for(const a of S){
    q.solid(a*.169,base-.497,.412,new T.TorusGeometry(.109,.031,6,15).rotateY(pi/2),stone)
    bulb(a*.17,base-.522,.371,.093,.267,.163,stone)
  }
  shape([[242,442,478],[271,408,498],[321,397,519],[389,391,542],[417,359,577],
    [492,328,619],[522,304,642],[570,323,641],[602,353,639],[709,374,608],[852,344,593],
    [925,345,593],[959,322,590],[994,321,587],[1037,334,578]],.331,.192)
  shape([[253,542,581],[266,520,605],[302,509,613],[355,515,602],[382,504,608],
    [401,503,639],[432,499,645],[475,481,604],[505,469,562]],.481,.12)
  shape([[410,344,387],[442,318,381],[468,298,369],[536,300,357],[580,318,372],[602,338,355]],.43,.106)
  for(let j=0;j<13;j++){
    const a=(j-6)*.224
    q.solid(.246+.141*Math.sin(a),H(310)+.141*Math.cos(a),.469,new T.ConeGeometry(.014,.119,4).rotateZ(-a),0x8f7957)
  }
  q.solid(-.022,H(273),.414,new T.CylinderGeometry(.155,.124,.082,12),gold)
  for(const a of [0,pi/2])q.solid(-.022,H(253),.415,new T.TorusGeometry(.141,.015,5,14,pi).rotateY(a),bronze)
  square(-.022,H(184),.41,.024,.117,.024,bronze)
  square(-.022,H(177),.41,.087,.021,.024,bronze)
  for(const a of [-1,1]){
    const u=a===1?.345:-.254
    square(u,H(a===1?351:404),.551,.016,.253,.018,bronze)
    for(const v of S)bulb(u+v*.03,H(a===1?325:386),.559,.041,.027,.018,bronze)
  }
  q.solid(0,base-.384,.598,new T.TorusGeometry(.104,.016,4,16).rotateY(pi/2).scale(1,2.762,1),iron)
  square(0,base-.092,.568,.038,.526,.041,iron)
  q.solid(0,base+.203,.593,new T.CylinderGeometry(.088,.043,.097,9),iron)
  bulb(0,base+.321,.593,.069,.116,.069,0xf2e8cf)
}
// Five lights, a single side return, and a long centre panel flanked by
// the smaller square ones distinguish the corner building from the houses.
function greenRoom(f,x,y,b,c,i,j){
  const h=2.735,d=.857,p=.781
  f.box(x,y-.088,.457,b+.096,.18,.937,stone)
  f.box(x,y-.218,.426,b+.027,.082,.872,aged)
  for(const a of [-1,0,1]){
    const u=x+a*(b/2-.278)
    f.box(u,y-.321,.429,.23,.144,.858,light)
    f.box(u,y-.443,.238,.201,.12,.537,stone)
    f.box(u,y-.537,.126,.187,.089,.264,light)
  }
  f.bar(x,y+h/2,.403,b-.037,h,.779,ink)
  f.bar(x,y+p/2,d/2,b,p,d,c)
  for(const s of S){
    const u=x+s*b/2
    f.bar(u,y+(h+p)/2,d/2,.034,h-p,d-.064,(i+j)%2?0x49493e:0x56605d)
    f.bar(u,y+h/2,.084,.095,h,.071,c)
    f.bar(u,y+h/2,d-.021,.115,h,.107,c)
    f.bar(u,y+p/2,d/2,.089,p-.173,d-.132,0x103127)
    f.bar(u+s*.046,y+p/2,d/2,.042,p-.295,d-.276,c)
    for(const v of [p,h-.621])f.bar(u,y+v,d/2,.092,.089,d,c)
  }
  for(const k of [-1,0,1]){
    const q=x+k*b*.397,a=k?b*.162:b*.536
    f.bar(q,y+p/2,d+.024,a,.524,.064,0x102e25)
    f.bar(q,y+p/2,d+.059,a-.104,.416,.037,c)
    outline(f,q,y+p/2,d+.074,a+.058,.574,.027,c)
    if(!k&&!(i+j))surface(f,longPanel,q,y+.198,d+.081,a-.157,.372)
  }
  const width=(b-.088)/5
  for(let k=0;k<5;k++){
    const u=x+width*(k-2),key=(i*3+j+k*2)%7
    // Nearby glazed panels are rectified individually from the
    // corresponding front or side of the apartment building.
    if(i<4)surface(f,key===1?litPane:key<4?skyPane:darkPane,u,y+p,d-.026,width,h-p)
    else f.bar(u,y+(h+p)/2,d-.051,width,h-p,.036,[0x9a9b8a,0x61737a,0x4b575e,0x53554f][key%4])
    if(k<4)f.bar(u+width/2,y+(h+p)/2,d,.086,h-p,.114,c)
  }
  glass(f.w,f,x,y+p,d-.018,b-.105,h-p)
  for(const [v,bh,z]of [[.051,.091,.067],[p,.108,.077],[h-.617,.085,.028],[h-.111,.163,.048],[h,.076,.11]])
    f.bar(x,y+v,(d+z)/2,b+z,bh,d+z,c)
  f.bar(x,y+h+.071,.47,b+.225,.073,.993,j===0?0x682224:0x162d26)
}
function gateWindows(f){
  const x=68.804
  for(const [j,y]of [-7.662,-4.177,-.638,2.878].entries()){
    for(const s of S){
      const a=x+s*.697,b=1.047,h=2.449,r=j?.474:0
      f.box(a,y+h/2,.072,b+.289,h+.172,.112,j?stone:light)
      f.bar(a,y+(h-r)/2,.151,b,h-r,.036,0x2c332e)
      if(j){
        f.solid(a,y+h-r,.17,new T.CircleGeometry(1,15,0,pi).scale(b/2,r,1),0x27332d)
        arc(f,a,y+h-r,.191,b,r,.112,.157,light,15)
        arc(f,a,y+h-r,.23,b+.264,r+.132,.056,.128,stone,15)
        for(const t of S)f.box(a+t*(b/2+.068),y+h-r,.161,.193,.151,.231,light)
      }
      surface(f,j?litPane:darkPane,a,y,.184,b-.064,h-.046,null,r)
      for(const t of S)f.bar(a+t*(b/2-.023),y+(h-r)/2,.206,.058,h-r,.057,green)
      for(const v of [.82,1.68])f.bar(a,y+v,.214,b,.042,.056,pine)
      f.bar(a,y+h/2,.219,.049,h,.069,pine)
      glass(f.w,f,a,y+.05,.195,b-.08,h-r-.07)
    }
    f.box(x,y-.091,.127,2.956,.156,.291,light)
    if(j)ledge(f,x,y-.219,3.114,.287)
  }
  // The lamp is suspended above the street on a small wrought-iron arm.
  const u=66.964,y=-3.313
  annaWire(f,[[u,y+.31,.095],[u,y+.586,.877],[u,y+.417,1.507],[u,y+.077,1.637]],.033,iron,7)
  annaWire(f,[[u,y-.471,.107],[u,y+.271,1.145],[u,y+.43,1.481]],.023,iron,6)
  f.solid(u,y+.367,.938,new T.TorusGeometry(.229,.019,6,18).rotateY(pi/2),black)
  f.column(u,y-.073,1.646,.054,.274,.317,black,12)
  f.column(u,y-.25,1.646,.314,.327,.065,iron,16)
  f.ball(u,y-.319,1.646,.124,.168,.124,0xe2d5b2)
}
function modernFront(f,e){
  const west=e===W
  const axes=west?[64.905,60.63,56.34]:[4.179,8.558,12.941,17.357,21.643,26.009,30.286,34.508,38.203]
  const sides=west?[37.649,f.L]:[0,40.03]
  for(const [i,x]of axes.entries()){
    const b=i===8?2.952:3.722
    for(const [j,y]of [-7.722,-4.22,-.72,2.834].entries()){
      if(!west&&i>6&&j>1){
        sash(f,x,y+.21,1.421,2.239,pine,'o')
        if(j===2)metal(f,x,y+.191,2.379,iron,.729)
        continue
      }
      greenRoom(f,x,y,b,[[pine,teal,green,ink],[green,pine,pine,teal],
        [pine,green,teal,pine],[ink,teal,ink,pine]][i%4][j],i,j)
    }
  }
  for(const y of [-8.567,-5.007,-1.53,2.005])for(const [dd,v,h] of [[.135,0,.134],[.232,.097,.061],[.147,.199,.094]])
    f.box((sides[0]+sides[1])/2,y+v,dd/2,sides[1]-sides[0],h,dd,stone)
  for(let k=0;k<(sides[1]-sides[0])/.442-1;k++)f.box(sides[0]+.237+.442*k,5.947,.141,.176,.233,.288,light)
  ledge(f,(sides[0]+sides[1])/2,6.219,sides[1]-sides[0],.465)
  if(west){
    gateWindows(f)
    carving(f)
    f.box(59.179,-9.024,.041,3.286,.957,.05,light)
    // Keep the recess open through the white, recently patched lower wall.
    for(const x of [57.881,60.478]){
      f.box(x,-11.691,.071,.746,3.154,.115,light)
      f.box(x,-9.557,.077,.719,1.173,.122,light)
    }
    for(const [x,b]of [[56.76,1.092],[60.721,.739],[63.116,.562]])sash(f,x,f.grade(x)+1.149,b,1.764,pine,'l')
    for(const [i,x]of [53.091,48.911,44.472,40.146].entries()){
      for(const [k,y]of [-7.72,-4.22,-.72,2.834].entries()){
        if((i===0&&k>0)||(i===2&&k===1)||(i===3&&k===0))gallery(f,x,y,2.754,teal,4,2.579,.79)
        else sash(f,x,y+.253,1.321,2.143,pine,i===3||i+k===1?'o':'l')
      }
      if(i>0)gallery(f,x,-11.228,2.644,[sky,sky,pine,0xa98648][i],4,2.612,.851)
    }
    for(const x of [38.069,47.842,55.766,66.557])pipe(f,x,5.847,0x74634e)
  }else{
    for(const [i,x]of axes.entries()){
      if(i>2){
        if(i===3||i>5)gallery(f,x,-11.294,3.604,i===6?green:ink,5,2.749,.87)
        else sash(f,x,-10.768,1.518,1.846,teal,'l')
      }
      if(i>=6){
        if(i===7)gallery(f,x,-14.83,2.826,teal,4,2.728,.789)
        else sash(f,x,-14.649,1.46,2.281,pine,i===8?'o':'l')
      }
    }
    for(const x of [1.536,5.977,10.651,15.447,19.621,24.065,28.985,33.471,37.196]){
      const y=f.grade(x),h=x===15.447?1.518:1.886
      if(x===1.536){
        f.box(x,y+2.119,.073,1.244,1.809,.121,0x282720)
        f.box(x,y+1.165,.131,1.423,.158,.276,stone)
        for(const s of S)f.box(x+s*.705,y+1.587,.093,.195,3.042,.192,stone)
      }else annaGrate(f,x,y+1.049,x===37.196?.702:1.121,h)
    }
    for(const x of [6.39,23.805,32.414,39.971])pipe(f,x,6.069,0x857158)
    for(const [i,y]of [-17.818,-14.021].entries()){
      sash(f,42.193,y,1.345,2.374,slate,i?'l':'')
      if(!i)metal(f,42.193,y,2.253,iron,.672)
    }
  }
}
function kitchen(f,o){
  const {centre:x,width:b,height:h,depth:d}=o,g=f.grade(x),z=-d+.088
  threshold(f,x,g,b,d,'paving')
  f.box(x,g+h/2,z-.073,b,h,.052,0x211d18)
  for(const s of S){
    f.box(x+s*(b/2+.061),g+h/2,.087,.134,h,.197,stone)
    f.box(x+s*(b/2+.015),g+.514,.129,.174,1.031,.245,light)
    f.box(x+s*b*.25,g+1.54,z,b*.482,2.819,.069,wood)
    f.bar(x+s*b*.25,g+1.574,z+.055,b*.435,1.934,.073,0x343536)
    for(const a of [.33,.697,2.559])f.bar(x+s*b*.25,g+a,z+.119,b*.463,.059,.051,bronze)
    f.bar(x+s*.117,g+1.296,z+.172,.037,.502,.052,gold)
    f.bar(x+s*b*.25,g+2.751,z+.085,b*.415,.252,.026,0xb19665)
  }
  glass(f.w,f,x,g+.733,z+.102,b-.108,1.765)
  f.box(x,g+3.239,.088,b+.313,.381,.199,0x2d302a)
  const m=paint(640,100,'42A West Street',c=>{
    c.fillStyle='#282823';c.fillRect(0,0,640,100)
    c.strokeStyle=c.fillStyle='#eae1c7';c.lineWidth=2;c.strokeRect(9,8,622,84)
    c.font='bold 59px Georgia,serif';c.fillText('ZIZKA  KITCHEN',320,53)
  })
  sign(f,x,g+3.239,.192,b+.218,.36,m)
  f.bar(x,g+3.49,.155,b+.425,.124,.334,wood)
  f.bar(x,g+3.379,.297,b+.314,.033,.081,bronze)
  f.box(x-1.346,g+1.494,.107,.156,.221,.064,ivory)
  f.bar(x-1.346,g+1.51,.145,.116,.132,.018,slate)
  // Pair of tapered planters seen from the old theatre junction in 2020.
  for(const [k,u] of [62.896,63.464].entries()){
    const a=f.grade(u),h=k?.706:.589
    f.column(u,a+h/2,.285,.192,.13,h,0x4d5353,4)
    f.column(u,a+h+.004,.285,.197,.199,.051,iron,4)
    f.column(u,a+h+.162,.285,.029,.04,.393,wood,5)
    for(let j=0;j<8;j++){
      const q=j*2.401
      f.ball(u+Math.cos(q)*.094,a+h+.239+j*.061,.271+Math.sin(q)*.081,.139,.174,.121,
        [0x314c2e,0x40592e,0x526840,0x294430][j%4],6)
    }
    f.w.block(...f.at(u,.247),.386,.438,f.yaw)
  }
}
// A one-bay door between two glazed display cases at the harbour side,
// then a counter with hanging hardware in the St Lucia Street return.
function showcase(f,x,y,b,seed){
  const h=1.881
  f.bar(x,y+1.355,.058,b,2.564,.079,0x333536)
  f.bar(x,y+.292,.154,b,.546,.229,0x162833)
  const paints=[slate,pearl,0x8298a4,0xb4b5aa,0x567394,0xa68c59,0x7c3c31,0x638586]
  for(let j=0;j<5;j++){
    const a=y+.504+j*.411,n=Math.max(2,Math.round(b/.376))
    f.bar(x,a,.175,b,.038,.225,j===0?blue:steel)
    for(let k=0;k<n;k++){
      const u=x+((k+.5)/n-.5)*b,w=b/n-.023,ix=(j*3+k+seed)%8,H=.213+ix*.018
      f.bar(u,a+.02+H/2,.175,w,H,.136,paints[ix])
      f.bar(u,a+.026+H*.72,.249,w*.831,.084,.012,ix%3?ivory:sky)
      if((ix+seed)%3)f.bar(u-w*.153,a+.054+H*.24,.249,w*.438,.034,.013,0x2d4752)
      else f.column(u,a+.089,.249,.066,.061,.117,steel,6)
    }
  }
  glass(f.w,f,x,y+.581,.277,b-.035,h+.114)
  for(const s of S)f.bar(x+s*(b/2-.021),y+1.34,.291,.054,2.606,.076,blue)
  for(const a of [.538,1.563,2.589])f.bar(x,y+a,.291,b,.059,.069,blue)
  if(b>1.021)f.bar(x-.091,y+1.481,.296,.047,2.081,.058,blue)
}
function ladder(f,x,g,h,b){
  for(const s of S)f.box(x+b*s/2,g+h/2,.168,.043,h,.054,steel,0,-.083)
  for(let j=.203;j<h-.062;j+=.27)f.bar(x,g+j,.168-(j-h*.5)*.083,b,.043,.059,0xc8c6bd)
  f.box(x,g+h-.296,.246-(h*.5-.296)*.083,b-.045,.367,.056,0xc5c6be,0,-.083)
  for(let j=0;j<9;j++)f.bar(x+b*.04*(j-4),g+h-.296,.283-(h*.5-.296)*.083,.01,.341,.012,steel)
}
function toolsBoard(f,x,y){
  const m=paint(420,430,'Miceli equipment board',c=>{
    c.fillStyle='#eeeee9';c.fillRect(0,0,420,430)
    c.fillStyle='#1a4285';c.fillRect(6,66,408,358)
    c.font='900 48px Arial,sans-serif';c.fillText('TOOLS FOR HIRE',210,37,390)
    c.textAlign='left';c.fillStyle=c.strokeStyle='#e9ebe7';c.lineWidth=1.5
    c.font='30px Arial,sans-serif'
    for(const [i,t]of ['Jiggers','Drills','Chasers / Grinders','Wall Chasers','Scaffolding','Wheel Barrows','Tile Cutters','Wood Planks'].entries()){
      c.fillText('▸  '+t,14,87+i*44,382)
      c.fillRect(7,109+i*44,406,1.4)
    }
  })
  f.bar(x,y,.068,.735,.759,.106,ivory)
  sign(f,x,y,.126,.717,.742,m)
  const arrow=paint(464,138,'Valletta centre direction',c=>{
    c.fillStyle='#d3c3a0';c.fillRect(0,0,464,138);c.lineWidth=6
    c.fillStyle=c.strokeStyle='#503b27';c.strokeRect(4,4,455,129)
    c.font='bold 65px Arial,sans-serif';c.fillText('Valletta',151,45);c.font='45px sans-serif'
    c.fillText('(Centre)',152,105);c.font='100px sans-serif';c.fillText('➜',367,73)
  })
  f.box(x+.129,y-.574,.081,.627,.207,.102,stone)
  sign(f,x+.129,y-.574,.137,.606,.189,arrow)
}
function miceli(f,o){
  const {centre:x,width:b,height:h,depth:d}=o,g=f.grade(x),z=-d+.092,side=o.col==='hatch'
  const u=side?x:x+.494,W=side?2.574:3.112
  threshold(f,x,g,b,d,'paving')
  f.bar(x,g+h/2,z-.073,b,h,.062,0x142022)
  for(const s of S){
    f.bar(x+s*(b/2-.035),g+1.346,z,.074,2.557,.107,blue)
    f.bar(u+s*W/2,g+1.605,.148,.092,3.271,.316,blue)
    const l=x+s*b/2,r=u+s*W/2
    showcase(f,(l+r)/2,g,Math.abs(r-l),side?4:1)
  }
  for(let i=0;i<5;i++){
    const a=g+.239+i*.484
    f.bar(x,a,z+.028,b-.123,.025,.077,steel)
    for(let k=0;k<4;k++)f.bar(x+(k-1.5)*.191,a+.148,z+.038,.127,.238,.073,[slate,pearl,bronze,blue,steel][(i+k)%5])
  }
  if(side){
    f.box(x,g+.941,.117,b+.079,.081,.618,wood)
    for(let j=0;j<11;j++){
      const v=j%3*.229-.23
      const y=g+2.383-Math.floor(j/3)*.347
      f.bar(x+v,y-.072,z+.118,.026,.223,.046,steel,Math.sin(j)*.54)
      f.solid(x+v,y,z+.162,new T.TorusGeometry(.059,.011,4,9),steel)
    }
  }else{
    for(let j=0;j<5;j++)f.bar(x+.184*(j-2),g+.437,z+.161,.042,.794,.061,blue)
    f.bar(x,g+.551,z+.164,b,.049,.056,blue)
    toolsBoard(f,33.891,g+2.916)
    ladder(f,33.637,g,2.342,.413);ladder(f,34.229,g,1.776,.423)
    for(let j=0;j<5;j++){
      const a=34.665+j*.12
      f.column(a,g+.731,.174,.021,.019,1.454,j%2?bronze:0xb66434,7)
      f.bar(a,g+1.465,.182,.126,.056,.125,j%2?0xaf462a:iron)
      for(const v of S)f.bar(a+.032*v,g+1.521,.187,.037,.086,.093,j%2?0x9c3525:0x474950)
    }
  }
  f.box(u,g+2.969,.133,W,.726,.284,cyan)
  f.bar(u,g+3.329,.187,W+.133,.063,.442,blue)
  const face=paint(896,180,'Miceli Store',c=>{
    c.fillStyle='#f1dfb9';c.fillRect(0,0,896,180)
    c.strokeStyle='#e8e2d4';c.lineWidth=8;c.strokeRect(5,5,886,170)
    c.fillStyle='#13598d';c.font='bold 101px Georgia,serif';c.fillText('MICELI STORE',448,101,809)
  })
  sign(f,u,g+2.972,.285,W-.137,.543,face)
  f.box(u,g+2.573,.393,W+.086,.042,.379,blue,0,.36)
  f.bar(u,g+2.469,.569,W+.092,.098,.059,0x125683)
  for(const s of S){
    f.bar(u+s*W/2,g+2.324,.336,.05,.528,.058,blue)
    f.box(u+s*W/2,g+2.298,.42,.018,.487,.023,steel,0,.511)
  }
  if(side){
    // The sign faces the camera looking down towards the hardware shop.
    f.bar(.441,g+3.195,.279,.874,.033,.039,steel)
    f.solid(.304,g+3.193,.406,new T.CylinderGeometry(.213,.213,.037,24).rotateX(pi/2).rotateY(-.876),ivory)
    f.solid(.285,g+3.193,.422,new T.CircleGeometry(.195,24).rotateY(-.876),0xb62b21)
    f.solid(.274,g+3.193,.431,new T.BoxGeometry(.304,.074,.018).rotateY(-.876),ivory)
    for(let i=0;i<2;i++){
      const a=.976+.463*i
      f.column(a,g+.183,.369,.232,.165,.342,black,12)
      for(let k=0;k<4;k++)f.column(a,g+.361+k*.049,.369,.237,.218,.047,k<1?iron:cyan,12)
      f.column(a,g+.658,.369,.129,.131,.275,i?steel:blue,11)
      f.column(a,g+.811,.369,.147,.142,.042,steel,11)
    }
    f.w.block(...f.at(1.211,.316),.913,.628,f.yaw)
  }
}
// The lower terraces have a different scale and roof datum from the
// apartment building. The windows stay level over the climbing street.
function below(f,e){
  // One record per vertical axis. A case, a balcony and a shuttered
  // window are not interchangeable at the abrupt changes of roof height.
  function stack(x,y,step,col,kinds,width=2.708){
    for(const [i,kind]of [...kinds].entries()){
      const a=y+i*step
      if(kind==='c')gallery(f,x,a,width,col,width>3.1?5:4,Math.min(step-.859,2.624),.78)
      else{
        const closed=kind==='l',rail=kind==='r',tiny=kind==='v'
        sash(f,x,a+(rail?.032:tiny?.609:.329),tiny?.937:rail?1.379:1.226,tiny?1.087:rail?2.388:1.91,col,closed||tiny?'l':kind==='o'?'o':'')
        if(rail)metal(f,x,a,Math.min(width-.311,2.269),iron,.587)
      }
    }
  }
  if(e===SEA){
    // Low return near the harbour, with the taller pair turning the bend.
    for(const [j,x]of [2.411,6.578,10.762,14.477,17.893].entries()){
      sash(f,x,-21.049,1.681,2.146,j===1?green:slate,j%2?'l':'')
      f.box(x,-18.749,.096,2.072,.113,.209,stone)
      annaGrate(f,x,-17.813,1.129,.587)
    }
    for(const x of [4.608,8.196,13.316,19.185,24.074])annaGrate(f,x,f.grade(x)+1.395,x===19.185?.526:.846,1.109)
    stack(21.966,-21.437,3.967,wood,'crl',2.962)
    stack(25.698,-21.437,3.967,slate,'olr')
    stack(28.937,-21.432,3.49,0x676e67,'srol',2.442)
    stack(32.965,-21.432,3.49,teal,'ccrs',3.226)
    for(const x of [4.321,12.486,19.733,27.292,30.233])pipe(f,x,x<19?-15.81:x<27?-9.68:-7.42,0x797468)
    annaWire(f,[[27.13,-22.125,.177],[29.02,-22.052,.132],[30.301,-21.932,.119],
      [32.335,-22.145,.155],[34.432,-22.087,.172],[f.L,-21.894,.228]],.023,iron,5)
  }else if(e===LUCIA){
    stack(2.236,-21.432,3.49,pine,'crcl',2.747)
    stack(5.838,-21.16,3.82,ash,'slor')
    stack(9.89,-21.16,3.82,wood,'rcsl',3.162)
    stack(13.959,-21.123,3.82,slate,'cscl',3.143)
    stack(17.913,-20.696,3.79,green,'osro')
    stack(22.224,-20.431,3.79,sand,'rcrl',3.438)
    stack(26.805,-19.842,3.8,pine,'ccol',3.111)
    for(const x of [6.912,10.743,17.493,21.981])annaGrate(f,x,f.grade(x)+1.344,1.081,1.331,x===10.743?1:0)
    for(const x of [4.031,11.735,16.689,24.95])pipe(f,x,x<4.1?-7.5:-5.598)
    for(const y of [-18.135,-10.67])f.box(12.541,y,.115,16.516,.085,.219,stone)
  }else{
    stack(2.564,-19.318,3.728,pine,'ocrl',2.788)
    stack(6.172,-19.318,3.728,green,'srco')
    stack(10.768,-17.723,3.711,slate,'ccsl',3.071)
    stack(14.469,-17.723,3.711,0x75755c,'rlro')
    stack(18.704,-17.723,3.711,wood,'lccs',3.014)
    stack(23.011,-15.592,3.394,pine,'ccsl',2.904)
    stack(27.076,-14.972,3.237,0x816243,'orcl',2.836)
    stack(31.139,-13.706,3.593,slate,'ccr',3.124)
    stack(35.611,-13.019,3.603,0x826752,'ro')
    for(const x of [4.182,7.923,11.11,14.693,18.81,22.48,26.884,30.897,40.867,44.613]){
      annaGrate(f,x,f.grade(x)+.932,x===11.11?.722:1.047,1.431,x===18.81?1:0)
    }
    for(const x of [3.633,8.279,15.127,21.597,27.742,33.994])pipe(f,x,x>33?-5.862:x>20?-1.993:x>8?-2.987:-4.453)
    for(const [x,y]of [[2.563,-10.879],[14.469,-16.76],[35.611,-12.057]])pots(f,x,y,.588,.871)
    annaWire(f,[[.113,-19.835,.212],[4.183,-19.749,.157],[8.116,-18.611,.17],
      [11.466,-18.383,.207],[15.124,-17.171,.151],[18.811,-16.823,.158],
      [21.573,-16.023,.194],[27.835,-15.194,.196],[30.102,-14.785,.133],[33.987,-13.542,.115]],.025,iron)
  }
}
export function carmelShore(w,face,id,edge,bays,piece){
  const doors=carmelShoreCuts(id,edge)
  if(!doors)return false
  const f={...face,w,bar:(x,y,d,b,h,t,c,a=0,p=0)=>piece&&!p?piece(face,x,y,d,b,h,t,c,Math.min(b,h)<.076,a):face.box(x,y,d,b,h,t,c,a,p)}
  let a=0
  for(const [i,bay]of bays.entries()){
    if(bay.roof===bays[i+1]?.roof)continue
    const b=bay.centre+bay.width/2
    trim(f,a,b,bay.roof)
    if(bay.roof<6)attic(f,a,b,bay.roof)
    a=b
  }
  for(const cut of doors){
    if(cut.col==='gate')stPaulGate(f,cut)
    else if(cut.col==='kitchen')kitchen(f,cut)
    else if(cut.col==='hardware'||cut.col==='hatch')miceli(f,cut)
    else annaDoor(f,cut,cut.col,cut.r)
  }
  if(edge===THT||edge===W)modernFront(f,edge)
  if(edge!==THT)below(f,edge)
  return true
}
