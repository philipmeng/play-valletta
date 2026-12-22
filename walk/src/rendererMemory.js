import {BufferAttribute,Object3D} from 'three'

const paving='Valletta · limestone paving and carriageways'

// Terrain normals are calculated across entire strips, then split into tile
// index lists. On a phone one visible tile would otherwise upload the whole
// strip. Repack after normal calculation, preserving shared edge values and
// triangle order bit for bit. Replace the attributes on the original geometry
// so the full-width buffers can be collected as soon as the strip is done.
export function packPaving(groups){
  let ids=new Uint16Array(0),used=new Uint16Array(0)
  for(const mesh of groups){
    if(mesh.name!==paving||!mesh.geometry?.index)continue
    const g=mesh.geometry,indices=g.index.array,length=g.attributes.position.count
    if(length>65535||!length)continue
    const attrs=Object.entries(g.attributes)
    if(attrs.some(([,a])=>a.count!==length||a.isInterleavedBufferAttribute||a.itemSize<2||a.itemSize>3))continue
    if(ids.length<length){
      ids=new Uint16Array(length)
      used=new Uint16Array(length)
    }
    let count=0
    for(let i=0;i<indices.length;i++){
      const id=indices[i]
      if(!ids[id]){
        used[count]=id
        ids[id]=++count
      }
      indices[i]=ids[id]-1
    }
    for(const [key,a] of attrs){
      const src=a.array,n=a.itemSize,dst=new src.constructor(n*count)
      for(let i=0,t=0;i<count;i++,t+=n){
        const k=used[i]*n
        dst[t]=src[k];dst[t+1]=src[k+1]
        if(n===3)dst[t+2]=src[k+2]
      }
      const packed=new BufferAttribute(dst,n,a.normalized)
      packed.gpuType=a.gpuType
      g.setAttribute(key,packed)
    }
    for(let i=0;i<count;i++)ids[used[i]]=0
  }
}

// The city root never moves. Automatic composition at the root marks every
// child dirty every frame, including thousands of fixed, world-space meshes.
// A moving child still updates normally, including the ferries which write
// their local matrices directly and set matrixWorldNeedsUpdate.
export function fixedCity(scene){
  scene.updateMatrixWorld(true)
  scene.matrixAutoUpdate=false
  for(const mesh of scene.children)if(mesh.name===paving)mesh.matrixAutoUpdate=false
}

// Keep the GPU copies of recently viewed buildings, including those drawn
// only into the sun's shadow map. Three can recreate their buffers directly
// from the original CPU arrays. Nothing about visibility or detail changes.
export function mobileResidency(w){
  const entries=[],seen=new Set(),shared=new Set()
  // Shared attributes need joint ownership. Exclude these and custom meshes
  // rather than accidentally invalidating a neighbour's vertex bindings.
  for(const mesh of w.groups){
    const g=mesh.geometry
    for(const a of [g.index,...Object.values(g.attributes)]){
      if(seen.has(a))shared.add(a)
      seen.add(a)
    }
  }
  let time=0,cursor=0
  const eye=w.camera.position,defaults=Object3D.prototype
  for(const mesh of w.groups){
    if(mesh.parent!==w.scene||mesh.isInstancedMesh||mesh.matrixAutoUpdate||(mesh.name&&mesh.name!==paving))continue
    if(mesh.onAfterRender!==defaults.onAfterRender||mesh.onAfterShadow!==defaults.onAfterShadow)continue
    const full=mesh.geometry
    if(!full.index||full.attributes.position.array.byteLength<8192||
      shared.has(full.index)||Object.values(full.attributes).some(a=>shared.has(a)))continue
    if(!full.boundingSphere)full.computeBoundingSphere()
    const record={mesh,full,proxy:null,x:0,z:0,at:0,resident:false}
    // A full mesh and the regular distant shell share vertex buffers but
    // own different indices/VAOs. The sparse shell is independent and
    // sceneRange already releases the inactive version at each transition.
    function drawn(){
      record.resident=true
      record.at=time
      record.x=eye.x
      record.z=eye.z
      if(mesh.geometry!==full)record.proxy=mesh.geometry
    }
    mesh.onAfterRender=mesh.onAfterShadow=drawn
    entries.push(record)
  }
  return function afterDraw(t){
    time=t
    // Avoid a city-wide sweep on the frame following a teleport. Don't evict
    // as a result of merely turning in place or pausing to study a façade.
    let releases=0
    const count=Math.min(80,entries.length)
    for(let i=0;i<count;i++){
      if(cursor===entries.length)cursor=0
      const row=entries[cursor++]
      if(!row.resident||t-row.at<10||(eye.x-row.x)**2+(eye.z-row.z)**2<32*32)continue
      const {mesh,full,proxy}=row
      // A building can disappear behind a street corner several times on
      // approach. Keep it until we are walking away from the last sighting.
      const {center:{x,z},radius}=full.boundingSphere
      const last=Math.sqrt((row.x-x)**2+(row.z-z)**2)
      if((eye.x-x)**2+(eye.z-z)**2<Math.max(last+16,radius+80)**2)continue
      // A switch can happen behind the camera. If an index-only proxy
      // was selected but never drawn, the near VAO still owns the buffers.
      if(mesh.geometry.attributes.position===full.attributes.position){
        full.dispose()
        if(proxy&&proxy.attributes.position===full.attributes.position)proxy.dispose()
      }else mesh.geometry.dispose()
      row.resident=false
      if(++releases===8)break
    }
  }
}
