// St Mark Street in the lower lane (OSM 22888096), Great Siege Road on
// top (1336410339). Along u the terrain survey switches from 13 m to
// the 17 m bridge between stations 2 and 4, then to 11 m at station 19.
// The mapped ends sit outside both parapets, on open lower pavement.
const x0=298.98,z0=-302.44,c=.9673340710650117,s=.25350501958894855
export const markAt=(u,v=0)=>[x0+u*c-v*s,z0+u*s+v*c]
export const markUV=(x,z)=>[(x-x0)*c+(z-z0)*s,(z-z0)*c-(x-x0)*s]
export const markStart=2.8,markEnd=17.94,markHalfWidth=2.91,markTop=-28.57
export const markRim=3.69,markApproach=-6.56
export const markFloor=u=>-32.3-.1004*u
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
const mix=(a,b,t)=>a+(b-a)*t
// The seaward abutment turns away from the landing. Follow its edge
// instead of levelling Boat Street to the height of the bridge.
export function markBank(v){
  const d=Math.max(0,Math.abs(v)-3.31)
  return markEnd+(v<0?-.69*d-.035*d*d:.13*d)
}
export function markUpper(x,z,base){
  const [u,v]=markUV(x,z)
  return u>=markStart-1e-7&&u<=markEnd+1e-7&&Math.abs(v)<=markRim+1e-7?markTop:base
}
export function markGrade(x,z,base){
  const [u,v]=markUV(x,z),d=Math.abs(v)
  if(u<=-9||u>=25||d>=14.1)return base
  // Both grades meet the original mesh at their limits. The sharp part
  // of each change lies within a modelled and collidable retaining wall.
  const lower=markFloor(u)+Math.min(0,v+3.05)*.146
  const fall=smooth((u+9)/3.5)*smooth((25-u)/3.58)
  const road=mix(base,lower,fall*smooth((9-d)/5.32))
  const deck=smooth((d-3.014)/.596)*smooth((markBank(v)+.297-u)/.594)
  const rise=smooth((u-markApproach)/7.71)*smooth((14.1-d)/5.68)
  return mix(road,markTop,deck*rise)
}
