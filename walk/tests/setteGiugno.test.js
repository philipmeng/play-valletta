import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {memorial} from '../src/setteGiugno.js'
import {World} from '../src/world.js'
import {allowed,collision,ground} from '../src/route.js'
import {details} from '../src/explore.js'

const x=590.38,z=-17.22,y=ground(x,z)
const mats={light:new T.MeshStandardMaterial(),flat:new T.MeshStandardMaterial()}
for(const key of ['gm-memorial','gj-reverse','gj-grief','gj-staff','gj-bowed','gj-fallen'])
  mats[key]=new T.MeshStandardMaterial({map:new T.Texture()})
const world=new World(new T.Scene(),mats)
memorial(world)
world.flush()
const cast=world.groups.filter(m=>m.material.name.startsWith('Sette Giugno · '))
const sight=(height,offset,side=1)=>new T.Raycaster(
  new T.Vector3(x-4*side,y+1.578+height,z+offset),
  new T.Vector3(side,0,0),.1,6
).intersectObjects(cast,false)[0]

test('the seven figures are visible from the two sides of the Sette Giugno plinth',()=>{
  // Three heads on the square side, two mourners, the recumbent figure
  // and the figure against the staff on the bank side.
  for(const [height,offset,side,photo] of [
    [3.19,-.239,1,'gm-memorial'],[3.08,.248,1,'gm-memorial'],
    [1.89,-.375,1,'gj-staff'],[.708,-.542,1,'gj-bowed'],
    [.043,-.681,1,'gj-fallen'],[1.34,.79,-1,'gj-grief'],[3.07,-.066,-1,'gj-reverse']
  ]){
    const hit=sight(height,offset,side)
    assert.equal(hit?.object.material.map,mats[photo].map,photo+' at '+height)
  }
  for(const slug of ['sette-giugno','sette-reverse']){
    const spot=details.find(s=>s.slug===slug)
    for(const {view} of [spot,spot.close]){
      assert.ok(allowed(view))
      assert.ok(!collision(view,world.colliders))
    }
  }
  assert.ok(collision({x,z},world.colliders))
})

test('the bronze is supported on the cap and all close-up projections stay on their source photographs',()=>{
  const bounds=new T.Box3().setFromObject(world.scene)
  assert.ok(bounds.max.y-y>5.44&&bounds.max.y-y<5.62)
  for(const m of cast){
    const {position,normal,uv}=m.geometry.attributes
    assert.ok(position.array.every(Number.isFinite)&&normal.array.every(Number.isFinite))
    assert.ok(uv.array.every(u=>u>=0&&u<=1))
  }
  for(const q of [-.8,-.4,0,.4,.8])assert.ok(sight(.012,q))
})
