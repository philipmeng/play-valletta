import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {Jump, nextPace, walkSpeed, guideSpeed} from '../src/motion.js'
import {move,collision,ground} from '../src/route.js'
import {World} from '../src/world.js'

const fixture=()=>new World(new T.Scene(),{flat:new T.MeshLambertMaterial()})
const step=(jump,p,dt,from=p)=>jump.update(dt,p,ground(from.x,from.z))
test('the speed selector cycles through 8× for manual, running and guided travel',()=>{
  let pace=1
  for(const value of [2,4,8,1]){
    pace=nextPace(pace)
    assert.equal(pace,value)
    for(const rate of [walkSpeed,v=>walkSpeed(v,true),guideSpeed])assert.equal(rate(pace),rate(1)*pace)
  }
})

test('jump height and time are independent of frame rate, with one landing and no double jump',()=>{
  for(const hz of [30,60,144]){
    const p={x:10,z:0},jump=new Jump(fixture())
    assert.ok(jump.launch(p))
    let apex=0,landed=0,when=0
    for(let i=1;i<=hz*2;i++){
      if(i===4)assert.equal(jump.launch(p),false)
      if(step(jump,p,1/hz)>0){landed++;when=i/hz}
      apex=Math.max(apex,jump.height)
      assert.ok(jump.height>=0)
    }
    assert.equal(landed,1)
    assert.ok(when>=.72&&when<.76)
    assert.ok(apex>.636&&apex<.64)
    assert.ok(Math.abs(jump.offset(false))<1e-6)
    assert.ok(jump.launch(p))
    jump.reset()
    assert.equal(jump.offset(false),0)
  }
})

test('a low awning limits headroom and a jump can be stopped by a roof',()=>{
  const w=fixture(),p={x:15,z:1}
  w.box(15,2.15,1,5,.1,5,0xffffff)
  w.flush()
  const jump=new Jump(w)
  assert.ok(jump.launch(p))
  let peak=0
  for(let i=0;i<90;i++){step(jump,p,1/90);peak=Math.max(jump.height,peak)}
  assert.ok(peak>.258&&peak<.261)
  assert.equal(jump.airborne,false)
})

test('jump clears the low stone posts but cannot cross solid walls at 8×',()=>{
  const w=fixture(),p={x:9,z:1}
  w.block(10,1,.27,.27,0,.568)
  w.block(13,1,.15,10)
  const jump=new Jump(w)
  move(p,2,0,w.colliders)
  assert.ok(p.x<9.6)
  jump.launch(p)
  for(let j=0;j<33;j++)step(jump,p,1/90)
  move(p,1,0,w.colliders,jump.height)
  assert.ok(p.x>10.45)
  move(p,walkSpeed(8,true),0,w.colliders,jump.height)
  assert.ok(p.x<13&&p.x>12)
  assert.equal(collision(p,w.colliders),null)
})

test('land on a post and fall back to the paving after leaving it',()=>{
  const w=fixture(),p={x:9,z:1}
  w.block(10,1,.27,.27,0,.568)
  const jump=new Jump(w)
  jump.launch(p)
  for(let j=0;j<33;j++)step(jump,p,1/90)
  move(p,1,0,w.colliders,jump.height)
  for(let j=0;j<50;j++)step(jump,p,1/90)
  assert.equal(jump.height,.568)
  move(p,1,0,w.colliders,jump.height)
  for(let j=0;j<45;j++)step(jump,p,1/90)
  assert.equal(jump.height,0)
  assert.equal(jump.airborne,false)
})

test('the same arc lands on rising and falling South Street pavement',()=>{
  for(const sign of [-1,1]){
    const jump=new Jump(fixture()),p={x:164,z:25}
    jump.launch(p)
    let i=0
    for(;i<150&&jump.airborne;i++){
      const prev={...p}
      p.z+=sign*4.95/120
      step(jump,p,1/120,prev)
    }
    assert.ok(sign===1?i<87:i>87)
    assert.equal(jump.height,0)
  }
})
