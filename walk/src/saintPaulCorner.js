import * as T from 'three'
import {annaFrame,annaDoor,annaPipe,annaWire} from './annaStreet.js'
import {sash,gallery,ledge} from './ursulaCentral.js'
import {shopText,trim,consoleBracket} from './melitaShops.js'
import {arc,crown} from './merchantsStone.js'

// W7. The gallery on the first floor stops at the two outer openings.
// Higher up two deeper, paired cases are linked by a stone balustrade.
export const saintPaulCuts=[[3.721,2.55,.756,3.435],[8.312,2.386,.712,3.235],
  [11.697,1.421,.869,3.037],[13.771,1.651,1.128,3.55],[16.996,1.829,.903,3.426]]
export const saintPaulSideCuts=[[45.752,1.592,.808,3.272],[48.592,2.47,.244,3.215]]
const stone='stone',pale='light',dark='dark',S=[-1,1]
const grey=0x777265,white=0xe7ded0,umber=0x664644,ivory=0xd9c390,coal=0x39352d
const pi=Math.PI

// Rounded projecting rail. Individual uprights follow the same bowed
// centre line as the coping, with a return into each stone jamb.
export function bowRail(f,x,y,b,c=white){
  const shape=new T.Shape(),path=[]
  for(let j=0;j<=16;j++){
    const t=j/16,z=.28+.417*Math.sin(t*pi),u=(t-.5)*b
    path.push(new T.Vector3(u,0,z))
    if(j===0){shape.moveTo(u,0);shape.lineTo(u,z)}
    else shape.lineTo(u,z)
    f.bar(x+u,y+.502,z,.021,.923,.021,c)
    if(j%4===0)f.ball(x+u,y+.916,z,.037,.042,.038,c,6)
    if(j%2===1)for(const k of S)
      f.solid(x+u,y+.509+k*.187,z,new T.TorusGeometry(.075,.012,4,10).scale(1,1.633,1)
        .rotateY(.512*(t-.5)*2),c)
  }
  shape.lineTo(b/2,0);shape.closePath()
  f.solid(x,y+.052,0,new T.ExtrudeGeometry(shape,{depth:.126,bevelEnabled:true,
    bevelThickness:.022,bevelSize:.036,bevelSegments:2}).rotateX(Math.PI/2),pale)
  const curve=new T.CatmullRomCurve3(path)
  for(const [h,r]of [[.113,.018],[.817,.016],[.927,.029]]){
    f.solid(x,y+h,0,new T.TubeGeometry(curve,18,r,6,false),c)
    for(const s of S)f.bar(x+s*b*.5,y+h,.142,.033,.034,.292,c)
  }
  for(const s of S)consoleBracket(f,x+s*b*.296,y-.091,.487,.193,.487,true)
}

function archedBoard(f,cut,colour,roller){
  const [x,b,d,h]=cut,y=f.grade(x),r=roller?.245:.593,H=h-r
  annaDoor(f,{centre:x,width:b,depth:d,height:h},colour,r)
  if(roller){
    for(let i=0;i<35;i++)f.bar(x,y+.138+i*.078,-d+.188,b-.082,.068,.049,0x897e6e)
    f.box(x,y+2.878,.132,b+.141,.391,.295,0x755234)
    for(let i=0;i<9;i++)f.bar(x+(i-4)*.244,y+2.869,.284,.182,.235,.021,0x7f613e)
  }else{
    for(let i=0;i<12;i++)f.bar(x+b*((i+.5)/12-.5),y+H/2,-d+.187,b/12-.012,H-.048,.033,colour)
    for(const s of S)for(const h of [.527,1.963])f.bar(x+s*b*.27,y+h,-d+.239,b*.392,.066,.033,coal)
  }
}
function balusters(f,a,b,y,z){
  const x=(a+b)/2,L=b-a,n=Math.round(L/.254)
  for(let j=0;j<n;j++){
    const u=a+(j+.5)*L/n
    f.column(u,y+.331,z,.048,.084,.383,pale,7)
    f.column(u,y+.643,z,.099,.043,.248,pale,7)
    f.ball(u,y+.302,z,.094,.117,.094,stone,7)
    f.box(u,y+.124,z,.157,.125,.151,stone)
  }
  for(const [v,h,d]of [[.07,.114,.234],[.79,.101,.211],[.881,.097,.277]])
    f.box(x,y+v,z,L,h,d,pale)
}
function upper(f){
  const l=8.211,r=13.685
  for(const [y,h]of [[2.031,2.78],[6.463,2.825]]){
    ledge(f,10.943,y-.103,9.382,1.087)
    for(const x of [l,r]){
      gallery(f,x,y,3.402,white,5,h,1.029)
      for(const k of [-1,0,1])consoleBracket(f,x+k*1.291,y-.22,1.014,.291,.797,true)
      for(const s of S){
        f.bar(x+s*1.633,y+h*.5,1.076,.141,h,.144,ivory)
        for(const z of [.216,.754,h-.19])f.box(x+s*1.633,y+z,1.088,.218,.129,.201,pale)
      }
      for(let k=-5;k<=5;k++)f.box(x+k*.311,y+h+.082,1.096,.138,.114,.201,pale)
      f.box(x,y+h+.16,.597,3.678,.148,1.282,stone)
    }
    sash(f,10.942,y+.021,1.283,2.37,grey)
    balusters(f,l+1.66,r-1.66,y,.875)
    for(const v of [.257,.451])f.box(10.943,y+h+v,.239,9.542,.115,v+.155,pale)
  }
  for(const x of [3.715,16.957])for(const y of [1.878,5.671,9.294]){
    sash(f,x,y+.022,1.341,2.278,grey)
    bowRail(f,x,y,1.917)
    for(const s of S)f.box(x+s*.784,y+1.14,.127,.106,2.423,.25,stone)
  }
  for(const x of [8.211,13.685]){
    sash(f,x,10.209,1.146,1.411,grey,'l')
    bowRail(f,x,10.078,1.777)
  }
}
function lowerCases(f,side){
  for(const [x,y,c]of [[3.721,-2.041,ivory],[8.312,-1.88,ivory],[13.728,-1.394,grey],[16.973,-1.247,white]]){
    if(x>12){
      sash(f,x,y+.149,1.275,2.158,c)
      bowRail(f,x,y+.074,1.844)
      continue
    }
    gallery(f,x,y,2.848,c,4,2.714,.866)
    trim(f,x,y+.404,.901,2.483,.581,.047,0xae9668)
    for(const k of [-1,0,1])consoleBracket(f,x+1.124*k,y-.232,.904,.298,.742,true)
    f.box(x,y+2.886,.464,3.178,.165,1.185,pale)
  }
  for(const u of [45.672,48.655]){
    for(const h of [-1.923,2.041,6.493,9.985])sash(side,u,h,1.14,h>9?1.664:2.083,grey,'l')
    if(u<47)for(const h of [-2.102,1.846,6.297])bowRail(side,u,h,1.925)
  }
}
// The 2025 approach from Sunday in Scotland shows the former Calleja
// case closed, with a blank orange fascia. Its balcony is black iron.
// The narrow entrance uphill has a square head and a much paler bow.
function cornerShops(f){
  const [[u,b,d,h],[x,width,depth,height]]=saintPaulSideCuts
  const gate=annaDoor(f,{centre:u,width:b,depth:d,height:h},0x282723)
  f.box(u,gate+h-.28,-.046,b,.529,.075,0x37322a)
  for(let j=-4;j<=4;j++)for(const s of S){
    const v=u+j*.167
    f.bar(v,gate+h-.28,.015,.032,.505,.033,0x958165,s*.338)
    if(j<4)f.ball(v+.083,gate+h-.28,.036,.028,.028,.023,0xbca780)
  }
  const y=f.grade(x),orange=0xb76631,honey=0xd48b4b
  f.box(x,y+.026,-depth/2,width,.147,depth+.09,stone)
  for(let i=0;i<4;i++){
    const p=x+(i-1.5)*width/4
    f.box(p,y+1.559,-.199,width/4-.009,3.045,.076,i%2?0xb4a698:0xc7bcae)
    f.bar(p-width/8,y+1.549,-.147,.04,3.015,.071,honey)
  }
  for(const s of S){
    const p=x+s*(width/2+.069)
    f.box(p,y+1.553,.108,.189,3.133,.277,orange)
    for(const offset of [-.067,.047])f.bar(p+offset,y+1.578,.248,.024,2.962,.031,honey)
    f.box(p,y+.259,.141,.229,.461,.315,0x885132)
    for(const q of [0,.813])consoleBracket(f,p-s*q,y+height+.04,.245,.112,.211,true)
  }
  for(const [rise,wid,t,dep,m]of [[-.128,2.835,.201,.217,orange],[.015,2.858,.078,.303,honey],
    [.124,2.866,.145,.322,orange],[.215,2.953,.072,.409,honey],[.492,2.91,.497,.313,0xc57636],
    [.763,2.969,.061,.387,honey]])f.box(x,y+height+rise,.112,wid,t,dep,m)
  const z=-2.301
  f.box(x,z,.245,1.68,.141,.606,pale)
  for(const s of S)f.bar(x+s*.769,z+.514,.277,.023,.943,.479,coal)
  for(let i=-6;i<=6;i++){
    const k=i/6
    f.bar(x+.77*k,z+.507,.531,.026,.911,.026,coal)
    if(i%2===0)f.solid(x+.77*k,z+.621,.531,new T.TorusGeometry(.083,.011,4,9),coal)
  }
  for(const a of [.119,.831,.973])f.bar(x,z+a,.524,1.616,.038,.048,coal)
}
export function saintPaulCorner(w,face,turn){
  const f=annaFrame(w,face),side=annaFrame(w,turn)
  const [a,b,...other]=saintPaulCuts
  archedBoard(f,a,umber,false)
  archedBoard(f,b,grey,true)
  for(const [i,[x,width,depth,height]]of other.entries()){
    const y=annaDoor(f,{centre:x,width,depth,height},[grey,0x473627,0x343836][i],i?.638:0)
    if(i===1){
      arc(f,x,y+height-.638,.176,width+.433,.799,.13,.294,pale)
      f.box(x-1.145,y+1.827,.179,.216,.164,.049,white)
      shopText(f,x-1.145,y+1.827,.211,.172,.128,'74','#36373b')
    }
  }
  cornerShops(side)
  lowerCases(f,side)
  upper(f)
  for(const [wall,start,L]of [[f,0,f.L],[side,44,turn.L]]){
    crown(wall,start,L,12.2,.362)
    for(const [h,t]of [[1.026,.137],[1.257,.078],[5.264,.132],[9.597,.119],[11.693,.109]])
      wall.box((start+L)/2,h,.105,L-start,t,.24,stone)
    annaWire(wall,[[start,-1.697,.162],[(start+L)*.5,-2.123,.193],[L,-1.298,.174]],.015,coal)
  }
  annaPipe(f,1.598,f.grade(1.598)+.115,17.948,0x95816d)
  annaPipe(f,18.757,f.grade(18.757)+.133,16.943,0x8c8170)
  f.finish();side.finish()
}
