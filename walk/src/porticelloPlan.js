// The vaulted cross-passage runs from the landward arcade to the quay.
// Two sections of the same footprint keep terrain, fence and rendered
// walls in agreement. Distances along the opposite face run in reverse.
export const arcadeLot=348844634
export const passageEnds={0:[16.27964,20.82964],6:[11.57,16.12]}

export function arcadeParts(ring){
  const station=(edge,end)=>{
    const [x,z]=ring[edge],[u,v]=ring[edge+1],t=passageEnds[edge][end]/Math.hypot(u-x,v-z)
    return [x+(u-x)*t,z+(v-z)*t]
  }
  return [
    [ring[0],station(0,0),station(6,1),ring[7]],
    [station(0,1),...ring.slice(1,7),station(6,0)]
  ]
}

// Clip the already recessed outline along the two jamb lines so recessed
// doorways in both wings retain their actual depth and threshold.
export function arcadeShell(ring,shell){
  return arcadeParts(ring).map((wing,i)=>{
    const [a,b]=i?[wing.at(-1),wing[0]]:[wing[1],wing[2]]
    const offset=([x,z])=>(x-a[0])*(b[1]-a[1])-(z-a[1])*(b[0]-a[0])
    const section=[]
    for(let j=0;j<shell.length;j++){
      const p=shell[j],q=shell[(j+1)%shell.length],u=offset(p),v=offset(q)
      if(u>=0)section.push(p)
      if(u*v<0)section.push(p.map((x,k)=>x+(q[k]-x)*u/(u-v)))
    }
    return section
  })
}
