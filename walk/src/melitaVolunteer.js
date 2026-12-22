import * as T from 'three'
import {annaFrame,annaWire as wire,annaDoor,annaGrate,annaRail} from './annaStreet.js'
import {trim,consoleBracket,shopText} from './melitaShops.js'
import {arc,crown} from './merchantsStone.js'
import {glass,surface} from './storefront.js'

// The first 29.8 m of W5. The high cut at 181 also frees the space
// behind the figure, between the front arch and the high timber gallery.
export const melitaVolunteerCuts=[
  [5.635,1.108,.78,3.37],[7.291,.804,.712,3.089],
  [9.822,2.218,.828,3.83],[12.91,1.692,1.822,7.667],
  [15.853,1.287,.762,3.133],[18.013,1.182,.827,3.772],
  [19.893,1.074,1.14,3.118],[21.807,1.116,.864,2.899],
  [23.468,.784,.69,2.526],[25.316,1.277,1.097,3.382],
  [28.249,1.641,.842,3.695]
]
const S=[-1,1],pi=Math.PI,iron=0x282729,ink=0x17191a,green=0x224738,
  pale='light',stone='stone',cream=0xe6dcc7,grey=0x979080,gold=0xae8751,
  putty=0xafa18b,black=0x23221e,ash=0x82786b
const paul=q=>['mp-paul',3264,2448,q]
const clearLight=paul([154,968,382,979,356,1280,92,1261])
const darkLight=paul([2392,1124,2558,1140,2615,1420,2434,1418])
const darkGlass=['prv-angle',1920,1280,[684,776,701,770,700,810,684,815]]
const shade=['sw-priory-west',398,534,[310,135,355,113,357,254,316,264]]

// The outer silhouette follows Pygar1954's photograph in original pixels.
// Preserve the deeply cut space between the hand and the head. A separate
// return closes the back profile, which can be seen while walking past.
const contour=[
  [1466,1669],[1479,1641],[1475,1615],[1478,1603],[1472,1574],[1485,1544],
  [1508,1481],[1504,1439],[1495,1388],[1509,1358],[1498,1312],[1512,1281],
  [1487,1264],[1470,1234],[1440,1202],[1404,1180],[1371,1147],[1354,1104],
  [1345,1067],[1338,1019],[1348,1006],[1343,994],[1321,976],[1310,952],
  [1317,942],[1322,942],[1325,932],[1333,929],[1335,922],[1346,918],
  [1367,950],[1375,966],[1379,955],[1377,940],[1383,931],[1391,940],
  [1395,962],[1391,979],[1385,1005],[1399,1018],[1402,1056],[1422,1084],
  [1435,1096],[1451,1099],[1499,1090],[1538,1098],[1544,1083],[1520,1057],
  [1519,1031],[1514,1012],[1527,989],[1528,977],[1547,954],[1558,940],
  [1574,943],[1583,947],[1594,946],[1613,960],[1622,982],[1624,1001],
  [1618,1021],[1628,1038],[1623,1049],[1632,1063],[1628,1080],[1617,1094],
  [1622,1102],[1673,1117],[1694,1129],[1715,1159],[1727,1148],[1737,1151],
  [1742,1162],[1752,1155],[1763,1164],[1777,1213],[1797,1244],[1805,1253],
  [1801,1274],[1807,1287],[1792,1315],[1778,1329],[1757,1319],[1787,1397],
  [1785,1415],[1749,1471],[1763,1513],[1745,1533],[1730,1562],[1720,1574],
  [1718,1612],[1706,1644],[1709,1662],[1679,1662],[1650,1650],[1620,1648],
  [1596,1659],[1569,1657],[1547,1655],[1518,1656]
]
function figure(f,x,y){
  const pts=contour.map(([a,b])=>new T.Vector2(a,-b))
  let tris=T.ShapeUtils.triangulateShape(pts,[])
  let ring=pts.map((_,i)=>i)
  for(let k=0;k<3;k++){
    const edges=new Map(),next=[]
    function mid(a,b){
      const key=Math.min(a,b)*65536+Math.max(a,b)
      if(!edges.has(key))edges.set(key,pts.push(pts[a].clone().lerp(pts[b],.5))-1)
      return edges.get(key)
    }
    for(const [a,b,c]of tris){
      const i=mid(a,b),j=mid(b,c),k=mid(c,a)
      next.push([a,i,k],[b,j,i],[c,k,j],[i,j,k])
    }
    ring=ring.flatMap((a,i)=>[a,mid(a,ring[(i+1)%ring.length])])
    tris=next
  }
  const pos=[],uv=[],back=[],idx=[]
  for(const p of pts){
    const u=p.x,v=-p.y,r=1665-v,k=1/(1-.000083*r)
    const mound=(a,b,w,h)=>Math.exp(-(((u-a)/w)**2+((v-b)/h)**2))
    // Undo the convergence towards the upper left. The shoulder, head,
    // protruding book, forearm and folds each have a separate depth.
    const z=.184+.172*mound(1582,1010,62,72)+.077*mound(1574,1043,36,54)
      +.159*mound(1574,1179,141,93)+.102*mound(1356,964,44,81)
      +.083*mound(1392,1100,53,114)+.195*mound(1754,1234,73,84)
      +.172*mound(1602,1433,133,282)+.062*mound(1503,1552,51,93)
      +.049*Math.cos((u+.278*v)*.047)**2*mound(1648,1437,146,232)
    pos.push((u-1600+.058*r)*.002334*k,r*.002365*k,z)
    uv.push(u/3264,1-v/2448)
  }
  const front=new T.BufferGeometry()
  front.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  front.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  front.setIndex(tris.flat())
  front.computeVertexNormals()
  f.solid(x,y,0,front,'mp-paul')
  for(const [k,i]of ring.entries()){
    const a=2*k,b=(a+2)%(ring.length*2)
    const [u,v,d]=pos.slice(3*i,3*i+3)
    back.push(u,v,d,u*.94,v,.084)
    idx.push(a,a+1,b,b,b+1,a+1)
  }
  const sides=new T.BufferGeometry()
  sides.setAttribute('position',new T.Float32BufferAttribute(back,3))
  sides.setIndex(idx)
  sides.computeVertexNormals()
  f.solid(x,y,0,sides,0xaba08b)
}
function curvedFill(f,x,y,b,h,d){
  const path=new T.Shape().moveTo(-.5*b,h+.01)
  path.lineTo(b*.5,h+.01)
  for(let i=0;i<=22;i++)path.lineTo(b*.5*Math.cos(pi*i/22),h*Math.sin(pi*i/22))
  path.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(path,{depth:d+.068,bevelEnabled:false}),stone)
}
function niche(f,x,y,b,d){
  const B=1.237,R=.534,base=y+4.55,H=2.001
  // Full side reveals and vaulted head, with the plinth in front of
  // the dark curved back of the recess.
  f.box(x,y+4.364,-d*.487,b,.402,d+.081,stone)
  f.box(x,y+7.38,-d*.49,b,.613,d+.076,stone)
  curvedFill(f,x,base+H,B,R,d)
  for(const s of S){
    f.box(x+s*(b+B)*.25,base+1.298,-d*.48,(b-B)/2,2.612,d+.142,stone)
    for(const [q,t,c]of [[.008,.082,pale],[.089,.073,stone],[.144,.037,pale]]){
      f.box(x+s*(B*.5+q),base+H*.5,.143-q*.341,t,H+.043,.126,c)
    }
    f.box(x+s*.744,base+.143,.161,.223,.281,.272,stone)
    f.box(x+s*.758,base+.266,.158,.242,.059,.307,pale)
  }
  for(const [t,q,z,c]of [[.082,0,.149,pale],[.087,.078,.118,stone],[.036,.163,.098,pale]])
    arc(f,x,base+H,z,B+2*q,R+q,t,.157,c)
  const wall=new T.CylinderGeometry(.613,.613,2.547,24,1,true,pi/2,pi)
  wall.scale(-1,1,.69)
  f.solid(x,base+1.24,-.006,wall,0x534330)
  f.bar(x,base+1.236,-.462,B+.021,2.607,.072,0x594635)
  for(const [t,v,w,z,m]of [[-.213,.144,1.862,.284,stone],[-.105,.083,2.068,.324,pale],
    [-.043,.073,2.161,.365,stone],[.046,.097,1.975,.394,pale]])
    f.box(x,base+t,.094,w,v,z+.218,m)
  for(const [v,t,w,z,m]of [[.118,.073,.854,.517,stone],[.236,.176,.716,.451,pale],
    [.339,.072,.836,.587,stone],[.397,.06,.754,.541,pale]])
    f.box(x,base+v,.178,w,t,z,m)
  figure(f,x,base+.425)
}

function cases(f,x,y,b,h,d,n,paint,bead,style){
  const a=h*.297,t=h*.782,w=b/n
  const painted=style==='amber'||style==='green'||style==='paul'
  f.bar(x,y+a*.5,d*.5,b,a,d,paint)
  if(painted){
    const panel=paul(style==='amber'?[59,1460,694,1524,672,1708,51,1642]:
      style==='green'?[2600,1744,3060,1797,3078,2000,2589,1936]:
      [1110,49,2116,163,2123,273,1113,154])
    surface(f,panel,x,y+.12,d+.024,b-.243,a-.207)
    trim(f,x,y+a*.516,d+.053,b-.206,a-.217,.052,bead)
    trim(f,x,y+a*.516,d+.075,b-.309,a-.323,.044,paint)
  }else{
    for(const i of [-1,0,1]){
      const u=x+b*.359*i,B=b*(i?.211:.464)
      trim(f,u,y+a*.49,d+.041,B,a*.72,.049,bead)
      trim(f,u,y+a*.49,d+.074,B-.102,a*.72-.1,.026,paint)
    }
  }
  for(let j=0;j<n;j++){
    const u=x+(j+.5-n*.5)*w
    const v=style==='amber'?clearLight:style==='green'?darkLight:[darkGlass,shade,darkLight][(j+Math.floor(x))%3]
    f.bar(u,y+(a+h)/2,d-.088,w,h-a,.096,0x342f2c)
    surface(f,v,u,y+a,d-.033,w-.022,t-a)
    surface(f,style==='amber'?paul([188,842,369,845,369,908,178,891]):shade,u,y+t,d-.035,w-.016,h-t)
    if(style==='amber'||style==='paul')f.bar(u,y+(t+a)/2,d+.003,w,.033,.044,paint)
    if(style==='paul'&&j===2){
      // One top-hinged pane is propped open in the street view.
      const H=(t-a)*.48
      f.bar(u,y+t-H*.365,d+H*.346,w-.022,H,.036,0x878a80,0,-.768)
      for(const s of S)f.bar(u+s*(w/2-.017),y+t-H*.365,d+H*.346,.037,H,.071,bead,0,-.768)
      f.bar(u,y+t-H*.728,d+H*.691,w+.025,.049,.051,bead)
    }
  }
  glass(f.w,f,x,y+a,d-.012,b-.043,h-a)
  for(let i=0;i<=n;i++)f.bar(x+(i-n*.5)*w,y+(h+a)/2,d+.003,.071,h-a,.091,paint)
  for(const [v,T,r,c]of [[.035,.074,.033,bead],[a,.091,.092,paint],[a+.062,.05,.063,bead],
    [t,.082,.078,paint],[h,.132,.091,paint],[h+.094,.074,.155,bead],[h+.171,.086,.234,paint]])
    f.bar(x,y+v,d*.493,b+r,T,d+r,c)
  for(const s of S){
    const u=x+s*b*.5
    f.bar(u,y+h*.5,d*.5,.062,h,d,paint)
    f.bar(u+s*.038,y+(h+a)/2,d*.485,.024,h-a-.11,d-.181,style==='amber'?0x85877b:0x464640)
    for(const v of [.088,.79,.96])f.bar(u+s*.035,y+(a+h)/2,d*v,.055,h-a,.069,bead)
    for(const v of [a,t,h])f.bar(u+s*.058,y+v,d*.484,.046,.057,d-.05,bead)
  }
}
function ledge(f,x,y,b,d,n=0,rich=false){
  if(n){
    f.box(x,y-.091,d*.49,b+.164,.171,d+.109,pale)
    f.box(x,y-.227,d*.49,b+.092,.113,d+.051,stone)
    for(let i=0;i<n;i++)consoleBracket(f,x+(i/(n-1)-.5)*(b-.416),y-.266,d-.029,rich?.322:.264,rich?.886:.701,rich)
  }else{
    const bands=[[.083,.151,.128,1],[.205,.093,.183,1.023],[.351,.204,.076,.928],[.52,.134,-.058,.812],[.623,.075,-.124,.722]]
    for(const [offset,t,q,k]of bands)f.box(x,y-offset,d*k/2,b+q,t,d*k,offset===.351?stone:pale)
  }
}
function sash(f,x,y,b,h,style='stone',opened=false){
  const soft=style==='stone'||style==='small',shadeColour=soft?cream:ink
  f.box(x,y+h*.5,.014,b+.166,h+.118,.135,'dark')
  surface(f,soft?clearLight:darkGlass,x,y,.097,b,h)
  glass(f.w,f,x,y,.119,b,h)
  trim(f,x,y+h/2,.147,b,h,.062,shadeColour)
  for(let i=1;i<(soft?4:3);i++)f.bar(x,y+h*i/(soft?4:3),.138,b,.032,.044,shadeColour)
  f.bar(x,y+h/2,.147,.05,h,.046,shadeColour)
  for(const s of S){
    f.box(x+s*(b/2+.099),y+h/2,.056,.122,h+.21,.149,stone)
    if(!soft){
      const k=x+s*b*(opened?.761:.242)
      f.bar(k,y+h/2,.203,b*.467,h,.048,ink)
      trim(f,k,y+h/2,.249,b*.467,h,.052,black)
      for(let j=0,n=Math.floor(h/.094);j<n;j++)f.bar(k,y+h*(j+.5)/n,.257,b*.438,.058,.049,0x373531,0,.617)
      f.bar(k,y+h/2,.269,b*.462,.064,.048,black)
    }
  }
  f.box(x,y-.059,.124,b+.292,.131,.274,pale)
  if(style!=='small'){
    f.box(x,y+h+.109,.089,b+.302,.203,.19,stone)
    f.box(x,y+h+.233,.129,b+.492,.079,.311,pale)
    if(style==='stone'){
      f.box(x,y+h+.361,.113,b+.369,.163,.263,stone)
      f.box(x,y+h+.483,.177,b+.596,.105,.394,pale)
    }
  }
}
function plate(f,x,y,label){
  f.bar(x,y,.164,.166,.109,.033,cream)
  shopText(f,x,y,.187,.129,.089,label,'#263753')
}
const cut=n=>melitaVolunteerCuts[n]
const descriptor=([centre,width,depth,height])=>({centre,width,depth,height})
function diamond(f,x,y,z,b,h,n){
  const space=b/n
  for(const s of S)for(let i=-n*2;i<=n*2;i++){
    const q=i*space
    const l=Math.max(-b/2,-h/2-q),r=Math.min(b/2,h/2-q)
    if(r<=l)continue
    f.bar(x+(l+r)/2,y+s*(q+(l+r)/2),z,Math.SQRT2*(r-l),.017,.021,iron,s*pi/4)
  }
}
function grille(f,k,r,sill){
  const [x,b,d,h]=cut(k),y=f.grade(x),a=y+sill,c=y+h-r,z=-d+.115
  f.box(x,y+sill/2-.103,-d*.49,b,sill+.236,d+.116,stone)
  f.box(x,a-.046,.097,b+.128,.133,.282,pale)
  f.bar(x,(a+y+h)/2,z-.034,b,h-sill,.074,0x202425)
  if(r){
    curvedFill(f,x,c,b,r,d)
    arc(f,x,c,.074,b,r,.125,.191,pale)
    arc(f,x,c,.136,b+.218,r+.106,.046,.115,stone)
  }
  for(const s of S)f.box(x+s*(b/2+.047),(a+c)/2,.063,.123,c-a+.071,.174,pale)
  for(let i=-2;i<=2;i++){
    const H=h-sill-r*(1-Math.sqrt(1-(i*.356)**2))
    f.bar(x+i*b*.178,a+H*.5,z+.044,.031,H,.037,black)
  }
  for(let i=1;i<=3;i++)f.bar(x,a+(c-a)*i/4,z+.055,b,.028,.028,black)
  if(k===5){
    for(let i=0;i<4;i++)f.bar(x,a+.113+i*.201,.065,b+.025,.033,.034,black)
    f.bar(x,y+.451,.107,b*.671,.642,.102,green)
    diamond(f,x,y+.451,.179,b*.608,.561,6)
    trim(f,x,y+.451,.178,b*.652,.602,.051,green)
  }
}
function corner(f,top){
  const y=f.grade(3)
  for(const [x,v,b,h]of [[1.507,4.699,1.047,1.537],[2.105,10.429,1.113,2.307],
    [3.98,9.217,.762,1.398],[5.912,4.473,.671,.918]])
    sash(f,x,y+v,b,h,'small')
  annaGrate(f,3.175,y+1.794,.623,.673)
  annaDoor(f,descriptor(cut(0)),0x252d29,0,true)
  const [x,b,d,h]=cut(0),a=f.grade(x)
  f.bar(x,a+h-.403,-d+.157,b-.077,.692,.071,ink)
  diamond(f,x,a+h-.402,-d+.217,b-.092,.657,4)
  grille(f,1,.398,1.186)
  f.box(7.291,f.grade(7.291)+.697,.101,.927,.952,.123,stone)
  // A pair of surface-mounted terracotta drains doglegs across the
  // first door. The smaller pipe joins its neighbour above the sill.
  const terracotta=0xb9674d,coral=0xd47d64
  for(const [u,lo,col]of [[4.759,f.grade(4.759)+.056,terracotta],[7.903,y+3.528,coral]]){
    f.column(u,(lo+top)/2,.112,.059,.067,top-lo,col,10)
    for(let t=lo+.145;t<top-.21;t+=1.961){
      f.column(u,t,.112,.073,.085,.115,col,9)
      f.bar(u,t+.173,.116,.16,.031,.182,0x855340)
    }
  }
  wire(f,[[7.903,y+3.528,.113],[7.716,y+3.558,.197],[7.365,y+3.598,.189],
    [6.575,y+3.51,.196],[5.771,y+3.531,.194],[5.25,y+3.359,.153],[4.76,y+3.063,.128]],.077,terracotta,27)
  wire(f,[[4.771,y+2.955,.102],[4.442,y+2.902,.178],[4.317,y+3.311,.208],[4.237,y+3.37,.211]],.063,coral,14)
  wire(f,[[.055,y+6.338,.174],[2.761,y+6.288,.143],[4.821,y+6.235,.206],
    [6.771,y+6.161,.162],[7.936,y+6.125,.215]],.022,iron)
}
function boutique(f){
  const [x,b,d,h]=cut(2),y=f.grade(x),z=-d+.081
  f.box(x,y-.077,-d/2,b+.029,.244,d+.067,stone)
  f.bar(x,y+h/2,z-.035,b-.019,h,.074,0x79786f)
  for(let i=0;i<25;i++){
    const v=y+.129+.101*i
    f.bar(x,v,z+.023,b-.088,.094,.048,i%5?0x8d8b80:0x8a887c)
    if(i===4||i===7||i===8){
      const p=i===4?-.57:.389
      f.bar(x+p,v-.026,z+.05,.157,.011,.006,0x82644e)
      f.bar(x+p+.095,v-.031,z+.05,.063,.02,.006,0x715946)
    }
  }
  f.bar(x,y+.123,z+.058,b,.087,.068,0x5e6059)
  for(const s of S){
    f.bar(x+s*(b*.5-.013),y+h/2,.071,.12,h,.158,0xb8b29f)
    f.bar(x+s*(b*.5-.045),y+1.336,-d*.437,.042,2.647,d*.88,grey)
  }
  f.bar(x,y+3.198,.074,b,1.283,.131,0xc5bfae)
  for(let i=0;i<61;i++)f.bar(x+(i-30)*(b-.073)/60,y+3.201,.155,.014,1.23,.028,cream)
  f.bar(x,y+3.377,.181,b-.063,.676,.038,0xe1ddcf)
  trim(f,x,y+3.377,.205,b-.132,.586,.043,0xc8bfaa)
  shopText(f,x,y+3.42,.229,b-.296,.451,'Marnamar','#292d21',null,'italic bold 1em "Brush Script MT", cursive')
  shopText(f,x+.601,y+3.197,.229,.568,.182,'Boutique','#2c261b',null,'italic bold 1em Georgia')
  shopText(f,x-.882,y+3.185,.231,.122,.083,'180','#37392c')
  f.bar(x,y+3.854,.102,b+.16,.082,.273,putty)
}
function volunteerDoor(f){
  const [x,b,d]=cut(3),y=f.grade(x),r=b/2,v=y+3.345
  f.box(x,y-.046,-d*.491,b,.285,d+.13,pale)
  f.box(x,y+.147,-d*.669,b,.127,d*.642,'paving')
  f.box(x,y+.232,-d*.75,b,.11,d*.367,stone)
  f.bar(x,y+1.989,-d+.06,b,3.985,.104,0x191719)
  for(const s of S){
    const u=x+s*(b*.5+.108)
    f.box(u,y+1.668,.071,.263,3.357,.197,pale)
    f.box(u+s*.033,y+.547,.073,.374,1.129,.262,pale)
    f.box(u-s*.087,y+2.204,.133,.069,2.308,.135,stone)
    f.bar(x+s*(b*.5-.041),y+1.702,-d*.54,.075,3.389,d*.851,0x696054)
    f.bar(x+s*(b*.5-.104),y+1.58,-d*.757,.043,2.666,d*.317,0x50463d)
    trim(f,x+s*b*.214,y+1.564,-d+.193,b*.37,2.339,.051,0x312a25)
  }
  curvedFill(f,x,v,b,r,d)
  arc(f,x,v,.079,b,r,.155,.212,pale)
  arc(f,x,v,.151,b+.28,r+.137,.064,.136,stone)
  f.solid(x,v,-.241,new T.CircleGeometry(1,29,0,pi).scale(b*.5,r,1),0x281e19)
  arc(f,x,v,-.147,b-.13,r-.066,.056,.081,black)
  arc(f,x,v,-.116,b*.495,r*.495,.033,.046,iron)
  for(let i=1;i<=12;i++){
    const z=i*pi/13
    f.bar(x+r*.479*Math.cos(z),v+r*.479*Math.sin(z),-.157,r*.96,.03,.047,ink,z)
  }
  f.bar(x,v-.022,-.144,b,.115,.143,black)
  // Half-height iron gate at 181. The sightline at eye height continues
  // down the vestibule, well past the gate and the overhanging lamp.
  for(let i=0;i<11;i++)f.bar(x+(i-5)*b*.087,y+.596,-.161,.021,.919,.037,black)
  for(const t of [.208,.956,1.05])f.bar(x,y+t,-.161,b,.049,.056,t===1.05?gold:black)
  f.bar(x,v+r-.067,-.051,.24,.078,.141,iron)
  f.bar(x,v+r-.101,-.026,.177,.029,.108,0xfffcdf)
  f.bar(x+b*.5+.117,y+1.466,.178,.119,.284,.079,black)
  f.ball(x+b*.5+.117,y+1.467,.232,.024,.024,.018,gold)
  const U=x-1.099,V=y+3.408
  f.bar(U,V,.517,.066,.627,.871,0xeeeae0)
  for(const s of S){
    f.bar(U,V+s*.226,.094,.088,.039,.224,iron)
    f.bar(U+s*.04,V+.044,.769,.019,.112,.046,0xb92f27,0,-.514)
    f.bar(U+s*.04,V+.094,.803,.019,.042,.086,0xb92f27)
    shopText(f,U+s*.041,V+.015,.475,.534,.108,'Volunteer Centre','#b02d29',null,'bold 1em Arial',s*pi/2)
    shopText(f,U+s*.041,V-.107,.44,.362,.046,'VALLETTA','#4c4442',null,'1em Arial',s*pi/2)
  }
  f.bar(x-1.075,y+1.558,.174,.196,.149,.049,cream)
  shopText(f,x-1.075,y+1.558,.201,.181,.058,'Volunteer Centre','#a63827')
  plate(f,x+1.078,y+3.046,'181')
  niche(f,x,y,b,d)
}
function rightDoor(f){
  const [x,b,d,h]=cut(4),y=f.grade(x),z=-d+.106
  f.box(x,y-.056,-d/2,b+.016,.246,d+.083,stone)
  f.bar(x,y+h/2,z-.058,b,h,.091,0x1d342a)
  f.bar(x,y+h-.301,z,b-.088,.524,.038,black)
  diamond(f,x,y+h-.301,z+.067,b-.136,.475,3)
  trim(f,x,y+h-.301,z+.065,b-.083,.565,.058,green)
  for(const s of S){
    f.bar(x+s*b*.236,y+1.296,z,b*.456,2.445,.052,0x214032)
    f.ball(x+s*.142,y+1.163,z+.086,.059,.058,.04,gold)
    f.box(x+s*(b/2+.047),y+h/2,.051,.091,h+.061,.115,pale)
  }
  arc(f,x,y+h-.125,.024,b+.413,.572,.071,.141,pale)
  plate(f,x,y+h+.117,'182')
}
function office(f,top){
  const x=12.91,y=f.grade(x),low=y+4.68,high=y+7.954
  const yellow=0xb69249,dark=0x202622
  boutique(f);volunteerDoor(f);rightDoor(f)
  grille(f,5,.579,1.133)
  for(const [u,b,c,q,key]of [[9.822,2.838,yellow,0xc3a367,'amber'],[15.853,2.821,0x344c40,0x455e4d,'green']]){
    ledge(f,u,low,b,.932)
    cases(f,u,low,b,2.523,.971,4,c,q,key)
    sash(f,u,high+.342,1.309,2.69,'stone')
    f.box(u,high-.049,.047,1.66,.553,.184,stone)
    sash(f,u,high+4.15,.775,1.071,'small')
  }
  ledge(f,x,high,2.499,.984,2)
  cases(f,x,high,2.472,2.535,.971,4,dark,0x333c37,'paul')
  f.box(x,high-.512,.064,1.875,.418,.182,stone)
  wire(f,[[7.867,high-.416,.144],[9.786,high-.462,.154],[11.587,high-.511,.199],
    [11.666,high-.21,.965],[12.857,high-.166,.969],[14.139,high-.207,.971],
    [14.233,high-.511,.143],[15.768,high-.488,.141],[17.231,high-.548,.151],
    [18.866,high-1.797,.153]],.019,0x302e2a,38)
  wire(f,[[11.129,low-.308,.163],[11.563,low-.612,.178],[11.907,low-.165,.308],
    [12.888,low-.084,.34],[13.94,low-.161,.273],[14.201,low-.577,.139],
    [14.538,low-.326,.136]],.014,0x52493d,26)
  f.bar(17.896,low+1.592,.076,.327,.361,.128,0xb8b7ae)
  trim(f,17.896,low+1.592,.155,.313,.342,.036,grey)
  f.bar(17.467,low+.363,.14,.291,.307,.276,0xada693)
  f.box(18.013,low-.448,.155,1.778,.183,.372,pale)
  f.box(18.013,low-.592,.117,1.559,.106,.258,stone)
  for(let j=0;j<6;j++)f.bar(18.756,low+.107+j*.058,.088,.255,.034,.032,0x4e4437)
  for(const [a,b]of [[.03,8.164],[8.164,18.902]]){
    f.box((a+b)/2,top-.881,.106,b-a,.128,.274,stone)
    for(let i=0;i<(b-a)/.414;i++)f.box(a+.14+i*.406,top-1.005,.121,.111,.197,.253,pale)
  }
}
function cellar(f){
  const [x,b,d]=cut(8),y=f.grade(x),z=-d+.085
  f.bar(x,y+1.268,z-.03,b,2.535,.047,black)
  f.box(x,y+.111,-d/2,b,.371,d+.056,stone)
  f.box(x,y+1.185,-d/2,b,.211,d+.032,stone)
  for(let i=-2;i<=2;i++)f.bar(x+i*.149,y+.71,-.054,.027,.854,.024,iron)
  for(const a of [.42,.827])f.bar(x,y+a,-.053,b,.025,.029,iron)
  f.bar(x,y+1.912,z+.039,b,1.232,.064,0x252722)
  for(let k=0;k<16;k++)f.bar(x,y+1.359+k*.071,z+.087,b-.078,.044,.061,0x393b32,0,.624)
  trim(f,x,y+1.909,z+.092,b-.039,1.173,.054,black)
  f.bar(x,y+1.939,z+.144,.043,1.093,.072,black)
}
function hangingLamp(f,x,y){
  f.bar(x,y-.201,.089,.123,.562,.148,iron)
  f.bar(x,y,.534,.039,.043,1.069,iron)
  wire(f,[[x,y-.31,.171],[x,y-.362,.212],[x,y-.337,.266],[x,y-.195,.19],
    [x,y-.065,.411],[x,y-.074,.758],[x,y-.121,.834],[x,y-.145,.75],[x,y-.099,.758]],.017,iron,24)
  f.column(x,y+.083,1.029,.035,.051,.182,ink,7)
  f.column(x,y-.068,1.029,.043,.298,.17,ink,4)
  f.column(x,y-.365,1.029,.25,.156,.398,0xe8e6d8,4)
  for(const [a,b]of [[1,0],[-1,0],[0,1],[0,-1]])
    f.bar(x+a*.203,y-.365,1.029+b*.203,.031,.453,.026,iron,-a*.218,b*.218)
  f.column(x,y-.606,1.029,.187,.045,.112,iron,4)
  f.ball(x,y-.686,1.029,.051,.063,.051,ink,7)
}
function flowers(f,u,y,d,colour){
  f.column(u,y+.114,d,.136,.093,.216,ink,9)
  for(let i=0;i<6;i++){
    const a=i*2.4,X=u+Math.cos(a)*.089,D=d+Math.sin(a)*.089
    f.ball(X,y+.263,D,.069,.091,.059,i%2?0x385135:0x52603a,6)
    f.ball(X,y+.312+.077*(i%2),D,.044,.043,.042,colour,6)
  }
}
function lower(f){
  const first=21.807,pair=23.432,gate=25.316
  annaDoor(f,descriptor(cut(6)),0x25241f,0,true)
  annaDoor(f,descriptor(cut(7)),0x1f302c,0,true)
  cellar(f)
  annaDoor(f,descriptor(cut(9)),0x1f2928,.614)
  plate(f,19.89,f.grade(19.89)+3.264,'184')
  // The lower three-pane case sits under, and slightly left of, the
  // five-light balcony. Its stone slab rests on two plain consoles.
  const lo=f.grade(first)+3.602,hi=lo+3.897
  ledge(f,first,lo,2.236,.834,2)
  cases(f,first,lo,2.223,2.329,.854,3,black,0x3d3934)
  ledge(f,pair,hi,3.53,1.006,4,true)
  cases(f,pair,hi,3.521,2.55,1.028,5,0x1f221f,0x383732)
  for(const [u,open]of [[20.392,true],[26.052,false]])sash(f,u,hi+.143,1.125,2.311,'dark',open)
  annaGrate(f,19.925,lo+.256,.699,1.672)
  flowers(f,19.936,lo+1.314,.198,0x993c31)
  const bal=f.grade(gate)+3.839
  f.bar(gate,bal+1.142,.064,.968,2.259,.111,0x25211f)
  trim(f,gate,bal+1.134,.132,.992,2.257,.042,black)
  f.bar(gate,bal+1.151,.106,.046,2.27,.059,iron)
  annaRail(f,gate,bal,1.336,ink,.281,true)
  for(const [i,col]of [0x9f3533,0xce7b39,0xa33931].entries())
    flowers(f,gate+.407*(i-1),bal+.692,.407,col)
  hangingLamp(f,24.432,lo+2.089)
  wire(f,[[18.741,lo+2.301,.122],[19.958,lo+2.224,.121],[20.485,lo+2.176,.153],
    [21.432,hi-.245,.178],[23.691,hi-.211,.132],[24.519,lo+2.197,.154],
    [26.152,lo+1.974,.16],[27.281,lo+2.327,.169]],.019,0x2e2d2b,28)
  // The very tall door under the four-light gallery is 187. The next
  // high gallery, planted balcony and blue hotel doors continue downhill.
  const [x,b,d,h]=cut(10),y=f.grade(x),z=-d+.125
  f.box(x,y-.086,-d*.5,b,.387,d+.09,pale)
  f.bar(x,y+h/2,z-.071,b,h,.125,0x332e24)
  for(const s of S){
    const u=x+s*b*.237
    f.bar(u,y+1.474,z,b*.469,2.73,.058,0x625744)
    for(const [v,H]of [[.411,.421],[1.467,1.509],[2.577,.361]]){
      trim(f,u,y+v,z+.042,b*.387,H,.066,0x534d3a)
      trim(f,u,y+v,z+.074,b*.387-.136,H-.141,.034,0x786a53)
    }
    f.ball(x+s*.196,y+1.389,z+.119,.068,.067,.04,0x443724)
    f.box(x+s*(b/2+.107),y+h*.5,.059,.214,h,.154,stone)
  }
  f.bar(x,y+2.886,z+.062,b,.111,.146,0x5e5241)
  diamond(f,x,y+3.281,z+.114,b-.066,.767,7)
  f.bar(x,y+.797,z+.091,.254,.059,.024,black)
  plate(f,x+b*.5+.181,y+1.739,'187')
  ledge(f,x,7.039,2.656,.813)
  cases(f,x,7.04,2.621,2.626,.887,4,0x1d211f,0x343432)
  sash(f,x,10.197,1.377,2.221,'dark')
}
export function melitaVolunteer(w,face,top){
  const f=annaFrame(w,face)
  corner(f,top)
  office(f,top)
  lower(f)
  crown(f,0,18.917,top,.286)
  f.box(24.36,top-.111,.087,10.877,.199,.241,pale)
  f.finish()
}
