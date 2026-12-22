import {sceneRange} from './sceneRange.js'
import {fixedCity,mobileResidency,packPaving} from './rendererMemory.js'
import {autoScale} from './webQuality.js'
import {webTextures} from './webTextures.js'
import {textureRange} from './textureRange.js'
import {contactShade} from './contact.js'
import {buildGulls} from './seabirds.js'
import {northCat} from './northCat.js'
import {movingShadows} from './lighting.js'
import {buildPeople} from './people.js'
import * as T from 'three'
import {World,materials} from './world.js'
import {textureBatch} from './textureBatch.js'
import {buildGate} from './gate.js'
import {buildStreet} from './architecture.js'
import {citySteps} from './city.js'
import {buildGardens,gunPoint} from './gardens.js'
import {along,ground,length} from './route.js'

function sky(scene){
  const material=new T.ShaderMaterial({
    uniforms:{age:{value:0}},side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 vP;
    void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 vP; uniform float age;
    float h(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
    float fbm(vec2 p){float v=0.,s=.52;for(int i=0;i<6;i++){v+=s*noise(p);p=mat2(1.67,1.2,-1.2,1.67)*p+12.91;s*=.49;}return v;}
    void main(){
      vec3 d=normalize(vP);float y=max(0.,d.y);
      vec3 sun=normalize(vec3(-80.,116.,64.));float l=max(0.,dot(sun,d));
      vec3 col=mix(vec3(.68,.813,.904),vec3(.034,.197,.576),1.-exp(-6.3*y));
      col=mix(col,vec3(.014,.089,.317),smoothstep(.25,1.,y)*.82);
      vec2 uv=d.xz/(y+.075);uv.y*=1.9;uv+=vec2(age*.003,.0);
      float f=fbm(uv*1.1+vec2(17.2,22.1));
      float cloud=smoothstep(.587,.806,f)*smoothstep(.02,.21,y);
      col=mix(col,vec3(.94,.946,.958)+.1*l,cloud*.75);
      col+=vec3(.49,.39,.26)*pow(l,12.)+vec3(1.6,1.32,1.)*pow(l,320.)+vec3(15.)*smoothstep(.99992,.99997,l);
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
  })
  const dome=new T.Mesh(new T.SphereGeometry(2300,48,22),material)
  dome.renderOrder=80;dome.frustumCulled=false;scene.add(dome)
  return (camera,t)=>{dome.position.copy(camera.position);material.uniforms.age.value=t}
}
// A temporary view from a clear opening on the same public terrace. Walk
// coordinates, user zoom, heading and the railing itself remain untouched.
const lookout=along(length),aim=gunPoint(2.02)
aim.y+=1.58
export function frameSalute(camera,age=0,steady=false){
  const u=steady?1:Math.min(1,Math.max(0,(age-1.45)/3.25)),lift=u*u*(3-2*u)
  camera.position.set(lookout.x,ground(lookout.x,lookout.z)+1.68,lookout.z)
  camera.lookAt(aim.x,aim.y+.65*lift,aim.z)
  // Keep both the gun bed and the rising smoke in shot. On tall phones
  // constrain the horizontal angle so the plume can spread to the sides.
  const zoom=Math.tan(camera.fov*Math.PI/360)/Math.max(.17+.064*lift,.205/camera.aspect)
  if(camera.zoom!==zoom){camera.zoom=zoom;camera.updateProjectionMatrix()}
}
// Billows share a small, mipmapped density field. Shearing and rotating
// neighbouring billows at different rates breaks up the edge of the plume
// without evaluating noise per pixel across the entire harbour.
function powderSmoke(){
  const n=128,data=new Uint8Array(n*n*4),lattice=new Float32Array(64*64)
  let seed=1919
  for(let i=0;i<lattice.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    lattice[i]=seed/4294967296-.5
  }
  const smooth=t=>t*t*(3-2*t),at=(u,v)=>lattice[(u&63)+64*(v&63)]
  const mix=(a,b,t)=>a+(b-a)*t
  function noise(x,y){
    const u=Math.floor(x),v=Math.floor(y),s=smooth(x-u),t=smooth(y-v)
    return mix(mix(at(u,v),at(u+1,v),s),mix(at(u,v+1),at(u+1,v+1),s),t)
  }
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=(2*i+1)/n-1,y=(2*j+1)/n-1,r=Math.hypot(x,y),k=(j*n+i)*4
    const swirl=noise(4*x,4*y)+.48*noise(9*x,9*y)+.22*noise(19*x,19*y)+.12*noise(39*x,39*y)
    const density=T.MathUtils.clamp((.83-r)*1.66+.7*swirl,0,1)
    const light=T.MathUtils.clamp(.82+.15*y+.34*swirl,.49,1)
    data[k]=light*255;data[k+1]=light*255;data[k+2]=light*249+6
    data[k+3]=239*smooth(density)*smooth(T.MathUtils.clamp((1-r)*5,0,1))
  }
  const map=new T.DataTexture(data,n,n)
  map.generateMipmaps=true
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
  map.needsUpdate=true
  return map
}

export function blast(scene,w){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=96
  const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48)
  g.addColorStop(0,'#ffffffcc');g.addColorStop(.5,'#ffffff75');g.addColorStop(1,'#ffffff00')
  ctx.fillStyle=g;ctx.fillRect(0,0,96,96)
  const tex=new T.CanvasTexture(canvas),cloud=powderSmoke(),particles=[]
  for(let i=0;i<38;i++){
    const s=new T.Sprite(new T.SpriteMaterial({map:cloud,color:0xf0eee2,transparent:true,depthWrite:false}))
    s.visible=false;scene.add(s);particles.push(s)
  }
  const muzzle=gunPoint(2.02),axis=gunPoint(1).sub(gunPoint(0))
  const back=new T.Vector3(-axis.x,0,-axis.z)
  const flash=new T.PointLight(0xffbe62,0,19)
  flash.position.copy(muzzle).addScaledVector(axis,.64)
  // A point light can illuminate the parapet but is itself invisible against
  // the bright harbour. Place a short-lived luminous core just past the bore.
  const flare=new T.Sprite(new T.SpriteMaterial({
    map:tex,color:0xffad48,transparent:true,depthWrite:false,toneMapped:false
  }))
  flare.name='Saluting Battery • muzzle flash'
  flare.visible=false
  const core=flare.clone()
  core.material=flare.material.clone()
  core.material.color.setHex(0xfff7c6)
  core.name='Saluting Battery • flash core'
  scene.add(flash,flare,core)
  for(const s of particles)s.name='Saluting Battery • smoke'
  let fired=null
  w.tick(t=>{
    if(fired===null)return
    // Time from the trigger, including an exact first frame on slow devices.
    const age=t-fired,heat=Math.max(0,1-age/.216)
    const kick=age<.18?1-(1-age/.18)**3:Math.max(0,1-(age-.18)/1.72)
    w.saluteGun.position.copy(back).multiplyScalar(.36*kick*kick)
    flash.intensity=520*heat**2
    flare.visible=core.visible=heat>0
    if(heat>0){
      flare.position.copy(muzzle).addScaledVector(axis,.74+age*3.61)
      core.position.copy(flare.position)
      flare.scale.setScalar(2.4+age*3.2)
      core.scale.setScalar(1.03+age*1.6)
      flare.material.opacity=core.material.opacity=Math.min(1,heat*1.64)
    }
    particles.forEach((s,i)=>{
      const a=age-.038-i*.009
      s.visible=a>=0&&a<7
      if(!s.visible)return
      const spread=1-Math.exp(-a*1.7)
      s.position.copy(muzzle).addScaledVector(axis,.59+spread*(2+(i%8)*.951))
      s.position.x+=spread*Math.sin(i*72)*2.19-.62*a
      s.position.y+=spread*(.64+Math.cos(18*i)*.87)+a*.958
      const radius=(i%3+1.51)*spread+1.218*a+.26
      s.scale.set(radius*(1.04+.095*a),radius,1)
      s.material.opacity=.58*(1-a/7)**2
      s.material.rotation=i*2.4+Math.sin(i*94)*Math.log1p(a)*.77
      s.material.color.setHex(i%3===0?0xd1cfc7:0xfffdf7)
    })
    if(age>=7.4)fired=null
  })
  return t=>{
    fired=t
    if(t===null){
      flash.intensity=0
      flare.visible=core.visible=false
      for(const s of particles)s.visible=false
      w.saluteGun.position.set(0,0,0)
    }
  }
}

// Preserve the width of a Maltese shopfront even in a narrow side panel.
// A fixed vertical field of view cropped half the sign on tall displays.
export function streetFov(width,height,touch){
  const portrait=width<height
  const minVertical=portrait&&touch?75:63
  const halfHorizontal=24*Math.PI/180
  const vertical=360/Math.PI*Math.atan(Math.tan(halfHorizontal)*height/Math.max(1,width))
  return Math.min(100,Math.max(minVertical,vertical))
}

export async function initRenderer(canvas,progress){
  const scene=new T.Scene(),mobile=matchMedia('(pointer:coarse)').matches
  const camera=new T.PerspectiveCamera(64,1,.055,3500)
  const web=globalThis.playValletta
  const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:!(web&&mobile),powerPreference:web?'default':'high-performance'})
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.03
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
  scene.fog=new T.FogExp2(0xc4d6dc,.000947)
  const daylight=new T.HemisphereLight(0xe1efff,0xf3d0a9,1.44)
  scene.add(daylight)
  const sun=new T.DirectionalLight(0xffedd2,3.27)
  sun.castShadow=true;sun.shadow.mapSize.setScalar(web?(mobile?1024:2048):(mobile?2048:4096))
  Object.assign(sun.shadow.camera,{near:4,far:330,left:-74,right:74,top:74,bottom:-74})
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.042;sun.shadow.bias=-.00017
  sun.shadow.radius=2;scene.add(sun,sun.target)
  const skyTick=sky(scene)
  // Keep loading the photographs while the street geometry is built.
  const batch=web?webTextures(web,mobile):textureBatch()
  const w=new World(scene,materials(batch),!!web);w.camera=camera
  const ready=batch.start(mobile?5:10)
  const yieldFrame=()=>globalThis.scheduler?.yield?.()??new Promise(r=>setTimeout(r,5))
  for(const [pct,build] of [[10,buildGate],[16,buildStreet],[21,citySteps],[83,buildGardens]]){
    progress(pct);await yieldFrame()
    if(build===citySteps){
      let then=performance.now()
      for(const pct of citySteps(w)){
        if(performance.now()-then<38)continue
        progress(pct);await yieldFrame()
        then=performance.now()
      }
    }else build(w)
    w.flush()
  }
  buildPeople(w);buildGulls(w);northCat(w);w.flush()
  const salute=blast(scene,w),mask=movingShadows(renderer,w,mobile)
  progress(86)
  const failure=(await ready).find(result=>result.status==='rejected')
  if(failure)throw failure.reason
  await yieldFrame()
  progress(93)
  let afterDraw
  if(web&&mobile){
    packPaving(w.groups)
    fixedCity(scene)
    afterDraw=mobileResidency(w)
  }
  const stream=web?batch.stream(w):textureRange(w),range=sceneRange(w,!!web)
  progress(97);await yieldFrame()
  const contact=contactShade(renderer,camera,mobile)
  let adaptive=null,ratio=1,lastX=-9999,lastZ=0
  function resize(){
    const W=innerWidth,H=innerHeight
    camera.aspect=W/H
    camera.fov=streetFov(W,H,mobile)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.6:1.7,Math.sqrt((mobile?1650000:3550000)/W/H))*ratio)
    renderer.setSize(W,H,false)
  }
  function shadow(){
    const {x,z}=camera.position
    if(Math.hypot(x-lastX,z-lastZ)<11)return
    lastX=x;lastZ=z
    const y=w.ground(x,z)+3
    sun.target.position.set(x,y,z);sun.position.set(x-80,y+116,z+64)
    sun.target.updateMatrixWorld();renderer.shadowMap.needsUpdate=true
  }
  resize();addEventListener('resize',resize)
  function draw(t,dt,active=true){
    if(adaptive&&active)setScale(adaptive(dt))
    shadow()
    range(camera.position,renderer.shadowMap.needsUpdate,camera)
    stream(camera.position)
    skyTick(camera,t)
    for(const fn of w.callbacks)fn(t,dt)
    mask()
    if(contact&&ratio===1)contact.draw(scene)
    else renderer.render(scene,camera)
    afterDraw?.(t)
  }
  function setScale(q){
    if(q===ratio)return
    ratio=q
    if(q!==1)contact?.clear()
    resize()
  }
  function quality(q){
    adaptive=q===0?autoScale(mobile):null
    setScale(adaptive?adaptive(0):q)
  }
  return {w,scene,camera,draw,renderer,quality,salute}
}
