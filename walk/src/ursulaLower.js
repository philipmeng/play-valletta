import * as T from 'three'
import {annaDoor,annaFrame,annaGrate,annaPipe,annaWire} from './annaStreet.js'
import {sash,metal,ledge,gallery} from './ursulaCentral.js'
import {casework} from './hospitalLower.js'
import {surface,glass} from './storefront.js'

// Descending towards the green arch of the infirmary. The break between
// the two southern faces is an open lane, immediately after the Pietà.
// Roofs are absolute heights in the game datum. The different survey
// strips on each side of the road do not share a floor level.
const upper=261426842,pieta=824472096,opposite=261426813,lower=261426788,flats=261426815
const bone=0xdacfb6,umber=0x6a4b38,iron=0x2b2826,plum=0x6c3732,mist=0x8499a6
const indigo=0x243051,moss=0x204a36,jade=0x2f6553,sky=0x759eae,cream=0xeee5ce
const yellow=0xd3b76d,cobalt=0x325c8e,slate=0x515e64,S=[-1,1]
const plans=new Map()
function register(id,edge,roofs,entries){
  const cuts=entries.map(([centre,width,depth,height])=>({centre,width,depth,height}))
  plans.set(id+'-'+edge,{roofs,entries,cuts})
}
// Index along the footprint, clear opening, depth, height, finish and arch.
// The rising gallery stacks are visible in VAL 312. Door dimensions and the
// centre section below the sill line of the photograph are interpolated.
register(upper,0,[6.41,6.41,6.41,-4.63,-4.63,-7.54,-7.54,-4.58,-4.58,-4.58,-4.22,-11.57,-11.57],[
  [2.18,1.103,.46,2.92,umber],[5.54,1.391,.564,3.127,slate,.503],[8.998,1.239,.597,2.719,mist],
  [13.436,1.352,.57,2.961,moss],[17.736,1.312,.496,2.597,sky],[21.36,1.084,.434,2.6,jade],
  [26.35,1.513,.621,2.885,plum,.421],[30.667,1.309,.566,2.803,indigo],
  [34.275,1.419,.622,2.67,umber],[39.562,1.645,.729,3.118,cobalt,.568],
  [43.458,1.281,.488,2.88,bone],[47.327,1.282,.533,2.568,indigo],[50.738,1.264,.573,2.711,slate]])
register(pieta,6,[.36,.36],[[2.235,1.379,.649,2.958,jade],[6.915,1.288,.541,2.752,cream]])
register(opposite,2,[-4.58,-4.58,-4.58,-5.56,-7.58,-7.58,-2.13,-2.13,-3.57],[
  [2.463,1.293,.586,2.717,umber],[6.404,1.119,.48,2.843,bone],[10.971,1.672,.624,3.106,moss,.471],
  [15.82,1.385,.522,2.83,slate],[19.016,1.165,.43,2.647,plum],[23.318,1.221,.609,2.803,cream],
  [27.45,1.361,.504,2.848,moss],[32.675,1.378,.547,2.784,indigo,.481],[35.605,1.101,.407,2.635,slate]])
register(lower,0,[-1.61,-1.61,-1.61,-6.63,-6.63,-7.57,-9.52,-12.53,-12.53,-9.35,-9.35],[
  [2.327,1.48,.62,3.114,cobalt,.429],[6.841,1.268,.562,2.784,slate],[10.414,1.152,.493,2.945,jade],
  [14.776,1.673,.741,3.011,indigo],[19.288,1.322,.533,2.856,cream],[23.588,1.196,.487,2.686,moss],
  [27.637,1.421,.536,2.981,umber,.527],[31.528,1.214,.499,2.677,slate],
  [36.166,1.58,.706,2.899,jade],[40.005,1.287,.502,2.671,indigo],[44.15,1.258,.604,2.71,bone]])
register(flats,4,Array(11).fill(-9.58),[
  [3.38,1.555,.636,2.582,slate],[12.11,1.469,.635,2.728,umber],[20.04,1.538,.607,2.729,moss],
  [28.777,1.513,.68,2.727,slate],[37.588,1.479,.657,2.652,umber],[41.85,1.21,.503,2.629,bone]])
register(flats,5,[-9.58,-9.58,-9.58,-9.55,-8.89,-8.89,-8.89,-8.89],[
  [7.18,1.549,.716,2.848,umber],[15.35,1.497,.747,2.767,moss],[23.412,1.457,.623,2.664,slate],
  [29.12,1.373,.571,2.781,bone]])
export const ursulaLowerCuts=(id,e)=>plans.get(id+'-'+e)?.cuts
export function ursulaLowerRoofs(id,e,bays){
  const row=plans.get(id+'-'+e)
  if(row)bays.forEach((b,j)=>b.roof=row.roofs[j])
}

// The two openings in the side wall are plain anodised frames. The image
// shows the verticals running past the slab to the next set of windows.
const returnLight=['su-corner',661,495,[592,287,625,306,629,397,597,380]]
const infill=['su-corner',661,495,[28,352,70,343,71,423,27,427]]
function modernWindow(f,u,y,b,h){
  f.box(u,y+h/2,.044,b+.104,h+.121,.098,0x9e907b)
  surface(f,returnLight,u,y,.097,b,h)
  for(const k of [-.5,0,.5])f.bar(u+k*b,y+h/2,.118,.044,h+.055,.041,0x847560)
  for(const k of S)f.bar(u,y+(1+k)*h/2,.117,b,.041,.051,bone)
  f.box(u,y-.068,.111,b+.173,.117,.224,'light')
  glass(f.w,f,u,y,.136,b-.046,h-.062)
}
function loggia(f,u,y,b,j){
  const c=[0x78603e,0x4e6653,0x766e5c,0x34474b][j]
  f.box(u,y-.106,.436,b+.185,.213,1.017,'light')
  f.box(u,y+1.359,.059,b,2.719,.092,0xdfd1b7)
  modernWindow(f,u,y+.045,1.428,2.187)
  for(const s of S){
    f.box(u+s*(b/2+.012),y+1.452,.433,.161,2.923,.971,'stone')
    f.bar(u+s*b*.5,y+.53,.887,.046,1.068,.047,c)
    f.bar(u+s*b*.5,y+1.017,.511,.049,.062,.884,c)
    for(let k=1;k<6;k++)f.bar(u+s*b*.5,y+.471,.119+k*.129,.019,.935,.023,c)
  }
  for(const v of [.05,1.015])f.bar(u,y+v,.911,b+.069,.048,.067,c)
  if(j===0){
    for(let i=-1;i<=1;i++){
      const x=u+i*b/3
      surface(f,infill,x,y+.156,.91,b*.262,.713)
      for(const s of S){
        f.bar(x+s*b*.135,y+.513,.921,.04,.754,.05,c)
        f.bar(x,y+.514+s*.369,.931,b*.279,.043,.06,c)
        f.bar(x+s*b*.102,y+.51,.89,.027,1.008,.031,c)
      }
    }
  }else for(let k=-10;k<=10;k++){
    f.bar(u+k*b/22,y+.538,.921,.022,.981,.024,c)
    if(j===1&&k%2===0)f.solid(u+(k+.5)*b/22,y+.358,.922,new T.TorusGeometry(b/44,.011,4,12),c)
  }
}
function tenements(f,e,bays){
  const arr=e===4?[3.36,12.104,20.031,28.757,37.592,41.865]:[7.18,15.35,23.412,29.12]
  for(const [i,a]of arr.entries()){
    const base=f.grade(a),top=bays[Math.floor(a*bays.length/f.L)].roof
    const floors=Math.max(2,Math.floor((top-base-2.923)/3.035))
    const pitch=(top-base-.202)/(floors+1)
    const side=e===4?-1:1
    if(i<arr.length-1&&arr[i+1]-a>6.55)modernWindow(f,a+3.532,base+.822,1.189,1.262)
    for(let j=0;j<floors;j++){
      const y=base+(j+1)*pitch
      if(e===4||i>0)loggia(f,a,y,2.706,j)
      else modernWindow(f,a,y+.538,1.195,1.442)
      if(i<arr.length-1&&arr[i+1]-a>6.55)modernWindow(f,a+3.532,y+.591,1.236,1.41)
      if(i===0&&e===5)modernWindow(f,3.57,y+.558,1.226,1.461)
    }
    if(i===0||i===3)annaPipe(f,a+side*1.799,base+.159,top-base-.216,0x63574b)
  }
  if(e===5)lourdes(f)
}

// NICPMI 00531. Work in the bisector of the two streets so that the star
// cage has the same depth on both approaches. A grid across the silhouette
// gives the robes, head, hands and rock different profiles in side light.
function lourdes(f){
  const [X,Z]=f.at(0),w=f.w,base=f.grade(0),yaw=f.yaw-Math.PI/4
  const co=Math.cos(yaw),si=Math.sin(yaw)
  const at=(u,d)=>[X+co*u+si*d,Z-si*u+co*d]
  const solid=(u,y,d,g,m)=>{const [x,z]=at(u,d);w.mesh(g,m,x,base+y,z,yaw)}
  const box=(u,y,d,b,h,t,m,angle=0)=>{const [x,z]=at(u,d);w.box(x,base+y,z,b,h,t,m,yaw,angle)}
  const star=0xaca594,peg=0x50483f
  // Carry the quoin up to the cornice and around both returns. The
  // junction of the wires is clipped onto the face just below the plinth.
  box(0,6.423,-.239,.964,13.36,.523,'light')
  for(let j=0;j<38;j++)box(0,.17+.342*j,-.257,.952,.336,.587,'stone')
  for(const s of S)box(s*.352,3.161,.085,.056,.093,.066,peg)
  f.box(.618,base+5.926,.088,.17,.259,.094,0xbcb2a2)
  for(let j=-2;j<=2;j++)f.bar(.618,base+5.926+j*.038,.142,.135,.019,.017,0x4c4843)
  const plinth=new T.Shape()
  plinth.moveTo(-.057,3.308);plinth.lineTo(.057,3.308);plinth.lineTo(.463,4.561)
  plinth.lineTo(-.463,4.561);plinth.closePath()
  solid(0,0,.021,new T.ExtrudeGeometry(plinth,{depth:.344,bevelEnabled:false}),'stone')
  for(const s of S)box(s*.242,3.958,.395,.071,1.37,.074,'light',-s*.316)
  for(const [y,b,h,d] of [[4.564,.954,.083,.411],[4.654,1.047,.107,.476],[4.749,1.182,.098,.531]])
    box(0,y,d*.5,b,h,d,'light')
  const edges=[[173,252,283],[180,244,290],[195,241,294],[209,234,302],[225,229,304],
    [239,219,313],[266,208,323],[293,197,330],[316,199,335],[341,203,335],
    [354,201,322],[398,199,327],[422,218,332],[437,216,326],[454,201,331],
    [474,193,347],[503,175,358],[530,171,371],[548,155,386]]
  const geo=new T.BufferGeometry(),v=[],uv=[],idx=[],m=24
  for(const [j,[row,l,r]]of edges.entries())for(let i=0;i<=m;i++){
    const t=i/m,u=l+(r-l)*t
    const body=row<216?.144:row<338?.198:row<447?.159:.217
    const hands=.079*Math.exp(-(((u-266)/21)**2+((row-246)/38)**2))
    const folds=row>267&&row<445?.014*Math.sin((u-226)*.341):0
    v.push((u-268)*.00418,(548-row)*.00418,.153+Math.sin(t*Math.PI)**.647*(body+folds+hands))
    uv.push(u/496,1-row/661)
    if(i&&j){const a=v.length/3-1;idx.push(a-m-2,a-1,a,a-m-2,a,a-m-1)}
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(v,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(idx);geo.computeVertexNormals()
  solid(0,4.797,0,geo,'su-lourdes')
  for(let i=-8;i<=8;i++){
    const a=i*.177
    box(.154*Math.sin(a),6.313+.145*Math.cos(a),.128,.014,i%2?.118:.162,.025,peg,-a)
  }
  solid(0,6.331,.174,new T.TorusGeometry(.1,.021,5,23),0x345378)
  const cage=[[0,4.825,.565],[-.493,4.838,.511],[-.496,5.526,.385],[-.499,6.712,.266],
    [-.446,6.841,.259],[0,6.919,.25],[.449,6.841,.259],[.494,6.712,.266],
    [.488,5.526,.385],[.491,4.838,.511],[0,4.825,.565]]
  // The upright parts of the frame run straight between bent sections.
  for(const p of [cage.slice(0,2),cage.slice(1,4),cage.slice(3,8),cage.slice(7,10),cage.slice(9)])
    annaWire({solid},p,.012,star,p.length*3)
  const starPath=new T.Shape()
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5,r=i%2?.047:.115
    starPath[i?'lineTo':'moveTo'](r*Math.sin(a),r*Math.cos(a))
  }
  starPath.closePath()
  const g=new T.ExtrudeGeometry(starPath,{depth:.023,bevelEnabled:false})
  function lamp(x,y,z){
    solid(x,y,z,g,star)
    solid(x,y,z+.035,new T.SphereGeometry(.031,8,5),peg)
  }
  lamp(0,6.927,.243)
  for(const s of S){
    lamp(s*.296,6.856,.249);lamp(s*.262,4.82,.546)
    for(let i=0;i<4;i++)lamp(s*.494,5.563+i*.323,.386-i*.036)
    for(let i=0;i<3;i++)solid(s*(.109+.133*i),4.902,.511,new T.TorusGeometry(.073,.008,4,13),peg)
  }
  solid(.184,5.071,.566,new T.CylinderGeometry(.06,.054,.293,12),0x796951)
  for(const y of [4.923,5.217])solid(.184,y,.566,new T.CylinderGeometry(.079,.078,.034,12),iron)
  solid(.184,5.276,.566,new T.ConeGeometry(.091,.092,12),iron)
  annaWire({solid},[[.516,2.96,.042],[.541,5.051,.053],[.537,6.981,.036],[.332,7.184,.015]],.013,iron)
}


// Each line describes one vertical stack, starting immediately above
// the entrance. The letters identify a case, a balcony or a shutter.
// All positions follow the measured street edge, including the 5 m break.
const stacks={
  [upper]:[
    [2.21,3.824,'rrsrs',iron],[5.511,3.851,'rgrrs',umber],[9.128,3.878,'bssgs',sky],
    [13.436,3.722,'bg',moss],[17.736,3.512,'rb',yellow],[21.37,3.452,'g',mist],
    [26.307,3.281,'b',cobalt],[30.647,3.738,'rgw',slate],[34.24,3.725,'brs',bone],
    [39.542,3.689,'bbr',cobalt],[43.431,3.594,'rsb',sky],[47.33,3.42,'g',bone],[50.737,3.492,'r',iron]],
  [pieta]:[[2.221,3.718,'ggs',moss],[6.996,3.697,'rgr',cream]],
  [opposite]:[
    [2.476,3.659,'rbs',iron],[6.398,3.697,'brg',cream],[10.878,3.636,'ggs',moss],
    [15.861,3.555,'rsb',slate],[19.012,3.442,'br',bone],[23.318,3.527,'rr',iron],
    [27.454,3.817,'bbg',moss],[32.675,3.713,'gbs',indigo],[35.634,3.73,'rrs',iron]],
  [lower]:[
    [2.534,3.691,'bgrbs',cobalt],[6.799,3.663,'rsbgs',slate],[10.372,3.679,'gbrgs',jade],
    [14.793,3.71,'bbr',indigo],[19.294,3.594,'gwrs',cream],[23.592,3.645,'rrgb',moss],
    [27.697,3.614,'bbg',umber],[31.468,3.485,'gr',slate],[36.169,3.592,'rs',jade],
    [40.232,3.493,'grs',bone],[44.25,3.567,'rbs',iron]]
}
function hangingRoom(f,x,y,b,c,j){
  casework(f,x,y,b,2.47,c,b>2.39?5:4,j===1,false)
  // The last square of the apron and its mouldings are conspicuous
  // in the steep view towards the infirmary. Fit them to both returns.
  const d=b>2.4?.884:.792
  for(const s of S){
    for(const dy of [.123,.565])f.bar(x+s*(b/2+.022),y+dy,d/2,.044,.047,d*.711,c)
    for(const dz of [.151,d-.151])f.bar(x+s*(b/2+.023),y+.345,dz,.044,.479,.049,c)
  }
}
function houses(f,id,bays){
  for(const [i,[x,rise,levels,c]]of stacks[id].entries()){
    const y=f.grade(x),top=bays[Math.floor(x*bays.length/f.L)].roof
    const stride=Math.min(3.918,(top-y-rise+.631)/levels.length)
    for(const [j,level]of [...levels].entries()){
      const h=y+rise+j*stride
      if(level==='b')hangingRoom(f,x,h,i%2?2.315:2.588,c,j)
      if(level==='g')gallery(f,x,h,2.238+(i%3)*.153,id===pieta&&i===1?indigo:c,4,2.46,.756)
      if(level==='r'){
        const pale=id===pieta&&i===1
        sash(f,x,h+.054,1.183,2.183,pale?bone:c,j===1?'o':'')
        metal(f,x,h,1.662,pale?cream:iron,pale?.312:.648,i===3&&j===0)
      }
      if(level==='s'||level==='w')sash(f,x,h+.522,1.08,1.573,c,level==='s'?'l':'o')
    }
  }
  // Secondary lights stand between, never in front of, the ground cuts.
  for(const [x,h,b]of ({
    [upper]:[[3.812,1.204,.69],[11.071,1.006,.956],[23.804,1.485,1.06],[36.859,1.162,.922],[45.56,1.318,.827]],
    [pieta]:[[4.603,1.18,.994]],
    [opposite]:[[4.215,1.126,.774],[8.577,1.065,1.111],[13.229,1.136,.886],[21.072,1.394,.762],[30.061,1.192,.96]],
    [lower]:[[4.697,1.208,1.043],[12.744,1.25,.821],[21.376,1.124,.825],[33.629,1.256,1.069],[42.201,1.33,.838]]
  })[id])annaGrate(f,x,f.grade(x)+h,b,1.176,x<18)
  if(id===upper){
    // Hanging ironwork and the lamps over the receding line of cases.
    for(const [x,z] of [[6.934,5.444],[33.027,5.187]]){
      const y=f.grade(x)+z
      annaWire(f,[[x,y-.606,.11],[x,y-.147,.382],[x,y+.037,.905],[x,y,1.197]],.026,iron)
      f.column(x,y-.126,1.172,.034,.027,.244,iron)
      f.column(x,y-.304,1.172,.056,.244,.125,iron)
      f.ball(x,y-.402,1.172,.149,.088,.149,cream)
    }
  }
}
export function ursulaLower(w,face,id,edge,bays){
  const row=plans.get(id+'-'+edge)
  if(!row)return false
  const f=annaFrame(w,face)
  row.cuts.forEach((cut,i)=>annaDoor(f,cut,row.entries[i][4],row.entries[i][5],id===flats))
  for(let i=0;i<bays.length;){
    const start=i,top=bays[i].roof
    while(i<bays.length&&bays[i].roof===top)i++
    const a=start*f.L/bays.length,b=i*f.L/bays.length,u=(a+b)/2
    ledge(f,u,top-.123,b-a,.326)
    f.box(u,top+.179,.041,b-a,.421,.231,'stone')
    f.box(u,top+.428,.053,b-a+.035,.079,.314,'light')
    if(start>0&&id!==flats){
      const x=a+.071,base=f.grade(x)
      annaPipe(f,x,base+.137,Math.min(top,bays[start-1].roof)-base-.342)
    }
  }
  if(id===flats)tenements(f,edge,bays)
  else houses(f,id,bays)
  const pts=[]
  for(let i=0,n=Math.ceil(f.L/2.748);i<=n;i++){
    const u=f.L*i/n
    // Join both wall runs at the same clip on the bisector. Extending
    // either run to u=0 at full offset leaves a loose end in the air.
    if(id===flats&&((edge===5&&!i)||(edge===4&&i===n))){
      const side=edge===5?1:-1,y=f.grade(u)
      const bend=[[u-side*.064,y+3.159,.064],[u+side*.192,y+3.166,.306],
        [u+side*.493,y+3.187,.198],[u+side*.884,y+3.194,.194]]
      pts.push(...(side===1?bend:bend.reverse()))
      continue
    }
    pts.push([u,f.grade(u)+3.204-(i%2)*.108,.194])
  }
  annaWire(f,pts,.016,iron,pts.length*2)
  f.finish()
  return true
}
