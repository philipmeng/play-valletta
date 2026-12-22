import {test} from 'node:test'
import assert from 'node:assert/strict'
import {webTextures} from '../src/webTextures.js'
import {setImmediate as settle} from 'node:timers/promises'

test('preview tiles share one upload surface and restore their own crop after a detail is evicted',async()=>{
  const prior=globalThis.document
  const atlas={},detail={},draws=[]
  let canvases=0
  globalThis.document={createElement(){
    canvases++
    return {getContext:()=>({drawImage:(...args)=>draws.push(args)})}
  }}
  try{
    const manifest={atlas:'sheet',size:128,cols:4,files:{a:{tile:6,file:'a.webp'},b:{tile:3,file:'b.webp'}}}
    const batch=webTextures(manifest,true,{loadAsync:async url=>url==='./sheet'?atlas:detail})
    const a=batch.loadKey('a'),b=batch.loadKey('b')
    await batch.start(3)
    assert.equal(manifest.atlasImage,atlas)
    const update=batch.stream({groups:[{material:{map:a},geometry:{boundingSphere:{center:{x:0,z:0},radius:1}}}]})
    assert.equal(canvases,0)
    const surface=a.image
    assert.deepEqual(draws.at(-1).slice(0,5),[atlas,256,128,128,128])
    assert.equal(b.image,surface)
    assert.deepEqual(draws.at(-1).slice(0,5),[atlas,384,0,128,128])
    update({x:0,z:0});await settle()
    assert.equal(a.image,detail)
    update({x:90,z:0})
    assert.equal(a.image,surface)
    assert.deepEqual(draws.at(-1).slice(0,5),[atlas,256,128,128,128])
    assert.equal(canvases,1)
  }finally{
    if(prior===undefined)delete globalThis.document
    else globalThis.document=prior
  }
})
