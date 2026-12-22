import {annaFrame,annaDoor,annaGrate,annaPipe,annaWire} from './annaStreet.js'
import {sash,ledge} from './ursulaCentral.js'
import {trim,ironRail,consoleBracket} from './melitaShops.js'
import {crown} from './merchantsStone.js'
import {glass,surface} from './storefront.js'

// Looking uphill from the old waterfront hotel, these are the three short
// fronts on the right. Their St Ursula entrances are on the far side.
const stairs=551049430,turn=551049429,pair=551048892
const cuts={
  [stairs]:[[1.487,1.154,.827,2.868],[5.137,1.399,1.018,3.242],[7.921,1.116,.834,2.831]],
  [turn]:[[1.721,1.562,1.017,3.332],[6.336,1.219,.903,3.041]],
  [pair]:[[1.468,1.28,.921,2.956],[4.158,1.083,.861,2.959]]
}
export function batteryMidCuts(id,e,L){
  if(e===1)return cuts[id]
}

const S=[-1,1],stone='stone',pale='light',aged='dark',cream=0xddd5bf,bone=0xcfc4a9,
  iron=0x313235,umber=0x584535,smoke=0x353838,cobalt=0x284375,slate=0x4c595d,
  olive=0x566155,bronze=0x836e50,ivory=0xe5decc
// Use only the small soft-lit panes already registered for the Battery
// approaches. Each case has its own sloping and vertical sash geometry.
const low=['bw-steps',656,985,[451,601,514,601,513,631,451,629]]
const high=['bw-overlook',985,650,[65,297,126,289,126,329,65,338]]

function entrance(f,[u,b,d,h],col,rise=0,fan=false){
  const y=annaDoor(f,{centre:u,width:b,depth:d,height:h},col,rise)
  const toe=Math.max(f.grade(u-b/2),f.grade(u+b/2))+.092
  f.box(u,toe-.19,-d/2,b-.007,.262,d+.097,aged)
  f.box(u,toe-.051,-d/2,b-.004,.106,d+.162,pale)
  f.box(u,toe-.258,.066,b+.042,.273,.181,stone)
  for(const s of S){
    const x=u+s*(b/2+.073)
    f.box(x,toe+.034,.092,.195,.297,.181,aged)
    f.bar(x,y+(h-rise)*.5,.159,.079,h-rise,.059,0xc2ad8d)
    if(rise)f.box(x,y+h-rise+.008,.119,.243,.137,.229,pale)
  }
  if(fan){
    const z=-d+.153
    f.bar(u,y+h-.397,z,b-.069,.653,.068,smoke)
    trim(f,u,y+h-.397,z+.041,b-.084,.652,.064,col)
    for(let j=-2;j<=2;j++)f.bar(u+b*.175*j,y+h-.397,z+.072,.024,.557,.033,bronze)
    f.bar(u,y+h-.397,z+.074,b-.106,.023,.033,bronze)
  }
  if(!rise)ledge(f,u,y+h+.263,b+.496,.249)
}

function slab(f,x,y,b,d,n,t){
  f.box(x,y-.137,d*.482,b+.103,.191,d+.089,stone)
  f.box(x,y-.041,d*.498,b+.168,.078,d+.148,pale)
  for(let i=0;i<n;i++)consoleBracket(f,x+(i/(n-1)-.5)*(b-.381),y-.219,d*.886,.261,t,t>.535)
}

// A top-hinged lower light, with a narrow shadow gap, side stays and
// a catch on the free edge. It opens toward the street under a fixed fan.
function hopper(f,x,y,z,b,h,c,a){
  const t=Math.sin(a),v=Math.cos(a),dz=z+h*t/2,cy=y-h*v/2
  f.bar(x,cy,dz,b-.052,h-.041,.029,0x586669,0,-a)
  for(const s of S){
    const u=x+s*b*.47
    f.bar(u,cy,dz,.043,h,.064,c,0,-a)
    f.bar(x,cy+s*h*v*.48,dz-s*h*t*.48,b,.049,.064,c,0,-a)
    const run=h*.71*t
    f.bar(u,y-h*v*.71,z+run*.5,.016,.014,run,bronze)
  }
  f.bar(x,y-h*v+.018,z+h*t+.033,.094,.024,.026,bronze)
}
// Panes from the three actual stacks, perspective-corrected separately.
// Look up from Victoria Gate to see the darker returns on the right.
const ivoryLights=[
  [828,804,839,800,838,850,828,853],[846,796,856,793,855,841,845,845],
  [973,796,984,792,983,839,972,843],[991,786,1004,781,1003,832,991,836],
  [1011,778,1022,775,1021,824,1011,829],[1030,770,1040,766,1039,817,1029,821],
  [1093,805,1104,801,1104,846,1092,850],[1112,799,1125,795,1123,840,1112,845]
].map(quad=>['mb-victoria',5616,3744,quad])
export function hotelGallery(f,y,j){
  casework(f,1.769,y,2.986,2.61,.851,j?cream:ivory,j===1?1:0,4,false,6)
}
function casework(f,x,y,b,h,d,c,tip=0,n=4,deep=false,photo=-1){
  const sill=deep?.877:.803,light=h-sill-.541,head=y+h,bright=c===cobalt?0x37528a:ivory,
    shadow=c===cobalt?0x1c3153:0xa79b82,pitch=(b-.104)/n
  slab(f,x,y,b,d,3,deep?.543:.422)
  f.bar(x,y+h/2,d*.46,b-.067,h-.082,d*.898,0x302e29)
  // The broad bottom panel continues around both ends of the room.
  f.bar(x,y+sill*.5,d*.509,b,sill,d,c)
  f.bar(x,y+sill*.498,d+.012,b-.16,sill-.149,.032,shadow)
  for(const j of [-1,0,1]){
    const u=x+j*b*.322,B=(j?b*.279:b*.34)-.043
    f.bar(u,y+sill/2,d+.038,B,sill-.198,.037,c)
    trim(f,u,y+sill/2,d+.068,B-.075,sill-.263,.04,bright,.027)
  }
  for(let i=0;i<n;i++){
    const u=x+((i+.5)-n/2)*pitch
    f.bar(u,y+sill+light/2,d-.039,pitch,light,.037,smoke)
    if(!(tip&(1<<i))){
      const pane=photo<0?(i%2?high:low):ivoryLights[photo+i%(photo===2?4:2)]
      surface(f,pane,u,y+sill+.022,d-.01,pitch-.028,light-.035)
      glass(f.w,f,u,y+sill+.042,d+.011,pitch-.077,light-.091)
    }else hopper(f,u,y+sill+light-.011,d+.049,pitch-.076,light-.022,c,deep?.511:.359)
    f.bar(u,head-.357,d-.011,pitch,.306,.046,i%2?0x5c6260:0x434747)
  }
  for(let i=0;i<=n;i++){
    const u=x+(i-n/2)*pitch
    f.bar(u,y+(h+sill-.118)*.5,d+.022,!i||i===n?.117:.064,h-sill-.118,.094,c)
    f.bar(u-.018,y+(h+sill-.137)*.5,d+.069,.019,h-sill-.154,.021,bright)
  }
  for(const s of S){
    const u=x+s*(b/2-.033)
    f.bar(u,y+sill+light*.5,d*.5,.056,light,d-.083,0x4a5051)
    f.bar(u,head-.357,d*.498,.053,.308,d-.069,smoke)
    for(const q of [.069,d-.066])f.bar(u,y+h/2,q,.109,h,.104,c)
    for(const k of [.105,sill-.133,sill,light+sill,h-.168])f.bar(u,y+k,d*.5,.098,.071,d,c)
    f.bar(u+s*.047,y+sill*.5,d*.5,.028,sill-.305,d-.244,shadow)
    f.bar(u+s*.067,y+sill*.5,d*.5,.022,sill-.37,d-.295,c)
  }
  for(const [v,k,t,m]of [[.047,.102,.057,c],[sill-.033,.089,.09,c],[sill+.017,.033,.114,bright],
    [sill+light,.075,.078,c],[h-.171,.069,.086,c],[h-.084,.119,.119,c],[h-.013,.033,.163,shadow]]){
    f.bar(x,y+v,d*.5,b+k,t,d+k,m)
  }
}
function guard(f,x,y,b,d=.548){
  slab(f,x,y,b,d,2,.371)
  ironRail(f,x,y,b-.128,d)
}
function grating(f,u,y,b,h){
  sash(f,u,y,b,h,slate,'d')
  for(let i=-3;i<=3;i++)f.bar(u+i*b*.148,y+h/2,.249,.022,h,.027,iron)
  for(const a of [.051,.263,.939])f.bar(u,y+a*h,.253,b+.099,.026,.029,iron)
}
function cornice(f,top,high){
  crown(f,.033,f.L-.033,top-high,.377)
  f.box(f.L*.5,top-.076,.069,f.L,.138,.199,stone)
  f.box(f.L*.5,top+.021,.123,f.L,.072,.283,pale)
}

// The dark foreground with a blue shutter in the Gate photograph is the
// opposite end wall. Here the Battery stairs instead pass under deep bays.
function stepped(f,top){
  const [a,b,c]=cuts[stairs]
  entrance(f,a,olive,0,true);entrance(f,b,umber,0,true);entrance(f,c,slate)
  const base=f.grade(a[0])+4.063
  grating(f,3.085,f.grade(3.085)+.713,1.041,1.873)
  // Low inclined supports visible edge-on in the uphill view.
  const Y=f.grade(5.137)+3.734
  f.box(5.137,Y,.456,2.205,.144,.935,0x605949)
  for(const i of S)f.bar(5.137+i*.883,Y-.329,.434,.039,.979,.046,iron,0,.948)
  for(let j=0;j<4;j++){
    const y=base+j*3.951
    if(j<2)casework(f,2.074,y,2.984,2.711,.926,j?bone:cream,j?0:4,5)
    else{
      sash(f,2.074,y+.071,1.378,2.36,olive,j===2?'o':'l')
      if(j===2)guard(f,2.074,y,2.502)
    }
    sash(f,4.646,y+.537,1.07,1.79,j===1?umber:slate,j===2?'l':'')
    if(j===3){
      sash(f,7.045,y+.072,1.334,2.29,cream,'o')
      guard(f,7.045,y,2.752)
    }else casework(f,7.045,y-.439,2.887,2.848,1.006,j===2?bone:cream,j===0?2:j===1?8:0,4,true)
  }
  annaPipe(f,.235,f.grade(.235)+.107,top-f.grade(.235)-1.196)
  ledge(f,f.L/2,base+15.044,f.L,.244)
  for(const x of [2.074,4.646,7.045])annaGrate(f,x,base+15.579,.802,.583)
  cornice(f,top,1.041)
  annaWire(f,[[.007,base-.966,.144],[2.471,base-1.161,.153],[4.37,base-1.263,.125],
    [6.159,base-1.727,.168],[8.896,base-1.788,.116]],.017,iron)
}

function blue(f,top){
  const [a,b]=cuts[turn],base=f.grade(a[0])+4.32
  entrance(f,a,olive,.618);entrance(f,b,umber,0,true)
  grating(f,4.038,f.grade(4.038)+.746,1.331,1.922)
  grating(f,8.685,f.grade(8.685)+.818,.938,1.816)
  for(let j=0;j<4;j++){
    const y=base+4.063*j
    if(j===1||j===3)casework(f,1.811,y,2.594,2.673,.843,j===1?bone:cream,0)
    else{
      sash(f,1.811,y+.133,1.258,2.263,slate,j===0?'o':'')
      guard(f,1.811,y,2.447)
    }
    sash(f,3.876,y+.423,.747,1.925,j===2?slate:cream,j===1?'l':'d')
    sash(f,8.733,y+.32,.754,2.128,olive,j===2?'l':'')
    if(j===3)casework(f,6.304,y-.135,2.716,2.886,.88,cobalt)
    else if(j===0)casework(f,6.304,y-.156,2.651,2.72,.836,bone,6)
    else{
      sash(f,6.304,y+.038,1.363,2.317,j===1?slate:cobalt,j===2?'o':'')
      if(j===1)guard(f,6.304,y,2.346)
    }
  }
  annaPipe(f,9.611,f.grade(9.611)+.066,top-f.grade(9.611)-2.21,0x61584d)
  ledge(f,f.L/2,base+15.156,f.L,.316)
  f.box(f.L/2,top-1.192,.041,f.L,1.981,.084,stone)
  cornice(f,top,2.172)
}

function ivoryPair(f,top){
  const [a,b]=cuts[pair]
  entrance(f,a,umber);entrance(f,b,0x695040)
  grating(f,5.595,f.grade(5.595)+.534,.768,2.295)
  const base=f.grade(a[0])+3.96,step=(top-2.23-base)/4
  // The street slopes beneath the threshold run, but the tiers share
  // one horizontal line. The next case belongs to the hotel return.
  for(let j=0;j<4;j++){
    const y=base+step*j
    casework(f,1.546,y,2.554,2.683,.841,j===0?bone:cream,j===0?7:0,5,false,0)
    casework(f,4.731,y,2.751,2.69,.953,ivory,j===1||j===3?1:0,6,false,2)
    if(j>0)ledge(f,f.L*.5,y-.391,f.L,.129)
  }
  ledge(f,f.L/2,base-.362,f.L,.18)
  annaPipe(f,3.064,f.grade(3.064)+.049,base+4*step-f.grade(3.064)-.273,0x685847)
  cornice(f,top,2.282)
}

export function batteryMidFront(w,face,id,e,top){
  if(!batteryMidCuts(id,e,face.L))return false
  const f=annaFrame(w,face)
  if(id===stairs)stepped(f,top)
  else if(id===turn)blue(f,top)
  else ivoryPair(f,top)
  f.finish()
  return true
}
