import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaPipe,annaWire} from './annaStreet.js'
import {gallery} from './christopher.js'
import {arc,crown} from './merchantsStone.js'
import {glass,surface} from './storefront.js'

// South side of Triq il-Batterija. The frame runs UP the hill, with
// Sant'Anton behind it. Parcel spans and steps follow the footprint and
// elevation samples. The distribution of openings is a street study.
const slate=0x47585e,blue=0x274e72,spruce=0x2d4c42,wood=0x674435
const ivory=0xe5dfce,iron=0x272b2c,stone='stone',pale='light',S=[-1,1]
const row=new Map([
  [1224769961,{roof:8.12,axes:[1.08,2.47,6.32],doors:[
    [1.08,.959,.751,2.546,0x667579,0],[2.47,1.067,.783,2.614,0x637478,0],
    [6.32,.86,.706,2.107,0x5f707d,0]]}],
  [1224769962,{roof:7.44,axes:[1.504,4.584,8.21],doors:[
    [4.584,1.397,.964,4.064,0x263831,.699],[8.21,1.172,.801,2.708,0x194530,0]]}],
  [1224769963,{roof:4.45,axes:[1.904,5.707],doors:[]}]
])
for(const house of row.values()){
  house.cuts=house.doors.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
export function batteryCuts(id,edge){if(edge===0)return row.get(id)?.cuts}

// Narrow sash lights, part-open louvres and the dark pocket behind them.
const panes=[
  [131,298,151,297,150,315,132,316],[177,297,202,296,202,313,177,314],
  [224,298,246,300,246,315,224,316],[177,321,202,321,202,338,177,338]
].map(quad=>['ba-blue',400,600,quad])
const boxFront=['ba-blue',400,600,[121,286,258,285,261,400,117,402]]
function windowBay(f,u,y,b,h,colour,shutters=0,pediment=false){
  const {box,bar}=f
  box(u,y+h/2,.063,b+.119,h+.085,.086,0x484137)
  box(u,y+h/2,.111,b,h,.059,colour)
  if(shutters!==2){
    surface(f,panes[Math.abs(Math.round(u*3+y))%4],u,y+.069,.145,b-.133,h-.152)
    glass(f.w,f,u,y+.069,.153,b-.133,h-.152)
    bar(u,y+h/2,.173,.051,h,.034,colour)
    for(const p of [.336,.712])bar(u,y+h*p,.172,b,.038,.034,colour)
  }
  for(const s of S){
    box(u+s*(b+.113)/2,y+h/2,.085,.129,h+.148,.139,stone)
    if(!shutters)continue
    const x=u+s*(shutters===2?.248*b:.755*b+.076)
    bar(x,y+h/2,.183,b*.49,h,.069,colour)
    const n=Math.ceil(h/.102)
    for(let k=1;k<n;k++)bar(x,y+h*k/n,.235,b*.4,.053,.058,colour,0,.563)
    bar(x,y+h*.464,.249,b*.49,.067,.06,colour)
  }
  box(u,y-.063,.145,b+.338,.129,.279,pale)
  box(u,y+h+.08,.112,b+.311,.167,.205,stone)
  if(pediment){
    box(u,y+h+.192,.146,b+.477,.084,.289,pale)
    const half=(b+.451)*.5
    for(const s of S)box(u+s*half/2,y+h+.344,.128,half*1.078,.094,.231,stone,-s*.319)
  }
}

function sill(f,x,width){
  // A single level threshold sits in a deeper plinth at its downhill
  // end. Keep the doorstep behind the pedestrian line on this slope.
  const y=f.grade(x),low=Math.min(y-.138,f.grade(x-.5*width)-.079)
  f.box(x,(low+y)/2,.093,width+.156,y-low,.197,'dark')
  f.box(x,y+.051,.106,width+.224,.116,.232,pale)
}
// The lower landing contains a run of three panelled doors. The last two
// share one pale drainpipe between their reveals, the first a plaster band.
function landingDoor(f,cut,n,c){
  const {centre:x,width:b,depth:d,height:h}=cut
  const y=f.grade(x),z=.064-d,t=n===54?.122:.148,H=h-t-(n===54?0:.309)
  f.box(x,y+t/2,-d/2,b,t,d+.102,'paving')
  f.box(x,y+t+H/2,z-.049,b,H,.093,c)
  if(n===54){
    f.bar(x,y+t+H*.711,z+.008,b-.146,H*.47,.032,0x515453)
    glass(f.w,f,x,y+t+H*.476,z+.028,b-.147,H*.468)
    f.bar(x,y+t+H*.264,z+.032,b-.132,.647,.066,c)
    for(const s of S){
      f.bar(x+s*(b/2-.096),y+t+H*.261,z+.072,.033,.651,.032,c)
      f.bar(x,y+t+H*.261+s*.312,z+.072,b-.151,.035,.032,c)
    }
    f.ball(x+.341,y+1.088,z+.122,.047,.047,.047,ivory)
    f.box(x-b*.5-.141,y+1.464,.092,.063,.144,.051,iron)
  }else{
    const cap=y+t+H
    f.bar(x,cap+.149,z,b,.305,.032,0x262524)
    f.bar(x,cap,z+.037,b,.069,.064,c)
    f.bar(x,y+t+H/2,z+.032,.015,H,.03,iron)
    for(const s of S){
      const a=x+s*.243*b
      if(n!==52){
        for(const p of n===51?[.431,.802]:[.561]){
          const h=n===53?H*.62:p>.5?.369:.815
          f.bar(a,y+t+p*H,z+.015,b*.391,h,.04,c)
          f.bar(a,y+t+p*H,z+.044,b*.314,h-.106,.045,c)
        }
      }
      f.ball(a,y+t+H*.592,z+.115,.045,.042,.049,n===51?0xb49e6e:ivory)
      for(const q of [.022,.247])annaWire(f,[[x+q*b*s,cap+.023,z+.024],[x+(q+.092)*b*s,cap+.164,z+.038],
        [x+(q+.174)*b*s,cap+.261,z+.028],[x+(q+.208)*b*s,cap+.184,z+.032],
        [x+(q+.139)*b*s,cap+.202,z+.024]],.017,iron,9)
      if(n===51)f.box(x+s*(b/2+.079),y+h*.5,.061,.138,h+.177,.114,pale)
    }
    f.bar(x-b*.241,y+(n===52?1.079:1.723),z+.089,.206,.076,.033,0xb7a88a)
    if(n===51)f.box(x,y+h+.083,.072,b+.294,.159,.143,pale)
  }
  // Numbers 52–54 are above the fanlight. 51 has its tile on the left jamb.
  const cv=document.createElement('canvas');cv.width=216;cv.height=144
  const k=cv.getContext('2d');k.fillStyle=n===54?'#bc9970':'#eee7d3';k.fillRect(0,0,216,144)
  k.fillStyle='#443e32';k.font='bold 134px Georgia';k.textAlign='center';k.fillText(String(n),108,119)
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
  const mat=new T.MeshStandardMaterial({map,name:'Battery Street '+n})
  f.solid(n===51?x-b/2-.077:x,n===51?y+2.076:y+h+.117,n===51?.126:.042,new T.PlaneGeometry(.132,.088),mat)
  sill(f,x,b)
}
function common(f,house,cap,id){
  const {L,box,grade}=f
  for(const [i,cut]of house.cuts.entries()){
    const {centre:x,height:h,width:b}=cut
    const [,,,,tone,rise]=house.doors[i]
    if(id===1224769961||id===1224769962&&i===1){
      landingDoor(f,cut,id===1224769962?51:i+52,tone)
      continue
    }
    const y=annaDoor(f,cut,tone,rise)
    sill(f,x,b)
    // Deep round entry with pale transom, stepped hood and base blocks.
    const spring=y+h-rise
    box(x,spring-.109,-.401,b+.026,.192,.952,pale)
    arc(f,x,spring,.082,b+.201,rise+.102,.117,.177,stone)
    arc(f,x,spring,.146,b+.327,rise+.164,.052,.193,pale)
    for(const s of S){
      const post=x+s*(b*.5+.114)
      box(post,y+.591,.119,.249,1.199,.238,pale)
      box(post,spring-.04,.108,.262,.113,.203,pale)
      box(post,spring+.04,.13,.306,.062,.23,pale)
    }
    box(x,y+h+.278,.101,b+.519,.122,.21,stone)
    box(x,y+h+.38,.164,b+.605,.086,.307,pale)
  }
  crown(f,0,L,cap,.33)
  if(id!==1224769961)return
  const x=1.733,y=grade(x)
  annaPipe(f,x,y+.083,cap-y-.419,0x817462)
  // Low-service runs are anchored into each shared wall at the local
  // pavement height. They do not span the street.
  annaWire(f,[[0,grade(0)+3.218,.13],[L*.197,grade(L*.197)+3.014,.132],
    [L*.427,grade(L*.427)+3.367,.142],[L*.631,grade(L*.631)+3.228,.134],
    [L*.846,grade(L*.846)+3.026,.136],[L,grade(L)+3.218,.13]],.015,iron)
}

// The register above the handrail is continuous across the cadastral seam.
// The street light fastens to the pier between the first two tall lights.
function highLights(f,end,axes,round){
  const {box}=f,y=-4.639,h=2.282
  for(const x of axes){
    box(x,y+h*.5,.049,.905,h,.074,0x201f1b)
    glass(f.w,f,x,y+.058,.095,.795,h-.112)
    box(x,y+h*.5,.108,.035,h,.044,0x393627)
    for(const s of S){
      box(x+s*.509,y+h*.5,.077,.122,h+.036,.138,pale)
      box(x+s*.52,y+h+.121,.128,.136,.203,.218,stone)
    }
    box(x,y-.056,.111,1.226,.114,.217,pale)
    box(x,y+h+.117,.079,1.012,.237,.148,stone)
    for(const [dy,b,d]of [[.258,1.326,.194],[.344,1.434,.262],[.429,1.501,.332]])
      box(x,y+h+dy,d*.49,b,.088,d,dy===.344?stone:pale)
  }
  if(round){
    const x=axes[0],mid=-1.327
    f.solid(x,mid,.047,new T.CircleGeometry(.328,28),0x312e28)
    f.solid(x,mid,.066,new T.TorusGeometry(.338,.05,6,28),pale)
    f.solid(x,mid,.059,new T.TorusGeometry(.421,.039,6,28),stone)
  }else{
    box(2.176,-1.293,.043,.489,.817,.066,0x322d26)
  }
  crown(f,0,end,-.208,.372)
  const n=Math.round(end/.423)
  for(let i=0;i<n;i++)box((i+.5)*end/n,-.827,.108,.123,.188,.214,stone)
}

export function batteryRow(w,face,id,edge,bays){
  const house=edge===0&&row.get(id)
  if(!house)return false
  const f=annaFrame(w,face),[a,b,c]=house.axes
  // The surface model steps between buildings. Keep each cornice level
  // across the individual property, including where the terrain slopes.
  const cap=house.roof
  for(const bay of bays)bay.roof=cap
  common(f,house,cap,id)
  if(id===1224769961){
    const lo=cap-6.67,hi=cap-3.09
    const h54=f.grade(c),u=c-2.091
    // The host's plan gives an 860 mm door, a small window 2.1 m down
    // the flight, a bracketed stone trough and the lower cellar grille.
    annaGrate(f,u,h54+1.111,.71,.932,1)
    f.box(u,h54+.863,.169,.936,.216,.32,stone)
    for(const s of S)f.box(u+.278*s,h54+.669,.116,.129,.195,.192,pale)
    annaGrate(f,u-.848,h54-.384,.691,.743)
    for(const x of [u-.186,u+.02,c+.812]){
      const y=x>c?h54+1.086:h54+.082
      f.bar(x,y,.047,.179,.141,.062,0x7e6e5e)
      for(let j=-2;j<=2;j++)f.bar(x,y+.024*j,.088,.184,.013,.022,ivory)
    }
    windowBay(f,a,-3.995,.891,.985,spruce,1)
    windowBay(f,b,-3.663,.682,.596,spruce,1)
    for(const x of [4.244,6.802]){
      windowBay(f,x,-4.04,.822,1.13,spruce)
      for(let j=-2;j<=2;j++)annaWire(f,[[x+j*.18,-2.852,.158],[x+j*.18,-3.336,.16],[x+j*.18,-3.602,.388],
        [x+j*.18,-3.891,.327],[x+j*.18,-4.037,.157]],.014,iron,8)
    }
    windowBay(f,8.539,-4.029,.931,1.284,spruce,1)
    for(const x of [1.173,4.212,6.785,8.882]){
      windowBay(f,x,-1.786,.976,1.606,x<5?spruce:slate,2)
      windowBay(f,x,lo+.448,.983,1.678,x<5?spruce:ivory,x>5?2:0)
      windowBay(f,x,hi+.19,.976,1.681,ivory,0)
    }
    f.box(f.L/2,lo-.26,.081,f.L,.148,.163,stone)
  }else if(id===1224769962){
    const mid=cap-6.366,hi=cap-3.116
    highLights(f,5.871,[2.969,.881],false)
    windowBay(f,c,-3.971,.958,1.07,spruce,1)
    windowBay(f,c,-1.887,1.146,1.724,slate)
    for(const [i,u]of house.axes.entries()){
      if(i===1)gallery(w,f,u,mid,2.454,2.302,ivory,3,.831)
      else windowBay(f,u,mid+.372,1.111,1.734,ivory)
      windowBay(f,u,hi+.179,1.027,1.793,wood,i===2?1:0,i!==1)
    }
    for(const v of [mid,hi])f.ball(f.L-.601,v+1.42,.023,.083,.163,.024,iron)
  }else{
    highLights(f,f.L,[6.373],true)
    gallery(w,f,a,.821,2.494,2.32,blue,3,.87,boxFront)
    windowBay(f,b,1.155,1.063,1.813,blue)
  }
  f.finish()
  return true
}
