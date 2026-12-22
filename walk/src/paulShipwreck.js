import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {arc} from './merchantsStone.js'
import {surface} from './storefront.js'

// The e5 footprint follows the line of the projecting steps and plinths.
// The nave and its two belfries occupy only the western part of this line.
// Coordinates in the drawing functions start at the recessed masonry.
const back=1.48, axis=8.735, west=1.89, east=15.58, charity=20.49
export const paulShipwreckCuts=[
  [west,1.91,2.392,4.811],[axis,2.674,2.236,5.903],
  [east,1.91,2.392,4.053],[charity,1.599,2.281,3.561]
]
const S=[-1,1],pi=Math.PI,ashlar='stone',light='light',aged='dark',ivory=0xe3d6b9,
  sand=0xc4a782,cream=0xf1e6cb,shade=0x8b745c,brown=0x45291d,oak=0x593627,
  iron=0x2a2829,bronze=0x423c32,patina=0x48645c,night=0x221d1c,soot=0x635246
const proofs={arch:[766,1150],doors:[1150,766],paul:[1150,766],tower:[766,1150],
  wing:[859,1150],oratory:[761,1150],feast:[575,1150]}
const plate=(key,p)=>['pc-'+key,...proofs[key],p]

export function paulShipwreckShell(w,ring,face,top,bottom,shell,returns,mass){
  const e=face(5),f=e.inset(back),roof=6.782
  const cuts=paulShipwreckCuts.map(([u,b,d,h])=>[u,b,d-back,h+e.grade(u)-f.grade(u)])
  const outline=[...ring.slice(0,5),f.at(0),...returns(f,cuts,roof),f.at(e.L),...ring.slice(7)]
  mass(w,outline,bottom,roof,shell,ring)
  // 2018 surface model. Keep the low roofs of the two aisles and the
  // oratory clear of the central barrel vault, the crossing and the towers.
  const roofBlock=(a,b,near,far,y)=>f.box((a+b)/2,(roof+y)/2,-(near+far)/2,b-a,y-roof,far-near,shell)
  roofBlock(3.687,13.794,0,34.18,11.811)
  roofBlock(.03,3.687,3.59,18.56,8.238)
  roofBlock(13.794,18.243,3.59,17.91,7.761)
  roofBlock(-7.46,22.717,18.56,34.156,11.937)
  roofBlock(17.716,22.761,16.33,18.56,9.83)
  roofBlock(17.446,18.243,.189,3.591,10.983)
  for(const x of [west,east])roofBlock(x-1.869,x+1.869,0,3.591,11.991)
  f.box(axis,11.916,-8.444,10.121,.223,16.89,light)
}

function prism(f,x,y,z,p,t,c){
  const sh=new T.Shape(p.map(([a,b])=>new T.Vector2(a,b)))
  f.solid(x,y,z,new T.ExtrudeGeometry(sh,{depth:t,bevelEnabled:false}),c)
}
// An irregular mesh cuts each photographed carving out at its own outline.
// Real thickness gives the relief a return and a cast shadow in side views.
function relief(f,key,outline,x,y,d,b,h,t=.08,c=light){
  const [W,H]=proofs[key],xx=outline.map(v=>v[0]),yy=outline.map(v=>v[1])
  const l=Math.min(...xx),r=Math.max(...xx),a=Math.min(...yy),k=Math.max(...yy)
  const p=outline.map(([u,v])=>[b*((u-l)/(r-l)-.5),h*(k-v)/(k-a)])
  prism(f,x,y,d,p,t,c)
  const g=new T.ShapeGeometry(new T.Shape(p.map(q=>new T.Vector2(...q))))
  const {position:P,uv}=g.attributes
  for(let i=0;i<P.count;i++)uv.setXY(i,(l+(P.getX(i)/b+.5)*(r-l))/W,1-(k-P.getY(i)/h*(k-a))/H)
  f.solid(x,y,d+t+.006,g,'pc-'+key)
}
function ring(f,x,y,d,r,t,c,sy=1){
  f.solid(x,y,d,new T.TorusGeometry(r,t,5,23).scale(1,sy,1),c)
}
function roundel(f,key,xy,x,y,d,b,h){
  const [l,t,r,v]=xy,W=proofs[key][0],H=proofs[key][1]
  const g=new T.CircleGeometry(1,28),p=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<p.count;i++){
    const a=p.getX(i),k=p.getY(i)
    uv.setXY(i,(l+(a+1)*(r-l)/2)/W,1-(t+(1-k)*(v-t)/2)/H)
    p.setXYZ(i,a*b/2,k*h/2,.082*(1-a*a-k*k))
  }
  g.computeVertexNormals()
  f.solid(x,y,d,g,'pc-'+key)
}
function lathe(f,x,y,d,p,c,n=16){
  f.solid(x,y,d,new T.LatheGeometry(p.map(t=>new T.Vector2(...t)),n),c)
}
function panel(f,x,y,d,b,h,trim,c,depth=.072){
  for(const s of S){
    f.box(x+s*(b-trim)/2,y,d,trim,h,depth,c)
    f.box(x,y+s*(h-trim)/2,d,b-trim*2,trim,depth,c)
  }
}
function cornice(f,x,y,d,b,step=.272,n=0){
  for(const [v,h,a,k,c]of [[-.495,.112,0,.36,ashlar],[-.378,.127,.038,.53,light],
    [-.222,.19,.084,.69,ashlar],[-.131,.071,.116,.86,light],[-.048,.099,.179,1,light]]){
    const t=d+k*step
    f.box(x,y+v,t*.5,b+a*2,h,t,c)
  }
  if(n)for(let i=0;i<n;i++)f.bar(x+b*((i+.5)/n-.5),y-.276,d+.708*step,b*.5/n,.17,.105,sand)
}
function head(f,x,y,d,r,rise,t,c,outer){
  const p=[[r,outer],[-r,outer]]
  for(let j=0;j<=20;j++)p.push([-r*Math.cos(j*pi/20),rise*Math.sin(j*pi/20)])
  prism(f,x,y,d,p,t,c)
}
function flutes(f,x,y,d,r,h,upper){
  // Recessed vertical channels begin partway up the shaft. The lower
  // section of the stone is pale, polished and completely smooth.
  const smooth=upper ? .328 : .342,ns=18,n=ns*5,p=[],uv=[],idx=[]
  const bands=[[0,1,0],[smooth-.012,.983,0],[smooth+.003,.983,1],[.979,.908,1],[1,.902,0]]
  for(const [j,[a,k,q]]of bands.entries())for(let i=0;i<=n;i++){
    const v=i*2*pi/n,R=r*(k-q*[0,.077,.11,.077,0][i%5])
    p.push(R*Math.sin(v),h*a,R*Math.cos(v));uv.push(i/n,a)
    const z=j*(n+1)+i
    if(i<n&&j<bands.length-1)idx.push(z,z+1,z+n+1,z+1,z+n+2,z+n+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  f.solid(x,y,d,g,upper?light:0xe9ddc5)
}
function volute(f,x,y,d,s,r){
  const pts=[]
  for(let j=0;j<=15;j++){
    const a=pi*j*.217,t=r*(1-j*.058)
    pts.push([x+s*t*Math.cos(a),y+t*Math.sin(a),d+.001*j])
  }
  f.ball(x,y,d-.059,r*1.093,r*1.093,r*.66,shade)
  annaWire(f,pts,r*.145,light,19)
}
function ionic(f,x,y,d,r,h,upper){
  const cap=y+h
  f.box(x,y+.062,d,2.47*r,.124,2.47*r,light)
  lathe(f,x,y+.104,d,[[1.19,0],[1.28,.042],[1.27,.115],[1.03,.172],[.99,.213],[1.112,.239],[1.10,.294],[1,.325]].map(([a,v])=>[a*r,v]),light,22)
  flutes(f,x,y+.408,d,r,h-.877,upper)
  lathe(f,x,cap-.496,d,[[.90,0],[1.05,.024],[1.08,.105],[1.02,.132],[1.07,.186],[1.28,.311],[1.31,.418]].map(([a,v])=>[a*r,v]),ashlar,18)
  for(const s of S)volute(f,x+s*.987*r,cap-.253,d+.979*r,s,.141)
  f.box(x,cap-.043,d,2.772*r,.108,2.52*r,light)
  if(upper)for(let j=0;j<7;j++){
    const a=pi*(j/6-.5)
    f.ball(x+Math.sin(a)*r,cap-.351,d+Math.cos(a)*r,.074,.173,.072,ivory,6)
  }
}
function lamp(f,x,g,s){
  const d=1.489,y=-1.294
  f.column(x,(g+y)/2,d,.024,.035,y-g+.062,bronze,9)
  for(const [v,r,h]of [[0,.101,.132],[.09,.056,.164],[.231,.043,.061],[2.159,.043,.074]])
    f.column(x,g+v,d,r*.877,r,h,iron,10)
  annaWire(f,[[x,y,d],[x+s*.005,y+.203,d],[x+s*.162,y+.534,d],[x+s*.119,y+.788,d],
    [x-s*.133,y+.945,d],[x-s*.307,y+.847,d],[x-s*.331,y+.749,d]],.022,bronze,20)
  f.column(x-s*.331,y+.738,d,.04,.124,.062,bronze,12)
  f.ball(x-s*.331,y+.536,d,.157,.199,.157,0xf3eddd,12)
}

// Door leaves sit at the back of a proper intrados. The straight shell
// lintel is entirely covered by the two spandrels above the arch.
function doorway(f,index,threshold,spring){
  const [x,b,depth,h]=paulShipwreckCuts[index],d=back-depth,r=b/2,g=f.grade(x)
  const main=index===1,chapel=index===3,z=d+.063,t=spring-threshold
  head(f,x,spring,d,r,r,-d+.014,ashlar,g+h-spring+.005)
  f.box(x,(threshold+g-.384)/2,d/2,b+.046,threshold-g+.384,-d+.036,aged)
  f.box(x,threshold-.058,d/2,b+.059,.117,-d+.109,light)
  f.box(x,threshold+(t+r)/2,d+.025,b,t+r,.049,brown)
  if(main){
    // A temporary sign obscures the foot of the doors in the 2016 shot.
    // Keep the sculpted panels above it and dress the kick plates in wood.
    surface(f,plate('doors',[428,1,719,1,721,322,436,322]),x,threshold+.571,z,b-.019,t-.571)
    surface(f,plate('arch',[386,807,599,795,612,916,381,942]),x,spring-.009,z+.003,b,1.347,null,1.337)
    for(const s of S){
      const a=x+s*r*.5
      f.box(a,threshold+.291,z,r-.019,.576,.058,oak)
      panel(f,a,threshold+.324,z+.041,r-.128,.367,.073,brown,.049)
      for(const v of [.563,t-.06,t+.062])f.bar(a,threshold+v,z+.039,r-.012,.061,.061,brown)
      for(const k of [.138,.354])f.bar(x+s*b*k,threshold+t*.559,z+.027,.035,t-.585,.05,brown)
      f.ball(x+s*.086,threshold+1.031,z+.066,.033,.046,.05,bronze)
    }
  }else if(chapel){
    surface(f,plate('oratory',[294,798,471,796,503,1148,265,1148]),x,threshold+.433,z,b-.018,t+r-.433,null,r)
    f.box(x,threshold+.223,z+.009,b,.437,.063,brown)
    for(const s of S){
      panel(f,x+s*b*.244,threshold+.257,z+.043,b*.422,.29,.058,oak)
      ring(f,x+s*b*.238,threshold+.798,z+.044,.074,.014,bronze)
    }
  }else{
    for(const s of S)for(const [v,H]of [[t*.246,t*.411],[t*.723,t*.436]]){
      const u=x+s*.24*b
      f.box(u,threshold+v,z,.45*b,H,.047,oak)
      panel(f,u,threshold+v,z+.061,b*.417,H-.037,.077,brown)
      panel(f,u,threshold+v,z+.083,b*.336,H-.213,.023,0x725039,.033)
      if(v<t*.5)f.ball(u-s*.23,threshold+.982,z+.144,.062,.063,.061,bronze)
    }
    arc(f,x,spring,z+.042,b-.247,r-.121,.07,.093,oak)
    for(let j=-2;j<=2;j++){
      const a=j*.487
      f.bar(x+Math.sin(a)*r*.44,spring+Math.cos(a)*r*.44,z+.052,.044,r*.88,.081,oak,-a)
    }
  }
  f.bar(x,threshold+(t+r)*.5,z+.058,.053,t+r-.009,.073,brown)
  f.bar(x,spring,z+.055,b,.114,.093,oak)
  for(const s of S){
    f.box(x+s*(r+.121),threshold+t/2-.121,.126,.242,t+.259,.271,light)
    for(const a of [.038,.224])f.box(x+s*(r+a),threshold+t*.5,.262,.055,t,.079,ashlar)
    for(const [v,width,H,D]of [[.008,.392,.145,.402],[-.107,.337,.063,.333],[-.177,.313,.083,.312]]){
      f.box(x+s*(r+.112),spring+v,D/2,width,H,D,light)
    }
  }
  for(const [v,t,d,p,c]of [[.0,.118,.116,.249,light],[.112,.068,.139,.279,ashlar],[.169,.093,.161,.341,light]]){
    arc(f,x,spring,d,b+2*v,r+v,t,p,c,23)
  }
  if(main){
    arc(f,x,spring,.192,b+.494,r+.247,.146,.397,ashlar,26)
    arc(f,x,spring,.237,b+.765,r+.382,.066,.492,light,26)
    for(let i=0;i<39;i++){
      const a=(i+.5)*pi/39,R=r+.063
      f.bar(x+R*Math.cos(a),spring+R*Math.sin(a),.274,.094,.052,.095,sand,a)
    }
  }
  const Y=spring+r
  prism(f,x,Y,.223,[[-.115,-.072],[.115,-.072],[.198,.406],[-.198,.406]],.21,ashlar)
  f.box(x,Y+.398,.359,.424,.092,.244,light)
}
function centreBase(f){
  const x=axis,g=f.grade(x),threshold=g+1.054,base=-1.659
  doorway(f,1,threshold,-.294)
  for(let j=0;j<6;j++){
    const h=threshold-(j+1)*.152,b=[3.23,3.372,3.545,3.651,5.733,6.316][j],d=.011+(j+.5)*.247
    f.box(x,h-.321,d,b,.629,.257,j>3?ashlar:aged)
    f.box(x,h-.046,d+.021,b+.043,.094,.283,light)
    for(const k of S)f.bar(x+k*b*.209,h-.043,d+.164,.011,.07,.004,shade)
  }
  for(const s of S){
    const a=x+s*2.858
    f.box(a,(base+g-.303)/2,.592,1.919,base-g+.303,1.186,ashlar)
    f.box(a,(base+g+.783)/2,.648,1.861,base-g-.961,1.286,light)
    f.box(a,g+.197,.634,2.024,1.21,1.262,ashlar)
    for(const [v,w,k,c]of [[g+.692,2.105,.178,light],[g+.814,2.027,.096,light],[g+.911,1.963,.112,light]]){
      f.box(a,v,.672,w,k,1.33,c)
    }
    cornice(f,a,base,1.198,1.944,.237)
    for(const dx of [-.496,.496]){
      const u=a+dx
      f.box(u,.61,.117,.673,4.805,.264,ashlar)
      ionic(f,u,base,.824,.366,4.761,false)
    }
    const y=3.081
    f.box(a,y+.51,.587,1.995,1.051,1.199,ashlar)
    for(const [dy,dh,b,D,c]of [[.117,.182,2.181,1.27,light],[.266,.074,2.079,1.192,light],[.767,.122,2.107,1.276,light]]){
      f.box(a,y+dy,D*.5,b,dh,D,c)
    }
    cornice(f,a,4.456,1.15,2.097,.345,15)
    lamp(f,a+s*.744,f.grade(a+s*.744),s)
  }
  for(const [v,h,d]of [[2.853,.11,.112],[3.013,.174,.181],[3.208,.117,.236],[3.575,.493,.168]])
    f.box(x,v,d/2,9.61,h,d,light)
  cornice(f,x,4.378,.239,9.978,.395,55)
  // A small red enamelled shield sits high above the central key stone.
  relief(f,'arch',[[417,680],[421,646],[432,629],[445,617],[444,605],[455,591],[476,587],
    [491,597],[494,607],[511,617],[528,653],[515,674],[503,673],[479,693],[460,697],[440,686]],
    x,1.524,.171,1.307,1.383,.195)
  for(const s of S){
    const a=x+s*1.14
    relief(f,'arch',[[332,750],[337,714],[369,696],[395,693],[417,699],[418,721],[398,733],[359,756],[344,772]],
      a,1.198,.144,-s*1.025,.759,.129)
  }
}
function lowerWing(f,x){
  const i=x===west?0:2,g=f.grade(x),floor=g+.212
  doorway(f,i,floor,-1.453)
  f.box(x,g+.065,.219,2.331,.139,.641,light)
  for(const s of S){
    const a=x+s*1.556
    f.box(a,(g+3.12)/2,.176,.58,3.266-g,.372,ashlar)
    f.box(a,(g+3.075)/2,.362,.448,3.182-g,.074,light)
    f.box(a,g+.741,.279,.658,1.631,.588,ashlar)
    for(const [v,b,k,d]of [[g+1.451,.76,.146,.663],[g+1.542,.694,.081,.584],[3.02,.737,.149,.543],[3.182,.839,.146,.584]])
      f.box(a,v,d/2,b,k,d,light)
    for(const q of S)volute(f,a+q*.239,2.922,.486,q,.104)
  }
  f.box(x,.569,.028,1.477,.864,.074,ashlar)
  panel(f,x,.594,.064,1.677,1.019,.104,light,.162)
  panel(f,x,.594,.164,1.414,.8,.042,light,.057)
  f.box(x,1.154,.12,1.778,.112,.326,light)
  f.solid(x,1.805,.018,new T.CircleGeometry(.442,26),soot)
  ring(f,x,1.805,.095,.471,.091,light)
  ring(f,x,1.805,.167,.412,.026,ashlar)
  f.box(x,2.378,.12,.126,.184,.263,light)
  for(const [v,h,d]of [[2.5,.119,.159],[2.642,.069,.191],[2.759,.096,.252],[3.233,.163,.447],[3.682,.699,.397]])
    f.box(x,v,d/2,3.729,h,d,light)
  cornice(f,x,4.399,.413,3.793,.39,22)
}

// Follow the edge of the relief at each scan line. Preserve the projecting
// hands, folds and head in profile, taking the perspective lean out of the
// photograph before sweeping an elliptical section around each row.
const central=[[320,616,627],[325,610,635],[334,605,639],[346,609,636],[351,608,636],
  [357,598,645],[362,589,650],[374,583,661],[380,572,679],[385,562,690],[392,562,687],
  [399,566,684],[406,568,680],[416,566,682],[432,564,683],[444,578,678],[450,586,669],
  [456,592,660],[469,597,663],[472,597,660]]
const wingFigure=[[446,364,368],[449,361,371],[454,359,373],[460,361,371],[463,358,381],
  [467,352,385],[471,337,388],[477,338,388],[482,341,386],[487,352,386],[495,353,385],
  [507,352,385],[518,352,382],[522,355,376]]
const feastFigure=[[99,371,375],[102,367,380],[106,367,383],[110,368,385],[116,373,385],
  [119,375,388],[121,373,398],[124,372,407],[128,351,412],[133,350,415],[139,353,417],
  [145,374,419],[151,375,412],[156,378,407],[163,384,400],[166,388,394]]
function figure(f,key,rows,x,y,d,b,h,t,correction){
  const [W,H]=proofs[key],y0=rows[0][0],y1=rows.at(-1)[0],p=[],uv=[],idx=[],N=18
  const width=Math.max(...rows.map(([,l,r])=>r-l))
  for(const [i,[v,l,r]] of rows.entries()){
    const a=(v-y0)/(y1-y0),offset=correction[0]+a*correction[1],k=(r-l)/width
    for(let j=0;j<=N;j++){
      const ang=(j/N-.5)*2*pi,u=(l+r)/2+Math.sin(ang)*(r-l)/2
      const depth=t*(.5+.5*Math.cos(ang)*Math.min(1,.4+k))
      const fold=Math.sin(ang*9+a*1.5)*Math.max(0,a-.22)
      p.push((u-offset)*b/width,(1-a)*h,depth+fold*.048)
      uv.push(u/W,1-v/H)
      const n=i*(N+1)+j
      if(i&&j)idx.push(n-N-2,n-1,n,n-N-2,n,n-N-1)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  f.solid(x,y,d,g,'pc-'+key)
}
function cantilever(f,x,y,d,r){
  const p=[[.042,-1.23],[.15,-1.181],[.131,-1.056],[.213,-.961],[.215,-.854],[.371,-.64],[.688,-.425],
    [.852,-.328],[.811,-.227],[.963,-.203],[1,-.14],[1,-.052],[.927,0],[0,0]]
  lathe(f,x,y,d,p.map(([a,b])=>[a*r,b*r]),light,22)
  for(let j=-4;j<=4;j++){
    const a=j*.341
    f.ball(x+r*.843*Math.sin(a),y-.278*r,d+.843*r*Math.cos(a),r*.056,.087*r,.076*r,ashlar,6)
  }
}
function niche(f,x,middle=false){
  const y=middle?6.233:6.225,b=middle?2.069:1.499,r=b/2,d=middle?.126:.334,h=middle?2.469:2.498
  f.box(x,y+h/2,d,b,h,.095,shade)
  f.solid(x,y+h,d+.05,new T.CircleGeometry(r,32,0,pi),shade)
  for(const s of S){
    const a=x+s*(r+.12)
    f.box(a,y+h/2,d+.083,.248,h,.237,light)
    f.box(a,y+h/2,d+.198,.176,h,.041,ashlar)
    for(let j=0;j<12;j++)f.bar(a,y+(j+.4)*h/12,d+.24,.113,.148,.083,ivory,j%2 ? .493 : -.493)
  }
  arc(f,x,y+h,d+.111,b,r,.234,.239,ashlar)
  arc(f,x,y+h,d+.22,b+.065,r+.033,.081,.105,light)
  cantilever(f,x,y+.097,d,middle?1.156:.884)
  const a=middle?.657:.429
  f.column(x,y+.316,d+.219,a*.818,a,.455,ashlar,8)
  f.column(x,y+.568,d+.219,a*.953,a,.093,light,8)
  f.column(x,y+.649,d+.219,a,a*.878,.098,light,8)
  if(middle){
    figure(f,'paul',central,x,y+.671,d+.102,1.472,2.873,.571,[622,4])
    relief(f,'paul',[[492,323],[511,297],[550,274],[607,260],[658,262],[714,276],[740,292],[759,312],[716,321],[626,316],[536,324]],
      x,9.898,.088,3.254,1.041,.106)
    for(const s of S){
      const a=x+s*1.619
      relief(f,'paul',[[454,598],[426,572],[435,548],[445,543],[433,515],[444,487],[458,478],[464,455],[481,449],[489,477],[479,488],[493,515],[478,537],[492,566],[480,585]],
        a,6.503,.087,.581,1.951,.111)
    }
  }else{
    const left=x===west
    figure(f,left?'wing':'feast',left?wingFigure:feastFigure,x,y+.664,d+.101,1.093,2.239,.405,left?[366,1]:[374,18])
    ring(f,x,y+2.618,d+.152,.279,.019,0xb99b5c)
    for(const s of S){
      const a=x+s*1.059
      f.box(a,7.996,.312,.211,3.456,.216,ashlar)
      f.box(a,9.681,.383,.368,.139,.248,light)
      f.box(x+s*.826,9.846,.438,.836,.166,.641,light)
      f.box(x+s*.871,10.142,.386,.876,.147,.59,ashlar,.29*s)
    }
    relief(f,'wing',[[330,405],[331,386],[346,381],[348,370],[357,361],[371,368],[387,369],[396,383],[383,399],[373,419],[347,421]],
      x,9.397,.447,.924,.928,.086)
  }
}
function gable(f,x,y,b,h,d){
  prism(f,x,y,-.119,[[-b/2,0],[b/2,0],[0,h]],d+.117,ashlar)
  for(const s of S){
    const a=-s*Math.atan2(h,b/2),w=Math.hypot(h,b/2)
    for(const [v,t,z,c]of [[-.14,.199,d+.151,ashlar],[.026,.132,d+.274,light],[.132,.079,d+.368,light]])
      f.box(x+s*b/4,y+h/2+v,z/2,w+.113,t,z,c,a)
    const n=Math.max(6,Math.round(w/.227))
    for(let j=0;j<n;j++){
      const k=(j+.5)/n
      f.bar(x+s*k*b/2,y+(1-k)*h-.18,d+.174,.109,.125,.136,sand,a)
    }
  }
}
function cross(f,x,y,d,s,metal=false){
  const c=metal?iron:light
  f.box(x,y+s*.597,d,s*.092,s*1.181,s*.084,c)
  f.box(x,y+.764*s,d,.837*s,.084*s,s*.084,c)
  for(const q of S)f.ball(x+q*.442*s,y+.764*s,d,.081*s,.091*s,.077*s,c)
  f.ball(x,y+1.19*s,d,.077*s,.095*s,.073*s,c)
}
function upper(f){
  const x=axis
  cornice(f,x,6.366,.048,9.979,.227)
  for(const s of S){
    const a=x+s*2.858
    f.box(a,5.258,.493,2.053,1.627,1.064,ashlar)
    panel(f,a,5.223,1.069,1.792,1.224,.147,light,.188)
    const angel=s<0?[88,600,266,596,236,675,55,685]:[983,592,1147,593,1148,662,996,673]
    surface(f,plate('paul',angel),a,4.747,1.042,1.498,.948)
    cornice(f,a,6.221,1.064,1.972,.238,13)
    for(const k of S)ionic(f,a+k*.506,6.214,.754,.322,5.131,true)
    cornice(f,a,11.893,1.023,2.049,.33,15)
    f.box(a+s*.976,5.237,.632,.106,1.17,.656,light)
  }
  niche(f,x,true)
  gable(f,x,11.806,9.356,1.916,.625)
  for(let j=-3;j<=3;j++){
    const h=11.973-.131*Math.abs(j),u=x+j*.621
    prism(f,u,h,.116,[[-.108,-.612],[.108,-.612],[.179,.047],[-.179,.047]],.472,light)
    f.ball(u,h-.602,.492,.161,.132,.118,ashlar,8)
    f.box(u,h-.045,.45,.348,.173,.575,light)
    f.ball(u,h+.318,.685,.186,.212,.112,ashlar,7)
  }
  f.column(x,13.899,.202,.221,.312,.258,light,8)
  cross(f,x,13.923,.197,.974)
  for(const a of [west,east]){
    f.box(a,8.072,.126,3.681,7.425,.281,ashlar)
    for(const s of S){
      f.box(a+s*1.549,8.081,.299,.442,7.626,.278,light)
      f.box(a+s*1.832,8.106,.097,.104,7.653,.571,ashlar)
      f.box(a+s*1.543,10.899,.379,.594,.254,.337,light)
      f.box(a+s*1.546,10.738,.357,.39,.223,.366,ashlar)
    }
    cornice(f,a,6.354,.216,3.696,.226)
    cornice(f,a,11.951,.362,3.696,.459,21)
    niche(f,a)
  }
}

function turn(f,x,d,a){
  const at=(u,z)=>f.at(x+Math.cos(a)*u+Math.sin(a)*z,d-Math.sin(a)*u+Math.cos(a)*z)
  const box=(u,y,z,b,h,t,c,rz=0)=>{
    const [X,Z]=at(u,z)
    f.w.box(X,y,Z,b,h,t,c,f.yaw+a,rz)
  }
  return {at,box,bar:box,solid:(u,y,z,g,c)=>{
    const [X,Z]=at(u,z)
    f.w.mesh(g,c,X,y,Z,f.yaw+a)
  }}
}
function belfry(f,x){
  const d=-1.473
  f.box(x,12.277,d,3.506,.602,3.506,ashlar)
  f.box(x,12.621,d,3.719,.139,3.719,light)
  for(const s of S)for(const k of S)f.box(x+s*1.248,14.946,d+k*1.248,.817,4.786,.817,ashlar)
  for(let j=0;j<4;j++){
    const angle=j*pi/2,facing=turn(f,x,d,angle),r=.827
    const u=x+Math.sin(angle)*.941,v=d+Math.cos(angle)*.941
    const p=j%2 ? .798 : 1
    // Four clear apertures, with a clapper and a cast waist and lip
    // suspended just inside each opening.
    facing.box(0,15.369,.963,2.437,.183,.344,bronze)
    facing.box(0,15.194,.963,.541,.212,.244,patina)
    lathe(f,u,15.142,v,[[.622,-1.458],[.653,-1.434],[.655,-1.363],[.571,-1.309],[.494,-1.177],
      [.444,-.889],[.407,-.573],[.393,-.312],[.348,-.236],[.336,-.144],[.22,-.076],[0,-.062]].map(([R,Y])=>[R*p,Y*p]),patina,17)
    f.column(u,14.21,v,.031,.039,1.457,bronze)
    f.ball(u,15.142-1.594*p,v,.098,.136,.098,bronze)
    head(facing,0,15.364,1.011,r+.013,.893,.643,ashlar,2.361)
    arc(facing,0,15.364,1.68,2*r,.895,.139,.18,light,13)
    for(const s of S){
      const a=s*1.428
      facing.box(a,14.932,1.687,.422,4.491,.167,light)
      facing.box(s*.915,14.024,1.668,.157,2.721,.139,light)
      facing.box(s*.928,15.379,1.701,.289,.129,.203,light)
      facing.box(a,17.041,1.709,.552,.269,.298,light)
      facing.box(a,16.837,1.669,.479,.169,.239,ashlar)
      facing.box(a,17.195,1.653,.721,.105,.533,light)
    }
    facing.solid(0,16.819,1.677,new T.CircleGeometry(.289,18),soot)
    ring(facing,0,16.824,1.705,.318,.087,light)
    roundel(facing,'tower',[441,248,490,279],0,16.864,1.711,.601,.554)
    prism(facing,0,17.345,1.301,[[-1.751,0],[0,.731],[1.751,0]],.372,ashlar)
    for(const s of S){
      facing.box(s*.812,17.704,1.698,1.999,.143,.411,light,-s*.359)
      facing.box(s*1.396,17.383,1.65,.937,.144,.524,light)
    }
  }
  for(const [y,r1,r2,h,c]of [[17.543,1.477,1.501,.448,ashlar],[17.829,1.524,1.542,.171,light],
    [18.467,1.151,1.265,1.188,ashlar],[19.092,1.364,1.241,.126,light],[19.223,1.371,1.332,.165,ashlar],
    [19.327,1.437,1.412,.118,light],[20.707,.354,.973,2.678,ashlar],[22.11,.33,.415,.235,light],
    [22.369,.085,.293,.38,light]])
    f.column(x,y,d,r1,r2,h,c,8)
  for(let j=0;j<8;j++){
    const a=(j+.5)*pi/4,g=turn(f,x,d,a)
    g.box(0,18.514,1.142,.73,1.119,.14,ashlar)
    g.box(0,19.201,1.191,.944,.141,.423,light)
    for(const s of S){
      g.box(s*.403,18.477,1.212,.176,1.15,.143,light)
      g.box(s*.403,18.917,1.227,.229,.169,.203,light)
    }
  }
  f.ball(x,22.578,d,.168,.194,.168,ivory)
  cross(f,x,22.632,d,.968,true)
  f.box(x+.489,23.37,d,.263,.064,.054,iron,.474)
  f.box(x+.489,23.37,d,.263,.064,.054,iron,-.474)
}
function dome(f){
  const x=axis,d=-25.373
  for(const [v,r,h,c]of [[12.331,5.314,1.021,ashlar],[12.869,5.336,.172,light],[14.674,4.881,3.593,ashlar],
    [16.44,5.04,.266,light],[16.711,5.181,.301,ashlar],[16.899,5.312,.144,light]])
    f.column(x,v,d,r,r,h,c,16)
  const p=[]
  for(let j=0;j<=11;j++){
    const a=pi*.456*j/11
    p.push([4.973*Math.cos(a),4.663*Math.sin(a)])
  }
  lathe(f,x,16.922,d,p,0xc4ab8e,32)
  for(let j=0;j<16;j++){
    const a=j*pi/8,g=turn(f,x,d,a)
    g.box(0,14.766,4.86,.361,3.49,.313,light)
    const h=turn(f,x,d,a+pi/16)
    h.box(0,14.442,4.805,.856,1.832,.044,shade)
    h.solid(0,15.358,4.836,new T.CircleGeometry(.428,12,0,pi),shade)
    arc(h,0,15.358,4.863,.856,.428,.089,.121,light,10)
    for(const k of S)h.box(.469*k,14.443,4.85,.083,1.85,.093,light)
    h.box(0,14.639,4.869,.062,2.209,.068,cream)
    if(j%2===0)annaWire(f,p.map(([r,v])=>[x+r*Math.sin(a),16.983+v,d+r*Math.cos(a)]),.068,light,12)
  }
  f.column(x,21.627,d,1.038,1.167,.354,light,10)
  f.column(x,22.266,d,.742,.804,1.246,shade,8)
  for(let j=0;j<8;j++)f.column(x+Math.sin(j*pi/4)*.79,22.386,d+Math.cos(j*pi/4)*.79,.106,.123,1.252,light,7)
  lathe(f,x,22.89,d,[[.821,0],[1.01,.141],[.928,.278],[.81,.358],[.706,.692],[.291,.89],[0,.941]],ashlar,12)
  cross(f,x,23.786,d,.741,true)
}
function oratory(f){
  const x=charity,g=f.grade(x)
  doorway(f,3,g+.204,-.97)
  f.box(x,g+.064,.162,1.849,.145,.497,light)
  for(const s of S){
    const a=x+s*1.754
    f.box(a,(g+6.339)/2,.143,.655,6.45-g,.318,ashlar)
    f.box(a,2.481,.253,.417,7.491,.201,light)
    f.box(a,.381,.298,.741,1.021,.251,ashlar)
    ring(f,a,.418,.482,.305,.055,light,1.366)
    roundel(f,'oratory',s<0?[84,678,156,773]:[611,678,681,779],a,.418,.498,.532,.707)
    for(const t of [-.17,.17]){
      f.box(a+t,4.014,.301,.113,3.777,.233,light)
      f.box(a+t,5.907,.394,.183,.211,.22,ashlar)
      f.column(a+t,2.292,.367,.087,.014,.438,ashlar,6)
    }
    relief(f,'oratory',[[136,507],[159,502],[171,517],[156,569],[139,543]],
      a,2.413,.362,.248,.537,.092)
    f.box(a,5.982,.322,.641,.179,.382,light)
    f.box(a,6.228,.254,.921,.177,.588,ashlar)
    const b=x+s*1.029
    f.column(b,-.391,.253,.124,.083,1.197,ashlar,7)
    f.column(b,-1.193,.253,.083,.008,.467,light,7)
    f.box(b,.261,.27,.372,.179,.327,light)
    f.box(x+s*.782,.867,.288,.982,.147,.518,light,-s*.418)
    f.box(x+s*.766,.703,.245,.861,.096,.425,ashlar,-s*.418)
  }
  cornice(f,x,.639,.313,2.298,.209)
  f.column(x,.841,.432,.227,.171,.558,light,8)
  relief(f,'oratory',[[341,627],[360,617],[364,596],[375,578],[394,577],[402,594],[402,611],[418,627],[409,655],[364,660],[343,644]],
    x,.964,.367,.573,.646,.171)
  // The pair of tall timber lights is set under a single lobed canopy.
  for(const s of S){
    const a=x+s*.346
    f.box(a,2.822,.038,.653,2.517,.084,shade)
    const q=s<0?[322,387,370,384,367,608,308,608]:[406,386,449,386,464,606,408,606]
    surface(f,plate('oratory',q),a,1.546,.093,.564,2.885,null,.268)
    f.bar(a,2.963,.126,.665,.053,.081,sand)
    for(const k of S)f.bar(a+k*.261,2.866,.125,.036,2.613,.083,sand)
    arc(f,a,4.102,.191,.578,.313,.083,.244,light)
    arc(f,a,4.072,.13,.486,.272,.061,.069,sand)
    f.box(x+s*.779,2.927,.168,.186,2.604,.233,light)
    f.box(x+s*.757,4.195,.24,.279,.126,.288,light)
    f.box(x+s*1.052,6.109,.313,.766,.171,.719,light,-s*.524)
    f.box(x+s*1.039,5.946,.254,.788,.157,.561,ashlar,-s*.524)
    f.box(x+s*1.768,5.861,.251,.882,.151,.608,light)
  }
  f.column(x,2.802,.165,.073,.088,2.719,light,8)
  f.column(x,4.178,.171,.129,.091,.197,light,8)
  arc(f,x,4.112,.138,1.843,1.063,.164,.232,ashlar)
  relief(f,'oratory',[[267,389],[273,337],[309,298],[366,288],[382,304],[409,288],[472,301],[500,339],
      [506,393],[489,353],[447,327],[411,318],[383,341],[361,315],[314,330],[285,357]],
    x,4.186,.16,2.065,1.238,.108)
  f.box(x,6.25,.224,1.432,.284,.488,light)
  f.box(x,6.773,-.188,1.512,1.93,.781,ashlar)
  for(const s of S){
    f.box(x+s*.575,6.975,.214,.211,1.346,.264,light)
    f.box(x+s*.575,7.636,.224,.277,.097,.282,light)
    f.box(x+s*1.564,6.744,.061,.37,1.011,.234,light)
    f.ball(x+s*1.564,7.335,.062,.144,.175,.134,light)
  }
  gable(f,x,7.739,1.627,.366,.329)
  cantilever(f,x,6.426,.316,.316)
  relief(f,'oratory',[[357,180],[365,154],[352,123],[361,102],[375,94],[394,98],[411,113],[411,151],[395,179]],
    x,6.464,.243,.661,1.157,.237)
  f.box(x,8.267,.029,.535,.509,.501,ashlar)
  f.box(x,8.533,.059,.721,.123,.596,light)
  // Slit windows and the rain head in the joint with the south tower.
  for(const y of [-.579,2.399,5.49]){
    f.box(17.838,y,.008,.245,.648,.051,soot)
    for(const v of S)f.bar(17.838+v*.08,y,.047,.012,.647,.035,iron)
    arc(f,17.838,y+.321,.047,.264,.122,.039,.126,light,10)
  }
  f.column(18.188,(g+3.606)/2,.14,.071,.067,3.673-g,0x998d79,10)
  f.column(18.188,4.588,.14,.069,.065,2.04,0x865943,10)
  f.column(18.188,5.646,.14,.161,.068,.192,bronze,8)
  for(const y of [-2.995,-1.232,1.107,3.611,5.789])f.column(18.188,y,.14,.091,.091,.064,bronze,10)
}

function lanes(w,face){
  // The alley beside the oratory is narrow. Keep all stone projections
  // shallow there and the first 1.48 m free beside the inset front.
  const side=face(6),end=face(7)
  for(const [a,b,y]of [[1.509,17.85,6.771],[17.91,20.04,9.784],[20.078,35.629,11.922]]){
    const u=(a+b)/2,l=b-a
    side.box(u,y-.123,-.019,l,.251,.37,light)
    side.box(u,y-.344,-.047,l,.146,.339,ashlar)
    side.box(u,y-.532,-.062,l,.086,.27,light)
    side.box(u,side.grade(u)+.113,.015,l,.703,.127,aged)
  }
  for(const u of [1.867,8.116,14.261,17.571,20.378,27.771,35.411]){
    const bottom=side.grade(u)-.32,h=(u<17.89?6.196:11.375)-bottom
    side.box(u,bottom+h/2,.061,.456,h,.157,ashlar)
    side.box(u,bottom+.399,.093,.55,.84,.201,aged)
  }
  for(const [u,y,b,h]of [[5.313,3.252,.75,1.36],[11.198,3.252,.75,1.36],[23.415,7.669,1.33,2.197],[31.513,7.669,1.33,2.197]]){
    side.box(u,y,.023,b,h,.062,soot)
    panel(side,u,y,.06,b+.231,h+.221,.129,light,.126)
    for(const s of [-1,0,1])side.box(u+s*b*.264,y,.09,.029,h,.034,iron)
    side.box(u,y,.104,b,.033,.033,iron)
    side.box(u,y-h/2-.071,.072,b+.328,.169,.238,light)
  }
  for(const [v,h,d]of [[-.119,.203,.351],[-.368,.277,.252],[-.574,.092,.211]])
    end.box(end.L/2,11.938+v,-.023,end.L,h,d,light)
}

export function paulShipwreck(w,face){
  const e=face(5)
  const f=annaFrame(w,{...e.inset(back),grade:e.grade})
  centreBase(f)
  lowerWing(f,west);lowerWing(f,east)
  upper(f)
  belfry(f,west);belfry(f,east)
  oratory(f);dome(f)
  lanes(w,face)
  f.finish()
}
