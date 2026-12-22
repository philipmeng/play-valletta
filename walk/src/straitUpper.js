import * as T from 'three'
import {surface,glass,streetFlags} from './storefront.js'
import {sash,arc,pediment,pier,crown} from './merchantsStone.js'
import {rail,timber} from './merchantsShops.js'

// Clockwise control points on long-edge proofs. A photograph of a gallery
// never covers its brackets, returns, translucent glass or the wall below.
const frame=(name,W,H)=>quad=>['sw-'+name,W,H,quad]
const steps=frame('strait',300,455),palace=frame('ferreria',322,431)
const priory=frame('priory',354,475),other=frame('priory-west',398,534)
const crest=frame('crest',358,480),scroll=frame('scroll',533,398),niche=frame('melita',325,435)
const samples={
  shutters:palace([69,177,104,153,109,263,69,259]),
  door:palace([183,166,251,153,250,372,183,345]),
  lunette:palace([170,53,250,35,250,112,170,139]),
  ashlar:steps([18,141,33,149,34,252,18,261]),
  slate:steps([78,162,104,166,104,220,79,233]),
  brass:crest([84,20,223,93,225,187,88,146]),
  stud:crest([126,344,181,350,180,469,125,477]),
  sash:priory([97,153,135,177,135,299,96,293]),
  sash2:other([310,135,355,113,357,254,316,264]),
  check:other([161,344,190,338,191,384,161,388]),
  french:priory([145,95,208,145,208,234,145,196]),
  green:other([188,65,262,9,264,87,188,147]),
  greenLow:other([61,273,125,243,126,336,60,357]),
  shutter:scroll([222,1,252,5,253,85,220,68]),
  mesh:scroll([340,335,373,339,381,398,344,397]),
  hatch:scroll([339,204,365,219,368,271,339,262]),
  open:scroll([312,60,394,101,405,192,322,150]),
  long:scroll([398,103,498,161,506,223,407,185])
}
const stone='stone',pale='light',iron=0x292827,black=0x202423,green=0x1a4437,olive=0x344b3f,brass=0xaf8b4c
const sides=[-1,1]
const signs=[
  ['TRABUXU','#f3dcaa'],['W I N E   B A R','#e5cba0'],['R U M I','#eee2c7'],['ORTYGIA','#d3ae69'],
  ['F O O D   E X P E R I E N C E','#f7e9d1'],['roots','#eee0cd'],['THE VINTAGE COLLECTION','#d5ba8d'],
  ['STRETTO','#fbf6ea'],['TRIQ  ID-DEJQA','#383026'],['201','#262321'],['193','#24211d'],['2','#332c28'],
  ['8','#302b22'],['27','#302b22'],['21','#312520'],['LAW COMMISSION','#332c26'],['GALEPHARMA','#373325'],
  ['SPAR','#fffdf3'],['THE BODY SHOP','#fcfaeb'],['S A V O Y','#47352b'],['EXPRESS','#fffdf3'],
  ['CAFÉ CAPITOLINO','#eedfbe'],['192','#393028'],['R E P U B B L I K A','#29251e']
]
export function nameplate(w,f,i,x,y,d,b,h){
  if(!w.mats.straitLetters){
    const c=document.createElement('canvas')
    c.width=1280;c.height=signs.length*120
    const g=c.getContext('2d')
    g.textAlign='center';g.textBaseline='middle'
    signs.forEach(([label,col],j)=>{
      g.fillStyle=col;g.font=([2,7,8,17,18,20].includes(j)?'bold 99px Arial':'bold 102px Georgia')
      g.fillText(label,640,j*120+61,1250)
    })
    const map=new T.CanvasTexture(c)
    map.anisotropy=8;map.colorSpace=T.SRGBColorSpace
    w.mats.straitLetters=new T.MeshStandardMaterial({map,alphaTest:.31,roughness:.62})
  }
  const plane=new T.PlaneGeometry(b,h),uv=plane.attributes.uv
  // Crop the transparent padding to preserve the painted letter aspect ratio.
  const span=Math.min(.99,(signs[i][0].length+.32)*.064)
  for(let j=0;j<4;j++)uv.setXY(j,.5+(uv.getX(j)-.5)*span,1-(i+.97-.94*uv.getY(j))/signs.length)
  f.solid(x,y,d,plane,w.mats.straitLetters)
}
function number(w,f,x,y,i,b=.265){
  f.box(x,y,.106,b,.201,.066,0xeee3cb)
  nameplate(w,f,i,x,y,.144,b*.91,.149)
}
function grille(f,x,y,b,h,depth=.145){
  const n=Math.ceil(b/.172)
  for(let i=0;i<=n;i++)f.box(x+b*(i/n-.5),y+h/2,depth,.026,h,.028,iron)
  for(let i=0;i<=Math.ceil(h/.24);i++)f.box(x,y+h*i/Math.ceil(h/.24),depth+.009,b,.023,.033,iron)
}
function lamp(f,x,y){
  f.box(x,y+.34,.53,.059,.061,1.03,iron)
  f.box(x,y+.169,.244,.046,.611,.044,iron,0,.797)
  f.box(x,y-.01,.083,.169,.416,.118,iron)
  f.column(x,y-.023,.856,.183,.12,.367,0xe1dcca,4)
  f.column(x,y+.219,.856,.06,.252,.134,iron,4)
  f.column(x,y-.251,.856,.163,.059,.083,iron,4)
  for(const s of sides)for(const t of sides)f.box(x+s*.112,y-.012,.856+t*.108,.018,.424,.018,iron)
}
function pipes(f,x,y,H){
  f.column(x,y+H/2,.155,.05,.056,H,0x726454)
  for(let k=.66;k<H;k+=3.46)f.column(x,y+k,.155,.07,.077,.119,iron)
}
function entrance(f,x,y,b,h,src=samples.stud,arch=false,d=.043){
  const rise=arch?b*.45:0
  f.box(x,y+(h-rise)/2,d-.05,b+.081,h-rise,.124,black)
  surface(f,src,x,y,d+.024,b,h,null,rise)
  for(const s of sides)f.box(x+s*(b/2+.083),y+(h-rise)/2,d+.028,.171,h-rise,.22,stone)
  if(arch)arc(f,x,y+h-rise,d+.04,b,rise,.179,.204,pale)
  else f.box(x,y+h+.072,d+.076,b+.437,.145,.288,pale)
  f.box(x,y+.04,d+.083,b+.369,.118,.339,pale)
}
function weather(f,a,b,base,roof,cuts=[]){
  let start=a
  for(const [u,width] of [...cuts,[b,0]]){
    const end=u-width/2
    if(end>start){
      f.box((start+end)/2,base+.47,.027,end-start,.954,.093,'dark')
      f.box((start+end)/2,base+.94,.068,end-start,.119,.191,pale)
    }
    start=u+width/2
  }
  f.box((a+b)/2,base+4.06,.068,b-a,.119,.191,pale)
  crown(f,a,b,roof)
  pipes(f,b-.22,base,roof-base-.41)
}
function ferreria(w,f,roof){
  crown(f,0,f.L,roof,.6)
  for(let i=0;i<11;i++){
    const x=(i+.5)*f.L/11,y=f.grade(x),door=[1,5,9,10].includes(i)
    if(door){
      entrance(f,x,y+.1,1.41,2.77,samples.door)
      surface(f,samples.lunette,x,y+2.976,.095,1.404,.777,null,.741)
      arc(f,x,y+2.964,.127,1.416,.781,.171,.242,pale)
      for(const s of sides){
        f.box(x+s*.802,y+1.551,.147,.162,2.82,.208,pale)
        f.box(x+s*.802,y+2.86,.198,.285,.26,.251,stone)
        f.ball(x+s*.802,y+2.87,.331,.069,.069,.039,pale)
        f.box(x+s*.094,y+1.464,.12,.044,.217,.081,brass)
      }
    }else{
      entrance(f,x,y+.917,1.48,2.669,samples.shutters,true)
      f.box(x,y+.848,.174,1.9,.193,.405,pale)
    }
    for(let j=0;j<3;j++){
      const sill=roof-14.08+j*4.71
      sash(f,x,sill,1.504,j===2?2.42:2.994,samples.shutters,green)
      if(j!==2)arc(f,x,sill+2.994,.117,1.527,.554,.112,.197,pale)
      if(j===0&&[0,2,4,6,8,10].includes(i)||j===1&&i%3===2)rail(f,x,sill-.09,2.364,1.124,green,.788)
      if(i===0)f.box(f.L/2,sill-.369,.1,f.L,.161,.264,pale)
    }
    if(i%3===0)lamp(f,x+1.39,y+4.643)
  }
  for(const x of [.32,16.61,f.L-.22])pipes(f,x,f.grade(x),roof-f.grade(x))
  f.box(1.03,f.grade(1)+3.178,.173,1.47,.372,.091,pale)
  nameplate(w,f,8,1.03,f.grade(1)+3.178,.226,1.319,.231)
}
// The gallery at 192–193 crosses both doors. The open end, pairs of
// casements and seven massive scrolled stone brackets are separate pieces.
function longGallery(w,f,roof){
  const x=f.L*.476,y=f.grade(x),b=9.72,by=y+8.79
  crown(f,0,f.L,roof,.48)
  for(const [a,b] of [[0,x-1.51],[x+1.51,f.L]]){
    f.box((a+b)/2,y+2.196,.029,b-a,4.394,.136,0xc7b292)
    f.box((a+b)/2,y+4.466,.121,b-a,.193,.318,pale)
  }
  for(const u of [1.49,f.L-1.56]){
    entrance(f,u,y,1.316,3.5,samples.stud,false,.133)
    sash(f,u,y+9.488,1.407,2.146,samples.shutter)
    f.box(u,y+9.227,.138,2.69,.26,.394,stone)
  }
  for(const s of sides){
    const u=x+s*3.249
    sash(f,u,y+1.044,1.047,2.069,samples.mesh,green,.128)
    grille(f,u,y+1.044,1.057,2.069,.211)
    sash(f,u,y+4.838,1.036,1.9,samples.hatch)
    pier(f,x+s*1.658,y,6.317,.442,.303)
  }
  // The archway is recessed into the footprint to the actual back of the fan.
  const bay=f.inset(1.452)
  entrance(bay,x,y+.113,2.47,5.806,other([222,339,286,326,296,532,230,529]),true)
  for(const s of sides)f.box(x+s*1.34,y+2.391,-.677,.195,4.81,1.57,pale)
  arc(f,x,y+4.746,-.58,2.494,1.264,.267,1.962,pale)
  for(let i=0;i<3;i++)f.box(x,y+6.26+i*.134,.184,3.84+i*.245,.145,.539+i*.151,pale)
  number(w,f,x+1.973,y+1.871,10)
  number(w,f,2.439,y+1.926,22)
  const part=b/6
  for(let i=0;i<6;i++){
    const u=x+(i-2.5)*part
    surface(f,i===0?samples.open:samples.long,u,by,1.118,part,2.95)
    if(i)glass(w,f,u,by+1.01,1.128,part-.075,1.774)
    for(let c=0;c<2;c++)f.box(u+(c-1)*part/2,by+1.953,1.152,.059,2.04,.072,green)
    f.box(u,by+.522,1.105,part-.066,.944,.166,olive)
    f.box(u,by+.522,1.191,part-.236,.671,.024,0x365144)
  }
  for(const s of sides){
    const u=x+s*b/2
    f.box(u,by+1.423,.537,.116,2.957,1.133,green)
    f.box(u+s*.065,by+1.884,.58,.019,1.694,.953,'glass')
    f.box(u+s*.092,by+1.884,.58,.046,1.757,.047,green)
  }
  for(let j=0;j<7;j++){
    const u=x+(j-3)*part
    f.box(u,by+.523,1.203,.081,1.088,.077,green)
    for(const [a,k,h,d]of [[.277,.792,.231,1.232],[.542,.61,.467,1.084],[.972,.46,.43,.626],[1.306,.346,.322,.363]])
      f.box(u,by-a,d*.47,k,h,d,stone)
    for(const s of sides)for(const [v,d,r]of [[.681,.812,.337],[1.204,.337,.17]]){
      const disk=new T.CylinderGeometry(r,r,.068,15).rotateZ(Math.PI/2)
      f.solid(u+s*(r*.78),by-v,d,disk,pale)
      f.solid(u+s*(r*.78+.034),by-v,d,new T.TorusGeometry(r*.674,.039,5,14).rotateY(Math.PI/2),stone)
    }
    surface(f,scroll([326,149,354,151,351,202,328,210]),u,by-.893,1.107,.415,.537,
      (s,t)=>.086*Math.sin(s*Math.PI)*Math.sin(t*Math.PI))
  }
  for(const [k,h,m,d]of [[-.092,.214,pale,1.31],[.027,.076,green,1.227],[1.029,.08,green,1.235],
    [2.26,.067,green,1.19],[2.965,.171,green,1.322],[3.132,.105,olive,1.531]])
    f.box(x,by+k,d*.47,b+.278,h,d,m)
}

// Numbers 201 and its neighbours are in the south row. Their order is
// reversed in the local frame. Both photographs share the centre grilles.
function prioryFront(w,f,id,roof){
  const y=f.grade(f.L/2),isEnd=id===1245618288
  const b=f.L/4
  weather(f,0,f.L,y,roof)
  for(let i=0;i<4;i++){
    const x=(i+.5)*b,portal=i===2&&!isEnd
    const gallery=i===0&&!isEnd||isEnd&&i===1
    if(portal){
      entrance(f,x,y+.05,1.644,4.211,priory([153,341,193,346,196,455,158,465]),true)
      for(const s of sides){
        pier(f,x+s*1.018,y,4.37,.223,.143)
        f.box(x+s*.953,y+6.092,.173,.201,3.243,.321,pale)
      }
      f.box(x,y+7.816,.211,2.514,.235,.479,pale)
      surface(f,other([226,301,294,290,295,313,225,329]),x,y+7.612,.461,2.102,.327)
      if(id===1245618287)number(w,f,x+1.283,y+1.75,9)
    }else if(i===1||!gallery&&isEnd){
      entrance(f,x,y+.03,1.177,2.629,i%2?samples.door:samples.stud)
      surface(f,samples.check,x,y+2.947,.093,1.241,.908)
      grille(f,x,y+2.943,1.247,.928)
    }else{
      sash(f,x,y+1.221,1.226,2.673,samples.check)
      grille(f,x,y+1.187,1.264,2.776)
    }
    for(let j=0;j<2;j++){
      const sill=y+4.56+j*4.19
      if(j===0?gallery:portal){
        timber(w,f,x,sill,2.43,3.13,green,j?i===2?samples.green:samples.french:samples.greenLow,4,.899)
      }else{
        sash(f,x,sill,1.451,2.928,i%2?samples.sash:samples.sash2,green)
        rail(f,x,sill-.015,1.493,1.004,iron,portal?.243:.173,portal?.21:.041,false)
        if(j===1)pediment(f,x,sill+3.231,1.824,.24,false,.134)
      }
      // Paired relief garlands between the framed upper windows.
      if(!portal)for(const s of sides)for(let k=0;k<5;k++)
        f.ball(x+s*(.187+.124*k),sill-.406-.079*Math.sin(k*.93),.14,.086,.073,.083,pale,5)
    }
    if(roof-y>14.8)f.box(x,y+13.683,.084,b-.111,.155,.274,stone)
  }
  for(let i=0;i<Math.floor(f.L/.255);i++)f.box((i+.5)*.255,y+4.281,.128,.155,.138,.119,pale)
  if(id===1245618287)streetFlags(w,f,[[4.69,5.99,.725]])
}
const cellar=[[5.29,1.91,1.8,3.24]]
const roots=[[2.235,2.617,1.38,3.144],[5.123,2.196,2.33,3.061],[12.266,3.457,1.91,3.364]]
const galleryArch=L=>[[L*.476,2.734,1.541,6.094]]
export const upperRecesses=[
  [730422134,{edge:1,bays:()=>cellar}],[730422132,{edge:1,bays:()=>roots}],
  [1245618285,{edge:3,bays:galleryArch}],
  [1245618271,{edge:1,bays:()=>[[5.26,3.763,1.54,3.26]]}]
]
function shop(w,f,bay,label,paint,scene){
  const [x,b,d,h]=bay,y=f.grade(x)
  const back=f.inset(d-.08),blackboard=label===0
  back.box(x,y+h*.5,.026,b,h,.09,black)
  surface(back,scene,x,y+.082,.094,b-.079,h-.142)
  for(const s of sides){
    f.box(x+s*(b/2-.06),y+h*.498,-d*.51,.119,h,d,paint)
    f.box(x+s*(b*.5+.126),y+h*.5,.064,.237,h,.268,pale)
    f.box(x+s*(b/2-.063),y+h*.5,.081,.114,h,.191,paint)
    f.box(x+s*b*.256,y+h*.5,-.321,.061,h,.126,paint)
  }
  f.box(x,y+.043,-d*.44,b+.234,.121,d+.354,pale)
  if(blackboard){
    arc(f,x,y+2.267,.051,b-.254,.811,.194,.293,stone)
    f.box(x,y+3.374,.147,2.324,.648,.166,paint)
    nameplate(w,f,0,x,y+3.463,.239,1.846,.313)
    nameplate(w,f,1,x,y+3.216,.239,1.291,.133)
    number(w,f,x+b*.5+.461,y+1.957,11)
    f.box(x+1.674,y+1.563,.128,.574,.837,.148,0x412e22)
    surface(f,'menu',x+1.674,y+1.216,.217,.474,.677)
    for(const s of sides)for(let i=0;i<5;i++)f.box(x+s*.745,y-.072+i*.113,.228,.044,.059,.462,iron)
  }else{
    glass(w,f,x,y+.229,-.192,b-.193,h-.559)
    f.box(x,y+h+.151,.145,b+.425,.626,.312,paint)
    nameplate(w,f,label,x,y+h+(label===3?.222:.151),.312,b*.786,label===3?.316:.451)
    if(label===3){
      nameplate(w,f,4,x,y+h-.015,.313,b*.854,.122)
      number(w,f,x+b*.5+.25,y+2.363,12)
    }
    if(label===6)number(w,f,x+b*.5+.367,y+2.428,13)
    f.box(x,y+h-.364,-.145,b,.111,.237,paint)
    for(let j=0;j<8;j++){
      const u=x+b*(j/8-.432)
      f.column(u,y+1.196,-.728,.088,.074,.378,j%2?green:0x442728)
      f.column(u,y+1.422,-.728,.028,.078,.117,j%2?green:0x442728)
      f.column(u,y+1.539,-.728,.031,.033,.118,brass)
      f.column(u,y+1.17,-.728,.082,.083,.177,j%3?0xc4b493:0x9d6350)
    }
    f.box(x,y+.957,-.743,b-.23,.095,.322,0x684322)
  }
  lamp(f,x-b*.5-.383,y+3.033)
}
export function melitaCorner(w,f,top){
  // The column stands on the corner chamfer, clear of the crossing.
  const x=f.L/2,y=f.grade(x)
  const photo=frame('shrine',484,648)
  // Return the splayed apron into the two original outside walls. The
  // pedestal is lower on the Strait side than along the Melita pavement.
  f.box(x,(top+y-.85)/2,-.472,1.739,top-y+.85,.966,stone)
  for(let i=0;i<7;i++)f.box(x,y-.437+i*.422,-.422,1.84,.405,.949,i===0?pale:stone)
  for(const [h,t,b,d] of [[.12,.233,1.95,1.091],[2.3,.154,1.871,1.081],[2.43,.084,1.921,1.161],
    [5.316,.276,1.896,1.093],[5.516,.127,2.021,1.262],[5.646,.101,2.115,1.452]]){
    f.box(x,y+h,d/2-.918,b,t,d,pale)
  }
  for(const s of sides){
    f.box(x+s*.811,y+3.934,-.201,.197,2.93,.709,pale)
    f.column(x+s*.779,y+4.027,.621,.018,.018,2.423,iron,6)
    f.box(x+s*.775,y+5.178,.329,.036,.052,.582,iron)
    for(let k=0;k<5;k++){
      const H=y+3.375+k*.395
      f.column(x+s*.777,H,.62,.024,.041,.085,brass,8)
      f.ball(x+s*.777,H+.086,.624,.081,.098,.084,0xe4ebde,10)
      f.column(x+s*.777,H+.189,.624,.042,.033,.048,0xa99672,8)
    }
  }
  // Three folded sides of the little canopy and the two chains of lamps.
  f.box(x,y+5.097,.444,1.676,.142,.948,0x59483b)
  for(const s of sides)f.box(x+s*.397,y+5.254,.444,.916,.081,1.021,0x534633,-s*.263)
  for(let i=-6;i<=6;i++){
    const u=x+i*.122,v=y+5.179+.206*(1-Math.abs(i)/6)
    f.solid(u,v,.928,new T.TorusGeometry(.055,.008,4,12),iron)
  }
  // Scrolls and the winged cartouche above the corner are seen in 2017.
  for(const H of [y+7.14,10.9,top]){
    f.box(x,H-.223,-.213,1.875,.235,1.423,stone)
    f.box(x,H-.068,-.199,2.058,.103,1.584,pale)
    f.box(x,H+.033,-.179,2.112,.109,1.666,stone)
  }
  for(const s of sides){
    f.box(x+s*.747,y+8.622,-.211,.233,2.882,.792,pale)
    f.solid(x+s*.552,y+8.064,.227,new T.TorusGeometry(.176,.045,8,18),stone)
  }
  surface(f,photo([178,51,252,39,271,105,156,132]),x,y+7.336,.226,1.525,1.368,
    (u,v)=>.224*Math.sin(Math.PI*u)*Math.sin(Math.PI*v))
  for(const [H,b]of [[8.741,1.74],[8.842,1.86]])f.box(x,y+H,.101,b,.112,.447,pale)
  for(const H of [y+10.92,4.796,8.152,12.472]){
    f.box(x,H,.079,.991,1.603,.206,pale)
    f.box(x,H,.188,.811,1.386,.085,stone)
  }
  f.column(x,y+1.176,.194,.335,.392,2.483,stone,17)
  for(let k=0;k<3;k++)f.column(x,y+2.458+k*.091,.196,.43+k*.069,.42+k*.056,.104,pale,15)
  surface(f,niche([118,197,173,197,172,392,119,404]),x,y+.084,.587,.556,2.292,(s,t)=>.083*Math.sin(Math.PI*s))
  surface(f,niche([98,2,185,0,182,186,102,186]),x,y+2.696,.249,1.134,2.316,
    (s,t)=>.289*Math.sin(Math.PI*s)*Math.sin(Math.PI*t),.414)
  arc(f,x,y+4.551,.281,1.154,.487,.184,.632,pale)
  for(const s of sides)f.box(x+s*.636,y+3.65,.213,.178,1.973,.453,stone)
  for(let i=0;i<11;i++){
    const a=(i/10-.5)*2.82
    f.column(x+.59*Math.sin(a),y+2.807,.19+.56*Math.cos(a),.014,.02,.398,0xe6e1d5,6)
    f.ball(x+.59*Math.sin(a),y+3.027,.19+.56*Math.cos(a),.034,.034,.034,brass)
  }
  f.column(x-.172,y+3.108,.71,.109,.064,.286,green,9)
  for(let j=0;j<18;j++){
    const a=j*2.39
    f.ball(x-.172+.153*Math.cos(a),y+3.295+.083*Math.sin(a*2),.718+.095*Math.sin(a),
      .069,.067,.055,[0x5a623d,0xd7b6ac,0x992f56,0xf3e7cb][j%4],7)
  }
  w.block(...f.at(x,.061),1.834,1.453,f.yaw)
  w.colliders.at(-1).melitaShrine=true
}
function townhouse(w,f,y,roof,count,variant=0,skip=[],names=[]){
  const l=f.L/count
  weather(f,0,f.L,y,roof,skip)
  const storeys=Math.min(5,Math.max(1,Math.floor((roof-y-4.08)/3.72)))
  const height=(roof-y-4.748)/storeys
  for(let i=0;i<count;i++){
    const x=l*(i+.5),key=i+variant,at=f.grade(x),paint=[green,0x6d4136,0x51605a,0x59483d,olive,0x244039][variant%6]
    if(!skip.some(([u,b])=>Math.abs(u-x)<b*.5+.943)){
      if(i===0||key%3===0)entrance(f,x,at+.053,1.32,3.325,key%2?samples.stud:samples.door,key%4===0)
      else{
        const closed=key%2
        sash(f,x,at+.837,1.369,2.226,closed?samples.shutters:samples.check)
        if(!closed)grille(f,x,at+.837,1.372,2.242)
      }
    }
    for(let j=0;j<storeys;j++){
      const sill=y+4.302+j*height,h=Math.min(height-.705,2.778),balcony=(i+variant+j*2)%4
      if(balcony===0&&l>2.507){
        const photo=[samples.french,samples.brass,samples.slate,samples.brass,samples.greenLow,samples.green][variant%6]
        timber(w,f,x,sill,Math.min(l-.36,2.629),h+.237,paint,photo,4,.852)
      }else{
        sash(f,x,sill,1.365,h,(key+j)%2?samples.sash:samples.shutters,paint)
        if(balcony===2)rail(f,x,sill-.02,1.958,.987,variant%2?0x706253:iron,.639,.097)
        if(j===0&&key%3===0)pediment(f,x,sill+h+.276,1.68,.321,variant%3===1,.142)
      }
    }
  }
  for(const [x,label,b] of names){
    f.box(x,f.grade(x)+3.493,.129,b+.212,.422,.141,label===7?black:0xd5c5a3)
    nameplate(w,f,label,x,f.grade(x)+3.483,.211,b,.237)
  }
  if(f.L>8.4)lamp(f,l,f.grade(l)+3.966)
}
function row(w,f,roof,lengths,seed){
  let a=0
  for(const [i,end] of lengths.entries()){
    const b=end||f.L,part=f.slice(a,b)
    townhouse(w,part,part.grade(part.L*.5),roof,Math.round((b-a)/3.265),seed+i)
    a=b
  }
}
export function straitUpper(w,f,id,j,roof){
  if(id===6061482&&j===3)ferreria(w,f,roof)
  else if(id===0&&j===3)row(w,f,roof,[9.64,19.92,0],2)
  else if(id===730422134&&j===1){
    townhouse(w,f,f.grade(8),roof,4,0,cellar)
    shop(w,f,cellar[0],0,0x5d2521,'enoteca')
  }else if(id===730422134&&j===2)row(w,f,roof,[0],3)
  else if(id===730422132&&j===1){
    townhouse(w,f,f.grade(8.8),roof,5,4,roots)
    for(const [i,bay] of roots.entries())shop(w,f,bay,[2,3,5][i],[0x523529,0x263b38,0x473932][i],['cafe','oak','enoteca'][i])
  }else if(id===730422131&&j===2){
    row(w,f,roof,[8.351,17.458,0],1)
    number(w,f,12.353,f.grade(12.3)+1.86,16,1.21)
  }else if(id===730430040&&j===9)row(w,f,roof,[12.402,22.97,33.264,46.38,58.06,0],3)
  else if(id===3&&j===1){
    row(w,f,roof,[8.281,20.812,32.532,0],1)
    number(w,f,17.311,f.grade(17)+1.813,14)
  }else if(id===3&&j===5)row(w,f,roof,[7.792,0],1)
  else if(id>=1245618270&&id<=1245618272&&j===1){
    const vintage=id===1245618271,bays=vintage?[[5.26,3.763,1.54,3.26]]:[]
    townhouse(w,f,f.grade(f.L/2),roof,Math.round(f.L/3.236),id-1245618267,bays,
      id===1245618272?[[2.104,15,1.966]]:[])
    if(vintage)shop(w,f,bays[0],6,0x362621,'mannequins')
  }else if(id>=1245618286&&id<=1245618288&&j===3)prioryFront(w,f,id,roof)
  else if(id===1245618285&&j===3)longGallery(w,f,roof)
  else if(id>=1245618281&&id<=1245618283&&j===3){
    townhouse(w,f,f.grade(f.L/2),roof,Math.round(f.L/3.221),id-1245618279,[],id===1245618283?[[2.16,7,1.984]]:[])
  }else return false
  return true
}
