import * as T from 'three'
import {annaFrame,annaWire as wire} from './annaStreet.js'
import {arc,crown} from './merchantsStone.js'
import {surface,glass} from './storefront.js'
import {melitaTiffanyReturn,melitaShopsCuts} from './melitaShops.js'

// One through-cut per street opening. Several of the narrow arched
// lights on Melita share a spandrel above a much wider modern display.
const parcel=540662453, start=8.94,change=23.23,turn=10.52
const melita=[
  [11.372,3.878,1.43,3.59,'case',11.92],[16.086,3.992,2.24,3.469,'studio',11.715],
  [20.813,3.883,1.76,3.276,'fold',11.48],
  [25.274,3.043,2.29,3.392,'white',11.46],[28.987,2.061,3.22,3.551,'hotel',11.16],
  [32.539,2.705,1.44,3.259,'dress',10.9],[36.498,3.024,2.196,3.237,'gold',10.72],
  [40.246,2.375,.854,3.142,'hall',10.69],[43.478,2.651,1.471,3.193,'bags',10.63],
  [46.789,2.188,.911,3.076,'reveal',10.54]
]
const zachary=[
  [1.654,1.61,1.028,3.14,'entry',10.553],[4.303,2.633,1.843,3.17,'muy',10.553],
  [7.926,3.548,2.263,3.172,'shoes',10.457],[11.849,2.361,1.606,3.137,'mono',10.591],
  [15.316,2.556,1.447,3.263,'cloth',10.591]
]
export function melitaNorthCuts(id,edge,L){
  if(id!==parcel||!(edge===0||edge===1))return
  const list=(edge?zachary:melita).map(([x,b,d,,,h])=>[x,b,d,h])
  return edge?list:[...melitaShopsCuts(id,0,L),...list]
}
const S=[-1,1],pi=Math.PI,cream=0xebe2cf,pearl=0xf1ebdf,iron=0x252625,jet=0x17181b,
  green=0x193632,oak=0x573b2e,gilt=0xb48e58,white=0xfff9ea,steel=0x827e74,
  sand=0xb39162,ochre=0xcfab77,plaster=0xdec8ac,burgundy=0x8e2c27,stone='stone',pale='light'
// Existing photographic samples from the return onto Republic.
const pane=q=>['msh-tiffany',1267,1900,q]
const lights=[pane([395,835,409,825,409,879,395,889]),pane([693,654,728,651,730,715,690,718]),
  pane([836,669,860,674,863,737,842,731]),['msh-festa',1180,885,[1102,366,1124,347,1124,466,1105,480]]]
function rim(f,x,y,d,b,h,t,c,th=t){
  for(const s of S){
    f.bar(x+b/2*s,y,d,t,h+t,th,c)
    f.bar(x,y+h/2*s,d,b,t,th,c)
  }
}
function label(f,x,y,z,b,h,txt,fg='#eee7df',font='bold 1em Arial',angle=0){
  const c=document.createElement('canvas')
  c.width=Math.max(196,Math.min(960,b*530));c.height=Math.max(108,Math.min(330,h*530))
  const ctx=c.getContext('2d')
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font=font.replace('1em',Math.floor(c.height*.834)+'px')
  ctx.translate(c.width*.5,c.height*.534)
  ctx.scale(c.width*.967/Math.max(1,ctx.measureText(txt)?.width||c.width),1);ctx.fillText(txt,0,0)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const m=new T.MeshStandardMaterial({map,alphaTest:.334,roughness:.61})
  m.name='Melita · '+txt
  f.solid(x,y,z,new T.PlaneGeometry(b,h).rotateY(angle),m)
}
function archTop(f,x,y,b,r,d,m){
  const shape=new T.Shape()
  shape.moveTo(-b/2,r);shape.lineTo(b/2,r)
  for(let j=0;j<=18;j++)shape.lineTo(Math.cos(j*pi/18)*b/2,Math.sin(j*pi/18)*r)
  shape.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(shape,{depth:d+.006,bevelEnabled:false}),m)
}
function pipe(f,x,y,h){
  f.column(x,y+h*.5,.117,.062,.064,h,steel,9)
  for(let a=.42;a<h;a+=2.69){
    f.column(x,y+a,.117,.079,.08,.076,0x69665e,9)
    f.bar(x,y+a,.052,.227,.057,.09,iron)
  }
  wire(f,[[x,y+h,.119],[x,y+h+.21,.159],[x,y+h+.41,.296]],.057,steel,5)
}
// Cut deep masonry into real reveals. Reinsert the wall around the
// sashes, not in front of them. Top lights above the shell need one
// small cavity of their own inside the stepped secondary roof.
function voids(f,x,b,d,y,to,slots,m=stone){
  let a=x-b/2
  for(const [u,w,h,k,r=0] of slots){
    const l=u-w/2
    if(l-a>.002)f.box((a+l)/2,(y+to)/2,-d/2,l-a,to-y,d,m)
    if(h>y+.002)f.box(u,(y+h)/2,-d/2,w,h-y,d,m)
    if(k<to-.002)f.box(u,(k+to)/2,-d/2,w,to-k,d,m)
    if(r)archTop(f,u,k-r,w,r,Math.min(.394,d),m)
    a=u+w/2
  }
  const w=x+b/2-a
  if(w>.002)f.box(a+w/2,(y+to)/2,-d/2,w,to-y,d,m)
}
function sash(f,x,b,y,h,c,style=0,r=0,d=-.322){
  const panel=style===2||style===3
  const v=y+(h-r)/2
  f.bar(x,y+h*.5,d-.058,b,h,.08,jet)
  surface(f,lights[(Math.round(x*2+y)+style)%4],x,y,d,b,h)
  f.bar(x,v,d+.069,.062,h-r,.085,c)
  for(const s of S)f.bar(x+s*(b/2-.025),v,d+.053,.061,h-r,.092,c)
  if(r)arc(f,x,y+h-r,d+.069,b-.107,r-.054,.056,.063,c,11)
  if(panel){
    for(const s of S){
      const u=x+s*b*.242,half=b*.425
      f.bar(u,v,d+.057,half,h-r,.044,c)
      rim(f,u,v,d+.101,half,h-r,.061,c)
      for(let i=.1;i<h-r-.055;i+=.093)
        f.bar(u,y+i,d+.12,half-.032,.039,.059,style===3?0x423927:0x2e3830,0,-.48)
    }
  }else{
    for(const t of style===4?[.29,.64]:[.24,.51,.768])
      f.bar(x,y+(h-r)*t,d+.04,b,.033,.039,c)
    if(style===4)for(const s of S)f.bar(x+s*.294*b,v,d+.034,.032,h-r,.036,c)
    glass(f.w,f,x,y,d+.091,b,h-r)
  }
  if(r>.03){
    f.bar(x,y+h-r,d+.069,b,.062,.081,c)
    arc(f,x,y+h-r,.057,b,r,.073,.141,pale,12)
  }
  f.box(x,y-.061,.074,b+.31,.131,.267,pale)
  f.box(x,y+h+.078,.033,b+.292,.116,.143,stone)
}
function curvedSlab(f,x,y,b,d,t,m){
  const s=new T.Shape()
  s.moveTo(-b/2,.04);s.lineTo(b/2,.04)
  for(let i=0;i<=14;i++){
    const q=1-i/7
    s.lineTo(q*b/2,-d*(1-q*q*.64))
  }
  s.closePath()
  f.solid(x,y,0,new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false}).rotateX(-pi/2),m)
}
function railing(f,x,y,b,d,c,bow=false,cast=false){
  const n=2*Math.ceil(b/.39),front=u=>d*(bow?1-.64*u*u:1)
  if(bow){
    curvedSlab(f,x,y-.161,b+.186,d+.091,.16,pale)
    curvedSlab(f,x,y-.253,b+.103,d+.043,.101,stone)
    curvedSlab(f,x,y-.291,b-.024,d-.036,.047,pale)
    for(const s of S){
      f.box(x+s*b*.31,y-.398,.168,.223,.306,.371,pale)
      f.box(x+s*b*.31,y-.33,.254,.289,.152,.521,stone)
    }
  }else f.box(x,y-.088,d/2,b+.231,.17,d+.146,stone)
  const lathe=(q,t)=>[x+q*b*.5,y+t,front(q)]
  for(const h of [.061,1.051]){
    if(bow)wire(f,[-1,-.66,-.33,0,.33,.66,1].map(q=>lathe(q,h)),h>.5?.03:.021,c,17)
    else f.bar(x,y+h,d,b,.039,.045,c)
    for(const s of S)f.bar(x+s*b*.5,y+h,front(1)/2,.033,.043,front(1),c)
  }
  for(let j=0;j<=n;j++){
    const q=j*2/n-1,u=x+q*b*.5,z=front(q)
    f.bar(u,y+.546,z,.024,1.047,.026,c)
    if(cast){
      for(const k of [.156,.879])f.bar(u,y+k,z,.062,.061,.056,c,pi/4)
      f.bar(u,y+.5,z,.051,.129,.044,c)
      for(const s of S)wire(f,[[u,y+.371,z],[u+s*.048,y+.418,z],[u+s*.046,y+.548,z],[u,y+.651,z]],.012,c,5)
    }else if(j<n&&!(j%2)){
      const dq=2/n
      wire(f,[lathe(q,.228),lathe(q+dq*.27,.121),lathe(q+dq*.76,.121),lathe(q+dq,.228),
        lathe(q+dq,.86),lathe(q+dq*.71,.996),lathe(q+dq*.29,.996),lathe(q,.86),lathe(q,.228)],.014,c,18)
      f.solid(u+b*.237/n,y+.54,z+.009,new T.TorusGeometry(.051,.012,4,9),c)
    }
  }
}

// Projecting timber cases, with separately glazed end lights and front
// panels. In VAL 1931 the lower green one has splayed corners and a small
// rust-coloured drip roof. The two ochre aprons have mitred mouldings.
function gallery(f,x,y,b,h,c,faceted=false){
  const d=faceted?.821:.892,shade=c===green?0x0d2725:0xa17d52,edge=c===green?0x30443d:0xe4c296
  const span=faceted?b-.55:b
  for(const s of S){
    // Console profile in the vertical plane perpendicular to the wall.
    const path=new T.Shape()
    path.moveTo(0,0);path.lineTo(d,0);path.lineTo(d,-.126)
    path.bezierCurveTo(d-.336,-.132,.57,-.724,.074,-.776)
    path.lineTo(0,-.776);path.closePath()
    const g=new T.ExtrudeGeometry(path,{depth:.298,bevelEnabled:false}).rotateY(-pi/2)
    f.solid(x+s*b*.356+.149,y-.17,0,g,stone)
    for(const [dy,v,t]of [[-.165,d+.013,.129],[-.274,d-.101,.077],[-.861,.216,.108]]){
      f.box(x+s*b*.356,y+dy,v/2,.357,t,v,pale)
    }
  }
  for(const [k,t,bump,m]of [[-.082,.149,.104,pale],[.029,.102,.054,shade],[.736,.073,.034,shade],
    [.804,.07,.065,edge],[h-.559,.049,0,shade],[h-.023,.094,.044,shade],[h+.069,.084,.092,c],[h+.153,.062,.158,faceted?0x814d43:iron]]){
    f.box(x,y+k,(d+bump)*.5,span+2*bump,t,d+bump,m)
  }
  // Rotate a strip into the end plane by changing frame, so the side
  // glass has real depth relative to the pilasters seen down the lane.
  function caseFace(a,z,b,z2,n,variant){
    const N=Math.hypot(b-a,z2-z),ang=Math.atan2(z2-z,b-a),co=Math.cos(ang),si=Math.sin(ang)
    const coords=(u,t)=>[a+u*co-t*si,z+u*si+t*co]
    const box=(u,v,t,width,height,depth,m)=>{
      const [U,D]=coords(u,t)
      f.solid(U,y+v,D,new T.BoxGeometry(width,height,depth).rotateY(-ang),m)
    }
    const part=N/n
    box(N*.5,.392,-.054,N,.719,.119,c)
    box(N*.5,h*.5,-.109,N,h,.056,shade)
    for(const v of [.065,.739,.815,h-.547,h-.043])box(N/2,v,.026,N,.059,.071,edge)
    for(let i=0;i<=n;i++)box(i*part,h*.5,.015,.063,h,.082,c)
    for(let i=0;i<n;i++){
      const u=part*(i+.5)
      const [U,D]=coords(u,-.012)
      const side={solid:(ox,v,t,g,m)=>f.solid(U,v,D,g.rotateY(-ang),m)}
      surface(side,lights[(i+variant)%4],u,y+.826,-.019,part-.048,h-.876)
      if((faceted&&variant===1)||(variant===0&&n>2&&i===n-1))
        box(u,(h+.282)*.5,.004,part-.071,h-1.432,.024,c===green?0x6b5034:0xe1d4b7)
    }
    const intervals=n>2?[0,.245,.755,1]:[0,1]
    for(let i=1;i<intervals.length;i++){
      const k=intervals[i-1],span=(intervals[i]-k)*N-.106,u=k*N+span*.5+.053
      box(u,.403,.027,span,.503,.044,shade);box(u,.403,.054,span-.06,.443,.038,c)
      for(const s of S){
        box(u+s*(span*.5-.019),.403,.079,.032,.474,.026,edge)
        box(u,.403+s*.231,.079,span-.028,.035,.034,edge)
      }
    }
  }
  caseFace(x-span/2,d,x+span/2,d,faceted?2:4,0)
  for(const s of S){
    const a=x+s*b/2,v=faceted?.551:d,j=x+s*span/2
    caseFace(...(s<0?[a,0,a,v]:[a,v,a,0]),1,1)
    if(faceted)caseFace(...(s<0?[a,v,j,d]:[j,d,a,v]),1,2)
  }
}
function lamp(f,x,y,d=.943){
  f.bar(x,y+.161,.092,.111,.521,.154,iron)
  f.bar(x,y+.149,d*.494,.046,.055,d,iron)
  f.column(x,y+.072,d,.031,.031,.198,iron)
  for(const [delta,a,b,h,c]of [[-.044,.116,.149,.118,iron],[-.155,.165,.213,.119,iron],[-.247,.207,.279,.051,iron],
      [-.277,.27,.246,.025,cream],[-.372,.136,.122,.199,white]]){
    f.column(x,y+delta,d,a,b,h,c,14)
  }
  f.ball(x,y-.456,d,.126,.131,.126,white,12)
}
// Painted prohibition panel at the left of the 2025 view. It faces the
// Melita approach and projects over the junction, above walking height.
function prohibition(f,x,y){
  const d=.427
  f.bar(x,y,d,.055,.644,.644,jet)
  for(const [t,b,m]of [[.028,.621,pearl],[.035,.593,jet],[.041,.573,pearl]])
    f.bar(x-t,y,d,.009,b,b,m)
  f.solid(x-.047,y+.077,d,new T.CircleGeometry(.177,28).rotateY(-pi/2),0xb4141e)
  f.bar(x-.053,y+.079,d,.01,.073,.284,white)
  label(f,x-.052,y-.148,d,.534,.085,'ELECTRIC MINI CABS','#292527','bold 1em Arial',-pi/2)
  label(f,x-.052,y-.233,d,.158,.081,'ONLY','#292527','bold 1em Arial',-pi/2)
  f.bar(x,y,.071,.058,.445,.158,iron)
}
function canopy(f,x,y,b,depth,m,low=.132){
  f.bar(x,y,.123,b+.084,.134,.127,iron)
  const a=Math.atan2(low,depth)
  f.bar(x,y-low*.5,.12+depth/2,b,.042,Math.hypot(depth,low),m,0,a)
  f.bar(x,y-low-.041,.116+depth,b,.106,.046,m)
  for(const s of S){
    f.bar(x+s*(b/2-.056),y-.156-low*.5,.122+depth/2,.042,.041,Math.hypot(depth,.222-low),steel,0,Math.atan2(low-.222,depth))
    f.bar(x+s*(b/2-.056),y-.1,.127,.091,.391,.114,steel)
  }
}
function smallCase(f,x,y,d,b,category,shade){
  const rows=category==='shoes'?4:3
  f.bar(x,y+.868,d,b,1.724,.046,shade)
  for(let i=0;i<rows;i++){
    const h=y+.155+i*(1.58/rows)
    f.bar(x,h,d+.178,b,.033,.363,category==='bags'?oak:cream)
    f.bar(x,h-.038,d+.318,b-.034,.029,.031,0xffdfab)
    const n=Math.max(1,Math.floor(b/.31)),w=b/n
    for(let j=0;j<n;j++){
      const u=x+w*(j+.5-n*.5),c=[oak,0x845739,0x76332c,jet,green,plaster][(i*5+j*3)%6],z=d+.196
      if(category==='shoes'){
        f.bar(u,h+.051,z,.239,.047,.115,iron)
        f.ball(u,h+.088,z,.122,.047,.057,c)
        f.bar(u-.063,h+.122,z,.108,.083,.111,c,-.16)
        f.bar(u+.004,h+.124,z,.051,.016,.115,cream,-.16)
      }else if(category==='bags'){
        f.bar(u,h+.152,z,w*.769,.264,.154,c)
        f.bar(u,h+.208,z+.079,w*.752,.117,.016,c===jet?0x332e28:oak)
        f.bar(u,h+.152,z+.084,.046,.032,.016,gilt)
        f.solid(u,h+.282,z,new T.TorusGeometry(.065,.012,4,10,pi),c)
      }else{
        f.bar(u,h+.057,z,w*.663,.067,.138,pearl)
        f.column(u,h+.166,z,w*.169,w*.309,.195,cream,7)
        wire(f,[[u-.069,h+.242,z+.016],[u,h+.127,z+.082],[u+.068,h+.242,z+.016]],.008,gilt,6)
        f.ball(u,h+.115,z+.081,.019,.026,.014,gilt)
      }
    }
  }
}
function linen(f,x,y,d,b){
  const n=Math.max(3,Math.floor(b/.283))
  f.bar(x,y+2.126,d,b,.036,.036,steel)
  for(let i=0;i<n;i++){
    const u=x+b*(i+.5-n/2)/n,z=d+Math.sin(i*.59)*.085,h=.986+.247*Math.sin(i*2.11)
    const shade=[0xe9e7d9,white,0xb6c6c8,cream,0xeee7d8][i%5]
    f.bar(u,y+2.071,z,.019,.131,.027,gilt)
    f.bar(u,y+1.852-h/2,z,.257,h,.111,shade)
    for(const s of S){
      f.bar(u+s*.077,y+1.957,z,.186,.029,.049,gilt,-s*.438)
      f.bar(u+s*.131,y+1.749,z,.123,.339,.111,shade,s*.367)
      f.bar(u+s*.061,y+1.859,z+.061,.055,.149,.024,white,-s*.512)
    }
    f.bar(u,y+1.85-h/2,z+.058,.02,h,.02,0xd3d0c5)
  }
}
function sail(f,x,y,d){
  const g=new T.Shape()
  g.moveTo(-.179,-.198);g.quadraticCurveTo(.049,.006,.087,.267)
  g.quadraticCurveTo(.166,.058,.144,-.173);g.quadraticCurveTo(.014,-.124,-.179,-.198)
  f.solid(x,y,d,new T.ShapeGeometry(g),white)
}
function shop(f,[x,b,d,h,k]){
  const y=f.grade(x),a=y+h,plain=k==='entry'||k==='hall',hotel=k==='hotel',soft=k==='muy'||k==='shoes',
    whiteRoom=k==='white'||soft||k==='fold',jewel=k==='gold'||k==='case'||k==='mono',
    m=plain?oak:hotel?0x4c3830:soft?pearl:k==='gold'?0x35302a:k==='fold'?0x84745b:iron
  const back=-d+.049,caseZ=-.67*d,side=whiteRoom?pearl:hotel?0x9f8973:jewel?0xd2b585:0xaf9e88
  const sill=Math.max(.142,.025+Math.abs(f.grade(x+b/2)-f.grade(x)))
  f.bar(x,y+(sill-.293)/2,-d/2,b,.293+sill,d+.065,0xc3bdb1)
  f.bar(x,y+h-.057,-d/2,b,.096,d,m)
  f.bar(x,y+h/2,back-.022,b,h,.036,side)
  for(const s of S){
    const u=x+s*(b/2-.028)
    f.bar(u,y+h/2,-d/2,.061,h,d,side)
    f.box(x+s*(b/2+.081),y+h*.5,.05,.151,h+.081,.161,plain?pale:m)
    f.bar(u,y+h/2,.029,.095,h,.107,m)
    f.bar(x+s*.287*b,a-.135,-d*.361,.186,.023,.123,white)
    f.bar(u,y+.235,.091,.16,.346,.092,m)
  }
  f.bar(x,a-.373,.015,b,.096,.126,m)
  if(plain){
    const z=-d+.117
    for(const s of S){
      const u=x+s*.243*b
      f.bar(u,y+h*.5,z,b*.495,h,.119,oak)
      for(let j=0;j<3;j++){
        const v=y+.48+j*.827
        f.bar(u,v,z+.069,b*.384,.695,.049,0x3d2a24)
        rim(f,u,v,z+.103,b*.363,.665,.031,0x8b654c)
        f.bar(u,v,z+.121,b*.283,.538,.051,oak)
      }
      f.bar(x+s*.075,y+1.265,z+.154,.026,.349,.051,gilt)
    }
    surface(f,'grille',x,a-.45,z+.083,b,.402)
    f.box(x,a+.047,.104,b+.403,.141,.299,pale)
    f.bar(x+b/2+.112,y+1.178,.145,.133,.294,.082,steel)
    return
  }
  if(hotel){
    f.bar(x,y+1.581,back+.021,b-.059,2.93,.042,0x4e3327)
    f.bar(x,y+1.913,back+.076,b-.335,1.926,.066,0xb39258)
    f.bar(x,y+1.903,back+.119,b-.387,1.843,.071,0x334746)
    label(f,x,y+2.192,back+.166,1.14,.154,'PALAZZO ROSARIA','#f5dfb7','1em Georgia')
    f.bar(x,y+.636,caseZ,b*.84,1.007,.321,oak)
    f.bar(x,y+1.133,caseZ,b*.906,.087,.402,cream)
    for(let j=-7;j<=7;j++)f.bar(x+j*.103,y+.637,caseZ+.168,.054,.857,.033,0x74503a)
    for(const s of S){
      f.column(x+s*.585,a-.466,-1.338,.007,.007,.705,gilt)
      f.ball(x+s*.585,a-.861,-1.338,.137,.167,.137,0xffdfac)
    }
    f.bar(x,a-.282,.081,b+.149,.578,.169,oak)
    label(f,x,a-.255,.175,b*.875,.218,'PALAZZO ROSARIA','#eae1c2','1em Georgia')
    f.bar(x+b/2+.223,y+1.825,.083,.338,.475,.086,gilt)
    f.bar(x+b/2+.223,y+1.825,.133,.309,.446,.045,burgundy)
    label(f,x+b/2+.223,y+1.826,.162,.196,.344,'R','#fff7e7','italic 1em Georgia')
  }else{
    const category=({studio:'mannequins',fold:'fashion',case:'amber',gold:'rings',dress:'fashion',
      mono:'gold',cloth:'lace',bags:'entry',reveal:'gold'})[k]
    if(category)surface(f,category,x,y+.198,back+.019,b-.104,h-.447)
    if(k==='white'||k==='fold'||k==='cloth')linen(f,x+.048,y,back+.291,b*.835)
    else if(k==='muy'||k==='shoes'||k==='bags'||jewel){
      const type=jewel?'gold':k==='shoes'?'shoes':'bags'
      if(soft)smallCase(f,x,y+.369,back+.059,b-.205,type,side)
      for(const s of S){
        const u=x+s*b*.346
        f.bar(u,y+.389,-d*.471,b*.259,.462,.543,m)
        smallCase(f,u,y+.625,-d*.555-.14,b*.242,type,side)
        if(!jewel)continue
        f.bar(u,y+.639,-d*.291,b*.261,.047,.12,gilt)
        f.bar(u,y+2.512,-d*.291,b*.26,.065,.12,white)
      }
    }else if(k==='studio'||k==='dress'){
      for(const s of S)f.bar(x+b*s*.379,y+1.502,-.552*d,.052,2.76,.067,gilt)
      f.bar(x,y+2.843,-.552*d,b*.796,.05,.072,gilt)
    }
  }
  const z=hotel?-.436:-.097
  glass(f.w,f,x,y+.151,z,b-.059,h-.53)
  for(const s of S){
    const u=x+s*b*.207
    f.bar(u,y+h*.5-.106,z+.04,.037,h-.53,.063,m)
    f.bar(x+s*b*.219,y+1.149,z+.101,.031,.656,.047,hotel||jewel?gilt:steel)
    f.bar(x+s*b*.296,a-.214,-.056,.245,.126,.145,0xffe6ab)
  }
  const H=k==='white'?.743:.495
  if(!hotel)f.bar(x,a+.126,.11,b+.369,H,.237,m)
  if(k==='white'){
    sail(f,x-b*.392,a+.157,.238)
    label(f,x+.197,a+.167,.238,.713*b,.553,'Blanc du Nil','#fbf7e9','italic 1em "Snell Roundhand", "Brush Script MT", cursive')
    for(const v of [-.206,-.116,.471])f.bar(x,a+v,.239,b+.372,.016,.027,pearl)
    f.bar(x,a+.527,.163,b+.491,.058,.419,oak)
  }else if(k==='gold'){
    label(f,x,a+.13,.239,b*.803,.347,'GB JEWELLERS','#dfc79d','1em Georgia')
    for(const s of S)f.bar(x,a+.126+s*.221,.236,b+.304,.01,.022,gilt)
  }else if(k==='muy'){
    f.bar(x,a-.025,.233,b-.576,.734,.08,0x8a8478)
    label(f,x,a,.282,1.387,.537,'M U Y','#eae6db','1em Arial')
    for(const s of S)f.bar(x+s*b*.217,a+.352,.361,.177,.061,.206,jet)
  }else if(k==='shoes')label(f,x,a+.093,.245,b*.824,.269,'darmanin footwear','#493931','1em Arial')
  else if(k==='mono'){
    // Only the left-hand strokes and the open C resolve in the proof.
    // Trace that small gilded monogram without assigning a tenancy.
    for(const u of [-.387,-.296,-.061]){
      f.bar(x+u,a+.127,.248,.029,.328,.035,gilt)
      for(const s of S)f.bar(x+u,a+.127+s*.173,.25,.084,.019,.036,gilt)
    }
    for(const s of S)f.bar(x-.177+s*.058,a+.139,.249,.025,.291,.032,gilt,s*.418)
    const curve=new T.TorusGeometry(.169,.014,5,22,pi*1.556).rotateZ(.221*pi).scale(.863,1,1)
    f.solid(x+.162,a+.124,.248,curve,gilt)
  }
  if(['fold','case','mono','cloth','shoes','muy'].includes(k))
    canopy(f,x,a+(soft?.502:.469),b+.333,k==='fold'?.733:.582,k==='mono'?0x846049:cream,k==='cloth'?.256:.127)
}

function sixLights(f,row,index){
  const [x,b,d,h]=row,y=f.grade(x),a=y+h
  const low=4.002,high=6.004,r=.279,base=8.102
  const slots=S.map(s=>[x+s*1.151,.911,low,high,r])
  voids(f,x,b,d,a,7.195,slots)
  for(const [i,[u,width]]of slots.entries()){
    sash(f,u,width,low,high-low,iron,index===2&&i===1?1:0,r)
    f.box(u,high+.215,.048,width+.273,.084,.173,pale)
    for(const s of S){
      f.box(u+s*(width/2+.047),(low+high)/2,.017,.094,2.02,.091,stone)
      f.box(u+s*(width/2+.048),high-.292,.095,.118,.105,.118,pale)
    }
    if(index===0&&i===1)f.bar(u+.062,low+.991,-.162,.191,1.834,.018,0x685746)
    if(index===2&&i===1)wire(f,[[u-.555,low-.161,.049],[u-.444,low-.082,.082],
      [u,low-.179,.094],[u+.43,low-.082,.082],[u+.555,low-.161,.049]],.034,plaster,11)
  }
  voids(f,x,b,d,7.195,y+row[5],[[x,1.396,base,11.014]])
  sash(f,x,1.396,base,2.912,iron,index?2:4)
  f.box(x,base-.229,.048,1.876,.219,.137,stone)
  f.box(x,11.186,.076,1.682,.094,.238,pale)
  f.box(x,11.285,.113,1.781,.115,.271,stone)
  f.box(x,base-.613,.038,1.674,.559,.123,pale)
}
function hotelAndTurn(f,row,side){
  const [x,b,d,h,k,hmax]=row,y=f.grade(x)
  const corner=side&&x<5.8||!side&&x>39,balcony=k==='white'||k==='entry'
  const base=side?6.017:x<38?5.057:5.958,mid=side?9.597:x<38?8.593:9.578
  const w=side?(k==='cloth'?1.662:1.265):k==='hotel'?1.487:1.366
  const bottom=side&&k==='shoes'?[[x-1.098,.812,base+.419,base+2.579],[x+.58,1.731,base,base+2.481]]
    :[[x,w,base,base+2.567,k==='muy'?.579:k==='mono'?.321:0]]
  const upper=bottom.map(([u,v])=>[u,v,mid,mid+2.293])
  const m=corner?0xe0cab1:stone
  voids(f,x,b,d,y+h,mid-.465,bottom,m)
  voids(f,x,b,d,mid-.465,y+hmax,upper,m)
  for(const [u,v,lo,hi,r]of bottom){
    const closed=k==='mono'||k==='shoes'&&u<x
    sash(f,u,v,lo,hi-lo,k==='shoes'?oak:iron,closed?(k==='mono'?2:3):1,r)
  }
  for(const [u,v]of upper)sash(f,u,v,mid,2.293,corner?cream:iron,k==='mono'||k==='shoes'&&u<x?2:1)
  if(k==='shoes'){
    gallery(f,x+.597,base+.041,2.543,2.645,ochre)
    gallery(f,x+.597,mid+.076,2.552,2.709,0xdeb980)
  }else if(k==='cloth'){
    gallery(f,x-.062,base+.071,2.403,2.832,green,true)
    gallery(f,x-.054,mid+.037,2.671,2.706,green)
  }else if(k!=='mono'){
    railing(f,x,base,balcony?1.995:1.577,balcony?.727:k==='gold'?.461:.175,corner?cream:iron,balcony,k==='white')
    railing(f,x,mid,1.547,k==='hotel'||k==='dress'?.508:.158,corner?pearl:iron,k==='hotel')
  }
}
// DTM-relative height stays with the doors. Above the shopfronts the
// actual floor lines are level, including both arms of the corner.
function upperShell(f,a,b,top,finish,centres,paint){
  const middle=(a+b)/2
  if(!centres.length)return
  let low=top
  for(const y of [13.933,17.392]){
    if(y+1.662>finish)break
    const high=Math.min(y+3.041,finish),height=Math.min(2.409,high-y-.341)
    const slots=centres.map(u=>[u,1.359,y,y+height])
    voids(f,middle,b-a,.478,low,high,slots)
    for(const [i,u] of centres.entries()){
      const c=paint?cream:i%3===1?0x574633:green
      sash(f,u,1.359,y,height,c,i%3===2?2:4)
      if(height>2&&i%3!==2)railing(f,u,y,1.59,.171,paint?cream:iron)
    }
    low=high
  }
  if(finish>low)f.box(middle,(low+finish)/2,-.239,b-a,finish-low,.478,stone)
  crown(f,a,b,finish-.449,.355)
  f.box(middle,finish+.02,-.072,b-a,.116,.564,pale)
  f.box(middle,top-.196,.047,b-a,.132,.153,pale)
}
function alongMelita(f,top){
  const high=22.592
  for(const [i,row] of melita.entries()){
    shop(f,row)
    if(i<3)sixLights(f,row,i)
    else hotelAndTurn(f,row,false)
  }
  const mid=(start+change)/2
  for(const [y,t,b]of [[6.714,.142,.144],[6.847,.121,.228],[6.969,.091,.295],[7.412,.112,.122]]){
    f.box(mid,y,b*.47,change-start,t,b,y<6.9?stone:pale)
  }
  crown(f,start,change,top-.172,.297)
  f.box(mid,top-.092,.066,change-start,.163,.311,'dark')
  pipe(f,change-.072,.492,12.513)
  pipe(f,38.756,1.577,19.81)
  wire(f,[[start,6.731,.146],[13.25,6.589,.176],[20.78,6.645,.171],[23.011,6.774,.179],[23.063,7.589,.191]],.019,iron)
  wire(f,[[9.1,3.748,.091],[11.254,3.649,.082],[15.5,3.614,.079],[20.915,3.646,.137],[22.97,3.87,.128]],.012,steel)
  // Distinctive horizontal bare wall bracket, to the left of the sail.
  f.bar(22.384,5.013,.461,.044,.045,.963,iron)
  f.bar(22.384,4.878,.233,.039,.033,.517,iron,0,-.597)
  f.bar(22.384,4.855,.082,.113,.442,.105,iron)
  f.bar(17.925,3.734,.305,.067,.063,.573,iron)
  f.bar(17.925,3.819,.579,.183,.147,.112,jet,0,-.457)
  // Fill to within the separate 48 cm front on both streets.
  const end=f.L-.453
  f.box((change+end)/2,(high+top)/2,-(turn+.452)/2,end-change,high-top,turn-.452,stone)
  upperShell(f,change,f.L,top,high,melita.slice(3).map(r=>r[0]),false)
  for(const u of [24.719,25.511,26.301]){
    f.box(u,high+.381,-3.025,.57,.836,.709,pale)
    f.box(u,high+.812,-3.025,.702,.125,.831,'dark')
    f.column(u,high+.996,-3.025,.104,.104,.278,0x857b69,8)
  }
  // Stepped roof terrace above Palazzo Rosaria, behind the parapet.
  f.box(32.572,high+.124,-5.313,9.44,.283,7.91,pale)
  f.box(33.18,high+1.062,-7.572,6.188,1.826,3.402,stone)
  f.box(33.18,high+2.009,-7.572,6.39,.128,3.688,pale)
  for(let i=0;i<4;i++){
    const x=31.163+i*1.325
    f.bar(x,high+1.124,-5.856,1.222,1.486,.122,green)
    rim(f,x,high+1.125,-5.759,1.302,1.561,.046,white)
  }
}
function alongZachary(f,top){
  for(const row of zachary){shop(f,row);hotelAndTurn(f,row,true)}
  upperShell(f,.472,turn,top,22.592,[1.654,4.303,6.887,8.609],true)
  const back=16.883
  upperShell(f,turn,f.L,top,back,[11.849,15.316],false)
  f.box((turn+f.L)/2,(back+top)/2,-2.567,f.L-turn,back-top,4.205,stone)
  gallery(f,8.509,13.947,2.549,2.619,ochre)
  for(const x of [5.837,10.367]){
    f.box(x,10.353,.014,.232,15.394,.155,pale)
    for(const v of [5.364,8.935,12.434,16.172]){
      f.box(x,v,.108,.408,.109,.277,pale)
      f.box(x,v-.123,.084,.349,.157,.22,stone)
    }
  }
  lamp(f,10.823,7.326,.934)
  prohibition(f,.459,5.201)
  wire(f,[[.013,6.821,.162],[1.076,6.697,.127],[2.55,6.426,.095],[3.025,5.901,.121],[5.867,5.716,.169],[8.08,5.616,.183],[10.886,5.809,.19]],.013,iron)
  wire(f,[[5.812,8.84,.208],[5.907,7.619,.158],[5.78,6.113,.128],[6.481,5.847,.162]],.019,steel)
  f.bar(5.828,5.762,.226,.082,.086,.426,steel,0,-.31)
  f.bar(5.828,5.619,.453,.153,.147,.227,pearl,0,.61)
  f.bar(5.828,5.544,.549,.094,.072,.093,jet)
  f.bar(6.785,5.938,.097,.525,.298,.142,steel)
  f.bar(6.785,5.938,.191,.467,.257,.082,pearl)
  f.bar(6.785,5.935,.239,.327,.143,.027,0x76776f)
}
export function melitaNorth(w,face,id,edge,top=13.66){
  if(id!==parcel||!(edge===0||edge===1))return false
  const f=annaFrame(w,face)
  if(edge===0){
    melitaTiffanyReturn(w,face,top)
    alongMelita(f,top)
  }else alongZachary(f,top)
  f.finish()
  return true
}

// The neighbouring Zachary study uses the same local-coordinate joinery.
export {rim,label,voids,sash,railing,gallery,lamp,canopy,smallCase}
