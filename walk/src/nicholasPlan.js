// Street-facing edges of ways 261426806 and 261426808. The pavement
// beside number 121 runs back to Republic Street on the eastern side.
export const eastWall=z=>803.08+3.41*(z-1.39)/98.13
export const westWall=z=>796.87+4.01*(z-1.35)/99.62
export const pavement=1.067
export const rise=z=>.104*Math.max(0,Math.min(1,(z-2.01)*.49,(99.05-z)*.49))
export function nicholasFootway(x,z){
  if(x<801||x>807||z<=2.01||z>=99.05)return 0
  const d=eastWall(z)-x
  return d<-.442?0:rise(z)*Math.min(1,Math.max(0,.5+(pavement-d)/.204))
}

// The first cushion is visible alongside 121. The second is mapped at
// OSM node 12430713090. Its precise profile is estimated from the first.
// tx and tz describe the unit vector along the wheel track.
export const cushions=[
  {x:westWall(43.072)+3.371,z:43.072,tx:.040219,tz:.999191,n:4},
  {x:885.94,z:-4.01,tx:.99995,tz:-.01,n:6}
]
export function rubberTop(u,v,count){
  return .047*Math.max(0,1-(u/.641)**2)*Math.max(0,Math.min(1,(count*.3675-Math.abs(v))/.138))
}
export function cushionHeight(x,z){
  if((x<800||x>805||z<42||z>44)&&(x<885||x>887||z< -6.4||z> -1.6))return 0
  const p=cushions[x<850?0:1],a=x-p.x,b=z-p.z
  return rubberTop(a*p.tx+b*p.tz,b*p.tx-a*p.tz,p.n)
}
