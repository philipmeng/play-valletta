import * as T from 'three'
import {surface,glass} from './storefront.js'
import {gallery,entry,returns,consoleStone,lintel,rainpipe,lines,house,sash} from './christopher.js'
import {frame,casement,balcony,light,shutter,hinged} from './theatreStreet.js'
import {arc,pediment,crown,pier} from './merchantsStone.js'
import {portFront,portCuts} from './sallyPort.js'

const school=298475114,leBrun=298475104,bull=298475115,consulate=298475113,corner=261426836
const ink=0x262725,pale='light',stone='stone',timber=0x48474d,steel=0x635e61,cream=0xd9c9ae
const green=0x244334,blue=0x344958,brown=0x673c29,S=[-1,1]
const photo=(key,w,h)=>quad=>[key,w,h,quad]
const art=photo('fr-art',500,669),pair=photo('fr-doors',500,669)
const ivory=photo('fr-ivory',500,669),louvre=photo('fr-louvre',500,669)
const ajkla=photo('fr-eagle',500,375),back=photo('fr-bull',500,667)
const doorways=new Map([
  [school+'-4',[[2.746,1.65,.48,4.185],[12.64,2.89,3.35,5.317],[22.55,1.65,.55,3.044]]],
  [school+'-3',[[4.64,1.395,.6,3.09],[13.81,1.296,.77,2.908],[19.26,1.24,.67,2.94],
    [25.68,1.279,.75,2.786],[33.419,1.473,.571,3.04],[40.582,1.354,.79,2.852]]],
  [leBrun+'-2',[[4.922,1.179,.736,2.715],[15.64,1.34,.431,2.709],[24.918,1.364,.458,2.834]]],
  [leBrun+'-0',[[6.839,1.079,.311,2.789]]],
  [consulate+'-2',[[2.142,1.27,.602,3.093],[5.395,1.18,.751,3.13],[8.642,1.319,.649,3.336],
    [11.883,1.255,.521,3.123],[15.453,2.927,.659,3.138],[20.569,1.309,.732,3.218],[24.981,1.298,.488,3.018],
    [30.736,1.436,1.186,3.107],[34.462,1.381,.361,2.951],[40.277,1.268,.514,2.997],[45.742,1.351,.742,2.92],
    [50.234,1.451,.86,2.927],[53.167,1.21,.497,2.901]]],
  [corner+'-2',[[1.892,1.684,.643,3.183],[5.501,1.522,.597,2.965],[10.01,1.424,.992,3.056],[14.267,1.193,.58,2.842]]],
  [bull+'-0',[[3.76,1.424,.51,2.784],[12.65,1.429,.652,2.821],[21.68,1.374,.845,3.228],
    [28.253,3.877,2.632,3.814],[36.82,1.354,.744,2.756],[45.98,1.366,.621,2.753],[54.23,1.218,.71,2.67],
    [60.13,1.287,.611,2.69],[68.756,1.221,.651,2.826],[74.47,1.604,.599,2.9]]]
])
export function forniCuts(id,edge){
  return doorways.get(id+'-'+edge)?.map(([centre,width,depth,height])=>({centre,width,depth,height}))??portCuts(id,edge)
}
export function forniRoofs(id,edge,bays){
  if(id===school&&edge===4)for(const b of bays)b.roof=-4.50
  if(id===school&&edge===3)for(const b of bays.slice(-3))b.roof=-4.50
  if(id===bull&&edge===0)for(const b of bays)b.roof=Math.max(b.roof,b.ground+10.1)
}

// Casa Brunet. The lower gallery bows out in five framed panels, the
// shallower one above sits on four brackets. Both were repainted grey.
function galleryPair(w,f,x){
  const y=-16.14,h=3.088
  const lower=art([111,298,380,299,378,356,110,350])
  const edges=[[-3.275,1.017],[-1.57,1.162],[-.549,1.524],[.549,1.524],[1.57,1.162],[3.275,1.017]]
  for(const u of [-2.801,0,2.801])consoleStone(f,x+u,y-.431,u===0?1.48:.924)
  for(let i=0;i<5;i++){
    const [a,d]=edges[i],[b,e]=edges[i+1],u=x+(a+b)/2
    const face=f.slice(x+a,x+b)
    const from=f.at(x+a,d),to=f.at(x+b,e),yaw=-Math.atan2(to[1]-from[1],to[0]-from[0])
    const len=Math.hypot(b-a,e-d),mid=(d+e)/2
    f.box(u,y+1.482,mid/2-.095,b-a+.04,2.98,mid-.192,ink)
    f.box(u,y-.17,mid/2,b-a+.031,.371,mid+.042,stone)
    const panel={
      box:(c,h,v,l,t,z,m)=>{const r=(c*(b-a)-v*(e-d))/len,s=(c*(e-d)+v*(b-a))/len
        const [X,Z]=f.at(u+r,mid+s);w.box(X,h,Z,l,t,z,m,yaw)},
      solid:(c,h,v,g,m)=>{const [X,Z]=f.at(u-v*(e-d)/len,mid+v*(b-a)/len);w.mesh(g,m,X,h,Z,yaw)}
    }
    panel.box(0,y+h/2,0,len+.03,h,.122,timber)
    const [l,r]=[[114,178],[180,221],[225,267],[271,313],[316,378]][i]
    surface(panel,[...lower.slice(0,3),[l,298,r,298,r,356,l,356]],0,y+1.051,.071,len-.122,1.79)
    glass(w,panel,0,y+1.058,.085,len-.14,1.77)
    for(const s of S)panel.box(s*(len/2-.04),y+h/2,.073,.103,h,.149,timber)
    for(const k of [0,.173,.932,1.039,2.479,2.817,h])panel.box(0,y+k,.073,len+.09,.094,k===h?.42:.17,k===0?pale:k===h?ink:timber)
    frame(panel,0,y+.537,.081,len-.24,.604,.057,steel,.051)
    const radius=Math.min(.247,len*.194)
    panel.solid(0,y+.55,.11,new T.TorusGeometry(radius,.036,5,4).scale(1.148,.708,1),steel)
    face.box(face.L/2,y+h-.031,mid*.51,b-a+.052,.168,mid+.367,ink)
    for(let j=0;j<len/.135;j++)panel.box(-len/2+(j+.33)*.135,y+h+.048,.05,.057,.041,.46,steel)
  }
  for(const s of S){
    f.box(x+s*3.249,y+1.504,.53,.108,3.083,1.144,timber)
    for(const h of [1.072,2.493,2.84])f.box(x+s*3.246,y+h,.523,.191,.079,1.037,steel)
  }
  gallery(w,f,x,-11.86,6.018,2.743,timber,5,1.13,art([137,129,345,129,345,209,136,208]))
  for(let k=-2;k<=2;k++)f.box(x+k*1.202,-11.508,1.214,1.091,.429,.074,timber)
  f.ball(x,-11.544,1.294,.148,.148,.055,steel)
}
function brunet(w,f,doors){
  const {box,L}=f,x=doors[1][0],y=f.grade(x)
  crown(f,0,L,-4.485,.681)
  crown(f,0,L,-12.422,.372)
  for(const s of S){
    const u=x+s*12.034
    pier(f,u,-12.38,7.44,.774,.292)
    for(let j=0;j<13;j++)box(u,-22.72+j*.787,.137,j%2?1.028:1.249,.768,.361,pale)
    const col=x+s*1.918
    pier(f,col,y-.281,-16.648-y,.711,.433)
    box(col,y+.51,.216,1.014,1.497,.718,stone)
    for(let j=0;j<4;j++)box(col,-17.102-j*.091,.447-.043*j,1.147-j*.053,.094,.553,stone)
  }
  for(const u of [2.746,7.669,17.611,22.55]){
    const inner=Math.abs(u-x)<7
    if(inner){
      const b=y+1.386
      casement(w,f,u,b,1.578,3.118,timber,'bars',.123)
      for(const side of S){
        consoleStone(f,u+.732*side,b-.247,.239)
        box(u+side*.917,b+1.51,.147,.179,3.492,.223,pale)
      }
      box(u,b-.134,.172,2.359,.228,.412,pale)
      if(u>x)casement(w,f,u,f.grade(u)+.213,1.358,.817,ink,'bars')
    }else{
      const bay=u<x?doors[0]:doors[2]
      returns(f,bay)
      hinged(f.inset(bay[2]),u,f.grade(u)+.094,1.607,bay[3]-.181,timber)
      if(u>x)casement(w,f,u,-20.985,1.568,2.186,timber,'bars')
    }
    pediment(f,u,-18.129,2.109,.489,false)
    for(const [level,h,b] of [[-15.938,2.769,1.585],[-11.285,2.669,1.691],[-7.877,1.229,1.443]]){
      const attic=h<2
      casement(w,f,u,level,b,h,timber,'pane',.082)
      box(u,level-.161,.136,b+.497,.205,.494,pale)
      for(const side of S)box(u+side*(b/2+.11),level+h/2,.154,.153,h+.101,.291,stone)
      if(level===-11.285)pediment(f,u,level+h+.349,2.283,.591,true)
      else arc(f,u,level+h-.038,.142,b+.064,.233,.171,.274,pale)
    }
  }
  const foyer=doors[1],inside=f.inset(foyer[2])
  returns(f,foyer)
  for(let i=0;i<5;i++)box(x,y+.093+i*.112,-.314-i*.273,2.881,.186,.288,i%2?pale:'paving')
  for(const s of S)box(x+1.377*s,y+2.705,-1.763,.115,5.178,3.21,stone)
  box(x,y+2.552,-3.292,2.806,5.117,.104,ink)
  casement(w,inside,x,y+.642,2.353,3.407,timber,'pane',.281)
  box(x,y+4.366,-.316,2.904,.152,.178,timber)
  box(x,y+3.281,-.181,2.892,.117,.096,steel)
  for(const s of S)box(x+s*1.414,y+2.327,-.213,.111,4.651,.144,timber)
  const emblem=art([206,45,274,46,282,119,195,119])
  surface(f,emblem,x,-8.47,.197,2.945,2.473,(u,v)=>.281*Math.sin(u*Math.PI)*Math.sin(v*Math.PI))
  galleryPair(w,f,x)
}

// Looking uphill on Old Bakery. The two cream galleries and the group
// of entrances beneath the tall paired balconies overlap in frames 07–10.
function across(w,f,doors,top){
  const {box,grade,L}=f
  const ironwork=pair([124,152,214,182,211,248,121,216])
  const ornate=pair([138,44,187,69,186,129,133,103])
  const oldWhite=ivory([220,170,413,203,412,266,222,240])
  const faded=louvre([118,296,223,274,225,342,118,358])
  const carved=ivory([282,312,325,316,303,363,282,359])
  const rear=top+1.571
  box(8.979,(top+rear)/2-.08,-1.194,17.958,rear-top+.218,2.537,stone)
  const base=grade(9.433)+3.898
  const ledge=base+4.327
  crown(f,0,17.961,rear,.459)
  for(const h of [base-.265,ledge-.312,ledge+3.797])box(9.039,h,.103,17.945,.161,.265,stone)
  for(const [i,u] of [2.142,5.395,8.642,11.883,15.453].entries()){
    const g=i===0||i===3,m=i<2?0x19282a:i===3?0xbcaa97:blue
    const [x,b,d,h]=doors[i]
    entry(f,doors[i],i===4?brown:m,i!==4)
    if(i===4)shutter(f.inset(d),x,grade(x)+.133,b-.086,h-.151,0x744938)
    if(g){
      arc(f,x,grade(x)+h,.162,b,.219,.138,.302,pale)
      for(let k=0;k<2;k++)gallery(w,f,u,k?ledge:base,2.747,3.027,m,4,.951,i===0?ironwork:null)
    }else for(const y of [base,ledge]){
      sash(w,f,u,y+.193,m,i===4&&y===ledge,1.584,2.742)
      if(i<3)surface(f,pair([210,365,246,374,245,461,212,456]),u,y+.205,.193,1.498,2.68)
    }
    const high=ledge+4.279
    box(u,high+1.389,.087,1.638,2.946,.172,pale)
    surface(f,ornate,u,high,.182,1.538,2.929)
    for(const s of S)box(u+.868*s,high+1.39,.177,.207,3.015,.199,stone)
    pediment(f,u,high+3.057,1.931,.442,true)
    if(g){
      balcony(f,u,high,1.897,.694,ink)
      for(let j=-3;j<=3;j++)f.solid(u+j*.241,high+.483,.71,new T.TorusGeometry(.107,.013,4,12).scale(1,2.46,1),ink)
    }
  }
  for(const [i,door] of doors.slice(5).entries())entry(f,door,[green,brown,blue,0x474d50,green,0x856451,blue,green][i],i!==0)
  const low=grade(23)+3.455
  gallery(w,f,22.996,low+3.098,4.427,2.794,cream,6,.982,oldWhite)
  for(const u of [21.195,22.385,23.575,24.765])surface(f,carved,u,low+2.036,1.015,.405,.824)
  casement(w,f,20.569,low+.018,1.017,1.966,ink,'bars')
  balcony(f,20.569,low,1.229,.548,ink,true)
  casement(w,f,24.981,low+.102,1.508,2.182,cream)
  balcony(f,24.981,low,2.419,.863,0xe5e3d7,true)
  for(const u of [19.396,26.387])sash(w,f,u,low+3.679,brown,false,.894,1.984)
  shutter(f,22.821,grade(22.821)+.051,.906,2.051,0x7a6b5b)
  casement(w,f,22.821,grade(22.821)+2.365,.817,.691,ink,'bars')
  // The arched door, worn box and broad four-panel gallery share an axis.
  const y=grade(34.46)+3.198
  for(const side of S)box(34.462+side*.796,grade(34.462)+1.676,.101,.206,3.471,.228,pale)
  arc(f,34.462,grade(34.462)+2.961,.154,1.363,.556,.172,.299,pale)
  casement(w,f,34.462,y+.024,1.183,2.171,green)
  balcony(f,34.462,y,1.631,.543,ink)
  gallery(w,f,34.462,y+2.759,2.303,2.449,0x97846e,3,.851,faded)
  gallery(w,f,34.462,y+5.477,4.67,2.671,cream,6,1.069,louvre([89,154,283,117,283,179,82,215]))
  for(const v of [y+.241,y+3.519,y+5.972])sash(w,f,30.736,v,0x82745f,false,1.019,1.699)
  pediment(f,30.736,y+.149,1.873,.572,false)
  // Keep the address of the consulate separate from the neighbouring kiosk.
  box(29.499,grade(29.499)+1.913,.095,.671,.454,.106,0xb6a16c)
  for(const [offset,height,colour] of [[.054,.108,0xefc74d],[-.027,.054,0x19437b],[-.081,.054,0x972625]]){
    box(29.5,grade(29.5)+1.913+offset,.156,.393,height,.016,colour)
  }
  house(w,f,37.296,43.619,top,0x73503c,[38.822,41.742],['or','gs','ss'])
  house(w,f,43.619,L,top,0x48504a,[45.742,49.775,53.167],['gso','rrs','ssg'])
  casement(w,f,43.051,grade(43.051)+1.201,.927,1.301,ink,'bars')
  shutter(f,38.219,grade(38.219)+.127,1.703,2.481,green)
  for(const u of [17.846,27.736,37.211])rainpipe(f,u,top)
  for(const [a,b] of [[.1,16.909],[18.318,27.331],[27.342,37.182],[37.308,L]])lines(f,a,b,3.111)
  for(const u of [18.429,42.262])light(w,f,u,grade(u)+3.715,.669)
}
function shortCorner(w,f,doors,top){
  const {grade,L,box}=f,b=grade(10.01)+3.523
  for(const [i,j] of doors.entries())entry(f,j,i===2?ink:brown,i===2)
  house(w,f,0,7.289,top,0x3a5555,[1.892,5.501],['rs','go','ss','sr'])
  const y=b+3.05
  // Keep the limewash between jambs, leaving the doors in their returns.
  for(const [a,c] of [[7.289,9.297],[10.723,13.665],[14.87,L]]){
    const lo=grade((a+c)/2)-.391
    box((a+c)/2,(b+lo)/2,.084,c-a,b-lo,.081,pale)
  }
  casement(w,f,10.01,b+.027,1.097,2.121,brown)
  balcony(f,10.01,b,1.275,.572,ink)
  casement(w,f,14.268,b+.443,.861,1.106,brown,'bars')
  sash(w,f,14.268,y+.358,brown,false,1.192,2.224)
  gallery(w,f,10.01,y,2.338,2.609,0x874a2d,4,.885,['dn-corner',500,669,[72,313,121,300,121,350,70,366]])
  for(const x of [8.277,12.318,15.388])sash(w,f,x,y+3.764,brown,false,1.017,1.795)
  crown(f,7.299,L,top,.351)
  lines(f,7.13,L,3.257)
  rainpipe(f,7.45,top)
}

export function plant(w,f,u,d,size){
  const [x,z]=f.at(u,d),y=w.ground(x,z),r=size*.224
  w.cyl(x,y+r,z,r,r*.689,r*1.88,0x985438,13)
  w.cyl(x,y+1.91*r,z,r*1.054,r*1.071,r*.166,0xb6754c,13)
  w.cyl(x,y+2*r,z,r*.939,r*.879,.028,0x372f27,13)
  w.block(x,z,1.65*r,1.65*r,f.yaw)
  for(let j=0;j<15;j++){
    const h=(.3+.029*j)*size,a=j*2.399
    const g=new T.SphereGeometry(.054*size,5,4).scale(.83,h/(.105*size),.36)
    g.translate(0,h/2,0).rotateZ(.241+(j%6)*.183).rotateY(a)
    w.mesh(g,[0x324736,0x426348,0x5d7345][j%3],x,y+r*1.76,z)
  }
}
function eagle(w,f,doors,id,edge,bays){
  const east=id===school,lower=edge===2
  const {grade,box}=f
  const top=u=>bays[Math.min(bays.length-1,Math.floor(u*bays.length/f.L))].roof
  for(const [i,bay] of doors.entries()){
    const [u,b,d,h]=bay,y=grade(u),m=east?[0x93816c,blue,brown,green,0x605446,blue][i]:i===1?green:0x606e74
    entry(f,bay,m,!(i%2))
    if(east&&i===0){
      surface(f.inset(d),back([334,408,360,419,359,560,331,530]),u,y+.143,.259,b-.138,h-.311)
      arc(f,u,y+2.754,.173,b,.523,.227,.32,stone)
      for(const a of S)box(u+a*.816,y+1.341,.117,.22,2.765,.371,stone)
      casement(w,f,u+2.258,y+1.169,.734,1.118,ink,'bars')
    }
    if(east&&i===1){
      surface(f.inset(d),ajkla([144,298,176,283,176,370,143,370]),u,y+.094,.255,b-.138,h-.182)
      light(w,f,u-1.139,y+2.734,.419)
    }
    for(let j=0,base=y+3.692;base<top(u)-2.236;j++,base+=3.716){
      if(j===0&&i===3&&east)gallery(w,f,u,base,1.806,2.403,green,3,.737)
      else{
        const width=j>0?1.228:.966
        casement(w,f,u,base,width,1.966,m,i===2?'bars':'pane')
        if(east&&j===0&&i===1)surface(f,ajkla([123,3,162,1,168,134,124,123]),u,base+.047,.213,width-.127,1.876)
        if(!j&&((east&&i===2)||(lower&&i===0)))balcony(f,u,base,1.573,.694,ink)
      }
    }
  }
  if(east){
    for(const u of [1.263,9.112,16.31,22.131,30.091,37.9]){
      const y=grade(u)
      casement(w,f,u,y+1.084,.903,1.224,ink,'bars')
      if(u<22)rainpipe(f,u+.704,top(u))
    }
    for(const [u,s] of [[2.14,.683],[2.879,.78],[3.478,.827],[14.929,1.499],[20.416,.809],[21.219,1.033],[22.04,.918],[29.77,1.489],[31.401,1.177]])plant(w,f,u,.376,s)
    lines(f,.244,12.718,3.027);lines(f,13.02,29.24,3.199)
  }else{
    for(const u of lower?[8.573,9.846,19.756,28.154]:[1.471,10.621]){
      const y=grade(u)
      box(u,y+1.918,.103,.128,3.908,.161,pale)
      if(u===9.846||u===1.471)light(w,f,u,y+3.385,.424)
    }
    if(lower)for(const [u,s] of [[4.037,1.002],[7.492,1.3],[13.594,.966],[17.34,1.384]])plant(w,f,u,.411,s)
  }
}
function overhead(w,front){
  // The two smaller ribs are visible from the planted landing looking up.
  const f=front([707.43,-115.371],[713.139,-115.627]),x=f.L/2
  const spring=f.grade(x)+4.03,h=1.021,top=-9.912
  arc(f,x,spring,-2.51,f.L,h,.608,5.12,stone,28)
  for(const side of S){
    const a=x+side*f.L/2
    f.box(a,spring+.792,-2.459,.903,1.618,4.996,stone)
    f.box(a-side*.074,spring-.167,-2.467,.267,.304,5.111,pale)
    for(const z of [-7.622,-11.338]){
      const left=707.432,rt=713.052
      const cross=front([left,-115.4+z],[rt,-115.4+z])
      if(side===1)arc(cross,cross.L/2,spring-.751,.021,cross.L,1.106,.281,.52,stone)
    }
  }
  // Fill the spandrels into the jambs, including on the uphill face.
  const spandrel=new T.Shape()
  spandrel.moveTo(-x,1.671);spandrel.lineTo(x,1.671);spandrel.lineTo(x,0)
  for(let j=0;j<=28;j++){
    const a=Math.PI*j/28
    spandrel.lineTo((x+.004)*Math.cos(a),h*Math.sin(a))
  }
  spandrel.closePath()
  f.solid(x,spring,-5.039,new T.ExtrudeGeometry(spandrel,{depth:4.993,bevelEnabled:false}),stone)
  const roof=spring+h+.495
  f.box(x,(roof+top)/2,-2.414,f.L+.013,top-roof+.189,4.983,stone)
  surface(f,['fr-arch',500,669,[156,4,305,5,328,283,155,297]],x,roof+.082,.112,f.L-.067,top-roof-.103)
  const base=top-2.714
  for(const s of S){
    f.box(x+s*1.089,base+.84,.223,.482,1.711,.176,0x4d483e)
    for(let j=0;j<18;j++)f.box(x+s*1.089,base+.065+j*.093,.34,.424,.041,.059,0x656154,0,.421)
  }
  f.box(x,base-.117,.221,2.671,.173,.498,pale)
  // Continue the inside return above the arch rather than leaving a
  // blank sheer face when the player looks back up from the landing.
  const inside=front(f.at(f.L,-4.987),f.at(0,-4.987))
  casement(w,inside,x,base-.403,1.48,1.83,0x645448,'blind',.141)
  lintel(inside,x,base+1.691,1.623)
  crown(f,0,f.L,top,.299)
  const cross=front([704.97,-137.9],[712.926,-137.44])
  const y=w.ground(710,-137.6)+6.221
  // The east wall steps back. Seat the wire in the wall at both ends,
  // with a shallow sag down to the lamp clamp.
  const clamp=4.648
  for(const [end,lift] of [[-.22,.28],[8.466,.187]]){
    const run=end-clamp,steps=6
    for(let j=0;j<steps;j++){
      const a=j/steps,b=(j+1)/steps,rise=lift*(b*b-a*a)
      cross.box(clamp+run*(a+b)/2,y+lift*(a*a+b*b)/2,0,Math.hypot(run/steps,rise)+.009,.031,.032,ink,Math.atan(rise*steps/run))
    }
  }
  cross.column(clamp,y-.233,0,.037,.034,.477,ink)
  cross.column(4.648,y-.549,0,.166,.352,.209,ink)
  cross.ball(4.648,y-.675,0,.181,.142,.181,0xffedc2)
}

function designCluster(w,f,doors,bays){
  const {grade,box,L}=f
  for(const [i,bay] of doors.entries()){
    const [u,b,d,h]=bay,y=grade(u)
    if(i===3){
      // The lettering is cut into the stone above the opening, with
      // upright panels and a recessed lit doorway between the pipes.
      returns(f,bay)
      box(u,y+1.892,-d+.061,b-.072,3.778,.17,0x706457)
      const detail=back([101,193,174,189,174,430,105,427])
      surface(f,detail,u,y+.067,-d+.177,b-.141,h-.096)
      surface(f,back([99,229,173,230,171,283,104,287]),u,y+h+.224,.089,3.781,1.321)
      for(const s of S){
        f.column(u+s*2.071,y+2.135,.166,.079,.081,4.318,0xb1a281)
        for(let j=0;j<5;j++)box(u+s*2.071,y+.439+j*.78,.17,.223,.069,.166,pale)
      }
      continue
    }
    entry(f,bay,i%3===1?blue:i%3===2?cream:green,i%2===0)
    const high=bays[Math.floor(u*bays.length/L)].roof
    for(let j=0;j<3;j++){
      const v=y+3.526+j*3.156
      if(v>high-2.24)break
      if(!j&&[1,4,7].includes(i))gallery(w,f,u,v,2.514,2.579,i===4?blue:cream,4,.769)
      else casement(w,f,u,v,1.139,1.943,cream)
    }
    if(i===7)balcony(f,u,y+6.671,2.711,.649,ink)
  }
  for(const x of [1.457,6.462,9.588,15.422,18.63,24.075,32.858,40.828,43.311,49.697,56.921,64.122,71.606,76.474]){
    const y=grade(x)
    casement(w,f,x,y+.807,.988,1.563,blue,'bars')
    casement(w,f,x,y+4.02,1.118,1.739,blue)
  }
  for(const k of [7.744,19.612,31.207,47.651,66.723])rainpipe(f,k,grade(k)+9.387)
  for(const [a,b] of [[.121,14.846],[17.913,25.189],[31.011,42.491],[52.067,76.926]])lines(f,a,b,3.167)
}
function blueReturn(w,f,bays){
  const paint=0x225770,ref=f.grade(7),y=ref+4.167
  const photo=['fr-end',500,369,[377,242,477,244,472,314,376,312]]
  for(const x of [2.49,6.996,11.612]){
    casement(w,f,x,y+3.728,1.554,2.268,paint)
    if(x!==6.996)casement(w,f,x,y,.994,2.292,paint,'bars')
    casement(w,f,x,f.grade(x)+1.123,1.239,1.969,ink,'bars')
  }
  gallery(w,f,6.996,y,4.223,2.813,paint,6,.931,photo)
  crown(f,0,f.L,y+7.069,.326)
  f.box(6.996,y+6.373,-.591,f.L,1.404,1.374,stone)
  for(const bay of bays)bay.roof=y+7.069
}
export function forniFront(w,f,id,edge,top){
  const doors=doorways.get(id+'-'+edge)
  if(id===school&&edge===4)brunet(w,f,doors)
  else if(id===consulate&&edge===2)across(w,f,doors,top)
  else if(id===corner&&edge===2)shortCorner(w,f,doors,top)
  else if((id===school&&edge===3)||(id===leBrun&&(edge===2||edge===0)))eagle(w,f,doors,id,edge,top)
  else if(id===bull&&edge===0)designCluster(w,f,doors,top)
  else if(id===bull&&edge===1)blueReturn(w,f,top)
  else return portFront(w,f,id,edge,top)
  return true
}
export function forniStreets(w,front){
  overhead(w,front)
}
