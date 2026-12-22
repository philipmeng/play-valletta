import * as T from 'three'
import {annaFrame,annaWire,annaGrate,annaPipe,annaUnit} from './annaStreet.js'
import {arc} from './merchantsStone.js'
import {surface} from './storefront.js'

// Opposite the granaries the two long halls are the former St Elmo
// Examination Centre. The much taller return adjoins the school court.
const hall=261426835,wing=261426827
const pale='light',block='stone',old='dark',iron=0x312e2a,grille=0x484341
const cream=0xd2c6aa,grey=0x70726f,pine=0x21443d,oak=0x50362a
const sides=[-1,1]
const cuts=rows=>rows.map(([centre,width,depth,height])=>({centre,width,depth,height}))
const fronts={
  [hall]:[
    cuts([[5.398,1.746,.842,3.014]]),
    cuts([[18.017,1.262,.679,2.258],[39.757,1.462,.714,2.651]]),
    cuts([[5.352,1.66,.837,2.887]]),
    cuts([[9.41,1.38,.668,2.608],[27.079,1.914,.832,2.825],[44.602,1.341,.698,2.583]])
  ],
  [wing]:[
    undefined,
    cuts([[6.222,1.663,.737,2.845],[10.949,1.218,.568,2.464]]),
    cuts([[5.051,1.297,.681,2.622],[20.136,1.282,.558,2.597],[34.721,1.579,.676,2.566],[49.716,1.191,.493,2.489]]),
    cuts([[2.645,1.373,.693,2.439]]),
    cuts([[7.222,1.632,.736,2.725],[22.251,1.424,.601,2.567],[37.385,1.578,.699,2.63]])
  ]
}
export function elmoFlatsCuts(id,edge){return fronts[id]?.[edge]}
const high=-4.534,low=-12.753,lowerHall=-8.748,upperHall=-7.925
export function elmoFlatsRoofs(id,edge,bays){
  if(!elmoFlatsCuts(id,edge))return
  for(const b of bays){
    if(id===hall)b.roof=edge===0||edge===1&&b.centre<25||edge===3&&b.centre>28?lowerHall:upperHall
    else b.roof=edge===4||edge===1&&b.centre<8||edge===3&&b.centre>5?high:low
    b.seed=1
  }
}

// The only patch on the front of the stair comes from the actual worn
// cheek wall, in deep shade in the 2017 view. Retain the unmodified photo.
function textures(w){
  if(w.mats.elmoWall)return
  const stone=w.mats['ef-granaries'].clone()
  stone.name='St Elmo weathered limestone'
  // Let the warm local limestone show through the cool shaded patches.
  stone.color.setRGB(4.09,3.59,2.29)
  stone.transparent=true;stone.opacity=.396;stone.depthWrite=false
  w.mats.elmoWall=stone
  const board=document.createElement('canvas')
  board.width=640;board.height=218
  const c=board.getContext('2d')
  c.fillStyle='#eeeae0';c.fillRect(0,0,640,218)
  c.fillStyle='#252329';c.textAlign='center';c.font='bold 96px Arial'
  c.fillText('ST.ELMO',320,93,316);c.fillText('EXAMS CENTRE',320,191,583)
  for(const x of [13,627])for(const y of [13,205]){
    c.beginPath();c.arc(x,y,3.433,0,Math.PI*2);c.fill()
  }
  const map=new T.CanvasTexture(board);map.colorSpace=T.SRGBColorSpace
  w.mats.elmoSign=new T.MeshStandardMaterial({map,roughness:.806,name:'St Elmo Exams Centre enamel sign'})
}
const chalk=['ev-school',960,960,[412,93,494,146,493,209,412,160]]
const shadow=['ev-school',960,960,[356,289,400,315,400,368,356,346]]
const worn=q=>['elmoWall',3840,1645,q]
const base=worn([234,935,507,648,502,1141,232,1402])
const flank=worn([517,672,562,702,568,1084,518,1139])
const jamb=worn([59,65,119,118,121,358,60,319])
const soot=worn([353,195,393,249,391,339,347,288])
function patina(f,sample,x,y,b,h,down=false){
  const spot={solid:(u,v,d,g,m)=>{
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const s=p.getX(i)/b+.5,t=.5+(down?-1:1)*p.getY(i)/h
      p.setZ(i,.021*(.48-t*t-.371*Math.cos(s*13+t*8)-.411*Math.sin(t*19)-.733*(2*s-1)**4))
    }
    g.computeVertexNormals()
    f.solid(u,v,d,g,m)
  }}
  surface(spot,sample,x,y,.023,b,h)
}
function coping(f,x,y,b,d=.126){
  f.box(x,y-.171,d*.312,b,.238,d*.819,block)
  f.box(x,y-.038,d*.47,b+.007,.083,d,pale)
}
function scrolls(f,x,y,d,w,n,c=iron){
  const step=w/n
  for(let j=0;j<n;j++){
    const a=x+(j+.5-n/2)*step
    for(const sign of sides){
      const r=step*.219
      annaWire(f,[[a+sign*.004,y-.101,d],[a+sign*.003,y-.006,d],[a+sign*r,y+.037,d],
        [a+sign*1.744*r,y+.006,d],[a+sign*1.43*r,y-.022,d]],.009,c,6)
    }
  }
}
// Shallow segmental relieving arches have individual header stones and a
// deep grille in front of the timber. The smaller lights have flat heads.
function light(f,x,y,b,h,kind='iron',d=.025){
  const r=kind==='small'||kind==='plain'?0:Math.min(.134,b*.115),H=h-r
  const {box,bar}=f
  box(x,y+H*.5,d+.033,b+.042,H,.068,0x211f1c)
  if(r){
    f.solid(x,y+H,d+.058,new T.CircleGeometry(1,18,0,Math.PI).scale(b/2,r,1),0x24221e)
    arc(f,x,y+H,d+.083,b,r,.165,.155,block,12)
    for(let k=-2;k<=2;k++)box(x+k*.177*b,y+H+r*(.95-k*k*.073)+.078,d+.166,.01,.154,.014,0x837566,-k*.097)
  }else box(x,y+H+.103,d+.048,b+.341,.206,.142,block)
  for(const s of sides){
    box(x+s*(b+.151)*.5,y+H/2,d+.068,.165,H,.167,block)
    bar(x+s*(b-.043)*.5,y+H/2,d+.088,.037,H,.064,0x615441)
  }
  box(x,y-.063,d+.112,b+.272,.121,.251,pale)
  if(kind==='small'){
    for(let j=-1;j<=1;j++)bar(x+j*.256*b,y+H/2,d+.113,.027,H,.023,grille)
    return
  }
  if(kind==='shut'){
    for(let j=1;j<18;j++)bar(x,y+H*j/18,d+.099,b-.067,.097,.038,0x3b4843,0,.342)
    bar(x,y+H/2,d+.136,.06,H,.068,0x363f39)
    return
  }
  const c=kind==='sign'?cream:0x817c6b
  for(const s of sides){
    const a=x+s*b*.239
    surface(f,kind==='sign'?chalk:shadow,a,y+.047,d+.074,b*.453,H-.081)
    for(const frac of [.367,.713])bar(a,y+frac*H,d+.093,b*.463,.036,.026,c)
  }
  bar(x,y+H/2,d+.092,.068,H,.058,c)
  if(kind==='plain')return
  const n=kind==='sign'?8:Math.ceil(b/.176)
  for(let i=0;i<n;i++){
    const q=(i+.5)/n-.5,a=H+r*Math.sqrt(1-q*q*4)
    bar(x+b*q,y+a/2,d+.147,.021,a,.021,grille)
  }
  for(const y1 of [.255,.78])bar(x,y+H*y1,d+.142,b,.024,.024,iron)
  if(kind==='sign'){
    scrolls(f,x,y+H+.025,d+.151,b,n)
    scrolls(f,x,y+H-.178,d+.151,b,n)
    bar(x,y+h*.672,d+.183,b*.739,.399,.026,grey)
    f.solid(x,y+h*.672,d+.199,new T.PlaneGeometry(b*.737,.394),'elmoSign')
  }
}
function door(f,cut,c,arched=false){
  const {centre:x,width:b,depth:d,height:h}=cut
  const y=f.grade(x),z=-d+.068,top=y+h
  f.box(x,y+.058,-d*.472,b,.119,d+.122,'paving')
  f.box(x,y-.091,.051,b+.162,.382,.135,old)
  f.box(x,y+h*.5,z-.035,b,h,.071,0x1d1f1a)
  for(const s of sides){
    const u=x+s*b*.248
    f.bar(u,y+h*.478+.052,z+.023,b*.482,h*.918,.074,c)
    for(let i=-2;i<=2;i++)f.bar(u+i*b*.094,y+h*.485+.052,z+.064,.009,h*.892,.013,0x1e2522)
    for(const k of [.172,.824])f.bar(u,y+h*k,z+.082,b*.469,.078,.026,c)
    f.box(x+s*(b*.5+.119),y+h*.5,.083,.228,h,.18,block)
    f.box(x+s*(b*.5+.128),y+.238,.132,.261,.492,.283,old)
  }
  f.bar(x+.096,y+1.232,z+.099,.063,.213,.034,iron)
  f.bar(x+.141,y+1.265,z+.136,.118,.028,.048,0x81807a)
  f.box(x,top+.127,.078,b+.511,.251,.201,pale)
  if(arched)arc(f,x,top+.177,.069,b+.163,.254,.185,.195,block,16)
  else for(const s of sides)f.bar(x+s*b*.311,top+.127,.183,.01,.239,.016,0x9a8972)
}
function lamp(f,x,y,d=0){
  f.box(x,y+.332,d+.062,.119,.425,.126,iron)
  annaWire(f,[[x,y+.509,d+.088],[x,y+.68,d+.257],[x,y+.637,d+.57],[x,y+.469,d+.636]],.021,iron,8)
  f.column(x,y+.391,d+.636,.035,.197,.159,iron,4)
  f.column(x,y+.124,d+.636,.175,.122,.365,0xe3d9c1,4)
  f.column(x,y-.093,d+.636,.135,.045,.092,iron,4)
  for(const s of sides){
    f.bar(x+s*.148,y+.125,d+.633,.026,.397,.027,iron,-s*.122)
    f.bar(x,y+.125,d+.636+s*.144,.027,.397,.023,iron,0,s*.122)
  }
}
function quoins(f,x,y,top){
  for(let i=0;i<(top-y-.327)/.314;i++){
    const b=i%2?.636:.39
    f.box(x?x-b*.5:b*.5,y+.154+i*.314,.045,b,.309,.113,i%4?block:pale)
  }
}
function wall(f,bays){
  for(let i=0;i<bays.length;){
    const start=i,y=bays[i].roof
    while(i<bays.length&&bays[i].roof===y)i++
    const a=f.L*start/bays.length,b=f.L*i/bays.length
    coping(f,(a+b)/2,y+.056,b-a,.151)
    f.box((a+b)/2,y+.142,-.127,b-a,.245,.368,block)
    f.box((a+b)/2,y+.297,-.127,b-a,.066,.428,pale)
  }
  for(const x of [0,f.L])quoins(f,x,f.grade(x)-.221,bays[x?bays.length-1:0].roof)
}
function merchants(f){
  // July 2026 NAPA announcement board. A single low door sits between
  // taller iron-barred windows. The bracket lamp is near the east corner.
  const y=f.grade(5.4)
  door(f,fronts[hall][0][0],0x393e38)
  for(const x of [2.429,8.376]){
    light(f,x,y+1.547,1.451,2.299)
    light(f,x,y+5.938,1.452,2.137,'plain')
  }
  lamp(f,9.906,y+4.55)
  f.box(5.49,y+4.786,.042,10.94,.078,.102,block)
  annaWire(f,[[1.327,y+4.809,.103],[7.422,y+4.683,.094],[9.955,y+4.804,.164]],.012,grille)
  f.box(7.965,y+.214,.243,.532,.532,.456,old)
  f.box(7.965,y+.479,.246,.58,.062,.517,block)
}
function stairGate(f,x,y,d,b){
  const c=0x5c6569
  for(let i=0;i<14;i++)f.bar(x+b*(i/13-.5),y+1.159,d,i===0||i===13?.033:.019,2.256,.026,c)
  for(const a of [.051,.471,1.11,1.861,2.286])f.bar(x,y+a,d,b,.036,.037,c)
  scrolls(f,x,y+2.219,d,b,7,c)
  scrolls(f,x,y+.406,d,b,7,c)
  f.bar(x+b*.379,y+1.164,d+.027,.141,.221,.028,iron)
}
function profile(f,points,d,depth,c){
  const shape=new T.Shape(points.map(([u,y])=>new T.Vector2(u,y)))
  f.solid(0,0,d,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}),c)
}
function stair(f){
  const y=f.grade(3.23),g=y+.119,rise=4.188,tread=.294,n=24,step=rise/n
  const start=2.867,end=start+tread*n,d=1.774,landing=12.7,runEnd=16.39
  const along=(a,b,h,d,thick,m)=>f.box((a+b)/2,h,d,b-a,.091,thick,m)
  f.box(1.9,g-.166,.876,2.27,.367,1.753,old)
  f.box(.616,y+.052,.823,.546,.188,1.738,'paving')
  // The gate is perpendicular to the main wall. Its short side rail
  // continues to the first sloping stone of the stair.
  const cross={...f,
    bar:(u,v,z,w,h,t,m)=>f.bar(.88+z,v,u,t,h,w,m),
    solid:(u,v,z,a,m)=>f.solid(.88+z,v,u,a.rotateY(-Math.PI/2),m)}
  stairGate(cross,.863,g,0,1.617)
  stairGate(f,1.895,g,1.684,1.974)
  for(let i=0;i<n;i++){
    const x=start+tread*(i+.5),h=(i+1)*step
    f.box(x,g+h*.5-.142,.857,tread+.002,h+.271,1.654,old)
    f.box(x-.012,g+h-.041,.856,tread+.031,.082,1.637,pale)
  }
  const top=g+rise
  f.box((end+runEnd)/2,(y+top)/2-.08,.835,runEnd-end,top-y+.16,1.655,block)
  along(end,runEnd,top-.037,.846,1.668,'paving')
  const first=g+1.077,lip=top+1.077
  profile(f,[[start,y-.345],[start,first],[end,lip],[landing,lip],[landing,top+.299],
    [runEnd,top+.299],[runEnd,y-.345]],1.493,.27,old)
  const lx=end-start,theta=Math.atan2(rise,lx)
  f.box((start+end)/2,(first+lip)/2,1.631,Math.hypot(lx,rise)+.084,.141,.336,old,theta)
  along(end,landing,lip,1.63,.362,old)
  along(landing,runEnd,top+.308,1.63,.35,old)
  // Taper the masonry patch to the incline of the stair wall.
  const cheek={solid:(u,h,z,geo,mat)=>{
    const p=geo.attributes.position
    for(let i=0;i<p.count;i++){
      // surface() has replaced the UVs with survey coordinates. Keep
      // the original plane coordinates for the triangular stone return.
      const s=p.getX(i)/(lx-.026)+.5,t=p.getY(i)+.5
      p.setY(i,t*(first-y-.094+s*rise)-.5)
    }
    geo.computeVertexNormals()
    f.solid(u,h,z,geo,mat)
  }}
  surface(cheek,base,(end+start)/2,y+.028,d+.006,lx-.026,1)
  surface(f,flank,(end+landing)/2,y+.023,d+.004,landing-end-.061,4.955)
  // Patch ends at the underside of the inclined coping.
  f.bar((start+end)/2,(first+lip)/2-.133,.157,Math.hypot(lx,rise),.051,.059,grey,theta)
  for(let j=0;j<=4;j++)f.bar(start+j*lx/4,first+rise*j/4-.162,.103,.045,.071,.188,iron)
  f.w.fence(...f.at(.383,.897),...f.at(34.67,.897),1.778)
  // The long raised walk joins the second hall. The service openings
  // underneath follow the actual shell cuts. The narrow end is solid.
  const a=runEnd,b=34.67
  f.box((a+b)/2,top-.195,.872,b-a,.396,1.721,old)
  f.box((a+b)/2,top+.197,1.549,b-a,.43,.326,block)
  along(a,b,top+.418,1.558,.407,pale)
  let last=a
  const service=fronts[hall][1][0]
  for(const [left,right]of [[service.centre-service.width/2,service.centre+service.width/2],[b,b]]){
    const v=(left+last)*.5
    if(left>last)f.box(v,(top+y)/2-.287,.832,left-last,top-y+.176,1.661,old)
    last=right
  }
  f.box(service.centre,top-.886,.836,service.width+.005,1.621,1.671,block)
  f.box(service.centre,y+.029,.772,service.width+.005,.077,1.632,'paving')
  for(const x of [21.18,25.415,29.519,32.546]){
    f.box(x,y+2.228,1.664,.496,.712,.112,0x4a473e)
    for(const j of [-1,0,1])f.bar(x+j*.126,y+2.224,1.738,.024,.698,.027,iron)
  }
  // End doors above the stair are behind the locked gate.
  for(const x of [10.832,31.702]){
    f.box(x,top+1.408,.057,1.516,2.829,.099,0x161d1a)
    for(let j=0;j<8;j++)f.bar(x+(j-3.5)*.171,top+1.324,.117,.167,2.619,.082,pine)
    for(const s of sides)f.box(x+s*.797,top+1.405,.099,.166,2.819,.245,block)
    arc(f,x,top+2.718,.123,1.468,.162,.184,.255,pale)
    f.box(x,top+2.987,.137,1.854,.087,.284,old)
  }
}
function granaries(f){
  const y=f.grade(3.23)
  stair(f)
  // The dated views show the exam sign fixed over the first grille,
  // a louvred opening further up and the upper door at the landing.
  light(f,2.518,y+5.247,1.587,1.759,'sign')
  light(f,6.552,y+5.51,1.373,1.622,'shut')
  for(const x of [15.604,20.081,24.604,28.538,36.496,41.189,45.778,50.351]){
    light(f,x,y+(x<25?5.494:5.914),1.36,1.784,x===20.081||x===41.189?'shut':'iron')
  }
  for(const x of [36.325,43.018,47.638,51.843])light(f,x,y+1.25,1.218,1.997)
  for(let j=0;j<12;j++){
    const x=2.398+4.401*j
    if(j!==2&&j!==7)light(f,x,y+(x<25?8.571:9.047),.673,.437,'small')
  }
  // A projecting wall on the Merchants end, just behind the iron gate.
  profile(f,[[.045,y-.16],[.046,y+4.912],[.61,y+4.912],[.61,y-.16]],.022,.178,block)
  f.box(.36,y+4.904,.128,.738,.112,.335,pale)
  surface(f,jamb,.365,y+.082,.206,.46,4.656)
  for(const x of [11.979,26.488,48.136]){
    f.box(x,y+6.973,.141,.126,.521,.265,iron)
    annaWire(f,[[x,y+7.066,.114],[x,y+7.16,1.009],[x,y+7.107,1.747]],.03,iron)
    f.ball(x,y+7.067,1.824,.146,.08,.36,grey)
    f.ball(x,y+6.996,1.824,.124,.048,.276,cream)
  }
  // Damp at the foot of the outer masonry fades over individual courses.
  // Keep the plaster patch on the corner pier within its shaped return.
  for(const [x,v,b,h]of [[1.207,.066,1.426,2.665],[14.686,4.41,.737,1.328],[38.074,.07,.732,1.213],[49.224,.038,1.137,1.595]]){
    patina(f,jamb,x,y+v,b,h)
  }
  // Boards and vents lie outside the openings. The outermost sill of
  // the upper entrance can be seen over the parapet on the approach.
  light(f,35.226,y+3.748,.758,.532,'small')
  f.box(37.866,y+1.067,.127,.346,.479,.198,0x77776b)
  annaPipe(f,52.862,y,10.353,0x887655)
  annaWire(f,[[.28,y+8.047,.105],[12.114,y+7.948,.143],[25.398,y+8.093,.129],[38.139,y+7.737,.095],[53.523,y+8.024,.127]],.017,0x54473a,21)
}
function square(f){
  const y=f.grade(5.4)
  for(const x of [2.122,8.841]){
    light(f,x,y+1.246,1.287,1.993)
    light(f,x,y+6.022,1.514,2.108,'shut')
  }
  for(const x of [2.166,5.323,8.968])light(f,x,y+9.231,.636,.376,'small')
  light(f,5.35,y+3.53,.956,.648,'small')
  f.box(5.352,y+3.236,.163,2.218,.108,.357,pale)
  f.box(3.893,y+1.346,.087,.161,.249,.093,grille)
  annaWire(f,[[.165,y+8.025,.11],[4.187,y+7.907,.117],[9.406,y+8.498,.109]],.015,iron)
}
function back(f){
  const y=f.grade(12.771)
  for(let j=0;j<12;j++){
    const x=2.013+j*4.503
    light(f,x,y+(j<6?5.968:5.501),1.234,1.815,j%3===1?'shut':'iron')
    if(j!==2&&j!==5&&j!==6&&j!==9)light(f,x,y+1.381,1.138,1.816,j%3?'iron':'shut')
  }
  for(const x of [4.071,22.161,39.966,48.997]){
    const floor=f.grade(x)
    annaPipe(f,x,floor,9.387,0x927860)
    f.box(x+.198,floor+2.573,.116,.23,.361,.163,0xc0b8a1)
  }
  for(const x of [9.41,27.079,44.602])light(f,x,y+3.349,.88,.669,'small')
  annaWire(f,[[.417,y+4.257,.094],[14.565,y+3.951,.171],[27.323,y+4.382,.142],[40.131,y+3.884,.183],[53.039,y+4.215,.098]],.018,iron,24)
}
// Only the western strip of 261426827 reaches the 38 m DSM terrace.
// The polygon overlaps the backing inside all three upper wall skins.
function upperMass(w){
  const ring=[[965.021,97.486],[972.987,96.706],[971.274,40.054],[962.867,39.61],[965.273,85.189]]
  const path=new T.Shape(ring.map(([x,z])=>new T.Vector2(x-963,40-z)))
  w.mesh(new T.ExtrudeGeometry(path,{depth:high-low+.019,bevelEnabled:false}).rotateX(-Math.PI/2),block,963,low-.061,40)
}
function merchantsReturn(f){
  const y=f.grade(6.218)
  // The very narrow stairwell and the adjacent green service door at
  // the school are modelled on the preceding lot in evans.js.
  light(f,2.184,y+1.742,.625,1.092,'small')
  light(f,3.907,y+1.742,.631,1.092,'small')
  arc(f,3.194,y+2.113,.079,4.609,1.682,.221,.191,old,22)
  for(const x of [.781,5.589])f.box(x,y+1.069,.082,.235,2.203,.184,old)
  for(const x of [1.473,7.17]){
    light(f,x,y+10.973,.345,.499,'small')
    f.box(x,y+12.445,.132,.377,.152,.281,old)
  }
  for(const x of [1.105,3.477,7.261]){
    patina(f,x===1.105?soot:jamb,x,y+9.786,x===1.105?.773:.413,1.078,true)
  }
  f.box(6.211,y+3.976,.105,1.744,.119,.268,block)
  annaGrate(f,9.042,y+2.853,.713,.654)
  f.box(12.07,y+1.358,.105,.347,.591,.147,0x929386)
  f.box(12.074,y+1.319,.189,.272,.034,.043,iron)
  annaWire(f,[[.147,y+4.156,.14],[3.142,y+3.976,.148],[8.738,y+4.086,.144],[12.608,y+3.919,.224]],.018,iron,17)
}
function lane(f){
  const y=f.grade(29.53)
  for(const x of [2.716,8.849,12.978,16.155,23.659,29.881,37.881,43.215,52.842]){
    if(x===29.881||x===43.215)annaGrate(f,x,y+1.291,1.451,1.34,1)
    else light(f,x,y+1.476,1.076,1.143,'small')
  }
  for(const x of [3.634,18.289,27.439,39.153,46.067,54.641]){
    annaPipe(f,x,f.grade(x),5.452,0x8a7154)
  }
  for(const x of [13.11,36.481,40.201,52.897])annaUnit(f,x,y+3.607,.273)
  for(const [a,b]of [[.329,19.553],[19.553,37.685],[37.685,56.435]]){
    annaWire(f,[[a,y+4.111,.161],[(a+b)/2,y+3.626,.173],[b,y+4.146,.193]],.023,grille,13)
  }
  for(const x of [8.467,27.713,49.803])lamp(f,x,y+3.695)
}
function court(f){
  // This long face looks into the school court. Its ground-floor
  // treatment is intentionally quieter than the front by the granaries.
  const y=f.grade(19.53)
  for(let j=0;j<12;j++){
    const x=1.851+j*3.809
    for(let k=0;k<3;k++){
      if(!k&&[1,2,5,6,9].includes(j))continue
      light(f,x,y+1.317+k*4.087,1.426,2.183,k?'plain':'iron')
    }
  }
  for(const x of [3.946,15.273,30.36,41.992])annaPipe(f,x,f.grade(x),13.685)
  for(const h of [4.334,8.482,12.595])f.box(f.L*.5,y+h,.077,f.L,.087,.155,pale)
}
export function elmoFlats(w,face,id,edge,bays,piece){
  const openings=elmoFlatsCuts(id,edge)
  if(!openings)return false
  textures(w)
  const f=annaFrame(w,face)
  wall(f,bays)
  for(const [i,cut]of openings.entries())door(f,cut,id===hall&&edge===0?pine:i%2?oak:0x474c43,id===wing&&edge===2)
  if(id===hall){
    if(edge===0)merchants(f)
    if(edge===1)granaries(f)
    if(edge===2)square(f)
    if(edge===3)back(f)
  }else{
    if(edge===1){upperMass(w);merchantsReturn(f)}
    if(edge===2)lane(f)
    if(edge===3){
      // The neighbouring St Elmo Square wall conceals the rest of the end.
      annaGrate(f,4.237,f.grade(4.237)+1.516,.632,.633)
      coping(f,2.651,f.grade(2.651)+3.036,1.918,.309)
    }
    if(edge===4)court(f)
  }
  f.finish()
  return true
}
