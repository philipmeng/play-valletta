import {test} from 'node:test'
import assert from 'node:assert/strict'
import {webTextures} from '../src/webTextures.js'
import {setImmediate as settle} from 'node:timers/promises'

test('the atlas leads the queue and an unsupported or broken normal map keeps its full WebP fallback',async()=>{
  const prior=globalThis.document
  try{
    const reads=[],pictures=[]
    globalThis.document={createElement(tag){
      if(tag==='source')return {}
      if(tag==='picture')return {append(source,img){img.source=source}}
      assert.equal(tag,'img')
      return {set src(webp){
        const {type,srcset}=this.source
        pictures.push({type,srcset,webp})
        if(srcset==='./broken.avif')this.onerror(new Error('decode'))
        else{
          this.currentSrc=srcset==='./supported.avif'?srcset:webp
          this.onload()
        }
      }}
    }}
    const keys=['supported','unsupported','broken']
    const files=Object.fromEntries(keys.map(k=>[k,{file:k+'.webp',avif:k+'.avif'}]))
    const manifest={atlas:'sheet.webp',cols:1,size:128,files}
    const batch=webTextures(manifest,true,{async loadAsync(url){
      reads.push(url)
      return {currentSrc:url}
    }})
    const fitted=[]
    const maps=keys.map(k=>batch.loadKey(k,t=>fitted.push(t)))
    assert.ok((await batch.start(1)).every(r=>r.status==='fulfilled'))
    assert.deepEqual(reads,['./sheet.webp','./broken.webp'])
    assert.deepEqual(pictures,keys.map(k=>({type:'image/avif',srcset:'./'+k+'.avif',webp:'./'+k+'.webp'})))
    assert.deepEqual(maps.map(t=>t.image.currentSrc),['./supported.avif','./unsupported.webp','./broken.webp'])
    assert.deepEqual(fitted,maps)
    assert.equal(manifest.atlasImage.currentSrc,'./sheet.webp')
  }finally{
    if(prior===undefined)delete globalThis.document
    else globalThis.document=prior
  }
})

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
