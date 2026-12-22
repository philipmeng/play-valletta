// Road samples on the two sides of Il-Fossa, Malta DTM 2018. Keep the
// upper street and the lower landing separate across the curtain wall.
const limit=t=>Math.min(1,Math.max(0,t))
const ease=t=>limit(t)**2*(3-2*limit(t))
const blend=(a,b,t)=>a+(b-a)*t
function along(points,x){
  for(let i=1;i<points.length;i++)if(x<points[i][0]){
    const [a,y]=points[i-1],[b,h]=points[i]
    return blend(y,h,limit((x-a)/(b-a)))
  }
  return points.at(-1)[1]
}
const joseph=[[783,-24.4],[798,-25.6],[813,-27.6],[828,-29.6],[843,-31.47],
  [853,-31.66],[873,-32.61],[889,-33.6],[902,-34.32],[909,-34.46],[920,-34.34],[941,-33.71],[960,-33.57]]
const fountain=[[784,-26.55],[798,-27.6],[813,-29.6],[828,-31.5],[843,-31.93],
  [853,-32.6],[873,-33.65],[889,-34.54],[904,-35.51],[923,-35.64],[941,-35.41],[958,-34.83]]
const hospital=[[4,-25.65],[12,-26.6],[20,-27.59],[28,-28.63],[40,-30.59],[46,-31.53]]
const north=[[7,-26.72],[9,-26.96],[16,-28.29],[23,-29.62],[30,-31.09],[37,-32.61],[46,-34.39],[50,-34.46]]
const steps=[[7,-23.69],[10,-24.25],[16,-26.34],[22,-28.25],[29,-30.47],
  [30,-30.61],[33,-30.65],[40,-32.02],[48,-33.64],[52,-33.71]]
export const curtainLine=x=>-76.74-.046*(x-852)
export function fossaLevel(x,z,base){
  const t=-z
  if(t<6||x<779||x>981||t>88)return base
  const j=along(joseph,x),h=along(fountain,x)
  const low=blend(j,h,limit((t-48.4-.032*(x-852))/22))
  // Separate transverse profiles on the three descents. The middle of
  // each flight has no lateral roll, including the dogleg at the laundry.
  const approach=along(hospital,t)+j+31.66
  let y=blend(base,approach,ease((x-792)/51)*ease((t-6)/5))
  y=blend(y,along(north,t),ease((x-858)/43))
  const flight=blend(along(steps,t),base,(1-ease((t-9)/16))*ease((Math.abs(x-946)-3)/7))
  y=blend(y,flight,ease((x-916)/20))
  y=blend(y,low,ease((t-39-.04*(x-852))/8))
  const back=z-curtainLine(x)
  const crown=-25.57-.0015*(x-895)
  y=blend(y,crown,ease((.56-back)/1.01))
  return blend(base,y,ease((t-6)/3)*ease((88-t)/4)*ease((x-779)/20)*ease((981-x)/24))
}
