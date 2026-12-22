import * as T from 'three'
import {marsamxettLanding} from './marsamxettLanding.js'
import {surface} from './storefront.js'
import {sprigs} from './gardens.js'
import {streetTrees} from './lowerBarrakka.js'
import {lintel,gallery,sash} from './christopher.js'
import {frame} from './theatreStreet.js'

const pi=Math.PI,tau=2*pi,{sin,cos}=Math,sides=[-1,1]
const trim='light',ashlar='stone',iron=0x242d2a,brass=0xad8a54,post=0xa12724
const p=[586.47,-244.49],rx=6.436,rz=8.148
const rim=(t,r=0)=>[p[0]+(rx+r)*cos(t),p[1]+(rz+r)*sin(t)]

// Each band describes the left and right silhouette and its depth on
// a horizontal slice. The fronts and backs meet on the outline. Separate
// shells let the contours of Xerri and the captives overlap in perspective.
function group(f,y){
  function cast(rings,d,offset=0){
    const v=[],uv=[],ix=[],n=28
    for(const [j,[row,l,r,b,dz=0]] of rings.entries()){
      for(let i=0;i<=n;i++){
        const a=tau*i/n,x=(l+r+(r-l)*sin(a))/2,k=v.length/3
        v.push((x-280)*.0097+offset,(573-row)*.0102,d+dz+b*cos(a))
        uv.push(x/500,1-row/750)
        if(j&&i)ix.push(k-n-2,k-n-1,k,k-n-2,k,k-1)
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(v,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals()
    f.solid(0,y+.779,0,g,'is-xerri')
  }
  // Crown, cassock, standing men and the drooping banner.
  cast([[290,282,358,.29],[251,283,356,.32],[209,282,349,.245],[160,286,346,.204],
    [129,286,342,.174],[119,294,337,.173],[115,304,321,.107],[99,300,322,.123],
    [84,298,319,.098],[80,304,317,.073],[78,306,315,.019]],-.617)
  cast([[372,283,338,.133],[352,286,333,.201],[327,294,342,.207],[307,305,348,.195],
    [279,304,358,.235],[249,305,359,.227],[236,306,352,.199],[221,301,343,.191],
    [211,299,337,.147],[194,302,334,.127],[188,307,326,.051]],-.172)
  cast([[367,266,297,.096],[348,261,299,.138],[311,263,310,.188],[275,253,306,.169],
    [245,258,301,.193],[231,267,293,.119],[221,264,294,.144],[205,270,291,.104],
    [200,277,285,.051]],-.129)
  cast([[250,345,358,.05],[231,346,365,.061],[196,354,370,.073],[163,362,371,.041],
    [146,359,376,.084],[139,362,373,.057]],-.471)
  // The lower figures on the stone outcrop are further forward.
  cast([[463,142,326,.289],[448,146,336,.322],[427,186,327,.334],[400,185,317,.326],
    [388,205,318,.3],[372,217,275,.224],[361,228,256,.106],[357,238,253,.059]],.418)
  cast([[490,337,416,.168],[471,344,400,.146],[434,328,409,.23],[415,333,411,.235],
    [390,346,398,.164],[374,362,391,.073]],.48)
  cast([[539,183,228,.083],[523,176,227,.182],[504,135,237,.193],[476,89,217,.235],
    [463,93,176,.178],[450,124,145,.084]],.997)
  cast([[501,62,125,.115],[465,88,167,.183],[442,122,189,.204],[417,128,181,.161],
    [402,132,165,.142],[399,141,155,.068]],.508)
  for(let i=0;i<47;i++){
    const a=i*2.397,l=Math.sqrt((i+.2)/47)
    const h=1.17*(1-l*l)+.31,x=1.897*l*cos(a),z=1.26*l*sin(a)
    const g=new T.DodecahedronGeometry(.496,0),pos=g.attributes.position,uv=g.attributes.uv
    for(let k=0;k<pos.count;k++){
      const X=pos.getX(k),Y=pos.getY(k),Z=pos.getZ(k)
      const jitter=1+.09*sin((X*11+Z*7)*13+i*21)
      pos.setXYZ(k,X*1.168*jitter,Y*(.81+.19*cos(i))*jitter,Z*.912*jitter)
      uv.setXY(k,(347+X*62+Z*21)/500,1-(523-Y*65+Z*23)/750)
    }
    g.computeVertexNormals()
    f.solid(x,y+.731+h,z-.021,g,'is-xerri')
  }
}

function memorial(w,front,y){
  const f=front([587.36,-245.36],[588.337,-245.148])
  for(let i=0;i<4;i++){
    const x=3.034-i*.237,d=2.411-i*.236,b=.444-i*.038
    const points=[[-x+b,-d],[x-b,-d],[x,-d+b],[x,d-b],[x-b,d],[-x+b,d],[-x,d-b],[-x,-d+b]]
    const pl=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)))
    const g=new T.ExtrudeGeometry(pl,{depth:.183,bevelThickness:.012,bevelSize:.015,bevelSegments:1})
    f.solid(0,y+i*.192,0,g.rotateX(-pi/2),trim)
  }
  surface(f,['is-xerri',500,750,[34,539,188,571,188,606,33,564]],0,y+.581,1.709,2.11,.177)
  surface(f,['is-bed',500,333,[289,261,339,264,339,283,289,278]],0,y+.003,2.43,5.07,.168)
  group(f,y)
}

function garden(w,front){
  const y=-12.202
  const soil=new T.CylinderGeometry(1,1,.995,68).scale(rx,.956,rz)
  w.mesh(soil,0x54452c,p[0],y-.474,p[1])
  let seed=84241
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const stem=sprigs(w,rand),{tree,palm}=streetTrees(w,y,stem,rand)
  for(let j=0;j<72;j++){
    const a=tau*j/72,t=tau/72
    const u=rim(a),v=rim(a+t)
    w.wall(...u,...v,y-.678,.612,.322,ashlar)
    w.wall(...u,...v,y-.107,.143,.431,trim)
    w.fence(...u,...v,.411)
    for(const h of [.187,.873])w.wall(...u,...v,y+h,.028,.036,iron)
    for(let i=0;i<4;i++){
      const [x,z]=rim(a+t*i/4),main=i===0&&j%3===0,r=main?.022:.013
      w.cyl(x,y+.538,z,r,r,1.056,iron,6)
      w.cyl(x,y+1.109,z,.003,r*1.896,.117,iron,6)
      if(main)w.cyl(x,y+.977,z,.04,.036,.058,iron,7)
    }
    for(let k=0;k<7;k++){
      const hedge=cos(a)<-.55&&k>=4||sin(a)<-.58&&k>=3
      const [x,z]=rim(a+t*rand(),-.467-rand()*(hedge?1.132:1.636))
      const h=hedge?1.236:.482+.286*rand()
      stem(x,y+h*.448,z,hedge?1.921:1.17,h*1.326,hedge?1:k%3?2:0,tau*rand(),rand()*.37,.2*sin(j))
    }
  }
  // Fill the enclosed garden for map picking as well as for free walking.
  for(let i=-15;i<=15;i++){
    const z=i*.51
    w.block(p[0],p[1]+z,2*rx*Math.sqrt(1-((Math.abs(z)+.235)/rz)**2),.52)
  }
  tree(582.521,-247.325,6.517,3.382)
  tree(583.043,-241.745,7.163,2.719)
  palm(585.431,-246.147,9.042,3.771)
  memorial(w,front,y)
}

// The raised doors on the downhill side of the square share a terrace.
// Its two flights break the balustrade in the VAL 682 elevation.
function rail(f,x,y,d,b){
  const n=Math.round(b/.312)
  for(let i=0;i<n;i++){
    const u=x-b/2+(i+.5)*b/n
    for(const [h,r1,r2,k] of [[.181,.093,.103,.141],[.341,.109,.059,.19],[.481,.053,.109,.119],
      [.624,.069,.054,.168],[.758,.108,.069,.099]])f.column(u,y+h,d,r1,r2,k,ashlar,8)
  }
  for(const h of [.064,.859,.951])f.box(x,y+h,d,b,h===.859?.103:.127,h===.951?.362:.293,trim)
}
function flight(w,f,u,deck,d,b){
  const [x,z]=f.at(u,d+2.535),diff=deck-w.ground(x,z),n=Math.ceil(diff/.165)
  for(let i=0;i<n;i++){
    const h=diff*(n-i)/n
    f.box(u,deck-diff+h*.5-.098,d+(i+.5)*2.535/n,b,h+.194,2.535/n+.007,ashlar)
    f.box(u,deck-diff+h-.027,d+(i+.5)*2.535/n,b+.068,.056,2.535/n+.044,trim)
    for(const s of sides)f.column(u+s*(b-.194)/2,deck-diff+h+.36,d+(i+.5)*2.535/n,.064,.093,.821,ashlar)
  }
  for(const s of sides){
    const a=u+s*(b-.194)/2
    for(const v of [0,2.535])f.box(a,deck+.42-(v?diff:0),d+v,.329,1.19,.316,trim)
    f.box(a,deck+.893-diff*.5,d+1.271,.327,.176,Math.hypot(2.535,diff),trim,0,Math.atan2(diff,2.535))
  }
  w.block(...f.at(u,d+1.294),b+.139,2.82,f.yaw)
}
export function squareHouses(w,f,id,edge){
  if(id!==730429490||![1,2].includes(edge))return false
  const blue=0x617681,green=0x2e5045,deck=-11.152,L=f.L,white=0xd8d8d0
  if(edge===2){
    // Only the upper storey faces the square. Successive basement
    // openings follow the exposed wall down Triq l-Arċisqof.
    for(const u of [3.58,6.77,10.56,14.913,18.44]){
      sash(w,f,u,-7.142,green,false,1.031,2.234)
      if(u>8)sash(w,f,u,-10.556,green,false,.793,1.481)
      if(u>13)sash(w,f,u,-13.933,blue,false,.729,1.152)
    }
    for(const h of [-2.39,-3.363,-3.617])f.box(L/2,h,.069,L,.2,.318,trim)
    return true
  }
  const d=1.981
  f.box(L/2,deck-2,d/2,L,4,d,ashlar)
  f.box(L/2,deck-.098,d/2,L+.14,.196,d+.192,trim)
  w.block(...f.at(L/2,d/2),L,d+.263,f.yaw)
  for(const [a,b] of [[0,3.094],[5.414,16.142],[18.479,L]])rail(f,(a+b)/2,deck,d,b-a)
  for(const u of [4.254,17.311])flight(w,f,u,deck,d,2.213)
  for(const [a,b,H] of [[0,13.7,7.91],[13.7,L,8.55]]){
    for(const [v,t,c] of [[0,.291,.308],[-.214,.153,.197],[-.37,.128,.137],[.411,.501,.057]])
      f.box((a+b)/2,deck+H+v,.064,b-a,t,c*2,trim)
    for(const s of [a+.133,b-.187])f.box(s,deck+H/2,.05,.319,H,.149,ashlar)
  }
  for(const u of [2.237,6.978,10.327,22.174]){
    const classic=u>19,m=classic||u<4?0x282d2f:blue,b=classic?1.818:1.191
    f.box(u,deck+1.542,.086,b+.343,3.12,.119,trim)
    f.box(u,deck+1.377,.166,b,2.749,.074,iron)
    for(const s of sides){
      const x=u+s*b/4
      f.box(x,deck+1.146,.201,b/2-.021,2.271,.052,m)
      for(const v of [.635,1.673])frame(f,x,deck+v,.245,b/2-.157,.789,.041,m)
      f.ball(u+s*.106,deck+1.038,.281,.047,.046,.062,brass)
    }
    if(!classic&&u>4){
      f.ball(u,deck+2.39,.189,.601,.637,.055,m,16)
      f.ball(u,deck+3.178,.158,.408,.401,.072,iron,18)
      for(let i=0;i<4;i++)f.box(u,deck+3.178,.236,.753,.031,.042,blue,i*pi/4)
    }else{
      for(let i=-3;i<=3;i++)f.box(u+i*.152,deck+2.493,.262,.04,.396,.031,brass)
      lintel(f,u,deck+3.046,b+.61)
    }
  }
  for(const [u,m] of [[5.315,white],[8.678,white],[12.148,white],[15.794,green]]){
    sash(w,f,u,deck+.416,m,false,1.11,2.121)
    for(let i=-3;i<=3;i++)f.box(u+i*.151,deck+1.486,.261,.026,2.119,.028,m)
  }
  for(const [u,m] of [[3.812,white],[8.669,white],[12.143,white],[15.775,green],[22.347,green]])
    sash(w,f,u,deck+4.629,m,false,1.186,2.24)
  for(const [u,b,n] of [[6.58,3.11,4],[10.356,2.096,3],[19.059,3.877,4]]){
    gallery(w,f,u,deck+3.999,b,2.755,u>15?green:blue,n,u>15?.909:1.042)
    if(u>15)for(let j=0;j<=27;j++)f.box(u+(j-13.5)*.153,deck+6.781,.538,.103,.083,1.313,green,0,.073)
  }
  f.box(13.352,deck+3.308,.232,.111,6.616,.115,0x87523b)
  f.box(20.68,deck+.922,.121,.826,.451,.138,0x522f2a)
  for(let j=0;j<3;j++)f.box(20.68,deck+.813+.089*j,.195,.517,.026,.012,brass)
  return true
}

function streetFurniture(w,front){
  const x=595.81,z=-253.87,y=w.ground(x,z)
  for(const [h,r,t,m] of [[.117,.281,.332,iron],[.702,.261,.968,post],[1.222,.293,.094,post],[1.304,.328,.076,post]])
    w.cyl(x,y+h,z,r,r,t,m,22)
  w.ball(x,y+1.338,z,.317,.098,.317,post,16)
  w.box(x,y+1.052,z+.243,.276,.067,.054,iron)
  w.box(x,y+.862,z+.26,.176,.198,.024,0xe2d8c1)
  w.block(x,z,.618,.619)
  const h=front([572.48,-257.45],[573.478,-257.398]),v=h.grade(0)
  h.box(0,v+.117,0,.978,.291,.97,iron)
  h.box(0,v+1.245,0,.881,2.051,.873,0x343a39)
  const shade=0x851e1e
  for(let k=0;k<4;k++){
    const a=k*pi/2,f=front(h.at(0),h.at(cos(a),sin(a)))
    for(const s of sides)f.box(s*.418,v+1.23,.421,.109,2.122,.113,post)
    for(let i=0;i<=8;i++)f.box(0,v+.334+.194*i,.454,.911,.04,.053,post)
    for(const u of [-.223,.223])f.box(u,v+1.101,.447,.038,1.54,.043,post)
    f.box(0,v+2.104,.438,.82,.374,.096,shade)
    f.box(0,v+2.102,.492,.732,.156,.022,0xffedcf)
    for(let j=-4;j<=4;j++)f.box(j*.071,v+2.106,.507,.036,.087,.01,iron)
    if(k===0)surface(f,['is-west',500,333,[453,215,464,214,463,236,453,238]],0,v+.319,.441,.716,1.547)
  }
  h.box(0,v+2.321,0,1.001,.084,1.002,post)
  h.ball(0,v+2.344,0,.509,.192,.507,post,12)
  w.block(...h.at(0),1.015,1.047,h.yaw)
  for(const [X,Z] of [[571.7,-236.41],[571.36,-252.87]]){
    const Y=w.ground(X,Z)
    for(const [a,r,b,t] of [[.266,.152,.226,.582],[.737,.075,.157,.382],[2.426,.048,.082,3.023],[4.019,.142,.052,.321],[4.583,.033,.313,.219]])
      w.cyl(X,Y+a,Z,r,b,t,iron,12)
    w.cyl(X,Y+4.302,Z,.257,.132,.351,0xe7d9bc,6)
    for(let j=0;j<6;j++)w.cyl(X+.209*cos(j*pi/3),Y+4.313,Z+.209*sin(j*pi/3),.016,.016,.401,iron,5)
    w.block(X,Z,.414,.42)
  }
}

function descent(w,front){
  // Forty-four long treads. Use the midpoint of the local grade for
  // each flagstone so that the walking camera follows a continuous slope.
  const f=front([598.79,-254.99],[596.54,-304.11])
  for(let i=0;i<44;i++){
    // End between the cheeks, before the asphalt carriageway.
    const step=.946,u=1.419+(i+.5)*step
    const breadth=i<29?5.507:4.71
    for(let j=0;j<6;j++){
      const d=(j-2.5)*breadth/6,g=w.ground(...f.at(u,d))
      // The steepest reach falls across the street as well as down it.
      // Limit the exposed downhill lip on each side of the slab.
      const lip=Math.min(g+.015,...sides.map(s=>w.ground(...f.at(u+step*.51,d+s*breadth/12))+.164))
      f.box(u,lip-.198,d,step-.002,.396,breadth/6-.006,'paving')
      f.box(u+step/2-.063,lip-.046,d,.127,.109,breadth/6-.007,ashlar)
    }
  }
  const wall=front([595.578,-260.663],[594.183,-281.94])
  for(let j=0;j<7;j++){
    const u=1.533+j*3.034
    surface(wall,['is-steps',500,333,[13,128,102,144,102,218,13,241]],u,wall.grade(u)-.677,.099,3.037,3.986)
  }
}

export function independenceSquare(w,front){
  garden(w,front)
  streetFurniture(w,front)
  descent(w,front)
  marsamxettLanding(w,front)
}
