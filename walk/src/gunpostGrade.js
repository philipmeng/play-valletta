// The short stagger between the old city wall and the terrace is visible
// on the 2018 orthophoto. The stair axis follows OSM 1335990519.
import {sallyAt,sallyTop} from './bavariaGrade.js'

export const gunpostTop=sallyTop+1.36
export const curtainEnd=sallyAt(28.944,-68.07)
export const gunpostRim=[curtainEnd,[766.54,-273.58],[762.24,-298.61],
  [758.9,-316.15],[717.18,-313.72],[710,-313.592]]
const x0=740.776,z0=-305.284,tx=.7428283836489321,tz=.6694818835827561
export const gateAt=(u,d=0)=>[x0+u*tx-d*tz,z0+u*tz+d*tx]
export const rampLeft=d=>Math.min(2.59,1.898+.308*d)
export const rampRight=d=>3.405+.074*d
const limit=n=>Math.min(1,Math.max(0,n))
const ease=t=>limit(t)**2*(3-2*limit(t))
const mix=(a,b,t)=>a+(b-a)*t
function rimAt(z){
  const k=z> -273.58?0:z> -298.61?1:2
  const [x,a]=gunpostRim[k],[r,b]=gunpostRim[k+1]
  return x+(z-a)*(r-x)/(b-a)
}
export function gunpostGrade(x,z,base){
  if(x<710||x>792||z> -245||z< -330)return base
  const sx=rimAt(z)-x,sz=x<717.18?z+313.72+(x-717.18)*.01782:z+316.15+(x-758.9)*2.43/41.72
  const weight=ease((x-710)/7.18)*ease((sx+16)/7.5)*ease((sz+13)/5)*
    ease((-245-z)/.464)*ease((29-sx)/7+Math.max(0,(-z-280)/4))
  if(!weight)return base
  const dx=x-x0,dz=z-z0,u=tx*dx+tz*dz,d=-tz*dx+tx*dz
  // Inner return of the ramparts. At the bevel the level rises across
  // the eight red-and-white treads. The adjacent run meets a closed gate.
  const left=-307.105+(x-738.756)*.014-z,right=x-743.305-.18*(z+303.004)
  const toe=(x<757.23?
    -294.61-2.48*(x-744.79)/12.44:
    -297.09-1.52*(x-757.23)/5.01)-z
  let rise=limit(Math.min(Math.max(left,right,-d),toe)/.54+.52)
  if(u> -2.63&&d>=-.48&&d<5.44&&u<rampRight(d)){
    const run=u>rampLeft(d)?d/4.86:(Math.hypot(6+d,u)-6)/2.56
    rise=Math.max(rise,limit(1-run))
  }
  rise*=ease((x-717.2)/9)
  // The steep transition at the outer face is entirely within the
  // masonry. Leave the waterside road on the lower level.
  const inner=mix(sallyTop,gunpostTop,rise)
  // Boat Street is near the actual sea datum (see coast.js). The
  // survey reads 4 m at either end and 5 m midway along the bend.
  const quay=-43.86+.87*ease((-z-248)/19)*ease((z+305)/20)
  return mix(base,mix(quay,inner,ease((Math.min(sx,sz)+.37)/.74)),weight)
}
