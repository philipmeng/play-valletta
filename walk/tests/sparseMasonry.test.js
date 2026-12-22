import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {sceneRange} from '../src/sceneRange.js'

// Two large triangles beyond many tiny mouldings. Retained corners share
// indices, and the final two use u32 IDs even though only four survive.
function fixture(web,dense=false){
  const scene=new T.Scene(),stone=new T.MeshStandardMaterial({side:T.DoubleSide})
  const full=new T.BufferGeometry(),n=dense?600:65538
  const xyz=new Float32Array(3*n),normals=new Int16Array(3*n)
  const uv=new Float32Array(2*n),rgb=new Uint16Array(3*n)
  const indices=[]
  for(let i=0;i<n;i++){
    xyz.set([i%3===1?.04:0,i%3===2?.05:0,0],3*i)
    uv.set([i*.017,-i*.013],2*i)
    normals.set([i-31000,1245,-29433],3*i)
    rgb.set([i,65535-i,34136],3*i)
  }
  for(let j=0;j<180;j++)indices.push(3*j,3*j+1,3*j+2)
  const kept=[]
  for(let j=dense?400:n-4;j<n;j+=4){
    xyz.set([0,0,0,0,4,0,5,4,0,5,0,0],j*3)
    kept.push(j+3,j,j+1,j+3,j+1,j+2)
  }
  full.setAttribute('position',new T.BufferAttribute(xyz,3))
  full.setAttribute('normal',new T.BufferAttribute(normals,3,true))
  full.setAttribute('color',new T.BufferAttribute(rgb,3,true))
  full.setAttribute('uv',new T.BufferAttribute(uv,2))
  full.setIndex([...indices,...kept])
  full.computeBoundingSphere()
  const mesh=new T.Mesh(full,stone)
  mesh.matrixAutoUpdate=false
  scene.add(mesh)
  const range=sceneRange({scene,mats:{stone},groups:[mesh]},web)
  return {full,mesh,range,kept}
}
const near={x:2,y:1.7,z:10},far={x:2,y:1.7,z:500}

test('web shells remap sparse 32-bit ids without changing one attribute component or triangle',()=>{
  const {full,mesh,range,kept}=fixture(true)
  range(far)
  const shell=mesh.geometry
  assert.equal(shell.boundingSphere,full.boundingSphere)
  assert.equal(shell.attributes.position.count,4)
  assert.deepEqual(shell.index.array,new Uint16Array([0,1,2,0,2,3]))
  for(const [name,attr] of Object.entries(shell.attributes)){
    const original=full.attributes[name],n=original.itemSize
    assert.equal(attr.normalized,original.normalized)
    assert.equal(attr.array.constructor,original.array.constructor)
    assert.equal(attr.array.buffer.byteLength,4*n*original.array.BYTES_PER_ELEMENT)
    for(let i=0;i<kept.length;i++)for(let j=0;j<n;j++)
      assert.equal(attr.array[shell.index.getX(i)*n+j],original.array[kept[i]*n+j])
  }
})

test('moving between web levels releases only the inactive GPU representation and reuses the CPU geometry',()=>{
  const {full,mesh,range}=fixture(true)
  const releases=[]
  full.addEventListener('dispose',()=>releases.push('full'))
  range(far)
  const shell=mesh.geometry
  shell.addEventListener('dispose',()=>releases.push('shell'))
  range({...far,z:232}) // inside the existing hysteresis band
  assert.equal(mesh.geometry,shell)
  range(near)
  assert.equal(mesh.geometry,full)
  range({...near,z:232})
  assert.equal(mesh.geometry,full)
  range(far)
  assert.equal(mesh.geometry,shell)
  assert.deepEqual(releases,['full','shell','full'])
})

test('desktop proxies and dense web proxies share attributes without disposal',()=>{
  for(const web of [false,true]){
    const {full,mesh,range}=fixture(web,web)
    full.addEventListener('dispose',()=>assert.fail('shared buffers released'))
    range(far)
    assert.notEqual(mesh.geometry,full)
    for(const [name,a] of Object.entries(full.attributes))assert.equal(mesh.geometry.attributes[name],a)
    mesh.geometry.addEventListener('dispose',()=>assert.fail('shared buffers released'))
    range(near)
    assert.equal(mesh.geometry,full)
  }
})
