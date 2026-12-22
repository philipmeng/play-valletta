import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaPipe,annaRail,annaWire,annaUnit} from './annaStreet.js'
import {gallery,sash,metal,ledge} from './ursulaCentral.js'
import {arc,crown,pediment} from './merchantsStone.js'
import {surface} from './storefront.js'
import {paint} from './hospitalLower.js'

// Telgħet Liesse, seen from the harbour and from the old garden. The
// regular elevations on the back street belong to the 1980s housing.
// The retaining wall, church, casemates and sloping shops are separate.
// See planning/liesse.md for the photographic and terrain references.
const church=139515342,climb=139515332,flats=342702013,battery=1329328556
const stone='stone',light='light',old='dark',iron=0x363738,ochre=0xc6a470,ink=0x242626
const pearl=0xe7dfcf,cream=0xd8cba9,blue=0x25527e,white=0xeeeae0,sky=0x4e7d9e
const walnut=0x503022,brass=0xb2985c,grey=0x929088,rust=0x775143,green=0x37554d
const red=0x862b29,ivory=0xecdaba,pi=Math.PI,S=[-1,1]
const front=q=>['le-church',1280,852,q],relief=q=>['le-relief',960,1315,q]
const view=q=>['le-hill',960,640,q],back=q=>['le-fountain',960,717,q]
const plans=new Map()
function plan(id,e,top,entries=[]){
  plans.set(id*10+e,{top,openings:entries.map(([centre,width,depth,height,c,r=0,type])=>({centre,width,depth,height,c,r,type}))})
}
const portal=10.023
plan(church,0,-26.182,[[1.347,.933,.498,2.344,iron,0,'gate'],[9.48,1.092,.486,2.334,iron,0,'gate']])
plan(church,1,-28.776)
plan(church,2,-28.776,[[2.272,.912,.526,2.472,blue],[portal,1.983,.831,4.07,walnut,0,'church'],
  [17.679,1.014,.545,2.677,white],[20.137,1.686,.609,3.228,pearl,.494,'gate'],[22.64,.963,.56,2.592,pearl]])
plan(church,5,-27.186)
// The first white hanging gallery is part of the angled church footprint.
// The stone-supported second bay and high blue arched opening begin here.
plan(climb,4,-27.117,[[1.984,1.181,.679,2.919,cream,.51],[4.172,2.054,.615,3.279,white,.682,'roller'],
  [6.732,1.039,.483,2.735,grey],[9.326,1.494,.689,3.092,cream,.524],[12.359,2.314,.643,3.16,pearl,.603,'shed'],
  [15.494,1.225,.536,2.537,ink],[18.343,1.678,.597,3.031,blue,.58],[21.814,2.267,.721,3.991,blue,1.01,'shed'],
  [25.048,1.645,.518,3.019,blue,.521],[27.992,1.299,.563,2.72,white,.381],[30.417,1.913,.552,3.223,pearl,.567,'roller'],
  [33.64,1.396,.578,2.687,grey,.449],[36.174,1.607,.694,2.971,cream,.489],[39.443,1.727,.664,2.98,pearl,.609],[41.86,1.106,.533,2.418,grey,.336]])
plan(climb,5,-27.117,[[1.384,1.409,.536,2.678,grey,.32],[4.192,1.497,.616,2.731,grey,.427],
  [6.284,1.197,.527,2.617,pearl],[8.92,1.638,.631,2.797,white,.495],[12.159,1.341,.522,2.517,grey],
  [15.905,2.097,.579,2.409,white,0,'shed'],[17.977,1.328,.58,2.447,sky,0,'shed']])
for(const e of [0,1,6,7,8])plan(climb,e,-27.117)
plan(flats,0,-19.814,[[2.733,1.57,.777,3.372,walnut]])
plan(flats,1,-19.814,[[6.885,1.372,.559,2.634,walnut,.291]])
plan(flats,2,-19.814)
plan(flats,3,-19.814,[[10.03,1.461,.584,2.711,green],[30.632,1.557,.621,2.948,walnut],[51.741,1.482,.548,2.837,green]])
plan(battery,0,-15.383,[[9.554,1.934,.91,2.873,ink,.472,'gate'],[14.538,1.851,.843,2.826,ink,.423,'gate'],
  [24.884,1.638,.87,2.798,ink,.409,'gate']])
plan(battery,1,-15.383,[[.985,1.419,.741,2.955,ink,.498,'gate']])
for(const e of [2,3,4])plan(battery,e,-15.383)
export const liesseCuts=(id,e)=>plans.get(id*10+e)?.openings
export function liesseRoofs(id,e,bays){
  const plan=plans.get(id*10+e)
  if(plan)for(const b of bays)b.roof=plan.top
}

function fill(f,x,y,d,path,t,c){
  const g=new T.ExtrudeGeometry(new T.Shape(path.map(([u,h])=>new T.Vector2(u,h))),{depth:t,bevelEnabled:false})
  f.solid(x,y,d,g,c)
}
function roundTop(f,x,y,d,b,h,r,c){
  f.box(x,y+(h-r)/2,d,b,h-r,.055,c)
  f.solid(x,y+h-r,d+.028,new T.CircleGeometry(1,22,0,pi).scale(b/2,r,1),c)
}
function vent(f,u,y,b,h,r=.48,bars=7,depth=.154){
  roundTop(f,u,y,depth-.043,b,h,r,ink)
  for(let i=0;i<bars;i++){
    const a=(i+.5)*2/bars-1,H=h-r+r*Math.sqrt(1-a*a)
    f.bar(u+a*b*.5,y+H/2,depth+.027,.021,H,.028,0x57504a)
  }
  for(const s of S)f.box(u+s*(b/2+.061),y+(h-r)/2,depth*.53,.128,h-r,depth,stone)
  arc(f,u,y+h-r,depth*.64,b,r,.11,depth,old,12)
  f.box(u,y-.048,depth*.61,b+.279,.112,depth+.082,light)
}
function entrance(f,o){
  const {centre:x,width:b,depth:d,height:h,c,r,type}=o
  if(type==='church')return
  const y=f.grade(x),z=-d+.169
  annaDoor(f,o,c,r,true)
  if(type==='gate'){
    f.box(x,y+(h-r)/2,z-.036,b-.064,h-r-.092,.049,ink)
    const n=Math.ceil(b/.132)
    for(let i=0;i<=n;i++){
      const a=i/n*2-1,H=h-r+r*Math.sqrt(1-a*a)
      f.bar(x+a*(b-.062)/2,y+H/2,z,.028,H,.038,c)
    }
    for(const a of [.27,.89])f.bar(x,y+.07+(h-r-.132)*a,z+.016,b-.024,.034,.035,c)
  }else if(type==='roller'){
    f.bar(x,y+(h-r)*.5,z-.016,b-.017,h-r-.086,.05,c)
    for(let j=.19;j<h-r;j+=.092)f.bar(x,y+j,z+.021,b-.021,.015,.029,grey)
  }else if(type==='shed'){
    for(let j=0;j<8;j++)f.bar(x+b*(j-3.5)/8,y+(h-r)/2,z,b/8-.008,h-r-.072,.043,c)
    for(const s of S)for(const t of [.34,h-r-.37])f.bar(x+s*.364*b,y+t,z+.044,.251*b,.064,.034,iron)
  }
}
function star(f,x,y,d,r,c){
  const p=[]
  for(let j=0;j<4;j++)for(const [a,b] of [[-.479,1],[0,.68],[.479,1],[.7854,.179]])
    p.push([r*b*Math.sin(j*pi/2+a),r*b*Math.cos(j*pi/2+a)])
  fill(f,x,y,d,p,.024,c)
  f.ball(x,y,d+.033,r*.154,r*.154,.022,brass)
}
function globe(f,x,y){
  for(const s of S){
    annaWire(f,[[x,y,.279],[x+s*.18,y-.058,.414],[x+s*.195,y+.099,.436]],.029,iron,5)
    f.column(x+s*.195,y+.098,.436,.076,.056,.077,iron)
    f.ball(x+s*.195,y+.218,.436,.131,.134,.131,white,10)
  }
  f.box(x,y,.206,.155,.192,.255,iron)
}
// Timber door and four eight-pointed crosses, with the two brass
// emblems on the smaller recessed panels. Depth is measured inwards.
function mainDoor(f,y){
  const u=portal,d=-.734
  f.box(u,y+2.02,d-.025,1.982,4.12,.126,walnut)
  f.box(u,y+.017,-.38,1.971,.061,.862,'paving')
  for(const a of [-1,1]){
    const x=u+a*.485
    for(const s of [-1,0,1]){
      const v=y+1.993+s*1.246
      f.bar(x,v,d+.062,.922,1.183,.064,0x321f1b)
      f.bar(x,v,d+.107,.877,1.13,.035,0x644132)
      f.bar(x,v,d+.131,.724,.967,.023,walnut)
      if(s)star(f,x,v,d+.154,.191,brass)
      else {
        f.solid(x,v,d+.151,new T.TorusGeometry(.117,.023,5,14).scale(1,1.143,1),brass)
        f.bar(x,v,d+.151,.039,.331,.035,brass,a*.34)
        f.bar(x,v+.041,d+.151,.041,.191,.046,brass,-a*.671)
      }
    }
    f.box(u+a*1.205,y+2.084,.112,.407,4.169,.221,stone)
    f.column(u+a*1.056,y+2.159,.199,.079,.079,3.85,light,10)
    f.box(u+a*1.218,y+.197,.161,.472,.386,.351,light)
    for(const h of [3.817,4.113,4.463])f.box(u+a*1.299,y+h,.189,.53,.105,.336,light)
    const t=u+a*1.542
    annaWire(f,[[t-a*.155,y+3.44,.236],[t+a*.136,y+3.948,.24],[t,y+4.019,.241],[t,y+3.945,.241]],.057,light,9)
  }
  f.box(u,y+4.129,.139,2.688,.161,.275,light)
  ledge(f,u,y+4.836,3.709,.473)
  for(const a of S){
    annaWire(f,[[u+a*1.013,y+4.19,.276],[u+a*.636,y+4.321,.288],[u+a*.312,y+4.636,.331],[u+a*.082,y+4.534,.368]],.063,light,10)
    annaWire(f,[[u+a*1.69,y+4.87,.274],[u+a*1.358,y+5.307,.334],[u+a*.756,y+5.564,.386],[u+a*.572,y+5.349,.392],[u,y+5.12,.397]],.084,light,14)
  }
  f.ball(u,y+4.418,.284,.328,.248,.142,stone)
  roundTop(f,u,y+5.559,.274,1.467,1.457,.563,0x152028)
  for(let j=-4;j<=4;j++)f.bar(u+.149*j,y+6.026,.315,.015,.87,.028,iron)
  f.bar(u,y+6.262,.342,.047,1.36,.04,walnut)
  for(const s of S)f.box(u+s*.807,y+5.997,.214,.153,.876,.316,light)
  arc(f,u,y+6.435,.314,1.462,.564,.137,.237,light)
  arc(f,u,y+6.725,.307,1.982,.523,.119,.279,stone)
  // Close view of the 1740 relief. Bend the cut outline into a raised
  // oval and canopy instead of projecting a rectangle over the cornice.
  const b=2.832,h=3.292,g=new T.PlaneGeometry(b,h,36,38),{position:p,uv}=g.attributes
  for(let j=0;j<p.count;j++){
    const t=uv.getY(j),x=uv.getX(j)*2-1
    const narrow=Math.max(0,(t-.608)/.392),width=364-197*narrow**2-137*Math.max(0,1-t*5)**2
    const px=484+x*width
    p.setX(j,b*.5*x*width/364)
    p.setZ(j,.063+.087*(1-x*x)+.171*Math.exp(-((x*x/.141)+(t-.355)**2/.036))+.181*t**4)
    uv.setXY(j,px/960,1-(1124-t*859)/1315)
  }
  g.computeVertexNormals()
  f.solid(u,y+7.178+h/2,.393,g,'le-relief')
  surface(f,relief([303,2,679,2,679,257,303,257]),u,y+10.538,.459,1.59,1.071,
    (a,b)=>.152*Math.sin(pi*a)*Math.sin(pi*b))
  for(const i of [-5.143,-2.37,2.37,5.143])globe(f,u+i,y+3.556)
  f.box(u+2.453,y+1.991,.178,1.078,1.069,.145,0x584833)
  surface(f,front([622,708,646,706,646,735,622,737]),u+2.453,y+1.534,.262,.979,.916)
}

export function liesse(w,face,id,e,bays,piece){
  const p=plans.get(id*10+e)
  if(!p)return false
  const f=annaFrame(w,face)
  for(const o of p.openings)entrance(f,o)
  if(id===church){
    if(e===2)chapel(f)
    else if(e===0)garden(f)
    else rear(f,e,p.top)
  }else if(id===climb)ramp(f,e,p.top)
  else if(id===flats)apartments(f,e,p.top)
  else casemates(f,e,p.top)
  f.finish()
  return true
}

function turned(f,x,y,d,profile,m,segments=24){
  f.solid(x,y,d,new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(a,b)),segments),m)
}
// The dome is polygonal in plan. Each rising joint follows the shoulder,
// including the two sharp changes of slope below the taper to the lantern.
function drum(f,y){
  const x=portal-.441,d=-5.927
  const shell=[[5.627,0],[5.577,.349],[5.351,.974],[5.28,1.063],[5.185,1.096],
    [5.081,1.173],[4.942,1.487],[4.831,1.546],[4.681,1.591],[4.223,1.753],
    [3.702,2.038],[3.093,2.466],[2.307,2.878],[1.459,3.152],[1.003,3.312],[0,3.31]]
  f.column(x,y-.752,d,5.557,5.63,1.724,old,12)
  for(const [v,r,h,c]of [[-1.17,5.77,.166,stone],[-.304,5.776,.178,old],[-.135,5.835,.186,light]])
    f.column(x,y+v,d,r,r,h,c,12)
  turned(f,x,y,d,shell,red,12)
  function ribs(profile,k,t,mat){
    for(let j=0;j<12;j++){
      const a=j*pi/6,P=[],ix=[]
      for(const [r,h]of profile){
        const u=r*Math.sin(a),v=r*Math.cos(a),b=r*k+.039
        for(const [offset,s] of [[-b,-.083],[-b,t],[b,t],[b,-.083]])
          P.push(u+s*Math.sin(a)+offset*Math.cos(a),h,v+s*Math.cos(a)-offset*Math.sin(a))
        if(P.length>12){
          const base=P.length/3-8
          for(let m=0;m<3;m++)ix.push(base+m,base+m+1,base+m+5,base+m+5,base+m+4,base+m)
        }
      }
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(P,3))
      g.setIndex(ix);g.computeVertexNormals()
      f.solid(x,y,d,g,mat)
    }
  }
  ribs(shell.slice(0,-1),.057,.109,ivory)
  for(const [a,b,v,h,c]of [[1.456,1.599,3.294,.191,light],[1.28,1.26,4.408,2.183,0x596068],
    [1.331,1.341,5.574,.413,red],[1.432,1.343,5.828,.184,light],[1.493,1.467,5.952,.118,stone],
    [1.337,1.395,6.089,.173,light]])f.column(x,y+v,d,a,b,h,c,12)
  for(let j=0;j<12;j++){
    const a=j*pi/6,U=x+1.306*Math.sin(a),D=d+1.306*Math.cos(a)
    f.column(U,y+4.585,D,.097,.118,2.371,light,8)
    for(const v of [3.452,5.323,5.739])f.column(U,y+v,D,.163,.146,.151,light,8)
    if(!(j%2))annaWire(f,[[U,y+4.19,D],[U+.266*Math.sin(a),y+4.022,D+.266*Math.cos(a)],
      [U+.306*Math.sin(a),y+3.571,D+.306*Math.cos(a)],[U+.602*Math.sin(a),y+3.177,D+.602*Math.cos(a)]],.149,ivory)
  }
  const cap=[[1.349,6.155],[1.293,6.392],[1.156,6.582],[.821,6.882],[.506,7.037],[.186,7.146],[0,7.151]]
  turned(f,x,y,d,cap,red,12);ribs(cap.slice(0,-1),.019,.038,white)
  f.column(x,y+7.293,d,.155,.256,.316,light,10)
  f.ball(x,y+7.663,d,.278,.285,.278,ivory,10)
  f.column(x,y+8.292,d,.024,.028,.842,iron)
  for(let j=0;j<4;j++)f.bar(x,y+8.641,d,.045,.763,.049,iron,j*pi/4)
}
function belfry(f,y){
  const x=portal+4.944,d=-2.013
  f.box(x,y-.446,d,3.233,1.498,3.169,stone)
  for(const [v,b,t,m]of [[.163,3.412,.145,light],[.34,3.28,.206,stone],[3.191,3.164,.735,stone],
    [3.621,3.303,.179,light],[3.845,3.488,.301,stone],[4.054,3.654,.164,light]])
    f.box(x,y+v,d,b,t,b,m)
  // Four open arches with a single bell and yoke visible through them.
  for(const side of S)for(const end of S){
    const u=x+side*1.192,v=d+end*1.192
    f.box(u,y+1.721,v,.794,2.84,.794,stone)
    for(const h of [.494,2.372,2.551,3.069])f.box(u,y+h,v,.879,.129,.879,light)
    f.box(u+side*.378,y+1.483,v,.121,1.817,.579,light)
    f.box(u,y+1.483,v+end*.378,.579,1.817,.121,light)
    for(let j=0;j<2;j++){
      const profile={solid:(u,v,z,g,m)=>f.solid(x+side*(j?z:0),v,d+side*(j?0:z),g.rotateY(j*pi/2),m)}
      if(end>0){
        arc(profile,0,y+2.235,1.278,1.604,.683,.224,.809,stone,14)
        arc(profile,0,y+2.235,1.635,1.562,.653,.121,.189,light,14)
      }
    }
  }
  f.box(x,y+2.495,d,2.153,.204,.258,walnut)
  turned(f,x,y+.797,d,[[.471,.061],[.61,0],[.61,.079],[.461,.182],[.371,.484],[.286,.799],[.249,.944],[0,1.038]],0x344239)
  f.column(x,y+2.122,d,.055,.069,.794,iron)
  f.ball(x,y+.89,d,.136,.192,.136,iron)
  const top=[[1.386,4.097],[1.49,4.294],[1.424,4.611],[1.186,4.987],[.939,5.151],
    [.766,5.388],[.619,5.769],[.553,6.141],[.73,6.206],[.762,6.337],[.408,6.497],
    [.302,6.822],[.221,6.941],[.219,7.121],[0,7.254]]
  turned(f,x,y,d,top,stone,12)
  for(let j=0;j<8;j++){
    const a=j*pi/4
    annaWire(f,top.slice(0,9).map(([r,h])=>[x+Math.cos(a)*r,y+h,d+Math.sin(a)*r]),.078,light,11)
  }
  f.ball(x,y+7.362,d,.222,.287,.222,old,10)
}
function order(f,x,y,b,d){
  const z=d*.468
  f.box(x,y+4.201,z,b,8.37,d,stone)
  for(const [v,k,t,r] of [[.421,1.17,1.403,1.07],[1.222,1.311,.202,1.243],
    [1.363,1.16,.09,1.17],[7.657,1.089,.133,1.114],[8.241,1.275,.193,1.175],[8.429,1.32,.124,1.324]])
    f.box(x,y+v,z*r,b*k,t,d*r,light)
  for(const s of S){
    f.solid(x+s*b*.413,y+8.084,d+.018,new T.TorusGeometry(b*.177,.041,5,12),light)
    f.ball(x+s*b*.413,y+8.084,d+.045,.054,.054,.046,ochre)
  }
  for(let j=-2;j<=2;j++)f.bar(x+j*b*.177,y+7.922,d+.021,b*.117,.38-.042*Math.abs(j),.069,cream,-j*.156)
}
function chapel(f){
  const u=portal,y=f.grade(u)
  for(const s of S){
    const x=u+s*3.986
    f.box(x,y+.407,.077,5.56,1.467,.146,light)
    f.box(x,y+1.173,.09,5.66,.155,.182,stone)
    for(const [offset,b,d]of [[6.206,.695,.223],[3.968,.422,.231],[3.46,.717,.308],[1.931,.317,.231]])order(f,u+s*offset,y,b,d)
    for(const k of [-.814,.814])f.box(u+s*(5.109+k),y+5.214,.055,.068,4.832,.081,light)
    for(const v of [2.804,5.086,7.623])f.box(u+s*5.109,y+v,.055,1.685,.081,.082,light)
    f.box(u+s*4.341,y+8.71,.095,4.824,.877,.21,stone)
    crown(f,u+4.336*s-2.348,u+4.336*s+2.348,y+9.564,.445)
    crown(f,x-.587,x+.587,y+9.645,.622)
    // Curved, broken pediments lead up to the narrower upper order.
    const path=[[0,0],[1.722,0],[1.562,.401],[1.183,.813],[.628,1.058],[0,1.195]]
    fill(f,u+s*2.983,y+9.632,.087,path.map(([a,h])=>[a*s,h]),.194,stone)
    for(const h of [.019,-.223])annaWire(f,path.slice(1).map(([a,t])=>[u+s*(a+2.983),y+9.639+h+t,.369]),.096,light,12)
    for(const a of [1.354,3.207]){
      f.box(u+s*a,y+10.864,.078,.369,2.806,.201,stone)
      f.box(u+s*a,y+12.136,.113,.512,.205,.279,light)
      crown(f,u+s*a-.357,u+s*a+.357,y+12.629,.364)
    }
    f.box(u+s*1.822,y+9.322,.226,.741,.245,.397,light)
  }
  annaGrate(f,u-5.105,y+.125,.928,.471)
  f.box(u,y+8.627,.083,4.116,1.581,.208,stone)
  arc(f,u,y+9.298,.191,3.81,.629,.207,.343,stone)
  arc(f,u,y+9.384,.251,3.544,.59,.104,.321,light)
  f.box(u,y+11.513,-.456,6.466,1.886,1.058,stone)
  crown(f,u-3.353,u+3.353,y+12.501,.341)
  fill(f,u,y+12.396,-.792,[[-1.838,0],[0,1.337],[1.838,0]],.913,stone)
  pediment(f,u,y+12.443,3.722,1.402,true,.263)
  arc(f,u,y+12.445,.227,2.396,.441,.069,.119,light)
  f.box(u,y+13.805,-.228,.773,.463,.781,stone)
  f.bar(u,y+14.641,-.225,.061,1.489,.061,iron)
  f.bar(u,y+14.851,-.224,.845,.069,.061,iron)
  for(const x of [-.414,0,.414])f.ball(u+x,y+(x?14.851:15.38),-.224,.065,.063,.063,brass)
  mainDoor(f,y)
  drum(f,y+11.226)
  belfry(f,y+11.242)
  // The blue house on the downhill side and the ivory bay uphill.
  for(const [l,r]of [[0,1.771],[2.775,3.367]])f.box((l+r)/2,-38.975,.034,r-l,3.176,.065,pearl)
  sash(f,.926,-39.433,.917,1.446,blue)
  gallery(f,1.634,-37.041,2.952,blue,5,2.583,.806)
  sash(f,1.641,-33.873,1.186,2.007,blue)
  metal(f,1.64,-33.894,2.023,pearl,.485)
  ledge(f,1.685,-31.225,2.857,.26)
  crown(f,0,3.333,-29.631)
  annaPipe(f,.194,-40.384,10.232,grey)
  crown(f,16.674,f.L,-29.534,.425)
  for(const x of [17.692,20.137,22.64]){
    if(x<21)sash(f,x,-35.973,1.019,1.461,pearl)
    else sash(f,x,-35.712,1.047,1.926,blue)
    if(x!==20.137)sash(f,x,-33.074,.981,1.949,white)
  }
  gallery(f,20.137,-33.574,2.479,0xd9caad,4,2.489,.847)
  metal(f,22.635,-33.113,1.962,iron,.687,true)
  annaPipe(f,16.888,-39.67,9.669,iron)
  annaWire(f,[[16.804,-30.199,.361],[19.901,-30.586,.252],[22.897,-30.49,.339],[23.833,-30.172,.34]],.026,iron)
}

// Raised court west of the church. Recede from the fluted end piers to
// the shield, keeping the two service openings independent at either end.
function garden(f){
  const x=f.L/2,y=-32.479
  crown(f,0,f.L,y+5.785,.225)
  for(const s of S){
    const centre=x+s*4.137
    const gravel=s<0?back([96,277,180,277,180,316,98,317]):back([764,292,841,294,840,331,764,328])
    surface(f,gravel,centre,y+4.149,.096,1.243,.673)
    for(const v of [3.999,4.919])ledge(f,centre,y+v,1.525,.216)
    for(const p of [-.79,.79]){
      f.box(centre+p,y+2.555,.089,.278,5.499,.153,stone)
      f.box(centre+p,y+5.117,.138,.397,.157,.244,light)
    }
    const door=s<0?1.347:9.48
    const spring=f.grade(door)+2.356
    arc(f,door,spring,.153,1.084,.587,.188,.183,light,14)
    for(const [u,b,d]of [[2.837,.297,.283],[2.343,.417,.358],[.797,.231,.173]]){
      const a=x+s*u
      f.box(a,y+2.576,d/2,b,5.383,d,stone)
      for(const [v,h,k]of [[.506,1.274,1.12],[1.144,.123,1.29],[1.307,.214,1.131],
        [4.963,.078,1.141],[5.096,.188,1.294],[5.274,.132,1.404],[5.398,.101,1.542]]){
        f.box(a,y+v,d*k*.442,b*k,h,d*k,light)
      }
      crown(f,a-b*.977,a+b*.977,y+5.916,d+.216)
    }
    const c=x+s*1.548
    roundTop(f,c,y+1.298,.045,1.217,3.32,.612,old)
    arc(f,c,y+3.994,.139,1.217,.631,.104,.203,stone)
    for(const p of [-.615,.615])f.box(c+p,y+2.649,.128,.103,2.711,.181,light)
    const u=x+s*2.598
    for(const [h,b]of [[5.427,.167],[5.681,.223],[5.83,.194]])f.box(u,y+h,.266,1.301,b,.517,light)
    annaWire(f,[[u,y+5.965,.407],[x+s*1.907,y+5.819,.337],[x+s*1.604,y+5.695,.206],
      [x+s*1.213,y+5.631,.159],[x+s*.842,y+5.882,.185],[x+s*.981,y+5.964,.216]],.075,light,11)
    for(let j=-2;j<=2;j++)f.bar(x+s*(1.922+j*.067),y+6.036,.241,.068,.493,.107,cream,-s*j*.229)
    f.ball(u,y+5.981,.272,.106,.128,.115,light)
  }
  arc(f,x,y+3.998,.088,1.374,.441,.13,.122,old)
  for(const [h,t,d] of [[.469,1.617,.159],[1.134,.154,.241],[1.241,.079,.311]])f.box(x,y+h,d/2,5.959,t,d,h<1?old:light)
  ledge(f,x,y+5.408,1.719,.257)
  surface(f,back([437,241,511,240,510,316,435,315]),x,y+4.34,.222,1.24,1.291,
    (a,b)=>.147*Math.sin(a*pi)*Math.sin(b*pi))
  for(const s of S)annaWire(f,[[x+s*1.077,y+5.432,.217],[x+s*.622,y+5.543,.266],
    [x+s*.238,y+5.917,.253],[x,y+6.128,.197]],.071,light)
  f.ball(x,y+6.104,.133,.208,.166,.137,stone)
}
function rear(f,e,top){
  const L=f.L
  ledge(f,L/2,top-.138,L,.246)
  f.box(L/2,top-.642,.061,L,.728,.127,old)
  if(e===1){
    ledge(f,L/2,-32.343,L,.319)
    for(const x of [1.721,4.192,7.359])annaGrate(f,x,-31.074,.715,.436)
    for(const u of [6.767,11.974])annaPipe(f,u,f.grade(u)+.065,top-f.grade(u)-.204,grey)
    for(const h of [0,.086])annaWire(f,[[.015,-30.636+h,.209],[4,-30.881+h,.24],[9.84,-31.032+h,.197],
      [10.784,-32.733+h,.205],[L,-32.903+h,.184]],.019,iron)
    f.box(12.449,-38.972,.072,1.654,2.141,.083,grey)
    for(const j of [-1,0,1])f.bar(12.449+j*.774,-38.939,.129,.037,2.107,.025,iron)
  }else{
    for(const x of [1.552,8.531,16.093])annaGrate(f,x,top-1.989,.746,.492)
    annaWire(f,[[0,top-1.086,.222],[8,top-1.348,.189],[15,top-1.493,.22],[L,top-1.263,.197]],.025,iron)
  }
}
function corbels(f,x,y,width,n,d=.71){
  for(let j=0;j<n;j++){
    const a=x+width*(j/(n-1)-.5)
    for(const [h,r,b] of [[-.168,.923,.281],[-.337,.736,.224],[-.499,.483,.214],[-.664,.288,.211]])
      f.box(a,y+h,r*d*.5,b,.182,r*d,light)
  }
}
function ramp(f,e,top){
  const L=f.L
  ledge(f,L/2,top-.476,L,.309)
  f.box(L/2,top-.192,.075,L,.412,.162,stone)
  if(e===4||e===5){
    for(const v of [.881,.969])annaWire(f,Array.from({length:8},(_,j)=>[j*L/7,top-v+Math.cos(j*2)*.166,.251]),.025,iron,18)
  }
  if(e===4){
    for(const x of [.842,7.682,16.788,26.606,35.019,40.808])annaPipe(f,x,f.grade(x)+.007,top-f.grade(x)-.905,x<8?rust:iron)
    // The crest over the break between the two white gallariji.
    surface(f,front([806,451,847,460,848,532,806,521]),.631,top-2.378,.209,1.037,1.843,
      (s,t)=>.166*Math.sin(s*pi)*Math.sin(t*pi))
    for(const [x,b]of [[1.99,1.017],[4.172,1.11],[6.738,1.017]])sash(f,x,-32.239,b,2.214,white)
    sash(f,4.172,-35.796,1.103,1.989,ink)
    metal(f,4.172,-35.837,2.203,iron,.651,true)
    gallery(f,4.172,-32.364,2.472,white,4,2.38,.924)
    sash(f,12.36,-34.971,1.212,2.017,grey)
    sash(f,12.36,-31.999,1.32,2.317,ink)
    corbels(f,12.36,-32.068,1.822,3,.792)
    for(const [u,v]of [[9.369,-33.517],[15.627,-33.486],[16.204,-30.587],[25.096,-32.845],[28.082,-32.173],
      [33.735,-31.452],[36.231,-31.278],[39.52,-30.861],[41.925,-31.278]])annaGrate(f,u,v,.804,.414)
    for(const [x,y,b,h]of [[18.332,-33.461,1.141,1.857],[18.332,-31.13,1.223,2.483],
      [21.813,-31.13,1.229,2.519],[30.397,-32.334,1.174,2.031],[30.397,-29.854,1.109,1.746],
      [36.182,-30.654,1.117,2.19],[39.465,-30.494,1.191,2.106]])sash(f,x,y,b,h,x<23?blue:pearl)
    roundTop(f,21.814,-32.714,.173,1.706,1.066,.815,blue)
    for(let j=-3;j<=3;j++)f.bar(21.814+.233*j,-32.441,.221,.022,.482,.028,ink)
    arc(f,21.814,-32.453,.216,1.719,.827,.114,.159,stone)
    metal(f,30.419,-29.933,2.307,iron,.839)
    corbels(f,30.419,-29.933,1.921,3)
    metal(f,36.16,-30.66,1.63,cream,.381)
    for(const x of [7.19,23.794,32.386])annaUnit(f,x,top-(x>31?3.186:5.344))
  }else if(e===5){
    for(const [x,y,b,h,c] of [[1.399,-31.319,1.027,2.423,pearl],[4.152,-31.217,1.026,2.223,grey],
      [6.946,-30.919,1.184,2.137,pearl],[10.491,-30.919,1.144,2.118,pearl],
      [15.86,-29.913,1.127,1.912,pearl],[18.331,-29.119,.641,1.133,sky]])sash(f,x,y,b,h,c)
    for(const [x,v]of [[1.558,-29.021],[3.886,-28.911],[7.236,-28.374],[12.24,-29.754]])annaGrate(f,x,v,1.041,.41)
    annaRail(f,8.674,-30.855,5.668,iron,.841)
    corbels(f,8.674,-30.855,5.228,5,.821)
    metal(f,15.86,-29.902,1.721,grey,.495)
    for(const x of [2.594,13.974,19.388])annaPipe(f,x,f.grade(x),top-f.grade(x)-.785,iron)
    // The final blue double door, at the tip visible from Victoria Gate.
    surface(f,view([450,539,480,546,480,605,450,596]),17.977,f.grade(17.977)+.108,-.379,1.225,2.272)
    f.bar(17.977,f.grade(17.977)+1.244,-.369,.027,2.261,.028,blue)
    f.bar(17.977,-29.461,.179,.568,.158,.376,iron,0,-.467)
    for(const u of [7.986,12.926,16.991])f.bar(u,top-1.124,.341,.309,.106,.516,grey)
    annaWire(f,[[.059,top-.749,.343],[4,top-1.627,.495],[7.201,top-1.879,.652],[13.135,top-1.593,.279],[19.57,top-1.062,.252]],.014,ink,13)
  }else if(e===1){
    for(const u of [3.748,9.877,17.137,23.327,32.021,44.747,53.973])annaGrate(f,u,top-2.356,.727,.539)
    for(const u of [4.918,16.203,37.42,50.162])annaPipe(f,u,f.grade(u),top-f.grade(u)-.422)
    for(const u of [14.334,25.177,33.382,39.394,43.878])f.column(u,top+.316,-1.537,.073,.109,.651,iron)
    const a=3.027
    f.box(a,top+.726,-1.517,2.38,1.493,1.512,stone)
    f.box(a,top+1.549,-1.517,2.554,.173,1.624,old)
  }else if(e===6){
    annaPipe(f,1.113,f.grade(1.113),top-f.grade(1.113)-.564,rust)
    f.box(.362,-29.927,.093,.421,.379,.136,pearl)
    for(const h of [-29.845,-29.932,-30.019])f.bar(.362,h,.177,.342,.033,.038,grey)
  }else if(e===7){
    annaGrate(f,4.72,-29.697,1.106,.713)
    annaPipe(f,6.509,-31.471,3.716,rust)
  }
}

function flatsLight(f,x,y,b,h,c=walnut){
  f.box(x,y+h/2,.048,b+.118,h+.161,.079,c)
  f.bar(x,y+h/2,.096,b,h,.035,0x24292c)
  for(const s of S){
    f.bar(x+s*(b+.168)/2,y+h/2,.083,.177,h+.311,.145,0xe4c999)
    f.bar(x,y+h/2+s*(h+.122)/2,.089,b+.319,.123,.154,0xe4c999)
    f.bar(x+s*b*.23,y+h/2,.107,b*.399,h-.136,.027,s>0?0x394041:0x515555)
  }
  f.bar(x,y+h*.509,.14,.041,h,.037,c)
  f.box(x,y-.093,.105,b+.451,.096,.217,light)
}
function apartments(f,e,top){
  const l=f.L
  crown(f,.034,l-.034,top,.393)
  for(const x of [.381,l-.381]){
    const g=f.grade(x)
    for(let v=top-.631;v>g-.047;v-=.337)f.box(x,v,.092,.719,.321,.165,stone)
  }
  if(e===2)return
  if(e===0){
    for(const x of [1.279,4.386,8.322,12.271,16.196]){
      for(const y of [top-3.421,top-7.057])flatsLight(f,x,y,x<3?1.012:1.438,1.721)
      if(x>7){
        const g=f.grade(x)
        arc(f,x,g+2.128,.084,2.823,1.317,.12,.131,stone)
        for(const s of S)f.box(x+s*1.465,g+1.072,.087,.126,2.157,.139,stone)
        annaGrate(f,x,g+.768,.922,1.157)
      }
    }
    for(const u of [5.939,13.822])annaPipe(f,u,f.grade(u),top-f.grade(u)-.328,rust)
    ledge(f,2.733,f.grade(2.733)+3.724,2.521,.37)
    annaUnit(f,4.379,-28.45)
    annaWire(f,[[0,-25.224,.186],[3.777,-25.388,.314],[12,-25.319,.199],[l,-25.276,.223]],.023,iron)
    return
  }
  const main=e===1
  // A continuous narrow stone rib separates each pair of windows on
  // the garden elevation. The flat end facing the fountain has quoins.
  const spacing=main?(l-1.37)/19:(l-1.36)/19
  for(let i=0;i<19;i++){
    const u=.678+spacing*(i+.5),g=f.grade(u),stair=main?i%5===1:i%6===2
    const h=main?1.835:1.601
    if(main||stair){
      const x=u-.461*spacing
      f.box(x,(top+g)/2,.067,.294,top-g,.148,stone)
      f.box(x,top-.544,.124,.567,.272,.23,light)
    }
    const sill=top-3.413,b=main?1.07:1.193
    if(stair){
      roundTop(f,u,sill,.093,b+.063,h,.49,ink)
      arc(f,u,sill+h-.485,.109,b+.088,.477,.14,.189,light)
      for(let k=-3;k<=3;k++)f.bar(u+k*.139,sill+.376,.169,.023,.774,.032,iron)
      f.bar(u,sill+.795,.162,b+.118,.046,.035,iron)
      f.box(u,sill-.096,.114,b+.413,.123,.243,light)
    }else flatsLight(f,u,sill,b,h,i%5===0?grey:walnut)
    flatsLight(f,u,top-6.734,b,1.631,i%4===0?green:walnut)
    if(main?i!==1&&i!==2:![2,8,14].includes(i)){
      if(main&&u>8&&u<24){
        arc(f,u,g+1.862,.071,2.172,1.007,.102,.148,stone)
        for(const s of S)f.box(u+s*1.136,g+.932,.06,.104,1.88,.129,stone)
        annaGrate(f,u,g+.718,1.014,1.263)
      }else if(g<top-10.593)flatsLight(f,u,g+1.107,1.103,1.277)
    }
    if(i%6===5)annaPipe(f,u+.378*spacing,g,top-g-.364)
    if(i%7===2){
      f.column(u,top+.489,-2.822,.527,.531,.993,0x424445,12)
      f.column(u,top+1.008,-2.822,.452,.55,.122,grey,12)
    }
  }
  if(!main)for(const x of [10.03,30.632,51.741]){
    const v=f.grade(x)+3.197
    ledge(f,x,v,2.466,.473)
    f.box(x-.974,v-.94,.167,.183,.252,.108,grey)
  }
}
function casemates(f,e,top){
  const L=f.L
  for(const [h,t,d,c]of [[-.628,1.287,.054,old],[-1.318,.171,.172,stone],[-1.449,.145,.299,light],
    [-1.564,.093,.182,stone],[.021,.122,.171,light]])f.box(L/2,top+h,d/2,L,t,d,c)
  if(e===2)return
  if(e>=3){
    const xs=e===3?[19.347,25.214,31.612,37.833]:[2.33,7.29]
    for(const u of xs){
      if(f.grade(u)<-23.252)vent(f,u,-22.973,1.023,1.496,.326,7,.089)
      if(f.grade(u)<-29.343)annaGrate(f,u,-28.171,.911,1.327)
    }
    return
  }
  const xs=!e?[4.471,9.554,14.538,19.611,24.884]:[.985,6.731]
  for(const [i,x] of xs.entries()){
    const y=-23.664,b=1.781
    // Daylight at the far side of the embrasure and a low iron rail.
    roundTop(f,x,y,.053,b,2.35,.503,ink)
    roundTop(f,x+.098,y,.098,b-.319,2.097,.519,i%3===2?0x6a6051:0x988668)
    for(let k=-5;k<=5;k++)f.bar(x+.153*k,y+.481,.154,.024,.975,.026,iron)
    f.bar(x,y+.988,.151,b,.034,.035,iron)
    f.box(x,y-.092,.088,b+.104,.119,.143,old)
    for(const v of [1.086,3.806,5.35])f.bar(x,y+(v===1.086?-v:v),.048,.254,.184,.041,0x423b31)
    for(const s of S){
      const u=x+s*1.987
      if(u<.321||u>L-.245)continue
      f.bar(u,y-6.211,.053,.107,1.056,.042,0x40382c)
      f.bar(u,y-3.611,.043,.171,.137,.042,iron)
    }
    if(!e&&(i===0||i===3))vent(f,x,-31.985,1.696,2.814,.471,11,.132)
    if(e===1&&i===1)annaGrate(f,x-1.279,-29.979,1.424,1.891)
  }
  if(e===1)return
  annaWire(f,[[0,-27.318,.142],[8.672,-27.663,.156],[17.631,-27.129,.161],[L,-27.367,.149]],.025,iron)
  for(const u of [7.106,21.667]){
    f.box(u,-27.583,.123,.131,.447,.251,iron)
    f.bar(u,-27.312,.695,.059,.064,1.219,grey,0,-.385)
    f.bar(u,-27.123,1.392,.247,.105,.582,pearl)
  }
  const u=9.554,y=f.grade(u)
  f.ball(u,y+3.104,.151,.128,.117,.118,pearl)
  const sign=paint(272,295,'Lascaris office signs',c=>{
    c.fillStyle='#edece4';c.fillRect(0,0,272,295)
    c.fillStyle='#434268';c.fillRect(17,16,238,102)
    c.fillStyle='white';c.font='bold 85px Georgia';c.fillText('N S O',136,69)
    c.fillStyle='#36363b';c.fillRect(0,147,272,5)
    c.font='37px sans-serif';c.fillText('Commerce',136,199);c.fillText('Department',136,248)
  })
  f.solid(u+1.456,y+1.967,.102,new T.PlaneGeometry(.678,.723),sign)
}
