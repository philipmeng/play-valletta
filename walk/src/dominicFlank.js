import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaPipe,annaWire,annaUnit} from './annaStreet.js'
import {sash,metal,ledge,gallery} from './ursulaCentral.js'
import {paint} from './hospitalLower.js'
import {arc} from './merchantsStone.js'
import {glass} from './storefront.js'

// The published museum pin is at 35.8997395, 14.5156692. Its projection
// onto way 261426806 is just over 34.59 metres from the Republic corner.
const hall=34.605,blueDoor=31.382
const stone='stone',pale='light',aged='dark',rough='rough',S=[-1,1],pi=Math.PI
const cream=0xe6d6b3,ivory=0xe5dfcd,black=0x231f19,iron=0x363537
const brass=0xac8a52,ink=0x292e2e,umber=0x483124,beech=0x74533a,silk=0xcab891
const grey=0x666b68,slate=0x414d51,pine=0x365449,blue=0x426795,white=0xf0eee2
const residential=[
  [8.378,1.242,.647,2.628,slate],[11.743,1.449,.711,2.881,grey,.474],
  [14.278,1.304,.632,2.691,0x46534b],[17.775,1.629,.808,3.116,umber,.756],
  [21.183,1.173,.674,2.751,pine],[24.962,1.615,.892,3.148,0x564938,.697],
  [28.514,1.11,.67,2.548,0x784334],[blueDoor,1.335,.711,2.673,blue]
]
export const dominicFlankDoors=[...residential.map(r=>r.slice(0,4)),[hall,2.358,4.163,4.155]]
const wiring=(f,u,y,b,v,h,d,c=iron)=>annaWire(f,[[u,y,b],[v,h,d]],.017,c,3)
function band(f,l,r,y,d=.357,m=pale){
  for(const [v,h,k,c]of [[-.279,.142,.549,stone],[-.171,.078,.729,m],[-.078,.139,.89,stone],[.023,.075,1,m]])
    f.box((l+r)*.5,y+v,d*k/2,r-l,h,d*k,c)
}
function tablet(f,u,y,d,b,h,m){
  f.box(u,y,d-.024,b+.009,h+.014,.042,0x554837)
  f.solid(u,y,d,new T.PlaneGeometry(b,h),m)
}
function lettering(f,y){
  const plaque=paint(768,648,'Id-Dumnikani u l-Belt',c=>{
    c.fillStyle='#211e1a';c.fillRect(0,0,768,648)
    c.beginPath();c.moveTo(0,53);c.lineTo(728,53);c.lineTo(728,279);c.lineTo(0,471);c.closePath()
    c.fillStyle='#9c5333';c.fill()
    c.textAlign='right';c.fillStyle='#311f18';c.font='bold 13px Arial';c.fillText('MUSEUM OF THE BLACK FRIARS AND VALLETTA',568,136)
    c.fillStyle='#f1e6d6';c.font='61px Georgia, serif'
    c.fillText('Id-Dumnikani',572,192);c.fillText('u l-Belt',572,241)
    c.fillRect(589,93,8,168);c.fillRect(551,135,92,9)
    c.lineWidth=6;c.strokeStyle='#f5eddf'
    c.beginPath();c.moveTo(611,264);c.quadraticCurveTo(666,235,625,184);c.lineTo(663,207);c.lineTo(657,246);c.lineTo(611,264);c.stroke()
    c.beginPath();c.arc(632,172,11,0,2*pi);c.fill()
    c.fillStyle='#25241f';c.fillRect(440,415,265,172)
    c.strokeStyle='#afa998';c.lineWidth=2;c.strokeRect(440,415,265,172)
    c.fillStyle='#f3eddc';c.textAlign='center';c.font='bold 17px Arial';c.fillText('Museum Opening Hours',573,445)
    // The real notice is changeable. Its typographic rules are retained
    // without advertising particular opening hours.
    for(let j=0;j<5;j++)c.fillRect(492+(j%2)*19,471+j*20,159-(j%2)*38,4)
  })
  const priory=paint(512,224,'St Dominic’s Priory',c=>{
    c.fillStyle='#c8bca1';c.fillRect(0,0,512,224);c.fillStyle='#403d35'
    c.font='bold 59px Georgia,serif';c.fillText('St. DOMINIC’S',256,72,472);c.fillText('PRIORY',256,157)
  })
  const arrow=paint(192,340,'Priory direction',c=>{
    c.fillStyle='#e1ddcf';c.fillRect(0,0,192,340);c.fillStyle='#403f3a'
    for(let j=0;j<7;j++)c.fillRect(29+(j%2)*9,38+21*j,135-(j%2)*18,3)
    c.fillStyle='#965131';c.fillRect(0,207,192,133);c.fillStyle='#231e17'
    c.beginPath();c.moveTo(0,276);c.lineTo(192,227);c.lineTo(192,340);c.lineTo(0,340);c.fill()
    c.fillStyle='#f4ead8';c.font='bold 21px Arial';c.fillText('THIS WAY',109,276)
    c.font='bold 49px Arial';c.fillText('→',128,310)
  })
  f.box(hall+2.698,y+2.115,.067,.998,.91,.153,0x302a23)
  tablet(f,hall+2.698,y+2.115,.185,1.171,1.02,plaque)
  tablet(f,hall+1.531,y+2.082,.311,.467,.216,priory)
  // Fasten the notice and relief to the two angled cheeks of the arch.
  const cheek=(s,h,d,geometry,m)=>{
    const a=-s*Math.atan2(.637,.4005)
    f.solid(hall+s*.979+Math.sin(a)*d,y+h,-.184+Math.cos(a)*d,geometry.rotateY(a),m)
  }
  cheek(-1,1.509,.054,new T.BoxGeometry(.262,.459,.046),0x826449)
  cheek(-1,1.509,.08,new T.PlaneGeometry(.257,.454),arrow)
  cheek(1,2.105,.051,new T.BoxGeometry(.198,.306,.054),0x80482e)
  cheek(1,2.147,.097,new T.SphereGeometry(.04,8,6),ivory)
  cheek(1,2.047,.094,new T.CylinderGeometry(.041,.073,.126,9),cream)
  f.box(hall+2.276,y+3.271,.063,.089,.116,.139,0x661725)
  f.ball(hall+2.302,y+3.308,.173,.056,.061,.084,0x881923)
}
function recessLight(f,u,y,b,h){
  f.box(u,y+h/2,.029,b+.122,h+.127,.066,oldGold)
  f.box(u,y+h/2,.066,b,h,.048,black)
  for(const s of S){
    f.box(u+s*(b/2+.047),y+h/2,.107,.096,h+.143,.178,stone)
    f.box(u,y+h/2+s*(h/2+.034),.121,b+.162,.074,.211,pale)
  }
  for(let k=-1;k<=1;k++)f.bar(u+k*b*.279,y+h/2,.142,.023,h,.034,iron)
  for(let k=1;k<=3;k++)f.bar(u,y+h*k/4,.149,b,.022,.027,iron)
}
const oldGold=0x967b54
function blackFriars(f){
  const u=hall,g=f.grade(u),x=u,b=1.557,r=b/2,sp=g+2.729,opening=1.179
  const {box,bar}=f
  // Splayed reveals. A cream arch at the wall face narrows towards a
  // separate deep brown transom and cream lattice just inside the door.
  const shape=new T.Shape()
  shape.moveTo(-opening,0);shape.absarc(0,0,opening,pi,0,true)
  shape.lineTo(opening,1.431);shape.lineTo(-opening,1.431);shape.closePath()
  f.solid(u,sp,-4.164,new T.ExtrudeGeometry(shape,{depth:4.296,bevelEnabled:false,curveSegments:15}),cream)
  // Join the sampled arch profiles on the front and back of the splay.
  const a=[],ix=[]
  for(let j=0;j<=32;j++){
    const ang=j*pi/32
    for(const [R,z] of [[opening,.134],[r,-.503]])a.push(R*Math.cos(ang),R*Math.sin(ang),z)
    if(j){const i=j*2;ix.push(i-2,i,i-1,i,i+1,i-1)}
  }
  const cone=new T.BufferGeometry()
  cone.setAttribute('position',new T.Float32BufferAttribute(a,3));cone.setIndex(ix);cone.computeVertexNormals()
  f.solid(x,sp,0,cone,cream)
  f.solid(x,sp,-.543,new T.CircleGeometry(r,28,0,pi),0x39291f)
  for(const s of S){
    const e=opening-r,angle=-s*Math.atan2(.637,e)
    const panel=new T.BoxGeometry(Math.hypot(.637,e),2.796,.075).rotateY(angle)
    f.solid(u+s*(r+e/2),sp-1.397,-.184,panel,cream)
    box(x+s*(r+e/2),sp-1.36,-2.318,e,2.796,3.678,pale)
    for(const [m,h,t,D]of [[1.513,4.397,.561,.283],[1.853,4.353,.186,.194],[1.549,.516,.614,.348]]){
      box(x+s*m,g+h/2-.039,D/2,t,h+.078,D,cream)
    }
    for(const [v,w,ht,d]of [[-.048,.415,.097,.456],[-.129,.391,.068,.404],[-.205,.346,.059,.351]])
      box(x+s*1.076,sp+v,-.113,w,ht,d+.362,cream)
    bar(x+s*(r-.021),sp-1.351,-.645,.084,2.673,.28,umber)
  }
  box(u,g+4.284,.158,3.616,.424,.316,cream)
  for(const [v,b,h,d]of [[4.51,3.72,.073,.373],[4.609,3.822,.142,.436],[4.714,3.941,.076,.542],
    [4.918,3.923,.32,.406],[5.122,4.087,.131,.497],[5.24,4.169,.119,.67],[5.394,4.331,.17,.712],[5.523,4.465,.095,.778]])
    box(u,g+v,d/2,b,h,d,cream)
  for(const s of S)for(let k=-9;k<10;k++){
    const t=k*.0819,span=Math.sqrt(Math.max(0,r*r-t*t)),l=Math.max(-span,-t),q=(span+l)/2
    if(span-l>.016)bar(x+s*(q-t)*Math.SQRT1_2,sp+(q+t)*Math.SQRT1_2,-.455,span-l,.017,.021,silk,s*pi/4)
  }
  bar(x,sp-.109,-.543,b+.086,.221,.13,umber)
  for(const v of [.013,.141,.201])bar(x,sp-v,-.451,b+.056,.03,.096,beech)
  for(const s of S){
    box(x+s*.744,g+1.258,-.801,.072,2.484,.587,umber)
    for(const h of [.52,1.167,1.952])bar(x+s*.709,g+h,-.811,.039,.076,.46,beech)
  }
  // Lobby visible through glass. A short marble strip and jamb leaves
  // frame the backlit second doorway, reception desk and visitor panel.
  box(x,g-.104,-1.941,2.431,.392,4.461,'paving')
  box(x,g+.121,-.711,1.57,.049,1.364,pale)
  // Two different covers visible in the pavement outside the threshold.
  // Keep their tops on the street grade, including the longitudinal fall.
  for(const s of S){
    const a=x+.486*s,y=f.grade(a),slope=Math.atan(f.grade(a+.5)-f.grade(a-.5))
    box(a,y+.026,.452,.623,.038,.364,rough,slope)
    box(a,y+.043,.452,.591,.012,.321,0x282829,slope)
    if(s>0)for(let i=-6;i<=6;i++){
      const u=a+i*.043
      bar(u,f.grade(u)+.052,.452,.013,.013,.319,0x655e51,slope)
    }
    else for(const k of S)for(const i of S)
      f.ball(a+.259*k,f.grade(a+.259*k)+.049,.452+i*.114,.012,.012,.012,0x716d62)
  }
  box(x,g+.141,-3.608,1.558,.116,.839,pale)
  box(x,g+1.352,-4.104,1.63,2.611,.12,0x493322)
  const inside=x+.25
  box(inside,g+1.15,-4.013,1.056,2.216,.094,0x816442)
  f.solid(inside,g+2.211,-3.95,new T.CircleGeometry(.54,18,0,pi),0xac915c)
  arc(f,inside,g+2.211,-3.894,1.083,.549,.066,.08,umber)
  for(const s of S)wiring(f,inside,g+2.732,-3.822,inside+s*.465,g+2.237,-3.822,umber)
  for(const v of [0,.464,-.464])bar(inside+v,g+1.166,-3.887,.048,2.133,.055,umber)
  bar(x,g+2.086,-3.852,1.633,.076,.104,umber)
  for(const s of S)bar(x+s*.608,g+1.242,-1.221,.029,2.324,.026,0x837358)
  bar(x,g+2.389,-1.216,1.437,.081,.096,beech)
  bar(x+.184,g+1.226,-1.215,.017,2.278,.024,0x655b4a)
  for(const d of [-1.193,-1.307])bar(x+.225,g+1.041,d,.023,.309,.018,brass)
  glass(f.w,f,x,g+.113,-1.211,1.447,2.306)
  box(x-.542,g+.538,-2.817,.508,.887,.71,0x967548)
  box(x-.542,g+.984,-2.826,.594,.074,.77,0x4e3524)
  box(x-.505,g+.746,-2.441,.291,.118,.021,0x7c3423)
  box(x+.619,g+1.259,-3.044,.22,1.984,.159,0x261e18)
  for(let j=0;j<7;j++)bar(x+.619,g+1.964-j*.085,-2.956,.158,.011,.013,0xb5a384)
  lettering(f,g)
}
// The numbers of the adjoining doors are unconfirmed.
// The blue entrance, white gate, greenery and shallow iron balcony are
// visible together in Rita Fennell's April 2024 entrance photograph.
function neighbour(f){
  const u=blueDoor,y=f.grade(u)
  const {bar,box}=f
  for(const s of S){
    box(u+s*.315,y+1.428,-.569,.561,2.431,.071,blue)
    for(const h of [.677,1.406,2.119]){
      for(const q of S){
        bar(u+s*.315+q*.179,y+h,-.507,.031,.483,.04,0x375679)
        bar(u+s*.315,y+h+q*.251,-.504,.39,.036,.04,0x6686a4)
      }
    }
    f.solid(u+s*.333,y+1.107,-.448,new T.TorusGeometry(.078,.019,5,14).scale(1,1.27,1),brass)
    f.ball(u+s*.333,y+1.186,-.481,.046,.043,.05,brass)
    bar(u+s*.333,y+1.432,-.452,.241,.078,.023,brass)
    bar(u+s*.333,y+1.427,-.433,.211,.051,.017,0x2d2b29)
  }
  for(const s of S){
    bar(u+s*.327,y+.637,.051,.643,.033,.036,white)
    bar(u+s*.327,y+.19,.051,.643,.032,.036,white)
    for(const v of [.446,.739])f.solid(u+s*.167,y+v,.065,new T.TorusGeometry(.069,.01,4,12),white)
    annaWire(f,[[u+s*.016,y+.721,.051],[u+s*.248,y+.882,.051],[u+s*.404,y+.788,.051],[u+s*.611,y+.775,.051]],.013,white)
  }
  for(let j=-6;j<=6;j++)bar(u+j*.098,y+.437,.057,.014,.718,.022,white)
  const h=y+3.058
  sash(f,u,h+.059,1.344,2.327,white)
  for(let j=-5;j<=5;j++){
    const t=j/5,d=.749-.322*t*t,v=u+t*1.016
    bar(v,h+.419,d,.024,.914,.034,ivory)
    if(j<5){
      const d2=.749-.322*((j+1)/5)**2
      f.w.wall(...f.at(v,d),...f.at(v+.2032,d2),h-.113,.153,.164,pale)
      for(const a of [.044,.442,.87])f.w.wall(...f.at(v,d),...f.at(v+.2032,d2),h+a,.041,.044,ivory)
      for(const a of [.228,.655])f.solid(v+.093,h+a,(d+d2)*.5,new T.TorusGeometry(.081,.012,4,12).scale(1,1.953,1),ivory)
    }
  }
  box(u,h-.085,.284,2.013,.168,.552,pale)
  for(const s of S)box(u+s*.788,h-.23,.239,.224,.277,.434,stone)
  for(let j=0;j<2;j++){
    const x=u+.836+.084*j
    annaWire(f,[[x,y+.057,.266],[x+.053,y+1.067,.201],[x-.012,y+2.014,.223],
      [x-.27,y+2.49,.289],[u-.769,y+2.684,.242]],.027,0x5c4a2d)
  }
  for(let j=0;j<69;j++){
    const t=j/68,angle=j*2.41,r=.085+Math.cos(j*2.97)**2*.097
    const w=Math.max(0,(t-.629)/.371),x=u+.889-1.67*w+.143*Math.cos(angle)
    const v=y+.316+Math.min(1,t/.654)*2.296+.116*Math.sin(j*3.284),d=.249+Math.sin(angle)*.072
    f.ball(x,v,d,r*.85,r*.75,r*.854,[0x374a28,0x354837,0x54613c,0x596e36][j%4],6)
    if(j%2)f.ball(x+.067,v+.049,d+.082,.078,.037,.044,0x718053,5)
  }
}

function ashlarBase(f,l,r,h=1.11,d=.181){
  const count=Math.ceil((r-l)/1.757)
  for(let i=0;i<count;i++){
    const a=l+(r-l)*i/count,b=l+(r-l)*(i+1)/count
    const u=(a+b)*.5,y=f.grade(u)
    f.box(u,y+h/2-.105,d*.437,b-a-.008,h+.224,d,aged)
    f.box(u,y+h-.045,d/2,b-a,.137,d+.027,stone)
    f.box(u,y+h+.026,d/2,b-a,.064,d+.058,pale)
  }
}
function chapelReveal(f,x,v,b,h){
  f.box(x,v+h/2,.043,b,h,.075,0x3e3930)
  for(const s of S){
    f.box(x+s*(b+.152)/2,v+h/2,.113,.148,h+.135,.222,stone)
    f.box(x,v+h/2+s*(h/2+.066),.137,b+.311,.165,.284,pale)
  }
  const nx=Math.max(3,Math.floor(b/.139))
  for(let j=1;j<nx;j++)f.bar(x+b*(j/nx-.5),v+h/2,.118,.025,h,.022,iron)
  for(let j=1;j<=4;j++)f.bar(x,v+h*j/5,.138,b,.026,.025,iron)
  f.bar(x,v+h/2,.139,.061,h,.051,0x504535)
  f.bar(x,v+h*.442,.143,b,.057,.054,0x514439)
  ledge(f,x,v-.127,b+.432,.387)
}
function highRound(f,x,v,r){
  f.solid(x,v,.057,new T.CircleGeometry(r,28),0x514131)
  for(const [R,t,d,c]of [[r+.164,.119,.088,stone],[r+.037,.064,.137,pale],[r-.097,.034,.11,0x7c6753],[r*.288,.035,.117,brass]])
    f.solid(x,v,d,new T.TorusGeometry(R,t,6,32),c)
  for(let j=0;j<6;j++)f.bar(x,v,.131,r*1.84,.037,.057,iron,j*pi/6)
}
function dwellings(f){
  const {box,bar}=f
  for(const [i,[x,b,d,h,c,r=0]]of residential.entries()){
    const y=annaDoor(f,{centre:x,width:b,depth:d,height:h},c,r)
    if(!r&&x!==blueDoor){
      annaGrate(f,x,y+h+.125,b-.212,.587)
      ledge(f,x,y+h+.909,b+.398,.251)
    }
    if(i===0||i===3||i===6)annaPipe(f,x-1.253,y,f.top(x)-y-.262,0x716258)
  }
  for(const [x,c]of [[8.378,grey],[11.743,slate],[14.278,pine]]){
    for(const [j,v]of [-10.438,-6.468].entries()){
      if((x===11.743&&!j)||(x===8.378&&j))gallery(f,x,v-.122,2.526,c,4,2.617)
      else sash(f,x,v+.186,1.258,2.282,c,j===0?'l':'')
    }
  }
  band(f,6.62,15.764,-6.959,.234)
  for(const [i,x]of [17.775,21.183,24.962,28.514,blueDoor].entries()){
    const g=i<4?-9.613:-9.224,c=[0x665643,0x647f73,0x395046,0x6d584f,ivory][i]
    if(i===0||i===2)gallery(f,x,g,2.831,c,4,2.667)
    else if(i!==4){
      sash(f,x,g+.139,1.198,2.284,c,i===3?'o':'')
      if(i===1)metal(f,x,g,1.994,iron,.769)
    }
    const v=g+3.852
    if(i===1||i===3)gallery(f,x,v,2.493,i===1?0x62574b:0x455952,4,2.499)
    else sash(f,x,v+.169,1.219,2.281,c,i===4?'':'o')
    sash(f,x,-1.493,1.183,2.359,i===4?ivory:grey,i%3?'':'l')
    if(i===1)annaGrate(f,x,1.57,1.031,.634)
  }
  for(const x of [19.547,26.67]){
    annaGrate(f,x,f.grade(x)+.497,.755,1.32)
    annaUnit(f,x,-8.592,.32)
  }
  neighbour(f)
  band(f,15.764,32.549,-2.094,.222)
  for(const [u,h]of [[16.186,4.489],[22.982,5.424],[29.586,4.724]]){
    const v=f.grade(u)+h
    box(u,v,.094,.233,.419,.155,0x766757)
    bar(u,v+.144,.182,.179,.049,.019,0xc6b898)
  }
}
export function dominicFlank(w,face,top){
  const f=annaFrame(w,face)
  const bands=[[6.62,15.764,top],[15.764,30.042,3.119],[30.042,face.L,4.033]]
  f.top=x=>bands.find(([l,r])=>x>=l&&x<r)?.[2]??top
  for(const [l,r,h]of bands){
    if(h>top+.05)f.box((l+r)/2,(h+top)/2-.043,-3.49,r-l,h-top+.086,6.998,stone)
    band(f,l,r,h-.293,.42)
    f.box((l+r)/2,h-.069,.073,r-l,.431,.244,stone)
    f.box((l+r)/2,h+.176,.081,r-l,.087,.37,pale)
  }
  dwellings(f)
  // The shallow break in the roof above the blue door is followed by
  // two taller rooms behind the street parapet, visible from Republic.
  f.box(43.117,5.12,-5.622,18.593,2.236,5.414,stone)
  band(f,33.875,face.L,3.472,.19)
  blackFriars(f)
  const v=f.grade(hall),g=f.grade
  ashlarBase(f,36.676,face.L,1.217,.164)
  recessLight(f,hall+2.835,v+2.827,.467,.737)
  recessLight(f,hall+2.835,v+5.443,.455,.724)
  annaPipe(f,hall+3.541,v+.138,14.674,0xd0c19a)
  // Narrow screened lights and deeper rectangular windows above the
  // plinth of the oratories. The last return abuts the basilica.
  for(const [j,x]of [39.55,43.379,47.35,51.373].entries()){
    const y=g(x)
    if(j!==2)recessLight(f,x,y+1.48,.561,.89)
    if(j%2)recessLight(f,x,y+4.265,.623,.93)
    chapelReveal(f,x,-5.998,1.06,1.912)
    chapelReveal(f,x,-1.386,1.266,2.306)
  }
  chapelReveal(f,hall,-5.853,1.497,1.986)
  chapelReveal(f,hall,-1.386,1.266,2.306)
  for(const x of [41.378,45.379,49.358,52.812])
    f.box(x,-4.289,.066,.297,14.993,.143,pale)
  band(f,38.433,face.L,-3.181,.243)
  annaPipe(f,49.237,g(49.237),15.51,0x9f9381)
  f.finish()
}

function order(f,x,b,base,y,ionic=false){
  const {box}=f
  box(x,(base+y)/2,.094,b,y-base,.209,pale)
  for(const [off,h,w,t]of [[.37,.746,.09,.252],[.783,.116,.128,.287],[.911,.108,.21,.337],
    [1.017,.075,.111,.301],[y-base-.69,.09,.079,.246],[y-base-.413,.427,.106,.29],
    [y-base-.196,.124,.143,.315],[y-base-.068,.128,.284,.411]])
    box(x,base+off,t/2,w+b,h,t,pale)
  if(ionic){
    for(const s of S){
      const u=x+s*(b*.474)
      for(const a of [.118,.064])f.solid(u,y-.373,.31,new T.TorusGeometry(a,.026,5,14),cream)
      f.ball(u,y-.373,.311,.043,.043,.053,silk)
    }
    for(let i=-2;i<=2;i++)box(x+i*b*.111,y-.501,.276,.037,.217,.086,cream)
  }
}
function cooling(f,x,v){
  const b=1.457,h=1.937,r=.717
  f.box(x,v+h/2,.058,b,h,.081,0x3c372e)
  f.solid(x,v+h,.103,new T.CircleGeometry(r,22,0,pi),0x413e35)
  arc(f,x,v+h,.117,b,r,.149,.254,pale)
  arc(f,x,v+h,.229,b+.294,r+.147,.072,.124,stone)
  for(const s of S){
    f.box(x+s*(b+.148)/2,v+h/2,.137,.153,h,.261,stone)
    f.box(x+s*(b+.148)/2,v+h,.176,.322,.14,.336,pale)
  }
  ledge(f,x,v-.054,b+.494,.356)
  for(let j=-4;j<=4;j++){
    const dx=j*.151,t=h+Math.sqrt(r*r-dx*dx)
    f.bar(x+dx,v+t/2,.175,.024,t,.038,iron)
  }
  for(const t of [.371,.799,1.222,1.647,h])f.bar(x,v+t,.183,b,.034,.049,iron)
  f.box(x,v+h+r+.127,.25,.181,.228,.219,pale)
}
export function basilicaFlank(w,face,top){
  const f=annaFrame(w,face),L=f.L,aisle=top-2.85
  const left=8.534,right=19.891,bell=L-6.02,g=f.grade
  const {box,bar}=f
  // DSM crest at z 65–75 corresponds to the high arm of the crossing.
  // The adjacent aisle roof and the first three domes are in dominican.js.
  box((left+right)/2,top-1.445,-2.836,right-left,2.899,5.702,stone)
  box((left+right)/2,top+.901,-2.836,right-left,1.804,5.702,stone)
  for(const [a,b,y]of [[0,left,aisle],[left,right,top+1.803],[right,bell,aisle],[bell,L,top]]){
    band(f,a,b,y,.481)
    box((a+b)/2,y+.199,.07,b-a,.334,.216,stone)
    box((a+b)/2,y+.397,.096,b-a,.095,.334,pale)
  }
  ashlarBase(f,0,L,1.003,.187)
  for(const [a,b]of [[0,left],[left,right],[right,bell],[bell,L]]){
    const l=g(a)+1.263,r=g(b)+1.263
    box((a+b)/2,(l+r)/2,.117,Math.hypot(r-l,b-a),.077,.26,pale,Math.atan2(r-l,b-a))
  }
  for(const x of [.578,7.871,20.36,26.969,32.969,bell-.386])
    order(f,x,.659,g(x)-.204,aisle-.247)
  order(f,4.084,.324,g(4.084)-.29,aisle-.27)
  for(const x of [9.088,10.079,18.348,19.319])order(f,x,.743,g(x)-.195,top+.741,true)
  band(f,left,right,top+.967,.482)
  const cx=(left+right)/2
  highRound(f,cx,top-1.839,1.414)
  // A second row of round lights belongs to the recessed nave. The
  // high wall is set back roughly eight metres behind the chapel roof.
  const nave=f.inset(7.89)
  nave.bar=nave.box
  nave.box(29.531,top+.904,-.135,18.88,1.819,.27,stone)
  for(const x of [23.943,29.951,35.928])highRound(nave,x,top+.904,.568)
  for(const x of [20.689,26.969,32.969,38.615])
    nave.box(x,top+.868,.079,.425,1.742,.223,pale)
  band(nave,20.091,38.971,top+1.806,.276)
  for(const x of [11.375,17.051])recessLight(f,x,g(x)+1.638,.647,1.083)
  for(const x of [2.369,5.846,23.943,29.951,35.928]){
    const y=g(x)
    cooling(f,x,aisle-3.839)
    recessLight(f,x,y+1.578,.636,.749)
    // Lowest course of the high windows runs level above the sloping base.
    box(x,aisle-4.437,.096,.448,.452,.186,stone)
    box(x,aisle-4.399,.173,.341,.269,.105,pale)
  }
  for(const x of [7.311,20.972,32.294,38.197])annaPipe(f,x,g(x)+.092,aisle-g(x)-.484,0x9c917b)
  // The tower end carries paired Ionic pilasters with a second,
  // wider cornice. These turn the details on the Merchants Street wall.
  for(const x of [bell+.483,bell+1.327,L-1.281,L-.404])
    order(f,x,.661,g(x)-.159,top-2.902,true)
  band(f,bell,L,top-2.372,.673)
  for(let j=0;j<22;j++)box(bell+.146+j*.274,top-2.767,.224,.143,.169,.267,cream)
  highRound(f,L-2.96,top-5.567,.931)
  recessLight(f,L-2.96,g(L-2.96)+1.357,.533,.896)
  for(const x of [bell+.548,L-.513]){
    f.column(x,top+.553,.068,.172,.161,.191,pale,10)
    f.ball(x,top+.781,.068,.167,.228,.167,stone,10)
    f.ball(x,top+1.027,.068,.078,.093,.078,pale,8)
  }
  const u=L-.169,v=top-2.446
  annaWire(f,[[u,v,.184],[u,v-.115,.761],[u,v-.358,1.106],[u,v-.787,1.123]],.033,ink)
  f.solid(u,v-.44,.777,new T.TorusGeometry(.212,.018,4,15).rotateY(pi/2),ink)
  f.column(u,v-.896,1.123,.084,.226,.179,ink,12)
  f.ball(u,v-1.072,1.123,.207,.179,.207,0xe9daba,12)
  f.column(u,v-1.258,1.123,.061,.03,.078,ink,8)
  bar(u,v-.955,1.123,.462,.041,.417,iron)
  f.finish()
}
