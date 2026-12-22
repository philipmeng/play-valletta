import {sideStreets} from './roaming.js'

// Place names along visible, nearly straight stretches of the actual
// street. Use the retained segments of bent and disconnected lanes, so a
// label never follows the chord between two unconnected stairways.
function runs(){
  const rows=[]
  for(const {points,name} of sideStreets){
    let a=points[0],b=points[1]
    if(!b)continue
    function keep(){
      const d=Math.hypot(b[0]-a[0],b[1]-a[1])
      if(d>9)rows.push({a,b,name,d})
    }
    for(const c of points.slice(2)){
      const dx=b[0]-a[0],dz=b[1]-a[1],x=c[0]-b[0],z=c[1]-b[1]
      if(dx*x+dz*z<.993*Math.hypot(dx,dz)*Math.hypot(x,z)){
        keep();a=b
      }
      b=c
    }
    keep()
  }
  return rows.sort((a,b)=>b.d-a.d)
}
const roads=runs()

export function streetLabels(at,width,height,measure,avoid,active){
  const placed=[],used=new Set(),ink=avoid.map(({x,y})=>[x,y,22])
  function place({a,b,name}){
    if(used.has(name))return
    let [x,y]=at(a),[u,v]=at(b)
    if(Math.max(x,u)<0||Math.min(x,u)>width||Math.max(y,v)<0||Math.min(y,v)>height)return
    const length=Math.hypot(u-x,v-y)
    const size=measure(name)+16
    if(length<size)return
    const dx=(u-x)/length,dy=(v-y)/length
    // Clip the run in screen space before choosing an anchor, including
    // the case where neither endpoint is inside the panned viewport.
    let lo=0,hi=length
    for(const [start,step,end] of [[x,dx,width],[y,dy,height]]){
      if(Math.abs(step)<1e-6){
        if(start<12||start>end-12)return
      }else{
        const p=(12-start)/step,q=(end-12-start)/step
        lo=Math.max(lo,Math.min(p,q))
        hi=Math.min(hi,Math.max(p,q))
      }
    }
    if(hi-lo<size)return
    const room=(hi-lo-size)*.5
    for(const t of [0,.61,-.61,1,-1]){
      const c=(lo+hi)*.5+room*t,px=x+c*dx,py=y+c*dy
      const tooClose=ink.some(([a,b,r])=>{
        const along=Math.min(size/2,Math.max(-size/2,(a-px)*dx+(b-py)*dy))
        return (px+dx*along-a)**2+(py+dy*along-b)**2<(r+13)**2
      })
      if(tooClose)continue
      for(let k=-size*.5;k<size*.5+8;k+=11)ink.push([px+k*dx,py+k*dy,13])
      placed.push({name,x:px,y:py,angle:Math.atan2(dy,dx)+(dx<0?Math.PI:0)})
      used.add(name)
      return
    }
  }
  if(active)for(const road of roads)if(road.name===active)place(road)
  for(const road of roads)place(road)
  return placed
}
