// Harbour face of way 1329348838, cross-checked against the four passages
// of way 400118202. Local metres, © OpenStreetMap contributors, ODbL.
export const gateStart=[341.09,259.59],gateEnd=[355.68,267.35]
export const gateDepth=5.64,gateLength=Math.hypot(gateEnd[0]-gateStart[0],gateEnd[1]-gateStart[1])
const tx=(gateEnd[0]-gateStart[0])/gateLength,tz=(gateEnd[1]-gateStart[1])/gateLength
export const gatePoint=(u,d)=>[gateStart[0]+tx*u-tz*d,gateStart[1]+tz*u+tx*d]
export const openingEdges=[0,1.71,3.10,4.87,7.71,gateLength-7.71,gateLength-4.87,gateLength-3.10,gateLength-1.71,gateLength]
export const victoriaBlocks=[]
for(let i=0;i<openingEdges.length;i+=2){
  const a=openingEdges[i],b=openingEdges[i+1]
  victoriaBlocks.push([gatePoint(a,.21),gatePoint(b,.21),gatePoint(b,-gateDepth),gatePoint(a,-gateDepth)])
}

// The raster sees the road on the rampart, several metres above the two
// side passages. Use the Liesse centre-line slope across all four openings
// and return to the survey clear of both ends of the masonry.
const feather=t=>t<=0?1:t>=1?0:1-t*t*(3-2*t)
export const gateLevel=d=>-26.4-.312*d
export function victoriaGrade(x,z,level){
  if(x<325||x>374||z<238||z>286)return level
  const a=x-gateStart[0],b=z-gateStart[1],u=tx*a+tz*b,d=tx*b-tz*a
  const width=feather((Math.abs(u-gateLength*.5)-6.85)/10)
  const weight=width*feather(d>0?(d-3)/10:(-d-5.5)/12)
  return level+(gateLevel(d)-level)*weight
}
