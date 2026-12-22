import {gateFloor,bankReturn} from './forecourtPlan.js'
import {apron} from './evansCourt.js'
import {fossaStreets} from './fossaFlights.js'
import {basinCuts} from './basins.js'
import * as T from 'three'
import city from './peninsula.json' with {type:'json'}
import {ditchCuts} from './fortPlan.js'
import {gardenRim} from './coast.js'
import {roadHeight} from './route.js'

// The deck at City Gate, the Upper Barrakka terrace and the viaduct at
// St Elmo are separate meshes. Split at every coastline and ditch vertex,
// then at the lattice of the terrain survey. Neighbouring strips share
// heights even where the number of vertices on their two sides differs.
export function peninsulaFloor(w){
  const end=city.outline.findIndex(([x,z])=>x===40&&z===-112)
  const outline=[...city.outline.slice(0,end+1),[40,71.8],...bankReturn.slice(2,-2),[40,149.05],[40,235],[203,235]]
  const edges=[],rows=new Set()
  for(let j=-448;j<=422;j++)rows.add(j)
  // The change from pavement to the outer slope of the German Curtain
  // is sharper than the usual one-metre paving mesh can represent.
  for(let j=-337;j<=-298;j+=.25)rows.add(j)
  // Keep the two lips of the St Barbara retaining wall and the turn
  // in the Nix Mangiari stair separate from the pavement below.
  // The infirmary steps turn away from the pavement at a diagonal.
  for(let j=184;j<=224;j+=.5)rows.add(j)
  for(let j=276;j<=298;j+=.5)rows.add(j)
  for(let j=285;j<=296;j+=.25)rows.add(j)
  for(let j=329;j<=337;j+=.5)rows.add(j)
  for(let j=-83;j< -49;j+=.25)rows.add(j)
  // Resolve the narrow retaining walls and the mouths of the sally port.
  for(let j=-298;j<=-90;j+=.5)rows.add(j)
  for(let j=-188;j<=-165;j+=.25)rows.add(j)
  for(let j=-298;j<=-283;j+=.25)rows.add(j)
  for(const z of [220.35,221.71,225.4,226.58,228.63,239.13,241.3])rows.add(z)
  for(const ring of [outline,gateFloor,...ditchCuts,...basinCuts]){
    for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length]
      rows.add(z)
      if(z!==v)edges.push({low:Math.min(z,v),high:Math.max(z,v),at:t=>x+(u-x)*(t-z)/(v-z)})
    }
  }
  const cuts=Array.from(rows).sort((a,b)=>a-b)
  let cache=new Map(),p=[],uv=[],idx=[]
  function flush(){
    if(!idx.length)return
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(idx);g.computeVertexNormals()
    // Long east–west strips once submitted the entire peninsula at every
    // camera angle. Partition their triangles after computing normals, so
    // adjacent cells share lighting and there is no seam at the boundary.
    const tiles=new Map()
    for(let i=0;i<idx.length;i+=3){
      const key=Math.floor(p[3*idx[i]]/125)
      if(!tiles.has(key))tiles.set(key,[])
      tiles.get(key).push(idx[i],idx[i+1],idx[i+2])
    }
    const positions=g.attributes.position
    const point=new T.Vector3()
    for(const indices of tiles.values()){
      const tile=new T.BufferGeometry(),box=new T.Box3()
      for(const [name,attr] of Object.entries(g.attributes))tile.setAttribute(name,attr)
      tile.setIndex(indices)
      for(const id of indices)box.expandByPoint(point.fromBufferAttribute(positions,id))
      tile.boundingBox=box;tile.boundingSphere=box.getBoundingSphere(new T.Sphere())
      const mesh=new T.Mesh(tile,w.mats.paving)
      mesh.name='Valletta · limestone paving and carriageways'
      mesh.receiveShadow=true
      w.scene.add(mesh);w.groups.push(mesh)
    }
    cache=new Map();p=[];uv=[];idx=[]
  }
  function vertex(x,z){
    const code=Math.round(z*1e4)*2e7+Math.round(x*1e4)
    let v=cache.get(code)
    if(v!==undefined)return v
    v=p.length/3;cache.set(code,v)
    p.push(x,roadHeight(x,z),z);uv.push(x/3.65,-z/3.65)
    return v
  }
  function row(x,u,z){
    const ids=[vertex(x,z)]
    // Add a sample halfway along a cell only where an abrupt level change
    // would otherwise cut through the feet of a pedestrian.
    const add=next=>{
      const prev=ids.at(-1),left=p[prev*3],right=vertex(next,z)
      // Sample the high and low lips independently along the terrace edge.
      if(z>221&&z<245&&next>344&&left<362){
        const edge=351.86+(z-227)*.224
        for(const k of [Math.floor(left+.00001)+1,346.523,347.88,edge-.21,edge+.16,353.47].sort((a,b)=>a-b))
          if(k>left+.0001&&k<next-.0001)ids.push(vertex(k,z))
        ids.push(right)
        return
      }
      // Three flights on Battery and the adjoining steep turn into
      // Melita. Keep the terrain below the rounded nosings at landings.
      if((z>=244&&z<=264&&next>211&&left<315)||
         (z>=184&&z<=224&&next>931&&left<971)||
         (z>=276&&z<=298&&next>360&&left<561)||
        (z>=329&&z<=337&&next>282&&left<300)||
        (z>=-83&&z<=-49&&next>957&&left<1014)||
        (z>=-315&&z<=-273&&next>403&&left<492)||
        (z>=-318&&z<=-283&&next>287&&left<326)||
        (z>=-298&&z<=-90&&next>749&&left<831)||
        (z>=-337&&z<=-298&&next>645&&left<777)){
        for(let k=Math.floor(left*4+.00001)/4+.25;k<next-.0001;k+=.25)ids.push(vertex(k,z))
        return ids.push(right)
      }
      if(z>=-337&&z<=-298&&next>545&&left<641){
        for(let k=Math.floor(left*2+.00001)/2+.5;k<next-.0001;k+=.5)ids.push(vertex(k,z))
        ids.push(right)
        return
      }
      const centre=Math.floor(left+.00001)+1
      if(centre<next-.0001){
        const predicted=p[prev*3+1]+(p[right*3+1]-p[prev*3+1])*(centre-left)/(next-left)
        if(Math.abs(predicted-roadHeight(centre,z))>.03)ids.push(vertex(centre,z))
      }
      ids.push(right)
    }
    for(let i=Math.floor(x/2)*2+2;i<u-.0001;i+=2)add(i)
    if(u-x>.0001)add(u)
    return ids
  }
  for(let i=1;i<cuts.length;i++){
    const z=cuts[i-1],v=cuts[i],mid=(v+z)*.5
    const hit=edges.filter(e=>e.low<mid&&mid<e.high).sort((a,b)=>a.at(mid)-b.at(mid))
    for(let k=1;k<hit.length;k+=2){
      const l=hit[k-1],r=hit[k]
      const a=row(l.at(z),r.at(z),z),b=row(l.at(v),r.at(v),v)
      let s=0,t=0
      while(s<a.length-1||t<b.length-1){
        const A=a[s],B=b[t]
        if(s<a.length-1&&(t===b.length-1||p[3*a[s+1]]<=p[3*b[t+1]]))idx.push(A,B,a[++s])
        else idx.push(A,B,b[++t])
      }
    }
    if(p.length>117000)flush()
  }
  flush()
  straitFlights(w)
  fossaStreets(w)
  // The bridge threshold is splayed between the two parapets.
  w.box(1044.74,-18.697,41.155,2.9,.185,2.88,'light',.066)
  // The battery is above the seafront road. Its drop must read as masonry,
  // even where the coarse gridded terrain rounds off the cliff.
  for(let i=2;i<gardenRim.length;i++){
    const a=gardenRim[i],b=gardenRim[(i+1)%gardenRim.length]
    w.wall(...a,...b,-49.5,30.88,.62,'rough')
    w.wall(...a,...b,-19.86,.23,.85,'light')
  }
}

// Way 1026529104 records 46 treads. Way 698317640 gives the direction
// but no count, so use local falls for the second flight. The crossfall
// comes from the same ground function at every lateral cut. The eye follows
// the smooth slope, as on the other stairs, with no loss of steering.
export const straitStairs=[
  [164.69,-57.05,188.7,-57.84,46,2.61],
  [740.7,-63.38,793.94,-63.97,84,2.42]
]
export const bullStairs=[
  // Bull Street, OSM 27062721. Direction is mapped. Tread count is
  // estimated from the rise, stopping short of the St Christopher kerb.
  [681.97,-162.96,694.81,-162.32,22,1.994]
]
// Triq San Karlu past the former abattoir. The rise is greatest above
// the paired doorways. The long bottom landing levels out by the end.
export const charlesStairs=[
  [676.71,-184.15,689.73,-184.574,23,1.903],
  [690.05,-184.584,702.553,-184.991,14,1.884],
  [703.041,-185.006,717.552,-185.479,10,1.792]
]
// The photographed arch opens towards increasing x. Walk down from
// the east landing to the lower roadway. The pitch sets the tread count.
export const patrickStairs=[[421.81,-188.46,416.45,-188.46,16,2.332]]
// The two separate flights in each lane leave the Melita crossing flat.
// Ways 141054690, 1492334576, 112265672 and 1129710515 have no surveyed
// tread counts. Estimate from local falls, preserving the irregular landings.
export const falconeriaStairs=[
  [201.391,-220.52,234.696,-221.497,48,2.503],
  [242.195,-221.618,266.952,-221.517,44,2.477],
  [210.014,-277.572,234.99,-278.476,41,1.788],
  [240.119,-282.432,266.623,-282.819,66,2.034]
]
function straitFlights(w){
  for(const [x,z,u,v,count,width] of [...straitStairs,...bullStairs,...charlesStairs,...patrickStairs,...falconeriaStairs]){
    const positions=[],indices=[]
    const at=(i,t)=>[x+(u-x)*i/count,z+(v-z)*i/count+width*t]
    function facet(a,b,c,d){
      const k=positions.length/3
      positions.push(...a,...b,...c,...d)
      if(u<x)indices.push(k,k+2,k+1,k,k+3,k+2)
      else indices.push(k,k+1,k+2,k,k+2,k+3)
    }
    function edge(i,t){
      const [a,b]=at(i,t),[c,d]=at(i+1,t)
      const y=roadHeight(a,b)+.009,h=roadHeight(c,d)+.009
      const rise=Math.min(.117,Math.max(0,y-h))
      // Ease the extreme pitches and bevel the leading 22 mm of stone.
      return [[a,y,b],[c-.022*Math.sign(u-x),h+rise,d],[c,h+rise-.009,d],[c,h-.046,d]]
    }
    for(let i=0;i<count;i++){
      for(let j=0;j<8;j++){
        const a=edge(i,j/4-1),b=edge(i,(j+1)/4-1)
        for(let k=0;k<3;k++)facet(a[k],b[k],b[k+1],a[k+1])
        if(j===0||j===7){
          const q=j===0?a:b
          const e=[q[0][0],q[0][1]-.075,q[0][2]]
          facet(q[0],q[1],q[3],e)
        }
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    g.setIndex(indices);g.computeVertexNormals()
    w.mesh(g,'paving')
  }
}

// Use the same source linework for the visible carriageways and the map.
// Colour channels encode asphalt, garden soil, and the narrow edge course.
export function streetMask(){
  const c=document.createElement('canvas')
  c.width=3040;c.height=1800
  const ctx=c.getContext('2d')
  ctx.fillStyle='#000';ctx.fillRect(0,0,c.width,c.height)
  ctx.scale(2,2);ctx.translate(184,448)
  const trace=points=>{
    ctx.beginPath()
    for(const p of points)ctx.lineTo(...p)
  }
  for(const [id,r] of city.parks){
    // The OSM park here is a paved square with raised planting beds.
    if(id===27462446||id===103079457)continue
    trace(r);ctx.closePath();ctx.fillStyle='#0f0';ctx.fill()
  }
  ctx.lineJoin=ctx.lineCap='round'
  for(const base of [true,false])for(const [,name,,kind,surface,path] of city.streets){
    const paved=surface==='asphalt'||surface==='concrete'
    if(!paved&&kind!=='footway')continue
    const width=kind==='tertiary'?6.15:kind==='residential'?4.25:kind==='footway'?1.5:3.5
    trace(path);ctx.lineWidth=width+(base?.56:0)
    ctx.strokeStyle=paved?(base?'#00f':'#f00'):'#000'
    ctx.stroke()
  }
  // The asphalt road tag includes the pedestrian flight at Melita.
  // End the surface at the black posts, square to the sloping street.
  trace([[247.32,252.1],[291.98,245.74],[293.04,253.12],[248.41,259.72]])
  ctx.closePath();ctx.fillStyle='#000';ctx.fill()
  // At Barriera the westbound carriageway holds to the warehouse
  // wall. Stop the asphalt short of the water taxi landing and steps.
  for(const [width,path] of [
    [6.12,[[116,377.25],[148.94,373.67],[167.8,371],[194.6,367.98],[223.99,366.82],[238.57,364.22],[248.84,357.43],[253.22,350.55],[263.21,349.98]]],
    [5.92,[[269,358.51],[316.14,333.17],[389.54,295.71],[409.86,292.18],[440.26,295.53],[561.59,306.77],[649.87,337.26],[654.89,339.43]]],
    [5.16,[[360.78,259.46],[372.76,273.01],[407,277.62],[455.7,282.71],[514,288.9],[545.51,290.89]]]
  ]){
    trace(path)
    ctx.strokeStyle='#00f';ctx.lineWidth=width+.46;ctx.stroke()
    ctx.strokeStyle='#f00';ctx.lineWidth=width;ctx.stroke()
  }
  // In the two May 2025 views the asphalt runs from the western
  // threshold to the raised, separately modelled kerb at number 121.
  trace([[796.877,1.47],[803.09,1.451],[806.47,99.525],[800.88,100.964]])
  ctx.closePath();ctx.fillStyle='#f00';ctx.fill()
  // Follow the actual shop edges across the narrowing at the east end.
  // The parallel parking on St Paul extends beyond the OSM centre line.
  for(const points of [
    [[804.93,160.822],[851.97,159.596],[855.7,160.023],[855.9,165.749],[806.93,166.068]],
    [[848.992,.49],[855.34,.38],[858.986,100.7],[857.12,103.96],[858.311,164.918],
      [852.319,165.11],[851.004,106.42],[853.653,99.27]],
    [[853.44,100.661],[906.65,101.486],[906.65,104.609],[853.614,104.377]]
  ]){
    trace(points);ctx.closePath();ctx.fillStyle='#f00';ctx.fill()
  }
  // Parking enclosure and the public approach by the carriage shelter.
  trace(apron);ctx.closePath();ctx.fillStyle='#f00';ctx.fill()
  trace([[920,131],...apron.slice(1,-1),[989,149],[966,171],[948,162],[935,164]])
  ctx.closePath();ctx.fill()
  // The parking strip facing the four bridges crosses the edge of the
  // marked carriageway. Leave the pale footway beside the curtain.
  trace([[849,-79.64],[922.2,-83.035]]);ctx.lineWidth=2.248;ctx.strokeStyle='#f00';ctx.stroke()
  // The street centre lines leave out the one-way turnaround and parking
  // at the square. Trace the edges visible in the 2018 orthophoto.
  trace([[957.8,-8.8],[1011,-27.25],[1015,-22.3],[999.74,4.2],[995.68,18.95],
    [995.89,32.35],[991.4,38.12],[971.83,38.32],[963.51,3.57],[956.2,.43]])
  ctx.closePath();ctx.fillStyle='#f00';ctx.fill()
  // Permit bays along both ends of Misraħ Mattia Preti. OSM 1575025030
  // supplies the vertices on the seaward side.
  for(const points of [
    [[337.18,-272.76],[366.16,-267.89],[361.74,-263.42],[338.77,-267.41]],
    [[332.84,-240.85],[335.77,-244.75],[356.52,-241.35],[360.13,-235.88]]
  ]){
    trace(points);ctx.closePath();ctx.fillStyle='#f00';ctx.fill()
  }
  // Parallel parking beside Marsamxett Road, above the German Curtain.
  trace([[552.42,-297.42],[573.97,-304.66],[595.87,-309.16],[606.34,-310.87],
    [634.75,-319.01],[635.164,-330.266],[609.724,-322.029],[595.548,-317.996],
    [582.295,-314.19],[568.073,-310.427],[552.29,-305.96]])
  ctx.closePath();ctx.fillStyle='#f00';ctx.fill()
  const t=new T.CanvasTexture(c)
  t.flipY=false;t.anisotropy=8
  return t
}
