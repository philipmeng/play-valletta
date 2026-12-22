import {ImageLoader,Texture} from 'three'
import {textureBatch} from './textureBatch.js'

// The atlas always covers the whole city. Only nearby façades need a second
// request. Keep the Texture identity used by cloned materials and uniforms.
export function webTextures(manifest,mobile,loader=new ImageLoader()){
  const batch=textureBatch(loader),tiles=[]
  function loadKey(key,fit,region){
    const file=manifest.files[key]
    if(!file)throw new Error('Material missing: '+key)
    if(file.tile===undefined)return batch.load('./'+file.file,fit)
    const map=new Texture()
    if(region){
      const [u,v,b,h]=region
      map.repeat.set(1/b,1/h)
      map.offset.set(-u/b,(v+h-1)/h)
    }
    tiles.push({map,file})
    return map
  }
  function start(limit){
    batch.load('./'+manifest.atlas,atlas=>{
      const {size,cols}=manifest
      for(const tile of tiles){
        const {map,file:{tile:i}}=tile
        const canvas=document.createElement('canvas')
        canvas.width=canvas.height=size
        const ctx=canvas.getContext('2d')
        if(!ctx)throw new Error('Preview canvas unavailable')
        ctx.drawImage(atlas.image,i%cols*size,Math.floor(i/cols)*size,size,size,0,0,size,size)
        tile.preview=map.image=canvas
        map.needsUpdate=true
      }
    })
    return batch.start(limit)
  }
  function stream(world){
    const byMap=new Map(tiles.map(t=>[t.map,{...t,regions:[]}]))
    for(const mesh of world.groups){
      const ref=byMap.get(mesh.material.map)
      if(ref)ref.regions.push(mesh.geometry.boundingSphere)
    }
    // Sampled by shaders as well as regular mesh materials.
    const records=[...byMap.values()].filter(t=>t.regions.length)
    return detailStream(records,mobile,url=>loader.loadAsync('./'+url))
  }
  return {loadKey,start,stream}
}

export function detailStream(records,mobile,fetchImage){
  const small=mobile||globalThis.navigator?.connection?.saveData
  const limit=small?14:32,workers=small?2:4,reach=small?36:54
  let x0=Infinity,z0=Infinity,pending=[],busy=0,retry=Infinity
  function swap(t,image){
    if(t.map.image===image)return
    t.map.dispose()
    t.map.image=image
    t.map.needsUpdate=true
  }
  function pump(){
    while(busy<workers&&pending.length){
      const t=pending.shift()
      if(t.loading||!t.wanted||t.map.image!==t.preview)continue
      busy++
      t.loading=true
      fetchImage(t.file.detail??t.file.file).then(image=>{
        // A player can teleport across the city from the map mid-request.
        if(t.wanted)swap(t,image)
        t.again=0
      }).catch(()=>{
        // Leave the low-resolution texture visible until the next attempt.
        t.again=performance.now()+30000
        retry=Math.min(retry,t.again)
      }).finally(()=>{busy--;t.loading=false;pump()})
    }
  }
  return function update({x,z}){
    const now=performance.now()
    if(Math.hypot(x-x0,z-z0)<3&&now<retry)return
    x0=x;z0=z;retry=Infinity
    const nearby=[]
    for(const t of records){
      let d=Infinity
      for(const {center,radius} of t.regions){
        d=Math.min(d,Math.hypot(x-center.x,z-center.z)-radius)
      }
      // Keep already loaded images a little longer at a district boundary.
      t.distance=d-(t.map.image===t.preview?0:9)
      t.wanted=false
      if(t.distance<reach)nearby.push(t)
    }
    pending=nearby.sort((a,b)=>a.distance-b.distance).slice(0,limit)
    for(const t of pending)t.wanted=true
    for(const t of records)if(!t.wanted)swap(t,t.preview)
    pending=pending.filter(t=>{
      if(!(t.again>now))return true
      retry=Math.min(retry,t.again)
      return false
    })
    pump()
  }
}
