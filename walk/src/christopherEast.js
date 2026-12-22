import * as T from 'three'
import {surface,glass} from './storefront.js'

// Ring 298475113, from Old Bakery uphill to the Strait Street corner.
// [centre, clear opening, reveal depth, lintel above the local pavement].
// The high row starts 19.24 m from the corner on VBL's elevation.
export const christopherEastDoors=[
  [2.405,1.34,.37,3.57],[4.46,1.34,.41,3.21],[6.732,1.31,.435,4.12],
  [10.671,1.24,.481,2.71],[13.695,1.45,.654,2.67],[17.05,1.36,.733,2.667],
  [24.536,1.34,.432,3.097],[26.803,1.36,.459,2.795],
  [28.948,1.195,.471,3.216],[30.547,1.24,.462,3.034],
  [32.572,1.324,.434,2.861],[35.15,1.295,.488,2.63],
  [37.327,1.336,.872,2.555],[39.435,1.226,.46,2.674]
]
const stone='stone',ivory='light',dark='dark',iron=0x282827,walnut=0x543229
const moss=0x284535,forest=0x19382f,smoke=0x344145,linen=0xe6decb,chestnut=0x815031
const gold=0xb69761,blue=0x232c57,oak=0xc08b51,pi=Math.PI,sides=[-1,1]
const gate=q=>['br-gates',933,1250,q] // portrait proof after EXIF orientation
const gateGlazing=gate([405,360,426,375,426,453,405,438])
const gatePanel=gate([407,484,454,513,454,568,407,540])
const gateTimber=gate([170,725,219,744,212,987,158,981])
const gateSide=gate([299,329,337,311,337,413,294,426])
const plate=new T.BoxGeometry(1,1,1),paint=new T.MeshLambertMaterial({name:'St Christopher painted joinery'})

// Keep small louvres, sash bars, lattice and railings on one instanced draw.
function joinery(w,f){
  const bars=[]
  function batten(...args){bars.push(args)}
  function finish(){
    const m=new T.InstancedMesh(plate,paint,bars.length),p=new T.Vector3(),s=p.clone()
    const e=new T.Euler(),q=new T.Quaternion(),matrix=new T.Matrix4(),tint=new T.Color()
    for(const [i,[u,y,d,b,h,t,c,a=0,pitch=0]] of bars.entries()){
      const [x,z]=f.at(u,d)
      q.setFromEuler(e.set(pitch,f.yaw,a,'YXZ'))
      m.setMatrixAt(i,matrix.compose(p.set(x,y,z),q,s.set(b,h,t)))
      m.setColorAt(i,tint.setHex(c))
    }
    m.name='St Christopher Street · slats, mullions and rails'
    m.matrixAutoUpdate=false;m.receiveShadow=m.castShadow=true
    m.computeBoundingSphere();w.scene.add(m)
    const {center,radius}=m.boundingSphere
    w.tick(()=>{m.visible=Math.hypot(w.camera.position.x-center.x,w.camera.position.z-center.z)<radius+146})
  }
  return {...f,batten,finish,w}
}

function cord(f,pts,r,m=iron){
  const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(c,Math.max(6,pts.length*2),r,5,false),m)
}
function border(f,u,y,d,b,h,t,n,m){
  for(const s of sides){
    f.batten(u+s*(b-t)/2,y+h/2,d,t,h,n,m)
    f.batten(u,y+t/2+(1+s)*(h-t)/2,d,b-t,t,n,m)
  }
}
// A common atlas for the shop's three fabric leaves, the lantern, number
// tablets and the painted fascia. Each piece keeps its own surface normals.
function lettering(){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=1024
  const ctx=canvas.getContext('2d')
  const rect=(x,y,b,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,b,h)}
  const path=(xy,r,c)=>{
    ctx.beginPath();ctx.lineWidth=r;ctx.strokeStyle=c
    for(const [x,y]of xy)ctx.lineTo(x,y)
    ctx.stroke()
  }
  const label=(text,x,y,width,font,c)=>{
    ctx.textAlign='center';ctx.fillStyle=c;ctx.font=font;ctx.fillText(text,x,y,width)
  }
  rect(0,0,1024,1024,'#eee2c6')
  for(let x=0;x<756;x++){
    const a=Math.round(6*Math.sin(.029*x)+2*Math.sin(.16*x)+3*Math.sin(.084*x))
    rect(x,0,1,426,'rgb('+(24+a)+','+(34+a)+','+(80+a)+')')
  }
  ctx.fillStyle='#efefe9';ctx.beginPath();ctx.arc(378,215,88,0,2*pi);ctx.fill()
  for(const pts of [[[354,191],[354,309]],[[365,192],[365,230]],[[353,257],[386,190]],[[365,310],[365,259],[402,190],[402,309]],[[390,214],[390,309]]])
    path(pts,4.4,'#222e56')
  label('縁',378,337,34,'26px serif','#f1eee7')
  label('J A P A N E S E   B I S T R O T',378,362,167,'12px sans-serif','#edece3')
  for(const x of [5,244,254,495,505,746])path([[x,16],[x,402]],2,'#151b37')
  for(let y=40;y<401;y+=4)rect(0,y,754,1,'rgba(252,246,234,.023)')
  rect(760,0,264,539,'#dd4157')
  for(let k=0;k<3;k++){
    const ch='居酒屋'[k]
    ctx.textAlign='center';ctx.font='bold 128px serif'
    ctx.lineWidth=10;ctx.strokeStyle='#f6e6d7'
    ctx.strokeText(ch,892,152+125*k,146)
    label(ch,892,152+125*k,146,'bold 128px serif','#241f30')
  }
  for(let i=2;i<539;i+=12){rect(760,i,264,3,'#631c413a');rect(760,i+4,264,2,'#ffccd736')}
  rect(0,564,1024,221,'#c5ac87');rect(8,571,1008,207,'#e0d4b9')
  for(let i=0;i<1150;i++){
    const x=i*973.675%1010,y=i*67.73%205
    rect(10+x,572+y,1+9*Math.sin(i*4)**2,3,'rgba(124,97,63,.18)')
  }
  for(const [offset,color] of [[5,'#896447'],[0,'#b45c50']])
    label('PAUL’S  STORE',515+offset,734+offset,854,'italic bold 157px Georgia,serif',color)
  for(let i=0;i<4;i++){
    rect(i*256,822,256,202,'#dbd4bb')
    label(['132','137','138','139'][i],i*256+128,968,225,'bold 145px Georgia,serif','#476254')
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=5
  const mat=new T.MeshStandardMaterial({map,roughness:.87,name:'St Christopher · cloth, signs and address plates',side:T.DoubleSide})
  return (f,u,y,d,g,x,t,width,h)=>{
    const uv=g.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,(x+uv.getX(i)*width)/1024,1-(t+h*(1-uv.getY(i)))/1024)
    f.solid(u,y,d,g,mat)
  }
}

// Segmental fanlights have a flat spring, a shallow rise and multiple
// concentric haunches. A single half ellipse would make a much deeper arch.
function arc(f,u,y,d,b,h,r,t,m){
  const pts=[],idx=[],steps=16
  for(let j=0;j<=steps;j++){
    const k=j/steps*2-1
    for(const [v,z]of [[0,0],[0,t],[r,t],[r,0]])
      pts.push((b*.5+v)*k,(1-k*k)*h+v*(1-.34*k*k),z)
    if(j)for(let n=0;n<4;n++){
      const p=4*j-4+n,q=4*j-4+(n+1)%4
      idx.push(p,p+4,q,q,p+4,q+4)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  g.setIndex(idx);g.computeVertexNormals();f.solid(u,y,d,g,m)
}
function scrollwork(f,u,y,d,b,h,m){
  // Tangent wire curls in the iron fanlights and flush Juliet grilles.
  const pitch=b/4
  for(let n=0;n<4;n++){
    const cx=u+(n-1.5)*pitch
    const pts=[]
    for(let i=0;i<=12;i++){
      const k=i/12,r=(.36-.29*k),a=-pi*.64+2.516*pi*k
      pts.push([cx+(n%2?-1:1)*Math.cos(a)*r*pitch,y+h*(.51+Math.sin(a)*r),d])
    }
    cord(f,pts,.011,m)
  }
}
function fan(f,u,y,b,h,rise,d=.067){
  const g=new T.PlaneGeometry(b,h+rise,14,1),v=g.attributes.position
  for(let j=0;j<v.count;j++)if(v.getY(j)>0)v.setY(j,v.getY(j)-rise*(2*v.getX(j)/b)**2)
  f.solid(u,y+(h+rise)*.5,d,g,0x292722)
  scrollwork(f,u,y,d+.022,b,h+rise*.57,0x665749)
  f.batten(u,y,d+.037,b+.061,.052,.049,0x443e32)
}
function jamb(f,u,y,b,h,arched,rise=.22){
  for(const [r,d,t,m] of [[.188,.035,.138,stone],[.133,.124,.092,ivory],[.062,.167,.068,stone]]){
    for(const s of sides)f.box(u+s*(b+r)/2,y+h*.5,d,r,h+.072,t,m)
    if(arched)arc(f,u,y+h,d-t*.5,b,rise,r,t,m)
    else f.box(u,y+h+r*.5,d,b+2*r,r,t,m)
  }
  for(const s of sides)f.box(u+s*(b+.161)/2,y+.223,.107,.21,.489,.241,ivory)
}
function threshold(f,u,b,depth,y,up,m){
  const t=up+.17,d=.218
  f.box(u,y+up-t/2-.029,(d-depth)/2,b+.035,t,d+depth,m)
  f.box(u,y+up-.029,(d-depth)/2+.037,b+.058,.059,d+depth+.038,m)
  f.w.block(...f.at(u,.147),b+.112,.314,f.yaw)
}
function plaque(f,u,y,i){
  f.box(u,y,.276,.205,.126,.031,0xb2a68c)
  f.ink(f,u,y,.293,new T.PlaneGeometry(.196,.119),i*256+4,832,248,177)
}
function portal(f,j,m,up=.144){
  const [u,b,depth,h]=christopherEastDoors[j],y=f.grade(u)
  const arched=j===5||j>=6,rise=j===5?.616:.203
  const fanH=j===5?.056:j===2?.694:j<2?.726:j===12?.043:.299
  const a=h-up-fanH,v=y+up,d=-depth+.065
  const isN=j===12
  threshold(f,u,b,depth,y,up,isN?0x666974:dark)
  jamb(f,u,y,b,h,arched,rise)
  if(arched||j===2)fan(f,u,y+h-fanH,b,fanH,rise*(arched?1:0))
  else if(j<2){
    f.box(u,y+h-fanH/2,-.201,b,fanH,.071,0x49403b)
    border(f,u,y+h-fanH,-.141,b,fanH,.067,.075,m)
    f.box(u,y+h-fanH-.075,-.066,b,.142,.19,ivory)
  }
  if(j>=6){
    f.box(u,y+h+rise+.106,.187,.266,.463,.171,ivory)
    if(j===6||j===7||isN)plaque(f,u,y+h+rise+.091,isN?3:j===6?1:2)
  }
  if(j===1)plaque({...f.inset(.222),ink:f.ink},u,y+h-fanH-.062,0)
  if(j===4){store(f,u,v,b,a,d);return}
  if(isN){bistrot(f,u,v,b,a);return}
  f.box(u,v+a/2,d-.032,b,a,.062,m)
  for(const s of sides){
    const x=u+s*b*.25
    if(j===6)surface(f,gateTimber,x,v+.56,d+.008,b*.5-.07,a-.692)
    if([7,10].includes(j)){
      for(let k=-2;k<=2;k++)f.batten(x+k*.116,v+a*.5,d+.024,.111,a-.083,.023,m)
    }else{
      border(f,x,v+.071,d+.041,b*.5-.09,a-.141,.051,.055,m)
      border(f,x,v+.563,d+.064,b*.5-.205,a-.739,.03,.031,j===2?chestnut:m)
      f.batten(x,v+.31,d+.039,b*.5-.187,.349,.043,m)
    }
    f.ball(x-s*.072,v+1.011,d+.119,.047,.048,.049,gold,8)
    f.solid(x-s*.072,v+.964,d+.153,new T.TorusGeometry(.051,.011,4,10),gold)
  }
  f.batten(u,v+a*.5,d+.073,.049,a,.038,m)
  f.batten(u-.167,v+.784,d+.079,.23,.056,.047,0x3c3427)
  if(j<6){
    f.box(u+b/2+.26,v+1.27,.075,.077,.196,.044,iron)
    f.ball(u+b/2+.26,v+1.27,.102,.016,.025,.025,gold)
  }
}

// Match number 139 as photographed from the pavement. Shelves at the
// back remain visible through the two separate runs of narrow oak slats.
function bistrot(f,u,y,b,h){
  const {box,batten,solid,column}=f
  box(u,y+h/2,-.833,b,h,.04,0x30231e)
  for(let j=0;j<4;j++){
    const v=y+.499+j*.363
    batten(u,v,-.722,b-.041,.036,.181,chestnut)
    batten(u,v+.286,-.746,b-.195,.025,.022,0xffcd83)
    for(let i=0;i<8;i++){
      const x=u+(i-3.5)*.144,z=-.721+.032*Math.sin(i+j)
      const k=.125+.022*((i+j)%4)
      column(x,v+k/2+.02,z,.032,.043,k,[0x855126,0x445532,0x59342a][(i+j)%3],6)
      column(x,v+k+.057,z,.013,.019,.075,0xa07b46,6)
      column(x,v+k*.53,z,.04,.04,.068,i%3?0xe5cf9a:0x6e2724,6)
    }
  }
  for(const s of sides){
    const x=u+s*b/4,d=s===1?-.136:-.179
    glass(f.w,f,x,y,d-.036,b*.5,h)
    border(f,x,y,d,b*.5,h,.052,.05,oak)
    for(let i=-7;i<=7;i++)batten(x+i*(b*.5-.095)/16,y+h/2,d+.008,.0155,h-.058,.033,i%3?oak:0xb17d4b)
    for(let i=1;i<=3;i++)batten(x,y+i*h/4,d+.003,b/2-.068,.031,.036,oak)
    batten(x,y+.038,d+.013,b/2,.065,.05,chestnut)
  }
  batten(u,y+h-.027,.016,b+.038,.032,.034,oak)
  for(let i=0;i<7;i++)batten(u+(i-3)*.193,y+h-.064,.033,.047,.113,.028,blue)
  for(let i=0;i<3;i++){
    const g=new T.PlaneGeometry(.383,.628,14,11),p=g.attributes.position
    for(let j=0;j<p.count;j++){
      const x=p.getX(j),t=.5-p.getY(j)/.628,r=i*.8+x*18
      p.setZ(j,.022*Math.sin(r)*(1-.38*t)+.008*Math.cos(r*2.7+t*5)+.055*t*t)
      p.setY(j,p.getY(j)-t*(.008*Math.cos(10*x)+.009*Math.sin(15*x+.8*i)))
    }
    g.computeVertexNormals()
    f.ink(f,u+(i-1)*.389,y+h-.378,.031,g,250*i+1,10,248,400)
  }
  // Side hook, end caps, paper ribs and separately curved inked face.
  const x=u+1.078,v=y+h+.026,z=.367
  box(x,v+.427,.111,.257,.218,.074,0x7b6959)
  cord(f,[[x,v+.53,.134],[x,v+.541,.319],[x,v+.482,z],[x,v+.398,z]],.012)
  const sections=[[-.381,.088],[-.355,.152],[-.321,.185],[-.267,.201],[-.17,.21],[.17,.21],[.258,.199],[.315,.182],[.35,.142],[.369,.082]]
  const lamp=new T.LatheGeometry(sections.map(([h,r])=>new T.Vector2(r,h)),24)
  solid(x,v,z,lamp,0xc93746)
  const panel=new T.LatheGeometry(sections.map(([h,r])=>new T.Vector2(r+.002,h)),20,-1.455,2.91)
  f.ink(f,x,v,z,panel,763,1,256,535)
  for(let k=-14;k<=14;k++){
    const r=.21-Math.max(0,Math.abs(k)-7)**2*.000886
    solid(x,v+k*.024,z,new T.TorusGeometry(r+.001,.0034,3,20).rotateX(pi/2),0xce4053)
  }
  for(const s of sides)column(x,v+s*.383,z,.086,.086,.045,iron,14)
  column(x,v-.429,z,.006,.006,.068,iron,6)
  f.w.block(...f.at(x,.254),.421,.535,f.yaw)
}
function store(f,u,y,b,h,d){
  const {box,batten}=f
  const cream=0xb4aa80,mint=0x609984
  for(const s of sides){
    const x=u+s*b/4
    batten(x,y+h/2,d,b*.5,h,.057,0x62755b)
    for(let k=-2;k<=2;k++)batten(x+.125*k,y+h*.5,d+.036,.12,h-.136,.027,[0x58755c,0x6e805f,0x5b7153][(k+3)%3])
    border(f,x,y+.047,d+.055,b*.5-.05,h-.06,.052,.043,0x807859)
    batten(x,y+.55,d+.06,b*.5-.015,.072,.058,cream)
    batten(x,y+1.5,d+.09,.056,1.861,.026,0x858460)
    const edge=u+s*(b+.458)/2
    box(edge,y+h/2,.118,.497,h,.142,mint)
    border(f,edge,y,.202,.47,h,.033,.032,0x8a9471)
    batten(edge,y+.813,.203,.426,.046,.04,0x655c49)
    batten(edge,y+.197,.204,.47,.395,.018,0x777756)
  }
  box(u,y+1.456,d+.077,.343,.219,.075,0xb4a283)
  for(let j=0;j<4;j++)batten(u,y+1.407+j*.032,d+.121,.181,.009,.011,0x887052)
  box(u,y+h+.117,.211,2.554,.423,.302,0xa19170)
  f.ink(f,u,y+h+.124,.366,new T.PlaneGeometry(2.518,.392),0,563,1024,221)
  for(const s of sides){
    box(u+s*1.137,y+h+.135,.396,.096,.101,.045,0x75573e)
    if(s===-1)f.ball(u+s*1.137,y+h+.143,.464,.079,.079,.079,linen)
  }
  const v=y+h+.263
  box(u,v+.361,.058,1.219,.729,.094,0x302f27)
  border(f,u,v,.108,1.265,.828,.072,.126,linen)
  for(let k=-1;k<=1;k++)batten(u+k*.352,v+.368,.152,.017,.63,.025,iron,k*.754)
  f.w.block(...f.at(u,.092),2.53,.262,f.yaw)
}
function bracket(f,x,y,d,scroll){
  f.box(x,y-.098,d*.49,.218,.204,d+.025,ivory)
  f.box(x,y-.262,d*.385,.192,.196,d*.774,stone,0,-.177)
  f.box(x,y-.408,d*.239,.178,.205,d*.532,ivory,0,-.48)
  f.box(x,y-.535,.104,.152,.167,.171,stone)
  if(scroll){
    for(const s of sides){
      const line=[[.086,.538],[.219,.465],[.357,.382],[.505,.354],[.655,.26],[.61,.187],[.534,.219],[.563,.264]]
      cord(f,line.map(([z,h])=>[x+s*.098,y-h,d*z]),.023,0xd7bd97)
    }
  }
}
function gallery(f,x,y,b,n,body,lip,style=0){
  const {box,batten}=f,d=.787,p=b/n,h=2.312
  box(x,y+h*.5,d*.48,b,h,d*.959,body)
  const count=n===6?4:3
  for(let k=0;k<count;k++){
    const u=x+(b-.38)*(k/(count-1)-.5)
    if(style===1){
      cord(f,[[u,y-.517,.039],[u,y-.433,.121],[u,y-.207,.329],[u,y-.115,.546],[u,y-.082,.835]],.019,0x583b31)
      batten(u,y-.09,.423,.046,.038,.784,0x583b31)
      batten(u,y-.296,.079,.041,.461,.035,0x583b31)
    }else if(style===2||style===3)bracket(f,u,y-.145,.873,style===2)
    else f.box(u,y-.173,.297,.197,.185,.494,stone,0,-.206)
  }
  if(style===2||style===3){
    box(x,y-.098,.405,b+.193,.166,.956,ivory)
    box(x,y-.193,.395,b+.061,.051,.816,stone)
  }else box(x,y-.041,.414,b+.116,.093,.83,lip)
  for(const [v,r,t]of [[.066,.117,.098],[.708,.082,.12],[.809,.057,.064],[1.877,.051,.035],[2.298,.116,.137],[2.382,.069,.216]])
    batten(x,y+v,(d+t)/2,b+(v>2?.249:.085),r,d+t,v===.708||v===2.298?body:lip)
  for(let j=0;j<n;j++){
    const u=x+(j-(n-1)/2)*p
    if(style===1||lip===0xb89b74)surface(f,gateGlazing,u,y+.83,d-.011,p-.045,.999)
    else batten(u,y+1.346,d-.032,p-.052,1.025,.055,j%3?0x45575c:0x354a54)
    batten(u,y+2.079,d-.015,p-.047,.336,.036,j%2?0x748081:0x697476)
  }
  for(let j=0;j<=n;j++)batten(x+(j-n/2)*p,y+1.523,d+.005,.058,1.492,.101,body)
  for(let j=0;j<n/2;j++){
    const u=x+(j+.5-n/4)*p*2
    if(lip===0xb89b74)surface(f,gatePanel,u,y+.135,d-.013,2*p-.11,.501)
    else batten(u,y+.391,d-.021,2*p-.229,.383,.066,lip)
    border(f,u,y+.136,d+.011,2*p-.096,.499,.038,.063,body)
  }
  for(const s of sides){
    const u=x+s*(b*.5+.008)
    if(style===1)surface({solid:(a,v,d,g,m)=>f.solid(u,v,.392,g.rotateY(s*pi/2),m)},gateSide,0,y+.85,0,.666,.985)
    else batten(u,y+1.526,d*.5,.04,1.495,.63,0x45565c)
    for(const a of [.035,.393,.751])batten(u,y+1.16,a,.073,h,.062,body)
    for(const v of [.746,1.868,2.266])batten(u,y+v,.387,.095,.051,d,lip)
    batten(u,y+.385,.377,.051,.461,.519,lip)
  }
  if(style===2)for(let i=0;i<24;i++)batten(x+(i-11.5)*b/24,y+2.439,.475,b/24-.011,.044,1.048,0x78726a,0,.042)
}

function rail(f,u,y,b,d,m=iron,curls=false){
  const {batten}=f
  for(const v of [.065,.177,.74,.872]){
    batten(u,y+v,d,b+.05,.035,.046,m)
    for(const s of sides)batten(u+s*b*.5,y+v,d*.5,.04,.038,d,m)
  }
  const n=Math.ceil(b/.159)
  for(let i=0;i<=n;i++)batten(u+b*(i/n-.5),y+.437,d,.021,.876,.025,m)
  for(const s of sides)for(let z=.167;z<d-.074;z+=.144)
    batten(u+s*b*.5,y+.44,z,.024,.859,.024,m)
  if(curls){
    scrollwork(f,u,y+.141,d+.022,b,.616,m)
    for(const v of [.116,.813])f.solid(u,y+v,d+.018,new T.TorusGeometry(.049,.012,4,10),m)
  }
}
function shutters(f,u,y,b,h,m){
  const n=Math.ceil(h/.078)
  f.batten(u,y+h*.5,.178,b,h,.038,0x171e1c)
  for(let i=0;i<n;i++)f.batten(u,y+(i+.44)*h/n,.209,b-.036,.054,.042,m,0,.29)
  border(f,u,y,.213,b,h,.046,.057,m)
  f.batten(u,y+h*.514,.233,b,.043,.036,m)
}
function windowBay(f,u,y,b,h,flags=''){
  const arched=flags.includes('a'),open=flags.includes('o'),green=flags.includes('g')
  const m=green?forest:flags.includes('p')?linen:iron
  f.box(u,y+h*.5,.082,b+.041,h,.073,0x4a4035)
  f.batten(u,y+h*.5,.13,b-.014,h-.029,.031,open?0x29322e:0x566365)
  border(f,u,y,.165,b,h,.068,.044,m)
  f.batten(u,y+h/2,.172,.05,h,.059,m)
  for(const v of [.383,.791])f.batten(u,y+h*v,.172,b,.042,.045,m)
  for(const s of sides){
    f.box(u+s*(b+.091)*.5,y+h*.5,.114,.104,h+.066,.135,ivory)
    if(open)shutters(f,u+s*b*.763,y+.024,b*.453,h-.029,forest)
  }
  if(arched){
    const g=new T.PlaneGeometry(b,.261,10,1),v=g.attributes.position
    for(let j=0;j<v.count;j++)if(v.getY(j)>0)v.setY(j,v.getY(j)-.254*(2*v.getX(j)/b)**2)
    f.solid(u,y+h+.13,.143,g,0x374244)
    arc(f,u,y+h,.032,b,.26,.13,.145,ivory)
    arc(f,u,y+h,.123,b,.26,.048,.089,stone)
    f.box(u,y+h+.321,.181,.151,.194,.116,ivory)
  }else f.box(u,y+h+.047,.092,b+.229,.103,.185,stone)
  f.box(u,y-.065,.132,b+.292,.126,.257,ivory)
  if(flags.includes('r'))rail(f,u,y,b+.048,.226,flags.includes('p')?0x8b8e84:iron,flags.includes('c'))
  if(flags.includes('f')){
    f.batten(u,y+.082,.271,b,.021,.027,iron)
    for(let j=-1;j<=1;j++){
      const a=u+j*.269
      f.column(a,y+.079,.224,.109,.074,.155,j?0x9c563b:linen)
      for(let k=0;k<4;k++){
        const x=a+.073*Math.sin(5*k),z=.231+.084*Math.cos(4*k)
        f.ball(x,y+.173+k*.013,z,.092,.086,.094,k%2?0x506437:0x637539,5)
        f.ball(x,y+.238+k*.015,z,.049,.053,.053,k%2?0x9d1f4b:0xd74d80,5)
      }
    }
  }
}
function pipe(f,u,top,color){
  const a=f.grade(u)+.082
  f.column(u,(top+a)/2,.106,.056,.056,top-a,color,8)
  for(let y=a+.203;y<top-.08;y+=1.947){
    f.column(u,y,.106,.069,.073,.086,color,8)
    f.batten(u,y,.061,.188,.03,.027,iron)
  }
}
function lamp(f,u,y){
  f.batten(u,y+.028,.111,.079,.121,.138,iron)
  f.column(u,y+.015,.249,.09,.05,.188,linen,6)
  f.column(u,y+.147,.249,.026,.131,.081,iron,6)
  f.column(u,y-.107,.249,.072,.018,.078,iron,6)
  for(const s of sides)f.batten(u+s*.063,y,.296,.012,.198,.014,iron,-s*.131)
  f.ball(u,y+.211,.249,.028,.031,.027,iron,6)
}
function houses(f){
  const {box,batten}=f
  for(const [j,m,k] of [[0,0x442c20,.143],[1,0x713b28,.167],[2,walnut,.272],[3,0x643b29,.211],[4,forest,.174],[5,forest,.169]])portal(f,j,m,k)
  // The central panelled door is a storey taller than its neighbours.
  const a=f.grade(6.732)+4.12
  box(6.732,a+.203,.138,1.936,.141,.374,ivory)
  box(6.732,a+.319,.139,2.011,.088,.457,stone)
  box(6.732,a+.389,.138,2.049,.064,.399,ivory)
  const base=f.grade(6.732)
  for(const [u,b,v]of [[2.41,1.221,.181],[6.732,1.118,0],[10.605,1.29,.133]]){
    windowBay(f,u,base+5.089+v,b,1.407,'gf')
    windowBay(f,u,base+8.224,b,1.99,'g')
  }
  const y=base+8.167,u=6.732
  box(u,y-.086,.404,4.084,.194,.91,ivory)
  for(const i of [-1.78,-.612,.612,1.78])bracket(f,u+i,y-.147,.924,false)
  rail(f,u,y,4.049,.91,iron,true)
  for(const s of sides)batten(u+s*1.973,y+1.318,.807,.039,.041,1.797,smoke,0,-.143)
  cord(f,[[u-2.06,y+1.443,1.477],[u,y+1.264,1.468],[u+2.066,y+1.443,1.477]],.01)
  // The laundry hangs over the open balcony, not across the public way.
  const sheets=[[.318,.364,0x832637],[.509,.442,0x333345],[.302,.407,smoke],[.38,.53,0xc49a92],[.56,.864,0xf0ebdf],[.604,.774,0xdbd7c9],[.471,.584,linen]]
  let left=u-1.786
  for(const [b,h,m]of sheets){
    const x=left+b*.5,v=y+1.261+.042*(x-u)**2
    const g=new T.PlaneGeometry(b,h,10,6),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const t=.5-p.getY(i)/h,k=19*p.getX(i)
      p.setZ(i,.03*Math.cos(k+t)-.122*t*t+.019*Math.cos(2*k))
      p.setY(i,p.getY(i)+.021*t*Math.sin(k)+.086*(x-u)*p.getX(i))
    }
    g.computeVertexNormals()
    f.solid(x,v-h*.5,1.47,g,m)
    for(const s of sides)batten(x+s*.357*b,v+.005,1.476,.027,.064,.023,oak)
    left+=b+.087
  }
  for(const x of [3.429,9.617])lamp(f,x,f.grade(x)+2.17)
  f.ball(3.415,f.grade(3.415)+1.828,.089,.122,.135,.033,gold)
  f.ball(3.415,f.grade(3.415)+1.828,.117,.098,.121,.026,0x475973)
  f.ball(3.415,f.grade(3.415)+1.817,.142,.048,.071,.017,linen)
  for(const x of [1.01,3.396,8.152]){
    const y=f.grade(x)+.782
    shutters(f,x,y,.404,.422,0x474139)
  }
  // The grille bulges out from the small opening beside the drainpipe.
  const z=f.grade(8.659)+2.76
  box(8.659,z,.061,.662,.815,.067,0x544331)
  for(let i=-2;i<=2;i++){
    const x=8.659+i*.147
    cord(f,[[x,z+.417,.118],[x,z+.212,.159],[x,z-.292,.342],[x,z-.419,.24],[x,z-.375,.114]],.014)
  }
  for(const v of [-.38,.404])batten(8.659,z+v,v>0?.132:.231,.741,.025,.031,iron)
  pipe(f,9.112,-4.167,0x653c2c)
  // House of the former shop and the deeply moulded round-headed portal.
  const s=f.grade(17.05)+4.556
  for(const x of [13.722,17.05,20.318]){
    windowBay(f,x,s,x===17.05?1.13:1.24,1.836,'po')
    if(x!==17.05)windowBay(f,x,s+3.473,1.261,2.042,'po')
  }
  gallery(f,17.05,s+3.224,4.146,6,0x152d2c,0x274437,2)
  for(const [o,r,b,t] of [[.177,.193,1.839,.292],[.284,.071,2.059,.42],[.381,.09,2.214,.437]])
    box(17.05,s-.914+o,.146,b,r,t,ivory)
  const v=f.grade(20.345)+1.637
  box(20.345,v+.447,.067,1.227,1.098,.122,ivory)
  for(const side of sides)shutters(f,20.345+side*.249,v+.033,.48,.861,forest)
  pipe(f,22.519,-1.101,0x775c42)
  cord(f,[[.092,-12.87,.189],[5.386,-12.199,.233],[9.067,-11.707,.241],[13.527,-11.115,.183],[17.13,-10.935,.253],[22.522,-10.197,.178]],.014,0x645545)
}
function silverHorse(f,roof){
  const {box,batten}=f
  const base=f.w.ground(686.895,-65.44)+3.756
  const colors=[0x2d4336,0x20603c,0x20543c,forest,0x294337,smoke,oak,0x253439]
  // Stop every channel at the reveal. The stepped terminal blocks have a
  // deep shadow line, especially clear beside the bistro's red lantern.
  let l=22.617
  for(let j=6;j<=14;j++){
    const [u,b]=christopherEastDoors[j]??[f.L,0]
    const r=u-b/2
    for(let y=base-.257;y>f.grade(l)-.321;y-=.324){
      box((l+r)/2,y,.019,r-l,.307,.095,ivory)
    }
    if(j===14)break
    const h=christopherEastDoors[j][3]+f.grade(u)
    if(base>h)box(u,(base+h)/2,.021,b,base-h,.072,ivory)
    portal(f,j,colors[j-6],[.146,.225,.211,.177,.167,.133,.117,.163][j-6])
    l=u+b/2
  }
  const mid=(22.61+f.L)/2,len=f.L-22.61
  box(mid,base,.11,len,.141,.231,stone)
  box(mid,base+.086,.117,len,.057,.244,ivory)
  const first=base+.334
  windowBay(f,24.78,first,1.118,2.051,'ar')
  gallery(f,26.777,first,2.498,4,0x9d7953,0xb89b74,1)
  windowBay(f,30.535,first+.596,1.15,1.475,'a')
  gallery(f,32.558,first,2.421,4,0x193a30,0x24493d,3)
  windowBay(f,35.151,first+.55,1.191,1.515,'a')
  for(const x of [37.344,39.457])windowBay(f,x,first-.316,1.139,2.271,'aprc')
  // A lower pair of Juliet grilles, a double tier of three enclosed
  // balconies, and the iron upper walk, all surveyed on the same axis.
  for(let i=1;i<=3;i++){
    const y=first+i*2.89+.044
    for(const x of [25.94,32.561,38.373]){
      const wide=x!==32.561&&i!==3
      const dark=x>38&&i===1
      const body=dark?0x28363b:x>38||i===3?0xbab09b:0x9d7c56
      const rim=dark?0x4b575a:x>38||i===3?0xd8cbb5:0xb89b74
      gallery(f,x,y,wide?3.55:2.416,wide?6:4,body,rim)
    }
    for(const x of [30.567,35.159])windowBay(f,x,y,1.109,1.976,i===1?'arc':'r')
  }
  const upper=first+8.675
  box(mid,upper-.139,.367,len,.136,.853,ivory)
  for(let j=.3;j<len;j+=.912)batten(22.575+j,upper-.266,.315,.057,.196,.68,iron,0,-.28)
  rail(f,mid,upper-.063,len-.142,.946)
  // The two long white extensions are the hoist and its socket. It is
  // unflagged in both frontage photographs.
  const x=31.158
  batten(x,first+.898,.966,.058,.054,2.524,linen,0,-.752)
  batten(x,first+.074,.148,.117,.221,.097,iron)
  for(const u of [26.872,32.551,37.373]){
    const v=u>36?base-.258:base-.397
    batten(u,v,.076,.315,.088,.065,0x353128)
    batten(u,v,.121,.33,.017,.027,0xbfac8d)
  }
  pipe(f,22.696,roof-.43,0x574630)
  cord(f,[[22.611,base-.218,.206],[26.97,base-.337,.25],[31.218,base-.31,.205],[36.66,base-.077,.24],[41.741,base-.126,.211]],.018,iron)
}

function levels(f,top){
  const {box}=f
  const roof=Math.max(top,3.937)
  for(const [a,b,h]of [[0,11.678,-3.882],[11.678,22.611,-.964],[22.611,f.L,roof]]){
    const centre=(a+b)/2,len=b-a
    // The first 9 m back from Strait are closed by straitEast.theGut.
    // A narrow face takes up the slight skew between the two OSM edges.
    const end=b===f.L?f.L-8.922:b,depth=b===f.L?8.971:6.681
    if(h>top+.005){
      box((a+end)/2,(h+top)/2,-depth*.5,end-a,h-top+.016,depth,stone)
      if(end<b)box((end+b)/2,(h+top)/2,-.292,b-end,h-top+.021,.64,stone)
      box((a+end)/2,h-.102,-depth*.5,end-a,.218,depth+.038,ivory)
    }
    box(centre,h-.276,.109,len,.187,.391,stone)
    box(centre,h-.154,.145,len,.099,.466,ivory)
    box(centre,h+.043,.072,len,.209,.219,stone)
    if(b===f.L)box(centre,h-.482,.089,len,.124,.295,dark)
  }
  // Pale plaster on the middle house, separated from the ochre masonry
  // of the first house. No face crosses an actual recessed opening.
  let a=11.68
  for(const j of [4,5,6]){
    const [u,b,,h]=christopherEastDoors[j],r=j===6?22.608:u-b/2
    const bottom=f.grade(a)-.264,top=-1.221
    box((a+r)/2,(bottom+top)/2,.003,r-a,top-bottom,.053,ivory)
    if(j===6)break
    const v=f.grade(u)+h
    box(u,(v+top)/2,.003,b,top-v,.053,ivory)
    a=u+b/2
  }
  return roof
}
export function christopherEast(w,frame,top){
  const f=joinery(w,frame)
  f.ink=lettering()
  const roof=levels(f,top)
  houses(f)
  silverHorse(f,roof)
  for(const u of [1.676,3.489,5.354,7.706,9.648,11.729,13.994,16.055,18.173,20.412,22.787,24.777,26.803,28.869,30.951,33.031,35.187]){
    const d=1.125,[x,z]=f.at(u,d),y=w.ground(x,z)
    f.column(u,y+.414,d,.031,.038,.904,iron)
    f.column(u,y+.727,d,.035,.036,.095,0xdca036)
    f.column(u,y+.046,d,.054,.055,.096,0x54483c)
    f.ball(u,y+.861,d,.032,.036,.032,iron,6)
    w.block(x,z,.092,.092,f.yaw)
  }
  f.finish()
}
