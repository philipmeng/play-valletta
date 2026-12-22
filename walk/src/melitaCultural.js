import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {trim,consoleBracket,shopText} from './melitaShops.js'
import {surface,glass} from './storefront.js'
import {crown,pediment} from './merchantsStone.js'

// The two full OSM sides share a single timber gallery and a single roof.
// u increases towards St Paul on the first edge and along St Paul on the next.
const joint=35.46, end=Math.hypot(51.75,1.34), cap=23.41, deck=16.47
export const melitaCulturalSpan=15.60
export const melitaCulturalCuts=[
  [37.44,2.12,1.314,4.582],[40.127,.964,.684,2.238],
  [44.84,.936,.682,2.162],[46.62,.934,.71,2.159]
]
export const melitaCulturalReturnCuts=[[6.451,1.364,.816,2.725],[9.784,1.373,.947,3.072],[13.394,1.342,.821,3.527]]
const sides=[-1,1],pi=Math.PI,stone='stone',pale='light',aged='dark'
const green=0x1d4938,shadow=0x112e28,reed=0x32604d,edge=0x517264
const iron=0x282a27,ivory=0xeee9d9,brass=0xb59960,slate=0x4c4941
const panel=quad=>['mc-gallery',568,424,quad]
// Just the shutter and individual pane interiors of the Palazzo Parisio
// reference across the street. Carving, framing, supports and glass are 3D.
const louvre=panel([122,4,147,17,144,98,117,86])
const panes=[
  panel([337,138,348,145,349,168,337,163]),
  panel([357,151,367,156,369,181,358,176]),
  panel([376,161,385,166,387,192,377,188]),
  panel([392,173,401,179,404,206,394,201])
]
function cut(f,c,back){
  const [x,b,d,h]=c,y=f.grade(x)
  f.box(x,y+.029,-d*.5,b,.125,d+.064,pale)
  f.box(x,y+.5*h,-d+.03,b,h,.056,back)
  for(const s of sides)f.box(x+s*(b/2-.026),y+h*.5,-d*.5,.057,h,d,stone)
  return y
}
function service(f,c,k){
  const [x,b,d,h]=c,y=cut(f,c,shadow),z=-d+.119
  f.box(x,y+h*.5,z-.04,b-.117,h-.132,.071,k===1?0x3a392f:green)
  const n=k===1?5:7
  for(let i=1;i<n;i++)f.bar(x+(i/n-.5)*(b-.141),y+h*.49,z,.012,h-.228,.016,shadow)
  trim(f,x,y+h*.5,z,b-.162,h-.142,.052,shadow)
  f.ball(x+b*.308,y+1.006,z+.036,.031,.031,.055,brass)
  if(k===2)f.bar(x,y+1.838,z+.049,.24,.042,.023,iron)
  f.box(x,y+h+.16,.021,b+.446,.334,.149,k===1?aged:stone)
  if(k===1)for(const s of sides)f.box(x+s*b*.392,y+h-.157,z,.136,.291,.139,aged)
}
function grille(f,u,y,b,h,c){
  f.box(u,y+.5*h,.034,b+.103,h+.122,.075,aged)
  f.box(u,y+.5*h,.084,b,h,.033,0x242621)
  const n=Math.ceil(b/.088)
  for(let k=0;k<n;k++)f.bar(u+((k+.5)/n-.5)*b,y+h*.5,.137,.018,h,.028,c)
  for(const a of [.036,.376,.656,.977])f.bar(u,y+a*h,.141,b,.023,.029,c)
}
function oculus(f,u,y){
  f.solid(u,y,.069,new T.CircleGeometry(.477,32),0x201e18)
  const ring=(r,t,z,m)=>f.solid(u,y,z,new T.TorusGeometry(r,t,6,32),m)
  ring(.492,.075,.089,aged);ring(.526,.048,.152,pale);ring(.564,.019,.141,stone)
  for(let i=0;i<4;i++){
    const a=(i+.5)*pi/2
    const point=(x,h)=>[u+x*Math.cos(a)-h*Math.sin(a),y+x*Math.sin(a)+h*Math.cos(a),.131]
    f.bar(u+.23*Math.cos(a),y+.23*Math.sin(a),.124,.439,.018,.019,slate,a)
    for(const s of sides)annaWire(f,[[.093,0],[.225,.113],[.282,.177],[.222,.23],[.169,.19],[.196,.163]].map(([x,h])=>point(x,s*h)),.012,slate,9)
  }
}
function louvres(f,x,y,b,h,kind='plain',open=false){
  const high=kind==='hood',mid=kind==='frame'
  f.box(x,y+h/2,.035,b+.21,h+.21,.086,kind==='plain'?aged:stone)
  f.box(x,y+h/2,.082,b+.035,h+.027,.072,0x18211e)
  const w=(b-.076)*.5
  for(const s of sides){
    const u=x+s*(open?b*.5+w*.5:w*.5)
    f.bar(u,y+h/2,.144,w,h,.063,green)
    surface(f,louvre,u,y+.083,.182,w-.117,h-.166)
    trim(f,u,y+h/2,.194,w-.083,h-.084,.057,green)
    for(let k=.153;k<h-.116;k+=.086)f.bar(u,y+k,.197,w-.128,.043,.034,0x224337,0,.47)
    if(high)f.bar(u,y+h*.54,.209,w-.022,.087,.05,green)
    if(open)f.bar(x+s*b*.236,y+h/2,.163,.04,h,.041,reed)
    if(high||mid){
      f.box(x+s*(b*.5+.112),y+h/2,.093,.147,h+.28,.207,pale)
      f.box(x+s*(b*.5+.211),y+h/2,.138,.066,h+.368,.18,stone)
    }
  }
  if(open)glass(f.w,f,x,y+.047,.152,b-.072,h-.105)
  if(high||mid){
    f.box(x,y+h+.105,.09,b+.465,.184,.226,pale)
    f.box(x,y+h+.217,.125,b+.514,.067,.25,stone)
    f.box(x,y-.093,.113,b+.469,.156,.251,stone)
  }
  if(high)for(const [v,width,t,d,m]of [[h+.298,.559,.103,.377,stone],[h+.391,.718,.098,.56,pale],
    [h+.465,.747,.054,.601,aged],[-.159,.627,.096,.315,pale],[-.248,.536,.113,.227,stone]])
    f.box(x,y+v,d*.455,b+width,t,d,m)
}

// The lower pair of white iron guards bow out from the plane of the wall.
// The little trefoils and the pointed arches follow the same arc as the slab.
function bow(f,x,y,b){
  const R=b/2,d=t=>.127+.568*(1-t*t)
  const outline=new T.Shape();outline.moveTo(-R,.017);outline.lineTo(R,.017)
  for(let i=0;i<=16;i++){const t=1-i/8;outline.lineTo(t*R,-d(t)-.047)}
  outline.closePath()
  f.solid(x,y-.195,0,new T.ExtrudeGeometry(outline,{bevelEnabled:false,depth:.196}).rotateX(-pi/2),stone)
  consoleBracket(f,x,y-.19,.582,.362,.537)
  for(const h of [.04,.174,1.001]){
    const pts=Array.from({length:17},(_,i)=>[x+R*(i/8-1),y+h,d(i/8-1)])
    annaWire(f,pts,h>1?.021:.014,ivory,19)
  }
  const n=8
  for(let i=0;i<=n;i++){
    const a=i/n*2-1,X=x+a*R,D=d(a)
    f.bar(X,y+.516,D,.021,.958,.02,ivory)
    for(const h of [.232,.647])f.bar(X,y+h,D,.035,.034,.029,ivory)
    if(i===n)continue
    const point=(t,v)=>[X+t*b/n,y+v,d(a+2*t/n)]
    for(const s of sides){
      const side=(t,h)=>point(.5+t*s,h)
      annaWire(f,[side(.5,.565),side(.46,.701),side(.258,.795),side(0,.89),side(-.166,.977)],.011,ivory,8)
      annaWire(f,[side(.5,.279),side(.464,.193),side(.177,.129),side(.042,.208),side(.21,.231)],.01,ivory,7)
    }
    const [u,v,z]=point(.5,.841)
    for(let q=0;q<3;q++){
      const t=q*pi*2/3
      f.solid(u+.034*Math.sin(t),v+.032*Math.cos(t),z,new T.TorusGeometry(.032,.008,4,8),ivory)
    }
  }
}
function frontBalcony(f,u,y){
  f.box(u,y-.148,.593,3.202,.222,1.323,stone)
  f.box(u,y-.042,.636,3.291,.091,1.368,pale)
  for(const j of [-1,0,1])consoleBracket(f,u+j*1.157,y-.232,1.185,.362,j?1.548:.728,!!j)
  for(const s of sides){
    f.bar(u,y+.481+s*.417,1.228,3.141,.036,.041,ivory)
    for(let j=0;j<8;j++)f.bar(u+s*1.534,y+.475,.141+j*.148,.016,.847,.016,ivory)
    for(const h of [.069,.903])f.bar(u+s*1.534,y+h,.614,.034,.032,1.221,ivory)
  }
  for(let j=0;j<=19;j++){
    const X=u-1.515+j*3.03/19
    f.bar(X,y+.489,1.228,.019,.879,.023,ivory)
    if(j<19)for(const h of [.157,.813])f.solid(X+.079,y+h,1.228,new T.TorusGeometry(.063,.01,4,10),ivory)
  }
}

// Six gold characters remain visible at small scale on the dark timber
// centre panel. Use individual strokes so offline systems with no CJK font
// still show 中国文化中心 in the correct order.
const glyphs=[
  ['18,25 18,71','18,26 80,26 80,69 18,69','48,7 48,93'],
  ['12,10 12,92','12,10 88,10 88,90 12,90','27,29 73,29','30,47 70,47','25,72 76,72','48,29 48,71','61,55 68,64'],
  ['44,7 54,19','8,30 91,28','28,31 38,52 56,70 86,89','69,31 59,51 40,73 10,90'],
  ['34,9 21,33 7,51','24,30 23,92','52,8 51,78 55,86 80,86 87,80 88,67','84,25 70,42 36,66'],
  ['18,25 18,71','18,26 80,26 80,69 18,69','48,7 48,93'],
  ['42,11 57,25','19,42 13,64 7,72','33,34 31,70 34,81 43,85 62,85 69,79 73,62','77,36 87,49 93,64']
]
function lettering(f,x,y,d){
  for(const [i,g]of glyphs.entries())for(const strokes of g){
    const points=strokes.split(' ').map(p=>p.split(',').map(Number))
    for(let k=1;k<points.length;k++){
      const [a,b]=points[k-1],[c,h]=points[k]
      f.bar(x+(i-2.5)*.34+(a+c-100)*.00165,y-(b+h-100)*.00179,d,
        Math.hypot((c-a)*.0033,(b-h)*.00358)+.009,.019,.012,0xd0ab69,Math.atan2((b-h)*.00358,(c-a)*.0033))
    }
  }
}
function portal(f){
  const c=melitaCulturalCuts[0],[x,b,d,h]=c,y=cut(f,c,shadow),lintel=y+h
  for(let k=0;k<3;k++){
    const t=.458+k*.25
    f.box(x,y+.073+k*.153,-t/2-k*.219+.157,b+.06,.156,t,slate)
    f.box(x,y+.144+k*.153,.135-k*.343,b+.08,.036,.182,0xa9a493)
  }
  const z=-d+.126
  for(const s of sides){
    const u=x+s*.493
    f.box(u,y+2.515,z,.967,4.092,.127,green)
    for(let i=0;i<5;i++)for(const side of sides){
      const v=u+side*.228,H=y+.901+i*.783
      f.bar(v,H,z+.082,.395,.668,.058,shadow)
      trim(f,v,H,z+.116,.372,.647,.051,reed)
      f.bar(v,H,z+.134,.296,.527,.041,green)
    }
    f.solid(x+s*.183,y+1.997,z+.198,new T.TorusGeometry(.093,.017,6,15),brass)
    f.ball(x+s*.183,y+2.104,z+.199,.063,.054,.045,brass)
    for(const [dx,w,p,t,m]of [[.07,.156,.062,.186,pale],[.224,.204,.058,.137,stone],[.353,.072,.092,.208,pale]]){
      f.box(x+s*(b*.5+dx),y+h*.5,p,w,h+.103,t,m)
    }
    f.box(x+s*1.286,y+.502,.125,.467,1.053,.305,pale)
    f.box(x+s*1.285,lintel+.428,.067,.431,.829,.196,stone)
    f.box(x+s*1.317,lintel+.723,.18,.523,.13,.266,pale)
    f.bar(x+s*1.312,lintel+1.243,.434,.183,.115,.148,iron,0,.32)
    f.bar(x+s*1.312,lintel+1.256,.522,.14,.074,.021,0x8b9390,0,.32)
  }
  f.box(x,lintel+.071,.119,2.443,.152,.324,pale)
  f.box(x,lintel+.561,.131,2.329,.756,.136,0x36261e)
  trim(f,x,lintel+.56,.214,2.262,.693,.043,0x674832)
  lettering(f,x,lintel+.579,.236)
  pediment(f,x,lintel+1.182,3.171,.691,false,.266)
  f.box(x,lintel+1.021,.128,2.937,.172,.302,stone)
  f.bar(x-1.546,y+1.796,.146,.307,.422,.051,brass)
  f.bar(x-1.546,y+1.855,.176,.081,.075,.016,0x844031)
  for(let k=0;k<3;k++)f.bar(x-1.546,y+1.777-.031*k,.176,.221,.009,.024,0x594430)
  f.box(x-.994,y+2.087,-.264,.105,.096,.238,iron)
  f.bar(x+1.518,y+3.262,.147,.16,.21,.068,0x8b8475)
  f.bar(x+1.488,lintel+.519,.231,.144,.264,.062,ivory)
  f.ball(x+1.488,lintel+.619,.266,.051,.042,.034,0x8f2f22)
}

// A local tangent for the two end lights, the mitred corner and its one
// diagonal console. Retain the two actual wall normals from the OSM ring.
function rotated(f,x,d,angle){
  const w=f.w,yaw=f.yaw+angle,c=Math.cos(angle),s=Math.sin(angle)
  const at=(u,z)=>f.at(x+u*c+z*s,d-u*s+z*c)
  return annaFrame(w,{at,yaw,
    box(u,y,z,b,h,D,m,r=0,p=0){const [X,Z]=at(u,z);w.box(X,y,Z,b,h,D,m,yaw,r,p)},
    solid(u,y,z,g,m){const [X,Z]=at(u,z);w.mesh(g,m,X,y,Z,yaw)},
    ball(u,y,z,b,h,D,m,n=7){const [X,Z]=at(u,z);w.ball(X,y,Z,b,h,D,m,n)}
  })
}
function lightRun(f,a,b,n,y,h,d,open=false){
  // Every raised panel on the corner gallery sits below a separate pane.
  const pitch=(b-a)/n
  const w=b-a,x=(a+b)/2
  f.box(x,y+h*.5,d-.091,w,h,.157,shadow)
  for(let j=0;j<n;j++){
    const u=a+pitch*(j+.5),p=pitch-.118
    f.bar(u,y+.463,d+.012,pitch-.036,.873,.076,green)
    trim(f,u,y+.46,d+.052,p,.531,.047,reed)
    f.bar(u,y+.456,d+.076,p-.112,.367,.059,0x27523e)
    if(!open){
      surface(f,panes[j%4],u,y+1.007,d+.006,pitch-.07,h-1.105)
      f.bar(u,y+h-.682,d+.048,pitch,.085,.105,green)
      f.bar(u,y+h-.777,d+.056,pitch,.036,.127,edge)
      if(n>4)f.bar(u-pitch/2+.091,y+1.287,d+.091,.019,.425,.016,reed,-.243)
    }
  }
  for(let k=0;k<=n;k++){
    const u=a+k*pitch
    f.bar(u,y+h*.5,d+.042,k===0||k===n?.105:.085,h,.113,green)
    f.bar(u-.027,y+h*.5,d+.104,.015,h,.025,reed)
  }
  if(!open)glass(f.w,f,x,y+1.004,d+.05,w-.081,h-1.124)
  for(const [v,H,D,m]of [[.067,.127,.214,green],[.887,.054,.239,reed],[.959,.097,.287,shadow],
    [h-.111,.109,.21,green],[h-.027,.098,.302,shadow],[h+.058,.067,.394,green]]){
    if(open&&v<.88)continue
    f.box(x,y+v,d-.016,w+.045,H,D,m)
  }
}
function balconyRoom(f,x,y,W,H,lights,open=false){
  const d=.881
  f.box(x,y-.131,.462,W+.169,.223,1.022,stone)
  f.box(x,y-.033,.467,W+.193,.091,1.068,pale)
  for(const s of sides)consoleBracket(f,x+s*W*.389,y-.222,.926,.263,.816)
  lightRun(f,x-W*.5,x+W*.5,lights,y,H,d,open)
  for(const s of sides){
    const g=rotated(f,x+W*.5*s,d*.5,s*pi/2)
    lightRun(g,-d*.5,d*.5,1,y,H,0,open);g.finish()
  }
  if(!open)f.box(x,y+H+.089,.469,W+.354,.088,1.287,shadow)
}
function consoleStone(f,u,depth,short=false){
  const h=short?.734:1.69,y=deck-.236
  consoleBracket(f,u,y,depth,.379,h,!short)
  f.box(u,y-.229,depth*.946,.364,.344,.156,stone)
  trim(f,u,y-.234,depth*1.01,.255,.227,.038,0xdbc8a7)
  if(short)return
  for(const k of [-1,0,1])annaWire(f,[[.478,.889],[.636,.701],[.84,.507],[1.303,.326],[1.538,.226]]
    .map(([a,b])=>[u+k*.084,y-a,b*depth]),.024,pale,8)
  f.box(u,y-1.534,.157,.447,.096,.386,stone)
}
// The case closes on a single horizontal L-shaped platform. Its diagonal
// soffit, glazed light and volute have the same centreline.
function wrap(f){
  const W=6.081, D=1.171, side=.402
  const angle=Math.atan2(1.96,90.62)-f.yaw
  const returnFrame=rotated(f,end,0,angle)
  const C=Math.cos(angle),S=Math.sin(angle),B=[end-side*C+D*S,side*S+D*C]
  const A=[end+side,D],length=Math.hypot(B[0]-A[0],B[1]-A[1])
  const diagonal=rotated(f,(A[0]+B[0])/2,(A[1]+B[1])/2,Math.atan2(A[1]-B[1],B[0]-A[0]))
  function platform(y,h,r,m){
    const corners=[[end-W,.011],[end-W,D+r],[A[0]+.425*r,D+r],[B[0]+r,B[1]+.425*r],
      [end+W*C+(D+r)*S,-W*S+(D+r)*C],[end+W*C,-W*S],[end,.011]]
    const outline=new T.Shape(corners.map(([u,v])=>new T.Vector2(u-end,-v)))
    f.solid(end,y,0,new T.ExtrudeGeometry(outline,{depth:h,bevelEnabled:false}).rotateX(-pi/2),m)
  }
  platform(deck-.243,.167,.035,stone);platform(deck-.086,.103,.091,pale)
  platform(deck+3.047,.096,.229,shadow)
  lightRun(f,end-W,end+side,8,deck,3.034,D)
  lightRun(returnFrame,-side,W,8,deck,3.034,D)
  lightRun(diagonal,-length*.5,length*.5,1,deck,3.034,0)
  for(const [owner,x,s]of [[f,end-W,-1],[returnFrame,W,1]]){
    const g=rotated(owner,x,D*.5,s*pi*.5)
    lightRun(g,-D/2,D/2,1,deck,3.034,0);g.finish()
  }
  for(const d of [.756,1.879,3.176,4.569,5.721]){
    consoleStone(f,end-d,1.071,d===3.176)
    consoleStone(returnFrame,d,1.071,d===3.176)
  }
  const support=rotated(f,end,0,angle*.5)
  consoleStone(support,0,1.064)
  for(const g of [support,diagonal,returnFrame])g.finish()
}
function flag(f,x,Y,d,size,roof=false){
  // A folded flag can be read from either direction. The star points
  // follow its local warp and each small star points at the large one.
  const W=size,H=size*2/3,z=d+.035
  const pos=(u,v)=>roof?[x-u*W,Y-H*v-.143*u+.081*Math.sin(u*6.6+2*v)*u,
    z+(.244*Math.sin(u*8.21-v*2.09)+.037*Math.sin(u*15))*u]:
    [x+W*(-.354*u+.086*Math.sin(u*7+v*1.123)*u),
      Y-H*v*.565-W*(.699*u+.047*u*u+.048*Math.sin(6*u+v*2.35)*u),
      z-H*v*.824+W*(.269*u+.069*Math.sin(5.61*u-v*2.23)*u)]
  const g=new T.PlaneGeometry(1,1,34,22),{position:p,uv}=g.attributes
  for(let j=0;j<p.count;j++)p.setXYZ(j,...pos(uv.getX(j),1-uv.getY(j)))
  g.computeVertexNormals()
  const mat=(name,color)=>f.w.mats[name]??(f.w.mats[name]=new T.MeshLambertMaterial({name,color,side:T.DoubleSide}))
  f.solid(0,0,0,g,mat('China Cultural Centre · cloth',0xc61d26))
  for(const [a,b,r]of [[5,5,3],[10,2,1],[12,4,1],[12,7,1],[10,9,1]]){
    const theta=a===5?-pi/2:Math.atan2(5-b,5-a)
    const plate=new T.BufferGeometry(),pts=[...pos(a/30,b/20)],indices=[]
    for(let j=0;j<10;j++){
      const t=theta+j*pi/5,R=(j%2?.382:1)*r
      pts.push(...pos((a+R*Math.cos(t))/30,(b+R*Math.sin(t))/20))
      indices.push(0,j+1,(j+1)%10+1)
    }
    plate.setAttribute('position',new T.Float32BufferAttribute(pts,3))
    plate.setAttribute('uv',new T.Float32BufferAttribute(new Array(22).fill(.5),2))
    plate.setIndex(indices);plate.computeVertexNormals()
    for(const s of sides)f.solid(roof?0:s*.013,0,roof?s*.015:0,plate,mat('China Cultural Centre · stars',0xffdc52))
  }
}
function mast(f){
  const x=39.056,Y=f.grade(x)+4.21,H=Y+1.796,D=2.813
  f.box(x,Y,.138,.153,.28,.061,slate)
  annaWire(f,[[x,Y,.132],[x,Y+.898,1.472],[x,H,D]],.028,greyMetal,5)
  annaWire(f,[[x,Y-1.569,.149],[x,Y-.61,.91],[x,H-.734,D-1.086]],.008,greyMetal,6)
  f.ball(x,H,D,.056,.056,.056,brass)
  flag(f,x,H-.106,D-.148,1.924)
  f.column(end-.236,cap+1.627,-.342,.026,.047,3.577,greyMetal)
  flag(f,end-.236,cap+3.288,-.342,2.313,true)
}
const greyMetal=0x969384
function cornerLight(f){
  const g=rotated(f,end-.08,.091,pi*.25)
  const y=10.957
  g.box(0,y-.152,.107,.109,.635,.101,iron)
  g.box(0,y+.084,.514,.041,.04,1.011,iron)
  annaWire(g,[[0,y-.425,.275],[0,y-.464,.197],[0,y-.217,.283],[0,y+.031,.642],[0,y+.092,.884]],.025,iron,9)
  for(const [h,top,bottom,H,m]of [[.104,.269,.21,.112,iron],[.459,.356,.266,.643,0xddd8c7],[.773,.423,.397,.082,iron],[.906,.068,.423,.243,iron]])
    g.solid(0,y+h,1.078,new T.CylinderGeometry(top,bottom,H,4).rotateY(pi/4),m)
  for(const a of sides)for(const b of sides)g.bar(a*.221,y+.444,1.078+b*.221,.035,.672,.038,iron,-a*.093,b*.093)
  g.ball(0,y+1.065,1.078,.084,.099,.084,iron)
  g.finish()
}
function security(f,x,y,s){
  f.box(x,y,.181,.152,.211,.124,ivory)
  f.bar(x,y-.132,.248,.037,.189,.164,greyMetal,0,-.475)
  const a=.402*s,g=rotated(f,x,.345,a)
  g.solid(0,y-.108,.091,new T.CylinderGeometry(.063,.083,.316,10).rotateX(pi*.5-.2),ivory)
  g.solid(0,y-.143,.25,new T.CylinderGeometry(.052,.05,.016,10).rotateX(pi*.5-.2),iron)
  g.finish()
}

function body(f,a,b,top,ret){
  const mid=(a+b)/2,W=b-a
  // The 2018 survey has a second, recessed roof behind the street crown.
  if(!ret){
    const angle=Math.atan2(1.96,90.62)-f.yaw,L=melitaCulturalSpan
    // A single extrusion avoids overlaying two nearly coplanar boxes
    // where the two street alignments differ from a right angle.
    const outline=new T.Shape()
    outline.moveTo(0,0);outline.lineTo(W,0)
    outline.lineTo(W+Math.cos(angle)*L,Math.sin(angle)*L)
    outline.lineTo(0,Math.sin(angle)*L);outline.closePath()
    if(top<cap)f.solid(a,top,0,new T.ExtrudeGeometry(outline,{depth:cap-top,bevelEnabled:false}).rotateX(-pi/2),stone)
    const h=29.807
    f.box(mid-.778,(h+cap-.094)/2,-9.017,11.959,h-cap+.094,11.62,stone)
    f.box(mid-.778,h-.119,-9.017,12.152,.219,11.748,pale)
    for(let j=0;j<4;j++)for(const v of [24.24,26.981]){
      const u=mid-5.214+j*2.91
      f.box(u,v+.801,-3.167,1.177,1.602,.119,shadow)
      f.bar(u,v+.801,-3.075,.069,1.623,.064,green)
      f.box(u,v-.05,-3.094,1.447,.104,.308,pale)
    }
  }
  crown(f,a,b,cap-.196,.496)
  for(const [y,H,d,m]of [[10.942,.284,.209,stone],[11.133,.078,.254,pale],[15.553,.305,.226,stone],[15.738,.108,.314,pale],[22.546,.118,.249,stone],[23.258,.081,.556,aged],[23.342,.146,.464,pale]])
    f.box(mid,y,d*.433,W,H,d,m)
  const X=ret?.452:b-.447
  f.box(X,14.974,.064,.916,16.077,.149,stone)
  f.box(X,21.593,.113,1.027,1.741,.239,pale)
  f.box(X,22.432,.163,1.267,.179,.393,stone)
  f.box(X,6.781,.087,.927,5.961,.182,stone)
  f.box(X,6.282,.17,.947,.237,.259,pale)
  for(let j=0;j<3;j++){
    const x=a+W*(j+.5)/3
    f.box(x,21.701,.034,W/3-.56,1.302,.073,stone)
  }
}
function fittings(f){
  const u=46.206
  f.column(u,13.09,.196,.072,.072,6.545,slate,9)
  for(const y of [10.447,11.913,14.072,16.046])f.column(u,y,.196,.093,.093,.061,iron,9)
  annaWire(f,[[u,9.923,.196],[u,9.721,.237],[u,9.603,.395]],.071,slate,7)
  for(const h of [12.322,14.54]){
    f.box(u+.422,h,.053,.446,.274,.083,aged);f.box(u+.422,h,.11,.374,.214,.033,iron)
    for(let i=-2;i<=2;i++)f.bar(u+.422+i*.068,h,.141,.016,.216,.025,slate)
  }
  // The wall-mounted pot, weathered intercom, surface cables and two
  // box cameras are particularly legible from the bottom of the street.
  f.column(47.507,10.348,.249,.189,.092,.246,0x955139,14)
  f.column(47.507,10.472,.249,.207,.205,.035,0x684639,14)
  f.column(47.507,10.496,.249,.177,.185,.018,0x352a21,14)
  for(const s of sides)annaWire(f,[[47.507,10.835,.128],[47.507+s*.128,10.487,.303]],.009,iron,2)
  const wire=(pts,n=10)=>annaWire(f,pts,.012,slate,n)
  wire([[45.379,9.216,.128],[46.375,9.182,.286],[47.504,9.178,.221],[49.01,9.124,.141],[50.341,9.033,.182],[50.641,9.163,.226],[51.621,9.091,.211]],19)
  wire([[46.902,14.512,.121],[46.921,12.666,.134],[46.953,9.42,.168],[47.374,9.183,.148]])
  for(let j=0;j<3;j++)wire([[50.464+j*.051,9.11,.193],[50.497+j*.041,8.83,.245],[50.467+j*.049,7.083,.159],[50.465+j*.054,6.359,.132]])
  f.box(50.225,8.097,.211,.191,.242,.139,greyMetal)
  f.column(50.225,7.879,.298,.089,.152,.167,ivory,10)
  f.ball(50.225,7.79,.298,.119,.072,.119,iron)
  security(f,51.083,8.327,-1)
}
export function melitaCultural(w,face,top){
  const f=annaFrame(w,face)
  body(f,joint,end,top,false)
  portal(f)
  for(let i=1;i<4;i++)service(f,melitaCulturalCuts[i],i)
  for(const u of [40.127,46.62])oculus(f,u,7.786)
  grille(f,42.309,4.266,1.106,1.041,slate)
  grille(f,49.112,4.174,1.427,.977,iron)
  const x=42.309
  f.box(x,7.435,.057,1.309,2.827,.114,aged)
  f.box(x,7.386,.127,1.099,2.773,.065,0x40352c)
  for(const s of sides)f.box(x+s*.59,7.407,.156,.126,2.819,.193,stone)
  for(let i=-3;i<=3;i++)f.bar(x+i*.143,6.641,.314,.026,1.142,.031,ivory)
  for(const y of [6.061,7.194])f.bar(x,y,.311,1.034,.032,.052,ivory)
  louvres(f,44.84,6.838,1.063,2.068,'plain',true)
  louvres(f,49.084,6.683,1.201,2.269)
  for(const u of [37.44,42.309,44.84,49.084]){
    const main=u===37.44,plain=u===42.309
    louvres(f,u,main?10.815:plain?11.779:11.344,main?1.473:1.22,main?3.296:plain?2.303:2.702,'frame')
    if(u<46)louvres(f,u,main?16.594:16.623,main?1.465:1.374,3.109,'hood',main)
  }
  frontBalcony(f,37.44,16.477)
  bow(f,44.84,11.264,1.898);bow(f,49.084,11.264,2.074)
  fittings(f);mast(f);wrap(f);cornerLight(f)
  f.finish()
  return true
}

function boarded(f){
  // VAL 268, oil-painted case with a weathered planked shutter and a
  // common steel locking strap. Its old exhibition notice is historical.
  const x=2.889,y=f.grade(x),W=2.671,teal=0x678478,base=0x47594f
  f.box(x,y+1.523,.078,W,3.054,.168,base)
  for(let j=0;j<3;j++){
    const u=x+(j-1)*W/3
    f.bar(u,y+.393,.191,.849,.639,.073,0x657166)
    trim(f,u,y+.395,.238,.75,.473,.052,base)
    for(let k=0;k<5;k++){
      const v=u+(k-2)*.159
      f.bar(v,y+1.586,.191,.152,1.64,.063,[0x708476,teal,0x6b796c,0x85938a,0x778c7c][(k+3*j)%5])
      for(let n=0;n<4;n++){
        const h=.889+((j*13+k*17+n*19)%69)*.021
        f.bar(v+.023*Math.cos(k*21+n),y+h,.226,.006+.005*(n%3),.04+.022*((j+n+k)%6),.007,n%2?0x958775:0x515e55)
      }
    }
    for(const s of sides){
      f.ball(u+s*.228,y+.781,.249,.029,.035,.031,slate)
      f.bar(u+s*.414,y+1.441,.226,.059,2.131,.063,base)
    }
  }
  for(const [v,h,d,m]of [[.119,.087,.236,base],[.703,.064,.279,base],[1.254,.048,.307,0x604736],
    [2.468,.081,.295,base],[2.737,.426,.223,0x485446],[2.999,.062,.382,0x727b68]])
    f.box(x,y+v,d*.5,W+.078,h,d,m)
  f.bar(x-.88,y+2.147,.255,.519,.311,.024,ivory)
  for(const [j,t]of ['ART','EXHIBITION','ON SALE'].entries())shopText(f,x-.88,y+2.246-.098*j,.276,j===0?.162:.467,.092,t,j===2?'#efeae0':'#262623',j===2?'#363531':null)
}
function stPaulDoor(f,i){
  const c=melitaCulturalReturnCuts[i],[x,b,d,h]=c,g=cut(f,c,shadow),z=-d+.128
  const main=i===2,paint=main?green:i===1?0x4a3429:0x403d33
  f.box(x,g+h*.5,z-.061,b-.115,h-.102,.126,paint)
  const height=main?h-.948:h-.178
  if(main){
    f.box(x,g+h-.449,z+.015,b-.128,.753,.079,iron)
    for(let j=0;j<3;j++){
      const u=x+(j-1)*.347
      for(const s of sides)annaWire(f,[[u,g+h-.79,z+.087],[u+s*.139,g+h-.67,z+.087],
        [u+s*.143,g+h-.284,z+.087],[u,g+h-.227,z+.089],[u-s*.077,g+h-.336,z+.09]],.014,slate,7)
    }
    f.box(x,g+h-.905,.019,b+.094,.153,.163,pale)
    f.bar(x,g+1.446,z+.149,.28,.071,.024,brass)
    f.box(x,g+.131,-.269,b,.228,.613,pale)
  }
  for(const s of sides){
    for(let j=0;j<2;j++)trim(f,x+s*b*.21,g+.115+(j+.5)*height*.5,z+.05,b*.327,height*.5-.143,.047,paint)
    f.ball(x+s*.102,g+1.139,z+.105,.034,.039,.054,brass)
  }
  if(i===0){
    f.box(x+b*.824,g+1.264,.061,.34,.721,.146,pale)
    for(let j=0;j<5;j++)f.bar(x+b*.824,g+.991+.132*j,.149,.27,.063,.036,slate)
  }
}
export function melitaCulturalReturn(w,face,top){
  const f=annaFrame(w,face),b=melitaCulturalSpan
  body(f,0,b,top,true)
  boarded(f)
  for(let k=0;k<3;k++)stPaulDoor(f,k)
  for(const u of [2.889,6.451,9.784,13.394]){
    if(u!==6.451)louvres(f,u,u===2.889?7.043:6.928,1.22,2.381,'plain')
    if(u!==2.889)louvres(f,u,11.663,1.267,2.377,'frame')
    if(u>6)louvres(f,u,16.655,1.442,3.063,'hood')
  }
  balconyRoom(f,2.889,11.167,2.916,2.836,4)
  balconyRoom(f,6.451,6.989,2.789,3.003,4)
  balconyRoom(f,13.394,11.213,2.772,1.01,3,true)
  balconyRoom(f,13.394,16.493,2.933,1.014,3,true)
  f.box(9.784,6.943,.319,2.371,.188,.726,pale)
  for(const h of [7.066,8.034])f.bar(9.784,h,.64,2.242,.031,.036,iron)
  for(let j=0;j<13;j++){
    const u=8.73+.176*j
    f.bar(u,7.538,.646,.016,.962,.018,iron)
    if(j!==12)for(const h of [7.188,7.907])f.solid(u+.088,h,.647,new T.TorusGeometry(.073,.011,4,10),iron)
  }
  for(const s of sides){
    f.box(13.394+s*.493,8.387,.052,.686,.813,.122,0x332e27)
    f.box(13.394+s*.493,9.476,.06,.686,.809,.126,0x3d362e)
  }
  // Plaque at the meeting with the blue gallery house, partly legible
  // in the side view. Leave the inscription unspecified.
  f.bar(b-.446,5.593,.137,.708,.391,.041,ivory)
  for(let i=0;i<4;i++)f.bar(b-.446,5.702-.057*i,.163,.497+.05*(i%2),.012,.009,slate)
  security(f,.612,8.317,1)
  annaWire(f,[[.09,9.108,.188],[.453,9.022,.214],[.834,9.058,.194],[1.037,8.965,.167],[1.024,8.48,.155],[.631,8.423,.172]],.014,slate)
  f.finish()
  return true
}
