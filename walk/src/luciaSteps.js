import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaRail,annaPipe,annaWire} from './annaStreet.js'
import {gallery} from './christopher.js'
import {arc,crown,pediment} from './merchantsStone.js'
import {surface,glass} from './storefront.js'

// Local u increases downhill on the east and uphill on the west.
// The west upper edge is the exposed side of streetWalls[6].
const west=342702020,east=342702011,lower=1224769989
const cutWest=1224769984,cutEast=1224770018,adjoining=342702009,harbour=342702014
const S=[-1,1],stone='stone',pale='light',aged='dark',iron=0x232527,coal=0x17191a
const green=0x244b41,blue=0x2a5476,sky=0x42677f,grey=0x737b7b,ochre=0xd2a745
const red=0x913037,mustard=0xe9ab30,wood=0x674334,walnut=0x482c20,ivory=0xe7ddc6,gold=0xb08742
const flight=q=>['ls-flight',726,484,q],uphill=q=>['ls-return',726,484,q]
const wall=q=>['ls-front',600,926,q],lucy=q=>['ls-lucy',500,750,q]
const plans=new Map([
  [west+'-2',[[3.03,1.299,.455,2.88],[6.35,1.43,.632,3.17],[10.17,1.28,.42,2.75],
    [13.82,1.232,.483,2.824],[17.443,2.05,.554,3.141],[20.949,2.243,2.24,3.147],
    [23.908,1.712,.548,3.018]]],
  [east+'-0',[[2.05,2.614,.598,3.221],[5.969,2.692,.608,3.032],[8.61,1.148,.472,2.961],
    [11.392,1.527,.58,2.726],[14.956,1.255,.479,2.851],[18.711,1.242,.411,2.619],
    [23.35,1.507,.491,2.868],[28.004,1.19,.478,2.748],[32.617,1.389,.404,2.533],
    [36.08,1.062,.528,2.718],[39.992,1.402,.49,2.94],[44.935,1.215,.517,2.674]]],
  [lower+'-3',[[3.126,1.812,.388,2.976],[7.358,1.05,.475,2.46],[12.489,1.742,.639,3.137],
    [19.454,1.16,.426,2.783]]],
  [cutWest+'-2',[[2.316,1.17,.434,2.907],[6.18,1.41,.48,2.86],[10.11,1.19,.439,2.682]]],
  [cutEast+'-0',[[3.896,1.45,.42,2.783],[7.06,1.096,.369,2.647],[11.31,1.268,.518,2.753]]],
  [cutEast+'-3',[[2.152,1.255,.484,2.936],[5.624,1.788,.554,3.22],[8.882,1.375,.528,3.178],
    [12.351,1.349,.553,3.156],[16.105,1.56,.672,3.08],[20.142,1.186,.441,2.818]]],
  [adjoining+'-3',[[2.102,1.798,.506,3.054],[5.456,1.22,.417,2.815],[9.03,1.675,.57,3.172],
    [12.527,1.213,.429,2.786]]],
  [harbour+'-0',[]]
])
for(const [key,cuts]of plans)plans.set(key,cuts.map(([centre,width,depth,height])=>({centre,width,depth,height})))
export function luciaCuts(id,edge){return plans.get(id+'-'+edge)}

const art={
  green:[0,0,1024,256],pizzeria:[0,256,1024,96],canopy:[0,352,1024,96],
  red:[0,448,1024,112],arch:[0,560,1024,92],name:[0,652,1024,154],
  menu:[0,806,260,426],beer:[260,806,190,370],round:[450,806,270,270],pizza:[720,806,304,352],
  arms:[0,1232,400,460],cross:[400,1232,300,344],banner:[700,1232,300,344],
  house:[0,1692,256,178],street:[256,1692,708,182]
}
function signs(w){
  if(w.mats.luciaPaint)return
  const c=document.createElement('canvas');c.width=1024;c.height=2048
  const k=c.getContext('2d')
  function panel(key,bg){
    const [x,y,b,h]=art[key]
    k.setTransform(1,0,0,1,x,y);k.fillStyle=bg;k.fillRect(0,0,b,h)
    k.textAlign='center';k.textBaseline='middle'
  }
  function row(s,x,y,b,font,col){k.font=font;k.fillStyle=col;k.fillText(s,x,y,b)}
  function rim(x,y,b,h,c,l){k.lineWidth=l;k.strokeStyle=c;k.strokeRect(x,y,b,h)}
  const wheat='#f7e6b8',pink='#892332',bright='#ffe9b4',bottle='#294737'
  panel('green',bottle);rim(7,7,1010,242,'#ad884b',6);rim(16,16,992,224,wheat,1.6)
  k.save();k.translate(512,108);k.scale(.59,1)
  row('SAN PAOLO NAUFRAGO',0,0,1615,'bold 174px Arial',wheat);k.restore()
  row('II      W I N E    &    S P I R I T S      II',512,212,904,'bold 45px Arial',wheat)
  panel('pizzeria','#364a3c');panel('canopy','#a2815e')
  for(const [key,col] of [['pizzeria',wheat],['canopy','#44332a']]){
    const [x,y]=art[key];k.setTransform(1,0,0,1,x,y)
    row('San Paolo Naufrago Pizzeria',512,49,939,'bold 66px Arial',col)
  }
  panel('red','#9e3335');rim(12,12,1000,88,'#e9b28d',4)
  row('P I Z Z E R I A',512,59,704,'bold 78px Georgia',bright)
  panel('arch','#f7ead7');row('P I Z Z E R I A',512,49,810,'bold 76px Georgia','#431f17')
  panel('name','#fff8e4');rim(6,6,1012,142,'#302e2c',5)
  row('TRIQ   SANTA   LUĊIJA',512,47,900,'bold 68px Georgia','#252530')
  row('ST.   LUCIA   STREET',512,113,799,'54px Georgia','#252530')
  panel('menu','#272120');rim(8,7,244,412,wheat,5)
  row('San Paolo',130,46,220,'italic bold 41px Georgia',wheat)
  for(const [i,t] of ['PIZZA','PASTA','VINI'].entries()){
    row(t,130,105+i*103,202,'bold 26px Georgia','#deae5c')
    for(let j=0;j<4;j++){k.fillStyle='#f9e9c4';k.fillRect(34,128+j*12+i*103,98+(j*13+i*9)%49,3);k.fillRect(201,128+j*12+i*103,18,3)}
  }
  panel('beer','#f2eee3');k.fillStyle='#a21424';k.beginPath()
  for(let i=0;i<16;i++){const t=i*Math.PI/8,r=i%2?23:i%4?58:89;k.lineTo(95+Math.sin(t)*r,161+Math.cos(t)*r)}k.fill()
  row('STELLA  ARTOIS',95,337,172,'bold 22px Georgia','#211d19')
  panel('round','#2c241e');row('San Paolo',135,114,245,'italic 46px Georgia',wheat);row('NAUFRAGO',135,167,242,'bold 31px Georgia',wheat)
  panel('pizza','#462d22');row('Pizza',152,41,230,'italic 49px Georgia',bright)
  function disc(x,y,r,c){k.fillStyle=c;k.beginPath();k.arc(x,y,r,0,Math.PI*2);k.fill()}
  disc(151,202,130,'#e6aa5f');disc(151,202,114,'#b74c26')
  for(let i=0;i<88;i++){const r=Math.sqrt(i/88)*103;disc(151+r*Math.sin(i*2.394),202+r*Math.cos(i*2.394),6+(i*17%13),['#ab331e','#ffffcb','#508630','#eda031','#e7c48c'][i%5])}
  panel('arms','#8c1932');row('♛',200,66,218,'bold 130px Georgia','#ecc852')
  // The gold lion and battlement crown on the pennant above the tables.
  k.fillStyle='#e6bc4b';k.beginPath()
  for(const [x,y]of [[123,129],[138,109],[182,110],[205,126],[219,156],[216,172],[258,220],[251,258],[218,279],[246,307],[210,307],[199,272],[228,241],[193,242],[144,298],[96,298],[116,276],[139,272],[168,228],[185,208],[153,202],[123,188],[98,191],[92,177],[112,164],[161,176],[151,155],[131,146],[112,154],[109,133]])k.lineTo(x,y)
  k.fill();k.lineWidth=13;k.strokeStyle='#e6bc4b';k.beginPath();k.moveTo(243,239);k.bezierCurveTo(351,205,240,171,295,125);k.stroke()
  row('VALLETTA',200,358,329,'bold 53px Georgia','#f3d27d')
  row('Città Umilissima',200,409,314,'italic 32px Georgia',wheat)
  for(const type of ['cross','banner']){
    panel(type,'#ab2433');k.fillStyle='#fff4db'
    if(type==='cross'){
      for(let i=0;i<4;i++){k.save();k.translate(150,172);k.rotate(i*Math.PI/2);k.beginPath();k.moveTo(0,0);k.lineTo(-58,-134);k.lineTo(0,-99);k.lineTo(58,-134);k.closePath();k.fill();k.restore()}
    }else{k.fillRect(123,0,54,344);k.fillRect(0,114,300,52)}
  }
  panel('house','#e6dec8');rim(7,7,242,164,'#2f4343',7);row('11',128,94,187,'bold 143px Georgia','#244143')
  panel('street','#e7dfd0');rim(5,5,698,172,'#444444',4)
  row('TRIQ SANT’ URSOLA',354,61,633,'bold 54px Georgia','#353030')
  row('ST. URSULA STREET',354,131,569,'43px Georgia','#353030')
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
  w.mats.luciaPaint=new T.MeshStandardMaterial({map:tex,side:T.DoubleSide,roughness:.71,emissiveMap:tex,emissive:0xffecc5,emissiveIntensity:.12})
  w.mats.luciaPaint.name='St Lucia · hand-painted boards'
  w.mats.luciaBulb=new T.MeshBasicMaterial({name:'St Lucia · festoon glow',color:0xffe2a0})
}
function print(f,key,u,y,d,b,h,angle=0,circle=false){
  const [x,t,W,H]=art[key],g=circle?new T.CircleGeometry(b/2,20):new T.PlaneGeometry(b,h),uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(x+2+uv.getX(i)*(W-4))/1024,1-(t+2+(1-uv.getY(i))*(H-4))/2048)
  f.solid(u,y,d,g.rotateY(angle),'luciaPaint')
}
function trim(f,x,y,b,h,col,d=.182){
  for(const s of S){
    f.bar(x+s*(b-.049)/2,y,d,.059,h,.066,col)
    f.bar(x,y+s*(h-.05)/2,d,b,.059,.066,col)
  }
}
function opening(f,x,y,b,h,c,style=0){
  f.box(x,y+h/2,.071,b+.17,h+.137,.114,0x504534)
  f.box(x,y+h/2,.127,b,h,.053,c)
  if(style===2){
    for(let k=1;k<16;k++)f.bar(x,y+h*k/16,.181,b-.133,.057,.055,c,0,.512)
  }else{
    f.box(x,y+h/2,.154,b-.101,h-.118,.029,0x324044)
    glass(f.w,f,x,y+.04,.18,b-.1,h-.094)
    for(let k=1;k<4;k++)f.bar(x,y+h*k/4,.187,b,.039,.038,c)
  }
  f.bar(x,y+h/2,.203,.041,h,.039,c)
  trim(f,x,y+h/2,b,h,c)
  for(const s of S){
    f.box(x+s*(b+.114)/2,y+h/2,.091,.124,h+.13,.158,stone)
    if(style===1){
      const a=x+s*(b*.758+.073)
      f.bar(a,y+h/2,.157,b*.479,h,.073,c)
      for(let j=1;j<15;j++)f.bar(a,y+h*j/15,.203,b*.37,.058,.041,c,0,.416)
    }
  }
  f.box(x,y-.063,.143,b+.334,.133,.288,pale)
  f.box(x,y+h+.075,.112,b+.329,.168,.212,stone)
}
function door(f,a,c,rise=0){
  const y=annaDoor(f,a,c,rise)
  f.box(a.centre,y-.112,.052,a.width+.085,.358,.165,aged)
  return y
}
function closed(f,a,c){
  const {centre:x,width:b,height:h}=a,y=door(f,a,c,.493)
  for(const side of S){
    const u=x+side*b*.244
    for(const p of [.25,.719])f.bar(u,y+(h-.5)*p,-a.depth+.182,b*.47,.047,.049,iron)
  }
  return y
}
function canopy(f,u,y,b,d,col,key){
  const h=.288
  f.box(u,y+h/2,d*.5,b,.069,Math.hypot(d,h),col,0,Math.atan2(h,d))
  f.box(u,y-.112,d,b,.237,.048,col)
  if(key)print(f,key,u,y-.109,d+.029,b-.084,.208)
  const n=Math.round(b/.22)
  for(let i=0;i<n;i++)f.solid(u+(i+.5-n*.5)*b/n,y-.225,d+.002,new T.CircleGeometry(b/n*.5,7,Math.PI,Math.PI).scale(1,.571,1),col)
  for(const s of S)f.bar(u+s*(b/2-.057),y-.101,d/2,.029,.036,d*1.056,iron,0,-.303)
}
function counter(f,a,c,deep){
  const {centre:x,width:b,height:h,depth:d}=a,y=f.grade(x),back=-d+.053
  f.box(x,y+.016,-d/2,b,.106,d+.126,'paving')
  f.box(x,y+h/2,back,b,h,.103,walnut)
  f.box(x,y+h-.068,-d/2,b,.102,d,wood)
  for(const s of S){
    f.box(x+s*(b/2-.018),y+h/2,-d/2,.072,h,d,deep?0xc99f6e:ivory)
    f.box(x+s*(b/2+.042),y+h/2,.126,.158,h,.291,c)
    f.box(x+s*(b/2+.049),y+.412,.194,.215,.824,.298,c)
  }
  f.box(x,y+.498,deep?-.722:-.159,b-.178,.944,deep?.558:.175,c)
  f.box(x,y+1.017,deep?-.711:-.169,b-.117,.085,deep?.661:.274,wood)
  for(let j=0;j<3;j++){
    const h1=y+1.132+j*.458
    f.box(x,h1,back+.14,b-.11,.063,.193,0xa07449)
    for(let i=0;i<9;i++){
      const u=x+(i-4)*b*.088,t=.169+((i*11+j*7)%7)*.019
      const hue=[0x38412b,0x473939,0xb8823f,0x425647,0x876439][(i+2*j)%5]
      f.column(u,h1+t/2+.026,back+.153,.044,.051,t,hue,6)
      f.column(u,h1+t+.063,back+.153,.021,.027,.103,hue,6)
      f.bar(u,h1+t*.5,back+.201,.063,.078,.015,i%3?ivory:red)
    }
    f.bar(x,h1+.029,back+.212,b-.263,.016,.024,0xffcf81)
  }
  f.box(x,y+h+.117,.092,b+.323,.258,.27,c)
  for(const s of S)f.ball(x+s*b*.282,y+h-.215,-d*.61,.084,.079,.082,'luciaBulb')
  return y
}
function pizzeria(f,A){
  const a=A[5],x=a.centre,b=a.width
  const y=counter(f,a,walnut,true)
  f.box(x,y+3.543,.178,b+.667,.734,.224,wood)
  print(f,'green',x,y+3.543,.297,b+.585,.669)
  canopy(f,x,y+2.804,b+.283,.824,0x354838,'pizzeria')
  for(const s of S){
    const u=x+s*(b/2-.202)
    f.box(u,y+1.365,.072,.476,2.696,.189,walnut)
    for(let j=0;j<3;j++)print(f,j===2&&s>0?'pizza':'menu',u,y+.77+.707*j,.173,.413,.579)
    f.bar(u,y+1.086,.211,.482,.062,.305,wood)
  }
  print(f,'house',x+b/2+.283,y+2.417,.165,.193,.134)
  f.box(x-.388,y+.524,-.118,.62,.99,.251,wood)
  f.box(x-.388,y+1.026,-.133,.798,.075,.362,walnut)
  f.box(x-.355,y+1.165,-.128,.37,.214,.18,0xc19152)
  for(let j=0;j<6;j++)f.bar(x-.5+j*.062,y+1.254,-.103,.029,.249,.042,ivory,0,.182)
  const U=x-1.396
  f.bar(U,y+3.971,.46,.047,.042,.873,iron)
  f.box(U,y+3.327,.586,.07,1.18,.62,ivory)
  for(const s of S)print(f,'beer',U+s*.039,y+3.33,.586,.604,1.155,s*Math.PI/2)
  const gate=closed(f,A[4],mustard)
  canopy(f,A[4].centre,gate+3.101,2.47,1.04,0x65697b)
  // The little vent is inset in the yellow arched door.
  const ax=A[4].centre-.388
  f.bar(ax,gate+1.785,-A[4].depth+.226,.37,.51,.052,iron)
  for(const s of S)f.bar(ax+.071*s,gate+1.785,-A[4].depth+.253,.023,.509,.023,mustard)
  const v=A[6],t=door(f,v,blue)
  f.box(v.centre,t+2.959,.146,v.width+.229,.251,.329,blue)
  for(const s of S){
    f.bar(v.centre+s*.431,t+1.51,.065,.719,2.52,.073,blue)
    trim(f,v.centre+s*.431,t+1.51,.632,2.388,slateBlue)
  }
  glass(f.w,f,v.centre,t+.341,.117,v.width-.13,2.395)
}
const slateBlue=0x374855

// Upper courses follow the individual buildings, rather than the
// diagonal line of the stairs. Several west bays are blind friary walls.
function westSide(f,A,top){
  pizzeria(f,A)
  for(let i=0;i<4;i++)closed(f,A[i],[slateBlue,green,wood,0x565640][i])
  const y=f.grade(13.82)
  f.bar(14.391,y+3.664,.6,.074,.069,1.24,iron)
  for(const s of S)print(f,'round',14.39+s*.015,y+3.219,.903,.755,.755,s*Math.PI/2,true)
  for(const [u,v,b] of [[3.03,-8.64,1.087],[6.52,-8.64,1.108],[10.2,-7.79,.994],[13.93,-7.38,.888]]){
    opening(f,u,v,b,1.753,wood,2)
    if(u>12)annaRail(f,u,v,1.757,iron,.443)
  }
  for(let i=0;i<4;i++){
    const x=A[i].centre
    annaGrate(f,x,-4.081,.631,.967)
    if(i<2)annaGrate(f,x,1.196,.597,1.198)
  }
  const level=-4.12
  gallery(f.w,f,17.161,level,2.126,2.464,ivory,3,.788)
  gallery(f.w,f,17.161,level+3.77,2.126,2.471,ivory,3,.788)
  for(let j=0;j<2;j++){
    const u=j?23.794:20.959
    if(!j)opening(f,u,level+.477,1.102,1.928,grey,2)
    opening(f,u,level+4.093,1.062,1.829,ivory,j?2:0)
  }
  for(const u of [13.94,17.16,20.939,23.807]){
    if(top>5.941)opening(f,u,3.75,.866,1.386,wood)
  }
  f.box(8.07,-.287,.074,16.13,.167,.16,stone)
  // Above number 11, the old shutter on the right, crossing wires and
  // paired square porcelain standoffs are visible even with the awning out.
  for(const u of [15.402,19.292,23.02]){
    const y=f.grade(u)+3.447
    f.bar(u,y,.196,.079,.088,.369,iron)
    f.bar(u,y+.079,.329,.075,.129,.079,ivory)
  }
  annaPipe(f,15.297,f.grade(15.297)+.102,top-f.grade(15.297)-.42,0x7b674e)
  crown(f,0,19.37,top,.298)
  crown(f,19.37,f.L,10.22,.298)
}
function eastSide(f,A,bays){
  const g=A[0],y=counter(f,g,0x27392f,false)
  f.box(g.centre,y+2.929,.19,g.width+.318,.437,.362,0x253931)
  f.box(g.centre,y+3.147,.21,g.width+.472,.118,.43,green)
  for(const s of S){
    f.bar(g.centre+s*.587,y+1.11,.054,1.104,2.221,.048,0x25352f)
    trim(f,g.centre+s*.587,y+1.216,.978,1.885,green,.103)
    f.bar(g.centre+s*.58,y+1.03,.124,1.049,.07,.079,wood)
  }
  const g2=A[1],Y=counter(f,g2,red,false)
  for(const s of S){
    f.box(g2.centre+s*1.023,Y+1.489,.082,.591,2.853,.172,red)
    f.bar(g2.centre+s*1.023,Y+1.541,.181,.511,2.33,.039,ivory)
  }
  print(f,'arch',g2.centre,Y+2.981,.265,2.611,.243)
  f.box(g2.centre,Y+3.44,.129,g2.width+.17,.569,.185,red)
  print(f,'red',g2.centre,Y+3.454,.234,g2.width+.075,.466)
  canopy(f,2.981,y+2.905,3.484,1.235,0xae8861,'canopy')
  for(const [j,c]of [blue,red,green,mustard,wood,sky,wood,green,wood,grey].entries()){
    door(f,A[j+2],c,[.527,.459,0,.328,0,.46,0,0,.539,.316][j])
  }
  const strips=[[0,3,10.32],[3,6,6.83],[6,9,.485],[9,12,-2.639]]
  for(const [a,b,top]of strips){
    for(let j=a;j<b;j++)bays[j].roof=top
    crown(f,bays[a].centre-bays[a].width/2,bays[b-1].centre+bays[b-1].width/2,top,.311)
  }
  for(const [j,u]of [1.92,5.879,9.451,13.493,17.55,21.783,25.783,29.71,33.591,37.858,41.857,45.42].entries()){
    const base=j<3?-3.422:j<6?-5.602:j<9?-9.838:-12.33
    const c=[green,coal,ivory,ochre,ochre,wood,ivory,slateBlue,ivory,grey,ivory,green][j]
    for(let k=0;k<4;k++){
      const h=base+3.457*k
      if(h+2.647>bays[j].roof)break
      if((j===3||j===4||j===6||j===10)&&k<2||j===2&&k===1||j===8&&k===1){
        gallery(f.w,f,u,h,2.27+.293*(j%2),2.444,c,j===3?4:3,.81)
      }else{
        const open=k===0&&(j===1||j===2||j===5||j===8)
        opening(f,u,h+(open?.033:.34),1.044,open?2.183:1.723,c,open?0:(j+2*k)%3)
        if(open)annaRail(f,u,h,1.792,iron,.562)
      }
    }
  }
  for(const u of [7.697,15.68,27.661,43.033]){
    const roof=bays[Math.floor(u*12/f.L)].roof,y=f.grade(u)+.13
    annaPipe(f,u,y,roof-y-.29,0x8f8471)
  }
}
function friary(f,A,top){
  const h=Math.min(top-.48,-3.882)
  for(const [i,a]of A.entries()){
    const y=closed(f,a,[0x85634c,0x816c57,wood,0x734f39][i])
    if(i===0){
      // Broad, plain, vertically jointed boards on the arched lower door.
      for(let j=1;j<9;j++)f.bar(a.centre+a.width*(j/9-.5),y+1.286,-a.depth+.197,.017,2.302,.029,wood)
    }
  }
  for(let i=0;i<6;i++){
    const x=1.786+i*3.782
    annaGrate(f,x,-10.272,.686,1.216)
    if(i%2===0)annaGrate(f,x,-6.993,.41,.736)
  }
  f.box(f.L/2,-10.814,.086,f.L,.203,.158,stone)
  f.box(f.L/2,h,.07,f.L,.118,.163,pale)
  crown(f,0,f.L,top,.242)
  // Masonry panel between the timber doors, sampled clear of the plants.
  surface(f,uphill([116,96,151,126,151,311,113,332]),5.215,-14.827,.023,1.103,3.638)
  f.box(1.112,f.grade(1.112)+2.449,.128,1.03,.266,.046,ivory)
  print(f,'street',1.112,f.grade(1.112)+2.449,.159,1.001,.24)
  const n=1.228,y=f.grade(n)+1.848
  f.solid(n,y,.13,new T.CircleGeometry(.198,22),0xa72920)
  f.solid(n,y,.136,new T.CircleGeometry(.167,22),0x334169)
  f.bar(n,y,.145,.029,.354,.012,0xb82f2a,.705)
}
function houses(f,A,top,kind){
  const along=kind===1||kind===2
  const colours=along?[sky,wood,green]:[blue,green,wood,0x453937,ivory,slateBlue]
  let cap=Math.max(top,Math.max(...A.map(a=>f.grade(a.centre)))+10.926)
  if(cap>top+.011)f.box(f.L/2,(cap+top)/2,-1.68,f.L,cap-top,3.36,stone)
  crown(f,0,f.L,cap,.327)
  for(const [j,a] of A.entries()){
    const c=kind===4&&j<2?0x232829:colours[j%colours.length],x=a.centre
    const rise=kind===4&&j<2?(j?0:.695):((j+kind)%3===0||j===1?.438:0)
    const y=door(f,a,c,rise)
    if(!along&&j!==1)f.box(x,y+a.height+.25,.15,a.width+.56,.105,.279,pale)
    const first=along?-13.923:Math.max(y+3.798,cap-11.282)
    for(let k=0;k<5;k++){
      const g=first+k*3.433
      if(g+2.78>cap)break
      const boxSeat=k<2&&(along?(j===1||kind===1&&j===0):j===1||j===A.length-2&&k===0)
      if(kind===3&&!k&&(j===4||j===5)){
        // The adjoining arched loggias of VAL 1278 have mismatched
        // ironwork but share the profile of the broad stone consoles.
        f.box(x,g+1.294,.051,2.722,2.546,.061,0x8e795c)
        opening(f,x,g+.081,1.314,2.231,j===4?0xbcab89:wood,2)
        arc(f,x,g+2.316,.181,2.729,.313,.116,.31,pale)
        for(const s of S)f.box(x+s*1.416,g+1.173,.134,.124,2.357,.228,pale)
        annaRail(f,x,g,2.766,j===4?ivory:iron,.748)
        for(let n=0;n<3;n++)f.box(x,g-.215-n*.102,.352-n*.076,2.976-n*.221,.115,.759-n*.165,stone)
      }else if(boxSeat)gallery(f.w,f,x,g,2.216,2.448,along?(j===1?ivory:green):(kind===3?0x333b37:0xccaa68),3,.76)
      else{
        const rail=k===0||(!along&&j===2&&k===1)
        opening(f,x,g+(rail?.027:.355),1.118,rail?2.252:1.746,c,rail?0:(k+j)%3)
        if(rail)annaRail(f,x,g,1.997,(j+kind)%3?iron:ivory,.701)
        if(!along&&k===1)pediment(f,x,g+2.422,1.531,.231,true,.176)
      }
    }
    if(along&&y+5.8<first)annaGrate(f,x,y+3.801,.853,1.108)
  }
  if(along){
    const u=1.043,h=f.grade(u)+2.386
    f.box(u,h,.141,.995,.219,.041,ivory);print(f,'street',u,h,.17,.97,.202)
  }
  const u=f.L-.419,y=f.grade(u)+.092
  annaPipe(f,u,y,cap-y-.319,0x7f6c55)
}

// Each side of the church has a narrow blue door, a vent and a top
// shuttered light. The terrace is set forward of the land-use boundary.
function eastRow(f,bays){
  const ranges=[[0,3,-7.65],[3,7,-4.32],[7,10,-11.67],[10,11,-3.981]]
  for(const [a,b,h]of ranges){
    for(let j=a;j<b;j++)bays[j].roof=h
    if(a!==7)crown(f,a*f.L/11,b*f.L/11,h,.29)
  }
  for(let j=0;j<11;j++){
    if(j>=7&&j<=9)continue
    const {centre:x,roof}=bays[j],bottom=f.grade(x)
    const c=[ivory,grey,green,wood,ivory,sky,blue][j%7]
    opening(f,x,bottom+.129,1.365,2.713,c,2)
    for(let k=0;k<5;k++){
      const y=bottom+3.677+k*3.635
      if(y+2.833>roof)break
      if(j%3===1&&k<2)gallery(f.w,f,x,y,2.376,2.48,c,3,.835)
      else{
        opening(f,x,y+(k?.37:.09),1.036,k?1.736:2.263,c,k?(j+k)%3:0)
        if(!k)annaRail(f,x,y,1.743,iron,.656)
      }
    }
  }
  church(f)
}

export function luciaFront(w,face,id,edge,topOrBays){
  const A=luciaCuts(id,edge)
  if(!A)return false
  signs(w)
  const f=annaFrame(w,face)
  if(id===west)westSide(f,A,topOrBays)
  else if(id===east)eastSide(f,A,topOrBays)
  else if(id===lower)friary(f,A,topOrBays)
  else if(id===harbour)eastRow(f,topOrBays)
  else houses(f,A,topOrBays,id===cutWest?1:edge===0?2:id===cutEast?3:4)
  if(id!==harbour){
    const points=[]
    for(let i=0,n=Math.round(f.L/2.6);i<=n;i++){
      const u=i*f.L/n
      points.push([u,f.grade(u)+3.548+(i%2)*.151,.123])
    }
    annaWire(f,points,.012,iron,points.length*2)
  }
  f.finish()
  return true
}

// The church is *across East Street*. The point in the road above it
// represents the place of worship, not the boundary of the building.
function church(base){
  const w=base.w,F=base.inset(-3.116),f=annaFrame(w,F)
  const x=32.983,y=-22.281,W=9.433,depth=3.116,roof=y+11.444
  const {box,bar}=f
  const b=(u,v,d,B,H,D,c)=>box(x+u,y+v,d,B,H,D,c)
  const photo=(img,u,v,d,B,H)=>surface(f,img,x+u,y+v,d,B,H)
  // Extension from the inferred block, with a shallow step in each
  // adjoining house. The separate rail leaves the outer street clear.
  b(0,4.851,-depth/2,W,13.186,depth+.012,stone)
  for(const [s,width]of [[-1,3.022],[1,3.74]]){
    const u=s*(W+width)*.5,T=s<0?16.291:16.845
    b(u,T/2-.598,-1.764,width,T+1.196,3.193,stone)
    b(u,T-.607,-.087,width,.294,.49,pale)
    const a=x+u-s*.387
    opening(f,a,y+.05,1.083,2.466,blue,2)
    if(s===1){
      annaGrate(f,a,y+3.331,.66,.954,1)
      for(let k=0;k<3;k++)opening(f,a+.479,y+5.367+k*3.411,1.143,2.076,blue,k===2?1:0)
    }else{
      opening(f,a,y+3.263,.843,1.954,blue)
      annaRail(f,a,y+3.187,1.208,iron,.449)
      for(const t of [6.277,9.682])gallery(w,f,x+u-.09,y+t,2.47,2.38,blue,4,.74)
      opening(f,x+u,y+13.094,1.119,1.797,blue)
    }
    const vent=x+s*5.121
    for(const v of [5.481,8.205])annaGrate(f,vent,y+v,.423,.675)
  }
  // The stone platform and four deep steps project over the street.
  b(.175,-.969,1.076,15.685,1.947,2.345,aged)
  b(.175,-.06,1.194,15.716,.133,2.278,'paving')
  for(let j=0;j<5;j++)b(0,.079+j*.16,1.517-j*.277,5.347-j*.392,.164,.329,pale)
  const a=f.at(x-7.587,2.266),e=f.at(x+7.975,2.266)
  w.block(...f.at(x+.194,-.431),15.575,5.394,f.yaw)
  w.fence(...a,...e,.149)
  for(const u of [x-7.588,x+7.976])w.fence(...f.at(u,-3.13),...f.at(u,2.283),.147)
  for(let j=0;j<14;j++){
    const u=-7.58+15.55*j/13
    b(u,.433,2.276,.037,.863,.041,iron)
    f.ball(x+u,y+.859,2.276,.038,.041,.039,iron,6)
  }
  for(const v of [.277,.846])b(.177,v,2.276,15.594,.042,.041,iron)
  // Shot taken during the 2022 feast for the limestone. Use the closed
  // 2025 leaves rather than leaving a festive drape across the portal.
  photo(wall([87,403,511,402,562,827,34,828]),0,.158,.022,9.367,8.883)
  photo(lucy([182,478,239,470,240,633,182,632]),0,.789,.157,1.935,3.956)
  photo(wall([269,429,331,429,331,489,267,489]),0,6.956,.172,1.346,1.361)
  for(const s of S){
    const q=s*1.097
    b(q,2.847,.114,.246,4.187,.216,pale)
    b(q,2.839,.218,.092,4.054,.086,stone)
    for(let j=0;j<12;j++){
      f.ball(x+q,y+1.028+j*.333,.28,.061,.069,.039,0xaa8f62,6)
    }
    b(s*.473,2.878,.193,.043,3.658,.045,walnut)
    for(const v of [1.566,3.573,4.25])bar(x+s*.484,y+v,.195,.859,.067,.062,walnut)
    f.ball(x+s*.124,y+1.972,.235,.061,.06,.04,gold)
    b(s*1.552,4.933,.154,.093,.289,.328,iron)
    f.ball(x+s*1.552,y+4.698,.325,.207,.203,.207,0xf2eee5)
    const j=s<0?lucy([268,566,307,566,307,599,268,599]):lucy([101,565,127,566,127,591,100,591])
    b(s*2.499,2.212,.247,1.059,.868,.162,0x88643d)
    photo(j,s*2.499,1.826,.337,.984,.789)
    for(const radius of [2.441,4.128]){
      b(s*radius,1.38,.081,.794,2.71,.157,stone)
      b(s*radius,5.834,.132,.591,5.748,.259,pale)
      const c=s<0?(radius>4?85:184):(radius>4?510:418)
      photo(wall([c-13,418,c+13,418,c+15,663,c-15,663]),s*radius,3,.27,.594,5.624)
      for(const [v,B,H,d]of [[.19,1.076,.331,.392],[2.794,1.019,.226,.389],[2.967,.82,.139,.356],
        [8.566,.739,.106,.336],[8.737,.851,.219,.372],[8.891,1.04,.112,.428]])b(s*radius,v,d*.456,B,H,d,v<3?stone:pale)
    }
    annaWire(f,[[x+s*1.196,y+1.81,.351],[x+s*1.488,y+1.509,.846],[x+s*2.196,y+1.173,1.393]],.022,iron,9)
  }
  b(0,4.918,.148,2.529,.216,.331,pale)
  b(0,5.271,.083,1.996,.453,.181,stone)
  pediment(f,x,y+5.719,2.63,.61,false,.312)
  arc(f,x,y+7.211,.139,3.467,1.416,.124,.259,pale)
  for(const [v,h,d]of [[9.096,.196,.43],[9.413,.416,.287],[9.696,.166,.471],[9.808,.096,.591]])b(0,v,d*.462,W+.087,h,d,pale)
  photo(wall([83,351,511,351,502,395,90,395]),0,9.117,.299,9.159,.56)
  photo(wall([148,296,443,296,444,344,152,344]),0,9.86,.089,5.913,1.122)
  pediment(f,x,y+9.884,6.007,1.107,true,.365)
  for(const s of S)for(const u of [2.342,3.54,4.42]){
    b(s*u,11.557,.079,.371,.213,.327,stone)
    f.ball(x+s*u,y+11.814,.081,.179,.231,.179,stone)
  }
  // A genuine opening through the belfry makes the dark bell legible
  // against the sky from the staircase, including at an oblique angle.
  b(0,11.453,-.379,3.291,.238,1.472,pale)
  for(const s of S){
    b(s*.937,12.646,-.544,.824,2.313,1.389,stone)
    const a=s===-1?234:334
    photo(wall([a,184,a+28,184,a+29,273,a,273]),s*.942,11.551,.167,.768,2.244)
    b(s*1.309,12.691,.023,.135,2.383,.447,pale)
    b(s*.561,12.692,.045,.133,2.366,.368,pale)
  }
  arc(f,x,y+13.026,-.445,1.124,.555,.236,1.371,stone)
  b(0,13.753,-.417,2.781,.296,1.598,pale)
  b(0,13.993,-.415,3.211,.173,1.729,stone)
  b(0,14.302,-.378,.687,.436,.686,stone)
  f.column(x,y+12.844,-.386,.189,.347,.534,0x423d2f,16)
  f.column(x,y+12.535,-.386,.316,.448,.158,0x443b2a,16)
  f.ball(x,y+12.371,-.386,.073,.12,.073,iron)
  b(0,13.253,-.357,.069,.534,.071,iron)
  b(0,11.91,.527,.053,.936,.056,gold);b(0,12.089,.527,.465,.058,.047,gold)
  figure(f,x,y+14.5,-.39,1.004,0xbfac8a,1)
  f.finish()
}
function figure(f,x,y,z,h,c,side){
  f.column(x,y+.313*h,z,.128*h,.231*h,.606*h,c,9)
  f.ball(x,y+.641*h,z,.173*h,.206*h,.139*h,c)
  f.ball(x,y+.9*h,z,.099*h,.131*h,.098*h,c)
  f.bar(x+side*.191*h,y+.711*h,z+.047,.092*h,.369*h,.113*h,c,-.592*side)
  f.bar(x+side*.296*h,y+.918*h,z+.067,.063*h,.193*h,.075*h,c,-.183*side)
  f.bar(x-side*.16*h,y+.589*h,z+.107,.134*h,.286*h,.14*h,c,-.447*side)
  for(const s of S)f.bar(x+s*.083*h,y+.281*h,z+.152*h,.052*h,.479*h,.057*h,c,-s*.145)
}

// The measured ends are the two approaches to the 92-step way. A
// wider landing at the upper restaurant and another below the tables
// interrupt the regular courses. The short lower flight is separate.
const flights=[[171.813,174,7],[174,182.434,17],[182.434,183.322,1],
  [183.322,192.963,19],[192.963,194.08,1],[194.08,206.188,22],
  [206.188,207.256,1],[207.256,218.81,21],[218.81,220.341,3]]
const continuation=[[225.635,240.77,29],[240.77,244.93,11]]
function sides(z){
  if(z>224)return [425.91+.0637*(z-225.7),430.57+.01925*(z-226.21)]
  return [z<198.4?424.2+(z-172.9)*.02745:424.68+(z-197.95)*.05504,430.63+.01174*(z-172.53)]
}
function flightsMesh(w,segments){
  const p=[],uv=[],ii=[]
  function quad(a,b,c,d,T){
    const n=p.length/3
    p.push(...a,...b,...c,...d)
    for(let j=0;j<8;j+=2)uv.push(T[j]/726,1-T[j+1]/484)
    ii.push(n,n+1,n+2,n,n+2,n+3)
  }
  let index=0
  for(const [a,b,N] of segments)for(let i=0;i<N;i++){
    const z=a+(b-a)*i/N,v=a+(b-a)*(i+1)/N
    const [l,r]=sides(z),[L,R]=sides(v)
    const h=w.ground(428.62,z)+.023,H=w.ground(428.62,v)-.014
    const t=[347,366,388,416,442][index++%5],q=t+([16,19,22,24,19][(index-1)%5])
    // Sampling four to six paving stones across the stair keeps their
    // scale consistent as the lane narrows and the lower flight begins.
    const x=index%2?26:87,X=index%2?649:712
    // The wider landings drain downhill. Limit the exposed lip where
    // the surveyed grade changes faster than the regular stair spacing.
    const lip=Math.min(h,H+.178)
    quad([l,h,z],[L,lip,v],[R,lip,v],[r,h,z],[x,t,x-7,q,X+4,q,X,t])
    quad([L,lip,v],[L,H,v],[R,H,v],[R,lip,v],[x,355,x,360,X,360,X,355])
    w.box((L+R)/2,lip-.018,v-.014,R-L,.035,.041,index%4===0?0xb7a485:0xc7b593)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ii);g.computeVertexNormals();g.translate(-428,0,-200)
  w.mesh(g,'ls-flight',428,0,200)
}
function standard(f,x,y,d,key,w,h){
  const [a,t,B,H]=art[key],g=new T.PlaneGeometry(w,h,8,7),P=g.attributes.position,U=g.attributes.uv
  for(let i=0;i<P.count;i++){
    const u=U.getX(i),v=U.getY(i)
    P.setZ(i,(.032+.083*(1-v))*Math.sin(u*7.1+v*1.664))
    P.setY(i,P.getY(i)-.106*(1-Math.abs(2*u-1))*(1-v)+.04*Math.sin(8*u)*(1-v))
    U.setXY(i,(a+2+u*(B-4))/1024,1-(t+2+(1-v)*(H-4))/2048)
  }
  g.computeVertexNormals()
  f.solid(x,y-h/2,d,g,'luciaPaint')
  for(let j=0;j<10;j++)f.bar(x+w*(j/9-.5),y-h-.04-.1*(1-Math.abs(2*j/9-1)),d+.056,.019,.071,.019,0xba8a38)
}
function strings(w,front){
  const stripe=[174.35,176.438,177.671,179.938,182.477,185.191,188.514,191.931,195.18,198.934,202.053]
  const G=annaFrame(w,front([420,170],[438,170]))
  for(const [i,z]of stripe.entries()){
    const [a,b]=sides(z),left=a-420,right=b-420,L=right-left,d=z-170
    const H=w.ground((a+b)*.5,z)+(i%2===0?4.453:3.762)
    const drop=i===0?.119:.268+i%3*.087,slant=i%2?.663:-.327
    const pos=t=>[left+L*t,H-drop*4*t*(1-t),d+slant*(t-.5)]
    annaWire(G,[pos(0),pos(.28),pos(.71),pos(1)],.014,iron,10)
    if(i===0||i===2||i===4){
      for(const [j,t] of (i===0?[.183,.473,.752]:[.113,.318,.58,.848]).entries()){
        const [x,y,v]=pos(t)
        standard(G,x,y,v,i===0&&j===1?'arms':(i+j)%3?'banner':'cross',i===0?.647:.484,i===0?.739:.528)
      }
    }else{
      for(let j=0;j<7;j++){
        const [x,y,v]=pos((j+.3)/6.72),h=.083+.061*((i+j)%3)
        G.bar(x,y-h/2,v,.021,h,.021,iron)
        G.bar(x,y-h-.029,v,.067,.083,.065,iron)
        G.ball(x,y-h-.118,v,.061,.094,.061,'luciaBulb',7)
      }
    }
  }
  for(const z of [209.71,216.57,233.296]){
    const [a,b]=sides(z),x=(a+b)/2-420,v=z-170,h=w.ground(428,z)+4.75
    annaWire(G,[[a-420,h+.16,v],[x,h,v],[b-420,h+.16,v]],.012,iron,6)
    G.column(x,h-.26,v,.016,.016,.51,iron,6)
    G.column(x,h-.51,v,.058,.242,.167,iron,9)
    G.ball(x,h-.641,v,.099,.114,.099,'luciaBulb')
  }
  G.finish()
}
function plant(f,x,y,d,k){
  f.column(x,y+.194*k,d,.208*k,.134*k,.391*k,0x9c4e35,10)
  f.column(x,y+.381*k,d,.226*k,.212*k,.081*k,0xb56643,10)
  f.column(x,y+.641*k,d,.021*k,.033*k,.512*k,wood,6)
  for(let i=0;i<9;i++){
    const a=i*2.399,r=i<7?.169*k:.057*k
    f.ball(x+r*Math.cos(a),y+(.761+.091*(i%4))*k,d+r*Math.sin(a),.135*k,.207*k,.143*k,[0x465a2e,0x617244,0x293c24][i%3],5)
  }
}
function tables(w,front){
  const f=annaFrame(w,front([420,170],[438,170]))
  for(const s of S){
    for(const [i,z] of (s<0?[174.778,177.319,180.116,184.347,187.12,190.162,193.82]:
      [174.906,177.318,180.417,184.009,186.764,190.148,193.153,195.641]).entries()){
      const [a,b]=sides(z),X=s<0?a+1.003:b-.967,x=X-420,v=z-170
      const h=w.ground(X,z-.893)+.01,B=i===3?1.24:1.062
      f.box(x,h-.268,v,B,.538,1.997,0x68533e)
      for(let k=0;k<7;k++)f.bar(x+B*(k/7-.4286),h+.012,v,B/7-.004,.039,2.002,0x9f7a53)
      f.bar(x,h+.781,v,.809,.065,.776,i%3?0xe4d8ba:0xf2ead9)
      f.column(x,h+.409,v,.044,.061,.722,iron,7)
      f.column(x,h+.082,v,.242,.247,.056,iron,9)
      for(const sign of S){
        const zz=v+sign*.654
        f.bar(x,h+.477,zz,.412,.063,.368,iron)
        for(const t of S){
          f.bar(x+.177*t,h+.269,zz,.034,.554,.034,iron,0,t*.604)
          f.bar(x+.18*t,h+.689,zz+sign*.146,.031,.526,.04,iron,0,.104*sign)
        }
        for(let j=0;j<3;j++)f.bar(x,h+.711+.098*j,zz+.168*sign,.397,.052,.04,iron)
        f.column(x,h+.821,v+sign*.206,.142,.126,.024,ivory,10)
        f.column(x-.254,h+.883,v+sign*.209,.039,.036,.139,i%2?0xc0bab4:0x976742,7)
      }
      f.bar(x+.216,h+.921,v,.134,.211,.044,walnut)
      f.bar(x+.216,h+.936,v+.024,.101,.152,.009,ivory)
      w.block(X,z,B,1.978)
    }
  }
  for(const [z,s,k]of [[178.98,-1,1.4],[182.077,-1,1.938],[181.965,1,1.632],[188.746,-1,1.3],
    [197.154,-1,1.577],[201.94,1,1.511],[206.57,-1,1.248],[208.937,-1,.878],[212.973,-1,.907],
    [216.293,-1,1.077],[217.942,1,.744],[219.55,-1,.978],[228.61,1,.798]]){
    const [a,b]=sides(z),X=s<0?a+.502:b-.554
    plant(f,X-420,w.ground(X,z),z-170,k)
    w.block(X,z,.43*k,.428*k)
  }
  for(const [X,z,r] of [[429.759,180.417,1.045],[429.87,190.148,.937]]){
    const y=w.ground(X,z)+2.73
    f.column(X-420,y-1.109,z-170,.028,.03,2.689,wood,8)
    f.column(X-420,y+.219,z-170,.073,r,.452,ivory,10)
    f.column(X-420,y-.024,z-170,r,r,.097,0xd6c7aa,10)
    f.ball(X-420,y+.467,z-170,.053,.069,.053,wood)
  }
  f.finish()
}
export function luciaDetails(w,front){
  signs(w)
  flightsMesh(w,flights);flightsMesh(w,continuation)
  strings(w,front);tables(w,front)
}
