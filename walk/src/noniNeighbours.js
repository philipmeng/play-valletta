import * as T from 'three'
import {glass} from './storefront.js'
import {sheet} from './republic.js'

const pairs=[-1,1],stone='stone',pale='light',old='dark'
const bronze=0x74634b,iron=0x403632,slate=0x4d555b,slateRim=0x6c7479
const shade=0x282521,green=0x162722,black=0x111b18
const weather=q=>['nc-laundry',q.map((v,i)=>v*(i%2?.75:.5))]

// The doors each have a single tall field on each leaf. Paint scuffing is
// strongest on the arched door's bottom rail and the edges of the mouldings.
function leaves(f,x,y,b,h,left){
  const {box,small}=f,c=left?green:0x101d19,rim=left?0x2f4038:0x21362f
  const bottom=Math.min(f.grade(x-b/2),f.grade(x+b/2))-.17
  box(x,(y+bottom)*.5,.161,b+.228,y-bottom,.321,old)
  box(x,y-.022,.18,b+.169,.053,.367,pale)
  box(x,y+h/2,.102,b+.097,h+.036,.114,shade)
  box(x,y+h/2,.157,b,h,.065,c)
  const lo=left?.302:.536,high=h-.139
  for(const s of pairs){
    const a=x+s*b*.251,B=b*.387,H=high-lo,Y=y+(lo+high)/2
    box(a,Y,.191,B+.026,H+.016,.022,black)
    box(a,Y,.204,B-.053,H-.052,.022,c)
    for(const t of pairs){
      small(a+t*B/2,Y,.213,.019,H+.035,.027,rim)
      small(a,Y+t*H/2,.215,B,.026,.028,rim)
      small(a+t*(B/2-.024),Y,.216,.021,H-.025,.016,black)
    }
    const v=y+(left?1.114:1.348)
    f.ball(a,v,.222,.061,.061,.025,0x3b372a,9)
    f.ball(a,v,.253,.043,.044,.045,bronze,9)
    f.ball(a-.012,v+.014,.288,.02,.017,.01,0xa3936e,6)
    for(const j of [.154,.217,.589,.912])f.ball(a+s*(b*.211),y+j*h,.208,.009,.009,.012,iron,5)
  }
  small(x,y+h*.5,.213,.029,h,.024,black)
  small(x,y+lo-.087,.192,b,.025,.019,rim)
  small(x,y+.054,.201,b,.015,.017,left?0x696458:0x28312c)
  f.ball(x+.023,y+(left?1.056:1.426),.224,.019,.029,.015,bronze,6)
  if(left){
    const a=x-b*.25
    box(a,y+h-.337,.227,.223,.059,.045,0x544e40)
    box(a,y+h-.339,.253,.187,.031,.016,0x0a100e)
    small(a,y+h-.308,.254,.221,.013,.024,0x898476)
    for(let i=0;i<20;i++)small(x+Math.sin(i*124.35)*.554,y+.06+(i%6)*.011,.203,.043,.006,.007,0x766e5d)
  }else{
    f.ball(x-b*.25,y+1.486,.217,.114,.043,.012,0x516258,9)
    for(const s of pairs)f.ball(x-b*.25+s*.092,y+1.486,.231,.007,.008,.004,bronze,5)
  }
}
function tube(f,points,r,m){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(path,points.length*2,r,5,false),m)
}
function ellipse(f,x,y,r,h,from,to,thick,d,reach,m){
  const s=new T.Shape()
  s.absellipse(0,0,r+thick,h+thick,from,to,false,0)
  s.absellipse(0,0,r,h,to,from,true,0);s.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(s,{depth:reach,steps:1,bevelEnabled:false,curveSegments:16}),m)
}
export function archedNeighbour(f,centre){
  const {box,grade,small}=f,x=centre-2.765,y=grade(x)+.115,b=1.254,h=2.038
  const spring=y+h,r=b/2,rise=.438
  leaves(f,x,y,b,h,true)
  f.solid(x,spring,.147,new T.CircleGeometry(r,30,0,Math.PI).scale(1,rise/r,1),0x181511)
  // Clipped diagonals follow the elliptical fanlight. Tiny paired hooks at
  // each crossing give the grille its repeated branch pattern.
  const wire=(x0,y0,x1,y1,t,c)=>{
    small(x+(x0+x1)/2,spring+(y0+y1)/2,.189,t,Math.hypot(x1-x0,y1-y0),.017,c,-Math.atan2(x1-x0,y1-y0))
  }
  for(const s of pairs)for(let j=-5;j<=5;j++){
    const k=j*.153,a=1/(r*r)+1/(rise*rise),m=2*s*k/(r*r),t=k*k/(r*r)-1
    const det=m*m-4*a*t
    if(det<=0)continue
    const lo=Math.max(0,(-m-Math.sqrt(det))/(2*a)),hi=(-m+Math.sqrt(det))/(2*a)
    if(hi>lo)wire(k+s*lo,lo,k+s*hi,hi,.012,0x514332)
  }
  for(let k=0;k<5;k++)for(let j=-4;j<=4;j++){
    const u=(j+(k%2)*.5)*.153,v=k*.0765+.015
    if((Math.abs(u)+.046)**2/(r*r)+(v+.039)**2/(rise*rise)>.995)continue
    for(const s of pairs)wire(u,v,u+s*.036,v+.015,.013,0x89765b)
    small(x+u,spring+v,.203,.018,.033,.023,bronze)
  }
  box(x,spring,.202,b+.054,.069,.091,green)
  for(const s of pairs){
    const a=x+s*(r+.135)
    for(let k=0;k<7;k++)box(a,y+(k+.5)*h/7,.11,.25,h/7-.006,.172,k%3?stone:pale)
    box(x+s*(r+.036),y+h/2,.18,.068,h,.109,pale)
    box(x+s*(r+.079),y+h/2,.199,.025,h,.054,stone)
    box(a,y+.083,.136,.245,.267,.219,stone)
    box(a,spring+.021,.139,.284,.094,.269,pale)
  }
  for(const [off,t,d,z,m]of [[0,.062,.092,.149,pale],[.062,.143,.077,.132,stone],[.205,.042,.095,.147,pale]])
    ellipse(f,x,spring,r+off,rise+off,0,Math.PI,t,d,z,m)
  for(let j=1;j<9;j++){
    const a=j*Math.PI/9
    small(x+(r+.148)*Math.cos(a),spring+(rise+.148)*Math.sin(a),.213,.009,.137,.009,0x998773,a-Math.PI/2)
  }
  // A second segmental drip moulding is shallower than the door arch and
  // turns out over a little square stone at each end.
  for(const [v,t,d,z,m] of [[.021,.062,.065,.201,stone],[.084,.041,.082,.226,pale],[.129,.041,.084,.255,stone]]){
    ellipse(f,x,spring-.127,1.064+v,.832+v,.799,Math.PI-.799,t,d,z,m)
    for(const s of pairs)box(x+s*.868,spring-.127+(.832+v+t/2)*.717,.168,.226,t*.91,z+.105,m)
  }
  const u=centre-2.363,V=grade(centre)+3.918
  box(u,V+.472,.076,.713,.985,.089,shade)
  for(const s of pairs)for(const t of pairs)
    box(u+s*.159,V+.451+t*.216,.124,.284,.388,.044,t>0?0x998e79:0xc8bfae)
  for(const k of [-1,0,1]){
    small(u+k*.311,V+.469,.167,.045,.922,.071,green)
    small(u,V+.459+k*.438,.166,.649,.055,.068,green)
  }
  box(u,V-.052,.153,1.198,.065,.282,pale)
}

function carvedKnee(f,u,v){
  // The front volute is connected back to the lintel by a continuous
  // S-shaped stone console. Separate scrolls remain visible from the side.
  const {box}=f,path=new T.Shape()
  path.moveTo(.074,0);path.lineTo(.867,0);path.lineTo(.867,-.1)
  path.bezierCurveTo(1.028,-.247,.901,-.471,.719,-.423)
  path.bezierCurveTo(.571,-.378,.548,-.566,.376,-.592)
  path.lineTo(.117,-.601);path.closePath()
  const g=new T.ExtrudeGeometry(path,{depth:.329,curveSegments:6,bevelEnabled:false}).rotateY(-Math.PI/2)
  f.solid(u+.1645,v,0,g,stone)
  for(const s of pairs){
    const pts=[]
    for(let i=0;i<=18;i++){
      const a=i*.417,r=.161-i*.0078
      pts.push([u+s*.166,v-.261+r*Math.sin(a),.776+r*Math.cos(a)])
    }
    tube(f,pts,.024,pale)
    tube(f,[[u+s*.167,v-.086,.757],[u+s*.167,v-.156,.508],
      [u+s*.167,v-.377,.432],[u+s*.167,v-.559,.225]],.032,pale)
  }
  for(let j=-2;j<=2;j++){
    const t=j*.055
    tube(f,[[u+t*1.14,v-.102,.882],[u+t*.94,v-.247,.956-.025*Math.abs(j)],
      [u+t*.57,v-.363,.817],[u+t*.25,v-.456,.632]],.023,j%2?pale:stone)
    f.ball(u+t,v-.637+.021*Math.abs(j),.322,.042,.067,.04,pale,6)
  }
  for(const [a,b,h,d]of [[-.585,.43,.06,.341],[-.545,.408,.038,.311],[-.047,.441,.088,.923]])
    box(u,v+a,d*.5,b,h,d,pale)
}

export function squareNeighbour(w,f,centre){
  const {box,small,grade}=f,x=centre+3.068,y=grade(x)+.128,h=2.686,b=1.317
  leaves(f,x,y,b,h,false)
  for(const s of pairs){
    const u=x+s*.981
    box(x+s*.71,y+h/2,.14,.109,h+.107,.179,pale)
    box(x+s*.761,y+h/2,.181,.041,h+.054,.14,stone)
    for(let i=0;i<8;i++){
      box(u,y+.159+i*.289,.143,.321,.286,.244,i%4===2?pale:stone)
    }
    box(u,y+.032,.186,.436,.397,.348,old)
    box(u,y+.249,.185,.391,.047,.348,pale)
    box(u,y+.292,.18,.365,.044,.307,stone)
    box(u,y+1.278,.256,.286,1.89,.056,stone)
    box(u,y+2.333,.159,.358,.179,.306,stone)
    carvedKnee(f,u,y+2.979)
    if(s===1)for(const v of [1.663,1.852])f.ball(x+.728,y+v,.26,.027,.046,.031,iron,7)
  }
  for(const [v,t,b,d,m] of [[.035,.094,1.566,.235,pale],[.123,.098,1.595,.272,stone],
    [.195,.058,1.648,.309,pale],[.276,.103,1.683,.317,stone]])
    box(x,y+h+v,d*.5,b,t,d,m)
  const base=y+3.232,depth=.891,width=2.296,H=2.577
  const map=sheet(w,f)
  const apron=weather([1658,1052,1733,1026,1734,1051,1658,1076])
  const pane=weather([1653,846,1749,795,1750,913,1654,965])
  const cheek=weather([1784,790,1848,791,1848,909,1785,911])
  box(x,base+H*.5,depth*.5,width,H,depth,slate)
  map(...apron,x,base+.219,depth+.007,width-.287,.371,{sx:5,sy:2,gain:[.54,.685,.757]})
  map(...pane,x,base+.848,depth+.011,width-.068,H-.921,{sx:6,sy:4,gain:[.75,.929,1.034]})
  glass(w,f,x,base+.869,depth+.018,width-.081,H-.969)
  for(const s of pairs){
    const u=x+s*width/2
    map(...apron,u+s*.005,base+.187,.461,.639,.408,{side:s,gain:.625})
    map(...cheek,u+s*.008,base+.841,.462,.744,H-.938,{side:s,gain:1.11})
    for(const a of [.095,.803])small(u,base+H*.5,a,.046,H,.073,slateRim)
    small(x+s*(width/2-.119),base+.42,.919,.076,.519,.085,slate)
  }
  for(let k=0;k<=3;k++){
    const a=x+(k/3-.5)*(width-.069)
    small(a,base+H/2+.389,depth+.04,.064,H-.787,.069,slate)
    small(a-.022,base+H/2+.397,depth+.066,.026,H-.792,.033,slateRim)
  }
  for(const [v,t,b,m]of [[-.199,.149,.07,stone],[-.107,.064,.128,pale],[-.043,.083,.196,stone],
    [.014,.046,.21,slate],[.097,.111,.116,slateRim],[.172,.054,.075,slate],
    [.635,.072,.085,slate],[.706,.083,.167,slateRim],[.772,.058,.206,slate],[.836,.055,.119,slate],
    [2.112,.076,.079,slate],[H-.039,.081,.086,slate],[H+.019,.044,.154,slateRim],[H+.073,.056,.225,iron]])
    box(x,base+v,depth*.5,width+b,t,depth+b*.785,m)
}
