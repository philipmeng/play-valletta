import * as T from 'three'
import {parisotRing} from './parisotPlan.js'
import {annaDoor,annaGrate,annaPipe,annaWire} from './annaStreet.js'
import {gallery,sash,metal} from './ursulaCentral.js'
import {arc,crown} from './merchantsStone.js'

export {parisotRing}
export const parisotCuts=[
  {centre:3.176,width:1.568,depth:3.892,height:3.131},
  {centre:9.471,width:1.388,depth:.721,height:2.973}
]
const stone='stone',pale='light',worn='dark',ink=0x222331,navy=0x222d42,blue=0x364258,
  iron=0x26262b,brass=0xbd9757,white=0xf0e8d7,sand=0xd1bd9a,S=[-1,1]
const split=6.306
function letter(f,x,y,d,b,h,words,angle=0,oval=false){
  const code='parisot-'+words.join('-')
  if(!f.w.mats[code]){
    const c=document.createElement('canvas');c.width=512;c.height=384
    const k=c.getContext('2d')
    k.fillStyle='#171b22';k.fillRect(0,0,512,384)
    k.fillStyle='#e6cda0';k.textBaseline='middle';k.textAlign='center'
    for(const [i,word]of words.entries()){
      k.font=i?'bold 46px Georgia':'bold 78px Georgia'
      k.fillText(word,256,(i+.5)*384/words.length,oval?365:456)
    }
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
    f.w.mats[code]=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide})
  }
  const g=oval?new T.CircleGeometry(.5,32).scale(b,h,1):new T.PlaneGeometry(b,h)
  g.rotateY(angle)
  f.solid(x,y,d,g,f.w.mats[code])
}
function tree(f,x,y){
  const d=.208
  f.box(x,y+.266,d,.411,.529,.417,white)
  f.box(x,y+.527,d,.43,.044,.436,pale)
  f.box(x,y+.556,d,.371,.021,.381,0x49372b)
  f.column(x,y+1.052,d,.022,.04,1.083,0x6c5542)
  for(let i=0;i<13;i++){
    const u=x+.215*Math.cos(i*2.4),z=d+.117*Math.sin(i*2.4),a=y+1.63+.135*Math.sin(i*3.6)
    f.ball(u,a,z,.159,.221,.132,[0x5b7054,0x738068,0x51634c][i%3],6)
    if(i%3===0)annaWire(f,[[x,y+1.27,d],[x+.49*(u-x),y+1.402,(d+z)/2],[u,a,z]],.014,0x695641,4)
  }
  f.ball(x,y+1.783,d,.239,.231,.209,0x7d8c70)
}

function hall(f,x,y,b,l){
  const warm=f.w.mats.parisotLights??=new T.MeshBasicMaterial({color:0xffedc7})
  // A shallow continuous vault runs from the fanlight to the inner door.
  const cap=new T.Shape()
  cap.moveTo(-b/2,.551)
  for(let i=0;i<=24;i++){
    const a=i*Math.PI/24
    cap.lineTo(-Math.cos(a)*b/2,Math.sin(a)*.422)
  }
  cap.lineTo(b/2,.551);cap.closePath()
  f.solid(x,y+2.48,-l+.03,new T.ExtrudeGeometry(cap,{depth:l-.307,bevelEnabled:false}),0xd0b287)
  for(const s of S){
    f.box(x+s*.584,y+.105,-l/2,.048,.014,l-.039,0x8e7566)
    f.box(x+s*.537,y+.104,-l/2,.021,.017,l-.039,0x988575)
    f.box(x+s*.709,y+.207,-l*.5,.064,.213,l-.028,0x826c58)
    f.box(x+s*.706,y+2.459,-l*.5,.094,.113,l-.126,white)
    for(let j=0;j<8;j++){
      const d=-.26-j*.455
      f.solid(x+s*.44,y+.117,d,new T.BoxGeometry(.127,.009,.127).rotateY(.7854),0x80644e)
    }
  }
  for(const d of [-1.451,-2.748]){
    for(let j=0;j<5;j++){
      const a=j*1.2566,k=.135+(j%3)*.083,u=x+Math.cos(a)*.148,q=d+.169*Math.sin(a)
      f.column(u,y+2.856-k/2,q,.008,.009,k+.074,brass,5)
      f.column(u,y+2.829-k,q,.042,.053,.064,0x674b31,8)
      f.ball(u,y+2.765-k,q,.053,.067,.054,warm,7)
    }
  }
}

// The open leaves turn into the vestibule. An outer arch, radial transom
// and bowed hood all spring from different levels above the same jambs.
function hotelDoor(f){
  const {centre:x,width:b,height:h,depth:l}=parisotCuts[0],y=f.grade(x),r=.627,H=h-r,z=-.16
  f.box(x,y+.044,-l/2,b,.111,l+.171,pale)
  f.box(x,y-.019,.152,b+.401,.174,.309,'paving')
  hall(f,x,y,b,l)
  f.box(x,y+1.328,-l+.037,b,2.553,.049,0x45362c)
  f.box(x,y+1.254,-l+.067,1.049,2.347,.031,0x24242b)
  const cap=new T.Shape()
  cap.moveTo(-b/2,r)
  for(let j=0;j<=24;j++)cap.lineTo(-Math.cos(j*Math.PI/24)*b/2,Math.sin(j*Math.PI/24)*r)
  cap.lineTo(b/2,r);cap.closePath()
  f.solid(x,y+H,-.278,new T.ExtrudeGeometry(cap,{depth:.416,bevelEnabled:false}),pale)
  f.solid(x,y+H,z,new T.CircleGeometry(1,24,0,Math.PI).scale(b/2,r,1),0x4a3b2e)
  for(let j=-4;j<=4;j++){
    const a=.326*j,dx=.754*Math.sin(a),v=.607*Math.cos(a)
    f.box(x+dx/2,y+H+v/2,z+.041,.027,Math.hypot(dx,v),.032,iron,-Math.atan2(dx,v))
  }
  f.box(x,y+H,z+.023,b,.104,.13,ink)
  for(const s of S){
    const u=x+s*(b*.5+.131)
    for(const [p,d,t,m]of [[.264,.112,.239,stone],[.162,.226,.084,pale],[.078,.276,.062,stone]])
      f.box(u,y+H/2,d,p,H,t,m)
    for(const [v,w,h]of [[.212,.348,.422],[.476,.326,.109],[H-.141,.323,.103],[H-.05,.379,.087]])
      f.box(u,y+v,.189,w,h,.373,pale)
    f.box(x+s*(b/2-.014),y+1.318,-l*.519,.037,2.518,l*.914,0xdec7a5)
    for(let i=0;i<3;i++){
      const q=-1.578-i*.875
      f.box(x+s*.747,y+1.37,q,.045,1.417,.692,0x957453)
      f.box(x+s*.717,y+1.37,q,.029,1.34,.617,0xc7b699)
      f.box(x+s*.7,y+1.387,q,.025,.817,.401,i===1?0x7b6651:0x645246)
    }
    const leaf=x+s*.683
    f.box(leaf,y+1.277,-.677,.098,2.348,.791,navy)
    for(const [v,t]of [[.551,.432],[1.413,.972],[2.136,.311]]){
      f.box(leaf-s*.056,y+v,-.677,.028,t,.617,blue)
      f.box(leaf-s*.075,y+v,-.677,.021,t-.095,.53,ink)
      f.box(leaf-s*.091,y+v,-.677,.016,t-.168,.447,navy)
    }
    f.ball(leaf-s*.13,y+1.391,-.643,.065,.083,.055,brass)
    f.solid(leaf-s*.165,y+1.311,-.642,new T.TorusGeometry(.058,.011,6,14).rotateY(Math.PI/2),brass)
    f.box(x+s*1.428,y+2.073,.082,.243,.117,.137,iron)
    f.box(x+s*1.428,y+1.994,.079,.215,.026,.119,white)
    tree(f,x+s*1.505,y)
  }
  for(const [v,D,W,A,t,c]of [[0,.07,b,r,.177,pale],[.054,.173,b+.238,r+.036,.141,stone],
     [.438,.16,b+.53,.281,.109,stone],[.529,.226,b+.604,.296,.085,pale],[.614,.308,b+.721,.308,.083,stone]])
    arc(f,x,y+H+v,D,W,A,t,D+.108,c,24)
  annaGrate(f,x,y+3.502,1.279,.523,1)
  for(const s of S)for(let j=-4;j<=4;j++){
    const dx=j*.176,k=Math.min(.247,.631-Math.abs(dx)+.151)
    if(k>.05)f.box(x+dx*.834,y+3.763,.166,k*2.75,.013,.017,iron,s*.785)
  }
  letter(f,x-1.422,y+1.562,.117,.507,.323,['1926','LE PARISOT'])
  letter(f,x+.972,y+1.39,.341,.154,.11,['76'])
  f.box(x+.907,y+1.121,.319,.064,.151,.042,ink)
  f.box(x-1.471,y+3.098,.348,.042,.041,.683,iron)
  f.box(x-1.471,y+2.625,.183,.042,.045,.343,iron)
  f.solid(x-1.471,y+2.744,.614,new T.CylinderGeometry(.376,.376,.092,32).rotateZ(Math.PI/2),ink)
  for(const s of S)letter(f,x-1.471+s*.049,y+2.744,.614,.742,.735,['1926','LE PARISOT'],s*Math.PI/2,true)
  f.ball(x-1.126,y+2.934,.238,.055,.057,.067,0xb84b42)
}

function scroll(f,x,y,b,d){
  f.box(x,y+.499,d,b,.023,.029,iron)
  for(const sx of S)for(const sy of S){
    const a=x+sx*b*.267,h=y+.497+sy*.192
    annaWire(f,[[x+sx*.015,y+.499,d],[a+sx*b*.112,h+sy*.063,d],
      [a,h+sy*.116,d],[a-sx*b*.102,h,d],[a,h-sy*.043,d],[a+sx*b*.039,h,d]],.014,iron,9)
  }
}
function canopy(f,x,y,b,n,h,d,raised=false){
  gallery(f,x,y,b,navy,n,h,d)
  for(let j=0;j<n;j++){
    const u=x+(j-(n-1)/2)*b/n
    if(raised){
      f.box(u,y+.374,d+.082,b/n-.146,.514,.064,ink)
      f.box(u,y+.374,d+.12,b/n-.221,.424,.051,blue)
      f.box(u,y+.374,d+.154,b/n-.284,.351,.029,navy)
    }else f.box(u,y+.359,d+.089,b/n-.073,.597,.063,navy)
  }
  for(let j=0;j<=n;j++)f.box(x+(j-n/2)*b/n,y+.366,d+.132,.046,.685,.064,ink)
  f.box(x,y+h+.083,d/2,b+.338,.091,d+.391,ink)
  const tiles=Math.round(b/.123)
  for(let i=0;i<tiles;i++)f.box(x+(i-(tiles-1)*.5)*(b+.317)/tiles,y+h+.139,d+.11,.054,.056,.204,0x394150)
}
function hotelUpper(f){
  const x=3.176,v=f.grade(x),first=v+4.81,second=v+8.181,third=v+11.676
  canopy(f,x,first,3.391,4,2.707,1.016)
  // Small ventilation leaf held out from the edge of the lower case.
  const p=f.at(x-1.817,.753)
  f.w.box(p[0],first+1.476,p[1],.598,1.141,.045,navy,f.yaw-.842)
  f.box(x,second-.117,.542,4.65,.222,1.134,stone)
  for(const s of S){
    const u=x+1.782*s
    for(let i=-2;i<=2;i++)f.box(u+i*.24,second+.512,1.072,.02,.994,.028,iron)
    for(const y of [.054,1.004])f.box(u,second+y,1.072,1.116,.043,.039,iron)
    scroll(f,u,second,.969,1.103)
    f.box(x+s*2.295,second+.997,.535,.034,.043,1.065,iron)
    for(const k of [.147,.412,.716,.984])f.box(x+s*2.295,second+.493,k,.022,.982,.023,iron)
    f.box(u,second-.338,.459,.246,.287,.932,stone)
    f.box(u,second-.566,.241,.237,.232,.537,pale,0,.5)
  }
  canopy(f,x,second,2.442,3,2.721,.936,true)
  for(const s of S)sash(f,x+s*.922,third+.044,1.372,2.076,0x616669)
  metal(f,x,third,3.633,iron,.781)
  crown(f,0,split,14.267,.458)
  f.box(x,14.507,-.037,split-.027,.507,.232,pale)
  f.box(x,14.789,-.039,split-.019,.099,.316,stone)
  // Set-back terrace, survey height at the higher western half.
  f.box(x,15.631,-5.431,5.852,2.864,6.383,'light')
  f.box(x,17.101,-5.431,6.011,.111,6.53,stone)
  for(let i=0;i<4;i++){
    const u=x+(i-1.5)*1.239
    f.box(u,15.644,-2.208,1.208,2.199,.076,0x40464a)
    f.box(u,15.687,-2.158,1.127,2.052,.032,0x758289)
    f.box(u,15.708,-2.138,1.124,.065,.041,iron)
  }
  for(const x of [.413,6.078])annaPipe(f,x,f.grade(x),14.02-f.grade(x),0x988669)
  f.column(.983,9.952,.514,.032,.043,3.692,iron)
  f.box(.983,9.756,.271,.059,.097,.523,iron)
  f.box(.983,10.813,.533,.153,1.529,.151,0x8a3430)
}
function neighbour(f){
  const x=9.471,v=f.grade(x),first=v+4.352,second=v+8.022
  annaDoor(f,parisotCuts[1],0x32403c,.511)
  for(const s of S){
    const u=x+1.89*s
    annaGrate(f,u,v+.875,.948,1.891)
    sash(f,u,first+.043,.982,2.504,0x494c49)
    arc(f,u,first+2.452,.142,1.109,.227,.101,.192,pale)
    for(let j=-3;j<=3;j++)f.box(u+.144*j,first+1.324,.232,.019,2.331,.027,iron)
    f.box(u,first+1.14,.231,1.039,.034,.036,iron)
  }
  metal(f,x,first,5.037,iron,.918)
  canopy(f,x,first+.046,1.92,3,2.469,.814)
  f.box(x,first+2.617,.527,2.263,.092,1.067,ink,0,.107)
  canopy(f,x,second,3.772,5,2.881,.992)
  const band=second+3.196
  f.box(x,band,.142,6.229,.318,.299,stone)
  f.box(x,band+.217,.171,6.303,.118,.352,pale)
  for(const j of [-1,0,1]){
    const u=x+j*1.577
    f.box(u,band+1.419,.047,1.285,2.021,.116,0x9b846a)
    f.box(u,band+1.412,.102,1.081,1.865,.061,0x5b5346)
    for(const s of S){
      f.box(u+s*.655,band+1.396,.212,.192,2.123,.416,pale)
      f.box(u,band+1.398+s*.981,.231,1.327,.157,.441,stone)
    }
  }
  crown(f,split,f.L,13.631,.371)
  f.box(x,13.798,-.056,6.263,.351,.218,stone)
  annaPipe(f,f.L-.247,f.grade(f.L),13.168-f.grade(f.L),0x88725e)
}

function shell(w,f,outline,cut,roof){
  // The full recess goes into the footprint before extrusion. A separate
  // lintel fills the gap above, avoiding a second wall across the entrance.
  const {centre:x,width:b,depth:d,height:h}=cut,y=f.grade(x)+h
  const base=-4.519,[X,Z]=outline[0]
  outline.splice(1,0,f.at(x-b/2),f.at(x-b/2,-d),f.at(x+b/2,-d),f.at(x+b/2))
  const shape=new T.Shape(outline.map(([a,c])=>new T.Vector2(a-X,Z-c)))
  w.mesh(new T.ExtrudeGeometry(shape,{depth:roof-base,bevelEnabled:false}).rotateX(-Math.PI/2),stone,X,base,Z)
  f.box(x,(roof+y)/2,-d/2,b,roof-y,d,stone)
}
export function parisot(w,front){
  const [a,b,c,d,e]=parisotRing,m=front(b,c),f={...m,w,bar:m.box}
  for(let i=0;i<parisotRing.length;i++){
    w.fence(...parisotRing[i],...parisotRing[(i+1)%parisotRing.length],.243)
    w.colliders.at(-1).parisot=true
  }
  const join=f.at(split),rear=[join[0]-.233,154]
  shell(w,f,[b,join,rear,a],parisotCuts[0],14.267)
  shell(w,f,[join,c,d,e,rear],parisotCuts[1],13.631)
  hotelDoor(f);hotelUpper(f);neighbour(f)
  annaWire(f,[[.055,3.332,.119],[1.986,3.021,.136],[2.311,3.079,.141],[4.829,3.091,.145],
     [6.257,3.379,.163],[9.732,3.135,.149],[12.552,3.35,.154]],.013,iron,21)
  const q=front(a,b),side={...q,w,bar:q.box}
  crown(side,0,side.L,14.267,.254)
  for(const x of [1.641,5.436,9.265,12.559]){
    if(x<10)annaGrate(side,x,side.grade(x)+1.318,.746,1.318)
    for(const y of [4.321,7.694,11.047])sash(side,x,y,.942,1.538,0x425066,x>11?'l':'')
  }
  for(const x of [.522,7.648])annaPipe(side,x,side.grade(x),13.645-side.grade(x),0x807963)
}
