import {test} from 'node:test'
import assert from 'node:assert/strict'
import {textureBatch} from '../src/textureBatch.js'

test('a failed street photo retries once without replacing shared textures or exceeding the decode limit',async()=>{
  let active=0,peak=0
  const reads=[],fits=[]
  const batch=textureBatch({async loadAsync(url){
    reads.push(url)
    peak=Math.max(++active,peak)
    await Promise.resolve()
    active--
    if(url==='door'&&reads.length<4)throw Error('interrupted')
    return {url}
  }})
  const keys=['door','gallery','stone','crest','plaque']
  const maps=keys.map(key=>batch.load(key,t=>fits.push(t)))
  const results=await batch.start(2)
  assert.ok(results.every(r=>r.status==='fulfilled'))
  assert.deepEqual(reads,[...keys,'door'])
  assert.equal(peak,2)
  assert.equal(fits.length,keys.length)
  for(const [i,map]of maps.entries()){
    assert.equal(map.image.url,keys[i])
    assert.ok(fits.includes(map)&&map.version===1)
  }
})

test('a permanently missing photograph stops startup and identifies the failed file',async()=>{
  let attempts=0
  const batch=textureBatch({async loadAsync(){attempts++;throw Error('missing')}})
  batch.load('./missing.jpg',()=>assert.fail('cannot crop a missing photo'))
  const [result]=await batch.start(5)
  assert.equal(attempts,2)
  assert.equal(result.status,'rejected')
  assert.match(result.reason.message,/Material missing: \.\/missing\.jpg/)
})
