import * as T from 'three'

// Cull only whole batches hidden by the opaque triangles in the built scene.
// The ring of elevation angles is independent of the view direction, so the
// player can look straight up, zoom, or turn around between updates.
const TAU=2*Math.PI, bins=720, units=bins/TAU
const move=.55, rise=.28, ranges=[28,54,90,148]

// The extruded shells in city.js and peninsula.js are made of pairs of
// triangles (A,B,D B,C,D). Trace only actual shared diagonal edges and
// vertical sides. An interrupted edge is never bridged, even by a lintel.
function walls(g,segments){
  const p=g.attributes.position.array,i=g.index.array
  let run=[]
  function panel(a,b,lo,hi){
    const ax=p[a],az=p[a+2],bx=p[b],bz=p[b+2]
    const last=run[run.length-1]
    if(!last||last.x!==ax||last.z!==az||last.lo!==lo||last.hi!==hi)run=[{x:ax,z:az,lo,hi}]
    // Adjacent faces can turn together around a recessed door. The actual
    // connected wall crosses every bearing between its endpoints. Use the
    // bounds of the entire path, not the straight chord, for depth.
    let minX=bx,maxX=bx,minZ=bz,maxZ=bz
    for(let j=run.length-1;j>=0;j--){
      const {x,z}=run[j]
      minX=Math.min(minX,x);maxX=Math.max(maxX,x)
      minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z)
      if(j===run.length-1||j===0||(x-bx)**2+(z-bz)**2>16){
        if((x-bx)**2+(z-bz)**2>.49)
          segments.push({x,z,bx,bz,lo,hi,minX,maxX,minZ,maxZ})
      }
    }
    run.push({x:bx,z:bz,lo,hi})
    if(run.length>8)run.shift()
  }
  for(let k=0;k+5<i.length;k+=3){
    const a=i[k]*3,b=i[k+1]*3,d=i[k+2]*3
    const box=p[a+1]-p[b+1]>=3&&p[a]===p[b]&&p[a+2]===p[b+2]
    if(!box&&(p[d+1]-p[a+1]<3||p[a]!==p[d]||p[a+2]!==p[d+2]))continue
    const v=i[k+3]*3,c=i[k+4]*3,u=i[k+5]*3
    if(p[v]!==p[b]||p[v+1]!==p[b+1]||p[v+2]!==p[b+2]||
       p[u]!==p[d]||p[u+1]!==p[d+1]||p[u+2]!==p[d+2])continue
    // BoxGeometry starts at the top and uses the opposite diagonal.
    if(box){
      if(p[d]!==p[c]||p[d+2]!==p[c+2]||p[d+1]-p[c+1]<3)continue
      panel(a,d,Math.max(p[c+1],p[b+1]),Math.min(p[a+1],p[d+1]))
    }else{
      if(p[b]!==p[c]||p[b+2]!==p[c+2]||p[c+1]-p[b+1]<3)continue
      panel(a,b,Math.max(p[a+1],p[b+1]),Math.min(p[c+1],p[d+1]))
    }
    k+=3
  }
}

function horizon(segments,x,y,z,levels){
  for(const {up,down} of levels){up.fill(0);down.fill(0)}
  for(const s of segments){
    if(s.lo>=y-rise-.03||s.hi<=y+rise+.03)continue
    const dx=Math.max(x-s.minX,s.maxX-x),dz=Math.max(z-s.minZ,s.maxZ-z)
    const depth=Math.sqrt(dx*dx+dz*dz)+move+.03
    if(depth>ranges[3])continue
    // The eye, including small motions until the next update, has to lie
    // outside the path bounds. This guarantees the shorter angular arc.
    if(x>=s.minX-move-.15&&x<=s.maxX+move+.15&&z>=s.minZ-move-.15&&z<=s.maxZ+move+.15)continue
    const ax=s.x-x,az=s.z-z,bx=s.bx-x,bz=s.bz-z
    let a=Math.atan2(az,ax),b=Math.atan2(bz,bx)
    if(b-a>Math.PI)a+=TAU
    else if(a-b>Math.PI)b+=TAU
    const padA=Math.asin((move+.012)/Math.sqrt(ax*ax+az*az))
    const padB=Math.asin((move+.012)/Math.sqrt(bx*bx+bz*bz))
    const start=Math.ceil((a<b?a+padA:b+padB)*units)+bins
    const stop=Math.floor((a<b?b-padB:a-padA)*units)+bins
    if(start>=stop)continue
    const top=(s.hi-y-rise-.02)/depth,bottom=(y-s.lo-rise-.02)/depth
    const {up,down}=levels[depth<=ranges[0]?0:depth<=ranges[1]?1:depth<=ranges[2]?2:3]
    for(let k=start;k<stop;k++){
      const n=k%bins
      if(up[n]<top)up[n]=top
      if(down[n]<bottom)down[n]=bottom
    }
  }
  // All contributors cover the eye level. Their upper and lower intervals
  // therefore overlap, including when supplied by different buildings.
  for(let j=1;j<levels.length;j++){
    const {up,down}=levels[j],prev=levels[j-1]
    for(let i=0;i<bins;i++){
      up[i]=Math.max(up[i],prev.up[i]);down[i]=Math.max(down[i],prev.down[i])
    }
  }
}

function hidden(group,x,y,z,levels,shadows){
  const {cx,cz,hx,hz,top,bottom,shadow}=group
  const dx=cx-x,dz=cz-z,ax=Math.max(0,Math.abs(dx)-hx),az=Math.max(0,Math.abs(dz)-hz)
  const near=Math.sqrt(ax*ax+az*az)
  if(near<ranges[0])return false
  // Keep all casters in the cached directional light footprint, including
  // the 11 m movement between shadow renders and the diagonal sun angle.
  if(shadows&&shadow&&near<153+.89*Math.max(Math.abs(top-y),Math.abs(bottom-y))&&
    Math.abs(.625*dx+.781*dz)<88+.625*hx+.781*hz)return false
  const {up,down}=levels[near>ranges[3]?3:near>ranges[2]?2:near>ranges[1]?1:0]
  const high=Math.max(0,top-y+rise+.02)/near,low=Math.max(0,y-bottom+rise+.02)/near
  const angle=Math.atan2(dz,dx)*units+bins,n=Math.floor(angle)%bins
  if(up[n]<=high||down[n]<=low)return false
  // The two tangent corners of a long, narrow paving strip give a much
  // tighter bound than a sphere which also includes the length of the tile.
  const startZ=dz-Math.sign(Math.abs(dx)>hx?dx:dz)*hz
  const endZ=dz+Math.sign(Math.abs(dx)>hx?dx:-dz)*hz
  const startX=dx+(startZ>0?hx:-hx),endX=dx+(endZ>0?-hx:hx)
  const start=Math.floor(Math.atan2(startZ,startX)*units)+bins
  let end=Math.ceil(Math.atan2(endZ,endX)*units)+bins
  if(end<start)end+=bins
  for(let i=start;i<end;i++){
    if(up[i%bins]<=high||down[i%bins]<=low)return false
  }
  return true
}

export function webGeometry(w){
  const faces=new Set([w.mats.stone,w.mats.light,w.mats.dark,w.mats.rough])
  const groups=[],segments=[],identity=new T.Matrix4()
  // The hand-cut courses in gate.js are bevelled, not rectangular faces.
  // Use strips strictly inside the three solid wings. Leave the entire
  // splayed breach, lift gap and coping clear. No geometry is added.
  const gate=w.scene.getObjectByName('City Gate • cut limestone and bridge paving')
  if(gate?.visible&&gate.parent===w.scene&&gate.material.visible){
    for(const [a,b,side] of [[5.75,14.65,-1],[5.75,10.9,1],[14.51,19.38,1]]){
      const z=.8+side*a,bz=.8+side*b
      const minZ=Math.min(z,bz),maxZ=Math.max(z,bz)
      for(const x of [34.25,40.25])segments.push({x,z,bx:x,bz,lo:-16,hi:8.1,minX:x,maxX:x,minZ,maxZ})
    }
  }
  for(const mesh of w.groups){
    if(mesh.parent!==w.scene||mesh.isInstancedMesh||!mesh.visible||!mesh.matrix.equals(identity))continue
    const terrain=mesh.name==='Valletta · limestone paving and carriageways'
    if(!terrain&&(mesh.name||mesh.matrixAutoUpdate))continue
    const g=mesh.geometry,mat=mesh.material
    if(!g.index||!g.boundingSphere||g.boundingSphere.radius>175)continue
    if(faces.has(mat)&&mat.visible&&mat.side===T.DoubleSide&&!mat.transparent&&!mat.alphaTest&&mat.depthWrite&&
      g.drawRange.start===0&&g.drawRange.count>=g.index.count)
      walls(g,segments)
    if(!g.boundingBox)g.computeBoundingBox()
    const {min,max}=g.boundingBox
    groups.push({mesh,box:g.boundingBox.clone().expandByScalar(.12),cx:(min.x+max.x)/2,cz:(min.z+max.z)/2,
      hx:(max.x-min.x)/2+move+.02,hz:(max.z-min.z)/2+move+.02,
      top:max.y,bottom:min.y,shadow:mesh.castShadow})
  }
  const levels=ranges.map(()=>({up:new Float32Array(bins),down:new Float32Array(bins)}))
  let lastX=Infinity,lastY=Infinity,lastZ=Infinity
  const culled=[],visible=[],outside=[]
  const frustum=new T.Frustum(),view=new T.Matrix4()
  let lastShadows
  return function update(position,range,shadows=true,camera){
    const {x,y,z}=position
    // A camera turn can bring a long street back even if the eye hasn't moved.
    for(const mesh of outside)mesh.visible=true
    outside.length=0
    const moved=!Number.isFinite(y)||(x-lastX)**2+(z-lastZ)**2>=move*move||Math.abs(y-lastY)>=rise
    if(moved||lastShadows!==shadows){
      for(const mesh of culled)mesh.visible=true
      culled.length=visible.length=0
      range(position)
      lastShadows=shadows
      if(!Number.isFinite(y))return
      lastX=x;lastY=y;lastZ=z
      if(segments.length)horizon(segments,x,y,z,levels)
      for(const group of groups)if(group.mesh.visible){
        if(segments.length&&hidden(group,x,y,z,levels,shadows)){
          group.mesh.visible=false
          culled.push(group.mesh)
        }else visible.push(group)
      }
    }
    // On the frames between sun-map updates we only need to draw what
    // the eye can see. Keep all required casters when the light moves.
    if(!camera||shadows)return
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    for(const {mesh,box} of visible)if(mesh.visible&&!frustum.intersectsBox(box)){
      mesh.visible=false
      outside.push(mesh)
    }
  }
}
