import * as T from 'three'
import {surface,glass} from './storefront.js'
import {World} from './world.js'

// Proof coordinates in Txllxt TxllxT's 6 October 2017 photograph. Only the
// named, unobstructed pieces of the elevation are picked from the image.
const sample=quad=>['rc-grech',3886,2592,quad]
const ivory='light',iron=0x2a2928,stone='stone',black=0x19191c,bronze=0x907047
const pair=[-1,1]
export const galleryBays=[
  [1.327,2.332,1.72,2.91,2.174],
  [9.841,5.548,2.65,2.91,2.805]
]

// The lower and upper openings share one cut through the building. The
// spandrel and the solid strips at the sides fill the area between them.
export function loggia(f,bay,top,shell){
  const [u,width,d,h,span]=bay,b=f.grade(u),sill=b+3.942
  const spring=sill+1.869,r=span/2,rise=.722,crown=spring+rise
  const {box}=f
  box(u,(b+h+sill)/2,-d/2,width,sill-b-h,d,shell)
  box(u,(top+crown)/2,-d/2,width,top-crown,d,shell)
  for(const s of pair)box(u+s*(width+span)/4,(crown+sill)/2,-d/2,(width-span)/2,crown-sill,d,shell)
  // Elliptical reveal. There is a genuine metre of shade behind the rail.
  const arch=new T.Shape()
  arch.moveTo(-r,0)
  arch.absellipse(0,0,r,rise,Math.PI,0,true)
  arch.lineTo(r,rise+.025);arch.lineTo(-r,rise+.025);arch.closePath()
  f.solid(u,spring,-1.02,new T.ExtrudeGeometry(arch,{depth:1.018,bevelEnabled:false,curveSegments:20}),shell)
  box(u,sill+1.32,-1.085,span,2.647,.14,stone)
  const ww=span*.563
  surface(f,sample([2783,920,2967,881,2973,1035,2788,1069]),u,sill,-.998,ww,2.17)
  box(u,sill+1.094,-.962,.061,2.188,.102,ivory)
  for(const s of pair){
    box(u+s*ww*.5,sill+1.09,-.974,.086,2.193,.126,ivory)
    box(u+s*ww*.248,sill+1.796,-.941,ww*.48,.047,.072,ivory)
  }
  box(u,sill+2.187,-.911,ww+.137,.094,.233,ivory)
  const w=span+.554,n=Math.round(w/.212)
  box(u,sill-.091,.189,w+.19,.162,.684,ivory)
  for(const y of [.007,.128,.648,.91])box(u,sill+y,.515,w,.025,.04,iron)
  for(let j=0;j<=n;j++){
    const x=u+w*(j/n-.5)
    box(x,sill+.46,.515,j%4?.016:.028,.921,.023,iron)
    if(j===n)break
    const cx=x+w/(2*n)
    const arc=new T.TorusGeometry(w/(2*n)-.014,.012,5,12,Math.PI).scale(1,1.823,1)
    f.solid(cx,sill+.722,.515,arc,iron)
    f.solid(cx,sill+.354,.515,new T.TorusGeometry(.047,.009,4,12),iron)
    box(cx,sill+.388,.515,.013,.55,.019,iron)
  }
  for(const s of pair)for(const y of [.044,.824,.91])box(u+s*w/2,sill+y,.259,.032,.033,.517,iron)
}

function blackSign(f,u,y,width){
  const {box}=f
  box(u,y+3.292,.171,width+.21,.914,.374,black)
  for(const [h,d,t] of [[2.852,.501,.093],[2.946,.417,.061],[3.681,.436,.071],[3.774,.535,.054]])
    box(u,y+h,d/2,width+.328,t,d,0x242224)
  for(const s of pair){
    box(u+s*(width/2+.022),y+1.749,.161,.161,3.472,.343,black)
    box(u+s*(width/2+.022),y+.179,.195,.212,.354,.441,iron)
    box(u+s*(width/2+.022),y+2.956,.22,.215,.174,.501,iron)
  }
}
export function zampaSign(w,f,u,y,width){
  blackSign(f,u,y,width)
  // This panel carries the original script above ZAMPA, and the narrow
  // return to the right has its own illuminated oval number.
  surface(f,sample([1723,1333,1939,1313,1942,1379,1724,1397]),u-.029,y+2.981,.366,width-.096,.658)
  f.box(u+1.219,y+3.328,.234,.422,.856,.441,black)
  surface(f,sample([1967,1322,2009,1319,2010,1375,1966,1379]),u+1.221,y+3.094,.459,.392,.461)
  f.box(u,y+2.718,.521,width+.114,.059,.682,0x302f2d,0,.329)
  for(const s of pair){
    f.box(u+s*.977,y+2.742,.507,.034,.047,.697,iron,0,.328)
    const x=u+s*.712
    f.box(x,y+3.936,.453,.026,.039,.591,iron,0,-.155)
    f.column(x,y+3.914,.743,.054,.116,.164,iron,14)
    f.column(x,y+3.831,.743,.097,.097,.012,w.mats.displayLight,16)
  }
  f.box(u,y+2.591,.835,width+.111,.063,.078,black)
  // The original two shelf units have pale side lights and deep black bases.
  for(const side of pair){
    const x=u+side*.761
    for(let k=0;k<4;k++){
      const v=y+.583+k*.448
      f.box(x,v,-.254,.535,.025,.416,bronze)
      for(let j=-1;j<=1;j++){
        const pos=x+j*.157
        f.box(pos,v+.039,-.197,.121,.063,.144,k%2?0xb99d76:0xe8d8bb)
        f.solid(pos,v+.093,-.163,new T.TorusGeometry(.039,.007,6,16).rotateX(-.34),0xc89b5a)
      }
    }
    f.box(x+side*.291,y+1.475,-.131,.016,1.975,.02,w.mats.displayLight)
    f.box(x,y+.289,-.143,.638,.542,.327,black)
  }
}

export function grechCafe(w,f,u,y,width,room){
  room(w,f,u,y,width,2.65,2.91,0x65442d,0x65554b)
  blackSign(f,u,y,width)
  surface(f,sample([2512,1262,3273,1196,3278,1318,2513,1357]),u,y+2.985,.366,width-.162,.681)
  surface(f,sample([2656,1394,3145,1369,3146,1394,2656,1415]),u,y+2.719,.389,width-.98,.125)
  f.box(u,y+2.797,.305,width,.245,.151,black)
  f.box(u,y+3.891,.331,width+.41,.152,.626,0x29282a)
  f.box(u,y+3.94,.647,width+.311,.041,.073,0x4f4e51)
  for(const s of pair){
    f.box(u+s*width*.478,y+3.851,.308,.076,.232,.684,iron)
    f.box(u+s*1.762,y+1.396,-.068,.105,2.742,.152,0x594033)
    f.box(u+s*.781,y+1.396,-.064,.096,2.74,.147,0x594033)
    f.box(u+s*.147,y+1.231,.033,.022,.681,.037,bronze)
    for(const h of [1.017,1.455])f.box(u+s*.147,y+h,.004,.024,.033,.109,bronze)
    f.box(u+s*1.762,y+.196,-.012,1.98,.254,.153,black)
  }
  glass(w,f,u,y+.092,.035,width-.212,2.576)
  surface(f,'cafe',u,y+.129,-2.519,width-.259,2.567)
  f.box(u,y+.548,-1.916,4.832,.952,.661,0x483123)
  f.box(u,y+1.071,-1.889,5.004,.092,.788,0x211e1c)
  for(let j=0;j<12;j++)f.box(u+(j-5.5)*.394,y+.558,-1.578,.024,.928,.042,0x88603a)
  for(let j=0;j<22;j++){
    const x=u+(j-10.5)*.192,h=.183+.021*(j%5),mat=[0x4e5a2c,0x7d3b20,0x2d4836,0x81612b][j%4]
    f.column(x,y+1.12+h/2,-2.116,.054,.053,h,mat)
    f.column(x,y+1.138+h,-2.116,.018,.051,.069,mat)
    f.column(x,y+1.192+h,-2.116,.018,.018,.078,mat)
    f.column(x,y+1.202,-2.116,.056,.056,.091,0xd0b58a)
  }
  for(const s of [-1,0,1]){
    const x=u+s*1.572
    f.column(x,y+2.524,-1.005,.013,.013,.633,iron)
    f.column(x,y+2.23,-1.005,.081,.323,.189,0x4b3426,18)
    f.column(x,y+2.131,-1.005,.308,.307,.022,w.mats.displayLight,20)
    f.column(x,y+.791,-.878,.157,.158,.083,0x844934,16)
    f.column(x,y+.422,-.878,.026,.032,.696,bronze)
    f.column(x,y+.101,-.878,.226,.237,.055,iron,14)
  }
  w.block(...f.at(u,.192),width+.199,.422,f.yaw)
}

export function sideDoors(w,f,shopCase,frame,arch,lettering){
  const {box}=f
  // The panelled no. 11 door sits between the jeweller and the high round
  // head with the orange no. 10 medallion. Its woodwork is photographed.
  const a=3.715,b=f.grade(a)
  box(a,b+1.558,.057,1.722,3.116,.12,0x6d4f39)
  surface(f,sample([2108,1386,2218,1381,2216,1620,2105,1614]),a,b+.062,.125,1.436,2.748)
  frame(f,a,b+.017,.142,1.523,2.836,.115,.263,ivory)
  for(const s of pair){
    box(a+s*.345,b+.339,.148,.629,.61,.047,0x85654b)
    frame(f,a+s*.345,b+.111,.176,.524,.446,.032,.045,0xa27b54)
    f.ball(a+s*.25,b+1.475,.182,.046,.05,.049,iron)
  }
  box(a,b+1.461,.156,.036,2.8,.063,0x8e6e49)
  box(a,b+3.289,.125,1.868,.793,.239,stone)
  frame(f,a,b+3.049,.24,1.362,.477,.071,.105,ivory)
  surface(f,sample([2085,1395,2098,1395,2098,1409,2085,1409]),a-.792,b+2.576,.289,.127,.132)
  w.block(...f.at(a,.145),1.784,.334,f.yaw)

  const n=5.786,y=f.grade(n)
  box(n,y+1.284,.079,1.589,2.557,.171,0x262321)
  f.solid(n,y+2.543,.157,new T.CircleGeometry(1,36,0,Math.PI).scale(.795,.761,1),0x262321)
  surface(f,'fashion',n,y+.123,.172,1.436,2.389)
  glass(w,f,n,y+.12,.209,1.442,2.346)
  arch(f,n,y+2.544,.146,.781,.753,.106,.233,ivory)
  for(const s of pair)box(n+s*.831,y+1.298,.239,.146,2.61,.264,ivory)
  surface(f,sample([2289,1372,2398,1371,2406,1431,2288,1433]),n,y+2.477,.218,1.222,.585)
  surface(f,sample([2300,1241,2365,1236,2362,1310,2295,1311]),n,y+3.317,.218,.479,.471)
  box(n,y+3.876,.185,1.995,.082,.373,ivory)
  w.block(...f.at(n,.162),1.812,.349,f.yaw)

  const p=14.593,g=f.grade(p)
  shopCase(w,f,p,g,3.163,'gold',black,.238,2.79,.149)
  blackSign(f,p,g,3.162)
  lettering(w,f,16,p,g+3.413,.37,5.142,.596)
  lettering(w,f,17,p,g+3.051,.37,3.574,.238)
  box(p,g+2.846,.502,3.237,.064,.669,0xd5c6a4,0,.177)
  for(let k=-8;k<=8;k++){
    const x=p+k*.188
    box(x,g+2.734,.827,.189,.148,.048,0xd7c7a8)
    f.solid(x,g+2.666,.83,new T.CircleGeometry(.094,12,Math.PI,Math.PI),0xd7c7a8)
  }
  for(const x of [p-.993,p+.993]){
    box(x,g+1.43,.269,.876,2.486,.108,iron)
    surface(f,sample([3495,1432,3638,1432,3668,1890,3531,1884]),x,g+.287,.331,.744,2.304)
    for(const s of pair)box(x+s*.389,g+1.404,.369,.02,2.355,.026,w.mats.displayLight)
    glass(w,f,x,g+.263,.396,.852,2.377)
  }
  w.block(...f.at(p,.224),3.437,.481,f.yaw)
}

// Separate batches make the photographed construction state reversible.
// The historic shop meshes stay intact behind it, with no floating triangles
// or transparent scaffolding over the open-front version.
export function installWorks(w,front){
  const group=new T.Group(),layer=new World(group,w.mats),f=front(layer)
  group.name='Republic Street • 8 May 2026'
  const {L,box}=f,c=L/2,y=f.grade(c),cover=0xe4e3df,galvanised=0x777976
  function panel(l,r){
    const n=Math.ceil((r-l)/1.215),span=(r-l)/n
    box((l+r)/2,y+1.94,.79,r-l,4.24,1.529,0xb9b9b6)
    for(let i=0;i<n;i++){
      const x=l+span*(i+.5)
      box(x,y+1.921,1.558,span-.015,4.178,.045,i%2?0xe0dfdb:cover)
      for(const a of pair)for(const h of [.25,1.24,2.43,3.732])
        f.ball(x+a*(span/2-.059),y+h,1.584,.011,.012,.008,galvanised,5)
    }
    for(const s of pair)box(s<0?l:r,y+1.913,.803,.061,4.188,1.55,cover)
    layer.block(...f.at((l+r)/2,.793),r-l,1.598,f.yaw)
  }
  panel(0,.546);panel(3.036,6.972);panel(12.662,L)
  for(const [l,r,closed] of [[.546,3.036,true],[6.972,12.662,false]]){
    const u=(r+l)/2,width=r-l
    box(u,y+2.027,closed?.816:.473,width,4.158,.221,closed?0x807973:0x2f2e2f)
    if(closed)for(let i=0;i<60;i++)box(u,y+.065*i,.936,width,.017,.023,0x5d5953)
    else{
      // Two leaves of the black folding gate, with a pale step beneath.
      box(u,y+.083,.843,width,.18,.755,ivory)
      for(let j=0;j<35;j++){
        const x=l+.078+j*(width-.156)/34
        box(x,y+1.928,.614,.031,3.551,.038,black)
        for(const h of [.611,1.595,2.579])for(const s of pair)box(x,y+h,.636,.018,1.052,.028,iron,s*.315)
      }
      for(const h of [.213,1.148,2.132,3.126,3.721])box(u,y+h,.64,width,.048,.062,black)
    }
    layer.block(...f.at(u,closed?.467:.582),width,closed?.96:1.254,f.yaw)
  }
  box(c,y+4.103,.974,L,.146,2.007,0x7b7976)
  for(let i=0;i<9;i++){
    const x=L*i/8
    f.column(x,y+9,1.798,.029,.029,10.28,galvanised,9)
    for(let r=0;r<6;r++){
      const h=y+4.253+r*1.943
      if(i===0)box(c,h,1.811,L,.046,.055,galvanised)
      f.column(x,h,1.803,.058,.058,.091,iron,8)
      box(x,h+.05,1.109,.046,.041,1.886,galvanised)
    }
    if(i===8)continue
    const u=x+L/16
    for(let j=0;j<4;j++)box(u+(j-1.5)*.508,y+4.408,1.867,.035,.701,.045,galvanised,j%2?.844:-.844)
    if(i%3===0)box(u,y+6.38,1.825,.037,4.395,.054,galvanised,.474*(i%2?1:-1))
  }
  // Shallow cloth folds break up the highlights on each scaffold bay.
  for(let j=0;j<8;j++){
    const width=L/8,mesh=new T.PlaneGeometry(width,9.761,20,28)
    const v=mesh.attributes.position
    for(let k=0;k<v.count;k++){
      const a=v.getX(k)/width+.5,h=v.getY(k)
      v.setZ(k,Math.sin(a*Math.PI)*(.055*Math.sin(a*32+h*.62+j)+.044*Math.cos(a*16+h*4.5)+.053))
    }
    mesh.computeVertexNormals()
    f.solid((j+.5)*width,y+9.529,1.656,mesh,j%2?0xd8dadb:0xdedfe0)
  }
  box(c,y+4.47,1.355,L,.628,.043,0x44413e)
  for(const s of pair)box(c+s*(c-.011),y+9.529,.83,.038,9.761,1.702,cover)
  layer.flush()
  group.visible=false
  w.scene.add(group)
  return {group,set(on){
    if(group.visible===on)return
    group.visible=on
    if(on)w.colliders.push(...layer.colliders)
    else w.colliders=w.colliders.filter(b=>!layer.colliders.includes(b))
  }}
}
