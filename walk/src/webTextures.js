import {ImageLoader,Source,Texture} from 'three'
import {textureBatch} from './textureBatch.js'

// WebGL reads Source.data synchronously when a texture is uploaded. Crop
// just that tile into a shared scratch surface at upload time. Unlike sampling
// the full atlas directly, this keeps each tile's mip levels and clamp edges
// isolated. The source stays valid across loss and restoration of a GL context.
export function atlasReader(manifest){
  const {size,cols}=manifest
  let canvas,ctx,last=-1
  return index=>{
    if(!manifest.atlasImage)return null
    if(!canvas){
      canvas=document.createElement('canvas')
      canvas.width=canvas.height=size
      ctx=canvas.getContext('2d',{alpha:false})
      if(!ctx)throw new Error('Preview canvas unavailable')
    }
    if(index!==last){
      ctx.drawImage(manifest.atlasImage,index%cols*size,Math.floor(index/cols)*size,size,size,0,0,size,size)
      last=index
    }
    return canvas
  }
}
class TileSource extends Source {
  constructor(read,index){
    super(null)
    this.read=read
    this.index=index
  }
  get data(){return this.detail??this.read(this.index)}
  set data(image){this.detail=image}
}

// Native source selection avoids probing formats or downloading both maps.
// Keep the detached picture intact while the texture owns its image. Removing
// the selected source could make the browser fetch the fallback as well.
function normalImage(avif,webp){
  return new Promise((resolve,reject)=>{
    const picture=document.createElement('picture'),source=document.createElement('source')
    const img=document.createElement('img')
    source.type='image/avif'
    source.srcset=avif
    img.onload=()=>resolve(img)
    img.onerror=reject
    picture.append(source,img)
    img.src=webp
  })
}

// The atlas always covers the whole city. Only nearby façades need a second
// request. Keep the Texture identity used by cloned materials and uniforms.
// All media are same-origin. Use the same request mode as CSS, album images
// and image preload links so the browser can reuse in-flight requests.
export function webTextures(manifest,mobile,loader=new ImageLoader().setCrossOrigin(undefined)){
  const tiles=[],read=atlasReader(manifest),alternates=new Map()
  const batch=textureBatch({loadAsync(url){
    const avif=alternates.get(url)
    if(!avif)return loader.loadAsync(url)
    // A network or decoder error retries once with the original WebP.
    alternates.delete(url)
    return normalImage(avif,url)
  }})
  // Don't queue the largest, city-wide asset behind every shared map.
  batch.load('./'+manifest.atlas,atlas=>{
    manifest.atlasImage=atlas.image
    for(const {map} of tiles)map.needsUpdate=true
  })
  function loadKey(key,fit,region){
    const file=manifest.files[key]
    if(!file)throw new Error('Material missing: '+key)
    if(file.avif)alternates.set('./'+file.file,'./'+file.avif)
    if(file.tile===undefined)return batch.load('./'+file.file,fit)
    const map=new Texture()
    map.source=new TileSource(read,file.tile)
    if(region){
      const [u,v,b,h]=region
      map.repeat.set(1/b,1/h)
      map.offset.set(-u/b,(v+h-1)/h)
    }
    tiles.push({map,file,preview:null})
    return map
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
  return {loadKey,start:batch.start,stream}
}

export function detailStream(records,mobile,fetchImage){
  const small=mobile||globalThis.navigator?.connection?.saveData
  const limit=small?14:32,workers=small?2:4,reach=small?36:54
  let x0=Infinity,z0=Infinity,pending=[],busy=0,retry=Infinity
  // Don't sample the preview canvas while deciding which textures to load.
  for(const t of records)t.current=t.preview
  function swap(t,image){
    if(t.current===image)return
    t.current=image
    t.map.dispose()
    t.map.image=image
    t.map.needsUpdate=true
  }
  function pump(){
    while(busy<workers&&pending.length){
      const t=pending.shift()
      if(t.loading||!t.wanted||t.current!==t.preview)continue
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
      t.distance=d-(t.current===t.preview?0:9)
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
