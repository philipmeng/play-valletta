import test from 'node:test'
import assert from 'node:assert/strict'
import {grandTour} from '../src/grandTour.js'
import {allowed,along,collision,dist,ground,length,move,route,squareExit} from '../src/route.js'
import {districtColliders} from './district.js'

const {path,stops}=grandTour
const end=path.at(-1).d

test('the extended walk preserves the City Gate approach and the final approach to the noon gun',()=>{
  assert.ok(end>2600&&end<3100)
  assert.deepEqual(path[0],along(0))
  assert.equal(dist(path.at(-1),along(length)),0)
  for(let d=0;d<=route[6].d;d+=.25)assert.ok(dist(along(d),along(d,path))<1e-7)
  for(let d=squareExit;d<=length;d+=.25)assert.ok(dist(along(d),along(end-length+d,path))<1e-7)
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i]
    assert.ok(b.d>a.d&&Math.abs(b.d-a.d-dist(a,b))<1e-8)
  }
})

test('landmark glances are ordered, captioned and framed from within the walk',()=>{
  assert.equal(stops[0].d,0)
  assert.equal(stops.at(-1).d,end)
  assert.ok(stops.length>=20&&stops.length<=30)
  assert.equal(new Set(stops.map(s=>s.title)).size,stops.length)
  for(const [i,s] of stops.entries()){
    assert.ok(!i||s.d>stops[i-1].d,s.title)
    assert.ok(s.note?.endsWith('.')&&s.note.length>20,s.title)
    assert.ok(s.aim?.length===3&&s.aim.every(Number.isFinite),s.title)
    const eye=along(s.d,path),[x,z,h]=s.aim
    const distance=dist(eye,{x,z})
    const elevation=Math.atan2(ground(x,z)+h-ground(eye.x,eye.z)-1.68,distance)
    assert.ok(distance>3&&distance<45&&Math.abs(elevation)<.9,s.title)
  }
  let previous=-1
  for(const title of ['City Gate','St John’s Co-Cathedral','National Library','St George’s Square',
    'Grandmaster’s Palace','Sette Giugno','Fort St Elmo','Lower Barrakka Gardens','Valletta Food Market',
    'Castille Square','Upper Barrakka Gardens','Grand Harbour']){
    const i=stops.findIndex(s=>s.title===title)
    assert.ok(i>previous,title)
    previous=i
  }
})

test('the continuous grand tour clears the full district in both directions at 20 cm intervals',()=>{
  const items=districtColliders()
  for(const direction of [1,-1]){
    const player=along(direction===1?0:end,path)
    for(let i=0;i<=Math.ceil(end/.2);i++){
      const q=along(direction===1?i*.2:end-i*.2,path)
      const where=q.d.toFixed(2)+' m at ('+q.x.toFixed(2)+', '+q.z.toFixed(2)+')'
      assert.ok(allowed(q),where)
      assert.equal(collision(q,items),null,where)
      assert.ok(Math.abs(ground(q.x,q.z)-ground(player.x,player.z))<.16,where)
      move(player,q.x-player.x,q.z-player.z,items)
      assert.ok(dist(player,q)<1e-6,where)
    }
  }
})
