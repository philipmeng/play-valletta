import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'

// The corner at Old Hospital Street looking downhill on Republic Street.
// Placement photographs and address caveats are in planning/central-store.md.
// The principal textures here come from the two existing north-corner plates.
const source=(key,h)=>q=>[key,q.map((t,k)=>t*960/(k%2?h:1920))]
const near=source('nc-laundry',1280),down=source('hr-houses',1276)
const lights=[
  near([1664,298,1762,201,1759,336,1666,417]),
  near([1250,596,1374,465,1376,626,1250,683]),
  down([1019,841,1059,834,1058,958,1018,954]),
  down([906,99,942,96,943,179,906,175])
]
const cheek=near([1777,198,1882,196,1882,334,1778,329])
const frame=near([1785,377,1877,382,1875,494,1784,492])
const paleFrame=near([1391,709,1531,716,1531,808,1391,803])
const slats=down([642,756,695,755,695,805,642,805])
const timber=down([978,135,1064,75,1066,153,977,213])
const stone='stone',ivory='light',aged='dark',iron=0x373531,coal=0x292728
const cream=0xd6c9ab,blue=0x668eab,oak=0x866342,green=0x2d5149,putty=0x988b72
const lead=0x777670,ochre=0x987744
const both=[-1,1]

export function centralStore(w,f,map){
  row(w,f,map)
}

// Native geometry keeps the sills, noses, individual apron panels, window
// reveals and metal roofs visible at the steep angles in VAL 868 and 870.
const powder=0x9daeba,amber=0xcaa773,dark=0x594d3e,biscuit=0xe0c48c
const wire=(f,pts,r=.012,m=iron,n=13)=>{
  const path=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)))
  f.solid(0,0,0,new T.TubeGeometry(path,n,r,4,false),m)
}
const consoleShape=new T.Shape()
consoleShape.moveTo(0,0);consoleShape.lineTo(1,0);consoleShape.lineTo(1,-.137)
consoleShape.lineTo(.886,-.244);consoleShape.lineTo(.721,-.244)
consoleShape.bezierCurveTo(.56,-.344,.585,-.59,.151,-.678)
consoleShape.lineTo(0,-.678);consoleShape.closePath()
const support=new T.ExtrudeGeometry(consoleShape,{depth:.263,curveSegments:5,bevelEnabled:false})
  .rotateY(-Math.PI/2).translate(.1315,0,0)

function gallery(w,f,map,u,y,b,h,d,n,c,{panels=n,glazing=0,hood=true,open=false,brackets=2}={}){
  const {box}=f,base=.327*h,head=h-.527,pitch=(b-.088)/n
  box(u,y+h/2,d*.491,b-.036,h-.068,d*.964,c)
  const ox=c===powder||c===blue,tail=c===dark||c===oak
  const tint=ox?[.53,.76,.99]:tail?[1.28,.992,.84]:[1.006,.844,.646]
  const cheekWidth=d-.179
  for(const s of both){
    const a=u+s*b*.5
    map(...cheek,a,y+base,.498*d,cheekWidth,h-base-.126,{side:s,gain:1.38,sx:2,sy:2})
    map(...(tail?frame:paleFrame),a,y+.051,d*.495,d-.097,base-.104,{side:s,gain:tint,sx:2,sy:2})
    for(const z of [.045,d-.038])box(a,y+h*.5,z,.07,h-.044,.079,c)
    if(n>3)box(a+s*.013,y+1.385,d*.5,.054,1.002,.045,c)
  }
  for(let j=0;j<panels;j++){
    const width=(b-.107)/panels,x=u+width*(j+.5-panels*.5)
    map(...(tail?frame:paleFrame),x,y+.091,d-.007,width-.052,base-.177,{gain:tint,sx:2,sy:2,mirror:j%2!==0})
    box(x,y+base*.5,d+.012,width-.182,base-.351,.036,c)
    if(tail||c===cream)map(...timber,x,y+base*.5-(base-.437)/2,d+.032,width-.244,base-.437,
      {gain:tail?[.556,.398,.283]:[.96,.839,.661],sx:2,sy:2,mirror:j%2===0})
    if(j)box(x-width*.5,y+base*.5,d+.013,.044,base-.036,.059,c)
  }
  for(let i=0;i<n;i++){
    const a=u+pitch*(i+.5-n*.5),shaded=glazing===4
    map(...(shaded?slats:lights[glazing]),a,y+base,d-.005,pitch-.052,head-base-.046,
      {gain:shaded?[1.13,1.44,1.953]:1.09,mirror:i%2===1,sx:2,sy:2})
    map(...lights[0],a,y+head,d-.003,pitch-.058,h-head-.139,{gain:.663,sx:1,sy:1})
    if(i)box(a-.5*pitch,y+(h+base)*.5,d+.024,.061,h-base,.084,c)
  }
  if(panels===3&&n===6)box(u,y+base*.5,d+.047,b*.566,base-.133,.051,c)
  for(const [z,v,t,bump,m] of [[-.147,.179,.03,.087,stone],[-.044,.087,.044,.112,ivory],
    [.035,.063,.05,.072,c],[base,.087,.027,.077,c],[head,.058,.022,.087,c],
    [h-.106,.144,.039,.09,c],[h-.021,.087,.064,.141,c],[h+.042,.058,.11,.165,tail?dark:c]]){
    box(u,y+z,d*.493,b+bump,v,d+t*2,m)
  }
  if(hood){
    box(u,y+h+.101,d*.545,b+.32,.044,d+.261,tail?0x864744:coal,0,.048)
    for(let i=0;i<=n*3;i++)box(u+(b+.232)*(i/(n*3)-.5),y+h+.136,d*.556,.016,.018,d+.27,0x564b41,0,.047)
  }
  for(let j=0;j<brackets;j++){
    const a=u+(b-.457)*(j/(brackets-1)-.5)
    f.solid(a,y-.237,.007,support.clone().scale(1,.904,d),stone)
  }
  glass(w,f,u,y+base+.013,d+.029,b-.112,h-base-.149)
  if(open){
    // The downhill view from 101 shows the ochre gallery with four
    // consecutive awning sashes open. Single panes elsewhere stay separate.
    for(const light of open===4?[1,2,3,4]:[1]){
      const a=u+pitch*(light+.5-n/2),height=head-base-.1
      const angle=tail?-.641:-.473,dy=height*Math.cos(angle),dz=-height*Math.sin(angle)
      box(a,y+(head+base)/2,d+.037,pitch-.065,height,.021,coal)
      for(const s of both)box(a+s*(pitch/2-.055),y+head-dy*.5,d+.065+dz*.5,.051,height,.053,c,0,angle)
      box(a,y+head-dy,d+.065+dz,pitch-.054,.054,.061,c)
      box(a,y+head-dy/2,d+.066+dz/2,pitch-.102,height-.055,.023,'glass',0,angle)
      if(glazing===4)for(let k=1;k<8;k++)box(a,y+head-dy*k/8,d+.079+dz*k/8,pitch-.141,.019,.024,0xb9b0a2,0,angle)
    }
  }
}
function panes(f,map,x,y,b,h,c,style=0){
  const {box}=f
  box(x,y+h/2,.066,b+.047,h+.051,.106,coal)
  map(...lights[style],x,y+.023,.133,b-.094,h-.066,{gain:.921})
  for(const s of both)box(x+s*(b/2-.033),y+h*.5,.145,.061,h,.052,c)
  box(x,y+h*.444,.148,.048,h*.887,.042,c)
  box(x,y+h*.812,.15,b-.035,.049,.045,c)
  box(x,y-.077,.139,b+.263,.125,.283,stone)
}
function entrance(f,map,u,y,b,h,c,arched=false){
  const {box}=f
  box(u,y+h/2,.079,b+.126,h+.139,.131,aged)
  box(u,y+h/2,.142,b,h,.053,coal)
  if(arched){
    const cap=new T.Shape(),r=b/2
    cap.moveTo(-r-.098,0);cap.absellipse(0,0,r+.098,.594,Math.PI,0,true)
    cap.lineTo(r,0);cap.absellipse(0,0,r,.47,0,Math.PI,false);cap.closePath()
    f.solid(u,y+h,.083,new T.ExtrudeGeometry(cap,{depth:.128,bevelEnabled:false,curveSegments:8}),ivory)
    f.solid(u,y+h,.162,new T.CircleGeometry(r,19,0,Math.PI).scale(1,.47/r,1),coal)
    for(let j=1;j<8;j++){
      const a=j*Math.PI/8,d=r*Math.cos(a),v=.462*Math.sin(a)
      box(u+d*.5,y+h+v*.5,.19,.021,Math.hypot(d,v),.029,c,-Math.atan2(d,v))
    }
  }
  for(const s of both){
    const x=u+s*b*.24
    box(x,y+h*.5,.17,b*.471,h-.069,.066,c)
    for(const [a,k] of [[.28,.387],[.732,.409]]){
      box(x,y+a*h,.215,b*.396,h*k,.041,0x514638)
      box(x,y+a*h,.239,b*.356,h*k-.062,.023,c)
    }
    f.ball(u+s*.106,y+h*.492,.284,.041,.043,.058,0xb0965e,5)
  }
  box(u,y+.057,.15,b+.177,.125,.369,ivory)
}
function railing(f,x,y,b,d,m,diagonal=false){
  const {box}=f
  box(x,y-.121,d*.452,b+.106,.212,d+.207,stone)
  box(x,y-.053,d*.487,b+.184,.101,d+.208,ivory)
  for(const h of [.055,.824,.927])box(x,y+h,d,b,.037,.039,m)
  const n=Math.ceil(b/(diagonal?.483:.147)),s=b/n
  for(let k=0;k<n;k++)for(const j of (diagonal?both:[1])){
    box(x-b/2+(k+.5)*s,y+.452,d,.022,diagonal?Math.hypot(.767,s):.878,.022,m,diagonal?j*Math.atan2(s,.767):0)
    if(diagonal)box(x-b/2+k*s,y+.479,d,.016,.862,.025,m)
  }
  for(const i of both){
    const a=x+i*b*.5
    for(const v of [.057,.926])box(a,y+v,d/2,.034,.04,d,m)
    for(let j=1;j<=4;j++)box(a,y+.472,d*j*.25,.029,.912,.031,m)
  }
}

function laundry(f,x,y,d,b,colors,long=false){
  for(const s of both)f.box(x+s*b*.49,y,.5*d,.028,.032,d+.061,lead)
  const at=t=>y-.112*(1-(t*2-1)**2)
  wire(f,[[x-b/2,y,d],[x,y-.112,d+.057],[x+b/2,y,d]],.009,iron,10)
  colors.forEach((color,j)=>{
    const t=(j+.5)/colors.length,u=x+b*(t-.5),a=b/colors.length,h=long?.623+j*.077:.385+j%3*.17
    const g=new T.PlaneGeometry(a*.977,h,9,6),pos=g.attributes.position,uv=g.attributes.uv
    for(let i=0;i<pos.count;i++){
      const k=1-uv.getY(i),r=uv.getX(i)
      pos.setXYZ(i,pos.getX(i)-.059*k*k,pos.getY(i)+Math.cos(8*r+j)*.024*k,
        .032*Math.cos(17*r+2.76*j)+.079*Math.sin(k*Math.PI*.692))
    }
    g.computeVertexNormals()
    f.solid(u,at(t)-h/2,d+.038,g,color)
    for(const s of both)f.box(u+s*a*.333,at(t),d+.049,.018,.087,.023,0xc2a474,s*.112)
  })
}

// Reconstructed historic lettering. No photograph or commercial logo is
// copied into the canvas. Signs are the April 2018 arrangement only.
function sign(w,f){
  if(!w.mats.centralStoreMarks){
    const canvas=document.createElement('canvas')
    canvas.width=1024;canvas.height=1024
    const c=canvas.getContext('2d')
    const ink='#233c34',paper='#ece9d8'
    function field(x,y,b,h,col){c.fillStyle=col;c.fillRect(x,y,b,h)}
    function text(str,x,y,size,width,font='Arial,sans-serif',col=ink){
      c.textAlign='center';c.textBaseline='middle'
      c.font='bold '+size+'px '+font;c.fillStyle=col;c.fillText(str,x,y,width)
    }
    field(0,0,1024,1024,paper)
    c.strokeStyle=ink;c.lineWidth=9;c.strokeRect(9,10,1006,284)
    text('Selekta',222,158,122,374,'Arial,sans-serif','#cfa837')
    text('Selekta',215,152,122,374,'Arial,sans-serif','#347954')
    text('CENTRAL',720,94,127,536);text('STORE',725,223,103,427)
    field(7,325,487,456,'#d9d6c2')
    field(13,332,475,303,'#eadbb3')
    c.strokeStyle='#4c463c';c.lineWidth=7;c.strokeRect(7,325,487,456)
    field(7,632,487,8,ink)
    text('CENTRAL STORE',252,700,58,446,'Georgia,serif')
    for(let j=0;j<11;j++)field(132+j*17,464-Math.cos(j*.9)*23,7,22+(j%3)*14,'#877956')
    field(530,326,484,688,'#f1eee2')
    c.lineWidth=6;c.strokeStyle='#534f46';c.strokeRect(532,329,478,680)
    c.fillStyle='#ab3d30';c.beginPath();c.arc(626,433,69,0,2*Math.PI);c.fill()
    c.fillStyle='#304f7c';c.beginPath();c.arc(626,433,54,0,2*Math.PI);c.fill()
    c.strokeStyle='#ab3d30';c.lineWidth=17;c.beginPath();c.moveTo(579,391);c.lineTo(671,479);c.stroke()
    text('EXCEPT FOR',846,401,38,278);text('LOADING',846,457,48,262)
    field(700,520,169,73,ink);field(613,541,82,54,ink)
    for(const x of [657,828]){c.fillStyle=ink;c.beginPath();c.arc(x,600,22,0,7);c.fill()}
    text('MON - FRI',775,669,48,347);text('07:00 - 17:00',775,741,59,396)
    field(543,777,449,6,ink);field(567,813,106,121,'#2d6284')
    text('P',620,879,95,86,'Arial,sans-serif',paper)
    text('RESIDENTS',832,859,48,291)
    for(let i=0;i<3;i++)field(706,910+i*14,244-i*12,3,'#76726d')
    field(12,812,472,190,'#d1cabc');text('199',255,912,146,366,'Georgia,serif')
    for(let j=0;j<290;j++)field((j*419)%1024,(j*137)%1024,3+j%17,1+j%4,'#82765d29')
    const map=new T.CanvasTexture(canvas)
    map.anisotropy=8;map.colorSpace=T.SRGBColorSpace
    w.mats.centralStoreMarks=new T.MeshStandardMaterial({name:'Central Store · painted plates',map,roughness:.862,side:T.DoubleSide})
  }
  return (i,u,y,d,b,h,side=0)=>{
    const [a,t,width,height]=[[3,3,1018,297],[4,322,493,462],[527,321,492,695],[16,815,462,184]][i]
    const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
    for(let j=0;j<4;j++)uv.setXY(j,(a+width*uv.getX(j))/1024,1-(t+height*(1-uv.getY(j)))/1024)
    f.solid(u,y,d,g.rotateY(side*Math.PI/2),'centralStoreMarks')
  }
}
function corner(w,f,map){
  const {box,grade}=f,y=grade(2.67),label=sign(w,f)
  box(2.133,y+1.702,.044,4.197,3.576,.089,aged)
  box(5.751,y+1.729,.047,3.219,3.644,.084,ivory)
  // The narrow pale arched entrance is closed. No illuminated shop or goods.
  entrance(f,map,2.967,y,1.625,2.317,putty,true)
  for(let i=0;i<9;i++)box(2.967+(i-4)*.172,y+1.171,.273,.163,2.264,.039,i%2===0?0x89816e:0x908674)
  box(2.968,y+1.123,.31,.051,2.163,.059,lead)
  box(2.966,y+1.032,.345,.34,.093,.051,iron)
  label(3,3.939,y+2.237,.127,.241,.098)
  box(1.216,y+2.642,.163,1.287,1.07,.213,iron)
  label(1,1.216,y+2.642,.274,1.222,1.016)
  box(.319,y+2.648,.107,.387,.639,.117,0xe4dfca)
  box(.319,y+2.844,.176,.308,.173,.022,0x4a7083)
  for(let k=0;k<5;k++)box(.319,y+2.667-k*.052,.17,.255,.017,.02,lead)
  entrance(f,map,4.796,grade(4.796),.991,2.647,0x868579)
  entrance(f,map,6.641,grade(6.641),1.086,2.641,0x408ba5)
  panes(f,map,4.876,y+4.18,1.088,1.973,lead)
  panes(f,map,6.568,y+4.03,1.099,2.079,blue,2)
  for(const s of both){
    const a=6.568+s*.756
    box(a,y+5.054,.193,.388,2.084,.088,blue)
    map(...slats,a,y+4.114,.238,.308,1.887,{gain:[.326,1.556,2.931],sx:1,sy:2})
    for(let i=0;i<18;i++)box(a,y+4.154+.106*i,.256,.328,.039,.045,0x477e91,0,.291)
  }
  gallery(w,f,map,2.239,y+3.94,2.469,2.556,.864,3,powder,{glazing:0})
  gallery(w,f,map,2.747,y+7.346,4.466,2.636,1.025,6,biscuit,{glazing:4,panels:3,brackets:4,open:4})
  gallery(w,f,map,2.222,y+10.716,3.216,2.592,.889,4,dark,{glazing:0,panels:3})
  gallery(w,f,map,2.205,y+14.021,3.23,2.347,.867,4,cream,{glazing:1,hood:false})
  for(const s of both)box(2.222+s*1.601,y+11.805,1.075,.029,.041,1.873,iron,0,-.21)
  wire(f,[[.617,y+11.997,1.971],[1.86,y+11.798,1.991],[3.825,y+11.997,1.972]],.008,0x4a433b)
  for(let i=0;i<6;i++)box(.861+i*.069,y+11.949-i*.009,1.991,.027,.079,.021,i%2?0x7e4e36:0xb29568)
  box(.286,y+12.412,.428,.569,.529,.61,0x8b6d4d)
  for(let j=0;j<7;j++)box(.277,y+12.243+j*.058,.751,.422,.029,.041,iron)
  for(const [u,h] of [[5.557,7.744],[4.654,11.041],[6.466,11.043],[4.654,14.273],[6.466,14.273]]){
    panes(f,map,u,y+h,1.137,1.992,lead)
    if(h>13)railing(f,u,y+h,1.693,.584,0x806142,true)
  }
  wire(f,[[.037,y+3.683,.239],[1.354,y+3.596,.289],[3.754,y+3.511,.353],[7.52,y+3.625,.205]],.02)
  wire(f,[[.187,y+3.648,.187],[.27,y+8.388,.193],[.257,y+10.332,.195],[.478,y+10.991,.207],[.285,y+12.572,.331]],.018)
  // Scrolled support and the pendant in VAL 868, clear of the festoons.
  const x=3.707,h=y+7.807
  wire(f,[[x-.515,h+.572,.188],[x,h+.049,3.352],[x+.391,h+.474,8.301]],.016)
  wire(f,[[x-.134,h+.132,3.343],[x-.223,h+.238,3.343],[x,h+.337,3.35],[x+.171,h+.243,3.358],[x+.029,h-.028,3.356],[x,h-.282,3.356]],.021)
  f.column(x,h-.334,3.353,.083,.266,.245,iron,12)
  f.ball(x,h-.442,3.353,.203,.203,.196,0x817d67,10)
}

function row(w,f,map){
  corner(w,f,map)
  const {box,grade}=f,y=grade(10.862),axes=[8.708,11.472,14.362,17.247,20.084]
  // VAL 870: two low rectangular openings, a console-supported balcony at
  // the formal entrance, and two ochre enclosures at the far end.
  for(const [j,x] of axes.entries()){
    const g=grade(x)
    if(j===2){
      entrance(f,map,x,g,1.772,2.912,dark,true)
      for(const s of both){
        const u=x+s*.979
        f.column(u,g+1.678,.582,.177,.203,3.117,stone,12)
        w.block(...f.at(u,.582),.472,.472,f.yaw)
        for(const v of [.158,.292,3.065,3.213])box(u,g+v,.579,.471,.153,.474,ivory)
      }
      railing(f,x,g+3.42,2.543,.986,iron)
      entrance(f,map,x,g+3.39,1.441,2.338,dark)
      box(x,g+5.913,.216,1.839,.138,.386,stone)
      for(const s of both)f.solid(x+s*.778,g+5.803,.042,support.clone().scale(.631,.613,.444),ivory)
    }else if(j<2){
      entrance(f,map,x,g,1.338,2.734,j===0?green:dark)
      panes(f,map,x,y+4.431,1.167,1.753,iron)
      if(j===0){
        for(let i=-3;i<=3;i++)box(x+i*.152,y+5.318,.218,.021,1.749,.029,coal)
        for(let i=0;i<9;i++)box(x,y+4.574+i*.162,.228,1.168,.027,.036,iron)
      }else{
        box(x,g+3.021,.364,1.673,.066,.593,0x6c6958,0,.28)
        box(x,g+2.892,.642,1.674,.122,.051,0x524d42)
      }
    }else{
      entrance(f,map,x,g,1.337,2.535,j===3?putty:oak,j===3)
      panes(f,map,x,y+3.923,1.086,1.952,oak)
    }
    if(j<4){
      const h=y+7.092
      panes(f,map,x,h,1.311,2.403,j===2?ochre:lead,2)
      for(const s of both)box(x+s*.692,h+1.231,.151,.112,2.656,.183,ivory)
      box(x,h-.075,.171,1.775,.143,.326,stone)
      if(j>1)box(x,h+2.689,.178,1.784,.191,.395,stone)
    }
    panes(f,map,x,y+10.617,1.216,2.083,putty,j%2)
    railing(f,x,y+10.631,j<2?1.902:1.419,j<2?.718:.289,j<2?0x9e764e:cream,true)
    if(j>=2){
      panes(f,map,x,y+14.04,1.106,1.967,dark)
      railing(f,x,y+14.02,1.227,.382,lead)
    }else panes(f,map,x,y+13.81,1.028,1.191,putty)
  }
  railing(f,18.688,y+3.713,5.399,1.048,iron)
  gallery(w,f,map,19.945,y+3.807,2.241,2.362,.739,3,biscuit,{panels:1,glazing:1,brackets:2})
  gallery(w,f,map,19.971,y+7.069,3.271,2.732,.994,4,amber,{glazing:1,panels:2,open:true})
  box(14.651,y+13.526,.134,14.327,.251,.329,stone)
  box(14.651,y+13.345,.121,14.327,.067,.338,aged)
  laundry(f,10.015,y+7.427,.944,3.842,[0x343740,0x222935,0x242833,0x363539,0x292928,0x1b2531,0x232026,0x1c2029,0x202023])
  laundry(f,11.493,y+11.923,1.143,.849,[0xd2cebc,0x962835])
  laundry(f,14.462,y+15.224,.763,1.149,[0x333137,0x992438,cream])
  laundry(f,17.258,y+15.09,.787,.925,[0xdfd6bc,0xf3e4c6],true)
  laundry(f,19.952,y+8.827,1.352,2.831,[cream,0xd8b27e,0x888e98,0x35426b,0x222335],true)
  wire(f,[[7.572,y+10.158,.201],[10.754,y+9.689,.196],[15.133,y+9.767,.221],[21.712,y+10.244,.195]],.015)
  wire(f,[[13.224,y+13.384,.137],[13.337,y+10.088,.236],[13.659,y+6.32,.338],[15.671,y+5.427,.381],[17.582,y+6.626,.243]])
  for(const x of [7.703,13.452,20.919])box(x,grade(x)+2.967,.216,.232,.279,.145,0xa39983)
}

// The long soft-drink panel is on the Old Hospital Street return. Its small
// counterpart on Republic Street sits below the lowest powder-blue gallery.
// The four wall bays are still supplied by the peninsula's existing mass.
export function centralReturn(w,f,bays){
  const map=sheet(w,f),label=sign(w,f),{box,grade,L}=f
  const off=d=>L-d,limit=L*4/bays.length,y=grade(L)
  const b=off(2.032),c=off(6.169),g=grade(b)
  for(const [l,r] of [[0,3.74],[3.74,7.223],[7.223,10.176],[10.176,limit]]){
    if(r<=l)continue
    const x=off((l+r)*.5),base=grade(x)-.471
    box(x,base+2.195,.059,r-l-.006,4.391,.072,l<7.2?aged:stone)
    box(x,base+4.467,.11,r-l,.074,.136,iron)
  }
  // The laterally lit balcony view shows a flush plaster patch right
  // down to the paving here, with exposed courses low on the corner.
  box(b+.464,g+1.392,.094,2.515,2.939,.064,0x998976)
  for(let i=0;i<6;i++){
    const h=.126+.216*Math.cos(i*2.444)**2
    box(b-1.419+i*.412,g+h/2,.129,.406,h,.053,i%3?aged:stone)
  }
  box(b-.055,g+.33,.157,.176,.211,.048,0x8e8171)
  box(b-.055,g+.334,.186,.129,.17,.036,0xc6bdad)
  box(b-1.087,g+2.048,.149,.314,1.655,.047,0x544f4d)
  box(b+.464,g+3.26,.126,2.619,.704,.144,iron)
  label(0,b+.464,g+3.26,.204,2.574,.649)
  box(off(.459),g+3.984,.149,.665,.37,.047,0xc2b9a4)
  // Worn, irregularly patched lower courses and the deep stone corner.
  for(let i=0;i<14;i++){
    const b=i%2?.524:.731
    box(off(b/2),y+.246+i*.477,.041,b,.468,.115,i<9?aged:stone)
    if(i===8||i>11)continue
    const w0=.543+.127*Math.cos(i*1.093)
    box(off(4.691+Math.sin(i*.731)*.332),g+.089+i*.41,.084,w0,.396,.071,i%3===1?stone:aged)
  }
  const pole=off(1.347),h=grade(pole)
  f.column(pole,h+1.527,.788,.024,.036,3.092,lead,8)
  box(pole,h+2.296,.808,.442,.667,.069,iron)
  label(2,pole,h+2.296,.846,.436,.656)
  w.block(...f.at(pole,.791),.095,.104,f.yaw)
  // Slender black bollards along the corner. No parked vehicles are fixed
  // against either frontage.
  for(const u of [off(.514),off(2.792)]){
    const a=grade(u)
    f.column(u,a+.374,.766,.043,.076,.777,iron,8)
    f.column(u,a+.721,.766,.086,.079,.076,coal,9)
    f.ball(u,a+.781,.766,.073,.067,.073,iron,7)
    w.block(...f.at(u,.769),.207,.207,f.yaw)
  }
  panes(f,map,c,grade(c)+1.156,1.047,1.546,lead)
  for(let i=-2;i<=2;i++)box(c+i*.19,grade(c)+1.924,.204,.032,1.531,.029,iron)
  for(const [x,base] of [[b,y+6.397],[c,y+3.53]]){
    panes(f,map,x,base,1.294,1.836,lead)
    panes(f,map,x,y+10.194,1.291,1.948,lead)
    if(x===c)panes(f,map,x,y+6.911,1.096,1.982,iron)
  }
  panes(f,map,b,y+13.838,1.268,1.821,lead)
  railing(f,b,y+6.235,1.974,.751,iron)
  box(b,y+8.401,.554,1.861,.048,1.189,coal,0,.297)
  for(const s of both){
    box(b+s*.43,y+6.686,.705,.8,.73,.086,0x494331)
    box(b+s*.862,y+8.302,.517,.036,.037,1.116,iron,0,-.123)
    box(b+s*.854,y+8.511,.082,.088,.282,.099,iron)
  }
  const a=off(9.355),z=grade(a)
  panes(f,map,a,z+2.211,1.149,2.426,lead)
  gallery(w,f,map,a,z+6.859,2.891,2.534,.852,4,putty,{panels:1,glazing:0})
  gallery(w,f,map,a,z+10.3,2.838,2.532,.867,4,cream,{panels:2,glazing:1})
  const far=off(12.428),s=grade(far)
  entrance(f,map,far,s,1.382,2.657,oak)
  gallery(w,f,map,far,s+3.935,2.151,2.44,.716,3,amber,{glazing:3})
  panes(f,map,far,s+7.384,.934,1.977,lead)
  panes(f,map,far,s+10.604,1.106,1.71,lead)
  wire(f,[[off(.046),y+3.914,.157],[b,g+3.765,.223],[c,grade(c)+3.144,.218],[far,s+3.073,.141]],.021)
}
