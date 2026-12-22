// Triq San Mikiel through the arch to Marsamxett. The May 2025 photographs
// show both elevations of the house on the St Sebastian Street bend.
import * as T from 'three'
import {annaDoor,annaFrame,annaGrate,annaPipe,annaRail,annaWire} from './annaStreet.js'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'
import {parked} from './parked.js'
import {busStop} from './hospitalLower.js'
const bend=298475111,row=298475097
const ivory=0xece8db,ochre=0xae8157,honey=0xb59567,green=0x405946,teal=0x375453,putty=0xaa9485
const iron=0x262629,black=0x292b2a,stone='stone',cream='light',worn='dark',sides=[-1,1]
const cuts=items=>items.map(([centre,width,depth,height,col,r])=>({centre,width,depth,height,col,r}))
const facades={
  [bend]:{
    3:cuts([[2.371,1.246,.447,2.61,green],[7.46,1.49,.646,3.04,ochre,.433],
      [11.989,1.179,.536,2.782,putty],[16.32,1.326,.777,2.835,teal],
      [22.977,1.324,.592,2.959,0x94847a],[25.871,1.317,.654,2.948,ivory],[28.783,1.337,.592,2.959,honey]]),
    4:cuts([[1.883,1.342,.654,3.147,0x555d52],[8.125,1.263,.562,3.111,0x938674]]),
    5:[],6:[],
    7:cuts([[35.622,1.253,.548,2.857,green],[41.11,1.464,.571,3.121,0x714739,.51],
      [46.558,1.29,.57,2.625,putty],[50.996,1.261,.673,3.136,teal],[55.825,1.134,.598,2.925,ochre]])
  },
  [row]:{
    1:cuts([[1.749,1.313,.566,2.825,ochre],[6.484,1.285,.58,2.872,green],[11.157,1.269,.558,2.761,0x6b584c],
      [15.76,1.446,.644,3.09,teal,.487],[21.048,1.391,.61,2.923,green],[25.806,1.14,.574,2.847,putty],
      [30.361,1.423,.56,2.792,0x663f2b],[33.993,1.065,.427,2.722,0x533b34],
      [37.224,1.174,.631,3.262,0xd5cec0,.576],[40.182,1.118,.544,2.762,ochre]])
  }
}
export const michaelCuts=(id,e)=>facades[id]?.[e]
export function michaelRoofs(id,e,bays){
  if(!michaelCuts(id,e))return
  for(const b of bays){
    const u=b.centre
    if(id===row)b.roof=u<8?-6.716:u<43?-2.512:-5.461
    else if(e===3)b.roof=u>17?-9.196:-11.489
    else if(e===4)b.roof=u<10.35?-9.196:-11.647
    else if(e===7)b.roof=u<12?-9.863:u<31?-12.599:u<49?-1.97:-2.689
    else b.roof=-10.1
  }
}
// The close crop keeps the chisel marks of the blind panel. Stay
// inside the recessed border to exclude the lamp, cables and sky.
const inset=['mk-vault',960,1280,[450,451,531,447,532,549,451,555]]
const corner=q=>['mk-corner',960,1330,q]
const near=q=>['mk-width',960,780,q]
const balconyPhoto=[
  corner([24,758,114,736,114,845,24,866]),
  corner([345,671,480,644,480,794,345,822]),
  corner([176,522,276,493,276,612,176,642]),
  corner([630,314,696,361,696,444,630,411])
]
const greenGlass=near([780,314,821,304,822,394,780,400])
const greyGlass=corner([309,492,345,481,345,559,309,568])
const warmGlass=corner([326,353,350,345,350,405,326,413])
const lime=near([643,331,723,299,723,448,643,466])
const panel=near([518,515,544,511,544,558,518,561])
const masonry=corner([576,931,711,929,710,1013,576,1021])
const fanlight=corner([300,901,350,899,350,922,300,925])
const streetName=corner([473,854,501,853,501,869,473,872])
const ledge=(f,x,y,b,n,d=.89)=>{
  f.box(x,y-.098,d/2,b+.138,.194,d+.094,stone)
  f.box(x,y+.01,d/2,b+.183,.057,d+.174,cream)
  for(let i=0;i<n;i++){
    const u=x+(b-.482)*(i/(n-1)-.5)
    f.box(u,y-.281,d*.428,.302,.211,d*.88,cream)
    f.box(u,y-.443,d*.33,.231,.166,d*.69,stone,0,.228)
    f.box(u,y-.566,d*.184,.182,.146,d*.405,cream)
  }
}
function sash(f,x,y,b,h,col,photo=greyGlass,hood=true){
  f.box(x,y+h/2,.052,b+.125,h+.13,.067,0x36342e)
  surface(f,photo,x,y,.093,b,h)
  for(const s of sides){
    f.box(x+s*(b+.163)*.5,y+h*.5,.078,.166,h+.225,.19,cream)
    f.bar(x+s*(b-.066)*.5,y+h*.5,.154,.066,h,.067,col)
    f.bar(x,y+h*(s+1)/2,.151,b,.072,.057,col)
  }
  f.bar(x,y+h*.5,.154,.046,h,.062,col)
  if(h>1.81)f.bar(x,y+h-.443,.152,b,.052,.058,col)
  if(col===ivory)f.bar(x,y+.745,.151,b,.045,.061,col)
  f.box(x,y-.069,.149,b+.381,.137,.317,stone)
  f.box(x,y+h+.087,.119,b+.388,.179,.245,stone)
  if(hood){
    f.box(x,y+h+.204,.131,b+.535,.065,.358,cream)
    f.box(x,y+h+.279,.179,b+.656,.089,.403,stone)
  }
  glass(f.w,f,x,y+.043,.129,b-.079,h-.091)
}
// Keep each photographed timber case on a projecting box. Separate panes,
// framing and apron fillets are visible from the pavements on either side.
function enclosed(f,x,y,b,i){
  const tint=[ivory,ivory,putty,0xc7af88][i],d=.937,h=i<2?2.763:2.667
  const wood=i<2?0xe6e3d8:i===2?0x998779:0xc3a676
  ledge(f,x,y,b,3,d)
  f.box(x,y+h/2,d/2,b,h,d,tint)
  surface(f,balconyPhoto[i],x,y+.018,d+.006,b-.02,h-.035)
  for(const k of [0,.294,.792,1])f.bar(x,y+h*k,d+.03,b+.074,.066,.068,wood)
  for(let j=0;j<=4;j++){
    const u=x+b*(j/4-.5)
    f.bar(u,y+h*.642,d+.032,.057,h*.7,.074,tint)
    if(j<4)glass(f.w,f,u+b/8,y+h*.32,d+.018,b/4-.092,h*.454)
  }
  for(const s of sides){
    const u=x+s*(b/2+.016)
    f.bar(u,y+h*.549,d*.492,.055,h*.465,d*.82,0x374556)
    f.bar(u,y+h*.903,d*.492,.055,h*.118,d*.82,0x34435a)
    for(const k of [.306,.787,.825])f.bar(u,y+h*k,d*.494,.107,.055,d,wood)
    for(const k of [.094,.892])f.bar(u,y+h*.536,d*k,.103,h*.863,.066,tint)
  }
  f.box(x,y+h+.044,d*.492,b+.184,.097,d+.143,wood)
  f.box(x,y+h+.106,d*.492,b+.243,.047,d+.211,worn)
}
// Curved wrought-iron rail with narrow paired lozenges, not a flat image.
function bow(f,x,y,b,curve=.19,d=.702){
  const n=Math.round(b/.19),a=b/n,Z=t=>d+curve*(1-4*t*t)
  for(let i=0;i<n;i++){
    const t=(i+.5)/n-.5,u=x+b*t,z=Z(t)
    const yaw=Math.atan2(Z(t-.5/n)-Z(t+.5/n),a)
    f.box(u,y-.096,z*.492,a+.034,.184,z+.132,stone)
    for(const h of [.095,.872,1.009])f.box(u,y+h,z,a+.034,.039,.036,iron)
    f.bar(u,y+.545,z,.026,.96,.026,iron)
    for(const s of sides){
      f.bar(u+s*a*.221,y+.604,z-s*a*.221*Math.sin(yaw),.018,.379,.019,iron,s*.23)
      f.bar(u+s*a*.221,y+.264,z-s*a*.221*Math.sin(yaw),.018,.341,.019,iron,-s*.25)
    }
  }
  for(const s of sides){
    const u=x+s*b/2
    f.bar(u,y+1,d/2,.039,.046,d,iron)
    for(let j=0;j<6;j++)f.bar(u,y+.524,d*j/5,.026,.971,.026,iron)
    f.box(u-.254*s,y-.343,.333,.207,.362,.599,cream,0,.227)
  }
}
function line(f,x,y){
  f.bar(x,y+1,.809,.047,2.04,.045,iron)
  f.bar(x,y+2,1.192,.045,.044,.805,iron)
  f.ball(x,y+1.924,1.57,.039,.085,.044,black)
}
function cornice(f,a,b,y){
  const x=(a+b)*.5
  for(const [dy,h,d,m]of [[-.39,.097,.166,worn],[-.18,.324,.208,stone],[.008,.069,.442,cream],[.114,.145,.529,stone],[.227,.069,.606,cream]]){
    f.box(x,y+dy,d*.348,b-a+.05,h,d,m)
  }
}
function cornerHouse(f,e){
  const side=e===4,g=-25.581
  const a=side?0:f.L-16.167,b=side?10.39:f.L
  const axes=side?[1.966,5.361,8.37]:[a+1.742,a+4.92,a+8.048,a+11.227,a+14.304]
  const y1=g+3.765,y2=g+7.681,y3=g+11.647
  cornice(f,a,b,-9.196)
  for(const [i,x]of axes.entries()){
    const end=!side&&(i===0||i===4),middle=i===1&&side||i===2&&!side
    if(end)enclosed(f,x,y1,3.01,i===0?0:1)
    else sash(f,x,y1+(side&&i===0?1.071:.054),1.144,side&&i===0?1.609:2.66,ivory,panel,false)
    if(!side&&middle)enclosed(f,x,y2,3.062,2)
    else sash(f,x,y2+(end||side?.063:.853),1.215,end||side?2.715:1.94,0x52443c,greyGlass,false)
    if(end)bow(f,x,y2,1.998)
    if(side&&middle){
      arc(f,x,y3+2.419,.191,2.946,.649,.177,.317,stone)
      enclosed(f,x,y3,2.831,3)
    }else sash(f,x,y3+.045,1.193,2.674,green,warmGlass)
    if(end||side&&!middle)bow(f,x,y3,1.942,.014)
  }
  if(side){
    ledge(f,5.159,y1,8.312,7,.449)
    bow(f,5.159,y2,9.236,.002,.884)
    for(const u of [1.626,4.128,6.191,8.607])f.box(u,y2-.34,.312,.258,.36,.622,stone,0,.238)
    for(const x of [3.071,6.951])line(f,x,y2)
    for(const x of [2.599,5.053,7.352])f.ball(x,y1+3.18,.127,.128,.128,.052,0xe8e6dc)
    surface(f,masonry,4.958,g+.157,.034,4.648,3.004)
    f.box(8.082,-7.661,-1.981,4.137,3.082,4.391,stone)
    sash(f,8.085,-8.856,.886,1.687,0x624f37,greyGlass,false)
    annaPipe(f,b-.129,g-.14,16.188,0x574237)
    f.box((b+f.L)*.5,g+1.633,.041,f.L-b,3.394,.089,0xd8d3c6)
    for(const x of [12.666,17.857]){
      surface(f,lime,x,g+3.367,.017,4.956,10.31)
      annaGrate(f,x,g+1.139,1.115,1.58)
      sash(f,x,g+5.371,1.656,3.083,teal,greenGlass)
    }
    return
  }
  const mid=axes[2]
  annaRail(f,mid,y3,8.485,iron,.863)
  for(const u of [mid-2.89,mid+2.89])line(f,u,y3)
  for(let i=0;i<5;i++)f.box(mid+(i-2)*1.524,y3-.34,.333,.249,.319,.661,cream,0,.171)
  for(const x of [22.977,25.871,28.783]){
    const h=f.grade(x)+2.325
    surface(f,fanlight,x,h,-.338,1.265,.499)
    for(let i=-4;i<=4;i++)f.bar(x+i*.136,h+.242,-.307,.018,.496,.018,iron)
  }
  for(const x of [a+1.589,a+14.332])annaGrate(f,x,g+1.351,1.317,1.277,1)
  surface(f,streetName,f.L-.54,g+2.828,.128,.869,.446)
  f.box(f.L-.54,g+3.051,.081,.937,.49,.085,ivory)
  annaPipe(f,a+.138,g,15.778)
  for(const x of [2.35,7.484,11.91,16.175]){
    for(let j=0;j<3;j++){
      const y=g+3.421+j*3.603
      sash(f,x,y+.078,1.228,2.395,j===1?teal:green,greenGlass,false)
      if(j<2)annaRail(f,x,y,2.379,iron,.718)
    }
  }
}
// The opposite wall of the little lane is almost blind up to the roof of
// the passage. Windows on the inhabited side look onto the flagstones.
function houses(f){
  const groups=[[2.179,green],[6.44,0x713b2c],[11.29,teal],[16.024,putty],
    [20.981,green],[25.706,honey],[30.17,0x734231],[34.123,black],[38.735,green]]
  for(const [i,[x,col]]of groups.entries()){
    const y=x<8?-18.485:x<22?-18.989:-19.953
    for(let j=0;j<(i<2?3:5);j++){
      const h=y+j*3.36
      const rail=i!==1&&(i===7||i===6||i===8||((i+j)%3===0))
      if(i<6&&(j===1&&i%2===0||j===2&&i===3))enclosed(f,x,h,2.542,i%3)
      else{
        sash(f,x,h+(rail?.056:.71),1.104,rail?2.321:1.692,col,(i+j)%2?greyGlass:greenGlass,false)
        if(rail)annaRail(f,x,h,i===7&&j===1?3.167:2.313,i===6&&!j?ivory:iron,.724,i===7&&!j)
      }
    }
  }
  for(const x of [8.218,18.155,28.181,40.932])annaPipe(f,x,f.grade(x),16.25)
  {
    const x=8.3,y=-16.42
    f.bar(x,y,.152,.081,.619,.132,iron)
    annaWire(f,[[x,y-.224,.166],[x,y+.07,.55],[x,y+.256,1.395],[x,y+.294,1.843]],.031,iron)
    f.ball(x,y+.221,1.832,.166,.086,.304,0x909190)
    f.ball(x,y+.151,1.84,.126,.043,.227,0xe5ddc2)
  }
  for(const [a,b,h]of [[1.392,15.77,-17.648],[15.77,27.733,-18.19],[27.733,41.6,-18.836]]){
    annaWire(f,[[a,h,.176],[(a+b)/2,h-.467,.21],[b,h-.351,.162]],.017,iron)
  }
  // The double cantilever holds a long lamp out over the centre
  // of the lane on the approach to the first arch.
  f.bar(35.126,-17.584,1.508,.066,.078,2.918,iron)
  annaWire(f,[[35.126,-18.114,.07],[35.126,-17.618,1.043],[35.126,-17.44,2.88]],.028,iron)
  f.ball(35.13,-17.431,3.025,.134,.107,.386,0x68665a,12)
  f.ball(35.13,-17.488,3.054,.128,.064,.342,0xd8d2bf,12)
  // Bent washing brackets, pins and individually hung folds on three lines.
  for(const [j,u]of [34.18,37.472,39.669].entries()){
    const y=-19.493+j*.061
    f.bar(u,y,1.124,.04,.041,1.034,iron)
    for(let i=0;i<3;i++){
      const x=u-.41+i*.389,h=.796+Math.sin(i*23+j)*.16
      const g=new T.PlaneGeometry(.376,h,10,8),v=g.attributes.position
      for(let k=0;k<v.count;k++){
        const a=v.getX(k),t=.5-v.getY(k)/h
        v.setZ(k,.042*Math.sin(37*a+.711*i+t*.61)+t*t*.124)
        v.setY(k,v.getY(k)+t*.038*Math.sin(a*15))
      }
      g.computeVertexNormals()
      f.solid(x,y-h*.5,1.375,g,[0x3c3842,0x874034,0x26364b,0xe9dfc8][(i+j)%4])
      f.bar(x,y+.021,1.395,.035,.083,.025,0x986c48)
    }
    f.bar(u,y,1.375,1.226,.023,.023,iron)
  }
}
function lowWall(f){
  for(let i=0;i<8;i++){
    const x=13.052+2.382*i,y=f.grade(x)
    f.box(x,y+1.106,.008,2.39,3.279,.084,'rough')
    if(i%2===0)annaGrate(f,x,-17.111,.93,1.89)
  }
  for(let i=0;i<5;i++){
    const x=35.694+5.03*i
    for(let j=0;j<4;j++){
      const h=-18.144+j*3.489
      if((i+j)%3===0)enclosed(f,x,h,2.462,(i+j)%4)
      else {
        sash(f,x,h+.218,1.153,2.175,i%2?green:putty,warmGlass)
        if(j===1||j===3)annaRail(f,x,h,2.131,iron,.766)
      }
    }
  }
  for(const x of [14.716,16.221,17.668,19.424,31.691]){
    const h=f.grade(x)
    f.column(x,h+.214,.328,.239,.174,.429,0x433e37)
    f.column(x,h+.408,.328,.251,.249,.073,0x51483c)
    for(let j=0;j<15;j++){
      const a=j*2.394,t=.655+.213*Math.sin(.944*j)
      f.ball(x+.167*Math.cos(a),h+t,.354+.164*Math.sin(a),.13,.175,.101,[0x516327,0x385533,0x798446][j%3],5)
    }
    f.w.fence(...f.at(x-.157,.339),...f.at(x+.157,.339),.427)
  }
  annaWire(f,[[13.24,-19.6,.143],[20.34,-20.103,.176],[30.921,-19.27,.152]],.017,iron)
}
export function michaelHouses(w,face,id,e){
  const plan=michaelCuts(id,e)
  if(!plan)return false
  const f=annaFrame(w,face)
  for(const c of plan)annaDoor(f,c,c.col,c.r)
  if(id===row)houses(f)
  else if(e===3||e===4)cornerHouse(f,e)
  else if(e===7)lowWall(f)
  else if(e===6){
    for(const u of [1.97,6.77,11.134,14.336]){
      const y=f.grade(u)
      annaGrate(f,u,y+1.477,1.013,1.51)
      sash(f,u,-19.432,1.679,3.125,green,greenGlass)
    }
    cornice(f,0,f.L,-10.097)
  }
  f.finish()
  return true
}
// The 2018 surface grid records the passage roof at 33 m above sea level
// from z -275 to -287. Two separate spans frame the glimpse of the harbour.
function streetArch(w,front){
  const inner=[691.71,-275.23],outer=[697.548,-275.23]
  const base=-24.533
  function opening(f,rise,spring,t,inside){
    const half=f.L*.5
    const points=[new T.Vector2(0,-9.721),new T.Vector2(f.L,-9.721)]
    for(let i=0;i<=32;i++){
      const a=i*Math.PI/32
      points.push(new T.Vector2(half*(1+Math.cos(a)),spring+rise*Math.sin(a)))
    }
    const shape=new T.Shape(points)
    f.solid(0,0,-t,new T.ExtrudeGeometry(shape,{depth:t,bevelEnabled:false}),inside?stone:worn)
    arc(f,half,spring,.061,f.L,rise,.313,.323,cream)
    if(inside){
      f.box(half,-14.163,.018,3.429,4.523,.091,'dark')
      f.box(half,-14.163,.073,3.074,4.143,.115,stone)
      surface(f,inset,half,-16.156,.137,3.038,3.986)
      for(const s of sides){
        f.box(half,-14.163+s*2.109,.149,3.36,.091,.125,cream)
        f.box(half+1.568*s,-14.163,.147,.102,4.229,.123,cream)
      }
      f.box(half,-11.732,.162,3.906,.16,.386,stone)
    }else for(let i=-1;i<=1;i++)annaGrate(f,half+i*1.679,-17.056,.911,1.89,1)
    cornice(f,0,f.L,-9.713)
    f.finish()
  }
  opening(annaFrame(w,front(inner,outer)),1.063,base+5.31,1.096,true)
  opening(annaFrame(w,front([696.51,-287.714],[690.62,-287.714])),1.41,base+3.65,1.03,false)
  // The soffit behind the front arch is visible through the high opening.
  const f=front(inner,outer)
  f.box(f.L/2,-13.514,-6.23,7.865,7.414,10.642,stone)
  for(const s of sides){
    const x=s<0?.033:f.L-.15
    const k=front(f.at(x,0),f.at(x-.91,-12.51))
    k.box(k.L/2,base+3.601,0,k.L,8.998,.546,'rough')
    w.fence(...k.at(0),...k.at(k.L),.551)
  }
}
export function michaelStreet(w,front){
  streetArch(w,front)
  michaelRampart(w,front)
  const auberge=front([764.98,-178.08],[756.96,-226.58])
  for(const [u,c] of [[4.22,0x8e979a],[9.27,0x354e65],[14.65,0xc1c4bc],[33.54,0x363c40],[39.318,0x8a3435],[44.88,0xd3d4ce]]){
    parked(w,...auberge.at(u,3.677),auberge.yaw+Math.PI,c)
  }
  busStop(w,779.5,-169.89,'Gendus','2394')
  busStop(w,669.05,-293.52,'Marsamxett','2395')
  for(const [x,z,yaw,c]of [[721.431,-288.421,.012,0x45484a],[714.71,-288.39,.061,0xd5d8ce],[732.23,-288.37,3.097,0x7f8c8f],
    [738.674,-279.43,-1.111,0x6e2331],[741.37,-273.779,-1.144,0xdddbcd],[743.27,-268.33,-1.226,0x515763]]){
    parked(w,x,z,yaw,c)
  }
}

// OSM city wall 400118190, immediately opposite the mouth of San Mikiel.
// The footway runs in front of the breastwork. The lidar section has a
// broad, solid crown, then a sharp fall to the boat sheds on its far side.
// Columns are x, street face z, seaward face z and coping height.
const rampart=[
  [647.06,-306.94,-311.03,-22.608],[670.35,-306.76,-311.45,-22.532],
  [683.8,-306.20,-311.985,-22.437],[706.51,-306.62,-313.377,-22.66],
  [717.18,-307.407,-313.72,-23.553]
]
function michaelRampart(w,front){
  for(let j=1;j<rampart.length;j++){
    const [x,z,a,h]=rampart[j-1],[u,v,b,k]=rampart[j]
    const face=front([x,z],[u,v]),n=Math.ceil(face.L/1.109)
    const w1=z-a,w2=v-b
    // Use short rectangular sections to follow the changes of thickness
    // without closing the pavement on the inside of the bend.
    for(let i=0;i<n;i++){
      const t=(i+.5)/n,mid=t*face.L,y=h+t*(k-h),d=w1+(w2-w1)*t
      const width=face.L/n
      const [cx,cz]=face.at(mid,-d/2)
      w.block(cx,cz,width+.086,d+.122,face.yaw)
      face.box(mid,(y-46.435)/2,-d/2,width+.048,y+46.043,d,'dark')
      face.box(mid,y-1.258,-d*.5+.054,width+.021,2.133,d+.118,'stone')
      face.box(mid,y-.214,.067,width+.024,.088,.18,'light')
      face.box(mid,y-.088,-d*.5+.035,width-.008,.183,d+.257,i%6===2?'stone':'light')
      if(i%7===4)face.box(mid,y-1.238,.12,.155,.135,.017,0x524a3e)
    }
  }
  const flank=front([646.55,-337.63],[647.06,-306.94])
  w.fence(...flank.at(0),...flank.at(flank.L),1.404)
  flank.box(flank.L/2,-34.44,0,flank.L,23.549,1.289,'dark')
  flank.box(flank.L/2,-22.698,0,flank.L,.187,1.494,'light')
}
