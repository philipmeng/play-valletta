import * as T from 'three'
import {annaFrame,annaPipe,annaDoor,annaGrate,annaWire,annaRail} from './annaStreet.js'
import {gallery,sash,metal,ledge,pots} from './ursulaCentral.js'
import {arc,pediment,crown} from './merchantsStone.js'
import {consoleStone} from './christopher.js'
import {surface,glass} from './storefront.js'

// At 22 the kitchen window and the door to the dining room are on
// perpendicular streets. Local distances run east and uphill respectively.
const lot=730429467,pi=Math.PI,S=[-1,1]
const stone='stone',light='light',old='dark',blue=0x547595,sky=0x90abc7
const spruce=0x345349,sage=0x74827a,blueDoor=0x175787,red=0x9f2332
const iron=0x262829,coal=0x232526,brass=0xb99b5c,white=0xeee9dd
const bone=0xd7cbb4,grey=0x736d66,oak=0x714835,walnut=0x482e27
const plan=a=>a.map(([centre,width,depth,height,colour,rise])=>({centre,width,depth,height,colour,rise}))
const bakery=plan([
  [2.608,2.358,1.438,3.22],[4.696,1.046,.556,2.819,white],
  [6.907,1.451,.714,3.298,walnut,.686],[8.649,.88,.453,2.702,coal],[10.687,1.266,.658,3.066,blue],
  [14.849,2.025,.625,3.265,oak,.428],[18.061,1.282,.644,3.449,oak,.183],
  [20.909,1.801,.872,3.81,0x292722],[23.482,1.263,.629,3.334,walnut,.291],
  [26.552,1.775,.764,3.199,coal,.387],[30.873,1.637,.822,3.368,blueDoor,.503],
  [34.672,2.015,.691,3.296,sage,.611],[38.628,1.728,.632,3.249,0x4e565b,.494],
  [43.184,1.911,.709,3.232,red,.812],[46.307,1.298,.521,2.973,red,.344],
  [48.719,1.289,.549,2.99,red,.334],[51.694,2.517,1.394,3.041],
  [56.405,4.998,1.481,3.037],[60.263,1.338,.619,3.347,walnut],
  [64.331,1.774,.573,3.447,grey],[66.902,1.364,.627,3.271,spruce,.62],
  [70.11,1.684,.542,3.089,sage],[72.908,1.311,.609,3.222,oak,.568],
  [75.974,1.491,.641,3.012,spruce,.366]
])
const john=plan([
  [2.239,1.382,.538,3.014,spruce,.513],[5.465,1.173,.422,2.538,grey],
  [9.306,1.414,.661,3.061,oak,.495],[12.369,1.357,.614,2.992,walnut,.35],
  [15.461,1.272,.468,3.018,oak,.349],[18.655,1.827,.664,3.297,spruce,.825],
  [21.543,1.39,.619,2.991,grey,.316],[24.884,1.361,.566,3.227,coal,.395],
  [28.144,1.416,.624,3.18,bone],[31.327,1.559,.521,3.222,walnut,.306],
  [34.653,1.398,.53,3.051,0x955533,.232],[36.728,1.161,.593,2.838,oak,.534],
  [39.237,1.296,.496,2.641,walnut],[42.477,2.213,.55,3.133,blue],
  [45.681,.974,.461,2.536,blue],[49.611,1.396,1.642,3.075]
])
// End bay (exclusive) and absolute local cornice. Keep the two portions of
// the corner house on the same level as St John Street drops away.
const heights={0:[[3,-2.33],[7,-2.765],[10,1.663],[13,1.108],[15,1.489],[19,3.316]],
  3:[[3,-6.92],[6,-4.863],[8,-3.782],[13,-2.33]]}
export const guzeCuts=(id,e)=>id===lot?(e===0?bakery:e===3?john:undefined):undefined
export function guzeRoofs(id,e,bays){
  if(id!==lot||!heights[e])return
  let j=0
  for(const [end,h] of heights[e])while(j<end)bays[j++].roof=h
}
export function guze(w,face,id,e,bays,piece){
  const doors=guzeCuts(id,e)
  if(!doors)return false
  const f=annaFrame(w,face)
  let a=0
  for(const [end,h] of heights[e]){
    const b=end*f.L/bays.length
    crown(f,a,b,h,.399)
    f.box((a+b)/2,h-.789,.046,b-a,.098,.135,light)
    a=b
  }
  for(const o of doors)if(o.colour)annaDoor(f,o,o.colour,o.rise)
  if(e===0){
    kitchen(f,bakery[0]);cornerHouse(f);salon(f);suites(f);spectacles(f);lucia(f)
  }else{
    stairDoor(f,john.at(-1));returnHouse(f);linen(f);lower(f)
  }
  const drains=e===0?[11.943,28.397,40.873,53.395,61.541,77.766]:[.536,12.995,22.981,32.426,44.415,51.747]
  let last=.051
  for(const x of drains){
    const y=f.grade(x),top=bays[Math.floor(x*bays.length/f.L)].roof
    annaPipe(f,x,y+.094,top-y-.824,0x837162)
    if(x-last>1){
      const mid=(x+last)/2,h=Math.max(f.grade(last),y)+3.97
      annaWire(f,[[last,h+.21,.141],[mid,h,.17],[x,h+.185,.16]],.014,iron,10)
    }
    last=x
  }
  f.finish()
  return true
}

// Lettering is drawn from scratch. Photographic samples elsewhere are the
// same credited glazing and timber already used in the old town.
function label(f,x,y,d,b,h,lines,bg,fg,font='Arial',weight='bold',tilt=0){
  const canvas=document.createElement('canvas'),k=canvas.getContext('2d')
  canvas.width=Math.min(864,Math.ceil(272*b));canvas.height=Math.min(640,Math.ceil(320*h))
  const W=canvas.width,H=canvas.height
  k.fillStyle=bg;k.fillRect(0,0,W,H);k.fillStyle=fg;k.textAlign='center';k.textBaseline='middle'
  k.font=weight+' '+H*.74/lines.length+'px '+font
  lines.forEach((s,i)=>k.fillText(s,W*.5,H*(i+.53)/lines.length,W*.938))
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mat=new T.MeshStandardMaterial({map});mat.name='Old Bakery · '+lines.join(' ')
  f.solid(x,y,d,new T.PlaneGeometry(b,h).rotateX(tilt),mat)
}
function frame(f,x,y,d,b,h,c,t=.064){
  for(const s of S){
    f.bar(x+s*(b-t)/2,y,d,t,h,t,c)
    f.bar(x,y+s*(h-t)/2,d,b-t,t,t,c)
  }
}
function stop(f,x,d,b,t){
  const [u,v]=f.at(x,d)
  f.w.block(u,v,b,t,f.yaw)
}
function room(f,o,timber){
  const {centre:x,width:b,height:h,depth:d}=o,y=f.grade(x)
  f.box(x,y+.018,-d/2,b,.099,d+.07,'paving')
  f.box(x,y+h-.074,-d/2,b,.134,d,timber)
  for(const s of S)f.box(x+s*(b/2-.029),y+h/2,-d/2,.072,h,d,light)
  f.bar(x,y+h/2,-d+.031,b,h,.059,walnut)
  return y
}
function menu(f,u,y,d,c){
  f.bar(u,y,d,.317,.415,.062,c)
  f.bar(u,y,d+.036,.267,.359,.016,0xf0e0c0)
  for(let j=0;j<11;j++)f.bar(u,y+.127-j*.025,d+.047,j%4?.168:.123,j%4?.004:.009,.004,j%4?0x80715b:walnut)
}
function kitchen(f,o){
  const {centre:x,width:b}=o,y=room(f,o,walnut)
  // Three distinct lights, brass letters, blue raised field panels, the
  // sewing machine in the display at the right, and a central frosted arch.
  f.bar(x,y+1.52,-1.114,b,2.648,.092,0x534230)
  surface(f,'enoteca',x,y+.255,-1.049,2.11,2.493)
  f.bar(x,y+.901,-.597,b,.112,.86,walnut)
  for(let i=-1;i<2;i++){
    const u=x+i*.791,z=i?.138:-.035
    f.bar(u,y+.417,z,.78,.827,.13,blue)
    frame(f,u,y+.432,z+.086,.644,.491,sky,.048)
    f.bar(u,y+.431,z+.092,.547,.423,.048,blue)
    frame(f,u,y+1.563,z,.791,1.568,blue,.083)
    if(i)f.bar(u,y+.834,-.302,.752,.075,.855,blue)
    glass(f.w,f,u,y+.845,z+.031,.726,1.438)
  }
  for(const s of S){
    f.bar(x+s*1.235,y+1.334,.111,.128,2.672,.308,blue)
    f.bar(x+s*.784,y+2.513,.163,.839,.396,.21,blue)
    label(f,x+s*.789,y+2.519,.281,.616,.174,['bistro'],'#557294','#d3b387')
    f.bar(x+s*1.131,y+3.169,.355,.044,.047,.448,iron)
    f.bar(x+s*1.131,y+3.167,.562,.281,.063,.088,iron)
  }
  f.solid(x,y+2.327,.214,new T.CircleGeometry(.393,18,0,pi),bone)
  arc(f,x,y+2.327,.283,.791,.369,.042,.093,blue)
  f.bar(x,y+2.958,.164,2.654,.46,.39,blue)
  for(const v of [2.764,2.697,3.188])f.bar(x,y+v,.209,2.745,.057,.448,blue)
  label(f,x,y+2.986,.366,1.061,.368,['guzé'],'#527192','#dfc087','Arial','normal')
  label(f,x-.799,y+1.932,-.042,.558,.654,['Guzé Bistro','Lunch','Dinner'],'#273844','#f9ebd7','Georgia','italic')
  menu(f,x+.675,y+1.782,-.064,oak);menu(f,x+.957,y+1.571,-.083,walnut)
  f.bar(x+.794,y+.957,-.117,.518,.058,.246,coal)
  f.bar(x+.896,y+1.104,-.089,.085,.217,.087,coal)
  f.bar(x+.762,y+1.216,-.102,.348,.083,.109,coal)
  f.bar(x+.602,y+1.115,-.09,.019,.148,.024,brass)
  f.solid(x+.991,y+1.192,-.059,new T.TorusGeometry(.077,.012,4,12),iron)
  for(let i=0;i<4;i++)f.column(x-.994+i*.131,y+1.022,-.095,.047,.042,.173,i%2?oak:bone)
}
function palm(f,x,d){
  const y=f.w.ground(...f.at(x,d))
  f.column(x,y+.226,d,.202,.151,.462,0x4a4947,10)
  f.column(x,y+.446,d,.217,.219,.052,iron,10)
  for(let i=0;i<12;i++){
    const a=i*2.398,r=.132+.053*(i%3),h=.713+.068*(i%6)
    const centre=[x+Math.sin(a)*r,y+h,d+Math.cos(a)*r]
    annaWire(f,[[x,y+.429,d],[x+Math.sin(a)*r*.5,y+.541,d+Math.cos(a)*r*.51],centre],.012,0x627a46,5)
    for(let j=-2;j<=2;j++){
      const q=a+j*.472
      const fan=new T.ConeGeometry(.029,.319,4).rotateZ(-.75).rotateY(pi/2-q)
      f.solid(centre[0]+.103*Math.sin(q),centre[1]+.114,centre[2]+.103*Math.cos(q),fan,i%2?0x446238:0x648050)
    }
  }
  stop(f,x,d,.363,.373)
}
function stairDoor(f,o){
  const {centre:x,width:b,depth:d}=o,y=room(f,o,oak)
  // The game floor is continuous inside the plot. Reproduce the apparent
  // drop to the lower timber leaf by cropping it at the threshold.
  f.bar(x,y+1.995,-d+.092,b,1.891,.064,0xb36b32)
  const crates=[0xc98545,0xcc9957,0xd39859,0xb76c38]
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
    const u=x+(j-1)*.422,v=y+1.427+i*.304,z=-d+.147
    f.bar(u,v,z,.412,.296,.039,crates[(j*3+i)%4])
    f.bar(u,v+.073,z+.024,.247,.023,.012,oak)
    f.bar(u,v-.071,z+.023,.161,.011,.013,oak)
    f.ball(u,v+.008,z+.03,.062,.037,.011,j===1&&i===2?walnut:0x975429,6)
  }
  const z=-d+.271
  f.bar(x,y+.798,z,1.169,1.557,.138,walnut)
  surface(f,'cafe',x,y+.472,z+.077,.843,.969)
  glass(f.w,f,x,y+.463,z+.104,.839,.953)
  frame(f,x,y+.957,z+.134,.932,1.015,walnut)
  f.bar(x-.495,y+.658,z+.153,.024,.247,.038,brass)
  f.bar(x-.443,y+.691,z+.162,.136,.034,.059,brass)
  const amber=new T.MeshBasicMaterial({color:0xffc074})
  f.ball(x+.059,y+1.223,z+.19,.03,.045,.03,amber)
  f.bar(x,y+2.94,-.844,b-.046,.036,.264,0xf0c081)
  for(const s of S){
    f.bar(x+s*.635,y+1.516,-.459,.062,2.986,.941,blueDoor)
    f.bar(x+s*.633,y+1.514,.025,.087,3.05,.077,blue)
    f.bar(x+s*.975,y+2.485,.078,.119,.138,.088,iron)
    f.bar(x+s*.975,y+2.41,.083,.102,.012,.061,0xffd17f)
  }
  f.box(x,y+3.271,.097,b+.39,.343,.199,light)
  f.bar(x,y+3.266,.214,1.223,.241,.045,oak)
  label(f,x,y+3.27,.239,1.209,.239,['guzé'],'#946746','#242026','Arial','normal')
  for(let j=0;j<3;j++)menu(f,x-2.007+j*.365,y+2.014+j*.035,.163,[iron,oak,blue][j])
  palm(f,x-.925,.334);palm(f,x+.972,.325)
  const u=x-1.764,v=f.w.ground(...f.at(u,.649))
  for(const s of S)f.bar(u,v+.425,.646+s*.143,.563,.881,.04,blueDoor,0,-s*.317)
  label(f,u,v+.477,.802,.467,.655,['Opening','Hours','·','Lunch','Dinner'],'#222c33','#eff1dc','Georgia','italic',-.317)
  stop(f,u,.645,.567,.512)
}

function supported(f,x,y,b,n,d=.842){
  for(let i=0;i<n;i++)consoleStone(f,x+(i/(n-1)-.5)*(b-.426),y-.149,d)
}
function blueLight(f,x,y,h,arch=false){
  sash(f,x,y,1.316,h,blue)
  frame(f,x,y+h/2,.176,1.706,h+.265,sky,.159)
  f.bar(x,y-.128,.235,1.923,.124,.291,blue)
  if(arch){
    arc(f,x,y+h+.112,.277,1.407,.613,.166,.227,blue)
    arc(f,x,y+h+.112,.299,1.622,.724,.066,.119,sky)
  }else f.bar(x,y+h+.18,.186,1.948,.159,.321,sky)
}
function swags(f,x,y){
  for(const h of [0,.058])annaWire(f,[[x-.458,y,.242],[x,y-.185-h,.291],[x+.458,y,.242]],.035,bone)
  for(const s of S)f.ball(x+s*.475,y-.054,.256,.053,.115,.061,brass)
}
function cornerHouse(f){
  // VAL 1061, 1071 and 1738. The blue case turns the corner in a curve.
  // The shell and its Juliet are one complete storey below the gallery.
  const x=bakery[0].centre,y=-12.346,t=-7.55
  blueLight(f,x,y+.068,2.352,true)
  for(let i=-3;i<=3;i++){
    const a=i*.21
    f.bar(x+Math.sin(a)*.257,y+2.711,.244,.086,.516,.082,0xd5ae63,-a)
  }
  annaRail(f,x,y,2.375,iron,.574)
  f.box(6.197,-8.503,.038,12.37,.147,.126,light)
  gallery(f,1.995,t,3.995,blue,5,2.916,.946)
  supported(f,2.266,t,3.472,3,.868)
  const quarter=(v,h,r,c)=>f.solid(.002,t+v,0,new T.CylinderGeometry(r,r,h,12,1,false,-pi/2-.034,pi/2+.04),c)
  quarter(-.114,.219,1.018,light);quarter(.368,.774,.972,blue)
  quarter(1.818,2.177,.961,'glass')
  for(const j of [0,.754,.851,2.368,2.871,2.997])quarter(j,.084,j===2.997?1.098:1.034,blue)
  for(let i=0;i<=4;i++){
    const a=pi*.125*i
    f.column(-.981*Math.sin(a),t+1.482,.981*Math.cos(a),.051,.051,2.925,blue,6)
  }
  f.column(-.171,t-.571,.188,.691,.219,.814,stone,10)
  f.column(-.171,t-1.014,.188,.251,.288,.131,light,10)
  f.ball(-.24,t-1.149,.252,.191,.167,.196,light)
  const v=-12.289
  sash(f,6.907,v+.028,1.421,2.088,bone)
  arc(f,6.907,v+2.154,.216,1.501,.431,.148,.194,light)
  annaRail(f,6.907,v,2.14,0xad9d7f,.613)
  for(const a of [5.054,8.885])sash(f,a,v+.227,.777,1.451,white)
  gallery(f,10.68,v,2.362,blue,4,2.498,.791)
  for(const u of [6.907,10.523]){
    blueLight(f,u,t+.089,2.739);swags(f,u,t+3.147)
    if(u===6.907)pediment(f,u,t+3.416,2.051,.488,false)
  }
  annaRail(f,6.907,t,4.311,iron,1.061)
  supported(f,6.907,t,4.311,4,1.003)
  sash(f,8.917,-4.28,.623,.874,bone)
}
function salon(f){
  // The central doorway at 28 is a full storey taller in silhouette than
  // the adjacent small door at 27. The fanlight sits above a carved lintel.
  const x=20.909,t=-7.374,v=-12.097,o=bakery[7],cap=f.grade(x)+o.height
  for(const s of S){
    const u=x+s*1.092
    f.box(u,cap-1.856,.154,.311,3.715,.332,light)
    for(const j of [-.06,-.191,-.4])f.box(u,cap+j,.184,.491,.123,.419,stone)
    consoleStone(f,u,cap-.133,.327)
  }
  ledge(f,x,cap+.37,3.372,.483)
  f.solid(x,cap+.37,.074,new T.CircleGeometry(.838,18,0,pi),coal)
  arc(f,x,cap+.37,.294,1.676,.84,.23,.293,stone)
  arc(f,x,cap+.37,.348,1.709,.839,.075,.098,light)
  for(let k=-2;k<=2;k++)f.solid(x+.265*k,cap+.624,.114,new T.TorusGeometry(.161,.014,4,12),grey)
  gallery(f,x,t,4.753,0xa69987,7,2.836,1.074)
  supported(f,x,t,4.548,4,1.01)
  surface(f,['gzf-salon',310,416,[97,266,118,260,124,284,89,288]],x,cap+.408,.13,1.59,.765,null,.745)
  surface(f,['gzf-salon',310,416,[65,180,147,145,147,182,65,209]],x,t+.792,1.09,4.652,1.521)
  for(const u of [14.849,26.552]){
    gallery(f,u,v,2.267,0xafa598,3,2.61,.809)
    sash(f,u,t+.091,1.405,2.451,bone,'l')
    ledge(f,u,t+2.984,1.844,.345)
    swags(f,u,t+2.882)
  }
  for(const [i,{centre:u,height}] of bakery.slice(5,10).entries()){
    const n=26+i
    label(f,u,f.grade(u)+height+(n===28?.555:.243),n===28?.429:.126,.407,.246,[String(n)],'#cbba98','#44342a','Georgia','italic')
  }
  annaGrate(f,16.659,f.grade(16.659)+.782,.444,.714)
  // The remnant of the trade advertisement survives between the cases.
  label(f,17.814,v+1.249,.043,1.345,1.937,['ROOMS','HAIRDRESSING','·','DIPLOMA','EXAMINING PROFESSOR','CERTIFICATE','LONDON 1916'],'#c7bfab','#777265','Georgia')
  f.box(x,t+3.138,.089,1.19,.74,.125,stone)
  arc(f,x,t+3.479,.245,1.228,.304,.105,.227,light)
  for(const s of S)f.box(x+s*.676,t+3.181,.146,.152,.632,.195,light)
}
function stoneBalusters(f,x,y){
  for(let i=-2;i<=2;i++){
    f.column(x+i*.259,y+.273,.264,.102,.049,.229,light,7)
    f.column(x+i*.259,y+.102,.264,.05,.09,.155,light,7)
    f.column(x+i*.259,y+.445,.264,.066,.097,.141,light,7)
  }
  for(const h of [0,.517])f.box(x,y+h,.192,1.652,.117,.438,light)
}
function suites(f){
  // Mulberry Suites and its neighbour. The latter's six/five/six red
  // lights and red shutters are from the November 2023 photograph.
  label(f,32.003,f.grade(30.873)+1.692,.153,.473,.33,['MULBERRY','SUITES'],'#1f2b34','#f2dfaa','Georgia')
  label(f,30.873,f.grade(30.873)+3.697,.158,.287,.196,['31'],'#d7ccb3','#332f2c')
  for(const [x,paint,start,end,y] of [[34.746,sage,28.801,41.146,-10.432],[47.369,red,41.146,53.49,-9.792]]){
    const mul=paint===sage
    if(mul)crown(f,start,end,y+7.099,.38)
    for(let i=0;i<3;i++){
      const v=y+i*(mul?3.779:3.603),b=mul?5.453:5.313-.284*i
      gallery(f,x,v,b,paint,mul&&i===2||!mul&&i===1?5:6,2.616,.912)
      if(!i)supported(f,x,v,b,4)
      for(const s of S){
        const u=x+s*(mul?4.124:4.087),bal=!mul&&i<2
        sash(f,u,v+(bal?.652:.19),1.209,bal?1.896:2.148,paint,!mul&&s===1?'o':'l')
        if(bal)stoneBalusters(f,u,v+.058)
        if(!mul&&i===1){
          pediment(f,u,v+2.854,1.833,.279,false,.194)
          swags(f,u,v+2.819)
        }else ledge(f,u,v+2.797,1.612,.288)
      }
    }
  }
}
function spectacles(f){
  // Two shopfronts on either side of the party wall share a name but
  // have different depth, fascias and timberwork.
  for(const [i,n,c]of [[16,2,white],[17,4,0x684d3d]]){
    const o=bakery[i],{centre:x,width:b}=o,y=room(f,o,c),s=b/n
    f.bar(x,y+2.849,.067,b+.143,.467,.221,i===16?iron:walnut)
    label(f,x,y+2.853,.187,b-.08,.362,[i===16?'JOS CAMILLERI':'JOS. CAMILLERI  OPTICIAN'],i===16?'#25262b':'#4b3229',i===16?'#f2ede1':'#e1bd7d')
    if(i===17)surface(f,['gzf-spectacles',310,416,[6,365,203,357,203,373,4,380]],x,y+2.666,.201,b-.103,.372)
    for(let j=0;j<n;j++){
      const u=x+(j+.5-n/2)*s,door=i===16?j===1:j===1||j===3,z=door?-.521:-.062
      f.bar(u,y+1.427,-1.062,s-.02,2.276,.04,0x55443a)
      if(door)surface(f,'entry',u,y+.14,-.997,s-.034,2.429)
      else{
        f.bar(u,y+1.302,-.747,s-.146,2.309,.086,0xc8bda0)
        for(let k=0;k<4;k++){
          const v=y+.761+k*.403
          f.bar(u,v,-.395,s-.087,.042,.665,c)
          for(let l=-1;l<=1;l++){
            const a=u+l*.312
            for(const h of S)f.solid(a+h*.06,v+.096,-.228,new T.TorusGeometry(.051,.008,4,9).scale(1,.78,1),k%2?brass:coal)
            f.bar(a,v+.104,-.228,.04,.012,.014,iron)
          }
        }
        f.bar(u,y+.365,z,s-.018,.721,.15,c)
      }
      frame(f,u,y+1.379,z+.045,s-.03,2.536,c,.113)
      glass(f.w,f,u,y+(door?.185:.732),z+.046,s-.144,door?2.408:1.85)
    }
  }
  for(const v of [-9.007,-4.655]){
    gallery(f,57.584,v,4.871,0x897866,6,2.744,.963)
    supported(f,57.584,v,4.871,4,.918)
    surface(f,['gzf-spectacles',310,416,[72,229,224,225,226,265,73,268]],57.584,v+.781,.981,4.756,1.432)
    for(const s of S)sash(f,57.584+s*3.239,v+.377,1.002,2.176,0xa09381,'l')
    for(let i=0;i<4;i++){
      const u=57.584+(i/3-.5)*4.445
      for(let j=0;j<6;j++)f.ball(u+.073*Math.cos(j*pi/3),v-.251+.073*Math.sin(j*pi/3),.933,.044,.044,.037,light,5)
    }
  }
  const x=50.144,d=.484,y=f.w.ground(...f.at(x,d))
  f.column(x,y+.592,d,.177,.184,1.184,0xaa272e,12)
  for(const [h,r,c] of [[.094,.213,iron],[.248,.196,iron],[1.097,.203,red],[1.227,.221,red]])f.column(x,y+h,d,r,r,.071,c,12)
  f.ball(x,y+1.25,d,.208,.066,.208,red)
  f.bar(x,y+1.015,d+.174,.19,.039,.039,iron)
  f.bar(x,y+.732,d+.182,.134,.152,.021,white)
  surface(f,['gzf-post',310,416,[141,372,154,372,154,384,141,384]],x,y+.661,d+.197,.131,.145)
  stop(f,x,d,.411,.421)
}
function lucia(f){
  // Facing the niche on the other side of St Lucy Street are seven axes.
  // Three green bays below, two at the higher level and a plain central tablet.
  const x=70.017,v=-5.944
  for(const [u,y,b] of [[63.442,v-.96,2.342],[x,v-.153,2.526],[76.249,v,2.665],
    [63.49,-1.561,3.191],[76.124,-1.561,3.343]]){
    gallery(f,u,y,b,spruce,y===-1.561?5:3,2.49,.836)
    supported(f,u,y,b,2,.808)
  }
  ledge(f,x,-2.268,16.343,.317)
  for(const [i,u]of [65.689,67.775,72.326,74.267].entries()){
    sash(f,u,v+.237,1.061,2.273,spruce,'l')
    sash(f,u,-1.452,1.216,2.377,spruce,'l')
    pediment(f,u,1.269,1.725,.469,i===0||i===3)
  }
  surface(f,['gzf-corner',416,310,[52,146,126,169,125,198,52,182]],63.442,v-.155,.854,2.26,1.168)
  ledge(f,x,.231,1.604,.352)
  frame(f,x,.684,.145,1.316,.647,bone,.115)
  for(const s of S)swags(f,x+s*.038,1.143)
  annaGrate(f,62.497,f.grade(62.497)+1.054,.805,1.456)
}

function returnHouse(f){
  const top=-7.55,x=49.611
  gallery(f,f.L-2.076,top,4.153,blue,5,2.916,.946)
  supported(f,f.L-2.355,top,3.457,3,.877)
  f.box(42.142,-8.503,.054,20.061,.14,.153,light)
  blueLight(f,x,-13.048,3.756)
  for(let j=0;j<10;j++)f.bar(x,-10.938+.072*j,.249,1.227,.051,.05,blue)
  f.bar(x,-11.013,.233,1.461,.144,.103,stone)
  for(const [u,v] of [[42.477,-14.117],[39.237,-15.073]]){
    blueLight(f,u,v,2.418)
    blueLight(f,u,v+2.751,2.16,u>40)
    const b=2.149,d=.611
    f.box(u,v-.081,d/2,b+.093,.164,d+.137,light)
    for(const s of S)for(const a of [0,.52,1]){
      f.bar(u+s*b/2,v+.512,d*a,.031,1.024,.029,iron)
      f.bar(u+s*b*a/2,v+.512,d,.027,1.024,.031,iron)
    }
    for(let j=0;j<=5;j++){
      f.bar(u,v+.063+.186*j,d,b,.032,.041,iron)
      for(const s of S)f.bar(u+s*b/2,v+.063+.186*j,d/2,.034,.031,d,iron)
    }
    for(let j=-4;j<=4;j++)f.bar(u+j*.151,v+3.227,.263,.023,.964,.024,iron)
    f.bar(u,v+3.702,.261,1.357,.05,.04,iron)
  }
  annaGrate(f,39.237,-16.179,1.018,.596,1)
  for(const u of [34.653,42.477])blueLight(f,u,top+.096,2.836)
  gallery(f,38.766,top,2.735,blue,4,2.723,.862)
  supported(f,38.766,top,2.733,2,.816)
  gallery(f,34.653,-11.794,2.568,blue,4,2.581,.785)
  annaRail(f,34.653,-15.505,2.102,bone,.747)
  sash(f,34.653,-15.475,1.274,2.165,bone)
  for(const u of [37.061,40.697,45.36]){
    annaGrate(f,u,-4.571,.787,.983)
    ledge(f,u,-4.553,1.041,.228)
  }
  const v=-15.168
  sash(f,28.144,v+.012,1.256,2.339,0x49443d)
  for(const [u,c] of [[24.884,iron],[31.327,0xa58a67]]){
    sash(f,u,v,1.457,2.434,c)
    metal(f,u,v,2.286,c,.714)
    for(const y of [-11.704,-8.043]){
      sash(f,u,y,1.422,2.118,bone)
      pediment(f,u,y+2.396,1.672,.284,false,.177)
    }
  }
  for(const y of [-11.604,-7.962])gallery(f,28.144,y,3.843,bone,5,2.618,.858)
  const y=f.grade(28.144)+3.226
  pediment(f,28.144,y+.381,2.162,.526,true)
  label(f,28.144,y+.172,.224,.423,.243,['76'],'#b49571','#594335','Georgia')
  for(const s of S)f.box(28.144+s*.866,y-1.558,.154,.199,3.246,.297,old)
  annaWire(f,[[31.546,v+2.616,.094],[31.247,v+2.881,.704],[30.713,v+3.116,1.087]],.032,grey)
  f.ball(30.679,v+3.115,1.175,.282,.088,.122,grey)
}

function linen(f){
  // Number 73. The wash line is in front of the door over the solid
  // balcony, beside a narrow glazed gallery with an open bottom sash.
  const x=18.655,y=f.grade(x),v=-16.488,d=.972
  for(const s of S){
    f.column(x+s*1.21,y+1.674,.201,.185,.208,3.339,light,9)
    for(const a of [.11,.312,2.741])f.column(x+s*1.21,y+a,.194,.264,.261,.161,stone,9)
    consoleStone(f,x+s*1.238,v-.164,.83)
    f.ball(x+s*1.181,y+.125,.319,.249,.312,.245,light)
  }
  f.box(x,v-.104,d*.5,2.912,.229,d,light)
  f.bar(x,v+.433,d,2.182,.911,.217,grey)
  for(const s of S){
    f.box(x+s*1.307,v+.419,.703,.713,.936,.227,grey)
    f.box(x+s*1.435,v+.406,.306,.182,.929,.628,grey)
  }
  for(let i=-1;i<=1;i++)frame(f,x+i*.684,v+.414,d+.111,.657,.667,0xb3aa97,.062)
  for(const h of [.048,.836,.941])f.bar(x,v+h,d+.039,2.402,.073,.251,0xb9b3a4)
  sash(f,x,v,1.284,2.49,grey)
  sash(f,x,v+3.48,1.311,2.348,bone)
  gallery(f,x,-9.034,3.947,0xae9175,5,2.672,.891)
  supported(f,x,-9.034,3.947,4,.811)
  gallery(f,21.543,-12.945,2.113,grey,3,2.526,.912)
  sash(f,21.543,v+.338,1.213,2.111,bone)
  sash(f,21.543,-8.812,1.117,1.971,bone)
  for(const h of [v+.036,v+3.479,v+7.429]){
    sash(f,15.461,h,1.134,2.261,bone)
    if(h<v+6)metal(f,15.461,h,1.971,h===v+.036?iron:bone,.638)
  }
  const line=v+4.417
  for(const s of S)f.bar(x+s*1.599,line,.645,.046,.046,1.298,white)
  annaWire(f,[[x-1.599,line,1.228],[x,line-.133,1.281],[x+1.599,line,1.228]],.011,bone)
  for(let i=0;i<10;i++){
    const u=x+(i-4.5)*.304,t=line-.133+.128*((i-4.5)/4.5)**2,h=.42+(i%4)*.132
    const c=[white,0x963142,0xdac486,0xe3b5b1,0x384759][i%5]
    f.bar(u,t-h/2,1.265,.281,h,.037,c,.067*Math.sin(7*i),.09)
    for(const s of S)f.bar(u+s*.104,t,1.287,.025,.081,.036,0xa0724d)
    if(i%3===1)for(let j=-1;j<=1;j++)f.bar(u+j*.063,t-.244,1.302,.014,.499,.021,bone)
  }
  label(f,x-1.546,y+1.721,.151,.18,.121,['73'],'#263443','#f6efde')
}
function lower(f){
  // The long view to Old Mint gives the cadence here. The close door
  // panels and grille patterns at the foot of the hill are inferred.
  for(const [x,c,v,pattern] of [[2.239,spruce,-18.493,'gss'],[5.465,bone,-18.163,'sls'],
    [9.306,0x786452,-17.843,'rrg'],[12.369,grey,-17.743,'sls']]){
    for(let j=0;j<3;j++){
      const y=v+3.552*j,t=pattern[j]
      if(t==='g')gallery(f,x,y,2.486,c,4,2.643,.843)
      else{
        sash(f,x,y+(t==='r'?.034:.393),1.173,t==='r'?2.329:1.897,c,t==='l'?'l':'')
        if(t==='r')metal(f,x,y,2.019,iron,.649)
      }
    }
  }
  annaGrate(f,7.234,f.grade(7.234)+.715,.807,1.115,1)
  pots(f,5.492,-17.775,.337,.864)
  pots(f,9.306,-16.867,.701,.571)
}
