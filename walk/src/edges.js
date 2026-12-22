import * as T from 'three'
import {bankReturn} from './forecourtPlan.js'
import {roamEdges,streetWalls} from './roaming.js'
import {masonry,melitaEastShell} from './melitaDescent.js'
import {daPippoCuts} from './daPippo.js'
import {gangSouthShell,saintPaulShell,jasonsSpan} from './gangBlock.js'
import {paints,shopCell} from './facade.js'

// Continue the existing façade atlas around the missing parts of the blocks.
// Heights, bays, shop fronts and limestone details are interpretive.
function frontage(w,atlas,ring,height,faces,seed){
  const [x,z]=ring[0],base=Math.min(...ring.map(p=>w.ground(...p)))-.65
  const roof=seed===4?9.2:seed===3?6.61:height+w.ground(x,z)
  let shellRing=ring
  if(seed===3){
    // Retain the collision perimeter at Da Pippo.
    const edge=0
    const [[a,b],[p,q]]=ring.slice(edge),length=Math.hypot(p-a,q-b)
    const point=(u,d=0)=>[a+((p-a)*u-(q-b)*d)/length,b+((q-b)*u+(p-a)*d)/length]
    const points=[]
    const cuts=daPippoCuts
    for(const [u,width,depth,h] of cuts){
      const l=u-width/2,r=u+width/2,cap=w.ground(...point(u))+h
      points.push(point(l),point(l,-depth),point(r,-depth),point(r))
      const [X,Z]=point(u,-depth/2)
      w.box(X,(cap+roof)/2,Z,width,roof-cap,depth,'stone',-Math.atan2(q-b,p-a))
    }
    shellRing=[...ring.slice(0,edge+1),...points,...ring.slice(edge+1)]
  }
  function build(outline,cap){
    const shape=new T.Shape(outline.map(([u,v])=>new T.Vector2(u-x,z-v)))
    const shell=new T.ExtrudeGeometry(shape,{depth:cap-base,bevelEnabled:false}).rotateX(-Math.PI/2)
    w.mesh(shell,seed%4===0?'light':'stone',x,base,z)
  }
  if(seed===5)melitaEastShell(w,ring,roof,build)
  else if(seed===6)gangSouthShell(w,ring,roof,build)
  else if(seed===7)saintPaulShell(w,ring,roof,build)
  else build(shellRing,roof)
  for(const k of faces){
    const [a,b]=ring[k],end=ring[(k+1)%ring.length]
    w.fence(a,b,...end,.29)
    if(seed===6||seed===7&&(k===0||k===1))continue
    // The round corner and last shop on Merchants belong to Grano's block.
    const [p,q]=seed===7&&k===5?masonry(w,end,ring[k]).at(jasonsSpan):end
    const length=Math.hypot(p-a,q-b),c=(p-a)/length,s=(q-b)/length
    const yaw=-Math.atan2(s,c),count=Math.max(1,Math.round(length/3.97))
    const at=(u,d)=>[a+c*u-s*d,b+s*u+c*d]
    const box=(u,y,d,width,h,depth,m)=>{
      const [X,Z]=at(u,d)
      w.box(X,y,Z,width,h,depth,m,yaw)
    }
    // Bespoke walls share the same masonry and fences.
    if(seed===0&&k===3||seed===3&&(k===1||k===5)||seed===4&&k===1||seed===5&&(k===0||k===7))continue
    const restaurant=seed===3&&k===0
    if(restaurant){
      w.recordFrontage?.('edges','W3',[a,b],at(5*length/count,0),5,k)
      w.recordFrontage?.('edges','W3',at(7*length/count,0),[p,q],count-7,k)
    }else w.recordFrontage?.('edges','W'+seed,[a,b],[p,q],count,k)
    box(length/2,roof-.32,.074,length+.24,.31,.49,'light')
    box(length/2,roof+.12,.01,length,.56,.29,'stone')
    box(length/2,roof+.46,.01,length+.17,.11,.45,'light')
    for(let j=0;j<count;j++){
      const u=length*(j+.5)/count, id=seed*7+k*11+j
      const tile=(level,d,width,h,row,index)=>{
        const [X,Z]=at(u,d)
        atlas.put(X,level,Z,c,s,width,h,row,index)
      }
      const y=w.ground(...at(u,0)),paint=(seed+k+Math.floor(j/3))%paints.length
      const shop=id%5===3||id%11===2
      const custom=restaurant&&(j===5||j===6)
      if(!custom){
        tile(y+.01,.055,shop?3.22:1.82,3.28,...(shop?shopCell(id%13):[3,paint]))
        box(u,y+3.35,.086,shop?3.46:2.1,.18,.38,'light')
      }
      for(let t=custom?1:0;t<3;t++){
        const level=y+4.44+3.71*t
        if(level+2.41>roof-.6)break
        const balcony=t===0&&id%4===0
        if(balcony){
          box(u,level+1.15,.413,3.17,2.47,.85,paints[paint])
          box(u,level+2.46,.466,3.35,.15,1.045,paints[paint])
          box(u,level-.17,.428,3.39,.26,1.12,'light')
        }
        tile(level,balcony?.848:.066,balcony?3.09:1.61,2.34,balcony?2:id%3===1?1:0,paint)
      }
    }
  }
}

export function buildEdges(w,atlas){
  streetWalls.forEach(([ring,h,faces],i)=>{
    // The oratory, its return and fences are part of the Jesuits’ Church.
    if(ring[0][0]!==604.4)frontage(w,atlas,ring,h,faces,i)
  })
  for(const [a,b] of roamEdges)closure(w,a,b)
  ramparts(w)
  streetDetails(w)

}

// A light, low iron chain between fluted posts keeps sightlines through each
// street mouth. Follow the grade at each post and let the chain sag between.
function closure(w,a,b) {
  const [x,z]=a,[p,q]=b,span=Math.hypot(p-x,q-z),count=Math.ceil(span/2.65)
  const at=t=>{
    const X=x+t*(p-x),Z=z+t*(q-z)
    return [X,w.ground(X,Z),Z]
  }
  const metal=0x343735,cap=0xa28554
  w.fence(...a,...b,.2)
  for(let i=0;i<=count;i++){
    const [X,Y,Z]=at(i/count)
    w.cyl(X,Y+.46,Z,.069,.093,.92,metal,10)
    w.cyl(X,Y+.087,Z,.121,.169,.174,'iron',10)
    w.cyl(X,Y+.81,Z,.081,.081,.066,cap,10)
    w.cyl(X,Y+.934,Z,.105,.098,.069,'iron',10)
    w.ball(X,Y+.997,Z,.089,.087,.089,metal,8)
    if(!i)continue
    const link=new T.QuadraticBezierCurve3(
      new T.Vector3(...at((i-1)/count)).add(new T.Vector3(0,.788,0)),
      new T.Vector3(...at((i-.5)/count)).add(new T.Vector3(0,.25,0)),
      new T.Vector3(X,Y+.788,Z)
    )
    w.mesh(new T.TubeGeometry(link,10,.022,5,false),metal)
  }
}

function ramparts(w) {
  // The two gate stair landings, the western flank of the bastions, and the
  // short return to the Exchange beside the western end of the garden rail.
  for(const s of [-1,1]){
    w.block(43.25,.8+s*39.7,5.52,12)
    w.fence(45,.8+s*45.7,45,.8+s*69.05,.49)
  }
  const banks=[[[45,-68.25],[45,-98]],bankReturn,[[134,235],[140.8,235]]]
  for(const bank of banks)for(let i=1;i<bank.length;i++){
    const [x,z]=bank[i-1],[a,b]=bank[i],length=Math.hypot(a-x,b-z),n=Math.ceil(length/3.12)
    const point=t=>[x+(a-x)*t,z+(b-z)*t]
    w.fence(x,z,a,b,.82)
    for(let j=0;j<n;j++){
      const p=point(j/n),q=point((j+1)/n),base=w.ground(...point((j+.5)/n))
      w.wall(...p,...q,base-2,2.94,.86,'dark')
      w.wall(...p,...q,base+.9,.17,1.09,'light')
      w.wall(...p,...q,base+.754,.072,.917,'stone')
    }
  }
}

function streetDetails(w){
  // Extend collision over scenery imported by republicVista, street-side
  // portico bases and the low return of the Barrakka Lift bridge.
  w.block(104.7,20.96,2.84,.62)
  w.block(71.5,23.64,2.84,.62)
  for(const x of [143.75,154.75])w.block(x,215.42,1.42,1.42)
  w.fence(118.6,318.3,138.3,309.9,3.06)
  w.fence(140.58,316.96,139.1,318.7,.39)
  w.wall(140.58,316.96,139.1,318.7,6,1.04,.41,'light')
  w.fence(152.02,118.41,152.02,170.1,.41)
  w.fence(166.97,88.5,166.97,92,.92)
  w.block(146.84,102.3,.63,1.61,-.19)
  // Ferreria's paired limestone shafts stand proud of the line of shop glass.
  for(const u of [1.5,4.5])for(const s of [-1,1]){
    const a=u*34.85/6+s*1.97
    w.block(126.23+a,-7.68+a*.014+.37,1.11,.59)
  }
}
