import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {pavingMaterial,strip} from './paulPaving.js'

// Two surveyed sides of the lane. It loses almost a metre of width
// between the café at the top and the last two carved pedestals.
export const luciaLeft=z=>425.87+(z-113.93)*1.27/51.35
export const luciaRight=z=>431.1+(z-114.5)*.4/50.8
export const luciaCentre=z=>(luciaLeft(z)+luciaRight(z))/2
const signs=[-1,1],pi=Math.PI
const first=114.52,last=165.21,half=1.063,edge=half+.181
const variety=i=>.5+.5*Math.sin(i*36.91+2.64*Math.sin(i*1.765))
const oxide=0x353436,wood=0x8f532f,white=0xede1c9,lead=0x414039

// Diamond grid with half-stones at the kerbs. The original corner proof
// measures 640 by 960. Use only individual flags from the bottom of the
// 2013 uphill photograph, avoiding the iron posts and the sky reflection.
function pavement(w){
  const mat=pavingMaterial(w,w.mats['slp-ascent'].clone())
  mat.color.setRGB(1.64,1.62,1.44)
  const floor=strip(w,mat,429,140)
  const slab=[[316,818],[282,834],[314,851],[352,835]]
  const grit=[[359,783],[318,800],[353,815],[396,800]]
  const ribbed=[[379,824],[338,840],[378,856],[417,840]]
  const count=192,step=(last-first)/count
  for(let i=0;i<=count;i++)for(let k=-4+(i%2);k<=4;k+=2){
    const z=first+i*step,x=k*half/4,t=variety(i*11+k)
    const photo=k===0?ribbed:t<.54?slab:grit
    const point=(l,d,j)=>{
      const Z=z+d*step,X=luciaCentre(Z)+x+l*half/4
      const [a,b]=photo[j]
      return [X,w.ground(X,Z)+.024,Z,1,a/640,1-b/960]
    }
    const N=point(0,-1,0),W=point(-1,0,1),S=point(0,1,2),E=point(1,0,3)
    const shade=.656+.218*t
    if(Math.abs(k)===4&&(i===0||i===count)){
      const centre=point(0,0,0)
      const a=k===4?W:E,b=i===0?S:N
      floor.quad(centre,a,b,b,shade,(i===0)!==(k===4))
    }else if(i===0)floor.quad(W,S,E,E,shade)
    else if(i===count)floor.quad(N,W,E,E,shade)
    else if(k===4)floor.quad(N,W,S,S,shade)
    else if(k===-4)floor.quad(N,S,E,E,shade)
    else floor.quad(N,W,S,E,shade)
  }
  floor.finish()
  const stone=strip(w,pavingMaterial(w,w.mats.light.clone()),429,140)
  for(const s of signs){
    // Three thin courses of small cream setts define the walking strip.
    const at=(z,u,h,t=1)=>{
      const x=luciaCentre(z)+s*u
      return [x,w.ground(x,z)+h,z,t]
    }
    for(let row=0;row<3;row++){
      const a=half+row*.0603,b=a+.0603,n=599+row*8
      for(let j=0;j<n;j++){
        const z=first+(last-first)*j/n,Z=first+(last-first)*(j+1)/n
        const shade=.49+.373*variety(j+13*row+71*s)
        stone.quad(at(z,a,.025,.61),at(Z,a,.025,.73),at(Z,b,.026),at(z,b,.026),shade,s<0)
      }
    }
    // Broad limestone treads flank the sloping lane. Lower the outside
    // edge by a few mm and bevel each lip, so the ridges catch the sun.
    const wall=s<0?luciaLeft:luciaRight
    const n=90
    for(let i=0;i<n;i++){
      const z=first+(last-first)*i/n,Z=first+(last-first)*(i+1)/n
      const width=t=>s*(wall(t)-luciaCentre(t))-edge
      const rise=Math.min(.101,w.ground(wall(z),z)-w.ground(wall(Z),Z))
      const profile=u=>{
        const h=.038+.009*u
        return [at(z,edge+width(z)*u,h,.81),
          at(Z-.026,edge+width(Z-.026)*u,h+rise-.003,1),
          at(Z,edge+width(Z)*u,h+rise-.013,.824),at(Z,edge+width(Z)*u,.017,.55)]
      }
      const sections=[0,.192,.594+.16*(i%2),1]
      for(let j=0;j<3;j++){
        const a=profile(sections[j]),b=profile(sections[j+1])
        const tint=.716+.213*variety(i+41*j+31*s)
        for(let l=0;l<3;l++)stone.quad(a[l],a[l+1],b[l+1],b[l],tint*(l===2?.598:1),s<0)
        if(!j){
          for(let l=0;l<2;l++){
            const low=p=>[p[0],w.ground(p[0],p[2])+.013,p[2]]
            stone.quad(a[l],low(a[l]),low(a[l+1]),a[l+1],.54,s<0)
          }
        }
        if(!i)stone.quad(a[0],b[0],at(z,edge+width(z)*sections[j+1],-.02),
          at(z,edge+width(z)*sections[j],-.02),.73,s<0)
      }
    }
  }
  stone.finish()
}

// Distances are from the adjacent wall. Leave the shop thresholds and
// the centre strip open, including opposite the two church doorways.
export const luciaTables=[
  [-1,117.31,1.489,'grano'],[1,120.36,1.01,'bar'],[-1,121.12,1.408,'grano'],
  [-1,124.207,1.521,'shade'],[-1,127.321,1.396,'piadina'],[1,129.422,1.205,'red'],
  [-1,132.895,1.451,'linen'],[-1,135.74,1.401,'wine'],[-1,139.172,1.309,'linen'],
  [-1,143.592,1.142,'cheers'],[1,150.953,.947,'orange'],[1,157.024,.875,'orange']
]
const red=0x8b3631,orange=0xe15724,oat=0xc4b99d
const paired=([x,z],s,delta)=>[x+s*.172,z+delta*.176]
function cafe(w,f,k){
  const [s,z,d,type]=luciaTables[k]
  const x=(s<0?luciaLeft(z):luciaRight(z))-s*d
  const wine=type==='wine',sweet=type==='orange',bar=type==='bar'
  const linen=type==='linen'||wine,grano=type==='grano'||type==='shade'
  const y=w.ground(x,z)+.056,rise=bar?1.007:.733
  const tint=sweet?orange:linen?0x697444:grano?0xb68d61:type==='cheers'?oat:0xe1d3bd
  const base=sweet?0xb24428:oxide
  const h=y+rise,r=bar?.276:sweet?.302:grano?.401:.347
  if(sweet){
    // The patisserie has thin red wire bases and bentwood carver chairs.
    for(let j=0;j<7;j++){
      const a=pi*2*j/7
      const rib=(v,t)=>[x+v*Math.cos(a),y+t,z+v*Math.sin(a)]
      annaWire(f,[rib(.233,.047),rib(.076,.306),rib(.069,.438),rib(.223,.719)],.009,base,9)
    }
    w.mesh(new T.TorusGeometry(.237,.012,5,20).rotateX(pi/2),base,x,y+.047,z)
  }else{
    f.column(x,h-rise/2,z,.033,.046,rise,base,9)
    f.column(x,y+.067,z,.193,.242,.096,base,13)
    f.column(x,h-.062,z,.144,.046,.072,base,9)
  }
  f.column(x,h,z,r,r-.006,.037,tint,grano?6:22)
  f.column(x,h-.026,z,r-.014,r-.017,.022,sweet?orange:wood,grano?6:22)
  if(linen){
    // Draped skirt with a scalloped lower edge and vertical folds.
    const cloth=new T.CylinderGeometry(r,.406,.365,36,3,1),pos=cloth.attributes.position
    for(let i=0;i<pos.count;i++){
      const v=.5-pos.getY(i)/.365,a=Math.atan2(pos.getX(i),pos.getZ(i))
      const k=1+v*.093*Math.cos(a*12)
      pos.setXYZ(i,pos.getX(i)*k,pos.getY(i)+.036*v*Math.sin(4*a+.45),pos.getZ(i)*k)
    }
    cloth.computeVertexNormals()
    f.solid(x,h-.187,z,cloth,tint)
  }
  for(const j of signs){
    const X=x+.053*j,zz=z+(bar?.469:.548)*j
    const Y=h-(bar?.296:.312),timber=sweet||bar||type==='cheers'
    const c=timber?wood:grano?0x373731:type==='red'?red:linen?0x455834:j===1?red:oat
    const leg=timber?0x65422d:lead
    f.column(X,Y,zz,.218,.206,.047,c,14)
    f.column(X,Y+.031,zz,.202,.208,.044,timber?0x4d505a:c,14)
    for(const side of signs){
      for(const sign of signs){
        const [p,q]=paired([X,zz],side,sign),b=w.ground(p,q)+.024
        f.bar(p,(b+Y)/2,q,.026,Y-b,.027,leg,.08*side,-.076*sign)
      }
      f.bar(X+side*.176,Y+.189,zz+j*.117,.024,.414,.023,c,0,.11*j)
    }
    if(!bar){
      const path=Array.from({length:11},(_,i)=>{
        const a=(i-5)*.399
        return [X+.207*Math.sin(a),Y+.32+.072*Math.cos(a),zz+j*.226*Math.cos(a)]
      })
      annaWire(f,path,timber?.022:.018,c,13)
      for(let i=2;i<9;i++){
        const [l,m,p]=path[i]
        f.bar(l,(m+Y)/2,p,.016,m-Y,.017,c)
      }
      if(timber)annaWire(f,path.map(([l,m,p])=>[l,m-.04,p]),.016,wood,13)
    }
    if(bar)w.mesh(new T.TorusGeometry(.192,.012,5,12).rotateX(pi/2),lead,X,Y-.277,zz)
    if(k%3===1&&j===-1)continue
    const p=x+j*.091,q=z+j*.149
    f.column(p,h+.029,q,.091,.078,.016,white,13)
    f.column(p,h+.078,q,.045,.031,.091,white,12)
    f.column(p,h+.124,q,.039,.039,.003,0x67402b,11)
    f.solid(p+.042*j,h+.079,q,new T.TorusGeometry(.021,.006,5,9),white)
  }
  if(grano||sweet){
    f.column(x+.167,h+.071,z,.034,.047,.097,sweet?0xeee9dc:0x64644e)
    for(let j=0;j<5;j++){
      const leaf=j*2.399
      f.bar(x+.166+.027*Math.cos(leaf),h+.149,z+.026*Math.sin(leaf),
        .019,.119,.015,j%2?0x425635:0x718153,.56*Math.cos(leaf),.54*Math.sin(leaf))
    }
  }
  w.block(x,z,2*r+.01,bar?1.424:1.631,0,bar?1.13:.925)
  if(type==='shade'||wine){
    const radius=wine?1.166:1.273,shade=wine?0x803937:0x908684
    f.column(x,h+1.008,z,.026,.028,2.021,wood)
    const canopy=new T.CylinderGeometry(.101,radius,.417,12,1,false)
    const Y=y+2.665
    f.solid(x,Y,z,canopy,shade)
    f.column(x,Y+.256,z,.031,.079,.132,wood)
    for(let i=0;i<12;i++){
      const a=pi*(i/6+.5),A=a+pi/6
      const u=x+radius*Math.cos(a),v=z+radius*Math.sin(a)
      annaWire(f,[[x,Y+.162,z],[x+.55*radius*Math.cos(a),Y-.027,z+.55*radius*Math.sin(a)],[u,Y-.223,v]],.011,wood,5)
      const U=x+radius*Math.cos(A),V=z+radius*Math.sin(A)
      w.wall(u,v,U,V,Y-.329,.121,.018,shade)
    }
  }
}

function fittings(w,f){
  for(const z of [119.42,123.985,129.27,140.915]){
    const x=luciaLeft(z)+.671,h=w.ground(x,z)+.035
    const profile=[[.232,0],[.277,.21],[.294,.442],[.279,.633],[.246,.854],[0,.854]]
    w.mesh(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),18),wood,x,h,z)
    for(const [a,r]of [[.078,.256],[.226,.282],[.657,.28],[.794,.264]]){
      f.column(x,h+a,z,r,r,.037,lead,18)
    }
    f.column(x,h+.856,z,.244,.244,.017,oxide,18)
    w.block(x,z,.545,.548,0,.899)
  }
  // The fine strings are visible over Grano in the afternoon, too.
  for(const [i,z]of [116.5,117.7,118.9,120.1,121.3,122.5,123.7,139.7,148.9].entries()){
    const a=luciaLeft(z),b=luciaRight(z),Y=w.ground(a,z)+(i<7?5.721:5.304)
    const point=t=>[a+(b-a)*t,Y-.34*4*t*(1-t),z-.323*t]
    annaWire(f,[point(0),point(.25),point(.5),point(.75),point(1)],.007,oxide,10)
    for(let j=1;j<15;j++){
      const [x,y,v]=point(j/15),h=.054+(j%3)*.023
      f.bar(x,y-h/2,v,.013,h,.014,lead)
      f.ball(x,y-h,v,.023,.034,.024,'luciaBulb',6)
    }
  }
  for(const z of [114.924,164.736])for(const s of signs){
    const x=luciaCentre(z)+.532*s,y=w.ground(x,z)
    const profile=[[.109,0],[.106,.063],[.084,.079],[.061,.642],[.091,.658],
      [.081,.726],[.104,.771],[.092,.795],[.052,.826],[.022,.847],[.007,.877]]
    w.mesh(new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),14),oxide,x,y,z)
    w.ball(x,y+.862,z,.033,.034,.033,lead)
    for(const h of [.109,.625,.791])w.cyl(x,y+h,z,.086,.091,.021,lead)
    for(const j of signs)w.mesh(new T.TorusGeometry(.039,.011,5,10),lead,x+.092*j,y+.732,z)
    w.block(x,z,.184,.184,0,.925)
  }
}
export function luciaLane(w,street){
  const f=annaFrame(w,street([0,0],[1,0]))
  pavement(w)
  for(let i=0;i<luciaTables.length;i++)cafe(w,f,i)
  fittings(w,f)
  f.finish()
}
