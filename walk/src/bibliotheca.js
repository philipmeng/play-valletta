import * as T from 'three'
import {surface} from './storefront.js'

// The frames below are the upright photographs, measured on reduced proofs.
// Distances along the wall increase to the viewer's right. Depth is positive
// towards the pavement. The mass behind the portico belongs to city.js.
const square=q=>['lib-square',1350,1864,q]
const vault=q=>['lib-vault',1120,793,q]
const queen=q=>['lib-victoria',1200,1600,q]
const sides=[-1,1],stone='stone',pale='light'
const iron=0x344045,verdigris=0x30483e
const {PI,cos,sin,sqrt}=Math
const v3=(x,y,z)=>new T.Vector3(x,y,z)
const p2=(x,y)=>new T.Vector2(x,y)
const step=6.79
const oculus=queen([206,297,269,297,271,368,202,368])
const portico=vault([291,531,359,594,247,731,167,655])
const lattice=vault([163,655,243,737,201,789,92,714])
const leaf=vault([733,12,786,52,745,100,697,61])
const fret=vault([289,401,387,301,402,316,304,418])
const volute=queen([324,263,368,263,367,292,323,292])
const swag=queen([166,438,273,438,273,457,166,457])
const panel=queen([182,471,251,471,246,600,175,600])

function frame(f,u,y,d,b,h,t,r,m){
  for(const s of sides){
    f.box(u+s*b/2,y+h/2,d,t,h+t,r,m)
    f.box(u,y+(s+1)*h/2,d,b,t,r,m)
  }
}
function shaft(f,a,b,r,m,segments=8){
  const delta=b.clone().sub(a),c=a.clone().lerp(b,.5)
  const g=new T.CylinderGeometry(r,r,delta.length(),segments,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(v3(0,1,0),delta.normalize()))
  f.solid(c.x,c.y,c.z,g,m)
}
function profile(f,u,y,d,points,m,n=12){
  f.solid(u,y,d,new T.LatheGeometry(points.map(([r,h])=>p2(r,h)),n),m)
}
function mould(f,u,y,d,width,reach,rows){
  for(const [v,h,out,m=pale] of rows)
    f.box(u,y+v,d+(reach+out)/2,width+out,h,reach+out,m)
}
function arch(f,u,y,d,r,h,t,z,m){
  const a=new T.Shape()
  a.absellipse(0,0,r+t,h+t,0,PI,false,0)
  a.lineTo(-r,0);a.absellipse(0,0,r,h,PI,0,true,0);a.closePath()
  f.solid(u,y,d,new T.ExtrudeGeometry(a,{depth:z,curveSegments:17,bevelEnabled:false}),m)
}
function pediment(f,u,y,d,b,h,thick){
  const tri=new T.Shape().moveTo(-b/2,0).lineTo(0,h).lineTo(b/2,0).closePath()
  f.solid(u,y,d,new T.ExtrudeGeometry(tri,{bevelEnabled:false,depth:thick}),stone)
  for(const s of sides){
    const tilt=-s*Math.atan2(h,b/2)
    for(const [v,sz,depth] of [[0,.127,.054],[.113,.078,.147]])
      f.box(u+s*b/4,y+h/2+v,d+thick,Math.hypot(b/2,h)+.081,sz,depth+.103,pale,tilt)
  }
  f.box(u,y,d+thick,b+.123,.108,.244,pale)
}
// Segmented intrados: the rectangular proof of one stone rosette is bent
// around the barrel itself. It is repeated only over the width of the ribs.
function patch(f,u,y,d,photo,nx,ny,at){
  const [name,W,H,[ax,ay,bx,by,cx,cy,dx,dy]]=photo
  const g=new T.PlaneGeometry(1,1,nx,ny),{position:p,uv}=g.attributes
  for(let i=0;i<p.count;i++){
    const a=uv.getX(i),b=1-uv.getY(i)
    const mix=(l,r,v,w)=>(l*(1-a)+r*a)*(1-b)+(v*(1-a)+w*a)*b
    p.setXYZ(i,...at(a,b))
    uv.setXY(i,mix(ax,bx,dx,cx)/W,1-mix(ay,by,dy,cy)/H)
  }
  g.computeVertexNormals()
  f.solid(u,y,d,g,name)
}
function cylinderFace(f,u,y,d,r,sample){
  const [key,W,H,[x0,y0,x1,,x2,y2,x3]]=sample
  const g=new T.CircleGeometry(r,40),uv=g.attributes.uv
  for(let i=0;i<uv.count;i++){
    const a=uv.getX(i),b=uv.getY(i)
    uv.setXY(i,((x0+(x1-x0)*a)*b+(x3+(x2-x3)*a)*(1-b))/W,1-(y2+(y0-y2)*b)/H)
  }
  f.solid(u,y,d,g,key)
}
function ionic(f,u,y,d,b){
  f.box(u,y,d,b*.816,.29,.381,pale)
  surface(f,volute,u,y-.182,d+.198,b,.421)
  for(const s of sides){
    const a=u+s*b*.363
    f.solid(a,y+.047,d+.224,new T.TorusGeometry(.115*b,.022,5,16),pale)
    f.ball(a,y+.047,d+.224,.034,.034,.032,pale,6)
  }
  for(const [v,a] of [[-.23,.713],[.238,1.012]])f.box(u,y+v,d,b*a,.069,.469,pale)
}
function balusters(f,u,y,d,width,n,h){
  const pitch=width/n
  const shape=[[.096,0],[.096,.089],[.054,.135],[.116,.255],[.137,.352],
    [.103,.453],[.058,.598],[.065,.703],[.103,.747],[.093,.815]]
  for(let i=0;i<n;i++){
    const x=u-width/2+(i+.5)*pitch
    profile(f,x,y,d,shape.map(([r,v])=>[r*h/.815,v*h/.815]),pale,8)
    for(const v of [0,h])f.box(x,y+v,d,.229,.061,.234,pale)
  }
  for(const v of [-.078,h+.068,h+.165])f.box(u,y+v,d,width+.084,.113,.471,pale)
}
function globeStand(w,x,z){
  const y=w.ground(x,z),m=0x475354
  const points=[[.318,-.027],[.318,.237],[.269,.279],[.244,.551],[.186,.642],
    [.155,1.138],[.202,1.192],[.139,1.246],[.159,1.354],[.119,1.45],
    [.091,1.495],[.068,3.343],[.122,3.417],[.112,3.511],[.071,3.739],
    [.137,3.856],[.066,3.913],[.055,4.587]]
  w.mesh(new T.LatheGeometry(points.map(([r,h])=>p2(r,h)),10),m,x,y,z)
  for(const v of [.263,.586,1.127,1.406,3.39,3.786])
    w.cyl(x,y+v,z,v<.62?.276:v<2?.173:.127,v<.62?.279:v<2?.179:.132,.047,iron,12)
  for(let i=0;i<4;i++){
    const a=i*PI*2/3+.24,r=i===3?0:.658,h=i===3?4.835:4.249
    const dx=r*cos(a),dz=r*sin(a)
    if(i<3){
      const pts=[[0,3.715],[.179,3.604],[.493,3.596],[.654,3.758],[.654,3.937]]
        .map(([v,b])=>v3(v*cos(a),b,v*sin(a)))
      w.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),9,.031,5,false),m,x,y,z)
      w.mesh(new T.TorusGeometry(.127,.019,4,14).rotateY(-a),m,x+.319*cos(a),y+3.759,z+.319*sin(a))
    }
    w.cyl(x+dx,y+h-.307,z+dz,.114,.048,.142,iron)
    w.cyl(x+dx,y+h-.224,z+dz,.14,.102,.057,m)
    w.ball(x+dx,y+h,z+dz,.239,.247,.239,0xe3e5dc,13)
  }
  w.block(x,z,.57,.57)
}

function lantern(f,u,y,d){
  f.column(u,y+6.518,d,.034,.045,2.741,iron,8)
  for(const [v,a,b,h] of [[5.261,.097,.063,.135],[5.109,.069,.313,.269],[4.955,.327,.327,.064],
    [4.688,.296,.231,.473],[4.435,.267,.249,.071],[4.358,.106,.048,.097]]){
    f.column(u,y+v,d,a,b,h,v===4.688?0xe7e2d2:iron,6)
  }
  for(let i=0;i<6;i++){
    const a=i*PI/3
    shaft(f,v3(u+.297*sin(a),y+4.955,d+.297*cos(a)),v3(u+.237*sin(a),y+4.423,d+.237*cos(a)),.021,iron,5)
  }
}
function doorway(w,f,u,y){
  const {box}=f
  for(let j=0;j<3;j++){
    const d=.927-j*.227
    box(u,y+.094+j*.129,d*.5,3.172-j*.163,.208,d,'light')
    box(u,y+.169+j*.129,d,3.204-j*.163,.053,.061,0xbdb09c)
  }
  box(u,y+2.581,.147,2.429,4.443,.236,0x382821)
  for(const s of sides){
    const x=u+s*.564
    box(x,y+2.559,.298,1.117,4.213,.107,0x71442c)
    for(const [v,h] of [[.656,.982],[1.852,1.733],[3.836,.603]]){
      box(x,y+v+h/2,.354,.872,h,.041,0x61351f)
      frame(f,x,y+v,.377,.907,h,.036,.069,0x97633d)
      frame(f,x,y+v+.06,.381,.768,h-.12,.023,.037,0x754028)
    }
    // The silver door pull turns up into a fish tail.
    const a=u+s*.61
    const path=[[0,0,.418],[-.036,.061,.516],[.023,.131,.521],[.044,.221,.496],
      [-.04,.273,.429],[-.059,.321,.438],[.01,.39,.473]]
    f.solid(a,y+1.548,0,new T.TubeGeometry(new T.CatmullRomCurve3(path.map(p=>v3(...p))),12,.026,6,false),0x8a8979)
    for(const t of sides)box(a+t*.022,y+1.942,.471,.023,.096,.034,0x8a8979,-t*.442)
    box(u+s*1.354,y+2.714,.169,.237,4.751,.381,pale)
    for(const a of [1.233,1.53])box(u+s*a,y+2.693,.228,.074,4.716,.364,pale)
  }
  box(u,y+4.92,.185,3.128,.421,.386,pale)
  arch(f,u,y+5.091,.094,1.151,.557,.289,.362,pale)
  arch(f,u,y+5.138,.237,1.211,.649,.084,.317,stone)
  box(u,y+5.47,.356,.292,.77,.395,pale)
  for(const s of sides)f.solid(u+s*1.26,y+5.13,.493,new T.TorusGeometry(.127,.038,6,17),pale)
  const canvas=document.createElement('canvas')
  canvas.width=512;canvas.height=192
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#402f26';ctx.fillRect(0,0,512,192)
  ctx.fillStyle='#f2dfb2';ctx.textAlign='center';ctx.font='bold 54px Georgia, serif'
  ctx.fillText('BIBLIOTEKA',256,79,485);ctx.fillText('NAZZJONALI',256,151,485)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  f.solid(u-1.713,y+2.358,.367,new T.PlaneGeometry(.742,.284),new T.MeshLambertMaterial({map}))
  w.block(...f.at(u,.445),3.18,1.028,f.yaw)
}

// The arcade reads as five individual arches from the square and as an
// uninterrupted cross passage from the sides. The arcade floor is the
// district pavement. Projecting bases have individual collision rectangles.
function arcade(w,f,y,c){
  const {box,L}=f
  const light=w.mats['lib-vault']
  if(light){
    light.emissiveMap=light.map
    light.emissive.set(0xffebcc)
    light.emissiveIntensity=.175
  }
  const archLine=5.42,r=2.291,h=2.274
  box(c,y+8.118,1.734,L,.846,3.57,pale)
  for(let i=-2;i<=2;i++){
    const u=c+i*step
    // One arch void cut all the way through the spandrel.
    const a=new T.Shape().moveTo(-step/2,0)
    a.lineTo(-r,0);a.absellipse(0,0,r,h,PI,0,true)
    a.lineTo(step/2,0);a.lineTo(step/2,2.601);a.lineTo(-step/2,2.601);a.closePath()
    f.solid(u,y+archLine,2.941,new T.ExtrudeGeometry(a,{depth:.601,curveSegments:16,bevelEnabled:false}),pale)
    arch(f,u,y+archLine,3.544,r,h,.132,.097,pale)
    arch(f,u,y+archLine,3.541,r+.159,h+.159,.052,.131,stone)
    for(let j=0;j<15;j++){
      const t0=(j+.5)/15*PI
      const at=(p,b)=>{
        const t=t0+(p-.5)*.156
        return [(r-.008)*cos(t),(h-.008)*sin(t),.286-.466*b]
      }
      patch(f,u,y+archLine,3.198,leaf,3,1,at)
    }
    // Paired shallow cylindrical ribs and a recessed panel ceiling between
    // them. A separate centre flower sits above the open pedestrian lane.
    const g=new T.CylinderGeometry(1,1,2.683,24,1,true,-PI/2,PI).rotateX(-PI/2)
    g.scale(r+.036,h+.041,1)
    f.solid(u,y+archLine,1.659,g,pale)
    for(const s of sides){
      arch(f,u,y+archLine,s===1?.358:2.64,r-.032,h-.032,.095,.267,pale)
      // Greek-key bands at the edges of a sloping panel, each tessera with
      // its own local image coordinates to maintain the repeating pattern.
      for(let j=0;j<7;j++){
        patch(f,u,y+archLine,s<0?.471:2.756,fret,4,1,(p,b)=>{
          const t=(j+p)/7*PI
          return [(r-.058)*cos(t),(h-.055)*sin(t),.114-b*.228]
        })
      }
    }
    // The sculpted boss has its own circular rim and sits below the vault.
    // Map its actual flower without the surrounding square of ceiling.
    const rose=new T.CircleGeometry(.44,36).rotateX(PI/2)
    const uv=rose.attributes.uv
    for(let k=0;k<uv.count;k++){
      uv.setXY(k,(490+uv.getX(k)*88)/1120,1-(403-uv.getY(k)*84)/793)
    }
    f.column(u,y+7.65,1.552,.475,.456,.146,pale,36)
    f.solid(u,y+7.571,1.552,rose,'lib-vault')
    f.solid(u,y+7.569,1.552,new T.TorusGeometry(.447,.027,6,36).rotateX(PI/2),pale)
    // The long arcade is divided by lateral arches springing from the
    // inside of the piers. Their bases stop clear of the pedestrian lane.
    for(const s of sides){
      const x=u+s*(step/2-.55)
      const rib=new T.Shape().moveTo(-1.546,0)
      rib.absellipse(0,0,1.546,1.604,PI,0,true)
      rib.lineTo(1.546,2.74);rib.lineTo(-1.546,2.74);rib.closePath()
      const geom=new T.ExtrudeGeometry(rib,{depth:1.101,curveSegments:13,bevelEnabled:false})
      f.solid(x-.5505,y+5.182,1.639,geom.rotateY(PI/2),pale)
      for(let j=0;j<9;j++){
        patch(f,x,y+5.182,1.639,leaf,1,4,(p,b)=>{
          const t=(j+.15+b*.7)*PI/9
          return [(p-.5)*.393,1.592*sin(t),1.535*cos(t)]
        })
      }
      for(const offset of [-.431,.431]){
        for(let j=0;j<5;j++){
          patch(f,x+offset,y+5.182,1.639,fret,4,1,(p,b)=>{
            const t=(j+p)*PI/5
            return [(b-.5)*.175,1.582*sin(t),1.529*cos(t)]
          })
        }
      }
    }
    lantern(f,u,y,3.229)
    if(!i)doorway(w,f,u,y)
    else {
      // A recessed green casement between the arch springers, and the
      // smaller ground-level opening behind the open arcade.
      const b=1.547
      box(u,y+2.603,.043,3.696,5.179,.111,pale)
      box(u,y+2.057,.136,1.986,3.816,.127,0x403a31)
      for(let n=0;n<22;n++)box(u,y+.183+n*.154,.212,1.919,.143,.039,0x594d3e)
      frame(f,u,y+.118,.174,2.066,3.893,.142,.273,pale)
      for(const s of sides){
        box(u+s*1.783,y+2.769,.111,.137,5.587,.217,pale)
        box(u+s*1.462,y+2.798,.127,.057,5.257,.137,stone)
      }
      surface(f,portico,u,y+4.654,.154,b,1.939)
      frame(f,u,y+4.655,.171,b+.186,2.044,.126,.239,pale)
      box(u,y+5.617,.184,.076,1.94,.069,verdigris)
      arch(f,u,y+6.733,.121,.851,.321,.142,.195,pale)
      surface(f,lattice,u,y+4.577,.237,b,.453)
      for(const v of [4.569,5.055])box(u,y+v,.301,1.849,.038,.069,iron)
      for(let n=-3;n<=3;n++)
        f.solid(u+n*.225,y+4.801,.259,new T.TorusGeometry(.112,.012,4,12).scale(.941,1.985,1),iron)
    }
  }
  for(let j=0;j<6;j++){
    const x=c+(j-2.5)*step,end=j===0||j===5
    const z=3.217,b=end?1.824:2.166
    box(x,y+2.683,z,b,5.478,.637,pale)
    box(x,y+.561,z,b+.16,1.169,.846,pale)
    box(x,y+1.198,z,b+.197,.111,.913,stone)
    box(x,y+5.401,z,b+.259,.164,.891,pale)
    box(x,y+5.291,z,b+.143,.093,.786,stone)
    box(x,y+2.674,.114,b*.837,5.426,.278,pale)
    w.block(...f.at(x,z),b+.164,.879,f.yaw)
    for(const s of sides){
      if(end&&Math.sign(x-c)===s)continue
      const a=x+s*.531
      box(a,y+.813,3.492,.84,1.672,.83,stone)
      box(a,y+1.707,3.492,.867,.131,.857,pale)
      f.column(a,y+4.831,3.527,.298,.362,5.986,pale,16)
      for(const [v,p,q,t] of [[1.831,.35,.391,.108],[1.923,.358,.323,.097],[7.744,.356,.296,.147],[7.841,.381,.371,.058]])
        f.column(a,y+v,3.527,p,q,t,pale,16)
      box(a,y+7.913,3.535,.787,.107,.77,pale)
    }
    w.block(...f.at(x,3.663),b,.58,f.yaw)
  }
  for(const s of sides){
    const x=c+s*3.009
    box(x,y+.797,4.421,2.196,1.642,1.347,stone)
    box(x,y+1.648,4.421,2.223,.151,1.379,pale)
    for(const t of sides){
      const a=x+t*.555
      box(a,y+1.792,4.522,1.046,.146,1.13,pale)
      f.column(a,y+4.916,4.526,.377,.462,5.98,pale,20)
      for(const [v,p,q,h] of [[1.918,.443,.503,.112],[2.031,.466,.414,.11],
        [7.816,.426,.373,.109],[7.936,.491,.416,.132]])
        f.column(a,y+v,4.526,p,q,h,pale,20)
      box(a,y+8.063,4.526,1.011,.149,1.009,pale)
    }
    w.block(...f.at(x,4.421),2.23,1.388,f.yaw)
  }
  // This is the structural lintel and the white balustrade above the four
  // round columns. The narrow inset sign is sampled word for word.
  mould(f,c,y,3.49,8.461,1.575,[[8.207,.146,.177],[8.614,.708,.045,stone],[9.068,.204,.246],[9.22,.133,.354]])
  surface(f,square([613,1087,778,1087,777,1107,613,1107]),c,y+8.354,5.128,5.111,.556)
  frame(f,c,y+8.341,5.139,5.186,.567,.043,.091,pale)
  for(const s of sides){
    for(const k of [2.711,3.917])box(c+k*s,y+9.884,5.012,.498,1.139,.554,pale)
    balusters(f,c+s*3.318,y+9.426,5.012,.844,2,.846)
    box(c+s*3.912,y+10.385,4.274,.473,.178,1.669,pale)
    for(let i=0;i<4;i++)profile(f,c+s*3.923,y+9.396,3.633+i*.321,
      [[.098,0],[.061,.104],[.122,.262],[.048,.697],[.087,.898]],pale,8)
  }
  balusters(f,c,y+9.426,5.012,5.084,11,.846)
  box(c,y+10.426,5.009,8.428,.158,.611,pale)
}

function upper(w,f,c,y,top){
  const {box,L}=f
  const plane=3.529
  box(c,(top+y+8.358)/2,plane/2,L,top-y-8.358,plane,stone)
  for(const [v,b,d] of [[8.083,.141,.283],[8.246,.115,.176],[9.319,.151,.193],[9.478,.105,.288],[11.077,.082,.217],
    [11.152,.067,.286],[18.481,.086,.163],[18.643,.183,.139],[18.818,.105,.213]])
    box(c,y+v,plane+.023,L+.088,b,d*2,pale)
  for(const i of [-2,-1,1,2]){
    const u=c+i*step,b=y+11.233,p=3.632
    // Fluted vertical drops, a carved swag, dark paired shutters and a
    // shallow triangular cap on each of the four outer openings.
    box(u,b+1.516,3.576,1.806,3.12,.094,0x353830)
    surface(f,panel,u,b,p,1.579,3.011)
    frame(f,u,b,p+.043,1.617,3.033,.069,.141,verdigris)
    box(u,b+1.502,p+.061,.065,3.057,.066,verdigris)
    for(const v of [.941,1.981,2.376])box(u,b+v,p+.065,1.581,.04,.046,verdigris)
    frame(f,u,b,3.647,1.957,3.294,.191,.269,pale)
    for(const s of sides){
      const x=u+s*1.134
      box(x,b+1.563,3.655,.172,3.12,.192,pale)
      surface(f,queen([157,457,176,455,166,582,148,581]),x,b+.089,3.766,.159,2.946)
      box(x,b+3.102,3.796,.254,.21,.271,pale)
      box(x,b+3.694,3.811,.289,.212,.396,pale)
    }
    surface(f,swag,u,b+3.274,3.715,2.109,.412)
    box(u,b+3.784,3.766,2.919,.149,.471,pale)
    pediment(f,u,b+3.872,3.578,3.229,.703,.331)
    // The high oval has its own small pane grid and a projecting bead.
    const h=y+17.134
    cylinderFace(f,u,h,3.678,.892,oculus)
    for(const [a,t,d,m] of [[1.034,.131,3.642,pale],[.906,.057,3.739,pale],[.855,.033,3.739,stone]])
      f.solid(u,h,d,new T.TorusGeometry(a,t,6,32).scale(.916,1.079,1),m)
    for(let j=0;j<30;j++){
      const a=2*PI*j/30
      f.ball(u+.915*cos(a),h+1.079*sin(a),3.772,.043,.051,.039,pale,5)
    }
    for(const j of [-1,0,1]){
      box(u+j*.328,h,3.698,.047,1.689-Math.abs(j)*.169,.056,verdigris)
      box(u,h+j*.353,3.698,1.542-Math.abs(j)*.179,.047,.055,verdigris)
    }
    box(u,y+10.979,3.688,2.661,.164,.402,pale)
    for(const s of sides){
      box(u+s*.876,y+10.741,3.685,.382,.341,.273,stone)
      f.ball(u+s*.876,y+10.622,3.773,.131,.132,.083,pale,7)
    }
  }
  for(const s of sides){
    for(const [a,b] of [[3.339,1.235],[4.527,1.073],[9.302,1.092],[11.116,1.093],[16.123,.987],[17.242,.897]]){
      const u=c+s*a
      box(u,y+14.874,3.629,b*.778,6.238,.268,pale)
      for(const [v,h,d] of [[11.276,.281,.294],[11.538,.188,.243],[11.716,.108,.337]])
        box(u,y+v,3.726,b,h,d,pale)
      ionic(f,u,y+18.093,3.742,b)
    }
    for(const a of [4.032,10.202,16.867]){
      const u=c+s*a,width=a===10.202?2.953:2.161
      // Only the carved cloth projects from the limestone. Follow its
      // sag in both the photograph and the mesh, leaving the wall bare.
      for(const t of sides){
        const g=new T.PlaneGeometry(1,1,13,5)
        const {position:p,uv}=g.attributes
        for(let j=0;j<p.count;j++){
          const l=uv.getX(j),b=1-uv.getY(j),drop=1-(1-l)**3
          p.setXYZ(j,t*(1-l)*width*.482,-.548*drop-.326*b,.044+.116*sin(PI*b)*(.78+.22*drop))
          uv.setXY(j,(295+50*l)/1200,1-(614+25*drop+b*(12+4*drop))/1600)
        }
        g.computeVertexNormals()
        f.solid(u,y+10.96,3.534,g,'lib-victoria')
        box(u+t*width*.481,y+10.866,3.645,.137,.214,.217,pale)
      }
      f.ball(u,y+10.281,3.684,.084,.138,.076,pale,7)
    }
  }
  // A central two-deep loggia with an arched head, four Ionic columns and
  // bowed swags suspended from the keystone. Its lower rail belongs to the
  // projected balcony lintel rather than the upper window plane.
  const b=y+10.085
  box(c,b+2.404,3.566,3.884,4.79,.069,stone)
  surface(f,square([672,912,722,912,723,1008,672,1008]),c,b+.102,3.675,1.714,4.244)
  frame(f,c,b+.09,3.737,1.919,4.273,.152,.166,pale)
  for(const s of sides){
    for(const [a,z,h] of [[1.397,3.948,5.141],[2.075,4.151,5.343]]){
      const x=c+s*a
      f.column(x,b+h/2,z,.192,.245,h,pale,16)
      for(const v of [.094,.214,h-.286])f.column(x,b+v,z,.273,.293,.103,pale,14)
      ionic(f,x,b+h-.067,z,.785)
    }
  }
  arch(f,c,b+5.479,3.644,2.041,1.768,.336,.497,pale)
  arch(f,c,b+5.471,3.756,1.769,1.36,.155,.279,stone)
  surface(f,square([651,834,738,834,737,885,652,886]),c,b+4.712,3.776,3.091,1.763)
  box(c,b+5.007,3.833,3.371,.16,.299,pale)
  box(c,b+6.277,3.928,.374,.594,.34,pale)
  for(const s of sides){
    const curve=new T.QuadraticBezierCurve3(v3(c,y+16.302,3.976),v3(c+s*.84,y+15.111,3.939),v3(c+s*1.642,y+15.863,3.938))
    f.solid(0,0,0,new T.TubeGeometry(curve,14,.052,6,false),pale)
  }
  for(const [v,h,d] of [[-1.013,.163,.191],[-.846,.113,.267],[-.707,.111,.35],[-.336,.132,.601],[-.21,.112,.696],[-.063,.201,.815]]){
    box(c,top+v,plane+d/2,L+d*.468,h,d+.058,pale)
    box(c,top+v,plane+d/2+.221,8.071+d*.577,h,d+.097,pale)
  }
  const n=66
  for(let j=0;j<n;j++){
    const x=L*(j+.5)/n,z=Math.abs(x-c)<4.1?4.187:3.961
    box(x,top-.521,z,.212,.209,.372,pale)
    box(x,top-.617,z-.058,.169,.121,.254,stone)
  }
  for(const s of sides){
    for(const x of [4.96,11.701,17.057]){
      box(c+x*s,top+.636,3.721,1.708,1.251,.444,pale)
      frame(f,c+s*x,top+.171,3.984,1.432,.806,.061,.099,pale)
    }
    balusters(f,c+s*8.321,top+.157,3.743,5.158,13,.844)
    balusters(f,c+s*14.397,top+.157,3.743,3.743,9,.844)
    box(c+s*11.169,top+1.298,3.739,13.66,.104,.561,pale)
  }
  box(c,top+.673,3.659,8.381,1.353,.719,stone)
  box(c,top+1.362,3.718,8.416,.122,.853,pale)
  box(c,top+1.785,3.798,2.201,.942,.808,stone)
  box(c,top+2.284,3.834,2.431,.151,.912,pale)
  surface(f,queen([505,71,630,72,626,109,512,109]),c,top+1.643,4.212,2.056,.56)
  pediment(f,c,top+.03,3.914,9.103,1.491,.446)
  for(const s of sides)for(let j=0;j<10;j++)
    box(c+s*(.191+j*.452),top+1.368-j*.147,4.446,.196,.112,.202,pale)
  const map=w.scene.getObjectByName('Maltese flag')?.material.map
  f.column(c,top+5.479,3.743,.037,.061,6.485,0xb7aa96,10)
  if(map){
    const g=new T.PlaneGeometry(2.184,1.484,18,8)
    const flag=new T.Mesh(g,new T.MeshLambertMaterial({map,side:T.DoubleSide}))
    const [x,z]=f.at(c,3.743)
    flag.position.set(x,top+8.601,z);flag.rotation.y=f.yaw
    flag.name='National Library • flag'
    const {position,uv}=g.attributes
    const animate=t=>{
      for(let i=0;i<position.count;i++){
        const a=uv.getX(i),b=uv.getY(i)-1,v=t*3.313-a*6.3+b*.71
        position.setXYZ(i,-2.071*a,1.363*b-.22*a*a+.061*a*sin(v),(.163*sin(v)+.064*cos(v*2.37))*sqrt(a))
      }
      position.needsUpdate=true;g.computeVertexNormals()
    }
    animate(0);g.boundingSphere=new T.Sphere(v3(-1,-.74,0),1.71)
    w.scene.add(flag);w.tick(animate)
  }
}

export function bibliotheca(w,f,top){
  const c=f.L/2,y=f.grade(c)
  arcade(w,f,y,c)
  upper(w,f,c,y,top)
  for(const x of [485.41,492.61])for(const z of [17.48,32.29])globeStand(w,x,z)
  victoria(w,f)
}

// Giuseppe Valenti's seated monument. Closed cross sections describe the
// stone volumes, measured at changes of contour in the 2025 photograph.
// The front semicircle uses that camera's coordinates. The reverse has a
// separately modelled chair, carved drapery, veil, and Maltese shield.
function victoria(w,f){
  const x=489.01,z=27.13,y=w.ground(x,z),[x0,z0]=f.at(0)
  const photo=w.mats['lib-victoria']
  if(photo){
    photo.emissiveMap=photo.map
    photo.emissive.set(0xfff7e9)
    photo.emissiveIntensity=.12
  }
  const c=(x-x0)*f.tx+(z-z0)*f.tz,d=-(x-x0)*f.tz+(z-z0)*f.tx
  const marble=0xc6beb5,shadow=0xa09990,grey=0x938f89,bronze=0x41463f
  const stonework=(a,v,b,width,h,depth,m,rz=0,rx=0)=>f.box(c+a,y+v,d+b,width,h,depth,m,rz,rx)
  const ball=(a,v,b,rx,ry,rz,m=marble,n=10)=>f.ball(c+a,y+v,d+b,rx,ry,rz,m,n)
  const set=(a,v,b,g,m=marble)=>f.solid(c+a,y+v,d+b,g,m)
  for(const [h,H,b,m] of [[.033,.198,4.628,grey],[.199,.166,3.987,0xaca69e],[.357,.151,3.297,grey],
    [.682,.518,2.511,0xa59e97],[.973,.106,2.475,marble],[1.078,.113,2.353,marble],
    [1.209,.166,2.154,marble],[1.317,.073,2.018,marble],[1.859,1.043,1.923,marble],
    [2.423,.087,1.987,marble],[2.535,.149,1.907,marble],[2.667,.121,2.045,marble],
    [2.767,.099,2.213,shadow],[2.896,.176,2.332,marble],[3.017,.073,2.404,marble],
    [3.099,.101,1.867,marble],[3.181,.069,1.651,marble],[3.297,.179,1.547,marble]]){
    stonework(0,h,0,b,H,b,m)
    if(H>.096&&h>1.02&&h!==1.859){
      const q=queen([173,1444,1037,1435,1095,1480,126,1495])
      for(const s of sides){
        patch(f,c,y+h,d,q,4,1,(a,t)=>[(a-.5)*b,H*(.5-t),s*(b/2+.003)])
        patch(f,c,y+h,d,q,4,1,(a,t)=>[s*(b/2+.003),H*(.5-t),(a-.5)*b])
      }
    }
  }
  const slab=queen([233,975,986,970,1026,1391,204,1401])
  surface(f,slab,c,y+1.343,d+.969,1.904,1.047)
  // Its cast bronze lion, unicorn and crown sit above a shallow stone
  // panel. Separate relief keeps the outline visible from an angle.
  patch(f,c,y+1.876,d+.973,queen([396,971,834,971,835,1380,396,1380]),22,22,(p,b)=>{
    const a=(p-.5)*2,t=(.5-b)*2
    return [a*.531,t*.504,.003+.09*Math.pow(Math.max(0,(1-a*a)*(1-t*t)),2)]
  })
  for(const s of sides){
    const a=.972*s
    for(const v of [1.546,2.172])stonework(a,v,0,.042,.057,1.538,shadow)
    for(const b of [-.757,.757])stonework(a,1.856,b,.046,.653,.044,shadow)
  }
  for(const v of [1.553,2.161])stonework(0,v,-.969,1.51,.044,.038,shadow)
  const rearShield=new T.Shape()
  rearShield.moveTo(-.255,.271);rearShield.lineTo(.255,.271)
  rearShield.bezierCurveTo(.255,-.112,.23,-.231,0,-.331)
  rearShield.bezierCurveTo(-.23,-.231,-.255,-.112,-.255,.271)
  set(0,1.862,-1.035,new T.ExtrudeGeometry(rearShield,{depth:.079,bevelEnabled:false}),bronze)
  for(const s of sides)for(let i=0;i<11;i++){
    const t=i/10*2.44
    ball(s*(.079+.298*sin(t)),1.852-.401*cos(t),-1.033,.047,.071,.036,bronze,6)
    stonework(s*(.086+.317*sin(t)),1.849-.398*cos(t),-1.051,.042,.134,.04,bronze,s*(.556+t))
  }
  stonework(0,2.196,-1.052,.345,.097,.074,bronze)
  for(let i=-2;i<=2;i++)ball(i*.073,2.29-.018*Math.abs(i),-1.045,.033,.074,.033,bronze)
  // A compact tilted information plaque just beyond the right step.
  stonework(2.522,.59,.267,.088,1.162,.09,0x544236)
  stonework(2.522,.055,.267,.332,.112,.437,0x544236)
  stonework(2.522,1.133,.267,.548,.061,.442,0x544236,0,.576)
  stonework(2.522,1.169,.291,.454,.013,.36,0xae8a5f,0,.576)
  w.block(x,z,4.613,4.613,f.yaw)
  w.block(...f.at(c+2.522,d+.267),.532,.43,f.yaw)

  const px=.00464,py=.0049
  const X=a=>(a-584)*px,Y=b=>3.395+(606-b)*py
  function body(rows,n=26,fold=0){
    const geo=new T.PlaneGeometry(1,1,n,rows.length-1)
    const {position:p,uv}=geo.attributes
    const back=geo.clone(),bp=back.attributes.position
    for(let j=0;j<rows.length;j++){
      const [b,l,r,edge,front,rear]=rows[j]
      for(let i=0;i<=n;i++){
        const a=(i/n-.5)*PI,x=(l+r)/2+sin(a)*(r-l)/2
        const ripple=fold*(sin(a*11+j*.52)+.46*sin(a*19-j*.24))
        const k=j*(n+1)+i
        p.setXYZ(k,X(x),Y(b),edge+(front-edge+ripple)*cos(a))
        bp.setXYZ(j*(n+1)+n-i,X(x),Y(b),edge+(rear-edge+ripple)*cos(a))
        uv.setXY(k,x/1200,1-b/1600)
      }
    }
    geo.computeVertexNormals();back.computeVertexNormals()
    set(0,0,0,geo,'lib-victoria');set(0,0,0,back,marble)
  }
  // The seated knees break the line of the gown, which spills obliquely
  // across the cushion. Rows are read from the crown down, in image pixels.
  body([[300,561,586,-.195,-.111,-.241],[311,530,612,-.185,-.013,-.293],
    [319,498,639,-.2,.024,-.337],[337,493,660,-.202,.049,-.378],
    [358,506,652,-.195,.055,-.382],[380,518,635,-.169,.024,-.353],
    [401,520,630,-.13,.019,-.39],[423,504,645,-.115,.123,-.435],
    [443,476,682,-.115,.316,-.423]],24,.012)
  body([[398,560,607,.015,.138,-.353],[411,510,647,.044,.29,-.412],
    [427,473,659,.053,.436,-.448],[445,468,674,.061,.485,-.452],
    [475,463,687,.035,.49,-.473],[501,452,699,.031,.527,-.49],
    [534,449,711,.052,.617,-.536],[567,441,721,.079,.713,-.564],
    [595,426,744,.064,.746,-.59],[608,431,750,.078,.743,-.588]],32,.043)
  // A subtle head turn and flowing veil are part of the sculpture itself.
  body([[199,555,569,-.243,-.223,-.277],[204,552,574,-.245,-.188,-.294],
    [212,542,581,-.243,-.166,-.311],[225,542,586,-.243,-.143,-.347],
    [234,539,596,-.227,-.108,-.371],[246,536,603,-.208,-.087,-.383],
    [251,535,607,-.203,-.076,-.385],[259,535,611,-.208,-.055,-.376],
    [266,539,605,-.209,-.076,-.368],[274,540,604,-.201,-.082,-.359],
    [284,546,601,-.186,-.077,-.336],[292,547,594,-.186,-.094,-.327],
    [299,548,589,-.188,-.107,-.316],[313,546,588,-.188,-.104,-.318]],20)
  ball(-.078,Y(268),-.349,.177,.207,.118,shadow,12)
  ball(-.049,Y(304),-.215,.113,.114,.102,marble,10)
  for(let i=-4;i<=4;i++){
    const a=i*.048
    ball(a-.063,Y(320)-.019*Math.abs(i),-.414+.028*Math.abs(i),.057,.195,.065,marble,7)
  }
  for(let i=0;i<8;i++){
    const a=i*PI/4
    ball(X(562)+.085*cos(a),Y(212),-.237+.079*sin(a),.016,.031,.016,shadow,6)
  }
  ball(X(563),Y(202),-.232,.034,.038,.032,marble)
  // The raised left forearm projects out from the throne. The right hand
  // rests on the sceptre. Hands and the finger tips are separate volumes.
  const limb=(a,b,r1,r2,m)=>{
    const v=b.clone().sub(a),at=b.clone().lerp(a,.5)
    const g=new T.CylinderGeometry(r2,r1,v.length(),12,1,false)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(v3(0,1,0),v.normalize()))
    set(at.x,at.y,at.z,g,m)
  }
  // Surface coordinates follow the individual draped sleeves and forearms.
  // Volume remains visible when circling round towards the back of the chair.
  for(const [a,b,r,q,crop] of [
    [[-.331,Y(337),-.187],[-.495,Y(393),.012],.14,.121,[466,355,487,325,530,341,502,398]],
    [[-.498,Y(396),.016],[-.27,Y(397),.326],.101,.069,[476,385,483,419,539,418,546,391]],
    [[.243,Y(337),-.194],[.427,Y(401),-.061],.139,.147,[604,354,639,333,686,395,664,422]],
    [[.423,Y(399),-.045],[.81,Y(391),.342],.098,.061,[692,392,701,422,754,404,745,387]]]){
    const av=v3(...a),bv=v3(...b),axis=bv.clone().sub(av).normalize()
    const right=axis.clone().cross(v3(0,0,1)).normalize(),front=right.clone().cross(axis)
    patch(f,c,y,d,queen(crop),12,6,(p,t)=>{
      const z=(p-.5)*2*PI,rad=(r+(q-r)*t)*(.935+.077*sin(t*PI)+.043*sin(t*14))
      return av.clone().lerp(bv,t).addScaledVector(right,sin(z)*rad).addScaledVector(front,cos(z)*rad).toArray()
    })
    ball(...b,q*.945,q*.945,q*.945,shadow)
  }
  ball(-.24,Y(399),.33,.121,.066,.096)
  ball(.88,Y(389),.387,.098,.054,.086,shadow)
  for(let j=0;j<4;j++){
    const a=j*.033
    limb(v3(.912,Y(388)-a*.391,.364+a),v3(1.016-.015*j,Y(384)-a*.815,.442+a),.019,.012,shadow)
    limb(v3(-.258+a,Y(393),.361),v3(-.258+a,Y(407),.433),.021,.013,marble)
  }
  limb(v3(.862,Y(387),.421),v3(.885,Y(403),.482),.026,.016,marble)
  limb(v3(-.57,Y(377),.239),v3(.062,Y(417),.487),.019,.035,shadow)
  for(let j=0;j<6;j++)ball(-.136+.035*j,Y(405+j*2),.412+j*.012,.038,.044,.042,marble,7)
  ball(.058,Y(416),.487,.048,.046,.049,shadow)
  for(const s of sides){
    const a=s*.486
    stonework(a,Y(448),-.033,.097,.094,.717,marble)
    stonework(a,Y(509),.224,.092,.569,.107,marble)
    stonework(a,Y(437),-.459,.108,.942,.158,marble)
    for(let j=0;j<4;j++)
      ball(a+s*.012*j,Y(435)-j*.022,-.096+.064*j,.052,.175,.066,marble,7)
    set(a,Y(382),-.458,new T.TorusGeometry(.067,.023,5,16).rotateY(PI),marble)
  }
  stonework(0,Y(404),-.494,1.025,.165,.149,marble)
  stonework(0,Y(525),-.342,1.147,.151,.639,marble)
  for(let j=-6;j<=6;j++)
    ball(j*.082,Y(554),-.631,.036,.105,.038,marble,6)
  for(let j=0;j<3;j++){
    const path=new T.QuadraticBezierCurve3(v3(-.463,Y(419+j*7),-.499),v3(0,Y(553+j*7),-.694),v3(.463,Y(419+j*7),-.499))
    set(0,0,0,new T.TubeGeometry(path,14,.037,6,false),marble)
  }
  // Seat cushion, diagonal fringe and overlapping tassels hide the hard
  // join between the pedestal and the drapery in the photograph.
  ball(.212,Y(604),.634,.581,.151,.283,marble,14)
  patch(f,c,y,d,queen([545,569,865,619,885,738,538,626]),18,6,(a,b)=>
    [X(542+338*a),Y(570+52*a+73*b+27*a*b),.897+.081*sin(PI*a)+.027*sin(3*PI*b)])
  for(let j=0;j<24;j++){
    const t=j/23
    const a=X(544+333*t),v=Y(619+75*t),b=.906+.073*sin(t*PI)
    limb(v3(a,v,b),v3(a+.029,v-.101-.019*cos(j*3.13),b+.053),.021,.015,marble)
  }
}
