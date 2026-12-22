import * as T from 'three'
import {annaDoor,annaGrate,annaPipe,annaWire,annaRail} from './annaStreet.js'
import {sash,ledge,metal} from './ursulaCentral.js'
import {arc} from './merchantsStone.js'
import {surface,glass} from './storefront.js'
import {paint,tag} from './hospitalLower.js'

// St Ursula, looking downhill from St Christopher. The north frame starts
// at Shelley House. Across the road the flats run back uphill from St Dominic.
const houses=261426822,flats=3509826
const stone='stone',pale='light',aged='dark',tau=2*Math.PI,S=[-1,1]
const rust=0x715138,wood=0xb48e5e,honey=0xbda079,bronze=0x826647,smoke=0x504d45
const scarlet=0xab251d,wine=0x751b16,blue=0x17639a,milk=0xe6e2d0,peach=0xe2bb8d
const dark=0x222928,iron=0x303033,olive=0x587366,forest=0x284238
const white=0xefece1,lead=0x717776,oldWhite=0xb6aca0
const pane=['uh-street',613,925,[272,325,282,327,282,347,272,345]]
const block=q=>['hz-flats',2048,1352,q]
const panes=[block([834,451,889,432,888,571,835,580]),block([1148,463,1184,491,1182,598,1149,579]),
  block([843,228,894,211,894,347,843,361]),block([1168,1243,1212,1243,1212,1320,1168,1320])]

// The pin published for 123 projects 32.08 metres down this façade.
// Widths and spacings follow the sequence visible in VAL 308 through 312.
const entries=[
  [3.201,1.085,.643,2.377,0x788264],[6.675,1.183,.666,2.772,0x557062],
  [10.312,1.049,.623,2.522,0x4f3b2e],[14.273,1.313,.776,2.773,rust],
  [17.914,1.125,.688,2.921,wine],[20.675,1.646,1.081,3.479,wine,.763],
  [23.53,1.133,.692,2.583,wine],[27.287,1.545,.752,3.011,0x68462d],
  [32.08,1.348,.886,2.912,0x244c70],[35.223,1.035,.676,2.426,0x715848],
  [38.412,1.135,.682,2.529,olive],[41.348,1.316,.703,2.67,0x596055],
  [44.084,1.048,.62,2.488,rust],[47.152,1.324,.782,2.789,forest],
  [50.886,1.193,.718,2.773,0x434f48]
]
const cuts=entries.map(([centre,width,depth,height])=>({centre,width,depth,height}))
export function ursulaHillCuts(id,edge){
  if(id===houses&&edge===0)return cuts
}
// The five parapets follow the 2018 DSM. The low section near the bottom
// is a separate, two-storey house, between two much taller neighbours.
const roofs=[[0,4,8.48],[4,6,6.41],[6,9,7.36],[9,11,-1.41],[11,13,6.46]]
export function ursulaHillRoofs(id,edge,bays){
  if(id===flats&&edge===2)for(const b of bays){b.roof=13.079;b.seed=1}
  if(id===houses&&edge===0)for(const [l,r,y]of roofs)
    for(const b of bays.slice(l,r)){b.roof=y;b.seed=1}
}
function barFrame(w,face,piece){
  const bar=(u,y,d,b,h,t,c,z=0,p=0)=>piece&&!p?piece(face,u,y,d,b,h,t,c,Math.min(h,b)<.081,z):face.box(u,y,d,b,h,t,c,z,p)
  return {...face,w,bar}
}
export function ursulaHill(w,face,id,edge,bays,piece){
  if(id===houses&&edge===0)north(barFrame(w,face,piece),bays)
  else if(id===flats&&edge===2)housing(barFrame(w,face,piece))
  else return false
  return true
}

function rim(f,x,y,d,b,h,t,c){
  for(const s of S){
    f.bar(x+s*b/2,y,d,t,h+t,.04,c)
    f.bar(x,y+s*h/2,d,b,t,.044,c)
  }
}
function consoleScroll(f,x,y,d,b=.306,k=1){
  const p=new T.Shape()
  p.moveTo(0,0);p.lineTo(d,0);p.lineTo(d,-.122*k)
  p.bezierCurveTo(d,-.373*k,d*.784,-.462*k,.603*d,-.463*k)
  p.bezierCurveTo(.706*d,-.786*k,.33*d,-.821*k,.149*d,-.831*k)
  p.lineTo(0,-.941*k);p.closePath()
  const profile=new T.ExtrudeGeometry(p,{depth:b,bevelEnabled:false,curveSegments:7})
  f.solid(x,y,0,profile.rotateY(-Math.PI/2).translate(b/2,0,0),stone)
  f.box(x,y-.046,d*.488,b+.13,.133,d+.116,pale)
  f.box(x,y-.895*k,d*.086,b+.056,.083,.223,pale)
  for(const s of S)for(const [h,z,r] of [[.218,.786,.151],[.592,.358,.124]]){
    const points=[]
    for(let j=0;j<=18;j++){
      const a=tau*j/15,R=r*(.1+.9*j/18)
      points.push([x+s*(b/2+.013),y-k*(h+Math.sin(a)*R),d*(z+Math.cos(a)*R)])
    }
    annaWire(f,points,.022,pale,17)
  }
  f.ball(x,y-.277*k,d-.023,b*.353,.098,.066,pale,7)
}
// The red case has five upright lights, a narrow row of transoms and four
// separate double-scroll corbels. The blue and linen cases have four lights.
function oriel(f,x,y,b,h,d,c,n,brackets,weather=false){
  const {box,bar}=f,a=b/n,foot=h*.368,head=h-.453
  if(brackets){
    ledge(f,x,y-.069,b+.185,d+.125)
    for(let j=0;j<brackets;j++)consoleScroll(f,x+(j/(brackets-1)-.5)*(b-.468),y-.234,d,.321)
  }else box(x,y-.055,d/2,b+.141,.132,d+.118,wood)
  bar(x,y+foot/2,d/2,b,foot,d,c)
  bar(x,y+(h+foot)/2,d/2,b-.138,h-foot,d-.118,0x353532)
  for(let i=0;i<n;i++){
    const u=x+b*((i+.5)/n-.5)
    surface(f,pane,u,y+foot,d+.011,a-.013,h-foot-.05)
    if(c!==0xd1c9b5){
      rim(f,u,y+foot*.505,d+.041,a-.093,foot-.147,.046,c)
      bar(u,y+foot*.507,d+.031,a-.176,foot-.247,.043,c)
    }
    if(weather)for(let j=1;j<=4;j++)bar(u,y+.101+j*.117,d+.063,a-.152,.015,.018,bronze)
    if(!weather)rim(f,u,y+(head+h)*.5,d+.068,a-.164,h-head-.137,.045,c)
  }
  for(let j=0;j<=n;j++){
    const inner=j!==0&&j!==n,raise=c===0xd1c9b5&&inner?foot:0
    bar(x+(j-n/2)*a,y+(h+raise)/2,d+.028,inner?.062:.089,h-raise,.099,c)
  }
  if(c===0xd1c9b5){
    rim(f,x,y+foot/2,d+.042,b-.136,foot-.159,.064,c)
    bar(x,y+foot/2,d+.032,b-.329,foot-.319,.058,c)
  }
  for(const s of S){
    const u=x+s*b/2
    bar(u,y+(h+foot)/2,d*.503,.049,h-foot-.041,d-.069,0x495357)
    for(const z of [.088,d-.016])bar(u,y+h*.5,z,.097,h,.096,c)
    for(const v of [foot,weather?h-.199:head])bar(u,y+v,d*.5,.142,.083,d,c)
    const side={solid:(_,Y,z,g,m)=>f.solid(u+s*z,Y,d*.5,g.rotateY(s*Math.PI/2),m)}
    surface(side,pane,0,y+foot+.066,.028,d-.121,h-foot-.173)
    for(let j=0;j<4;j++)bar(u+s*.027,y+foot-.146-.035*j,d*.394,.023,.016,.153,c===scarlet?wine:bronze)
  }
  glass(f.w,f,x,y+foot+.063,d+.033,b-.133,h-foot-.159)
  if(!weather)bar(x,y+head,d+.055,b+.061,.108,.097,c)
  for(const [v,H,t]of [[.054,.114,.08],[foot-.038,.094,.184],[foot+.048,.061,.219],
    [h-.087,.13,.121],[h+.012,.067,.254],[h+.076,.058,.331]])
    bar(x,y+v,d/2,b+t,H,d+t,c)
}
// Open each louvred leaf about its outer hinge. The projecting centre
// seam casts the distinctive angled shadow in VAL 1265.
function hinged(f,x,y,b,h,open){
  const a=open?.544:.017
  f.box(x,y+h/2,.048,b+.151,h+.17,.071,aged)
  f.bar(x,y+h/2,.096,b,h,.05,dark)
  for(const s of S){
    const theta=f.yaw+a*s,tx=b/4*Math.cos(a),tz=.139+b/4*Math.sin(a)
    const [X,Z]=f.at(x+s*(b/2-tx),tz)
    const board=(q,v,w,H,d,c,p=0)=>f.w.box(X+q*Math.cos(theta),y+v,Z-q*Math.sin(theta),w,H,d,c,theta,0,p)
    for(const t of S)board(t*(b/4-.036),h/2,.064,h,.066,smoke)
    for(const v of [.041,h*.456,h-.047])board(0,v,b*.5,.083,.07,smoke)
    for(let k=1;k<=22;k++)board(0,h*k/23,b/2-.086,.051,.064,k%3?smoke:0x686457,.49)
    f.box(x+s*(b/2+.089),y+h/2,.131,.179,h+.177,.224,stone)
  }
  ledge(f,x,y-.037,b+.43,.384)
  ledge(f,x,y+h+.201,b+.542,.472)
  f.box(x,y+h+.261,.207,b+.557,.055,.461,aged)
}
function returnWing(f){
  const {box,bar}=f
  const base=-.428
  for(const v of [base-.23,3.318])ledge(f,8.182,v,16.36,.242)
  for(const [i,x] of [2.844,6.86,10.532,14.23].entries())hinged(f,x,4.045,1.207,2.374,i===1||i===2)
  for(const x of [10.532,14.23])sash(f,x,base+.044,1.276,2.701,bronze)
  // The little ochre room has iron scroll stays. The longer open rail
  // beyond it carries a row of brackets for a canopy and drying lines.
  oriel(f,3.11,base,2.613,2.413,.787,honey,3,0,true)
  for(const s of S){
    const u=3.11+s*1.023
    annaWire(f,[[u,base-.73,.07],[u,base-.533,.084],[u,base-.127,.737],[u,base-.311,.795],[u,base-.269,.656]],.026,iron)
    f.solid(u,base-.337,.351,new T.TorusGeometry(.132,.019,4,13).rotateY(Math.PI/2),iron)
    box(u,base-.906,.104,.381,.305,.277,stone)
  }
  const x=6.86,v=base+.701,h=1.979
  box(x,v+h/2,.053,1.779,h,.089,0x38332d)
  surface(f,pane,x,v,.105,1.697,h)
  f.solid(x,v+h,.098,new T.CircleGeometry(.862,22,0,Math.PI).scale(1,.736,1),0x645749)
  arc(f,x,v+h,.143,1.725,.634,.119,.163,stone)
  for(const s of S){
    box(x+s*.921,v+h/2,.143,.117,h+.084,.211,pale)
    bar(x+s*.291,v+h/2,.151,.047,h,.064,bronze)
  }
  for(const t of [.337,.669,1])bar(x,v+h*t,.155,1.756,.041,.069,bronze)
  bar(x,v+h+.31,.159,.043,.635,.069,bronze)
  ledge(f,x,v-.051,1.92)
  metal(f,12.334,base-.134,5.677,0x514637,.934)
  for(const u of [9.788,11.433,13.23,14.934]){
    consoleScroll(f,u,base-.317,.863,.359,.885)
    bar(u,base+1.734,.945,.037,3.529,.041,iron)
    bar(u,base+3.419,.501,.048,.041,.968,iron)
    annaWire(f,[[u,base+3.034,.929],[u,base+3.267,.766],[u,base+3.406,.452]],.021,bronze,6)
  }
  // Worn projecting panels just below the iron balcony.
  for(const u of [10.744,13.855]){
    oriel(f,u,-4.219,2.812,2.214,.833,wood,3,3,true)
    for(const t of [-.83,.83])bar(u+t,-3.829,.917,.099,.498,.042,honey)
  }
  for(const u of [2.943,6.883])sash(f,u,-2.834,.823,1.459,0x7c6e57)
  const door=f.grade(1.111)
  annaGrate(f,1.085,door+.699,.714,1.029)
  box(.506,door+2.423,.127,.852,.414,.234,pale)
  box(.506,door+2.428,.255,.634,.281,.031,oldWhite)
  for(const v of [door+2.396,door+2.481])bar(.506,v,.276,.501,.021,.013,smoke)
  annaPipe(f,1.759,door+.066,12.85,0x716253)
  annaWire(f,[[0,base-1.027,.179],[4.444,base-1.102,.154],[9.377,base-1.09,.127],[15.889,base-1.223,.171]],.023,iron)
}
function rail(f,u,y,b,c){
  const {bar}=f,d=.868,n=Math.round(b/.238),j=b/n
  f.box(u,y-.087,d/2,b+.166,.176,d+.098,pale)
  for(const v of [.049,.766,.962])bar(u,y+v,d,b+.042,.039,.04,c)
  for(let i=0;i<=n;i++){
    const x=u-b/2+j*i
    bar(x,y+.476,d,.022,.949,.037,c)
    if(i===n)continue
    const m=x+j/2
    for(const t of S){
      bar(m+t*j*.25,y+.816,d,j*.733,.025,.026,c,-t*.826)
      f.solid(m+t*j*.239,y+.117,d,new T.TorusGeometry(.046,.012,3,9),c)
    }
  }
  for(const s of S){
    const x=u+s*b/2
    for(const t of [.041,.782,.969])bar(x,y+t,d/2,.033,.043,d,c)
    for(let i=1;i<6;i++)bar(x,y+.475,d*i/6,.027,.95,.027,c)
    consoleScroll(f,u+s*(b/2-.242),y-.195,d,.308,.733)
  }
}
function redHouse(f){
  const {box,bar}=f,l=16.363,r=24.548,y=-5.209,v=-1.06
  // Peach render on the lower levels, with the dressed upper limestone
  // left exposed. Carry the finish across the individual lintels.
  let a=l
  for(const {centre:x,width:b,height:h}of cuts.slice(4,7)){
    const g=f.grade(x),k=x-b/2
    box((a+k)/2,(v-10.643)/2,.032,k-a,v+10.643,.042,peach)
    box(x,(v+g+h)/2,.032,b,v-g-h,.042,peach)
    a=x+b/2
  }
  box((r+a)/2,(v-10.643)/2,.032,r-a,v+10.643,.042,peach)
  ledge(f,(r+l)/2,v,r-l,.299)
  const x=20.675
  for(const u of [17.914,x,23.53]){
    const mid=u===x
    sash(f,u,y+(mid?.575:.094),1.181,mid?1.986:2.515,wine)
    if(!mid)rail(f,u,y,1.911,white)
    else ledge(f,u,y+.415,1.596,.331)
    // Separate lintel hoods behind the red room's projecting return.
    ledge(f,u,2.557,1.911,.355)
    for(const s of S)box(u+.686*s,.905,.141,.165,3.057,.267,pale)
  }
  for(const u of [17.914,23.53])sash(f,u,-.773,1.214,3.013,wine)
  oriel(f,21.527,v+.044,4.264,2.822,1.014,scarlet,5,4)
  const head=f.grade(x)+2.716
  for(const side of S){
    box(x+side*.951,(head+f.grade(x))/2,.155,.266,2.811,.324,pale)
    box(x+side*.958,head,.173,.417,.168,.357,pale)
    for(let j=0;j<3;j++)box(x+side*(.368+.203*j),head-.007,.119,.042,.057,.077,milk)
  }
  arc(f,x,head,.197,1.713,.82,.189,.264,pale)
  for(let j=-3;j<=3;j++){
    const t=.391*j
    box(x+Math.sin(t)*.946,head+Math.cos(t)*.938,.311,.201,j?.216:.348,.071,stone,-t)
  }
  for(let j=-3;j<=3;j++)
    bar(x+.349*Math.sin(j*.376),head+.35*Math.cos(j*.376),-.928,.026,.74,.021,milk,-j*.376)
  for(const rad of [.329,.558])f.solid(x,head,-.905,new T.TorusGeometry(rad,.014,4,17,Math.PI),milk)
  // Small pierced scroll panel above the right-hand service door.
  const u=23.53,g=f.grade(u)+2.637
  box(u,g+.269,.079,1.109,.493,.097,0x312420)
  for(const t of S)for(const s of S){
    const pts=[]
    for(let i=0;i<=19;i++){
      const a=i*tau/15,r=.026+.115*i/19
      pts.push([u+s*(.267+Math.cos(a)*r),g+.269+t*(.111+Math.sin(a)*r),.15])
    }
    annaWire(f,pts,.014,milk,15)
  }
  for(const t of S)bar(u,g+.267,.157,.893,.026,.027,milk,t*.492)
  box(18.972,f.grade(18.972)+1.671,.144,.53,.316,.151,0xb19054)
  box(18.972,f.grade(18.972)+1.672,.229,.458,.242,.023,0x916b33)
  for(const t of S)f.ball(18.972+t*.139,f.grade(18.972)+1.698,.248,.039,.084,.011,0xd1b072)
  for(let i=0;i<=34;i++)bar(l+i*(r-l)/34,6.999,.081,.019,.638,.03,iron)
  bar((l+r)/2,7.314,.082,r-l,.038,.046,iron)
  const aerial=24.129
  f.column(aerial,7.031,-.519,.036,.036,1.254,lead)
  f.solid(aerial,7.702,-.523,new T.SphereGeometry(1,14,9).scale(.524,.494,.084).rotateX(-.751),milk)
  annaWire(f,[[aerial,7.352,-.307],[aerial,7.656,-.037],[aerial,7.899,.09]],.023,lead)
  f.ball(aerial,7.941,.075,.053,.061,.061,milk)
}
// Cut the hems as well as the shoulder line. Each sheet curves over
// the wire and hangs clear of the ironwork underneath.
function laundry(f,x,y,d,n,span,whiteOnly=false){
  const {bar}=f
  for(const s of S){
    bar(x+s*span/2,y,.5*d,.044,.057,d+.073,milk)
    bar(x+s*span/2,y-.232,.147,.041,.537,.066,lead)
  }
  const sag=t=>.085*Math.sin(t*Math.PI)
  annaWire(f,[[x-span/2,y,d],[x,y-.086,d+.009],[x+span/2,y,d]],.009,smoke,8)
  const colours=whiteOnly?[milk,white,0xd9e0e7,0x353a47]:[0x9c2827,0x3c7dac,0x223052,0x2e5571,0x3c4968]
  for(let j=0;j<n;j++){
    const b=span/n*.926,h=(whiteOnly?.346:.679)*(.841+.497*Math.sin(j+3)**2)
    const skirt=j%3===1
    const g=new T.PlaneGeometry(b,h,7,4),pos=g.attributes.position
    for(let k=0;k<pos.count;k++){
      const t=pos.getX(k)/b,z=1-(pos.getY(k)/h+.5)
      const notch=!skirt&&Math.abs(t)<.135?.15*z*z:0
      pos.setXYZ(k,t*b*(1-.129*z),-h*z+notch+.031*Math.sin(j+6*t)*z,
        .049*Math.sin(j+15*t)*z+.093*z*z)
    }
    g.computeVertexNormals()
    const t=(j+.5)/n,X=x+(t-.5)*span,Y=y-sag(t)
    f.solid(X,Y,d,g,colours[j%colours.length])
    for(const s of S)bar(X+s*b*.33,Y+.011,d,.031,.078,.023,0xb69671)
  }
}
function blueHouse(f){
  const {box,bar}=f
  const blueBay=32.267
  // From left to right, the little semicircular rail and the two tiers
  // of enclosed rooms share a straight, light stone floor course.
  for(const [y,c]of [[-6.993,smoke],[-3.418,smoke],[.657,smoke],[4.018,smoke]]){
    const u=27.287
    sash(f,u,y,1.148,y===-6.993?1.216:2.185,c,y===.657?'l':'')
  }
  const v=.528
  for(let j=0;j<=10;j++){
    const t=Math.PI*j/10,u=27.287-.842*Math.cos(t),d=.148+.542*Math.sin(t)
    bar(u,v+.475,d,.022,.976,.025,iron)
    if(j<10){
      const a=Math.PI*(j+1)/10
      for(const [h,b,d2,m] of [[-.147,.16,.191,pale],[.114,.05,.037,iron],[.938,.049,.043,iron]])
        f.w.wall(...f.at(u,d),...f.at(27.287-.842*Math.cos(a),.148+.542*Math.sin(a)),v+h,b,d2,m)
    }
  }
  box(27.287,v-.076,.267,1.543,.147,.534,stone)
  f.ball(27.287,v-.225,.319,.816,.365,.344,pale,10)
  // Lower enclosed stone balcony with three outward-tilted canopy lights.
  const bottom=-6.243
  oriel(f,blueBay,bottom,3.723,2.348,.813,0xb49b72,4,3)
  for(let j=-1;j<=1;j++){
    const x=blueBay+j*.801
    box(x,bottom+1.465,1.054,.777,1.056,.051,0x45535b,0,-.539)
    bar(x,bottom+1.033,1.321,.811,.062,.095,lead)
  }
  oriel(f,blueBay,-2.803,3.937,2.526,.966,0xd1c9b5,4,3)
  oriel(f,blueBay,.816,3.693,2.625,1.064,blue,4,3)
  for(const u of [31.006,33.333])sash(f,u,4.413,1.204,1.981,0x716a60)
  metal(f,blueBay,4.319,3.754,iron,.782)
  for(const u of [29.199,33.884])annaGrate(f,u,f.grade(u)+1.454,.682,.923)
  annaGrate(f,32.08,f.grade(32.08)+3.096,1.115,.704,1)
  tag(f,31.143,f.grade(32.08)+1.88,.055,.267,.147,'123')
  // Black fan grille and paired bosses over the adjacent brown entrance.
  const lintel=f.grade(27.287)
  box(27.287,lintel+2.797,-.608,1.408,.396,.043,dark)
  for(const t of S){
    const u=27.287+t*.357
    f.solid(u,lintel+2.8,-.566,new T.TorusGeometry(.164,.016,4,16),bronze)
    f.solid(u,lintel+1.478,-.609,new T.TorusGeometry(.151,.03,5,19),rust)
    f.ball(u,lintel+1.478,-.552,.082,.085,.073,dark)
  }
  bar(27.287,lintel+2.576,-.573,1.49,.116,.101,rust)
  const c=32.08,b=f.grade(c)
  for(const s of S){
    f.solid(c+s*.308,b+1.224,-.698,new T.TorusGeometry(.08,.015,4,13),bronze)
    f.ball(c+s*.308,b+1.314,-.727,.043,.053,.043,bronze)
  }
  laundry(f,28.978,1.819,1.426,5,2.485)
  laundry(f,31.83,-5.527,1.592,9,3.679,true)
  for(const u of [25.116,35.978])annaPipe(f,u,f.grade(u)+.12,6.748-f.grade(u),0x917864)
  const u=25.116,y=-1.329
  box(u,y-.313,.174,.19,.913,.201,0x9d9484)
  annaWire(f,[[u,y-.493,.198],[u,y+.114,.447],[u,y+.562,1.437],[u,y+.593,1.808]],.041,milk,9)
  f.ball(u,y+.559,1.842,.293,.129,.453,lead,10)
  f.ball(u,y+.512,1.856,.256,.101,.405,milk,10)
}
function endHouses(f){
  for(const [i,x]of [38.412,41.348,44.084].entries()){
    sash(f,x,-8.657,1.134,2.185,0x435346,i===0?'l':'')
    if(i===1)metal(f,x,-8.788,2.345,iron,.683)
    sash(f,x,-5.086,1.128,2.042,smoke,i===1?'':'l')
    if(i===0)annaRail(f,x,-5.128,1.489,iron,.454)
  }
  for(const s of S){
    const x=49.062+s*1.867
    for(let j=0;j<4;j++){
      const v=-9.57+3.924*j
      sash(f,x,v,1.303,2.411,forest,j===1&&s<0?'l':'')
      if((s<0&&j===2)||(s>0&&j!==3))annaRail(f,x,v-.122,2.015,iron,.791)
    }
  }
  annaPipe(f,45.701,f.grade(45.701),5.91-f.grade(45.701),lead)
  // One-way side street. The round sign is seen almost square-on in VAL 312.
  const m=paint(256,256,'St Dominic Street turn sign',k=>{
    k.fillStyle='#efebdf';k.fillRect(0,0,256,256);k.strokeStyle='#ad211f';k.lineWidth=24
    k.beginPath();k.arc(128,128,114,0,tau);k.stroke()
    k.strokeStyle='#1e2328';k.lineWidth=22;k.beginPath();k.moveTo(85,187);k.lineTo(85,117)
    k.quadraticCurveTo(92,96,128,96);k.lineTo(161,96);k.stroke()
    k.fillStyle='#1e2328';k.beginPath();k.moveTo(144,57);k.lineTo(196,96);k.lineTo(144,135);k.closePath();k.fill()
    k.strokeStyle='#ad211f';k.lineWidth=21;k.beginPath();k.moveTo(55,55);k.lineTo(201,201);k.stroke()
  })
  const u=f.L-.551,v=f.grade(u)+2.783
  f.box(u,v,.331,.078,.134,.641,lead)
  f.solid(u,v,.59,new T.CylinderGeometry(.324,.324,.046,24).rotateZ(Math.PI/2),lead)
  f.solid(u-.025,v,.59,new T.CircleGeometry(.318,32).rotateY(-Math.PI/2),m)
}
function north(f,bays){
  for(const [a,b,h] of roofs){
    const l=a*bays[0].width,r=b*bays[0].width,u=(l+r)/2
    ledge(f,u,h-.382,r-l,.37)
    f.box(u,h-.174,.046,r-l,.376,.128,stone)
    f.box(u,h+.037,.079,r-l,.071,.208,pale)
  }
  for(const [j,cut]of cuts.entries()){
    const {centre:x,width:b,height:h}=cut,[,,,,c,r]=entries[j],y=f.grade(x)
    annaDoor(f,cut,c,r)
    if(j<4||j>8||j===7)ledge(f,x,y+h+.214,b+.403,.327)
    if(j===2||j===3||j===12)annaGrate(f,x,y+h+.301,b*.69,.426)
  }
  returnWing(f)
  redHouse(f)
  blueHouse(f)
  endHouses(f)
}

// The former prison was demolished after WWII. Its replacement flats have
// an independent, higher residential path behind a long retaining wall.
// Pin the level courses to the St Christopher return in horza.js, including
// the deep cornice at 8.508 and the additional upper storey.
function landing(f){
  const {box,bar,L,w}=f,D=1.702,cap=D-.154
  const steps=15,tread=.347,rise=.172,start=L-10.995
  const east=-7.707,west=east+steps*rise
  // The two landings follow the flat patches in the surface grid.
  // The walk remains on the pavement below the terrace.
  const [cx,cz]=f.at(L/2,D*.5)
  w.block(cx,cz,L+.122,D+.199,f.yaw)
  function section(l,r,v,wall){
    const x=(l+r)/2,b=r-l
    box(x,(v-17)/2,.802,b+.004,v+17,1.676,aged)
    box(x,v-.08,.811,b+.008,.159,1.672,'paving')
    if(!wall)return
    box(x,v+.372,cap,b+.003,1.068,.331,stone)
    box(x,v+.868,cap,b+.013,.173,.392,aged)
    box(x,v+.981,cap,b+.013,.123,.436,pale)
    box(x,v-.1,cap,b+.015,.114,.382,stone)
    box(x,v+.23,cap-.244,b-.016,.049,.058,forest)
    for(let j=0,n=Math.ceil(b/2);j<n;j++){
      const u=l+b*(j+.5)/n
      bar(u,v+.247,cap-.178,.047,.054,.165,forest)
      bar(u,v+.251,cap-.23,.047,.339,.041,forest)
    }
  }
  section(0,start,east,true)
  const len=tread*steps,h=rise*steps,mid=start+len/2
  for(let i=0;i<steps;i++)section(start+tread*i,start+tread*(i+1),east+(i+1)*rise,false)
  for(const [y,b,t,m] of [[.502,1.173,.331,stone],[.894,.172,.396,aged],[1.009,.113,.435,pale],[-.077,.111,.379,stone]])
    box(mid,east+h*.5+y,cap,Math.hypot(len,h)+.056,b,t,m,Math.atan2(h,len))
  bar(mid,east+h*.5+.276,cap-.248,Math.hypot(len,h),.041,.051,forest,Math.atan2(h,len))
  section(start+len,L,west,true)
  // A small lateral guard terminates the raised path at the St Dominic drop.
  box(.158,east+.391,D*.5,.317,1.106,D,stone)
  box(.158,east+.981,D*.5,.379,.134,D+.019,pale)
  // A returned gate at the upper landing keeps the residential side of
  // the terrace separate from the street. No through stair is assumed.
  for(let j=0;j<10;j++)bar(L-.072,west+.546,.062+.151*j,.036,1.124,.033,forest)
  for(const y of [.082,1.083])bar(L-.072,west+y,.756,.051,.054,1.485,forest)
  for(const u of [L-1.595,start-.843,25.616,11.832,.443]){
    box(u,u>start?west+.134:east+.134,cap+.147,.316,1.171,.148,stone)
    f.column(u,(u>start?west:east)+.047,cap+.254,.028,.026,.527,0x736252,7)
  }
  // The downhill photograph shows a moulded cap and an exposed length
  // of rainwater pipe, set between broad stone piers of the high wall.
  for(const u of [.449,4.036,8.417,12.968,17.148,21.58,25.894,30.231,34.762]){
    const y=f.grade(u)-.37,h=east-y-.099
    if(h<.623)continue
    box(u,y+h/2,1.676,.4,h,.139,stone)
    box(u,east-.257,1.714,.485,.146,.202,pale)
    box(u,y+.356,1.711,.494,.739,.179,aged)
  }
  const drain=1.297,foot=f.grade(drain)+.179
  f.column(drain,(east+foot)/2,1.724,.049,.053,east-foot,0x827669,8)
  for(let y=foot+.241;y<east;y+=1.787)f.column(drain,y,1.724,.072,.071,.071,0x776c63,8)
  // Dark shallow grooves horizontal to the stonework, visible as the
  // continuous wall gets taller near the junction.
  for(let j=1;j<12;j++){
    const y=east-j*.49
    let r=start
    while(r>.465&&f.grade(r)>y-.206)r-=.454
    if(r>.465){
      box(r*.5,y,1.634,r,.023,.026,0x826e50)
      if(j%4===0)box(r*.5,y+.064,1.643,r,.1,.112,stone)
    }
  }
  return [east,west]
}
function flatWindow(f,x,y,b,h,c,m,d=.147,topLight=false){
  const {box,bar}=f
  box(x,y+h*.5,d-.075,b+.157,h+.155,.144,aged)
  bar(x,y+h*.5,d-.013,b,h,.043,0x393d39)
  surface(f,panes[m%4],x,y+.049,d+.018,b-.071,h-.095)
  rim(f,x,y+h*.5,d+.027,b,h,.061,c)
  if(m%4!==3)glass(f.w,f,x,y+.056,d+.041,b-.099,h-.128)
  bar(x,y+(h-.443)/2,d+.052,.052,h-.44,.052,c)
  bar(x,y+h-.453,d+.058,b,.069,.065,c)
  if(m%4===3)for(let j=1;j<12;j++)bar(x,y+.025+j*(h-.481)/12,d+.049,b-.096,.027,.031,0x4c594d)
  if(topLight){
    box(x,y+h-.26,d+.167,b-.148,.42,.033,0x71878a,0,-.544)
    bar(x,y+h-.437,d+.282,b-.135,.039,.06,c)
  }
  box(x,y-.059,d-.034,b+.178,.074,d+.201,pale)
}
function flatEntry(f,x,y,b){
  const {box,bar}=f
  box(x,y+1.519,.047,b+.474,3.072,.111,pale)
  box(x,y+1.494,.103,b,2.963,.076,0x343b35)
  for(const s of S){
    const u=x+s*(b-.109)/4
    bar(u,y+.442,.151,b/2-.073,.731,.042,forest)
    surface(f,panes[1],u,y+.856,.18,b/2-.117,1.428)
    rim(f,u,y+1.207,.203,b/2-.066,2.221,.069,forest)
    bar(u,y+.857,.213,b/2-.082,.071,.044,forest)
    bar(u,y+1.556,.215,.04,1.41,.052,forest)
    box(x+s*(b/2+.144),y+1.531,.104,.233,3.114,.201,stone)
  }
  rim(f,x,y+2.634,.193,b,.54,.086,forest)
  box(x,y+3.093,.133,b+.584,.241,.26,pale)
  box(x,y+.031,.338,b+.249,.132,.747,stone)
  box(x+b/2+.221,y+1.419,.243,.195,.318,.06,lead)
  for(let k=0;k<4;k++)bar(x+b/2+.22,y+1.323+k*.061,.28,.123,.022,.011,milk)
}
function housing(f){
  const {box,bar,L}=f,[east,west]=landing(f),p=L/14
  const cornice=8.508
  for(const [h,t,d,m]of [[-.494,.187,.182,aged],[-.155,.158,.429,stone],
    [-.067,.074,.55,pale],[.041,.137,.614,aged],[.128,.074,.708,stone],
    [4.441,.128,.223,stone],[4.533,.067,.267,pale]])
    box(L/2,cornice+h,d/2,L,t,d,m)
  for(let i=0;i<105;i++)bar((i+.5)*L/105,cornice-.286,.222,.167,.147,.42,0xbba47e)
  // The photo taken from 123 shows two upper lights with rain hoods,
  // an adjoining louvred pair and the two blind recesses under them.
  for(let j=0;j<14;j++){
    const x=(j+.5)*p,side=j<4||j>10,g=j>11?west:east
    const c=[forest,0x294241,0x384e47,0x2c3938][j%4]
    const stair=j===5||j===10
    const entry=j===2||j===8||j===13
    if(entry)flatEntry(f,x,g,j===8?2.131:1.759)
    else if(j!==11&&j!==12)flatWindow(f,x,g+.814,1.074,1.594,c,j%2?1:3)
    else flatWindow(f,x,-4.144,1.316,1.266,c,3)
    if(j<11){
      if(entry)flatWindow(f,x,-4.115,.893,1.113,c,1)
      else flatWindow(f,x,-4.879,1.178,1.989,c,j%4,.138,j===4||j===9)
    }
    for(let k=0;k<3;k++){
      if(k===2&&j<4)continue
      const y=-1.66+k*3.268
      if(stair){
        flatWindow(f,x,y-.365,.88,2.759,forest,1)
        for(const s of S)box(x+s*.743,y+1.057,.058,.142,3.246,.111,pale)
      }else flatWindow(f,x,y,k===0?1.235:1.157,2.133,c,(j+k*3)%7,.151,(j+7*k)%11===1)
      if(j%2===0)box(x+1.276,y+1.632,.061,.147,.086,.119,0x5e5647)
    }
    if(side){
      for(const s of S)box(x+s*1.503,10.621,.098,.228,2.734,.196,stone)
      box(x,11.997,.129,3.24,.198,.258,pale)
      if(j<2)box(x,12.209,.398,3.353,.103,.879,stone,0,.144)
    }
    flatWindow(f,x,9.493,side?2.058:1.339,2.097,c,j===2?3:j%3,side?.182:.15)
    if(j<4){
      const b=2.293,y=5.894
      box(x,y,.126,b+.579,3.112,.243,pale)
      box(x,y,.243,b,2.659,.109,aged)
      box(x,y,.321,b-.338,2.394,.144,stone)
      if(j>1)flatWindow(f,x,4.817,1.678,2.084,lead,1,.478)
      box(x,y+1.542,.209,p,.304,.423,pale)
    }else if(j===6||j===7||j===9)annaRail(f,x,8.792,2.842,forest,.566)
    if(!side&&j!==11&&j!==12){
      box(x,-2.91,.06,p-.025,.437,.136,pale)
      box(x,-2.722,.122,p-.013,.074,.254,stone)
    }
    if(j%3===0){
      const v=x+1.305
      annaPipe(f,v,g,12.627-g,0x8a8173)
      annaWire(f,[[v,6.993,.143],[v-.245,7.69,.166],[v+.696,8.097,.338],[v+.914,9.032,.192]],.018,iron)
    }
  }
  // A taller service room, set back as in the sampled rooftop.
  for(const [x,b]of [[12.974,6.319],[45.984,4.166]]){
    box(x,14.227,-4.759,b,2.387,4.976,stone)
    box(x,15.437,-4.759,b+.147,.113,5.173,pale)
    for(let j=-1;j<=1;j++)box(x+j*.959,14.122,-2.261,.618,.722,.046,0x606254)
  }
}
