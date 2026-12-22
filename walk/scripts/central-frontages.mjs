// Run from walk/ with node scripts/central-frontages.mjs > /tmp/frontages.tsv.
// List only generic bays reachable from the main walk. A custom façade can
// still need work, so this is a fieldwork inventory, not a completion score.
import {buildDistrict} from '../tests/district.js'
import {allowed,collision} from '../src/route.js'
import {sideStreets} from '../src/roaming.js'
import {exterior} from '../src/centreMap.js'
import city from '../src/blocks.json' with {type:'json'}

const fronts=[]
const {colliders}=buildDistrict(null,(source,id,a,b,count,edge)=>{
  fronts.push({source,id,a,b,count,edge})
})

// Only test reachable pavement in the central survey area. Use the game's
// full collision radius, so points behind fences and in courtyards drop out.
const pitch=.25,left=-1,top=-188,width=3210,height=2048
const state=new Uint8Array(width*height),queue=new Uint32Array(state.length)
const index=(x,z)=>{
  const i=Math.round((x-left)/pitch),j=Math.round((z-top)/pitch)
  return i>=0&&i<width&&j>=0&&j<height?j*width+i:-1
}
const start=index(110,1)
queue[0]=start
state[start]=1
let end=1
for(let k=0;k<end;k++){
  const at=queue[k]
  for(const n of [at-1,at+1,at-width,at+width]){
    if(n<0||n>=state.length||state[n]||Math.abs(n%width-at%width)>1)continue
    const p={x:left+(n%width)*pitch,z:top+Math.floor(n/width)*pitch}
    if(!allowed(p)||collision(p,colliders)){state[n]=2;continue}
    state[n]=1
    queue[end++]=n
  }
}

// A stepped wall can be split into several sub-runs. Match each endpoint
// to the same parent segment, in the order used by the façade builder.
// Multiple outlines can share an OSM relation ID. Keep all of them.
const footprints=new Map()
for(const [id,,,ring]of city.blocks){
  if(!footprints.has(id))footprints.set(id,[])
  footprints.get(id).push(exterior(id,ring))
}
function edgeOf(id,a,b){
  let edge=-1,best=Infinity
  for(const ring of footprints.get(id))for(const [i,[x,z]]of ring.entries()){
    const [X,Z]=ring[(i+1)%ring.length],length=Math.hypot(x-X,z-Z)
    const offset=([u,v])=>Math.abs(Math.hypot(x-u,z-v)+Math.hypot(X-u,Z-v)-length)
    const error=offset(a)+offset(b)
    if(error<best){edge=i;best=error}
  }
  return edge
}

// A nearest parallel centreline is just a hint. Keep reviewed street names
// at junctions where a setback or short return can select the wrong side.
const reviewed=new Map([
  ...['261427487:1','261426821:0','261427498:4','261426805:2'].map(k=>[k,'St Frederick Street']),
  ...['261427498:0','261427498:5'].map(k=>[k,'St Frederick / Archbishop setback']),
  ...['27577949:2','27577949:3','27577949:4','33504672:1','33504672:2'].map(k=>[k,'Museum yard / review']),
  ['33504671:0','St John Street'],['33504671:1','St John Street'],
  [550906626,'Café Barrakka'],[31233185,'Malta Stock Exchange'],[436540217,'Kiosk at St John']
])
function street([px,pz],dx,dz){
  let best=7.5,hint=''
  for(const {name,points} of sideStreets)for(let i=1;i<points.length;i++){
    const [x,z]=points[i-1],[a,b]=points[i],vx=a-x,vz=b-z,len=Math.hypot(vx,vz)
    if(len<.3||Math.abs((dx*vx+dz*vz)/len)<.64)continue
    const t=Math.min(1,Math.max(0,((px-x)*vx+(pz-z)*vz)/(len*len)))
    const gap=Math.hypot(px-x-t*vx,pz-z-t*vz)
    if(gap<best){best=gap;hint=name}
  }
  return hint
}

const west=r=>Math.min(r.a[0],r.b[0])
fronts.sort((l,r)=>west(l)-west(r)||l.a[1]-r.a[1])
const write=fields=>console.log(fields.join('\t'))
write(['function','id','edge','x0','z0','x1','z1','metres','active_bays','reachable','street_hint','public_bays_0_based'])
let stretches=0,total=0
for(const {source,id,a,b,count,edge} of fronts){
  const [x,z]=a,[X,Z]=b,length=Math.hypot(X-x,Z-z),dx=(X-x)/length,dz=(Z-z)/length
  const at=(u,d)=>[x+dx*u-dz*d,z+dz*u+dx*d]
  function accessible(u){
    for(const shift of [0,-.48,.48])for(const d of [.72,1,1.35,1.75,2.15,2.55,3]){
      const [x,z]=at(u+shift,d)
      if(state[index(x,z)]===1)return true
      if(d===.72&&!allowed({x,z}))break
    }
    return false
  }
  const bays=[]
  for(let i=0;i<count;i++)if(accessible((i+.5)*length/count))bays.push(i)
  if(!bays.length)continue
  const e=edge??edgeOf(id,a,b)
  const republic=source==='streetFront'&&Math.max(Math.abs(z),Math.abs(Z))<10.1&&Math.abs(z-Z)<.24*length&&id!==436540217
  const hint=republic?'Republic Street':reviewed.get(id+':'+e)??reviewed.get(id)??street(at(length/2,2.66),dx,dz)
  write([source,id,e,...[x,z,X,Z,length].map(v=>Number(v.toFixed(3))),count,bays.length,hint,bays.join(',')])
  stretches++
  total+=bays.length
}
if(!fronts.length||!end)throw new Error('No frontage or street data available')
console.error(stretches+' stretches, '+total+' reachable bays')
