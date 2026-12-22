import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'

// Triq il-Fran. The north face runs east, starting just beyond Palazzo
// Bonici. The two opposing faces run west from Archbishop Street.
const north=540662217,school=298475106,lower=540662450
const entries=new Map([
  [north+'-2',[[3.065,2.822,.462,3.22],[8.317,1.758,.426,3.037],[13.735,1.901,.58,3.92],
    [17.458,1.086,.992,2.747],[20.506,1.316,.304,2.919],[22.767,.893,.491,2.717],
    [24.842,.899,.55,2.932],[29.794,1.604,.609,3.247],[34.667,1.171,.467,2.768],
    [38.043,1.28,.451,2.808],[42.12,1.436,.427,3.125],[46.833,2.012,.773,3.524],
    [51.029,1.612,.389,2.959],[56.218,1.576,.551,3.262]]],
  [school+'-3',[[2.663,1.464,.543,2.436],[13.674,4.792,.938,4.352],[30.984,2.012,1.249,2.921]]],
  [lower+'-4',[[3.728,1.47,.583,3.046],[7.91,2.237,.917,3.13],[12.441,1.379,.536,3.165],
    [17.272,1.824,.538,3.016],[23.761,2.303,.954,3.76],[29.481,1.242,.721,2.795],
    [33.173,1.933,.4,3.129],[37.359,1.443,.497,2.961],[43.985,1.917,.701,3.256]]]
].map(([key,a])=>[key,a.map(([centre,width,depth,height])=>({centre,width,depth,height}))]))
export function bakeryCuts(id,edge){return entries.get(id+'-'+edge)}

const pi=Math.PI,S=[-1,1],stone='stone',pale='light',old='dark'
const iron=0x282725,dark=0x231e19,blue=0x405866,cream=0xe0d4bd,sand=0xc99764
const green=0x173b31,cypress=0x314b3b,olive=0x4d5438,brass=0xb19865,ochre=0xdbc088
const red=0x9c2725,rust=0x783c33,coffee=0x523523,grey=0x727777,white=0xe5e1d5
const page=(name,W,H)=>uv=>[name,uv.map((v,i)=>v*960/(i%2?H:W))]
const post=page('ob-post',2592,1936),oriel=page('ob-bustro',2592,1936)
const carved=page('ob-portal',960,717),house=page('ob-scappi',960,717),college=page('ob-school',960,1285)
const winding=post([395,606,974,516,943,795,368,846])
const grain=post([581,890,779,866,747,1174,538,1191])
const entry=post([1352,1073,1547,1059,1539,1439,1339,1392])
const roller=post([2331,1194,2580,1188,2585,1685,2343,1660])
const slot=post([1783,1458,1957,1462,1949,1705,1783,1702])
const menu=post([1733,1313,1806,1313,1805,1431,1732,1424])
const card=post([1833,1358,1904,1359,1909,1416,1837,1413])
const pilaster=post([890,854,941,853,889,1315,844,1312])
const greyShutter=house([573,172,630,138,632,268,574,287])
const archSash=house([331,324,365,301,364,396,325,403])
const grille=house([216,557,233,553,224,641,205,644])
const peg=house([743,432,756,428,758,446,743,449])
const sash=oriel([484,337,721,426,686,978,391,891])
const glassTop=oriel([1558,869,2025,1079,2030,1141,1554,958])
const glassBase=oriel([1587,978,2023,1160,2053,1275,1586,1091])
const moulding=oriel([1565,1167,2072,1329,2097,1483,1577,1339])
const sideWood=oriel([1338,1239,1523,1171,1526,1315,1341,1364])
const stoneEdge=oriel([840,674,985,720,991,1104,849,1071])
const oldWood=carved([501,540,672,526,670,644,497,658])
const rosette=carved([428,251,455,247,458,278,428,282])
const under=carved([775,140,841,119,875,347,821,355])
const number=carved([438,454,705,422,707,454,445,489])
const banner=carved([372,426,744,371,764,420,396,470])
const fret=carved([280,520,335,518,316,628,251,639])
const schoolGlazing=college([320,474,351,449,349,508,318,532])
const fallGlass=college([372,582,418,557,419,635,371,656])
const hallLight=college([704,675,721,661,725,705,697,719])
const cement=college([497,401,569,345,583,652,503,696])
const shopSign=college([665,954,821,923,830,1011,673,1034])
const shopWindow=college([690,1044,814,1019,829,1182,692,1181])
const vent=college([500,921,526,914,529,955,504,962])

// Store the many projecting muntins and railings in one instanced draw per
// elevation. Their rotations use the same YXZ frame as city.front().
const boxMesh=new T.BoxGeometry(),paint=new T.MeshLambertMaterial()
paint.name='Old Bakery Street woodwork'
function joinery(w,f){
  const a=[]
  function bar(u,y,d,b,h,t,c,tilt=0,pitch=0){
    if(b<=0||h<=0||t<=0)return
    const [x,z]=f.at(u,d)
    a.push([x,y,z,b,h,t,c,tilt,pitch])
  }
  function finish(){
    const group=new T.InstancedMesh(boxMesh,paint,a.length)
    const obj=new T.Object3D(),color=new T.Color()
    a.forEach(([x,y,z,b,h,t,c,tilt,pitch],i)=>{
      obj.position.set(x,y,z);obj.scale.set(b,h,t)
      obj.rotation.set(pitch,f.yaw,tilt,'YXZ');obj.updateMatrix()
      group.setMatrixAt(i,obj.matrix);group.setColorAt(i,color.setHex(c))
    })
    group.name='Fanlights, shutters and hinges · Triq il-Fran'
    group.matrixAutoUpdate=false;group.castShadow=group.receiveShadow=true
    group.computeBoundingSphere();w.scene.add(group)
  }
  return {bar,finish}
}
export function bakeryFront(w,face,id,edge,bays){
  const doors=bakeryCuts(id,edge)
  if(!doors)return false
  const {bar,finish}=joinery(w,face)
  const f={...face,w,bar,map:sheet(w,face),doors}
  if(id===north)northSide(f,bays)
  else if(id===school)classrooms(f,bays)
  else southSide(f,bays)
  finish()
  return true
}
function bead(f,u,y,d,b,h,n,t,c){
  for(const s of S){
    f.bar(u+s*b/2,y,d,n,h+n,t,c)
    f.bar(u,y+s*h/2,d,b,n,t,c)
  }
}
function tube(f,pts,r,m,n=pts.length*2){
  const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(path,n,r,5),m)
}
function rim(f,u,y,d,r,t,m,n=16){f.solid(u,y,d,new T.TorusGeometry(r,t,5,n),m)}
function cap(f,u,y,b,t=.32,d=.005){
  for(const [v,h,n,m] of [[-.224,.111,.434,stone],[-.137,.071,.561,pale],[-.08,.068,.8,stone],[-.016,.064,1,pale]])
    f.box(u,y+v,d+n*t/2,b-(1-n)*.202,h,t*n,m)
}
function wire(f,a,b,y,n){
  const l=b-a
  for(let i=0;i<n;i++){
    const x=a+l*i/n,t=l/n
    tube(f,[[x,y,.095],[x+t*.46,y-.137,.103],[x+t,y,.103]],.017,iron,6)
    f.bar(x,y,.102,.046,.119,.075,iron)
  }
}
function apron(f,o,r=.136,n=1,run=.198){
  const {centre:u,width:b,depth:d}=o,g=f.grade(u)
  for(let i=0;i<n;i++){
    const l=i*run-(i?0:d),e=(i+1)*run,h=r*(n-i)
    f.box(u,g+h*.5-.221,(l+e)*.5,b+.074+i*.052,h+.441,e-l,pale)
    f.box(u,g+h-.037,(l+e+.035)*.5,b+.099+i*.058,.074,e-l+.039,stone)
  }
  f.w.block(...f.at(u,n*run/2),b+.095+n*.061,n*run+.048,f.yaw)
  return g+r*n
}
function arch(f,x,y,d,b,r,t,z,m){
  const p=new T.Shape()
  p.absellipse(0,0,b*.5+t,r+t,0,pi,false,0)
  p.lineTo(-b*.5,0);p.absellipse(0,0,b*.5,r,pi,0,true,0);p.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(p,{depth:z,curveSegments:13,bevelEnabled:false}),m)
}
function fan(f,x,y,d,b,r,c){
  const p=new T.Shape()
  p.absellipse(0,0,b*.5,r,0,pi,false,0);p.lineTo(b*.5,0)
  f.solid(x,y,d,new T.ShapeGeometry(p,13),c)
}
function head(f,x,y,b,r,t){
  const p=new T.Shape()
  p.moveTo(-b*.5,r+.02);p.lineTo(-b*.5,0)
  p.absellipse(0,0,b*.5,r,pi,0,true,0);p.lineTo(b*.5,r+.02);p.closePath()
  f.solid(x,y,-t,new T.ExtrudeGeometry(p,{depth:t+.052,curveSegments:13,bevelEnabled:false}),stone)
}
function knockers(f,x,y,d,b,c){
  for(const s of S){
    const u=x+s*b*.238
    f.bar(u,y+.011,d,.064,.192,.037,c)
    f.ball(u,y+.096,d+.037,.048,.059,.044,c)
    ringHandle(f,u,y-.012,d+.078,c)
    f.ball(u,y-.094,d+.05,.039,.04,.041,c)
  }
}
function ringHandle(f,u,y,d,c){
  rim(f,u,y,d,.063,.014,c,14)
  f.bar(u,y+.059,d-.022,.022,.042,.062,c)
}
function frame(f,u,y,b,h,n=.141,c=stone,d=.135){
  for(const s of S)f.box(u+s*(b+n)*.5,y+h/2,.5*d,n,h+.025,d,c)
  f.box(u,y+h+n/2,d/2,b+2*n,n,d,c)
}
function door(f,o,c,r=0,formal=false,up=.16){
  const {centre:x,width:b,depth:t,height:h}=o,g=f.grade(x),d=-t+.048
  const y=apron(f,o,up),H=g+h-y-r
  f.bar(x,y+H/2,d,b,H,.079,c)
  if(r){
    head(f,x,y+H,b,r,t)
    fan(f,x,y+H,d+.051,b,r,dark)
    arch(f,x,y+H,.027,b,r,.108,.114,stone)
    for(let i=1;i<12;i++){
      const dx=b*.5*Math.cos(i*pi/12),dy=r*Math.sin(i*pi/12)
      f.bar(x+dx/2,y+H+dy/2,d+.066,Math.hypot(dx,dy),.021,.026,iron,Math.atan2(dy,dx))
    }
  }
  for(const s of S){
    const u=x+s*b*.25
    for(let i=-2;i<=2;i++)f.bar(u+i*b*.097,y+H/2,d+.057,b*.094,H-.077,.045,c)
    bead(f,u,y+H/2,d+.076,b*.5-.083,H-.097,.069,.069,c)
    if(formal)for(let j=0;j<3;j++){
      const a=y+(j+.5)*H/3
      bead(f,u,a,d+.101,b*.5-.201,H/3-.204,.051,.052,c)
      f.bar(u,a,d+.098,b*.5-.299,H/3-.291,.031,c)
    }
    f.box(x+s*(b+.103)/2,g+(h-r)*.5-.064,.073,.113,h-r+.152,.139,stone)
  }
  if(!r)cap(f,x,g+h+.259,b+.449,.237)
  knockers(f,x,y+1.122,d+.135,b,c===green?brass:iron)
  return y
}
function grate(f,x,y,b,h,gr=grille,bulge=false){
  f.bar(x,y+h/2,.041,b,h,.047,dark)
  f.map(...gr,x,y,.071,b,h,{gain:.82})
  const n=Math.ceil(b/.157)
  for(let j=0;j<=n;j++)f.bar(x+(j/n-.5)*b,y+h/2,.138,.026,h,.034,iron)
  for(let i=0;i<=7;i++)f.bar(x,y+i*h/7,.146,b,.028,.043,iron)
  for(const s of S)f.bar(x+s*b*.5,y+h/2,.106,.043,h,.177,iron)
  if(bulge)for(const s of S)f.bar(x+s*b*.254,y+.375,.185,.031,.817,.04,iron,0,-.18)
  f.box(x,y-.061,.134,b+.223,.091,.254,pale)
}
function sashWindow(f,x,y,b,h,paint=green,blind=false,decor=true){
  f.bar(x,y+h/2,.044,b+.082,h+.075,.058,0x756850)
  f.bar(x,y+h/2,.077,b,h,.049,0x302b24)
  f.map(...(blind?greyShutter:sash),x,y,.113,b,h,{gain:blind?1.15:.964})
  bead(f,x,y+h/2,.124,b-.037,h-.037,.064,.067,paint)
  f.bar(x,y+h/2,.144,.049,h,.076,paint)
  if(!blind){
    for(let i=1;i<5;i++)f.bar(x,y+h*i/5,.139,b,.022,.022,paint)
  }else{
    for(let i=1;i<3;i++)f.bar(x,y+h*i/3,.145,b,.059,.043,paint)
    for(let i=0;i<15;i++)f.bar(x,y+h*(i+.5)/15,.122,b-.086,.024,.052,paint,0,-.29)
  }
  if(decor){
    frame(f,x,y,b+.071,h,.128,pale,.159)
    bead(f,x,y+h/2,.177,b+.186,h+.107,.059,.058,0xcfba97)
    cap(f,x,y+h+.377,b+.609)
  }
  f.box(x,y-.081,.113,b+.41,.121,.239,stone)
}
// The stone shelves are extruded sideways so that their swept profiles
// are still visible to someone walking directly underneath the gallery.
function shelf(f,u,y,b,t,count,carve=false){
  f.box(u,y-.073,t*.5,b,.147,t,stone)
  f.box(u,y-.017,t*.519,b+.096,.067,t+.056,pale)
  const curve=new T.Shape()
  curve.moveTo(0,0);curve.lineTo(t-.058,0)
  curve.bezierCurveTo(t,-.162,t*.834,-.426,t*.553,-.436)
  curve.bezierCurveTo(t*.561,-.627,t*.422,-.846,.134,-.871)
  curve.lineTo(.111,-.967);curve.lineTo(0,-.967);curve.closePath()
  const geo=new T.ExtrudeGeometry(curve,{depth:.244,bevelEnabled:false,curveSegments:5}).rotateY(-pi/2)
  for(let j=0;j<count;j++){
    const x=u+(b-.543)*(j/(count-1)-.5)
    f.solid(x+.122,y-.118,0,geo,stone)
    f.box(x,y-.141,t*.475,.325,.094,t*.956,pale)
    if(carve){
      f.map(...under,x,y-1.041,.082,.254,.866,{sy:8,gain:1.51,relief:(a,v)=>t*(.12+.763*Math.pow(v,.97))})
      f.map(...rosette,x,y-.373,t-.039,.228,.212,{gain:1.194})
      rim(f,x,y-.271,t-.021,.095,.018,stone,12)
      f.box(x,y-.913,.153,.273,.121,.277,pale)
      f.box(x,y-.57,t*.526,.26,.062,.124,pale)
    }
  }
}
function gallery(f,u,y,b,lights,c=green,featured=false){
  const t=featured?1.082:.871,h=featured?2.915:2.604
  const shoe=.297*h,bar=.791*h,pane=(b-.092)/lights
  const tint=c===green?1.178:[1.52,1.37,1.102]
  shelf(f,u,y,b+.065,t+.028,featured?4:Math.max(2,Math.floor(b/1.48)+1),featured)
  f.bar(u,y+h/2,t*.484,b,h,t*.954,c)
  f.map(...glassBase,u,y+shoe,t+.004,b-.081,bar-shoe,{gain:tint,sx:lights*2,sy:4})
  f.map(...glassTop,u,y+bar,t+.006,b-.081,h-bar-.036,{gain:tint,sx:lights*2})
  if(featured){
    f.map(...moulding,u,y+.017,t+.011,b-.029,shoe-.028,{gain:1.321,sx:12,sy:4})
    for(const s of S)f.map(...sideWood,u+s*(b/2+.021),y+.028,t*.5,t-.032,shoe-.053,{side:s,gain:1.168})
  }else{
    for(let j=0;j<Math.ceil(lights/3);j++){
      const w=(b-.16)/Math.ceil(lights/3)
      bead(f,u+(w-(b-.16))/2+w*j,y+shoe/2,t+.007,w-.092,shoe-.216,.054,.064,c)
    }
  }
  for(let j=0;j<=lights;j++)f.bar(u+(j-lights/2)*pane,y+(h+shoe)/2,t+.043,.079,h-shoe,.094,c)
  for(const s of S){
    const x=u+s*(b/2-.017)
    f.map(...glassBase,x+s*.035,y+shoe,t*.5,t-.049,h-shoe-.067,{side:s,gain:tint})
    for(const z of [.072,t*.521,t-.02])f.bar(x,y+(h+shoe)/2,z,.099,h-shoe,.076,c)
    f.bar(x,y+.5*shoe,t-.043,.109,shoe,.159,c)
    if(featured){
      bead(f,u+s*b*.381,y+shoe*.497,t+.031,b*.192,shoe-.207,.039,.061,c)
      f.bar(x,y+shoe+(bar-shoe)*.471,t*.5,.089,.031,t,c)
    }
  }
  if(featured){
    bead(f,u,y+.5*shoe,t+.039,b*.492,shoe-.259,.043,.064,c)
    f.bar(u,y+(bar+shoe)*.5,t+.026,b,.036,.037,c)
  }
  for(const h0 of [.049,shoe-.073,shoe+.019,bar-.062,bar+.031,h-.106,h-.021])
    f.bar(u,y+h0,t*.511,b+.118,.061,t+.108,c)
  f.box(u,y+h+.035,t*.512,b+.214,.078,t+.243,c,0,.046)
  for(let j=0;j<=lights*4;j++)f.bar(u+(j/(4*lights)-.5)*(b+.234),y+h+.083,t*.52,.04,.037,t+.252,0x524b42,0,.049)
  glass(f.w,f,u,y+shoe,t+.022,b-.109,h-shoe-.116)
}
function balcony(f,x,y,b,c=iron,t=.763,n=4){
  shelf(f,x,y,b,t,n,false)
  for(const y0 of [.043,.792,.937]){
    f.bar(x,y+y0,t-.026,b,.047,.055,c)
    for(const s of S)f.bar(x+s*(b-.058)/2,y+y0,t*.5,.047,.045,t,c)
  }
  const m=Math.ceil(b/.159)
  for(let j=0;j<=m;j++){
    const p=x+(j/m-.5)*(b-.076)
    f.bar(p,y+.46,t-.025,.028,.933,.027,c)
    if(j%4===0)f.bar(p,y+.46,t-.025,.056,.933,.057,c)
    if(j%2)f.bar(p,y+.807,t-.02,.082,.083,.067,c,pi/4)
  }
  for(const s of S)for(let j=1;j<5;j++)f.bar(x+s*(b-.058)/2,y+.459,j*t/5,.03,.913,.027,c)
}
function rollerDoor(f,o){
  const {centre:u,width:b,depth:t,height:h}=o,g=f.grade(u),y=apron(f,o,.165,2,.183),d=-t+.056
  const H=g+h-y
  f.bar(u,y+H/2,d,b,H,.074,grey)
  f.map(...roller,u,y,d+.041,b,H,{gain:1.021,sy:6})
  for(let i=0;i<20;i++)f.bar(u,y+H*i/20,d+.049,b,.012,.023,0x595756)
  f.bar(u,y+.059,d+.065,b,.097,.078,0xa49e92)
  f.bar(u,y+.089,d+.118,.148,.041,.059,iron)
  for(const s of S)f.bar(u+s*b*.5,y+H/2,d+.073,.062,H,.102,grey)
}
// The compact folded strip letterforms on the post office have a distinct
// shadow. These are solid profiles rather than type on an opaque board.
const lettering={
  P:[[0,0],[0,10],[6,10],[7,9],[7,5],[6,4],[2,4],[2,0]],
  O:[[0,1],[0,9],[1,10],[6,10],[7,9],[7,1],[6,0],[1,0]],
  S:[[0,0],[0,2],[5,2],[5,4],[1,4],[0,5],[0,9],[1,10],[7,10],[7,8],[2,8],[2,6],[6,6],[7,5],[7,1],[6,0]],
  T:[[0,10],[7,10],[7,8],[4.5,8],[4.5,0],[2.5,0],[2.5,8],[0,8]],
  F:[[0,0],[0,10],[7,10],[7,8],[2,8],[2,6],[6,6],[6,4],[2,4],[2,0]],
  I:[[2,0],[2,10],[4.5,10],[4.5,0]],
  C:[[0,1],[0,9],[1,10],[6,10],[7,9],[7,7],[5,7],[5,8],[2,8],[2,2],[5,2],[5,3],[7,3],[7,1],[6,0],[1,0]],
  E:[[0,0],[0,10],[7,10],[7,8],[2,8],[2,6],[6,6],[6,4],[2,4],[2,2],[7,2],[7,0]]
}
function postName(f,x,y){
  const unit=.0277
  for(const [i,c]of [...'POST OFFICE'].entries()){
    if(c===' ')continue
    const points=a=>a.map(([x,y])=>new T.Vector2((x-3.5)*unit,y*unit))
    const p=new T.Shape(points(lettering[c]))
    if(c==='P'||c==='O'){
      const k=c==='P'?6:2
      p.holes.push(new T.Path(points([[2,8],[2,k],[5,k],[5,8]])))
    }
    f.solid(x+(i-5)*.286,y,.098,new T.ExtrudeGeometry(p,{depth:.058,bevelEnabled:false}),0x7d3331)
  }
}
function postOffice(f){
  const left=f.doors[3],right=f.doors[4],u=18.91
  const y=f.grade(u),h=f.grade(left.centre)+left.height
  const b=4.979,accent=0xdacdb5
  const p=left.centre,d=-left.depth+.07,sy=apron(f,left,.141)
  f.bar(p,(h+sy)/2,d,left.width,h-sy,.081,dark)
  f.map(...entry,p,sy+(h-sy)*.19,d+.045,left.width,h-sy-(h-sy)*.19,{gain:1.928})
  glass(f.w,f,p,sy,d+.073,left.width,h-sy)
  f.bar(p-.383,sy+.911,d+.132,.028,.541,.05,brass)
  for(const v of [.649,1.157])f.bar(p-.383,sy+v,d+.097,.037,.041,.138,brass)
  rollerDoor(f,right)
  f.bar(u,h+.499,.054,b,.998,.084,accent)
  f.bar(u,h+.954,.21,b+.199,.203,.441,cream)
  f.bar(u,h+.062,.159,b,.125,.316,cream)
  for(const s of S)f.bar(u+s*b/2,(y+h)/2+.32,.155,.189,h-y+1.493,.336,cream)
  for(const s of S)f.bar(u+s*.892,(y+h)/2,.121,.132,h-y+.078,.241,cream)
  postName(f,u,h+.36)
  const a=u+.085
  f.bar(u,(y+h)/2-.164,.036,1.689,h-y+.218,.078,0xe5d7bb)
  f.bar(a,y+.906,.123,.553,.983,.108,red)
  f.map(...slot,a,y+.549,.182,.546,.823,{gain:1.205})
  bead(f,a,y+.935,.191,.549,.956,.04,.05,0x912623)
  f.bar(a,y+1.17,.236,.366,.073,.129,red,0,.192)
  f.bar(a,y+1.119,.196,.303,.046,.058,0x491918)
  for(const [x,v,b,h,uv]of [[a-.387,1.728,.264,.39,menu],[a+.023,1.667,.251,.203,card],[a-.775,1.285,.162,.263,menu]]){
    f.bar(x,y+v,.122,b+.025,h+.018,.091,white)
    f.map(...uv,x,y+v-h/2,.175,b,h)
  }
  for(const x of [u-1.882,u+1.651])f.bar(x,h+.836,.191,.026,.07,.171,iron)
  f.w.block(...f.at(u,.164),b+.322,.337,f.yaw)
}
function scappi(f,start,stop,roof){
  const u=13.735,g=f.grade(u),deck=g+5.688
  // The small balustrade and fins belong to the rebuilt house adjoining
  // Palazzo Bonici. The next six axes belong to the taller Scappi range.
  rollerDoor(f,f.doors[0])
  for(const x of [1.012,5.319])sashWindow(f,x,f.grade(x)+.613,.764,2.468,green,false,false)
  for(const x of [1.186,2.294,4.042,5.158])sashWindow(f,x,deck+.153,.713,3.861,olive,true,false)
  for(const x of [1.197,3.071,5.111])sashWindow(f,x,roof-3.445,1.055,2.322,green,false,false)
  sashWindow(f,3.101,deck-.117,1.154,3.247,green,false,false)
  grate(f,3.101,deck+3.498,.929,.617)
  shelf(f,3.101,deck,2.604,.784,3)
  for(let i=-3;i<=3;i++){
    f.column(3.101+.309*i,deck+.31,.69,.071,.104,.516,stone,6)
    f.column(3.101+.309*i,deck+.718,.69,.093,.062,.315,pale,6)
  }
  f.box(3.101,deck+.953,.674,2.482,.148,.247,pale)
  cap(f,start/2,roof-.158,start,.48)
  cap(f,start/2,deck-.179,start,.229)
  const axes=[8.317,10.972,u,16.527,19.486,22.391]
  for(const [i,x]of axes.entries()){
    const w=i===2?1.483:1.179
    sashWindow(f,x,deck+(i===2?.061:.443),w,i===2?3.27:2.891,olive,i!==2)
    if(i===2){
      f.map(...archSash,x,deck+.1,.16,w-.091,3.129,{gain:1.61})
      for(let j=-2;j<=2;j++)f.bar(x+j*.258,deck+1.718,.18,.029,3.24,.032,iron)
      f.bar(x,deck+2.812,.192,w,.065,.065,iron)
    }
    sashWindow(f,x,deck+3.882,w-.107,.827,olive,true,false)
    sashWindow(f,x,roof-3.652,1.123,2.399,cypress,false,false)
  }
  cap(f,(start+stop)/2,deck+5.346,stop-start,.421)
  cap(f,(start+stop)/2,roof-.28,stop-start,.271)
  door(f,f.doors[1],0xada89c,.599)
  for(const s of S){
    const x=f.doors[1].centre+s*.389
    f.map(...vent,x,f.grade(x)+1.075,-.268,.297,.319)
    f.bar(x,f.grade(x)+1.473,-.274,.26,.222,.048,white)
  }
  grate(f,10.972,g+1.062,1.043,2.184)
  cap(f,10.972,g+3.692,1.423,.317)
  const o=f.doors[2],y=apron(f,o,.133,2),b=o.width,d=-o.depth+.078,H=g+o.height-y
  f.bar(u,y+H/2,d,b,H,.104,coffee)
  f.map(...grain,u,y,d+.064,b,H,{gain:1.42,sx:6,sy:6})
  for(let i=1;i<10;i++)f.bar(u+b*(i/10-.5),y+H/2,d+.076,i===5?.028:.011,H,.023,dark)
  for(const s of S){
    const x=u+s*1.177
    f.box(x,y+H/2-.129,.122,.413,H+.337,.265,stone)
    f.map(...pilaster,x,y-.149,.269,.342,H+.194,{gain:1.289,mirror:s<0})
    cap(f,x,y+H+.158,.646,.48)
    const q=u+s*.519
    tube(f,[[q,y+1.339,d+.096],[q-.032*s,y+1.29,d+.219],[q+.058*s,y+1.19,d+.215],[q,y+1.128,d+.093]],.021,0x37463e)
    for(const a of [1.116,1.343])f.ball(q,y+a,d+.14,.046,.045,.049,0x555345)
  }
  f.box(u,y+H+.326,.167,2.794,.591,.328,stone)
  f.map(...winding,u,y+H+.03,.338,2.774,.591,{gain:1.76,sy:5,sx:12})
  for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)f.bar(u+.59*i+.043*j,y+H+.32,.363,.024,.317,.057,0xb49b77)
  cap(f,u,y+H+.82,3.09,.523)
  shelf(f,u,deck,4.612,1.139,5)
  f.column(u,g+4.107,.523,.013,.013,.458,iron)
  f.column(u,g+3.937,.523,.047,.137,.124,0x514b41,6)
  f.column(u,g+3.786,.523,.102,.072,.219,0xe7d4a3,6)
  f.column(u,g+3.659,.523,.083,.042,.046,0x514b41,6)
  for(let i=0;i<4;i++)f.bar(u-.079+(i%2)*.156,g+3.785,.462+Math.floor(i/2)*.124,.018,.26,.018,iron)
  f.bar(u-1.771,g+1.242,.084,.413,.214,.087,cream)
  f.w.block(...f.at(u,.171),2.94,.377,f.yaw)
  postOffice(f)
  door(f,f.doors[5],cypress)
  const y75=f.grade(22.767)
  grate(f,22.767,y75+2.959,.892,.51)
  f.bar(22.767,y75+2.79,.065,.163,.104,.088,dark)
  f.map(...house([858,591,874,589,875,599,859,601]),22.767,y75+2.738,.113,.163,.104,{gain:2})
  grate(f,22.767,f.grade(22.767)+3.896,.859,1.382)
  f.map(...peg,21.76,g+3.585,.134,.128,.198)
}
// The badge appears in the 2017 photograph. It records the former MAFA
// premises, not a claim of current occupancy. Use the actual circular face.
function roundel(f,x,y,d){
  const g=new T.CircleGeometry(.217,32),uv=g.attributes.uv
  for(let i=0;i<uv.count;i++){
    const u=uv.getX(i)-.5,v=.5-uv.getY(i)
    uv.setXY(i,(561+60*u+3*v)/960,1-(393+65*v-4*u)/717)
  }
  f.solid(x,y,d,new T.CylinderGeometry(.219,.219,.041,28).rotateX(pi/2),cream)
  f.solid(x,y,d+.026,g,'ob-portal')
  rim(f,x,y,d+.026,.22,.012,brass,26)
}
function bustro(f,start,stop,top){
  const u=29.794,g=f.grade(u),deck=g+4.953,b=stop-start,x=(stop+start)/2
  const door76=f.doors[7],t=door76.depth
  const y=door(f,door76,green,0,true)
  f.map(...oldWood,u,y+.721,-t+.139,1.482,2.269,{gain:1.39})
  for(const s of S){
    const l=u+s*.967
    f.box(l,g+1.575,.132,.272,3.528,.239,pale)
    for(const k of [0,1,2])f.bar(l+s*(k*.073-.085),g+1.592,.267+.024*k,.044,3.292,.076,k===0?cream:0xbca37e)
    f.box(l+s*.048,g+3.267,.213,.318,.35,.414,stone)
    f.box(l,g+.226,.17,.379,.637,.346,stone)
    f.box(l,g+3.573,.237,.414,.104,.478,pale)
  }
  f.box(u,g+3.638,.178,2.582,.332,.378,pale)
  f.map(...number,u,g+3.529,.375,2.558,.208,{gain:1.77,sx:11})
  cap(f,u,g+3.972,3.034,.52)
  f.map(...banner,u,g+3.801,.503,2.931,.124,{gain:1.635,sx:10})
  roundel(f,u,g+3.984,.544)
  f.w.block(...f.at(u,.166),2.386,.343,f.yaw)
  // Carved stone beneath the five-pane timber projection.
  gallery(f,u,deck,4.639,5,green,true)
  const l=u-.29
  f.column(l,deck-.363,.932,.014,.014,.474,iron)
  f.bar(l,deck-.604,.936,.177,.111,.124,0x403b33,-.083)
  f.bar(l,deck-.604,1.003,.134,.077,.019,0xc8c2ad,-.083)
  tube(f,[[u+1.118,deck-.135,.923],[u+1.371,deck-.689,.57],[u+1.905,deck-.992,.379],[u+2.633,deck-1.028,.093]],.012,iron)
  for(const q of [24.842,27.334,32.276,34.667])sashWindow(f,q,deck+.229,1.164,2.721,0x5d7058)
  bead(f,u,deck+4.07,.104,1.123,1.53,.139,.216,0xd5c29e)
  bead(f,u,deck+4.07,.214,.968,1.347,.043,.07,cream)
  f.map(...stoneEdge,u,deck+3.433,.028,.961,1.274,{gain:1.05})
  cap(f,x,top-.152,b,.276)
  for(let i=0;i<24;i++)if(i%7!==4)f.box(start+(i+.5)*b/24,top-.412,.096,.24,.091+(i%3)*.023,.225,stone)
  door(f,f.doors[6],green)
  grate(f,24.842,g+2.366,.872,.724,fret)
  grate(f,27.334,g+.731,1.182,2.412,fret,true)
  f.map(...carved([356,637,413,629,411,687,358,695]),28.276,g+1.373,.192,.377,.339,{gain:1.152})
  door(f,f.doors[8],green)
  const r=34.193
  fan(f,r,g+3.158,.053,1.367,.717,green)
  arch(f,r,g+3.158,.066,1.367,.717,.078,.094,stone)
  f.box(r,g+3.118,.094,1.723,.084,.211,pale)
  grate(f,33.247,g+.982,.669,1.156)
  for(const q of [25.65,32.954]){
    f.bar(q,g+3.744,.074,.197,.16,.084,0x817561)
    for(let i=-2;i<=2;i++)f.bar(q+i*.035,g+3.744,.128,.019,.116,.038,0x514c3f)
  }
}
function eastCorner(f,start,top){
  const u=46.833,g=f.grade(u),L=f.L
  const deck=g+6.172
  door(f,f.doors[9],0x605244,0,true)
  gallery(f,38.043,deck-1.634,2.361,4,0xc3ae8b)
  door(f,f.doors[10],0x533a2a,.473)
  door(f,f.doors[11],coffee,0,true,.209)
  frame(f,u,g,2.028,3.629,.288,stone,.34)
  f.box(u,g+3.737,.148,2.677,.399,.403,stone)
  bead(f,u,g+3.747,.389,2.287,.321,.044,.054,0xa28a68)
  for(const s of S){
    f.box(u+1.179*s,g+3.944,.17,.427,.184,.409,pale)
    f.box(u+s*1.166,g+.206,.167,.433,.658,.368,stone)
  }
  rollerDoor(f,f.doors[12]);door(f,f.doors[13],cypress)
  gallery(f,u,deck,10.796,13,0xc5aa7f)
  for(const s of [-1,0,1]){
    const a=u+s*3.496
    sashWindow(f,a,deck-1.917,1.176,1.413,0xa19884,false,false)
    fan(f,a,deck-.495,.063,1.177,.221,grey)
    arch(f,a,deck-.495,.059,1.172,.223,.069,.079,pale)
  }
  const h=deck-2.015
  f.bar(u,h+.131,.198,1.198,.333,.039,cream)
  for(let i=-2;i<=2;i++)rim(f,u+i*.212,h+.134,.244,.091,.017,white,10)
  for(const [v,x,b]of [[deck+3.607,41.625,7.042],[deck+3.607,54.882,7.084],[deck+7.109,41.625,7.042],[deck+7.109,54.882,7.084]]){
    for(const k of [-1,1])sashWindow(f,x+k*1.859,v+.062,1.354,2.579,0x89785f,false,false)
    balcony(f,x,v,b,v>deck+6?iron:0x5b5444,.824,6)
  }
  for(const v of [deck+4.06,deck+7.513])sashWindow(f,48.064,v,1.171,2.218,cream,false,false)
  for(const q of [38.538,56.655]){
    sashWindow(f,q,deck+.367,1.29,2.026,0xa99c7d,false,false)
    for(const s of S)f.map(...greyShutter,q+s*.973,deck+.373,.145,.607,2.009,{gain:[2.452,2.087,1.407]})
  }
  sashWindow(f,56.576,g+2.452,1.352,2.661,0x395e48,true,false)
  for(const q of [start+.211,L-.354]){
    f.box(q,(top+g)/2-.878,.054,.472,top-g+1.749,.136,pale)
    cap(f,q,top-.198,.749,.478)
  }
  cap(f,(start+L)/2,top-.465,L-start,.422)
  wire(f,start+.181,L-.4,deck+.026,5)
}
function northSide(f,bays){
  // A sharp depression in the surface scan coincides with the entire
  // two-storey Casa Bustro. Preserve both visible blank return walls.
  const a=6*f.L/bays.length,b=9*f.L/bays.length
  for(const [j,bay]of bays.entries())bay.roof=j<6?10.718:j<9?4.528:9.873
  // The courtyard scan is very low. Close the three stone reveals even
  // where the thin outer skin of a projecting bay passes above the shell.
  for(const {centre:u,depth:d,width:w,height:h}of f.doors){
    const g=f.grade(u)
    for(const s of S)f.box(u+s*(w/2+.018),g+h/2-.082,-d/2,.067,h+.196,d+.036,stone)
    f.box(u,g+h+.021,-d/2,w+.059,.062,d+.036,stone)
  }
  scappi(f,6.851,a,10.718)
  bustro(f,a,b,4.528)
  eastCorner(f,b,9.873)
  for(const x of [6.851,a,b,59.072]){
    const y=f.grade(x)-.22,h=(x===a||x===b?4.172:9.37)-y
    f.column(x,y+h/2,.119,.053,.053,h,0x6f6153)
    for(let j=.928;j<h;j+=2.698)f.bar(x,y+j,.103,.129,.062,.159,iron)
  }
  wire(f,.044,6.783,f.grade(1)+4.639,2)
  wire(f,15.947,23.86,f.grade(18.53)+3.996,2)
}
// A datum shared by all classrooms keeps the transoms level above the
// descending pavement. The projecting hopper frames hinge at the top.
function hopper(f,x,y,d,b,h,c,theta){
  const w=b-.036,t=h-.02,l=t*Math.cos(theta),z=t*Math.sin(theta)
  const v=y+h-l*.5
  f.bar(x,v,d+z/2,w,l/Math.cos(theta),.021,0x4d5150,0,-theta)
  for(const s of S)f.bar(x+s*w*.5,v,d+z/2,.023,t,.03,c,0,-theta)
  f.bar(x,v,d+z/2,w,.022,.028,c,0,-theta)
  f.bar(x,v-l*.5,d+z,w+.027,.025,.033,c)
  for(const s of S)f.bar(x+s*w*.5,v-l*.409,d+z*.45,.019,.016,z*.91,c,0,.001)
}
function schoolDoor(f){
  const o=f.doors[1],x=o.centre,b=2.592,t=o.depth,d=-t+.064
  const g=f.grade(x),y=apron(f,o,.143,2,.251),H=g+o.height-y
  // A broad square opening in the pink masonry, a second cream reveal,
  // a clear pair of working leaves and a continuous row of round bosses.
  f.bar(x,y+H/2,d,o.width,H,.074,0xd6c0a3)
  f.bar(x,y+H/2,d+.092,b,H-.04,.127,coffee)
  f.map(...grain,x,y,d+.162,b,H,{gain:2.145,sx:6,sy:6})
  bead(f,x,y+H/2,d+.169,b-.066,H-.103,.077,.097,0x69422e)
  const width=(b-.132)/6,h=(H-.177)/9
  for(let i=0;i<6;i++)for(let j=0;j<9;j++){
    const u=x+(i-2.5)*width,a=y+.081+(j+.5)*h
    const edging=i===0||i===5||j===8
    f.bar(u,a,d+.184,width-.083,h-.12,.054,edging?0x63402c:0x774931)
    bead(f,u,a,d+.213,width-.102,h-.117,.037,.046,0x906047)
    bead(f,u,a,d+.221,width-.153,h-.17,.021,.025,0x523021)
    if(edging)f.solid(u,a,d+.244,new T.CircleGeometry(Math.min(width,h)*.258,15),0x925b39)
    else f.bar(u,a,d+.218,width-.181,h-.201,.032,0x805338)
  }
  f.bar(x,y+(H-h)*.5,d+.209,.041,H-h,.067,dark)
  knockers(f,x,y+1.451,d+.241,1.752,0x35403a)
  const left=x-1.792,right=x+1.588
  f.bar(left,y+1.763,d+.102,.723,.33,.065,0xcebeaa)
  f.bar(right,y+1.294,d+.102,.323,.442,.048,0xa79983)
  f.bar(right,y+1.392,d+.145,.194,.046,.093,dark)
  const a=document.createElement('canvas');a.width=768;a.height=352
  const p=a.getContext('2d')
  p.fillStyle='#d6c5a9';p.fillRect(0,0,768,352)
  p.fillStyle='#30271e';p.textAlign='center';p.font='italic 84px Georgia,serif'
  p.fillText('St. Albert the Great',384,143,669)
  p.fillText('College',384,275)
  for(const s of S)p.fillRect(384+s*254-81,245,169,5)
  const tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  f.solid(left,y+1.762,d+.137,new T.PlaneGeometry(.71,.324),new T.MeshLambertMaterial({map:tex}))
  for(const s of S)for(const z of S)f.ball(left+s*.327,y+1.761+z*.139,d+.146,.011,.011,.011,iron,5)
  f.bar(right+.249,y+1.876,d+.089,.437,.524,.057,cream)
  for(let i=0;i<12;i++)f.bar(right+.248,y+1.74+.02*i,d+.12,.317,.007,.011,0x827664)
  f.bar(right+.247,y+2.01,d+.12,.326,.034,.008,iron)
  // A second, smaller door uses the same raised leaves.
  door(f,f.doors[0],coffee,0,true)
}
function schoolShop(f){
  const o=f.doors[2],x=o.centre,g=f.grade(x),b=o.width,d=-o.depth+.09
  const y=apron(f,o,.108),h=g+o.height-y
  f.bar(x,y+h/2,d,b,h,.095,dark)
  f.map(...shopWindow,x,y+.034,d+.075,b,h-.034,{gain:2.21})
  for(const s of S)f.bar(x+s*b*.482,y+h/2,.033,.053,h,.099,iron)
  f.bar(x,y+.381,-.364,b,.762,.366,0x564439)
  f.bar(x,y+.792,-.356,b+.018,.065,.427,0xd8cbb6)
  for(let j=0;j<4;j++)f.bar(x+(j-1.5)*.42,y+.861,-.381,.361,.087,.294,0x9c9589)
  glass(f.w,f,x,y+.817,-.113,b-.041,1.757)
  f.bar(x,y+1.617,-.093,.042,1.692,.041,0x453d34)
  f.bar(x,y+2.46,-.114,b,.074,.125,iron)
  f.bar(x,g+o.height+.49,.149,b+.34,1.023,.287,0x392b22)
  f.map(...shopSign,x,g+o.height+.025,.303,b+.229,.939,{gain:1.938,sx:9,sy:5})
  const q=x-2.551
  f.solid(q,g+2.479,.119,new T.CircleGeometry(.193,18),0x875144)
  f.solid(q,g+2.479,.126,new T.CircleGeometry(.157,18),0x344052)
  for(const s of S)f.bar(q,g+2.479,.139,.318,.024,.019,0x823e33,s*pi/4)
  f.map(...vent,q-1.732,g+3.337,.147,.504,.467)
  f.bar(q-1.732,g+3.579,.091,.532,.483,.111,iron)
}
function classrooms(f,top){
  const left=.276,right=26.586,b=right-left,x=(left+right)/2
  const deck=f.grade(13.674)+5.931,story=(top-deck-.391)/4
  const pink=0xd9b899,ivory=0xe5d5b8,muntin=0x413f3c
  let a=left
  const plain=(a,b,h)=>{
    const base=h??Math.min(f.grade(a),f.grade(b))-.39
    f.bar((a+b)*.5,(deck+base)/2,.037,b-a,deck-base,.069,0xcdb094)
  }
  for(const o of f.doors.slice(0,2)){
    const u=o.centre-o.width/2,v=u+o.width
    plain(a,u);plain(u,v,f.grade(o.centre)+o.height);a=v
  }
  plain(a,right)
  schoolDoor(f)
  // The school plaque and large carved entry are well below the first
  // window rank. Six small gridded lights sit on either side of the door.
  for(const x of [2.706,6.062,9.348,17.899,21.293,24.542]){
    const bottom=deck-2.918,h=1.414,w=1.368
    f.map(...hallLight,x,bottom,.089,w,h,{gain:1.196})
    bead(f,x,bottom+h*.5,.112,w,h,.047,.061,0x987f66)
    for(let i=-2;i<=2;i++)f.bar(x+i*w/6,bottom+h*.5,.136,.029,h,.039,ivory)
    for(let i=1;i<=3;i++)f.bar(x,bottom+i*h/4,.129,w,.027,.039,ivory)
  }
  for(const u of [6.173,21.277,24.545])for(const s of S){
    const x=u+s*.391
    f.bar(x,f.grade(x)+.973,.084,.668,.714,.077,0xa0967d)
    for(let j=0;j<=9;j++)f.bar(x,f.grade(x)+.668+j*.068,.137,.66,.037,.037,cream)
  }
  f.bar(x,deck-1.012,.119,b,.399,.225,ivory)
  for(const u of [left+.192,right-.192])f.bar(u,deck-3.891,.132,.389,5.489,.257,ivory)
  const n=8,step=(b-.254)/n
  f.bar(x,(deck+top)*.5,.292,b,top-deck,.558,pink)
  for(const y of [deck+.129,top-.152])f.bar(x,y,.428,b+.162,.272,.844,ivory)
  for(let i=0;i<=n;i++)f.bar(left+.127+step*i,(top+deck)/2,.431,.261,top-deck,.858,ivory)
  for(let j=0;j<4;j++)for(let i=0;i<n;i++){
    const p=left+.127+(i+.5)*step,y=deck+.267+j*story,h=story*.621,w=step-.285
    f.bar(p,y+h/2,.591,w,h,.066,0x51483f)
    f.map(...(i%3===2?schoolGlazing:fallGlass),p,y,.632,w,h,{gain:j%2?1.34:1.006,sx:4,sy:3,mirror:i%2===0})
    bead(f,p,y+h/2,.68,w-.042,h-.041,.069,.081,muntin)
    const columns=6,r=w/columns
    for(let q=1;q<columns;q++)f.bar(p+w*(q/columns-.5),y+h/2,.682,.03,h,.042,muntin)
    for(let q=1;q<4;q++)f.bar(p,y+h*q/4,.692,w,.023,.039,muntin)
    f.bar(p,y-.061,.692,w+.079,.121,.302,0xd0ab90)
    if((i+j*2)%5!==0){
      const from=(i+j)%3===0?0:2
      for(let k=from;k<from+4;k+=2)hopper(f,p+(k-2)*r,y+h*.252,.715,2*r,h*.502,muntin,.713+.193*((j+i)%3))
    }
  }
  for(const [i,p]of [6.018,18.696].entries()){
    f.bar(p,deck-.391,.434,2.64,.761,.761,0xb3a38a)
    f.bar(p,deck-.393,.819,2.521,.612,.034,0x443f37)
    for(let j=-12;j<=12;j++)f.bar(p+.098*j,deck-.401,.858,.045,.633,.064,ivory)
    for(const s of S)f.bar(p,deck-.393+s*.358,.484,2.742,.092,.883,cream)
    tube(f,[[p,deck-.783,.499],[p,deck-1.192,.293],[p+.239,deck-1.351,.123],[p+(i?1:-1)*2.428,deck-1.329,.109]],.019,iron)
  }
  // The exposed limestone stair core at Old Theatre Street has a
  // separate rhythm of three narrow lights per landing.
  f.map(...cement,28.063,deck-.637,.017,2.543,top-deck+.562,{gain:1.111,sy:8})
  for(let j=0;j<4;j++)for(let i=-1;i<=1;i++){
    const u=30.924+1.067*i,y=deck+.22+j*story,h=1.519
    f.map(...hallLight,u,y,.062,.622,h,{gain:1.371})
    bead(f,u,y+h/2,.084,.611,h,.051,.052,muntin)
    f.bar(u,y+.759,.089,.023,h,.039,muntin)
    for(let k=1;k<=3;k++)f.bar(u,y+k*h/4,.095,.607,.021,.031,muntin)
    if(j===0&&i<=0)hopper(f,u,y+h*.47,.133,.635,h*.518,muntin,.637)
  }
  wire(f,right,f.L-.081,deck-1.043,3)
  schoolShop(f)
}
// The opposite, less well exposed frontage retains the long level cornice
// seen in the scan. Preserve a mixture of residential and shuttered service
// openings without inferring names from the shops across the junction.
function southSide(f,roof){
  const doors=f.doors,L=f.L
  for(const [i,o]of doors.entries()){
    if(i===1||i===6)rollerDoor(f,o)
    else door(f,o,[green,grey,0x624838,0x6c322c,green,0x534138,grey,cypress,coffee][i],[.52,0,.448,0,.764,0,0,.46,0][i],i===4||i===8)
  }
  const h=roof-4.416,m=h-4.393,l=m-4.285
  for(const i of [0,1,2,3,5]){
    const {centre:x,width:b,height:H}=doors[i],y=f.grade(x)+H+.437
    const gap=l-y-.841
    if(gap>.58)grate(f,x,y,b*.713,Math.min(1.115,gap),grille)
  }
  for(const x of [1.351,5.837,10.326,14.743,20.193,27.1,31.282,35.458,39.776,46.621]){
    const y=f.grade(x)
    const wide=x===20.193||x===27.1
    grate(f,x,y+1.017,wide?1.38:.797,wide?2.204:1.471,wide?fret:grille,true)
    if(wide||x===10.326||x===14.743)cap(f,x,y+(wide?3.53:2.855),wide?1.909:1.346,.279)
  }
  for(const x of [.374,15.825,31.049,39.896,L-.241]){
    const g=f.grade(x)
    f.box(x,(g+roof-.34)/2,.075,.398,roof-g+.219,.152,stone)
    f.box(x,g+.651,.109,.453,1.69,.221,pale)
    cap(f,x,roof-.541,.659,.417)
  }
  cap(f,7.991,roof-.392,15.97,.48)
  cap(f,27.794,roof-.758,23.931,.455)
  cap(f,(39.934+L)/2,roof-.193,L-39.934,.329)
  for(let j=0;j<39;j++){
    const u=16.086+.593*j
    f.bar(u,roof-1.073,.194,.131,.126,.338,0xbc9d78)
  }
  // The open wrought-iron railing and shuttered flank face the approach
  // from the theatre. The other faces of the junction have separate models.
  for(const [v,j]of [[l,0],[m,1],[h,2]]){
    for(const [i,x]of [3.728,7.91,12.441].entries()){
      const blind=(i+j)%3!==0
      sashWindow(f,x,v+.048,1.403,2.553,blind?cypress:0x6a6456,blind)
    }
    if(j===1)balcony(f,7.91,v,10.869,iron,.842,7)
    else if(j===0)gallery(f,7.91,v,3.114,5,0x4c5c52)
    else balcony(f,3.728,v,2.24,iron,.687,2)
  }
  const centre=23.761
  for(const v of [l+.079,m+.079,h+.079]){
    for(const x of [17.82,20.771,centre,26.752,29.703]){
      const close=x===17.82||x===29.703
      sashWindow(f,x,v+.21,close?1.122:1.341,2.264,close?olive:green,v>h||close,v<h)
    }
  }
  gallery(f,centre,l,4.161,6,0x234936)
  gallery(f,centre,m,4.022,6,0x607362)
  for(const x of [17.82,29.703])balcony(f,x,l+.041,2.125,iron,.727,2)
  for(const s of S){
    const x=centre+s*1.377,y=f.grade(centre)
    f.box(x,y+1.611,.147,.359,3.742,.292,pale)
    f.box(x,y+.239,.171,.442,.708,.343,stone)
    cap(f,x,y+3.231,.713,.422)
    f.w.block(...f.at(x,.158),.464,.371,f.yaw)
  }
  arch(f,centre,f.grade(centre)+2.996,.043,2.674,.952,.156,.241,pale)
  for(const x of [33.27,37.34,41.934,45.884]){
    for(const v of [m+.11,h+.138])sashWindow(f,x,v,1.384,2.526,0x72614a,x<39,x<39)
    sashWindow(f,x,l+.316,1.198,2.057,cypress,false,false)
  }
  balcony(f,35.277,m+.084,7.282,iron,.754,5)
  for(const x of [41.934,45.884])balcony(f,x,m+.089,2.463,iron,.727,2)
  for(const u of [1.126,15.456,31.495,40.358]){
    const g=f.grade(u)
    f.column(u,(g+roof-1.086)/2,.137,.051,.051,roof-g-.626,0x625849)
    for(let v=g+.56;v<roof-1;v+=2.92)f.bar(u,v,.126,.145,.055,.171,iron)
  }
  for(const [a,b]of [[.632,15.412],[15.56,31.09],[31.198,39.884],[40.036,L-.162]]){
    const y=f.grade((a+b)/2)+4.042
    wire(f,a,b,y,3)
  }
}
// The adjoining St Dominic Street uses the same construction details.
export {joinery,bead,tube,rim,cap,wire,apron,arch,fan,head,knockers,frame,door,grate,sashWindow,shelf,gallery,balcony,rollerDoor}
