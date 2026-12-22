import * as T from 'three'
import {surface,glass} from './storefront.js'
import {annaFrame,annaWire,annaPipe} from './annaStreet.js'
import {gallery,sash,ledge,metal} from './ursulaCentral.js'
import {arc,crown} from './merchantsStone.js'
import {consoleStone} from './christopher.js'

// Looking from the street, Melita runs in decreasing z. The two returns
// on Zachary run in opposite directions, so the watch case at 4.93 faces
// the beauty shop at 15.48. All cut distances are from the unsliced edge.
const old=547689938,muy=547689939,ice=547689940,north=547689937,south=547689947
const caps=new Map([[muy,12.68],[ice,13.15],[north,17.8],[south,14.85]])
const doors={
  agius:[[1.534,2.638,2.514,2.398],[4.633,2.792,1.83,2.238]],
  bags:[[1.627,2.283,1.298,2.63],[4.26,1.236,.839,2.765],[6.741,2.825,2.14,2.799],[11.49,5.232,3.572,2.78]],
  cone:[[1.871,2.831,3.261,2.798]],
  shoes:[[1.944,2.687,1.724,2.85],[5.175,1.817,1.389,2.98]],
  beauty:[[2.25,2.434,1.53,2.894],[6.383,3.256,2.046,2.721],[10.989,1.527,1.158,3.144],[15.48,3.31,1.17,2.875]],
  watches:[[2.5,3.512,2.386,2.859],[7.05,1.618,1.273,3.245],[12.242,2.98,3.192,3.128]],
  case:[[4.93,2.194,1.882,2.922],[7.797,1.38,.815,2.685],[10.324,1.538,1.214,2.827]]
}
function key(id,e){
  if(id===old&&e===4)return 'agius'
  if(id===muy&&e===4)return 'bags'
  if(id===ice&&e===2)return 'cone'
  if(id===north)return e===2?'shoes':e===1?'beauty':undefined
  if(id===south)return e===2?'watches':e===3?'case':undefined
}
export function melitaWestCuts(id,e,L){return doors[key(id,e)]?.map(row=>row.slice())}
export function melitaWestTop(id){return caps.get(id)}
const S=[-1,1],pi=Math.PI,iron=0x242627,brass=0xb39354,cream=0xf1e7d4,ash=0x858576,
  sage=0x799586,pine=0x1c4335,walnut=0x4d3529,red=0x672432,navy=0x18243b,slate=0x283635
const lettering=[
  ['A. AGIUS','#fff4e2','bold 77px Georgia'],['WATCH DEALERS','#fff4e2','66px Georgia'],
  ['Champ','#ffe7e8','italic bold 84px Georgia'],['PASTIZZERIA','#f4baba','bold 71px Arial'],
  ['MUY','#211f1d','bold 88px Georgia'],['C O L L E C T I O N','#231d19','bold 69px Arial'],
  ['Clamus','#f4dfc7','italic 76px Georgia'],['D’Or Beauty Bar','#fff5de','69px Georgia'],
  ['Swiss Watch','#eddcc1','italic 77px Georgia'],['C L U B','#e7c684','72px Georgia'],
  ['SPORT POINT','#f7f0e4','italic bold 76px Arial']
]
function print(f,i,x,y,d,b,h){
  if(!f.w.mats.melitaType){
    const a=document.createElement('canvas');a.width=1024;a.height=lettering.length*100
    const ctx=a.getContext('2d')
    ctx.textAlign='center';ctx.textBaseline='middle'
    for(const [j,[t,c,font]] of lettering.entries()){
      ctx.save();ctx.fillStyle=c;ctx.font=font;ctx.translate(512,50+100*j)
      ctx.scale(939/Math.max(1,ctx.measureText(t).width),1);ctx.fillText(t,0,0);ctx.restore()
    }
    const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
    f.w.mats.melitaType=new T.MeshStandardMaterial({name:'Melita fascias',map,alphaTest:.34,roughness:.79,
      emissiveMap:map,emissive:0xffffff,emissiveIntensity:.25})
  }
  const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
  for(let k=0;k<4;k++)uv.setY(k,1-(i+.973-.946*uv.getY(k))/lettering.length)
  f.solid(x,y,d,g,f.w.mats.melitaType)
}
function rim(f,x,y,z,b,h,t,c){
  for(const s of S){
    f.bar(x+b/2*s,y,z,t,h+t,.044,c)
    f.bar(x,y+h/2*s,z,b,t,.044,c)
  }
}
function room(f,cut,c,back=c){
  const [x,b,d,h]=cut,y=f.grade(x)
  f.box(x,y+.036,-d/2+.041,b+.04,.138,d+.145,'light')
  f.box(x,y+h/2,-d+.033,b,h,.054,back)
  f.box(x,y+h-.036,-d/2,b,.068,d,c)
  for(const s of S)f.box(x+s*(b/2-.027),y+h/2,-d/2,.058,h,d,c)
  return y
}
function fascia(f,cut,c,t=.41,k=.144){
  const [x,b,,h]=cut,y=f.grade(x)
  for(const s of S)f.box(x+s*(b/2+.075),y+h/2,.056,.159,h+.07,.167,c)
  f.box(x,y+h+t/2-.02,k*.481,b+.349,t,k,c)
  return y+h+t/2-.02
}
function roller(f,x,y,z,b,h,c,base=c){
  f.box(x,y+h/2,z,b,h,.062,c)
  if(base!==c)f.box(x,y+h*.296,z+.036,b,h*.592,.016,base)
  for(let v=.068;v<h;v+=.086)f.bar(x,y+v,z+.049,b,.013,.018,v<h*.592?base:c)
  f.bar(x,y+.042,z+.043,b,.079,.057,iron)
}
function entrance(f,cut,col,blind=false){
  const [x,b,d,h]=cut,y=room(f,cut,'light',col),z=-d+.112
  for(const s of S)f.box(x+s*(b/2+.095),y+h/2,.059,.19,h+.079,.173,'stone')
  ledge(f,x,y+h+.19,b+.557)
  if(blind){roller(f,x,y+.074,z,b-.074,h-.126,0x999181);return}
  surface(f,'fan',x,y+h-.58,z,b-.164,.47,null,.173)
  f.box(x,y+h-.583,z+.016,b-.053,.09,.117,col)
  for(const s of S){
    const u=x+b*.225*s
    for(const [v,H] of [[.348,.336],[(h-.117)*.5,h-1.26]])rim(f,u,y+v,z,b*.365,H,.036,col)
    f.bar(u,y+(h-.733)/2,z-.016,b*.396,h-.776,.096,col)
    f.ball(x+s*.103,y+.992,z+.097,.038,.043,.043,brass)
  }
}
function openCase(f,cut,col,stock,number=3){
  const [x,b,d,h]=cut,y=room(f,cut,0xc5b79d,walnut)
  fascia(f,cut,col)
  surface(f,stock,x,y+.196,-d+.066,b-.117,h-.33)
  for(const s of S)f.bar(x+s*b*.264,y+h/2,-.063,.048,h,.085,col)
  for(let i=0;i<number;i++){
    const v=y+.424+i*.437
    f.bar(x,v,-d*.677,b-.18,.056,d*.218,0xd4c7b0)
  }
  glass(f.w,f,x,y+.107,-.027,b-.057,h-.167)
  f.bar(x,y+.144,-.015,b,.113,.134,col)
  f.bar(x,y+h-.416,-.022,b,.042,.074,col)
  f.bar(x+.678,y+1.12,.039,.029,.592,.042,brass)
}
function shoes(f,cut){
  const [x,b,d]=cut,y=f.grade(x)
  for(let j=0;j<3;j++)for(let i=-1;i<2;i++){
    const u=x+b*.269*i,v=y+.51+.437*j,c=[0xba9e7b,0x444144,0xd7cebb,0x793722][(i+j+2)%4]
    f.ball(u,v,-d*.655,.159,.065,.071,c)
    f.ball(u+.062,v+.044,-d*.655,.083,.066,.069,c)
    f.bar(u,v-.045,-d*.655,.31,.026,.147,cream)
  }
}
function balcony(f,x,y,r){
  for(const [v,a,h,c] of [[-.173,.95,.211,'stone'],[-.042,1.023,.088,'light']])
    f.solid(x,y+v,.047,new T.CylinderGeometry(a*r,a*r*.967,h,20,1,false,-pi/2,pi),c)
  consoleStone(f,x,y-.251,.683)
  for(const [v,a,t] of [[.052,.953,.016],[.323,1.092,.019],[.953,1,.031]])
    f.solid(x,y+v,.051,new T.TorusGeometry(a*r,t,5,22,pi).rotateX(pi/2),iron)
  for(let i=0;i<17;i++){
    const a=pi*i/16
    annaWire(f,[[.052,.953],[.306,1.093],[.519,1.069],[.8,1.017],[.96,1]].map(
      ([v,q])=>[x+r*q*Math.cos(a),y+v,.052+r*q*Math.sin(a)]),.015,iron,6)
  }
}
function grille(f,x,y,oval){
  const r=oval?.342:.459,h=oval?.431:.722
  if(oval){
    f.solid(x,y,.048,new T.CircleGeometry(1,24).scale(r,h,1),iron)
    f.solid(x,y,.077,new T.TorusGeometry(1,.124,5,26).scale(r,h,.509),'light')
  }else{
    f.box(x,y-.128,.055,2*r,2*h-.255,.081,0x302720)
    f.solid(x,y+h-.255,.096,new T.CircleGeometry(1,18,0,pi).scale(r,.255,1),0x302720)
    arc(f,x,y+h-.255,.119,2*r,.255,.116,.143,'light')
    for(const s of S)f.box(x+s*(r+.054),y-.127,.067,.107,2*h-.251,.141,'light')
    ledge(f,x,y-h,1.279)
  }
  for(const s of S)for(const v of [-1,1]){
    const p=(u,z)=>[x+u*r*s,y+z*h*v,.143]
    annaWire(f,[p(.013,0),p(.225,.294),p(.657,.408),p(.62,.716),p(.281,.68),p(.414,.509)],.016,0x414137,12)
  }
  f.bar(x,y,.144,.033,2*h,.045,iron)
}
// The shop lease photographs show the empty original red display cases.
// A recessed shutter closes the shop beyond them.
export function melitaAgius(w,face,top){
  const f=annaFrame(w,face),[ag,champ]=doors.agius
  const [x,b,d,h]=ag,y=room(f,ag,0xb0a18b,0x493738),v=fascia(f,ag,0x241e1d,.406,.224)
  print(f,0,x,v+.077,.229,.788,.153);print(f,1,x,v-.069,.229,1.32,.169)
  f.box(x,v+.231,.104,b+.354,.073,.243,ash)
  roller(f,x,y+.103,-d*.718,b-.145,h-.174,0x5a5350)
  for(const s of S){
    const a=x+s*.903
    f.box(a,y+.211,-.292,.824,.235,.672,0x302224)
    for(const u of [a-.386,a+.386])f.bar(u,y+h/2,-.046,.067,h,.092,red)
    for(const q of [.343,.915,1.391,1.825,2.253])f.bar(a,y+q,-.31,.811,.047,.548,q===.343?red:cream)
    f.bar(a,y+1.216,-.624,.809,2.071,.045,0x6c5a51)
    glass(w,f,a,y+.294,.018,.821,2.091)
  }
  glass(w,f,x,y+.131,-.441,.94,2.24)
  const [u,B,,H]=champ,g=room(f,champ,0xb8ac9b,0x534439),m=fascia(f,champ,navy,.509,.261)
  print(f,2,u,m+.035,.265,1.117,.364);print(f,3,u,m-.121,.265,.654,.093)
  rim(f,u,m,.265,B+.248,.439,.019,0x343b4e)
  f.box(u+B*.408,g+H/2,-.088,.479,H,.14,navy)
  rim(f,u+B*.408,g+1.187,-.009,.371,1.784,.043,0x252d46)
  const a=u-.553
  f.box(a,g+.468,-.601,1.533,.764,.732,0x93918b)
  surface(f,'pastizzi',a,g+.809,-.879,1.475,.754)
  for(let k=0;k<3;k++){
    const y=g+.8+.234*k
    f.bar(a,y,-.557,1.511,.034,.541,0xc6baab)
    for(let j=-3;j<=3;j++)f.ball(a+.185*j,y+.076,-.437,.086,.049,.123,(j+k)%2?0xbe7633:0xd9903f,5)
  }
  for(const s of S)f.bar(a+s*.765,g+1.172,-.269,.034,.864,.038,ash)
  glass(w,f,a,g+.767,-.254,1.523,.859)
  f.box(a,g+1.625,-.565,1.583,.047,.657,0xcdc3a9)
  grille(f,1.74,4.013,true);grille(f,4.114,3.993,false)
  annaWire(f,[[.243,6.13,.118],[.487,3.813,.133],[1.452,3.44,.145],[2.88,3.216,.141],[4.82,3.193,.14],[6.43,2.95,.144]],.019,iron,16)
  f.bar(1.34,5.446,.137,.037,1.23,.053,iron)
  f.bar(1.34,5.423,.407,.034,.046,.661,iron)
  f.column(1.34,5.712,.693,.231,.156,.451,0xcebc9a,4)
  for(const v of [5.474,5.953])f.column(1.34,v,.693,.265,.242,.072,iron,4)
  for(const s of S)f.bar(1.34+.179*s,5.709,.691,.024,.498,.026,iron,-.152*s)
  for(const [x,y] of [[4.129,6.463],[1.636,10.827],[4.129,10.827]]){
    sash(f,x,y,1.31,2.574,pine);balcony(f,x,y-.061,.972)
  }
  sash(f,1.636,6.789,1.196,1.92,pine,'l')
  for(const x of [1.636,4.129])sash(f,x,14.19,.944,1.376,ash,'l')
  // The continuous crown is supplied by the existing chemist return.
  f.finish()
}

function bagsFront(f){
  const [plain,door,books,shop]=doors.bags
  entrance(f,plain,ash,true);entrance(f,door,0x456454)
  openCase(f,books,0x3d4d46,'books',4)
  print(f,6,books[0],f.grade(books[0])+books[3]+.181,.161,1.56,.315)
  for(const s of S)surface(f,'cards',books[0]+s*.883,f.grade(books[0])+.289,-.395,.689,1.726)
  const [x,b,d,h]=shop,y=room(f,shop,0xe8dfce,0xbaa98e),v=fascia(f,shop,'stone',.843,.366)
  print(f,4,x,v+.074,.37,1.627,.649);print(f,5,x,v-.233,.37,1.457,.149)
  f.box(x,v+.594,.251,b+.389,.329,.534,cream)
  for(let j=0;j<7;j++)f.bar(x,v+.773+j*.082,.296,b+.413,.079,.624,0x414144)
  for(let j=-5;j<=5;j++)f.column(x+j*.478,v+.423,.438,.042,.047,.019,0xfff5d8,8)
  for(const s of S){
    f.bar(x+s*1.141,y+h/2,-.059,.063,h,.112,walnut)
    f.bar(x+s*.082,y+1.268,.019,.026,.603,.061,0xbab5a6)
    f.bar(x+s*1.953,y+.302,-.648,1.198,.433,1.114,cream)
    for(let i=0;i<4;i++){
      const v=y+.544+.478*i
      f.bar(x+s*1.954,v,-.702,1.23,.055,.871,cream)
      for(const j of [-1,0,1]){
        const a=x+s*1.948+j*.392,c=[0x843b38,0xaa825c,0x3c3330,0xd5cbb2,0x7b5131][(j+3+i+(s===1?2:0))%5]
        f.box(a,v+.148,-.612,.263+.024*(i%2),.206,.108,c)
        f.solid(a,v+.24,-.607,new T.TorusGeometry(.066,.009,4,8,pi),c)
        f.bar(a,v+.169,-.55,.03,.022,.009,brass)
      }
    }
    surface(f,'fashion',x+s*1.776,y+.196,-d+.081,1.545,2.341)
    f.bar(x+s*1.401,y+1.46,-1.583,.128,2.618,.132,walnut)
    for(let i=0;i<4;i++)f.bar(x+s*.899,y+h-.09,-.571-i*.822,.13,.032,.128,cream)
  }
  glass(f.w,f,x,y+.069,-.013,b-.066,h-.103)
  annaPipe(f,8.542,f.grade(8.542)+.11,10.682,0x917a60)
  gallery(f,x,5.309,4.46,sage,7,2.681,.833)
  for(const t of [9.847,13.108])sash(f,t,9.184,1.169,2.18,0x687b72,'o')
  sash(f,1.774,5.172,1.37,2.393,0x5b695f,'o')
  metal(f,1.774,5.058,2.203,iron,.587)
  gallery(f,5.901,5.332,3.31,0x828775,5,2.64,.716)
  for(const x of [1.774,4.58,7.011])sash(f,x,9.053,1.25,2.207,0x62716b,x===4.58?'l':'')
}
function coneSign(f,x,y){
  const a=document.createElement('canvas');a.width=512;a.height=512
  const c=a.getContext('2d')
  c.fillStyle='#fff2cf';c.fillRect(0,0,512,512)
  c.translate(256,256);c.strokeStyle=c.fillStyle='#273334'
  c.lineWidth=8;c.beginPath();c.arc(0,0,235,0,2*pi);c.stroke()
  c.textAlign='center';c.textBaseline='middle';c.font='bold 43px Georgia'
  for(const s of [-1,1]){
    const text=s<0?'EVERGREEN':'GELATERIA'
    for(let j=0;j<text.length;j++){
      const q=s*(pi/2-(j-4)*.294)
      c.save();c.translate(Math.cos(q)*173,Math.sin(q)*173)
      c.rotate(q-s*pi/2);c.fillText(text[j],0,0);c.restore()
    }
  }
  c.lineJoin='round';c.lineCap='round'
  c.beginPath();c.moveTo(-61,-9);c.lineTo(0,98);c.lineTo(57,-9);c.closePath();c.stroke()
  for(const s of S)for(const a of [0,1,2]){
    c.beginPath();c.moveTo(s*(-40+29*a),-7);c.lineTo(s*(31-8*a),36-17*a);c.stroke()
  }
  c.beginPath();c.moveTo(-61,-9);c.bezierCurveTo(-95,-30,-73,-61,-52,-56)
  c.bezierCurveTo(-56,-102,24,-112,29,-67)
  c.bezierCurveTo(77,-65,77,-12,52,-9);c.stroke()
  c.beginPath();c.ellipse(62,-74,13,37,.48,0,2*pi);c.fill()
  const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
  const material=new T.MeshStandardMaterial({name:'Evergreen cone roundel',map,roughness:.72,
    emissiveMap:map,emissive:0xffffff,emissiveIntensity:.32})
  f.solid(x,y,.365,new T.CylinderGeometry(.461,.468,.162,44).rotateX(pi/2),brass)
  f.solid(x,y,.448,new T.CircleGeometry(.445,44),material)
}
function garland(f,x,y){
  // Two different trailing lengths at either end, with the middle kept
  // short enough that no stem is suspended across the cone mark.
  for(let i=-12;i<=12;i++){
    const u=x+i*.136,g=y+.071*Math.sin(i*1.586),m=.5+.5*Math.sin(i*3.827)
    f.ball(u,g,.263,.172,.109+.067*m,.145,0x2d4a2a,6)
    for(let j=0;j<3;j++){
      const a=u+.089*Math.cos(i+j*2.17),v=g+.061*Math.sin(i*.732+j*3.85)
      f.ball(a,v,.38,.085,.071,.084,[0xdcbfb7,0xede4df,0xe1d9df,0x96a277][(i+12+j)%4],5)
    }
    if(Math.abs(i)<4||i%3===1||i%2===0)continue
    const len=.224+.447*m
    annaWire(f,[[u,g,.264],[u+.032,g-.126,.359],[u-.07,g-len,.424]],.013,0x4d6832,6)
    for(let j=0;j<7;j++){
      const r=.064-.024*j/7
      f.ball(u+.039*Math.cos(j*2.17)-j*.011,g-(j+1)*len/7,.408,r,r*1.35,r,j%3?0xd1afa6:0x657442,5)
    }
  }
}
function gelato(f){
  const cut=doors.cone[0],[x,b,d,h]=cut,y=room(f,cut,0xeae0cb,0xafa186),v=y+h+.49
  const green=0x21583c
  f.box(x,v,.147,3.667,1.026,.321,green)
  for(const s of S){
    const u=x+s*(b/2+.204)
    f.box(u,y+h/2,.111,.399,h,.25,green)
    rim(f,u,y+h/2,.252,.273,h-.186,.022,brass)
    f.bar(x+s*1.126,v-.409,.315,1.395,.027,.033,brass)
    annaWire(f,[[x+s*.439,v-.409,.315],[x+s*.584,v-.219,.319],[x+s*.628,v+.06,.32],
      [x+s*.544,v+.381,.316]],.014,brass,10)
    for(let i=0;i<3;i++){
      f.bar(x+s*(b/2-.065-.041*i),y+h/2,-.233,.021,h,.442,iron)
      f.bar(x+s*(b/2-.065-.041*i),y+h/2,-.022,.029,h,.035,0x394048)
    }
  }
  f.bar(x,y+h-.076,.032,b,.145,.183,0x32383c)
  coneSign(f,x,v-.019);garland(f,x,v+.521)
  // The green pendants hang in a line over the counter. The tall cold
  // cabinet behind them is partially open to the right of the till.
  for(let i=0;i<4;i++){
    const z=-.555-.58*i
    f.column(x-.43,y+h-.227,z,.008,.009,.374,iron,5)
    f.column(x-.43,y+h-.498,z,.076,.141,.201,0xd3c465,12)
    f.column(x-.43,y+h-.611,z,.141,.114,.032,0xffebaa,12)
    for(const s of S)f.column(x+s*.91,y+h-.081,z,.049,.049,.016,cream,8)
  }
  for(let i=0;i<31;i++)f.bar(x-b/2+.097,y+h-.297,-.354-.084*i,.111,.381,.071,i%2?0xb1894d:0xb69356)
  const r=x+.692
  f.box(r,y+1.11,-d+.259,.905,1.987,.336,0x363330)
  surface(f,'amber',r,y+.337,-d+.433,.714,1.575)
  for(let j=0;j<4;j++){
    f.bar(r,y+.391+j*.35,-d+.494,.757,.047,.123,0xcecbba)
    for(let k=0;k<6;k++)f.column(r+(k-2.5)*.114,y+.529+j*.35,-d+.493,.035,.041,.226,
      [0x9c3b37,0x527885,0xa4974d,0x415e57][j],6)
  }
  glass(f.w,f,r,y+.314,-d+.583,.814,1.716)
  const a=x-.328
  f.box(a,y+.493,-1.081,1.794,.846,.907,0xbfb7a8)
  f.box(a,y+.924,-1.081,1.824,.081,.923,0x837d70)
  for(let i=0;i<6;i++)for(let j=0;j<2;j++){
    const u=a+(i-2.5)*.281,z=-.885-.362*j
    f.bar(u,y+.948,z,.259,.047,.327,0x575c56)
    f.ball(u,y+.977,z,.113,.049,.145,[0x98a44b,0xe9dcc6,0x815238,0xe1b2aa,0xb8915c,0xe5c56e][(i+3*j)%6],6)
  }
  f.bar(a,y+1.302,-.711,1.821,.035,.303,ash)
  for(const s of S)f.bar(a+s*.904,y+1.088,-.662,.03,.42,.03,ash)
  glass(f.w,f,a,y+.887,-.604,1.809,.425)
  for(let i=0;i<6;i++)f.column(a+.881,y+1.418+i*.038,-.758,.076,.011,.195,0xd6a960,9)
  sash(f,x,6.411,1.392,2.406,0x5d736a,'o')
  metal(f,x,6.349,2.49,iron,.587)
  sash(f,x,10.159,1.244,2.025,0x668079,'l')
}
function northEnd(f,side){
  if(!side){
    const [store,door]=doors.shoes
    openCase(f,store,0x48463a,'oak');shoes(f,store)
    entrance(f,door,0x5a4a37)
    gallery(f,1.856,5.948,2.798,0x9b7c5e,4)
    sash(f,5.096,5.936,1.289,2.378,0x595d4f,'o')
    for(const v of [9.834,13.745]){
      sash(f,1.927,v,1.274,2.483,0x536150,v>12?'l':'')
      metal(f,1.927,v-.037,2.083,iron,.646)
      if(v<12)gallery(f,5.053,v,2.592,0x796b53,4,2.442,.743)
      else sash(f,5.096,v,1.148,2.314,0x796b53,'o')
    }
    annaPipe(f,3.667,2.248,14.702)
    return
  }
  const [door,shop,porch,beauty]=doors.beauty
  entrance(f,door,ash,true);openCase(f,shop,walnut,'mannequins',1);entrance(f,porch,pine)
  const [x,b,d,h]=beauty,y=room(f,beauty,'light',ash)
  roller(f,x,y+.11,-d+.13,b-.123,h-.16,0xd8cbb5,0x485669)
  const v=fascia(f,beauty,0x282828,.483)
  print(f,7,x,v,.16,2.966,.348)
  for(const a of [18.421,9.108]){
    sash(f,a,3.158,.952,1.538,0x4b4d43,'l')
    for(let k=-2;k<=2;k++)f.bar(a+k*.153,3.91,.266,.02,1.637,.025,iron)
  }
  for(const x of [2.25,6.383,10.989,15.48,18.851]){
    const accent=x===6.383||x===15.48
    for(const [i,v]of [5.969,9.834,13.745].entries()){
      const c=x===15.48?0xa88b64:x===6.383?0x787652:0x575d50
      if((accent&&i===1)||(x===2.25&&i===0))gallery(f,x,v,accent?3.295:2.754,c,accent?5:4)
      else{
        sash(f,x,v+(i===0||accent?0:.288),1.307,i===0||accent?2.47:2.017,c,i===2?'l':'')
        if(i===0||accent&&i===2)metal(f,x,v-.05,2.18,iron,.622)
      }
    }
  }
  for(const x of [4.131,13.023])annaPipe(f,x,f.grade(x)+.135,14.815,0x968573)
}
// The shallow rectangular wristwatch boxes are visible in both directions,
// inside the projecting jewellery cases and again behind their backs.
function watchCase(f,x,y,z,b,h,count){
  f.box(x,y,z,b,h,.169,0x4a3727)
  f.box(x,y,z+.105,b-.071,h-.076,.065,0xe2c69c)
  f.bar(x,y,z+.182,b-.072,.019,.175,brass)
  for(const s of S)f.bar(x,y+s*h*.44,z+.158,b-.095,.022,.122,0xffe6ac)
  for(let j=0;j<count;j++)for(const s of S){
    const w=(b-.119)/count,u=x+w*(j+.5-count/2),v=y+s*h*.213
    const c=[pine,red,0x5d4b39,0x877046][(j+1+s)%4]
    f.bar(u,v,z+.164,w*.769,h*.322,.064,c)
    f.bar(u,v,z+.203,w*.635,h*.259,.018,cream)
    f.bar(u,v,z+.225,.043,h*.258,.022,0x795e3a)
    f.solid(u,v,z+.247,new T.CircleGeometry(.05,12),brass)
    f.solid(u,v,z+.253,new T.CircleGeometry(.039,12),j%2?slate:cream)
    for(const a of [.62,-.819])f.bar(u+.012*Math.sin(a),v+.012*Math.cos(a),z+.26,.005,.027,.006,iron,-a)
  }
  glass(f.w,f,x,y-h/2,z+.276,b,h)
}
function pendulum(f,x,y,z,h){
  f.column(x,y+h/2,z,.025,.027,h,0x624d3b)
  f.box(x,y+1.409,z+.055,.653,1.169,.112,0x514438)
  f.box(x,y+1.409,z+.113,.561,1.089,.021,0xcdab78)
  watchCase(f,x,y+1.439,z+.134,.572,.887,2)
  f.column(x,y+h-.014,z,.105,.104,.036,iron)
}
function swiss(f,cut,side){
  const [x,b,d,h]=cut,y=room(f,cut,0xf3dfc6,side?0x9e7e59:0x534d3e)
  const k=side?.275:.332
  for(const s of S){
    f.box(x+s*(b/2+.121),y+h/2-k/2,.079,.238,h-k+.1,.216,'light')
    f.bar(x+s*(b/2-.086),y+h/2-k/2,-.047,.072,h-k+.1,.124,slate)
  }
  arc(f,x,y+h-k,.129,b,k,.234,.214,'light')
  arc(f,x,y+h-k,-.077,b-.174,k-.081,.065,.119,slate)
  // Reveal and shallow vault follow the head of the original arched shop.
  arc(f,x,y+h-k,-d*.5,b-.144,k-.084,k+.139,d-.151,0xead3b3)
  glass(f.w,f,x,y+.102,-.052,b-.144,h-.269)
  f.bar(x,y+.126,-.078,b,.043,.116,slate)
  f.box(x,y+.094,-d/2,b-.143,.046,d-.051,0xae855d)
  if(side){
    pendulum(f,x,y,-1.555,h-.154)
    watchCase(f,x,y+1.527,-d+.09,1.917,.989,5)
    f.box(x,y+.507,-1.211,1.759,.813,.462,0xe6d4bb)
    f.bar(x,y+.918,-1.212,1.861,.07,.533,brass)
    return
  }
  f.box(x,y+h+.521,.116,2.167,.492,.147,slate)
  print(f,8,x,y+h+.575,.197,1.83,.319);print(f,9,x,y+h+.383,.197,.619,.11)
  rim(f,x,y+h+.521,.191,2.079,.423,.012,brass)
  watchCase(f,x,y+1.555,-d+.082,2.416,1.14,6)
  f.bar(x+.061,y+1.462,-.052,.062,2.694,.084,slate)
  f.bar(x-.105,y+1.116,.018,.037,.571,.052,brass)
  pendulum(f,x+.753,y,-.761,h-.162)
  f.box(x-.309,y+.586,-2.146,1.916,.953,.577,0xddcbaf)
  f.box(x-.309,y+1.079,-2.146,1.962,.062,.634,0x5d4431)
  for(const s of S)f.bar(x-.309+s*.861,y+.566,-1.848,.017,.904,.018,0x654931)
  const a=x-.319
  f.column(a,y+h-.266,-1.846,.018,.02,.53,brass)
  for(let j=0;j<6;j++){
    const q=j*pi/3,dx=.414*Math.cos(q),dz=.414*Math.sin(q)
    annaWire(f,[[a,y+h-.522,-1.846],[a+dx,y+h-.53,-1.846+dz],[a+dx,y+h-.37,-1.846+dz]],.018,brass,4)
    f.column(a+dx,y+h-.383,-1.846+dz,.026,.03,.133,0xffedba,6)
  }
}
function southEnd(f,side){
  if(!side){
    const [sport,door,club]=doors.watches
    openCase(f,sport,slate,'fashion');shoes(f,sport)
    print(f,10,sport[0],f.grade(sport[0])+sport[3]+.197,.156,2.643,.31)
    entrance(f,door,0x343e3b)
    for(const t of [5.317,8.994]){
      sash(f,t,3.749,.87,1.612,0x313f3f,'l')
      ledge(f,t,5.589,1.226,.264)
    }
    swiss(f,club,false)
    gallery(f,2.672,7.165,3.58,0x77644c,6,2.491,.744)
    for(const x of [7.036,10.673,13.569]){
      sash(f,x,7.134,1.277,2.46,0x5a685b,x===7.036?'o':'')
      if(x!==7.036)metal(f,x,7.061,2.078,iron,.604)
    }
    for(const x of [1.634,4.38,7.036,10.673,13.569]){
      sash(f,x,11.173,1.231,2.191,0x637264,x<6?'l':'')
      if(x===7.036)metal(f,x,11.12,2.322,iron,.486)
    }
    annaPipe(f,5.98,3.223,10.493,0x766754)
  }else{
    const [side,back,door]=doors.case
    swiss(f,side,true);entrance(f,back,ash,true);entrance(f,door,pine)
    sash(f,1.758,3.345,1.282,1.941,slate,'l')
    gallery(f,8.974,6.871,3.333,0x917759,5)
    for(const x of [1.758,4.93]){
      sash(f,x,6.984,1.296,2.359,0x536355)
      metal(f,x,6.901,2.034,iron,.532)
    }
    for(const x of [1.758,4.93,7.785,10.352])sash(f,x,11.173,1.218,2.164,0x545e53,x<4?'o':'l')
    annaPipe(f,6.534,2.699,10.751,0x756758)
  }
}
export function melitaWest(w,face,id,e,top){
  const name=key(id,e)
  if(!name||name==='agius')return false
  const f=annaFrame(w,face)
  if(id===muy)bagsFront(f)
  if(id===ice)gelato(f)
  if(id===north)northEnd(f,e===1)
  if(id===south)southEnd(f,e===3)
  crown(f,0,f.L,top??caps.get(id),.344)
  f.finish()
  return true
}
