import * as T from 'three'
import {curtainLine} from './fossaGrade.js'
import {roadHeight} from './route.js'
import {annaFrame,annaDoor,annaGrate,annaRail,annaWire,annaPipe,annaUnit} from './annaStreet.js'
import {arc,crown} from './merchantsStone.js'
import {surface,glass} from './storefront.js'

// Triq l-Isptar down to St Joseph Street and the two blocks on the far
// side. Coordinates run along each actual footprint, including the kink
// on the north side of Triq San Ġużepp. See planning/hospital-north.md.
const uphill=261426847,store=261426829,flats=261426804,houses=20163626,decks=1473534908
const stone='stone',pale='light',old='dark',iron=0x31302a,walnut=0x654233
const sage=0x8b9582,leaf=0x38614b,teal=0x365455,ox=0x75443c,linen=0xdcd6be
const bone=0xede5ce,biscuit=0xd1b581,umber=0x88674d,grey=0x646968,night=0x2b3538
const S=[-1,1],pairs=new Map()
// Each axis is a centre on the wall, followed by the entrance type,
// shutter colour and sequence of upper openings, starting on the piano nobile.
// c = closed gallery, i = iron balcony, l = louvres, j = Juliet rail.
function street(id,e,row){pairs.set(id+'-'+e,row)}
street(uphill,1,[
  [2.23,0,umber,'llw'],[5.52,1,walnut,'ici'],[8.98,0,teal,'lww'],
  [12.35,2,sage,'cil'],[16.19,0,linen,'clc'],[19.38,1,leaf,'wiiw'],
  [22.99,0,umber,'lwwl'],[26.39,3,leaf,'cciil'],[30.13,0,linen,'wlwl'],
  [33.62,2,teal,'iccil'],[36.11,0,umber,'wlww']
])
street(store,3,[
  [2.52,1,grey,'cil'],[6.36,0,walnut,'wlw'],[9.62,2,linen,'ci'],
  [13.33,0,leaf,'jl'],[17.91,1,biscuit,'cicw']
]) // The four bays beyond this point are the separate Central Store return.
street(uphill,2,[
  [2.52,2,leaf,'wlw'],[6.17,0,teal,'ciicw'],[9.77,1,walnut,'lwlw'],
  [13.22,0,linen,'ccil'],[16.98,1,teal,'wlil'],[20.06,0,umber,'icil'],
  [24.02,3,walnut,'jijw'],[27.97,0,ox,'wiwl'],[31.52,1,teal,'clc'],
  [35.86,0,sage,'lwi'],[39.16,2,walnut,'icci'],[42.58,0,linen,'lliw'],[45.62,1,leaf,'cli']
])
street(store,2,[
  [2.41,0,leaf,'ilwi'],[6.03,1,walnut,'wliw'],[9.73,0,biscuit,'ciic'],
  [13.62,3,ox,'jijw'],[17.31,0,leaf,'ilcl'],[20.86,1,grey,'wliw'],
  [24.52,0,linen,'liil'],[27.52,2,walnut,'cic'],[31.26,0,linen,'llw'],
  [34.55,1,teal,'clw'],[38.47,0,grey,'iww'],[42.22,1,ox,'ici'],[45.43,0,leaf,'llw']
])
street(houses,4,[
  [2.26,0,linen,'clc'],[5.22,1,leaf,'cci'],[8.94,0,biscuit,'wlw'],
  [12.04,2,walnut,'cici'],[15.33,0,leaf,'ccil'],[18.63,1,umber,'liwl'],[21.65,0,teal,'icl']
])
street(houses,5,[[2.24,0,sage,'iw'],[6.5,1,leaf,'cicw'],[10.5,0,linen,'wil']])
street(houses,6,[
  [2.21,0,linen,'iil'],[5.28,1,teal,'lliw'],[8.43,0,umber,'iiiw'],
  [11.89,2,linen,'jjjw'],[15.54,0,leaf,'ciiw'],[18.91,1,walnut,'llw'],[21.45,0,teal,'cil']
])
const entrances=new Map()
const doorSizes=[[0],[1.198,.467,2.608],[1.493,.584,3.089],[1.853,.635,3.173]]
for(const [key,row] of pairs)entrances.set(key,row.filter(a=>a[1]).map(([centre,t])=>{
  const [width,depth,height]=doorSizes[t]
  return {centre,width,depth,height}
}))
for(const e of [0,6])entrances.set(decks+'-'+e,(e?[5.85,18.09]:[5.96,17.98]).map(centre=>({centre,width:1.502,height:2.611,depth:.621})))
for(const e of [0,2,3]){
  const L=e===0?50.255:50.563
  entrances.set(flats+'-'+e,e===3?[]:[0,1,2,3].map(i=>({centre:L*(.107+i*.262),width:1.527,height:2.81,depth:.701})))
}
export function hospitalNorthCuts(id,edge){return entrances.get(id+'-'+edge)}
export function hospitalNorth(w,face,id,edge,bays,piece){
  const cuts=hospitalNorthCuts(id,edge)
  if(!cuts)return false
  const f=annaFrame(w,face)
  if(id===flats)curtain(f,edge,bays,cuts)
  else if(id===decks)deckHouse(f,edge,bays,cuts)
  else rowHouses(f,id,edge,bays,cuts)
  f.finish()
  return true
}

const joseph=quad=>['hn-joseph',622,830,quad]
const silver=joseph([303,65,533,65,543,579,317,579])
const panel=['an-joseph',651,868,[264,539,544,532,575,641,249,647]]
const panes=[
  ['oh-street',675,900,[487,440,505,432,505,470,487,480]],
  ['fn-curtain',1240,824,[1017,406,1044,406,1044,454,1017,454]],
  ['fn-flats',1240,827,[490,309,510,309,510,327,490,327]],
  ['oh-street',675,900,[119,286,145,292,146,361,119,359]],
  ['fn-flats',1240,827,[773,308,791,308,791,328,773,328]]
]
// On the French Curtain side there are six stacks. Each projecting
// front gets its own window, shutters and panel grain in the 2017 frame.
// Entries run from the bridges upwards and from left to right in the photo.
const cases=[
  [264,474,328,475,324,522,258,522],[370,474,431,474,429,523,366,523],
  [546,477,605,477,605,525,545,524],[657,477,717,477,717,525,657,525],
  [842,478,904,478,906,527,845,527],[941,479,1001,480,1006,527,945,527],
  [272,403,335,404,330,452,267,452],[376,404,436,404,433,452,373,452],
  [549,406,606,406,605,454,547,454],[657,406,716,406,716,454,657,454],
  [840,408,897,408,900,455,842,455],[935,408,994,408,998,456,939,456],
  [279,334,340,334,337,381,275,381],[383,336,441,336,439,382,379,382],
  [552,337,608,337,607,384,550,384],[657,337,714,337,714,384,657,384],
  [836,338,892,338,895,385,838,385],[928,338,985,339,989,386,932,385],
  [290,269,345,269,342,313,285,313],[390,269,445,269,442,314,387,314],
  [555,270,610,270,609,314,554,314],[657,271,713,271,713,315,657,315],
  [833,271,888,271,890,315,835,315],[922,272,979,273,982,317,925,316]
].map(q=>['fn-flats',1240,827,q])

// NICPMI 00544. The photographed sculpture sits on the diagonal between
// two streets. Its illuminated relief and the incised leaves belong on
// the arched surface only, with a separate fluted taper below the ledge.
function shrine(f){
  const [x,z]=f.at(f.L),w=f.w,y=f.grade(f.L)+2.981,a=f.yaw+Math.PI/4
  const point=(u,d)=>[x+u*Math.cos(a)+d*Math.sin(a),z-u*Math.sin(a)+d*Math.cos(a)]
  const box=(u,h,d,b,v,t,c)=>{const [X,Z]=point(u,d);w.box(X,h,Z,b,v,t,c,a)}
  const solid=(u,h,d,g,m)=>{const [X,Z]=point(u,d);w.mesh(g,m,X,h,Z,a)}
  const face={solid,box},blue=0x778eae,lightBlue=0x9daec3
  // A splayed stone backing meets both walls without cutting the outline.
  for(let i=0;i<7;i++)box(0,y+1.039,-.508+i*.091,1.195,2.08,.093,stone)
  solid(0,y+2.065,-.548,new T.CylinderGeometry(.596,.596,.659,28,1,false,-Math.PI/2,Math.PI)
    .rotateX(-Math.PI/2).translate(0,0,.329),pale)
  for(const s of S)box(s*.563,y+1.032,.082,.104,2.077,.159,pale)
  arc(face,0,y+2.054,.106,1.025,.542,.105,.164,pale,25)
  const hill=(s,t,u,v,b,h)=>Math.exp(-(((s-u)/b)**2+((t-v)/h)**2))
  surface(face,silver,0,y,.163,1.136,2.607,(s,t)=>
    .155*hill(s,t,.411,.435,.197,.346)+.106*hill(s,t,.393,.737,.125,.109)
    +.131*hill(s,t,.59,.672,.118,.151)+.058*hill(s,t,.39,.103,.223,.093),.537)
  const shaft=(v,top,bottom,h,m)=>w.cyl(x,y+v,z,top,bottom,h,m,32)
  shaft(-.051,.646,.628,.115,lightBlue)
  shaft(-.152,.599,.591,.1,blue)
  shaft(-.231,.617,.54,.081,lightBlue)
  shaft(-.556,.553,.112,.604,blue)
  for(let i=-5;i<=5;i++){
    const angle=a+i*.287
    const g=new T.CylinderGeometry(.047,.013,.733,6).rotateX(.598)
    w.mesh(g,lightBlue,x+Math.sin(angle)*.348,y-.553,z+Math.cos(angle)*.348,angle)
  }
  w.ball(x,y-.901,z,.164,.171,.164,blue,10)
  shaft(-1.062,.101,.009,.204,lightBlue)
  // Wire mounting and the small projecting fixing above the point.
  box(0,y+2.726,.092,.069,.214,.123,linen)
  f.box(f.L-.654,y-.092,.079,1.315,.141,.183,blue)
  f.box(f.L-.654,y+.001,.118,1.32,.049,.246,lightBlue)
}

function opening(f,x,y,b,h,c,slats=false,grate=false,photo=false){
  const {bar,box}=f
  box(x,y+h/2,.064,b+.149,h+.129,.087,0x514a41)
  bar(x,y+h/2,.117,b,h,.045,c)
  const n=Math.round(Math.abs(x*8+y))
  if(slats){
    for(const s of S){
      const u=x+s*b*.241
      bar(u,y+h/2,.152,.437*b,h-.11,.059,c)
      for(let j=1;j<17;j++)bar(u,y+j*h/17,.185,b*.381,.049,.051,c,0,.4)
    }
  }else{
    if(photo){surface(f,panes[(n+Math.floor(x))%panes.length],x,y+.069,.146,b-.113,h-.138);glass(f.w,f,x,y+.069,.153,b-.113,h-.138)}
    else bar(x,y+h/2,.148,b-.116,h-.128,.031,[0x404747,0x535653,0x373936,0x756e5c,0x252d31][n%5])
    if(n%4===0&&!photo)bar(x+b*.204,y+h*.555,.165,b*.29,h*.731,.015,0xb5ad96)
  }
  bar(x,y+h/2,.192,.057,h,.05,c)
  bar(x,y+h*.683,.196,b,.039,.051,c)
  if(!slats)bar(x,y+h*.352,.196,b,.039,.051,c)
  for(const s of S)bar(x+s*(b+.165)/2,y+h/2,.079,.101,h+.147,.113,0xdacaac)
  box(x,y-.085,.128,b+.351,.144,.252,pale)
  box(x,y+h+.103,.096,b+.314,.154,.189,stone)
  if(grate){
    for(let j=-2;j<=2;j++)bar(x+j*b*.174,y+h/2,.239,.022,h+.028,.029,iron)
    for(const v of [.164,.82])bar(x,y+h*v,.246,b+.145,.027,.026,iron)
  }
}

function supports(f,x,y,b,d,c=stone){
  for(const s of S){
    const a=x+s*(b*.5-.232)
    f.box(a,y-.282,d*.403,.211,.207,d*.792,c)
    f.box(a,y-.437,d*.238,.184,.215,d*.436,c)
    f.box(a,y-.601,.092,.172,.164,.176,c)
    f.box(a,y-.413,d*.393,.173,.119,d*.691,c,0,-.638)
  }
}
function gallery(f,x,y,b,h,c,n=4,k=-1){
  const d=k<0?.777:.977,{bar,box}=f,bt=b/n
  supports(f,x,y,b,d,k<0?stone:pale)
  box(x,y-.104,d*.5,b+.136,.209,d+.118,stone)
  box(x,y-.011,d*.5,b+.21,.061,d+.187,pale)
  box(x,y+h*.5,d*.5,b,h,d,c)
  for(const s of S){
    const u=x+s*b*.499
    bar(u,y+h*.592,d*.49,.055,h*.522,d*.784,night)
    for(const ht of [.726,h*.75,h-.142])bar(u,y+ht,d*.5,.121,.063,d,c)
    for(const dt of [.129,d*.488,d-.093])bar(u,y+h*.532,dt,.105,h*.919,.059,c)
  }
  if(k>=0)surface(f,cases[k%cases.length],x,y+.077,d+.032,b-.079,h-.176)
  for(let j=0;j<n;j++){
    const u=x+(j+.5-n*.5)*bt
    if(k<0){
      bar(u,y+h*.585,d+.038,bt-.048,h*.589,.087,j%3?0x525853:0x7c776b)
      const frame=Math.abs(Math.round(x)+j+Math.round(y))%5
      if(j%3!==2)surface(f,panes[frame],u,y+.749,d+.084,bt-.046,h-.891)
      if(frame===3&&j===0){
        // One lower sash slides up behind the transom.
        bar(u,y+1.038,d+.094,bt-.062,.557,.013,0x262931)
        bar(u,y+1.315,d+.122,bt,.063,.058,c)
      }
      if(j%3===2)bar(u,y+h*.567,d+.087,bt-.061,h*.513,.019,0xb1a896)
      for(const s of S)bar(u+s*bt*.367,y+.371,d+.066,.037,.448,.047,c)
      for(const h of [.151,.581])bar(u,y+h,d+.068,bt*.748,.038,.048,c)
    }
    if(k>=0||j===0)glass(f.w,f,u,y+.733,d+.106,bt-.073,h-.899)

  }
  // Above the water rail four opening lights line up with the head.
  // Below it the timber apron is a long board between two short ones.
  const sill=k<0?0:.783
  for(let i=0;i<=n;i++)bar(x+(i-n/2)*bt,y+(h+sill)/2,d+.093,i%n?.052:.092,h-sill,.084,c)
  if(k>=0){
    for(const s of S){
      for(const p of [.255,.484])bar(x+s*b*p,y+.396,d+.067,.042,.654,.061,c)
    }
    for(let j=0;j<17;j++)bar(x+(j-8)*.164,y+h+.136,d*.523,.057,.042,d+.457,0x958569,0,.089)
  }
  for(const height of [.06,.69,h*.765,h-.091])bar(x,y+height,d+.096,b+.107,.073,.123,c)
  box(x,y+h-.026,d*.5,b+.202,.142,d+.319,c)
  box(x,y+h+.071,d*.5,b+.289,.051,d+.357,k<0?grey:umber)
}

function washing(f,x,y,d,b,col){
  annaWire(f,[[x-b*.5,y,d-.176],[x-b*.217,y-.068,d],[x+.3*b,y-.058,d],[x+.5*b,y,d-.176]],.008)
  for(let i=0;i<3;i++){
    const u=x+(i-1)*b*.251,h=i===1?.826:.661
    f.bar(u,y-h*.5-.026,d+.008,b*.227,h,.037,[col,0xe0d8c6,0x748395][i],.033*(i-1),-.053)
    for(const s of S)f.bar(u+s*b*.077,y-.038,d+.033,.024,.086,.023,umber)
    f.bar(u,y-h+.058,d+.045,b*.222,.022,.018,0xaeb2ac)
  }
}
function plaque(f,u,y){
  f.box(u,y,.093,1.085,.461,.122,pale)
  surface(f,panel,u,y-.194,.159,1.015,.394)
}
function trim(f,bays,end=f.L){
  for(const {centre:u,width:b,roof} of bays){
    if(u>end)continue
    crown(f,u-b/2,u+b/2,roof,.369)
    f.box(u,roof+.148,.014,b,.312,.272,stone)
    f.box(u,roof+.32,.018,b,.085,.361,pale)
  }
}

function rowHouses(f,id,e,bays,cuts){
  const row=pairs.get(id+'-'+e),end=id===store&&e===3?f.L*5/bays.length:f.L
  const isCorner=id===uphill&&(e===1||e===2)
  const ties=[]
  let door=0
  for(const [i,[x,type,c,upper]] of row.entries()){
    const bay=bays[Math.floor(x/bays[0].width)],y=f.grade(x),cap=bay.roof
    const first=y+(type>1?3.771:3.513)
    const floors=Math.min(5,Math.max(1,Math.floor((cap-first-.354)/3.158)))
    const span=(cap-first-.448)/floors
    if(type){
      const cut=cuts[door++]
      annaDoor(f,cut,c,type===2?.523:type===3?.651:0)
      if(type!==1){
        const b=cut.width
        f.box(x,y+cut.height+.127,.139,b+.646,.133,.261,pale)
        f.box(x,y+cut.height+.232,.178,b+.732,.081,.347,stone)
        for(const s of S)f.box(x+s*(b*.5+.182),y+.291,.099,.275,.58,.207,old)
      }else if(i%2===1){
        f.box(x+.965,y+1.652,.116,.233,.317,.104,0xbab4a5)
        f.bar(x+.965,y+1.731,.185,.189,.023,.064,iron)
      }
    }else{
      // The lower courses reveal high, barred cellar lights on the incline.
      opening(f,x,y+1.01,1.027,1.476,c,false,true,true)
      if(i%3)annaGrate(f,x,y+.182,.796,.439)
    }
    for(let k=0;k<floors;k++){
      const p=upper[k]??'w',v=first+k*span
      const h=Math.min(2.472,span-.484,cap-v-.562)
      if(h<1.103)continue
      const tone=k===1&&i%4===1?linen:c
      if(p==='c'&&h>1.96){
        const b=i%3===1?2.61:2.147
        gallery(f,x,v,b,h,tone,b>2.3?4:3)
        if(k===0&&i%4===1)washing(f,x,v+1.196,1.178,b*.793,0x964a4b)
      }else if(p==='i'||p==='j'){
        const doorH=Math.min(2.31,h)
        opening(f,x,v+.039,1.199,doorH,tone,false,false,k===0)
        if(p==='j')arc(f,x,v+doorH-.169,.171,1.249,.423,.131,.17,stone,12)
        const b=p==='i'?1.995:1.469,d=p==='i'?.791:.378
        annaRail(f,x,v,b,iron,d)
        if(p==='i'){
          supports(f,x,v,b,d)
          for(let j=-2;j<=2;j++)for(const s of S)f.bar(x+j*.361,v+.511,d+.026,.605,.024,.018,iron,s*1.001)
          if(i%5===3&&k===1)washing(f,x,v+1.363,.938,1.8,0x52656f)
        }
      }else{
        opening(f,x,v+.392,1.143,Math.min(1.788,h-.389),tone,p==='l',false,k===0&&p==='w')
        if(k===0&&i%5===2)annaUnit(f,x+.929,v-.326,.362)
      }
    }
    if(i%4===2)annaPipe(f,x-1.444,y+.183,cap-y-.733,grey)
    ties.push([x,y+3.177+(i%3)*.071,.133])
  }
  trim(f,bays,end)
  // A shared run of utility cable drapes across the stepped courses.
  annaWire(f,ties,.017,iron,ties.length*3)
  if(isCorner){
    if(e===1){
      shrine(f)
      annaWire(f,[[f.L-.169,f.grade(f.L)+5.859,.081],[f.L-.557,f.grade(f.L)+5.626,.093],
        [f.L-.923,f.grade(f.L)+5.851,.103]],.012)
    }else{
      const y=f.grade(0)+2.981
      f.box(.681,y-.092,.079,1.39,.142,.181,0x778eae)
      f.box(.681,y+.001,.118,1.39,.049,.246,0x9daec3)
      plaque(f,1.129,f.grade(0)+2.412)
    }
  }
  if(id===store&&e===2)plaque(f,f.L-1.036,f.grade(f.L)+2.29)
}

// A photographed break in the tenement row at the foot of the Sant’Anna
// steps. Three pale decks, divided into flats by masonry fins. The opposite
// elevation on Fountain Street is a reconstruction of the unobserved side.
function deckHouse(f,e,bays,cuts){
  const {box,bar,L}=f,front=e===0,top=Math.min(...bays.map(b=>b.roof))
  const y0=top-8.547
  for(const [i,cut] of cuts.entries())annaDoor(f,cut,i?walnut:teal,0,true)
  for(let j=0;j<8;j++){
    const x=L*(j+.5)/8,y=f.grade(x)
    if(cuts.every(cut=>Math.abs(cut.centre-x)>1.588)){
      const h=Math.max(.421,Math.min(1.336,y0-y-1.532))
      opening(f,x,y+.813,1.271,h,j%3?grey:walnut,false,true)
    }
    if(y0-y>4.39)annaGrate(f,x,y0-1.042,.918,.489)
    for(let k=0;k<3;k++){
      const v=y0+2.849*k,c=[linen,bone,grey,teal][(k*2+j)%4]
      opening(f,x,v+.102,1.498,2.039,c,(j+3*k)%7===0)
      if(j===3&&k===1||j===6&&k===0)annaUnit(f,x+.923,v+.773,.301)
    }
  }
  for(const j of [0,2,4,6,8]){
    const x=.161+(L-.322)*j/8,base=j===2||j===6?y0:Math.min(f.grade(x),y0)
    box(x,(top+base)*.5,.103,.309,top-base+.47,.221,stone)
  }
  for(let k=0;k<3;k++){
    const y=y0+2.849*k
    for(let j=0;j<4;j++){
      const x=L*(j+.5)/4,b=L/4-.244,d=front?(j%2?.893:1.095):.687
      const color=(j+k)%3===0?0x53554e:0xc5c2ae
      box(x,y-.116,d/2,b+.265,.23,d+.144,pale)
      bar(x,y-.029,d+.113,b+.273,.146,.111,bone)
      bar(x,y+.935,d,b+.027,.059,.053,color)
      bar(x,y+.136,d,b+.027,.047,.053,color)
      for(let a=0;a<=32;a++)bar(x+b*(a/32-.5),y+.525,d,.023,.897,.029,color)
      for(const s of S)bar(x+s*b*.5,y+.938,d*.5,.05,.055,d,color)
      if(front&&((k===1&&j!==2)||k===0&&j===3))washing(f,x+.611,y+1.29,d+.139,2.511,j%2?0x8f3648:0x3b4d62)
      if(front&&k===1&&j===1)bar(x-1.504,y+.661,d+.054,1.759,.713,.047,0x879389)
    }
  }
  box(L*.5,top-.056,.313,L+.065,.157,.844,pale)
  trim(f,bays)
  annaPipe(f,L/2,f.grade(L/2)+.198,top-f.grade(L/2)-.366,grey)
}

// The face towards the French Curtain has four projecting stair cores,
// four storeys of paired cases in the three intervals and two open end
// stacks. Keep the cases in the same world positions on both long faces.
function curtain(f,e,bays,cuts){
  const {L,box,bar}=f,top=bays[0].roof
  const step=e===2?3.021:3.326,foot=top-(e===2?12.573:13.889),lowest=foot-step
  trim(f,bays)
  if(e===3){
    for(let j=0;j<4;j++){
      const x=L*(j+.5)/4,y=f.grade(x)
      opening(f,x,y+.734,1.074,Math.min(1.443,lowest-y-1.124),grey,false,true)
      for(let k=0;k<=4;k++){
        const v=lowest+k*step,slider=j===0||j===3
        opening(f,x,v+(slider?.053:.604),1.176,slider?2.19:1.497,k%2?linen:biscuit,j===2&&k%2)
        if(slider)annaRail(f,x,v,1.68,iron,.508)
      }
    }
    annaPipe(f,L*.509,f.grade(L/2)+.164,top-f.grade(L/2)-.558,umber)
    return
  }
  const front=e===2
  for(const s of S){
    const x=s<0?2.456:L-2.456,y=f.grade(x)
    box(s<0?.2:L-.2,(top+y)/2,.096,.341,top-y+.63,.212,stone)
    opening(f,x,y+.771,1.252,Math.min(1.389,lowest-y-1.02),biscuit,false,true)
    for(let j=0;j<=4;j++){
      const v=lowest+j*step
      opening(f,x,v+.126,1.224,2.169,j%3?linen:umber,false,false,j===1)
      annaRail(f,x,v,1.492,iron,.452)
    }
  }
  for(let i=0;i<4;i++){
    const cut=cuts[i],x=cut.centre,y=f.grade(x),w=3.247
    // Split the base around the open vestibule. Centre the paired jambs
    // on the real cut and carry the stair tower above the roof line.
    for(const s of S){
      box(x+s*(w+cut.width)/4,y+1.31,.159,(w-cut.width)/2,3.004,.324,pale)
      box(x+s*(w*.5-.131),(top+y)/2,.261,.241,top-y+.665,.528,stone)
      box(x+s*(w*.5-.131),top+.136,.298,.325,.219,.631,pale)
    }
    box(x,(top+y+cut.height)*.5,.151,w,top-y-cut.height,.308,stone)
    box(x,top+1.372,-1.477,w+.107,2.91,3.613,stone)
    box(x,top+2.873,-1.496,w+.276,.155,3.798,pale)
    // Weather stains along the drip course and the narrow rooftop aerials
    // can be read from across the trench, even when the doors are hidden.
    if(front){
      surface(f,['fn-flats',1240,827,[749,248,808,248,808,284,749,284]],x,top-1.788,.312,w-.421,1.328)
      const at=x+(i%2?1.797:-1.996),mast=2.347+(i*1.237)%1.81
      bar(at,top+mast*.5,-.846,.041,mast,.041,iron)
      for(let j=0;j<=2;j++)bar(at,top+mast-.109-j*.178,-.846,.553+j*.117,.025,.027,grey,.076)
      annaWire(f,[[at,top+mast-.507,-.84],[at+.199,top+1.062,-.791],[at+.871,top+.083,-.778]],.012)
    }
    annaDoor(f,cut,i%2?linen:biscuit,0,true)
    for(const s of S)box(x+s*(cut.width*.5+.096),y+1.387,.356,.197,2.787,.122,pale)
    box(x,y+2.886,.348,cut.width+.518,.158,.245,stone)
    const projecting=f.inset(-.326)
    const g={...projecting,w:f.w,bar:(u,h,d,...args)=>bar(u,h,d+.326,...args)}
    for(let k=0;k<6;k++){
      const v=lowest+k*step
      if(v+.648<y+3.21)continue
      if(front&&k===1){accessBridge(f,x,v);continue}
      const tall=k===1
      opening(g,x,v+(tall?.107:.648),1.178,tall?2.163:1.374,k%2?biscuit:linen,tall,false,k===2)
    }
    if(i===3)continue
    const mid=x+L*.131
    box(mid,(top+y)/2,.074,.241,top-y+.463,.162,stone)
    box(mid,top-.831,.075,L*.262-w,.174,.224,pale)
    if(front)for(const s of S){
      const q=s>0?[563,238,639,238,639,251,563,251]:[361,237,438,237,438,252,361,252]
      surface(f,['fn-flats',1240,827,q],mid+s*2.346,top-.727,.153,4.654,.588)
    }
    for(let a=-7;a<=7;a++)bar(mid+a*.597,top-.648,.159,.164,.334,.218,0xceb998)
    for(const s of S){
      const centre=mid+s*2.385,base=f.grade(centre)
      opening(f,centre,base+.752,1.382,Math.min(1.539,lowest-base-.964),grey,false,true)
      if(lowest-base>4.78)annaGrate(f,centre,lowest-1.118,1.188,.537)
      opening(f,centre,lowest+.188,1.321,2.18,linen,false,true)
      for(let j=0;j<4;j++){
        const v=foot+j*step
        gallery(f,centre,v,2.705,front?2.291:2.364,(j+i)%4===1?0xd1be95:0xdfceaa,4,6*j+(front?i*2+(s>0?1:0):5-2*i-(s>0?1:0)))
        if(!front&&i===1&&s===-1&&j===0)washing(f,centre,v+1.131,1.395,2.203,0x88919f)
      }
    }
    if(!front)annaPipe(f,mid,f.grade(mid)+.112,top-f.grade(mid)-.608,0x837761)
  }
  if(!front)plaque(f,1.049,f.grade(1.049)+2.437)
}

// Black railings in the 2017 frontal view continue out from each upper
// landing. Each span meets the actual sloping coping, leaving the road
// and the lower entrances clear beneath. These are private upper entries.
function accessBridge(f,x,threshold){
  const {box,bar}=f
  const [X,Z]=f.at(x),reach=(curtainLine(X)-Z)/(f.tx-.046*f.tz)
  const [cx]=f.at(x,reach),coping=roadHeight(cx,curtainLine(cx)-1.05)+.853
  const start=.332,end=reach-.323,run=end-start,delta=coping+.027-threshold
  const d=(start+end)/2,len=Math.hypot(run,delta),mid=threshold+delta*.5
  const angle=-Math.atan2(delta,run),w=1.948
  box(x,mid-.174,d,w,.348,len+.015,stone,0,angle)
  box(x,mid-.036,d,w+.119,.078,len+.018,pale,0,angle)
  for(const s of S){
    const u=x+s*(w*.5-.044)
    box(u,mid-.387,d,.205,.178,len+.01,0x756754,0,angle)
    bar(u,mid+.997,d,.064,.061,len,iron,0,angle)
    bar(u,mid+.122,d,.035,.036,len,iron,0,angle)
    const n=Math.ceil(run/.138)
    for(let i=0;i<=n;i++){
      const p=i/n,thick=i%9===0||i===n
      bar(u,threshold+delta*p+.515,start+p*run,thick?.046:.02,1.003,thick?.046:.02,iron)
    }
  }
  box(x,threshold+1.047,.357,1.287,2.136,.065,old)
  for(const s of S){
    const u=x+s*.283
    bar(u,threshold+1.035,.41,.554,2.064,.067,0xc8b17e)
    for(let j=-2;j<=2;j++)bar(u+j*.097,threshold+1.036,.452,.079,1.918,.019,0xd7be89)
    for(const v of [.186,1.142,1.988])bar(u,threshold+v,.481,.562,.098,.041,0xc6aa73)
    f.ball(x+s*.104,threshold+1.05,.507,.036,.041,.039,iron)
    box(x+s*.684,threshold+1.076,.445,.145,2.152,.248,pale)
  }
  box(x,threshold+2.207,.437,1.539,.166,.233,stone)
  box(x,threshold+2.51,.367,.633,.192,.088,0xe3e1d3)
  surface(f,['fn-flats',1240,827,[484,492,498,492,498,498,484,498]],x,threshold+2.438,.419,.581,.151)
}
