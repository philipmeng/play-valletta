import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaWire,annaPipe,annaRail,annaUnit} from './annaStreet.js'
import {batteryLeaves} from './batterySteps.js'
import {surface,glass} from './storefront.js'
import {arc,pediment,crown} from './merchantsStone.js'
import {sash,metal,ledge,gallery} from './ursulaCentral.js'

// The high terrace looks down onto the steps. Roof heights and balcony
// slabs follow their neighbours around each corner, not the falling road.
const cafe=550906625,canvas=771286572,cliff=1224769965,suites=1224769966
const row=1224769961,oculi=1224769962,lower=1224769963,tip=1224769964
const black=0x292929,green=0x224b3b,celadon=0x527c69,teal=0x346258,blue=0x257da0
const slate=0x4b5255,indigo=0x30394d,red=0x89352b,oak=0x614235,ash=0x877763
const snow=0xece9dd,ivory=0xe4d9bf,gold=0xc4a468,tabac=0x985c39,cream=0xede4cc
const stone='stone',pale='light',old='dark',S=[-1,1]
const fronts=new Map()
function plan(id,e,heights,doors=[]){
  // The parting bead and the projecting handle sit in front of the
  // timber. Preserve the visible reveal all the way across both leaves.
  const cuts=doors.map(([centre,width,depth,height])=>({centre,width,depth:Math.max(.697,depth),height}))
  fronts.set(id*10+e,{heights,doors,cuts})
}
for(let i=0;i<4;i++){
  plan(cafe,i,[8.29])
  plan(canvas,i,[6.25])
}
plan(suites,0,[20.1],[
  [2.157,1.223,.689,3.214,green,.594],[5.135,1.426,.762,3.422,slate,.698],
  [8.228,1.255,.676,3.123,blue,.605],[11.866,1.351,.701,2.927,snow],
  [14.927,1.426,.764,3.044,oak],[18.076,1.272,.729,2.979,0x254685],
  [24.79,1.747,.851,3.672,green,.864]])
plan(suites,1,[20.1],[
  [4.602,1.36,.751,2.771,0x845735],[9.342,1.266,.646,2.818,teal,.493],
  [14.148,1.158,.614,2.737,slate],[17.719,1.883,.684,2.986,oak,.763],
  [22.801,1.247,.675,2.798,green],[26.048,1.272,.655,2.921,0x264c40]])
// Ascending from the Battery steps. The broad opening beyond 61A is
// the planted access to 62. Its floor and retaining wall follow the hill.
const batteryDoors=[
  [2.218,1.391,.914,3.206,0x493127,.526],[7.173,1.056,.862,2.872,0x513632,.468],
  [9.171,1.188,.854,2.944,0x77664a,.461],[19.649,1.276,.886,2.769,0x584436],
  [25.608,1.942,1.296,3.394,cream],[27.322,1.053,.818,3.505,0xe6dcca,.522],
  [28.704,1.053,.813,3.092,0x286354,.522],[33.617,5.268,1.689,3.213,slate],
  [39.596,1.136,.942,3.315,0x45815e],[41.818,1.25,.964,3.184,0x214c78,.267]]
plan(cliff,0,[13.62,13.62,13.62,13.62,11.03,11.03,12.48,12.48,12.48,14.8,14.8],batteryDoors)
plan(cliff,1,[14.8])
plan(cliff,2,[14.8])
plan(cliff,3,[5.47])
plan(cliff,4,[5.47])
plan(cliff,5,[5.47])
plan(cliff,6,[13.5,12.7,12.7,11.65,11.65,12.88,13.56,13.56],[
  [3.787,1.289,.657,2.78,green],[8.727,1.367,.681,2.861,slate],
  [13.225,1.308,.696,2.849,0x28488b],[16.799,1.128,.648,2.742,oak],
  [19.773,1.31,.682,2.654,ash],[24.01,1.279,.651,2.746,slate],
  [28.085,1.23,.686,2.65,oak],[31.17,1.16,.642,2.699,green]])
plan(row,2,[8.12],[[2.028,1.277,.694,2.698,slate],[5.39,1.14,.664,2.587,green],[8.45,1.275,.631,2.779,green]])
plan(oculi,2,[7.44],[[2.001,1.25,.636,2.71,blue],[5.536,1.072,.621,2.565,red],[7.547,1.292,.676,2.779,red]])
plan(lower,2,[4.45],[[2.271,1.272,.693,2.932,ash,.50],[5.693,1.368,.695,2.885,green]])
plan(tip,0,[.32,4.45],[[2.153,1.262,.665,2.71,green],[5.423,1.17,.68,2.703,slate]])
plan(tip,2,[4.45,.32],[[2.176,1.334,.74,2.924,ash],[5.17,1.217,.644,2.733,teal]])
plan(tip,3,[.32],[[2.328,1.304,.701,2.777,oak],[7.18,1.351,.695,2.89,slate,.479]])

export function barrakkaWestCuts(id,e,L){return fronts.get(id*10+e)?.cuts}
export function barrakkaWestRoofs(id,e,bays,L){
  const h=fronts.get(id*10+e)?.heights
  if(h)for(const [i,bay]of bays.entries())bay.roof=h[i]??h.at(-1)
}
export function barrakkaWest(w,face,id,e,bays,piece){
  const p=fronts.get(id*10+e)
  if(!p)return false
  const f=annaFrame(w,face)
  for(const [i,o]of p.cuts.entries()){
    const x=o.centre,y=f.grade(x),b=o.width
    if(id===cliff&&e===0){
      if(i===7){studioPassage(f,o);continue}
      batteryEntry(f,o,i)
    }else annaDoor(f,o,p.doors[i][4],p.doors[i][5])
    if(Math.abs(f.grade(x-b/2)-f.grade(x+b/2))>.151)
      f.box(x,y-.225,-o.depth/2,b,.411,o.depth+.054,old)
  }
  if(id===canvas||id===cafe)terrace(f,id,e)
  else if(id===suites)e===0?upper(f):steps(f)
  else{
    if(id!==cliff||e===0||e===6)for(let i=0;i<bays.length;){
      const start=i,top=bays[i++].roof
      while(i<bays.length&&bays[i].roof===top)i++
      const x=(start+i)*bays[0].width/2,b=(i-start)*bays[0].width
      ledge(f,x,top-.12,b,.362)
      f.box(x,top+.121,.056,b,.403,.177,stone)
      f.box(x,top+.37,.085,b+.017,.101,.268,pale)
    }
    if(id===cliff){
      if(e===0){upperMass(w);uphill(f)}
      else if(e===6)anton(f)
      else if(e<3)overlook(f,e)
      else annex(f,e)
    }else if(id===tip)last(f,e)
    else houses(f,id)
  }
  f.finish()
  return true
}

// Deprojected lights and paint details. The projecting timber frames,
// arch surrounds, balcony slabs and the corbels are separate geometry.
const roofLight=['bw-bend',985,657,[583,329,651,329,651,361,583,361]]
const navyLight=['bw-steps',656,985,[451,601,514,601,513,631,451,629]]
const highLights=['bw-overlook',985,650,[65,297,126,289,126,329,65,338]]
const brownLights=['bw-anton',832,622,[254,110,309,121,310,136,253,126]]
function pane(f,x,y,b,h,n,c,source){
  f.box(x,y+h/2,.068,b+.161,h+.144,.126,pale)
  f.bar(x,y+h/2,.144,b,h,.055,0x322f2a)
  surface(f,source,x,y,.177,b-.04,h)
  glass(f.w,f,x,y+.036,.184,b-.089,h-.079)
  for(let i=0;i<=n;i++)f.bar(x+b*(i/n-.5),y+h/2,.206,.068,h,.07,c)
  for(const v of [0,h])f.bar(x,y+v,.191,b+.126,.077,.092,c)
  ledge(f,x,y-.038,b+.297,.268)
}
function room(f,x,y,b,c,n=4,h=2.466,d=.809,lights=null){
  gallery(f,x,y,b,c,n,h,d)
  if(lights)surface(f,lights,x,y+.798,d+.019,b-.081,h-.879)
  // The paired panels and intermediate stiles are particularly visible in
  // the deep green room on the corner and from directly under the rail.
  for(const v of [.093,.614])f.bar(x,y+v,d+.067,b-.06,.037,.049,c)
  f.bar(x,y+h+.079,d*.49,b+.391,.048,d+.369,0x554e40)
}
function bracketRail(f,a,b,y,c=black,d=.845){
  const x=(a+b)*.5,w=b-a
  annaRail(f,x,y,w,c,d)
  f.box(x,y-.184,d*.476,w+.173,.108,d+.114,pale)
  for(let i=0,n=Math.ceil(w/1.137);i<n;i++){
    const u=a+(i+.5)*w/n
    f.box(u,y-.357,d*.434,.264,.235,d*.844,stone)
    f.box(u,y-.516,d*.301,.192,.196,d*.581,pale)
  }
  for(const z of [.212,.817])f.bar(x,y+z,d,w,.044,.049,c)
  for(let i=0,n=Math.round(w/.408);i<n;i++){
    const u=a+(i+.5)*w/n
    for(const s of S)f.bar(u,y+.511,d+.015,.027,.668,.033,c,s*.409)
  }
}
function wash(f,l,r,bottom,top,c=snow){
  f.box((l+r)/2,(bottom+top)/2,.029,r-l,top-bottom,.051,c)
}
function balconyHooks(f,y,xs){
  for(const x of xs){
    f.bar(x,y+1.622,.127,.043,2.667,.047,black)
    f.bar(x,y+2.882,.42,.053,.041,.727,black)
    annaWire(f,[[x,y+2.451,.127],[x,y+2.737,.334],[x,y+2.785,.618],[x,y+2.89,.664]],.022,black,7)
    f.bar(x,y+2.835,.743,.053,.135,.055,black)
  }
}
function direction(f){
  // The brown sign beside the first white entrance is legible in VAL
  // 136 and 1096. The temporary signs on the retaining wall are omitted.
  const c=document.createElement('canvas')
  c.width=384;c.height=180
  const k=c.getContext('2d')
  k.fillStyle='#542f27';k.fillRect(0,0,384,180)
  k.strokeStyle=k.fillStyle='#f0e9d6';k.lineWidth=6;k.strokeRect(5,5,374,170)
  k.font='bold 62px Arial';k.textAlign='center'
  k.fillText('LASCARIS',159,78,250)
  k.fillText('WAR ROOMS',151,148,264)
  k.beginPath();k.moveTo(294,84);k.lineTo(332,84);k.lineTo(332,52)
  k.lineTo(365,92);k.lineTo(332,132);k.lineTo(332,100);k.lineTo(294,100);k.fill()
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mat=new T.MeshStandardMaterial({map,roughness:.83,name:'Lascaris direction plate'})
  f.box(10.215,7.739,.127,.981,.468,.041,0x5c4030)
  f.solid(10.215,7.739,.155,new T.PlaneGeometry(.963,.452),mat)
}
function upper(f){
  // Three fanlights, gallery on the centre axis one floor above the other
  // two. The next three doors terminate at the pale corner return.
  const axes=[2.157,5.135,8.228,11.866,14.927,18.076]
  const cut=19.718
  crown(f,0,9.874,16.792)
  crown(f,9.874,cut,16.974)
  for(const [i,x]of axes.entries()){
    if(i<3){
      const mid=i===1,c=[0x508365,0x50483e,blue][i]
      room(f,x,mid?12.994:9.727,mid?2.257:2.214,c,3,2.523,.872)
      if(mid){
        pediment(f,x,15.847,2.391,.517,true)
        arc(f,x,8.72,.17,1.968,.984,.157,.26,stone)
        f.box(x,9.714,.196,.213,.349,.249,pale)
        sash(f,x,9.848,1.127,2.345,ash,'l')
      }else {
        sash(f,x,13.359,1.144,2.109,0x4d443b,'o')
        pediment(f,x,15.786,1.551,.381,false)
      }
      if(i!==0)sash(f,x,17.927,1.285,1.277,ash,i===1?'d':'')
      if(i===1)arc(f,x,19.227,.095,1.321,.31,.118,.183,stone)
      if(!i)for(let j=-12;j<=12;j++)f.bar(x+j*.106,12.344,.452,.047,.038,1.324,0x574b3b)
    }else{
      ledge(f,x,9.041,1.976,.359)
      sash(f,x,9.748,1.097,1.425,i===3?0x596472:0x274777,i===3?'l':'d')
      sash(f,x,12.104,1.233,1.406,snow)
      if(i===4){
        room(f,x,14.009,2.482,snow,3,2.397,.878)
        f.bar(x,14.367,.973,2.244,.468,.051,snow)
        for(const s of S){
          f.bar(x+s*1.087,14.367,1.01,.041,.45,.044,0xd4cebe)
          f.bar(x,14.367+s*.21,1.01,2.174,.035,.044,0xd4cebe)
        }
      }
      else {
        sash(f,x,14.232,1.045,1.814,snow)
        pediment(f,x,16.267,1.545,.362,true)
        sash(f,x,18.016,1.065,1.149,ivory)
      }
      if(i>3)f.bar(x-.737,7.606,.165,.076,2.972,.076,ash)
    }
  }
  direction(f)
  annaUnit(f,9.687,9.984,.525)
  for(const x of [6.59,9.318]){
    annaPipe(f,x,9.423,7.396,0xc0ac88)
    for(const y of [12.37,14.944])annaWire(f,[[x,y,.162],[x-.049,y+.099,.191],[x-.306,y+.107,.191],[x-.43,y+.107,.061]],.059,0xd7c49e)
  }
  for(const x of [11.016,12.729]){
    const y=f.grade(x)
    f.column(x,y+.175,.15,.151,.117,.311,0x4a3d31)
    for(const k of [-1,0,1])f.ball(x+k*.052,y+.413,.187,.144,.257+.063*k,.123,0x3a592a,6)
  }
  for(const x of [3.758,9.785,19.61])annaPipe(f,x,6.162,10.437,0x5a493d)
  for(const v of [9.326,11.613])annaWire(f,[[.21,v,.137],[5.13,v-.12,.14],[9.78,v-.018,.163],[14.94,v-.176,.148],[19.58,v,.155]],.025)
  for(const y of [11.02,13.705,16.021])f.solid(19.139,y,.11,new T.CircleGeometry(.155,12).scale(.81,1.376,1),0x473834)
  // Limewash starts at the springing course below the projecting balconies.
  wash(f,cut,f.L,10.554,20.094)
  wash(f,23.344,23.825,5.813,10.576)
  wash(f,25.764,26.136,5.813,10.576)
  wash(f,23.825,25.764,9.342,10.577)
  crown(f,cut,f.L,18.508,.338)
  pane(f,21.906,18.959,2.283,.845,3,ivory,roofLight)
  pane(f,24.688,18.941,.797,.849,1,ivory,roofLight)
  for(const [u,y]of [[22.016,11.85],[22.016,15.19]]){
    arc(f,u,y+2.499,.113,1.627,.598,.137,.167,pale)
    room(f,u,y,2.683,teal,4,2.379,.926)
  }
  sash(f,24.95,10.795,1.016,2.186,green,'l')
  ledge(f,24.95,13.297,1.371,.317)
  sash(f,22.181,8.418,.944,1.763,ash,'l')
  for(const y of [11.85,15.19]){
    sash(f,27.101,y+.037,1.036,2.087,celadon,'l')
    const a=y<12?26.111:23.398
    bracketRail(f,a,f.L+.324,y,black,.777)
    balconyHooks(f,y,y<12?[27.972,29.305]:[24.022,25.549,27.987,29.304])
  }
  annaGrate(f,28.62,5.896,.871,1.36,1)
  annaGrate(f,26.62,9.383,.711,.622)
  annaGrate(f,22.528,6.372,.697,1.241)
  annaWire(f,[[19.66,10.55,.174],[23.64,10.47,.171],[29.51,10.548,.172]],.031)
}
function steps(f){
  const elbow=11.833
  wash(f,0,elbow,10.554,20.094)
  crown(f,0,elbow,18.508,.338)
  for(const y of [11.85,15.19]){
    bracketRail(f,-.36,8.871,y,black,.777)
    for(const x of [1.402,4.602,7.494])sash(f,x,y+.064,1.108,2.06,celadon,x===4.602&&y>14?'o':'l')
    balconyHooks(f,y,[.474,3.003,5.856,8.553])
  }
  room(f,10.264,15.19,2.662,teal,4,2.464,.839)
  sash(f,10.241,11.897,1.126,2.093,green,'o')
  metal(f,10.241,11.85,1.696,black,.587)
  // Bowed guard and blue room below the shared white balcony. In the
  // stair photograph the timber portal is immediately under the corbels.
  room(f,4.602,8.605,2.656,indigo,3,2.257,.833,navyLight)
  for(let j=-14;j<=14;j++)f.bar(4.602+j*.106,10.984,.493,.046,.041,1.252,0x3a352f)
  for(const s of S)f.box(4.602+s*.909,6.501,.074,.227,2.858,.176,stone)
  ledge(f,4.602,7.972,2.126,.282)
  sash(f,1.402,8.63,1.063,2.035,oak)
  f.box(1.402,8.556,.289,1.529,.13,.618,stone)
  for(const a of [0,1])annaWire(f,[[-.681,.255],[-.497,.516],[0,.621],[.497,.516],[.681,.255]].map(([u,d])=>[1.402+u,8.646+a*.942,d]),.028,black,12)
  for(let i=-5;i<=5;i++){
    const u=i*.129,d=.245+.379*Math.sqrt(1-(i/5.5)**2)
    annaWire(f,[[1.402+u,8.651,d],[1.402+u*1.059,9.024,d+.119],[1.402+u,9.591,d]],.016,black,7)
  }
  annaGrate(f,1.426,5.817,.82,1.097)
  annaPipe(f,2.652,5.242,12.39,tabac)
  annaWire(f,[[2.65,17.625,.126],[2.655,17.828,.126],[3.348,18.021,.126],[4.562,18.246,.119]],.054,tabac)
  annaWire(f,[[.054,10.575,.127],[1.09,10.459,.151],[3.005,10.588,.132],[7.833,10.503,.151],[11.822,10.61,.127]],.021)
  sash(f,7.51,8.179,1.085,2.087,green,'l')
  room(f,10.229,8.115,2.563,teal,4,2.452,.794)
  annaGrate(f,7.013,5.284,.881,1.305)
  // Looking up from the Battery steps, the green timber cases sit
  // behind three pale, superimposed slabs on the last ochre house.
  crown(f,elbow,19.288,18.508,.341)
  crown(f,19.288,f.L,19.52)
  for(const [y,c]of [[5.198,0x346048],[8.747,0x537b60],[15.355,0x739890]]){
    room(f,14.146,y,3.223,c,5,2.533,.873)
    if(y<10)for(const side of S)f.box(14.146+side*1.243,y-.394,.294,.256,.299,.54,pale)
  }
  bracketRail(f,12.244,18.821,12.11,black,.816)
  sash(f,14.146,12.163,1.12,2.21,celadon,'l')
  for(const [i,y]of [4.135,8.016,12.11,15.355].entries()){
    sash(f,17.72,y+.078,1.18,2.317,green,i===1?'l':'o')
    if(i!==2)metal(f,17.72,y,2.189,black,.736,i===0)
  }
  // White balcony stools with curved haunches. Carry each support up
  // to the underside of the stone and leave the daylight between them.
  for(const [i,y]of [2.551,6.469,10.383,14.306].entries()){
    sash(f,20.152,y+.828,1.02,1.491,celadon,i%2?'l':'')
    sash(f,22.801,y+.059,1.155,2.312,i<2?0x65513a:ivory,i===0?'o':'l')
    if(i<3){
      metal(f,22.801,y,2.232,i===0?0x514138:0x71604d,.781)
      ledge(f,22.801,y-.16,2.481,.915)
      for(const s of S){
        const u=22.801+s*.779
        const shape=new T.Shape()
        shape.moveTo(.012,0);shape.lineTo(.768,0)
        shape.bezierCurveTo(.806,-.284,.675,-.319,.558,-.301)
        shape.bezierCurveTo(.272,-.288,.395,-.73,.012,-.722)
        shape.closePath()
        const g=new T.ExtrudeGeometry(shape,{depth:.191,curveSegments:6,bevelEnabled:false}).rotateY(-Math.PI/2)
        f.solid(u+.096,y-.284,0,g,pale)
        f.box(u,y-.34,.414,.241,.112,.819,stone)
      }
    }
    sash(f,26.048,y+.423,1.104,1.833,ivory,i===0?'o':'l')
  }
  annaGrate(f,20.119,1.194,.884,.761)
  annaGrate(f,24.646,.156,.532,.647)
  for(const x of [12.013,19.213,24.512])annaPipe(f,x,f.grade(x)+.36,18.21-f.grade(x),0x786758)
  // A bracket lamp over the last entrance, and the small dark green
  // projecting panel below. The lettering is not resolved in either view.
  f.box(26.048,1.029,.219,1.918,.133,.464,pale)
  f.bar(26.003,1.306,.434,.044,.045,.931,black)
  f.bar(26.003,1.141,.56,.119,.329,.536,0x25473c)
  for(const s of S)f.bar(26.003+s*.065,1.141,.56,.012,.263,.464,0x75907e)
  annaWire(f,[[25.35,2.28,.06],[25.35,2.754,.18],[25.35,3.024,.706],[25.35,3.138,1.131]],.024,0x998978)
  f.box(25.35,3.137,1.188,.269,.115,.47,cream)
  f.bar(25.35,3.062,1.196,.224,.041,.401,snow)
  // Service wires and a short drying line under the open shutters.
  annaWire(f,[[19.113,2.643,.107],[21.25,2.299,.254],[24.495,2.372,.164],
    [25.345,2.33,.107],[27.776,2.93,.152],[28.109,3.152,.142]],.014,0x5c493d,19)
  for(const s of S)f.bar(26.048+s*1.202,3.004,.671,.032,.036,1.24,black)
  const line=u=>3.01-.093*(1-(u/1.202)**2)
  annaWire(f,[-1.202,0,1.202].map(u=>[26.048+u,line(u),1.273]),.009,black)
  for(const [u,b,h,col]of [[-.869,.532,.766,cream],[-.254,.422,.656,0xb49585],
    [.272,.463,.843,0xa6a8ac],[.794,.332,.587,0x823f3b]]){
    const N=13,verts=[],idx=[]
    for(let i=0;i<=N;i++){
      const r=i/N-.5,x=r*b+u
      for(const t of [0,.46,1]){
        const k=verts.length/3
        verts.push(x+t*.089,line(x)-h*t+.026*Math.cos(23*r)*t,1.274+.038*Math.sin(17*r)+.057*t*t)
        if(i&&t)idx.push(k-4,k-3,k,k,k-1,k-4)
      }
    }
    const g=new T.BufferGeometry().setIndex(idx)
    g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.computeVertexNormals()
    f.solid(26.048,0,0,g,col)
    for(const s of S)f.bar(26.048+u+s*b*.362,line(u),1.275,.026,.101,.051,oak)
  }
}

// The little flat-roofed outwork cuts across the corner of a much taller
// volume. Continue the upper wall behind it between the chamfer and the
// first Sant’Antnin window. Leave the low roof exposed in front, and keep
// this infill behind the shells of the street doors on the uphill side.
function upperMass(w){
  const outline=[[257.46,259.31],[216.24,264.66],[217.31,272.13],[219.32,273.69],
    [226.22,270.81],[258.45,266.69]]
  const plate=(points,y,top)=>{
    const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x-215,270-z)))
    const g=new T.ExtrudeGeometry(shape,{depth:top-y,bevelEnabled:false}).rotateX(-Math.PI/2)
    w.mesh(g,'stone',215,y,270)
  }
  plate(outline,5.413,10.623)
  plate([outline[1],outline[2],outline[3],outline[4],[230.43,270.269],[229.41,262.956]],10.592,12.609)
  plate([[247.726,260.575],outline[0],outline[5],[248.57,267.957]],10.592,12.38)
  plate([[219.146,274.782],[226.622,271.637],[226.461,270.57],[219.024,273.59]],5.449,13.38)
  const a=[219.18,274.86],b=[226.626,271.742]
  w.wall(...a,...b,13.328,.132,.292,pale)
  w.wall(...a,...b,9.311,.182,.264,stone)
  for(const t of [.196,.512,.84]){
    const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t
    const angle=Math.atan2(a[1]-b[1],b[0]-a[0])
    w.box(x,10.917,z,1.926,1.789,.167,pale,angle)
    w.box(x+.052,10.91,z+.117,1.757,1.611,.111,0x384344,angle)
    for(const q of [-.824,-.269,.269,.824])w.box(x+.064+Math.cos(angle)*q,10.911,z+.158-Math.sin(angle)*q,.066,1.681,.093,ivory,angle)
  }
}

function balusters(f,a,b,y){
  const u=(a+b)/2,w=b-a
  f.box(u,y+.063,.124,w,.143,.316,stone)
  f.box(u,y+.823,.134,w+.06,.136,.33,pale)
  const n=Math.ceil(w/.308)
  for(let i=0;i<n;i++){
    const x=a+w*(i+.5)/n
    f.column(x,y+.229,.124,.109,.071,.206,pale,7)
    f.column(x,y+.398,.124,.054,.112,.131,pale,7)
    f.column(x,y+.591,.124,.079,.049,.272,pale,7)
    f.bar(x,y+.722,.124,.173,.073,.176,ivory)
  }
}
function overlook(f,e){
  // The lower terrace on the chamfer is screened with turned stone.
  // These parapets overlook the flat-roofed service annex.
  crown(f,0,f.L,14.727,.415)
  ledge(f,f.L/2,9.882,f.L,.267)
  for(const v of [5.795,9.406])f.box(f.L/2,v,.092,f.L,.107,.181,old)
  if(e===1){
    pane(f,3.473,10.895,3.052,1.449,4,ivory,roofLight)
    ledge(f,3.473,12.649,3.537,.335)
    pane(f,8.413,10.194,1.327,2.168,3,ivory,roofLight)
    balusters(f,7.153,9.116,9.353)
    for(const [l,r]of [[.036,1.104],[3.62,5.308],[6.488,7.212],[8.31,f.L]])
      f.box((l+r)/2,15.227,.06,r-l,.884,.266,stone)
    for(const [l,r]of [[1.104,3.626],[5.308,6.49],[7.212,8.31]])balusters(f,l,r,14.807)
    // Rooftop shade frame, visible from the gallery of the Upper Gardens.
    for(const u of [4.527,7.556])for(const z of [-.67,-3.107]){
      f.bar(u,15.96,z,.093,2.299,.083,black)
      f.bar(u,16.177,z,.202,1.871,.162,slate)
    }
    for(const u of [4.527,7.556])f.bar(u,17.086,-1.89,.114,.119,2.56,black)
    for(const z of [-.67,-3.107])f.bar(6.037,17.086,z,3.145,.119,.116,black)
    annaWire(f,[[.19,5.589,.166],[2.837,5.534,.165],[5.51,5.612,.164],[9.062,5.548,.132]],.03)
  }else{
    pane(f,1.364,10.178,2.662,2.201,4,ivory,roofLight)
    balusters(f,.012,f.L-.043,9.353)
    balusters(f,.026,f.L-.039,14.807)
    annaPipe(f,3.238,5.523,7.389,0x45403c)
  }
}
function annex(f,e){
  f.box(f.L/2,5.471,.014,f.L+.045,.187,.242,0x7c705f)
  f.box(f.L/2,5.301,.043,f.L,.093,.142,0x95805c)
  f.box(f.L/2,1.847,.082,f.L,.134,.179,old)
  for(let i=.174;i<f.L;i+=.431){
    const h=.077+.126*(1+Math.sin(i*21.9))
    f.bar(i,5.28-h*.5,.035,.063,h,.049,0x8e7652)
  }
  if(e===4){
    for(let i=0;i<10;i++)f.box(.426+i*.753,5.496,-3.406,.746,.136,6.742,0x948c7e)
    annaGrate(f,5.837,.164,.334,.967)
  }
  if(e===5){
    annaGrate(f,2.071,-1.938,.419,.998)
    annaGrate(f,6.439,-1.601,.327,.986)
    annaPipe(f,.368,-2.563,7.773,ash)
  }
}
// In the photographs mouldings and fanlights turn independently of the
// gradient. A 2-D strip of paint across these doors would seal their cuts.
function batteryPlaque(f,x,y,d,b,h,text,bg,ink,side=false){
  const c=document.createElement('canvas')
  c.width=384;c.height=Math.round(384*h/b)
  const k=c.getContext('2d'),n=c.height
  k.fillStyle=bg;k.fillRect(0,0,384,n)
  k.strokeStyle=ink;k.lineWidth=5;k.strokeRect(8,8,368,n-16)
  k.fillStyle=ink;k.textAlign='center';k.textBaseline='middle'
  if(text==='V60'){
    k.lineWidth=8
    k.strokeRect(91,112,202,186)
    for(const a of [69,82,305])k.fillRect(74,a,236,10)
    for(let i=0;i<3;i++){
      k.strokeRect(103+i*65,127,48,86);k.strokeRect(103+i*65,232,48,49)
    }
    k.font='italic bold 146px Georgia';k.fillText(text,192,n*.74)
  }else{
    const lines=text.split('|')
    k.font='bold '+Math.min(226,n*.75/lines.length)+'px Georgia'
    lines.forEach((t,i)=>k.fillText(t,192,n*(i+.53)/lines.length,334))
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mat=new T.MeshStandardMaterial({map,roughness:.62,name:'Battery Street · '+text})
  f.solid(x,y,d,new T.PlaneGeometry(b,h),mat)
  if(side)f.solid(x+b/2,y,d-b/2,new T.PlaneGeometry(b,h).rotateY(Math.PI/2),mat)
}
function batteryPanel(f,x,y,d,b,h,c){
  f.bar(x,y,d,b,h,.044,c)
  for(const s of S){
    f.bar(x+s*(b-.032)/2,y,d+.021,.032,h,.036,c)
    f.bar(x,y+s*(h-.032)/2,d+.021,b,.032,.036,c)
  }
  f.bar(x,y,d+.021,b-.107,h-.109,.055,c)
}
function batteryEntry(f,o,i){
  const {centre:x,width:b,depth:d,height:h}=o
  const [,,,,paint,rise=0]=batteryDoors[i],g=f.grade(x)
  const paleBlue=0xacbfcb,isV=i===4
  // V60's historic outer reveal includes the little white shutter. The
  // door itself has a narrower aperture behind the projecting sign.
  const u=x,bw=isV?1.161:b
  const z=.059-d,r=rise
  const base=g+([.36,.211,.187,.231,.15,.567,.157,0,.561,.302][i])
  const cap=isV?g+2.623:g+h-r
  const fan=isV?.236:i===8?.384:0
  const t=cap-base-fan,c=i===1?paleBlue:pale
  f.box(x,(g-.253+base)/2,-d/2,b,base-g+.253,d+.061,'paving')
  if(base-g>.274){
    const front=g+(base-g)*.473
    f.box(x,front-.248,.117,b+.081,.496,.258,old)
    f.box(x,front+.012,.117,b+.093,.068,.281,pale)
  }
  f.box(u,base+t/2,z-.047,bw,t+.015,.088,paint)
  f.bar(u,base+t/2,z,.017,t,.022,0x251e1c)
  for(const s of S){
    const a=u+s*bw*.248
    f.bar(u+s*(bw/2-.039),base+t/2,z+.009,.074,t,.068,paint)
    if(isV)batteryPanel(f,a,base+t*.629,z+.016,bw*.341,t*.641,paint)
    else for(const [m,k]of (i===9?[[.832,.199],[.494,.449]]:i===8?[[.844,.168],[.56,.299],[.296,.169]]:[[.78,.312],[.376,.401]]))
      batteryPanel(f,a,base+t*m,z+.016,bw*.379,t*k,paint)
    const knob=i===6||i===8?0x312c26:0xb89958
    f.ball(a,base+t*.601,z+.115,.044,.047,.037,knob)
    if(i===8)f.solid(a,base+t*.566,z+.124,new T.TorusGeometry(.055,.011,4,12),knob)
    if(!isV){
      const leg=x+s*(b/2+.086)
      f.box(leg,(cap+g)/2,.068,.167,cap-g,.153,c)
      if(r||i===8){
        for(const m of [-.054,.039])f.box(leg+s*m,(cap+g)/2,.168,.031,cap-g,.067,c)
        f.box(leg,g+.208,.109,.212,.575,.236,i===8?0xabafaf:stone)
      }
    }
  }
  if(r){
    const shape=new T.Shape()
    shape.moveTo(-b/2,r)
    for(let j=0;j<=20;j++)shape.lineTo(-b/2*Math.cos(Math.PI*j/20),r*Math.sin(Math.PI*j/20))
    shape.lineTo(b/2,r);shape.closePath()
    f.solid(x,cap,-d,new T.ExtrudeGeometry(shape,{depth:d+.072,bevelEnabled:false}),c)
    f.solid(x,cap,z,new T.CircleGeometry(1,20,0,Math.PI).scale(b/2,r,1),i===5||i===6?0x52605d:0x242524)
    arc(f,x,cap,.089,b,r,.176,.172,c)
    for(const q of [.024,.12])arc(f,x,cap,.165,b+q*2,r+q,.027,.063,c)
    for(let j=-3;j<=3;j++){
      const a=j*.417,dx=Math.sin(a)*b*.48,dy=Math.cos(a)*r
      f.bar(x+dx/2,cap+dy/2,z+.031,.018,Math.hypot(dx,dy),.028,i<2?0xc8bea3:i===5||i===6?0x1d2424:black,-Math.atan2(dx,dy))
    }
    if(i===0||i===9)for(const s of S){
      const m=i===0?.26:.165
      annaWire(f,[[x,cap+.017,z+.059],[x+s*.11,cap+m*.73,z+.059],[x+s*.262,cap+m,z+.059],[x+s*.293,cap+m*.32,z+.059],[x+s*.19,cap+m*.4,z+.059],[x+s*.23,cap+m*.67,z+.059]],.012,ivory,10)
    }
    if(i===0){
      ledge(f,x,cap+r+.296,b+.72,.289)
      for(const s of S){
        f.box(x+s*(b*.5+.149),cap+.356,.112,.141,.347,.229,pale)
        f.solid(x+s*b*.457,cap+.373,.157,new T.TorusGeometry(.075,.022,5,12),pale)
      }
    }else if(i===1){
      arc(f,x,cap,.197,b+.234,r+.116,.107,.342,paleBlue)
      // Low guard inside the blue arch. The stair is still clear outside.
      for(const v of [.079,.635])f.bar(x,base+v,-.077,b,.042,.045,black)
      for(let j=-3;j<=3;j++)f.bar(x+j*b/7,base+.36,-.077,.026,.582,.032,black)
    }
    else if(i===9)f.box(x,cap+r+.106,.162,.159,.225,.249,stone)
  }else{
    if(fan){
      f.box(u,cap-fan/2,z,bw,fan,.052,isV?0x35302c:0xffda86)
      f.bar(u,cap-fan,z+.041,bw,.058,.066,paint)
      if(!isV)for(const s of S)for(const a of [-.241,0,.241])
        f.bar(u+a,cap-fan/2,z+.072,.431,.018,.025,black,s*.689)
    }
    if(!isV){
      f.box(x,cap+.071,.089,b+.346,.156,.195,pale)
      if(i===8){
        f.box(x,cap+.211,.132,b+.631,.121,.279,pale)
        for(const s of S)f.box(x+s*(b/2+.235),(cap+g)/2,.137,.138,cap-g+.324,.244,pale)
      }
    }
  }
  if(isV){
    const pink=0xe0c9ae
    for(const s of S)
      f.box(u+s*(b+bw)/4,(base+cap)/2,-1.233,(b-bw)/2,cap-base,.151,pink)
    f.box(x,(cap+g+h)/2,-1.233,b,g+h-cap,.151,pink)
    f.box(x-.79,g+1.704,-.162,.372,3.404,.483,pink)
    f.box(x-.79,g+1.704,-.778,.372,3.404,.782,pink)
    for(let j=-4;j<=4;j++)f.bar(x-.584,g+1.952+j*.061,-.658,.048,.05,.351,snow,0,.047)
    f.box(x-.727,g+2.117,.105,.298,.461,.291,0x967e67)
    batteryPlaque(f,x-.727,g+2.117,.254,.297,.459,'V60','#d8c6a9','#4b392a',true)
    batteryPlaque(f,u,g+2.821,-1.151,.238,.123,'60','#ba945f','#614429')
    f.box(u+bw/2+.073,base+1.323,-1.111,.116,.289,.099,black)
    f.bar(x+.669,base+1.017,-.575,.051,.053,1.164,black)
    for(let j=0;j<9;j++)f.bar(x+.669,base+.506,-.061-j*.13,.032,.988,.032,black)
    for(const a of [.099,.91])f.bar(x+.669,base+a,-.583,.042,.044,1.139,black)
  }
  if(i===6){
    f.box(x+.803,g+1.722,.127,.248,.161,.211,pale)
    batteryPlaque(f,x+.803,g+1.722,.237,.217,.123,'61A','#e4d7be','#4c4032')
    f.ball(x,cap+r+.348,.091,.109,.149,.028,0x9dabb3)
  }
  if(i===9)batteryPlaque(f,43.028,base+1.974,.122,.803,.349,'HARBOUR|HEIGHTS','#b08c4b','#483825')
}

function batteryPot(f,x,y,d,s=1){
  f.column(x,y+.142*s,d,.157*s,.093*s,.284*s,0xb77655)
  f.column(x,y+.267*s,d,.169*s,.169*s,.054*s,0x9a5f41)
  f.column(x,y+.297*s,d,.148*s,.147*s,.019*s,0x4e382b)
  const [X,Z]=f.at(x,d)
  batteryLeaves(f.w,X,y+.307*s,Z,.665*s,x)
}
function studioPassage(f,{centre:x,width:b,depth:d,height:h}){
  const l=x-b/2,r=x+b/2,y=f.grade(x),top=y+h
  // The game terrain is continuous behind the fence. Each little landing
  // rides a tread above it, with the retaining ledge on the road side.
  for(let i=0;i<11;i++){
    const a=l+b*i/11,u=a+b/22,v=f.grade(a+b/11)+.092
    f.box(u,v-.166,-d/2,b/11+.002,.332,d+.061,'paving')
    if(i>1){
      const h=.191+.052*(i-1)
      f.box(u,v+h*.5-.096,-.067,b/11+.004,h+.192,.242,stone)
      f.box(u,v+h,-.068,b/11+.031,.075,.292,pale)
    }
  }
  f.box(x,top-.046,-d/2,b,.096,d,stone)
  for(const s of S)f.box(x+s*(b/2-.031),y+1.051,-d/2,.066,4.253,d,stone)
  const z=.06-d
  for(const u of [x-1.509,x+.093]){
    const t=f.grade(u)+.195,c=u<x?0x938a76:0x727b81
    f.box(u,t+1.084,z,1.076,2.166,.099,0x40382d)
    f.box(u,t+1.066,z+.067,.928,2.101,.056,c)
    for(const s of S){
      f.box(u+s*.545,t+1.086,z+.112,.126,2.223,.252,stone)
      for(const v of [.574,1.544])batteryPanel(f,u+s*.223,t+v,z+.113,.379,.763,c)
    }
    f.box(u,t+2.217,z+.119,1.234,.154,.248,pale)
    f.ball(u+.318,t+1.027,z+.168,.036,.036,.036,0xb69765)
  }
  // Blue louvred end gate beyond the pots, seen obliquely from 61A.
  const end=f.grade(r)+.191
  f.bar(r-.081,end+.971,-.913,.123,1.946,.967,0x376981)
  for(let i=0;i<10;i++)f.bar(r-.154,end+.117+i*.075,-.901,.05,.045,.776,0x53879a)
  f.bar(r-.152,end+1.338,-.91,.051,.837,.802,0x434b50)
  f.bar(r-.172,end+1.311,-.91,.074,.073,.827,0x558194)
  f.column(x+.935,y+1.809,-1.543,.057,.059,2.701,ivory)
  for(const [j,s]of [[0,1.27],[2,.881],[6,1.068],[8,.667]]){
    const u=l+(j+.5)*b/11
    batteryPot(f,u,f.grade(u+b/22)+.094,-1.215,s)
  }
}
function batteryBlind(f,x,y,b,h){
  f.box(x,y+h/2,.055,b+.138,h+.123,.084,pale)
  f.box(x,y+h/2,.109,b,h,.051,0xb2a68e)
  f.box(x,y+h/2,.137,b-.076,h-.093,.021,0xd8cdb6)
  for(const v of [-.021,h+.021])f.box(x,y+v,.136,b+.214,.099,.218,pale)
}
function batteryWash(f,l,r,top,c){
  const gaps=batteryDoors.filter(([x])=>x>=l&&x<r)
  function patch(a,b,v){
    if(b>a&&top>v)f.box((a+b)/2,(top+v)/2,.037,b-a,top-v,.044,c)
  }
  let cursor=l
  for(const [x,b,,h]of gaps){
    patch(cursor,x-b/2,f.grade(cursor)-.145)
    patch(x-b/2,x+b/2,f.grade(x)+h)
    cursor=x+b/2
  }
  patch(cursor,r,f.grade(cursor)-.145)
}
function uphill(f){
  // The staircase seen from 197 Melita, then from no. 19 on Battery.
  // Two doors have a fanlight but very different wall and window profiles.
  const chalk=0xe0d9c7,blueGrey=0xc4d3d6,ink=0x30343b
  batteryWash(f,.013,3.657,3.785,chalk)
  batteryWash(f,3.657,8.211,-.253,blueGrey)
  annaGrate(f,.604,-4.859,.713,1.061)
  batteryBlind(f,2.218,-1.353,1.003,1.655)
  batteryBlind(f,2.218,.921,1.206,2.448)
  annaRail(f,2.218,.896,1.577,snow,.417,true)
  for(const v of [4.987,8.669,11.545])sash(f,2.218,v,1.069,v>10?1.246:1.864,ivory,'l')
  for(const [u,v,b,h]of [[4.222,-4.479,.296,.482],[7.177,-1.44,.492,.668],[8.625,-1.379,.32,.439]]){
    f.bar(u,v,.089,b,h,.05,0x78827e)
    for(let j=-4;j<=4;j++)f.bar(u,v+j*h/10,.124,b-.028,.022,.044,0xb7c2c3)
  }
  annaGrate(f,5.362,-4.806,.871,.296)
  sash(f,5.386,-2.958,.754,1.121,ink)
  for(const y of [1.064,3.352])annaGrate(f,5.358,y,.363,.802)
  sash(f,7.173,.011,1.005,1.883,0xb8b2a1,'l')
  arc(f,7.173,1.943,.136,1.107,.267,.119,.209,pale)
  sash(f,7.173,3.272,.939,1.332,0x877f70,'o')
  ledge(f,5.948,4.974,4.621,.216)
  for(const x of [5.401,7.177]){
    sash(f,x,5.917,.933,1.611,ash,'l')
    sash(f,x,9.019,1.051,2.139,0x695744)
  }
  metal(f,7.177,8.966,1.522,ink,.499)
  annaWire(f,[[.146,-2.053,.172],[3.441,-2.057,.163],[3.591,-1.906,.166],
    [3.603,2.226,.16],[3.801,2.393,.159],[7.913,2.348,.156],[8.683,2.183,.159]],.024,black,25)
  annaWire(f,[[3.609,-.961,.128],[5.903,-1.02,.149],[7.974,-.857,.134],[7.986,-1.853,.122]],.014,ash,17)
  for(const [x,y]of [[9.316,2.285],[9.316,5.866],[12.459,2.285]]){
    sash(f,x,y+.032,1.058,2.151,ivory,'l')
    if(x<10)bracketRail(f,x-.902,x+.902,y,ink,.708)
    else metal(f,x,y,1.482,ash,.431)
  }
  room(f,9.316,-.594,2.237,cream,4,2.481,.817)
  for(const s of S){
    f.solid(9.316+s*.744,-.922,.407,new T.TorusGeometry(.156,.052,5,12).rotateY(Math.PI/2),pale)
    f.box(9.316+s*.744,-.903,.227,.191,.407,.374,stone)
  }
  // The dark, nearly blind upright at the head of the steps is conspicuous
  // between the gallery and the road. Keep the band low and weathered.
  for(const [x,y,b,h]of [[11.93,-2.54,.776,.789],[12.412,.582,.839,1.046],[12.491,6.38,.716,.825],[12.523,9.79,.707,.811]]){
    annaGrate(f,x,y,b,h)
  }
  sash(f,9.304,9.84,1.057,1.711,slate,'l')
  annaPipe(f,10.827,-3.557,15.851,0x897460)
  for(const [x,y]of [[15.033,-1.732],[15.033,2.11],[15.033,5.76],[15.033,9.769]])
    sash(f,x,y,1.067,1.737,0x736454,'l')
  // The range uphill of 57 is lower in the surface survey.
  // Its exact uphill window placement is obscured in the street views.
  for(const [x,y,b,h]of [[17.102,-1.251,.657,1.167],[22.34,-.209,.918,1.461],[22.34,3.396,.872,1.42]])
    annaGrate(f,x,y,b,h,1)
  for(const [x,y]of [[17.415,2.235],[19.649,1.799],[17.415,5.856],[19.649,5.856],[22.34,6.416]])
    sash(f,x,y,1.047,1.823,x>21?slate:0x5c5e4d,'l')
  metal(f,19.649,1.741,1.793,black,.666)
  ledge(f,19.83,8.872,7.697,.326)
  annaPipe(f,16.391,-2.642,12.975,0x716354)
  annaPipe(f,23.931,-.548,11.937,0x7f6955)
  // Two contiguous round arches beyond the V60 side reveal. Narrow rail
  // between the two different thresholds. Match the small pierced grille,
  // potted dwarf palms and terracotta downpipe beside the second arch.
  batteryWash(f,24.115,26.726,3.667,0xe2cdb5)
  ledge(f,25.417,3.814,2.693,.142)
  annaGrate(f,29.952,2.277,.682,.928,1)
  annaGrate(f,29.948,1.259,.472,.422)
  for(const [x,s]of [[27.936,.967],[29.575,1.149]])batteryPot(f,x,f.grade(x)+.08,.161,s)
  annaPipe(f,30.632,1.498,9.885,0xac7257)
  for(const [x,y,c]of [[25.558,4.463,0x958c7a],[28.132,4.454,green],[29.906,4.803,green],
    [25.561,8.419,ash],[28.132,8.445,ivory],[29.906,8.68,green]]){
    sash(f,x,y,x>29?.647:1.065,x>29?1.116:1.828,c,'l')
  }
  annaWire(f,[[11.24,-.245,.104],[11.875,.092,.105],[15.864,.251,.103],[16.467,.319,.107],[19.418,1.448,.102],[24.226,3.917,.183]],.021,ink,17)
  // Small setback with an independent stone lintel above the access walk.
  ledge(f,33.617,5.727,5.697,.265)
  for(const x of [32.391,34.813]){
    sash(f,x,6.462,1.163,1.708,x<34?ash:slate,'l')
    pane(f,x,9.903,1.307,1.363,2,ash,roofLight)
  }
  // The last two photographed doorways stand alongside the end of a
  // three-light blue case. Its front is one long panel below three transoms.
  const inkBlue=0x294668,sky=0x48729a
  sash(f,37.19,5.061,1.076,1.745,0x517a64,'l')
  room(f,37.195,8.693,2.155,inkBlue,3,2.451,.783,navyLight)
  f.bar(37.195,9.072,.863,2.133,.61,.059,inkBlue)
  batteryPanel(f,37.195,9.069,.913,1.947,.493,inkBlue)
  for(let i=-11;i<=11;i++)f.bar(37.195+i*.103,11.261,.428,.056,.047,1.094,0x4d4e47)
  annaPipe(f,38.556,3.944,10.072,0x9c6048)
  ledge(f,41.079,8.614,f.L-38.561,.261)
  sash(f,39.829,9.342,.933,1.532,sky)
  sash(f,41.818,8.713,1.027,1.928,inkBlue,'o')
  arc(f,41.818,10.73,.119,1.117,.231,.118,.142,pale)
  for(const [x,y]of [[37.192,12.402],[39.829,12.407],[41.818,12.007]])
    sash(f,x,y,.928,1.286,sky)
  const potY=f.grade(43.139)
  f.bar(43.139,potY+.176,.17,.711,.379,.276,0x7c8890)
  for(let i=0;i<12;i++)f.bar(42.866+.049*i,potY+.625,.168,.058,.467+.119*Math.sin(i*4),.06,
    i%2?0x28452e:0x516b40,.093*Math.cos(i*3))
  annaWire(f,[[31.115,6.289,.133],[34.763,6.091,.157],[38.551,7.061,.168],[38.612,11.308,.175],[43.561,11.236,.125]],.02,ink,23)
}
function anton(f){
  // The first, recessed green loggia, the two white cases, the narrow
  // yellow pair and the four-deep cream stack are identifiable in VAL 139.
  pane(f,2.838,10.04,4.788,1.676,7,ivory,highLights)
  for(const x of [1.27,3.746,6.651])sash(f,x,6.091,1.232,2.329,green,'l')
  bracketRail(f,.358,7.796,5.988,black,.775)
  for(const x of [1.306,6.488])sash(f,x,2.382,1.182,1.743,ivory)
  balusters(f,.012,2.975,13.522)
  for(const x of [5.84,7.485])sash(f,x,-.132,1.092,1.621,slate)
  annaPipe(f,7.88,-3.848,16.358,0x554333)
  sash(f,9.563,-1.313,1.142,2.223,slate)
  metal(f,9.563,-1.38,1.941)
  room(f,9.563,2.38,2.267,0xbbbab3,4,2.481)
  sash(f,9.563,5.952,1.188,2.176,ivory)
  metal(f,9.563,5.856,2.291,black,.757)
  room(f,9.563,9.138,2.517,0xe3dbcb,4,2.565)
  pane(f,9.563,12.134,3.051,.458,8,snow,highLights)
  // Blue-painted opening one floor above the roadway. The balcony cases
  // above it have different shutter widths and a shallow segmental head.
  wash(f,11.719,14.802,-1.741,1.483,0xe4e0d6)
  sash(f,13.225,-1.419,1.156,2.36,0x25478d,'l')
  metal(f,13.225,-1.491,1.828,black,.651)
  room(f,13.225,1.797,2.189,gold,4,2.479)
  sash(f,13.225,5.348,1.201,2.125,gold)
  arc(f,13.225,7.533,.156,1.352,.267,.114,.231,pale)
  metal(f,13.225,5.274,1.888)
  sash(f,13.225,9.447,1.238,1.231,ash)
  room(f,16.759,-.403,2.294,0xae8b54,4,2.69)
  sash(f,16.759,3.372,1.159,2.084,oak,'l')
  metal(f,16.759,3.293,1.383,black,.587)
  room(f,16.759,6.573,2.313,0xb69b71,4,2.514)
  sash(f,16.759,9.762,1.114,1.212,ash)
  for(const [i,y]of [-1.561,2.028,5.441,8.882].entries()){
    const x=i===0?19.538:20.51,c=[0xdebd86,0xd9b576,ivory,cream][i]
    room(f,x,y,i===0?2.173:3.043,c,i===0?4:5,2.587,.881)
    if(i===0)sash(f,21.609,y+.287,.868,2.144,cream)
  }
  for(const x of [19.538,21.609,23.775,25.798])arc(f,x,1.182,.117,1.141,.234,.121,.182,pale)
  room(f,23.737,-1.786,2.019,0xb7b1a0,4,2.617)
  sash(f,25.721,-1.509,.962,2.331,ivory)
  sash(f,23.472,2.249,1.174,2.074,green,'l')
  metal(f,23.472,2.167,1.386,green,.784)
  room(f,25.399,2.167,2.364,ivory,4,2.482)
  room(f,24.519,5.933,2.339,0x807568,4,2.614)
  pane(f,24.519,9.217,1.775,1.748,3,slate,highLights)
  metal(f,24.519,9.106,2.228)
  // The split chocolate pair and its wall-to-wall room above form one
  // façade. The outer top landing has white railings on both sides.
  sash(f,28.395,-1.494,1.14,2.507,ivory)
  metal(f,28.395,-1.573,1.684,snow,.485)
  room(f,31.593,-2.026,2.049,ash,4,2.397)
  arc(f,31.593,.567,.118,1.228,.595,.113,.172,stone)
  bracketRail(f,27.188,32.975,2.713,snow,.788)
  for(const x of [28.264,31.934])room(f,x,2.774,1.987,0x4a3029,3,2.504,.878)
  room(f,30.115,6.415,5.846,0x50332a,10,2.579,.906,brownLights)
  for(const x of [28.006,32.267])sash(f,x,10.144,.858,2.022,oak)
  bracketRail(f,27.312,32.925,10.108,snow,.754)
  room(f,30.13,10.137,2.341,0x533129,4,2.435,.831)
  for(const x of [15.043,18.188,22.506,26.852,33.153]){
    const y=f.grade(x)+.106
    annaPipe(f,x,y,11.404-y,x<18?0x41352c:0x704837)
  }
  // Short plastered extensions under the first projecting rooms. Stop
  // the render against each jamb and leave the mapped footway free.
  for(const [l,r,h]of [[17.722,22.823,-2.889],[22.823,26.875,-3.581]]){
    const o=barrakkaWestCuts(cliff,6).find(q=>q.centre>l&&q.centre<r)
    const a=o.centre-o.width/2,b=o.centre+o.width/2
    wash(f,l,a,f.grade(r)-.32,h,cream)
    wash(f,b,r,f.grade(r)-.32,h,cream)
    const y=f.grade(o.centre)+o.height
    if(h>y)wash(f,a,b,y,h,cream)
    f.box((l+r)/2,h,.184,r-l,.116,.433,pale)
  }
  for(const x of [18.284,22.018]){
    f.column(x,-2.578,.136,.292,.313,.522,0x8e8c7e,12)
    f.column(x,-2.302,.136,.334,.338,.047,0x656255,12)
  }
  for(const x of [15.579,21.72,25.692,29.482,32.218])annaGrate(f,x,f.grade(x)+1.116,.722,1.113,1)
  for(const [x,y]of [[21.105,-2.767],[25.716,-3.511]])annaUnit(f,x,y)
}
function houses(f,id){
  if(id===row){
    for(const x of [2.178,5.361]){
      sash(f,x,-5.032,1.136,1.187,oak,'l')
      sash(f,x,-1.905,1.186,2.147,green,'o')
      sash(f,x,2.225,1.226,2.296,oak)
      ledge(f,x,4.862,1.682)
      for(const s of S)f.box(x+s*.608,3.362,.124,.151,2.446,.199,stone)
    }
    arc(f,2.178,.275,.127,1.287,.622,.15,.205,stone)
    bracketRail(f,1.028,6.485,2.135,black,.799)
    for(const x of [4.786,5.936])annaGrate(f,x,-6.421,.669,.789)
    annaGrate(f,6.882,-8.913,.567,.937)
    annaPipe(f,6.988,-10.144,16.67,0x764e39)
    sash(f,8.45,-5.116,1.19,1.444,ash,'d')
    sash(f,8.45,-1.359,1.166,2.512,ash,'d')
    ledge(f,8.45,1.495,1.694)
    eye(f,8.45,2.569)
    wash(f,7.298,f.L,3.731,8.081)
    sash(f,8.45,4.818,1.064,1.973,ivory,'d')
    return
  }
  if(id===oculi){
    for(const [i,x]of [1.321,3.374,5.514,7.804].entries()){
      sash(f,x,-1.779,1.067,2.545,i===1?cream:ivory,'d')
      ledge(f,x,1.129,1.636)
      eye(f,x,2.163)
      if(i<3)sash(f,x,4.276,1.067,1.868,ivory,'d')
    }
    wash(f,0,f.L,3.261,7.374)
    crown(f,0,f.L,3.361,.343)
    f.box(3.413,-1.949,.411,5.689,.233,.868,stone)
    for(const x of [1.018,2.916,4.083,5.877]){
      f.box(x,-2.227,.306,.273,.322,.686,pale)
      f.box(x,-2.573,.221,.228,.411,.418,stone)
    }
    for(const x of [1.121,3.721,5.504,7.641])annaGrate(f,x,-6.184,.693,1.045)
    annaGrate(f,3.707,-10.237,.704,.963,1)
    annaPipe(f,8.913,-12.79,16.072,0x984d37)
    annaWire(f,[[.036,-6.823,.148],[3.562,-7.289,.159],[4.102,-7.227,.187],[9.345,-6.719,.142]],.028)
    return
  }
  for(const x of [2.271,5.693]){
    sash(f,x,-9.191,1.14,1.832,ash,'l')
    sash(f,x,-5.832,1.179,2.293,0xcbb78f)
    metal(f,x,-5.92,1.832)
    room(f,x,-2.571,2.516,x<3?ash:0xa58864,4,2.31)
    if(x>3)room(f,x,.621,2.533,ivory,4,2.438)
    else sash(f,x,.851,1.204,1.776,ash,'o')
  }
  annaPipe(f,.267,-12.918,16.919,0x6f5949)
}
function eye(f,x,y){
  f.solid(x,y,.104,new T.CircleGeometry(.327,18).scale(1.389,1,1),0x4d4031)
  f.solid(x,y,.117,new T.TorusGeometry(.359,.086,6,18).scale(1.364,1,1),pale)
}
function last(f,e){
  const axes=e===0?[2.153,5.423]:e===2?[2.176,5.17]:[2.328,7.18]
  for(const [i,x]of axes.entries()){
    const high=e===0&&i||e===2&&!i
    const offset=e===0?-7.44:e===2?-10.815:i?-8.291:-11.869
    for(let a=offset,j=0;a<(high?1.942:-2.113);a+=3.628,j++){
      sash(f,x,a+.126,1.134,1.964,i?ash:teal,j%2?'':'l')
      if(j===1||high&&j===2)metal(f,x,a,1.827,black,.642)
    }
  }
  if(e===3){
    annaGrate(f,4.616,-11.774,.486,.889)
    for(const y of [-8.337,-4.754])sash(f,4.617,y,.766,1.089,slate,'d')
    annaPipe(f,.371,-15.673,15.422,0x7b6249)
    annaPipe(f,9.132,-11.889,11.683,ash)
  }
}

// Two mapped ancillary footprints, a low closed service building and a
// separate open canopy. All furniture stays behind the mapped boundary.
function terrace(f,id,e){
  const b=f.L
  if(id===cafe){
    const n=e%2?5:4,s=b/n
    for(let i=0;i<n;i++){
      const x=(i+.5)*s
      f.bar(x,7.171,.063,s-.022,2.221,.126,i===1&&e===0?0x4d3424:0x70462c)
      f.bar(x,7.679,.136,s-.138,.911,.021,0x38291f)
      for(const j of S)f.bar(x+j*(s*.5-.067),7.116,.145,.082,2.326,.119,0x603a25)
      for(let j=0;j<10;j++)f.bar(x,7.27+.09*j,.182,s-.153,.05,.068,0x86603f,0,.422)
      for(const j of S){
        f.bar(x+j*(s*.5-.194),6.585,.147,.055,.858,.05,0x946748)
        f.bar(x,6.585+j*.409,.147,s-.318,.046,.05,0x946748)
      }
    }
    for(const y of [5.919,7.131,8.195])f.bar(b*.5,y,.137,b,.153,.163,0x543826)
    if(e===0){
      // A low, two-pitch sheet cover follows the actual taper of the
      // trapezoid. Each sheet overlaps its neighbour along the fall.
      const corners=[[204.5,269.75],[209.73,270.65],[210.01,264.01],[205.39,263.35]]
      const part=(a,b,t)=>a.map((v,j)=>v+(b[j]-v)*t)
      const point=(t,u)=>part(part(corners[0],corners[1],u),part(corners[3],corners[2],u),t)
      for(let i=0;i<34;i++){
        for(const half of [0,1]){
          const u=(i+.5)/34*1.092-.046
          const a=point(half?.5:-.036,u),c=point(half?1.036:.5,u)
          const length=Math.hypot(c[0]-a[0],c[1]-a[1]),yaw=Math.atan2(c[0]-a[0],c[1]-a[1])
          const x=(a[0]+c[0])/2,z=(a[1]+c[1])/2
          f.w.box(x,8.549,z,.207,.063,length+.089,i%5===0?0x793430:0x823536,yaw,0,(half?1:-1)*Math.atan2(.394,length))
          f.w.box(x,8.596,z,.023,.037,length+.086,0x9c5046,yaw,0,(half?1:-1)*Math.atan2(.394,length))
        }
      }
      f.box(2.43,8.772,-3.308,5.581,.092,.127,0x793536)
    }
    return
  }
  f.box(b/2,6.258,-.116,b,.073,.276,0xb09469)
  for(const u of [.108,b*.5,b-.108])f.bar(u,7.524,-.084,.081,2.604,.081,ivory)
  f.bar(b*.5,8.798,-.065,b+.24,.106,.119,ivory)
  if(e===0||e===1){
    for(let j=0;j<11;j++)f.bar(b/2,6.334+j*.194,-.06,b,.033,.049,oak)
    for(let j=0,n=Math.round(b/.173);j<=n;j++)f.bar(b*j/n,7.301,-.052,.033,1.972,.042,oak)
  }
  if(e!==0)return
  // Single central finial, tension seams curve below a straight line
  // between eaves and peak. Corner heights clear the player by 2.69 m.
  const corners=[[204.113,8.786,281.977],[208.204,8.786,282.156],[208.772,8.786,274.215],[204.525,8.786,273.622]]
  const peak=new T.Vector3(206.406,9.715,277.906)
  for(let j=0;j<4;j++){
    const a=new T.Vector3(...corners[j]),b=new T.Vector3(...corners[(j+1)%4])
    const pts=[],index=[]
    for(let i=0;i<=10;i++)for(let k=0;k<=7;k++){
      const u=i/10,t=k/7
      const p=a.clone().lerp(b,u).lerp(peak,t)
      p.y-=.243*Math.sin(t*Math.PI)*Math.sin(u*Math.PI)
      pts.push(p.x,p.y,p.z)
      if(i<10&&k<7){
        const v=i*8+k
        index.push(v,v+8,v+1,v+1,v+8,v)
        if(k<6)index.push(v+1,v+8,v+9,v+9,v+8,v+1)
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
    g.setIndex(index)
    // Keep independent normals on the underside for the view from below.
    const cloth=g.toNonIndexed();cloth.computeVertexNormals()
    const seam=new T.TubeGeometry(new T.LineCurve3(a,peak),1,.027,5)
    for(const [geometry,c]of [[cloth,0xe0dbca],[seam,ivory]])
      f.w.mesh(geometry.translate(-peak.x,0,-peak.z),c,peak.x,0,peak.z)
  }
  f.w.cyl(206.406,9.713,277.906,.049,.063,.259,ivory)
  for(const d of [-1.38,-3.977,-6.457]){
    const u=1.898
    f.column(u,6.646,d,.059,.083,.803,0x254038)
    f.column(u,7.052,d,.549,.549,.068,0x33574e,16)
    f.column(u,7.081,d,.436,.436,.024,0x254038,16)
    for(const s of S){
      f.column(u+s*.809,6.74,d,.262,.269,.066,0x33574e)
      for(const k of S)for(const j of S)f.bar(u+s*.81+k*.153,6.505,d+j*.133,.043,.451,.046,0x284338)
      f.solid(u+s*1.039,7.012,d,new T.TorusGeometry(.20,.024,5,12).rotateY(Math.PI/2),0x284338)
      for(const k of S)f.bar(u+s*1.039,6.967,d+k*.133,.036,.443,.039,0x284338)
    }
  }
}
