// Both sides of the upper car park are on one shelf below Battery Street.
// On the harbour side, level the narrow pavement at each doorway before
// it meets the independently profiled carriageway. No change at the gate.
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const mix=(a,b,t)=>a+(b-a)*t
const ledges=[
  // [x,z, lengthwise direction, length, levels, shoulder, fade]
  [263.84,336.21,.7678,-.6407,23.847,-40.52,-39.376,1.08,2.49],
  [282.15,320.93,.7743,-.6328,43.047,-39.376,-34.698,1.22,2.87],
  [315.48,293.69,.7092,-.705,19.56,-34.698,-32.18,1.33,2.78]
]
export function liesseGrade(x,z,y){
  if(x<232||x>331||z<276||z>345)return y
  if(x<254&&z>312){
    const d=x-(236.71-(z-326.61)*(z>326.61?.137:.0978))
    const reach=smooth((d+2)/1.21)*smooth((7.13-d)/4.54)
    y=mix(y,-31.362-.062*(z-322),reach*smooth((z-312)/9.61)*smooth((345-z)/4))
    const face=(x-249.35)*.4064+(z-316.84)*.9137
    const depth=(249.35-x)*.9137+(z-316.84)*.4064
    const t=smooth((face+3.54)/3.56)*smooth((14.271-face)/3.57)
    y=mix(y,-32.248-.044*face,t*smooth((depth+1.36)/1.14)*smooth((5.5-depth)/3.61))
  }
  if(x<259||z<277)return y
  for(const [a,b,c,s,l,low,high,r,t]of ledges){
    const u=(x-a)*c+(z-b)*s,d=(z-b)*c-(x-a)*s
    if(u< -2.7||u>l+2.7||d< -2||d>r+t)continue
    const edge=smooth((u+2.7)/2.7)*smooth((l+2.7-u)/2.7)
    const level=mix(low,high,u/l)-.014*d
    y=mix(y,level,edge*smooth((d+2)/1.72)*smooth((r+t-d)/t))
  }
  return y
}
