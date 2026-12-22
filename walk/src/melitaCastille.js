import * as T from 'three'
import {annaFrame,annaWire as wire} from './annaStreet.js'
import {arc,crown} from './merchantsStone.js'
import {trim,shopText,consoleBracket} from './melitaShops.js'
import {glass,surface} from './storefront.js'

// Canberra House, 4–9 Triq San Pawl. The 2018 laser pass saw the
// rebuilding work behind this elevation. The roofline here is estimated
// from the surviving cornice and its neighbour, not the old site level.
export const melitaCastilleTop=18.30
export const melitaCastilleCuts=[
  [1.51,1.131,.846,4.317],
  [3.95,1.036,.631,3.934],
  [6.01,1.495,1.25,4.302],
  [8.12,1.039,.648,3.934],
  [10.27,1.128,.803,3.64]
]
const W=11.82,S=[-1,1],pi=Math.PI
const pale='light',stone='stone',white=0xf2ecdf,steel=0x5c615e,navy=0x152542,
  edge=0x243758,brass=0xb49759,iron=0xeeeae2,ink=0x192226
const floor=6.307
const slate=[
  ['prv-angle',1920,1280,[671,719,691,715,689,766,670,776]],
  ['prv-angle',1920,1280,[684,776,701,770,700,810,684,815]]
]

function innerArch(f,x,y,b,r,d,mat){
  const p=new T.Shape().moveTo(-b/2,r+.024)
  p.lineTo(b/2,r+.024)
  for(let k=0;k<=22;k++)p.lineTo(.5*b*Math.cos(pi*k/22),r*Math.sin(pi*k/22))
  p.closePath()
  f.solid(x,y,-d+.02,new T.ExtrudeGeometry(p,{depth:d+.045,bevelEnabled:false}),mat)
}
function roundel(f,x,y,d,r,c){
  for(const a of [.69,.91])f.solid(x,y,d,new T.TorusGeometry(a*r,.023*r,4,21),c)
  for(let i=-1;i<=1;i++){
    const u=x+.159*i*r
    f.bar(u,y,d,.045*r,.686*r,.018,c)
    f.bar(u,y+.375*r,d,.09*r,.061*r,.018,c)
  }
  for(const a of [-.387,.464])f.bar(x,y+a*r,d,.554*r,.049*r,.019,c)
}
function sideLight(f,x,y,z,b,h,upper){
  f.bar(x,y+h/2,z-.064,b,h,.118,navy)
  const mid=upper?.758:.653
  for(const s of S){
    const u=x+s*b*.237
    for(const [a,v] of [[0,mid],[mid,1]]){
      const q=y+h*a+.056,H=h*(v-a)-.109,B=b*.439
      if(upper)surface(f,slate[s===1?1:0],u,q,z+.004,B,H)
      else{
        f.bar(u,q+H/2,z+.014,B,H,.036,0xcacac3)
        trim(f,u,q+H/2,z+.035,B-.111,H-.16,.019,0xb0b3ac)
      }
      glass(f.w,f,u,q,z+.047,B,H)
    }
    if(upper){
      f.bar(u,y+h*.442,z+.074,.016,h*.591,.029,0x797c77)
      f.bar(u,y+h*.498,z+.076,b*.433,.019,.033,0x97978a)
    }
  }
  trim(f,x,y+h/2,z+.055,b-.059,h-.061,.066,navy)
  f.bar(x,y+h/2,z+.069,.067,h,.068,navy)
  f.bar(x,y+mid*h,z+.071,b,.094,.081,navy)
  for(const p of upper?[.883]:[.189,.375,.516,.831])f.bar(x,y+h*p,z+.061,b-.06,.04,.04,edge)
  if(upper){
    f.bar(x+.041,y+1.134,z+.122,.038,.139,.039,steel)
    f.bar(x+.098,y+1.153,z+.146,.122,.031,.041,0xaaa79d)
  }
}
function surround(f,x,y,b,h,upper,centre=false){
  for(const s of S){
    for(const [off,w,d]of [[.062,.143,.115],[.137,.045,.163],[.174,.043,.127]])
      f.box(x+s*(b/2+off),y+h/2,.5*d,w,h+.032,d+.062,w>.1?stone:pale)
    f.box(x+s*(b/2+.176),y+h-.096,.074,.075,.328,.176,pale)
  }
  f.box(x,y+h+.086,.062,b+.46,.194,.178,stone)
  f.box(x,y+h+.032,.102,b+.224,.064,.129,pale)
  f.box(x,y+h+.187,.115,b+.502,.075,.168,pale)
  if(!upper){
    f.box(x,y-.094,.127,b+.391,.194,.33,pale)
    f.box(x,y-.229,.091,b+.284,.082,.221,stone)
  }else{
    const B=centre?b+.131:b+.719
    f.box(x,y+h+.332,.096,B-.184,.211,.222,stone)
    f.box(x,y+h+.451,.141,B-.099,.085,.329,pale)
    f.box(x,y+h+.536,.182,B+.016,.107,.396,stone)
    if(centre)for(const s of S){
      wire(f,[[x+s*(b/2+.174),y+h-.106,.146],[x+s*(b/2+.213),y+h+.166,.146],
        [x+s*(b/2+.061),y+h+.223,.164],[x+s*(b/2-.028),y+h+.325,.164]],.039,0xd1bc98)
    }
  }
}
function sideDoor(f,cut){
  const [x,b,d]=cut,y=f.grade(x),z=-d+.123
  f.box(x,y-.055,-d/2,b,.248,d+.095,pale)
  f.bar(x,y+1.245,z-.044,b-.023,2.461,.089,navy)
  trim(f,x,y+1.245,z+.015,b-.126,2.256,.037,edge)
  for(const s of S){
    f.bar(x+s*b*.5,y+1.2,.058,.114,2.45,.137,0xcfb893)
    for(const [q,H]of [[.473,.521],[1.373,.911],[2.098,.302]]){
      trim(f,x+s*b*.201,y+q,z+.019,b*.343,H,.026,edge)
      f.bar(x+s*b*.199,y+q,z+.007,b*.311,H-.076,.031,navy)
    }
  }
  f.bar(x,y+1.23,z+.032,.042,2.319,.025,edge)
  f.box(x,y+2.426,.051,b+.156,.164,.143,stone)
  f.bar(x,y+3.345,z-.058,b,1.967,.08,ink)
  // A deep oval grating stands over the small blue door. Build the full
  // reveals and clip each run of the diamond grating to the oval.
  const B=b*.469,H=.778,V=y+3.354
  const p=new T.Shape().moveTo(-b/2,-.96)
  p.lineTo(b/2,-.96).lineTo(b/2,.99).lineTo(-b/2,.99).closePath()
  const hole=new T.Path()
  hole.absellipse(0,0,B,H,0,2*pi,true)
  p.holes.push(hole)
  f.solid(x,V,-d+.155,new T.ExtrudeGeometry(p,{depth:d-.084,bevelEnabled:false,curveSegments:16}),stone)
  arc(f,x,V,.081,B*2,H,.091,.153,pale,20)
  const bottom=new T.Shape().moveTo(-B-.091,0)
  for(const outer of [1,0])for(let j=0;j<=20;j++){
    const a=(outer?20-j:j)*pi/20
    bottom.lineTo(Math.cos(a)*(B+.091*outer),-Math.sin(a)*(H+.091*outer))
  }
  f.solid(x,V,.004,new T.ExtrudeGeometry(bottom,{depth:.153,bevelEnabled:false}),pale)
  for(const s of S)for(let i=-6;i<=6;i++){
    const c=i*.198,K=1/(B*B)+1/(H*H),m=-s*c/(H*H*K)
    const D=m*m+(1-c*c/(H*H))/K
    if(D<=0)continue
    f.bar(x+m,V+s*m+c,.058,Math.sqrt(8*D),.022,.024,iron,s*pi/4)
  }
}
function wingWindow(f,[x,b,d,h],arched){
  const y=f.grade(x),bottom=y+(arched?1.061:.957)
  f.box(x,(bottom+y)/2-.057,-d/2,b,bottom-y+.135,d+.111,stone)
  if(!arched){
    sideLight(f,x,bottom,-d+.118,b-.049,y+h-bottom,false)
    surround(f,x,bottom,b,y+h-bottom,false)
    for(const level of [y+4.637,y+4.739])f.box(x,level,.143,b+.547,.109,.367,level>y+4.7?pale:stone)
  }else{
    innerArch(f,x,y+h-b/2,b,b/2,d,pale)
    arc(f,x,y+h-b/2,.082,b,b/2,.131,.194,stone)
    for(const s of S)f.box(x+s*(b/2+.067),(bottom+y+h-b/2)*.5,.069,.144,y+h-b/2-bottom,.164,stone)
    f.box(x,bottom-.034,.102,b+.291,.132,.252,pale)
    const H=y+h-bottom
    f.bar(x,bottom+H/2,-d+.066,b-.042,H,.111,navy)
    surface(f,slate[0],x,bottom,-d+.13,b-.076,H-.044,null,b*.5)
    f.bar(x,bottom+H/2,-d+.164,.045,H,.057,navy)
    for(const q of [.382,.761])f.bar(x,bottom+H*q,-d+.164,b,.069,.07,navy)
    f.box(x,y+.366,.056,.89,.692,.156,stone)
    f.bar(x,y+.315,.131,.668,.454,.047,0x483e38)
    arc(f,x,y+.492,.152,.675,.139,.066,.174,pale)
    for(let j=0;j<6;j++)f.bar(x+.111*(j-2.5),y+.361,.159,.015,.486,.031,iron)
  }
}
function gateway(f,[x,b,d,h]){
  const y=f.grade(x),z=-d+.141,head=y+3.515,r=h-3.515
  f.box(x,y-.068,-d/2+.074,b+.096,.317,d+.202,pale)
  f.box(x,y+.103,-d*.53,b-.034,.136,d*.79,stone)
  f.bar(x,y+1.616,z-.057,b,3.078,.099,navy)
  trim(f,x,y+1.606,z+.003,b-.081,2.967,.048,edge)
  for(const s of S){
    const u=x+s*b*.233
    for(const [v,H]of [[.681,.721],[2.011,1.627]]){
      trim(f,u,y+v,z+.014,b*.389,H,.028,edge)
      f.bar(u,y+v,z+.004,b*.389-.089,H-.084,.023,navy)
    }
    f.ball(x+s*.124,y+1.421,z+.063,.081,.088,.044,brass,9)
    f.solid(x+s*.124,y+1.358,z+.115,new T.TorusGeometry(.057,.012,5,12),brass)
    const u0=x+s*(b*.5+.205)
    f.box(u0,y+2.17,.074,.405,4.453,.208,stone)
    f.box(x+s*(b*.5+.375),y+2.184,.17,.079,4.382,.162,pale)
    f.box(x+s*(b*.5+.038),y+1.526,.113,.131,3.081,.174,pale)
    for(let j=0;j<8;j++)
      f.box(x+s*(b/2+.013),y+.213+j*.378,-.126,.123,.361,.469,j%2?stone:pale)
    const a=x+s*(b/2+.249)
    f.bar(a,y+1.109,.201,.318,.933,.092,navy)
    roundel(f,a,y+1.336,.255,.117,0xdad1b6)
    shopText(f,a,y+1.131,.254,.257,.053,'INIALA','#f1e4cc',null,'1em Georgia')
    f.bar(a,y+1.039,.257,.192,.008,.008,brass)
    for(const t of [0,1,2])f.bar(a,y+.893-.039*t,.257,.171-.017*t,.009,.007,0xb8ab93)
    wire(f,[[x+s*.682,y+4.461,.204],[x+s*.73,y+4.205,.204],
      [x+s*.886,y+4.012,.204],[x+s*1.074,y+3.932,.204]],.038,0xc3a87e)
  }
  f.bar(x,y+1.638,z+.018,.04,2.933,.031,edge)
  f.box(x,y+3.212,.017,b+.173,.218,.431,pale)
  f.box(x,y+3.362,.139,b-.112,.09,.241,stone)
  innerArch(f,x,head,b,r,d,stone)
  arc(f,x,head,.132,b,r,.163,.236,stone)
  arc(f,x,head,.213,b+.297,r+.146,.046,.152,pale)
  f.bar(x,head+.143,-.369,b,.978,.062,0x3f464a)
  roundel(f,x,head+.25,-.327,.236,0x5e6462)
  for(const [v,w,dh,dp,m]of [[4.426,2.361,.072,.281,pale],[4.559,2.479,.211,.34,stone],
    [4.721,2.593,.086,.39,pale],[4.868,2.772,.215,.47,stone],[5.015,2.857,.088,.537,pale]])
    f.box(x,y+v,dp*.476,w,dh,dp,m)
  f.bar(x+.999,y+2.562,.223,.164,.211,.116,white)
  f.bar(x+.999,y+2.557,.285,.063,.044,.023,0x9e3d35)
}

// A pair of 90-degree returns on each of the large balconies, and one
// much shallower, continuously bowed rail over the main entrance.
function balcony(f,x,y,small){
  const B=small?1.993:3.026,d=small?.535:1.026
  const path=[]
  if(small){
    for(let i=0;i<=16;i++){
      const t=(i-8)/8
      path.push([t*B/2,d-.297*t*t])
    }
  }else{
    for(const s of S)for(let i=0;i<=9;i++){
      const t=pi/2*(s<0?i:9-i)/9
      path.push([s*(B/2-.624+.624*Math.cos(t)),d-.624+.624*Math.sin(t)])
    }
  }
  const pts=[[-B/2,.016],...path,[B/2,.016]]
  for(const [h,t,k]of [[-.139,.086,.973],[-.063,.091,1],[-.016,.041,1.013]]){
    const p=new T.Shape(pts.map(([u,v])=>new T.Vector2(u*k,-v*k)))
    const slab=new T.ExtrudeGeometry(p,{depth:t,bevelEnabled:false}).rotateX(-pi/2)
    f.solid(x,y+h-t/2,0,slab,k===1?stone:pale)
  }
  if(small){
    for(const [v,t,w,z]of [[.262,.16,1.818,.206],[.441,.231,1.723,.19],[.718,.333,1.625,.172],[1.024,.304,1.58,.137]])
      f.box(x,y-v,z*.47,w,t,z+.057,stone)
  }else for(const s of S){
    const u=x+s*.691
    consoleBracket(f,u,y-.182,d-.047,.298,1.038,true)
    f.box(u,y-1.227,.111,.381,.109,.244,pale)
    f.box(u,y-1.324,.091,.294,.092,.201,stone)
    f.ball(u,y-1.411,.137,.076,.071,.082,pale)
    for(const a of S){
      f.solid(u+a*.137,y-.647,.44,new T.TorusGeometry(.103,.03,6,16).rotateY(pi/2),pale)
      f.ball(u+a*.147,y-.648,.434,.044,.063,.062,pale)
    }
    const v=u+s*.287
    f.box(v,y-.476,.047,.336,.474,.156,stone)
    f.solid(v,y-.592,.139,new T.TorusGeometry(.119,.039,5,14),pale)
    f.solid(v-s*.088,y-.874,.129,new T.TorusGeometry(.079,.034,5,12),pale)
  }
  const line=new T.CurvePath()
  const nodes=pts.map(([u,v])=>new T.Vector3(x+u*.978,y,v*.967))
  for(let i=1;i<nodes.length;i++)line.add(new T.LineCurve3(nodes[i-1],nodes[i]))
  const n=Math.round(line.getLength()/.146)
  for(const [t,r]of [[.074,.015],[1.019,.015],[1.107,.023]]){
    const g=new T.TubeGeometry(line,n*2,r,5,false)
    f.solid(0,t,0,g,iron)
  }
  for(let i=0;i<=n;i++){
    const a=line.getPoint(i/n)
    f.bar(a.x,y+.542,a.z,.019,1.084,.019,iron)
    if(i===n)continue
    const b=line.getPoint((i+1)/n)
    const yaw=-Math.atan2(b.z-a.z,b.x-a.x)
    for(const v of [.133,.956]){
      const curl=new T.TorusGeometry(.05,.01,4,10,pi*1.86)
      curl.rotateZ(v<.5?pi*1.444:pi*.504).rotateY(yaw)
      f.solid((a.x+b.x)*.5,y+v,(a.z+b.z)*.5,curl,iron)
    }
  }
}

function stop(f){
  const u=.734,d=1.39,[x,z]=f.at(u,d),y=f.w.ground(x,z),v=y+2.854
  f.column(u,y+1.608,d,.034,.047,3.274,0x626663,9)
  f.column(u,y+.114,d,.074,.09,.282,steel,10)
  f.bar(u,v,d,.059,.812,.637,0x424542)
  const mat=new T.MeshStandardMaterial({color:0xf7f6ef,roughness:.88})
  mat.name='Kastilja · bus stop 3667'
  const c=document.createElement('canvas')
  c.width=384;c.height=504
  const a=c.getContext('2d')
  a.fillStyle='#f9f8f0';a.fillRect(0,0,384,504)
  a.fillStyle='#1c2422';a.fillRect(95,17,194,42)
  a.fillStyle='#efeee9'
  for(let i=0;i<5;i++)a.fillRect(104+i*36,23,29,20)
  a.textAlign='center';a.textBaseline='middle'
  for(const [h,t,k]of [[98,'BUS STOP',49],[167,'Il-Belt Valletta',38],[227,'Kastilja',42]]){
    a.fillStyle='#242525';a.font='bold '+k+'px Arial';a.fillText(t,192,h)
  }
  a.fillStyle='#dddcd2';a.fillRect(0,258,384,179)
  a.fillStyle='#c55432';a.fillRect(0,258,98,91)
  a.fillStyle='#374163';a.fillRect(98,258,94,91)
  a.fillStyle='#fff';a.font='bold 30px Arial';a.fillText('133',48,294)
  a.font='bold 18px Arial';a.fillText('Valletta',48,325)
  // Retain the second coloured cell from the photograph. Its miniature
  // writing is indistinct and the operator only confirms the 133 here.
  for(const w of [44,62,35])a.fillRect(144-w/2,273+(w===44?0:w===62?15:30),w,4)
  a.fillStyle='#252f2d'
  for(let i=1;i<4;i++)a.fillRect(96*i,258,4,181)
  for(let i=0;i<3;i++)a.fillRect(0,257+90*i,384,4)
  a.fillRect(0,438,384,66);a.fillStyle='#f8f8ee';a.font='bold 36px Arial';a.fillText('3667',61,471)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  mat.map=map
  for(const s of S){
    f.solid(u+s*.034,v,d,new T.PlaneGeometry(.604,.782).rotateY(s*pi/2),mat)
    f.bar(u+s*.047,y+1.362,d,.047,.498,.326,steel)
    f.bar(u+s*.076,y+1.362,d,.017,.463,.303,0xe5e4d6)
    for(let i=0;i<10;i++)f.bar(u+s*.092,y+1.509-i*.035,d,.009,.008,.236-.014*(i%4),steel)
  }
  f.w.block(x,z,.168,.238,f.yaw)
}
export function melitaCastille(w,face,top=melitaCastilleTop){
  const f=annaFrame(w,face),g=f.grade(6.01),base=g+floor
  const y0=g-.246,y1=base-.236
  const wall=(l,r,h)=>f.bar((l+r)/2,(h+y1)/2,.014,r-l,y1-h,.09,white)
  let p=0
  for(const [x,b,,h]of melitaCastilleCuts){
    const l=x-b/2,r=x+b/2
    wall(p,l,y0);wall(l,r,f.grade(x)+h+.004)
    p=r
  }
  wall(p,W,y0)
  sideDoor(f,melitaCastilleCuts[0])
  wingWindow(f,melitaCastilleCuts[1],false)
  gateway(f,melitaCastilleCuts[2])
  wingWindow(f,melitaCastilleCuts[3],false)
  wingWindow(f,melitaCastilleCuts[4],true)
  for(const [v,H,D]of [[-.302,.093,.157],[-.213,.088,.188],[-.098,.157,.138]])
    f.box(W/2,base+v,D*.414,W,H,D,pale)
  for(const [x,b,mid]of [[2.356,1.281,false],[6.01,1.244,true],[9.606,1.272,false]]){
    const h=3.169
    // Successively narrower jambs produce a dark reveal behind the
    // painted joinery without extending the ground cuts across the slab.
    f.box(x,base+h*.5,.036,b+.138,h+.088,.112,'dark')
    sideLight(f,x,base,.117,b-.02,h,true)
    for(const s of S)f.box(x+s*(b/2+.043),base+h/2,.148,.132,h+.025,.229,stone)
    surround(f,x,base,b,h,true,mid)
    balcony(f,x,base,mid)
  }
  crown(f,0,W,top,.367)
  f.column(.213,g+5.723,.105,.015,.015,11.597,0xaaa598,7)
  f.bar(.233,g+3.765,.153,.109,.163,.139,0xa62824)
  f.bar(.246,g+3.431,.162,.237,.103,.14,white)
  f.bar(.246,g+3.311,.172,.051,.194,.048,steel)
  stop(f)
  f.finish()
}
