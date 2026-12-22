import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {surface,glass} from './storefront.js'
import {arc,pediment,crown} from './merchantsStone.js'
import {trim,shopText} from './melitaShops.js'

// Looking at the west wall from the China Cultural Centre. Local u grows
// to the right. Distances stay on the complete e2, even at the lower roof.
// A single cut takes the shop AND the apertures directly above its lintel.
const start=18.20,wing=32.39,lowA=21.25,lowB=26.65
export const melitaParisioCuts=[
  [23.580,1.476,3.242,11.755],
  [26.042,1.092,.872,6.353],
  [28.448,1.253,1.655,7.166],
  [30.853,2.177,.922,5.057],
  [33.793,1.261,.779,2.392],
  [41.684,1.697,2.173,6.182],
  [45.994,1.184,.753,2.637]
]
const [gift,home,palazzo,steel,service,lotto,side]=melitaParisioCuts
const S=[-1,1],pi=Math.PI,stone='stone',fine='light',aged='dark',iron=0x272521,
  oak=0x674831,walnut=0x4b3226,dusk=0x151a1b,brass=0x99805a,ash=0x847664,
  petrol=0x24515e,deep=0x193742,pine=0x17332b,leaf=0x28483b,pearl=0xe8dfcc,
  claret=0x912d34,grey=0x778083,blue=0x304c93,ecru=0xd5c5a6,ink=0x141f25
const sidePhoto=q=>['mp-parisio',1536,2048,q]
const shutL=sidePhoto([631,1180,663,1160,666,1534,631,1541])
const shutR=sidePhoto([676,1153,722,1134,730,1517,680,1526])
const greenDoor=sidePhoto([624,1728,738,1712,744,2039,624,2039])
const attic=sidePhoto([364,374,415,313,410,397,363,453])
const pane=q=>['mc-gallery',1280,956,q]
const panes=[pane([582,245,621,263,619,335,583,319]),pane([708,272,738,284,737,367,707,354]),
  pane([790,303,819,317,819,408,791,390]),pane([853,329,875,338,879,428,852,416])]
function inner(f,[x,b,d],bottom,top,col=stone){
  if(top>bottom)f.box(x,(top+bottom)/2,-d/2,b,top-bottom,d,col)
}
function floor(f,bay,mat=fine){
  const [x,b,d]=bay,y=f.grade(x)
  const v=Math.max(f.grade(x-b/2),f.grade(x+b/2))+.046
  inner(f,bay,y-.27,v,mat)
  f.box(x,v-.074,.057,b+.045,.146,.159,mat)
  return v
}
// The arch soffits are solid. Keep the void inside the curve all the
// way back to the fanlight even when seen from a shop's side.
function head(f,[x,b,d],v,r){
  const p=new T.Shape()
  p.moveTo(-b/2,r+.018)
  for(let k=0;k<=22;k++){
    const a=k*pi/22
    p.lineTo(-b*.5*Math.cos(a),r*Math.sin(a))
  }
  p.lineTo(b/2,r+.018);p.closePath()
  f.solid(x,v,-d,new T.ExtrudeGeometry(p,{depth:d,bevelEnabled:false}),fine)
}
function rim(f,x,y,z,b,h,c,t=.05){
  trim(f,x,y,z,b-t,h-t,t,c,t*.84)
}
function label(f,x,y,z,b,h,s,col='#eee9db',font='bold 1em Arial'){
  shopText(f,x,y,z,b,h,s,col,null,font)
}
function line(f,x,y,b,d,h,col=stone){
  f.box(x,y,d*.427,b,h,d,col)
}
function hood(f,x,y,b,d=.286){
  line(f,x,y-.106,b+.091,d*.56,.165,stone)
  line(f,x,y-.017,b+.171,d*.79,.072,fine)
  line(f,x,y+.059,b+.236,d,.094,stone)
}
function sash(f,x,y,b,h,c,z=.085,n=2,r=0){
  f.bar(x,y+h/2,z-.081,b+.018,h,.081,dusk)
  for(let k=0;k<n;k++){
    const a=x+(k-(n-1)/2)*b/n
    surface(f,panes[(Math.round(x)+k)%4],a,y,z-.031,b/n,h-r)
    rim(f,a,y+(h-r)/2,z+.024,b/n,h-r,c,.053)
    for(const t of [.34,.68])f.bar(a,y+(h-r)*t,z+.046,b/n,.034,.045,c)
  }
  glass(f.w,f,x,y,z+.005,b,h-r)
  if(r){
    arc(f,x,y+h-r,z+.01,b-.1,r-.052,.047,.046,c)
    for(const a of [-.88,0,.88]){
      const u=Math.sin(a)*b*.464,v=Math.cos(a)*r
      f.bar(x+u*.5,y+h-r+v*.5,z+.016,.026,Math.hypot(u,v),.028,c,-Math.atan2(u,v))
    }
  }
}
function shutters(f,x,y,b,h,c=pine,z=.071){
  f.bar(x,y+h/2,z-.058,b+.05,h+.052,.085,dusk)
  for(const s of S){
    const u=x+s*b*.241
    surface(f,s<0?shutL:shutR,u,y,z,b*.475,h)
    rim(f,u,y+h/2,z+.028,b*.473,h,c,.056)
    for(const t of [.333,.667])f.bar(u,y+h*t,z+.041,b*.469,.067,.042,c)
  }
}
function lattice(f,x,y,b,h,z){
  const slope=1.31
  for(let n=-10;n<9;n++){
    const a=n*.183,l=Math.max(0,-a/slope),r=Math.min(b,(h-a)/slope)
    if(r-l<.02)continue
    for(const s of S)
      f.bar(x+s*(l+r-b)/2,y+a+slope*(l+r)/2,z+s*.009,(r-l)*Math.hypot(1,slope),.023,.028,ash,s*Math.atan(slope))
  }
}
function steelLeaf(f,[x,b,d,h]){
  const y=floor(f,steel),v=3.446,z=-d+.139
  const frame=0x928f84,paint=0x576674
  for(const s of S){
    const u=x+s*b*.249
    f.bar(u,y+v*.5,z,b*.5,v,.129,paint)
    f.bar(u,y+v*.5,z+.072,b*.5-.104,v-.142,.017,s<0?0x556571:0x5b6b73)
    for(const t of [.244,.59,.937])f.bar(x+s*(b*.5-.063),y+v*t,z+.103,.096,.072,.07,iron)
    f.box(x+s*(b*.5+.154),y+h/2,.112,.311,h+.415,.269,frame)
    f.box(x+s*(b*.5+.158),y+.349,.143,.33,.746,.33,stone)
  }
  f.column(x-.168,y+1.528,z+.154,.026,.026,.946,ash,8)
  f.bar(x-.286,y+1.102,z+.161,.24,.033,.04,brass)
  f.box(x,y+v,.082,b+.054,.366,.26,frame)
  f.box(x,y+h+.066,.104,b+.594,.418,.282,frame)
  f.bar(x,y+(h+v)*.5,-.183,b,h-v,.143,0x657481)
  glass(f.w,f,x,y+v+.182,-.084,b,h-v-.296)
  // A blocked stone frame above the metal doors, then a short window.
  for(const s of S)f.box(x+s*.624,y+h+.967,.068,.119,1.337,.14,fine)
  hood(f,x,y+h+1.627,1.363,.163)
  sash(f,x,y+h+1.868,1.203,1.245,0x635e52)
  hood(f,x,y+h+1.796,1.328)
}
function leaves(f,bay,y,h,c,photo=false){
  const [x,b,d]=bay,z=-d+.097
  f.bar(x,y+h*.5,z-.044,b,h,.068,dusk)
  if(photo)surface(f,greenDoor,x,y,z+.018,b,h)
  for(const s of S){
    const u=x+s*b*.241
    if(!photo){
      f.bar(u,y+h*.5,z,b*.473,h,.074,c)
      for(const [v,H]of [[.224,.304],[.68,.499]]){
        rim(f,u,y+v*h,z+.038,b*.414,h*H,dusk,.048)
        rim(f,u,y+v*h,z+.072,b*.414-.036,h*H-.033,c,.041)
      }
    }
    f.ball(x+s*.097,y+1.169,z+.116,.031,.031,.048,brass,6)
  }
  rim(f,x,y+h*.5,z+.037,b,h,c,.063)
}
function palaceEntry(f){
  const [x,b,d,h]=palazzo,y=floor(f,palazzo)
  leaves(f,palazzo,y,3.027,ink)
  inner(f,palazzo,y+3.023,y+3.26)
  f.bar(x,y+3.746,-.205,b,.972,.064,dusk)
  lattice(f,x,y+3.257,b,.981,-.076)
  inner(f,palazzo,y+4.238,y+4.712)
  sash(f,x,y+4.71,1.117,h-4.71,0x3b3a32,-.174)
  for(const s of S)f.box(x+s*.592,y+(4.71+h)*.5,-d*.5,.071,h-4.71,d,stone)
  // The slim wall sign is rectangular, the shield and 17 sit over two
  // separate lines of white serif capitals (right panel of VAL 1839).
  const a=x-.962,v=y+1.978
  f.bar(a,v,.108,.53,.855,.19,ink)
  const edge=[[a-.145,v+.271,.209],[a-.137,v+.076,.209],[a,v-.022,.209],[a+.137,v+.076,.209],[a+.145,v+.271,.209],[a-.145,v+.271,.209]]
  annaWire(f,edge,.009,pearl,14)
  label(f,a,v+.144,.222,.155,.149,'17','#f9f7e8','bold 1em Georgia')
  label(f,a,v-.137,.219,.386,.082,'PALAZZO','#f9f7e8','bold 1em Georgia')
  label(f,a,v-.227,.219,.328,.082,'MELITA','#f9f7e8','bold 1em Georgia')
  for(let i=-2;i<=2;i++)f.ball(a+i*.043,v+.333-.013*Math.abs(i),.221,.015,.029,.015,pearl,5)
  for(const [dy,c]of [[3.43,claret],[3.817,pearl]]){
    f.bar(a,dy+y,.115,.232,.264,.226,c)
    f.bar(a,dy+y-.069,.234,.167,.068,.02,iron)
  }
  // Two olive pots stay hard against the wall, clear of the kerb.
  for(const [u,s] of [[x-1.552,.93],[x-1.056,1.05]]){
    f.box(u,y+.155,.225,.347,.441,.369,0x4c443a)
    f.bar(u,y+.39,.225,.391,.047,.407,0x554e42)
    f.column(u,y+.618,.232,.018,.036,.551,oak,7)
    for(let k=0;k<11;k++){
      const angle=k*2.4,r=.142-.008*k,t=u+r*Math.cos(angle)
      const z=.228+s*r*Math.sin(angle),bottom=y+.71+k*.042*s
      f.bar(t,bottom-.11,z,.017,.32,.015,oak,-.13*Math.cos(angle))
      f.ball(t,bottom,z,.104,.119,.088,[0x697454,0x495839,0x747e59,0x5b6945][k%4],5)
    }
  }
}
// A curved slab under the small rail. Straighter and broader on the
// St Paul side of the shop, where the balusters have oval links.
function balcony(f,x,y,b,depth,h,big=false){
  const curve=big?.038:.222
  const at=t=>depth-curve*t*t
  const q=new T.Shape()
  q.moveTo(-b/2,0)
  for(let j=0;j<=14;j++){
    const t=j/7-1
    q.lineTo(t*b/2,-at(t))
  }
  q.lineTo(b/2,0);q.closePath()
  for(const [v,H,m,k]of [[-.238,.083,stone,.921],[-.161,.094,fine,.966],[-.07,.072,stone,1]]){
    const g=new T.ExtrudeGeometry(q,{depth:H,bevelEnabled:false}).rotateX(-pi/2).scale(k,1,k)
    f.solid(x,y+v,.009,g,m)
  }
  const col=big?0x504d48:0x303231,N=big?18:14
  for(let i=0;i<=N;i++){
    const t=2*i/N-1,u=x+t*b*.467,z=at(t)-.032
    f.bar(u,y+h*.493,z,.017,h,.022,col)
    if(i!==N&&big&&i%2===0){
      const mid=x+(t+2/N)*b*.467,Z=at(t+2/N)-.034
      f.solid(mid,y+h*.476,Z,new T.TorusGeometry(.086,.011,4,12).scale(1,1.794,1),col)
    }
    if(!big&&i%2===0)for(const v of [.093,h-.098])
      f.solid(u+.043,y+v,z,new T.TorusGeometry(.045,.009,4,9),col)
  }
  for(const H of [.054,h-.052,h]){
    const pts=Array.from({length:11},(_,i)=>[x+(i/5-1)*b*.467,y+H,at(i/5-1)-.03])
    annaWire(f,pts,H===h?.026:.016,col,13)
    for(const s of S)f.bar(x+s*b*.467,y+H,at(1)*.5,.028,.031,at(1),col)
  }
  if(big)for(const s of S)f.box(x+s*b*.368,y-.368,.213,.174,.344,.42,fine,0,.42)
}
function doorway16(f){
  const [x,b,d,h]=home,y=floor(f,home)
  leaves(f,home,y,2.816,0x46453a)
  f.bar(x,y+3.018,-d+.1,b,.412,.08,0x4a3024)
  inner(f,home,y+3.223,y+3.698)
  head(f,home,y+h-.232,.232)
  sash(f,x,y+3.695,b,h-3.695,0x46453a,-.201,2,.232)
  f.box(x,y+3.273,.056,b+.204,.117,.196,fine)
  label(f,x,y+3.299,.161,.106,.079,'16','#342f2c')
  balcony(f,x,y+3.677,1.423,.469,.911)
}
// A pair of navy shop shutters has opened out against the wall. Each
// leaf doubles as a shallow glazed cabinet with its own merchandise.
function caseLeaf(f,x,y,s,b){
  const u=x+s*b*.767,wide=b*.501
  f.bar(u,y+1.163,.069,wide,2.315,.102,ink)
  for(const H of [.313,1.16,2.171])f.bar(u-s*wide*.439,y+H,.126,.024,.171,.034,0x88353a)
  f.bar(u,y+1.553,.129,.519,1.163,.084,ebony)
  for(const a of S){
    f.bar(u+a*.228,y+1.562,.179,.04,1.143,.193,0x303336)
    f.bar(u,y+1.562+a*.573,.179,.518,.041,.195,iron)
  }
  for(let j=0;j<3;j++){
    const v=y+1.023+j*.351
    f.bar(u,v,.206,.431,.021,.132,ash)
    for(let k=-1;k<=1;k++){
      const H=.095+((k+j+2)%3)*.05,U=u+k*.126
      f.bar(U,v+.013+H*.5,.202,.106,H,.089,[0xd2b665,0x996752,pearl,0x7b9668][(k+4+j)%4])
      f.bar(U,v+.073,.249,.095,.022,.01,k===1?green:claret)
    }
  }
  glass(f.w,f,u,y+1.021,.245,.412,1.071)
  if(s===1){
    f.bar(u,y+1.983,.229,.177,.119,.036,leaf)
    f.bar(u,y+1.983,.252,.083,.029,.012,pearl)
    f.bar(u,y+1.983,.252,.025,.083,.012,pearl)
  }
  rim(f,u,y+.514,.137,.553,.593,0x263136,.039)
  if(s<0){
    f.bar(u,y+.511,.154,.366,.457,.033,0xc69463)
    label(f,u,y+.596,.181,.296,.102,'RAW','#8b2d2d','bold 1em Georgia')
    f.bar(u,y+.433,.182,.313,.166,.021,claret)
    label(f,u,y+.435,.207,.267,.102,'OPEN','#f0dcb9')
  }else{
    // Preserve the narrow pale text block without inventing a quotation.
    for(let i=0;i<10;i++)f.bar(u-.014*(i%3),y+.694-i*.042,.153,.355-.026*(i%3),.012,.009,0xbaaf95)
  }
}
const ebony=0x191919,green=0x336456
function cekcik(f){
  const [x,b,d,h]=gift,y=floor(f,gift),headY=y+2.377,navy=0x121f26
  // The visitor view shows a narrow stone arch, cream squares interspersed
  // with brown, ochre and green, plus a rail of fabric and bags.
  const step=b/5
  for(let i=0;i<5;i++)for(let j=0;j<11;j++){
    const c=(i*7+j*13+i*j*3)%17
    f.bar(x+(i-2)*step,y+.012,-(j+.5)*d/11,step-.003,.021,d/11-.003,
      [0x764936,0xc99447,0x628d79,0x97674e,0x916445][c]??0xe7dec5)
  }
  f.bar(x,y+1.169,-d+.065,b,2.366,.081,0x77503b)
  for(let i=0;i<6;i++){
    const Y=y+.173+i*.32
    f.bar(x,Y,-d+.237,b,.043,.338,oak)
    for(let j=0;j<9;j++){
      const H=.118+(i+j)%3*.043,a=x+(j-4)*.145
      const c=[0xbf7947,0xd2b368,0xa8b4a9,0x903c24,0x70482a,0x734733][(j+i*4)%6]
      f.bar(a,Y+.026+H*.5,-d+.276,.12,H,.098,c)
      f.bar(a,Y+.118,-d+.332,.097,.037,.008,pearl)
    }
  }
  f.bar(x,y+2.337,-d*.52,b,.074,d*.951,0xd4b68a)
  for(const s of S){
    const A=x+s*(b*.5-.154)
    f.bar(A,y+.323,-1.868,.309,.512,2.113,walnut)
    f.bar(A,y+.611,-1.868,.354,.083,2.173,oak)
    f.bar(A,y+1.803,-1.841,.049,.045,2.112,iron)
    for(let k=0;k<9;k++){
      const z=-.922-k*.213,c=[0x38373b,0xc4a378,0xd3c5b9,0xa94731,0x30767c,0x3c3d36][(k+(s>0?1:3))%6]
      const height=s<0?.317:.423+.041*(k%4)
      f.bar(A,y+1.699,z,.026,.214,.038,brass)
      f.bar(A,y+1.566-height*.5,z,s<0?.211:.29,height,.135,c)
      f.bar(A-s*.042,y+1.547-height*.5,z+.074,.088,.115,.016,pearl)
      f.ball(A,y+.75,z,.128,.106,.112,k%2?c:0x564439,6)
    }
  }
  for(const a of [-.371,.371])for(const z of [-.561,-1.638,-2.712])
    f.column(x+a,y+2.262,z,.062,.073,.065,0xffedbd,8)
  for(const s of S)caseLeaf(f,x,y,s,b)
  f.bar(x,headY,.068,b+.176,.059,.271,navy)
  for(const s of S){
    f.bar(x+s*.63,headY+.106,.13,.032,.181,.031,grey)
    f.bar(x+s*.63,headY+.127,.209,.119,.119,.151,grey,0,-.56)
  }
  const v=headY+.521
  f.bar(x,v,.082,1.685,.693,.13,navy)
  rim(f,x,v,.172,1.676,.691,ebony,.053)
  label(f,x,v,.191,.959,.486,'ĊEKĊIK','#ae1f38','bold 1em Arial')
  for(const s of S){
    label(f,x+s*.623,v,.19,.152,.086,'Nº15','#75bcb3')
    for(const z of [-.069,.069])f.bar(x+s*.623,v+z,.19,.144,.009,.012,0x5f9492)
  }
  // Mezzanine ventilator under the projecting green bay.
  inner(f,gift,headY,y+3.424)
  shutters(f,x,y+3.423,1.297,1.566,0x474b3b,-.141)
  for(const s of S)f.box(x+s*.693,y+4.201,-.24,.095,1.565,.499,stone)
  inner(f,gift,y+4.983,y+9.573)
  sash(f,x,y+9.566,1.442,h-9.566,0x65776d,-.211,2)
  f.bar(x,y+h-.466,-.127,b,.086,.079,0x576c66)
}
function gallery(f,x,y,b,h,d,n,paint,shade,variant){
  const apron=h*.279,top=h*.792,sill=y+apron
  f.bar(x,y+h*.5,d*.488,b,h,d*.98,paint)
  for(const [v,t,z,c]of [[.047,.087,.08,shade],[.131,.061,.065,paint],
    [apron,.101,.092,shade],[apron+.081,.045,.119,paint],[top,.078,.068,shade],
    [h-.144,.119,.134,paint],[h-.044,.064,.213,shade]])f.bar(x,y+v,d*.495,b+z,t,d+z,c)
  const count=variant===0?1:3
  for(let i=0;i<count;i++){
    const u=x+b*(i-(count-1)*.5)*.352,w=count===1?b*.887:b*(i===1?.438:.209)
    f.bar(u,y+apron*.541,d+.013,w,apron-.242,.06,shade)
    rim(f,u,y+apron*.541,d+.049,w,apron-.248,paint,.041)
  }
  const W=(b-.115)/n
  if(variant===2){
    // These are the actual five lights of the Melita Street side, not
    // those of the broad, flag-bearing gallery on the Merchants front.
    surface(f,sidePhoto([201,883,331,746,320,910,195,1033]),x,sill+.083,d+.018,b-.108,h-apron-.279)
  }
  for(let j=0;j<n;j++){
    const u=x+W*(j-(n-1)*.5)
    if(variant!==2){
      surface(f,panes[(j+variant)%4],u,sill+.063,d+.02,W-.033,top-apron-.09)
      f.bar(u,y+(top+h-.172)/2,d+.008,W-.02,h-top-.172,.033,variant?0x787873:0x635e52)
    }
    rim(f,u,y+(apron+h-.087)*.5,d+.052,W,h-apron-.248,paint,.046)
    f.bar(u,y+top,d+.052,W,.051,.066,shade)
  }
  for(const s of S){
    const u=x+s*(b/2+.027)
    for(const [a,H,col]of [[apron*.541,apron-.214,paint],[(apron+top)*.5,top-apron-.089,0x55595a],[(top+h-.162)*.5,h-top-.217,0x77726a]]){
      f.bar(u,y+a,d*.499,.043,H,d-.082,col)
      for(const t of S){
        f.bar(u+.029*s,y+a+H*.487*t,d*.494,.06,.061,d-.066,paint)
        f.bar(u+.029*s,y+a,d*.494+t*(d-.141)*.5,.061,H,.071,paint)
      }
    }
  }
  glass(f.w,f,x,sill+.115,d+.052,b-.133,h-apron-.371)
  if(variant===0){
    f.bar(x,y+h+.04,d*.55,b+.37,.061,d+.422,0x746443,0,.068)
    for(let j=0;j<19;j++)f.bar(x+b*1.08*(j/18-.5),y+h+.064,d*.56,.043,.061,d+.41,0x8f7b5d,0,.068)
  }
}
// Curved cheek facing along the street and a turned scroll across it.
// Different radii retain the stout S-shaped palace brackets and the
// plainer three consoles next door without a façade-sized image patch.
function support(f,x,y,d,w,h,volute=false){
  const p=new T.Shape()
  p.moveTo(0,0);p.lineTo(0,-h);p.lineTo(.213*d,-h)
  p.bezierCurveTo(.47*d,-h,.386*d,-.64*h,.631*d,-.597*h)
  p.bezierCurveTo(.919*d,-.537*h,.941*d,-.26*h,.823*d,-.179*h)
  p.lineTo(.908*d,-.103*h);p.lineTo(.931*d,0);p.closePath()
  const g=new T.ExtrudeGeometry(p,{depth:w,curveSegments:5,bevelEnabled:false}).rotateY(-pi/2)
  f.solid(x+w/2,y,.011,g,volute?fine:stone)
  for(const [v,H,W,L]of [[-.086,.169,.121,.987],[-.185,.073,.06,.881]])
    f.box(x,y+v,d*L*.5,w+W,H,d*L,stone)
  if(!volute)return
  for(const s of S){
    const u=x+s*w*.489
    f.solid(u,y-.372*h,.661*d,new T.TorusGeometry(w*.286,.029,5,13).rotateY(pi/2),oldStone)
    const path=[]
    for(let j=0;j<21;j++){
      const a=.33+j*.315,r=.142*(1-j/26)
      path.push([u+.032*s,y-.369*h+r*Math.sin(a),d*.661+r*Math.cos(a)])
    }
    annaWire(f,path,.024,fine,22)
  }
  f.box(x,y-h-.049,.139,w+.054,.124,.326,stone)
  // Keep the weathered stone within the actual projecting face.
  surface(f,sidePhoto([317,1099,359,1089,364,1165,334,1148]),x,y-.496*h,d*.883,w*.873,h*.298)
}
const oldStone='dark'

function slit(f,x,y,b,h,c=0x564e42){
  f.bar(x,y+h/2,.026,b,h,.065,dusk)
  f.bar(x,y+h/2,.061,b-.076,h-.095,.022,c)
  for(const s of S)f.box(x+s*b*.478,y+h/2,.051,.058,h,.122,stone)
  line(f,x,y+h,b+.025,.133,.095,stone)
  line(f,x,y,b+.031,.155,.073,fine)
}
function fixtures(f,x,y){
  // Junction to the palace. The cast pipe becomes a shorter orange
  // drain via an offset, alongside the thinner wires and camera heads.
  const red=0xbe572c,brown=0x735146,z=.158
  f.column(x,y+2.503,z,.069,.069,5.09,red,10)
  f.column(x-.082,y+9.734,z,.071,.071,9.012,brown,10)
  annaWire(f,[[x,y+5,z],[x,y+5.112,z],[x-.082,y+5.231,z],[x-.082,y+5.367,z]],.071,brown,10)
  for(let j=0;j<12;j++){
    const h=.57+j*1.18
    f.column(x-(h>5?.082:0),y+h,z,.092,.091,.067,h>5?brown:grey,9)
  }
  for(const [u,h,b]of [[.182,2.365,.263],[.263,3.37,.226],[.221,4.84,.333],[.213,5.214,.369]]){
    f.bar(x+u,y+h,.154,b,.257,.272,ecru)
    f.bar(x+u,y+h-.052,.297,b*.67,.064,.036,grey)
  }
  for(const [a,h]of [[x+.129,4.008],[x+.454,3.602]]){
    f.bar(a,y+h,.255,.044,.044,.382,grey)
    f.bar(a,y+h-.061,.459,.126,.167,.245,pearl,0,.441)
    f.bar(a,y+h-.12,.566,.102,.128,.029,ink,0,.441)
    f.ball(a,y+h-.117,.583,.027,.027,.036,grey,6)
  }
  for(let i=0;i<3;i++)annaWire(f,[[x+.171,y+2.278,.098],[x+.127+.056*i,y+3.672,.186],
    [x+.067*i,y+5.962,.177],[x+.088,y+7,.161],[x-.063*i,y+8.021,.156],
    [x+.166,y+9,.141],[x+.006,y+12.25,.124],[x+.074,y+14.17,.101]],.009,i?ash:iron,23)
  for(let i=0;i<4;i++){
    const v=i*.034
    annaWire(f,[[start,y+4.257+v,.139],[20.952,y+4.072+v,.231],[21.82,y+3.648+v,.117],
      [22.799,y+3.556+v,.202],[23.776,y+3.453+v,.16],[24.743,y+3.478+v,.189],
      [25.36,y+3.677+2*v,.205]],.012,[iron,ash,grey,walnut][i],19)
    annaWire(f,[[25.406,y+5.178+v,.151],[26.847,y+5.85+v,.097],[27.511,y+5.713+v,.117],
      [27.76,y+4.57+v,.104],[28.94,y+4.436+v,.047],[29.501,y+5.388+v,.209],
      [30.883,y+5.41+v,.284],[32.4,y+5.37+v,.141]],.011,i?ash:iron,24)
  }
}
function neighbours(f,top){
  cekcik(f);doorway16(f);palaceEntry(f);steelLeaf(f,steel)
  const x=gift[0],u=palazzo[0],y=f.grade(x)
  const end=19.928
  // The slice of the next property visible behind No. 15 in VAL 1838.
  // The oval iron links differ from the two bowed Juliet balconies.
  slit(f,end,y+.186,1.26,1.559,0x212822)
  for(let j=-3;j<=3;j++)f.bar(end+j*.143,y+.956,.137,.026,1.506,.028,iron)
  for(const a of [.49,1.281])f.bar(end,y+a,.145,1.139,.025,.031,iron)
  shutters(f,end,y+2.063,1.167,1.648)
  arc(f,end,y+3.697,.085,1.177,.237,.078,.143,stone)
  sash(f,end,y+4.335,1.46,2.58,0x494a3b,.102,2,.228)
  balcony(f,end,y+4.35,2.872,.865,1.018,true)
  for(const k of [-1,0,1])support(f,end+1.179*k,y+8.12,1.077,.256,.947)
  line(f,end,y+8.202,3.046,1.161,.174,fine)
  gallery(f,end,y+8.284,2.952,2.966,.952,4,0x37665d,0x21463c,1)
  for(const s of S)support(f,x+s*.849,y+5.439,.961,.227,.519)
  line(f,x,y+5.494,2.451,1.054,.139,stone)
  gallery(f,x,y+5.562,2.376,2.687,.914,3,0x233e34,0x1c2d26,0)
  balcony(f,u,y+4.757,1.56,.673,.984)
  for(const s of S){
    const a=u+s*.711
    annaWire(f,[[a,y+4.91,.409],[a,y+5.786,.788],[a,y+7.623,1.656]],.024,grey,5)
    annaWire(f,[[a,y+5.646,.163],[a,y+5.736,.73],[a,y+5.736,1.223]],.027,iron,5)
  }
  for(const k of [-1,0,1])support(f,u+k*1.408,y+7.975,1.067,.295,.997)
  line(f,u,y+8.034,3.392,1.109,.134,fine)
  line(f,u,y+8.13,3.512,1.202,.089,stone)
  gallery(f,u,y+8.168,3.388,3.037,1.024,5,petrol,deep,1)
  // High up, a sequence of narrow recessed lights in the set-back
  // storeys. Leave the low, stained parapet plain across the shop.
  for(const a of [19.537,20.698,27.382,28.954,30.908]){
    slit(f,a,y+12.145,.747,1.871,0x747366)
    slit(f,a,y+14.316,.747,.59,0x6f6350)
    slit(f,a,y+16.214,.747,1.999,0x827c69)
  }
  for(const a of [21.757,22.799,24.813,25.515,26.103,26.975,27.644,28.526,29.668,30.277,31.226,31.852])
    f.bar(a,17.558+.041*Math.sin(a*16),.031,.142,.168,.082,0x5e5243)
  for(const [a,b,z]of [[start,lowA,top],[lowA,lowB,18.30],[lowB,wing,top]]){
    line(f,(a+b)*.5,z-.111,b-a,.203,.193,stone)
    line(f,(a+b)*.5,z-.014,b-a,.259,.069,fine)
  }
  fixtures(f,32.277,y)
}
function lottery(f,level){
  const [x,b,d,h]=lotto,y=floor(f,lotto)
  // Low, separate counter below the opening. Current blue sign from
  // VAL 1840. The older Maltco board is excluded from the projection.
  f.bar(x,y+1.145,-d+.139,b,2.299,.136,walnut)
  f.bar(x,y+1.236,-d+.226,b-.151,1.626,.067,0xcab99a)
  for(let k=-2;k<=2;k++){
    const u=x+k*.269
    for(let j=0;j<=3;j++){
      f.bar(u,y+1.114+j*.211,-d+.277,.235,.178,.028,[0x2f5990,0xe9e2bf,0xc4513f][(k+j+3)%3])
      f.bar(u,y+1.12+j*.211,-d+.295,.174,.047,.011,pearl)
    }
  }
  f.bar(x,y+.443,-1.663,b,.887,.412,0x25375f)
  f.bar(x,y+.907,-1.669,b,.086,.515,0xb0a18e)
  f.bar(x,y+2.097,-1.683,b,.068,.117,0xffedb4)
  inner(f,lotto,y+2.18,y+2.68)
  f.bar(x,y+2.396,.112,b+.123,.706,.214,blue)
  rim(f,x,y+2.396,.23,b+.117,.694,0x394878,.025)
  label(f,x,y+2.521,.241,1.072,.233,'National')
  label(f,x,y+2.266,.241,.959,.242,'Lottery')
  const r=.769
  head(f,lotto,y+h-r,r)
  sash(f,x,y+2.67,b,h-2.67,0x28322e,-.379,2,r)
  for(let n=0;n<4;n++)f.bar(x+(n-1.5)*b/4,y+3.962,-.292,.019,2.362,.038,ink)
  for(let k=0;k<=12;k++)f.bar(x+b*(k/12-.5),y+3.246,.056,.026,1.117,.029,iron)
  for(const H of [2.759,3.744,3.818])f.bar(x,y+H,.081,b+.024,.042,.071,iron)
  arc(f,x,y+h-r,.053,b,r,.093,.151,fine)
  const bearing=level-.543
  for(const s of S){
    const a=x+s*1.146
    f.box(a,y+4.34,.104,.455,3.702,.217,fine)
    for(const t of S)f.box(a+t*.207,y+4.353,.148,.073,3.726,.166,stone)
    for(const v of [2.613,5.945,6.087,6.399])line(f,a,y+v,.613,.382,.114)
    for(const v of [5.945,6.087])line(f,a+s*.232,y+v,.415,.36,.117,fine)
  }
  for(const [H,B,D]of [[6.004,2.711,.211],[6.145,2.871,.263],[6.444,3.135,.427],[6.573,3.247,.509]])
    line(f,x,y+H,B,D,.13,H===6.145?fine:stone)
  f.box(x,y+h+.04,.139,.21,.503,.312,fine)
  for(const a of [-1,0,1])support(f,x+a*1.403,bearing,1.364,.403,bearing-(y+6.67),true)
  for(const [H,B,D]of [[.031,3.696,1.313],[.158,3.848,1.413],[.272,4.017,1.49]])
    line(f,x,bearing+H,B,D,.135,H===.158?fine:stone)
  const galleryY=bearing+.342
  gallery(f,x,galleryY,3.851,3.328,1.226,5,0x19362e,0x102622,2)
  pediment(f,x,galleryY+3.754,3.002,.628,false,.28)
  for(const s of S){
    const a=x+s*2.068
    f.bar(a,galleryY+1.208,.549,.271,.068,.141,iron)
    f.bar(a,galleryY+1.243,.673,.193,.257,.103,grey,0,.32)
    f.bar(a,galleryY+1.217,.727,.171,.216,.031,pearl,0,.32)
  }
}
function palace(f,top){
  // The four long string courses meet the seven-axis Merchants facade
  // at the same absolute height, even when the kerb levels are different.
  const level=f.w.ground(223.615,118)+7.76,m=(wing+f.L)*.5,v=f.grade(lotto[0])
  crown(f,wing,f.L,top,.588)
  for(const h of [level-.53,level-.34,level+4.73,level+4.89])
    f.box(m,h,.11,f.L-wing,.117,.277,fine)
  lottery(f,level)
  for(const bay of [service,side]){
    const y=floor(f,bay)
    leaves(f,bay,y,bay[3]-.039,pine,true)
    line(f,bay[0],y+bay[3],bay[1]+.201,.152,.113)
  }
  for(const x of [37.487,49.749])shutters(f,x,v+.238,1.261,1.986,0x364439)
  shutters(f,39.527,v+.173,.724,1.588)
  shutters(f,43.784,v+.198,.711,1.597)
  for(const x of [service[0],37.487,lotto[0],side[0],49.749]){
    if(x!==lotto[0]){
      const g=v+3.018,H=3.231,b=1.443
      shutters(f,x,g,b,H,pine)
      hood(f,x,g-.044,b+.239,.362)
      for(const s of S){
        f.box(x+s*(b/2+.124),g+H*.5,.067,.228,H+.128,.163,stone)
        f.box(x+s*(b/2+.056),g+H*.5,.128,.09,H+.127,.107,fine)
      }
      line(f,x,g+H+.132,b+.44,.237,.123)
      pediment(f,x,g+H+.673,b+.879,.579,false,.196)
      const upper=level+.136
      shutters(f,x,upper,1.695,3.38,pine)
      for(const s of S){
        const a=x+s*.996
        f.box(a,upper+1.786,.075,.259,3.712,.19,fine)
        f.box(a+s*.138,upper+1.897,.054,.08,3.816,.182,stone)
        for(const H of [3.075,3.172,3.686])line(f,a+s*.072,upper+H,.353,.27,.067)
        for(const k of [-1,0,1])f.box(a+s*.072+k*.079,upper+3.401,.162,.036,.357,.078,stone)
      }
      line(f,x,upper-.063,2.493,.286,.117,fine)
      hood(f,x,upper+3.754,2.484,.45)
    }
    const y=top-3.28
    f.bar(x,y+.682,.016,1.273,1.376,.042,dusk)
    surface(f,attic,x,y,.047,1.236,1.324)
    rim(f,x,y+.655,.092,1.253,1.331,0x3b443b,.049)
    f.bar(x,y+.718,.129,1.245,.044,.064,iron)
    arc(f,x,y+1.31,.127,1.597,.36,.111,.26,fine)
    for(const s of S){
      f.box(x+s*.722,y+.651,.089,.167,1.318,.191,fine)
      support(f,x+s*.683,y-.139,.336,.152,.28)
    }
    hood(f,x,y-.036,1.758,.359)
  }
  for(const a of [35.614,47.889]){
    f.solid(a,v+6.433,.034,new T.CircleGeometry(.517,24),a<40?0x312b28:0xbaaa8f)
    for(const [r,t,z]of [[.574,.088,.036],[.545,.057,.119]])
      f.solid(a,v+6.433,z,new T.TorusGeometry(r,t,6,28),fine)
    slit(f,a,level+1.05,.42,.493,0x45423c)
    for(const H of [1.201,1.381])f.bar(a,level+H,.14,.384,.016,.028,iron)
    f.bar(a,level+1.271,.137,.027,.45,.033,iron)
  }
  for(const [x,y]of [[35.208,3.294],[35.957,3.294],[33.789,7.711],[35.724,7.706]]){
    const h=y>6?.229:.519
    f.bar(x,v+y,.069,.329,h,.103,0x282d2c)
    for(let j=0;j<7;j++)f.bar(x,v+y+h*(j-3)*.131,.129,.312,.029,.037,0x585c58)
  }
  const x=lotto[0]
  for(const s of S)for(const h of [2.07,5.374]){
    const a=x+s*2.041
    f.bar(a,v+h,.119,.274,.17,.226,pearl)
    f.bar(a,v+h,.234,.131,.045,.018,h>5?grey:claret)
  }
  for(let n=0;n<3;n++){
    const y=level-.677+n*.049
    annaWire(f,[[32.385,y+.124,.203],[34.012,y,.219],[38.067,y-.087,.16],[39.81,y,.211],
      [40.362,y-.371,1.228],[42.082,y-.526,1.194],[43.201,y-.402,1.206],[43.668,y-.032,.237],
      [47.817,y-.208,.143],[51.632,y-.296,.164]],.014,n?ash:iron,41)
  }
  annaWire(f,[[32.462,v+6.722,.121],[34.633,v+6.618,.189],[35.26,v+5.979,.157],
    [35.955,v+5.929,.167],[36.63,v+6.532,.191],[38.322,v+6.431,.177],
    [38.686,v+5.518,.151],[39.683,v+5.404,.217]],.019,iron,22)
}
export function melitaParisio(w,face,top=23.7082){
  const f=annaFrame(w,face)
  neighbours(f,top)
  palace(f,top)
  f.finish()
  return true
}
