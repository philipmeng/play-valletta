// Triq Melita below St Ursula and the first flight of Triq il-Batterija.
// The two faces share a low corner roof. The St Ursula elevation is
// separately built by ursulaWest. See planning/melita-lower-east.md.
import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaPipe,annaWire as wire} from './annaStreet.js'
import {trim,shopText} from './melitaShops.js'
import {arc,crown} from './merchantsStone.js'
import {casement,balcony} from './theatreStreet.js'
import {gallery,consoleStone} from './christopher.js'
import {batteryLeaves} from './batterySteps.js'
import {surface,glass} from './storefront.js'

const parcel=551049888,low=8.45,stone='stone',light='light',aged='dark',S=[-1,1]
const green=0x213e31,grey=0x616859,teal=0x4a675c,cream=0xe6dcc7,iron=0x272423,
  coal=0x191818,umber=0x5a3e2a,pale=0xc4bb9f,sage=0x727e71,rust=0x643c32
const melita=[
  [1.144,1.197,.621,2.907],[4.092,1.184,.566,3.407],
  [10.571,1.194,.635,2.914],[17.575,1.293,.759,3.018]
]
// Heights include the stone plinth under the two adjoining raised doors.
// Their shared landing follows the local street level at its uphill end.
const battery=[
  [4.663,1.158,.768,3.248],[10.593,.977,.563,2.887],
  [14.73,1.224,.733,3.986],[16.57,1.073,.682,4.356],
  [20.985,1.174,.598,3.152],[24.306,1.469,.859,3.548],
  [28.185,1.144,.685,3.016],[31.806,1.199,.675,3.16]
]
export function lowerEastCuts(id,e,L){
  if(id===parcel)return [melita,battery][e]
}
const desc=([centre,width,depth,height])=>({centre,width,depth,height})
const portal=quad=>['mb-decelis',960,1285,quad],tablet=quad=>['mb-tablet',960,717,quad]
const pane=['mp-paul',3264,2448,[154,968,382,979,356,1280,92,1261]]

function ledge(f,x,y,b){
  for(const [v,t,z,k,m]of [[-.182,.106,.163,.069,stone],[-.111,.086,.218,.122,light],
    [-.041,.093,.282,.176,stone]])f.box(x,y+v,z*.46,b+k,t,z,m)
}
function windowBay(f,x,y,b,h,c,shut=false,d=0){
  f.box(x,y+h/2,d+.017,b+.112,h+.112,.062,aged)
  f.bar(x,y+h/2,d+.048,b,h,.021,coal)
  if(!shut){
    surface(f,pane,x,y,d+.062,b-.021,h)
    glass(f.w,f,x,y+.016,d+.091,b-.06,h-.052)
  }
  for(const s of S){
    if(shut){
      f.bar(x+s*b*.243,y+h/2,d+.107,b*.465,h-.034,.07,c)
      for(let i=1,n=Math.floor(h/.103);i<n;i++)
        f.bar(x+s*b*.243,y+i*h/n,d+.139,b*.389,.068,.047,c,0,.48)
    }
    trim(f,x+s*b*.247,y+h/2,d+.121,b*.488,h,.055,c)
  }
  for(let j=1;j<=(shut?1:3);j++)f.bar(x,y+h*j/(shut?2:4),d+.143,b,.042,.055,c)
  ledge(f,x,y,b+.149)
}
function vents(f,x,y){
  for(const s of S)for(let i=-1;i<=1;i++)
    f.bar(x+i*.077,y+s*.034,.059,.064,.037,.024,0x6b5540)
}
function tile(f,x,y,d,b,h,sample){
  f.bar(x,y,d,b,h,.038,0x968d7a)
  surface(f,sample,x,y-h/2,d+.021,b,h)
}
function threshold(f,u,y,b,d,h){
  f.box(u,y+.032,-d*.48,b,.158,d+.104,light)
  f.bar(u,y+h/2,-d+.021,b,h,.06,coal)
}

// The edges of the arch are cut out of the actual wall. The photographed
// lattice and number sit on different planes inside the grey limestone.
function decelis(f){
  const [x,b,d,h]=melita[1],y=f.grade(x),z=-d+.086,r=.605,spring=y+h-r
  const arch=new T.Shape()
  arch.moveTo(-b/2,r+.015)
  for(let i=0;i<=24;i++){
    const a=Math.PI*(1-i/24)
    arch.lineTo(b/2*Math.cos(a),r*Math.sin(a))
  }
  arch.lineTo(b/2,r+.015);arch.closePath()
  f.solid(x,spring,-d,new T.ExtrudeGeometry(arch,{depth:d+.055,bevelEnabled:false}),stone)
  arc(f,x,spring,.115,b,r,.231,.259,light,27)
  arc(f,x,spring,.135,b+.432,r+.216,.028,.074,0xb1a993,27)
  surface(f,portal([495,401,786,414,800,574,499,564]),x,spring-.011,z+.02,b-.019,r+.015,null,r)
  threshold(f,x,y,b,d,h-r)
  // Keep each door leaf on its own plane. The mouldings and knobs align
  // with corresponding pixels instead of covering the entire stone wall.
  const panels=[
    portal([493,691,641,693,682,1254,518,1277]),
    portal([644,694,801,697,853,1227,687,1253])]
  const height=2.184
  for(const [i,s]of S.entries()){
    const u=x+s*b*.248
    f.bar(u,y+1.324,z,b*.49,2.557,.062,green)
    surface(f,panels[i],u,y+.163,z+.036,b*.492,height)
    trim(f,u,y+.418,z+.045,.449,.337,.014,teal)
    for(const t of S)trim(f,u+t*.143,y+1.159,z+.045,.189,1.073,.012,teal)
    trim(f,u,y+1.962,z+.045,.449,.264,.014,teal)
    f.ball(u,y+1.277,z+.087,.049,.05,.064,0x2b2926,8)
    f.bar(u,y+.119,z+.046,b*.484,.046,.019,grey)
    const jamb=x+s*(b/2+.151)
    f.box(jamb,y+1.381,.034,.298,2.789,.156,light)
    f.box(jamb+s*.142,y+1.39,.106,.041,2.794,.053,stone)
    f.box(jamb-s*.049,spring-.094,.072,.391,.195,.176,light)
    f.box(jamb,spring+.137,.051,.252,.287,.146,light)
    f.box(x+s*(b/2-.021),y+1.398,-d*.38,.04,2.805,d*.758,0xa9a190)
  }
  f.bar(x,y+1.267,z+.036,.018,2.351,.036,0x293c32)
  f.bar(x-.293,y+.661,z+.058,.205,.056,.034,iron)
  f.bar(x-.293,y+.661,z+.077,.168,.026,.008,coal)
  for(const [v,t,k,c]of [[2.351,.084,.033,green],[2.43,.05,.096,0x2d3b32],
    [2.491,.049,.07,teal],[2.547,.066,.076,green],[2.688,.188,.017,0x847e69]])
    f.bar(x,y+v,z+k,b,t,.104,c)
  tile(f,x,y+2.679,z+.075,.165,.084,portal([630,587,672,588,672,609,631,609]))
  f.ball(x+b/2+.101,y+1.608,.142,.024,.028,.032,iron)
  // Four bolts on a separate slab. The worn metal screen below it and
  // the smaller neighbour's vent are from the close rather than the wide view.
  const u=x-1.493,a=y+2.193
  tile(f,u,a,.058,1.023,.428,tablet([299,207,617,224,623,353,299,348]))
  for(const s of S)for(const t of S)
    f.ball(u+s*.461,a+t*.16,.092,.022,.022,.024,0x555149,6)
  surface(f,tablet([298,620,389,616,392,710,295,714]),u-.371,y+.821,.059,.325,.357)
  windowBay(f,x,y+4.327,.973,1.795,0x6c9387,true)
  f.box(x,y+4.183,.133,1.414,.164,.298,stone)
  f.box(x,y+4.29,.184,1.512,.108,.375,light)
  wire(f,[[.126,y+3.861,.186],[1.965,y+3.829,.194],[2.941,y+3.772,.172],
    [4.458,y+3.687,.19],[5.622,y+3.581,.172],[7.316,3.674,.111]],.014,iron,22)
  wire(f,[[2.881,8.412,.117],[2.876,y+4.011,.143],[3.079,y+3.737,.192],
    [3.142,y+3.231,.089],[3.148,y+2.489,.089],[3.156,y+2.213,.089],
    [3.159,y+1.088,.071],[3.139,y+.301,.05],[3.146,y+.207,.006]],.009,iron,20)
}
function greenShutter(f){
  const [x,b,d,h]=melita[0],y=f.grade(x),z=-d+.088
  threshold(f,x,y,b,d,h)
  f.bar(x,y+1.236,z-.049,b,2.314,.062,0x27432e)
  for(const s of S){
    const u=x+s*b*.246
    f.bar(u,y+1.239,z,b*.483,2.293,.064,0x285c39)
    for(let i=1;i<4;i++)f.bar(u+b*.482*(i/4-.5),y+1.239,z+.033,.008,2.281,.006,0x1f482e)
    f.ball(u-s*.057,y+1.236,z+.066,.052,.052,.043,cream)
    f.box(x+s*(b/2+.138),y+h/2,.038,.276,h,.146,0xb0b7bc)
  }
  f.bar(x,y+2.363,z+.039,b,.199,.128,0x969789)
  f.bar(x,y+2.431,.026,b+.062,.106,.149,0xb0b7bc)
  f.bar(x,y+2.702,-.189,b,.459,.035,0x302e2b)
  for(const s of S)surface(f,tablet([3,4,149,5,146,117,3,109]),
    x+s*b*.25,y+2.48,-.159,b*.494,.42)
  tile(f,x+.369,y+1.719,z+.061,.198,.087,tablet([41,383,93,387,93,415,37,410]))
  ledge(f,x,y+h+.194,b+.429)
}
function melitaSide(f,top){
  greenShutter(f);decelis(f)
  annaDoor(f,desc(melita[2]),0x4b5049,.464)
  annaDoor(f,desc(melita[3]),0x284138,0,true)
  // Most of the width towards Battery is a quiet return. The high
  // roof turns the St Ursula corner for a short distance only.
  crown(f,0,4.34,top,.298)
  crown(f,4.34,f.L,low,.284)
  windowBay(f,1.361,5.023,.913,1.709,teal,true)
  windowBay(f,1.99,9.165,1.18,2.146,0x777969,true)
  annaGrate(f,7.535,f.grade(7.535)+1.407,.793,1.269)
  annaGrate(f,14.322,f.grade(14.322)+1.153,1.049,.806)
  for(const [u,v,b,h,c,shut]of [[7.137,4.467,1.016,1.751,teal,false],
    [10.585,3.86,1.16,2.04,grey,true],[13.741,3.609,.85,1.776,grey,true],
    [17.757,2.283,1.04,2.01,green,false],[20.58,3.247,.721,1.209,cream,true]])
    windowBay(f,u,v,b,h,c,shut)
  for(const [x,z]of [[6.117,low],[15.62,low],[21.417,low]])
    annaPipe(f,x,f.grade(x),z-f.grade(x)-.428,0x837462)
  wire(f,[[7.316,3.674,.111],[10.77,3.231,.143],[14.801,2.741,.19],[15.592,2.649,.168],
    [16.333,1.612,.109],[18.87,1.428,.159],[21.219,1.297,.165],[21.86,1.323,.176]],.018,iron,32)
  for(const u of [7.761,11.74,15.092,19.598])vents(f,u,6.936)
  f.box(20.325,-.901,.029,3.179,1.98,.071,light)
  f.box(20.338,.084,.058,3.172,.116,.153,light)
}

function planter(f,x,y,d,r,h,c,kind=0){
  if(kind===2){
    f.bar(x,y+h*.5,d,2*r,h,r*2,c)
    f.bar(x,y+h,d,r*1.84,.029,r*1.84,0x46392e)
  }else{
    f.column(x,y+h*.5,d,r,r*.653,h,c,10)
    f.column(x,y+h-.034,d,r+.019,r+.013,.067,c,10)
    f.column(x,y+h,d,r*.949,r*.949,.029,0x46392e)
  }
  if(kind===1){
    const [X,Z]=f.at(x,d)
    batteryLeaves(f.w,X,y+h,Z,2.79*r,x)
  }else{
    const H=y+h+(kind===2?.372:.106)
    if(kind===2)f.column(x,H-.19,d,.026,.035,.379,0x5a4532,6)
    for(let i=0;i<9;i++){
      const a=i*2.399,R=r*(kind===2?.94:.63)
      f.ball(x+Math.cos(a)*R,H+Math.sin(3*a)*R*.552,d+Math.sin(a)*R,
        R*.933,R*.839,R*.863,[0x516337,0x36472b,0x697442,0x3d5334][i%4],6)
    }
  }
}
function outside(f,a,b,start,end){
  f.w.fence(...f.at(a,(start+end)/2),...f.at(b,(start+end)/2),end-start)
}
function glassShutters(f,x,y,b,h){
  windowBay(f,x,y,b,h,green)
  for(const s of S){
    const u=x+s*b*.791
    f.bar(u,y+h*.5,.137,b*.455,h,.074,0x204832)
    for(let i=0;i<19;i++)f.bar(u,y+h*(i+.5)/19,.202,b*.382,h*.038,.071,0x315d43,0,.42)
    trim(f,u,y+h*.5,.206,b*.424,h,.055,green)
    f.bar(u,y+h*.5,.214,b*.395,.07,.083,green)
  }
}
function cornerHouse(f){
  const [x,b,d,h]=battery[0],y=f.grade(x),cap=y+h,z=-d+.164
  const axes=[1.649,x,7.617]
  // The pale ground storey and the three white window frames are the
  // same house in the apartment and Battery House photographs. The
  // latter shows open shutters and two box trees flanking the doorway.
  for(const [a,r]of [[0,x-b/2],[x+b/2,9.492]]){
    f.box((a+r)*.5,-3.465,.022,r-a,5.262,.088,light)
  }
  f.box(x,(cap-.834)/2,.022,b,-.834-cap,.088,light)
  f.box(4.746,-.783,.084,9.492,.13,.201,light)
  f.box(4.746,-.682,.123,9.492,.085,.253,light)
  threshold(f,x,y,b,d,h)
  f.box(x,y+.156,-.167,b+.083,.341,.797,light)
  f.box(x,y+.074,.262,b+.241,.197,.349,light)
  f.bar(x,y+1.694,z-.068,b,2.746,.124,green)
  trim(f,x,y+1.683,z+.024,b-.095,2.612,.055,0x1a3226)
  for(const s of S){
    const u=x+s*b*.223
    trim(f,u,y+2.094,z+.049,.396,1.41,.044,0x395442)
    trim(f,u,y+.891,z+.049,.396,.739,.044,0x395442)
  }
  f.bar(x,y+1.654,z+.094,.036,2.573,.036,0x102518)
  f.bar(x,y+3.006,z+.057,b,.156,.137,0x1a3526)
  f.ball(x,y+1.517,z+.115,.071,.071,.084,iron,9)
  f.bar(x,y+.806,z+.113,.282,.067,.03,pale)
  f.bar(x+.435,y+1.681,z+.112,.082,.372,.044,coal)
  f.bar(x+.435,y+1.747,z+.143,.059,.093,.033,0x7a8281)
  f.bar(x-.849,y+2.404,.197,.075,.098,.353,iron)
  f.box(x-.849,y+2.352,.391,.142,.216,.149,cream)
  for(const s of S)f.bar(x-.849+s*.082,y+2.352,.391,.018,.228,.175,iron)
  f.solid(x-.849,y+2.51,.391,new T.CylinderGeometry(.046,.157,.109,4).rotateY(.785),iron)
  f.column(x-.849,y+2.206,.391,.117,.042,.091,iron,4)
  for(const s of S){
    const u=x+s*1.12,g=f.grade(u)
    planter(f,u,g+.101,.406,.237,.696,0x827b65,2)
    outside(f,u-.265,u+.265,0,.723)
  }
  for(const u of axes){
    if(u!==x)glassShutters(f,u,-3.46,.957,1.669)
    const v=.033
    f.box(u,v+.818,.058,1.385,1.973,.186,light)
    f.bar(u,v+.818,.147,1.079,1.661,.059,0xc6b898)
    for(const s of S){
      f.bar(u+s*.267,v+.819,.169,.506,1.614,.034,cream)
      trim(f,u+s*.267,v+.814,.197,.47,1.529,.046,0xd8ceb8)
      for(const t of S)f.bar(u+s*.267,v+.818+t*.348,.209,.431,.046,.056,0xd8ceb8)
    }
    ledge(f,u,v,1.364)
    for(const t of [2.418,5.351]){
      if(u===x)casement(f.w,f,u,t+.049,1.354,2.085,green)
      else windowBay(f,u,t+.205,1.192,1.832,green,t>3)
    }
    vents(f,u,-1.141)
  }
  for(const [v,c]of [[2.416,0x512f27],[5.35,0x374335]]){
    balcony(f,x,v,2.794,.742,c)
    for(const u of [x-1.123,x,x+1.123])consoleStone(f,u,v-.135,.672)
    for(let i=0;i<10;i++){
      const u=x-1.244+i*.277
      wire(f,[[u-.105,v+.177,.749],[u,v+.116,.754],[u+.084,v+.186,.754],
        [u,v+.332,.751],[u-.061,v+.183,.751]],.011,c,8)
    }
    if(v>3)for(let i=0;i<4;i++)planter(f,x-1.009+.517*i,v+.072,.506,.144,.218,rust)
  }
  wire(f,[[.044,3.356,.203],[1.143,3.284,.165],[2.617,2.911,.224],
    [3.659,2.513,.821],[5.563,2.506,.796],[6.683,2.814,.241],[8.886,2.893,.211]],.017,iron,30)
  annaPipe(f,9.317,f.grade(9.317),low-f.grade(9.317)-.235,0xb09d88)
}
function upright(f,x,y,d,h,c,s=1){
  wire(f,[[x,y,d],[x+s*.046,y+.053,d],[x+s*.043,y+h*.27,d],
    [x-s*.037,y+h*.373,d],[x+s*.03,y+h*.539,d],[x,y+h*.643,d],
    [x,y+h*.919,d],[x+s*.059,y+h,d],[x+s*.107,y+h*.955,d]],.011,c,12)
}
function baseGrille(f,x,y,h,b,c,d){
  f.bar(x,y+h/2,d,b,h,.028,coal)
  for(let i=-4;i<=4;i++)f.bar(x+i*b*.109,y+h*.5,d+.028,.016,h,.033,c)
  trim(f,x,y+h*.5,d+.034,b,h,.045,c)
}
function stairLanding(f,y){
  const a=11.15,b=12.6,c=17.62,D=1.13,H=.597
  // Four short treads ascend across the fall of the street. Neither
  // step supports nor balusters affect the public stair's collision line.
  const base=f.grade(c)-.298
  for(let i=0;i<4;i++){
    const v=y-H+(i+1)*H/4,t=(b-a)/4
    f.box(a+t*(i+.5),(v+base)/2,D/2,t+.006,v-base,D,stone)
    f.box(a+t*(i+.5),v-.032,D*.51,t+.041,.069,D+.023,light)
  }
  f.box((b+c)/2,(y+base)/2,D/2,c-b,y-base,D,stone)
  f.box((b+c)/2,y-.088,D/2+.021,c-b+.062,.179,D+.084,light)
  const colour=0x454b42
  for(const [start,end,rise]of [[a,b,H],[b,c,0]]){
    const M=(end+start)/2,L=Math.hypot(end-start,rise)
    for(const v of [.085,1.002])f.bar(M,y+v-rise/2,D,L,.034,.042,colour,Math.atan2(rise,end-start))
    const n=Math.round((end-start)/.178)
    for(let i=0;i<n;i++){
      const u=start+(end-start)*i/n
      upright(f,u,y+.089-rise*(1-i/n),D,.902,colour)
    }
  }
  for(const [u,drop]of [[a,H],[b,0],[c,0]])f.bar(u,y+.501-drop,D,.043,1.007,.052,colour)
  f.bar(c,y+1,D/2,.043,.044,D,colour)
  for(let i=1;i<7;i++)f.bar(c,y+.506,D*i/7,.024,.966,.026,colour)
  for(const [u,k]of [[13.528,0],[15.016,1]]){
    const g=f.grade(u)+.163
    baseGrille(f,u,g,y-g-.323,.565,0x627728,D+.025)
    f.bar(u,k?y-.281:g,D+.153,.699,.058,.325,k?0xebbb40:0x3b9584)
  }
  for(const [u,d,r,h,col,t]of [[11.61,1.378,.196,.26,0xa95f47,0],[12.326,1.443,.216,.317,0xb36648,1],
    [13.153,1.461,.19,.269,0xa9815b,0],[14.19,1.467,.14,.189,0xb87e6b,1],[15.87,1.389,.176,.348,0xb8694b,1],
    [16.314,1.42,.199,.314,0x764e3a,1],[16.759,1.414,.2,.277,0x89604b,0]])
    planter(f,u,f.grade(u)+.115,d,r,h,col,t)
  for(const [u,v]of [[11.955,-.147],[12.917,0],[13.983,0],[15.363,0],[16.275,0],[17.273,0]])
    planter(f,u,y+v,.911,.136,.178,0xae6d4d)
  outside(f,a,c,0,D+.132)
  outside(f,11.376,17.085,D+.068,1.694)
}
function portal19(f,y){
  const [x,b,d,h]=battery[2],z=-d+.113,H=f.grade(x)+h-y
  threshold(f,x,y,b,d,H)
  f.bar(x,y+1.064,z,b,2.096,.054,sage)
  for(const s of S){
    const u=x+s*.298
    trim(f,u,y+1.128,z+.037,.473,1.894,.034,grey)
    for(const v of [.594,1.645]){
      f.bar(u,y+v,z+.044,.301,.404,.048,0x6f7867)
      arc(f,u,y+v+.201,z+.081,.285,.147,.041,.059,0x828a77)
      for(const t of S)f.bar(u+t*.16,y+v,z+.053,.037,.414,.045,0x828a77)
      f.bar(u,y+v-.198,z+.061,.345,.037,.048,grey)
    }
    f.solid(u,y+1.154,z+.076,new T.TorusGeometry(.15,.026,6,20),0x646d5b)
    f.ball(u,y+1.154,z+.125,.057,.057,.064,iron)
    const a=x+s*(b/2+.176)
    f.bar(a,y+H/2,.037,.362,H,.136,sage)
    for(let i=0;i<3;i++)f.bar(a-s*(.14-i*.061),y+H/2,.144-i*.017,
      .057,H+.071*i,.055,i===1?grey:sage)
  }
  f.bar(x,y+2.129,z+.053,b,.102,.101,grey)
  f.bar(x-.23,y+.316,z+.079,.229,.056,.038,coal)
  for(const s of S)for(const t of S){
    const v=y+2.356
    wire(f,[[x,v+t*.185,z+.064],[x+s*.29,v+.027*t,z+.057],[x+s*.492,v+.159*t,z+.063],
      [x+s*.515,v+.031*t,z+.062],[x+s*.425,v+.067*t,z+.064],[x+s*.468,v+.113*t,z+.065]],.015,sage,13)
    wire(f,[[x,v,z+.063],[x+s*.132,v+t*.103,z+.063],[x+s*.177,v+t*.069,z+.063],
      [x+s*.124,v+t*.036,z+.063]],.014,sage,8)
  }
  f.bar(x,y+H-.079,.056,b+.752,.222,.184,sage)
  for(let i=0;i<3;i++)f.bar(x,y+H-.149+i*.062,.139-i*.019,b+.605,.056,.062,i===1?grey:sage)
  f.ball(x-.896,y+2.312,.196,.062,.066,.066,0x9b2723)
  f.ball(x+.7,y+1.438,.158,.037,.046,.035,iron)
  shopText(f,x+.708,y+2.073,.183,.092,.092,'19','#141614')
}
function curvedRail(f,x,y,b,d){
  // Half-oval limestone base, curved iron top and bottom bands.
  const p=new T.Shape()
  p.moveTo(-b/2,0)
  const front=t=>d*Math.sqrt(Math.max(0,1-t*t))
  for(let i=0;i<=24;i++){const v=i/12-1;p.lineTo(v*b/2,-front(v))}
  p.closePath()
  f.solid(x,y-.138,0,new T.ExtrudeGeometry(p,{depth:.138,bevelEnabled:false}).rotateX(-Math.PI/2),light)
  const row=[]
  for(let i=0;i<=18;i++){
    const a=Math.PI*i/18,u=x+b*.493*Math.cos(a),z=d*.986*Math.sin(a)
    row.push([u,z])
    f.bar(u,y+.478,z,.021,.959,.025,iron)
    if(!(i%3))f.ball(u,y+.771,z,.039,.041,.04,iron,5)
  }
  for(const v of [.088,.749,.953])wire(f,row.map(([u,z])=>[u,y+v,z]),.02,iron,19)
  for(const s of S)wire(f,[[x+s*.344,y-.375,.037],[x+s*.344,y-.159,d*.627]],.027,iron,3)
}
function batteryHouse(f){
  const y=f.grade(11.15)+.597
  stairLanding(f,y)
  for(const [x,b,d]of battery.slice(2,4)){
    const bottom=f.grade(x)-.32
    f.box(x,(bottom+y)*.5,-d*.5,b,y-bottom,d+.024,stone)
  }
  portal19(f,y)
  const [x,b,d,h]=battery[3]
  annaDoor({...f,grade:()=>y},{centre:x,width:b,depth:d,height:f.grade(x)+h-y},0x4c3428)
  const g=f.grade(battery[1][0])
  annaDoor(f,desc(battery[1]),0x423b2d,0,true)
  f.bar(10.593,g+2.744,-.391,.948,.271,.028,iron)
  ledge(f,10.59,g+3.069,1.232)
  casement(f.w,f,10.625,y+2.887,.996,.747,0x7c614a)
  arc(f,10.625,y+3.688,.189,1.035,.138,.086,.109,stone)
  // First window left of the entry has a complete cage standing on
  // small consoles. The narrower upstairs light only has a short guard.
  casement(f.w,f,12.592,y+1.627,1.142,1.665,0xb4ab96)
  f.box(12.592,y+1.473,.241,1.475,.154,.511,light)
  for(const s of S){
    const u=12.592+s*.625
    f.box(u,y+1.295,.134,.211,.27,.311,stone)
    f.bar(u,y+2.484,.434,.031,1.967,.043,iron)
    f.bar(u,y+3.449,.202,.041,.032,.455,iron)
    for(const t of S)for(const m of S)wire(f,[[u,y+2.978,.425],
      [u+t*.079,y+2.971+m*.307,.425],[u+t*.028,y+2.986+m*.367,.426],
      [u+t*.013,y+2.989+m*.295,.43]],.012,iron,7)
  }
  for(let i=-6;i<=6;i++)f.bar(12.592+i*.094,y+1.983,.436,.017,.843,.025,iron)
  for(const v of [1.568,2.39,3.445])f.bar(12.592,y+v,.431,1.266,.036,.038,iron)
  windowBay(f,14.715,y+3.183,1.084,2.12,cream)
  for(let i=-4;i<=4;i++)f.bar(14.715+i*.128,y+3.51,.291,.019,.576,.023,iron)
  f.bar(14.715,y+3.796,.299,1.168,.044,.045,iron)
  // The large grey-green case over four consoles, a bowed pair to its
  // right and the white opening lights high above the flight.
  for(const v of [y+3.037,y+6.087]){
    windowBay(f,16.57,v,1.063,2.203,umber)
    curvedRail(f,16.57,v,1.428,.561)
  }
  for(let i=0;i<9;i++)f.bar(16.57,y+8.227-i*.068,.183,1.095,.066,.053,0x88674d)
  wire(f,[[9.396,y+4.054,.163],[10.773,y+4.108,.117],[13.138,y+3.962,.14],
    [13.573,y+3.735,.137],[13.737,y+2.936,.156],[14.272,y+2.796,.189],[17.594,y+2.924,.165]],.017,iron,24)
  f.bar(9.776,y+3.687,.216,.514,.384,.388,0xb7b09a)
  for(let i=0;i<5;i++)f.bar(9.779,y+3.615+i*.033,.42,.381,.016,.025,grey)
  gallery(f.w,f,12.395,y+5.468,4.247,2.725,0x818b83,5,.867)
  for(const v of [y+9.151,y+12.473]){
    for(const [u,c]of [[10.918,cream],[13.573,0x838e82],[16.682,umber],[18.775,grey]])
      windowBay(f,u,v,1.123,2.046,c,u===18.775)
  }
  gallery(f.w,f,12.791,y+12.236,4.088,2.74,0xdfded4,5,.943)
  for(const u of [12.27,13.083]){
    f.bar(u,y+13.738,1.294,.707,1.376,.043,0x798788,0,-.468)
    for(const s of S)f.bar(u+s*.355,y+13.738,1.303,.054,1.401,.066,cream,0,-.468)
    f.bar(u,y+13.124,1.609,.769,.048,.059,cream)
  }
  for(const u of [10.995,13.633,16.464,18.762])windowBay(f,u,10.03,1.019,1.607,cream,u>15)
  // Thin pipework and recessed square behind the second balcony.
  trim(f,18.25,y+6.271,.049,1.352,1.559,.046,0xb79f7b)
  wire(f,[[16.01,y+3.059,.143],[16.008,y+5.576,.149],[17.687,y+5.585,.145],
    [17.727,y+6.97,.163],[18.819,y+7.059,.17]],.028,0xb5ac93,13)
  annaPipe(f,19.587,f.grade(19.587),12.24-f.grade(19.587))
}
function lowerFlight(f){
  // The two views from the first and second landings fix the round arch
  // before the white scrollwork guard, then a pair of square overlights.
  const first=20.985,lo=f.grade(first)+4.27
  for(let i=4;i<battery.length;i++){
    const c=desc(battery[i])
    const y=f.grade(c.centre),v=y+c.height
    annaDoor(f,c,[0x714330,0x493e31,0x504333,0x693725][i-4],i===4?.571:0,i>4)
    if(i===4){
      arc(f,c.centre,v-.571,.198,c.width+.233,.681,.087,.149,stone)
      for(const s of S)f.box(c.centre+s*.762,y+1.275,.075,.143,2.579,.195,light)
    }else{
      const z=-c.depth+.195
      f.bar(c.centre,v-.316,z,c.width-.071,.585,.048,iron)
      f.box(c.centre,v-.594,.054,c.width+.184,.173,.174,light)
      for(const s of S)f.bar(c.centre+s*.114,v-.289,z+.028,.026,.465,.029,0x594c3e)
      f.bar(c.centre-.746,y+1.278,.121,.117,.261,.079,0x5d3f39)
      f.bar(c.centre-.716,v+.133,.159,.098,.191,.121,iron)
    }
  }
  annaGrate(f,18.786,lo-.787,.694,1.316)
  for(const [x,v]of [[22.853,lo-.997],[26.222,lo-1.45],[30.011,lo-2.275]]){
    f.bar(x,v,.03,.702,.509,.053,0x4b473c)
    trim(f,x,v,.054,.711,.518,.061,0xb3a586)
  }
  for(const [u,v,b]of [[first,lo+.229,1.995],[24.306,lo+.212,2.064]]){
    casement(f.w,f,u,v+.009,1.143,2.139,umber)
    const paint=u===first?0x564535:0xcebea4
    balcony(f,u,v,b,.667,paint,false)
    for(const s of S)consoleStone(f,u+s*.662,v-.071,.654)
    if(u===first){
      for(const i of [-1,0,1])planter(f,u+i*.412,v+.117,.428,.146,.21,0x996541)
    }else{
      for(let i=-3;i<=3;i++)for(const s of S){
        const a=u+i*.273
        wire(f,[[a,v+.224,.689],[a+s*.095,v+.274,.689],[a+s*.132,v+.185,.689],
          [a+s*.072,v+.129,.689],[a+s*.058,v+.193,.689]],.013,paint,8)
      }
    }
  }
  const x=28.185,landing=lo-1.21
  // The cream gallery with a red underside lies beyond the second
  // landing. The last light on this plot has a shallow white iron guard.
  windowBay(f,x,landing+.29,1.097,1.902,grey)
  windowBay(f,31.806,landing+.043,1.138,2.228,0x3b362d)
  for(let i=-4;i<=4;i++)f.bar(31.806+i*.143,landing+.512,.319,.026,.961,.031,cream)
  f.bar(31.806,landing+.991,.32,1.192,.052,.055,cream)
  ledge(f,31.806,landing,1.22)
  for(const [u,w,v]of [[first,1.28,lo+3.41],[24.306,1.234,lo+3.57],[28.185,1.219,landing+3.319],[31.806,1.316,landing+3.371]]){
    windowBay(f,u,v,w,2.119,grey,u===24.306)
    windowBay(f,u,v+3.244,w,2.028,cream,u===first)
    if(v<-.8)windowBay(f,u,v+6.416,w,1.931,cream,true)
    else windowBay(f,u,6.083,w*.864,1.284,grey,true)
  }
  for(const [x,r]of [[26.317,low-.56],[33.509,low-.43]])
    annaPipe(f,x,f.grade(x),r-f.grade(x),0x9c856d)
  wire(f,[[19.632,1.707,.123],[22.129,1.452,.124],[23.069,1.471,.21],
    [26.277,-.697,.189],[29.516,-1.32,.147],[33.826,-1.129,.164]],.015,iron,30)
}
function batterySide(f,top){
  cornerHouse(f)
  batteryHouse(f)
  lowerFlight(f)
  crown(f,0,9.497,low,.32)
  crown(f,9.502,19.914,top,.356)
  crown(f,19.934,f.L,low,.282)
}
export function lowerEastFront(w,face,id,e,top){
  if(!lowerEastCuts(id,e,face.L))return false
  const f=annaFrame(w,face)
  if(e===0)melitaSide(f,top)
  else batterySide(f,top)
  f.finish()
  return true
}
