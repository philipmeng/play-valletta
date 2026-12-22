import * as T from 'three'
import {webGeometry} from './webGeometry.js'

// A sparse shell can reference a few hundred vertices in a neighbourhood
// with tens of thousands. Upload just the referenced vertices when the
// combined attribute and index size falls below a quarter of the shared
// version. Copy raw components, retaining the exact packed normal and RGB.
function sparseShell(full,keep,work){
  const total=full.attributes.position.count
  if(total<512)return
  const attrs=Object.entries(full.attributes)
  let stride=0
  for(const [,a] of attrs){
    if(a.isInterleavedBufferAttribute||a.count!==total||!a.array)return
    stride+=a.itemSize*a.array.BYTES_PER_ELEMENT
  }
  if(work.remap.length<total){
    work.remap=new Uint32Array(total)
    work.sources=new Uint32Array(Math.ceil(total/4))
  }else work.remap.fill(0,0,total)
  const {remap,sources}=work
  let count=0,wide=false
  for(let i=0;i<keep.length;i++){
    const old=keep[i]
    if(!remap[old]){
      sources[count]=old
      if(old>=65535)wide=true
      remap[old]=++count
      if(count*4>=total)return
    }
  }
  const Index=count>65535?Uint32Array:Uint16Array
  const bytes=count*stride+keep.length*Index.BYTES_PER_ELEMENT
  if(bytes*4>=total*stride+keep.length*(wide?4:2))return
  const shell=new T.BufferGeometry(),index=new Index(keep.length)
  for(let i=0;i<keep.length;i++)index[i]=remap[keep[i]]-1
  shell.setIndex(new T.BufferAttribute(index,1))
  for(const [name,a] of attrs){
    const src=a.array,n=a.itemSize,dst=new src.constructor(count*n)
    for(let i=0;i<count;i++){
      const offset=sources[i]*n
      for(let j=0;j<n;j++)dst[i*n+j]=src[offset+j]
    }
    const attribute=new T.BufferAttribute(dst,n,a.normalized)
    attribute.gpuType=a.gpuType
    shell.setAttribute(name,attribute)
  }
  shell.boundingSphere=full.boundingSphere
  return shell
}

// Both paths select precisely the same silhouette, vaults, parapets and
// openings. Desktop and denser batches share the original vertex storage.
function distantMasonry(full,work){
  const index=full.index.array,v=full.attributes.position.array
  if(index.length<480)return full
  const keep=[]
  for(let k=0;k<index.length;k+=3){
    const a=3*index[k],b=3*index[k+1],c=3*index[k+2]
    const x=v[b]-v[a],y=v[b+1]-v[a+1],z=v[b+2]-v[a+2]
    const r=v[c]-v[a],s=v[c+1]-v[a+1],t=v[c+2]-v[a+2]
    const u=y*t-z*s,h=z*r-x*t,w=x*s-y*r
    // Keep long narrow courses as well as broad wall faces.
    if(u*u+h*h+w*w>.0196||x*x+y*y+z*z>6.25||r*r+s*s+t*t>6.25)
      keep.push(index[k],index[k+1],index[k+2])
  }
  if(keep.length>index.length*.78)return full
  if(!keep.length)return null
  if(work){
    const small=sparseShell(full,keep,work)
    if(small)return small
  }
  const shell=new T.BufferGeometry()
  for(const [name,attr] of Object.entries(full.attributes))shell.setAttribute(name,attr)
  shell.setIndex(keep)
  shell.boundingSphere=full.boundingSphere
  return shell
}

export function sceneRange(w,web=false){
  const masonry=new Set(['stone','light','dark','rough','iron','street','paving','wood','glass'].map(k=>w.mats[k]))
  masonry.add(w.mats.flat)
  const cells=[]
  const work=web?{remap:new Uint32Array(0)}:null
  for(const m of w.groups){
    // Dynamic gates, animated landmarks and seasonal shop states can
    // control their own visibility. Only manage fixed neighbourhood batches.
    if(m.parent!==w.scene||!m.visible||m.isInstancedMesh||m.name||m.matrixAutoUpdate)continue
    const full=m.geometry,{center,radius}=full.boundingSphere
    if(radius>127)continue
    // Large opaque batches with custom finishes include the church domes.
    // Preserve their skyline. Filtering a dome by triangle area would punch
    // holes in its curved surface, so only simplify the usual wall batches.
    const wall=masonry.has(m.material)
    if(!wall&&!m.material.transparent&&radius>9)continue
    const limit=wall?237:m.material.transparent?166:275
    cells.push({m,x:center.x,z:center.z,full,wall,limit:limit+radius,far:false})
  }
  let px=Infinity,pz=Infinity
  function update({x,z}){
    if(Math.abs(x-px)+Math.abs(z-pz)<7)return
    px=x;pz=z
    for(const cell of cells){
      const {m,limit,full}=cell
      const dx=x-cell.x,dz=z-cell.z
      const far=dx*dx+dz*dz>(limit+(cell.far?-18:0))**2
      if(far===cell.far)continue
      cell.far=far
      if(far&&cell.wall&&cell.proxy===undefined)cell.proxy=distantMasonry(full,work)
      m.visible=!far||!!cell.proxy
      if(m.visible){
        const next=far?cell.proxy:full
        // Only a separately packed shell owns independent GPU attributes.
        // Dispose its inactive buffers on a switch. The CPU arrays stay
        // cached, so returning to the district needs no reconstruction.
        if(web&&cell.proxy&&cell.proxy.attributes.position!==full.attributes.position)m.geometry.dispose()
        m.geometry=next
      }
    }
  }
  if(!web)return update
  const cull=webGeometry(w)
  return (position,shadows,camera)=>cull(position,update,shadows,camera)
}
