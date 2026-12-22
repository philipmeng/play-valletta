import * as T from 'three'
import {annaFrame,annaWire as wire,annaPipe as pipe,annaGrate as grate} from './annaStreet.js'
import {sash,ledge} from './ursulaCentral.js'
import {trim,shutters,ironRail,consoleBracket} from './melitaShops.js'
import {arc,crown,pediment} from './merchantsStone.js'
import {glass,surface} from './storefront.js'

// End of Melita below the crossing and the short uphill arm of St Ursula.
// Both local coordinates increase uphill. The far end of each wall is on
// the same shell as the two older Barrakka façades. The ashlar and the
// landings stay level within each house as the street falls away.
const block=1224769966
const melita=[
  [5.073,1.174,.839,3.029],
  [9.495,1.408,.972,3.388],
  [16.971,1.532,1.139,3.617],
  [21.262,1.192,.807,3.085]
]
const ursula=[
  [2.178,1.237,.881,3.097],
  [5.632,1.576,1.041,3.638],
  [10.097,1.211,.843,3.164],
  [14.619,1.531,1.019,3.572],
  [20.387,1.322,.908,3.236],
  [25.711,1.271,.769,3.078]
]
export function lowerWestCuts(id,e,L){
  if(id===block)return e===2?melita:e===3?ursula:undefined
}
const S=[-1,1],stone='stone',pale='light',aged='dark',iron=0x2e2d2a,lead=0x706a60,
  bronze=0x856943,slate=0x4f5757,ironBlue=0x2b374b,blue=0x294366,umber=0x524333,
  tawny=0x907861,sage=0x6b8175,green=0x345749,pine=0x29463b,cream=0xd9d0bc,
  smoke=0x32312c,tar=0x4e4336
// Reflections sampled on this block and across Battery. No photographs
// of unrelated entrances, no street label competing with the turning tile.
const steps=['bw-steps',656,985,[451,601,514,601,513,631,451,629]]
const high=['bw-overlook',985,650,[65,297,126,289,126,329,65,338]]

// The finish changes from a worn light base to warmer exposed courses.
// Run the skin around the openings to keep the full thickness of the
// reveals visible. Mesh UVs follow the limestone material's metre scale.
function masonry(f,openings,top,side){
  if(!f.w.mats.stone?.clone)return
  const tone=f.w.mats.stone.clone()
  tone.name='Melita · salt and exposed ashlar'
  tone.vertexColors=true
  const rnd=(x,y)=>{const n=Math.sin(97.39*x+23.86*y)*52539.378;return n-Math.floor(n)}
  function piece(a,b,lo){
    const h=top-lo
    const geom=new T.PlaneGeometry(b-a,h,Math.max(3,Math.ceil((b-a)*4)),Math.ceil(h*3.21))
    const p=geom.attributes.position,cs=[]
    for(let j=0;j<p.count;j++){
      const u=p.getX(j)+(a+b)/2,y=p.getY(j)+lo+h*.5,z=y-f.grade(u)
      const r=rnd(u,y),salt=Math.exp(-Math.max(z,0)*.624)*(.12+.28*r)
      const wet=Math.exp(-Math.abs(top-y)*1.22)*(.08+.121*r)
      const stain=Math.exp(-Math.abs(u-(side?12.572:14.736))*3.2)*(.2+.05*r)
      const colour=1.013+.036*(r-.5)-wet-stain-salt
      const wash=side?0:u<7.68&&y<1.508?.236:u<4.04?.095:0
      cs.push(colour+.15*wash,colour+.68*wash,colour+1.12*wash)
      p.setZ(j,.008+r*.006)
    }
    geom.setAttribute('color',new T.Float32BufferAttribute(cs,3))
    f.solid((a+b)*.5,lo+h*.5,.001,geom,tone)
  }
  let start=0
  for(const [u,b,,h]of openings){
    piece(start,u-b*.5,f.grade(start)-.21)
    piece(u-b*.5,u+b*.5,f.grade(u)+h)
    start=u+b*.5
  }
  piece(start,f.L,f.grade(start)-.21)
}

// A step recessed into the actual cut takes up the crossfall under the
// uphill leaf. All casework and the projecting stone noses leave the
// uninterrupted walk along the wall clear at pedestrian height.
function hall(f,[u,b,d,h],col,rise=0,pair=false){
  const y=f.grade(u),floor=Math.max(f.grade(u-b/2),f.grade(u+b/2))+.057,
    lintel=y+h,head=lintel-rise,fan=rise||pair?0:.424,leaf=head-floor-fan,z=-d+.082
  f.box(u,floor-.291,-d*.5,b,.433,d+.059,aged)
  f.box(u,floor-.061,-d*.5,b,.127,d+.159,pale)
  f.box(u,floor-.18,.053,b+.078,.124,.187,stone)
  f.box(u,floor+leaf/2,z-.041,b,leaf,.09,col)
  const cap=rise?head:lintel
  for(const s of S){
    f.box(u+s*(b/2+.085),(cap+floor-.423)*.5,.064,.17,cap-floor+.423,.136,stone)
    f.box(u+s*(b/2+.022),(floor+cap)/2,.127,.055,cap-floor,.067,pale)
    f.box(u+s*(b/2+.092),floor+.041,.086,.201,.268,.192,aged)
    f.bar(u+s*(b/2-.042),floor+leaf/2,z+.026,.077,leaf,.071,col)
    const x=u+s*b*.234
    for(const [t,v]of pair?[[.159,.227],[.482,.314],[.831,.269]]:
      [[.19,.236],[.631,.521]]){
      trim(f,x,floor+leaf*t,z+.021,b*.337,leaf*v,.043,smoke,.029)
      trim(f,x,floor+leaf*t,z+.044,b*.332,leaf*v-.004,.042,col,.035)
      f.bar(x,floor+leaf*t,z+.022,b*.237,leaf*v-.125,.04,col)
    }
    const xk=u+s*.125*b,yk=floor+1.22
    f.ball(xk,yk,z+.073,.051,.051,.046,bronze,7)
    if(pair)f.solid(xk,yk-.067,z+.122,new T.TorusGeometry(.06,.011,5,11),bronze)
  }
  f.bar(u,floor+leaf/2,z+.053,.048,leaf,.048,col)
  f.bar(u,floor+leaf-.036,z+.048,b,.083,.068,col)
  f.bar(u-b*.235,floor+.891,z+.064,b*.212,.069,.03,bronze)
  f.bar(u-b*.235,floor+.895,z+.083,b*.181,.024,.017,iron)
  f.bar(u+b/2+.241,floor+1.332,.079,.091,.181,.116,lead)
  f.bar(u+b/2+.241,floor+1.361,.145,.051,.044,.025,cream)
  if(rise){
    // Cut out the soffit through the whole wall, including its springers.
    const sp=new T.Shape()
    sp.moveTo(-b/2,rise)
    for(let i=0;i<=20;i++)sp.lineTo(-Math.cos(i*Math.PI/20)*b/2,Math.sin(i*Math.PI/20)*rise)
    sp.lineTo(b/2,rise);sp.closePath()
    f.solid(u,head,-d,new T.ExtrudeGeometry(sp,{depth:d+.022,bevelEnabled:false}),stone)
    arc(f,u,head,.082,b,rise,.17,.163,stone)
    arc(f,u,head,.163,b+.069,rise+.036,.05,.053,pale)
    f.solid(u,head,z,new T.CircleGeometry(1,20,0,Math.PI).scale(b/2,rise,1),iron)
    for(let i=-4;i<=4;i++){
      const a=i*.319
      wire(f,[[u,head,z+.055],[u+Math.sin(a)*b*.308,head+Math.cos(a)*rise*.609,z+.065],
        [u+Math.sin(a)*b*.5,head+Math.cos(a)*rise,z+.055]],.012,lead,4)
    }
    for(const s of S)f.box(u+s*(b/2+.09),head,.111,.229,.114,.194,pale)
    f.box(u,lintel+.091,.115,.203,.227,.185,pale)
  }else{
    if(fan){
      f.bar(u,head-fan*.5,z-.018,b,fan,.077,iron)
      trim(f,u,head-fan*.5,z+.033,b-.04,fan-.04,.046,col,.068)
      for(let j=-2;j<=2;j++)for(const s of S)
        f.bar(u+j*b*.172,head-fan*.5,z+.067,.021,.399,.021,lead,s*.554)
    }
    f.box(u,head+.113,.08,b+.408,.237,.178,stone)
    f.box(u,head+.21,.099,b+.452,.062,.209,pale)
  }
}

function light(f,x,y,b,h,c,kind=0){
  const z=.109
  f.box(x,y+h/2,.04,b+.172,h+.161,.067,stone)
  f.bar(x,y+h/2,.085,b,h,.052,smoke)
  if(kind!==1){
    surface(f,high,x,y+.052,z+.011,b-.116,h-.106)
    glass(f.w,f,x,y+.047,z+.035,b-.117,h-.101)
    trim(f,x,y+h/2,z+.059,b-.068,h-.075,.073,c,.064)
    f.bar(x,y+h*.5,z+.061,.052,h,.062,c)
    for(const v of [.31,.697])f.bar(x,y+h*v,z+.065,b,.045,.062,c)
  }
  if(kind)shutters(f,x,y+.031,.127,b-.022,h-.055,c,kind===2)
  f.box(x,y-.063,.107,b+.301,.104,.234,pale)
  f.box(x,y+h+.052,.078,b+.218,.099,.157,stone)
}
function ironWindow(f,u,y,b,h,c){
  light(f,u,y,b,h,c)
  for(let n=-3;n<=3;n++){
    const a=u+n*b*.143
    f.bar(a,y+h*.518,.238,.022,h+.072,.022,iron)
    for(const k of [.16,.78])f.bar(a,y+h*k,.238,.042,.038,.043,lead)
  }
  for(const v of [.032,.16,.78,.982])f.bar(u,y+v*h,.238,b+.168,.024,.032,iron)
}
function support(f,u,y,b,d,n,t){
  f.box(u,y-.133,d*.484,b+.147,.207,d+.095,stone)
  f.box(u,y-.035,d*.492,b+.219,.079,d+.148,pale)
  for(let j=0;j<n;j++)consoleBracket(f,u+(j/(n-1)-.5)*(b-.421),y-.231,d*.919,.285,t,t>.63)
}
function open(f,u,y,b,d=.717){
  support(f,u,y,b,d,b>3.6?4:2,.411)
  ironRail(f,u,y,b-.078,d-.02)
  const n=Math.ceil(b/.599)
  for(let j=0;j<n;j++){
    const a=u+((j+.5)/n-.5)*(b-.078)
    f.bar(a,y+.871,d-.009,.036,.101,.062,iron)
    f.solid(a,y+.459,d-.023,new T.TorusGeometry(.089,.012,4,10).scale(1,2.161,1),iron)
  }
}
// Distinct, layered front and return lights, with deep eaves and separate
// timber aprons. The St Ursula group is prominent in the Castille view.
function room(f,u,y,b,h,d,n,c,bead,stance=false){
  support(f,u,y,b,d,b>3.08?3:2,stance?.478:.71)
  const apron=h*.282,top=h-.168,B=(b-.114)/n
  f.bar(u,y+h*.491,d*.472,b-.054,h-.037,d*.884,0x292924)
  f.bar(u,y+apron*.5,d*.496,b,apron,d,c)
  for(let j=0;j<n;j++){
    const a=u+(j-(n-1)*.5)*B
    trim(f,a,y+apron*.48,d+.028,B-.101,apron-.192,.038,bead)
    f.bar(a,y+apron*.48,d+.041,B-.196,apron-.293,.062,c)
    surface(f,steps,a,y+apron+.019,d+.012,B-.035,top-apron-.038)
    f.bar(a,y+apron+.169,d+.086,.119,.024,.081,bronze)
  }
  glass(f.w,f,u,y+apron+.044,d+.042,b-.134,top-apron-.096)
  for(let j=0;j<=n;j++){
    const a=u+(j-n/2)*B
    f.bar(a,y+top*.5,d+.057,j===0||j===n?.113:.072,top,.076,c)
    f.bar(a,y+(top+apron)*.5,d+.093,.024,top-apron,.047,bead)
  }
  for(const s of S){
    const a=u+s*(b*.5-.015)
    f.bar(a+s*.018,y+apron*.499,d*.492,.06,apron-.229,d-.185,bead)
    f.bar(a+s*.046,y+apron*.5,d*.492,.02,apron-.316,d-.313,c)
    for(const [start,stop]of [[apron,h*.75],[h*.75,top]]){
      f.bar(a,y+(start+stop)/2,d*.498,.063,stop-start,d-.088,slate)
      for(const z of [.065,d*.47,d-.037])f.bar(a+s*.043,y+(start+stop)/2,z,.053,stop-start,.056,c)
    }
  }
  for(const [v,t,k,mat]of [[.041,.083,.089,bead],[apron-.057,.096,.152,c],[apron+.022,.062,.196,bead],
    [h*.75,.068,.161,c],[top,.089,.153,bead],[h-.089,.107,.246,c],[h,.079,.358,bead]]){
    f.bar(u,y+v,d*.514,b+k*.617,t,d+k,mat)
  }
  if(stance){
    for(const s of S)wire(f,[[u+s*b*.441,y+h*.757,d+.012],[u+s*b*.443,y+h*.711,d+.396],
      [u+s*b*.444,y+h*.707,d+.572]],.016,iron,5)
  }
}
function setback(f,u,top,width,depth,h,inset){
  const z=-inset
  f.box(u,top+h*.5-.049,z-depth/2,width,h+.108,depth,stone)
  f.box(u,top+h-.123,z-depth/2,width+.136,.164,depth+.173,pale)
  f.box(u,top+h+.071,z-depth/2,width+.058,.267,depth+.072,stone)
  const n=Math.ceil(width/3.381)
  for(let j=0;j<n;j++){
    const a=u+width*((j+.5)/n-.5)
    f.bar(a,top+h*.518,z+.031,1.097,h*.532,.07,smoke)
    trim(f,a,top+h*.518,z+.079,1.092,h*.531,.059,cream)
    for(const s of S)f.bar(a+.242*s,top+h*.52,z+.089,.413,h*.472,.043,slate)
  }
}
function lane(f,top){
  // The bare blind wall behind the street-name tile and the seam are
  // clear in the westward view from Battery. Do not turn the balconies
  // of the sunlit wall onto this side of the building.
  const line=1.486
  f.box(3.801,line,.024,7.602,.064,.057,aged)
  f.box(.754,8.363,.023,.063,top-3.505,.049,aged)
  f.box(3.896,3.744,.047,.436,.124,.079,aged)
  f.box(1.219,line+.167,.097,.53,.121,.171,stone)
  for(const [u,h]of [[.789,2.821],[3.644,1.473]]){
    const lo=f.grade(u)
    f.column(u,lo+(h-lo)*.5,.108,.033,.036,h-lo,lead,7)
    f.box(u+.089,h-.171,.118,.205,.289,.146,0x9e927f)
  }
  // Long cable drops from the upper street and continues around the
  // angle behind the street-name tile on the other face.
  const rope=[[.13,f.grade(0)+3.1,.146],[.634,.156,.157],[.811,.512,.182],[1.139,.585,.151],
    [2.221,.585,.146],[3.747,.642,.119],[4.013,1.241,.152],[5.021,1.407,.155],
    [7.19,1.503,.121],[8.31,2.571,.142],[10.47,2.611,.143],[11.66,2.887,.108],[12.048,3.165,.171],
    [14.678,3.131,.189],[16.382,4.556,.185],[18.119,4.518,.202],[20.689,4.716,.163],
    [21.811,4.815,.152],[23.856,5.727,.164]]
  wire(f,rope,.019,tar,67)
  wire(f,rope.map(([u,y,d])=>[u,y+.051+Math.sin(u)*.027,d+.011]),.009,lead,53)
  wire(f,[[.047,3.849,.147],[1.741,3.752,.155],[3.113,3.756,.122],[3.754,4.136,.117],
    [3.844,8.762,.124],[3.775,15.382,.116],[3.788,19.371,.129]],.014,tar,24)

  hall(f,melita[0],slate)
  hall(f,melita[1],green,.629,true)
  hall(f,melita[2],umber,.701,true)
  hall(f,melita[3],pine)
  grate(f,7.151,f.grade(7.151)+.601,.543,1.069)
  ironWindow(f,12.651,f.grade(12.651)+1.154,.91,1.633,slate)
  grate(f,19.176,f.grade(19.176)+.732,.563,.908,1)
  pipe(f,14.736,f.grade(14.736)+.127,18.846,0x7a6251)
  pipe(f,22.919,f.grade(22.919)+.043,17.355,0x948470)
  // The sparse e2 strip has two short returns in the surface grid at
  // u~5 and 17. The five Battery levels carry onto the lower part.
  for(const [i,y]of [2.35,5.97,9.59,13.21,16.83].entries()){
    light(f,5.073,y+.056,1.07,i===4?1.807:2.043,i===2?ironBlue:slate,i%2)
    if(i===2)open(f,5.073,y,2.138,.679)
    light(f,9.495,y+.166,1.11,i===4?1.794:1.96,i===2?green:sage,[1,0,2,0,1][i])
    if(i<4)light(f,12.651,y+.848,.684,1.003,lead,1)
  }
  ledge(f,9.495,8.311,1.523,.26)
  for(const [i,y]of [5.423,9.03,12.637,16.244].entries()){
    light(f,16.971,y+.076,1.239,2.123,i===1?green:umber,[1,0,0,2][i])
    if(i===0)open(f,16.971,y,2.072,.513)
    if(i===1)open(f,16.971,y,2.334,.8)
    light(f,21.262,y+.119,1.197,2.182,pine,i%2?1:0)
    if(i<3)grate(f,19.116,y+.627,.502,.779)
  }
  crown(f,.032,14.519,19.52,.308)
  crown(f,14.579,f.L-.031,19.24,.354)
  f.box(f.L/2,top-.061,.092,f.L,.132,.223,pale)
  setback(f,11.688,top,16.763,3.255,2.638,4.133)
}

function rise(f,top){
  for(const [i,bay]of ursula.entries())
    hall(f,bay,[pine,blue,slate,umber,green,0x506d59][i],[0,.72,0,.68,.542,0][i],i===1||i===3||i===5)
  ironWindow(f,7.994,f.grade(7.994)+1.183,.838,1.367,slate)
  grate(f,12.013,f.grade(12.013)+.55,.577,.867)
  ironWindow(f,17.703,f.grade(17.703)+.818,.914,1.911,pine)
  grate(f,23.178,f.grade(23.178)+.636,.882,1.161,1)
  // Lower dark case, rail above, and the two workshop-sized boxes
  // immediately uphill. The 2017 photograph only resolves the ends of
  // these projections, not their exact mullion count or door colours.
  for(const [i,u]of [2.178,5.632,10.097].entries()){
    const low=i===0?6.463:7.593
    if(i===1){
      room(f,u,low,3.388,2.933,1.091,4,blue,ironBlue)
      light(f,u,11.215,1.292,2.419,blue)
      open(f,u,11.176,3.136,1.09)
    }else{
      light(f,u,low+.102,1.094,2.274,i?slate:pine,i?2:1)
      light(f,u,11.069,1.176,2.36,i?slate:pine,i?1:0)
      if(i)open(f,u,11.023,2.412,.832)
    }
    light(f,u,14.459,1.134,2.069,i===1?ironBlue:green,i%2?0:1)
    light(f,u,17.744,.969,1.281,lead)
  }
  crown(f,.031,11.964,17.26,.381)
  ledge(f,5.632,14.149,4.061,.368)
  room(f,14.619,9.411,3.427,2.908,1.123,4,umber,tawny,true)
  room(f,14.619,12.811,3.52,2.868,1.133,4,ironBlue,slate,true)
  open(f,14.619,16.437,3.315,.986)
  light(f,14.619,16.527,1.282,2.276,slate)
  for(const y of [9.631,12.93,16.596])light(f,17.814,y,.94,1.977,lead,y>15?0:1)
  crown(f,12.024,18.932,19.543,.36)
  // End at the cornice shared with the fanlights facing Upper Barrakka.
  for(const [i,u]of [20.387,23.178,25.711].entries()){
    const c=i===0?green:i===1?slate:umber
    sash(f,u,9.807,1.161,2.193,c,i===1?'':'l')
    light(f,u,13.309,1.18,2.209,c,i===2?2:0)
    if(i!==1)pediment(f,u,15.827,1.563,.419,i===0)
    light(f,u,17.927,1.173,1.269,i===0?sage:lead,i===2?1:0)
  }
  crown(f,18.989,f.L-.031,16.792)
  f.box(f.L/2,top-.06,.08,f.L,.132,.236,pale)
  for(const [u,c]of [[.463,lead],[12.572,tar],[18.913,0x98664a],[24.581,lead]]){
    const v=f.grade(u)+.169
    pipe(f,u,v,(u>18?16.247:16.668)-v,c)
  }
  const pts=[[.051,5.727,.154],[1.473,5.683,.149],[3.364,5.756,.163],
    [4.279,6.691,.182],[5.707,6.823,.224],[8.644,6.674,.173],[10.511,7.335,.173],
    [12.832,7.376,.178],[13.761,8.473,.231],[15.863,8.527,.194],[17.959,8.46,.147],
    [19.073,9.321,.126],[21.171,9.326,.136],[23.776,9.194,.141],[27.878,9.326,.137]]
  wire(f,pts,.019,tar,49)
  wire(f,pts.map(([x,y,d])=>[x,y+.069*Math.cos(x*.63)+.089,d+.015]),.011,lead,50)
  // The higher pocket in the survey is recessed behind the earlier
  // cornice. Keep the entire garden-side roofline clear at the return.
  setback(f,20.805,top,4.226,5.414,2.916,.613)
  setback(f,20.952,top+2.941,3.041,3.535,2.832,1.758)
}

export function lowerWestFront(w,face,id,e,top=20.1){
  const openings=lowerWestCuts(id,e,face.L)
  if(!openings)return false
  const f=annaFrame(w,face)
  masonry(f,openings,top,e===3)
  if(e===2)lane(f,top)
  else rise(f,top)
  f.finish()
  return true
}
