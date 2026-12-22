import * as T from 'three'
import {roadHeight} from './route.js'

// The narrow lanes on either side of the school descend independently.
// Start at the back of the Old Bakery pavement, stop before Bull Street.
// OSM 42714256, 319307964 and 27043780 give the axes, not the counts.
// The measured 30 on 445001006 are shared around the entrance landing.
// [start, end, treads, half widths]. All run downhill.
export const bakeryFlights=[
  [[710.23,-116.2],[710.3,-144.04],35,2.77,3.75],
  [[710.3,-145.17],[710.3,-159.78],19,3.75,3.73],
  [[741.3,-116.03],[741.47,-139.64],32,2.91,2.79],
  [[741.48,-140.33],[741.68,-159.86],27,3.34,3.17],
  [[759.9,-117.57],[759.22,-135.38],30,2.09,2.05],
  [[779.83,-42.94],[786.56,-43.35],18,1.018,1.195],
  [[790.73,-42.985],[796.11,-43.11],12,1.79,1.375]
]
export function flight(w,[a,b,n,start,end]){
  const p=[],idx=[],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
  const ux=dx/length,uz=dz/length
  // A worn low spot along the walking line, a bevel at the edge and
  // closed, shadowed risers. Sample the crossfall at each end of a block.
  function corner(i,k){
    const t=i/n,d=(start+(end-start)*t)*k
    const x=a[0]+dx*t-uz*d,z=a[1]+dz*t+ux*d
    return [x,roadHeight(x,z)+.022,z]
  }
  function course(i,k){
    const hi=corner(i,k),[x,y,z]=corner(i+1,k)
    const lip=Math.min(y+.132,Math.max(y+.018,hi[1]))-.008*(1-k*k)
    return [hi,[x-.035*ux,lip,z-.035*uz],[x,lip-.016,z],[x,y-.067,z]]
  }
  function quad(a,b,c,d){
    const k=p.length/3
    p.push(...a,...b,...c,...d)
    idx.push(k,k+1,k+2,k,k+2,k+3)
  }
  for(let i=0;i<n;i++){
    let q=course(i,-1)
    for(let j=1;j<=12;j++){
      const r=course(i,j/6-1)
      for(let l=0;l<3;l++)quad(q[l],r[l],r[l+1],q[l+1])
      if(j===1||j===12){
        const v=j===1?q:r
        quad(v[0],v[1],v[3],[v[0][0],v[0][1]-.072,v[0][2]])
      }
      q=r
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex(idx);g.computeVertexNormals()
  w.mesh(g,'paving')
}

function handrail(w,a,b,free){
  const [x,z]=a,[u,v]=b,y=roadHeight(x,z)+.925,h=roadHeight(u,v)+.925
  const frame=free?0x343634:0x777778,d=Math.hypot(u-x,v-z),yaw=-Math.atan2(v-z,u-x)
  const p=new T.Vector3(x,y,z),q=new T.Vector3(u,h,v),centre=p.clone().lerp(q,.5)
  const bar=new T.CylinderGeometry(.033,.033,p.distanceTo(q),10)
  bar.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),q.clone().sub(p).normalize()))
  w.mesh(bar,frame,centre.x,centre.y,centre.z)
  const count=Math.ceil(d/(free?.182:1.281))
  for(let j=0;j<=count;j++){
    const s=j/count,pt=p.clone().lerp(q,s),r=j%6?.014:.027
    if(free)w.cyl(pt.x,pt.y-.475,pt.z,r,r,.964,frame,7)
    else w.box(pt.x,pt.y-.039,pt.z-.076,.047,.081,.191,0x342e27,yaw)
  }
  if(free)w.fence(x,z,u,v,.082)
}
export function bakeryStairs(w){
  for(const row of bakeryFlights)flight(w,row)
  handrail(w,[779.81,-42.00],[786.56,-42.15],true)
  handrail(w,[780.721,-44.182],[786.55,-44.236],false)
  handrail(w,[790.69,-44.143],[795.71,-44.196],false)
}
