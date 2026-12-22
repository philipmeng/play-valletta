import { allowed, collision, dist } from './route.js'
import { roamBlocks, roamOutline } from './roaming.js'
import {passages,passageAt} from './passage.js'

// Use the same radius as free movement. Compute a route when joining the guide
// or selecting a destination, never while walking or rendering the minimap.
const radius=.34, size=8
const bucket=n=>Math.floor(n/size)
const key=(i,j)=>i+65536*j
const indexes=new WeakMap()

// A point can pass the movement check while a long line to another valid
// point cuts across a corner. Keep the actual outlines and oriented collision
// boxes in small spatial buckets for continuous line-of-sight tests.
function obstacles(items){
  const previous=indexes.get(items)
  if(previous?.length===items.length)return previous
  const bins=new Map()
  function add(o,x0,z0,x1,z1){
    // A subsegment up to one bucket wide can be checked at its midpoint.
    const r=size/2+.001
    for(let i=bucket(x0-r);i<=bucket(x1+r);i++){
      for(let j=bucket(z0-r);j<=bucket(z1+r);j++){
        const k=key(i,j)
        let list=bins.get(k)
        if(!list){list=[];bins.set(k,list)}
        list.push(o)
      }
    }
  }
  for(const ring of [roamOutline,...roamBlocks]){
    for(let i=0;i<ring.length;i++){
      const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length]
      if(x===u&&z===v)continue
      add({x,z,dx:u-x,dz:v-z},Math.min(x,u),Math.min(z,v),Math.max(x,u),Math.max(z,v))
    }
  }
  for(const b of items){
    const dx=Math.abs(b.c*b.a)+Math.abs(b.s*b.b)+radius
    const dz=Math.abs(b.s*b.a)+Math.abs(b.c*b.b)+radius
    add({box:b},b.x-dx,b.z-dz,b.x+dx,b.z+dz)
  }
  const result={bins,length:items.length,visit:0}
  indexes.set(items,result)
  return result
}

// Test an entire swept disc in an oriented box's local frame. Both endpoints
// have already passed collision(). If the segment misses the rectangle itself,
// the minimum must occur at an endpoint or one of the four rectangle corners.
function hitsBox(p,dx,dz,len2,b){
  const x=p.x-b.x,z=p.z-b.z
  const a=x*b.c-z*b.s, c=x*b.s+z*b.c
  const u=dx*b.c-dz*b.s, v=dx*b.s+dz*b.c
  const gapX=Math.abs(a+.5*u)-Math.abs(u)*.5-b.a
  const gapZ=Math.abs(c+.5*v)-Math.abs(v)*.5-b.b
  if(gapX>=radius||gapZ>=radius)return false
  const normalGap=Math.abs(a*v-c*u)-b.a*Math.abs(v)-b.b*Math.abs(u)
  if(gapX<=0&&gapZ<=0&&normalGap<=0)return true
  if(normalGap>0&&normalGap*normalGap>=radius*radius*len2)return false
  for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2){
    const r=i*b.a-a,s=j*b.b-c, t=r*u+s*v
    if(t<=0||t>=len2)continue
    const cross=r*v-s*u
    if(cross*cross<radius*radius*len2)return true
  }
  return false
}

function visible(index,p,q,under=false){
  const dx=q.x-p.x,dz=q.z-p.z,len2=dx*dx+dz*dz
  if(!len2)return true
  // Two valid endpoints can both coincide with polygon vertices. Their
  // connecting chord may still run down the blocked side of that boundary.
  if(!allowed({x:p.x+dx*.5,z:p.z+dz*.5}))return false
  const divisions=Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/size)
  const visit=++index.visit
  for(let k=0;k<divisions;k++){
    const t=(k+.5)/divisions
    const list=index.bins.get(key(bucket(p.x+dx*t),bucket(p.z+dz*t)))
    if(!list)continue
    for(const o of list){
      if(o.visit===visit)continue
      o.visit=visit
      if(o.box){
        if(under&&o.box.sallyUpper)continue
        if(hitsBox(p,dx,dz,len2,o.box))return false
      }else{
        const det=dx*o.dz-dz*o.dx
        if(!det)continue
        const x=o.x-p.x,z=o.z-p.z
        const t=(x*o.dz-z*o.dx)/det
        if(t<=0||t>=1)continue
        const s=(x*dz-z*dx)/det
        if(s>=0&&s<=1)return false
      }
    }
  }
  return true
}

// A binary heap keeps large searches inexpensive without a dependency.
function enqueue(heap,link){
  let i=heap.length
  while(i>0){
    const j=(i-1)>>1
    if(heap[j].score<=link.score)break
    heap[i]=heap[j]
    i=j
  }
  heap[i]=link
}
function take(heap){
  const best=heap[0],last=heap.pop()
  if(heap.length){
    let i=0
    while(2*i+1<heap.length){
      let j=2*i+1
      if(j+1<heap.length&&heap[j+1].score<heap[j].score)j++
      if(heap[j].score>=last.score)break
      heap[i]=heap[j]
      i=j
    }
    heap[i]=last
  }
  return best
}

const directions=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[1,1],[-1,1]]
const passable=(p,items)=>allowed(p)&&!collision(p,items)

// Start at both ends. This also rejects a destination in an isolated pocket
// without flooding all of Valletta from the accessible side.
function search(from,to,items,index,step){
  const points=new Map(), heaps=[[],[]], ends=[from,to]
  function cell(i,j){
    const k=key(i,j)
    let p=points.get(k)
    if(p===undefined){
      p={i,j,x:i*step,z:j*step}
      if(!passable(p,items))p=null
      points.set(k,p)
    }
    return p
  }
  function insert(side,p,cost,previous){
    const target=ends[1-side]
    const dx=Math.abs(target.x-p.x),dz=Math.abs(target.z-p.z)
    const heuristic=Math.max(dx,dz)+(Math.SQRT2-1)*Math.min(dx,dz)
    const link={p,cost,previous,score:cost+heuristic}
    p[side]=link
    enqueue(heaps[side],link)
  }
  for(let side=0;side<2;side++){
    const start=ends[side], i=Math.floor(start.x/step),j=Math.floor(start.z/step)
    // Never round a player through a wall. Attach only nearby cells reachable
    // from the exact start or target, including starts touching a railing.
    for(let x=i-1;x<=i+2;x++)for(let z=j-1;z<=j+2;z++){
      const p=cell(x,z)
      if(p&&visible(index,start,p))insert(side,p,dist(start,p),{p:start})
    }
  }
  for(let side=0;heaps[0].length&&heaps[1].length;side=1-side){
    const link=take(heaps[side]),p=link.p
    if(p[side]!==link)continue
    if(p[1-side]){
      const out=[]
      for(let a=p[0];a;a=a.previous)out.push(a.p)
      out.reverse()
      for(let b=p[1].previous;b;b=b.previous)out.push(b.p)
      return out
    }
    for(let k=0;k<8;k++){
      const [dx,dz]=directions[k]
      const q=cell(p.i+dx,p.j+dz)
      if(!q)continue
      const cost=link.cost+(k<4?step:step*Math.SQRT2)
      if(q[side]&&q[side].cost<=cost+1e-8)continue
      if(visible(index,p,q))insert(side,q,cost,link)
    }
  }
  return null
}

function smooth(index,path){
  const start=path[0],out=[{x:start.x,z:start.z,d:0}]
  const last=path.length-1
  for(let i=0;i<last;){
    // Expand a visible interval, then refine its far end. Every shortcut
    // undergoes the same swept-disc test as the original grid edges.
    let lo=i+1,hi=Math.min(i+2,last)
    while(hi>lo&&visible(index,path[i],path[hi])){
      lo=hi
      hi=Math.min(i+2*(lo-i),last)
    }
    while(hi-lo>1){
      const j=(lo+hi)>>1
      if(visible(index,path[i],path[j]))lo=j
      else hi=j
    }
    const p=path[lo],prev=out.at(-1),length=dist(prev,p)
    if(length>0)out.push({x:p.x,z:p.z,d:prev.d+length})
    i=lo
  }
  return out
}

function surfacePath(from,to,colliders,index){
  if(visible(index,from,to))return smooth(index,[from,to])
  // Broad streets and squares normally need one search. Finer passes preserve
  // narrow public passages between pillars and around the garden gateway.
  for(const step of dist(from,to)>175?[2,1,.5,.25]:[1,.5,.25]){
    const path=search(from,to,colliders,index,step)
    if(path)return smooth(index,path)
  }
  return null
}

// The two underpasses are straight, disjoint corridors. Bind every
// underground leg to a single pair of mouths. A journey between vaults
// must first emerge, take an ordinary surface route and enter the other
// one. Smoothing never joins points on opposite sides of a parapet.
export function findPath(from,to,colliders){
  if(!passable(from,colliders)||!passable(to,colliders))return null
  const index=obstacles(colliders)
  const start=from.under&&passageAt(from.x,from.z),end=to.under&&passageAt(to.x,to.z)
  if(!start&&!end&&visible(index,from,to))return smooth(index,[from,to])
  const options=[]
  function include(legs){
    let bound=0
    for(const [a,b] of legs)bound+=dist(a,b)
    options.push({legs,bound})
  }
  if(start&&start===end)include([[from,to,true]])
  // A path can visit each short tunnel at most once. Rank alternatives
  // by their straight-line lower bound before doing any street searches.
  function extend(a,legs,remaining){
    if(end){
      for(const b of end.mouths)include([...legs,[a,b],[b,to,true]])
    }else include([...legs,[a,to]])
    for(const tunnel of remaining){
      const rest=remaining.filter(p=>p!==tunnel)
      for(const [i,b] of tunnel.mouths.entries()){
        const c=tunnel.mouths[1-i]
        extend(c,[...legs,[a,b],[b,c,true]],rest)
      }
    }
  }
  const remaining=passages.filter(p=>p!==start&&p!==end)
  if(start)for(const a of start.mouths)extend(a,[[from,a,true]],remaining)
  else extend(from,[],remaining)
  // On a nearly straight approach to a tunnel, try the short surface
  // legs first. Searching all the way around the retaining wall is costly.
  const direct=!start&&!end?options.shift():null
  options.sort((a,b)=>a.bound-b.bound)
  if(direct){
    const i=options.findIndex(p=>p.bound>direct.bound+9)
    options.splice(i<0?options.length:i,0,direct)
  }
  let best=null,limit=Infinity
  const cache=new Map()
  function street(a,b){
    let exits=cache.get(a)
    if(!exits)cache.set(a,exits=new Map())
    if(!exits.has(b))exits.set(b,surfacePath(a,b,colliders,index))
    return exits.get(b)
  }
  for(const {legs,bound} of options){
    if(bound>=limit-1e-7)continue
    if(legs.some(([a,b,under])=>under&&(!passable(a,colliders)||!passable(b,colliders)||!visible(index,a,b,true))))continue
    const path=[{x:from.x,z:from.z,...(start?{under:true}:{}),d:0}]
    function push(p){
      const prev=path.at(-1),length=dist(prev,p)
      if(length>0)path.push({x:p.x,z:p.z,...(p.under?{under:true}:{}),d:prev.d+length})
    }
    let remain=bound,ok=true
    for(const [a,b,under] of legs){
      if(under){
        push({x:(a.x+b.x)/2,z:(a.z+b.z)/2,under:true})
        push(b)
      }else{
        const segment=street(a,b)
        if(!segment){ok=false;break}
        for(let i=1;i<segment.length;i++)push(segment[i])
      }
      remain-=dist(a,b)
      if(path.at(-1).d+remain>=limit-1e-7){ok=false;break}
    }
    if(ok){best=path;limit=path.at(-1).d}
  }
  return best
}
