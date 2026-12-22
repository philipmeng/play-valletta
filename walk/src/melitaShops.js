import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {surface,glass} from './storefront.js'
import {arc,crown,pediment} from './merchantsStone.js'

// South side of Republic, looking back towards the gate. Each strip runs
// from the lower number on the right to the higher number on the left.
// Opening, clear width, shop depth, transom, fit-out and upper windows.
// The same sawcut takes out the store AND the windows above it. Reinsert
// only spandrels and jambs, so the reveals also work at grazing incidence.
const main=540662453,a=1245618273,b=a+1,c=a+2,d=a+3,e=a+4
const tops={[main]:13.66,[a]:11.68,[b]:11.86,[c]:12.77,[d]:12.92,[e]:12.68}
export const melitaShopsTop=id=>tops[id]
const classic=[[4.58,2.12,1.32],[8.02,2.51,1.42]]
const double=[[4.52,2.32,1.32],[8.11,2.27,1.36]]
const club=[[4.47,2.56,1.53],[8.56,2.45,1.48],[12.41,1.91,1.3]]
const offices=[[5.03,2.43,1.82],[8.85,2.34,1.82],[12.32,1.85,1.82]]
const corner=[[5.37,1.94,2.09],[8.81,2.24,1.85],[12.28,1.66,1.59]]
const palace=[
  [2.29,3.51,2.52,3.51,'pandora',classic],
  [7.192,2.474,3.73,4.625,'arches',[[5.66,1.61,1.11],[8.02,2.51,1.41]]],
  [12.252,3.053,2.02,2.96,'coffee',classic],
  [16.856,2.801,1.55,3.058,'tiffany',classic]
]
const market={
  [a]:[[2.817,4.984,2.49,3.33,'tailor',double],[6.968,2.324,.708,3.818,'cups',double]],
  [b]:[[2.943,4.948,2.72,3.58,'matalan',double]],
  [c]:[[2.023,2.89,2.14,3.28,'gopaldas',double],[6.024,3.838,2.51,3.405,'boutique',double]],
  [d]:[[2.128,3.486,2.452,3.58,'amorino',double],[6.784,3.436,2.195,3.264,'agenda',double]],
  [e]:[[1.762,2.7,1.43,3.105,'cloth',double],[4.358,1.733,.575,2.97,'optician',double],[6.746,1.86,.633,3.076,'shut',double]]
}
const bank=[
  [3.461,3.814,1.834,4.445,'rolex',corner],
  [7.538,2.254,.813,4.026,'atm',offices],[11.116,2.655,1.038,4.046,'bov',offices],
  [15.512,3.723,1.181,4.046,'bank',offices],[19.442,2.386,.9,3.876,'atmWest',offices],
  [21.701,1.247,.809,3.367,'mobile',[[4.5,2.4,1.02],[8.46,2.34,1.04]]],
  [24.532,3.428,.769,3.28,'pavilion',club],[27.492,1.716,1.247,3.19,'felix',club],
  [30.045,2.406,1.541,3.385,'club',club],[33.717,2.837,.752,3.151,'shut',club]
]
const melita=[[4.033,4.077,1.18,3.264,'tiffanySide',[[4.51,1.708,1.248],[8.03,2.4,1.428]]]]
const john=[[2.196,2.568,1.176,3.86,'small',corner],[6.92,3.421,1.278,4.412,'large',corner]]
function cuts(rows,offset=0){
  return rows.map(([x,b,d,,,windows])=>[x+offset,b,d,windows.at(-1)[0]+windows.at(-1)[1]])
}
export function melitaShopsCuts(id,j,L=Math.hypot(36.12,.11)){
  if(id===main){
    if(j===15)return cuts(palace)
    if(j===11)return cuts(bank)
    if(j===0)return cuts(melita)
    if(j===10)return cuts(john,L-10.36)
  }
  if(j===3&&market[id])return cuts(market[id])
}
const S=[-1,1],pi=Math.PI,iron=0x20201f,coal=0x16181a,cream=0xeee7d9,white=0xfdf7ed,brass=0xae854e
const sage=0x82815c,pine=0x143630,grey=0x36393a,aged=0x5c4838,bankRed=0x6c1930
const stone='stone',pale='light',ebony=0x292423,amber=0xf5c55e
const tiff=q=>['msh-tiffany',1267,1900,q],fest=q=>['msh-festa',1180,885,q]
const pov=q=>['prv-shops',1180,787,q],gop=q=>['shop-gop',624,1110,q]
// Proof coordinates in the photographer's upright (EXIF) orientation.
const panes=[tiff([395,835,409,825,409,879,395,889]),tiff([693,654,728,651,730,715,690,718]),
  tiff([836,669,860,674,863,737,842,731]),tiff([177,1031,186,1023,186,1068,177,1077]),
  fest([1102,366,1124,347,1124,466,1105,480]),fest([1161,331,1174,323,1175,434,1161,442])]
const pennant=fest([885,744,921,735,925,771,884,779])
const cornerStone=tiff([641,925,747,915,720,1048,659,1045])
const signs=new WeakMap()
function type(f,x,y,z,b,h,text,color='#fff9ec',bg=null,font='bold 1em Arial',turn=0){
  // Store the small individual signs in a single atlas per world. Only
  // these shop-specific labels are rasterised, no facade-sized billboards.
  let q=signs.get(f.w)
  if(!q||q.n===64){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=2048
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    const mat=new T.MeshStandardMaterial({map,alphaTest:.34,roughness:.71})
    mat.name='Republic Street · applied lettering'
    q={ctx:canvas.getContext('2d'),mat,n:0};signs.set(f.w,q)
  }
  const n=q.n++,l=n%4*512+5,t=Math.floor(n/4)*128+5,k=q.ctx
  if(bg){k.fillStyle=bg;k.fillRect(l,t,502,118)}
  k.fillStyle=color;k.textAlign='center';k.textBaseline='middle'
  k.font=font.replace('1em','93px')
  // Preserve the width of a short word inside its own physical rectangle.
  k.save();k.translate(l+251,t+60);k.scale(484/Math.max(1,k.measureText(text)?.width||484),1)
  k.fillText(text,0,0);k.restore();q.mat.map.needsUpdate=true
  const g=new T.PlaneGeometry(b,h).rotateY(turn),a=g.attributes.uv
  for(let i=0;i<a.count;i++)a.setXY(i,(l+502*a.getX(i))/2048,1-(t+118*(1-a.getY(i)))/2048)
  f.solid(x,y,z,g,q.mat)
}
function frame(f,x,y,z,b,h,t,m,th=t){
  for(const s of S){
    f.bar(x+s*b/2,y,z,t,h+t,th,m)
    f.bar(x,y+s*h/2,z,b,t,th,m)
  }
}
function blade(f,x,y,b,h,bg,label,fg='#fff',font='bold 1em Arial',support=iron){
  const m=b/2+.214
  f.bar(x,y,.158,.1,h*.72,.315,support)
  f.bar(x,y,m,.125,h,b,bg)
  if(label)for(const s of S)type(f,x+s*.065,y,m,b*.9,h*.65,label,fg,null,font,s*pi/2)
}
function stonePier(f,x,y,b,h,courses){
  const t=h/courses
  for(let i=0;i<courses;i++)f.box(x,y+(i+.5)*t,.07,b,t-.021,.179,i%5===1?stone:pale)
  for(const [dy,height,v]of [[.15,.3,.1],[.356,.102,.087],[h-.273,.146,.084],[h-.112,.128,.171]])
    f.box(x,y+dy,v,b+v*.926,height,v*1.98,pale)
}
function leaves(f,x,y,z,b,h,c,open){
  const w=b*.46
  for(const s of S){
    const u=x+s*(open?b*.5+w*.52:w*.5)
    f.bar(u,y+h/2,z,w,h,.07,c);frame(f,u,y+h/2,z+.044,w-.083,h-.09,.043,c)
    const count=Math.ceil(h/.112)
    for(let i=1;i<count;i++)f.bar(u,y+i*h/count,z+.057,w-.093,.066,.074,c,0,.48)
    f.bar(u,y+h*.42,z+.072,w-.02,.09,.053,c)
  }
}
function rail(f,x,y,b,d,scroll=false){
  const h=.925
  for(const v of [.025,.104,h-.097,h])f.bar(x,y+v,d,b+.052,.034,.037,iron)
  const count=Math.ceil(b/(scroll?.239:.149))
  for(let i=0;i<=count;i++){
    const u=x+(i/count-.5)*b
    f.bar(u,y+h*.5,d,.019,h,.019,iron)
    if(scroll&&i!==count){
      const half=b/count*.5
      for(const s of S)annaWire(f,[[u+.003,y+h*.48,d],[u+.018,y+.46+s*.288,d],[u+half,y+.46+s*.355,d],[u+2*half-.017,y+.46+s*.288,d],[u+2*half,y+h*.48,d]],.009,iron,7)
    }
  }
  for(const s of S){
    for(const v of [.05,.86,.924])f.bar(x+s*b*.5,y+v,d*.5,.033,.031,d,iron)
    for(let j=.17;j<d-.05;j+=.173)f.bar(x+s*b*.5,y+.46,j,.019,.913,.02,iron)
  }
}
function bracket(f,x,y,d,b,t=1,carved=false){
  const shape=new T.Shape()
  shape.moveTo(0,0);shape.lineTo(d,0);shape.lineTo(d,-.165*t)
  shape.bezierCurveTo(d,-.53*t,.5*d,-.23*t,.409*d,-.598*t)
  shape.bezierCurveTo(.365*d,-.805*t,.254*d,-.984*t,0,-t);shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:b,bevelEnabled:false,curveSegments:5})
  g.rotateY(-pi/2);f.solid(x+b*.5,y,-.02,g,pale)
  f.box(x,y-.057*t,d/2,b+.072,.116*t,d+.108,stone)
  if(carved){
    f.ball(x,y-.378*t,d*.82,b*.47,t*.166,.149,stone,8)
    // Roll the volute back into its support. The sunny side of an
    // adjacent balcony must not inherit the black sky behind a carving.
    for(const sign of S){
      f.solid(x+sign*b*.467,y-t*.337,d*.812,
        new T.TorusGeometry(b*.313,b*.062,5,13).rotateY(Math.PI/2),pale)
    }
    f.ball(x,y-t*.96,.159,.114,.143,.121,pale,7)
  }
}
function ledge(f,x,y,b,d,n,carved=false){
  f.box(x,y-.12,d*.48,b+.211,.19,d+.098,stone)
  f.box(x,y-.03,d*.49,b+.281,.09,d+.169,pale)
  f.box(x,y-.22,d*.49,b+.144,.059,d+.054,pale)
  for(let i=0;i<n;i++)bracket(f,x+(i/(n-1)-.5)*(b-.306),y-.239,d,carved?.352:.253,carved?1.076:.5,carved)
}
function gallery(f,x,y,b,n,col,kind=0){
  // Four different aprons in the photographs: open ironwork, plain
  // recessed panels, wider raised central reliefs, and long glazing bars.
  const d=1.072,h=kind===1?2.677:2.89,c=b/n
  ledge(f,x,y,b,d,Math.max(3,Math.ceil(n/2)+1),!!kind)
  for(const z of [.036,.803,h-.062,h+.069])f.bar(x,y+z,d*.49,b+.122,z===h+.069?.097:.114,d+.123,col)
  for(let i=0;i<n;i++){
    const u=x+((i+.5)/n-.5)*b
    f.bar(u,y+1.777,d-.097,c,1.905,.097,0x272b29)
    surface(f,panes[(i+(col===pine?0:3))%6],u,y+.856,d-.042,c-.028,h-.939)
    f.bar(u,y+h-.606,d+.017,c,.056,.096,col)
    if(kind===1){
      for(let j=0;j<4;j++){
        const xx=u+c*((j+.5)/4-.5)
        f.bar(xx,y+.412,d,.046,.746,.047,col)
        f.bar(xx,y+.432,d,.064,.109,.064,col)
      }
    }else if(i%2===0){
      const w=i+1<n?c*2:c,U=u+(w-c)*.5
      f.bar(U,y+.421,d-.066,w-.007,.795,.133,col)
      frame(f,U,y+.421,d+.028,w-.137,.541,.046,col)
      if(kind===2)f.bar(U,y+.421,d+.04,w-.27,.421,.065,col)
    }
  }
  for(let i=0;i<=n;i++)f.bar(x+(i/n-.5)*b,y+h*.5,d+.016,i%2===0?.096:.055,h,.101,col)
  for(const s of S){
    const u=x+s*(b*.5-.043)
    f.bar(u,y+h*.5,d*.5,.081,h,d,col)
    f.bar(u+s*.044,y+1.83,d*.5,.022,h-.946,d-.175,0x4a4a45)
    for(const q of [.088,.51,.931])f.bar(u+s*.064,y+1.81,d*q,.065,h-.868,.056,col)
    f.bar(u+s*.074,y+h-.604,d*.5,.062,.059,d-.05,col)
  }
  glass(f.w,f,x,y+.828,d+.053,b-.071,h-.936)
  f.bar(x,y+h+.153,d*.5,b+.284,.059,d+.31,kind===1?iron:col)
}

function closeUpper(f,[x,b,d,h,name,windows]){
  const base=f.grade(x),color=windows===corner||windows===offices?0x777570:windows===club?pine:iron
  let v=h
  for(const [index,[bottom,H,B]]of windows.entries()){
    const y=base+bottom,w=Math.min(b-.14,B)
    f.box(x,base+(v+bottom)*.5,-d/2,b,bottom-v,d,stone)
    for(const s of S)f.box(x+s*(w+b)/4,y+H/2,-d/2,(b-w)/2,H,d,stone)
    f.bar(x,y+H/2,-.271,w+.036,H,.089,0x25231e)
    if(windows!==offices&&name!=='arches')surface(f,panes[(Math.floor(x)+index)%panes.length],x,y,-.222,w,H)
    glass(f.w,f,x,y,-.179,w,H)
    frame(f,x,y+H/2,-.166,w-.033,H-.036,.07,color)
    const n=windows===offices||windows===corner?4:2
    for(let i=1;i<n;i++)f.bar(x+(i/n-.5)*w,y+H/2,-.171,.057,H,.067,color)
    f.bar(x,y+H*.68,-.17,w,.052,.068,color)
    for(const s of S)f.box(x+s*(w/2+.076),y+H/2,.056,.155,H+.25,.157,pale)
    f.box(x,y-.069,.098,w+.446,.139,.293,pale)
    f.box(x,y+H+.087,.072,w+.441,.167,.201,pale)
    if((windows===double||windows===club)&&index===1&&x<13.4)leaves(f,x,y,.161,w,H,pine,index&&x>2.12)
    v=bottom+H
  }
}
function fit(f,rows,top){
  for(const row of rows){
    const [x,b,d,h,name]=row,Y=f.grade(x)
    closeUpper(f,row)
    // Return from the chamber to a lit shop interior. The window glass
    // reflects the road, while the actual shelves are well behind it.
    const shade=['rolex','small','large'].includes(name)?0xb38846:
      name==='pandora'?0xd5958e:name==='tiffany'?0x5a4f35:0x5b4940
    f.box(x,Y+.021,-d*.5,b,.079,d+.117,'paving')
    f.bar(x,Y+h/2,-d+.031,b,h,.05,shade)
    f.bar(x,Y+h-.047,-d*.5,b,.087,d,0x45362c)
    for(const s of S)f.bar(x+s*(b/2-.025),Y+h*.5,-d/2,.044,h,d,name==='pandora'?0xe5b2a9:0xc6b797)
    for(let i=0;i<Math.ceil(b/1.2);i++)f.column(x+((i+.5)/Math.ceil(b/1.2)-.5)*b,Y+h-.098,-d*.42,.078,.062,.035,0xfff0bd,8)
    if(rows===palace||rows===melita)westShop(f,row)
    else if(rows===bank||rows===john)bankShop(f,row)
    else middleShop(f,row)
  }
  crown(f,0,f.L,top,.444)
}
function archFill(f,x,y,b,r,d,stoneColour){
  // Fill only the two spandrels over a true curved hole.
  for(const s of S){
    const g=new T.Shape()
    g.moveTo(0,r);g.lineTo(s*b/2,r);g.lineTo(s*b/2,0)
    for(let i=1;i<=14;i++)g.lineTo(s*b*.5*Math.cos(i*pi/28),r*Math.sin(i*pi/28))
    g.closePath()
    f.solid(x,y,-d,new T.ExtrudeGeometry(g,{depth:d+.034,bevelEnabled:false}),stoneColour)
  }
  arc(f,x,y,.066,b,r,.112,.233,pale)
  arc(f,x,y,.143,b+.225,r+.112,.083,.146,pale)
  for(const s of S)f.box(x+s*(b/2+.093),y-(y-f.grade(x))/2,.069,.178,y-f.grade(x),.213,pale)
}
function awning(f,x,y,b,projection,drop,color){
  const angle=Math.atan2(drop,projection)
  f.bar(x,y-drop*.5,projection*.5,b,.055,Math.hypot(drop,projection),color,0,angle)
  for(const s of S){
    f.bar(x+s*(b/2-.075),y-drop,projection*.5,.035,.036,projection,0x61534a)
    f.bar(x+s*(b/2-.067),y-drop*.5,projection*.5,.046,.057,Math.hypot(drop,projection),iron,0,angle)
  }
  f.bar(x,y-drop-.126,projection,b,.294,.048,color)
}
function wrap(f,x,y){
  // The stone platform and four curved corner lights return onto Melita.
  // Each tangential section follows its own normal rather than folding a
  // single flat texture through the corner.
  const slab=new T.CylinderGeometry(1.167,1.114,.225,20)
  f.solid(x,y-.111,0,slab,pale)
  for(let j=0;j<4;j++){
    const a=(j+.5)*pi/8,si=Math.sin(a),co=Math.cos(a)
    const part=(t,h,r,b,th,m)=>{
      const [X,Z]=f.at(x+r*si,r*co);f.w.box(X,y+t,Z,b,h,th,m,f.yaw+a)
    }
    part(.403,.79,1.047,.459,.124,pine)
    part(.419,.53,1.113,.319,.051,0x21453f)
    part(1.832,1.976,1.025,.446,.077,0x605f54)
    for(const Y of [.062,.82,2.32,2.847,2.942])part(Y,.084,1.071,.495,.136,pine)
    for(const s of S)f.column(x+Math.sin(a+s*pi/16)*1.081,y+1.45,Math.cos(a+s*pi/16)*1.081,.046,.046,2.896,pine,6)
  }
  f.ball(x+.47,y-.656,.471,.477,.584,.48,pale,10)
  f.ball(x+.372,y-1.157,.373,.262,.292,.261,stone,9)
  f.ball(x+.3,y-1.478,.302,.126,.145,.128,pale)
  const skin={...f,solid:(u,v,d,g,m)=>f.solid(x+d*.7071,v,d*.7071,g.rotateY(pi/4),m)}
  surface(skin,cornerStone,0,y-1.385,.991,.803,1.115,(s,t)=>.142*Math.sin(s*pi)*Math.sin(t*pi))
}
function terrace(f,x){
  // Leave the arch and McCafé service hatch open. Bentwood chairs face
  // one another across the small round tables in the January photograph.
  const y=f.grade(x)
  f.column(x,y+.732,.742,.322,.317,.055,0x49372d,14)
  f.column(x,y+.353,.742,.029,.039,.703,iron)
  f.column(x,y+.057,.742,.134,.235,.073,iron,10)
  for(const s of S){
    const u=x+s*.528
    f.column(u,y+.451,.742,.21,.191,.044,0x30221c,12)
    for(const v of S)for(const t of S)
      f.bar(u+t*.129,y+.237,.742+v*.128,.027,.427,.026,iron,t*.103,-v*.126)
    f.ball(u+s*.175,y+.744,.742,.031,.193,.181,0x38291c,8)
    hoops(f,u+s*.175,y+.744,.742,.194,.017,brass,s*pi/2)
    for(const t of S)f.bar(u+s*.175,y+.544,.742+t*.097,.027,.237,.026,iron)
  }
  f.w.block(...f.at(x,.74),1.495,.667,f.yaw)
}
function cornerUpper(f,side){
  const z=f.grade(side?1:f.L-1),y=z+7.908
  gallery(f,side?3.91:f.L-4.303,y,side?7.82:8.606,8,pine,3)
  if(side)return
  wrap(f,f.L,y)
  for(const x of [10.181,14.472,18.66])terrace(f,x)
  gallery(f,7.192,y,4.407,6,0x242827,1)
  for(const [i,[x]]of palace.entries()){
    if(i!==1){ledge(f,x,z+4.507,2.062,.658,2);rail(f,x,z+4.508,2.062,.672)}
    else rail(f,x,z+5.612,1.216,.17)
    pediment(f,x,y+3.188,2.262,.608,i===0||i===2)
    if(i===0)leaves(f,x,z+4.58,.137,1.305,2.08,pine,false)
    if(i===0||i===2)pediment(f,x,z+6.91,1.902,.273,false,.18)
    for(const s of S)f.box(x+.726*s,y+2.921,.115,.144,.643,.326,stone)
  }
  for(const x of [.47,4.331,9.933,14.681,19.315]){
    f.box(x,z+12.457,.047,.332,3.88,.175,pale)
    bracket(f,x,z+14.597,.39,.359,.792)
  }
}
export function melitaTiffanyReturn(w,face,top){
  const f=annaFrame(w,face.slice(0,8.94))
  fit(f,melita,top);cornerUpper(f,true);f.finish()
}
export function melitaRolexReturn(w,face,top){
  const f=annaFrame(w,face.slice(face.L-10.36,face.L))
  fit(f,john,top);watchWall(f,true,top);f.finish()
}
export function melitaShops(w,face,id,j,top=melitaShopsTop(id)){
  const rows=id===main?(j===15?palace:j===11?bank:null):j===3?market[id]:null
  if(!rows)return false
  const f=annaFrame(w,face)
  fit(f,rows,top)
  if(rows===palace)cornerUpper(f,false)
  else if(rows===bank)bankUpper(f,top)
  else middleUpper(f,id)
  f.finish();return true
}

function hoops(f,x,y,z,r,t,m,turn=0){
  f.solid(x,y,z,new T.TorusGeometry(r,t,5,16).rotateY(turn),m)
}
function goldenArches(f,x,y,z,size,turn=0){
  const path=new T.CatmullRomCurve3([[-.46,-.39],[-.38,.209],[-.243,.426],[-.096,.279],[0,-.316],[.097,.279],[.243,.426],[.38,.209],[.46,-.39]].map(([i,j])=>new T.Vector3(i*size,j*size,0)))
  f.solid(x,y,z,new T.TubeGeometry(path,32,.05*size,6,false).rotateY(turn),0xffbf1f)
}
function barLights(f,x,y,d,b,n,col=ebony){
  for(let i=0;i<n;i++){
    const u=x+((i+.5)/n-.5)*b
    f.column(u,y+.356,d,.011,.011,.687,iron,5)
    f.column(u,y-.01,d,.122,.149,.306,col)
    f.column(u,y-.18,d,.12,.104,.035,0xffe1a5)
  }
}
function jewelIsland(f,x,y,z,b,watch){
  const base=watch?0x855b30:0xc58e82,mat=watch?0xffde83:0xffeddf
  f.bar(x,y+.403,z,b,.692,.403,base)
  f.bar(x,y+.771,z,b+.031,.063,.45,mat)
  const n=Math.floor(b/.256)
  for(let i=0;i<n;i++){
    const u=x+b*((i+.5)/n-.5),high=.847+(i%3===1?.107:0)
    f.bar(u,y+(high+.785)/2,z,b/n*.76,high-.779,.283,mat)
    if(watch){
      f.bar(u,y+high+.117,z,.054,.214,.057,i%2?brass:ebony,-.13,-.125)
      f.ball(u,y+high+.127,z+.043,.062,.063,.021,0xb59557)
      f.ball(u,y+high+.126,z+.063,.048,.048,.011,i%3===0?0x204137:0x252321)
      f.bar(u,y+high+.138,z+.075,.008,.032,.006,cream,-.416)
    }else{
      f.ball(u,y+high+.083,z,.096,.146,.052,mat)
      annaWire(f,[[u-.073,y+high+.155,z+.026],[u,y+high+.052,z+.063],[u+.073,y+high+.155,z+.026]],.005,brass,6)
      f.ball(u,y+high+.045,z+.069,.017,.023,.015,0xb75f65)
    }
  }
}
function westShop(f,row){
  const [x,b,d,h,name]=row,y=f.grade(x)
  if(name==='pandora'){
    // The black blade lies on the far jamb. The white mark is a ring
    // with a small three-point crown, distinct from the letter O.
    f.box(x,y+3.829,.116,b+.729,.986,.271,pale)
    for(const s of S)f.box(x+s*(b*.5+.158),y+1.777,.1,.303,3.56,.257,pale)
    for(let i=0;i<17;i++)f.bar(x+(i-8)*b/17,y+3.601,.262,.005,.432,.015,0xb4a790)
    type(f,x,y+3.609,.288,2.444,.413,'P A N D O R A','#1d1b1b')
    f.bar(x+.433,y+3.901,.293,.057,.062,.041,iron)
    blade(f,x-b/2-.143,y+3.451,.874,.813,iron)
    for(const s of S){
      const u=x-b/2-.143+s*.067
      hoops(f,u,y+3.39,.654,.196,.049,cream,pi/2)
      for(let i=-1;i<=1;i++)f.bar(u,y+3.69,.654+i*.071,.018,.097,.018,cream,0,i*.39)
    }
    const X=x-.477
    f.bar(X,y+1.476,-1.399,b-.976,2.828,.08,0xe6abac)
    f.bar(X,y+.447,-.304,b-1,.755,.477,0xd8adaa)
    f.bar(X,y+.874,-.277,b-.927,.064,.571,0xf3b8b1)
    jewelIsland(f,X-.059,y+.114,-.27,1.972,false)
    // The pale rose back wall is a genuine pane in the January view.
    surface(f,pov([855,425,879,422,879,490,856,495]),X,y+1.241,-1.346,b-1,1.745)
    f.bar(x+b*.5-.901,y+1.559,-.123,.041,3.03,.078,brass)
    surface(f,'rings',x+b*.5-.469,y+.487,-d+.128,.866,1.821)
    glass(f.w,f,x,y+.101,-.025,b,3.052)
    return
  }
  if(name==='arches'){
    archFill(f,x,y+3.405,b,1.22,1.382,pale)
    for(const s of S){
      const u=x+s*(b/2+.488)
      stonePier(f,u,y,.683,5.236,13)
      for(let k=0;k<4;k++)f.box(u+(k-1.5)*.12,y+5.015,.18,.056,.469,.114,pale)
    }
    for(let i=1;i<8;i++){
      const a=i*pi/8
      f.bar(x+Math.cos(a)*1.731,y+3.405+Math.sin(a)*1.731,.043,.563,.024,.045,0x867059,a)
    }
    for(let j=0;j<3;j++)f.box(x,y+5.308+.103*j,.161+.086*j,4.385+j*.131,.126,.446+j*.136,pale)
    f.box(x,y+.076,.198,b+.202,.135,.461,stone)
    f.box(x,y+.175,-.14,b,.141,.351,pale)
    f.bar(x,y+3.083,-.478,b,.779,.146,iron)
    goldenArches(f,x,y+3.068,-.362,.654)
    f.bar(x+b/2+.18,y+3.35,.607,.176,.869,.94,iron)
    for(const s of S)goldenArches(f,x+b/2+.18+s*.107,y+3.343,.615,.64,pi/2)
    // The tunnel remains open. Two downlights and the transverse
    // vault bring the order counter into view from Republic.
    for(let j=0;j<3;j++)arc(f,x,y+2.478,-1.216-j*.772,b-.202,.886,.112,.143,pale,12)
    f.bar(x,y+.542,-d+.513,1.972,1.056,.637,0x633524)
    f.bar(x,y+1.093,-d+.547,2.179,.083,.731,0xe9dfcc)
    for(const s of S){
      f.bar(x+s*.474,y+2.01,-d+.129,.903,.69,.116,cream)
      surface(f,'pastizzi',x+s*.474,y+1.721,-d+.192,.842,.561)
    }
    barLights(f,x,y+2.562,-1.737,b-.364,3,0x853b29)
    return
  }
  if(name==='coffee'){
    archFill(f,x,y+2.033,b,.927,1.103,pale)
    f.box(x,y+3.644,.058,b+.963,1.022,.184,pale)
    f.bar(x,y+3.601,.174,3.601,.551,.186,0x201e1b)
    type(f,x,y+3.614,.276,3.469,.594,'McDonald’s','#f4eee3')
    f.bar(x,y+2.511,-.178,b,.811,.132,0x292524)
    type(f,x,y+2.391,-.101,1.159,.399,'McCafé','#eee6d0',null,'italic 1em Georgia')
    f.bar(x,y+.515,-.173,b,.954,.319,iron)
    f.bar(x,y+1.039,.013,b+.167,.083,.404,0x8f8674)
    surface(f,tiff([302,1583,323,1580,322,1650,302,1651]),x-b*.321,y+1.124,-.414,.638,.931)
    for(let k=0;k<8;k++)f.column(x+.345+k*.117,y+1.199,-.299,.046,.034,.253,k%3===0?cream:0xd5b184)
    for(let i=0;i<3;i++)f.bar(x+(i-1)*.813,y+1.589,-1.356,.747,.806,.356,0x5d5953)
    return
  }
  const side=name==='tiffanySide'
  for(const s of S){
    const u=x+s*(b/2-.304)
    f.bar(u,y+1.494,.089,.665,2.985,.346,sage)
    frame(f,u,y+1.683,.274,.486,1.867,.048,0x989474)
    f.bar(u,y+.323,.116,.683,.622,.433,sage)
    f.bar(u,y+.655,.146,.743,.087,.462,0xaaa485)
  }
  f.bar(x,y+3.387,.134,b+.208,1.008,.486,sage)
  for(const v of [2.911,3.826,3.927])f.bar(x,y+v,.173,b+.383,.101,.576,0x96926c)
  frame(f,x,y+3.412,.388,b-.529,.686,.041,0xaea77c)
  surface(f,side?tiff([910,1378,1112,1391,1116,1456,914,1458]):tiff([458,1420,544,1400,544,1466,458,1486]),x,y+3.091,.397,b-(side?1.041:1.264),.632)
  if(side){
    for(const s of S){
      f.bar(x+s*.507,y+1.49,-.748,1.002,2.86,.064,sage)
      frame(f,x+s*.507,y+1.516,-.7,.848,2.154,.054,0x9e9b74)
    }
    leaves(f,x,y+.189,-.691,1.218,2.533,0xc3c1aa,false)
    f.bar(x,y+.33,-.529,b-1.258,.61,.22,sage)
  }else{
    surface(f,tiff([534,1535,574,1524,575,1681,534,1690]),x+.284,y+.517,-d+.091,.869,1.786)
    f.bar(x-.351,y+.464,-.772,.806,.89,.704,0x795747)
    f.bar(x-.351,y+.92,-.799,.887,.068,.758,cream)
    barLights(f,x,y+2.277,-.734,b*.49,2,0x87673f)
  }
}

function middleUpper(f,id){
  const Y=f.grade(f.L/2)
  if(id===a){
    gallery(f,6.68,Y+4.257,3.268,4,0x242323)
    for(const s of S)bracket(f,6.68+1.157*s,Y+4.011,1.064,.269,1.174)
    gallery(f,2.72,Y+4.099,3.497,5,0x29403a,2)
    gallery(f,2.72,Y+7.852,3.564,5,0x323e36,2)
    ledge(f,6.715,Y+7.69,3.29,.922,3);rail(f,6.715,Y+7.69,3.24,.883)
    for(let j=0;j<2;j++)f.box(f.L*.5,Y+11.502+j*.128,.103,f.L,.119,.226+j*.104,pale)
  }else if(id===b){
    for(const y of [4.091,7.741])gallery(f,2.835,Y+y,4.339,6,y>6?0x234037:0x2a3430,2)
    for(const s of S)f.box(2.95+s*2.595,Y+7.847,.067,.273,7.937,.238,stone)
  }else if(id===c||id===d){
    for(const [x]of market[id]){
      if(id===c&&x<3){
        // The narrow iron opening is directly above the canvas at 33.
        ledge(f,x,Y+4.432,1.811,.294,2);rail(f,x,Y+4.438,1.764,.311)
      }else gallery(f,x,Y+4.131,id===c?3.897:3.668,5,id===d?0x363433:0x4a3528,2)
    }
    ledge(f,f.L/2,Y+7.75,f.L-.73,.732,7);rail(f,f.L/2,Y+7.747,f.L-.82,.749)
    for(const [x]of market[id]){
      f.box(x,Y+11.479,.05,1.199,1.601,.134,iron)
      leaves(f,x,Y+10.723,.126,1.163,1.505,0x45413a,false)
    }
    ledge(f,f.L/2,Y+10.759,f.L-.962,.681,6);rail(f,f.L/2,Y+10.767,f.L-.981,.676)
  }else{
    for(const [i,y]of [4.082,7.957].entries()){
      ledge(f,f.L*.5,Y+y,f.L-.622,.797,7)
      rail(f,f.L*.5,Y+y,f.L-.668,.767,!i)
    }
    gallery(f,1.92,Y+7.93,3.378,4,aged)
    for(let i=0;i<3;i++)leaves(f,market[e][i][0],Y+4.52,.135,1.272,2.13,i===1?0x584034:grey,i!==1)
  }
}
function shutter(f,row,col=0xa09887){
  const [x,b,d,h]=row,y=f.grade(x)
  f.bar(x,y+h/2,-d+.105,b,h-.036,.103,col)
  const n=Math.floor(h/.091)
  for(let i=0;i<n;i++)f.bar(x,y+(i+.5)*h/n,-d+.159,b,.012,.014,0x665f53)
  f.bar(x,y+.089,-d+.174,b,.079,.055,iron)
  for(const s of S)f.bar(x+s*(b/2-.054),y+h/2,-d+.147,.078,h,.078,grey)
}
function spinner(f,x,y,d,b,h,q,m=cream){
  f.column(x,y+.231,d,.024,.033,.39,iron)
  for(const side of S){
    f.bar(x,y+.074,d,b*.893,.04,.043,iron)
    f.bar(x,y+.073,d,.039,.038,.459,iron)
    f.bar(x+side*(b*.5-.014),y+h*.5+.296,d,.024,h+.062,.189,m)
    f.ball(x+side*(b*.4),y+.042,d,.049,.042,.037,iron)
  }
  f.bar(x,y+h*.5+.28,d,b-.02,h,.112,grey)
  surface(f,q,x,y+.28,d+.059,b-.029,h)
  for(let i=0;i<=8;i++)f.bar(x,y+.28+i*h/8,d+.088,b,.013,.016,m)
}
function souvenirs(f,row){
  const [x,b,d,h,name]=row,y=f.grade(x),isBooks=name==='agenda'
  surface(f,isBooks?'books':'entry',x,y+.077,-d+.069,b-.097,2.727)
  for(const s of S){
    const u=x+s*(b*.5-.244)
    for(let i=0;i<5;i++){
      const H=y+.321+i*.429
      f.bar(u,H,-d*.46,.448,.045,d*.823,0x362824)
      for(let j=0;j<6;j++){
        const C=[0xc3a168,0x433b31,0x952c2c,0x2d5050,cream,0x354d78][(j+i)%6]
        f.bar(u+(j-2.5)*.061,H+.159,-.344,.049,.257+((i+j)%4)*.027,.151,C)
      }
    }
    f.bar(x+s*(b*.5-.018),y+1.37,-.104,.067,2.791,.121,0x46302b)
    f.box(x+s*(b*.5+.113),y+1.716,.027,.222,3.462,.203,pale)
  }
  f.bar(x,y+2.669,-.273,b-.377,.041,.098,white)
  f.bar(x,y+.103,.009,b,.144,.414,0x302b28)
  if(isBooks){
    f.bar(x,y+3.114,.137,b+.295,.768,.24,cream)
    type(f,x,y+3.156,.267,b-.571,.421,'Agendabookshop','#193364')
    spinner(f,x-b*.414,y,.217,.596,1.409,'prints')
    surface(f,fest([1050,851,1100,851,1101,874,1051,874]),x-b*.414,y+1.699,.304,.661,.268)
  }else{
    f.bar(x,y+3.038,.005,b,.768,.155,0x783930)
    surface(f,gop([161,316,486,354,485,411,157,382]),x,y+2.747,.091,b-.121,.569)
    awning(f,x,y+4.102,3.893,1.753,.596,0xd6c9af)
    surface(f,gop([80,122,573,213,567,264,88,169]),x,y+3.213,1.783,3.883,.285)
    spinner(f,x-1.354,y,.269,.733,1.522,gop([78,587,185,581,205,876,97,893]),pine)
    spinner(f,x-.734,y,.222,.422,1.47,'prints')
    spinner(f,x+1.19,y,.224,.413,1.568,gop([479,520,529,518,534,721,481,726]),iron)
    spinner(f,x+1.702,y,.192,.394,1.343,gop([540,529,578,520,603,742,562,745]))
    for(const [v,r]of [[-1.04,1.247],[1.434,.92]]){
      const [X,Z]=f.at(x+v,.237);f.w.block(X,Z,r,.329,f.yaw)
    }
  }
}
function middleShop(f,row){
  const [x,b,d,h,name]=row,y=f.grade(x)
  if(name==='agenda'||name==='gopaldas'){souvenirs(f,row);return}
  if(name==='cups'){
    shutter(f,row,0xd6cbbb);archFill(f,x,y+2.729,b,1.089,.288,pale)
    f.bar(x,y+2.998,-.227,b,.519,.166,0x69a397)
    surface(f,pov([795,441,818,442,818,455,795,455]),x,y+2.739,-.129,b,.497)
    f.ball(x,y+3.395,-.142,.424,.41,.043,0x2b9a85,14)
    f.bar(x,y+3.378,-.089,.157,.168,.029,cream)
    f.bar(x,y+3.551,-.089,.012,.195,.016,cream,-.138)
    f.bar(x,y+3.486,-.089,.201,.023,.031,cream)
  }else if(name==='optician'){
    // Sign survives in the July 2025 view. No occupied optician's fit-out.
    shutter(f,row,0x716b5e)
    f.bar(x,y+3.151,.106,b+.229,1.361,.234,0x4d3027)
    surface(f,fest([854,724,870,718,873,819,855,824]),x,y+2.516,.239,b+.125,1.257)
    f.ball(x,y+3.128,.244,.831,.569,.046,0xd9cdaf,16)
    type(f,x,y+3.276,.296,1.279,.387,'P. Muscat','#392e28',null,'italic 1em Georgia')
    for(const s of S)hoops(f,x+s*.138,y+3.024,.298,.108,.011,ebony)
    f.bar(x,y+3.068,.298,.096,.018,.013,ebony)
    type(f,x,y+2.772,.295,.526,.101,'EST 1849','#3a2b25',null,'1em Georgia')
  }else if(name==='shut'||name==='cloth'){
    shutter(f,row,name==='shut'?0x9e927d:0x675d50)
    if(name==='cloth'){
      awning(f,x,y+3.664,b+.621,1.134,.689,0x633039)
      f.bar(x-.467,y+2.776,-.124,1.495,.829,.099,cream)
      type(f,x-.467,y+2.837,-.065,1.289,.413,'BOUTIQUE','#391e26',null,'italic 1em Georgia')
    }
  }else if(name==='amorino'){
    f.bar(x,y+3.316,.114,b+.402,.815,.213,cream)
    type(f,x+.136,y+3.341,.239,2.28,.52,'Amorino','#362620',null,'italic 1em Georgia')
    for(const s of S)f.box(x+s*(b/2+.085),y+1.604,.067,.175,3.207,.215,pale)
    // The hanging cherub appears on both sides of the oval.
    const u=x-b*.5-.092
    f.bar(u,y+3.724,.601,.051,.059,1.235,iron)
    f.ball(u,y+3.243,.815,.063,.412,.5,ebony,12)
    for(const s of S){
      const wing={...f,solid:(X,Y,Z,g,m)=>f.solid(u+s*.064,Y,.815,g.rotateY(s*pi/2),m)}
      surface(wing,pennant,0,y+2.923,0,.814,.662)
    }
    annaWire(f,[[u,y+3.263,.112],[u,y+3.811,.527],[u,y+3.679,1.204]],.029,iron)
    f.bar(x,y+.532,-1.318,b-.31,.917,.801,0x593627)
    f.bar(x,y+1.039,-1.318,b-.249,.076,.882,0xcfa676)
    glass(f.w,f,x,y+1.042,-.894,b-.261,.451)
    const hues=[0xe7c490,0xf1dfa8,0x724130,0xc8806f,0x9bba68,0xd8ab57,0x603831,0xf1e5cd,0x91483f]
    for(let i=0;i<9;i++){
      const X=x+(i-4)*.326
      f.bar(X,y+1.11,-1.26,.307,.087,.513,0x968574)
      f.ball(X,y+1.172,-1.26,.134,.075+.019*(i%3),.233,hues[i])
      f.bar(X,y+1.239,-1.476,.127,.062,.014,cream,0,-.41)
    }
    for(let j=-1;j<=1;j++){
      f.bar(x+j*.653,y+1.905,-d+.143,.594,.878,.096,cream)
      for(let k=0;k<7;k++)f.bar(x+j*.653,y+1.632+k*.084,-d+.191,.405-(k%4)*.026,.019,.019,aged)
    }
    barLights(f,x,y+2.595,-.805,b-.071,4)
  }else{
    const red=name==='matalan',warm=name==='tailor',col=red?0xa52224:warm?0x715644:iron
    f.bar(x,y+h-.226,.093,b+.304,.675,.263,col)
    for(const s of S){
      f.bar(x+s*(b/2-.006),y+h*.5,.073,.167,h,.217,col)
      f.bar(x+s*.813,y+1.429,-.163,.063,2.749,.062,col)
      const u=x+s*(b*.25+.389)
      f.bar(u,y+.181,-.577,b/2-.855,.249,.936,col)
      surface(f,s===1?'mannequins':'fashion',u,y+.312,-1.552,b*.5-.839,2.305)
      glass(f.w,f,u,y+.212,-.034,b*.5-.86,2.639)
      f.bar(x+s*.197,y+1.332,-1.648,.044,.546,.058,0xaca395)
    }
    glass(f.w,f,x,y+.136,-1.761,1.636,2.57)
    if(red){
      blade(f,x+b/2-.081,y+3.173,1.14,.543,0xf3ece3,'MATALAN','#523535','1em Arial',0xb21d26)
      type(f,x,y+3.352,.235,2.684,.487,'MATALAN')
    }else if(warm){
      for(let k=0;k<9;k++)f.bar(x,y+2.856+.066*k,.232,b,.012,.023,ebony)
      type(f,x,y+3.156,.253,2.821,.366,'TOM TAILOR','#161515')
      f.bar(x-.686,y+1.616,-1.38,.369,.777,.086,0x3e2e25)
      type(f,x-.686,y+1.798,-1.33,.32,.083,'ENERGY')
      for(let i=0;i<4;i++)f.bar(x-.689,y+1.662-i*.061,-1.331,.24,.012,.012,cream)
    }else{
      f.bar(x,y+3.171,.233,b-.371,.432,.056,0x282122)
      for(let i=0;i<3;i++)f.column(x+(i-1)*1.193,y+2.799,-.282,.064,.052,.078,white)
    }
  }
}

// St John corner. The watches sit inside floating, illuminated cases in
// front of the main pane. The black louvred head is on Republic only.
function watchWall(f,side,top){
  const y=f.grade(side?f.L-.3:.3),n=side?f.L:6.063,roof=15.987
  f.box(n/2,(top+roof)*.5,-1.651,n,roof-top,3.322,stone)
  crown(f,0,n,roof,.541)
  const pillars=side?[[0,.912],[3.48,5.186],[8.634,n]]:[[0,1.526],[5.399,n]]
  for(const [a,b]of pillars)for(let i=0;i<11;i++){
    f.box((a+b)*.5,y+(i+.5)*.458,.056,b-a,.432,.142,pale)
  }
  for(const h of [4.986,8.341,11.65,14.43])f.box(n*.5,y+h,.111,n,.153,.292,pale)
  for(const s of [0,n-.656])for(let i=0;i<26;i++)f.box(s+.326,y+5.254+i*.428,.07,.642,.402,.149,pale)
  if(side){
    const u=n-.50,Y=f.grade(u),z=.506
    f.bar(u,Y+.396,z,.723,.72,.724,0x403428)
    for(const Y0 of [.073,.747])f.bar(u,Y+Y0,z,.766,.051,.768,iron)
    for(let i=-3;i<=3;i++)f.bar(u+.102*i,Y+.395,z+.371,.094,.642,.029,i%2===0?0x674129:0x815434)
    f.column(u,Y+1.047,z,.035,.052,.702,0x60422a)
    for(let k=0;k<16;k++){
      const a=k*2.4,r=k%3===0?.236:.144
      f.ball(u+r*Math.cos(a),Y+1.459+.105*Math.sin(3.13*k+.5*k),z+r*Math.sin(a),.183,.127,.175,[0x33542c,0x486832,0x668035][k%3],6)
    }
    f.w.block(...f.at(u,z),.785,.781,f.yaw)
  }
  const x=side?n-.764:.773
  f.bar(x,y+3.772,.147,.972,.366,.066,0xe0dacf)
  type(f,x,y+3.841,.183,.761,.086,side?'TRIQ SAN ĠWANN':'TRIQ IR-REPUBBLIKA','#655d58',null,'1em Georgia')
  type(f,x,y+3.691,.183,.739,.088,side?'ST  JOHN  STREET':'REPUBLIC STREET','#655d58',null,'1em Georgia')
}
function watch(f,row){
  const [x,b,d,h,name]=row,y=f.grade(x),front=name==='rolex',small=name==='small'
  const u=front?x+.843:x,w=front?1.617:b-.625
  for(let i=0;i<3;i++)frame(f,x,y+h*.5,.028+i*.042,b+.087+i*.128,h+.061+i*.094,.066,0xe4ded1,.107)
  f.bar(x,y+h*.5,-d+.102,b-.05,h-.163,.079,0x75532e)
  for(let i=0;i<7;i++)f.bar(x+(i-3)*b/7,y+2.236,-d+.161,.019,3.983,.039,brass)
  for(const s of S)f.bar(u+s*w/2,y+1.531,-.409,.068,1.496,.373,0x22201e)
  for(const v of [.789,2.281])f.bar(u,y+v,-.424,w+.075,.071,.393,0x242323)
  f.bar(u,y+1.521,-d+.264,w,1.509,.064,0xe1b672)
  f.bar(u,y+1.532,-d+.345,w*.294,.847,.046,0x284336)
  jewelIsland(f,u,y+.062,-.521,w-.083,true)
  for(let i=-1;i<=1;i++)f.column(u+i*w*.25,y+2.234,-.379,.047,.038,.035,white,6)
  glass(f.w,f,u,y+.817,-.219,w,1.404)
  glass(f.w,f,u,y+.091,-.617,w+.217,h-.271)
  type(f,u,y+2.832,-.594,small?.845:1.202,.272,'ROLEX','#0a4936',null,'bold 1em Georgia')
  const scale=small?.76:1
  for(let i=-2;i<=2;i++){
    const X=u+.053*i*scale,Y=y+3.097+.093*scale
    f.bar(X,Y,-.576,.031,.191*scale,.032,amber,-i*.177)
    f.ball(u+i*.071*scale,Y+.101*scale,-.577,.022,.022,.018,amber)
  }
  f.bar(u,y+3.091,-.571,.211,.034,.033,amber)
  if(front){
    const X=x-.867
    f.bar(X,y+3.183,-.274,1.894,2.058,.201,iron)
    for(let i=0;i<29;i++)f.bar(X,y+2.193+i*.069,-.147,1.832,.018,.069,0x686465)
    for(const s of S)f.bar(X+s*.879,y+1.163,-.998,.108,2.224,.119,iron)
    f.bar(X+.561,y+1.226,-.916,.047,1.833,.042,0xc5ac78)
    glass(f.w,f,X,y+.052,-1.061,1.694,2.149)
  }else{
    f.bar(x,y+h-.476,-.182,b-.192,.318,.068,cream,0,.21)
    for(const s of S)f.bar(x+s*(b/2-.113),y+h-.694,-.199,.019,.495,.022,brass,0,-.331)
  }
}
function bankUpper(f,top){
  const y=f.grade(10)
  watchWall(f,false,top)
  // The modern bank terminates at the much lower paired green balconies.
  for(const [a,b,roof]of [[6.063,20.854,17.933],[20.854,f.L,16.913]]){
    f.box((a+b)/2,(top+roof)*.5,-3.225,b-a,roof-top,6.45,stone)
    crown(f,a,b,roof,.631)
  }
  for(let i=0;i<5;i++){
    const u=[6.392,9.169,13.162,17.783,20.44][i]
    for(let j=0;j<29;j++)f.box(u,y+4.571+j*.449,.101,i===0?.47:.725,.421,.227,pale)
    bracket(f,u,y+17.91,.442,.522,1.041,true)
  }
  for(const v of [4.458,8.101,11.746,14.584])f.box(13.478,y+v,.127,14.878,.142,.331,pale)
  for(const x of [7.562,11.129,15.464,19.247]){
    f.box(x,y+15.941,.052,1.628,1.464,.127,0x625944)
    frame(f,x,y+15.941,.129,1.539,1.351,.072,0xb8ad95)
    for(const s of S)f.bar(x+s*.243,y+15.941,.125,.038,1.339,.068,0xb8ad95)
  }
  for(const [i,Y]of [4.367,8.165].entries()){
    ledge(f,28.083,y+Y,13.894,.926,12)
    gallery(f,22.565,y+Y,3.056,4,i===1?0x204138:0x253931,2)
    rail(f,29.689,y+Y,10.997,.886,true)
    for(const [x,c]of [[27.498,0x315146],[30.044,0x263c34],[33.695,0x57443b]])
      leaves(f,x,y+Y+.105,.159,1.46,2.358,c,x!==27.498||!i)
  }
  for(const x of [24.538,27.492,30.032,33.724])pediment(f,x,y+14.516,1.914,.405,x<28)
  for(const u of [21.337,24.917,28.97]){
    f.bar(u,y+3.996,.676,.338,.191,.137,0x8a8881,0,-.6)
    f.bar(u,y+3.967,.741,.286,.149,.029,0xe0e3d9,0,-.6)
  }
  for(const [x,v]of [[27.085,4.39],[28.454,4.371],[29.163,4.38]]){
    f.column(x,y+v+.166,.685,.151,.114,.309,0x9b4d30)
    for(let j=0;j<6;j++)f.ball(x+Math.cos(j)*.109,y+v+.366+(j%3)*.034,.686+Math.sin(j)*.088,.113,.129,.096,0x47533a)
  }
  // No temporary electoral banners. The perpendicular blade and beige
  // board are the architectural fittings photographed in both seasons.
  blade(f,24.349,y+6.729,1.294,.616,0xeae6db,'Partit Laburista','#281d21','bold 1em Arial',0xa52026)
  f.bar(25.317,y+4.865,.958,3.445,1.084,.123,0xd7c392)
  type(f,25.317,y+4.899,1.028,1.504,.371,'R J A L I','#262225',null,'1em Georgia')
  type(f,25.317,y+4.564,1.029,.877,.123,'L O U N G E','#48392d',null,'1em Arial')
}
function bankShop(f,row){
  const [x,b,d,h,name]=row,y=f.grade(x)
  if(['small','large','rolex'].includes(name)){watch(f,row);return}
  if(name==='atm'||name==='bov'||name==='bank'||name==='atmWest'){
    for(const s of S)f.box(x+s*(b/2+.168),y+2.175,.06,.358,4.348,.181,pale)
    f.box(x,y+4.176,.061,b+.153,.494,.159,pale)
    if(name==='atm'||name==='atmWest'){
      f.bar(x,y+1.109,-d+.135,b-.118,2.105,.115,0x7e7470)
      f.bar(x,y+1.28,-d+.233,1.116,1.507,.173,bankRed)
      f.bar(x,y+1.263,-d+.333,.897,1.159,.058,0x4b413d)
      f.bar(x-.064,y+1.462,-d+.369,.556,.367,.021,0x31546c)
      f.bar(x,y+.999,-d+.347,.451,.074,.142,0xa3a39c,0,.213)
      f.bar(x,y+.813,-d+.369,.416,.059,.027,iron)
      f.bar(x,y+1.848,-d+.321,1.018,.136,.155,bankRed)
      type(f,x,y+1.85,-d+.408,.527,.097,'BOV')
      if(name==='atm'){
        f.bar(x,y+3.002,-.256,b-.124,1.601,.081,0x934332)
        type(f,x,y+3.187,-.207,1.306,.206,'European Capital')
        type(f,x,y+2.957,-.206,.892,.2,'of Culture')
      }else{
        f.bar(x,y+3.275,-.258,b-.042,1.163,.089,cream)
        type(f,x,y+3.385,-.203,.815,.39,'BOV','#630f2a')
        blade(f,x-.752,y+3.379,.954,.852,0xf6eee4,'BOV','#5b0d23')
        for(const s of S)type(f,x-.752+s*.071,y+3.083,.688,.864,.213,'ATM','#fff','#681e2f','bold 1em Arial',s*pi/2)
      }
    }else{
      f.bar(x,y+3.623,-.151,b,.762,.15,cream)
      if(name==='bov'){
        type(f,x,y+3.68,-.069,.944,.399,'BOV','#611d30')
        type(f,x,y+3.404,-.069,1.296,.105,'Bank of Valletta','#482e31',null,'1em Georgia')
      }else{
        f.bar(x,y+2.07,-d+.164,b-.115,2.203,.103,0x87402b)
        type(f,x,y+2.492,-d+.224,2.594,.369,'Bank of Valletta')
      }
      const count=Math.round(b/.179)
      for(let i=0;i<count;i++){
        const odd=i%2!==0
        f.bar(x+((i+.5)/count-.5)*b,y+1.634,-d+.297,.026,3.233,.037,iron)
        for(let j=0;j<6;j++)f.bar(x+((i+1)/count-.5)*b,y+.361+j*.48,-d+.302,.197,.021,.041,iron,odd?.33:-.33)
      }
    }
    return
  }
  if(name==='pavilion'||name==='shut'){
    shutter(f,row,0x68665e)
    if(name==='pavilion'){
      f.bar(x,y+3.207,.079,b+.181,.839,.234,cream)
      type(f,x,y+3.361,.209,b-.643,.336,'P A V I L I O N','#332628',null,'1em Georgia')
      type(f,x,y+3.025,.208,b-1.104,.161,'J E W E L L E R S','#392b2c',null,'1em Georgia')
      f.bar(x,y+3.172,.211,b-1.069,.013,.019,0x73584a)
      for(const s of S)f.box(x+s*(b/2+.071),y+1.537,.078,.166,3.114,.234,pale)
      for(const t of [3.631,3.721])f.box(x,y+t,.145,b+.542,.097,.321,pale)
    }
    return
  }
  if(name==='club'){
    f.bar(x,y+3.292,.15,b+.21,1.016,.218,0xdabe8a)
    type(f,x,y+3.339,.273,1.56,.442,'R J A L I','#2c2420',null,'1em Georgia')
    type(f,x,y+3.003,.274,.848,.157,'L O U N G E','#513c2b',null,'1em Arial')
    for(const s of S){
      const u=x+s*b*.246
      f.bar(u,y+1.416,-1.118,b*.494,2.812,.168,iron)
      for(let i=0;i<3;i++)frame(f,u,y+.543+i*.837,-1.016,b*.395,.724,.061,0x342e2b)
      f.ball(x+s*.134,y+1.195,-.943,.064,.065,.059,brass)
    }
    return
  }
  if(name==='mobile'){
    f.bar(x,y+3.075,.207,b+.222,.926,.53,grey)
    type(f,x-.279,y+3.127,.482,.431,.276,'Cell','#263d65','#fbf3e4','bold italic 1em Arial')
    type(f,x+.23,y+3.127,.483,.601,.276,'Phone','#be262c','#fbf3e4','bold italic 1em Arial')
  }else{
    for(const s of S)f.bar(x+s*b*.501,y+1.817,.079,.14,3.632,.273,0x5a2c23)
    for(const [v,label]of [[2.89,'FELIX 4 MOBILES'],[3.48,'F. SCHEMBRI']]){
      f.bar(x,y+v,.165,b+.137,.56,.331,0x65362b)
      type(f,x,y+v,.338,b-.073,.424,label,'#fff5e9','#2b171e','bold 1em Georgia')
    }
  }
  f.bar(x,y+.41,-d+.207,b,.707,.32,0x58514a)
  for(let i=0;i<6;i++)for(let j=0;j<5;j++){
    const u=x+(j-2)*b/5,Y=y+.933+i*.274
    f.bar(u,Y,-d+.182,b/5-.039,.236,.088,[cream,iron,0xa79579,0x9d4639,white][(i*2+j)%5])
    f.bar(u,Y,-d+.236,.087,.132,.027,0x363437)
  }
  glass(f.w,f,x,y+.167,-.083,b,2.487)
}

// Also found one street over, along the walk to the co-cathedral.
export {type as shopText, frame as trim, leaves as shutters, rail as ironRail,
  bracket as consoleBracket, gallery as timberGallery, ledge as gallerySlab, blade as shopBlade}
