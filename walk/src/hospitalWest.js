import * as T from 'three'
import {parked} from './parked.js'
import {annaFrame,annaDoor,annaGrate,annaPipe,annaWire,annaUnit} from './annaStreet.js'
import {gallery,sash,metal,ledge} from './ursulaCentral.js'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'

// The west wall starts at Merchants and runs downhill towards Republic.
// The two Merchants elevations run in opposite directions. The heights
// are in the city datum, taken inside the rooflines of the 2018 surface.
const west=261426808,block=261426803,flats=261426848
const stone='stone',pale='light',iron=0x272a29,ink=0x292828,brass=0xb69559
const sand=0xc2a274,cream=0xe1d4b8,moss=0x436555,white=0xeee9dc,grey=0x838078
const green=0x224437,marine=0x305867,teak=0x724331,wine=0x783838,S=[-1,1]
const bar=q=>['hw-shutter',572,763,q],cross=q=>['hw-crossing',564,752,q]
const lane=q=>['hw-arches',800,1200,q]
const planes=[
  [0,24.678,-3.57],[24.678,37.017,-4.31],[37.017,53.469,-10.04],
  [53.469,65.809,-11.29],[65.809,78.15,-8.675],[78.15,90.486,-9.61],[90.486,98.75,-10.58]
]
// Each entry is measured along its own wall. The paired windows around
// the arched green door are visible in the glazing opposite number 84.
const shopSide=[
  [6.97,1.44,.473,2.87,teak],[13.41,1.327,.426,2.94,grey],[20.24,1.43,.467,3.13,moss,.62],
  [26.38,1.56,.487,2.93,green],[32.75,1.407,.56,3.025,teak,.523],[39.176,1.254,.47,2.9,cream],
  [43.822,1.17,.462,2.84,teak],[49.74,1.42,.494,3.025,0x668072,.671],
  [55.85,1.61,.572,2.82,0x604f40,.648],[62.11,1.82,.51,2.934,marine],
  [67.962,1.285,.527,2.932,green],[74.623,1.44,.616,3.065,teak,.592],
  [80.42,1.328,.509,2.854,grey],[86.54,1.29,.448,2.714,green],[91.743,1.322,.417,2.942,teak,.614],
  [96.43,1.29,.578,2.942,green]
]
const apartments=[[4.154,1.55,.578,2.979],[13.952,1.41,.516,2.937],[23.365,1.47,.57,2.889],
  [32.722,1.54,.529,2.926],[39.027,1.48,.55,2.918]]
const recesses=row=>row.map(([centre,width,depth,height])=>({centre,width,depth,height}))
const sideCuts=recesses(shopSide),flatCuts=recesses(apartments)
export function hospitalWestCuts(id,edge){
  if(id===west&&edge===1)return sideCuts
  if(id===flats&&edge===2)return flatCuts
}
export function hospitalWestRoofs(id,edge,bays){
  if(id===west&&edge===1)for(const [i,b]of bays.entries()){
    b.roof=planes.find(([,r])=>b.centre<r)[2];b.seed=i<6?1:3
  }
  if((id===block&&!edge)||id===flats)for(const b of bays){
    b.roof=id===block?-.46:-6.45;b.seed=1
  }
}
function line(f,a,b,h){
  const y=f.grade(a)+h,z=f.grade(b)+h
  annaWire(f,[[a,y,.159],[(a+b)/2,(y+z)*.5-.13,.209],[b,z,.159]],.018,iron)
}
function ironLight(f,x,y,b,h,c){
  sash(f,x,y,b,h,c)
  for(let j=-2;j<=2;j++)f.bar(x+j*b*.176,y+h/2,.264,.024,h,.027,iron)
  for(const d of [.23,.8])f.bar(x,y+h*d,.26,b,.037,.043,iron)
}

// Dispe 23 shows a display window returned around the corner rather than
// another shop entrance. Open casements stand clear of the yellow lining.
function shutter(f){
  const x=1.457,y=f.grade(x),r=0x971e2b,b=1.561
  for(const [h,v,c,d] of [[1.49,.427,0x302b2b,.075],[.127,3.401,stone,.145],[.083,3.489,pale,.196]])
    f.box(2.474,y+v,d/2,4.937,h,d,c)
  f.box(x,y+1.493,.116,b+.17,2.127,.139,ink)
  surface(f,bar([525,476,558,473,555,564,525,570]),x,y+.724,.202,b,1.707)
  f.bar(x,y+.482,.213,b,.448,.062,0xdabeb1)
  for(const v of [.256,.694,2.451])f.bar(x,y+v,.218,b+.102,.092,.127,r)
  for(const s of S){
    const u=x+s*(b/2+.046)
    f.bar(u,y+1.354,.227,.119,2.251,.142,r)
    f.bar(u+s*.13,y+1.572,.153,.157,1.912,.216,pale)
    f.bar(u,y+1.589,.517,.057,1.78,.574,0x402423)
    for(const v of [.731,2.441])f.bar(u,y+v,.517,.101,.073,.584,r)
    for(const a of [.252,.813])f.bar(u,y+1.589,a,.094,1.791,.071,r)
  }
  arc(f,x,y+2.48,.181,b+.217,.189,.131,.178,pale)
  arc(f,x,y+2.44,.211,b,.145,.059,.108,r)
  f.box(x,y+2.714,.208,.208,.279,.208,stone)
  f.box(.378,y+3.111,.134,.521,.352,.113,ink)
  surface(f,bar([446,378,466,382,467,400,446,395]),.378,y+2.948,.197,.513,.339)
  f.box(.786,y+4.155,.174,.554,.56,.26,cream)
  annaWire(f,[[.699,y+4.322,.343],[.69,y+4.537,.15],[.529,y+4.923,.135],[.49,y+11.314,.141]],.025,iron)
}
function oppositeHotel(f){
  const x=49.74,y=f.grade(x)
  arc(f,x,y+2.354,.216,1.795,.846,.087,.109,stone)
  f.box(x,y+3.193,.213,.23,.291,.16,pale)
  for(const s of S)for(let j=-3;j<=3;j++){
    const u=.184*j,l=.267*Math.sqrt(1-(u/.696)**2)
    f.bar(x+u,y+2.594,-.232,.018,l*1.725,.021,brass,s*.595)
  }
  // Projecting iron props support the sunshades on each side.
  for(const u of [46.834,52.741]){
    const v=-6.774
    for(const s of S){
      f.bar(u+s*1.131,v+.295,1.052,.026,.764,.026,iron,0,-.487)
      f.bar(u+s*1.131,v+.637,1.116,.032,.035,.446,iron)
    }
    f.bar(u,v+.638,1.327,2.349,.04,.041,iron)
  }
}
function westWall(f){
  shutter(f)
  sideCuts.forEach((cut,i)=>annaDoor(f,cut,shopSide[i][4],shopSide[i][5]))
  for(const [a,b,top] of planes){
    ledge(f,(a+b)/2,top-.156,b-a,.363)
    line(f,a+.165,b-.104,3.291)
    annaPipe(f,b-.129,f.grade(b),top-f.grade(b)-.398,0x655744)
  }
  for(const u of [4.071,10.199,16.61,23.196,29.538,35.892,41.369,46.834,52.741,59.142,65.053,71.183,77.422,83.37,89.257,94.094])
    ironLight(f,u,f.grade(u)+.921,1.126,1.301,u<30?cream:green)
  // Read from Merchants towards Republic. Plain casements, open iron
  // balconies and enclosed rooms have independent floor lines.
  for(const [u,c,stack]of [
    [1.748,cream,'slsl'],[4.08,cream,'ssls'],[6.97,grey,'ssls'],[10.199,cream,'ssrs'],
    [13.41,grey,'gggs'],[16.61,grey,'sssl'],[20.24,moss,'grss'],[23.196,cream,'ssls'],
    [26.38,teak,'sgss'],[29.538,cream,'rsrs'],[32.75,marine,'ggls'],[35.892,cream,'ssss'],
    [39.176,grey,'ss'],[41.369,grey,'rl'],[43.822,green,'gs'],[46.834,sand,'gg'],
    [49.74,moss,'ss'],[52.741,cream,'gg'],[55.85,teak,'ss'],[59.142,cream,'gr'],
    [62.11,marine,'gs'],[65.053,marine,'ls'],[67.962,green,'ggr'],[71.183,moss,'sss'],
    [74.623,wine,'sgg'],[77.422,teak,'rss'],[80.42,grey,'grs'],[83.37,grey,'rgs'],
    [86.54,cream,'sls'],[89.257,green,'ggs'],[91.743,teak,'srs'],[94.094,sand,'ggg'],[96.43,green,'sss']]){
    const top=planes.find(([,r])=>u<r)[2],dy=stack.length===2?3.303:3.128
    for(const [i,t]of [...stack].entries()){
      const y=top-(stack.length-i)*dy-.174
      if(t==='g')gallery(f,u,y,u>90?1.968:2.383,c,4,2.394,.777)
      else{
        sash(f,u,y+(t==='r'?0:.23),1.081,t==='r'?2.126:1.746,c,t==='l'?'l':'')
        if(t==='r')metal(f,u,y,1.953,iron,.613)
      }
    }
  }
  for(const u of [8.489,18.379,34.554,69.624,81.981])annaUnit(f,u,f.grade(u)+4.28)
  oppositeHotel(f)
}


// Drape the actual photographed striped cloth on two pins. The fold
// diminishes towards the line and hangs clear of the curved opening.
function laundry(f,x,y,b,h,blue){
  const g=new T.PlaneGeometry(b,h,18,21),{position:p,uv}=g.attributes
  const q=blue?[619,264,673,233,690,467,608,526]:[516,370,551,325,531,551,492,564]
  for(let i=0;i<p.count;i++){
    const s=uv.getX(i),t=1-uv.getY(i),fall=Math.sin(Math.PI*s)
    const at=j=>(1-t)*((1-s)*q[j]+s*q[j+2])+t*((1-s)*q[j+6]+s*q[j+4])
    uv.setXY(i,at(0)/800,1-at(1)/1200)
    p.setZ(i,fall*.115+.066*Math.sin(20*s+t)+t*t*(.147+.105*Math.sin(7*s)))
    p.setY(i,p.getY(i)-fall*.158+t*.083*Math.sin(7*s))
    p.setX(i,p.getX(i)+.22*t*t)
  }
  g.computeVertexNormals()
  f.solid(x,y-h/2,.743,g,'hw-arches')
  for(const s of S)f.bar(x+s*b*.454,y,.752,.041,.148,.048,0xa26735)
}
function arches(f){
  // Four pale coralline courses, smaller ashlar above, semicircular
  // ground lights and a continuous cornice on the Merchants frontage.
  const n=14,step=f.L/n,top=-.46,base=-18.053,middle=f.L/2
  for(let i=0;i<4;i++)f.box(middle,base+(i-3.5)*.298,.047,f.L,.289,.082,i===2?stone:pale)
  for(let j=0;j<4;j++)for(let x=.721+(j%2)*.519;x<f.L;x+=1.039)
    f.bar(x,base+(j-3.5)*.298,.089,.013,.289,.011,0xa99171)
  f.box(middle,base-.033,.06,f.L,.065,.142,pale)
  for(const [j,b]of [[0,.518],[1,.362],[2,.241]])ledge(f,middle,top-.336-j*.237,f.L,b)
  const stripe=cross([395,377,408,377,408,414,395,414])
  for(let i=0;i<n;i++){
    const x=(i+.5)*step,y=base+.075,b=1.402,h=1.536,r=b/2
    surface(f,lane([576,663,604,652,611,779,579,769]),x,y,.049,b,h+r,null,r)
    glass(f.w,f,x,y+.04,.067,b-.09,h-.078)
    for(const s of S)f.bar(x+s*b*.5,y+h/2,.078,.073,h,.077,green)
    arc(f,x,y+h,.082,b,r,.059,.072,green)
    f.bar(x,y+h,.116,b,.064,.089,green)
    f.bar(x,y+h/2,.121,.065,h,.081,green)
    for(let k=-2;k<=2;k++){
      const a=k*Math.PI/5
      f.bar(x+Math.sin(a)*r/2,y+h+Math.cos(a)*r/2,.105,.031,r,.041,green,-a)
    }
    for(let j=0;j<4;j++){
      const v=base+3.37+j*3.416,paint=(i+j*3)%7===3?green:(i+j)%4?cream:grey
      f.box(x,v+.897,.053,1.366,1.951,.09,0x493c33)
      surface(f,stripe,x,v,.101,1.252,1.797)
      for(const k of [-1,0,1])f.bar(x+k*.613,v+.892,.129,k?.079:.051,1.798,.052,paint)
      for(const k of [0,.49,.988,1.481,1.79])f.bar(x,v+k,.129,1.269,.045,.057,paint)
      glass(f.w,f,x,v+.073,.153,1.178,1.648)
      f.box(x,v-.076,.103,1.47,.098,.224,pale)
      if((i===3&&j===1)||(i===11&&j===0)||(i===12&&j===2))annaUnit(f,x+.921,v)
      if((i===1||i===9||i===8)&&j===2)sash(f,x,v,1.275,1.82,paint,'l')
    }
    if(i===1||i===5||i===10||i===13)annaPipe(f,x-step*.458,base-1.166,17.565,0x584b42)
    if(i===2||i===6||i===7||i===8||i===11){
      const v=base+4.305
      for(const s of S)f.bar(x+s*1.046,v,.4,.029,.033,.796,iron)
      f.bar(x,v,.727,2.161,.021,.017,iron)
      if(i!==11)laundry(f,x,v,i===7?1.266:1.693,i===7?2.392:1.961,i===7||i===2)
    }
    line(f,i*step,(i+1)*step,4.021)
  }
  // The circular sign is fastened to the Merchants face. Further back
  // in Dispe 24 the white Old Hospital Street plate turns the corner.
  f.box(1.121,base+2.534,.261,.124,.186,.556,iron)
  f.solid(1.121,base+2.534,.559,new T.CircleGeometry(.328,28),0xbd2123)
  f.bar(1.121,base+2.534,.58,.51,.102,.043,white)
  f.box(1.119,base+2.041,.487,.498,.28,.093,iron)
  f.box(1.119,base+2.041,.546,.391,.141,.038,white)
  f.column(1.037,base+3.488,.569,.123,.213,.175,iron)
  f.column(1.037,base+3.228,.569,.193,.137,.368,0xffe4a1,6)
  annaWire(f,[[1.037,base+3.371,.06],[1.037,base+3.699,.367],[1.037,base+3.567,.573]],.031,iron)
}
function tenement(f){
  const top=-6.45
  ledge(f,f.L/2,top-.213,f.L,.327)
  ledge(f,f.L/2,top-.488,f.L,.202)
  for(const [i,cut] of flatCuts.entries())annaDoor(f,cut,i===4?green:0x3a4041,0,true)
  // From St Nicholas the plain end windows come first, followed by
  // pairs of open and glazed railings on shared corbelled slabs.
  const axes=[1.99,4.154,7.29,10.606,13.952,17.074,20.224,23.365,26.532,29.624,32.722,35.831,39.027,42.168,44.891]
  for(const [i,x]of axes.entries()){
    if(!flatCuts.some(c=>Math.abs(c.centre-x)<.3))ironLight(f,x,top-11.894,1.136,1.552,white)
    for(let j=0;j<3;j++){
      const y=top-9.267+3.069*j,open=i<14&&i!==0
      const paint=(i+j)%3?white:0x626963
      sash(f,x,y+(open?0:.31),1.144,open?2.194:1.651,paint,i===2&&j===2?'l':'')
      if(!open)continue
      const d=.713,b=1.91
      f.box(x,y-.103,.389,b+.126,.174,.883,pale)
      for(const s of S){
        const u=x+s*.682
        f.box(u,y-.249,.29,.236,.201,.587,stone)
        f.box(u,y-.419,.22,.211,.197,.429,stone,0,.47)
      }
      if(j===2||((i===1||i===3||i===8||i===11)&&!j)){
        for(let k=-5;k<=5;k++)f.bar(x+k*b/10,y+.481,d,.022,.966,.024,iron)
        for(let k=-1;k<=1;k++)f.solid(x+k*.51,y+.446,d+.012,new T.TorusGeometry(.163,.013,4,12).scale(1,1.8,1),iron)
      }else{
        surface(f,lane([48,455,89,474,82,511,44,494]),x,y+.081,d,b,.744)
        for(const s of [-1,0,1])f.bar(x+s*b/2,y+.444,d+.039,.05,.893,.061,paint)
      }
      for(const h of [.068,.882,.969]){
        const c=j===2?iron:paint
        f.bar(x,y+h,d,b+.051,.047,.055,c)
        for(const s of S)f.bar(x+s*b/2,y+h,d/2,.038,.046,d,c)
      }
    }
    if(i===2||i===5||i===12)annaUnit(f,x+.202,top-5.319,.35)
  }
  for(const x of [.218,8.907,18.689,28.31,37.503,45.985])annaPipe(f,x,f.grade(x),top-f.grade(x)-.554)
  line(f,.152,20.22,3.158);line(f,20.22,46.46,3.158)
}
export function hospitalWest(w,face,id,edge){
  const add=id===west&&edge===1?westWall:id===block&&edge===0?arches:id===flats&&edge===2?tenement:null
  if(!add)return false
  if(id===flats)streets(w)
  const f=annaFrame(w,face)
  add(f)
  f.finish()
  return true
}

export function streetMark(w,a,b,width,colour){
  const [x,z]=a,dx=b[0]-x,dz=b[1]-z,L=Math.hypot(dx,dz)
  const g=new T.PlaneGeometry(L,width,Math.ceil(L/.36),1),p=g.attributes.position
  for(let j=0;j<p.count;j++){
    const t=p.getX(j)/L+.5,r=p.getY(j)/L
    const u=x+dx*t+dz*r,v=z+dz*t-dx*r
    p.setXYZ(j,u,w.ground(u,v)+.019,v)
  }
  g.computeVertexNormals()
  w.mesh(g,colour,0,0,0)
}

// Align parking paint and the pairs of tyre contacts to the same plane.
// The white cars sit clear of the walking line through both junctions.
function streets(w){
  const mark=(...args)=>streetMark(w,...args)
  // The double yellow line, staggered parking on both sides and the
  // gap at the first arch are visible in Panek’s May 2025 frame.
  const edge=x=>164.857-.0102*(x-806),north=x=>162.282-.02675*(x-809)
  for(const d of [0,.164])mark([807.02,edge(807.02)+d],[818.544,edge(818.544)+d],.074,0xd1a845)
  for(const [l,r,ref] of [[818.57,849.7,edge],[813.053,848.51,north]]){
    for(let x=l;x<r-2;x+=4.291){
      const side=ref===edge?.433:-.42
      mark([x,ref(x)],[x,ref(x)+side],.072,0xe4decc)
      mark([x-.29,ref(x)],[x+.29,ref(x+.29)],.071,0xe1ded0)
    }
  }
  const line=x=>.024+.007*Math.sin(x)
  for(const [x,z,yaw,c]of [[815.63,160.944,Math.PI+line(815.63),0x999d9e],
    [821.531,160.749,line(821.531),0xd4d5ce],[839.585,160.203,Math.PI+.014,0x3a484b],
    [819.56,165.331,.007,0xe0dfda],[844.395,165.119,.022,0x777e84]])
    parked(w,x,z,yaw,c)
  // Curved double-yellow return at 131 and the short cast-iron drain.
  const corner=[[847.875,100.599],[852.944,100.636],[853.438,100.48],[853.805,100.09],
    [853.952,99.593],[853.718,94.34]]
  for(let i=1;i<corner.length;i++)for(const d of [0,.134]){
    const shift=([x,z])=>[x+d,z+d]
    mark(shift(corner[i-1]),shift(corner[i]),.068,0xd3ac56)
  }
  const x=852.09,z=100.814,y=w.ground(x,z)
  w.box(x,y+.007,z,.546,.029,.326,0x504b43,0,-.036)
  for(let i=-4;i<=4;i++)w.box(x+i*.055,y+.026-i*.00196,z,.031,.015,.276,0x282724)
}
