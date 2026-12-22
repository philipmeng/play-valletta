import * as T from 'three'
import {surface,glass} from './storefront.js'

// The galleries are read from the lane towards North Street. Both oblique
// photographs see the fronts and cheeks in different proportions. Survey the
// front, the short exposed return and the timber plinth separately.
const stone='stone',pale='light',dark='dark',pair=[-1,1]
const soot=0x282624,ash=0x8e8574,bone=0xdbd2bb,blue=0x91a6b4,silver=0xaeb1aa
const cocoa=0x593f34,iron=0x413a32,tan=0xbf9c63,green=0x28514b,slate=0x656766
const lime=0xe1cb9a,cream=0xdad1b6,ochre=0xddbe77
const shot=(src,H)=>rect=>[src,rect.map((p,i)=>960*p/(i%2?H:1920))]
const east=shot('hr-houses',1276),west=shot('nc-republic',1276)
const windows=[
  [blue,east([401,984,424,984,425,1077,398,1081]),east([429,981,457,981,456,1077,430,1078]),
    east([428,1089,454,1088,453,1115,429,1117])],
  [silver,east([482,778,513,757,515,847,480,857]),east([517,757,548,757,550,847,517,848]),
    east([519,855,548,853,548,877,518,878])],
  [cream,east([477,522,510,504,511,608,481,628]),east([516,502,550,501,551,604,514,605]),
    east([517,614,550,612,551,649,518,647])],
  [ash,east([393,810,423,795,422,880,395,893]),east([429,791,455,791,456,880,428,880]),
    east([426,889,456,887,456,918,427,920])],
  [ochre,east([398,606,425,590,425,659,401,671]),east([426,582,456,584,457,662,427,664]),
    east([428,669,458,667,458,715,430,717])],
  [0x517aa6,east([406,402,425,389,424,460,405,478]),east([433,376,463,377,463,459,433,460]),
    east([430,468,459,468,460,516,430,514])],
  [bone,west([1284,590,1312,591,1312,648,1284,648]),west([1269,588,1280,589,1281,645,1268,647]),
    west([1283,649,1316,652,1316,675,1283,667])],
  [0x7d8b80,west([1348,567,1379,576,1379,615,1348,613]),west([1331,565,1345,563,1346,612,1331,615]),
    west([1349,635,1385,640,1383,663,1349,657])],
  [0xb39870,west([1229,391,1298,431,1299,496,1229,463]),west([1214,389,1226,383,1227,463,1217,466]),
    west([1236,471,1288,497,1289,521,1236,496])]
]
const shutter=west([773,86,800,101,797,216,775,207])
const glazing=east([1020,830,1063,821,1065,956,1017,966])
const grille=east([1097,830,1129,839,1131,953,1096,955])
const holy=['hr-houses',1920,1276,[566,1027,598,1026,599,1116,567,1116]]
const bolt=0xb6965e

function support(f,u,y,d,b,material){
  const s=new T.Shape()
  s.moveTo(.027,0);s.lineTo(d,0);s.lineTo(d,-.101)
  s.quadraticCurveTo(d*.956,-.217,d*.814,-.223)
  s.bezierCurveTo(d*.53,-.219,d*.59,-.518,d*.294,-.563)
  s.lineTo(.195,-.698);s.lineTo(.025,-.698);s.closePath()
  const g=new T.ExtrudeGeometry(s,{bevelEnabled:false,curveSegments:4,depth:b}).rotateY(-Math.PI/2)
  f.solid(u+b/2,y,0,g,material)
  f.box(u,y-.112,d*.52,b+.085,.079,d*.952,material)
}
function arm(f,a,b,r,c=iron){
  const v=new T.Vector3(...a),w=new T.Vector3(...b),p=v.clone().lerp(w,.5)
  const g=new T.CylinderGeometry(r,r,v.distanceTo(w),5,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),w.sub(v).normalize()))
  f.solid(p.x,p.y,p.z,g,c)
}

function timber(w,f,map,x,y,b,h,j,n,d=.885,open=false){
  const [c,light,side,panel]=windows[j],{box}=f
  const lower=h*(j===4?.356:.312),glazingHeight=h-lower-.105
  box(x,y+h*.5,d*.497,b-.019,h-.011,d*.986,c)
  map(...light,x,y+lower,d+.008,b-.067,glazingHeight,{sx:5,sy:4,gain:j===0?[.78,.955,1.26]:1})
  glass(w,f,x,y+lower+.016,d+.013,b-.093,glazingHeight-.045)
  const plinths=n===3?1:n===4?2:3
  for(let i=0;i<plinths;i++){
    const a=x+b*((i+.5)/plinths-.5),width=b/plinths-.118
    map(...panel,a,y+.072,d+.012,width,lower-.143,{sx:2,sy:2})
    for(const s of pair)box(a+s*width/2,y+lower/2,d+.034,.042,lower-.105,.044,c)
  }
  for(let k=0;k<=n;k++)box(x+(b-.048)*(k/n-.5),y+(h+lower)*.5,d+.032,k===0||k===n?.069:.046,h-lower,.063,c)
  for(const s of pair){
    const edge=x+s*(b/2+.012)
    map(...side,edge,y+lower,d/2,d-.111,glazingHeight,{side:s,sx:2,sy:3})
    map(...panel,edge,y+.072,d/2,d-.142,lower-.143,{side:s,sx:2,sy:2})
    for(const a of [.048,d-.016])box(edge,y+h*.5,a,.06,h,.065,c)
    for(const a of [.15,d-.148])box(edge,y+.5*lower,a,.045,lower-.179,.04,c)
  }
  for(const [v,t,e,m]of [[-.187,.147,.092,stone],[-.091,.077,.152,pale],[.008,.084,.076,c],
    [lower-.062,.046,.088,c],[lower+.008,.084,.102,c],[h*.812,.046,.055,c],
    [h-.067,.089,.086,c],[h+.018,.081,.162,c],[h+.09,.064,.223,j===5?0x77392e:ash]])
    box(x,y+v,d*.521,b+e,t,d+e*.785,m)
  const p=b>2.586?[-.385,0,.385]:[-.354,.354]
  for(const q of p)support(f,x+b*q,y-.246,d,.241,j===3||j===8?dark:stone)
  if(!open)return
  // The open lower light is hinged at the transom. Its stays and cheek are
  // visible independently of the glass when walking under the gallery.
  const angle=-.558,H=h*.812-lower-.071,W=b/n-.048,X=x-b/2+b*.5/n
  const Y=y+.812*h,D=d+.082,drop=H*Math.cos(angle),projection=-H*Math.sin(angle)
  const frame={solid:(a,v,t,g,m)=>{
    const [xx,zz]=f.at(a,t)
    w.mesh(g,m,xx,v,zz,f.yaw,0,angle)
  }}
  surface(frame,['hr-houses',1920,1276,[1542,433,1587,416,1534,527,1486,545]],X,
    Y-(drop+H)/2,D+projection*.5,W,H)
  for(const s of pair){
    const u=X+s*W/2
    box(u,Y-drop/2,D+projection/2,.045,H,.05,c,0,angle)
    arm(f,[u,Y-H,d+.038],[u,Y-drop,D+projection],.012)
  }
  for(const v of [0,.523,1])box(X,Y-drop*v,D+projection*v,W,.048,.053,c,0,angle)
}

function opening(f,map,u,y,b,h,shut=false){
  const {box}=f
  box(u,y+h/2,.08,b+.119,h+.086,.102,soot)
  map(...glazing,u,y,.141,b,h)
  for(const a of [-1,0,1])box(u+a*b*.493,y+h/2,.169,.047,h+.065,.058,cream)
  for(const v of [0,.698,1])box(u,y+h*v,.167,b+.091,.054,.068,cream)
  if(shut)for(const s of pair){
    map(...shutter,u+s*b*.254,y,.197,b*.468,h,{mirror:s<0})
    for(const v of [.036,.419,.97])box(u+s*b*.254,y+h*v,.211,b*.458,.051,.031,slate)
  }
  box(u,y-.087,.153,b+.209,.117,.322,stone)
  box(u,y-.028,.176,b+.276,.063,.339,pale)
  box(u,y+h+.114,.112,b+.272,.17,.194,stone)
  box(u,y+h+.211,.154,b+.39,.064,.302,pale)
}
function guard(f,x,y,b,d=.647){
  const {box}=f
  box(x,y-.069,d*.524,b+.167,.137,d+.098,stone)
  for(const s of pair){
    support(f,x+s*b*.358,y-.122,d,.179,pale)
    for(const v of [.068,.89])box(x+s*b*.5,y+v,d*.5,.038,.043,d,iron)
    for(let k=1;k<4;k++)box(x+s*b*.5,y+.47,d*k/4,.026,.834,.029,iron)
  }
  for(const v of [.068,.163,.788,.89])box(x,y+v,d,b+.075,.042,.05,iron)
  for(let k=0;k<=6;k++){
    const u=x+b*(k/6-.5)
    box(u,y+.472,d,.023,.83,.024,iron)
    if(k<6)f.solid(u+b/12,y+.462,d,new T.TorusGeometry(.111,.012,4,12).scale(1,1.79,1),iron)
  }
}
function doorstep(f,x,y,b){
  const bot=Math.min(f.grade(x-b*.5),f.grade(x+b*.5))-.172
  f.box(x,(bot+y)*.5,.197,b+.263,y-bot,.381,dark)
  f.box(x,y-.019,.217,b+.323,.056,.441,pale)
}
function doorway(f,x,b,c,arched=true){
  const y=f.grade(x)+.104,h=arched?2.223:2.667,{box}=f
  doorstep(f,x,y,b)
  box(x,y+.5*h,.092,b+.16,h+.166,.106,soot)
  box(x,y+h*.5,.163,b,h,.062,c)
  const m=new T.Color(c).multiplyScalar(.691).getHex()
  for(const s of pair){
    const a=x+s*b*.249
    for(const [r,l] of [[.239,.327],[.473,.085],[.724,.311]]){
      box(a,y+h*r,.197,b*.369,h*l,.035,m)
      box(a,y+h*r,.214,b*.312,h*l-.072,.027,c)
    }
    box(x+s*(b/2+.117),y+h/2,.121,.166,h+.11,.195,pale)
    box(x+s*(b/2+.117),y+h,.168,.262,.115,.265,stone)
    box(x+s*(b/2+.117),y+.167,.164,.258,.446,.271,dark)
    f.ball(x+s*.154,y+1.062,.241,.051,.056,.06,bolt,7)
  }
  box(x,y+.14,.213,b-.026,.143,.028,0x8c7752)
  box(x,y+h*.5,.211,.031,h,.034,m)
  box(x,y+h,.184,b+.06,.097,.127,c)
  if(arched){
    const r=b/2
    f.solid(x,y+h,.146,new T.CircleGeometry(r,24,0,Math.PI).scale(1,.795,1),soot)
    for(const [t,e,d,m] of [[.08,.083,.139,stone],[.172,.032,.167,pale]])
      f.solid(x,y+h,d,new T.TorusGeometry(r+t,e,5,19,Math.PI).scale(1,.797,1),m)
    for(let j=1;j<=5;j++){
      const a=j*Math.PI/6
      arm(f,[x,y+h,.196],[x+r*Math.cos(a),y+h+.795*r*Math.sin(a),.198],.016)
    }
    box(x,y+h+r*.795+.105,.167,.163,.243,.184,pale)
  }else{
    box(x,y+h+.087,.143,b+.333,.156,.236,pale)
    box(x,y+h+.179,.161,b+.414,.059,.341,stone)
  }
  box(x+b/2+.312,y+1.316,.17,.116,.198,.065,slate)
  for(let j=0;j<3;j++)f.ball(x+b/2+.312,y+1.263+.052*j,.207,.021,.013,.017,bone,5)
}

// A shallow splay on the circular corner shaft lets the shrine face the
// approach from the west. It is outside the upper box of the first gallery.
function shrine(w,f,u,y){
  const angle=.635,c=Math.cos(angle),s=Math.sin(angle),yaw=f.yaw+angle
  const at=(x,d)=>f.at(u+x*c+d*s,.506-x*s+d*c)
  const box=(x,v,d,a,b,t,m,tilt=0)=>{
    const [X,Z]=at(x,d);w.box(X,y+v,Z,a,b,t,m,yaw,tilt)
  }
  const solid=(x,v,d,g,m)=>{
    const [X,Z]=at(x,d);w.mesh(g,m,X,y+v,Z,yaw)
  }
  const radius=.347,top=1.661
  f.column(u,y-1.949,.107,.315,.326,4.043,pale,15)
  for(const [v,r,h,m] of [[-3.676,.365,.163,dark],[-.352,.337,.143,stone],[-.22,.392,.123,pale],
    [-.129,.471,.086,stone],[-.048,.548,.107,pale]])f.column(u,y+v,.174,r,r-.025,h,m,16)
  box(0,.911,-.241,1.066,1.844,.519,stone)
  box(0,.931,.019,.914,1.805,.092,pale)
  box(0,.033,.06,1.236,.151,.642,pale)
  box(0,.186,.044,.823,.145,.224,stone)
  box(0,1.042,.069,.73,1.389,.055,soot)
  // Back wall, robe, hands and head have different depths on the same UV map.
  const bell=(x,y)=>Math.exp(-x*x-y*y)
  surface({solid},holy,0,.304,.108,.716,1.703,(a,b)=>{
    const x=a-.5
    return .125*bell((x+.012)/.151,(b-.796)/.108)+.163*bell(x/.321,(b-.556)/.193)
      +.127*bell(x/.242,(b-.25)/.284)+.051*bell((x-.234)/.141,(b-.132)/.144)
  },.345)
  for(const q of pair){
    box(q*.428,1,.103,.103,1.651,.175,pale)
    for(const [v,b,h] of [[.231,.153,.116],[1.629,.145,.102],[1.713,.188,.048]])
      box(q*.428,v,.152,b,h,.205,stone)
    box(q*.517,1.035,.086,.038,1.674,.142,cream)
  }
  for(const [r,t,d]of [[radius+.013,.025,.143],[.429,.069,.109],[.508,.027,.111]])
    solid(0,top,d,new T.TorusGeometry(r,t,6,20,Math.PI),pale)
  for(let k=0;k<11;k++){
    const a=Math.PI*(k+.5)/11
    box(.327*Math.cos(a),top+.327*Math.sin(a),.145,.068,.044,.055,bone,a-Math.PI*.5)
  }
  for(const [v,a,b,t,m]of [[2.217,1.09,.091,.32,stone],[2.289,1.232,.074,.431,pale],
    [2.369,1.32,.088,.506,pale]])box(0,v,.018,a,b,t,m)
  solid(0,2.409,.011,new T.CircleGeometry(.59,22,0,Math.PI).scale(1,.371,1),stone)
  solid(0,2.419,.081,new T.TorusGeometry(.592,.064,6,20,Math.PI).scale(1,.396,1),pale)
  box(0,2.688,-.044,.216,.157,.231,pale)
  box(0,2.899,-.018,.077,.419,.091,pale)
  box(0,2.967,-.016,.308,.072,.104,pale)
}

function foldedShop(f,x,y,b,wood,shade){
  const {box}=f
  const low=f.grade(x)+.11,h=y-low
  doorstep(f,x,low,b)
  box(x,low+h/2,.095,b+.223,h+.01,.122,soot)
  box(x,low+h/2,.169,b,h,.038,wood)
  const n=Math.round(h/.067)
  for(let k=0;k<n;k++)box(x,low+(k+.42)*h/n,.191,b-.022,.015,.019,shade)
  box(x,low+.044,.205,b+.037,.085,.078,iron)
  for(const s of pair)box(x+s*(b/2+.019),low+h/2,.207,.078,h,.088,cocoa)
  for(const [v,a,r,t,m]of [[.052,.184,.139,.274,cocoa],[.283,.171,.385,.238,0x432e23],
    [.498,.233,.087,.284,cocoa],[.571,.323,.081,.361,0x402a21]])
    box(x,y+v,.151,b+a,r,t,m)
  for(let k=0;k<5;k++){
    const a=x+b*((k+.5)/5-.5)
    box(a,y+.284,.289,b/5-.042,.299,.058,0x755445)
    box(a,y+.294,.321,b/5-.117,.213,.028,cocoa)
    box(a,y+.293,.338,b/5-.169,.101,.021,0x7d5c47,.141)
  }
}

export function hospitalCorner(w,f,map){
  const {box,grade}=f,base=grade(43.37)
  // The two shutters sit on opposite sides of a narrow rusticated pier.
  // The statuary stands above the circular end of the last pier.
  for(const [x,b]of [[39.621,.872],[42.657,.571],[45.831,.688],[46.437,.498]]){
    for(let k=0;k<12;k++){
      box(x,base-.047+k*.321,.113,b,.305,.172,pale)
      if(k===1||k===10)box(x,base+.081+k*.321,.164,b+.019,.048,.192,stone)
    }
  }
  foldedShop(f,44.183,base+2.666,2.271,0xa49073,0x665a46)
  foldedShop(f,41.097,base+2.666,2.114,0x988671,0x6f5e4f)
  box(42.877,base+3.391,.194,7.449,.113,.343,stone)
  box(42.936,base+3.492,.201,7.551,.093,.441,pale)
  shrine(w,f,46.531,base+3.552)
  // The profile at the street corner continues upwards as a plain ashlar
  // shaft. The pale blue, grey, warm yellow and dark blue boxes share a line.
  f.column(46.549,base+11.706,-.091,.419,.419,10.472,stone,12)
  for(const v of [7.117,10.415,13.412,16.719])f.column(46.549,base+v,-.091,.465,.437,.136,pale,12)
  for(const [x,y,b,h,style,lights]of [
    [44.266,3.762,2.964,2.81,0,5],[44.277,7.034,2.892,2.61,3,5],
    [44.275,10.214,2.857,2.619,4,5],[44.226,13.486,2.886,2.559,5,5],
    [41.023,3.782,2.202,2.718,1,3],[41.077,7.136,2.324,2.691,1,4],
    [41.089,10.418,2.276,2.743,2,4],[41.05,13.708,2.284,2.632,2,4]]){
    timber(w,f,map,x,base+y,b,h,style,lights,.869,style===1&&y<4)
  }
  // Recessed openings, a triangular hood, and the grille visible just
  // beyond the powder-blue gallery in the downhill photograph.
  const middle=grade(36.811)
  doorway(f,37.575,1.258,0x534038)
  opening(f,map,35.869,middle+.809,.901,1.619)
  for(let k=-3;k<=3;k++)box(35.869+k*.138,middle+1.623,.217,.019,1.705,.034,iron)
  for(const s of pair)box(35.869,middle+1.623+s*.493,.218,1.076,.029,.039,iron)
  box(37.572,middle+2.908,.456,1.665,.077,.956,0x744032,0,.328)
  for(const s of pair)arm(f,[37.575+s*.779,middle+2.552,.093],[37.575+s*.779,middle+2.789,.867],.021)
  for(const [k,style] of [6,8,2,6].entries())
    timber(w,f,map,36.882,middle+3.802+3.263*k,2.411,k===3?2.618:2.707,style,4,.834,k===0)
  const a=grade(30.82)
  doorway(f,33.203,1.237,0x666653,false)
  doorway(f,30.865,1.483,green)
  doorway(f,28.785,1.003,0x7f7056,false)
  timber(w,f,map,33.064,a+3.744,2.249,2.713,3,3)
  timber(w,f,map,30.171,a+3.744,2.67,2.68,2,5,.903,true)
  timber(w,f,map,31.064,a+7.521,3.198,2.643,8,5)
  for(const [x,y,b,h]of [[33.777,7.529,.934,2.305],[30.118,11.432,1.39,2.162],[33.148,11.454,1.159,2.088]]){
    opening(f,map,x,a+y,b,h,x===33.148)
    guard(f,x,a+y,Math.max(b+.267,1.404))
  }
  const acx=32.968,acy=a+6.957
  box(acx,acy,.413,.817,.566,.413,bone)
  box(acx,acy,.626,.603,.45,.029,iron)
  for(let k=-3;k<=3;k++)box(acx+k*.082,acy,.652,.021,.442,.031,cream)
  for(let k=-2;k<=2;k++)box(acx,acy+k*.086,.654,.607,.025,.032,bone)
  for(const s of pair)box(acx+s*.281,acy-.314,.361,.051,.059,.573,iron)
  // An older green shop surround, the enclosed gallery with lace behind
  // its upper lights, and the deep iron rails seen from the opposite end.
  const v=grade(24.614)
  doorway(f,22.836,1.294,0x364c45)
  box(25.893,v+1.472,.125,2.858,2.969,.172,green)
  for(let k=0;k<4;k++){
    const u=25.893+(k-1.5)*.676
    map(...grille,u,v+.627,.221,.576,1.816,{gain:1.167,mirror:k%2===0})
    glass(w,f,u,v+.625,.229,.574,1.824)
    box(u,v+.347,.226,.532,.374,.044,0x48695b)
    box(u,v+2.665,.221,.563,.245,.049,soot)
    if(k<3)box(u+.338,v+1.401,.236,.065,2.725,.067,0x416454)
  }
  box(25.893,v+3.007,.207,3.043,.129,.364,green)
  box(25.893,v+3.111,.236,3.149,.066,.394,0x5b7064)
  doorstep(f,25.893,v+.144,2.693)
  timber(w,f,map,23.12,v+3.697,2.208,2.842,6,3,.953)
  timber(w,f,map,26.158,v+3.696,2.52,2.846,7,4,.928)
  for(const [k,j] of [8,4,5].entries()){
    timber(w,f,map,25.684,v+7.029+k*3.21,2.862,k===2?2.505:2.622,j,5)
    opening(f,map,22.972,v+7.172+k*3.211,1.144,2.097,k===1)
    if(k!==1)guard(f,22.972,v+7.172+k*3.211,1.692)
  }
  for(const s of pair)box(26.11+s*1.167,v+4.68,1.323,.031,.042,.927,slate)
  for(let j=0;j<6;j++)box(26.11,v+4.675,.968+j*.152,2.394,.013,.018,iron)
  for(const x of [28.257,38.699,42.517]){
    const y=grade(x)+2.762
    box(x,y+5.554,.099,.026,11.097,.032,iron)
    for(let k=0;k<5;k++)box(x,y+k*2.341,.108,.075,.046,.044,slate)
  }
}
