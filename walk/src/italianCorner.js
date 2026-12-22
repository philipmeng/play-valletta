import * as T from 'three'
import {surface} from './storefront.js'

// Public faces on Merchants Street, South Street and Melita Street.
// The UV measurements are on 960px proofs of the untouched photographs.
const sides=[-1,1],pi=Math.PI
const stone='stone',pale='light',dark='dark',metal=0x2d302f
const bronze=0x5f6448,wood=0x819792,slate=0x34484a
const frame=(key,h)=>q=>[key,960,h,q]
const door=frame('it-door',1280),arms=frame('it-carafa',679)
const ch=frame('it-church',1440),porch=frame('it-porch',640)
const museum=frame('it-sign',1280)
const shutters=arms([769,201,846,201,908,300,826,300])
const timber=door([282,572,334,573,299,1201,246,1202])
const rusticated=door([32,462,162,468,160,483,33,481])
const plaque=porch([495,115,570,131,576,166,500,152])

// Parametric photo surface. bend(s,t) returns displacement in metres, or
// an optional height and UV adjustment for curved soffits and semiarches.
function skin(f,source,x,y,d,b,h,bend,n=20,m=12){
  const [key,W,H,q]=source
  const g=new T.PlaneGeometry(b,h,n,m),a=g.attributes.position,v=g.attributes.uv
  for(let i=0;i<a.count;i++){
    const s=v.getX(i),t=v.getY(i),[depth,ht=t,S=s,T=ht]=bend(s,t)
    a.setXYZ(i,(s-.5)*b,(ht-.5)*h,depth)
    const lerp=k=>(1-T)*((1-S)*q[6+k]+S*q[4+k])+T*((1-S)*q[k]+S*q[k+2])
    v.setXY(i,lerp(0)/W,1-lerp(1)/H)
  }
  g.computeVertexNormals()
  f.solid(x,y+.5*h,d,g,key)
}

function mould(f,x,y,d,points,h,mat){
  const shape=new T.Shape(points.map(([u,v])=>new T.Vector2(u,v)))
  const geo=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:5})
  f.solid(x,y,d,geo,mat)
}

function band(f,x,y,d,rx,ry,t,depth,mat,n=20,start=0,end=pi){
  const pts=[]
  for(let j=0;j<=n;j++){
    const a=start+(end-start)*j/n
    pts.push([(rx+t)*Math.cos(a),(ry+t)*Math.sin(a)])
  }
  for(let j=n;j>=0;j--){
    const a=start+(end-start)*j/n
    pts.push([rx*Math.cos(a),ry*Math.sin(a)])
  }
  mould(f,x,y,d,pts,depth,mat)
}

function steps(f,u,base,d,b,rows){
  for(const [y,h,depth,material=pale,w=0]of rows)f.box(u,base+y,d,b+w,h,depth,material)
}

function line(f,a,b,r,mat){
  const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2,d=(a[2]+b[2])/2
  const v=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2])
  if(v.length()<.001)return
  const g=new T.CylinderGeometry(r,r,v.length(),6)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
  f.solid(x,y,d,g,mat)
}

function verticals(f,x,y,d,b,h,n,t,m=metal){
  for(let i=0;i<=n;i++)f.box(x+b*(i/n-.5),y+h/2,d,t,h,t,m)
}

function keystone(f,x,y,d,b,h,p){
  const q=[[-b/2,-h/2],[b/2,-h/2],[b/2,h/2],[-b/2,h/2]]
  const a=[]
  for(let j=0;j<4;j++)a.push(...q[j],0,...q[(j+1)%4],0,0,0,p)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals()
  f.solid(x,y,d,g,stone)
}

function bracket(f,x,y,d,b=.25){
  f.box(x,y-.085,d*.5,b+.079,.156,d,pale)
  f.box(x,y-.198,d*.35,b,.22,d*.75,stone,0,-.32)
  f.box(x,y-.384,d*.26,b-.03,.269,d*.44,pale,0,-.28)
  f.box(x,y-.57,.104,b-.064,.244,.197,stone)
  f.ball(x,y-.193,d*.866,b*.535,.118,.108,stone,7)
  f.ball(x,y-.575,.221,b*.36,.091,.08,pale,7)
}

function quoin(f,x,y,b,n,h){
  const step=h/n
  for(let j=0;j<n;j++){
    const centre=y+(j+.5)*step
    if(j%2===0){
      f.box(x,centre,.073,b,step-.013,.201,pale)
      for(const s of sides)keystone(f,x+s*b*.25,centre,.177,b*.482,step-.032,.126)
    }else{
      f.box(x,centre,.138,b+.042,step-.019,.336,stone)
      surface(f,rusticated,x,centre-step*.458,.313,b+.013,step*.915)
    }
  }
}

function hood(f,x,y,b,projection=.548){
  steps(f,x,y,.197,b,[[0,.143,projection*.762,stone],[.122,.118,projection,pale,.179],
    [.206,.073,projection+.136,stone,.294]])
  for(const s of sides)bracket(f,x+s*(b*.5-.145),y-.046,projection*.879,.236)
}

function shutter(f,x,y,b,h,n=1){
  f.box(x,y+h*.5,.061,b+.192,h+.156,.088,0x514632)
  surface(f,shutters,x,y,.113,b,h)
  for(const s of sides){
    f.box(x+s*(b+.119)*.5,y+h*.5,.122,.161,h+.254,.181,pale)
    f.box(x+s*b*.491,y+h*.5,.154,.057,h+.042,.072,wood)
    for(const v of [.135,.873])f.box(x+s*b*.517,y+h*v,.199,.046,.16,.047,metal)
  }
  for(let j=0;j<=n;j++)f.box(x,y+h*j/n,.154,b,.055,.077,wood)
  f.box(x,y+h*.5,.151,.059,h,.078,wood)
  steps(f,x,y,.114,b,[[-.068,.136,.328,stone,.391],[h+.09,.166,.274,pale,.337]])
}

// The wrought-iron grilles bow over the paired corbels at pavement level.
function grate(w,f,x,base,b,h){
  // Keep shoulders and the camera clear of the projecting sill and ironwork.
  w.block(...f.at(x,.397),b+.51,.847,f.yaw)
  const y=base+1.576
  shutter(f,x,y,b,h,3)
  hood(f,x,y+h+.31,b+.398,.714)
  steps(f,x,y,.338,b,[[-.169,.178,.826,stone,.408],[-.05,.108,.954,pale,.51]])
  for(const s of sides)bracket(f,x+s*b*.388,y-.256,.72,.325)
  const profile=t=>.272+.451*Math.exp(-Math.pow((t-.16)/.181,2))
  for(let i=0;i<=16;i++){
    const t=i/16
    f.box(x,y+t*h,profile(t),b+.072,.022,.027,metal)
  }
  for(let j=0;j<=10;j++){
    const u=x+b*(j/10-.5)
    const pts=[0,.048,.118,.188,.272,.367,.48,.62,1].map(t=>new T.Vector3(0,h*t,profile(t)))
    f.solid(u,y,0,new T.TubeGeometry(new T.CatmullRomCurve3(pts),10,.016,5,false),metal)
  }
  for(const s of sides){
    const u=x+s*b/2
    for(const t of [.041,.129,.215,.323,.419]){
      const d=profile(t)
      f.box(u,y+t*h,(d+.14)*.5,.031,.029,d-.14,metal)
    }
    for(const v of [.115,.25]){
      const g=new T.TorusGeometry(.183,.019,4,10).rotateY(pi/2)
      f.solid(u,y+v*h,.437,g,metal)
    }
  }
  const low=f.grade(x)
  if(y-low>1.44){
    f.box(x,low+.456,.079,1.221,.973,.112,oldStone)
    f.box(x,low+.42,.148,1.039,.808,.046,0x292724)
    verticals(f,x,low+.045,.194,.965,.762,7,.026)
    for(const a of [.238,.622])f.box(x,low+a,.197,1.03,.028,.033,metal)
  }
}
const oldStone=0xb29b78

function flankingWindows(w,f,x,y,height){
  grate(w,f,x,y,1.995,3.705)
  shutter(f,x,y+height*.394,1.726,1.873,1)
  const base=y+height*.635,h=height*.208
  shutter(f,x,base,1.941,h,4)
  hood(f,x,base+h+.282,2.473,.733)
  for(const s of sides)f.box(x+s*1.171,base+h*.493,.094,.102,h+.263,.243,stone)
}

// Alternating drilled rolls and square diamond points, continuing around
// the broad archivolt. A second plane behind the transom shows the passage.
function entrance(w,f,x,y){
  const {box}=f
  const frameBase=y+.046,grey=0x889c9e
  const fan=frameBase+5.433
  box(x,y+.005,.295,3.878,.13,.637,pale)
  box(x,y+.062,.303,2.6,.023,.556,'paving')
  surface(f,door([344,672,611,672,617,1198,327,1198]),x,frameBase+.012,.052,2.248,4.01)
  box(x,y+.085,.323,1.361,.019,.426,0x352f2c)
  for(const s of sides){
    const u=x+s*1.345
    box(u,y+2.711,.324,.438,5.337,.466,grey)
    surface(f,timber,u,y+.056,.564,.419,4.161)
    box(u+s*.237,y+2.592,.227,.121,5.022,.548,stone)
    for(const h of [.286,.795,4.042,4.223,5.121])box(u,y+h,.572,.508,.077,.114,grey)
    box(x+s*1.158,y+2.039,.286,.064,3.928,.457,slate)
    box(x+s*1.729,y+.414,.503,.31,.857,.651,pale)
    f.ball(x+s*1.729,y+.839,.554,.166,.176,.272,pale)
  }
  surface(f,door([278,487,677,487,678,672,274,672]),x,y+4.051,.574,3.035,1.437)
  skin(f,door([278,304,675,304,675,489,278,489]),x,fan,.548,3.154,1.506,
    (s,t)=>[0,t*Math.sqrt(Math.max(0,1-(2*s-1)**2))],30,6)
  for(const a of [4.061,4.834,5.109,5.439])box(x,y+a,.574,3.224,.073,.116,grey)
  band(f,x,fan,.585,1.569,1.489,.158,.178,stone,24)
  for(const sign of sides){
    const u=x+sign*2.321
    box(u,y+3.743,.292,1.331,7.489,.547,stone)
    steps(f,u,y,.449,1.36,[[.423,.931,.948,stone],[.918,.12,.962,pale,.079],
      [7.109,.22,.989,stone,.132],[7.276,.125,1.061,pale,.289],[7.457,.188,1.178,stone,.36]])
    for(let i=0;i<11;i++){
      const h=y+1.158+i*.454
      if(i%2){
        box(u,h,.566,1.35,.437,.446,pale)
        keystone(f,u,h,.79,1.266,.424,.188)
        surface(f,door([780,770,939,767,934,831,776,833]),u,h-.19,.799,1.208,.38)
      }else{
        box(u,h,.588,1.416,.435,.711,stone)
        skin(f,door([50,205,184,212,187,256,49,252]),u,h-.211,.945,1.362,.422,
          (s,t)=>[.09*Math.sin(pi*t)],4,9)
      }
    }
    w.block(...f.at(u,.465),1.447,.955,f.yaw)
  }
  for(let i=0;i<13;i++){
    const angle=(i+.5)*pi/13
    const x0=x+2.093*Math.cos(angle),h=fan+2.006*Math.sin(angle)
    box(x0,h,.392,.587,.925,.596,i%2?stone:pale,angle-pi/2)
    if(i%2===0){
      box(x0,h,.774,.332,.947,.36,pale,angle-pi/2)
      const g=new T.PlaneGeometry(.321,.902)
      const uv=g.attributes.uv
      for(let j=0;j<uv.count;j++)uv.setXY(j,(318+uv.getX(j)*53)/960,1-(210+(1-uv.getY(j))*65)/1280)
      g.rotateZ(angle-pi/2);f.solid(x0,h,.958,g,'it-door')
    }
  }
  steps(f,x,y,.404,6.246,[[7.559,.369,.889,stone],[7.813,.181,1.029,pale,.331],
    [7.983,.147,1.159,stone,.563],[8.103,.082,1.229,pale,.686]])
  skin(f,door([412,10,538,10,528,211,427,210]),x,y+6.873,.993,.723,1.418,
    (s,t)=>[.155*Math.sin(s*pi)*Math.sin(t*pi)],12,16)
  // The red pillar box and dark visitor panel sit on opposite sides of the door.
  const post=x-3.605,b=f.grade(post)
  for(const [H,r1,r2,h,m] of [[.181,.258,.272,.393,metal],[.901,.244,.247,1.125,0xa81b22],
    [1.421,.271,.248,.105,0x8f141e],[1.511,.299,.294,.078,0xb91923],[1.571,.152,.291,.067,0xb82226]])
    f.column(post,b+H,.506,r1,r2,h,m,18)
  box(post,b+1.243,.751,.305,.071,.032,0x372825)
  box(post,b+1.305,.749,.342,.036,.093,0x8f141e)
  box(post,b+.898,.756,.181,.253,.029,0xd4b992)
  w.block(...f.at(post,.506),.539,.539,f.yaw)
  const k=x+3.725,z=f.grade(k)
  box(k,z+1.179,.343,1.15,2.37,.311,0x171e21)
  box(k,z+.054,.351,1.237,.11,.414,0x242529)
  surface(f,museum([162,22,843,23,849,1256,147,1257]),k,z+.146,.509,1.027,2.062)
  w.block(...f.at(k,.34),1.178,.397,f.yaw)
  w.block(...f.at(x,.169),3.167,.327,f.yaw)
}

function carafa(f,x,y){
  // Trophies, drapery and portrait sit at different depths. The image
  // coordinates tighten towards the crown of the stone arch.
  f.box(x,y+2.954,.229,6.294,5.944,.435,pale)
  const rx=3.15,ry=1.176
  const curve=[]
  for(let i=0;i<=26;i++)curve.push([rx*Math.cos(i*pi/26),ry*Math.sin(i*pi/26)])
  mould(f,x,y+5.887,.135,curve,.368,stone)
  skin(f,arms([317,212,644,212,719,529,237,529]),x,y+.092,.537,6.189,6.976,(s,t)=>{
    const a=(s-.5)*2
    const h=t*(.821+.179*Math.sqrt(Math.max(0,1-a*a)))
    const lump=(sx,sy,dx,dy)=>Math.exp(-(((s-sx)/dx)**2+((h-sy)/dy)**2))
    return [.084+.427*lump(.502,.464,.113,.134)+.145*lump(.5,.305,.381,.119)
      +.167*lump(.135,.582,.064,.23)+.167*lump(.866,.582,.064,.23)+.09*lump(.503,.14,.306,.076),h]
  },38,32)
  for(const s of sides){
    f.box(x+s*3.174,y+2.866,.322,.167,5.699,.436,stone)
    f.box(x+s*3.189,y+5.901,.394,.743,.183,.831,stone)
  }
  band(f,x,y+5.921,.493,rx,ry,.133,.326,pale,28)
  band(f,x,y+5.921,.488,rx+.134,ry+.135,.089,.431,stone,28)
  for(const [u,h]of [[x-3.09,y+6.025],[x+3.09,y+6.025],[x,y+7.316]]){
    f.column(u,h+.101,.512,.264,.333,.201,stone,10)
    f.ball(u,h+.343,.512,.329,.258,.323,pale,9)
    for(let i=0;i<6;i++)f.ball(u+.222*Math.sin(i*pi/3),h+.558,.51+.217*Math.cos(i*pi/3),.092,.127,.1,stone,6)
  }
}

function museumWall(w,f,top,main){
  const {L,box,grade}=f,x=L/2,y=grade(x)
  const h=top-y,bandY=y+h*.605
  const part=main?6.475:0
  for(const s of sides){
    const length=(L-part)/2,u=x+s*(part/2+length/2)
    steps(f,u,bandY,.105,length,[
      [-1.224,.207,.396,stone],[-1.078,.096,.556,pale],[-.935,.108,.393,stone],
      [-.122,.164,.44,pale],[.012,.153,.61,stone],[.141,.122,.681,pale]])
    const b=2.317,j=x+s*(L*.5-b*.5)
    quoin(f,j,bandY+.197,b,13,h*.395-1.357)
    quoin(f,j,y+1.269,b,19,h*.605-2.637)
    steps(f,j,y,.12,b,[[.335,1.783,.308,stone,.203],[1.173,.177,.511,pale,.148]])
  }
  steps(f,x,top,.111,L,[
    [-1.255,.128,.283,stone,.071],[-1.084,.218,.389,pale,.233],[-.858,.176,.596,stone,.428],
    [-.678,.166,.877,pale,.588],[-.378,.414,.275,stone,.112],[-.104,.166,.587,pale,.374]])
  if(main){
    for(const s of sides)for(const dx of [6.244,11.778,19.686])flankingWindows(w,f,x+s*dx,y,h)
    entrance(w,f,x,y)
    carafa(f,x,y+8.128)
    // Double-sided banners on slim uprights, outside the two inner grilles.
    for(const s of sides){
      const u=x+s*8.822,d=.643,b=grade(u)
      f.column(u,b+2.615,d,.043,.058,5.245,metal,8)
      for(const t of [2.318,5.093])box(u,b+t,d+.43,.049,.048,1.023,metal)
      box(u,b+3.706,d+.43,.059,2.74,.864,0x253534)
      for(const a of sides){
        const face={solid:(p,Y,q,g,m)=>{
          const [X,Z]=f.at(u+a*q,d+.43-a*p)
          w.mesh(g,m,X,Y,Z,f.yaw+a*pi*.5)
        }}
        surface(face,museum([153,51,843,39,846,1232,129,1224]),0,b+2.455,.038,.786,2.492)
      }
      w.block(...f.at(u,d),.163,.183)
    }
  }else{
    for(let j=0;j<4;j++){
      const u=4.981+j*(L-9.962)/3
      const a=grade(u)
      if(j===2){
        const h=3.468
        box(u,a+h*.5,.085,2.367,h,.151,slate)
        for(const side of sides){
          box(u+side*1.335,a+h*.5,.135,.275,h,.342,pale)
          for(const v of [.671,2.289]){
            box(u+side*.537,a+v,.176,.864,1.047,.128,wood)
            box(u+side*.537,a+v,.247,.708,.863,.034,slate)
          }
        }
        hood(f,u,a+h+.166,2.904,.715)
        box(u,a+.072,.155,2.961,.167,.491,pale)
      }else grate(w,f,u,a,1.781,3.287)
      shutter(f,u,y+h*.391,1.447,1.778)
      shutter(f,u,y+h*.636,1.785,h*.19,3)
      hood(f,u,y+h*.826+.25,2.212)
    }
  }
}

function spiral(f,x,y,d,r,sign,mat,s=1){
  const path=[]
  for(let i=0;i<=16;i++){
    const t=i/16,a=2.41*pi*t
    path.push(new T.Vector3(sign*r*(1-.88*t)*Math.cos(a),r*s*(1-.88*t)*Math.sin(a),0))
  }
  f.solid(x,y,d,new T.TubeGeometry(new T.CatmullRomCurve3(path),19,r*.149,5,false),mat)
}

function ironGate(f,x,y,d,b,h,raised,detail=true){
  const thickness=.038
  for(const t of [.061,.134,.786,.876])f.box(x,y+h*t,d,b,.039,.054,metal)
  const n=raised?10:12
  for(let i=0;i<=n;i++){
    const t=2*i/n-1,X=x+t*b*.5
    const H=h*(raised?.891+.132*(1-Math.abs(t)):.891)
    f.box(X,y+H/2,d,thickness,H,thickness,metal)
    if(raised)f.column(X,y+H+.071,d,.003,.043,.146,metal,5)
  }
  if(!detail)return
  for(const s of sides){
    const u=x+s*b*.191
    spiral(f,u,y+h*.784,d+.029,.201,s,metal)
    spiral(f,u+s*b*.129,y+h*.917,d+.014,.147,-s,metal)
    spiral(f,x+s*.164,y+h*.979,d+.021,.149,s,metal)
    if(raised){
      line(f,[x,y+h*1.156,d],[u,y+h*.964,d],.023,metal)
      line(f,[u,y+h*.964,d],[x+s*b*.496,y+h*.941,d],.022,metal)
    }
  }
  // Eight points of the iron Maltese cross in the central circle.
  const r=raised?.175:.239,v=y+(raised?.747:.46)*h
  f.solid(x,v,d+.042,new T.TorusGeometry(r,.022,4,20),metal)
  for(let j=0;j<4;j++){
    const a=j*pi/2
    const points=[[0,0],[-.404,.987],[0,.69],[.404,.987]].map(([X,Y])=>
      [r*(X*Math.cos(a)-Y*Math.sin(a)),r*(Y*Math.cos(a)+X*Math.sin(a))])
    mould(f,x,v,d+.034,points,.029,metal)
  }
}

function pillar(f,u,y,d){
  const cap=porch([427,320,459,320,457,338,428,338])
  const h=7.102
  f.box(u,y+h*.5,d,.889,h,.884,pale)
  for(const s of sides)f.box(u+s*.368,y+4.233,d+.418,.055,5.493,.058,stone)
  steps(f,u,y,d,1,[[.116,.349,1.18,stone,.173],[.914,1.386,1.005,stone,.018],
    [1.616,.101,1.136,pale,.147],[1.718,.116,1.033,stone,.059],[6.723,.104,.997,stone],
    [6.847,.119,1.125,pale,.148],[7.021,.25,1.183,stone,.227],[7.217,.162,1.31,pale,.301]])
  surface(f,cap,u,y+6.828,d+.603,1.081,.342)
  for(const s of sides){
    f.ball(u+s*.457,y+6.966,d+.556,.149,.169,.161,pale,6)
    spiral(f,u+s*.471,y+6.971,d+.701,.112,s,oldStone)
  }
}

function vestibule(w,f,x,g){
  const {box}=f,d=3.69,inside=2.171,outer=5.493,h=7.806
  const y=g+1.633
  box(x,g+.724,d*.5,3.843,1.841,d+.383,stone)
  steps(f,x,y,d*.5,3.896,[[-.289,.122,d+.457,dark],[-.112,.207,d+.561,pale],
    [.039,.086,d+.697,stone,.188]])
  for(const s of sides){
    const u=x+s*(outer+inside)*.5
    for(let j=0;j<9;j++){
      const b=(j+1)*.179
      box(u,g+b/2-.025,d-.46-j*.348,2.609,b+.114,.362,stone)
      box(u,g+b,d-.314-j*.348,2.625,.053,.077,pale)
    }
    box(u,g+.728,.194,2.748,1.831,.959,stone)
    for(const off of [inside,outer])pillar(f,x+s*off,g,d)
    const gap=outer-inside-.905
    ironGate(f,u,g+.098,d+.014,gap,2.84,true)
    box(u,g+7.977,d*.491,3.99,1.382,d+.791,stone)
    for(const h of [7.403,7.594,8.437,8.591,8.784])box(u,g+h,d*.514,4.172,.164,d+.951,pale)
    const end=x+s*outer
    box(end,g+.741,1.831,.803,1.807,3.536,stone)
    box(end,y,1.831,.943,.207,3.727,pale)
    const side={...f,box:(v,b,q,a,c,e,m)=>box(end+s*q,b,d*.488-s*v,e,c,a,m)}
    ironGate(side,0,y+.065,.092,2.852,1.222,false,false)
    // Open scrolls curl towards the high central barrel vault.
    const pts=[[0,0],[2.664,0],[2.522,.268],[2.201,.553],[1.891,.695],[1.374,.746],
      [1.118,.865],[.743,1.22],[.826,1.452],[1.074,1.583],[1.385,1.577],[1.092,1.933],[.712,2.067],[0,1.827]]
    mould(f,x+s*2.926,g+8.797,d-.405,pts.map(([a,b])=>[s*a,b]),.899,stone)
    spiral(f,x+s*4.011,g+10.361,d+.528,.306,-s,pale)
  }
  ironGate(f,x,y+.103,d+.109,3.523,1.239,false)
  f.ball(x,g+.836,d+.226,.267,.272,.075,pale,8)
  f.solid(x,g+.839,d+.257,new T.TorusGeometry(.234,.029,4,18),stone)
  // The arched entrance is behind the wrought iron. The underside is a
  // continuous vaulted surface, visible between all four free-standing piers.
  box(x,y+2.164,.124,2.928,4.568,.163,dark)
  surface(f,'oak',x,y+.038,.224,2.578,4.088)
  for(const s of sides){
    box(x+s*1.433,y+2.166,.283,.273,4.462,.345,pale)
    box(x+s*.105,y+1.749,.256,.049,.415,.082,bronze)
  }
  steps(f,x,y,.252,3.164,[[4.27,.242,.556,stone],[4.592,.374,.609,pale,.312],[4.846,.107,.827,stone,.528]])
  f.solid(x,y+5.728,.275,new T.CircleGeometry(.363,16),bronze)
  band(f,x,g+h,-.018,1.72,1.791,1.057,d+.323,stone,25)
  band(f,x,g+h,d+.313,1.713,1.791,.144,.239,pale,24)
  band(f,x,g+h,d+.312,1.932,2.021,.118,.278,stone,24)
  band(f,x,g+h,d+.318,2.154,2.26,.268,.184,pale,24)
  // A photographed section of the floriated soffit follows the actual arch.
  const soffit=porch([574,255,613,265,635,309,602,316])
  const vaulted={solid:(u,Y,D,geo,m)=>{
    const a=geo.attributes.position,t=geo.attributes.uv
    const cols=9
    for(let j=0;j<a.count;j++){
      const alpha=(1-(j%cols)/8)*pi
      a.setXYZ(j,Math.cos(alpha)*1.708,Math.sin(alpha)*1.779,(1-Math.floor(j/cols)/6)*(d+.291))
    }
    geo.computeVertexNormals();f.solid(u,Y,D,geo,m)
  }}
  surface(vaulted,soffit,x,g+h-.5,0,1,1)
  const gable=[[-3.039,0],[3.039,0],[0,1.297]]
  mould(f,x,g+10.579,-.056,gable,d+.647,pale)
  for(const s of sides){
    box(x+s*1.557,g+11.278,2.103,3.501,.167,d+.846,stone,-s*.396)
    box(x+s*1.553,g+11.426,2.103,3.641,.091,d+.969,pale,-s*.396)
  }
  box(x,g+10.624,d+.248,5.784,.166,.713,pale)
  w.block(...f.at(x,2.009),12.129,4.302,f.yaw)
}

function cross(f,x,y,d,b){
  f.box(x,y+b*.5,d,b*.115,b,b*.103,bronze)
  f.box(x,y+b*.654,d,b*.635,b*.102,b*.102,bronze)
  f.ball(x,y+b*.655,d,b*.116,b*.117,b*.098,bronze,7)
}

function churchFront(w,f,top){
  const {box,L,grade}=f,x=L/2,g=grade(x)
  const shoulder=g+12.826,crown=g+17.394
  box(x,(top+shoulder)*.5,.064,L+.031,top-shoulder+.339,.207,stone)
  box(x,g+.596,.088,L+.041,1.874,.298,dark)
  for(const s of sides){
    for(const off of [3.437,4.211,7.639,8.317]){
      const u=x+s*off
      box(u,g+6.141,.184,.644,12.492,.304,pale)
      steps(f,u,g,.193,.738,[[.583,1.606,.473,stone],[1.625,.219,.471,pale,.065],
        [7.314,.138,.489,stone,.077],[7.542,.18,.553,pale,.1],[10.752,.327,.63,stone,.197],
        [10.989,.103,.777,pale,.278],[11.268,.367,.587,stone,.192]])
    }
    for(const [base,h]of [[2.267,4.029],[8.324,1.494]]){
      const u=x+s*6.76
      box(u,g+base+h/2,.101,.876,h,.071,oldStone)
      box(u,g+base+h/2-.068,.145,.752,h-.163,.079,pale)
    }
    const u=x+s*3.536
    box(u,shoulder+2.037,.303,.765,4.345,.419,pale)
    // Broad S-shaped volute shoulders outside the inscribed central panel.
    const pts=[[0,0],[4.821,0],[4.103,.195],[3.622,.577],[3.082,1.209],[2.425,1.87],[1.756,2.264],
      [1.188,2.214],[.939,1.942],[.898,1.556],[1.043,1.322],[.793,.887],[.53,.658],[0,.881]]
    mould(f,x+s*3.868,shoulder+.085,.149,pts.map(([v,t])=>[s*v,t]),.457,pale)
    const c=new T.CatmullRomCurve3([[4.613,.113],[3.954,.339],[2.758,1.682],[1.73,2.123],
      [1.111,2.028],[.986,1.514],[1.336,1.209],[1.683,1.444],[1.498,1.746]].map(([a,b])=>new T.Vector3(s*a,b,0)))
    f.solid(x+s*3.868,shoulder+.071,.652,new T.TubeGeometry(c,25,.103,6),stone)
    steps(f,u,shoulder,.345,.867,[[.184,.212,.52,stone],[3.916,.203,.566,pale,.092],[4.126,.161,.691,stone,.191]])
  }
  steps(f,x,g,.166,L,[[1.494,.115,.417,stone],[7.309,.128,.44,pale],[7.488,.176,.562,stone],
    [7.681,.131,.484,pale],[10.828,.25,.492,pale],[11.043,.119,.681,stone],[11.437,.491,.428,stone],
    [11.799,.153,.639,pale],[12.337,.321,.742,stone,.208],[12.598,.157,.972,pale,.335],
    [12.781,.148,1.112,stone,.496]])
  box(x,shoulder+2.219,-.157,7.594,4.693,1.049,pale)
  box(x,shoulder+2.092,.406,4.981,2.889,.174,stone)
  surface(f,plaque,x,shoulder+.805,.522,4.792,2.59)
  for(const s of sides)for(const t of [1.006,3.183])f.ball(x+s*2.313,shoulder+t,.529,.125,.13,.064,stone,7)
  const pts=[]
  for(let i=0;i<=24;i++)pts.push([3.941*Math.cos(i*pi/24),1.495*Math.sin(i*pi/24)])
  mould(f,x,crown,-.782,pts,1.231,pale)
  skin(f,porch([447,51,592,73,625,111,432,86]),x,crown+.044,.464,7.663,1.419,
    (s,t)=>[.029,t*Math.sqrt(Math.max(0,1-(s*2-1)**2))],28,6)
  band(f,x,crown,.35,3.927,1.501,.108,.266,pale)
  band(f,x,crown,.283,4.041,1.606,.163,.476,dark)
  steps(f,x,crown,.23,7.891,[[-.229,.195,.687,pale],[-.057,.138,.951,stone,.226]])
  // A pierced bell-cot stands behind the higher curved pediment.
  const b=-1.306,head=crown+2.966
  box(x,crown+.397,b,2.689,2.615,1.237,pale)
  for(const s of sides)box(x+s*1.031,head-.681,b,.593,1.686,1.242,stone)
  band(f,x,head,b-.629,.733,.711,.563,1.247,pale,20)
  box(x,head+1.01,b,2.692,.555,1.268,pale)
  box(x,head+1.316,b,2.946,.132,1.432,stone)
  box(x,head+1.462,b,3.122,.157,1.512,pale)
  box(x,head-.043,b,1.54,.083,.099,metal)
  f.column(x,head-.471,b,.176,.437,.841,bronze,14)
  f.column(x,head-.898,b,.437,.493,.124,bronze,14)
  f.ball(x,head-1.006,b,.09,.123,.092,metal,8)
  cross(f,x,head+1.481,b,.839)
  vestibule(w,f,x,g)
}

function flank(f,g,merchant){
  const {L,box}=f,b=merchant?13.183:12.923
  // Upper walls rise in front of the drum. The aisle beside the museum
  // has a blind lower wall pierced by a barred half-round opening.
  const u=merchant?b*.5:L-b*.5,side=merchant?1:-1
  box(u,g+8.678,-.318,b,17.42,.944,stone)
  steps(f,u,g,.132,b,[[.718,1.941,.33,dark],[1.687,.13,.528,stone],
    [7.349,.176,.526,pale],[7.604,.19,.578,stone],[10.859,.209,.412,pale],
    [11.053,.191,.677,stone],[11.766,.17,.531,pale],[12.467,.248,.819,stone],
    [12.702,.165,.96,pale],[12.888,.138,.98,stone],[16.679,.283,.516,pale],
    [16.988,.207,.843,stone],[17.214,.151,1.027,pale]])
  for(const s of sides){
    const a=u+s*(b/2-.455)
    box(a,g+6.156,.215,.967,12.484,.272,pale)
    box(a,g+1.014,.251,1.099,2.185,.395,stone)
    box(a,g+14.971,.181,.64,3.953,.297,stone)
  }
  const P=u+.901*side,Y=g+7.856
  const disc=new T.CircleGeometry(1,22,0,pi)
  disc.scale(2.039,1.639,1)
  f.solid(P,Y,.183,disc,0x1c2525)
  for(const [r,z,t]of [[2.036,.181,.131],[2.191,.186,.181],[2.361,.153,.143]])
    band(f,P,Y,z,r,r*.81,t,.203,pale)
  for(let n=-6;n<=6;n++){
    const h=1.613*Math.sqrt(1-(n/7)**2)
    box(P+n*.284,Y+h/2,.242,.035,h,.038,metal)
  }
  for(const h of [.416,.926,1.295])box(P,Y+h,.246,3.99*Math.sqrt(1-(h/1.653)**2),.032,.037,metal)
  const tail=L-b,k=merchant?b+tail*.5:tail*.5
  box(k,g+.622,.067,tail,1.707,.169,dark)
  box(k,g+9.261,.126,tail,.218,.566,pale)
  for(let j=0;j<2;j++){
    const a=k+(j-.5)*tail*.461
    box(a,g+3.226,.06,1.389,2.571,.092,0x463f36)
    verticals(f,a,g+1.993,.132,1.292,2.459,9,.026)
    for(const v of [1.879,4.548])box(a,g+v,.126,1.649,.128,.353,stone)
  }
  if(!merchant)for(let j=0;j<5;j++){
    const a=.903+1.735*j
    f.column(a,g+3.542,.342,.022,.045,7.293,0x8e8273,7)
    box(a-.246,g+5.992,.355,.486,2.087,.044,[0x985133,0xc08140,0x9e2627,0x9c412a,0xad3938][j])
  }
}

function lantern(w,f,g){
  const x=174.495,z=98.071,top=g+20.827
  const r=6.919,bottom=g+14.064
  w.cyl(x,bottom+1.461,z,r+.067,r+.122,2.925,stone,16)
  w.cyl(x,bottom+3.012,z,r+.438,r+.261,.241,pale,16)
  const dome=new T.SphereGeometry(1,32,10,0,2*pi,0,pi*.5)
  dome.scale(r,3.795,r)
  w.mesh(dome,stone,x,bottom+3.05,z)
  for(let j=0;j<8;j++){
    const a=j*pi/4,dx=Math.cos(a),dz=Math.sin(a)
    const curve=[]
    for(let i=0;i<=9;i++){
      const k=.5*pi*i/9
      curve.push(new T.Vector3(dx*r*Math.cos(k),3.813*Math.sin(k),dz*r*Math.cos(k)))
    }
    w.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(curve),10,.102,6),pale,x,bottom+3.048,z)
  }
  const radius=1.894
  w.cyl(x,top+.013,z,2.071,2.419,.635,pale,8)
  w.cyl(x,top+1.603,z,radius,radius,3.216,stone,8)
  for(let i=0;i<8;i++){
    const a=pi*(i+.5)/4,dx=Math.sin(a),dz=Math.cos(a)
    const local={solid:(u,y,d,geo,m)=>w.mesh(geo,m,x+dx*d+dz*u,y,z+dz*d-dx*u,a)}
    surface(local,ch([492,368,514,363,514,406,492,409]),0,top+.493,1.771,.966,2.432)
    for(const s of sides){
      const u=s*.547,d=1.826
      w.box(x+dx*d+dz*u,top+1.739,z+dz*d-dx*u,.13,2.717,.158,pale,a)
    }
  }
  for(const [h,rt,rb] of [[3.082,2.044,1.958],[3.279,2.169,2.076],[3.451,2.051,2.157]])
    w.cyl(x,top+h,z,rt,rb,.221,pale,8)
  const cap=new T.SphereGeometry(1,20,8,0,pi*2,0,pi*.5).scale(1.923,1.398,1.923)
  w.mesh(cap,0xb97f62,x,top+3.492,z)
  w.cyl(x,top+4.911,z,.233,.339,.279,pale,10)
  w.ball(x,top+5.224,z,.207,.255,.207,bronze,8)
  const [u,v]=[x-f.at(0)[0],z-f.at(0)[1]]
  cross(f,u*f.tx+v*f.tz,top+5.278,-u*f.tz+v*f.tx,.842)
}

export function italianCorner(w,id,face,top){
  if(id===33506206){
    museumWall(w,face(1),top,true)
    museumWall(w,face(2),top,false)
  }else if(id===33506205){
    const f=face(0),g=f.grade(f.L*.5)
    churchFront(w,f,top)
    flank(face(1),g,true);flank(face(4),g,false)
    lantern(w,f,g)
  }
}
