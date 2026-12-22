// Triq il-Batterija from the upper bend past the landings at the harbour. Coordinates in
// local metres, heights relative to City Gate. See planning/battery-row.md.
const ease=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const blend=(a,b,t)=>a+(b-a)*t

// Integrate a unit ramp whose slope eases in and out over r metres.
// This avoids a hump where the existing Melita pavement meets the fit.
function ramp(s,length,r){
  if(s<=0)return 0
  if(s>=length)return 1
  const a=Math.min(s,length-s)
  const q=(a<r?a*a/(2*r):a-r/2)/(length-r)
  return s<=length/2?q:1-q
}

// Chainage is the local x of the perpendicular dropped onto the straight
// part of Battery Street. From the three posts looking down, the first
// landing has doors 51–53 and the next a cast iron cover. The night view
// also shows the lowermost flight. The two intermediate levels are fits.
export const batterySkew=6.65/46.65
export const batteryAxis=x=>256.35-(x-244.15)*batterySkew
export const batteryBreaks=[248.19,266.42,269.94,279.51,283.30,292.06]
const levels=[-4.051544,-7.786,-7.847,-9.808,-9.871,-11.962]
function stairLevel(s){
  if(s<=batteryBreaks[0])return -3.33-.1786*(s-244.15)
  for(let i=1;i<batteryBreaks.length;i++){
    if(s> batteryBreaks[i])continue
    const a=batteryBreaks[i-1],b=batteryBreaks[i]
    return blend(levels[i-1],levels[i],(s-a)/(b-a))
  }
  // The former blend came back to the harbour survey in the middle
  // of the narrow street. That produced a second drop of over 35%.
  return -11.962-.139*(s-292.06)-.0025*Math.max(0,s-302)**2
}

// OSM 699411791 descends from Melita towards St John. A crossfall
// followed by a 3 m dip in the raster used to tilt every tread sideways.
// Anchor the profile to the 2018 terrain, then join the existing hotel
// threshold and St John landing in the last block.
export const ursulaAxis=x=>227.68-(x-244.88)*2.08/103
export function batteryLevel(x,z,level){
  if(x<=213||x>=349||z<=184||z>=274)return level
  const cross=z-ursulaAxis(x)
  if(cross<17){
    const target=1.8-(x-244.88)*(x<244.88?.109:.182)-.78*ease((x-323)/22)-.005*cross
    const weight=ease((x-213)/28)*ease((349-x)/6)*ease((z-184)/35)*ease((17-cross)/12)
    level=blend(level,target,weight)
  }
  if(x>=332||z<=227.68)return level
  const d=z-(x<244.15?256.35-(x-244.15)*4.84/24.98:
    x<290.8?256.35-(x-244.15)*6.65/46.65:
    x<302.57?249.7+(x-290.8)*1.21/11.77:250.91+(x-302.57)*2.17/33.54)
  // A least-squares fit to 0.5 m stations on the mapped road, using a
  // 3 x 3 median of the 2018 Planning Authority DTM. Rotate the slope
  // with the street so the two pavements meet a common cross section.
  const off=batterySkew/(1+batterySkew**2)
  const s=x-(z-batteryAxis(x))*off
  const target=x<244.15?-3.33-.1786*(x-244.15)+d*.025:
    blend(stairLevel(s),stairLevel(x)-d*.013,ease((x-292.6)/7))
  // The next street down the escarpment is Sant'Anton. Keep the fade
  // within the strip of buildings separating the two carriageways.
  const east=ease((332-x)/19.5)
  // The full-length fade originally left the top of Battery virtually
  // flat, followed by a 38% pitch in the middle. Join the established
  // garden level to the surveyed bend within the first three metres. Keep the
  // lower street's tangent through Melita and its crossfall at the drains.
  const uphill=Math.max(244.15-x,0)
  const offset=.124*(uphill<3?uphill*uphill/6:uphill-1.5)
  const along=ease((x-213.4)/2.95)*east
  const side=ease((d+15)/9.6)*ease((10.4-d)/5.6)
  let y=blend(level,target+offset,along*side)
  // Tie the last section of Melita into the shared junction. Keep
  // St Ursula and the hotel thresholds on their existing upper level.
  const dx=x-(244.15+.73*(256.35-z)/28.67)
  if(Math.abs(dx)<10&&z<256){
    const t=ease((10-Math.abs(dx))/6.3)*ease((256-z)/2.05)
    const junction=1.8-dx*(dx<0?.109:.182)
    // The eastern kerb meets the steps before the western one reaches
    // the bend. Shorten the whole eastern descent to meet that corner.
    const run=27.51-3.74*ease((dx-.14)/3.17)
    const arm=blend(junction,target+offset,ramp(z-227.68,run,2.6))
    const match=blend(level,arm,ease((z-227.68)/2.23))
    y=blend(y,match,t)
  }
  return y
}
