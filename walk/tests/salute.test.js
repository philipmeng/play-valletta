import test,{before} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {World} from '../src/world.js'
import {atBatteryRail,batteryGuns,buildGardens,gunPoint} from '../src/gardens.js'
import {blast,frameSalute,streetFov} from '../src/render.js'
import {coastWalls} from '../src/peninsula.js'
import {peninsulaFloor} from '../src/terrain.js'
import {buildPeople} from '../src/people.js'
import {allowed,along,collision,length} from '../src/route.js'

// Render the actual overlapping coast, public arcade and lower battery.
// A garden-only test misses the peninsula wall just beyond the muzzle.
let w,fire,camera,smoke,flash
const opaque=[]
before(()=>{
  const document=globalThis.document,load=T.TextureLoader.prototype.load
  try{
    const ctx=new Proxy({},{get:()=>()=>ctx})
    globalThis.document={createElement:()=>({getContext:()=>ctx})}
    T.TextureLoader.prototype.load=()=>new T.Texture()
    w=new World(new T.Scene())
    camera=w.camera=new T.PerspectiveCamera(63,1,.055,3500)
    for(const build of [peninsulaFloor,coastWalls,buildGardens,buildPeople]){
      build(w);w.flush()
    }
    fire=blast(w.scene,w)
    smoke=w.scene.children.filter(m=>m.name==='Saluting Battery • smoke')
    flash=w.scene.getObjectByName('Saluting Battery • muzzle flash')
    // Restrict the fixed terrain's triangle index to the harbour sightlines.
    // Positions and normals are still the exact buffers used by the walk.
    const bounds=new T.Box3(new T.Vector3(160,0,289),new T.Vector3(275,16,473))
    w.scene.traverse(m=>{
      if(!m.isMesh||m.material.transparent)return
      if(m.name==='Valletta · limestone paving and carriageways'){
        const g=m.geometry,index=g.index.array,p=g.attributes.position
        if(!g.boundingBox.intersectsBox(bounds))return
        const point=new T.Vector3(),box=new T.Box3(),ids=[]
        for(let i=0;i<index.length;i+=3){
          box.makeEmpty()
          for(let j=0;j<3;j++)box.expandByPoint(point.fromBufferAttribute(p,index[i+j]))
          if(box.intersectsBox(bounds))ids.push(index[i],index[i+1],index[i+2])
        }
        if(!ids.length)return
        g.setIndex(ids)
      }
      opaque.push(m)
    })
  }finally{
    T.TextureLoader.prototype.load=load
    if(document===undefined)delete globalThis.document
    else globalThis.document=document
  }
})

function frame(t,age=0,steady=false){
  frameSalute(camera,age,steady)
  camera.updateMatrixWorld(true)
  for(const callback of w.callbacks)callback(t,1/30)
  w.scene.updateMatrixWorld(true)
}
function first(point,from=camera.position){
  const dir=point.clone().sub(from),distance=dir.length()
  const ray=new T.Raycaster(from,dir.normalize(),.055,distance)
  return ray.intersectObjects(opaque,false).find(hit=>hit.object.visible)
}
function clear(point,from){
  const hit=first(point,from)
  if(hit)assert.fail('Sightline blocked by '+(hit.object.name||hit.object.material.name||'mesh')+' at '+hit.point.toArray())
}
test('the whole upper arcade offers a clear public view, including free-roam approaches',()=>{
  frame(0)
  for(const p of [along(length),{x:182.25,z:293.79},{x:185.55,z:291.17},{x:161.5,z:300.75}]){
    assert.ok(atBatteryRail(p)&&allowed(p)&&!collision(p,w.colliders),'Unavailable at '+JSON.stringify(p))
  }
  assert.ok(!atBatteryRail(along(410)))
  assert.ok(!atBatteryRail(gunPoint(0)))
  assert.ok(!collision(camera.position,w.colliders))
  // The former camera stayed where the player stood, even behind a visitor.
  const visitor=first(gunPoint(2.02),new T.Vector3(182.25,7.68,293.79))
  assert.ok(visitor&&visitor.distance<3)
  assert.ok(first(gunPoint(2.02))?.object.parent===w.saluteGun)
})

test('all nine bores have an unobstructed path over the harbour',()=>{
  frame(1)
  assert.equal(batteryGuns.length,9)
  for(const gun of batteryGuns){
    const tip=gunPoint(2.02,gun)
    clear(gunPoint(156,gun),tip)
    // A raised synthetic bank beyond the stone coping can clear the
    // tilted bore while still hiding the water immediately behind it.
    const horizon=gunPoint(156,gun);horizon.y=tip.y
    clear(horizon,tip)
  }
})

test('recoil, the instant of firing and rising smoke stay visible past the rail and people',()=>{
  fire(100)
  for(const age of [0,.09,.18,.4,1.2,2.3,4.8,5.3]){
    frame(100+age,age)
    for(const v of [-1.17,0,1.88,2.02]){
      const hit=first(gunPoint(v).add(w.saluteGun.position))
      assert.ok(hit?.object.parent===w.saluteGun,'Hidden barrel at second '+age)
    }
    assert.equal(flash.visible,age<.216)
    if(flash.visible)clear(flash.position)
    if(age===.18)assert.ok(w.saluteGun.position.length()>.3)
    if(age>=2.3)assert.ok(w.saluteGun.position.length()<.001)
    const cloud=smoke.filter(m=>m.visible)
    if(age>.39)assert.ok(cloud.length>20)
    for(const s of cloud)clear(s.position)
  }
  frame(108,8)
  assert.ok(!smoke.some(m=>m.visible)&&!flash.visible)
  // Replay after a slow frame must still show an initial flash.
  fire(120);frame(120)
  assert.ok(flash.visible&&!smoke.some(m=>m.visible))
  fire(null)
  assert.ok(!flash.visible)
})

test('narrow, wide and steady views contain the gun, flash and plume',()=>{
  for(const [width,height] of [[320,740],[390,844],[812,375],[1440,900],[2560,1080]]){
    camera.aspect=width/height
    camera.fov=streetFov(width,height,width<=812)
    camera.updateProjectionMatrix()
    for(const steady of [false,true]){
      fire(150)
      for(const age of [0,.17,1.65,3.5,5.3]){
        frame(150+age,age,steady)
        const points=[-1.17,.1,2.02].map(v=>gunPoint(v).add(w.saluteGun.position))
        for(const item of [flash,...smoke])if(item.visible)points.push(item.position)
        for(const p of points){
          const q=p.clone().project(camera)
          assert.ok(Math.abs(q.x)<.95&&Math.abs(q.y)<.97&&Math.abs(q.z)<=1,
            'Clipped at '+[width,height,age,steady]+' '+q.toArray())
        }
      }
    }
  }
})
