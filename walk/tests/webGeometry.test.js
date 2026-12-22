import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {sceneRange} from '../src/sceneRange.js'

function fixture(){
  const scene=new T.Scene(),groups=[]
  const stone=new T.MeshLambertMaterial({side:T.DoubleSide})
  const detail=new T.MeshLambertMaterial()
  function add(geometry,material){
    const m=new T.Mesh(geometry,material)
    geometry.computeBoundingSphere()
    m.matrixAutoUpdate=false
    scene.add(m)
    groups.push(m)
    return m
  }
  const block=(x,y,z,width=1,height=1,depth=1,material=detail)=>
    add(new T.BoxGeometry(width,height,depth).translate(x,y,z),material)
  return {scene,groups,mats:{stone},add,block}
}
const eye={x:0,y:1.65,z:0}

test('web geometry culling is opt-in and restores the exact meshes when the eye rises or moves around a wall',()=>{
  for(const mode of [undefined,false,true]){
    const w=fixture()
    w.block(12,1,0,1,7,20,w.mats.stone)
    const mark=w.block(108,2,0),g=mark.geometry
    const near=w.block(19,2,0),tall=w.block(108,20,0,5,46,5)
    const moving=w.block(80,1,0)
    moving.matrixAutoUpdate=true
    const casting=w.block(82,2,0)
    casting.castShadow=true
    const update=sceneRange(w,mode)
    update(eye)
    assert.equal(mark.visible,!mode)
    for(const mesh of [moving,near,tall,casting])assert.ok(mesh.visible)
    update({...eye,y:6})
    assert.ok(mark.visible)
    update(eye)
    assert.equal(mark.visible,!mode)
    update({...eye,z:20})
    assert.ok(mark.visible)
    assert.equal(mark.geometry,g)
  }
})

test('the sightline through an arch stays open, and transparent or partial faces cannot hide a building',()=>{
  const w=fixture()
  for(const s of [-1,1])w.block(12,2,s*7,1,15,10,w.mats.stone)
  w.block(12,7,0,1,6,5,w.mats.stone)
  const glass=w.mats.stone.clone()
  glass.transparent=true
  w.mats.light=glass
  w.block(10,2,0,1,12,16,glass)
  w.block(8,2,0,1,12,16,w.mats.stone).geometry.setDrawRange(0,0)
  const mark=w.block(118,1,0),beyondPier=w.block(118,1,60)
  const joining=w.block(118,1,33,2,3,65)
  sceneRange(w,true)(eye)
  assert.ok(mark.visible&&joining.visible)
  assert.equal(beyondPier.visible,false)
})

test('the side triangles of the recessed extruded shell occlude in both directions across the angle wrap',()=>{
  for(const s of [-1,1]){
    const w=fixture()
    const outline=[[10,-12],[10,-1.2],[13,-1.2],[13,1.2],[10,1.2],[10,12],[16,12],[16,-12]]
    const shape=new T.Shape(outline.map(([x,z])=>new T.Vector2(s*x,-z)))
    const g=new T.ExtrudeGeometry(shape,{depth:12,bevelEnabled:false}).rotateX(-Math.PI/2).translate(0,-5,0)
    g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
    w.add(g,w.mats.stone)
    const tile=w.block(s*90,-2,0,64,.3,12)
    tile.matrixAutoUpdate=true;tile.name='Valletta · limestone paving and carriageways'
    const mark=w.block(-s*90,1,0)
    const update=sceneRange(w,true)
    update(eye)
    assert.equal(tile.visible,false)
    assert.equal(mark.visible,true)
    update({...eye,x:s*21})
    assert.ok(tile.visible)
  }
})

test('City Gate keeps the flared opening, the lift gap and views above and below the masonry',()=>{
  const w=fixture()
  w.block(35,2,9).name='City Gate • cut limestone and bridge paving'
  const passage=w.block(210,1,.8),lift=w.block(210,1,74)
  const behind=w.block(210,1,-50),above=w.block(210,60,-50),below=w.block(210,-125,-50)
  const update=sceneRange(w,true)
  update({...eye,z:.8})
  assert.equal(behind.visible,false)
  assert.ok(passage.visible&&lift.visible&&above.visible&&below.visible)
  update({...eye,x:42})
  assert.ok(behind.visible)
})

test('the web visibility mask coexists with the original near and far selection',()=>{
  const w=fixture()
  w.block(12,0,0,1,18,25,w.mats.stone)
  const mark=w.block(102,2,0)
  const update=sceneRange(w,true)
  update(eye)
  assert.equal(mark.visible,false)
  update({...eye,x:490})
  assert.equal(mark.visible,false)
  update({...eye,x:20})
  assert.ok(mark.visible)
})

test('cached shadows allow hidden casters to leave the draw list and restore them on a stationary refresh',()=>{
  const w=fixture()
  w.block(12,1,0,1,7,20,w.mats.stone)
  const casting=w.block(82,2,0)
  casting.castShadow=true
  const update=sceneRange(w,true)
  update(eye,true)
  assert.ok(casting.visible)
  update(eye,false)
  assert.equal(casting.visible,false)
  update(eye,true)
  assert.ok(casting.visible)
  update(eye,false)
  assert.equal(casting.visible,false)
  update({...eye,y:18},false)
  assert.ok(casting.visible)
})
test('a portrait camera turning in place restores the geometry behind it',()=>{
  const w=fixture()
  const a=w.block(50,1,0),b=w.block(-50,1,0)
  const camera=new T.PerspectiveCamera(75,.5,.05,300)
  camera.position.copy(eye)
  const update=sceneRange(w,true)
  camera.lookAt(50,1,0)
  update(eye,false,camera)
  assert.ok(a.visible&&!b.visible)
  camera.lookAt(-50,1,0)
  update(eye,false,camera)
  assert.ok(b.visible&&!a.visible)
  update(eye,true,camera)
  assert.ok(a.visible&&b.visible)
})
