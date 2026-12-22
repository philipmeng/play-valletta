// St Paul Street, north side. The corner is built on the two full
// cadastral axes. Only the Gang plate and the mitres cross those axes.
import * as T from 'three'
import {annaFrame,annaWire as wire,annaPipe,annaGrate} from './annaStreet.js'
import {shopText as text,trim,consoleBracket,shutters} from './melitaShops.js'
import {arc,crown,pediment} from './merchantsStone.js'
import {surface,glass} from './storefront.js'

export const paulGangCuts=[
  [2.419,1.952,1.239,2.973],[5.208,2.215,.811,2.789],
  [7.188,1.064,.739,2.811],[9.182,1.46,.832,3.082],[11.607,1.417,1.015,3.101],
  [14.609,1.538,.837,3.154],[18.218,1.889,.788,3.037],
  [20.893,1.483,.997,3.134],[24.006,2.266,.756,2.988],[25.92,.736,.733,1.956],
  [28.636,2.273,.913,3.379],[32.652,2.153,1.149,3.455],[36.714,2.012,1.739,3.398]
]
export const paulGangSideCuts=[[44.594,3.198,1.239,2.869],[48.487,2.958,1.151,2.887]]
const S=[-1,1],pi=Math.PI,stone='stone',pale='light',dark='dark'
const warm=0xd0b899,iron=0x352f2b,black=0x1d2020,white=0xf1eee5
const green=0x284a40,ash=0x777265,olive=0x56593b,taupe=0x8a7e69,wood=0x403a36
const blue=0x336fa1,mist=0x597590,navy=0x384d61,brass=0x967443
const shade=(c,t)=>new T.Color(c).multiplyScalar(t).getHex()
// Narrow glazed lights only. These samples are from the same street
// farther west. The courts, shop signs and gallery frames are geometry.
const panes=[
  ['pn-prince',818,1096,[329,164,357,174,359,207,328,199]],
  ['pn-prince',818,1096,[479,214,499,222,504,251,482,246]],
  ['pn-pawl',818,1096,[468,194,495,199,498,242,470,237]],
  ['pn-pawl',818,1096,[518,208,545,213,552,257,524,251]],
  ['mp-paul',3264,2448,[2392,1124,2558,1140,2615,1420,2434,1418]],
  ['mp-paul',3264,2448,[154,968,382,979,356,1280,92,1261]]
]
function jambs(f,x,y,b,h,c,t=.139,D=.187){
  for(const s of S)f.box(x+s*(b+t)/2,y+h/2,D*.44,t,h+.08,D,c)
  f.box(x,y+h+.062,D*.497,b+t*2+.052,.152,D+.023,c)
}
function windowBay(f,x,y,b,h,c,state=0){
  f.box(x,y+h/2,.032,b+.08,h+.079,.083,wood)
  surface(f,panes[Math.floor(x*2)%6],x,y,.079,b,h)
  glass(f.w,f,x,y,.089,b,h)
  trim(f,x,y+h/2,.117,b-.03,h-.054,.068,c)
  f.bar(x,y+h/2,.131,.063,h,.052,c)
  for(let i=1;i<4;i++)f.bar(x,y+i*h/4,.12,b,.027,.055,c)
  jambs(f,x,y,b,h,stone,.112,.136)
  f.box(x,y-.068,.13,b+.373,.125,.279,pale)
  if(state)shutters(f,x,y,.159,b,h,c,state===2)
}
function band(f,x,y,b,d=.229){
  for(const [v,h,t,m] of [[-.244,.081,.49,stone],[-.144,.12,.628,pale],[-.052,.076,.887,stone],[.016,.057,1.0,pale]])
    f.box(x,y+v,d*t*.465,b+t*.116,h,d*t,m)
}
function octagon(f,x,y,d,b,h,c){
  // Applied beaded panel with clipped corners on the large olive room.
  const r=.108
  for(const s of S){
    f.bar(x,y+s*h/2,d,b-2*r,.035,.042,c)
    f.bar(x+s*b/2,y,d,.038,h-2*r,.042,c)
    for(const t of S)f.bar(x+s*(b-r)/2,y+t*(h-r)/2,d,.155,.035,.042,c,-s*t*pi/4)
  }
}
function ledge(f,x,y,b,d,n=0){
  f.box(x,y-.073,d*.48,b+.186,.151,d+.14,pale)
  f.box(x,y-.188,d*.471,b+.077,.084,d+.085,stone)
  if(n)for(let j=0;j<n;j++)consoleBracket(f,x+(b-.301)*(j/(n-1)-.5),y-.213,d-.027,.254,n>3?.866:.591)
  else for(const [v,t] of [[.285,.901],[.401,.821],[.507,.662],[.613,.511]]){
    f.box(x,y-v,d*t*.496,b*t,.128,d*t,pale)
  }
}
function metal(f,a,b,y,z,colour=iron,light=false){
  const x=(a+b)/2,L=b-a,n=Math.round(L/(light?.189:.327)),step=L/n,H=.954
  for(const v of [.013,.122,.835,H])f.bar(x,y+v,z,L+.02,.038,.035,colour)
  for(let i=0;i<=n;i++){
    const u=a+step*i
    f.bar(u,y+H/2,z,.029,H,.031,colour)
    if(i===n)continue
    const m=u+step*.5
    // The iron work changes from paired spirals to narrow florets
    // on the bright, short balcony directly over the 55 door.
    if(light){
      f.bar(m,y+.47,z,.018,.58,.021,colour)
      for(const v of [.18,.45,.771])f.solid(m,y+v,z,new T.TorusGeometry(.054,.012,4,9),colour)
    }else for(const t of S){
      const line=[[u,y+.478,z],[u+.024,y+.478+.234*t,z],[m,y+.478+.35*t,z],
        [u+step-.019,y+.478+.25*t,z],[u+step-.045,y+.478+.104*t,z],[m-.013,y+.478+.131*t,z],[m+.037,y+.478+.212*t,z]]
      wire(f,line,.011,colour,10)
    }
  }
  for(const u of [a,b]){
    for(const v of [.038,.884,H])f.bar(u,y+v,z/2,.04,.038,z,colour)
    for(let j=.125;j<z-.03;j+=.154)f.bar(u,y+.47,j,.023,.939,.026,colour)
  }
}
function apron(f,x,y,d,b,h,c,N,style){
  f.bar(x,y+h/2,d-.056,b,h,.095,shade(c,.81))
  const n=style==='mould'?3:style==='blind'?3:style==='round'?1:N
  const bevel=shade(c,1.36)
  for(let i=0;i<n;i++){
    const fan=style==='blind',W=fan?b*(i===1?.496:.252):b/n
    const u=x+(fan?(i-1)*b*.374:((i+.5)/n-.5)*b)
    if(style==='mould'||style==='round')octagon(f,u,y+h/2,d+.046,W-.073,h-.183,bevel)
    else{
      trim(f,u,y+h/2,d+.013,W-.07,h-.114,.048,bevel)
      f.bar(u,y+h/2,d+.023,W-.157,h-.205,.036,c)
      if(style==='panel'){
        trim(f,u,y+h/2,d+.05,W-.169,h-.218,.025,shade(c,.65))
        f.bar(u,y+h/2,d+.072,W-.245,h-.298,.042,shade(c,1.23))
      }
      if(fan){
        f.bar(u,y+h/2,d+.056,W-.167,h-.235,.03,black)
        for(let j=0;j<6;j++)f.bar(u,y+.153+(h-.32)*j/5,d+.083,W-.184,.032,.054,bevel,0,.39)
      }
    }
  }
}
// One straight portion of a gallery. The long corner uses the same
// module on its broad faces and single light across the chamfer.
function lights(f,a,b,y,d,h,N,c,style='panel',left=true,right=true){
  const x=(a+b)/2,B=b-a,l=style==='panel'?.799:.841,t=h-.544,k=B/N
  const bevel=shade(c,1.34)
  f.bar(x,y+h/2,d-.147,B,h,.187,shade(c,.6))
  apron(f,x,y,d,B,l,c,N,style)
  for(let i=0;i<N;i++){
    const X=a+k*(i+.5),index=(Math.floor(17*B)+2*i+Math.floor(y+9))%6
    surface(f,panes[index],X,y+l,d-.041,k-.038,t-l)
    surface(f,panes[(index+1)%6],X,y+t,d-.041,k-.038,h-t)
  }
  glass(f.w,f,x,y+l,d-.013,B-.045,h-l)
  for(let i=0;i<=N;i++){
    const u=a+i*k
    f.bar(u,y+(l+h)/2,d,.065,h-l,.098,c)
    f.bar(u,y+(l+h)/2,d+.055,.027,h-l,.017,bevel)
  }
  for(const [v,tH,r]of [[.023,.073,.117],[.095,.044,.105],[l,.108,.142],[l+.094,.054,.103],[t,.071,.089],[h,.107,.111],[h+.089,.066,.191],[h+.153,.068,.214]])
    f.bar(x,y+v,d+.012,B+.028,tH,r,v===l+.094||v===h+.089?bevel:c)
  for(const s of S){
    if(s<0?!left:!right)continue
    const u=x+B*.5*s
    f.bar(u,y+h/2,d/2,.077,h,d,c)
    f.bar(u+.043*s,y+(l+h)/2,d*.492,.015,h-l-.106,d-.177,0x475158)
    for(const v of [l,t,h,.024,h+.09])f.bar(u+.056*s,y+v,d/2,.061,.077,d+.088,bevel)
    for(const r of [.117,.883])f.bar(u+.068*s,y+h/2,d*r,.034,h,.046,bevel)
    for(const v of [l*.151,l*.849])f.bar(u+.067*s,y+v,d*.5,.037,.047,d*.79,bevel)
  }
}
function room(f,x,y,b,h,n,c,style,feet=2,d=.933){
  ledge(f,x,y,b,d,feet)
  lights(f,x-b/2,x+b/2,y,d,h,n,c,style)
  f.bar(x,y+h+.177,d*.504,b+.247,.079,d+.188,shade(c,.721))
  f.bar(x,y+.013,d*.455,b,.079,d,c)
  if(style!=='panel')for(let u=x-b*.5;u<x+b*.5+.09;u+=.158)
    f.bar(u,y+h+.226,d*.545,.026,.024,d+.128,shade(c,1.05))
}
// A wall frame at 45° through the cropped corner. Its inner face is
// parallel to the actual glazing, so the sill rails meet at both ends.
function oblique(f,u,d,ang){
  const w=f.w,c=Math.cos(ang),s=Math.sin(ang),yaw=f.yaw-ang
  const at=(x,z)=>f.at(u+x*c-z*s,d+x*s+z*c)
  return annaFrame(w,{at,yaw,box(x,y,z,b,h,t,m,a=0,p=0){
      const [X,Z]=at(x,z);w.box(X,y,Z,b,h,t,m,yaw,a,p)
    },solid(x,y,z,g,m){const [X,Z]=at(x,z);w.mesh(g,m,X,y,Z,yaw)}})
}
function corner(f,returning){
  const k=f.L,cap=10.38,D=1.075,C=.604
  const a=returning?42.456:0,b=returning?k:12.94
  const roomStart=returning?k-5.441:-C,roomEnd=returning?k+C:6.443
  const from=returning?a:roomEnd,to=returning?roomStart:b
  const A=returning?k-5.441:0,B=returning?k:6.443
  const mid=(a+b)/2,l=b-a
  // The corner house has a rough rendered upper wall in a warmer
  // colour than the adjoining raw blocks of 55 and Meliton Place.
  f.box(mid,4.555,.007,l,11.064,.036,0xd0b188)
  // The ledge continues around the turn, including a short projecting
  // block at the junction of the two otherwise independent cornices.
  if(!returning){
    f.box(-.184,10.315,.186,.388,.132,.389,pale)
    f.box(-.12,10.087,.119,.254,.336,.252,stone)
  }
  crown(f,a,b,cap,.401)
  f.box(mid,cap-.68,.074,l,.083,.181,stone)
  for(let i=0,N=Math.round(l/.591);i<N;i++){
    const u=a+(i+.5)*l/N
    for(const s of S)f.bar(u+s*l/N*.251,cap+.133,.068,.022,.404,.026,iron,s*.754)
  }
  f.bar(mid,cap+.285,.07,l,.026,.037,iron)
  for(const [j,y]of [2.409,6.512].entries()){
    const h=j?2.678:2.721,clr=j?0x3b3734:0x373b38
    f.box(mid,y-.127,D*.476,l,.235,D+.099,j?stone:0xb5a382)
    f.box(mid,y-.025,D*.519,l,.078,D+.082,j?pale:0xa39b88)
    if(j)for(let i=a+.388;i<b-.175;i+=.959)consoleBracket(f,i,y-.244,D-.039,.197,.561)
    f.bar((A+B)/2,y+h+.178,D*.497,B-A,.072,D+.136,clr)
    lights(f,roomStart,roomEnd,y,D,h,returning?9:11,clr,'panel',returning,!returning)
    metal(f,from+.053,to-.063,y+.025,D-.025,0x4f3529)
    if(returning){
      windowBay(f,43.84,y+.047,1.369,2.262,wood,2)
      if(j)arc(f,43.784,y+1.869,.088,2.501,.661,.104,.16,pale)
    }else{
      for(const u of [7.804,11.301])windowBay(f,u,y+.044,1.294,2.454,wood,u>9?2:0)
      if(j)arc(f,7.825,y+1.895,.094,2.568,.776,.108,.18,pale)
      for(const u of [8.956,11.769]){
        f.bar(u,y+2.654,.67,.039,.035,1.365,iron)
        wire(f,[[u,y+2.299,.085],[u,y+2.649,.829],[u,y+2.466,.976],[u,y+2.455,.791],[u,y+2.537,.873]],.016,iron,13)
      }
    }
    if(returning)continue
    // One continuous, weathered soffit closes the end of both timbers.
    const mitre=oblique(f,-(D+C)/2,(D+C)/2,pi/4),span=Math.SQRT2*(D-C)
    const p=new T.Shape([[0,0],[-D,0],[-D,-C],[-C,-D],[0,-D]].map(([x,z])=>new T.Vector2(x,z)))
    for(const [v,t,m] of [[-.242,.242,j?stone:0xb5a382],[h+.117,.087,clr]]){
      const g=new T.ExtrudeGeometry(p,{depth:t,bevelEnabled:false})
      f.solid(0,y+v,0,g.rotateX(-pi/2),m)
    }
    lights(mitre,-span*.5,span*.5,y,0,h,1,clr,'panel',false,false)
    if(j){
      const under=oblique(f,0,0,pi/4)
      consoleBracket(under,0,y-.241,1.13,.191,.559)
    }
    mitre.finish()
  }
}
function recess(f,cut,c,r=0){
  const [x,b,d,h]=cut,y=f.grade(x),z=.075-d,H=h-r
  f.box(x,y+h*.5,-d+.019,b,h,.052,c)
  f.box(x,y+.015,-d*.486,b,.178,d+.089,'paving')
  f.box(x,y-.06,.072,b+.078,.254,.171,dark)
  for(const s of S)f.box(x+s*(b/2-.017),y+h/2,-d*.5,.039,h,d+.033,stone)
  f.box(x,y+h-.019,-d*.5,b,.045,d+.025,stone)
  if(r){
    const shp=new T.Shape().moveTo(-b/2,r+.013)
    for(let i=0;i<=24;i++)shp.lineTo(-b*.5*Math.cos(i*pi/24),r*Math.sin(i*pi/24))
    shp.lineTo(b/2,r+.013);shp.closePath()
    f.solid(x,y+H,-d,new T.ExtrudeGeometry(shp,{depth:d+.069,bevelEnabled:false}),stone)
    arc(f,x,y+H,.079,b,r,.123,.185,pale)
    for(const s of S)f.box(x+s*(b+.116)/2,y+H*.5,.072,.129,H,.184,pale)
    f.bar(x,y+H,z+.036,b,.078,.092,c)
  }else jambs(f,x,y,b,h,stone)
  return {x,y,b,d,h,H,z}
}
function fan(f,x,y,z,b,r,c){
  // Cast sunburst over No.60. The fan sits in front of the tall
  // open shutters, well above the doorway sight line.
  f.solid(x,y,z-.021,new T.CircleGeometry(1,28,0,pi).scale(b*.483,r*.978,1),black)
  arc(f,x,y,z,b*.94,r*.944,.027,.046,c)
  for(let i=0;i<=10;i++){
    const a=pi*i/10,u=b*.45*Math.cos(a),v=r*.91*Math.sin(a)
    f.bar(x+.5*u,y+.5*v,z,Math.hypot(u,v),.019,.027,c,Math.atan2(v,u))
    f.solid(x+u,y+v,z+.011,new T.TorusGeometry(.039,.009,4,10),c)
    if(i===10)continue
    const t=a+pi*.1
    wire(f,[[x+u*.33,y+v*.33,z],[x+u*.63,y+v*.63,z],[x+b*.407*Math.cos(a+.157),y+r*.831*Math.sin(a+.157),z],
      [x+b*.284*Math.cos(t),y+r*.575*Math.sin(t),z],[x+b*.148*Math.cos(t),y+r*.309*Math.sin(t),z]],.009,c,7)
  }
  arc(f,x,y,z+.019,b*.23,r*.23,.021,.033,c)
  f.bar(x,y-.024,z,b,.051,.066,c)
}
function panel(f,cut,c,r=0,transom=0){
  const {x,y,b,z,H}=recess(f,cut,c,r),a=H-transom
  trim(f,x,y+a/2,z+.016,b-.124,a-.121,.076,shade(c,1.15))
  for(const s of S){
    const u=x+.23*b*s
    for(const [p,t]of [[.198,.22],[.524,.335],[.827,.168]]){
      trim(f,u,y+a*p,z+.052,b*.349,a*t,.046,shade(c,1.34))
      f.bar(u,y+a*p,z+.055,b*.349-.093,a*t-.089,.052,shade(c,.821))
    }
    f.ball(u,y+a*.45,z+.098,.054,.054,.054,brass)
  }
  f.bar(x,y+a/2,z+.068,.032,a,.042,shade(c,.422))
  f.bar(x-b*.221,y+a*.262,z+.098,b*.21,.069,.053,brass)
  if(r)fan(f,x,y+H,-.236,b,r,0xb7aa8f)
  if(transom){
    f.bar(x,y+a+transom/2,-.213,b-.042,transom,.047,black)
    f.bar(x,y+a,-.168,b,.087,.081,c)
    for(let i=-2;i<=2;i++){
      const u=x+b*i*.172
      for(const s of S)wire(f,[[u-.086*b,y+a+.5*transom,-.16],[u,y+a+(.5+.329*s)*transom,-.16],
        [u+.083*b,y+a+.5*transom,-.16],[u,y+a+(.5+.119*s)*transom,-.16],[u+.026*b,y+a+.5*transom,-.16]],.012,0x9a8d79,9)
    }
  }
}
function roller(f,cut,c,r=0){
  const {x,y,b,H,z}=recess(f,cut,0x3b3830,r)
  const n=Math.round(H/.114)
  for(let i=0;i<n;i++){
    const v=y+H*(i+.5)/n
    f.bar(x,v,z+.031,b-.063,H/n-.006,.054,shade(c,.882+.004*(i%9)**2),0,.11)
    f.bar(x,v-.045,z+.067,b-.053,.014,.022,shade(c,.728))
  }
  if(r){
    f.solid(x,y+H,-.055,new T.CircleGeometry(1,24,0,pi).scale(b*.496,r*.988,1),0xadacab)
    f.bar(x,y+H,.113,b+.159,.071,.141,blue)
    arc(f,x,y+H,.11,b-.01,r-.022,.054,.099,blue)
  }
  for(const s of S)f.bar(x+s*b*.5,y+H/2,.062,.113,H,.19,r?blue:wood)
  f.bar(x,y+.156,z+.099,.202,.078,.057,0x6e6b61)
}
function windowShop(f,cut,c,colour,stJohn){
  const {x,b,y,z,h}=recess(f,cut,0x242422)
  // One dark recessed shop opening on each street, separated by
  // the solid return, and one broad white shutter farther up St John.
  f.bar(x,y+h*.492,z,b-.116,h-.152,.079,0x726351)
  for(let j=0;j<4;j++){
    const a=y+.444+j*.519
    f.bar(x,a,z+.154,b-.194,.061,.237,colour)
    for(let i=0;i<5;i++){
      const p=x+b*(i-2)*.148,H=.114+((j+i*5)%3)*.055
      f.bar(p,a+.045+H/2,z+.135,b*.117,H,.124,[0x423f33,0xa68963,0xccc1ab,0x304043][(j*2+i)%4])
    }
  }
  f.bar(x,y+.201,z+.244,b,.262,.209,c)
  for(const s of S){
    f.bar(x+s*b*.489,y+h*.5,.073,.104,h,.152,c)
    f.bar(x+s*b*.196,y+h*.5,z+.364,.054,h-.12,.076,c)
  }
  glass(f.w,f,x,y+.169,z+.381,b-.08,h-.225)
  f.bar(x,y+h-.066,.085,b+.264,.608,.273,c)
  f.bar(x,y+h-.071,.233,b+.127,.483,.031,colour)
  for(const s of S)f.bar(x,y+h-.068+s*.259,.247,b+.193,.036,.072,c)
  if(stJohn)for(let i=0;i<10;i++)f.bar(x+(i-4.5)*b*.052,y+h-.076,.256,.023,.175-(i%3)*.02,.011,0x766847)
}
function enamel(f,x,y,txt,c=0x3a4662){
  f.box(x,y,.148,.188,.153,.044,c)
  text(f,x,y,.173,.152,.121,txt,'#fcf6e6',null,'bold 1em Georgia')
}
function gang(f){
  const w=f.w,[x,z]=f.at(-.49,.502),g=w.ground(x,z),a=f.yaw-pi/2
  const pole=0xa3a6a1,caseGrey=0x666968
  w.cyl(x,g+1.532,z,.042,.059,3.192,pole,10)
  w.cyl(x,g+.151,z,.081,.096,.398,caseGrey,10)
  w.block(x,z,.237,.224,a)
  if(w.colliders?.length)w.colliders.at(-1).paulGang=true
  const k=oblique(f,-.49,.502,pi/2)
  // Printed stop flag, showing the one verified route and no time grid.
  k.bar(.211,g+2.738,0,.469,.744,.062,caseGrey)
  k.bar(0,g+1.411,0,.196,.893,.123,caseGrey)
  for(const s of S){
    const yaw=s<0?pi:0,D=s*.043
    const label=(v,b,h,t,fg)=>text(k,.211,g+v,D+s*.016,b,h,t,fg,null,'bold 1em Arial',yaw)
    k.bar(.211,g+2.738,D,.451,.725,.009,white)
    for(const v of [2.47,2.55,2.69,2.811,2.899])k.bar(.211,g+v,D+s*.009,.45,.005,.008,0x8e9691)
    label(2.949,.369,.077,'BUS STOP','#2a2a24')
    label(2.856,.283,.062,'Valletta','#323933')
    label(2.75,.229,.069,'Gang','#1a2627')
    label(2.417,.22,.058,'5023','#293438')
    k.bar(.211,g+3.041,D+s*.008,.241,.061,.01,0x2a3438)
    for(let i=-2;i<=2;i++)k.bar(.212+i*.043,g+3.051,D+s*.014,.035,.028,.008,white)
    for(const r of S)k.bar(.21+r*.071,g+3.003,D+s*.009,.042,.024,.008,0x2a3438)
    k.bar(.211-s*.151,g+2.619,D+s*.009,.122,.126,.009,0xbf5041)
    text(k,.211-s*.151,g+2.619,D+s*.016,.089,.052,'133','#f5f3eb',null,'bold 1em Arial',yaw)
    k.bar(0,g+1.411,.065*s,.188,.866,.011,white)
    for(let i=0;i<12;i++)k.bar(0,g+1.756-i*.064,.073*s,.167-(i%3)*.014,.005,.007,0x909284)
  }
  k.finish()
}
function turnIvy(f,x,width,y){
  // The clipped ivy panels on either side of the turn in VAL 1685.
  f.bar(x,y+1.49,.093,width,2.941,.129,0x36442b)
  let seed=8803
  const r=()=>((seed=seed*48271%2147483647)/2147483647)
  for(let i=0;i<198;i++){
    const u=x+(r()-.5)*width,v=y+.118+r()*2.849
    f.bar(u,v,.171+r()*.052,.075+r()*.123,.072+r()*.092,.045,
      [0x496130,0x627042,0x314a2d,0x44542d,0x73743c][i%5],r()*pi,(r()-.5)*.81)
  }
}
function returnFront(f){
  const y=f.grade(f.L)
  corner(f,true)
  const [A,B]=paulGangSideCuts
  roller(f,A,0xa8a396)
  const H=f.grade(A[0])+A[3]
  f.bar(A[0],H+.057,.162,A[1]+.14,.5,.337,0xe8e6d9)
  f.bar(A[0],H+.06,.341,A[1]+.044,.413,.041,white)
  text(f,A[0],H+.079,.365,1.589,.265,'Discovery','#65534d',null,'italic 1em Georgia')
  for(const s of S)trim(f,A[0]+s*1.292,H+.06,.365,.193,.232,.014,0x776554)
  windowShop(f,B,0x282526,0x373335,true)
  windowBay(f,45.02,y+3.927,.87,1.703,wood,1)
  turnIvy(f,f.L-.576,1.174,y)
  const v=y+3.232
  f.box(f.L-.567,v,.105,1.073,.467,.238,pale)
  text(f,f.L-.567,v+.088,.233,.886,.115,'TRIQ SAN ĠWANN','#48463b',null,'bold 1em Georgia')
  text(f,f.L-.567,v-.088,.233,.766,.096,'ST JOHN STREET','#48463b',null,'1em Georgia')
  const t=f.L-.593
  f.solid(t,y+2.587,.271,new T.CylinderGeometry(.301,.303,.067,32).rotateX(pi/2),white)
  f.solid(t,y+2.587,.309,new T.CircleGeometry(.292,30),0xce2822)
  f.bar(t,y+2.587,.317,.451,.102,.019,white)
  wire(f,[[42.49,y+3.868,.16],[46.76,y+3.49,.241],[50.111,y+3.881,.174]],.012,iron,21)
  for(let j=0;j<9;j++){
    const u=42.566+.925*j,t=y+3.491+.0261*(u-46.618)**2
    f.bar(u,t-.062,.208,.028,.123,.029,black)
    f.ball(u,t-.149,.21,.036,.061,.039,0xf4e3b9,6)
  }
  f.bar(46.58,y+3.568,.163,.182,.284,.117,0xe2e4db)
  f.bar(46.58,y+3.433,.17,.194,.057,.145,0xaa4331)
}
function firstHouse(f){
  const cuts=paulGangCuts
  corner(f,false)
  windowShop(f,cuts[0],0x273337,0x9899a0,false)
  const g=f.grade(.411)
  turnIvy(f,.561,1.114,g)
  gang(f)
  annaPipe(f,1.265,g+.049,6.614,0x524235)
  roller(f,cuts[1],0x8f8272)
  const v=f.grade(5.208)+2.834
  f.box(5.208,v+.145,.099,2.471,.793,.268,0x725949)
  for(const s of S)f.bar(5.208+s*1.117,v+.138,.281,.054,.717,.053,0x9d8a71)
  for(const [p,b,d]of [[-.19,2.48,.335],[.467,2.505,.319],[.534,2.581,.417]])f.box(5.208,v+p,d/2,b,.061,d,0x826955)
  // Remnants of two lines of paint. The centre of this fascia is
  // obscured on the photographs, so retain the wear without a trade name.
  for(let i=0;i<24;i++){
    const p=i%14,u=4.391+.124*p+(i>13?.265:0)
    f.bar(u,v+(i>13?-.027:.229),.239,.019+i%4*.006,i>13?.091:.162,.008,0x695342,i%3*.067)
  }
  panel(f,cuts[2],0x6a513b,0,.419)
  panel(f,cuts[3],0x435447,.702)
  panel(f,cuts[4],wood,.566)
  const x=cuts[4][0],y=f.grade(x)
  arc(f,x,y+2.535,.124,1.492,.603,.216,.235,white)
  for(const s of S)f.box(x+s*.854,y+1.241,.122,.218,2.585,.244,white)
  enamel(f,12.687,y+1.78,'52')
  enamel(f,8.296,f.grade(9.182)+1.91,'51')
  room(f,2.831,-.753,2.348,2.833,3,green,'round',2,.921)
  room(f,9.313,-.833,2.575,2.879,4,0x344239,'plain',3,.952)
  // A moulded square on the return of the short green case and the
  // empty, black window-box supports are visible from the far side.
  for(const s of S)for(const [m,r] of [[.53,.043],[.394,.062],[.245,.08]]){
    const u=2.831+s*(1.199+r)
    for(const t of S){
      f.bar(u,-.326,.457+t*m/2,.032,m+.032,.039,0x4a6355)
      f.bar(u,-.326+t*m/2,.457,.03,.039,m+.032,0x375547)
    }
  }
  for(const u of [2.831,9.313]){
    const y=u<4?-.313:-.417
    for(const v of [y-.199,y+.195])f.bar(u,v,1.071,1.943,.019,.021,black)
    for(let j=-2;j<=2;j++){
      f.bar(u+.424*j,y,1.071,.017,.395,.023,black)
      f.bar(u+.424*j,y,1.003,.02,.438,.018,black,0,.307)
    }
  }
  windowBay(f,7.203,-.461,.642,1.55,0x294037,1)
  annaGrate(f,11.83,.443,.417,.587)
  // The sheltered edge of the second gallery remains dark even at noon.
  for(const u of [9.003,9.644])f.bar(u,2.032,.405,.127,.105,.77,0x42392c)
  // Surviving angled CARUANA board just below the second short case.
  const H=f.grade(9.182)+3.291
  f.bar(9.182,H,.517,1.765,.465,.064,0x252624,0,.638)
  for(const s of S)f.bar(9.182+s*.793,H-.073,.351,.043,.056,.678,black,0,-.279)
  // The surname in VAL 1690 matches the 51 San Pawl trade listing.
  // Tilt the board and both lines of type in the same local frame.
  const board={...f,solid:(x,y,z,geo,m)=>f.solid(x,y,z,geo.rotateX(.638),m)}
  text(board,9.182,H+.027,.593,1.464,.181,'Salv. CARUANA','#d2c7ae',null,'bold 1em Georgia')
  text(board,9.182,H-.118,.486,1.337,.076,'GOLD & SILVERSMITH','#bdb5a8',null,'bold 1em Georgia')
}
export function paulGangSide(w,face){
  const f=annaFrame(w,face)
  returnFront(f)
  f.finish()
}
export function paulGang(w,face){
  const f=annaFrame(w,face)
  firstHouse(f)
  oliveHouse(f)
  meliton(f)
  f.finish()
}

// The blue infill at 56 is still present on the May 2025 elevation.
// The 2016 and 2019 close views show its three leaves and curved signbox.
function blueShop(f){
  const {x,y,z,b,h}=recess(f,paulGangCuts[8],0x215470)
  const c=0x36779b,lit=0x508eb0
  for(const s of S){
    f.bar(x+s*(b/2+.046),y+h/2,.114,.153,h+.127,.219,c)
    f.bar(x+s*(b/2+.041),y+h*.512,.235,.056,h-.075,.031,lit)
  }
  for(let i=-1;i<=1;i++){
    const u=x+i*b*.328
    f.bar(u,y+h*.465,z,b*.321,h*.893,.056,c)
    trim(f,u,y+.487,z+.043,b*.289,.684,.067,lit)
    for(let j=-3;j<=3;j++)f.bar(u+j*b*.045,y+1.751,z+.039,.012,1.693,.027,shade(c,.575))
    for(const v of [.884,1.288,2.444])f.bar(u,y+v,z+.079,b*.321,.053,.067,lit)
    for(const j of S)f.ball(u+j*.212,y+.939,z+.137,.036,.039,.036,brass)
  }
  for(const [v,t,k]of [[-.352,.113,.311],[-.239,.113,.351],[-.136,.063,.412],[.107,.365,.265],[.325,.089,.381]])
    f.bar(x,y+h+v,k*.455,b+.153,t,k,v>0?c:lit)
  const z0=y+h+.113
  f.bar(x,z0,.251,b-.224,.289,.072,shade(c,1.193))
  for(const s of S)f.solid(x+s*(b-.231)/2,z0,.29,new T.CircleGeometry(.143,16),shade(c,1.193))
}
function bow(f,x,y){
  // Only the middle part curves. The short square ends stop at the
  // original limestone reveals either side of a green shuttered light.
  const D=t=>.491+.247*Math.cos(t*pi/2)**2
  const points=Array.from({length:21},(_,i)=>[i/10-1,D(i/10-1)])
  const shape=new T.Shape([[-1,0],...points,[1,0]].map(([u,d])=>new T.Vector2(u,-d)))
  f.solid(x,y-.183,0,new T.ExtrudeGeometry(shape,{depth:.192,bevelEnabled:false}).rotateX(-pi/2),pale)
  for(const v of [.062,.177,.824,.941])wire(f,points.map(([u,d])=>[x+u,y+v,d]),.016,0xccc4ad,21)
  for(let j=-6;j<=6;j++){
    const u=j/6
    f.bar(x+u,y+.476,D(u),.023,.918,.023,0xd8d4c8)
    if(j===6)continue
    wire(f,[[x+u,y+.66,D(u)],[x+u+.083,y+.795,D(u+.083)],[x+u+.166,y+.66,D(u+.166)]],.012,0xdfdaca,6)
  }
  for(const s of S){
    for(const v of [.026,.873,.941])f.bar(x+s,y+v,.245,.024,.026,.491,white)
    for(const d of [.057,.238,.441])f.bar(x+s,y+.47,d,.026,.913,.026,white)
    consoleBracket(f,x+s*.683,y-.177,.444,.197,.368)
  }
}
function oliveHouse(f){
  const C=paulGangCuts
  // Narrow cream entrance, deep red-brown slats, dark 55, blue 56,
  // then the very small two-leaf utility door/air grille at 57.
  panel(f,C[5],0xb4a892,0,.521)
  const H=f.grade(C[5][0])+C[5][3]
  for(const s of S)f.solid(14.609+s*.346,H-1.761,-.663,new T.TorusGeometry(.134,.021,5,20),0x84754f)
  roller(f,C[6],0x956c4b)
  panel(f,C[7],0x3f453b,0,.479)
  enamel(f,20.007,f.grade(20.89)+2.348,'55')
  blueShop(f)
  const {x,y,b,z,h}=recess(f,C[9],0x375b71)
  f.bar(x,y+h*.5,z,.023,h,.042,0x223848)
  f.bar(x,y+h*.5,z+.014,b,.028,.027,0x303948)
  enamel(f,x,y+h+.147,'57')
  const t=y+2.462
  annaGrate(f,x,t,.648,.847,1)
  for(const i of S)wire(f,[[x,t+.424,.157],[x+i*.294,t+.129,.157],[x+i*.253,t+.051,.157],
    [x+i*.142,t+.147,.157],[x+i*.201,t+.151,.157]],.015,0x344e5a,9)
  f.box(x,y+4.09,.071,.508,.451,.064,0x5e615d)
  f.bar(x,y+4.211,.115,.487,.083,.037,0xaea998)
  const ys=-1.219,ya=2.938,yt=7.318
  room(f,18.165,ys,2.681,2.72,3,taupe,'plain',2)
  room(f,24.081,ys,2.336,2.621,3,0x49583a,'plain',2)
  for(const x of [17.326,18.143,18.993]){
    f.bar(x,ys+.577,1.032,.036,.438,.051,iron)
    f.bar(x,ys+.631,1.139,.033,.314,.037,iron,0,.689)
  }
  windowBay(f,20.939,ys+.017,1.323,2.537,0x494a41)
  ledge(f,20.939,ys,1.942,.469)
  metal(f,19.977,21.901,ys+.012,.504,0xb9b29f,true)
  windowBay(f,16.961,ya+.089,1.143,2.434,0x625f52)
  windowBay(f,24.362,ya+.089,1.187,2.466,olive,1)
  band(f,19.771,ya-.071,13.436,.157)
  room(f,20.836,ya,4.736,2.964,6,olive,'mould',4,1.072)
  room(f,17.145,yt,2.986,2.574,4,0xada18a,'plain',3)
  room(f,24.227,yt,2.956,2.574,4,olive,'plain',3)
  windowBay(f,20.912,yt+.009,1.298,2.375,0x4e5942,1)
  band(f,20.912,yt+2.641,1.71)
  bow(f,20.912,yt+.023)
  band(f,20.817,yt-.123,10.132,.192)
  annaPipe(f,26.417,y+.024,15.838,0x7e5544)
  wire(f,[[12.761,-.613,.067],[14.882,-.686,.157],[16.116,-.469,.185],[16.291,2.079,.147],[16.897,2.379,.083]],.013,wood,14)
  wire(f,[[24.926,-1.889,.079],[25.691,-1.996,.086],[26.385,-1.977,.147],[27.326,-1.887,.143]],.019,wood,10)
  crown(f,12.971,17.092,12.84,.251)
  crown(f,17.137,26.507,11.04,.367)
  // Narrow roof step on the west side of the pink limestone house.
  for(let i=0;i<7;i++)f.box(15.021,10.988+i*.238,.037,4.001,.231,.093,i===1?dark:stone)
}
function meliton(f){
  const L=paulGangCuts[10],M=paulGangCuts[11],R=paulGangCuts[12]
  const [x,b,d,h]=M,y=f.grade(x),cap=y+h
  roller(f,L,0x878580,.61)
  panel(f,M,0x216697)
  for(const s of S){
    // Fluted pilasters and dark foot blocks, separate heading lights.
    const u=x+s*(b*.5+.206)
    f.box(u,y+1.932,.123,.314,3.186,.275,pale)
    for(let j=-2;j<=2;j++)f.bar(u+.051*j,y+1.918,.269,.017,2.554,.037,0xb6a17f)
    f.box(u,y+.192,.156,.433,.51,.32,dark)
    f.box(u,y+3.179,.181,.41,.178,.348,pale)
    f.box(u,cap+.241,.133,.259,.685,.28,pale)
    f.bar(u,cap+.334,.285,.058,.309,.048,warm)
    f.solid(x+s*.486,y+1.566,.261-d,new T.TorusGeometry(.095,.026,7,16),0x826138)
    f.bar(u+s*.477,cap+.239,.238,.214,.109,.443,iron,0,-.426)
    f.bar(u+s*.477,cap+.157,.418,.176,.096,.029,white,0,-.426)
  }
  f.box(x,cap+.268,.174,b+.153,.838,.324,pale)
  band(f,x,cap+.973,3.273,.4)
  f.bar(x,cap+.138,.283,2.14,1.016,.292,0x695748)
  f.bar(x,cap+.138,.441,2.084,.946,.073,0xf1eadc)
  text(f,x,cap+.314,.491,1.867,.369,'MELITON','#302c2b',null,'1em Georgia')
  text(f,x,cap-.004,.494,1.218,.431,'Place','#302c2b',null,'italic 1em Georgia')
  f.bar(x,cap+.174,.503,1.072,.018,.019,black)
  // The older folded feather is still visible in silhouette in 2025.
  f.bar(x-.129,cap+.817,.568,.605,.021,.028,white,.644)
  for(let j=0;j<9;j++){
    const t=j/9
    f.bar(x-.23+.365*t,cap+.766+.257*t,.571,.061,.159*Math.sin(pi*(t+.08)),.022,white,.241)
  }
  const D=recess(f,R,0x202328,.802),T0=D.y+D.H
  for(const s of S){
    const X=D.x+s*.804
    f.bar(X,D.y+D.H/2,-.112,.358,D.H,.105,navy)
    for(let j=0;j<3;j++)trim(f,X,D.y+D.H*(j+.5)/3,-.057,.287,.714,.045,mist)
  }
  f.bar(D.x,D.y+1.378,D.z+.107,1.02,1.176,.038,0x9c9d97)
  glass(f.w,f,D.x,D.y+.129,D.z+.147,1.12,D.H-.152)
  fan(f,D.x,T0,-.071,D.b,.802,0xb1afa2)
  f.bar(D.x,T0-.044,.016,D.b,.142,.164,navy)
  enamel(f,D.x,T0-.036,'60')
  for(const [u,w] of [[27.213,.143],[38.24,.187]]){
    f.box(u,2.94,.072,w,12.402,.173,pale)
    f.box(u,2.511,.117,w+.183,.211,.282,stone)
  }
  const lo=-.863,hi=4.997
  room(f,L[0],lo,2.719,2.824,4,taupe,'round',0,.907)
  room(f,R[0],lo,2.687,2.871,4,navy,'blind',0,.934)
  windowBay(f,x,lo+.132,1.102,2.322,ash,1)
  for(const u of [L[0],x,R[0]])arc(f,u,lo+2.383,.046,2.265,.681,.097,.102,stone)
  // A tiny sawn-off hood beneath the console and two spot lamps.
  for(const u of [27.407,29.906]){
    f.bar(u,-1.966,.229,.102,.074,.439,iron,0,.067)
    f.bar(u,-2.044,.407,.201,.124,.148,0x564f40,0,-.382)
    f.bar(u,-2.079,.473,.172,.098,.021,0xe8e6d9,0,-.382)
  }
  band(f,x,hi-.201,11.43,.211)
  for(const u of [L[0],R[0]]){
    windowBay(f,u,hi+.17,1.416,2.743,0x777364,1)
    for(const s of S)arc(f,u+s*.351,hi+2.435,.219,.622,.375,.039,.051,0xb2aa99)
    pediment(f,u,hi+3.075,2.155,.441,false,.228)
  }
  room(f,x,hi,4.68,3.061,6,0x517d9b,'blind',4,1.089)
  crown(f,26.546,38.492,10.35,.348)
  for(let i=0;i<8;i++)f.box(27.313+i*1.52,9.864,.192,.453,.052,.066,0xafa28e)
  wire(f,[[26.365,-1.685,.137],[28.6,-1.615,.165],[30.758,-1.523,.264],[31.391,-1.026,.238],[31.979,-.975,.145]],.014,0x604c3a,17)
  wire(f,[[33.832,-.933,.156],[34.621,-1.439,.156],[36.515,-1.961,.216],[38.469,-1.624,.098]],.013,wood,12)
}
