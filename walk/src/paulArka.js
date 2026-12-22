// St Lucia to St John, W6 edge 3. This edge is read from left to right
// looking at the buildings. The two turns are measured on their own axes.
import * as T from 'three'
import {annaFrame,annaPipe,annaWire as wire} from './annaStreet.js'
import {trim,shopText as text,shutters,consoleBracket} from './melitaShops.js'
import {arc,pediment,crown} from './merchantsStone.js'
import {glass,surface} from './storefront.js'

export const paulArkaCuts=[
  [2.309,2.494,.879,3.148],[4.808,1.174,.728,3.329],[6.949,1.477,.992,3.591],
  [9.143,1.202,.956,3.176],[11.821,2.094,.677,3.275],
  [15.871,1.714,.813,2.992],[19.124,1.441,1.097,3.618],[22.279,2.037,2.8,3.108],
  [26.013,1.717,1.032,3.172],[27.974,1.024,.679,2.893],
  [30.406,1.621,1.017,3.614],[33.514,1.644,2.334,3.789],[36.723,1.715,1.947,3.537],
  [39.792,1.773,.811,3.155],[42.422,1.642,.997,3.486],[45.563,2.463,.837,2.971],
  [49.284,1.811,1.167,3.641],[52.718,1.875,.693,3.263],[56.051,1.763,.803,3.485],
  [59.684,1.802,.781,3.635],[62.779,1.452,.896,3.422],[66.171,3.459,3.624,3.191],
  [70.368,1.353,.771,2.842],[72.689,1.323,.917,3.11],[75.16,2.691,.708,2.849]
]
const S=[-1,1],pi=Math.PI,stone='stone',pale='light',old='dark'
const black=0x1a191b,iron=0x373737,gold=0xb09258,slate=0x374b51,ash=0x5c5d57,
  fern=0x20553e,emerald=0x176143,pine=0x1b4034,sage=0x7a9079,cream=0xded6c4,
  chalk=0xefece2,grey=0x8d918e,teak=0x8e6039,blue=0x6f9bbc,red=0x942f27
const panes=[
  ['pn-prince',818,1096,[329,164,357,174,359,207,328,199]],
  ['pn-prince',818,1096,[479,214,499,222,504,251,482,246]],
  ['pn-pawl',818,1096,[468,194,495,199,498,242,470,237]],
  ['pn-pawl',818,1096,[518,208,545,213,552,257,524,251]],
  ['mp-paul',3264,2448,[2392,1124,2558,1140,2615,1420,2434,1418]],
  ['mp-paul',3264,2448,[154,968,382,979,356,1280,92,1261]],
  ['prv-angle',1920,1280,[684,776,701,770,700,810,684,815]]
]
const shade=(m,k)=>new T.Color(m).multiplyScalar(k).getHex()
function frame(w,a,b){
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/L,tz=(b[1]-a[1])/L,yaw=-Math.atan2(tz,tx)
  const at=(u,d=0)=>[a[0]+u*tx-d*tz,a[1]+u*tz+d*tx]
  return annaFrame(w,{L,tx,tz,yaw,at,grade:u=>w.ground(...at(u)),
    box(u,y,d,b,h,t,m,r=0,p=0){const [x,z]=at(u,d);w.box(x,y,z,b,h,t,m,yaw,r,p)},
    column(u,y,d,...args){const [x,z]=at(u,d);w.cyl(x,y,z,...args)},
    ball(u,y,d,...args){const [x,z]=at(u,d);w.ball(x,y,z,...args)},
    solid(u,y,d,g,m){const [x,z]=at(u,d);w.mesh(g,m,x,y,z,yaw)}})
}
function band(f,x,y,b,t=.215,m=pale){
  f.box(x,y-.068,t*.344,b,.134,t*.739,stone)
  f.box(x,y+.029,t*.426,b+.05,.079,t,m)
}
function oval(f,x,y,b,h,d=.085,m=stone){
  f.solid(x,y,d,new T.CircleGeometry(1,22).scale(b/2,h/2,1),black)
  f.solid(x,y,d+.033,new T.TorusGeometry(.5,.065,5,26).scale(b,h,1),m)
  for(let j=-2;j<=2;j++)f.bar(x+j*b*.147,y,d+.013,.018,h*Math.sqrt(1-(j*.294)**2),.018,iron)
}
function windowAt(f,x,y,b,h,c,type='',surround=false){
  f.box(x,y+h/2,.059,b+.148,h+.11,.131,old)
  f.bar(x,y+h/2,.128,b,h,.037,black)
  if(type==='closed')shutters(f,x,y,.162,b,h,c,false)
  else{
    surface(f,panes[Math.floor(x*7)%panes.length],x,y,.152,b-.035,h)
    glass(f.w,f,x,y,.167,b,h)
    trim(f,x,y+h/2,.183,b-.038,h-.045,.064,c)
    f.bar(x,y+h/2,.19,.059,h,.051,c)
    for(const a of [.27,.52,.763])f.bar(x,y+a*h,.19,b,a>.7?.052:.027,.049,c)
    if(type==='open')shutters(f,x,y,.181,b,h,c,true)
  }
  if(surround){
    for(const s of S){
      f.box(x+s*(b/2+.109),y+h/2,.099,.189,h+.146,.198,pale)
      f.box(x+s*(b/2+.177),y+h/2,.193,.046,h+.23,.067,stone)
    }
    band(f,x,y+h+.179,b+.569,.342)
  }
  band(f,x,y-.085,b+(surround?.502:.225))
}
function flowers(f,x,y,d,b,c){
  const r=b*.134
  for(let j=0;j<5;j++){
    const a=2*pi*j/5+.32
    f.ball(x+r*Math.cos(a),y+r*Math.sin(a),d,r*.577,r*.606,.039,c,6)
  }
  f.ball(x,y,d+.026,r*.55,r*.55,.041,shade(c,1.2),6)
}
// A box has glazing on the face and sides. St Lucia uses three joined
// fronts on different axes and continuous aprons across the mitres.
const cam=q=>['pj-camilleri',890,1192,q],theuma=q=>['pj-theuma',1192,890,q],high=q=>['pj-crown',890,1192,q]
function gallery(f,x,y,b,h,n,c,style='panels',k=3,d=.899,ends=S){
  const w=b/n,A=h*(style==='plain'?.376:.32),v=h*.806
  const light=shade(c,1.31),dark=shade(c,.71),ornate=style==='carved'
  f.bar(x,y+A/2,d/2,b,A,d,c)
  f.bar(x,y+(A+h)/2,Math.min(.029,d-.147),b,h-A,.08,0x373533)
  const count=style==='triptych'?3:style==='plain'?1:n
  for(let i=0;i<count;i++){
    const a=b/count,u=x+(i-(count-1)/2)*a
    trim(f,u,y+A*.497,d+.018,a-.062,A-.092,.036,light)
    if(style!=='slim')trim(f,u,y+A*.497,d+.037,a-.131,A-.167,.025,dark)
    if(ornate){
      const I=(i+1)%4
      const patch=n===5?theuma([443+I*68,198,491+I*68,198,491+I*68,232,443+I*68,232]):
        theuma([848+I*86,584,914+I*86,585,925+I*86,658,865+I*86,660])
      surface(f,patch,u,y+A*.117,d+.055,a-.124,A*.77,(s,t)=>.072*Math.sin(pi*s)*Math.sin(pi*t))
    }else if(style==='diamond'){
      f.bar(u,y+A*.507,d+.057,a*.462,a*.462,.055,c,pi/4)
      if(ornate){
        flowers(f,u,y+A*.505,d+.119,a,light)
        for(const s of S)for(const j of S)f.ball(u+s*a*.293,y+A*.502+j*A*.295,d+.082,.045,.044,.039,light,6)
      }
    }
  }
  for(let i=0;i<n;i++){
    const u=x+(i-(n-1)/2)*w,j=(Math.floor(7*x)+i)%panes.length
    const pane=ornate?(n===5?theuma([454+i*64,103,493+i*64,104,493+i*64,155,454+i*64,156]):
      theuma([832+i*79,469,888+i*79,466,898+i*79,542,846+i*79,545])):
      style==='diamond'?(n===4?cam([193+i*50,635-i*15,222+i*50,620-i*15,219+i*50,666-i*15,192+i*50,679-i*15]):
      cam([169+i*46,352-i*25,187+i*46,343-i*25,185+i*46,373-i*25,164+i*46,380-i*25])):panes[j]
    surface(f,pane,u,y+A,d-.047,w-.014,v-A)
    surface(f,panes[(j+2)%panes.length],u,y+v,d-.047,w-.014,h-v)
    if(ornate||style==='triptych')trim(f,u,y+(v+A)/2,d-.004,w-.066,v-A-.074,.029,light)
    if(ornate)arc(f,u,y+v+.025,d+.009,w-.107,h-v-.089,.043,.064,light,8)
  }
  glass(f.w,f,x,y+A,d-.028,b-.031,h-A)
  for(let i=0;i<=n;i++)f.bar(x+(i-n/2)*w,y+(h+A)/2,d,.058,h-A,.09,c)
  for(const s of ends){
    const u=x+s*b/2
    f.bar(u,y+(h+A)/2,d*.5,.044,h-A,d-.031,0x434b4e)
    for(const j of [.067,.918])f.bar(u+s*.027,y+h*.5,d*j,.062,h,.064,c)
    for(const j of [.136,.867])f.bar(u+s*.028,y+A/2,d*j,.042,A*.762,.043,light)
    for(const j of [.125,.877])f.bar(u+s*.027,y+j*A,d*.5,.043,.034,d*.741,light)
    if(ornate)f.ball(u+s*.049,y+A/2,d*.5,.038,.102,.088,light,6)
  }
  for(const [a,t,p,m] of [[0,.084,.105,c],[A,.099,.098,c],[A+.06,.043,.127,light],
    [v,.06,.066,c],[h,.122,.111,c],[h+.071,.059,.179,light],[h+.116,.056,.271,dark]])
    f.bar(x,y+a,d*.483,b+p*.577,t,d+p,m)
  if(!k)return
  f.box(x,y-.127,d*.47,b+.135,.176,d+.147,pale)
  for(let i=0;i<k;i++){
    const u=x+(i/(k-1)-.5)*(b-.311)
    consoleBracket(f,u,y-.197,d*.958,k>4?.244:.302,k>4?.632:style==='slim'?.885:.706,style==='slim'||style==='diamond')
  }
}
function rail(f,x,y,b,d,c,scroll=true){
  f.box(x,y-.094,d*.492,b+.099,.199,d+.094,pale)
  for(const a of [.061,.152,.861,.943])f.bar(x,y+a,d,b,.039,.041,c)
  const n=Math.max(3,Math.round(b/.368))
  for(let i=0;i<=n;i++){
    const u=x+(i/n-.5)*b
    f.bar(u,y+.488,d,.025,.948,.025,c)
    if(scroll&&i!==n)for(const s of S){
      const r=b/n
      wire(f,[[u+r*.019,y+.512,d],[u+r*.39,y+.511+.281*s,d],[u+r*.805,y+.516+.286*s,d],
        [u+r*.811,y+.523+.127*s,d],[u+r*.629,y+.523+.114*s,d],[u+r*.577,y+.544+.178*s,d]],.012,c,9)
    }
  }
  for(const s of S){
    f.bar(x+b/2*s,y+.936,d/2,.041,.047,d,c)
    for(let i=.137;i<d;i+=.158)f.bar(x+b/2*s,y+.464,i,.021,.922,.02,c)
  }
}
// A curved soffit closes the upper corners of the rectangular shell cut.
// The fan or rounded timber leaves are set far enough back to reveal it.
function spandrel(f,x,y,b,r,d){
  const q=new T.Shape()
  q.moveTo(-b/2,r+.019)
  for(let i=0;i<=24;i++)q.lineTo(-b/2*Math.cos(i*pi/24),r*Math.sin(i*pi/24))
  q.lineTo(b/2,r+.019);q.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(q,{depth:d+.039,bevelEnabled:false}),stone)
}
function reveal(f,i,r=0,m=stone,trimmed=true){
  const [x,b,d,h]=paulArkaCuts[i],y=f.grade(x),v=y+h-r,z=-d+.084
  f.box(x,y+.026,-d*.487,b,.166,d+.19,'paving')
  f.box(x,y+.139,-d*.612,b,.101,d*.786,pale)
  if(r)spandrel(f,x,v,b,r,d)
  if(trimmed){
    for(const s of S){
      const u=x+s*(b*.5+.11)
      f.box(u,y+(h-r)/2,.086,.194,h-r+.027,.217,m)
      f.box(u-s*.079,y+(h-r)*.5,.156,.054,h-r,.12,pale)
      f.box(u,y+.289,.109,.24,.646,.257,stone)
      if(r)f.box(u,v-.051,.146,.266,.11,.23,pale)
    }
    if(r){
      arc(f,x,v,.08,b,r,.192,.213,m)
      arc(f,x,v,.165,b+.044,r+.023,.044,.094,pale)
    }else band(f,x,v+.157,b+.616,.263)
  }
  return {x,b,d,h,y,v,z,r}
}
function plaque(f,x,y,num){
  f.bar(x,y,.224,.19,.117,.046,cream)
  text(f,x,y,.251,.169,.102,num,'#2e2b23',null,'bold 1em Georgia')
}
function door(f,i,c,r=0,style='panel',m=pale){
  const plain=style==='plank'||style==='portelli',o=reveal(f,i,r,m,!plain),{x,b,d,h,y,v,z}=o
  f.bar(x,(y+v)/2,z-.032,b,h-r,.097,black)
  const rim=shade(c,1.29)
  if(r){
    const D=plain?z+.041:-.236
    f.solid(x,v,D,new T.CircleGeometry(1,30,0,pi).scale(b/2,r,1),plain?c:black)
    if(!plain){
      surface(f,'grille',x,v,D+.014,b,r,null,r)
      for(let j=-4;j<=4;j++){
        const a=j*.202
        f.bar(x+b*a/2,v+r*.46*Math.sqrt(1-a*a),D+.026,.018,r*.92*Math.sqrt(1-a*a),.022,iron)
      }
      f.bar(x,v,D+.041,b,.073,.102,c)
    }
  }
  for(const s of S){
    const u=x+s*b*.248
    f.bar(u,(y+v)/2,z+.009,b*.49,h-r,.079,c)
    if(plain){
      for(let j=0;j<5;j++){
        const o=(j+.47)/5,w=.5*b*o,H=h-r+r*Math.sqrt(1-o*o)-.114
        f.bar(x+s*w,y+.097+H/2,z+.059,b*.095,H,.029,shade(c,.969+.033*Math.sin(3*j)))
      }
      for(const j of [.172,.459,.76,.968]){
        const a=y+(h-r)*j
        f.bar(x+s*b*.478,a,z+.092,.042,.175,.035,iron)
        f.bar(x+s*b*.386,a,z+.089,.208*b,.031,.027,iron)
      }
    }else{
      trim(f,u,y+(h-r)*.523,z+.069,b*.434,h-r-.203,.063,rim)
      const panels=style==='carved'?3:2
      for(let j=0;j<panels;j++){
        const H=(h-r-.247)/panels,U=y+.161+(j+.5)*H
        trim(f,u,U,z+.099,b*.343,H-.113,.042,rim)
        if(style==='carved')f.bar(u,U,z+.122,b*.192,b*.192,.054,shade(c,1.09),pi/4)
      }
      f.ball(u,y+1.25,z+.147,.049,.05,.035,gold,7)
      f.solid(u,y+1.194,z+.167,new T.TorusGeometry(.059,.012,5,12),gold)
    }
  }
  if(plain)f.bar(x+.052,y+1.117,z+.104,.044,1.577,.048,iron)
  return o
}
function roller(f,i,c,r=0){
  const o=reveal(f,i,r,pale,false),{x,b,d,h,y,v,z}=o
  if(r)f.solid(x,v,z,new T.CircleGeometry(1,22,0,pi).scale(b/2,r,1),cream)
  const H=h-r-.127,n=Math.ceil(H/.094)
  f.bar(x,y+h/2,z-.056,b,h,.079,black)
  for(let j=0;j<n;j++)f.bar(x,y+.124+H*(j+.5)/n,z,b-.018,H/n-.006,.061,shade(c,1+.037*Math.sin(2*j)),0,.196)
  for(const s of S)f.bar(x+s*(b/2-.041),y+(h-r)/2,z+.067,.078,h-r,.118,shade(c,.748))
  return o
}

function stLucia(f){
  const g=door(f,0,blue,0,'plank')
  f.bar(g.x,g.y+3.13,.107,2.683,.284,.237,slate)
  f.bar(g.x,g.y+3.391,.124,2.783,.286,.068,cream)
  const easter=q=>['pj-easter',787,1050,q]
  surface(f,easter([458,543,657,550,655,581,461,578]),g.x,g.y+2.986,.236,2.679,.309)
  for(const s of S)surface(f,easter([496,583,546,584,547,650,490,649]),g.x+s*.591,g.y+.24,g.z+.084,1.12,2.621)
  for(const j of [1,2,3]){
    const o=door(f,j,0x222b27,j===2?.761:.532,'panel',j===2?pale:stone)
    if(j===2)pediment(f,o.x,o.y+o.h+.303,2.036,.431,false)
    else arc(f,o.x,o.v,.176,o.b+.323,o.r+.162,.077,.175,pale)
  }
  roller(f,4,0x92958f)
  band(f,11.827,-3.042,2.571,.276,old)
  for(const u of [5.751,8.122])f.box(u,-5.092,.116,.134,2.723,.249,pale)
  for(const x of [4.334,6.943,12.697])windowAt(f,x,-2.224,x===4.334?.797:1.012,1.871,slate)
  for(const x of [6.944,12.794])windowAt(f,x,.996,.951,1.87,ash,'closed')
  // The dark green corner has a narrow, two-light diagonal between two
  // five-light walls. Its west side looks right down the stair.
  const W=f.w,L=2.914,d=.975,h=2.536,y=-1.568,C=0x304744
  const side=frame(W,[424.9,198.4],[424.2,172.9])
  gallery(f,L/2+.034,y,L,h,5,C,'slim',0,d,[1])
  gallery(side,side.L-L/2-.034,y,L,h,5,C,'slim',0,d,[-1])
  for(let i=0;i<5;i++){
    const X=419+i*48,Y=212+i*8
    surface(f,easter([X,Y,X+32,Y+6,X+32,Y+63,X,Y+56]),.034+(i+.5)*L/5,y+.846,d-.031,L/5-.067,1.139)
  }
  const link=frame(W,side.at(side.L-.034,d),f.at(.034,d))
  gallery(link,link.L/2,y,link.L,h,2,C,'slim',0,.044,[])
  // A triangular soffit closes the diagonal back to the actual corner.
  const [X,Z]=link.at(0),U=(424.2-X)*link.tx+(172.9-Z)*link.tz,
    D=(172.9-Z)*link.tx-(424.2-X)*link.tz
  const triangle=new T.Shape([new T.Vector2(0,0),new T.Vector2(link.L,0),new T.Vector2(U,-D)])
  for(const [v,t,m] of [[y-.211,.221,pale],[y+h,.113,C]]){
    link.solid(0,v,0,new T.ExtrudeGeometry(triangle,{depth:t,bevelEnabled:false}).rotateX(-pi/2),m)
  }
  for(const [a,o]of [[f,1],[side,-1]]){
    a.box(o>0?1.505:side.L-1.505,y-.104,.474,L+.138,.228,1.116,pale)
    for(const t of [.224,1.054,1.871,2.674]){
      const u=o>0?t:side.L-t
      consoleBracket(a,u,y-.204,.914,.331,.886,true)
      a.solid(u,y-.664,.557,new T.TorusGeometry(.113,.029,5,16).rotateY(pi*.5),pale)
    }
  }
  oval(side,side.L-1.594,-3.152,.543,.545,.103)
  link.finish();side.finish()
  gallery(f,1.957,1.527,2.117,2.225,3,slate,'slim',2,.723)
  gallery(f,2.399,7.145,1.912,2.044,3,0x32556b,'panels',2,.674)
  for(const v of [-1.625,1.939])gallery(f,10.644,v,2.756,2.457,5,slate,'slim',3)
  for(const u of [7.201,10.734]){
    windowAt(f,u,5.688,1.23,1.938,0x454744,'closed')
    arc(f,u,7.626,.094,1.234,.288,.099,.143,stone)
    band(f,u,5.463,2.874,.346,old)
  }
  oval(f,7.131,4.408,.446,.497)
  band(f,6.849,5.282,13.619,.296)
  crown(f,0,13.72,10.22,.312)
  annaPipe(f,13.585,-6.301,15.717,ash)
  wire(f,[[.135,-2.987,.121],[3.78,-2.885,.141],[5.511,-2.749,.124],[7.943,-2.703,.185],[10.434,-2.688,.132],[13.679,-2.974,.128]])
}
// A light painted house interrupted by the actual reveals, rather than
// a continuous coloured plane which would seal the three doorways.
function render(f,a,b,y,top,indices,m){
  let at=a
  const strip=(l,r,h)=>{if(r>l&&top>h)f.box((l+r)/2,(top+h)/2,.02,r-l,top-h,.059,m)}
  for(const i of indices){
    const [x,w,,h]=paulArkaCuts[i]
    strip(at,x-w/2,y);strip(x-w/2,x+w/2,f.grade(x)+h)
    at=x+w/2
  }
  strip(at,b,y)
}
function room(f,o,c,ceiling=0xb59c75){
  const {x,b,d,h,y}=o
  f.bar(x,y+h/2,-d+.031,b,h,.056,c)
  f.bar(x,y+.146,-d/2,b,.073,d,0x998973)
  f.bar(x,y+h-.081,-d/2,b,.119,d,ceiling)
  for(const s of S){
    const u=x+s*(b/2-.056)
    f.bar(u,y+h/2,-d/2,.098,h,d-.018,c)
    f.bar(u-s*.044,y+.44,-d/2,.038,.811,d-.044,0x573d29)
  }
  for(let i=0;i<3;i++){
    const t=-d*(.197+.308*i)
    f.column(x,y+h-.16,t,.104,.099,.051,iron,10)
    f.column(x,y+h-.195,t,.075,.079,.024,0xffe0ac,10)
  }
}
function camilleri(f){
  render(f,13.75,24.498,-6.837,8.101,[5,6,7],0xe9e5d8)
  door(f,5,pine,.766,'plank')
  const j=door(f,6,pine,.662,'panel')
  surface(f,cam([254,873,372,857,377,935,241,953]),j.x,j.v,-.191,1.423,.658,null,.658)
  for(const s of S){
    const u=j.x+s*.916
    f.box(u,j.y+1.384,.138,.34,2.841,.253,stone)
    for(const [i,t] of ['E. ASCIAK','&','SONS','LIMITED'].entries())
      text(f,u,j.y+1.719-.115*i,.273,.31,.087,t,'#685144',null,'bold 1em Georgia')
    f.box(u,j.y+.277,.143,.395,.629,.316,0x797877)
  }
  const o=reveal(f,7,.776,pale,false),{x,y,v,b}=o
  room(f,o,0x735641)
  // The paired display leaves open against the wall. Paper packages
  // remain on their shelves, with a view through the centre to the stock.
  for(const side of S){
    const u=x+side*(b*.73)
    f.bar(u,(y+v)/2,.099,.945,v-y,.141,pine)
    const cap=new T.CircleGeometry(1,15,side===1?0:pi/2,pi/2).scale(.949,.782,1)
    f.solid(u+side*.47,v,.189,cap.rotateY(pi),pine)
    f.bar(u,y+1.411,.176,.849,1.719,.089,0xad8c62)
    trim(f,u,y+1.411,.233,.879,1.77,.069,pine)
    for(let i=0;i<3;i++){
      const p=y+.58+i*.537
      f.bar(u,p,.238,.845,.035,.157,pine)
      for(let k=0;k<4;k++){
        const height=.181+.179*Math.abs(Math.sin((i*7+k)*.893+side))
        f.bar(u+(k-1.5)*.187,p+height*.48+.024,.239,.172,height,.103,[0xd3b57b,0xc7ceb7,0xc0978c,0xe3dcca,blue][(k+i)%5],Math.sin(i+k+side)*.097)
      }
    }
    glass(f.w,f,u,y+.592,.318,.832,1.631)
    for(let k=0;k<4;k++){
      const h=.772+.654*Math.cos(5*k+side)
      f.bar(x+side*(.774-.115*k),y+.485+h/2,-2.29,.185,h,.394,0xb39166)
    }
  }
  arc(f,x,v,.051,b,.776,.069,.149,pine)
  f.bar(x,y+3.091,.406,3.947,.093,.817,black,0,.189)
  f.bar(x,y+3.017,.741,3.917,.126,.129,0x8d877b)
  for(const s of S)wire(f,[[x+s*1.812,y+2.408,.082],[x+s*1.812,y+2.803,.563],[x+s*1.812,y+2.989,.744]],.019,iron,6)
  f.bar(x+.131,y+3.654,.237,2.879,.892,.129,black)
  surface(f,cam([464,814,774,764,797,880,478,913]),x+.131,y+3.21,.306,2.863,.889)
  f.bar(16.039,-2.626,.081,.777,1.059,.118,iron)
  for(const [u,V,t]of [[15.646,-1.693,''],[22.616,-1.693,'closed'],[22.616,3.466,'closed']]){
    windowAt(f,u,V,1.179,2.164,pine,t,true)
    if(t)surface(f,cam([533,176,609,140,623,270,535,296]),u,V,.239,1.048,2.069)
  }
  for(const u of [15.843,22.423])rail(f,u,-1.746,2.616,.784,chalk)
  gallery(f,19.149,-1.742,3.833,2.824,4,pine,'diamond',3,1.008)
  gallery(f,19.186,3.133,5.623,2.914,6,pine,'diamond',4,1.077)
  band(f,19.097,2.777,10.717,.126)
  crown(f,13.719,24.512,8.129,.306)
}
function frameShops(f){
  render(f,24.57,28.881,-6.66,-1.869,[8,9],0xbeb6a7)
  const A=door(f,8,0x33251f,0,'carved'),B=door(f,9,0x422e25)
  const {x,y}=A
  plaque(f,B.x-.662,B.y+1.578,'291')
  const friars=q=>['pj-friars',784,1050,q]
  oval(f,x,y+3.561,.526,.501,.179)
  surface(f,friars([239,184,362,181,362,307,241,307]),x,y+3.262,.239,.616,.607,
    (s,t)=>.052*Math.sin(pi*s)*Math.sin(pi*t))
  surface(f,friars([188,349,435,334,434,412,182,424]),x,y+2.533,A.z+.178,1.579,.592)
  for(const s of S){
    const l=s<0?183:317
    surface(f,friars([l,452,l+119,452,l+115,791,l-8,784]),x+s*.405,y+.443,A.z+.154,.787,2.025,
      (s,t)=>.015*Math.sin(4*pi*s)*Math.sin(3*pi*t))
  }
  surface(f,friars([30,507,91,505,88,634,32,632]),x-1.337,y+1.272,.107,.387,.856)
  surface(f,friars([551,447,732,439,734,514,552,527]),B.x,B.y+2.321,B.z+.158,.956,.518)
  arc(f,x,y+3.503,.122,.806,.432,.176,.251,pale)
  for(const s of S)band(f,x+s*.876,y+3.494,.742,.265)
  for(const [j,v]of [-1.759,1.834].entries())gallery(f,x,v,2.092,2.427,3,cream,'plain',j?2:0,.821)
  crown(f,24.52,28.887,6.206,.168)
  const left=door(f,10,0x947962),archway=reveal(f,11,.651,pale,false),right=reveal(f,12)
  // Horizontal channel joints stop at the carved retail lintels.
  for(const [start,end]of [[28.93,29.493],[31.394,32.661],[34.389,35.707],[37.774,38.238]]){
    for(let i=0;i<12;i++)f.box((start+end)/2,-5.938+(i+.5)*.348,.06,end-start,.319,.171,pale)
  }
  for(const o of [left,right]){
    band(f,o.x,o.y+3.96,o.b+.668,.349,old)
    for(let i=-3;i<=3;i++)flowers(f,o.x+i*.243,o.y+3.738,.204,.352,0x928266)
  }
  text(f,left.x,left.y+3.05,left.z+.209,1.371,.412,'F. MELI','#733f22','#d2b67f','bold 1em Georgia')
  room(f,right,0x957147)
  for(let i=0;i<9;i++){
    const Y=right.y+.337+.216*i
    f.bar(right.x,Y,-1.667,1.398,.038,.422,0x443323)
    for(let j=-2;j<=2;j++)f.bar(right.x+.244*j,Y+.097,-1.655,.226,.132,.356,[cream,0xc1a66d,0x866757][(i+j+3)%3])
  }
  f.bar(right.x,right.y+3.005,-.151,1.697,.721,.122,chalk)
  text(f,right.x,right.y+3.132,-.083,1.409,.268,'J. DELICATA','#35466e')
  text(f,right.x,right.y+2.86,-.083,1.345,.214,'& SONS LTD.','#35466e')
  // VAL 357 shows the shop open. The May 2017 view shows the
  // same oak leaves closed, revealing their heavy black straps.
  const {x:u,y:g,v,b}=archway
  room(f,archway,0x473729)
  f.solid(u,v,-.194,new T.CircleGeometry(1,22,0,pi).scale(b/2,.651,1),0x63584d)
  arc(f,u,v,-.157,b,.651,.068,.104,cream)
  for(const i of [-1,0,1])f.bar(u+.426*i,v+.257,-.138,.042,i?.511:.639,.079,cream)
  f.bar(u,v-.269,-.137,b,.558,.109,cream)
  text(f,u,v-.156,-.071,1.44,.229,'NAZZARENO HABER','#201d2c',null,'bold 1em Georgia')
  text(f,u,v-.381,-.071,1.392,.204,'293   FRAME-MAKER','#242029')
  for(const s of S){
    const X=u+s*1.261
    f.bar(X,g+1.572,.178,.784,2.934,.103,teak)
    trim(f,X,g+1.574,.247,.713,2.793,.05,0x6e4125)
    for(const a of [.401,2.778])f.bar(X,g+a,.252,.615,.039,.042,iron)
    for(let i=0;i<3;i++){
      const V=g+.789+.672*i
      f.bar(X,V,.274,.518,.571,.05,0x6f492c)
      f.bar(X,V,.302,.456,.504,.03,cream)
      surface(f,i===2?'prints':i?'knights':'cards',X,V-.208,.327,.36,.416)
      trim(f,X,V,.337,.464,.522,.018,gold)
    }
    for(let k=0;k<4;k++){
      const K=u+s*(.465-.057*k),V=g+.763+.303*k
      trim(f,K,V,-1.421-.13*k,.576,.982,.062,k%2?gold:teak)
    }
  }
  for(const j of [0,1]){
    const y=j?3.286:-1.191
    for(const x of [30.309,36.868])windowAt(f,x,y+.091,1.328,2.298,0xaaa091,'closed',true)
    gallery(f,33.546,y,j?4.027:3.36,2.538,j?6:5,0xb8a98e,'triptych',4,1.048)
  }
  band(f,33.55,-1.745,9.351,.269)
  band(f,33.55,2.653,9.371,.199)
  crown(f,28.89,38.28,8.34,.264)
  wire(f,[[24.5,-2.167,.17],[26.7,-2.37,.14],[29.2,-1.849,.12],[30.57,-1.934,.084],[32.809,-1.737,.091]])
}
function portelli(f){
  const o=door(f,13,0x2686ba,.668,'portelli')
  const {x,y}=o
  f.bar(x,y+3.437,.156,2.124,.442,.087,0x5f7687,0,-.167)
  text(f,x,y+3.509,.253,1.991,.278,'V. & F. PORTELLI & SONS','#151b1f',null,'bold 1em Georgia')
  text(f,x,y+3.317,.238,.296,.113,'295','#151b1f')
  f.bar(x-1.099,y+1.137,.089,.256,1.765,.142,0x795436)
  f.bar(x-1.099,y+2.422,.089,.277,.662,.142,black)
  const q=door(f,14,0x754f3f,.759,'panel',old)
  plaque(f,q.x-1.015,q.y+1.74,'296')
  // A real lattice, with empty diamonds all the way to the roller.
  const gate=roller(f,15,0x403f3e)
  const h=2.578,d=gate.z+.118,n=14
  for(let i=0;i<n;i++){
    const X=gate.x+gate.b*((i+.5)/n-.5)
    for(const s of S){
      f.bar(X,gate.y+1.446,d,.027,h,.024,0x8d8477,.112*s)
      for(let j=0;j<3;j++)f.bar(X,gate.y+.595+.859*j,d+.012,.019,.873,.022,0x857e71,.216*s)
    }
  }
  f.bar(gate.x,gate.y+1.12,d+.064,.073,.316,.097,iron)
  f.bar(gate.x,gate.y+1.128,d+.12,.126,.094,.071,blue)
  band(f,gate.x,gate.y+3.072,2.879,.227,old)
  for(const u of [39.784,45.379]){
    gallery(f,u,-1.26,2.195,2.333,3,0xaa9f89,'plain',2,.862)
    windowAt(f,u,3.417,1.036,2.163,0x897764,u<40?'closed':'',true)
  }
  windowAt(f,q.x,-.874,1.389,1.531,0x726253)
  gallery(f,42.436,3.276,4.61,2.578,6,0xa99c8e,'triptych',4,1.04)
  band(f,42.509,-1.185,4.091,.214)
  crown(f,38.28,47.61,8.16,.195)
  annaPipe(f,47.377,-5.381,13.136,0x73543d)
}
function haberdashery(f){
  const h=door(f,16,0x315e4d,.839,'panel',old)
  const a=roller(f,17,0x827c69),{x,y}=a
  door(f,18,0x805539,.746,'plank')
  for(const [l,r] of [[47.64,48.24],[50.377,51.678],[53.757,55.154],[56.95,57.761]]){
    for(let j=0;j<13;j++)f.box((l+r)/2,-5.711+j*.393,.079,r-l,.361,.17,j%3?old:stone)
  }
  for(const side of S)f.bar(x+side*.922,y+1.85,.108,.136,3.833,.174,0x736a5d)
  f.bar(x,y+3.289,.108,1.951,.954,.127,grey)
  for(let i=-21;i<=21;i++)f.bar(x+i*.043,y+3.289,.178,.013,.89,.019,0xb8b3a5)
  text(f,x,y+3.489,.209,1.712,.287,'JOSEPH GALEA','#332f2e')
  text(f,x,y+3.069,.209,1.737,.244,'HABERDASHERY','#37302a')
  f.bar(x,y+1.46,a.z+.109,.113,2.277,.066,0x796f5b,-.716)
  band(f,52.703,-1.679,10.092,.191,old)
  for(const u of [49.296,56.031]){
    gallery(f,u,-1.228,2.314,2.37,3,0x7f7e72,'plain',0,.885)
    consoleBracket(f,u,-1.375,.869,.592,.706,true)
    for(const s of S){
      f.solid(u+s*.344,-1.634,.735,new T.TorusGeometry(.155,.039,5,17),old)
      f.ball(u+s*.36,-1.637,.735,.068,.067,.088,stone,6)
    }
    windowAt(f,u,3.378,1.339,2.528,0x66594d,'open',true)
    windowAt(f,u,8.007,1.424,2.582,0x6d6050,'open',true)
    rail(f,u,7.993,1.918,.338,0xb2a288)
  }
  plaque(f,h.x+1.081,h.y+1.714,'298')
  const galea=q=>['pj-galea',784,1050,q]
  for(const u of [49.296,56.031]){
    surface(f,galea([435,839,548,796,560,867,437,900]),u,-1.128,.948,2.095,.672)
    for(let i=0;i<3;i++)surface(f,galea([429,726,458,717,458,786,427,802]),u+(i-1)*.767,-.346,.866,.693,.986)
  }
  windowAt(f,x,-.861,1.185,1.556,0x66594d,'open')
  gallery(f,x,3.046,3.826,2.542,5,0x96714a,'slim',4,1.036)
  for(const s of S)consoleBracket(f,x+s*1.196,2.852,1.005,.453,1.058,true)
  surface(f,galea([250,634,381,562,381,612,248,683]),x,3.087,1.079,3.748,.704)
  surface(f,galea([313,406,421,355,430,421,319,477]),x,6.423,.356,2.467,1.203,
    (s,t)=>.146*Math.sin(pi*s)*Math.sin(pi*t))
  windowAt(f,x,8.363,1.528,2.41,0x796c5e,'closed',true)
  pediment(f,x,6.944,2.995,.569,false,.269)
  for(const side of S){
    f.solid(x+side*.881,6.877,.235,new T.TorusGeometry(.292,.084,6,20),stone)
    f.ball(x+side*.77,6.949,.237,.145,.183,.12,pale,7)
  }
  f.ball(x,7.096,.319,.342,.536,.184,stone,10)
  band(f,52.71,2.855,10.151,.281)
  crown(f,47.621,57.79,12.241,.382)
  for(let i=0;i<28;i++)f.box(47.805+i*.362,11.645,.127,.141,.222,.27,stone)
}
function barber(f){
  const o=reveal(f,21,0,old,false),{x,b,h,y}=o
  room(f,o,0x654934,0x916b44)
  const Dx=x+.667
  for(const s of S){
    const X=x+s*(b/2-.422)
    f.bar(X,y+1.493,-.214,.773,2.688,.128,black)
    f.bar(X,y+1.554,-.133,.656,2.305,.077,0x657271)
    trim(f,X,y+1.558,-.074,.68,2.315,.053,0x483c2d)
    glass(f.w,f,X,y+.407,-.037,.656,2.309)
    f.bar(x+s*(b/2-.061),y+1.692,.092,.126,3.128,.207,black)
    const MX=x+s*.792
    f.bar(MX,y+1.811,-3.341,1.348,1.477,.085,iron)
    f.bar(MX,y+1.805,-3.269,1.207,1.338,.087,0x657075)
    trim(f,MX,y+1.813,-3.193,1.283,1.398,.063,gold)
    f.ball(MX,y+2.7,-3.104,.09,.09,.089,0xffdf92,8)
    f.bar(MX,y+.97,-3.02,1.473,.081,.566,0x422f21)
    for(let j=0;j<5;j++){
      const U=MX-.472+.155*j,H=.138+.044*(j%3)
      f.column(U,y+1.011+H*.5,-2.941,.043,.046,H,j%2?0x515444:0xa1753e,8)
      f.column(U,y+1.016+H,-2.941,.03,.034,.069,black,8)
    }
    const chair=x+s*.793
    f.column(chair,y+.228,-2.129,.086,.353,.087,0x948f82,12)
    f.column(chair,y+.448,-2.129,.081,.077,.422,grey)
    f.bar(chair,y+.679,-2.139,.625,.199,.684,0x422c22)
    f.bar(chair,y+1.039,-1.853,.64,.735,.191,0x503328,0,.137)
    for(const t of S){
      f.bar(chair+t*.34,y+.816,-2.206,.05,.315,.05,grey)
      f.bar(chair+t*.34,y+.936,-2.088,.122,.063,.542,0x38241d)
    }
  }
  glass(f.w,f,x,y+.123,-.167,1.932,2.676)
  f.bar(Dx,y+1.368,-.064,.052,2.52,.102,0x2c2722)
  f.bar(Dx-.117,y+1.326,.026,.046,.371,.042,gold)
  f.bar(x,y+2.826,.065,b+.057,.363,.288,black)
  text(f,x,y+2.832,.216,b-.209,.227,'M E N ’ S   G R O O M I N G   L O U N G E','#b19a6d',null,'1em Georgia')
  f.bar(x,y+3.347,.143,b+.164,.651,.319,black)
  trim(f,x,y+3.347,.315,b+.086,.573,.032,0x958366)
  text(f,x,y+3.354,.34,3.121,.369,'THE 303 BARBERSHOP','#f7eee3',null,'1em Georgia')
  // The red and blue stripes wind around the glass cylinder.
  const a=x+1.933,D=.377,Y=y+2.843
  f.bar(a,Y,.123,.173,1.096,.185,black)
  f.column(a,Y,D,.119,.12,.814,cream,18)
  for(const s of S){
    const pts=[]
    for(let j=0;j<=42;j++){
      const q=2.87*pi*j/42+s*pi*.5
      pts.push([a+.113*Math.cos(q),Y-.37+.747*j/42,D+.113*Math.sin(q)])
    }
    wire(f,pts,.045,s>0?0x274f94:0xb0413a,42)
    f.column(a,Y+s*.421,D,.142,.142,.08,0x817b6e,12)
    f.ball(a,Y+s*.478,D,.132,.107,.136,0xa7a296,10)
    f.bar(a,Y+s*.431,.269,.077,.06,.226,iron)
  }
  const p=a+.164
  wire(f,[[p,Y+.764,.109],[p-.13,Y+1.474,1.387],[p-.234,Y+2.117,2.559]],.028,0xd2cdb7,6)
  f.ball(p-.234,Y+2.117,2.559,.058,.081,.059,gold,6)
  // Short, furled bicolour following the 2025 view.
  for(let j=0;j<2;j++){
    const g=new T.PlaneGeometry(1,1,9,5),P=g.attributes.position
    for(let i=0;i<P.count;i++){
      const s=P.getX(i)+.5,t=.5-P.getY(i),u=(s+j)*.5
      P.setXYZ(i,-.121*(1-u)-.19*t+.051*Math.sin(u*11+t*3),.473*(1-u)-t*.847-.063*Math.sin(s*pi),.868*(1-u)-.236*t)
    }
    g.computeVertexNormals()
    f.solid(p-.124,Y+1.579,1.578,g,j===0?0xd4b448:0xe4dfd5)
  }
}
function theumaHouse(f){
  render(f,57.805,69.024,-5.878,12.591,[19,20,21],0xdacbbe)
  const left=roller(f,19,0xbeac95,.74)
  text(f,left.x,left.v+.234,left.z+.028,1.471,.201,'DELICATA & SONS LTD','#676272')
  const mid=door(f,20,pine,.579)
  pediment(f,mid.x,mid.v+.753,2.101,.262,false,.23)
  barber(f)
  f.bar(63.182,-1.169,.092,1.005,.416,.143,0xe1d2c3)
  surface(f,theuma([565,644,659,642,661,679,565,682]),63.182,-1.372,.171,.978,.399)
  const X=63.31
  windowAt(f,X,-.541,1.277,1.872,fern,'open')
  surface(f,theuma([553,441,656,441,667,596,551,597]),X,-.538,.246,1.24,1.861)
  for(const u of [59.756,66.758]){
    gallery(f,u,-1.382,3.414,2.992,4,emerald,'carved',0,1.038)
    f.box(u,-1.479,.499,3.536,.124,1.157,pale)
    windowAt(f,u,3.719,1.535,2.129,fern,'closed',true)
    surface(f,high([146,403,260,401,259,433,142,432]),u,6.227,.229,1.815,.345)
    windowAt(f,u,7.993,1.477,2.224,fern,'closed',true)
    pediment(f,u,10.571,2.164,.454,false,.317)
    surface(f,high([174,140,330,140,319,191,187,190]),u,10.283,.353,2.194,.743)
  }
  const D=1.084
  gallery(f,X,3.166,3.899,3.054,5,emerald,'carved',0,D)
  f.box(X,3.047,D*.466,9.997,.189,D+.173,pale)
  for(let j=-4;j<=4;j++)consoleBracket(f,X+1.153*j,2.967,.983,.307,.631,true)
  for(const s of S){
    const u=X+s*3.449
    f.bar(u,3.619,D,2.943,.915,.108,emerald)
    surface(f,theuma([163,201,342,200,341,238,154,239]),u,3.336,D+.067,2.709,.545)
    trim(f,u,3.611,D+.094,2.765,.593,.047,fern)
    f.bar(u,4.089,D,3.075,.069,.191,emerald)
    f.bar(u+s*1.468,3.634,.539,.079,.949,1.089,emerald)
  }
  // The paired, freestanding mullion and circular eye are under one
  // overarching band. The solid background is only the recessed glazing.
  for(const s of S){
    const u=X+s*.631
    windowAt(f,u,8.175,1.116,1.49,fern)
    f.solid(u,9.665,.102,new T.CircleGeometry(1,22,0,pi).scale(.555,.413,1),black)
    arc(f,u,9.665,.134,1.126,.427,.122,.192,pale)
  }
  f.column(X,8.997,.192,.093,.131,1.735,pale,13)
  f.column(X,9.736,.184,.189,.118,.208,stone,12)
  oval(f,X,10.171,.478,.416,.143)
  arc(f,X,9.723,.178,2.736,1.075,.138,.227,pale)
  for(const i of [-1.5,-.5,.5,1.5]){
    const u=X+i*3.338
    f.box(u,9.538,.113,.395,4.204,.208,stone)
    f.box(u,11.519,.17,.614,.239,.375,pale)
    for(const s of S)f.solid(u+s*.238,11.423,.31,new T.TorusGeometry(.098,.032,5,13),stone)
  }
  rail(f,X,7.411,8.907,.724,0xd2bf9a)
  for(let j=-9;j<=9;j++)consoleBracket(f,X+j*.46,7.305,.679,.171,.382)
  crown(f,57.79,69.04,12.616,.487)
  f.box(X,12.726,.048,2.91,.529,.471,stone)
  f.ball(X,13.04,.072,.627,.414,.257,pale,12)
  surface(f,high([392,16,524,15,526,67,388,66]),X,12.429,.353,2.206,.966,
    (s,t)=>.079*Math.sin(pi*s)*Math.sin(pi*t))
  wire(f,[[58.097,-1.625,.101],[61.417,-1.692,.2],[63.834,-1.784,.184],[66.177,-1.624,.208],[68.932,-1.477,.159]],.015,0x47352e,14)
}
// On both streets the balusters rise from the lower deck in front of
// open sky. The wall at the back of the terrace is a separate mass.
function balustrade(f,start,end,cuts){
  let cursor=start
  const base=5.67,cap=7.377
  for(const [x,b,n] of cuts){
    const l=x-b/2,r=x+b/2
    f.box((l+cursor)/2,6.518,-.182,l-cursor,1.705,.364,stone)
    f.box(x,5.774,-.182,b,.22,.364,stone)
    f.box(x,7.173,-.182,b,.434,.364,stone)
    spandrel(f,x,6.665,b,.32,.37)
    for(let j=0;j<n;j++){
      const u=l+b*(j+.5)/n
      for(const [a,t,s,m]of [[.277,.091,.088,.09],[.395,.158,.047,.092],[.517,.111,.081,.045],[.607,.093,.082,.089]])
        f.column(u,base+a,-.128,m,s,t,pale,8)
    }
    f.box(x,6.344,-.137,b+.028,.103,.25,pale)
    cursor=r
  }
  f.box((end+cursor)/2,6.518,-.182,end-cursor,1.705,.364,stone)
  band(f,(end+start)/2,cap,end-start,.232,old)
}
function arka(f){
  door(f,22,pine,.657,'plank')
  door(f,23,0x355942)
  const a=roller(f,24,0x65717a),{x,y}=a
  for(const s of S)f.bar(x+s*1.402,y+1.756,.106,.138,3.534,.2,0x38302a)
  f.bar(x,y+3.241,.146,2.884,.827,.201,0xdabd82)
  text(f,x+.304,y+3.345,.257,1.694,.383,'L - A R K A','#432619',null,'bold 1em Georgia')
  text(f,x+.307,y+3.108,.259,1.272,.119,'Fair Trade Shop','#fcf2cf',null,'italic 1em Georgia')
  for(let i=0;i<15;i++){
    const q=new T.Shape()
    q.moveTo(-.069,0);q.lineTo(.068,0);q.lineTo(0,.091);q.closePath()
    f.solid(x-1.284+i*.183,y+2.89,.257,new T.ShapeGeometry(q),[0x527562,0x793c2c,0x335470][i%3])
  }
  f.solid(x-.982,y+3.297,.259,new T.CircleGeometry(.224,18),0x294f77)
  f.bar(x-.931,y+3.253,.271,.459,.102,.034,0x552b1e,-.134)
  for(let j=0;j<6;j++)f.ball(x-1.212+j*.093,y+3.163+.02*(j%2),.28,.069,.044,.022,0x468cad,6)
  f.bar(x-1.087,y+3.38,.293,.026,.202,.02,cream)
  f.bar(x-1.031,y+3.415,.294,.119,.092,.023,cream,.062)
  for(const u of [70.392,75.013]){
    windowAt(f,u,-.603,.932,1.942,sage,'closed',true)
    gallery(f,u,2.365,2.018,2.386,4,sage,'triptych',0,.827)
    for(const [a,b,d] of [[.085,2.155,.966],[.212,1.989,.799],[.319,1.788,.641]])f.box(u,2.361-a,d*.48,b,.116,d,pale)
    arc(f,u,4.853,.05,1.62,.529,.122,.117,stone)
  }
  gallery(f,72.625,-.694,2.657,2.237,4,0x69816e,'panels',0,.847)
  windowAt(f,72.625,2.316,1.013,2.042,0x6f7564,'closed',true)
  pediment(f,72.625,4.77,1.653,.541,true,.199)
  band(f,73.239,1.981,8.333,.195)
  balustrade(f,69.04,f.L,[[70.392,1.728,6],[72.625,1.909,7],[75.013,1.86,6]])
  for(const y of [1.399,1.969])band(f,f.L-.407,y,.851,.302,old)
  f.box(f.L-.375,.073,.039,.688,10.834,.139,stone)
  wire(f,[[68.803,-1.589,.117],[70.468,-1.531,.201],[73.347,-1.248,.22],[75.534,-.998,.167],[77.326,-1.028,.188]],.027,iron)
  // Only the first five metres turn down St John. The next side window
  // is part of the existing St John elevation, beyond the terrace.
  const a0=frame(f.w,[346.8,174.2],[347.3,203.5])
  const g=a0.grade(1.25)
  a0.bar(1.239,g+1.344,.042,1.152,2.68,.099,fern)
  for(const s of S)trim(a0,1.239+s*.271,g+1.334,.136,.437,2.406,.053,0x336053)
  band(a0,1.239,g+2.764,1.472,.185)
  a0.box(1.248,g+3.144,.061,1.264,.573,.183,stone)
  a0.bar(3.524,g+1.245,.056,2.193,2.533,.127,black)
  for(let j=-8;j<=8;j++)a0.bar(3.524+.119*j,g+1.247,.139,.104,2.508,.073,0x483729)
  a0.bar(3.524,g+2.558,.139,2.424,.169,.246,0x49372a)
  gallery(a0,1.799,-.947,2.631,2.288,4,0x758675,'panels',3,.852)
  gallery(a0,2.829,2.364,2.281,2.321,4,sage,'triptych',0,.85)
  band(a0,2.499,1.981,5,.211)
  balustrade(a0,0,5,[[1.417,1.82,6],[3.714,1.768,6]])
  for(const y of [1.399,1.969])band(a0,.436,y,.909,.31,old)
  a0.box(.312,.291,.037,.52,10.442,.128,stone)
  a0.solid(.359,g+2.526,.136,new T.CircleGeometry(.236,26),0xb83e32)
  a0.bar(.359,g+2.526,.15,.373,.069,.017,chalk)
  a0.bar(.838,g+3.31,.208,1.148,.18,.043,0x345083)
  text(a0,.839,g+3.31,.235,1.069,.12,'SAINT PAUL STREET')
  a0.finish()
}

export function paulArka(w,face){
  const f=annaFrame(w,face)
  stLucia(f)
  camilleri(f)
  frameShops(f)
  portelli(f)
  haberdashery(f)
  theumaHouse(f)
  arka(f)
  f.finish()
  return true
}
