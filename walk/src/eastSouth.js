import * as T from 'three'
import {glass,surface} from './storefront.js'
import {sheet} from './republic.js'

// Face 2 of 261426820. Looking at the building from the road, the mouth of
// the lane is on the left. North Street is at the far right. All heights are
// absolute, so the stone courses and balustrades stay level over the hill.
const both=[-1,1],rock='stone',ivory='light',aged='dark'
const iron=0x302e2c,lead=0x645750,bronze=0x734835,cream=0xe6dcc9
const umber=0x665138,mustard=0xca9c55,olive=0x393c24,teal=0x3a514c
const rust=0x86392b,grey=0x8f918b,shade=0x272627,ochre=0xb59362
const club=q=>['es-club',1920,1275,q]
const flyscreen=club([830,65,972,173,987,434,831,357])
const board=club([223,484,409,552,346,1011,159,993])
const shutter=club([477,878,872,966,864,1255,456,1218])
const spec=(name,H,pts)=>[name,pts.map((v,k)=>960*v/(k%2?H:1920))]
const west=q=>spec('nc-republic',1276,q),greyHouse=q=>spec('nc-laundry',1280,q)
const lightPane=west([283,62,389,114,388,251,282,218])
const amberGlass=west([794,394,940,453,940,557,794,510])
const returnGlass=west([745,399,784,395,784,500,745,506])
const amberWood=west([803,538,854,555,854,602,803,585])
const blueGlass=greyHouse([1661,229,1769,106,1768,338,1662,427])
const blueWood=greyHouse([1786,392,1876,400,1877,497,1787,492])
const louvre=west([778,91,808,112,808,221,778,198])

function cable(f,points,r,m=iron){
  const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
  f.solid(0,0,0,new T.TubeGeometry(path,points.length*3,r,5,false),m)
}
function rod(f,a,b,r,m){
  const A=new T.Vector3(...a),B=new T.Vector3(...b),mid=A.clone().lerp(B,.5)
  const g=new T.CylinderGeometry(r,r,A.distanceTo(B),6,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize()))
  f.solid(mid.x,mid.y,mid.z,g,m)
}
function consoleStone(f,x,y,d,heavy=false){
  // Side profile of the double chamfered balcony consoles and the slimmer,
  // concave ogee supports of the next house.
  const s=new T.Shape()
  s.moveTo(.007,0);s.lineTo(d,0);s.lineTo(d,-.126)
  if(heavy){
    s.lineTo(d*.94,-.311);s.lineTo(d*.53,-.608);s.lineTo(.067,-.608)
  }else{
    s.lineTo(d*.85,-.21);s.bezierCurveTo(d*.66,-.241,d*.71,-.468,d*.41,-.482)
    s.quadraticCurveTo(.166,-.505,.156,-.607)
  }
  s.lineTo(.007,-.61);s.closePath()
  const thick=heavy?.312:.247
  const g=new T.ExtrudeGeometry(s,{depth:thick,bevelEnabled:false,curveSegments:4}).rotateY(-Math.PI/2)
  f.solid(x+thick/2,y,0,g,heavy?rock:ivory)
}
const turn=new T.LatheGeometry([[.078,0],[.077,.048],[.055,.072],[.082,.165],[.077,.209],
  [.042,.355],[.034,.442],[.052,.477],[.072,.484],[.075,.529]].map(a=>new T.Vector2(...a)),8)
function balustrade(f,x,y,b){
  const {box}=f
  const d=.882
  for(const [v,h,k,m] of [[-.184,.084,.922,aged],[-.101,.135,.999,rock],[-.032,.066,1.052,ivory]])
    box(x,y+v,k*d*.5,b+k-.89,h,k*d,m)
  for(const s of both){
    const u=x+s*(b*.5-.228)
    for(const a of both)consoleStone(f,u+a*.141,y-.205,d-.032,true)
    box(u,y+.395,.464,.47,.791,.853,rock)
    box(u,y+.45,.892,.454,.593,.046,ivory)
    box(u,y+.071,.912,.483,.126,.116,rock)
    box(u,y+.78,.461,.51,.078,.941,ivory)
  }
  for(let k=0;k<8;k++)f.solid(x+((k+.5)/8-.5)*(b-.944),y+.137,.794,turn,ivory)
  box(x,y+.063,.812,b,.147,.208,rock)
  box(x,y+.69,.817,b+.034,.104,.174,ivory)
  box(x,y+.767,.832,b+.106,.078,.235,rock)
  box(x,y+.824,.84,b+.125,.045,.243,ivory)
}

// Register the four outer edges of the cloth separately. The photographed
// red lion and inscription bend with the fabric. The red and white companion
// is obscured at the hoist, so its broad stripes are geometry colours.
function supporters(w,f,x,y){
  const bright=w.mats['es-club']
  for(let j=0;j<2;j++){
    const u=x+j*1.184,base=y-.1*j
    const start=[u,base,.45],end=[u+.08,base+1.814,2.127]
    rod(f,start,end,.0165,0x595455)
    f.ball(...end,.036,.035,.041,lead,6)
    // Integrate a unit tangent along each strip, rather than stretching
    // the photograph as the breeze changes. Each row stays pinned to the
    // same point on the sloping mast and keeps its original cloth length.
    const columns=24,rows=12
    const g=new T.PlaneGeometry(1,1,columns,rows),{position:p,uv}=g.attributes
    if(!j){
      for(let i=0;i<uv.count;i++){
        const s=uv.getX(i),t=uv.getY(i)
        const a=1152+189*t,b=1484+50*t+16*Math.sin(t*Math.PI)
        const top=374-252*t,tail=573-63*t-36*Math.pow(t,5)
        uv.setXY(i,(a+(b-a)*s)/1920,1-(top+(tail-top)*s+5*Math.sin(s*5)*t)/1275)
      }
    }else{
      // Four bands drape across the same continuous mesh.
      const count=columns*3*6
      for(let k=0;k<4;k++)g.addGroup(k*count,count,k%2)
    }
    const stripes=j?[0xece5db,0xba2422].map(color=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.94})):null
    const mesh=new T.Mesh(g,stripes??bright)
    const [X,Z]=f.at(u,.45)
    mesh.name=j?'Valletta · striped flag':'Valletta · lion flag'
    mesh.position.set(X,base,Z);mesh.rotation.y=f.yaw
    mesh.castShadow=mesh.receiveShadow=true
    p.setUsage(T.DynamicDrawUsage)
    function flutter(time){
      const camera=w.camera?.position
      if(camera&&time&&Math.hypot(camera.x-X,camera.z-Z)>110)return
      const gust=.5+.32*Math.sin(time*1.26)+.18*Math.sin(time*2.6)
      for(let r=0;r<=rows;r++){
        const t=1-r/rows,v=.582+t*.402
        let a=v*.08,b=v*1.814,d=v*1.677
        for(let i=0;i<=columns;i++){
          const s=i/columns
          p.setXYZ(r*(columns+1)+i,a,b,d)
          const phase=s*10.8-time*3.13+t*.79+j*.71
          const dy=-.648+.21*t+.196*gust-.36*Math.cos(s*Math.PI)+.21*Math.sin(phase)
          const dz=.224+.435*Math.cos(phase)+.26*Math.cos(phase*1.83+t)+.206*gust
          const ds=(j?1.566:1.509)/columns/Math.hypot(1,dy,dz)
          a+=ds;b+=ds*dy;d+=ds*dz
        }
      }
      p.needsUpdate=true;g.computeVertexNormals()
    }
    flutter(0)
    g.boundingSphere=new T.Sphere(new T.Vector3(.642,1.19,1.57),1.913)
    w.scene.add(mesh);w.tick(flutter)
  }
  for(let i=0;i<7;i++){
    const u=x-1.238+.397*i
    rod(f,[u,y+.173,.148],[u,y,.45],.0128,iron)
    if(i===4)continue
    const ribbon=new T.PlaneGeometry(.037,1,1,8),p=ribbon.attributes.position
    for(let k=0;k<p.count;k++){
      const t=1-ribbon.attributes.uv.getY(k)
      p.setXYZ(k,u+p.getX(k)-t*(i%2?.526:.393)+.057*Math.sin(t*11+i),y-.288*t-.047*Math.sin(t*8),
        .461+t*.491+.09*Math.sin(t*14+i)+p.getX(k)*Math.sin(t*24))
    }
    ribbon.computeVertexNormals();f.solid(0,0,0,ribbon,0xdcd8ca)
  }
  rod(f,[x-1.37,y,.456],[x+1.37,y,.456],.014,ochre)
}

export function eastSouth(w,f,bays,piece){
  const {box,grade,L}=f,map=sheet(w,f)
  const bar=(u,y,d,b,h,t,c,a=0,fine=true)=>piece?piece(f,u,y,d,b,h,t,c,fine,a):box(u,y,d,b,h,t,c,a)
  const step=(x,b,y,m=ivory)=>{
    const bottom=Math.min(grade(x-b/2),grade(x+b/2))-.183
    box(x,(y+bottom)/2,.204,b+.229,y-bottom,.418,m)
    box(x,y-.021,.236,b+.256,.058,.412,ivory)
  }
  function hood(x,y,b){
    for(const [v,e,h,d,m] of [[.067,.23,.13,.186,rock],[.157,.293,.067,.239,ivory],
      [.218,.365,.054,.305,rock],[.268,.406,.052,.338,ivory]])
      box(x,y+v,d*.5,b+e,h,d,m)
  }
  function pane(x,y,b,h,c=cream,detail='plain'){
    box(x,y+h/2,.061,b+.112,h+.119,.082,shade)
    if(detail==='mesh')surface(f,flyscreen,x,y,.113,b,h)
    else map(...lightPane,x,y,.112,b,h,{mirror:x>17,gain:detail==='hood'?.87:1.13})
    if(detail!=='mesh')glass(w,f,x,y,.12,b-.043,h-.029)
    for(const s of [-1,0,1])bar(x+s*b*.487,y+h/2,.145,s?.05:.043,h+.044,.053,c)
    for(const a of [0,1])bar(x,y+a*h,.151,b+.069,.067,.057,c)
    if(detail!=='mesh')bar(x,y+h*.715,.152,b,.047,.056,c)
    if(detail==='hood'||detail==='shut'){
      hood(x,y+h,b)
      for(const s of both){
        box(x+s*(b*.5+.085),y+h/2,.108,.108,h+.075,.166,rock)
        if(detail==='shut'){
          map(...louvre,x+s*b*.265,y+.007,.183,b*.448,h-.02,{mirror:s===1})
          for(const a of [.02,.548,.97])bar(x+s*b*.265,y+a*h,.202,b*.475,.057,.043,grey)
        }
      }
    }
    box(x,y-.067,.134,b+.218,.106,.274,rock)
    box(x,y-.011,.165,b+.193,.039,.322,ivory)
  }
  function door(x,b,h,c,style='round'){
    const y=grade(x)+.149,r=b/2,arched=style!=='flat'
    step(x,b,y)
    box(x,y+h*.5,.07,b+.103,h+.166,.095,shade)
    box(x,y+h*.5,.132,b-.067,h,.052,c)
    if(arched){
      const rise=style==='grand'?.877:r*.858
      f.solid(x,y+h,.129,new T.CircleGeometry(r,22,0,Math.PI).scale(1,rise/r,1),shade)
      for(const [a,t,d,m] of [[.088,.081,.148,rock],[.143,.029,.194,ivory]]) {
        const arc=new T.TorusGeometry(r+a,t,5,20,Math.PI).scale(1,(rise+a)/(r+a),1)
        f.solid(x,y+h,d,arc,m)
      }
      for(let j=1;j<=7;j++){
        const a=j*Math.PI/8
        rod(f,[x,y+h,.181],[x+r*Math.cos(a),y+h+rise*Math.sin(a),.18],.014,iron)
      }
      f.solid(x,y+h,.19,new T.TorusGeometry(.169,.017,5,14,Math.PI),0x625746)
      if(style==='grand'){
        box(x,y+h+rise+.178,.212,.235,.289,.246,ivory)
        hood(x,y+h+rise+.34,b+.705)
      }
    }else hood(x,y+h,b)
    const hi=new T.Color(c).multiplyScalar(1.365).getHex(),lo=new T.Color(c).multiplyScalar(.63).getHex()
    for(const s of both){
      const u=x+s*b/4,t=x+s*(r+.078)
      box(t,y+h/2,.11,.143,h+.024,.171,rock)
      box(t,y+h,.14,.232,.095,.225,ivory)
      box(t,y+.164,.122,.246,.352,.229,aged)
      for(const [v,k] of [[.235,.282],[.492,.102],[.752,.289]]){
        const z=y+h*v,wid=b*.347,a=h*k
        bar(u,z,.169,wid,a,.028,lo,0,false)
        bar(u,z,.187,wid-.086,a-.074,.027,c)
        for(const q of both){
          bar(u+q*wid/2,z,.199,.031,a+.018,.034,hi)
          bar(u,z+q*a/2,.199,wid,.032,.034,hi)
        }
      }
      f.ball(u,y+h*.5,.204,.039,.062,.024,0x6a5135,7)
      f.ball(u,y+h*.5,.248,.039,.042,.041,0xbb9963,8)
      if(style==='grand'){
        box(x+s*(r+.265),y+h*.5,.124,.209,h+.16,.267,ivory)
        box(x+s*(r+.265),y+h,.173,.325,.185,.345,rock)
        box(x+s*(r+.265),y+.155,.173,.301,.367,.367,aged)
        f.solid(u,y+h*.646,.265,new T.TorusGeometry(.068,.013,5,13),0xa58750)
      }
    }
    bar(x,y+h*.5,.192,.044,h,.044,hi)
    bar(x,y+h,.193,b+.099,.081,.065,c)
    bar(x,y+.123,.18,b-.054,.148,.018,bronze)
    box(x-r-.263,y+1.322,.177,.113,.205,.057,lead)
    for(const a of [-1,0,1])f.ball(x-r-.261,y+1.323+.055*a,.211,.022,.015,.013,cream,5)
  }
  function oriel(x,y,b,h,n,paint,d=.937){
    const cold=paint===grey||paint===teal,base=.317*h
    box(x,y+h/2,d/2,b,h,d,paint)
    map(...(cold?blueGlass:amberGlass),x,y+base,d+.008,b-.093,h-base-.086,{sx:8,gain:cold?1.19:.92})
    glass(w,f,x,y+base+.05,d+.016,b-.104,h-base-.148)
    for(let i=0;i<=n;i++)bar(x+b*(i/n-.5),y+(h+base)*.5,d+.029,.057,h-base,.073,paint)
    const panels=n>4?3:2
    for(let i=0;i<panels;i++){
      const q=x+b*((i+.5)/panels-.5)
      map(...(cold?blueWood:amberWood),q,y+.06,d+.009,b/panels-.115,base-.083,{sx:3,sy:2})
      for(const s of both)bar(q+s*(b/panels-.089)/2,y+base*.51,d+.034,.038,base-.073,.045,paint)
    }
    for(const s of both){
      const u=x+s*(b/2+.006)
      map(...returnGlass,u,y+base,d/2,d-.134,h-base-.092,{side:s,gain:cold?.685:1.09})
      map(...(cold?blueWood:amberWood),u,y+.079,d/2,d-.135,base-.168,{side:s})
      for(const a of [.087,d-.022])bar(u,y+h*.5,a,.074,h,.071,paint)
    }
    for(const [v,t,e,m] of [[-.158,.132,.09,rock],[-.061,.086,.152,ivory],[.02,.059,.052,paint],
      [base-.018,.077,.068,paint],[base+.063,.041,.042,paint],[h*.799,.045,.042,paint],
      [h-.061,.139,.084,paint],[h+.039,.077,.147,paint],[h+.105,.049,.172,cold?lead:rust]])
      box(x,y+v,d*.496,b+e,t,d+e,m)
    const count=n>=5?3:2
    for(let i=0;i<count;i++)consoleStone(f,x+(i/(count-1)-.5)*b*.776,y-.212,d)
  }
  function railing(x,y,b,d=.737){
    box(x,y-.082,d*.501,b+.147,.174,d+.157,rock)
    box(x,y-.014,d*.529,b+.201,.052,d+.178,ivory)
    for(const s of both){
      consoleStone(f,x+s*b*.36,y-.163,d)
      for(const v of [.106,.878])bar(x+s*b/2,y+v,d/2,.041,.037,d,iron)
      for(let a=1;a<=4;a++)bar(x+s*b/2,y+.454,d*a/5,.024,.833,.024,iron)
    }
    for(const v of [.043,.111,.769,.875])bar(x,y+v,d,b+.074,.04,.049,iron)
    const k=Math.ceil(b/.137)
    for(let i=0;i<=k;i++)bar(x+b*(i/k-.5),y+.455,d,.02,.857,.027,iron)
    for(let i=1;i<k;i+=2)f.solid(x+b*(i/k-.5),y+.46,d,new T.TorusGeometry(.119,.012,4,11).scale(.92,1.41,1),iron)
  }
  function drain(x,top,r=.059,m=bronze){
    const low=grade(x)+.317
    f.column(x,(low+top)/2,.173,r,r,top-low,m,10)
    for(let a=low+.286;a<top;a+=1.119){
      f.column(x,a,.173,r+.018,r+.017,.083,m,10)
      f.column(x,a+.067,.173,r+.028,r+.022,.022,lead,10)
      bar(x,a,.095,r*2+.091,.034,.162,iron)
    }
    rod(f,[x,low,.173],[x,low-.167,.295],r,m)
  }
  function vent(x,y,b,h){
    box(x,y,.089,b,h,.109,shade)
    for(let i=0;i<5;i++)bar(x+b*(i-2)*.184,y,.159,.018,h,.021,iron)
    bar(x,y,.16,b,.02,.021,iron)
    box(x,y-h/2-.035,.09,b+.107,.082,.196,rock)
  }
  // At the lane the surface scan clips the gap and then lands on the
  // neighbouring roof. The two broad plateaus inland govern these parapets.
  for(const a of bays)a.roof=a.centre<21.69?-7.64:-8.55
  const roofs=[[0,6.244,-7.64],[6.244,19.91,-7.64],[19.91,27.459,-8.55],[27.459,L,-8.55]]
  for(const [lo,hi,top] of roofs){
    const x=(lo+hi)/2,b=hi-lo,y=grade(hi)-.59
    const m=lo===6.244?ivory:lo===19.91?aged:rock
    box(x,(y+top)/2,.035,b-.022,top-y,.039,m)
    box(x,top-.742,.161,b,.136,.34,rock)
    box(x,top-.653,.179,b+.009,.079,.382,ivory)
    box(x,top+.015,.096,b,.084,.231,aged)
    for(let j=0;j<b-.44;j+=.435)bar(lo+j+.216,top-.862,.157,.129,.135,.262,ochre)
    const base=grade(x)+.686
    box(x,(base+y)/2,.092,b-.014,base-y,.107,lo===6.244?rock:aged)
    box(x,base,.09,b,.084,.172,rock)
  }
  for(const x of [.307,6.657,34.318]){
    const bot=grade(x)-.356,top=x>30?-9.41:-8.555
    for(let i=0;i<Math.ceil((top-bot)/.376);i++){
      const h=Math.min(.376,top-bot-.376*i)
      box(x,bot+.376*i+h/2,.101,x<1||x>30?(i%2?.563:.451):.884,h-.014,.169,rock)
    }
  }
  // The shutter, clippings, screen, flags and stone parapets belong to the
  // same image. Keep their horizontal order, relative heights and setback.
  const ground=grade(8.963),roller=ground+3.173
  for(const h of [roller+.637,ground+15.102])
    box(13.478,h,.108,12.722,.087,.163,rock)
  const low=ground+.124,doorHeight=roller-low
  box(8.928,(roller+low)/2,.121,2.631,doorHeight+.068,.155,shade)
  surface(f,shutter,8.928,low,.207,2.409,doorHeight)
  for(let j=0;j<40;j++)bar(8.928,low+.031+j*doorHeight/40,.215,2.411,.012,.017,j%4?olive:0x2d301d)
  bar(8.928,low+.068,.225,2.444,.121,.061,0x777358)
  for(const a of both){
    bar(8.928+1.218*a,(roller+low)/2,.222,.084,doorHeight,.076,lead,0,false)
    box(8.928+1.371*a,(roller+low)/2,.143,.226,doorHeight+.09,.197,rock)
  }
  step(8.928,2.48,low)
  for(let i=0;i<11;i++)box(8.928+(i-5)*.26,roller+.206,.137,.254,.393,.236,rock)
  surface(f,board,6.765,ground+2.48,.193,.519,1.189)
  for(const [v,q,b,h] of [[.885,[56,553,208,601,199,687,46,629],.379,.198],
    [.594,[58,716,194,751,183,818,53,778],.326,.159],
    [.402,[58,808,179,833,172,902,45,869],.319,.167],
    [.207,[23,914,175,927,173,981,19,963],.364,.113],
    [.043,[54,981,169,989,162,1046,51,1037],.296,.139]])
    surface(f,club(q),6.525-b/2,ground+2.49+v,.201,b,h)
  f.solid(6.587,ground+3.771,.2,new T.TorusGeometry(.084,.019,5,13),lead)
  f.solid(6.587,ground+3.771,.191,new T.CircleGeometry(.083,14),shade)
  supporters(w,f,8.981,roller+.174)
  const floor=ground+4.201
  door(13.02,1.449,2.414,teal)
  for(let i=0;i<3;i++){
    const y=floor+i*3.65
    pane(9.184,y+.797,1.223,1.499,cream,'mesh')
    pane(13.02,y+.017,1.374,2.456,mustard)
    pane(17.145,y+.794,1.193,1.56,cream,i===1?'mesh':'plain')
    balustrade(f,13.02,y,3.058)
  }
  for(const x of [9.17,13.02,17.145])vent(x,-9.344,.881,.386)
  pane(17.115,grade(17.115)+1.015,1.568,1.885,cream)
  for(let k=0;k<12;k++)bar(17.115+(k-5.5)*.139,grade(17.115)+1.904,.211,.024,1.963,.026,iron)
  for(const y of [1.224,2.704])bar(17.115,grade(17.115)+y,.219,1.747,.036,.032,iron)
  for(const [x,r,m] of [[19.33,.036,lead],[19.577,.094,bronze]])drain(x,-7.473,r,m)
  for(let i=0;i<2;i++)cable(f,[[.06,ground+4.634,.35],[3.68,ground+4.145,.28],[6.12,ground+4.024,.274],
    [7.064,ground+3.803,.282],[10.36,ground+3.648,.202],[11.527,ground+3.912,.313],
    [11.56,ground+4.072,.938],[14.497,ground+4.048,.954],[14.634,ground+3.903,.276],
    [17.62,ground+3.651,.228],[19.655,ground+3.517,.342],[24.07,ground+3.383,.232],
    [27.52,ground+3.098,.256],[33.55,ground+2.971,.296],[L-.04,ground+2.959,.286]]
    .map(([a,b,c])=>[a,b+i*.054,c+i*.031]),i?.012:.021)
  // Red roof and narrow ochre cheek just beyond the iron soil pipe.
  const base=grade(23.624)+4.268
  for(let i=0;i<3;i++){
    const y=base+i*3.67
    for(const a of both)pane(23.735+a*2.622,y+.359,1.035,2.027,umber,'hood')
    if(i<2)oriel(23.735,y,3.119,2.61,5,mustard)
    else{pane(23.735,y,1.465,2.36,umber,'shut');railing(23.735,y,2.119)}
  }
  door(23.735,1.376,2.526,umber)
  door(26.359,1.039,2.107,grey,'flat')
  vent(21.037,grade(21.037)+1.853,1.078,1.23)
  drain(27.544,-8.655,.052,lead)
  // The two outer groups are less well documented. Use the adjacent local
  // timber and limestone vocabulary, without assigning numbers or tenants.
  const far=grade(30.785)+4.787
  door(30.889,1.793,2.533,0x543a30,'grand')
  pane(28.563,grade(28.563)+1.097,.895,1.685,teal,'hood')
  pane(33.181,grade(33.181)+1.129,.895,1.685,teal,'hood')
  for(let i=0;i<3;i++){
    const y=far+i*3.711
    for(const a of both)pane(30.892+a*2.316,y+.422,.995,1.972,teal,i===1?'shut':'hood')
    if(i===1)oriel(30.892,y,2.66,2.671,4,grey)
    else{pane(30.892,y,1.542,2.505,teal,'hood');railing(30.892,y,2.697,.807)}
  }
  for(const x of [28.506,30.891,33.201])vent(x,-10.359,.498,.296)
  const alley=grade(3.062)+3.727
  door(1.439,1.252,2.085,0x514338,'flat')
  pane(4.692,grade(4.692)+.759,1.28,1.772,grey)
  for(let i=0;i<3;i++){
    const y=alley+i*3.592
    pane(4.816,y+.379,1.133,1.818,grey,i===1?'shut':'plain')
    if(i!==1)oriel(2.112,y,2.263,2.489,4,grey,.816)
    else{pane(2.112,y+.016,1.348,2.227,teal);railing(2.112,y,1.885)}
  }
  drain(5.918,-7.886,.051,lead)
  return true
}
