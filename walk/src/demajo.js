import * as T from 'three'
import {glass,surface} from './storefront.js'
import {frame,balcony,light} from './theatreStreet.js'
import {entry,returns,gallery,sash,rainpipe,lines,lintel} from './christopher.js'

const pi=Math.PI,S=[-1,1],stone='stone',pale='light',iron=0x262726
const green=0x1d3b31,red=0x82293a,gold=0xd3ab69,pine=0x344f47,slate=0x46535a
const bays=[
  [8.704,1.417,.518,3.105],[11.653,2.106,1.052,3.474],[17.291,1.194,.377,2.76],
  [21.207,1.091,.63,2.786],[25.209,1.912,2.419,3.644],[29.274,1.234,.611,2.671],
  [33.957,1.988,.434,2.836],[36.864,1.183,.541,2.763],[39.788,2.208,1.681,2.764]
]
export const demajoCuts=bays.map(([centre,width,depth,height])=>({centre,width,depth,height}))
const ref=q=>['ak-portal',374,500,q],niche=q=>['ak-madonna',374,500,q]
function arc(f,x,y,d,r,t,m){
  const s=new T.Shape()
  s.absarc(0,0,r+t,0,pi,false);s.absarc(0,0,r,pi,0,true);s.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(s,{depth:.069,bevelEnabled:false,curveSegments:12}),m)
}
function flag(f,x,y){
  // The two flag brackets are fixed to the outer ends of the oriel.
  f.solid(x,y+.21,1.938,new T.CylinderGeometry(.017,.021,2.383,7).rotateX(1.238),iron)
  f.ball(x,y+.602,3.065,.059,.06,.059,gold)
  for(const s of S){
    const g=new T.PlaneGeometry(1.473,.773,22,11),p=g.attributes.position
    for(let j=0;j<p.count;j++){
      const u=p.getX(j)+.7365,v=p.getY(j)+.3865
      p.setXYZ(j,(u+.084)*.135*Math.sin(u*8.3+v*4.11)+s*.009,v-.3865-u*.438,u)
    }
    g.computeVertexNormals()
    f.solid(x,y+.16,3.035,g,0xc13234)
    const cloth=g.clone(),verts=cloth.attributes.position
    for(let j=0;j<verts.count;j++){
      const u=verts.getZ(j)*.5+.368,v=g.attributes.uv.getY(j)*.773
      verts.setXYZ(j,(u+.084)*.135*Math.sin(u*8.3+v*4.11)+s*.016,v-.3865-u*.438,u)
    }
    cloth.computeVertexNormals()
    f.solid(x,y+.16,3.035,cloth,0xf7efe4)
  }
  const leaf=new T.Shape()
  const outline=[[0,.264],[.049,.155],[.106,.179],[.078,.039],[.142,.105],[.157,.06],[.24,.092],[.201,.002],[.237,-.019],[.091,-.139],[.121,-.181],[.012,-.155],[.009,-.255]]
  const seq=[...outline,...outline.toReversed().map(([u,v])=>[-u,v])]
  for(const [j,[a,b]] of seq.entries())j?leaf.lineTo(a,b):leaf.moveTo(a,b)
  f.solid(x+.063,y-.143,3.767,new T.ExtrudeGeometry(leaf,{depth:.019,bevelEnabled:false}).rotateY(-pi/2),0xb32324)
}
function consulate(w,f){
  const bay=bays[4],[x,b,d,h]=bay,y=returns(f,bay),spring=y+h-.902
  // Four steps to the glazed inner door. A change of angle shows the
  // actual stone reveals between the open leaves and the glass.
  for(let j=0;j<4;j++)f.box(x,y+.076+j*.101,-d+.235+j*.303,b,.298,.313,pale)
  surface(f,ref([151,211,278,211,277,371,151,369]),x,y+.336,-d+.027,b-.104,2.219)
  glass(w,f,x,y+.387,-d+.044,b-.133,2.147)
  for(const s of S){
    const a=x+s*(b/2-.059)
    f.box(a,y+1.374,-.515,.088,2.611,.985,green)
    for(let j=0;j<5;j++)f.box(a-s*.049,y+.384+j*.476,-.516,.033,.079,.993,0x192c25)
    for(const [u,v,t] of [[.081,.146,.161],[.202,.096,.243],[.299,.09,.158],[.358,.022,.209]])
      f.box(x+s*(b/2+u),y+1.454,t*.5,v,2.809,t,pale)
    f.box(x+s*(b/2+.215),y+.21,.147,.441,.608,.366,stone)
    f.box(x+s*(b/2+.187),spring-.017,.161,.431,.135,.343,pale)
    f.box(x+s*1.972,y+2.118,.131,.842,.514,.227,0x705331)
    surface(f,s<0?ref([14,237,79,237,80,279,14,280]):['ak-house',374,500,[299,234,366,232,366,278,299,278]],
      x+s*1.972,y+1.879,.253,.809,.485)
  }
  f.box(x,spring+.479,-.391,b,.998,.448,stone)
  f.box(x,spring,.024,b,.147,.137,green)
  surface(f,ref([141,137,292,139,294,190,142,190]),x,spring+.024,.056,b,.897,null,.897)
  for(const [r,t,z] of [[.947,.117,.094],[1.063,.052,.136],[1.115,.13,.087],[1.243,.067,.151],[1.31,.071,.191]])
    arc(f,x,spring,z,r,t,pale)
  for(const u of [x-3.913,x+4.12]){
    sash(w,f,u,y+1.237,green,false,1.112,1.804)
    balcony(f,u,y+1.231,1.511,.391,iron,true)
    sash(w,f,u,y+5.229,pine,false,1.292,2.303)
  }
  gallery(w,f,x,y+4.968,5.213,2.421,green,6,1.063,['ak-gallery',500,373,[108,84,388,84,419,197,79,198]])
  flag(f,x+2.092,y+6.851)
}
function shrine(w,f){
  const x=31.507,y=f.grade(x)+1.541
  f.box(x,y+1.356,.075,1.746,3.134,.182,'dark')
  for(const s of S)f.box(x+s*.923,y+1.204,.074,.124,3.638,.276,stone)
  f.box(x,y-.018,.111,1.271,.477,.282,0x3b3025)
  surface(f,niche([142,446,228,443,232,482,139,485]),x,y-.174,.265,.861,.349)
  f.box(x,y+.434,.219,1.194,.47,.483,0x33251e)
  surface(f,niche([124,381,220,376,211,434,144,434]),x,y+.217,.466,1.031,.424)
  f.box(x,y+.68,.248,1.354,.087,.507,iron)
  const curve=(s,t)=>.171*Math.sin(pi*s)*Math.pow(sinHalf(t),.382)
  const sinHalf=t=>Math.max(0,Math.sin(t*pi))
  surface(f,niche([137,187,232,186,235,370,132,374]),x,y+.739,.207,.981,1.945,curve,.455)
  glass(w,f,x,y+.743,.404,.985,1.508)
  for(const s of S){
    f.box(x+s*.511,y+1.477,.346,.057,1.569,.419,iron)
    f.box(x+s*.251,y+2.487,.334,.727,.058,.407,iron,-s*.799)
  }
  f.column(x,y+3.452,.144,.092,.944,.438,red,8)
  for(let j=-3;j<=3;j++){
    const a=.428*j,r=.935
    f.solid(x+r*Math.sin(a),y+3.152,.142+r*Math.cos(a),new T.BoxGeometry(.43,.221,.042).rotateY(a),gold)
    f.ball(x+r*Math.sin(a),y+3.029,.152+r*Math.cos(a),.09,.156,.063,j%2?red:gold,8)
  }
  f.box(x,y+3.689,.22,.066,.267,.067,gold)
  f.box(x,y+3.732,.22,.169,.041,.067,gold)
}

function restaurant(w,f){
  const [x,b,d,h]=bays[8],y=returns(f,bays[8])
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=256
  const c=canvas.getContext('2d')
  c.fillStyle='#edd997';c.fillRect(0,0,1024,256)
  c.fillStyle='#802939';c.textAlign='center';c.font='italic 157px Georgia'
  c.fillText('Aaron’s',512,161,832);c.font='bold 46px Georgia';c.fillText('K I T C H E N',512,223)
  c.lineWidth=6;c.strokeStyle='#882638'
  for(const a of [99,925]){
    c.beginPath();c.ellipse(a,121,79,29,-.26,0,2*pi);c.stroke()
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const sign=new T.MeshStandardMaterial({map,roughness:.64,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.28})
  f.box(x,y+1.364,-d+.074,b,2.535,.186,0x29221d)
  for(let j=-1;j<=1;j++){
    const u=x+.172+j*.506
    f.box(u,y+.903,-1.037,.073,1.529,.067,0x614434)
    f.box(u,y+1.073,-1.034,.279,.103,.228,0xffe3ac)
    f.ball(u,y+1.157,-1.044,.087,.091,.061,gold)
  }
  for(const s of S){
    const a=x+s*1.226
    f.box(a,y+1.645,.136,.276,3.521,.246,red)
    for(let j=0;j<3;j++)frame(f,a,y+.546+j*.853,.283,.196,.799,.024,0xa24e53)
    light(w,f,a,y+2.865,.508)
  }
  f.box(x,y+3.089,.104,2.876,.841,.377,red)
  f.solid(x,y+3.081,.297,new T.PlaneGeometry(2.626,.633),sign)
  for(const s of S)f.box(x,y+3.104+s*.452,.218,2.931,.081,.412,red)
  for(const h of [.132,2.487,2.608,2.717])f.box(x,y+h,.078,b,.092,.179,iron)
  for(const u of [-1.068,-.335,.334,1.064])f.box(x+u,y+1.309,.019,.062,2.527,.137,iron)
  glass(w,f,x+.363,y+.185,.081,1.334,2.275)
  f.box(x+.374,y+1.412,.088,1.302,.224,.018,0x716e62)
  for(let i=0;i<4;i++)for(let j=0;j<11;j++){
    const u=x-1.005+i*.174,v=y+.266+j*.196
    f.box(u,v,.046,.153,.034,.064,iron)
    f.box(u+((i+j)%2?.059:-.059),v+.071,.044,.032,.178,.063,iron)
  }
  f.box(x-1.683,y+1.381,.11,.594,.949,.146,red)
  f.box(x-1.683,y+1.381,.192,.457,.746,.032,0xe4d7bd)
  for(let j=0;j<11;j++)f.box(x-1.683,y+1.096+j*.058,.209,.266+(j%3)*.043,.017,.01,0x66564b)
}
export function demajo(w,f,top){
  const L=f.L
  for(const [a,b,roof] of [[7.42,19.381,4.21],[19.381,30.603,4.872],[30.603,L,8.393]]){
    const u=(a+b)/2
    f.box(u,(top+roof)/2,-3.719,b-a,roof-top,7.438,stone)
    lintel(f,u,roof-.351,b-a)
    rainpipe(f,a+.144,roof-.19)
  }
  for(const [i,[x,b,d,h]] of bays.entries()){
    if(i===4||i===8)continue
    if(i===6){
      const y=returns(f,bays[i])
      f.box(x,y+1.413,-d+.032,b,2.781,.115,0x714f38)
      for(let j=0;j<26;j++)f.box(x,y+.135+j*.098,-d+.099,b,.024,.047,0x422d22)
      lintel(f,x,y+h+.073,b+.214)
    }else entry(f,[x,b,d,h],i===0?green:i===1?0x553d2b:iron,i===3||i===5)
  }
  arc(f,11.653,f.grade(11.653)+2.55,.087,1.054,.262,stone)
  for(const x of [8.635,11.658,14.437,17.375]){
    for(const h of [-4.126,-.204])sash(w,f,x,h,green,x>13)
    if(x<12)balcony(f,x,-4.152,1.862,.673,iron,true)
    if(x>14)for(let i=0;i<6;i++)f.box(x+(i-2.5)*.191,-6.543,.211,.029,1.576,.037,iron)
  }
  for(const x of [21.296,25.245,29.311])sash(w,f,x,1.876,green,x!==25.245,1.169,1.753)
  for(const x of [33.831,36.884,39.691]){
    for(const h of [.476,4.537])sash(w,f,x,h,green,x<35)
    if(x>38)gallery(w,f,x,.273,2.631,2.744,green,4)
    else balcony(f,x,.353,2.017,.571,iron,true)
  }
  consulate(w,f)
  shrine(w,f)
  restaurant(w,f)
  lines(f,12.18,30.807,6.983)
  lines(f,30.807,L-.51,5.193)
}
