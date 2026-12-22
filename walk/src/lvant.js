import * as T from 'three'
import {annaFrame,annaDoor,annaPipe,annaGrate,annaWire} from './annaStreet.js'
import {sash,metal,ledge,gallery,pots} from './ursulaCentral.js'
import {casework} from './barriera.js'
import {surface,glass} from './storefront.js'
import {apsDoors,apsFront} from './paulAps.js'
import {memeDoors,memeFront} from './paulMeme.js'
import {arc,pediment,crown} from './merchantsStone.js'
import {flight} from './bakeryFlights.js'

// Facing the harbour the west frontage is on the right. The 25 cm
// offset between the two block lines matters on the St Ursula landing.
const west=342702011,east=261427489,footW=1224770017,footE=261427492
const market=261427488,house79=1224770001,house82=1224770002,corner=1224770003
const S=[-1,1],ink=0x212526,navy=0x293a50,bright=0x396da2,leaf=0x2e5147,sage=0x768675
const pine=0x213931,ox=0x713535,oak=0x704729,ash=0x5c6465,ivory=0xe5deca,brass=0xae9460
const stone='stone',pale='light',worn='dark'
const plans=new Map()
function row(id,e,roof,openings){
  const doors=openings.map(([centre,width,depth,height,c,r=0,name])=>({centre,width,depth,height,c,r,name}))
  plans.set(id*100+e,{roof,doors})
}
// St Paul Street. Plot boundaries for 275–257 transferred from the detailed
// house rings inside 342702011. The double width doorway is on Paulos's
// right when standing on the pavement, not a second hotel entrance.
row(west,3,[8.34,8.34,8.34,8.34,8.19,8.19,8.19,7.61,7.61,6.53,10.33,10.33,10.33,10.33,10.53,10.53,10.53,10.53,10.13,10.13],[
  [2.25,1.47,.65,2.973,leaf,.42],[5.04,1.22,.47,2.61,navy],[10.3,1.688,.67,2.93,ox],
  [14.054,1.64,.713,3.17,leaf,.52],[18.13,1.393,.625,2.731,ash],[22.66,1.246,.482,2.702,oak],
  [27.74,1.682,.62,2.817,pine],[30.072,1.322,.506,2.68,ox],[34.557,1.392,.599,2.953,navy],
  [39.188,1.254,.58,2.634,oak,.38],[42.35,1.645,.75,3.01,leaf],...apsDoors,
  [60.54,2.276,1.934,3.491,ox,.617,'gifen'],...memeDoors])
row(east,2,[9.38,9.38,10.37,12.68,12.68,12.68,14.19,14.19,9.14,10.63,12.417,12.417,12.417,12.417,12.417,9.57,13.52,13.52,13.52],[
  [2.041,1.427,.524,2.99,pine],[5.8,1.071,.461,2.76,ox],[8.177,1.711,.9,3.22,ash,.45,'coffee'],
  [10.79,1.94,1.569,3.19,ash,.457,'snug'],[13.53,1.41,1.862,3.371,navy,0,'paulos'],
  [16.409,1.866,.74,3.184,pine,0,'carriage'],[19.014,1.739,1.144,3.015,ink,.437,'beati'],
  [22.346,1.283,.643,2.981,oak],[25.076,1.305,.531,2.748,leaf,.44],[29.849,1.519,.617,3.105,navy],
  [32.43,1.354,.49,2.67,ash],[36.476,2.162,.797,3.142,leaf,.612],[41.62,1.32,.51,2.851,oak],
  [47.289,1.54,.546,2.883,pine],[51.052,1.42,.578,3.03,navy,.417],[56.529,1.647,.613,2.86,oak],
  [60.181,1.221,.724,2.935,sage],[64.85,1.283,.617,2.716,ox],[69.416,1.686,.5,2.966,leaf,.568],
  [73.17,1.812,.57,3.199,navy],[76.064,1.27,.461,2.644,ox]])
row(market,0,null,[
  [1.863,1.408,.51,2.889,oak,.438],[5.358,1.35,.61,2.792,pine],[9.591,1.738,.87,3.131,ox,.721],
  [12.861,1.469,.626,3.18,ivory,.61],[16.13,1.712,.698,3.04,bright,.347,'left'],
  [19.27,1.692,2.776,3.266,bright,0,'paolina'],[22.41,1.731,.458,3.096,bright,.341,'right'],
  [24.775,1.12,.44,2.63,bright],[26.93,1.27,.46,2.691,leaf],[30.62,1.382,.572,2.839,navy],
  [34.001,1.471,.543,2.818,oak,.47]])
// Old Theatre Street above and below the St Ursula crossing. Roof heights
// are absolute to preserve level eaves over the steeply raked pavement.
row(west,2,[.21,.21,2.14,2.14,3.24,3.24,3.24,5.06,8.19,8.19,8.34,8.34],[
  [2.82,1.499,.684,2.92,navy],[8.086,1.25,.528,2.65,leaf,.51],[14.92,1.34,.516,2.77,ox],
  [18.921,1.371,.742,3.014,ash],[24.56,1.314,.621,2.579,leaf],[30.812,1.468,.714,2.93,oak,.58],
  [35.666,1.453,.628,2.706,navy],[40.647,1.219,.521,2.697,pine],[45.758,1.596,.715,2.977,ox,.42]])
row(east,3,[13.52,13.52,10.55,10.55,10.55,4.046,4.046,4.046,4.046,-.312,-.312],[
  [2.819,1.354,.478,2.91,leaf],[7.263,1.14,.465,2.667,ash],[13.51,1.628,.612,2.94,navy,.54],
  [17.818,1.324,.494,2.79,ox],[24.275,1.455,.58,2.792,oak],[28.956,1.432,.482,2.704,pine],
  [34.122,1.523,.58,2.876,leaf,.41],[39.83,1.267,.561,2.713,oak],[43.228,1.473,.682,2.96,navy]])
row(footW,1,[-5.42,-5.42,-9.123,-9.123,-.17,-.17,-.17],[
  [2.453,1.492,.57,2.806,leaf],[7.32,1.533,.578,2.707,ash,.59],
  [15.396,1.152,.41,2.529,oak],[20.34,1.38,.65,3.179,navy,.657],[25.14,1.291,.491,2.71,ox]])
row(footE,3,[-6.42,-6.42,-6.42,-4.831,-4.831,-5.78,-5.78],[
  [3.331,1.387,.52,2.751,ox],[10.045,1.284,.455,2.69,oak],[14.81,1.383,.68,2.777,pine,.53],
  [21.08,1.46,.551,2.767,ash],[26.347,1.539,.71,2.911,navy]])
row(footW,0,[-10.76,-10.76,-12.585,-14.63,-14.63,-6.714,-6.714,-11.271,-5.42,-5.42,-5.42],[
  [2.451,1.581,.527,2.946,leaf,.664],[6.723,1.273,.458,2.617,oak],[10.297,1.584,.66,2.751,ox],
  [15.453,2.17,.54,2.914,ash,.515],[19.54,1.341,.427,2.499,navy],[23.745,1.725,.743,3.01,navy],
  [29.68,1.572,.56,2.95,pine,.53],[34.327,1.492,.671,2.77,leaf],[38.697,1.416,.652,2.973,oak],
  [41.298,1.166,.523,2.633,ash]])
row(footE,0,[-5.78,-5.78,-5.78,-6.18,-6.18,-6.18,-4.631,-1.33,-1.33],[
  [2.183,1.535,.651,2.851,navy],[6.949,1.444,.638,2.914,pine],[11.764,1.578,.617,3.128,ox,.552],
  [16.874,1.217,.474,2.614,ash],[21.552,1.518,.572,2.821,leaf],[25.886,1.398,.565,2.827,navy,.528],
  [29.146,1.272,.477,2.584,ash],[33.272,1.734,.659,3.025,pine],[36.015,1.392,.517,2.711,navy]])
row(house79,1,[15.4,15.4,15.4],[]) // party wall against no. 78
row(house79,2,[15.4,15.4],[[1.535,1.34,.617,2.961,navy],[4.96,1.552,.697,3.104,leaf,.618],[7.003,1.17,.483,2.7,ink]])
row(house82,0,[16.36,16.36],[[2.514,1.213,.44,2.714,ox]])
row(house82,2,[16.36,16.36],[[1.711,1.397,.665,2.849,oak],[5.348,1.497,.617,3.033,pine,.47]])
row(corner,0,[14.86,14.86],[[2.954,1.464,.483,2.594,pine]])
row(corner,2,[14.86,14.86],[[1.796,1.348,.586,2.731,ash],[4.916,1.762,.733,3.061,navy]])
row(corner,3,[14.86,14.86,14.86],[[2.11,1.539,.67,3.034,oak,0,'side'],[5.489,1.866,1.538,3.267,oak,0,'xemxi'],[9.86,1.464,.614,2.916,pine]])
export const lvantCuts=(id,e)=>plans.get(id*100+e)?.doors
export const paolinaDoors=lvantCuts(market,0).map(o=>[o.centre,o.width,o.depth,o.height])
export function lvantRoofs(id,e,bays){
  const r=plans.get(id*100+e)?.roof
  if(r)for(const [j,b]of bays.entries())b.roof=r[j]
}

// Use the lit vestibules for the back walls, leaving room for real
// thresholds, steps and the partly open sides of the doors in front.
const image=(file,w=400,h=535)=>q=>['lv-'+file,w,h,q]
const lower=image('paolina'),upper=image('upper'),green=image('paulos'),high=image('crest')
const leftCase=lower([46,87,137,94,137,211,41,207])
const rightCase=lower([305,116,382,121,389,222,311,219])
const highCase=upper([142,119,257,131,270,211,148,204])
const emerald=green([182,101,349,101,357,247,183,244])
const slate=high([192,220,286,234,315,316,206,302])
const loggia=image('axis',297,396)([218,137,237,116,238,154,218,168])
const grill=image('arch',265,396)([93,213,142,230,140,264,92,250])
function tree(f,x,y,d=.22){
  f.column(x,y+.285,d,.183,.108,.566,0x343638,8)
  f.column(x,y+.817,d,.03,.032,.61,oak,6)
  f.ball(x,y+1.176,d,.314,.436,.304,0x3e5429,9)
  for(const s of S)f.ball(x+.115*s,y+1.213+s*.092,d+.112,.189,.217,.186,0x586738,7)
}
function recess(f,o,sample,count,threshold){
  const {centre:x,width:b,depth:d,height:h}=o,y=f.grade(x)
  const rise=threshold/count,tread=Math.min(.318,(d-.35)/count)
  for(let i=0;i<count;i++){
    f.box(x,y+(i+1)*rise*.5,-tread*(i+.5),b,(i+1)*rise,tread+.02,worn)
    f.box(x,y+(i+1)*rise,-tread*(i+.5)+.015,b,.045,tread+.07,pale)
  }
  f.box(x,y+threshold-.073,-(d+count*tread)/2,b,.146,d-count*tread,'paving')
  f.box(x,y+h*.5,-d+.052,b,h,.093,ink)
  surface(f,sample,x,y+threshold,-d+.111,b-.05,h-threshold)
  for(const s of S){
    f.box(x+s*(b*.5-.066),y+h*.5,-.544,.108,h,.967,o.c)
    for(let j=0;j<3;j++)f.bar(x+s*(b*.5-.121),y+.62+j*.923,-.503,.046,.792,.681,o.c)
    f.ball(x+s*(b*.5-.144),y+1.183,-.87,.049,.049,.057,brass)
    f.box(x+s*(b*.5+.089),y+h*.5,.072,.175,h,.166,pale)
  }
  f.box(x,y+h+.07,.084,b+.428,.167,.18,pale)
}
// The transom at no. 101 has a scalloped lower edge. The small square
// lattice and the two end scrolls sit forward of the dark glazed void.
function paolina(f,o){
  const x=o.centre,y=f.grade(x),z=y+3.424
  recess(f,o,image('vestibule',174,233)([22,0,151,0,148,157,21,157]),5,.816)
  const grille=lower([183,279,245,279,252,310,185,310])
  surface(f,grille,x,z,.116,1.447,.672,null,.622)
  arc(f,x,z,.192,1.424,.675,.144,.239,pale)
  arc(f,x,z,.267,1.617,.742,.053,.131,stone)
  arc(f,x,z-.098,.233,.701,.208,.087,.162,pale)
  for(const s of S){
    const a=x+s*1.066
    f.box(a,y+1.808,.17,.215,3.61,.314,pale)
    f.box(a,y+3.513,.243,.315,.135,.388,stone)
    f.solid(a,z+.542,.222,new T.TorusGeometry(.129,.063,6,16),pale)
    annaWire(f,[[a,z+.439,.193],[a-s*.165,z+.522,.193],[a-s*.365,z+1.01,.193]],.086,pale)
    tree(f,x+1.383*s,y,.227)
    f.box(x+s*1.584,y+2.518,.142,.085,.343,.179,ink)
    f.column(x+s*1.584,y+2.693,.157,.061,.062,.089,0xffdea1)
    const u=x+3.14*s
    sash(f,u,y+3.55,1.058,1.612,navy)
    metal(f,u,y+3.46,1.247,ivory,.276)
    casework(f,u,y+5.768,2.29,2.683,3,bright,s<0?leftCase:rightCase,2)
    sash(f,u,y+9.172,1.347,2.094,navy)
    pediment(f,u,y+11.49,1.566,.314,false)
  }
  ledge(f,x,y+4.634,2.124,.394)
  sash(f,x,y+6.351,1.218,1.913,bright,'o')
  f.ball(x,y+6.16,.045,.433,.271,.11,pale)
  casework(f,x,y+9.046,3.27,2.517,4,navy,highCase,3,.984)
  surface(f,image('glass',278,208)([59,14,216,17,229,196,50,196]),x+.863+1.035,y+1.458,.182,.423,.431)
}
function blueLeaves(f,o){
  const {centre:x,width:b,height:h,depth:d,r}=o,y=f.grade(x)
  f.box(x,y+.061,-d/2,b,.119,d,pale)
  f.box(x,y+h*.5,-d+.084,b,h,.093,navy)
  const right=o.name==='right'
  for(const s of S){
    f.box(x+s*.234*b,y+h*.5,-d+.143,.422*b,h-.186,.073,bright)
    f.bar(x+s*.234*b,y+1.846,-d+.192,.38*b,1.742,.038,0x282c33)
    f.bar(x+s*.234*b,y+.54,-d+.195,.343*b,.61,.042,0x234777)
    f.bar(x+s*.234*b,y+1.853,-d+.235,.044,1.81,.051,bright)
    const u=x+s*(b/2+.341)
    f.box(u,y+1.48,.093,.653,2.894,.159,bright)
    for(const a of [-.27,.27])f.bar(u+a,y+1.48,.189,.041,2.79,.052,bright)
  }
  glass(f.w,f,x,y+.993,-d+.231,b-.108,1.648)
  arc(f,x,y+h-r,.139,b,r,.125,.24,pale)
  if(right){
    f.box(x,y+.549,-.187,b,1.09,.391,stone)
    ledge(f,x,y+1.118,b+.123)
    pots(f,x,y+1.144,.093,b*.84)
  }
}
function paulos(f,o){
  const x=o.centre,y=f.grade(x)
  recess(f,o,image('corridor',174,233)([19,1,150,2,158,217,12,219]),1,.124)
  surface(f,green([39,269,122,270,121,311,40,311]),x,y+2.722,.069,1.372,.641)
  for(let j=-2;j<=2;j++)f.solid(x+j*.232,y+3.027,.094,new T.TorusGeometry(.157,.012,5,15).scale(1,1.699,1),ivory)
  f.box(x+.983,y+1.91,.104,.496,.322,.07,ink)
  surface(f,image('plaque',278,208)([54,30,230,31,244,159,39,161]),x+.983,y+1.761,.147,.448,.293)
  for(const s of S)tree(f,x+s*.819,y,.182)
  sash(f,x,y+3.993,1.226,1.784,pine)
  metal(f,x,y+3.844,1.364,ash,.223)
  sash(f,x,y+6.634,1.255,2.163,navy)
  ledge(f,x,y+6.54,2.191,.712)
  metal(f,x,y+6.558,2.057,ivory,.66,true)
  const u=16.409
  casework(f,u,y+3.83,2.771,2.451,4,pine,emerald,3,.906)
  casework(f,u,y+6.58,2.713,2.303,4,navy,slate,3,.88)
  for(const a of [x,u]){
    pediment(f,a,y+9.16,1.647,.256,true)
    sash(f,a,y+9.871,1.23,1.617,ash)
  }
  const m=(x+u)/2
  surface(f,image('saint',278,208)([98,32,164,31,167,151,99,149]),m,y+9.732,.086,.894,1.594)
  ledge(f,m,y+9.957,.865,.316)
}

const signs=[
  ['BEATI   PAOLI','#313236','#f5eedd','Georgia'],['Snug','#133b2c','#efe8c9','Georgia'],
  ['XEMXI','#18140f','#ffd450','sans-serif'],['IL-ĠIFEN','#552e26','#f2e2b7','Georgia'],
  ['TRIQ IT-TEATRU L-ANTIK','#e2ded0','#334776','Georgia'],['TRIQ SAN PAWL','#e2ded0','#334776','Georgia']
]
function board(f,i,x,y,d,b,h){
  const w=f.w
  if(!w.mats.lvantLetters){
    const c=document.createElement('canvas')
    c.width=1024;c.height=1024
    const p=c.getContext('2d')
    p.textAlign='center';p.textBaseline='middle'
    signs.forEach(([word,ground,paint,font],j)=>{
      p.fillStyle=ground;p.fillRect(0,j*160,1024,160)
      p.fillStyle=paint;p.font='110px '+font;p.fillText(word,512,j*160+84,958)
      if(j>=3){p.strokeStyle=paint;p.lineWidth=5;p.strokeRect(8,j*160+7,1008,146)}
    })
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.lvantLetters=new T.MeshLambertMaterial({name:'St Paul Street · signs',map})
  }
  const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
  for(let j=0;j<4;j++)uv.setXY(j,(2+uv.getX(j)*1020)/1024,1-(i*160+2+(1-uv.getY(j))*156)/1024)
  f.solid(x,y,d,g,w.mats.lvantLetters)
}
// Each branch has pairs of folded leaves, buds of several sizes and a
// short raceme of pale flowers. Keep them in one coloured mesh, with all
// the bends and small variations fixed when a saved view is reopened.
function flowers(f,x,y,b){
  const p=[],col=[],tri=[],tint=new T.Color()
  const mat=f.w.mats.xemxiBloom??=new T.MeshLambertMaterial({
    name:'Xemxi · flowers and vine leaves',side:T.DoubleSide,vertexColors:true})
  let state=86
  const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
  const vertex=(u,v,z,k)=>{
    p.push(u,v,z)
    col.push(tint.r*k,tint.g*k,tint.b*k)
  }
  function leaf(u,v,z,a,l,rise,paint){
    const i=p.length/3,c=Math.cos(a)*l,s=Math.sin(a)*l,w=.24+random()*.14
    tint.setHex(paint)
    vertex(u,v,z,.47)
    vertex(u+c*.42-s*w,v+s*.42+c*w,z+rise*.508,.93)
    vertex(u+c*.49,v+s*.49,z+rise*.397,.64)
    vertex(u+c*.42+s*w,v+s*.42-c*w,z+rise*.449,.89)
    vertex(u+c,v+s,z+rise,1.02)
    tri.push(i,i+1,i+2,i+2,i+1,i+4,i,i+2,i+3,i+3,i+2,i+4)
  }
  function bloom(u,v,z,r,paint){
    const a0=random()*6.28
    for(let j=0;j<5;j++)leaf(u,v,z,a0+j*1.257,r*(.81+random()*.361),.01+random()*.024,paint)
  }
  function bunch(u,v,d,pale){
    const colours=pale?[0xbab9d9,0xe9e8db,0x8b93bf,0xdbd4e9]:[0x405fc1,0x4f83dd,0x213f93,0x2d55b2,0x6a7ae0]
    for(let j=0;j<7;j++){
      const a=j*2.4,h=.043*Math.sqrt(j)
      leaf(u,v,d-.054,a,.121+random()*.105,.057+random()*.075,j%2?0x477044:0x253d30)
      bloom(u+h*Math.cos(a),v+h*Math.sin(a),d+.058-.013*j,.03+.028*random(),colours[Math.floor(random()*colours.length)])
    }
  }
  for(const s of S){
    const a=x+s*(b/2+.298)
    f.box(a,y+1.526,.21,.491,3.016,.198,0x1e3840)
    for(let i=0;i<22;i++)for(let k=-1;k<=1;k++)
      bunch(a+.163*k+.062*(random()-.5),y+.098+i*.137+random()*.073,.352+random()*.061,random()<.23)
  }
  f.box(x,y+3.14,.171,b+1.051,.189,.283,0x1d3048)
  for(let j=0;j<=17;j++){
    const a=x+(b+.912)*(j/17-.5)
    bunch(a,y+3.26,.32,j%3!==0)
    const n=2+Math.floor(random()*6)
    for(let i=1;i<n;i++){
      const u=a+Math.cos(i)*.029,v=y+3.252-.058*i
      bloom(u,v,.428,.067-.004*i,i%3?0xe3e4ee:0x978dc0)
      bloom(u+.033,v-.026,.397,.044,0xbab4d7)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(col,3))
  g.setIndex(tri);g.computeVertexNormals()
  f.solid(0,0,0,g,mat)
}
function openShop(f,o){
  const {centre:x,width:b,depth:d,height:h,r,name}=o,y=f.grade(x)
  const cafe=name==='snug'||name==='coffee',bar=name==='gifen',flower=name==='xemxi'||name==='side'
  const door=flower?oak:cafe?ivory:bar?ox:ash
  const back=-d+.123
  f.box(x,y+.062,-d*.5,b,.13,d+.034,'paving')
  f.box(x,y+h*.5,back-.065,b,h,.109,flower?0x231911:0x271e19)
  if(cafe){
    // The open counter is above the short stair to the lower room.
    // Keep the display and pendant fittings at different depths.
    f.box(x,y+1.838,back+.013,b-.036,2.502,.013,0xc9aa74)
    for(let j=0;j<5;j++){
      const u=x+(j-2)*b*.157
      f.ball(u,y+2.646,back+.04,.022,.02,.032,0xffe4a9)
      f.bar(u,y+1.369,back+.128,.139,.223,.087,j%2?0x75563a:ink)
      f.bar(u,y+1.395,back+.183,.126,.078,.034,ivory)
    }
    f.box(x,y+1.185,back+.101,b-.033,.142,.194,oak)
  }else if(!flower&&!bar){
    f.box(x,y+1.336,back+.023,b,2.596,.069,oak)
    for(const s of S){
      const u=x+s*b*.244
      f.box(u,y+.493,back+.09,b*.394,.681,.074,0x543622)
      surface(f,'enoteca',u,y+.971,back+.143,b*.433,1.478)
      glass(f.w,f,u,y+.971,back+.156,b*.433,1.478)
      f.bar(u,y+1.306,back+.191,b*.445,.133,.022,0xccc4a9)
      f.ball(x+s*.102,y+1.158,back+.192,.043,.05,.055,brass)
    }
  }else if(bar)for(let j=0;j<3;j++){
    const a=y+.801+j*.486
    f.bar(x,a,back+.071,b-.045,.061,.127,oak)
    for(let k=-3;k<=3;k++){
      const u=x+b*k*.119
      f.bar(u,a+.148,back+.082,.107,.206,.081,[0x694c2d,0x333e2e,0x58382b,0x716051][(j+k+3)%4])
      f.bar(u,a+.123,back+.132,.099,.071,.016,0xb69a72)
    }
  }
  for(const s of S){
    const a=x+s*(b/2+.086)
    f.box(a,y+(h-r)/2,.106,.177,h-r,.224,cafe?pale:stone)
    f.bar(x+s*(b*.5-.041),y+(h-r)/2,-.05,.084,h-r,.144,door)
    if(!cafe){
      const u=x+s*(b*.5+.278)
      f.box(u,y+1.329,.125,.476,2.562,.096,door)
      for(const v of [.578,1.427,2.22]){
        f.bar(u,y+v,.184,.373,.684,.023,flower?0x55351c:0x464b4e)
        f.bar(u,y+v,.202,.334,.644,.021,flower?oak:ash)
      }
    }
  }
  if(r){
    arc(f,x,y+h-r,.105,b,r,.181,.225,pale)
    arc(f,x,y+h-r,.221,b+.316,r+.133,.071,.101,stone)
    f.box(x,y+h+.15,.151,.253,.349,.248,pale)
  }
  if(cafe){
    // White counter in the open arch at 234–235, with the green menu
    // beside a lit display, and the adjoining counter seen through glass.
    const m=name==='snug'
    f.box(x-.128,y+.48,-.143,b-.346,.96,.39,ivory)
    f.box(x-.128,y+.986,-.139,b-.291,.078,.432,0xe8e4d8)
    f.box(x+.123,y+.501,.063,.64,.702,.054,0x80582d)
    for(let j=0;j<3;j++)f.bar(x+.123,y+.3+j*.173,.095,.61,.031,.061,brass)
    if(!m){
      surface(f,'pastizzi',x-.142,y+1.031,-.223,1.054,.337)
      glass(f.w,f,x-.142,y+1.026,-.178,1.074,.455)
      for(const s of S)f.bar(x-.142+s*.547,y+1.26,-.161,.027,.482,.043,brass)
      f.bar(x-.142,y+1.481,-.193,1.129,.044,.117,ash)
    }
    if(m){
      f.box(x-.482,y+.571,.098,.513,.927,.062,pine)
      board(f,1,x-.482,y+.834,.14,.491,.142)
      for(let i=0;i<6;i++)f.bar(x-.491,y+.682-i*.056,.136,.297-(i%3)*.051,.012,.024,ivory)
    }else glass(f.w,f,x,y+.224,-.173,b-.083,2.348)
    for(const s of S){
      f.column(x+s*.38,y+2.533,-.46,.012,.012,.658,ink,5)
      f.ball(x+s*.38,y+2.224,-.46,.088,.108,.088,0xffd68c)
    }
  }else if(flower){
    board(f,2,x,y+2.188,back+.138,1.079,.337)
    if(name==='xemxi'){
      flowers(f,x,y,b)
      for(const s of S){
        const u=x+s*(b*.5-.176)
        f.box(u,y+1.427,-.272,.343,2.701,.072,oak)
        f.bar(u,y+1.988,-.226,.249,1.233,.038,0x211d19)
        f.bar(u,y+.669,-.224,.226,.834,.041,0x56391c)
        f.ball(u-s*.104,y+1.154,-.16,.034,.035,.041,brass)
      }
      f.column(x,y+.281,-.936,.181,.145,.418,navy)
      f.column(x,y+.751,-.936,.025,.036,.669,oak)
      for(let j=0;j<12;j++)
        f.ball(x+.072*Math.sin(j*5),y+.541+j*.082,-.932+.041*Math.cos(j*2),.157-j*.006,.13,.119,j%3?0x3d4d32:0x607050,7)
    }
  }else{
    f.box(x,y+2.661,.186,b-.17,.327,.197,bar?ox:ink)
    board(f,bar?3:0,x,y+2.663,.291,b-.194,.303)
    glass(f.w,f,x,y+.178,-.206,b-.06,2.22)
    if(!bar){
      for(const s of S)for(let i=0;i<4;i++)f.bar(x+s*(b/2+.275),y+1.853+i*.146,.199,.269,.037,.034,ivory)
      f.solid(x,y+2.619,.077,new T.CircleGeometry(1,28,0,Math.PI).scale(.891,.457,1),ash)
      for(let i=0;i<4;i++)f.bar(x,y+2.932+i*.04,.127,.344,.019,.042,ink)
      for(const s of S){
        f.box(x+s*1.147,y+1.689,.228,.476,.423,.047,0x343839)
        for(let j=0;j<3;j++)f.bar(x+s*1.147,y+1.611+j*.087,.269,.328-.031*j,.012,.021,ivory)
      }
    }
  }
}
function yellowTables(f){
  const c=0xd7a127,metal=0x786451
  for(const x of [2.239,8.715,10.799]){
    const y=f.grade(x),d=.6
    f.column(x,y+.737,d,.324,.324,.045,c,20)
    f.column(x,y+.37,d,.037,.04,.712,metal)
    f.column(x,y+.045,d,.211,.236,.063,metal)
    for(const s of S){
      const a=x+.525*s
      f.bar(a,y+.442,d,.322,.045,.365,c)
      for(const k of S){
        f.bar(a+s*.15,y+.663,d+k*.163,.026,.426,.025,c)
        for(const l of S)f.bar(a,y+.226,d+k*.161,.029,.537,.028,c,l*.58)
      }
      for(let j=0;j<3;j++)f.bar(a+s*.15,y+.682+j*.081,d,.027,.059,.36,c)
    }
    f.w.block(...f.at(x,d),1.496,.689,f.yaw,.779)
    f.w.colliders.at(-1).lvant=true
  }
  const x=9.77,y=f.grade(x)
  f.column(x,y+1.225,.647,.028,.034,2.436,metal,9)
  f.column(x,y+2.465,.647,.094,1.207,.324,0xdcc7a4,8)
  f.column(x,y+2.322,.647,1.204,1.207,.033,0x9c8a65,8)
  f.w.block(...f.at(x,.647),.11,.11,f.yaw)
  f.w.colliders.at(-1).lvant=true
}

// Per-property bay schedules. Characters denote the joinery on successive
// floors, from pavement up. A dash leaves a blank place in the limestone.
const elevations=new Map()
function bays(id,e,rows){elevations.set(id*100+e,rows)}
bays(west,3,[[2.25,'os',leaf],[5.22,'gl',navy],[9.65,'ws',ox],[13.76,'bs',leaf],[18.22,'ol',ash],
  [22.71,'go',oak],[27.64,'ws',pine],[31.31,'bs',ox],[34.486,'os',navy],[39.168,'wl',oak],
  [42.35,'gs',leaf]])
bays(east,2,[[2.037,'gs',pine],[5.712,'os',ox],[9.508,'bl',ash],[19.954,'gbo',ox],[23.216,'osw',leaf],
  [26.498,'gsb',ash],[30.148,'wlo',navy],[33.432,'sl',oak],[37.218,'gb',leaf],[41.618,'oss',navy],
  [46.729,'ggs',pine],[51.293,'wob',pine],[56.529,'gos',oak],[60.372,'wsl',sage],[64.85,'gl',ox],
  [69.486,'bos',leaf],[73.142,'gls',navy],[76.053,'ssw',ox]])
bays(market,0,[[1.944,'os',oak],[5.358,'gs',pine],[9.371,'bg',ox],[12.857,'gg',ivory],
  [25.497,'-s',ash],[28.158,'os',pine],[31.102,'gl',navy],[34.179,'wo',oak]])
bays(west,2,[[2.584,'gos',navy],[7.7,'wls',leaf],[12.165,'gb',ox],[15.227,'os',ash],[18.92,'bl',pine],
  [24.557,'gs',leaf],[28.096,'wl',ash],[31.093,'bo',oak],[35.579,'gg',navy],[40.64,'os',pine],[45.7,'ws',ox]])
bays(east,3,[[2.908,'ggs',leaf],[7.168,'ols',ash],[12.728,'gbs',navy],[17.675,'wos',ox],
  [22.46,'gs',oak],[26.386,'ws',pine],[30.145,'go',navy],[34.22,'ols',leaf],[39.31,'bs',oak],[43.376,'gw',navy]])
bays(footW,1,[[2.443,'gbo',leaf],[7.32,'gls',ash],[14.567,'l',oak],[20.184,'os',navy],[25.14,'gs',ox]])
bays(footE,3,[[3.271,'l',ox],[8.18,'s',sage],[12.143,'bl',oak],[15.321,'gs',pine],[21.08,'ol',ash],[26.35,'ggs',navy]])
bays(footW,0,[[2.45,'bs',leaf],[6.73,'gl',oak],[10.3,'w',ox],[16.398,'l',ash],[19.545,'s',navy],[23.74,'ggs',navy],
  [29.65,'wos',pine],[34.32,'bl',leaf],[38.267,'gos',oak],[41.297,'sl',ash]])
bays(footE,0,[[2.19,'gbs',navy],[6.949,'wsl',pine],[11.764,'gos',ox],[16.874,'wbs',ash],
  [21.616,'ggo',leaf],[25.819,'sos',navy],[29.16,'gsl',ash],[33.29,'wgos',pine],[36.111,'ssbs',navy]])
bays(house79,1,[])
bays(house79,2,[[1.765,'ggso',navy],[5.115,'wobs',leaf],[7.221,'ssls',ink]])
bays(house82,0,[[2.488,'ssls',ox]])
bays(house82,2,[[1.71,'ggbs',oak],[5.487,'oswo',pine]])
bays(corner,0,[[1.596,'wls',pine],[4.864,'sgs',ash]])
bays(corner,2,[[1.823,'oss',ash],[4.918,'ggw',navy]])
bays(corner,3,[[2.127,'gls',ash],[5.484,'wgo',pine],[9.945,'ggs',ivory]])

function finishRow(f,id,e,B){
  const {doors}=plans.get(id*100+e)
  if(id===house79&&e===1)return
  const roofAt=x=>B[Math.min(B.length-1,Math.floor(x*B.length/f.L))].roof
  const atLucia=id===west&&e===3
  if(atLucia){
    apsFront(f)
    memeFront(f,doors.slice(-memeDoors.length))
  }
  for(const o of atLucia?doors.slice(0,-memeDoors.length):doors){
    if(atLucia&&o.centre>=43.51&&o.centre<=56.3)continue
    if(o.name==='paolina')paolina(f,o)
    else if(o.name==='paulos')paulos(f,o)
    else if(o.name==='right'||o.name==='left')blueLeaves(f,o)
    else if(o.name&&o.name!=='carriage')openShop(f,o)
    else{
      const y=annaDoor(f,o,o.c,o.r,false)
      if(o.name==='carriage')surface(f,green([207,294,323,293,337,490,212,489]),o.centre,y+.123,-o.depth+.189,o.width-.041,o.height-.143)
    }
  }
  for(const [x,types,c]of elevations.get(id*100+e)){
    const cap=roofAt(x)-.561,y=f.grade(x)
    const height=Math.min(3.392,(cap-y-2.968)/types.length)
    for(const [i,t] of [...types].entries()){
      const a=y+3.724+i*Math.max(2.753,height)
      const h=Math.min(2.577,cap-a-.203)
      if(h<1.174||t==='-')continue
      if(t==='g'&&h>=1.802){
        const width=Math.min(2.755,2*Math.min(x,f.L-x)-.271)
        if(i===0&&id===east&&e===2&&x>45)casework(f,x,a,width,h,4,c,loggia,3,.826)
        else gallery(f,x,a,width,c,4,h,.836)
      }else{
        sash(f,x,a+.137,1.207,Math.min(1.965,h-.154),c,t)
        if(t==='b'){
          ledge(f,x,a,2.387,.775)
          metal(f,x,a+.04,2.284,ink,.713,x%5<2)
        }
        if(t==='w'&&h>2.283)pediment(f,x,a+2.298,1.506,.272,true,.179)
      }
    }
  }
  let start=0
  for(const [j,b]of B.entries()){
    if(b.roof===B[j+1]?.roof)continue
    const end=(j+1)*f.L/B.length
    crown(f,start,end,b.roof,.346)
    if(end-start>6.7){
      const x=end-.364,y=f.grade(x)
      if(!doors.some(o=>Math.abs(x-o.centre)<o.width/2+.139))
        annaPipe(f,x,y+.087,b.roof-y-.59,0x806953)
    }
    start=end
  }
  const wireEnd=atLucia?43.51:f.L
  for(let a=0;a<wireEnd;a+=11.7){
    const b=Math.min(a+11.7,wireEnd),m=(a+b)/2
    if(b-a<.5)continue
    annaWire(f,[[a,f.grade(a)+3.495,.132],[m,f.grade(m)+3.287,.163],[b,f.grade(b)+3.495,.132]],.014,ink)
  }
  if(id===corner&&e===3){
    yellowTables(f)
    board(f,4,1.054,f.grade(1)+3.084,.168,1.438,.294)
  }
  if(id===corner&&e===0)surface(f,grill,2.954,f.grade(2.954)+.178,-.295,1.397,2.307)
  if(id===west&&e===3)board(f,5,.996,f.grade(1)+2.794,.185,1.273,.29)
  if(id===footE&&e===3){
    // Amber glow visible in the old night photograph. Keep the lens
    // within the wall bracket so the housing casts a separate shadow.
    for(const x of [5.804,18.45]){
      const y=f.grade(x)+3.129
      f.box(x,y+.26,.21,.055,.056,.411,ink)
      f.column(x,y+.185,.385,.064,.177,.138,ink,4)
      f.box(x,y-.036,.385,.202,.327,.19,0xcc9648)
      surface(f,image('climb',348,260)([135,47,148,47,148,65,135,65]),x,y-.198,.484,.183,.313)
      f.box(x,y-.227,.385,.267,.062,.257,ink)
      for(const s of S)f.bar(x+s*.103,y-.027,.481,.023,.368,.031,ink)
    }
  }
  if(id===footW&&e===1){
    // Plain interval and small barred opening seen at the foot of the steps.
    annaGrate(f,11.436,f.grade(11.436)+1.324,.628,.748,1)
  }
  f.finish()
}
export function paolinaFront(w,face,top){
  finishRow(annaFrame(w,face),market,0,[{roof:top}])
}
export function lvant(w,face,id,e,B){
  if(!plans.has(id*100+e))return false
  finishRow(annaFrame(w,face),id,e,B)
  return true
}

// The shorter flights spread from the splayed walls below St Ursula
// Street. Leave the two cross streets flush and keep the full width open.
export const theatreFlights=[
  [[517.28,174.016],[517.123,181.986],13,2.733,2.581],
  [[517.096,183.179],[516.82,192.643],18,2.557,2.336],
  [[516.775,193.713],[516.56,202.395],18,2.322,2.139],
  [[516.495,203.518],[516.282,214.144],26,2.114,1.826],
  [[516.12,227.99],[515.84,235.126],17,2.012,2.238],
  [[515.812,236.059],[515.567,243.996],18,2.274,2.574],
  [[515.529,244.847],[515.241,253.019],19,2.603,2.862]
]
export function theatreDescent(w){
  for(const r of theatreFlights)flight(w,r)
}
