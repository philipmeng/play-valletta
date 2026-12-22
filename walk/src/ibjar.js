import * as T from 'three'
import {annaDoor,annaFrame,annaGrate,annaPipe,annaWire,annaUnit} from './annaStreet.js'
import {sash,metal,ledge,gallery,pots} from './ursulaCentral.js'
import {surface,glass} from './storefront.js'
import {crown} from './merchantsStone.js'

// The low end of San Nikola. The two statues of St Paul stand across
// the junction, one on the hospital and the other on the uphill pavement.
// Neither is attached to the housing on this side of the street.
const wells=261426813,flats=261426815,hill=261426788,magdalene=386907434
const sage=0x658378,olive=0x384b42,deep=0x16443b,sky=0x6c909f,lagoon=0x235565
const grey=0x575f66,oak=0x684a39,ash=0x8b887a,iron=0x292b29,brick=0x763830
const ivory=0xe7dcc0,ochre=0xcaa369,sand=0xd7c199,umber=0x806149,tin=0x8a9492
const stone='stone',light='light',old='dark',S=[-1,1]
const rows=new Map()
function row(id,e,levels,entries=[]){
  const cuts=entries.map(([centre,width,depth,height])=>({centre,width,depth,height}))
  rows.set(id*10+e,{levels,cuts,entries})
}
// Heights use the near-street roof plateaux rather than the steep ground
// heights. At shared corners the end levels continue the adjoining model.
row(wells,0,[-7.54,-7.54,-7.54,-8.43,-8.43,-7.64,-7.64,-9.48,-9.48],[
  [2.712,1.39,.626,2.77,deep],[8.303,1.28,.669,2.962,grey,.398],
  [11.092,1.138,.636,2.636,oak],[15.33,1.506,.715,3.033,lagoon,.501],
  [21.476,1.252,.628,2.785,sand],[25.702,1.307,.73,2.871,olive],
  [30.207,1.36,.645,2.914,sky],[35.056,1.514,.74,2.91,grey]])
const store=33.86
row(wells,1,[-9.48,-9.48,-9.48,-9.48,-4.62,-4.62,-4.62,-4.58,-4.58],[
  [3.004,1.33,.68,2.84,ash],[9.551,1.25,.607,2.748,deep],
  [13.554,1.454,.746,2.97,brick,.44],[19.46,1.08,.622,2.625,umber],
  [24.387,1.54,.803,3.107,olive,.581],[28.811,1.27,.643,2.823,grey],
  [store,2.46,2.268,2.83,deep]])
row(wells,3,[-3.57,-3.57,-3.57,-3.57,-8.32,-8.32,-7.54,-7.54,-7.54,-7.54,-7.54,-7.54],[
  [2.745,1.207,.646,2.73,grey],[7.275,1.36,.688,2.793,deep],
  [13.078,1.283,.625,2.843,ash],[20.012,1.888,.712,2.753,grey],
  [27.757,1.432,.669,2.851,sky],[31.685,1.257,.624,2.668,oak],
  [37.602,1.375,.681,2.965,deep,.512],[43.131,1.262,.595,2.641,olive]])
row(hill,1,[-9.35,-9.35,-15.62,-15.62,-8.49,-6.39,-6.39,-3.03,-3.03,-4.57,-4.57],[
  [2.488,1.283,.683,2.84,grey],[6.239,1.579,.782,3.137,deep,.501],
  [12.386,2.408,.904,2.731,ash],[18.63,1.39,.623,2.73,oak],
  [22.788,1.437,.664,2.814,olive],[28.05,1.148,.642,2.709,umber],
  [31.423,1.362,.628,2.75,sky],[36.922,1.77,.849,3.179,lagoon,.706],
  [42.261,1.24,.642,2.745,ash]])
row(hill,3,[-4.59,-4.59,-5.46,-5.46,-5.46,-3.48,-3.48,-1.61,-1.61,-1.61,-1.61],[
  [3.881,1.286,.64,2.854,oak,.418],[8.628,1.483,.703,2.949,grey],
  [14.389,1.236,.663,2.798,deep],[18.805,1.342,.714,2.756,sky],
  [22.579,1.72,.811,3.16,brick,.672],[28.149,1.289,.622,2.718,ash],
  [32.803,1.384,.654,2.792,lagoon],[36.324,1.308,.709,2.891,ivory],
  [42.275,1.346,.689,2.886,lagoon,.463]])
row(flats,0,[-8.89,-8.89,-9.58],[[6.268,1.458,.705,2.696,grey]])
row(flats,1,Array(5).fill(-9.58),[[4.381,1.286,.69,2.671,olive],[15.291,1.413,.672,2.737,umber]])
row(flats,2,Array(8).fill(-9.58),[[6.355,1.47,.723,2.789,oak],[14.631,1.352,.619,2.649,grey],
  [23.08,1.446,.697,2.841,deep],[30.732,1.242,.627,2.619,ash]])
row(flats,3,[-9.58,-9.58],[[4.502,1.327,.619,2.724,grey]])
row(magdalene,2,Array(6).fill(-5.22))

export function ibjarCuts(id,e,L){return rows.get(id*10+e)?.cuts}
export function ibjarRoofs(id,e,bays,fLength){
  const plan=rows.get(id*10+e)
  if(!plan)return
  bays.forEach((bay,j)=>{bay.roof=plan.levels[j]??plan.levels.at(-1)})
}
export function ibjar(w,face,id,e,bays,piece){
  const plan=rows.get(id*10+e)
  if(!plan)return false
  const f=annaFrame(w,face)
  f.top=u=>bays[Math.min(bays.length-1,Math.max(0,Math.floor(u/bays[0].width)))].roof
  if(id===magdalene)return eastReturn(f)
  const modern=id===flats
  // Blue-grey utility casings sit outside the reveals, not in the door cuts.
  for(const [j,c] of plan.cuts.entries()){
    const {centre:x,width:b,depth:d,height:h}=c,y=f.grade(x)
    if(id===wells&&e===1&&x===store){grocery(f,c);continue}
    const [,,,,colour,r]=plan.entries[j]
    annaDoor(f,c,colour,r,modern||b>1.8)
    // At the steepest Hospital Street openings, fill the exposed downhill
    // ends of the threshold. Keep the step inside the reveal.
    const delta=Math.abs(f.grade(x-b/2)-f.grade(x+b/2))
    if(delta>.18)f.box(x,y-.28,-d*.5,b,.524,d+.022,old)
    if(b>1.8){
      for(let k=1;k<10;k++)f.bar(x+(k/10-.5)*b,y+h*.5,-d+.167,.029,h-.28,.037,ash)
      f.bar(x,y+h*.781,-d+.17,b-.062,.073,.041,iron)
    }
    if(modern||j%3===1){
      const u=x+b/2+.262
      f.box(u,y+1.385,.101,.164,.273,.066,0xb3afa3)
      for(let k=0;k<4;k++)f.bar(u,y+1.476-.048*k,.144,.103,.017,.018,k===0?iron:grey)
    }
  }
  for(let j=0;j<bays.length;){
    const a=j,top=bays[j++].roof
    while(j<bays.length&&bays[j].roof===top)j++
    const l=a*bays[0].width,r=j*bays[0].width,u=(l+r)/2
    if(modern)f.box(u,top-.205,.096,r-l,.297,.258,light)
    else crown(f,l,r,top-.158,.306)
    f.box(u,top+.079,.055,r-l,.46,.157,stone)
    f.box(u,top+.316,.07,r-l,.081,.238,light)
  }
  if(modern)housing(f,e)
  else houses(f,id,e)
  if(id===hill&&e===3)descent(f)
  if(id===wells&&e===1)pendant(f,15.864,6.424,7.382)
  f.finish()
  return true
}

// The same dark aluminium return window and pebble-textured screen are
// visible next to the Lourdes figure at the far end of the western arm.
const windowPane=['su-corner',661,495,[592,287,625,306,629,397,597,380]]
const pebble=['su-corner',661,495,[28,352,70,343,71,423,27,427]]
function casement(f,u,y,b,h,col,screen=false){
  f.box(u,y+h/2,.048,b+.157,h+.172,.11,0x867860)
  surface(f,windowPane,u,y,.109,b,h)
  for(const k of [-.5,0,.5])f.bar(u+b*k,y+h/2,.128,.048,h+.041,.051,col)
  for(const k of S)f.bar(u,y+(1+k)*h/2,.128,b+.058,.045,.051,col)
  if(h>1.81)f.bar(u,y+h*.751,.139,b,.045,.061,col)
  f.box(u,y-.071,.112,b+.204,.099,.261,light)
  glass(f.w,f,u,y+.025,.152,b-.062,h-.053)
  if(screen){
    for(let j=-3;j<=3;j++)f.bar(u+j*b/8,y+h/2,.218,.023,h+.136,.025,iron)
    for(const k of S)f.bar(u,y+h*(.5+.328*k),.211,b+.113,.022,.029,iron)
  }
}
function screenedDeck(f,x,y,b,k,variant){
  const c=[0x76563a,0x46644a,0x646763,0x4c5452][(k+(variant===2?1:0))%4]
  f.box(x,y-.127,.421,b+.222,.205,.974,light)
  f.box(x,y+1.373,.051,b,2.828,.101,0xcebb99)
  casement(f,x,y+.058,1.593,2.123,variant===0?umber:ash)
  for(const s of S){
    f.box(x+s*(b/2+.027),y+1.453,.43,.172,2.931,.944,stone)
    f.bar(x+s*b/2,y+.527,.872,.043,1.07,.044,c)
    f.bar(x+s*b/2,y+.998,.52,.042,.053,.75,c)
  }
  for(const v of [.078,1.002])f.bar(x,y+v,.891,b+.071,.053,.054,c)
  if(k===0||k===2&&variant===2){
    for(let j=-1;j<=1;j++){
      const u=x+j*b/3
      surface(f,pebble,u,y+.152,.893,b*.268,.772)
      for(const s of S){
        f.bar(u+s*b*.137,y+.535,.912,.042,.808,.054,c)
        f.bar(u,y+.535+s*.381,.912,b*.277,.042,.059,c)
      }
    }
  }else{
    for(let j=-9;j<=9;j++)f.bar(x+j*b/20,y+.538,.893,.022,.939,.028,c)
    if(k===1)for(let j=-4;j<=4;j++)f.solid(x+j*b/10,y+.487,.901,
      new T.TorusGeometry(.089,.012,4,10).scale(.9,2.97,1),c)
    if(variant===1&&k===2)pots(f,x-.503,y+.912,.91,.846)
  }
}
function housing(f,e){
  // One continuous concrete slab datum around the court, independently of
  // the driveway gradient. The narrow stair lights break the balcony stacks.
  const stacks=[
    [[2.39,0],[6.27,2],[9.67,0]],
    [[1.975,0],[4.381,1],[8.169,0],[11.125,2],[15.291,0],[18.47,0]],
    [[2.79,0],[6.355,2],[10.484,0],[14.631,1],[18.893,0],[23.08,2],[27.298,0],[30.732,0]],
    [[1.98,0],[4.502,0],[7.38,0]]
  ][e]
  const groundDoors=rows.get(flats*10+e).cuts
  for(const [j,[u,type]] of stacks.entries()){
    const g=f.grade(u),c=j%3?0x88785b:0x686b67
    if(!groundDoors.some(o=>Math.abs(o.centre-u)<1.42))casement(f,u,g+.804,1.224,1.437,c,true)
    for(let k=0;k<4;k++){
      const y=-21.619+2.991*k
      if(type)screenedDeck(f,u,y,2.706,k,type)
      else casement(f,u,y+.572,1.243,1.532,c)
    }
    if(type)f.box(u,-9.719,.421,2.973,.159,1.024,light)
  }
  for(const u of [[.633,8.197],[6.323,13.157,19.71],[4.278,12.524,25.344,32.301],[.594,8.955]][e]){
    const g=f.grade(u)
    annaPipe(f,u,g+.036,f.top(u)-g-.108,0x675f52)
  }
  for(const [x,y] of [[[3.874,-17.45]],[[9.433,-15.63],[16.829,-21.404]],[[8.533,-18.725],[20.557,-15.55],[28.761,-18.659]],[[6.079,-15.21]]][e])annaUnit(f,x,y)
  const n=Math.ceil(f.L/2.556)
  for(let j=0;j<n;j++){
    const b=f.L/n,x=(j+.5)*b,y=f.grade(x)
    if(!groundDoors.some(o=>Math.abs(x-o.centre)<(b+o.width)/2+.02))
      f.box(x,y+.17,.058,b-.022,.603,.13,old)
  }
}

// Read each stack from the bottom. A closed room (g/G), open ironwork (b),
// paired casements (p), sash (w), louvres (l), shutters (s) or a high
// service light (h). The shared floor lines stop at the roof steps.
const runs={
  [wells+'-0']:[
    [2.71,-18.16,3.59,deep,'gbw'],[5.57,-18.16,3.59,ivory,'lws'],
    [8.3,-18.74,3.73,grey,'bgw'],[11.09,-18.74,3.73,sand,'ggl'],
    [15.33,-18.872,3.268,lagoon,'Gbw'],[19.04,-18.872,3.268,brick,'wwl'],
    [21.49,-19.81,3.85,ivory,'bgs'],[25.7,-19.81,3.85,olive,'gbs'],
    [28.12,-19.81,3.85,olive,'wll'],[30.27,-20.132,3.245,sky,'gbw'],
    [33.05,-20.132,3.245,oak,'pww'],[35.64,-20.132,3.245,grey,'bgl']
  ],
  [wells+'-1']:[
    [2.87,-20.132,3.245,grey,'wbs'],[6.39,-20.132,3.245,ivory,'ggw'],
    [9.55,-20.132,3.245,lagoon,'bps'],[13.55,-20.132,3.245,brick,'Ggw'],
    [16.02,-20.132,3.245,brick,'hlh'],[19.46,-19.034,3.538,ivory,'gbgw'],
    [21.72,-19.034,3.538,sand,'wlww'],[24.39,-19.034,3.538,deep,'Gbgw'],
    [28.81,-18.284,3.385,grey,'bglw'],[31.09,-18.284,3.385,ash,'wllw'],
    [store,-18.284,3.385,olive,'bgbs'],[36.66,-18.284,3.385,oak,'lwwh']
  ],
  [wells+'-3']:[
    [2.67,-13.82,3.34,grey,'gww'],[5.01,-13.82,3.34,sand,'hlh'],
    [7.3,-13.82,3.34,deep,'bgl'],[10.279,-14.82,3.71,ash,'sww'],
    [13.08,-14.82,3.71,ash,'gbw'],[17.45,-15.56,3.483,oak,'lh'],
    [20.04,-15.56,3.483,grey,'pw'],[22.42,-15.56,3.483,sage,'wh'],
    [25.6,-16.783,3.021,sky,'llw'],[27.76,-16.783,3.021,sky,'gbw'],
    [31.68,-16.783,3.021,oak,'bgl'],[34.73,-17.252,3.154,ash,'wsh'],
    [37.6,-17.252,3.154,deep,'gbw'],[40.91,-17.252,3.154,ivory,'lll'],
    [43.13,-17.73,3.356,olive,'wgw'],[45.76,-17.73,3.356,olive,'lhw']
  ],
  [hill+'-1']:[
    [2.5,-20.571,3.512,ivory,'gbw'],[6.24,-20.571,3.512,deep,'ggs'],
    [10.09,-20.294,3.2,ash,'h'],[12.39,-20.294,3.2,grey,'p'],[14.76,-20.294,3.2,ash,'h'],
    [18.63,-20.074,3.607,oak,'gbw'],[22.79,-18.906,3.042,olive,'ggbw'],
    [25.39,-18.906,3.042,sand,'wlwh'],[28.05,-18.906,3.042,umber,'bglw'],
    [31.43,-16.932,3.324,sky,'Ggbw'],[34.22,-16.932,3.324,sky,'wlwl'],
    [36.92,-16.932,3.324,lagoon,'ggbw'],[39.865,-16.14,3.721,ivory,'bbp'],
    [42.455,-16.14,3.721,ash,'gbw']
  ],
  [hill+'-3']:[
    [1.439,-12.22,3.538,ochre,'lw'],[3.933,-12.22,3.538,ivory,'gp'],
    [6.57,-12.22,3.538,ochre,'wl'],[8.65,-13.562,3.758,grey,'bg'],
    [11.8,-13.562,3.758,ash,'ll'],[14.39,-13.729,3.775,deep,'gg'],
    [16.807,-13.729,3.775,deep,'ww'],[18.834,-13.729,3.775,sky,'gb'],
    [22.69,-15.028,3.536,brick,'Gbw'],[25.734,-15.028,3.536,ivory,'sww'],
    [28.035,-15.028,3.536,0x45342a,'ggp'],[32.804,-16.951,3.729,0x423c36,'bggs'],
    [36.325,-16.951,3.729,0xc1b49e,'gbgl'],[39.342,-17.928,3.889,ochre,'llww'],
    [42.274,-17.928,3.889,0x143e32,'Gggw']
  ]
}
function houses(f,id,e){
  const lane=id===wells&&e===3,key=id+'-'+e
  const cut=rows.get(id*10+e).cuts
  const shutters={
    [wells+'-0']:[5.548,12.893,18.384,23.529,28.076,32.625],
    [wells+'-1']:[1.07,6.336,11.553,16.134,21.722,26.619,31.06,36.774],
    [wells+'-3']:[4.986,10.266,15.381,17.477,22.473,25.336,34.61,40.419,45.785],
    [hill+'-1']:[4.271,9.337,15.373,20.702,25.376,34.197,39.852,44.587],
    [hill+'-3']:[1.449,6.486,11.605,16.591,20.56,25.753,30.364,34.582,39.439,44.628]
  }[key]
  for(const [j,x] of shutters.entries()){
    const y=f.grade(x),colour=runs[key].find(t=>Math.abs(t[0]-x)<1.13)?.[3]??grey
    if(j%3===1||lane&&j>2)annaGrate(f,x,y+1.104,1.086,1.273,j%2)
    else{
      sash(f,x,y+.927,.996,1.413,colour,j%2?'d':'l')
      if(j%2)for(let n=-3;n<=3;n++)f.bar(x+n*.14,y+1.636,.268,.022,1.579,.021,iron)
    }
  }
  for(const [i,[x,level,step,colour,sequence]] of runs[key].entries()){
    for(const [j,ch] of [...sequence].entries()){
      const y=level+step*j
      if(ch==='g'||ch==='G'){
        const wide=ch==='G'
        gallery(f,x,y,wide?3.181:2.074,colour,wide?6:4,Math.min(step-.55,2.548),lane?.65:.878)
      }else if(ch==='b'){
        sash(f,x,y+.088,1.192,2.281,colour)
        metal(f,x,y,2.179,iron,lane?.596:.721,(i+j)%4===0)
      }else if(ch==='p')for(const s of S)sash(f,x+s*.521,y+.594,.667,1.622,colour)
      else if(ch==='h')sash(f,x,y+1.112,.867,.852,colour,'d')
      else sash(f,x,y+.512,1.135,1.744,colour,ch==='l'?'l':ch==='s'?'o':'')
    }
  }
  // Patches of limestone between the changes in level. Leave the face of
  // the recessed stair doors free, including the sliver beside the corner.
  const pipes={
    [wells+'-0']:[.573,6.853,12.182,16.962,24.21,29.19,37.375],
    [wells+'-1']:[.406,7.98,12.349,17.698,26.426,29.98,37.936],
    [wells+'-3']:[.556,8.899,15.934,23.601,29.705,33.196,38.995,46.971],
    [hill+'-1']:[.769,8.136,16.439,21.447,26.508,33.121,38.489,43.821],
    [hill+'-3']:[.439,5.648,10.483,15.654,23.981,29.831,38.095,43.892]
  }[key]
  for(const u of pipes){
    const y=f.grade(u)
    annaPipe(f,u,y+.091,f.top(u)-y-.583,0x706052)
    f.box(u+.167,y+2.31,.132,.193,.261,.119,tin)
  }
  for(let i=1;i<pipes.length;i++){
    const a=pipes[i-1],b=pipes[i],m=(a+b)/2
    annaWire(f,[[a,f.grade(a)+3.159,.169],[m,f.grade(m)+3.104,.19],[b,f.grade(b)+3.191,.176]],.015,iron,6)
    if(i%3===2&&b-a>5)annaUnit(f,b-.599,f.grade(b)+6.167,.271)
  }
  for(const c of cut){
    const {centre:x,width:b,height:h}=c,y=f.grade(x)
    if(c.depth<.694||c.depth>1)continue
    ledge(f,x,y+h+.249,b+.684,.302)
    for(const s of S)f.box(x+s*(b/2+.179),y+.315,.093,.222,.661,.211,old)
  }
  if(id===hill&&e===1){
    // The low band at the Old Hospital Street yard mouth lies well below
    // the apartment roofs on either side.
    for(const u of [9.273,15.404])annaGrate(f,u,-17.366,.825,.426)
    for(const u of [8.562,16.204])f.box(u,-18.041,.064,.32,4.557,.202,stone)
  }
}

// The address and side of the street are corroborated. A modest fascia
// labels the model, the typeface and stock are interpretive.
function grocery(f,{centre:x,width:b,height:h,depth:d}){
  const y=f.grade(x),z=-d+.066,cream=0xe3dabc
  f.box(x,y+.047,-d/2,b,.118,d+.024,'paving')
  f.box(x,y+h-.093,-d/2,b,.171,d,cream)
  f.box(x,y+1.308,z-.044,b,2.616,.093,0x302e27)
  for(const s of S){
    f.box(x+s*(b/2-.021),y+h/2,-d/2,.048,h,d,0xb3ac92)
    f.box(x+s*(b/2+.098),y+h/2,.106,.187,h,.204,stone)
    f.bar(x+s*(b/2-.022),y+1.295,.092,.044,2.607,.09,grey)
  }
  for(let j=0;j<5;j++)f.bar(x,y+h-.043-j*.049,.063,b,.039,.054,tin)
  const tints=[0x944331,0x577d8a,0x727646,0xedca74,0xefeadd,0xc78948,0x8d4737]
  for(let j=0;j<5;j++){
    const v=y+.345+j*.407
    f.bar(x,v,z+.123,b-.187,.071,.298,0xb9ae99)
    for(let k=0;k<18;k++){
      const a=x+(k-8.5)*.119,m=tints[(Math.floor(k/3)+3*j)%7],H=.185+((k+3*j)%4)*.025
      f.bar(a,v+.032+H/2,z+.148,.104,H,.114,m)
      f.bar(a,v+.032+H*.61,z+.207,.089,.056,.009,cream)
    }
  }
  for(const s of S){
    const u=x+s*.827
    for(let k=0;k<3;k++){
      f.bar(u,y+.245+.205*k,-.526,.536,.177,.478,0x52473b)
      for(let t=0;t<3;t++)f.bar(u,y+.21+.205*k+t*.048,-.273,.523,.024,.036,umber)
    }
    for(let k=-2;k<=2;k++)for(let t=0;t<3;t++)
      f.ball(u+k*.093,y+.794+.037*((t+k+2)%2),-.378-.106*t,.055,.062,.06,s===1?0xcb8a2f:0x758638,5)
  }
  f.box(x,y+2.576,-1.048,.932,.051,.168,0xfffce9)
  f.box(x,y+3.078,.152,b+.229,.462,.251,deep)
  const card=document.createElement('canvas')
  card.width=768;card.height=128
  const k=card.getContext('2d')
  k.fillStyle='#234139';k.fillRect(0,0,768,128)
  k.strokeStyle='#d1c7a2';k.lineWidth=3;k.strokeRect(7,7,754,114)
  k.font='bold 54px Georgia';k.fillStyle='#f2eed5';k.textAlign='center'
  k.fillText('ARCIPIERKU',384,63,713)
  k.font='bold 31px Arial';k.fillText('M I N I   M A R K E T',384,104,695)
  const map=new T.CanvasTexture(card)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mat=new T.MeshStandardMaterial({map,roughness:.73,name:'Arcipierku shop fascia'})
  f.solid(x,y+3.078,.281,new T.PlaneGeometry(b+.174,.429),mat)
}

// The school already supplies the building against the first 11.7 m.
// The lower service court opens beside the eastern return of the nave.
function eastReturn(f){
  const a=11.767,b=f.L,top=-5.22,x=(a+b)/2
  f.box(f.L/2,top-.097,.102,f.L,.238,.263,light)
  ledge(f,f.L/2,top-1.264,f.L,.369)
  const y=f.grade(x)
  f.box(x,y+.379,.058,b-a,1.423,.142,old)
  f.box(x,y+1.145,.083,b-a,.145,.219,stone)
  for(const u of [a+.476,b-.566]){
    const low=f.grade(u)-.092
    f.box(u,(low+top-1.536)/2,.079,.711,top-low-1.536,.182,stone)
    ledge(f,u,top-1.505,.923,.296)
    f.box(u,low+.675,.104,.847,1.383,.204,old)
  }
  // No openings in line with the school. A single high light matches the
  // nave window register, inferred from the opposite side and interior.
  const u=b*.706,t=top-5.923
  f.box(u,t+1.109,.082,1.58,2.601,.148,light)
  surface(f,['ns-madalena',1658,2344,[774,838,898,844,896,1083,776,1079]],u,t,.165,1.212,2.218)
  ledge(f,u,t-.027,1.816,.342)
  ledge(f,u,t+2.523,1.833,.305)
  for(let k=-2;k<=2;k++)f.bar(u+.217*k,t+1.109,.176,.027,2.227,.043,iron)
  annaPipe(f,a+1.216,y+.021,top-y-1.495,0x79705d)
  f.finish()
  return true
}

// Vincentz's downhill sightline has two distinct hanging fittings. The
// curved yoke, flattened shade and small central collar hang from the
// lowest point on a shallow cable, clear of the lines on the balconies.
function pendant(f,u,b,H){
  const h=f.grade(u)+H,v=b*.5,c=0x2d302e
  annaWire(f,[[u,h+.172,.034],[u,h+.033,v*.58],[u,h,v],[u,h+.043,b*.716],[u,h+.168,b]],.014,c,18)
  f.column(u,h-.473,v,.021,.021,.967,c,8)
  for(const s of S)for(const [j,a] of [.09,.397].entries()){
    const w=j?.198:.126
    annaWire(f,[[u,h-a,v],[u,h-a-.109,v+s*w*.89],[u,h-a-.242,v+s*w],
      [u,h-a-.278,v+s*w*.59],[u,h-a-.214,v+s*w*.456]],.014,c,11)
  }
  f.column(u,h-.888,v,.077,.069,.072,c,10)
  f.column(u,h-.998,v,.111,.32,.124,c,14)
  f.column(u,h-1.088,v,.324,.319,.063,c,14)
  f.ball(u,h-1.112,v,.285,.154,.285,0x949180,12)
  f.column(u,h-1.229,v,.185,.112,.058,c,12)
  for(const d of [.052,b-.02])f.box(u,h+.162,d,.121,.19,.072,c)
}
function descent(f){
  pendant(f,27.13,5.566,8.839)
  // Glazed sides and the bracket bars facing the camera at the top
  // of the slope. Each panel is a separate plane on a deep wooden case.
  const pane=['ij-descent',740,1110,[182,282,210,281,210,329,182,329]]
  for(const [x,y,b,colour] of [[28.035,-15.028,2.074,0x45342a],
    [32.804,-13.222,2.074,0x423c36],[36.325,-16.951,2.074,0xc1b49e],
    [36.325,-9.493,2.074,0xc1b49e],[42.274,-17.928,3.181,0x143e32],
    [42.274,-14.039,2.074,0x143e32],[42.274,-10.15,2.074,0x143e32]]){
    const u=x-b/2
    const near={solid:(a,Y,d,g,m)=>f.solid(u-d,Y,a,g.rotateY(-Math.PI/2),m)}
    surface(near,pane,.44,y+.834,.029,.647,1.148)
    for(const a of [.106,.775])f.bar(u-.037,y+1.417,a,.048,1.26,.041,colour)
    for(const v of [.791,1.985])f.bar(u-.051,y+v,.448,.047,.062,.731,colour)
  }
  const x=40.014,y=-13.459
  for(const a of [x-.972,x+.966]){
    f.bar(a,y+.052,.815,.043,.053,1.636,tin)
    f.bar(a,y-.127,1.114,.039,.041,.84,grey,0,-.437)
  }
  annaWire(f,[[x-.975,y+.056,1.609],[x,y,1.609],[x+.977,y+.056,1.609]],.012,iron)
  // A linen edge is scalloped between pegs. The folded edges are visible
  // down the lane, so each return is a narrow, curved double-sided cloth.
  for(const [i,[a,b,h,c]] of [[-.715,.287,.521,0x435469],[-.392,.227,.697,0xa7b9bc],
    [-.116,.268,.613,0x617084],[.384,.669,.847,0xdee0d7]].entries()){
    const geo=new T.PlaneGeometry(b,h,9,6),pos=geo.attributes.position
    for(let j=0;j<pos.count;j++){
      const q=pos.getX(j)/b+.5,t=.5-pos.getY(j)/h
      pos.setXYZ(j,pos.getX(j)+.064*t*t,pos.getY(j)-.039*Math.sin(q*Math.PI)+.022*t*Math.sin(9*q+i),
        .046*Math.cos(11*q+i)*(.33+t)+.107*t*t)
    }
    geo.computeVertexNormals()
    f.solid(x+a,y-h/2+.038,1.609,geo,c)
    const back=geo.clone(),idx=back.index.array
    for(let i=0;i<idx.length;i+=3)[idx[i],idx[i+2]]=[idx[i+2],idx[i]]
    back.computeVertexNormals()
    f.solid(x+a,y-h/2+.038,1.609,back,c)
    for(const s of S)f.bar(x+a+s*b*.41,y+.046,1.632,.023,.089,.051,s===1?tin:ochre)
  }
}
