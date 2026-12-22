import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaPipe,annaRail,annaWire} from './annaStreet.js'
import {gallery,sash,metal,ledge,pots} from './ursulaCentral.js'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'
import {paint} from './hospitalLower.js'

const cockneys=754363115,terrace=730429484,kiosk=730430034,stores=679993509
const oldTheatre=400118187,houses=730429491,corner=298475098,end=730429492
const white=0xf1eee5,steel=0xa3aaa5,dark=0x1a2120,navy=0x203848,oak=0x885131
const honey=0xaa7048,grey=0x717e84,blue=0x214c95,green=0x1b534a,pine=0x304f41
const rust=0x71392a,cream=0xdbcca8,slate=0x52687d,stone='stone',light='light',S=[-1,1]
const plans=new Map()
function plan(id,e,heights,openings=[]){
  const roof=typeof heights==='number'?[[Infinity,heights]]:heights
  plans.set(10*id+e,{roof,doors:openings.map(([centre,width,depth,height,c,r=0])=>({centre,width,depth,height,c,r}))})
}
// A shallow extension of vaulted rooms in the rampart. The high parapet
// behind the sign belongs to the upper road, not to the dining room.
for(const e of [0,3])plan(cockneys,e,-30.4)
plan(cockneys,2,-37.68,[[1.265,1.442,.706,2.602,oak],[9.34,1.303,.75,2.58,oak]])
for(const e of [0,1,2,4,5])plan(terrace,e,-40.28)
plan(terrace,3,-40.28,[[3.361,1.328,.597,2.564,navy],[5.371,1.357,.584,2.539,navy],
  [14.319,2.62,.76,2.847,grey],[17.227,1.169,.438,2.682,grey]])
for(const e of [0,1,3])plan(kiosk,e,-42.278)
plan(kiosk,2,-42.278,[[1.39,1.218,.496,2.35,navy],[6.527,1.066,.496,2.267,grey]])
for(const e of [0,2,3])plan(stores,e,-42.98)
plan(stores,4,-42.98,[1.584,4.693,7.896,10.765,13.832,16.691,19.823,22.947,25.939,28.222,30.591]
  .map((u,i)=>[u,i===4?2.477:i===7?2.072:1.007,.405,2.3,i%3?cream:grey]))
plan(oldTheatre,1,-22.306)
plan(oldTheatre,2,-19.277,[[5.668,1.348,.56,2.385,green]])
plan(oldTheatre,3,-9.51,[[1.702,1.704,.683,2.936,green,.56],[4.985,1.717,.654,2.895,green,.548],
  [7.779,1.147,.577,2.531,white],[10.872,1.29,.678,2.436,white],[15.832,1.42,.546,2.734,white,.322]])
plan(oldTheatre,4,[[1,-16.13],[4,-22.06],[6,-20.816]],[[2.245,1.893,.64,2.752,green],[6.363,1.628,.515,2.535,green],
  [9.451,1.482,.469,2.464,green],[16.37,2.109,.655,2.553,grey],[20.245,1.314,.53,2.69,pine]])
plan(houses,0,[[2,-7.89],[4,-9.818]],[[2.04,1.329,.595,2.907,grey],[5.401,1.68,.725,3.292,pine,.45],
  [9.434,1.267,.477,2.746,white],[13.498,1.22,.667,2.818,blue],[16.638,1.094,.548,2.923,pine,.4]])
plan(houses,1,-9.818)
plan(houses,2,[[1,-9.818],[2,-8.998]],[[3.218,1.37,.641,2.814,green]])
plan(houses,3,[[2,-8.998],[5,-7.893]],[[5.362,1.217,.553,2.784,slate],[12.497,1.033,.502,2.73,oak]])
plan(corner,0,-7.913,[[2.274,1.166,.535,2.667,green]])
plan(corner,3,-7.514,[[2.377,1.5,.616,2.914,green,.433],[6.74,1.39,.657,3.011,slate]])
plan(end,0,-10.541,[[5.628,1.396,.639,2.872,oak,.424]])
plan(end,1,[[2,-10.541],[5,-8.715],[7,-10.774]],[[2.118,1.249,.49,2.659,white],[5.461,1.321,.626,2.93,slate],
  [9.414,1.138,.667,2.876,rust,.376],[13.47,1.463,.651,2.862,green],[17.422,1.203,.457,2.866,pine],
  [21.499,1.941,.733,3.093,grey,.613],[25.402,1.251,.49,2.742,white]])

export const ferryLandingCuts=(id,e)=>plans.get(10*id+e)?.doors
export function ferryLandingRoofs(id,e,bays){
  const plan=plans.get(10*id+e)
  if(plan)bays.forEach((b,i)=>b.roof=(plan.roof.find(([n])=>n>i)??plan.roof.at(-1))[1])
}

function board(f,x,y,d,b,h,title,back,ink){
  const m=paint(768,168,title,c=>{
    c.fillStyle=back;c.fillRect(0,0,768,168)
    c.font='bold 109px Arial';c.fillStyle=ink;c.fillText(title,384,89,709)
  })
  f.box(x,y,d-.059,b+.052,h+.047,.106,oak)
  f.solid(x,y,d,new T.PlaneGeometry(b,h),m)
}
function restaurant(f,doors){
  const sign=paint(1792,272,'Cockney’s · St Mark Street',c=>{
    c.fillStyle='#a56a4a';c.fillRect(0,0,1792,272)
    for(let n=0;n<390;n++){
      c.fillStyle=n%2?'#70412727':'#d79e7839'
      c.fillRect(833+1010*Math.sin(n*7.1),n*197%272,145+105*Math.cos(n),1.7)
    }
    for(let j=1;j<5;j++){c.fillStyle='#48261975';c.fillRect(0,j*54,1792,2)}
    // Painted bowler hat, collar and the two dates flanking the portrait.
    const silhouette=(ink,pts)=>{
      c.fillStyle=ink;c.beginPath();c.moveTo(...pts[0])
      for(const p of pts.slice(1))c.lineTo(...p)
      c.closePath();c.fill()
    }
    const ink='#18252c',ivory='#f2eee1'
    c.fillStyle=ink;c.beginPath();c.arc(189,84,57,Math.PI,2*Math.PI);c.fill()
    c.fillRect(112,80,154,14);c.fillRect(141,151,96,67)
    c.beginPath();c.ellipse(189,249,116,67,0,Math.PI,2*Math.PI);c.fill()
    silhouette(ivory,[[146,97],[214,97],[226,112],[222,132],[208,155],[187,166],[165,158],[153,137]])
    silhouette(ink,[[148,102],[164,106],[184,102],[188,111],[170,111],[161,118],[151,114]])
    silhouette(ink,[[193,109],[202,102],[223,104],[222,114],[207,111]])
    for(const x of [173,205]){c.beginPath();c.arc(x,115,4,0,Math.PI*2);c.fill()}
    silhouette(ink,[[193,113],[188,128],[199,126],[201,132],[184,130]])
    silhouette(ink,[[153,143],[169,141],[177,132],[190,134],[196,132],[216,141],[229,138],
      [220,147],[203,147],[190,140],[173,149],[163,148]])
    silhouette(ink,[[175,155],[194,153],[203,161],[190,167],[179,162]])
    silhouette(ivory,[[154,173],[191,183],[220,170],[200,216],[196,187],[182,193]])
    silhouette(ivory,[[125,187],[164,221],[185,259],[153,224]])
    silhouette(ivory,[[238,181],[227,207],[203,243],[225,198]])
    c.font='bold 34px Georgia';c.fillStyle='#f5efe5';c.fillText('EST.',73,119);c.fillText('1932',303,119)
    c.font='900 204px Arial';c.lineWidth=9;c.strokeStyle='#201a15'
    c.strokeText('COCKNEY’S',1066,149,1138);c.fillText('COCKNEY’S',1066,144,1138)
    c.font='131px Georgia';for(const x of [406,1716])c.fillText('★',x,135)
  })
  f.box(f.L/2,-34.08,-.83,f.L,7.32,1.318,'dark')
  f.box(f.L/2,-31.84,-.118,f.L,.231,.265,stone)
  f.box(f.L/2,-30.527,-.125,f.L,.25,.341,light)
  f.box(9.124,-36.817,.098,9.38,1.415,.191,oak)
  f.solid(9.124,-36.817,.201,new T.PlaneGeometry(9.371,1.41),sign)
  for(const [u,v,n]of [[2.037,5.2,4],[5.2,8.621,4],[10.043,13.332,4],[13.332,16.518,4],[16.518,20.35,5]]){
    const low=f.grade(v)+.073,top=-37.717
    const levels=[low,low+.719,-38.457,top].filter((h,i,a)=>i===0||i>1||a[2]-h>.323)
    if(levels[1]-low<.39)levels.splice(1,1)
    f.box((u+v)/2,low-.422,.044,v-u,.841,.084,light)
    for(let i=1;i<levels.length;i++){
      const y=levels[i-1],h=levels[i]-y,count=i===1&&levels.length===4?2:n
      for(let j=0;j<count;j++){
        const x=u+(j+.5)*(v-u)/count,b=(v-u)/count
        f.bar(x,y+h/2,.052,b,h,.064,i===1?0x332822:0x516066)
        if(i===1)for(let k=0;k<5;k++){
          const hue=[0x765d3a,0x4c3022,0x8f8461,0x394334][(i+j+k)%4]
          const X=x+(k-2)*b*.161,Y=y+.211+.052*Math.sin(k*6.81)
          f.bar(X,Y,.088,.058,.202,.041,hue)
          f.bar(X,Y+.117,.088,.021,.061,.02,hue)
        }
        f.bar(x-b/2,y+h/2,.147,.07,h,.116,honey)
      }
      f.bar((u+v)/2,y,.151,v-u,.092,.149,oak)
    }
    glass(f.w,f,(u+v)/2,low,.122,v-u,top-low)
    for(const x of [u,v])f.bar(x,(top+low)/2,.174,.102,top-low+.156,.129,oak)
    f.bar((u+v)/2,low+.062,.173,v-u,.122,.154,honey)
  }
  f.bar(f.L/2,-37.726,.172,f.L,.193,.273,oak)
  f.bar(f.L/2,-37.589,.196,f.L+.106,.083,.341,honey)
  for(const {centre:x,height:h,width:b,depth:d} of doors){
    const y=f.grade(x),z=-d+.086
    f.box(x,y+h/2,z-.035,b,h,.051,dark)
    f.box(x,y+.066,-d/2,b,.135,d+.129,light)
    for(const s of S){
      f.bar(x+s*(b/2+.009),y+h/2,-d/2,.114,h,d+.42,oak)
      f.bar(x+s*b*.453,y+h/2,z,.091,h,.112,honey)
    }
    f.bar(x,y+.365,z,b,.676,.076,oak)
    f.bar(x,y+1.662,z,.076,1.945,.092,honey)
    for(const q of [.723,h-.055])f.bar(x,y+q,z,b,.097,.134,honey)
    f.bar(x-.112,y+1.165,z+.08,.033,.433,.04,steel)
    glass(f.w,f,x,y+.748,z+.027,b,h-.818)
    const l=-37.756-y-h
    f.box(x,y+h+l/2,.073,b+.046,l,.103,navy)
    f.bar(x,y+h,.123,b+.11,.171,.208,honey)
    if(x<2)board(f,x,y+h+.563,.186,1.455,.997,'COCKNEY’S','#302b26','#d6b776')
    else glass(f.w,f,x,y+h+.095,.148,b,l-.137)
  }
  for(const x of [2.97,4.12,14.83,16.278,18.62]){
    f.box(x,-37.399,.049,.841,.233,.335,0x3d3931)
    for(let i=0;i<6;i++)f.ball(x-.324+i*.137,-37.253+Math.sin(i*23)*.067,.069,.133,.19,.17,i%2?0x506536:0x2d5027)
  }
}

// Panek's 2025 photograph. Match the front of each case to its own
// quadrilateral. Side lights, tin roof, rail and corbels are separate
// solids and remain visible when passing directly below the gallery.
const view=q=>['fl-blue',960,1241,q]
function timber(f,x,y,b,h,c,q,n,d=.91){
  const {bar,box}=f
  box(x,y-.087,d*.52,b+.137,.18,d+.167,light)
  const count=b>2.76?3:2
  for(let i=0;i<count;i++){
    const u=x+(i/(count-1)-.5)*(b-.391)
    box(u,y-.268,d*.42,.281,.226,d*.874,stone)
    box(u,y-.49,d*.28,.249,.229,d*.598,light)
    box(u,y-.676,d*.177,.204,.162,d*.404,stone)
  }
  bar(x,y+h/2,d*.487,b-.078,h,d*.932,c)
  for(const s of S){
    const u=x+s*b/2
    bar(u,y+h*.602,d*.514,.048,h*.694,d-.111,0x415565)
    for(const z of [.047,d*.512,d-.031])bar(u,y+h/2,z,.085,h,.081,c)
    for(const v of [.226,.785])bar(u,y+h*v,d/2,.094,.068,d,c)
    bar(u,y+h*.119,d*.5,.066,h*.239,d,c)
  }
  surface(f,view(q),x,y,d+.008,b,h)
  for(let i=0;i<=n;i++)bar(x+(i/n-.5)*b,y+h*.603,d+.042,.054,h*.789,.074,c)
  for(const v of [.01,.219,.781,.989])bar(x,y+v*h,d+.055,b+.118,.062,.091,c)
  glass(f.w,f,x,y+.242*h,d+.02,b-.069,h*.737)
  box(x,y+h+.068,d*.531,b+.279,.094,d+.296,0x514a42,0,.067)
  for(let i=0;i<Math.ceil(13*b);i++)bar(x-b/2+.078*i,y+h+.047,d+.172,.032,.031,.161,0x776b5a,0,.06)
}
function pairedFront(f){
  // The apartment block sits behind both low street houses. The 2017
  // view from below the wall records the two offset rows of timberwork.
  const rear=annaFrame(f.w,f.inset(10.35))
  rear.box(12.231,-1.564,-4.213,31.697,15.997,8.416,stone)
  for(const x of [-1.721,2.12,6.104,10.182,14.043,18.463,23.176,26.032]){
    for(const [j,y]of [-8.73,-5.233,-1.629,1.996].entries()){
      if(x<3||x>15&&x<25){
        sash(rear,x,y,1.345,2.216,j?pine:cream,j<2?'l':'')
        if(j===2)metal(rear,x,y,1.498,green,.312)
      }else{
        gallery(rear,x,y,2.911,j||x!==10.182?pine:cream,4,2.567,.834)
        const q=j===1?[533,342,554,336,554,360,533,366]:[532,305,553,299,553,321,532,328]
        if(j)surface(rear,['fl-mandra',960,640,q],x,y,.891,2.872,2.526)
      }
    }
  }
  ledge(rear,12.231,6.431,31.697,.317)
  rear.finish()
  const y=-22.071
  // The bottom two cases are visibly worn and much shorter. The third
  // storey extends left, then the upper pair narrow to four lights.
  for(const [x,r,b,h,c,q,n] of [
    [12.726,0,2.893,2.135,0xa89574,[502,1027,601,1019,601,1108,502,1100],3],
    [7.822,.121,2.331,2.067,0x898478,[363,1027,427,1025,427,1094,363,1093],3],
    [12.22,2.717,4.267,2.607,slate,[447,926,593,906,593,1003,446,1011],5],
    [12.687,5.823,3.664,2.76,blue,[483,803,607,772,607,851,483,879],4],
    [12.687,8.972,3.664,2.749,blue,[483,694,608,655,608,725,483,766],4]
  ])timber(f,x,y+r,b,h,c,q,n)
  for(const [x,v,b,h,c,q]of [
    [7.909,2.997,1.321,1.775,slate,[399,955,433,949,433,991,400,996]],
    [8.143,6.039,1.248,1.886,blue,[411,842,443,834,445,888,412,896]],
    [7.878,9.04,1.296,1.741,blue,[396,740,426,731,426,776,397,787]]
  ]){
    sash(f,x,y+v,b,h,c,v<6||v>9?'o':'')
    surface(f,view(q),x,y+v,.218,b,h)
  }
  metal(f,8.143,y+5.96,1.638,cream,.447)
  sash(f,15.917,y+1.208,.85,1.032,slate,'l')
  f.box(15.915,y+.852,.093,1.356,.364,.135,white)
  // Neighbour with cream cases to the right of its four arched loggias.
  for(let i=0;i<4;i++){
    const v=y+.071+3.049*i,c=i===0||i===3?cream:dark
    timber(f,4.843,v,3.045,2.556,cream,[
      [245,999,316,989,316,1069,246,1066],[247,924,315,913,315,971,246,980],
      [242,827,313,808,314,873,243,889],[239,730,314,706,314,750,240,779]
    ][i],4,.792)
    f.box(1.626,v+1.165,.048,2.05,2.325,.055,0x493f34)
    surface(f,view([[171,1005,221,998,221,1066,171,1063],[164,943,228,923,228,972,164,984],
      [171,871,227,842,227,887,171,905],[146,773,227,741,227,796,146,822]][i]),
      1.626,v,.097,2.178,2.635,null,.795)
    arc(f,1.626,v+1.84,.136,2.182,.795,.134,.24,stone,19)
    ledge(f,1.629,v,2.983,1.016)
    annaRail(f,1.629,v+.093,2.931,c,.954)
    for(const s of S)f.box(1.626+s*1.173,v+.927,.154,.202,1.857,.31,light)
  }
  for(const [v,d]of [[-10.114,.248],[-9.902,.355],[-9.643,.506]])ledge(f,3.069,v,6.197,d)
  for(const x of [6.434,14.586])annaPipe(f,x,-25.01,15.087,0x7e725b)
  annaWire(f,[[18.153,-21.64,.181],[16.599,-21.917,.226],[14.392,-21.561,.152],[9.641,-21.565,.189],[6.288,-21.288,.202]])
}
function uphill(f,e,bays,doors){
  for(const o of doors)annaDoor(f,o,o.c,o.r,true)
  for(const b of bays){
    f.box(b.centre,b.roof-.168,.066,b.width,.23,.168,light)
    f.box(b.centre,b.roof-.041,.081,b.width+.006,.103,.242,stone)
  }
  if(e===3)return pairedFront(f)
  if(e===4){
    f.box(2.33,-21.886,.03,4.592,.717,.064,rust)
    surface(f,view([749,1052,946,1041,945,1075,750,1093]),2.317,-22.025,.088,4.548,.806)
    surface(f,view([816,1079,887,1081,890,1174,817,1179]),2.245,f.grade(2.245),-.541,1.865,2.724)
    sash(f,2.222,-20.235,1.367,1.046,grey)
    f.box(2.752,-21.375,.065,.85,.259,.113,navy)
    annaWire(f,[[.116,-19.716,.214],[3.661,-20.28,.228],[4.406,-19.567,.142]])
  }
  if(e===2)annaGrate(f,2.72,-21.522,1.061,1.333)
}
function lane(f,id,e,bays,doors){
  for(const o of doors)annaDoor(f,o,o.c,o.r)
  const sea=e===0&&id===houses||e===3&&id===corner||e===1&&id===end
  const cols=[pine,slate,0x447ea7,cream,rust,white,pine]
  for(const [j,{centre:x,width:b,roof:h,ground:y}]of bays.entries()){
    ledge(f,x,h-.064,b,.279)
    const c=cols[(j+e*3+id)%cols.length],n=Math.floor((h-y-3.13)/3.091)
    for(let k=0;k<n;k++){
      const v=h-3.077-(n-1-k)*3.091
      if(sea&&j%3!==0&&(j!==2||k<2)){
        gallery(f,x,v,Math.min(3.218,b-.668),j===2&&k===0?cream:c,4,2.41,.807)
      }else{
        sash(f,x,v+.091,1.356,2.03,c,k===0?'l':k===1&&b>3.8?'o':'')
        if((sea&&j!==0||k===0&&b>3)&&k%2===0)metal(f,x,v,2.034,dark,.665,k===0)
      }
    }
    if(!j||j%4===3)annaPipe(f,x-b*.409,y+.182,h-y-.224,0x68574b)
  }
}

function dining(f){
  // Freestanding tables on the high side of the deck. Clear sight line
  // across the lower side to the ferry and the white waterfront building.
  const y=-40.315
  for(let i=0;i<6;i++){
    const x=1.469+i*2.548
    f.column(x,y+.391,-2.093,.063,.104,.731,dark)
    f.box(x,y+.779,-2.093,1.147,.084,.764,honey)
    f.box(x,y+.832,-2.093,.847,.033,.816,cream)
    for(const s of S){
      f.bar(x,y+.45,-2.093+s*.702,.477,.078,.486,0x564838)
      for(const r of S)f.bar(x+r*.198,y+.466,-2.093+s*.91,.043,.877,.037,0x504234)
      for(let j=0;j<4;j++)f.bar(x,y+.592+.091*j,-2.093+s*.91,.443,.057,.029,0x745744)
      f.column(x+s*.313,y+.947,-2.074,.059,.049,.202,white,10)
    }
  }
  for(const x of [2.649,7.828,12.845]){
    f.column(x,y+1.369,-2.109,.032,.045,2.75,steel)
    f.column(x,y+2.69,-2.109,.156,2.041,.431,cream,8)
    f.column(x,y+2.416,-2.109,2.041,2.041,.149,white,8)
    f.ball(x,y+2.953,-2.109,.093,.092,.093,honey)
  }
}
function lowFront(f,id,e,bays,doors){
  const top=bays[0].roof
  f.box(f.L/2,top-.069,.038,f.L+.009,.167,.196,id===stores?0x2d6896:light)
  if(id===cockneys){
    if(e===2)restaurant(f,doors)
    return
  }
  if(id===stores){
    if(e===4){
      let from=0
      for(const o of doors){
        const {centre:x,width:b}=o
        f.box((from+x-b/2)/2,top-1.49,.049,x-b/2-from,2.77,.072,0xd4b860)
        f.box(x,top-.374,.049,b,.427,.072,0xd4b860)
        from=x+b/2
        f.box(x,f.grade(x)+1.139,-.361,b+.049,2.346,.061,0x306296)
        surface(f,['fl-quay',960,1441,[191,1078,205,1078,205,1111,191,1113]],x,f.grade(x)+.04,-.316,b-.128,2.214)
        for(const s of S)f.bar(x+s*b*.466,f.grade(x)+1.17,.182,.078,2.352,.094,blue)
        f.bar(x,f.grade(x)+2.321,.169,b,.119,.113,blue)
        f.ball(x+.257,f.grade(x)+1.165,-.273,.048,.048,.071,dark)
      }
      f.box((from+f.L)/2,top-1.49,.049,f.L-from,2.77,.072,0xd4b860)
      for(let j=0;j<=10;j++)f.bar(f.L*j/10,top+.537,-.166,.062,1.135,.052,dark)
      for(let j=0;j<6;j++)f.bar(f.L/2,top+.17*j+.132,-.166,f.L,.023,.023,dark)
    }
    return
  }
  for(const o of doors)annaDoor(f,o,o.c,0,true)
  if(id===terrace){
    if(e===5)dining(f)
    if(e===3){
      for(let j=0;j<5;j++)annaGrate(f,7.211+j*1.311,-44.813,1.016,1.044)
      for(const x of [1.17,6.376,12.534,18.808])annaPipe(f,x,f.grade(x),top-f.grade(x),slate)
      board(f,4.42,-42.689,.179,1.991,.445,'WC','#263e54','#fffefa')
      for(let i=0;i<6;i++)f.bar(9.579,-41.691+i*.236,.111,19.041,.051,.07,steel)
    }
    return
  }
  if(e===2||e===0){
    f.box(4.037,-44.315,.053,3.395,1.812,.101,navy)
    glass(f.w,f,4.037,-45.179,.114,3.304,1.673)
    for(let i=0;i<5;i++)f.bar(2.399+.824*i,-44.293,.153,.053,1.749,.056,white)
    f.box(4.011,-45.191,.196,3.475,.162,.451,light)
    f.box(4.014,-42.877,.303,3.687,.115,.666,white,0,.128)
  }
}
export function ferryLanding(w,face,id,e,bays){
  const row=plans.get(10*id+e)
  if(!row)return false
  const f=annaFrame(w,face)
  if(id===oldTheatre)uphill(f,e,bays,row.doors)
  else if(id===houses||id===corner||id===end)lane(f,id,e,bays,row.doors)
  else lowFront(f,id,e,bays,row.doors)
  f.finish()
  return true
}

// Local station zero is the stern. The existing shoreline remains the
// limit of pedestrian movement, including at the gangway. The catamaran
// sits parallel to the paved face of the jetty, not on the footpath.
function mooredFerry(w,front,a,b){
  const sea=-47.957
  const land=front(a,b),p=land.at(.523,-4.31),q=land.at(20.103,-4.31)
  const f=front(p,q),port=front(q,p),L=f.L
  const box=(u,y,d,b,h,t,c,angle=0)=>f.box(u,sea+y,d,b,h,t,c,angle)
  const trim=0xe5e9e5,glassBlue=0x1d333f,black=0x121a1c
  // Hold all the hull parts and the photographic window strips together.
  w.flush()
  const first=w.groups.length
  const prism=(points,y,h,c)=>{
    const shape=new T.Shape(points.map(([x,d])=>new T.Vector2(x,-d)))
    const g=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2)
    f.solid(0,y+sea,0,g,c)
  }
  for(const s of S){
    const hull=[[.22,.973],[16.031,.973],[19.48,2.288],[19.57,3.025],[15,3.51],[0,3.51]].map(([x,d])=>[x,d*s])
    prism(hull,-.675,.849,0x173443)
    prism(hull,.174,.638,white)
  }
  prism([[0,-3.547],[16.541,-3.547],[19.58,-3.07],[19.58,3.07],[16.541,3.547],[0,3.547]],.81,.831,trim)
  box(9.69,1.626,0,19.379,.145,7.082,white)
  box(9.73,2.47,0,12.63,1.658,6.889,white)
  box(9.466,3.405,0,13.891,.298,7.062,trim)
  box(9.476,3.568,0,13.996,.069,7.118,white)
  for(const s of S){
    // The two photographs are different sides of the same boat. Use
    // distinct UVs and a reversed local axis to keep lettering legible.
    const side=s>0?f:port,mid=s>0?9.731:L-9.731
    const band=s>0?['fl-boat',960,720,[294,358,629,347,630,404,294,414]]
      :['fl-boat-port',960,714,[330,380,639,378,639,431,330,432]]
    surface(side,band,mid,sea+1.664,3.46,12.415,1.592)
    for(const i of [5.211,7.458,9.707,11.951,14.188])box(i,2.462,s*3.478,.024,1.029,.029,0x842a32)
    box(8.74,.775,s*3.564,13.618,.134,.131,navy)
    box(8.74,.869,s*3.588,13.672,.078,.104,white)
    for(const y of [3.742,3.982,4.277,4.527])box(8.11,y,s*3.354,10.751,.046,.047,white)
    for(let j=0;j<12;j++)box(2.78+.953*j,4.047,s*3.353,.049,1.013,.049,white)
    for(const x of [7.269,14.962]){
      f.solid(x,sea+3.705,s*3.427,new T.TorusGeometry(.311,.073,8,32),0xcc3520)
      for(const d of S)box(x+d*.314,3.71,s*3.437,.176,.091,.157,white)
    }
    // Stairs and raked handrails at the open stern.
    for(let i=0;i<10;i++)box(1.287+i*.221,1.752+i*.189,2.696*s,.269,.069,.932,steel)
    for(const v of [0,.731])box(2.284,2.785+v,s*3.218,3.078,.055,.055,white,.695)
    for(const u of [1.135,2.259,3.409])box(u,2.074+(u-1.13)*.856,s*3.219,.038,1.09,.038,white)
    for(let i=0;i<6;i++)box(16.534+.527*i,2.213,s*3.074,.055,1.086,.055,white)
    for(const y of [1.948,2.308,2.72])box(17.834,y,s*3.079,2.73,.047,.059,white)
    for(const j of [0,1,2])box(13.217+j*.93,4.226,s*2.341,.104,1.091,.099,white)
    for(let i=0;i<5;i++)for(const d of [.74,1.672,2.574]){
      box(6.113+i*1.069,3.89,d*s,.523,.108,.555,navy)
      box(5.862+i*1.069,4.051,d*s,.069,.394,.539,navy,.08)
    }
    box(4.375,4.199,2.064*s,1.743,1.213,1.549,0xd6a453)
    for(let j=0;j<3;j++)box(3.787+.563*j,4.199,2.064*s,.046,1.256,1.577,cream)
  }
  box(14.101,3.829,0,3.914,.512,4.742,white)
  box(14.101,4.392,0,3.784,.692,4.639,glassBlue)
  for(let i=0;i<=4;i++)box(15.992,4.404,-2.313+1.151*i,.081,.731,.067,white,-.045)
  box(14.073,4.786,0,4.427,.202,5.049,white)
  f.column(14.777,sea+6.186,.16,.039,.058,2.808,steel,8)
  box(14.777,6.27,.162,.896,.064,.057,steel)
  f.ball(14.777,sea+7.547,.164,.079,.131,.077,white)
  // Raised boarding ramp and its short open rails.
  box(-1.697,1.662,0,3.647,.12,2.961,steel,.239*-1)
  for(let i=0;i<19;i++)box(-i*.187,1.339+i*.046,0,.062,.054,2.966,trim,-.239)
  for(const s of S){
    for(let j=0;j<5;j++)box(-3.413+j*.851,2.623-j*.208,s*1.446,.05,1.058,.052,white)
    for(const y of [2.276,2.723])box(-1.715,y,1.446*s,3.556,.057,.058,white,-.239)
  }
  w.flush()
  const meshes=w.groups.slice(first)
  w.tick(t=>{
    const dy=.046*Math.sin(1.46*t)+.021*Math.sin(t*2.533)
    for(const mesh of meshes){
      mesh.matrix.makeTranslation(0,dy,0)
      mesh.matrixWorldNeedsUpdate=true
    }
  })
}

function canopy(f,x,d,y){
  for(const a of S)for(const b of S){
    const u=x+a*1.926,v=d+b*1.927
    const [X,Z]=f.at(u,v),h=f.w.ground(X,Z)
    f.column(u,(y+2.65+h)/2,v,.042,.042,y+2.65-h,steel,8)
    f.w.block(X,Z,.109,.109)
    f.box(u,h+.07,v,.254,.128,.251,navy)
  }
  f.solid(x,y+3.024,d,new T.CylinderGeometry(.073,2.854,.821,4,1,false,Math.PI/4),white)
  for(const s of S){
    f.box(x,y+2.489,d+s*1.998,4.019,.289,.051,white)
    f.box(x+s*1.992,y+2.489,d,.051,.289,3.987,white)
  }
  board(f,x,y+2.491,d+2.029,3.924,.262,'SLIEMA  VALLETTA  SLIEMA  FERRY','#f1f0eb','#202f48')
}

export function landing(w,front){
  const a=[367.16,-318.28],b=[381.72,-333.12]
  const start=w.colliders.length
  mooredFerry(w,front,a,b)
  const f=annaFrame(w,front(a,b))
  for(const x of [1.618,7.269,13.744,19.495]){
    const [X,Z]=f.at(x,.664),y=w.ground(X,Z)
    f.box(x,y+.052,.664,.447,.156,.389,0x414346)
    f.column(x,y+.21,.664,.141,.154,.366,dark,12)
    f.column(x,y+.389,.664,.228,.181,.107,dark,12)
    w.block(X,Z,.455,.407,f.yaw,.433)
  }
  for(const x of [3.68,9.248,14.763,18.471]){
    f.solid(x,-46.91,-.185,new T.TorusGeometry(.394,.168,9,24),0x202329)
    for(const s of S)f.bar(x+.208*s,-46.569,-.142,.05,.884,.047,steel,.12*s)
  }
  // Queue canopies run parallel to the berth. The seaward aisle remains
  // clear to walk the length of the boat or turn back up the hill.
  for(const x of [7.56,11.666,15.772])canopy(f,x,6.884,-46.178)
  for(const x of [7.559,15.761]){
    const y=-46.194
    for(let j=0;j<4;j++)f.bar(x,y+.424,7.584+j*.134,2.516,.09,.107,0x415258)
    for(let j=0;j<3;j++)f.bar(x,y+.604+j*.133,8.059,2.516,.092,.078,0x415258)
    for(const k of S)f.bar(x+k*.917,y+.236,7.773,.121,.451,.359,steel)
    const [X,Z]=f.at(x,7.8)
    w.block(X,Z,2.476,.504,f.yaw,.884)
  }
  f.finish()
  for(const b of w.colliders.slice(start))b.ferryLanding=true
}
