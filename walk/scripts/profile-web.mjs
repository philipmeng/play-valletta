// Run the actual builders with a headless 2D context. Counts below describe
// the main camera, excluding shadow passes, WebGL compilation and raster time.
import * as T from 'three'
import {World,materials} from '../src/world.js'
import {buildGate} from '../src/gate.js'
import {buildStreet} from '../src/architecture.js'
import {citySteps} from '../src/city.js'
import {buildGardens} from '../src/gardens.js'
import {sceneRange} from '../src/sceneRange.js'
import {ground,along,length} from '../src/route.js'
import {streetFov} from '../src/render.js'

const ctx=new Proxy({},{get:(_,k)=>k==='measureText'?s=>({width:8*s.length}):()=>ctx})
const canvases=[]
globalThis.document={createElement:()=>{const c={getContext:()=>ctx};canvases.push(c);return c}}
const start=performance.now()
let then=start
function report(label){
  const now=performance.now()
  console.log(label,Math.round(now-then)+' ms',Math.round(process.memoryUsage().arrayBuffers/1e6)+' MB in buffers')
  then=now
}
const scene=new T.Scene()
const w=new World(scene,materials({load:()=>new T.Texture()}),true)
const camera=w.camera=new T.PerspectiveCamera()
for(const build of [buildGate,buildStreet,citySteps,buildGardens]){
  if(build===citySteps){
    let stage=0
    for(const p of build(w)){
      if(p>=stage+10){report('District '+Math.floor(p));stage=Math.floor(p/10)*10}
    }
  }else build(w)
  w.flush()
  report(build.name)
}
const range=sceneRange(w,true)
report('Spatial index')
const attrBytes=a=>a.array.byteLength
function measure(eye,yaw,aspect){
  camera.position.copy(eye)
  camera.rotation.set(.065,-Math.PI/2-yaw,0,'YXZ')
  camera.aspect=aspect
  camera.fov=streetFov(aspect,1,aspect<1)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  range(eye,false,camera)
  const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  let triangles=0,calls=0,gpu=0
  const seen=new Set()
  for(const m of w.groups){
    if(!m.visible||!frustum.intersectsObject(m))continue
    const g=m.geometry
    triangles+=(g.index?.count??g.attributes.position.count)/3
    calls++
    for(const a of [...Object.values(g.attributes),g.index])if(a&&!seen.has(a)){gpu+=attrBytes(a);seen.add(a)}
  }
  return {calls,triangles:Math.round(triangles),buffersMB:Math.round(gpu/1e6)}
}
const samples=[[along(0).x,along(0).z,.024],[222,0,0],[432,0,0],[728,-1,0],[along(length).x,along(length).z,1.18]]
console.log(w.groups.length,'groups',canvases.length,'generated canvases',Math.round(canvases.reduce((n,c)=>n+(c.width*c.height||0),0)/1e6),'M pixels')
for(const [x,z,yaw] of samples){
  const eye=new T.Vector3(x,ground(x,z)+1.68,z)
  range(eye,true)
  if(x===samples[0][0])report('First range update')
  console.log(Math.round(x),JSON.stringify({desktop:measure(eye,yaw,16/9),portrait:measure(eye,yaw,390/844)}))
}
console.log('Total',Math.round(performance.now()-start),'ms, peak RSS',Math.round(process.resourceUsage().maxRSS/1024),'MiB')
