import * as T from 'three'
import {surface} from './storefront.js'
import {sprigs} from './gardens.js'
import {bellCentre,bellAngle,bellDeck,stairTop,stairEnd,stairRise,stairWidth,risers} from './barrakkaPlan.js'

// Local metres. Survey anchors and paths © OpenStreetMap contributors.
// A single frame at the entrance, each portico and the stair axis keeps
// masonry, railings, photographic reliefs and the walkable gaps in register.
const {PI,hypot,sin,cos,sqrt,atan2}=Math, tau=PI*2
const pine=0x234735,bronze=0x3b493f,green=0x43582b,trim='light',ashlar='stone'
const ring=[[699.12,314.07],[706.2,314.04],[783,321.78],[783.31,329.03],[761.51,376.31],[758.28,378.51],[688.04,343.5]]
const frame=(front,x,z,a)=>front([x,z],[x+cos(a),z+sin(a)])
const circle=(x,z,r,n=32)=>Array.from({length:n},(_,j)=>[x+r*cos(j*tau/n),z+r*sin(j*tau/n)])
function panels(p,i,uv){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(i)
  if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.computeVertexNormals()
  return g
}
function flat(w,pts,y,m){
  const [x,z]=pts[0],pl=pts.map(([a,b])=>new T.Vector2(a-x,z-b))
  const g=new T.ShapeGeometry(new T.Shape(pl)).rotateX(-PI/2)
  w.mesh(g,m,x,y,z)
}
export function tube(w,[x,y,z],[a,b,c],r,m,r2=r,n=6){
  const dx=a-x,dy=b-y,dz=c-z,l=hypot(dx,dy,dz)
  w.cyl((a+x)*.5,(b+y)*.5,(z+c)*.5,r2,r,l,m,n,-Math.asin(dx/l),atan2(dz,dy))
}
// Indexed, open profiles keep the many turned stone mouldings inexpensive.
function turned(w,x,y,z,profile,mat,n=36,point=(x,z)=>[x,z]){
  const p=[],index=[]
  for(let j=0;j<profile.length;j++)for(let i=0;i<n;i++){
    const [r,h]=profile[j],t=tau*i/n,k=j*n+i,l=j*n+(i+1)%n
    const [X,Z]=point(r*cos(t),r*sin(t))
    p.push(X,h,Z)
    if(j)index.push(k-n,k,l,l,l-n,k-n)
  }
  w.mesh(panels(p,index),mat,x,y,z)
}
function barrier(w,pts,h=.15,loop=true){
  for(let i=0;i<pts.length-1+(loop?1:0);i++)w.fence(...pts[i],...pts[(i+1)%pts.length],h)
}
function pattern(width,height,paint,repeat=false,tint=0xffffff){
  let map
  if(typeof document!=='undefined'){
    const cv=document.createElement('canvas');cv.width=width;cv.height=height
    paint(cv.getContext('2d'))
    map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
    if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping
    map.anisotropy=4
  }
  return new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.39,color:tint})
}
function ironwork(ornate){
  return pattern(512,256,c=>{
    c.fillStyle=c.strokeStyle=ornate?'#233335':'#24472d'
    if(ornate){
      for(const x of [0,248,256,504])c.fillRect(x,0,6,256)
      for(const y of [2,32,219,248])c.fillRect(0,y,512,6)
      for(const x of [0,256]){
        c.lineWidth=5;c.beginPath();c.ellipse(x+128,128,74,71,0,0,tau)
        c.moveTo(x+6,36);c.lineTo(x+249,220);c.moveTo(x+6,220);c.lineTo(x+249,36);c.stroke()
      }
    }else{
      for(let i=0;i<16;i++){
        const x=i*32+16
        c.fillRect(x-2,10,4,246)
        c.beginPath();c.moveTo(x,0);c.lineTo(x+10,21);c.lineTo(x,16);c.lineTo(x-10,21);c.closePath();c.fill()
      }
      for(const y of [31,179,233])c.fillRect(0,y,512,6)
    }
  },true)
}
function grill(w,mat,a,b,y,h,rise=0){
  const dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz),n=Math.max(1,Math.round(l/2.6))
  const g=panels([0,0,0,l,rise,0,l,h+rise,0,0,h,0],[0,1,2,0,2,3],[0,0,n,0,n,1,0,1])
  w.mesh(g,mat,a[0],y,a[1],-atan2(dz,dx))
  tube(w,[a[0],y+h,a[1]],[b[0],y+h+rise,b[1]],.029,mat===w.mats.lbPikes?pine:'iron',.029,5)
}
function bench(w,x,z,y,ang,len=1.78){
  // The Lower gardens use open-backed semicircular ends, not park pews.
  const rot=-ang,c=cos(ang),s=sin(ang)
  for(let k=-1;k<=1;k++)w.box(x-s*k*.147,y+.448,z+c*k*.147,len,.052,.134,'wood',rot)
  for(const side of [-1,1]){
    const a=x+c*side*(len*.5-.072),b=z+s*side*(len*.5-.072)
    for(const d of [-.204,.204])w.box(a-d*s,y+.425,b+d*c,.035,.85,.039,pine,rot)
    w.box(a,y+.793,b,.044,.047,.49,pine,rot)
  }
  w.box(x-.207*s,y+.79,z+.207*c,len-.15,.038,.038,pine,rot)
  w.block(x,z,len,.48,rot)
}
function temple(w,front,y,stem){
  const x=732.20,z=338.82,A=atan2(8.01,-2.85),f=frame(front,x,z,A)
  const levels=[[0,.22,8.6,8.94,'dark'],[.22,1.69,8.2,8.49,ashlar],[1.69,1.79,8.55,8.82,trim],
    [1.79,1.87,8.74,8.99,'dark'],[1.87,2.17,8.57,8.88,ashlar],
    [7.23,7.91,7.98,8.37,trim],[7.91,7.995,8.05,8.43,trim],[7.995,8.64,7.98,8.37,ashlar],
    [8.64,8.76,8.32,8.6,trim],[8.76,8.87,8.52,8.82,'dark'],[8.87,9.08,8.69,8.98,trim]]
  for(const [l,h,a,b,m] of levels)f.box(0,y+(l+h)/2,0,a,h-l,b,m)
  w.block(x,z,8.74,9.02,f.yaw)
  const p=[],i=[]
  for(let j=0;j<3;j++)for(let k=0;k<60;k++){
    const r=[.454,.444,.382][j]-(k%3?.025:0),t=tau*k/60,m=60*j+k,n=60*j+(k+1)%60
    p.push(cos(t)*r,[0,.87,4.68][j],sin(t)*r)
    if(j)i.push(m-60,m,n,n,n-60,m-60)
  }
  // Wrap the unshadowed flutes in Joseolgon’s 2025 study around the
  // modelled drums. Reverse each half-turn at its edge to close the seam.
  const uv=[]
  for(let j=0;j<3;j++)for(let k=0;k<60;k++){
    const t=(1-Math.cos(k*tau/60))*.5,h=[0,.186,1][j]
    uv.push((257.6+t*(13.6-1.6*h)+h*5.1)/635,1-(260-111*h-t*1.84)/423)
  }
  const shaft=panels(p,i,uv)
  for(let a=0;a<4;a++)for(let b=0;b<4;b++){
    if(a*b*(3-a)*(3-b))continue
    const u=(a-1.5)*2.27,d=(b-1.5)*2.39
    f.solid(u,y+2.17,d,shaft,'lb-palm')
    const [X,Z]=f.at(u,d)
    turned(w,X,y,Z,[[.396,6.83],[.401,6.9],[.47,6.96],[.501,7.074]],ashlar,16)
    f.box(u,y+7.143,d,1.115,.174,1.116,trim)
  }
  // The small cella is freestanding. Four recessed figures face through
  // genuine openings. A relief and lettering are mapped only to their stone.
  f.box(0,y+4.68,0,2.57,5.02,2.57,ashlar)
  for(let j=0;j<4;j++){
    const face=frame(front,x,z,A+j*PI/2),end=j%2===0
    const relief=j===0?['lb-jet',635,423,[226,148,243,149,243,224,225,223]]:
      j===2?['lb-virtue',700,934,[274,357,406,357,410,727,273,727]]:
      ['lb-ball',1200,898,[548,381,638,381,640,633,549,632]]
    surface(face,relief,0,y+3.04,1.296,1.43,3.63)
    for(const s of [-1,1]){
      face.box(s*1.02,y+4.65,1.345,.53,4.93,.23,ashlar)
      face.box(s*1.02,y+6.81,1.37,.636,.15,.32,trim)
      face.box(s*1.02,y+2.61,1.42,.64,.87,.33,trim)
    }
    face.box(0,y+3.008,1.48,1.5,.11,.42,trim)
    face.box(0,y+6.98,1.39,2.92,.144,.31,trim)
    const breadth=end?7.98:8.37,D=end?4.185:3.99
    for(let q=-3;q<=3;q++){
      const u=q*(breadth-.48)/6
      face.box(u,y+8.314,D+.037,.428,.632,.096,trim)
      face.box(u,y+7.95,D+.068,.472,.082,.144,ashlar)
      for(const sign of [-1,1])face.box(u+sign*.088,y+8.305,D+.083,.032,.56,.02,0xb59e7d)
    }
    if(!end)continue
    if(j===0){
      surface(face,['lb-ball',1200,898,[344,264,879,264,879,304,344,304]],0,y+7.275,4.198,7.7,.593)
      surface(face,['lb-ball',1200,898,[562,786,638,786,638,837,562,837]],0,y+.541,4.257,1.08,.71)
    }else surface(face,['lb-oleander',423,635,[85,239,346,205,346,242,85,273]],0,y+7.29,4.198,6.751,.53)
    if(j===0){
      const tympanum=panels([-3.83,0,0,3.83,0,0,0,1.087,0],[0,1,2],[337/1200,1-163/898,872/1200,1-163/898,.499,1-88/898])
      face.solid(0,y+9.085,4.349,tympanum,'lb-ball')
    }
  }
  // A pitched, solid roof with a dentilled drip mould and recessed tympanum.
  const roof=new T.Shape([new T.Vector2(-4.27,0),new T.Vector2(4.27,0),new T.Vector2(0,1.277)])
  f.solid(0,y+9.08,-4.338,new T.ExtrudeGeometry(roof,{depth:8.676,bevelEnabled:false}),ashlar)
  for(const s of [-1,1]){
    f.box(2.133*s,y+9.756,0,4.62,.19,9.14,trim,-s*.29)
    f.box(2.145*s,y+9.89,0,4.69,.102,9.29,'dark',-s*.29)
    for(const v of [-1.16,1.16])f.box(v,y+7.136,s*2.44,.17,.193,2.19,'dark')
  }
  const fence=[[-5.18,-5.24],[5.18,-5.24],[5.18,5.24],[-5.18,5.24]].map(a=>f.at(...a))
  flat(w,fence,y+.072,0x554834);barrier(w,fence)
  for(let k=0;k<4;k++){
    const a=fence[k],b=fence[(k+1)%4]
    grill(w,w.mats.lbPikes,a,b,y+.077,1.05)
    w.wall(...a,...b,y+.012,.139,.126,trim)
    for(let j=0;j<24;j++){
      const r=j/24,X=.94*((1-r)*a[0]+r*b[0])+.06*x,Z=.94*((1-r)*a[1]+r*b[1])+.06*z
      for(let n=0;n<3;n++)stem(X,y+.425,Z,.95,.82,n===0?(k%2?3:2):1,n*2+j,-n*.59,j*.243)
    }
  }
  // July 2025, behind the temple. Keep the oleanders inside the fence,
  // preserving the path round the back and the view through the columns.
  for(const u of [-2.488,.974]){
    const pt=(a,h,d)=>{const [x,z]=f.at(a,d);return [x,y+h,z]}
    const fork=pt(u-.134,1.363,-4.698)
    tube(w,pt(u,0,-4.68),fork,.076,0x70583a,.053)
    for(let k=0;k<5;k++){
      const a=k*2.4,b=u+.65*sin(a),h=2.19+.34*cos(a*2),d=-4.697+.267*cos(a)
      tube(w,fork,pt(b,h,d),.051,0x796143,.018)
      for(let j=0;j<8;j++){
        const [x,H,z]=pt(b+.322*cos(j*2.4),h+.193*sin(j*1.1),d+.194*sin(j*2.4))
        stem(x,H,z,.97,1.061,j%3===1?1:3,a+j*2.1,j*.26,.28*sin(j))
      }
    }
  }
  for(const d of [-4.75,4.75])for(const u of [-2.23,2.23]){
    const [a,b]=f.at(u,d)
    f.box(u,y+.773,d,1.59,1.43,.645,green)
    for(let j=0;j<24;j++)stem(a+.39*cos(j),y+.8+.52*sin(j*2.97),b+.97*sin(j),.86,.85,1,j*.96,sin(j)*.51,cos(j)*.34)
  }
}

function colonnade(w,front,y,tree,stem){
  const f=front([770.49,335.98],[752.61,373.37]),length=41.12,bay=length/7,D=8.79
  const shadow=0x9d8360,archHeight=6.93,z=f.yaw
  // Outer arch imposts carry the original ring-and-saltire rails. Both
  // banks of arches are roofless, including the narrow north exit.
  function arches(g,span,spring,depth,height){
    const p=[],i=[],n=20
    for(let k=0;k<=n;k++){
      const a=PI*(1-k/n),x=span*.5*cos(a),v=spring+span*.5*sin(a),m=k*4
      p.push(x,v,-depth/2,x,height,-depth/2,x,v,depth/2,x,height,depth/2)
      if(k)i.push(m-4,m-3,m,m,m-3,m+1,m-2,m+2,m-1,m-1,m+2,m+3,m-4,m,m-2,m-2,m,m+2)
    }
    g.solid(0,y,0,panels(p,i),ashlar)
  }
  function pier(g,u,b,spring,h=archHeight,stain=false){
    g.box(u,y+h/2,0,b,h,.83,ashlar)
    g.box(u,y+spring-.135,0,b+.271,.27,1.04,trim)
    g.box(u,y+.147,0,b+.047,.291,.914,'dark')
    w.block(...g.at(u),b+.05,.92,g.yaw)
    if(stain){
      const weather=['lb-arch',650,867,[89,204,128,300,115,671,88,720]]
      surface(g,weather,u,y+.284,.419,b-.015,h-.305)
      const rev=front(g.at(u),g.at(u-1))
      surface(rev,weather,0,y+.285,.42,b-.015,h-.302)
    }
  }
  for(const d of [0,-D]){
    const g=front(f.at(0,d),f.at(length,d)),thickness=d===0?1.77:2.08,span=bay-thickness,spring=3.83
    for(let k=0;k<=7;k++){
      pier(g,k*bay,thickness,spring,archHeight,true)
      if(k===7)break
      const c=(k+.5)*bay
      arches(g.slice(c,c+1),span,spring,.83,archHeight)
      if(d){
        const a=g.at(c-span/2,.07),b=g.at(c+span/2,.07)
        grill(w,w.mats.lbRail,a,b,y+.156,1.03);w.fence(...a,...b,.14)
        g.box(c,y+.091,.062,span,.185,.452,'dark')
        g.box(c,y+.198,.084,span,.057,.357,trim)
      }
      if(k===0)continue
      const pos=d?.823:-.823
      bench(w,...g.at(k*bay,pos),y+.049,-z+(d?PI:0),1.71)
      if(k===2||k===4||k===6){
        g.box(k*bay,y+1.87,pos*.56,.75,.526,.079,'iron')
        g.box(k*bay,y+1.87,pos*.626,.68,.465,.042,0xd1c3ac)
        for(let j=0;j<5;j++)g.box(k*bay,y+2.02-.064*j,pos*.662,j===0?.36:.53,.009,.013,shadow)
      }
    }
    g.box(length/2,y+6.955,0,length+thickness+.09,.155,1.02,'dark')
    if(!d){
      g.box(length/2,y+6.805,.45,length+thickness,.21,.23,trim)
      for(let i=0;i<=7;i++)g.box(i*bay,y+6.78,.544,1.53,.324,.39,trim)
    }
  }
  for(const u of [0,length]){
    const g=front(f.at(u),f.at(u,-D)),open=u===0?[[2.31,1.52,2.35],[6.16,3.07,3.39]]:[[4.41,4.22,3.75]]
    let prev=.85
    for(const [c,b,s] of open){
      const l=c-b/2
      if(l>prev) pier(g,(l+prev)/2,l-prev,s)
      arches(g.slice(c,c+1),b,s,.82,archHeight)
      prev=c+b/2
    }
    pier(g,(D-.92+prev)/2,D-.92-prev,3.65)
    g.box(D*.5,y+6.956,0,D,.155,1.02,'dark')
  }
  for(const u of [9.4,22.85,31.98]){
    const [X,Z]=f.at(u,-4.21)
    turned(w,X,y,Z,[[1.15,.014],[1.15,.149],[.964,.149],[.964,.048]],trim,22)
    flat(w,circle(X,Z,.983,17),y+.069,0x5b4734)
    tree(X,Z,2.38,.985,false)
    for(let k=0;k<14;k++){
      const theta=tau*k/14
      stem(X+.69*cos(theta),y+.191,Z+.69*sin(theta),.46,.38,3,k*.84,-.27,0)
    }
    f.box(u,y+.378,-2.489,.594,.673,.9,ashlar)
    f.box(u,y+.685,-2.489,.619,.054,1.07,trim,0,-.436)
    f.box(u,y+.711,-2.489,.513,.033,.874,0xbdae95,0,-.436)
    w.block(...f.at(u,-2.489),.63,1,f.yaw)
  }
}
// Only the mirror image moves with the camera. The fence, pump and rim
// are geometry and continue to occlude this surface from either side.
function gardenWater(w,x,y,z){
  const m=new T.ShaderMaterial({name:'Lower Barrakka • ripples',
    uniforms:{clock:{value:0},garden:{value:w.mats['lb-jet'].map}},
    vertexShader:`varying vec3 pos;
      void main(){pos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
    fragmentShader:`varying vec3 pos;
      uniform sampler2D garden;
      uniform float clock;
      void main(){
        vec2 p=pos.xz-vec2(712.04,332.47);
        float r=length(p),a=clock*4.3;
        vec2 ripple=p/max(.02,r)*(.025*cos(r*28.-a*2.4)+.012*sin(r*51.-a*4.7))/(.68+r*.22);
        ripple+=.014*vec2(sin(p.x*21.+p.y*27.-a),cos(p.y*31.-p.x*17.+a));
        vec3 N=normalize(vec3(ripple.x,1.,ripple.y));
        vec3 V=normalize(cameraPosition-pos);
        vec3 R=reflect(-V,N);
        float incidence=clamp(dot(V,N),.0,1.);
        float edge=smoothstep(3.08,3.45,r);
        vec2 uv=vec2(.397+dot(R.xz,vec2(-.17,.47))+.011*p.y,.324+R.y*1.21);
        vec3 sky=texture2D(garden,clamp(uv,vec2(.012,.321),vec2(.988,.998))).rgb;
        vec3 base=vec3(.046,.104,.087)+.023*cos(p.x*7.+sin(p.y*13.)-a);
        vec3 c=mix(base,sky,.14+.63*pow(1.-incidence,3.3))*(1.-.64*edge);
        c+=vec3(.79,.88,.83)*pow(max(0.,dot(normalize(vec3(.38,.67,-.51)),R)),280.);
        c+=vec3(.22,.29,.26)*(1.-smoothstep(.09,1.02,r))*(.61+.37*sin(r*66.-a*4.));
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})
  const pool=new T.Mesh(new T.CircleGeometry(3.453,64).rotateX(-PI/2),m)
  pool.position.set(x,y+.289,z);pool.name=m.name;w.scene.add(pool)
  return m.uniforms.clock
}
function pond(w,y,stem){
  const x=712.04,z=332.47,R=4.48
  turned(w,x,y,z,[[R+.46,0],[R+.46,.148],[R+.27,.148],[R+.27,.047]],trim)
  flat(w,circle(x,z,R+.275),y+.073,0x6f573f)
  const fence=circle(x,z,R,14)
  barrier(w,fence,.124)
  for(let k=0;k<fence.length;k++)grill(w,w.mats.lbPikes,fence[k],fence[(k+1)%fence.length],y+.084,1.06)
  for(let i=0;i<60;i++){
    const angle=tau*i/60
    if(i%15<4)continue
    for(let j=0;j<3;j++)stem(x+(R+.082)*cos(angle),y+.376,z+(R+.082)*sin(angle),.98,.63,1,i+j*1.97,j*.61,.2*cos(i))
  }
  turned(w,x,y,z,[[3.67,.063],[3.67,.336],[3.72,.357],[3.72,.409],[3.42,.41],[3.42,.061]],trim,48)
  const waterTime=gardenWater(w,x,y,z)
  w.cyl(x,y+.436,z,.124,.163,.44,0x826c4e,10)
  // Square particles and a solid plume hide the temple at the end of
  // the path. A fine central stream breaks into spray at different
  // heights. Launch angle and speed determine each drop's return time.
  const spray=new T.MeshStandardMaterial({color:0xc3dfdf,roughness:.18,transparent:true,opacity:.39,
    side:T.DoubleSide,depthWrite:false})
  turned(w,x,y,z,[[.049,.55],[.052,1.064],[.057,1.376],[.049,1.547],[.034,1.83],[.009,2.14]],spray,12)
  const n=1830,pts=new T.BufferGeometry(),p=new T.Float32BufferAttribute(new Float32Array(n*3),3)
  const speed=[],radius=new T.Float32BufferAttribute(new Float32Array(n),1)
  for(let i=0;i<n;i++){
    const a=i*2.39996,jet=i%7!==0,vy=jet?6.11+.591*sin(i*3.531):4.87+.74*cos(i*1.211)
    const h=jet?.61+.049*sin(i):1.362+.383*sin(i*3.733)
    const side=jet?.024+.208*(.5+.5*cos(i*2.33))**2:.29+.387*(1+cos(i*1.173))
    speed.push([cos(a),sin(a),vy,h,side,(vy+sqrt(vy*vy+19.62*(h-.295)))/9.81])
    radius.setX(i,(jet?16.1:9.68)+6.24*sin(i*27.311))
  }
  pts.setAttribute('position',p);pts.setAttribute('extent',radius)
  pts.boundingSphere=new T.Sphere(new T.Vector3(0,1.6,0),2.24)
  const drops=new T.ShaderMaterial({transparent:true,depthWrite:false,
    vertexShader:`attribute float extent; varying float alpha;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(extent/max(.3,-mv.z),1.1,7.);
        alpha=.57*min(1.,18./max(.3,-mv.z));
      }`,
    fragmentShader:`varying float alpha;
      void main(){
        vec2 p=(gl_PointCoord-.5)*vec2(2.28,1.95);
        gl_FragColor=vec4(.83,.91,.937,(1.-smoothstep(.015,1.,dot(p,p)))*alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})
  const cloud=new T.Points(pts,drops)
  cloud.position.set(x,y,z);cloud.name='Lower Barrakka • fountain';w.scene.add(cloud)
  w.tick(t=>{
    if(w.camera&&hypot(w.camera.position.x-x,w.camera.position.z-z)>120)return
    waterTime.value=t
    for(let i=0;i<n;i++){
      const [dx,dz,vy,h,side,T]=speed[i]
      const life=(t+T*(i*.75488%1))%T
      const r=.023+side*life
      p.setXYZ(i,dx*r+.074*life*life,h+vy*life-4.905*life*life,dz*r+.031*life)
    }
    p.needsUpdate=true
  })
}
function monument(w,front,y){
  // Small bronze silhouette on its own circular walk in the southern grove.
  const x=742.59,z=358.44,f=frame(front,x,z,-.906),m=0x414e49
  const v=(u,h,d=0)=>{const [x,z]=f.at(u,d);return [x,y+h,z]}
  const limb=(a,b,r,s)=>tube(w,v(...a),v(...b),r,m,s,8)
  f.box(0,y+.548,0,1.54,1.079,1.09,trim)
  f.box(0,y+1.125,0,1.481,.099,1.067,m)
  w.block(x,z,1.58,1.14,f.yaw)
  f.box(-.185,y+.646,.566,.593,.696,.04,0xe6dccb)
  const name=pattern(256,256,c=>{
    c.textAlign='center';c.fillStyle='#3f3935';c.font='bold 35px serif';c.fillText('ENEA',128,53)
    c.font='22px serif';c.fillText('UGO ATTARDI',128,108)
    for(let i=0;i<9;i++)c.fillRect(i%4===0?62:36,130+i*10,i%4===0?132:184,2)
  })
  f.solid(-.185,y+.645,.589,new T.PlaneGeometry(.562,.665),name)
  f.column(-.5,y+1.475,0,.174,.356,.62,bronze,5)
  f.column(-.189,y+1.31,0,.14,.245,.354,bronze,5)
  limb([.495,1.186],[.267,1.91],.05,.102);limb([.267,1.91],[.052,2.427],.099,.157)
  limb([.19,1.61],[-.492,1.896],.055,.106);limb([-.492,1.896],[.052,2.438],.109,.168)
  f.column(.035,y+2.444,0,.151,.222,.277,m,9)
  f.column(.032,y+2.759,0,.275,.149,.501,m,9)
  for(const s of [-1,1]){
    const q=[s*.245,2.967],el=[s*.615,2.987,.039],hand=[s*1.066,3.03,.095]
    f.ball(q[0],y+q[1],0,.121,.113,.121,m)
    limb(q,el,.107,.069);limb(el,hand,.075,.04)
    f.ball(hand[0],y+hand[1],hand[2],.071,.056,.058,m,6)
  }
  f.column(0,y+3.04,0,.079,.109,.205,m)
  f.ball(-.031,y+3.215,0,.141,.187,.133,m)
  f.ball(-.062,y+3.314,0,.147,.115,.148,0x35433d)
  f.ball(-.155,y+3.209,.036,.051,.044,.034,m,5)
}

function siege(w,front){
  const y=-22.6,Y=y+stairRise,[x,z]=bellCentre,f=frame(front,x,z,bellAngle),R=bellDeck,V=stairWidth*.5
  const radius=atan2(V,stairTop),first=.31416
  const run=(stairEnd-stairTop)/risers,rise=stairRise/risers
  // Foundations project past the lower harbour-side bastion. Tread tops
  // fall either side of the walking ramp by half a riser. Trim both
  // drum and top slab to the stair chords to avoid an overhanging lip.
  const bevel=(a,b)=>{
    const u=a*f.tx+b*f.tz,t=u-Math.min(stairTop,Math.max(-stairTop,u))
    return [a-t*f.tx,b-t*f.tz]
  }
  turned(w,x,y,z,[[R-.19,-25.51],[R-.19,-.049],[R+.03,-.017],[R+.03,stairRise-.11],[R+.091,stairRise-.11],[R+.091,stairRise]],ashlar,64,bevel)
  flat(w,circle(0,0,R+.09,64).map(([a,b])=>{const [A,B]=bevel(a,b);return [x+A,z+B]}),Y,trim)
  for(const s of [-1,1]){
    f.box(s*(stairTop+stairEnd)*.5,y-12.79,0,stairEnd-stairTop+.04,25.58,stairWidth,'dark')
    for(let j=0;j<risers;j++){
      const h=rise*(j+.5),u=s*(stairEnd-(j+.5)*run)
      f.box(u,y+(h-.051)*.5,0,run+.006,h-.051,stairWidth,ashlar)
      f.box(u+s*.003,y+h-.026,0,run+.007,.052,stairWidth+.048,trim)
    }
    for(const side of [-1,1]){
      const d=V*side,a=f.at(s*stairEnd,d),b=f.at(s*stairTop,d)
      grill(w,w.mats.lbRail,a,b,y,1.045,stairRise)
      w.fence(...a,...b,.108)
      for(let j=0;j<=5;j++){
        const u=(stairEnd-j*(stairEnd-stairTop)/5)*s
        f.box(u,y+.538+stairRise*j/5,d,.057,1.128,.057,'iron')
      }
    }
    for(let j=0;j<12;j++){
      const a=radius+j*(PI-2*radius)/12,b=radius+(j+1)*(PI-2*radius)/12
      const from=f.at(R*cos(a),s*R*sin(a)),to=f.at(R*cos(b),s*R*sin(b))
      grill(w,w.mats.lbRail,from,to,Y,1.051);w.fence(...from,...to,.104)
      w.cyl(from[0],Y+.531,from[1],.031,.034,1.124,'iron',6)
    }
  }
  for(let j=0;j<10;j++){
    const a=first+j*tau/10,t=bellAngle+a
    const [X,Z]=f.at(3.789*cos(a),3.68*sin(a)),g=frame(front,X,Z,t)
    g.box(0,Y+.53,0,1.079,1.06,1.07,ashlar)
    g.box(0,Y+4.165,0,.895,6.22,.94,trim)
    g.box(0,Y+7.356,0,1.13,.207,1.17,trim)
    w.block(X,Z,1.086,1.074,g.yaw)
    if(j===2||j===7)g.box(-.993,Y+6.63,0,1.97,.64,.71,ashlar)
    if(j===1||j===3||j===6||j===8){
      g.box(1.683,Y-1.18,0,.069,.492,.518,0x3d3832)
      for(const dz of [-.168,0,.168])g.box(1.722,Y-1.18,dz,.057,.501,.033,0x867965)
    }
  }
  // The moulded cap is continuous, with concentric bands on the soffit.
  turned(w,x,Y,z,[[0,7.678],[2.81,7.678],[2.81,7.465],[4.301,7.465],[4.301,7.723],
    [4.217,7.759],[4.217,8.782],[4.353,8.87],[4.422,9.009],[4.524,9.076],[4.524,9.177],
    [4.61,9.188],[4.61,9.301],[4.39,9.335],[3.54,9.576],[1.49,9.831],[0,9.91]],trim,52)
  for(const r of [1.48,2.19])turned(w,x,Y,z,[[r-.06,7.68],[r-.06,7.581],[r+.06,7.581],[r+.06,7.68]],ashlar)
  turned(w,x,Y,z,[[4.211,7.795],[4.271,7.822],[4.271,7.877],[4.211,7.884]],'dark',48)
  // Double-skinned bell with a rolled lip, yoke, stationary drive wheels
  // and a visible clapper instead of a closed cylinder above the visitor.
  const metal=new T.MeshStandardMaterial({color:0x635f47,roughness:.62,metalness:.42,side:T.DoubleSide})
  metal.name='Siege Bell • patinated bronze'
  turned(w,x,Y,z,[[.12,5.99],[.55,5.97],[.778,5.79],[.856,5.49],[.91,4.888],[1.051,4.49],
    [1.216,4.13],[1.363,3.99],[1.388,3.902],[1.367,3.832],[1.193,3.835],[1.103,3.944],
    [.866,4.361],[.733,4.861],[.657,5.468],[.515,5.67],[.093,5.748]],metal,40)
  for(const [r,h] of [[.917,5.451],[.964,4.935],[1.263,4.132],[1.381,3.972]])
    turned(w,x,Y,z,[[r-.063,h-.039],[r+.01,h-.013],[r+.01,h+.017],[r-.057,h+.051]],0x70654c,32)
  f.box(0,Y+6.219,0,.711,.618,3.367,'iron')
  f.box(0,Y+6.334,0,.36,.213,5.511,'iron')
  f.column(0,Y+4.388,0,.082,.071,2.892,'iron')
  f.ball(0,Y+3.219,0,.212,.282,.212,'iron',9)
  f.column(0,Y+2.907,0,.123,.132,.263,'iron',9)
  for(const u of [-.45,0,.45])f.box(u,Y+6.017,0,.092,.711,1.032,'iron')
  for(const s of [-1,1]){
    f.solid(0,Y+6.213,s*1.578,new T.TorusGeometry(1.432,.052,5,36),'iron')
    for(let i=0;i<4;i++)f.box(0,Y+6.213,s*1.578,2.817,.057,.064,'iron',i*PI/4)
  }
  // Draped catafalque on the south salient, modelled as a pleated canopy.
  const a=frame(front,771.39,385.50,.698),tomb=0x494b43
  a.box(0,y+.705,0,5.71,1.41,2.21,ashlar)
  a.box(0,y+1.491,0,6.539,.174,2.526,trim)
  for(let j=0;j<3;j++)a.box(0,y+1.626+j*.076,0,6.179-j*.183,.099,2.309-j*.189,j===0?trim:tomb)
  w.block(771.39,385.5,6.517,2.593,a.yaw)
  const pts=[],idx=[],n=32
  for(let i=0;i<=n;i++)for(let j=0;j<=12;j++){
    const t=i/n,b=j*PI/12,s=.43*sin(t*23)+.21*cos(t*35),k=i*13+j
    const height=.65+.35*Math.exp(-((t-.163)**2)/.021)-.13*sin(t*PI)+.37*t**9
    const extent=.678+.195*sin(t*PI)+s*.074
    pts.push((t-.5)*5.205,y+1.826+height*sin(b)**.431+.094*cos(5*b+i*.67)*sin(b),extent*cos(b)+.083*sin(b*7+t*31))
    if(i&&j)idx.push(k-14,k-1,k,k-14,k,k-13)
  }
  a.solid(0,0,0,panels(pts,idx),tomb)
  a.ball(-2.199,y+2.679,0,.334,.307,.295,0x43463e,9)
  a.box(-2.202,y+2.382,0,.718,.203,1.721,tomb,.114)
  a.box(0,y+.825,1.127,1.932,.734,.061,0x433f32)
  for(let k=0;k<6;k++)a.box(0,y+.62+.084*k,1.165,k===5?1:1.58,.015,.014,0xaa9768)
}
export function streetTrees(w,y,stem,random){
  // Use a separate random stream so changes in the fronds do not
  // move the branches and flower beds beside the footways.
  let seed=31463
  const next=()=>((seed=seed*16807%2147483647)/2147483647)
  const frond=pattern(512,1024,c=>{
    c.strokeStyle='#927f46';c.lineWidth=5
    c.beginPath();c.moveTo(256,7);c.lineTo(256,1021);c.stroke()
    for(let k=0;k<104;k++)for(const s of [-1,1]){
      const t=k/104,x=256+s*(sin(t*PI)**.56*212+5)*(.66+.32*next()),h=1001-933*t+next()*10
      c.fillStyle=['#364732','#586a38','#456040','#798147','#364e39','#495537'][Math.floor(6*next())]
      c.beginPath();c.moveTo(256,h)
      const curl=h-27-74*next()
      c.quadraticCurveTo(256+(x-256)*.514,h-57,x,curl)
      c.quadraticCurveTo(256+(x-256)*.465,h-71,256,h-9);c.fill()
    }
  })
  function palm(x,z,h,r){
    // Overlapping leaf scars taper from the base up to the crown.
    const rings=Math.round(h*7),v=[],i=[],uv=[]
    for(let j=0;j<=rings*2;j++){
      const g=j/(rings*2),radius=.258+.123*(1-g)**3+(j%2?.013:-.012)+.083*g**6
      for(let k=0;k<=14;k++){
        const a=k*tau/14,q=j*15+k,amount=radius+.013*sin(5*a+g*62)
        v.push(amount*cos(a)+.12*g*g,g*h+.019*sin(4*a+14*g),amount*sin(a))
        // Follow the lean of the trunk in the August view. Fold at the
        // ends of the exposed bark to avoid the railings and the sky.
        const wave=g*h*.526+.052*sin(2*a+g*19)+.028*cos(3*a-g*13)
        const strip=1-Math.abs(2*(wave-Math.floor(wave))-1)
        const arc=k*4/14+.063*sin(13*g+a)
        const across=1-Math.abs(2*(arc-Math.floor(arc))-1)
        uv.push((918.4+8.1*strip+19*across)/1260,1-(618-46*strip)/839)
        if(k&&j)i.push(q-16,q-1,q,q-16,q,q-15)
      }
    }
    w.mesh(panels(v,i,uv),'lb-palm',x,y,z)
    w.block(x,z,.679,.679)
    for(let j=0;j<26;j++){
      const a=j*2.4,ring=.274+.077*sin(j*3.43)
      w.ball(x+.12+cos(a)*ring,y+h-.5+.025*j,z+sin(a)*ring,.123,.281,.148,j%2?0x5d482f:0x7d623b,6)
    }
    for(let i=0;i<37;i++){
      const a=i*2.39996,frac=i/37,v=[],uv=[],idx=[],l=r*(1-frac**3*.612)*(.82+next()*.32)
      const slope=.72+.604*frac+.24*next(),fall=1.75-.976*frac+.268*next(),twist=next()*.8-.4
      for(let k=0;k<=13;k++){
        const t=k/13,b=.438+.093*sin(t*PI),height=t*r*slope-t*t*r*fall
        for(const s of [-1,0,1]){
          v.push(s*b+.123*sin(t*3.01+i),height-.198*Math.abs(s)+s*t*twist,t*l)
          uv.push(.5+.5*s,t)
          const j=k*3+s+1
          if(k&&s>-1)idx.push(j-4,j-1,j,j-4,j,j-3)
        }
      }
      w.mesh(panels(v,idx,uv),frond,x+.12,y+h,z,a,(next()-.5)*.351)
    }
  }
  function tree(x,z,h,r,broad=true){
    const bark=0x6c5741,arms=broad?5:3,angle=random()*tau,dx=.049*h*cos(angle),dz=.049*h*sin(angle)
    const base=[x,y+.03,z],fork=[x+dx,y+h*.571,z+dz],trunk=h*.036
    tube(w,base,fork,trunk*1.28,bark,trunk*.811,7)
    w.block(x,z,trunk*2.15,trunk*2.15)
    for(let j=0;j<arms;j++){
      const a=angle+tau*j/arms,X=x+dx+.582*r*cos(a),Z=z+dz+.582*r*sin(a),H=y+h+(random()-.5)*r*.43
      tube(w,fork,[X,H-r*.21,Z],trunk*.716,bark,trunk*.176,5)
      for(let n=0;n<(broad?15:6);n++){
        const q=n*2.4+j,span=r*(.756+random()*.636),o=r*.538*sqrt(random())
        stem(X+o*cos(q),H+sin(q*.55)*o,Z+o*sin(q),span*1.054,span*.99,n%2,q,-1.45*random(),.51*sin(q))
      }
    }
    if(broad)for(let j=0;j<13;j++)stem(x+dx,y+h+r*.282,z+dz,r*1.51,r*1.45,j%2,j*2.4,j*.102,.36*cos(j))
  }
  return {tree,palm}
}
function plantings(w,front,y,stem,random){
  const {tree,palm}=streetTrees(w,y,stem,random)
  function bed(pts,hedge=false){
    flat(w,pts,y+.128,0x786746)
    const center=[pts.reduce((n,v)=>n+v[0],0)/pts.length,pts.reduce((n,v)=>n+v[1],0)/pts.length]
    for(let j=0;j<pts.length;j++){
      const a=pts[j],b=pts[(j+1)%pts.length],n=Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/.52)
      w.wall(...a,...b,y+.02,.152,.178,trim)
      w.fence(...a,...b,.148)
      for(let k=0;k<n;k++){
        const u=(k+.5)/n,x=a[0]*(1-u)+b[0]*u,z=a[1]*(1-u)+b[1]*u
        const dx=center[0]-x,dz=center[1]-z,off=.481/hypot(dx,dz)
        const h=(hedge?.89:.39)+.23*random()
        for(let m=0;m<3;m++){
          stem(x+dx*off,y+.15+h*.43,z+dz*off,1.13,h,m===1&&j%3===0?2+j%2:1,k*.88+m*2.2,m*.53,.18*cos(k))
        }
      }
    }
  }
  for(const pts of [
    [[700.64,319.52],[702.12,321.06],[699.26,332.56],[697.67,344.89],[689.74,342.63],[696.9,322.68]],
    [[705.49,315.21],[734.42,318.14],[777.39,322.48],[778.97,328.83],[768.43,334.38],[753.48,334.15],[740.71,329.66],[717.63,322.22],[706.19,319.22]],
    [[705.68,338.13],[707.82,339.95],[700.84,345.16],[701.87,335.55],[703.81,335.14]],
    [[718.94,328.35],[717.19,326.11],[718.36,325.98],[724.79,328.12],[723.06,335.98],[719.99,334.47],[720.13,331.62]],
    [[714.73,340.57],[718.14,337.56],[721.42,339.94],[721.43,344.33],[731.82,348.52],[728.37,357.97],[703.08,348.48]],
    [[735.13,349.29],[737.87,349.53],[740.76,354.27],[739.48,357.09],[738.68,360.89],[731.9,359.39]],
    [[743.07,334.38],[751.09,337.13],[749.83,339.01],[743.44,339.9],[740.68,341.96]],
    [[750.65,355.98],[754.36,352.26],[756.26,353.58],[749.09,367.69],[742.37,364.6],[744.98,360.91]],
    [[756.32,339.2],[762.15,338.45],[758.11,348.66],[756.51,347.44],[755.54,343.86]]
  ])bed(pts,pts[0][0]<710)
  // Eastern roundel is a mature tree with a bed, not a second pond.
  const q=circle(747.86,347.19,4.34,23);bed(q)
  for(const v of [[715.1,320.11,7.96,3.46],[722.27,330.33,8.3,3.93],[721.99,346.97,8.71,4.36],
    [701.96,323.75,6.97,3.25],[743.58,325.72,8.1,4.34],[764.29,327.39,6.85,3.54],[736.07,353.38,6.21,3.24]])palm(...v)
  for(const v of [[703.45,316.85,4.93,3.09],[697.57,330.24,4.9,3.13],[693.01,341.82,4.28,2.65],[726.47,319.13,5.12,3.35],
    [734.83,324.17,5.33,3.26],[751.67,326.44,5.42,3.45],[771.18,326.85,5.1,3.66],[757.87,342.55,4.31,2.98],
    [749.49,357.36,4.18,2.83],[747.14,348.08,6.18,4.04],[718.41,344.69,4.67,3.28],[713.54,345.11,4.86,3.19],
    [739.75,351.28,4.437,2.4],[745.75,336.46,4.15,2.21],[702.93,339.84,4.7,2.84]])tree(...v)
  return tree
}
function perimeter(w,front,y,tree){
  const rim=ring,wall=(a,b,high=1.012,t=.64)=>{
    w.wall(...a,...b,y-.151,high+.151,t,ashlar);w.wall(...a,...b,y+high-.044,.127,t+.048,trim)
    w.fence(...a,...b,t)
  }
  wall(rim[1],rim[2],1.91,.408)
  wall(rim[2],rim[3]);wall(rim[3],rim[4],.279,.288)
  wall(rim[4],rim[5]);wall(rim[5],rim[6]);wall(rim[6],[698.22,316.45],.593)
  const slope=front(rim[5],rim[6])
  for(const u of [11.74,19.51,25.68,32.16,38.99,46.5,53.3]){
    const [x,z]=slope.at(u,.845)
    tree(x,z,4.29+.418*sin(u),1.995+.275*cos(u))
    bench(w,...slope.at(u-2.241,.867),y+.035,-slope.yaw)
  }
  // A pair of open leaves. The transverse axis is aligned to the first
  // three measured points of the path from Triq il-Lvant.
  const f=frame(front,699.61,314.71,atan2(-4.89,6.03)),width=1.623
  for(const s of [-1,1]){
    const a=f.at(s*width),b=s<0?[698.22,316.45]:rim[1],end=f.at(s*width,1.55)
    f.column(s*width,y+1.034,0,.076,.102,2.096,pine,10)
    f.column(s*width,y+.191,0,.129,.149,.223,pine,10)
    f.ball(s*width,y+2.109,0,.097,.092,.097,pine,6)
    grill(w,w.mats.lbPikes,a,b,y+.194,1.879)
    grill(w,w.mats.lbPikes,a,end,y+.111,1.86)
    w.wall(...a,...b,y-.13,.332,.288,trim)
    w.fence(...a,...b,.223);w.fence(...a,...end,.102)
  }
  // Low timber kiosk on the far side of the gate, node 4171056391.
  const kiosk=frame(front,694.97,318.08,-1.203),floor=w.ground(694.97,318.08)
  kiosk.box(0,floor+1.21,0,3.174,2.51,1.939,0x45604f)
  kiosk.box(0,floor+1.581,.981,2.729,1.214,.044,0x252926)
  kiosk.box(0,floor+1.024,1.116,2.877,.085,.435,'wood')
  kiosk.box(0,floor+2.412,.196,3.398,.129,2.681,0xe1d4b8)
  for(let j=0;j<9;j++)kiosk.box((j-4)*.357,floor+2.2,1.286,.353,.044,.698,j%2?pine:0xf5ead6,0,.3)
  for(let j=0;j<14;j++)kiosk.column((j-7)*.146,floor+1.176,1.009,.033,.05,.231,[0xbb8044,0xb18e6d,0x6b9a81][j%3],6)
  w.block(694.97,318.08,3.251,2.198,kiosk.yaw)
  // Signs face the incoming visitor. Their images remain intact on disk.
  const entry=front(f.at(0,-.12),f.at(-1,-.12))
  for(const [u,bottom,W,H,sample] of [[1.864,1.815,.431,.61,[722,166,782,166,783,254,723,255]],
    [2.493,1.34,.554,.865,[801,200,885,199,890,327,807,327]],[2.493,2.554,.443,.28,[812,94,876,94,877,135,813,135]]]){
    entry.column(u,y+(bottom+H)*.5,0,.019,.023,bottom+H,pine,6)
    entry.box(u,y+bottom+H*.5,.043,W+.017,H+.019,.035,pine)
    surface(entry,['lb-gate',960,640,sample],u,y+bottom,.066,W,H)
  }
  for(const [x,z] of [[702.49,321.72],[714.78,324.6],[726.19,351.04],[744.8,332.26],[766.34,334.16]]){
    w.cyl(x,y+.53,z,.063,.079,1.02,pine,7);w.cyl(x,y+1.053,z,.076,.076,.157,0xf4ecd5,7)
    w.cyl(x,y+1.16,z,.046,.096,.078,pine,7);w.block(x,z,.151,.151)
  }
  for(const [x,z] of [[742.63,341.25],[746.7,339.98],[754.08,341.27],[755.79,346.68],[751.63,354.57],
      [747.9,355.55],[739.9,349.51],[741.6,352.06]])bench(w,x,z,y+.033,atan2(z-347.19,x-747.86)+PI/2)
  for(const [x,z,a] of [[710.26,324.57,.31],[706.1,337.43,.798],[719.15,327.91,.35]])bench(w,x,z,y+.034,a)
  for(const [x,z] of [[703.97,330.71],[749.58,336.09],[759.07,364.09],[743.27,363.47],[734.27,348.78]]){
    w.cyl(x,y+.449,z,.24,.22,.867,pine,10)
    w.cyl(x,y+.907,z,.243,.257,.09,0x9f9885,10)
    w.cyl(x,y+.954,z,.184,.184,.018,0x282b26,10)
    w.block(x,z,.462,.462)
  }
  for(const [a,b] of [[[783.31,329.03],[779.02,338.44]],[[761.51,376.31],[758.28,378.51]]]){
    grill(w,w.mats.lbRail,a,b,y+.192,.972)
  }
}
function landing(w,front){
  const g=frame(front,...bellCentre,bellAngle),V=stairWidth*.5,Y=-22.6
  // Keep the garden and bell terraces distinct. The open southwest
  // approach and north gate leave a through route beside the stair flights.
  const walls=[
    [[817.75,333.25],g.at(-stairEnd-2,V),g.at(-stairEnd,V)],
    [g.at(stairEnd,V),g.at(stairEnd+2,V),[779.4,390.9],[775.74,395.21],[766.46,387.73],[770.33,385.948]],
    [[777.32,382.68],[782.25,373.12],[787.32,360.52],[791.94,350.42]]
  ]
  for(const line of walls)for(let i=1;i<line.length;i++){
    const a=line[i-1],b=line[i],u=front(a,b)
    const ya=w.ground(...a),yb=w.ground(...b),n=Math.ceil(u.L/4)
    for(let j=0;j<n;j++){
      const H=ya+(yb-ya)*(j+.5)/n,angle=Math.atan2(yb-ya,u.L),t=(j+.5)*u.L/n
      u.box(t,H+.37,0,u.L/n+.02,1.19,.644,ashlar,angle)
      u.box(t,H+1.00,0,u.L/n+.04,.102,.699,trim,angle)
      if(line!==walls[2])u.box(t,(H-48)/2-.06,0,u.L/n+.067,H+48,.621,'dark')
    }
    w.fence(...a,...b,.632)
  }
  flat(w,[g.at(-stairEnd-2,V),g.at(stairEnd+2,V),[779.4,390.9],[775.74,395.21],[766.46,387.73],
    [777.32,382.68],[782.25,373.12],[787.32,360.52],[791.94,350.42]],Y+.012,'paving')
}
function walks(w,y){
  const aggregate=w.mats.street.clone()
  aggregate.color.multiplyScalar(.85);aggregate.name='paving';aggregate.userData.uvScale=2.57
  flat(w,ring,y+.027,aggregate)
  // The negative space between kerbed planting islands forms the paths.
  // Paving stones mark the two roundels, axial crossings and main gallery.
  for(const [x,z,r] of [[712.04,332.47,7.73],[747.86,347.19,7.561],[742.59,358.44,2.741]])flat(w,circle(x,z,r),y+.042,'paving')
  for(const [a,b,width] of [[[712.04,332.47],[747.86,347.19],3.49],[[747.86,347.19],[742.59,358.44],2.387],
    [[730.07,359.91],[733.52,347.06],2.018],[[701.23,317.13],[708.58,326.98],2.988]]){
    const r=width/(2*hypot(b[0]-a[0],b[1]-a[1])),dx=(b[1]-a[1])*r,dz=(a[0]-b[0])*r
    flat(w,[[a[0]+dx,a[1]+dz],[b[0]+dx,b[1]+dz],[b[0]-dx,b[1]-dz],[a[0]-dx,a[1]-dz]],y+.034,'paving')
  }
  flat(w,[[770.49,335.98],[778.38,339.77],[761.61,376.17],[752.61,373.37]],y+.046,'paving')
}
export function buildLowerBarrakka(w,front){
  let seed=768245
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const stem=sprigs(w,random),y=w.ground(712.04,332.47)
  w.mats.lbPikes=ironwork(false);w.mats.lbRail=ironwork(true)
  walks(w,y)
  const tree=plantings(w,front,y,stem,random)
  perimeter(w,front,y,tree)
  temple(w,front,y,stem)
  colonnade(w,front,y,tree,stem)
  pond(w,y,stem)
  monument(w,front,y)
  siege(w,front)
  landing(w,front)
}
