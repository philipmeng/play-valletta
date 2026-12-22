// The two sides of the Windmill Street bend, the buildings below Spencer's
// memorial and the tiny red-roofed building at sea level. Local heights.
import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc,pediment} from './merchantsStone.js'
import {annaDoor,annaWire,annaPipe,annaGrate,annaUnit} from './annaStreet.js'
import {sash,gallery,ledge,metal} from './ursulaCentral.js'

const flats=400118160,four=945767359,battery=372943040,shore=230189279
const S=[-1,1],pi=Math.PI,stone='stone',light='light',aged='dark'
const pine=0x143a30,dark=0x1a2424,blue=0x255085,grey=0x81877f,umber=0x68513e
const ivory=0xdedacb,bronze=0x6f5538,steel=0x445352,ash=0xaca290
const green=q=>['wm-green',1280,1919,q],court=q=>['wm-piazza',960,1197,q]
const store=q=>['wm-rampart',1280,956,q]
const plan={}
function row(id,e,roof,open=[]){
  plan[id*10+e]={roof,doors:open.map(([centre,width,depth,height,c,r=0,kind])=>
    ({centre,width,depth,height,c,r,kind}))}
}
// The little side alley is folded into the mapped block. The recess gives
// it visible side walls while preserving the original collision perimeter.
row(flats,0,16.13,[[5.73,1.492,.737,3.424,0xa79882],[9.458,2.029,2.016,3.235,umber,.545,'stable'],
 [12.849,2.424,6.791,16.943,dark,0,'sqaq'],[16.335,1.16,.628,2.978,dark],
 [18.383,1.16,.648,2.992,dark],[23.58,1.58,.854,3.223,steel,.34],
 [32.334,1.48,.803,3.006,umber],[35.447,1.314,.605,2.944,ivory]])
row(flats,1,16.13,[[9.534,1.695,.687,3.438,umber,.743]])
row(flats,2,15.87,[[1.888,1.436,.708,3.423,0x826d53],[4.877,1.904,.85,3.523,0x9a8561,.752],
 [7.932,1.417,.748,3.483,0x1172a7,0,'blue']])
row(flats,3,15.87)
row(flats,4,15.87,[[5.919,2.425,.778,2.737,0x47403b]])
row(flats,5,13.36,[[3.248,1.594,.681,2.993,ivory],[8.496,1.344,.645,2.928,steel]])
row(flats,6,[13.36,16.119,16.119,16.119,16.119],[[7.642,1.574,.698,3.01,grey],
 [15.354,1.414,.775,3.199,0x797970,.564]])
row(flats,7,[16.119,16.119,16.405,16.405,16.405,17.866,17.866,17.866,16.13,16.13],[
 [6.827,1.501,.65,3.001,0x296385,0,'gate-blue'],[10.728,1.749,.889,3.341,pine,.861],
 [18.245,1.675,.814,3.532,pine,.833],[21.875,1.691,.717,3.444,ivory,.817],
 [26.882,1.294,.805,3.244,blue,.608],[30.131,1.23,.689,3.098,grey,.558],
 [36.977,1.447,.675,3.138,umber,.433]])
row(four,7,[7.196,7.196,7.196,7.196,5.142,5.142],[[20.825,6.316,2.724,2.571,steel,0,'lobby']])
row(four,0,5.142)
row(four,1,5.142)
for(const e of [2,3,4,5,6])row(four,e,7.196)
row(battery,0,-8.693,[[3.234,1.229,.77,2.66,umber]])
row(battery,1,-8.693,[[5.751,1.407,.578,2.452,steel],[16.631,3.146,.608,3.162,0x254a3e,0,'gate']])
row(battery,2,-5.829,[[1.392,.986,.562,2.302,0x4f2423,0,'red']])
row(battery,3,-5.829)
row(battery,4,-5.829)
row(battery,5,[-5.829,-5.829,-8.693,-8.693,-8.693,-8.693])
for(const e of [0,1,2,3])row(shore,e,-33.741)
export function windmillCuts(id,e){return plan[id*10+e]?.doors}
export function windmillRoofs(id,e,bays){
  const p=plan[id*10+e]
  if(p)for(const [i,bay]of bays.entries())bay.roof=Array.isArray(p.roof)?p.roof[i]:p.roof
}
function text(f,x,y,d,b,h,name,colour,bg,side=false){
  const a=document.createElement('canvas');a.width=384;a.height=216
  const k=a.getContext('2d')
  k.fillStyle=bg;k.fillRect(0,0,384,216);k.textAlign='center';k.textBaseline='middle'
  k.fillStyle=colour;k.font='bold 128px Georgia';k.fillText(name,192,111,355)
  const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
  const m=new T.MeshLambertMaterial({map}),g=name==='GUINNESS'?new T.CircleGeometry(b*.51,24):new T.PlaneGeometry(b,h)
  if(side)for(const s of S)f.solid(x+.042*s,y,d,g.clone().rotateY(pi/2*s),m)
  else f.solid(x,y,d,g,m)
}
function volute(f,x,y,d,rich=false){
  const p=new T.Shape()
  p.moveTo(0,0);p.lineTo(0,-.641);p.lineTo(.136,-.641)
  p.bezierCurveTo(.276,-.29,d-.104,-.535,d,-.071);p.lineTo(d,0);p.closePath()
  f.solid(x+.138,y,0,new T.ExtrudeGeometry(p,{depth:.276,bevelEnabled:false,curveSegments:6}).rotateY(-pi/2),light)
  f.box(x,y-.043,d*.494,.358,.113,d+.041,stone)
  if(rich){
    const patch=green([223,469,292,489,291,551,225,532])
    for(const s of S){
      const p=new T.PlaneGeometry(d*.787,.371,5,4)
      const uv=p.attributes.uv
      for(let i=0;i<uv.count;i++)uv.setXY(i,(222+67*uv.getX(i))/1280,1-(546-74*uv.getY(i))/1919)
      f.solid(x+s*.143,y-.231,d*.469,p.rotateY(s*pi/2),'wm-green')
    }
    surface(f,patch,x,y-.355,d-.038,.254,.297)
  }
}
function capping(f,l,r,y){
  ledge(f,(l+r)/2,y-.148,r-l,.369)
  f.box((l+r)/2,y+.124,.065,r-l,.458,.204,stone)
  f.box((l+r)/2,y+.372,.093,r-l,.112,.308,light)
}
function ironwork(f,x,y,b,d,c=dark,ornate=false){
  const z=d+.026
  for(const s of S)f.bar(x+b/2*s,y+.985,d/2,.054,.061,d,c)
  for(const v of [.085,.926,.992])f.bar(x,y+v,d,b,.039,.042,c)
  const n=Math.ceil(b/.344)
  for(let j=0;j<=n;j++){
    const u=x-b*.5+b*j/n
    f.bar(u,y+.507,d,.024,.996,.028,c)
    if(j===n)continue
    f.solid(u+b/(2*n),y+.503,z,new T.TorusGeometry(.132,.011,4,12).scale(1,2.813,1),c)
    if(ornate)for(const s of S)f.solid(u+b/(2*n),y+.506+s*.201,z,
      new T.TorusGeometry(.079,.011,4,9),c)
  }
  for(const s of S)for(let j=0;j<5;j++)f.bar(x+s*b/2,y+.499,d*j/5,.026,1,.031,c)
}
function ledgeRail(f,x,y,b,d,c,n){
  f.box(x,y-.126,d/2,b+.124,.252,d+.106,stone)
  f.box(x,y-.052,d/2,b+.181,.081,d+.182,light)
  ironwork(f,x,y,b,d,c,true)
  for(let j=0;j<n;j++)volute(f,x+(j/(n-1)-.5)*(b-.33),y-.224,d,true)
}
function fan(f,x,y,b,h,c){
  const r=b*.5
  sash(f,x,y,b,h-r,c,'l')
  const v=y+h-r
  f.solid(x,v,.222,new T.CircleGeometry(r,18,0,pi),0x232928)
  arc(f,x,v,.149,b,r,.147,.251,light)
  arc(f,x,v,.251,b-.037,r-.016,.057,.037,c)
  for(let i=-4;i<=4;i++){
    const a=i*.3142
    f.bar(x+Math.sin(a)*r*.468,v+Math.cos(a)*r*.468,.249,.019,r*.95,.031,c,-a)
  }
}
// Two opened leaves, chalkboards and opposite hanging signs at the pub.
function stable(f,o){
  const {centre:x,depth:d,width:b,height:h}=o,y=f.grade(x)
  f.box(x,y+.043,-d/2,b,.097,d+.178,'paving')
  f.box(x,y+h*.5,.002-d,b,h,.085,0x191818)
  for(let j=0;j<4;j++){
    const Y=y+.598+.376*j
    f.box(x,Y,-d+.174,b-.216,.056,.295,umber)
    for(let k=0;k<8;k++){
      const u=x-.732+.199*k,m=[0x373f30,0x553624,0x745527][(j+k)%3]
      f.column(u,Y+.116,.229-d,.045,.05,.162,m,6)
      f.bar(u,Y+.228,.229-d,.044,.08,.039,m)
      f.bar(u,Y+.111,.28-d,.071,.061,.013,ash)
    }
  }
  f.box(x,y+.581,-1.22,b-.117,1.08,.365,umber)
  f.box(x,y+1.142,-1.196,b-.109,.077,.485,0xab7843)
  for(const s of S){
    const u=x+s*(b*.72)
    f.box(u,y+1.377,.12,b*.447,2.605,.126,0x86512d)
    for(const Y of [.745,1.982])f.bar(u,y+Y,.187,.716,1.069,.047,0x643c25)
    f.box(u,y+1.626,.218,.623,.948,.039,s===1?0x235145:0x3a3028)
    for(let i=0;i<8;i++)f.bar(u,y+1.922-i*.072,.24,.308+.131*Math.cos(i),.012,.011,ivory)
    f.box(x+s*(b*.5+.012),y+1.393,.033,.118,2.875,.203,stone)
    const X=x+s*1.101
    f.bar(X,y+3.467,.42,.056,.054,.806,dark)
    if(s===1)f.solid(X,y+3.124,.623,new T.CylinderGeometry(.372,.372,.078,22).rotateZ(pi/2),dark)
    else f.bar(X,y+3.124,.623,.078,.57,.711,0xce8c2a)
    text(f,X,y+3.124,.623,.684,.551,s===1?'GUINNESS':'CISK',s===1?'#f2e7cd':'#96271b',s===1?'#202223':'#e4ab41',true)
  }
  f.box(x,y+2.953,.045,b,.625,.112,0x484436)
  arc(f,x,y+2.722,.129,b,.563,.101,.186,light)
  text(f,x,y+2.957,.11,1.484,.311,'The Stable','#e9ca87','#34352e')
}
function alley(f,o){
  const {centre:x,depth:d,width:b}=o,y=f.grade(x)
  f.box(x,y+.018,-d*.5,b,.106,d+.051,'paving')
  f.box(x,y+7.93,-d+.109,b,16.032,.204,0x48443d)
  for(let j=0;j<4;j++){
    f.box(x,y+1.573+3.654*j,-d+.241,1.193,2.377,.15,0x262b27)
    if(j)f.box(x,y+1.28+3.654*j,-d+.501,1.682,1.706,.742,j===2?0x795238:0x6e6b5d)
    for(const s of S)f.box(x+s*(b/2-.131),y+2.933+j*3.468,-d*.661,.264,.103,d*.661,aged)
  }
  for(const [z,Y,m]of [[-1.393,3.483,ash],[-2.62,7.122,ivory],[-4.371,10.66,0xa76e41]]){
    f.box(x+.823,y+Y,z,.792,1.961,1.413,m)
    f.box(x+.83,y+Y+.259,z+.716,.716,1.239,.021,0x414949)
    f.box(x+.83,y+Y+1.056,z,.873,.131,1.52,m)
  }
  annaWire(f,[[x-b/2,y+4.482,0],[x,y+4.26,.08],[x+b/2,y+4.72,0]])
}
function sappers(f){
  // Two green cases below three worn sage ones, then a full-width iron rail.
  annaGrate(f,2.011,f.grade(2)+.895,1.71,1.944,1)
  for(const [x,b]of [[2.176,3.098],[5.73,2.625],[9.458,3.095]]){
    if(x===5.73)sash(f,x,4.662,1.297,2.141,grey)
    else gallery(f,x,4.519,b,pine,4,2.804,.792)
    gallery(f,x,8.027,b,grey,x===5.73?3:4,2.671,.78)
    sash(f,x,11.891,1.517,2.696,umber,'d')
    ledge(f,x,14.726,1.999)
  }
  ledgeRail(f,5.815,11.814,10.217,.804,0x443626,10)
  for(const x of [.264,11.332]){
    f.box(x,8.207,.087,.475,14.855,.213,stone)
    for(const y of [7.91,15.266])ledge(f,x,y,.788,.394)
  }
  annaPipe(f,7.263,f.grade(7.263),15.992,0x643827)
  // Pale office skin, paired narrow staircase lights, three blue cases.
  gallery(f,17.329,3.086,4.239,blue,5,2.752,.823)
  for(const y of [3.11,7.013])gallery(f,23.58,y,2.84,0x1a395c,3,2.766,.8)
  for(const y of [f.grade(20.8)+.16,2.606,4.31])sash(f,20.787,y,.633,1.162,grey)
  for(const x of [30.083,38.742])annaGrate(f,x,f.grade(x)+.821,1.044,1.802)
  for(const x of [17.306,20.789,26.28,31.367,34.83,38.668]){
    sash(f,x,7.175,1.321,2.448,steel)
    ledge(f,x,9.886,1.82,.281)
    if(x>27)sash(f,x,2.131,1.37,2.473,x<33?ivory:umber)
  }
  metal(f,31.373,2.104,2.125,ivory,.69,true)
  for(const x of [16.026,18.783,21.573,25.446,31.321,34.815,38.612])
    sash(f,x,12.286,1.281,2.047,steel)
  annaPipe(f,28.308,-1.079,16.211,ash)
  annaWire(f,[[14.065,5.193,.138],[18.451,4.827,.044],[22.226,4.708,.102],[28.26,5.398,.184],[34.673,4.895,.073],[41.445,4.608,.118]],.021,0x383b35,24)
}
const blueDoor=court([681,710,722,711,723,808,680,803])
const caseIvory=court([572,608,660,608,660,675,571,676]),caseOld=court([574,471,655,463,655,538,574,546])
const bottomPanel=court([575,643,656,642,656,672,574,672])
function littleCourt(f){
  gallery(f,2.177,1.319,2.798,ivory,4,2.434,.721)
  surface(f,court([274,514,352,527,352,619,274,610]),2.177,1.372,.792,2.727,2.334)
  sash(f,2.177,-.684,2.171,1.56,grey)
  for(let i=0;i<4;i++)f.box(2.177,-1.647+i*.248,.193,2.208+i*.136,.236,.346,stone)
  sash(f,2.177,5.359,1.121,2.628,steel)
  sash(f,2.177,9.287,.863,.943,steel)
  sash(f,2.177,12.724,1.297,2.103,steel)
  annaUnit(f,3.842,3.363,.242)
  annaPipe(f,.402,f.grade(.402),16.566,0x65523b)
  for(const x of [5.582,9.536,12.627]){
    if(x!==9.536)annaGrate(f,x,-1.84,1.149,1.811)
    for(const Y of [.919,5.184,10.348]){
      if(x===9.536){
        sash(f,x,Y,2.177,3.278,steel)
        if(Y<8)metal(f,x,Y,2.923,dark,.672)
        if(Y===5.184)arc(f,x,Y+3.389,.136,2.789,.908,.173,.25,light)
      }else sash(f,x,Y,1.175,2.498,grey)
    }
  }
  annaWire(f,[[.171,4.626,.16],[1.264,4.166,.112],[4.051,4.352,.129],[9.1,4.104,.093],[14.19,4.182,.146]])
}
function fiveStorey(f,e){
  const b=f.L
  if(e===2){
    for(const x of [1.89,7.932])pediment(f,x,f.grade(x)+3.676,1.733,.371,true,.263)
    for(const s of S){
      const x=4.877+s*1.081
      f.column(x,-2.232,.196,.13,.169,3.419,stone)
      for(const v of [-3.821,-.512])f.box(x,v,.222,.436,.178,.438,light)
    }
    f.box(7.968,-4.771,.106,3.293,.94,.204,0x729a9e)
  }else{
    for(const x of [1.928,5.612,9.462]){
      sash(f,x,-3.833,1.375,2.323,blue,'l')
      for(let i=-3;i<=3;i++)f.bar(x+i*.169,-2.677,.239,.022,2.227,.017,0x273d55)
    }
    f.box(5.904,-4.453,.067,b-.084,.446,.131,0x78a0a4)
  }
  // Only the first part of each balcony turns the corner. The back of
  // the return has simple casements in exposed limestone.
  for(let j=0;j<4;j++){
    const y=.182+j*3.859,c=j===0?ivory:0xb4a284,rail=j===0||j===3?ivory:0x675443
    if(e===2){
      gallery(f,4.877,y,2.904,c,4,2.491,.851)
      surface(f,j?caseOld:caseIvory,4.877,y+.054,.951,2.813,2.376)
      surface(f,bottomPanel,4.877,y+.033,.956,2.816,.687)
      for(const x of [1.889,7.921])sash(f,x,y+.023,1.375,2.226,c,'l')
      f.box(b/2+.447,y-.112,.449,b+.974,.219,.954,stone)
      for(const [l,r] of [[.116,3.396],[6.327,b+.872]])ironwork(f,(l+r)/2,y,r-l,.877,rail)
      for(let i=0;i<9;i++)volute(f,.426+i*1.116,y-.173,.811)
    }else{
      f.box(1.005,y-.111,.439,2.074,.216,.922,stone)
      // Forward end at -0.84 is shared with the long parapet on edge 2.
      ironwork(f,.574,y,2.886,.828,rail)
      volute(f,.631,y-.171,.792)
      volute(f,1.68,y-.171,.792)
      for(const x of [1.349,5.594,9.47])sash(f,x,y+.055,x===1.349?1.027:1.35,x===1.349?2.306:1.955,ash,'l')
    }
  }
  const U=e===2?b-.286:.297
  for(let j=0;j<35;j++)f.box(U,-4.027+(j+.5)*.561,.115,.607,.541,.247,stone)
  for(let j=0;j<b/.385;j++)f.box(.18+j*.385,15.404,.171,.204,.253,.343,light)
  ledge(f,b/2,15.692,b,.447)
}
function northReturns(f,e){
  if(e===4){
    for(const y of [-.482,3.372,7.226,11.08]){
      for(const x of [2.355,6.329,10.429])sash(f,x,y,1.379,2.293,ash,y>7?'l':'')
      if(y>0)metal(f,6.329,y,6.818,0x4f524e,.692)
      else gallery(f,6.329,y,3.224,ivory,4,2.487,.767)
    }
    for(const x of [2.355,10.429])annaGrate(f,x,-3.602,1.126,1.636)
    annaPipe(f,12.541,-4.37,19.34)
  }
  if(e===5){
    for(const x of [1.823,5.355,8.496,11.117]){
      const top=x<4?3:2
      for(let i=top;i>=0;i--){
        const y=9.62-3.423*i
        if(y<f.grade(x)+3.19&&x!==1.823)continue
        if(x===5.355&&i!==0)gallery(f,x,y,2.945,0xe7e3d2,4,2.545,.73)
        else sash(f,x,y,1.219,2.068,grey,i===1?'o':'')
      }
    }
    annaPipe(f,7.068,-1.88,14.56)
  }
  if(e===6){
    cornerWing(f,true)
    for(const x of [2.081,5.169,8.689,12.03]){
      const tint=x<3?ivory:sea
      if(x<6)annaGrate(f,x,f.grade(x)+.714,1.29,1.624)
      if(x>6)gallery(f,x,5.429,2.766,tint,4,2.663,.77)
      else sash(f,x,5.473,1.388,2.174,tint,'l')
      for(const y of [8.99,12.511]){
        if(x<3&&y>12)continue
        sash(f,x,y,1.298,2.365,tint,x<6?'':'o')
        if(y<12)metal(f,x,y,2.218,ivory,.624)
      }
    }
    annaPipe(f,13.654,1.938,13.28,ash)
  }
}
const sea=0x42789e
function cornerWing(f,reverse){
  const u=x=>reverse?f.L-x:x
  // The inner angle is measured on the surveyed footprint. Both straight
  // slabs meet the circular overhang at their points of tangency.
  for(const y of [5.647,9.122]){
    const b=6.814,x=u(.893+b/2)
    f.box(x,y-.112,.443,b,.224,.948,light)
    for(const v of [1.264,2.728,4.216,5.784,7.337])volute(f,u(v),y-.179,.823)
    if(y>8)ironwork(f,x,y,b,.836,ivory)
    else{
      gallery(f,u(3.769),y,2.949,sea,4,2.515,.858)
      surface(f,['wm-gate',1280,1706,[947,861,1111,868,1110,1056,950,1059]],u(3.769),y+.053,.943,2.887,2.416)
      for(const [a,b]of [[.888,2.279],[5.26,7.708]])ironwork(f,u((a+b)/2),y,b-a,.834,ivory)
    }
  }
  for(const y of [9.169,12.845]){
    sash(f,u(3.751),y+(y>12?.1:0),1.414,2.287,sea,'o')
    if(!reverse)sash(f,u(6.781),y+.041,1.34,2.187,sea,'o')
    else{
      f.solid(u(6.31),y+1.299,.077,new T.CircleGeometry(.432,22),steel)
      f.solid(u(6.31),y+1.299,.113,new T.TorusGeometry(.429,.082,6,20),sea)
    }
  }
  sash(f,u(3.751),2.62,1.504,2.065,sea,'l')
  if(!reverse)sash(f,6.781,5.761,1.335,2.169,sea,'o')
  for(const y of [12.238,15.443])ledge(f,u(4.753),y,8.114,.341)
  // White swan-neck laundry supports, still in place in the 2026 close-up.
  for(const a of [2.31,5.334]){
    const x=u(a)
    annaWire(f,[[x,10.136,.842],[x,11.429,.842],[x,11.603,.791],
      [x,11.718,.585],[x,11.718,.067]],.019,ivory,11)
    f.box(x,11.72,.079,.111,.123,.146,ash)
    f.box(x,7.677,.092,.152,.23,.146,steel)
  }
  for(let i=0;i<22;i++)f.box(u(.822+i*.371),12.003,.143,.171,.203,.268,light)
  if(reverse)return
  const a=1.6659,c=.911,d=-.829
  function bend(y,r,h,m,s=0,t=1,uv){
    const g=new T.CylinderGeometry(r,r,h,Math.ceil(33*(t-s)),1,!!uv,-a+a*s,a*(t-s))
    if(uv){
      const q=g.attributes.uv
      for(let k=0;k<q.count;k++)q.setXY(k,(uv[0]+uv[2]*q.getX(k))/1280,1-(uv[1]+uv[3]*(1-q.getY(k)))/853)
    }
    f.solid(c,y,d,g,m)
  }
  // A round quoin carries the dentilled cornice across both faces.
  for(const [y,h]of [[4.669,1.395],[7.225,2.754],[14.066,3.603]])bend(y,1.247,h,stone)
  for(const [y,r,h]of [[12.244,1.362,.096],[15.413,1.34,.145],[16.142,1.347,.215]])bend(y,r,h,light)
  for(let i=0;i<7;i++)bend(12.052,1.302,.206,light,(i+.144)/7,(i+.701)/7)
  for(const y of [5.647,9.122]){
    bend(y-.116,1.76,.241,light)
    bend(y-.023,1.813,.071,stone)
    bend(y-.256,1.691,.069,stone)
    for(let j=0;j<=2;j++)bend(y-.414+j*.096,1.172+j*.176,.15,light,.458,.542)
  }
  bend(6.655,1.662,.046,sea)
  bend(5.763,1.662,.072,sea)
  for(let j=0;j<=19;j++) {
    const t=a*(j/19-1)
    f.column(c+1.661*Math.sin(t),6.171,d+1.661*Math.cos(t),.018,.018,.941,ivory,5)
  }
  bend(10.412,1.72,2.581,sea)
  for(let j=0;j<5;j++){
    bend(10.4,1.737,2.537,'wm-round',j/5,(j+1)/5,[589,197,104,376])
    const t=a*(j/5-1)
    f.column(c+1.743*Math.sin(t),10.398,d+1.743*Math.cos(t),.027,.027,2.574,sea,6)
  }
  for(const [y,r,h]of [[9.162,1.754,.088],[10.08,1.777,.104],[10.16,1.758,.057],
    [11.165,1.756,.041],[11.697,1.791,.124],[11.807,1.836,.092],[11.887,1.879,.084],[12.165,1.191,.173]])
    bend(y,r,h,y>12?light:sea)
}
function wallLight(f,x,y){
  f.box(x,y,.084,.198,.593,.174,0x807463)
  annaWire(f,[[x,y,.081],[x,y+.226,.336],[x,y+.38,1.224],[x,y+.417,1.731]],.041,0x9e9372,9)
  f.box(x,y+.416,1.798,.326,.177,.474,0x827f6c)
  f.box(x,y+.32,1.852,.255,.089,.293,0xf1e1ab)
}
function windmillBend(f){
  cornerWing(f,false)
  // The three arched openings under the green case are on one continuous
  // white plinth. The visible left keystone and side scrolls use the
  // photographed carved stone. Glass stays behind the painted rails.
  const x=14.498,left=9.106,right=19.911
  for(const [l,r]of [[left,9.807],[11.642,13.51],[15.446,17.343],[19.142,right]]){
    for(let i=0;i<10;i++){
      const y=.431+i*.416
      f.box((l+r)/2,y,.064,r-l,.398,.092,light)
    }
  }
  for(const u of [left+.108,right-.122]){
    f.box(u,8.604,.092,.224,15.027,.117,light)
    annaPipe(f,u+.146,1.03,14.562,ash)
  }
  fan(f,x,1.551,1.476,2.43,pine)
  fan(f,10.728,5.048,1.65,2.819,pine)
  fan(f,18.245,5.048,1.65,2.819,pine)
  surface(f,green([245,615,311,666,309,810,246,773]),10.728,5.097,.273,1.569,2.732,null,.77)
  ledgeRail(f,x,4.986,10.079,.922,0x1b392f,8)
  gallery(f,x,4.991,3.756,pine,4,2.924,.967)
  surface(f,green([427,696,533,792,511,951,413,909]),x,5.001,1.049,3.741,2.895)
  // The tall second balcony and paired wrought-iron hoist brackets.
  for(const y of [8.948,12.742])for(const u of [10.728,x,18.245]){
    sash(f,u,y,1.54,2.561,pine,'o')
    ledge(f,u,y+2.75,2.024,.33)
  }
  ledgeRail(f,x,8.927,10.148,.918,dark,8)
  for(const u of [12.573,16.395]){
    f.bar(u,11.373,.54,.05,.05,1.087,dark)
    f.bar(u,10.523,1.056,.039,1.712,.036,dark)
    f.solid(u,11.374,1.079,new T.TorusGeometry(.079,.017,5,10).rotateY(pi/2),dark)
    f.box(u,10.408,.181,.184,.366,.191,0xddcba3)
    f.box(u,10.632,.181,.253,.086,.237,dark)
  }
  for(const y of [8.447,12.386,15.986])ledge(f,x,y,10.827,.304)
  wallLight(f,9.141,9.138)
  annaWire(f,[[.015,9.46,.127],[4.337,9.173,.156],[8.394,8.872,.113],[9.112,9.102,.131]],.027,0x594832)
  for(const u of [21.35,24.329,27.272,30.131,32.566]){
    if(u===21.35||u===27.272)gallery(f,u,5.389,2.543,u===21.35?0x265687:ivory,3,2.484,.82)
    else sash(f,u,5.528,1.337,2.228,ivory,'l')
    for(const y of [9.473,13.464]){
      if(u===27.272&&y<12)gallery(f,u,y,2.631,ivory,3,2.487,.748)
      else sash(f,u,y,1.296,2.482,u<25?blue:grey)
      if(u===21.35||u===30.131)metal(f,u,y,2.257,ivory,.561)
    }
  }
  for(const u of [24.343,32.615])sash(f,u,2.123,1.083,1.707,grey,'l')
  ledge(f,26.296,12.972,12.541,.31)
  // Return of no. 1 on the left of the Sappers Street photograph.
  for(const x of [34.575,37.25,39.594]){
    sash(f,x,4.739,1.071,2.249,grey,'l')
    if(x!==37.25)sash(f,x,8.335,1.191,2.262,umber)
  }
  gallery(f,37.25,8.096,2.469,0x715e47,4,2.483,.79)
  metal(f,37.25,4.649,2.465,0x728476,.65)
  for(const x of [34.995,38.744])sash(f,x,11.973,1.244,2.323,grey)
  for(const u of [25.481,33.664,40.128])annaPipe(f,u,.872,14.836,0x89755d)
}
// Golden hardstone rainscreen, narrow steel casings and projecting timber
// brise soleil on the upper glazed volume of the House of Four Winds.
const sandstone=[0xd4b794,0xceb291,0xe1c7a8,0xd1ad8b,0xc4a482,0xdec3a3,0xceaa89]
function veneer(f,l,r,low,high){
  const ny=Math.ceil((high-low)/.437),v=(high-low)/ny
  f.box((l+r)/2,(low+high)/2,.045,r-l,high-low,.055,0x88745d)
  for(let i=0;i<ny;i++){
    let a=l
    for(let j=0;a<r-.01;j++){
      const q=(i*31+Math.round(l*8)+j*43)%131
      const b=Math.min(r-a,(i%2&&j===0?.46:.856)+q*.0021)
      f.bar(a+b/2,low+(i+.5)*v,.08,Math.max(.006,b-.014),v-.014,.041,sandstone[(q+i*i+j*j)%7])
      a+=b
    }
  }
}
function panel(f,x,y,b,h,n,d=.123){
  for(let i=0;i<n;i++){
    const u=x+b*((i+.5)/n-.5)
    f.bar(u,y+h/2,d,b/n-.012,h,.046,i%2?0x374e57:0x486161)
    if(i%3===0)f.bar(u,y+h*.674,d+.027,b/n-.033,h*.641,.019,0x627978)
  }
  for(let i=0;i<=n;i++)f.bar(x+b*(i/n-.5),y+h/2,d+.046,.038,h,.041,steel)
  for(const v of [y,y+h])f.bar(x,v,d+.046,b+.039,.066,.064,steel)
  glass(f.w,f,x,y+.022,d+.082,b-.022,h-.039)
}
function office(f,e){
  const b=f.L
  if(e===7){
    const {centre:x,width:q,height:h,depth:d}=plan[four*10+7].doors[0]
    const y=f.grade(x),l=x-q/2,r=x+q/2
    veneer(f,0,l,1.401,5.02)
    veneer(f,r,b,1.283,5.02)
    veneer(f,l,r,y+h,5.02)
    veneer(f,0,16.681,5.02,7.202)
    for(const [u,B]of [[3.265,3.566],[9.241,2.693],[14.387,2.233]])panel(f,u,2.14,B,2.1,2)
    panel(f,9.241,5.271,4.927,1.489,3)
    f.box(x,y+.021,-d/2,q,.084,d+.116,0x9a9184)
    f.box(x,y+1.242,-d+.041,q,2.524,.072,0xd4b688)
    f.box(x,y+2.475,-d*.52,q,.092,d-.02,0xffedce)
    for(let j=0;j<4;j++)f.box(x-1.306,y+.101+j*.142,-1.29-.325*j,2.418,.184,.341,0x635e58)
    for(const j of [-.493,-.285,-.139,.139,.288,.496]){
      f.bar(x+q*j,y+h/2,-.654,.064,h,.092,steel)
      if(Math.abs(j)<.15)f.bar(x+q*j+.12*Math.sign(j),y+1.177,-.588,.029,.61,.05,0xb9b0a0)
    }
    for(const v of [.056,h-.068])f.bar(x,y+v,-.654,q,.086,.089,steel)
    glass(f.w,f,x,y+.064,-.588,q-.039,h-.127)
    f.box(x-1.26,y-.04,.108,2.319,.092,.296,0x635f59)
    f.bar(x+1.405,y+1.522,-2.558,.94,.513,.074,0x5f5444)
    // Setback required for the glass meeting room above the entrance.
    f.box(20.704,5.041,-7.322,8.308,.261,11.099,'paving')
    f.box(20.676,6.257,-8.799,7.517,2.429,8.825,0x445763)
    f.box(20.66,7.601,-8.763,8.298,.438,10.064,0xc9a480)
    const g={...f.inset(4.353),w:f.w}
    g.bar=g.box
    panel(g,20.687,5.165,7.63,2.269,6,.036)
    for(let j=0;j<18;j++)f.bar(20.66,7.402,-3.277-j*.097,8.466,.071,.06,0x70523b)
    // The edge of the terrace takes a finer frameless glass screen.
    glass(f.w,f,20.724,5.116,-1.732,8.39,1.093)
    for(let j=0;j<6;j++)f.bar(16.546+j*1.669,5.639,-1.734,.016,1.07,.02,0x73928b)
  }else if(e===0){
    veneer(f,0,b,-.376,5.126)
    f.box(6.422,2.776,.11,2.423,1.376,.071,0xc7ab89)
    text(f,6.422,3.042,.158,1.938,.644,'BOV','#916f4b','#d4b895')
    text(f,6.422,2.426,.157,1.811,.357,'Bank of Valletta','#846d54','#d4b895')
    const g={...f.inset(.641),w:f.w}
    g.bar=g.box
    panel(g,8.824,5.161,8.818,2.259,5,.099)
    for(let i=0;i<11;i++)f.bar(8.82,7.354,-.651+i*.09,9.399,.042,.058,bronze)
    for(const x of [10.608,12.754])panel(f,x,1.745,1.459,2.597,1)
  }else{
    const top=e===1?5.14:7.191
    veneer(f,0,b,e===3?-.632:-.117,top)
    if(e===3||e===4||e===2)f.box(b/2,-2.68,.053,b,5.072,.079,aged)
    if(e===3||e===1||e===6){
      const n=e===6?4:3
      for(let i=0;i<n;i++)panel(f,b*(i+.5)/n,e===6?2.014:1.373,1.457,2.695,1)
    }
    if(e!==1&&e!==4)panel(f,b/2,5.28,b*.71,1.472,Math.max(2,Math.round(b/2)))
  }
}
function depot(f,e){
  const L=f.L
  if(e===1){
    for(const x of [2.388,9.29,12.158])annaGrate(f,x,-12.312,1.035,1.109)
    annaPipe(f,19.4,-13.839,4.955,0x654631)
    ledge(f,L/2,-9.076,L,.212)
  }
  if(e===2){
    f.box(1.351,-8.222,.064,L,4.738,.108,stone)
    wallLight(f,2.366,-9.265)
    annaPipe(f,.223,-13.789,7.52,0x5c4636)
  }
  if(e===3){
    const p=store([365,504,378,492,377,550,364,568])
    for(const x of [1.253,4.671]){
      sash(f,x,-12.933,.89,1.846,umber)
      sash(f,x,-9.344,.937,1.871,umber)
      surface(f,p,x,-9.291,.226,.839,1.794)
    }
    annaWire(f,[[0,-8.288,.211],[3.148,-8.636,.18],[6.058,-8.339,.095]],.024)
    f.box(1.646,-5.197,-1.936,2.427,1.382,2.677,light)
    for(let i=0;i<6;i++)f.bar(1.115+i*.203,-5.21,-.576,.193,1.088,.112,0x98956c)
  }
  if(e===3||e===4||e===2)ledge(f,L/2,-6.319,L,.279)
  if(e===4||e===5||e===0){
    const n=e===4?4:e===5?7:3
    for(let i=0;i<n;i++){
      const u=L*(i+.5)/n
      if(e===0&&Math.abs(u-3.234)<1.68)continue
      annaGrate(f,u,-11.843,.865,.798)
      if(e===4||e===5&&i<2)annaGrate(f,u,-8.844,.789,1.278)
    }
  }
}
function landing(f,e){
  // The rough block under the coping is the retaining wall itself.
  const b=f.L
  f.box(b/2,-39.832,.076,b,8.316,.142,aged)
  f.box(b/2,-34.787,.048,b,2.086,.075,stone)
  f.box(b/2,-33.71,.131,b+.206,.166,.408,0x914636)
  if(e%2===0)for(const x of [1.378,3.94,6.389])sash(f,x,-35.216,.869,1.047,ash)
  else annaGrate(f,b*.516,-35.09,.813,.785)
  if(e===0){
    f.box(b/2,-33.318,-4.38,b+.303,.156,3.149,0xa85038,0,-.207)
    f.box(b/2,-33.318,-1.39,b+.303,.156,3.149,0x964b3b,0,.207)
    annaPipe(f,3.127,-40.881,5.241,ash)
  }
}
export function windmill(w,face,id,edge,bays,piece){
  const p=plan[id*10+edge]
  if(!p)return false
  const f={...face,w}
  f.bar=(u,y,d,b,h,t,c,a=0,q=0)=>piece&&!q?piece(face,u,y,d,b,h,t,c,Math.min(b,h)<.077,a):face.box(u,y,d,b,h,t,c,a,q)
  if(id===four){office(f,edge);return true}
  if(id===shore){landing(f,edge);return true}
  let l=0
  for(let j=0;j<bays.length;j++){
    const y=bays[j].roof
    if(y===bays[j+1]?.roof)continue
    const r=(j+1)*f.L/bays.length
    if(id===flats&&edge===0){
      const alley=p.doors.find(o=>o.kind==='sqaq')
      capping(f,l,alley.centre-alley.width/2,y)
      capping(f,alley.centre+alley.width/2,r,y)
    }else if(id===flats)capping(f,l,r,y)
    else{
      f.box((l+r)/2,y+.151,.061,r-l,.422,.132,stone)
      f.box((l+r)/2,y+.387,.078,r-l,.112,.219,light)
    }
    l=r
  }
  for(const o of p.doors){
    if(o.kind==='stable')stable(f,o)
    else if(o.kind==='sqaq')alley(f,o)
    else{
      const {centre:x,width:b,height:h,depth:d}=o
      const y=annaDoor(f,o,o.c,o.r)
      if(o.kind==='gate-blue'){
        // Only the left leaf is fully visible at the edge of the 2023
        // image. Mirror it across the recessed centre stile.
        for(const s of S){
          const a=s<0?1207:1251,r=s<0?1251:1207
          surface(f,['wm-gate',1280,1706,[a,1149,r,1149,r,1274,a,1274]],x+s*.25*b,y+.124,.169-d,b*.49,h-.302)
          f.ball(x+s*.083,y+1.29,.213-d,.039,.047,.04,bronze)
        }
        f.bar(x,y+h/2,.181-d,.049,h-.177,.05,0x1f5473)
        f.box(x,y+h+.166,.119,b+.28,.226,.216,light)
      }
      if(o.kind==='blue')surface(f,blueDoor,x,y+.111,-d+.183,b-.087,h-.229)
      if(o.kind==='red')surface(f,store([295,688,324,687,324,762,295,763]),x,y+.111,-d+.14,b-.046,h-.144)
      if(o.kind==='gate'){
        surface(f,store([198,707,241,675,245,795,201,813]),x,y+.127,-d+.182,b-.094,h-.183)
        f.bar(x,y+h/2,-d+.196,.069,h-.214,.048,0x152d22)
      }
    }
  }
  if(id===battery){depot(f,edge);return true}
  if(!edge)sappers(f)
  if(edge===1)littleCourt(f)
  if(edge===2||edge===3)fiveStorey(f,edge)
  if(edge>=4&&edge<=6)northReturns(f,edge)
  if(edge===7)windmillBend(f)
  return true
}
