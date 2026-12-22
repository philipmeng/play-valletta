import * as T from 'three'
import {surface,glass} from './storefront.js'

// Looking from Republic Street towards St Frederick Street the lower,
// whitewashed wall is on the left. All distances here use the original
// St Christopher Street frame of the Messina/Marina block.
const photo=points=>['de-stone',960,1543,points]
const reverse=points=>['pm-balcony',2592,1936,points]
const dark=0x2b302c,iron=0x26282a,green=0x1b302a,trim=0x34493c
const chalk=0xf0eadd,sand='stone',pale='light',ash=0xb69f84,wood=0x32271f
const sides=[-1,1],{PI,sin,cos}=Math
const V=(...v)=>new T.Vector3(...v)
function rod(f,a,b,r,paint=iron,n=6){
  const p=V(...a),q=V(...b),u=q.clone().sub(p),c=p.lerp(q,.5)
  const g=new T.CylinderGeometry(r,r,u.length(),n,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),u.normalize()))
  f.solid(c.x,c.y,c.z,g,paint)
}
function ring(f,u,y,d,r,t,c,side=false){
  const g=new T.TorusGeometry(r,t,5,10)
  if(side)g.rotateY(PI/2)
  f.solid(u,y,d,g,c)
}
function edge(f,u,y,d,b,h,t,z,m){
  for(const s of sides){
    f.box(u+s*b/2,y+h/2,d,t,h+t,z,m)
    f.box(u,y+(1+s)*h/2,d,b,t,z,m)
  }
}
function arch(f,x,y,r,rise,t,d,paint){
  const a=new T.Shape()
  a.absellipse(0,0,r+t,rise+t,0,PI,false)
  a.lineTo(-r,0);a.absellipse(0,0,r,rise,PI,0,true);a.closePath()
  f.solid(x,y,.102,new T.ExtrudeGeometry(a,{depth:d-.102,curveSegments:16,bevelEnabled:false}),paint)
  for(const s of sides){
    const g=f.grade(x)-.174
    f.box(x+s*(r+t/2),(g+y)/2,(.102+d)/2,t,y-g,d-.102,paint)
  }
}
function lamp(f,u,y,d,r=1){
  const {box,column}=f
  box(u,y-.169,.198,.109,.288,.119,iron)
  box(u,y-.113,d/2+.069,.046,.041,d-.128,iron)
  rod(f,[u,y-.269,.226],[u,y-.115,d-.07],.014)
  ring(f,u,y-.189,.293,.058,.011,iron,true)
  const k=.192*r
  column(u,y+.037,d,k,k*.668,k*1.74,0xe5ddc6,4)
  column(u,y+k*1.173,d,k*.288,k*1.274,k*.539,iron,4)
  column(u,y+k*.92,d,k*1.247,k*1.247,.038,iron,4)
  column(u,y-k*.774,d,k*.749,k*.571,.033,iron,4)
  for(let i=0;i<4;i++){
    const a=i*PI/2,dx=k*cos(a),dz=k*sin(a)
    rod(f,[u+.669*dx,y-.81*k,d+.669*dz],[u+dx,y+.957*k,d+dz],.014)
  }
  f.ball(u,y+k*1.543,d,.046,.052,.046,iron)
  f.ball(u,y-.983*k,d,.031,.053,.032,iron)
}
function hood(f,x,y,b){
  for(const [v,z,w,t,m] of [[.034,.237,.043,.073,pale],[.114,.25,.159,.089,sand],
    [.219,.304,.331,.127,'dark'],[.323,.344,.445,.084,sand]]){
    f.box(x,y+v,z*.539,b+w,t,z,m)
  }
}
const sash=photo([258,574,319,612,313,830,258,813])
const florals=reverse([1116,421,1260,342,1254,777,1101,810])
// The end lights have tall leaded panes beneath the pale transom.
// Build the stone rebates and glazing bars independently of the photograph.
function high(w,f,x,y,b,h,light=false){
  const paint=light?trim:0xb6aa96
  f.box(x,y+h*.5,.079,b+.24,h+.18,.125,0x544839)
  surface(f,light?sash:florals,x,y,.155,b,h)
  edge(f,x,y,.163,b+.098,h+.092,.128,.221,sand)
  edge(f,x,y,.197,b,h,.066,.089,paint)
  glass(w,f,x,y+.029,.235,b-.063,h-.052)
  f.box(x,y+h/2,.238,.048,h,.047,paint)
  for(const t of (light?[.29,.67]:[.684,.843]))f.box(x,y+h*t,.24,b,.036,.044,paint)
  if(!light)for(const s of sides)f.box(x+s*b*.252,y+h*.838,.245,.027,h*.318,.035,paint)
  f.box(x,y-.101,.183,b+.335,.093,.352,pale)
  hood(f,x,y+h+.093,b+.26)
}
function grating(f,x,y,b,h,belly=false){
  const {box}=f
  box(x,y+h*.5,.114,b+.18,h+.155,.111,0x504835)
  edge(f,x,y,.168,b+.113,h+.087,.128,.184,pale)
  if(belly)surface(f,photo([552,1149,572,1154,576,1275,552,1273]),x,y,.178,b,h)
  else surface(f,photo([284,951,315,965,316,1095,284,1083]),x,y,.178,b,h)
  const extra=belly?.16:.028
  const r=Math.max(5,Math.round(b/.164))
  for(let i=0;i<=r;i++){
    const a=x+(i/r-.5)*b
    rod(f,[a,y,.236+extra],[a,y+h,.236],.014)
  }
  const rows=Math.round(h/.203)
  for(let i=0;i<=rows;i++){
    const t=i/rows
    box(x,y+t*h,.236+(1-t)*extra,b+.083,.021,.029,iron)
  }
  for(const a of sides)for(const t of [0,.493,.93]){
    const z=.237+extra*(1-t)
    box(x+a*b*.5,y+t*h,(.181+z)/2,.023,.031,z-.155,iron)
  }
}
function entry(f,x,b,h,rise,main=false){
  const {grade,box}=f,y=grade(x)+.152,t=y+h,r=b/2
  box(x,y+h/2,.118,b+.079,h+.011,.112,0x202322)
  f.solid(x,t,.173,new T.CircleGeometry(r,32,0,PI).scale(1,rise/r,1),0x191e1c)
  arch(f,x,t,r,rise,.202,main?.384:.303,pale)
  arch(f,x,t,r+.174,rise+.174,.067,main?.41:.346,sand)
  box(x,y-.121,.251,b+.356,.227,.539,sand)
  box(x,y-.036,.248,b+.309,.071,.507,pale)
  box(x,t-.014,.176,b+.031,.116,.131,wood)
  for(const s of sides){
    const u=x+s*b*.241
    box(u,y+h/2,.178,b*.475,h-.082,.067,wood)
    for(const [v,z] of [[.064,.369],[.483,.445]]){
      box(u,y+(v+z/2)*h,.207,b*.374,z*h,.021,0x221e1a)
      edge(f,u,y+v*h,.219,b*.376,z*h,.041,.039,0x493b30)
    }
    box(x+s*.102,y+1.274,.231,.077,.231,.031,0x9a855b)
    f.ball(x+s*.102,y+1.275,.274,.041,.045,.045,0xb9a586)
  }
  if(!main)return
  // The small pale oval is still visible above the fanlight in both
  // angles. Draw it separately from the masonry and the dark lintel.
  const disc=new T.CircleGeometry(.356,30).scale(1,.904,1)
  f.solid(x,t+.372,.198,disc,0xe6dbc4)
  const mesh=new T.CircleGeometry(.326,26).scale(1,.912,1),uv=mesh.attributes.uv
  for(let i=0;i<uv.count;i++){
    const a=uv.getX(i)-.5,v=uv.getY(i)-.5
    uv.setXY(i,(453.7+15*a-8*v)/960,1-(1154+12*a-43*v)/1543)
  }
  f.solid(x,t+.372,.201,mesh,'de-stone')
  for(const s of sides){
    lamp(f,x+s*1.49,y+2.419,.721,1.03)
    box(x+s*1.004,y+.259,.267,.321,.595,.264,sand)
  }
  // Letters and dark circular door-number enamel are separate details.
  surface(f,photo([407,1205,423,1209,423,1230,407,1227]),x-1.912,y+1.679,.15,.449,.366)
  f.solid(x+r+.095,y+1.618,.401,new T.CircleGeometry(.106,16).scale(1,.726,1),iron)
  if(typeof document!=='undefined'){
    const c=document.createElement('canvas');c.width=256;c.height=128
    const g=c.getContext('2d')
    g.fillStyle='#322e29';g.fillRect(0,0,256,128)
    g.fillStyle='#f5e8cd';g.font='bold 88px Georgia,serif';g.textAlign='center';g.fillText('143',128,95)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    f.solid(x+r+.095,y+1.618,.403,new T.PlaneGeometry(.156,.083),
      new T.MeshStandardMaterial({map,name:'Palazzo Marina · 143'}))
  }
}

// A moulded limestone block carries a scroll with a recessed centre.
// On the two end brackets the complete carved side is visible obliquely.
function consoleBlock(f,x,y,depth,end=0){
  const s=new T.Shape(),b=.309
  s.moveTo(.071,0);s.lineTo(depth,0);s.lineTo(depth,-.297)
  s.lineTo(depth*.87,-.321);s.quadraticCurveTo(depth*.84,-.479,depth*.62,-.466)
  s.bezierCurveTo(depth*.294,-.442,depth*.441,-.821,.163,-.818)
  s.lineTo(.075,-.819);s.closePath()
  const g=new T.ExtrudeGeometry(s,{bevelEnabled:false,depth:b,curveSegments:5})
    .rotateY(-PI/2).translate(b/2,0,0)
  f.solid(x,y,0,g,sand)
  f.box(x,y-.042,depth*.524,.426,.107,depth+.079,pale)
  f.box(x,y-.274,depth*.521,.373,.074,depth+.039,pale)
  f.ball(x,y-.423,depth*.863,.091,.097,.102,sand,6)
  f.ball(x,y-.845,.202,.071,.089,.076,pale,6)
  if(end){
    const side={solid(a,h,z,obj,m){
      obj.rotateY(end*PI/2)
      f.solid(x+end*z,h,depth*.532-end*a,obj,m)
    }}
    surface(side,reverse([766,1186,861,1211,862,1277,763,1255]),0,y-.281,b*.5+.003,depth-.081,.236)
    ring(f,x+end*.17,y-.599,.284,.141,.031,pale,true)
    ring(f,x+end*.174,y-.602,.285,.073,.025,ash,true)
    for(let j=0;j<5;j++){
      f.ball(x+end*.159,y-.316-j*.031,.34+j*.091,.044,.037,.076,pale,5)
    }
  }
}
function gallery(w,f,a,b,y){
  const {box}=f,c=(a+b)/2,width=b-a,d=1.081,h=2.851,base=.842,top=2.183
  box(c,y+h/2,d*.502,width,h,d,green)
  // The oblique reverse photograph shows the entire bank of windows.
  // Keep the two end lights out of that projection, including the flags.
  const n=16
  for(let i=0;i<4;i++){
    const u=a+width*(i+.5)/4
    surface(f,reverse([499,931,751,761,750,977,500,1119]),u,y+base,d+.015,width/4,h-base)
    glass(w,f,u,y+base,d+.024,width/4-.018,h-base-.036)
  }
  for(let i=0;i<n;i++){
    const u=a+width*(i+.5)/n,k=width/n
    surface(f,reverse([587,1072,650,1035,649,1194,586,1221]),u,y+.134,d+.018,k-.113,.595)
    edge(f,u,y+.142,d+.039,k-.121,.597,.028,.054,trim)
    if(i%2===1)box(u-k*.5+.066,y+1.399,d+.091,.019,.207,.041,ash)
  }
  for(let i=0;i<=n;i++)box(a+width*i/n,y+h/2,d+.045,i%2?.062:.087,h,.087,green)
  for(const s of sides){
    const x=s<0?a:b
    const end={solid(a,t,z,obj,m){
      obj.rotateY(s*PI/2);f.solid(x+s*z,t,d*.505-s*a,obj,m)
    }}
    const panes=s<0?photo([427,799,475,800,474,888,425,888]):
      reverse([807,787,894,809,874,977,791,940])
    surface(end,panes,0,y+base,.017,d-.103,h-base-.084)
    for(const t of [.085,d-.043])box(x,y+h/2,t,.105,h,.105,green)
    for(const t of [.121,.736,base,top,h-.069])box(x,y+t,d/2,.113,.087,d,green)
    for(const t of [.138,d-.132])box(x+s*.03,y+.433,t,.055,.611,.032,trim)
  }
  for(const t of [.069,.763,base,top,top+.073,h-.042])box(c,y+t,d+.062,width+.108,.076,.11,green)
  for(const [v,t,extra,m] of [[-.162,.163,.051,sand],[-.069,.069,.086,pale],
    [.013,.087,.131,green],[h,.091,.141,trim],[h+.098,.113,.179,green],[h+.184,.047,.247,iron]]){
    box(c,y+v,d*.529,width+extra,t,d+extra,m)
  }
  for(let i=0;i<82;i++)box(a-.069+i*(width+.138)/81,y+h+.179,d+.183,.038,.049,.113,0x3c3c36)
  // The arch under the gallery places the doorway between two supports.
  for(const [j,x] of [a+.187,28.943,31.295,32.459,33.578,34.713,35.874,37.077,38.179,b-.189].entries()){
    consoleBlock(f,x,y-.236,1.02,j===0?-1:j===9?1:0)
  }
}

// Project the fabric only, without the sky between the two poles. A loose
// lower edge, deep folds and a forward rake let the flags read side-on.
function flag(f,x,y,orange){
  const pole=0x9c9e97,run=3.376,rise=2.379,d=1.17
  rod(f,[x,y,d],[x,y+rise,d+run],.041,pole,9)
  rod(f,[x,y+rise+.052,d+run-.073],[x,y+rise-.061,d+run+.082],.061,pole)
  f.box(x,y+.04,d-.039,.183,.186,.145,iron)
  const g=new T.PlaneGeometry(1,1,17,14),{position,uv}=g.attributes
  // On the flags the first edge follows the pole, the fly hangs free.
  const q=orange?[433,659,540,790,371,944,351,894]:[58,1066,173,1161,124,1309,25,1271]
  for(let i=0;i<uv.count;i++){
    const u=uv.getX(i),v=1-uv.getY(i),t=.948-u*.361
    const ripple=sin(v*2.76+u*12.2+.61),twist=sin(v*4.55+u*7.1)
    position.setXYZ(i,v*(.324+.153*ripple+.066*twist),t*rise-.067-v*(1.873+.087*twist),
      d+t*run+v*(.279+.088*ripple-.141*u))
    const at=k=>(1-v)*((1-u)*q[k]+u*q[2+k])+v*((1-u)*q[6+k]+u*q[4+k])
    uv.setXY(i,at(0)/2592,1-at(1)/1936)
  }
  g.computeVertexNormals()
  f.solid(x,y,0,g,'pm-balcony')
}

function openBalcony(f,x,y){
  const {box}=f
  for(const [v,t,w,d,m] of [[-.231,.097,1.951,.653,sand],[-.131,.118,2.064,.711,pale],[-.027,.097,2.127,.772,sand]]){
    box(x,y+v,d/2+.038,w,t,d,m)
  }
  for(const a of [-.69,0,.69]){
    const u=x+a
    box(u,y-.421,.36,.211,.298,.569,sand)
    ring(f,u,y-.489,.371,.154,.062,pale,true)
    f.ball(u,y-.469,.636,.095,.093,.056,pale)
    for(let j=0;j<6;j++){
      const p=j*PI/3
      f.ball(u+.072*sin(p),y-.467+.072*cos(p),.665,.043,.043,.033,sand,5)
    }
  }
  for(const t of [.063,.911,1.036]){
    const r=t===1.036?.048:.035
    box(x,y+t,.762,2.113,r,r,iron)
    for(const s of sides)box(x+s*1.037,y+t,.466,r,r,.628,iron)
  }
  for(let i=-4;i<=4;i++){
    const a=x+i*.229
    box(a,y+.522,.762,.022,1.034,.029,iron)
    if(i===4)continue
    const b=a+.115
    for(const h of [.173,.762])ring(f,b,y+h,.766,.088,.013,iron)
    for(const s of sides){
      rod(f,[b,y+.269,.76],[b+s*.105,y+.465,.76],.014)
      rod(f,[b,y+.666,.76],[b+s*.105,y+.465,.76],.014)
    }
  }
  for(const s of sides){
    for(const d of [.198,.466,.753])box(x+s*1.037,y+.541,d,.037,1.062,.037,iron)
    for(const h of [.211,.511,.814])for(const d of [.323,.61])ring(f,x+s*1.041,y+h,d,.125,.014,iron,true)
  }
}

function cornerLight(f,x,y){
  // A long round-ended street luminaire cantilevers from the corner.
  rod(f,[x,y,.113],[x,y+.754,.444],.034,iron)
  rod(f,[x,y+.754,.444],[x,y+.968,1.526],.034,iron)
  f.box(x,y+.964,1.561,.417,.11,.19,0xb1a994)
  f.box(x,y+.917,1.568,.337,.062,.161,0xe8e3c6)
  f.box(x,y,.124,.156,.331,.115,iron)
}

export function palazzoMarina(w,f,top){
  const {grade,box,L}=f,step=23.15,roof=top-3.8,deck=roof-4.536
  const mantel=top-9.047
  // The real roof break falls well beyond the end of the ochre wash
  // at no. 141. Continue the tall, simpler return as far as the joint.
  for(const [a,b,high,line] of [[10.5,step,top,mantel],[step,L,roof,deck-.162]]){
    const c=(a+b)/2,base=Math.min(grade(a),grade(b))-.437
    box(c,(line+base)/2,.034,b-a,line-base,.089,chalk)
    // Bare plaster between the shallow arches. Reverse alternate strips
    // so the fine mottling joins continuously along the whole frontage.
    const n=Math.round((b-a)/3.86),span=(b-a)/n
    for(let j=0;j<n;j++){
      const p=j%2?149:74,q=j%2?74:149
      surface(f,photo([p,919,q,919,q,1119,p,1119]),a+(j+.5)*span,base,.082,span+.002,line-base-.157)
    }
    for(const [v,t,d,m] of [[-.104,.133,.219,pale],[.023,.118,.297,sand],[.108,.049,.342,pale]])
      box(c,line+v,.078,b-a,t,d,m)
    for(const [v,t,d,m] of [[-.422,.154,.197,sand],[-.272,.113,.238,'dark'],[-.179,.111,.308,sand],
      [-.066,.125,.387,pale],[.019,.083,.469,'dark']])box(c,high+v,d*.439,b-a,t,d,m)
    box(b-.145,(line+high)/2,.063,.291,high-line,.151,sand)
  }
  // Low service doors between the arched entrance of 141 and the flags.
  // Direct views agree on one flat and two shallow vaulted heads.
  for(const [j,x] of [12.613,17.734,20.98].entries()){
    const g=grade(x)
    if(!j){
      const height=2.67
      box(x,g+height/2,.146,1.336,height,.141,wood)
      edge(f,x,g+.087,.181,1.528,height,.21,.274,pale)
      box(x,g+.086,.243,1.798,.161,.471,pale)
      for(const a of sides){
        for(const t of [.273,1.481])edge(f,x+a*.331,g+t,.226,.512,.904,.053,.048,0x4b3527)
        f.ball(x+a*.134,g+1.39,.261,.044,.046,.038,ash)
      }
    }else if(j===1)entry(f,x,1.984,2.408,.395)
    if(j!==2)grating(f,x,mantel-1.852,j?.731:1.093,j?1.277:1.474)
    high(w,f,x,mantel+.277,1.362,2.72,true)
    high(w,f,x,top-4.013,1.287,2.159,true)
  }
  for(const x of [10.634,20.134,step+.191]){
    const low=grade(x)+.21,H=top-(x>step?4.169:.387)
    f.column(x,(H+low)/2,.155,.028,.028,H-low,0x847664,7)
    for(let q=low+.352;q<H;q+=1.42)box(x,q,.156,.113,.041,.058,ash)
    box(x,mantel+.218,.157,.173,.219,.171,pale)
  }
  lamp(f,20.101,mantel-.15,.977,1.206)
  const sign=grade(20.132)+1.736
  box(20.132,sign+.333,.215,.36,.688,.046,iron)
  surface(f,photo([198,1139,217,1145,218,1202,196,1197]),20.132,sign,.241,.345,.667)
  // The cream wash and last shallow arch continue onto the low wall.
  entry(f,25.383,1.854,2.498,.351)
  high(w,f,25.383,deck+.259,1.545,3.043)
  grating(f,24.31,deck-2.176,.588,1.609)
  lamp(f,23.926,deck-.193,1.196,1.261)
  // Main entrance with its pair of wall lamps and small bronze work.
  entry(f,30.114,1.793,3.306,.819,true)
  for(const [j,x] of [33.941,37.767,42.719].entries()){
    const bottom=grade(x)+.917
    grating(f,x,bottom,1.365,2.742,true)
    hood(f,x,bottom+2.845,1.452)
    if(j<2){
      box(x+1.294,bottom+.71,.128,.238,.786,.106,0x535042)
      for(const a of [-.236,-.065,.106,.277])
        box(x+1.294,bottom+.71+a,.194,.198,.128,.03,0xb0aa93)
    }
  }
  for(const x of [30.114,33.941,37.767])high(w,f,x,deck+.284,1.424,3.089)
  gallery(w,f,27.894,39.471,deck)
  flag(f,27.968,deck+.207,false)
  flag(f,39.419,deck+.207,true)
  high(w,f,42.719,deck+.065,1.443,3.224)
  openBalcony(f,42.719,deck)
  cornerLight(f,L-.445,deck+1.429)
  // Sloping service wire, small distribution box and lamp feed.
  box(L-1.323,deck+1.094,.161,.284,.411,.228,0x625f55)
  rod(f,[L-1.323,deck+1.293,.147],[L-1.323,roof-.934,.147],.016,iron)
  rod(f,[L-1.323,roof-.934,.147],[L-.445,roof-.934,.147],.016,iron)
  rod(f,[L-.445,roof-.934,.147],[L-.445,deck+1.429,.147],.016,iron)
  for(const [x,width,d] of [[12.613,1.883,.477],[17.734,2.353,.535],
    [25.383,2.337,.535],[30.114,2.341,.539],[33.941,1.477,.411],[37.767,1.477,.411],[42.719,1.477,.411]]){
    w.block(...f.at(x,d*.5),width,d,f.yaw)
  }
  return L
}
