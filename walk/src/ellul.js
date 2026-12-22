import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'

// Old Theatre Street, west side (730429486). U runs downhill to West Street.
// Coordinates on the two unmodified CC photographs, clockwise from top left.
// The first image was surveyed on a 2592-wide display of the 2652 px original.
const mint=p=>['ce-mint',p.map((v,k)=>960*v/(k%2?3886:2592))]
const elias=p=>['ce-elias',p.map((v,k)=>960*v/(k%2?2592:1936))]
const returns=mint([1027,1562,1095,1555,1077,1794,1009,1803])
const sash=mint([23,1281,398,1190,346,1363,3,1446])
const sky=mint([1332,1915,1406,1994,1404,2101,1331,2031])
const trim=mint([16,1463,326,1384,303,1483,5,1557])
const cornice=mint([296,1013,559,932,553,984,289,1063])
const leaf=elias([1500,1746,1801,1776,1850,2206,1551,2229])
const store=elias([1507,1541,1824,1591,1845,1728,1516,1702])
const consoleFace=elias([842,2213,1110,2216,1129,2386,844,2391])
const carving=elias([611,1375,1295,1367,1284,1620,624,1634])
const base=elias([773,1135,1112,1123,1189,1382,737,1383])
const framing=elias([1390,447,1736,639,1740,692,1384,495])
const capital=mint([837,1018,919,1101,924,1140,825,1048])
const edges=[-1,1],pi=Math.PI
const stone='stone',pale='light',ash='dark',frame=0xd4c3a8,bleach=0xeaddc3
const night=0x211f20,wood=0x57362a,rail=0x232326,brass=0xb3945b,wall=0xb29570
const green=0x2c443c,slate=0x37373b,brunette=0x695045,steel=0x615843

function wire(f,xyz,r,c,count=xyz.length*2){
  const path=new T.CatmullRomCurve3(xyz.map(a=>new T.Vector3(...a)))
  f.solid(0,0,0,new T.TubeGeometry(path,count,r,5,false),c)
}
function arch(f,x,y,d,r,h,t,depth,c){
  const shape=new T.Shape()
  shape.absellipse(0,0,r+t,h+t,0,pi)
  shape.absellipse(0,0,r,h,pi,0,true)
  shape.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:10}),c)
}
function semicircle(f,x,y,d,r,h,c){
  f.solid(x,y,d,new T.CircleGeometry(1,24,0,pi).scale(r,h,1),c)
}
function bead(f,x,y,d,b,h,t,c){
  for(const a of edges){
    f.bar(x+a*b/2,y,d,t,h+t,t,c)
    f.bar(x,y+a*h/2,d,b,t,t,c)
  }
}
// A front at an angle to the OSM wall. The small return and the chamfer
// use the same local units and the same instanced profiles as the long face.
function frameAt(w,orig,piece,u=0,d=0,a=0){
  const [x,z]=orig.at(u,d),yaw=orig.yaw+a,c=Math.cos(yaw),s=Math.sin(yaw)
  const at=(u,d=0)=>[x+c*u+s*d,z-s*u+c*d]
  const f={yaw,at,grade:u=>w.ground(...at(u)),
    box(u,y,d,b,h,t,m,r=0,p=0){const [X,Z]=at(u,d);w.box(X,y,Z,b,h,t,m,yaw,r,p)},
    solid(u,y,d,g,m){const [X,Z]=at(u,d);w.mesh(g,m,X,y,Z,yaw)},
    ball(u,y,d,b,h,t,m,n=7){const [X,Z]=at(u,d);w.ball(X,y,Z,b,h,t,m,n)}}
  f.bar=(u,y,d,b,h,t,m,r=0)=>piece(f,u,y,d,b,h,t,m,true,r)
  f.map=sheet(w,f)
  return f
}
function pier(f,x,y,d,b,h,t,m=stone){
  f.box(x,y+h/2,d,b,h,t,m)
  for(const [level,height,grow] of [[.075,.15,.06],[.234,.052,.082],[h-.276,.082,.058],[h-.137,.148,.097],[h-.036,.063,.154]]){
    f.box(x,y+level,d+grow*.31,b+grow,height,t+grow*.71,pale)
  }
  f.map(...capital,x,y+h-.31,d+t/2+.086,b+.087,.274,{gain:1.62})
}
function line(f,x,y,b,t,d,m=stone){f.box(x,y,d/2,b,t,d,m)}
function crown(f,a,b,y,n){
  const x=(a+b)/2,B=b-a
  for(const [v,h,d,m] of [[-.32,.08,.14,ash],[-.21,.164,.18,stone],[-.135,.057,.21,pale],
    [.01,.11,.348,ash],[.119,.086,.389,pale],[.21,.099,.411,stone]])line(f,x,y+v,B,h,d,m)
  f.map(...cornice,x,y-.152,.203,B,.196,{sx:6,gain:1.6})
  for(let j=0;j<n;j++)f.bar(a+(j+.5)*B/n,y-.047,.181,.113,.17,.206,frame)
}
function support(f,u,y,d,long=false){
  const t=long?.283:.208
  const p=new T.Shape()
  p.moveTo(.01,0);p.lineTo(d,0);p.lineTo(d,-.133)
  p.bezierCurveTo(.89*d,-.307,.545*d,-.126,.366*d,long?-.63:-.47)
  p.lineTo(.107,long?-.722:-.547);p.lineTo(.006,long?-.722:-.547);p.closePath()
  f.solid(u+t/2,y,0,new T.ExtrudeGeometry(p,{depth:t,curveSegments:5,bevelEnabled:false}).rotateY(-pi/2),stone)
  f.box(u,y-.029,d/2,t+.07,.105,d+.063,pale)
  f.bar(u,y-.146,d-.035,t+.01,.058,.053,wall)
  if(long)f.map(...capital,u,y-.222,d-.003,t,.174,{gain:1.27})
}
// Transoms and lower panels are separate from the angled window surfaces.
// The return glass and the underside remain visible looking along the hill.
function gallery(f,u,y,b,n,h=2.56,d=.952,paint=bleach,blue=false){
  const {box,bar,map}=f,below=paint===bleach?0xb9aa90:0xa89377
  const low=y+h*.317,high=y+h*.772,mid=(low+high)/2
  const num=n>=6?5:n>=4?4:3
  for(let j=0;j<num;j++)support(f,u+(j/(num-1)-.5)*(b-.46),y-.182,d-.073,true)
  line(f,u,y-.175,b+.061,.15,d+.035,ash)
  line(f,u,y-.071,b+.094,.112,d+.079,stone)
  bar(u,y+h/2,d/2,b,h,d,below)
  for(const a of edges){
    const x=u+a*b/2
    map(...returns,x+a*.003,y,d/2,d-.048,h-.17,{side:a,gain:1.526})
    for(const z of [.121,d-.039])bar(x,y+h/2,z,.083,h,.085,paint)
    for(const v of [.061,low-y,high-y,h-.147])bar(x,y+v,d/2,.075,.072,d,paint)
    bar(x,mid,d/2,.056,.033,d-.139,paint)
  }
  const start=u-b/2+.061,B=b-.122
  map(...(blue?sky:sash),u,low,d+.002,B,h*.623,{gain:blue?1.14:1.07,sx:7})
  const panels=Math.max(1,Math.floor(n/3))
  for(let i=0;i<panels;i++){
    const a=start+(i+.5)*B/panels
    map(...trim,a,y+.104,d+.003,B/panels-.051,low-y-.16,{gain:1.28})
    bead(f,a,y+.5*(low-y),d+.041,B/panels-.135,low-y-.347,.037,paint)
  }
  for(let j=0;j<=n;j++)bar(start+j*B/n,(low+y+h-.171)/2,d+.041,j%3?.047:.075,y+h-low-.129,.076,paint)
  for(const [Y,t,z] of [[y+.059,.096,.064],[low-.048,.041,.044],[low+.03,.09,.082],[mid,.026,.028],[high,.076,.081],[y+h-.166,.066,.061]])
    bar(u,Y,d+z/2,b+.051,t,z,paint)
  for(const [Y,t,z,C] of [[-.11,.111,.082,paint],[-.032,.066,.145,below],[.039,.071,.18,paint],[.096,.039,.203,brunette]])
    bar(u,y+h+Y,(d+z)/2,b+z,t,d+z,C)
}

// Continuous narrow iron scrolls follow the two different guard heights.
// Form square-section ribbons with thickness without thousands of individual meshes.
function scrolls(f,x,y,d,width,h,n,m){
  const vs=[],idx=[]
  function run(pts,z,t){
    let prev
    for(let i=0;i<pts.length;i++){
      const [u,v]=pts[i],a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)]
      const dx=b[0]-a[0],dy=b[1]-a[1],s=t*.5/Math.max(.001,Math.hypot(dx,dy))
      const k=vs.length/3
      for(const j of edges)for(const q of edges)vs.push(u+j*dy*s,v-j*dx*s,z+q*t*.464)
      if(i)for(const [l,r]of [[0,1],[1,3],[3,2],[2,0]])idx.push(prev+l,prev+r,k+l,k+l,prev+r,k+r)
      prev=k
    }
  }
  const period=width/n
  for(let j=0;j<n;j++)for(const s of edges){
    const centre=(j+.5)*period-width/2
    const P=(v,q)=>[centre+s*period*v,h*q]
    const path=[P(-.004,.054),P(-.038,.164),P(.01,.28),P(.149,.402),P(.304,.518),P(.381,.612),P(.41,.74),P(.389,.826),P(.293,.904),P(.183,.923),P(.074,.893),P(.03,.837),P(.049,.769),P(.122,.739),P(.207,.76),P(.208,.826),P(.156,.834)]
    run(path,0,.02)
    run([P(.083,.346),P(.189,.421),P(.286,.429),P(.36,.391),P(.398,.312),P(.348,.229),P(.252,.221),P(.199,.271),P(.229,.307)],0,.017)
    run([P(.062,.622),P(.094,.565),P(.167,.562),P(.19,.634),P(.149,.706),P(.035,.74)],0,.016)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setIndex(idx);g.computeVertexNormals()
  f.solid(x,y,d,g,m)
}
function ironwork(f,u,y,b,h,d,m,n=4){
  const {bar,box}=f
  line(f,u,y-.099,b+.054,.128,d+.037,stone)
  line(f,u,y-.021,b+.102,.049,d+.063,pale)
  if(d>.37)for(const s of edges)support(f,u+s*(b/2-.205),y-.16,d-.039)
  for(const v of [.042,h-.019]){
    bar(u,y+v,d,b+.049,.045,.049,m)
    for(const s of edges)bar(u+s*b/2,y+v,d*.5,.044,.046,d,m)
  }
  for(let k=0;k<=n;k++)bar(u+(k/n-.5)*b,y+h/2,d,.02,h,.022,m)
  for(const s of edges){
    const a=u+s*b/2
    for(let k=1;k<=2;k++)bar(a,y+h/2,d*k/3,.021,h,.021,m)
    box(a,y+h/2,d/2,.023,h*.69,.022,m,0,Math.atan2(.62*d,h))
  }
  scrolls(f,u,y,d+.015,b,h,n,m)
}
// Narrow glass-and-timber French windows sit in a light bevel within each
// stone bay. Where visible, a high wire-mesh shutter projects from one jamb.
function french(f,u,y,b,h,c=frame,round=false,screen=0){
  const {box,bar,map}=f,top=y+h
  const r=b/2,glaze=.066,head=round?.27:0
  box(u,y+h/2,.042,b+.164,h+.043,.049,night)
  if(round){
    semicircle(f,u,top,.062,r,head,night)
    arch(f,u,top,.057,r,head,.102,.11,pale)
  }else{
    box(u,top+.099,.093,b+.232,.198,.157,pale)
    box(u,top+.209,.11,b+.364,.066,.212,stone)
  }
  map(...sky,u,y,glaze,b-.095,h-.036,{mirror:!!screen,gain:c===green?.42:.71})
  for(const a of edges){
    const x=u+a*r
    box(x+a*.082,y+h/2,.081,.168,h+.158,.13,pale)
    bar(x,y+h/2,.097,.091,h,.093,c)
    bar(x+a*.144,y+h/2,.164,.029,h+.257,.037,frame)
  }
  for(const v of [0,.367,.687,1])bar(u,y+h*v,.092,b,.043,.061,c)
  bar(u,y+h/2,.095,.058,h,.083,c)
  if(screen){
    const x=u+screen*(r-.04),d=.54
    for(const v of [0,.5,1])bar(x,top-h*.6*(1-v),d/2+.069,.038,.047,d,night)
    for(let k=0;k<=5;k++)bar(x,top-h*.3,.065+k*d/5,.016,.607*h,.02,night)
    for(let k=1;k<10;k++)bar(x,top-h*.061*k,d/2+.064,.013,.01,d,night)
  }
}
function archedParapet(f,x,y,b){
  const {box,bar}=f
  const d=.44,h=.938
  for(const [v,z,m] of [[-.135,.451,ash],[-.07,.517,pale],[.031,.541,stone],[h,.49,pale],[h+.061,.563,stone]])
    line(f,x,y+v,b+.055,.077,z,m)
  line(f,x,y+h/2,b,h,d,pale)
  bar(x,y+h*.506,d+.014,b-.201,h-.246,.036,frame)
  bead(f,x,y+h*.5,d+.046,b-.188,h-.234,.041,bleach)
  for(let k=-1;k<=1;k++)f.ball(x+k*.359,y+h/2,d+.059,.032,.031,.025,0xbaa888)
  for(const s of edges)box(x+s*(b/2-.049),y+.484,d,.086,.937,.098,pale)
}
function blind(f,u,y,b,h){
  f.box(u,y+h/2,.051,b+.11,h+.119,.095,brunette)
  for(const s of edges){
    const x=u+s*b/4
    f.bar(x,y+h/2,.107,b*.481,h,.073,frame)
    for(let k=1;k<24;k++)f.bar(x,y+k*h/24,.169,b*.414,.013,.036,wall)
    bead(f,x,y+h/2,.169,b*.434,h-.078,.056,bleach)
  }
  line(f,u,y-.073,b+.263,.113,.211,pale)
  line(f,u,y+h+.069,b+.243,.089,.169,pale)
}
function door(f,x,y,b,h,c,topLight=false,n=2){
  const {bar,box}=f
  const high=h-(topLight?.392:0),tone=c===night?0x383538:c===slate?0x525156:c===wood?0x764e37:0x48604e
  box(x,y+h/2,.053,b+.149,h+.015,.09,0x191818)
  box(x,y+high/2,.097,b,high,.055,c)
  for(const s of edges)bar(x+s*b/2,y+h/2,.158,.069,h+.031,.11,c)
  for(let k=0;k<n;k++){
    const u=x+b*((k+.5)/n-.5),B=b/n
    for(const [lo,hi] of [[.105,.294],[.352,.944]]){
      const cy=y+high*(lo+hi)/2,rise=high*(hi-lo)
      bar(u,cy,.137,B-.136,rise,.027,tone)
      bar(u,cy,.154,B-.204,rise-.081,.024,c)
      bead(f,u,cy,.168,B-.161,rise-.041,.016,tone)
    }
    bar(u-B/2,y+high/2,.142,.034,high,.038,tone)
  }
  if(topLight){
    bar(x,y+high,.152,b+.031,.083,.114,c)
    for(let k=0;k<9;k++)bar(x+(k-4)*b/9,y+high+.19,.141,.019,.372,.037,tone)
  }
  if(n===2)for(const s of edges){
    f.ball(x+s*b*.123,y+1.103,.188,.065,.065,.014,steel)
    f.ball(x+s*b*.123,y+1.103,.225,.047,.048,.045,brass,9)
    f.ball(x+s*b*.123-.013,y+1.122,.265,.015,.012,.008,0xe6d8b2,6)
  }
  const bottom=Math.min(y-.214,f.grade(x-b/2)-.045,f.grade(x+b/2)-.045)
  box(x,(y+bottom)/2,.142,b+.215,y-bottom,.288,ash)
  box(x,y-.027,.164,b+.183,.063,.329,pale)
}
function lintel(f,u,y,b,h,old=false){
  const {box}=f
  for(const s of edges){
    const x=u+s*(b/2+.146)
    box(x,y+h/2,.084,.225,h+.128,.159,old?ash:stone)
    box(x,y+.186,.112,.274,.45,.221,stone)
    for(const v of [.436,h-.192,h+.084])box(x,y+v,.126,.284,.073,.228,pale)
    box(x,y+h+.171,.076,.181,.401,.156,pale)
    f.map(...capital,x,y+h+.043,.171,.179,.309,{gain:1.69})
  }
  for(const [v,z,t,c] of [[.034,.152,.159,ash],[.169,.205,.103,stone],[.246,.227,.056,pale]])
    line(f,u,y+h+v,b+.381+z,t,z,c)
}
function lunette(f,u,y,d,r,h,c){
  semicircle(f,u,y,d,r,h,0x17191a)
  f.bar(u,y,d+.037,2*r+.061,.082,.062,c)
  for(let k=-3;k<=3;k++){
    const x=k*r*.267,v=h*Math.sqrt(1-x*x/(r*r))
    f.bar(u+x,y+v/2,d+.018,.013,v,.021,c)
    for(const side of edges){
      const points=[[0,0],[.087,.28],[.102,.56],[.087,.773],[.025,.814],[.02,.626],[.057,.601]]
      wire(f,points.map(([a,b])=>[u+x+side*r*a,y+b*v,d+.033]),.0092,c,9)
    }
  }
}
// An original vector drawing of the thin calligraphic R, long tail, high
// cross stroke and widely tracked subtitle of the projecting sign at 81.
function lettering(kind){
  const canvas=document.createElement('canvas')
  canvas.width=kind==='number'?256:640;canvas.height=kind==='menu'?1024:kind==='number'?138:512
  const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height
  ctx.fillStyle=kind==='number'?'#f2ead1':'#fff9ee'
  ctx.fillRect(0,0,W,H);ctx.strokeStyle='#211c1e';ctx.fillStyle='#211c1e';ctx.textAlign='center'
  if(kind==='number'){
    ctx.strokeRect(8,8,W-16,H-16)
    ctx.font='bold 130px Georgia,serif';ctx.fillText('81',128,115)
  }else{
    ctx.save()
    if(kind==='menu'){ctx.translate(100,5);ctx.scale(.65,.63)}
    const pen=(p,t)=>{
      ctx.beginPath();ctx.lineWidth=t;ctx.lineJoin='round';ctx.lineCap='round'
      ctx.moveTo(...p[0])
      for(const q of p.slice(1))q.length===2?ctx.lineTo(...q):ctx.quadraticCurveTo(...q)
      ctx.stroke()
    }
    pen([[194,401],[148,80,231,46],[314,18,303,107],[279,217,142,264],[192,273,293,237],[204,272,197,298],[212,317,499,402]],6.6)
    pen([[195,398],[225,231,254,99]],7.4)
    pen([[237,266],[255,226,251,255],[251,280,273,244],[288,201,300,195],[284,249,258,281],[278,274,306,245],[334,216,315,218],[294,225,300,250],[311,268,348,223],[373,183,387,97],[330,210,334,241],[340,250,359,218],[412,132,412,86],[369,207,363,244],[371,251,401,208],[418,195,417,204],[407,220,394,217],[385,252,433,201]],5.8)
    pen([[232,175],[384,142,539,122]],5.51)
    pen([[268,211],[270,204]],6.82)
    ctx.font='600 19px sans-serif';ctx.fillText('R  E  S  T  A  U  R  A  N  T',319,459)
    ctx.restore()
    if(kind==='menu'){
      ctx.fillRect(91,330,465,3)
      for(let k=0;k<8;k++){
        ctx.fillStyle='#4b4542';ctx.fillRect(223+k%2*10,378+k*74,196-k%2*20,7)
        ctx.fillStyle='#746d65';ctx.fillRect(97+(k*67)%44,401+k*74,455-(k*57)%75,4)
        ctx.fillRect(152+k%3*25,413+k*74,338-k%3*50,4)
      }
    }
  }
  const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  const m=new T.MeshStandardMaterial({map:t,roughness:.69,side:T.DoubleSide})
  m.name='Casa Ellul · '+kind
  return m
}
function sign(f,u,y){
  const {box,bar}=f,x=u-.991,k=y+3.68
  const m=lettering('blade')
  box(x,k,.713,.073,.691,.809,night)
  for(const s of edges){
    const g=new T.PlaneGeometry(.767,.644).rotateY(s*pi/2)
    f.solid(x+s*.039,k,.713,g,m)
  }
  box(x,k+.449,.659,.037,.033,1.123,rail)
  for(const z of [.406,.998])bar(x,k+.397,z,.028,.121,.024,rail)
  box(x,k+.398,.186,.051,.445,.047,rail)
  wire(f,[[x,k+.7,.168],[x,k+.661,.232],[x,k+.457,.511],[x,k+.477,.576],
    [x,k+.537,.546],[x,k+.521,.491]],.014,rail)
  bar(x,k+.515,.186,.123,.381,.046,night)
  const right=u+1.218
  box(right,y+1.624,.131,.474,.834,.105,night)
  f.solid(right,y+1.624,.186,new T.PlaneGeometry(.421,.776),lettering('menu'))
  for(const s of edges)f.ball(right+s*.207,y+1.598,.202,.014,.017,.015,brass)
  box(u-.862,y+2.133,.219,.205,.118,.035,brunette)
  f.solid(u-.862,y+2.133,.24,new T.PlaneGeometry(.189,.097),lettering('number'))
}
function entrance(f,x,y){
  const {box,bar}=f,r=.784,h=2.659,spring=y+h,rise=.498
  door(f,x,y,2*r,h,slate)
  lunette(f,x,spring,.129,r,rise,steel)
  for(const s of edges){
    const u=x+s*(r+.121)
    box(u,y+h/2,.113,.262,h,.187,night)
    bar(u+s*.11,y+h/2,.212,.057,h,.057,0x403837)
    bar(u-s*.103,y+h/2,.2,.037,h,.065,0x483d39)
    box(u,y+.144,.158,.31,.323,.268,night)
    box(u,y+.337,.16,.327,.056,.283,0x413633)
    for(const [v,b,z] of [[-.053,.316,.233],[.034,.381,.255],[.104,.292,.217]])
      box(u,y+h+v,.145,b,.074,z,night)
    wire(f,[[u,spring+.238,.22],[u,spring+.126,.256],[u,spring+.019,.278],
      [u,spring-.035,.22],[u,spring+.02,.195],[u,spring+.062,.236]],.034,0x4e433d)
    bar(x+s*.235,y+1.13,.219,.039,.05,.009,steel)
  }
  for(const [v,b,z,c] of [[0,.233,.194,night],[.048,.043,.231,0x544744],[.157,.045,.237,0x3e3431],[.215,.053,.274,night]])
    arch(f,x,spring,.101,r+v,rise+v,b,z-.06,c)
  const top=spring+rise
  for(const s of [-1,0,1]){
    f.ball(x+s*.072,top+.061-.05*Math.abs(s),.305,.065,.118,.055,0x463b35)
    f.ball(x+s*.081,top+.138,.319,.039,.052,.048,brunette)
  }
  box(x,top+.21,.198,.263,.073,.23,night)
  bar(x-.355,y+1.562,.201,.287,.079,.037,brass)
  bar(x-.355,y+1.555,.222,.236,.034,.012,night)
  bar(x-.915,y+1.136,.257,.129,.148,.03,steel)
  f.ball(x-.915,y+1.142,.284,.034,.033,.021,brass)
  sign(f,x,y)
}
function dining(w,f,x,y){
  const r=.827,h=2.54,high=y+h
  line(f,x,y+h/2,2*r+.134,h,.117,pale)
  f.bar(x,y+h/2,.127,r*2,h,.059,0x3d342e)
  // Dark interior panelling, lit sconces and the brass edge of a banquette
  // behind one full-height pane. The glass reflects the street as you pass.
  for(let i=-2;i<=2;i++)bead(f,x+i*.314,y+1.318,.158,.27,2.125,.015,0x745a40)
  for(const s of edges){
    f.ball(x+s*.53,y+1.691,.163,.071,.068,.011,0xf1d8a6)
    f.bar(x+s*.53,y+1.608,.164,.025,.128,.012,brass)
    f.bar(x+s*(r+.027),y+h/2,.177,.056,h,.092,wall)
  }
  f.bar(x,y+.488,.169,1.357,.297,.016,0x514131)
  f.bar(x,y+.628,.181,1.431,.061,.015,0x87775c)
  glass(w,f,x,y+.064,.196,r*2-.02,h-.092)
  f.box(x,y+.01,.126,1.781,.109,.25,stone)
  lunette(f,x,high,.137,r,.46,steel)
  arch(f,x,high,.074,r,.461,.09,.133,pale)
  f.box(x,high+.521,.153,.127,.153,.119,pale)
}

// St Elias. Horizontal sections follow the photographed outline of the robe,
// arm and head. Each section has a front arc and a reverse arc, so the
// figure has real volume and a silhouette viewed from either street.
function prophet(f,g){
  const H=p=>g+.394+(2420-p)*.00246,X=p=>(p-949)*.00243
  function carve(rows,back,front,bend=0){
    const vertices=[],uv=[],index=[],N=24
    for(let i=0;i<rows.length;i++){
      const [Y,l,r,z=0]=rows[i]
      for(let j=0;j<N;j++){
        const theta=2*pi*j/N,v=Math.cos(theta),k=Math.sin(theta)
        const u=l+(r-l)*(.5+v*.5)
        const fold=(Math.sin(v*11+Y*.006)+Math.sin(v*22-Y*.001))*.5
        const d=back+z+front*(1+k)*.5+Math.max(0,k)*bend*fold
        vertices.push(X(u),H(Y),d)
        uv.push(u/1936,1-Y/2592)
        if(i){
          const a=i*N+j,b=i*N+(j+1)%N
          index.push(a,b,b-N,a,b-N,a-N)
        }
      }
    }
    const geom=new T.BufferGeometry()
    geom.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
    geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geom.setIndex(index);geom.computeVertexNormals()
    f.solid(0,0,0,geom,'ce-elias')
  }
  // The tapered inscription tablet, acanthus foot, projecting cartouche
  // and stepped plinth all widen independently of the wall behind them.
  const {box,bar,map}=f
  box(0,g+.174,-.037,.722,.497,.476,ash)
  box(0,H(2411),.032,.789,.091,.448,pale)
  box(0,H(2306),.002,.684,.412,.403,stone)
  map(...consoleFace,0,H(2395),.209,.68,H(2206)-H(2395),{gain:1.09,relief:s=>.014*Math.sin(s*pi)})
  const p=new T.Shape()
  p.moveTo(-.359,0);p.lineTo(.359,0);p.lineTo(.74,1.471);p.lineTo(-.74,1.471);p.closePath()
  f.solid(0,H(2205),-.194,new T.ExtrudeGeometry(p,{depth:.441,bevelEnabled:false}),ash)
  // A single varying-width surface keeps the engraved outline straight.
  const face=new T.PlaneGeometry(1,1,10,6)
  const {position:P,uv}=face.attributes
  for(let j=0;j<P.count;j++){
    const a=uv.getX(j),b=uv.getY(j)
    P.setXYZ(j,(a-.5)*(.716+.765*b),b*1.471,.255+.028*Math.sin(a*pi))
    uv.setXY(j,((1-b)*(856+275*a)+b*(662+579*a))/1936,1-(2200-593*b)/2592)
  }
  face.computeVertexNormals()
  f.solid(0,H(2205),0,face,'ce-elias')
  for(const s of edges){
    box(.544*s,H(1906),.244,.061,1.526,.084,stone,-s*.252)
    box(.489*s,H(1902),.271,.036,1.515,.067,pale,-s*.233)
  }
  for(const [h,b,d] of [[1617,1.526,.541],[1569,1.591,.586],[1502,1.696,.613],[1465,1.721,.652],
    [1405,1.061,.633],[1358,.961,.59],[1265,.878,.57],[1201,.956,.624],[1160,.793,.592]])
    box(0,H(h),.046,b,.00246*(h===1265||h===1358?96:71),d,stone)
  map(...base,0,H(1402),.385,1.056,.711,{gain:1.07,relief:s=>.047*Math.sin(s*pi)})
  map(...carving,0,H(1634),.396,1.693,.651,{sx:20,sy:9,gain:1.68,
    outer:s=>.641+.348*Math.max(0,Math.cos((s-.5)*pi*2.23)),relief:(s,v)=>.05*Math.sin(v*pi)+.045*Math.sin(pi*s)})
  carve([[1137,789,1084],[1091,814,1087],[1041,819,1098],[999,829,1112],[934,844,1128],
    [898,847,1147],[854,851,1178],[829,831,1174],[788,838,1169],[745,840,1164],[697,791,1144],
    [648,749,1164],[603,720,1172],[559,732,1135],[519,760,1118],[467,770,1087],[431,806,1011],[418,900,997]],-.056,.516,.039)
  carve([[641,751,903],[611,715,889],[572,710,895],[493,709,872],[439,703,832],[369,683,783,.034],
    [306,699,804,.057],[256,714,750,.108],[238,700,763,.127],[203,687,765,.138],[177,701,736,.142],[156,715,726,.146]],.153,.262,.021)
  carve([[483,924,956],[451,913,982],[411,908,1003],[382,919,1002],[348,913,1018],[307,918,1024],
    [280,928,1008],[259,944,982],[254,956,969]],.136,.376,.016)
  carve([[728,1095,1131],[680,1076,1149],[627,1052,1165],[588,1036,1158],[552,1066,1123],
    [498,1094,1117],[449,1094,1121],[422,1106,1118]],.294,.201,.013)
  f.solid(.014,H(328),.178,new T.TorusGeometry(.258,.008,5,32),brass)
  const h=H(352)
  arch(f,0,h,.177,.649,.517,.015,.019,steel)
  for(const s of edges){
    bar(.658*s,(h+H(1459))/2,.181,.019,h-H(1459),.022,steel)
    for(let j=0;j<6;j++)f.ball(.659*s,H(361+j*207),.207,.034,.037,.036,0xf0dfb4)
    wire(f,[[0,H(1382),.567],[.051*s,H(1275),.603],[.158*s,H(1233),.585],[.163*s,H(1267),.567]],.014,steel)
  }
  for(let k=1;k<4;k++)f.ball(.659*Math.cos(pi*k/4),h+.521*Math.sin(pi*k/4),.203,.033,.036,.034,0xf0dfb4)
  bar(0,H(1198),.584,.022,.807,.028,brunette)
  f.ball(0,H(1074),.594,.073,.102,.073,steel)
  f.ball(0,H(1018),.588,.041,.041,.041,0xffe4ac)
}
function grocer(f,x,y,b,side=false){
  const {box,bar,map}=f,h=2.724
  door(f,x,y,b,h,wood,false,4)
  map(...leaf,x,y+h*.328,.18,b-.042,h*.643,{gain:2.22,sx:4,sy:3})
  for(let j=1;j<4;j++)bar(x+(j-2)*b/4,y+h*.648,.193,.033,h*.649,.036,wood)
  bar(x+b*.412,y+1.17,.194,.047,.352,.051,night)
  box(x,y+h+.285,.131,b+.122,.512,.156,frame)
  map(...store,x,y+h+.042,.213,b+.111,.49,{gain:1.54,sx:6,sy:3})
  if(side)return
  const left=x-b*.5-.354,base=f.grade(left)+.019
  // Two compact produce crates from the historic photograph, pulled back
  // against the pier to leave both the doorway and footway clear.
  for(let j=0;j<2;j++){
    const y=base+j*.238,c=j?0x184754:0x243b66
    bar(left,y+.044,.21,.559,.072,.328,c)
    for(const v of [.087,.214])bar(left,y+v,.211,.57,.042,.341,c)
    for(let k=0;k<9;k++)bar(left+(k-4)*.065,y+.148,.365,.021,.138,.028,c)
    for(const s of edges)bar(left+.26*s,y+.144,.218,.031,.136,.29,c)
  }
  for(let j=0;j<18;j++)f.ball(left+.087*(j%6-2.5),base+.488+.014*Math.sin(j*8),.103+.084*Math.floor(j/6),.049,.042,.051,
    [0xa45328,0x9c953e,0x637335,0xb07437][j%4],5)
}
function oldMint(w,frame,piece,g){
  const f=frameAt(w,frame,piece,0,0,-pi/2),x=-2.46,y=f.grade(x)
  // The last four metres of the Old Mint return present the other face
  // of the narrow shop. The jambs and two iron balconies turn the corner.
  grocer(f,x,y+.108,1.338,true)
  gallery(f,x,g+3.59,2.07,4,2.267,.621)
  french(f,x,g+6.391,1.278,2.23)
  ironwork(f,x,g+6.39,2.043,1.011,.47,bleach,4)
  gallery(f,-2.695,g+9.588,2.413,5,2.502,.869)
  pier(f,-.668,g+.186,.061,.711,12.747,.114)
  for(const v of [3.366,6.19,8.987])line(f,-1.978,g+v,3.946,.141,.122)
  crown(f,-4.009,0,g+13.158,14)
  wire(f,[[-3.949,g+6.663,.219],[-1.354,g+6.315,.187],[-1.013,g+5.844,.132],
    [-.925,g+3.077,.135],[-.94,g+.043,.126]],.022,brunette)
}
function hotel(w,f,g){
  const x=11.6,step=3.12,y=f.grade(x)+.129
  // Paired apertures flank the drawn architrave of 81.
  // Light stucco is confined to the centre, leaving its ashlar neighbours.
  const {box,bar}=f
  box(x,g+3.459,.034,9.195,7.811,.035,pale)
  for(const s of edges){
    const a=x+s*step
    dining(w,f,a,f.grade(a)+.072)
    const Y=g+3.611
    french(f,a,Y,1.71,1.947,bleach,true)
    archedParapet(f,a,Y,2.167)
    for(const k of edges)box(a+k*1.156,g+3.228,.087,.143,6.661,.134,pale)
    const upper=s<0?x-2*step:x
    french(f,upper,g+6.379,1.485,2.132,night,true,-1)
    ironwork(f,upper,g+6.381,2.235,1.027,.52,rail,4)
  }
  entrance(f,x,y)
  french(f,x,g+3.686,1.564,2.022,night)
  ironwork(f,x,g+3.681,1.9,.712,.291,rail,4)
  french(f,x-step,g+6.382,1.557,2.177,night)
  ironwork(f,x-step,g+6.382,2.338,1.022,.554,rail,4)
  for(const [a,h]of [[3.47,.114],[5.976,.067],[6.181,.191],[8.993,.133]])line(f,x,g+a,9.21,h,.153,pale)
  for(const s of edges){
    const a=x+s*4.428
    bar(a,g+3.193,.129,.112,6.395,.071,bleach)
    box(a,g+.273,.113,.198,.683,.173,pale)
    box(a,g+3.426,.129,.223,.146,.183,pale)
  }
}
function neighbours(f,g){
  const {box,bar}=f
  const a=2.24,b=5.36
  grocer(f,a,f.grade(a)+.087,1.618)
  const left=f.grade(b)+.112
  door(f,b,left,1.401,2.779,wood,true)
  lintel(f,b,left,1.401,2.779,true)
  bar(b+.927,left+2.053,.192,.143,.09,.041,steel)
  for(const u of [a,b]){
    const white=u===a
    french(f,u,g+3.619,1.245,1.974,white?frame:brunette)
    ironwork(f,u,g+3.619,1.803,.693,.325,white?bleach:rail,3)
  }
  french(f,a,g+6.372,1.367,2.21)
  ironwork(f,a,g+6.372,2.331,1.055,.53,bleach,4)
  f.map(...framing,a,g+6.198,.556,2.344,.116,{gain:1.399})
  french(f,a,g+9.531,1.458,2.177)
  for(const s of edges){
    box(a+s*.452,g+11.994,.157,1.033,.118,.234,stone,-s*.36)
    box(a+s*.451,g+12.061,.174,1.082,.056,.313,pale,-s*.36)
  }
  pier(f,.607,g-.146,.074,.689,13.146,.141,ash)
  for(const u of [3.787,9.949,16.201,22.559])pier(f,u,g+9.058,.076,.39,3.962,.144)
  for(const [u,b,n,h] of [[6.92,5.518,7,false],[13.16,5.556,7,true],[19.4,5.328,6,false]])
    gallery(f,u,g+9.534,b,n,2.538,.973,bleach,h)
  for(const [u,b] of [[3.419,6.833],[19.481,6.48]]){
    for(const v of [3.431,6.12,9.056])line(f,u,g+v,b,.096,.133)
  }
  crown(f,0,22.777,g+13.162,88)
  // The entrance with a green semicircular fanlight is the last of the
  // light-painted houses before the deeper stack of three timber galleries.
  for(const u of [17.84,20.96]){
    const arched=u>20,y=f.grade(u)+.147
    door(f,u,y,arched?1.605:1.363,arched?2.784:3.065,arched?green:wood,!arched)
    if(arched){
      lunette(f,u,y+2.784,.155,.802,.582,green)
      arch(f,u,y+2.784,.058,.803,.582,.096,.138,pale)
      for(const s of edges)box(u+s*.851,y+1.395,.092,.095,2.787,.189,pale)
    }else lintel(f,u,y,1.363,3.065)
    french(f,u,g+3.539,1.271,2.011,frame)
    ironwork(f,u,g+3.541,1.778,.735,.364,rail,3)
  }
  french(f,17.84,g+6.38,1.355,2.086,frame,true)
  ironwork(f,17.84,g+6.38,1.966,.93,.452,bleach,4)
  for(const u of [14.72,20.96])gallery(f,u,g+6.33,2.646,4,2.449,.837,bleach,u<20)
  for(const u of [3.734,15.967,22.433]){
    const y=f.grade(u)
    wire(f,[[u,g+9.201,.115],[u,g+6.378,.142],[u+.092,g+5.919,.142],[u+.119,g+3.62,.144],
      [u+.073,g+3.217,.124],[u+.076,y+.106,.109]],.023,brunette)
    for(let i=0;i<=5;i++)bar(u+.073,y+.223+1.31*i,.135,.115,.041,.061,steel)
  }
  wire(f,[[.136,g+6.577,.221],[2.391,g+6.159,.161],[3.416,g+6.102,.244],
    [4.881,g+6.01,.141],[8.201,g+6.138,.128],[11.862,g+6.165,.187],[15.334,g+6.082,.143],[17.514,g+6.123,.141]],.013,night)
  wire(f,[[14.264,g+3.572,.209],[15.145,g+3.283,.254],[16.843,g+3.147,.207],[18.51,g+3.358,.172],[20.9,g+3.251,.128],[22.404,g+3.403,.128]],.016,brunette)
}
function downhill(f,g,end){
  // The background in the Old Mint view gives the colour, stacked bays
  // and plain end wall. Door subdivisions here are deliberately unlabelled.
  const start=22.777,k=33.921,y=g-.818
  const {box,bar}=f
  for(const [u,b] of [[24.682,1.653],[28.265,1.346],[31.852,1.499]]){
    const l=f.grade(u)+.128
    door(f,u,l,b,2.741,u<26?night:wood,true)
    lintel(f,u,l,b,2.74,true)
    for(const s of edges){
      box(u+s*(b/2+.354),l+1.511,.093,.196,3.173,.174,stone)
      for(let j=0;j<=9;j++)box(u+s*(b/2+.357),l+j*.327,.156,.28,.281,.155,ash)
    }
  }
  for(let j=0;j<3;j++){
    const v=y+3.672+3.1*j
    for(const u of [24.682,31.852])gallery(f,u,v,j===2?3.012:2.811,4,2.402,.954,j===2?frame:0xbda688,!!(j%2))
    french(f,28.265,v,1.467,2.137,brunette,!!(j%2))
    ironwork(f,28.265,v,1.956,.907,.423,j===2?rail:frame,4)
  }
  for(const u of [23.018,33.693])pier(f,u,y+.011,.061,.417,13.849,.107)
  for(const v of [3.397,6.494,9.542,12.59])line(f,(start+k)/2,y+v,k-start,.137,.156)
  crown(f,start,k,y+13.817,43)
  french(f,28.265,y+14.424,1.266,.714,frame)
  const late=f.grade(40),centre=(k+end)/2
  box(centre,late+4.897,.027,end-k,10.943,.018,pale)
  line(f,centre,late+.089,end-k,.282,.084)
  line(f,centre,late+9.798,end-k,.138,.158,pale)
  for(const [j,u]of [35.857,39.369,43.658].entries()){
    const g=f.grade(u)+.104
    if(!j){
      door(f,u,g,1.518,2.903,brunette,true)
      lintel(f,u,g,1.518,2.903)
      gallery(f,u,late+3.687,2.936,5,2.579,.929,bleach)
    }else{
      blind(f,u,g+.811,1.133,1.702)
      blind(f,u,late+4.041,1.263,1.925)
      for(let i=0;i<5;i++)bar(u+(i-2)*.19,g+1.679,.207,.018,1.751,.021,brunette)
      for(let i=0;i<2;i++)bar(u,g+1.194+i*.849,.209,1.149,.021,.029,steel)
    }
    blind(f,u,late+7.329,1.208,1.813)
    box(u,g+.174,.073,.704,.195,.087,night)
  }
  const p=end-.588
  pier(f,p,late-.613,.063,.563,10.939,.117)
  crown(f,k,end,late+10.329,48)
  const pipe=end-1.217
  wire(f,[[pipe,late+10.434,.159],[pipe,late+6.516,.157],[pipe+.085,late+4.981,.144],
    [pipe+.078,late+1.454,.125],[pipe+.082,f.grade(pipe)+.128,.203]],.041,steel)
}
export function ellul(w,front,bays,piece){
  const f=frameAt(w,front,piece),g=front.grade(11.6)
  const top=[g+16.89,g+14.357,g+15.147,g+11.325]
  for(const [j,bay]of bays.entries())bay.roof=top[j<3?0:j<6?1:j<8?2:3]
  hotel(w,f,g)
  neighbours(f,g)
  oldMint(w,front,piece,g)
  prophet(frameAt(w,front,piece,0,0,-pi/4),front.grade(0))
  // The pedestal broadens above its base at the diagonal corner.
  w.block(...front.at(0,.103),1.413,.443,front.yaw-pi/4)
  downhill(f,g,front.L)
  for(const [j,[u,v]] of [[0,12.72],[12.72,25.44],[25.44,33.92],[33.92,front.L]].entries()){
    line(f,(u+v)/2,top[j]-.327,v-u,.094,.136,pale)
    line(f,(u+v)/2,top[j]-.077,v-u,.153,.189,stone)
  }
  for(const [u,b] of [[2.158,1.64],[8.127,1.341]]){
    const y=g+13.987
    french(f,u,y,b,1.104,frame,u<4)
  }
}
