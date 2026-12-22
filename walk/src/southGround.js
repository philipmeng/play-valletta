// The east side of South Street, climbing past Pjazza Teatru Rjal.
// The street photograph and the mapped surfaces below are CC BY-SA 4.0.
// See planning/south-photos.md for authors, evidence and estimated bay limits.
import * as T from 'three'
import {photograph} from './south.js'
import {glass as glazing} from './storefront.js'

const brass=0xb6965b, slate=0x30302c, cream=0xf1e9d8, iron=0x272a28
const oak=0x503427, blue=0x344c4d
const both=[-1,1]
const photos={
  // Three shelves and a second narrow case, measured on the original
  // 2652 × 3976 view. Keep real shelf edges parallel to the modelled rails.
  upper:['ss-climb',2652,3976,[218,2264,500,2281,486,2402,189,2419]],
  centre:['ss-climb',2652,3976,[184,2435,483,2418,471,2506,162,2547]],
  lower:['ss-climb',2652,3976,[160,2572,467,2529,460,2606,145,2674]],
  side:['ss-climb',2652,3976,[783,2250,866,2264,855,2515,758,2535]],
  glassDoor:['ss-climb',2652,3976,[671,2287,701,2287,678,2531,641,2536]],
  archPane:['ss-climb',2652,3976,[969,2228,999,2206,987,2442,958,2449]],
  cornerPlaque:['ss-opera25',6000,4000,[87,2522,181,2523,172,2656,83,2654]],
  // These tightly bounded interior details represent goods and shadows in
  // recessed bays, never a whole shopfront transplanted from another road.
  dining:['shop-south8',370,246,[185,107,233,94,233,158,185,193]],
  entrance:['shop-mercanti',370,246,[167,112,206,111,206,167,167,168]],
  bottles:['shop-wine',370,246,[266,121,285,117,285,155,267,151]],
  menu:['shop-wine',370,246,[314,151,330,153,332,181,314,179]],
  models:['shop-f1600',370,246,[4,16,365,17,364,206,4,206]],
  shelving:['shop-gop',208,370,[54,142,154,149,152,242,53,243]],
  curios:['shop-oldshop',370,246,[113,136,145,136,145,194,113,194]],
  pastry:['shop-snacks',370,246,[3,3,367,3,367,243,3,243]],
  oakDoor:['shop-oldshop',370,246,[275,128,319,128,319,215,275,215]],
  warmWall:['shop-boutique',640,546,[442,246,483,241,484,417,442,413]]
}
for(const data of Object.values(photos)){
  const [,width,height,points]=data
  points.forEach((v,i)=>points[i]*=i%2?3886/height:2592/width)
}
function photo(f,key,x,y,d,width,height,crop){
  const [material,,,points]=photos[key]
  photograph(f,material,points,x,y,d,width,height,0,crop)
}

function letters(w){
  if(w.mats.southNames)return w.mats.southNames
  const canvas=document.createElement('canvas')
  canvas.width=1536;canvas.height=1792
  const ctx=canvas.getContext('2d')
  ctx.textAlign='center';ctx.textBaseline='middle'
  function line(t,y,size,colour,font='Georgia,serif',width=1440,x=768){
    ctx.font=size+'px '+font;ctx.fillStyle=colour;ctx.fillText(t,x,y,width)
  }
  const ivory='#f4e8cb', black='#222427', gold='#8c6934'
  line('S T E R L I N G',98,147,gold)
  line('E S T.   1 8 9 6',198,39,gold)
  line('L’ A N C O R A',350,144,ivory)
  line('B O U T I Q U E    R E S T A U R A N T',455,39,'#d5b26e','Arial,sans-serif')
  Array.from('handkrafts').forEach((c,i)=>{
    const x=134+i*140
    ctx.font='900 219px "Arial Rounded MT Bold","Arial Black",Arial,sans-serif'
    for(let j=7;j>=0;j--){
      ctx.fillStyle=j?'#5f5446':['#b72e28','#308049','#244eac'][i%3]
      ctx.fillText(c,x+j*.75,647+j,144)
    }
  })
  // The strip from y=768 to 1024 serves the lettering, window transfers
  // and two printed menu cases on the restaurant piers.
  function tribeType(x,y,s,ink,eye){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s)
    ctx.fillStyle=ink;ctx.font='bold 187px Arial,sans-serif'
    ctx.fillText('TR',-156,19,256);ctx.fillText('BE',159,19,256)
    ctx.fillRect(-15,-24,30,103)
    ctx.fillStyle=eye;ctx.beginPath();ctx.moveTo(-42,-62)
    ctx.quadraticCurveTo(0,-109,42,-62)
    ctx.quadraticCurveTo(0,-15,-42,-62);ctx.fill()
    ctx.fillStyle='#d2b884';ctx.beginPath();ctx.arc(0,-62,13,0,Math.PI*2);ctx.fill()
    ctx.fillStyle=ink;ctx.beginPath();ctx.arc(0,-62,8,0,Math.PI*2);ctx.fill()
    ctx.restore()
  }
  tribeType(322,895,1,'#4b3d2e','#463a2a')
  tribeType(840,837,.52,'#fcfcf4','#64c6af')
  line('DINNER & COCKTAILS',949,32,'#fdfff6','Arial,sans-serif',366,840)
  for(let i=0;i<2;i++){
    const x=1052+i*237
    line(i?'N I G H T':'D A Y',801,38,'#35291c','Arial,sans-serif',204,x+109)
    ctx.fillStyle='#f9f5e7';ctx.fillRect(x,837,132,178)
    line('T R i B E',853,14,'#41564e','Arial,sans-serif',96,x+66)
    for(let j=0;j<4;j++){
      ctx.fillStyle='#6d8b78';ctx.fillRect(x+13,866+j*36,41+i*18,4)
      ctx.fillStyle='#544f4b'
      for(let k=0;k<4;k++){
        ctx.fillRect(x+13,875+j*36+k*6,57+(j*19+k*23+i*17)%32,1.5)
        ctx.fillRect(x+109,875+j*36+k*6,10,1.5)
      }
    }
  }
  line('O P E R A    A N T I Q U E S',1156,137,ivory)
  line('CAPRI  CAFFÈ',1417,176,ivory)
  line('BOV',1665,175,'#702c3b','Arial Black,Arial,sans-serif',371,205)
  line('Bank of Valletta',1669,127,black,'Arial,sans-serif',1071,956)
  const tex=new T.CanvasTexture(canvas)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
  return w.mats.southNames=new T.MeshStandardMaterial({name:'South Street lettering',map:tex,alphaTest:.36,roughness:.66})
}
function sign(w,f,row,x,y,d,width,h,angle=0){
  const g=new T.PlaneGeometry(width,h),uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setY(i,1-(row+.992-.984*uv.getY(i))/7)
  if(angle)g.rotateY(angle)
  f.solid(x,y,d,g,letters(w))
}
// A level sill meets the sloping street. Continue its riser below the paving
// at each end so the downhill side never floats above the walkable surface.
function sill(w,f,u,width,depth=.48){
  const y=f.grade(u+width*.5)+.021,low=f.grade(u-width*.5)-.075
  f.box(u,(low+y)*.5,depth*.5,width,y-low,depth,'light')
  f.box(u,y-.018,depth-.016,width+.026,.044,.058,0xcbb997)
  w.block(...f.at(u,.153),width,.343,f.yaw)
  return y
}
function pull(f,x,y,d){
  f.box(x,y,d,.032,.521,.034,brass)
  for(const a of both)f.box(x,y+.226*a,d-.036,.041,.038,.086,brass)
}
function roller(f,x,y,width,drop=.62,reach=1.23,stripes=false){
  const angle=Math.atan2(drop,reach),len=Math.hypot(drop,reach)
  const n=stripes?13:4
  for(let i=0;i<n;i++){
    const u=x+width*((i+.5)/n-.5)
    const cloth=stripes?0xf4f1e7:i%2?0xe9e0cc:0xeee5d3
    f.box(u,y-.5*drop,.24+reach*.5,width/n+.002,.024,len,cloth,0,angle)
    if(!stripes)f.box(u,y-drop-.039,.24+reach,width/n,.083,.044,cloth)
    else{
      const half=width/(2*n),indigo=0x2f4174,d=.262+reach
      const scallop=new T.Shape()
      scallop.moveTo(-half,0);scallop.lineTo(-half,-.18)
      scallop.quadraticCurveTo(0,-.316,half,-.18)
      scallop.lineTo(half,0);scallop.closePath()
      f.solid(u,y-drop-.041,d,new T.ShapeGeometry(scallop,6),cloth)
      for(const a of both)f.box(u,y-.5*drop+.014*a,.24+reach*.5,.027,.006,len,indigo,0,angle)
      f.box(u,y-drop-.157,d,.027,.253,.009,indigo)
    }
  }
  for(const [v,d,r] of [[y,.225,.077],[y-drop-.07,.24+reach,.042]]){
    f.solid(x,v,d,new T.CylinderGeometry(r,r,width+.075,12).rotateZ(Math.PI/2),cream)
  }
  for(const a of both){
    const u=x+(width*.5-.106)*a
    f.box(u,y-drop*.5-.039,.24+reach*.5,.029,.032,len,0x806f5b,0,angle)
    f.box(u,y-.059,.15,.085,.271,.223,slate)
    f.box(u,y-drop*.5-.225,.24+reach*.5,.024,.028,reach+.007,0x887766,0,Math.atan2(drop-.398,reach))
  }
}
function lamp(f,u,y,large=false){
  const {box,column}=f
  box(u,y,.167,.15,.316,.127,iron)
  if(!large) {
    box(u,y+.051,.445,.046,.036,.525,iron,0,-.176)
    box(u,y+.098,.788,.241,.035,.298,slate,0,.327)
    box(u,y+.069,.78,.207,.021,.238,cream,0,.327)
    return
  }
  box(u,y+.051,.596,.037,.042,.879,iron)
  const brace=new T.TorusGeometry(.186,.013,4,20).rotateY(Math.PI/2)
  f.solid(u,y-.134,.44,brace,iron)
  column(u,y-.02,.982,.03,.033,.206,iron,8)
  column(u,y-.175,.982,.042,.238,.174,iron,6)
  column(u,y-.453,.982,.184,.136,.403,0xe2d5af,6)
  column(u,y-.683,.982,.166,.046,.082,iron,6)
  for(let j=0;j<6;j++){
    const a=j*Math.PI/3
    box(u+.163*Math.sin(a),y-.453,.982+.163*Math.cos(a),.024,.43,.024,iron)
  }
}
function bay(w,f,x,y,b,h,back,timber=slate,door=false,crop){
  const {box}=f
  box(x,y+h/2,.063,b,h,.122,timber)
  photo(f,back,x,y+.024,.13,b-.054,h-.059,crop)
  for(const s of both)box(x+s*(b*.5-.025),y+h/2,.171,.059,h,.138,timber)
  for(const v of [.027,h-.03])box(x,y+v,.172,b,.058,.12,timber)
  if(door){
    box(x,y+.082,.168,b-.066,.122,.064,brass)
    pull(f,x+b*.334,y+1.102,.281)
  }
  glazing(w,f,x,y+.035,.201,b-.071,h-.077)
}

// Three separate stone archivolts and a recessed fanlight keep the arch
// open against the sky reflection, including at very oblique viewing angles.
function arch(w,f,x,b,head,back,doors=false){
  const y=sill(w,f,x,b+.39,.574),r=b*.5,rise=Math.min(.92,b*.404)
  const spring=head-rise,h=spring-y
  const face=new T.Shape()
  face.absellipse(0,0,r,rise,0,Math.PI,false,0)
  face.closePath()
  f.solid(x,spring,.054,new T.ShapeGeometry(face,22),doors?0xe1be80:0x303637)
  for(const [offset,thickness,depth,mat] of [
    [-.016,.059,.194,slate],[.044,.104,.26,'light'],[.149,.037,.28,0xdac7a4],[.187,.049,.249,'light']
  ]){
    const g=new T.Shape(),a=r+offset,c=rise+offset
    g.absellipse(0,0,a+thickness,c+thickness,0,Math.PI,false,0)
    g.absellipse(0,0,a,c,Math.PI,0,true,0)
    g.closePath()
    f.solid(x,spring,.062,new T.ExtrudeGeometry(g,{depth:depth-.062,bevelEnabled:false,curveSegments:16}),mat)
    for(const s of both)f.box(x+s*(a+thickness/2),spring-h/2,.5*depth,thickness,h+.044,depth,mat)
  }
  if(!doors)for(const k of [-2,-1,0,1,2]){
    const v=k*.16*Math.PI,dx=Math.sin(v)*r,dy=Math.cos(v)*rise
    f.box(x+dx*.5,spring+dy*.5,.161,.025,Math.hypot(dx,dy),.023,iron,-Math.atan2(dx,dy))
  }
  if(doors)ancoraEntry(w,f,x,b,y,spring)
  else {
    bay(w,f,x,y,b,h,back,slate)
    f.box(x,spring,.186,b+.084,.075,.094,iron)
  }
  return spring
}

function sterling(w,f){
  const {box}=f,base=f.grade(f.L*.5)
  // The shallow display, narrow entrance and darker companion case all
  // appear below the first green box in the October 2017 street view.
  const u=2.131,b=2.81,y=sill(w,f,u,b+.237),top=base+2.743,h=top-y-.316
  box(u,y+.147,.168,b,.296,.305,'light')
  box(u,y+.285,.216,b,.115,.192,brass)
  for(const [key,floor,end] of [['lower',0,.26],['centre',.26,.56],['upper',.56,1]]){
    const start=y+.316+h*floor
    photo(f,key,u,start,.101,b,h*(end-floor))
    box(u,start,.19,b,.047,.206,floor?cream:brass)
  }
  for(const a of both){
    box(u+a*(b/2+.072),y+(top-y)*.5,.119,.144,top-y,.236,'light')
    box(u+a*(b/2-.011),y+(top-y)*.5,.169,.047,top-y,.238,brass)
  }
  box(u,top,.158,b+.123,.058,.263,brass)
  box(u,top+.317,.089,b+.19,.602,.181,'light')
  sign(w,f,0,u+.111,top+.274,.185,2.313,.527)
  const facet=[[-.151,.025],[-.089,.093],[.089,.093],[.151,.025],[0,-.119]]
  for(const [i,j] of [[0,1],[1,2],[2,3],[3,4],[4,0],[0,3],[1,4],[2,4]]){
    const [a,c]=facet[i],[b,h]=facet[j]
    box(u-1.022+(a+b)/2,top+.31+(c+h)/2,.205,Math.hypot(b-a,h-c),.018,.032,brass,Math.atan2(h-c,b-a))
  }
  glazing(w,f,u,y+.338,.292,b-.045,h-.021)
  // The close-up from 2023 is a special coronation display. Retain its
  // shallow cream trays and fine brass edges without the temporary crown.
  for(const k of [-1,0,1]){
    const pos=u+.792*k,shelf=y+.316+h*.26+.032
    box(pos,shelf+.022,.191,.634,.047,.166,cream)
    box(pos,shelf+.023,.277,.635,.011,.009,brass)
    for(let i=-2;i<=2;i++){
      const x=pos+i*.116
      box(x,shelf+.069,.196,.083,.058,.113,k===0?0x353331:0xd6cebd,0,-.26)
      f.solid(x,shelf+.102,.232,new T.TorusGeometry(.024,.004,4,12).rotateX(-.438),i%2?brass:0xd7d0c3)
    }
  }
  for(let i=0;i<7;i++){
    const x=u-1.124+i*.341,v=y+.34+h*(i%2?.56:0)
    box(x,v+.043,.215,.125,.074,.011,0xeee4d0,0,-.27)
    for(const t of [0,.015])box(x,v+.046+t,.228,.08,.004,.004,0x826d55)
  }
  const door=4.268,entry=sill(w,f,door,1.153,.529)
  bay(w,f,door,entry,1.048,top-entry,'glassDoor',brass,true)
  const other=6.043,y2=sill(w,f,other,1.995,.563)
  bay(w,f,other,y2,1.888,top+.074-y2,'side',slate)
  for(const a of [3.702,4.946,7.103]){
    box(a,base+1.767,.123,.229,3.378,.247,'light')
    box(a,f.grade(a)+.455,.131,.234,1.012,.266,'stone')
  }
  roller(f,u,base+3.46,3.16,.547,1.151)
  roller(f,door,base+3.44,1.205,.546,.904)
  roller(f,other,base+3.46,2.102,.655,1.034)
  lamp(f,u,base+3.695)
  lamp(f,other,base+3.689)
  // In January 2025 a tall Sterling plate occupies the corner where the
  // earlier view showed a small delivery restriction sign.
  box(.399,base+3.129,.246,.704,1.013,.107,0xded1b4)
  photo(f,'cornerPlaque',.399,base+2.632,.306,.683,.998)
}

function ancoraEntry(w,f,x,b,y,spring){
  const {box,column,solid}=f,h=spring-y,r=b*.5
  const gold=0xcaa267,walnut=0x4e2d1c
  // Warm stone, bottle shelves, panelling and chandelier behind all four
  // panes. The two centre panes meet at a hairline framed by long pulls.
  box(x,y+h/2,.028,b,h,.056,0xdec08b)
  box(x,y+h*.476,.061,b*.552,h*.943,.016,0x8a6242)
  box(x,y+h*.463,.07,b*.476,h*.906,.013,0x604431)
  for(const a of both)photo(f,'warmWall',x+a*b*.12,y+.019,.081,b*.24,h*.897,
    a<0?[1,0,0,1]:[0,0,1,1])
  for(const a of both){
    const u=x+a*b*.394
    box(u,y+.476,.083,b*.21,.951,.089,walnut)
    box(u,y+.472,.133,b*.164,.78,.012,0x775439)
    for(const level of [.941,1.345,1.738]){
      box(u,y+level,.091,b*.211,.034,.131,walnut)
      for(let i=0;i<5;i++){
        const p=u+(i-2)*.077,ht=.152+((i+Math.floor(level*10))%4)*.026
        const tint=[0x493026,0x333628,0x5a3521][i%3]
        column(p,y+level+ht/2+.017,.121,.027,.029,ht,tint,6)
        column(p,y+level+ht+.042,.121,.011,.014,.064,tint,6)
        box(p,y+level+.093,.152,.043,.058,.008,0xd4b486)
      }
    }
    const p=x+a*r*.552
    box(p,y+h*.5,.207,.014,h,.024,0x9d9583)
    box(x+a*.079,y+1.15,.276,.022,.944,.028,0xa19074)
    for(const v of [.706,1.593])box(x+a*.079,y+v,.241,.024,.026,.085,gold)
    const emblem=x+a*r*.779
    for(const s of both)box(emblem+s*.051,y+1.423,.222,.014,.34,.011,gold,s*.32)
    box(emblem,y+1.385,.222,.171,.012,.011,gold)
    box(emblem,y+1.339,.223,.009,.243,.009,gold)
    solid(emblem,y+1.309,.224,new T.TorusGeometry(.119,.007,4,16,Math.PI,Math.PI).rotateZ(Math.PI),gold)
  }
  const lantern=spring+.111
  column(x,lantern+.307,.115,.012,.012,.618,iron,7)
  column(x,lantern-.051,.116,.041,.071,.167,iron,10)
  for(let i=-3;i<=3;i++){
    const p=x+i*.113,v=lantern-.115+Math.abs(i)*.039
    box(p,v,.122,.124,.021,.024,iron,Math.sign(i)*.178)
    column(p,v+.061,.119,.012,.014,.121,iron,6)
    f.ball(p,v+.142,.119,.024,.046,.024,0xffefb7,7)
    f.ball(p,v-.064,.126,.016,.045,.016,cream,6)
  }
  box(x,y+h/2,.211,.012,h,.012,0x826a50)
  glazing(w,f,x,y+.051,.211,b-.026,h-.054)
  box(x,spring,.227,b,.024,.041,brass)
}
function ancoraPaper(w,f,n,u,y,d,b,h){
  if(!w.mats.ancoraPaper){
    const c=document.createElement('canvas')
    c.width=512;c.height=512
    const g=c.getContext('2d')
    g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f0e5ca';g.fillRect(0,0,256,512)
    g.fillStyle='#463927';g.font='29px Georgia';g.fillText('L’ANCORA',128,43)
    for(let i=0;i<24;i++){
      g.fillStyle=i%6?'#76634c':'#a78750'
      g.fillRect(32,81+16*i,i%6?119+i*69%48:69,i%6?3:6)
      if(i%6)g.fillRect(201,81+16*i,19,3)
    }
    g.fillStyle='#262923';g.fillRect(256,0,256,384)
    g.fillStyle='#f5edcf';g.font='24px Georgia';g.fillText('L’ANCORA',384,49)
    g.font='italic 37px Georgia';g.fillText('We are',384,148)
    g.font='bold 55px Georgia';g.fillText('OPEN',384,222)
    g.fillStyle='#c8c6b9';g.fillRect(256,384,256,128)
    g.fillStyle='#34302c';g.font='93px Georgia';g.fillText('80',384,451)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.ancoraPaper=new T.MeshStandardMaterial({name:'South Street menu and door number',map})
  }
  const pane=new T.PlaneGeometry(b,h),uv=pane.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(n?.504:.004)+.492*uv.getX(i),
    [.004,.254,.004][n]+[.992,.742,.242][n]*uv.getY(i))
  f.solid(u,y,d,pane,w.mats.ancoraPaper)
}
function hotel(w,f,head){
  // Two tall glazed arches, a low rectangular opening, and a third arch
  // uphill. Keep the hotel's principal Republic Street doorway elsewhere.
  const l=2.025,r=5.422
  arch(w,f,l,2.399,head-.249,'archPane')
  const spring=arch(w,f,r,2.157,head-.249,'dining',true),floor=f.grade(r)
  const rollerY=head-.081
  f.solid(r,rollerY,.272,new T.CylinderGeometry(.081,.081,2.684,14).rotateZ(Math.PI/2),iron)
  f.box(r,rollerY-.087,.297,2.683,.093,.086,0x242420)
  f.box(r+1.228,rollerY+.145,.157,.209,.123,.102,0x9d9c93)
  ancoraPaper(w,f,2,r+1.228,rollerY+.145,.213,.191,.106)
  for(const a of both){
    const p=r+a*1.391,gy=f.grade(p),d=.628
    f.box(p,gy+.224,d,.347,.479,.364,0x3d3830)
    f.box(p,gy+.443,d,.368,.047,.388,0x625448)
    f.column(p,gy+.91,d,.032,.226,.971,0x364825,9)
    for(let j=0;j<33;j++){
      const t=j/33,angle=j*2.4,rad=.181-.163*t
      f.ball(p+Math.cos(angle)*rad,gy+.521+t*.893,d+Math.sin(angle)*rad,.062,.089,.066,
        [0x4d6233,0x32462a,0x5c693d,0x40532e][j%4],5)
      if(!(j%3))f.ball(p+Math.cos(angle)*rad*1.27,gy+.506+t*.893,d+Math.sin(angle)*rad*1.27,.011,.013,.011,0xffdf92,5)
    }
    w.block(...f.at(p,d),.411,.413,f.yaw)
    const q=r+a*1.934,v=f.grade(q)
    f.column(q,v+1.03,.739,.236,.235,.038,0x403b35,15)
    f.column(q,v+.524,.739,.024,.031,1.012,iron)
    f.column(q,v+.052,.739,.047,.191,.077,iron)
    w.block(...f.at(q,.739),.471,.46,f.yaw)
  }
  const blade=r-1.527
  f.box(blade,spring-.047,.454,.074,.809,.624,iron)
  for(const a of both)sign(w,f,1,blade+a*.041,spring-.049,.451,.574,.158,a*Math.PI/2)
  f.box(r+1.537,spring+.095,.207,.175,.27,.175,iron)
  f.box(blade,floor+1.608,.215,.434,.671,.083,slate)
  ancoraPaper(w,f,0,blade,floor+1.608,.261,.381,.614)
  const q=r-2.587,sy=f.grade(q)
  f.box(q,sy+.532,.807,.518,.834,.056,iron)
  ancoraPaper(w,f,1,q,sy+.533,.839,.462,.774)
  for(const a of both){
    f.box(q+a*.239,sy+.456,.814,.039,.949,.045,slate)
    f.box(q+a*.239,sy+.454,.612,.036,.987,.036,slate,0,.39)
  }
  w.block(...f.at(q,.657),.533,.48,f.yaw)
  const x=7.864,g=sill(w,f,x,1.437),h=head-g-.516
  bay(w,f,x,g,1.257,h,'glassDoor',blue,true)
  f.box(x,head-.457,.166,1.59,.113,.334,'light')
  for(const a of both)f.box(x+a*.696,g+.5*h,.159,.136,h,.314,'light')
  arch(w,f,10.114,1.905,head-.249,'archPane')
  for(const u of [l-.72,l+.72,7.694])lamp(f,u,head+.166)
}

// Original toy sentries with the colours and bicornes of the pair in the
// April 2021 street photograph. Each stands on its own level blue plinth.
function guard(w,f,u){
  const d=.756,y=f.grade(u),navy=0x1f4682,scarlet=0xb22526
  f.box(u,y+.04,d,.458,.121,.39,0x194c92)
  for(const a of both){
    const x=u+a*.086
    f.column(x,y+.392,d,.076,.067,.283,cream,8)
    f.column(x,y+.243,d,.073,.067,.167,iron,8)
    f.ball(x,y+.155,d+.04,.081,.056,.124,iron)
    f.column(u+a*.192,y+.725,d,.06,.057,.345,navy,9)
    f.ball(u+a*.192,y+.523,d,.056,.069,.062,cream)
    f.column(u+a*.192,y+.591,d,.06,.06,.056,brass)
    f.ball(u+a*.188,y+.892,d,.078,.049,.092,scarlet,8)
    f.box(u,y+.744,d+.151+a*.004,.039,.402,.017,cream,a*.603)
  }
  f.column(u,y+.724,d,.173,.133,.433,navy,10)
  f.column(u,y+.566,d,.15,.147,.045,cream,10)
  f.box(u,y+.566,d+.154,.066,.049,.02,brass)
  f.column(u,y+.925,d,.135,.131,.044,scarlet,10)
  f.ball(u,y+1.035,d,.134,.156,.134,0xd3a079,11)
  for(const a of both){
    f.ball(u+a*.047,y+1.057,d+.127,.012,.017,.013,iron,6)
    f.ball(u+a*.034,y+1.006,d+.131,.039,.012,.007,oak,6)
  }
  const cap=new T.Shape()
  cap.moveTo(-.235,0);cap.quadraticCurveTo(0,-.056,.235,0)
  cap.lineTo(.253,.079);cap.bezierCurveTo(.097,.074,.149,.216,0,.223)
  cap.bezierCurveTo(-.149,.216,-.097,.074,-.253,.079);cap.closePath()
  f.solid(u,y+1.146,d-.136,new T.ExtrudeGeometry(cap,{depth:.253,bevelEnabled:false,curveSegments:6}),0x1e2123)
  f.ball(u,y+1.235,d+.124,.033,.038,.012,brass,7)
  f.ball(u,y+1.395,d,.053,.115,.083,scarlet,9)
  f.ball(u+.036,y+1.449,d,.061,.059,.065,0xd6362f,8)
  w.block(...f.at(u,d),.51,.469,f.yaw)
}
function toys(w,f,head){
  const {L,box}=f,x=L*.5,wide=L-1.009,y=sill(w,f,x,wide+.12,.562)
  const top=head-.658,h=top-y
  box(x,(y+top)/2,.043,wide,h,.083,iron)
  const u=x-.67,b=wide-1.331
  photo(f,'shelving',u,y+.157,.21,b,h-.158)
  photo(f,'models',u,y+.62,.223,b-.115,.978)
  for(const level of [.231,.571,1.602,2.069]){
    box(u,y+level,.281,b,.046,.183,slate)
    box(u,y+level+.011,.379,b,.016,.025,0xc8b499)
  }
  for(let j=0;j<2;j++)for(let k=0;k<9;k++){
    const p=u+(k-4)*b/9,yy=y+[.258,1.632][j],ht=.211+((k*7+j)%5)*.019
    const c=[0x967965,0x46718a,0xb25942,0xeece7e,0x4b644b][(k*3+j)%5]
    box(p,yy+ht/2,.268,b/9-.015,ht,.1,c)
    box(p,yy+ht*.725,.321,b/9-.032,.029,.007,cream)
    box(p,yy+ht*.415,.326,b/9-.111,.087,.009,0x5f564b)
  }
  glazing(w,f,u,y+.158,.394,b,h-.165)
  bay(w,f,x+wide*.5-.639,y,1.275,h,'entrance',slate,true)
  for(const a of both)box(x+a*wide*.5,y+h/2,.201,.119,h,.396,slate)
  box(x,head-.348,.287,wide+.146,.608,.578,cream)
  for(const a of both)box(x,head-.348+a*.296,.301,wide+.21,.037,.605,0xcfbf9d)
  sign(w,f,2,x,head-.353,.581,wide-.203,.581)
  roller(f,x,top-.012,wide+.121,.396,1.182,true)
  for(const a of both)guard(w,f,x+a*1.706)
  box(x,y-.065,.556,wide+.127,.133,.033,0x164482)
  box(x,y-.027,.486,wide+.115,.039,.146,0x315ca0)
  const rail=x+1.324
  for(const d of [.399,1.068])f.column(rail,y+.376,d,.019,.019,.852,0xaeb4b7)
  f.solid(rail,y+.797,.734,new T.CylinderGeometry(.024,.024,.695,9).rotateX(Math.PI/2),0xbbc1c2)
  w.block(...f.at(rail,.736),.082,.74,f.yaw)
  lamp(f,.419,head+.83,true)
}

function restaurant(w,f,head){
  const {box,column,solid}=f,u=3.03,span=1.902,b=1.264
  const sage=0x597e72,edge=0x284b44,moss=0x588171,bronze=0x956e41
  const y=sill(w,f,u,b+.065,.582),header=y+2.778
  function print(rect,x,v,d,width,h){
    const [left,top,right,bottom]=rect
    const g=new T.PlaneGeometry(width,h),uv=g.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,(left+(right-left)*uv.getX(i))/1536,
      1-(bottom+(top-bottom)*uv.getY(i))/1792)
    solid(x,v,d,g,letters(w))
  }
  // The front elevation has three almost equal openings. Each stone
  // pier between the openings carries a pair of blue-green menu frames.
  const stoneWidth=span-b
  for(let j=0;j<5;j++){
    const length=5.248,low=header+j*.223
    box(u,low+.109,.127,length,.217,.252,'light')
    const count=j%2?6:7
    for(let k=1;k<count;k++)box(u+length*(k/count-.5),low+.109,.254,.009,.214,.006,0xbbaa90)
  }
  print([8,777,636,1017],u,header+.385,.265,1.371,.506)
  for(const a of both){
    const x=u+a*span,pier=u+a*span*.5
    const floor=sill(w,f,x,b+.037,.415),h=header-floor,sole=f.grade(pier)-.08
    // Deep green paint is confined to the recesses and the glazing bars.
    bay(w,f,x,floor,b,h,'archPane',edge,false,a<0?[.025,0,.957,1]:[.975,.089,.02,.985])
    for(const side of both)box(x+side*(b*.5-.038),floor+h/2,.232,.063,h,.086,sage)
    for(const level of [.069,h-.044])box(x,floor+level,.23,b,.083,.087,sage)
    box(x,floor+.142,.237,b-.107,.066,.077,edge)
    if(a<0)print([664,776,1016,901],x,y+1.694,.231,.516,.192)
    else print([654,909,1028,993],x,y+1.687,.231,.916,.193)
    const n=12,course=(header-sole)/n
    box(pier,(header+sole)/2,.109,stoneWidth,header-sole,.217,0xb4a287)
    for(let k=0;k<n;k++)box(pier,header-(k+.5)*course,.131,stoneWidth-.003,course-.007,.264,'light')
    const cap=y+1.916
    box(pier,cap,.28,.322,.094,.031,bronze)
    const sheetX=a===-1?1052:1289
    print([sheetX,775,sheetX+219,831],pier,cap,.298,.308,.086)
    for(const side of both){
      const m=pier+side*.142
      box(m,y+1.588,.301,.268,.433,.07,edge)
      box(m,y+1.588,.34,.253,.417,.016,moss)
      print([sheetX+1,838,sheetX+131,1013],m,y+1.589,.351,.214,.365)
      for(const s of both)box(m+s*.117,y+1.588,.357,.019,.396,.016,0x70a797)
    }
    // Downward-facing open wire light with a slim arm and a dark wall rose.
    box(pier,y+2.649,.294,.094,.185,.084,iron)
    box(pier,y+2.694,.44,.032,.028,.296,iron)
    column(pier,y+2.619,.577,.026,.03,.152,iron,8)
    column(pier,y+2.504,.577,.031,.121,.089,iron,10)
    f.ball(pier,y+2.404,.577,.041,.067,.041,0xffdf9a,7)
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4
      box(pier+.095*Math.sin(a),y+2.394,.577+.095*Math.cos(a),.011,.143,.011,iron)
    }
    solid(pier,y+2.318,.577,new T.TorusGeometry(.095,.009,4,12).rotateX(Math.PI*.5),iron)
    const door=u+a*b*.25
    bay(w,f,door,y,b*.5,2.218,'dining',sage,false,a<0?[.12,.04,.55,.77]:[.567,.04,.985,.77])
    box(door,y+.147,.194,b*.5,.26,.111,edge)
    box(door,y+.147,.254,b*.5-.082,.188,.033,sage)
    pull(f,u+.098*a,y+1.085,.291)
    box(u+a*(b*.5-.033),y+1.369,.224,.062,2.757,.134,sage)
  }
  bay(w,f,u,y+2.22,b,.558,'archPane',edge)
  for(const v of [2.21,2.736])box(u,y+v,.217,b,.078,.157,sage)
  box(u,y+2.457,.226,.043,.483,.081,sage)
  // Open timber host station below the left-hand window.
  const stand=u-span,g=f.grade(stand),wood=0x835738
  box(stand,g+.557,.405,.763,1.112,.045,oak)
  for(const a of both)box(stand+.365*a,g+.536,.618,.044,1.123,.458,wood)
  for(const v of [.059,.371,.729,1.092])box(stand,g+v,.621,.786,.046,.489,wood)
  box(stand,g+1.135,.639,.823,.051,.532,0x67432f)
  for(let i=0;i<5;i++)box(stand-.209+i*.034,g+.489,.638,.029,.189,.243,i%2?cream:0xb09266)
  for(let k=0;k<3;k++)box(stand+.143,g+.765+k*.022,.644,.282,.02,.27,k%2?cream:0xdac5a6)
  w.block(...f.at(stand,.636),.837,.524,f.yaw)
  // Two high chairs and a single small table sit close to the right window.
  const table=u+span,d=.841,z=f.grade(table)
  column(table,z+1.038,d,.278,.278,.047,0x74503c,16)
  column(table,z+.516,d,.031,.041,1.023,iron)
  column(table,z+.045,d,.079,.207,.069,iron)
  column(table,z+1.146,d,.036,.051,.172,0xd7c2a6,9)
  w.block(...f.at(table,d),.555,.553,f.yaw)
  for(const a of both){
    const x=table+a*.482,l=f.grade(x)
    box(x,l+.707,d,.362,.044,.348,slate)
    for(const t of both){
      box(x+a*.158,l+.527,d+t*.14,.026,1.102,.027,iron)
      box(x-a*.151,l+.341,d+t*.14,.026,.715,.027,iron)
      box(x,l+.251,d+t*.14,.321,.024,.029,iron)
      box(x+t*.153,l+.249,d,.024,.027,.284,iron)
    }
    for(let j=0;j<3;j++)box(x+a*.163,l+.884+j*.082,d,.034,.063,.337,0x3b352d)
    w.block(...f.at(x,d),.369,.379,f.yaw)
  }

  // Individual folded leaves share one mesh per colour. The long ivy
  // drapes frame the lettering while the centre remains clear of the type.
  const foliage=new Map(),sin=Math.sin,cos=Math.cos
  let seed=8701
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function leaf(x,v,d,len,width,angle,paint){
    if(!foliage.has(paint))foliage.set(paint,{p:[],idx:[]})
    const {p,idx}=foliage.get(paint),k=p.length/3
    const c=cos(angle),s=sin(angle)
    for(const [a,b,h] of [[0,0,0],[-1,.41,.08],[0,1,.12],[1,.41,.12],[0,.435,.24]])
      p.push(x+width*a*c+len*b*s,v+width*a*s-len*b*c,d+len*h)
    for(let j=0;j<4;j++)idx.push(k+j,k+(j+1)%4,k+4)
  }
  const greens=[0x31482a,0x556b3d,0x697746,0x476039,0x334d32]
  const garland=header+.874
  for(let j=0;j<76;j++){
    const offset=(j/75-.5)*5.171
    const x=u+offset,depth=.321+random()*.085,drop=(.23+.098*sin(j*.551)+random()*.097)
      +(Math.abs(offset)>.813&&j%4===0?.268+random()*.504:0)
    box(x,garland-drop*.436,depth,.014,drop*.899,.015,0x4d5634)
    for(let k=0;k<Math.ceil(drop*25);k++){
      const v=garland-k*.04,dx=sin(j+v*6)*.036
      leaf(x+dx,v,depth+.063*random(),.081+.06*random(),.041+random()*.024,
        (k%2?-1:1)*(.46+random()*1.31),greens[Math.floor(random()*greens.length)])
      if(k>0&&random()<.053)for(let t=0;t<5;t++)
        leaf(x+dx,v,depth+.103,.043,.022,1.257*t+j,t%2?0xda738f:0xf1b0af)
    }
  }
  const olive=5.807,base=f.grade(olive)
  column(olive,base+.234,.617,.208,.149,.492,0x33403a,12)
  column(olive,base+.485,.617,.219,.217,.057,edge,12)
  column(olive,base+.508,.617,.197,.189,.023,0x392a21,11)
  column(olive,base+.946,.617,.027,.052,.892,oak)
  for(let i=0;i<8;i++){
    const a=i*2.4,b=.151+.157*random(),rise=.35+random()*.521
    const dx=sin(a)*b,dz=cos(a)*b
    const vec=new T.Vector3(dx,rise,dz),branch=new T.CylinderGeometry(.008,.018,vec.length(),5)
    branch.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),vec.normalize()))
    solid(olive+dx*.5,base+1.203+rise*.5,.617+dz*.5,branch,oak)
    for(let j=0;j<31;j++)leaf(olive+dx+(random()-.5)*.31,base+1.218+rise+(random()-.5)*.348,
      .617+dz+(random()-.5)*.206,.113+.087*random(),.019+random()*.015,
      random()*6.28,[0x707d50,0x586443,0x8e956d,0x52613f][j%4])
  }
  w.block(...f.at(olive,.617),.446,.449,f.yaw)
  for(const [colour,{p,idx}] of foliage){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setIndex(idx);g.computeVertexNormals();solid(0,0,0,g,colour)
  }
  // Narrow climbing sill spans carry the dining room windows individually.
  for(const x of [6.974,9.813]){
    const width=2.356,foot=sill(w,f,x,width+.119,.432),height=head-foot-.24
    bay(w,f,x,foot,width,height,x>9?'dining':'archPane',slate)
    box(x,foot+.292,.184,width,.579,.287,blue)
    for(const s of both)box(x+s*.569,foot+height*.5,.222,.033,height,.05,slate)
    box(x,head-.84,.226,width,.065,.06,slate)
    box(x,head-.169,.142,width+.172,.152,.32,'light')
    box(x,foot+.588,.214,width+.079,.061,.429,'light')
  }
  // The shop photograph doesn't resolve these last two openings. Retain
  // the stone and glass rhythm without assigning a second retail tenant.
  const door=12.405,floor=sill(w,f,door,1.88)
  bay(w,f,door,floor,1.653,head-floor-.233,'oakDoor',blue,true)
  box(door,head-.187,.171,2.022,.204,.336,'light')
  for(const a of both)box(door+a*.917,(floor+head-.265)/2,.148,.179,head-floor-.078,.299,'light')
  const end=15.036,low=sill(w,f,end,2.619)
  bay(w,f,end,low,2.504,head-low-.258,'glassDoor',blue)
  for(const a of both)box(end+a*.48,(low+head-.269)*.5,.222,.063,head-low-.243,.072,blue)
  box(end,low+.326,.169,2.534,.641,.35,'light')
  box(end,head-.195,.15,2.698,.145,.33,'light')
  box(end,head-.81,.218,2.555,.079,.094,blue)
  lamp(f,16.603,head+.527,true)
}

// Small brass script on the crowned wooden fascia above the café. The window
// lettering and the black cloth hood next door use the same texture atlas.
function capriText(w,f,row,u,y,d,width,height){
  if(!w.mats.capriType){
    const canvas=document.createElement('canvas')
    canvas.width=1536;canvas.height=1024
    const ctx=canvas.getContext('2d')
    ctx.textAlign='center';ctx.textBaseline='middle'
    const line=(row,text,font,color,max=1500)=>{
      ctx.fillStyle=color;ctx.font=font
      ctx.fillText(text,768,128+256*row,max)
    }
    line(0,'Capri Caffè','italic 600 211px "Snell Roundhand", "Apple Chancery", Georgia, serif','#f4d596')
    line(1,'Opera Antiques','italic 189px Georgia,serif','#e4c89c')
    line(2,'C A P R I   C A F F È','bold 125px Georgia,serif','#302821')
    line(3,'O P E N','bold 174px Georgia,serif','#f7dfb2')
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.capriType=new T.MeshStandardMaterial({name:'Capri and Opera Antiques lettering',map,alphaTest:.285,roughness:.63})
  }
  const g=new T.PlaneGeometry(width,height),uv=g.attributes.uv
  for(let k=0;k<4;k++)uv.setY(k,1-(row+.99-.98*uv.getY(k))/4)
  f.solid(u,y,d,g,w.mats.capriType)
}
function lastHouse(w,f,head){
  const {box,column}=f
  const milk=0xede4d3,walnut=0x623e2f,shade=0x232531,limestone=0xdac8a6
  const mid=f.L/2,y0=f.grade(mid)
  // The little whitewashed house has one dark shop, then a substantial
  // unbroken pier with a wooden vent and a small marble number plate.
  box(mid,(head+y0)/2-.02,.024,f.L-.254,head-y0+.48,.084,milk)
  const x=1.684,b=2.449,y=sill(w,f,x,b+.223,.551),h=2.727
  const v=x-.528,width=b-1.011
  bay(w,f,x+b/2-.514,y,1.023,h,'entrance',shade,true)
  box(v,y+h/2,.088,width,h,.166,shade)
  photo(f,'curios',v,y+.315,.178,width-.118,h-.355)
  box(v,y+.181,.174,width,.365,.295,shade)
  for(const s of both)box(v+s*(width/2-.036),y+h/2,.182,.073,h,.269,shade)
  for(const [j,level] of [.356,.908,1.477,2.019].entries()){
    box(v,y+level,.257,width-.05,.028,.129,brass)
    for(let k=0;k<4;k++){
      const a=v+(k-1.5)*.273,r=.054+((k+j)%3)*.013
      const glaze=[0xd9c9a8,0x826845,0xb7c3c2,0x475852,0xa48a69][(k+j)%5]
      column(a,y+level+.057,.251,r,r*.65,.08,glaze,8)
      f.ball(a,y+level+.135,.251,r*1.122,r*1.18,r*1.126,glaze,7)
      column(a,y+level+.215,.251,r*.782,r*.58,.077,glaze,8)
    }
  }
  glazing(w,f,v,y+.38,.36,width-.11,h-.416)
  for(const s of both)box(x+s*(b/2+.094),y+1.392,.163,.187,2.781,.273,'light')
  box(x,y+3.024,.173,b+.509,.265,.356,'light')
  for(let i=0;i<8;i++){
    const t=(i+.5)*Math.PI/16
    box(x,y+2.373+.493*Math.cos(t),.245+.655*Math.sin(t),b+.141,.141,.06,shade,0,t-Math.PI/2)
  }
  box(x,y+2.311,.904,b+.135,.178,.052,shade)
  capriText(w,f,1,x,y+2.307,.937,1.896,.154)
  box(x,y+2.209,.926,b+.136,.016,.027,brass)
  const a=x+1.011,l=f.grade(a)
  for(const side of both){
    box(a+side*.239,l+.513,.843,.046,1.057,.046,oak,0,.165)
    box(a+side*.239,l+.513,.682,.046,1.057,.046,oak,0,-.165)
  }
  box(a,l+.57,.904,.527,.852,.048,walnut,0,.094)
  box(a,l+.58,.973,.478,.788,.03,0x152036)
  capriText(w,f,3,a,l+.628,.996,.623,.116)
  w.block(...f.at(a,.815),.54,.562,f.yaw)
  box(3.346,y+3.066,.093,.364,.492,.074,oak)
  for(let i=0;i<6;i++)box(3.346,y+2.902+i*.055,.142,.32,.033,.049,walnut,0,.23)
  box(3.766,y+2.957,.147,.316,.176,.122,'light')
  // A continuous cream surround encloses the glass display and the narrower
  // door on the uphill side. There is no low timber panel on this window.
  const u=5.479,wid=3.031,g=sill(w,f,u,wid+.236,.488),high=2.553
  const pane=u-.561,entry=u+.882
  bay(w,f,pane,g,1.594,high,'dining',walnut)
  bay(w,f,entry,g,1.042,high,'glassDoor',milk,true)
  box(pane,g+1.382,.216,1.569,.122,.032,milk)
  capriText(w,f,2,pane,g+1.378,.238,1.551,.114)
  box(pane+.221,g+1.689,.229,.322,.17,.024,0x993928)
  capriText(w,f,3,pane+.221,g+1.692,.247,.406,.129)
  box(entry,g+1.326,.229,.848,1.991,.032,0xe6dccb)
  capriText(w,f,2,entry,g+2.191,.255,.974,.158)
  for(let k=0;k<10;k++)box(entry,g+1.992-k*.083,.253,.512-.072*(k%3),.012,.01,0x9e886c)
  for(const c of [u-1.502,u+.292,u+1.494]){
    box(c,g+high/2,.159,.196,high,.311,'light')
    for(const level of [.081,high-.073])box(c,g+level,.166,.232,.127,.343,limestone)
  }
  const fascia=new T.Shape()
  fascia.moveTo(-1.675,0);fascia.lineTo(-1.675,.518)
  fascia.quadraticCurveTo(0,.807,1.675,.518);fascia.lineTo(1.675,0);fascia.closePath()
  f.solid(u,g+high,.071,new T.ExtrudeGeometry(fascia,{depth:.387,curveSegments:24,bevelEnabled:false}),walnut)
  box(u,g+high-.024,.273,3.387,.071,.482,0x4e2b22)
  capriText(w,f,0,u,g+high+.299,.465,2.979,.484)
  for(const s of both){
    const q=u+1.389*s
    box(q,g+high+.247,.467,.115,.133,.021,brass)
    f.ball(q,g+high+.353,.467,.045,.058,.018,brass)
  }
  for(let i=-2;i<=2;i++){
    const h=g+high+.682-.027*i*i
    box(u+.672*i,h,.29,.069,.046,.304,slate,0,.159)
    box(u+.672*i,h-.02,.469,.126,.051,.078,iron,0,.538)
  }
  // The slim rail at the shop is flanked by bentwood and stacked green seats.
  box(u+.004,g+.937,.609,2.539,.049,.302,slate)
  for(const side of both)column(u+side*1.116,g+.469,.622,.023,.032,.923,iron,8)
  for(const seat of [4.328,4.846]){
    const floor=f.grade(seat)
    column(seat,floor+.462,.859,.209,.212,.043,oak,13)
    for(const s of both){
      box(seat+s*.164,floor+.229,1.019,.027,.467,.027,oak,0,-.078)
      box(seat+s*.169,floor+.434,.709,.026,.818,.028,oak)
    }
    f.solid(seat,floor+.823,.709,new T.TorusGeometry(.167,.017,5,14,Math.PI),oak)
    for(let k=-1;k<=1;k++)box(seat+.088*k,floor+.726,.697,.017,.49,.021,oak)
    w.block(...f.at(seat,.86),.449,.465,f.yaw)
  }
  const seat=5.438,sy=f.grade(seat)
  for(let i=0;i<4;i++){
    const c=seat+i*.074,floor=sy+i*.047,d=.93-i*.037
    const pea=i%2?0xabc783:0xbdd38f
    box(c,floor+.434,d,.432,.037,.456,pea)
    box(c,floor+.657,d-.234,.422,.416,.038,pea,0,-.118)
    for(const s of both)for(const a of both)
      box(c+s*.189,floor+.21,d+a*.181,.034,.434,.034,pea,-s*.038,-a*.071)
  }
  w.block(...f.at(seat+.112,.881),.691,.557,f.yaw)
  w.block(...f.at(u+.918,.589),.847,.398,f.yaw)
}

export function southGround(w,f,id,top){
  const builders=[sterling,hotel,toys,restaurant,lastHouse]
  const ceiling=Math.min(f.grade(f.L*.5)+3.769,top-.8)
  builders[id-547689915](w,f,ceiling)
  if(id===547689918)sign(w,f,6,f.L*.5,top-3.754,.167,9.53,1.154)
}
