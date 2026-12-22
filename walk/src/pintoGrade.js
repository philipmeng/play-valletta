// Piazza Valletta, Lower Fort St Elmo. The 2018 DTM reads 1–2 m in
// the courtyard but includes the crest of the rampart in the next
// samples. The rectangular return at the corner is 4.5 m deep.
const lower=[[1021.51,-117.54],[1036.86,-126.17],[1039.18,-122.32],
  [1059.04,-133.47],[1144.45,-88.57]]
const runs=lower.slice(1).map(([x,z],i)=>{
  const [a,b]=lower[i],u=x-a,v=z-b
  return [a,b,u,v,1/(u*u+v*v)]
})
export function pintoGrade(x,z,level){
  if(x<1011||x>1162||z< -166||z> -82)return level
  let d2=36
  for(const [a,b,u,v,k] of runs){
    const p=x-a,q=z-b,t=Math.min(1,Math.max(0,(p*u+q*v)*k))
    d2=Math.min(d2,(p-t*u)**2+(q-t*v)**2)
  }
  if(d2>=36)return level
  const t=Math.min(1,(6-Math.sqrt(d2))*.282)
  const yard=-46.262-.00095*(x-1059)-.0011*(z+133)
  return level+(yard-level)*t*t*(3-2*t)
}
