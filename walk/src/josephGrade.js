// On the French Curtain the OSM outlines for 261426839 and 261426791
// share a line. It is the TOP of a wall, not a sloping parking ramp.
// These points are also used for the masonry and the movement boundary.
import {curtainLine} from './fossaGrade.js'
const corner=960.45,returnX=987.44
export const terraceEdge=[[corner,curtainLine(corner)],[corner,-64.74],
  [returnX,-66.57],[returnX,-58.18],[1003.86,-58.89],[1011.91,-59.38]]
export const josephFlight={from:1002.23,to:1011.91,steps:37}
export const stairZ=x=>-55.377-.062*(x-1002.23)
const clip=t=>Math.min(1,Math.max(0,t))
const ease=t=>clip(t)**2*(3-2*clip(t))
const mix=(a,b,f)=>a+(b-a)*f
export function upperLevel(x,z){
  return -25.67+.0038*(x-953)+.73*ease((x-988)/26)+.044*Math.max(z+58,0)
}
// Door thresholds, the low road, two landings and the top of the flight.
// Use a common profile along each tread to prevent a sideways roll.
export function laneLevel(x,z){
  const {from,to}=josephFlight
  const road=-33.57+.014*clip((x-957)/22)*22+1.049*clip((x-972)/18)+1.202*clip((x-990)/12)
  const roll=-.083*Math.max(0,-z-55)*clip((964-x)/7)
  return mix(road+roll,upperLevel(to,stairZ(to)),clip((x-from)/(to-from)))
}
const line=(x,i)=>{
  const [a,b]=terraceEdge[i],[c,d]=terraceEdge[i+1]
  return b+(d-b)*clip((x-a)/(c-a))
}
export function josephLevel(x,z,base){
  const terrace=Math.min(x-corner,line(x,1)-z)
  const high=Math.max(curtainLine(x)-z,terrace,Math.min(x-returnX,line(x,x>1003.86?4:3)-z))
  const top=upperLevel(x,z)
  const y=mix(laneLevel(x,z),top,ease(.5+high/.78))
  const weight=ease((x-950)/7)*ease((1023-x)/8)*ease((z+89)/5)*ease((-z-39)/10)
  return mix(base,y,weight)
}
