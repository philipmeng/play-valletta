// The 4 m survey interpolates right across the escarpment. Keep the two
// tunnel mouths, pavement and the lift entrance on the wharf datum. The
// steep part of the blend is behind the mapped retaining walls.
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const toe=[[84,369],[113,366],[136,360.5],[144,357.42],[154,351.61],[184,354.76],[194,356],[212,355.54],[223,353.79]]
export function lascarisGrade(x,z,y){
  if(x<=84||x>=230||z<=348||z>=392)return y
  let i=1
  while(i<toe.length-1&&toe[i][0]<x)i++
  const [a,b]=toe[i-1],[c,d]=toe[i]
  const wall=Math.max(348,b+(d-b)*(x-a)/(c-a))
  if(z<=wall)return y
  const fade=smooth((z-wall)/Math.min(4.2,Math.max(2.41,(x-147)*.011+3.123)))*
    smooth((x-84)/17)*smooth((230-x)/7)*smooth((392-z)/4.87)
  const h=x<110?-45.867:x<167.8?-45.867+.867*(x-110)/57.8:
    x<194.6?-45+.3*(x-167.8)/26.8:-44.7+.9*(Math.min(223.99,x)-194.6)/29.39
  const kerb=x<143.45?374.39+(143.45-x)*.196:374.39-(x-143.45)*.126
  const harbour=smooth((z-kerb-1.75)/11.94)
  return y+fade*(h+(-46.148-h)*harbour-y)
}
