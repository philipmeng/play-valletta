// The courses turn in at the west corner. A single interpolated height
// between the two roads used to place the player halfway up the masonry.
// Local coordinates follow the break of slope in the Malta 2018 DTM.
export const seaward=x=>-298-.2*(x-421)
export const west=[410.42,seaward(410.42)],east=[490.46,seaward(490.46)]
export const flank=[405.52,-274.41],landing=[east[0],-306.72]
const slope=(west[0]-flank[0])/(flank[1]-west[1])
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
// Two-metre samples of the unmodified carriageway profile, starting
// at x438. The smoothed grid climbs almost a storey on its inland verge.
const road=[-42.55,-42.58,-42.64,-42.69,-42.7,-42.8,-43.02,-43.29,-43.53,
  -43.78,-43.91,-43.63,-43.26,-43,-42.87,-42.91,-43.01,-43.24,-43.42,-43.58,
  -43.32,-43.02,-42.89,-42.82,-42.83,-42.96,-43.3,-43.77]

export function mandraggGrade(x,z,base){
  if(x<403||x>east[0]||z< -319.1||z> -274)return base
  const coast=z-seaward(x),side=x-west[0]+slope*(z-west[1])
  const gap=Math.min(coast,side)
  if(gap>8.4||gap< -8)return base
  // Keep the steps from Marsamxett Street and the centre line of
  // Triq il-Lanċa on their original profiles. Only the wedge between
  // them is split. The break is concealed under the stone parapet.
  const upper=gap>.054
  let weight=smooth((x-403)/2.16)*smooth((-274-z)/4.5)
  if(upper)weight*=smooth((8.4-gap)/4.9)*
    (1-smooth((x-480)/10)*smooth((z-landing[1]+.93)/1.66))
  else {
    const reach=5.19+.021*(x-410)
    const face=smooth((coast+reach)/(2.55-1.21*smooth((x-438)/3)))
    const turn=smooth((side+6.59)/2.55)
    weight*=face*turn
  }
  // The eastern quay passes beyond the last return. At this end the
  // exposed foot of the wall rises to meet the existing bank.
  const top=-25.074-.22*smooth((x-430)/25)+.19*smooth((x-466)/22)
  const toe=-44.811+1.796*smooth((x-408)/13)+.383*smooth((x-420)/20)
    -.575*smooth((x-442)/21)
  let bottom=toe+3.73*smooth((z+295)/17)*smooth((413-x)/7)
  if(!upper&&x>=438){
    const j=(x-438)/2,i=Math.floor(j)
    const edge=road[i]+(road[i+1]-road[i])*(j-i)
    const verge=z+301.1+19*(x-408.13)/85.87
    weight=Math.max(weight,smooth(verge/.72)*smooth((x-438)/4.4))
    bottom+=(edge-bottom)*smooth((x-438)/4.4)*(1-smooth((verge-.6)/5))
  }
  if(!upper)weight*=smooth((z+319.1)/.35)*smooth((east[0]-x)/5.75)
  return base+((upper?top:bottom)-base)*weight
}
