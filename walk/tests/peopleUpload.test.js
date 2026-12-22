import test from 'node:test'
import assert from 'node:assert/strict'
import {Scene,PerspectiveCamera} from 'three'
import {WebGLAttributes} from 'three/src/renderers/webgl/WebGLAttributes.js'
import {WebGLObjects} from 'three/src/renderers/webgl/WebGLObjects.js'
import {buildPeople} from '../src/people.js'

test('pedestrian uploads cover both passes, a skipped draw and re-entry',()=>{
  const scene=new Scene(),camera=new PerspectiveCamera()
  let tick
  buildPeople({scene,camera,colliders:[],tick:fn=>{tick=fn}})
  // Use Three's actual version cache and upload-range handling. Only the GL
  // driver is simulated, with a typed array standing in for each GPU buffer.
  let bound,bytes=0
  const gl={
    ARRAY_BUFFER:34962,FLOAT:5126,createBuffer:()=>({}),
    bindBuffer(type,buffer){bound=buffer},
    bufferData(type,array){bound.data=array.slice();bytes+=array.byteLength},
    bufferSubData(type,offset,array,start=0,count=array.length){
      bound.data.set(array.subarray(start,start+count),offset/array.BYTES_PER_ELEMENT)
      bytes+=count*array.BYTES_PER_ELEMENT
    }
  }
  const attributes=WebGLAttributes(gl),info={render:{frame:0}}
  const objects=WebGLObjects(gl,{get:(mesh,g)=>g,update(){}},attributes,info)
  const batches=scene.children.filter(mesh=>mesh.isInstancedMesh)
  function pose(x,z,t){
    camera.position.set(x,1.68,z)
    tick(t,1/60)
  }
  function render(){
    const visible=batches.filter(b=>b.visible)
    let expected=0
    for(const mesh of visible)for(const attr of [mesh.instanceMatrix,mesh.instanceColor]){
      const count=mesh.count*attr.itemSize
      assert.deepEqual(attr.updateRanges,[{start:0,count}])
      expected+=attributes.get(attr)?count*attr.array.BYTES_PER_ELEMENT:attr.array.byteLength
    }
    bytes=0
    for(const shadow of [true,false]){
      info.render.frame++
      for(const mesh of visible){
        if(shadow&&mesh.name.endsWith('shadow'))continue
        objects.update(mesh)
        for(const attr of [mesh.instanceMatrix,mesh.instanceColor]){
          const count=mesh.count*attr.itemSize
          assert.deepEqual(attributes.get(attr).buffer.data.subarray(0,count),attr.array.subarray(0,count))
        }
      }
    }
    assert.equal(bytes,expected,'only one upload per attribute per animation tick')
    return bytes
  }
  pose(0,.8,12)
  const first=render()
  assert.ok(first>0)
  pose(0,.8,12.02)
  const active=render()
  assert.ok(active>0&&active<first)
  pose(0,.8,12.04) // Animation advanced while rendering was skipped.
  pose(186,294,12.06)
  assert.ok(render()>0)
  pose(-5000,0,13)
  assert.equal(render(),0)
  pose(0,.8,14)
  assert.ok(render()>0)
})
