import * as T from 'three'
import {triton,basinRadius,tritonPool} from './forecourtPlan.js'

const [X,Z]=triton,pi=Math.PI,tau=pi*2
const point=(a,r,h)=>new T.Vector3(X+Math.cos(a)*r,h,Z+Math.sin(a)*r)
const v=(...p)=>new T.Vector3(...p)

// Build the fluted drum in polar coordinates. The four peaks in each
// exposure belong to the same carving. Pick the least foreshortened pair
// from Burchell's March 2025 view for the two sides of each joint.
function petals(w){
  for(let i=0;i<24;i++){
    const g=new T.PlaneGeometry(1,1,18,12),p=g.attributes.position,uv=g.attributes.uv
    for(let k=0;k<p.count;k++){
      const u=uv.getX(k),t=uv.getY(k),b=(i+u)*tau/24
      const lobe=Math.sin(pi*u)**.58*Math.sin(pi*t)**.62
      const lip=Math.exp(-((t-.84)**2)*116)*Math.sin(pi*u)
      const r=6.82+.27*lobe+.115*lip-.132*t
      p.setXYZ(k,Math.cos(b)*r,1.08+2.02*t,Math.sin(b)*r)
      uv.setXY(k,((i%2?304:445)+u*141)/960,1-(587-174*t)/720)
    }
    // angle × vertical points inward
    g.index.array.reverse()
    g.computeVertexNormals()
    w.mesh(g,'tz-travertine',X,0,Z)
    const a=tau*i/24,q=point(a,6.92,2.78)
    w.ball(q.x,q.y,q.z,.067,.079,.069,0x354844)
  }
}

// Vertical and swept sections, in a frame rotated separately for each
// bronze. The ribs, palms and fins are three-dimensional from every side.
function figure(w,index,metal){
  const a=.65+index*tau/3,s=index===1?-1:1
  const at=(u,y,d)=>point(a,d,y).add(v(-Math.sin(a)*u,0,Math.cos(a)*u))
  const ball=(u,y,d,b,h,r,m=metal,n=10)=>{
    const q=at(u,y,d)
    w.mesh(new T.SphereGeometry(1,n,8).scale(b,h,r),m,q.x,q.y,q.z,-a-pi/2)
  }
  const cast=(rows,m=metal,steps=10,portrait=false)=>{
    const points=rows.map(([u,y,d])=>at(u,y,d))
    const path=new T.CatmullRomCurve3(points),n=(points.length-1)*3
    const frames=path.computeFrenetFrames(n,false)
    const g=new T.PlaneGeometry(1,1,steps,n),p=g.attributes.position,uv=g.attributes.uv
    for(let j=0;j<=n;j++){
      const f=j/n,origin=path.getPointAt(f)
      const k=Math.min(rows.length-2,Math.floor(j/3)),blend=j/3-k
      const width=d=>(rows[k][d]??rows[k][3])*(1-blend)+(rows[k+1][d]??rows[k+1][3])*blend
      for(let h=0;h<=steps;h++){
        const b=h*tau/steps,i=j*(steps+1)+h
        const q=origin.clone().addScaledVector(frames.normals[j],Math.cos(b)*width(3))
          .addScaledVector(frames.binormals[j],Math.sin(b)*width(4))
        p.setXYZ(i,q.x-X,q.y,q.z-Z)
        if(portrait){
          const u=(q.z-Z)*Math.cos(a)-(q.x-X)*Math.sin(a)
          uv.setXY(i,(435+36*(q.y-5.12)+u*58)/960,1-(555-65*(q.y-5.12))/720)
        }
      }
    }
    g.computeVertexNormals()
    w.mesh(g,m,X,0,Z)
  }
  // The three Tritons sit or kneel facing out. The long tail sweeps
  // round the rock independently of the raised shoulder and free arm.
  const turn=index===0?1:-1
  cast([[.21,4.43,2.41,.24],[.04,4.28,2.62,.42],[-.43*turn,4.12,3.15,.37],
    [-.92*turn,3.86,3.24,.297],[-.89*turn,3.71,2.31,.238],[-.41,3.79,1.57,.145],
    [.21,4.19,1.28,.085]])
  cast([[0,4.31,2.56,.32],[.44*turn,4.12,2.89,.348],[.85*turn,3.84,2.7,.269],
    [1.01*turn,3.78,1.85,.16],[1.4*turn,4.02,1.54,.084]])
  for(const dir of [-1,1]){
    cast([[.21,4.14,1.28,.09],[.21+dir*.18,4.33,1.24,.13,.045],[.21+dir*.41,4.61,1.31,.015]])
    cast([[1.35*turn,4.01,1.54,.06],[1.49*turn+dir*.17,4.24,1.43,.12,.053],
      [1.61*turn+dir*.32,4.52,1.57,.013]])
  }
  cast([[0,4.06,2.5,.21],[-.12,4.35,2.67,.43,.334],[-.09,4.76,2.54,.337,.305],
    [.045,5.06,2.39,.409,.326],[.185,5.42,2.19,.548,.373],[.24,5.58,2.1,.52,.293],
    [.29,5.74,2.05,.165,.159]],'tz-tritons',18,true)
  cast([[.24,5.54,2.11,.21],[.3,5.82,2.09,.165],[.38,6.02,2.11,.13]])
  ball(.38,5.989,2.142,.236,.312,.258,metal,14)
  ball(.42,5.848,2.317,.17,.166,.121)
  ball(.426,5.98,2.41,.048,.094,.061)
  for(const dir of [-1,1]){
    ball(.418+dir*.096,6.052,2.365,.084,.038,.046)
    ball(.38+dir*.224,5.974,2.139,.041,.082,.05)
  }
  for(let j=0;j<14;j++){
    const u=j*2.4
    ball(.373+.168*Math.cos(u),6.15+.091*Math.cos(j*2.2),2.076+.179*Math.sin(u),.105,.121,.108,0x34514c,7)
  }
  const up=side=>{
    const hand=.22+side*.817
    cast([[.22,5.563,2.09,.207],[.23+side*.46,5.526,2.18,.213],[hand,5.77,2.27,.145],
      [hand+.075*side,6.01,2.18,.125],[hand,6.443,2.04,.088],[hand,6.56,2,.088]])
    ball(hand,6.55,2,.152,.092,.139)
    for(let k=-2;k<=2;k++)cast([[hand+k*.046,6.536,2,.036],[hand+k*.063,6.626,2.18,.029],
      [hand+k*.083,6.667,2.272,.015]],metal,5)
  }
  up(s)
  if(index===2)up(-s)
  else{
    const h=.21-s*1.71
    cast([[.23,5.54,2.12,.221],[.21-s*.481,5.503,2.117,.205],
      [.21-s*.966,5.104,2.33,.141],[.21-s*1.19,5.02,2.35,.155],[h,4.896,2.27,.085]])
    ball(h-.089*s,4.85,2.273,.161,.113,.073)
    for(let j=-2;j<=2;j++)cast([[h-.15*s,4.848+.029*j,2.27,.035],[h-.304*s,4.764+.056*j,2.32,.027],
      [h-.392*s,4.734+.072*j,2.312,.017]],metal,6)
  }
}

function jets(w){
  // Launch height, landing height, flight time and radial travel for each
  // droplet. Sample a ballistic path on the GPU and recycle at the pool.
  const time={value:0},props=[],speeds=[],phases=[]
  let seed=1960
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  function emit(count,a,r,end,y,landing,peak,spread){
    for(let i=0;i<count;i++){
      const h=peak+spread*(random()-.5)
      const t1=Math.sqrt(2*(h-y)/9.81),duration=t1+Math.sqrt(2*(h-landing)/9.81)
      const b=a+spread*(random()-.5)/Math.max(2,r)
      props.push(r*Math.cos(b),y,r*Math.sin(b))
      const speed=(end-r+(random()-.5)*spread*1.7)/duration
      speeds.push(speed*Math.cos(b),9.81*t1,speed*Math.sin(b))
      phases.push((i+random())/count,duration,.46+.54*random())
    }
  }
  for(let j=0;j<32;j++){
    const a=j*tau/32
    emit(117,a,6.87,13.21,2.79,.29,3.509,.137)
    emit(80,a+.052,2.58,5.72,6.99,3.5,9.06,.348)
    emit(156,a,.59,3.31,6.97,6.81,12.86,1.18)
    emit(32,a,13.2,13.36,.29,.27,.42,.194)
  }
  // Fine coherent streams under the windblown spray. Each follows the
  // same gravity and launch speed as the adjacent animated droplets.
  const flow=new T.MeshPhongMaterial({color:0xc2e4e9,emissive:0x486a72,opacity:.42,
    transparent:true,depthWrite:false,specular:0xffffff,shininess:90})
  for(let i=0;i<32;i++)for(const [r,end,start,landing,apex,gauge] of [
    [6.87,13.21,2.79,.29,3.509,.017],[2.58,5.72,6.99,3.5,9.06,.012],[.59,3.31,6.97,6.81,12.86,.019]]){
    const t=Math.sqrt(2*(apex-start)/9.81),span=t+Math.sqrt(2*(apex-landing)/9.81)
    const positions=Array.from({length:15},(_,j)=>{
      const u=j/14,q=u*span
      return point(i*tau/32+(r===2.58?.052:0),r+(end-r)*u,start+9.81*q*(t-q*.5)).sub(v(X,0,Z))
    })
    w.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(positions),16,gauge,4,false),flow,X,0,Z)
  }
  const g=new T.BufferGeometry()
  for(const [key,array] of [['position',props],['velocity',speeds],['phase',phases]])
    g.setAttribute(key,new T.Float32BufferAttribute(array,3))
  g.boundingSphere=new T.Sphere(v(0,5,0),17)
  const spray=new T.Points(g,new T.ShaderMaterial({
    uniforms:{time},transparent:true,depthWrite:false,
    vertexShader:`attribute vec3 velocity,phase; uniform float time; varying float light;
      void main(){
        float t=fract(phase.x+time/phase.y)*phase.y;
        vec3 q=position+t*velocity-vec3(0.,4.905*t*t,0.);
        q.z+=.06*t*t;
        vec4 p=modelViewMatrix*vec4(q,1.);
        gl_PointSize=clamp(88.*phase.z/max(-p.z,1.),1.67,6.);
        gl_Position=projectionMatrix*p;
        light=phase.z;
      }`,
    fragmentShader:`varying float light;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(.83,.954,1.,light*(1.-smoothstep(.1,.5,d))*.86);
        #include <colorspace_fragment>
      }`
  }))
  spray.name='Triton Fountain · three tiers of jets'
  spray.position.set(X,0,Z)
  w.scene.add(spray)
  const surface=new T.Mesh(new T.CircleGeometry(16.07,128).rotateX(-pi/2),new T.ShaderMaterial({
    uniforms:{time},
    vertexShader:`varying vec3 pos; void main(){
      pos=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,
    fragmentShader:`varying vec3 pos; uniform float time;
      void main(){
        vec2 p=pos.xz-vec2(${X},${Z});
        float r=length(p);
        float ripple=sin(9.*r+time*3.8+1.7*sin(p.x*2.1-p.y*3.3+time*.8))*.064+
          sin(22.*r-time*4.1+sin(p.x*6.+p.y*5.))*.039;
        vec3 eye=normalize(cameraPosition-pos);
        vec3 n=normalize(vec3(.06*sin(p.y*6.-time)+ripple,1.,ripple));
        vec3 water=mix(vec3(.076,.375,.383),vec3(.36,.707,.645),clamp((r-9.1)/3.,0.,1.));
        float fresnel=pow(1.-max(dot(eye,n),0.),3.);
        vec3 c=mix(water,vec3(.26,.603,.804),fresnel*.715);
        c+=vec3(.19*exp(-abs(r-13.21+ripple*2.)*7.)+ripple*.49);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }))
  surface.name='Triton Fountain · rippling lower pool'
  surface.position.set(X,.292,Z)
  w.scene.add(surface)
  w.tick(t=>{
    time.value=t
    spray.visible=!w.camera||w.camera.position.distanceToSquared(surface.position)<180**2
  })
}

export function buildTriton(w){
  const ring=(r,base,top,m,bottom=r)=>w.cyl(X,(base+top)/2,Z,r,bottom,top-base,m,128)
  for(let i=0;i<tritonPool.length;i++){
    const p=tritonPool[i],q=tritonPool[(i+1)%tritonPool.length]
    w.fence(...p,...q,.145)
  }
  ring(basinRadius,-.06,.235,'stone')
  // True hollow coping leaves room for the animated surface.
  for(let i=0;i<128;i++){
    const a=i*tau/128,q=point(a,16.284,.269)
    w.box(q.x,.251,q.z,.554,.482,.798,i%4?'light':'stone',-a)
    w.box(q.x,.485,q.z,.599,.078,.805,'light',-a)
  }
  ring(8.13,.225,.855,'stone')
  ring(8.23,.85,1.108,'light')
  ring(7.97,1.108,1.134,0x479da2)
  ring(6.735,1.08,3.22,'dark',6.8)
  petals(w)
  ring(7.11,3.089,3.358,'light',6.88)
  ring(7.088,3.355,3.54,'stone',7.11)
  ring(6.89,3.542,3.589,0x589798)
  ring(3.03,3.589,3.764,'light',3.27)
  const patina=new T.MeshStandardMaterial({color:0x648377,emissive:0x253632,metalness:.24,roughness:.51,side:T.DoubleSide})
  patina.name='Triton Fountain · cast bronze'
  // Remove the hard sun baked into the overhead-facing bronze. Keep the
  // grain of Zala’s patina and light it in the same frame as the limbs.
  const body=w.mats['tz-tritons']
  body.customProgramCacheKey=()=>'triton-cast'
  body.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\nfloat oxide=dot(diffuseColor.rgb,vec3(.24,.55,.21));\n'+
      'diffuseColor.rgb=vec3(.118,.213,.183)*(.74+.93*clamp(oxide,0.,.86));')
  }
  body.emissive.setHex(0x253632)
  body.metalness=.24;body.roughness=.51
  for(let i=0;i<3;i++)figure(w,i,patina)
  ring(.64,6.261,6.435,patina,.215)
  ring(2.58,6.425,6.619,patina,.59)
  ring(3.09,6.616,6.838,patina,2.58)
  ring(3.15,6.835,6.985,patina,3.086)
  ring(3.1,6.987,7.008,0x77b8ac)
  jets(w)
}
