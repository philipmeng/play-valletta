import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'

// St Christopher between San Pawl and Sant'Orsla. The 2023 view faces
// uphill. The west wall starts at the saint, the east at the top crossing.
const west=261427496,east=261426822
const shop={centre:27.73,width:1.646,depth:2.81,height:2.902}
export function roqueDoors(id,edge){if(id===east&&edge===3)return [shop]}
const pi=Math.PI,signs=[-1,1],pale='light',stone='stone',old='dark'
const jade=0x124833,mint=0x829b8d,oxide=0x692d34,coal=0x202327,iron=0x2e2925
const ivory=0xddccaf,tan=0xb09a7a,brown=0x5d4739,lime=0xc39f62,slate=0x323d3b
const caps=0x9e3935,bronze=0xb5894e,deep=0x181a19,white=0xe3dac6
const street=p=>['rq-street',p.map((v,i)=>960*v/(i%2?1437:1920))]
const niche=p=>['rq-niche',p.map((v,i)=>960*v/(i%2?850:1280))]
const cell=street([1265,352,1401,343,1405,611,1270,610])
const sandstone=street([1281,631,1397,633,1392,751,1285,707])
const stoneScroll=street([1631,596,1810,594,1801,723,1653,712])
const sage=street([1631,93,1817,85,1819,510,1631,514])
const sageFront=street([1489,305,1619,114,1620,516,1509,639])
const cabinet=street([1338,1251,1396,1243,1397,1391,1340,1405])
const honey=street([484,277,589,265,596,611,481,621])
const bayside=street([1253,802,1308,794,1308,1022,1257,1017])
const fan=street([1694,879,1804,875,1793,966,1695,985])
const panel=street([1698,1001,1797,960,1799,1415,1697,1423])
const stoneWall=street([35,857,68,859,83,1196,26,1207])
const posts=street([97,862,221,871,185,1180,117,1190])
const shield=street([135,633,259,648,260,803,117,794])
const leaf=street([47,663,128,630,114,795,53,801])
const returnLeaf=niche([149,607,242,594,235,706,129,719])
const screen=niche([943,456,993,418,1005,489,958,526])
const flank=niche([1003,414,1062,418,1080,484,1015,478])
const joinery=niche([878,551,1007,487,1027,630,891,692])
const darkFront=niche([516,589,571,582,570,722,517,763])
const blackSide=niche([567,575,630,570,637,729,570,718])
const glassSash=niche([759,622,805,600,809,711,770,725])
const upperPane=niche([843,159,950,35,957,87,843,202])
const sky=niche([1043,3,1074,2,1084,52,1047,65])

// A small oblique frame allows the corner figures, bowed fronts and
// handrails to face their actual tangent instead of the building normal.
function frame(w,f,piece,u=0,d=0,a=0){
  const [x,z]=f.at(u,d),yaw=f.yaw+a,c=Math.cos(yaw),s=Math.sin(yaw)
  const at=(u,d=0)=>[x+c*u+s*d,z-s*u+c*d]
  const r={at,yaw,L:f.L,grade:x=>w.ground(...at(x)),
    box(u,y,d,b,h,t,m,tilt=0,pitch=0){const [x,z]=at(u,d);w.box(x,y,z,b,h,t,m,yaw,tilt,pitch)},
    solid(u,y,d,g,m){const [x,z]=at(u,d);w.mesh(g,m,x,y,z,yaw)},
    ball(u,y,d,b,h,t,m,n=7){const [x,z]=at(u,d);w.ball(x,y,z,b,h,t,m,n)},
    column(u,y,d,t,b,h,m,n=9){const [x,z]=at(u,d);w.cyl(x,y,z,t,b,h,m,n)}}
  r.bar=(u,y,d,b,h,t,m,ang=0)=>piece?piece(r,u,y,d,b,h,t,m,true,ang):r.box(u,y,d,b,h,t,m,ang)
  r.map=sheet(w,r);r.piece=piece
  return r
}
function line(f,x,y,d,b,h,t,m){
  for(const a of signs){
    f.bar(x+a*b/2,y,d,t,h+t,t,m)
    f.bar(x,y+a*h/2,d,b,t,t,m)
  }
}
function cable(f,points,r,m,n=points.length*2){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(path,n,r,5),m)
}
function spiral(f,x,y,d,r,t,m,side=false,wrap=1.31){
  const pts=[]
  for(let i=0;i<=20;i++){
    const a=wrap*2*pi*i/20,k=r*(.061+.939*i/20),du=Math.cos(a)*k
    pts.push([x+(side?0:du),y+Math.sin(a)*k,d+(side?du:0)])
  }
  cable(f,pts,t,m,20)
}
function cornice(f,x,y,b,d,m=stone){
  for(const [v,h,k,c] of [[-.094,.084,.641,old],[-.027,.057,.734,m],[.026,.049,.922,m],[.081,.065,1,pale]])
    f.box(x,y+v,d*k*.5,b,h,d*k,c)
}
function arc(f,x,y,d,r,h,t,b,m){
  const p=new T.Shape()
  p.absellipse(0,0,r+t,h+t,0,pi);p.absellipse(0,0,r,h,pi,0,true);p.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(p,{depth:b,curveSegments:10,bevelEnabled:false}),m)
}
function dome(f,x,y,d,r,h,c){f.solid(x,y,d,new T.CircleGeometry(1,24,0,pi).scale(r,h,1),c)}
function stoneDisc(f,x,y,d,r,c){
  f.solid(x,y,d,new T.CylinderGeometry(r,r,.038,18).rotateX(pi/2),c)
}

// Profiles traced on the 1920-pixel Commons rendering. Each cross section
// has its own centre and depth. Texture coordinates follow the carved face,
// while the returning half of the cloak borrows the opposite 2012 view.
function roque(w,F){
  const f=frame(w,F,F.piece,-.034,.029,-.682),g=F.grade(0),base=g+3.076,k=.00368
  const {box,map,bar,ball,column}=f
  const slab=(h,w,t,d,m)=>box(0,g+h,d,w,t,d*2+.054,m)
  // Stone console rising from the paired corner pilasters.
  for(const [v,b,h,d,m] of [[.031,.914,.65,.158,old],[.416,.973,.135,.196,stone],[.527,.916,.086,.188,pale],
    [.629,.832,.129,.175,stone],[2.236,.898,.144,.214,old],[2.334,.997,.084,.242,stone],[2.414,1.016,.058,.255,pale],
    [2.463,.932,.059,.222,stone],[2.702,.912,.487,.223,stone],[2.973,1.074,.109,.281,old],[3.036,1.117,.077,.302,pale]])
    slab(v,b,h,d,m)
  const taper=new T.CylinderGeometry(.482,.325,1.574,8,1,false,pi/8)
  f.solid(0,g+1.407,.015,taper,stone)
  map(...posts,0,g+.656,.318,.433,1.524,{gain:1.364,relief:(s,v)=>.131*v-.034*(s*2-1)**2})
  for(const t of signs){
    box(t*.241,g+1.411,.383,.033,1.537,.048,stone,-.045*t,.085)
    for(let j=0;j<3;j++)column(t*(.246+j*.058),g+2.712,.456,.022,.019,.369,pale,7)
    map(...returnLeaf,t*.458,g+2.482,.184,.486,.444,{side:t,gain:[1.56,1.392,1.172]})
    map(...leaf,t*.364,g+2.494,.497,.222,.455,{mirror:t===1,gain:1.24})
    spiral(f,t*.393,g+2.806,.52,.098,.024,stone)
    for(let j=0;j<3;j++)ball(t*(.176+j*.084),g+2.922,.497,.078,.074,.062,stone,6)
  }
  const s=new T.Shape()
  s.moveTo(0,-.31);s.bezierCurveTo(.39,-.111,.149,-.055,.321,.158)
  s.lineTo(.203,.29);s.lineTo(-.179,.295);s.lineTo(-.314,.139)
  s.bezierCurveTo(-.181,-.033,-.362,-.109,0,-.31)
  f.solid(0,g+2.722,.478,new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false,curveSegments:5}),pale)
  map(...shield,0,g+2.428,.565,.564,.594,{gain:1.431,sx:9,sy:10,relief:(s,t)=>.052*Math.sin(pi*s)*Math.sin(pi*t)})
  for(const t of signs){
    spiral(f,t*.218,g+2.881,.598,.086,.018,stone)
    spiral(f,t*.174,g+2.538,.578,-.066,.017,stone)
  }
  const sculpt=(rows,fold=.01,back=false)=>{
    const n=16,pos=[],uv=[],col=[],idx=[]
    for(const [j,[py,l,r,d,radius]] of rows.entries()){
      for(let i=0;i<=n;i++){
        const a=i*pi/n,c=Math.cos(a),sn=Math.sin(a),px=l+(r-l)*(1-c)*.5
        const u=(px-143)*k,y=(624-py)*k,z=d+(back?-1:1)*(radius+fold*Math.sin(7*a+py*.004))*sn
        pos.push(u,y,z)
        if(back)uv.push((193+((px-36)/243)*127)/1280,1-(138+(py-49)*.71)/850)
        else uv.push(px/1920,1-py/1437)
        col.push(1.393,1.351,1.272)
        if(j===0||!i)continue
        const z0=j*(n+1)+i,q=z0-n-1
        if(back)idx.push(q-1,q,z0,q-1,z0,z0-1)
        else idx.push(q-1,z0,q,q-1,z0-1,z0)
      }
    }
    const g=new T.BufferGeometry()
    for(const [key,arr,len] of [['position',pos,3],['uv',uv,2],['color',col,3]])g.setAttribute(key,new T.Float32BufferAttribute(arr,len))
    g.setIndex(idx);g.computeVertexNormals()
    const src=back?'rq-niche':'rq-street'
    const tag=src+' statue'
    if(!w.mats[tag]){
      const m=(w.mats[src]??w.mats.light).clone()
      m.name=tag;m.vertexColors=true;m.side=T.DoubleSide
      if(m.map){m.emissiveMap=m.map;m.emissive.set(0xffffff);m.emissiveIntensity=.072}
      w.mats[tag]=m
    }
    f.solid(0,base,0,g,w.mats[tag])
  }
  const relief=(a,v)=>{sculpt(a,v);sculpt(a,v,true)}
  relief([[130,109,166,.221,.099],[153,103,183,.226,.132],[169,76,198,.26,.171],[201,67,218,.26,.211],
    [255,61,227,.23,.225],[295,49,213,.206,.232],[347,46,210,.19,.254],[398,49,183,.18,.241],
    [468,52,149,.167,.188],[513,54,117,.174,.166],[551,57,111,.184,.136],[609,59,128,.212,.126],[625,53,149,.23,.133]],.024)
  relief([[275,135,220,.207,.121],[349,132,228,.222,.134],[412,151,227,.29,.14],
    [452,168,224,.318,.12],[477,175,220,.313,.087],[541,184,232,.303,.103],[587,199,234,.348,.068],
    [613,204,245,.379,.096],[625,199,264,.4,.118]],.006)
  relief([[51,121,150,.267,.039],[58,111,157,.27,.085],[71,101,168,.276,.119],
    [91,97,173,.284,.151],[112,96,178,.291,.16],[136,99,173,.287,.143],[153,104,168,.301,.117],[171,128,155,.321,.044]],.008)
  for(let i=0;i<24;i++){
    const a=.324+(4.56*i)/23,r=.182+.013*Math.cos(i*8.126)
    bar(-.044+Math.cos(a)*r,base+1.982+Math.sin(a)*r,.169,.011,i%3?.143:.189,.018,0x594832,a-pi/2)
  }
  // The outstretched hand, staff, dog and forward knee remain in relief
  // from the narrow walkway as well as from the diagonal comparison view.
  relief([[175,81,137,.366,.034],[202,82,137,.391,.078],[219,91,174,.429,.088],
    [238,128,199,.451,.089],[257,165,207,.466,.058],[271,181,208,.473,.039]],.005)
  relief([[224,197,228,.25,.036],[271,208,251,.269,.09],[302,231,278,.259,.079],
    [328,252,300,.261,.078],[342,265,331,.269,.062],[361,296,346,.275,.051],
    [376,322,363,.278,.043],[392,340,377,.273,.032],[405,363,385,.28,.016]],.004)
  for(let i=0;i<4;i++)ball(.862+i*.013,base+.841-.014*i,.272+i*.016,.047,.01,.012,pale,5)
  const pt=(x,y,d)=>[(x-143)*k,base+(624-y)*k,d]
  cable(f,[pt(131,623,.466),pt(195,247,.529),pt(223,69,.509)],.016,0xb19b79)
  for(const [x,y,z,rx,ry,rz] of [[.377,.125,.207,.091,.139,.082],[.374,.234,.261,.085,.087,.097],
    [.407,.215,.283,.061,.037,.094],[.352,.235,.294,.045,.062,.027],[.331,.068,.279,.026,.079,.022],
    [.413,.07,.252,.023,.079,.027]])ball(x,base+y,z,rx,ry,rz,stone,6)
  ball(.41,base+.193,.366,.039,.024,.026,ivory)
  for(const q of signs){
    cable(f,[[0,base+.027,.58],[q*.238,base+.112,.576],[q*.351,base+.028,.568],[q*.487,base+.169,.499]],.008,iron)
    spiral(f,.472*q,base+.118,.483,.056,.007,iron)
  }
  w.block(...f.at(0,.21),.951,.531,f.yaw)
}

// All cases have an actual underside, a projecting roof and glazed returns.
// Flared and bowed galleries follow a polygonal plan measured bay by bay.
function consoleBlock(f,x,y,d,ornate,m=pale){
  const p=new T.Shape(),r=ornate?.19:.153
  p.moveTo(.014,0);p.lineTo(d,0);p.lineTo(d,-.182)
  if(ornate){
    p.bezierCurveTo(d,-.506,d*.63,-.534,d*.542,-.382)
    p.bezierCurveTo(d*.341,-.413,d*.31,-.686,d*.14,-.705)
  }else p.bezierCurveTo(d*.941,-.523,d*.426,-.382,d*.217,-.582)
  p.lineTo(.019,ornate?-.726:-.582);p.closePath()
  f.solid(x+r,y,0,new T.ExtrudeGeometry(p,{depth:2*r,bevelEnabled:false,curveSegments:6}).rotateY(-pi/2),m)
  f.box(x,y-.017,d/2,r*2+.083,.089,d+.047,stone)
  if(ornate)for(const t of signs){
    spiral(f,x+t*(r+.003),y-.219,d-.223,.157,.016,0xaa906a,true)
    f.map(...stoneScroll,x+t*(r+.006),y-.415,d-.273,.55,.342,{side:t,gain:1.207})
  }
  else f.map(...sandstone,x,y-.235,d+.003,r*2,.17,{gain:1.197})
}
function gallery(w,f,x,y,b,h,d,c,opt={}){
  const {bow=0,n=4,red=false,bright=false,trim=false,open=false}=opt
  const {bar,box,map}=f
  const light=c===ivory||c===mint||c===lime
  const fill=c===mint?sage:c===ivory?honey:c===brown?flank:c===coal?cell:blackSide
  const count=b>3.751?4:b>2.533?3:2
  const low=h*.369,head=h-.114,r=low+(head-low)*(opt.single?.978:.722)
  const zAt=t=>d+bow*(1-(t*2)**2)
  const point=t=>[x+t*b,zAt(t)]
  for(let j=0;j<count;j++){
    const a=(j/(count-1)-.5)*(b-.42)/b
    consoleBlock(f,x+a*b,y-.151,zAt(a)-.074,!!bow||trim,light?stone:pale)
  }
  const profile=(a,t,o,m)=>{
    if(!bow){box(x,y+a,(d+o)*.5,b+o,t,d+o,m);return}
    const p=new T.Shape()
    p.moveTo(-b/2-o/2,0);p.lineTo(b/2+o/2,0)
    for(let j=0;j<=n;j++){
      const v=.5-j/n
      p.lineTo(v*(b+o),zAt(v)+o)
    }
    p.closePath()
    f.solid(x,y+a+t/2,0,new T.ExtrudeGeometry(p,{depth:t,bevelEnabled:false}).rotateX(pi/2),m)
  }
  profile(-.112,.141,.069,stone)
  profile(-.039,.077,.118,pale)
  profile(h/2,h,-.039,c)
  profile(h-.071,.092,.061,c)
  profile(h+.013,.073,.117,c)
  profile(h+.079,.067,.176,red?caps:c)
  for(const t of signs){
    const u=x+t*b/2
    map(...(bright&&t>0?bayside:fill),u+t*.005,y+.027,d/2,d-.026,h-.146,
      {side:t,gain:bright&&t>0?[.621,1.263,.753]:light?1.187:1.352})
    if(bright&&t>0){
      box(u+.014,y+(head+low)/2,d*.544,.014,head-low-.117,d*.702,0x487438)
      map(...street([1328,808,1374,808,1375,897,1326,899]),u+.023,y+low+.063,d*.544,d*.69,head-low-.153,{side:t,gain:.96})
    }
    for(const dz of [.093,d-.029])bar(u,y+h/2,dz,.073,h,.081,c)
    for(const a of [.076,low-.035,low,head])bar(u,y+a,d/2,.077,.063,d,c)
    if(!opt.single)bar(u,y+r,d/2,.073,.054,d,c)
    if(c===coal)bar(u,y+h/2,d/2,.067,h,.052,c)
  }
  // A bowed case is glazed a pane at a time so its glass catches moving reflections.
  for(let j=0;j<n;j++){
    const [a,p]=point(j/n-.5),[z,q]=point((j+1)/n-.5)
    const l=Math.hypot(z-a,q-p),u=(a+z)/2,depth=(p+q)/2
    const v=frame(w,f,f.piece,u,depth,-Math.atan2(q-p,z-a))
    const tint=light?[.96,.978,.943]:c===oxide?[1.183,.896,.817]:[.85,.901,.943]
    v.box(0,y+h/2,-.029,l+.014,h-.071,.063,c)
    v.map(...(c===mint?sageFront:c===brown?(b>4?upperPane:screen):darkFront),0,y+low,.01,l-.019,head-low,
      {gain:tint,mirror:j%2===1,sx:2,sy:3})
    if(!opt.single)v.map(...(j%3?screen:sky),0,y+r,.014,l-.037,head-r-.044,{gain:light?.875:.513,sx:2,sy:2})
    v.map(...joinery,0,y+.091,.011,l-.024,low-.184,{gain:c===jade?[.23,.639,.548]:c===mint?[1.107,1.576,1.542]:
      c===oxide?[.8,.292,.258]:light?[1.571,1.272,.937]:[.378,.506,.489],sx:2,sy:2})
    line(v,0,y+low/2,.032,l-.121,low-.286,.027,c)
    for(const a of [.048,low-.055,low,head])v.bar(0,y+a,.055,l+.036,.059,.084,c)
    if(!opt.single)v.bar(0,y+r,.046,l+.031,.058,.063,c)
    v.bar(-l/2,y+h/2,.043,.061,h-.127,.066,c)
    if(j===n-1)v.bar(l/2,y+h/2,.043,.061,h-.124,.066,c)
    if(open&&j===1){
      v.box(0,y+(r+low)/2,.029,l-.045,r-low-.05,.028,deep)
      const sash=frame(w,v,v.piece,l/2-.026,.063,.991)
      line(sash,-l*.466,y+(r+low)/2,0,l*.917,r-low-.063,.048,c)
      glass(w,sash,-l*.466,y+low+.064,.009,l*.803,r-low-.151)
    }else glass(w,v,0,y+low+.047,.031,l-.071,head-low-.068)
  }
  if(open){
    for(const t of signs)box(x+t*(b/2-.042),y+h-.296,d+.23,.028,.024,.563,iron,0,.238)
    bar(x,y+h-.361,d+.503,b,.036,.031,ivory)
  }
}
function windows(f,x,y,b,h,c,shutter=false,arch=false){
  const {box,bar}=f
  box(x,y+h/2,.061,b,h,.104,deep)
  for(const t of signs){
    box(x+t*(b/2+.074),y+h/2,.08,.164,h+.237,.18,stone)
    bar(x+t*(b/2+.007),y+h/2,.17,.051,h+.106,.054,tan)
  }
  box(x,y-.064,.142,b+.389,.148,.301,stone)
  box(x,y-.015,.175,b+.432,.053,.369,pale)
  box(x,y+h+.049,.083,b+.323,.118,.186,stone)
  if(arch){
    dome(f,x,y+h,.132,b*.647,.287,0xa99373)
    arc(f,x,y+h,.027,b*.669,.25,.105,.235,stone)
    arc(f,x,y+h,.037,b*.67,.327,.066,.303,pale)
  }
  if(shutter){
    for(const t of signs){
      const u=x+t*b/4
      box(u,y+h/2,.137,b/2-.023,h-.023,.053,c)
      line(f,u,y+h/2,.185,b/2-.074,h-.086,.042,c)
      for(let i=0;i<18;i++)bar(u,y+.089+i*(h-.172)/17,.186,b/2-.13,(h-.197)/25,.034,c)
      bar(u,y+h*.536,.2,b/2-.078,.076,.041,c)
    }
  }else{
    f.map(...glassSash,x,y,.125,b-.037,h,{gain:1.201})
    line(f,x,y+h/2,.153,b-.063,h-.061,.053,c)
    bar(x,y+h/2,.16,.046,h,.053,c)
    for(let j=1;j<=3;j++)bar(x,y+h*j/4,.155,b-.03,.036,.032,c)
  }
}
function braid(f,x,y,b,d,h,c=iron){
  const n=14
  let prev
  for(let j=0;j<=n;j++){
    const a=j*pi/n,u=x-b*Math.cos(a)/2,z=d*.942*Math.sin(a)+.094
    f.bar(u,y+h/2,z,.021,h,.019,c)
    if(j%2)f.solid(u,y+.523*h,z,new T.TorusGeometry(.094,.01,4,11).rotateY(pi/2-a),c)
    if(prev)for(const v of [.032,.145,h-.102,h]){
      const du=u-prev[0],dz=z-prev[1]
      const l=Math.hypot(du,dz)
      f.solid((u+prev[0])/2,y+v,(z+prev[1])/2,new T.BoxGeometry(l+.018,.031,.036).rotateY(-Math.atan2(dz,du)),c)
    }
    prev=[u,z]
  }
}
function openRail(f,x,y,b,c=iron){
  windows(f,x,y+.081,Math.min(1.195,b-.114),2.189,c)
  f.solid(x,y-.021,.032,new T.CylinderGeometry(1,1,.141,18,1,false,-pi/2,pi).scale(b*.544,1,.75),pale)
  braid(f,x,y+.04,b,.657,.902,c)
}
function balustrade(f,x,y,b){
  for(let j=0;j<7;j++){
    const u=x+(.5-j/6)*(b-.14)
    f.column(u,y+.234,.194,.049,.076,.409,stone,6)
    f.ball(u,y+.162,.193,.087,.082,.087,stone,5)
  }
  for(const h of [.025,.465])f.box(x,y+h,.17,b+.195,.095,.352,pale)
}
function pipe(f,x,top,c=0x84644d){
  const a=f.grade(x)-.135
  f.column(x,(top+a)/2,.119,.044,.052,top-a,c)
  for(let y=a+.83;y<top;y+=2.487){
    f.column(x,y,.119,.058,.059,.071,c)
    f.box(x,y-.064,.084,.131,.028,.114,iron)
  }
}
const titleRows=[
  ['CITY BAZAAR','#413c2e','italic bold 113px Georgia'],['& STATIONERY','#463c30','bold 58px Georgia'],
  ['Canon','#842620','bold 157px Georgia'],['PHOTO  COPY','#212224','bold 97px Arial'],
  ['SERVICE','#212224','bold 97px Arial'],['14','#1e1916','bold 145px Georgia'],
  ['15','#211e19','bold 151px Georgia'],['168','#21201f','bold 129px Georgia'],
  ['172','#dfc495','bold 148px Georgia'],['174','#bda976','bold 135px Georgia'],
  ['P','#781e1d','bold 154px Arial'],['TRIQ SANT’ ORSLA','#282421','bold 65px Georgia']
]
function label(w,f,i,x,y,d,b,h,side=0){
  if(!w.mats.roqueText){
    const a=document.createElement('canvas');a.width=768;a.height=titleRows.length*194
    const c=a.getContext('2d');c.textAlign='center';c.textBaseline='middle'
    titleRows.forEach(([s,fill,font],i)=>{
      c.fillStyle=fill;c.font=font;c.fillText(s,384,(i+.5)*194,749)
    })
    const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.roqueText=new T.MeshStandardMaterial({name:'St Christopher · letters',map,alphaTest:.222,roughness:.88,side:T.DoubleSide})
  }
  const a=new T.PlaneGeometry(b,h).rotateY(side*pi/2),uv=a.getAttribute('uv')
  for(let j=0;j<uv.count;j++)uv.setY(j,1-(i+1-uv.getY(j))/titleRows.length)
  f.solid(x,y,d,a,'roqueText')
}
function lintel(f,x,y,b,h,m){
  for(const t of signs){
    f.box(x+t*(b/2+.081),y+h/2-.086,.092,.177,h+.231,.196,m)
    f.box(x+t*(b/2+.024),y+h/2,.176,.056,h,.061,m)
    f.box(x+t*(b/2+.084),y+h-.006,.132,.224,.116,.272,m)
  }
  f.box(x,y-.091,.115,b+.163,.225,.238,old)
  f.box(x,y-.019,.173,b+.089,.066,.345,pale)
}
function gate(f,x,y,b,h,c,opt={}){
  const {box,bar}=f,stoneType=opt.worn?old:stone,arched=opt.arched??true
  lintel(f,x,y,b,h,stoneType)
  box(x,y+h/2,.046,b,h,.088,deep)
  if(arched){
    const rise=opt.rise??Math.min(b*.477,.766)
    dome(f,x,y+h,.09,b/2,rise,deep)
    if(opt.mesh)f.map(...fan,x,y+h,.098,b-.016,rise-.009,{outer:t=>Math.sqrt(Math.max(0,1-(2*t-1)**2)),sx:12,gain:1.169})
    else for(let i=1;i<12;i++){
      const a=pi*i/12,u=Math.cos(a)*b/2,z=Math.sin(a)*rise
      bar(x+u/2,y+h+z/2,.126,.017,Math.hypot(u,z),.023,opt.light?ivory:iron,-Math.atan2(u,z))
      if(i%2===0)f.solid(x+u*.771,y+h+z*.791,.136,new T.TorusGeometry(.061,.009,4,8),opt.light?ivory:iron)
    }
    arc(f,x,y+h,.017,b/2,rise,.162,.197,stoneType)
    arc(f,x,y+h,.196,b/2-.004,rise-.005,.049,.048,lightStone(opt))
    if(opt.key)box(x,y+h+rise+.061,.153,.175,.228,.312,pale)
  }else cornice(f,x,y+h+.122,b+.412,.272)
  for(const t of signs){
    const u=x+t*b/4
    box(u,y+h/2,.101,b/2-.022,h-.039,.042,c)
    if(opt.photo)f.map(...panel,u,y+.046,.124,b/2-.039,h-.086,{gain:1.492,mirror:t===1})
    if(!opt.plain){
      for(const j of [.241,.708])line(f,u,y+j*h,.137,b/2-.133,h*.408,.037,c)
    }else for(let j=-1;j<=1;j++)bar(u+j*b*.134,y+h/2,.127,.009,h-.091,.009,steelColour(c))
    f.ball(x+t*b*.129,y+1.048,.152,.027,.038,.028,opt.photo?bronze:iron,6)
    bar(x+t*b*.129,y+1.048,.135,.034,.105,.026,iron)
  }
  box(x,y+h-.028,.134,b,.066,.065,c)
  box(x-b*.197,y+.778,.14,.183,.067,.036,iron)
  bar(x-b*.197,y+.781,.161,.134,.012,.004,bronze)
}
function lightStone(opt){return opt.worn?stone:pale}
function steelColour(c){return c===jade?0x1d3531:0x39322e}
function shutterBox(f,x,y,b,h,c){
  f.box(x,y+h/2,.066,b,h,.125,c)
  for(const t of signs){
    line(f,x+t*b*.25,y+h/2,.142,b/2-.048,h-.046,.042,c)
    for(let j=0;j<15;j++)f.bar(x+t*b*.25,y+.065+j*(h-.128)/14,.146,b/2-.109,.032,.044,iron)
  }
}
function windowGrille(f,x,y,b,h,bow=false){
  f.box(x,y+h/2,.049,b,h,.087,0x352c27)
  for(const t of signs)f.box(x+t*b/2,y+h/2,.087,.108,h+.15,.173,stone)
  for(let j=-3;j<=3;j++){
    const u=x+b*.134*j
    if(bow)cable(f,[[u,y,.103],[u,y+.117,.311],[u,y+.39,.336],[u,y+.784,.167],[u,y+h,.146]],.013,iron,10)
    else f.bar(u,y+h/2,.134,.024,h,.027,iron)
  }
  for(const a of [.133,.375,.633,.871])f.bar(x,y+a*h,bow&&a<.4?.307:.147,b,.023,.024,iron)
  f.box(x,y-.023,.103,b+.193,.094,.228,pale)
}
function noPark(w,f,x,y,d){
  f.box(x,y,d,.132,.166,.014,white)
  label(w,f,10,x,y,d+.009,.248,.129)
  f.solid(x,y,d+.013,new T.TorusGeometry(.051,.007,5,13),caps)
  f.bar(x,y,d+.016,.009,.113,.011,caps,.76)
}
// No. 172. The double-sided blade and narrow head panel appear on
// VAL 254. The green service box and its worn face survive in the 2023 view.
function bazaar(w,f){
  const {box,bar,map}=f,x=shop.centre,g=f.grade(x),b=shop.width
  lintel(f,x,g+.091,b,2.723,pale)
  box(x,g+.041,-1.292,b,.097,2.927,old)
  box(x,g+1.44,-2.721,b,2.828,.127,0x54423a)
  box(x,g+2.822,-1.344,b,.115,2.683,0x6a5f55)
  const colours=[0xbcb09a,0x6b797a,0x983f2b,0xc39446,0xdac5a6,0x84725a,0x708776]
  for(const t of signs){
    box(x+t*.78,g+1.41,-1.351,.071,2.811,2.651,0x675c4b)
    box(x+t*.788,g+1.447,.028,.091,2.74,.173,0x15332d)
    box(x+t*.711,g+1.43,-.097,.055,2.638,.117,0x202923)
    for(let j=0;j<4;j++){
      const cy=g+.667+j*.406
      box(x+t*.661,cy,-1.717,.26,.052,1.568,brown)
      for(let k=0;k<12;k++){
        const h=.161+.041*((k*7+j*3)%5)
        bar(x+t*.665,cy+.029+h/2,-1.014-k*.122,.16,h,.105,colours[(k+j*5)%7])
      }
    }
    noPark(w,f,x+t*.778,g+1.729,.12)
    bar(x+t*.708,g+1.204,-.026,.035,.25,.039,bronze)
  }
  for(let j=0;j<2;j++)box(x,g+2.749,-1.041-j*1.091,.506,.027,.072,0xffefc3)
  box(x,g+.606,-2.207,1.014,1.039,.578,0x817866)
  box(x,g+1.156,-2.19,1.048,.057,.671,0xd2c7ae)
  for(let j=0;j<5;j++)bar(x+.067,g+1.207+j*.037,-2.148,.433,.031,.342,colours[(j+4)%7])
  for(let j=0;j<5;j++)bar(x-.463,g+.492+j*.18,-.335,.416,.031,.514,0x4d4b3e)
  for(let j=0;j<4;j++)box(x-.462,g+.556+j*.18,-.395,.364,.083,.287,colours[4+j%3])
  glass(w,f,x,g+.113,-.184,b-.216,2.534)
  box(x,g+2.706,.047,b+.086,.421,.242,creamStone)
  box(x,g+2.7,.178,b+.021,.373,.029,white)
  label(w,f,0,x,g+2.756,.201,1.383,.198)
  label(w,f,1,x,g+2.601,.201,1.202,.165)
  box(x,g+2.941,.149,b+.257,.071,.378,slate)
  label(w,f,8,x-.541,g+2.349,.091,.242,.105)
  const X=x-.793,Y=g+2.884
  box(X,Y,.603,.081,.58,1.127,slate)
  for(const t of signs){
    box(X+t*.043,Y,.609,.013,.51,1.052,white)
    for(const [i,v,width,height] of [[2,.127,.891,.226],[3,-.043,.868,.2],[4,-.154,.867,.187]])
      label(w,f,i,X+t*.056,Y+v,.607,width,height,t)
  }
  box(X,Y+.336,.598,.047,.038,1.208,iron)
  for(const d of [.272,.982])box(X,Y+.293,d,.029,.193,.028,iron)
  const u=x+1.194,z=.379,y=f.grade(u)
  box(u,y+.077,.326,.759,.207,.636,iron)
  box(u,y+.791,z,.691,1.279,.527,0x676c52)
  box(u,y+1.46,z,.716,.085,.544,0x65634d)
  for(const t of signs){
    map(...cabinet,u+t*.35,y+.168,z,.514,1.243,{side:t,mirror:t<0,gain:1.19})
    box(u+t*.322,y+.798,.649,.015,1.284,.016,slate)
  }
  map(...cabinet,u,y+.184,.646,.621,1.206,{gain:1.341})
  noPark(w,f,u,y+.821,.659)
  w.block(...f.at(u,z),.761,.634,f.yaw)
}
const creamStone=0xe1d0b1
function eaves(f,bays){
  for(let i=0;i<bays.length;){
    let j=i
    const top=bays[i].roof
    while(j+1<bays.length&&Math.abs(bays[j+1].roof-top)<.05)j++
    const a=bays[i].centre-bays[i].width/2,b=bays[j].centre+bays[j].width/2
    cornice(f,(a+b)/2,top-.281,b-a,.345)
    f.box((a+b)/2,top-.091,.136,b-a,.19,.301,pale)
    for(let u=a+.254;u<b-.103;u+=.531)f.bar(u,top-.471,.128,.12,.177,.173,ivory)
    i=j+1
  }
}
function crown(w,f,x,y){
  const {box}=f
  gate(f,x,y,1.352,2.591,jade,{arched:true,key:true})
  for(const t of signs){
    box(x+t*.829,y+1.547,.13,.182,3.158,.244,pale)
    for(const [v,b,h] of [[.075,.313,.322],[.236,.297,.096],[3.116,.239,.09],[3.211,.351,.124],[3.301,.408,.077]])
      box(x+t*.838,y+v,.167,b,h,.324,pale)
    spiral(f,x+t*1.014,y+2.943,.233,.124,.048,pale)
    cable(f,[[x+t*.842,y+2.429,.189],[x+t*.981,y+2.715,.219],
      [x+t*1.093,y+2.971,.235],[x+t*1.052,y+3.012,.234]],.045,pale)
  }
  box(x,y+3.144,.127,1.427,.497,.214,stone)
  arc(f,x,y+2.591,.184,.704,.648,.071,.112,pale)
  for(const k of [3.376,3.431])f.box(x,y+k,.238,.415,.054,.24,old)
  for(let i=-3;i<=3;i++){
    const u=x+i*.063
    f.column(u,y+3.53,.273,.029,.013,.173,stone,6)
    f.ball(u,y+3.629,.272,.035,.037,.042,pale,5)
  }
  for(const t of signs)f.solid(x+.112*t,y+3.509,.287,new T.TorusGeometry(.069,.019,4,10),old)
  stoneDisc(f,x+.532,y+2.241,.176,.088,0x514032)
  label(w,f,9,x+.532,y+2.241,.201,.136,.054)
}
function shelley(w,f){
  const x=34.536,g=f.grade(x),q=40.835,y=f.grade(q)
  gate(f,31.237,f.grade(31.237)+.095,1.39,2.571,0x734627,{arched:false})
  for(const t of signs){
    const u=31.237+t*.333
    f.solid(u,f.grade(31.237)+1.248,.183,new T.TorusGeometry(.064,.015,5,14),bronze)
    f.ball(u,f.grade(31.237)+1.309,.182,.047,.061,.058,bronze)
  }
  shutterBox(f,31.466,g+3.943,.829,1.479,slate)
  windows(f,31.466,g+7.341,1.224,2.249,slate)
  crown(w,f,x,g+.147)
  windows(f,x,g+4.084,1.412,2.338,brown)
  cornice(f,x,g+6.818,1.819,.375)
  windows(f,x,g+8.09,1.439,2.568,brown)
  cornice(f,x,g+11.046,1.929,.431)
  const u=37.136
  gate(f,u,f.grade(u)+.083,1.005,1.919,jade,{arched:false,plain:true})
  windowGrille(f,u,g+2.374,1.122,1.04)
  gate(f,q,y+.132,2.087,2.667,0x4a3c34,{worn:true,plain:true,photo:true,mesh:true,rise:.561})
  gallery(w,f,q,y+3.928,2.935,2.367,.921,mint,{n:3,single:true,trim:true})
  gallery(w,f,39.73,y+7.501,5.038,2.702,1.071,brown,{n:6,trim:true})
  for(const a of [38.28,41.063])windows(f,a,y+11.338,1.059,1.903,brown)
  cornice(f,39.581,y+10.359,5.72,.467)
  f.box(43.665,y+1.068,.069,1.269,3.548,.14,old)
  f.box(43.524,y+2.144,.172,.631,.451,.108,pale)
  f.box(43.524,y+2.144,.235,.554,.369,.034,0xbaad97)
  for(const t of signs)f.ball(43.524+t*.228,y+2.144,.267,.016,.017,.015,steelColour())
  f.box(43.519,y+1.201,.17,.329,.106,.139,iron)
  pipe(f,32.432,g+12.485,0xa27d57)
  cable(f,[[42.157,y+8.823,.106],[42.226,y+5.741,.155],[42.414,y+3.989,.202],[42.433,y+3.651,.193],
    [42.86,y+3.304,.097],[44.292,y+3.273,.101]],.021,iron,18)
}
function bazaarGroup(w,f){
  const x=shop.centre,g=f.grade(x)
  bazaar(w,f)
  gate(f,25.197,f.grade(25.197)+.095,1.01,2.203,0xc7bda8,{arched:false})
  windowGrille(f,25.197,g+2.443,1.012,.716)
  for(const t of signs)spiral(f,25.197+t*.202,g+2.818,.171,.182,.018,ivory)
  openRail(f,25.245,g+3.622,1.127,white)
  windows(f,25.093,g+7.132,1.119,2.313,slate)
  gallery(w,f,x,g+3.662,2.145,2.401,.749,slate,{n:3,bright:true,single:true})
  gallery(w,f,x,g+6.956,3.965,2.943,1.113,coal,{n:5})
  for(const a of [25.544,28.313,31.58]){
    windows(f,a,g+11.08,1.117,2.062,brown)
    if(a!==31.58)windows(f,a,g+14.594,1.041,1.704,slate,true)
  }
  pipe(f,24.083,g+12.91,0x7c7063)
}
function door168(w,f){
  const x=18.724,g=f.grade(x),y=g+.134
  for(const [u,b] of [[13.885,1.06],[23.611,1.125]]){
    gate(f,u,f.grade(u)+.116,b,2.093,iron,{arched:false,plain:true})
    windowGrille(f,u,f.grade(u)+2.481,.932,.593)
    gallery(w,f,u,g+4.229,1.997,2.478,.894,jade,{n:3,red:true,trim:true,open:u<16})
  }
  gate(f,16.089,f.grade(16.089)+.096,1.41,2.144,pineDark,{light:true})
  gate(f,21.572,f.grade(21.572)+.091,1.57,2.352,slate,{mesh:true})
  noPark(w,f,16.164,g+1.259,.155)
  noPark(w,f,21.834,g+1.637,.156)
  gate(f,x,y,1.899,2.979,0x212326,{mesh:true,rise:.874})
  for(const s of signs){
    const u=x+s*1.162
    f.box(u,y+1.55,.122,.298,3.271,.237,stone)
    f.box(u,y+1.391,.219,.062,2.845,.079,pale)
    for(const t of [.141,.271,2.802,2.984])f.box(u,y+t,.168,.394,.11,.34,pale)
    spiral(f,u,y+3.561,.254,.144,.048,stone)
    f.box(u,y+3.317,.123,.324,.661,.273,honeyStone)
  }
  arc(f,x,y+2.98,.158,1.156,1.057,.096,.187,stone)
  stoneDisc(f,x,y+4.046,.364,.273,stone)
  for(const s of signs)for(const p of [.114,.246])
    spiral(f,x+s*p,y+4.087+(p-.114)*2,.409,.138,.024,pale)
  f.box(x,y+4.39,.317,.298,.096,.243,pale)
  f.box(x-.775,y+2.441,.196,.217,.137,.049,creamStone)
  label(w,f,7,x-.775,y+2.441,.23,.164,.094)
  for(let i=-5;i<=5;i++)f.bar(x+i*.153,y+.429,.275,.023,.865,.024,iron)
  f.bar(x,y+.849,.274,1.826,.055,.054,iron)
  gallery(w,f,x,g+4.857,3.025,2.063,.71,slate,{n:6,bow:.484,single:true})
  gallery(w,f,x,g+7.943,3.874,2.841,1.085,coal,{n:5,trim:true})
  for(const u of [13.747,16.148,21.459,23.581]){
    const h=u<15||u>23?2.532:2.716
    if(u>15&&u<23)windows(f,u,g+4.624,1.158,2.152,slate)
    windows(f,u,g+7.979,1.236,h,slate,false,true)
    balustrade(f,u,g+7.256,1.331)
  }
  cornice(f,18.566,g+7.143,11.585,.339)
  for(const u of [14.102,16.182,18.742,21.245,23.58])windows(f,u,g+12.089,1.102,1.882,greyWood,true)
  pipe(f,12.68,g+13.68)
}
const honeyStone=0xb99d78,pineDark=0x254333,greyWood=0x625747
function topOfEast(w,f){
  const g=f.grade(2)
  for(let j=0;j<13;j++){
    f.box(.764,g+.154+j*.442,.136,j%2?1.516:1.441,.421,.281,old)
    f.box(.752,g+.356+j*.442,.162,1.456,.03,.346,stone)
  }
  cornice(f,.873,g+5.811,1.746,.461)
  cornice(f,1.033,g+6.138,2.045,.615)
  gallery(w,f,1.787,g+7.238,3.438,2.397,.852,slate,{n:6,bow:.356,trim:true})
  stoneDisc(f,.968,g+3.309,.328,.257,0x9a241f)
  f.box(.968,g+3.309,.361,.409,.077,.023,white)
  gate(f,3.467,f.grade(3.467)+.098,1.528,2.449,brown,{mesh:true,worn:true})
  gallery(w,f,4.381,g+3.826,2.293,2.575,.832,lime,{n:4})
  gate(f,6.713,f.grade(6.713)+.13,1.49,2.443,coal,{rise:.403})
  windowGrille(f,8.862,g+.416,1.201,2.229,true)
  gallery(w,f,8.747,g+3.708,2.273,2.518,.915,brown,{n:3})
  gallery(w,f,8.747,g+7.155,2.552,2.667,.981,lime,{n:3,trim:true,open:true})
  gate(f,11.233,f.grade(11.233)+.118,1.457,2.334,brown,{rise:.423})
  windows(f,6.307,g+7.224,1.072,2.335,brown)
  windows(f,11.276,g+4.121,1.202,2.027,brown,true)
  windows(f,11.276,g+7.261,1.202,2.137,brown,true)
  for(const u of [2.085,4.895,7.834,10.622])windows(f,u,g+10.845,1.237,2.023,greyWood,true)
  for(const u of [2.193,5.226])windows(f,u,g+14.586,1.26,1.987,greyWood)
}
function roqueHouse(w,f){
  const g=f.grade(3.636)
  roque(w,f)
  f.box(.282,g+6.59,.063,.535,13.978,.135,stone)
  f.map(...stoneWall,.252,g+.662,.135,.349,1.614,{gain:1.379})
  for(const [u,n] of [[1.812,5],[5.653,6],[9.559,null]]){
    const e=f.grade(u)+.077
    gate(f,u,e,1.452,n===5?2.537:2.674,n===6?brown:slate,{worn:n!==6,mesh:n===5,photo:n===6})
    if(n)label(w,f,n,u-.977,e+2.373,.218,.343,.139)
    if(n===5){
      f.box(u,e+3.551,.094,2.364,.284,.228,stone)
      cornice(f,u,e+3.788,2.479,.381)
      f.box(u,e+3.994,.164,2.579,.272,.333,pale)
    }
    if(n===6){
      for(const s of signs){
        f.box(u+s*1.021,e+1.857,.151,.333,3.835,.321,stone)
        f.box(u+s*1.024,e+.337,.213,.452,.894,.426,pale)
        f.box(u+s*1.018,e+3.574,.179,.467,.155,.39,stone)
      }
      for(const j of [-1,0,1])f.bar(u-1.053+j*.063,e+.738,.342,.031,.08,.093,iron)
      f.bar(u-1.053,e+.772,.353,.193,.021,.057,iron)
    }
  }
  gallery(w,f,5.614,g+4.395,3.678,2.982,.952,ivory,{n:5,bow:.385,trim:true,single:true})
  windows(f,1.792,g+4.929,1.374,2.193,greyWood)
  windows(f,9.231,g+4.859,1.389,2.267,brown,true)
  for(const u of [1.792,5.614,9.231]){
    windows(f,u,g+8.863,1.392,2.574,brown,u!==5.614)
    cornice(f,u,g+11.687,1.964,.332)
  }
  cornice(f,5.822,g+8.086,11.377,.275)
  pipe(f,10.926,g+13.558,0xb49872)
}
function westHouses(w,f){
  roqueHouse(w,f)
  const a=f.grade(15.004)
  gate(f,12.34,f.grade(12.34)+.118,1.345,2.717,brown,{arched:false,photo:true})
  gate(f,15.206,f.grade(15.206)+.091,1.815,2.778,slate,{key:true})
  gate(f,18.274,f.grade(18.274)+.095,1.407,2.676,brown,{mesh:true})
  windowGrille(f,20.539,a+.639,1.036,1.553)
  openRail(f,15.206,a+3.865,1.618)
  gallery(w,f,18.574,a+4.181,2.766,2.566,.923,oxide,{n:4,trim:true})
  gallery(w,f,13.044,a+7.417,2.486,2.437,.874,coal,{n:3})
  gallery(w,f,13.044,a+10.668,2.681,2.751,1.017,coal,{n:3,trim:true})
  for(const u of [12.4,20.862])windows(f,u,a+4.498,1.008,2.017,brown,true)
  windows(f,15.628,a+7.594,1.233,2.354,slate,true)
  windows(f,18.832,a+7.594,1.343,2.354,brown)
  cornice(f,16.214,a+10.126,9.584,.298)
  for(const u of [15.953,19.893])windows(f,u,a+10.884,1.329,2.447,slate,true)
  pipe(f,21.513,a+13.416,0x867661)
  // Successively smaller cases at the head of the photograph are partly
  // concealed. Keep the observed colours without naming the hidden houses.
  const z=f.grade(25.8)
  for(const [i,x] of [23.124,26.477,30.163,33.397,36.88,40.81,44.722].entries()){
    const g=f.grade(x),colour=[jade,brown,pineDark,slate,greyWood,jade,pineDark][i]
    if(i===2||i===5)windowGrille(f,x,g+.672,1.364,1.722,i===2)
    else gate(f,x,g+.133,i===3?1.856:1.425,2.633,colour,{arched:i!==4,mesh:i===0,key:i===3})
    const floor=i<3?z:f.grade(38.13)
    if(i===0||i===4)gallery(w,f,x,floor+3.982,2.418,2.552,.862,colour,{n:3,trim:true})
    else if(i===2)openRail(f,x,floor+4.026,1.581)
    else windows(f,x,floor+4.239,1.341,2.292,colour,i!==1)
    if(i===1||i===5)gallery(w,f,x,floor+7.729,i===1?3.092:2.789,2.656,.923,jade,{n:4})
    else windows(f,x,floor+7.824,1.33,2.183,colour,i%2===0)
    windows(f,x,floor+11.167,1.241,1.779,colour,i%3!==0)
  }
  cornice(f,26.687,z+7.047,10.029,.235)
  cornice(f,39.591,f.grade(38.13)+7.029,15.617,.267)
  pipe(f,32.014,f.grade(32.014)+13.361)
  pipe(f,46.834,f.grade(46.834)+13.616,0x816748)
}
export function roqueStreet(w,f,id,edge,bays,piece){
  if(!((id===west&&edge===5)||(id===east&&edge===3)))return false
  const face=frame(w,f,piece)
  eaves(face,bays)
  if(id===west)westHouses(w,face)
  else {
    topOfEast(w,face)
    door168(w,face)
    bazaarGroup(w,face)
    shelley(w,face)
  }
  return true
}
