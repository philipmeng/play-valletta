// Footprints follow OpenStreetMap ways 400118196, 550913824 and nodes
// 4786980321, 4786980322, 4394978490. Local distances are in metres.
export const bellCentre=[797.38,363.40], bellAngle=Math.atan2(.834,-.552)
export const bellDeck=5.48, stairWidth=4.54, stairEnd=12.15, stairRise=3.45, risers=26
export const stairTop=Math.sqrt(bellDeck**2-(stairWidth/2)**2)
const circle=(x,z,r,n=24)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*Math.PI*2/n),z+r*Math.sin(i*Math.PI*2/n)])
export const barrakkaBlocks=[
  [[729.47,333.33],[737.78,336.30],[734.92,344.32],[726.62,341.34]],
  circle(712.04,332.47,4.51),circle(747.86,347.19,4.01),
  circle(742.59,358.44,.75,12)
]

// The stair flights meet the circular platform on two equal chords. The
// interpolated tread line passes through each step midpoint for a smooth walk.
export function bellRise(x,z){
  const dx=x-bellCentre[0], dz=z-bellCentre[1]
  const u=Math.abs(dx*Math.cos(bellAngle)+dz*Math.sin(bellAngle))
  if(u<=stairTop&&dx*dx+dz*dz<=bellDeck*bellDeck)return stairRise
  if(u>=stairEnd||Math.abs(dz*Math.cos(bellAngle)-dx*Math.sin(bellAngle))>stairWidth/2)return 0
  return Math.min(1,(stairEnd-u)/(stairEnd-stairTop))*stairRise
}
