import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc,pediment} from './merchantsStone.js'
import {annaDoor,annaGrate,annaPipe,annaRail,annaUnit,annaWire} from './annaStreet.js'
import {consoleStone} from './christopher.js'

// North side of Triq Sant' Orsla. Both wall frames increase towards the
// Archbishop Street junction. Recess dimensions use the door threshold,
// upper storeys share a level datum within each surveyed roof band.
const west=342702011,east=261427489,stone='stone',pale='light',old='dark'
const S=[-1,1],pi=Math.PI,iron=0x2c3030,slate=0x5e6568,brass=0xb39758
const ash=0xa9a295,honey=0xd3ae65,teal=0x456765,wine=0x762439,blood=0x741c28
const cream=0xe6d7af,white=0xefece1,olive=0x9f9b80,green=0x284c3e,wood=0x593725
const blue=0x224788,black=0x222522,grey=0x585e61,rose=0xb5a6a4
const a=[
  [2.107,1.478,.519,2.83,teal,.487],[5.937,1.195,.409,2.67,ash],
  [10.313,1.296,.488,2.798,0x315347],[13.714,1.533,.556,2.93,wood,.57],
  [17.566,1.379,.636,3.043,grey],[21.332,1.677,.63,3.309,0x514034,.579],
  [25.921,1.367,.464,2.921,green],[30.016,1.338,.476,2.825,0x524337],
  [34.05,1.587,.714,3.224,0x25342c],[39.383,1.248,.578,3.037,white],
  // VAL 847–848 and 1917–1922. Grey leaves below the three arches.
  [43.021,1.414,.558,3.421,slate,.694],[46.674,1.893,.731,3.567,slate,.859],
  [50.327,1.414,.531,3.42,slate,.694],
  [53.575,1.203,.454,2.624,0xa58d62],[56.821,1.408,.664,3.266,wood,.613],
  [60.427,1.579,.543,3.165,0x3b392a,.642],[64.35,1.144,.386,2.824,grey],
  [67.389,1.73,.692,3.156,0x72655e,.711],[70.916,1.317,.471,2.834,0x544f4a],
  [74.327,2.181,1.142,3.41,0x1e432e,.991],[77.561,1.149,.467,2.678,green],
  [80.617,2.262,.63,3.226,0x727368,.878]
]
const b=[
  [1.932,1.207,.505,2.731,0x4a372d],[5.639,1.43,.629,3.005,0x605e4c,.557],
  [8.926,1.277,.485,2.788,0x38261d,.618],[11.997,1.394,.561,3.115,wood,.669],
  [15.361,1.123,.456,2.728,0x6b4429],[21.503,1.22,.423,2.633,blood],
  // The little window in VAL 296 sits between the first and second doors.
  [26.882,1.393,.579,3.175,blood],[30.324,1.147,.46,2.853,blood],
  [33.701,2.996,1.786,3.895,wood,1.359],[37.958,2.174,.451,2.997,0xc4ab90],
  [41.257,1.306,.678,2.883,olive],[44.235,2.112,.452,2.845,0xc8b5a1],
  [46.861,1.288,.512,3.117,white,.622],[49.519,1.248,.485,3.049,0xbcb497,.614],
  [52.214,1.191,.497,3.028,0xb8b1ab,.582],[54.778,1.426,.56,3.112,rose,.402],
  [57.872,1.471,.572,3.227,0x1d392f],[63.512,1.269,.498,3.062,green],
  [66.798,1.269,.465,3.151,0x195331],[70.56,1.367,.553,3.117,blue],
  [74.53,1.406,.58,3.193,0x594332,.619],[77.567,1.156,.48,2.791,green],
  [79.965,1.245,.443,2.689,0x354d48]
]
const side=(id,edge)=>id===west&&edge===1?a:id===east&&edge===0?b:null
export function ursulaCentralCuts(id,edge){
  return side(id,edge)?.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}

// Relative heights at the visible parapets. Two returns are used for the
// narrow high/low changes at 54–56 and 84–85 rather than interpolating them.
const groups=[
  [[0,4,13.37],[4,6,16.42],[6,10,16.217],[10,13,18.332],[13,16,14.283],[16,18,15.654],[18,20,16.966]],
  [[0,5,15.069],[5,8,13.267],[8,11,19.785],[11,14,18.679],[14,16,12.482],[16,18,18.72],[18,20,18.264]]
]
function bands(row,bays){
  return groups[row===a?0:1].map(([i,j,height])=>{
    const section=bays.slice(i,j),width=section[0].width
    const grade=section.reduce((n,v)=>n+v.ground,0)/section.length
    return [i*width,j*width,grade+height]
  })
}
export function ursulaCentralRoofs(id,edge,bays){
  const row=side(id,edge)
  if(!row)return
  for(const [l,r,y]of bands(row,bays))for(const bay of bays)if(bay.centre>=l&&bay.centre<r){
    bay.roof=y;bay.seed=1
  }
}
function rim(f,x,y,d,b,h,t,c){
  for(const s of S){
    f.bar(x+s*(b-t)/2,y,d,t,h,.048,c)
    f.bar(x,y+s*(h-t)/2,d,b-t,t,.049,c)
  }
}
const lower=q=>['uc-bow',597,800,q],upper=q=>['uc-case',597,800,q]
const pane=['uh-street',613,925,[272,325,282,327,282,347,272,345]]
const blind=upper([158,305,175,312,170,341,154,332])
const glow=lower([119,31,148,35,145,76,116,66])
function sash(f,x,y,b,h,c,opt=''){
  const {box,bar}=f
  box(x,y+h*.5,.057,b+.238,h+.177,.112,stone)
  bar(x,y+h*.5,.122,b,h,.061,0x2a2e2d)
  surface(f,opt==='l'?blind:opt==='d'?glow:pane,x,y,.156,b-.071,h-.05)
  rim(f,x,y+h*.5,.184,b,h,.066,c)
  bar(x,y+h/2,.199,.061,h-.043,.063,c)
  if(opt!=='l'){
    for(const a of [.314,.68])bar(x,y+h*a,.193,b,.038,.063,c)
    glass(f.w,f,x,y+.062,.213,b-.105,h-.122)
  }else for(let k=1;k<16;k++)bar(x,y+h*k/16,.188,b-.078,.034,.037,c)
  box(x,y-.067,.144,b+.419,.118,.298,pale)
  box(x,y+h+.094,.134,b+.296,.123,.291,stone)
  if(opt==='o')for(const s of S){
    const u=x+s*(b*.756+.04)
    bar(u,y+h*.5,.163,b*.461,h,.093,c)
    surface(f,blind,u,y+.057,.214,b*.431,h-.103)
    rim(f,u,y+h/2,.229,b*.474,h,.047,c)
    bar(u,y+h*.47,.241,b*.476,.075,.044,c)
  }
}

// Gallery lower panels stop at a continuous water rail. Side glazing and
// sill returns are modelled separately for the long views along the hill.
function gallery(f,x,y,b,c,n=4,h=2.518,d=.823){
  const {bar,box}=f,low=.757,step=b/n
  box(x,y-.096,d*.505,b+.144,.193,d+.174,pale)
  const count=b>3.64?4:b>2.57?3:2
  for(let i=0;i<count;i++){
    const u=x+(i/(count-1)-.5)*(b-.486)
    box(u,y-.246,d*.43,.299,.17,d*.911,stone)
    box(u,y-.418,d*.35,.234,.218,d*.697,pale)
    box(u,y-.591,d*.218,.21,.186,d*.451,stone)
  }
  bar(x,y+h*.501,d*.485,b-.105,h,d*.892,0x373832)
  bar(x,y+low/2,d*.487,b,low,d,c)
  for(const s of S){
    const u=x+s*b/2
    bar(u,y+(h+low)/2,d/2,.045,h-low,d-.098,0x485258)
    for(const z of [.069,d/2,d-.041])bar(u,y+h*.5,z,.091,h,.062,c)
    for(const v of [low,h-.49])bar(u,y+v,d/2,.103,.058,d,c)
    bar(u,y+.327,d*.5,.081,.448,.612,c)
  }
  for(let i=0;i<n;i++){
    const u=x+(i+.5-n/2)*step
    surface(f,(i%3===0||c===wine)?glow:pane,u,y+low,d+.004,step-.014,h-low-.036)
    rim(f,u,y+.377,d+.033,step-.098,.473,.039,c)
    bar(u,y+.378,d+.051,step-.195,.338,.036,c)
  }
  for(let i=0;i<=n;i++)bar(x+(i-n/2)*step,y+(h+low)/2,d+.048,i%n?.061:.114,h-low,.093,c)
  glass(f.w,f,x,y+low,d+.035,b,h-low)
  bar(x,y+h-.492,d+.059,b,.061,.09,c)
  for(const [v,t,z]of [[.025,.095,.077],[low-.042,.093,.127],[low+.041,.052,.081],
    [h-.046,.093,.144],[h+.032,.073,.266]])
    bar(x,y+v,d/2,b+z,t,d+z,c)
}
function pots(f,u,y,d,b){
  f.bar(u,y+.093,d,b,.174,.206,0x926244)
  for(let i=0;i<6;i++){
    const a=u+(i-2.5)*b/6
    f.ball(a,y+.22+(i%3)*.04,d,.119,.138,.124,i%2?0x4d7133:0x5f7638,5)
    if(i%3!==1)f.ball(a,y+.317,d+.042,.066,.067,.063,i%2?0x9f3059:0xce4875,5)
  }
}
function archCap(f,x,y,b,r,c=stone){
  arc(f,x,y,.142,b,r,.143,.174,c,16)
  arc(f,x,y,.264,b+.122,r+.06,.057,.072,pale,16)
  f.box(x,y+r+.114,.212,.184,.212,.231,c)
}
function metal(f,x,y,b,c=iron,d=.493,plants=false){
  annaRail(f,x,y,b,c,d)
  for(let k=-1;k<=1;k++)f.solid(x+k*b*.31,y+.536,d,
    new T.TorusGeometry(.113,.012,4,12).scale(1,2.292,1),c)
  if(plants)pots(f,x+.102,y+.873,d+.093,.684)
}
function ledge(f,x,y,b,d=.279){
  for(const [v,k,h,c]of [[-.139,.656,.147,stone],[-.055,.834,.07,old],[.018,1,.086,pale]])
    f.box(x,y+v,d*k/2,b,h,d*k,c)
}
function courses(f,l,r,y,count,step,colour){
  for(let i=0;i<count;i++)f.box((l+r)*.5,y+(i+.5)*step,.062,r-l,step-.013,.094,colour)
}
function street(w,face,row,bays,piece,profile=bands(row,bays)){
  const f={...face,w}
  f.bar=(u,y,d,b,h,z,c,a=0,p=0)=>piece&&!p?piece(face,u,y,d,b,h,z,c,Math.min(h,b)<.078,a):face.box(u,y,d,b,h,z,c,a,p)
  f.cuts=row.map(([centre,width,depth,height])=>({centre,width,depth,height}))
  f.bands=profile
  for(const [l,r,top]of f.bands){
    ledge(f,(l+r)/2,top-.106,r-l,.379)
    f.box((l+r)/2,top+.172,.075,r-l,.409,.202,stone)
    f.box((l+r)/2,top+.421,.101,r-l,.079,.288,pale)
  }
  f.top=x=>f.bands.find(([l,r])=>x>=l&&x<r)?.[2]??bays.at(-1).roof
  return f
}
export function ursulaCentral(w,face,id,edge,bays,piece){
  const row=side(id,edge)
  if(!row)return false
  ursulaCentralRoofs(id,edge,bays)
  const f=street(w,face,row,bays,piece)
  row.forEach(([x,b,d,h,c,r],i)=>{
    if(row===a&&i>=10&&i<=12||row===b&&i>=12&&i<=15)return
    annaDoor(f,f.cuts[i],c,r)
  })
  if(row===a)western(f)
  else eastern(f)
  return true
}

// Continentaleurope 02/03. The lights and railings are separate reliefs,
// so the photographed front never spans an empty corner of the projection.
function bowed(f,x,y,b){
  const profile=t=>.783+.342*Math.max(0,1-((t-.5)/.358)**2)
  for(const [dy,h,extra,m]of [[-.272,.147,.045,old],[-.125,.127,.096,stone],[0,.923,0,slate],
    [.918,.078,.063,grey],[.993,.052,.087,slate]]){
    const p=new T.Shape()
    p.moveTo(-b/2,0)
    for(let n=0;n<=32;n++)p.lineTo(b*(n/32-.5),-profile(n/32)-extra)
    p.lineTo(b/2,0);p.closePath()
    f.solid(x,y+dy,0,new T.ExtrudeGeometry(p,{depth:h,bevelEnabled:false}).rotateX(-pi/2),m)
  }
  surface(f,lower([346,176,549,258,551,338,344,264]),x,y+.004,.021,b,.916,t=>profile(t))
  for(const s of S){
    const face={solid:(u,Y,d,g,m)=>f.solid(x+s*(b*.5+d),Y,.386,g.rotateY(s*pi/2),m)}
    surface(face,lower([307,198,340,179,339,261,307,274]),0,y+.042,.014,.751,.835)
    consoleStone(f,x+s*1.473,y-.246,.805)
    f.ball(x+s*1.354,y-.519,.79,.278,.269,.217,pale)
    f.solid(x+s*1.321,y-.514,.947,new T.TorusGeometry(.168,.052,6,17),stone)
    for(const dy of [.015,.081])annaWire(f,[[x+s*1.592,y-.412-dy,.942],
      [x+s*1.22,y-.786-dy,.978],[x+s*.856,y-.742-dy,1.074],[x+s*.682,y-.476-dy,1.115]],.042,stone,10)
  }
  f.ball(x,y-.576,.485,.878,.671,.528,stone,12)
  surface(f,lower([363,289,519,339,508,429,369,393]),x,y-1.172,.674,2.319,.994,
    (s,t)=>.454*Math.sin(pi*s)*Math.sin(pi*t)+.033*Math.sin(6*s*pi))
}

function palazzo(f){
  const x=a[11][0],y=f.grade(x),slab=y+5.164,high=y+9.525,attic=y+13.833
  const {box,bar}=f
  for(let j=10;j<=12;j++){
    const [u,b,d,h,c,r]=a[j],t=f.grade(u),spring=t+h-r,mid=j===11
    const D=-d+.098
    annaDoor(f,f.cuts[j],c,r)
    archCap(f,u,spring,b,r)
    if(!mid){
      surface(f,lower([64,443,204,465,194,780,50,796]),u,t+.134,D+.021,b-.091,h-r-.179)
      surface(f,lower([73,343,210,354,207,430,70,407]),u,spring,D+.058,b-.061,r-.021,null,r-.023)
      for(const s of S){
        const v=u+s*(b/2+.173)
        box(v,t+(h-r)*.5,.183,.198,h-r+.241,.246,pale)
        f.column(v,t+(h-r)*.5,.314,.072,.081,h-r-.046,pale)
        f.box(v,t+.234,.156,.317,.76,.364,old)
        annaWire(f,[[v,spring+.791,.274],[v-s*.246,spring+.727,.363],
          [u+s*.381,spring+.9,.36],[u+s*.141,spring+1.041,.373]],.041,pale,10)
      }
      surface(f,lower([42,222,273,295,270,366,36,311]),u,spring+.677,.284,2.353,.896,
        (v,z)=>.215*Math.sin(pi*v)*Math.sin(pi*z)+.028*Math.cos(v*pi*10))
      f.solid(u,spring+1.213,.501,new T.TorusGeometry(.117,.032,6,19),stone)
    }else{
      for(let i=-4;i<=4;i++){
        const v=u+i*.191,rise=.858*Math.sqrt(1-(i*.191/(b*.5))**2)
        bar(v,spring+rise*.49,D+.091,.016,rise,.022,iron)
      }
      for(const s of S)bar(u+s*.176,t+1.282,D+.049,.053,.177,.063,iron)
    }
  }
  for(const u of [x-4.979,x-2.167,x+2.167,x+4.979]){
    for(let i=0;i<10;i++)box(u,y-.29+i*.936,.082,.629,.499,.184,old)
    box(u,high+1.945,.102,.361,3.963,.223,stone)
    ledge(f,u,attic-.414,.524,.338)
  }
  for(const s of S){
    const u=x+s*3.653
    sash(f,u,slab-.716,1.236,2.942,slate,'d')
    archCap(f,u,slab+2.101,1.254,.242)
    box(u,slab-.298,.194,1.433,.873,.086,0x474847)
    surface(f,lower([116,99,230,146,227,233,113,192]),u,slab-.746,.253,1.431,.931)
    ledge(f,u,slab-.77,1.611,.391)
    for(let j=0;j<6;j++)bar(u+(j-2.5)*.246,slab-.272,.277,.016,.878,.024,cream)
    bar(u,slab+.173,.277,1.52,.037,.046,brass)
    sash(f,u,high+.038,1.288,2.714,slate,'o')
    pediment(f,u,high+2.942,1.753,.434,true,.207)
    sash(f,u,attic+.319,1.263,2.347,slate,'o')
  }
  const p=x-5.248,q=x+5.248
  ledge(f,x,high-.36,q-p,.417)
  ledge(f,x,attic-.138,q-p,.446)
  for(const u of [p+.466,x-1.894,x+1.894,q-.466]){
    f.solid(u,attic-.491,.271,new T.TorusGeometry(.099,.034,6,13),stone)
  }
  sash(f,x,slab+.027,1.862,2.901,grey,'d')
  bowed(f,x,slab,3.641)
  sash(f,x,high+.029,1.883,2.857,grey,'d')
  archCap(f,x,high+2.862,2.036,.296)
  for(let i=-1;i<=1;i++)consoleStone(f,x+i*1.384,high-.178,.971)
  box(x,high-.088,.509,3.615,.191,1.03,pale)
  bar(x,high+.474,1.009,3.521,.988,.126,grey)
  for(const s of S)bar(x+s*1.733,high+.474,.503,.089,.982,.993,slate)
  surface(f,upper([343,388,530,510,531,556,340,438]),x,high+.021,1.078,3.515,.925)
  for(const dy of [.021,.976])bar(x,high+dy,.536,3.64,.079,1.176,slate)
  sash(f,x,attic+.022,1.725,2.679,slate)
  metal(f,x,attic,3.396,cream,.626)
}

function bayStack(f,u,h,c,w,rows){
  const y=f.grade(u),top=f.top(u),interval=(top-y-h-.189)/rows
  for(let i=0;i<rows;i++){
    const t=y+h+i*interval
    gallery(f,u,t,w,Array.isArray(c)?c[i]:c,w>3.19?5:4,Math.min(2.64,interval-.844))
  }
}
function lights(f,u,c,h=3.878,rows=3,opt=''){
  const y=f.grade(u),step=(f.top(u)-y-h-.48)/rows
  for(let j=0;j<rows;j++)sash(f,u,y+h+j*step,1.113,Math.min(2.147,step-.521),c,j===1?opt:'')
}
function western(f){
  const {grade:g,bar,box}=f
  // The west approach in VAL 813/1509 is the least certain part of the row.
  for(const [u,c,n,b]of [[2.13,teal,2,2.732],[10.332,0x404e49,2,2.82],
    [17.592,slate,3,2.816],[25.89,green,3,2.804],[34.086,cream,3,3.184],[39.342,honey,3,2.905]]){
    bayStack(f,u,4.046,c,b,n)
  }
  for(const u of [5.907,13.703,21.322,29.894])lights(f,u,olive,3.989,u<15?2:3,'o')
  for(const u of [5.903,21.331,29.892])metal(f,u,g(u)+3.712,2.106,iron,.762)
  for(const u of [7.88,15.671,23.443,31.939,36.887])annaGrate(f,u,g(u)+.868,.911,1.546)
  // Fluted lower columns and a restored yellow case immediately before 54.
  for(const u of [32.742,35.298]){
    const y=g(34.05)
    f.column(u,y+1.61,.194,.18,.202,3.441,pale,11)
    f.column(u,y+3.349,.194,.263,.194,.165,pale,11)
    f.column(u,y+.173,.194,.217,.259,.559,pale,11)
  }
  ledge(f,34.043,g(34.05)+3.495,3.132,.454)
  for(const s of [32.007,36.092,38.005,40.782])courses(f,s-.527,s+.527,g(s)-.476,10,.391,pale)
  palazzo(f)
  // Reverse view from the plain green entrance in VAL 1921.
  for(const [u,c,n,b]of [[56.692,cream,2,3.317],[60.567,0x71796e,2,3.21],
    [67.381,0x9e9784,3,2.931],[74.117,[cream,0xc5af84,white],3,3.481],[80.627,white,3,3.431]])
    bayStack(f,u,4.376,c,b,n)
  for(const u of [54.05,64.31,70.922,77.52])lights(f,u,olive,3.591,3,'l')
  metal(f,53.673,g(53.575)+3.365,2.116,iron,.647)
  for(const u of [6.999,24.012,41.082,52.148,69.236,78.295])
    annaPipe(f,u,g(u),f.top(u)-g(u)-.292)
  for(let i=-4;i<=4;i++)bar(80.617+i*.241,g(80.617)+1.224,-.471,.223,2.217,.046,i%2?0x696d62:0x71756b)
  box(80.617,g(80.617)+2.405,-.464,2.156,.069,.084,iron)
}

function hotelPlate(f,x,y){
  const c=document.createElement('canvas')
  c.width=768;c.height=256
  const p=c.getContext('2d')
  p.fillStyle='#231e20';p.fillRect(0,0,512,256)
  p.fillStyle=p.strokeStyle='#cd9c50';p.lineWidth=6
  for(const size of [91,74,57,38]){
    p.save();p.translate(172,72);p.rotate(pi/4)
    p.strokeRect(-size/2,-size/2,size,size);p.restore()
  }
  p.fillRect(234,66,176,12);p.fillRect(349,68,16,29);p.fillRect(392,68,16,34)
  p.textAlign='center';p.fillStyle='#efdebd';p.font='42px Georgia,serif';p.fillText('U R S U L I N O',256,175,437)
  p.font='22px Arial';p.fillText('V A L L E T T A',256,218)
  p.fillStyle='#e8e5dc';p.fillRect(512,0,256,256)
  p.fillStyle='#2a2928';p.font='bold 93px Georgia,serif';p.fillText('82A',640,161)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const mat=new T.MeshStandardMaterial({name:'Ursulino · 82A',map,roughness:.72,
    emissiveMap:map,emissive:0xfff2e9,emissiveIntensity:.211})
  for(const [u,v,b,h,l,r]of [[x+1.183,y+2.042,.542,.267,.002,.662],[x-.884,y+2.063,.222,.174,.672,.997]]){
    f.bar(u,v,.182,b+.009,h+.019,.066,u>x?0x342e2a:white)
    const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
    for(let j=0;j<4;j++)uv.setX(j,l+uv.getX(j)*(r-l))
    f.solid(u,v,.217,g,mat)
  }
}
function shrubs(f,x){
  const d=.431,y=f.w.ground(...f.at(x,d))
  f.column(x,y+.278,d,.234,.165,.671,0x3e3c3e,13)
  f.column(x,y+.581,d,.249,.24,.078,0x333337,13)
  f.column(x,y+.619,d,.217,.211,.018,0x453622,10)
  for(let i=0;i<27;i++){
    const a=i*2.399,r=.157+.058*Math.sin(i*7.22)
    const u=x+r*Math.cos(a),z=d+r*Math.sin(a)
    f.ball(u,y+.718+i*.021,z,.104,.166,.108,[0x49693c,0x65763a,0x37512e,0x647259][i%4],5)
  }
  f.w.block(...f.at(x,d),.543,.555,f.yaw)
}
function hotel(f){
  const {bar,box,grade:g}=f
  const u=b[15][0],y=g(u),v=g(48.181)+4.137
  // Grooved plaster across the four arches of 80, 81, 82 and 82A.
  let left=45.717
  const head=y+3.56
  for(let j=12;j<=15;j++){
    const [x,B,D,h,c,r]=b[j],l=x-B/2,t=g(x),spring=t+h-r
    const k=Math.ceil((head-t+.34)/.338)
    courses(f,left,l,head-k*.338,k,.338,white)
    left=x+B/2
    box(x,t+h+(head-t-h)*.5,.064,B-.013,head-t-h,.099,white)
    annaDoor(f,f.cuts[j],c,r)
    arc(f,x,spring,.129,B,r,.102,.139,white,16)
    for(const s of S){
      const a=x+s*B*.246
      if(j>=14)for(const o of [.7,1.743]){
        const z=-D+.164
        for(const m of S){
          bar(a+m*.152,t+o,z,.022,.602,.026,c)
          for(const d of S)bar(a+m*.101,t+o+d*.353,z,.027,.163,.026,c,d*m*.781)
        }
      }
      f.ball(a,t+1.214,-D+.212,.045,.046,.074,j===15?brass:iron)
    }
  }
  courses(f,left,56.317,head-4.056,12,.338,white)
  ledge(f,51.014,head+.061,10.663,.213)
  hotelPlate(f,u,y)
  for(const p of [u-1.22,u+1.206]){
    f.column(p,y+2.374,.184,.056,.056,.135,0xb9babb,9)
    bar(p,y+2.38,.115,.046,.041,.142,grey)
    shrubs(f,p)
  }
  for(const [i,c]of [white,green,0x9a9a91,white].entries())
    gallery(f,48.432,v+i*3.57,3.854,c,5,2.642,.878)
  const x=53.458,H=y+3.775
  sash(f,x,H,1.243,2.348,white)
  archCap(f,x,H+2.386,1.361,.633,pale)
  // White bowed grille on the open first-floor balcony.
  const shape=new T.Shape()
  shape.moveTo(-1.13,0)
  for(let i=0;i<=16;i++){
    const t=i/8-1,z=.815-.426*t*t
    shape.lineTo(t*1.13,-z)
    bar(x+t*1.13,H+.502,z,.023,.96,.022,white)
    if(i%2===1)f.solid(x+t*1.13,H+.531,z,new T.TorusGeometry(.089,.012,4,10).scale(1,2.563,1),white)
  }
  shape.lineTo(1.13,0);shape.closePath()
  f.solid(x,H-.168,0,new T.ExtrudeGeometry(shape,{depth:.186,bevelEnabled:false}).rotateX(-pi/2),pale)
  for(const dy of [.093,.888,.992])annaWire(f,Array.from({length:13},(_,i)=>{
    const t=i/6-1
    return [x+1.13*t,H+dy,.815-.426*t*t]
  }),dy>.95?.028:.012,white,18)
  for(const s of S)bar(x+s*1.134,H+.989,.202,.031,.041,.418,white)
  gallery(f,x,H+3.918,3.046,0x807e86,5,2.815)
  sash(f,x,H+7.677,1.331,2.46,white)
  metal(f,x,H+7.649,3.181,white,.841)
  sash(f,x,H+11.584,1.324,2.323,white)
}
function eastern(f){
  const {bar,box,grade:g}=f
  const base=g(10.83)
  // The four wrought-iron windows above the low unadorned arch. VAL 1254.
  for(const [i,u] of [5.639,11.997,15.361,18.528,21.475].entries()){
    const v=base+3.549
    if(i!==4)sash(f,u,v,1.031,2.111,0xd4c1a4)
    if(i===0||i===2)metal(f,u,v-.027,1.735,iron,.684,true)
    if(!i)continue
    sash(f,u,base+7.334,1.146,2.276,white)
    archCap(f,u,base+9.594,1.16,.168)
    metal(f,u,base+7.304,1.508,iron,.374,true)
    f.ball(u,base+9.903,.223,.22,.166,.155,pale)
    if(i<4){
      sash(f,u,base+11.123,1.14,2.104,ash)
      metal(f,u,base+11.086,1.274,iron,.283)
    }
  }
  lights(f,2.045,0x685d46,3.418,3)
  annaGrate(f,18.639,g(18.639)+.641,1.097,1.756,true)
  // VAL 296/1255. A five-light case sits above two smaller red cases.
  const r=26.908,deck=g(28.58)+3.919
  for(const u of [23.726,30.228])gallery(f,u,deck,2.824,wine,4,2.529)
  gallery(f,r,deck+3.78,3.579,wine,5,2.684)
  sash(f,r,deck+.31,1.043,1.266,blood,'l')
  sash(f,21.232,deck+.211,.835,1.182,blood)
  sash(f,23.58,deck+3.962,1.106,2.16,blood)
  sash(f,30.45,deck+3.962,1.087,2.16,blood)
  annaGrate(f,23.743,g(23.743)+.449,.976,1.447)
  bar(23.743,g(23.743)+.554,.173,.913,.679,.084,blood)
  ledge(f,r,g(r)+3.416,1.968,.294)
  // 77 is a deep round-headed passage. The paired service doors that
  // follow it flank a narrower panelled entrance, below five galleries.
  for(const [i,c]of [ash,0xb5ad97,cream,white].entries())
    gallery(f,33.838,g(33.691)+4.859+3.535*i,3.731,c,5,2.518)
  for(const x of [37.958,44.235]){
    const v=g(x),d=-.275
    for(let i=-5;i<=5;i++)bar(x+i*.186,v+1.413,d,.181,2.629,.031,i%3?0xb9a08b:0xbcaa95)
    for(const h of [.586,1.799])bar(x,v+h,d+.023,1.935,.045,.038,0x786456)
  }
  for(let i=0;i<4;i++)sash(f,37.571,g(37.571)+3.864+i*3.583,1.551,2.112,0x756455,i===1?'o':'')
  for(let i=0;i<5;i++)gallery(f,42.328,g(42.328)+3.891+i*3.101,4.131,i?cream:ash,6,2.237)
  hotel(f)
  const u=60.548,y=g(u)
  annaGrate(f,u,y+.796,1.392,2.273)
  for(let i=-4;i<=4;i++)annaWire(f,[[u+i*.157,y+3.061,.146],[u+i*.157,y+1.912,.166],
    [u+i*.157,y+1.196,.362],[u+i*.157,y+.861,.222]],.015,iron,9)
  for(const v of [.926,1.124,1.479,2.652,2.957])bar(u,y+v,v<1.55?.318:.173,1.376,.021,.027,iron)
  gallery(f,u,y+3.964,3.45,0x728370,5,2.59)
  gallery(f,u,y+7.483,3.45,0x1e4036,5,2.523)
  const blueDoor=69.121,h=g(blueDoor)+3.914
  for(const [i,c]of [iron,iron,blue,0x32538d].entries()){
    const t=h+i*3.563
    if(i<2){
      sash(f,blueDoor,t,1.214,2.313,0x394139)
      metal(f,blueDoor,t,3.268,iron,.821)
    }else gallery(f,blueDoor,t,3.556,c,5,2.631)
  }
  annaUnit(f,67.379,h+2.224,.232)
  for(const [i,c]of [0x544638,green,0xbdad8e,cream].entries()){
    const v=g(76.317)+3.872+i*3.651
    if(i%2)gallery(f,75.596,v,3.54,c,5)
    else {sash(f,75.596,v,1.173,2.315,c);metal(f,75.596,v,2.885,iron,.755)}
    sash(f,79.381,v+.239,1.153,1.946,i%2?teal:c,'l')
  }
  for(const x of [3.77,19.863,31.172,39.041,56.461,64.759,73.264])
    annaPipe(f,x,g(x),f.top(x)-g(x)-.447)
}

// Use the same joinery materials and sill sections on the facing row.
export {street as ursulaFrame, gallery, sash, metal, ledge, courses, pots}
