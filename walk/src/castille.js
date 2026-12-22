// Regional projections of Matthew Axiak's Auberge de Castille, Valletta 001.
// The texture coordinates and relief adaptation are CC BY-SA 4.0, see sources.txt.
import * as T from 'three'

const scale=50.85/(3744-205)
const X=u=>(u-1974.5)*scale, Y=v=>(2185-v)*scale
const front=152.45,mid=144.3
const windows=[447,705,965,1295,1619,2333,2657,2980,3238,3499]
const pilasters=[260,1140,1447,2498,2811,3700]
const ramp=(v,a,b)=>Math.max(0,Math.min(1,(v-a)/(b-a)))
const band=(n,a,b,feather=4)=>ramp(n,a-feather,a)*ramp(n,b+feather,b)
function relief(u,v,centre){
  const x=Math.abs(u-1974.5)
  let d=.08
  for(const a of pilasters)if(Math.abs(u-a)<50)d+=band(Math.abs(u-a),0,29)*.114
  d+=band(v,780,806)*.38+band(v,780,835)*.24+band(v,804,917)*.16+band(v,910,949)*.08
  d+=band(v,1534,1584)*.18+band(v,1535,1548)*.112
  const dx=Math.min(...windows.map(p=>Math.abs(u-p)))
  if(dx<114){
    const hood=1152-70*Math.cos(Math.min(1,dx/80)*Math.PI*.49)
    d+=band(dx,0,91)*band(v,hood,1239)*.235+band(dx,0,95)*band(v,hood+22,hood+36)*.114
    d+=band(dx,0,73)*band(v,1206,1518)*.125-band(dx,0,48)*band(v,1269,1456)*.36
    d+=band(dx,48,87)*band(v,1339,1460)*.097+band(dx,0,92)*band(v,1464,1477)*.32
    d+=band(dx,0,64)*band(v,1648,2117)*.076+band(dx,0,75)*band(v,1603+dx*.38,1673)*.12
    d-=band(dx,0,44)*band(v,1684,1850)*.254+band(dx,0,48)*band(v,1937,2106)*.26
    d+=band(dx,0,73)*band(v,1858,1874)*.213
  }
  if(centre&&x<273){
    d+=band(x,0,211)*.16+band(x,0,163)*band(v,995,1495)*.22
    d+=band(x,0,86)*band(v,945,1105)*.31+band(x,0,139)*band(v,1110,1140)*.18
    d-=band(x,0,61)*band(v,1195,1442)*.517
    d+=band(x,0,242)*band(v,1420+x*.25,1597)*.42+band(x,0,224)*band(v,1558,1590)*.315
    // Two pairs of engaged columns, the hood and recessed arched entrance.
    for(const offset of [132,191]){
      const t=Math.abs(x-offset)
      d+=band(t,0,19)*band(v,1647,1976)*(.314+.246*Math.sqrt(Math.max(0,1-(t/20)**2)))
      d+=band(t,0,26)*(.56*band(v,1597,1662)+.46*band(v,1967,2024))
    }
    const r=Math.hypot(x,Math.max(0,1740-v))
    d+=band(r,86,110)*band(v,1625,2019)*.146-band(r,0,84)*band(v,1648,2020)*.48
  }
  return d
}
// Explicit seams let unobstructed stone replace street furniture and passers-by.
// No sky or foreground is projected. Relief remains continuous across the seams.
function panel(w,limits,source,pose,centre=false,step=8){
  const [left,top,right,bottom]=limits
  const nu=Math.ceil((right-left)/step),nv=Math.ceil((bottom-top)/step)
  const g=new T.PlaneGeometry(1,1,nu,nv),{position:p,uv}=g.attributes
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
    const k=j*(nu+1)+i, u=left+(right-left)*i/nu,v=top+(bottom-top)*j/nv
    const a=source===null?u:source[0]+(source[1]-source[0])*i/nu
    p.setXYZ(k,X(u),Y(v),relief(a,v,centre))
    uv.setXY(k,a/3949,1-v/2470)
  }
  g.computeVertexNormals()
  w.mesh(g,'auberge',...pose)
}
function crest(w){
  const edge=[[1692,784],[1699,700],[1767,679],[1798,644],[1796,577],[1779,536],[1829,534],[1867,502],[1916,480],[1975,471],[2030,480],[2081,502],[2125,535],[2172,536],[2157,587],[2166,645],[2184,669],[2209,685],[2260,705],[2266,784]]
  const shape=new T.Shape(edge.map(([u,v])=>new T.Vector2(X(u),Y(v))))
  const g=new T.ExtrudeGeometry(shape,{depth:1.37,bevelEnabled:false})
  const uv=g.attributes.uv,p=g.attributes.position
  for(let i=0;i<uv.count;i++){
    const u=p.getX(i)/scale+1974.5,v=2185-p.getY(i)/scale
    uv.setXY(i,u/3949,1-v/2470)
    if(p.getZ(i)>0)p.setZ(i,p.getZ(i)+.28*band(v,541,747,24)*Math.cos((u-1974)/63)**2)
  }
  g.computeVertexNormals()
  w.mesh(g,'auberge',front+.51,6,mid,-Math.PI/2)
}
export function buildAuberge(w){
  const face=[front,6,mid,-Math.PI/2]
  w.block(179,mid,52.9,51.5)
  w.box(179.24,14.62,mid,52.55,22.02,51.14,'stone')
  w.box(179,25.83,mid,53.14,.48,51.68,'light')
  w.box(179,26.12,mid,53.53,.151,52,'light')
  panel(w,[205,787,3744,1588],null,face,true,7)
  panel(w,[1709,1588,2240,2021],null,face,true,4)
  // Use the matching clean lower windows in place of the banners and lamp posts.
  let start=205
  for(const u of windows){
    const left=u-111,right=u+111
    if(u===2333)start=2240
    const l=Math.max(start,left),r=u===1619?1709:right
    if(start<l)panel(w,[start,1588,l,2108],[3078,3129],face,false,10)
    // The second clean source bay avoids a sliver of a tourist at the
    // outside edge of the original lower-storey pilasters.
    const src=u===447||u===705?447:2980
    panel(w,[l,1588,r,2108],[src+l-u,src+r-u],face,false,6)
    start=r
  }
  panel(w,[start,1588,3744,2108],[3627,3744],face,false,8)
  crest(w)
  // Return along the bus stop. Repeat only the ordinary bays, leaving a
  // single formal entrance on the fountain axis.
  const side=[179,6,170.01,0]
  for(let j=0;j<12;j++){
    const a=141+j*305.5,src=j%3===0?447:j%3===1?705:2980
    panel(w,[a,787,a+305.5,1588],[src-125,src+125],side,false,10)
    panel(w,[a,1588,a+305.5,2108],[2855,3105],side,false,10)
  }
  for(const [y,h,d] of [[5.72,2.59,.28],[7.041,.157,.396],[14.97,.117,.402],[25.93,.19,.59],[26.11,.116,.781]]){
    w.box(front+.18,y,mid,d+.82,h,51.225+d,'light')
    w.box(179,y,169.86,52.86+d,h,d+.54,'light')
  }
  w.box(front+.55,15.9,mid,.48,19.35,51.04,'stone')
  w.box(179,15.9,169.34,52.6,19.35,.45,'stone')
  // Twelve curved treads widen in plan as they reach the square.
  for(let j=0;j<12;j++){
    const width=8.24+(11-j)*.513,projection=2.21+(11-j)*.365
    const y=6.01+(j+1)*.19
    const shape=new T.Shape()
    shape.moveTo(-width/2,-.8);shape.lineTo(width/2,-.8)
    shape.lineTo(width/2,projection-.52)
    shape.quadraticCurveTo(0,projection+.525,-width/2,projection-.52);shape.closePath()
    const tread=new T.ExtrudeGeometry(shape,{depth:.217,bevelThickness:.013,bevelSize:.018,bevelSegments:1})
    tread.rotateX(-Math.PI/2);tread.rotateY(Math.PI/2)
    w.mesh(tread,j%4===0?'stone':'light',front,y-.217,mid)
  }
  w.block(149.3,mid,6.4,14.12)
  for(const s of [-1,1]){
    const z=mid+2.49*s
    w.box(151.18,8.57,z,1.65,.469,.655,0x473829)
    w.cyl(151.14,8.93,z,.178,.256,1.91,0x242829,18,1.456)
    for(const x of [150.23,150.57,151.5,151.88])w.cyl(x,8.93+(151.14-x)*.115,z,.228,.228,.078,'iron',18,1.456)
    for(const t of [-1,1])w.cyl(150.93,8.62,z+t*.387,.341,.341,.115,'iron',16,0,Math.PI/2)
  }
}

// The paired standards sit clear of both the splayed stairs and the main
// pedestrian line. Their four banners share the emblems made at City Gate.
export function standards(w){
  const iron=0x313537
  for(const s of [-1,1]){
    const x=145.74,z=144.28+8.1*s,y=w.ground(x,z)
    w.cyl(x,y+2.33,z,.064,.115,4.72,iron,12)
    w.cyl(x,y+.62,z,.141,.199,1.24,iron,10)
    for(const h of [.11,.31,.96,1.27,1.36,3.92,4.22])w.cyl(x,y+h,z,.161,.173,.096,iron,12)
    w.block(x,z,.456,.456)
    for(const t of [-1,0,1]){
      const p=z+.468*t,h=y+(t===0?5.31:4.91)
      w.cyl(x,y+4.42,p,.027,.037,.722,iron,8)
      if(t!==0)w.cyl(x,y+4.058,z+.234*t,.031,.031,.55,iron,8,0,1.12*t)
      w.cyl(x,h-.244,p,.168,.047,.147,iron,8)
      w.cyl(x,h,p,.199,.146,.409,0xc2b694,6)
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3
        w.cyl(x+.179*Math.cos(a),h,p+.179*Math.sin(a),.016,.014,.462,iron,6,-.105*Math.cos(a),.105*Math.sin(a))
      }
      w.cyl(x,h+.235,p,.246,.232,.054,iron,6)
      w.cyl(x,h+.371,p,.027,.251,.228,iron,6)
      w.ball(x,h+.505,p,.044,.073,.044,iron)
    }
    for(const t of [-1,1]){
      const map=w.scene.getObjectByName(t===-1?'Maltese flag':'European flag')?.material.map
      if(!map)continue
      const g=new T.PlaneGeometry(1,1,16,7),{position:pos,uv}=g.attributes
      const flag=new T.Mesh(g,new T.MeshLambertMaterial({map,side:T.DoubleSide}))
      flag.position.set(x,y+2.39,z+.11*t)
      w.cyl(x,y+3.016,z+.571*t,.021,.027,1.65,iron,8,0,t*.641)
      w.scene.add(flag)
      const wave=time=>{
        for(let j=0;j<uv.count;j++){
          const u=uv.getX(j),v=uv.getY(j),f=Math.sin(3*time-u*7+v+s+t*1.3)
          pos.setXYZ(j,-u*(.46+.133*f),.993*v-.49*u-.14*u*u+.069*u*f,t*(.742*v+1.136*u-.032*u*f))
        }
        pos.needsUpdate=true;g.computeVertexNormals()
      }
      wave(0);w.tick(wave)
    }
  }
}
