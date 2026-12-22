import * as T from 'three'
import {annaFrame,annaDoor,annaPipe,annaUnit,annaWire,annaGrate} from './annaStreet.js'
import {gallery,sash,metal,ledge,pots} from './ursulaCentral.js'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'

// The long elevation faces the narrow cross street. It has two more
// storeys above the old cornice. The shorter side faces the gardens.
const prison=3509826,houses=824472096,S=[-1,1]
const limestone='stone',pale='light',weather='dark',deep=0x22322f,pine=0x224339
const sage=0x627566,cream=0xdfd7bf,egg=0xece6d6,oak=0x946948,iron=0x282b2a
const grey=0x6c7778,navy=0x314b5e,blue=0x435c6a,red=0x802e30,umber=0x543e32
const plan={
  [prison]:[
    [[6.32,1.75,1.079,3.145],[25.41,2.36,1.389,3.703],[44.52,2.103,1.243,3.657]],
    [[7.37,1.84,.833,3.297],[25.366,1.816,.819,3.284],[46.185,1.921,.876,3.28],[64.19,1.718,.897,3.138]]
  ],
  [houses]:[
    [[3.782,1.317,.517,2.864,pine],[10.31,1.259,.545,2.805,cream],[14.98,1.119,.498,2.659,grey],
     [21.2,1.518,.702,3.153,oak,.492],[31.112,1.196,.635,2.718,navy],[35.859,1.253,.538,2.75,pine],
     [43.762,1.781,.789,3.122,umber,.641],[52.592,1.1,.52,2.875,cream],[59.276,1.549,.63,2.957,sage],
     [66.478,1.232,.493,2.712,navy],[73.703,1.262,.586,3.177,oak,.433]],
    // The third slot is an open court cut all the way through the roof.
    [[2.865,2.258,2.545,3.17],[8.033,1.55,1.118,2.988],
     [15.89,7.487,10.334,21.65],[22.127,1.301,.628,2.799,egg],[26.636,1.499,.502,2.893,grey],
     [31.684,1.337,.564,2.95,cream],[36.365,1.336,.544,2.865,oak],[44.389,2.031,2.08,3.134]],
    [],
    [[4.277,1.216,.502,2.649,grey],[11.621,1.263,.422,2.719,pine],[17.462,1.261,.634,2.609,oak]],
    [[2.941,1.14,.904,2.736,umber],[7.933,1.336,.627,2.905,red],[14.22,1.48,.546,2.985,grey],
     [19.684,1.263,.563,2.79,cream],[24.021,1.813,.813,3.066,navy,.473],
     [32.609,1.294,.641,2.806,oak],[38.412,1.385,.661,2.725,pine]],
    [[5.167,1.123,.567,2.736,oak],[11.928,1.332,.587,2.743,sage],[19.317,1.08,.549,2.621,pine],
     [28.64,1.336,.538,2.751,cream],[33.221,1.325,.662,2.941,red],
     [41.722,1.34,.462,2.729,grey],[49.242,1.208,.485,2.907,pine]]
  ]
}
for(const faces of Object.values(plan))for(const row of faces)
  for(let i=0;i<row.length;i++){
    const [centre,width,depth,height,c,r]=row[i]
    row[i]={centre,width,depth,height,c,r}
  }
export function mediterranCuts(id,e,L){return plan[id]?.[e]}
const levels=[
  [.36,.36,-.31,-.31,-.31,-.31,-.54,-.54,-.54,-.54,-.54,-.54,-.54,-.54,-.51,-.51,-.51,-.51,-.51],
  [-.51,-.51,-.51,-9.46,-9.46,-2.58,-2.58,-2.58,-5.98,-5.98,-8.22,-8.22],
  [-8.22,-8.22],[-8.22,-8.22,-9.47,-9.47,-9.47,-9.47],
  [-9.47,-9.47,-9.47,-9.47,-9.47,-9.47,-9.47,-9.47,-8.13,-8.13,-8.13],
  [-1.663,-1.663,-1.663,-1.663,-.54,-.54,-.54,-.54,-.54,-.54,-.31,.36,.36]
]
export function mediterranRoofs(id,e,bays,fLength){
  if(!plan[id]?.[e])return
  for(const [i,b]of bays.entries()){
    b.roof=id===prison?13.079:levels[e][i]
    b.seed=1
  }
}

const flats=q=>['hz-flats',2048,1352,q]
const saints=q=>['mr-paul',3351,4479,q]
const lights=[
  flats([833,451,888,432,888,571,835,580]),flats([1148,463,1184,491,1182,598,1149,579]),
  flats([843,228,894,211,894,347,843,361]),flats([386,817,448,796,448,888,386,907]),
  flats([1168,1243,1212,1243,1212,1320,1168,1320]),flats([1277,271,1299,283,1299,343,1277,334])
]
function casement(f,x,y,b,h,c,v,d=.077){
  const bar=f.bar
  bar(x,y+h*.5,d-.014,b+.114,h+.116,.081,0x544f42)
  surface(f,lights[v%lights.length],x,y,d+.031,b,h)
  for(const s of S){
    bar(x+s*(b-.053)/2,y+h/2,d+.058,.058,h,.06,c)
    bar(x,y+(s===1?h-.024:.024),d+.066,b,.053,.059,c)
  }
  const t=h*.748
  if(v===4){
    for(let j=1;j<11;j++)bar(x,y+h*j/11,d+.056,b-.06,.032,.058,c)
  }else{
    bar(x,y+t,d+.049,b-.026,.05,.046,c)
    bar(x,y+t*.5,d+.05,.046,t,.062,c)
    if(v===1||v===3)for(const j of [.25,.5])bar(x,y+h*j,d+.056,b-.041,.028,.04,c)
    if(v===3){
      bar(x,y+t+.166,d+.161,b-.085,.361,.052,0x64736d,0,-.477)
      bar(x,y+t+.012,d+.238,b-.055,.044,.046,c)
    }
    if(v===5)bar(x+b*.48,y+.5*t,d+.187,.062,t,.31,c)
  }
  bar(x,y-.043,d+.036,b+.189,.083,.214,0xbfa784)
}
function fence(f,x,y,d,b,c,loops=false){
  const n=Math.max(3,Math.round(b/.16))
  for(const h of [.048,.904,1.056])f.bar(x,y+h,d,b+.038,.042,.053,c)
  for(let j=0;j<=n;j++){
    const u=x+b*(j/n-.5)
    f.bar(u,y+.545,d,j%n?.017:.044,1.036,.03,c)
    if(loops&&j<n){
      const a=b/(2*n)
      for(const s of S)f.bar(u+a,y+.546,d, .018,.715,.02,c,s*.202)
    }
  }
}
function band(f,a,b,y,h,t,mat=limestone){
  f.box((a+b)/2,y,t*.488,b-a,h,t,mat)
}
function washing(f,x,y,d){
  for(const s of S)f.bar(x+s*1.36,y,d+.538,.027,.033,1.176,iron)
  annaWire(f,[[x-1.36,y,d+1.103],[x,y-.172,d+1.103],[x+1.36,y,d+1.103]],.011,iron)
  for(const [i,c]of [egg,0xb9c8cb,cream,0xe7e2d7,0xeeeae4].entries()){
    const h=i%2?.715:.492,u=x+(i-2)*.501
    f.bar(u,y-.147+Math.abs(i-2)*.047-h/2,d+1.105,.471,h,.039,c,(i-2)*.034,.172)
    f.bar(u-.168,y-.128+Math.abs(i-2)*.05,d+1.074,.024,.087,.044,oak)
  }
}
function entry(f,q){
  const {centre:x,width:b,depth:d,height:h}=q,y=f.grade(x)
  f.box(x,y+.075,-d*.49,b,.157,d+.058,'paving')
  f.box(x,y+h/2,-d+.049,b,h,.086,deep)
  for(const s of S){
    const u=x+s*b*.244
    f.bar(u,y+h*.419,-d+.101,b*.44,h*.771,.058,pine)
    f.bar(u,y+h*.266,-d+.137,b*.339,h*.358,.033,deep)
    surface(f,lights[s===1?3:1],u,y+h*.471,-d+.158,b*.364,h*.311)
    for(const t of S)f.bar(u+t*b*.071,y+h*.63,-d+.187,.024,h*.319,.026,pine)
    f.bar(x+s*.108,y+1.235,-d+.213,.031,.382,.039,0xb9a372)
    f.box(x+s*(b+.182)/2,y+h*.499,.064,.184,h,.132,pale)
  }
  surface(f,lights[1],x,y+h*.833,-d+.125,b*.93,h*.124)
  f.box(x,y+h+.076,.077,b+.37,.173,.163,pale)
  for(let i=-2;i<=2;i++)f.bar(x+i*b*.18,y+h*.899,-d+.164,.02,h*.145,.036,deep)
  f.bar(x-b/2-.244,y+1.361,.105,.169,.39,.094,iron)
  for(let j=0;j<4;j++)f.bar(x-b/2-.244,y+1.223+j*.072,.159,.103,.036,.021,cream)
}

// Block 3, central paired stone balustrade and the smaller rhythm above
// the projecting dentils. Each half shares the horizontal datums used by
// the adjoining St Christopher Street and St Ursula Street elevations.
function oldPrison(f,e,doors){
  const front=e===0,L=f.L,datum=-5.272
  const xs=front?[2.755,6.32,9.886,13.953,17.189,20.43,23.852,26.976,30.274,33.5,36.728,40.649,44.52,48.11]:
    [3.284,6.351,9.724,12.813,17.5,20.418,23.327,26.98,31.539,33.793,38.68,40.93,45.636,47.913,52.736,55.042,59.583,63.53,66.51,69.593]
  band(f,0,L,datum-.144,.256,.262)
  band(f,0,L,8.311,.134,.375,weather)
  band(f,0,L,8.456,.196,.582,pale)
  band(f,0,L,12.97,.239,.202)
  for(let x=.21;x<L-.08;x+=.4)f.bar(x,8.188,.17,.151,.172,.309,0xc2a77c)
  for(const q of doors)entry(f,q)
  const packs=front?[[0,2],[3,5],[6,7],[8,10],[11,13]]:[[0,3],[4,6],[7,7],[8,9],[10,11],[12,13],[14,15],[16,19]]
  for(const [i,j] of packs){
    const a=xs[i]-1.44,b=xs[j]+1.44
    band(f,a,b,datum+3.172,.419,.237,pale)
    band(f,a,b,9.564,.306,.209,pale)
    band(f,a,b,12.469,.261,.264,pale)
    const points=[a,...xs.slice(i,j).map((x,k)=>(x+xs[i+k+1])/2),b]
    for(const x of points){
      f.box(x,datum+1.514,.122,.254,3.047,.234,pale)
      f.box(x,11.103,.141,.263,2.749,.251,limestone)
    }
  }
  if(front){
    f.box(1.705,-9.627,.025,3.41,8.468,.047,0xe3ddd0)
    const y=f.grade(.62)
    surface(f,flats([1049,1108,1091,1110,1090,1145,1050,1142]),.778,y+2.214,.119,.761,.609)
    for(const s of S){
      const a=25.41+s*3.165
      for(const k of [-1,1])f.box(a+k*1.32,-8.474,.109,.41,6.298,.246,pale)
      f.box(a,-11.293,.094,2.368,.648,.219,pale)
      fence(f,a,-11.045,.309,2.261,iron)
      for(const j of [-1,1])casement(f,a+j*.567,-10.77,.844,4.873,deep,2)
    }
    for(const y of [-1.99,1.323,4.62]){
      f.box(25.41,y-.123,.537,5.574,.247,1.267,pale)
      for(const j of [-1,0,1]){
        const x=25.41+j*2.39
        f.box(x,y-.414,.433,.429,.599,.91,limestone)
        f.box(x,y-.662,.288,.353,.234,.617,pale)
      }
      for(const j of [-1,1]){
        const x=25.41+j*1.314
        surface(f,flats([1648,668,1738,699,1738,729,1648,697]),x,y+.092,1.124,2.306,.709)
        for(let k=-3;k<=3;k++)f.bar(x+k*.33,y+.437,1.097,.07,.671,.069,0xc4ad91)
        f.box(25.41+j*2.643,y+.438,.564,.202,.857,1.079,pale)
      }
      for(const dy of [.039,.833])f.box(25.41,y+dy,1.074,5.568,.121,.259,limestone)
    }
    casement(f,25.41,-8.358,1.509,2.116,pine,5)
    pots(f,25.46,-8.339,.306,1.14)
    f.box(25.41,-8.523,.174,3.165,.336,.444,pale)
    f.box(6.32,-9.972,.13,2.261,.214,.462,pale)
  }
  for(const [j,x]of xs.entries()){
    const y=f.grade(x),n=doors.find(q=>Math.abs(x-q.centre)<1.55)
    const key=(j*7+e)%6,c=[pine,deep,0x2a4045,0x59685f][j%4]
    if(!n&&!(front&&(j===6||j===7))){
      const h=Math.min(2.024,-10.126-y-.786)
      if(h>.866)casement(f,x,y+.674,1.224,h,c,j%3===0?4:key)
    }
    if(!front||j<5||j>8){
      const a=n?Math.max(y+n.height+.526,-9.411):-9.23
      if(a< -6.77)casement(f,x,a,1.294,Math.min(2.491,-5.899-a),c,key)
    }
    casement(f,x,datum+.03,1.368,2.671,c,j%3===1?3:1)
    fence(f,x,datum+.013,.324,2.506,pine,true)
    for(let k=0;k<3;k++)casement(f,x,-1.653+3.277*k,1.228,k===0?2.184:2.133,
      (k===0&&j%5<3)?sage:c,(j+3*k)%6)
    casement(f,x,8.68,1.437,1.746,j%3===0?cream:c,key)
    casement(f,x,10.736,j%5===3?1.733:1.303,1.314,c,(j+2)%6)
    if(j%4!==2)fence(f,x,8.565,.471,2.109,j%3?deep:grey)
    if(!front&&j===3)washing(f,x,9.802,.472)
    if(j%5===1)annaUnit(f,x+1.04,8.654,.306)
    if(j%3===1)f.bar(x+1.242,4.936,.046,.196,.097,.039,0x705c47)
  }
  for(const x of front?[11.891,38.474]:[14.762,36.374,57.446])annaPipe(f,x,f.grade(x)+.054,12.93-f.grade(x),0x876b53)
  annaWire(f,[[.341,datum-.64,.155],[L*.423,datum-.965,.212],[L-.784,datum-.624,.173]],.019,0x483833,21)
}

// The St Paul opposite the hospital. Pixel coordinates refer to Panek's
// own 3351 by 4479 file, with (1330,1850) as the local figure origin.
// Triangulate the actual contours of the hand, sword, pages and robe.
// Insert midpoints before deforming the thin silhouette into a half-round.
function paulRelief(f,y){
  const boundary=[
    [214,639],[281,624],[314,605],[337,573],[351,526],[319,569],[309,541],[292,513],
    [300,490],[315,480],[306,499],[317,521],[333,526],[338,420],[357,325],[337,302],
    [329,266],[284,246],[259,214],[228,167],[228,132],[238,119],[225,81],[220,75],
    [224,54],[231,56],[230,43],[241,46],[247,40],[259,48],[266,63],[270,87],[259,113],
    [275,119],[292,157],[326,200],[381,220],[390,219],[388,179],[381,163],[389,146],
    [397,118],[412,108],[436,108],[452,121],[462,145],[458,180],[440,199],[453,218],
    [476,222],[498,195],[536,185],[565,190],[554,275],[567,299],[547,331],[507,346],
    [498,530],[514,575],[500,577],[497,620],[483,617],[483,562],[465,565],[438,586],
    [408,598],[439,599],[484,616],[515,615],[517,636],[217,665]
  ].map(([x,z])=>new T.Vector2(x,-z))
  let tris=T.ShapeUtils.triangulateShape(boundary,[])
  for(let k=0;k<2;k++){
    const midpoints=new Map(),next=[]
    const mid=(a,b)=>{
      const key=Math.min(a,b)*65536+Math.max(a,b)
      if(!midpoints.has(key))midpoints.set(key,boundary.push(boundary[a].clone().lerp(boundary[b],.5))-1)
      return midpoints.get(key)
    }
    for(const [a,b,c] of tris){
      const d=mid(a,b),e=mid(b,c),g=mid(a,c)
      next.push([a,d,g],[d,b,e],[g,e,c],[d,e,g])
    }
    tris=next
  }
  const xyz=[],uv=[],geometry=new T.BufferGeometry()
  for(const p of boundary){
    const x=p.x,v=-p.y
    const hump=(a,b,r,s)=>Math.exp(-(((x-a)/r)**2+((v-b)/s)**2))
    const relief=.103*hump(421,165,37,52)+.149*hump(414,322,97,124)+.152*hump(405,479,78,143)
      +.072*hump(249,102,38,76)+.081*hump(527,263,44,91)+.011*Math.sin(x*.19+v*.042)
    xyz.push((x-410)*.00274,(642-v)*.00252,relief)
    uv.push((x+1330)/3351,1-(v+1850)/4479)
  }
  geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometry.setIndex(tris.flat());geometry.computeVertexNormals()
  f.solid(0,y,.414,geometry,'mr-paul')
  for(const [x,v,d,b,h,t]of [[.008,.583,.219,.192,.681,.197],[.024,1.207,.281,.095,.128,.11],
    [-.33,1.119,.329,.096,.074,.086],[.287,.985,.307,.067,.16,.08]])
    f.ball(x,y+v,d,b,h,t,pale,9)
}
function saint(f,level){
  // The two projecting arcades meet at the chamfer above the figure.
  const x=803.38,z=267.11,q=Math.SQRT1_2
  const [X,Z]=[x+q*.042,z-q*.042]
  const frame={...f,at:(u,d)=>[X+q*(d-u),Z-q*(d+u)],yaw:Math.PI*.75}
  for(const name of ['box','solid','ball']){
    frame[name]=(u,y,d,...a)=>{
      const [i,j]=frame.at(u,d)
      if(name==='solid')f.w.mesh(a[0],a[1],i,y,j,frame.yaw)
      else f.w[name](i,y,j,...a,...(name==='box'?[frame.yaw]:[]))
    }
  }
  const y=level+4.014
  // The rear corner is squared off. Chamfer the front of the console
  // with a tapered profile so the inscribed tablet has its own plane.
  const profile=new T.Shape()
  profile.moveTo(-.204,-1.351);profile.lineTo(.204,-1.351)
  profile.lineTo(.533,-.23);profile.lineTo(-.533,-.23);profile.closePath()
  frame.solid(0,y,-.279,new T.ExtrudeGeometry(profile,{depth:.734,bevelEnabled:false}),pale)
  // Follow the tapered inscription rather than including the side of
  // its stone support in the photographed face.
  const plaque=new T.PlaneGeometry(1,1),pts=plaque.attributes.position,uv=plaque.attributes.uv
  for(const [i,[u,h,px,py]]of [[-.231,-.342,1601,2697],[.231,-.342,1793,2697],
    [-.087,-1.225,1674,3005],[.087,-1.225,1751,3005]].entries()){
    pts.setXYZ(i,u,h,0);uv.setXY(i,px/3351,1-py/4479)
  }
  frame.solid(0,y,.462,plaque,'mr-paul')
  for(const [dy,b,h,t]of [[-.143,1.179,.113,1.072],[-.073,1.261,.064,1.142],[-.013,.839,.102,1.037],
    [-1.368,.425,.131,.731],[-1.52,.336,.167,.58],[-1.633,.271,.098,.493]]){
    frame.box(0,y+dy,.117,b,h,t,limestone)
  }
  for(let j=-4;j<=4;j++)frame.box(j*.119,y-.232,.506,.055,.079,.088,pale)
  frame.ball(0,y-1.743,.312,.093,.126,.102,pale)
  paulRelief(frame,y)
  const a=[x+.968,z-.074],b=[x-.134,z-.969]
  const wedge=new T.Shape([[0,0],[a[0]-x,z-a[1]],[b[0]-x,z-b[1]]].map(([u,v])=>new T.Vector2(u,v)))
  f.w.mesh(new T.ExtrudeGeometry(wedge,{depth:.235,bevelEnabled:false}).rotateX(-Math.PI/2),pale,x,y+2.142,z)
  for(const h of [2.421,3.277,3.427])f.w.wall(...a,...b,y+h,.046,.049,iron)
  for(let i=0;i<=10;i++){
    const u=a[0]+(b[0]-a[0])*i/10,v=a[1]+(b[1]-a[1])*i/10
    f.w.box(u,y+2.926,v,.023,1.033,.023,iron)
    if(i%2===1)f.w.ball(u,y+3.241,v,.036,.048,.036,0xb29a59,6)
  }
}
function lantern(f,x,y){
  f.bar(x,y+.165,.228,.057,.063,.472,iron)
  f.bar(x,y+.037,.447,.044,.294,.044,iron)
  f.column(x,y+.056,.446,.038,.194,.126,iron,4)
  f.column(x,y-.127,.446,.163,.078,.253,0xf3e8ca,4)
  for(const s of S)f.bar(x+.084*s,y-.128,.523,.017,.266,.022,iron,-s*.225)
  f.column(x,y-.269,.446,.093,.044,.065,iron,4)
}
function leaves(f,x,y,v,n=8){
  f.column(x,y+.179,v,.174,.129,.369,0xa56949)
  f.column(x,y+.348,v,.189,.189,.076,0xba835d)
  for(let j=0;j<n;j++){
    const a=j*2.4,h=.355+(j%5)*.086
    f.ball(x+.118*Math.cos(a),y+.293+h/2,v+.073*Math.sin(a),.057,h*.5,.052,[0x527033,0x375b32,0x799051][j%3],6)
  }
}
function turnedRail(f,x,y,b,d,c){
  f.box(x,y-.114,d*.49,b,.218,d+.128,pale)
  fence(f,x,y,d,b,c)
  for(let i=0;i<Math.round(b/.421);i++){
    const u=x-b/2+.189+i*.421
    for(const h of [.209,.825])f.ball(u,y+h,d+.009,.033,.049,.033,0xb59555,5)
    if(i%2===0)for(const t of [.112,.868])
      f.solid(u+.073,y+t,d,new T.TorusGeometry(.068,.011,4,10),c)
  }
  for(let j=0,n=Math.ceil(b/1.433);j<n;j++){
    const u=x+b*((j+.5)/n-.5)
    f.box(u,y-.331,d*.395,.323,.24,d*.836,limestone)
    f.box(u,y-.518,d*.25,.29,.194,d*.588,pale)
    f.box(u,y-.645,d*.113,.243,.139,d*.324,limestone)
  }
}
function ibjarCorner(f,e,doors){
  const g=f.w.ground(803.38,267.11),deck=g+6.386
  if(e===4){
    saint(f,g)
    const q=doors[0],x=q.centre,y=f.grade(x)
    surface(f,saints([2883,2920,3002,2934,3011,3047,2872,3031]),x,y+2.991,.066,.601,.549)
    surface(f,saints([2822,3357,2853,3364,2863,3417,2831,3411]),x-.738,y+1.86,.167,.135,.192)
    annaGrate(f,1.082,g+2.844,.461,.533,1)
    annaWire(f,[[.688,g+2.275,.133],[.69,g+3.621,.165],[2.837,g+3.701,.163],[4.379,g+4.511,.181]],.022,0xb8b4a6)
    turnedRail(f,x,g+4.034,2.632,.948,iron)
    pots(f,x-.47,g+4.604,.742,.632)
    turnedRail(f,2.373,deck,4.827,.977,iron)
    gallery(f,3.506,deck+.014,2.65,blue,4,2.376,.972)
    f.bar(3.5,deck+2.459,.549,2.792,.083,1.154,0x813a30)
    sash(f,1.454,deck+3.467,1.07,1.697,egg)
    sash(f,4.871,deck+3.472,1.128,1.729,cream)
    gallery(f,7.804,g+4.12,2.282,red,3,2.341,.829)
    sash(f,7.953,deck+1.21,1.129,1.954,cream)
    sash(f,7.842,deck+4.312,1.246,1.856,sage)
    annaWire(f,[[.099,deck+1.198,.086],[1.575,deck+.981,.103],[3.14,deck+1.546,.124]],.012,iron)
  }else{
    const x=f.L-2.482
    turnedRail(f,x,deck,5.014,.971,iron)
    gallery(f,f.L-2.958,deck+2.681,2.649,0xded5bd,4,2.387,.863)
    sash(f,x-.818,deck+.084,1.23,2.168,pine)
    sash(f,x+1.256,deck+5.354,.969,1.354,cream)
    for(let i=0;i<6;i++)pots(f,x-.923+.291*i,deck+.712,.813,.283)
    lantern(f,f.L-1.951,g+4.27)
    for(const [i,x]of [1.46,4.272,8.228,11.62,14.705,17.472].entries()){
      if(i===2||i===4)sash(f,x,f.grade(x)+.423,1.108,1.421,i===2?pine:grey)
      sash(f,x,g+3.906,1.137,2.047,[blue,oak,cream,grey,pine,egg][i],i===4?'l':'')
      if(i===3||i===1)gallery(f,x,g+7.102,2.221,i===1?oak:cream,3,2.236,.802)
      else sash(f,x,g+7.121,1.13,2.134,i%2?cream:grey)
      sash(f,x,g+10.336,1.03,1.906,sage)
    }
    for(const x of [f.L-1.009,f.L-1.37,f.L-3.794,14.551])leaves(f,x,f.grade(x),.186)
    // The flowering vine fans out from a pot, runs behind the wall
    // lantern and turns towards the corner under the cantilever.
    for(let j=0;j<4;j++){
      const start=f.L-1.34,end=f.L-[.54,1.479,2.426,3.263][j],h=[2.45,3.302,3.673,2.801][j]
      const vine=new T.CatmullRomCurve3([[start,g+.323,.162],[start-.121,g+1.298,.191],
        [start+(end-start)*.64,g+h*.763,.185],[end,g+h,.21]].map(p=>new T.Vector3(...p)))
      f.solid(0,0,0,new T.TubeGeometry(vine,11,.017,4),0x775337)
      for(let k=3;k<=25;k++){
        const {x,y,z}=vine.getPoint(k/25)
        for(const s of S){
          const a=.67+Math.sin(3*k+j)*.461
          f.bar(x+s*.069,y+.082,z+.075*Math.sin(7*k+j),.109,.227,.064,
            [0x426d2c,0x6c803d,0x324f30,0x345c24][(k+j+(s+1))%4],-s*a)
        }
        if((j+k)%5===0&&k>9)f.ball(x+.103,y+.124,.265,.053,.046,.038,k%2?0xab385b:0xa04260,5)
      }
    }
    // Keep this narrow metal return inside the boundary of the façade.
    // The rising vehicle lane itself is the shared terrain surface.
    for(let j=0;j<15;j++){
      const u=1.239+j*.861,v=f.grade(u)
      if(doors.some(t=>Math.abs(t.centre-u)<t.width/2+.873))continue
      f.box(u,v-.302,.141,.879,1.089,.325,weather)
      f.bar(u,v+.594,.299,.042,.945,.046,0x305347)
      const dv=f.grade(u+.861)-v
      for(const dy of [.416,1.068])f.bar(u+.43,v+dy+dv/2,.301,Math.hypot(.861,dv)+.015,.033,.04,deep,Math.atan2(dv,.861))
    }
  }
}

// Smaller plots on Triq il-Mediterran. The court abuts the blank east
// gable of the older house. The neighbouring aluminium railings start
// two bays beyond it, a full storey below the stone parapet to the west.
function panel(f,x,y,d,b,h,words,ink,bg){
  const canvas=document.createElement('canvas')
  canvas.width=768;canvas.height=172
  const ctx=canvas.getContext('2d')
  ctx.fillStyle=bg;ctx.fillRect(0,0,768,172)
  ctx.strokeStyle=ink;ctx.lineWidth=3;ctx.strokeRect(9,9,750,154)
  ctx.fillStyle=ink;ctx.font='bold '+(words.length>14?50:77)+'px Georgia'
  ctx.textAlign='center';ctx.fillText(words,384,111,702)
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  const m=new T.MeshStandardMaterial({map});m.name='Triq il-Mediterran • '+words
  f.solid(x,y,d,new T.PlaneGeometry(b,h),m)
}
function club(f,q,bell){
  const {centre:x,width:b,height:h,depth:d}=q,g=f.grade(x)
  f.box(x,g+h/2,-d+.044,b,h,.085,0x432f22)
  f.box(x,g+.066,-d*.5,b,.132,d+.075,'paving')
  f.bar(x,g+h-.052,-d*.5,b,.099,d,0x9a7953)
  for(const s of S){
    f.bar(x+s*(b/2-.035),g+h/2,-d*.5,.062,h-.021,d,s>0?0xe2ccb1:0xccb692)
    f.box(x+s*(b+.168)/2,g+h/2,.086,.194,h,.198,pale)
    f.bar(x+s*b*.475,g+h*.498,-.065,.088,h,.153,bell?egg:navy)
    f.bar(x+s*b*.389,g+1.308,-.737,.239,2.562,1.221,bell?0xa48b63:0x475355)
    for(let i=0;i<4;i++)f.bar(x+s*b*.387,g+.766+i*.367,-.169,.282,.038,.515,umber)
  }
  for(let j=0;j<6;j++){
    const a=x+(j-2.5)*.201
    for(let k=0;k<3;k++){
      const y=g+1.272+k*.351,c=[0x667045,0x95643d,0x36412b,0x78352a][(k+j)%4]
      f.column(a,y,-d+.213,.048,.048,.163,c,6)
      f.column(a,y+.093,-d+.213,.021,.049,.054,c,6)
      f.column(a,y+.142,-d+.213,.016,.017,.059,c,6)
      f.bar(a,y-.003,-d+.168,.076,.054,.02,cream)
    }
  }
  f.bar(x,g+.66,-d+.447,b*.704,1.17,.398,umber)
  for(let i=-4;i<=4;i++)f.bar(x+i*b*.068,g+.6,-d+.656,b*.063,.934,.048,oak)
  f.bar(x,g+1.18,-d+.481,b*.766,.088,.556,0xd4b791)
  for(const k of [1.135,1.497,1.848,2.202])f.bar(x,g+k,-d+.201,b*.709,.045,.231,oak)
  f.bar(x,g+h-.23,.029,b,.435,.185,bell?egg:navy)
  panel(f,x,g+h-.22,.128,b-.079,.376,bell?'THE BELL':'SAN PAWL  •  BOĊĊI',bell?'#2b3941':'#fff8e7',bell?'#eee2cb':'#293d55')
  for(const s of S)lantern(f,x+s*(b/2+.211),g+2.615)
  glass(f.w,f,x,g+.177,-.032,b-.142,h-.654)
  for(const s of S)f.bar(x+s*b*.28,g+1.323,-.024,.036,2.37,.052,bell?egg:grey)
  f.bar(x,g+h+.233,.488,b+.591,.061,.977,bell?0xe3dccd:0x404f78,0,.19)
  f.bar(x,g+h+.067,.961,b+.597,.193,.043,bell?0xdfd7c7:navy)
  if(bell){
    const a=x-1.626
    f.bar(a,g+1.844,.139,.683,1.024,.087,oak)
    f.bar(a,g+1.844,.195,.631,.942,.036,0x293331)
    for(let i=0;i<8;i++)f.bar(a,g+2.143-i*.076,.216,.274+.159*Math.sin(i*7),.009,.01,cream)
    for(const u of [a,x+1.461])leaves(f,u,f.grade(u),.208)
  }
}
function court(f,q){
  const {centre:x,width:b,depth:d}=q,g=f.grade(x),rear=g+9.381
  // Two full-depth returns, a low block at the back, and a gated forecourt.
  const ls=x-b/2,rs=x+b/2
  f.box(x,rear-5.771,-d+.277,b+.12,11.542,.626,weather)
  f.box(x,rear-.023,-d+.331,b+.234,.18,.921,pale)
  f.box(x,g-.387,-d*.5,b,1.08,d,0xac9b80)
  for(const s of S){
    const top=s===1?-2.58:-.51,u=s===1?rs:ls
    f.box(u+s*.18,(top+g-1)/2,-d*.5,.37,top-g+1,d,limestone)
    f.bar(u+s*.187,top-.073,-d*.5,.454,.154,d,0xc5af8d)
    f.box(u-s*.187,g+1.186,-.145,.406,2.714,.414,pale)
    f.box(u-s*.187,g+2.592,-.147,.498,.167,.526,weather)
    f.bar(x+s*b*.241,g+.958,-.131,b*.47,.079,.07,iron)
    f.bar(x+s*b*.241,g+.203,-.131,b*.47,.06,.072,iron)
    f.bar(x+s*b*.241,g+1.895,-.131,b*.47,.065,.076,iron)
    for(let i=0;i<16;i++)f.bar(x+s*(.063+i*.215),g+1.024,-.133,.024,1.777,.041,iron)
    for(let i=0;i<3;i++)f.bar(u-s*.139,g+1.844+i*2.551,-d*.784,.271,.227,.373,0x706554)
  }
  for(const a of [-2.284,0,2.284]){
    casement(f,x+a,g+4.619,1.263,1.694,pine,1,-d+.659)
    casement(f,x+a,g+7.008,1.111,1.613,cream,2,-d+.659)
    f.bar(x+a,g+1.606,-d+.678,1.793,3.04,.112,deep)
    for(let k=-5;k<6;k++)f.bar(x+a+k*.146,g+1.57,-d+.755,.104,2.856,.042,0x445953)
  }
  annaWire(f,[[ls,g+5.213,-.883],[x,g+4.679,-1.123],[rs,g+5.816,-1.193]],.018,iron)
}
function cornice(f,a,b,t){
  band(f,a,b,t-.161,.333,.199)
  band(f,a,b,t-.388,.147,.312,pale)
  band(f,a,b,t-.531,.105,.201,weather)
}
function seafront(f,row){
  const step=f.L/12
  for(const [a,b,t]of [[0,3,-.51],[5,8,-2.58],[8,10,-5.98],[10,12,-8.22]])cornice(f,a*step,b*step,t)
  for(const [j,q]of row.entries()){
    if(j===2)court(f,q)
    else if(j===0||j===7)club(f,q,j===7)
    else annaDoor(f,q,q.c||oak)
  }
  const east=step*3
  for(const x of [.395,east-.41]){
    f.box(x,-8.98,.112,.513,15.746,.219,limestone)
    for(const h of [-1.105,-5.521,-10.064]){
      f.box(x,h,.159,.684,.199,.332,pale)
      f.box(x,h-.179,.133,.568,.172,.264,weather)
    }
    for(const s of S)f.ball(x+s*.187,-1.322,.271,.114,.116,.097,pale)
  }
  for(let i=0;i<3;i++){
    const y=-14.239+i*4.423
    band(f,.195,east-.171,y-.263,.095,.193)
    sash(f,2.841,y+.058,1.281,2.692,cream,i===1?'l':'')
    metal(f,2.841,y+.016,1.56,i===2?0x763e2c:iron,.652)
    for(const a of [5.943,10.237])sash(f,a,y+.384,1.083,2.427,cream,'l')
    gallery(f,8.083,y+.093,2.613,0x976e4d,4,2.647,.881)
    if(i===2){
      for(const a of [2.841,5.943,10.237])ledge(f,a,y+3.018,1.656)
      f.solid(8.083,y+2.717,.085,new T.CircleGeometry(.975,20,0,Math.PI).scale(1,.693,1),0x403d35)
      arc(f,8.083,y+2.717,.153,1.947,.696,.135,.226,pale)
      for(let i=-2;i<=2;i++)f.bar(8.083+i*.325,y+2.944,.137,.032,.498,.044,oak)
    }
  }
  annaGrate(f,5.667,f.grade(5.667)+.717,1.058,1.228)
  for(const [x,bottom,top]of [[21.986,-16.448,-2.58],[26.859,-16.448,-2.58],
    [30.497,-16.983,-5.98],[36.997,-16.983,-5.98],[41.302,-18.514,-8.22],[45.882,-18.514,-8.22]]){
    for(let j=0;j<4;j++){
      const y=bottom+j*3.67
      if(y+2.566>top-.477)break
      const balcony=x===26.859
      casement(f,x,y+.147,balcony?1.484:1.447,2.179,egg,j%2?5:1)
      if(balcony){
        turnedRail(f,x,y+.046,2.589,.802,0x9d9c93)
        for(let i=-2;i<=2;i++)f.bar(x+i*.478,y+.491,.834,.371,.713,.04,0x9da5a4)
      }else if(x<28)f.box(x,y-.083,.126,1.789,.357,.251,pale)
      else if(x<39)for(const a of S)f.bar(x+a*.833,y+1.167,.143,.173,2.466,.115,cream)
    }
  }
  // Narrow return separating the later pair of square windows.
  for(const y of [-16.97,-13.3,-9.63]){
    f.bar(33.791,y+1.173,.039,1.639,2.473,.057,0x826f54)
    casement(f,33.759,y+.268,.699,1.828,grey,2)
    fence(f,33.795,y+.017,.593,1.844,0xaaa596)
    f.box(33.79,y-.076,.291,1.989,.132,.643,pale)
  }
  annaPipe(f,28.19,f.grade(28.19)+.097,13.317,0x8c8070)
  annaGrate(f,40.982,f.grade(40.982)+.687,1.123,1.018)
  annaWire(f,[[step*5,-11.1,.239],[28,-11.743,.253],[35.16,-12.433,.382],[47.51,-13.352,.207]],.017,iron)
}

// Along St Dominic, the elevation nearest the group of Our Lady of
// Sorrows belongs to the same house as the St Ursula return. The inner
// service lane is plainer, with narrow rear lights and external plumbing.
function crossStreet(f,e,bays,doors){
  const rear=e===5,ibjar=e===4
  for(const [i,q]of doors.entries()){
    const y=annaDoor(f,q,q.c,q.r)
    if(!(ibjar&&i===0)&&((i+e)%3===1))annaGrate(f,q.centre,y+q.height+.367,.826,.397)
  }
  let a=0
  for(const [i,b]of bays.entries())if(!bays[i+1]||bays[i+1].roof!==b.roof){
    const r=b.centre+b.width*.5
    cornice(f,a,r,b.roof)
    a=r
  }
  if(e===3||e===4)ibjarCorner(f,e,doors)
  if(e===3)return
  if(e===2){
    for(const x of [1.583,4.579]){
      annaGrate(f,x,f.grade(x)+.549,1.083,1.431)
      for(const y of [-18.604,-14.947,-11.473])casement(f,x,y,1.34,1.967,cream,1)
    }
    annaPipe(f,.547,f.grade(.547),12.32)
    return
  }
  const xs=rear?[2.467,5.167,8.788,11.928,15.623,19.317,22.441,25.618,28.64,33.221,37.677,41.722,45.497,49.242,51.674]:
    ibjar?[11.239,14.222,16.893,19.684,24.021,27.902,32.609,35.64,38.412,41.921]:
    [3.782,6.837,10.31,14.98,18.271,21.2,24.532,27.75,31.112,35.859,39.614,43.762,47.681,52.592,56.736,59.276,63.381,66.478,69.502,73.703,76.137]
  for(const [i,x]of xs.entries()){
    const y=f.grade(x),cut=doors.find(q=>Math.abs(q.centre-x)<1.032)
    if(!cut){
      if((i+e)%3)annaGrate(f,x,y+.673,.848,1.183)
      else casement(f,x,y+.688,1.067,1.591,grey,4)
    }
    const c=(rear?[grey,oak,cream,pine]:ibjar?[red,pine,cream,blue,grey]:[sage,pine,oak,grey,blue,cream,0x633e38])[i%(rear?4:ibjar?5:7)]
    const top=bays[Math.floor(x/f.L*bays.length)].roof
    const stride=ibjar?3.381:3.569
    const high=top-(rear?3.449:3.763)
    for(let j=0;j<5;j++){
      const bottom=high-j*stride
      if(bottom<y+(cut?cut.height+.52:2.386))break
      if(rear){
        casement(f,x,bottom,1.029,1.773,c,(i+j)%6)
        if(i%4===2&&j===1)metal(f,x,bottom,1.777,iron,.551)
      }else if((!ibjar&&[0,3,5,8,11,13,17].includes(i)&&j===1)||(ibjar&&[1,4,8].includes(i)&&j===1)){
        gallery(f,x,bottom,2.334,c,3,2.419,.725)
      }else{
        const open=(i+j)%7===2
        sash(f,x,bottom,1.098,(i%3||j===0)?1.927:2.204,c,open?'o':(i+j)%5===0?'l':'')
        if((j===2&&i%3===0)||(j===0&&i%5===1))metal(f,x,bottom,2.133,iron,.589,(j+i)%3===0)
        if(j===0&&i%3)ledge(f,x,bottom+2.163,1.62,.242)
      }
    }
    if(i%5===2)annaUnit(f,x+1.07,high-.938,.221)
    if(i%6===1)annaPipe(f,x+1.367,y+.113,top-y-.694,0x897562)
    if(i%7===2)lantern(f,x+.981,y+3.143)
    if(i%6===2&&rear)washing(f,x,high-1.773,.214)
  }
  const start=ibjar?9.748:rear?.452:1.521
  for(let u=start;u<f.L-.75;u+=12){
    const r=Math.min(f.L-.293,u+12)
    annaWire(f,[[u,f.grade(u)+3.78,.156],[(u+r)/2,f.grade((u+r)/2)+3.411,.229],[r,f.grade(r)+3.78,.156]],.015,iron)
  }
}
export function mediterran(w,face,id,e,bays,piece){
  const doors=mediterranCuts(id,e,face.L)
  if(!doors)return false
  const f=annaFrame(w,face)
  if(id===prison)oldPrison(f,e,doors)
  else if(e===1)seafront(f,doors)
  else crossStreet(f,e,bays,doors)
  f.finish()
  return true
}
