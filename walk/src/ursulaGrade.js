// Levels in metres relative to the City Gate bridge. The PA terrain raster
// includes the drops to the bastion in the same cells as the church steps.
// Ride along the streets, keeping the fall across their thresholds small.
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const mix=(a,b,t)=>a+t*(b-a)
export const johnLanding=346.523
export const shortFlight=[347.88,353.47,13]
const street=[[johnLanding,-15.73],[347.88,-15.73],[353.47,-17.68],[362,-17.62],
  [376,-17.41],[391,-16.77],[404,-16.68],[413,-16.91],[424,-17.54],[432,-17.54],
  [445,-16.93],[457,-16.38],[470,-15.51],[479,-14.87],[501,-12.92],[515,-11.62],
  [528,-10.79],[546,-9.14],[565,-7.65],[580,-6.37],[596,-4.92],[602,-4.74]]
const lucia=[[165,-6.55],[171.8,-6.55],[174,-7.53],[181,-9.21],[190,-11.53],
  [199,-13.46],[208,-15.04],[215,-16.48],[220.35,-17.54],[225.4,-17.54],
  [228,-18.1],[234,-19.74],[240.8,-21.76],[244.88,-23.46],[249.6,-23.52],[254,-23.04]]
const john=[[166,-4.57],[173.38,-4.57],[181,-6.65],[193,-9.69],[206,-12.46],
  [216,-14.77],[221.71,-15.71],[225.6,-15.73]]
export const johnAxis=z=>344.14+(z-173.38)*1.75/48.33
function along(line,t){
  for(let i=1;i<line.length;i++){
    const [a,y]=line[i-1],[b,h]=line[i]
    if(t<=b)return mix(y,h,Math.max(0,(t-a)/(b-a)))
  }
  return line.at(-1)[1]
}
export function ursulaLevel(x,z,base){
  if(x>328&&x<364&&z<225.6){
    const t=ease((z-139)/26)*ease((19-Math.abs(x-johnAxis(z)))/16.35)*ease((225.6-z)/4)
    base=mix(base,along(john,z),t)
  }
  if(z>224&&x>400&&x<459){
    const t=ease((z-224)/2)*ease((262-z)/8)*ease((16-Math.abs(x-428.6))/12.8)
    base=mix(base,along(lucia,z),t)
  }
  if(z<221&&x>400&&x<459){
    const dx=Math.abs(x-427.98-(z-173.07)*.02017)
    const t=ease((z-139)/25)*ease((28-dx)/23.28)
    base=mix(base,along(lucia,z),t)
  }
  if(z<=199||z>=244||x>=601)return base
  // The last part of the long flight reaches an intermediate landing.
  // Take out the 2 m sag that eliminated the following 13 risers.
  const axis=x<347.88?225.60-(x-347.88)*.0202:x<429?225.6-(x-347.88)*.03625:
    x<473.6?222.66-(x-429)*.0304:x<562?221.3+(x-473.6)*.0068:221.9-(x-562)*.0282
  const dz=z-axis
  const intoStreet=ease((dz+19)/14.8)*ease((12-dz)/7.9)
  const endOfJohn=1-ease((10-Math.abs(x-johnAxis(z)))/7.55)*ease((222.3-z)/4.25)
  const weight=intoStreet*ease((x-285)/27)*ease((601-x)/10.8)*endOfJohn
  if(!weight&&!(x>343&&x<365&&z>226.58))return base
  const profile=x<johnLanding?-15.73+.153*(johnLanding-x):along(street,x)
  const landing=ease((x-414)/9)*ease((442-x)/10)
  let level=profile-.006*dz*(1-landing)
  // Blend the last tread of Santa Luċija directly into the junction.
  if(x>414&&x<442)level=mix(level,along(lucia,z),landing)
  let result=mix(base,level,weight)
  if(x>343&&x<365&&z>226.58){
    // A level terrace stands over the bar beside the lower sixteen steps.
    // In the raster its retaining wall was spread across the road.
    const edge=351.86+(z-227)*.224
    const terrace=ease((x-343)/4)*ease((edge+.16-x)/.37)
    const stairs=ease((x-edge+.2)/.37)*ease((365-x)/5)
    const lower=-17.69-.199*Math.max(0,z-226.58)
    const cover=ease((z-226.58)/2.05)
    result=mix(result,-15.75,cover*terrace*ease((241.3-z)/2.17))
    result=mix(result,lower,ease((z-226.58)/1.27)*stairs*ease((244-z)/3.15))
  }
  return result
}
