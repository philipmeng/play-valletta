import {collision,ground} from './route.js'

export const paces=[1,2,4,8]
export const nextPace=value=>paces[(paces.indexOf(value)+1)%paces.length]
export const guideSpeed=pace=>1.58*pace
export const walkSpeed=(pace,run=false)=>(run?4.95:1.95)*pace

// Index the actual undersides of nearby awnings, projecting signs and lintels.
// The city batches use world coordinates. A coarse grid excludes most of the
// city, then a vertical ray through a triangle gives the height of its soffit.
export function headroom(groups){
  const grid=new Map(),cell=n=>Math.floor(n/2),key=(x,z)=>x+z*2048
  for(const mesh of groups){
    if(mesh.material.transparent)continue
    const g=mesh.geometry,v=g.attributes.position.array,idx=g.index.array
    for(let i=0;i<idx.length;i+=3){
      const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3
      const y=v[a+1],y1=v[b+1],y2=v[c+1]
      if(Math.min(y,y1,y2)>24||Math.max(y,y1,y2)< -49)continue
      const x=v[a],z=v[a+2],bx=v[b]-x,bz=v[b+2]-z,cx=v[c]-x,cz=v[c+2]-z
      const det=bx*cz-cx*bz
      if(Math.abs(det)<1e-6)continue
      const floor=ground(x,z)
      const tunnel=(x>761&&x<794&&z> -185&&z< -169)||(x>297&&x<322&&z> -308&&z< -292)
      const low=tunnel?ground(x,z,true):floor
      if(Math.min(y,y1,y2)>floor+3.55||Math.max(y,y1,y2)<low+1.21)continue
      const x0=cell(x+Math.min(0,bx,cx)),x1=cell(x+Math.max(0,bx,cx))
      const z0=cell(z+Math.min(0,bz,cz)),z1=cell(z+Math.max(0,bz,cz))
      if((x1-x0)*(z1-z0)>800)continue
      const face={x,z,y,bx,bz,cx,cz,det,dy:y1-y,ey:y2-y}
      for(let j=x0;j<=x1;j++)for(let k=z0;k<=z1;k++){
        const id=key(j,k)
        if(!grid.has(id))grid.set(id,[])
        grid.get(id).push(face)
      }
    }
  }
  function above(x,z,base){
    let height=Infinity
    const list=grid.get(key(cell(x),cell(z)))
    if(list)for(const f of list){
      const dx=x-f.x,dz=z-f.z
      const s=(dx*f.cz-dz*f.cx)/f.det,t=(dz*f.bx-dx*f.bz)/f.det
      if(s<0||t<0||s+t>1)continue
      const h=f.y+s*f.dy+t*f.ey-base
      if(h>1.74)height=Math.min(height,h)
    }
    return height
  }
  return (x,z,under=false)=>{
    const base=ground(x,z,under)
    return Math.max(0,Math.min(above(x,z,base),above(x+.135,z,base),above(x-.135,z,base),
      above(x,z+.135,base),above(x,z-.135,base))-1.84)
  }
}

const gravity=9.81,impulse=3.54
// Height is relative to the local pavement. The vertical velocity and the
// ground reaction are in real seconds regardless of the horizontal pace.
export class Jump {
  constructor(world){
    this.limit=headroom(world.groups)
    this.low=world.colliders.filter(b=>b.hop>0)
    this.reset()
  }
  reset(){
    this.height=0;this.velocity=0;this.airborne=false;this.settle=0;this.impact=0
  }
  launch(p){
    if(this.airborne||this.limit(p.x,p.z,p.under)-this.height<.04)return false
    this.velocity=impulse;this.airborne=true;this.settle=0
    return true
  }
  update(dt,p,lastFloor){
    this.settle=Math.max(0,this.settle-dt)
    if(!this.airborne&&this.height===0)return 0
    const support=collision(p,this.low)?.hop??0
    if(!this.airborne&&support>=this.height)return 0
    this.airborne=true
    const ceiling=this.limit(p.x,p.z,p.under)
    this.height+=lastFloor-ground(p.x,p.z,p.under)+this.velocity*dt-.5*gravity*dt*dt
    this.velocity-=gravity*dt
    if(this.height>=ceiling){this.height=ceiling;this.velocity=Math.min(0,this.velocity)}
    if(this.height>support)return 0
    this.height=support
    this.impact=Math.min(1,Math.max(0,-this.velocity/impulse))
    this.velocity=0;this.airborne=false;this.settle=.21
    return this.impact
  }
  offset(steady){
    const u=1-this.settle/.21
    return this.height-(steady?0:.092*this.impact*Math.sin(u*Math.PI)*(1-u))
  }
}
