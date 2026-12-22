import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'

// The OSM outline includes the lower houses on Marsamxett Road. Only the
// uphill portion of the western face belongs to the portico elevation.
const lot=298475100,split=24.61,port=45.533,mainTop=-3.617,lowerTop=-11.581
const S=[-1,1],pi=Math.PI,light='light',stone='stone',old='dark'
const green=0x1e3830,pine=0x183029,teal=0x2d7066,cream=0xded4bd
const iron=0x292a27,black=0x171b19,brass=0x967648,slate=0x50504a
const cuts=[
  [[3.89,1.107,.589,2.769],[7.262,1.354,.559,2.926],[15.411,2.604,.504,3.117],
   [20.428,1.617,.676,2.891],[26.737,1.394,.683,2.762],[31.92,1.273,.511,2.723]],
  [[9.454,1.35,.545,2.879],[29.913,1.536,.717,3.173]],
  [[5.561,1.363,.546,2.836]],
  [[4.183,1.408,.472,2.834],[18.944,1.152,.5,2.706]],
  [[7.216,1.615,.594,3.202],[21.946,1.615,.594,3.202],[36.655,1.615,.594,3.202]],
  [[7.026,1.288,.51,2.742],[18.687,1.231,.48,2.657],[35.42,1.225,.558,2.043],
   [port,1.963,6.525,4.722]]
].map(row=>row.map(([centre,width,depth,height])=>({centre,width,depth,height})))
export function aragonCuts(id,edge){if(id===lot)return cuts[edge]}
export function aragonRoof(id,edge,u){
  if(id!==lot)return null
  if(edge===5)return u<split?lowerTop:mainTop
  if(edge===1)return u<22.6?-2.197:mainTop
  if(edge===2)return -9.458
  if(edge===3)return u<8.47?-9.458:lowerTop
  return edge===4?lowerTop:mainTop
}

// Coordinates are measured on uncropped proofs, independent of texture size.
const sg=q=>['ar-square',878,878,q],pl=q=>['ar-shutter',500,500,q],en=q=>['ar-entry',658.5,878,q]
const record=pl([195,369,324,368,331,469,189,469])
const slats=pl([188,43,337,42,356,284,168,284])
const upper=sg([180,402,225,396,225,520,178,524])
const sill=pl([101,293,419,294,419,335,105,334])
const header=sg([629,279,791,248,791,268,634,295])
const plaque=[en([563,401,616,402,617,438,564,434]),en([563,445,617,446,617,479,563,478])]
const pierSteps=en([124,710,445,712,449,734,122,734])
const blocks=sg([598,151,753,108,755,230,597,267])
// The upper wall has noticeably smaller courses than the island-wide
// masonry. Pick up the paler colour of the pointed joints and leave the
// large smooth foundation pieces showing at the base.
function ashlar(f,a,b,y,h){
  const mat=f.w.mats?.stone
  if(!mat?.clone)return
  let m=f.w.mats.aragonAshlar
  if(!m){
    m=mat.clone();m.name='Auberge limestone'
    m.userData.uvScale=2.48
    m.color.setRGB(1.208,1.145,1.097)
    f.w.mats.aragonAshlar=m
  }
  f.box((a+b)/2,y+h/2,.019,b-a,h,.009,m)
}
function cable(f,points,r,c=iron,N=12){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(path,N,r,5,false),c)
}
function rod(f,a,b,r,c=iron){
  const p=new T.Vector3(...a),v=new T.Vector3(...b).sub(p)
  const t=new T.CylinderGeometry(r,r,v.length(),6,1,true)
  p.addScaledVector(v,.5)
  t.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
  f.solid(p.x,p.y,p.z,t,c)
}
function rim(f,x,y,d,b,h,t,c,z=.047){
  for(const s of S){
    f.box(x+s*b/2,y,d,t,h+t,z,c)
    f.box(x,y+s*h/2,d,b,t,z,c)
  }
}
function mould(f,x,y,b,d=.343){
  for(const [q,h,k,c]of [[-.104,.136,.59,stone],[.007,.085,.796,light],[.083,.068,1,stone]])
    f.box(x,y+q,d*k*.467,b,h,d*k,c)
}
function coping(f,a,b,y,d=.39){
  for(const [v,h,s,m]of [[-.505,.14,.33,stone],[-.376,.113,.44,light],[-.228,.198,.663,stone],[-.115,.08,.89,light],[-.042,.091,1,old]])
    f.box((a+b)/2,y+v,d*s*.458,b-a+.069,h,d*s,m)
}
// Each rusticated corner is a series of projecting courses. Width and
// depth increase toward the bottom. The inner blocks end flush at the turn.
function quoin(f,u,s,y,h,b=.878){
  const n=Math.round(h/.322)
  for(let i=0;i<n;i++){
    const width=b*(1.023-.134*i/n)+(i%2?.036:0),d=.181-.051*i/n
    f.box(u+s*(width/2-.059),y+(i+.5)*h/n,d*.449,width,h/n-.041,d,i%4?stone:light)
  }
}
function shutter(f,x,y,w,h,d,style=0){
  const {box}=f,c=style===2?0x203b32:green
  box(x,y+h/2,d-.034,w,h,.071,pine)
  surface(f,style===2||style===1?upper:slats,x,y,d+.006,w,h)
  rim(f,x,y+h/2,d+.035,w-.061,h-.066,.068,c)
  box(x,y+h*.534,d+.041,w,.074,.063,c)
  box(x,y+h/2,d+.038,.06,h,.071,c)
  // Recess a few catches into the shutter stiles instead of baking them
  // into the photograph. The closed blind has a broad central cross rail.
  if(w>1&&h>1.2)for(const s of S){
    box(x+s*.082,y+h*.495,d+.065,.084,.029,.026,iron)
    box(x+s*.081,y+h*.487,d+.081,.021,.077,.026,brass)
  }
  for(const s of S)for(const a of [.087,.496,.928])box(x+s*(w/2-.028),y+a*h,d+.066,.04,.099,.035,iron)
}
function sash(f,x,y,w,h,d){
  f.box(x,y+h/2,d-.024,w,h,.054,0x2b3535)
  for(const s of S){
    f.box(x+s*w*.237,y+h*.463,d+.013,w*.418,h*.874,.022,s>0?0x434143:0x32333a)
    f.box(x,y+h*(s>0?.72:.365),d+.049,w,.047,.062,cream)
  }
  glass(f.w,f,x,y,d+.032,w,h)
  rim(f,x,y+h/2,d+.058,w-.074,h-.065,.066,cream)
  f.box(x,y+h/2,d+.058,.061,h,.057,cream)
}
// Green wooden leaves turn on the outside hinges. One window reads as
// open on the square in VAL 679, exposing a pale, eight-light sash.
function casement(f,x,y,b,h,open=false,variant=0){
  const {box}=f
  box(x,y+h/2,.059,b+.349,h+.35,.108,stone)
  rim(f,x,y+h/2,.134,b+.131,h+.153,.076,light,.088)
  rim(f,x,y+h/2,.147,b+.019,h+.037,.049,stone,.052)
  if(open){
    sash(f,x,y,b,h,.127)
    for(const s of S){
      const a=s<0?1.968:2.63,dx=-s*b*Math.cos(a)*.25,d=.18+b*Math.sin(a)*.25
      const [X,Z]=f.at(x+s*b*.5+dx,d),yaw=f.yaw+s*a
      const local={box:(u,v,k,L,H,T,m)=>f.w.box(X+u*Math.cos(yaw)+k*Math.sin(yaw),v,Z-u*Math.sin(yaw)+k*Math.cos(yaw),L,H,T,m,yaw),
        solid:(u,v,k,g,m)=>f.w.mesh(g,m,X+u*Math.cos(yaw)+k*Math.sin(yaw),v,Z-u*Math.sin(yaw)+k*Math.cos(yaw),yaw)}
      shutter(local,0,y,b*.485,h,0)
    }
  }else shutter(f,x,y,b,h,.119,variant)
  mould(f,x,y-.097,b+.461,.311)
  mould(f,x,y+h+.334,b+.587,.392)
  surface(f,sill,x,y-.205,.314,b+.413,.143)
  surface(f,header,x,y+h+.318,.393,b+.564,.123)
}
function grate(f,x,y,b,h,c=iron,frame=false){
  f.box(x,y+h/2,.051,b,h,.078,black)
  const n=Math.ceil(b/.167)
  for(let j=0;j<=n;j++)f.box(x+(j/n-.5)*(b-.062),y+h/2,.124,.022,h+.029,.031,c)
  for(let i=1;i<=3;i++)f.box(x,y+h*i/4,.138,b,.027,.037,c)
  if(frame)rim(f,x,y+h/2,.133,b+.106,h+.12,.103,light,.158)
}
function spandrel(f,x,y,d,b,h,r,m=stone){
  const p=new T.Shape()
  p.moveTo(-b/2,h)
  for(let i=0;i<=24;i++){
    const a=pi*(1-i/24);p.lineTo(b/2*Math.cos(a),h-r+r*Math.sin(a))
  }
  p.lineTo(b/2,h);p.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(p,{depth:d+.046,bevelEnabled:false}),m)
}
function paintedDoor(f,{centre:x,width:b,height:h,depth:d},c,r=0,louvres=false){
  const y=f.grade(x),z=-d+.092,lip=.188
  f.box(x,y-.044,.059,b+.251,.217,.275,light)
  f.box(x,y+.032,-d*.5,b,.079,d+.038,'paving')
  const hh=h-r-.035
  f.box(x,y+hh/2,z-.045,b,hh,.091,c)
  if(r){
    spandrel(f,x,y,d,b,h,r)
    arc(f,x,y+h-r,.065,b,r,.147,.218,light)
    f.solid(x,y+h-r,z,new T.CircleGeometry(1,20,0,pi).scale(b/2,r,1),louvres?c:black)
    if(!louvres)for(let j=-4;j<=4;j++){
      const v=j*b/10,H=r*Math.sqrt(1-(v/(b/2))**2)
      f.box(x+v,y+h-r+H/2,z+.026,.022,H,.021,iron)
    }
  }
  for(const s of S){
    const u=x+s*b*.25
    f.box(x+s*(b/2-.038),y+hh*.5,z+.048,.076,hh,.072,c)
    if(louvres){
      for(const [v,H]of [[.671,.845],[hh-.148,.43]]){
        f.box(u,y+v,z+.021,b*.373,H,.041,pine)
        for(let j=0;j<Math.floor(H/.068);j++)f.box(u,y+v-H/2+.027+j*.068,z+.048,b*.364,.039,.058,c,0,-.317)
      }
    }else for(const [a,k]of [[.237,.33],[.718,.431]]){
      rim(f,u,y+a*hh,z+.031,b*.5-.127,hh*k,.049,c)
      f.box(u,y+a*hh,z+.023,b*.5-.211,hh*k-.091,.047,c)
    }
    if(r)f.box(x+s*(b/2+.073),y+hh/2,.071,.157,hh,.166,light)
    f.ball(x+s*.116,y+1.072,z+.11,.048,.054,.061,brass)
  }
  f.box(x,y+hh/2,z+.046,.063,hh,.066,c)
  f.box(x,y+hh-lip*.24,z+.047,b,.101,.114,c)
}
function balusters(f,x,y,d,b,h,n,c=light){
  const pitch=(b-.282)/n
  for(let j=0;j<n;j++){
    const u=x+pitch*(j-(n-1)/2)
    f.column(u,y+h*.361,d,.106,.069,h*.35,c,7)
    f.column(u,y+h*.634,d,.048,.107,h*.233,c,7)
    f.column(u,y+h*.796,d,.083,.042,h*.142,c,7)
  }
  for(const s of S){
    f.box(x+s*(b-.171)/2,y+h*.5,d,.202,h,.245,c)
    f.box(x,y+h*(s===1?.929:.089),d,b+.107,h*.164,.294,c)
  }
}

// A cylindrical shaft and turned collars sit on a square plinth. The rear
// pair are square pilasters fixed to the wall, not two more free columns.
function order(f,x,y,d,rear=false){
  const m=0xe1c99c,h=4.353
  if(rear)f.box(x,y+h*.5,d,.675,h,.427,light)
  else{
    // Wrap a narrow uninterrupted piece of the photographed shaft around
    // the taper. The cosine folds the UV back seamlessly on its far side.
    const shaft=new T.CylinderGeometry(.249,.317,h,28,12,true),uv=shaft.attributes.uv
    for(let k=0;k<uv.count;k++){
      const t=uv.getY(k),v=uv.getX(k)
      uv.setXY(k,(62+14*t+15*Math.sin(2*pi*v))/658.5,1-(567-444*t)/878)
    }
    f.solid(x,y+h*.5,d,shaft,'ar-entry')
    for(const [v,r,t,H]of [[.196,.317,.387,.094],[.291,.348,.327,.105],[.371,.343,.343,.046],
      [h-.284,.299,.266,.071],[h-.224,.274,.289,.052],[h-.14,.335,.277,.128],[h-.072,.379,.333,.048]])
      f.column(x,y+v,d,r,t,H,m,20)
    for(const [a,r,k] of [[.187,.352,.041],[.359,.342,.026],[h-.297,.272,.027],[h-.076,.352,.032]])
      f.solid(x,y+a,d,new T.TorusGeometry(r,k,6,23).rotateX(pi/2),m)
  }
  for(const [v,w,H,c]of [[.059,.868,.141,stone],[.143,.778,.064,light],[h-.012,.786,.145,light],[h+.083,.872,.062,stone]])
    f.box(x,y+v,d,w,H,rear?w*.53:w,c)
}
function fan(f,x,y,d,b){
  const r=b/2,c=0xd0c8af
  f.solid(x,y,d,new T.CircleGeometry(r,30,0,pi),0x363332)
  // Interlacing chords, cut to the semicircle, with a small radiating sun.
  for(let k=0;k<=8;k++){
    const a=(.067+k*.108)*pi
    for(const s of S){
      const v=k*.107+.047,l=Math.sqrt(1-v*v)
      const X=r*v*s,Y=r*l
      rod(f,[x+X,y+Y,d+.024],[x-s*(.865-.059*k)*r,y,d+.024],.012,c)
    }
    rod(f,[x,y+.018,d+.065],[x+.257*Math.cos(a),y+.257*Math.sin(a),d+.067],.011,c)
  }
  for(const a of [.254,.47,r-.026])arc(f,x,y,d+.058,a*2,a,.025,.036,c,22)
  f.box(x,y,d+.029,b+.063,.081,.09,pine)
}
function lantern(f,x,y,d){
  const bronze=0x3b3026
  f.column(x,y+.539,d,.017,.016,.662,bronze)
  f.column(x,y+.364,d,.048,.109,.16,bronze,6)
  f.column(x,y+.245,d,.092,.23,.122,bronze,6)
  f.column(x,y-.022,d,.191,.119,.414,0xe6c999,6)
  for(let i=0;i<6;i++){
    const a=i*pi/3,s=Math.sin(a),c=Math.cos(a)
    rod(f,[x+.207*s,y+.197,d+.207*c],[x+.126*s,y-.237,d+.126*c],.016,bronze)
  }
  f.column(x,y-.247,d,.157,.071,.084,bronze,6)
  f.ball(x,y-.327,d,.054,.082,.054,bronze)
  f.solid(x,y+.359,d,new T.TorusGeometry(.075,.013,4,12),bronze)
}
function vestibule(f,v,base){
  const {box}=f,{centre:x,width:b,height:h,depth:d}=v
  const g=f.grade(x),spring=g+h-b/2
  // The opening in the shared shell follows the full height of the fan.
  spandrel(f,x,g,d,b,h,b/2,light)
  arc(f,x,spring,.046,b,b/2,.229,.279,light,24)
  arc(f,x,spring,.187,b+.206,b/2+.103,.06,.13,stone,24)
  arc(f,x,spring,.159,b+.449,b/2+.224,.079,.173,light,24)
  fan(f,x,spring,-.445,b)
  for(const s of S){
    const u=x+s*(b/2+.114)
    box(u,(base+spring)/2,.077,.239,spring-base,.237,light)
    box(u,base+.301,.104,.315,.612,.29,stone)
    mould(f,u,spring-.106,.384,.314)
    const side=x+s*(b/2-.044)
    box(side,(base+spring)/2,-d/2,.093,spring-base,d,0xcabb9e)
    for(const off of [-.696,-2.712,-4.788])box(side-s*.048,(base+spring)/2,off,.092,spring-base,.286,light)
    // The dark leaves are folded back against the side reveals.
    box(side-s*.077,base+1.467,-1.191,.091,2.831,1.063,pine)
    for(const h of [.441,1.388,2.341])box(side-s*.127,base+h,-1.192,.048,.792,.884,green)
    f.ball(side-s*.19,base+1.095,-1.572,.052,.064,.051,brass)
  }
  box(x,base-.093,-d*.49,b+.044,.186,d+.13,'paving')
  box(x,spring-.081,-.511,b,.157,.134,green)
  box(x,spring+.044,-d*.579,b,.121,d*.838,0xbfae8f)
  for(let i=0;i<9;i++){
    const height=.133*(i+1)
    box(x,base+height/2,-2.059-i*.315,b-.183,height,.327,0x807162)
    box(x,base+height-.013,-2.029-i*.315,b-.147,.039,.347,0xc2ad90)
  }
  box(x,base+.591,-5.742,b-.109,1.192,1.659,stone)
  box(x,base+2.255,-6.355,b,2.882,.127,0xd5c7ab)
  sash(f,x,base+1.198,.85,1.226,-6.223)
  box(x,base+2.662,-6.26,.783,.298,.106,0x423725)
  for(const s of S){
    const lamp=x+s*.656
    f.column(lamp,base+2.364,-6.197,.073,.028,.056,0xffdb9d,7)
    box(lamp,base+2.337,-6.251,.163,.032,.147,brass)
    const u=x+s*.674
    box(u,base+2.026,-5.752,.178,1.786,.201,light)
    f.column(u,base+1.53,-4.777,.018,.031,.868,brass)
    f.ball(u,base+1.971,-4.777,.042,.056,.041,brass)
  }
  arc(f,x,base+2.636,-5.753,1.191,.283,.107,.218,light)
  cable(f,[[x-.671,base+1.912,-4.767],[x,base+1.639,-4.764],[x+.671,base+1.912,-4.767]],.02,0x693434)
}
function portico(f){
  const x=port,g=f.grade(x),base=g+.866,w=4.043,d=2.245
  const {box}=f,cap=base+4.466
  vestibule(f,cuts[5][3],base)
  // The pavement rises a little towards the square. Five exposed nosings
  // lead to one landing between raised stone cheek walls.
  box(x,g+.328,.622,2.496,1.077,1.431,'paving')
  for(let j=0;j<5;j++){
    const y=base-(4-j)*.145,z=2.705-j*.309
    box(x,(g-.227+y)/2,z,2.529,y-g+.227,.321,stone)
    box(x,y-.026,z+.01,2.536,.056,.34,light)
    surface(f,pierSteps,x,y-.149,z+.169,2.502,.109)
  }
  for(const s of S){
    const u=x+s*1.591
    box(u,g+.294,1.356,.899,1.127,2.808,light)
    box(u,g+.574,1.262,.829,.589,2.621,stone)
    box(u,g+.767,1.269,.758,.208,2.611,light)
    box(x+1.317*s,g+.284,2.817,.251,.278,.264,light,0,.227)
    order(f,u,base,d)
    order(f,u,base,.211,true)
  }
  // Wide entablature. Carry the triglyphs, guttae and projecting cornice
  // around the short returns instead of ending them on the front plane.
  for(const [v,h,k,c] of [[.027,.092,.011,light],[.172,.21,.033,0xe4cda2],
    [.327,.092,.108,light],[.596,.477,.056,0xd7bf93],[.872,.107,.131,light],
    [.966,.113,.212,stone],[1.094,.146,.314,light],[1.22,.094,.376,stone]]){
    box(x,cap+v,(d+.413+k)/2-.024,w+k*2,h,d+.47+k,c)
  }
  for(let i=-2;i<=2;i++){
    const u=x+.819*i
    for(const j of [-1,0,1])box(u+.077*j,cap+.594,d+.552,.055,.456,.076,0xdac59d)
    for(let j=-2;j<=2;j++)f.column(u+.044*j,cap+.276,d+.528,.014,.019,.058,light,6)
    for(const s of S)if(i>=0){
      const u=x+s*2.102,D=.547+i*.835
      for(const j of [-1,0,1])box(u,cap+.593,D+.067*j,.097,.467,.048,0xd2bc95)
    }
  }
  for(let j=0;j<4;j++)box(x,cap-.053,.505+j*.469,3.212,.098,.129,light)
  lantern(f,x,cap-.862,1.077)
  for(let j=0;j<2;j++){
    const y=base+1.583-j*.487
    box(x+2.586,y,.09,.607,.402,.171,0x685343)
    surface(f,plaque[j],x+2.586,y-.179,.181,.571,.361)
    for(const s of S)for(const a of S)f.ball(x+2.586+s*.253,y+.148*a,.196,.013,.013,.014,brass,5)
  }
  f.w.block(...f.at(x,1.455),4.183,2.992,f.yaw)
}
function colours(f){
  const {w}=f,mast=7.879,x=port,y=mainTop,d=-.891
  f.column(x,y+mast/2,d,.052,.093,mast,cream,12)
  f.column(x,y+.296,d,.162,.227,.64,stone,9)
  f.ball(x,y+mast,d,.086,.098,.086,brass)
  for(const s of S)rod(f,[x,y+3.146,d],[x+1.793*s,y-.027,-1.482],.009,0x766c56)
  const source=w.scene.getObjectByName('Maltese flag')
  if(!source)return
  const g=new T.PlaneGeometry(1,1,26,14),{position:p,uv}=g.attributes
  const flag=new T.Mesh(g,source.material)
  flag.position.set(f.at(x,d)[0],y+mast-.166,f.at(x,d)[1]);flag.rotation.y=f.yaw
  flag.name='Auberge d’Aragon • flag';flag.castShadow=true;flag.receiveShadow=true;w.scene.add(flag)
  const wave=t=>{
    for(let j=0;j<p.count;j++){
      const u=uv.getX(j),v=uv.getY(j)
      const a=t*2.403-9.28*u+.625*v
      p.setXYZ(j,-2.944*u+.086*Math.sin(a)*u,(v-1)*1.948-u*u*.41+u*.078*Math.sin(a+.466),
        -.782*u+(.237*Math.cos(a)+.059*Math.sin(a*2.62))*Math.sqrt(u))
    }
    p.needsUpdate=true;g.computeVertexNormals()
  }
  wave(0);g.boundingSphere=new T.Sphere(new T.Vector3(-1.514,-1.1,-.38),2.76)
  w.tick(wave)
}

// The raised roof belvedere lies over the left half of the square wall.
// Its eastern partner is set back, as in the DSM and the oblique view.
function belvedere(f){
  const {box}=f
  for(const [x,d,b,t,y] of [[35.68,-4.105,6.97,4.74,-.764],[38.598,-9.564,7.729,6.32,-1.337]]){
    box(x,(y+mainTop)/2,d,b,y-mainTop,t,stone)
    const v=d+t/2
    for(let j=-1;j<=1;j++)box(x+j*b*.458,y+.464,v,.436,.96,.352,stone)
    for(const s of S)balusters(f,x+b*.229*s,y+.037,v,b*.429,.827,7)
    box(x,y+.019,v,b+.101,.146,.427,light)
    box(x,y+.916,v,b+.106,.116,.427,light)
    for(const s of S){
      const u=x+s*(b/2-.127)
      box(u,y+.918,d,.351,.143,t,light)
      box(u,y+.017,d,.319,.148,t,light)
      for(let j=0;j<12;j++){
        const z=d+t*(j/12-.5)
        f.column(u,y+.326,z,.115,.061,.462,light,7)
        f.column(u,y+.667,z,.063,.106,.315,light,7)
      }
    }
  }
}
function square(f){
  const {box,L}=f,base=f.grade(port),y=base+3.099
  for(const [a,b]of [[split,port-1.076],[port+1.076,L]])ashlar(f,a,b,base+2.852,mainTop-base-3.324)
  ashlar(f,port-1.076,port+1.076,base+4.769,mainTop-base-5.241)
  const lights=[30.431,35.42,40.476,50.674,55.776,60.846]
  // The façade does not step down with Archbishop Street. The stone sill
  // runs at the same datum even as the pavement drops away on the left.
  for(const [i,x]of lights.entries())casement(f,x,y,1.29,2.472,i===5,i===4?0:1)
  for(const x of [40.476,53.152,60.846])grate(f,x,base+.951,.609,.764,iron)
  // Green service door and louvred lower opening on the left.
  paintedDoor(f,cuts[5][2],green)
  const u=30.431
  box(u,base+.894,.193,.801,1.872,.096,pine)
  shutter(f,u,base-.007,.788,1.861,.243)
  box(u,base+.019,.218,.978,.121,.392,light)
  // Project the commemorative stone only on its own tablet. The moulded
  // sill above is separate, casting its own narrow shadow across it.
  const a=55.776
  box(a,base+2.218,.089,1.019,.744,.131,0xc5c4bd)
  surface(f,record,a,base+1.863,.164,.994,.712)
  for(const s of S)for(const t of S)f.ball(a+s*.464,base+2.221+t*.313,.174,.012,.011,.009,0x908979,5)
  // Pick out the old patches of repaired limestone above the entrance.
  for(const [u,b,h]of [[45.22,1.389,1.508],[44.001,.799,.769],[46.611,.934,.814]]){
    surface(f,blocks,u,mainTop-h-.616,.025,b,h)
  }
  quoin(f,split,1,base-1.965,mainTop-base+1.505,.928)
  quoin(f,L,-1,base-.291,mainTop-base-.158,.931)
  coping(f,split,L,mainTop)
  for(const h of [.224,.382])for(const [A,B]of [[split+.731,29.987],[30.942,34.651],[36.147,43.359],[47.693,L-.916]])
    box((A+B)/2,base+h,.046,B-A,.049,.089,stone)
  portico(f)
  // Keep the street-facing portico separate from the roof behind it.
  // The upper roof closes the gap between the four strips of street skin.
  box(45.041,mainTop-.183,-16.585,40.631,.294,32.907,stone)
  box(24.932,(mainTop+lowerTop)/2,-16.997,.498,mainTop-lowerTop,33.306,stone)
  for(const u of [6.587,12.166,17.843,23.078,28.724]){
    const m=new T.BoxGeometry(1.158,1.817,.138).rotateY(-pi/2)
    f.solid(24.653,mainTop-2.897,-u,m,green)
  }
  belvedere(f);colours(f)
}
function downpipe(f,x,top,c=0x65584a){
  const y=f.grade(x)
  f.column(x,(top+y)/2,.198,.058,.06,top-y,c,8)
  for(let h=y+.32;h<top;h+=2.946){
    f.column(x,h,.198,.078,.08,.05,c)
    f.box(x,h,.093,.114,.048,.18,c)
  }
}
function westStreet(f){
  const {box,L}=f,y=f.grade(0),sill=y+3.098
  ashlar(f,0,L,y+2.876,mainTop-y-3.348)
  coping(f,0,L,mainTop)
  quoin(f,0,1,y-.336,mainTop-y-.114,.935)
  quoin(f,L,-1,f.grade(L)-.15,mainTop-f.grade(L)-.31,.94)
  // The row has six high windows. Note the small additional vent in
  // the unusually broad first interval, and the descending cable bundle.
  for(const u of [3.848,9.875,15.427,20.642,26.014,31.058]){
    casement(f,u,sill,1.295,2.469,false,2)
  }
  grate(f,7.35,sill+1.831,.422,.587)
  for(const [i,v]of cuts[0].entries()){
    paintedDoor(f,v,[pine,green,teal,iron,oakDoor,green][i],i===2?.679:i===3?.73:0,i===2)
  }
  const x=15.411,base=f.grade(x)
  for(const s of S){
    const u=x+s*.669
    for(const h of [.421,1.729,2.446])box(u,base+h,-.364,1.124,.047,.05,0x245044)
    box(x+s*.281,base+1.369,-.321,.173,.278,.029,cream)
    box(x+s*.563,base+1.335,-.317,.092,.036,.045,brass)
  }
  box(x,base+1.338,-.298,.188,.247,.044,0x993632)
  box(x,base+1.339,-.27,.149,.041,.023,cream)
  grate(f,9.623,f.grade(9.623)+.862,1.083,1.962,iron,true)
  grate(f,26.747,f.grade(26.747)+3.133,.744,.841,iron,true)
  for(const u of [8.546,23.926,28.621]){
    const q=u<10?f.grade(u)+2.19:sill-1.129
    shutter(f,u,q,.314,.554,.147,2)
  }
  for(const j of [-1,0,1]){
    const a=.045*j
    cable(f,[[3.037,mainTop-.406,.143],[3.027,sill+.052,.215],[3.163,y+3.011,.178],
      [3.842,y+2.861+a,.182],[7.228,y+2.714+a,.192],[10.34,y+2.487+a,.164]],.016,iron,21)
    cable(f,[[7.614,y+2.648+a,.18],[9.523,y+1.978+a,.21],[13.74,y+2.19,.247],[15.38,y+1.931+a,.223],
      [18.858,y+1.632+a,.245],[20.904,sill-.415+a,.218],[21.407,mainTop-.486,.158]],.011,0x524234,26)
  }
  cable(f,[[1.874,y+2.831,.195],[7.765,y+2.168,.236],[10.732,y+2.085,.315],[15.207,y+2.842,.268]],.009,0x7e6c55)
  downpipe(f,29.089,mainTop-.271)
  box(20.652,sill-.427,.382,.105,.161,.098,black)
  f.ball(20.652,sill-.567,.384,.068,.094,.068,0xf5e7cb)
  box(.406,y+2.894,.225,.526,.372,.052,0x85857e)
  f.column(.942,y+1.289,.329,.027,.032,2.764,0x697072)
  for(const [t,r,c]of [[.317,.277,iron],[.362,.239,0x84928a]])
    f.solid(.942,y+2.565,t,new T.CylinderGeometry(r,r,.052,26).rotateX(pi/2).rotateY(.384),c)
}
const oakDoor=0x563b2d

// The lower, seaward elevation is visible immediately to the left of the
// Archbishop Street steps in Godwin Borg's January 2024 harbour photograph.
// Three five-light compositions, with a different balcony width in each.
function seaFront(f){
  const {box,L}=f,y=lowerTop-12.675
  ashlar(f,0,L,y+4.204,lowerTop-y-4.675)
  coping(f,0,L,lowerTop,.433)
  for(const [i,v]of cuts[4].entries()){
    const x=v.centre,a=i*L/3,b=(i+1)*L/3
    paintedDoor(f,v,oakDoor)
    mould(f,x,f.grade(x)+3.412,2.226,.343)
    for(const s of S){
      box(x+s*1.017,f.grade(x)+1.614,.135,.228,3.282,.286,light)
      box(x+s*1.019,f.grade(x)+.396,.213,.328,.849,.394,stone)
    }
    if(i)for(const u of [a-.21,a+.21])box(u,y+6.124,.134,.373,12.373,.282,stone)
    for(let j=-2;j<=2;j++){
      const u=x+j*2.513
      if(j){
        const h=y+3.631
        casement(f,u,h,1.248,1.783,i!==0&&Math.abs(j)===1)
        grate(f,u,y+.767,1.014,1.401,iron,true)
      }else{
        sash(f,u,y+3.727,1.321,1.913,.137)
        mould(f,u,y+5.719,1.942,.323)
      }
      const z=y+6.398
      casement(f,u,z,1.237,2.486,j===1&&i===0)
      if(j===0){
        const h=z+3.166
        for(const s of S){
          box(u+s*.618,h+.294,.26,1.412,.153,.594,light,-s*.399)
          box(u+s*.549,h+.193,.183,1.207,.096,.43,stone,-s*.399)
        }
      }else{
        arc(f,u,z+2.956,.167,2.041,.353,.139,.466,light)
        arc(f,u,z+2.942,.177,1.878,.276,.064,.419,stone)
      }
      box(u,z+3.912,.104,.177,.389,.229,stone)
    }
    const span=i===1?8.288:13.806,d=.861
    box(x,y+6.211,d/2,span+.299,.246,d+.204,light)
    balusters(f,x,y+6.323,d,span,.823,Math.round(span/.359))
    for(let j=-2;j<=2;j++){
      const u=x+j*(span-.725)/4
      box(u,y+5.976,.363,.252,.396,.721,stone)
      box(u,y+5.921,.438,.219,.186,.872,light,0,-.523)
    }
    for(const s of S){
      const u=x+s*span*.5
      box(u,y+7.084,.414,.189,.129,.89,light)
      for(let k=0;k<3;k++)f.column(u,y+6.704,.139+k*.254,.066,.1,.695,light,7)
    }
    mould(f,(a+b)/2,y+10.927,b-a,.248)
  }
}
function lowerWest(f){
  const {box}=f,y=lowerTop
  coping(f,0,split,y)
  for(const v of cuts[5].slice(0,2))paintedDoor(f,v,pine,v.centre>11?.426:0)
  for(const x of [2.456,7.067,11.186,15.113,18.64,22.45]){
    const g=f.grade(x)
    if(y-g>7.141)casement(f,x,y-4.037,1.076,1.896,false,1)
    if(y-g>9.804)grate(f,x,y-7.272,.971,1.831,iron,true)
    if(x<3||x>8&&x<18)grate(f,x,g+.743,.734,1.043)
  }
  downpipe(f,8.751,y-.319)
  box(21.086,y-1.638,.073,5.547,1.091,.164,stone)
  for(let j=0;j<3;j++)f.column(19.059+2.004*j,y+.341,.063,.112,.144,.694,light)
  box(21.064,y+.716,.055,4.258,.124,.287,light)
}
function eastern(f,edge){
  const {box,L}=f
  const joints=edge===1?[0,23.833,L]:edge===3?[0,8.639,L]:[0,L]
  for(let j=1;j<joints.length;j++)coping(f,joints[j-1],joints[j],aragonRoof(lot,edge,(joints[j-1]+joints[j])/2))
  for(const v of cuts[edge])paintedDoor(f,v,edge===1?green:oakDoor,edge===2?.416:0)
  const slots=edge===1?[3.443,9.51,14.747,20.764,25.077,29.932,35.837]:edge===2?[2.435,6.983]:[2.148,6.29,10.609,14.778,18.942,23.249]
  for(const u of slots){
    const y=f.grade(u),roof=aragonRoof(lot,edge,u),h=edge===1?mainTop-5.963:roof-4.346
    casement(f,u,h,1.239,edge===1?2.388:2.079,false,2)
    if(h-y>6.538)grate(f,u,h-2.926,.84,1.442,iron,true)
    if(cuts[edge].every(v=>Math.abs(v.centre-u)>1.881))grate(f,u,y+.811,.697,1.072)
  }
  if(edge!==2){
    for(const u of [1.302,L*.577,L-1.285])downpipe(f,u,aragonRoof(lot,edge,u)-.56)
    for(const s of S){
      const u=s>0?0:L,b=f.grade(u)
      quoin(f,u,s,b-.199,aragonRoof(lot,edge,u)-b-.344,.692)
    }
  }
  if(edge===1){
    // A small service block rises above the south-east corner.
    box(12.03,-3.176,-8.347,20.227,1.836,13.809,stone)
  }
}
export function aragonFront(w,face,id,edge,bays){
  if(id!==lot||!cuts[edge])return false
  for(const v of bays)v.roof=aragonRoof(id,edge,v.centre)
  const f={...face,w}
  if(edge===5){lowerWest(f);square(f)}
  else if(edge===0)westStreet(f)
  else if(edge===4)seaFront(f)
  else eastern(f,edge)
  return true
}
