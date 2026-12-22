import * as T from 'three'
import { World } from '../src/world.js'
import { buildGate } from '../src/gate.js'
import { buildStreet } from '../src/architecture.js'
import { buildCity } from '../src/city.js'
import { buildGardens } from '../src/gardens.js'

export function buildDistrict(keepGeometry,recordFrontage){
  // Keep the real builders and colliders. Only retain geometry when a test
  // needs to measure headroom, and then only around the area of interest.
  const oldDocument=globalThis.document, load=T.TextureLoader.prototype.load
  try{
    const ctx=new Proxy({},{get:()=>()=>ctx})
    globalThis.document={createElement:()=>({getContext:()=>ctx})}
    T.TextureLoader.prototype.load=()=>new T.Texture()
    const w=new World(new T.Scene())
    w.camera=new T.PerspectiveCamera()
    w.recordFrontage=recordFrontage
    if(keepGeometry){
      const add=w.add.bind(w)
      w.add=(g,m,x,y,z,...rest)=>{if(keepGeometry(x,z))add(g,m,x,y,z,...rest)}
    }else w.add=()=>{}
    for(const build of [buildGate,buildStreet,buildCity,buildGardens])build(w)
    if(keepGeometry)w.flush()
    return {colliders:w.colliders,groups:w.groups}
  }finally{
    T.TextureLoader.prototype.load=load
    if(oldDocument===undefined)delete globalThis.document
    else globalThis.document=oldDocument
  }
}

let colliders
export function districtColliders(){
  return colliders??=buildDistrict().colliders
}
