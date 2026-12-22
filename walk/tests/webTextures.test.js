import {test} from 'node:test'
import assert from 'node:assert/strict'
import {setImmediate as settle} from 'node:timers/promises'
import {Texture} from 'three'
import {detailStream} from '../src/webTextures.js'

const origin={x:0,z:0}
const region=(x,z=0,radius=0)=>({center:{x,z},radius})
function tile(name,...regions){
  const preview={src:name+'.preview'}
  return {preview,map:new Texture(preview),regions,file:{detail:name+'.webp',file:name+'.jpg'}}
}

// Hold requests open across frames, then complete them in a chosen order.
// One event-loop turn drains the stream's promise handlers and worker refill.
function network(){
  const requests=[],active=new Map()
  let peak=0
  function fetchImage(url){
    assert.ok(!active.has(url),'duplicate request for '+url)
    requests.push(url)
    const promise=new Promise((resolve,reject)=>active.set(url,{resolve,reject}))
    peak=Math.max(peak,active.size)
    return promise
  }
  async function finish(url,failed=false){
    const job=active.get(url)
    assert.ok(job,'no outstanding request for '+url)
    active.delete(url)
    if(failed)job.reject(new Error('offline'))
    else job.resolve({src:url})
    await settle()
  }
  return {fetchImage,finish,requests,active,get peak(){return peak}}
}

for(const [mode,workers,limit,reach] of [
  ['desktop',4,32,54],['mobile',2,14,36],['data saver',2,14,36]
]){
  test(mode+' prioritises the nearest visible regions and bounds detail downloads',async t=>{
    if(mode==='data saver'){
      const previous=Object.getOwnPropertyDescriptor(globalThis,'navigator')
      Object.defineProperty(globalThis,'navigator',{configurable:true,value:{connection:{saveData:true}}})
      t.after(()=>{
        if(previous)Object.defineProperty(globalThis,'navigator',previous)
        else delete globalThis.navigator
      })
    }
    const net=network()
    const tiles=Array.from({length:limit+5},(_,i)=>tile('tile-'+i,region(i+1)))
    // A material on multiple buildings is ranked by its nearest surface.
    tiles[0].regions=[region(300),region(0,reach+1,reach)]
    const update=detailStream([...tiles].reverse(),mode==='mobile',net.fetchImage)
    update(origin)
    const chosen=tiles.slice(0,limit).map(t=>t.file.detail)
    assert.deepEqual(net.requests,chosen.slice(0,workers))
    for(const url of chosen)await net.finish(url)
    assert.equal(net.peak,workers)
    assert.deepEqual(net.requests,chosen)
    assert.equal(net.active.size,0)
    assert.deepEqual(tiles.map(t=>t.map.image.src),tiles.map((t,i)=>i<limit?t.file.detail:t.preview.src))

    // With no competing tiles the reach alone determines eligibility.
    const edge=tile('edge',region(0,reach+4,5))
    const outside=tile('outside',region(0,reach))
    const boundary=detailStream([outside,edge],mode==='mobile',net.fetchImage)
    boundary(origin)
    assert.deepEqual([...net.active.keys()],[edge.file.detail])
    await net.finish(edge.file.detail)
    assert.equal(outside.map.image,outside.preview)
  })
}

test('teleport discards the old queue and stale replies without oversubscribing the workers',async()=>{
  const net=network()
  const before=[0,1,2,3].map(i=>tile('old-'+i,region(i)))
  const after=[0,1,2].map(i=>tile('new-'+i,region(400+i,-70)))
  const update=detailStream([...before,...after],true,net.fetchImage)
  update(origin)
  update({x:400,z:-70})
  assert.deepEqual(net.requests,['old-0.webp','old-1.webp'])
  await net.finish('old-1.webp')
  await net.finish('new-0.webp')
  update({x:404,z:-70})
  await net.finish('old-0.webp')
  await net.finish('new-2.webp')
  await net.finish('new-1.webp')
  assert.deepEqual(net.requests,['old-0.webp','old-1.webp','new-0.webp','new-1.webp','new-2.webp'])
  assert.equal(net.peak,2)
  for(const t of before){
    assert.equal(t.map.image,t.preview)
    assert.equal(t.map.version,0)
  }
  for(const t of after)assert.equal(t.map.image.src,t.file.detail)
})

test('failed detail keeps the atlas, frees a slot and retries after 30 seconds even while stationary',async t=>{
  let now=1000
  t.mock.method(performance,'now',()=>now)
  const net=network(),first=tile('first',region(0)),other=tile('other',region(1)),last=tile('last',region(2))
  delete first.file.detail
  const update=detailStream([first,other,last],true,net.fetchImage)
  update(origin)
  await net.finish('first.jpg',true)
  assert.deepEqual(net.requests,['first.jpg','other.webp','last.webp'])
  assert.equal(first.map.image,first.preview)
  assert.equal(first.map.version,0)
  await net.finish('last.webp')
  await net.finish('other.webp')
  now+=10000
  const stop={x:4,z:0}
  update(stop)
  now+=19999
  update(stop)
  assert.equal(net.requests.length,3)
  now++
  update(stop)
  await net.finish('first.jpg')
  assert.equal(first.map.image.src,'first.jpg')
  assert.equal(first.map.version,1)
  assert.equal(net.peak,2)
})

test('crossing the fringe keeps warm detail, then restores the preview on the same texture',async()=>{
  const net=network(),t=tile('facade',region(0)),shared=t.map
  const update=detailStream([t],false,net.fetchImage)
  let disposals=0
  shared.addEventListener('dispose',()=>disposals++)
  update(origin)
  await net.finish(t.file.detail)
  const full=shared.image
  assert.equal(full.src,t.file.detail)
  update({x:60,z:0})
  assert.equal(shared.image,full)
  update({x:64,z:0})
  assert.equal(shared.image,t.preview)
  assert.equal(t.map,shared)
  assert.equal(disposals,2)
  assert.equal(shared.version,2)
  update({x:56,z:0})
  assert.equal(net.requests.length,1)
  update({x:52,z:0})
  await net.finish(t.file.detail)
  assert.equal(shared.version,3)
  assert.equal(shared.image.src,t.file.detail)
})
