import {ImageLoader,Texture} from 'three'

// Keep the same Texture objects throughout the build. Shop surfaces, glass
// and paving share them before their full-resolution sources have arrived.
// Limit simultaneous decodes, especially for an offline walk with hundreds
// of local blob URLs. Retry a transient read once, after other queued images.
export function textureBatch(loader=new ImageLoader()){
  const pending=[]
  function load(url,fit){
    const texture=new Texture()
    pending.push({url,texture,fit})
    return texture
  }
  async function worker(){
    while(pending.length){
      const job=pending.shift()
      const {texture,url,fit}=job
      try{
        texture.image=await loader.loadAsync(url)
      }catch(cause){
        if(job.retried)throw new Error('Material missing: '+url,{cause})
        job.retried=true
        pending.push(job)
        continue
      }
      texture.needsUpdate=true
      fit(texture)
    }
  }
  // A read can fail while the renderer is still constructing the city.
  // Capture failures immediately so the loading screen can report them.
  const start=limit=>Promise.allSettled(Array.from({length:Math.min(pending.length,limit)},worker))
  return {load,start}
}
