import * as T from 'three'
import {glass,surface} from './storefront.js'

// Richard Mortel's three views, 16:40:02–16:40:30 on 28 March 2025.
// One covers the return, another shows the two galleries almost square on.
// See planning/ardnael.md for the reference frames and measured limits.
const close=q=>['rp-window',960,1705,q]
const oblique=q=>['rp-filigree',960,1705,q]
const downhill=q=>['rp-run',960,1705,q]
const blue=0x7298b3,edge=0x47697f,glint=0xa2baca,ink=0x202424
const iron='iron',pale='light',stone='stone',brass=0x9a8252
const sides=[-1,1]
function wire(f,points,r=.014,color=iron){
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(curve,points.length*2,r,5,false),color)
}
function panel(f,u,y,d,b,h,c,picture){
  f.box(u,y,d,b,h,.068,c)
  if(picture)surface(f,picture,u,y-h/2+.024,d+.038,b-.046,h-.048)
  for(const side of sides){
    f.box(u+side*(b/2-.021),y,d+.047,.043,h,.045,c)
    f.box(u,y+side*(h/2-.022),d+.046,b,.044,.047,c)
  }
}
function gallery(w,f,u,y,upper){
  const {box}=f,n=upper?6:4,b=upper?3.97:2.963,h=upper?2.881:2.741,d=upper?1.099:.949
  // Use separate rectified glazing, panels and transoms. The return has
  // its own side photograph and shares no glass across the corner post.
  const top=upper?[265,280,686,109,686,179,264,340]:[310,659,618,581,616,644,311,706]
  const middle=upper?[262,349,686,190,686,315,261,452]:[308,719,619,660,620,786,306,828]
  const bottom=upper?[248,486,696,348,694,444,246,565]:[300,853,620,815,624,926,291,955]
  const end=upper?[541,128,627,169,632,464,546,434]:[513,585,589,602,593,894,514,883]
  box(u,y+h/2,d*.486,b,h,d*.972,blue)
  const apron=h*.314,sash=h*.426,fan=h-apron-sash
  surface(f,close(bottom),u,y+.01,d,b-.022,apron-.014)
  surface(f,close(middle),u,y+apron,d,b-.084,sash)
  surface(f,close(top),u,y+apron+sash,d,b-.081,fan)
  for(const [a,height,t] of [[0,.084,.074],[apron-.067,.059,.087],[apron+.024,.06,.104],
    [apron+sash,.082,.115],[h-.05,.097,.12],[h+.031,.062,.163],[h+.097,.058,.203]]){
    box(u,y+a,(d+t)*.5,b+t*1.1,height,d+t,a===h+.097?edge:blue)
    if(a===0||a===apron+.024||a===h+.031)box(u,y+a+.028,d+t,b+t,.028,.026,glint)
  }
  for(let k=0;k<n;k++){
    const x=u+b*((k+.5)/n-.5)
    glass(w,f,x,y+apron+.089,d+.007,b/n-.132,sash-.146)
    glass(w,f,x,y+apron+sash+.082,d+.007,b/n-.178,fan-.178)
    if(k%2===0){
      const p=x+b/(2*n)
      for(const s of sides){
        box(p+s*.049,y+apron+sash*.565,d+.096,.017,.265,.023,iron)
        for(const h of [-.139,.139])box(p+s*.049,y+apron+sash*.565+h,d+.071,.026,.038,.071,iron)
      }
    }
  }
  for(let j=0;j<=n;j++){
    const x=u+b*(j/n-.5)
    box(x,y+apron+(h-apron)/2,d+.014,.076,h-apron,.086,blue)
    box(x,y+apron+sash/2,d+.058,.013,sash,.013,glint)
  }
  const widths=upper?[1,1,1]:[.659,1.682,.659]
  let dx=-b/2
  for(const k of widths){
    const x=u+dx+b*k/6,breadth=b*k/3-.157
    // Moulded beading stands proud of the photographed recessed apron.
    for(const s of sides){
      box(x+s*breadth/2,y+apron*.47,d+.028,.036,apron*.639,.065,edge)
      box(x,y+apron*(.47+s*.313),d+.028,breadth,.039,.066,s<0?edge:glint)
    }
    dx+=b*k/3
  }
  for(const s of sides){
    const x=u+s*(b/2+.005)
    const side={solid:(v,a,t,geo,m)=>{
      const [X,Z]=f.at(x+s*t,d*.5-s*v)
      w.mesh(geo,m,X,a,Z,f.yaw+s*Math.PI/2)
    }}
    surface(side,oblique(end),0,y,.003,d-.019,h)
    for(const v of [.046,d-.047])box(x,y+h/2,v,.093,h,.107,blue)
    for(const a of [apron,apron+sash])box(x,y+a,d*.5,.121,.062,d+.086,edge)
  }
  if(upper){
    box(u,y-.115,d*.479,b+.139,.196,d+.164,stone)
    box(u,y-.029,d*.504,b+.183,.085,d+.218,pale)
    const cheek=[[0,0],[1.11,0],[1.109,-.21],[1.03,-.239],[1.018,-.31],[.887,-.47],[.762,-.528],[.464,-.566],[.247,-.665],[.165,-.838],[0,-.838]]
    const profile=new T.ExtrudeGeometry(new T.Shape(cheek.map(p=>new T.Vector2(...p))),{depth:.326,bevelEnabled:false}).rotateY(-Math.PI/2)
    for(const x of [-1.684,0,1.684]){
      f.solid(u+x+.163,y-.21,0,profile,stone)
      box(u+x,y-.309,.56,.391,.165,1.172,pale)
      box(u+x,y-.447,.963,.347,.064,.251,stone)
    }
  }else{
    // Four iron outriggers and the stepped, boxed-in underside.
    for(const [v,k,t] of [[-.069,.941,.92],[-.154,.818,.78],[-.226,.698,.63],[-.282,.589,.551]])
      box(u,y+v,d*.427,b*k,.083,d*t,pale)
    for(const v of [-1.417,-.681,.681,1.417]){
      box(u+v,y-.066,.535,.055,.057,1.112,0x806b4d)
      if(Math.abs(v)>1)box(u+v,y-.311,.496,.04,.044,1.187,0x816044,0,-.505)
    }
  }
}
function grille(f,u,y){
  const {box}=f
  // The wrought basket stands outside the barred upper window. Put the
  // planter inside it so the vertical rods read against the painted pot.
  box(u,y+.607,.079,1.099,1.261,.133,ink)
  surface(f,close([203,1098,333,1082,330,1227,195,1221]),u,y+.035,.154,1.041,1.173)
  box(u,y+.149,.255,.687,.187,.225,0x975c3c)
  for(let i=-4;i<=4;i++)f.ball(u+i*.068,y+.28+(i%3)*.023,.266,.075,.094,.083,i%2?0x49663b:0x35512d,6)
  const profile=[[.124,1.266],[.14,.986],[.299,.769],[.433,.542],[.469,.349],[.432,.179],[.333,.072],[.173,.011]]
  for(let k=-4;k<=4;k++){
    const x=u+k*.132
    wire(f,profile.map(([d,h])=>[x,y+h,d]),.014,ink)
  }
  for(const [d,h] of [profile[0],profile[1],profile[2],profile[4],profile[6]])box(u,y+h,d,1.107,.028,.035,ink)
  for(const s of sides){
    const arc=[]
    for(let i=0;i<22;i++){
      const a=i*.337,r=.214-i*.008
      arc.push([u+s*.54,y+.434+r*Math.cos(a),.278+r*Math.sin(a)])
    }
    wire(f,arc,.013,ink)
  }
}
function casework(w,f,u,y,b,h,d,picture){
  panel(f,u,y+h/2,d,b,h,0x181c1f,picture)
  glass(w,f,u,y+.046,d+.044,b-.075,h-.095)
}
function display(w,f,x,y){
  const {box}=f
  box(x,y+1.027,.064,1.021,2.011,.109,0xb69e80)
  casework(w,f,x,y+.135,.756,1.795,.151,close([219,1273,316,1279,302,1548,204,1543]))
  for(const v of [.625,1.133,1.518])box(x,y+v,.206,.685,.014,.055,0xa4ada1)
  for(const side of sides){
    const a=x+side*.512
    box(a,y+1.026,.161,.336,1.883,.078,blue)
    box(a+side*.133,y+1.024,.205,.02,1.852,.033,edge)
    for(const h of [.316,1.789])box(a-side*.147,y+h,.213,.105,.041,.069,iron)
    box(a+side*.066,y+.926,.217,.117,.097,.036,iron)
  }
  grille(f,x,y+2.183)
  // Fan grille, bent supports and power cable, just below the blue gallery.
  const c=x+.127,v=y+3.818
  box(c,v,.279,1.088,.617,.524,0xb7ab93)
  surface(f,close([148,999,278,985,279,1052,143,1064]),c,v-.295,.547,1.057,.587)
  for(const s of sides){
    box(c+s*.385,v-.356,.231,.059,.054,.533,iron)
    box(c+s*.385,v-.529,.257,.039,.045,.564,iron,0,-.631)
  }
  wire(f,[[c+.55,v,.228],[c+.682,v+.235,.109],[c+.74,v+.512,.113],[c+.772,v+1.361,.103]],.019)
}
function board(w,f,u){
  const y=w.ground(...f.at(u,1.143)),d=1.143
  const sign=oblique([239,1331,368,1316,391,1469,253,1494])
  for(const s of sides){
    const x=u+.097*s
    f.box(x,y+.55,d,.044,1.046,.709,0x20201d,s*.182)
    for(const a of sides)f.box(x,y+.55,d+a*.341,.05,1.051,.025,brass,s*.182)
    const face={solid:(v,b,t,g,m)=>{
      const [X,Z]=f.at(x+s*.027,d)
      w.mesh(g,m,X,b,Z,f.yaw+s*Math.PI/2,0,-.182)
    }}
    surface(face,sign,0,y+.061,0,.655,.983)
  }
  w.block(...f.at(u,d),.383,.682,f.yaw)
}
function blade(w,f,u,y){
  const depth=1.319
  f.box(u,y+.389,depth,.074,.848,.861,0x18382d)
  const photo=downhill([750,891,832,898,838,1006,756,1000])
  for(const s of sides){
    const g={solid:(v,a,t,geo,m)=>{
      const [x,z]=f.at(u+s*.043,depth)
      w.mesh(geo,m,x,a,z,f.yaw+s*Math.PI/2)
    }}
    surface(g,photo,0,y,0,.792,.804)
  }
  f.box(u,y+.925,.886,.046,.047,1.712,ink)
  f.box(u,y+.611,.149,.079,.837,.112,ink)
  for(const d of [.684,.99,1.439]){
    const points=[]
    for(let i=0;i<=20;i++){
      const a=i*.347,r=.19-i*.007
      points.push([u,y+.946+r*Math.cos(a),d+r*Math.sin(a)])
    }
    wire(f,points,.014,ink)
  }
}

function workshop(w,f,u,y){
  const {box}=f
  for(let j=0;j<3;j++){
    const d=.21+j*.285
    box(u,y+.046+j*.162,-d,1.972,.176,.299,'street')
    box(u,y+.117+j*.162,-d+.142,1.974,.056,.071,pale)
  }
  box(u,y+.373,-1.324,1.971,.161,.949,'paving')
  box(u,y+1.736,-1.742,1.961,2.635,.067,0x242225)
  surface(f,close([575,1106,709,1097,719,1456,565,1438]),u,y+.469,-1.696,1.881,2.538)
  box(u,y+2.932,-1.642,1.519,.017,.032,0xffdda5)
  box(u,y+2.655,-1.648,.939,.029,.059,0xc49151)
  for(const s of sides){
    // The leaves are open, each carrying its own narrow velvet case.
    const x=u+s*.738
    box(u+s*.958,y+1.543,-.823,.047,3.041,1.609,0xc1b59e)
    box(x,y+1.554,.041,.497,3.033,.08,blue)
    const photo=s<0?close([446,1244,520,1249,516,1417,441,1419]):close([720,1224,798,1227,799,1420,724,1402])
    casework(w,f,x,y+1.011,.453,1.373,.148,photo)
    for(const h of [.249,.885,2.543,2.906]){
      box(x+s*.187,y+h,.119,.174,.041,.037,0x525b5c)
      box(x+s*.239,y+h,.147,.022,.087,.048,iron)
    }
    box(x+s*.267,y+1.521,.056,.074,3.059,.191,stone)
    const g={solid:(v,a,t,geo,m)=>{
      const [X,Z]=f.at(u+s*.915,-.805+s*v)
      w.mesh(geo,m,X,a,Z,f.yaw-s*Math.PI/2)
    }}
    surface(g,oblique([550,1105,604,1102,606,1242,551,1242]),0,y+1.238,.006,.871,1.197)
  }
  // Parallel slats run across a shallow projecting canopy. The support
  // rods connect into the outside wall either side of the recessed door.
  for(let k=0;k<10;k++){
    const d=.081+k*.104
    box(u,y+3.378-.273*d,d,2.361,.047,.119,k%2?0x6e6554:0x928974,0,.255)
  }
  box(u,y+3.056,1.043,2.371,.119,.056,0x393128)
  for(const s of sides)box(u+s*1.144,y+3.202,.493,.054,.058,1.203,iron,0,.248)
}
function fittings(w,f,u,y){
  const {box}=f,x=u-1.227
  panel(f,x,y+2.056,.083,.332,.237,0x543820,close([356,1176,405,1177,405,1211,354,1210]))
  panel(f,x,y+1.783,.083,.204,.169,0x242421,close([369,1224,391,1223,390,1246,368,1244]))
  box(x,y+.864,.107,.214,.379,.198,0x96231b)
  box(x,y+1.048,.145,.239,.068,.246,0xaf3022)
  box(x,y+1.014,.199,.145,.024,.018,0x3e201c)
  // Tapered black carriage lamp over the tiny gold-edged nameplate.
  f.column(x,y+2.367,.31,.081,.069,.201,0xe9d5a4,6)
  f.column(x,y+2.501,.31,.023,.134,.071,ink,6)
  f.column(x,y+2.222,.31,.104,.033,.084,ink,6)
  for(const s of sides)box(x+s*.078,y+2.362,.323,.014,.216,.02,ink)
  wire(f,[[x,y+2.551,.023],[x,y+2.616,.167],[x,y+2.637,.303],[x,y+2.523,.306]],.025,ink)
  casework(w,f,u+1.56,y+1.364,.576,1.032,.14,oblique([690,1104,753,1109,765,1261,692,1245]))
  box(u+1.56,y+2.439,.178,.724,.057,.287,ink)
  box(u+1.56,y+1.095,.176,.665,.156,.204,0x934e30)
  for(const k of sides)box(u+1.56+k*.239,y+.978,.164,.024,.168,.114,iron,0,-.372)
  panel(f,u+1.58,y+3.242,.079,.355,.218,0xb4a58c,oblique([704,936,737,931,741,960,703,963]))
}

export function ardnael(w,f,top){
  // The parent block cuts a 1.976 × 1.789 m opening at this point. All
  // cabinet backs and stairs are inside it. The original threshold remains.
  const u=f.L-2.032,y=f.grade(u)
  for(const v of [y+3.381,y+3.506])f.box(f.L-.51,v,.072,1.031,.114,.287,pale)
  workshop(w,f,u,y)
  fittings(w,f,u,y)
  const x=u-2.012
  display(w,f,x,f.grade(x)+.079)
  board(w,f,u-1.107)
  blade(w,f,u-3.078,y+2.926)
  gallery(w,f,u-.106,y+3.847,false)
  gallery(w,f,u-.106,y+7.821,true)
  // Narrow scar where the dressed corner stone steps out of the old wall.
  f.box(f.L-.143,(top+y+3.411)*.5,.069,.284,top-y-3.411,.184,stone)
}
