import {sprigs} from './gardens.js'
import {streetTrees} from './lowerBarrakka.js'
// Boat Street below the German Curtain and the square posts around
// St Elmo. Footprints are in peninsula.json. All heights are local metres.
import * as T from 'three'
import {surface} from './storefront.js'
import {lip} from './boatGrade.js'

const tower=q=>['cp-tower',960,720,q]
const quay=q=>['cp-quay',960,640,q],scarp=q=>['cp-scarp',960,383,q]
const cream=0xe6deca,frame=0xd4d4c9,rubber=0x373c3a,shade=0x202728
const exposed=tower([306,88,407,123,409,177,301,147])
const salt=tower([45,184,264,219,279,417,38,407])
const battered=scarp([4,51,70,103,88,200,15,248])
const lichen=quay([11,92,193,175,196,293,16,277])
function mass(w,ring,y,top,m){
  const [x,z]=ring[0]
  const path=new T.Shape(ring.map(([a,b])=>new T.Vector2(a-x,z-b)))
  const g=new T.ExtrudeGeometry(path,{depth:top-y,bevelEnabled:false}).rotateX(-Math.PI/2)
  w.mesh(g,m,x,y,z)
}
function faceLoop(front,r,draw){
  for(let e=0;e<r.length;e++)draw(front(r[e],r[(e+1)%r.length]),e)
}
function surround(f,u,y,d,b,h,t,m){
  for(const s of [-1,1]){
    f.box(u+s*(b-t)/2,y+h*.5,d,t,h,t*1.35,m)
    f.box(u,y+h*.5+s*(h-t)/2,d,b-2*t,t,t*1.35,m)
  }
}
// The tower in Bonnici's view is only nine stone courses high. Cut a
// genuine reveal through the inshore face. The end wall towards the
// open sea is blind, with a narrow cap rather than a pitched roof.
const posts=new Map([
  [551965355,[-24.98,2.94,0]],[551965356,[-24.27,2.61,0]],
  [551965357,[-22.22,2.86,2]],[551965358,[-22.93,3.13,3]]
])
function watch(w,front,ring,[y,h,door]){
  mass(w,ring,y-13,y+.018,'dark')
  mass(w,ring,y+h-.225,y+h,'stone')
  faceLoop(front,ring,(f,e)=>{
    const u=f.L/2,base=y-.04,t=y+h-.177
    const run=(a,b,lo,hi,skin)=>{
      const c=(a+b)/2
      f.box(c,(lo+hi)/2,-.244,b-a,hi-lo,.488,'stone')
      surface(f,skin,c,lo,.004,b-a,hi-lo)
    }
    const low=Math.min(...[0,u,f.L].map(s=>f.grade(s)))-2.4
    surface(f,e===1?battered:salt,u,low,.008,f.L,base-low)
    if(e===door){
      const l=u-.503,r=u+.503,s=y+2.056
      run(0,l,base,t,exposed);run(r,f.L,base,t,exposed)
      run(l,r,s,t,tower([312,92,401,122,401,139,312,110]))
      f.box(u,y+1.03,-.465,1.12,2.156,.108,shade)
      for(let j=-3;j<=3;j++)f.box(u+j*.134,y+1.013,-.402,.129,2.024,.045,j%3?0x48463d:0x403f38)
      for(const a of [.327,1.749]){
        f.box(u,y+a,-.366,.94,.072,.031,0x36352f)
        for(const k of [-1,1])f.ball(u+k*.389,y+a,-.343,.021,.021,.018,rubber)
      }
      f.box(u,y+2.156,.023,1.499,.209,.171,'light')
      f.box(u,y+.074,.045,1.071,.148,.168,'dark')
    }else{
      run(0,f.L,base,t,e===(door+2)%4?exposed:tower([306,89,405,122,408,175,305,146]))
    }
    const n=Math.round(h/.312)
    for(let j=0;j<n;j++){
      const b=j%2?.447:.252
      f.box(b/2,y+(j+.5)*(h-.158)/n,.009,b,(h-.158)/n-.01,.031,j%3?'stone':'light')
    }
    f.box(u,y+h-.103,-.132,f.L+.075,.149,.368,'dark')
    for(let i=0;i<5;i++)f.box(f.L*(i+.5)/5,y+h-.026,-.13,f.L/5-.006,.094,.39,'light')
  })
}

// Divide the side lights, lower kick plate and the folded sliding
// leaves separately. The glass sits behind the outer metal frames.
function glazing(f,u,y,b,h,pieces,d=.021,reflect=true){
  const pane=b/pieces
  f.box(u,y+h*.5,d-.047,b,h,.085,shade)
  for(let i=0;i<pieces;i++){
    const v=u+(i+.5-pieces*.5)*pane
    f.box(v,y+h*.5,d,pane-.06,h-.067,.029,i%3===1?0x405157:0x34454b)
    if(reflect)surface(f,['mx-dome',960,640,[479,507,490,507,490,518,479,518]],v,y+.055,d+.016,pane-.085,h-.11)
    f.box(v-pane*.5+.022,y+h*.5,d+.036,.051,h,.084,frame)
    if(pieces>3)f.box(v,y+h*.76,d+.029,pane,.042,.073,frame)
  }
  surround(f,u,y,d+.049,b,h,.063,frame)
  f.box(u,y-.023,d+.052,b+.064,.065,.181,cream)
}
function nameplate(w,f,u,y){
  const c=document.createElement('canvas');c.width=1536;c.height=160
  const g=c.getContext('2d')
  g.fillStyle='#fffdf1';g.textBaseline='middle';g.textAlign='center'
  g.font='bold 142px Arial, sans-serif'
  g.fillText('C A P O   C R U D O',768,86,1510)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const m=new T.MeshStandardMaterial({map,alphaTest:.42,roughness:.71})
  m.name='Capo Crudo · harbour lettering'
  f.solid(u,y,.099,new T.PlaneGeometry(6.93,.739),m)
}
// Godwin Borg's 2024 waterfront view and the building pictured in
// November 2025. Retain the lettering. No open restaurant or diners.
function terrace(w,front,ring){
  const y=-43.47,t=y+3.888
  mass(w,ring,-49.01,t-.19,cream)
  mass(w,ring,t-.19,t-.093,0xb9b4aa)
  faceLoop(front,ring,(f,e)=>{
    const u=f.L/2
    f.box(u,t-.081,-.053,f.L+.046,.19,.232,frame)
    f.box(u,y+.161,.015,f.L,.318,.058,'dark')
    if(e===1||e===3){
      // Street and waterfront frames point in opposite directions.
      const x=v=>e===1?v:f.L-v
      for(const [v,b] of [[1.98,2.11],[4.892,1.6],[6.987,1.582]]){
        glazing(f,x(v),y+1.314,b,1.374,2,.024,false)
      }
      if(e===1)nameplate(w,f,x(4.224),y+3.26)
      else{
        f.box(x(4.32),y+2.737,.184,6.882,.094,.545,frame)
        for(const v of [1.41,4.39,7.26])f.box(x(v),y+2.694,.314,.431,.056,.177,rubber)
      }
      const left=10.459,right=f.L-.171
      glazing(f,x((left+right)/2),y+.691,right-left,2.511,6,.045)
      for(let j=0;j<=6;j++){
        const v=x(left+(right-left)*j/6)
        f.box(v,y+2.26,.087,.088,3.221,.161,frame)
        f.box(v,t+.043,-2.442,.109,.112,5.027,frame)
      }
      for(const off of [.71,3.241,3.74])f.box(x((left+right)/2),y+off,.089,right-left+.136,.104,.178,cream)
      f.box(x(9.224),y+1.965,.14,2.38,3.89,.31,cream)
      if(e===3){
        glazing(f,x(9.209),y+.057,1.709,2.567,2,.306,false)
        for(const j of [-1,1])f.box(x(9.209+j*.116),y+1.124,.414,.029,.633,.046,0x939693)
        f.box(x(9.218),y+2.858,.373,2.405,.114,.616,frame)
      }else{
        glazing(f,x(9.209),y+1.653,1.452,.683,2,.303,false)
        for(let j=0;j<7;j++)f.box(x(11.01+j*1.39),y-.308,.038,.381,.232,.05,rubber)
      }
      f.box(u,y+.428,.088,f.L,.088,.198,cream)
    }else if(e===2){
      glazing(f,u,y+.686,f.L-.382,2.58,6,.035)
      f.box(u,y+3.464,.037,f.L,.205,.163,frame)
    }else{
      for(let i=0;i<4;i++)glazing(f,1.676+i*2.238,y+1.262,1.717,1.442,2,.024,false)
      for(const v of [.541,f.L-.392])f.column(v,y+1.823,.118,.04,.04,3.779,frame)
    }
  })
  const f=front(ring[1],ring[2])
  for(let i=0;i<2;i++){
    const u=2.76+i*2.42
    f.box(u,t+.342,-5.771,2.151,.835,1.102,0xb7b8b1)
    for(const a of [-.55,.55]){
      f.solid(u+a,t+.347,-5.21,new T.CylinderGeometry(.324,.324,.051,20).rotateX(Math.PI*.5),rubber)
      for(let j=-4;j<=4;j++)f.box(u+a,t+.347+j*.061,-5.177,.531,.019,.027,0x9a9b92)
    }
  }
}

// The boat sheds stand at the foot of the upper road. The road-facing
// sides are documented better than the two very narrow internal yards.
function closedLeaf(f,u,y,b,h,paint,skin){
  f.box(u,y+h/2,.034,b,h,.065,shade)
  surface(f,skin,u,y+.053,.075,b-.058,h-.09)
  surround(f,u,y,.089,b,h,.071,paint)
  const n=Math.ceil(b/.146)
  for(let i=1;i<n;i++)f.box(u+(i/n-.5)*b,y+h/2,.081,.012,h-.116,.014,paint)
  f.box(u,y+h/2,.102,.055,h,.05,paint)
  for(const a of [.199,h-.197]){
    f.box(u,y+a,.108,b-.068,.057,.031,paint)
    for(const s of [-1,1])f.box(u+s*(b*.5-.192),y+a,.132,.236,.044,.03,0x3a423e)
  }
  f.box(u-.079,y+1.117,.141,.163,.041,.059,0x9d967e)
  f.box(u,y+h+.116,.086,b+.241,.213,.196,'light')
}
const green=0x3c5a49,marina=quay([80,367,136,363,137,422,80,441])
const narrow=quay([49,383,68,380,68,440,49,443])
function stores(w,front,r){
  const y=-42.912,h=5.886
  mass(w,r,y-6,y+h,'stone')
  faceLoop(front,r,(f,e)=>{
    const u=f.L/2
    // A run of flat roof and a thin separate drip edge turn the two courts.
    f.box(u,y+h+.106,-.101,f.L+.035,.288,.243,'stone')
    f.box(u,y+h+.262,-.104,f.L+.064,.063,.312,'light')
    if(e===9){
      // Five slit vents, two dark rectangular openings and the arched
      // reveal in the 2017 harbour photograph. Each chase ends below
      // the parapet. The dark drum behind belongs to the curtain.
      const wall=q=>['cp-curtain',4608,3072,q]
      surface(f,wall([1608,1870,2065,1870,2065,1923,1608,1923]),u,y+.026,.006,f.L,5.572)
      f.box(u,y+5.667,.064,f.L,.171,.222,'light')
      for(const v of [2.979,7.341,12.093,17.793,22.493]){
        f.box(v,y+3.315,.027,.529,2.768,.04,'dark')
        f.box(v,y+4.437,.056,.396,.43,.027,shade)
        f.box(v,y+4.714,.058,.55,.094,.163,'stone')
        for(const d of [-1,1])f.box(v+.227*d,y+3.346,.059,.071,2.81,.068,'stone')
      }
      for(const v of [17.643,23.622]){
        closedLeaf(f,v,y+.061,1.608,2.803,0x3c4742,narrow)
        f.box(v,y+3.204,.041,1.545,.559,.061,shade)
        for(let j=-4;j<=4;j++)f.box(v+.141*j,y+3.203,.079,.034,.577,.027,rubber)
      }
      const mid=14.723,base=y+2.168
      f.box(mid,y+1.08,.034,2.064,2.188,.054,shade)
      f.solid(mid,base,.059,new T.CircleGeometry(1.026,20,0,Math.PI),shade)
      for(let j=-6;j<=6;j++){
        const x=j*.151,H=2.161+Math.sqrt(1.015**2-x*x)
        f.box(mid+x,y+H/2,.074,.145,H,.038,j%3?0x49453b:0x403d36)
      }
      for(const d of [-1,1]){
        for(let j=0;j<7;j++)f.box(mid+d*1.176,y+(j+.5)*.309,.061,.322,.303,.187,'stone')
        f.box(mid+d*.153,y+1.248,.128,.044,.336,.051,0x907854)
      }
      for(let j=0;j<13;j++){
        const a=(j+.5)*Math.PI/13
        f.box(mid+1.168*Math.cos(a),base+1.168*Math.sin(a),.067,j===6?.428:.327,.294,.195,j===6?'light':'stone',a)
      }
      const v=9.66
      f.box(v,y+h+.83,-2.894,5.523,1.793,3.859,'stone')
      f.box(v,y+h+1.688,-2.878,5.863,.184,4.171,'light')
      f.box(v,y+h+.864,-.946,4.829,1.155,.076,shade)
      for(let j=-8;j<=8;j++)f.box(v+j*.29,y+h+.866,-.857,j%4?.047:.16,1.266,.133,j%4?rubber:'light')
      f.box(v,y+h+.939,-.851,4.773,.047,.056,rubber)
    }else if([0,8].includes(e)){
      closedLeaf(f,u,y+.11,1.617,2.449,green,narrow)
      for(const v of [-.38,.38])f.box(u+v,y+3.73,.028,.232,.446,.079,shade)
    }else{
      f.box(u,y+1.087,.034,f.L,2.123,.078,'dark')
      if(f.L>4.1)f.box(u,y+3.471,.022,1.132,.443,.061,rubber)
    }
  })
}
function enclosure(w,front,r){
  const y=-42.921
  mass(w,r,y-4,y+2.963,0x526154)
  faceLoop(front,r,(f,e)=>{
    const u=f.L/2,n=Math.ceil(f.L/.129)
    f.box(u,y+.217,.032,f.L,.455,.106,'dark')
    for(let i=0;i<n;i++)f.box((i+.5)*f.L/n,y+1.655,.018,.032,2.448,.051,0x4a614c)
    for(let i=0;i<4;i++)f.box(i*f.L/4,y+1.52,.051,.057,2.922,.08,green)
    if(e===2||e===3){
      closedLeaf(f,u,y+.105,1.275,2.06,green,marina)
      f.box(u+1.335,y+1.415,.059,.774,.516,.103,0x23513e)
      for(let i=0;i<6;i++)f.box(u+1.335,y+1.205+i*.084,.127,.748,.047,.061,0x566d4a)
    }
    f.box(u,y+2.973,0,f.L+.25,.113,.351,0x7e8b78)
  })
}
// Flat stores beside the slipway. The 2018 DSM steps up from about
// 9 m to 10 m above sea level on the landward half. Neither a shop
// name nor the placement of an individual service door is confirmed.
function quayYard(w,front,r){
  const y=-43.327,h=3.337,high=4.203
  const west=front(r[3],r[0]),east=front(r[2],r[1])
  const a=west.L*.576,b=east.L*.576
  mass(w,r,y-5,y+h,'stone')
  mass(w,[west.at(a),r[0],r[1],east.at(b)],y+h-.01,y+high,0xcdb797)
  for(const [f,start,end,t] of [[west,0,a,h],[west,a,west.L,high],[east,0,b,h],[east,b,east.L,high],
    [front(r[2],r[3]),0,Math.hypot(r[2][0]-r[3][0],r[2][1]-r[3][1]),h]]){
    const u=(start+end)/2,L=end-start
    f.box(u,y+t-.027,0,L+.054,.112,.159,'light')
    f.box(u,y+.21,.016,L,.386,.064,'dark')
    if(f!==east&&f!==west){
      const v=L*.454
      f.box(v,y+2.578,.048,5.84,.816,.106,shade)
      f.box(v,y+3.044,.194,6.364,.188,.63,'light')
      closedLeaf(f,v,y+.045,2.036,2.089,frame,narrow)
      for(const d of [-1,1])f.box(v+d*2.915,y+1.407,.101,.273,2.939,.245,'stone')
      f.box(L-.909,y+1.142,.09,1.418,2.243,.269,frame)
      for(let j=0;j<6;j++)f.box(L-.909,y+.393+j*.172,.234,1.053,.043,.039,0x8a8c84)
    }else if(f===west&&start===0){
      closedLeaf(f,u,y+.073,1.794,2.505,green,marina)
    }else{
      for(const x of [u-1.687,u+1.687]){
        f.box(x,y+2.49,.029,1.331,.58,.099,shade)
        for(let j=-2;j<=2;j++)f.box(x,y+2.49+j*.101,.104,1.351,.052,.097,green,0,.257)
      }
    }
  }
  for(let j=0;j<3;j++){
    const u=a+1.17+j*1.62
    west.box(u,y+high+.31,-4.721,1.298,.605,.751,0xbcb7a2)
    for(let k=-2;k<=2;k++)west.box(u,y+high+.316+k*.071,-4.327,1.076,.023,.037,rubber)
  }
}

export function shoreBuilding(w,front,id,ring){
  if(posts.has(id))watch(w,front,ring,posts.get(id))
  else if(id===1335987073)terrace(w,front,ring)
  else if(id===298475099)stores(w,front,ring)
  else if(id===1335976533)enclosure(w,front,ring)
  else if(id===1335976532)quayYard(w,front,ring)
  else return false
  return true
}

// St Sebastian Curtain. OSM 298475094 and the 2018 orthophoto show
// a low perimeter around the service yard. Leave a break for access.
function stSebastian(w,front){
  const f=front([718.82,-328.59],[652.73,-337.82])
  for(const [a,b]of [[0,21.811],[26.057,f.L]]){
    const n=Math.ceil((b-a)/1.282)
    for(let j=0;j<n;j++){
      const u=a+(j+.5)*(b-a)/n,y=f.grade(u),width=(b-a)/n
      f.box(u,y+.433,0,width+.011,1.251,.364,'dark')
      f.box(u,y+1.078,0,width-.011,.143,.424,'stone')
    }
    w.fence(...f.at(a),...f.at(b),.445)
  }
  let seed=712
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  const leaf=sprigs(w,random)
  const at=(x,z)=>streetTrees(w,w.ground(x,z),leaf,random)
  at(691.752,-319.864).palm(691.752,-319.864,8.58,4.453)
  for(const [x,z,h,r]of [[675.86,-331.363,3.145,2.031],[660.312,-331.47,2.559,1.482],[683.344,-322.74,3.304,1.924]])
    at(x,z).tree(x,z,h,r,false)
  const x=657.814,z=-311.356
  for(const [y,t,b,h,m]of [[-31.817,1.79,.527,2.259,'dark'],[-30.571,1.93,1.85,.279,'stone'],
    [-28.834,1.821,1.814,3.211,'stone'],[-27.141,1.942,1.942,.216,'light'],[-26.965,1.839,1.914,.152,'stone']])
    w.cyl(x,y,z,t,b,h,m,24)
  for(let j=-2;j<=2;j++){
    const a=.586*j
    w.box(x+1.816*Math.sin(a),-28.59,z-1.815*Math.cos(a),.138,1.061,.049,shade,-a)
  }
  w.block(x,z,3.847,3.847)
}

export function boatStreet(w,front){
  stSebastian(w,front)
  // Work from east to west so the local positive normal points out to sea.
  for(let i=1;i<lip.length;i++){
    const f=front(lip[i],lip[i-1]),u=f.L/2,top=-24.88
    // The coping in marsamxettLanding already supplies the full
    // collision perimeter. Keep the lower face inside that same line.
    f.box(u,(top-47)/2,-.236,f.L+.169,top+47,.976,'rough')
    surface(f,i%3===1?lichen:salt,u,-43.87,.263,f.L,18.62)
    f.box(u,-28.736,.216,f.L+.057,.243,.451,'stone')
    f.box(u,-41.327,.247,f.L+.07,.231,.216,'dark')
    const n=Math.ceil(f.L/2.55)
    for(let j=0;j<n;j++){
      const x=f.L*(j+.416)/n
      f.box(x,-27.415,.275,.152,.216,.069,0x534735)
      f.box(x,-27.552,.307,.221,.066,.115,'dark')
    }
  }
}
