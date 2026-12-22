import * as T from 'three'
import {sprigs} from './gardens.js'
import {streetTrees,tube} from './lowerBarrakka.js'
import {batteryAxis,batterySkew,batteryBreaks} from './batteryGrade.js'

// Coordinates are fixed to the fronts of the houses. The step noses are
// normal to the street, not parallel to a grid axis. In Savynomad's views
// the steps flatten out at nos 51–53 and again by the circular iron lid.
// Only the middle flight can be counted end to end. The others are fitted.
export const batteryCourses=[35,6,17,6,16]
const town=[[247.63,251.79],[281.18,246.09],[290.07,245.57],[299.97,246.25]]
const sea=[[215.14,263.77],[258.38,258.20],[268.67,256.48],[277.8,255.01],
  [285.37,253.64],[292.8,252.28]]
function side(s,wall){
  const axis=batteryAxis(s)
  for(let i=1;i<wall.length;i++){
    const [a,b]=wall[i-1],[x,z]=wall[i]
    const gradient=(z-b)/(x-a)
    const d=(b-axis+gradient*(s-a))/(1-gradient*batterySkew)
    if(s+d*batterySkew<=x||i===wall.length-1)return d
  }
}
export function batteryPoint(s,d){
  return [s+batterySkew*d,batteryAxis(s)+d]
}
export function batteryEdges(s){
  return [side(s,town)-.023,side(s,sea)+.024]
}

const dark=0x423a2f,black=0x242522,metal=0x56554d
const noise=i=>{const r=Math.sin(i*37.831+.836)*31853.247;return r-Math.floor(r)}

// Draw many coursed stones in the same two batches. The battered riser
// and arris are from the Lascaris steps by the upper bend (Alexey Komarov).
// The tops retain the fine, metre-scaled limestone normal map.
function courseMesh(w,mat){
  const p=[],uv=[],colors=[],indices=[]
  function face(a,b,c,d,tone,patch){
    const n=p.length/3
    let i=0
    for(const [x,y,z]of [a,b,c,d]){
      p.push(x-270,y,z-253)
      if(patch)uv.push(patch[i++]/1920,1-patch[i++]/2880)
      else uv.push((x+z*.115)/2.2,(x*.115-z)/2.2)
      colors.push(tone,tone,tone)
    }
    indices.push(n,n+1,n+2,n,n+2,n+3)
  }
  function submit(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    g.setIndex(indices);g.computeVertexNormals()
    w.mesh(g,mat,270,0,253)
  }
  return {face,submit}
}

// [left, right, top] in the original 1920 × 2880 Lascaris photograph.
const risers=[
  [1122,1261,2535],[1285,1414,2535],[1437,1634,2541],
  [1146,1277,2590],[1326,1443,2591],[1479,1663,2599],
  [1093,1221,2639],[1244,1391,2644],[1474,1658,2652],
  [1085,1241,2684],[1327,1505,2688],[1536,1709,2694],
  [1081,1257,2728],[1283,1457,2734],[1529,1717,2746]
]
function stair(w){
  const mat=w.mats.light.clone()
  mat.name='Battery · limestone treads'
  mat.vertexColors=true
  mat.color.setRGB(1.03,1.23,1.48)
  delete mat.userData.uvScale
  const chalk=w.mats['bw-steps'].clone()
  chalk.color.setRGB(1.356,1.392,1.478)
  const slabs=courseMesh(w,mat),noses=courseMesh(w,chalk)
  let index=0
  for(let k=0;k<batteryCourses.length;k++){
    const m=batteryCourses[k],start=batteryBreaks[k],span=batteryBreaks[k+1]-start
    const flat=k%2===1
    for(let i=0;i<m;i++,index++){
      const a=start+i*span/m,b=start+(i+1)*span/m
      const [A,B]=batteryEdges(a),[C,D]=batteryEdges(b)
      const width=(B-A+D-C)*.5
      // Stagger the masonry through each landing. The channel at the
      // centre is shallow and continuous even where the joints move.
      const bands=[0]
      let u=.461+.428*noise(index*11)
      while(u<width-.41){bands.push(u/width);u+=.647+noise(index*3+u)*.48}
      bands.push(1)
      const profile=(t,offset)=>{
        const l=A+t*(B-A),r=C+t*(D-C)
        const pair=batteryPoint(a,l),edge=batteryPoint(b,r)
        const wear=Math.sin(Math.PI*t)**2
        const y=w.ground(...pair)+.028-.01*wear+offset
        const ground=w.ground(...edge)
        const lip=flat?ground+.03-.01*wear+offset:
          Math.min(y-.002,ground+.127)-.007*wear
        const bevel=flat?.007:.021+.012*noise(t+index)
        return [[pair[0],y,pair[1]],[edge[0]-bevel,lip,edge[1]+bevel*batterySkew],
          [edge[0],lip-(flat?.004:.014),edge[1]],[edge[0],ground-.04,edge[1]]]
      }
      for(let j=1;j<bands.length;j++){
        const key=71*index+j,v=bands[j-1],t=bands[j],gap=.005/width
        const shade=.803+.284*noise(key*17)
        const y=(noise(key*37)-.5)*.006
        const L=profile(v,y-.005),P=profile(v+gap,y),Q=profile(t-gap,y),R=profile(t,y-.005)
        slabs.face(L[0],P[0],P[1],L[1],.354)
        slabs.face(P[0],Q[0],Q[1],P[1],shade)
        slabs.face(Q[0],R[0],R[1],Q[1],.327)
        // Sample intact riser faces between real mortar joints, so that
        // extra dark seams never run across the centre of a model stone.
        const [start,stop,row]=risers[Math.floor(noise(key*11)*risers.length)]
        const span=(stop-start)*(.73+.27*noise(key*3))
        let px=start+noise(key*.68)*(stop-start-span),end=px+span
        if(noise(key*.211)<.5)[px,end]=[end,px]
        if(flat){
          slabs.face(L[1],R[1],R[2],L[2],shade*.81)
          slabs.face(L[2],R[2],R[3],L[3],shade*.61)
        }else{
          noses.face(L[1],R[1],R[2],L[2],1,[px,row-3,end,row-3,end,row,px,row])
          noses.face(L[2],R[2],R[3],L[3],1,[px,row,end,row,end,row+22,px,row+22])
        }
      }
    }
  }
  slabs.submit();noses.submit()
}

export const batteryPosts=[-1.89,.529,2.568].map(d=>batteryPoint(247.894,d))
function bollard(w,x,z){
  const y=w.ground(x,z)
  w.cyl(x,y+.028,z,.134,.145,.119,black)
  w.cyl(x,y+.39,z,.058,.089,.698,black)
  for(const [h,r,c]of [[.111,.108,metal],[.183,.091,black],[.604,.078,metal],[.691,.094,black]])
    w.cyl(x,y+h,z,r,r+.006,.034,c)
  w.ball(x,y+.78,z,.098,.102,.098,black,10)
  w.block(x,z,.194,.194,0,.851)
}

function cover(w){
  const [x,z]=batteryPoint(281.388,1.516),g=w.ground(x,z)-.032
  const h=(a,b)=>w.ground(a,b)+.018
  const tilt=Math.atan2(h(x+.23,z)-h(x-.23,z),.46)
  w.cyl(x,g+.032,z,.368,.382,.056,dark,32,tilt)
  w.cyl(x,g+.061,z,.342,.342,.022,metal,32,tilt)
  for(const r of [.126,.234,.312]){
    w.mesh(new T.TorusGeometry(r,.009,5,36).rotateX(Math.PI/2),dark,x,g+.075,z,0,tilt)
  }
  for(let i=0;i<20;i++){
    const a=i*Math.PI/10
    const p=x+.275*Math.cos(a),q=z+.275*Math.sin(a)
    w.box(p,h(p,q)+.026,q,.043,.011,.021,dark,-a)
    w.box(x+.18*Math.cos(a),g+.076+.18*Math.cos(a)*tilt,z+.18*Math.sin(a),.055,.011,.023,dark,.437-a)
  }
  w.box(x,g+.076,z,.144,.016,.071,dark,.31)
}

// The two uphill views of the middle flight show three separate tubs
// against the blank wall, and the handrail continuing round the turn.
function aloe(w,s,d,h,seed){
  const [x,z]=batteryPoint(s,d),y=w.ground(x,z)+.087
  const c=seed===1?0x615040:0x484545
  const r=.278*h
  w.cyl(x,y+.16*h,z,r,r*.745,.38*h,c,14)
  w.cyl(x,y+.33*h,z,r*1.06,r*1.04,.049*h,c,14)
  w.cyl(x,y+.354*h,z,r*.959,r*.96,.011,0x3a3024,14)
  w.block(x,z,1.76*r,1.76*r,0,h*.416)
  batteryLeaves(w,x,y+.35*h,z,h,seed)
}
const foliage=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
export function batteryLeaves(w,x,y,z,h,seed){
  // Thin, folded leaves taper towards a bent tip. Batch by colour with
  // the rest of the street furniture.
  const verts=[],indices=[],colors=[]
  for(let i=0;i<25;i++){
    const a=2.4*i+seed,cos=Math.cos(a),sin=Math.sin(a),t=i/25
    const length=h*(.745+noise(a)*.235),r=length*(.12+t*.392)
    const rise=length*(.895-t*.417)
    const col=new T.Color([0x47662c,0x456242,0x819951,0x334d30,0x637f3f][i%5])
    for(let k=0;k<=5;k++){
      const f=k/5,u=r*(.038+f**1.485),b=h*(.012+.034*Math.sin(f*Math.PI))*(k===5?.035:1)
      for(const side of [-1,0,1]){
        const n=verts.length/3
        verts.push(cos*u-sin*side*b,rise*(f-.68*t*t*f*f)+(side?0:b*.442),sin*u+cos*side*b)
        const tone=(.514+.517*f)*(side<0?.714:1)
        colors.push(col.r*tone,col.g*tone,col.b*tone)
        if(k&&side!==-1)indices.push(n-4,n-3,n,n,n-1,n-4)
      }
    }
  }
  const g=new T.BufferGeometry()
  for(const [key,array]of [['position',verts],['color',colors]])g.setAttribute(key,new T.Float32BufferAttribute(array,3))
  g.setIndex(indices);g.computeVertexNormals()
  w.mesh(g,foliage,x,y,z)
}
function fixtures(w){
  function onWall(s,reach,h){
    const [x,z]=batteryPoint(s,batteryEdges(s)[1]-reach)
    return [x,w.ground(x,z)+h,z]
  }
  for(const [i,s]of [270.489,274.215,279.802].entries())
    aloe(w,s,batteryEdges(s)[1]-.463,[1.066,1.21,.859][i],i)
  const inox=0xabaa9d
  const fixings=[274.827,276.613,278.707,279.51,281.344,283.3,285.461,287.027]
  for(let i=0;i<fixings.length;i++){
    const s=fixings[i],a=onWall(s,.147,.927)
    if(i)tube(w,onWall(fixings[i-1],.147,.927),a,.031,inox,.031,10)
    const b=onWall(s,.147,.839)
    tube(w,b,a,.016,metal)
    tube(w,onWall(s,0,.839),b,.019,metal)
    tube(w,onWall(s,.015,.839),onWall(s,.046,.839),.056,metal)
  }
  const s=275.173
  // Two struts spring from the same white mounting plate.
  const [x,y,z]=onWall(s,.067,4.945),colour=0xc7c0af
  w.box(x,y,z,.169,.648,.101,colour,.169)
  const end=onWall(s,1.696,5.31)
  tube(w,onWall(s,.078,5.144),end,.035,colour)
  tube(w,onWall(s,.078,4.716),onWall(s,.688,4.833),.024,colour)
  tube(w,onWall(s,.688,4.833),onWall(s,1.008,5.24),.023,colour)
  for(const [dy,a,b,c,m]of [[0,.298,.114,.711,colour],[-.069,.26,.041,.602,metal],[-.103,.223,.037,.518,0xf8f7e3]])
    w.box(end[0]-.026,end[1]+dy,end[2]-.151,a,b,c,m,.164,0,-.083)
  let seed=434
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const tx=229.46,tz=257.096
  const {tree}=streetTrees(w,w.ground(tx,tz),sprigs(w,rand),rand)
  tree(tx,tz,5.56,1.359)
}
export function batterySteps(w){
  stair(w)
  for(const [x,z] of batteryPosts)bollard(w,x,z)
  cover(w)
  fixtures(w)
}

