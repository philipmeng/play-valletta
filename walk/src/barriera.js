import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaPipe,annaRail,annaWire} from './annaStreet.js'
import {gallery,sash,metal,ledge,pots} from './ursulaCentral.js'
import {surface,glass} from './storefront.js'
import {arc,crown,pediment,pier} from './merchantsStone.js'

// The quayside and the street behind it have quite different datums.
// Stations increase towards Lower Barrakka on the main harbour fronts.
const stores=1371061711,ridge=139518754,palaces=342702014,corner=1184026651
const stone='stone',light='light',dark='dark',S=[-1,1],ink=0x282926,blue=0x12558d,sky=0x86b6c9
const navy=0x1e334c,pine=0x254d41,white=0xe5e3d8,cream=0xc7b38c,ochre=0xc99249,brown=0x634638
const plans=new Map()
function row(id,e,roof,openings=[]){
  const doors=openings.map(([centre,width,depth,height,c,r=0])=>({centre,width,depth,height,c,r}))
  plans.set(id*100+e,{roof,doors})
}
const broad=q=>['br-wide',1920,1275,q],hotel=q=>['br-iniala',960,1200,q],iron=q=>['br-navy',960,1280,q]
const front=q=>['br-front',960,640,q],east=q=>['br-east',960,720,q],row26=q=>['br-row',960,626,q]
const strap=q=>['br-strap',960,1444,q],restaurant=q=>['br-terrace',960,638,q]
// Rectified upper joinery from the October 2019 harbour panorama, with
// the sharper 2013 photograph in the middle. A bay with no timberwork
// marks the break in the building line at the eastern end.
const galleryData=[
  [336,688,375,717,0x246953],[405,689,440,717,0x788557],[477,689,515,716,0x44645d],
  [560,687,597,714,0x697173],[627,685,667,714,0x556368],[703,684,746,713,0x51534f],
  [782,681,822,710,0x235143],[854,679,898,708,0x506552],[916,677,960,708,0x246250],
  [999,676,1042,707,0x7b8357],null,[1181,672,1228,702,0x939780],[1267,668,1309,698,0x287151],
  [1321,665,1363,696,0x5f5751],[1401,663,1447,694,0x54504a]
]
const closer=[
  [85,397,144,430],[216,397,273,431],[333,398,388,432],[444,400,498,434],
  [537,403,590,435],[616,405,667,435],[720,407,767,436]
]
const portColours=[0x4e6355,0x9a9373,0x594c3d,0x54685d,pine,navy,0x406b60,0x527380,0x877652,0x363733,0x686355,pine,0x567476,0x405f53,0x7e9990]
function storeDoors(a,n,L){
  return Array.from({length:n},(_,j)=>[(j+.5)*L/n,j+a===9?2.47:2.134,.627,4.116,portColours[j+a],1.016])
}
row(stores,0,-35.18)
row(stores,1,-35.18,[[1.72,1.739,.528,3.187,0x777970,.571]])
row(stores,2,-35.18)
row(stores,3,-35.18,[[2.558,1.985,.491,3.229,0x67705a,.462],[7.404,2.434,.542,3.62,0x7f8979,.539],[12.89,2.38,.628,3.56,0x6d765e,.553]])
row(stores,4,-35.18)
row(stores,5,-34.461,storeDoors(0,13,82.317))
row(stores,6,-34.461,storeDoors(13,2,18.107))
row(stores,7,-34.461)
row(stores,8,[[2,-35.6],[3,-38.4],[4,-40.55]])
row(stores,9,-40.55)
row(stores,11,[[2,-38.26],[4,-34.46],[7,-31.484],[11,-29.508]])
// Read from the uphill return towards the curved terrace. The entrance
// with opened grey shutters stands beside the curved end.
row(stores,15,-35.18,[[3.579,1.847,.521,2.79,0xa69786,.271],[8.451,1.81,.572,2.86,0x77a890,.17],[12.514,1.812,.514,2.887,0x42827b,.12],[16.63,1.946,.581,3.167,0x807e6f,.624]])
const arches=[0x952f29,0xc59a43,0x88aaab,0x597d7a,0xd4c5ad,0x92734f,0x789b90,0xad6260,0xb42d2d]
row(ridge,1,-26.47,[[3.83,1.29,.41,2.838,brown],[10.37,1.749,.46,2.956,pine],[19.298,1.57,.507,2.777,cream],[25.398,1.55,.537,2.954,navy]])
row(ridge,2,-26.47,arches.map((c,j)=>[3.18+5.91*j,2.487,.658,3.811,c,.846]))
row(ridge,3,-26.47)
// The western turn, ten numbers before the main hotel door.
row(palaces,1,[[4,-4.16],[7,-.79],[10,-7.53],[12,-6.8]],[
  [2.96,1.26,.459,2.794,cream],[7.599,1.385,.471,2.985,navy,.448],[11.709,1.73,.41,2.95,sky],
  [15.121,1.225,.459,2.784,pine],[19.031,1.694,.514,2.81,navy,.368],[25.904,1.553,.646,2.922,blue],
  [31.663,1.986,.66,3.115,blue,.725],[36.162,1.65,.492,3.03,blue,.654],[41.84,1.497,.542,2.65,brown],
  [45.422,1.265,.464,2.778,0x638474],[48.433,1.396,.465,2.81,0x6b8067]])
row(palaces,2,-7.137)
row(palaces,3,-7.137)
row(palaces,4,-7.137,[[3.371,1.572,.483,2.975,pine]])
row(palaces,5,-7.137,[[2.026,1.419,.54,2.88,0x365047],[5.811,1.678,.614,3.046,pine,.43]])
row(palaces,6,-5.213,[[2.314,1.87,.513,3.04,navy,.718],[6.452,1.731,.516,3.04,blue,.758],[10.712,1.506,.52,3.201,navy,.618]])
// Stations read along the whole 137.3 m edge. The hotel node is at
// 9.71 m. The projected position of 26 comes from the shared skyline.
const town=[
 // limits, parapet, doors, lower and upper openings, wood colour
 [0,1,-5.24,[],[],[],navy],
 [1,17.92,-6.38,[4.31,9.71],[],[],blue],
 [17.92,29.1,-6.711,[19.891,26.72],[0,0,1],[0,1,0],cream],
 [29.1,35.13,-6.948,[31.92],[1],[0],sky],
 [35.13,45.62,-5.573,[36.85,43.926],[0,-1,0],[1,1,1],0xb3a589],
 [45.62,54.75,-6.177,[50.13],[1,0],[0,1],0x92bfc4],
 [54.75,61.212,-4.48,[56.54],[0,0],[1,1],0x294b72],
 [61.212,68.92,-4.753,[66.83],[1],[1],white],
 [68.92,85.315,-4.816,[71.493,82.727],[],[],navy],
 [85.315,91.571,-5.864,[88.487],[1],[0],pine],
 [91.571,100.251,-5.81,[97.813],[1],[1],0x703f31],
 [100.251,109.438,-4.687,[102.48,107.37],[1,1],[1],0x214873],
 [109.438,117.541,-4.334,[111.79],[0,1],[0,1],0x325984],
 [117.541,128.872,-3.502,[119.852,126.798],[1,0,1],[0,1,0],0x334e42],
 [128.872,137.318,-4.488,[130.83,135.512],[1,0],[0,0],0x527166]
]
row(palaces,7,[],town.flatMap(([a,b,h,doors,p,q,c])=>doors.map(x=>[x,x===9.71?2.081:1.537,.625,x===9.71?3.41:3.136,c,[29.1,68.92,91.571].includes(a)?.611:0])))
row(palaces,8,-4.488,[[4.912,1.441,.472,2.954,pine],[14.833,1.432,.502,2.83,cream]])
row(palaces,9,[[4,-1.828],[7,-2.592],[10,-4.11],[14,-6.74],[17,-3.613]],[
  [2.373,1.636,.491,2.944,brown],[5.615,1.373,.452,2.864,navy],[11.46,2.199,.567,3.074,0x3b554b,.533],
  [18.639,1.335,.543,2.936,blue],[22.323,1.446,.524,2.84,sky],[28.118,1.671,.457,3.078,0x656762],
  [34.438,1.456,.483,2.773,0x784c39],[42.842,1.685,.526,3.134,pine,.44],[48.973,1.423,.51,2.782,cream],
  [54.31,1.517,.583,3.024,blue],[58.84,1.353,.474,2.855,pine],[63.987,1.921,.5,3.216,navy,.519]])
row(corner,0,-6.544,[[3.947,1.714,.511,2.821,brown],[8.743,1.416,.521,2.857,ochre,.477]])
row(corner,1,-6.544)
row(corner,2,-6.544,[[2.177,1.463,.429,2.641,0x70543a],[9.549,1.293,.492,2.782,navy],[16.428,1.412,.502,2.796,pine]])
row(corner,3,-6.544,[[10.221,1.427,.532,2.874,brown]])
row(corner,4,-6.544,[[2.844,1.367,.474,2.81,pine]])
export const barrieraCuts=(id,e)=>plans.get(id*100+e)?.doors
export function barrieraRoofs(id,e,bays){
  const p=plans.get(id*100+e)
  if(!p)return
  for(const [i,b]of bays.entries()){
    if(id===palaces&&e===7)b.roof=town.find(t=>t[1]>b.centre)[2]
    else b.roof=typeof p.roof==='number'?p.roof:p.roof.find(([n])=>i<n)[1]
  }
}

// A projecting case has a timber carcass, returns, projecting coping
// and a carved console under each principal. Only its face uses the photo.
export function casework(f,x,y,b,h,n,c,photo,supports,d=.92){
  const {bar,box}=f
  box(x,y-.11,d*.5,b+.132,.213,d+.13,light)
  for(let i=0;i<supports;i++){
    const u=x+(i/(supports-1)-.5)*(b-.375)
    const path=new T.Shape()
    path.moveTo(0,0);path.lineTo(0,-.789);path.lineTo(.105,-.789)
    path.bezierCurveTo(.155,-.342,d*.81,-.721,d*.884,-.104)
    path.lineTo(d*.898,0);path.closePath()
    f.solid(u+.156,y-.194,0,new T.ExtrudeGeometry(path,{depth:.312,bevelEnabled:false,curveSegments:6}).rotateY(-Math.PI/2),stone)
    box(u,y-.264,.447*d,.387,.118,.886*d,light)
    for(const s of S)f.ball(u+s*.162,y-.419,.604*d,.051,.124,.122,light,6)
  }
  bar(x,y+h/2,d*.47,b-.061,h,d*.927,c)
  for(const s of S){
    const u=x+s*b*.5
    bar(u,y+h*.571,d/2,.048,h*.684,d-.092,0x354858)
    for(const v of [.047,d*.518,d-.033])bar(u,y+h/2,v,.088,h,.087,c)
    for(const t of [.235,.802])bar(u,y+h*t,d*.5,.102,.075,d,c)
    bar(u,y+h*.112,d*.5,.079,h*.22,d,c)
  }
  if(photo[0]==='br-iniala'){
    // Otrębski photographed the returns, including the narrow glazed
    // sides that are hidden in Balzan’s near-frontal view.
    const side=['ba-rhythm',360,540,n===6?[88,101,106,99,107,190,89,183]:[61,220,79,221,81,305,60,304]]
    for(const s of S){
      const returnFace={solid(u,v,t,g,m){f.solid(x+s*(b/2+.034),v,d/2,g.rotateY(s*Math.PI/2),m)}}
      surface(returnFace,side,0,y+.029,0,d-.147,h-.068)
    }
  }
  surface(f,photo,x,y,d+.002,b,h)
  for(let i=0;i<=n;i++)bar(x+b*(i/n-.5),y+h*.609,d+.026,.048,h*.752,.051,c)
  for(const v of [.02,.228,.792,.985])bar(x,y+h*v,d+.043,b+.054,.049,.058,c)
  glass(f.w,f,x,y+.251*h,d+.018,b-.077,.671*h)
  for(const [a,t,k]of [[.028,.091,.119],[.096,.061,.243],[.153,.049,.294]])
    box(x,y+h+a,d*.535,b+k,t,d+k*.88,a>.1?0x4f4a3e:c)
}
function fret(f,x,y,b,h,d,c){
  const n=Math.round(b/.65)
  for(let i=0;i<n;i++){
    const u=x+b*((i+.5)/n-.5)
    f.solid(u,y+h/2,d,new T.TorusGeometry(.21,.014,4,16).scale(1,1.55,1),c)
    for(const s of S){
      f.solid(u+s*.204,y+h*.713,d,new T.TorusGeometry(.088,.012,4,10),c)
      f.solid(u+s*.182,y+h*.267,d,new T.TorusGeometry(.077,.012,4,10),c)
    }
  }
}
function island(f){
  const y=-20.454,x=9.71
  const door=hotel([388,1055,499,1056,502,1094,387,1095])
  surface(f,door,x,y+2.583,-.383,2.079,.708)
  surface(f,hotel([538,1152,566,1151,565,1189,538,1190]),x+1.818,y+1.22,.178,.462,.64)
  for(const s of S){
    const a=x+s*4.631
    // The narrow side shutters sit under separate scalloped pediments.
    casework(f,a,y+4.518,2.663,2.918,3,blue,hotel(s<0?[150,794,277,794,245,966,91,964]:[635,799,758,800,793,969,659,970]),2)
    sash(f,a,y+9.128,1.436,2.332,blue,'o')
    surface(f,hotel(s<0?[225,596,317,600,297,695,199,689]:[601,599,697,599,715,694,613,693]),a,y+9.128,.26,2.697,2.33)
    pediment(f,a,y+11.788,2.41,.319,true)
    surface(f,hotel(s<0?[230,559,330,559,326,599,229,597]:[592,560,693,558,690,599,595,599]),a,y+11.509,.474,1.79,.685)
    annaGrate(f,x+s*6.732,y+1.192,.449,1.216)
    annaGrate(f,x+s*6.732,y+5.556,.448,1.264)
    f.box(x+s*1.361,y+3.597,.084,.264,.38,.149,light)
    const l=x+s*1.957
    annaWire(f,[[l,y+2.893,.165],[l,y+3.623,.389],[l,y+3.637,.57],[l,y+3.387,.631]],.034,ink)
    f.box(l,y+3.175,.612,.236,.373,.235,0xe4c488)
    for(const a of [-1,1])f.box(l,y+3.16+a*.209,.613,.317,.061,.305,ink)
  }
  f.box(14.33,y+1.852,.052,1.927,2.59,.111,light)
  f.box(14.33,y+1.852,.121,1.652,2.344,.038,stone)
  sash(f,x,y+4.532,1.79,2.809,navy)
  arc(f,x,y+6.848,.223,1.954,.569,.133,.284,light)
  annaRail(f,x,y+4.518,3.027,ink,.961)
  fret(f,x,y+4.509,3.012,1,.998,ink)
  for(const v of [-1.226,0,1.226])f.box(x+v,y+4.111,.419,.272,.612,.753,light,0,.305)
  ledge(f,9.46,y+4.378,16.984,.272)
  ledge(f,9.46,y+8.72,16.984,.239)
  arc(f,x,y+11.318,.118,4.431,1.814,.234,.204,light)
  casework(f,x,y+9.1,5.851,2.892,6,blue,hotel([342,602,570,602,582,722,327,721]),5,1.154)
  for(let j=0;j<5;j++)surface(f,hotel([328+54*j,733,346+54*j,733,345+54*j,776,330+54*j,776]),
    x+(j-2)*1.369,y+8.173,1.018,.328,.672)
  // Recessed attic behind the parapet.
  f.box(x,-5.826,-3.16,11.78,1.314,3.885,light)
  for(let i=0;i<7;i++)f.box(x+(i-3)*1.61,-5.837,-1.193,1.163,.766,.091,0x5e696a)
}
function number26(f){
  const x=77.117,y=-19.864
  // White-painted rustication below a warm upper wall. Leave the two
  // portal arches and the lower shutters recessed between the courses.
  for(const [a,b] of [[68.955,70.507],[72.468,74.494],[76.021,78.213],[79.741,81.758],[83.713,85.29]]){
    for(let j=0;j<12;j++)f.box((a+b)/2,y+.178+j*.35,.024,b-a,.343,.061,0xe1ded6)
  }
  ledge(f,x,y+4.282,16.386,.289)
  for(const i of [0,1,2,3,4,5])pier(f,69.517+i*3.036,y+4.31,10.154,.356,.177)
  for(const s of S){
    const u=x+s*5.616
    sash(f,u,y+4.536,1.429,3.149,navy,'o')
    for(const k of S)surface(f,iron([450,913,505,921,505,1083,448,1087]),u+k*1.12,y+4.596,.237,.581,3.007)
    metal(f,u,y+4.55,2.174,white,.862)
    fret(f,u,y+4.55,2.174,1,.884,white)
    arc(f,u,y+2.599,.248,1.592,.605,.187,.217,light)
    sash(f,x+s*1.854,y+1.032,1.324,2.594,navy,'l')
    surface(f,iron([450,913,505,921,505,1083,448,1087]),x+s*1.854,y+1.031,.25,1.312,2.582)
  }
  for(let j=0;j<4;j++){
    const u=x+(j-1.5)*3.729
    sash(f,u,y+9.518,1.358,2.932,navy,j===2?'o':'l')
    if(j!==2)surface(f,iron([450,913,505,921,505,1083,448,1087]),u,y+9.538,.239,1.34,2.896)
    else for(const k of S)surface(f,iron([450,913,505,921,505,1083,448,1087]),u+k*1.061,y+9.566,.236,.553,2.84)
    surface(f,iron([263,459,359,511,359,566,260,515]),u,y+7.996,.225,1.926,.717)
    surface(f,iron([270,132,365,192,363,237,270,179]),u,y+12.703,.218,1.981,.563)
  }
  casework(f,x,y+4.58,7.61,3.065,10,navy,iron([385,624,708,759,708,902,390,831]),6,1.054)
  annaRail(f,x,y+9.472,7.703,white,.94)
  fret(f,x,y+9.472,7.703,1,.969,white)
  ledge(f,x,y+9.392,16.355,.271)
  for(let j=0;j<5;j++)f.box(x+(j-2)*1.781,y+9.097,.429,.294,.585,.756,light,0,.361)
  for(const u of [69.721,84.363])f.box(u,y+1.256,.165,.496,.43,.279,0x767b7f)
}
function rowHouses(f){
  for(const [i,[a,b,h,doors,lower,upper,c]] of town.entries()){
    const w=b-a,u=(a+b)*.5,y=f.grade(u)
    crown(f,a,b,h)
    if(!i)continue
    if(i===1){island(f);continue}
    if(i===8){number26(f);continue}
    const wood=i===10?white:c
    for(const [floor,openings]of [lower,upper].entries()){
      const base=y+4.272+floor*4.044
      for(const [j,o]of openings.entries()){
        const x=a+(j+.5)*w/openings.length,B=w/openings.length
        if(i===10){
          const q=[471,242,660,108,670,225,474,317]
          if(!floor)casework(f,x,base,5.63,2.381,8,0x542921,row26(q),4)
          else gallery(f,x,base,5.41,brown,7,2.503,.879)
        }else if(o===1)gallery(f,x,base,Math.min(B*.772,openings.length===1?4.52:3.503),wood,openings.length===1?6:4,2.62,.94)
        else{
          sash(f,x,base+.073,1.322,2.463,o<0?brown:wood,j===1?'o':'')
          if(o>=0)metal(f,x,base,Math.min(2.485,B*.875),ink,i===4?.916:.782)
        }
      }
    }
    if(i===4)annaRail(f,u,y+8.28,w-.856,ink,1.062)
    if(i===9){
      casework(f,u,y+11.897,2.963,2.152,4,pine,iron([758,497,807,528,810,627,759,600]),2,.788)
    }
    if(i===3||i===5||i===11)pots(f,a+.801,y+.504,.466,.939)
    for(let j=0;j<3;j++){
      const x=a+w*(j+.5)/3
      if(doors.every(t=>Math.abs(t-x)>1.656))annaGrate(f,x,y+1.123,1.018,1.417,1)
    }
    if(h-y>15.412)for(const s of S)sash(f,u+s*w*.224,h-3.273,1.021,1.695,c,'l')
    ledge(f,u,y+3.863,w,.244)
    annaPipe(f,a+.174,y+.112,h-y-.641,0x766458)
  }
}

// The small block facing the fish sheds has an almost blank gable.
// In the view from the water only the narrow return carries a yellow box.
function endHouse(f,e,bays){
  crown(f,0,f.L,-6.544)
  if(e===0||e===1){
    const t=e===0?6.432:2.588
    for(let j=0;j<3;j++){
      sash(f,t,-18.262+3.966*j,.836,1.472,cream,'l')
      if(!e)annaGrate(f,2.18,-17.193+3.588*j,.404,.598)
    }
    const u=f.L*.49
    ledge(f,u,-7.517,f.L,.222)
    if(e===0){
      f.box(4.754,-5.403,-2.161,7.473,2.341,4.452,stone)
      ledge(f,4.754,-4.164,7.512,.367)
    }
  }else if(e===4){
    const x=f.L*.487
    // The front of the yellow gallery is only 36 pixels across in
    // the original. Keep the shaded return out of the frontal glazing.
    const y=-15.322,b=3.054
    const face=['br-open',960,960,[333.84,285.1,347.21,282.94,346.89,316.28,333.78,318.83]]
    casework(f,x,y,b,2.512,4,ochre,face,3,.794)
    // Three fielded panels and a narrow transom. Rebuild the rails
    // and sunlit edges at full resolution over the oblique photograph.
    f.bar(x,y+.426,.847,3.057,.852,.047,0x996021)
    let edge=x-b/2
    for(const width of [.784,1.486,.784]){
      const u=edge+width/2
      f.bar(u,y+.43,.878,width-.064,.758,.048,0xc38a34)
      for(const s of S){
        f.bar(u+s*(width/2-.136),y+.439,.916,.058,.528,.054,0xe3b454)
        f.bar(u,y+.439+s*.255,.918,width-.223,.053,.056,0xe3b454)
      }
      f.bar(u,y+.439,.931,width-.343,.373,.062,0xd6a347)
      edge+=width
    }
    for(const [h,t,d,c]of [[.042,.097,.921,0xe3bf85],[.137,.039,.909,0x976122],[.85,.082,.911,0xffcf70],
      [.927,.093,.866,0x956326],[1.914,.056,.856,ochre],[2.379,.09,.854,ochre]])
      f.bar(x,y+h,d,b+.057,t,.079,c)
    for(let j=0;j<=4;j++)f.bar(x+(j/4-.5)*b,y+1.638,.856,.079,1.536,.071,ochre)
    for(const s of S){
      f.bar(x+s*b/2,y+.41,.415,.112,.82,.788,0x9c6a22)
      f.bar(x+s*b/2,y+.863,.415,.157,.079,.794,ochre)
    }
    sash(f,x,-11.416,1.332,2.614,brown)
    metal(f,x,-11.425,1.964,white,.654)
    arc(f,x,-9.473,.187,1.453,.758,.214,.246,stone)
  }else for(const [j,b]of bays.entries()){
    const x=b.centre
    for(let k=0;k<2;k++)sash(f,x,-15.016+3.632*k,1.223,1.769,k?brown:pine,j%3?'l':'')
    if(j%2===0&&barrieraCuts(corner,e).every(o=>Math.abs(o.centre-x)>1.46))annaGrate(f,x,-18.548,.684,1.121)
  }
  annaPipe(f,f.L-.201,f.grade(f.L-.201),-6.58-f.grade(f.L-.201),0x8b5739)
}
function sideLane(f,e,bays,doors){
  if(e===2||e===3){
    crown(f,0,f.L,bays[0].roof)
    for(let j=0;j<3;j++)annaGrate(f,f.L*.51,-18.535+3.712*j,.726,1.053)
    return
  }
  // Near the west end of East Street the shuttered openings continue
  // over a row of decayed timber and iron doors. The far parapet steps.
  const blues=[navy,blue,0x1c425b,pine,0x5f6954,brown,cream]
  for(const [j,b]of bays.entries()){
    const {centre:x,width:w,roof:h,ground:y}=b
    const c=e===1&&j>=5?navy:blues[(j*3+e)%7]
    crown(f,x-w*.5,x+w*.5,h,.322)
    if(doors.every(o=>Math.abs(x-o.centre)>1.714)&&w>3)annaGrate(f,x,y+1.022,.814,1.047,1)
    for(let k=0;k<4;k++){
      const v=y+4.091+3.595*k
      if(v+2.851>h)break
      if(e===1&&(j===8||j===10||j===6)&&k===0){
        casework(f,x,v,2.837,2.621,4,navy,east([562,180,594,179,594,221,561,224]),3)
      }else if((e===5&&j===0&&k===0)||(e===6&&k===1)||(e===9&&(j===1||j===8||j===9||j===13)&&k<2)){
        gallery(f,x,v,Math.min(w*.834,3.353),e===6?blue:c,4,2.475,.847)
      }else{
        sash(f,x,v+.184,1.266,2.103,c,(j+k)%4===1?'o':k===2?'l':'')
        if((j*2+k+e)%5===0||e===4)metal(f,x,v,2.232,ink,.779)
      }
    }
    if(j===0||j%4===2)annaPipe(f,x-w*.406,y,h-y-.57,0x675245)
  }
  if(e===1){
    const v=f.grade(47.118)
    surface(f,east([630,344,645,350,636,459,623,459]),48.433,f.grade(48.433)+.153,-.275,1.341,2.57)
    surface(f,east([649,166,692,166,682,293,645,297]),50.343,v+3.102,.041,1.428,4.471)
    annaWire(f,[[51.182,v+3.479,.182],[46.873,v+3.308,.231],[35.112,v+2.958,.337],[27.535,v+2.917,.142]])
  }
}
function storeFront(f,e,doors){
  const n=doors.length,top=-34.461,start=e===5?0:13
  const unit=f.L/n
  crown(f,0,f.L,top,.501)
  for(let i=0;i<=n;i++){
    const x=i*unit
    const y=f.grade(Math.min(f.L-.15,Math.max(.15,x)))
    pier(f,x,y,top-y-.362,i===0||i===n?.667:.449,.313)
    if([0,2,3,5,7,9,11,13,15].includes(start+i)){
      f.box(x,top+.154,.039,.54,.361,.545,stone)
      f.ball(x,top+.604,.047,.301,.318,.307,light,11)
    }
  }
  for(const [j,o]of doors.entries()){
    const i=j+start,{centre:x,width:b,height:h,r}=o
    const y=f.grade(x),v=top-4.203
    const spring=y+h-r
    for(const s of S){
      f.box(x+s*(b*.5+.209),y+(h-r)*.5,.111,.267,h-r,.235,stone)
      // Cut stones radiate from the fanlight, enclosing a darker reveal.
      f.box(x+s*(b*.5+.108),spring,.163,.453,.178,.318,light)
    }
    arc(f,x,spring,.174,b+.212,r+.119,.184,.192,stone)
    const q=galleryData[i]
    if(q){
      const [a,t,c,d,col]=q
      const proof=closer[i-3],p=proof||q
      const [l,r,u,bottom]=p
      const photo=(proof?front:broad)([l,r,u,r,u,bottom,l,bottom])
      const width=i===12?3.272:3.637
      casework(f,x,v,width,2.518,6,col,photo,4,1.002)
      if(i===9||i===4){
        const t=i===9?[722,446,771,446,770,471,722,471]:[629,721,664,721,664,743,629,743]
        surface(f,(i===9?front:broad)(t),x,spring-.24,.297,b+.418,1.728,null,1.192)
      }
    }else{
      // This opening is an open iron rail below an arch, not a box.
      arc(f,x,v+1.617,.163,2.56,1.148,.193,.198,stone)
      surface(f,broad([1103,674,1134,674,1135,702,1103,702]),x,v,.106,2.526,2.711,null,1.132)
      metal(f,x,v,3.128,0x25432f,.724)
      for(const s of [-1,0,1])f.box(x+s*1.197,v-.388,.303,.273,.499,.657,light,0,.481)
    }
    if([3,6,12,14].includes(i))annaPipe(f,x-unit*.423,y+.237,top-y-.838,0x5e5344)
    if([1,5,8,11,13].includes(i))annaGrate(f,x+1.954,y+1.588,.362,.617)
  }
  for(let j=0;j<n;j+=3){
    const x=j*unit
    annaWire(f,[[x,top-.817,.45],[x+unit*1.15,top-.979,.431],[Math.min(f.L,x+unit*3),top-.835,.412]])
  }
}
function terrace(f,e,doors){
  const top=-35.18
  if(e===0||e===2){
    // The survey reduces the round end to three chords. Bow the stone
    // courses out to a shallow arc, including the projecting cornice.
    const radius=e===0?.285:.305
    const curve=t=>4*t*(1-t)*radius
    const blocks=[
      [539,203,675,180,675,264,539,285],
      [697,183,836,198,836,256,697,267],
      [678,182,550,197,550,274,678,263]
    ]
    for(let i=0;i<3;i++){
      const uv=blocks[(i+e)%3]
      surface(f,restaurant(uv),f.L/2,top-.515-(i+1)*2.176,.012,f.L,2.18,curve)
    }
    for(const [h,t,d,m]of [[-.445,.201,.175,stone],[-.293,.105,.214,light],[-.119,.273,.365,stone],[.086,.155,.27,light]]){
      const g=new T.BoxGeometry(f.L+.045,t,d+.061,24,1,1)
      const p=g.attributes.position
      for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+curve(p.getX(i)/f.L+.5))
      g.computeVertexNormals()
      f.solid(f.L/2,top+h,d*.449,g,m)
    }
    if(!e){
      f.box(f.L,top+.097,0,.381,.286,.391,light)
      f.ball(f.L,top+.473,0,.274,.274,.274,light,18)
    }
    return
  }
  crown(f,0,f.L,top,.337)
  if(e===1){
    const x=doors[0].centre,y=f.grade(x)
    for(const s of S){
      f.box(x+s*1.238,y+1.331,.098,.641,2.615,.116,0x777970)
      for(let j=0;j<3;j++)f.box(x+s*1.238,y+.481+j*.846,.178,.518,.729,.056,0x8c8c80)
    }
    // No people or umbrellas from the reference on the recessed glass.
    surface(f,restaurant([754,351,788,351,788,369,754,369]),x,y+.23,-.362,1.621,2.276)
    return
  }
  if(e===15){
    const x=doors.at(-1).centre,y=f.grade(x)
    surface(f,restaurant([470,266,499,256,497,350,470,357]),x,y+.13,-.307,1.89,3.037,null,.628)
    for(const s of S){
      const u=x+s*1.39
      f.box(u,y+1.352,.516,.848,2.422,.077,0x797b6e)
      for(let j=0;j<=2;j++)f.box(u,y+.59+j*.748,.561,.656,.628,.052,0x878b83)
    }
    pediment(f,12.514,f.grade(12.514)+3.153,2.823,.518,false)
    const shutter=doors[0]
    surface(f,strap([346,572,759,568,777,1267,364,1273]),shutter.centre,f.grade(shutter.centre)+.107,-.266,1.798,2.685,null,.26)
    surface(f,strap([431,497,655,486,657,550,421,563]),shutter.centre,f.grade(shutter.centre)+2.83,.192,1.024,.268)
    annaGrate(f,1.841,f.grade(1.841)+2.472,.453,.574)
    for(const u of [5.794,10.041,14.569])annaPipe(f,u,f.grade(u),top-f.grade(u),0x7f604a)
  }
  if(e===3){
    for(const o of doors){
      const x=o.centre
      sash(f,x,-39.19,1.462,2.241,0x727568,'l')
      metal(f,x,-39.28,2.418,ink,.736)
    }
    ledge(f,f.L/2,-39.51,f.L,.269)
  }
}
function upperStores(f,e,bays,doors){
  const top=-26.47
  crown(f,0,f.L,top,.381)
  if(e===2){
    for(const [i,o]of doors.entries()){
      const {centre:x,c}=o,y=f.grade(x)
      const height=top-y-.537
      for(const s of S)f.box(x+s*1.729,y+height/2,.089,.358,height,.168,light)
      archStones(f,x,y+2.967,1.365,.908)
      if(height>6.351)annaGrate(f,x,top-2.24,1.65,.857)
      if(i===8)surface(f,restaurant([115,293,137,275,135,396,118,392]),x,y+.117,-.417,2.433,3.66,null,.849)
      f.box(x+2.137,y+2.003,.109,.253,.179,.054,c)
    }
  }else if(e===3){
    const x=1.986
    for(const [u,b]of [[1.388,.894],[2.606,.91]])sash(f,u,top-2.853,b,1.673,0x502522,'l')
    surface(f,restaurant([169,314,219,319,218,364,170,360]),x,top-5.735,.158,2.139,2.321,null,.345)
    for(const s of S)f.bar(x+s*1.121,top-4.558,.245,.073,2.411,.092,0x774139)
    for(let i=0;i<11;i++)f.box(.169+.367*i,top-.655,.127,.191,.279,.328,light)
  }else if(e===1){
    for(const [j,b]of bays.entries())if(j%2===0)annaGrate(f,b.centre,top-1.797,1.081,.757)
  }
}
function archStones(f,x,y,b,r){
  arc(f,x,y,.18,b*2,r,.204,.23,light)
  for(let i=0;i<=12;i++){
    const a=i*Math.PI/12
    f.box(x+Math.cos(a)*(b+.088),y+Math.sin(a)*(r+.106),.297,.211,.015,.019,0x82705d,a)
  }
}
export function barriera(w,face,id,e,bays){
  const p=plans.get(id*100+e)
  if(!p)return false
  const f=annaFrame(w,face),{doors}=p
  for(const o of doors)annaDoor(f,o,o.c,o.r,true)
  if(id===palaces){
    if(e===7)rowHouses(f)
    else sideLane(f,e,bays,doors)
  }else if(id===corner)endHouse(f,e,bays)
  else if(id===ridge)upperStores(f,e,bays,doors)
  else if(e===5||e===6)storeFront(f,e,doors)
  else if(e<5||e===15)terrace(f,e,doors)
  else for(const {centre:x,width:b,roof:h}of bays){
    f.box(x,h-.148,.043,b,.289,.214,stone)
    f.box(x,h+.009,.047,b,.082,.306,light)
  }
  f.finish()
  return true
}
