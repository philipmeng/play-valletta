// The survey picked the roof and the foot of the cliff in the same coarse
// terrain cells. Use the surveyed top, side junction and toe of OSM 141054706.
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t)
export const seaAxis=[22.12/Math.hypot(22.12,29.26),29.26/Math.hypot(22.12,29.26)]
export const seaFlights=[[5.28,10.36,14],[12.41,19.18,16],[20.42,27.18,16],[28.45,36.68,17]]
export function seaLevel(u){
  let step=0
  for(const [l,r,n]of seaFlights){
    if(u<=l)break
    step+=n*Math.min(1,(u-l)/(r-l))
  }
  return -22.453-.193*step
}
export function infirmaryCoastGrade(x,z,y){
  if(x<925||x>1019||z<150||z>242)return y
  const dx=x-938.39,dz=z-189.01,u=dx*seaAxis[0]+dz*seaAxis[1],d=dz*seaAxis[0]-dx*seaAxis[1]
  if(u<1||u>46||d>9||d< -52)return y
  // Two linked but differently aligned wings. Preserve the existing roadway
  // and tilt the sea terrace very gently towards the experience entrance.
  if(d< -1.54){
    const lip=28.45+(2.59-(d+16)*.181)*ease((-d-12.85)/4.77)
    const v=ease((u-1)/5)*ease((lip+3.55-u)/3.92)*ease((-d-1.54)/2.27)*ease((d+52)/6)
    const h=-21.811-.0277*(d+10)-.264*ease((9-u)/6)
    y+=(h-y)*v
  }
  if(d< -5.8)return y
  const toe=ease((u-31.8)/5.9)
  const side=ease((d+2.23+toe*3.57)/(.76+toe*1.92))*ease((7.8-d)/6.31)
  const fade=ease((u-1.7)/3.15)*ease((45-u)/5.97)*side
  const h=seaLevel(u)-Math.max(0,u-37.84)*.19
  return y+(h-y)*fade
}
