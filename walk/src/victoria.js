import * as T from 'three'
import {surface} from './storefront.js'
import {gateStart,gateEnd,gateDepth as depth,gateLength as length,gateLevel,openingEdges as edge} from './victoriaPlan.js'

const middle=length*.5,base=gateLevel(0),ivory='light',ashlar='stone'
const sample=points=>['vg-arches',1280,831,points]
const part=(points,t)=>{
  const s=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
  return new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,steps:1})
}

// A single open section through both carriage arches and both rectangular
// foot passages. The vault soffits rise uphill, the cornice stays level.
function passage(w,f){
  const contour=[[0,-1.9]]
  for(let i=1;i<edge.length;i+=2){
    const a=edge[i],b=edge[i+1]
    if(b===undefined)break
    const arch=i===3||i===5,spring=arch?3.05:2.85
    contour.push([a,-1.9],[a,spring])
    if(arch)for(let j=1;j<24;j++){
      const t=Math.PI*j/24
      contour.push([(a+b)*.5-(b-a)*.5*Math.cos(t),spring+.74*Math.sin(t)])
    }
    contour.push([b,spring],[b,-1.9])
  }
  contour.push([length,-1.9],[length,12.56],[0,12.56])
  const g=part(contour,depth),p=g.attributes.position
  for(let i=0;i<p.count;i++){
    if(p.getY(i)<5)p.setY(i,p.getY(i)+gateLevel(p.getZ(i)-depth)-base)
  }
  g.computeVertexNormals()
  f.solid(0,base,-depth,g,ashlar)
  // Match the masonry, including the shallow pilasters at street level.
  // An unbroken collision ring here would silently seal all four passages.
  for(let i=0;i<edge.length;i+=2){
    const a=edge[i],b=edge[i+1],d=i===4?.26:.54
    w.block(...f.at((a+b)/2,(d-depth)*.5),b-a,depth+d,f.yaw)
  }
  // Cut back the light stone reveals in successive courses. The thin
  // dark ribs inside the crossing give a reading of depth from either end.
  for(const face of [0,-depth]){
    const sign=face===0?1:-1,level=gateLevel(face)
    for(const side of [-1,1]){
      const centre=middle+side*(middle-6.29)
      for(let i=0;i<13;i++){
        const a=i/13*Math.PI+.005,b=(i+1)/13*Math.PI-.005
        const polar=(t,r)=>[centre+Math.cos(t)*(1.42+r),3.05+Math.sin(t)*(.74+r)]
        f.solid(0,level,face+(sign===1?0:-.077),part([polar(a,0),polar(a,.233),polar(b,.233),polar(b,0)],.077),i%3?ashlar:ivory)
      }
      const u=middle+side*(middle-2.405)
      f.box(u,level+3.026,face+sign*.08,1.647,.352,.177,ashlar)
      f.box(u,level+3.255,face+sign*.112,1.94,.114,.264,ivory)
    }
  }
  for(const side of [-1,1]){
    const u=middle+side*(middle-6.29)
    for(let k=1;k<5;k++){
      const d=-k*depth/5
      const points=[]
      for(let i=0;i<=20;i++)points.push([u+1.42*Math.cos(i*Math.PI/20),3.05+.74*Math.sin(i*Math.PI/20)])
      for(let i=20;i>=0;i--)points.push([u+1.412*Math.cos(i*Math.PI/20),3.02+.728*Math.sin(i*Math.PI/20)])
      f.solid(0,gateLevel(d),d,part(points,.066),'dark')
    }
    const v=middle+side*(middle-2.405)
    for(let i=1;i<=3;i++){
      const d=-i*depth/4
      f.box(v,gateLevel(d)+2.787,d,1.39,.122,.137,'dark',0,Math.atan(.312))
    }
  }
}

// A photograph is mapped onto each shaped relief, not over the holes or
// the whole façade. Use the original source pixels on the cut silhouette.
function carving(f,u,y,d,width,points,thickness){
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
  const l=Math.min(...xs),r=Math.max(...xs),bottom=Math.max(...ys),scale=width/(r-l)
  const coords=points.map(([x,v])=>[(x-(l+r)*.5)*scale,(bottom-v)*scale])
  f.solid(u,base+y,d,part(coords,thickness),ashlar)
  const shape=new T.ShapeGeometry(new T.Shape(coords.map(p=>new T.Vector2(...p))))
  const p=shape.attributes.position,uv=shape.attributes.uv
  for(let j=0;j<p.count;j++)uv.setXY(j,(p.getX(j)/scale+(l+r)*.5)/1280,1-(bottom-p.getY(j)/scale)/831)
  f.solid(u,base+y,d+thickness+.003,shape,'vg-arches')
}

function frontispiece(f){
  const box=(u,y,d,b,h,t,m)=>f.box(u,base+y,d,b,h,t,m)
  for(const s of [-1,1]){
    const at=(x,y,d,b,h,t,m)=>box(s<0?x:length-x,y,d,b,h,t,m)
    const u=s<0?2.405:length-2.405
    // Paired smooth pilasters, raised plinths and deep empty side niches.
    for(const a of [.87,3.81]){
      at(a,.327,.275,1.044,1.752,.546,'dark')
      at(a,1.243,.3,1.112,.144,.595,ivory)
      at(a,1.388,.277,1.023,.148,.546,ashlar)
      at(a,1.493,.257,.925,.068,.511,ivory)
      at(a,4.495,.208,.801,5.96,.409,ivory)
      at(a,7.483,.248,.912,.155,.513,ashlar)
      at(a,7.595,.258,1.026,.098,.594,ivory)
      at(a,7.713,.283,1.187,.14,.618,ashlar)
    }
    for(let j=0;j<18;j++){
      at(4.55,.204+j*.42,.074,.609,.398,.15,j%4?ashlar:ivory)
      at(.205,.204+j*.42,.071,.397,.399,.147,ashlar)
    }
    at(2.405,3.49,.153,1.98,.302,.304,ivory)
    const niche=s<0?[335,443,401,443,402,576,329,576]:[871,443,938,443,940,576,872,576]
    surface(f,sample(niche),u,base+3.657,.016,1.55,2.974)
    for(let k=0;k<11;k++){
      const a=k*Math.PI/11+.008,b=(k+1)*Math.PI/11-.008
      const point=(v,r)=>[u+r*Math.cos(v),5.967+r*Math.sin(v)]
      f.solid(0,base,.021,part([point(a,.76),point(b,.76),point(b,1.061),point(a,1.061)],.121),ashlar)
    }
    // The heraldic medallions occupy blind upper arches over the carriageway.
    const c=s<0?6.29:length-6.29
    at(6.29,4.119,.075,2.878,.231,.183,ashlar)
    surface(f,sample(s<0?[505,459,598,459,598,556,505,556]:[682,459,776,459,776,556,682,556]),
      c,base+4.267,.045,2.023,2.114)
    for(let j=0;j<13;j++){
      const a=j*Math.PI/13+.009,b=(j+1)*Math.PI/13-.009
      const point=(v,r)=>[c+r*Math.cos(v),5.18+r*Math.sin(v)*.896]
      f.solid(0,base,.016,part([point(a,1.375),point(b,1.375),point(b,1.759),point(a,1.759)],.146),ashlar)
    }
    // Long cut voussoirs spread out to meet the horizontal upper courses.
    for(let j=-2;j<=2;j++){
      const x=c+j*.438
      f.solid(0,base,.014,part([[x-.205,6.647-.119*Math.abs(j)],[x+.205,6.647-.119*Math.abs(j)],
        [c+j*.603+.284,7.637],[c+j*.603-.284,7.637]],.114),ashlar)
    }
    at(2.405,8.165,.226,4.316,.813,.465,ashlar)
    at(2.405,8.635,.346,4.468,.151,.712,ivory)
    at(2.405,9.263,.427,4.651,.22,.866,ashlar)
    at(2.405,9.435,.448,4.806,.138,.905,ivory)
    at(2.405,10.992,.066,3.66,2.94,.132,ashlar)
    const panel=s<0?[337,219,419,219,419,280,337,280]:[859,219,943,219,943,282,859,282]
    surface(f,sample(panel),u,base+10.165,.148,1.932,1.416)
    for(const x of [1.048,3.762]){
      at(x,11.038,.213,.494,2.56,.441,ivory)
      at(x,9.869,.269,.739,.367,.549,ashlar)
      at(x,12.093,.281,.664,.172,.571,ivory)
    }
    at(2.405,12.506,.25,3.811,.191,.614,ashlar)
    at(2.405,12.684,.297,3.943,.15,.721,ivory)
    const crest=s<0?[[295,181],[303,175],[337,162],[350,159],[354,129],[368,123],[362,105],
      [379,99],[393,106],[390,124],[399,132],[404,157],[437,172],[446,182]]:
      [[830,185],[845,174],[868,162],[870,139],[877,129],[877,116],[891,110],[904,114],[904,125],
        [914,140],[918,163],[954,178],[960,187]]
    carving(f,u,12.77,.076,3.414,crest,.386)
  }
  for(let j=0;j<16;j++)box(middle,.18+j*.413,.112,1.121,.389,.229,j%4?ashlar:ivory)
  for(let k=0;k<4;k++)box(middle,6.695+k*.295,.076,1.137+.33*k,.268,.153,ashlar)
  // Triglyphs, dentils and the strongly projecting cornice.
  for(const [y,h,d,m] of [[7.7,.144,.26,ivory],[7.88,.192,.319,ashlar],[8.09,.118,.38,ivory],
    [8.913,.169,.415,ashlar],[9.09,.139,.56,ivory],[9.269,.203,.631,ashlar],[9.415,.103,.702,'dark'],
    [9.527,.12,.827,ivory],[12.461,.144,.474,ashlar],[12.59,.147,.625,'dark']]){
    box(middle,y,d*.365,length+.14,h,d,m)
  }
  for(let j=0;j<17;j++){
    const u=.525+(length-1.05)*j/16,d=Math.abs(u-middle)>4.15?.49:.188
    for(const s of [-1,0,1])box(u+s*.117,8.503,d,.073,.61,.117,ivory)
    box(u,8.189,d,.381,.078,.142,ashlar)
    for(let n=-2;n<=2;n++)box(u+n*.071,8.122,d,.038,.079,.075,ivory)
    box(u,9.146,d+.11,.336,.232,.329,ashlar)
  }
  box(middle,11.031,.107,4.04,1.358,.219,'dark')
  box(middle,11.031,.174,3.916,1.259,.215,ivory)
  surface(f,sample([559,232,718,233,718,275,559,274]),middle,base+10.525,.286,3.654,.998)
  box(middle,12.771,-.24,4.154,.229,1.068,ashlar)
  carving(f,middle,12.835,-.147,4.763,[[549,184],[550,168],[536,124],[553,131],[540,85],
    [561,106],[560,83],[572,88],[577,76],[590,82],[608,109],[616,91],[624,89],[620,73],[626,64],
    [639,54],[653,66],[649,89],[659,94],[668,101],[680,89],[693,77],[704,94],[713,79],[705,113],
    [737,85],[720,132],[742,120],[721,162],[719,182],[663,188],[618,188]],.548)
}

export function buildVictoria(w,front){
  const f=front(gateStart,gateEnd)
  passage(w,f)
  frontispiece(f)
  // Plain rear courses and end returns. The prominent inscription and
  // carved trophies face downhill towards the harbour.
  for(const [y,h,d] of [[7.82,.194,.168],[9.36,.196,.279],[12.56,.193,.276]]){
    f.box(middle,base+y,-depth-d*.32,length+.227,h,d,ivory)
    for(const x of [0,length])f.box(x,base+y,-depth*.5,d,h,depth+.26,ashlar)
  }
  for(const x of [1.178,3.786,middle,length-3.786,length-1.178]){
    f.box(x,base+4.732,-depth-.071,.679,6.274,.143,ashlar)
  }
}
