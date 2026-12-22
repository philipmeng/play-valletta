import * as T from 'three'
import {surface,glass} from './storefront.js'

// Sqaq Toni Bajada. Looking uphill from Republic, the drying brackets,
// ochre windows and curved white rail are on the left in VAL 883.
const stone='stone', pale='light', worn='dark', iron='iron'
const cream=0xe3dcc7, chalk=0xe9e4d6, night=0x252627, brass=0xaa8852
const cobalt=0x194781, yellow=0xd09942, slate=0x6c726f, rust=0x845735
const sides=[-1,1]
const photo=pts=>['ee-rosary',960,1280,pts]

function wire(f,pts,r=.014,col=iron){
  const line=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(line,pts.length*3,r,4,false),col)
}
function plaster(w,tint){
  const m=w.mats.light.clone()
  m.color.setHex(tint);m.normalScale.multiplyScalar(.26)
  return m
}
function surround(f,u,y,d,b,h,m,t=.053){
  for(const s of sides){
    f.box(u+s*(b-t)*.5,y+h/2,d,t,h,.057,m)
    f.box(u,y+h*(s+1)/2,d,b,t,.064,m)
  }
}
function sash(w,f,u,y,b,h,m,kind='glass'){
  const {box}=f
  box(u,y+h*.5,.061,b+.113,h+.132,.084,0x675849)
  box(u,y+h*.5,.107,b,h,.043,0x313334)
  if(kind==='louvre'){
    for(let i=0;i<12;i++)box(u,y+h*(i+.5)/12,.148,b-.072,h/12,.048,i%2?m:0xbdb7a4,0,-.24)
  }else{
    glass(w,f,u,y,.134,b-.084,h)
    if(kind==='six'){
      for(const t of [1/3,2/3])box(u,y+h*t,.164,b,.037,.049,m)
    }else{
      box(u,y+h*.57,.142,b,.046,.057,m)
      if(h>1.83)box(u,y+h*.814,.156,b,.06,.068,m)
    }
  }
  box(u,y+h*.5,.174,.052,h,.048,m)
  surround(f,u,y,.168,b,h,m,.065)
  box(u,y-.066,.138,b+.173,.098,.236,pale)
  if(kind==='bars'){
    for(let i=-3;i<=3;i++)box(u+i*b*.143,y+h/2,.23,.021,h,.024,iron)
    for(const s of [-1,0,1])box(u,y+h*(s*.457+.5),.225,b+.032,.027,.033,iron)
  }
  if(kind==='open'){
    for(const s of sides){
      const [x,z]=f.at(u+s*(b/2+.166),.406)
      w.box(x,y+h*.5,z,.043,h,.613,m,f.yaw+s*.556)
      for(let j=0;j<12;j++)w.box(x-.034*s*f.tx,y+h*(j+.5)/12,z-.034*s*f.tz,.06,.051,.561,0xa59987,f.yaw+s*.556)
    }
  }
}
function door(f,u,y,b,m,h=2.484){
  const {box}=f
  const blue=m===cobalt
  box(u,y+h/2,.091,b+.114,h+.115,.109,night)
  box(u,y+h*.426,.142,b-.053,h*.856,.071,m)
  for(const s of sides){
    const a=u+s*b*.236
    surround(f,a,y+.125,.193,b*.388,h*.668,m,.036)
    box(a,y+h*.426,.183,.034,h*.703,.048,m)
    if(blue){
      // White diamond and paired wrought scrolls in the dark fanlight.
      for(const side of sides){
        box(u+s*.144,y+h*.924+side*.077,.183,.017,.327,.018,cream,s*side*1.084)
        f.solid(u+s*.324,y+h*.924+side*.056,.186,
          new T.TorusGeometry(.057,.009,4,10,Math.PI*1.79).rotateZ(s*side*.63),cream)
      }
    }else{
      const t=new T.TorusGeometry(.104,.011,5,15)
      f.solid(a,y+h*.924,.176,t,brass)
      box(a,y+h*.924,.173,.017,.346,.019,brass,s*.715)
    }
  }
  surround(f,u,y,.171,b,h,m,.084)
  box(u,y+h*.853,.193,b,.071,.094,m)
  box(u-b*.221,y+h*.705,.223,.246,.084,.052,cream)
  box(u-b*.221,y+h*.705,.254,.183,.019,.015,iron)
  box(u+b*.297,y+1.041,.219,.071,.228,.041,blue?cream:brass)
  if(blue)for(const a of [-1,0,1])f.ball(u+b*.297+a*.031,y+1.161-Math.abs(a)*.025,.236,.022,.032,.022,cream,6)
  f.ball(u+b*.297,y+1.039,.266,.048,.048,.049,cream,7)
  box(u,y-.047,.149,b+.152,.144,.331,pale)
}
function balcony(f,u,y,b,col,rim){
  // Half-round stone slab with curved metal rails and radial pickets.
  const a=b*.5,{box}=f
  for(const [v,r,h,m] of [[-.126,.91,.146,stone],[-.037,1,.087,pale],[.003,1,.04,rim]]){
    const g=new T.CylinderGeometry(a*r,a*r*.966,h,22,1,false,-Math.PI/2,Math.PI).scale(1,1,.79)
    f.solid(u,y+v,.062,g,m)
  }
  for(const h of [.082,.974]){
    const g=new T.TorusGeometry(a-.055,.024,6,24,Math.PI).rotateX(Math.PI/2).scale(1,1,.79)
    f.solid(u,y+h,.063,g,col)
  }
  for(let k=-6;k<=6;k++){
    const angle=k*Math.PI/12
    box(u+(a-.055)*Math.sin(angle),y+.492,.062+.79*(a-.055)*Math.cos(angle),.024,.963,.028,col)
  }
  box(u,y-.226,.126,.187,.18,.251,stone)
}
function bracket(f,u,y,d=1.07,m=iron){
  f.box(u,y-.196,.098,.054,.472,.051,m)
  f.box(u,y,d/2,.041,.039,d,m)
  f.box(u,y-.167,d*.306,.031,.034,Math.hypot(d*.472,.337),m,0,-Math.atan2(.337,d*.472))
}
function condenser(f,u,y,aged){
  const {box}=f,col=aged?0xa49376:0xc9c4b3
  box(u,y,.285,.871,.63,.452,col)
  box(u+.319,y,.522,.21,.543,.026,aged?0x928069:cream)
  const x=u-.122
  f.solid(x,y,.52,new T.CircleGeometry(.258,19),0x4a443d)
  for(let i=-7;i<=7;i++)box(x,y+i*.033,.541,2*Math.sqrt(.255**2-(i*.033)**2),.012,.014,col)
  for(const s of sides){
    box(x+s*.112,y,.545,.013,.45,.016,col)
    bracket(f,u+s*.293,y-.341,.579,aged?rust:iron)
  }
  box(u+.325,y+.046,.548,.113,.043,.021,aged?rust:slate)
  wire(f,[[u+.411,y-.163,.372],[u+.501,y-.279,.251],[u+.557,y-.496,.152],[u+.549,y+.231,.11]],.018,col)
}
function planter(w,f,u,y,width=.8,d=.315){
  const {box}=f
  box(u,y+.102,d,width-.087,.312,.336,0x874d34)
  box(u,y+.295,d,width,.107,.409,0x9e5c3e)
  box(u,y+.351,d,width-.074,.025,.354,0x433128)
  for(let i=0;i<8;i++){
    const du=(i/7-.5)*(width-.128)
    f.ball(u+du,y+.402+.117*Math.sin(i*.735+u)**2,d+.048*Math.cos(i*3),
      .08,.091+.176*Math.cos(i+u)**2,.096,[0x517038,0x424f2b,0x788443][i%3],5)
  }
  w.block(...f.at(u,d),width+.06,.492,f.yaw)
}
function gallery(w,f,u,y,b,paint,lights=3){
  const {box}=f,depth=.804,h=2.478,apron=.815,rail=1.961
  box(u,y+h/2,depth/2,b-.039,h,depth-.041,paint)
  const trim=paint===cream?0xc4b28b:0x937d58
  for(let n=0;n<lights;n++){
    const x=u+b*((n+.5)/lights-.5),wid=b/lights
    for(const [v,t] of [[apron,rail-apron],[rail,h-rail-.127]]){
      box(x,y+v+t/2,depth,wid-.074,t-.082,.037,0x484541)
      glass(w,f,x,y+v+.035,depth+.021,wid-.099,t-.07)
    }
    surround(f,x,y+.103,depth+.018,wid-.089,.59,trim,.04)
    box(x,y+.401,depth+.034,wid-.211,.434,.034,paint)
  }
  for(let i=0;i<=lights;i++)box(u+b*(i/lights-.5),y+h/2,depth+.031,.078,h,.074,paint)
  for(const s of sides){
    const x=u+s*b/2
    box(x,y+1.553,.438,.059,1.397,.607,0x474039)
    for(const v of [.125,depth-.07])box(x,y+h/2,v,.084,h,.093,paint)
    box(x,y+.42,.435,.057,.542,.598,trim)
    box(x+s*.034,y+.42,.435,.049,.452,.509,paint)
    box(x-s*.198,y-.319,.335,.254,.236,.664,stone,0,-.397)
    box(x-s*.198,y-.49,.148,.216,.245,.24,stone)
  }
  for(const [v,t,e,m]of [[-.103,.193,.06,pale],[.021,.082,.053,trim],[apron-.049,.078,.094,trim],
    [apron+.025,.061,.12,paint],[rail,.074,.071,paint],[h-.138,.091,.082,trim],
    [h-.041,.089,.156,paint],[h+.026,.052,.183,0x7b6d57]])box(u,y+v,(depth+e)*.5,b+e*1.336,t,depth+e,m)
  for(let j=-8;j<=8;j++)box(u+j*b/16,y+h+.054,depth+.137,.054,.048,.119,0x8c7658)
}
function garage(f,u,y,b){
  const {box}=f
  box(u,y+1.394,.076,b+.194,2.904,.102,0x4f4136)
  for(let j=-2;j<=2;j++){
    const a=u+j*b*.195
    box(a,y+1.295,.162,b*.191,2.657,.059,j%2?0x927c66:0x856e5b)
    box(a,y+1.289,.193,.024,2.625,.017,0x76604c)
    if(j===0||j===-1)box(a+b*.091,y+1.23,.221,.045,.292,.079,iron)
  }
  box(u,y+2.721,.146,b+.174,.203,.184,0x564539)
  for(const s of sides){
    const x=u+s*(b*.5+.039)
    box(x,y+.726,.164,.169,1.581,.069,cream)
    for(let j=0;j<9;j++)box(x,y+.102+j*.169,.215,.221,.079,.044,j%2?yellow:night,-s*.675)
  }
  box(u+b*.311,y+1.493,.216,.239,.323,.034,0x984938)
  for(const a of [-1,0,1])box(u+b*.311,y+1.493+a*.055,.236,.169,.015,.009,cream)
}
function hood(f,u,h,b){
  const {box}=f
  for(const s of sides)bracket(f,u+s*.46*b,h-.064,1.042,0x39322d)
  box(u,h,.538,b,.062,1.135,0x615f52,0,.157)
  for(let i=-8;i<=8;i++)box(u+b*i/16,h+.028,.538,.035,.042,1.142,0x726f64,0,.157)
}

// One field of limewash across the whole wall. Only sample clear plaster
// beside and below the niche. The pipe, cables and canopy are real meshes.
function limewash(w){
  const m=new T.MeshStandardMaterial({
    map:w.mats['ee-rosary'].map,normalMap:w.mats.light.normalMap,
    normalScale:new T.Vector2(.18,.18),roughness:.975,side:T.DoubleSide
  })
  m.name='Sqaq Toni Bajada · blue limewash'
  m.customProgramCacheKey=()=>'bajada-limewash'
  m.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      #ifdef USE_NORMALMAP
        vNormalMapUv=vMapUv*vec2(1.72,2.57);
      #endif
    `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      {
        vec2 wall=vMapUv*vec2(4.434,6.629)-vec2(2.217,.332);
        vec2 p=wall+vec2(.037,.024)*sin(wall.yx*vec2(1.7,3.54));
        // Fold isolated patches along different axes. Their edges do not
        // coincide, and changing the camera distance preserves the pattern.
        vec2 a=abs(2.*fract((mat2(.76,.19,-.19,.76)*p+vec2(.39,.67))/vec2(2.86,3.28))-1.);
        vec2 b=abs(2.*fract((mat2(.92,-.38,.38,.92)*p+vec2(.51,.94))/vec2(1.27,3.75))-1.);
        vec2 c=abs(2.*fract((mat2(.55,.83,-.83,.55)*p+vec2(.14,.73))/vec2(.72,1.82))-1.);
        vec2 pixel=1./vec2(960.,1280.);
        vec3 low=texture2D(map,(vec2(622.,41.)+vec2(301.,338.)*a)*pixel).rgb;
        vec3 mid=texture2D(map,(vec2(822.,472.)+vec2(117.,345.)*b)*pixel).rgb;
        vec3 high=texture2D(map,(vec2(267.,474.)+vec2(52.,228.)*c)*pixel).rgb;
        // Balance the shaded and sunlit paint samples in linear light.
        vec3 wash=mix(low*vec3(1.61,1.82,2.18),mid*vec3(1.37,1.59,1.84),.44);
        wash=mix(wash,high*vec3(.72,.74,.79),.31);
        float faded=smoothstep(.28,5.93,wall.y+.65*(mid.b-.16)-.15*wall.x);
        wash*=mix(vec3(.79,.78,.74),vec3(1.15,1.16,1.19),faded);
        // Diffuse contact shadows just behind the projecting case and hood.
        vec2 edge=max(abs(wall-vec2(0.,3.54))-vec2(.55,.53),0.);
        vec2 hood=max(abs(wall-vec2(0.,4.42))-vec2(.79,.084),0.);
        wash*=1.-.34*exp(-6.1*length(edge))-.24*exp(-7.6*length(hood));
        diffuseColor.rgb*=wash;
      }
    `)
  }
  return m
}

// NICPMI 00543. The broad blue wall terminates the lane. Face the camera
// back towards Republic along -z. Keep the sacred images behind the glazing.
function rosary(w){
  const centre=947.842,z=38.60,y=w.ground(centre,z),yaw=Math.PI
  const f={
    box:(u,v,d,b,h,t,m,tilt=0,pitch=0)=>w.box(centre-u,y+v,z-d,b,h,t,m,yaw,tilt,pitch),
    solid:(u,v,d,g,m)=>w.mesh(g,m,centre-u,y+v,z-d,yaw)
  }
  const {box,solid}=f,silver=0xc2cac8,rim=0xa6afaf,shade=0x4e5958
  w.fence(945.6,z,950.08,z,.237)
  box(0,4.566,-.434,4.538,10.061,.877,stone)
  box(0,9.617,-.321,4.548,.166,1.105,pale)
  solid(0,2.9825,.019,new T.PlaneGeometry(4.434,6.629),limewash(w))
  // Central glazed cabinet with canted side returns and two fluted pilasters.
  const base=3.14,top=4.137,d=.472
  box(0,3.642,.231,1.048,1.051,.387,shade)
  surface(f,photo([438,516,593,496,590,666,422,685]),0,base,.429,.828,1.002,null,.087)
  glass(w,f,0,base,.463,.844,.942)
  for(const s of sides){
    const x=s*.502
    box(x,3.61,d,.165,1.071,.126,silver)
    box(x,3.244,d+.077,.136,.218,.08,silver)
    for(let j=-2;j<=2;j++)box(x+.021*j,3.699,d+.067,.011,.641,.025,j%2?rim:cream)
    for(const h of [3.371,4.043,4.084])box(x,h,d+.07,.135,.028,.052,cream)
    for(const off of [-.038,.038])solid(x+off,4.052,d+.109,new T.TorusGeometry(.021,.006,4,10),shade)
    w.box(centre-s*.601,y+3.618,z-.252,.043,1.021,.484,0x857e6e,yaw-s*.289)
    for(const a of [.069,.427])box(s*(a<.1?.682:.577),3.651,a,.063,1.022,.06,silver)
  }
  for(const [h,t,b,depth,m] of [[3.078,.115,1.299,.621,silver],[3.152,.043,1.324,.644,cream],
    [4.134,.078,1.213,.541,silver],[4.206,.063,1.314,.575,rim],[4.252,.037,1.393,.621,shade]]){
    box(0,h,depth*.5,b,t,depth,m)
  }
  const trim=(x,v,d,b,h,n,mat)=>{
    const s=new T.Shape()
    s.moveTo(-b/2,0);s.lineTo(b/2,0)
    for(let j=0;j<n;j++){
      const a=b/2-j*b/n,t=b/n
      s.lineTo(a,-.57*h);s.bezierCurveTo(a-.21*t,-.43*h,a-.26*t,-1.09*h,a-.5*t,-h)
      s.bezierCurveTo(a-.76*t,-1.09*h,a-.79*t,-.43*h,a-t,-.57*h)
    }
    s.closePath();solid(x,v,d,new T.ExtrudeGeometry(s,{depth:.032,bevelEnabled:false,curveSegments:4}),mat)
  }
  trim(0,3.064,.589,1.301,.178,3,silver)
  for(const s of sides)box(s*.619,2.998,.315,.043,.155,.563,silver)
  solid(0,4.252,.456,new T.CircleGeometry(.208,21,0,Math.PI).scale(1,.64,1),rim)
  box(0,4.539,.395,1.732,.072,.794,0x5f655e)
  box(0,4.6,.389,1.811,.057,.846,rim)
  box(0,4.629,.391,1.838,.025,.86,shade)
  trim(0,4.539,.764,1.72,.148,7,silver)
  for(const s of sides)box(s*.846,4.481,.411,.05,.154,.725,silver)
  box(0,4.761,.391,.035,.283,.039,rim)
  box(0,4.811,.391,.207,.035,.039,rim)
  // A small painting and worn backing board are mounted separately below.
  surface(f,photo([438,885,577,887,562,1104,415,1091]),0,1.712,.068,.596,.89)
  box(0,2.283,.079,.439,.595,.068,0x735534)
  surface(f,photo([461,871,560,874,546,1015,444,1011]),0,1.986,.119,.427,.593)
  for(const x of [-1.957,-1.794,1.998]){
    w.cyl(centre-x,y+4.392,z-.121,.061,.066,9.286,x>0?slate:cream,9)
    for(const h of [1.114,4.056,7.114])w.cyl(centre-x,y+h,z-.121,.079,.081,.063,rim,9)
  }
  wire(f,[[-1.48,0,.102],[-1.452,3.747,.083],[-1.391,4.501,.107],[-1.634,5.364,.139],[-1.595,7.893,.149]],.017,slate)
  for(const u of [-1.623,-1.453])box(u,4.514,.16,.134,.26,.175,silver)
  wire(f,[[-1.663,4.54,.161],[-1.673,4.155,.159],[-.668,4.301,.077],[0,4.336,.081],[1.288,4.35,.066],[2.104,4.393,.079]],.013,cream)
  // Lantern in the wider view, on a short iron arm above the cross.
  box(0,6.847,.239,.047,.051,.481,iron)
  box(0,6.668,.079,.065,.349,.052,iron)
  w.cyl(centre,y+7.107,z-.456,.217,.146,.451,0xd9d4c2,4)
  w.cyl(centre,y+7.391,z-.456,.057,.261,.142,iron,4)
  for(const a of [-1,0,1])for(const b of [-1,0,1])if(Math.abs(a)+Math.abs(b)===1)
    box(a*.18,7.113,.456+b*.18,.025,.472,.024,iron,-a*.148,-b*.148)
  box(0,7.48,.456,.062,.089,.052,iron)
  // Votive table. Keep enough room to stand on the surveyed alley end.
  box(0,.246,.276,.957,.707,.474,0xd3c8b6)
  box(0,.619,.278,.992,.078,.5,chalk)
  for(let j=-4;j<=4;j++)box(j*.11,.309,.517,.044,.562,.02,0xc4b9a7,.039*Math.cos(j*7))
  for(const [u,c]of [[-.246,0x555982],[0,0xa03b34],[.244,0x7f3532]]){
    w.cyl(centre-u,y+.728,z-.253,.058,.053,.127,c,9)
    w.cyl(centre-u,y+.793,z-.253,.064,.064,.018,brass,9)
  }
  w.block(centre,z-.282,1.047,.598)
}

export function elmoEnd(w,f,id,edge,bays){
  const east=id===908814595&&edge===4,west=id===261426820&&edge===1
  if(!east&&!west)return false
  if(east){
    rosary(w)
    eastHouses(w,f,bays)
  }else westHouses(w,f,bays)
  return true
}

function courses(f,bays,tops){
  for(let i=0;i<bays.length;i++){
    const {width,centre}=bays[i],t=tops[i]
    bays[i].roof=t
    f.box(centre,t-.334,.119,width,.114,.265,stone)
    f.box(centre,t-.254,.159,width,.061,.362,pale)
    f.box(centre,t-.026,.089,width,.057,.198,worn)
  }
}
function pipe(f,u,t,col=slate){
  const low=f.grade(u)-.349,{column}=f,H=t-low
  column(u,low+H/2,.113,.06,.064,H,col,9)
  for(let i=0;i<H-.14;i+=2.116){
    column(u,low+i+.121,.113,.077,.071,.088,col,9)
    f.box(u,low+i+.163,.091,.178,.04,.093,iron)
  }
}

// The exterior photographs from the listing at 15 show a teal panelled
// leaf, then the bowed grille and mint door to its left. The opposite
// balcony view confirms their order relative to the drying brackets.
function paintedDoors(w,f){
  const {box,grade}=f,teal=0x006d7a,mint=0x59b59b,sea=0x379477
  const x=21.532,y=grade(x)+.074,h=2.237,b=1.061
  box(x,y+h/2,.052,b+.12,h+.097,.07,0x604e3e)
  box(x,y+h/2,.112,b,h,.069,teal)
  surround(f,x,y,.157,b,h,0x165959,.064)
  for(const s of sides){
    const u=x+s*.234
    surround(f,u,y+.298,.148,.341,1.744,0x035a66,.029)
    box(u,y+1.171,.165,.274,1.676,.027,teal)
    box(u,y+.323,.178,.303,.027,.023,0x27838a)
  }
  box(x,y-.067,.148,b+.158,.163,.323,stone)
  box(x,y+.002,.164,b+.129,.04,.317,chalk)
  box(x-.235,y+1.715,.197,.216,.085,.034,cream)
  box(x-.235,y+1.715,.218,.154,.038,.011,0xcbbb94)
  box(x-.737,y+1.303,.109,.098,.115,.066,chalk)
  box(x-.737,y+1.303,.147,.016,.087,.012,slate)
  f.ball(x-.406,y+1.419,.188,.024,.025,.032,brass)
  f.ball(x,y+1.567,.184,.049,.072,.035,brass)
  f.column(x,y+1.562,.201,.008,.023,.197,brass,7)
  for(const h of [1.482,1.653])f.ball(x,y+h,.2,.014,.016,.015,brass)
  f.solid(x,y+1.56,.238,new T.TorusGeometry(.052,.006,5,16,Math.PI).rotateZ(Math.PI),brass)
  box(x,y+1.56,.208,.105,.022,.056,brass)
  const a=19.039,v=grade(a)+.079,q=20.229
  box(19.597,v+1.155,.039,2.462,3.004,.037,plaster(w,0xf3e7bc))
  for(let i=0;i<7;i++)for(let j=0;j<4;j++){
    const u=19.539+i*.179
    box(u,v-.094+.261*j,.072,.174,.254,.031,i%2?0xd4d5ce:0xdcd9cf)
  }
  box(a,v+1.06,.096,.933,2.182,.077,0x47514a)
  box(a,v+1.06,.133,.842,2.101,.066,sea)
  surround(f,a,v,.154,.867,2.105,mint)
  for(const [t,h] of [[.179,.388],[.708,.753],[1.658,.296]]){
    surround(f,a,v+t,.167,.483,h,0x287e67,.037)
    box(a,v+t+h/2,.184,.402,h-.074,.029,sea)
  }
  box(a,v+1.561,.187,.269,.078,.056,0x896846)
  box(a+.573,v+1.444,.143,.101,.146,.089,iron)
  box(a,v-.027,.155,.979,.101,.323,pale)
  for(const s of sides)bracket(f,a+s*.539,v+2.432,.792,sea)
  box(a,v+2.469,.464,1.392,.043,.963,mint,0,.206)
  for(let i=-9;i<=9;i++)box(a+i*.074,v+2.495,.455,.031,.026,.956,0x75c0ad,0,.206)
  sash(w,f,q,v+.938,.783,1.276,sea)
  for(let j=-3;j<=3;j++){
    const u=q+j*.127
    wire(f,[[u,v+.924,.181],[u,v+.946,.292],[u,v+1.024,.327],[u,v+2.11,.253],
      [u,v+2.208,.229],[u,v+2.233,.147]],.014,mint)
  }
  for(const [h,d] of [[.942,.289],[1.167,.321],[1.995,.27],[2.209,.228]])box(q,v+h,d,.817,.029,.029,mint)
  const s=v+3.326
  sash(w,f,20.585,s,1.126,1.986,teal,'six')
  for(const u of [19.591,21.583])box(u,s+.317,.441,.026,.034,.901,cream)
  for(const d of [.417,.643,.86])box(20.587,s+.324,d,2.014,.01,.009,cream)
  wire(f,[[18.539,v+2.859,.139],[20.657,v+2.819,.152],[21.16,v+2.924,.163],
    [21.221,v+3.258,.176],[22.25,v+3.368,.144]],.018,0xb1a692)
}

// The apartment photographs look along two stacked, tiled balconies.
// The slender white pickets turn in a curl at both rails.
function whiteRail(f,u,y,b){
  const {box}=f,d=.817
  box(u,y-.079,d*.5,b+.138,.162,d+.089,stone)
  box(u,y+.008,d*.5,b+.084,.034,d+.062,0xd9c7a9)
  for(const s of sides){
    const x=u+s*b*.5
    for(const v of [.071,1.048])box(x,y+v,d*.5,.043,.036,d,chalk)
    for(let j=0;j<6;j++){
      box(x,y+.552,.117+j*.136,.022,.969,.019,chalk)
      for(const t of sides){
        const g=new T.TorusGeometry(.055,.009,3,9,Math.PI*1.58).rotateZ(Math.PI*.94).rotateY(Math.PI/2)
        if(t===1)g.scale(1,-1,1)
        f.solid(x,y+.558+t*.392,.058+j*.136,g,chalk)
      }
    }
    box(x,y+.557,.023,.089,1.068,.067,cream)
  }
  for(const v of [.073,1.062])box(u,y+v,d,b+.044,.041,.057,chalk)
  const n=Math.floor(b/.159),step=b/n
  for(let j=0;j<=n;j++){
    const x=u+j*step-b/2
    box(x,y+.564,d,.019,.961,.024,chalk)
    if(j===n)continue
    for(const s of sides){
      const g=new T.TorusGeometry(step*.401,.009,3,9,Math.PI*1.58).rotateZ(Math.PI*.94)
      if(s===1)g.scale(1,-1,1)
      f.solid(x+step*.429,y+.569+s*.406,d,g,chalk)
    }
  }
}

function eastHouses(w,f,bays){
  const {grade,box}=f,ochre=plaster(w,0xe9cc8b),white=plaster(w,0xf6efe1)
  // Neutralise the warm limestone map beneath the two painted finishes.
  white.color.setRGB(1.47,2.08,3.26);ochre.color.setRGB(1.39,1.61,1.76)
  const tops=[-5.179,-5.179,-4.463,-4.463,-4.463,-5.45,-5.45,-7.619,-7.619]
  courses(f,bays,tops)
  // Whitewash steps around the powder-yellow ground storey and blue door.
  const coat=(a,b,low,high,m,d=.032)=>box((a+b)/2,(low+high)/2,d,b-a,high-low,.024,m)
  const line=grade(5.314)+5.984
  coat(0,3.308,-23.42,line,ochre)
  coat(2.997,8.514,-23.224,line,white,.038)
  coat(2.246,4.243,-23.224,line-2.156,ochre,.051)
  const g=grade(1.55),col=0xbc883a
  sash(w,f,1.421,g+1.067,1.21,1.996,cream,'bars')
  sash(w,f,1.421,g+3.276,1.179,2.042,col)
  for(let i=-5;i<=5;i++){
    const x=1.421+i*.108
    box(x,g+3.714,.25,.021,.844,.022,cream)
    for(const v of [3.361,4.062])f.solid(x,g+v,.246,new T.TorusGeometry(.044,.009,4,9),cream)
  }
  for(const v of [3.298,4.117])box(1.421,g+v,.241,1.233,.038,.041,chalk)
  gallery(w,f,1.442,g+5.993,2.216,cream)
  door(f,4.993,grade(4.993)+.043,1.012,cobalt)
  sash(w,f,7.34,grade(7.34)+1.043,.817,1.382,yellow)
  for(const [u,v] of [[6.342,2.477],[6.705,5.749]]){
    box(u,g+v,.091,.223,.15,.068,0xa46748)
    for(const i of [-1,0,1])box(u,g+v+i*.037,.129,.179,.018,.023,0x543a2e)
  }
  const y=grade(5.991)+3.246
  sash(w,f,5.868,y+.018,1.036,2.184,cobalt)
  balcony(f,5.868,y,1.384,chalk,cobalt)
  for(const u of [4.558,7.122])box(u,y+1.362,.688,.044,.044,1.379,chalk,0,-.011)
  for(const t of [.652,.984,1.293])box(5.841,y+1.369,t,2.567,.009,.01,0xb7ad8b)
  gallery(w,f,5.883,line+.168,2.678,0xd2b77d)
  sash(w,f,7.954,line+.744,.903,1.716,cream)
  pipe(f,3.083,tops[0],0x7b6554)
  condenser(f,3.191,grade(3.191)+3.508,true)
  condenser(f,3.952,line+2.01,false)
  wire(f,[[3.195,g+2.941,.156],[3.638,g+2.958,.146],[4.22,g+2.95,.128],[4.296,g+2.981,.106],
    [4.323,g+3.404,.109],[4.393,line+2.183,.109]],.024,cream)
  wire(f,[[.121,line+.061,.204],[2.108,line+.133,.147],[4.243,line+.044,.169],[7.884,line+.14,.113],[11.421,line+.159,.128]],.019)
  planter(w,f,7.243,grade(7.243)-.049,.925)
  // Distinctive dark hood above the garage and the open timber shutters.
  const r=grade(10.239)
  garage(f,10.239,r+.038,2.971)
  sash(w,f,10.23,r+3.239,1.147,2.212,0x76634c)
  balcony(f,10.23,r+3.162,1.352,iron,slate)
  hood(f,10.226,r+5.771,1.73)
  condenser(f,11.686,r+4.332,true)
  door(f,12.694,grade(12.694)+.042,1.013,0x403d35)
  sash(w,f,13.963,r+.764,.806,1.676,slate,'louvre')
  sash(w,f,13.819,r+3.663,1.234,1.859,0xb8ac90,'open')
  pipe(f,8.551,tops[1],0x827264)
  planter(w,f,13.869,grade(13.869)-.038,.857)
  // Upper sash rows and the slender metal drying arms are foreshortened
  // in the photograph. Respect the roof breaks from the surface grid.
  for(const [u,levels] of [[1.558,2],[5.958,2],[10.222,3],[13.904,3],[17.126,3],[20.607,3],[24.039,2],[27.073,2],[30.449,1],[33.882,1]]){
    const base=grade(u)+(u<8.5?9.769:6.672)
    for(let j=0;j<levels;j++){
      const v=base+j*3.218
      if((u===24.039||u===27.073)&&j===1){
        sash(w,f,u,v,1.12,2.103,cream)
        balcony(f,u,v-.058,1.351,iron,stone)
      }else sash(w,f,u,v,1.17,1.894,j===2?slate:cream,(j===1&&u>10||u>24.5)?'louvre':'glass')
      if(u>8.5&&u<25.5)for(const s of sides)bracket(f,u+s*.882,v+.842,1.197)
    }
  }
  paintedDoors(w,f)
  for(const [u,c]of [[17.164,yellow],[24.04,0x45614b]]){
    const v=grade(u)
    door(f,u-.626,grade(u-.626)+.05,1.198,c)
    sash(w,f,u+.776,grade(u+.776)+.904,.905,1.386,cream,'bars')
    sash(w,f,u,v+3.143,1.202,2.161,c)
    if(u<19||u>22){
      balcony(f,u,v+3.029,1.539,iron,stone)
      hood(f,u,v+5.47,1.639)
    }
    planter(w,f,u+.81,grade(u+.81)-.06,.677)
  }
  for(const u of [15.149,22.314,28.916])pipe(f,u,tops[Math.floor(u/4.149)])
  for(const u of [27.061,30.507,33.643]){
    const c=u>32?0x746047:0x656962
    if(u<29)condenser(f,u,grade(u)+3.024,false)
    if(u<32)door(f,u,grade(u)+.048,1.341,c)
    else sash(w,f,u,grade(u)+1.044,.902,1.543,c)
    if(u<31&&u>29)gallery(w,f,u,grade(u)+3.179,2.31,0xc4ac7d)
    else sash(w,f,u,grade(u)+3.953,1.035,1.73,c,'louvre')
  }
  // Flowering plant, grille and lantern at the left of the final recess.
  planter(w,f,34.612,grade(34.612)-.049,.666)
  for(const [a,b]of [[33.9,2.083],[34.658,2.633],[34.332,2.377]]){
    const h=grade(a)+b
    wire(f,[[34.589,grade(34.612)+.31,.264],[34.254,h-.562,.229],[a,h,.171]],.021,0x504627)
    for(let i=-3;i<=3;i++)f.ball(a+i*.058,h+.153*Math.sin(i),.217,.132,.124,.124,i%2?0x656c35:0x49612c,5)
  }
}
function westHouses(w,f,bays){
  const {grade,box}=f
  const tops=[-7.433,-7.433,-8.332,-9.262,-9.262,-9.262,-8.091,-7.64,-7.64]
  courses(f,bays,tops)
  // The closer view of the shrine gives the opposing door, a pair of
  // shallow steps, the heavy stone consoles and an old timber shutter.
  const g=grade(3.624)
  door(f,2.237,grade(2.237)+.057,1.129,0x77604a)
  garage(f,5.21,grade(5.21)+.014,2.56)
  for(const i of [-1,0,1]){
    const u=4.017+i*1.294
    for(const [d,h,b]of [[.201,.807,.382],[.464,.538,.344],[.709,.247,.323]])
      box(u,g+3.907-h/2,d,b,h,.418,stone)
    f.solid(u-.164,g+3.618,.531,new T.CylinderGeometry(.209,.209,.327,10).rotateZ(Math.PI/2),pale)
  }
  box(4.017,g+4.004,.463,3.627,.218,1.019,pale)
  gallery(w,f,4.017,g+4.146,3.41,0xb5905f,4)
  for(const x of [1.386,4.137,6.765])sash(w,f,x,g+7.556,1.18,1.842,0xa39886,'louvre')
  for(const u of [7.343,16.864,26.224,34.905])pipe(f,u,tops[Math.floor(u/4.026)],0x796e5b)
  // Less visible stretches inherit the few ochre projections and plain
  // square-headed lights discernible along the shaded right-hand wall.
  for(const [i,x]of [9.126,12.301,15.443,18.719,21.793,24.884,28.155,31.183,34.216].entries()){
    const y=grade(x),m=[0x77654d,0x615344,0x908877,0x70553b][i%4]
    if(i===1||i===3||i===6)sash(w,f,x,y+.898,1.102,1.573,m,'bars')
    else door(f,x,y+.041,1.257,m)
    if(i===0||i===5||i===8)gallery(w,f,x,y+3.435,2.313,0xc5a668)
    else sash(w,f,x,y+3.643,1.117,1.836,slate,i%2?'louvre':'glass')
    const high=y+(i>=5?7.331:6.942)
    if(i===7)gallery(w,f,x,high,2.403,0xc6ad79)
    else if(i===2||i===3)sash(w,f,x,grade(17.082)+6.836,1.239,2.187,cream)
    else sash(w,f,x,high+.221,1.176,1.786,i%3?cream:slate,'louvre')
    if(i>=5)sash(w,f,x,y+10.953,1.257,2.06,cream)
    if(i>=7)sash(w,f,x,y+13.398,1.012,1.413,slate,'louvre')
    if(i===4||i===6)condenser(f,x+1.084,y+3.767,!!(i%4))
  }
  whiteRail(f,17.082,grade(17.082)+6.809,5.384)
  whiteRail(f,17.082,grade(17.082)+9.947,5.384)
  for(const x of [15.443,18.719])sash(w,f,x,grade(17.082)+9.979,1.144,1.99,cream)
  pipe(f,19.883,-9.475,0xa46337)
  wire(f,[[.652,g+3.228,.139],[6.536,g+3.025,.141],[12.192,grade(12.192)+3.116,.156],
    [19.053,grade(19.053)+3.409,.141],[29.163,grade(29.163)+3.08,.145],[36.001,grade(36.001)+3.302,.14]],.019)
}
