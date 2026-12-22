import * as T from 'three'

// The Harbour Club, pictured in br-terrace on 2 July 2016. Work from
// the round end of the stores, on edge 15's axis towards the wharf.
// The real terrace has several steps. Keep only two covered by the
// photograph, away from the route to the arched doors and the shop row.
const tx=-.833786056634378,tz=.55208768484915,a=-Math.atan2(tz,tx)
const at=(s,t)=>[292.38+tx*s-tz*t,330.62+tz*s+tx*t]
const oak=0x946442,teak=0xa8764e,canvas=0x383d40,frame=0x302f2e
const side=[-1,1]

export function harbourTerrace(w){
  function box(s,y,t,b,h,d,m,tilt=0,pitch=0){
    const [x,z]=at(s,t)
    w.box(x,y,z,b,h,d,m,a,tilt,pitch)
  }
  function strut(b,c,r,material){
    const [x,y,z]=b,[u,v,q]=c
    const [X,Z]=at((x+u)*.5,(z+q)*.5)
    const direction=new T.Vector3(u-x,v-y,q-z)
    const g=new T.CylinderGeometry(r,r,direction.length(),6,1,true)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),direction.normalize()))
    w.mesh(g,material,X,(y+v)/2,Z,a)
  }
  function chair(s,y,t,sign){
    // Folding director's chair. The two diagonal trestles pivot in the
    // centre below the charcoal canvas, with a wood arm on either side.
    for(const k of side){
      const d=t+k*.233
      for(const h of side)box(s,y+.237,d+h*.022,.043,.628,.039,h>0?teak:oak,h*.723)
      const [x,z]=at(s,d+k*.044)
      w.ball(x,y+.237,z,.016,.016,.014,0xc2b078,6)
      box(s,y+.471,d,.474,.046,.05,teak)
      box(s+sign*.208,y+.659,d,.037,.426,.043,oak,-sign*.09)
      box(s-sign*.169,y+.576,d,.035,.184,.039,oak)
      box(s+.014*sign,y+.664,d,.467,.033,.062,teak)
      box(s+k*.205,y+.034,t,.036,.041,.534,oak)
    }
    box(s,y+.456,t,.419,.039,.441,canvas)
    box(s+sign*.228,y+.772,t,.028,.173,.492,canvas,-sign*.097)
  }
  function group(s,t,y){
    const b=1.876,d=1.178
    const [x,z]=at(s,t),first=w.colliders?.length
    // Each timber landing has its own riser. Bury the skirts into the
    // fall of the pavement, keeping only the occupied area solid.
    const low=Math.min(...side.flatMap(k=>side.map(l=>w.ground(...at(s+k*b/2,t+l*d/2)))))-.125
    box(s,(y+low)/2,t,b,y-low,d,0x272628)
    for(let j=-4;j<=4;j++)box(s,y+.008,t+j*d/9,b-.013,.019,d/9-.004,j%3?0x645751:0x736560)
    w.block(x,z,b,d,a)
    if(w.colliders?.length>first)w.colliders[first].liesseTable=true
    box(s,y+.048,t,.466,.059,.403,frame)
    box(s,y+.402,t,.086,.683,.086,frame)
    box(s,y+.716,t,.456,.041,.423,frame)
    box(s,y+.767,t,.754,.061,.716,oak)
    for(let j=-2;j<=2;j++)box(s,y+.797,t+j*.14,.745,.013,.136,j%2?teak:0xa16f46)
    for(const k of side)chair(s+k*.614,y+.016,t+k*.051,k)
  }
  const s=.293,t=2.386
  group(s,t,-39.491)
  group(s+1.883,t,-39.626)
  // One ivory parasol on the upper step. Its pole is set behind the
  // table rather than through the path to the rounded end entrance.
  const high=-39.491+2.618,span=1.098,pole=t-.463
  strut([s,-39.49,pole],[s,high+.074,pole],.025,0xb2afa5)
  const [x,z]=at(s,pole)
  w.cyl(x,high+.067,z,.032,.053,.082,0xe1ded3,9)
  const points=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]]
  const v=[],i=[]
  for(let j=0;j<8;j++){
    const [u,d]=points[j],h=high-(j%2?.189:.244)
    v.push(u*span,h-high,d*span)
    i.push(8,(j+1)%8,j,8,j,(j+1)%8)
    strut([s,high-.052,pole],[s+u*span,h-.019,pole+d*span],.011,0xb1ac9c)
    strut([s,high-.306,pole],[s+u*.531,h+.058,pole+d*.531],.009,0xaba495)
  }
  v.push(0,0,0)
  const shade=new T.BufferGeometry()
  shade.setAttribute('position',new T.Float32BufferAttribute(v,3))
  shade.setIndex(i)
  // Keep the two sides distinct so the normals don't cancel.
  const flat=shade.toNonIndexed()
  flat.computeVertexNormals()
  w.mesh(flat,0xe8e4d7,x,high,z,a)
}
