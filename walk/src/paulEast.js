import * as T from 'three'
import {surface,glass} from './storefront.js'
import {consoleStone} from './christopher.js'

// The street descends to St Christopher. Along the south wall the local x
// coordinate runs uphill. The parcel boundaries follow the six DSM clusters.
const south=261427496,university=3509832
const ash='light',stone='stone',old='dark',iron=0x272a29,ink=0x191f20
const green=0x24433a,fern=0x376a55,river=0x355146,slate=0x596984,blue=0x324d7c
const sky=0x778ba4,pine=0x12523d,cream=0xe7deca,brass=0xbb954c,walnut=0x58372a
const pi=Math.PI,both=[-1,1]
const houses=q=>['pe-houses',1280,1714,q],campus=q=>['pe-campus',1280,1714,q]
const pal=q=>['pe-sapienti',960,1285,q],corner=q=>['pe-corner',500,750,q]
const opening=(rows)=>rows.map(([centre,width,depth,height])=>({centre,width,depth,height}))
const apertures=opening([
  [2.966,2.163,.485,2.804],[8.729,1.845,.535,2.667],
  [14.358,2.141,.587,3.261],[18.171,1.489,.836,3.404],[21.976,2.111,.464,3.142],
  [26.365,1.561,.511,2.463],[30.343,1.835,.734,3.027],[34.261,1.598,.463,2.579],
  [38.521,2.131,.583,2.721],[42.719,1.35,.745,3.035],[46.093,1.902,1.913,2.733],
  [50.605,2.318,2.417,2.891],[53.092,1.275,.464,2.91],[54.913,1.663,3.131,2.939],
  [56.813,1.268,.454,2.885],[59.258,2.317,.527,2.874],[61.335,1.178,.479,2.842],
  [66.623,2.172,.631,2.82],[69.498,1.069,.688,3.08],[70.985,1.404,.729,3.141],
  [72.617,1.233,.669,3.122],[74.563,1.881,.744,2.891]
])
const campusCuts=opening([[11.017,2.796,2.201,3.917],[22.296,2.144,.834,3.462]])
export function paulCuts(id,edge){
  if(id===south&&edge===6)return apertures
  if(id===university&&edge===0)return campusCuts
}
export function paulEast(w,face,id,edge,bays,piece){
  if(!paulCuts(id,edge))return false
  const f=frame(w,face,piece)
  if(id===south){
    for(const [j,b] of bays.entries()){
      b.roof=j<3?11.585:j<6?12.72:j<9?12.889:j<12?7.304:j<16?18.695:13.274
      b.seed=1
    }
    street(f)
  }else universityWall(f)
  return true
}
export function paulJesuits(w,face,top){
  churchRear(frame(w,face),top)
}

function frame(w,f,piece){
  const bar=(u,y,d,b,h,t,c,a=0)=>piece?piece(f,u,y,d,b,h,t,c,Math.min(b,h)<.103,a):f.box(u,y,d,b,h,t,c,a)
  return {...f,w,bar,piece}
}
function border(f,x,y,d,b,h,t,depth,c){
  for(const s of both){
    f.bar(x+s*(b-t)/2,y+h/2,d,t,h,depth,c)
    f.bar(x,y+(h-t)*(1+s)*.5+t/2,d,b-t,t,depth,c)
  }
}
function curve(f,points,r,m){
  const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
  f.solid(0,0,0,new T.TubeGeometry(path,points.length*2,r,5),m)
}
function arch(f,x,y,d,b,h,t,n,c=ash){
  // Four swept strips keep the moulded reveals square but the curves
  // smooth. Sharing vertices around each arch avoids thousands of small
  // independent cap triangles on the hotel and the campus.
  const steps=b<1?10:17,points=[],idx=[]
  for(let j=0;j<=steps;j++){
    const a=j*pi/steps
    for(const [r,z] of [[0,0],[0,n],[t,n],[t,0]]){
      points.push((b*.5+r)*Math.cos(a),(h+r)*Math.sin(a),z)
    }
    if(j)for(let k=0;k<4;k++){
      const i=4*j-4+k,q=4*j-4+(k+1)%4
      idx.push(i,q,i+4,i+4,q,q+4)
    }
  }
  const a=steps*4
  idx.push(0,2,1,0,3,2,a,a+1,a+2,a,a+2,a+3)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(idx)
  g.computeVertexNormals();f.solid(x,y,d,g,c)
}
function fan(f,x,y,b,h,c=iron,n=8,swirl=false,d=.075){
  f.solid(x,y,d,new T.CircleGeometry(b/2,24,0,pi).scale(1,2*h/b,1),ink)
  for(let j=1;j<n;j++){
    const a=j*pi/n,v=b*.489*Math.cos(a),r=h*.989*Math.sin(a)
    f.bar(x+v*.5,y+r*.5,d+.042,.019,Math.hypot(v,r),.028,c,Math.atan2(-v,r))
    if(swirl){
      const q=Array.from({length:13},(_,i)=>{
        const t=i*pi/5.8,radius=.078*(1-i/18)
        return [x+v*.717+radius*Math.cos(a+t),y+r*.717+radius*Math.sin(a+t),d+.056]
      })
      curve(f,q,.009,c)
    }
  }
  arch(f,x,y,d+.036,b*.261,h*.261,.021,.022,c)
  arch(f,x,y,d-.02,b,h,.181,.124,ash)
  arch(f,x,y,d+.091,b+.058,h+.029,.052,.068,stone)
  f.bar(x,y,d+.071,b,.065,.048,c)
}
function ledge(f,x,y,b,d=.317){
  for(const [t,a,z,m] of [[.149,-.137,.57,stone],[.073,-.043,.742,ash],[.076,.018,.936,stone],[.061,.081,1,ash]])
    f.box(x,y+a,d*z/2,b,t,d*z,m)
}
function crown(f,a,b,top,c=stone){
  f.box((a+b)/2,top-.055,.082,b-a,.152,.229,c)
  ledge(f,(a+b)/2,top-.593,b-a,.419)
  const n=Math.round((b-a)/.392)
  for(let j=0;j<n;j++)f.bar(a+(j+.5)*(b-a)/n,top-.843,.167,.128,.162,.319,0xd0b392)
}
function step(f,v,up=.146,c=stone){
  const {centre:x,width:b,depth:d,height:h}=v,y=f.grade(x)
  const z=.211
  f.box(x,y+(up-.258)/2,(z-d)*.5,b+.067,up+.258,z+d,c)
  f.box(x,y+up-.034,(z-d)*.5+.027,b+.09,.071,d+z+.061,ash)
  for(const s of both){
    f.box(x+s*(b+.121)/2,y+h/2,.077,.156,h+.029,.169,c)
    f.box(x+s*(b+.031)/2,y+h/2,.155,.049,h,.058,ash)
    f.box(x+s*(b+.133)/2,y+.196,.107,.218,.657,.251,c)
  }
  f.w.block(...f.at(x,.149),b+.132,.313,f.yaw)
  return y+up
}
function door(f,index,c,style='panel',h=.488){
  const v=apertures[index],{centre:x,width:b,depth,height}=v
  const y=step(f,v),a=height-.146,d=.05-depth
  const solid=style==='plank',hotel=style==='hotel'
  f.box(x,y+a/2,d,b,a,.084,ink)
  for(const s of both){
    const u=x+s*b*.247
    f.bar(u,y+a/2,d+.065,b*.491,a,.058,c)
    if(solid){
      for(let j=-2;j<=2;j++)f.bar(u+j*b*.093,y+a/2,d+.104,b*.089,a-.027,.026,c)
      for(const k of [.174,.679])f.bar(u,y+a*k,d+.122,b*.464,.062,.041,iron)
      for(const k of [.174,.679])for(let i=-2;i<=2;i++)f.ball(u+i*b*.089,y+a*k,d+.149,.013,.013,.01,0x907657,5)
    }else{
      for(const [m,t] of [[.087,a*.247],[a*.318,a*.367],[a*.728,a*.222]]){
        border(f,u,y+m,d+.107,b*.485-.139,t,.034,.038,c)
        border(f,u,y+m+.042,d+.129,b*.485-.222,t-.083,.023,.024,hotel?sky:0x392e27)
        if(hotel)f.ball(u,y+m+t*.5,d+.147,.061,.061,.029,sky,8)
      }
    }
    f.ball(x+s*b*.142,y+.989,d+.145,.047,.047,.054,hotel?brass:iron)
    if(solid||hotel)f.solid(x+s*b*.142,y+.938,d+.181,new T.TorusGeometry(.065,.01,5,13),hotel?brass:iron)
  }
  border(f,x,y,d+.089,b,a,.051,.068,c)
  if(h){
    if(solid){
      f.solid(x,y+a,.056,new T.CircleGeometry(b/2,21,0,pi).scale(1,2*h/b,1),c)
      arch(f,x,y+a,.038,b,h,.149,.123,stone)
      f.bar(x,y+a,.083,b,.057,.056,iron)
    }else fan(f,x,y+a,b,h,hotel?cream:iron,hotel?11:7,hotel)
  }else ledge(f,x,y+a+.229,b+.523)
}
function sash(f,x,y,b,h,c,open=false,round=false,sample){
  const {bar,box}=f
  bar(x,y+h/2,.059,b+.069,h+.124,.082,0x352f29)
  if(sample)surface(f,sample,x,y,.104,b,h)
  else bar(x,y+h/2,.106,b,h,.034,0x566163)
  border(f,x,y,.137,b,h,.049,.058,c)
  for(const s of both)box(x+s*(b+.139)/2,y+h/2,.071,.121,h+.122,.162,ash)
  bar(x,y+h/2,.146,.051,h,.063,c)
  for(let j=1;j<4;j++)bar(x,y+h*j/4,.147,b,.036,.048,c)
  if(open)for(const s of both){
    const u=x+s*(b*.768+.065)
    bar(u,y+h/2,.194,b*.485,h,.083,c)
    border(f,u,y,.249,b*.486,h,.063,.061,c)
    for(let j=0;j<19;j++)bar(u,y+.084+(h-.168)*j/18,.256,b*.397,.037,.044,c)
    bar(u,y+h*.434,.259,b*.466,.084,.052,c)
  }
  if(round)fan(f,x,y+h,b,b*.396,c,6)
  else ledge(f,x,y+h+.217,b+.564,.311)
  f.box(x,y-.086,.118,b+.419,.157,.287,ash)
}

// The lane is too narrow for a conventional front view. Treat the return
// lights, lower panel, hood and stone soffit as separate surfaces throughout.
function offset(f,x,z,a){
  const c=Math.cos(a),s=Math.sin(a),local=(u,q)=>[x+u*c+q*s,z-u*s+q*c]
  const plane={...f,at:(u,q=0)=>f.at(...local(u,q)),yaw:f.yaw+a}
  plane.box=(u,y,q,b,h,t,m,ang=0,tilt=0)=>f.w.box(...point(plane,u,y,q),b,h,t,m,plane.yaw,ang,tilt)
  plane.bar=(u,y,q,b,h,t,m,ang=0)=>f.piece?f.piece(plane,u,y,q,b,h,t,m,Math.min(b,h)<.103,ang):plane.box(u,y,q,b,h,t,m,ang)
  plane.solid=(u,y,q,g,m)=>f.w.mesh(g,m,...point(plane,u,y,q),plane.yaw)
  return plane
}
function point(f,x,y,d){const [p,q]=f.at(x,d);return[p,y,q]}
const reflected=houses([567,340,599,291,600,375,567,402])
const linen=houses([826,616,866,588,871,705,831,726])
const upper=campus([749,306,828,236,837,451,748,504])
const slat=campus([677,313,715,301,717,505,677,533])
function panel(f,x,y,d,p,c,bluegrey){
  const edge=bluegrey?sky:c
  f.bar(x,y+1.327,d-.026,p-.011,1.143,.052,bluegrey?0x887e69:0x5e6e6c)
  surface(f,bluegrey?linen:reflected,x,y+.771,d+.007,p-.025,1.097)
  f.bar(x,y+2.107,d-.016,p-.009,.412,.047,bluegrey?0xaa9d81:0x6c746d)
  f.bar(x,y+.348,d-.013,p+.012,.719,.071,c)
  for(const s of both)f.bar(x+s*p/2,y+1.213,d+.045,.052,2.402,.091,c)
  for(const [t,h,r]of [[.044,.113,.118],[.681,.079,.105],[.759,.046,.065],[1.91,.065,.067],[2.315,.124,.146],[2.416,.104,.289]])
    f.bar(x,y+t,d+.036,p+.012,h,r,t===.759?edge:c)
  border(f,x,y+.123,d+.045,p-.114,.461,.039,.036,edge)
}
function gallery(f,x,y,b,n,c,opts={}){
  const {bow=0,d=.909,ledgeOnly=false,hotel=false,noSide=false}=opts
  const p=b/n,z=t=>d+bow*(1-4*t*t/(b*b))
  if(!ledgeOnly)for(let j=0;j<Math.max(2,Math.round(b/1.12));j++){
    const u=(b-.42)*(j/(Math.max(2,Math.round(b/1.12))-1)-.5)
    consoleStone(f,x+u,y-.203,z(u))
  }
  if(!bow){
    f.box(x,y-.112,d*.503,b+.117,.202,d+.118,ash)
    f.box(x,y-.223,d*.499,b+.049,.041,d+.026,stone)
  }
  f.bar(x,y+1.178,d*.443,b,2.359,d*.876,c)
  for(let j=0;j<n;j++){
    const u=p*(j+.5)-b/2,z1=z(u-p/2),z2=z(u+p/2),a=-Math.atan2(z2-z1,p)
    const g=bow?offset(f,x+u,(z1+z2)/2,a):f,q=bow?0:x+u,t=bow?0:d
    panel(g,q,y,t,Math.hypot(p,z2-z1),c,hotel)
    if(bow){
      f.bar(x+u,y+1.171,z(u)*.496,p+.013,2.346,z(u)*.988,c)
      f.box(x+u,y-.12,z(u)*.493,p+.044,.228,z(u),ash)
      g.box(0,y-.162,0,p+.107,.102,.184,stone)
      g.bar(0,y+2.392,-.198,p+.148,.091,.626,c)
    }
  }
  if(!noSide)for(const s of both){
    const p=offset(f,x+s*(b/2+.003),d/2,s*pi/2)
    for(const q of [-.25,.25])panel(p,q*d,y,0,d/2,c,hotel)
  }
  if(hotel){
    f.bar(x,y+.368,d+.094,b*.467,.367,.084,slate)
    border(f,x,y+.17,d+.149,b*.473,.392,.043,.061,sky)
    f.ball(x,y+.369,d+.201,.163,.159,.062,slate,9)
    for(let j=0;j<8;j++)f.ball(x+.094*Math.cos(j*pi/4),y+.368+.092*Math.sin(j*pi/4),d+.252,.032,.035,.017,sky,5)
  }
}
function ironBalcony(f,x,y,b,d,c,scroll=false){
  f.box(x,y-.095,d*.497,b+.104,.19,d+.079,ash)
  for(const s of both)consoleStone(f,x+s*b*.379,y-.149,d*.946)
  for(const q of [.07,.166,.849,.943]){
    f.bar(x,y+q,d,b,.038,.046,c)
    for(const s of both)f.bar(x+s*b/2,y+q,d/2,.039,.038,d,c)
  }
  const n=Math.round(b/.169)
  for(let j=0;j<=n;j++){
    const u=x+(j/n-.5)*b
    f.bar(u,y+.476,d,.019,.967,.028,c)
    if(scroll&&j<n)for(const a of [.265,.754])f.solid(u+b/(2*n),y+a,d,new T.TorusGeometry(.072,.009,4,10).scale(1,1.441,1),c)
  }
  for(const s of both)for(let j=1;j<6;j++)f.bar(x+s*b/2,y+.476,d*j/6,.022,.934,.028,c)
}
function universityWall(f){
  const {box,bar}=f
  const first=campusCuts[0],x=first.centre,b=first.width,y=step(f,first,.117)
  box(x,y+1.618,-2.149,b,3.83,.067,0x494235)
  box(x,y+3.561,-1.021,b,.561,2.165,cream)
  box(x,y+3.352,.043,b,.927,.108,0xe6e1d5)
  fan(f,x,y+3.801,b,1.352,iron,8)
  for(const r of [.211,.416,.613,.823])arch(f,x,y+3.801,.118,b*r,1.342*r,.018,.033,iron)
  for(const s of both){
    const p=offset(f,x+s*(b/2-.093),-.697,s*pi/2)
    p.box(0,y+1.431,-.043,1.345,2.867,.068,0x795d42)
    surface(p,campus([669,1116,792,1126,803,1699,668,1697]),0,y,.002,1.321,2.846)
    for(let j=-3;j<=3;j++)p.bar(j*.194,y+1.421,.041,.023,2.887,.035,iron)
    for(const t of [.06,1.395,1.498,2.832])p.bar(0,y+t,.042,1.312,.041,.044,iron)
  }
  box(x,y+2.36,-2.09,1.815,.312,.121,0x392f27)
  for(const v of [-.563,.563])box(x+v,y+1.121,-2.072,.993,2.193,.134,walnut)
  for(const n of [-1,1])box(x+n*1.527,y+1.979,.101,.283,4.102,.191,stone)
  const k=x+1.934
  f.column(k,y+2.978,.178,.026,.033,4.181,walnut,7)
  const g=new T.PlaneGeometry(.737,2.749,6,10),v=g.attributes.position
  for(let j=0;j<v.count;j++){
    const t=g.attributes.uv.getY(j)
    v.setX(j,v.getX(j)*(.9-.645*t)-.21*t)
    v.setZ(j,.066*Math.sin(v.getX(j)*17+t*6)+.096*t)
  }
  g.computeVertexNormals()
  surface(f,campus([1015,1003,1038,1022,1084,1456,1006,1396]),k,y+1.051,.189,.446,2.329,(u,v)=>.036*Math.sin(u*9+v*4))
  f.solid(k,y+2.909,.213,g,0x852d2d)
  surface(f,campus([1043,1506,1115,1509,1126,1641,1054,1637]),k,y+.231,.117,.445,.733)
  // The louvred windows flank a *second*, flat-headed gate below the
  // raised central block. Both align with the vertical axes in VAL 727.
  const second=campusCuts[1],base=step(f,second,.136),u=second.centre
  box(u,base+1.648,-.779,2.118,3.338,.062,ink)
  for(let j=-7;j<=7;j++)bar(u+.134*j,base+1.659,-.169,.031,3.339,.038,iron)
  for(let j=0;j<4;j++)bar(u,base+.146+j*.979,-.147,2.103,.072,.061,iron)
  for(let j=0;j<10;j++)for(const s of both)box(u+s*1.351,base+.152+j*.346,.137,.549,.333,.302,stone)
  ledge(f,u,base+3.664,3.99,.508)
  for(let j=0;j<3;j++)box(u,base+3.982+j*.331,.128,3.145-j*.733,.314,.279,ash)
  for(const [i,p]of [15.439,18.897,25.804,29.206,32.37,35.248,38.098].entries()){
    const h=i<4?2.477:2.406
    sash(f,p,.313,1.285,h,river,false,false,slat)
    box(p,-.536,.061,1.736,1.447,.134,ash)
    box(p,-.032,.105,1.812,.218,.202,stone)
    for(let j=-3;j<4;j++)bar(p+.135*j,-.563,.151,.024,.803,.024,iron)
  }
  for(const [j,p] of [5.769,10.957,15.439,18.897,22.296,25.804,29.206,32.37,35.248,38.098].entries()){
    sash(f,p,6.372,1.49,2.634,river,j<7,false,j%3===1?upper:slat)
    sash(f,p,11.611,1.464,2.687,green,j%4===0,false,j%3===0?slat:upper)
    bar(p,10.089,.043,.225,.156,.083,0x65503d)
  }
  for(const t of [5.467,10.772])ledge(f,20.196,t,40.39,.301)
  for(const p of [13.719,30.778]){
    box(p,8.561,.091,.328,16.951,.189,stone)
    for(let j=0;j<3;j++)box(p,3.151+j*4.609,.131,.481,.222,.295,ash)
  }
}
function saint(f){
  const w=f.w,[X,Z]=f.at(-9.718),y=w.ground(X,Z),a=-pi/4
  const x=X-.13,z=Z+.13
  for(const [h,t,r,l,m]of [[.262,.671,.461,.522,old],[1.46,1.873,.364,.419,ash],[2.46,.156,.39,.369,stone],[2.603,.171,.424,.395,ash],[2.718,.064,.479,.468,ash],[2.795,.107,.411,.448,ash]])
    w.cyl(x,y+h,z,r,l,t,m,18)
  w.block(x,z,.919,.921,a)
  // Wrap a mesh around the stone figure in Pygar1954's 2022 photograph.
  // Each ring follows the fold silhouette. The cross has independent depth.
  const rings=[[1064,407,642,.266],[993,402,659,.299],[947,404,654,.326],[895,403,644,.295],
    [823,391,641,.298],[729,399,624,.298],[694,386,641,.334],[638,313,649,.359],[560,316,666,.366],
    [501,305,674,.331],[445,335,669,.335],[402,371,649,.253],[367,397,580,.218],
    [350,450,525,.121],[332,453,512,.112],[305,444,524,.112],[261,446,528,.092],[235,467,509,.049],[231,484,491,.011]]
  const rows=14,pos=[],uv=[],idx=[]
  for(const [j,[v,l,r,t]]of rings.entries())for(let k=0;k<=rows;k++){
    const u=k*pi*2/rows-pi,p=(r+l)*.5+(r-l)*.5*Math.sin(u)
    pos.push((p-495)*.00253,(1064-v)*.00253,t*Math.cos(u)+.014*Math.cos(12*u+j*.541))
    uv.push(p/960,1-v/1280)
    if(k>0&&j>0){
      const i=j*(rows+1)+k
      idx.push(i-rows-2,i-rows-1,i-1,i-1,i-rows-1,i)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals();w.mesh(g,'pe-luigi',x,y+2.816,z,a)
  const front=offset(f,-9.848,.131,-pi/4)
  front.box(-.005,y+4.354,.336,1.044,.037,.04,0x252328,.799)
  front.box(.181,y+4.519,.337,.354,.043,.051,0x252328,-.766)
  front.box(.249,y+4.623,.279,.095,.178,.134,0xc9bca8,-.27)
  surface(front,['pe-luigi',960,1280,[426,1124,615,1128,605,1156,431,1153]],0,y+2.549,.433,.517,.095)
  // Edge of a convex road mirror on the wall by the plinth.
  f.solid(-8.998,y+2.314,.281,new T.CircleGeometry(.348,20).rotateY(-.432),0x3f494d)
  f.solid(-8.998,y+2.314,.281,new T.TorusGeometry(.349,.021,5,23).rotateY(-.432),0x58473e)
}
function churchRear(f,top){
  saint(f)
  const {box,bar}=f
  // The two low arches, four high openings, blank bay and incised solar
  // dial belong to the church wall. They do not repeat the campus sashes.
  const h=top+5.927
  box(12.497,top+2.862,-.325,22.689,5.926,.72,stone)
  ledge(f,20.202,top-.037,9.837,.302)
  box(12.55,top-5.345,.075,25.131,.312,.237,old)
  for(const j of [0,1,2]){
    const v=top-9.109+5.937*j
    for(const u of [17.308,22.131]){
      box(u,v+1.253,.09,1.764,2.539,.121,old)
      box(u,v+1.193,.155,1.257,2.391,.094,ink)
      surface(f,campus([224,549,241,528,236,621,224,630]),u,v+.12,.216,1.176,2.248)
      for(const s of both)box(u+s*.761,v+1.19,.217,.266,2.443,.321,stone)
      fan(f,u,v+2.375,1.249,.667,iron,3,false,.204)
      bar(u,v+1.17,.223,.057,2.365,.048,iron)
      for(let n=0;n<3;n++)bar(u,v+.616+n*.612,.224,1.261,.037,.041,iron)
    }
  }
  for(const u of [1.818,4.894,11.386,13.765]){
    bar(u,h-1.342,.108,.435,.6,.083,0x483f31)
    box(u,h-1.677,.147,.574,.134,.227,stone)
  }
  const u=7.418,v=top-.111
  // The sundial is a weathered shallow circle with faint radial cuts.
  // The source shows uneven masonry and a projecting pointer, not a clock.
  f.solid(u,v,.362,new T.CircleGeometry(1.177,40),old)
  for(const [r,t,m] of [[1.193,.076,ash],[1.116,.029,stone],[1.063,.018,old]])
    f.solid(u,v,.399,new T.TorusGeometry(r,t,6,36),m)
  for(let j=0;j<=10;j++){
    const a=-1.365+j*.234
    bar(u+.466*Math.sin(a),v+.439-.466*Math.cos(a),.41,.012,.917,.018,0x8e7556,a)
  }
  box(u-.126,v+.259,.63,.039,.538,.458,iron,-.286,-.683)
  for(const u of [.529,14.874]){
    f.column(u,(f.grade(u)+top)/2,.151,.057,.057,top-f.grade(u),0x856b54,8)
    for(let a=1;a<top;a+=2.368)f.column(u,a,.16,.071,.071,.066,iron,7)
  }
}

function shell(f,a,b,top,m=stone){
  const ground=Math.min(f.grade(a),f.grade(b))-.74
  // A separate plaster finish around the jambs, never a sheet across the
  // cut. Every doorway remains genuinely recessed from pavement to head.
  function fill(l,r,y){
    if(r-l>.01)f.box((l+r)/2,(y+top)/2,.026,r-l,top-y,.041,m)
  }
  let l=a
  for(const v of apertures){
    const x=v.centre
    if(x<a||x>b)continue
    fill(l,x-v.width/2,ground)
    fill(x-v.width/2,x+v.width/2,f.grade(x)+v.height)
    l=x+v.width/2
  }
  fill(l,b,ground)
  crown(f,a,b,top,m)
  for(const x of [a+.172,b-.172]){
    f.box(x,(ground+top)*.5,.086,.312,top-ground-.216,.144,m)
    ledge(f,x,top-.959,.434,.233)
  }
}
function archive(f){
  // VAL 568. The high gallery bridges the chamfer onto St Christopher St,
  // where the statue of Kostka sits opposite. The archive's two tall
  // first-floor windows have segmental pediments on moulded surrounds.
  const g=f.grade(4.774)
  door(f,0,0x3d5a65,'plank',.704)
  door(f,1,0xc8ba98,'plank',.718)
  shell(f,0,12.142,11.585,stone)
  for(const j of [-1,1])f.bar(8.729+j*.241,f.grade(8.729)+2.176,-.364,.246,.206,.049,0x3e3932)
  ironBalcony(f,2.966,g+3.953,2.466,.778,iron)
  sash(f,2.966,g+3.996,1.426,2.642,green,false,false,upper)
  sash(f,8.729,g+4.092,1.236,1.877,green,false,false,slat)
  for(const u of [2.966,8.729]){
    sash(f,u,g+8.467,1.627,2.612,green,false,false,upper)
    arch(f,u,g+11.304,.172,2.005,.427,.144,.224)
    arch(f,u,g+11.303,.331,2.108,.508,.063,.14,stone)
    f.box(u,g+8.301,.113,2.022,.164,.251,ash)
  }
  ledge(f,6.071,g+7.329,12.142,.421)
  gallery(f,2.161,g+7.522,4.014,6,green,{noSide:true})
  // Sloping facet followed by two timber lights parallel to the side wall.
  const a=offset(f,-.284,.698,-pi/4),side=offset(f,-.721,-.446,-pi/2)
  for(const u of [-.281,.281])panel(a,u,g+7.522,0,.572,green)
  for(const u of [-.381,.381])panel(side,u,g+7.522,0,.772,green)
  f.box(-.309,g+8.686,-.247,.842,2.332,1.913,green)
  f.box(-.288,g+7.419,-.097,.983,.204,2.079,ash)
  for(const d of [-.93,-.043,.652])consoleStone(offset(f,0,d,-pi/2),0,g+7.257,.761)
  for(const x of [.247,11.747])f.column(x,g+3.337,.166,.266,.3,7.359,stone,10)
  for(const x of [.28,5.379,11.772])f.box(x,g+10.242,.118,.257,5.493,.211,ash)
  // No antique shop sign on the restored repository.
  // A small inset plaque, with the illegible detail left unlettered.
  f.box(1.253,g+2.723,.178,.472,.298,.055,ash)
  // The adjacent palazzo now holds the Notarial Registers Archive Museum.
  const x=18.171,y=f.grade(x),d=.928
  shell(f,12.142,24.28,12.72,ash)
  door(f,2,green,'plank',0)
  door(f,3,green,'panel',.628)
  door(f,4,green,'plank',0)
  surface(f,houses([364,1227,453,1211,450,1593,355,1580]),14.358,y+.17,-.384,2.08,3.058)
  surface(f,houses([853,1122,1091,1095,1154,1702,885,1668]),21.976,f.grade(21.976)+.149,-.291,2.071,2.975)
  surface(f,houses([535,1257,551,1257,551,1277,534,1278]),17.128,y+1.782,.213,.157,.194)
  surface(f,houses([551,1206,649,1187,652,1608,559,1597]),x,y+.182,-.629,1.381,3.08)
  for(const s of both){
    const u=x+s*1.319
    f.box(u,y+2.208,.129,.484,4.472,.284,ash)
    f.box(u,y+.437,.174,.548,.978,.331,stone)
    ledge(f,u,y+4.173,.676)
  }
  f.box(x,y+4.059,.209,.638,.416,.256,ash)
  sash(f,x,y+4.508,1.205,2.524,green,false,false,linen)
  ironBalcony(f,x,y+4.476,3.883,.787,0x584738,true)
  for(const s of both)surface(f,houses([455,916,649,807,650,919,455,1002]),x+s*.939,y+4.543,.816,1.833,.868)
  for(const u of [14.358,21.976]){
    gallery(f,u,y+4.611,2.047,3,green)
    surface(f,houses([788,789,940,721,949,776,786,854]),u,y+4.821,d+.083,1.804,.347)
    sash(f,u,y+8.26,1.306,2.278,iron,false,false,houses([840,14,932,12,949,152,849,224]))
  }
  gallery(f,x,y+8.247,4.579,6,green)
  ledge(f,x,y+7.476,11.969)
  for(const u of [12.514,23.981])f.box(u,y+6.204,.109,.287,12.661,.234,ash)
}
function blueHouse(f){
  const x=30.343,y=f.grade(x)
  shell(f,24.28,36.414,12.889,ash)
  for(const i of [5,7]){
    door(f,i,0x244680,'plank',.731)
    const u=apertures[i].centre
    f.solid(u,y+3.926,.096,new T.CircleGeometry(.432,12),ink)
    for(let k=0;k<4;k++){
      const r=k*pi/2
      f.solid(u+.264*Math.cos(r),y+3.926+.264*Math.sin(r),.102,new T.CircleGeometry(.189,14),ink)
    }
    for(const t of [4.925,8.485])sash(f,u,t+y,1.231,2.078,blue,true,false,upper)
  }
  door(f,6,blue,'panel',.739)
  f.box(x,y+3.98,.412,3.377,.196,.823,ash)
  for(let j=0;j<7;j++){
    const t=(j-3)*.293
    f.box(x+Math.sin(t)*2.44,y+4.164,.098+.872*Math.cos(t),.732,.289,.729,stone)
  }
  for(const t of [4.573,8.184])gallery(f,x,y+t,4.818,7,blue,{bow:.471,d:.754})
  for(const t of [4.501,7.877,11.388])ledge(f,x,y+t,11.921)
  for(const u of [26.31,30.343,34.26])sash(f,u,y+11.624,1.228,1.311,blue,false,false,slat)
}
function pennant(f,x,y,s){
  const k=offset(f,x,1.031,s*.614)
  k.box(0,y+.364,.656,.034,.037,1.69,0xb9b4a4,0,-.514)
  // Fold one continuous sheet away from the staff, then map the points of
  // the cross along the fabric. The two flags hang from separate supports.
  const g=new T.PlaneGeometry(1.196,1.265,12,10),p=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<p.count;i++){
    const u=uv.getX(i),t=1-uv.getY(i)
    p.setXYZ(i,t*(.13*Math.sin(5.274*u+t*1.69)+.235*s),.804-.593*u-1.203*t,1.443-1.015*u-.338*t)
    uv.setXY(i,(107+121*u-(84+14*u)*t)/960,1-(365+78*u+(189-17*u)*t)/1285)
  }
  g.computeVertexNormals()
  k.solid(0,y,0,g,'pe-sapienti')
  const back=g.clone(),index=back.index.array
  for(let i=0;i<index.length;i+=3)[index[i],index[i+2]]=[index[i+2],index[i]]
  back.computeVertexNormals()
  k.solid(0,y,0,back,0x992026)
}
function sapienti(f){
  const x=42.719,y=f.grade(x)
  shell(f,36.414,48.558,7.304,stone)
  door(f,8,0x213b3b,'plank',.721)
  door(f,9,green,'panel',.645)
  for(const s of both){
    const u=x+s*.934
    f.box(u,y+1.677,.142,.364,3.454,.344,stone)
    ledge(f,u,y+3.168,.593,.47)
    f.box(u,y+3.685,.257,.337,.839,.503,ash)
    const g=offset(f,u+s*.173,.014,s*pi/2)
    const sample=pal([262,609,360,621,358,746,282,709])
    surface(g,sample,-.487*s,y+3.201,.024,.917,1.125,(p,t)=>.058*Math.sin(p*8+t*4))
    for(let j=0;j<2;j++){
      const r=j?.176:.218
      g.solid(-s*(j?.282:.602),y+(j?3.49:3.982),.096,new T.TorusGeometry(r,.046,6,17,1.793*pi),ash)
    }
  }
  gallery(f,x,y+4.531,2.489,4,green,{ledgeOnly:true})
  for(const s of both)pennant(f,x+s*1.146,y+5.031,s)
  surface(f,pal([379,799,405,796,405,861,380,864]),x+1.354,y+2.055,.215,.241,.528)
  sash(f,38.521,y+4.272,1.394,2.446,green,false,false,upper)
  ironBalcony(f,38.521,y+4.252,2.068,.482,iron)
  sash(f,46.093,y+4.509,1.125,1.988,green,false,false,pal([454,268,542,213,552,442,460,473]))
  const v=apertures[10],base=step(f,v)
  f.box(v.centre,base+1.343,-1.868,1.87,2.745,.065,0x2e2823)
  surface(f,pal([525,798,722,751,748,1114,540,1091]),v.centre,base+.019,-1.81,1.862,2.56)
  glass(f.w,f,v.centre,base,.004,1.855,2.552)
  fan(f,v.centre,base+2.586,1.911,.837,iron,3)
  for(const s of both){
    const u=v.centre+s*1.436
    f.box(u,base+1.347,.126,.921,2.708,.122,cream)
    for(const h of [.142,.768,1.389,2.026])border(f,u,base+h,.198,.798,.533,.056,.062,0xfff4da)
    const sh=new T.Shape()
    sh.moveTo(-.455*s,0);sh.lineTo(-.455*s,.801);sh.quadraticCurveTo(.336*s,.772,.455*s,0)
    f.solid(u,base+2.646,.108,new T.ExtrudeGeometry(sh,{depth:.083,bevelEnabled:false}),cream)
  }
}

function crest(f,x,y,d,b,h,words){
  const a=document.createElement('canvas');a.width=640;a.height=372
  const ctx=a.getContext('2d')
  ctx.fillStyle=words?'#c8a256':'#d6c9ac'
  ctx.fillRect(0,0,640,372)
  ctx.strokeStyle=ctx.fillStyle='#241e17'
  ctx.lineWidth=3
  ctx.beginPath();ctx.arc(320,79,31,0,pi*2);ctx.stroke()
  for(let j=0;j<20;j++){
    const a=j*pi*.1
    ctx.beginPath();ctx.moveTo(320+31*Math.cos(a),79+31*Math.sin(a))
    ctx.lineTo(320+62*Math.cos(a-.029),79+62*Math.sin(a-.029))
    ctx.lineTo(320+31*Math.cos(a+.134),79+31*Math.sin(a+.134));ctx.fill()
  }
  ctx.font='bold 46px Georgia,serif';ctx.textAlign='center'
  ctx.fillText('✠',320,96,51)
  ctx.font='bold 56px Georgia,serif';ctx.fillText('Palazzo Ignazio',320,212,592)
  ctx.font='22px Arial,sans-serif';ctx.fillText('V A L L E T T A',320,251)
  if(words){
    ctx.font='35px Arial,sans-serif';ctx.fillText('BOUTIQUE HOTEL',320,337)
    ctx.fillRect(243,287,154,2)
  }
  const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
  f.solid(x,y,d,new T.PlaneGeometry(b,h),new T.MeshLambertMaterial({name:'Palazzo Ignazio · brass plate',map}))
}
function vestibule(f,i){
  const v=apertures[i],{centre:x,width:b,depth:d}=v,y=step(f,v,.129,ash)
  const {bar,box}=f,h=v.height-.129
  box(x,y+h/2,-d+.039,b,h,.067,0x92704b)
  box(x,y+h/2,-d+.084,b*.734,h-.03,.084,0x35251c)
  box(x,y+h-.105,-d/2,b,.215,d,0xc2aa84)
  for(const s of both){
    box(x+s*(b/2-.064),y+h/2,-.507,.106,h,1.019,slate)
    for(const u of [.125,.321,.513,.712,.93])bar(x+s*(b/2-.121),y+h/2,-u,.044,h-.233,.039,sky)
    box(x+s*.427,y+1.553,-d+.162,.109,1.897,.077,brass)
    box(x+s*b*.409,y+1.902,-1.139,.184,.515,.118,0x775a35)
    f.ball(x+s*b*.407,y+2.139,-1.112,.089,.158,.081,0xffce85)
  }
  for(let j=0;j<7;j++)for(let k=0;k<4;k++)bar(x+b*(k-1.5)/4,y+.014,-d*(j+.5)/7,b/4,.013,d/7,(j+k)%2?0x282424:0xd4c8b4)
  glass(f.w,f,x,y+.053,-.204,b-.173,h-.115)
  box(x,y+1.639,-.245,b-.201,.239,.027,0xb9b295)
  crest(f,x,y+1.651,-.216,.651,.435,false)
  fan(f,x,y+h,b,i===11?.349:.764,cream,i===11?15:11,true)
}
function ignazio(f){
  const x=54.913,y=f.grade(x),{box,bar}=f
  shell(f,48.558,64.739,18.695,ash)
  vestibule(f,11);vestibule(f,13)
  for(const i of [12,14,15,16])door(f,i,slate,'hotel',i===15?.355:.59)
  for(const [j,u] of [48.971,52.121,53.893,55.91,57.647,60.739,62.354].entries()){
    const t=f.grade(u)
    for(let n=0;n<8;n++)box(u,t+.161+n*.365,.143,j===3||j===2?.382:.319,.348,.187,ash)
    for(const a of [-.077,.077])consoleSmall(f,u+a,t+2.885,.313)
    if(j<4){
      bar(u,t+2.114,.297,.046,.492,.144,ink)
      f.column(u,t+2.276,.397,.074,.096,.109,iron)
      f.column(u,t+2.194,.403,.124,.038,.099,iron,12)
      f.column(u,t+2.133,.403,.042,.038,.053,0xf7e6ae)
    }
  }
  box(55.915,y+1.731,.237,.49,.306,.083,brass)
  crest(f,55.915,y+1.731,.285,.481,.285,true)
  for(const q of [4.186,8.322,12.395]){
    const yy=y+q
    for(const s of both){
      const u=x+s*4.328
      gallery(f,u,yy,3.021,4,slate,{hotel:true,d:1.013,ledgeOnly:true})
      for(let j=-1;j<=1;j++)consoleSmall(f,u+j*1.233,yy-.21,1.021)
      if(q===4.186){
        sash(f,x+s*1.911,yy+.561,.924,1.816,slate,false,true,linen)
      }else{
        sash(f,x+s*1.877,yy+.141,1.102,2.271,slate,false,true,linen)
        arch(f,x+s*1.88,yy+2.397,.172,1.368,.598,.109,.147,ash)
      }
    }
    sash(f,x,yy+.117,1.554,2.308,slate,false,true,linen)
    const b=q===4.186?2.306:5.691
    ironBalcony(f,x,yy,b,1.016,cream,true)
    if(q!==4.186){
      for(const n of [-1,1])bar(x+n*.932,yy+.465,1.037,.125,.891,.079,slate)
      for(const t of [.054,.879])bar(x,yy+t,1.042,b,.105,.089,slate)
      box(x,yy-.416,.594,.297,.308,.588,stone)
      for(const k of both)f.ball(x+k*.092,yy-.402,.904,.048,.086,.069,ash)
      for(const k of [-2.511,-1.346,0,1.346,2.511])consoleSmall(f,x+k,yy-.213,.942)
    }
    ledge(f,x,yy-.205,12.405,.213)
  }
  for(const u of [61.575,63.347])for(const a of [4.704,8.607,12.591])sash(f,u,y+a,1.003,2.116,slate,false,true,linen)
  for(const s of both)for(let j=0;j<15;j++)bar(x+s*4.33+.215*(j-7),y+14.866,.632,.138,.055,1.245,slate)
  ledge(f,56.609,y+15.676,16.059,.552)
  for(let i=0;i<6;i++)sash(f,49.772+i*2.69,y+16.45,1.264,1.728,slate,false,false,upper)
}
function consoleSmall(f,u,y,d){
  f.box(u,y-.063,d*.508,.198,.123,d,ash)
  f.box(u,y-.172,d*.482,.186,.108,d*.915,stone,0,-.094)
  f.box(u,y-.276,d*.314,.129,.154,d*.618,ash,0,-.273)
  f.ball(u,y-.378,d*.246,.061,.128,.077,stone,6)
}
function twoThirty(f){
  const x=70.985,y=f.grade(x)
  shell(f,64.739,f.L,13.274,stone)
  for(const j of [17,18,19,20,21])door(f,j,j===17?pine:j===21?walnut:green,j===17||j===21?'plank':'panel',j===17||j===21?.788:0)
  const gaps=[[64.74,65.474],[67.855,68.859],[70.119,70.231],[71.751,71.918],[73.308,73.562],[75.617,f.L]]
  for(const [a,b]of gaps)for(let j=0;j<11;j++)f.box((a+b)/2,y+.138+j*.35,.101,b-a,.327,.189,ash)
  for(const [q,k]of [[66.623,4],[74.563,4],[x,5]]){
    const t=q===x?7.96:4.154
    gallery(f,q,y+t,2.833,k,fern,{d:.893})
    if(q!==x)sash(f,q,y+8.272,1.247,2.114,green,false,false,slat)
  }
  for(const u of [69.192,70.985,72.761])sash(f,u,y+4.12,1.066,2.173,green,false,u!==x,upper)
  for(const u of [68.563,73.341])sash(f,u,y+8.281,1.103,2.053,green,false,false,slat)
  ironBalcony(f,x,y+3.956,2.542,.921,iron,true)
  for(const q of [3.821,7.37,11.749])ledge(f,(64.739+f.L)/2,y+q,f.L-64.739,.316)
  // Direction arrows off the south wall. The one-way traffic signs belong
  // to the perpendicular elevation built in the Archbishop Street study.
  surface(f,corner([342,404,363,399,367,409,342,414]),76.188,y+2.134,.248,.471,.202)
  surface(f,corner([336,426,370,419,372,436,333,441]),76.188,y+1.806,.248,.714,.286)
  for(const [u,top]of [[12.039,10.672],[24.132,11.508],[36.225,11.741],[48.197,7.029],[64.591,13.004],[76.131,11.944]]){
    const t=f.grade(u)
    f.column(u,(top+t)/2,.217,.056,.054,top-t,0x756754,8)
    for(let h=t+.431;h<top;h+=2.435)f.column(u,h,.22,.072,.073,.114,iron,7)
  }
}
function street(f){
  archive(f);blueHouse(f);sapienti(f);ignazio(f);twoThirty(f)
}
