import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {glass,surface} from './storefront.js'

// At the no-entry signs stand facing the co-cathedral. The wall on your
// right is edge 7, drawn from the cathedral BACK to the Melita junction.
// The first coordinate in zach is the distance east of Gambrinus instead.
const lot=730430041, length=Math.hypot(316.47-245.43,.07)
const melita=[
  [2.218,2.052,2.878,3.184,'gambrinus'],
  [5.396,2.248,2.404,3.154,'kirpo'],
  [8.652,1.516,1.073,3.011,'house'],
  [11.956,2.459,2.677,3.37,'crown'],
  [15.381,3.054,1.846,3.406,'stationer'],
  [18.655,2.354,2.563,3.221,'agius'],
  [20.715,.914,.947,2.554,'white']
]
const zach=[
  [2.743,2.286,.908,2.982,'side'],
  [5.65,2.22,2.163,3.011,'watch'],
  [8.826,2.381,2.282,3.045,'goods'],
  [12.01,2.372,2.281,3.125,'goods'],
  [14.311,1.332,1.036,2.981,'house'],
  [17.153,2.847,2.752,3.109,'watch'],
  [20.616,2.497,2.614,3.109,'watch'],
  [23.061,1.322,.644,2.869,'blue'],
  [25.361,1.377,.838,2.879,'paired'],
  [28.041,2.208,2.775,3.094,'reno'],
  [31.248,2.628,2.407,3.137,'case'],
  [33.698,1.264,1.022,2.979,'door'],
  [36.051,2.176,2.393,3.021,'goods'],
  [39.188,2.318,2.284,3.021,'goods'],
  [41.627,1.404,.88,2.808,'door'],
  [45.216,2.186,2.044,3.312,'consul'],
  [48.636,1.281,.766,2.766,'grille'],
  [51.927,1.493,.849,3.08,'grille'],
  [55.077,2.146,2.313,3.463,'gollcher'],
  [58.246,1.485,.923,3.089,'grille'],
  [61.669,2.427,2.511,3.113,'goods'],
  [64.984,2.417,2.413,3.113,'watch'],
  [length-2.66,2.568,2.624,3.192,'goods']
].reverse().map(([t,...p])=>[length-t,...p])
const plain=row=>row.map(c=>c.slice(0,4))
const saw={0:plain(melita),7:plain(zach)}
export function melitaEastCuts(id,e){if(id===lot)return saw[e]}

const stone='stone',pale='light',age='dark',S=[-1,1],{sin,cos,PI}=Math
const soot=0x262423,coal=0x171818,brass=0xb39860,warm=0xe7d3a4,silver=0xadaca2,pearl=0xe9e3d4,
  oak=0x905034,mahogany=0x672b19,sepia=0x72553e,shadow=0x55483b,toffee=0xaa794d,
  claret=0x6e3023,clay=0xc19461,sand=0xd2b681,ivory=0xded1af,linen=0xb9a88c,
  blue=0x1a3770,iron=0x453f31,green=0x2f4436,sage=0x727b62,blackwood=0x242d2c
function rim(f,x,y,z,b,h,t,paint,d=.036){
  for(const s of S){
    f.bar(x+s*(b-t)/2,y,z,t,h,d,paint)
    f.bar(x,y+s*(h-t)/2,z,b-2*t,t,d,paint)
  }
}
function panel(f,x,y,z,b,h,c,line=ivory){
  f.bar(x,y,z,b,h,.04,c)
  rim(f,x,y,z+.022,b,h,.04,shadow)
  rim(f,x,y,z+.057,b-.058,h-.058,.038,line,.049)
}
function axes(f,a,b,y,z,h,d,paint){
  f.box((a+b)/2,y,z,b-a,h,d,paint)
}
// The surveyed roof breaks sit on top of the common, lower shell, with a
// shared corner. They end well before the shops cut into Merchants Street.
function fabric(f,a,b,base,top,depth,omitCap=false,corner=false){
  const w=b-a
  if(!omitCap&&top>base){
    // Follow both actual edge directions where the walls meet at 88.6°.
    const start=corner?depth*.02452:0
    const path=new T.Shape([new T.Vector2(0,0),new T.Vector2(w,0),
      new T.Vector2(w,depth),new T.Vector2(start,depth)])
    f.solid(a,base,0,new T.ExtrudeGeometry(path,{depth:top-base,bevelEnabled:false}).rotateX(-PI/2),stone)
  }
  for(const [v,h,d,col]of [[.05,.16,.24,pale],[-.061,.086,.34,stone],[-.199,.193,.283,age],
    [-.338,.106,.185,pale],[-.415,.041,.117,stone]])axes(f,a,b,top+v,d*.43,h,d,col)
  for(let j=0;j<Math.floor(w/.644);j++){
    const u=a+w*(j+.5)/Math.floor(w/.644)
    f.box(u,top-.267,.145,.188,.194,.204,stone)
  }
}
function band(f,a,b,y){
  axes(f,a,b,y,.062,.106,.164,pale)
  axes(f,a,b,y-.089,.044,.078,.122,stone)
  axes(f,a,b,y+.077,.081,.047,.211,pale)
}
function bracket(f,x,v,d,c=stone,scale=1){
  // A bracket behind the front edge, stepped at the head and rounded under.
  const q=new T.Shape()
  q.moveTo(0,0);q.lineTo(0,-.693);q.lineTo(.181*d,-.679)
  q.bezierCurveTo(.256*d,-.626,.245*d,-.511,.365*d,-.456)
  q.bezierCurveTo(.613*d,-.394,.704*d,-.276,.74*d,-.18)
  q.lineTo(.885*d,-.135);q.lineTo(.919*d,0);q.closePath()
  const g=new T.ExtrudeGeometry(q,{depth:.208,bevelEnabled:false,curveSegments:4})
  g.rotateY(-PI/2).scale(1,scale,1)
  f.solid(x+.104,v,.019,g,c)
  f.box(x,v-.039,.47*d,.259,.126,.958*d,pale)
  f.box(x,v-.686*scale,.106,.221,.074,.19,c)
}
function pipe(f,x,y,top,col=0x68513c){
  f.column(x,(y+top)/2,.095,.044,.041,top-y,col,9)
  for(let k=y+.353;k<top;k+=2.764)f.column(x,k,.095,.058,.057,.102,iron,8)
}
// A modelled timber reveal, two tall opening lights and separate jalousies.
function light(f,x,y,b,h,c=ivory,shutters=0){
  const mid=y+h/2
  f.bar(x,mid,.038,b+.1,h+.067,.109,shadow)
  f.bar(x,mid,.108,b-.11,h-.116,.04,shutters===2?coal:0x494640)
  for(const s of S){
    f.box(x+s*(b/2+.081),mid,.063,.162,h+.162,.164,stone)
    f.bar(x+s*b*.231,mid,.122,b*.412,h-.14,.023,s<0?0x363b39:0x545249)
    if(shutters===2)continue
    f.bar(x+s*b*.239,y+h*.7,.145,b*.432,h*.446,.024,s<0?0x777267:0x827f74)
    if(shutters===1){
      const u=x+s*(b*.699+.06)
      f.bar(u,mid,.123,b*.39,h,.104,c)
      rim(f,u,mid,.185,b*.39,h,.056,iron)
      for(let j=0;j<15;j++)f.bar(u,y+.103+(h-.216)*j/14,.188,b*.39-.099,.035,.037,blackwood,0,.358)
    }
  }
  rim(f,x,mid,.16,b,h,.073,c,.06)
  f.bar(x,mid,.169,.064,h,.062,c)
  if(shutters===2){
    for(let j=1;j<20;j++)f.bar(x,y+j*h/20,.157,b-.102,.057,.048,c,0,.376)
  }else for(const t of [.33,.67])f.bar(x,y+h*t,.153,b,.038,.061,c)
  f.box(x,y-.061,.09,b+.284,.117,.232,pale)
  f.box(x,y+h+.132,.089,b+.358,.18,.222,stone)
  f.box(x,y+h+.249,.114,b+.438,.07,.267,pale)
}
// Small samples of real reflected light in the neighbouring gallery on
// Melita. No sign, door or entire window is copied from a different shop.
const gleams=[[395,835,409,825,409,879,395,889],[693,654,728,651,730,715,690,718],
  [836,669,860,674,863,737,842,731],[177,1031,186,1023,186,1068,177,1077]]
function gallery(f,x,y,b,h,c,edge,n=4,d=.928,base=true,sideTone=c){
  const foot=h*.267,head=h*.163
  f.box(x,y-.087,d*.487,b+.18,.189,d+.113,base?pale:age)
  if(base){
    const count=b>3.55?4:b>2.23?3:2
    for(let j=0;j<count;j++)bracket(f,x+b*.823*(j/(count-1)-.5),y-.191,d,stone,y<6.7?.593:1)
  }
  f.bar(x,y+h*.5,d*.499,b,h,d,c)
  for(const [v,t,w,z,col]of [[.046,.084,.045,.048,shadow],[.131,.081,.052,.053,edge],
    [foot,.078,.062,.078,edge],[foot+.066,.052,.036,.057,c],
    [h-head,.087,.05,.044,c],[h-.145,.123,.114,.126,edge],[h-.023,.075,.181,.188,shadow]]){
    f.bar(x,y+v,(d+z)/2,b+w,t,d+z,col)
  }
  // Each floor has its own pane divisions and a darker transom. Separate
  // return lights make the boxes read from the foot of the narrow street.
  const count=n<4?1:3
  for(let j=0;j<count;j++){
    const size=count===1?.894:j===1?.417:.205, px=count===1?0:(j-1)*.346
    panel(f,x+b*px,y+(foot+.127)/2,d+.016,b*size,foot-.224,sideTone,edge)
  }
  const y0=y+foot+.104,y1=y+h-.247,w=(b-.145)/n
  for(let j=0;j<n;j++){
    const u=x+(j-(n-1)/2)*w
    f.bar(u,(y0+y1)/2,d+.019,w-.034,y1-y0,.035,[0x534f46,0x454746,0x656056,0x393b37][(j+Math.round(y*2))%4])
    f.bar(u,y1-head*.486,d+.044,w-.055,head*.634,.018,j%2?0x777467:0x757368)
    const pick=(j+Math.round(y*2))%4
    surface(f,['msh-tiffany',1267,1900,gleams[pick]],u,y0+.038,d+.041,w-.071,y1-y0-head*.944-.035)
    rim(f,u,(y0+y1)/2,d+.058,w,y1-y0,.037,c)
    f.bar(u,y1-head*.904,d+.074,w,.053,.04,edge)
    f.bar(u,(y0+y1-head)/2,d+.051,w,.03,.036,c)
    if(j%2===1)f.bar(u-w/2,(y0+y1)/2,d+.079,.056,y1-y0,.045,edge)
  }
  for(const s of S){
    const u=x+s*(b*.5+.007)
    f.bar(u,(y0+y1)/2,d*.521,.036,y1-y0,d*.79,0x484941)
    f.bar(u,y+foot*.51,d*.516,.037,foot*.543,d*.682,sideTone)
    for(const a of [.134,.523,.914])f.bar(u,(y0+y1)/2,d*a,.076,y1-y0,.07,edge)
    for(const v of [y1-head*.906,(y0+y1-head)/2])f.bar(u,v,d*.527,.061,.061,d*.828,c)
    f.bar(x+s*b*.485,y+h/2,d+.064,.081,h-.062,.077,edge)
  }
}
function railing(f,x,y,b,d,col,style=0){
  // Bowed Juliet balcony, or a straight run between a box and the side wall.
  const bow=style!==1,N=style===2?10:12
  function pt(t){return [x+t*b/2,d-(bow?.258*t*t:0)]}
  function strip(a,v,k,h,u,z,c=col){
    const [p,r]=pt(a),[q,s]=pt(k)
    const dx=q-p,dz=s-r,dy=h-v
    const g=new T.BoxGeometry(Math.hypot(dx,dy,dz)+.008,u,z)
    g.rotateZ(Math.atan2(dy,Math.hypot(dx,dz)));g.rotateY(-Math.atan2(dz,dx))
    f.solid((p+q)/2,y+(v+h)/2,(r+s)/2,g,c)
  }
  for(const s of S){
    const [u,t]=pt(s)
    for(const v of [.075,.885])f.bar(u,y+v,t/2,.047,.041,t,col)
    f.bar(u,y+.48,t*.55,.032,.818,.035,col)
  }
  if(bow){
    const plan=new T.Shape()
    plan.moveTo(-b*.525,0);plan.lineTo(b*.525,0)
    for(let j=N;j>=0;j--){const [a,r]=pt(j*2/N-1);plan.lineTo((a-x)*1.05,-r-.057)}
    plan.closePath()
    f.solid(x,y-.156,0,new T.ExtrudeGeometry(plan,{depth:.156,bevelEnabled:false}).rotateX(-PI/2),pale)
    bracket(f,x,y-.174,d*.77,stone,y<6.7?.414:1)
  }
  for(const v of style===2?[.072,.239,.405,.571,.737,.893]:[.078,.885]){
    const n=bow?8:1
    for(let j=0;j<n;j++)strip(-1+j*2/n,v,-1+(j+1)*2/n,v,.042,.052)
  }
  for(let j=0;j<=N;j++){
    const t=j*2/N-1,[u,z]=pt(t)
    if(style===2&&j%5)continue
    f.bar(u,y+.48,z,.024,.848,.024,col)
    if(style===2||j===N)continue
    const t1=t+2/N
    strip(t,.479,(t+t1)/2,.579,.017,.022)
    strip((t+t1)/2,.579,t1,.479,.017,.022)
    strip(t,.479,(t+t1)/2,.379,.017,.022)
    strip((t+t1)/2,.379,t1,.479,.017,.022)
    if(j%2===0){
      const [p,r]=pt((t+t1)/2)
      for(const v of [.16,.807])f.solid(p,y+v,r,new T.TorusGeometry(.063,.012,4,10),col)
    }
  }
}
const cornerRoof=18.806,watchRoof=20.465
function melitaUpper(f,top){
  const split=10.266
  fabric(f,0,split,top,cornerRoof,10.81,false,true)
  fabric(f,split,f.L,top,watchRoof,8.31)
  const v=6.553
  band(f,0,split,v-.196)
  for(let j=0;j<3;j++){
    const y=v+3.952*j
    gallery(f,5.396,y,2.881,3.446,[linen,0xc2ab85,0xd6bf97][j],ivory,4,1.042,j===0,
      [0xc9bfaa,0xcdb890,0xdccaad][j])
    for(const x of [2.214,8.68]){
      light(f,x,y+.025,1.276,2.691,j?linen:ivory)
      if(!j)railing(f,x,y,1.787,.67,ivory)
      else if(j===2)for(let n=-4;n<=4;n++)f.bar(x+n*.141,y+.346,.211,.015,.707,.026,iron)
      if(j===2)f.bar(x,y+.661,.209,1.367,.041,.043,iron)
    }
  }
  pipe(f,10.213,2.94,18.54)
  pipe(f,3.859,2.681,17.71,0x967657)
  // No. 163 and the stationer's share three full-width balconies. Pale open
  // side runs and enclosed central lights stand on independent masonry arms.
  const p=15.446,width=8.674
  for(let j=0;j<3;j++){
    const y=7.733+4.082*j,b=3.074
    const edge=[0xc8b99f,0x8d7156,0xc4af8e][j],c=[0xc9bb9e,0x73583e,0xd3bd99][j]
    f.box(p,y-.137,.564,width,.216,1.174,stone)
    f.box(p,y-.023,.573,width+.087,.089,1.243,pale)
    for(let k=-4;k<=4;k++)bracket(f,p+k*.993,y-.218,1.208)
    gallery(f,p,y,b,3.516,c,edge,4,1.074,false,c)
    if(!j)for(let k=-1;k<=1;k++)for(let n=0;n<13;n++)f.bar(p+k*.933,y+1.11+n*.146,1.164,.885,.122,.041,c,0,.274)
    for(const s of S){
      light(f,p+s*2.994,y+.055,1.319,2.84,edge,j===2?2:0)
      railing(f,p+s*(b*.5+(width-b)/4),y,(width-b)*.5-.056,1.142,j===1?iron:0x958365,1)
    }
  }
  for(const t of [7.361,19.43])band(f,split,f.L,t)
  pipe(f,20.943,6.422,20.032)
}
// The numbered stretch on Zachary has a long lower office range in the
// middle. Offices 18/19 are further along than the dining room at no. 10.
function zacharyUpper(f,top){
  const u=t=>f.L-t
  const fronts=[[0,10.81,cornerRoof],[10.81,15.18,15.55],[15.18,23.34,16.789],
    [23.34,33.959,18.148],[33.959,42.244,15.55],[42.244,50.12,15.951],
    [50.12,59.775,19.123]]
  for(const [i,[a,b,h]]of fronts.entries()){
    fabric(f,u(b),u(a),top,h,6.285,!i)
    band(f,u(b),u(a),i===0?6.357:i===3?6.178:6.054)
    if(i>0)pipe(f,u(a),2.432,h-.42,i%2?0x88775e:iron)
  }
  // Return of the same honey-coloured stone and worn timber at the café.
  for(let j=0;j<3;j++){
    const v=6.553+3.952*j
    const x=u(2.699)
    light(f,x,v+.061,1.406,2.646,sepia,j===1?2:0)
    if(!j)railing(f,x,v,1.718,.654,0x845739)
    if(j!==1)gallery(f,u(5.829),v,2.594,3.219,j?0xb99f79:0x967552,linen,4,.919)
    else light(f,u(5.829),v,1.294,2.513,sepia,1)
    light(f,u(8.981),v+.05,1.302,2.662,sepia)
  }
  for(const y of [6.328,10.469])light(f,u(12.842),y,1.536,2.75,blackwood,1)
  for(const t of [16.496,19.386,22.099]){
    light(f,u(t),6.213,1.284,2.647,green,t===16.496?1:0)
    light(f,u(t),12.108,1.241,2.633,ivory)
  }
  gallery(f,u(18.716),9.13,4.378,2.739,0xb99c71,ivory,6,.906)
  railing(f,u(22.099),6.213,1.62,.668,iron)
  // The lamp and Lavazza blade give a scale reference for the pale bay,
  // darker bay and receding boxes in VAL 980, 1590 and 1931.
  gallery(f,u(24.687),6.275,2.172,3.187,0x9e805c,linen,3,.874)
  for(const [i,t] of [24.687,27.798,31.318].entries()){
    light(f,u(t),14.152,1.291,2.391,i===1?sepia:ivory)
    if(i!==1)light(f,u(t),10.18,1.407,2.568,ivory,i===0?1:0)
  }
  light(f,u(27.798),6.287,1.355,2.629,ivory)
  gallery(f,u(27.798),10.132,2.631,3.223,linen,ivory,4,.984)
  gallery(f,u(31.318),6.22,2.29,3.201,ivory,0xe4d3b2,3,.914)
  railing(f,u(31.318),10.145,1.594,.644,iron)
  for(const t of [35.632,38.88,41.025]){
    if(t!==35.632)light(f,u(t),6.231,1.188,2.447,blackwood)
    light(f,u(t),10.469,1.238,2.53,t===38.88?linen:green)
  }
  gallery(f,u(35.632),6.22,2.223,2.926,blackwood,0x47534a,3,.864)
  // Institutional openings under the plain, shuttered office range.
  for(const t of [43.608,45.871,48.547]){
    light(f,u(t),6.368,1.177,2.372,green,t===48.547?1:0)
    light(f,u(t),10.836,1.236,2.351,green,2)
  }
  // No. 19 — two half-round horizontal rails either side of the long
  // five-light brown gallery, over a pale lower façade and dark balcony.
  const mid=u(55.145)
  for(const s of S){
    const a=mid+s*3.13
    light(f,a,6.337,1.307,2.457,pearl)
    light(f,a,11.331,1.328,2.711,pearl)
    railing(f,a,11.351,1.931,.842,pearl,2)
  }
  light(f,mid,6.464,1.824,2.909,sepia)
  railing(f,mid,6.473,2.428,.812,iron)
  gallery(f,mid,11.361,3.921,3.181,0x7b5135,0xb28454,5,.989)
  band(f,u(59.775),u(50.12),15.426)
  plazaReturn(f,u(59.775),top)
  for(const [a,b,level]of [[0,10.81,17.971],[15.18,23.34,15.882],[23.34,33.959,17.292],
    [33.959,42.244,13.726],[42.244,50.12,14.989]])band(f,u(b),u(a),level)
}
// A single locally drawn atlas for the signs. Rectangles 0–10 are
// horizontal. The long SEIKO blade occupies the independent right strip.
function lettering(w){
  if(w.mats.melitaPaint)return
  const cv=document.createElement('canvas');cv.width=1024;cv.height=2048
  const q=cv.getContext('2d')
  q.textAlign='center';q.textBaseline='middle';q.lineWidth=4
  function line(k,v,str,font,ink,W=713){
    q.fillStyle=ink;q.font=font;q.fillText(str,378,k*160+v,W)
  }
  q.fillStyle='#201e1e';q.fillRect(0,0,756,160)
  q.strokeStyle='#cdbb8a';q.strokeRect(12,8,732,144)
  line(0,59,'GAMBRINUS','900 92px Arial,sans-serif','#8b7650',596)
  line(0,54,'GAMBRINUS','900 89px Arial,sans-serif','#e6d195',593)
  line(0,123,'〰    EST. 1919    〰','bold 33px Arial,sans-serif','#eee3cc',590)
  line(1,82,'K  I  R  P  O','bold 128px Arial,sans-serif','#b5904b',685)
  line(2,57,'E  MAISTRE','95px Georgia,serif','#532b1e',652)
  line(2,125,'S T A T I O N E R','bold 40px Georgia,serif','#42241c',564)
  line(3,62,'J. AGIUS & BROS','bold 78px Arial,sans-serif','#dec594')
  line(3,126,'W A T C H E S','33px Arial,sans-serif','#d8c79d')
  line(4,48,'SwissWATCH','italic 72px Georgia,serif','#f3eee4')
  line(4,113,'CLUB   CERTIFIED WATCHES','43px Georgia,serif','#eee8df')
  line(5,71,'RENO’S','bold 97px Georgia,serif','#3d4738')
  line(5,132,'C A F F È','29px Georgia,serif','#524735')
  line(6,94,'LAVAZZA','bold 86px Arial,sans-serif','#ffffff',715)
  line(7,80,'18','bold 141px Georgia,serif','#fff6de',213)
  line(8,80,'19','bold 141px Georgia,serif','#fff6de',213)
  line(9,80,'158','bold 141px Georgia,serif','#fff6de',335)
  line(10,80,'10','bold 141px Georgia,serif','#322d28',215)
  q.fillStyle='#efe7d3';q.fillRect(778,7,236,1543)
  q.fillStyle='#18377f';q.font='bold 74px Georgia,serif';q.fillText('SEIKO',895,74,213)
  q.font='900 143px Arial,sans-serif'
  for(const [j,c]of [...'AGIUS&BROS'].entries())q.fillText(c,896,204+134*j,c==='&'?124:201)
  q.fillStyle='#f0eee9';q.fillRect(80,1775,585,262);q.strokeStyle='#302c2b'
  q.strokeRect(88,1781,569,248)
  q.fillStyle='#ad1617';q.beginPath();q.ellipse(374,1862,167,71,0,0,2*PI);q.fill()
  q.fillStyle='#f8f6f1';q.fillRect(243,1847,262,28)
  q.font='bold 34px Arial,sans-serif';q.fillStyle='#211e1e'
  q.fillText('ELECTRIC MINI CABS',374,1966,529);q.fillText('ONLY',374,2006)
  // Unused margins beside the small number plates hold the two flags.
  q.fillStyle='#ece4cc';q.fillRect(5,1128,188,429);q.fillRect(563,1128,188,429)
  q.fillStyle='#9f2b28';q.fillRect(5,1342,188,215)
  q.fillStyle='#73716a';q.fillRect(23,1160,44,14);q.fillRect(38,1145,14,44)
  q.save();q.translate(656,1341);q.rotate(PI/2)
  q.fillStyle='#243046';q.font='bold 53px Georgia,serif';q.fillText('GOLLCHER',0,0,390);q.restore()
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  w.mats.melitaPaint=new T.MeshStandardMaterial({name:'Melita and St Zachary lettering',map,
    side:T.DoubleSide,roughness:.627,alphaTest:.42})
}
function mark(f,k,x,y,z,b,h,side=0){
  const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
  const [l,t,w,r]=k===11?[780,9,231,1539]:k===12?[80,1777,584,258]:
    [k===7||k===8||k===10?275:k===9?212:1,k*160+1,k===7||k===8||k===10?206:k===9?332:754,158]
  for(let i=0;i<4;i++)uv.setXY(i,(l+w*uv.getX(i))/1024,1-(t+(1-uv.getY(i))*r)/2048)
  if(side)g.rotateY(side*PI/2)
  f.solid(x,y,z,g,'melitaPaint')
}
function blade(f,k,x,y,d,b,h,body,ink=true){
  f.bar(x,y,d,.086,h,b,body)
  if(ink)for(const s of S)mark(f,k,x+s*.047,y,d,b-.044,h-.043,s)
  for(const s of S)f.bar(x,y+s*h*.379,(d-b/2)*.5,.037,.04,d-b/2+.066,iron)
}
function opening(f,c,trim,inside){
  const [x,b,d,h]=c,y=f.grade(x),m=y+h*.5
  f.bar(x,y+.018,-d/2,b+.015,.094,d+.121,0x72675a)
  f.bar(x,y+h-.048,-d/2,b,.112,d+.034,inside)
  f.bar(x,m,.051-d,b,h,.107,inside)
  for(const s of S){
    f.bar(x+s*(b/2-.029),m,-d/2,.061,h,d+.061,inside)
    f.bar(x+s*(b/2-.048),m,.01,.094,h,.127,trim)
  }
  f.bar(x,y+h-.051,.029,b,.108,.143,trim)
  f.box(x,y+.045,.064,b+.131,.149,.201,age)
  if(d>1.2)for(const s of S){
    const u=x+b*s*.283
    f.column(u,y+h-.123,-.656,.102,.089,.076,iron,9)
    f.column(u,y+h-.159,-.656,.083,.083,.018,0xffedc0,9)
  }
  return y
}
function stock(f,x,v,z,count,spacing,colours,pack=.109,depth=.114){
  for(let k=0;k<count;k++){
    const p=x+(k-(count-1)/2)*spacing,h=pack*(.94+.14*sin(k*2.86+v))
    f.bar(p,v+h/2,z,spacing*.842,h,depth,colours[k%colours.length],.039*sin(k+v))
    f.bar(p,v+.57*h,z+depth/2+.004,spacing*.606,h*.211,.011,0xe8dfbf)
  }
}
function sandwichBar(f,x,b,d,h,y,corner){
  const D=-d+.236,tone=corner?mahogany:0x435141
  // Illuminated warm shelves and separate trays of pastizzi below the glass.
  for(let j=0;j<4;j++){
    const v=y+.773+j*.467
    f.bar(x,v,D,b-.181,.064,.312,oak)
    f.bar(x,v-.027,D+.121,b-.245,.021,.034,0xffedb7)
    stock(f,x,v+.041,D+.019,9,(b-.244)/9,[0xd19745,0x733629,0xb69364,0x90452c,0x839456],.277,.141)
  }
  f.bar(x,y+.441,-d*.611,b-.195,.812,.683,tone)
  f.bar(x,y+.88,-d*.61,b-.168,.082,.75,ivory)
  for(let j=0;j<2;j++){
    const v=y+.981+.205*j
    f.bar(x,v-.018,-d*.58,b-.209,.037,.425,silver)
    for(let i=-3;i<=3;i++){
      const a=x+i*(b-.406)/7
      f.ball(a,v+.052,-d*.566,.117,.06,.121,i%2?0xce8833:0xdaa651,6)
    }
  }
  for(const s of S)f.bar(x+s*(b/2-.133),y+1.138,-d*.58,.046,.534,.449,iron)
  f.bar(x,y+1.398,-d*.58,b-.158,.048,.459,silver)
  glass(f.w,f,x,y+.913,-d*.58+.226,b-.236,.466)
  if(!corner)return
  // Visible opening of 158 has an off-centre glass door, a ventilated
  // snack cabinet on the right, and a rolled blind under the black plaque.
  for(const s of S){
    const a=x+s*(b/2+.161)
    f.bar(a,y+1.811,.088,.442,3.616,.181,oak)
    for(const v of [.097,.841,2.83,3.601])f.bar(a,y+v,.127,.463,.068,.197,toffee)
    for(let j=-2;j<=2;j++)f.bar(a+j*.073,y+1.827,.181,.012,1.88,.009,0x7e4429)
    f.bar(a,y+.083,.08,.459,.175,.212,iron)
    f.bar(a,y+3.494,.216,.072,.094,.161,pearl)
    f.bar(a,y+3.481,.301,.044,.059,.025,coal)
  }
  f.bar(x,y+3.211,.093,b+.032,.844,.178,mahogany)
  mark(f,0,x,y+3.225,.197,b-.039,.744)
  for(let j=0;j<4;j++)f.bar(x,y+2.577+j*.066,.042,b-.011,.061,.097,sepia)
  f.bar(x,y+.42,-.027,b-.141,.739,.085,oak)
  for(const u of [-.858,-.458,.362,.886])f.bar(x+u,y+1.366,-.055,.094,2.592,.123,oak)
  for(const u of [-.66,-.056])glass(f.w,f,x+u,y+.761,-.072,u===-.66?.295:.714,1.822)
  for(const s of [-.772,-.345])f.bar(x+s,y+1.151,-.006,.039,.256,.046,silver)
  f.bar(x+.65,y+1.623,-.171,.501,1.792,.034,shadow)
  for(const v of [.878,1.076,1.27,1.464]){
    f.bar(x+.633,y+v,-.128,.482,.024,.189,oak)
    stock(f,x+.633,y+v+.012,-.113,4,.113,[0xdfb529,0xc85821,0x735d27,0xaba72b],.147,.102)
  }
  for(let j=0;j<12;j++)f.bar(x+.637,y+1.704+.073*j,-.055,.469,.051,.047,oak,0,.377)
  glass(f.w,f,x+.641,y+.836,-.024,.477,.836)
  const u=x-1.522
  f.bar(u,y+3.284,.15,.147,.161,.126,linen)
  f.ball(u,y+3.408,.145,.064,.084,.066,0x9e3527,7)
  f.bar(u,y+1.742,.078,.187,.144,.043,blackwood)
  mark(f,9,u,y+1.742,.103,.159,.104)
}
function watchCase(f,c,y,special){
  const [x,b,d,h]=c
  // Hanging straps on the back rail and brass-edged velvet trays in front.
  const wall=special?0x392f2b:0x42372f
  f.bar(x,y+1.53,-d+.143,b-.179,2.364,.095,wall)
  for(let j=0;j<3;j++){
    const v=y+.928+j*.563
    f.bar(x,v-.031,-d+.284,b-.215,.055,.349,brass)
    for(let i=-2;i<=2;i++){
      const p=x+i*(b-.241)/5,trim=(i+j)%2?brass:silver
      f.bar(p,v+.249,-d+.248,.087,.448,.069,i%2?coal:oak)
      f.solid(p,v+.234,-d+.299,new T.CylinderGeometry(.077,.077,.054,12).rotateX(PI/2),trim)
      f.solid(p,v+.234,-d+.335,new T.CircleGeometry(.061,12),j%2?pearl:coal)
      f.bar(p,v+.238,-d+.341,.011,.087,.009,j%2?coal:pearl,.93)
      f.bar(p,v+.033,-d+.452,.109,.064,.016,pearl)
    }
  }
  f.bar(x,y+.365,-.531,b-.161,.65,.682,wall)
  for(let j=0;j<3;j++){
    const v=y+.719+.232*j
    f.bar(x,v,-.531,b-.18,.046,.718,j?linen:brass)
    for(let i=-3;i<=3;i++){
      const p=x+i*(b-.346)/7
      f.bar(p,v+.071,-.363,.136,.103,.162,(i+j)%2===0?coal:pearl,-.113,.333)
      f.solid(p,v+.105,-.279,new T.TorusGeometry(.045,.011,4,11),j%2?silver:brass)
    }
  }
  f.bar(x,y+1.414,-.522,b-.179,.037,.705,brass)
  glass(f.w,f,x,y+.671,-.148,b-.194,1.813)
}
function grille(f,x,y,b,h,z,col){
  for(let k=0;k<=11;k++)f.bar(x+b*(k/11-.5),y+h*.5,z,.023,h,.03,col)
  for(let i=0;i<11;i++)for(let j=0;j<4;j++)for(const s of S){
    const dx=b/11,dy=h/4
    f.bar(x+b*((i+.5)/11-.5),y+(j+.5)*dy,z+.015,.022,Math.hypot(dx,dy),.02,col,s*Math.atan2(dx,dy))
  }
}
function shopMelita(f,c){
  const [x,b,d,h,k]=c
  if(k==='house'||k==='white')return house(f,c,k==='white'?pearl:sepia)
  const y=opening(f,c,k==='gambrinus'?oak:coal,k==='stationer'?0x3b322b:0x7e694c)
  if(k==='gambrinus'){
    sandwichBar(f,x,b,d,h,y,true)
    return
  }
  if(k==='stationer'){
    for(const s of S)f.box(x+s*(b/2+.147),y+1.463,.083,.305,3.052,.182,pale)
    f.bar(x,y+h-.041,.119,b+.331,.687,.234,0xb59369)
    mark(f,2,x,y+h-.021,.247,b+.138,.579)
    f.bar(x,y+h-.412,.131,b+.282,.091,.245,iron)
    grille(f,x,y+.127,b-.239,h-.604,-d*.649,0x89877b)
    for(let j=0;j<3;j++)stock(f,x,y+.44+j*.576,-d+.219,16,.162,[green,claret,oak,linen,blue],.363,.138)
    return
  }
  watchCase(f,c,y,k==='agius')
  if(k==='kirpo'){
    for(const s of S)f.bar(x+s*(b/2+.123),y+1.574,.076,.283,3.175,.174,0x8b857d)
    f.bar(x,y+h-.207,.084,b+.515,.533,.193,0x4c433d)
    mark(f,1,x,y+h-.211,.19,b-.014,.393)
  }else if(k==='crown'){
    f.bar(x,y+h-.169,.099,b+.161,.691,.218,mahogany)
    for(let n=-13;n<=13;n++)f.bar(x+n*.092,y+h-.167,.219,.02,.667,.033,0x542d20)
    for(const v of [-.502,.171])f.bar(x,y+h+v,.177,b+.172,.056,.147,silver)
    const u=x+b*.347,v=y+h-.152
    for(let n=-2;n<=2;n++)f.bar(u+.074*n,v,.255,.046,.235+.037*Math.abs(n),.067,pearl,-n*.195)
    f.bar(u,v-.166,.254,.376,.052,.054,silver)
  }else{
    f.bar(x,y+h-.151,.059,b+.221,.644,.179,0x342017)
    mark(f,3,x,y+h-.124,.158,b+.026,.482)
    blade(f,11,x+1.292,y+4.418,1.436,.457,2.725,0xdcd2b7)
    for(const s of S)f.bar(x+1.292,y+4.418+s*1.346,1.435,.095,.047,.478,iron)
  }
}
function house(f,c,colour){
  const [x,b,d,h]=c,y=opening(f,c,shadow,0x352f26),p=-d+.211
  for(const s of S){
    f.box(x+s*(b*.5+.11),y+h*.5,.068,.202,h+.08,.187,pale)
    const u=x+s*b*.222
    f.bar(u,y+h*.402,p,b*.443,h*.785,.054,colour)
    for(const t of [.226,.609])panel(f,u,y+h*t,p+.044,b*.367,h*.295,colour,colour)
    f.ball(x+s*.089,y+1.098,p+.116,.043,.047,.046,brass,6)
  }
  f.bar(x,y+h*.805,p,b,.098,.095,colour)
  for(let j=-3;j<=3;j++)f.bar(x+j*b/8,y+h*.904,p,.026,h*.168,.039,iron)
  f.box(x,y+h+.124,.099,b+.449,.244,.243,stone)
  f.box(x,y+h+.268,.131,b+.58,.065,.293,pale)
}
function doorway(f,c){
  const [x,b,d,h,k]=c
  if(k==='house'||k==='door')return house(f,c,k==='door'?green:oak)
  if(k==='grille'){
    const y=opening(f,c,stoneTint,0x3b3934)
    f.box(x,y+h+.111,.084,b+.415,.237,.212,pale)
    f.box(x,y+.343,.052,b+.142,.597,.129,stone)
    for(let i=-4;i<=4;i++)f.bar(x+b*i/10,y+h*.571,-.57,.037,h*.798,.043,iron)
    f.bar(x,y+h*.662,-.57,b,.064,.047,iron)
    return
  }
  const g=k==='gollcher',y=opening(f,c,g?sepia:green,0x4e493b)
  for(const s of S){
    const u=x+s*(b*.5+.164)
    f.box(u,y+h*.5,.109,.31,h,.263,pale)
    for(const z of [.134,.28,h-.154,h-.049])f.box(u,y+z,.143,.387,.109,.312,stone)
    panel(f,x+s*(b*.5-.235),y+h*.426,-.371,.292,h*.829,g?sepia:green,iron)
  }
  f.box(x,y+h+.143,.104,b+.707,.292,.263,pale)
  f.box(x,y+h+.337,.158,b+.872,.115,.349,stone)
  f.bar(x,y+.126,-.466,b,.227,1.029,0xb4a688)
  for(let n=0;n<6;n++)f.bar(x,y+.277+n*.1,-.924-n*.184,b,.099,.198,0xb8a78c)
  f.bar(x,y+h-.552,-.484,b,.083,.121,iron)
  for(let i=-4;i<=4;i++)f.bar(x+i*b/10,y+h-.291,-.499,.038,.517,.04,iron)
  const side=x-b*.5-.536
  f.bar(side,y+1.614,.102,.273,.225,.084,g?mahogany:blue)
  mark(f,g?8:7,side,y+1.614,.151,.198,.139)
  f.bar(side,y+1.258,.094,.308,.283,.046,g?brass:silver)
  for(let i=-2;i<=2;i++)f.bar(side,y+1.26+i*.032,.12,.194+.021*cos(i),.01,.009,iron)
  if(g){
    // Two projecting company and Maltese flags, as in the long view toward
    // the cathedral. The angle is deliberately high over the pedestrian way.
    for(const s of S){
      const u=x+s*1.216,Y=y+5.87
      annaWire(f,[[u,Y,.094],[u+s*.124,Y+1.038,.906],[u+s*.31,Y+2.27,1.953]],.031,silver,7)
      const cloth=new T.PlaneGeometry(1,1,9,12),{position,uv}=cloth.attributes
      for(let i=0;i<position.count;i++){
        const a=uv.getX(i),b=1-uv.getY(i),d=1.891-.79*b
        position.setXYZ(i,s*d*.154+a*(.121*sin(8.12*b+.91*a)-s*.123),
          d*1.194-1.24*a+.052*sin(4*b)*a,d-.046*a*(cos(b*6)+1))
        uv.setXY(i,((s>0?7:565)+184*a)/1024,1-(1130+424*b)/2048)
      }
      cloth.computeVertexNormals();f.solid(u,Y,0,cloth,'melitaPaint')
    }
  }
}
const stoneTint=0xbea273
function fabrics(f,c,y,choice){
  const [x,b,d,h]=c,dark=choice%2===0
  const edge=dark?0x333032:0xad916b
  f.bar(x,y+.174,-d*.52,b-.137,.211,d-.128,edge)
  const palette=[0x8f795f,0x343b4d,0x7d443d,0xb9957a,0xd4c3a8,0x484e45,0x7c8192]
  for(let i=-2;i<=2;i++){
    const u=x+i*b*.16,p=-d*.767
    const tint=palette[(choice+i+13)%palette.length]
    f.bar(u,y+1.546,p,.354,.874,.182,tint)
    for(const s of S)f.bar(u+s*.203,y+1.737,p,.144,.484,.176,tint,s*.327)
    f.bar(u,y+2.035,p,.023,.173,.026,brass)
    f.bar(u,y+1.959,p+.102,.112,.053,.018,pearl)
  }
  f.bar(x,y+2.134,-d*.768,b-.168,.044,.045,silver)
  for(const s of S){
    const u=x+s*b*.227
    f.bar(u,y+.422,-.788,b*.342,.277,.584,linen)
    for(let j=0;j<3;j++)f.bar(u,y+.593+j*.076,-.73,b*.217,.071,.323,palette[(choice+j+5+s)%palette.length])
  }
  glass(f.w,f,x,y+.21,-.129,b-.195,h-.451)
}
// The photographer turned from 348° to 143° between the two exposures.
// This puts the door opposite the bow gallery. The bay is approximate.
function blueDoor(f,c){
  const [x,b,d,h]=c,y=opening(f,c,pale,shadow),z=-d+.123
  const photo=q=>['zak-blue',769,1030,q]
  surface(f,photo([278,354,485,352,485,854,279,852]),x,y+.237,z,b-.149,h-.249)
  f.bar(x,y+h*.5,z+.021,.021,h-.219,.042,0x243451)
  for(const s of S){
    f.box(x+s*b/2,y+h*.5,.069,.204,h,.189,pale)
    f.box(x+s*b/2,y+h*.5,.142,.109,h,.071,stone)
    f.solid(x+s*.267,y+1.567,z+.049,new T.TorusGeometry(.054,.012,5,12),iron)
  }
  f.box(x,y+.144,-d*.42,b,.215,d+.181,pale)
  f.box(x,y+.047,.136,b+.121,.163,.288,stone)
  f.box(x,y+h+.082,.082,b+.431,.176,.277,pale)
  f.box(x,y+h+.196,.091,b+.64,.077,.36,stone)
  surface(f,photo([279,129,485,128,484,230,280,231]),x,y+h+.241,.038,b-.048,.642)
  rim(f,x,y+h+.557,.108,b+.105,.752,.076,pale,.176)
  // The clipped shrub belongs to the black case immediately to the west.
  f.column(x+.941,y+.281,.149,.151,.093,.542,blackwood,6)
  f.ball(x+.941,y+.664,.149,.206,.208,.196,0x505a36,10)
}
function shopsZachary(f,c,i){
  const [x,b,d,h,k]=c
  if(k==='blue')return blueDoor(f,c)
  if(k==='paired')return house(f,c,blue)
  if(['house','door','grille','gollcher','consul'].includes(k))return doorway(f,c)
  const tone=[0x33292a,0x756553,0xc1b199,0x333435,0x474039][i%5]
  const y=opening(f,c,k==='side'?oak:tone,i%2?0x786454:0xb39b76)
  if(k==='side'){
    for(let j=0;j<22;j++)f.bar(x,y+.161+j*.126,-.603,b-.122,.119,.055,0x89775d,0,.104)
    for(const s of S)f.bar(x+s*(b/2+.092),y+1.611,.092,.235,3.084,.177,oak)
    f.bar(x,y+h-.099,.107,b+.43,.331,.197,mahogany)
  }else if(k==='reno'){
    sandwichBar(f,x,b,d,h,y)
    f.bar(x,y+h-.178,.102,b+.324,.414,.218,pearl)
    mark(f,5,x,y+h-.172,.22,b-.187,.386)
    f.bar(x,y+h+.147,.444,b+.328,.077,.854,0x2f4032,0,.409)
    for(let j=0;j<14;j++){
      const u=x+(j-6.5)*.177
      f.bar(u,y+h-.094,.817,.177,.13,.057,0x2d4235)
      f.solid(u,y+h-.144,.819,new T.CylinderGeometry(.089,.089,.056,12).rotateX(PI/2),0x2d4235)
    }
    for(const s of S)for(let j=0;j<4;j++)
      f.bar(x+s*(b*.5+.091),y+h-.43,.117+j*.161,.081,.924-j*.071,.177,j%2?ivory:green,0,.054)
    blade(f,6,x+b*.5-.103,y+3.612,.614,.591,.561,0x242842)
    f.bar(x-.916,y+2.553,.067,.216,.138,.033,ivory)
    mark(f,10,x-.916,y+2.55,.088,.174,.117)
  }else{
    const col=k==='case'?blackwood:tone
    f.bar(x,y+h-.024,.082,b+.264,.366,.196,col)
    f.bar(x,y+h+.196,.137,b+.331,.086,.311,i%2?linen:col)
    for(const s of S){
      const a=x+s*(b*.5+.076)
      f.bar(a,y+1.523,.068,.144,3.01,.143,col)
      f.bar(a,y+.277,.088,.222,.421,.194,col)
      f.bar(a,y+h-.229,.089,.224,.102,.195,col)
    }
    if(k==='goods')fabrics(f,c,y,i)
    else watchCase(f,c,y,i%2)
  }
}
function cornerSigns(f){
  // The common no-entry plate is fixed crosswise against the return. It
  // faces the viewer looking from Melita toward the church, above head level.
  const p=f.L-1.479,y=f.grade(p)
  f.bar(p,y+2.719,.492,.062,.659,.618,iron)
  // The original sign is nearly square. Artwork has its own atlas strip.
  mark(f,12,p+.036,y+2.719,.492,.602,.634,1)
  for(const v of [2.489,2.947])f.bar(p,y+v,.132,.046,.047,.269,iron)
  const q=f.L-.717
  f.bar(q,y+1.596,.126,.894,.578,.046,coal)
  mark(f,4,q,y+1.631,.161,.809,.427)
  f.bar(q,y+1.113,.128,.781,.389,.051,silver)
  f.bar(q,y+1.113,.157,.71,.333,.022,pearl)
  for(let j=0;j<4;j++)f.bar(q,y+1.202-j*.06,.172,.413+.048*cos(j),.018,.011,iron)
  const h=y+4.412,d=1.215
  f.bar(q,h,.588,.052,.055,1.281,iron)
  f.bar(q,h-.124,d,.048,.283,.045,iron)
  f.column(q,h-.231,d,.104,.196,.146,coal,12)
  f.column(q,h-.324,d,.154,.344,.103,iron,16)
  f.column(q,h-.385,d,.344,.34,.047,coal,16)
  f.ball(q,h-.408,d,.188,.225,.188,pearl,10)
  f.column(q,h-.639,d,.039,.038,.043,iron,9)
  annaWire(f,[[q,h-.096,.028],[q,h-.406,.296],[q,h-.191,.638],[q,h,.786]],.015,iron,11)
  // A matching bowl fitting is visible beyond both pairs of signs.
  for(const a of [20.903,44.042,65.985]){
    const t=f.L-a
    f.bar(t,h+.181,.621,.046,.041,1.224,iron)
    f.column(t,h+.034,1.12,.039,.04,.294,iron)
    f.column(t,h-.156,1.12,.078,.269,.149,iron,11)
    f.ball(t,h-.282,1.12,.141,.161,.141,pearl,7)
  }
}
export function melitaEast(w,face,id,e,top){
  if(!melitaEastCuts(id,e))return false
  lettering(w)
  const f=annaFrame(w,face)
  if(e===0){
    melitaUpper(f,top)
    for(const c of melita)shopMelita(f,c)
  }else{
    zacharyUpper(f,top)
    for(const [i,c]of zach.entries())shopsZachary(f,c,i)
    cornerSigns(f)
  }
  f.finish()
  return true
}

// The three bays next to the Mizzi bust are the return of the square's
// post-war arcade. The deep arcade itself opens on edge 6, not this wall.
function plazaReturn(f,w,top){
  const roof=18.4
  f.box(w/2,(top+roof)/2,-4.51,w,roof-top,9.02,stone)
  f.box(w/2,16.976,.014,w,2.763,.037,age)
  for(const [y,h,d,c] of [[7.225,.126,.149,stone],[7.326,.087,.218,pale],[15.37,.162,.145,stone],
    [15.51,.136,.261,age],[15.64,.163,.344,pale],[15.764,.097,.222,age],[18.36,.168,.242,stone]])
    axes(f,0,w,y,d*.408,h,d,c)
  for(const [x,b]of [[.566,1.132],[4.345,.755],[7.78,.667],[10.936,.624]]){
    for(let k=0;k<10;k++)f.box(x,2.479+.488*k,.085,b,.465,.203,k%3?stone:pale)
    f.box(x,2.437,.091,b+.066,.351,.251,age)
    f.box(x,11.342,.051,b,7.813,.14,stone)
  }
  for(const [i,x]of [2.66,6.056,9.371].entries()){
    for(const [v,h,b,bal]of [[7.452,2.466,1.263,true],[i===1?11.493:12.161,i===1?2.281:1.613,1.248,i===1]]){
      light(f,x,v,b,h,i===1?linen:0x847769,i===0?2:1)
      if(!bal)continue
      const B=2.075
      f.box(x,v-.103,.441,B+.077,.195,.974,stone)
      f.box(x,v-.022,.475,B+.147,.086,1.062,age)
      for(let j=-1;j<=1;j++)bracket(f,x+j*.746,v-.226,.908,stone,.842)
      for(const s of S){
        f.box(x+s*(B*.5-.106),v+.396,.866,.206,.818,.21,pale)
        f.box(x+s*(B*.5-.106),v+.811,.532,.229,.123,.922,age)
      }
      f.box(x,v+.81,.893,B+.055,.118,.27,age)
      f.box(x,v+.098,.895,B,.118,.22,pale)
      const spindle=(p,d)=>{
        f.column(p,v+.225,d,.093,.059,.157,pale,7)
        f.column(p,v+.384,d,.053,.096,.196,stone,7)
        f.column(p,v+.578,d,.052,.042,.226,pale,7)
        f.column(p,v+.717,d,.078,.054,.093,stone,7)
      }
      for(let j=-3;j<=3;j++)spindle(x+j*.216,.898)
      for(const s of S)for(let j=0;j<3;j++)spindle(x+s*.929,.24+j*.21)
    }
    light(f,x,16.244,1.204,1.191,linen,i===2?2:1)
  }
}
