import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'

// The three continuous upper rooms and the shorter one below them have a
// common datum on both streets. Only the thresholds follow North Street's fall.
// VAL 873 and 1529, April 2018. See planning/green-corner.md.
const stone='stone',cream='light',aged='dark',iron=0x393934,bronze=0x805234
const wood=[0x145541,0x386255,0x91aa49,0x61988e,0x726f5d]
const trim=[0x367963,0x638777,0xaabc63,0x83afa5,0x968f7c]
const shadow=[0x0e322a,0x1e3a32,0x53652f,0x2b5e55,0x403f39]
const levels=[-22.90,-19.28,-15.71,-12.24,-8.94,-5.65]
const d=[1.026,1.085,1.015,1.024,1.003],length=18.2,sideLength=20.45
const both=[-1,1]
const sample=q=>q.map((v,i)=>v*(i%2?.75:.5))
const panes=[
  sample([1668,303,1702,266,1701,358,1669,393]),
  sample([1791,218,1821,218,1821,314,1791,315]),
  sample([1843,224,1870,224,1870,309,1843,308])
]
const apron=sample([1782,378,1877,381,1876,494,1783,490])
const tint=[[.26,.79,.69],[.58,1.22,1.04],[2.22,3.17,.89],[1.13,2.18,2.02],[1.46,1.4,1.42]]
const shape=new T.Shape()
shape.moveTo(.016,0);shape.lineTo(1,0);shape.lineTo(1,-.185);shape.lineTo(.801,-.245)
shape.bezierCurveTo(.68,-.27,.66,-.596,.333,-.679)
shape.lineTo(.016,-.679);shape.closePath()
const brace=new T.ExtrudeGeometry(shape,{depth:.247,bevelEnabled:false,curveSegments:3})
  .rotateY(-Math.PI/2).translate(.1235,0,0)

// A free-standing photographic plane at an arbitrary bevel, with the same
// axes as city.front. The outer layer is continuous across the obtuse join.
function frame(w,a,b){
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L
  const at=(u,v=0)=>[a[0]+u*tx-v*tz,a[1]+u*tz+v*tx]
  const yaw=-Math.atan2(tz,tx)
  return {L,at,grade:u=>w.ground(...at(u)),box(u,y,v,b,h,t,m,s=0,p=0){
    const [x,z]=at(u,v);w.box(x,y,z,b,h,t,m,yaw,s,p)
  },solid(u,y,v,g,m){const [x,z]=at(u,v);w.mesh(g,m,x,y,z,yaw)}}
}
function volume(w,points,y,h,m){
  const [x,z]=points[0]
  const path=new T.Shape(points.map(([a,b])=>new T.Vector2(a-x,z-b)))
  const geo=new T.ExtrudeGeometry(path,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2)
  w.mesh(geo,m,x,y,z)
}
function cord(f,p,r=.013,m=iron,n=12){
  const curve=new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a)))
  f.solid(0,0,0,new T.TubeGeometry(curve,n,r,4,false),m)
}

// A thin corrugated sheet with actual rolled edges against the sky.
function hood(f,y,lip){
  const n=Math.ceil(f.L/.154)*5
  const g=new T.PlaneGeometry(f.L,1,n,1),p=g.attributes.position
  for(let j=0;j<p.count;j++){
    const v=p.getY(j)+.5
    p.setXYZ(j,p.getX(j)+f.L/2,.057*v+.022*Math.cos(j%(n+1)*Math.PI*.4),lip-(lip+.12)*v)
  }
  g.computeVertexNormals()
  f.solid(0,y,0,g,'dark')
}
function face(w,f,k,n,opens=[],hang=[],cheek=false){
  const {L,box}=f,mid=L/2,y=levels[k],h=levels[k+1]-y-.33
  const c=wood[k],a=trim[k],b=shadow[k],base=h*.335,head=h*.794
  const pitch=L/n,map=sheet(w,f)
  for(const [at,v,t,m] of [[.047,.086,.064,c],[base-.073,.042,.084,b],[base,.09,.11,c],
    [head,.05,.064,a],[h-.075,.095,.098,b],[h-.023,.056,.15,c]]){
    box(mid,y+at,t*.4,L+.028,v,t,m)
  }
  const num=Math.max(1,Math.ceil(n/2)),s=L/num
  for(let i=0;i<num;i++){
    const x=(i+.5)*s
    map('nc-laundry',apron,x,y+.091,.009,s-.068,base-.179,{gain:tint[k],mirror:i%2===0,sx:2,sy:2})
    box(x,y+base*.5,.019,s-.187,base-.309,.034,b)
    box(x,y+base*.5,.038,s-.228,base-.383,.045,c)
    box(x,y+base*.5,.063,s-.31,base-.485,.014,i%4===3?a:c)
    if(k!==2||n<5){
      box(x,y+.253,.078,s-.321,.045,.045,b)
      box(x,y+base-.244,.078,s-.321,.038,.047,a)
    }
    box(x-s/2+.028,y+base*.5,.034,.075,base-.063,.078,a)
  }
  for(let i=0;i<=n;i++){
    const x=i*pitch,opened=opens.includes(i)
    box(x,y+(base+h)/2,.037,i&&i<n?.061:.095,h-base,.084,i%5===3?c:a)
    if(i===n)break
    const u=x+pitch*.5,wid=pitch-.059,v=head-base-.062
    map('nc-laundry',panes[1],u,y+head+.021,.011,wid,h-head-.115,{gain:[.55,.744,1.05],sx:1,sy:1})
    if(!opened){
      const g=[.81,1.19,.76,.63,1.06,.944][(i+2*k)%6]
      map('nc-laundry',panes[i%7===1?2:i%2],u,y+base+.037,.013,wid,v,
        {gain:[g*.639,g*.817,g*1.154],mirror:i%3===0,sx:2,sy:2})
    }else{
      const tilt=k===1?.422:.683,depth=Math.sin(tilt)*v,rise=Math.cos(tilt)*v
      box(u,y+(head+base)/2,.017,wid,v,.019,0x191d1c)
      for(const j of both)box(u+j*(wid/2-.021),y+head-rise/2,.073+depth/2,.036,v,.037,a,0,-tilt)
      box(u,y+head-rise/2,.073+depth/2,wid-.063,v,.024,'glass',0,-tilt)
      box(u,y+head-rise,.073+depth,wid,.044,.055,a)
    }
    if(hang.includes(i)){
      // Rust-coloured cloths folded out over the sill.
      const g=new T.PlaneGeometry(wid*.87,1.24,8,3),p=g.attributes.position
      for(let j=0;j<p.count;j++)p.setZ(j,.031*Math.cos(1.88*(j%9))-.023*p.getY(j))
      g.computeVertexNormals();f.solid(u,y+base-.52,.166,g,i%2?0x89513d:0x714232)
      box(u,y+base+.053,.13,wid*.9,.066,.136,0xaa7855)
    }
  }
  glass(w,f,mid,y+base+.045,.031,L-.076,h-base-.16)
  if(!cheek)hood(f,y+h+.059,k===4?.347:.219)
}

function wrap(w,main,side,k){
  const y=levels[k],h=levels[k+1]-y-.33,m=k===1,run=m?3.68:length-.257,back=m?3.44:sideLength-.382
  const cut=m?-.201:-.642,v=d[k]
  // The grey-green second-floor projection has two short diagonal lights.
  // The longer galleries above it have one. Their mouldings follow that cut.
  const path=e=>[side.at(side.L-back,.007),side.at(side.L-back,v+e),
    side.at(side.L-cut+e*.441,v+e),main.at(cut-e*.441,v+e),
    main.at(run,v+e),main.at(run,.007),main.at(0,-.04)]
  const p=path(0)
  volume(w,p,y,h,wood[k])
  for(const [v,b,t,c] of [[-.252,.134,.04,stone],[-.118,.049,.079,aged],[-.069,.067,.113,cream],[h+.025,.058,.137,shadow[k]]]){
    volume(w,path(t),y+v,b,c)
  }
  const n=[0,5,30,25,25][k]
  face(w,frame(w,p[1],p[2]),k,m?5:n+4,
    [[],[],[5,9,10,11,19,22],[6,11,12,13,14,16,17,22,23],[2,8,19,24]][k],k===3?[22]:[])
  face(w,frame(w,p[2],p[3]),k,m?2:1)
  face(w,frame(w,p[3],p[4]),k,n,
    [[],[],[8,9,15],[3,4,8,9,14],[7,8,9,15,16]][k],k===3?[8,14]:[])
  for(const j of [0,4])face(w,frame(w,p[j],p[j+1]),k,1,[],[],true)
  if(k<=2){
    for(const a of [main,side]){
      const far=a===main?run:back,first=m?.438:4.018
      const count=m?3:Math.round((far-first)/1.506)+1
      for(let i=0;i<count;i++){
        const u=first+i*(far-.182-first)/(count-1)
        a.solid(a===main?u:a.L-u,y-.236,.012,brace.clone().scale(1,m?1:.784,v),stone)
      }
    }
    if(m){
      const bevel=frame(w,p[2],p[3])
      bevel.solid(bevel.L/2,y-.236,-1.37,brace.clone().scale(1,1.06,1.36),stone)
    }
  }
}
function room(w,f,k,x,width,n,opens=[]){
  const y=levels[k],v=d[k],h=levels[k+1]-y-.33,a=x-width/2,b=x+width/2
  f.box(x,y+h/2,v/2,width,h,v,wood[k])
  for(const [at,height,t,m] of [[-.181,.176,.095,stone],[-.061,.078,.15,cream],[h,.067,.164,shadow[k]]]){
    f.box(x,y+at,v/2,width+t,height,v+t,m)
  }
  face(w,frame(w,f.at(a,v),f.at(b,v)),k,n,opens)
  for(const i of both){
    const u=i<0?a:b
    face(w,frame(w,f.at(u,i<0?0:v),f.at(u,i<0?v:0)),k,1,[],[],true)
  }
  const count=n>4?4:2
  for(let i=0;i<count;i++)f.solid(a+.246+i*(width-.492)/(count-1),y-.266,.014,brace,stone)
}
function opening(f,x,y,b,h,door=false,shutters=false){
  const {box}=f
  box(x,y+h/2,.044,b+.314,h+.281,.076,stone)
  box(x,y+h/2,.098,b+.074,h+.098,.074,0x443c30)
  box(x,y+h/2,.135,b,h,.027,0x1b2323)
  const colour=door?0x3e574a:0x777672
  for(const s of both){
    const u=x+b*s*.245
    if(door){
      box(u,y+h*.458,.161,b*.478,h*.913,.049,colour)
      for(const [v,t] of [[.223,.308],[.643,.412]]){
        box(u,y+h*v,.201,b*.378,h*t,.041,0x243632)
        box(u,y+h*v,.224,b*.327,h*t-.094,.017,colour)
      }
      f.ball(x+s*.089,y+1.049,.247,.038,.043,.055,0xa08a60,5)
    }else if(shutters){
      for(let j=0;j<20;j++)box(u,y+h*(j+.5)/20,.162,b*.445,h*.039,.027,0x484941,0,-.268)
    }
    box(x+s*b*.47,y+h/2,.168,.062,h,.053,colour)
  }
  box(x,y+h*.5,.173,.066,h,.054,colour)
  box(x,y+h*.831,.174,b,.059,.058,colour)
  box(x,y-.064,.121,b+.318,.124,.288,cream)
  if(door){
    const ring=new T.Shape(),r=b/2
    ring.moveTo(-r-.143,0);ring.absellipse(0,0,r+.143,.541,Math.PI,0,true)
    ring.lineTo(r,0);ring.absellipse(0,0,r,.406,0,Math.PI,false);ring.closePath()
    f.solid(x,y+h,.068,new T.ExtrudeGeometry(ring,{depth:.143,bevelEnabled:false,curveSegments:7}),cream)
    f.solid(x,y+h,.137,new T.CircleGeometry(r,16,0,Math.PI).scale(1,.405/r,1),0x222929)
    for(let j=1;j<8;j++){
      const a=j*Math.PI/8,dx=r*Math.cos(a),dy=.409*Math.sin(a)
      box(x+dx/2,y+h+dy/2,.179,.017,Math.hypot(dx,dy),.026,iron,-Math.atan2(dx,dy))
    }
  }
}
function juliet(f,x,y){
  f.column(x,y-.303,.103,.608,.284,.426,stone,16)
  f.column(x,y-.086,.103,.691,.628,.151,cream,16)
  for(const h of [.045,.184,.887,.987]){
    f.solid(x,y+h,.123,new T.TorusGeometry(.643,h===.987?.031:.016,4,22,Math.PI).rotateX(Math.PI/2),bronze)
  }
  for(let i=0;i<=12;i++){
    const a=Math.PI*i/12,u=x+.645*Math.cos(a),v=.123+.645*Math.sin(a)
    f.box(u,y+.513,v,.02,.98,.022,bronze)
    if(i===12)break
    for(const k of [.123,.439,.602,.809]){
      const t=a+Math.PI/24
      f.solid(x+.639*Math.cos(t),y+k,.123+.639*Math.sin(t),
        new T.TorusGeometry(.069,.011,3,8).rotateY(Math.PI/2-t),bronze)
    }
  }
}
function lamp(f){
  // The cable crosses the field of VAL 1529 in front of the lime paint.
  const x=-2.02,y=-17.831,z=3.303
  cord(f,[[-8.782,y-.853,-4.188],[x,y,z],[4.136,y+1.647,11.911]],.016,iron,18)
  for(const [h,top,base,v,m] of [[-.067,.048,.119,.136,iron],[-.208,.122,.422,.156,iron],
    [-.303,.422,.434,.048,0x615d51],[-.34,.38,.346,.03,0xe0d5bb],[-.374,.121,.094,.089,0x6a5940]]){
    f.column(x,y+h,z,top,base,v,m,18)
  }
  f.ball(x,y-.427,z,.069,.101,.069,0xd4c8a6)
  f.solid(x,y-.333,z,new T.TorusGeometry(.31,.023,5,22).rotateX(Math.PI/2),0x9a8c76)
  for(const s of both)cord(f,[[x+s*.324,y-.302,z],[x+s*.211,y-.399,z],
    [x+s*.126,y-.467,z],[x,y-.489,z]],.009,iron,6)
}

function stonework(f,x,y,span){
  for(const [h,b,a,m] of [[0,.141,.024,aged],[.14,.105,.092,stone],[.229,.092,.132,cream]]){
    f.box(x,y+h,.081,span+a,b,.19+a,m)
  }
}
function republic(w,f){
  const a=levels[0],b=levels[1]
  for(const [x,z,width] of [[2.079,.674,1.07],[5.731,.738,1.18],[9.515,0,1.519],
    [12.463,.822,1.035],[15.671,0,1.396],[17.47,.825,.774]]){
    const y=f.grade(x)
    opening(f,x,y+z+.065,width,z?1.89:2.444,!z,!!z&&x<7)
  }
  opening(f,2.127,a+.065,1.159,2.482)
  juliet(f,2.127,a)
  room(w,f,0,6.04,5.235,7,[5,6])
  opening(f,10.049,a+.386,1.055,2.083)
  opening(f,14.458,a+.279,1.143,2.002)
  room(w,f,0,16.63,2.329,3,[0])
  opening(f,5.401,b+.408,1.082,2.121)
  room(w,f,1,9.699,4.785,6,[1,4])
  opening(f,13.906,b+.432,1.125,2.081)
  room(w,f,1,16.667,2.046,3)
  // The broad pilaster between the two lower sets is interrupted by two caps.
  f.box(12.908,(a+b)/2,.087,.873,b-a+4.65,.188,stone)
  for(const y of [a-.855,a+1.261])stonework(f,12.908,y,.986)
  for(const x of [8.31,13.102]){
    f.column(x,(b+f.grade(x))/2,.252,.041,.041,b-f.grade(x),0x837151,7)
    for(const y of [a-2.3,a+.331,a+1.68])f.box(x,y,.164,.121,.044,.258,iron)
  }
  cord(f,[[.074,a+.019,.233],[4.583,a-.23,.158],[8.6,a-.452,.176],
    [11.961,a-.707,.232],[14.426,a-.69,.225],[18.178,a-.868,.135]],.022,iron,28)
  cord(f,[[8.3,a-.453,.218],[9.866,a-.794,.199],[11.55,a-1.212,.192],[12.737,a-.694,.221]],.012)
  cord(f,[[3.61,b-.321,.211],[4.81,b-.519,.188],[5.157,b-.433,.166],[8.44,b-.991,.225]],.011)
}
function north(w,f,bays,roof){
  const x=u=>f.L-u,a=levels[0],b=levels[1]
  // Join the lower North Street houses below the DSM roof break. The two masses
  // touch within the party wall, without a full-height duplicate face.
  const end=f.L-sideLength,base=bays[3].centre+bays[3].width/2
  const low=Math.min(roof-.24,f.grade(end)-1.55),cap=bays[3].roof
  f.box((base+end)/2,(cap+low)/2,-2.493,end-base+.022,cap-low,5.014,stone)
  for(const [u,h] of [[3.935,.993],[6.928,0],[9.53,.696],[12.29,0],[15.477,.835],[18.075,0]]){
    const t=x(u),y=f.grade(t)
    opening(f,t,y+h+.057,h?1.063:1.411,h?1.832:2.562,!h,h>.811)
    if(!h){
      f.box(t,y+3.252,.536,1.981,.062,1.171,0x796e5b,0,.125)
      for(let i=0;i<14;i++)f.box(t+(i-6.5)*.139,y+3.275,.536,.039,.044,1.196,0x968974,0,.125)
    }
  }
  for(const u of [16.643]){
    const t=x(u)
    if(a-2.74<f.grade(t)+3.38)continue
    f.box(t,a-1.571,.026,1.98,2.757,.093,stone)
    opening(f,t,a-2.673,1.175,2.23)
    f.box(t,a-2.739,.311,1.422,.146,.464,cream)
    for(let i=0;i<9;i++)f.box(t+(i-4)*.139,a-2.426,.465,.023,.57,.025,iron)
    f.box(t,a-2.152,.462,1.222,.041,.05,iron)
  }
  opening(f,x(4.4),a+.564,1.094,1.982,false,true)
  opening(f,x(10.193),a+.334,1.033,2.048)
  opening(f,x(18.049),a+.444,1.095,2.074)
  for(const [u,width] of [[7.33,2.53],[14.496,3.415]]){
    room(w,f,1,x(u),width,u<9?3:5,[1])
    for(const s of both){
      const t=x(u)+s*(width/2-.244)
      f.box(t,b-1.398,.187,.32,2.401,.424,stone)
      f.box(t,b-.776,.499,.433,.266,.991,cream)
      f.box(t,b-1.073,.465,.42,.846,.426,stone,0,-.694)
    }
  }
  for(const [u,y] of [[4.838,a+.413],[8.328,a+.144]]){
    const t=x(u)
    f.box(t,y,.31,.847,.57,.438,0xb5ad95)
    f.solid(t-.097,y,.541,new T.CircleGeometry(.211,10),iron)
    for(let i=-4;i<=4;i++)f.box(t-.097+i*.048,y,.553,.014,.403,.028,0xcac3ae)
    for(const s of both)f.box(t+s*.321,y-.317,.278,.036,.053,.595,iron)
    cord(f,[[t+.386,y,.327],[t+.572,y-.051,.292],[t+.672,y+.327,.14],[t+.643,y+2.103,.138]],.023,0x9b937d)
  }
  for(const [u,h] of [[14.37,b+.943],[17.12,a-.18]]){
    const t=x(u)
    for(const s of both)f.box(t+s*1.279,h,.809,.028,.034,1.62,iron)
    cord(f,[[t-1.28,h,1.585],[t,h-.114,1.584],[t+1.28,h,1.585]],.011)
    for(let i=0;i<7;i++){
      const g=new T.PlaneGeometry(.339,.56+i%3*.213,7,4),p=g.attributes.position
      for(let j=0;j<p.count;j++)p.setZ(j,.033*Math.sin((j%8)*1.831)+.043*p.getY(j))
      g.computeVertexNormals()
      f.solid(t+(i-3)*.353,h-.28-.1065*(i%3)-.012*(9-(i-3)**2),1.62,g,
        [0x232728,0x36252e,0x202127,0x74706b,0x131d2c,0x6b3d3f,0x212526][i])
    }
  }
  f.box(x(10.4),a-.341,.052,19.754,.147,.155,stone)
  cord(f,[[x(.15),b-2.11,.191],[x(3.298),b-2.243,.216],[x(4.13),b-1.93,.19],[x(11.983),a-.481,.183],
    [x(15.187),a-.741,.181],[x(20.36),a-.842,.205]],.019,iron,33)
}

// The shared lot retains its collision perimeter and low common core.
// Both sides of each continuous gallery are built once, from the main edge.
export function greenCorner(w,f,edge,bays,roof){
  if(edge===5){north(w,f,bays,roof);return}
  if(edge!==0)return
  const side=frame(w,[912.2,-47.14],f.at(0))
  const corner=f.at(0),p=f.at(length),q=side.at(side.L-sideLength)
  const low=Math.min(roof-.37,side.grade(side.L-sideLength)-2.11)
  // A single shell preserves the slightly non-orthogonal OSM corner.
  volume(w,[corner,p,[q[0]+p[0]-corner[0],q[1]+p[1]-corner[1]],q],low,levels[5]-low,stone)
  // Narrow relief ahead of the existing lot walls prevents coplanar faces.
  for(const [face,end,start] of [[f,length,0],[side,sideLength,side.L-sideLength]]){
    const t=start+end/2,top=levels[3]
    const plaster=w.mats.stone.clone()
    plaster.vertexColors=true
    plaster.name='188 Republic · worn masonry'
    const cover=new T.PlaneGeometry(end,top-low,45,41)
    const p=cover.attributes.position,colours=[]
    for(let j=0;j<p.count;j++){
      const u=face===f?p.getX(j)+end/2:end/2-p.getX(j),v=p.getY(j)+(top+low)/2
      const fleck=.057*Math.sin(81*j)+.044*Math.cos(38.83*j)
      const weather=.73+.153*Math.cos(.74*u+.43*v)+fleck+.065*Math.sin(4*u+v*.39)
      const runoff=u<2.61?-.14:.022*Math.sin(7*u)
      const stain=.127*Math.cos(u*3.15+.32*Math.sin(v))**8
      const value=Math.min(1.28,.233+weather+runoff-stain)
      colours.push(value,value*.963,value*.889)
    }
    cover.setAttribute('color',new T.Float32BufferAttribute(colours,3))
    face.solid(t,(top+low)/2,.038,cover,plaster)
    const r=face===f?.451:side.L-.451
    face.box(r,levels[0]-.575,.051,.869,6.144,.116,stone)
    for(const h of [levels[0]-.652,levels[0]+1.901])stonework(face,r,h,1.028)
    for(let i=0;i<10;i++)face.box(r,levels[0]-1.138-i*.336,.091,i%2?.79:1.023,.328,.066,i%3?stone:aged)
  }
  for(let k=1;k<=4;k++)wrap(w,f,side,k)
  republic(w,f)
  lamp(f)
}
