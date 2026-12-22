// At the blue balcony in the 2025 photo, Fountain Street runs seven
// metres below the bus stop. Both roads meet near Old Bakery Street.
import {sallyAt,sallyUV,sallyTop} from './bavariaGrade.js'
const mix=(a,b,t)=>a+(b-a)*t
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t)
const edge=v=>3.832+.0096*v
const high=v=>sallyTop-.816*ease((v-19)/24)
export function gendusGrade(x,z,base){
  if(x<753||x>792||z< -185||z> -105)return base
  const [u,v]=sallyUV(x,z)
  if(v< -6.27||v>54||u< -2.8||u>15||Math.abs(v)<2.25)return base
  // At the junction the original sampled grade carries on beneath
  // the striped canopy. Meet it on the lane side of the last pier.
  const taper=ease((47.1-v)/9.8)
  const bottom=v<0?-33.704:-33.587+.092*v+.00114*v*v
  const cross=ease((u-edge(v)+.399)/.798)
  const weight=ease((u+2.8)/2.65)*ease((15-u)/7)*ease((v+6.27)/1.37)*ease((54-v)/7.8)
  // The lower lane turns across the approach just outside the arch.
  // Bring its crossfall in gradually, keeping the covered floor intact.
  const ramp=u<3.65?ease((Math.abs(v)-2.25)/1.60):ease((Math.abs(v)-3.416)/.18)
  return mix(base,mix(bottom,high(v),cross),weight*ramp*mix(taper,1,ease((u-1.45)/2.62)))
}
export function gendus(w,front){
  for(const [a,b] of [[-5.64,-3.411],[3.411,47.353]]){
    const f=front(sallyAt(edge(a),a),sallyAt(edge(b),b)),n=Math.ceil(f.L/1.293)
    w.fence(...f.at(0),...f.at(f.L),1.177)
    for(let i=0;i<n;i++){
      const u=(i+.5)*f.L/n,y=high(mix(a,b,(i+.5)/n)),h=1-.44*ease((a+u-42)/5.4)
      f.box(u,y-4.324,0,f.L/n+.029,8.862,1.153,'rough')
      f.box(u,y-.297,0,f.L/n+.028,.947,1.186,'dark')
      f.box(u,y+h/2-.052,0,f.L/n+.021,h,.976,'stone')
      f.box(u,y+h-.029,0,f.L/n-.006,.128,1.129,'light')
      if(i%5===1)f.box(u,y-.646,.598,.167,.152,.032,0x3d352e)
    }
  }
}
