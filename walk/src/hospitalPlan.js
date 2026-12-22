// Old Hospital Street between the two junctions. Keep the crossfall of
// the underlying DTM and taper the footway back to the carriageway.
export const east=z=>856.37+(z-.18)*3.79/100.05
export const west=z=>848.4+(z-1.2)*4.8/98.63
export const kerb=1.18
export const lift=z=>.093*Math.max(0,Math.min(1,(z-1.48)*.65,(99.68-z)*.57))
export function hospitalFootway(x,z){
  if(z<1.48||z>99.68||x<854||x>861)return 0
  const d=east(z)-x
  return d<-.5?0:lift(z)*Math.min(1,Math.max(0,.5+(kerb-d)/.172))
}
