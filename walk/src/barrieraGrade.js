// The 2018 DTM puts the quay at 2–3 m, the first warehouse ridge
// at 13 m and the street above St Barbara's curtain at 23 m. The
// coarse terrain grid had averaged the three levels into a steep ramp.
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
const mix=(a,b,t)=>a+(b-a)*t
const line=(x,a,b,c,d)=>b+(x-a)*(d-b)/(c-a)
export const curtainZ=x=>x<469.94?line(x,363.09,276.85,469.94,288.85):line(x,469.94,288.85,548.41,296.09)
export const bastionLevel=x=>-20.68+.78*smooth((x-387)/106)
export const stepsZ=x=>line(x,372.2,281.35,434.07,288.27)
export function stepLevel(x){
  if(x<372.2)return line(x,345.97,-31.05,372.2,-29.3)
  if(x<405.3)return line(x,372.2,-29.3,405.3,-33.1)
  if(x<422)return line(x,405.3,-33.1,422,-37)
  return line(x,422,-37,434.07,-41.65)
}
export function barrieraGrade(x,z,y){
  if(x<282||x>699||z<264||z>381)return y
  if(x<548.6){
    // Both ends of the restaurant share a terrace, above the arched
    // seaward stores. The grade changes inside the building footprint.
    if(x<398&&z>279){
      const front=line(x,313.16,326.92,387.67,291.93)
      const shore=z-front
      const w=smooth((x-282)/19)*smooth((398-x)/10)
      const h=-44.37-.008*(x-313)
      y=mix(y,h-.025*shore,w*smooth((shore+4.44)/4.31)*smooth((14-shore)/6))
      const dx=x-292.38,dz=z-330.62
      const u=.833*dx-.554*dz,d=-.554*dx-.833*dz
      const deck=smooth((u+4.1)/3.5)*smooth((24.8-u)/4.95)*smooth((d+4.12)/3.4)*smooth((6.97-d)/5.12)
      y=mix(y,-39.56+u*.058,deck)
      // The stone landing continues round the glazed end door. The
      // previous interpolation let the road fall away under its sill.
      const landing=smooth((x-287.15)/3.5)*smooth((296-x)/3)*smooth((z-329.4)/2.5)*smooth((338.6-z)/3.43)
      y=mix(y,-39.75-.076*(z-332),landing)
    }
    const v=z-curtainZ(x)
    const strip=smooth((x-363.09)/9.85)*smooth((555.4-x)/7.8)
    if(v<0){
      // Keep the upper pavement at the level of the continuous parapet.
      const crown=bastionLevel(x)
      return mix(y,crown-.016*v,strip*smooth((v+10)/6))
    }
    if(x>365&&v<12){
      // A thin wedge between the buildings carries the long staircase.
      const stair=smooth((x-365)/9)*smooth((439.1-x)/5.03)
      const width=stepsZ(x)-z
      const outer=x<381.64?line(x,351.59,282.68,381.64,286.19):line(x,384.8,284.72,430.99,289.47)
      const shelf=smooth((outer+2.09-z)/1.82)
      y=mix(y,stepLevel(x)+.017*width,stair*shelf)
    }
    if(x>380&&v>0){
      const quay=-45.1-.26*smooth((x-396)/42)
      const toe=x<405.58?line(x,387.67,291.93,405.58,289.25):line(x,405.58,289.25,430.85,292.08)
      const edge=x<431?z-toe:mix(z-toe,v,smooth((x-431)/8))
      // Finish the fall inside the warehouse wall. If the paving
      // carries the gradient past the toe, peaks appear between bays.
      const s=smooth((x-380)/7.6)*smooth((edge+1.97)/1.31)*smooth((v+.15)/.49)
      y=mix(y,quay-.018*v,s*smooth((23-v)/9)*smooth((548.6-x)/6.32))
    }
    // The final flight turns out between parallel stone cheeks. Keep
    // both changes of level inside the masonry, including the triangular
    // landing beyond the last store. Along the treads there is one slope.
    if(x>428&&x<445&&v>0&&v<15){
      const a=x-434.07,b=z-288.27
      const u=.648812*a+.760949*b,d=.760949*a-.648812*b
      const base=-45.36-.018*v
      const landing=stepLevel(Math.min(x,434.07))-.017*b
      if(u<0&&x>430.87&&d> -1.53){
        const side=smooth((1.68-d)/.618),fade=smooth((x-430.87)/.985)
        y=mix(y,mix(base,landing,side),fade)
      }
      if(u>=0&&u<7.822){
        const flank=smooth((1.652-Math.abs(d))/.391)
        const ramp=-41.65-3.92*Math.min(1,u/7.042)
        const join=smooth((x-430.68)/1.48)
        y=mix(y,mix(base,ramp,flank),join*smooth((7.822-u)/.78))
      }
    }
    return y
  }
  // Landward archways of the Perellos stores, independently of the
  // road above. Keep the climb to Lower Barrakka on the uphill side.
  const v=z-line(x,551.95,298.29,680.22,344.28)
  if(x<686){
    const fade=smooth((x-548.6)/3.25)*smooth((686-x)/5.69)*smooth((v+5)/4.52)*smooth((8.7-v)/4.74)
    y=mix(y,-45.17+.37*smooth((x-614)/58)-.013*v,fade)
  }
  if(x>646&&z>333){
    // Continue the quay along the shallow shelf. Fade the road back
    // to the measured ramp before the Siege Bell crossing.
    const gain=smooth((x-647)/22)*smooth((699-x)/15)*smooth((v-.78)/2.36)
    const target=-44.74+.013*(x-655)+4.48*smooth((x-675)/24)
    y=mix(y,target,gain*smooth((v+5)/4)*smooth((16-v)/6))
  }
  if(x>646&&z>341){
    // The sanitary office is down by the water. The uphill road
    // splits away from its door line at the corner of the market.
    const off=z-line(x,659.82,352.08,687.15,363.25)
    const weight=smooth((x-646)/10.12)*smooth((699-x)/11.85)*
      smooth((off+7.71)/7.36)*smooth((17.9-off)/6.5)*smooth((381-z)/5)
    y=mix(y,-44.32+.45*smooth((x-661)/26)-.117*off,weight)
  }
  return y
}
