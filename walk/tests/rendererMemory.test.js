import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {fixedCity,mobileResidency,packPaving} from '../src/rendererMemory.js'

const paving='Valletta · limestone paving and carriageways'

test('paving retains indexed positions, edge normals, UVs and bounds across tile boundaries',()=>{
  const strip=new T.PlaneGeometry(100,4,50,2)
  const tiles=[[],[]]
  for(let i=0;i<strip.index.count;i+=3){
    const v=strip.index.getX(i)
    tiles[strip.attributes.position.getX(v)<0?0:1].push(...strip.index.array.subarray(i,i+3))
  }
  const groups=tiles.map(indices=>{
    const g=new T.BufferGeometry()
    for(const [k,a] of Object.entries(strip.attributes))g.setAttribute(k,a)
    g.setIndex(indices)
    g.boundingBox=new T.Box3()
    for(const id of indices)g.boundingBox.expandByPoint(new T.Vector3().fromBufferAttribute(g.attributes.position,id))
    g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere())
    const mesh=new T.Mesh(g)
    mesh.name=paving
    return mesh
  })
  const original=groups.map(({geometry:g})=>[g.index,g.boundingBox.clone(),g.boundingSphere.clone()])
  packPaving(groups)
  for(const [t,{geometry:g}] of groups.entries()){
    assert.equal(g.index,original[t][0])
    assert.equal(g.index.count,tiles[t].length)
    assert.deepEqual(g.boundingBox,original[t][1])
    assert.deepEqual(g.boundingSphere,original[t][2])
    for(const [k,a] of Object.entries(g.attributes)){
      const src=strip.attributes[k]
      assert.equal(a.count,new Set(tiles[t]).size)
      assert.ok(a.array.byteLength<src.array.byteLength)
      assert.equal(a.array.constructor,src.array.constructor)
      assert.equal(a.normalized,src.normalized)
      for(const [j,id] of tiles[t].entries())for(let i=0;i<a.itemSize;i++){
        assert.equal(a.array[g.index.getX(j)*a.itemSize+i],src.array[id*a.itemSize+i])
      }
    }
  }
})

test('static city matrices stay put while walking, moving objects and nested transforms still update',()=>{
  const scene=new T.Scene(),street=new T.Mesh(),wall=new T.Mesh()
  const ferry=new T.Mesh(),person=new T.Group(),head=new T.Object3D()
  wall.matrixAutoUpdate=ferry.matrixAutoUpdate=false
  wall.matrix.makeTranslation(4,0,3)
  street.name=paving
  person.add(head)
  head.position.y=1.7
  scene.add(wall,street,ferry,person)
  fixedCity(scene)
  assert.equal(wall.matrixWorld.elements[12],4)
  for(const obj of [wall,street])obj.matrixWorld.multiplyMatrices=()=>assert.fail('static transform recomputed')
  ferry.matrix.makeTranslation(20,-48,87)
  ferry.matrixWorldNeedsUpdate=true
  person.position.set(-14,3,15)
  scene.updateMatrixWorld()
  assert.deepEqual(ferry.matrixWorld.elements.slice(12,15),[20,-48,87])
  assert.deepEqual(head.matrixWorld.elements.slice(12,15),[-14,4.7,15])
})

function city(count=1){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera()
  const groups=Array.from({length:count},()=>{
    const mesh=new T.Mesh(new T.PlaneGeometry(8,8,40,40))
    mesh.matrixAutoUpdate=false
    scene.add(mesh)
    return mesh
  })
  return {scene,camera,groups}
}

test('keep geometry through turns and on approach, including shadow-only uses, then release once when leaving',()=>{
  const w=city(),mesh=w.groups[0],eye=w.camera.position
  const after=mobileResidency(w)
  let count=0
  mesh.geometry.addEventListener('dispose',()=>count++)
  eye.x=300
  mesh.onAfterRender();after(1);after(14)
  eye.x=170
  after(22)
  assert.equal(count,0,'occluded while walking towards the building')
  eye.x=25
  mesh.onAfterShadow();after(23)
  eye.x=160
  after(28)
  assert.equal(count,0,'drawn recently by shadow camera')
  after(36);after(69)
  assert.equal(count,1)
  eye.x=0
  mesh.onAfterRender();after(70)
  eye.x=60
  after(95)
  assert.equal(count,1,'still near the building')
  eye.x=160
  after(96)
  assert.equal(count,2,'revisited and left again')
})

test('index-only distant proxies and near meshes release their shared VAOs together',()=>{
  const w=city(),mesh=w.groups[0],full=mesh.geometry
  const after=mobileResidency(w),proxy=new T.BufferGeometry(),released=[]
  for(const [k,a] of Object.entries(full.attributes))proxy.setAttribute(k,a)
  proxy.setIndex([0,1,2])
  full.addEventListener('dispose',()=>released.push('near'))
  proxy.addEventListener('dispose',()=>released.push('far'))
  mesh.onAfterRender();after(0)
  mesh.geometry=proxy
  mesh.onAfterRender();after(1)
  w.camera.position.x=300
  after(12)
  assert.deepEqual(released,['near','far'])
  assert.equal(mesh.geometry,proxy)
})

test('selecting a hidden shared proxy still evicts the previously drawn near buffers',()=>{
  const w=city(),mesh=w.groups[0],full=mesh.geometry
  const after=mobileResidency(w),proxy=new T.BufferGeometry(),released=[]
  for(const [k,a] of Object.entries(full.attributes))proxy.setAttribute(k,a)
  proxy.setIndex([0,1,2])
  full.addEventListener('dispose',()=>released.push('near'))
  proxy.addEventListener('dispose',()=>released.push('far'))
  mesh.onAfterRender();after(0)
  mesh.geometry=proxy
  w.camera.position.z=400
  after(15)
  assert.deepEqual(released,['near'])
})

test('independent sparse shells do not double-release the inactive near geometry',()=>{
  const w=city(),mesh=w.groups[0],full=mesh.geometry
  const after=mobileResidency(w),proxy=new T.BoxGeometry(),released=[]
  full.addEventListener('dispose',()=>released.push('near'))
  proxy.addEventListener('dispose',()=>released.push('far'))
  mesh.onAfterRender();after(0)
  full.dispose() // sceneRange changes to its independent shell
  mesh.geometry=proxy
  mesh.onAfterRender();after(1)
  w.camera.position.x=300
  after(12)
  assert.deepEqual(released,['near','far'])
})

test('exclude shared attributes, custom callbacks and moving objects, and bound disposal after a teleport',()=>{
  const w=city(24),[a,b,c,d]=w.groups
  let releases=0,custom=0
  a.geometry.setAttribute('uv',b.geometry.attributes.uv)
  c.matrixAutoUpdate=true
  d.onAfterRender=()=>custom++
  const after=mobileResidency(w)
  for(const mesh of w.groups){
    mesh.geometry.addEventListener('dispose',()=>releases++)
    mesh.onAfterRender()
  }
  after(0)
  w.camera.position.z=1000
  after(15);assert.equal(releases,8)
  after(16);assert.equal(releases,16)
  after(17);assert.equal(releases,20)
  assert.equal(custom,1)
})
