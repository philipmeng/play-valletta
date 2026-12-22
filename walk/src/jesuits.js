import {paulJesuits} from './paulEast.js'
import * as T from 'three'
import {surface} from './storefront.js'
import {campusLane} from './harbourLane.js'
import {streetWalls} from './historicCore.js'

// Measurements on the Commons 960px versions. The photos remain unmodified.
// The church faces Merchants Street at edge 3, the college at edge 2.
const stone='stone',pale='light',old='dark',iron=0x302f2a,slate=0x293b38
const shadow=0x453824,green=0x345849,oak=0x473529,brass=0xb5a366
const pi=Math.PI,sides=[-1,1]
const height={church:1440,ihs:644,borgia:1285,statue:1285,sign:720,sash:717,arms:1285}
const detail=(k,q)=>['ju-'+k,960,height[k],q]
const glass=detail('sash',[772,314,894,258,950,578,806,597])
const paleGlass=detail('statue',[400,322,542,318,554,462,389,462])
const openLight=detail('sash',[398,132,442,100,452,260,403,282])

function mould(f,u,y,d,pts,depth,mat=stone){
  const shape=new T.Shape(pts.map(([x,h])=>new T.Vector2(x,h)))
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false})
  f.solid(u,y,d,geo,mat)
}

// Trace the silhouettes of the three statues and two coats of arms. A
// limestone side wall closes each projection when viewed along the street.
function carving(f,key,outline,u,y,d,width,h,thick){
  const xx=outline.map(v=>v[0]),yy=outline.map(v=>v[1])
  const x0=Math.min(...xx),x1=Math.max(...xx),y0=Math.min(...yy),y1=Math.max(...yy)
  const pts=outline.map(([x,y])=>[width*((x-x0)/(x1-x0)-.5),h*(y1-y)/(y1-y0)])
  mould(f,u,y,d,pts,thick,pale)
  const geo=new T.ShapeGeometry(new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y))))
  const {position,uv}=geo.attributes
  for(let i=0;i<uv.count;i++){
    const x=x0+(x1-x0)*(.5+position.getX(i)/width)
    const v=y1-(y1-y0)*position.getY(i)/h
    uv.setXY(i,x/960,1-v/height[key])
  }
  f.solid(u,y,d+thick+.006,geo,'ju-'+key)
}

function cornice(f,u,y,d,b,rows){
  for(const [v,h,t,m=pale,add=0]of rows)f.box(u,y+v,d+t*.5,b+add,h,t,m)
}

function arc(f,u,y,d,r,ry,size,depth,m=pale,n=16,begin=0,end=pi){
  const pts=[]
  for(let j=0;j<=n;j++){
    const a=begin+(end-begin)*j/n
    pts.push([(r+size)*Math.cos(a),(ry+size)*Math.sin(a)])
  }
  for(let j=n;j>=0;j--){
    const a=begin+(end-begin)*j/n
    pts.push([r*Math.cos(a),ry*Math.sin(a)])
  }
  mould(f,u,y,d,pts,depth,m)
}

function panel(f,u,y,d,b,h,t,w,m){
  for(const s of sides){
    f.box(u+s*(b-t)*.5,y+h*.5,d,t,h,w,m)
    f.box(u,y+(h-t)*(1+s)*.5+t*.5,d,b-2*t,t,w,m)
  }
}

function fan(f,u,y,d,r,ry,t,mat=iron,n=10){
  const g=new T.CircleGeometry(r,22,0,pi).scale(1,ry/r,1)
  f.solid(u,y,d,g,0x1c1d1a)
  for(let j=1;j<n;j++){
    const a=j*pi/n,x=r*Math.cos(a),v=ry*Math.sin(a)
    f.box(u+x*.5,y+v*.5,d+.041,.025,Math.hypot(x,v),.036,mat,Math.atan2(-x,v))
  }
  for(const k of [.29,.71])arc(f,u,y,d+.023,r*k,ry*k,.024,.031,mat,10)
  arc(f,u,y,d-.022,r,ry,t,.185,stone)
  arc(f,u,y,d+.111,r+t*.83,ry+t*.83,.063,.108,pale)
  f.box(u,y,d+.056,2*r+.06,.086,.135,mat)
}

function threshold(w,f,u,y,b,t=.51){
  const bottom=Math.min(f.grade(u-b/2),f.grade(u+b/2),y)-.24
  f.box(u,(bottom+y)/2,.33,b,y-bottom,t+.32,old)
  f.box(u,y-.045,.344,b+.076,.095,t+.405,pale)
  w.block(...f.at(u,.33),b+.075,t+.375,f.yaw,.29)
}

function bollard(w,f,u,d){
  const y=f.grade(u)
  f.column(u,y+.516,d,.043,.063,1.09,iron)
  f.column(u,y+.935,d,.046,.047,.093,0xc5994b)
  f.ball(u,y+1.06,d,.046,.046,.046,iron,6)
  w.block(...f.at(u,d),.129,.129,f.yaw)
}

function churchPier(f,u,base,end,b,d,corinthian=false){
  const mid=(base+end)*.5
  f.box(u,mid,d*.435,b+.315,end-base,d*.903,stone)
  f.box(u,mid,d*.64,b,end-base,d*.738,pale)
  cornice(f,u,base,0,b,[[.284,.673,d+.067,old,.148],[.666,.164,d+.153,pale,.274],
    [.801,.126,d+.092,stone,.169]])
  cornice(f,u,end,0,b,[[-.047,.162,d+.239,pale,.381],[-.212,.151,d+.151,stone,.238],
    [-.37,.139,d+.077,pale,.133],[-.499,.073,d+.169,stone,.229]])
  if(corinthian){
    for(const s of sides){
      f.ball(u+s*b*.471,end-.323,d+.156,.192,.192,.149,pale,8)
      f.ball(u+s*b*.471,end-.323,d+.285,.112,.113,.04,stone,7)
    }
    for(let i=-2;i<=2;i++){
      f.box(u+b*i*.175,end-.57,d+.058,.107,.435,.178,stone,-i*.146,-.22)
      f.ball(u+b*i*.175,end-.513+Math.abs(i)*.037,d+.136,.084,.139,.094,pale,6)
    }
  }
}

function entablature(f,u,y,b,d){
  cornice(f,u,y,0,b,[[-1.221,.101,d*.77,stone],[-1.113,.135,d*.832,pale],
    [-.68,.746,d*.69,stone],[-.29,.13,d*.926,old,.075],[-.183,.149,d,stone,.113],
    [-.06,.128,d+.095,pale,.15],[.071,.155,d*.84,stone,.065]])
  const n=Math.round(b/1.29)
  for(let i=0;i<n;i++){
    const x=u+b*((i+.5)/n-.5)
    f.box(x,y-.697,d*.728,.338,.638,.114,pale)
    for(const s of sides)f.box(x+s*.103,y-.692,d*.821,.052,.512,.057,stone)
    f.box(x,y-1.214,d*.844,.415,.119,.136,pale)
  }
}

function portal(w,f,x,y){
  const b=3.074,h=4.669
  threshold(w,f,x,y,b+.649,.882)
  f.box(x,y+h/2,.078,b,h,.135,0x171613)
  // The exterior studies show a deep open door, with the leaves against
  // the jambs. The inner pair of doors remains in shadow.
  for(const s of sides){
    const u=x+s*b*.25
    f.box(u,y+h*.469,.158,b*.487,h*.944,.048,0x282020)
    for(const [v,r] of [[.23,1.23],[1.63,1.71],[3.54,.636]]){
      panel(f,u,y+v,.194,1.157,r,.077,.049,0x45332b)
    }
    f.box(x+s*(b*.5-.069),y+h*.5,.314,.126,h,.584,oak)
    f.box(x+s*(b*.5+.139),y+h*.5,.321,.279,h,.644,stone)
    f.box(x+s*(b*.5+.366),y+h*.5,.229,.163,h,.481,pale)
    f.box(x+s*(b*.5+.537),y+h*.5,.231,.197,h,.405,stone)
    f.box(x+s*(b*.5+.386),y+.293,.274,.793,.687,.583,old)
    f.box(x+s*(b*.5+.386),y+.677,.293,.867,.122,.642,pale)
    f.box(x+s*(b*.5+.489),y+h-.362,.345,.345,1.13,.538,pale)
    f.ball(x+s*(b*.5+.497),y+h-.821,.57,.177,.19,.089,stone)
    f.box(u-s*.627,y+1.387,.225,.051,.443,.064,brass)
    bollard(w,f,x+s*2.211,1.319)
  }
  cornice(f,x,y+h,0,4.462,[[.028,.199,.572,pale],[.435,.649,.493,stone],
    [.825,.115,.561,pale],[.997,.224,.687,stone,.211],[1.165,.145,.859,pale,.751],
    [1.308,.164,1.008,stone,1.012],[1.425,.103,1.116,pale,1.11]])
  panel(f,x,y+h+.115,.525,2.864,.561,.091,.114,pale)
  const spring=y+h+1.458
  for(const s of sides){
    arc(f,x,spring,.387,2.476,1.136,.186,.395,stone,12,s<0?1.838:0,s<0?pi:1.304)
    arc(f,x,spring,.712,2.62,1.288,.122,.197,pale,12,s<0?1.824:0,s<0?pi:1.318)
    const p=x+s*.984
    f.solid(p,spring+.438,.777,new T.TorusGeometry(.186,.053,5,14),'light')
    f.ball(p,spring+.438,.754,.164,.164,.091,stone)
    f.box(p+s*.246,spring+.239,.613,.124,.594,.271,pale,s*.773)
  }
  carving(f,'ihs',[[480,106],[517,108],[537,119],[576,118],[575,138],[602,157],[619,190],[616,246],
    [593,273],[575,337],[546,378],[514,393],[480,397],[432,388],[399,350],[373,286],
    [351,231],[350,184],[371,150],[395,135],[396,118],[435,120],[458,108]],
    x,spring+.019,.596,1.882,2.146,.381)
  w.block(...f.at(x,.326),b+1.794,.698,f.yaw)
}

function churchFront(w,f,top){
  const u=14.014,base=f.grade(u),eaves=base+11.483,upper=base+21.673
  const y=base+.242
  // The lower order runs to the side chapels. A much narrower clerestory
  // climbs between reversed scrolls, without a triangular roof pediment.
  f.box(u,(top+upper)/2,-.695,14.141,upper-top+.035,1.488,stone)
  f.box(u,top+.431,-.541,23.399,.904,1.101,stone)
  f.box(u,(y+eaves)*.5,.056,22.887,eaves-y,.198,stone)
  portal(w,f.inset(-.144),u,y)
  entablature(f,u,eaves,23.059,.648)
  for(const s of sides){
    for(const [n,b,d]of [[3.855,.938,.701],[5.15,.882,.61],[6.147,.431,.446],[10.55,.782,.487],[11.312,.437,.358]]){
      const x=u+s*n
      churchPier(f,x,Math.min(y-.51,f.grade(x)-.16),eaves-1.274,b,d)
    }
    entablature(f,u+s*4.933,eaves,3.258,1.011)
    entablature(f,u+s*10.746,eaves,1.864,.863)
    // Shallow blank niche, vent and blind recessed panels in both side bays.
    const x=u+s*8.059
    panel(f,x,base+.96,.187,2.396,3.595,.097,.081,pale)
    panel(f,x,base+5.064,.235,2.264,3.794,.145,.148,pale)
    f.box(x,base+7.627,.211,1.621,.411,.172,0x383027)
    for(let i=-7;i<=7;i++)f.box(x+i*.107,base+7.627,.302,.024,.42,.034,iron)
    arc(f,x,base+8.793,.189,.892,.816,.182,.215,stone)
    arc(f,x,base+8.793,.338,1.023,.952,.089,.096,pale)
    f.box(x,base+8.616,.331,1.328,.139,.143,pale)
    for(const a of sides)f.box(x+a*.826,base+5.297,.342,.261,.385,.224,stone,a*.417)
    // Shoulder and winged head, following the projecting scroll in the street photograph.
    const xx=u+s*7.071
    const profile=[[0,0],[0,6.844],[.364,6.729],[.756,6.28],[1.084,5.27],[1.412,3.82],
      [1.824,2.242],[2.17,1.501],[2.941,1.268],[3.517,1.681],[3.825,1.742],[3.875,0]]
    mould(f,xx,eaves+.074,-.611,profile.map(([a,b])=>[s*a,b]),.933,stone)
    f.solid(xx+s*.487,eaves+5.672,.359,new T.TorusGeometry(.466,.115,6,16),pale)
    f.box(xx+s*3.531,eaves+.985,.203,1.093,1.749,.458,pale)
    cornice(f,xx+s*3.531,eaves+1.793,0,1.188,[[0,.198,.615],[.169,.189,.79,stone,.187]])
    carving(f,'church',[[587,301],[611,305],[634,330],[643,371],[637,399],[643,414],
      [634,451],[624,462],[603,447],[580,428],[572,393],[563,364],[566,323]],
      xx+s*.989,eaves+1.778,.327,1.585,3.895,.154)
    for(const [delta,b,d]of [[4.082,.915,.523],[5.37,.922,.431],[6.263,.485,.277]])
      churchPier(f,u+s*delta,eaves+.186,upper-.741,b,d,true)
    cornice(f,u+s*5.147,upper-.527,0,3.693,[[0,.172,.816],[.191,.21,.901,stone,.074],[.429,.211,.974,pale,.192]])
  }
  // Blind centre opening with lateral carving at clerestory height.
  const panelBase=eaves+.886
  f.box(u,panelBase+2.743,.132,4.601,5.486,.254,stone)
  panel(f,u,panelBase,.268,4.683,5.612,.241,.247,pale)
  panel(f,u,panelBase+.277,.302,4.189,5.058,.07,.131,stone)
  cornice(f,u,panelBase,0,5.167,[[-.272,.195,.653,stone],[-.064,.222,.814,pale,.195],
    [5.706,.188,.539,pale],[5.876,.183,.689,stone,.231],[6.049,.164,.843,pale,.584]])
  arc(f,u,panelBase+6.094,.281,2.67,.918,.257,.396,stone)
  arc(f,u,panelBase+6.094,.627,2.853,1.129,.131,.184,pale)
  f.ball(u,panelBase+6.416,.417,.591,.497,.171,pale,10)
  for(const s of sides){
    f.ball(u+s*2.662,panelBase+4.763,.286,.224,.376,.231,stone)
    f.box(u+s*2.612,panelBase+4.127,.23,.316,.798,.257,pale,s*.21)
    for(let i=0;i<6;i++)f.ball(u+s*(2.653+.079*Math.sin(i)),panelBase+3.732-i*.29,.261,.169-i*.013,.174,.157,stone,6)
  }
  cornice(f,u,upper-.362,0,14.181,[[0,.232,.502,stone],[.18,.099,.609,pale,.131],[.291,.145,.634,stone,.205]])
  w.block(...f.at(u,.189),23.665,.508,f.yaw)
}

function grating(f,x,y,b,h){
  f.box(x,y+h/2,.038,b+.219,h+.175,.071,shadow)
  surface(f,glass,x,y,.083,b,h)
  panel(f,x,y-.134,.117,b+.239,h+.275,.129,.136,pale)
  for(let i=-4;i<=4;i++)f.box(x+i*b/9,y+h/2,.177,.027,h,.035,iron)
  for(let i=1;i<=9;i++)f.box(x,y+i*h/10,.182,b,.025,.036,iron)
  cornice(f,x,y,.012,b,[[-.142,.104,.274,stone,.404],[h+.152,.16,.274,pale,.355]])
}

function oratory(w,face,top){
  const ring=streetWalls.find(([r])=>r[0][0]===604.4)[0]
  const [x,z]=ring[0],base=w.ground(x,z)
  const plan=new T.Shape(ring.map(([a,b])=>new T.Vector2(a-x,z-b)))
  const shell=new T.ExtrudeGeometry(plan,{depth:top-base+2,bevelEnabled:false}).rotateX(-pi/2)
  w.mesh(shell,stone,x,base-2,z)
  for(let i=0;i<3;i++)w.fence(...ring[i],...ring[i+1],.26)
  const west=face(0).inset(-9.657).slice(-.185,51.644)
  const end=face(3).slice(face(3).L,face(3).L+9.661).inset(.018)
  const back=face(1).slice(-9.718,0)
  for(const f of [end,west,back]){
    cornice(f,f.L/2,top,0,f.L,[[0,.182,.22,pale,.021],[-.221,.294,.104,stone]])
    f.box(f.L/2,base+1.073,.027,f.L,3.023,.085,old)
  }
  for(const a of [1.61,7.728])grating(end,a,base+5.863,1.393,2.577)
  panel(end,4.735,base+5.609,.131,2.195,3.069,.169,.148,pale)
  mould(end,4.831,top,-.36,[[-4.839,0],[0,2.159],[4.83,0]],.516,stone)
  for(const s of sides)end.box(4.831+s*2.39,top+1.086,.105,5.369,.128,.412,pale,-s*.419)
  for(const u of [.164,9.439])end.box(u,base+5.77,.083,.174,11.682,.171,0x826451)
  for(let i=0;i<8;i++){
    const u=3.912+i*6.135
    const y=top-3.872
    west.box(u,y+1.036,.059,2.058,2.065,.093,shadow)
    surface(west,paleGlass,u,y,.121,1.862,1.868)
    fan(west,u,y+2.057,.109,1.024,.297,.1,oak,5)
    west.box(u,y-.115,.157,2.39,.218,.353,pale)
    if(i%2===0)panel(west,u,base+3.322,.091,1.945,3.418,.109,.155,pale)
  }
  for(const u of [14.792,38.463]){
    const y=west.grade(u)+.144
    west.box(u,y+1.848,.068,2.161,3.697,.125,oak)
    for(const s of sides){
      panel(west,u+s*.524,y+.114,.156,.995,3.382,.099,.092,0x634a32)
      west.box(u+s*1.209,y+1.856,.143,.237,3.812,.343,pale)
    }
    cornice(west,u,y+3.772,0,2.758,[[0,.194,.441,stone],[.176,.164,.551,pale,.175]])
    threshold(w,west,u,y,2.546,.322)
  }
  // St Francis faces diagonally over the junction. The silhouette terminates
  // on the stone drum, with independent hands and folds projected above it.
  const diagonal={solid:(u,y,d,g,m)=>w.mesh(g,m,x-.7071*(u+d),y,z+.7071*(u-d),-pi*.75)}
  for(const [y,h,r,b,m]of [[.308,.761,.49,.513,old],[1.837,2.413,.439,.464,pale],
    [3.085,.155,.481,.472,stone],[3.202,.101,.511,.493,pale],[3.303,.102,.577,.529,stone]]){
    w.cyl(x-.227,base+y,z-.227,r,b,h,m,16)
  }
  end.box(9.424,base+5.871,.138,.559,11.82,.311,pale)
  west.box(.26,base+5.871,.138,.559,11.82,.311,pale)
  carving(diagonal,'borgia',[[414,110],[437,99],[458,108],[462,135],[457,149],[485,159],[508,185],
    [524,215],[551,193],[568,215],[550,243],[526,248],[504,273],[490,277],[490,304],[507,327],
    [516,414],[544,437],[550,471],[532,491],[529,523],[405,524],[408,490],[393,399],[381,351],
    [345,322],[302,278],[284,227],[280,177],[254,143],[276,132],[308,162],[349,192],[378,184],[416,154]],
    0,base+3.343,.218,1.701,2.413,.264)
  w.block(x-.194,z-.194,.949,.949,pi*.75)
  // Narrow iron guard posts under the exposed corner.
  for(let i=0;i<4;i++)bollard(w,west,1.841+i*.32,.362)
  west.box(2.321,base+1.085,.361,1.135,.059,.113,iron)
  grating(back,4.923,top-4.772,1.494,2.436)
}

function skyline(w,f,top){
  const x=14.014
  // The measured nave is higher than both side aisles and runs in the
  // direction of the crossing. Each roof ends behind the public wall.
  f.box(x,top+2.838,-22.109,13.339,5.796,43.575,stone)
  f.box(x,top+5.811,-22.109,13.822,.201,43.637,pale)
  f.box(x-1.094,top+2.984,-45.148,22.611,6.037,12.573,stone)
  f.box(x+1.129,top+3.187,-32.274,27.459,6.437,12.495,stone)
  for(const s of sides)for(let j=0;j<4;j++){
    const a=x+s*9.244,d=-4.878-j*6.338
    f.column(a,top+.178,d,2.362,2.526,.548,stone,12)
    f.ball(a,top+.352,d,2.323,1.056,2.323,0xb39675,10)
    f.column(a,top+1.414,d,.411,.549,.196,pale,9)
  }
  const cx=15.944,cz=-32.394,base=top+6.169
  for(const [h,r,t,m]of [[2.39,7.117,4.87,stone],[4.581,7.264,.267,pale],[4.94,7.425,.395,stone],
    [5.227,7.519,.208,pale],[5.53,7.122,.415,stone]]){
    f.column(cx,base+h,cz,r,r,t,m,16)
  }
  const cap=new T.SphereGeometry(7.02,24,10,0,pi*2,0,pi*.5).scale(1,.935,1)
  f.solid(cx,base+5.721,cz,cap,0xbb987b)
  for(let j=0;j<8;j++){
    const a=j*pi/4,c=Math.cos(a),s=Math.sin(a)
    const [X,Z]=f.at(cx+6.955*s,cz+6.955*c)
    w.box(X,base+2.285,Z,1.252,2.778,.229,slate,f.yaw+a)
    for(const k of sides)w.box(X+k*.695*Math.cos(f.yaw+a),base+2.293,Z-k*.695*Math.sin(f.yaw+a),
      .157,2.948,.31,pale,f.yaw+a)
    const rib=[]
    for(let i=0;i<=10;i++){
      const a=i*pi/20,r=7.014*Math.cos(a)
      rib.push(new T.Vector3(s*r,6.582*Math.sin(a),c*r))
    }
    f.solid(cx,base+5.711,cz,new T.TubeGeometry(new T.CatmullRomCurve3(rib),11,.113,5,false),pale)
  }
  f.column(cx,base+12.264,cz,1.138,1.53,.475,pale,12)
  f.column(cx,base+13.133,cz,.81,.91,1.326,stone,8)
  f.ball(cx,base+13.738,cz,.914,.739,.914,pale,9)
  f.box(cx,base+14.9,cz,.087,1.017,.088,iron)
  f.box(cx,base+15.061,cz,.589,.076,.084,iron)
  const a=10.317,v=top+6.01,d=-43.901
  f.box(a,v+.76,d,4.702,1.695,4.452,stone)
  for(const i of sides)for(const j of sides)f.box(a+i*1.683,v+3.209,d+j*1.649,.861,3.451,.887,pale)
  f.column(a,v+3.21,d,.373,.86,1.21,0x554d37,10)
  f.column(a,v+2.601,d,.914,1.016,.124,0x494936,12)
  f.box(a,v+4.943,d,4.786,.389,4.609,pale)
  f.ball(a,v+5.074,d,2.021,.966,2.019,stone,8)
}

export function jesuits(w,face,top){
  const f=face(3),rear=face(1)
  oratory(w,face,top)
  churchFront(w,f,top)
  skyline(w,f,top)
  // The adjoining high arched bay belongs to the passage at the end of
  // the college frontage, above the small door at pavement level.
  const x=1.196,y=f.grade(x)+.144
  f.box(x,top+2.56,-.49,2.419,5.139,1.019,stone)
  f.box(x,y+1.499,.071,1.678,2.998,.12,oak)
  panel(f,x,y,.169,1.775,3.041,.138,.167,pale)
  fan(f,x,y+3.026,.111,.855,.875,.133)
  f.box(x,y+8.619,.079,1.938,4.917,.099,shadow)
  fan(f,x,y+11.059,.122,.968,.634,.13)
  surface(f,paleGlass,x,y+6.199,.148,1.683,3.421)
  for(let i=-6;i<=6;i++)f.box(x+i*.143,y+6.664,.264,.024,1.084,.034,iron)
  f.box(x,y+7.224,.266,2.01,.077,.068,iron)
  surface(f,openLight,x,top+.717,.092,1.275,2.616)
  paulJesuits(w,rear,top)
}

// The upper and lower openings share vertical axes but have different
// glazing bars. The dark lower windows have alternating heads and corbels.
function campusWindow(f,piece,u,y,b,h,style=0){
  const bottom=style===1||style===2,head=bottom?y+h+.525:y+h+.226
  const bar=(a,v,d,b,h,t,c,angle=0)=>piece(f,a,v,d,b,h,t,c,true,angle)
  f.box(u,y+h*.5,.061,b+.199,h+.198,.087,shadow)
  surface(f,bottom?glass:style===3?paleGlass:openLight,u,y,.118,b,h)
  for(const s of sides){
    bar(u+s*b*.478,y+h*.5,.14,.059,h,.061,green)
    bar(u,y+(1+s)*h*.5,.141,b+.05,.062,.076,green)
    bar(u+s*(b/2+.103),y+h*.5,.108,.142,h+.232,.172,0xc2ab85)
  }
  bar(u,y+h/2,.134,.06,h,.073,green)
  for(let j=1;j<=3;j++)bar(u,y+h*j/4,.131,b,.027,.043,green)
  f.box(u,y-.092,.143,b+.389,.169,.351,stone)
  bar(u,y-.034,.206,b+.457,.069,.311,0xd5c3a1)
  f.box(u,y+h+.101,.101,b+.37,.169,.237,stone)
  if(!bottom){
    f.box(u,head,.145,b+.529,.116,.376,pale)
    if(style===3)for(const s of sides){
      bar(u+s*(b/2+.365),y+h/2,.168,.556,h,.112,0x405946)
      for(let i=0;i<14;i++)bar(u+s*(b/2+.365),y+(i+.5)*h/14,.244,.479,.029,.056,0x73806a)
    }
    return
  }
  for(const s of sides){
    const x=u+s*(b/2+.079)
    f.box(x,y-.242,.168,.218,.171,.369,pale)
    f.box(x,y-.452,.111,.151,.417,.184,stone,0,.342)
    f.ball(x,y-.349,.297,.135,.13,.103,stone,6)
  }
  f.box(u,head-.164,.118,b+.262,.288,.215,old)
  f.box(u,head+.035,.185,b+.668,.148,.463,stone)
  const r=b/2+.313
  if(style===1){
    arc(f,u,head+.1,.108,r-.143,.296,.154,.254,old,10)
    arc(f,u,head+.1,.311,r-.112,.411,.08,.136,pale,10)
  }else for(const s of sides){
    f.box(u+s*r*.552,head+.316,.24,r*1.07,.153,.378,old,-s*.391)
    f.box(u+s*r*.557,head+.437,.291,r*1.134,.077,.42,pale,-s*.391)
  }
}

function campusGate(w,f,x,base,roof){
  const b=2.647,r=b/2,h=3.624
  threshold(w,f,x,base,b+.42,.482)
  f.box(x,base+h/2,.063,b,h,.086,0x18221e)
  for(const s of sides){
    const u=x+s*b*.248
    f.box(u,base+1.39,.113,b*.482,2.781,.093,0x183126)
    for(const [y,t] of [[.123,.761],[1.006,1.653]])panel(f,u,base+y,.168,1.063,t,.083,.055,0x294439)
    f.box(u-s*.533,base+1.244,.219,.057,.489,.065,brass)
    const a=x+s*1.959
    f.box(a,(roof+base)*.5,.096,.796,roof-base,.148,stone)
    f.box(a,base+2.846,.197,.514,5.856,.267,pale)
    for(let i=0;i<8;i++){
      f.box(a,base+.368+i*.667,.291,.709,.412,.326,stone)
      f.box(a,base+.158+i*.667,.281,.677,.052,.274,pale)
    }
    f.box(x+s*1.436,base+h/2,.142,.234,h,.317,pale)
    f.box(a,base+.219,.293,.883,.721,.581,old)
    f.box(a,base+5.586,.256,.875,.258,.649,pale)
    f.box(a,base+5.841,.297,.726,.312,.592,stone)
    f.box(a,base+6.088,.363,1.033,.22,.837,pale)
    f.box(a-s*.231,base+6.47,.401,1.682,.211,.904,stone,-s*.419)
    f.box(a-s*.231,base+6.612,.51,1.816,.116,.946,pale,-s*.419)
    f.box(a-s*.947,base+6.464,.446,.176,.638,.926,stone)
    const q=s<0?[229,779,405,780,402,898,220,897]:[532,781,711,779,718,892,532,898]
    surface(f,detail('statue',q),x+s*.899,base+5.132,.192,1.129,.63)
  }
  fan(f,x,base+h,.132,r,1.316,.213,iron,14)
  const cap=new T.CircleGeometry(1,22,0,pi)
  const {position,uv}=cap.attributes
  for(let j=0;j<uv.count;j++)uv.setXY(j,(480+312*position.getX(j))/960,1-(396-188*position.getY(j))/720)
  cap.scale(r,1.306,1)
  f.solid(x,base+h,.151,cap,'ju-sign')
  f.box(x,base+3.176,.185,b+.166,.89,.147,0x131b17)
  surface(f,detail('sign',[113,396,844,397,878,653,82,653]),x,base+2.728,.269,b+.192,.899)
  f.box(x,base+3.625,.201,b+.213,.079,.221,0x213029)
  mould(f,x,base+4.856,.228,[[-.231,0],[.231,0],[.427,1.061],[-.427,1.061]],.501,pale)
  f.box(x,base+5.961,.481,1.044,.219,.806,pale)
  f.box(x,base+6.731,.188,1.827,1.764,.296,stone)
  carving(f,'statue',[[482,516],[494,495],[517,495],[528,516],[515,542],[531,554],[553,568],[563,562],
    [574,577],[560,606],[568,623],[551,638],[548,664],[537,679],[545,724],[538,744],[387,746],
    [365,731],[379,713],[375,688],[393,676],[421,679],[438,624],[424,576],[452,559],[478,552]],
    x,base+6.063,.457,1.637,2.072,.281)
  for(const [y,h,b] of [[8.198,3.323,1.683],[13.385,2.772,1.636]]){
    surface(f,paleGlass,x,base+y,.128,b,h)
    panel(f,x,base+y-.201,.162,b+.386,h+.375,.166,.211,pale)
    f.box(x,base+y+h*.5,.163,.073,h,.079,green)
    f.box(x,base+y+h*.681,.167,b,.115,.081,green)
    f.box(x,base+y-.094,.264,b+.763,.182,.625,pale)
    cornice(f,x,base+y+h+.364,0,b+.57,[[0,.2,.363,stone],[.162,.142,.624,pale,.338]])
    arc(f,x,base+y+h+.227,.169,b*.65,.387,.163,.331,stone)
  }
  f.box(x,roof-.271,.155,5.018,.197,.525,pale)
  w.block(...f.at(x,.177),4.734,.558,f.yaw)
}

function kaiseki(w,f,x){
  // No. 77 is a small cellar door below the regular window bank.
  const y=f.grade(x),b=1.893,h=2.181,red=0x753831
  f.box(x,y+h/2,.052,b,h,.071,0x221d1a)
  for(const s of sides){
    f.box(x+s*(b/2+.107),y+h*.49,.124,.221,h+.09,.258,old)
    f.box(x+s*.767,y+h*.487,.226,.349,h*.967,.141,red)
    panel(f,x+s*.767,y+.104,.317,.28,h-.242,.043,.055,0x9d5849)
    f.box(x+s*.326,y+h*.444,.135,.04,h*.834,.055,0x4e4033)
    f.box(x+s*.489,y+.482,.09,.073,.973,.084,brass)
  }
  f.box(x,y+h+.093,.147,b+.493,.192,.349,stone)
  for(let j=0;j<3;j++)f.box(x,y+.056+j*.066,.133,1.139-j*.125,.039,.118-j*.022,0x6b5946)
  const c=document.createElement('canvas')
  c.width=512;c.height=284
  const t=c.getContext('2d')
  t.fillStyle='#3b322b';t.fillRect(0,0,512,284)
  t.fillStyle='#f9e2b4';t.textAlign='center';t.textBaseline='middle'
  t.font='52px Georgia, serif';t.fillText('K A I S E K I',256,107)
  t.font='21px Arial, sans-serif';t.fillText('MEDITERRANEAN  +  ASIAN',256,184)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  const sign=new T.MeshStandardMaterial({map,side:T.DoubleSide})
  sign.name='77 Merchants Street'
  f.box(x+1.546,y+1.642,.153,.694,.405,.138,0x887250)
  f.solid(x+1.546,y+1.642,.226,new T.PlaneGeometry(.664,.373),sign)
  f.box(x+1.546,y+1.983,.148,.208,.217,.094,0x9e3635)
  w.block(...f.at(x,.131),b+.393,.326,f.yaw)
}

function merchants(w,f,piece,roof){
  const x=f.L-5.652,y=f.grade(x)+.173
  campusGate(w,f,x,y,roof)
  const lower=y+2.143
  for(let i=0;i<9;i++){
    const u=2.096+i*3.556
    campusWindow(f,piece,u,lower,1.489,3.192,i%2===0?1:2)
    campusWindow(f,piece,u,y+8.432,1.506,2.912)
    campusWindow(f,piece,u,y+13.427,1.446,2.685)
    if(i===0||i===8){
      f.box(u-1.611,y+9.214,.058,.259,16.042,.094,stone)
      f.box(u-1.611,y+11.958,.137,.496,.187,.357,pale)
    }
    if(i!==3&&i!==1&&i!==7){
      const a=f.grade(u)+.696
      f.box(u,a,.061,.854,.524,.092,0x342f26)
      for(let j=-3;j<=3;j++)piece(f,u+.111*j,a,.136,.027,.501,.041,iron,true)
      f.box(u,a+.353,.128,1.034,.138,.245,old)
    }
  }
  cornice(f,x/2-1.252,y+7.124,0,x-2.504,[[0,.213,.215,stone],[.2,.143,.296,pale]])
  cornice(f,f.L/2,y+12.399,0,f.L,[[0,.172,.253,old],[.157,.167,.382,pale],[.277,.079,.416,stone]])
  f.box(f.L-.519,y+9.216,.137,.327,17.363,.298,stone)
  // The arched link returns into the end bay beside the Jesuits' Church.
  const end=f.L-1.474
  f.box(end,y+1.661,.073,1.599,3.481,.103,0x332722)
  fan(f,end,y+3.417,.152,.796,.721,.156)
  f.box(end,y+8.553,.076,1.86,4.546,.099,shadow)
  surface(f,paleGlass,end,y+6.332,.138,1.756,3.625)
  fan(f,end,y+10.824,.148,.926,.511,.118)
  for(let i=-6;i<=6;i++)piece(f,end+i*.134,y+6.829,.228,.028,1.102,.043,iron,true)
  f.box(end,y+7.365,.202,1.91,.068,.133,iron)
  campusWindow(f,piece,end,y+13.56,1.219,2.503)
  kaiseki(w,f,12.017)
  // Paired low barred openings in the rusticated street base.
  for(const a of [5.652,26.988]){
    const v=f.grade(a)+.163
    f.box(a,v+.686,.077,1.222,1.383,.115,0x483d35)
    panel(f,a,v,.141,1.294,1.538,.111,.142,old)
    for(let i=-3;i<=3;i++)piece(f,a+i*.148,v+.715,.217,.029,1.267,.039,iron,true)
  }
}

function doric(w,f,u,y){
  // The St Paul Street coat of arms is freestanding in an open tympanum.
  // Separate columns, recessed gate and inscription keep the sightlines
  // behind the columns when the player moves along the narrow pavement.
  const x=u,h=3.122,r=1.983,a=y+h+1.021
  f.box(x,y+h/2,.088,3.731,h,.097,0x25201a)
  surface(f,detail('arms',[407,601,592,600,568,944,412,944]),x,y,.151,3.537,h)
  for(let i=-10;i<=10;i++)f.box(x+.171*i,y+h/2,.193,.031,h,.038,iron)
  for(const v of [.322,1.137,2.788])f.box(x,y+v,.192,3.49,.049,.051,iron)
  for(const s of sides){
    const p=x+s*1.035
    f.box(x+s*1.999,y+h*.5,.246,.512,h,.569,pale)
    f.column(p,y+h*.489,.646,.235,.284,h*.987,pale,16)
    for(let j=0;j<12;j++){
      const k=j*Math.PI/6
      f.column(p+.241*Math.sin(k),y+h*.501,.646+.241*Math.cos(k),.016,.031,h*.922,0xc4b799,6)
    }
    f.column(p,y+h-.141,.646,.316,.251,.158,stone,16)
    f.box(p,y+h-.04,.625,.698,.124,.738,pale)
    f.box(x+s*1.98,y+h-.041,.309,.591,.131,.682,pale)
  }
  cornice(f,x,y+h,0,4.661,[[.436,.879,.766,pale],[.917,.136,.975,stone,.114],[1.022,.113,1.081,pale,.275]])
  surface(f,detail('arms',[154,482,826,482,825,580,174,580]),x,y+h+.039,.778,4.578,.81)
  fan(f,x,a+.081,.145,r,1.927,.397,iron,14)
  arc(f,x,a+.081,.254,r+.101,2.028,.133,.271,pale)
  f.box(x,a+.246,.469,2.762,.297,.707,pale)
  carving(f,'arms',[[457,200],[497,193],[542,200],[544,217],[534,223],[563,253],[574,284],[602,252],
    [622,247],[647,258],[655,284],[645,346],[632,366],[659,400],[347,404],[333,377],[344,357],
    [330,315],[340,286],[358,260],[383,270],[403,298],[432,304],[451,251],[469,234]],
    x,a+.361,.297,2.488,1.492,.391)
  threshold(w,f,u,y,4.549,.649)
  for(const s of sides){
    const p=x+s*2.647
    f.column(p,y+2.943,.197,.031,.034,3.747,iron,7)
    const g=new T.PlaneGeometry(.734,2.315,6,8),pos=g.attributes.position
    for(let i=0;i<pos.count;i++){
      const t=g.attributes.uv.getX(i),v=g.attributes.uv.getY(i)
      pos.setXYZ(i,pos.getX(i)-.161*v+.13*Math.sin(v*3),pos.getY(i),.093*Math.sin(t*8+v*4))
    }
    g.computeVertexNormals()
    f.solid(p,y+3.241,.354,g,s<0?0x982e29:0x293d60)
    if(s<0)f.box(p-.114,y+3.283,.391,.267,2.076,.048,0xf4eddd,0,-.04)
  }
  const board=detail('arms',[809,873,861,876,852,957,790,954])
  f.box(x+2.992,y+.913,.093,.494,.657,.112,iron)
  surface(f,board,x+2.992,y+.589,.158,.477,.632)
  f.box(x-2.419,y+1.092,.171,.395,.698,.292,0x982f25)
  surface(f,detail('arms',[148,809,203,806,208,907,152,913]),x-2.419,y+.756,.329,.391,.667)
  w.block(...f.at(u,.39),4.716,1.032,f.yaw)
}

function universityRear(w,f){
  const x=5.796,y=f.grade(x)+.221
  doric(w,f,x,y)
}

export function oldUniversity(w,f,edge,bays,piece,front){
  if(edge<0||edge>2)return false
  // The corner samples straddle the lane. Use the median of the inner
  // roof strip rather than letting those few low returns step this cornice.
  const top=[17.604,15.374,17.294][edge]
  for(const bay of bays)bay.roof=top
  cornice(f,f.L/2,top,-.021,f.L,[[-.495,.141,.213,stone],[-.266,.223,.298,pale],
    [-.084,.121,.394,stone,.146],[.052,.144,.467,pale,.178]])
  if(edge===2)merchants(w,f,piece,top)
  else if(edge===0)universityRear(w,f)
  else{
    campusLane(w,f,front,piece)
    for(let i=0;i<11;i++){
      const u=3.066+i*4.544
      for(const [y,b,h]of [[6.274,1.498,2.714],[11.227,1.514,2.683]])
        campusWindow(f,piece,u,y,b,h)
    }
    for(const y of [4.662,9.682])f.box(f.L/2,y,.109,f.L,.179,.27,stone)
  }
  return true
}
