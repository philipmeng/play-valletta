// The parking apron above German Curtain is roughly 18 m higher than
// Triq il-Lanċa. The sampled terrain includes both levels in a single
// cell. Put the change of level inside the two retaining walls.
export const lip=[[552.29,-305.96],[568.073,-310.427],[582.295,-314.19],[595.548,-317.996],
  [609.724,-322.029],[622.12,-326.091],[635.164,-330.266],[646.55,-334.11]]
const nz=[[647.06,-311.03],[670.35,-311.45],[683.8,-311.985],[706.51,-313.377],[717.18,-313.72]]
const smooth=t=>t>=1?1:t<=0?0:t*t*(3-2*t)
function along(line,x){
  let i=1
  while(i<line.length-1&&line[i][0]<x)i++
  const [a,b]=line[i-1],[c,d]=line[i]
  return b+(d-b)*(x-a)/(c-a)
}
export function boatGrade(x,z,level){
  // Keep the inshore side of the car park on the established section.
  if(x>546&&x<640){
    const d=z+318+.29*(x-596)
    const f=smooth(Math.min((x-546)/6,(640-x)/6,(d+5.6)/4.2,(12.5-d)/5))
    level+=(-24.49-.009*d-level)*f
  }
  const dx=x-(646.55+(z+337.63)*.01662)
  const lower=dx>0?along(nz,x)-z:along(lip,x)-z
  const y=-43.445+.565*smooth((x-553)/92)-.98*smooth((x-688)/32)
  // The top, eastern flank and northern face share a single closed corner.
  const distance=Math.min(Math.max(dx,along(lip,x)-z-.316),along(nz,x)-z+.59)
  const amount=smooth(Math.min((x-540)/14,(720-x)/5,(lower+3.9)/3,
    (z+366)/10,(z+362.8+.236*(x-594))/12+smooth((x-580)/38)))
  return level+amount*(y-level)*smooth((distance+.267)/.535)
}
