import * as T from 'three'
import {buildStElmoSquare} from './stElmoSquare.js'
import {surface} from './storefront.js'
import {northRim,southRim,escarp,bridgeStart,bridgeEnd,ditchCuts} from './fortPlan.js'

// The upper fort is an exterior model. The visitor crosses the real void
// of the land-front ditch, ending at the closed Victorian timber doors.
const deck=-18.6,bed=deck-11.79,stone='stone',pale='light',old='dark',rock='rough'
const pi=Math.PI,sides=[-1,1],iron=0x313331,oak=0x322526,shade=0x403a30
const seal=0x25221f,lead=0x696961,cream=0xe3ceaa,green=0x375852
const square=q=>['se-square',960,720,q],gate=q=>['se-gate',960,1280,q]
const watch=q=>['se-watch',960,720,q],bastion=q=>['se-bastion',960,549,q]
const v=(x,y)=>new T.Vector2(x,y)
const extrude=(shape,depth,n=6)=>new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:n})
const darkWall=bastion([237,305,590,257,605,409,238,413])
const cutStone=watch([234,189,660,161,660,312,234,323])
const railCap=gate([228,530,749,568,746,610,228,571])

function strip(f,m,rows){
  const g=new T.BufferGeometry(),indices=[],k=rows[0].length
  for(let j=1;j<rows.length;j++)for(let i=1;i<k;i++){
    const a=j*k+i
    indices.push(a-k-1,a-k,a,a-k-1,a,a-1)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(rows.flat(2),3))
  g.setIndex(indices);g.computeVertexNormals();f.solid(0,0,0,g,m)
}
function mass(w,ring,base,h,m){
  const [x,z]=ring[0]
  const shape=new T.Shape(ring.map(([a,b])=>v(a-x,z-b)))
  w.mesh(extrude(shape,h).rotateX(-pi/2),m,x,base,z)
}
function rod(f,m,a,b,r,n=7){
  const p=new T.Vector3(...a),q=new T.Vector3(...b),d=q.clone().sub(p)
  const g=new T.CylinderGeometry(r,r,d.length(),n)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()))
  const c=p.lerp(q,.5)
  f.solid(c.x,c.y,c.z,g,m)
}
function arch(f,x,b,d,rx,ry,t,z,m,n=12){
  const p=new T.Shape()
  p.absellipse(0,0,rx+t,ry+t,0,pi,false,0)
  p.lineTo(-rx,0);p.absellipse(0,0,rx,ry,pi,0,true,0);p.closePath()
  f.solid(x,b,d,extrude(p,z,n),m)
}
// Individually jointed voussoirs, including the stepped central wedge.
function archBlocks(f,x,b,d,rx,ry,t,qty,deep=false){
  for(let j=0;j<qty;j++){
    const a=(j+.008)*pi/qty,c=(j+.992)*pi/qty,k=j===Math.floor(qty/2)
    const more=k&&deep?.161:0,h=t+more
    const p=new T.Shape([v(rx*Math.cos(a),ry*Math.sin(a)),v((rx+h)*Math.cos(a),(ry+h)*Math.sin(a)),
      v((rx+h)*Math.cos(c),(ry+h)*Math.sin(c)),v(rx*Math.cos(c),ry*Math.sin(c))])
    f.solid(x,b,d,extrude(p,.102+more*.426+(j%3)*.009),k||j%3?pale:stone)
  }
}
function pier(f,x,y,d,width,h,depth,m=stone){
  f.box(x,y+h*.5,d,width,h,depth,m)
}
function course(f,x,y,d,width,z){
  f.box(x,y-.07,d,width-.088,.106,z-.045,stone)
  f.box(x,y+.043,d,width,.127,z,pale)
}
function protect(w,f,a,b,d,t=.285){
  w.fence(...f.at(a,d),...f.at(b,d),t)
}
function shell(w,front){
  const ring=[...escarp.slice(2),[1119.5,-64.99],[1121.5,-63.88],
    [1120.51,-49.5],[1156.89,-52.07],[1199.58,-57.49],[1207.47,-45.91],
    [1212.66,-30.59],[1200.63,-8.57],[1174.84,30.19],[1147.59,44.77],
    [1106.26,60.66],[1083.12,84.03],[1070.18,93.92]]
  mass(w,ring,bed-.32,deck-bed+4.556,old)
  // Simple forms in the second rank preserve the stepped skyline behind
  // the cavalier. Only the uppermost openings can be seen from the bridge.
  const volumes=[
    [[[1077.33,2.95],[1101.1,40.06],[1095.67,43.68],[1071.54,7.05]],9.08],
    [[[1109.4,-27.31],[1088.25,-5.03],[1107.33,27.79],[1114.15,22.47],
      [1100.32,-3.28],[1115.93,-20.6]],10.12],
    [[[1091.79,44.83],[1097.69,48.66],[1095.78,54.97],[1097.82,57.6],
      [1080.08,76.21],[1076.18,72.3],[1074,63.89]],8.72],
    [[[1107,-42],[1122,-43.4],[1121,-29],[1108,-32]],9.385],
    [[[1082,-13],[1097,-27],[1102,-21],[1088,-8]],8.281],
    [[[1118,-34],[1158,-31],[1157,15],[1133,22]],9.251],
    [[[1114,28],[1132,31],[1134,44],[1116,40]],8.175],
    [[[1128,25],[1146,27],[1148,42],[1130,39]],10.665],
    [[[1144,23],[1166,24],[1164,38],[1149,37]],8.33],
    [[[1156,-53],[1197,-56],[1207,-28],[1182,0],[1167,-7]],8.43],
    [[[1172,-8],[1193,-13],[1198,4],[1179,22]],7.91],
    [[[1072.1,81],[1097.3,59],[1114,72],[1087,94],[1072,98]],6.937]
  ]
  for(const [j,[p,h]] of volumes.entries()){
    mass(w,p,deck+3.9,h-3.9,stone)
    if(j>=5)continue
    // Select the west-facing long edge of each row.
    for(let i=0;i<p.length;i++){
      const a=p[i],b=p[(i+1)%p.length]
      if(Math.abs(a[1]-b[1])<8)continue
      const f=a[1]<b[1]?front(a,b):front(b,a)
      const y=deck+h,n=Math.floor(f.L/4.023)
      f.box(f.L*.5,y-.219,.025,f.L+.193,.217,.287,pale)
      for(let k=0;k<n;k++){
        const u=f.L*(k+.5)/n
        f.box(u,y-1.558,.054,1.012,1.711,.104,green)
        f.box(u,y-1.313,.118,.895,.915,.045,shade)
        f.box(u,y-1.293,.153,.932,.066,.052,green)
        f.box(u,y-2.421,.08,1.386,.123,.314,pale)
      }
    }
  }
  for(const [x,z,h] of [[1079,67,10.065],[1080.56,66.22,9.923],[1098,25,10.35]]){
    w.box(x,deck+h-1.062,z,.56,2.125,.526,pale)
    w.box(x,deck+h,z,.723,.114,.69,stone)
    w.cyl(x,deck+h+.248,z,.108,.127,.45,old,7)
  }
}

// Deeply splayed firing slits. The opening is cut out of the parapet,
// leaving visible soffits and jambs viewed obliquely along the ditch.
function parapet(f,b,h,guns,plain=false){
  const {L,box}=f
  const openings=[],width=L-.04,depth=.758
  if(!plain&&L>3){
    const n=Math.max(1,Math.floor((L-1.107)/1.066))
    for(let i=0;i<n;i++){
      const a=.553+(i+.5)*(L-1.106)/n
      if(guns.some(x=>Math.abs(a-x)<1.632))continue
      openings.push([a,b+h-1.357,.401,.705,false])
    }
  }
  for(const x of guns)openings.push([x,b+.425,1.972,1.024,true])
  const shape=new T.Shape([v(-.028,b),v(L+.028,b),v(L+.028,b+h),v(-.028,b+h)])
  for(const [x,y,w,t,round] of openings){
    const r=w*.5,pts=[v(x-r,y),v(x-r,y+t)]
    if(round)for(let k=1;k<8;k++)pts.push(v(x-r*Math.cos(k*pi/8),y+t+.352*Math.sin(k*pi/8)))
    pts.push(v(x+r,y+t),v(x+r,y))
    const path=new T.Path(pts);path.closePath();shape.holes.push(path)
    const rim=pts.concat(pts[0])
    strip(f,round?old:stone,rim.map(p=>[
      [p.x,p.y,.138],[x+(p.x-x)*.587,y+.119+(p.y-y)*.679,-depth+.062]]))
    box(x,y+t*.5,-depth+.047,w*.742,t+.322,.065,round?shade:0x403327)
    if(round){
      arch(f,x,y+t,.106,r,.353,.154,.114,stone,7)
      box(x,y-.056,.131,w+.143,.143,.369,pale)
      box(x,y+.423,-.619,.674,.629,.011,0x241f1b)
    }
  }
  f.solid(0,0,.137,new T.ShapeGeometry(shape,4),stone)
  box(L/2,b+h-.062,-depth*.379,width+.094,.143,depth+.386,pale)
  box(L/2,b+h*.5,-depth-.013,width+.118,h-.067,.049,old)
  for(const x of [0,L])box(x,b+h*.5,-.319,.059,h,.915,stone)
}

function rampart(f,b,h,guns=[],photo=false,plain=false){
  const {L,box}=f,x=L/2
  // Retain the talus in the silhouette, with projecting bedrock beneath.
  const foot=bed+2.35,heel=Math.min(1.288,L*.212),toe=.124
  const cross=new T.Shape([v(-.57,bed-.117),v(heel+.236,bed-.117),
    v(heel+.105,foot),v(heel,foot+.226),v(toe,b),v(-.57,b)])
  f.solid(L+.024,0,0,extrude(cross,L+.048).rotateY(-pi/2),old)
  const faces=Math.max(1,Math.ceil(L/13.3))
  for(let i=0;i<faces;i++){
    const u=(i+.5)*L/faces,y=foot+.228,rise=b-y
    // A weathered stretch of the photographed scarp repeats across the
    // battered plane. Texture coordinates are measured on a 960px proof.
    if(photo){
      const flat={solid:(a,c,d,g,m)=>{
        const p=g.attributes.position
        for(let j=0;j<p.count;j++)p.setZ(j,.032+toe+(b-c-p.getY(j))*(heel-toe)/rise)
        g.computeVertexNormals();f.solid(a,c,d,g,m)
      }}
      const patch=i%2?bastion([88,326,473,277,484,389,89,411]):darkWall
      surface(flat,patch,u,y,0,L/faces+.008,rise)
    }
  }
  box(x,foot-.268,heel*.492,L+.077,.365,heel+1.025,rock)
  box(x,b-.208,-.13,L+.157,.238,.729,stone)
  box(x,b+.077,-.188,L+.167,.327,.768,pale)
  f.solid(x,b+.016,.228,new T.CylinderGeometry(.206,.206,L+.146,12).rotateZ(pi/2),pale)
  parapet(f,b+.143,h,guns,plain)
}

function lookout(w,front,c,y,dir){
  const [x,z]=c
  for(const [h,top,bot,t,m] of [[-.334,.68,.432,.51,stone],[-.072,.875,.693,.177,pale],
    [.061,.906,.848,.152,pale],[.264,.743,.817,.284,stone],
    [2.699,.818,.762,.151,pale],[2.85,.928,.836,.145,stone],
    [2.981,.944,.935,.097,pale],[3.119,.753,.801,.181,pale],
    [3.234,.544,.741,.142,stone],[3.336,.381,.566,.111,pale]]){
    w.cyl(x,y+h,z,top,bot,t,m,8)
  }
  const point=j=>[x+.751*Math.cos(j*pi/4),z+.751*Math.sin(j*pi/4)]
  for(let i=0;i<8;i++){
    const f=front(point(i+1),point(i)),u=f.L/2
    const slit=Math.cos((i+.5)*pi/4-dir)>.447
    if(!slit)f.box(u,y+1.486,-.095,f.L+.051,2.374,.214,pale)
    else{
      f.box(u,y+.791,-.075,f.L+.044,.916,.195,pale)
      f.box(u,y+2.328,-.071,f.L+.045,.689,.201,pale)
      for(const s of sides)f.box(u+s*.228,y+1.601,-.072,.148,.838,.212,pale)
      f.box(u,y+1.615,-.251,.412,.856,.02,shade)
      f.box(u,y+2.418,.026,.212,.24,.041,shade)
      f.box(u,y+1.219,.024,.374,.08,.121,stone)
      for(const s of sides)f.box(u+s*.256,y+1.45,.061,.139,2.176,.112,stone)
    }
  }
  const f=front([x+.58*Math.sin(dir),z-.58*Math.cos(dir)],[x-.58*Math.sin(dir),z+.58*Math.cos(dir)])
  for(let j=-1;j<=1;j++){
    const u=.58+j*.197
    f.box(u,y-.421,.529,.153,.52,.334,pale)
    f.solid(u,y-.26,.674,new T.TorusGeometry(.118,.044,4,11).rotateY(pi/2),pale)
    f.box(u,y-.742,.521,.206,.086,.296,stone)
  }
}

function viaduct(w,f){
  const {box,L}=f,D=1.838,spring=deck-5.804,r=4.168
  const spans=[5.814,15.68]
  // The two cut-through vaults continue right across the bridge thickness.
  // The masonry at the far end is buried in the gatehouse foundation.
  const shape=new T.Shape()
  shape.moveTo(-.649,bed-.265)
  for(const x of spans){
    shape.lineTo(x-r,bed-.265);shape.lineTo(x-r,spring)
    shape.absellipse(x,spring,r,4.143,pi,0,true,0)
    shape.lineTo(x+r,bed-.265)
  }
  shape.lineTo(L+.573,bed-.265);shape.lineTo(L+.573,deck-.126)
  shape.lineTo(-.649,deck-.126);shape.closePath()
  f.solid(0,0,-D,extrude(shape,D*2,14),stone)
  const walkingSurface=deck+.018
  box(L/2,walkingSurface-.098,0,L+.74,.196,2*D+.042,'paving')
  for(const s of sides){
    const side=s===1?f:f.slice(f.L,0)
    for(const x of spans){
      const u=s===1?x:L-x
      archBlocks(side,u,spring,D-.019,r,4.143,.393,23)
      for(const k of sides)side.box(u+k*(r+.168),spring-.132,D-.058,.465,.238,.377,pale)
    }
    box(L/2,deck+.335,s*(D-.189),L+.074,.69,.411,stone)
    box(L/2,deck+.754,s*(D-.184),L+.081,.175,.484,pale)
    for(let i=0;i<5;i++){
      // Both faces of each parapet show the dark stains on its cap.
      const a=(i+.5)*L/5
      surface(side,railCap,a,deck+.67,D+.065,L/5,.172)
      surface(side,railCap,a,deck+.67,-D+.434,L/5,.172)
    }
    for(let j=1;j<=23;j++){
      const u=j*L/24
      box(u,deck+.843,s*(D-.184),.013,.008,.465,0x766e5e)
    }
    protect(w,f,.005,L+.081,s*(D-.192),.427)
  }
  // Two flush iron covers in the stone flags.
  for(const [x,t] of [[7.477,-.416],[15.861,.61]]){
    box(x,walkingSurface+.005,t,.436,.016,.37,lead)
    box(x,walkingSurface+.016,t,.39,.009,.315,0x817966)
    for(const a of sides)box(x+.14*a,walkingSurface+.023,t,.018,.006,.118,iron)
  }
}

function victorian(w,front,axis){
  const t=axis.L+.145,face=front(axis.at(t,-5),axis.at(t,5))
  const {box}=face,c=5,b=deck+.027,r=1.255,spring=b+2.939
  // The faceted door leaf sits behind a segmental arch and a heavy lintel.
  // The original ironwork is also picked out in relief over the timber.
  box(c,b+3.058,-.657,6.313,6.247,1.244,stone)
  box(c,b+2.266,.062,4.593,4.587,.214,old)
  box(c,b+1.482,.188,2*r,2.955,.107,oak)
  surface(face,gate([286,361,446,362,445,535,281,522]),c,b,.248,2*r,2.963)
  face.solid(c,spring,.247,new T.CircleGeometry(1,28,0,pi).scale(r,.849,1),oak)
  const voussoir=.357
  arch(face,c,spring,.119,r,.849,voussoir,.131,stone)
  archBlocks(face,c,spring,.245,r,.849,voussoir,11,true)
  box(c,b+1.884,.255,.021,3.792,.022,seal)
  for(const s of sides){
    for(let j=0;j<6;j++){
      const y=b+.287+j*.522
      for(let i=0;i<5;i++)face.ball(c+s*(.119+i*.245),y,.276,.024,.024,.021,seal,5)
      if(j===1||j===4)box(c+s*.894,y,.263,.699,.041,.012,seal)
    }
    box(c+s*.144,b+1.411,.284,.041,.186,.037,seal)
    face.solid(c+s*.144,b+1.427,.307,new T.TorusGeometry(.052,.012,5,12).scale(.74,1.244,1),iron)
    for(let j=0;j<7;j++)box(c+s*1.439,b+(j+.5)*2.942/7,.237,.366,.409,.245,j%3?stone:pale)
    box(c+s*1.911,b+2.172,.194,.577,4.361,.283,stone)
    box(c+s*1.937,b+.195,.225,.637,.398,.362,pale)
  }
  box(c,b+4.324,.18,4.605,.302,.369,stone)
  course(face,c,b+4.526,.211,4.964,.574)
  const top=b+4.675
  box(c,top+1.06,-.063,2.048,2.433,.277,pale)
  box(c,top+.987,.111,1.52,2.103,.122,seal)
  surface(face,gate([316,8,421,8,420,163,317,163]),c,top,.183,1.483,2.002)
  for(let j=-3;j<=3;j++)box(c+.215*j,top+1.019,.213,.031,2.012,.039,iron)
  for(let j=0;j<8;j++)box(c,top+.124+j*.255,.213,1.513,.036,.041,iron)
  for(const s of sides)for(let i=0;i<6;i++)box(c+s*.913,top+(i+.5)*.348,.116,.326,.337,.241,stone)
  archBlocks(face,c,top+2.078,.079,.765,.259,.229,7)
  face.solid(c,top+2.076,.118,new T.CircleGeometry(.764,12,0,pi).scale(1,.356,1),shade)
  course(face,c,top+2.673,.061,2.424,.563)
  protect(w,face,c-2.661,c+2.733,.269,.338)
}

function gatehouse(w,front,axis){
  // This small square gate lodge projects out from the north abutment.
  // The narrow side doorway precedes two taller arches on the return.
  const a=axis.L-6.578,t=axis.L-.035,z=-1.548,back=-6.847,b=deck+.043,h=4.869
  const f=front(axis.at(a,back),axis.at(a,z)),g=front(axis.at(a,z),axis.at(t,z))
  const {L,box}=f
  axis.box((a+t)/2,(bed+b-.02)*.5,(z+back)/2,t-a+.075,b-bed+.323,z-back+.13,stone)
  axis.box((a+t)/2,b+h/2,(z+back-1.365)/2,t-a,h,z-back-1.396,stone)
  box(L/2,b+h/2,-.152,L,h,.341,stone)
  surface(f,watch([227,187,671,159,685,583,232,597]),L/2,b+.024,.039,L-.032,h-.391)
  const win=L*.429
  box(win,b+2.105,.049,1.064,1.354,.065,shade)
  surface(f,watch([389,353,458,352,458,456,389,458]),win,b+1.491,.09,.841,1.142)
  box(win,b+2.102,.097,.043,1.152,.031,green)
  box(win,b+2.095,.097,.841,.039,.032,green)
  box(win,b+1.426,.079,1.118,.091,.218,pale)
  for(const s of sides)box(win+s*.479,b+2.078,.092,.117,1.24,.112,stone)
  for(const [p,depth] of [[f,.212],[g,.257]]){
    p.box(p.L/2,b+h-.275,.017,p.L+.257,.412,depth,old)
    p.box(p.L/2,b+h-.026,.046,p.L+.278,.125,depth+.075,pale)
    surface(p,watch([242,144,669,105,668,160,239,188]),p.L/2,b+h-.474,depth/2+.055,p.L+.135,.442)
  }
  axis.box((a+t)/2,b+h-.138,(z+back)/2,t-a+.164,.245,z-back+.218,stone)
  axis.box((a+t)/2,b+.1,z-.569,t-a+.06,.2,1.57,pale)
  const bays=[[.841,.491,.385],[2.772,.969,1.136],[5.111,.914,1.089]]
  const spring=b+2.794
  let edge=0
  for(const [j,[x,r,rise]] of bays.entries()){
    const l=x-r,width=l-edge,u=(l+edge)/2
    g.box(u,b+1.392,-.227,width,2.806,.527,pale)
    g.box(u,b+.247,-.228,width+.094,.359,.642,stone)
    g.box(u,spring-.012,-.228,width+.125,.153,.671,pale)
    const p=new T.Shape()
    p.moveTo(-r-.26,0);p.lineTo(-r,0);p.absellipse(0,0,r,rise,pi,0,true,0)
    p.lineTo(r+.259,0);p.lineTo(r+.259,1.628);p.lineTo(-r-.26,1.628);p.closePath()
    g.solid(x,spring,-.476,extrude(p,.506,9),stone)
    arch(g,x,spring,.038,r,rise,.124,.048,pale)
    const wedge=new T.Shape([v(-.075,0),v(.075,0),v(.139,.328),v(-.139,.328)])
    g.solid(x,spring+rise-.032,.053,extrude(wedge,.084),pale)
    if(j===0){
      g.box(x,b+1.424,-1.346,r*2,2.611,.078,shade)
    }else{
      g.box(x,b+1.723,-1.343,1.126,1.451,.128,green)
      g.box(x,b+1.69,-1.264,.046,1.418,.042,iron)
      g.box(x,b+1.754,-1.264,1.064,.048,.042,iron)
      g.box(x,b+.986,-1.231,1.326,.141,.388,pale)
    }
    edge=x+r
  }
  g.box((g.L+edge)/2,b+1.402,-.228,g.L-edge,2.813,.514,pale)
  g.box(g.L/2,b+4.383,-.226,g.L,.355,.51,stone)
  protect(w,g,0,g.L,.064,.327)
  // A small direction lectern and the discreet lamps visible in the
  // photographic survey lend scale without obstructing the crossing.
  g.box(g.L-.646,b+.621,.162,.433,1.04,.122,0x374049)
  g.box(g.L-.646,b+1.228,.193,.461,.087,.377,0x344354,0,.709)
  for(const [p,u] of [[f,1.042],[f,4.921],[g,2.079],[g,4.819]]){
    p.box(u,b+h+.102,-.033,.117,.247,.106,lead)
    p.box(u,b+h+.217,.021,.287,.179,.172,lead,0,.217)
    p.box(u,b+h+.218,.119,.242,.12,.015,0xd3d6c9,0,.217)
  }
  g.box(.883,b+3.942,.16,.109,.133,.311,pale)
  g.ball(.883,b+3.929,.321,.052,.061,.041,iron)
}

function foregate(w,front,axis){
  const u=.433,b=deck+.012,f=front(axis.at(u,-4.5),axis.at(u,4.5))
  const {box}=f,c=4.5
  for(const s of sides){
    const x=c+s*1.693
    // Dressed stone gateposts with recessed heraldic plaques, a
    // four-sided stepped pediment and a limestone globe.
    pier(f,x,b,0,1.043,2.692,1.095,pale)
    pier(f,x,bed-.214,0,1.259,b-bed+.214,1.343,old)
    for(const [h,width,t,m] of [[.101,1.235,.222,stone],[.277,1.131,.136,pale],
      [2.396,1.151,.107,stone],[2.615,1.246,.139,pale],[2.759,1.355,.157,stone],
      [2.917,.984,.169,pale],[3.177,.742,.353,stone],[3.394,.804,.102,pale]]){
      box(x,b+h,0,width,t,width,m)
    }
    for(const k of sides){
      box(x+k*.355,b+3.045,0,.154,.44,.716,pale,-k*.569)
      box(x,b+3.045,k*.355,.716,.44,.154,pale,0,k*.569)
      box(x,b+1.594,k*.564,.551,.575,.132,stone)
      box(x,b+1.594,k*.641,.512,.538,.059,pale)
    }
    const crest=s===1?square([445,326,457,326,457,339,445,339]):square([357,324,371,324,371,338,357,338])
    surface(f,crest,x,b+1.339,.673,.492,.502)
    f.column(x,b+3.488,0,.234,.311,.158,stone,12)
    f.ball(x,b+3.803,0,.353,.348,.354,pale,12)
    w.block(...f.at(x,0),1.206,1.206,f.yaw)
    // Fold the photographed two leaves back against the parapets to
    // leave the approach open. Riveted banding follows the arched heads.
    const gateFace=front(axis.at(u+.239,s*1.239),axis.at(u+1.488,s*1.367))
    const width=gateFace.L
    for(const h of [.13,1.64,1.812])gateFace.box(width/2,b+h,0,width,.044,.041,iron)
    for(let j=0;j<=10;j++){
      const a=width*j/10,h=1.786+.318*(1-j/10)**2
      pier(gateFace,a,b+.086,0,j===0||j===10?.041:.018,h,.03,iron)
      if(j===10)continue
      const end=width*(j+1)/10,y=1.786+.318*(1-(j+1)/10)**2
      rod(gateFace,iron,[a,b+h+.094,0],[end,b+y+.094,0],.022,5)
    }
    rod(gateFace,iron,[.025,b+.153,0],[width-.021,b+1.617,0],.021,5)
    for(let j=0;j<4;j++)gateFace.solid(.134+j*.227,b+1.889,0,new T.TorusGeometry(.082,.012,4,9),iron)
    protect(w,gateFace,0,width,0,.082)
  }
  // Retaining walls flanking the iron grille. Their western portions
  // retain the tiny repeated Maltese crosses and dark dentil course.
  const left=front(northRim.at(-1),axis.at(u,-2.082))
  const right=front(axis.at(u,2.083),[1047.16,57.32])
  for(const [i,p] of [left,right].entries()){
    const L=p.L,len=i?L:21.881,a=L-len,y=b+2.175
    const base=Math.min(b,p.grade(a))-.328
    pier(p,a+len/2,base,0,len+.074,y-base,.587,stone)
    // Keep the full-resolution limestone on this long wall. The few
    // pixels below the crests in the wide shot cannot resolve the courses.
    for(let row=0;row<5;row++){
      const step=len/Math.ceil(len/1.3)
      for(let col=0;col*step<len-.01;col++){
        const x0=col===0?0:(col-(row%2)*.5)*step
        const x1=col+1>=len/step-.001?len:(col+1-(row%2)*.5)*step
        p.box(a+(x0+x1)/2,b+.294+row*.382,.298,x1-x0-.009,.376,.046+((col+row)%3)*.007,stone)
      }
    }
    p.box(a+len*.5,y,.014,len+.109,.141,.703,old)
    p.box(a+len*.5,y+.118,.014,len+.152,.129,.771,pale)
    const n=Math.floor(len/2.026)
    for(let j=0;j<n;j++){
      const x=a+(j+.5)*len/n
      p.box(x,y-.375,.313,.106,.341,.095,pale)
      p.box(x,y-.375,.312,.34,.104,.092,pale)
      p.box(x,y-.383,.371,.128,.12,.034,stone)
      for(let k=-3;k<=3;k++)p.box(x+k*len/n/7,y-.108,.316,.152,.156,.103,old)
    }
    protect(w,p,a,L,0,.667)
  }
}

function retaining(w,f,rail,block=true){
  // Each end is pinned to the adjacent ground sample. This also keeps
  // an unbroken wall at the two closures of the cut in the terrain.
  const {L}=f,n=Math.max(1,Math.ceil(L/3.757))
  const points=Array.from({length:n+1},(_,j)=>[L*j/n,f.grade(L*j/n)])
  strip(f,old,points.map(([u,h])=>[[u,bed-.265,0],[u,h+.023,0]]))
  strip(f,rock,points.map(([u,h])=>[[u,bed-.265,-.758],[u,(h+bed)*.5-.511,-.535],
    [u,(h+bed)*.5+.431,-.128],[u,(h+bed)*.5+.635,0]]))
  for(let j=0;j<n;j++){
    const [a,y]=points[j],[b,t]=points[j+1],span=Math.hypot(b-a,t-y),ang=Math.atan2(t-y,b-a)
    const x=(a+b)/2,h=(y+t)/2
    f.box(x,h-(block?.224:.363),0,span+.066,.657,.562,stone,ang)
    if(!rail)continue
    f.box(x,h+.206,0,span+.027,.337,.428,stone,ang)
    f.box(x,h+.409,0,span+.053,.122,.489,pale,ang)
    if(rail===2){
      f.box(x,h+.717,.015,span+.063,.544,.376,stone,ang)
      f.box(x,h+1.002,.015,span+.076,.097,.441,pale,ang)
      continue
    }
    for(const top of [.493,1.251])f.box(x,h+top,0,span+.071,.044,.048,lead,ang)
    const count=Math.max(2,Math.round(span/.158))
    // A welded railing is four faces per slender picket, with square
    // posts between panels. Keep long sightlines over the ditch.
    for(let k=0;k<count;k++){
      const u=a+(b-a)*k/count,base=y+(t-y)*k/count
      if(k===0||k===Math.round(count/2))pier(f,u,base+.412,0,.038,.902,.046,lead)
      else strip(f,lead,[[[u-.008,base+.498,0],[u+.008,base+.498,0]],
        [[u-.008,base+1.24,0],[u+.008,base+1.24,0]]])
    }
  }
  if(block)protect(w,f,0,L,0,.449)
}

function granaries(w,front){
  // Earlier circular stone caps are still visible among the worn flags
  // in the fan-shaped forecourt. Leave the diagonal approach unobstructed.
  const p=front([1014.71,74.73],bridgeStart)
  for(const [a,d,r] of [[8.3,-8.7,1.05],[10.7,6.62,.876],[16.2,-11.48,.923],
    [16.94,-4.77,.939],[17.55,5.57,1.063],[22.19,-10.91,.917],[24.71,-4.76,.882],
    [25.55,4.81,.977],[32.53,-4.42,.925],[32.27,4.473,1.021],[34.83,-8.571,.896]]){
    const [x,z]=p.at(a,d),b=w.ground(x,z)
    p.column(a,b-.026,d,r*.901,r,.25,stone,10)
    p.column(a,b+.128,d,r*.724,r*.833,.118,pale,12)
    p.column(a,b+.241,d,r*.687,r*.718,.109,old,16)
    p.column(a,b+.305,d,r*.673,r*.694,.057,stone,16)
    w.block(x,z,1.46*r,1.46*r,p.yaw,.337)
  }
}

// Use a ground-following paved apron and retain the open fan of stone
// between the street and the bridge. Only this patch lies above the
// ordinary street mesh. It stops at the actual counterscarp.
function forecourt(w){
  const ring=[[1000.94,22.519],[1045.664,42.047],[1047.77,43.215],
    [1045.32,84.439],[1043.34,106.06],[1026.96,116.68],
    [1026.87,103.82],[1017.782,80.991],[1007.647,62.7],[999.669,36.801]]
  const geom=new T.ShapeGeometry(new T.Shape(ring.map(([x,z])=>v(x,-z))))
  const points=geom.attributes.position,indices=geom.index.array,verts=[],ids=[],seen=new Map()
  function index(x,z){
    const k=x.toFixed(4)+' '+z.toFixed(4)
    if(!seen.has(k)){
      seen.set(k,verts.length/3);verts.push(x-1022,w.ground(x,z)-deck+.014,z-57)
    }
    return seen.get(k)
  }
  const a=i=>[points.getX(i),-points.getY(i)]
  const midpoint=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2]
  function triangle(u,v,t,level){
    if(!level){ids.push(index(...u),index(...v),index(...t));return}
    const l=midpoint(u,v),m=midpoint(v,t),n=midpoint(t,u)
    triangle(u,l,n,level-1);triangle(l,v,m,level-1)
    triangle(m,t,n,level-1);triangle(l,m,n,level-1)
  }
  for(let i=0;i<indices.length;i+=3)triangle(a(indices[i]),a(indices[i+1]),a(indices[i+2]),4)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(ids);g.computeVertexNormals()
  w.mesh(g,'paving',1022,deck,57)
}

function ditchLife(w,front){
  // The dry moat is vegetated below the rock cutting. Make low, irregular
  // clusters with a shared indexed crown, keeping the vaults unobstructed.
  let seed=5791
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const index=[],points=[0,1,0,0,-.871,0],n=7
  for(let j=0;j<n;j++){
    const theta=2*pi*j/n,i=2+j,k=2+(j+1)%n
    points.push(Math.sin(theta)*(.844+rand()*.267),rand()*.427-.22,Math.cos(theta))
    index.push(0,i,k,1,k,i)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setIndex(index);g.computeVertexNormals()
  const palette=[0x49522a,0x344829,0x667136,0x7d7c45,0x364c32,0x575e36]
  const shrub=(x,y,z,a,b,d,m)=>w.add(g,m,x,y,z,rand()*3.142,.17*rand(),.06,a,b,d)
  for(const [i,pad] of [[2,5.57],[10,4.5],[12,4.05],[14,3.375]]){
    const f=front(escarp[i+1],escarp[i])
    for(let j=0;j<35;j++){
      const u=f.L*(.061+.88*rand()),radius=.65+rand()*1.31
      const [x,z]=f.at(u,pad*(.573+rand()))
      if(i===2&&u<6)continue
      shrub(x,bed+.114,z,radius,.24+rand()*.47,radius*.811,palette[j%6])
      if(j%3)continue
      for(let k=0;k<5;k++)shrub(x+rand()*1.8-.938,bed+.557+rand()*.63,z+rand()*2-1,
        .463+rand(),.64+rand()*.763,.413+rand(),palette[k])
    }
    for(let j=0;j<37;j++){
      const u=f.L*(.063+.874*rand()),height=.226+rand()*.88
      const [x,z]=f.at(u,1.456+rand()*.378)
      shrub(x,bed+.341+rand()*2.51,z,.468+rand()*1.46,height,.671+rand()*.752,j%3?0x967c54:0xaf966e)
    }
    for(let j=0;j<7;j++){
      const u=f.L*(.116+.751*rand()),h=bed+3.491+rand()*7.707
      for(let k=0;k<5;k++){
        const a=u+rand()*.941-.478,b=h-.206*k+rand()*.295,d=.23+(deck+4.95-b)*.085
        const [x,z]=f.at(a,d)
        shrub(x,b,z,.24+rand()*.421,.277+rand()*.578,.317+rand()*.341,palette[k%3])
      }
    }
  }
  // A few fallen pebbles and clumps of wild herbs beside, never across,
  // the central footway on the old granary platform.
  const approach=front([1014.71,74.73],bridgeStart)
  for(let j=0;j<63;j++){
    const u=5+rand()*25,[x,z]=approach.at(u,(2.793+rand()*5.82)*(j%2?-1:1))
    const b=w.ground(x,z)
    for(let k=0;k<3;k++){
      const a=x+rand()*.385
      shrub(a,b+.028,z+rand()*.144,.091+rand()*.176,.027+rand()*.056,.082+rand()*.077,palette[(j+k)%6])
    }
  }
}

function tower(w,front){
  const ring=[[1033.31,130.41],[1030.37,134.39],[1033.29,136.53],[1036.23,132.55]]
  const b=Math.min(deck-1,w.ground(1033.3,133.47)),top=b+11.247
  mass(w,ring,bed-.12,top-bed+.12,rock)
  for(let j=0;j<4;j++){
    const f=front(ring[(j+1)%4],ring[j]),x=f.L/2
    for(let i=0;i<3;i++){
      const u=x+(j%2?.211:-.377)*(i%2?1:-1),y=b+.866+i*3.009
      f.box(u,y+.641,.027,.781,1.274,.091,old)
      f.box(u,y+.632,.089,.573,1.107,.071,i?shade:green)
      f.box(u,y+.629,.14,.081,1.132,.072,lead)
      f.box(u,y+.052,.093,.821,.093,.218,stone)
    }
    f.box(x,top-.156,.043,f.L+.144,.224,.168,old)
  }
}

function ditch(w,front){
  const ring=ditchCuts[0],mat=w.mats.rough?.clone()||new T.MeshLambertMaterial()
  mat.name='Fort St Elmo dry ditch';mat.color.setHex(0x788053);mat.side=T.DoubleSide
  mass(w,ring,bed-.445,.471,mat)
  const a=[...northRim,bridgeStart],b=southRim
  for(let i=0;i<a.length-2;i++)retaining(w,front(a[i],a[i+1]),i<6?0:2)
  retaining(w,front(a.at(-2),[1042.25,39.846]),1)
  retaining(w,front([1042.25,39.846],bridgeStart),0,false)
  for(let i=0;i<b.length-1;i++)retaining(w,front(b[i],b[i+1]),i<4?1:2)
  retaining(w,front(escarp.at(-1),northRim[0]),0)
  // The short mouth below the deck still needs its vertical end wall.
  retaining(w,front(bridgeStart,southRim[0]),0,false)
  for(let i=0;i<escarp.length-1;i++){
    if(i===3||i===4||i===5)continue
    const p=front(escarp[i+1],escarp[i]),main=[2,10,12,14].includes(i)
    const guns=i===2?[5.469,10.028]:i===10?[4.359,8.931]:i===12?[39.87,44.31]:[]
    const cord=deck+(i<2?1.967:i===2||i===10||i===12||i===11?5.019:4.657)
    rampart(p,cord,main||i===11?3.137:i<2?1.23:i===6?.97:1.933,guns,main,i<2||i===6)
  }
  lookout(w,front,escarp[2],deck+5.06,2.67)
  lookout(w,front,[1017.632,.591],deck+5.06,pi)
  // A strip of narrow steps disappears into the bottom of the moat.
  const approach=front(escarp[3],escarp[2])
  for(let j=0;j<27;j++)approach.box(1.527+j*.334,bed+2.78-j*.106,1.332,.346,5.663-j*.212,1.61,old)
}

export function buildFortElmo(w,front){
  const axis=front(bridgeStart,bridgeEnd)
  shell(w,front)
  ditch(w,front)
  buildStElmoSquare(w,front)
  viaduct(w,axis)
  victorian(w,front,axis)
  gatehouse(w,front,axis)
  foregate(w,front,axis)
  forecourt(w)
  granaries(w,front)
  ditchLife(w,front)
  tower(w,front)
}
