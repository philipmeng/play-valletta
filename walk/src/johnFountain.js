import * as T from 'three'
import {surface,glass} from './storefront.js'
import {telephoneBox} from './kingsOwn.js'
import {newsstandCentre} from './centreMap.js'

const {PI:pi,sin,cos,sqrt}=Math
const pine=0x143c31,edge=0x285443,black=0x192323,red=0xba241d,leaf=0x225748
const stone='stone',pale='light'
const bronze=0x8c7644
const dome=q=>['jsq-kiosk',1280,854,q]
const relief=q=>['jsq-lion',500,739,q]

// A local frame looking into the front of the stand, or across the square
// at the lion. Depth is positive towards the viewer.
function axes(w,x,z,r){
  const c=cos(r),s=sin(r),at=(u,d)=>[x+c*u+s*d,z-s*u+c*d]
  function solid(u,h,d,g,m){const [a,b]=at(u,d);w.mesh(g,m,a,h,b,r)}
  function box(u,h,d,b,H,D,m,tilt=0,pitch=0){
    const [a,v]=at(u,d);w.box(a,h,v,b,H,D,m,r,tilt,pitch)
  }
  return {at,solid,box}
}

function curve(f,points,r,m){
  const line=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(line,Math.max(8,points.length*2),r,6),m)
}

export function newsstand(w,ring){
  const [x,z]=newsstandCentre,y=w.ground(x,z)
  for(const [k,a] of ring.entries())w.fence(...a,...ring[(k+1)%8],.12)
  const octagon=(h,r,H,m,top=r)=>w.mesh(new T.CylinderGeometry(top,r,H,8),m,x,y+h,z,pi/8-.081)
  octagon(.091,1.48,.236,black)
  octagon(.633,1.36,1.076,pine)
  octagon(1.794,1.302,1.448,black)
  for(const [h,r]of [[.235,1.436],[.772,1.391],[.861,1.392],[1.132,1.396],[2.598,1.414],[2.677,1.492]])
    octagon(h,r,.076,edge)
  const g=new T.SphereGeometry(1,40,12,0,2*pi,0,pi/2).scale(1.301,.948,1.301)
  w.mesh(g,0x226053,x,y+2.714,z)
  for(let k=0;k<8;k++){
    const r=pi+k*pi/4-.081,f=axes(w,x,z,r)
    const bar=(u,h,d,b,H,D,m,a=0,t=0)=>f.box(u,y+h,d,b,H,D,m,a,t)
    const rib=Array.from({length:11},(_,i)=>{
      const a=pi*i/20,R=1.314*sin(a)
      return [R*sin(pi/8),y+2.72+.951*cos(a),R*cos(pi/8)]
    })
    curve(f,rib,.022,edge)
    for(const side of [-1,1]){
      bar(side*.468,1.76,1.206,.065,1.613,.091,edge)
      bar(side*.452,.52,1.261,.037,.508,.045,edge)
      for(const h of [1.14,2.41,2.529])bar(side*.47,h,1.218,.124,.054,.151,edge)
    }
    for(const h of [.314,.703])bar(0,h,1.264,.897,.037,.045,edge)
    if(k!==0){
      const paper=k%3===1?[982,446,1010,447,1017,527,985,526]:[1015,448,1038,444,1043,519,1020,523]
      surface(f,dome(paper),0,y+1.175,1.212,.889,1.316)
      glass(w,f,0,y+1.168,1.226,.893,1.337)
      for(const h of [1.571,1.984,2.339])bar(0,h,1.237,.892,.03,.038,pine)
    }else{
      bar(0,.946,1.378,1.046,.095,.369,edge)
      bar(0,1.776,1.214,.836,1.392,.031,0x121618)
    }
    // The canvas spans the mapped footprint. Corner seams and rolled
    // outer hems follow the dropped edge, leaving space to walk below.
    if(k===0||k===1||k===2||k===7||k===6){
      const awning=new T.PlaneGeometry(1,1,12,7),p=awning.attributes.position
      for(let i=0;i<p.count;i++){
        const s=p.getX(i)*2,t=.5-p.getY(i),d=1.276+1.454*t
        p.setXYZ(i,s*d*Math.tan(pi/8),2.72-.28*t-.079*(1-s*s)*t-.042*sin(pi*t),d)
      }
      awning.computeVertexNormals()
      f.solid(0,y,0,awning,0x235746)
      const lining=awning.clone(),idx=lining.index
      for(let j=0;j<idx.count;j+=3){
        const a=idx.getX(j)
        idx.setX(j,idx.getX(j+1));idx.setX(j+1,a)
      }
      lining.computeVertexNormals()
      f.solid(0,y-.011,0,lining,pine)
      bar(0,2.348,2.723,2.266,.113,.04,pine)
      bar(0,2.285,2.723,2.267,.016,.041,edge)
      curve(f,[[.512,y+2.24,1.239],[.861,y+2.356,2.043],[1.12,y+2.416,2.711]],.018,black)
    }
    if(k<3||k===7){
      for(const h of [.144,.302,.465,.624])bar(0,h,1.692,1.399,.041,.037,edge)
      for(const s of [-1,1])bar(s*.676,.333,1.689,.052,.671,.058,pine)
      w.block(...f.at(0,1.514),1.39,.421,r)
    }
  }
  for(const [h,a,b,H]of [[3.677,.098,.129,.086],[3.79,.041,.074,.261],[4.011,.021,.082,.214]])
    w.cyl(x,y+h,z,a,b,H,pine,16)
  w.ball(x,y+3.866,z,.103,.112,.103,edge,14)
  w.ball(x,y+4.135,z,.034,.055,.034,bronze,10)
}

function letterBox(w,x,z){
  const y=w.ground(x,z),f=axes(w,x,z,-2.37)
  w.block(x,z,.457,.457)
  for(const [v,a,b,h,m]of [[.193,.204,.215,.403,black],[.405,.216,.211,.066,black],
    [.851,.194,.202,.871,red],[1.321,.206,.19,.066,red],[1.384,.24,.201,.062,red],
    [1.448,.253,.247,.076,red],[1.514,.056,.247,.064,red]])w.cyl(x,y+v,z,a,b,h,m,28)
  for(let k=0;k<28;k++){
    const a=k*pi/14
    w.box(x+.251*sin(a),y+1.451,z+.251*cos(a),.023,.038,.021,red,a)
  }
  f.box(0,y+1.228,.198,.286,.122,.06,red)
  f.box(0,y+1.231,.232,.252,.06,.012,black)
  f.box(0,y+1.298,.236,.309,.026,.099,red)
  f.box(0,y+1.017,.206,.152,.234,.023,red)
  surface(f,['jsq-return',960,1439,[525,906,553,911,553,959,526,956]],0,y+.932,.223,.118,.174)
  f.box(.087,y+.782,.195,.054,.061,.046,black)
  f.box(.087,y+.783,.223,.018,.031,.014,bronze)
}
function fittings(w){
  telephoneBox(w,356.999,7.656)
  letterBox(w,355.10,6.12)
  const f=axes(w,357.59,5.91,-pi/2),y=w.ground(357.11,6.433)
  for(const [u,h,b,H,m] of [[.547,.579,.992,1.142,0x176448],[.511,1.913,.818,.844,0xe5dbc9],[.638,2.633,.632,.475,0xe9e2d5]]){
    f.box(u,y+h,.141,b,H,.294,m)
    f.box(u,y+h+H/2,.163,b+.068,.065,.333,m)
    f.box(u+b*.361,y+h,.295,.034,.041,.034,black)
  }
  for(let i=0;i<5;i++)curve(f,[[.271+i*.087,y+1.528,.185],[.252+i*.082,y+1.31,.219],[.333+i*.08,y+1.142,.15]],.014,black)
  w.block(...f.at(.51,.16),1.063,.345,-pi/2)
  const x=356.368,z=6.04,h=w.ground(x,z)
  w.block(x,z,.212,.212)
  w.cyl(x,h+.328,z,.054,.086,.697,black,12)
  w.ball(x,h+.717,z,.079,.084,.079,black,10)
  for(const v of [.086,.156,.644])w.cyl(x,h+v,z,.098,.096,.045,black,12)
}

// Trace the 12 November 2024 exposure in proof pixels. Each station on
// the lion has a separate depth and section. The gaps between its feet,
// the wall behind and the bowl below stay open from either side.
function sculpture(f,y){
  const scale=.00715,U=x=>(x-231)*scale,Y=v=>y+(695-v)*scale
  const add=(g,m='jsq-lion')=>{g.computeVertexNormals();f.solid(0,0,0,g,m)}
  const patch=(nx,ny,point)=>{
    const g=new T.PlaneGeometry(1,1,nx,ny),p=g.attributes.position,uv=g.attributes.uv
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
      const k=j*(nx+1)+i,[x,v,d,a=x,b=v]=point(i/nx,j/ny,i,j)
      p.setXYZ(k,U(x),Y(v),d)
      uv.setXY(k,a/500,1-b/739)
    }
    add(g)
  }
  // Anchor both sides of the gathered curtain under the crown. Behind
  // the freestanding lion continue the folds from the strip above its back.
  patch(54,44,(s,t)=>{
    const a=s*2-1,x=231+99*a,v=43+63*a*a+t*(252-63*a*a)
    const d=.163+.028*cos(v*.236-4.3*a*a)+.128*Math.pow(Math.abs(a),5)
    let b=v
    if(v>175&&Math.abs(a)<.758)b=175-((v-175)%31)
    return [x,v,d,x,b]
  })
  // A cross section is upper and lower silhouette height, forward
  // displacement and radius. Duplicate the final meridian to close the back.
  function volume(stations){
    patch(stations.length-1,24,(_,t,i)=>{
      const [x,top,bottom,z,r]=stations[i],theta=2*pi*t
      return [x,(top+bottom-(bottom-top)*cos(theta))/2,z+r*sin(theta)]
    })
  }
  volume([[164,237,244,.483,.013],[168,223,255,.49,.066],[178,212,254,.49,.084],
    [188,207,246,.49,.093],[198,208,241,.491,.091],[215,208,246,.49,.105],
    [229,206,248,.484,.112],[243,204,247,.487,.108],[257,201,237,.493,.073],[265,207,230,.49,.019]])
  for(const [i,dx]of [0,16].entries()){
    const d=i?.394:.555
    volume([[164+dx,252,268,d,.011],[167+dx,237,272,d,.027],[173+dx,230,273,d,.037],
      [178+dx,227,272,d,.033],[181+dx,236,273,d,.024],[184+dx,259,273,d,.018],[194+dx,266,273,d,.006]])
    const a=dx*1.52
    volume([[229+a,233,239,d,.014],[233+a,223,253,d,.038],[237+a,225,270,d,.045],
      [243+a,229,273,d,.036],[248+a,243,273,d,.033],[251+a,259,273,d,.027],[261+a,265,273,d,.007]])
  }
  volume([[234,210,233,.538,.013],[239,199,247,.542,.091],[244,193,252,.541,.13],
    [253,186,249,.543,.157],[262,182,245,.533,.16],[268,178,238,.542,.153],[274,182,237,.536,.125],
    [281,181,229,.541,.111],[287,186,219,.534,.077],[291,191,219,.531,.045],[297,195,214,.529,.041],[303,202,211,.526,.012]])
  curve(f,[[U(187),Y(210),.473],[U(172),Y(216),.469],[U(165),Y(223),.454],[U(159),Y(222),.44]],.016,pale)
  // The quatrefoil lip and scooped inside of the dry basin are visible
  // on the close approach. Sample only the unoccluded carving.
  const bowl=[[417,.493,.2],[420,.602,.29],[433,.602,.29],[439,.518,.251],[445,.495,.243],
    [456,.513,.267],[460,.559,.275],[470,.562,.27],[481,.528,.241],[489,.461,.212],[496,.354,.167],[499,.1,.06]]
  patch(52,bowl.length-1,(s,t,i,j)=>{
    const [v,r,d]=bowl[j],a=pi*(s-.5),lobe=1+.054*cos(6*a)
    return [231+r*lobe*sin(a)/scale,v,.408+d*lobe*cos(a),232+77*sin(a),v]
  })
  f.solid(0,Y(418),.395,new T.CylinderGeometry(.514,.482,.023,40).scale(1,1,.537),0x8b8069)
  f.solid(0,Y(420),.397,new T.TorusGeometry(.553,.034,7,48).rotateX(pi/2).scale(1,1,.511),pale)
  for(const [v,h,r,b]of [[504,17,.154,.074],[514,9,.091,.063]])
    f.solid(0,Y(v),.424,new T.CylinderGeometry(r,b,scale*h,12),pale)
  surface(f,relief([164,313,296,313,296,415,164,415]),0,Y(415),.458,.957,102*scale,
    (u,v)=>.078*Math.exp(-((u-.5)**2*154+(v-.691)**2*43)))
  f.solid(0,Y(357),.54,new T.CylinderGeometry(.018,.019,.087,10).rotateX(pi/2),0x756643)
}

export function johnFountain(w){
  fittings(w)
  const x=357.624,z=12.809,f=axes(w,x,z,-pi/2+.041),y=w.ground(x,z)
  // Recess the rear of the plinth slightly into each angled wall.
  for(let i=0;i<3;i++){
    const r=1.676-i*.321,b=r*.65,d=1.507-i*.311
    const shape=new T.Shape([[-r,.148],[r,.148],[r,-d*.647],[b,-d],[-b,-d],[-r,-d*.647]].map(([u,v])=>new T.Vector2(u,v)))
    const step=new T.ExtrudeGeometry(shape,{depth:i?.195:.343,bevelSize:.01,bevelThickness:.01,bevelSegments:1})
    f.solid(0,y+(i?i*.193:-.151),0,step.rotateX(-pi/2),i===2?pale:stone)
    if(i===0)for(const s of [-1,1]){
      w.fence(...f.at(s*r,0),...f.at(s*r,d*.647),.116)
      w.fence(...f.at(s*r,d*.647),...f.at(s*b,d),.116)
    }
  }
  for(const [h,b,H,d,m]of [[.68,1.816,.201,.601,pale],[.812,1.674,.094,.558,stone],
    [1.311,1.552,1.005,.407,pale],[1.923,1.586,.137,.481,stone],
    [2.364,1.166,.788,.402,stone],[2.828,1.371,.082,.667,stone],
    [2.897,1.432,.067,.719,pale],[2.965,1.118,.113,.683,stone],[3.676,1.406,1.598,.117,stone]]){
    f.box(0,y+h,d*.5-.057,b,H,d+.112,m)
  }
  for(const s of [-1,1]){
    f.box(s*.552,y+2.368,.328,.086,.784,.332,pale)
    f.box(s*.626,y+2.057,.291,.207,.216,.357,stone)
    curve(f,[[s*.663,y+1.964,.428],[s*.7,y+2.122,.411],[s*.623,y+2.305,.393],[s*.594,y+2.796,.403]],.046,pale)
  }
  sculpture(f,y)
  w.fence(...f.at(-1.091,1.507),...f.at(1.091,1.507),.116)
  w.block(...f.at(0,.64),2.573,1.254,-pi/2+.041)
}
