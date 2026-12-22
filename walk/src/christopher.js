import * as T from 'three'
import {surface,glass} from './storefront.js'
import {hinged,shutter,casement,balcony,frame,span,light} from './theatreStreet.js'

// Measurements in local metres, increasing downhill on the west side.
// Image coordinates use upright, EXIF-corrected proofs of the source files.
const S=[-1,1],stone='stone',pale='light',dark='dark',iron=0x282a2a,white=0xe1ded0
const spruce=0x244e42,sage=0x7c9080,cream=0xd9c9ad,teal=0x36585d,navy=0x23292e
const oxblood=0x65302a,ochre=0x8c724a,black=0x1b1d20,bronze=0x996a38
const door=pts=>['ca-door',499,668,pts],fan=pts=>['ca-fan',512,382,pts]
const carved=door([181,325,331,324,345,616,177,617])
const stoneColumn=door([89,249,121,249,109,404,78,404])
const grill=door([182,274,331,272,331,321,181,322])
const panel=['ca-green',499,668,[287,182,400,247,412,368,299,314]]
const weathered=['ca-green',499,668,[190,159,234,180,238,282,190,265]]
const ivory=['ca-white',499,668,[280,263,306,240,310,306,285,325]]
const ironwork=['br-gates',351,470,[48,135,98,153,99,192,48,175]]
const street=['br-street',470,313,[123,101,342,99,343,198,123,201]]
const sign=['ca-letter',668,499,[328,217,473,202,473,260,328,272]]
// Individual panes get different parts of the sky reflection, cropped
// inside the rails so that timberwork does not repeat in the glass.
const skyPanes=[
  [230,213,240,224,240,261,229,252],[252,232,261,242,261,277,252,271],
  [269,248,278,255,278,289,269,282],[287,263,295,272,295,301,287,294]
].map(p=>['br-gates',576,771,p])
const palazzo=1447162842,hotel=298475104
const lintels=[
  [6.69,1.247,1.14,2.714],[18.225,1.67,1.015,2.988],
  [28.701,1.327,.662,2.651],[38.971,1.644,1.412,2.769]
]
export const westDoors=lintels
const portal=54.99,brun=17.21
const openings=new Map([
  [palazzo+'-0',[[portal,2.52,.81,5.78],[60.307,1.28,.47,2.63],[65.059,1.828,.649,3.17]]],
  [palazzo+'-1',[[15.283,1.27,.82,2.576],[24.63,1.294,.604,2.882],[39.28,1.516,.52,2.653]]],
  [hotel+'-4',[[8.015,1.579,.471,2.909],[22.473,1.254,.94,2.77],[31.438,1.39,.81,2.757]]],
  [hotel+'-5',[[3.071,1.672,.34,2.949],[brun,1.816,4.25,3.528]]]
])
export function christopherCuts(id,edge){
  return openings.get(id+'-'+edge)?.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
function returns(f,[x,b,d,h],floor='paving'){
  const y=f.grade(x)
  f.box(x,y+.024,-d/2,b+.036,.171,d+.074,floor)
  f.box(x,y+h+.033,-d/2,b+.035,.089,d+.016,stone)
  for(const s of S)f.box(x+s*b*.5,y+h/2,-d/2,.041,h,d+.02,stone)
  return y
}
function scroll(f,x,y,d,r,t,c,a=2*Math.PI){
  f.solid(x,y,d,new T.TorusGeometry(r,t,5,Math.max(10,Math.round(a*3.6)),a),c)
}
function arch(f,x,y,d,b,h,t,c){
  f.solid(x,y,d,new T.TorusGeometry(b/2,t,6,28,Math.PI).scale(1,h/(b/2),1),c)
}
function lintel(f,x,y,b,d=.161){
  for(const [h,width,depth,m] of [[0,.08,.025,stone],[.103,.22,.088,pale],[.166,.288,.154,stone]])
    f.box(x,y+h,d,b+width,.093,d*1.733+depth,m)
}
function consoleStone(f,x,y,d){
  // Carved ogee below the ledge, narrowing into a curled bottom leaf.
  const shape=new T.Shape()
  shape.moveTo(0,0);shape.lineTo(d,0);shape.lineTo(d,-.148)
  shape.bezierCurveTo(d,-.351,.39*d,-.334,d*.5,-.64)
  shape.bezierCurveTo(.55*d,-.799,.214*d,-.919,.152*d,-.927)
  shape.lineTo(0,-.94);shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:.264,bevelSegments:1,bevelSize:.018,bevelThickness:.025,curveSegments:5})
  g.rotateY(-Math.PI/2).translate(.132,0,0)
  f.solid(x,y,0,g,stone)
  f.box(x,y-.098,d*.493,.409,.172,d+.034,pale)
  f.box(x,y-.239,d*.445,.364,.105,d*.915,stone)
  for(const s of S)f.solid(x+s*.154,y-.436,d*.531,new T.TorusGeometry(.107,.018,4,14,5.55).rotateY(1.57),pale)
}
function gallery(w,f,x,y,b,h,m,n,d=.948,finish=null){
  const {box}=f,sill=.69,lite=h-sill-.163,bay=b/n
  box(x,y-.13,d/2,b+.179,.259,d+.166,stone)
  box(x,y+.02,d/2,b+.122,.088,d+.124,pale)
  const count=Math.max(2,Math.round(b/1.1))
  for(let j=0;j<count;j++)consoleStone(f,x+(j/(count-1)-.5)*(b-.46),y-.27,d)
  box(x,y+h/2,d/2,b-.07,h,d-.113,0x242526)
  if(finish)surface(f,finish,x,y+.015,d-.033,b-.035,h-.055)
  for(const s of S){
    const u=x+s*b/2
    box(u,y+sill/2,d/2,.109,sill,d,m)
    box(u,y+sill+lite/2,d/2,.057,lite,d-.125,0x5a6061)
    for(const v of [sill,sill+lite*.69,h-.135])box(u,y+v,d/2,.129,.059,d,m)
    for(const z of [.131,d*.492,d-.069])box(u,y+h/2,z,.123,h,.062,m)
  }
  for(let j=0;j<n;j++){
    const u=x+(j+.5-n/2)*bay
    box(u,y+.335,d-.013,bay,.614,.087,m)
    frame(f,u,y+.341,d+.043,bay-.128,.441,.031,m,.042)
    if(!finish)surface(f,skyPanes[(j+Math.round(x))%4],u,y+sill,d-.047,bay-.017,lite)
    glass(w,f,u,y+sill,d+.029,bay-.063,lite)
    box(u,y+sill+.69*lite,d+.053,bay,.054,.062,m)
    if(j%2===0)box(u,y+sill-.093,d+.078,.097,.032,.031,bronze)
  }
  for(let i=0;i<=n;i++)box(x+(i-n/2)*bay,y+h/2,d+.044,i%n?.062:.109,h,.122,m)
  for(const [a,t,l] of [[.06,.125,.079],[sill,.109,.097],[h-.119,.159,.138],[h,.082,.228]])
    box(x,y+a,d/2,b+l*1.75,t,d+l*1.65,m)
}
function sash(w,f,x,y,m,open=false,b=1.114,h=2.052){
  if(open){
    casement(w,f,x,y,b,h,m)
    for(const s of S){
      const u=x+s*(b*.731+.061)
      f.box(u,y+h*.5,.163,b*.463,h,.101,m)
      for(let j=0;j<19;j++)f.box(u,y+(j+.5)*h/19,.222,b*.397,.039,.047,m,0,.346)
    }
  }else{
    f.box(x,y+h*.5,.076,b+.08,h+.065,.116,0x423e37)
    surface(f,m===white?ivory:weathered,x,y,.141,b,h)
    frame(f,x,y+h*.5,.165,b+.033,h,.066,m)
    f.box(x,y+h*.5,.173,.063,h,.058,m)
    f.box(x,y-.063,.124,b+.36,.124,.313,pale)
  }
  lintel(f,x,y+h+.119,b+.209)
}
function entry(f,bay,m,fanlight=false){
  const [x,b,d,h]=bay,y=returns(f,bay),inside=f.inset(d)
  hinged(inside,x,y+.097,b-.124,h-(fanlight?.587:.194),m)
  if(fanlight){
    inside.box(x,y+h-.26,.086,b-.07,.524,.097,black)
    for(let j=-4;j<=4;j++)inside.box(x+b*j/10,y+h-.26,.159,.021,.472,.027,iron)
  }
  for(const s of S)f.box(x+s*(b+.143)/2,y+h/2,.105,.152,h+.146,.201,stone)
  lintel(f,x,y+h+.082,b+.318)
}
function lines(f,a,b,h){
  const pts=[]
  for(let i=0;i<=12;i++)pts.push(new T.Vector3(a+(b-a)*i/12,f.grade(a+(b-a)*i/12)+h-.147*Math.sin(i*.522),.327))
  f.solid(0,0,0,new T.TubeGeometry(new T.CatmullRomCurve3(pts),16,.014,4),0x403b33)
}
function rainpipe(f,x,top){
  const y=f.grade(x),h=top-y
  f.column(x,y+h/2,.249,.069,.069,h,0x5e493f)
  for(let j=1;j<h;j+=2.287)f.column(x,y+j,.249,.096,.096,.075,0x483f35)
}
function house(w,f,a,b,roof,paint,positions,modes){
  const mid=(a+b)/2,base=f.grade(mid)+4.024,step=(roof-base-.291)/modes.length
  lintel(f,mid,roof-.205,b-a,.296)
  f.box(mid,base-.286,.105,b-a,.175,.225,stone)
  rainpipe(f,b-.177,roof-.386)
  for(let j=0;j<modes.length;j++)for(let i=0;i<positions.length;i++){
    const x=positions[i],y=base+step*j,mode=modes[j][i]
    if(mode==='-')continue
    if(mode==='g'){
      const sill=Math.max(y,f.grade(x)+3.327,f.grade(x-1.13)+3.145,f.grade(x+1.13)+3.145)
      gallery(w,f,x,sill,2.319,Math.min(2.746,step-.238-(sill-y)),paint,4)
    }
    else{
      sash(w,f,x,y+.082,paint,mode==='o',1.123,Math.min(step-.881,2.17))
      if(mode==='r')balcony(f,x,Math.max(y,f.grade(x)+3.195),2.16,.887,iron)
    }
  }
}
function plate(f,x,y){
  f.box(x,y,.113,.956,.449,.118,pale)
  surface(f,street,x,y-.202,.176,.906,.411)
}
export function christopherWest(w,f,top){
  // This wall appears obliquely beyond the convent in VAL 178 and 478.
  // No verified signs survive in those frames. Keep the storage entrance
  // on Old Bakery Street, as addressed, off this residential elevation.
  const {grade,box}=f
  house(w,f,.013,10.11,top,spruce,[1.961,6.69],['gr','so','-s'])
  house(w,f,10.11,20.464,top,ochre,[12.177,15.228,18.225],['sgs','rso','sss'])
  house(w,f,20.464,31.547,top,teal,[22.791,25.831,28.701],['org','sos','rgs'])
  house(w,f,31.547,f.L,top,0x6d726d,[33.72,36.786,38.971],['gsr','sog','sro','sss'])
  lintels.forEach((a,j)=>entry(f,a,[spruce,oxblood,teal,0x65493c][j],j%2===0))
  for(const [i,x] of [1.983,12.066,15.212,22.643,25.858,33.762,36.467].entries()){
    const y=grade(x)
    if(i===1||i===4)shutter(f,x,y+.047,1.758,2.639,i===4?0x606e64:0x6b6357)
    else casement(w,f,x,y+.788,1.214,1.787,iron,'bars')
  }
  box(4.296,grade(4.296)+1.637,.128,1.173,2.06,.181,0x433a31)
  surface(f,ironwork,4.296,grade(4.296)+.739,.221,1.145,1.902)
  for(let j=-4;j<=4;j++)box(4.296+j*.117,grade(4.296)+1.682,.245,.021,1.934,.037,iron)
  lines(f,.163,18.103,3.157);lines(f,20.347,41.537,3.242)
  for(const x of [9.39,27.243,40.22])light(w,f,x,grade(x)+3.387,.607)
  plate(f,.698,grade(.698)+2.766)
}

function palaceEntry(w,f){
  const {box}=f,x=portal,bay=openings.get(palazzo+'-0')[0]
  const y=returns(f,bay),d=-bay[2]+.079
  box(x,y+2.896,d-.053,2.493,5.644,.085,0x31281f)
  surface(f,carved,x,y+.222,d,2.43,4.48,(s,t)=>.019*Math.sin(4*Math.PI*s)**2*Math.sin(5*Math.PI*t)**2)
  surface(f,grill,x,y+4.721,d+.009,2.384,.797)
  box(x,y+4.701,d+.016,2.479,.119,.17,0x362f25)
  box(x,y+5.596,-.297,2.511,.283,.767,stone)
  box(x,y+.102,-.097,2.661,.216,1.149,'paving')
  for(const s of S){
    scroll(f,x+s*.457,y+2.098,d+.075,.106,.019,0x766350)
    f.ball(x+s*.457,y+2.222,d+.073,.086,.073,.076,bronze)
    for(const [a,v,r] of [[1.416,.166,.192],[1.947,.59,.284],[2.379,.216,.258]]){
      const u=x+s*a
      f.column(u,y+3.284,v,r*.915,r,4.934,stone,18)
      for(const [start,end,radius] of [[0,.259,1.464],[.259,.783,1.21],[.783,.93,1.314],[5.548,5.662,1.144],[5.662,5.875,1.369],[5.875,6.106,1.408]])
        f.column(u,y+(start+end)/2,v,r*radius,r*radius,end-start,pale,16)
      surface(f,stoneColumn,u,y+.93,v+r*.981,r*1.466,4.558,(a,t)=>-r*(1-Math.sqrt(1-(a-.5)**2*1.875))-.021*t)
    }
    for(const [h,b,d] of [[6.04,1.267,.887],[6.184,1.437,1.044],[6.343,1.551,1.129]]){
      box(x+s*2.021,y+h,d/2,b,.169,d,stone)
    }
  }
  surface(f,door([74,417,99,417,98,441,74,442]),x-2.384,y+2.932,.512,.397,.361)
  for(const [r,v,t] of [[1.271,.129,.105],[1.463,.238,.084],[1.576,.266,.069],[1.728,.351,.103]])
    arch(f,x,y+5.63,v,2*r,r*.944,t,pale)
  box(x,y+7.173,.303,.318,.599,.617,stone)
  // A concave centre links two rounded lobes. The railing follows the
  // same plan as the slab, including the two short end returns.
  const deck=y+7.87
  const point=t=>[x+3.07*t,1.349+.513*Math.exp(-((Math.abs(t)-.666)**2)/.042)-.442*t**8]
  const edge=Array.from({length:43},(_,j)=>point(j/21-1))
  const shape=new T.Shape([[x-3.07,.011],...edge,[x+3.07,.011]].map(([u,v])=>new T.Vector2(u-x,-v)))
  const g=new T.ExtrudeGeometry(shape,{depth:.241,bevelSegments:2,bevelSize:.038,bevelThickness:.041})
  f.solid(x,deck-.246,0,g.rotateX(-Math.PI/2),stone)
  for(const t of [-.845,-.485,0,.485,.845]){
    const [u,v]=point(t)
    consoleStone(f,u,deck-.259,v)
  }
  const line=[[x-3.07,.111],...edge,[x+3.07,.111]]
  for(const h of [.058,.207,1.055,1.117]){
    const curve=new T.CatmullRomCurve3(line.map(([u,v])=>new T.Vector3(u-x,0,v)))
    f.solid(x,deck+h,0,new T.TubeGeometry(curve,62,h===1.117?.032:.016,6),iron)
  }
  for(let j=0;j<=60;j++){
    const [u,v]=point(j/30-1)
    f.column(u,deck+.579,v,.013,.013,1.058,iron,5)
    if(j%2===0)f.ball(u,deck+.934,v,.034,.062,.034,iron,6)
  }
  for(const s of S)for(let i=0;i<6;i++)box(x+s*3.07,deck+.58,.158+i*.129,.019,1.049,.021,iron)
  sash(w,f,x,deck+.066,spruce,false,1.266,2.669)
  gallery(w,f,x,y+12.184,4.941,2.937,0x4e6758,7,1.061,panel)
  for(const s of S){
    for(const u of [5.317,10.069]){
      for(const h of [8.021,12.523])sash(w,f,x+s*u,y+h,0x574a3a,false,1.363,2.485)
      if(u>6){
        balcony(f,x+s*u,y+7.93,2.154,.923,0x4a4540)
        balcony(f,x+s*u,y+12.391,2.756,1.133,0x503e33)
      }
    }
    for(const h of [7.656,11.799,16.221])box(x+s*7.796,y+h,.111,10.086,.145,.251,stone)
  }
  return y
}
// In the street photograph the black script is fixed directly to the
// ashlar. Extract the dark strokes in linear light so the wall and its
// self-shadowing continue between the letters even when viewed obliquely.
function ironScript(w){
  const sign=w.mats['ca-letter']
  sign.transparent=true
  sign.depthWrite=false
  sign.customProgramCacheKey=()=>'carafa-lettering'
  sign.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float metal = 1.0 - smoothstep(.058,.118,diffuseColor.r);
      if(metal < .05) discard;
      diffuseColor.rgb = vec3(.051,.035,.023);
      diffuseColor.a *= metal;`)
  }
}
function spandrels(f,u,y,b,r){
  const p=new T.Shape()
  p.moveTo(-b/2,0)
  for(let i=1;i<=36;i++){
    const t=Math.PI*i/36
    p.lineTo(-b*.5*Math.cos(t),r*Math.sin(t))
  }
  p.lineTo(b/2,r+.074);p.lineTo(-b/2,r+.074);p.closePath()
  const g=new T.ExtrudeGeometry(p,{depth:.232,bevelEnabled:false})
  f.solid(u,y,-.218,g,stone)
}
function carafa(w,f,bays){
  const y=palaceEntry(w,f),{box,grade}=f
  const [_,small,big]=openings.get(palazzo+'-0')
  for(const a of [small,big]){
    const [u,b,d,h]=a,g=returns(f,a),v=g+h-b*.483
    box(u,(g+v)/2,-d+.055,b-.024,v-g,.113,0x435245)
    for(const s of S){
      box(u+s*(b*.249),g+(v-g)/2,-d+.123,b*.487,v-g,.088,sage)
      for(const j of [.31,1.452])box(u+s*b*.445,g+j,-d+.187,.094,.061,.044,bronze)
    }
    f.solid(u,v,-.037,new T.CircleGeometry(b*.5,28,0,Math.PI).scale(1,.966,1),0x272220)
    spandrels(f,u,v,b,b*.483)
    arch(f,u,v,.029,b,b*.483,.068,sage)
    const n=a===small?5:9
    for(let j=0;j<n;j++){
      const t=(j+.5)/n-.5,r=b/(n*2),rise=b*.483*Math.sqrt(1-4*t*t)
      for(const s of S)box(u+b*t+s*r,v+(rise-r)*.5,.063,.024,rise-r,.021,white)
      scroll(f,u+t*b,v+rise-r,.067,r,.012,white,Math.PI)
    }
    box(u,v,-.081,b,.076,.352,white)
    box(u,g+.064,.022,b+.108,.128,.547,0x835042)
    const H=y+4.147
    casement(w,f,u,H+.037,1.088,2.428,spruce,'blind')
    planter(f,u,H,a===small?2.231:2.687)
  }
  ironScript(w)
  surface(f,sign,62.543,y+2.111,.047,3.285,1.064)
  box(61.54,y+1.487,.113,.622,.811,.182,0x52573f)
  box(61.54,y+1.485,.218,.501,.648,.051,0xa59979)
  for(const x of [44.935,49.67]){
    hinged(f,x,grade(x)+.082,1.713,2.656,spruce)
    casement(w,f,x,y+4.218,1.232,2.39,iron,'blind')
    balcony(f,x,y+4.149,2.213,.899,0x473d35)
  }
  const roof=bays.at(-1).roof
  lintel(f,55.717,roof-.298,23.923,.301)
  box(f.L-.496,(roof+grade(f.L))/2,.103,.976,roof-grade(f.L),.261,pale)
  for(const h of [1.091,1.293,7.689,11.879,15.97])box(f.L-.489,y+h,.245,1.007,.138,.413,stone)
  light(w,f,64.082,y+3.478,.573)
  for(const s of S)w.block(...f.at(portal+1.976*s,.434),1.115,1.025,f.yaw)
  w.block(...f.at(portal,.248),2.673,.414,f.yaw,.234)
}
function planter(f,x,y,b){
  balcony(f,x,y,b,.834,white)
  for(const i of [-1,0,1]){
    const u=x+i*.733
    f.box(u,y+.974,.941,.532,.208,.216,iron)
    surface(f,fan([188,64,218,59,218,75,188,79]),u,y+.879,1.055,.509,.192)
    f.box(u,y+1.078,.946,.565,.054,.254,0x302d2b)
  }
  for(let j=0;j<10;j++)scroll(f,x+b*((j+.5)/10-.5),y+.127,.882,.069,.011,white)
}
function carafaSide(w,f,bays){
  const {box,grade}=f
  const [gate,home,rear]=openings.get(palazzo+'-1')
  for(const x of [2.456,6.748,10.539]){
    const y=grade(x)
    casement(w,f,x,y+.137,1.017,1.261,iron,'bars')
    for(const v of [4.307,8.725,13.285,17.561])sash(w,f,x,grade(2.7)+v,0x594937,false,1.181,v>16?1.455:2.203)
  }
  for(const [x,y] of [[15.283,grade(15.283)],[24.63,grade(24.63)],[39.28,grade(39.28)]]){
    box(x,y+.027,.191,1.787,.198,.566,pale)
  }
  entry(f,gate,0x3a392e,true)
  entry(f,home,white,true)
  entry(f,rear,0x373d3b,true)
  // The dark teal gallery occupies the gap between two projecting rails.
  const g=grade(16.567)
  for(const u of [12.831,18.302]){
    casement(w,f,u,grade(u)+.302,1.057,2.388,iron,'bars')
    casement(w,f,u,g+4.091,1.354,2.454,teal)
    balcony(f,u,g+4.062,1.767,.881,teal)
    sash(w,f,u,g+8.093,teal,false,1.08,2.198)
  }
  casement(w,f,15.446,g+4.518,1.351,1.777,teal)
  gallery(w,f,15.489,g+7.34,3.561,2.73,teal,5,.979,panel)
  for(const u of [12.947,15.557,18.421]){
    sash(w,f,u,g+12.056,teal,false)
    casement(w,f,u,g+16.221,1.243,2.14,teal,'blind')
  }
  balcony(f,15.58,g+11.998,7.921,.511,iron,true)
  lines(f,6.49,18.938,3.747)
  const a=grade(24.61)
  for(const u of [21.607,24.63,27.484,30.117,33.151]){
    if(u!==24.63){
      sash(w,f,u,grade(u)+.153,white,false,1.229,2.501)
      for(const s of S)casement(w,f,u+s*.462,a+3.126,.655,.981,iron,'bars')
    }
    for(const [j,h] of [4.814,8.671,12.503,16.278].entries()){
      if(u===33.151&&j>1)break
      if(j===2&&u!==24.63)consoleStone(f,u,a+h+.506,.616)
      sash(w,f,u,a+h,white,j===1&&u===21.607,1.133,2.091)
    }
  }
  balcony(f,24.63,a+4.784,2.074,.876,white)
  balcony(f,28.714,a+4.784,4.748,1.009,white)
  balcony(f,24.63,a+8.627,2.057,.89,white)
  balcony(f,30.17,a+8.627,2.054,.851,white)
  rainpipe(f,23.025,bays[5].roof-.27)
  const rearRoof=bays[9].roof
  lintel(f,36.819,rearRoof-.278,7.898)
  for(const x of [35.23,39.28]){
    if(x<36)casement(w,f,x,grade(x)+.49,1.076,1.943,iron,'bars')
    sash(w,f,x,grade(36.41)+4.071,teal,false)
    sash(w,f,x,grade(36.41)+7.651,teal,false)
  }
  house(w,f,41.09,f.L,bays.at(-1).roof,white,[43.151,47.105,51.239],['rsr','gos','srs','sos','-s-'])
  for(const x of [43.151,47.105,51.239])casement(w,f,x,grade(x)+.701,1.32,1.961,iron,'bars')
  for(const [a,b,i] of [[0,11,1],[11,20,3],[20,32.81,5]])lintel(f,(a+b)/2,bays[i].roof-.286,b-a,.224)
  light(w,f,2.061,grade(2.061)+4.43,.812)
  plate(f,.778,grade(.778)+2.858)
}

function plaque(w,f,x,y,d,b,h,gilt){
  const k=gilt?'brunBrass':'brunBlack'
  if(!w.mats[k]){
    const c=document.createElement('canvas');c.width=272;c.height=544
    const p=c.getContext('2d')
    p.fillStyle=gilt?'#af864d':'#1b2126';p.fillRect(0,0,272,544)
    p.fillStyle=gilt?'#211f1e':'#f2edde'
    p.textAlign='center';p.font='bold 48px Georgia';p.fillText('PALAIS',136,77,234)
    p.font='bold 128px Georgia'
    for(const [i,s] of ['LE','BR','UN'].entries())p.fillText(s,136,218+130*i)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats[k]=new T.MeshStandardMaterial({map,name:'Palais Le Brun · '+(gilt?'brass':'blade'),roughness:.524,side:T.DoubleSide})
  }
  f.box(x,y,d,b,h,.052,gilt?bronze:navy)
  f.solid(x,y,d+.028,new T.PlaneGeometry(b-.022,h-.017),k)
}
function brunEntrance(w,f){
  const x=brun,bay=openings.get(hotel+'-5')[1],y=returns(f,bay,0x817363)
  const {box}=f,H=2.796
  // Through the arch are a pair of open leaves and a second glass door.
  // The reflection on the vestibule moves separately from the timber frame.
  for(const s of S){
    const u=x+s*.883
    box(u,y+1.397,-.594,.113,2.817,1.132,black)
    for(const v of [.419,1.262,2.317]){
      box(u-s*.082,y+v,-.616,.064,.602,.921,0x312c29)
      box(u-s*.126,y+v,-.616,.023,.504,.837,0x1c1c1b)
    }
    box(u-s*.151,y+1.257,-.976,.039,.656,.036,bronze)
    box(x+s*.908,y+1.39,-2.704,.167,2.748,2.943,0xc7b699)
    for(let j=0;j<3;j++){
      const d=-1.799-j*.791
      box(x+s*.797,y+1.594,d,.041,.786,.533,0x6f512f)
      box(x+s*.765,y+1.594,d,.031,.708,.476,cream)
      f.solid(x+s*.737,y+1.594,d,new T.PlaneGeometry(.397,.627).rotateY(-s*Math.PI/2),['ca-green','br-gates','ca-white'][j])
    }
    for(const [o,b,d] of [[1.027,.211,.19],[1.166,.069,.308],[1.263,.084,.201]]){
      box(x+s*o,y+1.803,d*.488,b,3.661,d,pale)
      box(x+s*o,y+.204,d*.522,b+.095,.387,d+.07,stone)
    }
    box(x+s*1.756,y+2.827,.171,.086,.245,.117,black)
    for(const a of [-.101,.101])box(x+s*1.756,y+2.828+a,.173,.069,.022,.104,cream)
  }
  box(x,y+1.48,-4.167,1.787,2.956,.064,0x28241f)
  surface(f,'enoteca',x,y+.156,-4.119,1.749,2.432)
  box(x,y+2.797,-2.164,1.819,.117,4.185,0x8d7657)
  for(const z of [-.693,-2.016,-3.718]){
    f.column(x,y+2.691,z,.138,.128,.086,bronze)
    f.ball(x,y+2.643,z,.116,.073,.116,0xffdfa7)
  }
  glass(w,f,x,y+.129,-2.96,1.602,2.573)
  frame(f,x,y+1.397,-2.944,1.65,2.649,.096,0x312620)
  box(x,y+1.305,-2.911,.048,2.472,.076,bronze)
  box(x,y+.109,-.697,1.741,.023,1.125,navy)
  box(x,y+.042,.148,1.92,.17,.512,pale)
  box(x,y+.012,.699,1.619,.039,.744,0x292827)
  for(let j=-9;j<=9;j++)box(x+.078*j,y+.037,.699,.017,.017,.714,0x453e35)
  f.solid(x,y+H,-.011,new T.CircleGeometry(.903,28,0,Math.PI).scale(1,.82,1),0x262528)
  for(const [b,t,d,c] of [[1.809,.059,.116,black],[1.996,.093,.146,pale],[2.242,.063,.211,stone]])
    arch(f,x,y+H,d,b,b*.402,t,c)
  spandrels(f,x,y+H,1.816,.741)
  box(x,y+H,.089,1.893,.127,.338,black)
  box(x,y+3.684,.171,2.654,.241,.327,stone)
  plaque(w,f,x-1.698,y+1.849,.173,.374,.597,true)
  w.block(...f.at(x,.188),2.568,.358,f.yaw,.199)
  return y
}
function leBrun(w,f,bays){
  const {box,grade}=f
  const x=brun,y=brunEntrance(w,f)
  // The upper seven lights span the open balcony below. Taper each side
  // of the iron railing in profile, independently of the stone brackets.
  const H=y+4.239
  for(const [b,h,d] of [[2.786,-.335,.791],[3.057,-.193,.968],[3.241,-.073,1.094]])
    box(x,H+h,d/2,b,.145,d,pale)
  casement(w,f,x,H,1.227,2.402,black)
  for(const s of S){
    const u=x+s*3.273
    casement(w,f,u,grade(u)+.174,1.344,2.744,navy,'bars')
    arch(f,u,grade(u)+2.887,.144,1.382,.312,.083,stone)
    gallery(w,f,u,H,2.106,2.523,navy,3,.962)
    sash(w,f,u,y+8.118,navy,true,1.438,2.522)
    for(const j of [0,1]){
      const b=j?1.246:1.139
      box(u,y+10.963+j*.088,.251,b*2,.105,.411,stone)
      for(const t of S)box(u+t*b*.485,y+11.334+j*.088,.264,b*1.119,.097,.435,pale,-t*.429)
    }
    const pts=[[1.531,0],[1.437,.253],[1.124,.5],[1.018,.951],[1.172,1.026]]
    f.solid(x,H,.998,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(([a,b])=>new T.Vector3(s*a,b,0))),16,.025,6),iron)
    for(let j=0;j<4;j++){
      const t=x+s*(.146+j*.267)
      for(const v of [.231,.77])scroll(f,t,H+v,1.002,.117,.014,iron,5.58)
      box(t,H+.514,1.003,.019,.962,.021,iron)
    }
    for(let j=0;j<=6;j++)box(x+s*1.029,H+.514,.132+j*.142,.016,.999,.028,iron)
    for(const a of [.078,1.034])box(x+s*1.035,H+a,.537,.032,.035,.986,iron)
    scroll(f,x+s*1.274,H+.207,1.011,.155,.022,iron)
  }
  for(const [h,b] of [[.049,3.051],[1.019,2.226]])box(x,H+h,1.013,b,.042,.051,iron)
  scroll(f,x,H+.513,1.039,.234,.019,iron)
  gallery(w,f,x,y+7.704,4.691,2.744,navy,7,1.21)
  arch(f,x,y+10.841,.236,2.372,.489,.093,stone)
  for(const s of S)box(x+4.978*s,y+6.155,.097,.262,12.653,.211,stone)
  for(const h of [11.962,12.107,12.346])box(x,y+h,.187,10.335,.159,.568,stone)
  plaque(w,f,x,y+11.931,.568,.868,1.694,false)
  // The later hotel storeys are set back from the original cornice.
  for(const u of [x-3.482,x,x+3.482])sash(w,f,u,y+12.96,navy,false,1.244,1.962)
  const [a]=openings.get(hotel+'-5')
  entry(f,a,spruce,true)
  house(w,f,0,11.931,bays[1].roof,spruce,[2.941,6.418,9.893],['rsg','oro','sos'])
  for(const u of [6.323,9.842,24.113])casement(w,f,u,grade(u)+.712,1.102,2.065,iron,'bars')
  sash(w,f,24.041,grade(24.041)+4.81,teal,true)
  sash(w,f,24.041,grade(24.041)+8.46,teal,false)
  lines(f,.21,11.588,3.42)
}
function opposite(w,f,bays){
  const {grade}=f,entries=openings.get(hotel+'-4')
  // At the corner across from the palace a green pair of shutters sits
  // behind two iron balconies. The bays away from the corner are estimates.
  house(w,f,0,12.021,bays[0].roof,sage,[1.914,5.056,8.015,10.331],['sors','grss','rogs'])
  house(w,f,12.021,20.199,bays[3].roof,teal,[14.433,18.214],['go','sr','sg','ss'])
  house(w,f,20.199,32.181,bays[6].roof,cream,[22.473,25.527,28.617,31.438],['rogs','ssss','gors','srss'])
  house(w,f,32.181,f.L,bays[9].roof,spruce,[34.643,38.051,42.017],['sgr','orr','sss'])
  for(const [j,a] of entries.entries())entry(f,a,[0x343731,ochre,0x51382d][j],true)
  for(const x of [1.914,5.056,10.331,14.433,18.214,25.527,28.617,34.643,38.051,42.017]){
    if(x===14.433||x===42.017)hinged(f,x,grade(x)+.102,1.467,2.625,spruce)
    else casement(w,f,x,grade(x)+.719,1.147,1.818,teal,'bars')
  }
  lines(f,2.31,16.711,3.46);lines(f,21.361,43.995,3.282)
  plate(f,43.625,grade(43.625)+2.784)
}
// The DSM samples include terraces behind the street wall. Group the
// adjoining samples by visible parapet instead of extending a straight
// cornice across a drop in the underlying mesh.
export function christopherRoofs(id,edge,bays){
  const set=(a,b,h)=>{for(let j=a;j<=b;j++)bays[j].roof=h}
  if(id===palazzo&&edge===0)set(11,16,1.67)
  if(id===palazzo&&edge===1){
    set(0,2,1.67);set(3,4,.507);set(5,7,-1.075);set(8,9,-10.333);set(10,12,-2.641)
  }
  if(id===hotel&&edge===4){
    set(0,2,-8.165);set(3,4,-5.209);set(5,7,-2.47);set(8,10,-2.934)
  }
  if(id===hotel&&edge===5){set(0,2,-2.934);set(3,5,-4.135)}
}
export function christopherFront(w,f,id,edge,bays){
  if(id===palazzo&&edge===0){carafa(w,f,bays);return 11}
  if(id===palazzo&&edge===1)carafaSide(w,f,bays)
  else if(id===hotel&&edge===4)opposite(w,f,bays)
  else if(id===hotel&&edge===5)leBrun(w,f,bays)
  else return Infinity
  return 0
}

// A 1 m raster can miss several centimetres of crossfall. Sample all four
// corners of each paving flag independently so that each side meets its
// own kerb. Crossing mouths are left clear at all three junctions.
function kerb(w,x,z,X,Z,side,width){
  const L=Math.hypot(X-x,Z-z),n=Math.round(L/.823),dx=(X-x)/L,dz=(Z-z)/L
  const p=[],idx=[]
  function slab(t,d,rise){
    const u=x+t*dx-side*d*dz,v=z+t*dz+side*d*dx
    return [u,w.ground(u,v)+rise,v]
  }
  function quad(a,b,c,d){
    const i=p.length/3
    p.push(...a,...b,...c,...d)
    if(side>0)idx.push(i,i+3,i+2,i,i+2,i+1)
    else idx.push(i,i+1,i+2,i,i+2,i+3)
  }
  for(let j=0;j<n;j++){
    const a=L*j/n,b=L*(j+1)/n-.009,h=.043+.045*Math.min(1,j/2,(n-j-1)/2)
    const l=slab(a,width,h),r=slab(b,width,h)
    quad(slab(a,0,h),slab(b,0,h),r,l)
    quad(l,r,slab(b,width+.015,h-.019),slab(a,width+.015,h-.019))
    quad(slab(a,width+.015,h-.019),slab(b,width+.015,h-.019),slab(b,width+.015,-.077),slab(a,width+.015,-.077))
    if(j%14===4){
      const t=(a+b)/2,u=x+t*dx-side*(width+.191)*dz,v=z+t*dz+side*(width+.191)*dx
      const y=w.ground(u,v),pitch=Math.atan((w.ground(u,v-.227)-w.ground(u,v+.227))/.454)
      w.box(u,y+.018,v,.27,.022,.449,0x3b3832,0,0,pitch)
      for(let m=-4;m<=4;m++)w.box(u,y+.032-m*.044*Math.tan(pitch),v+m*.044,.231,.013,.024,0x1a1c1c,0,0,pitch)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex(idx);g.computeVertexNormals();w.mesh(g,'paving')
}
export function christopherPaving(w){
  for(const [x,z,X,Z,r] of [
    [676.34,-5.52,674.72,-59.28,1.109],[683.11,-5.99,682.61,-58.53,1.224],
    [674.81,-64.56,673.42,-107.12,1.119],[681.27,-65.54,681.86,-107.12,1.258],
    [672.45,-115.33,672.06,-168.58,1.342],[681.62,-115.17,681.69,-159.25,1.219]
  ]){
    kerb(w,x,z,X,Z,x<678?1:-1,r)
  }
  for(const a of [[675.964,683.251,-19.13,7.52,.358,.071,0],
    [674.991,682.781,-48.14,8.408,.458,.227,1],[674.342,681.581,-77.158,7.665,.638,-.714,0],
    [673.717,681.763,-98.592,6.911,.527,.417,1],[672.39,681.681,-131.87,7.779,.669,-.137,0],
    [672.25,681.72,-148.436,8.265,.751,.316,1]])span(w,...a)
}
export {gallery,entry,lines,lintel,sash,kerb,rainpipe,consoleStone,house,returns}
