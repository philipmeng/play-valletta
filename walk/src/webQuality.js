import {BufferAttribute,Float32BufferAttribute} from 'three'

// Quantize unit vectors and linear RGB without reducing the precision of
// positions, UV coordinates or lighting values outside the unit interval.
export function webAttribute(name,values,size){
  const normal=name==='normal'
  if(!normal&&(name!=='color'||values.some(v=>v<0||v>1)))return new Float32BufferAttribute(values,size)
  const max=normal?32767:65535
  const encoded=normal?new Int16Array(values.length):new Uint16Array(values.length)
  for(let i=0;i<values.length;i++){
    encoded[i]=Math.round(Math.min(1,Math.max(-1,values[i]))*max)
  }
  return new BufferAttribute(encoded,size,true)
}

// Sample real frame intervals. Require several good windows to raise quality
// so a short pause or texture upload doesn't cause repeated resizes.
export function autoScale(mobile){
  const levels=mobile?[.5,.58,.68,.78,.9]:[.5,.58,.68,.78,.9,1]
  let level=mobile?2:3,elapsed=0,frames=0,fast=0
  return dt=>{
    if(dt>0){
      frames++
      elapsed+=dt
      if(elapsed>=2){
        const fps=frames/elapsed
        if(fps<(mobile?26:36))level=Math.max(0,level-1)
        fast=fps>(mobile?37:53)?fast+1:0
        if(fast>=3){level=Math.min(levels.length-1,level+1);fast=0}
        frames=elapsed=0
      }
    }
    return levels[level]
  }
}
