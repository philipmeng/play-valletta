import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc,crown,pediment} from './merchantsStone.js'

// Positions on the full OSM edges. Merchants Street runs from west to east.
// On St Christopher Street the eastern frame points towards the harbour.
const east=261426805,hotel=261427498
export const rosselliSpan=23.4
export const rosselliEntry=[
  [53.94,1.891,2.45,3.42],[57.61,1.88,2.82,3.42],
  [61.84,2.135,3.85,3.926],
  [65.93,1.855,2.08,3.42],[69.91,1.913,2.975,3.42]
]
export const rosselliDoors=new Map([
  [east,[[8.49,1.744,1.078,3.36],[26.27,2.246,2.034,3.895],[43.918,1.935,.681,2.538]]],
  [hotel,[[12.328,1.468,1.167,3.184],[18.553,1.445,1.091,3.182],[34.28,1.46,.776,2.958]]]
])

const both=[-1,1],pi=Math.PI,stone='stone',pale='light',chalk=0xe2ddcf
const night=0x22272d,jet=0x151b1f,iron=0x272525,ink=0x333738,brass=0xb89858
const pine=0x183832,green=0x162f29,timber=0x634634,cream=0xd8c19c
const cross=p=>['ro-crossing',1160,947,p]
const door163=cross([151,551,236,554,242,701,150,695])
const doorSide=cross([339,577,359,571,358,682,340,692])
const shutter163=cross([257,256,210,268,207,341,254,330])
const glassPane=cross([374,358,389,361,388,395,374,390])
const lowerPane=cross([177,283,184,288,181,341,171,335])
const shadow163=cross([374,407,388,410,388,431,373,429])
const bronzePlaque=cross([55,408,103,423,102,459,55,444])
const ripple=(i)=>((Math.imul(i*131+29,0x6c4a7935)^0x4521)>>>0)/4294967296

function rod(f,p,q,r,m=iron,n=6){
  const v=new T.Vector3(...p),delta=new T.Vector3(...q).sub(v),centre=v.addScaledVector(delta,.5)
  const g=new T.CylinderGeometry(r,r,delta.length(),n,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize()))
  f.solid(centre.x,centre.y,centre.z,g,m)
}
function bend(f,points,r,m=iron,n=9){
  const c=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
  f.solid(0,0,0,new T.TubeGeometry(c,n,r,4,false),m)
}
function frame(f,x,y,d,b,h,t,m,depth=.068){
  for(const s of both){
    f.box(x+s*b/2,y,d,t,h+t,depth,m)
    f.box(x,y+s*h/2,d,b,t,depth,m)
  }
}
function streetSign(f,x,y){
  f.box(x,y,.177,.802,.391,.096,pale)
  surface(f,bronzePlaque,x,y-.17,.229,.758,.348)
}
function labels(w){
  if(w.mats.rosselliText)return w.mats.rosselliText
  const c=document.createElement('canvas');c.width=1024;c.height=1536
  const ctx=c.getContext('2d')
  ctx.textAlign='center';ctx.textBaseline='middle'
  function letter(x,y,msg,font,width,paint='#ecc78a'){
    ctx.fillStyle=paint;ctx.font=font;ctx.fillText(msg,x,y,width)
  }
  function rect(x,y,b,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,b,h)}
  rect(0,0,1024,1536,'#171c22')
  letter(512,108,'ROSSELLI','184px "Cormorant Garamond", Georgia, serif',933,'#ffe3a1')
  letter(512,349,'Grain','italic 192px "Brush Script MT", Georgia, serif',727,'#ffe3a1')
  letter(512,582,'R','bold 195px Georgia',200)
  letter(375,577,'P R','bold 53px Georgia',107);letter(648,577,'A M','bold 53px Georgia',107)
  rect(0,695,548,389,'#122955')
  const silver='#eedfc2'
  for(let i=0;i<5;i++)letter(167+52*i,747,'✦','bold 35px Georgia',44,silver)
  letter(273,833,'ROSSELLI','98px Georgia',503,silver)
  letter(273,939,'AX  PRIVILEGE','bold 37px Georgia',463,silver)
  rect(114,890,320,2,silver)
  rect(558,705,458,371,'#bb9055')
  letter(787,829,'ROSSELLI','66px Georgia',409,'#33241a')
  letter(787,930,'AX  PRIVILEGE','bold 27px Arial',342,'#33241a')
  rect(0,1097,609,426,'#efe6d7')
  letter(304,1180,'Grain','italic 92px Georgia',356,'#624327')
  for(let j=0;j<11;j++)rect(85+j%3*11,1254+j*21,437-j%4*32,4,'#7f746a')
  rect(637,1100,380,419,'#9e1c1c')
  letter(829,1300,'MICHELIN','bold 49px Arial',337,'#f9f2e1')
  ctx.beginPath();ctx.lineWidth=5;ctx.strokeStyle='#ecdccb';ctx.arc(828,1314,172,0,2*pi);ctx.stroke()
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return w.mats.rosselliText=new T.MeshStandardMaterial({map,name:'Rosselli and Grain lettering',emissiveMap:map,emissive:0xffffff,emissiveIntensity:.24,roughness:.66,side:T.DoubleSide})
}
const panels=[[4,4,1016,218],[4,232,1016,219],[4,463,1016,218],[3,703,536,373],[563,714,446,353],[7,1103,592,406],[646,1114,362,393]]
function lettering(w,f,i,x,y,d,b,h){
  const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv,[l,t,W,H]=panels[i]
  for(let j=0;j<uv.count;j++)uv.setXY(j,(l+uv.getX(j)*W)/1024,1-(t+(1-uv.getY(j))*H)/1536)
  f.solid(x,y,d,g,labels(w))
}

// Ribbed supports are solid curved sections, so they read in silhouette
// from the opposite pavement and from directly below the overhang.
function consoleStone(f,x,y,d,scale=1){
  const shape=new T.Shape()
  shape.moveTo(0,0);shape.lineTo(d,0);shape.lineTo(d,-.107)
  shape.bezierCurveTo(d,-.34,d*.643,-.247,d*.494,-.477)
  shape.bezierCurveTo(d*.231,-.872,.267,-.778,.192,-.832)
  shape.lineTo(.037,-.832);shape.lineTo(0,0)
  const geom=new T.ExtrudeGeometry(shape,{depth:.268,curveSegments:4,bevelEnabled:false})
  geom.translate(0,0,-.134).rotateY(-pi/2).scale(1,scale,1)
  f.solid(x,y,.012,geom,stone)
  f.box(x,y-.036,d*.466,.354,.104,d+.094,pale)
  f.box(x,y-.798*scale,.126,.249,.096,.277,pale)
}
function sill(f,x,y,b,d=.32){
  f.box(x,y-.078,d*.49,b+.138,.143,d,stone)
  f.box(x,y-.009,d*.546,b+.206,.069,d*1.138,pale)
}
function doorPanel(f,x,y,d,b,h,m,split=2){
  f.box(x,y+h/2,d,b,h,.08,m)
  for(const s of both){
    const u=x+s*b/4
    for(let j=0;j<split;j++){
      const v=y+h/split*(j+.5)
      frame(f,u,v,d+.051,b*.409,h/split-.126,.039,m,.055)
      f.box(u,v,d+.048,b*.323,h/split-.242,.029,m===pine||m===green?0x1c302b:m===night?0x191e23:j%2?0x583a28:0x432e24)
    }
    f.ball(x+s*.123,y+1.128,d+.108,.047,.05,.044,brass,6)
  }
  f.box(x,y+h/2,d+.059,.041,h,.07,jet)
}
function casement(w,f,x,y,b,h,m,mode='open',z=.103){
  f.box(x,y+h*.5,z*.5,b+.219,h+.271,z,stone)
  f.box(x,y+h*.5,z+.012,b,h,.037,0x232626)
  if(mode==='closed'){
    surface(f,shutter163,x,y,z+.037,b,h)
    frame(f,x,y+h/2,z+.057,b,h,.049,m)
    f.box(x,y+h*.5,z+.067,.053,h,.046,m)
  }else{
    surface(f,glassPane,x,y,z+.037,b,h)
    frame(f,x,y+h/2,z+.055,b,h,.053,m)
    f.box(x,y+h*.5,z+.071,.064,h,.049,m)
    for(const s of both)f.box(x,y+h*(.5+s*.163),z+.075,b,.038,.057,m)
    glass(w,f,x,y+.04,z+.109,b-.08,h-.08)
    if(mode==='open'||mode==='half')for(const s of both){
      const a=mode==='half'?s*.945:s*.173
      const leaf=b*.42
      const u=x+s*(b*.5+leaf*Math.cos(a)*.5),d=z+.105+leaf*Math.abs(Math.sin(a))*.5
      const side={solid:(cx,cy,cz,geo,mat)=>f.solid(u+cx*Math.cos(a)-cz*Math.sin(a),cy,d+cz*Math.cos(a)+cx*Math.sin(a),geo.rotateY(-a),mat)}
      const moving=(off,height,width,t)=>f.solid(u+s*off*Math.cos(a),height,d+off*Math.abs(Math.sin(a)),new T.BoxGeometry(width,t,.059).rotateY(-a),m)
      moving(0,y+h/2,leaf,h)
      surface(side,shutter163,0,y+.054,.036,leaf*.851,h-.108)
      for(const k of [.045,.496,.959])moving(0,y+h*k,leaf+.022,.064)
    }
  }
  sill(f,x,y-.052,b+.089,.281)
}

// A dark apron, clear square transoms, full-depth end lights and a
// corrugated lip distinguish the painted timber from the wall behind.
function gallery(w,f,x,y,b,h,m,n=4,kind=0){
  const d=kind===1?.725:.828,apron=h*.296
  f.box(x,y+h/2,d*.467,b-.089,h-.054,d*.983,0x262522)
  f.box(x,y+apron*.5,d,b,apron,.104,m)
  const sample=kind===2?lowerPane:glassPane
  for(let j=0;j<n;j++){
    const u=x+b*((j+.5)/n-.5)
    const pane=new T.PlaneGeometry(b/n-.012,h-apron-.049)
    const [key,W,H,q]=j%2?sample:glassPane,uv=pane.attributes.uv
    for(let k=0;k<4;k++){
      const i=[0,1,3,2][k]
      uv.setXY(k,q[i*2]/W,1-q[i*2+1]/H)
    }
    f.solid(u,y+(apron+h)*.5,d+.017,pane,key)
  }
  if(kind!==2)surface(f,shadow163,x,y+.082,d+.056,b-.149,apron-.19)
  const cnt=kind===2?3:1
  for(let k=0;k<cnt;k++){
    const a=x+b*((k+.5)/cnt-.5)
    frame(f,a,y+apron*.48,d+.089,b/cnt-.169,apron-.214,.048,m,.039)
  }
  for(let i=0;i<=n;i++)f.box(x+b*(i/n-.5),y+(apron+h)*.5,d+.058,.067,h-apron,.137,m)
  for(const t of [.022,apron-.036,apron+.062,h*.775,h-.045,h+.061]){
    f.box(x,y+t,d+.069,b+.157,.082,.143,m)
    for(const s of both)f.box(x+s*b*.5,y+t,d*.525,.101,.084,d+.082,m)
  }
  for(const s of both){
    const end=new T.PlaneGeometry(d*.708,h-apron-.172).rotateY(s*pi/2)
    f.solid(x+s*(b*.5+.028),y+(apron+h)*.5,d*.524,end,0x555956)
    f.box(x+s*b*.5,y+apron/2,d*.48,.087,apron,d,m)
    f.box(x+s*b*.5,y+h*.5,.119,.113,h,.185,m)
  }
  glass(w,f,x,y+apron+.049,d+.128,b-.065,h-apron-.123)
  const roof=kind===2?0x743e2c:0x292b2a
  f.box(x,y+h+.124,d*.571,b+.329,.072,d+.319,roof,0,.079)
  for(let j=0;j<Math.ceil(b/.149)+1;j++)f.box(x-b*.5+j*.149,y+h+.116,d+.255,.071,.065,.105,roof)
  sill(f,x,y-.05,b+.167,d+.108)
  if(kind===2){
    for(const [dd,dy,bb] of [[.927,-.186,.295],[.752,-.317,.166],[.516,-.426,.145]])f.box(x,y+dy,dd/2,b+bb,.143,dd,pale)
  }else{
    const num=b>2.85?4:2
    for(let j=0;j<num;j++)consoleStone(f,x+(b-.516)*(j/(num-1)-.5),y-.188,d,kind===1?.715:.913)
  }
}

// The hotel balconies bow out in plan. The house grilles bulge in
// elevation as well, with curled return bars and a closer lower mesh.
function bow(f,x,y,b,mode=0){
  const rail=mode===1,bulge=mode!==0,h=rail?1.834:.991,reach=rail?.21:.544
  const z=(t,v)=>.187+reach*(1-t*t*.687)+(bulge?.257*Math.sin(v*pi)*(.6+.51*Math.cos(v*pi)):0)
  if(!rail){
    const a=new T.Shape()
    a.moveTo(-b/2,0)
    for(let j=0;j<=16;j++){const t=j/8-1;a.lineTo(b*.5*t,-z(t,0)-.057)}
    a.lineTo(b/2,0);a.closePath()
    f.solid(x,y-.185,0,new T.ExtrudeGeometry(a,{depth:.185,bevelEnabled:false}).rotateX(-pi/2),pale)
    consoleStone(f,x,y-.199,.561,.461)
  }
  const c=rail?8:Math.ceil(b/.121)
  for(let k=0;k<=c;k++){
    const t=k/c*2-1,u=x+b*t*.5
    if(!bulge)f.box(u,y+h/2,z(t,0),.026,h,.025,iron)
    else bend(f,[0,.16,.3,.54,.72,1].map(q=>[u,y+h*q,z(t,q)]),rail?.023:.015,iron,7)
  }
  const levels=rail?[0,.166,.33,.49,.653,.824,1]:[0,.08,.955,1]
  for(const q of levels){
    const pts=Array.from({length:9},(_,j)=>[x+b*(j/8-.5),y+q*h,z(j/4-1,q)])
    bend(f,pts,q===1?.031:.016,iron,11)
    for(const a of both)f.box(x+a*b*.5,y+q*h,z(1,q)*.5,.026,.032,z(1,q),iron)
  }
  for(const a of both)if(rail)for(const k of [1,2])bend(f,[[x+a*b*.5,y+.23*k,.203],[x+a*b*.5,y+.386*k,.485],[x+a*b*.5,y+.556*k,.438],[x+a*b*.5,y+.502*k,.332]],.017)
}
function terraceRail(f,x,y,b,d,n,fancy=false){
  sill(f,x,y-.039,b,d)
  for(const s of both){
    const u=x+s*b/2
    for(const h of [.064,.999])f.box(u,y+h,d/2,.033,.045,d,iron)
    for(let k=0;k<6;k++)f.box(u,y+.522,(k+.5)*d/6,.022,.95,.021,iron)
  }
  for(const h of [.064,.159,.94,1.009])f.box(x,y+h,d,b+.047,.035,.047,iron)
  for(let j=0;j<=n;j++){
    const u=x+(j/n-.5)*b
    f.box(u,y+.547,d,.019,.964,.027,iron)
    if(fancy&&j%2===0)for(const s of both)bend(f,[[u,y+.247,d],[u+s*.089,y+.157,d],[u+s*.1,y+.312,d],[u+s*.05,y+.748,d],[u+s*.114,y+.904,d],[u,y+.837,d]],.014)
  }
  const c=b>4?5:b>3?3:2
  for(let j=0;j<c;j++)consoleStone(f,x+(b-.258)*(j/(c-1)-.5),y-.161,d,b>4?1.376:.87)
}

function portal(w,f,[x,b,d,h],mat=stone,wood=timber,style=0){
  const g=f.grade(x),z=-d+.043
  for(const s of both){
    f.box(x+s*(b*.5+.115),g+h*.5,.117,.231,h+.105,.275,mat)
    f.box(x+s*(b*.5-.015),g+h*.5,-d*.495,.056,h,d,mat)
  }
  f.box(x,g+h+.074,.14,b+.538,.201,.263,mat)
  f.box(x,g+.037,-d*.415,b+.041,.13,d+.291,pale)
  if(style===163){
    f.box(x,g+h*.5,z,b,h,.058,timber)
    surface(f,door163,x,g+.091,z+.032,b-.026,h-.091)
    for(const s of both){
      f.box(x+s*b*.452,g+h/2,z+.054,.093,h,.072,wood)
      f.ball(x+s*.115,g+1.11,z+.127,.045,.061,.069,brass)
    }
    f.box(x,g+h*.5,z+.052,.041,h,.061,wood)
    arc(f,x,g+h-.128,.172,b,.619,.161,.36,stone)
    return
  }
  doorPanel(f,x,g+.098,z,b-.036,h-.612,wood,style===1?3:2)
  f.box(x,g+h-.242,z,b-.027,.487,.05,0x2f2a24)
  for(let k=-3;k<=3;k++)f.box(x+.114*b*k,g+h-.249,z+.053,.021,.418,.021,iron)
  if(style===1){
    for(const s of both){
      const a=x+s*(b*.5+.213)
      f.box(a,g+h*.506,.213,.317,h+.029,.296,0xb6a58c)
      f.box(a,g+h*.51,.306,.165,h-.368,.214,pale)
      for(const t of [.13,.331,h-.087,h+.064])f.box(a,g+t,.237,.455,.136,.457,stone)
    }
    f.box(x,g+h+.194,.205,b+.847,.143,.398,pale)
  }
}
function groundDoor(f,x,y,b,h,paint,round=false){
  f.box(x,y+h*.5,.094,b+.36,h+.168,.195,pale)
  f.box(x,y+h*.5,.21,b,h,.069,0x232424)
  doorPanel(f,x,y+.045,.248,b-.071,h-.568,paint)
  if(round)arc(f,x,y+h-.49,.282,b-.122,.484,.113,.214,pale)
  else f.box(x,y+h+.081,.219,b+.39,.183,.289,pale)
  for(const s of both)f.box(x+s*b*.46,y+h*.5,.24,.06,h,.137,paint)
  for(let k=-3;k<=3;k++)f.box(x+k*b*.104,y+h-.249,.259,.019,.42,.029,iron)
  f.box(x,y+.048,.225,b+.336,.134,.525,stone)
}
function pilaster(f,x,y,high,b){
  f.box(x,y+high/2,.094,b,high,.207,stone)
  for(let i=0;i<7;i++)f.box(x,y+5.55+i*.554,.189,b+.062,.512,.199,pale)
  for(const h of [5.131,5.247,9.15,9.33,10.117])f.box(x,y+h,.192,b+.109,.091,.323,pale)
}
function hotelUpper(w,f,u,deck,upper,idx,side=false){
  const middle=idx===2&&!side
  const wide=idx===0||idx===4
  const b=middle?1.737:1.485
  casement(w,f,u,deck,b,2.329,night,wide?'open':'half')
  if(middle||wide)arc(f,u,deck+2.081,.192,b,.299,.079,.144,night)
  if(!middle)bow(f,u,deck,1.717)
  else terraceRail(f,u,deck,3.879,1.262,28)
  const h=2.816
  const upperB=middle?1.827:1.565
  casement(w,f,u,upper+.918,upperB,h,night,wide?'half':'open')
  const cap=upper+3.526
  for(const s of both){
    f.box(u+s*(upperB/2+.114),cap-1.226,.16,.134,2.869,.193,pale)
    f.box(u+s*.979,cap+.115,.176,.214,.212,.326,pale)
  }
  arc(f,u,cap,.208,upperB,.464,.157,.249,pale)
  f.box(u,cap+.519,.212,.172,.267,.239,stone)
  f.box(u,cap+.679,.193,2.354,.164,.352,stone)
  f.box(u,cap+.805,.211,2.525,.112,.426,pale)
  if(middle){
    arc(f,u,cap+.806,.283,1.296,.684,.195,.393,pale)
    f.solid(u,cap+.827,.383,new T.TorusGeometry(.192,.047,5,15),cream)
    for(let j=0;j<9;j++){
      const a=j*pi/4.5
      f.ball(u+.132*Math.cos(a),cap+.827+.132*Math.sin(a),.406,.042,.051,.071,0xcab088,5)
    }
    terraceRail(f,u,upper-.031,4.947,1.335,39)
  }else if(wide){
    gallery(w,f,u,upper,side&&idx===0?2.375:3.239,2.714,night,side&&idx===0?3:5,1)
  }else{
    sill(f,u,upper+.936,2.108,.321)
  }
}

function flag(w,f,x,y,s){
  // Rods slope away from the stone. The two flags hang from the outer
  // half of their shafts, with a little sag and a distinct reverse side.
  rod(f,[x,y,.137],[x+s*.14,y+1.628,2.319],.032,iron)
  f.ball(x+s*.14,y+1.628,2.319,.054,.055,.054,brass)
  const geo=new T.PlaneGeometry(1,1,14,9),p=geo.attributes.position,uv=geo.attributes.uv
  for(let i=0;i<p.count;i++){
    const a=uv.getX(i),b=1-uv.getY(i),t=.316+a*.673
    p.setXYZ(i,s*(.14*t+.143*b*Math.sin(8*a+1.1*b)),1.628*t-b*(1.366-.152*a)-Math.sin(a*pi)*.148,.137+2.182*t-b*.187)
    if(s>0)uv.setXY(i,(4+533*a)/1024,1-(707+364*b)/1536)
  }
  geo.computeVertexNormals()
  if(s>0)f.solid(x,y,0,geo,labels(w))
  else{
    const idx=geo.index.array
    for(const [i,material] of [0xf2ecdf,0xb92631].entries()){
      const copy=geo.clone(),arr=[]
      for(let q=0;q<idx.length;q+=3)if(Number((q/6|0)%14>=7)===i)arr.push(idx[q],idx[q+1],idx[q+2])
      copy.setIndex(arr);f.solid(x,y,0,copy,material)
    }
  }
}
function glow(w){
  return w.mats.roGlow??=new T.MeshBasicMaterial({name:'Rosselli lamplight',color:0xffdf99})
}
function marble(w,f,x,y,b,d,h){
  for(const s of both){
    f.box(x+s*(b/2-.049),y+h/2,-d/2,.098,h,d,chalk)
    for(const z of [-.621,-1.959,-3.527]){
      f.box(x+s*(b/2-.12),y+1.648,z,.127,2.728,.185,0xead9bd)
      f.box(x+s*(b/2-.122),y+2.944,z,.234,.127,.268,cream)
    }
    f.box(x+s*.854,y+.699,-2.746,.267,.28,1.907,cream)
    f.box(x+s*.851,y+.436,-2.743,.321,.235,1.937,pale)
    f.box(x+s*.916,y+1.075,-2.74,.126,.567,1.907,0xe2ded0)
  }
  for(const z of [-.621,-1.959,-3.527])arc(f,x,y+2.994,z,b-.301,.655,.144,.195,chalk)
  for(let k=0;k<4;k++){
    const level=.103+k*.094
    f.box(x,y+level/2,.032-.23*k,b-.068,level,.246,0xe8dcca)
    f.box(x,y+level,.113-.23*k,b-.102,.016,.039,brass)
  }
  f.box(x,y+.241,-2.293,b,.289,2.941,0xd5c4a6)
  for(const s of both)f.box(x+s*.621,y+.39,-2.336,.061,.016,2.978,0x6e5c46)
  f.box(x,y+1.925,-d+.048,b-.054,3.271,.035,0x42342e)
  for(let j=-3;j<=3;j++)for(let k=0;k<5;k++){
    const z=k*.287+.871,u=x+.233*j+.055*Math.cos(k)
    f.solid(u,y+z,-d+.088,new T.TorusGeometry(.11,.011,4,8),0xceaf83)
    for(const t of both)f.box(u,y+z,-d+.088,.035,.113,.017,0xd6bc8d,t*pi/4)
  }
  arc(f,x,y+2.028,-d+.139,1.678,.701,.176,.096,0xeddecb)
  for(const s of both)f.box(x+s*.93,y+1.29,-d+.126,.177,1.633,.107,0xeddecb)
  f.column(x,y+.782,-3.045,.163,.207,.698,chalk)
  f.column(x,y+1.167,-3.045,.463,.177,.16,chalk)
  f.column(x,y+1.259,-3.045,.457,.468,.046,0xc4aea0)
  f.column(x,y+3.546,-1.661,.012,.012,.74,brass)
  f.solid(x,y+3.156,-1.661,new T.TorusGeometry(.36,.024,5,17).rotateX(pi/2),brass)
  for(let i=0;i<10;i++){
    const a=i*pi/5,u=x+.342*Math.cos(a),z=.342*Math.sin(a)-1.661
    rod(f,[x,y+3.543,-1.661],[u,y+3.155,z],.012,brass,5)
    f.ball(u,y+3.079,z,.039,.079,.039,glow(w),5)
    f.ball(u,y+2.939,z,.032,.071,.033,0xe9dcbc,5)
  }
  f.ball(x,y+2.958,-1.661,.114,.146,.124,glow(w))
}
function display(w,f,x,y,b,d,h,idx){
  f.box(x,y+h*.47,-d+.044,b,h,.057,idx===3?0x31271d:0x745139)
  f.box(x,y+.147,-d*.476,b,.286,d+.073,'paving')
  for(const s of both){
    f.box(x+s*(b/2-.049),y+h*.5,-d*.449,.102,h,d,0x332d28)
    f.box(x+s*(b/2-.127),y+1.608,-d*.573,.095,2.654,d*.61,0x836141)
    for(const k of [1,2,3,4,5]){
      const z=-d*.591
      f.box(x+s*(b/2-.175),y+.367+k*.373,z,.201,.038,d*.579,brass)
      for(let j=0;j<4;j++){
        if((idx*3+k*14+j)%6===1)continue
        const m=[0x4b241b,0xd7b574,0x374430,0x583b23][(k*j+idx+j)%4]
        f.column(x+s*(b/2-.2),y+.485+k*.373,z+(j-1.5)*.197,.044,.056,.183,m,6)
      }
    }
  }
  if(idx===3){
    f.box(x,y+.427,-.653,b-.146,.485,1.33,night)
    for(let i=0;i<5;i++){
      const r=.47-.054*i
      f.column(x,y+.745+i*.198,-.647,r-.139,r,.185,i%2?0xe9dcc4:0xedebdf,12)
    }
    f.column(x,y+1.758,-.647,.326,.131,.278,chalk,8)
    f.ball(x,y+1.974,-.647,.087,.096,.113,brass,7)
  }else if(idx===0){
    f.box(x,y+.577,-.796,b-.197,.54,.921,0x5a412e)
    f.box(x,y+.874,-.794,b-.124,.074,.986,0xba9561)
    for(const s of both){
      f.column(x+s*.29,y+1.12,-.614,.132,.156,.414,0xb99857,9)
      f.ball(x+s*.29,y+1.371,-.614,.141,.126,.152,0xb99760)
    }
  }else{
    f.box(x,y+.628,-d*.682,b-.397,.669,.728,0x654732)
    f.box(x,y+.974,-d*.682,b-.346,.09,.762,0xc9ae7b)
    for(let i=-1;i<=1;i++)f.ball(x+i*.453,y+2.475,-d*.644,.092,.158,.088,glow(w))
  }
  for(const s of both)f.box(x+s*(b*.5-.023),y+1.459,-.032,.094,2.923,.134,night)
  glass(w,f,x,y+.312,-.093,b-.095,2.297)
}
function hotelBay(w,f,bay,idx){
  const [x,b,d,h]=bay,y=f.grade(x),main=idx===2
  const z=main?.286:.179,t=main?.457:.365
  if(main)marble(w,f,x,y,b,d,h)
  else display(w,f,x,y,b,d,h,idx)
  f.box(x,y+h-.024,-d*.481,b,.074,d,main?chalk:0x926c43)
  for(const s of both){
    const u=x+s*(b+t)/2
    if(main)w.block(...f.at(u,.237),t+.094,.561,f.yaw)
    f.box(u,y+h*.5,z*.66,t,h+.066,z*1.705,night)
    if(main)for(let i=0;i<8;i++){
      f.box(u,y+.291+i*.475,z+.115,t+.061,.441,.227,i%2?0x333437:0x2b2a2c)
      f.box(u,y+.507+i*.475,z+.11,t+.115,.021,.27,ink)
    }
    f.box(u,y+.117,z,t+.094,.244,z+.177,ink)
  }
  for(const [k,rise,extra] of [[0,.147,.048],[.299,.153,.111],[.452,.086,.245]]){
    f.box(x,y+h+k,z*.924,b+2*t+extra,rise,z+.177,night)
  }
  f.box(x,y+h+.179,z*.688,b+.598,.571,.218,night)
  for(let j=-1;j<=1;j++){
    const g=new T.CylinderGeometry(.226,.142,.604,4,1,false,pi*.25).scale(1,.967,.55)
    f.solid(x+j*.291,y+h+.203,z+.226,g,j===0?0xe0b868:0xca9d4e)
  }
  if(!main){
    f.box(x,y+h-.361,.035,b-.013,.743,.068,0xafa381)
    arc(f,x,y+h-.509,.191,b-.064,.356,.099,.169,night)
  }
  const nameY=y+h-(main?.318:.835),height=main?.625:.421
  f.box(x,nameY,.109,b,height,.123,jet)
  lettering(w,f,main?0:idx<2?2:1,x,nameY,.175,b*.949,height*.827)
}

function topiary(w,f,x,d){
  const y=w.ground(...f.at(x,d)),blue=0x173069
  f.column(x,y+.274,d,.29,.223,.557,blue,13)
  f.column(x,y+.536,d,.318,.298,.069,0x213771,13)
  f.column(x,y+.578,d,.276,.281,.03,0x856943,12)
  f.column(x,y+1.101,d,.028,.047,1.087,oakBrown,7)
  f.ball(x,y+1.796,d,.419,.444,.441,0x445636,9)
  for(let i=0;i<8;i++){
    const a=i*2.395
    f.ball(x+Math.cos(a)*.299,y+1.811+Math.sin(a*2)*.139,d+Math.sin(a)*.292,.203,.16,.199,i%2?0x5d6b42:0x39482e,5)
  }
  w.block(...f.at(x,d),.579,.581,f.yaw)
}
const oakBrown=0x775232
function terrace(w,f,centre,width){
  const base=f.grade(centre-width/2)+.156,d=1.229
  f.box(centre,base-.283,d,width,.493,1.86,0x2b2c2d)
  for(let k=0;k<10;k++)f.box(centre,base-.034,d+(k-4.5)*.184,width-.024,.071,.178,k%2?0x946842:0x896042)
  for(const s of both){
    const u=centre+s*width*.497
    for(const z of [.34,2.113])f.box(u,base+.46,z,.037,.922,.039,iron)
    f.box(u,base+.91,d,.035,.036,1.826,iron)
    glass(w,f,u-s*.291,base+.086,2.1,.53,.778)
  }
  w.block(...f.at(centre,d),width,1.861,f.yaw)
  for(const s of both){
    const u=centre+s*width*.254
    f.column(u,base+.399,d,.053,.071,.78,iron)
    f.column(u,base+.059,d,.267,.29,.067,night)
    f.box(u,base+.782,d,.851,.064,.762,0xddd5c8)
    f.column(u+.097,base+.878,d,.068,.055,.127,cream,7)
    f.ball(u+.097,base+.969,d,.093,.072,.102,0x5f663e)
    for(const q of both){
      const v=u+.669*q
      f.column(v,base+.481,d,.245,.241,.077,oakBrown,10)
      for(const t of both)for(const r of both)rod(f,[v+t*.199,base,d+r*.173],[v+t*.143,base+.481,d+r*.13],.017,iron,5)
      for(let j=0;j<=10;j++){
        const a=(j/10-.5)*pi
        rod(f,[v+q*.243*Math.cos(a),base+.49,d+.239*Math.sin(a)],[v+q*.314*Math.cos(a),base+.884,d+.284*Math.sin(a)],.023,j%2?0x825436:0xa77852,5)
      }
      bend(f,Array.from({length:9},(_,i)=>[v+q*.314*Math.cos((i/8-.5)*pi),base+.886,d+.284*Math.sin((i/8-.5)*pi)]),.029,oakBrown,12)
    }
    const span=width*.252,front=1.039
    f.column(u,base+1.613,d,.031,.036,3.226,iron)
    const canvas=new T.BufferGeometry(),values=[],idx=[]
    for(let i=0;i<4;i++){
      const a=i<2?1:-1,b=i%3===0?1:-1
      values.push(a*span,0,b*front,a*span,-.116,b*front)
      const j=i*2,k=(j+2)%8
      idx.push(j,k,8,j,k,j+1,k,k+1,j+1)
      rod(f,[u,base+3.097,d],[u+a*span,base+2.76,d+b*front],.018,iron)
    }
    values.push(0,.389,0)
    canvas.setAttribute('position',new T.Float32BufferAttribute(values,3));canvas.setIndex(idx)
    f.solid(u,base+2.796,d,canvas,0xd2c5b2)
    f.box(u,base+2.709,d+front,.026+2*span,.022,.026,0x6b5b53)
  }
}
function board(w,f,u){
  const y=f.grade(u),d=.777,r=.397
  f.box(u,y+.324,d,.85,.614,.396,0x413b34)
  for(const s of both)f.box(u+s*r,y+.816,d,.04,1.621,.077,0x965431)
  arc(f,u,y+1.603,d,r*2,.386,.042,.076,0xa55c35)
  f.box(u,y+1.211,d,.751,.751,.072,0x8f5834)
  lettering(w,f,5,u-.166,y+1.209,d+.038,.316,.52)
  lettering(w,f,6,u+.168,y+1.268,d+.039,.324,.343)
  for(let i=0;i<7;i++)f.ball(u+.33*Math.cos(i*2.399),y+.627+.096*ripple(i),d+.167*Math.sin(i*2.399),.136,.156,.159,i%2?0x415335:0x68754d,6)
  w.block(...f.at(u,d),.84,.397,f.yaw)
}

export function rosselliMerchants(w,f,top){
  const a=f.L-rosselliSpan,b=f.L,x=rosselliEntry[2][0],deck=top-11.641,upper=top-6.964
  const y0=f.grade(x),mid=(a+b)/2
  const band=deck-.321
  // White plaster behind the five ink-black surrounds. Break every band
  // either side of the cut so the actual vestibules stay visible.
  let start=a+.977
  for(const [i,bay] of rosselliEntry.entries()){
    const [u,width,,h]=bay,left=u-width/2,right=u+width/2,y=f.grade(u)
    const bottom=Math.min(f.grade(start),f.grade(left))-.247
    f.box((left+start)/2,(band+bottom)/2,.023,left-start,band-bottom,.067,chalk)
    f.box((left+start)/2,bottom+.424,.061,left-start,.842,.091,night)
    f.box(u,(band+y+h)/2,.021,width,band-y-h,.057,chalk)
    start=right
    hotelBay(w,f,bay,i)
    hotelUpper(w,f,u,deck,upper,i)
    const amp=u+width/2+.659
    f.box(amp,band-.351,.096,.389,.523,.099,0x433b32)
    for(const s of both)for(let q=-1;q<=1;q++)f.box(amp+q*.095,band-.351,.159,.018,.487,.021,0x847257,s*.375)
  }
  const edge=b-1.094
  f.box((start+edge)/2,(band+f.grade(b))/2,.029,edge-start,band-f.grade(b)+.03,.083,chalk)
  f.box(mid,deck-.183,.186,rosselliSpan,.137,.397,pale)
  f.box(mid,upper-.064,.148,rosselliSpan,.151,.294,pale)
  crown(f,a,b,top,.636)
  for(const s of both){
    const u=s>0?b-.596:a+.585,y=f.grade(u)
    pilaster(f,u,y,top-y-.508,1.106)
    f.box(u,y+.937,.168,1.157,2.011,.364,night)
    f.box(u,y+2.037,.193,1.273,.133,.412,pale)
    flag(w,f,x+s*1.842,deck+.445,s)
  }
  streetSign(f,b-.646,f.grade(b)+3.143)
  f.box(x-1.964,y0+1.871,.104,.647,.716,.147,0x936b38)
  lettering(w,f,4,x-1.964,y0+1.871,.183,.607,.578)
  f.box(x+2.053,y0+1.703,.125,.369,.444,.128,0x912920)
  lettering(w,f,6,x+2.053,y0+1.703,.193,.341,.397)
  const lampX=x-6.332,h=f.grade(lampX)+3.819
  f.box(lampX,h,.223,.087,.493,.528,iron)
  f.column(lampX,h+.061,.475,.193,.11,.394,0xe4d9c1,6)
  f.column(lampX,h+.317,.475,.058,.237,.154,iron,6)
  f.column(lampX,h-.135,.475,.138,.048,.105,night,6)
  for(const u of [a+1.624,x-2.623,x+2.743,b-1.027])topiary(w,f,u,.641)
  board(w,f,b-2.14)
  terrace(w,f,x-5.933,6.15)
  terrace(w,f,x+5.881,5.887)
}

function service(w,f,bay){
  const [x,b,d,h]=bay,y=f.grade(x)
  f.box(x,y+.037,-d/2,b,.136,d+.213,'paving')
  for(const s of both){
    f.box(x+s*(b+.139)/2,y+h/2,.088,.161,h,.222,night)
    f.box(x+s*(b-.064)/2,y+h/2,-d/2,.067,h,d+.078,0x393837)
  }
  f.box(x,y+h*.5,-d+.027,b,h,.113,0x272820)
  // Two recessed Grain windows. One has a frosted lower pane and
  // fine black joinery. A framed paper menu stands inside the second.
  const menu=x>15
  f.box(x,y+1.419,-d+.086,b-.054,2.603,.041,menu?0x855730:0x595958)
  f.box(x,y+1.446,-.591,b-.206,2.454,.081,menu?0x9b683e:0x858783)
  frame(f,x,y+1.446,-.527,b-.169,2.515,.047,menu?brass:iron)
  if(menu){
    f.box(x,y+1.396,-.47,.972,1.403,.098,0x5d402e)
    for(const v of [1.121,1.729])lettering(w,f,5,x,y+v,-.413,.685,.54)
    f.box(x,y+2.549,-.479,.998,.033,.054,glow(w))
  }else{
    for(const s of both)for(let i=0;i<6;i++)f.box(x,y+1.36+i*.08,-.531,.021,1.328,.014,0x9b9c94,s*.596)
    f.box(x,y+.35,-.134,b-.091,.595,.097,0x999791)
    f.box(x,y+2.523,-.46,1.043,.028,.09,0xd9c09b)
  }
  frame(f,x,y+1.455,-.103,b-.105,2.614,.048,night)
  glass(w,f,x,y+.13,-.165,b-.065,h-.571)
  f.box(x,y+h-.261,.121,b,.436,.167,jet)
  lettering(w,f,1,x,y+h-.26,.207,b-.051,.382)
  arc(f,x,y+h-.041,.138,b,.537,.145,.232,night)
  for(let i=-3;i<=3;i++)f.box(x+i*.162,y+h+.152,.176,.029,.273,.041,iron)
  terraceRail(f,x,y+h+.975,1.862,.633,14,true)
  casement(w,f,x,y+h+.98,1.237,1.753,night,'closed')
}

function hotelSide(w,f,top){
  const deck=top-11.641,upper=top-6.964
  const y=f.grade(.571)
  crown(f,0,22.35,top,.636)
  pilaster(f,.541,y,top-y-.431,1.074)
  f.box(3.284,y+.931,.088,6.616,2.017,.231,night)
  f.box(.572,y+.937,.195,1.162,2.011,.354,night)
  f.box(.563,y+2.037,.213,1.198,.132,.398,pale)
  f.box(11.17,upper-.064,.136,22.35,.176,.284,pale)
  for(const [i,u] of [2.13,4.213,5.037].entries()){
    f.box(u,y+.547,.211,i?.649:.841,1.023,.103,jet)
    for(let j=0;j<10;j++)f.box(u,y+.111+j*.089,.282,i?.573:.769,.039,.04,0x5f6663)
  }
  for(const [u,i] of [[3.068,0],[10.01,1],[17.736,4]])hotelUpper(w,f,u,deck,upper,i,true)
  const x=5.715,g=f.grade(x)
  gallery(w,f,x,g+4.373,1.956,2.617,night,3,1)
  f.box(x,g+2.953,.083,1.244,2.209,.125,0x292928)
  f.box(x,g+2.831,.158,1.036,1.846,.061,0xdbbf88)
  glass(w,f,x,g+1.975,.222,1.031,1.833)
  for(const u of [9.134,15.449])groundDoor(f,u,f.grade(u),1.327,3.329,night)
  for(const bay of rosselliDoors.get(hotel).slice(0,2))service(w,f,bay)
  for(let k=0;k<6;k++){
    const u=6.871+k*2.681,z=.556,g=w.ground(...f.at(u,z))
    f.column(u,g+.444,z,.042,.05,.882,night,8)
    f.column(u,g+.76,z,.054,.054,.068,k%2?0xe0b737:iron,8)
    f.ball(u,g+.893,z,.055,.056,.054,jet,6)
    w.block(...f.at(u,z),.097,.097,f.yaw)
  }
  for(let i=0;i<9;i++)f.box(21.929,f.grade(21.929)+4.881+i*.484,.167,.657,.439,.278,pale)
}

// The smaller houses beyond the end of the restored palazzo are visible
// obliquely in AX's corner view. Their spacing is less secure than the
// hotel bays. The change to timber happens at the lower roof line.
function behindHotel(w,f){
  const top=11.1
  for(const [i,[a,b,paint]] of [[22.35,29.917,0x986842],[29.917,38.142,0x67452c],[38.142,f.L,0x304938]].entries()){
    const g=f.grade((a+b)/2),v=g+4.382
    crown(f,a,b,top,.436)
    f.box((a+b)/2,v-.311,.119,b-a,.116,.225,pale)
    for(const j of [0,1,2]){
      const u=a+(b-a)*(.165+.335*j),y=f.grade(u)
      if(i===1&&j===1)portal(w,f,rosselliDoors.get(hotel)[2],stone,paint,1)
      else if(j===1||j===2&&i===2)groundDoor(f,u,y,1.349,3.245,paint,j===1)
      else{
        casement(w,f,u,y+.798,1.131,1.96,paint,'closed')
        for(let k=-3;k<=3;k++)f.box(u+k*.134,y+1.769,.274,.024,1.972,.061,iron)
      }
      if((i===0&&j===0)||(i===2&&j===1))gallery(w,f,u,v,2.247,2.477,paint,3)
      else if(j!==1||i===1){
        casement(w,f,u,v+.181,1.119,2.275,paint,j===2?'open':'closed')
        if(j===1)terraceRail(f,u,v,2.101,.753,16,true)
      }
      if(j===1)gallery(w,f,u,v+3.767,i===0?4.927:3.268,2.833,paint,5)
      else casement(w,f,u,v+4.128,1.138,2.113,paint,'closed')
      casement(w,f,u,v+7.494,1.018,1.762,paint,i===2?'open':'closed')
    }
    f.column(b-.266,(g+top)/2,.261,.054,.062,top-g,0x6a5746)
    for(let j=0;j<4;j++)f.column(b-.266,g+.858+j*3.383,.261,.077,.077,.084,iron)
  }
}
function palazzo144(w,f){
  const x=8.49,y=f.grade(x),deck=y+4.212,top=5
  crown(f,0,13.7,top,.421)
  // No. 144 has two iron belly grilles below the gallery and beside
  // the flagstaff. The low windows are not straight security bars.
  for(const u of [1.997,5.411]){
    const v=f.grade(u)+.88
    f.box(u,v+.885,.073,1.338,1.819,.158,0x323226)
    for(const s of both)f.box(u+s*.316,v+.88,.161,.537,1.724,.043,0x504a3e)
    arc(f,u,v+1.61,.136,1.302,.227,.172,.198,pale)
    bow(f,u,v,1.334,1)
    w.block(...f.at(u,.273),1.372,.494,f.yaw)
    sill(f,u,v,1.301,.27)
  }
  gallery(w,f,1.965,deck-.125,3.063,2.526,green,4,2)
  for(const u of [5.28,11.402]){
    casement(w,f,u,deck+.377,1.262,2.321,green,'closed')
    f.solid(u,deck+3.733,.088,new T.CircleGeometry(.418,21),0x2e2c24)
    f.solid(u,deck+3.733,.111,new T.TorusGeometry(.412,.063,5,23),0xaf9674)
  }
  portal(w,f,rosselliDoors.get(east)[0],stone,0x472f21,1)
  casement(w,f,x,deck+.121,1.479,2.622,green,'closed')
  for(const s of both)f.box(x+s*.863,deck+1.488,.155,.174,2.923,.297,pale)
  arc(f,x,deck+2.86,.237,1.736,.522,.129,.346,pale)
  arc(f,x,deck+2.869,.155,1.467,.414,.126,.25,stone)
  for(const s of both)f.box(x+s*.891,deck+2.919,.187,.483,.154,.455,pale)
  terraceRail(f,x,deck,2.357,.984,14,true)
  groundDoor(f,11.389,f.grade(11.389),1.042,2.863,0x432e24,true)
  rod(f,[5.417,y+3.167,.211],[5.494,y+7.812,1.833],.049,0xc6c4b9,8)
  for(const k of [0,1])f.box(5.43,y+3.238+.773*k,.245+.153*k,.139,.125,.352,0x564a37)
  for(const [u,v] of [[6.758,1.845],[10.656,1.68]]){
    f.box(u,y+v,.196,.338,.211,.061,chalk)
    for(const k of [-1,0,1])f.box(u+k*.062,y+v,.233,.048,.069,.02,k?0x5c4750:0x983937)
  }
  noEntry(f,.403,f.grade(.403)+2.953,.304)
}
function noEntry(f,u,y,d,park=false){
  f.solid(u,y,d,new T.CylinderGeometry(.273,.273,.052,23).rotateX(pi/2),0xc3bcaa)
  f.solid(u,y,d+.027,new T.CircleGeometry(.252,23),0xb32727)
  if(!park)f.box(u,y,d+.035,.439,.079,.016,0xece7db)
  else{
    f.solid(u,y,d+.033,new T.CircleGeometry(.201,23),0x355d79)
    for(const s of both)f.box(u,y,d+.041,.438,.044,.01,0xb62629,s*pi*.25)
  }
}

function buffHouse(w,f){
  const a=13.7,b=22.789,top=11.65,y=f.grade(17.446)
  f.box((a+b)/2,(y+top)/2,.033,b-a,top-y+.03,.087,0xe8d7b4)
  crown(f,a,b,top)
  for(const v of [3.718,7.683,11.144])f.box((a+b)/2,y+v,.14,b-a,.164,.272,pale)
  gallery(w,f,14.625,y+3.807,1.807,2.574,0x272922,3,2)
  groundDoor(f,14.602,y,1.351,2.931,0x464639,true)
  casement(w,f,17.689,y+.777,1.168,2.192,0x444038,'closed')
  groundDoor(f,20.927,y,1.217,2.972,0x262721)
  for(const [k,h] of [4.378,8.199,11.779].entries())for(const u of [14.62,17.689,20.92]){
    if(!k&&u===14.62)continue
    casement(w,f,u,y+h,1.123,k===2?1.735:2.36,0x33352d,k===1?'open':'closed')
    if(k===2)arc(f,u,y+h+1.548,.134,1.175,.328,.144,.158,pale)
  }
}

function deepEntry(w,f){
  const x=26.27,y=f.grade(x),b=rosselliDoors.get(east)[1],g=y+4.003
  crown(f,22.789,29.717,11.65)
  // The pale recess and globe on the left remove an apparent extra
  // door in foreshortened views from St Frederick Street.
  portal(w,f,b,stone,0x173b2c)
  for(const s of both){
    w.block(...f.at(x+s*1.615,.211),.668,.497,f.yaw)
    f.box(x+s*1.615,y+3.743,.172,.51,7.48,.409,pale)
    for(const v of [.199,.426,6.975,7.136,7.29])f.box(x+s*1.615,y+v,.221,.667,.144,.49,stone)
    f.box(x+s*1.224,y+1.508,.221,.199,3.071,.417,0xc6c6bc)
  }
  arc(f,x,y+2.947,.224,2.254,1.043,.211,.448,0xd7d9d4)
  arc(f,x,y+2.947,.262,1.996,.919,.13,.47,0xbcc0be)
  f.solid(x,g+.868,.159,new T.CircleGeometry(.474,21),0x5b3926)
  f.solid(x,g+.868,.215,new T.TorusGeometry(.467,.086,6,20),0x9d7756)
  for(const [r,h] of [[.327,.147],[.461,.169],[.603,.212]])f.box(x,y+7.216+r,.264,4.474+.679*r,h,.619,pale)
  casement(w,f,x,y+8.358,1.214,2.136,0x646054,'closed')
  pediment(f,x,y+10.637,1.827,.554,false)
  for(const u of [24.117,28.489])casement(w,f,u,y+12.151,1.282,1.851,green,'closed')
  f.box(x-1.872,y+3.514,.378,.064,.069,.714,iron)
  f.column(x-1.872,y+3.573,.718,.162,.096,.102,iron)
  f.ball(x-1.872,y+3.843,.718,.244,.243,.243,0xf4f3e9,11)
}
function pairOfHouses(w,f){
  const y=f.grade(35.178),base=y+3.751
  crown(f,29.717,39.9,11.65)
  f.box(34.799,y+4.771,.036,10.17,9.72,.091,0xe5c892)
  for(const u of [31.337,35.441]){
    groundDoor(f,u,f.grade(u),1.61,3.018,pine,true)
    if(u<32){
      casement(w,f,u,base,1.494,2.49,pine,'closed')
      bow(f,u,base,2.03,2)
      arc(f,u,base+2.281,.196,1.863,.406,.196,.283,pale)
      for(let k=-3;k<=3;k++){
        f.ball(u+k*.174,base+.767,.532,.161,.167,.168,0x465733,5)
        f.ball(u+k*.174,base+.882+ripple(k)*.061,.611,.057,.057,.057,k%2===0?0xbc4c59:0xf0c0b4,5)
      }
    }else gallery(w,f,u,base,2.431,2.614,pine,4,2)
    casement(w,f,u,base+3.81,1.283,2.219,pine,'closed')
    f.box(u,base+6.127,.178,1.899,.179,.384,pale)
    casement(w,f,u,base+7.765,1.279,2.074,pine,'bare')
  }
  groundDoor(f,38.243,f.grade(38.243),1.142,3.034,ink)
  noEntry(f,36.889,y+3.113,.527,true)
  f.box(36.889,y+3.113,.289,.074,.074,.483,iron)
}
function upper163(w,f,a,b,top,positions){
  const h=top-7.087
  crown(f,a,b,h,.557)
  crown(f,a,b,top,.27)
  for(const u of positions){
    for(const y of [h+.904,h+3.832])casement(w,f,u,y,.976,1.713,0x2f514e,'closed')
  }
  for(const s of [0,1])f.box(s?b-.491:a+.499,h-4.307,.131,.666,8.601,.215,pale)
}
function home163(w,f,top){
  const g=f.grade(43.918)
  f.box(43.421,(top+g)/2+1.896,.029,7.018,top-g-3.831,.069,stone)
  f.box(43.421,g+7.791,.069,7.028,8.382,.065,0xe2c58f)
  upper163(w,f,39.9,f.L,top,[41.3,44.839])
  portal(w,f,rosselliDoors.get(east)[2],pale,0x785337,163)
  const u=43.918,y=g+3.724
  casement(w,f,u,y+.055,1.429,2.455,green,'closed')
  arc(f,u,y+2.164,.189,2.35,.421,.143,.35,pale)
  bow(f,u,y,2.228,2)
  casement(w,f,u,y+4.205,1.392,2.362,green,'closed')
  sill(f,u,y+6.659,1.839)
  gallery(w,f,40.617,y+4.115,1.942,2.426,green,3,2)
  groundDoor(f,41.05,g,1.032,3.009,0x2b3026)
  noEntry(f,46.504,g+2.819,.247)
}

export function rosselli(w,f,top,id){
  if(id===hotel){
    hotelSide(w,f,top)
    behindHotel(w,f)
  }else if(id===east){
    palazzo144(w,f)
    buffHouse(w,f)
    deepEntry(w,f)
    pairOfHouses(w,f)
    home163(w,f,top)
  }
}
export function rosselliCorner(w,f,top){
  const y=f.grade(4.91)
  f.box(4.604,y+6.805,.046,9.202,9.933,.108,0xe6cc99)
  upper163(w,f,0,9.219,top,[2.773,6.793])
  for(const [x,d,b,h,paint] of [[2.164,.191,1.873,3.02,0x744c30],[5.035,.179,1.297,3.26,0x976953],[7.824,.205,1.394,3.168,pine]]){
    const g=f.grade(x)
    groundDoor(f,x,g,b,h,paint,x<3)
    if(x<3){
      surface(f,doorSide,x,g+.082,.342,b-.064,h-.473)
      for(const s of both)f.box(x+s*.107,g+1.171,.367,.066,.072,.094,brass)
    }else if(x>6)pediment(f,x,g+h+.194,b+.469,.427,true)
    else{
      // Tall faded flush leaf with a black lattice fanlight. The narrow
      // triangular pediment belongs to the neighbouring green entrance.
      for(let j=0;j<7;j++)f.box(x+(j-3)*.17,g+1.319,.365,.165,2.446,.046,[0xae8a6e,0xa8886e,0xaa896d][j%3])
      for(const z of [.487,2.178])for(const s of both)f.box(x+s*.456,g+z,.394,.215,.049,.037,0x463e35)
      f.ball(x-.036,g+1.186,.439,.057,.068,.068,brass,7)
      for(const s of both)for(let j=-2;j<=2;j++)f.box(x+j*.16,g+h-.358,.361,.021,.699,.047,0x373634,s*.512)
      f.box(x,g+h+.044,d,b+.319,.119,.333,0x8b7e6c)
      for(let i=-3;i<=3;i++)f.box(x+i*.128,g+h-.247,.273,.019,.533,.039,iron)
    }
  }
  gallery(w,f,2.13,y+3.664,2.532,2.359,pine,4,2)
  for(const x of [5.011,7.88])casement(w,f,x,y+4.226,1.033,1.89,pine,'closed')
  casement(w,f,2.717,y+7.802,1.291,2.212,pine,'open')
  gallery(w,f,6.508,y+7.591,4.016,2.576,pine,6)
  const h=f.grade(11.135),v=11.128
  crown(f,9.219,13.08,top-.247)
  f.box(v,h+1.678,.026,1.616,3.513,.081,0x473b30)
  doorPanel(f,v,h+.063,.079,1.423,2.857,0x776353)
  for(let k=0;k<3;k++){
    const y=h+4.516+k*3.792
    if(k===1)f.box(v,y+1.16,.137,1.41,2.444,.29,pale)
    else casement(w,f,v,y,1.209,2.219,0x493e35,k?'closed':'plain')
    sill(f,v,y+2.46,1.738)
  }
  for(const u of [.334,8.956]){
    f.column(u,y+5.915,.188,.043,.054,11.985,0x795f46)
    for(let i=0;i<4;i++)f.column(u,y+1.15+i*2.765,.19,.078,.078,.062,iron)
  }
}
