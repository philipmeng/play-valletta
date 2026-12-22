import * as T from 'three'
import {webGeometry} from './webGeometry.js'

// Keep the actual silhouette, vaults, parapets and street openings at every
// distance. A far version of a masonry batch shares its attributes and just
// indexes the larger surfaces. There is no second copy of the city vertices.
function distantMasonry(full){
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
      if(far&&cell.wall&&cell.proxy===undefined)cell.proxy=distantMasonry(full)
      m.visible=!far||!!cell.proxy
      if(m.visible)m.geometry=far?cell.proxy:full
    }
  }
  if(!web)return update
  const cull=webGeometry(w)
  return position=>cull(position,update)
}
