import test from 'node:test'
import assert from 'node:assert/strict'
import { buildDistrict } from './district.js'
import { allowed, along, collision, dist, ground, move } from '../src/route.js'
import { findPath } from '../src/navigation.js'
import { details, locationAt, restorePoint } from '../src/explore.js'
import { guideSpeed, walkSpeed, Jump } from '../src/motion.js'
import { sallyAt, sallyUV, sallyStart, sallyEnd, sallyHalfWidth, sallyTop, sallyFloor } from '../src/bavariaGrade.js'

// Route planning still sees every obstacle in town. Only jump clearance
// needs the triangles from the vault, its lamps and the bridge overhead.
const district=buildDistrict((x,z)=>x>759&&x<795&&z> -186&&z< -166)
const {colliders}=district
const at=(u,v=0,under=false)=>{
  const [x,z]=sallyAt(u,v)
  return under?{x,z,under:true}:{x,z}
}
const level=p=>ground(p.x,p.z,p.under)
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' differs from '+b)

// Reproduce the guide's interpolated positions with ordinary movement.
// A collision-free x,z alone cannot distinguish a safe route from a fall.
function trace(from,to,inspect){
  const path=findPath(from,to,colliders)
  assert.ok(path?.length>1,'no path between '+JSON.stringify([from,to]))
  const length=path.at(-1).d,player={...from},stride=guideSpeed(8)/240
  const layers=[!!player.under]
  for(let i=0;i<=Math.ceil(length/stride);i++){
    const q=along(i*stride,path),last=level(player)
    assert.ok(allowed(q))
    assert.equal(collision(q,colliders),null)
    move(player,q.x-player.x,q.z-player.z,colliders)
    near(dist(player,q),0)
    near(level(player),level(q))
    const [u,v]=sallyUV(player.x,player.z)
    if(layers.at(-1)!==!!player.under){
      assert.ok(u<sallyStart||u>sallyEnd,'changed level through the deck')
      layers.push(!!player.under)
    }
    assert.ok(Math.abs(level(player)-last)<.08,'vertical discontinuity near '+[u,v])
    inspect?.(player,u,v)
  }
  near(dist(player,to),0)
  assert.equal(!!player.under,!!to.under)
  return {layers,length}
}

test('map journeys from Republic Street reach both sides of the wall on foot',()=>{
  // Plan with the same two map coordinates a player would select, with
  // no route waypoints, layer hints or scripted entry into the tunnel.
  const view=slug=>details.find(q=>q.slug===slug).view
  for(const [from,to,through] of [
    ['st-georges','jews-sally-port',true],['jews-sally-port','st-georges',true],
    ['gendus','maori',true],['jews-sally-port','gendus',true],
    ['marsamxett-corner','auberge-baviere',false],['st-michael','gunpost',false],
    ['st-charles','west-arches',false],['west-arches','st-michael',false],
    ['auberge-baviere','st-georges',false],['gunpost','st-georges',false]
  ]){
    const {layers}=trace(view(from),view(to),p=>{
      if(p.under)assert.equal(locationAt(p).slug,'jews-sally-port')
    })
    assert.deepEqual(layers,through?[false,true,false]:[false],from+' to '+to)
  }
})

test('both directions use the sloping passage between the town and the quay',()=>{
  for(const [a,b] of [[.8,45.5],[45.5,.8]]){
    const {length,layers}=trace(at(a),at(b),(p,u)=>{
      if(u>sallyStart&&u<sallyEnd){
        assert.equal(p.under,true)
        near(level(p),sallyFloor(u))
      }
    })
    assert.deepEqual(layers,[false,true,false])
    near(length,Math.abs(b-a))

    // Free movement splits long frames internally. Cross both mouths
    // without ever copying a layer hint from the planned route.
    const p=at(a)
    for(const u of [17,b]){
      const goal=at(u)
      move(p,goal.x-p.x,goal.z-p.z,colliders)
      near(dist(p,goal),0)
      assert.equal(!!p.under,u===17)
    }
  }
})

test('both directions across the bridge stay on the upper road',()=>{
  for(const sign of [-1,1]){
    const {length,layers}=trace(at(17,9*sign),at(17,-9*sign),(p,u,v)=>{
      if(Math.abs(v)<sallyHalfWidth){
        assert.ok(u>sallyStart&&u<sallyEnd)
        near(level(p),sallyTop)
      }
    })
    assert.deepEqual(layers,[false])
    assert.ok(length<24,'bridge crossing took a detour')
  }
})

test('the same map point on different floors requires leaving the vault and walking around',()=>{
  const road=at(17),vault=at(17,0,true)
  assert.ok(level(road)-level(vault)>10)
  for(const [a,b]of [[vault,road],[road,vault]]){
    const {length,layers}=trace(a,b)
    assert.deepEqual(layers,[!!a.under,!!b.under])
    assert.ok(length>2*Math.min(17-sallyStart,sallyEnd-17))
  }
})

test('the vault side walls stop the player even mid-jump, without blocking the road above',()=>{
  for(const sign of [-1,1]){
    const outside=at(17,sign*(sallyHalfWidth+.25),true)
    assert.ok(collision(outside,colliders))
    assert.equal(collision(at(17,sign*(sallyHalfWidth+.25)),colliders),null)
    assert.equal(findPath(at(17,0,true),outside,colliders),null)
    for(const height of [0,.63]){
      const player=at(17,0,true),target=at(17,sign*5)
      move(player,target.x-player.x,target.z-player.z,colliders,height)
      const [,v]=sallyUV(player.x,player.z)
      assert.equal(player.under,true)
      assert.ok(sign*v>1.7&&sign*v<=sallyHalfWidth-.34)
      assert.equal(collision(player,colliders),null)
    }
  }
})

test('a saved passage position resumes on the correct floor and rejects inaccessible positions',()=>{
  const save=p=>JSON.parse(JSON.stringify({...p,yaw:.27,pitch:-.11}))
  for(const p of [at(17),at(17,0,true),at(sallyStart,0,true)]){
    const resumed=restorePoint(save(p),colliders)
    assert.deepEqual(resumed?.view,p)
    assert.equal(resumed.yaw,.27)
    assert.equal(resumed.pitch,-.11)
    near(level(resumed.view),level(p))
  }
  // The parapet occupies a valid lower point, but only at road level.
  for(const p of [at(sallyStart),at(17,2.2,true),at(45.5,0,true)])
    assert.equal(restorePoint(save(p),colliders),null)
  const saved=restorePoint(save(at(13,.72,true)),colliders)
  assert.deepEqual(trace(saved.view,at(20,-1,true)).layers,[true])
  assert.deepEqual(trace(saved.view,at(45.5)).layers,[true,false])
})

test('jump clearance follows the curved roof below and open sky above',()=>{
  const jump=new Jump(district)
  const centre=jump.limit(...sallyAt(17),true),side=jump.limit(...sallyAt(17,1.84),true)
  assert.ok(.64<side&&side<centre&&centre<3)
  assert.ok(jump.limit(...sallyAt(17))>centre)
  for(const [start,step,under] of [[at(17),0,false],[at(17,0,true),0,true],[at(1.55),walkSpeed(2)/120,true]]){
    const player={...start}
    jump.reset()
    assert.ok(jump.launch(player))
    let peak=0
    for(let i=0;i<180&&jump.airborne;i++){
      const prev=level(player)
      if(step){
        const next=at(1.55+(i+1)*step)
        move(player,next.x-player.x,next.z-player.z,colliders,jump.height)
      }
      jump.update(1/120,player,prev)
      peak=Math.max(peak,jump.height)
    }
    assert.equal(jump.airborne,false)
    assert.equal(jump.height,0)
    assert.ok(peak>.63&&peak<1.1)
    assert.equal(!!player.under,under)
  }
})
