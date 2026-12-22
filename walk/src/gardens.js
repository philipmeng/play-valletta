import * as T from 'three'
import {World} from './world.js'

// Local metres. The garden, battery, fort and headland plans are simplified
// from © OpenStreetMap contributors (ODbL). Heights and ornament are modelled.
const PI = Math.PI, TAU = 2*PI, {cos,sin,hypot} = Math
const seaLevel = -48
const portal = [181.6,283.5], turn = Math.atan2(27,56.3)
const salt = 0xead3a3, cream = 0xf4ddae
const dark = 0x263837, bronze = 0x445c50

function local(x,z,a) {
  const c=cos(a), s=sin(a)
  return (u,v=0)=>[x+c*u+s*v, z-s*u+c*v]
}
// The outside arcade and the wrought-iron rail run parallel to the battery.
// A free walker can approach any bay, regardless of progress on the tour.
export function atBatteryRail({x,z}){
  const a=x-portal[0],b=z-portal[1],u=a*cos(turn)-b*sin(turn),v=a*sin(turn)+b*cos(turn)
  return u>=-51.45&&u<=8.3&&v>=0&&v<=12.65
}
const firingGun=[183.2,316.9]
export const batteryGuns=[[165.3,326.1],[168.1,324.4],[171.1,323.2],[173.9,322],[177.3,319.9],[180.4,318.6],firingGun,[186.1,315.4],[201,307]]
const boreHeight=v=>.36+.085*v
export function gunPoint(v,[x,z]=firingGun){
  return new T.Vector3(x+sin(turn)*v,boreHeight(v),z+cos(turn)*v)
}
function solid(outline,depth) {
  const s=new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z)))
  return new T.ExtrudeGeometry(s,{depth,bevelEnabled:false}).rotateX(-PI/2)
}
function polygon(w,outline,bottom,top,m) {
  const [x,z]=outline[0]
  const g=solid(outline.map(([X,Z])=>[X-x,Z-z]),top-bottom)
  w.mesh(g,m,x,bottom,z)
}
function rod(w,a,b,r,col,segments=6,tip=r) {
  const [x,y,z]=a, dx=b[0]-x, dy=b[1]-y, dz=b[2]-z
  const length=hypot(dx,dy,dz)
  w.cyl(x+dx/2,y+dy/2,z+dz/2,tip,r,length,col,segments,
    -Math.asin(dx/length),Math.atan2(dz,dy))
}
function edge(w,points,y,h,t,col,block=false) {
  for(let i=1;i<points.length;i++){
    w.wall(...points[i-1],...points[i],y,h,t,col)
    if(block) w.fence(...points[i-1],...points[i],t)
  }
}
function archMesh(width,rise,depth) {
  // Cut right through the spandrel, including the soffit of the arch.
  const shape=new T.Shape()
  shape.moveTo(-width/2,0)
  shape.lineTo(-width/2,rise)
  shape.lineTo(width/2,rise)
  shape.lineTo(width/2,0)
  shape.absarc(0,0,width/2,0,PI,false)
  return new T.ExtrudeGeometry(shape,{depth,curveSegments:12,bevelEnabled:false}).translate(0,0,-depth/2)
}
// Local tile field seen in the gallery. Coloured porphyry courses and
// limestone borders have different scales and distinct joints.
function pavingMaterials(w){
  const N=512,rgba=new Uint8Array(4*N*N)
  let r=10721
  const random=()=>((r=(Math.imul(r,1664525)+1013904223)>>>0)/4294967296)
  const table=Array.from({length:200},()=>[random(),random(),random()])
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const u=4*(x+y)/N,v=8*(x-y)/N,b=u+.5*(Math.floor(v)&1)
    const row=(Math.floor(v)+16)%16,col=(Math.floor(b)+8)%8
    const [a,c,q]=table[row*8+col]
    const dx=Math.abs(b-Math.round(b)),dy=Math.abs(v-Math.round(v))
    const e=Math.min(2*dx,dy)+.011*(random()-.5)
    const value=67+36*a+random()*19-8+sin(x*.9+y*.6)*2.8
    const edge=e<.018?1:e<.035?.48:0
    const off=(x+y*N)*4
    for(let j=0;j<3;j++){
      const ch=value+[7+7*c,-4+5*q,1+2*a][j]
      rgba[off+j]=ch*(1-edge)+(169+random()*19-j*8)*edge
    }
    rgba[off+3]=255
  }
  const map=new T.DataTexture(rgba,N,N)
  map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true;map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=8;map.needsUpdate=true
  const mat=new T.MeshStandardMaterial({map,roughness:.735,side:T.DoubleSide})
  mat.name='paving';mat.userData.uvScale=2.55
  w.mats.gallerySetts=mat
  const stone=w.mats.paving?.clone()||new T.MeshStandardMaterial({color:0xdcc69f,side:T.DoubleSide})
  stone.name='paving';stone.userData.uvScale=4.4
  stone.color.multiplyScalar(.87)
  w.mats.gardenStone=stone
}

function gateway(w){
  const x=168.46,z=237.38,opening=2.74,h=3.83,wall=6.78
  // Broad classical front with two pairs of projecting pilasters, stepped
  // entablature and a recessed triangular pediment.
  for(const sign of [-1,1]){
    const p=x+sign*2.69
    w.box(p,6+wall/2,z,2.64,wall,1.01,'stone')
    w.block(p,z,2.72,1.31)
    w.box(x+sign*5.34,8.02,z,2.7,4.04,.69,'dark')
    w.box(x+sign*5.34,10.04,z,2.7,.17,.78,'stone')
    w.block(x+sign*5.34,z,2.74,.74)
    const shoulder=new T.Shape()
    shoulder.moveTo(0,0);shoulder.lineTo(2.25,0);shoulder.quadraticCurveTo(.32,.07,0,2.36);shoulder.closePath()
    const g=new T.ExtrudeGeometry(shoulder,{depth:.68,bevelEnabled:false}).translate(0,0,-.34)
    w.mesh(g,'dark',x+sign*3.95,10.05,z,sign<0?PI:0)
    for(const offset of [2.133,3.256]){
      const u=x+offset*sign
      w.box(u,9.3,z-.519,.696,5.1,.48,'light')
      for(const [y,wid,depth,height,mat] of [[.41,.83,.62,.82,'dark'],[.88,.926,.69,.12,'light'],
          [1.02,.868,.63,.15,'light'],[5.488,.77,.55,.11,'light'],[5.62,.85,.67,.16,'stone'],
          [5.77,.906,.71,.157,'light'],[5.893,1.04,.82,.095,'light'],[6.24,1.04,.68,.54,'stone']]){
        w.box(u,6+y,z-.494,wid,height,depth,mat)
      }
    }
    const edgeX=x+sign*(opening/2+.025)
    for(const y of [6.11,8.34,8.51])w.box(edgeX,y,z+.58,.066,.087,1.38,'iron')
    for(let k=0;k<11;k++)w.box(edgeX,7.27,z+.01+k*.12,.047,2.52,.037,'iron')
    w.block(edgeX,z+.6,.11,1.39)
    w.box(x+sign*1.59,9.79,z,.56,.21,1.21,'light')
    w.box(x+sign*1.59,9.638,z,.51,.099,1.12,'stone')
  }
  w.mesh(archMesh(opening,wall-h,1.01),'stone',x,6+h,z)
  for(let n=0;n<17;n++){
    const a=n*PI/17,b=(n+1)*PI/17
    const wedge=new T.Shape([[1.36,a],[1.616,a],[1.616,b],[1.36,b]].map(([r,q])=>new T.Vector2(cos(q)*r,sin(q)*r)))
    const g=new T.ExtrudeGeometry(wedge,{depth:1.13,bevelEnabled:false})
    w.mesh(g,n%4===0?'stone':'light',x,6+h,z-.565)
  }
  for(const [y,width,height,depth] of [[5.917,8.07,.149,1.32],[6.28,8.12,.35,1.15],[6.58,8.26,.151,1.59],[6.7,8.51,.102,1.78],[6.836,8.66,.189,1.94]]){
    w.box(x,6+y,z,width,height,depth,'light')
  }
  const pediment=new T.Shape([new T.Vector2(-4.17,0),new T.Vector2(4.17,0),new T.Vector2(0,1.64)])
  w.mesh(new T.ExtrudeGeometry(pediment,{depth:1.23,bevelEnabled:false}),'stone',x,12.91,z-.615)
  for(const sign of [-1,1])for(const [y,dep,ht] of [[13.739,1.46,.189],[13.896,1.72,.118],[14.01,1.83,.121]]){
    w.box(x+sign*2.132,y,z,4.65,ht,dep,'light',0,-sign*.375)
  }
  for(let i=-10;i<=10;i++){
    const u=i*.126, cap=6+h+Math.sqrt((opening/2)**2-u*u)
    w.box(x+u,(8.52+cap)/2,z,.049,cap-8.52,.075,'iron')
  }
  for(const y of [8.52,8.66,9.855,9.99])w.box(x,y,z,2.72,.137,.18,'iron')
  // Dark cobbles and channel drains on the approach.
  w.box(166.57,6.007,229.4,13.74,.013,16.04,w.mats.gallerySetts)
  for(const u of [164.35,169.79])w.box(u,6.018,229.38,.099,.017,15.96,'iron')
  w.wall(161,218.02,161.65,237.12,6,1.06,.77,'dark')
  w.wall(161,218.02,161.65,237.12,7.06,.12,.86,'light')
  w.fence(161,218.02,161.65,237.12,.83)
  for(let j=0;j<90;j++){
    const t=j/89,u=161+.65*t,v=218.02+19.1*t
    w.box(u,7.602,v,.041,.87,.042,'iron')
    w.cyl(u,8.07,v,.002,.061,.178,'iron',5)
  }
  w.wall(161,218.02,161.65,237.12,7.81,.056,.061,'iron')
}

function arcade(w,origin,angle,first,last,pitch,depth=1.06,inner=false) {
  const pos=local(...origin,angle), h=3.61, pier=inner?1.39:1.25, gap=pitch-pier, full=h+gap/2+.76
  const crown=archMesh(gap,gap/2+.71,depth)
  const radius=gap/2
  const segment=(r1,r2,a,b)=> {
    const corners=[[r1,a],[r2,a],[r2,b],[r1,b]].map(([r,q])=>new T.Vector2(r*cos(q),r*sin(q)))
    return new T.ExtrudeGeometry(new T.Shape(corners),{depth:depth+.15,bevelEnabled:false}).translate(0,0,-depth/2-.075)
  }
  const trim=Array.from({length:15},(_,i)=>segment(radius-.025,radius+(i===7?.48:.295),i*PI/15+.002,(i+1)*PI/15-.002))
  for(let n=first;n<=last+1;n++){
    const u=(n-.5)*pitch,[x,z]=pos(u)
    w.box(x,6+full/2,z,pier,full,depth,inner?'dark':'stone',angle)
    for(const [level,height,extra,mat] of [[.135,.27,.12,'dark'],[h-.137,.082,.093,'stone'],[h-.041,.134,.184,'light']]){
      w.box(x,6+level,z,pier+extra,height,depth+extra,mat,angle)
    }
    w.block(x,z,pier+.26,depth+.26,angle)
    if(n>last) break
    const [cx,cz]=pos(n*pitch)
    w.mesh(crown,inner?'dark':'stone',cx,6+h,cz,angle)
    trim.forEach((g,j)=>w.mesh(g,j%4===1?'light':'stone',cx,6+h,cz,angle))
  }
  for(const [dh,t,d,m] of [[.035,.112,.091,'stone'],[.125,.082,.148,'light']]) {
    const [x,z]=pos((first+last)*.5*pitch)
    w.box(x,6+full+dh,z,(last-first+1)*pitch+pier+.06,t,depth+d,m,angle)
  }
}
function terrace(w){
  const plot=[[134,235],[204.9,235],[197.4,291.3],[139.5,319.05],[124,270],[128,246]]
  polygon(w,plot,-7,5.91,'stone')
  polygon(w,plot,5.91,6,w.mats.gardenStone)
  // The gallery is open to the sky. The two runs meet at the eastern corner.
  const pos=local(...portal,turn)
  arcade(w,pos(0,11.37),turn,-9,1,5.45)
  arcade(w,portal,turn,-8,0,5.45,1.22,true)
  const elbow=pos(2.725)
  arcade(w,[elbow[0]+.42,elbow[1]-2.71],1.422,0,6,5.45,1.1,true)
  polygon(w,[pos(-50.7,.02),pos(2.64,.02),pos(8.81,11.83),pos(-51.01,11.83)],6.001,6.016,w.mats.gallerySetts)
  polygon(w,[pos(2.72,0),[190.02,244.8],[201.89,244.8],pos(8.67,11.84)],6.002,6.017,w.mats.gallerySetts)
  for(let i=-8;i<=0;i++){
    const [x,z]=pos(i*5.45,5.76)
    w.box(x,6.021,z,2.15,.013,2.15,w.mats.gardenStone,turn+PI/4)
    w.box(x,6.03,z,1.44,.01,1.44,w.mats.gallerySetts,turn+PI/4)
    if(i%3===0||i%2!==0)continue
    const [u,v]=pos(i*5.45,1.16)
    bench(w,u,v,turn)
  }
  for(const [a,b] of [[pos(-49.6,1.12),pos(3.29,1.12)],[pos(-49.9,10.45),pos(8.01,10.45)],
    [pos(3.3,1.12),[191.22,245]],[pos(8,10.45),[200.38,245]]]){
    w.wall(...a,...b,6.017,.015,.36,w.mats.gardenStone)
  }
  for(const [u,v,k] of [[-5.45,-.15,1],[-16.35,-.15,1],[-27.25,-.15,0],[-38.15,-.15,0]]){
    const [x,z]=pos(u,v)
    shrine(w,x,z,turn,k)
  }
  const tip=pos(1.5*5.45,11.37)
  arcade(w,[tip[0]+.36,tip[1]-2.7],1.428,0,8,5.44)
  // Iron gallery rail with a slim limestone curb and handrail. Keep views of
  // the guns unobstructed from standing height.
  for(const [a,b] of [[pos(-51.45,12.43),pos(8.3,12.43)],[pos(8.3,12.43),[203,237]],[[139.1,318.7],[124,270]],[[124,270],[134,235]]]){
    const length=hypot(a[0]-b[0],a[1]-b[1])
    w.wall(...a,...b,6,.2,.46,'light')
    w.fence(...a,...b,.39)
    for(const y of [6.28,6.92,7.06])w.wall(...a,...b,y,.046,y===7.06?.093:.047,'iron')
    const steps=Math.ceil(length/(length>59?.799:.245))
    for(let j=0;j<=steps;j++){
      const x=a[0]+(b[0]-a[0])*j/steps,z=a[1]+(b[1]-a[1])*j/steps
      const size=j%8===0?.065:.023
      w.box(x,6.625,z,size,.87,size,dark)
      if(j%8===0)w.box(x,7.097,z,.105,.082,.105,dark)
    }
  }
  // Dark, diamond-patterned wrought iron gallery above the Battery.
  const bay=1.6
  for(let n=-31;n<=4;n++){
    const u=(n+.5)*bay, [x,z]=pos(u,12.414)
    const ring=new T.TorusGeometry(.265,.018,4,22)
    w.mesh(ring,0x153c37,x,6.605,z,turn)
    for(const sign of [-1,1]){
      const [px,pz]=pos(u+sign*.374,12.421)
      for(const dy of [-1,1]){
        w.box(px,6.605+dy*.193,pz,.883,.036,.029,0x173f39,turn,-sign*dy*.474)
      }
    }
  }
  gateway(w)
}
function shrine(w,x,z,a,marker) {
  const at=local(x,z,a)
  const block=(u,y,v,dx,dy,dz,m)=>{const [px,pz]=at(u,v);w.box(px,6+y,pz,dx,dy,dz,m,a)}
  block(0,1.63,0,2.49,3.26,.54,'stone')
  block(0,.327,.05,2.74,.65,.67,'dark')
  block(0,.74,.066,2.73,.14,.74,'light')
  block(0,2.03,.32,1.246,1.38,.112,0xe4d8c0)
  for(const side of [-1,1]){
    block(side*.879,1.94,.298,.146,2.18,.297,'light')
    block(side*.88,3.061,.284,.305,.204,.41,'light')
    block(side*.88,.932,.284,.305,.204,.41,'light')
  }
  const cap=new T.Shape();cap.absarc(0,0,1.185,0,PI,false)
  w.mesh(new T.ExtrudeGeometry(cap,{depth:.52,bevelEnabled:false}),marker?'light':'stone',x,9.154,z,a)
  const [cx,cz]=at(0,.54)
  w.mesh(new T.TorusGeometry(1.03,.063,6,22,PI),'light',cx,9.154,cz,a)
  w.ball(cx,9.497,cz,.275,.29,.18,salt,10)
  for(let i=0;i<13;i++){
    const [px,pz]=at(.188*(i-6),.905)
    w.box(px,6.586,pz,.027,1.085,.028,0x203c33,a)
    w.cyl(px,7.168,pz,.002,.074,.198,0x203c33,4)
  }
  for(const y of [.219,.904,1.029])block(0,y,.905,2.295,.038,.041,0x203c33)
  w.block(x,z,2.55,1.86,a)
}

function bench(w,x,z,a) {
  const at=local(x,z,a)
  for(const s of [-.78,.78]){
    for(const v of [-.24,.24]){
      const [px,pz]=at(s,v)
      w.box(px,6.23,pz,.071,.46,.095,'iron',a)
    }
    const [u,v]=at(s,-.24)
    w.box(u,6.68,v,.057,.68,.056,'iron',a,0,-.14)
    const [p,q]=at(s)
    w.box(p,6.405,q,.092,.075,.64,'iron',a)
  }
  for(let j=0;j<5;j++){
    const[p,q]=at(0,-.236+j*.116)
    w.box(p,6.48,q,1.97,.076,.099,'wood',a)
  }
  for(let j=0;j<3;j++){
    const[p,q]=at(0,-.27-j*.023)
    w.box(p,6.65+j*.15,q,1.97,.12,.058,'wood',a,0,-.14)
  }
  w.block(x,z,1.95,.64,a)
}

// Split date-palm leaves into folded, individually drooping leaflets. All
// foliage is drawn in the same batch as the opaque vertex-coloured masonry.
function palm(w,rng,x,z,h,spread){
  const bark=0x806041
  w.cyl(x,6+h*.5,z,.205,.315,h,bark,9)
  for(let n=0;n<13;n++)w.cyl(x,6+h-n*.14,z,.225+n*.003,.31,.13,0x614a33,7)
  w.block(x,z,.68,.68)
  const greens=[0x3c6635,0x668036,0x557734,0x45632f,0x7d963e]
  const buffers=greens.map(()=>[])
  for(let i=0;i<27;i++){
    const az=i*2.39996+rng()*.18, up=i/27, len=spread*(.77+.4*rng())*(1-.32*up)
    const b=buffers[i%greens.length]
    const point=(t,v=0,drop=0)=>[cos(az)*t*len-sin(az)*v,len*((.45+up)*t-(1.14-.38*up)*t*t)-drop,sin(az)*t*len+cos(az)*v]
    for(let n=0;n<14;n++){
      const f=n/14,k=f+.072,width=.035*len*(1-f*.8)
      b.push(...point(f,-width*.28),...point(k),...point(f,width*.28))
      b.push(...point(k),...point(k,width*.24),...point(f,width*.28))
      for(const sign of [-1,1]){
        const l=(.11+.06*rng())*len*(1-f*.61), side=sign*l
        const p=point(f+.094,side,.6*l)
        b.push(...point(f),...point(k,sign*.014),...p,...point(k),...point(k+.035,side*.6,l*.32),...p)
      }
    }
  }
  buffers.forEach((v,i)=>{
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals()
    w.mesh(g,greens[i],x,6+h,z)
  })
}

// Paint the small leaf clusters once. Four cutout tiles share a single
// draw material, so interior branches and dappled shadows remain visible.
export function sprigs(w,rng){
  let map=null
  if(typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=1024
    const ctx=canvas.getContext('2d')
    for(let variant=0;variant<4;variant++){
      const flower=variant>1
      ctx.save();ctx.translate(variant%2*512,Math.floor(variant/2)*512)
      ctx.beginPath();ctx.rect(4,4,504,504);ctx.clip()
      function oval(x,y,rx,ry,rotation,color){
        ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rotation,0,TAU);ctx.fill()
      }
      const leafTones=variant===0?['#2a4927','#44612e','#61833c','#809748','#9caf56']:['#244e28','#39662e','#497737','#6a9340','#8ba343']
      const flowers=variant===2?['#a61732','#d42c43','#f73548','#ff6575']:['#b7354b','#f58e62','#ffcfa1','#fff2d4']
      for(let i=0;i<29;i++){
        const a=i*2.39996, r=Math.sqrt(rng()),x=256+cos(a)*185*r,y=222+sin(a)*166*r
        ctx.strokeStyle=i%2?'#514127':'#685535';ctx.lineWidth=2+rng()*4
        ctx.beginPath();ctx.moveTo(255,variant===0?422:488)
        ctx.quadraticCurveTo(251,350,x,y);ctx.stroke()
        for(let k=0;k<19;k++){
          const theta=rng()*TAU,rad=Math.sqrt(rng())*64
          const px=x+cos(theta)*rad,py=y+sin(theta)*rad
          const size=(variant===0?17:24)+rng()*12
          const tone=Math.min(4,Math.floor(rng()*3+(1-py/520)*2))
          const rotation=theta+(.5-rng())*.67
          oval(px,py,size,size*(.32+rng()*.29),rotation,leafTones[tone])
          oval(px-2,py-2,size*.83,size*.075,rotation,'#f7efab38')
        }
        if(flower&&i>10&&y<300&&rng()>.27)for(let k=0;k<7;k++){
          const px=x+(rng()-.5)*54,py=y+(rng()-.5)*49,r=5+8*rng()
          for(let j=0;j<5;j++){
            const rot=j*TAU/5
            oval(px+cos(rot)*r,py+sin(rot)*r,r*1.05,r*.78,rot,flowers[(j+k)%4])
          }
          oval(px,py,r*.38,r*.38,0,'#ffca4a')
        }
      }
      ctx.restore()
    }
    map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  }
  const leaves=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.39,vertexColors:true})
  leaves.name='Barrakka • foliage'
  const tiles=Array.from({length:4},(_,i)=>{
    const g=new T.PlaneGeometry(1,1),uv=g.attributes.uv
    for(let j=0;j<4;j++)uv.setXY(j,uv.getX(j)*.49+(i%2)*.5+.005,uv.getY(j)*.49+(i<2?.5:0)+.005)
    const tint=i===0?.78:.95
    g.setAttribute('color',new T.Float32BufferAttribute([1,1,1,1,1,1,tint*.72,tint*.76,tint*.63,tint*.72,tint*.76,tint*.63],3))
    return g
  })
  return (x,y,z,sx,sy,variant,yaw,tilt,spin)=>{
    const g=tiles[variant].clone().scale(sx,sy,1)
    w.mesh(g,leaves,x,y,z,yaw,spin,tilt)
  }
}

function plantings(w,rng){
  const sprig=sprigs(w,rng)
  function bed(x,z,width,depth,yaw,flowers=true){
    const at=local(x,z,yaw)
    w.box(x,6.12,z,width,.24,depth,'light',yaw)
    w.box(x,6.24,z,width-.28,.065,depth-.28,0x58482e,yaw)
    w.block(x,z,width,depth,yaw)
    const nx=Math.ceil((width-.7)/.65),nz=Math.ceil((depth-.7)/.63)
    for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){
      if(i&&i!==nx&&j&&j!==nz)continue
      const [a,b]=at((i/nx-.5)*(width-.76),(j/nz-.5)*(depth-.76))
      const height=.58+.29*rng(), color=flowers?(i%4===0?3:2):1
      for(let k=0;k<5;k++){
        const s=.86+rng()*.32
        sprig(a+(rng()-.5)*.27,6.25+height*.36,b+(rng()-.5)*.31,s,height,k%3?1:color,k*1.257+rng()*.27,(k-2)*.36,(rng()-.5)*.43)
      }
      sprig(a,6.27+height*.49,b,.93,.76,color,rng()*TAU,-1.13,rng())
    }
  }
  for(const b of [
    [164.2,244.6,4.2,9.1,.22],[179.6,249.8,5.4,8.5,.27],
    [158.2,254.4,6.2,2.25,.13],[148.7,261.7,4,9,-.12],
    [151.4,273.4,5.6,3.1,-.52],[163.5,277.1,8.6,2.1,.2],
    [174.4,267.6,2.2,5,.06],[183.75,262,4.2,10.1,-.15],
    [182.78,274.6,2.8,5.7,-.18],[171.5,282.9,8.94,3.1,turn],
    [148.7,287.8,11,9,.23],[144,299,7.9,6.1,turn],
    [194.8,250,2.1,4,.1],[136.4,265,8,15,-.19,false]
  ]) bed(...b)
  // Looking uphill from the Battery steps, the trees in this eastern bed
  // break the line of the inner coping but leave sky under the outer arch.
  for(const b of [[164,244,7.1,3.2],[181,248.6,7.4,3.45],[155.6,254.5,8.8,4.13],[148.7,263,6.8,3.6],[184.1,264.1,6.42,3.13],[169,284.7,8.8,4.2],[147.65,285.9,8.25,4.8],[182.65,275.77,6.8,3.4]]){
    palm(w,rng,...b)
  }
  for(const [x,z,h] of [[152,254,5.8],[139,261,7],[135.2,272,8.2],[143.5,291,6.6],[178.4,249,5.9],[184,260,4.36],[165,241,5.5],[172.5,282.2,5.8],[139.4,284,8.1],
    // Mapped tree row on the western approach to Castille Square, way 1340301688.
    [104.9,184.9,4.8],[100.1,179.29,5.07],[95.1,173.58,5.32],[90.1,167.79,4.91],
    [85,162,5.42],[80,156.1,5.1],[75.1,150.4,5.17],[120.35,208.32,4.52],[132,222.9,5.12]]){
    w.cyl(x,6+h/2,z,.17,.34,h,0x624c31,8);w.block(x,z,.67,.67)
    for(let n=0;n<7;n++){
      const a=n*2.4,dx=1.7*cos(a),dz=1.7*sin(a)
      const y=6+h+1.9*rng()
      rod(w,[x,6+h*.5,z],[x+dx,y-.47,z+dz],.14,0x574732,6,.062)
      for(let k=0;k<9;k++){
        const az=k*2.39996+.43*n, offset=.78+rng()*1.25
        const px=x+dx+cos(az)*offset, pz=z+dz+sin(az)*offset, py=y+(rng()-.5)*2.42
        rod(w,[x+dx,y-.51,z+dz],[px,py,pz],.053,0x574831,5,.015)
        for(let j=0;j<10;j++){
          const theta=j*2.39996+az, dist=.92*Math.sqrt(rng())
          const sx=1.24+rng()*.87,sy=1.41+rng()*.61
          sprig(px+cos(theta)*dist,py+(rng()-.5)*1.41,pz+sin(theta)*dist,
            sx,sy,j%4===0?1:0,theta,(rng()-.5)*2.54,(rng()-.5)*1.87)
        }
      }
    }
  }
  // Long terracotta geranium boxes are tucked against gallery piers.
  const at=local(...portal,turn)
  for(let i=-9;i<=1;i++){
    const [x,z]=at((i+.5)*5.45,10.4)
    w.box(x,6.222,z,1.18,.39,.47,0x985733,turn)
    w.box(x,6.398,z,1.27,.104,.518,0xc27853,turn)
    w.box(x,6.465,z,1.13,.032,.369,0x584535,turn)
    w.block(x,z,1.23,.53,turn)
    for(let j=0;j<6;j++){
      const [u,v]=at((i+.5)*5.45+(j%3-1)*.33,10.4+(j%2-.5)*.18)
      sprig(u,6.59,v,.61,.53,j%3?2:3,turn+.1+j*.91,(j%2-.5)*1.45,.23*rng())
    }
  }
  for(const b of [[153.8,266.5,1.94],[157.4,271.1,2.42],[163.2,272.9,PI],[167.3,270.6,-2.56],[169.3,264.7,-1.73],[190.7,286.5,-2.69],[164.7,300.3,turn],[146.8,309,turn]])bench(w,...b)
}

function fountain(w,rng){
  const x=163.1,z=263.7
  for(const [y,r,t,c] of [[6.086,4.82,.172,'dark'],[6.23,4.6,.22,'light'],[6.352,4.17,.03,0x438e8e]]){
    w.cyl(x,y,z,r,r,t,c,56)
  }
  for(let i=0;i<36;i++){
    const a=i*TAU/36, b=(i+1)*TAU/36
    const pt=(angle,r)=>[x+r*cos(angle),z+r*sin(angle)]
    const p=pt(a,4.42), q=pt(b,4.42)
    w.wall(...p,...q,6.33,.14,.48,'light')
    w.fence(...p,...q,.43)
    w.box(p[0],6.69,p[1],.04,.54,.04,'iron')
    w.wall(...p,...q,6.91,.041,.053,'iron')
    w.wall(...p,...q,6.58,.03,.031,'iron')
  }
  w.cyl(x,6.49,z,.31,.53,.25,'light',24)
  w.cyl(x,6.67,z,.17,.24,.12,bronze,18)
  const jet=new T.BufferGeometry(), positions=new Float32Array(270*3)
  jet.setAttribute('position',new T.BufferAttribute(positions,3))
  const spray=new T.Points(jet,new T.PointsMaterial({color:0xc2f1ff,size:.056,transparent:true,opacity:.82,depthWrite:false}))
  spray.position.set(x,6.65,z)
  spray.frustumCulled=false
  w.scene.add(spray)
  const drops=Array.from({length:270},(_,i)=>[i*2.4,.1+rng()**2*.91,.7+rng()*1.54,rng()])
  w.tick(time=>{
    for(let i=0;i<drops.length;i++){
      const [a,r,h,t]=drops[i],f=(t+time*(1.33-h*.21))%1
      positions[i*3]=cos(a)*r*f
      positions[i*3+1]=4*h*f*(1-f)-f*.29
      positions[i*3+2]=sin(a)*r*f
    }
    jet.attributes.position.needsUpdate=true
  })
  for(let j=1;j<4;j++){
    const g=new T.TorusGeometry(.64*j,.024,3,40)
    w.mesh(g,0x84bcb3,x,6.383,z,0,0,-PI/2)
  }
}
function statuary(w){
  // Memorial plinths and freestanding garden lamp standards.
  for(const [x,z,scale] of [[177.5,290.3,1.12],[154.3,274.1,.8],[194.4,262.6,.78]]){
    const a=local(x,z,turn)
    for (const [y,width,h] of [[.12,1.89,.24],[.34,1.65,.2],[.56,1.42,.24],[1.35,1.13,1.35],[2.12,1.28,.22],[2.31,1.49,.16]]){
      w.box(x,6+y*scale,z,width*scale,h*scale,width*scale,'light',turn)
    }
    w.block(x,z,1.88*scale,1.88*scale,turn)
    const [px,pz]=a(0,-.575*scale)
    w.box(px,6+1.42*scale,pz,.72*scale,.59*scale,.033,bronze,turn)
    const foot=6+2.42*scale
    w.cyl(x,foot,z,.43,.44,.082,bronze,12)
    for(const k of [-1,1]){
      const [bx,bz]=a(k*.13,k*.06)
      w.cyl(bx,foot+.44,bz,.123,.089,.82,bronze,7)
      const [cx,cz]=a(k*.32)
      w.ball(cx,foot+1.21,cz,.099,.34,.13,bronze,7)
    }
    w.cyl(x,foot+.98,z,.306,.377,.73,bronze,9)
    w.ball(x,foot+1.37,z,.353,.23,.231,bronze,8)
    w.ball(x,foot+1.72,z,.154,.221,.174,bronze,9)
  }
  for(const [x,z] of [[172.6,254.1],[179.35,274.5],[152.1,267],[159.2,291],[191.3,278.1],[166.9,247]]){
    w.cyl(x,6.32,z,.11,.21,.64,'iron',8)
    w.cyl(x,8.08,z,.052,.097,3.02,'iron',8)
    w.cyl(x,9.69,z,.18,.082,.22,'iron',6)
    w.cyl(x,10.04,z,.255,.18,.55,0xffefc5,6)
    for(let j=0;j<6;j++){
      const a=j*PI/3
      rod(w,[x+sin(a)*.18,9.77,z+cos(a)*.18],[x+sin(a)*.255,10.32,z+cos(a)*.255],.014,dark,4)
    }
    w.cyl(x,10.41,z,.07,.34,.24,'iron',6)
    w.ball(x,10.58,z,.064,.106,.064,dark,6)
    w.block(x,z,.34,.34)
  }
}
function battery(w){
  const outline=[[139.5,318.3],[195.8,291.3],[199.3,288],[204.4,310.2],[149.9,337]]
  polygon(w,outline,-48.5,-1.02,'dark')
  polygon(w,outline,-1.02,-.89,'paving')
  const outer=[outline[2],outline[3],outline[4],outline[0]]
  edge(w,outer,-.89,.63,.99,'stone')
  edge(w,outer,-.26,.14,1.14,'light',true)
  // The coarse walkway outline below the battery takes a diagonal shortcut
  // through the rampart. Keep that strip inside the retaining face solid.
  const [a,b]=[outline[4],outline[3]],dx=b[0]-a[0],dz=b[1]-a[1],length=hypot(dx,dz)
  w.block((a[0]+b[0])/2+3.84*dz/length,(a[1]+b[1])/2-3.84*dx/length,length,7.68,-Math.atan2(dz,dx))
  // Two concentric fields of limestone paving installed in 2020 to
  // replace the older turf. Slim border courses separate the centre walk.
  const deck=local(...portal,turn)
  for(const u of [-36.17,-6.95]){
    const [x,z]=deck(u,21.54)
    w.box(x,-.866,z,25.91,.043,11.85,'light',turn)
    for(let n=1;n<=11;n++){
      const a=12.95*n/11,b=5.91*n/11
      const loop=[deck(u-a,21.54-b),deck(u+a,21.54-b),deck(u+a,21.54+b),deck(u-a,21.54+b)]
      edge(w,[...loop,loop[0]],-.844,.009,.026,0x907f67)
    }
    for(const sign of [-1,1]){
      edge(w,[deck(u-12.95,21.54+sign*5.91),deck(u+12.95,21.54-sign*5.91)],-.843,.009,.027,0x927e62)
    }
  }
  // Parade rope, stacked shot and evergreen pots either side of the aisle.
  for(let i=0;i<10;i++){
    const [x,z]=deck(-36+i*3.38,28.86)
    w.cyl(x,-.402,z,.034,.042,.95,0x252522,6)
    w.cyl(x,-.814,z,.136,.171,.10,0x282520,8)
    if(i>0){
      const [a,b]=deck(-36+(i-.5)*3.38,28.86),[u,v]=deck(-36+(i-1)*3.38,28.86)
      rod(w,[x,.055,z],[a,-.13,b],.021,0x312a24,4)
      rod(w,[a,-.13,b],[u,.055,v],.021,0x312a24,4)
    }
  }
  for(const u of [-46,-34,-24.7,-18.1,-9,3]){
    const [x,z]=deck(u,16.76)
    w.cyl(x,-.48,z,.48,.31,.81,0x9a553b,10)
    w.cyl(x,-.11,z,.5,.5,.11,0xc47550,12)
    w.cyl(x,.34,z,.051,.091,.97,0x6b4833,7)
    for(let k=0;k<7;k++){
      w.ball(x+.35*cos(2.4*k),.86+(k%3)*.23,z+.35*sin(2.4*k),.454,.528,.421,k%2?0x5d7333:0x455929,6)
    }
  }
  for(const u of [-35,-23,-7,2]){
    const [x,z]=deck(u,28.14)
    w.box(x,-.797,z,1.22,.18,1.07,dark,turn)
    for(let row=0;row<3;row++)for(let i=0;i<4-row;i++)for(let j=0;j<4-row;j++){
      const [a,b]=deck(u+(i-1.5+row/2)*.25,28.14+(j-1.5+row/2)*.25)
      w.ball(a,-.606+.186*row,b,.123,.123,.123,0x222b29,5)
    }
  }
  // Keep the working carriage out of the stationary paving batch, so the
  // barrel and wheels recoil as one and leave their stone bed in place.
  const recoil=new T.Group()
  recoil.name='Saluting Battery • noon gun'
  const moving=new World(recoil,w.mats)
  for(const gun of batteryGuns){
    const [x,z]=gun
    w.box(x,-.855,z,2.22,.072,4.67,'dark',turn)
    carriage(gun===firingGun?moving:w,x,z)
  }
  moving.flush()
  w.saluteGun=recoil
  w.scene.add(recoil)
  function carriage(w,x,z){
    const at=local(x,z,turn), p=(u,v,y)=>{const[a,b]=at(u,v);return[a,y,b]}
    const y=boreHeight
    w.box(x,-.703,z,1.13,.23,2.36,0x262c2b,turn)
    w.box(x,-.506,z,1.03,.165,1.97,0x343c3b,turn)
    w.box(x,-.042,z,1.01,.24,1.28,0x252a29,turn)
    rod(w,p(-.61,-.3,.14),p(.61,-.3,.14),.135,0x222929,8)
    for (const sign of [-1,1]){
      const [cx,cz]=at(sign*.42,-.16)
      w.box(cx,-.216,cz,.16,.83,1.7,0x4c5552,turn,0,-.07)
      for(const v of [-.71,.57]) {
        rod(w,p(sign*.31,v,-.59),p(sign*.64,v,-.59),.246,0x282e31,10)
        rod(w,p(sign*.625,v,-.59),p(sign*.685,v,-.59),.086,0x776958,8)
      }
    }
    rod(w,p(0,-1.2,y(-1.2)),p(0,2,y(2)),.307,0x222b2c,14,.184)
    for(const [v,r] of [[-1.17,.342],[-.83,.326],[-.23,.29],[.46,.278],[1.88,.237]]){
      rod(w,p(0,v-.067,y(v-.067)),p(0,v+.067,y(v+.067)),r,0x333a3b,14)
    }
    rod(w,p(0,2,y(2)),p(0,2.02,y(2.02)),.127,0x0b0f10,12)
    w.ball(...p(0,-1.3,y(-1.3)),.15,.15,.15,dark,7)
  }
  // Meet the Lascaris cliff instead of extending the shelf above the lower
  // footway. The graded paving on the other side runs down to the wharf.
  polygon(w,[[0,237],[139,230],[149.8,329.45],[121,338],[60,332],[18,312]],-46,-12,'stone')
  const tower=0x725b4c
  w.box(118.6,-20.8,318.3,8.8,54.2,7.2,tower,turn)
  for(let i=0;i<10;i++)w.box(118.6,-42+5.44*i,318.3,9.1,.44,7.55,0x95816c,turn)
  w.wall(118.6,318.3,138.3,309.9,5.55,.45,3.5,'light')
  w.wall(118.6,318.3,138.3,309.9,6,.99,3,dark)
}

// The distant shore occupies many city cells. Bake it together without
// per-building shadow draws, with the same daylight and fog as the garden.
function distantBatch(w,shore=false){
  const positions=[],normals=[],colors=[],indices=[],color=new T.Color()
  const cube=new T.BoxGeometry(),v=new T.Vector3(),n=new T.Vector3(),up=new T.Vector3(0,1,0)
  const matrix=new T.Matrix4(),rotation=new T.Quaternion(),scale=new T.Vector3(),normalMat=new T.Matrix3()
  const add=(g,col,x,y,z,yaw=0,dx=1,dy=1,dz=1)=>{
    matrix.compose(v.set(x,y,z),rotation.setFromAxisAngle(up,yaw),scale.set(dx,dy,dz))
    normalMat.getNormalMatrix(matrix)
    const {position,normal}=g.attributes,offset=positions.length/3
    color.set(col)
    for(let i=0;i<position.count;i++){
      v.fromBufferAttribute(position,i).applyMatrix4(matrix)
      n.fromBufferAttribute(normal,i).applyMatrix3(normalMat)
      positions.push(v.x,v.y,v.z)
      normals.push(n.x,n.y,n.z)
      colors.push(color.r,color.g,color.b)
    }
    const idx=g.index?.array
    for(let j=0;j<(idx?.length??position.count);j++)indices.push(offset+(idx?idx[j]:j))
  }
  return {
    mesh:add,
    box(x,y,z,a,b,c,col,yaw=0){add(cube,col,x,y,z,yaw,a,b,c)},
    cyl(x,y,z,r,R,h,col,k=10){add(new T.CylinderGeometry(r,R,h,k),col,x,y,z)},
    wall(x,z,u,v,y,h,d,col){this.box((x+u)/2,y+h/2,(z+v)/2,hypot(u-x,v-z),h,d,col,-Math.atan2(v-z,u-x))},
    finish(){
      const g=new T.BufferGeometry()
      for(const [name,array] of [['position',positions],['normal',normals],['color',colors]])g.setAttribute(name,new T.Float32BufferAttribute(array,3))
      g.setIndex(indices)
      const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
      if(shore)m.onBeforeCompile=shader=>{
        shader.vertexShader='varying vec3 vCoast;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vCoast=position;')
        shader.fragmentShader='varying vec3 vCoast;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
          #include <color_fragment>
          vec2 uvCoast=vec2(vCoast.x+vCoast.z*.39,vCoast.y);
          vec2 blockCoast=floor(uvCoast*vec2(.32,.74));
          float weather=fract(sin(dot(blockCoast,vec2(12.9898,78.233)))*438.5453);
          float saltLine=smoothstep(-47.,-40.,vCoast.y);
          diffuseColor.rgb*=mix(.61,.95,saltLine)*(.84+.26*weather);
        `)
      }
      const mesh=new T.Mesh(g,m)
      mesh.name=shore?'Grand Harbour • opposing shores':'Grand Harbour • boats'
      w.scene.add(mesh)
      return mesh
    }
  }
}
function oppositeShore(w,rng){
  const d=distantBatch(w,true)
  const cliff=0xa38562, block=0xcda879
  const colors=[0xe4ca9e,0xc59c75,0xf4dcad,0xdfc8ac,0xd4bd93,0xdec793]
  const colorsAt=()=>colors[Math.floor(rng()*colors.length)]
  function bastion(path,base,top,mat){
    polygon(d,path,base,top,mat)
    edge(d,[...path,path[0]],top-.37,.76,1.3,cream)
    edge(d,[...path,path[0]],top-1.31,.33,1.51,0x8c785e)
  }
  // Birgu, the headland of Fort St Angelo, and the layered enceinte.
  polygon(d,[[322,748],[369,718],[457,739],[512,830],[471,1019],[498,1197],[566,1361],[708,1520],[830,1890],[70,1810],[259,1472],[386,1055],[460,1032],[425,1006],[386,1038],[368,997]],-54,-45.4,cliff)
  bastion([[360,742],[351,756],[333,759],[374,866],[388,873],[400,922],[410,978],[390,980],[391,1026],[418,1004],[473,994],[479,965],[466,943],[474,833],[432,743],[407,735]],-46,-34,block)
  bastion([[376,746],[364,756],[361,780],[364,802],[373,808],[379,835],[382,854],[401,853],[390,861],[401,901],[416,897],[415,946],[423,953],[457,956],[466,943],[465,839],[400,748]],-35,-22,0xc39f72)
  bastion([[387,832],[400,846],[406,843],[400,832],[412,820],[432,842],[439,828],[424,804],[404,824],[379,805],[373,808]],-23,-10,0xcdb48b)
  // Low buildings step up the glacis. Secondary footprints and wall bends
  // follow the mapped parapets. The sea-facing stonework is deliberately
  // darker near the quay than the sunlit officers’ quarters.
  const fortBuildings=[
    [[[407,735],[405,742],[414,745],[413,749],[422,754],[442,796],[447,794],[455,818],[465,813],[450,781],[447,782],[430,750],[434,748],[432,743]],-35,-27],
    [[[380,795],[383,792],[380,789],[385,785],[397,803],[393,806],[387,800],[385,802]],-23,-14],
    [[[463,855],[463,883],[454,883],[454,855]],-35,-22],
    [[[413,887],[429,885],[430,909],[440,908],[438,870],[410,876],[401,853],[390,861],[401,901],[416,897]],-24,-16],
    [[[418,862],[439,834],[448,841],[427,869]],-25,-14],
    [[[398,848],[389,833],[379,835],[382,854]],-23,-17],
    [[[407,853],[410,863],[421,853],[412,846]],-23,-12],
    [[[483,811],[506,854],[490,862],[481,848],[484,836],[474,817]],-46,-40]
  ]
  for(const [footprint,base,top] of fortBuildings)bastion(footprint,base,top,colorsAt())
  function sentry(x,z,y,r){
    d.cyl(x,y-.31,z,r*1.08,r*.63,1.83,0xad8e6e,8)
    d.cyl(x,y+1.72,z,r,r,4.13,cream,8)
    d.cyl(x,y+3.84,z,r*1.08,r*1.08,.44,0xc9ab7b,8)
    d.cyl(x,y+5.06,z,.19,r*1.09,2.03,0xceac7f,8)
    for(let i=0;i<4;i++){
      const az=i*PI/4+PI
      d.box(x+r*sin(az),y+1.87,z+r*cos(az),.64,1.52,.28,0x453b31,az)
    }
  }
  sentry(351,756,-34,1.9);sentry(365,756,-22,1.92);sentry(431,744,-27,1.82)
  function ports(x,z,u,v,y,count,width,height,screen=false){
    const yaw=-Math.atan2(v-z,u-x)
    const L=hypot(u-x,v-z),at=local(x,z,yaw)
    for(let i=0;i<count;i++){
      const [px,pz]=at((i+.5)*L/count)
      d.box(px,y,pz,width,height,.79,0x483f33,yaw)
      if(screen){
        d.box(px,y+height*.5+.14,pz,width+.6,.24,.94,cream,yaw)
        d.box(px,y-height*.5-.12,pz,width+.34,.22,.82,0xb39260,yaw)
      }
    }
  }
  ports(360,742,407,735,-37.79,7,1.51,2.04,true)
  ports(333,759,374,866,-37.4,15,1.27,1.93)
  ports(376,746,400,748,-25.1,5,1.14,1.91)
  ports(364,756,361,780,-25.1,4,1.27,1.64)
  ports(432,743,474,833,-37.4,13,1.72,2.11,true)
  ports(364,802,373,808,-26.6,3,1.22,2.1)
  ports(373,808,387,832,-13.1,6,1.17,2.65,true)
  ports(407,735,432,743,-30.2,5,1.39,2.02,true)
  ports(380,795,385,785,-17.1,3,1.09,2.37)
  ports(387,832,400,846,-15.6,3,1.3,2.52)
  edge(d,[[354,755],[352,766],[338,776],[355,817]],-35,4.44,1.27,0xdbc190)
  edge(d,[[442,733],[445,740],[455,741],[496,822]],-46,4.46,1.23,0x957550)
  edge(d,[[374,748],[421,806]],-23,2.35,1.7,0xe1c9a6)
  edge(d,[[369,718],[457,739],[512,830]],-46,1.61,2.01,0xa28d74)
  for(const [x,z,y,width,depth,h,ang] of [[395,823,-10,10,18,4.7,.54],[411,833,-10,15,11,6.1,.79],[390,808,-18,12,7,7,.63],[397,795,-22,18,9,5,.56]]){
    const at=local(x,z,ang), col=colorsAt()
    d.box(x,y+h/2,z,width,h,depth,col,ang)
    d.box(x,y+h,z,width+.71,.59,depth+.71,cream,ang)
    ports(...at(-width/2,-depth/2),...at(width/2,-depth/2),y+h*.5,Math.floor(width/3),1.45,2.13,true)
  }
  for(const [x,z] of [[423,849],[395,807],[386,825],[427,838],[403,829]]){
    d.cyl(x,-7,z,1.43,1.75,6.7,colorsAt(),8)
    d.cyl(x,-3.28,z,.39,1.79,1.73,0xcaad7c,8)
  }
  d.cyl(411,.42,833,.189,.23,18.8,0x524436)
  d.box(408.5,7.3,833,5.3,3.56,.21,0xb02f2a)
  d.box(408.5,7.3,832.855,5.3,.64,.12,0xfff8ee)
  d.box(409.6,7.3,832.81,.62,3.56,.093,0xfff8ee)
  const crown=new T.IcosahedronGeometry(1,1)
  function grove(x,z,y,count,r){
    for(let j=0;j<count;j++){
      const a=rng()*TAU,t=rng()*r
      const h=1.52+rng()*4.2
      d.mesh(crown,j%2?0x53643c:0x424e34,x+cos(a)*t,y+h*.56,z+sin(a)*t,0,h*.73,h,h*.71)
    }
  }
  grove(381,777,-22,12,8);grove(401,850,-18,10,7);grove(444,825,-27,9,8)
  // Senglea and its pointed spur, Kalkara and the outer harbour.
  polygon(d,[[-53,866],[-7,732],[8,723],[55,724],[86,834],[146,932],[168,999],[133,1161],[143,1493],[20,1636],[-160,1905],[-98,1270]],-54,-44.5,cliff)
  bastion([[84,859],[77,860],[69,810],[40,810],[39,757],[21,744],[0,752],[3,780],[16,788],[-40,855],[-37,876],[-50,951],[127,962]],-45,-23,0xbe9e72)
  sentry(14,748,-22.9,2.72)
  grove(19,769,-23,27,17);grove(27,812,-23,16,14)
  ports(0,752,21,744,-30,5,1.6,2.05)
  ports(21,744,39,757,-30,5,1.58,2.1)
  ports(39,757,40,810,-28,9,1.77,2.12,true)
  ports(16,788,-40,855,-28,13,1.84,2.12)
  ports(69,810,77,860,-32,7,2.75,4.01,true)
  for(let j=0;j<15;j++){
    const z=822+8*j,x=89+(z-834)*.58-8,y=-39+rng()*8
    d.box(x,y,z,13.5,2*(y+45),7.93,colorsAt(),-.54)
    d.box(x,y*2+45,z,14.1,.44,8.48,cream,-.54)
    const at=local(x,z,-.54)
    ports(...at(6.75,-3.96),...at(6.75,3.96),2*y+41.3,2,1.24,2.31)
  }
  polygon(d,[[692,1681],[852,1638],[770,1367],[763,1234],[799,1170],[758,1104],[778,1051],[1027,1010],[1035,1156],[1128,1261],[1225,1219],[1216,976],[1257,915],[1221,881],[1280,876],[1230,797],[1256,728],[1209,600],[1247,554],[1317,575],[1440,747],[1680,998],[1800,2000],[-300,2100]],-54,-39,0xb59872)
  bastion([[1210,598],[1244,560],[1312,591],[1420,755],[1549,953],[1298,1001],[1260,825]],-42,-24,block)
  polygon(d,[[-160,1905],[-129,1493],[-167,1387],[-314,1747],[-520,1717],[-367,1527],[-302,1091],[-400,1068],[-415,1000],[-854,934],[-837,816],[-908,801],[-959,888],[-1600,930],[-1550,2300],[1000,2300],[1000,1800]],-54,-38,cliff)
  // A compressed skyline beyond the mapped coast. Roof rooms and windows
  // break up the silhouette without modelling unseen streets.
  const neighbourhood=(x,z,cols,rows,step,base,inc,angle)=>{
    const at=local(x,z,angle)
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const [u,v]=at((i+rng()*.29)*step,(j+rng()*.16)*step)
      const ht=base+j*inc+rng()*10.4, width=step*(.77+rng()*.33), height=ht+46
      d.box(u,-46+height/2,v,width,height,step,colorsAt(),angle)
      if(rng()<.47)d.box(u,ht+1.51,v,width*.56,3.02,step*.54,colorsAt(),angle)
      if(j<2&&v<1260){
        d.box(u,ht-.45,v,width+.41,.65,step+.38,cream,angle)
        const merlon=local(u,v,angle)
        if(rng()<.66){
          const [a,b]=merlon(width*.3,step*.15)
          d.cyl(a,ht+1.7,b,.82,.95,2.9,0xb3aea4,6)
        }
        if(i%3===0){
          const [a,b]=merlon(0,-step*.53)
          d.box(a,ht-4.1,b,3.36,3.07,2.08,i%2?0x556851:0x914f41,angle)
          d.box(a,ht-2.38,b,3.89,.32,2.31,cream,angle)
        }
      }
      if(j===0 || j===1)for(let k=-1;k<=1;k++){
        const [a,b]=local(u,v,angle)(k*width*.285,-step*.5)
        d.box(a,ht-3.88,b,1.52,2.73,.25,0x544a3c,angle)
        if(j===0&&v<1260)d.box(a,ht-7.74,b,1.43,2.52,.25,0x675941,angle)
      }
    }
  }
  neighbourhood(-19,847,6,12,13.6,-19,.83,.045)
  neighbourhood(-47,1011,11,13,15,-21,.24,.018)
  neighbourhood(392,1096,6,12,14,-25,.84,-.04)
  neighbourhood(343,1280,12,10,16,-18,.29,.05)
  neighbourhood(793,1112,13,10,16.4,-22,.36,.08)
  neighbourhood(-837,1020,19,8,21,-20,.98,-.059)
  neighbourhood(140,1780,28,8,21,-16,1.16,.1)
  function dome(x,z,top,r){
    d.cyl(x,top-6,z,r,r,12,cream,16)
    d.mesh(new T.SphereGeometry(r,14,8,0,TAU,0,PI/2).scale(1,1.28,1),0xb37553,x,top,z)
    d.cyl(x,top+r*1.32,z,1.52,1.92,5.5,cream,7)
    for(const s of [-1,1]){
      d.box(x+r*s*1.21,top-5,z-7,6.6,23,7,cream)
      d.box(x+r*s*1.21,top+3,z-10.54,2.92,3.6,.32,0x655445)
      d.cyl(x+r*s*1.21,top+9,z-7,.3,4.8,6,0xb8876f,4)
    }
  }
  dome(32,1054,-1,10);dome(330,1438,5,12);dome(930,1400,-4,11)
  // Quays and a sparse forest of masts delineate the head of Dockyard Creek.
  for(const [x,z,u,v,n] of [[139,999,132,1180,26],[383,1058,335,1200,22],[436,1000,450,1058,11]]){
    d.wall(x,z,u,v,-48,1.27,6.8,0xc3af8f)
    for(let i=0;i<n;i++){
      const f=(i+rng()*.4)/n,q=x+(u-x)*f+(x<230?11:-11),r=z+(v-z)*f
      const h=12+14*rng()
      d.box(q,-47.09,r,16.4,2.44,4.3,0xfdf6d9,.17)
      d.box(q,-45.63,r,8.06,1.25,3.44,0xc5c3b2,.17)
      d.box(q,-46+h/2,r,.28,h,.28,0x6c7068)
    }
  }
  // Waterfront cranes on the dockyard side.
  for(const [x,z,h] of [[-365,1157,62],[-399,1176,51],[-541,1190,76],[958,1190,65],[1037,1254,54]]){
    const col=0xa5683f
    d.box(x,-45+h/2,z,3.4,h,3.6,col)
    d.box(x,-45+h,z,12,5.52,6,0xb2754d)
    d.box(x+15,-40+h,z,60,1.56,1.6,col)
    d.box(x+39,-45+h-6,z,.55,16,.55,0x6c6052)
  }
  // A large yacht alongside the western face of the fort helps establish
  // the vertical and horizontal scale of the harbour in the gallery view.
  const yacht=local(335,933,-1.33)
  polygon(d,[yacht(-39,-6),yacht(28,-6),yacht(41,-3),yacht(49,0),yacht(36,5),yacht(-39,6)],-49,-43.2,0xf2f0e5)
  for(let i=0;i<3;i++){
    const [x,z]=yacht(-2-i*1.3)
    d.box(x,-42.3+i*2.75,z,60-i*10,1.93,10-i*.78,0x263a47,-1.33)
    d.box(x,-40.96+i*2.75,z,65-i*10,.91,11.31-i*.78,0xece9db,-1.33)
  }
  d.cyl(335,-32.23,933,.29,.73,7.52,0xefece1)
  d.finish()
}

// Capture the distant skyline in angular coordinates, once, from the
// reflected terrace eye. A small CPU raster keeps the 3D silhouette and
// colour without a second WebGL render per frame or a network panorama.
function reflection(w) {
  const mesh=w.scene.getObjectByName('Grand Harbour • opposing shores')
  const W=1024,H=160,pixels=new Uint8Array(W*H*4),depth=new Float32Array(W*H).fill(Infinity)
  const {position,normal,color}=mesh.geometry.attributes,idx=mesh.geometry.index.array
  const px=new Float32Array(position.count),py=new Float32Array(position.count),range=new Float32Array(position.count)
  for(let i=0;i<position.count;i++){
    const x=position.getX(i)-186.65,z=position.getZ(i)-293.9
    const dist=hypot(x,z)
    range[i]=dist
    px[i]=(.5+Math.atan2(x,z)/PI)*W
    py[i]=(position.getY(i)+103.68)*H/(.32*dist)
  }
  for(let k=0;k<idx.length;k+=3){
    const a=idx[k],b=idx[k+1],c=idx[k+2]
    const ax=px[a],ay=py[a],bx=px[b],by=py[b],cx=px[c],cy=py[c]
    const y0=Math.max(0,Math.floor(Math.min(ay,by,cy))),y1=Math.min(H-1,Math.ceil(Math.max(ay,by,cy)))
    const x0=Math.max(0,Math.floor(Math.min(ax,bx,cx))),x1=Math.min(W-1,Math.ceil(Math.max(ax,bx,cx)))
    const det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy)
    if(Math.abs(det)<.022||x0>x1||y0>y1)continue
    const light=.46+.57*Math.max(0,-.52*normal.getX(a)+.74*normal.getY(a)+.41*normal.getZ(a))
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const u=((by-cy)*(x-cx)+(cx-bx)*(y-cy))/det
      const v=((cy-ay)*(x-cx)+(ax-cx)*(y-cy))/det
      if(u<0||v<0||u+v>1)continue
      const r=u*range[a]+v*range[b]+(1-u-v)*range[c],at=y*W+x
      if(r>=depth[at])continue
      depth[at]=r
      pixels[4*at]=Math.min(255,255*color.getX(a)*light)
      pixels[4*at+1]=Math.min(255,255*color.getY(a)*light)
      pixels[4*at+2]=Math.min(255,255*color.getZ(a)*light)
      pixels[4*at+3]=255
    }
  }
  const map=new T.DataTexture(pixels,W,H)
  map.magFilter=map.minFilter=T.LinearFilter;map.needsUpdate=true
  return map
}

// A small passenger ferry crossing the open part of Grand Harbour. Its wake
// uses earlier positions on the same curve, so it trails the hull on turns.
function crossing(w){
  const d=distantBatch(w), cream=0xfaf6e9, blue=0x204657
  const hull=[[-11,-3.16],[8.1,-3.16],[11.2,-1.99],[12.04,0],[11.2,1.99],[8.1,3.16],[-11,3.16]]
  polygon(d,hull,-.85,.69,blue)
  polygon(d,hull,.69,1.44,cream)
  polygon(d,hull,1.44,1.66,0xb54338)
  d.box(-.5,2.58,0,18.7,2.27,5.91,cream)
  d.box(-.5,3.95,0,19.24,.44,6.37,cream)
  d.box(5.96,4.97,0,4.7,1.93,5.44,cream)
  d.box(5.92,6.02,0,5.31,.23,5.87,cream)
  d.box(8.39,5.22,0,.14,1.09,5.16,blue)
  d.box(8.92,2.81,0,.16,1.28,5.67,blue)
  for(const k of [-1,1]){
    for(let n=0;n<12;n++)d.box(-8.87+1.53*n,2.8,k*2.965,1.32,1.36,.077,blue)
    d.box(5.85,5.23,k*2.72,4,.99,.083,blue)
    d.box(-3.24,5.05,k*2.76,13.28,.083,.08,0x6c7778)
    for(let n=0;n<8;n++)d.box(-9.55+n*1.83,4.61,k*2.77,.083,.98,.08,0x667675)
  }
  d.box(-4.34,4.26,0,7.92,.27,4.53,0x1e6175)
  d.cyl(5.93,7.1,0,.063,.1,2.53,blue,6)
  d.box(5.27,7.78,0,1.48,.94,.07,0xb4292c)
  d.box(5.61,7.78,0,.78,.98,.12,cream)
  const boat=d.finish()
  boat.name='Grand Harbour • passenger ferry'
  const trail=new T.BufferGeometry(),segments=18
  const pts=new Float32Array((segments+1)*12),colors=[],indices=[]
  for(let i=0;i<=segments;i++){
    const f=i/segments
    for(let q=0;q<4;q++)colors.push(.8,.98,1,(q===0||q===3?.52:.14)*(1-f))
    if(i)for(const n of [0,2]){
      const start=(i-1)*4+n
      indices.push(start,start+1,start+4,start+4,start+1,start+5)
    }
  }
  trail.setAttribute('position',new T.BufferAttribute(pts,3))
  trail.setAttribute('color',new T.Float32BufferAttribute(colors,4));trail.setIndex(indices)
  const wake=new T.Mesh(trail,new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,vertexColors:true,depthWrite:false}))
  wake.frustumCulled=false;w.scene.add(wake)
  w.tick(t=>{
    const a=t*.047-1.46
    const angle=q=>-Math.atan2(82*cos(q),-118*sin(q))
    const x=q=>210+118*cos(q),z=q=>521+82*sin(q)
    boat.position.set(x(a),seaLevel+.12*sin(t*1.3),z(a))
    boat.rotation.set(.018*sin(1.32*t),angle(a),.008*cos(.91*t),'YXZ')
    for(let i=0;i<=segments;i++){
      const q=a-i*.023, yaw=angle(q),width=3.22+i*.42+.19*sin(t*2+i)
      for(let j=0;j<4;j++){
        const v=(j>1?1:-1)*(j===0||j===3?width:width*.52)
        const idx=12*i+j*3
        pts[idx]=x(q)-10.1*cos(yaw)+sin(yaw)*v
        pts[idx+1]=seaLevel+.14
        pts[idx+2]=z(q)+10.1*sin(yaw)+cos(yaw)*v
      }
    }
    trail.attributes.position.needsUpdate=true
  })
}

function harbour(w){
  // Low-amplitude wavelets, Fresnel sky tint and broken sun glitter. World
  // coordinates keep the pattern anchored to the water when the player moves.
  const mat=new T.ShaderMaterial({
    uniforms:{coast:{value:reflection(w)},clock:{value:0},haze:{value:w.scene.fog?.color||new T.Color(0xb2d2d9)}},
    vertexShader:`
      varying vec3 wp;
      void main(){
        wp=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:`
      uniform float clock;
      uniform vec3 haze;
      uniform sampler2D coast;
      varying vec3 wp;
      float hash(vec2 p){
        vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 v=normalize(cameraPosition-wp);
        vec2 uv=wp.xz;
        float d=distance(wp,cameraPosition);
        float t=clock;
        vec2 drift=vec2(t*.11,t*.27);
        float swell=noise(uv*.027+drift*.26);
        float ripple=noise(uv*vec2(.42,1.17)+drift);
        float chop=noise(uv*vec2(.86,2.8)-drift);
        float l=mix(ripple,chop,.45);
        float glint=smoothstep(.713,.936,l)*(.62+.38*swell);
        float sheen=pow(1.-clamp(v.y,0.,1.),4.);
        vec3 water=mix(vec3(.008,.098,.159),vec3(.016,.233,.285),swell);
        water=mix(water,vec3(.045,.214,.35),sheen*.94);
        water+=(l-.48)*vec3(.044,.14,.18);
        water+=vec3(1.23,1.29,1.18)*glint*(1.-smoothstep(300.,870.,d));
        vec2 delta=wp.xz-vec2(186.65,293.9);
        vec2 proj=vec2(.5+atan(delta.x,delta.y)/3.14159265,174./max(1.,length(delta)));
        vec2 wriggle=vec2((ripple-.5)*.009,(l-.5)*.24+(swell-.5)*.046);
        vec4 land=texture2D(coast,proj+wriggle);
        float falloff=smoothstep(.06,.35,proj.x)*(1.-smoothstep(.86,.99,proj.x));
        falloff*=1.-smoothstep(.75,.95,proj.y);
        water=mix(water,land.rgb*.85+vec3(.012,.024,.03),.46*land.a*falloff*sheen);
        water=mix(water,haze,1.-exp(-d*d*.00000055));
        gl_FragColor=vec4(water,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const sea=new T.Mesh(new T.PlaneGeometry(6200,6200).rotateX(-PI/2),mat)
  sea.position.set(100,seaLevel,200)
  sea.name='Grand Harbour • water'
  w.scene.add(sea); w.tick(t=>{mat.uniforms.clock.value=t})
  const d=distantBatch(w)
  function boat(x,z,a,s,sail=true){
    const at=local(x,z,a), white=0xfffae7
    const point=(u,v)=>at(u*s,v*s)
    const outline=[[-3.9,-1.27],[2.61,-1.24],[4.8,0],[2.61,1.24],[-3.9,1.27]].map(([u,v])=>point(u,v))
    polygon(d,outline,-48.73,-48+.78*s,white)
    d.box(x,-48+.96*s,z,4.9*s,.58*s,1.86*s,0x2e5163,a)
    d.box(x,-48+1.31*s,z,5.12*s,.17*s,2*s,white,a)
    if(sail){
      d.cyl(x,-48+5.2*s,z,.053*s,.063*s,10.3*s,white,5)
      const sailGeometry=new T.ShapeGeometry(new T.Shape([new T.Vector2(-3.6*s,1.77*s),new T.Vector2(-.1*s,1.77*s),new T.Vector2(-.1*s,9.74*s)]))
      d.mesh(sailGeometry,white,x,-48,z,a)
    } else {
      for(const sign of [-1,1])d.wall(...point(-3.82,sign),...point(-17,sign*3),-47.91,.066,.36*s,0xb2d9d4)
    }
  }
  for(const p of [[102,466,-.43,1.45,false],[248,579,.76,1.26],[350,632,-.1,1.45,false],[521,591,.23,1.57],[588,702,-.5,1.17],[71,614,.09,1.54],[15,485,-.16,1.29,false],[168,681,-.83,1],[315,803,.76,.95],[746,778,-.51,1.37],[434,516,.32,.97,false]])boat(...p)
  for(let i=0;i<14;i++)boat(194+(i%2)*34,860+i*21,.41,.94+i%3*.12,i%5===0)
  d.finish()
}

export function buildGardens(w){
  let seed=137621
  const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  pavingMaterials(w)
  terrace(w)
  fountain(w,rng)
  plantings(w,rng)
  statuary(w)
  battery(w)
  oppositeShore(w,rng)
  harbour(w)
  crossing(w)
}
