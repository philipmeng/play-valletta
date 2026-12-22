import * as T from 'three'
import {annaFrame,annaWire as wire,annaPipe as pipe} from './annaStreet.js'
import {glass,surface} from './storefront.js'
import {shopText,trim,consoleBracket} from './melitaShops.js'
import {arc} from './merchantsStone.js'

// Looking uphill from Strait. The short first two plots are in the same
// plane but the five mapped entrance nodes have quite different setbacks.
// At 137 and 139 the shell also opens behind the grille and the Juliet.
const corner=1245618288,court=540662452,shops=1245618284
const openings={
  [corner]:[[6.52,1.765,.841,6.132],[13.85,1.514,1.019,3.647]],
  [court]:[[4.98,1.532,1.012,6.466],[11.39,1.573,.862,3.118]],
  [shops]:[[2.62,1.61,.931,3.191],[6.54,2.322,2.208,3.233]]
}
export const museumMelitaCuts=(id,e)=>e===0?openings[id]:undefined
export const museumMelitaRoof=id=>id===corner?6.46:id===shops?17.38:undefined

const S=[-1,1],stone='stone',ivory='light',charcoal=0x242521,umber=0x52463c,iron=0x28282a,
  cream=0xe6dfcb,putty=0xbaa891,pearl=0xe5e3d9,verdigris=0x9faa96,sage=0x7f8e7f,
  ink=0x1c2324,black=0x19191b,deep=0x243d38,gilt=0xb38e51,slate=0x737771
// Glazing on the neighbouring museum and the adjoining priory, sampled
// per light. The rails, transoms and box returns are separate joinery.
const angle=q=>['prv-angle',1920,1280,q]
const lights=[
  angle([671,719,691,715,689,766,670,776]),
  angle([684,776,701,770,700,810,684,815]),
  ['sw-priory',354,475,[97,153,135,177,135,299,96,293]],
  ['sw-priory-west',398,534,[310,135,355,113,357,254,316,264]]
]
function plaque(f,x,y,n,depth=.064){
  f.bar(x,y,depth,.207,.125,.043,pearl)
  shopText(f,x,y,depth+.024,.158,.102,String(n),'#25354a')
}
function grille(f,x,y,d,b,h,n,m){
  trim(f,x,y+h/2,d,b,h,.034,iron)
  for(let i=1;i<n;i++)f.bar(x+b*(i/n-.5),y+h/2,d,b/n*.104,h,.03,iron)
  for(let i=1;i<m;i++)f.bar(x,y+i*h/m,d+.014,b,.024,.03,iron)
}
function threshold(f,x,y,b,d){
  // The uphill half of the step disappears into the pitched pavement.
  const rise=Math.max(.093,f.grade(x+b/2)-y+.036)
  f.box(x,y+rise/2-.14,-d/2+.029,b+.016,rise+.28,d+.074,ivory)
  f.bar(x,y+rise+.017,-d*.55,b-.048,.035,d*.86,0x877c6f)
  return rise
}
function doors(f,x,y,b,d,h,paint,edge){
  const a=threshold(f,x,y,b,d),z=-d+.111,H=h-a
  f.bar(x,y+a+H/2,z-.057,b,H,.099,paint)
  trim(f,x,y+a+H/2,z+.008,b-.052,H-.07,.072,edge)
  for(const s of S){
    const u=x+s*b*.24
    for(const [v,m]of [[.182,.244],[.563,.397],[.875,.124]]){
      f.bar(u,y+a+v*H,z+.006,b*.385,m*H,.046,edge)
      trim(f,u,y+a+v*H,z+.026,b*.352,m*H-.047,.033,paint)
    }
    f.bar(u,y+a+H*.39,z+.019,.31,.045,.052,edge)
    f.ball(x+s*.104,y+1.117,z+.081,.041,.041,.04,gilt,7)
  }
  f.bar(x,y+a+H/2,z+.047,.049,H,.036,paint)
}
function gridWindow(f,x,y,b,h,z,colour,bars=2){
  f.bar(x,y+h/2,z-.048,b,h,.082,charcoal)
  surface(f,lights[Math.abs(Math.round(x+y))%4],x,y,z,b,h)
  trim(f,x,y+h/2,z+.022,b,h,.064,colour)
  f.bar(x,y+h/2,z+.04,.057,h,.068,colour)
  for(let j=1;j<=bars;j++)f.bar(x,y+h*j/(bars+1),z+.024,b,.041,.045,colour)
}
function cill(f,x,y,b){
  f.box(x,y-.057,.094,b+.232,.116,.257,ivory)
  f.box(x,y-.159,.059,b+.126,.093,.181,stone)
}
function louvres(f,x,y,b,h,open,c){
  gridWindow(f,x,y,b,h,.086,putty,3)
  for(const s of S){
    const u=x+s*b*(open?.737:.247),v=y+h/2,B=b*.484
    f.bar(u,v,.149,B,h,.056,open?sage:umber)
    trim(f,u,v,.183,B,h,.066,c)
    f.bar(u,v,.199,B,.081,.056,c)
    const n=Math.floor(h/.091)
    for(let i=0;i<n;i++)f.bar(u,y+(i+.5)*h/n,.19,B-.058,.043,.071,c,0,.442)
    for(const t of [.12,.89])f.bar(x+s*(b/2-.012),y+h*t,.211,.036,.102,.042,iron)
    f.box(x+s*(b/2+.102),v,.027,.129,h+.286,.136,ivory)
  }
  cill(f,x,y,b)
  f.box(x,y+h+.117,.046,b+.351,.217,.187,stone)
  if(h>3.1)f.box(x,y+h+.286,.096,b+.505,.113,.292,ivory)
}
function gallery(f,x,y,b,h,d,n,paint,bead,shelf=false){
  const apron=h*.289,transom=h*.746,w=b/n
  f.box(x,y-.096,d*.51,b+.165,.193,d+.147,ivory)
  if(shelf)for(const [q,v,ext]of [[.232,.114,.086],[.371,.171,.027],[.49,.066,-.074]])
    f.box(x,y-q,d*.501,b+ext,v,d+ext,stone)
  f.bar(x,y+apron*.5,d*.5,b,apron,d,paint)
  for(const t of [-1,0,1]){
    const u=x+t*b*.369,B=b*(t?.198:.469)
    trim(f,u,y+apron*.5,d+.028,B,apron*.689,.05,bead)
    trim(f,u,y+apron*.5,d+.05,B-.125,apron*.689-.13,.039,paint)
    f.bar(u,y+apron*.5,d+.028,B-.174,apron*.689-.193,.038,bead)
  }
  for(let i=0;i<n;i++){
    const u=x-b/2+w*(i+.5)
    for(const [lo,hi] of [[apron,transom],[transom,h]]){
      f.bar(u,y+(lo+hi)/2,d-.099,w,hi-lo,.071,0x3c3c36)
      surface(f,lights[(i+(lo===apron?0:2))%4],u,y+lo,d-.057,w,hi-lo)
    }
  }
  glass(f.w,f,x,y+apron,d-.023,b-.085,h-apron)
  for(let i=0;i<=n;i++)
    f.bar(x-b/2+i*w,y+(apron+h)/2,d+.008,.067,h-apron,.091,paint)
  for(const [v,t,r,c]of [[.037,.086,.072,paint],[apron,.092,.104,bead],
    [apron+.074,.055,.06,paint],[transom,.069,.047,paint],[h,.105,.073,bead],
    [h+.083,.083,.149,paint],[h+.156,.064,.197,bead]])
    f.bar(x,y+v,d*.5,b+r,t,d+r,c)
  for(const s of S){
    const u=x+s*(b*.5-.022)
    f.bar(u,y+h*.5,d*.5,.054,h,d,paint)
    f.bar(u+s*.035,y+(apron+h)/2,d*.5,.034,h-apron,d-.141,0x656662)
    for(const t of [.1,.86])f.bar(u+s*.041,y+1.02*h/2,d*t,.076,h,.067,bead)
    for(const t of [transom,apron,apron*.236,apron*.738])
      f.bar(u+s*.046,y+t,d*.48,.083,.068,d-.091,paint)
  }
}
function head(f,x,y,b,r,d,pointed){
  const path=new T.Shape()
  path.moveTo(-b/2,0);path.lineTo(-b/2,r);path.lineTo(b/2,r);path.lineTo(b/2,0)
  if(pointed){
    path.quadraticCurveTo(b*.428,r*.56,0,r)
    path.quadraticCurveTo(-b*.428,r*.56,-b/2,0)
  }else for(let j=0;j<=20;j++)path.lineTo(b*.5*Math.cos(j*Math.PI/20),r*Math.sin(j*Math.PI/20))
  path.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(path,{depth:d+.041,bevelEnabled:false}),stone)
  if(!pointed){
    arc(f,x,y,.048,b,r,.131,.161,slate)
    return
  }
  for(const s of S){
    const curve=new T.QuadraticBezierCurve3(new T.Vector3(x,y+r+.045,.071),
      new T.Vector3(x+s*(b*.428+.042),y+r*.56,.071),new T.Vector3(x+s*(b/2+.058),y,.071))
    f.solid(0,0,0,new T.TubeGeometry(curve,12,.082,7,false),ivory)
  }
}

// VAL 779–783. The corner gallery rests on a plain slab, the next dark
// gallery on two deep stepped consoles placed OUTSIDE the arched reveal.
function strait(f,top){
  const [[x,b,d,h],[u,B,D,H]]=openings[corner],y=f.grade(x),a=f.grade(u)
  const seam=12.042,belt=y+7.39
  doors(f,x,y,b,d,3.159,ink,0x303536)
  for(const s of S)f.box(x+s*(b/2+.129),y+2.18,.085,.26,4.459,.212,slate)
  for(const [v,t]of [[3.235,.226],[4.312,.263]])f.box(x,y+v,.084,b+.523,t,.215,slate)
  f.box(x,y+4.339,-d/2,b,.366,d,stone)
  for(const s of S)f.box(x+s*(b/2-.109),y+5.314,-d/2,.218,h-4.5,d+.047,ivory)
  for(const [Y,w,k]of [[3.346,b,.838],[4.527,b-.436,1.61]]){
    f.bar(x,y+Y+k/2,-d+.073,w,k,.082,ink)
    grille(f,x,y+Y,-.163,w,k,8,k<1?4:8)
  }
  plaque(f,x+b/2+.148,y+1.919,137,.208)
  for(const [v,open]of [[2.76,false],[10.233,true]]){
    louvres(f,v,y+2.516,1.479,2.925,open,open?verdigris:0xa4a69a)
    louvres(f,v,belt+.866,1.709,3.908,open,open?cream:0xbebcac)
  }
  for(const [v,t,k]of [[belt-.158,.112,.129],[top-.773,.207,.166],[top-.313,.371,.13],[top-.062,.123,.253]])
    f.box(seam/2,v,k*.48,seam,t,k+.03,stone)
  gallery(f,x,belt+.29,3.239,3.054,1.045,4,0xb7aa9b,0xe5dacc)
  f.box(x,belt+3.96,.075,2.08,1.12,.171,stone)
  f.box(x,belt+4.642,.109,2.415,.226,.303,ivory)
  for(let i=0;i<19;i++)f.bar(x+(i-9)*.181,belt+3.532,.58,.054,.049,1.32,slate)
  pipe(f,seam,f.grade(seam)+.02,top-f.grade(seam)-.12,0x5d3e32)
  const round=H-.794
  doors(f,u,a,B,D,round,black,ink)
  f.bar(u,a+H-.403,-D+.104,B,.822,.077,ink)
  head(f,u,a+round,B,.794,D-.097,false)
  for(const s of S)f.box(u+s*(B/2+.067),a+round*.5,.062,.129,round+.057,.171,slate)
  plaque(f,u-.997,a+1.934,138)
  const first=a+4.841,upper=a+10.039
  for(const s of S){
    const p=u+s*1.013
    consoleBracket(f,p,first-.195,1.061,.381,1.252)
    for(const [v,w,t,k]of [[1.326,.516,.106,.29],[1.443,.383,.133,.252],[1.56,.325,.092,.213]])
      f.box(p,first-v,k/2,w,t,k+.052,ivory)
  }
  gallery(f,u,first,3.048,3.157,1.124,5,ink,0x303837)
  gallery(f,u,upper,2.106,3.065,.82,3,0x273533,0x3f4840,true)
  const flag=new T.Vector3(-.167,1.823,1.811)
  wire(f,[[u+1.288,a+3.697,.121],[u+1.288+flag.x,a+3.697+flag.y,.121+flag.z]],.023,cream)
  f.bar(u-.943,a+3.751,.18,.2,.181,.092,pearl)
  f.bar(u-.943,a+3.752,.23,.119,.07,.026,0x993c2b)
  // The upper wall of 138 is rendered. Ease it out from the old stone
  // corner at the pipe, ending at the first tall bay of the court.
  const low=first-.205
  f.box((seam+f.L)/2,(low+top)/2,.011,f.L-seam,top-low,.045,0xd9c7a7)
  f.box((seam+f.L)/2,top-.083,.072,f.L-seam,.193,.186,ivory)
  const signY=f.grade(.537)+2.862
  for(const [r,z,c]of [[.329,.165,cream],[.306,.176,0xb62e31]])
    f.solid(.537,signY,z,new T.CircleGeometry(r,24),c)
  f.bar(.537,signY,.183,.545,.096,.012,pearl)
  f.bar(1.627,signY-.087,.084,.591,.569,.091,0x4c4940)
  f.bar(1.627,signY-.087,.143,.026,.442,.04,slate)
  wire(f,[[.016,y+6.013,.138],[1.172,y+6.217,.162],[1.325,belt-.078,.162],[6.08,belt-.023,.132],[11.962,belt+.007,.133]],.022,umber)
}

// The rough face of the courtyard has three different sorts of opening.
// Leave the limestone visible inside the blind niches beside the lantern.
function rimmed(f,x,y,b,h,blind=false){
  if(blind)f.box(x,y+h*.5,.019,b,h,.067,stone)
  else gridWindow(f,x,y,b,h,.069,0x726a5e,h>2?3:1)
  for(const s of S){
    f.box(x+s*(b*.5+.078),y+h*.5,.088,.156,h+.254,.222,ivory)
    f.box(x+s*(b*.5+.142),y+h*.5,.167,.063,h+.326,.117,stone)
    f.box(x,y+(s+1)*h*.5+s*.074,.092,b+.306,.143,.209,ivory)
    f.box(x,y+(s+1)*h*.5+s*.152,.138,b+.369,.041,.142,stone)
  }
  cill(f,x,y-.111,b+.18)
}
function lantern(f,x,y){
  f.bar(x,y-.157,.067,.078,.539,.136,iron)
  f.bar(x,y,1.017,.046,.042,2.084,iron)
  wire(f,[[x,y-.297,.07],[x,y-.036,.706],[x,y-.104,1.406],[x,y-.02,1.73]],.022,iron)
  for(const d of [.282,1.441])f.solid(x,y-.122,d,new T.TorusGeometry(.104,.017,5,13).rotateY(Math.PI/2),iron)
  f.column(x,y-.022,1.965,.085,.086,.116,iron,8)
  f.column(x,y-.163,1.965,.072,.399,.184,iron,4)
  f.column(x,y-.278,1.965,.408,.411,.049,iron,4)
  f.column(x,y-.562,1.965,.319,.206,.524,0xeee6d4,4)
  f.column(x,y-.869,1.965,.267,.1,.122,iron,4)
  f.ball(x,y-.951,1.965,.064,.065,.064,iron)
  for(const s of S){
    f.bar(x+s*.278,y-.56,1.965,.043,.561,.041,iron,-s*.21)
    f.bar(x,y-.56,1.965+s*.278,.043,.561,.041,iron,0,s*.21)
  }
}
function courtyard(f,top){
  const [[x,b,d,h],[u,B,D,H]]=openings[court],y=f.grade(x),a=f.grade(u),sill=y+3.63
  doors(f,x,y,b,d,2.593,ink,0x31382f)
  f.bar(x,y+2.916,-d+.063,b,.661,.046,black)
  head(f,x,y+2.575,b,.659,d-.099,true)
  f.box(x,y+3.429,-d/2,b,.396,d,stone)
  for(const s of S){
    f.box(x+s*(b/2+.095),y+1.225,.051,.187,2.705,.166,ivory)
    f.box(x+s*(b/2-.067),sill+1.42,-d/2,.133,h-3.63,d+.026,ivory)
  }
  plaque(f,x-.992,y+1.931,139)
  gridWindow(f,x,sill+.03,b-.27,2.777,-.439,deep,3)
  // A shallow wrought-iron balcony, supported by bent metal straps.
  const depth=t=>.459+.153*Math.sin(Math.PI*t),w=1.609
  f.box(x,sill-.065,.247,w+.07,.139,.581,ivory)
  for(let i=0;i<=12;i++){
    const t=i/12,q=x+w*(t-.5)
    f.bar(q,sill+.506,depth(t),.024,1.025,.027,iron)
    if(i%2===0)f.bar(q,sill+.527,depth(t),.024,.277,.039,iron,.12)
    if(i===12)continue
    const z=depth((i+.5)/12)
    f.bar(q+w/24,sill-.073,z/2,w/12+.003,.065,z,iron)
    if(i%2)f.solid(q+w/24,sill+.868,z,new T.TorusGeometry(.058,.012,5,10),iron)
  }
  for(const level of [.04,.963,1.02]){
    wire(f,[[x-w/2,sill+level,.459],[x,sill+level,.612],[x+w/2,sill+level,.459]],level===1.02?.028:.018,iron)
    for(const s of S)f.bar(x+s*w/2,sill+level,.235,.038,.041,.47,iron)
  }
  for(const s of S){
    for(let i=0;i<3;i++)f.bar(x+s*w/2,sill+.499,.096+i*.129,.024,1,.026,iron)
    wire(f,[[x+s*.561,sill-.637,.019],[x+s*.561,sill-.333,.218],[x+s*.561,sill-.179,.537]],.027,iron)
  }
  const high=y+7.562
  gallery(f,x+.274,high,3.427,3.149,.949,4,deep,0x476054)
  lantern(f,x-1.943,high-.367)
  pipe(f,2.264,f.grade(2.264),top-f.grade(2.264),0xb5a888)
  f.bar(3.016,y+5.483,.028,.548,.404,.088,0x443d36)
  for(let i=0;i<5;i++)f.bar(3.016,y+5.332+.072*i,.086,.52,.041,.036,slate)
  // The tall, deeply framed single light on the seam beside 138.
  rimmed(f,1.163,high+.445,1.206,3.244)
  rimmed(f,1.163,high+5.032,.74,1.071,true)
  rimmed(f,1.163,f.grade(1.163)+1.226,1.245,1.974)
  grille(f,1.163,f.grade(1.163)+1.242,.156,1.23,1.931,8,8)
  doors(f,u,a,B,D,H,ink,0x30302b)
  for(const s of S)f.box(u+s*(B/2+.093),a+H/2,.061,.189,H+.311,.187,stone)
  f.box(u,a+H+.151,.073,B+.382,.303,.189,stone)
  for(const s of S){
    f.bar(u+s*.243,a+1.948,-D+.209,.389,.219,.023,0x675e49)
    f.bar(u+s*.243,a+1.971,-D+.229,.281,.037,.021,cream)
  }
  plaque(f,u+.997,a+1.87,141)
  // The small blind square and the tall recessed panel above it are
  // offset towards the downhill jamb, not centred over the door.
  for(const [p,shut]of [[9.063,true],[12.737,false]]){
    rimmed(f,p,a+3.789,1.235,1.139,shut)
    rimmed(f,p,a+6.184,1.469,2.964,shut)
  }
  f.box(f.L/2,top-.165,.031,f.L,.286,.143,ivory)
  f.box(f.L/2,top-.019,.051,f.L,.076,.177,stone)
  wire(f,[[.03,high-.745,.126],[2.304,high-.888,.156],[5.64,high-.771,.135],
    [7.671,high-.824,.134],[10.833,high-.779,.135],[13.981,high-.637,.144]],.023,iron)
  for(const p of [7.441,7.642,10.612]){
    const Y=high-.95+Math.sin(p*3)*.356
    f.bar(p,Y,.091,.137,.27,.181,0xc2b8a2)
    f.bar(p,Y-.027,.197,.08,.056,.059,iron)
  }
}

function fan(f,x,y){
  f.bar(x,y,.326,.974,.743,.547,0xe0dfd6)
  f.bar(x,y,.61,.926,.694,.038,0xafaba2)
  f.solid(x-.098,y,.646,new T.CircleGeometry(.301,19),0x595c5c)
  for(let i=0;i<7;i++){
    const t=i*Math.PI/3.5
    f.bar(x-.098+.143*Math.cos(t),y+.143*Math.sin(t),.663,.23,.123,.027,0x858685,t+.396)
  }
  for(let i=-6;i<=6;i++)f.bar(x-.087,y+i*.047,.688,.694,.017,.021,pearl)
  for(let i=0;i<6;i++)f.bar(x-.411+i*.129,y,.692,.017,.625,.024,pearl)
  for(const s of S)f.bar(x+s*.304,y-.427,.31,.058,.072,.603,slate)
  f.bar(x+.367,y+.222,.649,.139,.049,.029,0x47536a)
}
function optician(f,x,y,b,d,h){
  const rise=threshold(f,x,y,b,d)
  f.box(x,y+h/2,-d+.042,b,h,.106,0x443c32)
  f.bar(x,y+h-.142,-d/2,b,.269,d,cream)
  for(const s of S){
    const p=x+s*(b/2+.162)
    f.bar(p,y+h/2,.19,.325,h+.198,.435,black)
    trim(f,p,y+1.933,.426,.194,2.051,.034,0x393537)
    f.bar(p,y+.427,.261,.394,.955,.366,ink)
    for(const [v,t] of [[.337,.094],[.886,.05],[.959,.068],[2.971,.077]])
      f.bar(p,y+v,.284,.402,t,.407,0x373436)
    f.bar(x+s*(b/2-.143),y+1.51,-d*.534,.264,2.838,d*.865,0x79644e)
    for(let i=0;i<6;i++){
      f.bar(x+s*(b/2-.226),y+.608+i*.341,-d*.53,.282,.042,d*.684,cream)
      for(let k=0;k<4;k++)f.bar(x+s*(b/2-.208),y+.691+i*.341,-d*(.276+k*.158),.227,.103,.207,(i+k)%2?0x463b33:0x302925)
    }
  }
  f.bar(x,y+rise+.35,.031,b-.04,.714,.093,0x37322b)
  f.bar(x,y+rise+.719,.034,b,.047,.109,slate)
  f.bar(x,y+1.535,-d+.222,b-.253,2.394,.122,0xbba680)
  for(let k=0;k<4;k++){
    const Y=y+.921+k*.422
    f.bar(x,Y,-d+.359,b-.122,.038,.269,0xe5dbbd)
    for(let j=-1;j<=1;j++){
      const u=x+j*.529
      for(const s of S)f.solid(u+s*.083,Y+.076,-d+.415,
        new T.TorusGeometry(.069,.01,4,10).scale(1,.804,1),j+k===1?gilt:iron)
      f.bar(u,Y+.092,-d+.412,.038,.021,.016,iron)
    }
  }
  glass(f.w,f,x,y+rise+.743,-.065,b-.072,h-rise-.848)
  // The black-and-gilt frontage immediately before St Francis, VAL 982.
  f.bar(x,y+h+.233,.205,b+.711,.704,.522,black)
  trim(f,x,y+h+.234,.479,b+.471,.53,.043,0x39373a)
  for(const [v,B,r,t,c]of [[-.109,.797,.587,.075,ink],[.533,.793,.615,.084,ink],
    [.648,.911,.688,.158,black],[.766,1.023,.735,.057,0x4f4c48]]){
    f.bar(x,y+h+v,r*.5,b+B,t,r+.019,c)
  }
  shopText(f,x-.514,y+h+.238,.512,.873,.375,'TUACO','#c6a159',null,'bold 1em Georgia')
  shopText(f,x+.456,y+h+.204,.512,.941,.258,'OPTICIANS','#c6a159',null,'1em Georgia')
  for(const s of S){
    const u=x+s*(b*.5-.135)
    f.bar(u,y+h+.426,.749,.034,.031,.527,iron)
    f.ball(u,y+h+.402,1.017,.071,.084,.132,iron,7)
    fan(f,x+s*.513,y+h+1.246)
    f.column(x+s*.61,y+h-.31,-.479,.067,.066,.069,0xffeaca,9)
  }
}
function uphill(f,top){
  const [[x,b,d,h],[u,B,D,H]]=openings[shops],y=f.grade(x),a=f.grade(u)
  threshold(f,x,y,b,d)
  f.bar(x,y+h/2,-d+.074,b,h,.136,0x737777)
  f.bar(x,y+h*.638,-d+.166,b-.28,1.494,.055,0xc9c6bc)
  trim(f,x,y+h*.5,-d+.175,b-.152,h-.146,.07,0x555650)
  glass(f.w,f,x,y+.167,-.146,b-.126,h-.294)
  for(const s of S)f.box(x+s*(b/2+.116),y+h/2,.05,.211,h+.176,.144,ivory)
  // A separate projecting contractor's board. The small lettering is
  // too oblique to identify the occupant from this photograph.
  const m=x-.44
  f.bar(m,y+h+.041,.594,.046,.046,1.214,iron)
  f.bar(m,y+h-.375,.691,.052,.548,.898,pearl)
  for(const s of S){
    f.bar(m+.032*s,y+h-.328,.687,.029,.116,.624,0x495980)
    f.bar(m+.032*s,y+h-.456,.687,.029,.045,.658,slate)
    f.bar(m+.032*s,y+h-.207,.687,.029,.031,.356,0x934132)
  }
  optician(f,u,a,B,D,H)
  const belt=a+5.594
  for(const p of [1.659,5.183,8.767]){
    rimmed(f,p,belt,1.537,3.101)
    f.box(p,belt-.216,.206,2.072,.161,.489,ivory)
  }
  rimmed(f,x-.639,y+3.627,1.139,.98,true)
  const change=belt+4.248
  f.box(f.L/2,(top+change)/2,.032,f.L,top-change,.078,ivory)
  for(let j=0;j<6;j++){
    const p=.989+j*1.97
    f.box(p,change+.575,.09,.948,.66,.06,'dark')
    f.bar(p,change+.576,.131,.877,.58,.032,0x5c4e3e)
    f.box(p,change+.933,.122,1.007,.083,.139,stone)
  }
  for(const p of [1.887,5.835,9.704]){
    gridWindow(f,p,change+2.15,1.398,3.038,.157,slate,2)
    for(const s of S)f.box(p+s*.806,change+3.673,.116,.191,3.338,.253,ivory)
    f.box(p,change+2.047,.167,1.946,.227,.352,ivory)
    f.box(p,change+5.283,.131,1.829,.195,.277,stone)
  }
  f.box(f.L*.5,top-.057,.088,f.L,.144,.268,ivory)
  wire(f,[[.03,belt-.588,.133],[3.02,belt-.781,.118],[7.711,belt-.738,.186],
    [9.088,belt-.574,.136],[10.104,belt+.154,.127],[f.L,belt+.317,.127]],.024,iron)
  wire(f,[[u+.94,a+H+1.266,.409],[u+1.331,a+H+1.113,.294],[8.102,belt-.737,.157]],.048,pearl)
}

export function museumMelita(w,face,id,e,top){
  if(!museumMelitaCuts(id,e))return false
  const f=annaFrame(w,face)
  if(id===corner)strait(f,top)
  else if(id===court)courtyard(f,top)
  else uphill(f,top)
  f.finish()
  return true
}
