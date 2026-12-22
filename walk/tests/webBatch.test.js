import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {World} from '../src/world.js'
import {webAttribute} from '../src/webQuality.js'

function fixture(compact=true){
  const flat=new T.MeshLambertMaterial({vertexColors:true})
  const stone=new T.MeshStandardMaterial()
  stone.userData.uvScale=3.65
  const window=new T.MeshStandardMaterial({vertexColors:true})
  return new World(new T.Scene(),{flat,stone,window},compact)
}

test('web pages preserve world-space position, projection, winding, normal encoding and batch order',()=>{
  function build(compact){
    const w=fixture(compact)
    for(let j=0;j<224;j++){
      const x=754.81+j*.03125
      w.box(x,3.102,-7.14,.45,.143,2.43,'stone',Math.PI/6,.26,.073)
      w.box(x,3.5,81,1,2,.25,'stone')
      w.box(x,1.231,-6.696,.12,.859,1.1,0x455633)
    }
    const relief=new T.PlaneGeometry(1,1).toNonIndexed()
    relief.deleteAttribute('normal')
    w.mesh(relief,'stone',759,3,-6,.98)
    const batches=[...w.chunks.values()]
    w.flush()
    assert.equal(w.chunks.size,0)
    if(compact)for(const b of batches){
      for(const pages of [b.vertices,b.elements,b.paints])assert.equal(pages.length,0)
    }
    // A later flush must not share or mutate the earlier neighbourhood.
    w.cyl(759,1,-7,.05,.051,1.2,'stone',7)
    w.flush()
    w.flush()
    return w
  }
  const web=build(true),desktop=build(false)
  assert.equal(web.work,desktop.work)
  assert.equal(web.groups.length,4)
  for(let j=0;j<web.groups.length;j++){
    const g=web.groups[j].geometry,full=desktop.groups[j].geometry
    assert.equal(web.groups[j].castShadow,desktop.groups[j].castShadow)
    assert.deepEqual(g.boundingSphere,full.boundingSphere)
    assert.deepEqual(g.index.array,full.index.array)
    assert.deepEqual(g.attributes.position.array,full.attributes.position.array)
    assert.deepEqual(g.attributes.uv?.array,full.attributes.uv?.array)
    for(const attribute of [g.index,...Object.values(g.attributes)])
      assert.equal(attribute.array.buffer.byteLength,attribute.array.byteLength)
    for(let k=0;k<g.attributes.normal.count;k++){
      for(let i=0;i<3;i++)assert.ok(Math.abs(g.attributes.normal.getComponent(k,i)-full.attributes.normal.getComponent(k,i))<.000016)
    }
  }
})

test('flat RGB runs keep double-precision rounding and switch the entire batch for a late HDR value',()=>{
  for(const hdr of [false,true]){
    const w=fixture(),rgb=[]
    for(let j=0;j<320;j++){
      const c=new T.Color((j+.49999999)/65535,.05,hdr&&j===319?1.74:.177)
      w.box(j/130,0,0,.11,1,.5,c)
      for(let n=0;n<24;n++)rgb.push(c.r,c.g,c.b)
    }
    w.flush()
    const color=w.groups[0].geometry.attributes.color,ref=webAttribute('color',rgb,3)
    assert.equal(color.normalized,ref.normalized)
    assert.deepEqual(color.array,ref.array)
  }
})

test('a textured surface preserves supplied UVs and linear vertex colours, including missing defaults',()=>{
  for(const hdr of [false,true]){
    const w=fixture(),rgb=[],uv=[]
    for(let k=0;k<17;k++){
      const grid=new T.PlaneGeometry(4,7,8,6)
      const count=grid.attributes.position.count
      if(k===0)grid.deleteAttribute('uv')
      else grid.setAttribute('color',new T.BufferAttribute(new Float32Array(count*3),3))
      for(let j=0;j<count;j++){
        if(k)grid.attributes.color.setXYZ(j,k/20,j/count,hdr&&k===16?-.2:.5)
        rgb.push(...(k?[k/20,j/count,hdr&&k===16?-.2:.5].map(Math.fround):[1,1,1]))
        uv.push(grid.attributes.uv?.getX(j)??0,grid.attributes.uv?.getY(j)??0)
      }
      w.mesh(grid,'window',k*.71,1,1)
    }
    w.flush()
    const g=w.groups[0].geometry
    assert.deepEqual(g.attributes.color.array,webAttribute('color',rgb,3).array)
    assert.deepEqual(g.attributes.uv.array,Float32Array.from(uv))
  }
})

test('web indices promote on the largest referenced id, including the 65535 restart boundary',()=>{
  for(const last of [65534,65535,65536]){
    const w=fixture()
    w.box(0,0,0,1,1,1,'stone')
    const g=new T.BufferGeometry(),xyz=new Float32Array((65537-24)*3)
    g.setAttribute('position',new T.BufferAttribute(xyz,3))
    g.setAttribute('normal',new T.BufferAttribute(xyz,3))
    g.setIndex([0,1,last-24])
    w.mesh(g,'stone',0,0,0)
    w.flush()
    const index=w.groups[0].geometry.index.array
    assert.ok(index instanceof (last>=65535?Uint32Array:Uint16Array))
    assert.deepEqual([...index.slice(-3)],[24,25,last])
  }
})
