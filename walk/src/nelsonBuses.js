import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {platform} from './forecourtPlan.js'
import {surfaces} from './parked.js'

// Stabled outside the walkable kerb. Zblace's terminal view of 20 Sept 2024
// shows the split door, yellow grab bars and standby display. Front and side
// profiles are from Kk70088's Commons views of Malta Public Transport BUS
// 111 (15 Oct 2024) and BUS 216, King Long XMQ6127CGWE (16 Oct, Valletta).
// The displays are examples from the terminal signs, not a live timetable.
const pi=Math.PI, sides=[-1,1], axles=[-3.071,3.071]
const charcoal=0x171a1d, black=0x101113, rubber=0x252527, trim=0x51555a,
  chrome=0xafb3b3, oldChrome=0x6d706f, orange=0xef8533, gold=0xf1af26, red=0xb91a16
const V=(...p)=>new T.Vector3(...p)
const bolt=new T.CylinderGeometry(1,1,1,6).rotateX(pi/2)
const cube=new T.BoxGeometry(),disc=new T.CylinderGeometry(1,1,1,18).rotateX(pi/2)
function lettering(w,name){
  const key='Nelson '+name
  if(w.mats[key])return w.mats[key]
  const c=document.createElement('canvas')
  c.width=768;c.height=104
  const k=c.getContext('2d')
  k.textBaseline='middle'
  if(name==='operator'){
    k.strokeStyle='#94db60';k.lineWidth=8;k.lineJoin='round'
    k.beginPath();k.moveTo(9,23);k.lineTo(112,23);k.lineTo(112,75);k.lineTo(9,75);k.closePath();k.stroke()
    for(const x of [32,89]){k.beginPath();k.arc(x,78,5,0,2*pi);k.stroke()}
    k.font='bold 78px Arial, sans-serif';k.fillStyle='#fafbf5'
    k.fillText('Malta Public Transport',136,55,615)
  }else if(name==='electric'){
    k.font='64px Arial, sans-serif';k.fillStyle='#a5e25b';k.fillText('100%',18,50,262)
    k.font='bold 83px Arial, sans-serif';k.fillStyle='#39b4de';k.fillText('electric',234,53,514)
  }else{
    k.fillStyle='#151917';k.fillRect(0,0,768,104)
    k.textAlign='center';k.font='bold 80px monospace'
    k.fillStyle='#ffa634';k.fillText(name,384,54,734)
    k.fillStyle='#241e19'
    for(let i=0;i<768;i+=6)k.fillRect(i,0,1.8,104)
    for(let i=0;i<104;i+=6)k.fillRect(0,i,768,1.8)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return w.mats[key]=new T.MeshBasicMaterial({name:key,map,alphaTest:.28,side:T.DoubleSide})
}

// Match the individual sloped slabs in counterscarp(), including the 126 mm
// kerb drop. The slabs have level transverse sections even at the curved end.
function road(f){
  const step=f.L/Math.ceil(f.L/2)
  return u=>{
    const l=Math.floor(u/step)*step,a=f.grade(l),t=(f.grade(l+step)-a)/step
    return a+(u-l)*t-.258+.132*Math.hypot(1,t)
  }
}

function coach(w,f,u,electric,name){
  const offset=1.894, [x,z]=f.at(u,offset),level=road(f)
  const [lo,hi]=axles.map(a=>level(u+a)),y=(lo+hi)/2,tilt=Math.asin((hi-lo)/6.142)
  const [white,glass,shadow]=surfaces(w,0xf4f4ed),[green]=surfaces(w,electric?0x93da39:0x83d12f)
  const render=(g,m)=>w.mesh(g,m,x,y,z,f.yaw,tilt)
  const put=(g,m,X,Y,Z,ry=0,rz=0)=>{
    if(rz)g.rotateZ(rz)
    if(ry)g.rotateY(ry)
    render(g.translate(X,Y,Z),m)
  }
  const box=(m,X,Y,Z,a,b,c,ry=0,rz=0)=>put(cube.clone().scale(a,b,c),m,X,Y,Z,ry,rz)
  const round=(m,X,Y,Z,a,b,c,r)=>put(new RoundedBoxGeometry(a,b,c,1,r),m,X,Y,Z)
  const line=(m,p,q,r=.019)=>{
    const A=V(...p),t=V(...q).sub(A),g=new T.CylinderGeometry(r,r,t.length(),6)
    const mid=A.addScaledVector(t,.5)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),t.normalize()))
    put(g,m,mid.x,mid.y,mid.z)
  }
  const disk=(m,X,Y,Z,r,h,ry=0)=>put((r<.042?bolt:disc).clone().scale(r,r,h),m,X,Y,Z,ry)
  const panel=(m,X,Y,Z,a,b,ry)=>put(new T.PlaneGeometry(a,b),m,X,Y,Z,ry)
  const text=(title,...args)=>panel(lettering(w,title),...args)
  function shade(A,B,a,b){
    const g=new T.PlaneGeometry(a,b,12,1).rotateX(-pi/2),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const t=A+p.getX(i)
      p.setXYZ(i,t,level(u+t)-y+.013,B+p.getZ(i))
    }
    w.mesh(g,shadow,x,y,z,f.yaw)
  }
  shade(0,0,13.83,3.384)
  box(charcoal,0,.581,0,11.57,.53,1.841)
  round(charcoal,0,2.006,0,11.763,1.726,2.49,.098)
  round(white,0,2.911,0,11.943,.179,2.488,.079)
  if(electric){
    round(white,-.044,3.126,0,11.854,.516,2.455,.218)
    round(green,-5.184,3.126,0,1.538,.527,2.468,.207)
    round(green,5.698,3.107,0,.536,.548,2.44,.231)
    for(const s of sides)box(trim,-.16,3.032,1.232*s,10.996,.014,.011)
  }else{
    round(white,-.296,3.055,0,5.342,.301,1.728,.138)
    for(const j of [-1,0,1])put(new T.CylinderGeometry(.501,.501,.029,18),trim,j*1.373,3.206,0)
    for(const s of sides)for(let j=0;j<3;j++)
      box(trim,-1.881+j*1.689,3.069,s*.864,1.309,.068,.017)
    round(white,3.867,2.997,0,1.052,.12,1.422,.065)
  }
  // A continuous cut-out skirt around each wheel. The diagonal paint line
  // belongs to the sheet metal, leaving the wheel wells and glass clear.
  for(const s of sides){
    const D=s*1.246
    const sideShape=(sh,m)=>put(new T.ShapeGeometry(sh,12),m,0,0,D)
    const skirt=(sh,X)=>{
      sh.lineTo(X-.529,.462)
      sh.absarc(X,.462,.529,pi,0,true)
      sh.lineTo(X+.529,.213)
    }
    const rear=new T.Shape().moveTo(-5.795,.213).lineTo(-3.6,.213)
    skirt(rear,axles[0])
    rear.lineTo(2.421,.213).lineTo(-1.292,1.249).lineTo(-5.795,1.249).closePath()
    sideShape(rear,green)
    const nose=new T.Shape().moveTo(2.421,.213).lineTo(2.542,.213)
    skirt(nose,axles[1])
    nose.lineTo(5.821,.213).lineTo(5.821,1.249).lineTo(-1.292,1.249).closePath()
    sideShape(nose,white)
    for(const a of axles){
      const tyre=0x1c1c1e
      shade(a,s*1.075,1.115,.761)
      disk(black,a,.513,s*.927,.445,.048)
      disk(tyre,a,.447,s*1.077,.452,.306)
      disk(rubber,a,.447,s*1.227,.394,.028)
      disk(trim,a,.447,s*1.245,.264,.031)
      disk(a>0?chrome:oldChrome,a,.447,s*1.264,.228,.024)
      disk(black,a,.447,s*1.279,.144,.016)
      disk(trim,a,.447,s*1.291,.103,.062)
      for(let j=0;j<8;j++){
        const q=j*pi/4,dx=Math.sin(q),dy=Math.cos(q)
        disk(charcoal,a+.185*dx,.447+.185*dy,s*1.283,.026,.012)
        disk(a>0?0xac5250:chrome,a+.121*dx,.447+.121*dy,s*1.297,.015,.014)
      }
      const arch=new T.TorusGeometry(.514,.024,4,20,pi)
      put(arch,rubber,a,.462,D)
      box(black,a-.535,.251,s*1.094,.037,.277,.251)
    }
    const divisions=[-5.74,-4.217,-2.698,-1.29,.084,1.719,3.241,4.11,5.769]
    for(let j=1;j<divisions.length;j++){
      const a=divisions[j-1],b=divisions[j],q=(b+a)/2
      if(s<0&&(j===4||j===8))continue
      panel(glass,q,1.959,s*1.253,b-a-.032,1.376,s<0?pi:0)
      box(trim,q,2.384,s*1.259,b-a-.04,.018,.019)
      box(black,q,1.247,s*1.249,b-a,.026,.032)
    }
    for(const v of [-4.218,-2.374,-.124,1.284,2.472,4.022]){
      if(s<0&&v<.075&&v>-1.31)continue
      box(0x525851,v,.732,s*1.25,.013,1.018,.01)
    }
    for(const v of [-4.625,-1.713,2.489,3.794])box(orange,v,.868,s*1.258,.106,.041,.021)
    for(let j=0;j<8;j++)box(0x404737,-5.112,.356+j*.063,D+s*.014,.895,.033,.021)
    text('operator',1.631,2.732,s*1.262,1.976,.218,s<0?pi:0)
    if(electric)text('electric',-2.811,1.962,s*1.264,2.317,.521,s<0?pi:0)
    // Rear view arms, mirror heads and cab-side paint strip.
    box(white,5.758,1.857,s*1.258,.064,1.953,.049)
    line(charcoal,[5.512,2.681,D],[5.904,2.741,s*1.515],.033)
    line(charcoal,[5.904,2.741,s*1.515],[6.175,2.608,s*1.537],.032)
    line(charcoal,[6.175,2.609,s*1.537],[6.159,2.243,s*1.537],.026)
    round(electric?black:0xf5be25,6.156,2.249,s*1.538,.134,.447,.217,.063)
    panel(glass,6.084,2.251,s*1.538,.172,.38,-pi/2)
  }
  // Twin glazed doors are on the passenger's left in Malta. Use gold
  // handholds on the opening leaves, with the entrance lip below the glass.
  for(const [c,b]of [[4.902,1.597],[-.608,1.366]]){
    box(black,c,1.389,-1.264,b,2.343,.042)
    for(const s of sides){
      const p=c+s*b*.246
      panel(glass,p,1.403,-1.292,b*.439,1.983,pi)
      const q=p+s*b*.159,r=p-s*b*.163
      line(gold,[q,1.462,-1.304],[p,1.391,-1.304],.021)
      line(gold,[p,1.391,-1.304],[r,1.262,-1.304],.021)
      line(gold,[q,1.134,-1.304],[p,1.044,-1.304],.021)
      line(gold,[p,1.044,-1.304],[r,.87,-1.304],.021)
      box(trim,q,1.74,-1.301,.026,1.013,.013)
      if(electric)line(chrome,[q,2.204,-1.309],[r,1.704,-1.309],.016)
    }
    box(rubber,c,2.557,-1.287,b+.05,.082,.074)
    box(chrome,c,.229,-1.286,b-.084,.049,.055)
  }
  for(const [a,h,col] of [[3.927,1.135,0x174792],[3.726,1.135,0x174792],[3.533,1.135,red],[3.818,.992,gold]]){
    disk(col,a,h,-1.269,.066,.015)
    disk(white,a,h+.024,-1.282,.012,.008)
    line(white,[a-.018,h-.031,-1.282],[a+.009,h+.005,-1.282],.009)
  }
  box(black,3.819,2.736,-1.258,1.991,.208,.027)
  if(name)text(name,3.819,2.736,-1.278,1.799,.146,pi)
  // Rounded windscreen, white centre band and separated lamp pockets.
  round(green,5.805,.484,0,.404,.559,2.488,.101)
  round(white,5.808,1.015,0,.383,.659,2.465,.081)
  round(black,5.745,2.023,0,.387,1.752,2.446,.123)
  const screen=new T.PlaneGeometry(2.393,1.565,16,5).rotateY(pi/2)
  const p=screen.attributes.position
  for(let i=0;i<p.count;i++){
    const t=p.getZ(i)/1.197
    p.setX(i,6.055-.108*t**4-p.getY(i)*.011)
  }
  screen.computeVertexNormals()
  put(screen,glass,0,2.011,0)
  box(black,6.054,2.577,0,.044,.332,1.924)
  if(name)text(name,6.079,2.577,0,1.857,.246,pi/2)
  if(electric){
    // The electric nose has an extra lime band immediately below the
    // windscreen and a narrow, perforated strip linking the lamp pods.
    box(green,6.004,1.146,0,.021,.145,2.334)
    box(trim,6.008,.681,0,.034,.104,1.222)
    for(let i=-13;i<=13;i++)box(chrome,6.026,.685,i*.042,.013,.036,.019)
  }
  for(const s of sides){
    const q=s*.658
    line(black,[6.011,1.067,s*.926],[6.089,1.32,q],.025)
    line(black,[6.089,1.319,q],[6.077,1.341,s*.069],.023)
    line(trim,[6.076,1.345,s*.059],[6.075,1.324,s*.966],.018)
    round(trim,6.012,.625,s*.895,.061,.248,.634,.027)
    for(let j=0;j<3;j++){
      const v=s*(.697+j*.188)
      disk(black,6.052,.598+.033*j,v,.079,.033,pi/2)
      disk(chrome,6.071,.598+.033*j,v,.06,.018,pi/2)
      disk(0xfffbdb,6.082,.61+.033*j,v,.039,.011,pi/2)
    }
    box(trim,6,.376,.974*s,.038,.064,.21)
    box(chrome,6.023,.376,.975*s,.021,.038,.171)
    if(electric)for(let j=0;j<6;j++)disk(white,6.014,.331+j*.009,s*(.561+.046*j),.012,.011,pi/2)
  }
  box(black,6.016,.402,0,.024,.162,.582)
  box(white,6.032,.402,0,.016,.114,.511)
  box(0x2a51a3,6.045,.402,.219,.015,.114,.045)
  disk(chrome,6.015,.891,0,.083,.043,pi/2)
  disk(black,6.042,.891,0,.053,.022,pi/2)
  // Rear hatch, inset glass, engine vents and lamp stacks face the
  // main square as the line of buses runs down Vjal Nelson.
  round(green,-5.772,1.47,0,.412,2.567,2.48,.113)
  round(black,-5.805,2.08,0,.401,1.539,2.381,.111)
  panel(glass,-6.009,2.139,0,2.192,1.249,-pi/2)
  const route=name.match(/^\d+/)?.[0]
  if(route)text(route,-6.017,2.574,.738,.286,.208,-pi/2)
  text('operator',-6.017,1.69,0,1.658,.173,-pi/2)
  box(black,-5.987,.986,0,.021,.558,1.768)
  for(let i=0;i<10;i++)box(electric?green:trim,-6.006,.746+i*.055,0,.055,.024,1.756)
  box(black,-5.993,.502,0,.03,.177,.601)
  box(white,-6.017,.502,0,.018,.119,.536)
  box(0x26457a,-6.035,.502,-.233,.012,.118,.05)
  for(const s of sides){
    round(trim,-5.964,.946,s*1.036,.115,.82,.221,.052)
    for(let j=0;j<4;j++){
      disk(black,-6.029,.661+.183*j,s*1.036,.079,.025,pi/2)
      disk([red,chrome,orange,red][j],-6.046,.661+.183*j,s*1.036,.065,.02,pi/2)
    }
    box(red,-5.979,.371,s*.864,.022,.054,.207)
  }
}

export function nelsonBuses(w,front){
  const near=front(platform[0],platform[1]),far=front(platform[1],platform[2])
  coach(w,near,10.321,false,'SORRY NOT IN SERVICE')
  coach(w,near,29.706,true,'1   L-ISLA')
  coach(w,far,28.223,false,'')
}
