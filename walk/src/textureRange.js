import {streetPhotos} from './streetPhotos.js'

// The two ends of the walk use distinct sets of large street photographs.
// Keep the original texture for a close approach, and a small copy for views
// along the street. All relief meshes and the album still share one source.
// Check actual mesh bounds because a detail may appear in several blocks.
export function textureRange(w){
  const sources=new Map()
  for(const {key} of streetPhotos){
    const map=w.mats[key]?.map
    if(!map?.image||Math.max(map.image.width,map.image.height)<1536)continue
    sources.set(map,{map,full:map.image,small:null,regions:[],near:true})
  }
  for(const mesh of w.groups){
    const source=sources.get(mesh.material.map)
    if(source)source.regions.push(mesh.geometry.boundingSphere)
  }
  const records=Array.from(sources.values()).filter(s=>s.regions.length)
  let lastX=Infinity,lastZ=Infinity
  return function update({x,z}){
    if(Math.hypot(x-lastX,z-lastZ)<6)return
    lastX=x;lastZ=z
    for(const ref of records){
      const near=ref.regions.some(({center,radius})=>
        Math.hypot(x-center.x,z-center.z)<radius+(ref.near?167:128))
      if(near===ref.near)continue
      const {map,full}=ref
      if(!near&&!ref.small){
        const canvas=document.createElement('canvas')
        const k=768/Math.max(full.width,full.height)
        canvas.width=Math.max(1,Math.round(full.width*k))
        canvas.height=Math.max(1,Math.round(full.height*k))
        const ctx=canvas.getContext('2d')
        if(!ctx)continue
        ctx.imageSmoothingQuality='high'
        ctx.drawImage(full,0,0,canvas.width,canvas.height)
        ref.small=canvas
      }
      // Resizing an uploaded texture requires reallocating the GPU object.
      // Preserve the Texture instance used by cloned materials and uniforms.
      map.dispose();map.image=near?full:ref.small;map.needsUpdate=true
      ref.near=near
    }
  }
}

