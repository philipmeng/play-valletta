import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {arc} from './merchantsStone.js'
import {surface,glass} from './storefront.js'

// Below the counterguard, the older buildings are in two different
// ditches. The Triton information centre alone is at the plaza datum.
const stables=243915130,laundry=243915131,coach=243915132,pavilion=1120043114
const office=1334246748,stand=730429482,club=730429483
const iron=0x252c2b,weather=0x645f50
const bronze=0x45372d,cream=0xece4d2,navy=0x284359
const pale='light',stone='stone',old='dark',rough='rough',S=[-1,1]
const plans={
  [stables]:[[],[],[],[]],
  [coach]:[[],[],[[9.81,2.286,.603,2.843],[21.871,2.781,.728,2.812],
    [25.575,1.339,.612,2.92],[29.027,2.857,.681,2.936]],[]],
  [laundry]:[
    [[3.032,1.39,.594,2.582],[10.64,3.547,.687,2.82]],
    [[4.039,2.626,.585,2.627],[16.791,1.391,.511,2.396],[26.715,2.444,.653,2.581]],
    [[4.825,1.512,.522,2.365],[17.957,2.53,.668,2.7]],
    [[4.107,2.389,.615,2.473]],[],
    [[7.079,1.316,.487,2.541],[21.429,2.854,.596,2.819]],[],
    [[7.827,1.565,.492,2.341],[25.493,2.79,.515,2.48],[47.488,1.451,.466,2.214]],
    [[6.306,2.347,.588,2.579]],
    [[3.546,2.31,.562,2.456],[12.443,1.281,.498,2.334],[23.181,2.441,.602,2.55],
     [36.129,2.132,.623,2.688],[45.053,1.282,.469,2.501],[57.385,3.048,.753,2.683]]
  ],
  [pavilion]:[
    [[4.192,1.956,.628,2.48],[13.502,1.184,.521,2.4]],
    [[4.026,1.411,.591,2.429],[12.624,1.897,.707,2.504]],
    [[6.346,9.885,4.113,3.448]],
    [[11.365,5.326,1.196,2.668],[18.815,1.274,.765,2.509]],[]
  ],
  [stand]:[[],[[7.135,1.27,.491,2.4]],null,[],[]],
  [club]:[[],[[4.09,2.14,.655,2.658]],[],[[5.719,1.58,.601,2.565]]],
  [office]:[[],[[4.283,5.716,1.513,2.71],[10.315,5.896,1.279,2.71]],[],[]]
}
for(const faces of Object.values(plans))for(const row of faces)
  if(row)for(const [i,[centre,width,depth,height]]of row.entries())row[i]={centre,width,depth,height}

export function landFrontCuts(id,e,L){return plans[id]?.[e]??undefined}
const tops={
  [stables]:-5.815,[coach]:-10.998,[laundry]:-13.912,[pavilion]:-13.743,
  [office]:3.086,[stand]:-3.153,[club]:-2.489
}
export function landFrontRoofs(id,e,bays,L){
  if(!plans[id]?.[e])return
  for(const b of bays){
    let level=tops[id]
    if(id===laundry){
      if(e<5)level=-13.574
      if(e===5&&b.centre<10.4)level=-13.574
      // The outer retaining slope climbs alongside the last few bays.
      // Keep a full lintel over the reduced-height service entrance.
      if(e===7&&b.centre>38)level=-13.085
    }
    if(id===coach&&(e===3||e===0&&b.centre<L*.384||e===2&&b.centre>L*.616))level=-9.08
    if(id===stables&&(e===1||e===0&&b.centre>L*.656||e===2&&b.centre<L*.344))level=-5.154
    b.roof=level;b.seed=1
  }
}

const ditch=pts=>['lf-ditch',960,705,pts]
const serviceMark=ditch([98,581,132,584,128,622,93,619])
const greyStone=ditch([108,376,305,336,284,431,88,458])
const upperStone=ditch([166,358,325,322,309,411,136,439])
const embrasure=ditch([543,84,585,73,587,133,544,140])
function label(f,x,y,d,b,h,title,fg,bg){
  const canvas=document.createElement('canvas')
  canvas.width=768;canvas.height=140
  const c=canvas.getContext('2d')
  c.fillStyle=bg;c.fillRect(0,0,768,140)
  c.fillStyle=fg;c.font='bold '+(title.length>14?66:92)+'px Arial'
  c.textAlign='center';c.fillText(title,384,101,722)
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  const m=new T.MeshStandardMaterial({map});m.name='Land front · '+title
  f.solid(x,y,d,new T.PlaneGeometry(b,h),m)
}
function coping(f,l,r,top,t=.232){
  f.box((l+r)/2,top-.287,.042,r-l,.112,.138,old)
  f.box((l+r)/2,top-.143,.055,r-l,.182,t,stone)
  f.box((l+r)/2,top-.028,.064,r-l+.018,.07,t+.074,pale)
}
function head(f,u,y,b,h,arch){
  for(const s of S)f.box(u+s*(b+.153)*.5,y+(h-arch)/2,.076,.173,h-arch,.166,pale)
  if(arch){
    arc(f,u,y+h-arch,.089,b,arch,.16,.169,pale,14)
    f.box(u,y+h+.078,.124,.218,.271,.241,stone)
  }else f.box(u,y+h+.09,.087,b+.401,.175,.201,stone)
}
function opening(f,q,index=0,arch=0,c=null){
  const {centre:u,width:b,height:h,depth:d}=q,y=f.grade(u)
  const colour=c??[0x6e7566,0x465350,0x8f8270,0x725a45,0x576264][index%5]
  const behind=-d+.047
  f.bar(u,y+h/2,behind-.029,b+.008,h,.049,0x262926)
  f.box(u,y+.042,-d/2+.023,b,.084,d+.089,'paving')
  if(arch){
    // Spandrels stay in the reveal above the arched doorway.
    const u0=b/24
    for(let j=0;j<24;j++){
      const a=(j+.5)/12-1,drop=arch*(1-Math.sqrt(1-a*a))+.014
      f.box(u+b*a/2,y+h-drop/2,-d/2,u0+.003,drop,d+.035,stone)
    }
  }else f.bar(u,y+h-.039,-d/2,b,.076,d,weather)
  head(f,u,y,b,h,arch)
  for(const s of S)f.bar(u+s*(b-.062)/2,y+h/2,-d/2,.069,h,d,0x96856a)
  const n=Math.ceil(b/.171)
  for(let j=0;j<n;j++)f.bar(u+(j+.5-n/2)*(b-.119)/n,y+h/2,behind+.022,(b-.119)/n-.008,h-.081,.034,j%4===1?colour+0x050505:colour)
  for(const k of [.213,h-.213])f.bar(u,y+k,behind+.068,b-.096,.099,.06,colour)
  const leaves=b>1.75?2:1
  for(let j=0;j<leaves;j++){
    const x=u+(j+.5-leaves/2)*(b-.134)/leaves,dx=(b-.14)/leaves
    for(const s of S)f.bar(x+s*(dx-.061)*.5,y+h*.49,behind+.067,.065,h-.125,.062,colour)
    for(const a of [.328,h-.342])f.bar(x+(j>0?1:-1)*dx*.392,y+a,behind+.105,.289,.05,.039,iron)
    f.bar(x+(j>0?-1:1)*(dx*.5-.147),y+1.041,behind+.142,.039,.192,.066,bronze)
  }
}
function casement(f,u,y,b,h,n,arch=0,shut=false){
  const c=shut?0x786849:0x617170
  f.bar(u,y+h/2,.042,b+.035,h+.045,.048,iron)
  head(f,u,y,b,h,arch)
  f.box(u,y-.067,.088,b+.43,.135,.262,stone)
  const cols=shut?Math.round(b/.169):n
  for(let i=0;i<cols;i++){
    const w=b/cols,a=u+(i+.5-cols/2)*w
    f.bar(a,y+h*.5,.073,w-.025,h-.048,.033,shut?c+(i%2)*0x070402:0x303936+(i%3)*0x030504)
    if(!shut)f.bar(a+w/2,y+h/2,.117,.026,h,.031,c)
  }
  for(const k of shut?[.187,h-.174]:[h*.49,h*.79])f.bar(u,y+k,.111,b,.052,.043,c)
  if(!shut){
    for(let i=-2;i<=2;i++)f.bar(u+i*b/5.6,y+h/2,.151,.018,h-.041,.031,iron)
    f.bar(u,y+h*.282,.15,b+.04,.026,.036,iron)
  }
}
function down(f,u,y,h){
  f.column(u,y+h/2,.144,.042,.05,h,weather,7)
  for(let k=.231;k<h;k+=1.8)f.column(u,y+k,.147,.062,.06,.066,iron,7)
  f.bar(u,y+h-.072,.119,.168,.187,.174,weather)
}
function louvre(f,x,y,b,h){
  f.bar(x,y+h/2,.037,b+.051,h+.051,.04,bronze)
  const n=Math.max(3,Math.round(h/.088))
  for(let i=0;i<n;i++)f.bar(x,y+(i+.5)*h/n,.096,b,.054,.126,i%2?0x837e70:0x938b80,0,.39)
}
function coachHouse(f,e,cuts){
  // The existing elevation in figure 9 has a seven-bay low wing
  // and a three-bay coach house. The proposed balconies are omitted.
  const L=f.L,low=-10.998,high=-9.08
  for(const q of cuts)opening(f,q,0,q.width>2?.358:0,0x615846)
  if(e===2||e===0){
    const x=u=>e===2?u:L-u
    coping(f,Math.min(x(0),x(20.53)),Math.max(x(0),x(20.53)),low)
    coping(f,Math.min(x(20.53),x(L)),Math.max(x(20.53),x(L)),high)
    if(e===2){
      f.box((L+20.53)/2,high-.097,-5.136,L-20.53,.181,10.273,old)
      f.box(20.498,(high+low)/2,-5.136,.16,high-low,10.273,stone)
      for(const [i,u]of [2.03,4.62,7.044,12.676,15.273,17.986].entries()){
        const short=i===1||i===4
        casement(f,u,low-(short?2.154:2.768),1.238,short?1.118:1.785,3,.147,short)
      }
      for(const x of [21.871,25.575,29.027]){
        casement(f,x,high-2.431,1.29,1.814,3)
        f.bar(x,high-2.506,.184,1.472,.081,.269,weather)
        for(let j=-3;j<=3;j++)f.bar(x+j*.191,high-2.302,.237,.02,.407,.025,iron)
        f.bar(x,high-2.092,.246,1.434,.038,.048,iron)
      }
      f.box(26.643,high-2.758,.131,12.351,.195,.341,pale)
      for(const x of [1.12,5.82,13.93,18.13]){
        f.box(x,low+.452,-1.267,.594,1.021,.644,old)
        f.box(x,low+.964,-1.267,.728,.173,.743,stone)
      }
    }else for(const x of [3.46,10.38,19.21,26.01])louvre(f,x,low-1.213,1.294,.694)
    down(f,x(19.042),-15.901,4.72)
  }else{
    const top=e===3?high:low;coping(f,0,L,top)
    for(const x of [2.9,L-2.9])casement(f,x,top-2.451,1.054,1.541,3,0,true)
  }
}
function stableFront(f,e){
  const L=f.L,top=-5.815
  if(e===0||e===2){
    const x=u=>e===2?u:L-u
    coping(f,Math.min(x(0),x(15.469)),Math.max(x(0),x(15.469)),-5.154)
    coping(f,Math.min(x(15.469),x(L)),Math.max(x(15.469),x(L)),top)
    if(e===2){
      f.box(7.736,-5.219,-6.36,15.456,.126,12.72,old)
      f.box(15.467,-5.47,-6.36,.14,.662,12.72,stone)
    }
    for(let j=0;j<12;j++){
      const u=x(2.036+j*3.81),y=j<4?-12.696:j<8?-13.288:-13.857
      f.box(u,y+3.663,.074,3.811,.181,.232,pale)
      if(e===2){
        const width=j<7&&j%4!==2?2.855:1.69
        f.bar(u,y+1.551,.043,width,3.076,.048,0x423c31)
        for(let k=0;k<10;k++)f.bar(u+width*(k/10-.45),y+1.569,.068,width*.1-.014,2.996,.057,j%3?0x685d4e:0x5f5748)
        head(f,u,y,width,3.175,width>2?.318:0)
        casement(f,u,y+4.105,1.219,2.007,3,0,j%4===3)
        if(j<4){
          f.box(u,y+3.811,.478,3.81,.106,1.133,stone)
          f.bar(u,y+4.698,1.016,3.81,.046,.047,iron)
          for(let k=0;k<19;k++)f.bar(u+(k-9)*.2,y+4.262,1.012,.022,.862,.024,iron)
        }
      }else louvre(f,u,y+5.267,1.201,.745)
    }
  }else coping(f,0,L,e===1?-5.154:top)
}

// A flat-roofed service range below St John Counterguard. The strip
// closest to the pool is wider and has a sheeted lean-to on its long face.
function laundryFront(f,e,cuts,bays){
  const L=f.L,roof=bays[0].roof
  const rim=u=>bays[Math.min(bays.length-1,Math.floor(u*bays.length/L))].roof
  for(const b of bays)coping(f,b.centre-b.width/2,b.centre+b.width/2,b.roof)
  for(const [j,q] of cuts.entries())opening(f,q,j+e)
  const panes=[
    [6.264],[8.37,12.61,20.482,23.249,31.186],[2.163,8.014,11.421,14.534,21.583],[],[2.19],
    [3.072,11.489,15.472,18.354,25.331,28.893],[],
    [3.873,12.783,16.227,19.759,30.14,33.624,37.682,41.701,51.261,54.785],
    [2.222],[7.895,16.073,19.764,26.712,30.267,32.632,40.902,49.173,52.683,60.848]
  ][e]
  for(const [j,u]of panes.entries()){
    const h=e===7||e===5?.614:e===8?1.094:1.231
    const y=Math.max(f.grade(u)+.632,rim(u)-1.095-h)
    if(e===5||e===7&&j%3===0||e===1&&j===0)louvre(f,u,y,1.289,h)
    else casement(f,u,y,e===9?1.603:1.332,h,4,0,j%4===1)
  }
  if(e===8){
    // Small iron panel and the darkened, deep projecting roof of the end bay.
    f.box(4.482,roof-.351,.111,9.172,.369,.354,old)
    const y=f.grade(4.422)
    surface(f,serviceMark,4.39,y+1.708,.123,.581,.617)
    for(const j of [-1,0,1])f.bar(4.39+j*.139,y+2.011,.136,.017,.62,.033,iron)
    f.bar(4.39,y+1.69,.141,.599,.032,.036,iron)
  }
  if(e===1){
    f.bar(L/2,roof-.113,-2.029,L, .172,4.299,0x8c8d81,0,.073)
    for(let j=.189;j<L;j+=.589)f.bar(j,roof+.133,-2.147,.041,.042,4.13,0x918c7c,0,.046)
    f.bar(L*.5,roof-.373,.161,L,.101,.291,weather)
    for(const x of [1.162,12.718,22.752,31.47]){
      f.bar(x,roof+.349,-5.73,1.339,.723,1.439,0x868375)
      f.bar(x,roof+.753,-5.73,1.51,.092,1.582,0xafac9e)
    }
  }
  if(e===7){
    const start=bays.find(b=>b.roof>-13.5).centre-bays[0].width/2
    f.box((L+start)/2,rim(L)-.061,-3.24,L-start,.121,6.48,old)
    f.box((L+start)/2,rim(L)-.427,-6.405,L-start,.851,.148,stone)
    for(const u of [start+.079,L-.091])f.box(u,rim(L)-.428,-3.25,.157,.848,6.469,stone)
  }
  if(e===9||e===7||e===5){
    const n=e===5?6:11
    for(let j=0;j<n;j++){
      const u=L*(j+.5)/n,deck=rim(u)
      f.bar(u,deck+.085,-1.91,L/n-.077,.168,3.864,0x8c8877+(j%4)*0x070707)
      if((j%4===2)&&e!==5){
        f.box(u,deck+.228,-2.392,1.23,.448,1.86,old)
        f.bar(u,deck+.489,-2.392,1.296,.107,1.915,weather)
      }
    }
    const up=[.491,Math.round(L*.31)+1.472,L-.472]
    for(const x of up){
      if(cuts.some(q=>Math.abs(q.centre-x)<q.width/2+.389))continue
      const y=f.grade(x)
      down(f,x,y,roof-y-.361)
    }
    for(let j=0;j<3;j++)annaWire(f,[[.16,roof-.586+j*.048,.209],
      [L*.456,roof-.866+j*.048,.211],[L-.16,roof-.551+j*.048,.19]],.014,iron)
  }
  if(e===0||e===2||e===3)down(f,L-.427,f.grade(L-.427),roof-f.grade(L-.427)-.542)
  if(e===7||e===8||e===5){
    // Scrub spills over the older coping toward the vegetable garden.
    for(const [j,u]of (e===8?[.629,1.161,2.175]:e===7?[6.38,11.59,17.079,22.41,28.584,32.583,39.922,49.263,52.453]:[1.44,8.445,16.354,21.088,22.625,27.785]).entries()){
      for(let k=0;k<9;k++){
        const r=.15+.174*(1+Math.cos(k*3.5))*.5
        f.ball(u+Math.sin(k*2.4)*.697,rim(u)+.122-k*.043,.107,r*1.252,r*.758,r*.793,
          [0x485536,0x677041,0x414633,0x768255][(j+k)%4],5)
      }
    }
  }
}
function wovenChair(f,x,y,d,side){
  for(const s of S)for(const a of S)f.bar(x+s*.212,y+.228,d+a*.19,.021,.457,.028,bronze,0,.064*a)
  f.bar(x,y+.474,d,.496,.076,.518,0xa09d89)
  for(let i=-4;i<=4;i++)f.bar(x+i*.057,y+.709,d+.252*side,.049,.477,.043,i%2?0x858579:0x959383,0,.16*side)
  f.bar(x,y+.957,d+.294*side,.546,.033,.048,bronze)
}
function poolTable(f,x,y,d){
  f.column(x,y+.408,d,.076,.129,.786,bronze,8)
  f.column(x,y+.786,d,.615,.619,.055,cream,14)
  f.column(x,y+.622,d,.615,.639,.309,0xebe7dc,14)
  for(const s of S){
    wovenChair(f,x,y,d+s*.811,s)
    f.column(x,y+.838,d+s*.367,.131,.12,.022,0xfffefa,10)
    f.column(x+s*.168,y+.917,d+s*.225,.009,.015,.173,0xaeaa96,6)
    f.column(x+s*.168,y+1.016,d+s*.225,.043,.025,.089,0xc5c6bc,6)
  }
  f.column(x,y+.948,d,.014,.041,.268,0xb8af96,6)
  f.column(x,y+1.126,d,.05,.078,.104,0xfff5dc,8)
}
// The OSM perimeter follows the roof to the pool side. Preserve it for
// movement while cutting the bar and the recessed dining area into it.
function bastionPool(f,e,cuts){
  const L=f.L,top=tops[pavilion]
  f.bar(L/2,top-.155,.172,L+.119,.348,.454,0xc6ac93)
  f.bar(L/2,top-.369,.202,L+.097,.046,.432,bronze)
  f.bar(L/2,top+.026,.131,L+.091,.056,.698,0xdfcbb4)
  if(e!==2){
    for(const [j,q]of cuts.entries())if(e!==3||j!==0)opening(f,q,j,0,0x645244)
    if(e===0||e===1){
      for(const x of e===1?[2.143,7.104,9.452,16.197,19.003,21.366]:[2.016,7.668,10.536,16.073]){
        louvre(f,x,top-1.703,1.319,.82)
        f.bar(x,top-.85,.14,1.604,.076,.324,bronze)
      }
      down(f,.649,f.grade(.649),top-f.grade(.649)-.466)
      down(f,L-.621,f.grade(L-.621),top-f.grade(L-.621)-.426)
    }
    if(e===3){
      const {centre:x,width:b,depth:d,height:h}=cuts[0],y=f.grade(x)
      f.bar(x,y+h/2,-d+.034,b,h,.06,0x42352a)
      f.bar(x,y+.077,-d*.5,b,.137,d+.033,0xb4ab91)
      for(let j=0;j<8;j++){
        const u=x+(j-3.5)*b/8
        f.bar(u,y+h/2,-d+.092,b/8-.048,h-.1,.036,j%3===0?0x645243:0x675949)
        for(let k=-3;k<=3;k++)f.bar(u+k*.089,y+h/2,-d+.156,.043,h-.154,.043,0x826645)
        f.bar(u,y+h-.238,-d*.5,b/8-.032,.477,d+.051,0xc9b3a0)
      }
      f.bar(x,y+.927,-.851,b-.141,.136,.407,0x78604a)
      f.bar(x,y+.44,-.81,b-.141,.876,.245,0xac9173)
      for(let u=1.279;u<6.93;u+=.138)f.bar(u,top-1.833,.097,.068,2.96,.099,0x806345)
    }
    return
  }
  const {centre:x,width:b,depth:d}=cuts[0]
  const y=f.grade(x)
  f.bar(x,y+.047,-d/2,b,.094,d,0xa4917e)
  f.bar(x,top-.418,-d/2,b,.08,d,0x6c5745)
  for(const s of S){
    f.bar(x+s*(b-.051)/2,(top+y)/2,-d/2,.058,top-y,d,0x59473a)
    f.bar(x+s*(b/2+.711),y+1.613,.052,1.448,3.332,.089,0xbca38d)
    f.bar(x+s*(b/2-.083),y+1.573,-.164,.155,3.184,.17,bronze)
    f.bar(x+s*(b/2+.296),top-.197,.477,.147,.219,.129,0xd7cfbe)
  }
  f.bar(x,y+1.691,-d+.058,b,3.553,.102,0x382e28)
  // The pleated linen valance is lightly gathered on each side of
  // its runners. Each fold hangs into the shade above head height.
  for(let k=0;k<60;k++){
    const u=x+(k-29.5)*b/60,h=.442+.192*(1+Math.sin(k*.687))+.059*Math.cos(k*1.42)
    f.bar(u,top-.296-h/2,-.067,.148,h,.12,k%2?0xd2bca8:0xecd4bd,.053*Math.cos(k*1.22))
    f.bar(u+.063,top-.299-h/2,-.021,.026,h,.051,0xf0d8bf,.054*Math.cos(k*1.22))
    f.bar(u,top-.317-h*.36,-2.095,.161,h*.455,3.912,0xc3ab93)
  }
  const bar=x-.414
  f.bar(bar,y+.578,-2.951,5.912,1.062,.714,0x896f57)
  f.bar(bar,y+1.119,-2.921,6.008,.118,.858,0xc3aa81)
  f.bar(bar,y+1.041,-2.546,5.983,.023,.043,0xd5ac64)
  for(let j=-16;j<=16;j++)f.bar(bar+j*.168,y+.607,-2.59,.143,.856,.029,0x987758+(j%2?0x0b0909:0))
  for(let i=0;i<4;i++){
    const z=-d+.344,base=y+1.144+i*.37
    f.bar(bar,base,z,5.864,.057,.445,0xa88c6a)
    for(let j=0;j<27;j++){
      const u=bar+(j-13)*.201,h=.151+(i+j*3)%5*.021,c=[0x426353,0xb58549,0x743e34,0x42555a,0x695839][(i*2+j)%5]
      if((i*3+j)%11===0)continue
      f.bar(u,base+h/2+.021,z,.098,h,.098,c)
      f.bar(u,base+h+.049,z,.048,.077,.046,c)
      f.bar(u,base+h*.493+.031,z+.051,.078,.07,.01,j%3?0xcabf9c:0x8b684a)
    }
  }
  for(let j=-2;j<=2;j++)f.bar(bar+j*1.472,y+1.893,-d+.41,.082,2.001,.235,bronze)
  for(const u of [x-3.983,x+3.809])poolTable(f,u,y+.089,-1.958)
}

// The office is a wedge on the edge of the upper plaza. The long side
// facing Triton Square has a blue glass strip under a thin folded eave.
const triton=q=>['lf-triton',4096,3072,q]
const vista=triton([4012,1930,4052,1940,4052,2031,4012,2022])
const vista2=triton([4055,1942,4093,1953,4093,2046,4055,2033])
function information(w,f,e,cuts){
  const L=f.L,top=tops[office]
  f.bar(L/2,top-.184,.354,L+.202,.329,.794,0x7a746a)
  f.bar(L/2,top-.173,.714,L+.22,.365,.072,0xbfb8a8,0,-.392)
  f.bar(L/2,top+.013,.39,L+.344,.085,.852,0xe0d5bc)
  for(let k=.285;k<L;k+=1.16)f.bar(k,top-.19,.748,.014,.371,.036,weather,0,-.392)
  f.box(L/2,.192,.097,L,.384,.223,pale)
  if(e!==1){
    const n=Math.ceil(L/.145)
    f.bar(L/2,1.572,.035,L,2.407,.047,bronze)
    for(let k=0;k<n;k++)f.bar((k+.5)*L/n,1.586,.087,L/n-.013,2.4,.077,k%4===0?0x856456:0x937565)
    f.bar(L/2,2.743,.117,L,.114,.157,iron)
    if(e===0){
      for(const x of [L-.963,L-2.746]){
        f.bar(x,1.601,.161,1.72,2.181,.034,navy)
        surface(f,x>L-2?vista:vista2,x,.537,.18,1.674,2.133)
        glass(w,f,x,.53,.189,1.689,2.128)
      }
    }
    if(e===3){
      for(let j=0;j<3;j++)louvre(f,5.633+j*2.617,1.977,1.721,.562)
      for(const x of [7.034,12.445])down(f,x,.112,2.64)
    }
    return
  }
  f.bar(L/2,2.735,.097,L,.13,.128,iron)
  for(const x of [.696,7.249,14.531]){
    const b=x===.696?1.433:x===7.249?.264:2.525
    f.bar(x,1.549,.058,b,2.343,.041,navy)
    for(let j=0;j<2;j++)surface(f,j?vista:vista2,x+(j-.5)*b/2,.401,.089,b/2-.015,2.26)
    glass(w,f,x,.395,.126,b,2.279)
  }
  for(const [index,q]of cuts.entries()){
    const {centre:x,width:b,depth:d,height:h}=q,t=-d+.09
    f.bar(x,h/2,t-.034,b,h,.103,0x3f4f52)
    f.bar(x,.054,-d/2,b,.099,d,0xaea99d)
    f.bar(x,h-.043,-d/2,b,.081,d,0x66594c)
    for(const s of S){
      f.bar(x+s*(b/2-.041),h/2,-d/2,.078,h,d,bronze)
      f.bar(x+s*b*.249,1.94,t+.158,.963,.787,.082,cream)
      // Photo and paper racks behind the glazing. The graphics use
      // existing city photographs rather than invented offers.
      surface(f,index===0?'prints':'cards',x+s*b*.249,1.593,t+.215,.838,.663)
      f.bar(x+s*b*.222,1.014,t+.321,1.673,.089,.483,0xb99370)
      f.bar(x+s*b*.222,.537,t+.424,1.594,.937,.124,0x765641)
      for(let i=0;i<5;i++){
        const u=x+s*b*.223+(i-2)*.22
        f.bar(u,1.19,t+.32,.148,.26,.069,[0xa78b4b,0xb7a47f,0x738897,0x67493f,cream][i],0,-.083)
      }
      f.bar(x+s*.138,1.116,-.873,.034,.571,.082,0xafab98)
      f.bar(x+s*.021,1.354,-.906,.031,2.708,.092,0x343b3b)
      if(index)f.bar(x+s*b*.25,.217,.059,b/2-.037,.434,.153,0xcbb895)
    }
    if(index){
      for(const r of [-1,1]){
        f.bar(x+r*1.016,1.611,-.821,1.327,1.711,.033,0xb3aa95)
        surface(f,r<0?'prints':'cards',x+r*1.016,.814,-.786,1.221,1.594)
        f.bar(x+r*1.016,.762,-.772,1.37,.058,.111,iron)
      }
    }
    for(let k=-2;k<=2;k++){
      f.bar(x+k*b/4,1.34,-.904,.059,2.686,.116,iron)
      if(k===-2||k===2)f.bar(x+k*b/4,1.557,.088,.099,2.395,.143,iron)
    }
    glass(w,f,x,.098,-.867,b-.083,2.568)
    if(index){
      for(let j=0;j<4;j++)surface(f,j%2===0?vista:vista2,x+(j-1.5)*b/4,.459,-.888,b*.25-.056,2.196)
    }else label(f,x,2.292,-.846,1.825,.274,'VisitMalta','#fffaf2','#18466a')
  }
  f.bar(L/2,2.672,.106,L,.051,.12,0xa5a399)
  const u=2.24
  f.column(u,3.851,-.324,.044,.053,1.832,0x566060,8)
  f.bar(u,4.639,.131,.068,.076,1.017,0x556262)
  f.solid(u,4.471,.653,new T.CylinderGeometry(.565,.565,.212,36).rotateX(Math.PI/2),0x15539b)
  const disc=new T.CircleGeometry(.523,36)
  const uv=disc.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setXY(j,(3663+uv.getX(j)*26)/4096,1-(1805-uv.getY(j)*31)/3072)
  f.solid(u,4.471,.767,disc,'lf-triton')
  f.solid(u+.043,4.749,.787,new T.CircleGeometry(.069,12),0xf7f2e7)
  f.bar(u-.019,4.363,.791,.104,.483,.023,cream,-.127)
  f.bar(u-.055,4.59,.792,.154,.048,.025,cream)
}
function footballHouse(f,e,cuts,main){
  const top=tops[main?club:stand]
  coping(f,0,f.L,top)
  for(const q of cuts)opening(f,q,e,0,0x743333)
  if(main){
    // Only the first length of the south-west wall faces the pitch.
    // The rest shares a party wall with the low adjoining structure.
    if(e===0){
      casement(f,2.132,top-2.156,2.041,1.341,4)
      casement(f,4.921,top-2.156,2.015,1.341,4)
    }
    if(e===1){
      for(const x of [1.46,7.219,9.53])casement(f,x,top-2.046,1.45,1.014,3)
      label(f,4.096,top-.755,.147,3.125,.512,'VALLETTA F.C.','#f3efe8','#82262a')
      down(f,.38,f.grade(.38),top-f.grade(.38)-.361)
    }
    if(e===3){
      for(const x of [2.934,8.439])louvre(f,x,top-1.647,2.056,.644)
      f.bar(5.471,top+.061,-5.783,10.68,.106,14.88,0x827664)
    }
  }else if(e===4){
    for(let j=0;j<5;j++){
      const x=2.166+j*4.101
      f.bar(x,top-.699,.164,3.44,.438,.168,0x625745)
      for(let i=0;i<5;i++)f.bar(x+(i-2)*.646,top-.695,.267,.607,.356,.056,0x768788)
    }
    for(let i=0;i<3;i++){
      f.bar(11.491,top-.274-i*.303,.201+i*.476,22.631,.331,.517,0xa9a18f)
      f.bar(11.491,top-.098-i*.303,.227+i*.476,22.675,.043,.523,0xcdc6ae)
    }
  }else if(e===1)for(const x of [3.87,10.512,13.278])louvre(f,x,top-1.263,1.476,.646)
}
// A closed background plinth is necessary here. The park and street
// surfaces stop at the playable boundary, below St John Counterguard.
function field(w){
  const base=[-87.23,-160.73],dx=37.5,dz=35.65,L=Math.hypot(dx,dz),D=30.65,y=-.953
  const c=dx/L,s=dz/L,at=(x,z)=>[base[0]+c*x-s*z,base[1]+s*x+c*z]
  function box(x,h,z,b,l,d,m,t=0){
    const [X,Z]=at(x,z);w.box(X,y+h,Z,b,l,d,m,-Math.atan2(s,c),t)
  }
  const frame=annaFrame(w,{at,yaw:-Math.atan2(s,c)}),slat=(x,h,z,b,l,d,m,t=0)=>frame.bar(x,y+h,z,b,l,d,m,t)
  const white=0xe4e3cf
  box(L/2,-10,D/2,L+1.3,19.89,D+1.19,old)
  for(let j=0;j<12;j++)box((j+.5)*L/12,-.043,D/2,L/12+.002,.094,D,j%2?0x385f43:0x41694c)
  for(const k of [.914,D-.914])box(L/2,.024,k,L-2.2,.019,.091,white)
  for(const k of [1.12,L/2,L-1.12])box(k,.023,D/2,.094,.02,D-1.801,white)
  for(let k=0;k<32;k++){
    const a=k*Math.PI/16,t=(k+1)*Math.PI/16
    w.wall(...at(L/2+4.321*Math.cos(a),D/2+4.321*Math.sin(a)),...at(L/2+4.321*Math.cos(t),D/2+4.321*Math.sin(t)),y+.014,.022,.079,white)
  }
  for(const side of S){
    const x=side<0?1.12:L-1.12
    for(const k of S){
      box(x,.027,D/2+k*7.221,0.13,.02,.08,white)
      box(x-side*3.044,.025,D/2+k*7.261,6.1,.021,.089,white)
      box(x,1.041,D/2+k*2.406,.084,2.088,.084,white)
      box(x+side*.921,1.015,D/2+k*2.406,.052,2.011,.049,white)
      for(let j=0;j<11;j++)slat(x+side*.477,j*.195+.042,D/2+k*2.406,.962,.009,.014,0x989e90)
    }
    box(x-side*6.084,.024,D/2,.092,.02,14.591,white)
    box(x,2.064,D/2,.094,.093,4.901,white)
    box(x+side*.921,2.018,D/2,.072,.066,4.846,white)
    for(let i=-12;i<=12;i++)slat(x+side*.921,1.022,D/2+i*.191,.01,2.043,.011,0x969883)
    for(let j=0;j<11;j++)slat(x+side*.924,j*.195+.042,D/2,.011,.016,4.833,0x9aa094)
    for(const z of [-.426,D+.426]){
      const [u,v]=at(x,z)
      w.cyl(u,y+5.627,v,.069,.111,11.237,weather,8)
      box(x,11.035,z,1.257,.054,.44,iron)
      for(const k of S){
        box(x+k*.319,11.259,z,.51,.367,.173,iron)
        box(x+k*.319,11.259,z-.097,.449,.299,.033,0xe7e7d5)
        box(x+k*.319,11.259,z+.097,.449,.299,.033,0xb9b6a0)
      }
    }
  }
  // Fine strands of the ball-stop screen and its metal uprights.
  for(const z of [-.234,D+.234]){
    for(let j=0;j<=13;j++)slat(L*j/13,1.951,z,.039,3.941,.042,0x4d5350)
    for(let j=0;j<7;j++)slat(L/2,.731+j*.517,z,L,.012,.015,0x616a62)
    for(let j=0;j<=92;j++)slat(L*j/92,2.119,z,.011,3.55,.011,0x515b51)
  }
  for(const x of [-.267,L+.267]){
    for(let j=0;j<=9;j++)slat(x,2.442,D*j/9,.041,4.883,.039,0x515c57)
    for(let j=0;j<10;j++)slat(x,.683+j*.462,D/2,.013,.014,D,0x535d56)
    for(let j=0;j<=48;j++)slat(x,2.533,D*j/48,.011,4.613,.012,0x515b55)
  }
  frame.finish()
}
function backing(w,points){
  // Supporting ground within the closed area beyond the existing rim.
  // Triangulate in plan and put the surveyed levels back on each corner.
  const [a,b]=points[0]
  const ring=points.map(([x,z])=>new T.Vector2(x-a,b-z))
  const g=new T.ShapeGeometry(new T.Shape(ring)).rotateX(-Math.PI/2)
  const pos=g.attributes.position
  for(let j=0;j<pos.count;j++){
    const v=points.find(([x,z])=>Math.abs(x-a-pos.getX(j))<.003&&Math.abs(z-b-pos.getZ(j))<.003)
    pos.setY(j,v[2])
  }
  g.computeVertexNormals();w.mesh(g,'paving',a,0,b)
}
function ditchApron(w){
  // The walkable mesh ends at the upper lips of the dry ditch. Its
  // floor continues under the two ramps, dropping towards the harbour.
  backing(w,[[-119,-179,-22.81],[-83,-185,-22.75],[-24,-194,-22.71],
    [7,-184,-22.56],[16,-144,-21.89],[13,-78,-19.93],[10,-48,-19.57],
    [-31,-48,-19.61],[-91,-61,-20.13],[-115,-110,-20.81]])
  function bench(points,top,m=old){
    const [x,z]=points[0]
    const plan=new T.Shape(points.map(([u,v])=>new T.Vector2(u-x,z-v)))
    w.mesh(new T.ExtrudeGeometry(plan,{depth:top+23.06,bevelEnabled:false})
      .rotateX(-Math.PI/2),m,x,-23.06,z)
    backing(w,points.map(([u,v])=>[u,v,top+.024]))
  }
  // OSM 1120032007, 691707079 and 691707081. The service court
  // descends a little below the football stand, then drops into the fosse.
  const low=[[-78.9,-164.6],[-59.34,-176.92],[-50.09,-177.87],[-28.72,-157.22],
    [-39.73,-135.44],[-37.01,-125.11],[-39.86,-122.89],[-65.65,-103.77]]
  bench(low,-7.97)
  backing(w,[[-68.37,-164.31,-7.62],[-54.87,-176.34,-7.788],[-28.72,-157.22,-7.04],
    [-39.73,-135.44,-6.56],[-37.01,-125.11,-6.299],[-45.46,-122.75,-6.31],[-53.72,-146.88,-7.025]])
  // The original tartan court and its limestone terrace have a separate
  // datum in the DTM, nearly three metres below the main football turf.
  const court=[[-72.47,-98.74],[-39.86,-122.89],[-37.01,-125.11],[-25.52,-87.91],
    [-21.66,-74.72],[-20.35,-70.77],[-21.75,-69.05],[-51.77,-70.28],[-53.84,-78.86]]
  bench(court,-4.133,rough)
  const corners=[[-48.92,-113.1],[-38,-99.04],[-55.47,-85.51],[-66.41,-99.57]]
  const courtShape=new T.Shape(corners.map(([x,z])=>new T.Vector2(x+48.92,-z-113.1)))
  w.mesh(new T.ShapeGeometry(courtShape).rotateX(-Math.PI/2),0x838e70,-48.92,-4.081,-113.1)
  for(let j=0;j<4;j++){
    const p=corners[j],q=corners[(j+1)%4]
    w.wall(...p,...q,-4.088,.028,.056,0xeae7da)
  }
  w.wall(-60.94,-92.54,-43.46,-106.07,-4.09,.03,.043,0xdedbcf)
  // The broken eastern and southern scarp lines form a return below
  // the office. The low parapet stops before the pavement above.
  for(const [start,end,level]of [[low[3],low[4],-6.84],[low[4],low[5],-6.54],
    [court[2],court[3],-4.12],[court[3],court[4],-4.12],[court[4],court[5],-4.12],
    [court[0],[-49.23,-73.94],-4.12]]){
    w.wall(...start,...end,-22.41,level+23.132,.836,old)
    w.wall(...start,...end,level+.71,.187,.976,pale)
  }
}
function counterguard(w){
  field(w)
  ditchApron(w)
  // A narrow yard, already behind the hard edge of the walk. These
  // small slabs never reach the deck at City Gate or the mapped street.
  backing(w,[[-146,-164,-17.15],[-113,-165,-17.04],[-89,-164,-17.03],[-75,-104,-12.86],
    [-62,-70.8,-11.63],[-92.24,-55.91,-12.21],[-104.35,-50.49,-12.29],
    [-121.72,-90.34,-13.72],[-144.57,-136.98,-16.19]])
  backing(w,[[-74.61,-165.5,-8.15],[-51.17,-174.855,-7.69],[-38.719,-160.78,-6.556],
    [-37.41,-139.3,-6.595],[-49.58,-125.132,-6.67],[-66.691,-140.5,-7.026]])
  w.wall(-131.053,-110.743,-121.172,-90.89,-18.17,12.64,.86,rough)
  w.wall(-146.72,-142.179,-130.975,-110.65,-18.17,12.64,.86,old)
  w.wall(-121.258,-91.21,-102.052,-51.579,-18.17,12.64,.86,old)
  const ring=[[-117.01,-143.43],[-74.3,-170.35],[-62.838,-148.182],
    [-46.23,-120.41],[-70.21,-101.49],[-76.98,-102.82],[-112.37,-140.44]]
  const [x,z]=ring[0],shape=new T.Shape(ring.map(([a,b])=>new T.Vector2(a-x,z-b)))
  w.mesh(new T.ExtrudeGeometry(shape,{depth:19.82,bevelEnabled:false}).rotateX(-Math.PI/2),old,x,-20.93,z)
  function side(p,q,texture){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),tx=(q[0]-p[0])/L,tz=(q[1]-p[1])/L
    const at=(u,d)=>[p[0]+tx*u-tz*d,p[1]+tz*u+tx*d]
    const yaw=-Math.atan2(tz,tx)
    const f={solid(u,y,d,g,m){const [x,z]=at(u,d);w.mesh(g,m,x,y,z,yaw)}}
    const [u,v]=at(L/2,.56)
    w.box(u,-10.335,v,L+.174,18.37,1.51,rough,yaw,0,-.058)
    const count=Math.ceil(L/20.4)
    for(let k=0;k<count;k++){
      const width=L/count
      surface(f,k%2?texture:greyStone,(k+.5)*width,-18.99,1.85,width+.023,17.154,
        (a,b)=>-.989*b+.017*Math.sin(a*15)*Math.sin(b*21))
    }
    w.wall(...p,...q,-1.917,.346,1.965,old)
    w.wall(...p,...q,-1.613,.282,2.058,stone)
    w.wall(...p,...q,-1.332,1.102,1.463,stone)
    w.wall(...p,...q,-.234,.097,1.517,pale)
    for(let k=0;k<=count*2;k++){
      const [a,b]=at(L*k/(count*2),0)
      w.cyl(a,.759,b,.026,.034,1.843,iron,6)
    }
    for(let k=0;k<7;k++)w.wall(...p,...q,.067+k*.244,.014,.016,weather)
  }
  side(ring[1],ring[0],upperStone)
  side(ring[0],[-72.47,-98.74],upperStone)
  // The salient has an open slit above a rough square repair on a
  // faceted corbelled base. The cornice has two distinct overhangs.
  const X=-116.148,Z=-143.234
  for(const [h,r1,r2,height,m]of [
    [-1.32,1.405,1.105,1.419,stone],[-.544,1.446,1.442,.194,old],
    [.034,1.328,1.382,1.032,stone],[.683,1.076,1.349,.294,pale],
    [1.938,1.074,1.095,2.257,stone],[3.126,1.31,1.212,.146,pale],
    [3.278,1.248,1.248,.172,old],[3.39,1.353,1.344,.084,pale],
    [3.571,1.04,1.24,.287,stone],[3.833,.559,1.052,.276,stone],
    [4.046,.169,.571,.184,pale],[4.217,.087,.128,.173,stone]
  ])w.cyl(X,h,Z,r1,r2,height,m,8)
  w.ball(X,4.41,Z,.169,.184,.169,stone,8)
  for(let j=0;j<8;j++){
    const a=(2*j+1)*Math.PI/8,dx=Math.sin(a),dz=Math.cos(a)
    w.box(X+1.014*dx,1.949,Z+1.014*dz,.273,.52,.037,iron,a)
    const f={solid(u,y,d,g,m){w.mesh(g,m,X+d*dx,y,Z+d*dz,a)}}
    if(!(j%2))surface(f,embrasure,0,1.468,1.045,.728,1.454)
    w.box(X+.975*dx,1.916,Z+.975*dz,.844,.034,.182,stone,a)
    w.box(X+1.038*dx,1.949,Z+1.038*dz,.196,.413,.037,iron,a)
  }
}

// All eyes are on the stables from above the fosse. Do not promote the
// roofs to street level where the game extends the plaza datum outwards.
export function landFront(w,face,id,e,bays,piece){
  const cuts=landFrontCuts(id,e,face.L)
  if(!cuts)return false
  const f=annaFrame(w,face)
  if(id===stables)stableFront(f,e)
  if(id===coach)coachHouse(f,e,cuts)
  if(id===laundry)laundryFront(f,e,cuts,bays)
  if(id===office)information(w,f,e,cuts)
  if(id===pavilion)bastionPool(f,e,cuts)
  if(id===stand||id===club)footballHouse(f,e,cuts,id===club)
  if(id===club&&e===0)counterguard(w)
  f.finish()
  return true
}
