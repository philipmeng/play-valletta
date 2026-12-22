import * as T from 'three'
import {sheet} from './republic.js'
import {sprigs} from './gardens.js'

// Surveyed on the credit-linked proofs in planning/co-cathedral.md. u runs
// from north to south across the west front, d projects into St John's Square.
const W='sj-west',TOWER='sj-tower',D='sj-door',N='sj-portal',M='sj-siege'
const proof={[W]:[1280,905],[TOWER]:[1280,855],[D]:[330,587],[N]:[500,715],[M]:[960,640]}
const stone='stone',light='light',iron='iron',white=0xede1c9,bronze=0x354540
const nearBlack=0x171818,honey=0xb9a284,walnut=0x36211e,gold=0xb79850
const sides=[-1,1],pi=Math.PI,centre=21.725
const rect=(a,b,c,d)=>[a,b,c,b,c,d,a,d]
const arch=s=>Math.sqrt(Math.max(0,1-(2*s-1)**2))
function survey(w,f){
  const map=sheet(w,f)
  return (src,coords,...args)=>map(src,coords.map((v,i)=>960*v/proof[src][i%2]),...args)
}
function frame(w,a,b){
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L
  const yaw=-Math.atan2(tz,tx),at=(u,d=0)=>[a[0]+tx*u-tz*d,a[1]+tz*u+tx*d]
  const via=fn=>(u,y,d,...rest)=>{const [x,z]=at(u,d);fn(x,y,z,...rest)}
  return {L,tx,tz,yaw,at,grade:u=>w.ground(...at(u)),
    box:via((x,y,z,a,b,c,m,t=0,r=0)=>w.box(x,y,z,a,b,c,m,yaw,t,r)),
    column:via(w.cyl.bind(w)),ball:via(w.ball.bind(w)),
    solid:via((x,y,z,g,m)=>w.mesh(g,m,x,y,z,yaw))}
}
function block(w,f,u,d,a,b,hop=0){w.block(...f.at(u,d),a,b,f.yaw,hop)}
function moulding(f,x,y,d,width,proj=.33,skin=light){
  for(const [h,z,t,m] of [[-.16,.57,.152,stone],[-.045,.77,.073,skin],[.057,1,.127,skin],[.15,1.04,.054,stone]]){
    const a=proj*z
    f.box(x,y+h,d+a/2,width+a*1.31,t,a,m)
  }
}
function extrude(f,x,y,d,outline,t,m){
  // Indexed stone profiles share the ends of adjacent triangles while
  // keeping the reveal normals separate from the plane of the façade.
  const points=outline.map(([u,v])=>new T.Vector2(u,v))
  if(T.ShapeUtils.isClockWise(points))points.reverse()
  const tris=T.ShapeUtils.triangulateShape(points,[]),n=points.length
  const pos=[],idx=[]
  for(const z of [0,t,0,t])for(const p of points)pos.push(p.x,p.y,z)
  for(const [a,b,c] of tris)idx.push(c,b,a,a+n,b+n,c+n)
  for(let i=0;i<n;i++){
    const a=2*n+i,b=2*n+(i+1)%n
    idx.push(a,b,b+n,a,b+n,a+n)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setIndex(idx);g.computeVertexNormals()
  return f.solid(x,y,d,g,m)
}
function archBand(f,x,y,d,a,b,t,depth,m,n=16){
  const pts=[]
  for(let i=0;i<=n;i++){const q=pi*i/n;pts.push([(a+t)*Math.cos(q),(b+t)*Math.sin(q)])}
  if(a||b)for(let i=n;i>=0;i--){const q=pi*i/n;pts.push([a*Math.cos(q),b*Math.sin(q)])}
  extrude(f,x,y,d,pts,depth,m)
}
function cross(f,x,y,d,r,mat){
  const pts=[]
  for(let i=0;i<4;i++){
    const a=i*pi/2
    for(const [u,v] of [[.108,.104],[.345,1],[0,.756],[-.345,1]]){
      pts.push([r*(u*Math.cos(a)-v*Math.sin(a)),r*(u*Math.sin(a)+v*Math.cos(a))])
    }
  }
  extrude(f,x,y,d,pts,.066,mat)
}
function pediment(f,u,y,d,width,rise){
  extrude(f,u,y,d,[[-width/2,0],[width/2,0],[0,rise]],.239,stone)
  moulding(f,u,y,d,width,.424)
  const len=Math.hypot(width/2,rise),a=Math.atan2(rise,width/2)
  for(const s of sides){
    f.box(u+s*width/4,y+rise/2,d+.176,len+.315,.248,.535,light,-s*a)
    f.box(u+s*width/4,y+rise/2+.119,d+.195,len+.339,.103,.692,stone,-s*a)
    f.box(u+s*width*.231,y+rise*.417-.132,d+.266,len*.945,.082,.125,light,-s*a)
  }
}
function plinth(f,x,y,d,width,height,depth,mat){
  f.box(x,y+height*.49,d,width,height*.98,depth,mat)
  f.box(x,y+.086,d,width+.139,.172,depth+.137,light)
  f.box(x,y+height-.048,d,width+.098,.096,depth+.102,light)
}
function lathe(profile,n=14){return new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),n)}
function balcony(f,x,y,d,width,n){
  const spindle=lathe([[.091,0],[.106,.07],[.069,.13],[.084,.22],[.139,.357],
    [.11,.441],[.041,.565],[.052,.614],[.081,.685],[.067,.716]],7)
  f.box(x,y,d,width,.132,.317,light)
  f.box(x,y+.784,d,width+.03,.128,.361,light)
  f.box(x,y+.88,d,width+.091,.083,.439,stone)
  for(const s of sides)plinth(f,x+s*(width/2-.227),y,d,.43,.823,.4,light)
  const span=width-.975
  for(let i=0;i<n;i++)f.solid(x+span*((i+.5)/n-.5),y+.063,d,spindle,light)
}
function dial(f,u,y,d,r,src){
  const disc=new T.CircleGeometry(r,36),uv=disc.attributes.uv,wh=proof[TOWER]
  const [ax,ay,bx,by,cx,cy,dx,dy]=src
  for(let i=0;i<uv.count;i++){
    const a=uv.getX(i),b=1-uv.getY(i)
    const interp=(l,t,r,z)=>(1-b)*(l*(1-a)+t*a)+b*(z*(1-a)+r*a)
    uv.setXY(i,interp(ax,bx,cx,dx)/wh[0],1-interp(ay,by,cy,dy)/wh[1])
  }
  f.solid(u,y,d,disc,TOWER)
  f.solid(u,y,d+.019,new T.TorusGeometry(r,.052*r+.017,5,30),r>1?0x99794e:light)
  f.ball(u,y,d+.092,.043*r,.044*r,.076,iron,6)
}
function bell(f,x,b,d,r){
  const body=lathe([[.024,.098],[.903,.074],[.984,.032],[1,.164],[.868,.307],
    [.784,.45],[.697,.871],[.594,1.216],[.604,1.258],[.563,1.367],[.401,1.453],[.185,1.477],
    [.122,1.591],[.025,1.591]].map(([a,b])=>[a*r,b*r]),14)
  f.solid(x,b,d,body,0x355a50)
  for(const k of [.18,1.206])f.column(x,b+k*r,d,r*(k<1?.998:.633),r*(k<1?.998:.636),.046*r,0x64817a,14)
  f.ball(x,b-.057*r,d,.127*r,.194*r,.119*r,iron,6)
  f.box(x,b+1.655*r,d,2.635*r,.133*r,.224*r,iron)
}
function bellFace(w,f,u,d,b,width,front=true){
  const p=survey(w,f),h=6.62,low=b+.553,spring=b+4.212
  f.box(u,b+h/2,d-1.238,width-.291,h,.272,stone)
  f.box(u,b+.242,d-.587,2.27,.494,1.229,light)
  f.box(u,b+5.975,d-.587,2.28,1.391,1.229,stone)
  for(const s of sides){
    f.box(u+s*(width*.25+.54),b+h/2,d-.586,width*.5-1.078,h,1.25,stone)
    f.box(u+s*(width/2-.459),b+h/2,d+.093,.87,h,.325,light)
    f.box(u+s*1.257,(low+spring)/2,d+.113,.384,spring-low,.271,light)
    f.box(u+s*1.263,spring-.103,d+.201,.649,.288,.41,stone)
    f.box(u+s*1.265,spring+.06,d+.213,.697,.082,.577,light)
  }
  f.box(u,(spring+low)/2,d-1.005,2.219,spring-low,.124,nearBlack)
  archBand(f,u,spring,d-1.054,0,0,1.085,.087,nearBlack)
  const haunch=[]
  for(let i=0;i<=12;i++)haunch.push([1.089*Math.cos(i*pi/12),1.086*Math.sin(i*pi/12)])
  haunch.push([-1.09,1.125],[1.09,1.125])
  extrude(f,u,spring,d-.984,haunch,1.044,stone)
  archBand(f,u,spring,d+.121,1.052,1.059,.147,.181,light)
  archBand(f,u,spring,d+.094,1.252,1.252,.155,.255,stone)
  archBand(f,u,spring,d+.094,1.445,1.445,.104,.397,light)
  f.box(u,low-.066,d+.149,3.106,.154,.386,light)
  if(front){
    for(const s of sides){
      p(TOWER,[169,234,185,234,183,251,166,251],u+s*1.263,spring-.324,d+.523,.662,.451,
        {sx:2,sy:2,gain:1.05,mirror:s>0})
      f.box(u+s*1.015,(low+spring)*.5,d+.215,.085,spring-low,.379,stone)
    }
  }
  bell(f,u,b+2.806,d-.613,.704)
  f.box(u,b+4.116,d-.583,2.198,.117,.253,iron)
  moulding(f,u,b+h,d,width,.445)
}
function tower(w,f,p,x,width,b,clock){
  const belt=b+10.907,lower=b+18.853,roof=lower+6.62,bottom=f.grade(x)-1.146
  const depth=8.643,face=.944,right=x+width/2
  f.box(x,(lower+bottom)/2,face-depth/2,width,lower-bottom,depth,stone)
  block(w,f,x,face*.5,width,.98)
  // Each tower has its own parallax and genuine returns at the recessed nave.
  for(const s of sides){
    const u=x+s*(width/2-.615)
    f.box(u,(belt+bottom)*.5,face+.087,1.218,belt-bottom,.272,stone)
    f.box(u,(belt+lower)*.5,face+.161,1.179,lower-belt,.341,light)
    plinth(f,u,b-.514,face+.184,1.303,.704,.383,stone)
    for(const y of [belt,lower-1.16,lower-.139])moulding(f,u,y,face+.215,1.245,.309)
  }
  // Deliberately omit wires, trees and temporary street furniture from the
  // dressed stone. Preserve the little opening cut into the right belfry.
  p(W,rect(895,535,1013,663),x,b+.085,face+.027,width-2.175,belt-b-.287,{sx:2,sy:2,gain:1.033,mirror:!clock})
  p(W,rect(287,469,315,506),x,belt+.311,face+.04,1.122,1.709,{sx:3,sy:2,gain:1.074})
  if(clock){
    // All three dials read as photographed. A live time display here would
    // disagree with the hands of the day and weekday mechanisms below it.
    dial(f,x,belt+4.984,face+.22,1.748,[1054,378,1154,378,1177,477,1075,477])
    dial(f,x-1.864,belt+3.063,face+.196,.968,[1035,457,1095,457,1110,511,1048,511])
    dial(f,x+1.918,belt+3.063,face+.196,.966,[1144,454,1204,454,1220,510,1160,510])
    const base=f.grade(x)+.064
    p(W,rect(963,668,996,746),x,base,face+.049,1.65,3.947,{sx:2,sy:3})
    f.box(x,base+1.155,face+.107,.744,2.272,.126,walnut)
    f.box(x,base+2.373,face+.147,1.195,.103,.334,light)
    f.ball(x+.261,base+.968,face+.196,.047,.043,.042,gold,6)
  }else{
    p(TOWER,[162,394,195,394,182,452,150,451],x,belt+4.163,face+.153,1.236,2.163,
      {sx:9,sy:3,outer:s=>.75+.25*arch(s),gain:1.147})
    archBand(f,x,belt+5.818,face+.139,.619,.542,.093,.121,stone)
    f.box(x,belt+4.098,face+.152,2.107,.131,.368,light)
    p(W,rect(967,665,993,692),x,b+2.879,face+.086,1.066,1.088,{sx:1,sy:1})
  }
  for(const [y,pr] of [[b+.224,.223],[belt-.216,.232],[belt,.467],[lower-1.279,.316],[lower,.486]]){
    moulding(f,x,y,face,width,pr)
    for(const s of sides)f.box(x+s*(width/2+.09),y,face-depth*.5,.362,.307,depth+.473,light)
  }
  f.box(x,lower+3.304,face-depth*.5,width-2.05,6.608,depth-2.158,stone)
  bellFace(w,f,x,face,lower,width)
  for(const s of sides){
    const edge=x+s*width/2
    const side=frame(w,f.at(edge,face-depth*(s<0?1:0)),f.at(edge,face-depth*(s<0?0:1)))
    bellFace(w,side,depth/2,0,lower,depth,false)
  }
  f.box(x,roof+.018,face-depth/2,width+.487,.424,depth+.521,light)
  const centreD=face-depth*.51
  // The north tower's stone spire is visible behind the short balustrade.
  const spire=lathe([[2.389,0],[2.266,.291],[.23,3.776],[.16,3.886]],8)
  f.solid(x,roof+.168,centreD,spire,light)
  f.ball(x,roof+4.205,centreD,.342,.518,.342,bronze)
  f.column(x,roof+5.261,centreD,.031,.067,2.381,iron)
  cross(f,x,roof+5.635,centreD,.643,iron)
  if(clock){
    for(const s of sides){
      const u=x+s*1.465
      f.box(u,roof+2.055,face-.058,.781,3.521,.616,light)
      f.box(u,roof+3.717,face-.066,1.028,.229,.806,stone)
      f.ball(u,roof+4.076,face-.114,.282,.299,.28,light)
      extrude(f,u,roof+.288,face-.392,[[s*.304,0],[s*1.187,0],[s*.935,.362],[s*.539,1.431],[s*.312,2.716]],.514,stone)
    }
    f.box(x,roof+3.498,face,2.738,.104,.118,iron)
    f.box(x,roof+1.317,face,2.477,.11,.144,iron)
    bell(f,x,roof+2.339,face+.079,.72)
    for(const s of sides)bell(f,x+s*.549,roof+.328,face+.076,.427)
  }else balcony(f,x,roof+.231,face-.107,width-.844,10)
  // The corners are dressed as returns, not additional glazed shop bays.
  for(const s of sides){
    const xx=s>0?right:right-width
    f.box(xx,(belt+bottom)*.5,face-.484,.337,belt-bottom,.958,stone)
    f.box(xx,(lower+belt)*.5,face-1.581,.326,lower-belt,.762,stone)
  }
}

function westPortal(w,f,p,b){
  const x=centre,west=-2.5,belt=b+10.387,roof=b+17.278
  const shadow=0x826c59
  f.box(x,(roof+b)/2,west-.879,22.249,roof-b,1.785,stone)
  // The two shell-headed statue niches are empty. Their concavity is
  // modelled separately from the long pilasters and the two gilded door pulls.
  for(const s of sides){
    const u=x+s*7.158
    p(W,rect(461,553,524,701),u,b+2.457,west+.082,3.298,7.173,{sx:4,sy:4,mirror:s>0})
    p(W,rect(475,598,516,687),u,b+3.089,west+.131,1.986,4.531,{sx:12,sy:4,outer:t=>.813+.187*arch(t),
      relief:(t,v)=>.174*(1-arch(t)*Math.min(1,(1-v)*6)),gain:.914,mirror:s>0})
    for(const a of sides)f.box(u+a*1.117,b+4.905,west+.212,.153,3.801,.261,light)
    archBand(f,u,b+6.79,west+.163,1.001,.921,.161,.226,light)
    moulding(f,u,b+2.973,west+.11,2.197,.311)
    for(const a of sides)f.box(u+a*.988,b+6.791,west+.187,.451,.108,.508,light)
    for(const k of [4.879,9.203]){
      const xx=x+s*k
      f.box(xx,b+5.362,west+.127,1.092,10.724,.257,stone)
      plinth(f,xx,b+.013,west+.224,1.244,.747,.489,light)
      f.box(xx,(roof+belt)/2,west+.153,1.067,roof-belt,.339,stone)
      for(const y of [belt-.211,belt,roof])moulding(f,xx,y,west+.164,1.123,.346)
    }
    for(const y of [b+2.814,b+13.977]){
      p(W,rect(416,452,438,478),x+s*10.449,y,west+.056,.756,.997,{sx:1,sy:1})
    }
  }
  for(const lift of [.214,10.329,17.203])moulding(f,x,b+lift,west,22.361,.318)
  // Nave window and the recessed great arch. The bronze Baptist bust is
  // cut to the triangular tympanum, kept clear of the sky in the photograph.
  p(TOWER,rect(532,456,748,595),x,belt+.037,west+.126,7.299,4.659,{sx:7,sy:5,gain:1.026})
  for(const [r,t,rel] of [[3.14,.131,.191],[3.364,.086,.237],[3.502,.171,.27]]){
    archBand(f,x,belt+.054,west+.139,r,r*.94,t,rel,light,23)
  }
  p(D,rect(100,183,227,241),x,belt-.033,west+.251,4.126,2.81,{sx:6,sy:3})
  p(W,rect(621,503,658,541),x,belt-.224,west+.278,1.832,1.873,{sx:3,sy:3,gain:1.265})
  for(let i=-1;i<=1;i++)f.box(x+i*.462,belt+.693,west+.308,.044,1.815,.073,walnut)
  for(let i=0;i<3;i++)f.box(x,belt+.218+i*.477,west+.309,1.831,.046,.073,walnut)
  pediment(f,x,roof,west,12.047,2.68)
  p(TOWER,[476,350,806,350,806,417,476,417],x,roof+.063,west+.267,10.653,2.232,
    {sx:12,sy:3,outer:t=>1-Math.abs(2*t-1),gain:.982})
  p(W,rect(622,373,660,405),x,roof+.146,west+.316,1.726,1.32,
    {sx:10,sy:5,outer:s=>.34+.66*arch(s),relief:(s,t)=>.37*arch(s)*Math.sin(pi*t)})
  f.box(x,roof+6.302,west-.265,.069,7.668,.069,iron)
  cross(f,x,roof+3.535,west+.457,.613,bronze)
  f.ball(x,roof+10.161,west-.27,.105,.105,.105,gold,6)
  // Walnut panels are aligned to the door in the closed, daytime front
  // photograph. Real projecting jambs, splayed voussoirs and knockers.
  const spring=b+4.983
  p(W,rect(607,620,673,746),x,b,west+.126,3.324,6.474,{sx:13,sy:6,outer:s=>.772+.228*arch(s),gain:1.38})
  f.box(x,b+2.455,west+.15,.063,4.91,.089,walnut)
  for(const s of sides){
    const u=x+s*1.882
    f.box(u,b+2.493,west+.183,.407,5.065,.398,light)
    f.box(u,b+2.489,west+.361,.233,5.069,.16,white)
    f.box(u,spring,west+.28,.592,.225,.594,light)
    f.box(u,spring+.101,west+.331,.689,.106,.713,white)
    f.solid(x+s*.453,b+1.618,west+.252,new T.TorusGeometry(.108,.024,5,12),bronze)
    f.ball(x+s*.453,b+1.732,west+.237,.077,.09,.082,gold,6)
    for(let i=0;i<5;i++)for(const a of [.417,1.181]){
      const xx=x+s*a
      f.box(xx,b+.758+i*.731,west+.158,.681,.032,.081,0x4f372b)
      f.box(xx-s*.304,b+.431+i*.731,west+.164,.031,.607,.082,0x463328)
    }
  }
  for(const [r,t,h] of [[1.642,.108,.332],[1.748,.235,.301],[1.989,.121,.436]]){
    archBand(f,x,spring,west+.087,r,r*.935,t,h,white,21)
  }
  for(const [i,u] of [-1.599,0,1.599].entries()){
    const a=[92,148,205][i]
    p(D,rect(a,321,a+32,363),x+u,b+6.948,west+.481,1.035,1.351,
      {sx:7,sy:5,gain:1.072,relief:(s,t)=>.118*arch(s)*Math.sin(pi*t)})
  }
  for(const s of sides){
    const u=x+s*2.723,d=west+1.417
    plinth(f,u,b,d,1.442,.894,1.547,light)
    // A restrained taper and separate torus courses catch the low light.
    f.column(u,b+1.001,d,.617,.732,.187,white,18)
    f.column(u,b+1.111,d,.568,.606,.093,light,18)
    f.column(u,b+4.032,d,.464,.57,5.832,white,22)
    for(const [y,rt,rb,h] of [[6.942,.521,.471,.123],[7.104,.643,.499,.189],[7.285,.683,.653,.152]]){
      f.column(u,b+y,d,rt,rb,h,light,18)
    }
    f.box(u,b+7.473,d,1.373,.227,1.382,white)
    f.box(u,b+7.923,d,1.269,.678,1.239,light)
    f.box(u,b+8.253,d,1.474,.144,1.473,white)
    // Paired consoles under the projecting proclamation balcony.
    const xx=x+s*.843
    f.box(xx,b+7.858,west+.748,.546,.86,1.066,light)
    for(let j=0;j<4;j++)f.box(xx,b+7.394+j*.208,west+.702+j*.127,.531,.227,1.144+j*.283,light)
    p(D,s<0?rect(122,299,148,362):rect(182,299,207,362),xx,b+7.197,west+1.109,.563,1.097,
      {sx:3,sy:6,relief:(a,t)=>.179+.741*t,gain:1.126})
  }
  f.box(x,b+8.487,west+1.177,7.274,.377,2.293,light)
  f.box(x,b+8.761,west+1.223,7.561,.174,2.464,stone)
  f.box(x,b+8.938,west+1.248,7.772,.173,2.552,light)
  p(D,rect(36,265,289,287),x,b+8.536,west+2.536,7.474,.461,{sx:7,sy:1})
  balcony(f,x,b+9.066,west+2.276,7.213,16)
  for(const s of sides){
    const xx=x+3.367*s
    for(const j of [0,.876])f.box(xx,b+9.088+j,west+1.148,.323,.145,2.24,light)
    for(let j=0;j<5;j++)f.column(xx,b+9.527,west+.424+j*.407,.087,.12,.8,stone,7)
  }
}

// Octagonal ends on the two terraces. Front steps are wider and lower.
// The landings stay level while the stone facing takes up the street fall.
function terrace(w,f,x,back,front,span,y,count,step,run,fall=0,taper=false){
  for(let j=0;j<count;j++){
    const t=j*run,v=front-t,a=span*.5-t,s=Math.min(1.412,(v-back)*.25)
    const outline=[[-a,-back],[a,-back],[a,-v+s],[a-s,-v],[s-a,-v],[-a,-v+s]]
    const section=new T.Shape(outline.map(q=>new T.Vector2(...q)))
    const thick=j===0?1.838:step+(taper?.184:.042)
    const g=new T.ExtrudeGeometry(section,{depth:thick,bevelEnabled:false}).rotateX(-pi/2)
    const tilt=fall*(taper?1-j/(count-1):1)
    if(tilt)g.applyMatrix4(new T.Matrix4().makeShear(tilt,0,0,0,0,0))
    f.solid(x,y+j*step-thick,0,g,light)
    f.box(x,y+j*step-.025,v+.004,2*(a-s)+.037,.054,.043,0xd9c7a6,Math.atan(tilt))
  }
  block(w,f,x,(front+back)/2,span-.32,front-back)
}
function forecourt(w,f,b){
  const x=centre
  const fall=(f.grade(x+12)-f.grade(x-12))/24
  terrace(w,f,x,-2.445,7.431,27.39,b-1.29,3,.167,.402,fall)
  terrace(w,f,x,-2.427,4.658,17.117,b-.8,5,.2,.393,fall,true)
  for(const sign of sides){
    for(const [u,d] of [[4.628,6.235],[9.514,6.235],[11.903,5.822],[12.267,3.512]]){
      const xx=x+sign*u,l=b-.956+fall*sign*u
      f.box(xx,l+.507,d,.309,1.086,.319,light)
      f.box(xx,l+.076,d,.406,.191,.409,stone)
      f.box(xx,l+1.04,d,.387,.09,.391,light)
    }
  }
  // The 2025 survey shows a guard rail on the projecting landing.
  for(const sign of sides){
    const x0=x+sign*8.947
    const a=f.at(x0,-1.931),c=f.at(x+sign*11.829,4.51),r=frame(w,a,c)
    const drop=.956-sign*fall*11.829
    for(let j=0;j<=4;j++){
      const u=r.L*j/4,y=b-drop*j*.25
      r.box(u,y+.472,0,.069,1.092,.079,iron)
      if(j===4)break
      const span=r.L/4,xx=u+span/2
      for(const offset of [0,.863])r.box(xx,y+.086+offset-drop/8,0,span+.045,.057,.075,iron,-Math.atan(drop/r.L))
      for(const side of sides)r.box(xx,y+.52-drop/8,0,Math.hypot(span,.86*side-drop/4),.046,.051,iron,Math.atan((side*.86-drop*.25)/span))
    }
  }
  for(const k of [-14.43,-10.64,-5.377,5.377,10.64,14.43]){
    const u=x+k,d=Math.abs(k)>14?6.401:8.351
    const [X,Z]=f.at(u,d),y=w.ground(X,Z)
    f.column(u,y+.371,d,.063,.118,.824,iron,8)
    f.column(u,y+.747,d,.125,.124,.086,iron,8)
    f.column(u,y+.103,d,.119,.164,.147,iron,8)
    f.ball(u,y+.842,d,.072,.096,.071,iron,6)
    block(w,f,u,d,.228,.231)
  }
}

function barred(f,u,b,d,width,h,oval=false){
  const a=width/2,r=width*.471,base=b+(oval?r:0),spring=b+h-r
  f.box(u,(spring+base)/2,d+.031,width,spring-base,.112,0x41392e)
  const round=(y,flip)=>{
    const pts=[]
    for(let i=0;i<=12;i++)pts.push([a*Math.cos(i*pi/12),flip*r*Math.sin(i*pi/12)])
    extrude(f,u,y,d+.005,pts,.073,0x41392e)
  }
  round(spring,1)
  if(oval)round(base,-1)
  for(const s of sides){
    f.box(u+s*(a+.098),(base+spring)*.5,d+.071,.202,spring-base,.174,light)
    if(!oval)f.box(u+s*.37*a,(base+spring)/2,d+.092,.035,spring-base,.041,walnut)
  }
  archBand(f,u,spring,d+.039,a,r,.156,.142,light)
  if(!oval)f.box(u,b-.073,d+.104,width+.32,.116,.198,stone)
  for(let i=-4;i<=4;i++){
    const offset=i*width/9,reach=r*Math.sqrt(1-(offset/a)**2),y=base-(oval?reach:0),h=spring+reach-y
    f.box(u+offset,y+h*.5,d+.129,.034,h,.035,iron)
  }
  for(let i=0;i<4;i++)f.box(u,base+(spring-base)*i/3,d+.134,width,.032,.037,iron)
}
function nave(w,f,b,top){
  const x=centre,start=-2.54,length=57.2,half=10.842,eaves=b+17.1,h=eaves-top
  // A long, gently faceted barrel vault rises above the lower roofs, with
  // a second tier of small arched windows visible from across Republic St.
  const profile=[[-half,0],[half,0],[half,h]]
  for(let j=1;j<=12;j++){
    const k=2*j/12-1
    profile.push([-k*half,h+3.023*(1-k*k)])
  }
  extrude(f,x,top-.025,start-length,profile,length,stone)
  for(const side of sides){
    const edge=x+half*side
    const g=frame(w,f.at(edge,start-(side<0?length:0)),f.at(edge,start-(side<0?0:length)))
    moulding(g,length/2,eaves,.008,length,.361)
    for(let j=0;j<7;j++){
      const u=length*(j+.51)/7
      g.box(u,top+h*.481,.046,7.373,h*.912,.132,stone)
      archBand(g,u,top+.309,.092,0,0,1.716,.12,0x43342a)
      archBand(g,u,top+.301,.147,1.724,1.71,.218,.231,light)
      for(let k=-3;k<=3;k++)g.box(u+k*.403,top+.328,.238,.051,1.011,.044,iron)
      g.box(u,top+.382,.144,3.724,.19,.336,stone)
      const a=length*j/7+.26
      g.box(a,top+h*.505,.235,.523,h+.203,.595,stone)
      g.box(a,eaves-.111,.221,.821,.267,.781,light)
    }
  }
}
function visitor(w,f,p,top){
  const end=43.316,d=3.659,x=37.329,door=5.601
  const b=f.grade(x)+.681,roof=b+6.237
  const lo=Math.min(f.grade(0),f.grade(end))-.479
  f.box(end/2,(lo+roof)/2,(d-.05)/2,end,roof-lo,d+.128,stone)
  block(w,f,end/2,d/2,end,d+.119)
  moulding(f,end/2,roof,d,end,.397)
  moulding(f,end/2,b-.114,d,end,.22)
  for(const u of [1.543,6.903,12.927,18.614,23.535,27.563,31.496]){
    const oval=u===12.927||u===27.563
    barred(f,u,b+1.036,d+.022,oval?1.439:1.696,oval?2.841:3.514,oval)
    if(!oval)p(M,rect(738,253,858,516),u,b+1.056,d+.123,1.674,3.501,
      {outer:t=>.772+.228*arch(t),sx:8,sy:3,gain:.881,mirror:u%3>1})
  }
  for(const u of [.427,4.367,9.924,15.731,21.127,25.509,29.605,32.84]){
    f.box(u,b+3.088,d+.055,.539,6.085,.271,stone)
    moulding(f,u,roof-.266,d+.144,.519,.262)
    f.box(u,roof+.319,d-.083,.647,.253,.648,light)
    f.ball(u,roof+.619,d-.083,.225,.241,.227,stone,7)
  }
  // The portico breaks forward in three planes. The side lights are
  // iron-barred ovals cut into the angled cheeks, below the papal arms.
  const a=2.847,s=4.552
  f.box(x,(b+roof)/2,door-.29,2*a,roof-b+.21,.493,stone)
  f.box(x,(lo+roof)*.5,(d+door-.504)/2,2*a,roof-lo,door-.503-d,stone)
  for(const side of sides){
    const p0=f.at(x+side*(side<0?s:a),side<0?d:door)
    const p1=f.at(x+side*(side<0?a:s),side<0?door:d)
    const g=frame(w,p0,p1)
    g.box(g.L/2,(lo+roof)/2,-.216,g.L+.088,roof-lo,.441,stone)
    barred(g,g.L/2,b+1.042,.015,1.031,2.686,true)
    moulding(g,g.L/2,roof-.158,.084,g.L,.367)
  }
  // Recessed wood, circular seal and Maltese cross behind a stone surround.
  p(N,rect(94,104,407,582),x,b+.048,door+.01,5.571,6.027,{sx:5,sy:6,gain:1.074})
  p(N,rect(174,264,333,526),x,b+.094,door+.062,2.453,4.304,{sx:3,sy:4,gain:1.243})
  for(const sign of sides){
    const u=x+sign*2.42
    f.box(u,b+2.875,door+.149,.526,5.752,.417,light)
    moulding(f,u,b+5.844,door+.344,.566,.393)
    f.box(x+sign*1.395,b+2.209,door+.071,.229,4.569,.365,stone)
    f.box(x+sign*1.593,b+2.275,door+.079,.142,4.618,.225,light)
    f.box(x+sign*1.958,b+2.246,door+.194,.597,1.73,.079,0x58282c)
    for(let j=0;j<7;j++)f.box(x+sign*1.958,b+1.703+j*.086,door+.238,.351,.012,.024,0xd5c59d)
    cross(f,x+sign*1.958,b+2.639,door+.236,.136,0xe4d8b4)
  }
  f.box(x,b+4.426,door+.185,3.137,.226,.271,light)
  p(N,rect(125,94,378,221),x,b+4.503,door+.226,4.421,1.775,
    {sx:14,sy:6,relief:(s,t)=>.162*arch(s)*arch(t),gain:1.085})
  pediment(f,x,b+6.384,door,6.301,1.559)
  cross(f,x,b+8.352,door+.208,.421,light)
  terrace(w,f,x,d-.031,9.406,10.259,b-.886,6,.173,.343)
  for(const side of sides){
    const u=x+side*1.578
    for(let i=0;i<3;i++)f.box(u,b+.461-i*.365,door+.511+i*1.226,.044,1.073,.042,iron)
    f.box(u,b+.647,door+1.77,.057,.051,2.946,iron,0,.281)
  }
  // The taller unbroken wall retains the upper chapel lights behind the
  // shallow projecting screen all along Great Siege Square.
  const middle=roof+.974
  for(const u of [3.791,10.717,17.983,25.372,32.703,39.478]){
    const r=2.462
    f.box(u,middle+.786,.093,2*r,1.493,.178,0x5b5043)
    archBand(f,u,middle+1.495,.016,0,0,r,.117,0x443931)
    archBand(f,u,middle+1.493,.173,r,r,.201,.212,light)
    for(let k=-5;k<=5;k++){
      const height=1.494+Math.sqrt(r*r-(k*.424)**2)
      f.box(u+k*.424,middle+height/2,.219,.053,height,.048,iron)
    }
  }
  moulding(f,21.638,top-.126,0,43.144,.403)
}
function east(w,f,top){
  const x=19.839,b=f.grade(x)+.208
  moulding(f,f.L/2,top-.267,0,f.L,.389)
  const g=f.grade(f.L/2)
  for(const u of [.531,5.622,11.269,15.467,24.189,30.734,36.296,41.857]){
    f.box(u,(top+g)/2,.191,.671,top-g+.831,.431,stone)
    moulding(f,u,top-.69,.358,.687,.311)
    block(w,f,u,.218,.738,.513)
  }
  for(const u of [3.462,8.518,13.49,27.398,33.421,39.211]){
    barred(f,u,b+5.117,.117,1.786,3.074,u===27.398||u===13.49)
    f.box(u,b+2.097,.065,.593,.813,.117,light)
    f.box(u,b+2.107,.148,.39,.629,.093,0x302923)
  }
  f.box(x,b+4.297,.198,7.145,8.931,.413,stone)
  f.box(x,b+1.951,.464,3.835,4.174,.227,walnut)
  f.box(x,b+1.998,.614,.069,3.983,.102,bronze)
  for(const s of sides){
    for(let j=0;j<3;j++){
      f.box(x+s*.959,b+.678+1.292*j,.621,1.61,1.119,.117,0x58372b)
      f.box(x+s*.959,b+.678+1.292*j,.681,1.406,.934,.065,walnut)
    }
    f.box(x+s*3.11,b+3.817,.431,.856,7.787,.52,light)
    f.box(x+s*2.197,b+2.094,.593,.314,4.414,.487,light)
    moulding(f,x+s*3.116,b+7.813,.594,.925,.41)
    f.ball(x+s*.212,b+1.385,.729,.083,.079,.081,bronze)
  }
  archBand(f,x,b+4.024,.382,0,0,1.943,.21,nearBlack)
  archBand(f,x,b+4.024,.475,1.956,1.948,.328,.375,light)
  for(let i=-4;i<=4;i++)for(const sign of sides)f.box(x+i*.35,b+4.837,.649,.027,1.17,.041,bronze,sign*.697)
  cross(f,x,b+4.712,.698,.375,white)
  pediment(f,x,b+7.822,.424,7.863,1.661)
  f.solid(x,b+7.732,.921,new T.TorusGeometry(1.015,.193,6,20),stone)
  f.column(x,b+6.246,.711,.323,.178,.623,light,8)
  f.box(x,b-.146,.554,4.818,.304,1.169,light)
  block(w,f,x,.421,7.264,.904)
}
export function cathedralMuseum(w,f,top){
  const h=f.grade(f.L/2),width=f.L
  moulding(f,width/2,top-.273,0,width,.497)
  moulding(f,width/2,h+4.754,0,width,.3)
  for(const u of [.519,5.355,11.264,17.568,23.51,28.046]){
    f.box(u,(top+h)/2,.098,.732,top-h+1.104,.302,stone)
    moulding(f,u,h+4.511,.154,.775,.223)
  }
  for(const u of [3.055,8.193,14.413,20.415,25.724]){
    const b=f.grade(u)
    barred(f,u,h+5.719,.063,1.798,3.268)
    f.box(u,h+9.217,.177,2.331,.154,.496,light)
    if(u===8.193||u===25.724){
      f.box(u,b+1.713,.128,2.07,3.541,.247,light)
      f.box(u,b+1.611,.263,1.879,3.267,.131,walnut)
      for(const sign of sides)f.box(u+sign*.457,b+1.627,.332,.808,2.927,.085,0x352b23)
      moulding(f,u,b+3.539,.212,2.53,.296)
      block(w,f,u,.171,2.348,.387)
    }else barred(f,u,b+.811,.011,1.433,2.207)
  }
}

// Variable sections through Sciortino's three figures. At the front, the
// original photograph wraps across the convex bronze and its folds. The
// back is closed with a dark patinated shell against the stone upright.
function siegeFigures(w,f,b){
  const scale=.00805,cu=478
  const patina=new T.MeshStandardMaterial({name:'Great Siege bronze',roughness:.51,metalness:.375,color:0x354239,side:T.DoubleSide})
  const u=p=>(p-cu)*scale,y=p=>b+(490-p)*scale
  function section(points,z,pleat=0){
    for(const rear of [false,true]){
      const pos=[],uv=[],idx=[],n=10
      for(let j=0;j<points.length;j++){
        const [v,l,r,thick,forward=0]=points[j]
        for(let i=0;i<=n;i++){
          const t=i*pi/n,c=Math.cos(t),s=Math.sin(t),px=l+(r-l)*(.5-.5*c)
          const relief=pleat*Math.sin(i*2.574+j*.224)
          pos.push(u(px),y(v),z+forward+(rear?-1:1)*s*(thick+relief))
          uv.push(px/960,1-v/640)
          if(i<n&&j<points.length-1){
            const a=j*(n+1)+i,k=a+n+1
            if(rear)idx.push(a,k,a+1,k,k+1,a+1)
            else idx.push(a,a+1,k,k,a+1,k+1)
          }
        }
      }
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      g.setIndex(idx);g.computeVertexNormals()
      f.solid(0,0,0,g,rear?patina:M)
    }
  }
  const central=[
    [488,414,544,.188],[472,431,527,.197],[445,436,517,.19],[394,438,518,.201],
    [342,435,522,.229],[295,431,524,.247],[264,436,523,.201],[236,434,523,.179],
    [206,423,533,.228],[183,424,531,.193],[169,446,510,.151],[156,463,492,.102],
    [144,463,489,.101],[127,456,494,.143],[109,455,496,.132],[95,461,491,.073],[90,473,479,.009]]
  section(central,.27,.017)
  for(const s of sides){
    const list=[[490,379,427,.077],[473,370,426,.151],[453,363,427,.176],[413,365,431,.156],
      [350,361,432,.184],[313,342,436,.194],[289,324,435,.221],[267,329,427,.207],
      [243,345,427,.217],[219,349,424,.196],[204,373,423,.168],[193,375,410,.123],
      [183,365,403,.136],[164,368,400,.124],[150,374,394,.087],[145,381,390,.014]]
    if(s>0)for(const row of list){
      const l=row[1],r=row[2];row[1]=946-r;row[2]=946-l
      if(row[0]<200)row[0]+=8
      if(row[0]>=295)row[2]+=8
    }
    section(list,.116,.028)
    const dx=s<0?357:590
    section([[300,dx-13,dx+8,.059],[267,dx-18,dx+16,.116],[247,dx-15,dx+13,.103],
      [236,dx-5,dx+4,.036]],.302)
    f.ball(u(s<0?363:580),y(180),-.007,.087,.11,.108,patina)
    f.ball(u(s<0?385:561),y(154),.113,.149,.046,.153,patina)
    // A raised fold in the gown and the long forward-leaning sword.
    f.box(u(s<0?389:559),y(395),.242,.026,.989,.038,0x38443a,s*.108)
  }
  section([[463,466,486,.043,-.029],[389,455,495,.056,.056],[318,447,506,.08,.103],
    [280,440,505,.086,.156],[264,445,509,.067,.132]],.45)
  section([[280,439,487,.043,.23],[258,426,477,.086,.202],[233,424,448,.097,.118],
    [202,422,448,.095,.079],[177,433,445,.041,.038]],.354)
  section([[293,478,501,.046,.216],[278,476,514,.076,.214],[260,500,523,.084,.179],
    [229,515,534,.089,.144],[197,517,536,.092,.052],[180,514,528,.034,.037]],.354)
  for(const s of sides)f.box(s*.12,b+3.144,.272,.028,.159,.034,bronze,s*-.137)
}
function siegeMonument(w){
  const x=405.44,z=18.44,f=frame(w,[x,z],[x-1,z]),p=survey(w,f),g=w.ground(x,z),b=g+1.586
  const marble=0xe4dfd1
  for(const [offset,a,d,h] of [[.076,5.203,3.347,.398],[.271,4.326,2.744,.174],[.389,3.797,2.436,.134],
    [.655,3.545,2.358,.454],[.963,2.954,2.173,.205],[1.226,2.435,1.94,.345],[1.48,2.28,1.633,.179]]){
    f.box(0,g+offset,0,a,h,d,marble)
  }
  f.box(0,g+1.194,1.011,1.082,.845,.653,marble)
  p(M,rect(415,494,542,569),0,g+.947,1.345,1.013,.617,{gain:1.054})
  for(const s of sides){
    f.box(1.224*s,g+1.053,.044,.474,.57,2.081,marble)
    f.box(.934*s,b+.68,-.254,.314,1.549,.427,marble)
    f.box(.941*s,g+.982,.787,.769,.097,.749,marble)
  }
  f.box(0,b+.78,-.355,1.9,1.677,.424,marble)
  f.box(0,b-.014,0,1.818,.078,1.369,bronze)
  block(w,f,0,0,5.225,3.365)
  siegeFigures(w,f,b)
  const lamp=0x47443b
  for(const sign of sides){
    const u=sign*9.057,d=1.817,b=w.ground(...f.at(u,d))
    f.column(u,b+.351,d,.13,.216,.841,lamp,10)
    f.column(u,b+1.803,d,.054,.113,2.557,lamp,9)
    for(const h of [.26,.841,2.871,3.065])f.column(u,b+h,d,.139,.162,.078,lamp)
    for(const [a,c] of [[0,0],[-.615,.216],[.615,.216],[.051,-.592]]){
      const h=a===0?3.94:3.522
      f.box(u+a*.5,b+3.129,d+c*.5,.052,.698,.065,lamp,-a*1.36,c*.95)
      f.column(u+a,b+h-.244,d+c,.133,.051,.152,lamp)
      f.ball(u+a,b+h,d+c,.235,.263,.231,0xf4edda,8)
    }
    block(w,f,u,d,.391,.398)
  }
  // Several low tributes and a planted strip at the base. No portraits or
  // unverified personal text are imported from the reference photographs.
  f.box(0,g+.061,2.137,6.05,.241,.876,stone)
  f.box(0,g+.187,2.143,5.864,.04,.716,0x534133)
  block(w,f,0,2.154,6.056,.938,.458)
  for(let i=-8;i<=8;i++){
    const u=.326*i
    if(Math.abs(i)<3){
      f.column(u,g+.292,2.27,.072,.077,.199,i%2===0?0x822e29:0xf3e7c8)
      f.ball(u,g+.391,2.27,.017,.034,.018,0xffc68a,5)
      continue
    }
    f.ball(u,g+.352,2.133,.272,.223,.315,i%2?0x54582d:0x404f2d,6)
    f.ball(u+.05,g+.566,2.064,.098,.095,.086,0xae322e,5)
  }
}
function ficus(w){
  let seed=4088
  const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const leaves=sprigs(w,rng)
  for(const [x,z,r] of [[418.96,21.58,2.236],[412.364,22.123,2.657],[401.52,22.456,2.498],
    [394.562,21.538,2.381],[352.392,30.843,2.966],[352.632,80.832,2.77]]){
    const h=w.ground(x,z),tree=0x584c3e
    w.block(x,z,.713,.729)
    w.cyl(x,h+1.297,z,.177,.364,2.872,tree,8)
    for(let k=0;k<3;k++){
      const a=k*2.17+x,s=Math.sin(a),c=Math.cos(a)
      w.cyl(x+s*.676,h+3.762,z+c*.661,.087,.176,3.073,tree,7,-.484*s,.484*c)
      w.ball(x+s*1.169,h+5.271,z+c*1.075,r*.886,1.203,r*.786,0x354625,7)
    }
    for(let i=0;i<114;i++){
      const theta=i*2.39996,dy=rng()*2-1,v=Math.sqrt(1-dy*dy)*r*(.98+.447*rng())
      leaves(x+v*Math.cos(theta),h+5.572+dy*1.457,z+v*Math.sin(theta),
        1.328+rng()*.77,1.141+rng()*.42,i%2,pi*.5-theta,-dy*.647,rng()-.5)
    }
  }
}
export function coCathedral(w,face,top){
  const f=face(0),p=survey(w,f),b=top-10.627
  westPortal(w,f,p,b)
  tower(w,f,p,5.593,9.893,b,false)
  tower(w,f,p,37.562,9.323,b,true)
  forecourt(w,f,b)
  nave(w,f,b,top)
  visitor(w,face(3),survey(w,face(3)),top)
  east(w,face(2),top)
  // Low roofs abut the museum. The clerestory remains visible above them.
  const south=face(1)
  moulding(south,south.L/2,top-.156,0,south.L,.284)
  for(let i=0;i<5;i++){
    const u=24.689+i*8.22
    barred(south,u,top-3.816,.082,1.609,2.384)
  }
  siegeMonument(w)
  ficus(w)
}
