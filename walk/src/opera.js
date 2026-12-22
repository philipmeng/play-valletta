// Txllxt TxllxT's 2017 street photograph supplies the carvings in the
// rusticated panels. The projected ornament is CC BY-SA 4.0, see sources.txt.
import * as T from 'three'
import {ground} from './route.js'

const cream=0xdbc7a1,steel=0x515653
const fragment=[
  [[448,577],[466,580],[466,605],[448,603]],
  [[503,624],[531,627],[531,648],[503,646]],
  [[448,705],[465,705],[465,728],[448,732]],
  [[398,626],[436,620],[436,646],[398,650]]
]
function reliefPatches(){
  return fragment.map(corners=>{
    const g=new T.PlaneGeometry(1,1),uv=g.attributes.uv
    ;[0,1,3,2].forEach((j,i)=>uv.setXY(i,corners[j][0]/960,1-corners[j][1]/988))
    return g
  })
}
// All masonry is laid out with a facade tangent and an outward normal so
// the mouldings, stairs and recessed gates turn both corners cleanly.
function wall(w,x,z,yaw,patches){
  const c=Math.cos(yaw),s=Math.sin(yaw)
  const pos=(u,d)=>[x+c*u+s*d,z-s*u+c*d]
  function box(u,y,d,a,h,t,m,tilt=0){
    const [px,pz]=pos(u,d)
    w.box(px,y,pz,a,h,t,m,yaw,tilt)
  }
  function relief(u,y,d,a,h,variant){
    const [px,pz]=pos(u,d)
    w.add(patches[variant%4],w.mats.rustication,px,y,pz,yaw,0,0,a,h,1)
  }
  function pier(u,lo,hi,width,d=0){
    box(u,(hi+lo)/2,d-.32,width,hi-lo,.74,'light')
    box(u,lo+.224,d+.072,width+.032,.47,.18,'stone')
    const n=Math.max(1,Math.round((hi-lo-.57)/.38)),dy=(hi-lo-.57)/n
    for(let j=0;j<n;j++){
      const y=lo+.466+(j+.5)*dy,k=Math.max(1,Math.round(width/.74))
      for(let t=0;t<=k;t++){
        const a=Math.max(0,(t-(j%2)*.5)/k),b=Math.min(1,(t+1-(j%2)*.5)/k)
        if(a>=b)continue
        const centre=u+((a+b)/2-.5)*width,L=(b-a)*width
        box(centre,y,d+.1,L-.012,dy-.017,.133,'light')
        box(centre,y,d+.172,L-.061,dy-.059,.046,cream)
        relief(centre,y,d+.196,L-.082,dy-.08,(t+j*7+Math.floor(Math.abs(u)*7))%3)
      }
    }
    for(const [y,a,h,t,m] of [[hi-.088,.06,.1,.25,'stone'],[hi+.011,.16,.138,.369,'light'],[hi+.12,.212,.109,.46,'light'],[hi+.255,.055,.167,.28,'stone']]){
      box(u,y,d+.033,width+a,h,t,m)
    }
  }
  function arch(u,lo,hi,r){
    const spring=hi-r-.355
    box(u,(hi+lo)/2,-.393,2*r+.1,hi-lo,.2,0x302e29)
    for(let j=-6;j<=6;j++){
      const a=j*r/6,H=spring+Math.sqrt(Math.max(0,r*r-a*a))-lo
      box(u+a,lo+H/2,-.259,.028,H,.038,steel)
    }
    for(let y=lo+.26;y<spring+.12;y+=.77)box(u,y,-.25,2*r,.046,.045,'iron')
    for(let j=0;j<19;j++){
      const a=Math.PI*(j+.5)/19,keystone=j===9
      const radius=r+.149, dx=Math.cos(a),dy=Math.sin(a)
      box(u+dx*radius,spring+dy*radius,-.081,(r+.28)*.163,keystone?.571:.318,keystone?.79:.536,j%2?'light':'stone',a-Math.PI/2)
      box(u+dx*(r+.035),spring+dy*(r+.035),.161,(r+.14)*.164,.071,.165,cream,a-Math.PI/2)
    }
    for(const side of [-1,1]){
      const k=u+side*(r+.149)
      box(k,(lo+spring)/2,-.022,.287,spring-lo,.427,'light')
      box(k,spring,.047,.408,.122,.397,'stone')
      box(k,lo+.182,.03,.394,.364,.44,'stone')
    }
    box(u,hi-.097,-.168,2*r+.62,.195,.49,'light')
  }
  function railing(u,y,width,d=-.08){
    for(const h of [.09,.88,.957])box(u,y+h,d,width,.032,.038,steel)
    const n=Math.ceil(width/.113)
    for(let j=0;j<=n;j++)box(u+(j/n-.5)*width,y+.48,d,j%10?.014:.047,.96,.031,steel)
  }
  return {box,pier,arch,railing,pos}
}
function column(w,x,z,base,h,capital=false){
  const cyl=(y,r1,r2,H,m='light',n=24)=>w.cyl(x,base+y,z,r1,r2,H,m,n)
  w.box(x,base+.224,z,1.279,.459,1.279,'stone')
  for(const [y,a,b,t] of [[.491,.692,.711,.112],[.591,.598,.675,.109],[.696,.589,.536,.115],[.791,.514,.603,.089]])cyl(y,a,b,t)
  const n=Math.ceil(h/1.18)
  for(let j=0;j<n;j++){
    const H=h/n,r=.505-.093*j/n
    cyl(.82+(j+.5)*H,r-.093/n,r,H-.004,'light',30)
  }
  if(!capital)return
  const y=.82+h
  cyl(y,.471,.456,.11);cyl(y+.252,.628,.442,.456,'stone')
  for(let j=0;j<16;j++){
    const a=2*Math.PI*j/16
    w.ball(x+.511*Math.cos(a),base+y+.248+(j%2)*.056,z+.511*Math.sin(a),.106,.216,.108,cream)
  }
  for(const s of [-1,1])for(const t of [-1,1])w.ball(x+s*.48,base+y+.482,z+t*.48,.174,.157,.174,'light')
  w.box(x,base+y+.587,z,1.329,.135,1.329,'light')
}
function stairs(w,f,u,lo,hi,width,depth){
  const n=Math.ceil((hi-lo)/.161),dy=(hi-lo)/n
  for(let j=0;j<n;j++){
    const k=(n-j)*depth/n
    f.box(u,lo+(j+.5)*dy,k/2,width+.042*(n-j),dy,k,'stone')
    f.box(u,lo+(j+.882)*dy,k,width+.05*(n-j),.056,.083,'light')
  }
  for(const s of [-1,1]){
    const a=u+s*(width/2+.226)
    f.box(a,lo+.279,depth*.49,.594,.621,depth+.147,'stone')
    f.box(a,lo+.552,depth*.472,.641,.114,depth+.135,'light')
    for(let j=0;j<24;j++){
      const t=j/23, h=lo+.991+(hi-lo-.168)*t*t
      f.box(a,(h+lo+.48)/2,depth*(1-t),.48,h-lo-.48,depth/21,'light')
      f.box(a,h,depth*(1-t),.568,.095,depth/19,'stone')
    }
    // Large scrolls at the foot of the stair balustrades.
    for(let j=0;j<28;j++){
      const r=.32-j*.0098,alpha=j*.329
      const [x,z]=f.pos(a,depth-.17+Math.cos(alpha)*r)
      w.ball(x,lo+.905+Math.sin(alpha)*r,z,.339,.091,.091,j%3?'light':cream)
    }
    const [x,z]=f.pos(a-s*.452,.05),[endX,endZ]=f.pos(a-s*.452,depth-.03)
    for(const [xx,zz,y] of [[x,z,hi],[endX,endZ,lo]])w.cyl(xx,y+.449,zz,.024,.024,.956,steel)
    const start=new T.Vector3(x,hi+.91,z),end=new T.Vector3(endX,lo+.91,endZ)
    const tangent=end.clone().sub(start),cylinder=new T.CylinderGeometry(.032,.032,tangent.length(),10)
    cylinder.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),tangent.normalize()))
    w.mesh(cylinder,steel,...start.lerp(end,.5).toArray())
  }
}
export function opera(w){
  const patches=reliefPatches(),x=142.4,deck=2.005
  w.block(x,38,32.94,60.1)
  w.box(x,.211,39.8,32.24,3.55,56.91,'stone')
  w.box(x,deck,39.66,32.8,.233,56.89,'light')
  const front=wall(w,x,9.83,Math.PI,patches),lo=ground(x,8)
  w.box(x,.115,11.19,19.56,3.536,1.82,'stone')
  for(let j=-2;j<=2;j++){
    front.arch(j*3.85,lo,deck-.2,.925)
    if(j<2)front.pier((j+.5)*3.85,lo,deck-.2,1.514)
  }
  front.railing(0,deck+.131,19.14)
  front.box(0,deck-.091,-.842,19.8,.432,1.94,'light')
  for(const s of [-1,1]){
    const f=wall(w,x+s*16.51,0,s*Math.PI/2,patches)
    const level=ground(x+s*15.8,8.48)
    stairs(w,front,12.83*s,level,deck+.13,4.022,3.545)
    front.pier(9.75*s,level,deck-.15,1.48)
    front.pier(15.909*s,level,deck-.15,1.437)
    w.box(x+s*15.8,.238,10.32,1.45,3.51,1.14,'light')
    column(w,x+s*9.758,10.44,deck+.183,7.37,s===-1)
    column(w,x+s*9.758,12.456,deck+.183,6.98,s===1)
    column(w,x+s*15.771,15.25,deck+.202,7.661,s===1)
    column(w,x+s*15.771,17.29,deck+.202,7.468,s===-1)
    w.block(x+s*12.82,8,5.3,3.61)
    // Side stairs descend towards the pavement on the cross streets.
    const stepFace=wall(w,x+s*13.74,12.51,s*Math.PI/2,patches)
    stairs(w,stepFace,0,ground(x+s*16.45,12),deck+.15,3.015,2.758)
    f.pier(-s*10.14,level,deck-.15,1.36)
    for(let j=0;j<12;j++){
      const z=15.81+4.477*j,u=-s*z,base=ground(x+s*16.51,z)-.128
      const top=deck-.135+Math.max(0,j-3)*.215
      f.pier(u,base,top,1.85)
      if(j<11){
        const v=u-s*2.239
        const H=top+.082-base
        if(H>2.48)f.arch(v,base,top,.968)
        else {
          f.box(v,base+H*.5,-.145,2.641,H,.476,'stone')
          f.box(v,base+.476,.103,1.396,.601,.128,0x423b31)
          for(let k=-4;k<=4;k++)f.box(v+k*.147,base+.477,.211,.026,.615,.037,'iron')
        }
        f.railing(v,top+.357,4.497)
        f.box(v,top+.159,0,2.755,.329,.488,'light')
      }
      if(j>0&&j%3===1)column(w,x+s*15.85,z,top+.31,j===10?4.532:.374+.816*Math.sin(17*j)**2)
      if(j%2===0){
        const X=x+s*14.61
        w.cyl(X,7.181,z,.086,.099,10.531,steel,8)
        for(let k=0;k<3;k++)w.box(X-s*.13,11.32+.293*k,z,.384,.217,.26,0x26282a)
        w.box(X,12.43,z,.346,.126,.285,steel)
      }
    }
    for(const h of [5.23,7.32,10.71])w.box(x+s*14.6,h,38.32,.037,.043,45.1,steel)
  }
  for(let j=0;j<11;j++){
    const y=2.38+j*.263,z=25.65-j*.989
    w.box(x,y,z,26.71,.334,1.015,0x76716b)
    for(let k=0;k<37;k++)if(k%13)w.box(129.34+k*.718,y+.372,z-.18,.645,.582,.136,0x454d4e)
  }
  w.box(x,2.329,45.22,26,.34,25.1,0x605852)
}
