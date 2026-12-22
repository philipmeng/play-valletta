// Triq l-Għajn to Triq il-Lanċa. The protected crossing is measured along
// OSM way 136907644. The upper road runs across it, parallel to the sea.
const x0=761.18,z0=-172.60,c=.9706671648138456,s=-.24042723463087767
export const sallyStart=3.65,sallyEnd=29.3,sallyHalfWidth=2.30,sallyTop=-25.60
export const sallyAt=(u,v=0)=>[x0+c*u-s*v,z0+s*u+c*v]
export const sallyUV=(x,z)=>[c*(x-x0)+s*(z-z0),-s*(x-x0)+c*(z-z0)]
export const sallyDeck=[sallyAt(sallyStart,-3.42),sallyAt(sallyEnd,-3.42),
  sallyAt(sallyEnd,3.42),sallyAt(sallyStart,3.42)]
const clamp=n=>Math.max(0,Math.min(1,n))
const ease=n=>clamp(n)**2*(3-2*clamp(n))
const mix=(a,b,f)=>a+(b-a)*f

// Both the upper road and the sunken approach are continuous at the
// mouths of the vault. The final 1.86 m descent is on the short stair.
export function sallyFloor(u){
  if(u<3.65)return -33.56-.106*u
  if(u<29.3)return mix(-33.9469,-41.79,(u-3.65)/25.65)
  if(u<38.58)return mix(-41.79,-42.105,(u-29.3)/9.28)
  return -42.105-1.86*clamp((u-38.58)/3.3)
}
export function sallyUpper(x,z,base){
  if(x<762||x>792||z< -185||z> -169)return base
  const [u,v]=sallyUV(x,z)
  return u>=sallyStart-1e-7&&u<=sallyEnd+1e-7&&Math.abs(v)<=3.4200001?sallyTop:base
}
// Section under the road and at the foot of the English Curtain. The
// deep riser in this height field is inside the masonry. Navigation uses
// the deck above it and the inclined pavement between the side walls.
export function sallyGrade(x,z,base){
  if(x<749||x>883||z< -265||z> -84)return base
  const [u,v]=sallyUV(x,z),d=Math.abs(v)
  let h=base
  if(v> -81&&v<85&&u>18&&u<61){
    const span=ease((v+81)/13)*ease((85-v)/1.28)
    const quay=-42.13-1.73*ease((Math.abs(v)-6)/34)
    const landing=mix(quay,base,ease((u-36)/12))
    const level=mix(sallyTop,landing,ease((u-28.38)/1.21))
    h=mix(h,level,span*ease((u-18)/5))
  }
  if(u> -7&&u<51&&v> -64&&v<20){
    // The road against the east wall of the auberge is the upper level.
    const west=3.65+(v<0?-.08*v:.036*v)
    const upper=ease((u-west+1.02)/1.03)*ease((v+64)/7)*ease((20-v)/9)*ease((23-u)/3)
    h=mix(h,sallyTop,upper)
    if(u<3.65&&d<4.4)h=mix(h,-33.56-.106*u,ease((4.4-d)/1.4)*ease((u+7)/5))
    if(u>=-5&&u<=sallyEnd+3.5&&d<3.416){
      const blend=ease((3.416-d)/.616)*ease((u+5)/4.4)*ease((sallyEnd+3.5-u)/2.1)
      h=mix(h,sallyFloor(u),blend)
    }
    if(u>=sallyEnd&&d<17){
      // Lower carriageway, short return of stone steps and the outer quay.
      const landing=mix(-42.105,-43.965,ease((u-38.58)/3.3))
      const blend=ease((17-d)/11)*ease((51-u)/6)
      const centre=mix(landing,sallyFloor(u),ease((5.8-d)/3.5))
      h=mix(h,centre,blend)
    }
  }
  // The lookout marks the sharp corner where the wall turns east
  // along the sheltered basin. Keep the lower carriageway uninterrupted.
  if(x>804&&z> -108){
    const r=z+97.25+.025575*(x-810.02)
    const weight=ease((x-804)/5.71)*ease((883-x)/10)*ease((r+9.45)/5)*ease((7-r)/4)
    const low=mix(-43.94,-46.298,ease((x-837)/32))
    const inner=x>810.02?ease((r+.614)/1.089):Math.max(ease((r+.614)/1.089),ease((28.992-u)/.67))
    h=mix(h,mix(low,sallyTop,inner),weight)
  }
  return h
}
