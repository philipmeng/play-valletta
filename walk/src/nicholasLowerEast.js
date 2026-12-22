import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaPipe,annaRail,annaWire} from './annaStreet.js'
import {glass,surface} from './storefront.js'
import {crown} from './merchantsStone.js'

// Panek's two views are three seconds apart. On the view toward the
// harbour this is the LEFT side. Distances increase towards Merchants.
// Keep the first thirteen bays and the shop returns in their own modules.
const site=(id,edge)=>id===261426808&&edge===3
const entry=[
  [54.363,1.174,.65,2.842],
  [57.718,1.277,.742,3.105],
  [62.076,1.242,.633,3.074],
  [65.787,1.193,.584,2.755],
  [69.885,1.497,.643,3.104],
  [76.486,1.198,.75,2.915],
  [81.217,1.651,.636,3.226],
  [87.054,1.275,.635,2.892],
  [91.897,1.415,.72,2.822]
].map(([centre,width,depth,height])=>({centre,width,depth,height}))
export function lowerEastCuts(id,edge){
  if(site(id,edge))return entry
}
// Street edge of the stepped 2018 surface. The taller rooftop enclosures
// over the first and last group are behind the building line.
const skyline=[.427,1.357,1.357,-3.56,-3.56,-2.654,-2.654,-4.446,1.424,1.424,1.424]
export function lowerEastRoofs(id,edge,bays){
  if(!site(id,edge))return
  for(const [j,bay] of bays.entries()){
    if(j<13)continue
    bay.roof=skyline[j-13]??bay.roof
    bay.seed=j<=15?5:3
  }
}
const S=[-1,1],pi=Math.PI,iron=0x202327,lead=0x57564d,almond=0xe2cfac,limestone='stone'
const ivory='light',putty=0xe4dccd,mushroom=0xa58e74,ash=0x796557
const black=0x242225,darkDoor=0x4d3930,walnut=0x724936,cream=0xe6dfcb,paint=0x7c8581
const uphill=q=>['sn-uphill',1240,969,q],other=q=>['sn-121',1280,960,q]
const timber=uphill([167,151,179,164,181,265,169,253])
const oldApron=uphill([142,285,171,289,171,331,143,329])
const brownBase=uphill([88,98,132,102,132,130,88,133])
const woodDoor=uphill([626,216,641,207,641,233,626,235])
const shutter=uphill([608,10,635,0,635,44,610,61])
const sashLight=uphill([886,53,937,20,937,128,886,150])
const enamel=uphill([899,399,945,372,945,438,899,441])
const panes=[other([481,2,531,51,532,95,481,39]),other([348,156,365,153,365,208,347,211]),
  other([389,130,447,163,447,246,390,216]),other([483,189,520,216,522,278,483,259])]
const lightBox=other([1054,324,1095,318,1098,365,1052,369])
const intercom=other([1064,431,1091,429,1092,505,1065,507])
const darkPane=other([392,161,402,166,402,212,392,207])
const merchGlass=['do-merchants',1280,1707,[224,502,292,532,291,611,224,586]]
const merchBase=['do-merchants',1280,1707,[225,596,287,622,287,672,225,650]]
function rim(f,x,y,d,b,h,t,col){
  for(const s of S){
    f.bar(x+s*b/2,y,d,t,h+t,.037,col)
    f.bar(x,y+s*h/2,d,b,t,.044,col)
  }
}
function corner(f,x,Y,d,b,h,photo,s=1){
  const side={solid:(u,y,z,g,m)=>f.solid(u,y,z,g.rotateY(s*pi*.5),m)}
  surface(side,photo,x,Y,d,b,h)
}
function bar(f,a,b,r,m=iron){
  const u=new T.Vector3(...a),v=new T.Vector3(...b).sub(u)
  const g=new T.CylinderGeometry(r,r,v.length(),5,1,true)
  u.addScaledVector(v,.5)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
  f.solid(u.x,u.y,u.z,g,m)
}
function pilasters(f,x,y,b,h,mode=0){
  for(const s of S)f.box(x+s*(b+.196)/2,y+h/2,.073,.184,h,.123,mode?'dark':ivory)
  f.box(x,y+h+.105,.092,b+.381,.201,.166,limestone)
  if(!mode){
    f.box(x,y+h+.222,.148,b+.482,.067,.211,ivory)
    f.box(x,y+h+.283,.167,b+.507,.067,.254,limestone)
  }
}
function window(f,x,y,b,h,c,style=0,substantial=false){
  f.box(x,y+h/2,.035,b+.111,h+.072,.037,0x332c29)
  f.bar(x,y+h/2,.068,b,h,.058,c)
  const w=b-.111,H=h-.112
  if(style===3){
    surface(f,shutter,x,y+.044,.108,w,H)
    for(let j=0;j<15;j++)f.bar(x,y+.131+j*(H-.156)/14,.124,w,.049,.053,c,0,.443)
  }else{
    const sample=style===1?darkPane:style===2?enamel:sashLight
    surface(f,sample,x,y+.056,.108,w,H)
    for(const t of [.201,.703])f.bar(x,y+h*t,.147,b-.097,.034,.058,c)
  }
  f.bar(x,y+h/2,.149,.055,h,.058,c)
  rim(f,x,y+h/2,.128,b-.059,h-.063,.067,c)
  f.box(x,y-.064,.149,b+.277,.126,.262,ivory)
  f.box(x,y-.15,.082,b+.173,.055,.152,limestone)
  if(substantial)pilasters(f,x,y,b,h)
  else f.box(x,y+h+.064,.091,b+.213,.139,.157,limestone)
}
function bracket(f,x,y,d,carved){
  const a=new T.Shape()
  a.moveTo(.012,0);a.lineTo(.012,-.476)
  if(carved){
    a.lineTo(.166,-.476)
    a.bezierCurveTo(.196,-.307,.68*d,-.363,.862*d,-.11)
    a.lineTo(.94*d,-.077)
  }else{
    a.lineTo(d*.703,-.476);a.lineTo(d*.965,-.223)
  }
  a.lineTo(.965*d,0);a.closePath()
  const g=new T.ExtrudeGeometry(a,{depth:.199,bevelEnabled:false,curveSegments:5})
  f.solid(x+.1,y,0,g.rotateY(-pi/2),carved?limestone:ivory)
  if(carved)f.box(x,y-.482,.117,.231,.079,.204,ivory)
}
function casework(f,x,Y,b,h,type=0,columns=4,d=.8){
  const c=[putty,almond,walnut,cream,paint][type]
  const bottom=Y+.076,apron=h*.278,lower=Y+apron+.077
  const lights=h*.64,shade=type===2?0x52392c:0x86725b
  f.box(x,Y+h/2,d*.491,b,h,d*.964,c)
  const photo=type===3?merchGlass:panes[[0,3,2,0,1][type]]
  surface(f,photo,x,lower,d+.004,b-.122,lights)
  glass(f.w,f,x,lower+.025,d+.016,b-.126,lights-.043)
  if(type===3)surface(f,merchBase,x,bottom,d+.003,b-.113,apron-.043)
  const leaf=(b-.069)/columns
  for(let j=0;j<=columns;j++){
    const a=x+(j-columns/2)*leaf
    f.bar(a,Y+h/2,d+.041,.067,h-.034,.088,c)
    if(j===columns||type===3)continue
    const u=a+leaf/2
    f.bar(u,bottom+apron*.451,d-.014,leaf-.075,apron-.078,.059,shade)
    f.bar(u,bottom+apron*.454,d+.011,leaf-.113,apron-.11,.039,c)
    rim(f,u,bottom+apron*.451,d+.035,leaf-.187,apron-.219,.022,c)
  }
  for(const s of S){
    const a=x+s*(b/2+.009)
    corner(f,a,lower,d*.482,d-.129,lights,type===2?timber:panes[type===0?1:3],s)
    corner(f,a,bottom,d*.481,d-.162,apron-.035,type===2?brownBase:oldApron,s)
    for(const v of [.063,d-.047])f.bar(a,Y+h/2,v,.074,h,.074,c)
  }
  for(const [y,H,p,t]of [[Y+.028,.086,.077,c],[lower-.073,.059,.111,shade],
    [lower,.087,.163,c],[Y+h*.751,.068,.101,c],[Y+h-.083,.105,.186,c],[Y+h+.013,.067,.207,shade]]){
    f.box(x,y,(d+p)*.5,b+p*1.37,H,d+p,t)
  }
  f.box(x,Y-.079,d*.5,b+.176,.138,d+.083,ivory)
  f.bar(x,Y-.159,d*.459,b+.006,.033,d*.91,type===0?0x744b3e:0x9c7a5c)
  for(const i of [-.393,0,.393])bracket(f,x+b*i,Y-.152,d,type!==0)
}
// Tall barred window at the fold in the street. The projecting lower
// basket has five horizontal sweeps and individual turned iron staves.
function basket(f,x,y,b){
  const point=(n,t)=>[x+(n-.5)*b,y+.066+t*1.521,
    .196+(.184+.023*Math.sin(n*pi))*Math.sin(pi*Math.max(0,1-t/.306))]
  for(let i=0;i<=8;i++){
    const n=i/8
    annaWire(f,[0,.029,.084,.142,.206,.264,.306,.397,.744,1].map(t=>point(n,t)),.015,iron,26)
    if(i<8){
      const u=x+b*((i+.5)/8-.5)
      annaWire(f,[[u-.061,y+1.487,.196],[u-.044,y+1.567,.196],[u+.036,y+1.57,.196],
        [u+.059,y+1.505,.196],[u+.005,y+1.481,.196],[u+.004,y+1.514,.196]],.011,iron,9)
    }
  }
  for(const t of [0,.049,.102,.158,.212,.268,.306,.752,1])
    annaWire(f,[0,.25,.5,.75,1].map(n=>point(n,t)),.017,iron,7)
  for(const s of S){
    const u=x+s*b/2
    annaWire(f,[[u,y+.554,.194],[u,y+.475,.322],[u,y+.301,.374],[u,y+.255,.306],
      [u,y+.321,.267],[u,y+.377,.314]],.016,iron,11)
  }
}
function halfGate(f,cut){
  const {centre:x,width:b}=cut,y=f.grade(x)+.123,d=.008
  for(const s of S)f.bar(x+s*(b/2-.049),y+.538,d,.046,1.089,.052,iron)
  for(const v of [.068,.648])f.bar(x,y+v,d,b-.091,.042,.042,iron)
  for(let j=-4;j<=4;j++){
    const u=x+j*b*.093,H=.834+.215*Math.abs(j/4)**2
    f.bar(u,y+H/2,d,.023,H,.023,iron)
    f.ball(u,y+H+.016,d,.029,.042,.029,iron,5)
    f.bar(u,y+.312,d,.068,.068,.029,iron,pi/4)
  }
  annaWire(f,[-4,-3,-2,-1,0,1,2,3,4].map(j=>[x+j*b*.093,y+.783+.215*(j/4)**2,d]),
    .023,iron,13)
}
function headlight(f,cut,col,pattern){
  const {centre:x,width:b,depth:d,height:h}=cut
  const a=b-.171,v=f.grade(x)+h-.306,z=-d+.158
  const top=.401
  f.bar(x,v,z,a+.081,top+.089,.061,col)
  surface(f,pattern?woodDoor:darkPane,x,v-top/2,z+.041,a,top)
  rim(f,x,v,z+.057,a,top,.041,col)
  if(pattern){
    for(const s of S){
      const u=x+a*.25*s
      for(const t of S)f.bar(u,v,z+.081,Math.hypot(a/2,top),.019,.019,lead,t*Math.atan2(top,a/2))
      f.ball(u,v,z+.087,.035,.035,.016,0x987543,6)
    }
  }else{
    for(const s of S)f.bar(x+s*a*.177,v,z+.068,.033,top,.023,col)
  }
  f.bar(x,v-.253,z+.047,b-.06,.085,.118,col)
}
function paintedHatch(f,x,y,b){
  f.box(x,y+.506,.081,b,1.012,.127,0x453c36)
  for(const t of S)f.box(x+t*(b+.084)/2,y+.492,.102,.087,1.149,.134,'dark')
  f.box(x,y-.06,.139,b+.24,.12,.258,limestone)
  f.box(x,y+1.074,.123,b+.293,.136,.154,ivory)
  f.bar(x,y+.509,.154,b-.069,.931,.047,paint)
  rim(f,x,y+.51,.193,b-.147,.818,.052,paint)
  for(let i=0;i<8;i++)f.bar(x,y+.192+i*.094,.19,b-.161,.071,.045,0x646f6b,0,.447)
  for(const t of S)f.bar(x-b*.43,y+.521+t*.32,.217,.111,.041,.036,iron)
  f.bar(x+b*.365,y+.462,.229,.082,.111,.027,lead)
}
export function lowerEastFront(w,face,id,edge,bays,piece){
  if(!site(id,edge))return false
  const f=annaFrame(w,face)
  for(const [j,bay]of bays.entries()){
    if(j<13)continue
    const {centre:x,width:b,roof:y}=bay
    crown(f,x-b*.5,x+b*.5,y,j===20?.284:.385)
    f.box(x,y+.163,.058,b,.345,.257,limestone)
    f.box(x,y+.368,.09,b+.022,.066,.316,ivory)
  }
  for(const [j,cut]of entry.entries()){
    annaDoor(f,cut,[black,walnut,ash,paint,darkDoor,umberDoor,walnut,paint,putty][j],
      [0,0,0,0,.461,0,.596,0,.38][j])
  }
  halfGate(f,entry[0])
  headlight(f,entry[1],walnut,true)
  headlight(f,entry[2],ash,false)
  headlight(f,entry[5],umberDoor,true)
  headlight(f,entry[7],paint,false)
  near(f)
  middle(f)
  far(f)
  f.finish()
  return true
}
const umberDoor=0x574036

// Approximate the clipped lead and the mounting straps of the two small
// projecting restrictions in the picture. Both readable faces look toward
// Republic, normal to the mounting wall, well above head height.
function trafficDisc(f,x,Y,r,turn){
  const d=turn?.689:.463
  const disk=(radius,u,c)=>{
    const g=new T.CircleGeometry(radius,32)
    f.solid(x+u,Y,d,g.rotateY(-pi/2),c)
  }
  for(const t of S){
    f.bar(x+.078,Y+t*r*.47,d*.553,.048,.044,d*1.08,lead)
    f.bar(x+.082,Y+t*r*.47,.064,.171,.083,.093,iron)
    f.bar(x+.046,Y+t*r*.47,d,.036,.107,.085,0x858379)
  }
  f.solid(x,Y,d,new T.CylinderGeometry(r,r,.036,32).rotateZ(pi/2),0x9a9488)
  disk(r*.994,-.024,0xf5f1e9)
  disk(r*.947,-.026,turn?0xb93136:0xb95346)
  disk(r*.792,-.029,turn?0xf6f0e2:0x31598b)
  if(turn){
    const a=new T.Shape()
    const coords=[[.27,-.575],[.067,-.575],[.067,.107],[-.196,.107],
      [-.196,-.046],[-.604,.214],[-.196,.499],[-.196,.319],[.27,.319]]
    coords.forEach(([u,v],j)=>j?a.lineTo(r*u,r*v):a.moveTo(r*u,r*v))
    a.closePath()
    f.solid(x-.034,Y,d,new T.ShapeGeometry(a).rotateY(-pi/2),0x201f22)
  }
  f.solid(x-.037,Y,d,new T.BoxGeometry(r*1.721,r*.148,.008)
    .rotateZ(turn?-.801:-.519).rotateY(-pi/2),turn?0xb93136:0xb95346)
}
function lantern(f,x,Y){
  f.bar(x,Y,.29,.042,.038,.561,iron)
  f.bar(x,Y-.046,.09,.086,.213,.062,iron)
  annaWire(f,[[x,Y-.186,.071],[x,Y-.113,.249],[x,Y+.044,.336],
    [x,Y+.058,.441],[x,Y-.046,.512]],.016,iron,10)
  f.column(x,Y-.113,.518,.057,.201,.114,iron,4)
  f.column(x,Y-.312,.518,.175,.097,.29,0xe2ded0,4)
  f.column(x,Y-.507,.518,.123,.048,.081,iron,4)
  for(let j=0;j<4;j++){
    const a=j*pi/2,s=Math.sin(a),c=Math.cos(a)
    bar(f,[x+.186*c,Y-.158,.518+.186*s],[x+.103*c,Y-.465,.518+.103*s],.014)
  }
  f.ball(x,Y-.561,.518,.026,.039,.026,iron,6)
}
function near(f){
  const Y=-14.632
  // The two bracketed overhangs sit on either side of the intercom.
  // Alter the spandrels and their joints without covering the openings.
  const first=55.917,second=60.04
  const base=(x,b)=>{
    const y=f.grade(x)
    f.box(x,y+.361,.077,b,.914,.109,'dark')
    f.box(x,y+.858,.109,b+.018,.071,.136,limestone)
  }
  for(const [x,b]of [[53.401,.336],[56.004,1.791],[59.918,2.715],
    [63.312,.721],[64.935,.306],[68.353,1.011]])base(x,b)
  for(const [x,b]of [[first,1.197],[second,1.166]]){
    const y=f.grade(x)
    window(f,x,y+1.273,b,1.857,ash,1,true)
    if(x===first)basket(f,x,y+1.478,1.136)
    else{
      for(const s of S)f.bar(x+s*(b*.5-.056),y+2.136,.186,.046,1.837,.046,walnut)
    }
  }
  const q=56.861,h=f.grade(q)
  f.box(q,h+1.805,.149,.123,.327,.089,0xe2ded1)
  f.bar(q,h+1.942,.204,.103,.033,.031,iron)
  for(let j=0;j<3;j++)f.bar(q,h+1.734+j*.048,.199,.071,.019,.021,0x756756)
  // Narrow reveal edge, brass bell and fluted cream jambs between the
  // brown leaves and the second sash. Keep all the lower plinths stepped.
  for(const x of [56.973,58.481,61.343]){
    const z=f.grade(x)
    f.box(x,z+1.557,.111,.101,3.19,.099,ivory)
    f.box(x,z+.337,.145,.145,.748,.139,limestone)
    f.box(x,z+.743,.161,.156,.119,.171,ivory)
  }
  f.ball(58.481,f.grade(58.481)+1.429,.174,.026,.031,.029,0xb09864)
  f.box(63.142,f.grade(63.142)+1.653,.136,.134,.332,.084,iron)
  surface(f,intercom,63.142,f.grade(63.142)+1.501,.186,.109,.294)
  f.box(63.142,f.grade(63.142)+2.223,.118,.307,.295,.089,ash)
  surface(f,lightBox,63.142,f.grade(63.142)+2.091,.179,.276,.261)
  f.box(57.422,Y-.672,.087,7.994,.109,.136,ivory)
  f.box(57.422,Y-.595,.066,7.994,.052,.114,limestone)
  // A flat chamfer cut into each pale beam contrasts with the rounded
  // stone console underneath the later, narrower timber case.
  for(const [x,b,d,j]of [[55.433,3.595,.596,0],[59.916,3.193,.681,1]]){
    casework(f,x,Y+j*.232,b,2.734,0,4,d)
    const v=Y+j*.232+4.047
    window(f,x,v+.31,1.415,2.123,putty,j?1:0)
    annaRail(f,x,v,1.942,j?0x55463b:0x978b78,.648,false)
    casework(f,x,v+4.117,b-.41,2.655,j?2:1,4,.801)
    window(f,x,v+8.398,1.422,2.081,paint,j?0:3)
  }
  for(const y of [Y+3.681,Y+7.81,Y+11.836])f.box(57.949,y,.047,8.712,.177,.108,ivory)
  f.box(62.628,-9.441,.047,.431,17.199,.092,limestone)
  for(const x of [62.467,62.786])f.box(x,-9.447,.093,.047,17.2,.069,ivory)
  annaGrate(f,64.123,f.grade(64.123)+.582,.558,1.159)
  for(const [x,tc]of [[64.458,1],[67.631,2]]){
    const H=-13.83
    for(let j=0;j<(x<66?4:2);j++){
      const y=H+j*3.912
      if((tc===1&&j%2===0)||(tc===2&&j===1))casework(f,x,y,2.339,2.47,tc,3,.713)
      else window(f,x,y+.349,1.191,1.959,tc===1?brown:paint,3)
    }
  }
  // Additional upper room starts well behind the projecting roofs.
  f.box(60.267,1.951,-4.276,10.377,2.576,4.831,limestone)
  f.box(60.267,3.285,-4.276,10.47,.117,4.912,ivory)
  for(const x of [56.058,58.863,61.593,64.411]){
    f.bar(x,2.148,-1.816,.854,.917,.098,ash)
    f.bar(x,2.161,-1.749,.739,.743,.044,0x42443e)
    f.bar(x,2.164,-1.716,.037,.787,.044,almond)
  }
  annaWire(f,[[62.593,-14.742,.139],[64.321,-14.768,.132],
    [66.19,-14.431,.179],[68.378,-14.338,.171]],.015,black,12)
}
const brown=0x6d523e
function middle(f){
  for(const [x,d]of [[67.411,.472],[72.352,.581],[78.758,.72],[83.909,.579]]){
    const y=f.grade(x)
    annaGrate(f,x,y+.582,d,.776,x===72.352?1:0)
  }
  paintedHatch(f,74.482,f.grade(74.482)+.371,.877)
  // The next scarred wall has a narrow opening above a barred vent.
  window(f,72.341,f.grade(72.341)+1.634,.756,1.338,ash,3)
  for(const [x,y,b,t]of [[70.18,-13.101,2.184,1],[73.573,-12.984,2.11,2],
    [76.31,-12.774,2.434,0],[80.804,-12.089,2.199,1]]){
    for(const j of [0,1]){
      const v=y+j*3.84
      if(t===1&&!j||t===2&&j)casework(f,x,v,b,2.418,t,3,.724)
      else{
        window(f,x,v+.108,b*.491,2.067,t===2?walnut:cream,j===0?0:3)
        if(!j)annaRail(f,x,v,b-.389,t===2?iron:0x706259,.617)
      }
    }
  }
  for(const x of [68.719,75.422,82.952]){
    const y=f.grade(x)
    annaPipe(f,x,y,-4.251-y,x>80?0x8a664a:0xb1a289)
  }
  trafficDisc(f,70.717,f.grade(70.717)+3.26,.329,false)
  trafficDisc(f,80.558,f.grade(80.558)+2.872,.316,true)
  lantern(f,77.713,f.grade(77.713)+2.761)
  f.box(77.551,f.grade(77.551)+1.861,.105,.267,.185,.118,iron)
  f.bar(77.551,f.grade(77.551)+1.875,.169,.209,.021,.015,ash)
  // Lighter replacement pier beneath the later iron balcony.
  for(const x of [75.675,77.337]){
    const y=f.grade(x)
    f.box(x,y+1.623,.12,.23,3.419,.159,ivory)
    f.box(x,y+.182,.139,.303,.493,.207,'dark')
  }
  annaWire(f,[[68.316,-14.34,.171],[70.938,-14.109,.142],[75.439,-13.553,.151],
    [80.447,-13.311,.173],[83.261,-12.928,.135]],.013,iron,18)
}
function far(f){
  const e=f.L
  // The long Merchants wall builds its own 4.737 m-deep backing around
  // the corner. Keep the last recessed St Nicholas door clear of that wall.
  for(const [x,y] of [[84.091,-11.866],[87.152,-11.393],[91.807,-11.334],[95.841,-11.334]]){
    for(let j=0;j<(x<85?2:3);j++){
      const v=y+j*3.612
      if(x>86&&x<94&&j<2)casework(f,x,v,2.844,2.378,3,4,.828)
      else{
        window(f,x,v+.192,1.243,2.037,almond,j%2?0:1)
        if(x>94&&!j)annaRail(f,x,v,1.94,iron,.534)
      }
    }
  }
  window(f,89.462,f.grade(89.462)+.937,1.328,1.59,mushroom,1,true)
  annaGrate(f,95.614,f.grade(95.614)+.792,1.129,1.663,1)
  for(const v of [-11.605,-7.927,-4.259]){
    f.box(91.975,v,.078,12.379,.109,.144,limestone)
    f.box(91.975,v+.092,.094,12.379,.088,.181,ivory)
  }
  f.box(90.546,2.122,-7.481,10.493,3.469,4.726,limestone)
  f.box(90.546,3.91,-7.481,10.602,.119,4.783,ivory)
  f.box(e-.361,-6.993,.049,.625,15.514,.104,limestone)
  f.box(e-.351,-14.817,.075,.673,.947,.145,'dark')
  for(const v of [-11.566,-7.894])f.box(e-.364,v,.121,.688,.218,.218,ivory)
  lantern(f,86.061,f.grade(86.061)+3.661)
}
