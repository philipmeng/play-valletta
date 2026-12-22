// Palazzo de La Salle, 219 Republic Street and the higher building at 221.
// Coordinates are measured on the unmodified Commons plates listed in
// planning/arts-front.md. Positive u runs downhill towards St Nicholas.
import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'

const pale='light',stone='stone',worn='dark',iron=0x262726,bronze=0x79604d
const green=0x172a25,coal=0x212627,dove=0xb4ad9d,gold=0xb59855,cream=0xe0c99b
const pair=[-1,1]
const photo=(name,W,H)=>points=>[name,W,H,points]
const door=photo('ms-portal',1280,853),look=photo('ms-oculus',960,1285)
const slope=photo('ms-palazzo',1280,2276),end=photo('ms-corner',1280,956)
const sash=look([625,258,738,207,771,409,652,453])
const westSash=slope([323,807,398,849,398,1108,323,1083])
const eastSash=slope([773,1036,809,1057,810,1226,774,1211])
const longSash=look([324,404,405,366,416,581,321,618])
const lintel=look([587,220,757,145,762,168,591,246])
const pane=door([954,202,977,200,978,311,954,309])
const screen=door([955,349,1032,345,1036,436,956,443])
const distress=door([1060,365,1185,363,1184,528,1060,533])
const knobs=door([173,398,239,398,238,530,174,533])
const creamLight=end([517,535,549,517,549,573,519,590])
const cornerGlass=end([554,510,585,492,585,557,554,572])

function line(f,points,r=.016,c=iron,segments=12){
  const track=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(track,segments,r,4,false),c)
}
function course(f,x,y,b,d=.352,c=stone){
  const {box}=f
  for(const [h,w,t,z,m] of [[-.179,-.171,.096,.47,c],[-.103,-.063,.063,.631,pale],
    [-.035,0,.089,.79,c],[.022,.084,.044,.96,pale],[.068,.122,.057,1,c]]){
    box(x,y+h,d*z*.474,b+w,t,d*z,m)
  }
}
function woodPanel(f,x,y,d,b,h,m,edge=0x554432){
  f.box(x,y,d,b,h,.034,edge)
  f.box(x,y,d+.022,b-.057,h-.057,.036,m)
  f.box(x,y,d+.044,b-.115,h-.121,.026,m)
}
function leaves(f,x,b,d,h,paint,style){
  const {box,grade}=f,g=grade(x),z=-d+.046,greenPair=style==='knockers'
  const fan=['white','pointed'].includes(style),low=fan?h-.551:h-.107
  box(x,g+.013,-d/2,b+.049,.213,d+.267,pale)
  box(x,g+.061,.112,b+.135,.114,.172,stone)
  box(x,g+h/2,z-.021,b,h,.021,0x1a1916)
  for(const s of pair){
    const left=x+s*b*.245
    box(left,g+low*.51,z,b*.479,low-.02,.044,paint)
    if(greenPair)surface(f,knobs,left,g+.166,z+.025,b*.455,low-.229)
    for(const [cy,t] of [[.204,.255],[.557,.336],[.85,.178]]){
      woodPanel(f,left,g+low*cy,z+.038,b*.373,low*t,paint,greenPair?0x10221b:0x4a3a2b)
    }
    const kx=greenPair?left:x+s*.074
    if(greenPair||s===1){
      const ky=g+(greenPair?1.642:1.181)
      f.ball(kx,ky,z+.112,.031,.046,.037,gold,6)
      f.solid(kx,ky-.059,z+.113,new T.TorusGeometry(.051,.01,5,11).scale(1,1.364,1),gold)
    }
    box(x+s*(b/2-.033),g+low*.506,z+.069,.066,low,.061,paint)
    for(const v of [.16,.78])box(x+s*(b/2-.089),g+low*v,z+.091,.119,.029,.031,bronze)
  }
  box(x,g+low*.5,z+.072,.039,low,.062,paint)
  box(x,g+low,z+.071,b,.094,.092,paint)
  if(fan){
    const head=g+low+.026
    for(let i=-3;i<=3;i++){
      const p=i*b*.121
      box(x+p,head+.181,z+.058,.022,.377,.023,iron)
      f.solid(x+p,head+.229,z+.072,new T.TorusGeometry(b*.06,.009,4,10).scale(1,1.743,1),dove)
    }
    for(const s of pair)box(x+s*(b/2+.088),g+h*.456,.115,.184,h*.966,.237,pale)
    arc(f,x,g+h-.285,.091,b,.391,.174,.228,pale)
    arc(f,x,g+h-.285,.21,b+.167,.476,.035,.092,stone)
  }
}

function corbel(f,x,y,d,h,width,angle=0){
  const s=new T.Shape()
  s.moveTo(0,0);s.lineTo(d,0);s.lineTo(d,-h*.211)
  s.bezierCurveTo(d,-h*.429,d*.737,-h*.365,d*.626,-h*.424)
  s.bezierCurveTo(d*.326,-h*.533,d*.503,-h*.782,d*.271,-h*.866)
  s.lineTo(d*.267,-h);s.lineTo(.008,-h);s.closePath()
  const place=(g,u,v,k,c)=>{
    g.translate(u,v,k);g.rotateY(angle);f.solid(x,y,.012,g,c)
  }
  const a=new T.ExtrudeGeometry(s,{depth:width,bevelEnabled:false,curveSegments:5})
  place(a.rotateY(-Math.PI/2),width/2,0,0,stone)
  for(const sign of pair){
    for(const [r,q,z]of [[.124,.198,.837],[.066,.199,.837],[.093,.766,.27]]){
      const t=new T.TorusGeometry(r*h,.022,4,12,Math.PI*1.84).rotateY(sign*Math.PI/2)
      place(t,sign*(width/2+.006),-h*q,z*d,pale)
    }
  }
  for(const [q,z,b,t,dep] of [[.047,.468,1.38,.095,1.024],[.899,.157,1.1,.079,.319],[.974,.132,.944,.074,.281]]){
    place(new T.BoxGeometry(width*b,t*h,dep*d),0,-q*h,d*z,pale)
  }
}
function upperShutters(f,x,y,h,ornate,long=false){
  const {box}=f,b=long?1.797:1.639
  box(x,y+h/2,.051,b+.146,h+.136,.101,0x423c33)
  const sample=long?longSash:x<14?westSash:x>23&&x<28?eastSash:sash
  surface(f,sample,x,y,.108,b,h)
  for(const s of pair){
    for(const [o,z,w,m]of [[.047,.142,.066,pale],[.129,.101,.092,stone],[.227,.064,.089,pale]]){
      box(x+s*(b/2+o),y+h/2,z,w,h+.216,z*1.67,m)
    }
    for(const q of [.017,.477])box(x+s*q*b,y+h/2,.139,.056,h,.072,0x25312e)
    const n=long?4:3
    for(let j=0;j<n;j++){
      const u=x+s*b*.247,v=y+j*h/n
      box(u,v+.019,.146,b*.498,.056,.085,0x2b3432)
      for(const k of [.129,.895])box(u+s*b*.197,v+k*h/n,.181,.097,.027,.045,0x3c403b)
    }
  }
  for(const [v,z,t,a] of [[.027,.167,.089,.196],[.124,.126,.078,.317],[.221,.097,.114,.481]])
    box(x,y+h+v,z,b+a,t,z*1.659,pale)
  if(!long)course(f,x,y-.095,b+.653)
  if(!ornate)return
  // Alternating heads and fleurs-de-lis over the five older openings.
  const crest=b+.546
  box(x,y+h+.411,.103,crest,.328,.182,stone)
  surface(f,lintel,x,y+h+.249,.205,crest,.346,
    (s,t)=>.082*Math.sin(Math.PI*t)*(.135+.865*Math.sin(s*9*Math.PI)**2))
}
function bowedGrate(f,x,y,b,h){
  // Closed at the top, with bent iron staves returning to the sill.
  const {box}=f,n=8
  const z=t=>.197+.327*Math.min(1,Math.max(0,(.796-t)/.573))
  for(let k=0;k<=n;k++){
    const a=x+b*(k/n-.5)
    for(const [lo,hi]of [[0,.223],[.223,.796],[.796,1]]){
      const dv=z(hi)-z(lo),dy=(hi-lo)*h
      box(a,y+(lo+hi)*h/2,(z(lo)+z(hi))/2,.027,Math.hypot(dv,dy),.035,iron,0,Math.atan2(dv,dy))
    }
    box(a,y+.016,.329,.031,.033,.401,iron)
  }
  for(let i=0;i<12;i++){
    const t=(i+.241)/12,a=z(t),level=y+t*h
    box(x,level,a+.016,b+.082,.028,.033,iron)
    for(const s of pair)box(x+s*(b/2+.022),level,a*.54,.027,.027,a,iron)
  }
}
function lights(f,x,y,b,h,style='plain'){
  const {box}=f,full=style==='bow',bars=style==='cellar'
  box(x,y+h/2,.061,b+.09,h+.098,.11,0x3d382e)
  for(const s of pair){
    const u=x+s*b*.249
    surface(f,pane,u,y+.037,.125,b*.476,h-.098)
    for(const q of [.013,.48])box(x+s*b*q,y+h/2,.147,.051,h,.064,green)
    if(!bars)for(const q of [.051,.128])box(x+s*(b/2+q),y+h/2,.096+q*.196,.078,h+.162,.153,pale)
  }
  for(const t of [.029,.415,.817,.98])box(x,y+h*t,.15,b,.039,.062,green)
  if(!bars)for(let j=0;j<3;j++)box(x,y+h+.051+j*.067,.167-.021*j,b+.119+j*.147,.074,.173,pale)
  if(style!=='flush')box(x,y-.068,.125,b+.282,.132,.316,stone)
  if(full||style==='flush')bowedGrate(f,x,y,b+.066,h)
  if(bars)for(let i=-2;i<=2;i++)box(x+i*b*.191,y+h/2,.194,.024,h,.033,iron)
}
function shutterPair(f,x,y,b,h){
  f.box(x,y+h/2,.064,b+.057,h+.042,.084,0x1f241f)
  surface(f,screen,x,y,.116,b,h)
  for(const a of [-.474,0,.474])f.box(x+b*a,y+h/2,.142,.054,h,.064,green)
  for(const k of [.019,.498,.981])f.box(x,y+h*k,.153,b,.046,.074,green)
}
function lamp(f,x,y){
  const {box}=f
  box(x,y+.411,.127,.078,.418,.13,iron)
  box(x,y+.437,.544,.039,.043,.993,iron)
  line(f,[[x,y+.43,.221],[x,y+.574,.289],[x,y+.508,.396],[x,y+.446,.352],
    [x,y+.561,.216],[x,y+.671,.382],[x,y+.489,.586],[x,y+.568,.704],[x,y+.422,.848]],.021,iron,24)
  f.column(x,y+.361,.943,.022,.048,.164,iron)
  f.column(x,y+.219,.943,.085,.344,.189,iron,4)
  f.column(x,y-.123,.943,.303,.204,.492,0xb7ad93,4)
  for(const a of [[1,0],[-1,0],[0,-1],[0,1]]){
    box(x+.26*a[0],y-.114,.943+a[1]*.26,.026,.507,.026,iron,-.209*a[0],.209*a[1])
  }
  f.column(x,y-.378,.943,.228,.221,.066,iron,4)
}
function portal(f,x,y,top){
  const {box}=f,v=y+5.928,r=1.207
  // The existing clear opening, vault and the stairs behind it remain
  // continuously visible from the arts-entrance comparison.
  box(x,y+4.209,.141,3.624,.467,.292,0xddd9cf)
  for(const s of pair)for(const [dx,d,b,t,m]of [[1.69,.119,.202,.277,0xdcd8d2],[1.521,.179,.124,.159,0xf2eee8],[1.802,.098,.068,.194,0xbbb6ac]]){
    box(x+s*dx,y+2.128,d,b,4.393,t,m)
  }
  for(const [h,b,d,c]of [[3.989,2.79,.323,0xe9e6d9],[4.086,3.133,.304,0xe6e2dd],[4.391,3.648,.242,0xf1eee5]]){
    box(x,y+h,d,b,.091,.116,c)
  }
  const shadow=new T.CircleGeometry(r,48)
  const uv=shadow.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(574+uv.getX(i)*136)/1280,1-(158+123*(1-uv.getY(i)))/853)
  f.solid(x,v,.081,shadow,'ms-portal')
  for(const [radius,depth,thickness,c] of [[1.253,.191,.139,stone],[1.319,.289,.077,pale],[1.182,.224,.041,0x96805d]]){
    f.solid(x,v,depth,new T.TorusGeometry(radius,thickness,6,42),c)
  }
  for(const s of pair)for(let j=-6;j<=6;j++){
    const a=.174*j,len=2*Math.sqrt(1.153**2-a*a),angle=s*.601
    box(x+Math.cos(angle)*a,v+Math.sin(angle)*a,.112+.009*s,.019,len,.022,iron,angle)
  }
  for(const s of pair){
    const a=x+s*1.558
    corbel(f,a,y+7.678,.633,1.134,.369)
    for(let k=-1;k<=1;k++)f.solid(a+k*.137,y+6.428,.136,new T.ConeGeometry(.103,.157,4).rotateY(.783),pale)
    box(a,y+6.355,.139,.49,.063,.28,stone)
  }
  corbel(f,x,y+7.816,.612,.625,.373)
  course(f,x,y+8.038,4.311,.851)
  box(x,y+7.676,.121,3.939,.251,.249,stone)
  box(x,y+7.531,.161,3.816,.078,.341,pale)
  const crest=top-3.692
  box(x,crest+.894,.107,1.883,1.988,.164,pale)
  surface(f,look([329,223,399,183,403,272,328,312]),x,crest,.199,1.714,1.775,
    (a,b)=>.177*Math.sin(a*Math.PI)*Math.sin(b*Math.PI))
  for(const s of pair)box(x+s*.906,crest+.879,.184,.053,1.911,.09,stone)
  box(x+2.758,y+2.538,.132,1.946,.592,.143,pale)
  surface(f,door([781,405,889,399,893,431,782,433]),x+2.758,y+2.264,.211,1.893,.547)
  for(const s of pair)for(const k of pair)f.ball(x+2.758+s*.932,y+2.535+k*.213,.228,.019,.019,.013,iron,6)
  lamp(f,x+2.861,y+4.816)
  const circle=new T.CircleGeometry(.088,16)
  const uv2=circle.attributes.uv
  for(let i=0;i<uv2.count;i++)uv2.setXY(i,(716+uv2.getX(i)*13)/1280,1-(367+14*(1-uv2.getY(i)))/853)
  f.solid(x+1.316,y+3.246,-.146,circle.rotateY(-Math.PI/2),'ms-portal')
}

// The bedrooms of the adjoining house have linked boxes, independent
// Juliet balconies, and a pair of small glazed rooms above the lower doors.
function timber(f,w,x,y,b,h,d,paint,palace=false,open=false){
  const {box}=f,n=palace?5:4,sill=h*.361,high=h*.758
  const trim=palace?0x192324:paint
  box(x,y+h*.5,d*.478,b,h,d*.941,paint)
  for(const s of pair){
    const a=x+s*b*.49
    box(a,y+h*.626,d*.51,.038,h*.569,d*.899,palace?0x423c34:0x615e50)
    for(const q of [.081,.881])box(a,y+h*.666,d*q,.071,h*.591,.082,trim)
    for(const q of [sill,high,h*.928])box(a,y+q,d*.508,.062,.067,d*.909,trim)
    if(!palace){
      box(a,y+sill*.5,d*.5,.071,sill*.683,d*.743,paint)
      box(a+s*.014,y+sill*.5,d*.5,.069,sill*.568,d*.627,paint)
    }
  }
  if(w)glass(w,f,x,y+sill,d+.002,b-.071,h*.56)
  const z=d-.023
  for(let i=0;i<n;i++){
    const u=x+b*((i+.5)/n-.5),wid=b/n
    surface(f,i%2?creamLight:cornerGlass,u,y+sill,z,wid-.012,h*.569)
    if(open&&i>1){
      box(u,y+(high+sill)*.5,z+.013,wid-.049,high-sill,.021,0x282824)
      const tall=.853*(high-sill),pitch=-.787
      const a=y+high-Math.cos(pitch)*tall/2,k=d-Math.sin(pitch)*tall/2
      for(const s of pair){
        box(u+s*(wid/2-.029),a,k,.037,tall,.056,paint,0,pitch)
        box(u,a+s*Math.cos(pitch)*tall/2,k+s*Math.sin(pitch)*tall/2,wid,.039,.054,paint,0,pitch)
      }
      if(w)f.solid(u,a,k,new T.PlaneGeometry(wid-.036,tall-.041).rotateX(pitch),'shopGlass')
    }
    if(palace)woodPanel(f,u,y+sill*.49,d,wid-.043,sill*.803,paint,0x111b1c)
  }
  for(let i=0;i<=n;i++)box(x+b*(i/n-.5),y+h*.641,d+.014,.069,h*.581,.074,trim)
  for(const [v,t,k] of [[.03,.077,.072],[.079,.043,.053],[.33,.043,.082],[.362,.053,.106],[.758,.059,.072],[.931,.064,.087],[.957,.036,.126],[.98,.071,.169]]){
    box(x,y+h*v,(d+k)/2,b+k*.871,t,d+k,trim)
  }
  if(!palace){
    woodPanel(f,x,y+sill*.527,d,b*.906,sill*.582,paint,0x947756)
    woodPanel(f,x,y+sill*.527,d+.043,b*.817,sill*.419,paint,paint)
    f.ball(x,y+sill*.527,d+.139,.116,.152,.068,paint)
    f.solid(x,y+sill*.527,d+.166,new T.TorusGeometry(.108,.019,4,11).scale(1,1.234,1),paint)
  }
}
function railPanel(f,x,y,d,b,paint,ends=false){
  const {box}=f,n=Math.round(b/.131)
  for(let i=0;i<=n;i++){
    const u=x+b*(i/n-.5)
    box(u,y+.466,d,.024,.926,.026,paint)
    if(i<n)f.solid(u+b/n*.5,y+.501,d,new T.TorusGeometry(b/n*.47,.009,4,9).scale(1,3.934,1),paint)
  }
  for(const k of [.064,.168,.801,.943]){
    box(x,y+k,d,b+.051,k>.91?.064:.031,.055,paint)
    if(ends)for(const s of pair)box(x+s*b/2,y+k,d/2,.038,.042,d,paint)
  }
  if(ends)for(const s of pair){
    for(let j=0;j<6;j++)box(x+s*b/2,y+.472,d*j/6,.021,.931,.027,paint)
    f.ball(x+s*b/2,y+1.006,d,.047,.071,.048,paint)
  }
}
function french(f,x,y,b,paint){
  const {box}=f
  box(x,y+1.136,.049,b,2.316,.089,0x3b352d)
  surface(f,cornerGlass,x,y,.098,b*.924,2.205)
  for(const s of pair){
    box(x+s*(b*.52+.113),y+1.117,.071,.227,2.28,.128,paint)
    for(let j=0;j<15;j++)box(x+s*(b*.52+.113),y+.137+j*.142,.138,.194,.054,.043,paint,0,.632)
  }
  for(const q of [-.49,0,.49])box(x+q*b,y+1.109,.127,.058,2.263,.071,paint)
  box(x,y+1.757,.126,b,.073,.064,paint)
  course(f,x,y+2.474,b+.463,.242)
}
function quoin(f,x,y,b,h){
  const n=Math.ceil(h/.418)
  for(let j=0;j<n;j++)f.box(x,y+h*(j+.5)/n,.068,b,h/n-.024,.152,j%5===1?pale:stone)
}
function shortReturn(f,top){
  // Match the angle of edge 5. Its lower openings are in dominicNorth.
  const length=Math.hypot(745.96-744.6,61.79-6.56)
  const angle=Math.atan2(55.23,1.36)+f.yaw
  const tu=Math.cos(angle),td=Math.sin(angle)
  const solid=(x,y,d,g,m)=>f.solid(tu*x-td*d,y,td*x+tu*d,g.rotateY(-angle),m)
  const wall={solid,box:(x,y,d,b,h,t,m,a=0,p=0)=>solid(x,y,d,new T.BoxGeometry(b,h,t).rotateZ(a).rotateX(p),m),
    ball:(x,y,d,b,h,t,m)=>solid(x,y,d,new T.SphereGeometry(1,7,5).scale(b,h,t),m)}
  const plate=new T.Shape()
  plate.moveTo(0,0);plate.lineTo(7.549,0);plate.lineTo(7.549,6.942);plate.lineTo(-6.942*tu/td,6.942);plate.closePath()
  f.solid(0,top-.109,0,new T.ExtrudeGeometry(plate,{depth:3.886,bevelEnabled:false}).rotateX(-Math.PI/2),stone)
  for(const u of [49.627,53.032]){
    const a=u-length,y=top-.362
    french(wall,a,y,1.381,0xb89e78)
    wall.box(a,y-.079,.467,2.431,.155,.939,pale)
    railPanel(wall,a,y,.873,2.306,iron,true)
    for(const k of [-.959,0,.959])corbel(wall,a+k,y-.163,.854,.447,.223)
  }
  quoin(wall,-.338,top,.713,3.586)
  course(wall,-3.464,top+3.628,6.994,.386)
}
function highHouse(f,w,top){
  const {box,grade}=f
  shortReturn(f,top)
  const ivory=0xe7d7b5,blue=0xa8c9d1,sun=0xd4b077
  const levels=[top-11.682,top-7.826,top-4.14,top-.362]
  quoin(f,.369,grade(.348)-.101,.813,top+3.717-grade(.348))
  course(f,3.762,top+3.642,7.608,.389)
  box(7.48,(top+3.729+grade(7.48))/2,.075,.145,top+3.729-grade(7.48),.127,stone)
  for(const [i,y]of levels.entries()){
    const paint=[sun,0xc4a271,blue,ivory][i],rails=[iron,0x81492e,0xe3ded5,iron][i]
    const a=1.623,b=4.565
    french(f,3.094,y,.717,paint)
    french(f,6.594,y,.821,paint)
    box(3.089,y-.077,.433,4.962,.177,.926,pale)
    box(6.594,y-.086,.431,1.571,.165,.863,stone)
    for(const dx of [.906,1.576,2.246,2.906,3.612,4.285,4.992,6.064,6.59,7.102]){
      const d=i===0?.349:.593
      box(dx,y-.179,.42,.204,.117,.846,stone)
      box(dx,y-.151-d*.224,.278,.179,d*.692,.605,pale,0,.55)
      box(dx,y-.169-d*.509,.073,.211,d*.357,.186,stone)
    }
    for(const x of [a,b])timber(f,w,x,y,1.853,2.732,.82,i===0&&x===b?0xbaab99:paint,false,i===0&&x===a)
    railPanel(f,3.094,y,.824,1.092,rails)
    railPanel(f,6.594,y,.793,1.46,rails,true)
    if(i===0)for(let j=0;j<3;j++){
      const x=2.721+j*.342
      box(x,y+.926,.86,.262,.136,.212,j%2?0x93604a:0x44473f)
      for(let k=-1;k<2;k++)f.ball(x+k*.069,y+1.039,.858,.055,.073+.042*(j===1),.063,0x526646,5)
    }
    if(i>0)course(f,.406,y-.204,.923,.287)
  }
  leaves(f,1.432,1.194,.721,2.824,0x73412c)
  leaves(f,3.377,1.141,.803,2.972,green,'white')
  leaves(f,5.051,1.025,.722,2.673,0x643821,'pointed')
  leaves(f,6.669,1.104,.738,2.651,0x1c372f,'white')
  const base=grade(1.432)
  for(const s of pair)box(1.432+s*.652,base+1.51,.082,.127,3.027,.201,stone)
  box(1.432,base+3.09,.099,1.402,.478,.19,worn)
  course(f,1.432,base+3.498,1.742,.348)
  const cy=grade(3.377)+3.756
  f.solid(3.377,cy,.088,new T.CircleGeometry(.399,26).scale(.881,1.17,1),coal)
  for(const [r,t,m] of [[.422,.063,pale],[.501,.039,stone],[.165,.017,dove]])
    f.solid(3.377,cy,.133,new T.TorusGeometry(r,t,5,24).scale(.881,1.17,1),m)
  for(let j=0;j<11;j++){
    const a=j/11*Math.PI
    box(3.377,cy,.137,.015,.804+.109*Math.cos(2*a),.021,dove,a)
  }
  for(const u of [5.051,6.669]){
    const y=grade(u)+2.988
    timber(f,w,u,y,1.436,1.924,.594,0xe1bd7b,false,u===6.669)
    box(u,y-.076,.337,1.543,.112,.687,stone)
    for(const k of pair)box(u+k*.59,y-.151,.245,.136,.119,.49,stone)
  }
  // Axiak's 2020 view shows the condenser tucked over the last low
  // balcony, with a line running down the joint between the buildings.
  const hp=levels[0]+.453
  box(7.337,hp,.316,.354,.511,.627,0xbab7aa)
  for(const side of pair){
    box(7.337+side*.149,hp-.293,.326,.045,.048,.688,iron)
    box(7.337+side*.175,hp,.32,.023,.421,.443,0x656860)
    for(let j=-5;j<=5;j++)box(7.337+side*.196,hp+j*.035,.32,.019,.012,.426,0x9b9b90)
  }
  line(f,[[7.502,top+3.38,.15],[7.559,top-.21,.164],[7.561,top-4.301,.13],[7.555,hp+1.201,.143],[7.488,hp+.194,.216],
    [7.531,hp-.567,.223],[7.559,base+3.643,.141],[7.591,base+2.894,.165]],.021,0x38312a,23)
  line(f,[[.177,base+3.536,.21],[1.429,base+3.591,.232],[2.346,base+3.521,.212],[2.534,base+3.112,.223],[3.009,base+3.077,.18],[4.181,base+2.918,.168],[5.534,base+2.895,.164],[7.482,base+2.961,.178]],.019,iron,22)
}

// The open upper loggia turns the corner on a rounded stone nose. Its
// continuous rail and valance follow one path, so no bars cross the corner.
function loggia(f,y){
  const {L,box}=f,first=L-7.635,run=L-first,turn=1.592,side=1.473
  const rail=0x1a2228,slate=0x33434a,h=3.72
  const deck=(r,v,t,m)=>{
    const s=new T.Shape()
    s.moveTo(first,0);s.lineTo(first,-r);s.lineTo(L,-r)
    s.absarc(L,0,r,-Math.PI/2,0,false)
    s.lineTo(L+r,side);s.lineTo(L,side);s.lineTo(L,0);s.closePath()
    f.solid(0,v,0,new T.ExtrudeGeometry(s,{depth:t,bevelEnabled:false,curveSegments:8}).rotateX(-Math.PI/2),m)
  }
  deck(turn+.103,y-.181,.183,stone)
  deck(turn+.056,y-.027,.057,pale)
  deck(turn+.174,y+h,.128,rail)
  deck(turn+.244,y+h+.121,.061,slate)
  const across=turn*Math.PI/2,total=run+across+side
  const axis=(s,r=turn)=>{
    if(s<=run)return [first+s,r,0]
    if(s>=run+across)return [L+r,run+across-s,Math.PI/2]
    const a=(s-run)/turn
    return [L+r*Math.sin(a),r*Math.cos(a),a]
  }
  const posts=Math.ceil(total/.153)
  for(let i=0;i<=posts;i++){
    const [x,d]=axis(i*total/posts)
    box(x,y+.575,d,.032,1.15,.032,rail)
  }
  for(const s of [0,run*.343,run*.695,run,run+across,total]){
    const [x,d]=axis(s)
    f.column(x,y+h/2,d,.023,.026,h,rail)
    f.column(x,y+.188,d,.062,.073,.383,rail)
  }
  for(const a of [.075,1.122]){
    const pts=[]
    for(let j=0;j<=29;j++){
      const [x,d]=axis(total*j/29)
      pts.push([x,y+a,d])
    }
    line(f,pts,a>.5?.043:.022,rail,44)
    box(first,y+a,turn*.5,.049,.055,turn,rail)
    box(L+turn*.5,y+a,-side,turn,.055,.053,rail)
  }
  for(let i=0;i<=9;i++){
    box(first,y+.567,turn*i/10,.026,1.129,.026,rail)
    box(L+turn*i/10,y+.567,-side,.026,1.129,.026,rail)
  }
  const fringe=new T.Shape(),count=38,step=total/count
  fringe.moveTo(-.502,0);fringe.lineTo(.502,0);fringe.lineTo(.502,-.431)
  fringe.lineTo(.356,-.407);fringe.quadraticCurveTo(.373,-.876,.107,-.858)
  fringe.lineTo(0,-1);fringe.lineTo(-.107,-.858);fringe.quadraticCurveTo(-.373,-.876,-.356,-.407)
  fringe.lineTo(-.502,-.431);fringe.closePath()
  for(let i=0;i<count;i++){
    const [x,d,a]=axis(step*(i+.5),turn+.164)
    const g=new T.ShapeGeometry(fringe,4).scale(step*(a>0&&a<Math.PI/2?1.12:1),.467,1).rotateY(a)
    f.solid(x,y+h+.016,d,g,slate)
    f.ball(x,y+h-.445,d,.028,.044,.028,0x655f51,5)
  }
  for(let j=0;j<6;j++)corbel(f,first+.157+j*1.386,y-.183,1.574,1.317,.372)
  corbel(f,L-.088,y-.183,1.627,1.326,.417,Math.PI/4)
  corbel(f,L-.021,y-.183,1.527,1.214,.347,Math.PI/2)
  lights(f,L-3.887,y+.076,1.672,h+.339)
}
function cornerEnd(f,y,w){
  const {box,L}=f,x=L-4.232,g=green
  const lower=y+3.944
  // Five separate glazed lights, with deep dark spandrels. The three
  // coiled limestone brackets differ from the plain inset support.
  timber(f,w,x,lower,5.321,2.943,1.092,0x263335,true)
  box(x,lower-.099,.603,5.406,.192,1.218,pale)
  for(const k of [-2.33,.691,2.268])corbel(f,x+k,lower-.19,1.107,1.06,.376)
  box(x-1.119,lower-.574,.383,.308,.894,.762,stone,0,.678)
  box(x-1.119,lower-.276,.463,.321,.23,.942,stone)
  for(let i=-13;i<=13;i++)box(x+i*.205,lower+2.947,.613,.098,.087,1.226,0x2b3430,0,.073)
  const bottom=y-1.49
  lights(f,x,bottom,1.824,3.29)
  box(x,bottom+.285,.181,1.806,.492,.068,g)
  for(const s of pair)quoin(f,x+s*1.052,bottom,.294,3.455)
  for(let j=-3;j<=3;j++)box(x+j*.277,bottom+3.686,.061,.271,.483,.126,stone,-.063*j)
  course(f,x,bottom-.151,2.611,.335)
  shutterPair(f,x,y-3.826,1.173,1.493)
  const base=f.grade(L-.654),stop=y+7.773
  quoin(f,L-.769,base+1.694,1.602,stop-base-1.694)
  for(let j=0;j<4;j++)box(L-.786,base+.163+j*.396,.121,1.673,.382,.26,worn)
  box(L-.78,base+1.579,.159,1.751,.286,.353,stone,0,.206)
  course(f,L-.757,stop,1.677,.434)
  box(L-.257,stop+4.469,.051,.603,8.917,.123,stone)
  loggia(f,y+9.487)
}
function crossWindow(f,x,y){
  const {box}=f
  lights(f,x,y+2.788,1.682,1.469)
  lights(f,x,y,1.724,2.503)
  course(f,x,y+2.634,2.081,.241)
  for(let j=-3;j<=3;j++){
    const a=x+j*.228
    f.column(a,y+.544,.258,.047,.082,.286,iron)
    f.column(a,y+.246,.258,.074,.046,.301,iron)
    f.ball(a,y+.391,.258,.091,.119,.085,iron)
  }
  box(x,y+.728,.253,1.737,.086,.125,coal)
  course(f,x,y-.092,2.246,.364)
}
function lowBays(f,y){
  const {box,grade}=f
  // The course change runs across the facade. Individual old repair patches
  // stop at the protected door reveals and the Silversmith's painted signs.
  for(const [a,b] of [[7.604,8.469],[9.874,14.467],[18.177,22.31],[27.399,38.564],[39.986,48.409]]){
    for(let j=0,v=y+3.931;v>grade(b);v-=.374,j++){
      let start=a
      for(let k=0;start<b-.061;k++){
        const width=Math.min(b-start,(k===0&&j%2?.453:.838)+.129*Math.sin(k*19.783+j*4.819))
        const u=start+width/2,kind=Math.cos(u*28.474+j*16.495)
        if(v>grade(u)-.061){
          // Weathering is strongest at pavement level. Keep the upper
          // courses close to the surrounding limestone in the 2020 plate.
          if(kind>.227)box(u,v-.187,.009,width-.009,.367,.033,kind>.97&&v<grade(u)+1.48?worn:stone)
          else if(kind<-.863&&v<grade(u)+1.733)surface(f,distress,u,v-.372,.015,width-.008,.361)
        }
        start+=width
      }
    }
  }
  leaves(f,9.169,1.324,.712,2.856,green,'knockers')
  shutterPair(f,11.89,grade(11.89)+.108,1.644,1.635)
  shutterPair(f,20.81,y+.124,1.371,1.713)
  shutterPair(f,20.81,y+2.109,1.551,1.841)
  const a=29.65,b=grade(a)
  lights(f,a,b+1.437,1.304,2.155,'cellar')
  box(a,b+1.316,.266,1.568,.117,.559,stone)
  box(a+.158,b+1.59,.346,.687,.225,.289,0x734531)
  box(a+.158,b+1.698,.348,.744,.084,.323,0x8b5a3f)
  for(let j=0;j<8;j++){
    f.ball(a-.099+j*.076,b+1.836+.058*Math.sin(5*j),.357,.089,.082,.092,j%2?0x6d7346:0x364a29,5)
    if(j%2)f.ball(a-.091+j*.076,b+1.926+.058*Math.sin(5*j),.399,.067,.041,.058,0xddd6ba,5)
  }
  for(const [x,v,B,H] of [[32.675,1.962,.784,.841],[34.464,1.495,1.577,.909],[36.903,2.168,.836,1.916],[41.972,2.556,.899,.806]]){
    lights(f,x,grade(x)+v,B,H,'cellar')
  }
  const crown=grade(34.464)+2.434
  arc(f,34.464,crown,.053,1.676,.891,.227,.092,pale)
  for(const s of pair)box(34.464+s*.924,crown-.582,.044,.213,1.24,.082,pale)
  const entry=39.272,h=grade(entry)
  leaves(f,entry,1.286,.727,2.761,0x44372b)
  lights(f,entry,h+3.154,1.314,1.627,'cellar')
  for(const k of pair)quoin(f,entry+k*.794,h+2.751,.312,2.171)
  box(entry,h+2.902,.082,1.938,.283,.199,stone)
  for(let j=-3;j<=3;j++)box(entry+j*.282,h+5.108,.061,.271,.441,.131,pale,-.052*j)
  for(const k of [30.579,31.179,31.299]){
    const dim=k<31?.039:.017
    box(k,(grade(k)+y+3.765)/2,.131,dim,y+3.981-grade(k),dim,bronze)
  }
  box(30.579,b+4.008,.156,.148,.292,.133,bronze)
  for(const [u,v]of [[7.76,5.189],[7.719,4.597],[22.032,.488],[28.698,-1.373]]){
    box(u,y+v,.097,.254,.348,.168,dove)
    box(u,y+v+.018,.182,.215,.256,.051,0xddd3ba)
    box(u,y+v+.073,.217,.129,.054,.023,0x665841)
  }
  line(f,[[7.641,y+9.191,.134],[7.618,y+5.423,.141],[7.871,y+4.619,.131],[8.265,y+3.947,.122],
    [9.745,y+3.849,.124],[13.391,y+3.937,.111],[14.028,y+4.004,.089],[14.331,y+4.47,.137],[15.273,y+4.453,.191],[17.926,y+4.454,.191],
    [18.562,y+3.938,.125],[20.286,y+3.929,.134],[24.231,y+3.923,.081],[29.315,y+3.913,.081],[34.399,y+3.958,.097],
    [37.896,y+3.846,.097],[38.025,y+2.693,.119],[38.081,y+1.951,.111]],.019,0x433b2f,56)
}
export function buildArtsFront(f,top,w){
  const x=16.31,y=f.grade(x)
  highHouse(f,w,top)
  course(f,(f.L+7.546)/2,top-.133,f.L-7.45,.498)
  f.box((f.L+7.546)/2,top-.551,.125,f.L-7.53,.177,.281,pale)
  lowBays(f,y)
  portal(f,x,y,top)
  for(const [j,u]of [11.89,x,20.81,25.23,29.65,34.07,39.272].entries()){
    const base=y+(u===x?8.175:9.614)
    upperShutters(f,u,base,y+13.902-base,j<5,u===x)
    if(u===x)continue
    course(f,u,y+8.038,2.706,.415)
    if(j===6)crossWindow(f,u,y+2.897)
    else lights(f,u,y+4.02,1.594,3.143,j===5?'plain':j===2?'flush':'bow')
  }
  cornerEnd(f,y,w)
}
