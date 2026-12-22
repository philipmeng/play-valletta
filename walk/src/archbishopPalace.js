import * as T from 'three'
import {sheet} from './republic.js'

// Triq l-Arċisqof, Valletta. The galleries in the approach photograph are
// across the street. See planning/archbishop-palace.md for the photo survey.
const P='ap-portico', C='ap-crossing', R='ap-rise'
const stone='stone',pale='light',ash='dark',iron=0x33312e,shadow=0x292722
const pine=0x1e3933,leaf=0x2c4641,slate=0x383d3d,lead=0x575757,woodDoor=0x473529,sides=[-1,1]
const mid=(x,y,t)=>x+(y-x)*t,vec=(x,y,z)=>new T.Vector3(x,y,z)

// The first two surveys use 960 px previews, the reverse one 1280 px.
// Preserve the full photographic originals. Only the UVs change.
function patches(w,f){
  const draw=sheet(w,f)
  return (ref,pts,...args)=>{
    const scale=ref===P?[1,960/1707]:ref===C?[1,.75]:[.75,960/1707]
    draw(ref,pts.map((n,i)=>n*scale[i%2]),...args)
  }
}
function outline(f,u,y,d,points,depth,m){
  const shape=new T.Shape(points.map(([a,b])=>new T.Vector2(a,b)))
  f.solid(u,y,d,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}),m)
}
function line(f,a,b,r,m){
  const p=vec(...a),q=vec(...b),v=q.clone().sub(p),c=p.lerp(q,.5)
  const g=new T.CylinderGeometry(r,r,v.length(),7)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(vec(0,1,0),v.normalize()))
  f.solid(c.x,c.y,c.z,g,m)
}
function bend(f,pts,r,m,n=14){
  const path=new T.CatmullRomCurve3(pts.map(p=>vec(...p)))
  f.solid(0,0,0,new T.TubeGeometry(path,n,r,5,false),m)
}
function ledge(f,u,h,d,b,scale=1,reach=.43){
  for(const [y,v,z,t,m] of [[-.151,.091,.6,0,stone],[-.057,.107,.78,.054,pale],[.031,.061,1,.128,pale],[.09,.059,.946,.096,stone]])
    f.box(u,h+y*scale,d+reach*z/2-.043,b+t*scale,v*scale,reach*z,m)
}
// A segmental hood from the actual arch profile. Its returns have solid depth.
function hood(f,u,y,d,width,rise,border,depth,m){
  const pts=[]
  for(const s of [1,-1])for(let i=0;i<=16;i++){
    const t=s*(i/8-1)
    pts.push([t*width*.5,rise*(1-t*t)+(s>0?border:0)])
  }
  outline(f,u,y,d,pts,depth,m)
}
function bracket(f,u,y,d,span,h,width,m){
  // Profile in the vertical plane normal to the façade.
  const section=new T.Shape()
  section.moveTo(0,0);section.lineTo(span,0);section.lineTo(span,-h*.18)
  section.bezierCurveTo(span*.98,-h*.51,span*.38,-h*.44,span*.28,-h*.85)
  section.lineTo(span*.28,-h);section.lineTo(0,-h);section.closePath()
  const g=new T.ExtrudeGeometry(section,{depth:width,bevelEnabled:false,curveSegments:6})
  f.solid(u+width/2,y,d,g.rotateY(-Math.PI/2),m)
}

// The roof changes height in three steps towards the harbour. Interpolating
// the four lot corners keeps the narrow side lane open over its entire run.
function shell(w,ring,f){
  const a=f.L/2,span=f.L
  function at(u,v){
    const t=u/span,k=v/53.08
    return [0,1].map(i=>mid(mid(ring[3][i],ring[0][i],t),mid(ring[2][i],ring[1][i],t),k))
  }
  function mass(l,r,start,end,roof,cut=false){
    const row=[[l,start],[r,start],[r,end],[l,end]]
    if(cut)row.splice(1,0,[a-1.777,0],[a-1.777,.597],[a+1.777,.597],[a+1.777,0])
    const [ox,oz]=at(l,start)
    const path=new T.Shape(row.map(([u,v])=>{const [x,z]=at(u,v);return new T.Vector2(x-ox,oz-z)}))
    const g=new T.ExtrudeGeometry(path,{depth:roof+33,bevelEnabled:false}).rotateX(-Math.PI/2)
    w.mesh(g,stone,ox,-33,oz)
  }
  mass(0,span,0,8.82,3.42,true)
  mass(0,span,8.82,15.78,1.394)
  mass(0,span,15.78,18.13,-1.55)
  mass(0,8.42,18.13,35.14,-3.54)
  mass(span-9.9,span,18.13,35.14,-1.55)
  mass(0,span,35.14,45.28,-2.82)
  mass(0,span,45.28,50.81,-3.47)
  mass(0,span,50.81,53.08,-10.84)
  mass(8.42,span-9.9,18.13,35.14,-18.57)
  const h=f.grade(a)+5.86
  f.box(a,(3.42+h)/2,-.294,3.572,3.42-h,.611,stone)
}

// Two windows each side of the portico. The sills are level despite the
// falling grade. Each diagonal bar is clipped to the rectangle in 3D.
function grille(f,u,y,d,b,h){
  const pitch=.39,k=1.375
  for(const s of sides)for(let i=-8;i<=8;i++){
    const z=i*pitch,lo=Math.max(-b/2,(-h/2-z)/k),hi=Math.min(b/2,(h/2-z)/k)
    if(hi-lo<.06)continue
    const c=(lo+hi)/2
    f.box(u+s*c,y+h/2+k*c+z,d+s*.012,(hi-lo)*Math.hypot(1,k),.028,.026,iron,s*Math.atan(k))
  }
}
function frontWindow(f,p,u,base){
  // The street climbs under the last window. Shorten the lower opening
  // there so the outer moulding clears a walker beside the stone wall.
  const {box}=f,low=Math.max(base+2.265,f.grade(u+1.24)+2.27,f.grade(u-1.24)+2.27)
  const b=1.885,h=base+5.3-low
  const vent=f.grade(u)+.121
  box(u,vent+.34,.03,1.763,.772,.094,ash)
  p(P,[674,1506,828,1541,834,1621,674,1580],u,vent,.089,1.607,.656,{gain:1.48})
  for(let j=-3;j<=3;j++)box(u+j*.211,vent+.336,.11,.03,.684,.027,iron)
  box(u,vent+.774,.076,1.902,.22,.193,pale)
  box(u,low+h/2,.044,b+.154,h+.128,.127,ash)
  p(P,[624,824,748,755,778,1084,653,1122],u,low,.116,b,h,{gain:1.14,sx:5,sy:6})
  for(const s of sides){
    box(u+s*(b/2+.079),low+h/2,.14,.164,h+.21,.296,stone)
    box(u+s*(b/2+.064),low+h-.127,.214,.221,.092,.373,pale)
    bracket(f,u+s*.853,low-.157,.073,.358,1.091,.273,stone)
  }
  ledge(f,u,low-.098,.054,b+.42,.835,.524)
  grille(f,u,low,.248,b,h)
  box(u,low+h+.07,.171,b+.46,.222,.372,pale)
  hood(f,u,low+h+.166,.033,b+.526,.442,.092,.456,stone)
  hood(f,u,low+h+.248,.027,b+.649,.47,.067,.511,pale)
  const sy=base+6.262
  box(u,sy+.743,.059,b+.267,1.846,.123,pale)
  p(P,[630,502,721,411,737,527,638,611],u,sy,.127,b,1.461,{gain:1.39})
  box(u,sy+.737,.15,.078,1.469,.073,slate)
  box(u,sy+1.005,.148,b,.041,.05,slate)
  for(const s of sides)box(u+s*(b/2+.058),sy+.74,.177,.151,1.622,.264,pale)
  ledge(f,u,sy+1.621,.06,2.359,.74,.327)
  const hi=base+10.424
  box(u,hi+1.835,.045,b+.462,3.981,.214,pale)
  p(P,[631,75,659,43,675,132,643,158],u,hi,.164,b,3.621,{gain:[.74,.814,.916],sx:3,sy:4})
  box(u,hi+1.825,.176,.052,3.639,.061,0xb39d78)
  for(let i=1;i<5;i++)box(u,hi+i*.722,.189,b,.041,.048,0xcab58f)
  for(const s of sides)box(u+s*(b/2+.09),hi+1.832,.182,.197,3.946,.299,pale)
  ledge(f,u,hi-.147,.062,2.443,1.14,.463)
  ledge(f,u,hi+3.807,.054,2.535,1.15,.445)
  outline(f,u,hi+3.883,.03,[[-1.271,0],[0,.634],[1.271,0]],.246,stone)
  for(const s of sides)box(u+s*.664,hi+4.239,.266,1.513,.147,.448,pale,-s*.467)
}

// True flutes around a tapered shaft. The shallow cuts remain visible at
// grazing angles from Old Mint Street and the Independence Square approach.
function shaft(f,u,y,d,r,h){
  const xyz=[],idx=[],N=24*5
  const rings=[[0,1.02,0],[.115,1,.71],[.395,1,1],[h-.19,.905,1],[h,.913,.15]]
  for(const [j,[v,k,a]] of rings.entries())for(let i=0;i<N;i++){
    const t=2*Math.PI*i/N,rad=r*k-.023*a*Math.sin(Math.PI*(i%5)/5)
    xyz.push(rad*Math.cos(t),v,rad*Math.sin(t))
    const n=i+j*N,q=(i+1)%N+j*N
    if(j)idx.push(n-N,n,q-N,q-N,n,q)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(idx);g.computeVertexNormals()
  f.solid(u,y,d,g,pale)
}
function ionic(f,p,x,base,d,r){
  const {box,column}=f,b=r*2.71,shade=0xa49477
  box(x,base+.516,d,b,1.758,b,ash)
  for(const [h,k,v,m] of [[.08,1.084,.18,ash],[1.331,1.036,.148,stone],[1.457,1.102,.106,pale]])
    box(x,base+h,d,k*b,v,k*b,m)
  for(const [t,k,q,v] of [[1.553,1.102,1.303,.111],[1.654,.986,1.088,.091],[1.722,1.047,1.088,.06],
      [6.628,.947,.916,.086],[6.722,1.051,1.004,.123],[6.875,1.159,1.02,.178],[7.066,1.292,1.169,.215]])
    column(x,base+t,d,r*k,r*q,v,pale,28)
  shaft(f,x,base+1.736,d,r,4.856)
  box(x,base+7.1,d,b*1.11,.245,b*1.067,stone)
  box(x,base+7.281,d,b*1.18,.149,b*1.12,pale)
  p(P,[364,803,454,815,450,858,366,846],x,base+6.848,d+b*.545,b*1.125,.385,{gain:1.55})
  for(const s of sides){
    const a=x+s*b*.405
    f.solid(a,base+6.987,d+b*.535,new T.CylinderGeometry(.175,.175,b*.96,14).rotateX(Math.PI/2).translate(0,0,-b*.443),stone)
    const pts=[]
    for(let i=0;i<=15;i++){
      const theta=i*.61,r=.182-i*.0103
      pts.push([a+s*r*Math.sin(theta),base+6.979+r*Math.cos(theta),d+b*.59])
    }
    bend(f,pts,.025,pale,19);f.ball(a,base+6.982,d+b*.598,.042,.042,.032,shade,7)
  }
  box(x,base+7.592,d,b*1.094,.503,b*1.108,stone)
  ledge(f,x,base+7.952,d-b*.57,b*1.31,1.312,b*1.32)
}

// Swept concave masonry, with separate horizontal fillets at the projecting
// imposts. A straight slab would occlude the niche from the crossing.
function entablature(f,x,y,b,depth,bow,t,m){
  const p=[[b/2,-.022],[-b/2,-.022]]
  for(let i=0;i<=20;i++){
    const a=i*.1-1
    p.push([a*b/2,depth+bow*a*a])
  }
  const shape=new T.Shape(p.map(([u,d])=>new T.Vector2(u,-d)))
  const g=new T.ExtrudeGeometry(shape,{depth:t,bevelEnabled:false}).rotateX(-Math.PI/2)
  f.solid(x,y,0,g,m)
}
function overhead(f,x,y,b,d,k){
  for(const [v,width,reach,h,m] of [[-.28,-.13,-.127,.13,stone],[-.146,-.03,-.04,.138,pale],[0,.174,.111,.107,stone],[.11,.262,.156,.078,pale]])
    entablature(f,x,y+v,b+width,d+reach,k,h,m)
}
function doorway(f,x,base){
  const {box}=f
  const radius=1.719,spring=base+4.19,low=base+.889
  box(x,(spring+low)*.5,-.498,3.475,spring-low,.19,shadow)
  const vault=[]
  for(let i=0;i<=24;i++)vault.push([radius*Math.cos(Math.PI*i/24),radius*Math.sin(Math.PI*i/24)])
  outline(f,x,spring,-.478,vault,.089,shadow)
  for(let i=0;i<15;i++){
    const start=i*Math.PI/15+.002,end=(i+1)*Math.PI/15-.002
    const frame=(a,k)=>[Math.cos(a)*k,Math.sin(a)*k]
    const r=radius+(i===7?.514:.343)
    outline(f,x,spring,-.395,[frame(start,radius),frame(start,r),frame(end,r),frame(end,radius)],i===7?1.056:.949,i===7?pale:stone)
  }
  for(const r of [radius+.028,radius+.315]){
    const pts=Array.from({length:21},(_,i)=>[x+r*Math.cos(i*Math.PI/20),spring+r*Math.sin(i*Math.PI/20),.562])
    bend(f,pts,.055,pale,24)
  }
  for(const s of sides){
    const a=x+s*.843
    box(a,low+1.715,-.359,1.671,3.471,.121,pine)
    for(let j=0;j<2;j++)for(const [h,b] of [[.538,.832],[1.65,1.14],[2.784,.867]]){
      const u=a+(j-.5)*.763
      box(u,low+h,-.28,.684,b,.076,leaf)
      box(u,low+h,-.23,.548,b-.136,.046,pine)
    }
    box(x+s*.051,low+1.726,-.209,.086,3.473,.101,leaf)
    box(x+s*1.869,base+2.545,.032,.306,3.297,1.049,stone)
    box(x+s*1.892,spring+.023,.07,.492,.213,1.163,pale)
    f.solid(x+s*.301,low+1.371,-.146,new T.TorusGeometry(.092,.018,5,15),0xa38751)
    f.ball(x+s*.301,low+1.455,-.147,.059,.067,.051,0xb0925b,7)
  }
  for(let i=1;i<=11;i++){
    const q=i*Math.PI/12
    line(f,[x,spring,-.254],[x+1.697*Math.cos(q),spring+1.697*Math.sin(q),-.254],.023,lead)
  }
  for(const r of [.532,1.033])f.solid(x,spring,-.231,new T.TorusGeometry(r,.034,5,20,Math.PI),lead)
  box(x,spring,-.224,3.428,.169,.119,leaf)
  // Five treads run between the newels. Keep the portico out of the
  // walking mesh including the downhill edge of the sloping street.
  for(let i=0;i<5;i++){
    const d=1.786-i*.342
    box(x,base+.177*(i+1)-.278,(d-.403)/2,3.712,.579,d+.403,stone)
    box(x,base+.177*(i+1),d-.065,3.727,.048,.176,pale)
  }
}

function faith(f,x,y,d){
  // Pleated belted robe with a forward knee, tiara, book, chalice and cross.
  const gown=0xd3bb92,fold=0xbfa47b,ivory=0xf2dbaf
  const shape=[[0,.412,.297,.018],[.189,.389,.322,.055],[.686,.37,.35,.057],[1.075,.284,.256,.026],
    [1.227,.232,.231,.036],[1.526,.342,.257,.067],[1.747,.379,.221,.043],[1.891,.159,.175,.037]]
  const rings=[],idx=[]
  for(const [j,[h,w,t,k]] of shape.entries())for(let i=0;i<32;i++){
    const a=i*Math.PI/16,b=1+.103*Math.cos(8*a+h*1.52),m=j*32+i,n=j*32+(i+1)%32
    rings.push(w*b*Math.cos(a)-h*.032,h,t*b*Math.sin(a)+k)
    if(j)idx.push(m-32,m,n-32,n-32,m,n)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(rings,3));g.setIndex(idx);g.computeVertexNormals()
  f.solid(x,y,d,g,pale)
  const pearl=(u,v,z,a,b,c,m=gown)=>f.ball(x+u,y+v,d+z,a,b,c,m,9)
  const cord=(p,r,m)=>bend(f,p.map(([u,v,z])=>[x+u,y+v,d+z]),r,m,10)
  for(let i=0;i<4;i++)cord([[.32,1.75-i*.122,.097],[.291,1.383-i*.157,.182],[-.123,1.039-i*.103,.32],[-.366,.93-i*.082,.197]],.048,ivory)
  for(const s of sides){
    pearl(.329*s,1.302,.1,.158,.416,.177)
    cord([[s*.29,1.652,.115],[s*.427,1.313,.236],[s*.412,s>0?1.688:1.395,.523]],.116,gown)
    pearl(s*.412,s>0?1.701:1.402,.543,.104,.088,.097,ivory)
    pearl(.139*s,.077,.259,.106,.073,.223,ivory)
  }
  pearl(-.038,1.995,.082,.189,.248,.211,ivory)
  pearl(-.041,1.967,.281,.038,.057,.058)
  for(const s of sides)pearl(-.041+s*.068,2.014,.273,.04,.015,.013,fold)
  f.column(x-.042,y+2.309,d+.077,.156,.226,.363,gown,16)
  pearl(-.042,2.49,.077,.16,.106,.164)
  for(let i=0;i<3;i++)f.column(x-.042,y+2.152+.141*i,d+.077,.236-i*.025,.239-i*.025,.039,ivory,16)
  for(let i=0;i<2;i++)f.box(x-.217+i*.274,y+1.345,d+.547,.271,.071,.377,pale,i===0?-.255:.255,-.247)
  f.column(x+.398,y+1.868,d+.55,.024,.053,.323,ivory)
  f.column(x+.398,y+2.06,d+.55,.12,.069,.154,ivory,12)
  pearl(.398,2.245,.55,.093,.114,.024,ivory)
  const arm=(a,b)=>line(f,[x+a[0],y+a[1],d+.606],[x+b[0],y+b[1],d+.606],.029,ivory)
  arm([-.23,.349],[-.652,2.341]);arm([-.994,1.897],[-.133,2.071])
}

function portico(w,f,p,base){
  const {box}=f,x=f.L/2
  doorway(f,x,base)
  w.block(...f.at(x,.938),5.907,1.941,f.yaw)
  for(const s of sides){
    const a=x+s*2.454,b=x+s*3.514
    box(a,base+3.797,.479,.962,7.839,.982,stone)
    box(b,base+3.841,.122,1.17,7.988,.313,pale)
    for(let i=0;i<8;i++)box(b+(i-3.5)*.114,base+4.148,.296,.066,4.932,.056,stone)
    ionic(f,p,a,base,1.389,.36)
    ionic(f,p,b,base,.531,.328)
    w.block(...f.at(b,.495),1.044,1.036,f.yaw)
    f.ball(a,base+8.523,1.348,.394,.411,.394,stone,14)
    f.column(a,base+8.17,1.348,.307,.266,.176,pale,14)
    // Recessed paired pilasters behind the two pinecone finials.
    for(const [u,d,k] of [[2.347,.399,.765],[2.787,.205,.42]]){
      box(x+s*u,base+13.243,d,k,8.614,d*2+.059,pale)
      for(const h of [9.16,9.527,16.71,17.045])ledge(f,x+s*u,base+h,d,k+.169,.922,d+.36)
    }
    p(P,[466,526,547,539,545,636,471,622],x+s*3.428,base+8.061,.473,.883,1.073,{mirror:s<0,gain:1.32})
  }
  entablature(f,x,base+6.264,4.584,.691,1.036,1.587,stone)
  overhead(f,x,base+7.258,4.817,.691,1.077)
  overhead(f,x,base+7.915,4.957,.807,1.014)
  entablature(f,x,base+8.01,4.446,.396,.333,1.451,stone)
  for(const h of [8.379,9.473,16.887,17.404])overhead(f,x,base+h,4.698,.506,.386)
  // The escutcheon and lower scrolls are sampled from the portal. The
  // silhouette and curved top are separate masonry, not a flat cut-out.
  box(x,base+8.045,.866,2.051,.301,.116,ash)
  p(P,[342,590,375,579,372,651,348,675],x,base+8.088,.825,.913,1.245,
    {sx:9,sy:9,gain:1.56,relief:(a,b)=>.122*Math.sin(a*Math.PI)*Math.sin(b*Math.PI)})
  for(const s of sides){
    bend(f,[[x+s*.411,base+8.94,.877],[x+s*.605,base+8.703,.935],[x+s*.764,base+8.861,.924],
      [x+s*.684,base+8.954,.943],[x+s*.619,base+8.858,.947]],.046,pale)
  }
  box(x,base+11.802,.084,2.806,4.364,.283,ash)
  hood(f,x,base+13.859,.032,2.871,.994,.219,.377,pale)
  box(x,base+9.856,.497,1.995,.404,.978,pale)
  faith(f,x,base+10.059,.645)
  for(let i=0;i<13;i++){
    const t=(i-6)*.187
    line(f,[x+Math.sin(t)*.226,base+17.716,.571],[x+Math.sin(t)*.918,base+17.717+Math.cos(t)*.866,.581],.059,pale)
  }
  f.ball(x,base+17.823,.572,.506,.354,.137,pale,12)
}

function face(w,f){
  const {box,L}=f,p=patches(w,f),x=L/2,base=w.ground(...f.at(x,1.71))-.052
  for(const s of sides){
    for(const k of [5.984,9.944])frontWindow(f,p,x+s*k,base)
    const u=x+s*(L*.5-.473)
    for(let i=0;i<31;i++){
      const b=(i%2?.907:1.222)
      box(u+s*(.47-b*.5),base+.293+i*.56,.057,b,.537,.183,stone)
    }
    const a=x+s*(x+3.684)/2
    ledge(f,a,base+8.718,0,x-3.553,1.51,.529)
    ledge(f,a,base+9.172,0,x-3.553,.74,.353)
    ledge(f,a,3.244,.006,x-3.424,1.658,.571)
    box(a,2.774,.097,x-3.473,.42,.272,pale)
  }
  const tablet=x+7.932
  box(tablet,base+4.188,.082,1.684,2.473,.204,pale)
  p(P,[845,725,958,667,958,917,874,977],tablet,base+3.082,.187,1.49,2.216,{gain:1.22})
  for(const s of sides)for(const j of sides)f.ball(tablet+s*.754,base+4.18+j*1.13,.198,.026,.026,.024,iron)
  portico(w,f,p,base)
  // The 2018 approach records a small circular restriction sign just before
  // the corner, fixed to the wall above the second barred opening.
  const a=L-1.296,h=f.grade(a)+2.968
  box(a,h,.464,.049,.076,.88,lead)
  for(const [d,r,m] of [[.814,.342,0xd9d5bf],[.844,.288,0x305b82]]){
    const g=new T.CylinderGeometry(r,r,.038,24).rotateZ(Math.PI/2)
    f.solid(a+(d-.814),h,.816,g,m)
  }
  for(const s of sides)box(a+.052,h,.816,.021,.547,.042,0xe8e2d2,0,s*.786)
  // Suspended enamel lantern facing the Old Mint approach.
  const lampU=L-2.43,y=f.grade(lampU)+6.252
  bend(f,[[lampU-.08,y+.596,.056],[lampU,y+.19,2.76],[lampU+.11,y+.51,5.54]],.012,iron,9)
  f.column(lampU,y+.101,2.76,.024,.025,.212,iron)
  f.column(lampU,y-.116,2.76,.089,.265,.234,iron,18)
  f.column(lampU,y-.235,2.76,.267,.271,.038,lead,18)
  f.ball(lampU,y-.268,2.76,.129,.126,.129,0xe3d6b2,11)
}

// Fit each paving corner to the existing road grade. No separate raised
// navigation surface is introduced at the threshold or on the far footway.
function footway(w,f,span,width){
  const xyz=[],idx=[],N=Math.ceil(span/.613)
  const [ox,oz]=f.at(span/2,0)
  const point=(u,d,h)=>{
    const [x,z]=f.at(u,d)
    xyz.push(x-ox,w.ground(x,z)+h,z-oz)
  }
  for(let i=0;i<N;i++){
    const l=span*i/N,r=span*(i+1)/N-.009
    for(const [d1,d2,h] of [[0,width-.119,.037],[width-.111,width,.041]]){
      const j=xyz.length/3
      point(l,d1,h);point(r,d1,h);point(r,d2,h);point(l,d2,h)
      idx.push(j,j+2,j+1,j,j+3,j+2)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(idx);g.computeVertexNormals()
  w.mesh(g,pale,ox,0,oz)
}

// Old Mint Street and Triq l-Għajnuna: roof and wall breaks from the 2018
// surface. Hidden window spacing on these returns is an architectural estimate.
function returnWall(w,f,reverse){
  const p=patches(w,f),{box,L,grade}=f
  const x=v=>reverse?L-v:v
  const rows=[[0,8.82,3.42,2],[8.82,15.78,1.394,2],[15.78,35.14,reverse?-3.54:-1.55,5],[35.14,45.28,-2.82,3],[45.28,50.81,-3.47,1],[50.81,L,-10.84,1]]
  for(const [a,b,top,n] of rows){
    const mid=x((a+b)/2),span=b-a
    ledge(f,mid,top-.117,0,span,.84,.315)
    box(mid,top-.506,.048,span,.163,.166,pale)
    for(let j=0;j<n;j++){
      const u=x(a+span*(j+.5)/n),y=grade(u)
      if(a>50||span/n<2.15)continue
      const high=top-5.41
      for(const [low,h] of [[high,2.768],[high-4.046,2.14],[high-8.017,1.955]]){
        if(low<y+.71)continue
        const width=a<9?1.569:1.321
        box(u,low+h/2,.086,width+.337,h+.266,.18,pale)
        p(P,[629,506,724,414,734,528,640,612],u,low,.187,width,h,
          {gain:low===high?[.682,.783,.822]:[.419,.473,.449],mirror:j%2===0,sx:2,sy:3})
        box(u,low+h*.5,.201,.059,h,.053,lead)
        box(u,low+h*.627,.213,width,.039,.052,lead)
        box(u,low-.098,.114,width+.516,.151,.34,stone)
        if(low<y+4.43)for(let k=-3;k<=3;k++)box(u+.194*k,low+h*.5,.238,.031,h,.046,iron)
      }
      if(high-8.017>y+2.21||high-4.046>y+2.19&&high-8.017<y+.71){
        box(u,y+.661,.062,1.17,.693,.131,ash)
        box(u,y+.653,.139,1.003,.555,.048,shadow)
        for(let k=-2;k<=2;k++)box(u+.167*k,y+.667,.178,.027,.553,.03,iron)
      }
    }
  }
  for(let k=0;k<30;k++)box(x(k%2?.392:.537),-13.796+k*.561,.059,k%2?.786:1.074,.538,.162,stone)
}

// The palace is its own solid. The caller keeps the mapped perimeter fence.
export function archbishopPalace(w,front,ring){
  const frames=ring.map((pt,j)=>front(pt,ring[(j+1)%ring.length]))
  const [oldMint,end,lane,entry]=frames
  shell(w,ring,entry)
  face(w,entry)
  footway(w,entry,entry.L,.743)
  returnWall(w,oldMint,false);returnWall(w,lane,true)
  ledge(end,end.L/2,-10.935,.012,end.L,.87,.337)
  for(let i=0;i<6;i++){
    const u=(i+.5)*end.L/6,y=-16.657
    end.box(u,y,.047,1.314,2.326,.191,pale)
    end.box(u,y,.159,1.074,2.101,.085,slate)
    end.box(u,y,.218,.051,2.121,.066,pine)
    end.box(u,y+.19,.218,1.081,.045,.059,pine)
    end.box(u,y-1.166,.112,1.479,.14,.324,pale)
  }
}

function greenGallery(f,p,u,y,b,n,reverse=false){
  const {box}=f,h=2.624,d=1.077,c=reverse?0x3d453e:pine
  box(u,y+h/2,d*.454,b,h,d,c)
  // Calibrated cheeks are perpendicular to the front window lights.
  for(const s of sides){
    if(s<0)p(C,[206,359,285,358,281,551,203,553],u+s*(b/2+.012),y+.039,.496,d-.031,h-.078,
      {side:s,gain:1.7,sx:3,sy:4})
    else p(R,[238,110,366,109,365,434,237,431],u+s*(b/2+.012),y+.038,.496,d-.031,h-.076,
      {side:s,gain:[.737,1.166,.949],sx:3,sy:4})
    box(u+s*(b/2+.029),y+1.518,.495,.065,.081,d+.095,c)
    box(u+s*(b/2+.037),y+.432,.493,.089,.596,d-.079,c)
  }
  for(let j=0;j<n;j++){
    const a=u+b*((j+.5)/n-.5),pitch=b/n
    p(C,[215,376,264,376,263,483,211,488],a,y+.761,1.043,pitch-.051,1.709,{gain:1.64,mirror:j%2!==0})
    box(a-pitch/2,y+1.315,1.078,.068,2.573,.124,c)
    box(a,y+.407,1.067,pitch-.123,.565,.091,leaf)
    box(a,y+.407,1.124,pitch-.206,.459,.076,c)
  }
  for(const v of [.04,.737,1.55,2.051,2.52,2.66])box(u,y+v,1.074,b+.117,.077,.122,c)
  box(u,y+2.722,.561,b+.391,.142,1.317,c)
  box(u,y+2.815,.573,b+.452,.067,1.388,shadow)
  box(u,y-.098,.503,b+.158,.187,1.228,pale)
  const count=Math.max(2,Math.round((b-.451)/.948)+1)
  for(let k=0;k<count;k++){
    const a=u+(b-.407)*(k/(count-1)-.5)
    bracket(f,a,y-.18,.039,.96,.87,.287,stone)
    bracket(f,a,y-.21,.075,.733,.662,.331,pale)
  }
}

// Opposite edge of the street, running downhill from the Old Mint crossing.
// Its first two gallery stacks are identifiable from the two directions.
// Further down the street only the general rhythm is evident.
export function archbishopNeighbour(w,f,bays,roof){
  const p=patches(w,f),{L,box}=f
  footway(w,f,L,.831)
  const groups=[[0,8.317,2.668],[8.317,14.72,2.283],[14.72,23.843,3.323],[23.843,31.477,3.182],[31.477,39.18,2.651],[39.18,L,3.373]]
  for(const [i,[a,b,h]] of groups.entries()){
    const u=(a+b)/2,g=f.grade(u),bottom=Math.min(g-2.7,roof-.038),span=b-a
    const top=i<4?h:(bays.find(e=>Math.abs(e.centre-u)<2.6)?.roof??h)
    box(u,(top+bottom)*.5,-3.351,span+.006,top-bottom,6.721,i===0?pale:stone)
    ledge(f,u,top-.082,.006,span,.962,.399)
    box(u,top-.482,.068,span,.201,.226,stone)
    for(const j of sides){
      const x=u+j*span*.236,y=f.grade(x)
      if(i||j===1){
        box(x,y+1.654,.064,1.649,3.418,.146,pale)
        box(x,y+1.544,.151,1.354,3.121,.103,i%2?pine:woodDoor)
        for(const s of sides)for(const v of [.798,2.167]){
          box(x+s*.333,y+v,.216,.526,1.138,.051,i%2?leaf:0x604c3d)
          box(x+s*.333,y+v,.249,.418,1.013,.044,i%2?pine:woodDoor)
        }
        box(x,y+3.244,.169,1.832,.154,.309,stone)
      }else{
        box(x,y+2.263,.077,1.347,1.868,.166,stone)
        box(x,y+2.263,.158,1.191,1.665,.075,lead)
        for(let k=-3;k<=3;k++)bend(f,[[x+k*.16,y+3.043,.2],[x+k*.16,y+2.142,.226],[x+k*.16,y+1.709,.369],[x+k*.16,y+1.406,.234]],.021,pale,6)
      }
      for(const v of [4.559,8.688,12.609]){
        if(y+v+2.516>top-.345)continue
        box(x,y+v+1.156,.069,1.491,2.584,.138,pale)
        box(x,y+v+1.156,.168,1.218,2.351,.123,slate)
        box(x,y+v+1.156,.235,.041,2.361,.048,pine)
        for(let k=1;k<=3;k++)box(x,y+v+.556*k,.236,1.204,.041,.045,pine)
        box(x,y+v-.047,.126,1.614,.127,.323,pale)
      }
    }
    if(i===0){
      greenGallery(f,p,u+.311,g+4.912,4.519,5)
      greenGallery(f,p,u+.311,g+9.681,4.519,5)
      p(C,[91,387,151,409,156,463,89,445],.786,g+5.908,.157,1.145,.872,{gain:1.521})
      p(C,[184,685,221,685,222,745,183,742],1.23,g+2.327,.116,.417,.672,{gain:1.171})
    }else{
      greenGallery(f,p,u,g+4.414,i===1?3.413:4.159,i===1?4:5,i%2===1)
      if(i===2||i===4)greenGallery(f,p,u,g+8.618,3.546,4,true)
      else{
        box(u,g+8.56,.379,span-.918,.147,.908,pale)
        for(let k=0;k<=17;k++)box(u+(k/17-.5)*(span-1.066),g+9.104,.793,.023,1.049,.023,iron)
        box(u,g+9.634,.793,span-.927,.047,.048,iron)
      }
    }
  }
}
