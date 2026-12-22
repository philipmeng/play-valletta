import * as T from 'three'
import {surface,glass} from './storefront.js'
import {gallery,lines,returns} from './christopher.js'
import {balcony,hinged,frame} from './theatreStreet.js'

// Both surveys read uphill, facing the south side from the Design Cluster.
// The two portal groups either side of Eagle Street have separate datums.
const steps=298475104,east=298475114
const valid=(id,e)=>id===steps&&e===3||id===east&&e===2
const entries=[
  [[5.085,1.563,.776,3.149],[8.94,1.301,.616,2.751],[14.139,1.308,.731,2.798],
    [18.269,1.352,.648,2.913],[20.783,1.093,.609,2.442]],
  [[2.454,1.244,.625,2.876],[5.227,1.188,.666,2.591],[8.274,1.426,.789,3.287],
    [12.956,1.287,.694,3.076],[16.19,1.237,.677,2.904],[20.289,2.028,.685,2.426]]
]
export function bullReturnCuts(id,e){
  if(valid(id,e))return entries[+(id===east)].map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
export function bullReturnRoofs(id,e,bays){
  if(!valid(id,e))return
  for(let j=0;j<bays.length;j++){
    const b=bays[j]
    b.roof=id===steps?(j<1?-12.913:j<4?-10.994:-8.165):j<4?-17.224:-11.958
    b.seed=1
  }
}
const ivory=0xe6deca,cream=0xd4c39c,stone='stone',light='light',dark='dark'
const grey=0x928b7e,slate=0x3e5267,blue=0x445873,metal=0x262729,green=0x406255,ink=0x27272a
const PI=Math.PI,S=[-1,1],photo=q=>['brt-mesh',1500,1120,q]
const grille=photo([744,502,1111,614,1190,906,786,854])
const ledge=photo([717,49,1145,228,1198,415,721,242])
const sky=photo([848,6,962,4,974,97,856,50])
function bead(f,u,y,b,d=.19){
  f.box(u,y-.049,d*.41,b,.134,d*.83,stone)
  f.box(u,y+.036,d*.48,b+.053,.043,d,light)
  f.box(u,y+.09,d*.49,b+.107,.062,d+.06,stone)
}
function hardware(f,x,y,b,h,c,trim=.058){
  f.box(x,y+h*.5,.052,b+.072,h+.063,.073,ink)
  frame(f,x,y+h*.5,.123,b,h,trim,c)
}
function vent(f,x,y,b,h,c=metal){
  hardware(f,x,y,b,h,c,.033)
  for(let i=0;i<Math.floor(h/.066);i++)f.bar(x,y+.04+i*.066,.175,b-.029,.031,.043,c)
}
function drain(f,x,top,c=0x706352){
  const base=f.grade(x)
  f.column(x,(base+top)/2,.109,.041,.041,top-base,c,8)
  for(let i=base+.61;i<top;i+=2.177)f.column(x,i,.109,.059,.062,.05,metal,8)
}
function loop(f,x,y,d,r,c,span=2*PI,rot=0){
  f.solid(x,y,d,new T.TorusGeometry(r,.011,4,13,span).rotateZ(rot),c)
}
function wire(f,points,r,c){
  f.solid(0,0,0,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),12,r,5),c)
}
function railGate(f,x,y,b,h,open){
  for(const s of S){
    const length=b*.48,d=open?.072:-.119,u=x+s*(open?b*.751:b*.251)
    for(const t of [.031,.253,.502,.747,.969]){
      const x=u+length*(t-.5)
      f.bar(x,y+h/2,d,.021,h,.027,metal)
      if(t>.1&&t<.89)for(const v of [.18,.81])f.ball(x,y+h*v,d,.026,.048,.026,metal,6)
    }
    for(const a of [0,.09,.444,.516,.92,1])f.bar(u,y+h*a,d,length,.02,.022,metal)
    for(const a of [.277,.719])for(const j of S)for(const k of S)
      loop(f,u+j*.062,y+h*a+k*.059,d+.015,.056,metal,4.856,j*k*.731)
    if(open)f.bar(x+s*b*.507,y+h/2,d-.097,.034,h,.189,metal)
  }
}
// No. 6. Pale doors beneath a barred two-light transom with two open
// iron leaves. Keep their folded backs within the stone threshold.
function gateSix(f,door){
  const [x,b,d,h]=door,g=returns(f,door),q=f.inset(d),c=0xbfb8a4
  const clear=h-.972
  q.box(x,g+h/2,.043,b,h,.071,0x463c34)
  for(const s of S){
    const u=x+s*b*.24
    q.box(u,g+.12+clear/2,.089,b*.47,clear,.071,c)
    for(const [v,r] of [[.159,.259],[.439,.114],[.899,.119]]){
      frame(q,u,g+.12+v*clear,.137,b*.383,r*clear,.026,0x8c8372,.037)
      frame(q,u,g+.12+v*clear,.16,b*.363,r*clear-.031,.029,c,.042)
    }
    for(const j of S)frame(q,u+j*b*.101,g+.12+.669*clear,.142,b*.156,.287*clear,.024,grey,.039)
    q.ball(u,g+1.531,.203,.051,.051,.061,metal,8)
    q.box(x+s*b*.485,g+h/2,.149,.079,h,.133,c)
  }
  q.box(x,g+h-.854,.159,b,.132,.156,c)
  q.box(x,g+h-.411,.112,.094,.79,.123,c)
  for(let i=-3;i<=3;i++)q.box(x+b*i*.134,g+h-.438,.184,.019,.745,.029,metal)
  for(let i=0;i<4;i++)q.box(x,g+h-.129-i*.19,.185,b,.021,.029,metal)
  railGate(f,x,g+.123,b,h-.802,true)
  f.box(x,g+.061,-.224,b+.013,.123,.875,0x826858)
  f.box(x,g+.035,.19,b+.097,.081,.228,0x8a786b)
  const side=x-b*1.225
  f.box(side,g+1.396,.115,.304,.322,.171,0x50615c)
  f.box(side,g+1.561,.137,.347,.045,.219,0x3e4947)
  f.box(side,g+1.449,.201,.227,.031,.015,ink)
  vent(f,side,g+.172,.396,.316,ivory);vent(f,side,g+1.856,.226,.233,ivory)
}
function entry(f,door,c,style=''){
  const [x,b,d,h]=door,g=returns(f,door),q=f.inset(d)
  q.box(x,g+h/2,.017,b,h,.047,ink)
  const high=style==='high'?.623:.352
  hinged(q,x,g+.136,b-.13,h-high-.192,c)
  q.box(x,g+h-high*.5,.137,b-.105,high-.076,.043,0x262727)
  for(let i=-3;i<=3;i++)q.box(x+b*i*.113,g+h-high*.5,.179,.026,high-.062,.027,metal)
  q.box(x,g+h-high+.049,.191,b,.074,.096,c)
  if(style==='arch'){
    const h0=g+h-.006
    f.solid(x,h0,.034,new T.CircleGeometry(.5,22,0,PI).scale(b,.928,1),ink)
    const ring=new T.Shape()
    ring.absellipse(0,0,b/2+.149,.616,0,PI,false,0)
    ring.lineTo(-b/2,0);ring.absellipse(0,0,b/2,.464,PI,0,true,0)
    f.solid(x,h0,.035,new T.ExtrudeGeometry(ring,{depth:.15,bevelEnabled:false,curveSegments:10}),stone)
    for(let i=-3;i<=3;i++){
      const a=PI*i/8,l=b*.488*Math.sin(a),r=.46*Math.cos(a)
      f.bar(x+l/2,h0+r/2,.103,.023,Math.hypot(l,r),.026,grey,-Math.atan2(l,r))
    }
  }else if(style!=='plain')bead(f,x,g+h+.104,b+.317)
  if(style!=='plain')for(const s of S)f.box(x+s*(b/2+.074),g+h*.5,.061,.141,h+.051,.158,stone)
}
function simple(f,u,y,b,h,c,shut=false){
  hardware(f,u,y,b,h,c)
  if(shut){
    for(const s of S)f.box(u+s*b*.226,y+h/2,.113,b*.438,h-.082,.059,c)
    for(let j=.13;j<h-.076;j+=.099)for(const s of S)f.bar(u+s*b*.236,y+j,.162,b*.388,.044,.036,c)
  }else{
    surface(f,sky,u,y+.033,.094,b-.067,h-.063)
    glass(f.world,f,u,y+.041,.121,b-.089,h-.082)
    f.bar(u,y+h/2,.153,.05,h,.037,c)
    for(const v of [.335,.675])f.bar(u,y+h*v,.157,b,.037,.037,c)
  }
  f.box(u,y-.053,.114,b+.216,.109,.279,stone)
}
// Distinctive bowed iron grilles are visible on both sides of the quoin.
function cage(f,u,g){
  const y=g+1.266,b=1.106,h=1.589
  f.world.block(...f.at(u,.251),1.192,.599,f.yaw)
  simple(f,u,y,b,h,blue)
  for(let j=-4;j<=4;j++){
    const x=u+j*.139
    wire(f,[[x,y-.044,.172],[x,y-.011,.451],[x,y+.187,.559],[x,y+.623,.262],
      [x,y+.977,.207],[x,y+h,.207],[x,y+h+.101,.239],[x,y+h+.019,.299]],.016,0x19191b)
  }
  for(const [a,d] of [[-.023,.342],[.943,.207],[1.528,.21]])f.bar(u,y+a,d,1.162,.032,.032,metal)
  for(const s of S)for(const j of [0,1,2])loop(f,u+s*.557,y+.17+j*.183,.344-.021*j,.09,metal)
}
// The photograph shows four cases with one exposed end light, recessed
// lower panels and a deep black hood over each row of opening sashes.
function blueStack(f,x,sill){
  for(let j=0;j<4;j++){
    const y=sill+j*3.278,b=2.31,d=.866
    f.box(x,y-.101,d/2,b+.155,.253,d+.144,stone)
    for(const s of S){
      f.box(x+s*.896,y-.364,.334,.248,.315,.634,stone)
      f.box(x+s*.896,y-.522,.156,.211,.187,.317,light)
    }
    f.box(x,y+1.264,.391,b-.062,2.511,.763,0x393d40)
    f.box(x,y+.423,.44,b,.831,.856,blue)
    for(const s of S){
      f.box(x+s*b*.5,y+1.264,d/2,.084,2.521,d,slate)
      f.box(x+s*(b*.5+.052),y+1.689,d/2,.027,1.426,d-.166,0x66788c)
      f.box(x+s*(b*.5+.064),y+.397,d/2,.041,.558,d-.186,blue)
      for(const h of [.095,.689,.844,1.96,2.38])f.bar(x+s*(b*.5+.069),y+h,d/2,.042,.071,d+.048,slate)
      for(const u of [.08,d-.061])f.bar(x+s*(b*.5+.064),y+1.279,u,.071,2.464,.087,slate)
      frame(f,x+s*.561,y+.423,d+.036,1.004,.606,.056,0x304361,.073)
    }
    for(let k=0;k<4;k++){
      const u=x+b*(k-1.5)/4
      surface(f,sky,u,y+.81,d-.063,b/4-.036,1.63)
      glass(f.world,f,u,y+.837,d-.028,b/4-.059,1.552)
    }
    for(let k=-2;k<=2;k++)f.bar(x+k*b/4,y+1.573,d+.029,.076,1.708,.079,blue)
    for(const h of [.038,.761,.846,1.978,2.39,2.466])f.box(x,y+h,d/2,b+.12,.064,d+.162,slate)
    f.box(x,y+2.508,.473,b+.32,.077,1.157,0x34373e)
  }
}
// The masonry is turned 45 degrees, so the shell and statue are visible
// both from the stair and from the public entrance opposite the junction.
function shrine(w,f){
  const x=f.L,y=f.grade(x)+2.976,rt=Math.SQRT1_2,yaw=f.yaw+PI/4
  const at=(u,d=0)=>f.at(x+(u+d)*rt,(d-u)*rt)
  const q={at,yaw,box(u,h,d,b,k,t,m,angle=0){const [X,Z]=at(u,d);w.box(X,h,Z,b,k,t,m,yaw,angle)},
    solid(u,h,d,geom,m){const [X,Z]=at(u,d);w.mesh(geom,m,X,h,Z,yaw)},
    ball(u,h,d,a,b,t,m){w.ball(...point(u,h,d),a,b,t,m,9)}}
  function point(u,h,d){const [X,Z]=at(u,d);return [X,h,Z]}
  const face=0xede4cd,edge=0xd4c5aa,h=2.426
  // Deep triangular splay bridges both walls without a square back in air.
  const sh=new T.Shape([[-.786,-.815],[.786,-.815],[.722,-.024],[-.722,-.024]].map(([a,d])=>new T.Vector2(a,-d)))
  q.solid(0,y-.117,0,new T.ExtrudeGeometry(sh,{depth:3.229,bevelEnabled:false}).rotateX(-PI/2),stone)
  q.box(0,y+1.22,.005,1.125,2.493,.082,0x9b8b75)
  // Trim the photograph inside the carved shell and lift the foreground
  // away from its backing. The metal frame, lights and hood cast shadows.
  const mask=['brt-souls',957,1276,[350,526,578,521,585,1156,306,1150]]
  surface(q,mask,0,y+.021,.068,1.049,h,(s,t)=>{
    const e=2*s-1
    return .141*(1-e*e)*Math.min(1,.3+4*t,5.9*(1-t))+.04*Math.exp(-12*e*e)
  },.387)
  for(const s of S){
    const u=s*.608
    q.box(u,y+1.164,.077,.177,2.357,.213,edge)
    q.box(u,y+1.169,.198,.122,2.222,.067,face)
    q.box(u,y+.082,.19,.221,.181,.314,face)
    for(const [a,z,t,b]of [[.273,.211,.136,.225],[.387,.222,.078,.244],[1.948,.204,.093,.209],[2.058,.169,.113,.258]])
      q.box(u,y+a,z,b,t,.236,face)
    q.box(.569*s,y+1.269,.427,.021,2.368,.025,0x696250)
    for(let i=0;i<5;i++){
      q.box(.566*s,y+.273+i*.517,.371,.048,.048,.128,grey)
      q.ball(.566*s,y+.273+i*.517,.461,.046,.046,.052,0xf1e9ce)
    }
  }
  for(const t of [.207,2.381])q.box(0,y+t,.432,1.197,.023,.027,grey)
  for(const [j,a,b,c] of [[.012,.752,.238,.089],[.105,.79,.281,.049],[.18,.825,.312,.086]]){
    q.solid(0,y+2.036,.047,new T.TorusGeometry(1,c,6,26,PI).scale(a,.438+j,b),j<.05?edge:face)
  }
  for(const [v,depth,width,t,m] of [[-.379,.02,.748,.257,stone],[-.277,.087,1.165,.117,edge],
    [-.212,.093,1.416,.126,face],[-.112,.103,1.582,.072,edge],[-.034,.126,1.677,.085,face],
    [2.654,.043,1.352,.14,face],[2.783,.061,1.512,.133,edge],
    [2.926,.087,1.683,.123,face],[3.037,.097,1.824,.102,face]])
    q.box(0,y+v,depth,width,t,.637+depth,m)
  for(let i=-8;i<=8;i++){
    q.box(i*.094,y+2.871,.427,.065,.114,.102,edge)
    q.box(i*.083,y-.162,.449,.054,.109,.084,edge)
  }
  // Broken segmental pediment, with separate stepped fillets and a
  // recessed ball-and-cross finial between the two rising halves.
  for(const s of S){
    const p=new T.Shape()
    p.moveTo(s*.904,0);p.quadraticCurveTo(s*.814,.396,s*.301,.656)
    p.lineTo(s*.147,.492);p.quadraticCurveTo(s*.416,.369,s*.397,0)
    q.solid(0,y+3.079,-.444,new T.ExtrudeGeometry(p,{depth:.844,bevelEnabled:false,curveSegments:9}),face)
    for(let j=0;j<7;j++){
      const a=.323+j*.113
      q.box(s*(.932*Math.cos(a)),y+3.007+.742*Math.sin(a),.409,.075,.113,.137,edge,s*(a-.5*PI))
    }
  }
  q.ball(0,y+3.073,.121,.475,.464,.333,face)
  q.ball(0,y+3.489,.321,.139,.139,.139,edge)
  for(const [b,t,a]of [[.091,.452,3.801],[.392,.096,3.901]]){
    q.box(0,y+a,.267,b,t,.135,face);q.box(0,y+a,.338,b*.72,t*.824,.027,edge)
  }
  q.box(0,y-.274,.568,.046,.049,.517,metal)
  loop(q,0,y-.379,.783,.109,metal)
}
// The oval ventilator and grille are visible together under the long
// projecting cream panel in Cultural Buildings in Valletta 15.
function cornerRoom(w,f){
  const door=entries[1].at(-1),[x,b,d,h]=door,y=returns(f,door)
  const q=f.inset(d)
  q.box(x,y+h/2,.053,b,h,.116,0x302f30)
  for(const s of S){
    q.box(x+s*b*.247,y+h/2,.146,b*.488,h-.073,.079,0x485364)
    for(const a of [.25,1.16,2.226])q.box(x+s*b*.297,y+a,.203,.707,.05,.032,0x494337)
    for(const a of [.425,1.466])frame(q,x+s*b*.245,y+a,.195,b*.431,.62,.043,0x394353)
    f.box(x+s*(b/2+.096),y+2.327,.083,.16,4.744,.154,stone)
  }
  const sill=y+h+.329,high=1.797
  for(const [a,b,d] of [[-.257,2.182,.11],[-.175,2.321,.19],[-.054,2.445,.235]])
    f.box(x,sill+a,d/2,b,.111,d+.119,dark)
  f.box(x,sill+high/2,.073,b,high,.101,0x272120)
  surface(f,grille,x,sill+.005,.154,b,high,(s,t)=>.079*Math.sin(PI*s)*Math.sin(PI*t))
  const base=sill+high+.242
  gallery(w,f,x,base,2.477,2.823,0xdbcaa6,4,.869)
  f.box(x,base+.397,.957,2.44,.795,.081,cream)
  surface(f,ledge,x,base+.034,1.005,2.374,.71)
  frame(f,x,base+.399,1.022,2.272,.595,.049,0xe8d7b9)
  f.box(x-.964,base+.732,1.387,.056,.056,.961,grey)
  // The small medallion has its own oval surround and a carved bust.
  const a=x-2.116,v=sill+1.451
  const g=new T.CircleGeometry(.252,28).scale(1,1.167,1),uv=g.attributes.uv
  for(let j=0;j<uv.count;j++){
    const s=uv.getX(j),t=uv.getY(j)
    uv.setXY(j,(339+107*s+8*t)/1500,1-(468+21*s-98*t)/1120)
  }
  f.solid(a,v,.181,g,'brt-mesh')
  f.solid(a,v,.144,new T.TorusGeometry(.247,.034,6,27).scale(1,1.168,1),dark)
  for(const s of S){
    const u=a+s*.732
    hardware(f,u,v-.136,.437,.21,s<0?grey:0x927854,.039)
    f.box(u,v-.049,.093,.396,.169,.055,ink)
  }
  wire(f,[[14.84,v+1.32,.148],[17.673,v+1.047,.158],[17.834,v+1.2,.173],[17.834,v+3.861,.119]],.032,metal)
  shrine(w,f)
}
function outer(f){
  const w=f.world
  for(const [i,v] of entries[0].entries())entry(f,v,[0x35435a,green,0x6a5945,0x3f635b,0x795439][i],['plain','high','arch','high','plain'][i])
  // The large recessed upper room is bracketed by thin vertical railings.
  // In the lowest opening there is only a deep shadow above the grille.
  const y=f.grade(5.085)+3.663
  railGate(f,5.085,f.grade(5.085)+.131,1.468,2.557,false)
  cage(f,1.856,f.grade(1.856))
  blueStack(f,5.085,y)
  for(const v of [y+.08,y+3.239,y+6.475]){
    const x=1.849,h=v>y+1?2.152:2.516
    f.box(x,v+h/2,.059,1.187,h,.084,0x756958)
    for(const d of S)f.box(x+d*.57,v+h/2,.126,.128,h,.226,stone)
    f.box(x,v+h-.116,.138,1.23,.221,.267,stone)
    f.box(x,v+.061,.123,1.206,.141,.243,light)
    if(v>y+1)for(let j=-4;j<=4;j++)f.bar(x+j*.109,v+.512,.253,.022,.938,.022,grey)
    if(v>y+1)f.bar(x,v+1.011,.263,1.096,.039,.043,metal)
  }
  f.box(1.804,y+11.136,.076,.88,.54,.101,0x5f5b4c)
  f.box(1.804,y+10.801,.124,1.013,.109,.248,stone)
  for(const u of [8.927,11.766]){
    for(let i=0;i<4;i++){
      const h=y+.681+3.158*i
      if(u<10&&i===1){gallery(w,f,u,h,2.199,2.526,ivory,4,.747);continue}
      simple(f,u,h,1.054,i===3?1.492:1.819,u<10?ivory:green,i===2)
      if(i===0&&u>10)balcony(f,u,h,1.706,.704,metal)
    }
  }
  vent(f,11.525,f.grade(11.525)+.552,.887,1.218,0x575953)
  // Rise to the quoin of St Christopher. The ends of the cornice and
  // the upper bays pick up the adjoining house rather than the hotel.
  const ref=f.grade(18.269)
  for(const [j,x]of [14.176,16.246,18.618,20.801].entries()){
    const c=j===2?0x657863:0x7b8b7b
    if(j!==1)simple(f,x,ref+3.681,1.022,2.174,c,j===0)
    if(!j||j===3)balcony(f,x,ref+3.58,1.941,.705,0x414848)
    if(j===1){
      vent(f,16.187,ref+.837,.681,.977)
      simple(f,x,ref+4.015,.714,1.31,grey)
    }
    if(j%2===0)gallery(w,f,x,ref+7.249,2.125,2.546,c,4,.898)
    else simple(f,x,ref+7.648,1.04,1.838,c,true)
    simple(f,x,ref+11.095,1.051,1.935,c,j===1||j===3)
    if(j===2)balcony(f,x,ref+11.027,2.31,.709,metal,true)
    if(j!==1)simple(f,x,ref+14.997,.908,1.317,c,true)
  }
  for(const a of [3.803,10.953,14.682])bead(f,17.944,ref+a-.432,9.344,.129)
  for(const [x,b]of [[.29,y+11.452],[7.061,-12.585],[12.743,-11.332],[22.458,-8.244]])drain(f,x,b,0x645d57)
  lines(f,.05,7.098,4.488);lines(f,7.07,22.5,3.193)
}
function inner(f){
  const w=f.world
  for(const [i,door] of entries[1].slice(0,-1).entries()){
    if(i===2)gateSix(f,door)
    else entry(f,door,[0xa49876,0x4c5b63,0,green,slate][i],['arch','plain','','arch','plain'][i])
  }
  cornerRoom(w,f)
  const floor=f.grade(8.274)+3.769
  for(const x of [2.446,5.112,8.274,11.794,14.343]){
    const near=x<6,c=near?0x809192:0xccc5aa
    if(x===8.274)gallery(w,f,x,floor,2.429,2.46,0xc5b792,4,.853)
    else{
      simple(f,x,floor+.103,near?1.191:1.113,2.059,c)
      if(near)balcony(f,x,floor-.065,2.121,.831,metal)
      if(x===11.794)balcony(f,x,floor-.079,2.361,.723,metal,true)
    }
    if(x===2.446)gallery(w,f,x,floor+3.665,2.204,2.732,0x879491,4,.876)
    else simple(f,x,floor+3.789,1.197,1.982,c,x===5.112||x>10)
    simple(f,x,floor+7.502,1.114,1.889,near?grey:cream,x===14.343)
  }
  for(const [i,x] of [16.591,20.29].entries()){
    if(!i)simple(f,x,-24.876,1.162,1.942,grey,true)
    simple(f,x,-21.254,1.177,2.144,cream,!i)
    if(i)balcony(f,x,-21.346,2.587,.743,0x454542)
    simple(f,x,-17.524,1.129,2.136,cream,i===1)
    vent(f,x,-14.339,.716,.784,grey)
  }
  vent(f,10.761,f.grade(10.761)+1.119,.693,.938)
  for(const x of [4.002,11.054,14.782])drain(f,x,-17.469)
  for(const d of S){
    const x=2.446+d*.72
    f.column(x,floor+.106,.651,.15,.113,.249,0x84513e)
    for(let j=0;j<7;j++)f.ball(x+.091*Math.cos(j*2.326),floor+.39+.074*Math.sin(j),.655+.091*Math.sin(j*2.326),.106,.153,.098,j%3?0x57693b:0x96334e,5)
  }
  for(const h of [floor-.348,floor+3.483,floor+7.096])bead(f,7.547,h,15.025,.127)
  lines(f,.091,14.721,3.412)
}
export function bullReturn(w,f,id,edge,bays,piece){
  if(!valid(id,edge))return false
  const face={...f,world:w,bar:(x,y,d,b,h,t,c,angle=0)=>piece(f,x,y,d,b,h,t,c,true,angle)}
  let left=0
  for(let j=0;j<bays.length;j++){
    const h=bays[j].roof
    if(j+1<bays.length&&h===bays[j+1].roof)continue
    const right=f.L*(j+1)/bays.length
    bead(f,(left+right)/2,h-.127,right-left-.055,.267)
    left=right
  }
  if(id===steps)outer(face)
  else inner(face)
  return true
}
