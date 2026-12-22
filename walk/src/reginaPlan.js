// The OSM boundary includes the covered walkway. Keep this plan independent
// of the renderer so collision, maps, the mass and shopfronts all agree.
export const arcadeDepth=5.042
// u measured along the original Republic front, starting at the square.
// [centre, clear opening, recess, rise, shop]
export const reginaBays=[
  [2.995,3.698,1.29,5.818,'case'],
  [8.154,4.061,2.519,5.824,'kingsway'],
  [12.793,2.735,1.724,4.319,'bar'],
  [16.089,2.775,1.947,4.428,'borg'],
  [19.024,1.784,.783,4.266,'office'],
  [22.402,3.284,2.247,4.897,'juice'],
  [27.911,3.191,2.628,5.213,'yole'],
  [32.777,3.243,1.346,5.713,'crystal'],
  [37.713,3.421,1.874,5.874,'swan']
]
export function republicEastPlan(source){
  const [[x,z],[X,Z]]=source,L=Math.hypot(X-x,Z-z)
  const t=(X-x)/L,v=(Z-z)/L,depth=arcadeDepth
  function meet([a,b],[c,d]){
    const m=(c-a)/(Math.hypot(c-a,d-b)),n=(d-b)/(Math.hypot(c-a,d-b))
    const l=depth/(m*v-n*t)
    return [[a+l*m,b+l*n],l]
  }
  const [start]=meet(source[0],source.at(-1)),[turn,end]=meet(source[1],source[2])
  const perimeter=[start,turn,...source.slice(2)]
  const at=(u,h=0)=>[x+t*u+v*(h+depth),z+v*u-t*(h+depth)]
  const lintels=reginaBays.map(row=>row.slice(0,4)),ring=[start]
  for(const [u,b,h]of lintels){
    const a=u-b/2,c=u+b/2
    ring.push(at(a),at(a,h),at(c,h),at(c))
  }
  ring.push(...perimeter.slice(1))
  return {ring,perimeter,lintels,end,depth}
}
