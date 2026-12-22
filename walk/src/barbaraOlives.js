import {sprigs} from './gardens.js'
import {streetTrees} from './lowerBarrakka.js'
import {curtainZ} from './barrieraGrade.js'

// Read west to east from RaBoe 294 and 295. The two photos overlap
// around the white bow and the navy gallery. Count those trees only once.
// The trunk stations are interpolated, not individually surveyed.
// [east, distance in from the parapet, height to main fork tips, spread]
const olives=[
  [381.94,1.43,4.95,1.96],[388.73,1.39,5.44,2.25],[395.42,1.46,5.82,2.18],
  [405.67,1.37,5.28,1.96],[411.85,1.45,5.07,1.89],[418.17,1.41,4.65,1.81],
  [424.57,1.42,5.14,2.17],[431.27,1.35,4.11,1.59],[438.73,1.38,5.52,2.38],
  [445.42,1.44,5.21,1.83],[451.82,1.39,4.94,1.93],
  [456.94,1.41,3.81,1.45],[463.01,1.38,4.78,1.96],
  [487.32,1.44,4.66,1.64],[497.97,1.47,5.18,1.94],[505.38,1.41,5.24,1.96],
  [515.82,1.37,3.94,1.36],[522.34,1.42,4.34,1.54],[529.71,1.39,5.46,2.24],
  [545.03,1.43,4.25,1.63]
]

export function barbaraOlives(w){
  // One set of leaf cards and a single tree builder for the row. Move
  // each root up to its own ground level while keeping the taper, lean
  // and branching angles from the Barrakka trees.
  let y=0,seed=8453
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  const stem=sprigs({mesh(g,m,...pose){
    m.name='St Barbara • olive foliage'
    m.color.setRGB(.92,.78,1.64)
    w.mesh(g,m,...pose)
  }},random)
  const trunks={
    cyl(x,h,z,...rest){w.cyl(x,h+y,z,...rest)},
    block(x,z,b,d){
      const n=w.colliders?.length
      w.block(x,z,b,d)
      if(w.colliders?.length>n)w.colliders[n].barbaraOlive=true
    }
  }
  function spray(x,h,z,b,t,variant,...rotation){
    // Keep pale outer leaves loose and clear of heads on the footway.
    stem(x,y+Math.max(h,2.31+t*.434),z,b*.94,t*.85,variant,...rotation)
  }
  const {tree}=streetTrees(trunks,0,spray,random)
  for(const [x,offset,h,r]of olives){
    const z=curtainZ(x)-offset,a=-Math.atan(curtainZ(x+.5)-curtainZ(x-.5))
    y=w.ground(x,z)
    // Low cut-stone collars and exposed soil, flush enough to step over.
    const dx=.523*Math.cos(a),dz=-.523*Math.sin(a)
    w.box(x,y+.008,z,.992,.055,.979,0x645444,a)
    for(const side of [-1,1]){
      w.box(x+side*dx,y+.021,z+side*dz,.091,.091,1.14,'stone',a)
      w.box(x-side*dz,y+.021,z+side*dx,.961,.091,.088,'stone',a)
    }
    tree(x,z,h,r,h>4.33)
  }
}
