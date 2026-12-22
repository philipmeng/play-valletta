import {hospitalCorner} from './hospitalCorner.js'
import {centralStore} from './centralStore.js'
import {redBalcony} from './northRedDoor.js'
import * as T from 'three'
import {sheet} from './republic.js'
import {glass,surface} from './storefront.js'

// The 2012 and 2013 cameras look uphill from the North Street intersection.
// The two edges wind in opposite directions. All coordinates in the photo
// register below are on the unaltered 1920 px Commons previews.
const pale='light',rock='stone',iron='iron',black=0x292420,limestone=0xe5d3ac
const bone=0xe2dfcd,lemon=0xd3ab64,rose=0xb38769,powder=0xadb7b1,
  chalk=0xe3d2ac,sky=0x26518b,grey=0x807468,teal=0x285449,oxide=0x674939
const both=[-1,1]
const source=(key,h)=>q=>[key,q.map((x,k)=>960*x/(k%2?h:1920))]
const west=source('nc-republic',1276),east=source('nc-laundry',1280)
const boards=[
  // Paint, glazing, side light, boarded base, vertical divisions, transom.
  [lemon,west([794,394,940,453,940,557,794,510]),west([745,399,784,395,784,500,745,506]),west([803,538,854,555,854,602,803,585]),5,0],
  [bone,west([1108,468,1151,488,1151,575,1108,554]),west([1065,455,1099,453,1099,546,1065,548]),west([1108,572,1150,591,1150,643,1108,623]),3,1],
  [rose,west([1101,216,1140,246,1140,344,1101,313]),west([1062,195,1095,190,1095,292,1062,302]),west([1104,317,1140,344,1140,391,1104,369]),3,1],
  [grey,east([1661,229,1769,106,1768,338,1662,427]),east([1778,91,1888,97,1886,335,1778,328]),east([1786,392,1876,400,1877,497,1787,492]),3,1],
  [chalk,east([1250,598,1374,465,1375,626,1250,682]),east([1395,469,1523,472,1525,666,1392,660]),east([1391,709,1531,716,1531,808,1391,803]),6,1],
  [powder,east([905,786,924,766,924,863,906,869]),east([928,755,961,758,961,849,928,846]),east([927,871,961,871,960,925,926,924]),4,1],
  [sky,west([1339,171,1363,210,1363,274,1339,243]),west([1312,154,1335,151,1337,216,1310,216]),west([1313,219,1336,216,1337,244,1314,248]),4,1]
]
const wallLight=west([442,126,635,221,634,307,442,239])
const pane=west([283,62,389,114,388,251,282,218])
const shade=west([778,91,808,112,808,221,778,198])
const fan=west([1,607,134,623,135,665,1,650])
const sign=west([79,572,102,578,102,594,79,590])
const awning=west([388,542,642,585,642,621,394,594])
const notice=west([268,689,295,690,295,767,268,774])
const corbel=new T.Shape()
corbel.moveTo(.07,0)
corbel.lineTo(1,0);corbel.lineTo(1,-.11);corbel.lineTo(.82,-.255)
corbel.lineTo(.69,-.255);corbel.bezierCurveTo(.68,-.52,.51,-.64,.345,-.64)
corbel.lineTo(.07,-.64);corbel.closePath()
const bracket=new T.ExtrudeGeometry(corbel,{depth:.255,bevelEnabled:false,curveSegments:2}).rotateY(-Math.PI/2)
const line=(f,x,y,z,a,b,c,t,m)=>{
  const dx=a-x,dy=b-y,dz=c-z,h=Math.hypot(dx,dy,dz)
  if(h<.0001)return
  const shape=new T.CylinderGeometry(t,t,h,5,1,true)
  shape.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx,dy,dz).divideScalar(h)))
  f.solid((x+a)/2,(y+b)/2,(z+c)/2,shape,m)
}

function arch(f,x,y,a,h,col,reach=.118){
  const curve=new T.Shape()
  curve.moveTo(-a,0);curve.absellipse(0,0,a,h,Math.PI,0,true,0)
  curve.lineTo(-a,0)
  f.solid(x,y,reach,new T.ShapeGeometry(curve,7),col)
  const rim=new T.Shape()
  rim.moveTo(-a-.098,0);rim.absellipse(0,0,a+.098,h+.112,Math.PI,0,true,0)
  rim.lineTo(a,0);rim.absellipse(0,0,a,h,0,Math.PI,false,0);rim.closePath()
  f.solid(x,y,.07,new T.ExtrudeGeometry(rim,{depth:reach+.013,bevelEnabled:false,curveSegments:5}),pale)
}

function gallery(w,f,map,x,y,b,h,style,depth=.904,options={}){
  const [colour,face,cheek,board,panes,fanlight]=boards[style]
  const paint=options.paint??colour,n=options.panes??panes
  const base=h*(style===0?.338:.299),paneH=h-base-.12
  const {box}=f
  box(x,y+h*.5,depth*.5,b,h,depth,paint)
  map(...face,x,y+base,depth+.009,b-.086,paneH,{sx:4,sy:3,gain:style===1?.77:1})
  glass(w,f,x,y+base+.031,depth+.014,b-.117,paneH-.063)
  const count=options.panels??(n===6?3:n===5?2:n)
  for(let i=0;i<count;i++){
    const u=x+((i+.5)/count-.5)*(b-.09)
    map(...board,u,y+.055,depth+.007,(b-.135)/count,base-.133,{sx:2,sy:2})
  }
  for(let i=0;i<=n;i++)box(x+(b-.062)*(i/n-.5),y+base+paneH*.5,depth+.033,i===0||i===n?.074:.044,paneH,.076,paint)
  // Separate side frames are the first parts seen on the uphill approach.
  for(const s of both){
    const u=x+s*(b*.5+.007)
    map(...cheek,u,y+base,depth*.524,depth-.135,paneH,{side:s,sx:2,sy:2})
    map(...board,u,y+.055,depth*.524,depth-.135,base-.146,{side:s,sx:2,sy:2})
    box(u,y+h*.46,.12,.064,h*.9,.08,paint)
    box(u,y+base+paneH*.5,depth*.667,.041,paneH,.041,paint)
  }
  for(const [v,band,extra,m] of [[-.16,.16,.075,rock],[-.058,.086,.116,pale],[.007,.067,.049,paint],[base,.073,.065,paint],
    [base+paneH*(fanlight?.761:.541),.049,.035,paint],[h-.068,.117,.081,paint],[h+.021,.067,.166,paint],[h+.087,.048,.203,style===3?black:oxide]]){
    box(x,y+v,depth*.5,b+2*extra,band,depth+2*extra,m)
  }
  for(const i of (options.corbels===4?[-.399,-.132,.132,.399]:b>3?[-.39,0,.39]:[-.355,.355]))f.solid(x+i*b+.1275,y-.197,0,bracket,pale)
}
function rail(f,x,y,b,d=.773,h=.9,col=iron){
  const {box}=f
  box(x,y-.129,d*.51,b+.098,.2,d+.102,rock)
  box(x,y-.035,d*.51,b+.221,.075,d+.18,pale)
  for(const a of [0,.132,h])box(x,y+a,d,b,.044,.058,col)
  const n=Math.ceil(b/.155)
  for(let i=0;i<=n;i++)box(x+b*(i/n-.5),y+h*.5,d,.023,h,.028,col)
  for(const s of both){
    for(const a of [.08,h])box(x+b*s*.5,y+a,d*.5,.043,.052,d,col)
    for(let k=1;k<=3;k++)box(x+b*s*.5,y+h*.5,d*k/4,.029,h,.029,col)
    box(x+b*s*.36,y-.304,d*.342,.171,.218,d*.727,rock,0,.22)
  }
}
function turret(f,x,y){
  f.column(x,y-.116,.12,.502,.399,.191,pale,14)
  f.column(x,y-.338,.12,.382,.103,.285,rock,12)
  for(let k=0;k<=10;k++){
    const point=n=>[x+.468*Math.cos(n*.1*Math.PI),.117+.468*Math.sin(n*.1*Math.PI)]
    const [u,d]=point(k)
    f.box(u,y+.428,d,.024,.89,.026,iron)
    if(k<10){
      const [a,c]=point(k+1)
      for(const t of [.07,.719,.86])line(f,u,y+t,d,a,y+t,c,.018,iron)
    }
  }
}

function windowBay(f,map,x,y,b=1.08,h=1.889,shutters=false){
  f.box(x,y+h*.5,.072,b+.172,h+.237,.116,pale)
  f.box(x,y+h*.5,.133,b+.05,h+.051,.043,black)
  map(...pane,x,y,.156,b,h,{gain:1.13})
  f.box(x,y+h*.5,.175,.054,h,.057,bone)
  f.box(x,y+h*.55,.174,b,.035,.04,bone)
  f.box(x,y-.086,.149,b+.335,.14,.32,pale)
  if(shutters)for(const s of both){
    map(...shade,x+s*.666*b,y,.185,b*.318,h,{mirror:s>0})
    f.box(x+s*.666*b,y+h*.51,.213,b*.319,.048,.053,grey)
  }
}
function door(f,map,x,y,b,col,arched,gate=false){
  const h=arched?2.277:2.65
  f.box(x,y+h*.5,.08,b+.26,h+.056,.115,gate?0x9e9b8e:rock)
  f.box(x,y+h*.5,.146,b+.051,h+.018,.052,black)
  f.box(x,y+h*.5,.179,b,h,.046,col)
  if(arched){
    arch(f,x,y+h,b*.5,.38,black,.166)
    if(gate)map(...fan,x,y+h-.02,.182,b,.346,{outer:t=>Math.sqrt(1-(2*t-1)**2),sx:14})
  }else f.box(x,y+h+.099,.136,b+.296,.168,.23,pale)
  for(const s of both){
    const panel=new T.Color(col).multiplyScalar(.711).getHex()
    for(const t of [.26,.74])f.box(x+s*b*.245,y+t*h,.207,b*.359,.364*h,.034,panel)
    f.ball(x+s*.168,y+h*.48,.258,.053,.056,.07,gate?bone:0xac8755,5)
  }
  f.box(x,y+h*.52,.215,.025,h*.949,.042,black)
  f.box(x,y+.028,.18,b+.175,.087,.347,pale)
  if(gate){
    map(...sign,x+.183,y+h+.508,.148,.23,.126)
    for(let k=-5;k<=5;k++)f.box(x+k*b*.09,y+.393,.309,.026,.762,.026,iron)
    f.box(x,y+.792,.309,b+.049,.051,.058,iron)
  }
}

// The photos show three separate racks at different heights, blue sheets and
// smaller dark garments. Side folds and the outline belong to the cloth mesh.
function washing(f,x,y,b,d,colors,long=false){
  for(const s of both)f.box(x+s*b/2,y,d/2,.034,.036,d,oxide)
  line(f,x-b/2,y,d,x+b/2,y,d,.011,iron)
  for(let i=0;i<colors.length;i++){
    const span=b/colors.length,u=x+span*(i+.5)-b*.5
    const h=(long&&i===2?1.631:.51+.42*Math.abs(Math.sin(2.1*i+3*x)))
    const cloth=new T.PlaneGeometry(.87*span,h,7,5),p=cloth.attributes.position
    for(let j=0;j<p.count;j++){
      const t=cloth.attributes.uv.getX(j),v=1-cloth.attributes.uv.getY(j)
      p.setXYZ(j,p.getX(j)+.028*Math.sin(i+x*2)*v+.026*Math.cos(t*9)*v,p.getY(j)+.035*v*Math.sin(t*7+i),
        .03*Math.cos(t*16+i)+.083*Math.sin(v*Math.PI*(i%2?1:1.37))+.139*v)
    }
    cloth.computeVertexNormals()
    f.solid(u,y-h/2+.012,d,cloth,colors[i])
    for(const s of both)f.box(u+s*span*.31,y,d,.021,.084,.047,limestone,s*.14)
  }
}
function festoon(f,x,y,width){
  const n=12
  for(let i=0;i<n;i++){
    const at=k=>[x+.128*k,y-.45*Math.sin(k*Math.PI/n),width*k/n]
    const [u,a,d]=at(i)
    line(f,u,a,d,...at(i+1),.009,black)
    if(!i)continue
    f.box(u,a-.059,d,.021,.119,.021,black)
    f.column(u,a-.14,d,.031,.042,.082,iron,5)
    f.ball(u,a-.212,d,.051,.062,.051,i%2?0xad403f:0xf4de9e,6)
  }
}
function shop(f,map,u,y){
  const {box}=f
  box(u,y+1.344,.079,3.502,2.68,.106,0xa47448)
  arch(f,u,y+2.64,1.667,.479,0x69442d,.118)
  box(u,y+1.288,.132,3.089,2.559,.076,0x302821)
  for(let i=0;i<14;i++)box(u,y+1.456+i*.082,.186,3.07,.079,.026,0x415448)
  for(const s of both){
    box(u+s*1.516,y+1.35,.224,.117,2.596,.102,oxide)
    for(let k=0;k<4;k++){
      box(u+s*.981,y+.203+k*.334,.199,.876,.046,.152,grey)
      for(let j=0;j<5;j++)f.column(u+s*.981+(j-2)*.131,y+.343+k*.334,.231,.037,.054,.23,[rose,teal,lemon,powder][(j+k)%4],6)
    }
    box(u+s*1.884,y+2.998,.857,.038,.063,1.501,iron,0,.175)
  }
  map(...notice,u-1.686,y+1.48,.153,.239,.708)
  box(u,y+3.186,.9,3.997,.059,1.807,bone,0,.22)
  box(u,y+2.854,1.776,3.988,.285,.049,bone)
  map(...awning,u,y+2.719,1.807,3.936,.278)
  box(u,y+2.708,1.791,3.983,.027,.064,0x9d5145)
}
function south(w,f,map){
  const z=x=>f.grade(x)
  // A patched wall and a grey door precede the shop. The mobile vendor in
  // the foreground obscures the shop floor, so only permanent fittings remain.
  const y=z(3.52)
  map(...wallLight,3.132,y+3.11,.068,6.241,3.986,{sx:5,sy:5,gain:.82})
  f.box(3.126,y+7.122,.086,6.246,.077,.108,0x97785a)
  door(f,map,1.02,z(1.02)+.05,1.324,0xc5c7b5,true,true)
  shop(f,map,4.067,y)
  // The corner house has a second cast-iron balcony on this street.
  redBalcony(w,f,2.16,z(0)+4.07,true)
  washing(f,2.53,y+4.692,1.526,1.024,[0x242430,0x7b4725,bone])
  for(const x of [1.715,4.584])for(const h of [7.697,10.868])windowBay(f,map,x,y+h,1.082,1.769,h<10)
  gallery(w,f,map,8.255,y+3.73,3.218,2.429,0)
  windowBay(f,map,8.127,y+6.777,1.33,2.259,true)
  rail(f,8.217,y+6.76,3.122,.817)
  windowBay(f,map,8.479,y+10.188,1.29,1.98)
  for(const x of [7.21,9.263])door(f,map,x,z(x)+.064,1.195,x<8?teal:grey,x<8)
  // The short curved rail beside the three square galleries repeats at
  // every storey. A taller stack of narrower painted boxes follows.
  for(const [x,n] of [[13.665,0],[19.53,1]]){
    const a=z(x)
    door(f,map,x-.681,a+.083,1.186,n?grey:teal,true)
    door(f,map,x+1.11,a+.102,1.334,n?powder:oxide,false)
    for(let k=0;k<3;k++){
      const q=a+3.826+k*3.541
      gallery(w,f,map,x,q,2.355,2.758,n?[1,3,4][k]:[1,2,1][k],.871)
      windowBay(f,map,x-2.016,q+.156,.812,1.928)
      if(k||n)turret(f,x-2.016,q+.073)
    }
    if(n)windowBay(f,map,x,a+14.211,1.185,1.627)
  }
  hospitalCorner(w,f,map)
  for(const x of [3.5,13.86,27.16,41.612])festoon(f,x,z(x)+6.575,8.611)
}

function north(w,f,map){
  // VAL 871 and 872 show the next two houses from across the street.
  // A door on the left of the second image also appears on the right
  // of the first. Keep one shared red doorway and one iron balcony.
  const {box,grade}=f
  const crimson=0x802237,claret=0x702132,taupe=0x706860,ivory=0xd4bb87
  function pediment(x,y,b){
    box(x,y+.08,.156,b,.175,.297,rock)
    box(x,y+.193,.183,b+.127,.084,.368,pale)
    for(const s of both)box(x+s*b*.362,y-.091,.174,.139,.211,.274,rock,0,.31)
  }
  function fanlight(x,y,b,c,spokes=9){
    door(f,map,x,y,b,c,true)
    const v=y+2.277
    for(let j=1;j<spokes;j++){
      const a=Math.PI*j/spokes
      line(f,x,v,.205,x+b*.5*Math.cos(a),v+.388*Math.sin(a),.205,.012,iron)
    }
    box(x,v,.201,b+.11,.067,.106,c)
    for(const s of both){
      box(x+s*(b*.5+.116),y+1.126,.125,.169,2.287,.209,pale)
      box(x+s*(b*.5+.116),y+.243,.134,.231,.505,.32,rock)
      box(x+s*(b*.5+.108),v,.131,.26,.108,.32,pale)
    }
    box(x,v+.431,.194,.117,.167,.119,pale)
  }
  // A narrow transition from the dry racks to the grey double stack.
  for(const [i,x] of [23.258,25.908].entries()){
    const a=grade(x)
    door(f,map,x,a+.08,1.241,i?taupe:teal,!!i)
    for(let k=0;k<4;k++){
      const q=a+3.863+3.369*k
      windowBay(f,map,x,q,1.196,1.981,k===1)
      if((k===1&&!i)||(k===2&&i))rail(f,x,q,1.78,.486,.88,0x77593f)
    }
    if(!i)washing(f,x,a+8.631,1.833,.9,[0x5f8292,0xe7e1d7,0xbdb9aa,0x34333e])
  }
  const greyBay=29.035,g=grade(greyBay)
  fanlight(greyBay,g+.122,1.663,0x563d30,13)
  for(const d of [3.68,7.176]){
    gallery(w,f,map,greyBay,g+d,2.313,2.747,3,.961,{paint:taupe,panels:1})
    // Galeotti's second frame resolves both dark aprons and their
    // separate side panels. The first frame still supplies the glazing.
    const q=d>5?[433,181,465,162,465,202,433,222]:[433,349,466,330,466,367,433,386]
    surface(f,['fn-grey',680,453,q],greyBay,g+d+.174,.982,1.836,.411)
    // A single deeply recessed apron below the three lights.
    for(const k of [-1,1]){
      box(greyBay,g+d+.395+k*.225,1.002,1.952,.047,.057,taupe)
      box(greyBay+k*.944,g+d+.395,1.002,.056,.47,.057,taupe)
    }
  }
  for(const s of both){
    const x=greyBay+s*.959
    windowBay(f,map,x,g+11.109,.963,1.79)
    pediment(x,g+12.931,1.364)
  }
  box(30.61,g+17.908,-1.3,.755,1.437,.774,rock)
  box(30.61,g+18.672,-1.3,.928,.122,.93,pale)
  // Two separate doors lie under the lower cream enclosure. The higher
  // five-light gallery is carried on four limestone brackets.
  const b=33.73,h=grade(b)
  door(f,map,32.37,grade(32.37)+.081,1.202,0xcab386,false)
  fanlight(34.734,grade(34.734)+.08,1.381,0xc3ae87)
  for(let j=-3;j<=3;j++)box(32.37+j*.165,h+2.521,.217,.023,.455,.02,iron)
  for(const x of [31.985,35.549]){
    windowBay(f,map,x,h+3.445,.563,.91)
    box(x,h+3.836,.185,.489,.753,.047,0x39332c)
  }
  arch(f,b,h+7.489,1.196,.643,0x715a3f,.151)
  gallery(w,f,map,b,h+4.21,2.982,2.858,4,.907,{paint:ivory,panes:4,panels:2})
  gallery(w,f,map,b+.232,h+9.222,3.695,2.82,3,1.007,{paint:0x847b6d,panes:5,panels:3,corbels:4})
  const u=b+.347
  for(const s of both)box(u+s*.341,h+6.109,1.181,.048,1.093,.054,bone,0,-.487)
  box(u,h+6.109,1.181,.651,1.062,.038,'glass',0,-.487)
  box(u,h+5.63,1.45,.726,.061,.046,bone)
  // Number 190. One low open iron balcony, the broad cream box, then a
  // much smaller crimson one with its outer leaf propped out for shade.
  const a=37.944,z=grade(a),centre=41.52,r=44.85
  fanlight(a,z+.086,1.466,crimson)
  windowBay(f,map,a,z+3.613,1.361,1.826)
  rail(f,a,z+3.609,2.212,.885,1.021,iron)
  for(const s of both)f.solid(a+s*.665+.127,z+3.337,0,bracket,pale)
  box(a-.281,z+4.034,.491,1.146,.759,.493,0x8d6d42)
  for(let j=0;j<7;j++)box(a-.701+j*.146,z+4.036,.749,.104,.688,.028,0x805736)
  windowBay(f,map,a,z+7.16,1.476,2.517)
  pediment(a,z+9.769,2.129)
  fanlight(centre-.397,grade(centre)+.128,1.519,0x967454)
  pediment(centre-.397,z+3.186,2.048)
  gallery(w,f,map,centre+.518,z+6.368,4.565,2.755,4,1.007,{paint:ivory,corbels:4})
  pediment(centre+.338,z+9.624,2.538)
  fanlight(r,grade(r)+.09,1.374,0x817163)
  gallery(w,f,map,r,z+3.194,1.979,2.232,3,.672,{paint:claret,panels:2})
  for(const s of both)box(r+s*.809,z+5.296,.995,.042,.652,.051,crimson,0,-1.204)
  box(r,z+5.287,1.001,1.63,.657,.036,0xd1b599,0,-1.204)
  box(r,z+5.176,1.284,1.687,.035,.077,claret)
  const pipe=46.309
  f.column(pipe,z+5.932,.133,.037,.051,11.937,0x8b765a,9)
  for(let j=0;j<8;j++)box(pipe,z+.32+j*1.468,.154,.151,.049,.099,iron)
  line(f,28.222,g+3.77,.094,35.973,h+3.482,.106,.023,iron)
  line(f,35.973,h+3.482,.106,46.272,z+3.085,.11,.023,iron)
  centralStore(w,f,map)
}

export function northCorner(w,f,bays,roof){
  const map=sheet(w,f),uphill=f.tx<0
  // Each interval shares a cornice but sits at its own sampled height. The
  // wall extends inwards to conceal the step above the existing low block.
  const ends=uphill?[0,6.254,10.596,15.793,21.652,27.891,34.87,39.067,43.19,f.L]:
    [0,7.384,14.915,21.888,31.318,38.215,42.651,f.L]
  for(let i=1;i<ends.length;i++){
    const a=ends[i-1],b=ends[i],u=(a+b)*.5,span=b-a
    const bay=bays[Math.min(bays.length-1,Math.floor(u*bays.length/f.L))]
    const g=f.grade(u),bottom=Math.min(roof-.062,g-1.7)
    const target=(uphill?[13.748,14.432,15.754,16.64,17.452,15.881,17.655,17.714,17.193]:
      [16.971,15.466,17.749,17.623,13.83,12.122,12.122])[i-1]
    const top=g+target+.18*Math.max(-1,Math.min(1,bay.roof-g-target))
    // The North Street return starts with a recessed arched door.
    const depth=(uphill?i===1:i===ends.length-1)?1.113:3.794
    f.box(u,(top+bottom)*.5,.029-depth/2,span+.001,top-bottom,depth,i%3===1?pale:rock)
    for(const [dy,h,d] of [[-.576,.129,.159],[-.256,.25,.248],[-.093,.098,.398],[.01,.089,.48]])
      f.box(u,top+dy,.04,span+.02,h,d,dy<-.3?rock:pale)
    // Patinated water pipes, joints and a service wire below the first sills.
    f.column(a+.093,(top+g)*.5,.124,.043,.043,top-g,oxide,6)
    for(let k=1;k<target-1;k+=3.1)f.column(a+.094,g+k,.124,.061,.061,.097,oxide,6)
    f.box(u,g+3.062,.163,span,.031,.038,black)
  }
  if(uphill)south(w,f,map)
  else north(w,f,map)
}
