import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc,crown,pediment} from './merchantsStone.js'
import {annaFrame,annaWire,annaPipe} from './annaStreet.js'
import {sash,gallery} from './ursulaCentral.js'
import {consoleStone} from './christopher.js'

// St Francis and the friary are one composition across two OSM rings.
// Use the true doorway coordinates on the full edges, including the last
// bay beyond the bend in the La Valette façade.
const church=33808115,convent=730430040,greenHouse=1245618266
const sanctuary=[3.662,2.461,1.021,5.048],friary=[6.553,1.853,.823,3.717],
  boutique=[1.924,3.198,2.711,3.515],adjoining=[5.778,3.177,1.951,3.394]
export function francisCuts(id,e){
  if(id===church&&e===1)return [sanctuary]
  if(id===convent&&e===5)return [boutique,friary]
  if(id===greenHouse&&e===1)return [adjoining]
}

const S=[-1,1],pi=Math.PI,stone='stone',ivory='light',dark='dark',
  iron=0x292a29,pine=0x143f38,cream=0xe1d6c2,night=0x211e1e,
  walnut=0x3c221a,oak=0x4e3024,bronze=0x785745,ash=0x978e80,
  dove=0xbcb6a9,sand=0xcabc9d,grey=0x746e66
const wh={francis:[1280,1809],saint:[960,1848],carafa:[960,640],friary:[960,1440],melita:[960,1439]}
const ref=(key,points)=>['frs-'+key,...wh[key],points]
const churchDetail=q=>ref('francis',q), entrance=q=>ref('friary',q)
const gate=churchDetail([664,552,746,516,756,685,672,720])
const pointed=churchDetail([409,868,465,852,467,873,407,892])
const carving=churchDetail([562,492,623,461,624,506,569,541])
const wood=churchDetail([427,1087,448,1084,447,1113,425,1116])
function block(f,x,y,z,b,h,depth,c,bevel=.018){
  const q=new T.Shape()
  q.moveTo(-b/2,-h/2);q.lineTo(b/2,-h/2);q.lineTo(b/2,h/2);q.lineTo(-b/2,h/2);q.closePath()
  f.solid(x,y,z,new T.ExtrudeGeometry(q,{depth,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1}),c)
}
function barframe(f,x,y,d,b,h,t,c,depth=.053){
  for(const s of S){
    f.box(x+s*(b-t)/2,y,d,t,h,depth,c)
    f.box(x,y+s*(h-t)/2,d,b-2*t,t,depth,c)
  }
}
function band(f,x,y,z,w,seq){
  for(const [v,h,d,c=ivory,a=0]of seq)f.box(x,y+v,z+d/2,w+a,h,d,c)
}
function lathe(f,x,y,d,pts,c,n=16){
  f.solid(x,y,d,new T.LatheGeometry(pts.map(([r,v])=>new T.Vector2(r,v)),n),c)
}
function stoneShape(f,x,y,d,pts,t,c){
  const profile=new T.Shape(pts.map(([u,v])=>new T.Vector2(u,v)))
  f.solid(x,y,d,new T.ExtrudeGeometry(profile,{depth:t,bevelEnabled:false}),c)
}
// Each relief has solid sides. The photographed material is confined to
// the carving, so the surrounding limestone receives ordinary shadows.
function relief(f,key,outline,u,y,d,b,h,t,c=ivory){
  const [W,H]=wh[key],xx=outline.map(p=>p[0]),yy=outline.map(p=>p[1])
  const l=Math.min(...xx),r=Math.max(...xx),a=Math.min(...yy),k=Math.max(...yy)
  const points=outline.map(([x,v])=>[b*((x-l)/(r-l)-.5),h*(k-v)/(k-a)])
  stoneShape(f,u,y,d,points,t,c)
  const g=new T.ShapeGeometry(new T.Shape(points.map(q=>new T.Vector2(...q))))
  const {position:P,uv}=g.attributes
  for(let i=0;i<P.count;i++)uv.setXY(i,(l+(P.getX(i)/b+.5)*(r-l))/W,1-(k-P.getY(i)/h*(k-a))/H)
  f.solid(u,y,d+t+.005,g,'frs-'+key)
}
function crescent(f,x,y,d,b,r,h,c){
  const points=[]
  for(let k=0;k<=26;k++){
    const a=k*pi/26
    points.push([b*.5*Math.cos(a),r*Math.sin(a)])
  }
  stoneShape(f,x,y,d,points,h,c)
}
function volute(f,x,y,d,s,r,c){
  const pts=[]
  for(let j=0;j<=17;j++){
    const a=(j/17)*pi*3.28,t=r*(1-j*.05)
    pts.push([x+s*t*Math.cos(a),y+t*Math.sin(a),d+j*.001])
  }
  annaWire(f,pts,r*.127,c,22)
  f.ball(x,y,d+.012,r*.187,r*.187,r*.123,c)
}
function mainDoor(f,x,y,b,d,h){
  const floor=y+.146,z=-d+.086
  f.box(x,y+.014,.053-d/2,b+.102,.273,d+.214,'paving')
  f.box(x,y+.113,.128,b+.178,.067,.181,ivory)
  f.box(x,y+h/2,z-.053,b,h,.104,walnut)
  // The outer stiles are considerably narrower than the two centre panels.
  const pitch=[.117,.181,.107,.191,.104,.179,.121],H=h-.318
  let v=floor+.087
  for(const [i,p]of pitch.entries()){
    const row=p*H
    for(const s of S)for(const [dx,w]of [[.145,.271],[.388,.156]]){
      const a=x+s*b*dx,V=v+row/2
      f.bar(a,V,z+.017,w*b,row-.028,.052,oak)
      f.bar(a,V,z+.058,w*b-.082,row-.11,.059,0x301b16)
      block(f,a,V,z+.077,w*b-.194,row-.231,.021,oak,.042)
      surface(f,wood,a,V-row/2+.122,z+.146,b*w-.186,row-.242,
        (u,t)=>.018*Math.sin(u*pi)*Math.sin(t*pi))
    }
    v+=row
  }
  for(const a of [-.477,-.287,0,.287,.477])f.bar(x+a*b,y+h/2,z+.107,.052,h-.234,.079,walnut)
  for(const s of S){
    const a=x+s*(b/2+.176)
    f.box(x+s*(b/2-.026),y+h/2,-d/2,.06,h,d,ivory)
    f.box(a,y+h/2,.112,.342,h,.247,stone)
    for(const [k,t,D,C]of [[-.125,.071,.282,ivory],[.064,.055,.271,ivory],[.137,.092,.324,stone]])
      f.box(a+s*k,y+h/2,D,t,h,.106,C)
    f.box(x+s*(b/2+.214),y+.265,.164,.431,.554,.352,stone)
    f.ball(x+s*.112,y+1.313,z+.163,.034,.054,.036,bronze)
    if(s<0){
      f.bar(a,y+1.716,.268,.207,.319,.034,0x423f3e)
      f.bar(a,y+1.404,.275,.281,.176,.053,grey)
      for(let j=0;j<4;j++)f.bar(a,y+1.451-j*.031,.311,.199,.008,.019,0x635f55)
    }
  }
  f.box(x,y+h+.152,.127,b+.662,.327,.296,stone)
  // Re-entrant step in the top architrave and scrolled ears below it.
  for(const [v,h0,r]of [[.058,.077,.193],[.202,.106,.212],[.319,.05,.199]]){
    const w=b+.547,D=.272+v*.258
    f.box(x,y+h+v,D,1.402,h0,.114,ivory)
    for(const s of S){
      f.box(x+s*.693,y+h+v+r*.5,D,h0,r,.115,ivory)
      f.box(x+s*(w+1.378)*.25,y+h+v+r,D,(w-1.378)/2,h0,.114,ivory)
    }
  }
  for(const s of S){
    const a=x+s*1.721,V=y+h+.51
    const p=[[.001,.113],[.143,.106],[.203,.004],[.121,-.117],[.045,-.326],[.009,-.711],
      [.06,-.823],[-.02,-.921],[-.097,-.857],[-.095,-.414],[-.165,-.137],[-.13,.049]]
    stoneShape(f,a,V,.132,p.map(([l,t])=>[s*l,t]),.26,stone)
    volute(f,a,V-.02,.415,s,.148,ivory)
    volute(f,a+s*.011,V-.805,.422,-s,.087,ivory)
    annaWire(f,[[a+s*.142,V-.04,.411],[a+s*.027,V-.299,.414],[a-s*.074,V-.673,.414],[a-s*.051,V-.805,.42]],.026,ivory,9)
  }
  f.box(x,y+h+.883,.145,3.652,.732,.306,stone)
  surface(f,pointed,x,y+h+.693,.311,1.188,.371)
  for(const s of S)f.box(x+s*1.637,y+h+.928,.241,.216,.711,.252,ivory)
  const spring=y+h+1.396
  band(f,x,spring,.006,3.723,[[-.274,.144,.471,stone],[-.154,.111,.549,ivory,.182],
    [-.073,.069,.664,stone,.305],[-.012,.06,.727,ivory,.386]])
  crescent(f,x,spring,.019,3.967,.896,.158,stone)
  for(const [w,r,t,D,c]of [[3.323,.614,.092,.226,ivory],[3.498,.702,.102,.404,stone],
    [3.698,.802,.082,.495,ivory],[3.854,.884,.043,.582,stone],[3.931,.928,.065,.659,ivory]])
    arc(f,x,spring,.074+D/2,w,r,t,D,c,28)
}
function carafa(f,x,y){
  const h=4.648,b=3.354
  f.box(x,y+h/2,.107,b,h,.177,stone)
  barframe(f,x,y+h/2,.237,b,h,.091,ivory,.112)
  barframe(f,x,y+h/2,.244,b-.274,h-.283,.078,stone,.122)
  for(const s of S)for(const m of S){
    f.box(x+s*(b/2-.227),y+h/2+m*(h/2-.159),.243,.678,.341,.189,stone)
    f.box(x+s*(b/2-.193),y+h/2+m*(h/2-.063),.325,.708,.105,.184,ivory)
    f.box(x+s*(b/2+.032),y+h/2+m*(h/2-.361),.307,.118,.603,.172,ivory)
  }
  const outline=[[386,353],[414,350],[424,333],[448,335],[448,314],[457,308],[459,301],[471,304],[479,299],[487,307],[498,304],[502,318],[506,338],[528,336],[543,355],[568,352],[565,366],[574,381],[566,404],[553,415],[542,414],[540,428],[516,431],[507,445],[493,443],[482,451],[466,446],[455,433],[423,437],[418,426],[407,418],[393,422],[381,394]]
  relief(f,'carafa',outline,x,y+.362,.272,2.894,4.174,.165,stone)
  const shield=[[436,363],[462,354],[480,352],[503,356],[521,365],[515,403],[503,411],[481,423],[455,415],[444,405]]
  relief(f,'carafa',shield,x+.018,y+1.244,.431,1.178,1.821,.069,stone)
  for(const s of S){
    volute(f,x+s*.761,y+3.286,.473,s,.152,stone)
    for(let j=0;j<4;j++)f.ball(x+s*(1.065+.05*Math.sin(j)),y+2.904-j*.307,.408,.106,.156,.103,stone,7)
  }
}

function capital(f,x,y,b){
  band(f,x,y,.086,b,[[-.141,.146,.213,stone],[0,.129,.263,ivory,.063],
    [.457,.327,.278,stone,.074],[.69,.113,.337,ivory,.154],[.807,.116,.383,stone,.268]])
  surface(f,carving,x,y+.049,.366,b+.148,.622,(s,t)=>.061*Math.sin(pi*s)*Math.sin(pi*t))
  for(const s of S){
    const a=x+s*b*.401
    f.ball(a,y+.482,.398,b*.178,.139,.062,stone)
    volute(f,a,y+.492,.462,s,b*.175,ivory)
    annaWire(f,[[a+s*b*.104,y+.459,.416],[a-s*b*.093,y+.232,.486],[a-s*b*.12,y+.058,.428]],.034,stone,7)
  }
  for(let i=-1;i<=1;i++)f.ball(x+i*b*.117,y+.352+Math.abs(i)*.034,.451,.043,.084,.033,ivory,6)
}
function pier(f,x,y,b,top){
  const base=y+3.214,H=top-base
  f.box(x,y+1.369,.112,b+.087,3.083,.218,stone)
  f.box(x,y+.268,.118,b+.097,.743,.231,dark)
  band(f,x,y,0,b,[[.638,.117,.318,stone,.151],[.726,.09,.288,ivory,.141],
    [.794,.057,.23,stone,.093],[2.754,.114,.266,stone,.178],[2.873,.136,.309,ivory,.231],
    [2.981,.082,.374,stone,.292],[3.031,.044,.39,ivory,.307],[3.118,.126,.245,stone,.074],
    [3.241,.121,.291,ivory,.125],[3.356,.099,.256,stone,.06],[3.421,.065,.221,ivory]])
  f.box(x,base+H/2,.126,b,H,.229,stone)
  capital(f,x,top,b)
}
function lattice(f,x,y){
  const b=1.316,h=3.586
  f.box(x,y+h/2,.077,b+.309,h+.263,.174,stone)
  f.box(x,y+h/2,.143,b+.115,h+.126,.078,night)
  surface(f,gate,x,y,.187,b,h)
  barframe(f,x,y+h/2,.224,b+.059,h+.049,.054,0x503831)
  for(const s of S){
    f.box(x+s*(b/2+.239),y+h/2,.173,.178,h+.463,.161,ivory)
    f.box(x+s*(b/2+.152),y+h/2,.212,.067,h+.218,.133,stone)
    f.box(x,y+h/2+s*(h/2+.136),.189,b+.476,.128,.119,ivory)
    f.box(x,y+h/2+s*(h/2+.307),.137,b+.67,.119,.281,stone)
  }
  f.box(x,y-.445,.152,b+.723,.119,.322,ivory)
  f.box(x,y-.561,.112,b+.663,.128,.239,stone)
}
function roof(f,x,top,width){
  // Three survey levels. The shell ends at the eaves. The vault runs
  // down the nave, while the crossing drum is part of city.skyline.
  const p=[]
  for(let j=0;j<=28;j++){
    const a=j*pi/28
    p.push([width*.5*Math.cos(a),3.154*Math.sin(a)])
  }
  stoneShape(f,x,top-.046,-27.249,p,26.212,stone)
  const base=top+.024,rise=3.52
  stoneShape(f,x,base,-1.059,[[-width/2,0],[0,rise],[width/2,0]],1.224,stone)
  band(f,x,base,0,width,[[-1.218,.322,.263,stone],[-1.004,.103,.331,ivory,.085],
    [-.786,.342,.287,stone,.031],[-.512,.177,.438,ivory,.196],[-.361,.164,.473,stone,.217],
    [-.236,.103,.571,ivory,.392],[-.142,.064,.724,stone,.482],[-.072,.106,.776,ivory,.636],
    [.042,.133,.506,stone,.184]])
  for(const s of S){
    const w=width/2,l=Math.hypot(w,rise),a=-s*Math.atan2(rise,w)
    for(const [v,h,d,c,extra]of [[-.34,.117,.271,ivory,-.92],[-.148,.242,.396,stone,-.423],
      [.016,.134,.453,ivory,.193],[.156,.113,.564,stone,.34],[.273,.129,.645,ivory,.558]]){
      f.box(x+s*w*.5,base+rise*.5+v,d*.5,l+extra,h,d,c,a)
    }
    f.box(x+s*w*.723,base-.724,.186,w*.536,.478,.368,stone)
  }
  const V=base+1.34
  f.solid(x,V,.178,new T.CircleGeometry(.714,32),0x272624)
  for(const [r,t,d,c]of [[.603,.038,.218,ash],[.682,.042,.217,ivory],[.764,.065,.249,stone],[.838,.038,.259,ivory]])
    f.solid(x,V,d,new T.TorusGeometry(r,t,6,30),c)
  f.box(x,V-.093,.204,1.198,.041,.031,iron)
  const Y=base+rise+.273
  f.box(x,Y+.095,.042,.622,.257,.343,stone)
  f.box(x,Y+.754,.04,.172,1.29,.147,ivory)
  f.box(x,Y+.973,.041,.937,.166,.163,ivory)
  for(const s of S)f.ball(x+s*.469,Y+.973,.044,.093,.114,.093,ivory)
  f.ball(x,Y+1.405,.04,.113,.097,.091,ivory)
}
function frontChurch(w,f,top){
  const [x,b,d,h]=sanctuary,y=f.grade(x),width=2*(f.L-x),r=width/2
  // The two leftmost pilasters are over the adjoining OSM way, which
  // shares its shell edge with the nave but not its architectural axis.
  f.box(x-r+.905,y+7.86,.011,1.81,15.713,.104,stone)
  for(const s of S){
    const b0=r-1.634,V=x+s*(r-b0*.5)
    f.box(V,y+.217,.079,b0,.642,.168,dark)
    f.box(V,y+1.756,.049,b0,2.481,.134,stone)
    band(f,V,y,0,b0,[[.563,.146,.215,ivory],[.683,.092,.169,stone],[2.779,.129,.171,stone],[2.904,.139,.231,ivory],[3.012,.071,.267,stone]])
    const w=x+s*3.899
    lattice(f,w,y+8.593)
    const cap=top-2.247
    for(const [u,b1]of [[2.292,.827],[5.319,.725],[6.013,.597]])pier(f,x+s*u,y,b1,cap)
    for(const a of [-1,1])f.box(w+a*.855,y+5.59,.064,.145,4.335,.108,stone)
    f.box(w,y+7.753,.072,1.818,.169,.112,ivory)
    f.box(w,y+3.529,.055,1.81,.144,.106,stone)
  }
  mainDoor(f,x,y,b,d,h)
  carafa(f,x,y+7.726)
  const v=x+2.314
  f.box(v,y+4.018,.281,.126,.096,.196,grey)
  f.box(v-.045,y+4.016,.39,.211,.114,.228,cream,-.126,.152)
  f.ball(v-.046,y+3.994,.512,.046,.042,.021,night)
  annaWire(f,[[v,y+4.01,.329],[v+.365,y+3.997,.202],[v+.415,y+3.913,.173],[v+.502,y+3.964,.107]],.009,iron)
  roof(f,x,top,width)
  cornerSaint(w,f,y)
}

// The saint looks diagonally up the junction, independent of both wall
// normals. Varying the depth of the torso, skirt and sleeves keeps the
// carving modelled in the views along either street.
function diagonal(w,f){
  const [X,Z]=f.at(f.L),yaw=f.yaw+pi/4,a=Math.cos(yaw),b=Math.sin(yaw)
  const at=(x,d=0)=>[X+a*x+b*d,Z-b*x+a*d]
  const box=(x,y,d,u,h,t,c,r=0,k=0)=>{const [p,q]=at(x,d);w.box(p,y,q,u,h,t,c,yaw,r,k)}
  const column=(x,y,d,u,v,h,c,n=10)=>{const [p,q]=at(x,d);w.cyl(p,y,q,u,v,h,c,n)}
  const solid=(x,y,d,g,c)=>{const [p,q]=at(x,d);w.mesh(g,c,p,y,q,yaw)}
  const ball=(x,y,d,u,v,t,c,n=8)=>solid(x,y,d,new T.SphereGeometry(1,n,6).scale(u,v,t),c)
  return {box,column,solid,ball,at,yaw}
}
function figure(f,y){
  // Rows are measured on the 960 × 1848 Commons print. Each contains
  // source y, left and right contours, rear depth and visible thickness.
  function body(rows,fold=0){
    const p=[],uv=[],idx=[],n=24
    for(let j=0;j<rows.length;j++){
      const [v,l,r,d,h]=rows[j]
      for(let i=0;i<=n;i++){
        const t=i*pi/n,a=(1-Math.cos(t))*.5,u=l+(r-l)*a
        const pleat=Math.cos(t*15+v*.003)*fold
        const b=(j*(n+1)+i)
        p.push((u-430)*.00272,(1237-v)*.00272,d+(h+pleat)*Math.sin(t))
        uv.push(u/960,1-v/1848)
        if(i&&j)idx.push(b-n-2,b-1,b,b-n-2,b,b-n-1)
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(idx);g.computeVertexNormals()
    f.solid(0,y,0,g,'frs-saint')
  }
  // Robe and tonsured head. A little of the hem is hidden by plants in
  // the carved study. Repeat the unoccluded lower folds down to the feet.
  const p=[],uv=[],idx=[],n=33
  for(let j=0;j<=11;j++)for(let i=0;i<=n;i++){
    const a=i*pi/n,t=j/11,v=(1-Math.cos(a))/2
    const k=j*(n+1)+i,r=.219+.07*t
    p.push(-r*Math.cos(a)+.016*t,1.285-1.196*t+.017*Math.sin(17*a)*t,
      .126+(.161+.047*t+.017*Math.sin(14*a+t))*Math.sin(a))
    uv.push((356+(151+t*12)*v)/960,1-(766+284*t)/1848)
    if(j&&i)idx.push(k-n-2,k-1,k,k-n-2,k,k-n-1)
  }
  const skirt=new T.BufferGeometry()
  skirt.setAttribute('position',new T.Float32BufferAttribute(p,3));skirt.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  skirt.setIndex(idx);skirt.computeVertexNormals();f.solid(0,y,0,skirt,'frs-saint')
  for(const s of S)f.ball(s*.177,y+.062,.246,.093,.058,.113,cream)
  f.column(0,y+.697,.08,.173,.224,1.168,dove,16)
  body([[610,408,460,.135,.118],[631,388,482,.119,.171],[654,345,511,.105,.193],
    [693,323,529,.135,.17],[751,349,505,.107,.194],[778,357,496,.12,.174]])
  f.ball(.016,y+1.811,.146,.118,.16,.088,cream,10)
  body([[517,422,448,.17,.063],[526,410,461,.155,.117],[546,402,474,.142,.156],
    [558,399,477,.16,.149],[575,401,470,.151,.178],[593,409,462,.165,.157],
    [611,410,458,.151,.137],[624,425,453,.168,.148]])
  f.solid(.019,y+1.894,.119,new T.TorusGeometry(.197,.008,5,34),0x806b51)
  body([[656,338,360,.294,.066],[671,319,367,.265,.098],[696,298,356,.18,.178],
    [727,290,358,.13,.19],[759,289,351,.123,.161],[798,303,346,.13,.123],[811,315,340,.146,.08]])
  body([[660,475,511,.169,.206],[688,467,539,.184,.181],[732,487,555,.149,.173],
    [773,493,552,.144,.157],[797,509,543,.147,.099],[808,519,534,.163,.075]])
  body([[673,420,455,.294,.027],[685,410,483,.289,.087],[704,415,494,.292,.071],[718,447,492,.284,.058]])
  f.box(-.212,y+1.573,.381,.036,.561,.037,cream,.174)
  f.box(-.236,y+1.72,.378,.235,.036,.035,cream,.174)
  for(let i=0;i<4;i++)f.box(-.191,y+1.466+.022*i,.41,.061,.02,.021,cream,.264)
  for(let i=0;i<17;i++)f.ball(.094+.023*Math.sin(i*.31),y+1.269-i*.025,.305,.012,.013,.013,ivory,5)
  f.box(.078,y+.845,.323,.014,.092,.016,ivory)
  f.box(.078,y+.862,.324,.058,.013,.015,ivory)
}
function cornerSaint(w,face,y){
  const f=diagonal(w,face),v=y+3.175
  const shape=(a,b,t,h,c,d=.019)=>{
    const g=new T.CylinderGeometry(a/Math.SQRT2,b/Math.SQRT2,h,4,1,false,pi/4).scale(1,1,.824)
    f.solid(0,y+t,d,g,c)
  }
  shape(.606,.549,.047,.523,dove,.068)
  shape(.776,.612,1.306,2.168,stone,.059)
  shape(.824,.693,1.326,2.064,dove,.079)
  for(const s of S)f.box(s*.351,y+1.307,.406,.041,1.965,.063,ivory,-s*.029)
  for(const [z,b0,b1,h]of [[.244,.695,.696,.071],[.302,.687,.629,.046],[2.287,.866,.812,.092],[2.384,.93,.869,.122],
    [2.499,.946,.923,.08],[2.588,1.066,.899,.116],[2.679,.934,1.087,.069],[2.779,.727,.918,.157],[2.962,.724,.691,.219],
    [3.094,.835,.776,.079],[3.141,.826,.818,.066]])shape(b0,b1,z,h,ivory,.068)
  surface(f,ref('melita',[116,724,270,727,268,742,114,738]),0,y+2.337,.461,.867,.098,
    (s,t)=>.022*Math.sin(t*pi)*Math.abs(Math.sin(18*pi*s)))
  relief(f,'saint',[[387,1678],[449,1667],[491,1680],[504,1721],[488,1791],[447,1841],[422,1826],[377,1800],[370,1702]],
    0,y+1.788,.391,.31,.398,.044,ivory)
  const c=document.createElement('canvas');c.width=768;c.height=192
  const ctx=c.getContext('2d')
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#35312a';ctx.font='bold 69px Georgia'
  ctx.fillText('STIGMATA D.N. CHRISTI',384,46,732)
  ctx.fillText('IN CORPORE MEO PORTO',384,145,732)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  f.solid(0,y+2.971,.397,new T.PlaneGeometry(.705,.172),
    new T.MeshStandardMaterial({name:'Inscription beneath St Francis',map,alphaTest:.4}))
  // Shafts twist in front of the back wall, up to the narrow crockets.
  f.box(0,v+.923,-.153,1.099,2.904,.298,stone)
  f.box(0,v+1.063,-.007,.966,2.182,.061,ash)
  crescent(f,0,v+2.094,-.201,.953,.387,.217,ash)
  arc(f,0,v+1.516,.023,.804,.289,.038,.044,dove)
  for(const s of S){
    const a=s*.504
    f.box(a,v+1.087,.052,.127,2.351,.249,dove)
    f.column(a,v+.998,.19,.033,.038,2.173,ivory)
    const helix=[]
    for(let j=0;j<=72;j++){
      const t=j*.399*pi
      helix.push([a+.022*Math.sin(t),v+.559+j*.0167,.187+.021*Math.cos(t)])
    }
    annaWire(f,helix,.014,ivory,112)
    for(const [h,r]of [[-.041,.062],[.57,.062],[1.759,.061],[1.846,.075],[1.941,.092]])
      f.column(a,v+h,.177,r,r*.884,.052,ivory)
    f.box(a,v+2.219,.121,.161,.553,.302,stone)
    stoneShape(f,a,v+2.48,-.019,[[-.093,0],[0,.199],[.093,0]],.339,ivory)
    for(const m of [-1,1])f.box(a+.036*m,v+2.304,.298,.021,.306,.029,ivory)
    f.solid(a,v+2.476,.287,new T.TorusGeometry(.037,.011,4,12).scale(1,1.612,1),ivory)
    f.ball(a,v+2.675,.113,.038,.046,.047,ivory)
  }
  figure(f,v)
  f.box(0,v+2.476,.103,1.094,.163,.614,stone)
  arc(f,0,v+1.999,.272,.897,.421,.061,.345,ivory)
  arc(f,0,v+2.036,.428,.849,.331,.028,.076,dove)
  for(const s of S){
    f.solid(s*.343,v+2.331,.449,new T.TorusGeometry(.047,.013,5,16),ivory)
    f.solid(s*.265,v+2.376,.449,new T.TorusGeometry(.028,.009,4,12),ivory)
  }
  f.box(0,v+2.524,.139,1.165,.062,.666,ivory)
  for(let j=-6;j<=6;j++)f.solid(j*.079,v+2.472,.421,new T.TorusGeometry(.028,.009,4,8).scale(1,.618,1),ivory)
  lathe(f,0,v+2.551,.084,[[.463,0],[.446,.043],[.368,.113],[.193,.171],[.183,.204],[.081,.39],[.065,.477],[.098,.508],[.001,.53]],ivory,8)
  f.box(0,v+3.232,.079,.039,.341,.059,ivory)
  f.box(0,v+3.267,.079,.224,.047,.054,ivory)
  for(const s of S)f.ball(.111*s,v+3.267,.079,.038,.039,.037,ivory,6)
  w.block(...f.at(0,.047),.977,.85,f.yaw)
  w.colliders.at(-1).francis=true
}

// Melita. The painted joinery on Republic stops at the junction. Most of
// this long wall is exposed limestone, including the worn slope of the plinth.
function naveSide(w,f,top){
  const y=f.grade(0),t=top-.17,end=f.L,low=y+1.576
  for(const [a,b]of [[.19,23.27],[23.27,end]]){
    const u=(a+b)/2,z=f.grade(b)-.59
    f.box(u,(z+low)/2,.048,b-a,low-z,.132,stone)
    band(f,u,low,0,b-a,[[.123,.083,.183,ivory],[.012,.171,.216,stone],[-.112,.083,.159,ivory],[-.467,.057,.142,stone]])
  }
  // The raised rim of the dado runs level, while the handrail descends.
  for(let k=0;k<3;k++){
    const pts=[],n=9
    for(let j=0;j<=n;j++){
      const u=2.441+7.058*(k+j/n),v=f.grade(u)+.932
      pts.push([u,v,.241])
      if(j%2===0){
        f.bar(u,v-.116,.169,.042,.047,.156,iron)
        f.bar(u,v-.064,.233,.034,.127,.036,iron)
        f.bar(u,v-.117,.123,.083,.105,.046,iron)
      }
    }
    annaWire(f,pts,.026,iron,32)
  }
  // A pair of deeply shadowed high lunettes along the nave.
  for(const u of [6.538,18.336]){
    const v=top-4.238
    f.box(u,v-.097,.036,3.019,.232,.095,dark)
    crescent(f,u,v,.019,3.154,1.751,.049,0x34332e)
    crescent(f,u,v,.073,2.856,1.541,.023,0x565b57)
    for(let j=-4;j<=4;j++){
      const h=Math.sqrt(1-(j/5)**2)*1.556
      f.bar(u+j*.286,v+h/2,.109,.031,h,.023,iron)
    }
    f.bar(u,v+.664,.108,2.595,.038,.029,iron)
    arc(f,u,v,.127,2.836,1.569,.165,.188,ash)
    arc(f,u,v,.094,3.159,1.734,.274,.223,stone)
    for(let j=1;j<12;j++){
      const a=j*pi/12
      f.bar(u+1.719*Math.cos(a),v+1.87*Math.sin(a),.214,.262,.018,.015,ash,a)
    }
    f.box(u,v-.11,.076,3.774,.216,.285,stone)
    f.box(u,v-.068,.197,3.649,.081,.111,ivory)
  }
  // Buttresses on the approach to the crossing and apsidal end.
  for(const [x,b]of [[23.55,.65],[25.007,.863],[33.13,.743],[end-.695,1.146]]){
    const g=f.grade(x)-.23
    f.box(x,(t+g)/2,.111,b,t-g,.267,stone)
    f.box(x,(low+g)/2,.192,b+.146,low-g,.146,dark)
    band(f,x,low,.055,b,[[.048,.146,.256,ivory,.19],[.179,.096,.287,stone,.235],
      [.266,.093,.241,ivory,.172],[-.122,.208,.216,stone,.111]])
    band(f,x,t-.636,.04,b,[[.013,.142,.217,ivory,.177],[.166,.221,.283,stone,.222]])
  }
  crown(f,.084,end,top,.364)
  const u=1.47,g=f.grade(u),b=1.719,boxGreen=0x133f35
  f.bar(u,g+.623,.216,b,1.331,.417,0x172e25)
  for(const s of S){
    const k=u+s*b*.245
    f.bar(k,g+.692,.432,.802,1.184,.037,boxGreen)
    barframe(f,k,g+.693,.451,.797,1.167,.021,0x184439,.025)
    for(let j=0;j<4;j++)f.bar(k,g+1.118-.031*j,.456,.498,.013,.009,0x0e241b)
    f.bar(u+s*.064,g+.719,.479,.039,.127,.036,grey)
    f.bar(u+s*b*.497,g+.648,.227,.026,1.294,.403,boxGreen)
  }
  f.bar(u,g+1.32,.229,b+.095,.061,.487,boxGreen,.0,.058)
  w.block(...f.at(u,.247),b+.029,.496,f.yaw)
  w.colliders.at(-1).francis=true
}

// The two balustrades share a turned shaft, not a flat rail pattern.
function balustrade(f,x,y,d,b,n,ret=false){
  const shaft=[[.079,0],[.087,.047],[.061,.106],[.058,.124],[.097,.194],[.098,.262],
    [.067,.365],[.046,.51],[.049,.574],[.077,.603],[.053,.662],[.081,.69]]
  for(let i=0;i<n;i++)lathe(f,x+(i-(n-1)/2)*(b-.4)/n,y+.124,d,shaft,ivory,9)
  for(const s of S){
    const a=x+s*(b/2-.103)
    f.box(a,y+.474,d,.208,.719,.235,stone)
    if(ret)for(const z of [.208,.478,.744])lathe(f,a,y+.124,z,shaft,ivory,9)
  }
  for(const [v,h,t,m]of [[.067,.13,.257,stone],[.84,.074,.257,ivory],[.922,.109,.304,stone],[.997,.069,.336,ivory]]){
    f.box(x,y+v,d,b+.054,h,t,m)
    if(ret)for(const s of S)f.box(x+s*(b/2-.106),y+v,d/2,t,h,d,m)
  }
}
function shoulders(f,x,v,d,b,r,h,t,c){
  const p=[[-b/2,h],[b/2,h]]
  for(let i=0;i<=26;i++)p.push([Math.cos(pi*i/26)*b/2,r*Math.sin(pi*i/26)])
  stoneShape(f,x,v,d,p,t,c)
}
function belfry(f,x,y){
  // The tower is open to the sky through all four arches. Each true
  // corner pier supports two arches, with a single bronze bell inside.
  const a=2.321,b=1.68,D=-2.69
  f.box(x,y+.377,D,5.065,.767,5.081,stone)
  for(const s of S)for(const r of S){
    const q=(a+b/2)/2,span=a-b/2
    f.box(x+s*q,y+2.74,D+r*q,span,4.02,span,stone)
    f.column(x+s*(a-.204),y+2.713,D+r*(a-.204),.294,.311,4.044,stone,13)
    for(const h of [.921,3.491,3.669,4.552])f.column(x+s*(a-.204),y+h,D+r*(a-.204),.351,.342,.091,ivory,14)
  }
  for(let i=0;i<4;i++){
    const q=pi*i/2,side={
      solid(u,v,z,g,c){
        g.rotateY(q)
        f.solid(x+u*Math.cos(q)+z*Math.sin(q),v,D-u*Math.sin(q)+z*Math.cos(q),g,c)
      }
    }
    shoulders(side,0,y+3.51,a-.773,b,.861,1.265,.778,stone)
    arc(side,0,y+3.51,a-.238,b,.861,.156,.584,ivory)
    arc(side,0,y+3.51,a+.033,b+.305,1.003,.077,.113,stone)
  }
  for(const [v,H,b0,c]of [[.094,.251,5.576,ivory],[.291,.214,5.345,stone],[.663,.138,5.422,ivory],
    [.793,.136,5.048,stone],[4.779,.248,4.851,stone],[4.984,.182,5.059,ivory],
    [5.166,.246,5.365,stone],[5.352,.129,5.503,ivory],[5.612,.451,4.884,stone],[5.844,.117,5.062,ivory]])
    f.box(x,y+v,D,b0,H,b0,c)
  for(const s of S)for(const r of S)for(const h of [3.399,3.527]){
    const u=(a+b/2)/2*r
    f.box(x+u,y+h,D+s*a,1.564,.094,.168,ivory)
    f.box(x+s*a,y+h,D+u,.168,.094,1.564,ivory)
  }
  const bell=D+a-.386
  f.box(x,y+3.641,bell,2.237,.251,.321,oak)
  for(const u of [-.206,.206])f.box(x+u,y+3.373,bell,.073,.496,.156,iron)
  lathe(f,x,y+1.964,bell,[[.64,0],[.694,.037],[.689,.093],[.576,.185],[.447,.377],
    [.366,.831],[.321,.955],[.335,1.003],[.296,1.074],[.169,1.141],[.178,1.254],[.058,1.254],[.072,1.055],
    [.227,.942],[.287,.633],[.345,.332],[.438,.126],[.602,0],[.64,0]],0x544736,27)
  f.column(x,y+2.395,bell,.028,.032,1.154,iron)
  f.ball(x,y+1.888,bell,.074,.102,.074,iron)
}
function friaryEntry(f){
  const [x,b,d,h]=friary,y=f.grade(x),z=-d+.102,impost=y+2.844
  f.box(x,y+.026,.041-d/2,b+.086,.239,d+.171,'paving')
  f.box(x,y+1.487,z-.065,b,2.812,.124,ash)
  surface(f,entrance([282,624,673,625,676,1193,281,1193]),x,y+.142,z,b,2.684)
  for(const s of S){
    const a=x+s*.462
    f.bar(a,y+1.479,z+.012,.021,2.688,.029,0x776d60)
    // A deep, angular cruciform moulding is raised from each leaf.
    const path=[[0,.704],[.15,.557],[.15,.193],[.299,.193],[.356,.084],[.297,-.036],[.152,-.036],
      [.15,-.427],[0,-.593],[-.149,-.427],[-.154,-.036],[-.29,-.036],[-.353,.084],[-.295,.193],
      [-.15,.193],[-.15,.557],[0,.704]]
    annaWire(f,path.map(([u,v])=>[a+u,y+1.558+v,z+.031]),.019,dove,39)
    for(const V of [y+.201,y+2.686])f.bar(a,V,z+.027,.873,.044,.047,grey)
    f.ball(x+s*.061,y+1.491,z+.088,.028,.041,.042,bronze)
    f.box(x+s*(b/2+.105),y+1.449,.037,.213,2.903,.225,stone)
    f.box(x+s*(b/2+.031),y+1.434,-.26,.093,2.867,.802,ivory)
    f.box(x+s*1.478,y+2.214,.135,.536,4.43,.311,stone)
    f.box(x+s*1.478,y+.209,.169,.644,.453,.354,dark)
    band(f,x+s*1.478,y,.119,.549,[[.463,.068,.239,ivory,.087],[.528,.075,.214,stone,.066],
      [3.921,.064,.227,ivory,.077],[4.013,.122,.251,stone,.121],[4.124,.095,.315,ivory,.184],
      [4.182,.047,.339,stone,.227]])
  }
  f.bar(x,y+1.461,z+.025,.031,2.698,.051,grey)
  shoulders(f,x,impost,-.35,b,.873,.882,.465,stone)
  arc(f,x,impost,.054,b,.873,.142,.254,stone)
  arc(f,x,impost,.193,b+.226,.979,.045,.083,ivory)
  f.box(x,impost-.033,-.064,b+.071,.094,.395,stone)
  f.box(x,impost+.406,z-.043,b,.894,.062,night)
  surface(f,entrance([282,409,674,407,673,586,282,586]),x,impost,z+.016,b,.869,null,.869)
  f.box(x,impost,z+.064,b+.035,.063,.176,ash)
  f.solid(x,impost+.335,z+.044,new T.TorusGeometry(.176,.013,6,22),bronze)
  relief(f,'friary',[[420,143],[536,143],[521,188],[520,203],[551,226],[555,257],[546,301],[515,322],[505,367],[500,397],
    [473,404],[448,397],[445,354],[432,320],[402,303],[398,246],[414,218],[444,203]],x,y+3.338,.225,.722,1.116,.248)
  relief(f,'friary',[[131,641],[153,648],[165,674],[160,706],[138,728],[113,717],[103,693],[110,662]],
    x-1.468,y+2.236,.286,.301,.395,.041)
  f.box(x+1.49,y+2.237,.318,.411,.554,.071,ivory)
  surface(f,entrance([784,675,872,673,872,787,784,787]),x+1.49,y+1.979,.359,.394,.521)
  const v=y+4.924
  for(const s of S){
    consoleStone(f,x+s*1.478,v-.142,1.043)
    f.box(x+s*1.479,v-.381,.273,.513,.466,.574,stone)
  }
  band(f,x,v,0,3.698,[[-.346,.121,1.048,ivory],[-.239,.113,1.112,stone],
    [-.14,.095,1.207,ivory,.125],[-.046,.114,1.249,stone,.174]])
  const balconyWidth=3.552
  balustrade(f,x,v,1.04,balconyWidth,13,true)
  sash(f,x,v+.077,1.642,2.641,oak,'l')
  for(const s of S)f.box(x+s*.957,v+1.435,.184,.216,2.807,.28,stone)
  pediment(f,x,v+2.957,2.341,.439,false,.23)
  band(f,x,v+3.412,0,4.288,[[.052,.199,.287,ivory],[.197,.092,.362,stone],[.301,.122,.44,ivory]])
  const from=v+4.051,to=18.642,a=from+3.353
  f.box(x,(to+from)/2,-2.403,5.183,to-from,5.008,stone)
  f.box(x,(a+from)/2,.137,2.032,a-from,.093,0x5a4c38)
  f.box(x,(a+from)/2,.196,1.693,a-from,.035,0x352d26)
  crescent(f,x,a,.114,2.057,1.211,.061,0x5a4c38)
  crescent(f,x,a,.188,1.702,.951,.042,0x352d26)
  arc(f,x,a,.202,2.034,1.182,.152,.254,stone)
  arc(f,x,a,.34,2.189,1.231,.062,.077,ivory)
  balustrade(f,x,from,.293,2.061,5)
  for(const s of S){
    const B=to-from
    f.box(x+s*1.139,from+B*.449,.218,.197,.9*B,.249,stone)
    f.box(x+s*1.366,from+B*.451,.126,.22,.91*B,.18,ivory)
    f.box(x+s*2.079,(to+from)/2-.195,.212,.736,B+.374,.442,stone)
    f.box(x+s*2.079,from-.235,.284,.892,.212,.502,ivory)
    crown(f,x+2.079*s-.519,x+2.079*s+.519,to-.003,.612)
  }
  f.box(x,from+(to-from)*.896,.216,2.389,.211,.242,stone)
  crown(f,x-2.658,x+2.658,to-.027,.38)
  belfry(f,x,to)
}

function openRail(f,x,v,b,d,arched=false){
  // A shallow bow on the upper storey beside the Franciscan balcony.
  const bow=arched?.217:0,n=Math.ceil(b/.152)
  f.box(x,v-.097,d/2,b+.159,.186,d+.063,ivory)
  if(arched)f.solid(x,v-.101,d-.023,new T.CylinderGeometry(1,1,.196,30).scale(.5*b,.924,bow+.063),stone)
  for(const h of [.111,.224,.795,.946]){
    const r=h===.946?.028:.015
    if(arched){
      const p=Array.from({length:13},(_,j)=>[x+b*(j/12-.5),v+h,d+bow*Math.sin(j*pi/12)])
      annaWire(f,p,r,iron,19)
    }else f.bar(x,v+h,d,b,r*2,r*2,iron)
    for(const s of S)f.bar(x+s*b*.5,v+h,d/2,r*2,r*2,d,iron)
  }
  for(let j=0;j<=n;j++){
    const a=x+b*(j/n-.5),z=d+bow*Math.sin(j*pi/n)
    f.bar(a,v+.491,z,.022,.96,.029,iron)
    if(j%2)f.solid(a,v+.495,z,new T.TorusGeometry(.143,.012,4,18).scale(.859,1.42,1),iron)
  }
  for(const s of S)for(let j=1;j<5;j++)f.bar(x+s*b*.5,v+.488,d*j/5,.026,.961,.027,iron)
}
function fashion(f,door,brand){
  const [x,b,d,h]=door,y=f.grade(x),glow=0xfff3d9,linen=0xcbbda8
  const sign=brand?0x413633:0x312c27
  f.bar(x,y+.03,-d/2,b,.106,d+.031,cream)
  f.bar(x,y+h-.085,-d/2,b,.167,d,cream)
  f.bar(x,y+h*.5,-d+.045,b,h,.089,linen)
  f.bar(x,y+.446,-d+.103,b,.691,.061,ash)
  for(const s of S){
    const a=x+s*(b/2+.061)
    f.box(a,y+1.931,.051,.237,3.892,.18,brand?ivory:stone)
    f.bar(x+s*(b/2-.043),y+h/2,-d*.5,.073,h,d+.018,cream)
    f.bar(x+s*.575,y+1.51,-.149,.046,2.922,.063,sign)
    f.bar(x+s*.474,y+1.167,-.147,.023,.321,.046,bronze)
    f.bar(x+s*.954,y+2.944,-d*.51,.036,.058,d*.801,ash)
    for(let k=0;k<3;k++){
      f.column(x+s*.954,y+2.895,-.522-k*.626,.071,.061,.123,night)
      f.column(x+s*.954,y+2.825,-.522-k*.626,.05,.05,.024,glow)
    }
    // Display plinth, dress form, and a row of clothing further inside.
    const p=x+s*1.023,a0=-.807+s*.118
    f.bar(p,y+.187,a0,.742,.207,.779,dove)
    for(const dx of [-.093,.093])f.column(p+dx,y+.677,a0,.067,.034,.799,cream)
    const c=brand?(s<0?0xaf744e:0xf3ead7):(s<0?0x253644:0x8a7e66)
    lathe(f,p,y+.757,a0,[[.318,0],[.313,.041],[.203,.337],[.155,.596],[.19,.76],[.212,.871],[.123,.947],[.021,.947]],c,12)
    f.ball(p,y+1.841,a0,.092,.145,.104,cream,10)
    for(const dx of [-1,1])f.bar(p+dx*.212,y+1.383,a0,.081,.488,.138,c,dx*.185)
    const r=p-s*.352
    f.bar(r,y+1.978,-d+.456,.989,.031,.038,bronze)
    for(let k=0;k<8;k++){
      const u=r+(k-3.5)*.114
      f.bar(u,y+1.912,-d+.449,.015,.126,.027,bronze)
      f.bar(u,y+1.434,-d+.451,.108,.842,.47,[ash,linen,oak,cream,c,grey,dove,linen][k])
    }
  }
  glass(f.w,f,x,y+.11,-.188,b-.09,2.815)
  f.bar(x,y+3.56,.067,b+.073,.819,.221,sign)
  f.bar(x,y+3.995,.13,b+.225,.065,.29,ash)
  f.bar(x,y+3.147,.151,b+.124,.062,.138,grey)
  f.bar(x,y+3.029,-.08,b,.229,.389,sign)
  if(!brand)return
  const c=document.createElement('canvas');c.width=1024;c.height=232
  const a=c.getContext('2d')
  a.textAlign='center';a.textBaseline='middle';a.fillStyle='#fffbed';a.font='bold 54px Arial'
  a.fillText('W E E K E N D',512,61)
  a.fillRect(186,104,652,5)
  a.font='italic bold 67px Georgia';a.fillText('MaxMara',512,157)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  f.solid(x,y+3.574,.184,new T.PlaneGeometry(3.09,.746),new T.MeshBasicMaterial({map,alphaTest:.39,name:'Weekend Max Mara 293'}))
}
function shopRow(f,top,house){
  const door=house?adjoining:boutique,x=door[0],y=f.grade(x),a=house?3.726:0,b=house?f.L:3.882
  const H=house?21.05:16.845
  fashion(f,door,!house)
  if(top<H)f.box((a+b)*.5,(top+H)/2,-4.786,b-a,H-top,9.577,stone)
  crown(f,a,b,H,.448)
  if(house){
    for(let i=-1;i<=1;i++){
      const u=x+i*1.122
      f.bar(u,y+4.681,.052,.554,.962,.063,0x242a27)
      barframe(f,u,y+4.681,.112,.559,.986,.049,ash)
      f.bar(u,y+4.691,.142,.024,.881,.067,pine)
    }
    for(const [i,v]of [5.951,10.168,14.372].entries()){
      const u=x-(i?.028:0),B=!i?3.635:2.136,m=!i?6:4
      if(i){
        openRail(f,x,y+v-.057,3.739,.694)
        for(const s of S)sash(f,x+s*1.526,y+v+.048,.677,2.472,pine,'l')
      }
      gallery(f,u,y+v,B,pine,m,3.347,1.004)
      f.bar(u,y+v+3.432,.569,B+.315,.072,1.208,0x793c33)
      for(let k=0;k<=m;k++)f.bar(u+B*(k/m-.5),y+v+1.86,1.088,.041,2.155,.07,pine)
      for(let k=0;k<5;k++)f.bar(u+B*(k-2)*.214,y+v-.279,.564,.147,.17,1.129,oak)
    }
    openRail(f,x,y+18.749,3.657,.833)
    for(const s of S)sash(f,x+s*.873,y+18.785,1.173,2.674,pine,'l')
    annaPipe(f,b-.077,y,15.506,grey)
  }else{
    for(const [i,v]of [4.249,8.719,12.861].entries()){
      sash(f,x,y+v+.091,1.415,2.719,oak,i===2?'l':'')
      if(i<2){
        const W=i?3.063:3.312
        openRail(f,x,y+v,W,.767,i)
        if(i)for(const s of S)consoleStone(f,x+s*1.118,y+v-.161,.825)
      }
      pediment(f,x,y+v+2.946,1.811,.285,false,.143)
    }
    for(const s of S)sash(f,x+s*.819,y+16.354,.713,1.038,oak,'l')
  }
}
export function francis(w,face,id,e,top){
  if(!(id===church&&(e===1||e===2)||id===greenHouse&&e===1||id===convent&&e===5))return false
  const f=annaFrame(w,face)
  if(id===church){
    if(e===1)frontChurch(w,f,top)
    else naveSide(w,f,top)
  }else{
    shopRow(f,top,id===greenHouse)
    if(id===convent)friaryEntry(f)
  }
  f.finish()
  return true
}
