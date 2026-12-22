import test from 'node:test'
import assert from 'node:assert/strict'
import {autoScale,webAttribute} from '../src/webQuality.js'
import {World} from '../src/world.js'
import * as T from 'three'

test('hosted vertex buffers keep normals, precision for dark colours and out-of-range lighting',()=>{
  for(const [name,input,type] of [
    ['normal',[-.97,0,1],Int16Array],['color',[0,.0031,.971],Uint16Array],
    ['color',[1.32,.98,.85],Float32Array],['color',[-.01,0,1],Float32Array],
    ['position',[805.983,-104.682,3.31],Float32Array],['uv',[-2,3],Float32Array]
  ]){
    const attr=webAttribute(name,input,input.length)
    assert.ok(attr.array instanceof type)
    input.forEach((v,j)=>assert.ok(Math.abs(attr.getComponent(0,j)-v)<.00005))
  }
})
test('compact world retains positions, indices and bounds when temporary arrays are cleared',()=>{
  function build(compact){
    const w=new World(new T.Scene(),{flat:new T.MeshStandardMaterial({vertexColors:true})},compact)
    w.box(1,2,3,6,2,8,0x121214,.3)
    w.flush()
    return w.groups[0].geometry
  }
  const full=build(false),web=build(true)
  assert.deepEqual(web.attributes.position.array,full.attributes.position.array)
  assert.deepEqual(web.index.array,full.index.array)
  assert.ok(web.boundingSphere.equals(full.boundingSphere))
  for(const name of ['normal','color']){
    assert.equal(web.attributes[name].array.byteLength,full.attributes[name].array.byteLength/2)
  }
})
test('auto detail waits before raising resolution and has safe lower and upper bounds',()=>{
  for(const mobile of [true,false]){
    const scale=autoScale(mobile),start=scale(0)
    const draw=(fps,seconds)=>{for(let i=0;i<seconds*fps;i++)scale(1/fps);return scale(0)}
    assert.equal(start,mobile?.68:.78)
    assert.equal(draw(60,5),start)
    assert.ok(draw(60,3)>start)
    assert.equal(draw(60,40),mobile?.9:1)
    assert.equal(draw(15,24),.5)
    assert.equal(draw(15,5),.5)
    assert.ok(draw(60,10)>.5)
  }
})

