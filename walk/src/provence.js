import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'

// Republic Street runs left to right when facing the museum. The last
// arch and the rusticated pier are mapped on the adjacent OSM polygon.
// Avoid stretching all nine axes to fit the museum's cadastral length.
const portal=24.755,SI=[-1,1],pi=Math.PI
const stone='stone',cream='light',old='dark',iron=0x25272a,green=0x203b36
const ash=0x665f57,brass=0xba9760,ebony=0x1b2020,silver=0x999d9b
const angles=q=>['prv-angle',1920,1280,q],store=q=>['prv-shops',1920,1280,q]
const gate=q=>['prv-portal',1920,1280,q],arm=q=>['prv-carving',1920,1280,q]
const east=q=>['prv-east',1920,2571,q],corner=q=>['ko-carts',960,640,q]
const cut=[
  [3.654,2.434,1.984,3.984],[8.636,2.352,1.422,3.984],
  [13.478,2.342,2.201,3.984],[18.188,2.236,2.018,3.984],
  [portal,3.264,5.405,6.908],
  [31.494,2.314,1.957,3.984],[37.126,2.493,2.12,3.984],
  [42.858,2.391,2.309,3.984]
]
const last=[1.474,2.326,1.998,3.984]
export function provenceCuts(){return cut.map(c=>c.slice())}
export function provenceEastCuts(){return [last.slice()]}
export function melitaCuts(){return [[4.156,1.899,1.338,2.908],[8.918,2.57,1.066,3.292]]}

function slab(f,x,y,d,b,h,t,m){f.box(x,y,d-t/2,b,h,t,m)}
function frame(f,x,y,d,b,h,t,m,depth=.095){
  for(const s of SI){
    f.box(x+s*b/2,y+h/2,d,t,h+t,depth,m)
    f.box(x,y+h*(s+1)/2,d,b,t,depth,m)
  }
}
function line(f,x,y,d,X,Y,D,t,m){
  const a=new T.Vector3(X-x,Y-y,D-d),l=a.length(),geo=new T.CylinderGeometry(t,t,l,6)
  geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),a.normalize()))
  f.solid((x+X)/2,(y+Y)/2,(d+D)/2,geo,m)
}
// Rebuild the shoulders above the arches cut as rectangular returns.
// A continuous intrados keeps the reveals solid from an oblique viewpoint.
function spandrel(f,x,y,b,r,depth,material=stone){
  const p=new T.Shape()
  p.moveTo(-b/2,0);p.lineTo(-b/2,r+.003);p.lineTo(b/2,r+.003);p.lineTo(b/2,0)
  for(let j=1;j<=28;j++)p.lineTo(b/2*Math.cos(j*pi/28),r*Math.sin(j*pi/28))
  p.closePath()
  f.solid(x,y,-depth,new T.ExtrudeGeometry(p,{depth:depth+.026,bevelEnabled:false}),material)
}
function cap(f,x,y,b,h,d,peak){
  // The rounded hoods are circular segments with a short rise, not half
  // ellipses. Continue each drip moulding around the actual stone profile.
  const z=i=>{
    const u=i-.5
    if(peak)return h*(1-2*Math.abs(u))
    const r=h/2+b*b/(8*h)
    return h-r+Math.sqrt(r*r-b*b*u*u)
  }
  const n=peak?2:18
  for(const [h0,h1,D,M] of [[-.074,.012,d*.68,stone],[.012,.119,d*.91,cream],[.122,.192,d,stone]]){
    const p=new T.Shape()
    p.moveTo(-b/2,h0)
    for(let j=0;j<=n;j++)p.lineTo((j/n-.5)*b,z(j/n)+h1)
    for(let j=n;j>=0;j--)p.lineTo((j/n-.5)*b,h0===-.074?h0:z(j/n)+h0)
    p.closePath()
    f.solid(x,y,-.011,new T.ExtrudeGeometry(p,{depth:D+.011,bevelEnabled:false}),M)
  }
  for(const [dy,add,t,H,m] of [[-.08,.08,.95,.135,cream],[-.196,-.058,.817,.091,stone],[-.264,-.155,.75,.051,cream]])
    slab(f,x,y+dy,d*t,b+add,H,d*t+.024,m)
}

// Relief and carved limestone are sampled from the original masonry,
// independently of the openings, fluted mouldings and painted woodwork.
function shoulder(f,x,y,s,h,d){
  const path=new T.Shape()
  path.moveTo(0,0);path.lineTo(.432,0)
  path.bezierCurveTo(.717,.136,.669,.47,.473,.669)
  path.bezierCurveTo(.284,.872,.158,1.069,.227,1.67)
  path.bezierCurveTo(.493,1.741,.423,1.966,.29,1.99)
  path.lineTo(0,1.99);path.closePath()
  const g=new T.ExtrudeGeometry(path,{depth:.134,bevelEnabled:false}).scale(s,h/1.99,1)
  f.solid(x,y,d-.119,g,cream)
  const pts=[]
  for(let j=0;j<25;j++){
    const a=j*.375,r=.251*(1-j/27)
    pts.push(new T.Vector3(s*(.296+r*Math.cos(a)),(.33+r*Math.sin(a))*h/1.99,.008))
  }
  f.solid(x,y,d+.019,new T.TubeGeometry(new T.CatmullRomCurve3(pts),26,.029,5,false),stone)
  f.solid(x+s*.264,y+h*.925,d+.015,new T.TorusGeometry(.081,.027,5,12),cream)
}
function louvre(f,x,y,open,paint){
  for(const s of SI){
    const theta=open[s<0?0:1],w=.774
    const a=x+s*(.78-w*.5*Math.cos(theta)),d=.21+w*.5*Math.sin(theta)
    const leaf=(v,h,b,t,offset,m)=>{
      const g=new T.BoxGeometry(b,h,t).rotateY(s*theta)
      f.solid(a+offset*s*Math.sin(theta),y+v,d+offset*Math.cos(theta),g,m)
    }
    leaf(.975,1.95,w,.056,0,paint)
    for(const h of [.475,1.463])leaf(h,.833,w-.103,.035,.021,ebony)
    for(let i=0;i<20;i++){
      const v=.113+i*.089+(i>9?.107:0)
      leaf(v,.052,w-.123,.058,.044,paint)
    }
  }
}
function mezzanine(f,x,y,i){
  const b=1.538,h=1.965
  f.box(x,y+.983,.055,b+.125,2.022,.154,iron)
  frame(f,x,y,.151,b,h,.095,ash)
  for(const a of [-.51,.51])f.box(x+a,y-.201,.22,.134,.291,.306,cream)
  for(const [v,w,d,H] of [[-.115,2.78,.331,.115],[-.012,2.919,.44,.093],[2.037,1.93,.274,.157],[2.173,2.274,.359,.107],[2.262,2.317,.431,.083]])
    slab(f,x,y+v,d,w,H,d+.017,cream)
  for(const s of SI)shoulder(f,x+s*.833,y+.013,s,1.97,.227)
  const window=i===8?corner([153,161,191,172,190,248,152,238]):arm([866,919,1036,919,1039,979,863,977])
  surface(f,window,x,y+.033,.139,1.499,1.89)
  f.box(x,y+.979,.151,.044,1.887,.044,iron)
  f.box(x,y+1.09,.153,1.465,.064,.044,iron)
  const angles=[[0,0],[1.436,1.872],[1.574,.218],[0,0],null,[1.247,1.83],[1.92,2.48],[.073,.523],[1.732,2.103]]
  louvre(f,x,y+.036,angles[i],i>4&&i<8?green:i===8?0x384746:0x413f3e)
  if(i===8)surface(f,corner([127,142,150,151,150,239,124,232]),x-1.119,y+.053,.274,.495,1.886)
}

function wrought(f,x,y,width,d,deep){
  const rear=deep?d-.71:d-.429
  for(const v of [.048,.179,.927,1.01])f.box(x,y+v,d,width,.031,.038,iron)
  for(const side of SI){
    const a=x+side*width/2
    f.box(a,y+.513,d,.041,1.023,.048,iron)
    for(const v of [.054,.991])f.box(a,y+v,(d+rear)/2,.037,.039,d-rear,iron)
    for(let j=1;j<=3;j++)f.box(a,y+.52,rear+(d-rear)*j/4,.026,.989,.023,iron)
  }
  // Interlocking arcs behind two straight rails preserve the silhouette
  // through the glass at a grazing angle. The centre has a double rosette.
  const n=deep?6:4,step=width/n
  for(let k=0;k<n;k++){
    const c=x+(k+.5)*step-width/2
    if(deep&&(k===2||k===3))continue
    f.box(c-step/2,y+.511,d,.024,.894,.025,iron)
    for(const s of SI){
      const g=new T.TorusGeometry(.193,.015,4,14,1.699*pi).scale(step*1.628,.838,1)
      g.rotateZ(s>0?.474:pi+.474)
      f.solid(c,y+.539+.162*s,d,g,iron)
    }
    f.ball(c,y+.541,d,.047,.047,.044,iron,5)
  }
  if(deep){
    for(const r of [.338,.426])f.solid(x,y+.533,d,new T.TorusGeometry(r,.019,4,27).scale(1.073,1,1),iron)
    for(const s of SI){
      f.box(x+s*step,y+.514,d,.026,.937,.033,iron)
      for(const v of [-1,1]){
        const g=new T.TorusGeometry(.101,.016,4,11,pi*1.61).rotateZ(s*v*.83)
        f.solid(x+s*.524,y+.534+v*.209,d,g,iron)
      }
    }
  }
}
function tallWindow(w,f,x,y,i){
  const centre=i===4,b=centre?1.914:1.803,h=4.238,d=centre?.342:.154
  slab(f,x,y+h/2,d-.058,b+.22,h+.175,d+.01,old)
  surface(f,i===4?arm([856,799,1045,799,1053,1104,843,1104]):
    i===8?east([1122,687,1212,599,1236,857,1141,936]):arm([1658,794,1850,795,1910,956,1722,957]),
    x,y+.02,d,b,h-.02)
  glass(w,f,x,y+.03,d+.008,b,h-.044)
  frame(f,x,y,d+.036,b,h,.127,iron)
  for(const v of [1.049,2.118,3.102])f.box(x,y+v,d+.043,b,.058,.054,iron)
  f.box(x,y+h*.499,d+.049,.066,h,.083,iron)
  for(const side of SI){
    const u=x+side*(b/2+.164)
    f.box(u,y+h*.511,d+.078,.195,h+.1,.35,cream)
    f.box(u+side*.157,y+h*.498,d+.154,.097,h-.041,.21,stone)
    f.solid(u+side*.249,y+h-.259,d+.244,new T.TorusGeometry(.101,.035,6,13),cream)
    f.box(u+side*.197,y+h-.597,d+.193,.096,.548,.138,cream,side*-.194)
  }
  for(const [v,B,D,H] of [[.081,2.543,.311,.176],[.208,2.704,.411,.094],[.321,2.842,.485,.111]])
    slab(f,x,y+h+v,d+D-.116,B,H,d+D,cream)
  if(!centre)cap(f,x,y+h+.736,3.443,.697,.645,i%2!==0)
  const reach=centre?1.372:.654,deck=centre?4.244:2.254
  slab(f,x,y-.077,reach,deck+.179,.153,reach+.01,cream)
  wrought(f,x,y,deck,reach-.041,centre)
}
function cornerStone(f,edge,s,y,top){
  // Thirty-nine drafted bands terminate in the actual return. The lower
  // courses have rounded bolsters alternating with square-edged blocks.
  const n=39,unit=(top-y-.987)/n
  for(let j=0;j<n;j++){
    const h=y+.117+(j+.5)*unit,b=1.981+(j<3?.061:0)
    const d=j%2?.281:.317
    slab(f,edge+s*(b-.271)/2,h,d,b+.271,unit-.035,d+.03,j<5?old:stone)
    if(j%2){
      const g=new T.CylinderGeometry(unit*.382,unit*.382,b+.269,9).rotateZ(pi/2)
      f.solid(edge+s*(b-.27)/2,h,d-.064,g,j<5?old:cream)
    }
  }
  for(const [v,w,depth,H] of [[-.737,2.146,.429,.159],[-.472,2.278,.518,.316],[-.239,2.442,.547,.153],[.138,2.133,.347,.526],[.446,2.253,.437,.129]])
    slab(f,edge+s*.883,top+v,depth,w,H,depth+.042,cream)
}

// Entrances on two separate polygons meet in one architectural elevation.
// Axes 8 and 9 are separated by the cadastral seam rather than a street.
export function provence(w,f,melita,top,end){
  const y=f.grade(portal),row=[...cut,[f.L+last[0],...last.slice(1)]]
  const side=makeSide(w,end)
  const near=[...row.slice(0,4),...row.slice(5)]
  const b=f.L+end.L
  roof(f,end,y,top,b)
  cornerStone(f,0,1,y,top)
  cornerStone(end,end.L,-1,y,top)
  cornerStone(melita,melita.L,-1,y,top)
  cornerStone(side,0,1,y,top)
  frieze(f,row,b,y,top)
  for(const p of near){
    const i=row.indexOf(p),frame=i===8?end:f
    const c=i===8?last:p
    shop(w,frame,c,i)
    mezzanine(frame,c[0],y+5.192,i)
    tallWindow(w,frame,c[0],y+9.155,i)
  }
  museum(w,f,y,top)
  westStreet(w,melita,y,top)
  cartStreet(side,y,top)
}
function makeSide(w,f){
  const [x,z]=f.at(f.L),L=12.18,yaw=-Math.atan2(-29.38,-.44),c=Math.cos(yaw),s=-Math.sin(yaw)
  const at=(u,d=0)=>[x+c*u-s*d,z+s*u+c*d]
  return {L,yaw,at,grade:u=>w.ground(...at(u)),
    box(u,y,d,b,h,t,m,tilt=0,pitch=0){const [X,Z]=at(u,d);w.box(X,y,Z,b,h,t,m,yaw,tilt,pitch)},
    solid(u,y,d,g,m){const [X,Z]=at(u,d);w.mesh(g,m,X,y,Z,yaw)}}
}

function roof(f,end,y,top,b){
  // Continue the tall façade across the last short parcel on Carts Street.
  const h=top-10.77
  end.box(end.L/2,top-h/2,-6.096,end.L+.019,h,12.169,stone)
  // The LiDAR rises about 2.3 m above the middle of the long, narrow hall.
  const ridge=new T.Shape()
  ridge.moveTo(-6.002,0);ridge.lineTo(.14,2.224);ridge.lineTo(6.048,0);ridge.closePath()
  const g=new T.ExtrudeGeometry(ridge,{depth:45.981,bevelEnabled:false}).rotateY(pi/2)
  f.solid(.07,top-.017,-6.102,g,cream)
  for(const [v,d,H,m] of [[-1.235,.238,.145,stone],[-1.078,.286,.153,cream],
    [-.84,.348,.346,stone],[-.597,.475,.158,cream],[-.488,.554,.086,old],
    [-.323,.639,.211,cream],[-.117,.816,.175,stone],[.038,.856,.133,cream]]){
    slab(f,b/2,top+v,d,b+.09,H,d+.021,m)
  }
  for(let j=0;j<15;j++){
    const a=1.662+j*(b-3.324)/14
    if(Math.abs(a-portal)<5.1)continue
    f.box(a,top-.004,.833,.149,.168,.171,old)
    f.solid(a,top+.018,.919,new T.CylinderGeometry(.079,.079,.052,9).rotateX(pi/2),0xbbb6a4)
  }
}
function frieze(f,row,b,y,top){
  for(const [h,d,H,m] of [[8.062,.214,.129,cream],[8.237,.329,.139,stone],
    [8.528,.269,.423,stone],[8.782,.4,.097,cream],[8.925,.5,.204,old],[9.055,.574,.117,cream]]){
    slab(f,b/2,y+h,d,b-.149,H,d+.017,m)
  }
  for(const j of [0,1,2,5,6,7]){
    const c=(row[j][0]+row[j+1][0])/2,wide=(j===0||j===2||j===5||j===7)
    const B=wide?1.419:.964
    slab(f,c,y+.868,.194,B,1.745,.209,stone)
    for(const a of wide?[-.314,.314]:[0]){
      slab(f,c+a,y+4.778,.156,.552,5.986,.188,cream)
      for(const [h,b,t,H] of [[1.78,.739,.254,.154],[1.873,.67,.198,.073],[7.635,.708,.244,.092],[7.769,.825,.318,.166]])
        slab(f,c+a,y+h,t,b,H,t+.015,cream)
    }
    // Upper pilasters terminate in a small shelf halfway down the jamb.
    slab(f,c,y+14.005,.103,1.041,5.881,.15,stone)
    for(const a of SI)slab(f,c+a*.529,y+14.087,.155,.068,5.69,.154,cream)
    slab(f,c,y+11.054,.263,1.336,.172,.296,cream)
    slab(f,c,y+10.928,.197,1.222,.094,.228,stone)
    slab(f,c,top-1.443,.238,1.299,.254,.272,cream)
    for(const a of SI)f.solid(c+a*.451,top-1.483,.252,new T.TorusGeometry(.118,.042,5,11),cream)
  }
}

const words=[
  ['epic','#efe06d','76px Arial'],['Artisans','#447265','bold 72px Georgia'],
  ['Centre','#5f6269','bold 74px Georgia'],['PARFOIS','#eee4d0','55px Arial'],
  ['P E A C O C K S','#f6f4ec','48px Arial'],['Häagen-Dazs','#ffedd7','bold 73px Georgia'],
  ['NATIONAL MUSEUM OF ARCHAEOLOGY','#dfbc78','53px Arial'],
  ['Heritage Malta','#fdf8ea','bold 67px Arial'],['145','#203446','bold 77px Georgia'],
  ['L O N D O N','#ece9de','54px Arial'],['Kipling','#151414','bold 74px Arial'],
  ['288','#433a30','bold 74px Georgia'],['TUNA','#eeeade','bold 65px Arial'],['FTIRA','#eeeade','bold 65px Arial'],
  ['St Francis Cafeteria','#692727','italic bold 78px Arial']
]
function type(w,f,i,x,y,d,b,h){
  if(!w.mats.provenceLettering){
    const canvas=document.createElement('canvas')
    canvas.width=1024;canvas.height=words.length*100
    const k=canvas.getContext('2d')
    k.textAlign='center';k.textBaseline='middle'
    for(const [j,[label,ink,font]] of words.entries()){
      k.fillStyle=ink;k.font=font
      // Let each line fill the strip so the final width is in metres.
      k.save();k.translate(512,50+j*100);k.scale(950/Math.max(1,k.measureText(label).width),1)
      k.fillText(label,0,0);k.restore()
    }
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
    w.mats.provenceLettering=new T.MeshStandardMaterial({name:'Auberge de Provence • lettering',map,
      emissiveMap:map,emissive:0xffffff,emissiveIntensity:.295,roughness:.63,alphaTest:.31})
  }
  const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setY(j,1-(i+.979-.958*uv.getY(j))/words.length)
  f.solid(x,y,d,g,w.mats.provenceLettering)
}
function sampleBlade(f,source,x,y,d,b,h){
  // Readable from either approach, just clear of the metal substrate.
  for(const s of SI){
    const plate={solid(u,v,z,g,m){f.solid(x+s*z,v,d-s*u,g.rotateY(s*pi/2),m)}}
    surface(plate,source,0,y,.039,b,h)
  }
}
function fan(f,x,y,d,b,r,c){
  const p=new T.Shape()
  p.moveTo(-b/2,0)
  for(let j=0;j<=26;j++)p.lineTo(-b*.5*Math.cos(j*pi/26),r*Math.sin(j*pi/26))
  p.closePath()
  f.solid(x,y,d-.075,new T.ExtrudeGeometry(p,{depth:.078,bevelEnabled:false}),c)
}
function shop(w,f,c,i){
  const [x,b,D,H]=c,y=f.grade(x),r=b*.467,h=H-r
  const paint=[0x2a2924,0x372d2b,0x984234,0xefe6d4,0,0x342627,0x232024,0x741031,0x3a3431][i]
  const z=-D+.058,ivory=0xf5eedb
  spandrel(f,x,y+h,b,r,D)
  arc(f,x,y+h,.042,b,r,.198,.223,cream,26)
  for(const s of SI){
    f.box(x+s*(b/2+.108),y+h/2,.053,.211,h,.179,cream)
    f.box(x+s*(b/2-.038),y+h*.498,-D*.5,.069,h,D,paint)
  }
  for(let k=1;k<12;k++){
    const a=k*pi/12
    f.box(x+(b*.5+.103)*Math.cos(a),y+h+(r+.098)*Math.sin(a),.157,.198,.009,.007,0x98856a,a)
  }
  // Inset strip lighting, threshold, two slim jambs and a true room
  // behind the glass. Views at both edges continue to the back wall.
  f.box(x,y+.035,-D/2+.034,b,.068,D+.19,cream)
  f.box(x,y+h-.071,-D*.48,b-.067,.078,D*.782,0x9b8e77)
  f.box(x,y+h-.126,-D*.462,b*.809,.026,.124,0xffe2a2)
  f.box(x,y+h/2,z,b-.032,h,.065,i===0?0x252725:i===2?0x9b453e:i===7?0xa45159:0x694c3a)
  const signD=-.114
  fan(f,x,y+h,signD,b-.055,r-.006,i===1?0x4b4744:paint)
  const lineY=y+h-.13
  if(i===0){
    type(w,f,0,x,lineY+.483,signD+.018,1.167,.667)
    f.box(x,y+h-.015,signD,b,.13,.153,silver)
    f.box(x-.915,y+3.51,.329,.066,.809,.709,ebony)
    sampleBlade(f,angles([978,901,1010,897,1010,935,979,942]),x-.915,y+3.208,.343,.62,.615)
    for(const s of SI){
      f.box(x+s*.821,y+1.488,z+.197,.532,2.354,.194,0xede8d9)
      for(let j=0;j<4;j++){
        f.box(x+s*.819,y+.683+j*.465,z+.35,.461,.032,.194,ash)
        f.box(x+s*.816,y+.849+j*.465,z+.363,.131,.243,.031,iron)
        f.box(x+s*.816,y+.851+j*.465,z+.382,.111,.223,.007,j%2?0x78acb6:0xe39f31)
      }
    }
    f.box(x,y+1.06,z+.418,.916,.96,.372,0xf2eece)
    type(w,f,0,x,y+1.109,z+.612,.664,.345)
  }else if(i===1){
    // The second arch has a dark roller shutter in the January survey.
    // The February photograph shows it raised, with the brass rack out.
    f.box(x,y+H+.192,.036,.387,.279,.12,0xb9ab90)
    type(w,f,11,x,y+H+.192,.102,.337,.243)
    type(w,f,1,x,y+h+.677,signD+.019,1.698,.531)
    type(w,f,2,x,y+h+.246,signD+.019,1.328,.575)
    f.box(x,y+1.276,z+.102,b-.136,2.428,.154,0x403a37)
    for(let j=0;j<5;j++){
      f.box(x,y+.362+j*.411,z+.269,b-.227,.057,.306,0xa27d52)
      for(let k=-3;k<=3;k++){
        const a=x+k*.274,v=y+.518+j*.411
        f.ball(a,v,z+.292,.104,.129,.059,[brass,0xcacaad,0x96874e,0x786143][(j+k+5)%4],6)
        f.solid(a,v-.043,z+.355,new T.TorusGeometry(.067,.013,4,9),brass)
      }
    }
  }else if(i===2){
    for(let j=0;j<6;j++)f.box(x,y+h+.035+j*.144,-.139,2.119-j*.148,.046,.109,ash)
    surface(f,store([371,610,453,621,452,745,370,742]),x,y+h-.204,-.069,b-.099,r+.162,null,r-.053)
    // This full-height advertising panel stands behind the opening.
    surface(f,store([373,750,418,750,418,934,373,944]),x-.459,y+.092,z+.058,1.149,2.476)
    for(let j=0;j<4;j++){
      f.box(x+.68,y+.406+j*.512,z+.185,.687,.062,.311,0x392721)
      for(const s of SI)f.box(x+.68+s*.127,y+.586+j*.512,z+.216,.239,.232,.221,s>0?ivory:iron)
    }
    f.box(x+b/2+.244,y+3.067,.482,.071,.739,1.076,0x282425)
    sampleBlade(f,store([470,650,535,651,535,692,470,693]),x+b/2+.244,y+2.702,.497,1.105,.726)
  }else if(i===3){
    f.box(x,y+h+.049,-.063,b+.03,.574,.165,ivory)
    type(w,f,10,x,y+h+.108,.027,1.649,.433)
    f.box(x,y+h-.066,.029,1.438,.023,.021,iron)
  }else if(i===5||i===6){
    f.box(x,y+h-.033,-.072,b-.016,.696,.165,paint)
    type(w,f,i===5?3:4,x,y+h+(i===6?.064:-.021),.021,b*.825,.413)
    if(i===6){
      f.box(x,y+h-.091,.029,1.47,.021,.022,0x404b7e)
      type(w,f,9,x,y+h-.207,.023,.782,.168)
    }else for(let j=0;j<4;j++)f.box(x,y+h+.449+j*.129,-.047,1.914-j*.199,.035,.159,ash)
  }else if(i===7){
    f.box(x,y+h-.039,-.067,b-.031,.454,.156,paint)
    type(w,f,5,x,y+h+.164,.021,b*.834,.5)
    for(let n=0;n<3;n++){
      f.box(x,y+.348+n*.262,z+.418,1.983,.242,.706,n===0?paint:0xb29680)
      for(let j=0;j<6;j++)f.ball(x+.293*(j-2.5),y+.495+n*.265,z+.623,.135,.095,.153,
        [0x78402c,0xd78f7e,0xdec999,0xe9dcd1,0xc8ac79,0xc5c584][j],6)
    }
    f.box(x,y+1.141,z+.58,2.008,.046,.58,silver)
    glass(w,f,x,y+.926,z+.852,2.022,.216)
    for(const s of SI)f.box(x+s*.647,y+1.988,z+.151,.945,.673,.073,s>0?ivory:paint)
  }else if(i===8){
    // Same number at the base of the Carts Street pier in 2013 and 2025.
    surface(f,['msh-festa',1920,1440,[139,1114,239,1155,228,1263,126,1252]],
      x,y+h-.211,-.058,b-.133,r+.165,null,r-.036)
    f.box(x,y+h-.14,-.087,b-.074,.237,.038,paint)
    for(const s of SI)f.box(x+s*.916,y+1.3,z+.315,.299,2.631,.568,0xc36c34)
    for(let j=0;j<8;j++){
      f.box(x,y+.384+j*.271,z+.142,1.528,.055,.236,ivory)
      for(let k=-2;k<=2;k++){
        const a=x+k*.293
        for(const s of SI)f.solid(a+s*.053,y+.474+j*.271,z+.235,new T.TorusGeometry(.047,.014,3,8).scale(1,.749,1),j%3?ebony:brass)
      }
    }
  }
  if(i===3||i===5||i===6){
    // Merchandise is representative of the dated display type.
    for(let j=0;j<4;j++){
      f.box(x,y+.327+j*.528,z+.297,b-.188,.052,.382,0xbba077)
      for(let k=-1;k<=1;k++){
        const a=x+k*.611,base=y+.531+j*.528
        const m=[0x9e6a46,0xb09166,0x343a35,0x725145,0xd1b290,0xc8714d][(j+k+i+2)%6]
        f.box(a,base,z+.312,.439,.307,.231,m)
        f.solid(a,base+.141,z+.331,new T.TorusGeometry(.112,.022,4,12,pi),m)
        f.box(a,base+.034,z+.442,.067,.049,.01,brass)
      }
    }
  }
  if(i!==1){
    glass(w,f,x,y+.079,-.306,b-.115,h-.229)
    for(const a of [-.373,.35])f.box(x+a*b,y+h*.47,-.32,.037,h*.891,.071,iron)
    for(const a of [-.228,.228])f.box(x+a,y+1.327,-.654,.029,.544,.029,silver)
    for(const a of [0,.614])f.box(x,y+.092+a*3.867,-.253,b-.063,.046,.081,silver)
  }
  if(i===8){
    f.box(x,y+H+.236,.145,.275,.183,.19,iron)
    f.box(x,y+H+.202,.284,.237,.065,.181,0xc7d6d3,0,.388)
  }
}

function pillars(f,x,y,base,high,upper){
  const bottom=y+base,H=high-base,shaft=H-.594,r=upper?.343:.368,d=upper?.632:.617
  f.column(x,bottom+.236+shaft/2,d,r*.872,r,shaft,cream,18)
  for(const [h,R,H] of [[.067,1.27,.134],[.16,1.119,.057],[.207,1.05,.047]]){
    f.column(x,bottom+h,d,r*R,r*R,H,stone,16)
  }
  const head=y+high
  f.column(x,head-.341,d,r,r*.859,.066,cream,16)
  f.column(x,head-.242,d,r*1.252,r,.143,stone,16)
  f.box(x,head-.084,d,.906,.161,.945,cream)
  if(upper)for(const s of SI){
    f.solid(x+s*.311,head-.266,d+.383,new T.TorusGeometry(.111,.04,5,13),cream)
    f.ball(x+s*.309,head-.269,d+.373,.058,.052,.033,stone)
  }
}
function shrine(f,c,y,s){
  const x=c+s*3.094,d=.101
  // Empty niches. The shallow half dome is inset between the columns.
  surface(f,gate([1298,255,1461,254,1452,641,1302,643]),x,y+3.202,d,1.323,3.052,null,.649)
  arc(f,x,y+5.62,.095,1.293,.609,.067,.184,cream)
  f.box(x,y+3.853,.213,.82,1.026,.311,stone)
  for(const [v,width,h,depth] of [[3.252,1.028,.122,.412],[3.323,.957,.062,.404],
    [4.412,.969,.122,.44],[4.527,1.146,.111,.493],[4.616,1.192,.071,.511],
    [4.728,.669,.169,.338],[4.949,.529,.274,.281],[5.129,.416,.099,.295]]){
    slab(f,x,y+v,depth,width,h,depth-.086,cream)
  }
  const W=s===1?.871:.797
  f.box(x,y+2.826,.152,W+.046,.645,.207,0xa99a7d)
  surface(f,s===1?gate([1333,665,1442,659,1443,743,1333,741]):gate([473,665,554,664,551,731,473,731]),x,y+2.53,.261,W,.597)
}
function flags(w,f,c,y){
  const x=c-3.844
  f.box(x,y+7.088,1.829,.039,3.901,.042,iron)
  for(const h of [4.404,8.558])f.box(x,y+h,1.579,.043,.043,1.72,iron)
  for(const i of [-1,1])line(f,x,y+6.443+i*1.884,1.077,x,y+6.443-i*1.781,2.365,.013,silver)
  f.box(x,y+6.481,1.746,.044,4.04,1.274,0x8d1c28)
  sampleBlade(f,store([703,391,756,389,750,601,704,602]),x,y+4.463,1.746,1.27,4.032)
  line(f,c,y+10.011,1.315,c,y+12.002,3.748,.033,0xcecec0)
  f.ball(c,y+12.002,3.748,.055,.055,.055,brass)
  const ang=new T.PlaneGeometry(1,1,21,9),{position:p,uv}=ang.attributes
  const flag=w.scene?.getObjectByName('Maltese flag')?.material?.map
  // The museum has one flag at the centre. An oblique, gently folded
  // cloth hangs from the elevated socket on the iron balcony.
  for(let i=0;i<p.count;i++){
    const u=uv.getX(i),v=1-uv.getY(i),curl=.116*Math.sin(u*11+v*2.43)*u
    p.setXYZ(i,-u*.841+curl,-v*1.081-u*1.62-u*u*.298,-v*1.317+u*.723+.173*Math.sin(u*5.54))
  }
  ang.computeVertexNormals()
  if(flag)f.solid(c,y+11.889,3.611,ang,new T.MeshStandardMaterial({name:'Auberge de Provence • flag',map:flag,side:T.DoubleSide}))
  else{
    const cols=[]
    for(let i=0;i<p.count;i++)cols.push(...new T.Color(uv.getX(i)<.5?0xf6f3e7:0xc32635).toArray())
    ang.setAttribute('color',new T.Float32BufferAttribute(cols,3))
    f.solid(c,y+11.889,3.611,ang,new T.MeshLambertMaterial({name:'Auberge de Provence • flag',vertexColors:true,side:T.DoubleSide}))
  }
}
function ramp(w,f,c,y){
  const steel=0x6e7d83,white=0xe4eaeb,mat=0x555d60
  const a=c-5.248,b=c-2.039,v=c-.583,l=b-a,h=.394,d=1.526
  f.box(c,y+.089,.361,3.868,.177,.913,cream)
  f.box(c,y+.258,.151,3.372,.178,.605,cream)
  f.box(c,y+.358,-.042,3.343,.069,.719,cream)
  // Ramp lies along the wall to the left. The two steps remain visible
  // beside it and the paired boot scrapers are cut into the lower jambs.
  f.box((a+b)/2,y+.169,d,Math.hypot(l,h),.048,1.124,mat,Math.atan2(h,l))
  f.box((b+v)/2,y+h-.032,d,v-b+.034,.062,1.124,mat)
  for(let k=0;k<36;k++){
    const x=a+l*(k+.5)/36,Y=y+h*(k+.5)/36
    f.box(x,Y+.007,d,.045,.017,1.124,steel,Math.atan2(h,l))
    if(k%3===1)f.box(x,Y+.018,d+.542,.074,.021,.059,0xe0bc66)
  }
  for(const s of SI){
    const z=d+s*.526
    for(const t of [.055,.618,.968])line(f,a,y+t,z,b,y+h+t,z,.022,steel)
    for(let i=0;i<5;i++){
      const u=i/4
      f.column(a+u*l,y+.483+h*u,z,.022,.022,.973,steel)
    }
    f.box(b+.044,y+.652,z,.042,1.322,.042,white)
    f.box(v,y+.679,z,.042,1.362,.042,white)
    for(const a of [v,b+.044]){
      f.box(a,y+.177,z,.062,.354,.062,steel)
      f.box(a,y+.024,z,.116,.048,.108,steel)
    }
    if(s===1)for(const t of [.657,.965])f.box((b+v)/2,y+h+t,z,v-b,.043,.043,white)
    if(s===1)for(const t of [.686,.982])f.box(v,y+h+t,d,.04,.04,1.08,white)
  }
  // The stairs join a flat landing behind the platform, leaving the
  // photographed narrow gap between the rail and the last plinth.
  f.box(c-1.218,y+h-.033,.561,1.245,.065,.846,mat)
  w.block(...f.at((a+v)/2,d),v-a,1.131,f.yaw)
  w.block(...f.at(c,.412),3.92,.918,f.yaw)
}
function museum(w,f,y,top){
  const [x,b,D,H]=cut[4],r=b/2,h=H-r
  spandrel(f,x,y+h,b,r,D)
  arc(f,x,y+h,.118,b,r,.319,.427,cream,28)
  arc(f,x,y+h,.201,b+.581,r+.29,.101,.406,stone,28)
  arc(f,x,y+h,.259,b+.791,r+.386,.059,.393,cream,28)
  const arch=gate([756,174,1151,169,1150,362,754,367])
  surface(f,arch,x,y+h-.011,.033,b,r+.011,null,r)
  arc(f,x,y+h,.096,b-.075,r-.048,.046,.122,green)
  arc(f,x,y+h,.103,1.393,.628,.034,.089,green)
  for(const s of SI)line(f,x+s*.333,y+h+.497,.148,x+s*.781,y+h+1.394,.148,.023,green)
  f.box(x,y+h-.198,.062,b+.032,.412,.183,green)
  type(w,f,6,x,y+h-.192,.161,b-.081,.313)
  for(const [v,W,h,d] of [[7.039,.427,.285,.514],[7.327,.534,.318,.63],[7.569,.74,.13,.716]])
    slab(f,x,y+v,d,W,h,d+.045,cream)
  // A shallow reception vestibule finishes at a back wall with the
  // high courtyard light. No part of the scene opens into empty space.
  f.box(x,y+.341,-D/2,b,.113,D+.029,'paving')
  f.box(x,y+4.834,-D/2,b,.124,D,0xddd2b8)
  for(const v of [-.325,-2.881,-4.667]){
    f.box(x,y+4.756,v,b,.074,.08,green)
    f.column(x,y+4.691,v,.089,.098,.034,0xffe3a2)
  }
  f.box(x,y+2.66,-D+.058,b-.026,4.627,.074,0x887154)
  f.box(x,y+3.243,-D+.139,1.39,1.865,.106,0xefdba7)
  frame(f,x,y+2.307,-D+.203,1.409,1.872,.076,green)
  f.box(x,y+3.246,-D+.216,.047,1.857,.039,green)
  f.box(x,y+3.378,-D+.217,1.421,.056,.041,green)
  f.box(x+.468,y+.866,-D+.536,2.243,.953,.759,0x654d35)
  f.box(x+.467,y+1.388,-D+.533,2.308,.112,.847,0xd5c8b4)
  f.box(x+.584,y+1.603,-D+.538,.41,.31,.058,ebony,0,-.144)
  glass(w,f,x,y+.402,-1.672,b-.334,3.923)
  for(const h of [2.837,2.961])f.box(x,y+h,-1.648,b-.121,.087,.086,silver)
  for(const s of SI){
    const u=x+s*1.549
    f.box(u,y+2.535,-.751,.125,4.402,1.523,green)
    for(let i=0;i<4;i++)for(const v of [-.364,-1.108]){
      f.box(u-s*.089,y+1.002+i*1.071,v,.067,.959,.616,0x19322e)
      f.box(u-s*.132,y+1.003+i*1.071,v,.025,.838,.506,green)
    }
    f.box(x+s*1.157,y+1.623,-1.662,.041,2.479,.049,ash)
    f.box(x+s*1.784,y+h/2,.119,.303,h,.298,cream)
    f.box(x+s*1.79,y+h-.017,.175,.527,.183,.396,stone)
    f.box(x+s*1.792,y+h-.157,.154,.483,.082,.355,cream)
    f.box(x+s*1.791,y+.492,.286,.269,.257,.049,0x66594b)
    f.solid(x+s*1.79,y+.464,.337,new T.TorusGeometry(.099,.023,5,12,pi),iron)
    for(const a of SI)f.column(x+s*1.791+a*.114,y+.51,.341,.025,.033,.158,iron)
    f.box(x+s*3.429,y+.908,.447,2.988,1.821,.934,stone)
    f.box(x+s*3.426,y+1.883,.494,3.013,.176,1.017,cream)
    w.block(...f.at(x+s*3.42,.478),3.055,1.043,f.yaw)
    shrine(f,x,y,s)
    for(const off of [2.433,4.391]){
      pillars(f,x+s*off,y,1.964,7.888,false)
      pillars(f,x+s*off,y,10.856,top-y-.517,true)
    }
    const a=x+s*3.411
    f.box(a,y+10.017,.493,2.94,1.742,1.059,stone)
    f.box(a,y+10.84,.542,3.136,.139,1.123,cream)
    f.box(a,top-.328,.49,2.987,.416,1.067,cream)
    cap(f,a,top+.249,3.346,.678,1.413,false)
  }
  f.box(x+2.458,y+1.28,.956,.706,.603,.081,0x9e1c25)
  type(w,f,7,x+2.458,y+1.273,1.006,.621,.199)
  for(const [v,W,H,d,m] of [[7.951,9.949,.137,1.17,cream],[8.062,10.096,.084,1.294,stone],
    [8.395,9.843,.582,1.058,stone],[8.728,10.162,.136,1.286,cream],[8.866,10.372,.145,1.384,old],
    [9.011,10.447,.152,1.485,cream]])slab(f,x,y+v,d,W,H,d+.053,m)
  tallWindow(w,f,x,y+9.155,4)
  f.box(x,top-1.529,.138,3.387,4.458,.348,stone)
  f.box(x,y+14.366,.406,3.422,.236,.845,cream)
  const relief=(u,v)=>.092*Math.sin(pi*v)*Math.sin(pi*u)*(.64+.348*Math.cos(6*pi*u))
  surface(f,arm([811,576,1085,575,1097,656,798,657]),x,y+14.508,.341,3.119,1.117,relief)
  frame(f,x,y+14.473,.436,3.134,1.195,.113,cream,.197)
  surface(f,arm([830,468,1062,464,1070,566,826,566]),x,y+15.737,.336,2.982,2.135,relief)
  for(const s of SI)f.box(x+s*1.529,y+16.809,.376,.108,2.24,.197,cream)
  cap(f,x,top+.779,4.591,.824,1.068,true)
  ramp(w,f,x,y)
  flags(w,f,x,y)
}

function returnWindow(f,u,y,b,h,timber,opaque=false){
  slab(f,u,y+h/2,.084,b+.228,h+.294,.127,stone)
  slab(f,u,y+h/2,.101,b+.034,h+.013,.083,opaque?0xc8b18e:0x5b5953)
  if(!opaque){
    for(const a of [-1,1])slab(f,u+a*b*.244,y+h/2,.119,b*.441,h-.095,.044,0x968e76)
    frame(f,u,y,.148,b,h,.068,timber)
    f.box(u,y+h*.548,.149,b,.054,.061,timber)
    f.box(u,y+h*.5,.15,.047,h,.055,timber)
  }
  f.box(u,y-.074,.119,b+.454,.155,.301,cream)
  f.box(u,y+h+.119,.104,b+.296,.168,.291,stone)
  f.box(u,y+h+.243,.157,b+.442,.103,.352,cream)
}
// The railing sits over the downhill jamb. The boards are independently
// planted in the sloping pavement outside the two neighbouring windows.
function cafeteria(w,f,y){
  const u=3.764,h=y+4.243
  f.box(u,h-.083,.213,1.706,.134,.571,cream)
  for(const j of [.064,.89]){
    f.box(u,h+j,.494,1.492,.045,.051,green)
    for(const s of SI)f.box(u+s*.726,h+j,.267,.044,.048,.481,green)
  }
  for(let i=-6;i<=6;i++){
    const x=u+i*.121
    f.box(x,h+.468,.494,.024,.873,.029,green)
    if(i%2===0)f.ball(x,h+.37,.494,.039,.069,.039,green,6)
  }
  for(const [x,b,round] of [[5.493,.635,true],[6.636,.702,false]]){
    const base=f.grade(x),c=round?0x972828:0x462820
    for(const s of SI){
      const t=x+s*(b-.058)*.5
      f.box(t,base+.536,.49,.046,1.104,.06,c)
      f.box(t,base+.058,.459,.055,.065,.45,iron)
      line(f,t,base+.741,.48,t,base+.05,.252,.021,c)
    }
    f.box(x,base+.626,.489,b,.895,.069,c)
    f.box(x,base+.626,.534,b-.078,.79,.032,0x252323)
    if(round){
      f.box(x,base+.969,.562,b-.067,.034,.029,0xb83c37)
      f.solid(x,base+1.018,.49,new T.CylinderGeometry(.303,.303,.069,24).rotateX(pi/2),c)
      surface(f,angles([444,1156,502,1153,500,1188,445,1191]),x,base+1.009,.568,b-.058,.302,null,.278)
    }else{
      for(let i=0;i<2;i++)type(w,f,12+i,x-.085,base+.902-i*.104,.557,.31,.137)
    }
    w.block(...f.at(x,.452),b,.467,f.yaw)
  }
}
function westStreet(w,f,y,top){
  cafeteria(w,f,y)
  // The Epic side display is a closed window. The smaller shop uphill
  // uses the mapped Melita threshold, OSM node 12766777934.
  for(const [i,[x,b,D,H]] of melitaCuts().entries()){
    const base=f.grade(x)
    frame(f,x,base+.04,.118,b,H-.067,.179,cream,.263)
    f.box(x,base+.028,-D/2+.063,b,.103,D+.177,cream)
    for(const s of SI)f.box(x+s*(b/2-.036),base+H/2,-D/2,.077,H,D,0x76634b)
    if(i===1){
      f.box(x,base+H/2,-D+.068,b-.081,H-.139,.091,ebony)
      // Float the display just inside the glass. Set the poster far
      // enough forward to keep the logo in view from the café.
      frame(f,x,base+.153,.031,b-.118,H-.24,.129,0x45362d)
      f.box(x,base+H*.502,-.659,b-.121,H-.24,.06,ebony)
      surface(f,angles([549,997,663,989,636,1188,513,1169]),x,base+.219,-.619,b-.175,H-.358)
      glass(w,f,x,base+.183,-.155,b-.071,H-.291)
    }else{
      f.box(x,base+H/2,-D+.104,b,H,.12,0x703d2c)
      frame(f,x,base+.214,-D+.189,b-.24,H-.478,.076,0x462a1f)
      f.box(x,base+1.424,-D+.227,.039,H-.394,.055,0x422819)
      for(const s of SI)f.box(x+s*.36,base+1.714,-D+.209,.593,.977,.025,0x2c2825)
      f.box(x,base+.367,-.59,b-.287,.71,.642,0x513329)
      for(const s of SI)frame(f,x+s*b*.202,base+.131,-.253,b*.359,.409,.028,0x85614a)
      f.box(x,base+.797,-.575,b-.159,.272,.803,0x77574a)
      f.box(x,base+.964,-.566,b-.082,.048,.826,silver)
      f.box(x,base+1.432,-.604,b-.213,.051,.538,silver)
      glass(w,f,x,base+.949,-.292,b-.194,.481)
      for(let k=0;k<8;k++)f.ball(x+(k-3.5)*.18,base+1.016,-.451,.098,.045,.075,0xd3984a,5)
      // The lettering on the original fascia is only 75 pixels across.
      // Keep the return and border in relief and redraw the type at scale.
      f.box(x,base+H+.354,.109,b+.023,.515,.196,0x54372a)
      f.box(x,base+H+.351,.216,b-.036,.453,.033,0xe5ca9e)
      type(w,f,14,x,base+H+.356,.239,b-.14,.432)
      f.box(x-b*.5,base+2.466,.262,.223,.149,.055,0xf4eee1)
      type(w,f,8,x-b*.5,base+2.466,.297,.18,.129)
    }
  }
  for(const [x,v,b,h] of [[3.764,4.282,1.368,1.889],[8.783,4.361,1.598,2.162],
    [1.813,9.629,1.313,2.961],[4.427,9.634,1.525,3.01],[8.858,9.644,1.571,3.127]]){
    returnWindow(f,x,y+v,b,h,0x766e5c)
    for(const s of SI)glass(w,f,x+s*b*.251,y+v+.064,.145,b*.409,h-.125)
  }
  for(const u of [2.31,4.729,7.041])returnWindow(f,u,y+13.751,1.035,1.384,'light',true)
  for(const [u,h] of [[6.274,3.886],[7.161,3.953]]){
    f.box(u,y+h,.242,.793,.531,.489,0xb6ac92)
    for(let j=0;j<8;j++)f.box(u,y+h-.183+j*.051,.493,.633,.021,.019,0x67625b)
    f.box(u,y+h-.318,.247,.857,.054,.539,iron)
  }
  for(const v of [3.558,3.609])f.box(4.884,y+v,.086,9.764,.027,.043,ash)
  f.box(f.L-1.068,y+2.673,.39,.439,.942,.053,iron)
  surface(f,angles([750,946,772,947,762,1025,739,1023]),f.L-1.068,y+2.235,.422,.392,.883)
  f.box(f.L/2,top-.022,.141,f.L,.181,.325,cream)
}
function cartStreet(f,y,top){
  // At Carts the façade turns past the no-entry sign. Plain jambs
  // continue towards the lower adjoining flat roof, then stop.
  for(const [u,v,b,h] of [[3.438,5.154,1.279,2.003],[7.02,5.054,1.396,2.128],[10.307,5.153,1.36,2.06],
    [3.486,10.064,1.337,2.881],[7.018,10.064,1.391,2.873],[10.321,10.064,1.327,2.828]])
    returnWindow(f,u,y+v,b,h,0x685d4a)
  for(const [u,v] of [[3.334,14.398],[7.349,14.412],[10.523,14.382]])returnWindow(f,u,y+v,.911,1.099,cream,true)
  f.box(f.L/2,top-.044,.142,f.L,.196,.361,cream)
  for(const [r,d,m] of [[.322,.386,0xeee8d8],[.286,.412,0xaf2c25]])f.solid(1.067,y+2.651,d,new T.CircleGeometry(r,22),m)
  f.box(1.067,y+2.651,.423,.414,.103,.021,0xfaf9e9)
}
