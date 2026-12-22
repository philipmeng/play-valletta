import * as T from 'three'

// The four colour schemes in Exlibris1987's Barklori, 9 October 2024.
// A dgħajsa tal-pass is double-ended, with a narrow waterline, high
// timber stems and a canvas shade over the aft passenger benches.
const sea=-48,half=3.15,B=.775,pi=Math.PI,S=[-1,1]
const cream=0xf3e9d3,red=0x983729,oak=0x89512a,mahogany=0x4b241a
const brass=0xc0a15c,rust=0x662c24,ink=0x192127,steel=0x878c85
const boats=[
  [319.609,346.101,-.811,0x0d588a,0xdab363,0],
  [314.04,352.01,-.896,0x36959e,0x672d24,1],
  [324.12,351.12,-.763,0x9f302b,0x91342c,2],
  [318.56,358.61,-.938,0x1475a3,0x733524,3]
]
// By the quay the two shore lines are not parallel. Interpolate the
// exact wall vertex rather than putting a new bollard in the footway.
const quay=[[299.62,365.62],[317.65,342.61],[400.37,303.8]]
function dockPoint(u){
  const [a,b]=u<0?[quay[0],quay[1]]:[quay[1],quay[2]]
  const l=Math.hypot(b[0]-a[0],b[1]-a[1])
  return [quay[1][0]+u*(b[0]-a[0])/l,quay[1][1]+u*(b[1]-a[1])/l]
}
function cloth(u,v,a,b,c,d){
  return [(a[0]+(b[0]-a[0])*u)*(1-v)+(d[0]+(c[0]-d[0])*u)*v,
    (a[1]+(b[1]-a[1])*u)*(1-v)+(d[1]+(c[1]-d[1])*u)*v]
}
// A grid follows both the curved sheer of each plank and the rolled
// edge of the canvas. The UV coordinates use the 2,903 × 2,880 original.
function loft(n,m,vertex,uv){
  const p=[],i=[],q=[]
  for(let k=0;k<=m;k++)for(let j=0;j<=n;j++){
    const s=j/n,t=k/m,a=p.length/3
    p.push(...vertex(s,t))
    if(uv){
      const [x,y]=uv(s,t)
      q.push(x/2903,1-y/2880)
    }
    if(k&&j)i.push(a-n-2,a-n-1,a,a-n-2,a,a-1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(q,2))
  g.setIndex(i)
  return g
}
function taxi(w,row){
  const [x,z,angle,paint,rim,index]=row,c=Math.cos(angle),s=Math.sin(angle)
  const at=(u,y,d)=>new T.Vector3(x+c*u-s*d,sea+y,z+s*u+c*d)
  const box=(u,y,d,b,h,t,m,a=0,rx=0)=>{
    const p=at(u,y,d)
    w.box(p.x,p.y,p.z,b,h,t,m,-angle,a,rx)
  }
  const shape=(g,m)=>w.mesh(g,m,x,sea,z,-angle)
  const tube=(pts,r,m,n=8,steps=6)=>{
    const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
    shape(new T.TubeGeometry(path,n,r,steps,false),m)
  }
  const post=(p,q,r,m)=>{
    const a=new T.Vector3(...p),v=new T.Vector3(...q).sub(a),l=v.length()
    const g=new T.CylinderGeometry(r,r,l,7)
    a.addScaledVector(v,.5)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
    shape(g.translate(a.x,a.y,a.z),m)
  }
  const beam=t=>.044+(B-.044)*Math.pow(Math.max(0,1-t*t),.761)
  const sheer=t=>.469+.163*t*t+(t>0?.372:.209)*Math.pow(t,8)
  const skin=(side,t,v)=>{
    const a=beam(t),top=sheer(t)
    return [half*t,-.287+v*(top+.287),side*a*(.197+.803*Math.pow(v,.376))]
  }
  const toT=u=>2*u-1
  const start=w.groups.length
  for(const side of S){
    // Black keel, water stripe, painted garboard and a varnished rail.
    for(const [low,high,col] of [[0,.343,ink],[.343,.371,cream],[.371,.76,paint],[.76,.785,cream],
        [.785,.837,rust],[.837,.953,mahogany],[.953,1,rim]]){
      shape(loft(36,low===.371?3:1,(u,v)=>skin(side,toT(u),low+v*(high-low))),col)
    }
    shape(loft(34,2,(u,v)=>{
      const t=toT(u)
      return [half*t,sheer(t)*v+.024*(1-v),side*Math.max(.009,beam(t)-.048)*(v*.23+.77)]
    }),oak)
    const rail=Array.from({length:21},(_,j)=>{
      const t=j/10-1
      return [t*half,sheer(t)+.005,beam(t)*side]
    })
    tube(rail,.043,mahogany,34,7)
    tube(rail.map(([a,h,b])=>[a,h+.028,b]),.022,0xc49358,32,6)
    for(let j=-7;j<=7;j++){
      const t=j/8.3
      post([half*t,.074,side*(beam(t)-.082)*.763],[half*t,sheer(t)-.003,side*(beam(t)-.074)],.022,0x562c1f)
    }
    // The red hull's heraldic panels and the diagonal green-white cloth
    // are mapped from different, unobstructed places in the same photo.
    if(index===2)for(let k=0;k<7;k++){
      shape(loft(5,2,(u,v)=>{
        const t=-.942+(k+u)*1.884/7
        const p=skin(side,t,.378+.368*v);p[2]+=side*.008
        return p
      },(u,v)=>cloth(1-u,1-v,[1333,2154],[1395,2156],[1395,2175],[1333,2173])),'br-boats')
    }else for(const t of [-.865,.863]){
      const a=t*half,b=beam(t)*side
      const pts=[[-.072,0],[0,.06],[.072,0],[0,-.06]]
      const g=new T.ShapeGeometry(new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y))))
      const angl=Math.atan2(side*(beam(t-.02)-beam(t+.02)),.04*half)
      shape(g.rotateY(angl).translate(a,.264,b*.929+side*.007),brass)
    }
  }
  // The floor is below the thwarts. Perimeter boards taper towards
  // either end, leaving an open well beneath the canopy.
  shape(loft(24,1,(u,v)=>{
    const t=toT(u)
    return [half*t,.073+.201*Math.pow(t,8),toT(v)*beam(t)*.803]
  }),0x53301d)
  for(let j=-4;j<=4;j++)box(0,.097,j*.103,4.924-.126*j*j,.037,.096,j%2?oak:0x895b37)
  for(const a of [-1.81,-.911,.008,1.209,2.238]){
    const h=beam(a/half)-.091
    box(a,.304,0,.312,.075,h*2,0xaa7443)
    box(a,.245,0,.241,.051,h*1.91,mahogany)
    for(const k of S)box(a,.185,k*h*.693,.063,.191,.098,oak)
  }
  for(const side of S){
    // Swept, chisel-shaped stem posts with a gold fitting on each side.
    const tip=side===1?2.024:1.619,X=side*half
    const g=new T.Shape()
    g.moveTo(X-side*.079,.129)
    g.lineTo(X+side*.036,.072);g.lineTo(X+side*.046,tip-.341)
    g.lineTo(X+side*.085,tip);g.lineTo(X-side*.163,tip-(side===1?.184:.034))
    g.lineTo(X-side*.064,tip-.364);g.lineTo(X-side*.109,.232);g.closePath()
    shape(new T.ExtrudeGeometry(g,{depth:.102,bevelSegments:1,bevelThickness:.012,bevelSize:.012}).translate(0,0,-.051),mahogany)
    for(const k of S){
      box(X-side*.026,tip-.302,k*.068,.091,.029,.009,brass,.102*side)
      box(X-side*.047,.542,k*.074,.141,.057,.065,rim)
    }
    for(let j=0;j<4;j++)box(side*(2.53+j*.147),.409+j*.064,0,.151,.038,1.47*beam((2.61+j*.147)/half),oak,.362*side)
    // A turned eye along the high post and a painted roundel in each
    // bow. The gold band remains small even when viewed from the street.
    for(const k of S){
      shape(new T.TorusGeometry(.038,.009,5,12).translate(X-side*.026,tip-.342,k*.07),brass)
    }
  }
  // Passenger shade with curved cross-rails, a shallow fabric sag and
  // the scalloped valance. Avoid projecting any passenger or background.
  const centre=-.648,span=index===2?2.616:2.944
  const height=(u,v)=>1.755+.147*(1-v*v)-.052*Math.sin(pi*u)**2
  for(const i of [0,1]){
    const a=centre+(i-.5)*span,h=beam(a/half)-.063
    for(const k of S)post([a,.444,k*h],[a,1.75,k*.723],.023,steel)
    tube(Array.from({length:9},(_,j)=>[a,height(i,j/4-1)-.023,(j/4-1)*.723]),.021,steel,10)
  }
  const shade=index===1?0x17675e:cream,hem=index===1?ink:index===3?rust:0x5e5044
  const awning=(u,v)=>index===1?
    cloth(u,v,[1678,2106],[1991,2118],[1990,2160],[1674,2143]):
    cloth(u,v,[612,2069],[838,2094],[833,2126],[616,2103])
  shape(loft(18,16,(u,v)=>[centre+span*(u-.5),height(u,toT(v)),.734*toT(v)],awning),'br-boats')
  for(const k of S){
    const bottom=u=>height(u,k)-.123-.082*Math.abs(Math.sin(12*pi*u))
    const vertex=(u,v)=>[centre+span*(u-.5),height(u,k)+v*(bottom(u)-height(u,k)),k*(.734-.029*v)]
    shape(loft(72,2,vertex,awning),'br-boats')
    tube(Array.from({length:73},(_,j)=>vertex(j/72,1)),.011,hem,72,4)
    for(const t of [0,1]){
      const a=centre+span*(t-.5)
      tube([[a,1.583,.711*k],[a,1.761,.731*k],[a,1.864,.361*k],[a,1.902,0]],.019,shade,10)
    }
  }
  if(index===2){
    shape(loft(8,6,(u,v)=>[centre+span*(u-.5)*.223,height(.5+(u-.5)*.223,toT(v))+.014,.736*toT(v)]),red)
  }
  // A coil of spare rope on the forward thwart and two small fenders
  // hung under the gunwale. These move as part of the boat.
  for(let k=0;k<4;k++){
    const g=new T.TorusGeometry(.068+.015*k,.011,5,18).rotateX(pi/2).scale(.81,1,1.67)
    shape(g.translate(1.209,.353+.004*k,-.18),0xb5925e)
  }
  tube([[1.19,.354,-.021],[1.16,.354,.098],[1.033,.341,.172],[.996,.154,.233]],.01,0xb5925e,9,5)
  for(const t of [-.586,.572]){
    const a=half*t,d=-beam(t)
    const h=sheer(t)
    tube([[a-.03,h-.031,d+.075],[a,h+.049,d],[a,h-.009,d-.079],[a,h-.088,d-.097]],.01,cream,8,5)
    const g=new T.SphereGeometry(1,9,7).scale(.069,.151,.072).translate(a,h-.221,d-.093)
    shape(g,index%2?0x24344a:0xdcd5b9)
  }
  // An idle oar shipped on the outside, two rowlocks and an outboard.
  const blade=index===1?0xe8e4d7:0xc39860
  post([1.682,.578,.425],[-1.351,.529,.866],.024,blade)
  const oarAngle=Math.atan2(.441,3.033)
  const bladeForm=new T.Shape()
  bladeForm.moveTo(-.359,-.058);bladeForm.lineTo(-.347,.058)
  bladeForm.lineTo(.12,.059);bladeForm.lineTo(.289,.019);bladeForm.lineTo(.289,-.019)
  bladeForm.lineTo(.12,-.059);bladeForm.closePath()
  shape(new T.ExtrudeGeometry(bladeForm,{depth:.023,bevelEnabled:false})
    .rotateX(-pi/2).rotateY(oarAngle).translate(-1.184,.515,.842),blade)
  for(const side of S){
    box(.973,.552,side*.715,.059,.218,.053,oak)
    box(.971,.626,side*.715,.108,.056,.072,brass)
  }
  box(-2.473,.481,.243,.179,.64,.147,steel,-.18)
  box(-2.398,.696,.256,.398,.312,.299,ink)
  shape(new T.SphereGeometry(1,11,7).scale(.246,.122,.174).translate(-2.397,.825,.256),0x242932)
  box(-2.388,.719,.086,.274,.03,.023,0xc9c9be)
  post([-2.233,.618,.174],[-1.845,.621,.092],.032,ink)
  w.flush()
  const parts=w.groups.slice(start)
  const axis=new T.Vector3(c,0,s)
  const shift=new T.Matrix4().makeTranslation(-x,-sea,-z)
  const transform=new T.Matrix4(),rot=new T.Matrix4()
  w.tick(t=>{
    const phase=1.172*t+index*1.961,dy=.039*Math.sin(phase)+.017*Math.sin(phase*1.564)
    transform.makeTranslation(x,sea+dy,z).multiply(rot.makeRotationAxis(axis,.021*Math.sin(phase*.946))).multiply(shift)
    for(const m of parts){m.matrix.copy(transform);m.matrixWorldNeedsUpdate=true}
  })
  return {at,transform}
}

// Hold the ends of the lines to their own moving cleats. A short lead
// down from a high quay hangs quite differently from a line between boats.
function lead(w,a,b,dip,material){
  const mid=a.point.clone().lerp(b.point,.5)
  mid.y-=dip
  const n=16,k=5
  const g=new T.TubeGeometry(new T.QuadraticBezierCurve3(a.point,mid,b.point),n,.014,k,false)
  const pos=g.attributes.position,rest=pos.array.slice(),p=new T.Vector3(),q=new T.Vector3()
  const rope=new T.Mesh(g,material)
  rope.name='Barriera • mooring line'
  rope.matrixAutoUpdate=false
  w.scene.add(rope)
  w.tick(()=>{
    p.copy(a.point);q.copy(b.point)
    if(a.motion)p.applyMatrix4(a.motion)
    if(b.motion)q.applyMatrix4(b.motion)
    p.sub(a.point);q.sub(b.point)
    for(let i=0;i<=n;i++){
      const t=i/n,h=p.y*(1-t)+q.y*t,d=p.z*(1-t)+q.z*t,l=p.x*(1-t)+q.x*t
      for(let j=0;j<=k;j++){
        const r=i*(k+1)+j
        pos.setXYZ(r,rest[3*r]+l,rest[3*r+1]+h,rest[3*r+2]+d)
      }
    }
    pos.needsUpdate=true
  })
}
function contact(w,row,mat){
  const [x,z,a]=row
  const hull=new T.Mesh(new T.PlaneGeometry(7.216,2.672).rotateX(-pi/2),mat)
  hull.name='Barriera • hull reflection'
  hull.position.set(x,sea+.014,z)
  hull.rotation.y=-a
  w.scene.add(hull)
}
export function barklori(w){
  w.flush()
  const taxis=boats.map(b=>taxi(w,b))
  const hawser=new T.MeshStandardMaterial({color:0x84694b,roughness:.92})
  const bollards=[-12.161,-5.154,5.139].map(u=>{
    const [x,z]=dockPoint(u),y=w.ground(x,z)
    w.cyl(x,y+.072,z,.142,.179,.134,ink,10)
    w.cyl(x,y+.205,z,.087,.119,.264,0x343637,10)
    w.cyl(x,y+.293,z,.124,.117,.068,0x2c3033,10)
    w.cyl(x,y+.249,z,.095,.096,.061,0x978266,12)
    return {point:new T.Vector3(x,y+.26,z)}
  })
  const stem=(i,k)=>({point:taxis[i].at(3.118*k,k>0?.987:.833,0),motion:taxis[i].transform})
  lead(w,bollards[0],stem(1,-1),.373,hawser)
  lead(w,bollards[1],stem(1,1),.372,hawser)
  lead(w,bollards[1],stem(0,-1),.351,hawser)
  lead(w,bollards[2],stem(0,1),.332,hawser)
  for(const k of S){
    lead(w,stem(0,k),stem(2,k),1.093,hawser)
    lead(w,stem(1,k),stem(3,k),1.175,hawser)
  }
  const reflection=new T.ShaderMaterial({
    uniforms:{clock:{value:0}},transparent:true,depthWrite:false,
    vertexShader:`varying vec2 p;
      void main(){ p=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`varying vec2 p;uniform float clock;
      void main(){
        float u=p.x+.035*sin(32.*p.y+3.*p.x+clock*2.03);
        float v=p.y+.048*sin(51.*p.y+7.*p.x-1.33*clock)+.051*sin(97.*p.y+3.*p.x+.89*clock);
        float fade=1.-smoothstep(.23,1.,u*u+v*v*1.4);
        gl_FragColor=vec4(.004,.036,.042,.56*fade);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  for(const b of boats)contact(w,b,reflection)
  w.tick(t=>{reflection.uniforms.clock.value=t})
}
