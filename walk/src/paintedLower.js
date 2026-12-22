import * as T from 'three'
import {surface,glass} from './storefront.js'

// Looking downhill along 261426806. The numbered doors run in the opposite
// direction to the OSM edge. 83 and the narrow shutter both have a second
// light high in the stone, so fill the spandrels after cutting the shell.
const cuts=[[19.10,1.185,.778,5.642],[21.21,1.128,.694,5.864],[24.15,1.112,.927,3.171]]
export const paintedLowerCuts=L=>cuts.map(([off,...dims])=>[L-off,...dims]).reverse()
const D=q=>['rp-doors',3423,1927,q],R=q=>['rp-run',2252,4000,q]
const S=[-1,1],pi=Math.PI,pale='light',stone='stone',worn='dark',iron=0x2d2923
const grey=0x85888c,pearl=0xdad5bd,honey=0xc7aa68,sky=0x83a4c4,steel=0x6685a5
const sand=0xb7926c,ash=0x77848c,slate=0x42484b,ochre=0x93632d,oak=0x86673f,navy=0x1b416d
const wire=(f,pts,r=.012,c=iron,n=12)=>f.solid(0,0,0,
  new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n,r,5,false),c)

function lowerDoors(w,f){
  const {box,L}=f
  const [[a,b,d,H],[v,B,e,K],[q,C,k,J]]=cuts
  const x=L-a,z=L-v,t=L-q,y=f.grade(x),g=f.grade(z),j=f.grade(t)
  // No. 83. The plain painted leaves sit well behind the stone jambs.
  const lin=y+2.501,back=.06-d
  box(x,y+.044,-d/2,b+.02,.23,d+.06,pale)
  box(x,y-.139,.021,b+.023,.33,.074,worn)
  box(x,(lin+y+H-1.164)/2,-d/2,b+.007,H-2.501-1.164,d+.005,stone)
  box(x,y+1.322,back-.044,b,2.366,.087,ochre)
  // Reproject the two leaves separately up to their shared seam.
  // The source frame ends below the keyhole. Use straight runs of the
  // same wood for the last part down to the threshold. All hardware
  // positions use the matching coordinates on each rectified leaf.
  const leftLeaf=D([1539,1591,1622,1592,1615,1918,1525,1918])
  const rightLeaf=D([1625,1592,1680,1593,1676,1918,1618,1918])
  const span=b*.5-.016
  for(const s of S){
    const centre=x+s*b*.25
    const base=s<0?D([1536,1648,1618,1648,1617,1688,1534,1688]):
      D([1625,1653,1678,1653,1678,1695,1624,1695])
    surface(f,base,centre,y+.135,back+.003,span,.44)
    // Raise the fittings on their original pixels. A second opaque
    // handle would double the photographed silhouette at oblique angles.
    const detail=(u,v)=>{
      const radial=Math.hypot((u-(s<0?.462:.711))*span,(v-(s<0?.431:.397))*1.924)
      const handle=.081*Math.sqrt(Math.max(0,1-(radial/.067)**2))+.021*Math.max(0,1-(radial/.082)**6)
      const slot=s<0 ? .022*Math.max(0,1-((u-.528)/.223)**12-((v-.558)/.029)**6):0
      return handle+slot
    }
    surface(f,s<0?leftLeaf:rightLeaf,centre,y+.564,back+.005,span,1.924,detail)
    box(x+s*b*.471,y+1.306,back+.013,.059,2.374,.04,ochre)
  }
  box(x,y+1.316,back+.013,.018,2.362,.022,0x543619)
  f.ball(x,lin+.125,.033,.115,.091,.033,0x746249,10)
  // The number is legible on the actual enamel disc in the close view.
  surface(f,D([1569,1547,1593,1548,1593,1570,1568,1569]),x,lin+.046,.069,.192,.164)
  const badge=x-.827
  f.ball(badge,lin-.263,.068,.123,.116,.064,0x938673)
  surface(f,D([1449,1590,1484,1599,1485,1668,1449,1657]),badge,lin-.423,.121,.239,.429,
    (u,v)=>.026*Math.sin(u*pi)*Math.sin(v*pi))
  // Four panes over the door, two over the louvres. Their jambs are real
  // continuations of the recesses, independently of the sill heights.
  for(const [X,Y,W,n,h,Z,p]of [[x,y+H,b,2,1.164,-.324,D([1561,1104,1684,1086,1684,1231,1553,1244])],
    [z,g+K,B,1,.924,-.181,D([1320,1161,1421,1143,1414,1240,1304,1255])]]){
    box(X,Y-h/2,Z-.045,W,h,.074,0x382d20)
    surface(f,p,X,Y-h+.013,Z,W-.024,h-.028)
    glass(w,f,X,Y-h+.032,Z+.013,W-.05,h-.062)
    for(const s of S){
      box(X+s*(W/2-.033),Y-h/2,Z+.039,.062,h,.083,oak)
      box(X,Y-h/2+s*(h/2-.031),Z+.038,W,.061,.084,oak)
    }
    if(n===2)box(X,Y-h/2,Z+.036,W,.036,.066,oak)
    box(X,Y-h/2,Z+.038,.049,h,.069,oak)
  }
  // A small metal grille below a pair of two-tier weathered shutters.
  box(z,g+.272,-e/2,B,.881,e+.012,stone)
  box(z,g+1.367,-.653,B,1.332,.08,0x4c4941)
  surface(f,R([538,2976,573,2990,565,3094,528,3081]),z,g+.725,-.607,B-.068,1.291)
  for(let i=-8;i<=8;i++)box(z+i*.059,g+1.381,-.588,.013,1.312,.019,0x655d51)
  for(const h of [.718,2.02])box(z,g+h,-.589,B+.064,.062,.068,0x817869)
  box(z,g+2.408,-e/2,B,.768,e+.009,stone)
  for(const [v,width,t,D,m]of [[2.537,1.371,.173,.221,worn],[2.681,1.471,.109,.302,stone],
    [2.768,1.53,.092,.368,pale]])box(z,g+v,D/2-.027,width,t,D,m)
  const sill=g+2.819,end=g+K-.924
  box(z,(end+sill)/2,-.194,B,end-sill,.116,0x342d23)
  surface(f,D([1295,1282,1408,1270,1376,1565,1261,1567]),z,sill,-.132,B,end-sill)
  for(const s of S){
    const u=z+s*.274
    for(const a of S)box(u+a*.246,(end+sill)/2,-.107,.048,end-sill,.092,0x856d50)
    for(let i=0;i<2;i++){
      const low=sill+i*(end-sill)*.5
      for(let n=1;n<13;n++)box(u,low+n*(end-sill)/26,-.097,.451,.039,.079,
        n%3===1?0xa08868:0x9e8768,0,.366)
      box(u,low+.022,-.091,.542,.065,.084,oak)
    }
  }
  box(z,end-.037,-.097,B,.068,.088,oak)
  // A short flight of worn risers leads to the recessed single blue door.
  const spring=j+2.589,r=J-2.589,Z=.067-k
  for(const [v,s,h,m]of [[.068,.148,.398,slate],[.254,-.207,.375,grey],[.399,-.546,.393,grey]])
    box(t,j+v-.158,s-.185,C,.33,h,m)
  box(t,j-.125,.023,C,.358,.089,grey)
  box(t,(spring+j+.327)/2,Z-.053,C,2.262,.092,navy)
  surface(f,D([1040,1683,1110,1684,1089,1919,1020,1919]),t,j+.845,Z,C-.062,1.719)
  box(t,spring-.036,Z+.023,C+.014,.099,.085,navy)
  box(t+.26,j+1.459,Z+.019,.022,2.189,.028,0x172638)
  f.ball(t-.146,j+1.404,Z+.096,.064,.061,.066,0xafa486,9)
  const arch=new T.Shape()
  arch.moveTo(-C/2,r);arch.lineTo(-C/2,0)
  arch.absellipse(0,0,C/2,r,pi,0,true);arch.lineTo(C/2,r);arch.closePath()
  f.solid(t,spring,-k,new T.ExtrudeGeometry(arch,{depth:k+.05,curveSegments:14,bevelEnabled:false}),grey)
  f.solid(t,spring,Z,new T.CircleGeometry(1,24,0,pi).scale(C/2,r,1),0x1c1c1b)
  // Diamond grille clipped to the semicircular fanlight.
  for(const s of S)for(let n=-5;n<=5;n++){
    const b=n*.133,R=C*.5,m=s*r/R,delta=2*r*r-b*b
    if(delta<=0)continue
    const u=(-s*b-Math.sqrt(delta))*R/(2*r),v=(-s*b+Math.sqrt(delta))*R/(2*r)
    const A=m>0?Math.max(u,-b/m):u,B=m<0?Math.min(v,-b/m):v
    if(B>A)box(t+(A+B)/2,spring+b+m*(A+B)/2,Z+.049,(B-A)*Math.hypot(1,m),.017,.022,iron,Math.atan(m))
  }
  // Painted patch below the timber case. The pale square lamp sits on
  // the uphill jamb and the narrow nameplate is left unlettered.
  const l=L-27.932,right=L-22.591,cap=j+3.595
  for(const [a,b]of [[l,t-C/2],[t+C/2,right]]){
    const low=f.grade(a)-.389
    box((a+b)/2,(low+cap)/2,.019,b-a,cap-low,.061,grey)
    box((a+b)/2,low+.618,.064,b-a,.096,.108,0xa3a39b)
  }
  box(t,(cap+j+J)/2,.02,C,cap-j-J,.059,grey)
  const P=t+.862
  box(P,j+2.044,.095,.182,.322,.113,pearl)
  box(P,j+2.057,.149,.147,.234,.114,0x657474)
  for(const a of S)box(P+a*.077,j+2.055,.196,.016,.269,.017,pearl)
  f.column(P,j+2.214,.153,.032,.153,.113,pearl,4)
  box(P,j+1.691,.068,.196,.206,.092,0xc5bfaf)
  surface(f,D([1156,1763,1186,1768,1177,1804,1149,1800]),P,j+1.596,.119,.183,.193)
  box(t-.781,j+2.272,.074,.104,.087,.085,pearl)
  box(t-.725,j+2.51,.063,.112,.078,.164,iron)
  const v0=L-22.638
  wire(f,[[v0,g+5.272,.094],[x-.502,g+4.953,.158],[x+.809,g+5.466,.115],
    [L-17.942,g+5.677,.053]],.009,0x443c33,14)
}

// Curl the stone returns through the soffit. The older brackets have
// stained, bull-nosed ends. The higher supports have two squared steps.
function consoleAt(f,x,y,d,type){
  const shape=new T.Shape(),small=type===1,h=small?.594:.826
  shape.moveTo(0,0);shape.lineTo(d,0);shape.lineTo(d,-.126)
  if(small){
    shape.lineTo(d-.098,-.151);shape.lineTo(d-.098,-.261)
    shape.bezierCurveTo(d*.49,-.254,d*.61,-h,d*.273,-h)
  }else shape.bezierCurveTo(d*1.02,-.617,d*.676,-h,d*.293,-h)
  shape.lineTo(0,-h);shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:.253,curveSegments:8,bevelSegments:2,bevelSize:.014,bevelThickness:.018})
  f.solid(x,y,0,g.rotateY(-pi/2).translate(.1265,0,0),type===2?worn:stone)
  if(small){
    f.box(x,y-.08,d*.5,.355,.112,d+.074,pale)
    f.box(x,y-.192,d*.48,.301,.104,d*.962,stone)
  }else{
    f.box(x,y-.049,d*.454,.287,.097,d*.927,worn)
    f.box(x,y-h-.061,.144,.22,.134,.294,stone)
  }
}

// Source quadrilaterals on Mortel's 3,423 px view and its oblique companion.
// The side of each box is a separate perpendicular projection.
const studies=[
  [sand,3,D([972,1101,1179,1058,1141,1382,942,1405]),D([1183,1064,1233,1084,1199,1396,1142,1382])],
  [ash,3,D([634,1214,751,1182,715,1535,562,1531]),D([758,1184,870,1207,836,1527,719,1534])],
  [steel,5,D([1029,613,1412,430,1372,825,957,949]),R([555,1983,638,1998,620,2301,535,2282])],
  [honey,5,D([618,848,838,756,793,1020,552,1098]),D([850,753,965,791,902,1060,795,1024])],
  [sky,4,D([1200,142,1411,7,1390,245,1162,389]),R([601,1458,681,1472,664,1761,593,1748])],
  [0xd0b16f,4,D([818,449,972,345,931,554,755,646]),R([419,1700,487,1716,476,1910,410,1895])]
]

function awningSash(w,f,x,y,d,b,h,c){
  const tilt=-.897
  // All coordinates relative to the top hinge, so the lower rail swings
  // out over the footway and the opening behind stays visible from below.
  const panel={solid(u,v,z,g,m){
    f.solid(x+u,y+v*Math.cos(tilt)-z*Math.sin(tilt),d+v*Math.sin(tilt)+z*Math.cos(tilt),g.rotateX(tilt),m)
  }}
  panel.solid(0,-h/2,0,new T.BoxGeometry(b-.05,h-.042,.014),0x829aa9)
  surface(panel,D([545,1322,683,1265,702,1270,558,1332]),0,-h+.026,.011,b-.044,h-.052)
  glass(w,panel,0,-h+.027,.018,b-.05,h-.059)
  for(const s of S){
    panel.solid(s*(b-.033)/2,-h*.5,.009,new T.BoxGeometry(.039,h,.049),c)
    panel.solid(0,-h/2+s*(h-.041)/2,.008,new T.BoxGeometry(b,.047,.053),c)
    const u=x+s*b*.453
    wire(f,[[u,y-.721,d-.031],[u,y-.503,d+.343],[u,y-.351,d+.439]],.014,0x665b4e,4)
  }
}
function room(w,f,i,off,y,b,h,d,sill){
  const [c,n,image,side]=studies[i],{box}=f,x=f.L-off,step=b/n
  const thin=i===0,greyBox=i===1,broad=i===2||i===3
  const transom=thin?0:h-(greyBox?.452:.514)
  const body=thin?0x7e674f:greyBox?0x404446:0x4f5455
  box(x,y+h*.5,d*.479,b-.078,h-.035,d*.955,body)
  box(x,y+sill*.5,d*.491,b-.017,sill,d*.977,c)
  surface(f,image,x,y+.009,d,b-.024,h-.022)
  const returnFace=s=>({solid(u,Y,z,g,m){
    f.solid(x+s*(b*.5+z),Y,d*.5-s*u,g.rotateY(s*pi/2),m)
  }})
  for(const s of S){
    const X=x+s*b/2,face=returnFace(s)
    surface(face,side,0,y+.012,0,d-.014,h-.026)
    glass(w,face,0,y+sill+.044,.012,d-.161,h-sill-.162)
    for(const a of [.034,d-.029])box(X,y+h/2,a,.097,h,.08,c)
    for(const v of [.088,sill-.076,sill+.024,...(transom?[transom]:[]),h-.064])
      box(X,y+v,d*.5,.091,.06,d+.084,c)
    if(i===2)for(let j=0;j<13;j++)
      box(X+s*.024,y+sill+.089+j*.085,d*.493,.014,.015,d*.68,0x9a7850)
  }
  for(let k=0;k<=n;k++){
    const u=x+(k-n*.5)*step
    box(u,y+(sill+h)/2,d+.019,k%n?.058:.093,h-sill,.078,c)
    if(!k||k===n||i!==2)box(u,y+sill*.5,d+.021,.06,sill,.07,c)
    if(k===n)continue
    const mid=u+step/2
    // One centre casement on the lower grey gallery is propped open.
    if(greyBox&&k===1){
      box(mid,y+(sill+transom)/2,d+.017,step-.058,transom-sill-.045,.026,0x292b29)
      surface(f,D([664,1303,693,1284,676,1380,652,1389]),mid,y+sill+.041,d+.034,step-.073,transom-sill-.085)
      awningSash(w,f,mid,y+transom-.006,d+.087,step-.032,transom-sill-.062,c)
    }else glass(w,f,mid,y+sill+.024,d+.018,step-.057,(transom||h)-sill-.053)
    if(transom)glass(w,f,mid,y+transom+.026,d+.016,step-.086,h-transom-.092)
    if(thin||greyBox||i===3||i===5){
      for(const s of S){
        box(mid+s*(step/2-.064),y+sill*.5,d+.03,.033,sill-.216,.043,c)
        box(mid,y+sill*.5+s*(sill/2-.123),d+.03,step-.105,.034,.044,c)
      }
    }
    if(i===2||i===4)box(mid+step*.385,y+sill+.161,d+.063,.019,.13,.024,0x554e46)
  }
  if(i===2)for(const [u,bay]of [[-2,1],[0,3],[2,1]])for(const s of S){
    box(x+u*step+s*(bay*step/2-.068),y+sill*.5,d+.031,.053,sill-.213,.066,c)
    box(x+u*step,y+sill*.5+s*(sill/2-.124),d+.03,step*bay-.104,.047,.061,c)
  }
  for(const dy of [.019,.082,sill-.072,sill+.023,...(transom?[transom]:[]),h-.076,h-.015])
    box(x,y+dy,d+.026,b+.094,.058,.092,c)
  for(const [v,ex,H,m]of [[-.124,.042,.161,broad?worn:pale],[-.049,.119,.063,stone],
    [h+.031,.105,.088,c],[h+.106,.192,.069,c],[h+.167,.232,.054,i===2?iron:c]])
    box(x,y+v,d/2,b+ex,H,d+ex*.791,m)
  // A rippled sheet roof on the wider blue and straw cases.
  if(broad||i>=4){
    const n=Math.ceil(b/.112),g=new T.PlaneGeometry(b+.235,d+.204,n*4,1)
    const pos=g.attributes.position
    for(let j=0;j<pos.count;j++)pos.setZ(j,.018*Math.sin(j%(n*4+1)*pi/2)+pos.getY(j)*.054)
    g.computeVertexNormals()
    f.solid(x,y+h+.211,d/2,g.rotateX(-pi/2),i%2?0x786043:slate)
  }
  if(i<2){
    // Two successive ledges make the deep grey sill and white brackets.
    for(const [v,ex,D,H]of [[-.178,.062,.989,.11],[-.303,-.127,.876,.142],[-.403,-.257,.739,.094]])
      box(x,y+v,d*.47,b+ex,H,d*D,i?0xcfcab8:grey)
    for(const s of S)consoleAt(f,x+s*b*.33,y-.393,d*.684,1)
    if(greyBox)f.solid(x+b*.5+.063,y+sill-.184,d*.512,
      new T.CircleGeometry(.077,11).scale(1,.703,1).rotateY(pi*.5),iron)
  }else for(const s of [-1,0,1])consoleAt(f,x+s*(b*.5-.221),y-.185,d*.983,broad?i===2?0:2:1)
}

export function paintedLower(w,f,top){
  lowerDoors(w,f)
  const {box,L}=f
  const sill=f.grade(L-24.15)+4.279,mid=sill+3.757,high=top-3.892
  // The rough rendered wall is behind both lower boxes. The first three
  // lights are natural timber, followed by the smaller grey side case.
  box(L-25.251,sill+1.678,.009,5.346,5.065,.066,grey)
  room(w,f,0,24.136,sill,2.439,2.634,.772,1.087)
  room(w,f,1,26.733,sill-.103,2.097,2.574,.88,1.042)
  room(w,f,2,22.115,mid,4.273,2.922,1.032,.963)
  room(w,f,3,26.217,mid-.093,3.103,2.928,1.013,.984)
  room(w,f,4,21.565,high,3.169,2.752,.924,.983)
  room(w,f,5,25.241,high-.143,2.783,2.804,.94,1.013)
  const x=L-18.931,Y=high+.168
  box(x,Y+.977,.043,.963,1.992,.069,slate)
  surface(f,R([703,1494,735,1450,730,1598,692,1635]),x,Y,.083,.951,1.928)
  glass(w,f,x,Y,.101,.943,1.94)
  for(const dx of [-.478,0,.478])box(x+dx,Y+.957,.116,.057,1.984,.068,pearl)
  for(const dy of [0,.984,1.914])box(x,Y+dy,.112,1.014,.06,.072,pearl)
  box(x,Y-.08,.14,1.211,.123,.26,stone)
  // A squared-off string course stops behind the blue case. The two
  // shells share a roof but the iron bearers sit below a lower moulding.
  for(const [rise,d,h,c]of [[.038,.123,.094,stone],[.118,.184,.068,pale],[.177,.222,.045,stone]])
    box(L-19.185,mid+2.854+rise,d*.5,2.322,h,d,c)
  // The house wiring emerges below a small square junction box, loops
  // down over the shutter jamb and continues behind the projecting cases.
  const v=L-18.457
  box(v,mid+.52,.118,.22,.237,.198,0x988d75)
  wire(f,[[v,mid+.505,.179],[v-.049,mid+2.263,.159],[v-.361,mid+2.99,.169],
    [L-19.157,mid+2.99,.146],[L-21.411,mid+2.779,.13]],.019,0x3b302a)
  wire(f,[[v-.068,mid+.512,.148],[v-.197,mid+1.539,.136],[v-.148,mid+2.683,.132],
    [v-.292,mid+3.142,.274],[v-.942,mid+2.941,.237],[L-20.999,mid+2.526,.144]],.011,iron,21)
  for(const h of [1.114,1.593,2.377])box(v-.081,mid+h,.169,.163,.02,.054,0x7f6951)
  wire(f,[[L-23.647,sill+2.75,.093],[L-23.583,sill+2.111,.131],[L-22.158,sill+1.655,.165],
    [L-20.412,sill+2.148,.149],[v,mid+.499,.129]],.013,0x5b5145,17)
  const X=L-27.458
  box(X,high+1.031,.042,.663,2.112,.056,0x3a3730)
  surface(f,D([721,571,749,557,734,637,709,655]),X,high+.003,.082,.661,2.102)
  for(const s of S)box(X+s*.358,high+1.04,.126,.065,2.163,.203,stone)
  box(X,high-.073,.291,.895,.136,.627,stone)
  for(let j=-3;j<=3;j++)box(X+j*.13,high+.49,.577,.023,.979,.026,iron)
  for(const dy of [.094,.881,1.022])box(X,high+dy,.579,.861,.034,.043,iron)
  for(const s of S)box(X+s*.408,high+1.022,.291,.032,.039,.585,iron)
}
