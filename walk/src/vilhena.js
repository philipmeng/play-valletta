import * as T from 'three'
import {kerb,gallery,entry,lines,lintel,sash,rainpipe} from './christopher.js'
import {casement,balcony,frame,light} from './theatreStreet.js'
import {surface} from './storefront.js'
import {parked} from './parked.js'

const pale='light',stone='stone',iron=0x292928,tan=0xb09265,jade=0x1f4940,white=0xddd6bd
const signs=[-1,1],pi=Math.PI
const stairs=p=>['uc-stairs',429,644,p]
const east=p=>['uc-east',447,644,p]
const upperCase=stairs([17,24,89,97,84,180,16,125])
const bottomCase=east([389,100,445,95,445,192,389,193])
const wood=stairs([131,283,158,297,159,345,131,341])
const grate=stairs([17,287,44,297,44,345,14,342])
const shutters=stairs([99,295,117,299,117,334,99,330])

// Triq l-Arċisqof, way 27577705. The map records 70 steps. The photos
// place the first run on both sides of the traffic lane, then a landing
// and a single much broader flight to the kerb below the Vilhena lion.
export const archbishopSteps=[[224.25,268.23,53],[272.07,279.65,17]]
function stairsToShore(w){
  const v=[],ix=[]
  function plane(a,b,c,d){
    const i=v.length/3
    v.push(...a,...b,...c,...d);ix.push(i,i+1,i+2,i,i+2,i+3)
  }
  function tread(x,z,X,Z,base,top){
    const front=Z-.018
    const a=[x,base,z],b=[X,base,z],c=[X,top,front],d=[x,top,front]
    const q=[X,top-.009,Z],p=[x,top-.009,Z]
    const r=[x,top-.211,Z],t=[X,top-.211,Z]
    plane(a,d,c,b);plane(d,p,q,c);plane(p,r,t,q)
    plane([x,base-.21,z],r,d,a);plane(b,c,t,[X,base-.21,z])
  }
  for(const [start,end,count] of archbishopSteps){
    const two=count===53,step=(end-start)/count
    for(let j=0;j<count;j++){
      const z=start+j*step,Z=z+step
      const left=z<236.64?597.97+(z-224.09)*.07:598.85-.017*(z-236.64)
      const right=605.4+.0161*(z-224.37)
      const strips=two?[[left-.14,left+1.312],[right-1.326,right+.14]]:
        [[597.33-.407*(z-start),606.99+.135*(z-start)]]
      for(const [x,X] of strips){
        const cuts=two?2:Math.ceil((X-x)/1.26)
        const at=k=>x+(X-x)*(k+(k&&k<cuts?.18*Math.sin(j*2.37+k):0))/cuts
        for(let m=0;m<cuts;m++){
          const l=at(m),r=at(m+1)-.006,u=(l+r)/2
          const h=w.ground(u,z)+.025+.002*Math.sin(j*.8+m)
          tread(l,z,r,Z,h,Math.max(h-.043,w.ground(u,Z)+.116))
        }
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals()
  w.mesh(g,'paving')
}

// Loft the profile behind the photographed relief. Ring dimensions are
// traced from the 642 px study, excluding the pigeon, building and sky.
function lion(f,y){
  const rings=[[315,195,353,.24],[302,198,353,.319],[287,204,354,.375],
    [263,216,361,.388],[244,229,363,.379],[224,254,366,.333],
    [206,265,365,.298],[192,271,354,.26],[179,277,360,.229],
    [165,287,361,.214],[151,300,359,.191],[134,308,349,.156],[123,319,338,.06]]
  const v=[],uv=[],ix=[],N=28
  for(const [j,[row,l,r,b]] of rings.entries()){
    for(let i=0;i<=N;i++){
      const a=i*2*pi/N,x=(l+r+(r-l)*Math.sin(a))/2,k=v.length/3
      const mane=row>135&&row<222?.015*Math.sin(8*a+row/14):0
      v.push((x-278)*.00882,(315-row)*.0094,(b+mane)*Math.cos(a))
      uv.push(x/642,1-row/428)
      if(i&&j)ix.push(k-N-2,k-N-1,k,k-N-2,k,k-1)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals()
  f.solid(0,y,0,geo,'ba-lion')
  const curve=new T.Shape()
  curve.moveTo(-.237,.424);curve.bezierCurveTo(-.227,.132,-.171,-.209,0,-.425)
  curve.bezierCurveTo(.156,-.231,.273,.139,.213,.42);curve.quadraticCurveTo(0,.53,-.237,.424)
  const relief=new T.ExtrudeGeometry(curve,{depth:.077,bevelSegments:2,bevelSize:.013,bevelThickness:.014})
  const uv2=relief.attributes.uv,p=relief.attributes.position
  for(let j=0;j<p.count;j++){
    const a=p.getX(j),b=p.getY(j)
    uv2.setXY(j,(336+a*99)/642,1-(251-b*112)/428)
    p.setZ(j,p.getZ(j)-.69*a*a)
  }
  relief.computeVertexNormals()
  f.solid(.494,y+.581,.267,relief,'ba-lion')
}

function vilhena(w,front){
  // The wall's mapped vertex is behind the freestanding part of the shaft.
  // Put the drum a radius into the street so the shield clears the corner.
  const x=607.812,z=275.196,y=w.ground(x,z)
  const f=front([x,z],[x+1,z+.96])
  for(const [a,b,r,t,c] of [[-.872,.126,1.381,1.381,stone],[.126,.312,1.31,1.38,pale],
    [.312,1.04,1.203,1.212,stone],[1.04,1.159,1.097,1.207,pale],
    [1.159,1.255,.986,1.068,stone],[1.255,4.232,.971,.989,stone],
    [4.232,4.364,1.089,.985,pale],[4.364,4.529,1.161,1.113,stone],
    [4.529,4.657,1.102,1.231,pale],[4.657,4.787,1.279,1.292,stone],
    [4.787,4.879,1.183,1.24,pale],[4.879,5.011,.826,1.016,stone]]){
    f.solid(0,y+(a+b)/2,0,new T.CylinderGeometry(r,t,b-a,8).rotateY(pi/8),c)
  }
  for(let i=0;i<8;i++)f.solid(0,y+1.435+.376*i,0,new T.CylinderGeometry(.99,.99,.011,8).rotateY(pi/8),0x92765a)
  w.block(x,z,2.63,2.63,f.yaw)
  lion(f,y+5.013)
  for(const [a,b] of [[596.694,280.697],[600.033,280.678],[605.762,280.591]]){
    const v=w.ground(a,b)
    w.cyl(a,v+.378,b,.048,.075,.829,iron,9)
    for(const [h,r] of [[.09,.084],[.186,.075],[.686,.068],[.769,.064]])w.cyl(a,v+h,b,r,r,.046,iron,10)
    w.ball(a,v+.84,b,.073,.078,.073,iron)
    w.block(a,b,.157,.157)
  }
}

// Rebuild the narrow return on the south side of the lane. Three
// distinct gallery colours are visible between the corner and the bend.
const stepsDoors=[[2.06,1.207,.346,2.362],[6.498,1.131,.423,2.712],[11.687,1.281,.347,2.689],
  [16.971,1.197,.578,2.841],[21.446,1.074,.36,2.554],[26.678,1.303,.401,2.517],
  [31.746,1.139,.442,2.776],[36.831,1.274,.373,2.514],[41.677,1.353,.59,2.73]]
const eastDoors=[[3.545,1.493,.77,3.019],[8.879,1.137,.421,2.696],[14.59,1.353,.521,2.711],
  [20.982,1.335,.45,2.816],[27.324,1.168,.341,2.482],[34.417,1.343,.402,2.758],
  [41.013,1.146,.319,2.453],[48.189,1.256,.386,2.754],[55.442,1.184,.492,2.825],[61.563,1.294,.433,2.761]]
const runs=new Map([['261427490-3',stepsDoors],['261427490-4',eastDoors]])
export function vilhenaCuts(id,edge){
  return runs.get(id+'-'+edge)?.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
function disc(f,u,y){
  const rim=new T.CylinderGeometry(.277,.277,.044,28).rotateX(pi/2)
  f.solid(u,y,.161,rim,0xd8ccc0)
  f.solid(u,y,.188,new T.CircleGeometry(.253,28),0xa2201e)
  f.box(u,y,.195,.356,.071,.013,0xf0e8d2)
}
export {disc}
function utility(w,f,u){
  const y=f.grade(u)
  for(let i=0;i<2;i++){
    const x=u+(.38*i-.19)
    f.box(x,y+1.109,.131,.271,.507,.211,0xb9b3a5)
    f.box(x,y+1.197,.245,.185,.094,.018,0x444039)
    f.column(x,y+2.364,.109,.017,.017,2.029,iron)
  }
}
function stepHouses(w,f,bays){
  const finishes=[white,0xdabf7f,0x825338,white,0x6a4c36,0x53412e,jade,0x3f3c37,0xe0cbad]
  const offsets=[1.942,7.14,11.69,16.919,21.54,26.199,31.608,36.38,41.666]
  const heights=[11.51,11.51,11.51,10.05,9.28,8.039,7.04,5.915,4.673,4.673,4.673]
  for(let i=0;i<bays.length;i++)bays[i].roof=heights[i]
  for(const [i,x] of offsets.entries()){
    const m=finishes[i],g=f.grade(x),level=g+(i===0?4.214:3.819)
    entry(f,stepsDoors[i],i===0?tan:i===1?0x6e4023:m,i!==0)
    const roof=bays[Math.min(i+1,bays.length-1)].roof
    if(i===0||i===1||i===3||i===5||i===7){
      gallery(w,f,x,level,i===1?2.524:2.69,2.537,m,4,.919,i===1?wood:i?null:upperCase)
    }else {
      sash(w,f,x,level+.132,m,true)
      balcony(f,x,level,1.934,.826,iron)
    }
    const second=level+3.566
    if(i===1||i===4||i===6){
      sash(w,f,x,second,m,true);balcony(f,x,second,2.452,.837,iron)
    }else gallery(w,f,x,second,2.647,2.477,m,4,.875,i===8?bottomCase:null)
    if(second+5.579<roof){
      if(i===1||i===4||i===8)gallery(w,f,x,second+3.388,2.796,2.459,i===1?white:m,4,.982,i===8?bottomCase:upperCase)
      else sash(w,f,x,second+3.449,m,false,1.088,1.814)
    }
    if(i!==8){
      const t=(x+offsets[i+1])/2
      const v=f.grade(t)+1.901
      surface(f,i%3?grate:shutters,t,v-.673,.046,.921,1.219)
      frame(f,t,v-.066,.087,1.035,1.349,.085,stone,.132)
      for(let j=-3;j<=3;j++)f.box(t+j*.121,v-.065,.139,.021,1.171,.031,iron)
      if(i%3===0)rainpipe(f,t+.932,roof-.27)
    }
    if(i===0||i===4||i===7)light(w,f,x+.997,level-.596,.58)
  }
  for(const bay of bays)lintel(f,bay.centre,bay.roof-.203,bay.width,.249)
  lines(f,1.11,42.61,3.228)
  disc(f,43.437,f.grade(43.43)+2.976)
  utility(w,f,5.32)
}
function eastReturn(w,f,bays){
  const palette=[0xc4af86,0x3f5345,0x4b3a2d,0x572e24,0xae9b7c,0xe0cfab,0x284640,0x35383a,0x4b3930,0x643d35]
  for(const [i,door]of eastDoors.entries()){
    const [u]=door,g=f.grade(u),m=palette[i]
    entry(f,door,m,i!==3)
    const a=door[0]+(i===9?2.272:2.42)
    surface(f,grate,a,g+1.167,.067,1.005,1.387)
    frame(f,a,g+1.857,.124,1.18,1.53,.112,stone)
    for(let k=-3;k<=3;k++)f.box(a+k*.127,g+1.87,.151,.022,1.365,.043,iron)
    const t=g+4.024
    if(i%3!==0)gallery(w,f,u,t,3.361,2.539,m,5)
    else {casement(w,f,u,t+.088,1.355,2.45,m);balcony(f,u,t,i?2.059:6.851,.977,iron)}
    sash(w,f,a,t+.441,m,false,1.156,1.865)
    if(i%3===0||i===5)gallery(w,f,u,t+3.868,i?3.498:5.18,2.631,m,i?5:7,.938,i?null:bottomCase)
    else {sash(w,f,u,t+3.976,m,true);balcony(f,u,t+3.871,2.319,.873,iron)}
    if(i%2===0)rainpipe(f,a+.924,g+11.044)
    if(i%3===1)light(w,f,a+.813,g+3.046,.613)
  }
  for(const {centre:u,roof:r,width:b} of bays)lintel(f,u,r-.184,b+.03,.28)
  lines(f,.4,f.L-.4,3.49)
}


// Behind the lion the low, splayed corner facing the road belongs to
// a much shallower parcel than the tall houses across East Street.
function foundation(f,w,bays,edge){
  for(const b of bays)b.roof=-7.278
  if(edge===4){
    const g=-14.528
    for(const u of [3.158,7.078]){
      const x=u+.014
      f.box(x,g+1.41,.089,1.241,2.831,.148,0x714637)
      f.solid(x,g+2.822,.174,new T.CircleGeometry(.617,22,0,pi),0x693726)
      for(let i=0;i<11;i++){
        const a=(i+.5)*pi/11
        f.box(x+.724*Math.cos(a),g+2.822+.724*Math.sin(a),.157,.244,.199,.212,stone,a-pi*.5)
      }
      sash(w,f,x,g+4.016,jade,false,1.171,2.277)
      balcony(f,x,g+4.058,1.979,.778,jade)
      surface(f,['ba-steps',642,428,[392,176,405,177,405,208,392,205]],x,g+4.035,.21,1.151,2.282)
    }
  }else if(edge===3||edge===0){
    for(let i=0;i<bays.length;i++){
      const {centre:x,roof,ground}=bays[i]
      const g=Math.max(-14.49,Math.min(ground,roof-5.673))
      if(x<1.46||f.L-x<1.317)continue
      if(i%4===3){
        const y=g+1.373
        f.box(x,y,.075,1.388,2.859,.108,0x5f4129)
        frame(f,x,y,.163,1.561,2.92,.13,stone,.175)
        f.box(x,y,.164,.068,2.619,.117,0x463528)
      }else{
        f.box(x,g+1.82,.052,.901,1.234,.093,0x2c241b)
        frame(f,x,g+1.82,.097,1.169,1.504,.142,stone,.186)
        for(let j=-3;j<=3;j++)f.box(x+j*.135,g+1.82,.138,.021,1.233,.041,iron)
      }
      if(i%2===0&&g<-12.81)casement(w,f,x,-9.676,1.061,1.54,jade,'bars')
    }
  }
  lintel(f,f.L/2,-7.456,f.L,.264)
}
export function vilhenaFront(w,f,id,edge,bays){
  if(id===261427494)foundation(f,w,bays,edge)
  else if(id===261427490&&edge===3)stepHouses(w,f,bays)
  else if(id===261427490&&edge===4)eastReturn(w,f,bays)
  else return false
  return true
}
function span(w,a,b,y){
  const mid=[(a[0]+b[0])/2,y-.395,(a[1]+b[1])/2]
  const path=new T.CatmullRomCurve3([new T.Vector3(a[0],y,a[1]),new T.Vector3(...mid),new T.Vector3(b[0],y,b[1])])
  w.mesh(new T.TubeGeometry(path,16,.016,5),iron)
}

export function vilhenaStreet(w,front){
  stairsToShore(w)
  vilhena(w,front)
  parked(w,603.04,230.943,pi/2+.011,0x232833)
  span(w,[598.3,261.6],[606.14,257.34],-4.263)
  span(w,[598.3,258.52],[606.11,257.25],-4.24)
  const west=front([598.28,265.51],[598.31,248.92])
  disc(west,.868,west.grade(.868)+2.986)
  // Keep crossings and door landings open. Kerbs follow the mapped edges.
  for(const [x,z,X,Z,width]of [
    [603.56,67.86,604.33,102.55,.894],[597.95,163.63,599.04,112.99,.916],
    [604.4,112.4,605.5,164.2,.918],[599.86,218.92,598.25,174.18,.906],
    [604.42,170.27,604.11,217.12,1.059],[604.11,217.12,653.59,216.08,.894],
    [653.59,216.08,667.66,215.43,.97],[667.66,215.43,682.12,215.79,.923],
    [682.92,221.32,605.4,224.37,1.036],[681.27,168.29,604.42,170.27,.859],
    [605.5,164.2,680.73,164.31,1.04]
  ])kerb(w,x,z,X,Z,1,width)
}

