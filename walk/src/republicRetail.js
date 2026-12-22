import * as T from 'three'
import {surface,glass} from './storefront.js'

// Vincenzo De Simone, published 21 December 2022, Unsplash License.
// https://unsplash.com/photos/a-couple-of-buildings-that-are-next-to-each-other-wAnb_CyK-1Y
// Coordinates refer to a 1440 px proof of the unmodified 2880 px image.
// The splayed windows meet the 1.96 x 1.64 m recess in the street mass.
// Door centres follow the orange wall of Messina Palace at u=38.27.
const photo=q=>['rr-grech',1440,1069,q]
const cream=0xe1c69b,ivory=0xefdbb8,caramel=0xad8556,bronze=0x80542c
const dark=0x29211b,iron=0x242427,brass=0xb78a43,stone='stone',pale='light'
const green=0x182d23,ash=0x766e67,white=0xe3dfd1,sides=[-1,1]
const lamp=new T.MeshStandardMaterial({color:0xf3ebd5,emissive:0xffefce,emissiveIntensity:.73})
function frame(f,u,y,d,b,h,t,r,m){
  for(const s of sides){
    f.box(u+s*b/2,y+h/2,d,t,h+t,r,m)
    f.box(u,y+(s+1)*h/2,d,b,t,r,m)
  }
}
function wire(f,points,r=.009,m=iron){
  const c=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(c,points.length*3,r,5,false),m)
}
function turned(f,u,d,yaw){
  const at=(a,b)=>[u+a*Math.cos(yaw)+b*Math.sin(yaw),d+b*Math.cos(yaw)-a*Math.sin(yaw)]
  function solid(a,y,b,g,m){
    const [x,z]=at(a,b)
    f.solid(x,y,z,g.rotateY(yaw),m)
  }
  const box=(a,y,b,w,h,t,m)=>solid(a,y,b,new T.BoxGeometry(w,h,t),m)
  return {box,solid}
}
function gallery(w,f,u,y,right){
  const {box}=f,b=2.728,d=.898,h=2.51,apron=.949,rail=1.979
  const pane=right?[
    [878,288,1256,283,1265,407,874,410],
    [875,141,1242,140,1254,269,872,269],
    [879,78,1239,77,1241,132,877,132]
  ]:[
    [106,310,471,300,473,412,96,421],
    [123,154,475,150,474,275,113,280],
    [137,94,479,87,474,141,131,148]
  ]
  box(u,y-.113,.46,b+.129,.197,1.028,pale)
  box(u,y-.019,.482,b+.181,.07,1.052,cream)
  // Three curved limestone consoles, including the projecting abacus.
  const shape=new T.Shape()
  shape.moveTo(0,0);shape.lineTo(.829,0);shape.lineTo(.829,-.125)
  shape.bezierCurveTo(.701,-.15,.629,-.248,.587,-.376)
  shape.bezierCurveTo(.511,-.619,.283,-.629,0,-.655)
  shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:.203,bevelEnabled:false,curveSegments:6}).rotateY(-Math.PI/2)
  for(const i of [-1,0,1]){
    const a=u+i*1.096
    f.solid(a+.1015,y-.215,.013,g,pale)
    box(a,y-.243,.459,.303,.084,.878,pale)
    box(a,y-.33,.757,.255,.107,.219,cream)
  }
  box(u,y+h/2,d/2,b,h,d,cream)
  for(const [j,bot,top] of [[0,.039,apron-.041],[1,apron+.043,rail-.047],[2,rail+.036,h-.067]])
    surface(f,photo(pane[j]),u,y+bot,d+.003,b-.085,top-bot)
  for(const [v,t,over,m] of [[.039,.067,.069,ivory],[apron-.047,.08,.092,caramel],[apron+.012,.06,.133,cream],
    [rail,.057,.048,caramel],[h-.041,.084,.081,caramel],[h+.031,.079,.143,cream],[h+.099,.064,.19,caramel]]){
    box(u,y+v,(d+over)/2,b+over*1.38,t,d+over,m)
  }
  for(let i=0;i<=4;i++){
    const a=u+(b-.086)*(i/4-.5)
    box(a,y+(h+apron)*.5,d+.034,.044,h-apron,.059,ivory)
    if(i===4)continue
    const x=a+(b-.086)/8
    for(const [bottom,t] of [[apron+.061,.869],[rail+.051,.372]]){
      frame(f,x,y+bottom,d+.02,.56,t,.023,.037,cream)
      glass(w,f,x,y+bottom+.018,d+.028,.539,t-.039)
    }
    for(const v of [1.093,1.721])f.ball(a+.044,y+v,d+.064,.015,.025,.018,bronze,5)
  }
  for(const [offset,width] of [[-.977,.476],[0,1.142],[.977,.476]]){
    frame(f,u+offset,y+.167,d+.024,width,.587,.025,.048,cream)
    frame(f,u+offset,y+.263,d+.031,width-.146,.394,.022,.059,ivory)
  }
  // At eye level the side lights are visible for much longer than the front.
  for(const s of sides){
    const side=turned(f,u+s*(b/2+.006),d*.497,s*Math.PI/2)
    side.box(0,y+1.681,0,.827,1.452,.036,caramel)
    surface(side,photo([489,101,505,90,503,277,481,279]),0,y+1.034,.026,.69,1.328)
    frame(side,0,y+1.021,.051,.723,1.372,.041,.039,cream)
    side.box(0,y+rail,.054,.785,.063,.044,ivory)
    side.box(0,y+1.534,.052,.044,.997,.04,cream)
    frame(side,0,y+.176,.021,.596,.568,.055,.054,ivory)
  }
  // The rippled cap is a single thin extruded sheet. Match its silhouette
  // from below without creating separate cylinders for each corrugation.
  const cap=new T.Shape(),count=112
  for(let i=0;i<=count;i++){
    const x=(i/count-.5)*(b+.326),v=.025*Math.cos(36*Math.PI*i/count)
    if(i)cap.lineTo(x,v);else cap.moveTo(x,v)
  }
  for(let i=count;i>=0;i--)cap.lineTo((i/count-.5)*(b+.326),.025*Math.cos(36*Math.PI*i/count)-.031)
  cap.closePath()
  f.solid(u,y+h+.195,-.013,new T.ExtrudeGeometry(cap,{depth:d+.254,bevelEnabled:false}).rotateX(.033),0x654433)
}
// The outer grey casings, the fanlights and the leaves are separate.
// Scalloped upper scrolls and the outlines of the raised door panels come
// directly from the image. Knobs and mouldings stand proud of that plane.
function dwelling(f,u,top,large){
  const {box}=f,y=f.grade(u)+.054,b=large?1.159:.953,h=top-y
  const leaves=large?[603,650,771,650,761,1014,600,1015]:[339,727,469,725,463,1061,324,1062]
  const grille=large?[606,577,770,578,769,642,606,642]:[341,662,467,663,467,716,335,718]
  const fan=large?.437:.392,cut=h-fan-.1
  box(u,y+h/2,.074,b+.275,h+.246,.111,ash)
  box(u,y+h/2,.119,b+.077,h+.064,.045,green)
  surface(f,photo(leaves),u,y,.146,b,cut)
  surface(f,photo(grille),u,y+cut+.071,.148,b,fan)
  frame(f,u,y,.173,b+.147,h+.123,.114,.148,ash)
  frame(f,u,y,.213,b+.303,h+.256,.046,.097,0x968d80)
  frame(f,u,y,.161,b+.018,h+.044,.039,.048,0x4b4945)
  box(u,y+cut+.027,.169,b+.07,.066,.048,green)
  box(u,y+cut/2,.151,.022,cut,.024,0x111f1a)
  for(const s of sides){
    const a=u+s*b*.25
    for(const [v,t] of [[.203,.133],[.489,.343],[.821,.135]]){
      frame(f,a,y+cut*v,.151,b*.361,cut*t,.024,.028,0x223329)
      frame(f,a,y+cut*v+.052,.153,b*.361-.093,cut*t-.103,.013,.031,0x11271d)
    }
    f.ball(a,y+cut*.606,.191,.039,.04,.057,0x241c17)
    if(large){
      const post=u+s*(b/2+.143)
      box(post,y+.235,.207,.327,.647,.242,0xa6978e)
      for(let j=0;j<6;j++)box(post,y-.057+.107*j,.333,.327,.009,.012,0xd5c4b8)
    }
  }
  f.solid(u+.056,y+cut*.604,.187,new T.TorusGeometry(.023,.007,5,11),brass)
  box(u,y-.047,.173,b+.182,.166,.312,pale)
  if(!large)return
  const g=new T.CircleGeometry(.119,24)
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(669+33*uv.getX(i))/1440,1-(526-40*uv.getY(i))/1069)
  f.solid(u,top+.407,.135,g.scale(1,1.19,1),'rr-grech')
  f.solid(u,top+.407,.139,new T.TorusGeometry(.119,.013,5,20).scale(1,1.19,1),cream)
  box(u-.671,top+.302,.172,.126,.078,.179,0x938c80,.459,.32)
}
// Both glazed leaves splay into one shared doorway. No bystanders from
// the photograph are projected into the interior or onto the pavement.
function casework(w,f,u,y,width,h,view,plain=false){
  const {box}=f,apron=plain?.586:.553
  box(u,y+h/2,-.047,width,h,.088,bronze)
  box(u,y+apron/2,.018,width-.052,apron,.052,0x66442b)
  const n=Math.round(width/.043)
  for(let i=0;i<n;i++)box(u+width*((i+.5)/n-.5),y+apron/2,.044,.013,apron-.081,.022,0xa27549)
  frame(f,u,y+.045,.046,width-.065,apron-.091,.025,.05,0x986237)
  box(u,y+(h+apron)/2,.013,width-.042,h-apron,.042,dark)
  surface(f,photo(view),u,y+apron+.028,.036,width-.051,h-apron-.058)
  for(const s of sides){
    box(u+s*(width/2-.011),y+h/2,.073,.026,h,.057,bronze)
    box(u+s*(width/2-.044),y+(h+apron)*.5,.048,.01,h-apron-.092,.017,s<0?lamp:brass)
  }
  for(const v of [apron-.006,h-.04])box(u,y+v,.058,width,.042,.085,caramel)
  for(let j=1;j<=3;j++)box(u,y+apron+(h-apron)*j/4,.059,width-.072,.011,.043,0x9d8a71)
  glass(w,f,u,y+apron+.042,.081,width-.061,h-apron-.104)
}
function workshop(w,f,u,y){
  const {box}=f
  // A level shop floor meets a sloping street on a solid masonry riser.
  const low=Math.min(f.grade(u-.98),f.grade(u+.98))-.09
  box(u,(low+y+.151)/2,-.648,1.951,y+.151-low,1.961,stone)
  box(u,y+.157,-.649,1.951,.045,1.964,0x73543a)
  box(u,y+.154,.171,2.058,.06,.387,pale)
  box(u,y+2.404,-.791,1.946,.047,1.612,cream)
  box(u,y+1.266,-1.579,1.939,2.314,.081,0x33251c)
  for(const s of sides){
    box(u+s*.947,y+1.298,-.765,.057,2.269,1.72,0x553421)
    const panel=turned(f,u+s*.932,-.998,-s*Math.PI/2)
    casework(w,panel,0,y+.172,1.053,2.153,[1298,675,1380,670,1389,866,1303,872])
    const leaf=turned(f,u+s*.703,-.044,-s*.688)
    casework(w,leaf,0,y+.176,.655,2.175,s<0?[941,653,998,652,1004,876,941,882]:[1134,648,1196,646,1208,878,1129,881])
    box(u+s*.495,y+1.266,-.247,.032,2.185,.032,brass)
  }
  box(u,y+.57,-1.391,1.406,.817,.296,0x5c3c29)
  box(u,y+1.007,-1.391,1.471,.058,.39,cream)
  for(let j=0;j<3;j++){
    const v=y+.991+j*.429
    box(u,v,-1.448,1.446,.036,.158,0xbf9361)
    box(u,v+.037,-1.459,1.264,.012,.066,lamp)
    // Dark velvet behind pale silver. Vary mount spacing and leave room
    // for the paired earring cards on the upper shelf.
    const mounts=[[-.54,-.26,.04,.31,.56],[-.461,-.143,.208,.504],[-.285,0,.285]][j]
    for(const [i,offset] of mounts.entries()){
      const a=u+offset,p=[0x341f1a,0xdec9a4,0x40211d,0x2a2829,0x816553][(i+2*j)%5]
      f.column(a,v+.195,-1.439,.064,.104,.19,p,8)
      f.column(a,v+.306,-1.439,.036,.053,.053,p,8)
      const c=p===0xdec9a4?0xa47c3d:(i+j)%2?0xe4ded2:0xc6a44a
      wire(f,[[a-.047,v+.289,-1.394],[a-.074,v+.221,-1.377],[a,v+.14,-1.341],
        [a+.074,v+.221,-1.377],[a+.047,v+.289,-1.394]],.0065,c)
      f.ball(a,v+.128,-1.341,.015,.021,.012,c,5)
      if((i+2*j)%3===0)f.ball(a,v+.129,-1.331,.01,.013,.006,0x367571,5)
      box(a,v+.083,-1.39,.046,.019,.005,white)
    }
  }
  for(const side of sides){
    const a=u+side*.552
    box(a,y+2.033,-1.435,.16,.243,.026,0x34261f)
    for(const s of sides)for(const dy of [-.048,.054]){
      f.ball(a+s*.036,y+2.05+dy,-1.41,.011,.011,.007,brass,6)
      f.ball(a+s*.036,y+2.021+dy,-1.41,.012,.019,.008,white,6)
    }
  }
  for(const a of [-.568,.568])box(u+a,y+2.347,-.834,.043,.023,1.141,lamp)
}
function shop(w,f,u,y){
  const {box}=f
  const left=34.469,right=38.251,signY=y+2.451
  workshop(w,f,u,y)
  // The striped fascia is level. The three short lengths of woodwork
  // below it end at different heights on this steep pavement.
  for(const [a,b] of [[left,u-.977],[u+.977,37.227],[37.998,right]]){
    const x=(a+b)/2,base=Math.min(f.grade(a),f.grade(b))-.063
    box(x,(signY+base)*.5,.087,b-a,signY-base,.212,0x674124)
    const count=Math.round((b-a)/.051)
    for(let i=0;i<count;i++)box(a+(i+.5)*(b-a)/count,(signY+base)*.5,.204,.031,signY-base,.039,0x976d44)
  }
  const fixed=turned(f,37.611,.169,0)
  casework(w,fixed,0,y+.176,.771,2.061,[1295,672,1380,666,1393,869,1305,875],true)
  box(37.611,y+2.343,.165,.82,.204,.131,bronze)
  box(u,y+2.373,.125,1.962,.139,.239,0x5a3d26)
  box(u,y+2.363,.256,.148,.121,.108,0x4d3a29)
  f.solid(u,y+2.377,.319,new T.TorusGeometry(.033,.008,4,10),brass)
  const c=(left+right)/2,b=right-left
  box(c,signY+.316,.133,b,.632,.311,bronze)
  surface(f,photo([878,536,1430,531,1433,606,877,611]),c,signY+.034,.292,b-.032,.556)
  for(const h of [.019,.629])box(c,signY+h,.166,b+.064,.051,.343,0x62432b)
  for(let j=0;j<84;j++){
    const x=left+(j+.5)*b/84
    for(const [a,t] of [[.031,.027],[.572,.043]])box(x,signY+a+t*.5,.3,.023,t,.024,caramel)
  }
  // Drain across the inclined lower edge. Keep the pavement plates flat
  // to the game's grade, separate from the stone shop threshold.
  for(let i=0;i<16;i++){
    const a=u-.841+.103*i
    box(a,f.grade(a)+.019,.298,.083,.028,.181,0x39302a,.146)
  }
  w.block(...f.at(c,.118),b+.062,.263,f.yaw)
}
// De Simone's photograph resolves about 145 proof pixels per metre.
// The patches avoid the gallery shadows, door jambs and cable runs.
// Keep their scale continuous even across the narrow piers beside the shop.
function grechPlaster(w,groundY){
  const m=new T.MeshStandardMaterial({
    map:w.mats['rr-grech'].map,normalMap:w.mats.light.normalMap,
    roughness:.96,normalScale:new T.Vector2(.21,.21),side:T.DoubleSide
  })
  m.name='69 Republic Street · limewash'
  m.customProgramCacheKey=()=>'grech-limewash'
  m.onBeforeCompile=shader=>{
    shader.uniforms.grechBase={value:groundY}
    shader.vertexShader='uniform float grechBase;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vMapUv=vec2(abs(normal.x)>.72?position.z:position.x,position.y-grechBase);
      #ifdef USE_NORMALMAP
        vNormalMapUv=vMapUv/2.34;
      #endif
    `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 wall=vMapUv*142.;
      vec2 a=abs(fract(wall/vec2(104.,388.))*2.-1.);
      vec2 b=abs(fract((mat2(.84,.53,-.53,.84)*wall)/vec2(212.,104.))*2.-1.);
      vec2 c=abs(fract(wall/vec2(300.,160.))*2.-1.);
      vec3 chalk=texture2D(map,(vec2(225.,218.)+vec2(52.,194.)*a)/vec2(1440.,1069.)).rgb;
      vec3 tint=texture2D(map,(vec2(30.,464.)+vec2(106.,52.)*b)/vec2(1440.,1069.)).rgb;
      vec3 worn=texture2D(map,(vec2(23.,63.)+vec2(150.,80.)*c)/vec2(1440.,1069.)).rgb;
      vec3 coat=mix(chalk,tint,.47);
      float patina=1.-smoothstep(-.26,1.23,vMapUv.y+.19*(tint.g-.55));
      diffuseColor.rgb*=mix(coat,worn,.69*patina)*vec3(1.01,1.09,1.12);
    `)
  }
  return m
}
export function jeweller(w,f,top){
  const {box}=f,u=35.8,y=f.grade(u),deck=y+3.771,head=y+3.088
  const cornice=top+.729
  box(33.151,top+.397,-1.217,10.216,.923,2.475,stone)
  for(const [a,t,d] of [[-.102,.118,.178],[.019,.083,.317],[.167,.136,.259],[.624,.09,.197]])
    box(33.156,cornice+a,.062,10.213,t,d*1.54,pale)
  box(33.156,cornice+.382,.018,10.218,.442,.185,stone)
  const plaster=grechPlaster(w,y)
  for(const [a,b,lo] of [[28.079,34.465,Math.min(f.grade(28.079),f.grade(34.465))-.104],[34.465,38.26,head]])
    box((a+b)/2,(lo+top)*.5,.007,b-a,top-lo,.075,plaster)
  box(33.159,deck-.212,.068,10.211,.081,.12,pale)
  shop(w,f,u,y)
  dwelling(f,33.121,head-.175,true)
  dwelling(f,31.171,head-.708,false)
  const x=29.179,h=head-.692,base=h-1.923
  box(x,h-.955,.119,1.237,1.986,.142,ash)
  frame(f,x,base,.2,1.243,1.931,.052,.082,0x918a7e)
  surface(f,photo([64,665,181,665,168,883,48,882]),x,base+.154,.196,.898,1.529)
  box(x,base+.951,.219,.044,1.591,.041,green)
  box(x,base+.934,.219,.935,.039,.041,green)
  box(31.897,head-.216,.092,.31,.157,.149,dark)
  frame(f,31.897,head-.284,.176,.339,.157,.025,.061,ash)
  gallery(w,f,30.351,deck,false)
  gallery(w,f,35.714,deck,true)
  const a=33.143,v=deck+.543
  box(a,v+.934,.094,1.391,1.961,.116,cream)
  frame(f,a,v,.163,1.269,1.889,.077,.142,pale)
  frame(f,a,v+.112,.192,1.036,1.672,.059,.067,cream)
  // The central floodlight is modelled in front of two clear lower panes.
  // Reuse the unobscured glass to the right of its mounting bracket.
  surface(f,photo([635,113,753,111,750,246,632,247]),a,v+.716,.204,.884,1.001)
  for(const s of sides)
    surface(f,photo([703,250,742,251,741,312,704,312]),a+s*.221,v+.141,.204,.443,.575)
  box(a,v+.92,.228,.041,1.596,.046,caramel)
  for(const t of [.716,1.185])box(a,v+t,.228,.89,.027,.039,caramel)
  const line=34.248
  box(line,deck-.31,.132,.082,6.946,.099,bronze)
  for(const k of [-3,-1.963,-.473,.912,2.71])box(line,deck+k,.174,.117,.062,.058,ash)
  const lightY=deck+1.007
  box(33.083,deck+.071,.09,.093,.061,.142,bronze)
  wire(f,[[33.083,deck+.071,.136],[33.067,deck+.265,.139],
    [33.119,deck+.433,.213],[33.119,lightY-.116,.408]],.018,bronze)
  box(33.119,lightY-.128,.33,.076,.052,.247,bronze)
  box(33.119,lightY,.434,.302,.226,.267,0xa59c92)
  surface(f,photo([652,286,695,285,699,307,653,308]),33.119,lightY-.069,.569,.296,.156)
  for(const [p,t] of [[35.838,deck-.28],[37.825,deck-.242]]){
    box(p,t,.414,.042,.041,.762,iron)
    box(p,t-.061,.78,.236,.143,.195,0x898477)
    box(p,t-.067,.883,.216,.104,.019,0xd6d3c5)
    for(let i=-3;i<=3;i++)box(p+i*.029,t+.017,.786,.011,.024,.166,ash)
  }
  wire(f,[[29.112,deck-.289,.27],[29.803,deck-.929,.141],[30.677,deck-1.107,.126],[31.431,deck-.753,.118],[31.652,deck-.259,.288]],.014,0x644a36)
  wire(f,[[31.715,deck-.062,.238],[32.543,deck-.176,.147],[33.777,deck-.189,.16],[34.211,deck-.116,.193],[34.582,deck-.499,.163]],.011)
  wire(f,[[34.253,deck+2.128,.147],[34.182,deck+2.485,.144],[33.974,deck+2.788,.123],[33.924,top-.026,.094]],.035,0x987455)
  const alarm=34.029
  box(alarm,deck+.193,.176,.18,.228,.135,white)
  surface(f,photo([809,383,840,380,835,424,810,424]),alarm,deck+.078,.245,.179,.227)
  f.ball(alarm,deck+.114,.248,.017,.019,.022,0xa61d24)
}
