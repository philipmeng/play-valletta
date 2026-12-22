import * as T from 'three'
import {annaFrame,annaDoor,annaRail,annaGrate,annaWire,annaPipe} from './annaStreet.js'
import {sash,metal,ledge} from './ursulaCentral.js'
import {arc} from './merchantsStone.js'
import {busStop,casework,tag} from './hospitalLower.js'
import {parked} from './parked.js'
import {streetMark} from './hospitalWest.js'
import {surface} from './storefront.js'

// From Duminku towards San Nikola. The principal floor line steps at each
// house, even where several addresses share a single polygon in the extract.
// VAL 71–75 give the bays. Use the colour and lower openings in May 2025.
const stone='stone',pale='light',iron=0x272723,ink=0x293035,ash=0x626867
const chalk=0xede3c8,sage=0x9aa49b,teal=0x285c52,taupe=0x8c816e
const slate=0x41464b,pearl=0xb1b5b1,oak=0x75523e,S=[-1,1]
const up=q=>['pm-uphill',1240,911,q]
const gates={
  730422574:[1,[8.395,1.408],[
    [2.135,1.549,.732,3.117,0x762a26,.394],[5.288,1.241,.567,2.855,oak]]],
  '-1':[0,[1.408,.55,.55],[
    [2.034,1.299,.579,2.709,taupe],[5.434,1.39,.61,2.91,ink,.596],
    [8.316,1.26,.561,2.836,slate],[11.094,2.066,.742,3.091,ink,.338]]],
  730422563:[0,[.55,1.765,1.765,1.765,1.765,2.576],[
    [2.685,1.145,.648,2.827,slate],[5.918,1.584,.548,3.054,ash],[9.138,1.577,.76,3.278,slate,.667],
    [12.536,2.12,.673,3.008,ink,.268],[15.743,1.162,.65,2.932,teal],
    [18.963,1.424,.622,3.023,oak,.661],[21.489,1.085,.56,2.592,ash],[23.36,1.307,.644,3.051,oak]]],
  730422571:[3,[2.576,2.576],[
    [1.256,1.249,.607,3.07,slate],[3.359,1.427,.712,3.176,slate],[6.988,1.373,.686,3.24,slate,.73]]]
}
function get(id,edge){const row=gates[id];return row?.[0]===edge?row:undefined}
export function paulNorthCuts(id,edge){
  return get(id,edge)?.[2].map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
export function paulNorthRoofs(id,edge,bays){
  const row=get(id,edge)
  if(row)for(const [i,b] of bays.entries()){b.roof=row[1][i];b.seed=3}
  // The mapped party walls either side of the missing house are internal.
  if((id===730422574&&edge===2)||(id===730422563&&edge===5))for(const b of bays)b.roof=id===730422574?1.408:.55
}
function plate(f,d,x,y,b,h){
  f.box(x,y,.126,b+.05,h+.05,.119,ink)
  surface(f,d,x,y-h/2,.192,b,h)
}
function transom(f,x,y,b,c=ink){
  f.box(x,y,.115,b,.498,.053,c)
  for(let i=-2;i<=2;i++){
    const u=x+i*b*.181
    for(const s of S)f.bar(u,y,.152,.021,.469,.021,0xa69c84,s*.381)
  }
}
// The apartment on the corner has the only cream iron guard set flush
// in this wall. Its two crossing rods end in mirrored wire scrolls.
function scrolls(f,x,y,d,b,h,c){
  for(const s of S){
    f.bar(x,y+s*h/2,d,b,.035,.035,c)
    f.bar(x+s*b/2,y,d,.039,h,.035,c)
    f.bar(x,y,d,Math.hypot(b,h),.028,.029,c,s*Math.atan2(h,b))
    for(const t of S){
      const path=[]
      for(let i=0;i<=15;i++){
        const a=i*.435,r=.145-.007*i
        path.push([x+s*(b*.341-r*Math.cos(a)),y+t*(h*.232+r*Math.sin(a)),d])
      }
      annaWire(f,path,.012,c,15)
    }
  }
  for(let j=-4;j<=4;j++)f.solid(x+j*b/10,y-h*.393,d,
    new T.TorusGeometry(.052,.012,5,10),c)
}
// VAL 71. An open gallery turns the corner at the third storey, above
// a much smaller white balcony and a room with one propped sash.
function sweep(f,y){
  const L=2.56,R=3.785,r=.964
  function perimeter(offset){
    const a=r+offset
    return [[-a,-L],...Array.from({length:19},(_,i)=>{
      const t=Math.PI*i/36
      return [-a*Math.cos(t),a*Math.sin(t)]
    }),[R,a]]
  }
  for(const [dy,rad,h,c]of [[-.207,-.05,.148,stone],[-.085,.096,.118,pale],[-.022,.047,.066,stone]]){
    const p=[[0,-L],...perimeter(rad),[R,0],[0,0]]
    const plan=new T.Shape(p.map(([x,z])=>new T.Vector2(x,-z)))
    f.solid(0,y+dy,0,new T.ExtrudeGeometry(plan,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2),c)
  }
  const path=perimeter(0),ochre=0xb99658
  // Straight rails meet the quadrant tangentially. Model the short
  // shoulders at the ends without spline overshoot along the walls.
  for(const h of [.093,.773,1.014]){
    for(const [x,d,b,t]of [[-r,-L/2,.044,L],[R/2,r,R,.044]])f.bar(x,y+h,d,b,.054,t,ochre)
    annaWire(f,path.slice(1,-1).map(([u,z])=>[u,y+h,z]),h===1.014?.034:.023,ochre,24)
  }
  const n=Math.round((L+Math.PI*r*.5+R)/.153)
  for(let j=0;j<=n;j++){
    const t=(L+Math.PI*r*.5+R)*j/n-L,a=Math.max(0,Math.min(t/r,Math.PI/2))
    const x=-r*Math.cos(a)+Math.max(0,t-Math.PI*r*.5),d=r*Math.sin(a)+Math.min(t,0)
    f.column(x,y+.517,d,.018,.023,.995,ochre,6)
    for(const v of [.154,.741])f.ball(x,y+v,d,.038,.052,.038,ochre,5)
    if(j<n)f.solid(x+.076*Math.sin(a),y+.895,d+.076*Math.cos(a),
      new T.TorusGeometry(.075,.012,4,9).scale(1,1.353,1).rotateY(a-Math.PI/2),ochre)
  }
  for(const [x,d]of [[-.481,-2.205],[-.297,.312],[1.701,.488],[3.399,.488]]){
    const w=x<0?.787:.281,h=d<0?.279:.787
    f.box(x,y-.29,d,w,.213,h,stone)
    f.box(x*.754,y-.518,d*.74,w*.812,.301,h*.715,pale)
    f.box(x*.754,y-.71,d*.74,w*.653,.165,h*.626,stone)
  }
}
function duminku(f){
  const a=2.097,g=f.grade(a),y=g+3.66
  casework(f,a,y,2.786,2.601,0x636461,4,true,true)
  sash(f,a,y+3.49,1.079,2.206,ash)
  metal(f,a,y+3.49,1.773,0xe5ddcc,.731)
  for(const s of S)for(const t of S)f.bar(a+.382*s,y+3.991,.762,.025,1.098,.025,0xe6dfcd,t*.694)
  casework(f,a,1.016,2.674,2.493,0xe0d2b7,4,false,true)
  sweep(f,.90)
  sash(f,a,4.79,1.079,1.943,ash)
  const b=5.346,H=f.grade(b)+3.347
  sash(f,b,H+.376,1.041,1.828,ash)
  sash(f,b,H+3.928,1.127,1.973,taupe)
  annaGrate(f,4.255,H-1.94,.49,.697)
  for(let j=0;j<27;j++)f.box(.321,g+.16+.33*j,.059,.634,.314,.145,pale)
  annaPipe(f,3.779,g+.12,10.272)
  busStop(f.w,749.93,162.06,'Duminku','6370')
}
function number135(f){
  // VAL 72. Three distinct boxes occupy the first two storeys. The white
  // room bridges the gap between the two darker, lower ones.
  const y=f.grade(2.1)+3.31
  annaGrate(f,.688,y-2.53,.833,.711)
  annaGrate(f,3.68,y-2.528,1.019,.919)
  transom(f,2.034,y-.729,1.159)
  tag(f,1.151,y-1.22,.193,.199,.114,'135')
  for(const [i,x] of [1.974,5.639,8.445,11.072].entries()){
    const h=y-(i>1?.985:0)
    if(i<2)casework(f,x,h,2.541,2.599,i?slate:0x74787a,4,i===1,true)
    else {
      sash(f,x,h,1.082,2.24,slate,i===3?'l':'')
      if(i===3)metal(f,x,h,2.167,iron,.69)
    }
    if(i!==1)sash(f,x,h+4,1.048,1.701,i?ash:ink)
  }
  casework(f,4.25,y+3.423,3.105,2.581,chalk,5,false,true)
  annaPipe(f,7.081,y-3.962,10.807)
  annaGrate(f,9.464,y-2.496,.527,.597)
}
function trough(f,x,y,b){
  f.bar(x,y+.781,.748,b,.196,.174,0x504439)
  for(let j=0;j<13;j++){
    const u=x+b*(j/12-.5),v=y+.917+.062*Math.sin(j*2.06)
    f.ball(u,v,.785,.144,.128+j%3*.019,.145,j%3?0x445d2a:0x647836,6)
    if(j%3===0)f.ball(u,v-.164,.873,.084,.19,.067,0x556835,5)
  }
}
function threeRails(f){
  const y=f.grade(5.918)+3.813
  for(const x of [2.685,9.138]){
    for(const v of [y+.418,y+3.891])sash(f,x,v,1.103,1.878,slate)
  }
  transom(f,2.685,f.grade(2.685)+2.533,1.033)
  tag(f,5.918,f.grade(5.918)+3.25,.194,.221,.144,'142')
  casework(f,5.918,y,2.688,2.632,0x858c91,4,false,true)
  casework(f,5.918,y+3.391,3.298,2.565,0x929898,5,true,true)
  arc(f,9.138,f.grade(9.138)+2.611,.151,1.879,.796,.106,.143,pale)
  f.box(9.138,f.grade(9.138)+3.484,.226,.273,.327,.229,pale)
  const h=f.grade(15.743)+3.762
  for(const [j,x]of [12.536,15.743,18.963].entries()){
    sash(f,x,h+.062,1.231,2.186,ink)
    arc(f,x,h+2.236,.119,1.36,.15,.086,.165,stone)
    annaRail(f,x,h,j===1?1.862:2.231,0xd6d4c9,.65,true)
    trough(f,x,h,j===1?1.735:2.098)
    if(j!==1)sash(f,x,h+4.26,1.187,1.828,slate)
  }
  // Five upper lights over a single long middle panel on four corbels.
  const v=h+3.668
  casework(f,15.743,v,4.629,2.467,0x262626,5,false,true)
  for(const s of S)f.box(15.743+s*.661,v-.437,.396,.261,.47,.722,pale)
  tag(f,18.963,f.grade(18.963)+3.273,.19,.235,.144,'146')
  // A low set-back penthouse is visible beyond the planted parapet.
  ledge(f,15.743,h+6.83,9.434,.246)
  annaPipe(f,10.836,h-2.991,12.505)
  annaGrate(f,21.508,f.grade(21.508)+3.071,.74,.629)
  sash(f,21.49,h+.564,.81,1.456,ash,'l')
  const first=f.grade(23.36)+3.639
  sash(f,23.36,first,1.091,2.277,teal)
  annaRail(f,23.36,first,1.929,iron,.713)
  for(const z of [first+3.503,first+6.968])casework(f,23.346,z,2.916,2.633,0xc8b699,4,false,true)
  transom(f,23.36,f.grade(23.36)+2.667,1.212)
}
// May 2025. Keep the break in parking at the side street and the
// Duminku flag. The hatchbacks follow the slope at all four tyres.
function street(w){
  for(const [x,z,a,c] of [
    [792.971,161.637,.006,0x9c9f9f],[787.262,161.54,.016,0xc8cbc9],
    [769.786,161.74,-.012,0x3c474a],[756.648,162.079,.033,0xc0c5c4],
    [776.131,166.942,Math.PI+.024,0xebebe5]
  ])parked(w,x,z,a,c)
  const ochre=0xd5ae5d
  for(const d of [0,.147]){
    streetMark(w,[795.112,161.794+d],[801.394,161.799+d],.077,ochre)
    streetMark(w,[751.466,162.082+d],[754.324,162.078+d],.081,ochre)
    streetMark(w,[798.313,166.96-d],[801.686,166.957-d],.082,ochre)
  }
  for(const x of [759.24,764.57,772.619,778.039,783.998,789.961,795.047]){
    const z=x<770?162.76:162.547
    streetMark(w,[x-.27,z],[x+.27,z],.062,0xd7d3bd)
    streetMark(w,[x,z-.367],[x,z],.071,0xd5d1bd)
  }
  for(const x of [782.181,764.237,799.312]){
    const z=166.522
    for(let j=-4;j<=4;j++){
      const u=x+.071*j
      streetMark(w,[u,z-.219],[u,z+.219],.058,0x5c5a52)
      streetMark(w,[u,z-.178],[u,z+.178],.032,0x343636)
    }
  }
  const x=795.826,z=161.437,y=w.ground(x,z)
  w.cyl(x,y+.418,z,.043,.051,.886,0xcfcac1,12)
  w.cyl(x,y+.814,z,.072,.07,.107,0x9a9991,12)
  w.ball(x,y+.919,z,.079,.082,.079,0xddd8cd)
  w.block(x,z,.145,.145,0,1)
}
function fanlights(f,cuts){
  street(f.w)
  const y=f.grade(3.36)+3.758
  for(const [j,x]of [3.359,6.981].entries()){
    const v=y-j*.383
    sash(f,x,v+.218,1.226,2.007,j?ash:teal)
    if(j)scrolls(f,x,v+.547,.289,1.449,.809,0xe4d8bd)
    else annaRail(f,x,v,1.853,iron,.703)
    for(let k=1;k<=3;k++){
      const z=v+k*3.497
      if(j&&k<3)casework(f,x,z,2.486,2.675,sage,4,false,true)
      else sash(f,x,z+.421,1.111,1.773,pearl,k===3?'l':'')
    }
  }
  const a=cuts[1],b=cuts[2],g=f.grade(b.centre)
  surface(f,up([944,480,974,466,977,506,946,520]),a.centre,f.grade(a.centre)+2.487,-a.depth+.17,a.width-.107,.633)
  surface(f,up([1119,451,1166,423,1175,470,1128,489]),b.centre,g+2.51,-b.depth+.173,b.width-.086,.671,null,.646)
  plate(f,up([1185,541,1216,534,1216,554,1186,562]),7.972,g+1.988,.479,.241)
  annaGrate(f,5.234,g+1.649,.486,.717)
  tag(f,2.38,f.grade(a.centre)+1.899,.188,.202,.126,'148')
  const p=4.635
  annaWire(f,[[p,y-.411,.127],[p+.417,y-.083,.141],[p+.378,y+2.314,.142],[p+1.13,y+3.059,.125],[8.31,y+3.061,.118]],.014,ink)
  f.box(p,y+.067,.188,.151,.22,.144,ash)
}
export function paulNorth(w,face,id,edge,bays){
  if((id===730422563&&edge===5)||(id===730422574&&[2,3,4,5].includes(edge)))return true
  const row=get(id,edge)
  if(!row)return false
  const f=annaFrame(w,face),cuts=paulNorthCuts(id,edge)
  for(const [i,d]of cuts.entries())annaDoor(f,d,row[2][i][4],row[2][i][5])
  if(id===730422574)duminku(f)
  if(id===-1)number135(f)
  if(id===730422563)threeRails(f)
  if(id===730422571)fanlights(f,cuts)
  for(const b of bays)ledge(f,b.centre,b.roof-.344,b.width,.296)
  const H=x=>f.grade(x)+(id===730422571?3.519:3.055)
  annaWire(f,[[0,H(0),.171],[f.L*.34,H(f.L*.34)-.098,.203],[f.L*.745,H(f.L*.745)-.151,.161],[f.L,H(f.L),.147]],.019,iron)
  f.finish()
  return true
}
