// Triq San Bastjan at the French Curtain. These OSM footprints include
// open yards, deep scarps and a bridge, so no residential shell is used.
import * as T from 'three'
import {surface} from './storefront.js'
import {arc} from './merchantsStone.js'

const stone='stone',pale='light',old='dark',worn='rough',iron=0x414340,green=0x164136
const sides=[-1,1], pi=Math.PI
const museum=q=>['fj-museum',1152,1152,q]
// Reference frame reduced to 2060 x 575 from x4250,y775 in the panorama.
const curtain=q=>['fj-curtain',13312,2996,q.map((v,i)=>v*4110/2060+(i%2?775:4250))]
const ashlar=curtain([323,276,811,223,806,427,323,444])
const smooth=curtain([1259,259,1507,264,1507,474,1258,471])
const darkStone=museum([43,307,325,353,321,536,42,512])
const lighter=museum([492,384,822,402,822,501,491,482])
const vec=(x,y)=>new T.Vector2(x,y)
function panel(f,points,d,depth,m){
  const shape=new T.Shape(points.map(([x,y])=>vec(x,y)))
  f.solid(0,0,d,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}),m)
}
function mass(w,ring,b,t,m){
  const [x,z]=ring[0],shape=new T.Shape(ring.map(([u,v])=>vec(u-x,z-v)))
  w.mesh(new T.ExtrudeGeometry(shape,{depth:t-b,bevelEnabled:false}).rotateX(-pi/2),m,x,b,z)
}
function stretch(f,a,b,low,high,depth,m,at=0){
  f.box((a+b)/2,(low+high)/2,at-depth/2,b-a,high-low,depth,m)
}
function fence(w,f,u,width,thickness,d){
  w.block(...f.at(u,d),width,thickness,f.yaw)
}
function coping(f,y){
  f.box(f.L/2,y-.146,-.25,f.L+.13,.15,.878,stone)
  const g=new T.CylinderGeometry(.155,.155,f.L+.228,12).rotateZ(pi/2)
  f.solid(f.L/2,y-.036,.096,g,pale)
  f.box(f.L/2,y,-.322,f.L+.198,.217,.828,pale)
}
// Two physical cuts per loophole. The outer mouth is wider than the
// throat. Some look through to the sky, others into the shaded gallery.
function parapet(f,top,n,opts={}){
  const {h=.482,width=.29,lip=.572,a=0,b=f.L,l=0,r=0,m=old}=opts
  const y=top-lip-h,w=(b-r-a-l)/n
  stretch(f,a,b,y+h,top,.69,m)
  stretch(f,a,b,y-.292,y,.69,m)
  const x0=a+l+w/2
  for(let i=0;i<=n;i++){
    const x=x0+i*w
    stretch(f,i?x-w+width/2:a,i<n?x-width/2:b,y,y+h,.259,m)
    stretch(f,i?x-w+width*.22:a,i<n?x-width*.22:b,y,y+h,.43,stone,-.259)
    if(i<n){
      f.box(x,y+.007,-.123,width,.034,.26,i%3?stone:pale)
      f.box(x,y+h-.015,-.122,width,.03,.25,0x67553e)
    }
  }
  return y-.292
}
// Irregular water staining is strongest on the long parapet, especially
// by the turn. The two distinct photographic fragments end on bed joints.
function scars(f,end,top,count,seed){
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<count;i++){
    const u=.56+rand()*(end-1.12)
    if(u>6.5&&u<12.8)continue
    const n=1+Math.floor((u<17?8:5)*rand())
    for(let k=0;k<n;k++){
      const x=u+(k%2?.19:-.17)*rand(),y=top-1.588-k*.32
      f.box(x,y,.008+rand()*.01,.29+rand()*.29,.275+rand()*.05,.034,
        [0x8e7859,0xaa8c68,0xb69c76,0x75654e,0xceaa7b][Math.floor(rand()*5)])
    }
  }
}
function archHead(f,u,y,d,b,h,t,depth,m){
  const pts=[[u-b/2,y+h+t],[u-b/2,y]]
  for(let i=1;i<=18;i++)pts.push([u-b*.5*Math.cos(i*pi/18),y+h*Math.sin(i*pi/18)])
  pts.push([u+b/2,y+h+t])
  panel(f,pts,d-depth,depth,m)
}
// Former museum entrance. The outer portal is square headed. The vault,
// courtyard, inner arch and workshop door remain visible through the grille.
function museumGate(w,f,u,b,top){
  const y=f.grade(u)-.035,h=4.486,l=u-b/2,r=u+b/2
  stretch(f,l,r,y+h,top,2.86,old)
  surface(f,lighter,u,y+h+.038,.014,b+.31,top-y-h-.05)
  stretch(f,l-.13,l,y-.92,y+h+.02,5.87,stone)
  stretch(f,r,r+.13,y-.92,y+h+.02,5.87,stone)
  stretch(f,l,r,y-.85,y+.029,9,'paving')
  archHead(f,u,y+2.72,-1.35,b,1.39,.45,1.54,old)
  arc(f,u,y+2.72,-1.37,b-.086,1.37,.15,.13,stone)
  stretch(f,l-.5,r+.5,y-.2,y+6.02,.48,pale,-6.4)
  f.box(u,y+1.22,-6.378,2.06,2.45,.051,green)
  f.box(u,y+3.017,-6.372,2.06,1.13,.053,0x637976)
  for(let i=-4;i<=4;i++)f.box(u+i*.249,y+3.017,-6.312,.054,1.15,.061,green)
  f.box(u,y+3.02,-6.314,2.06,.046,.074,green)
  for(let j=-16;j<=16;j++)f.box(u+j*(b-.166)/32,y+h*.5,-.082,.021,h-.058,.028,0x1c312c)
  for(const x of [l+.045,u-.044,u+.044,r-.045]){
    f.box(x,y+h*.5,-.014,.084,h,.108,green)
    f.box(x-.02,y+h*.5,.046,.017,h-.023,.014,0x345b47)
  }
  for(const v of [.093,1.545,3.089,h-.099,h])f.box(u,y+v,-.007,b,.077,.119,green)
  for(const s of sides){
    const dx=b/2-.164
    for(let j=0;j<3;j++){
      const dy=j===2?1.18:1.36
      f.box(u+s*b*.25,y+[.828,2.302,3.728][j],.008,Math.hypot(dx,dy),.054,.066,green,-s*Math.atan2(dy,dx))
      f.box(u+s*(b/2-.11),y+.21+j*1.4,.076,.092,.164,.089,iron)
    }
    for(const k of [1.545,3.089])f.box(u+s*(b/2-.13),y+k,.052,.18,.18,.044,green,pi/4)
  }
  for(const v of [1.545,3.089])f.box(u,y+v,.07,.295,.295,.039,green,pi/4)
  // Small enamel and paper notices, separately backed, no part of the
  // parked vehicle or background of the photograph appears on the bars.
  for(const [x,v,a,c,q] of [
    [u+.49,1.339,.338,.195,[713,779,742,781,741,800,713,799]],
    [u+.797,1.315,.228,.292,[744,778,766,779,766,806,744,805]],
    [u-.919,1.316,.363,.28,[589,783,618,784,619,807,588,805]],
    [r+.68,3.145,.667,.232,[868,623,924,625,924,646,868,642]],
    [r+.425,4.29,.33,.248,[860,523,890,524,890,546,859,544]]
  ]){
    f.box(x,y+v,.093,a+.022,c+.023,.072,iron)
    surface(f,museum(q),x,y+v-c*.5,.135,a,c)
  }
  f.column(u+1.08,y+9.89,-4.8,.029,.051,7.87,0xb9b6a2)
  f.ball(u+1.08,y+13.832,-4.8,.066,.064,.066,0x817459)
}
function planting(w,f,u,d,h,r,seed){
  const [x,z]=f.at(u,d),y=w.ground(x,z)
  f.column(u,y+h*.39-.24,d,.041,.074,h*.78+.72,0x504330)
  // Compact oleanders, with individual leaf clusters around the clipped crown.
  for(let j=0;j<19;j++){
    const t=j*2.399+seed,v=(j+.5)/19*2-1,b=Math.sqrt(1-v*v)*r*.72
    f.ball(u+b*Math.cos(t),y+h+v*r*.69,d+b*Math.sin(t),r*.46,r*.445,r*.44,
      [0x475631,0x5b6934,0x36492a,0x6a743f,0x33442c][(seed+j)%5],5)
  }
  const clear=h-r*1.18>2.09?.36:r*2.47
  fence(w,f,u,clear,clear,d)
}
function roadside(w,f){
  for(const [u,d,h,r] of [[3.62,.882,1.56,.66],[5.71,.847,1.27,.517],[15.67,1.15,.84,.767],[17.95,1.21,.76,.691]])
    planting(w,f,u,d,h,r,Math.round(u))
  const u=13.64,d=1.024,y=w.ground(...f.at(u,d))
  f.column(u,y+.31,d,.202,.199,.816,0x68685d,14)
  for(let j=0;j<12;j++){
    const a=j*pi/6
    f.column(u+.198*Math.cos(a),y+.37,d+.198*Math.sin(a),.012,.014,.618,0x818179,5)
  }
  for(const [z,r,h,c] of [[.072,.231,.093,iron],[.738,.23,.044,iron],[.829,.174,.157,0x343632],[.939,.233,.061,iron]])
    f.column(u,y+z,d,r,r,h,c,14)
  f.column(u,y+.996,d,.058,.231,.067,0x616661,14)
  fence(w,f,u,.477,.477,d)
  const a=19.6,b=23.15,sy=w.ground(...f.at((a+b)*.5,1.075))
  for(const k of [-1,1]){
    const x=(a+b)*.5+k*.85
    f.box(x,sy+.153,1.3,.118,.672,.435,iron)
    f.box(x,sy+.687,1.036,.076,.674,.061,iron,0,-.139)
  }
  for(let j=0;j<5;j++){
    f.box((a+b)/2,sy+.46,1.061+j*.107,2.14,.059,.094,0x77573b)
    f.box((a+b)/2,sy+.584+j*.093,1.049-j*.017,2.14,.077,.059,0x846544)
  }
  fence(w,f,(a+b)/2,2.21,.693,1.269)
  // The short guard rail follows the bend, leaving a pavement behind it.
  const ends=[[14.824,4.68],[19.34,4.143],[23.72,3.95],[27.92,4.116]]
  for(let j=1;j<ends.length;j++){
    const [a,d]=ends[j-1],[b,e]=ends[j],A=f.at(a,d),B=f.at(b,e)
    const y=w.ground(...A),h=w.ground(...B)
    for(const [v,t,c] of [[.514,.201,0x878477],[.395,.051,0xaea995],[.628,.055,0xada998]]){
      const g=new T.BoxGeometry(Math.hypot(b-a,e-d,h-y),t,.115).rotateZ(Math.atan2(h-y,Math.hypot(b-a,e-d))).rotateY(-Math.atan2(e-d,b-a))
      f.solid((a+b)/2,(h+y)/2+v,(d+e)/2,g,c)
    }
    for(const k of [0,.5,1])f.box(a+(b-a)*k,y+(h-y)*k+.203,d+(e-d)*k,.106,.789,.117,0x736e62)
    w.fence(...A,...B,.18)
  }
}

function vendome(w,front,ring){
  const f=front(ring[3],ring[4]),u=9.42,b=3.42,l=u-b/2,r=u+b/2
  const wall=-18.52,y=parapet(f,wall,66,{l:.38,r:.4,m:old,width:.342,h:.554,lip:.68})
  // Cut a deep slot into the platform rather than drawing a door on stone.
  const notch=[f.at(l),f.at(l,-7.09),f.at(r,-7.09),f.at(r)]
  mass(w,[...ring.slice(0,4),...notch,...ring.slice(4)],-38.4,-21.16,old)
  for(const [a,end] of [[0,l],[r,f.L]])stretch(f,a,end,-21.21,y,1.04,old)
  museumGate(w,f,u,b,y)
  // The old wall has a strong dark streak on the left of the entrance.
  surface(f,darkStone,3.844,-23.593,.012,7.58,3.02)
  surface(f,museum([904,395,1143,408,1144,597,906,587]),14.487,-22.525,.012,6.51,2.402)
  scars(f,f.L,wall,122,131)
  for(const [i,n,top] of [[0,17,-19.12],[1,23,-18.81],[2,14,-18.53],[4,22,-18.59]]){
    const g=front(ring[i],ring[i+1])
    const y=parapet(g,top,n,{m:i===1||i===2?stone:old,l:.23,r:.22})
    stretch(g,0,g.L,-21.29,y,.94,i===1||i===2?stone:old)
    if(i===1||i===2){
      stretch(g,.037,g.L-.037,-29.19,-21.14,.132,stone,.047)
      if(i===2)surface(g,smooth,g.L*.5,-25.28,.06,g.L-.24,4.125)
    }
  }
  // The drill hall has a shallow pitched roof, edged by a clear path
  // on three sides. At the far end the roof steps down to an open terrace.
  const tail=front(f.at(12.38,-1.56),f.at(12.38,-12.04))
  panel(tail,[[0,-21.25],[10.48,-21.25],[10.48,-19.117],[5.24,-17.95],[0,-19.117]],0,36.3,stone)
  for(const s of sides){
    f.box(30.53,-18.484,-6.8+s*2.644,36.636,.156,5.462,worn,0,s*.219)
    f.box(30.53,-19.071,-6.8+s*5.361,36.74,.174,.25,stone)
  }
  f.box(30.53,-17.874,-6.8,36.715,.156,.321,old)
  stretch(f,48.73,53.58,-21.216,-20.626,6.43,stone,-2.58)
  for(const s of sides)f.box(51.12,-20.287,-5.8+3.11*s,4.91,.77,.23,old)
  f.box(52.65,-19.92,-4.09,1.443,1.62,1.63,pale)
  // Circular cap at the acute corner of the north platform and rooftop pole.
  w.cyl(1023.8,-20.985,-99.919,2.269,2.27,.38,stone,24)
  w.cyl(1023.8,-20.754,-99.919,2.044,2.101,.156,pale,24)
  w.cyl(1021.71,-16.97,-98.285,.043,.071,8.688,0xc0b6a3,8)
  const back=front(ring[5],ring[0])
  stretch(back,0,back.L,-26.422,-20.04,.73,old)
  for(let j=0;j<8;j++){
    const x=back.L*(j+.55)/8
    back.box(x,-22.62,.051,.213,.56,.095,0x5e533f)
  }
  roadside(w,f)
}
function tunnel(w,front){
  // OSM 141054707 runs beneath this short link. The piers are built
  // into the flanking works to preserve the actual walking clearance.
  const f=front([997.42,-99.49],[1001.89,-99.94]),u=f.L*.5,base=-25.605
  const rise=.577,spring=base+2.731
  // Square hood on the street, then a lower curved intrados set back
  // from it, established by the December 2015 photograph up the lane.
  archHead(f,u,spring,-.73,f.L,rise,.493,2.922,old)
  const y=base+3.54
  stretch(f,-.13,f.L+.159,y,-21.078,3.713,stone,.036)
  stretch(f,-.21,f.L+.219,y+.376,y+.543,.504,pale,.168)
  stretch(f,-.11,f.L+.19,y+.532,y+.617,.517,stone,.197)
  const bottom=parapet(f,-19.9,5,{h:.582,lip:.291,m:stone,l:.17,r:.181})
  stretch(f,-.09,f.L+.15,-21.13,bottom+.016,.703,stone)
  coping(f,-19.89)
  f.box(u,-20.645,-3.313,f.L+.15,.977,.404,stone)
  f.box(u,-20.104,-3.313,f.L+.202,.117,.525,pale)
  for(const s of sides){
    const x=u+s*(u-.055)
    f.box(x,base+1.876,-.018,.188,3.769,.24,stone)
    f.box(x,base+3.489,.058,.23,.18,.335,pale)
    f.box(x,base+1.482,-.177,.044,2.941,.214,iron)
    w.fence(...f.at(x,-.244),...f.at(x,.093),.214)
  }
  // The tree is between the sunlit long wall and the passage entrance.
  const g=front([1001.83,-101.59],[1000.32,-78.28])
  planting(w,g,5.366,.977,4.53,1.282,3)
  g.column(5.366,-23.916,.977,.107,.163,3.718,0x534b3b)
}
function watchWindows(f){
  const y=-25.545
  for(const t of [.408,.754]){
    const x=f.L*t,b=.666
    f.box(x,y+1.328,.024,b+.076,1.513,.057,0x312e24)
    for(const s of sides)f.box(x+s*(b*.5+.034),y+1.328,.044,.078,1.587,.147,stone)
    for(let j=-3;j<=3;j++)f.box(x+j*.089,y+1.318,.092,.018,1.483,.022,0x59605a)
    for(let j=0;j<4;j++)f.box(x,y+.724+j*.403,.092,b,.021,.025,0x606359)
    f.box(x,y+2.13,.061,b+.241,.113,.217,stone)
    f.box(x,y+.546,.078,b+.196,.103,.253,pale)
  }
  for(const t of [.19,.57,.91])f.box(f.L*t,y+2.492,.008,.137,.107,.064,0x5c4835)
}
function frenchCurtain(w,front,R){
  // A small projecting musketry position is set into the older scarp.
  // The rear half is low inside its wall, as seen from Boat Street.
  mass(w,R,-43.65,-24.724,old)
  mass(w,[R[0],...R.slice(1,7),[990.65,-104.48],[991.24,-118.62],R[9]],-24.82,-21.445,stone)
  for(let i=0;i<10;i++){
    const f=front(R[i],R[(i+1)%10]),L=f.L
    if(i<5){
      const top=i===1?-20.09:i===4?-19.67:-20.077
      const y=parapet(f,top,i===1?3:i===4?5:4,{h:i===1?.264:.644,width:i===1?.273:.241,lip:.426,m:stone,l:.11,r:.11})
      stretch(f,0,L,-21.62,y,.71,stone)
      coping(f,top)
      if(i===4)watchWindows(f)
      if(i===1||i===2){
        // The two sighted faces have distinct masonry. The low recesses
        // beneath the right-hand projection are divided by squat piers.
        const bottom=-25.061
        surface(f,i===1?ashlar:smooth,L/2,bottom,.016,L-.064,y-bottom-.014)
        if(i===2)for(let j=0;j<4;j++){
          const x=(j+.5)*L/4
          f.box(x,-25.253,.02,.59,.527,.056,0x584d3a)
          for(const s of sides)f.box(x+s*.296,-25.263,.096,.083,.604,.224,stone)
          f.box(x,-25.524,.057,.675,.094,.226,pale)
          for(let k=0;k<5;k++)f.box(x+(k-2)*.079,-25.225,.049,.009,.378,.017,iron)
        }
      }
    }else if(i===5){
      stretch(f,0,L,-21.764,-20.355,.633,old)
    }else if(i===6||i===7||i===8){
      const cap=i===6?-20.95:i===7?-23.414:-22.59
      stretch(f,0,L,-24.836,cap,.621,old)
      f.box(L/2,cap+.047,-.19,L+.064,.113,.722,stone)
    }else{
      stretch(f,0,L,-25.164,-20.831,1.384,old)
      f.box(L/2,-20.771,-.25,L+.13,.128,.63,stone)
      for(let j=0;j<4;j++){
        const x=3.084+j*4.195,h=-25.08
        f.box(x,h-.606,.018,1.91,1.47,.061,0x65553d)
        arc(f,x,h+.128,.111,1.945,.362,.24,.293,pale)
        for(const s of sides)f.box(x+s*1.091,h-.614,.09,.251,1.517,.29,stone)
        for(let k=0;k<4;k++)f.box(x,h-1.13+k*.342,.067,1.855,.326,.081,old)
        f.box(x,h-1.461,.065,2.51,.171,.387,stone)
      }
      f.box(L*.5,-26.864,.106,L,.272,.353,old)
    }
  }
  tunnel(w,front)
}
function lowerWorks(w,front,R){
  // Two different levels are contained in the large OSM outline. The
  // east court sits well below both pitched roofs. Keep a void between
  // the projecting service wings and the semicircular fountain screen.
  mass(w,R,-49.7,-42.769,old)
  const long=front(R[10],R[11])
  const yard=[R[10],R[9],R[8],[1068.93,-55.04],R[12],R[11]]
  mass(w,yard,-42.814,-31.263,worn)
  // The actual magazine range is a few metres shorter than its platform.
  const end=front(long.at(2.91,-.528),long.at(2.91,-18.428))
  panel(end,[[0,-31.62],[17.9,-31.62],[17.9,-29.861],[8.95,-28.22],[0,-29.861]],0,60.552,old)
  for(const s of sides){
    long.box(33.166,-29.017,-9.48+s*4.493,60.66,.144,9.164,worn,0,s*.181)
    long.box(33.166,-29.826,-9.48+s*9.044,60.747,.19,.266,old)
  }
  long.box(33.166,-28.15,-9.48,60.787,.17,.636,old)
  // Retaining returns on the service road and lower, fragmented ranges.
  for(const [a,b,t] of [[R[9],R[10],-29.421],[R[8],R[9],-29.476],[R[7],R[8],-31.63],
    [R[6],R[7],-36.714],[R[5],R[6],-36.24],[R[4],R[5],-36.68],[R[3],R[4],-36.66],
    [R[2],R[3],-36.975],[R[1],R[2],-36.67],[R[0],R[1],-37.37],[R[24],R[0],-36.646],
    [R[23],R[24],-36.709],[R[22],R[23],-36.51],[R[21],R[22],-36.65]]){
    const f=front(a,b)
    stretch(f,0,f.L,-43.016,t,.83,old)
    f.box(f.L/2,t+.056,-.35,f.L+.095,.164,1.035,stone)
  }
  mass(w,[R[3],R[4],R[5],[1057.69,-90.8],[1061.24,-85.74],R[1],R[2]],-43.04,-37.532,old)
  mass(w,[R[15],R[16],R[17],R[18],R[19],[1070.99,-54.93],R[12],R[13],R[14]],-43.04,-32.561,old)
  for(let i=15;i<=18;i++){
    const f=front(R[i],R[i+1])
    stretch(f,0,f.L,-32.76,-31.78,.61,stone)
    f.box(f.L*.5,-31.72,-.221,f.L+.095,.133,.788,pale)
    if(i!==17)continue
    for(let j=0;j<4;j++){
      const u=(j+.5)*f.L/4
      f.box(u,-38.022,.01,1.501,3.82,.055,0x584c3a)
      for(const s of sides)f.box(u+s*.876,-38.025,.028,.224,3.82,.184,stone)
      arc(f,u,-36.169,.127,1.524,.414,.194,.214,pale)
    }
  }
  // Only the upper rim of the short curving back wall survives in the
  // overhead survey. A stepped plinth and basin indicate its centre.
  const axis=front(R[19],R[24]),start=axis.at(axis.L/2,-1.53)
  for(let j=0;j<14;j++){
    const point=k=>axis.at(axis.L/2+6.55*Math.cos(k*pi/14),-1.53-5.164*Math.sin(k*pi/14))
    const f=front(point(j),point(j+1))
    stretch(f,-.04,f.L+.04,-43.243,-37.081,1.344,worn)
    f.box(f.L*.5,-36.961,-.6,f.L+.173,.258,1.62,stone)
  }
  w.cyl(start[0],-42.287,start[1],2.18,2.314,1.03,stone,16)
  w.cyl(start[0],-41.31,start[1],.487,.86,1.3,old,12)
  w.cyl(start[0],-40.64,start[1],1.242,.878,.283,stone,16)
}

export function sebastianBlock(w,front,id,ring){
  switch(id){
    case 261426802:vendome(w,front,ring);break
    case 261426844:frenchCurtain(w,front,ring);break
    case 261426846:lowerWorks(w,front,ring);break
    default:return false
  }
  return true
}
