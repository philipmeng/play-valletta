import * as T from 'three'
import {annaFrame,annaWire as wire} from './annaStreet.js'
import {shopText,trim,consoleBracket} from './melitaShops.js'
import {arc,crown} from './merchantsStone.js'
import {glass,surface} from './storefront.js'

// OSM 404358695, e0 towards St Paul. Along Merchants the full e7 frame
// runs towards this corner. Keep the two corner apertures apart in
// plan, and leave the change in roof at 35.46 to no. 173.
export const melitaClarksCuts=[
  [3.036,2.73,1.248,3.797],[7.607,2.58,1.637,3.786],
  [12.052,2.516,1.526,3.808],[16.486,2.707,1.253,3.775],
  [20.581,1.456,.869,3.087],[22.946,1.019,.66,2.926],[25.081,1.302,.763,3.034],
  [28.308,1.518,1.018,3.313],[30.985,1.275,.794,3.206],[33.724,1.484,1.115,3.29]
]
export const melitaClarksCornerCuts=L=>[[L-6.62,2.655,1.22,3.936],[L-2.76,2.712,1.22,3.869]]

const S=[-1,1],pale='light',stone='stone',forest=0x16463c,teal=0x205144,ink=0x1d2728,
  pine=0x1e382e,jade=0x356151,glassGrey=0x474944,putty=0x9d9789,ochre=0xb18b5e,
  lime=0xe1d7c4,milk=0xe5e1d8,brass=0xb59a67,black=0x191c1b,iron=0x303533
// Existing gallery glazing samples. Individual lights, never the whole
// balcony. The highlight on each pane follows the player's viewing angle.
const panes=[
  ['prv-angle',1920,1280,[671,719,691,715,689,766,670,776]],
  ['prv-angle',1920,1280,[684,776,701,770,700,810,684,815]],
  ['sw-priory-west',398,534,[310,135,355,113,357,254,316,264]],
  ['sw-priory',354,475,[97,153,135,177,135,299,96,293]]
]
function pane(f,x,y,z,b,h,i){
  f.bar(x,y+h/2,z-.03,b,h,.046,glassGrey)
  surface(f,panes[i%4],x,y,z,b,h)
}
function course(f,a,b,y,dp=.23){
  f.box((a+b)*.5,y-.086,dp*.35,b-a,.19,dp*.8,stone)
  f.box((a+b)*.5,y+.051,dp*.48,b-a+.017,.095,dp,pale)
}
function lantern(f,x,y){
  f.bar(x,y-.105,.049,.119,.435,.092,iron)
  f.bar(x,y+.02,.472,.041,.047,.913,ink)
  f.bar(x,y-.145,.394,.038,.038,.736,iron,0,-.48)
  const v=y-.182,d=.823
  f.column(x,v+.266,d,.056,.341,.193,ink,4)
  f.column(x,v+.408,d,.026,.064,.118,iron,7)
  f.column(x,v-.045,d,.297,.198,.423,milk,4)
  for(const [a,b]of [[0,1],[1,0],[0,-1],[-1,0]]){
    f.bar(x+a*.25,v-.04,d+b*.25,.033,.461,.029,ink,-a*.23,b*.23)
  }
  f.column(x,v-.267,d,.23,.109,.066,iron,4)
  f.ball(x,v-.326,d,.046,.069,.046,iron,7)
}
function sash(f,x,y,b,h,paint,open=0,style=0){
  f.box(x,y+h/2,.014,b+.151,h+.079,.124,'dark')
  const sill=style===2?.166:.13,head=y+h
  f.box(x,y-.065,sill,b+.342,.14,sill*2.24,pale)
  f.box(x,y-.185,sill*.72,b+.18,.108,sill*1.63,stone)
  for(const s of S){
    f.box(x+s*(b/2+.104),y+h/2,.069,.145,h+.175,.178,stone)
    f.box(x+s*(b/2+.029),y+h/2,.119,.056,h+.074,.098,pale)
  }
  if(style===1){
    arc(f,x,head-.052,.083,b+.13,.18,.138,.212,pale)
    arc(f,x,head-.061,.164,b+.354,.307,.052,.232,stone)
    f.box(x,head-.018,.139,b+.188,.099,.115,pale)
  }else{
    f.box(x,head+.09,.09,b+.344,.185,.193,stone)
    f.box(x,head+.228,.162,b+.561,.104,.351,pale)
    if(style===2){
      f.box(x,head+.418,.081,b+.34,.379,.184,stone)
      f.ball(x,head+.448,.178,.212,.116,.029,0xcfc1a5,12)
      arc(f,x,head+.464,.182,b+.406,.19,.097,.352,pale)
    }else for(const s of S)f.box(x+s*b*.491,head+.117,.171,.15,.19,.206,stone)
  }
  const c=style===2?milk:style===1?putty:pine
  if(open||style===1){
    pane(f,x,y,.094,b,h,Math.round(x))
    glass(f.w,f,x,y,.116,b,h)
    trim(f,x,y+h/2,.145,b,h,.061,c)
    f.bar(x,y+h/2,.136,.055,h,.058,c)
    f.bar(x,y+h*.746,.134,b,.059,.051,c)
  }
  if(style===1)return
  for(const s of S){
    // At 172 the leaf to the right is hidden behind the gallery case.
    if(open===3&&s===1)continue
    const off=open>=2||open===s
    const u=x+s*(off?.743:.246)*b,w=b*.475
    f.bar(u,y+h/2,.189,w,h,.065,off?pine:ink)
    trim(f,u,y+h/2,.229,w,h,.054,paint)
    f.bar(u,y+h/2,.239,w,.066,.05,paint)
    for(const v of [.117,.869])f.bar(x+s*b*.489,y+v*h,.265,.038,.106,.049,iron)
    for(let j=0,n=Math.floor(h/.092);j<n;j++)
      f.bar(u,y+(j+.5)*h/n,.239,w-.069,.05,.068,paint,0,.466)
  }
}
function ledge(f,x,y,b,d,n,mode=0){
  f.box(x,y-.081,d/2,b+.127,.162,d+.099,pale)
  f.box(x,y-.184,d/2,b+.047,.061,d+.067,stone)
  for(let k=0;k<n;k++){
    const a=x+(k/(n-1)-.5)*(b-(mode?.42:.359))
    if(mode){
      f.box(a,y-.425,d*.495,.233,.426,d,stone)
      f.box(a,y-.608,d*.463,.271,.096,d*.921,pale)
      f.box(a,y-.703,d*.196,.239,.154,d*.426,stone)
    }else{
      consoleBracket(f,a,y-.207,d-.058,.227,.686)
      for(let j=-1;j<=1;j++)f.bar(a+.057*j,y-.652,.347,.019,.274,.067,0xc3b7a5,0,.604)
    }
  }
}
// The enclosed ends of the Clarks balcony are timber cases.
// The lower houses have quite different aprons, even on the same axis.
function boxGallery(f,x,y,b,h,d,n,paint,bead,kind=0){
  const lo=h*.293,mid=h*.761,step=b/n
  f.bar(x,y+lo/2,d/2,b,lo,d,paint)
  if(kind===2){
    f.bar(x,y+lo/2,d+.007,b-.084,lo-.079,.041,0x9f9278)
    for(let k=0;k<=18;k++)f.bar(x+b*.933*(k/18-.5),y+lo/2,d+.065,.04,lo-.077,.076,k%3?0x675c50:0x594a3d)
    for(const v of [.124,lo-.091])f.bar(x,y+v,d+.054,b-.077,.034,.068,0x493f36)
  }else if(kind===3){
    f.bar(x,y+lo/2,d+.003,b-.136,lo-.154,.025,0x4a7763)
    trim(f,x,y+lo/2,d+.045,b-.194,lo-.192,.057,bead)
    f.bar(x,y+lo*.48,d+.109,.051,lo*.761,.062,teal)
    for(const s of S)wire(f,[[x+s*.17,y+.13,d+.102],[x+s*.21,y+.31,d+.102],
      [x+s*.354,y+.4,d+.102],[x+s*.396,y+.524,d+.102],[x+s*.33,y+.667,d+.102]],.043,forest)
  }else if(!kind){
    // On Merchants this is one long case with a sequence of narrow panels.
    const panels=n>=7?n/2:3
    for(let i=0;i<panels;i++){
      const wide=panels===3&&i===1,B=(panels===3?(wide?.478:.21):1/panels-.026)*b
      const u=x+b*(panels===3?(i-1)*.364:(i+.5)/panels-.5)
      trim(f,u,y+lo*.501,d+.026,B,lo*.714,.057,bead)
      trim(f,u,y+lo*.501,d+.061,B-.106,lo*.714-.131,.04,paint)
      f.bar(u,y+lo*.501,d+.043,B-.188,lo*.714-.208,.045,bead)
    }
  }
  const seed=Math.floor(x+y)
  for(let i=0;i<n;i++){
    const u=x+step*(i+.5-n/2)
    if(kind===3&&i===2){
      f.bar(u,y+(mid+lo)/2,.074,step,mid-lo,.089,black)
      for(const s of S)f.bar(u+s*(step/2-.014),y+(mid+lo)/2,d/2,.029,mid-lo,d-.084,pine)
    }else pane(f,u,y+lo,d-.063,step,mid-lo,seed+i)
    pane(f,u,y+mid,d-.063,step,h-mid,seed+i+1)
  }
  if(kind===3){
    for(const s of S)glass(f.w,f,x+s*step*1.5,y+lo,d-.024,step*2-.06,h-lo)
    glass(f.w,f,x,y+mid,d-.024,step,h-mid)
  }else glass(f.w,f,x,y+lo,d-.024,b-.068,h-lo)
  for(let i=0;i<=n;i++)f.bar(x+step*(i-n/2),y+(lo+h)*.5,d,.066,h-lo,.103,paint)
  for(const s of S){
    const u=x+s*(b/2-.012)
    f.bar(u,y+h/2,d*.5,.036,h,d,paint)
    f.bar(u+s*.024,y+(lo+h)/2,d*.478,.022,h-lo-.075,d-.175,glassGrey)
    for(const p of [.054,.842])f.bar(u+s*.019,y+h/2,d*p,.075,h,.074,bead)
    for(const a of [lo,mid,h])f.bar(u+s*.021,y+a,d/2,.065,.064,d,bead)
  }
  for(const [v,t,r,c]of [[.051,.085,.074,paint],[lo,.107,.096,bead],
    [lo+.074,.045,.053,paint],[mid,.068,.054,paint],[h,.101,.083,bead],
    [h+.093,.086,.16,paint],[h+.157,.061,.201,kind===1?0x635948:bead]])
    f.bar(x,y+v,d*.485,b+r,t,d+r,c)
  if(kind===2){
    for(const t of [.5,1.5,2.5,3.5])f.bar(x+b*(t/4-.5),y+(lo+mid)/2,d,.25*b-.07,.033,.042,putty)
    for(const s of S)for(let i=0;i<6;i++)f.bar(x+s*(b*.5+.052),y+lo*.5,d*(i+.5)/6,.067,lo-.067,.035,0x584c41)
  }
  if(kind===1||kind===2)for(let i=0,k=Math.floor(b/.11);i<k;i++)
    f.bar(x+b*((i+.5)/k-.5),y+h+.167,d+.078,.074,.052,.151,kind===1?0x756552:putty)
}

function balcony(f,x0,x1,y){
  const m=(x0+x1)/2,b=x1-x0,d=1.004,n=Math.round(b/.182)
  for(const [v,t]of [[.068,.041],[.198,.027],[.767,.021],[.986,.043],[1.112,.052]])
    f.bar(m,y+v,d,b,t,t+.012,pine)
  for(let i=0;i<=n;i++){
    const u=x0+i*b/n,r=b/n/2
    f.bar(u,y+.51,d,.023,.968,.024,forest)
    if(i===n)break
    for(const s of S){
      f.bar(u+r+s*r*.52,y+.862,d,.022,.247,.024,forest,s*.396)
      f.bar(u+r+s*r*.55,y+.178,d,.019,.106,.024,pine,-s*.814)
    }
    f.bar(u+r,y+.967,d,.022,.22,.026,forest)
  }
  for(const u of [6.161,9.855,13.242]){
    f.bar(u,y+1.727,d,.032,1.426,.035,jade)
    f.bar(u,y+2.44,.51,.034,.031,.98,jade)
    f.bar(u,y+2.284,.799,.036,.037,.506,jade,0,.72)
  }
  for(const [j,u]of [5.076,6.255,8.256,11.677,13.73].entries()){
    const a=y+.345+(j%2)*.061
    f.bar(u,a,.509,.899,.578,.397,0xc3bfb2)
    f.bar(u-.092,a,.712,.594,.499,.02,0x696d66)
    f.ball(u-.092,a,.732,.215,.215,.028,iron,10)
    for(let i=0;i<12;i++)f.bar(u-.092,a+.044*(i-5.5),.766,.566,.012,.024,0xaaa99e)
    f.bar(u+.295,a+.111,.712,.176,.084,.03,j===3?0x98674c:0x735348)
  }
}

// Recover the two shoulders from the rectangular shell cut, so the arch
// overhead has the full depth of the reveal when seen from below.
function surround(f,cut,rise,kind=0){
  const [x,b,d,h]=cut,y=f.grade(x),head=y+h-rise
  const q=new T.Shape().moveTo(-b/2,rise+.037)
  q.lineTo(b/2,rise+.037)
  for(let j=0;j<=23;j++){
    const a=Math.PI*j/23
    q.lineTo(Math.cos(a)*b/2,Math.sin(a)*rise)
  }
  q.closePath()
  f.solid(x,head,-d+.016,new T.ExtrudeGeometry(q,{depth:d+.018,bevelEnabled:false}),kind===1?stone:pale)
  const floor=kind===1?.101:kind===3?.089:.048
  f.box(x,y+floor-.126,-d*.5+.029,b+.022,.252,d+.078,pale)
  for(const s of S){
    f.box(x+s*(b/2-.012),y+(h-rise)/2,-d*.5,.043,h-rise+.041,d,kind===0?pale:stone)
    if(kind===1){
      f.box(x+s*(b/2+.107),head-.049,.056,.214,.194,.154,stone)
    }else{
      f.box(x+s*(b/2+.052),y+(h-rise)/2,.052,.137,h-rise+.054,.168,pale)
      f.box(x+s*(b/2+.137),y+(h-rise)/2,.055,.055,h-rise+.026,.112,stone)
      if(kind===2)f.box(x+s*(b/2+.104),head-.04,.102,.275,.141,.223,pale)
    }
  }
  if(kind===1){
    // Deep square rustication and a hanging wedge, without a hood.
    const cap=new T.Shape().moveTo(-.168,0).lineTo(.168,0).lineTo(.263,.315).lineTo(-.263,.315)
    f.solid(x,y+h-.048,.026,new T.ExtrudeGeometry(cap,{depth:.083,bevelEnabled:false}),stone)
    f.box(x,y+h+.143,.028,b+.501,.222,.123,stone)
  }else{
    arc(f,x,head,.055,b,rise,.128,.173,pale)
    arc(f,x,head,.101,b+.218,rise+.111,.049,.111,stone)
    if(kind===2){
      // Broad dropped ends of the two hoods, with three nested bands.
      for(const [q,v,c]of [[0,.154,stone],[.112,.212,pale],[.192,.279,stone]]){
        arc(f,x,head+.394,v/2,b+.45+q*2,.465+q,.105,v+.112+q/2,c)
        for(const s of S)f.box(x+s*(b/2+.297+q),head+.442,v/2,.201,.103,v+.156+q/2,c)
      }
    }
  }
  return [y,head]
}

function display(f,x,y,d,k){
  // Small, individual pairs of shoes on staggered stands. Shapes, colours
  // and shelf heights beyond the floor-to-ceiling glass are interpretive.
  const c=[0x734c35,0xf4eade,0xa5794b,0x313132,0xb6ae9e,0x5b3b2c,0x533b35][k%7]
  for(const s of S){
    const u=x+s*.036,z=d+s*.054
    f.ball(u,y+.026,z,.158,.021,.058,k%3?0xc2a480:0xe1dcd3,7)
    f.ball(u,y+.059,z,.15,.049,.054,c,8)
    f.bar(u+.073,y+.091,z,.127,k%4===2?.128:.059,.095,c)
    f.bar(u+.067,y+(k%4===2?.157:.121),z,.069,.009,.055,0x392f2a)
    for(let i=0;i<3;i++)f.bar(u-.039+i*.018,y+.104,z,.007,.008,.067,k%2?putty:creamLace)
  }
}
const creamLace=0xdfd2b5
function boutique(f,cut,index){
  const [x,b,d,h]=cut,[y,spring]=surround(f,cut,.398),z=-d+.053
  const shut=index===3,entry=index===4||index===2
  f.bar(x,y+h/2,z-.027,b,h,.041,shut?0x343834:0xb3a492)
  for(const s of S){
    f.bar(x+s*(b*.5-.042),y+h*.437,-d*.5,.041,h*.872,d-.029,0xd9d3c6)
    f.bar(x+s*(b*.5-.063),y+h*.43,-.057,.054,h*.856,.091,0x5e5952)
  }
  f.bar(x,y+.118,-.083,b-.036,.122,.179,putty)
  f.bar(x,spring-.161,z+.031,b-.113,.16,.092,0xcfc4ae)
  if(!shut){
    f.bar(x,y+1.369,z+.031,b*.869,2.492,.055,index%2?0x75685b:0x8b8377)
    for(let j=0;j<4;j++){
      const v=y+.364+j*.551
      f.bar(x,v,z+.147,b*.849,.067,.262,j===0?0xc8b296:0xe7dece)
      f.bar(x,v-.033,z+.245,b*.837,.012,.024,0xffdfad)
      for(let k=-1;k<=1;k++)if((2*j+index+k)%5!==1)
        display(f,x+.713*k,v+.046,z+.173,index*2+k+5+j)
    }
    if(!entry){
      for(const s of S){
        const u=x+s*b*.274,m=.276+(.5+.5*s)*.387
        f.bar(u,y+.09+m/2,-.397,.433,m,.417,s<0?0xd4c7b1:0xb2a496)
        display(f,u,y+.103+m,-.384,index+3+s)
      }
    }else{
      f.bar(x,y+1.487,-d*.897,.771,2.801,.077,0x504943)
      f.bar(x,y+1.497,-d*.897+.055,.701,2.693,.053,0x70665d)
      for(const s of S){
        f.bar(x+s*b*.326,y+1.427,-.067,.041,2.702,.074,iron)
        f.bar(x+s*.081,y+1.328,-.009,.032,.512,.042,brass)
      }
      f.bar(x,y+2.788,-.077,b-.104,.048,.058,iron)
    }
  }
  // Narrow horizontal steel screen on the last opening. The first
  // window has a lighter, more widely spaced perforated screen behind it.
  if(shut||index===0){
    const r=shut?-.762:-.881,m=shut?35:27
    for(let k=0;k<m;k++)f.bar(x,y+.186+k*(h-.701)/m,r,b-.145,shut?.038:.019,.028,shut?0x949895:0xaca99e)
    for(let k=0,n=shut?2:19;k<n;k++)
      f.bar(x+b*.907*((k+.5)/n-.5),y+1.69,r+.007,shut?.022:.011,3.087,.035,0x777a76)
  }
  glass(f.w,f,x,y+.087,-.052,b-.071,spring-y-.064)
  if(index===0||index===1||index===5){
    f.bar(x,spring-.035,-.273,b-.134,.438,.062,0x45413a)
    shopText(f,x,spring-.007,-.016,b*.623,.52,'Clarks','#fff6da',null,'italic bold 1em "Brush Script MT", cursive')
  }
}
function shopLevel(f,a,b,plans,corner,base){
  let prev=a
  const g=base-.274,tone=0xcbbfb0
  const plaster=(l,r,y)=>f.bar((l+r)/2,(g+y)/2,.013,r-l,g-y,.065,tone)
  for(const [k,cut]of plans.entries()){
    const [x,w,,h]=cut,l=x-w/2,r=x+w/2
    plaster(prev,l,f.grade((prev+l)/2)-.35)
    plaster(l,r,f.grade(x)+h+.026)
    boutique(f,cut,k+(corner?4:0))
    prev=r
  }
  plaster(prev,b,f.grade(b)-.396)
  course(f,a,b,base-.281,.264)
  if(corner){
    lantern(f,b-.876,base+.949)
    const x=b-.626,y=f.grade(x)
    f.bar(x,y+3.005,.133,1.066,.302,.065,milk)
    shopText(f,x,y+3.014,.169,.969,.169,'TRIQ IL-MERKANTI','#34312b')
    f.bar(x,y+2.691,.115,1.011,.191,.066,ink)
    shopText(f,x,y+2.693,.156,.957,.122,'ST. JAMES’S CHURCH','#ede7d7')
  }else{
    lantern(f,14.352,base-1.188)
    for(const a of [5.58,9.012,10.32,13.44]){
      for(let i=0;i<4;i++)f.bar(a,base-.719+i*.033,.058,.212,.017,.016,0x75685f)
    }
  }
}
function clarks(f,top,corner){
  const a=corner?f.L-8.9182:0,b=corner?f.L:19.26,base=top-14.962
  shopLevel(f,a,b,corner?melitaClarksCornerCuts(f.L):melitaClarksCuts.slice(0,4),corner,base)
  crown(f,a,b,top,.407)
  for(let j=0;j<3;j++){
    const y=base+[0,4.903,9.761][j],h=[3.298,3.254,3.081][j],d=j===0?1.081:.978
    if(j)course(f,a,b,y-.116)
    if(corner){
      const x=a+2.965
      ledge(f,x,y,5.481,d,7)
      boxGallery(f,x,y,5.331,h,d,8,j===1?forest:teal,jade)
      sash(f,b-2.034,y+.126,1.211,h-.483,j===2?jade:forest,j===1?1:0)
    }else{
      if(!j)ledge(f,9.944,y,17.477,d,17)
      for(const x of [2.832,17.065]){
        if(j)ledge(f,x,y,3.199,d,3)
        boxGallery(f,x,y,3.113,h,d,4,j===2?teal:forest,jade)
      }
      for(const [i,x]of [6.31,9.924,13.56].entries()){
        sash(f,x,y+(j?.157:.048),j?1.386:1.479,h-(j?.537:.172),
          j===2?0x45705a:forest,j===2?0:j===1&&i===0?1:2)
        if(j===1)for(const s of S)f.box(x+s*.564,y-.141,.163,.167,.366,.312,stone)
      }
      if(!j)balcony(f,4.369,15.535,y)
    }
  }
}

export function melitaClarksCorner(w,face,top){
  const f=annaFrame(w,face)
  clarks(f,top,true)
  f.finish()
}

function door(f,k){
  const cut=melitaClarksCuts[k],[x,b,d,h]=cut,low=k<7,r=b*.493
  const [y,spring]=surround(f,cut,r,low?1:2),z=-d+.096,H=spring-y-.091
  const color=k===4?0x235041:k===6?0x285241:k===7?0x2e3c35:0x643021
  const edge=k===4?jade:k===6?0x44604e:k===7?0x475044:0x774335
  f.bar(x,y+h*.5,z-.076,b,h,.049,0x1b1918)
  // The inner fan at 172 sits behind a second, deeply moulded arch.
  arc(f,x,spring,z+.013,b-.158,r-.083,.071,.081,edge)
  f.bar(x,spring-.014,z+.045,b,.107,.117,ink)
  if(!low){
    for(let i=1;i<=8;i++){
      const a=Math.PI*i/9
      f.bar(x+.437*r*Math.cos(a),spring+.437*r*Math.sin(a),z+.013,.877*r,.025,.036,iron,a)
    }
    arc(f,x,spring,z+.015,b*.42,.42*r,.022,.03,iron)
  }
  f.bar(x,y+.086+H/2,z-.029,b-.067,H,.081,color)
  trim(f,x,y+.086+H/2,z+.014,b-.094,H-.045,.055,edge)
  if(k===6){
    f.bar(x,y+1.016,z+.045,.229,.06,.026,ink)
    f.bar(x,y+1.041,z+.072,.254,.019,.047,brass)
    f.ball(x+b*.346,y+1.083,z+.049,.036,.035,.034,brass,7)
    for(let i=0;i<9;i++)f.bar(x+(i%5-2)*.143,y+.18+Math.sin(i*.79)*.055,z+.019,.019,.114,.014,edge)
    shopText(f,x-b/2-.292,y+1.347,.094,.221,.191,'169','#4d3e2c',null,'bold 1em Georgia')
  }else{
    for(const s of S){
      const a=x+s*b*.224
      if(k===4){
        pane(f,a,y+.633,z+.031,b*.345,H-.795,s<0?3:0)
        glass(f.w,f,a,y+.625,z+.042,b*.347,H-.78)
        trim(f,a,y+.633+(H-.795)/2,z+.062,b*.344,H-.775,.052,edge)
      }else{
        for(const [t,q]of [[.196,.245],[.727,.41]]){
          trim(f,a,y+H*t+.107,z+.041,b*.353,H*q,.046,edge)
          trim(f,a,y+H*t+.107,z+.035,b*.353-.108,H*q-.12,.017,ink)
        }
        f.bar(a,y+H*.473,z+.031,b*.254,.047,.031,black)
      }
      f.ball(x+s*.085,y+1.184,z+.089,.045,.042,.042,brass,8)
      f.bar(x+s*.085,y+1.117,z+.049,.056,.198,.026,0x654e31)
    }
    f.bar(x,y+.088+H/2,z+.046,.064,H-.02,.061,edge)
  }
  if(k===9){
    f.bar(x-b/2-.235,y+1.267,.065,.166,.412,.073,ink)
    for(const v of [1.182,1.266,1.353])f.ball(x-b/2-.235,y+v,.109,.021,.021,.012,milk,6)
  }
}
function lowHouse(f){
  const a=19.26,b=26.27,top=12.24,base=top-3.744
  door(f,4);door(f,6)
  const [x,B,d,h]=melitaClarksCuts[5],y=f.grade(x),z=-d+.057
  // In the low house the central opening is a window, including a deep
  // sill above the street and a small roll box behind the brackets.
  f.box(x,y+.334,-d/2,B,.891,d+.036,stone)
  f.box(x,y+.789,-d/2+.062,B+.082,.105,d+.164,pale)
  f.bar(x,y+1.888,z,B,h-.709,.073,pine)
  f.bar(x,y+h-.216,z+.108,B,.46,.25,0x847460)
  for(let i=0;i<29;i++)f.bar(x,y+.855+.057*i,z+.059,B-.061,.05,.059,i%6?0x444940:0x50534a)
  for(const s of S)f.bar(x+s*(B/2-.037),y+1.858,z+.104,.047,2.122,.098,putty)
  f.bar(x,y+1.548,z+.104,.118,.047,.062,brass)
  course(f,a,b,base+.016,.142)
  for(const u of [20.575,25.099])sash(f,u,base+.063,1.118,2.383,0x354b3b)
  ledge(f,x,base,2.339,.922,3,1)
  boxGallery(f,x,base,2.279,2.543,.946,3,0x203a31,0x304938,1)
  crown(f,a,b,top,.325)
  lantern(f,b-.111,base+.566)
  for(const u of [19.433,19.757]){
    f.bar(u,base-.384,.107,.249,.339,.163,milk)
    f.bar(u,base-.296,.195,.191,.082,.03,0xa22b29)
    f.bar(u,base-.386,.191,.187,.077,.024,putty)
  }
  for(const [i,k]of [23.847,24.001].entries())f.bar(k,y+1.653-i*.199,.043,.227,.109,.079,0x776556)
  wire(f,[[19.221,base-.146,.117],[20.952,base-.259,.169],[22.99,base-.187,.193],
    [24.66,base-.251,.169],[26.355,base-.115,.184]],.022,0x4a443b,14)
}
function redBlind(f){
  const cut=melitaClarksCuts[8],[x,b,d,h]=cut,[y]=surround(f,cut,.248,3),z=-d+.095
  f.bar(x,y+h/2,z-.056,b,h,.107,0x431611)
  for(let i=0;i<39;i++)f.bar(x,y+.106+.078*i,z+.008,b-.077,.072,.049,
    [0x78302a,0x722820,0x692522,0x762a26,0x6d2622][i%5])
  for(const s of S)f.bar(x+s*(b*.5-.052),y+1.532,z+.012,.081,2.901,.096,0x4c271f)
  // Sunflower and the surviving small painted line on the closed blind.
  const mid=y+1.371,orange=0xbd8230
  for(let j=0;j<23;j++){
    const a=2*Math.PI*j/23
    f.bar(x+Math.cos(a)*.272,mid+Math.sin(a)*.272,z+.036,j%2?.164:.22,.043,.007,
      j%3?0xc4963c:0xb88030,a+.159)
  }
  f.ball(x,mid,z+.038,.216,.216,.009,orange,16)
  f.ball(x,mid,z+.043,.167,.168,.008,0x874826,15)
  const spiral=[]
  for(let j=0;j<26;j++){
    const a=j*.581,r=.011+j*.00531
    spiral.push([x+r*Math.cos(a),mid+r*Math.sin(a),z+.058])
  }
  wire(f,spiral,.017,orange,37)
  shopText(f,x,y+1.892,z+.041,1.02,.086,'ASQUITH & SOMERSET','#c79571',null,'1em Georgia')
  for(let i=12;i<=24;i++)f.bar(x,y+.145+.078*i,z+.075,b-.097,.009,.004,0x50221c)
}
function tallHouse(f){
  const a=26.27,b=35.46,x=30.985,top=17.08,lo=top-8.462,hi=top-4.263
  door(f,7);redBlind(f);door(f,9)
  const y=f.grade(a+.45)
  // Small blind panel with a curved hood between the buildings.
  f.box(a+.456,y+1.392,.041,.644,1.105,.128,pale)
  f.bar(a+.456,y+1.399,.125,.476,.901,.059,0x8a8a7b)
  f.box(a+.456,y+.865,.12,.763,.112,.271,stone)
  arc(f,a+.456,y+1.922,.168,.622,.085,.071,.22,pale)
  f.box(a+.456,y+1.989,.136,.699,.111,.208,pale)
  for(const [k,u]of [28.313,33.758].entries()){
    sash(f,u,lo+.237,1.343,2.076,putty,0,1)
    sash(f,u,hi+.129,1.313,2.378,jade,k?0:3,2)
  }
  course(f,a,b,hi+.012,.212)
  ledge(f,x,lo,2.499,.946,3,1)
  boxGallery(f,x,lo,2.51,2.786,.966,4,0x655f54,0x8e8b7e,2)
  ledge(f,x,hi,2.841,.993,3,1)
  boxGallery(f,x,hi,2.847,2.976,1.018,5,teal,0x365e51,3)
  f.bar(x,lo-.301,.936,.087,.235,.086,iron)
  f.bar(x,lo-.452,1.029,.388,.079,.241,iron,0,.474)
  f.bar(x,lo-.489,1.011,.319,.04,.188,milk,0,.474)
  f.bar(x-1.402,lo+1.649,.27,.149,.632,.567,0x817e69)
  f.bar(x-1.402,lo+1.653,.556,.118,.421,.035,0xb1ad9e)
  const pipe=b-.183,g=f.grade(pipe)
  f.column(pipe,(g+top)/2,.142,.063,.063,top-g,0x938c7d,10)
  for(let i=0;i<9;i++)f.column(pipe,g+.294+1.518*i,.142,.082,.082,.081,0xaca797,10)
  f.bar(pipe-.196,lo-.256,.145,.219,.313,.193,putty)
  wire(f,[[a,lo-.24,.117],[28.73,lo-.339,.116],[30.85,lo-.296,.198],
    [33.49,lo-.344,.146],[pipe-.21,lo-.327,.229],[pipe-.15,lo-1.039,.235],[pipe-.092,lo-.496,.242]],.021,iron,22)
  wire(f,[[28.297,hi+.014,.221],[28.186,hi-.765,.268],[27.968,lo+.144,.33],
    [27.651,lo+.533,.297],[27.643,lo+1.441,.214]],.011,0xbfb497,22)
  crown(f,a,b,top,.293)
}
export function melitaClarks(w,face,top){
  const f=annaFrame(w,face)
  clarks(f,top,false)
  lowHouse(f)
  tallHouse(f)
  f.finish()
}
