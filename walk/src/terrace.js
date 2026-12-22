import {sprigs} from './gardens.js'
import * as T from 'three'

// The row of cream parasols on Republic Street, seen in rs-palace.jpg.
// Coordinates run along the main elevation and out towards the street.
// Each foot and weighted stand follows the slight fall in the paving.
const {sin,cos,PI}=Math
const point=(x,y,z)=>new T.Vector3(x,y,z)
const up=point(0,1,0)
const frame=0x42423d, brass=0xa88454, cane=0xb4824b
const sides=[-1,1]

const sets=new WeakMap()
function fabrics(w){
  if(sets.has(w))return sets.get(w)
  const cloth=new T.MeshStandardMaterial({
    color:0xfff2d4,roughness:.94,side:T.DoubleSide,vertexColors:true,
    emissive:0x443421,emissiveIntensity:.22
  })
  const flap=cloth.clone()
  if(typeof document!=='undefined'){
    const c=document.createElement('canvas')
    c.width=1536;c.height=128
    const ctx=c.getContext('2d')
    ctx.fillStyle='#fffdf8';ctx.fillRect(0,0,1536,128)
    ctx.fillStyle='#dcc8a9';ctx.fillRect(0,4,1536,2);ctx.fillRect(0,120,1536,2)
    ctx.textAlign='center'
    for(const x of [345,1191]){
      ctx.fillStyle='#3a302b'
      ctx.font='bold 42px Georgia, serif';ctx.fillText('SOTTOZERO',x,64)
      ctx.font='17px Arial, sans-serif';ctx.fillText('G E L A T O   F A C T O R Y',x,88)
    }
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    flap.map=map
  }
  // Round reed strips alternate over and under one another. A darker
  // interstice and two broad highlights show the weave at close range.
  const n=128, data=new Uint8Array(n*n*4)
  for(let k=0;k<n*n;k++){
    const x=k%n, y=Math.floor(k/n), over=(Math.floor(x/16)+Math.floor(y/8))%2
    const t=over?(x%16)/16:(y%8)/8
    const stroke=.763+.273*sin(t*PI)+.044*cos(t*PI*7)+.032*sin(x*7.1+y*1.7)
    const c=stroke*(over?.91:1)*(t<.056?.53:1)
    data.set([209*c,162*c,101*c,255],4*k)
  }
  const reed=new T.DataTexture(data,n,n)
  reed.wrapS=reed.wrapT=T.RepeatWrapping
  reed.colorSpace=T.SRGBColorSpace
  reed.generateMipmaps=true;reed.magFilter=T.LinearFilter
  reed.minFilter=T.LinearMipmapLinearFilter;reed.anisotropy=4;reed.needsUpdate=true
  const weave=new T.MeshStandardMaterial({map:reed,side:T.DoubleSide,roughness:.79})
  const glass=new T.MeshStandardMaterial({
    color:0xc1dfdf,transparent:true,opacity:.39,roughness:.13,depthWrite:false,side:T.DoubleSide
  })
  const m={cloth,flap,weave,glass}
  sets.set(w,m);return m
}

function surface(nx,ny,shape){
  const g=new T.PlaneGeometry(1,1,nx,ny)
  const {position:p,uv}=g.attributes, shade=[]
  for(let i=0;i<p.count;i++){
    const [x,y,z,c]=shape(uv.getX(i),uv.getY(i))
    p.setXYZ(i,x,y,z)
    shade.push(c,c,c)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(shade,3))
  g.computeVertexNormals()
  return g
}

function shaft(f,a,b,r,m,n=6){
  const delta=b.clone().sub(a), center=a.clone().lerp(b,.5)
  const g=new T.CylinderGeometry(r,r,delta.length(),n,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,delta.normalize()))
  f.solid(center.x,center.y,center.z,g,m)
}

function umbrella(w,f,u,d,m,index) {
  const [x,z]=f.at(u,d), h=w.ground(x,z)
  const r=1.486, rim=h+2.475+.023*sin(6.53*index), summit=rim+.443
  const {box,column,solid}=f
  box(u,h+.046,d,.465,.098,.465,0x59554b)
  box(u,h+.111,d,.388,.046,.388,0x827966)
  column(u,h+.188,d,.064,.108,.143,frame,10)
  column(u,(h+summit)/2,d,.027,.039,summit-h,frame,10)
  for(const y of [h+.236,h+1.18,rim-.174,summit-.064])column(u,y,d,.052,.052,.074,brass,10)
  box(u+.068,h+1.188,d,.101,.021,.033,frame)
  box(u+.118,h+1.14,d,.024,.113,.028,0x6b5944)
  w.block(x,z,.469,.469,f.yaw)

  for(let i=0;i<4;i++){
    const angle=i*PI/2, c=cos(angle), s=sin(angle)
    const phase=index*2.29+i*.86
    const at=(a,y,b)=>point(u+c*a+s*b,y,d-s*a+c*b)
    const drape=t=>.024*sin(2*PI*t)**2
    // Eight high lines over the ribs. Each canvas panel settles inward
    // between them and gathers into small folds at the stitched edge.
    const canopy=surface(16,5,(t,v)=>{
      const a=1-.947*v, fold=sin(2*PI*t)**2
      const sag=(.025+.046*v)*fold*a
      const wrinkle=.004*cos(28*PI*t+phase)*a**4
      return [(2*t-1)*r*a,.443*(1-a)-sag+wrinkle,r*a,
        .982-.129*fold*a+.025*sin(t*PI*24+phase)*a]
    })
    solid(u,rim,d,canopy.rotateY(angle),m.cloth)
    const skirt=surface(32,3,(t,v)=>{
      const pull=(1-v)*(.012*sin(31*t+phase)+.009*sin(92*t+phase))
      const y=.006-drape(t)-(.222+.008*sin(t*8*PI+phase))*(1-v)
      return [(2*t-1)*r,y,r+pull-.006*(1-v),.81+.136*v+pull*4]
    })
    solid(u,rim,d,skirt.rotateY(angle),m.flap)
    // A short raised vent above the main square, edged with a dark slot.
    const vent=surface(6,2,(t,v)=>{
      const size=.264*(1-.92*v)
      return [(2*t-1)*size,.064*v-.008*sin(t*2*PI)**2,size,.975-.092*(1-v)]
    })
    solid(u,summit-.043,d,vent.rotateY(angle),m.cloth)
    for(const edge of [-r,0]){
      const tip=at(edge,rim-.013,r)
      const hub=at(0,summit-.037,0)
      shaft(f,hub,tip,.012,0x71634f)
      shaft(f,at(0,rim-.176,0),hub.clone().lerp(tip,.422),.0095,0x82745d)
      const cap=at(edge,rim-.018,r)
      f.ball(cap.x,cap.y,cap.z,.023,.019,.023,0x796754,5)
    }
  }
  box(u,summit-.072,d,.417,.059,.417,0x745f48)
  column(u,summit+.041,d,.034,.047,.059,0xf2dfbe,9)
}

function chair(w,f,u,d,angle,m) {
  const [x,z]=f.at(u,d), base=w.ground(x,z)
  const c=cos(angle),s=sin(angle)
  const at=(a,b,y)=>point(u+c*a+s*b,base+y,d-s*a+c*b)
  const rod=(a,b,r,material=frame)=>shaft(f,at(...a),at(...b),r,material)
  // The two crossed folding frames share a brass pin below the wooden seat.
  for(const sign of sides) {
    const side=.203*sign
    rod([side,-.197,-.009],[side,.151,.443],.014)
    rod([side,.198,-.009],[side,-.178,.433],.0155)
    rod([side,-.178,.428],[side,-.197,.823],.016,cane)
    const pin=at(side+sign*.013,-.011,.228)
    f.ball(pin.x,pin.y,pin.z,.016,.019,.019,brass,5)
    for(const b of [-.197,.198]){
      const foot=at(side,b,0)
      f.column(foot.x,w.ground(...f.at(foot.x,foot.z))+.01,foot.z,.017,.018,.027,frame,6)
    }
  }
  for(const y of [.147,.42])rod([-.205,.197-y*.82,y],[.205,.197-y*.82,y],.012)
  for(let i=0;i<5;i++){
    const p=at(0,.083*(i-2),.455+.011*((i-2)/2)**2)
    const [px,pz]=f.at(p.x,p.z)
    w.box(px,p.y,pz,.439,.029,.075,[0xa37246,0xb8814e,0xad7841][i%3],f.yaw+angle)
  }
  const back=(t,v)=>{
    const a=2*t-1
    return [a*(.187+.026*v),.567+v*(.317-.049*a*a),-.238-.033*v+.071*a*a,1]
  }
  const g=surface(8,3,back)
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*4.45,uv.getY(i)*2.96)
  f.solid(u,base,d,g.rotateY(angle),m.weave)
  for(const v of [0,1]){
    const points=Array.from({length:7},(_,i)=>new T.Vector3(...back(i/6,v)))
    const g=new T.TubeGeometry(new T.CatmullRomCurve3(points),7,v?.018:.013,5,false)
    f.solid(u,base,d,g.rotateY(angle),v?cane:0x916139)
  }
  w.block(x,z,.462,.494,f.yaw+angle)
}

function setting(f,u,y,d,key,glass){
  const {column,box}=f
  if(key%3!==1) {
    const x=u+.09,b=d-.097
    column(x,y+.009,b,.079,.067,.016,0xf3e5ce,14)
    column(x,y+.049,b,.044,.03,.069,0xfff6dc,12)
    column(x,y+.084,b,.036,.036,.003,0x4f3021,12)
    const handle=new T.TorusGeometry(.019,.005,4,9)
    f.solid(x+.044,y+.055,b,handle,0xfff6dc)
    box(x-.051,y+.022,b,.009,.007,.103,0x978b77)
  }
  if(key%3!==0) {
    const x=u-.126,b=d+.063
    column(x,y+.071,b,.036,.029,.142,glass,12)
    column(x,y+.044,b,.03,.027,.081,key%2?0xdba251:0x91aeb0,12)
    const rim=new T.TorusGeometry(.035,.002,3,12).rotateX(PI/2)
    f.solid(x,y+.141,b,rim,0xe8f8ed)
    if(key%2)shaft(f,point(x,y+.049,b),point(x-.042,y+.202,b+.019),.004,0xb83e32,5)
  }
  if(key===1||key===6) {
    box(u+.132,y+.083,d+.099,.104,.165,.018,0x674c35)
    box(u+.132,y+.088,d+.112,.084,.134,.008,0xf1e3c0)
    for(let k=0;k<4;k++)box(u+.132,y+.121-k*.018,d+.117,.057,.004,.003,0x765441)
    box(u+.132,y+.009,d+.099,.133,.019,.077,0x725338)
  }
}

function table(w,f,u,d,key,m) {
  const [x,z]=f.at(u,d), h=w.ground(x,z)
  for(const angle of [f.yaw,f.yaw+PI/2]){
    w.box(x,h+.043,z,.59,.039,.049,frame,angle)
    for(const sign of sides) {
      const px=x+sign*.26*cos(angle),pz=z-sign*.26*sin(angle)
      w.cyl(px,w.ground(px,pz)+.014,pz,.034,.035,.038,frame,7)
    }
  }
  for(const [y,r1,r2,height] of [[.107,.053,.108,.127],[.406,.032,.041,.549],[.683,.142,.037,.094]]){
    f.column(u,h+y,d,r1,r2,height,frame,10)
  }
  f.column(u,h+.732,d,.342,.321,.045,0x67543c,22)
  f.column(u,h+.758,d,.333,.342,.019,'light',22)
  w.block(x,z,.62,.62,f.yaw)
  setting(f,u,h+.768,d,key,m.glass)
  for(const side of sides) {
    const seed=key*5+side
    const moved=key===0&&side===1||key===5&&side===-1
    const distance=moved?.69:.528+.042*cos(seed)
    const twist=moved?.38:.134*sin(seed*1.3)
    chair(w,f,u+.078*sin(seed),d+side*distance,side>0?PI+twist:twist,m)
  }
}

// Small black metal pavement sets on each side of the Melior entrance.
export function reserveTables(w,f,u){
  const m=fabrics(w),coal=0x252728
  for(const side of sides){
    const x=u+3.032*side,d=1.3
    const base=w.ground(...f.at(x,d))
    f.column(x,base+.021,d,.234,.25,.046,coal,16)
    f.column(x,base+.383,d,.029,.042,.696,coal,10)
    f.column(x,base+.746,d,.353,.339,.032,0x454440,24)
    w.block(...f.at(x,d),.646,.646,f.yaw)
    setting(f,x,base+.764,d,side===1?2:5,m.glass)
    for(const s of sides){
      const z=d+s*.611,v=x+.062*s*side,y=w.ground(...f.at(v,z))
      for(const a of sides){
        for(const b of sides)shaft(f,point(v+a*.218,y,z+b*.209),point(v+a*.173,y+.449,z+b*.173),.013,coal)
        shaft(f,point(v+a*.192,y+.449,z+s*.164),point(v+a*.211,y+.829,z+s*.224),.015,coal)
        shaft(f,point(v+a*.19,y+.667,z+s*.204),point(v+a*.205,y+.667,z-s*.17),.014,coal)
        shaft(f,point(v+a*.205,y+.667,z-s*.17),point(v+a*.177,y+.449,z-s*.16),.014,coal)
      }
      f.box(v,y+.45,z,.402,.033,.392,coal)
      f.box(v,y+.822,z+s*.224,.433,.028,.029,coal)
      for(let k=-7;k<=7;k++)f.box(v+k*.026,y+.655,z+s*.195,.018,.327,.013,0x343538,0,s*.152)
      w.block(...f.at(v,z),.482,.475,f.yaw)
    }
  }
}
// The Franciscan landing has unlettered canvas, unlike the Republic kiosk.
export function stoneTerrace(w,f,stations,d){
  const set=fabrics(w),m={...set,flap:set.cloth}
  for(const [i,u] of stations.entries()){
    umbrella(w,f,u,d,m,i)
    for(const s of sides)table(w,f,u+.76*s,d,i*2+(s>0?1:0),m)
  }
}
export function cafeTerrace(w,f){
  const m=fabrics(w)
  // Keep the two portal axes, the shop windows and the through route open.
  // The wider centre gap makes a cross-aisle between the two pairs of shades.
  for(const [i,offset] of [-4.97,-1.841,1.841,4.97].entries()){
    const u=f.L*.5+offset,d=3.024+.053*sin(i*4.24)
    umbrella(w,f,u,d,m,i)
    for(const side of sides)table(w,f,u+.751*side,d+.079*sin(i*2+side),2*i+(side>0?1:0),m)
  }
}

// Manouche's red and white plait and Caravaggio's pierced tan seats.
// Each tile represents four rows and four columns. The openings are cut
// out of both sides of the seat back so light reaches the tables behind.
function bistroMaterial(check){
  const n=96,data=new Uint8Array(n*n*4)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const col=Math.floor(x/24),row=Math.floor(y/24)
    const a=(x%24-12)/12,b=(y%24-12)/12
    const c=(row+col)%2
    const rgb=check?(c?[232,224,208]:row%2?[135,35,42]:[162,50,56]):[196,143,92]
    const t=c?a:b
    const tone=check?.694+.329*cos(t*1.27)+.041*cos(t*8.22):
      .984+.034*cos(20*b)+.022*sin(17*a)-.34*Math.max(0,1.01-1.3*(a*a+b*b))
    data.set([Math.min(255,rgb[0]*tone),rgb[1]*tone,rgb[2]*tone,!check&&a*a+b*b<.364?0:255],4*(x+n*y))
  }
  const map=new T.DataTexture(data,n,n)
  map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true
  map.magFilter=T.LinearFilter
  map.minFilter=T.LinearMipmapLinearFilter
  map.anisotropy=4;map.needsUpdate=true
  const mat=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.68,alphaTest:check?0:.43})
  mat.name=check?'Manouche · woven cane':'Caravaggio · pierced seat'
  return mat
}
function weave(g,u,v){
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*u,uv.getY(i)*v)
  return g
}
function bistroSeat(w,f,u,d,angle,style,mat){
  const [x,z]=f.at(u,d),y=w.ground(x,z),c=cos(angle),s=sin(angle)
  const french=style===1,caned=style===2
  const metal=french?0xb38b53:0x2c2c29,timber=caned?0xae7e50:0x433e31
  const at=(a,b,h)=>point(u+c*a+s*b,y+h,d-s*a+c*b)
  function rod(a,b,r,col=metal){shaft(f,at(...a),at(...b),r,col,5)}
  function slab(b,h,width,height,depth,col){
    const p=at(0,b,h)
    const [X,Z]=f.at(p.x,p.z)
    w.box(X,p.y,Z,width,height,depth,col,angle+f.yaw)
  }
  for(const side of sides){
    const e=.193*side
    for(const v of sides)rod([e*1.02,.196*v,-.007],[e,.151*v,.437],french?.017:.011)
    rod([e,-.199,.197],[e,.166,.197],.011)
    rod([e,-.15,.421],[e,-.213,french?.716:.837],.014)
    if(french){
      rod([e,.145,.428],[e,.127,.637],.014)
      rod([e,.126,.64],[e,-.198,.703],.017)
      rod([e,-.16,.359],[e,-.163,.403],.02,0xe5daba)
    }else if(!caned)rod([e,-.181,.711],[e,.124,.682],.012)
  }
  slab(0,.422,.428,.029,.401,french?0xbe945c:timber)
  if(french||caned){
    const seat=weave(new T.PlaneGeometry(.402,.377),french?5:3,french?5:3)
    f.solid(u,y+.441,d,seat.rotateX(-PI/2).rotateY(angle),mat)
    const back=(t,v)=>{
      const a=t*2-1
      return [a*.197,(french?.496:.536)+v*(french?.383-.161*a*a:.302-.017*a*a),
        -.226-.024*v+(french?.077:.04)*a*a,1]
    }
    const g=weave(surface(10,3,back),french?5:2.86,french?4:2.19)
    f.solid(u,y,d,g.rotateY(angle),mat)
    for(const h of [0,1]){
      const path=new T.CatmullRomCurve3(Array.from({length:7},(_,j)=>new T.Vector3(...back(j/6,h))))
      f.solid(u,y,d,new T.TubeGeometry(path,7,.013,4,false).rotateY(angle),french?metal:timber)
    }
  }else{
    for(const h of [.548,.65,.756,.828])slab(-.195,h,.402,.062,.027,0x383a36)
    for(let j=-2;j<=2;j++)slab(j*.073,.446,.422,.022,.067,0x433e36)
  }
  w.block(x,z,.462,.494,f.yaw+angle)
}
function bistroTable(w,f,u,d,key,style,material,glass){
  const [x,z]=f.at(u,d),h=w.ground(x,z),french=style===1
  const metal=0x2b2a27
  f.box(u,h+.032,d,.614,.049,.049,metal)
  f.box(u,h+.034,d,.043,.042,.61,metal)
  f.column(u,h+.368,d,.031,.042,.676,metal,8)
  f.column(u,h+.112,d,.055,.102,.142,metal,8)
  f.box(u,h+.719,d,.625,.052,.622,french?0xbb8f5e:0x584b3c)
  if(french){
    const cloth=weave(new T.PlaneGeometry(.602,.599),6.5,6.5)
    f.solid(u,h+.748,d,cloth.rotateX(-PI/2),material)
  }else f.box(u,h+.748,d,.609,.021,.609,style===2?0xe1d7c7:0xc6b79e)
  w.block(x,z,.62,.62,f.yaw)
  const v=h+(french?.751:.761)
  if(french){
    f.column(u+.077,v+.008,d-.077,.087,.074,.018,0x68321c,11)
    f.column(u+.077,v+.055,d-.077,.052,.032,.082,0x74361d,10)
    f.column(u+.077,v+.096,d-.077,.052,.052,.005,0xffefd9,10)
    f.column(u+.077,v+.1,d-.077,.047,.047,.004,0x47291d,10)
    f.solid(u+.132,v+.055,d-.077,new T.TorusGeometry(.023,.005,4,8),0x753619)
    f.column(u-.113,v+.009,d+.084,.109,.092,.017,0xe8ded0,12)
    f.ball(u-.109,v+.045,d+.074,.086,.031,.044,key%2?0xb87239:0x8b4826,7)
    f.box(u-.114,v+.046,d-.066,.098,.089,.062,0x4e3a2b)
    f.box(u-.114,v+.103,d-.066,.089,.062,.037,0xeee2c8)
  }else if(key%4===0){
    f.column(u,v+.094,d,.053,.04,.159,0x33513b,8)
    f.column(u,v+.172,d,.055,.056,.037,0x2d4133,8)
    f.column(u,v+.213,d,.017,.018,.077,0x2b4330,7)
    f.column(u,v+.08,d,.051,.051,.079,0xdcd3bd,9)
    for(const s of sides)f.column(u+s*.122,v+.064,d+s*.084,.041,.033,.126,glass,7)
  }else setting(f,u,v,d,key,glass)
  // Keep the same occupied rectangles, layout and small seat offsets as
  // the other terraces, including one chair turned out at the end row.
  for(const side of sides){
    const seed=key*5+side,moved=key===0&&side===1||key===5&&side===-1
    const distance=moved?.69:.528+.042*cos(seed)
    const twist=moved?.38:.134*sin(seed*1.3)
    bistroSeat(w,f,u+.078*sin(seed),d+side*distance,side>0?PI+twist:twist,style,material)
  }
}

function festoon(w,f,stations){
  // Fasten each swag to two adjacent tips on the northern outer row.
  // These follow the umbrellas and do not reach across the main aisle.
  const at=(u,i)=>point(u,w.ground(...f.at(u,8.151))+2.471+.023*sin(6.53*(i+5)),9.637)
  const mat=new T.MeshStandardMaterial({color:0xffe8bc,emissive:0xffc77c,emissiveIntensity:.72})
  mat.name='San Giovanni · lamps'
  for(let i=1;i<stations.length-1;i++){
    const a=at(stations[i],i),b=at(stations[i+1],i+1)
    let p=a
    for(let j=1;j<=8;j++){
      const t=j/8,q=a.clone().lerp(b,t)
      q.y-=.109*4*t*(1-t)
      q.z+=.128*sin(PI*t)
      shaft(f,p,q,.007,0x322e23,4)
      if(j%2){
        f.column(q.x,q.y-.022,q.z,.013,.019,.043,frame,6)
        f.ball(q.x,q.y-.07,q.z,.031,.041,.031,mat,6)
      }
      p=q
    }
  }
}

// The two restaurants leave a straight pedestrian aisle through the
// middle of the square, with another aisle inside each line of arches.
export function squareTerrace(w,f,south){
  const cloth=fabrics(w).cloth.clone()
  cloth.color.setHex(south?0x8a1933:0x88808a)
  cloth.emissive.setHex(south?0x2c040e:0x1d1b1e)
  const set={...fabrics(w),cloth,flap:cloth}
  const seats=south?[null,bistroMaterial(true),bistroMaterial(false)]:[null]
  let seed=south?121:385
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const leaves=sprigs(w,random)
  function topiary(u,d,i){
    const [x,z]=f.at(u,d),y=w.ground(x,z)
    const tall=!south&&i%3===0,pot=south?0x975c43:tall?0x686052:0x393a37
    if(tall){
      f.column(u,y+.278,d,.284,.207,.561,pot,12)
      f.column(u,y+.542,d,.299,.298,.094,pot,12)
      f.column(u,y+.584,d,.271,.27,.019,0x3b3020,12)
      f.column(u,y+1.069,d,.024,.045,1.008,0x59432b,8)
      for(const s of sides)shaft(f,point(u,y+1.177,d),point(u+s*.224,y+1.533,d+s*.138),.014,0x55412e,5)
    }else{
      const b=south?.582:.578,h=south?.371:.546
      f.box(u,y+h*.48,d,b-.022,h,.491,pot)
      f.box(u,y+h-.042,d,b,.094,.52,south?0xad714f:0x433f3d)
      f.box(u,y+h+.009,d,b-.08,.013,.443,0x3d3025)
      for(const s of sides)f.column(u+s*.113,y+.699,d,.014,.018,.62,0x655038,6)
    }
    const h=y+(tall?1.485:south?.782:.886)
    for(let j=0;j<(tall?14:10);j++){
      const a=j*2.4,b=(tall?.252:.196)*random()
      leaves(x+cos(a)*b,h+random()*.235,z+sin(a)*b,.808+random()*.23,.874+random()*.269,
        j%2,a,random()*.61-.31,random()*.68-.34)
    }
    w.block(x,z,.583,.587,f.yaw)
  }
  const stations=south?[4.273,7.389,10.505,14.963,18.121]:[4.172,7.382,11.477,14.651,17.823]
  for(const [i,u]of stations.entries()){
    for(const [j,d]of [4.127,8.151].entries()){
      if(i===0&&j===1&&!south)continue
      umbrella(w,f,u,d,set,i+5*j)
      const style=!south?0:i<2?1:2
      for(const s of sides)bistroTable(w,f,u+s*.745,d+.063*sin(i*2+s),i*2+j,style,seats[style],set.glass)
    }
    topiary(u,south?11.761:11.321,i)
    if(i!==2)topiary(u+1.069,south?11.76:11.322,1)
  }
  if(!south)festoon(w,f,stations)
  // Freestanding plants and a folded parasol mark the street ends.
  const x=south?1.862:f.L-2.349
  topiary(x,5.078,0)
  topiary(x,9.48,1)
  const h=w.ground(...f.at(x,7.187))
  f.column(x,h+1.463,7.187,.026,.042,2.957,frame,8)
  f.column(x,h+.105,7.187,.207,.246,.181,0x5f564a,12)
  for(let k=0;k<9;k++){
    const a=k*2*PI/9
    f.column(x+.074*cos(a),h+1.97,7.187+.074*sin(a),.018,.119,1.869,south?0x762339:0xd1c7b2,6)
  }
  f.column(x,h+1.608,7.187,.143,.145,.074,brass,9)
  w.block(...f.at(x,7.187),.438,.438,f.yaw)
}
