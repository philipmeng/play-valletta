import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaRail,annaPipe,annaWire,annaUnit} from './annaStreet.js'
import {gallery,sash,metal,pots,ledge} from './ursulaCentral.js'
import {arc,crown} from './merchantsStone.js'
import {surface} from './storefront.js'
import {consoleStone} from './christopher.js'

// Triq San Karlu is a cul-de-sac. The fronts on either side run in
// opposite directions. Positions below are measured along each OSM edge.
const homes=540662215,works=298475105,end=298475115
const stone='stone',ivory='light',iron=0x25282a,white=0xe5dfcc,umber=0x633a25
const slate=0x777975,birch=0xc4ad79,green=0x2b493c,mint=0x547963,oxblood=0x74362a
const blue=0x416e96,red=0xaa3940,yellow=0xe2a01e,lagoon=0x38848b,oak=0x89522d
const plans={
  [homes]:{
    0:[],
    3:[[3.42,1.52,.68,3.35,green,.61],[9.77,1.33,.51,2.86,umber],[16.81,1.68,.63,3.19,green,.74],
       [21.74,1.21,.39,2.73,birch],[25.83,1.37,.49,2.87,slate],[30.46,1.76,.66,3.19,green,.59],
       [37.53,1.39,.52,2.92,oxblood],[41.86,2.83,.94,4.16,green,1.30],[45.85,3.68,1.02,3.72,green,1.31],
       [49.84,2.83,.89,3.24,umber,1.27],[54.94,1.39,.56,3.16,green,.47],[61.26,1.83,.79,3.09,slate],
       [66.05,1.25,.52,2.99,umber,.44]],
    4:[[5.29,1.19,.55,3.12,umber,.57],[10.51,1.69,.68,2.97,oxblood,.39],
       [14.04,1.23,.53,2.78,umber],[17.76,1.51,.68,3.11,green,.58],[21.04,1.32,.58,2.86,white],
       [25.87,1.64,.53,3.12,umber,.47],[30.22,1.22,.46,2.78,green],[33.91,1.1,.51,2.73,umber]],
    5:[[2.31,1.31,.48,2.81,umber],[6.5,1.46,.5,2.92,oak],[10.78,1.24,.49,2.99,birch],
       [14.46,1.33,.67,2.96,white],[19.1,1.06,.42,2.47,slate],[22.76,1.42,.73,3.19,umber,.42],
       [26.36,1.38,.67,3.07,white,.52],[29.95,1.23,.61,2.87,umber],[32.67,.96,.42,2.26,oak],
       [35.59,1.45,.52,2.76,0x4b261c],[38.62,1.19,.51,2.54,umber],[42.5,1.42,.56,2.78,green],
       [46.94,1.46,.56,2.88,umber]]
  },
  [works]:{0:[],2:[[3.68,1.25,.62,2.6,blue]],
    3:[[3.01,1.53,.46,2.73,blue],[7.12,1.21,.4,2.58,red],[11.04,1.81,.42,2.83,lagoon],
       [15.26,1.64,.53,2.67,lagoon],[19.56,1.34,.39,2.67,red],[23.65,1.32,.36,2.73,red],
       [27.84,1.36,.46,2.79,red],[31.57,1.39,.38,2.76,yellow],[35.64,1.68,.39,2.72,yellow],
       [43.32,1.61,.42,2.63,blue]],4:[]},
  [end]:{3:[[2.39,1.29,.59,2.81,0x202c29]]}
}
for(const rows of Object.values(plans))for(const edge in rows)
  rows[edge]=rows[edge].map(([centre,width,depth,height,colour,rise])=>({centre,width,depth,height,colour,rise}))

// Follow the survey bands rather than the drop in the outer pavement.
const roofs={
  [homes]:{0:-9.65,
    3:[-10.42,-10.42,-14.46,-14.46,-14.46,-14.46,-9.54,-9.54,-9.54,-9.54,-9.54,-9.54,-9.54,-7.42,-7.42,-7.42,-7.42],
    4:[-7.42,-7.42,-7.42,-6.43,-6.43,-6.43,-6.43,-6.43,-6.43],
    5:[-6.43,-6.43,-11.6,-11.6,-11.6,-9.53,-13.26,-18.45,-18.45,-18.45,-18.45,-16.41]},
  [works]:{0:-17.47,2:-17.47,3:-17.47,4:-17.47},[end]:{3:-20.26}
}
export function bavariaApproachCuts(id,edge){return plans[id]?.[edge]}
export function bavariaApproachRoofs(id,edge,bays){
  const profile=roofs[id]?.[edge]
  if(profile!==undefined)for(const [i,b]of bays.entries())b.roof=profile[i]??profile
}
function coping(f,bays){
  let l=0
  for(let j=0;j<bays.length;j++){
    const {centre:x,width:b,roof:y}=bays[j]
    if(y===bays[j+1]?.roof)continue
    crown(f,l,x+b/2,y,.378)
    l=x+b/2
  }
}
function drain(f,u,roof,c){
  const y=f.grade(u)+.12
  annaPipe(f,u,y,roof-y-.3,c)
}
function number(f,n,u,y){
  const c=document.createElement('canvas');c.width=108;c.height=94
  const k=c.getContext('2d');k.fillStyle='#eee8d2';k.fillRect(0,0,108,94)
  k.strokeStyle=k.fillStyle='#162d53';k.lineWidth=6;k.strokeRect(4,4,100,86)
  k.font='bold 73px Georgia';k.textAlign='center';k.fillText(String(n),54,72)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  const m=new T.MeshStandardMaterial({map});m.name='San Karlu '+n
  f.box(u,y,.119,.167,.15,.044,ivory)
  f.solid(u,y,.143,new T.PlaneGeometry(.165,.148),m)
}
function eye(f,x,y){
  f.solid(x,y,.037,new T.CircleGeometry(.478,24),0x191c1e)
  for(const [r,d,t,c]of [[.478,.092,.071,stone],[.55,.125,.053,ivory],[.624,.09,.043,stone]])
    f.solid(x,y,d,new T.TorusGeometry(r,t,6,28),c)
  for(let j=-2;j<=2;j++){
    const q=.16*j,b=2*Math.sqrt(.467**2-q*q)
    f.bar(x+q,y,.117,.024,b,.029,iron)
    f.bar(x,y+q,.134,b,.022,.029,iron)
  }
}
function flowers(f,x,y,d){
  f.column(x,y+.114,d,.166,.119,.23,0x945439)
  for(let i=-1;i<=1;i++){
    f.ball(x+.101*i,y+.266,d,.102,.123,.11,i?0x516532:0x314c29,5)
    f.ball(x+.116*i,y+.367,d+.039,.049,.057,.052,i?0xb12a39:0xc44946,5)
  }
}
function washlines(f,x,y,b,clothes){
  for(const s of [-1,1])f.bar(x+s*b/2,y,.602,.033,.037,1.193,0x604635)
  for(const d of [1.18,.89])annaWire(f,[[x-b/2,y,d],[x,y-.079,d],[x+b/2,y,d]],.009,slate,5)
  for(const [t,w,h,c]of clothes){
    const a=x+t
    for(let j=0;j<6;j++){
      f.bar(a+w*(j-2.5)/6,y-h*.5-.071+(j%3)*.017,1.177+(j%2)*.023,
        w/6+.015,h,.031,c,0,.06*Math.sin(j))
    }
    for(const s of [-1,1])f.bar(a+s*w*.36,y-.071,1.217,.021,.098,.039,birch,s*.121)
  }
}
// Two cats on the chipped cream railing in the geolocated 2016 photograph.
function cat(f,x,y,d,tail){
  f.ball(x+.124,y+.095,d,.213,.105,.097,white)
  f.ball(x-.018,y+.16,d+.005,.099,.09,.094,white)
  for(const s of [-1,1]){
    f.column(x-.019+.056*s,y+.247,d+.018,.006,.048,.088,0x58493c,5)
    f.ball(x-.047+s*.038,y+.166,d+.084,.014,.015,.012,iron,5)
    f.ball(x+.047*s,y+.018,d+.049,.044,.023,.035,white,5)
  }
  if(tail)annaWire(f,[[x+.271,y+.112,d],[x+.393,y+.119,d+.112],[x+.462,y+.047,d+.155],[x+.493,y+.017,d+.236]],.026,0x53483f,8)
}
function lane(f){
  const {box,bar}=f,Y=f.grade
  // VAL 693–697. The first loggia, oculus, timber cases and the lower
  // iron balconies have different floor datums along this sloping row.
  for(const [u,h,t,b,c]of [[2.25,4.12,3.77,2.41,green],[6.57,4.48,3.58,1.97,white]]){
    for(let j=0;j<3;j++){
      const y=Y(u)+h+t*j
      sash(f,u,y,1.271,2.05,c,j===1?'o':'l')
      if(!j&&u<4)gallery(f,u,y,b,c,4)
      else if(j!==2)metal(f,u,y,b,c,.652,j===0)
    }
  }
  annaUnit(f,4.52,Y(4.52)+3.57)
  const l=10.78,y=Y(l)+3.61
  // One light above each pair of timber leaves. The black slot and
  // the divided centre pane sit at the back of the reveal.
  for(const j of [2,3,7,8]){
    const {centre:u,width:b,depth:d,height:h,colour:c}=plans[homes][5][j]
    const t=Y(u)+h-.274,z=.169-d
    bar(u,t,z,b-.131,.376,.059,0x272521)
    bar(u,t-.198,z,b-.092,.068,.079,c)
    for(const s of [-1,1])bar(u+b*.142*s,t,z+.042,.032,.386,.041,c)
  }
  box(l,y+.957,.071,2.106,1.94,.074,0x47413b)
  f.solid(l,y+1.922,.112,new T.CircleGeometry(1,23,0,Math.PI).scale(1.053,.863,1),0x4a443d)
  arc(f,l,y+1.922,.129,2.106,.865,.178,.269,ivory)
  for(const s of [-1,1])box(l+s*1.143,y+.956,.122,.175,1.933,.218,stone)
  for(const [v,b,d]of [[y,2.17,.62],[y+3.79,1.93,.61]]){
    if(v!==y)sash(f,l,v,1.24,2.19,white,'o')
    annaRail(f,l,v,b,white,d,true)
    for(let i=-2;i<=2;i++)f.solid(l+i*.398,v+.473,d+.018,new T.TorusGeometry(.146,.014,4,15).scale(1,1.88,1),0xc69a63)
  }
  // The arched recess contains the dark opened shutter. A rhombic
  // pattern and S scrolls fill the gold wash on the outer rail.
  for(let i=-2;i<=2;i++){
    const u=l+i*.416
    for(const s of [-1,1]){
      annaWire(f,[[u,y+.509,.691],[u+.151*s,y+.672,.691],[u+.163*s,y+.783,.691],
        [u+.041*s,y+.84,.691],[u+.027*s,y+.718,.691],[u+.101*s,y+.731,.691]],.014,0xdcb681,9)
      bar(u+s*.086,y+.279,.686,.016,.427,.017,0xb59653,-s*.412)
    }
  }
  bar(l-.421,y+.984,.175,.747,1.964,.089,0x35333b)
  for(let j=0;j<15;j++)bar(l-.421,y+.146+j*.119,.221,.631,.043,.047,0x56555b,0,.27)
  for(const t of [-.69,-.274,.455])flowers(f,l+t,y+.958,.505)
  washlines(f,l,y+1.13,2.51,[[.29,.54,.427,0x2c5d8b]])
  drain(f,12.51,-11.6,0xb4b3ae)
  const a=Y(14.46)
  eye(f,14.46,a+4.661)
  sash(f,14.46,a+6.94,1.36,2.328,slate,'l')
  sash(f,14.46,a+10.69,1.33,1.81,slate)
  for(const u of [17.07,19.04]){
    sash(f,u,a+3.143,1.195,u>18?2.552:1.875,slate,u>18?'o':'')
    sash(f,u,a+10.69,1.317,1.81,slate,'l')
  }
  gallery(f,18.101,a+6.83,3.26,slate,5,2.706,.884)
  ledge(f,18.101,a+9.644,3.56,1.021)
  for(const u of [16.81,19.392])consoleStone(f,u,a+6.621,.856)
  for(const u of [14.46,17.07,19.04])ledge(f,u,a+(u<15?9.562:u<18?5.282:5.963),1.823,.354)
  for(const u of [17.07,19.04]){
    const h=u<18?1.774:2.448
    // Grey frames have opaque timber louvres, including the opened leaf.
    for(const s of [-1,1]){
      if(u<18&&s===-1)continue
      const t=u<18?u+.94:u+.951*s
      bar(t,a+3.208+h/2,.26,.533,h,.064,slate)
      for(let k=1;k<20;k++)bar(t,a+3.208+h*k/20,.297,.461,.026,.032,0x535755,0,.33)
    }
  }
  const b=Y(22.76)+3.789
  sash(f,22.76,b,1.35,2.1,umber,'o')
  annaRail(f,22.76,b,2.661,white,.686,true)
  for(const t of [-1,1])consoleStone(f,22.76+t*1.036,b-.166,.636)
  cat(f,21.616,b+1.025,.678,true)
  cat(f,22.896,b+.015,.631,false)
  for(let j=0;j<3;j++){
    const v=b+3.71+j*3.436
    gallery(f,22.76,v,2.754,j===2?0x59321d:0x714326,4,2.483,.923)
    washlines(f,22.76,v+1.069,3.16,[])
  }
  annaUnit(f,24.54,b+.239)
  for(let j=0;j<12;j++)bar(24.183+j*.067,b+.519,.494,.037,.474,.035,0xc9cabc)
  for(const t of [.304,.759])bar(24.54,b+t,.509,.852,.043,.054,0xbbbbae)
  // Close-up details of 21 and 22. Door intercom, alarm and swan-neck lamp.
  const v21=Y(26.36)
  bar(27.192,v21+1.507,.171,.162,.419,.118,0x726c5f)
  for(let i=0;i<4;i++)bar(27.19,v21+1.391+i*.081,.236,.096,.032,.021,0xe0dac4)
  box(28.118,v21+3.496,.152,.349,.309,.219,0xd9d8cb)
  bar(28.11,v21+3.474,.269,.182,.081,.033,0x8e3737)
  annaWire(f,[[28.473,v21+2.847,.077],[28.473,v21+3.149,.184],[28.473,v21+3.089,.599],[28.473,v21+2.81,.776]],.034,iron,10)
  f.column(28.473,v21+2.765,.776,.063,.182,.131,0x556063,9)
  f.ball(28.473,v21+2.679,.776,.084,.077,.084,0xe7ded4)
  f.column(27.591,v21+.194,.476,.266,.179,.501,0xab603f)
  f.column(27.591,v21+.827,.476,.031,.049,.834,0x63503d)
  for(let j=0;j<8;j++)f.ball(27.591+.274*Math.sin(j*2.2),v21+1.047+.157*Math.cos(j*4),.476+.222*Math.cos(j*2.2),
    .234,.193,.236,[0x4a6342,0x5c7548,0x738060][j%3],6)
  f.w.block(...f.at(27.591,.476),.468,.462,f.yaw)
  for(const [n,u]of [[16,15.42],[19,23.79],[21,27.34],[22,30.87],[24,36.66]])number(f,n,u,Y(u)+1.916)
  const c=Y(26.36)+4.129
  annaGrate(f,26.36,c,1.125,1.731,1)
  for(let j=-3;j<=3;j++)annaWire(f,[[26.36+j*.163,c,.184],[26.36+j*.163,c+.395,.46],
    [26.36+j*.163,c+.829,.397],[26.36+j*.163,c+1.78,.242]],.017,0x835e3b,8)
  for(const t of [.379,.937,1.69])bar(26.36,c+t,t<.5?.458:t>1?.261:.389,1.136,.026,.024,oak)
  sash(f,26.36,c+3.98,1.04,1.849,mint)
  sash(f,26.36,c+7.481,1.04,1.814,mint,'o')
  const k=Y(29.95)+3.64
  gallery(f,29.95,k,2.351,oak,3,2.547,.792)
  gallery(f,29.95,k+3.613,2.49,mint,3,2.416,.857)
  annaGrate(f,32.67,Y(32.67)+2.81,.833,.526)
  for(const s of [-1,1])consoleStone(f,29.95+s*.898,k-.183,.749)
  const m=Y(35.59)
  annaGrate(f,35.59,m+3.717,.826,1.093)
  flowers(f,35.59,m+3.93,.29)
  annaGrate(f,35.59,m+7.14,1.025,1.794,1)
  const v=Y(38.62)+3.382
  sash(f,38.62,v,1.109,2.057,white)
  annaRail(f,38.62,v,1.739,slate,.568)
  washlines(f,38.62,v+1.34,2.317,[[-.683,.44,.568,white],[-.123,.555,1.023,0x4d41ad],[.456,.502,1.16,0x292483]])
  gallery(f,38.62,v+3.508,2.485,white,3,2.39,.711)
  for(const t of [-.733,0,.733])pots(f,38.62+t,v+4.2,.866,.493)
  for(const u of [42.5,46.94]){
    const h=Y(u)+3.651
    sash(f,u,h,1.31,2.039,green,'o')
    metal(f,u,h,2.03,iron,.59)
    sash(f,u,h+3.348,1.25,1.86,green,'l')
  }
  washlines(f,46.94,Y(46.94)+4.87,2.92,[[.31,.566,1.039,white]])
  // The run of drying rails at the far doors and the small black lamp
  // appearing on the terminal wall are visible against the sky.
  annaWire(f,[[47.031,Y(47.031)+3.61,.057],[47.031,Y(47.031)+3.85,.355],[47.031,Y(47.031)+3.899,1.251]],.028,0x626164,7)
  box(47.031,Y(47.031)+3.914,1.363,.162,.103,.543,0xb3b0a5)
  for(const [u,h]of [[8.11,-6.43],[20.46,-11.6],[28.17,-13.26],[44.53,-18.45]])drain(f,u,h)
  for(const [u,v,h]of [[.06,12.44,3.547],[12.49,23.2,6.309],[24.49,40.1,6.325],[39.4,50.1,4.28]]){
    const a=Y(u)+h,b=Y(v)+h
    annaWire(f,[[u,a,.013],[u+.096,a,.208],[u+1.44,a-.065,.198],
      [(u+v)/2,(a+b)*.5-.39,.167],[v-.134,b,.194],[v,b,.013]],.022,iron,17)
    for(const [t,h]of [[u,a],[v,b]])bar(t,h,.055,.097,.144,.095,0x55534e)
  }
}

// Former Valletta abattoir. The new doors are flat painted leaves and
// rectangular vents. Keep the colour up the reveal, without moulded panels.
function studioDoor(f,{centre:x,width:b,depth:d,height:h,colour:c}){
  const y=f.grade(x),z=.061-d
  f.box(x,y+.043,-d*.5,b+.018,.099,d+.091,'paving')
  f.box(x,y-.111,.059,b+.041,.231,.142,stone)
  f.box(x,y+h*.5,z-.028,b,h,.052,iron)
  for(const s of [-1,1]){
    const u=x+s*b*.247
    f.bar(u,y+h*.5+.049,z+.02,b*.49,h-.129,.049,c)
    f.bar(x+s*(b/2-.024),y+h*.5,z+.063,.051,h,.066,c)
    f.ball(x+s*.108,y+1.152,z+.071,.031,.034,.028,0xc9b490,6)
    for(const t of [.255,h*.527,h-.28])
      f.bar(x+s*(b/2-.062),y+t,z+.071,.057,.108,.016,0x949892)
  }
  f.bar(x,y+h-.033,z+.055,b,.071,.063,c)
  f.box(x,y+h+.093,.05,b+.198,.188,.13,ivory)
}
function planter(f,x){
  const y=f.grade(x)+.03
  f.box(x,y+.087,.413,1.193,.488,.628,0x97744f)
  for(let j=0;j<3;j++)f.bar(x,y+.041+j*.121,.734,1.211,.113,.039,j===1?0xcaa66c:0xd9bc87)
  for(const s of [-1,1])f.bar(x+s*.551,y+.168,.754,.049,.378,.044,0xb78d51)
  f.bar(x,y+.345,.417,1.062,.061,.573,0x483627)
  for(const s of [-1,1])for(let j=0;j<3;j++)
    f.bar(x+s*.601,y+.044+.122*j,.416,.043,.112,.668,0xc9a977)
  for(const s of [-1,1]){
    f.column(x+s*.256,y+.613,.386,.045,.177,.583,0x334b2b,8)
    for(let i=0;i<5;i++)f.ball(x+s*.256+.097*Math.cos(i*2.4),y+.509+.061*i,.386+.097*Math.sin(i*2.4),
      .088,.136,.095,i%2?0x364f2a:0x60713b,5)
    f.ball(x+s*.256,y+.542,.386,.174,.203,.177,0x425935,6)
  }
  f.w.block(...f.at(x,.42),1.197,.66,f.yaw)
}
function garden(f){
  const y=-17.47
  // Reproject just the northern planted strip. The covered court between
  // the two plots, concrete paths and trees have their own relief.
  const top={solid:(u,h,d,g,mat)=>f.solid(u,h,d,g.rotateX(-Math.PI/2),mat)}
  surface(top,['bp-garden',490,730,[393,216,104,556,20,486,310,143]],19.52,y+.032-3.07,-3.45,37.07,6.14)
  f.box(22.77,y-.184,.24,43.97,.343,1.177,ivory)
  f.box(22.77,y-.358,.25,43.98,.067,1.169,0xa79e8e)
  for(let j=0;j<135;j++)f.bar(1+j*.323,y+.456,.593,.012,.917,.015,0x4e5755)
  for(const h of [.11,.411,.742,.911])f.bar(22.664,y+h,.591,43.43,.023,.021,0x465150)
  for(let j=0;j<=27;j++){
    const x=1.24+j*1.584
    f.bar(x,y+.467,.568,.037,.968,.04,0x50514d)
    if([4,5,11,16,17,23,24,26].includes(j))continue
    const h=.66+.419*Math.sin(j*4.647)
    for(let k=0;k<3;k++)f.ball(x-.314+k*.412,y+h/2,-.278-.15*(k%2),
      .41+k*.04,h*.683,.493,[0x536b43,0x41592f,0x687943][(j+k)%3],6)
  }
  for(const [x,d,h]of [[3.14,-1.97,2.71],[10.72,-1.32,2.09],[26.41,-2.42,2.44],[34.5,-1.21,2.12]]){
    f.column(x,y+.635,d,.048,.109,1.35,0x5c4633)
    for(let j=0;j<5;j++)f.ball(x+Math.sin(j*2.51)*.49,y+h-.69+.247*Math.cos(j*2.4),d+.52*Math.cos(j*2.51),
      .62,.678,.64,[0x526c39,0x748448,0x395433][j%3],7)
  }
  f.box(5.17,y+.704,-5.021,7.574,1.397,2.782,0xe6e5d9)
  f.box(5.17,y+1.453,-5.021,7.761,.121,2.961,0xe9e8dd)
  for(let j=0;j<10;j++)f.bar(5.17,y+1.542,-6.247+j*.265,7.801,.08,.061,0xc7c5b8)
}
function workshops(f,edge){
  if(edge===3){
    const apertures=[[3.38,white],[7.02,blue],[11,blue],[15,lagoon],[19.34,blue],[23.72,lagoon],
      [27.92,lagoon],[31.64,red],[35.73,red],[39.46,yellow],[43.26,yellow]]
    // Glimpses of the restored upper leaves behind a tall screen wall.
    const walkway=-21.879
    f.box(f.L/2,walkway+.448,.124,f.L,.979,.265,stone)
    f.box(f.L/2,walkway+.985,.126,f.L,.101,.361,ivory)
    f.bar(f.L/2,walkway+.913,.247,f.L,.041,.068,0x9e8661)
    for(const [i,[x,c]] of apertures.entries()){
      const y=walkway+.136
      f.bar(x,y+1.02,.032,1.396,2.067,.045,0x504835)
      for(const s of [-1,1]){
        const u=x+s*.337
        f.bar(u,y+1.02,.069,.659,2.02,.044,c)
        f.bar(u,y+1.04,.099,.536,1.858,.026,0x544c3c)
        for(let j=0;j<18;j++)f.bar(u,y+.198+j*.098,.122,.546,.081,.049,c,0,.271)
      }
      annaGrate(f,x+(i%3===1?.811:.03),-18.912,.391,.493)
    }
    annaGrate(f,39.45,f.grade(39.45)+.867,1.189,1.819)
    for(let i=0;i<7;i++)f.bar(39.45,f.grade(39.45)+1.083+i*.23,.13,1.13,.037,.047,0x3d5258)
    for(const x of [4.97,17.352,25.77,33.642,41.48]){
      const a=f.grade(x)+2.807
      f.box(x,a,.172,.302,.126,.177,0x646763)
      f.bar(x,a-.063,.171,.274,.029,.151,0xf6ecce)
    }
    for(const x of [29.834,33.527,37.72,40.98])planter(f,x)
    garden(f)
  }else if(edge===2){
    for(const x of [1.636,5.531]){
      annaGrate(f,x,-24.11,1.016,1.674)
      sash(f,x,-20.922,1.186,1.872,blue,'l')
    }
    drain(f,6.91,-17.47,0x8a8983)
  }else{
    const x=edge===4?1.642:3.27,y=f.grade(x)+2.693
    f.box(x,y-1.367,.047,1.787,2.743,.097,ivory)
    f.solid(x,y,.101,new T.CircleGeometry(.884,18,0,Math.PI),ivory)
    arc(f,x,y,.105,1.744,.862,.21,.163,stone)
    for(const s of [-1,1])f.box(x+s*.99,y-1.381,.067,.217,2.768,.148,stone)
    if(edge===4){
      annaGrate(f,4.341,y-1.797,1.166,1.449)
      drain(f,5.783,-17.47,0x92816c)
    }
    f.box(f.L/2,-17.62,.119,f.L,.302,.543,ivory)
  }
}
function backWall(f){
  // The high, fairly blank back of the adjoining block terminates the view.
  for(let j=0;j<9;j++)f.box(4.117,-27.946+j*.498,.036,8.086,.491,.068,'dark')
  for(const x of [1.37,3.138]){
    for(const y of [-25.108,-21.486,-17.96,-14.769]){
      const h=y>-16?1.465:.966
      f.box(x,y+h/2,.082,1.133,h,.049,0x252422)
      for(const s of [-1,1])f.bar(x+s*.207,y+h/2,.119,.039,h,.044,0x383830)
      f.box(x,y-.04,.081,1.332,.097,.206,ivory)
    }
  }
  drain(f,4.662,-9.65,0x633824)
  for(const x of [6.76,9.284]){
    annaGrate(f,x,-17.18,1.242,2.679)
    annaGrate(f,x,-22.908,1.019,1.527)
  }
  annaWire(f,[[.04,-21.791,.144],[3.54,-22.231,.128],[6.045,-22.893,.189],[10.79,-22.725,.119]],.033,iron,17)
}

// West Street, projected from the position and bearing of Valletta VLT 23.
// Three shallow blind lunettes over a single, long, cast-iron balcony.
const westPhoto=quad=>['bp-arches',880,880,quad]
function porch(f,cut,i){
  const {centre:x,width:w,height:h,depth:d,rise:r}=cut
  const y=f.grade(x),v=y+h-r,c=i===0?ivory:stone
  const shape=new T.Shape()
  shape.moveTo(-w/2,r)
  for(let j=0;j<=24;j++)shape.lineTo(-w/2*Math.cos(j*Math.PI/24),r*Math.sin(j*Math.PI/24))
  shape.lineTo(w/2,r);shape.closePath()
  f.solid(x,v,-d,new T.ExtrudeGeometry(shape,{depth:d+.062,bevelEnabled:false}),c)
  f.box(x,y+.031,-d*.5,w,.073,d+.074,'paving')
  f.box(x,y-.137,.045,w+.046,.283,.131,stone)
  f.box(x,y+h*.5,-d+.039,w,h,.074,i===0?0xaf986f:i===1?0x806b4e:0x322b24)
  arc(f,x,v,.068,w,r,.123,.135,c)
  for(const s of [-1,1]){
    f.box(x+s*(w/2+.115),(y+v)/2,.11,.218,v-y,.241,c)
    f.box(x+s*(w/2-.041),(y+v)/2,-d*.5,.082,v-y,d-.011,c)
  }
  if(i===0){
    f.box(x+.232,y+1.647,-d+.121,1.77,3.288,.084,ivory)
    f.bar(x+.232,y+1.508,-d+.177,1.446,2.94,.044,0x1e332d)
    for(let j=-5;j<=5;j++)f.bar(x+.232+j*.124,y+1.492,-d+.208,.017,2.894,.024,0x16271f)
    for(const s of [-1,1]){
      f.ball(x+.232+s*.114,y+1.129,-d+.261,.053,.051,.048,0xba9557)
      f.bar(x+.232+s*.611,y+1.495,-d+.241,.072,2.914,.043,green)
    }
    f.bar(x-.178,y+1.493,-d+.251,.219,.058,.025,0xb39359)
    surface(f,westPhoto([191,815,203,814,203,824,191,825]),x+w/2+.177,v-.021,.36,.19,.14)
  }else if(i===1){
    f.box(x-.091,y+1.389,-d+.149,2.56,2.707,.112,0x174637)
    for(const j of [-1,0,1])f.bar(x-.091+j*1.205,y+1.38,-d+.217,.059,2.702,.066,0x103a2a)
    for(const j of [.22,1.88,2.665])f.bar(x-.091,y+j,-d+.231,2.46,.053,.058,0x123421)
    surface(f,westPhoto([361,806,376,806,376,830,361,830]),x-.792,y+2.095,-d+.219,.191,.313)
    surface(f,westPhoto([389,831,411,831,411,847,389,847]),x-.32,y+1.926,-d+.224,.252,.181)
    f.box(x,v+r-.232,-d+.383,.186,.117,.197,0xc4b9a3)
    for(const [u,h,b,t,quad]of [[2.275,1.947,.64,.471,[607,810,655,809,657,847,608,846]],
      [2.235,1.471,.427,.412,[600,851,627,851,629,878,601,878]]]){
      f.box(x+u,y+h,.39,b+.026,t+.029,.059,0x7c6849)
      surface(f,westPhoto(quad),x+u,y+h-t/2,.421,b,t)
    }
  }else{
    f.box(x,y+1.584,-d+.109,2.287,3.139,.064,0x181b19)
    for(const s of [-1,1])f.bar(x+s*.908,y+1.457,-d+.187,.047,2.914,.076,0x2b2d25)
  }
}
function arcade(f){
  const x=45.85,y=-17.24,b=12.188
  const facade=westPhoto([36,201,834,194,839,551,33,557])
  surface(f,facade,x,y+.018,.035,b,5.356)
  f.box(x,y+5.636,.119,b,.623,.26,stone)
  crown(f,x-b/2,x+b/2,y+6.65,.379)
  const cuts=plans[homes][3].slice(7,10)
  for(const [i,cut]of cuts.entries()){
    porch(f,cut,i)
    const a=cut.centre,w=cut.width,mid=f.grade(a)+cut.height-cut.rise
    const h=i===1?3.657:2.803
    arc(f,a,mid,.148,w+.192,cut.rise+.079,.212,.307,i===0?ivory:stone)
    for(let t=1;t<12;t++){
      const angle=t*Math.PI/12
      f.bar(a+(w/2+.2)*Math.cos(angle),mid+(cut.rise+.179)*Math.sin(angle),.303,.203,.013,.015,0x978368,angle)
    }
    for(const s of [-1,1]){
      f.box(a+s*(w/2+.167),mid-.032,.179,.471,.243,.352,ivory)
      f.box(a+s*(w/2+.167),mid-.217,.142,.394,.102,.265,stone)
    }
    arc(f,a,y+3.54,.097,h,1.138,.114,.146,stone)
    f.box(a,y+3.563,.104,h+.17,.131,.179,ivory)
    const shutters=westPhoto([[111,383,201,382,191,543,103,543],[392,382,481,382,481,546,392,546],[673,375,761,375,773,541,683,541]][i])
    f.box(a,y+1.358,.084,1.443,2.721,.103,0x1f2b1f)
    surface(f,shutters,a,y+.013,.143,1.357,2.682)
    for(const s of [-1,1]){
      f.bar(a+s*.696,y+1.38,.157,.072,2.73,.063,0x2b3529)
      f.box(a+s*.839,y+1.477,.097,.159,2.923,.215,ivory)
      f.box(a+s*.91,y+2.894,.151,.28,.423,.246,stone)
      annaWire(f,[[a+s*.886,y+2.676,.221],[a+s*.907,y+2.82,.45],[a+s*.973,y+2.569,.736]],.014,iron,7)
    }
    f.bar(a,y+1.41,.166,.04,2.814,.064,iron)
    f.bar(a,y+2.076,.16,1.359,.051,.045,iron)
    ledge(f,a,y+3.212,2.133,.316)
  }
  for(const u of [x-5.806,x-2.286,x+2.286,x+5.806]){
    f.box(u,y+2.573,.139,.532,5.188,.286,stone)
    for(const [h,w,d]of [[5,.654,.33],[5.096,.736,.384],[5.183,.802,.42]])f.box(u,y+h,.171,w,.093,d,ivory)
  }
  annaRail(f,x,y,b,iron,.954)
  f.box(x,y-.149,.513,b+.143,.138,1.086,ivory)
  for(let j=-4;j<=4;j++){
    const a=x+j*1.374
    f.box(a,y-.359,.434,.716,.241,.931,stone)
    f.box(a,y-.569,.381,.403,.294,.719,ivory)
    f.box(a,y-.811,.238,.322,.242,.473,stone)
    surface(f,westPhoto(j===0?[416,593,447,593,447,624,416,624]:[221,595,244,595,244,620,221,620]),a,y-.744,.75,.412,.35)
    f.ball(a,y-.853,.51,.145,.118,.084,0xb6926d)
  }
  f.box(x,y-1.218,.085,b,.131,.201,stone)
}
function west(f){
  arcade(f)
  // East end meets the sober return of Palazzo Carneiro. The boundary
  // between the larger houses and smaller service windows follows the DSM.
  for(const [a,b,y]of [[0,8.082,-20.98],[8.082,24.25,-20.872],[24.25,39.65,-19.443],[52.08,68.694,-16.923]])
    ledge(f,(a+b)/2,y-.224,b-a,.236)
  for(const [x,c,h,count,kind]of [
    [1.72,green,-20.39,2,0],[5.64,green,-20.39,2,0],
    [9.73,umber,-20.65,2,1],[13.62,slate,-20.65,2,0],[17.03,green,-20.65,2,0],
    [21.5,slate,-20.65,2,2],[26.07,green,-19.264,3,1],[30.61,green,-19.264,3,2],
    [34.19,white,-19.264,3,0],[37.47,white,-19.264,3,1],[54.91,slate,-16.681,2,2],
    [57.91,slate,-16.681,2,0],[61.23,green,-16.681,2,1],[65.98,umber,-16.681,2,0]]){
    const dh=x<8?4.118:x<24?2.928:x<40?3.096:3.654
    for(let i=0;i<count;i++){
      const v=h+i*dh
      if(!i&&kind===2)gallery(f,x,v,2.58,c,4,2.356)
      else{
        const high=x<8
        sash(f,x,v+.161,high?1.536:1.237,high?2.619:1.973,c,(x+i)%3<1.5?'l':'')
        if(high)ledge(f,x,v+3.18,2.153,.322)
        if(kind===1&&!i)metal(f,x,v,2.269,iron,.617,x<30)
      }
    }
  }
  for(const u of [1.108,5.907,13.507,19.344,28.117,33.717,35.715,57.911,63.794])
    annaGrate(f,u,f.grade(u)+1.093,u<7?1.316:1.041,u<7?2.128:1.457,u<7?1:0)
  for(const [u,z]of [[7.85,-10.42],[24.05,-14.46],[38.996,-9.54],[52.76,-7.42],[63.423,-7.42]])drain(f,u,z)
  for(const x of [12.67,33.243,57.162])annaUnit(f,x,f.grade(x)+3.804)
}
function christopher(f){
  // The small barred opening over a recessed fanlight and the adjacent
  // brown single case mark the start of VAL 692, looking towards the steps.
  const Y=f.grade
  sash(f,1.479,Y(1.479)+1.281,1.283,2.19,green,'l')
  const a=Y(5.29)
  annaGrate(f,5.29,a+3.699,1.049,.845)
  ledge(f,5.29,a+3.478,1.594,.344)
  ledge(f,5.29,a+4.844,1.564,.247)
  sash(f,5.29,a+6.291,.969,1.551,umber)
  for(const x of [8.33,10.471,12.679])sash(f,x,-16.66,1.262,2.184,0x362b24,'l')
  gallery(f,10.47,-13.276,2.824,0x512c20,4,2.583,.881)
  for(const x of [1.459,5.237,8.494,11.661])sash(f,x,-10.217,1.311,1.795,slate)
  for(const x of [15.643,20.027]){
    for(const y of [-17.78,-14.394])gallery(f,x,y,2.946,0xceb681,4,2.415,.838)
    sash(f,x,-10.794,1.362,2.32,umber,'o')
  }
  annaRail(f,17.875,-10.863,8.816,iron,.984)
  for(let i=0;i<8;i++){
    const x=14.033+i*1.093
    f.box(x,-11.142,.478,.449,.282,.817,ivory)
    f.box(x,-11.422,.323,.278,.297,.631,stone)
  }
  washlines(f,15.58,-16.48,3.16,[[-.52,.762,.938,0xd2c470],[.578,.873,1.166,white]])
  for(const [x,c]of [[24.156,birch],[27.474,mint],[30.69,umber],[34.088,green]]){
    const y=x<29?-18.711:-19.219
    for(let j=0;j<3;j++){
      const h=y+j*3.599
      if((j===0&&x<26)||(x>33&&j===1))gallery(f,x,h,2.52,c,4,2.43)
      else{
        sash(f,x,h+.217,1.216,2.077,c,j===1?'o':'l')
        if(!j)metal(f,x,h,2.248,iron,.577)
      }
    }
  }
  for(const x of [7.148,13.337,22.539,32.191])drain(f,x,x<12?-7.42:-6.43)
}
export function bavariaApproach(w,face,id,edge,bays,piece){
  const row=bavariaApproachCuts(id,edge)
  if(!row)return false
  const f=annaFrame(w,face)
  for(const cut of row){
    if(id===homes&&edge===3&&cut.centre>40&&cut.centre<52)continue
    if(id===works)studioDoor(f,cut)
    else annaDoor(f,cut,cut.colour,cut.rise)
  }
  if(id===works)workshops(f,edge)
  else{
    coping(f,bays)
    if(id===end){
      annaGrate(f,2.38,-27.543,.893,1.194)
      annaGrate(f,2.38,-23.84,1.019,1.589)
      drain(f,.472,-20.26)
    }else if(edge===0)backWall(f)
    else if(edge===3)west(f)
    else if(edge===4)christopher(f)
    else lane(f)
  }
  f.finish()
  return true
}
