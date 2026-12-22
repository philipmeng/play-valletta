import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {World} from '../src/world.js'
import {stMarkBridge} from '../src/stMarkBridge.js'
import {markAt,markUV,markFloor,markTop,markStart,markEnd,markHalfWidth} from '../src/stMarkGrade.js'
import {sallyAt} from '../src/bavariaGrade.js'
import {allowed,along,collision,dist,ground,move,roadHeight} from '../src/route.js'
import {locationAt,restorePoint} from '../src/explore.js'
import {findPath} from '../src/navigation.js'
import {Jump,guideSpeed} from '../src/motion.js'

// Keep these checks independent of the rest of the city build. The tests
// use the production bridge meshes, colliders, terrain and street outlines.
const mats=Object.fromEntries(['flat','paving','light','dark','stone','street'].map(name=>
  [name,new T.MeshLambertMaterial({name,side:T.DoubleSide})]))
const w=new World(new T.Scene(),mats)
stMarkBridge(w)
w.flush()
w.scene.updateMatrixWorld(true)
const at=(u,v=0,under=false)=>{
  const [x,z]=markAt(u,v)
  return under?{x,z,under:true}:{x,z}
}
const level=p=>ground(p.x,p.z,p.under)
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' differs from '+b)

function trace(from,to,check){
  const path=findPath(from,to,w.colliders)
  assert.ok(path?.length>1)
  const length=path.at(-1).d,step=guideSpeed(8)/240,p={...from},layers=[!!from.under]
  for(let i=0;i<=Math.ceil(length/step);i++){
    const q=along(i*step,path),h=level(p)
    assert.ok(allowed(q))
    assert.equal(collision(q,w.colliders),null)
    move(p,q.x-p.x,q.z-p.z,w.colliders)
    close(dist(p,q),0)
    close(level(q),level(p))
    const [u,v]=markUV(p.x,p.z)
    if(!!p.under!==layers.at(-1)){
      assert.ok(u<markStart||u>markEnd)
      layers.push(!!p.under)
    }
    assert.ok(Math.abs(level(p)-h)<.081,'abrupt change at '+[u,v])
    check?.(p,u,v)
  }
  close(dist(p,to),0)
  assert.equal(!!p.under,!!to.under)
  return {layers,length}
}

test('St Mark Street descends continuously under the bridge on the ferry approach',()=>{
  const ferry={x:319.7,z:-297.01},town={x:298.98,z:-302.44}
  for(const [a,b]of [[town,ferry],[ferry,town]]){
    const {length,layers}=trace(a,b,(p,u)=>{
      if(u>markStart&&u<markEnd){
        assert.ok(p.under)
        close(level(p),markFloor(u))
        assert.equal(locationAt(p).title,'St Mark Street')
      }
    })
    close(length,dist(a,b))
    assert.deepEqual(layers,[false,true,false])
    const free={...a}
    for(const end of [at(9),b]){
      move(free,end.x-free.x,end.z-free.z,w.colliders)
      close(dist(free,end),0)
      assert.equal(!!free.under,end!==b)
    }
  }
})

test('Great Siege Road crosses above St Mark and the Boat Street turn stays on the quay',()=>{
  const a={x:305.3,z:-309.28},b={x:307.42,z:-296.43}
  const boat={x:318.64,z:-304.56},junction={x:319.7,z:-297.01}
  for(const [p,q]of [[a,b],[b,a],[at(9,-9),at(9,9)],[at(9,9),at(9,-9)],[boat,junction],[junction,boat]]){
    const {layers,length}=trace(p,q,(player,u,v)=>{
      if(u>markStart&&u<markEnd&&Math.abs(v)<markHalfWidth){
        close(level(player),markTop)
        assert.equal(locationAt(player).title,'Great Siege Road')
      }
    })
    close(length,dist(p,q))
    assert.deepEqual(layers,[false])
  }
})

test('switching levels at one map coordinate takes the route around an abutment',()=>{
  const high=at(10),low=at(10,0,true)
  assert.ok(level(high)-level(low)>4.6)
  for(const [a,b]of [[high,low],[low,high]]){
    const {layers,length}=trace(a,b)
    assert.deepEqual(layers,[!!a.under,!!b.under])
    assert.ok(length>2*Math.min(10-markStart,markEnd-10))
  }
  for(const p of [high,low]){
    const save=JSON.parse(JSON.stringify({...p,yaw:.36,pitch:.09}))
    assert.deepEqual(restorePoint(save,w.colliders)?.view,p)
  }
  const bad=p=>assert.equal(restorePoint({...p,yaw:0,pitch:0},w.colliders),null)
  bad(at(markStart));bad(at(markEnd));bad(at(10,markHalfWidth-.28,true))
})

test('the lower walls and upper parapets constrain their own floor while jumping',()=>{
  for(const sign of [-1,1]){
    const p=at(9,0,true),outside=at(9,sign*6)
    move(p,outside.x-p.x,outside.z-p.z,w.colliders,.64)
    const [,v]=markUV(p.x,p.z)
    assert.ok(p.under&&sign*v>2.36&&sign*v<=markHalfWidth-.34)
    assert.equal(collision(at(9,sign*3),w.colliders),null)
    const upper=at(9),goal=at(sign===1?22:-2)
    move(upper,goal.x-upper.x,goal.z-upper.z,w.colliders,.64)
    const [u]=markUV(upper.x,upper.z)
    assert.ok(!upper.under&&u>markStart&&u<markEnd)
  }
  const jump=new Jump(w)
  for(const u of [3.1,5.89,10.37,15.15,17.5]){
    const p=at(u,0,true),limit=jump.limit(p.x,p.z,true)
    assert.ok(limit>1.34&&limit<3.9)
    assert.ok(jump.limit(p.x,p.z)>limit)
    assert.ok(jump.launch(p))
    for(let j=0;j<140&&jump.airborne;j++)jump.update(1/120,p,level(p))
    assert.equal(jump.height,0)
  }
})

test('the visible deck and lower street agree with both walkable surfaces',()=>{
  const ray=new T.Raycaster()
  for(let u=markStart+.83;u<markEnd-.78;u+=.38)for(const v of [-2.44,-1.93,0,.76,2.44]){
    const p=at(u,v,true),y=level(p)
    close(roadHeight(p.x,p.z),y)
    ray.set(new T.Vector3(p.x,markTop+2,p.z),new T.Vector3(0,-1,0))
    const hits=ray.intersectObjects(w.groups,false).map(hit=>hit.point.y)
    assert.ok(hits.some(h=>Math.abs(markTop-h)<.08),'missing bridge surface')
    assert.ok(!hits.some(h=>h>y+.19&&h<y+2.02),'standing obstruction in lower lane')
  }
})

test('a route joining the two different vaults returns to the surface between them',()=>{
  const [x,z]=sallyAt(16),sally={x,z,under:true},mark=at(9,0,true)
  assert.equal(locationAt(sally).slug,'jews-sally-port')
  for(const [from,to]of [[mark,sally],[sally,mark]]){
    const path=findPath(from,to,w.colliders)
    assert.ok(path&&path.length>5)
    const layers=[true]
    for(let d=0;d<path.at(-1).d;d+=.141){
      const p=along(d,path)
      if(layers.at(-1)!==!!p.under)layers.push(!!p.under)
      if(p.under)assert.ok(p.x<321||p.x>760)
    }
    assert.deepEqual(layers,[true,false,true])
  }
})
