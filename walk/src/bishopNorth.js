import * as T from 'three'
import {surface} from './storefront.js'

// Archbishop Street, Old Bakery to Old Mint. Facing the west wall U runs
// downhill. On the wall with the small faceted oriel U runs uphill.
const west=540662217,east=1447162842
const stone='stone',ash='light',old='dark',iron=0x2d302d,ink=0x202628,brass=0xb48e55
const burgundy=0x713331,cedar=0x554237,pine=0x154338,bottle=0x244d40,lead=0x4b5955
const coal=0x263839,ivory=0xd8ccb0,white=0xdfdcd0,linen=0xbfb8a1,ochre=0xbf8b49
const pi=Math.PI,both=[-1,1]
const corner=a=>['bn-oriel',960,1285,a]
// Coordinates for the panels use the 1000px long-edge proof.
const timber=a=>['bn-panels',747,1000,a]
const faded=corner([185,926,208,922,207,956,184,957])
const orielGlass=corner([184,863,210,856,209,905,181,910])
const orielTop=corner([184,826,210,819,210,837,184,843])
const plate=corner([432,1027,471,1021,471,1055,432,1061])
const grating=corner([261,799,284,792,284,896,262,902])
const paint=corner([242,1177,296,1176,295,1277,242,1277])
const rose=timber([269,823,426,839,425,896,271,884])
const pinePanel=timber([520,847,623,855,625,896,520,888])
const chalk=timber([279,497,416,560,417,604,280,544])
const glints=[timber([315,449,327,455,327,501,315,496]),timber([313,731,332,735,331,791,312,787]),
  corner([694,521,716,531,716,576,693,570]),corner([665,778,686,785,686,849,665,844])]
const fields=rows=>rows.map(([centre,width,depth,height])=>({centre,width,depth,height}))
const left=fields([
  [7.47,1.73,.66,3.08],[12.69,1.34,.51,2.61],[16.14,1.43,.69,2.83],
  [19.01,1.31,.47,2.57],[22.62,1.93,.63,2.97],[27.43,1.32,.51,2.63],
  [30.61,1.55,.74,2.78],[34.81,1.26,.35,2.74],[39.37,2.16,.62,2.68],
  [43.18,1.21,.36,2.59],[47.15,1.51,.61,2.81]
])
const right=fields([
  [5.13,1.32,.49,2.82],[10.18,1.57,.53,2.81],[14.26,1.29,.68,2.64],
  [18.27,1.42,.39,2.68],[21.39,1.25,.46,2.71],[24.65,1.42,.53,2.62],
  [28.04,1.46,.68,2.83],[31.21,1.37,.43,2.74],[34.23,1.37,.52,2.77],
  [37.96,1.68,.68,2.84],[41.72,1.27,.31,2.62],[44.45,1.14,.36,2.47],[47.56,1.38,.62,2.85]
])
export function bishopNorthCuts(id,edge){
  if(edge===3)return id===west?left:id===east?right:undefined
}
export function bishopNorth(w,wall,id,edge,bays,piece){
  const cuts=bishopNorthCuts(id,edge)
  if(!cuts)return false
  const f={...frame(w,wall,piece),cuts}
  const groups=id===west?[[4,9.873],[5,6.99],[8,4.11],[11,4.35],[13,.16]]:
    [[2,1.8],[5,1.71],[8,2.55],[9,1.58],[10,3.31],[13,6.65]]
  let from=0
  for(const [last,h] of groups){
    for(let j=from;j<last;j++){bays[j].roof=h;bays[j].seed=1}
    const a=from*f.L/13,b=last*f.L/13
    f.box((a+b)/2,h-.087,.097,b-a,.177,.237,stone)
    ledge(f,(a+b)/2,h-.522,b-a,.393)
    if(last!==9)for(let j=0;j<Math.floor((b-a)/.398);j++)
      f.bar(a+.2+j*.398,h-.791,.117,.119,.125,.213,0xc3a886)
    from=last
  }
  if(id===west)westWall(f)
  else eastWall(f)
  return true
}
function frame(w,f,piece){
  const bar=(u,y,d,b,h,t,c,a=0)=>piece?piece(f,u,y,d,b,h,t,c,Math.min(b,h)<.103,a):f.box(u,y,d,b,h,t,c,a)
  return {...f,w,bar,piece}
}
function border(f,x,y,d,b,h,t,depth,c){
  for(const s of both){
    f.bar(x+s*(b-t)/2,y+h/2,d,t,h,depth,c)
    f.bar(x,y+(h-t)*(1+s)*.5+t/2,d,b-t,t,depth,c)
  }
}
function arch(f,x,y,d,b,h,t,n,c=ash){
  const steps=b<1?10:17,points=[],idx=[]
  for(let j=0;j<=steps;j++){
    const a=j*pi/steps
    for(const [r,z] of [[0,0],[0,n],[t,n],[t,0]]){
      points.push((b*.5+r)*Math.cos(a),(h+r)*Math.sin(a),z)
    }
    if(j)for(let k=0;k<4;k++){
      const i=4*j-4+k,q=4*j-4+(k+1)%4
      idx.push(i,q,i+4,i+4,q,q+4)
    }
  }
  const a=steps*4
  idx.push(0,2,1,0,3,2,a,a+1,a+2,a,a+2,a+3)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setIndex(idx)
  g.computeVertexNormals();f.solid(x,y,d,g,c)
}
function ledge(f,x,y,b,d=.317){
  for(const [t,a,z,m] of [[.149,-.137,.57,stone],[.073,-.043,.742,ash],[.076,.018,.936,stone],[.061,.081,1,ash]])
    f.box(x,y+a,d*z/2,b,t,d*z,m)
}
function step(f,v,up=.146,c=stone){
  const {centre:x,width:b,depth:d,height:h}=v,y=f.grade(x)
  const z=.196
  f.box(x,y+(up-.258)/2,(z-d)*.5,b+.067,up+.258,z+d,c)
  f.box(x,y+up-.034,(z-d)*.5+.027,b+.09,.071,d+z+.061,ash)
  for(const s of both){
    f.box(x+s*(b+.121)/2,y+h/2,.077,.156,h+.029,.169,c)
    f.box(x+s*(b+.031)/2,y+h/2,.155,.049,h,.058,ash)
    f.box(x+s*(b+.133)/2,y+.196,.107,.218,.657,.251,c)
  }
  f.w.block(...f.at(x,.149),b+.132,.313,f.yaw)
  return y+up
}
function offset(f,x,z,a){
  const c=Math.cos(a),s=Math.sin(a),local=(u,q)=>[x+u*c+q*s,z-u*s+q*c]
  const plane={...f,at:(u,q=0)=>f.at(...local(u,q)),yaw:f.yaw+a}
  plane.box=(u,y,q,b,h,t,m,ang=0,tilt=0)=>f.w.box(...point(plane,u,y,q),b,h,t,m,plane.yaw,ang,tilt)
  plane.bar=(u,y,q,b,h,t,m,ang=0)=>f.piece?f.piece(plane,u,y,q,b,h,t,m,Math.min(b,h)<.103,ang):plane.box(u,y,q,b,h,t,m,ang)
  plane.solid=(u,y,q,g,m)=>f.w.mesh(g,m,...point(plane,u,y,q),plane.yaw)
  return plane
}
function point(f,x,y,d){const [p,q]=f.at(x,d);return[p,y,q]}

// Ogee stone consoles, with flat sides and independent projecting abaci.
// A shared section also suits the much shallower brackets on the oriels.
function bracket(f,x,y,d,h=.635,b=.234){
  const shape=new T.Shape()
  shape.moveTo(0,0);shape.lineTo(d,0);shape.lineTo(d,-h*.19)
  shape.bezierCurveTo(.94*d,-h*.52,.57*d,-h*.2,.48*d,-h*.72)
  shape.bezierCurveTo(.43*d,-h*.91,.312*d,-h,.09*d,-h);shape.lineTo(0,-h);shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:b,curveSegments:4,bevelEnabled:false})
  f.solid(x+b/2,y,0,g.rotateY(-pi/2),stone)
  f.box(x,y-.068,d*.5,b+.108,.135,d+.043,ash)
}
function fan(f,x,y,b,r,c){
  f.solid(x,y,.051,new T.CircleGeometry(.5,25,0,pi).scale(b,2*r,1),ink)
  for(let j=1;j<10;j++){
    const a=pi*j/10,u=b*.487*Math.cos(a),v=r*.977*Math.sin(a)
    f.bar(x+u/2,y+v/2,.111,.019,Math.hypot(u,v),.025,c,Math.atan2(-u,v))
  }
  arch(f,x,y,.09,b*.323,r*.32,.025,.04,c)
  arch(f,x,y,.031,b,r,.19,.151,ash)
  arch(f,x,y,.156,b+.083,r+.043,.041,.059,stone)
  f.bar(x,y,.111,b,.069,.102,c)
}
function entry(f,i,c,r=0,board=false){
  const v=f.cuts[i],{width:b,centre:x,depth:k,height:h}=v
  const rise=board?.086:.164,y=step(f,v,rise),a=h-rise,d=.056-k
  f.box(x,y+a/2,d,b,a,.083,ink)
  for(const s of both){
    const u=x+s*.248*b
    f.bar(u,y+a/2,d+.067,b*.486,a-.031,.057,c)
    if(board){
      for(let j=-2;j<=2;j++)f.bar(u+b*.093*j,y+a/2,d+.102,b*.088,a-.058,.036,c)
      for(const t of [.123,.724])f.bar(u,y+t*a,d+.13,b*.47,.056,.042,iron)
    }else{
      for(const [v,h] of [[.064,.225],[.34,.441],[.824,.121]]){
        border(f,u,y+a*v,d+.092,b*.49-.124,a*h,.045,.053,c)
        border(f,u,y+a*v+.047,d+.121,b*.49-.228,a*h-.101,.016,.029,0x362e24)
      }
      f.ball(u,y+a*.543,d+.185,.062,.084,.052,brass,7)
      f.solid(u,y+a*.543-.066,d+.216,new T.TorusGeometry(.066,.012,5,12),brass)
    }
    f.bar(u,y+.089,d+.128,b*.45,.073,.023,board?iron:0x987246)
  }
  border(f,x,y,d+.098,b,a,.08,.064,c)
  f.bar(x,y+a*.498,d+.143,.048,a,.041,c)
  f.bar(x+b*.121,y+.987,d+.181,.236,.062,.033,brass)
  if(r)fan(f,x,y+a,b,r,c===ivory?white:iron)
  else ledge(f,x,y+a+.189,b+.41,.243)
  f.box(x+b*.5+.336,y+1.325,.076,.13,.243,.087,0x908372)
  for(const t of [.032,.089])f.ball(x+b*.5+.336,y+1.253+t,.127,.023,.023,.013,brass,5)
}
function shutter(f,x,y,b,h,c){
  const g=offset(f,x,.184,0)
  g.bar(0,y+h/2,0,b,h,.073,0x30322c)
  const n=Math.round(h/.092)
  for(let j=0;j<n;j++){
    const v=y+(j+.5)*h/n
    g.bar(0,v,.043,b-.077,.069,.059,c)
  }
  border(g,0,y,.053,b,h,.066,.072,c)
  g.bar(0,y+h*.42,.053,b,.091,.077,c)
}
function light(f,x,y,b,h,c,mode='',hood=0){
  f.bar(x,y+h/2,.048,b+.1,h+.089,.062,ink)
  if(mode!=='shut'){
    surface(f,glints[Math.floor(x*8)%glints.length],x,y,.082,b-.014,h)
    f.bar(x,y+h/2,.111,.047,h,.049,c)
    for(let j=1;j<4;j++)f.bar(x,y+h*j/4,.119,b,.029,.041,c)
  }
  border(f,x,y,.105,b,h,.068,.077,c)
  for(const s of both){
    f.box(x+s*(b+.128)/2,y+.5*h,.061,.128,h+.061,.131,ash)
    if(mode==='shut')shutter(f,x+s*.245*b,y,b*.486,h,c)
    if(mode==='open')shutter(f,x+s*.775*b,y,b*.484,h,c)
    if(mode==='grille')for(const t of [.087,.271,.431])f.bar(x+s*t*b,y+h/2,.186,.024,h,.032,iron)
  }
  f.box(x,y-.081,.105,b+.412,.161,.297,ash)
  if(mode==='grille')for(const v of [.252,.721])f.bar(x,y+v*h,.211,b,.047,.04,iron)
  if(hood===1){
    arch(f,x,y+h+.065,.021,b+.294,.284,.14,.173,ash)
    arch(f,x,y+h+.055,.183,b+.369,.327,.054,.081,stone)
  }else if(!hood)ledge(f,x,y+h+.202,b+.475,.297)
  else f.box(x,y+h+.073,.071,b+.261,.147,.131,ash)
}
function balcony(f,x,y,b,c,reach=.746,bow=0){
  const n=Math.round(b/.155),d=t=>reach+bow*(1-t*t)
  if(!bow)f.box(x,y-.111,reach*.487,b+.136,.217,reach+.133,ash)
  else{
    const shape=new T.Shape()
    shape.moveTo(-b/2,0);shape.lineTo(b/2,0)
    for(let j=0;j<=n;j++)shape.lineTo(b*(.5-j/n),d(1-2*j/n)+.07)
    shape.closePath()
    f.solid(x,y,0,new T.ExtrudeGeometry(shape,{depth:.224,bevelEnabled:false}).rotateX(pi/2),ash)
  }
  if(reach>.371)for(let j=0;j<=Math.ceil(b/2.33);j++)
    bracket(f,x+(j/Math.ceil(b/2.33)-.5)*(b-.494),y-.193,reach*.928,.614)
  for(const s of both){
    for(const t of [.079,.893,.966])f.bar(x+s*b*.5,y+t,reach/2,.033,.035,reach,c)
    for(let j=1;j<Math.round(reach/.14);j++)f.bar(x+s*b*.5,y+.486,j*.14,.023,.945,.025,c)
  }
  for(let j=0;j<=n;j++){
    const t=j/n*2-1,u=x+t*b/2
    f.bar(u,y+.487,d(t),.023,.969,.026,c)
    if(j===n)break
    const a=d(t),e=d(t+2/n)
    const g=offset(f,u+b/(2*n),(a+e)/2,-Math.atan2(e-a,b/n))
    for(const t of [.079,.888,.966])g.bar(0,y+t,0,Math.hypot(b/n,e-a)+.013,.036,t===.966?.068:.034,c)
    if((bow||j%2===0)&&b<4)for(const s of both)
      g.bar(s*.037,y+.488,.001,.016,.394,.018,c,s*.184)
  }
}

// Keep all four surfaces of each timber box separate. In the long downhill
// view the short returns and the soffits are more visible than the fronts.
function gallery(f,x,y,b,c,n,opts={}){
  const {d=.936,h=2.638,recess=false,red=false,deep=false,cream=false,ornate=false}=opts
  const apron=h*.281,sash=h*.449,head=h*.194,p=b/n
  const count=b<2.6?2:b<3.83?3:4
  f.box(x,y-.112,d*.491,b+.141,.213,d+.154,ash)
  f.box(x,y-.226,d*.48,b+.043,.058,d+.051,stone)
  for(let j=0;j<count;j++)bracket(f,x+(j/(count-1)-.5)*(b-.454),y-.245,d-.018,deep?.836:.581)
  f.bar(x,y+h*.49,d*.486,b-.014,h*.977,d*.97,0x282c2a)
  f.bar(x,y+h-.033,d*.535,b+.193,.132,d+.26,c)
  f.bar(x,y+h+.052,d*.542,b+.267,.057,d+.316,0x655343)
  for(let j=0;j<n;j++){
    const u=x+(j-(n-1)/2)*p
    const source=glints[(j+(red?1:2))%4]
    surface(f,source,u,y+apron,d+.026,p,sash)
    f.bar(u,y+apron+sash+head*.5,d,p-.037,head,.049,cream?0x857563:red?0x563d37:0x51483b)
    f.bar(u-p/2,y+h*.47,d+.085,.071,h*.938,.089,c)
    if(j===n-1)f.bar(u+p/2,y+h*.47,d+.085,.071,h*.938,.089,c)
    if((recess&&j===Math.floor(n/2))||(!red&&j===1&&ornate&&!recess)){
      const g=offset(f,u-p*.5,d+.139,.013)
      const k=.257
      g.box(p/2,y+apron+sash*.65,k,p,sash*.72,.068,c,0,-.655)
      g.box(p/2,y+apron+sash*.647,k+.028,p-.081,sash*.72-.093,.061,0x627983,0,-.655)
    }
  }
  f.bar(x,y+apron*.5,d+.026,b,apron,.063,c)
  if(ornate)surface(f,red?rose:cream?chalk:pinePanel,x,y+.067,d+.065,b-.113,apron-.114)
  else for(let j=0;j<3;j++)border(f,x+b*(j-1)/3,y+.113,d+.081,b/3-.108,apron-.228,.034,.047,c)
  for(const [v,t,k] of [[.043,.086,.192],[apron-.074,.069,.149],[apron+.013,.086,.186],
    [apron+sash,.074,.129],[h-.167,.105,.211],[h-.095,.073,.261]])
    f.bar(x,y+v,d+.023,b+.132,t,k,c)
  for(const side of both){
    const g=offset(f,x+side*b/2,d*.5,side*pi/2)
    g.bar(0,y+apron*.5,.032,d,apron,.091,c)
    border(g,0,y+.121,.089,d-.178,apron-.228,.051,.044,c)
    surface(g,glints[deep?0:2],0,y+apron,.063,d-.064,sash)
    border(g,0,y+apron,.086,d,sash,.082,.083,c)
    g.bar(0,y+apron+sash+.223,.032,d,.492,.086,deep?0x8d6e45:0x53483a)
    border(g,0,y+apron+sash,.081,d,head,.083,.061,c)
    for(const v of [.043,apron-.064,h-.166])g.bar(0,y+v,.053,d+.114,.08,.138,c)
    if(deep)g.bar(0,y+apron+sash*.5,.093,.047,sash,.039,c)
  }
  for(let j=1;j<count;j++){
    const u=x+((j-.5)/(count-1)-.5)*(b-.41)
    f.bar(u,y-.234,d*.515,(b-.667)/(count-1)-.199,.043,d-.216,0xb39772)
  }
  if(red||cream){
    for(let j=0;j<Math.round(b/.193);j++)
      f.solid(x-b/2+.08+j*.193,y+h+.071,d+.161,new T.CylinderGeometry(.087,.095,.122,6,1,true,0,pi).rotateX(pi/2),0x97654d)
  }
}

function oculus(f,x,y,r){
  f.solid(x,y,.049,new T.CircleGeometry(r,28),ink)
  for(const [v,t,d,m] of [[r+.055,.086,.088,ash],[r+.151,.027,.137,stone],[r+.022,.026,.173,old]])
    f.solid(x,y,d,new T.TorusGeometry(v,t,6,28),m)
  for(let j=-2;j<=2;j++){
    const a=r*j*.32
    f.bar(x+a,y,.127,.031,2*Math.sqrt(r*r-a*a),.036,iron)
  }
}
function oriel(f,x,y,c,a=1){
  const h=2.864*a,front=.907*a,back=1.624*a,d=.601*a
  const plan=new T.Shape()
  plan.moveTo(-back/2,0);plan.lineTo(back/2,0);plan.lineTo(front/2,d);plan.lineTo(-front/2,d);plan.closePath()
  const fill=(Y,H,s,m)=>{
    const g=new T.ExtrudeGeometry(plan,{depth:H,bevelEnabled:false}).rotateX(pi/2).scale(s,1,s)
    f.solid(x,Y,0,g,m)
  }
  fill(y+h,h,1,c)
  for(const [v,t,s,m] of [[.012,.106,1.11,lead],[.338,.075,1.06,c],[.374,.061,1.124,c],
    [.772,.06,1.05,c],[.964,.084,1.11,c],[1.005,.105,1.192,lead],[1.038,.059,1.316,0x65584c]])
    fill(y+h*v,t,s,m)
  for(const i of [-1,0,1]){
    const b=i?Math.hypot(d,(back-front)*.5):front
    const g=offset(f,x+i*(front+back)*.25,i?d/2:d,i*Math.atan2(d,(back-front)/2))
    for(const [v,hh] of [[.027,.282],[.399,.338],[.79,.141]]){
      const u=y+h*v,k=h*hh
      const ref=v===.79?orielTop:v>.35?orielGlass:faded
      const lights=i?[0]:[-.25,.25],w=b/lights.length
      for(const q of lights){
        surface(g,ref,b*q,u,.009,w-.024,k)
        border(g,b*q,u,.052,w-.021,k,.057,.086,c)
        if(v<.75)border(g,b*q,u+.073,.045,w-.126,k-.149,.022,.047,0x625f55)
      }
    }
    for(const t of both)g.bar(t*(b/2-.012),y+h*.49,.039,.076,h,.092,c)
  }
  for(const s of both)f.box(x+s*.389,y-.165,.282,.033,.811,.038,iron,0,.97)
}
function roadSigns(f){
  const x=f.L-1.084,y=f.grade(x)
  f.box(x,y+3.432,.187,.976,.582,.096,ash)
  surface(f,plate,x,y+3.197,.241,.908,.462)
  f.box(x,y+3.861,.196,.637,.159,.091,ash)
  surface(f,corner([438,1016,466,1011,466,1019,438,1023]),x,y+3.801,.247,.598,.127)
  const a=x-1.345
  f.solid(a,y+3.224,.112,new T.CircleGeometry(.343,28),white)
  f.solid(a,y+3.224,.122,new T.CircleGeometry(.323,28),0xb74432)
  f.solid(a,y+3.224,.133,new T.CircleGeometry(.266,28),0x235286)
  for(const s of both)f.bar(a,y+3.224,.149,.068,.564,.021,0xbc4432,s*pi/4)
  f.box(a,y+3.225,.091,.042,.827,.104,iron)
  const u=x-1.578
  f.box(u,y+1.122,.069,1.036,2.367,.101,0x3f6257)
  surface(f,paint,u,y+.052,.129,.928,2.155)
  border(f,u,y+.019,.153,1.053,2.259,.062,.068,0x416960)
  for(const t of [.441,1.925])for(const s of both)f.bar(u+s*.397,y+t,.201,.162,.045,.04,iron)
  f.box(x-.16,y+1.231,.213,.305,.407,.135,lead)
  f.box(x-.16,y+1.231,.286,.248,.354,.029,0x547373)
  f.box(x-.14,y+1.337,.313,.183,.033,.028,ink)
  f.box(x-.445,y+5.217,.179,.631,.816,.278,0xb9a489)
  f.box(x-.445,y+5.217,.327,.534,.697,.042,0xcbbba3)
}
function line(f,pts,r=.013,c=iron){
  const path=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)))
  f.solid(0,0,0,new T.TubeGeometry(path,Math.max(9,pts.length*3),r,5),c)
}
function lamp(f,x,y){
  line(f,[[x,y,.147],[x,y+.464,.871],[x,y+.652,1.779],[x,y+.578,2.193]],.034,0x8b8980)
  f.box(x,y,.139,.181,.338,.202,lead)
  f.box(x,y+.547,2.197,.336,.128,.691,0x737568)
  f.solid(x,y+.493,2.201,new T.SphereGeometry(1,10,6).scale(.157,.093,.329),0xe9e1cb)
}
function pipe(f,x,roof,c=0x786652){
  const y=f.grade(x)
  f.column(x,(y+roof)/2,.128,.059,.067,roof-y+.044,c)
  for(let v=y+.296;v<roof-.15;v+=2.317)f.column(x,v,.128,.084,.087,.101,c)
  line(f,[[x,y+.483,.136],[x,y+.251,.143],[x,y+.176,.231],[x,y+.166,.321]],.066,c)
}
function eastWall(f){
  const colours=[cedar,ivory,pine,coal,lead,coal,pine,cedar,bottle,burgundy,lead,bottle,coal]
  for(let j=0;j<right.length;j++)entry(f,j,colours[j],[.565,.626,0,.339,0,0,.486,0,.444,.531,0,0,0][j],[2,5,7,11].includes(j))
  // The uninterrupted wall with the paired pale shutters turns into Old
  // Bakery. The oculus and tall louvred slot identify the two door axes.
  const y=f.grade(47.56)
  roadSigns(f)
  f.box(52.747,(6.65+y)/2,.076,1.169,6.65-y,.147,ash)
  f.box(52.743,y+2.56,.107,1.183,5.754,.195,stone)
  f.box(52.738,y+.184,.148,1.211,.927,.281,ash)
  f.box(52.743,y+5.48,.141,1.203,.121,.262,ash)
  oculus(f,47.56,y+3.981,.489)
  oriel(f,47.56,y+5.364,0x847e72)
  for(const u of [44.45,50.47]){
    light(f,u,y+5.849,1.353,2.368,white,'shut',2)
    light(f,u,y+10.026,1.344,2.485,0xa5b7ab,'open',2)
    light(f,u,y+14.241,1.209,1.997,linen,u<48?'open':'shut',2)
  }
  light(f,47.56,y+9.452,1.493,3.055,lead,'',2)
  balcony(f,47.56,y+9.395,1.622,ivory,.179,.548)
  bracket(f,47.56,y+9.173,.643,.509,.386)
  light(f,47.56,y+13.765,1.484,2.413,lead,'',2)
  balcony(f,47.56,y+13.729,1.506,ivory,.168)
  const screenY=f.grade(44.45)+2.721
  shutter(f,44.45,screenY,1.122,2.841,0x586963)
  surface(f,grating,44.45,screenY+.142,.249,.931,2.542)
  f.box(47.213,y+13.319,.083,12.29,.172,.191,ash)
  f.box(47.213,y+5.343,.061,12.29,.159,.132,ash)
  f.box(43.24,y+3.806,.099,.218,.386,.196,0x9a3e31)
  // Past the corner, the view towards the portico shows a red enclosure,
  // a short iron bay above it, then the three green boxes and the ochre pair.
  const g=f.grade(37.96)
  gallery(f,37.96,g+4.021,3.777,burgundy,5,{red:true,ornate:true,d:.857})
  light(f,37.96,g+7.074,1.212,2.385,bottle,'',2)
  balcony(f,37.96,g+7.011,1.389,0x4d6150,.229,.416)
  gallery(f,37.96,g+10.231,3.741,0x3a6c4c,5,{deep:false,d:.901,h:2.874,ornate:true})
  for(const u of [35.152,40.148]){
    light(f,u,g+7.281,1.105,1.95,0x638873,'shut',2)
    light(f,u,g+10.722,1.04,1.978,ivory,'shut',1)
  }
  f.box(41.03,g+7.024,.076,.194,14.458,.132,ash)
  f.box(38.992,g+9.789,.066,4.024,.141,.157,stone)
  const z=f.grade(34.23)
  oriel(f,34.23,z+3.858,0x6b5441,.987)
  light(f,33.909,z+7.839,1.035,2.11,cedar,'shut')
  const t=f.grade(24.76)
  for(const [x,b,c,n] of [[27.432,4.416,0x215746,6],[20.818,3.914,0x24433d,5],[14.08,3.219,ochre,4]]){
    const low=t+3.926,high=t+8.95
    gallery(f,x,low,b,c,n,{d:1.011,h:2.747,ornate:c!==ochre,deep:false,recess:x>24})
    gallery(f,x,high,b,x>24?0x376746:c,n,{d:.951,h:2.796,deep:true})
    for(let j=0;j<2;j++)light(f,x+(j-.5)*2.108,t+12.786,1.067,1.426,c,j?'':'shut',2)
  }
  for(const x of [17.554,24.08,31.267]){
    light(f,x,t+4.378,.962,1.916,lead,'shut',2)
    light(f,x,t+9.342,.947,1.907,linen,'',2)
  }
  f.box(23.269,t+7.367,.094,19.081,.193,.191,stone)
  f.box(23.272,t+7.489,.119,19.124,.091,.252,ash)
  lamp(f,30.063,t+5.084)
  // At Old Mint, the reverse sightline from near the palace shows an
  // exposed pair of tall window surrounds before the pale timber box.
  for(const x of [2.09,5.13,8.426,10.863]){
    light(f,x,-9.897,1.31,2.467,x<5?ivory:ochre,'',1)
    light(f,x,-5.232,1.302,2.324,lead,x===5.13?'open':'')
    light(f,x,-1.615,1.251,1.509,ochre,'shut',2)
  }
  for(const x of [2.09,8.239,16.185])light(f,x,f.grade(x)+1.106,1.109,1.453,lead,'grille',2)
  balcony(f,5.13,-9.944,2.774,iron,.77)
  balcony(f,8.426,-5.27,1.795,0x4d5756,.171,.425)
  for(const u of [.5,11.893])f.box(u,-6.668,.091,.589,15.884,.192,ash)
  for(const [u,r] of [[11.916,1.6],[32.386,1.465],[41.088,3.345]])pipe(f,u,r)
  line(f,[[53.3,y+5.44,.248],[51.64,y+5.165,.173],[48.41,y+5.179,.191],[44.21,y+5.146,.156],[42.43,y+4.753,.166],[42.24,y+3.751,.16],[41.29,y+3.271,.169]])
  line(f,[[52.206,y+5.664,.176],[51.808,y+10.775,.156],[51.143,y+12.362,.171],[51.626,6.553,.159]])
}

// Fixed airing arms and short pieces of cloth, as seen on the shaded side
// of VAL 521. The fabric is double-sided and has a tucked, uneven lower hem.
function airer(f,x,y,reach,hang){
  for(const s of both){
    f.box(x+s*.846,y,reach/2,.045,.049,reach,iron)
    f.box(x+s*.846,y-.185,.314,.026,.028,.709,iron,0,-.57)
    f.box(x+s*.846,y,.098,.093,.287,.069,iron)
    f.ball(x+s*.846,y,reach,.035,.037,.045,iron,5)
  }
  for(const d of [.66,reach-.129]){
    line(f,[[x-.845,y,d],[x,y-.064,d],[x+.845,y,d]],.009,iron)
  }
  if(!hang)return
  for(const [o,b,h,c] of [[-.542,.359,.691,0x874741],[-.082,.398,.756,0x4c555d],[.471,.44,.535,0x697681]]){
    const g=new T.PlaneGeometry(b,h,9,5),p=g.attributes.position
    for(let j=0;j<p.count;j++){
      const u=p.getX(j),v=.5-p.getY(j)/h
      p.setXYZ(j,u+.033*Math.sin(v*3.2),p.getY(j)+v*.027*Math.cos(12*u),.036*Math.sin(u*41+o)+.104*v*v)
    }
    g.computeVertexNormals()
    f.solid(x+o,y-.052-h/2,reach-.124,g,c)
    for(const s of both)f.bar(x+o+s*b*.394,y-.055,reach-.077,.026,.106,.04,0xbf9e73)
  }
}
function westWall(f){
  const colours=[cedar,lead,0x626d56,bottle,ivory,0x3f5745,lead,pine,bottle,0x796048,0x334d4b]
  for(let j=0;j<left.length;j++)entry(f,j,colours[j],[.721,0,.53,0,.79,.365,0,.366,0,0,.619][j],[1,3,7,8].includes(j))
  // The Old Bakery return is the higher building with pale rendered
  // jambs, alternating open rails and closed ochre timber balconies.
  const y=f.grade(7.47),end=4*f.L/13
  f.box(.532,(9.873+y)/2,.059,1.063,9.873-y,.122,ash)
  for(let j=0;j<16;j++)f.box(.599,y+.15+j*.312,.084,j%2?1.177:1.063,.303,.176,stone)
  f.box(end/2,y+5.539,.083,end,.169,.199,ash)
  f.box(end/2,y+5.677,.061,end,.067,.187,stone)
  for(const x of [2.309,4.776,7.47,10.214,12.69,15.119]){
    if(x<7||x===10.214||x>14){
      const u=x>14?14.531:x
      light(f,u,f.grade(u)+1.211,x>14?.849:1.16,2.276,x<3?pine:0x716858,x<3?'shut':'grille',2)
    }
    if(x!==7.47&&x!==10.214)light(f,x,y+4.197,1.113,1.913,x<6?ivory:bottle,x>13?'shut':'',2)
    const painted=x<6?0xc8a564:ivory
    if(x===2.309||x>9)light(f,x,y+8.396,1.285,2.356,painted,x<4?'open':'shut',2)
    light(f,x,y+11.637,1.303,2.436,white,x===10.214?'shut':'',2)
    light(f,x,y+15.139,1.304,2.107,linen,x===12.69?'shut':'',2)
  }
  gallery(f,8.88,y+4.924,4.493,0xbcac8c,6,{cream:true,ornate:true,d:1.048})
  gallery(f,6.102,y+8.049,4.517,0xc5ac78,6,{h:2.836,d:1.074,deep:true})
  for(const v of [11.519,15.021]){
    balcony(f,3.518,y+v,5.089,iron,.83)
    balcony(f,12.496,y+v,6.856,iron,.85)
  }
  for(const v of [11.448,14.95])f.box(end*.5,y+v,.066,end,.189,.153,ash)
  for(const s of both){
    const x=7.47+s*1.123
    f.box(x,y+1.802,.088,.33,4.078,.215,stone)
    f.box(x,y+3.103,.148,.452,.167,.276,ash)
  }
  f.box(7.47,y+3.962,.132,2.983,.122,.271,ash)
  f.box(7.47,y+4.116,.107,3.012,.139,.211,stone)
  f.box(7.47,y+4.231,.131,3.155,.098,.3,ash)
  airer(f,12.67,y+9.693,2.24,true)
  airer(f,15.133,y+6.221,2.09,false)
  gallery(f,18.519,-7.945,3.297,0x886750,4,{deep:true})
  light(f,18.531,-3.933,1.403,2.416,ivory,'shut',1)
  balcony(f,18.531,-3.97,2.115,iron)
  gallery(f,18.519,.049,3.242,0x936a51,4)
  light(f,18.536,3.622,1.329,1.944,linen,'open',2)
  const core=f.grade(26.87)
  for(const u of [22.62,27.43,30.61]){
    if(u===27.43){
      light(f,u,core+4.127,1.383,2.432,white,'',1)
      balcony(f,u,core+4.062,1.664,ivory,.234,.496)
    }else gallery(f,u,core+4.384,u<25?3.675:3.126,u<25?ivory:lead,5,{ornate:u<25,cream:u<25})
    light(f,u,core+8.473,1.297,2.709,lead,u>29?'open':'shut')
    if(u<25)balcony(f,u,core+8.414,2.779,iron)
    if(u===27.43)gallery(f,u,core+12.149,4.216,0x787464,5)
    else light(f,u,core+12.374,1.341,2.104,0x998e78,'shut',2)
  }
  light(f,25.294,core+1.091,.891,1.549,ink,'grille')
  f.box(26.587,core+7.533,.061,12.294,.129,.178,ash)
  f.box(26.587,core+11.747,.088,12.294,.149,.208,stone)
  airer(f,27.417,core+9.842,1.619,false)
  const v=f.grade(39.34)
  for(const x of [34.81,39.37,43.18]){
    if(x===34.81)gallery(f,x,v+3.853,3.21,0x536957,4)
    else light(f,x,v+4.056,1.218,2.372,bottle,x<42?'open':'shut')
    if(x===39.37)gallery(f,x,v+8.488,4.956,0x355547,7,{ornate:true,deep:true})
    else light(f,x,v+8.754,1.351,2.461,ivory,'shut')
    light(f,x,v+13.121,1.373,2.468,bottle,x>41?'':'open',2)
  }
  balcony(f,39.37,v+3.951,2.144,iron,.316,.37)
  balcony(f,43.18,v+13.055,2.326,iron,.613)
  for(const x of [36.94,41.509,44.441])light(f,x,f.grade(x)+1.264,.812,1.28,iron,'grille',2)
  for(const q of [7.873,12.399])f.box(38.882,v+q,.079,12.284,.154,.163,ash)
  // The reverse street photograph only resolves the dark side panels
  // and the falling cornice at the end of the block.
  const m=f.grade(47.15)
  gallery(f,47.677,m+4.067,4.151,coal,5,{h:2.734,deep:true})
  for(const u of [46.828,49.694,52.064]){
    light(f,u,m+8.522,1.171,2.263,u<47?coal:lead,u===49.694?'open':'shut')
    if(u!==46.828)light(f,u,m+1.021,1.1,1.832,0x4b5752,'grille',2)
  }
  light(f,51.62,m+4.726,1.202,1.994,0x655848,'shut',2)
  balcony(f,46.828,m+8.51,2.574,iron)
  for(const [u,r] of [[.738,9.55],[16.952,6.719],[25.862,3.516],[32.717,3.93],[45.025,-.428]])pipe(f,u,r)
  for(const [a,b,v]of [[.068,16.294,y+3.921],[16.41,26.834,core+3.761],[26.97,44.783,core+3.343],[44.99,53.148,m+3.131]])
    line(f,[[a,v,.145],[a+.892,v-.062,.134],[(a+b)/2,v-.201,.168],[b-.581,v-.012,.147],[b,v,.139]])
}
