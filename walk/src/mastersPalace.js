import * as T from 'three'
import { sheet } from './republic.js'

// The street elevation runs from Archbishop Street towards Old Theatre
// Street. u is distance along the stonework, d projects towards the observer.
// See planning/masters-palace.md for the photographic surveys and licences.
const F='gm-front', G='gm-corner', D='gm-door'
const light='light', stone='stone', iron='iron', brass=0xa38448
const pine=0x153934, recess=0x152b29, lead=0x273436
const signs=[-1,1], pi=Math.PI
const spans=[3.26,9.62,15.21,21.09,26.69,32.35,39.86,44.41,48.99,55.66,
  61.59,64.98,69.47,74.11,77.53]
const gates=[26.69,55.66]
const arc=s=>Math.sqrt(Math.max(0,1-(2*s-1)**2))
const rect=(l,t,r,b)=>[l,t,r,t,r,b,l,b]
const size={[F]:[3840,2560],[D]:[1280,660],[G]:[1280,1167]}
function survey(w,f){
  const project=sheet(w,f)
  return (src,points,x,y,d,a,b,opt={})=>{
    const wh=size[src]
    project(src,points.map((p,i)=>960*p/wh[i%2]),x,y,d,a,b,opt)
  }
}

function curved(f,x,y,d,rx,ry,b,depth,mat,n=23){
  const ring=new T.Shape()
  for(let i=0;i<=n;i++){
    const a=pi*i/n
    ring[i?'lineTo':'moveTo']((rx+b)*Math.cos(a),(ry+b)*Math.sin(a))
  }
  for(let i=n;i>=0;i--){
    const a=pi*i/n
    ring.lineTo(rx*Math.cos(a),ry*Math.sin(a))
  }
  ring.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(ring,{depth,bevelEnabled:false}),mat)
}
function tube(f,x,y,d,offsets,r,material,n=9){
  const path=new T.CatmullRomCurve3(offsets.map(p=>new T.Vector3(...p)))
  f.solid(x,y,d,new T.TubeGeometry(path,n,r,5,false),material)
}
function pitched(f,x,y,d,w,h,t,m){
  const profile=new T.Shape([new T.Vector2(-w/2,0),new T.Vector2(0,h),new T.Vector2(w/2,0)])
  f.solid(x,y,d,new T.ExtrudeGeometry(profile,{depth:t,bevelEnabled:false}),m)
}

// The guard huts, windows and gates are independently scaled. The
// surrounding wall uses the empty courses of ashlar in the Delso view.
function stonework(f,p,top,main){
  const L=f.L,mid=L/2,datum=top-15.4,course=top-7.81
  if(main){
    const n=21
    for(let i=0;i<n;i++){
      const width=L/n,x=(i+.5)*width,v=i%3
      const areas=[rect(510,326,935,1114),rect(1381,314,1780,684),rect(2210,313,2619,667)]
      const opt={sx:1,sy:1,mirror:i%2===1,gain:[.942,.963,.994]}
      p(F,areas[0],x,datum-.12,.012,width+.002,7.688,opt)
      p(F,areas[0],x,course,.012,width+.002,6.72,{...opt,mirror:i%2===0})
      p(F,areas[v],x,top-1.14,.012,width+.002,1.11,opt)
    }
  }
  for(const [y,h,d,m] of [[course-.083,.101,.083,stone],[course,.12,.132,light],[top-1.077,.091,.136,stone],
    [top-.966,.086,.215,light],[top-.749,.348,.205,light],[top-.427,.323,.357,stone],
    [top-.171,.19,.482,light],[top-.027,.091,.521,light]]){
    f.box(mid,y,d*.45,L+d*1.77,h,d,m)
  }
  if(main){
    for(let j=0;j<5;j++){
      p(F,rect(32,117,3760,296),L*(j+.5)/5,top-1.119,.222,L/5,1.08,
        {sx:6,sy:7,gain:1.09,mirror:j%2>0,relief:(s,t)=>.263*Math.sqrt(t)})
    }
    // The roof rail is open to the sky. Broad piers separate the short
    // sets of turned stone balusters visible along the entire square front.
    f.box(mid,top+.054,-.149,L+.304,.14,.666,light)
    f.box(mid,top+1.067,-.149,L+.302,.177,.694,stone)
    f.box(mid,top+1.188,-.149,L+.395,.094,.741,light)
    const runs=16,span=(L-.725)/runs
    const lathe=new T.LatheGeometry([[.13,0],[.128,.061],[.081,.108],[.063,.29],
      [.149,.497],[.137,.592],[.091,.665],[.086,.758],[.136,.82],[.132,.88]]
      .map(([x,y])=>new T.Vector2(x,y)),7)
    for(let k=0;k<=runs;k++){
      const u=.363+span*k
      f.box(u,top+.551,-.147,.679,.924,.594,light)
      if(k===runs)break
      for(let j=0;j<10;j++)f.solid(u+.331+(j+.5)*(span-.662)/10,top+.112,-.134,lathe,light)
    }
  }else{
    f.box(mid,top+.406,-.291,L+.2,.93,.65,light)
    f.box(mid,top+.899,-.271,L+.35,.104,.832,stone)
  }
  // Stagger the lengths of the projecting corner quoins in alternate courses.
  for(const side of signs){
    const start=side<0?0:L,bottom=f.grade(start)-.163,n=Math.round((top-bottom-1.137)/.435)
    const h=(top-bottom-1.137)/n
    for(let i=0;i<n;i++){
      const w=i%2===0?1.168:.803, x=start-side*w/2,y=bottom+h*(i+.5)
      f.box(x,y,.079,w+.065,h-.029,.235,stone)
      if(main||i<14){
        f.box(x,y,.199,w-.09,h-.096,.086,light)
        f.box(x,y-h*.413,.162,w+.02,.039,.094,0xb89e77)
      }
    }
  }
}

function shutters(f,p,u,sill,width,h,opened=false,high=false,barred=false){
  const head=sill+h,mid=sill+h/2
  f.box(u,mid,.041,width+.322,h+.281,.111,light)
  f.box(u,mid,.101,width+.044,h+.042,.067,recess)
  for(const s of signs)f.box(u+s*(width/2+.094),mid,.118,.098,h+.134,.097,stone)
  f.box(u,head+.083,.103,width+.345,.105,.176,light)
  f.box(u,sill-.057,.155,width+.476,.117,.318,light)
  if(!barred){
    f.box(u,head+.273,.087,width+.449,.288,.187,light)
    f.box(u,head+.365,.154,width+.581,.092,.326,stone)
    f.box(u,head+.456,.165,width+.781,.125,.442,light)
    p(F,rect(1819,553,2153,612),u,head+.291,.393,width+.758,.227,{sx:2,sy:1,gain:1.042})
  }
  if(barred||opened){
    p(D,rect(1099,136,1171,279),u,sill,.147,width,h,{sx:2,sy:2,gain:1.186})
    f.box(u,mid,.18,.042,h,.049,pine)
    for(const k of [.327,.664])f.box(u,sill+h*k,.185,width,.04,.046,pine)
    for(const s of signs){
      if(barred){
        for(let i=1;i<4;i++)f.box(u+s*i*width*.139,mid,.221,.024,h,.026,iron)
      }else{
        const x=u+s*width*.672
        f.box(x,mid,.199,width*.361,h,.161,pine)
        p(D,rect(113,138,155,284),x,sill,.286,width*.346,h,{sx:1,sy:2,mirror:s>0,gain:1.31})
      }
    }
    return
  }
  p(F,high?[1039,686,1244,687,1193,999,978,999]:[2893,1435,3079,1435,3147,1726,2951,1729],
    u,sill,.146,width,h,{sx:2,sy:4,gain:1.247,mirror:u%2>.968})
  f.box(u,mid,.156,.043,h,.064,pine)
  f.box(u,sill+h*(high?.567:.481),.162,width,.044,.048,pine)
}

function basement(f,p,u,y,shutter=false){
  const h=shutter?1.344:.699,ww=shutter?.928:.912
  f.box(u,y+h/2,.041,ww+.082,h+.088,.102,stone)
  f.box(u,y+h/2,.094,ww+.037,h+.048,.026,lead)
  p(F,shutter?[823,1999,1008,1997,966,2257,775,2260]:[3046,1991,3185,1989,3207,2105,3066,2107],
    u,y,.111,ww,h,{sx:2,sy:2,gain:1.25})
}

// Real holes between the curving iron pickets, with separate handrails,
// square posts, returns and knobs. The repeating scrolls use a cutout sheet.
function wrought(w){
  if(w.mats.gmIronwork)return w.mats.gmIronwork
  const c=document.createElement('canvas')
  c.width=192;c.height=512
  const g=c.getContext('2d')
  g.lineCap='round';g.strokeStyle='#292e2a';g.lineWidth=9
  for(const s of signs)for(const t of signs){
    g.save();g.translate(96,256);g.scale(s,t)
    g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(0,73,80,153)
    g.quadraticCurveTo(107,198,64,207);g.quadraticCurveTo(22,207,34,174)
    g.quadraticCurveTo(45,153,59,176);g.stroke()
    g.beginPath();g.moveTo(0,236);g.quadraticCurveTo(32,191,96,238);g.stroke()
    g.restore()
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.wrapS=T.RepeatWrapping;map.anisotropy=8
  return w.mats.gmIronwork=new T.MeshStandardMaterial({name:'Palace ironwork',map,
    roughness:.72,alphaTest:.32,side:T.DoubleSide})
}
function rail(w,f,u,y,d,width,h=1.012,returns=true){
  const n=Math.max(2,Math.round(width/.347)),mat=wrought(w)
  for(const level of [.029,.157,.862,.974])f.box(u,y+h*level,d,width+.045,.041,.046,iron)
  const screen=new T.PlaneGeometry(width,h)
  const uv=screen.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setX(j,uv.getX(j)*n)
  f.solid(u,y+h*.5,d,screen,mat)
  for(let i=0;i<=n;i++){
    const pos=u+width*(i/n-.5)
    f.box(pos,y+h/2,d,i===0||i===n?.047:.021,h,.032,iron)
    if(i===0||i===n){
      f.ball(pos,y+h+.052,d,.059,.063,.059,lead,6)
      if(returns){
        for(const b of [.064,.963])f.box(pos,y+b*h,d/2,.043,.052,d,iron)
        for(let k=1;k<d/.224;k++)f.box(pos,y+h/2,d-.224*k,.025,h,.026,iron)
      }
    }
  }
}

// A rounded end of the box projects round the street corner. The bands,
// panelled apron, rectangular glazing and shaped top lights continue around it.
const panes=[
  [380,121,491,146,491,455,380,439],
  [496,147,576,202,585,480,496,455],
  [588,213,642,268,649,537,594,484]
]
function bracket(f,p,x,y,ornate){
  const side=new T.Shape()
  side.moveTo(0,0);side.lineTo(1.384,0);side.lineTo(1.397,-.24)
  side.quadraticCurveTo(1.374,-.571,.824,-.793)
  side.quadraticCurveTo(.384,-.964,.349,-1.397)
  side.lineTo(.049,-1.36);side.closePath()
  const plate=new T.ExtrudeGeometry(side,{depth:.317,bevelEnabled:false,curveSegments:6})
  f.solid(x+.159,y,0,plate.rotateY(-pi/2),light)
  f.box(x,y-.087,.718,.434,.169,1.44,light)
  f.box(x,y-1.296,.223,.419,.155,.443,stone)
  f.box(x,y-1.419,.188,.312,.087,.328,light)
  if(ornate){
    p(G,[402,511,480,527,482,683,422,689],x,y-.858,1.428,.322,.727,
      {gain:1.475,sx:3,sy:5,relief:(u,v)=>-.496*(1-v)**2+.025*Math.cos(u*6.28)})
    for(const s of signs){
      p(G,[272,594,350,636,393,795,313,765],x+s*.168,y-1.076,.594,.645,.982,
        {gain:1.32,sx:3,sy:3,side:s,mirror:s>0})
      f.solid(x+s*.189,y-.349,.838,new T.TorusGeometry(.135,.036,4,10).rotateY(pi/2),stone)
    }
  }
}
function gallery(w,f,p,lo,hi,bottom,end,detail=true){
  const L=hi-lo,u=(lo+hi)/2,count=Math.max(3,Math.round(L/.81))
  f.box(u,bottom+1.194,.687,L,2.331,1.374,recess)
  for(const [height,depth,h,m] of [[-.202,1.435,.158,light],[-.079,1.503,.091,stone],
    [.019,1.449,.116,light],[.109,1.436,.086,pine],[.858,1.441,.061,pine],
    [1.759,1.424,.053,recess],[2.293,1.441,.099,pine],[2.378,1.513,.073,recess],
    [2.457,1.547,.095,pine]]){
    f.box(u,bottom+height,depth/2,L,h,depth,m)
  }
  for(let i=0;i<count;i++){
    const x=lo+L*(i+.5)/count,ww=L/count
    p(G,panes[i%2],x,bottom+.102,1.388,ww+.002,2.178,{sx:2,sy:5,mirror:!!(i%2),gain:[.63,.793,.743]})
    f.box(x-ww/2,bottom+1.166,1.412,.061,2.229,.093,pine)
    if(detail){
      f.box(x,bottom+.472,1.402,ww*.795,.636,.047,0x204139)
      p(G,[401,338,476,350,477,446,399,437],x,bottom+.156,1.433,ww*.736,.612,
        {gain:[.632,.742,.639],sx:2,sy:2})
      for(const s of signs)f.box(x+s*(ww*.44),bottom+1.951,1.41,.075,.169,.063,pine)
    }
  }
  const supports=Math.round(L/1.486)
  for(let j=0;j<supports;j++){
    const x=lo+L*(j+.5)/supports
    bracket(f,p,x,bottom-.269,detail||j<6)
  }
  // The free end has a full pair of glazed lights looking along the wall.
  if(end){
    const x=end>0?hi:lo
    for(const n of [0,1])p(G,panes[0],x+.014*end,bottom+.103,.367+n*.684,.679,2.164,
      {side:end,gain:.826,sx:2,sy:3})
    for(const z of [.061,.708,1.37])f.box(x,bottom+1.147,z,.063,2.31,.069,pine)
    for(const y of [.861,1.761,2.251])f.box(x,bottom+y,.717,.073,.068,1.406,pine)
  }
}
// At Archbishop Street the bracket is a pair of grotesques. Coordinates in
// the sculptor's frame follow the 733-wide reference, with x centred on the
// spine, v down the bracket and h normal to the sloping underside. A solid
// masonry web behind the relief ties the scrolls to the two return walls.
function archbishopConsole(f,y){
  const chalk=0xe0d3bd,soft=0xcebea6,shade=0xb5a387,cut=0x7e6a50,deep=0x564735
  const web=new T.Shape()
  web.moveTo(-.12,0);web.lineTo(1.356,0);web.lineTo(1.353,-.122)
  web.bezierCurveTo(1.099,-.407,.726,-1.122,.473,-1.508)
  web.lineTo(.286,-1.556);web.lineTo(-.12,-1.576);web.closePath()
  f.solid(.194,y-.251,0,new T.ExtrudeGeometry(web,{depth:.388,bevelEnabled:false,curveSegments:9}).rotateY(-pi/2),light)
  const place=(g,mat)=>f.solid(0,y-.241,1.332,g.scale(.00206,.00206,.00206).rotateX(.518),mat)
  const oval=(x,v,h,a,b,d,m=chalk,k=0,n=9)=>{
    place(new T.SphereGeometry(1,n,Math.max(5,n>>1)).scale(a,b,d).rotateZ(k).translate(x,150-v,h),m)
  }
  // Radius at each control point lets a sleeve turn into a tapering wrist,
  // and lets separate foliage, hair and eyebrow ridges die into the stone.
  const sweep=(pts,m=chalk,n=7)=>{
    const path=new T.CatmullRomCurve3(pts.map(([x,v,h])=>new T.Vector3(x,150-v,h)))
    const g=new T.TubeGeometry(path,n,1,6,false),p=g.attributes.position,norm=g.attributes.normal
    for(let i=0;i<=n;i++){
      const t=path.getUtoTmapping(i/n),k=t*(pts.length-1),j=Math.min(pts.length-2,Math.floor(k))
      const r=pts[j][3]+(pts[j+1][3]-pts[j][3])*(k-j)
      const c=path.getPoint(t)
      for(let a=i*7;a<=i*7+6;a++)
        p.setXYZ(a,c.x+r*norm.getX(a),c.y+r*norm.getY(a),c.z+r*norm.getZ(a))
    }
    g.computeVertexNormals()
    place(g,m)
  }
  const both=(pts,m,n)=>{for(const s of signs)sweep(pts.map(([x,...rest])=>[x*s,...rest]),m,n)}
  const leaf=(x,v,h,a,b,d,angle,m=soft)=>oval(x,v,h,a,b,d,m,angle,8)
  // Two recessed side scrolls under the green box, followed by a pendant
  // scarf and the layered scales between the arms of the upper figure.
  for(const s of signs){
    const outline=new T.Shape()
    outline.moveTo(73,-44);outline.lineTo(107,-43);outline.lineTo(96,-185)
    outline.bezierCurveTo(90,-282,86,-377,118,-409)
    outline.bezierCurveTo(104,-467,82,-471,66,-430)
    outline.bezierCurveTo(34,-369,32,-247,42,-186)
    outline.lineTo(73,-44)
    const edge=new T.ExtrudeGeometry(outline,{depth:41,bevelEnabled:true,bevelThickness:4,bevelSize:4,
      bevelSegments:1,curveSegments:6})
    place(edge.rotateY(s<0?pi:0).translate(0,0,s<0?26:-15),soft)
    oval(94*s,216,7,21,39,35,soft,-s*.23)
    oval(s*91,572,8,24,36,32,shade)
    leaf(s*103,722,-3,34,94,23,s*.04)
  }
  for(let i=0;i<7;i++){
    const v=341+i*24
    sweep([[-53,v,-2,11],[-26,v+8,6,15],[0,v+11,8,15],[26,v+8,6,15],[53,v,-2,11]],i%2?soft:0xd7c8b1,9)
  }
  sweep([[-66,264,25,13],[-43,321,38,19],[-5,338,50,16],[47,316,37,18],[67,263,25,12]],chalk,14)
  sweep([[-9,342,43,11],[-1,374,38,13],[1,418,33,20],[0,446,27,2]],soft)
  sweep([[-6,339,48,11],[2,377,50,15],[-11,398,53,13],[-3,423,37,1]])
  both([[87,317,-4,21],[103,349,17,32],[113,394,28,36],[117,431,51,27]],soft)
  for(const s of signs){
    const roll=new T.TorusGeometry(32,8,5,14).scale(1,1.18,1).rotateX(.462).rotateZ(s*.289)
    place(roll.translate(116*s,-266,49),chalk)
    oval(116*s,421,46,30,38,18,shade)
    oval(116*s,496,92,11,21,12,chalk,s*.12)
    for(let j=0;j<4;j++){
      const a=107+5.6*j,b=529+8*Math.sin(j*.9)
      sweep([[a*s,501,92,4.1],[(a+4)*s,518,95,3.7],[(a+6)*s,b,101,2.5]],chalk,4)
    }
  }
  both([[115,406,53,22],[116,435,63,21],[114,480,86,12],[116,493,91,9]])
  both([[111,481,89,6],[106,496,96,5],[111,510,101,3]])
  // The bent limbs below frame the small belly and the second head.
  oval(0,674,8,89,132,40,soft)
  oval(0,716,28,64,61,30,0xd7c8b1)
  oval(0,704,57,6,4,2,shade)
  both([[64,675,4,26],[97,619,22,23],[146,580,25,28],[123,556,24,24],[96,548,11,18]],chalk,12)
  for(const s of signs){
    oval(s*35,610,29,42,42,29,soft)
    for(let i=0;i<4;i++)leaf(s*(115+4*i),676+i*12,-8,11,50,13,s*(.28-.13*i))
  }
  oval(0,548,29,52,52,27,soft)
  for(let i=0;i<6;i++){
    const a=52-Math.abs(2-i)*7,v=516+i*13
    both([[0,v+17,54,4],[a*.42,v+7,57,7],[a*.72,v+6,49,7],[a,v-4,32,1]],chalk)
  }
  // Both masks have modelled sockets, eyelids, a raised nose and open lips.
  // The tongue and swept curls belong to the high mask only.
  function mask(v,high){
    const mid=high?-8:4,k=high?.932:1,h=high?53:42
    const bar=(p,m,n)=>sweep(p.map(([x,y,z,r])=>[mid+x*k,v+y*k,h+z,r*k]),m,n)
    const pair=(p,m,n)=>{for(const s of signs)bar(p.map(([x,...a])=>[x*s,...a]),m,n)}
    const ball=(x,y,z,a,b,d,m,t=0)=>oval(mid+x*k,v+y*k,h+z,a*k,b*k,d,m,t,12)
    ball(0,11,-11,74,83,55,soft)
    ball(0,47,6,54,45,36,soft)
    ball(0,78,23,26,15,18,chalk)
    for(const s of signs){
      ball(s*42,24,18,28,22,17,0xd7c9b2,s*.43)
      ball(s*30,0,31,18,12,6,cut)
      ball(s*30,1,36,10,9,7,chalk)
      ball(s*30,0,42,4.9,4.9,2.6,shade)
      ball(s*30,0,44,2.9,3.2,1.9,cut)
      ball(s*12,33,48,9,7,10,chalk)
      ball(s*11,37,55,4.8,2.6,3.1,cut,s*.22)
      if(high){
        ball(s*68,12,-4,16,23,13,soft,-s*.4)
        ball(s*71,8,6,6,12,3,shade,-s*.4)
      }
    }
    pair([[10,1,42,2],[29,-6,45,3.5],[48,1,33,2]],chalk)
    pair([[11,1,42,2],[29,9,42,3],[48,1,32,1]],soft)
    pair([[1,-8,41,8],[24,-17,44,10],[45,-13,37,9],[62,-3,21,3]],chalk)
    pair([[13,35,43,4],[23,49,41,6],[30,64,31,1]],soft)
    bar([[0,-14,35,8],[0,13,44,10],[0,29,56,12],[0,36,51,5]])
    if(high){
      ball(0,54,41,23,13,6,cut)
      pair([[0,48,48,3],[9,45,47,5],[22,47,42,3]],chalk)
      pair([[0,75,42,4],[11,71,46,4],[23,47,41,3]],chalk)
      ball(0,60,52,12,14,7,chalk)
      bar([[0,51,58,1],[0,58,60,1.2],[0,66,59,.5]],shade)
      for(let i=-3;i<=3;i++){
        const a=i*19,b=-67+3.42*i*i
        ball(a,b,13,23,22,21,soft)
        bar([[a+6,b+13,19,7],[a-11,b+9,28,9],[a-13,b-6,34,9],[a+4,b-11,39,8],[a+10,b,41,6],[a,b+3,44,2]],chalk,12)
      }
    }else{
      pair([[0,53,45,6],[10,54,45,6],[20,63,41,3]],deep)
      pair([[0,46,48,4],[11,47,47,5],[21,60,42,3]],chalk)
      pair([[0,61,46,5],[10,61,44,5],[20,65,41,2]],chalk)
      for(let j=0;j<4;j++){
        const a=-17-j*10
        pair([[0,a-9,42,5],[27,a-14,38,8],[52,a-10,29,7],[71,a+8,14,4]],chalk,10)
      }
      pair([[64,-10,7,7],[99,-26,13,15],[118,-49,18,8],[109,-55,21,3]],soft)
      bar([[-17,-56,24,3],[0,-61,36,12],[10,-54,43,8],[3,-46,41,3]],chalk)
    }
  }
  mask(237,true)
  mask(846,false)
  // Rosette chain follows the U-shaped bottom edge of the corbel.
  both([[103,819,1,21],[105,868,13,19],[89,918,15,18],[40,954,17,24],[0,962,14,22]],soft,11)
  for(let j=-3;j<=3;j++){
    const a=j*.462,x=108*Math.sin(a),v=841+122*Math.cos(a),size=1-Math.abs(j)*.093
    for(let k=0;k<6;k++){
      const p=k*pi/3+j*.47
      leaf(x+size*19*Math.cos(p),v+size*19*Math.sin(p),29,10*size,16*size,13*size,-p,chalk)
    }
    oval(x,v,30,16*size,16*size,12*size,shade)
    sweep([[x-8,v+4,39,4],[x,v+11,39,6],[x+10,v,40,5],[x,v-7,42,4],[x-2,v+2,41,2]],chalk,10)
    if(j!==0)leaf(x*1.17,v+9,4,14,36,10,j*.268)
  }
  leaf(1,983,3,14,31,17,.26)
}
function curvedGallery(w,f,side,bottom){
  const x=side===1?f.L:0,a=side===1?-.048:-pi/2-.048
  const band=(r,h,y,m)=>f.solid(x,bottom+y,0,new T.CylinderGeometry(r,r,h,20,1,false,a,pi/2+.096),m)
  band(1.412,.155,-.2,light);band(1.508,.087,-.084,stone);band(1.448,.105,.011,light)
  band(1.37,2.306,1.177,recess)
  for(const [r,h,y] of [[1.447,.091,.12],[1.445,.079,.86],[1.422,.069,1.76],[1.456,.074,2.291],
    [1.527,.063,2.376],[1.555,.096,2.453]])band(r,h,y,pine)
  // Rotate the glazing patches into each facet. Only the Old Theatre
  // console carries the cross photographed on that corner.
  const at=angle=>{
    const s=Math.sin(angle),c=Math.cos(angle)
    return {solid:(u,y,d,g,m)=>f.solid(x+u*c+d*s,y,-u*s+d*c,g.rotateY(angle),m)}
  }
  const N=4
  for(let i=0;i<N;i++){
    const frame=at((i+.5)*pi/(2*N)*side),paint=survey(w,frame)
    paint(G,panes[0],0,bottom+.091,1.378,.571,2.213,{sx:5,sy:6,gain:.808,
      relief:(s,t)=>.033*(1-(s*2-1)**2)})
    frame.solid(-.272,bottom+1.171,1.389,new T.BoxGeometry(.042,2.239,.08),pine)
  }
  const diagonal=at(pi/4*side),q=survey(w,diagonal)
  if(side===-1){archbishopConsole(diagonal,bottom);return}
  diagonal.solid(0,bottom-.742,.698,new T.BoxGeometry(.474,.884,1.267),light)
  q(G,[398,490,486,500,497,781,408,773],0,bottom-1.467,1.485,.534,1.192,
    {sx:7,sy:10,gain:1.516,relief:(s,t)=>-.314*(1-t)**3+.071*Math.sin(pi*s)})
  diagonal.solid(0,bottom-1.442,.295,new T.BoxGeometry(.478,.269,.633),stone)
}

function shaft(f,p,x,b,cap){
  // Each shaft has a fluted drum between rough rings. The lighting from
  // the normal of the flutes stays continuous around the circular profile.
  const low=b+1.09,high=cap-.349,dy=high-low,rad=.319
  const xyz=[],uv=[],idx=[],N=54
  for(let j=0;j<=2;j++)for(let i=0;i<=N;i++){
    const t=j/2,a=2*pi*i/N,r=rad*(1.031-t*.092+(i%3===0?.032:-.027))
    const s=Math.sin(a)
    xyz.push(r*s,t*dy,r*Math.cos(a))
    uv.push((1240+75*t+s*(54-10*t))/3840,1-(2168-816*t)/2560)
    if(i<N&&j<2){
      const k=j*(N+1)+i
      idx.push(k,k+1,k+N+1,k+N+1,k+1,k+N+2)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals();f.solid(x,low,.786,g,F)
  for(let j=0;j<6;j++){
    const y=low+(.125+j*.154)*dy
    f.column(x,y,.786,.348,.364,.205,light,13)
    f.column(x,y-.113,.786,.362,.352,.055,stone,13)
    f.column(x,y+.106,.786,.352,.367,.053,stone,13)
  }
  f.column(x,low,.786,.357,.402,.149,light,16)
  f.column(x,low+.106,.786,.367,.378,.081,stone,16)
  f.column(x,high+.103,.786,.411,.297,.224,light,16)
  f.box(x,high+.257,.786,.827,.17,.842,light)
  p(F,[1242,1254,1412,1256,1385,1332,1260,1326],x,high-.036,1.214,.809,.366,
    {gain:1.135,sx:5,sy:3,relief:(s,t)=>-.101*(1-t)*Math.cos(pi*s)**2})
}

function entrance(w,f,p,x,datum,open){
  const b=f.grade(x),spring=datum+4.361,bal=datum+7.612,r=1.411
  const h=spring-b,cap=bal-.998
  f.box(x,b+.033,.372,3.356,.119,.813,stone)
  // Each portal sits behind its own projecting stone reveal. A view of
  // Neptune's Court fills the open arch between the masonry and lantern.
  const hole=2*r
  f.box(x,b+h/2,.046,hole+.078,h,.074,0x24211b)
  if(open){
    p(D,[506,116,739,113,740,586,508,590],x,b+.042,.092,hole+.017,h+r-.035,
      {sx:26,sy:11,outer:t=>(h+r*arc(t))/(h+r),gain:1.275})
    for(const s of signs){
      const xx=x+s*(r-.008)
      f.box(xx,b+h*.5,.253,.049,h,.328,recess)
      f.box(xx,b+h*.5,.384,.095,h,.074,pine)
      f.box(xx,b+1.221,.444,.041,.399,.032,brass)
    }
  }else{
    p(F,[1712,1403,2174,1401,2238,2434,1675,2437],x,b+.047,.145,hole+.027,h+r-.025,
      {sx:28,sy:14,outer:t=>(h+r*arc(t))/(h+r),gain:1.295})
    f.box(x,b+h*.5,.178,.042,h,.097,pine)
    for(let j=0;j<4;j++)for(let k=0;k<6;k++){
      const xx=x+(j-1.5)*.687,yy=b+.571+k*.619
      f.box(xx,yy,.164,.467,.444,.05,pine)
      p(F,[1855,2172,1916,2172,1917,2255,1852,2256],xx,yy-.21,.192,.456,.421,
        {sx:2,sy:2,gain:1.225,mirror:j%2===0})
    }
  }
  for(const s of signs){
    const u=x+s*2.911
    f.box(x+s*1.567,b+h*.5,.244,.308,h,.469,light)
    f.box(x+s*1.661,b+h*.5,.446,.055,h,.179,stone)
    f.box(u,(b+cap)/2,.185,2.325,cap-b,.347,stone)
    for(let j=0;j<15;j++){
      const dy=(cap-b)/15
      f.box(u,b+(j+.5)*dy,.318,2.377,dy-.039,.297,light)
    }
    f.box(u,b+.488,.64,2.233,1.073,1.326,light)
    f.box(u,b+1.009,.614,2.288,.134,1.416,stone)
    p(F,[1103,2287,1547,2286,1534,2493,1055,2517],u,b+.013,1.318,2.219,.94,
      {gain:1.164,sx:4,sy:3,mirror:s>0})
    for(const a of [2.381,3.476])shaft(f,p,x+s*a,b,cap)
    f.box(u,bal-.646,.697,2.371,.726,1.44,light)
    p(F,[1274,1116,1554,1116,1564,1230,1253,1234],u,bal-.977,1.43,2.371,.627,
      {sx:7,sy:3,gain:1.163,mirror:s>0})
    f.box(u,bal-.318,.777,2.652,.271,1.622,stone)
    f.box(u,bal-.129,.816,2.773,.159,1.757,light)
    w.block(...f.at(u,.616),2.275,1.42,f.yaw)
  }
  curved(f,x,spring,.097,r-.011,r-.004,.301,.362,light)
  curved(f,x,spring,.419,r+.22,r+.219,.068,.117,stone)
  curved(f,x,spring,.389,r-.011,r-.008,.065,.092,stone)
  f.box(x,spring+r+.187,.402,.344,.538,.422,light)
  f.box(x,bal-.682,.543,3.719,.677,1.125,stone)
  p(F,[1576,1156,2285,1158,2291,1261,1569,1264],x,bal-.995,1.116,3.572,.615,{sx:8,sy:3,gain:1.139})
  f.box(x,bal-.297,.614,3.844,.263,1.338,light)
  f.box(x,bal-.102,.665,3.744,.165,1.421,stone)
  rail(w,f,x,bal,1.369,3.745,1.006,false)
  for(const s of signs){
    rail(w,f,x+s*3.032,bal,1.658,2.395,1.029)
    f.box(x+s*1.863,bal+1.653,1.598,.036,1.335,.035,iron)
    tube(f,x+s*1.862,bal+2.197,.109,[[0,0,0],[0,.385,.263],[0,.511,.758],
      [0,.371,1.329],[0,-.015,1.496]],.019,iron,10)
  }
}

function sentry(f,x,b,d){
  const navy=0x172036,boot=0x121823,white=0xfffaeb,skin=0xb9805e
  // Elliptical sections give the coat a fitted waist and a flared skirt.
  const tailor=(centre,profile,mat)=>{
    const g=new T.LatheGeometry(profile.map(([y,r])=>new T.Vector2(r,y)),12)
    g.scale(1,1,.658)
    f.solid(centre,b,d,g,mat)
  }
  for(const s of signs){
    const leg=x+s*.102
    f.box(leg,b+.061,d+.051,.133,.112,.233,boot)
    f.ball(leg,b+.078,d+.136,.069,.054,.111,boot,7)
    f.column(leg,b+.387,d,.094,.067,.643,navy,8)
    f.box(leg+s*.074,b+.337,d,.011,.432,.016,0x97282a)
    f.column(x+s*.211,b+1.169,d,.071,.054,.533,navy,9)
    f.ball(x+s*.195,b+1.395,d,.089,.095,.08,navy,7)
    f.box(x+s*.188,b+1.481,d,.102,.014,.104,brass)
    f.column(x+s*.221,b+.902,d,.059,.054,.067,white,7)
    f.ball(x+s*.214,b+.841,d+.018,.054,.077,.053,white,7)
  }
  tailor(x,[[.458,.22],[.518,.218],[1.027,.169],[1.142,.167],[1.321,.204],
    [1.429,.223],[1.485,.109],[1.503,.086]],navy)
  f.column(x,b+1.502,d,.064,.076,.114,skin,8)
  tailor(x,[[1.452,.094],[1.524,.086]],navy)
  for(const s of signs)for(let k=0;k<5;k++){
    f.ball(x+s*.075,b+.938+.102*k,d+.137,.012,.012,.008,brass,5)
  }
  tailor(x,[[1.067,.182],[1.122,.183]],white)
  f.box(x,b+1.097,d+.13,.081,.061,.023,brass)
  f.ball(x,b+1.624,d+.011,.103,.134,.103,skin,9)
  f.ball(x,b+1.628,d+.107,.014,.022,.021,skin,5)
  for(const s of signs){
    f.ball(x+s*.099,b+1.623,d+.01,.018,.028,.017,skin,5)
    f.ball(x+s*.04,b+1.65,d+.107,.012,.006,.007,boot,5)
    f.box(x+s*.04,b+1.672,d+.101,.041,.006,.013,boot)
  }
  f.box(x,b+1.578,d+.109,.043,.008,.008,0x623c31)
  f.ball(x,b+1.732,d,.127,.113,.136,white,10)
  f.solid(x,b+1.698,d+.023,new T.CylinderGeometry(.144,.149,.024,15).scale(.963,1,1.146),white)
  f.column(x,b+1.711,d,.129,.133,.03,navy,12)
  f.column(x,b+1.85,d,.009,.029,.057,brass,7)
  f.ball(x,b+1.74,d+.135,.019,.026,.009,brass,5)
  f.column(x-.243,b+.43,d+.061,.018,.011,.852,0xdad9ce,7)
  f.box(x-.244,b+.763,d+.059,.118,.019,.034,brass)
}
function post(w,f,p,u){
  const y=w.ground(...f.at(u,.977)),navy=0x223144,trim=0x394658
  f.box(u,y+.052,.837,1.143,.12,1.094,navy)
  f.box(u,y+1.208,.343,.996,2.197,.086,navy)
  f.box(u,y+1.135,.416,.886,2.058,.055,0x8f8771)
  for(const s of signs){
    f.box(u+s*.468,y+1.178,.829,.108,2.195,.976,navy)
    f.box(u+s*.45,y+1.158,1.302,.136,2.132,.09,trim)
    for(let j=0;j<12;j++)f.box(u+s*.522,y+.176+j*.171,.813,.022,.022,.941,trim)
  }
  curved(f,u,y+1.849,1.226,.383,.289,.091,.094,navy,12)
  f.box(u,y+2.212,.838,1.126,.139,1.146,navy)
  pitched(f,u,y+2.273,.209,1.182,.489,1.248,navy)
  p(D,[119,369,225,369,225,419,119,419],u,y+2.237,1.468,1.145,.506,
    {sx:16,sy:3,outer:t=>1-Math.abs(t*2-1),gain:1.217})
  for(const s of signs)f.box(u+s*.298,y+2.513,.851,.805,.068,1.246,trim,-s*.687)
  sentry(f,u,y+.111,1.164)
  w.block(...f.at(u,.881),1.118,1.207,f.yaw)
}
function chains(w,f,u){
  const points=[-8.223,-6.569,-4.906,-3.234,-1.988,1.988,3.234,4.906,6.569,8.223]
  for(let i=0;i<points.length;i++){
    const x=u+points[i],d=2.068+.09*Math.cos(i*.765),yy=w.ground(...f.at(x,d))
    f.column(x,yy+.322,d,.023,.037,.631,iron,8)
    f.column(x,yy+.052,d,.061,.119,.105,iron,8)
    f.column(x,yy+.524,d,.046,.043,.038,iron,9)
    f.ball(x,yy+.643,d,.048,.054,.048,iron,7)
    if(i===0)continue
    const diff=points[i-1]-points[i],z=.09*Math.cos((i-1)*.765)-.09*Math.cos(i*.765)
    const drop=i===5?.149:.247
    tube(f,x,yy+.519,d,[[0,0,0],[diff*.249,-drop*.744,z*.249],[diff/2,-drop,z/2],
      [diff*.751,-drop*.744,z*.751],[diff,0,z]],i===5?.018:.011,i===5?0x9b2a26:iron)
  }
  w.fence(...f.at(u-8.223,2.07),...f.at(u+8.223,2.07),.281)
}

function tablets(w,f,p,b){
  const panels=[10.04,14.08,37.2,41.76,45.37,49.93]
  for(const [i,x] of panels.entries()){
    const wide=i===3,width=wide?1.612:1.056,h=wide?1.181:1.361
    // The top moulding clears the run of window sills above the tablets.
    const y=b+1.844
    f.box(x,y+.5*h,.112,width+.134,h+.137,.187,0xe1dcd1)
    f.box(x,y+.5*h,.207,width-.021,h-.018,.035,0xf0ece1)
    for(const s of signs){
      f.box(x+s*width/2,y+h/2,.206,.049,h+.072,.073,0xddd7ca)
      f.box(x,y+h/2+s*h/2,.212,width+.06,.046,.071,0xeee7d8)
    }
    if(i===1||i===2){
      const coords=i===1?[345,1767,498,1765,449,1977,283,1982]:[3328,1721,3489,1717,3542,1921,3383,1929]
      p(F,coords,x,y,.232,width,h,{sx:6,sy:6,gain:1.207})
    }else{
      // Only the plaques legible in the licensed photograph carry text.
      // Relief on the other stones stands in for inscriptions and heraldry.
      if(wide){
        curved(f,x,y+h,.119,.315,.195,.092,.118,light,12)
        f.box(x,y+h+.074,.196,.597,.169,.067,0xe8dfcd)
      }
      for(const s of signs)f.ball(x+s*.039,y+h*.853,.24,.041,.063,.015,brass,5)
      for(let j=0;j<11;j++){
        const len=j===0?.42:Math.min(.81,.6+.189*Math.sin(j*1.294+i))
        f.box(x,y+h*(.722-.058*j),.23,len*width,.014,.01,0x7c766b)
      }
    }
  }
}

function flags(w,f,top){
  const mast=8.386,offset=f.L/2
  for(const s of signs){
    const u=offset+s*1.841
    f.column(u,top+mast/2,-1.056,.059,.097,mast,0xe5e0d1,11)
    f.column(u,top+.803,-1.056,.091,.19,1.596,iron,9)
    f.ball(u,top+mast,-1.056,.102,.108,.101,brass,7)
  }
  const source=w.scene.getObjectByName('Maltese flag')
  if(!source)return
  const cloth=new T.PlaneGeometry(1,1,26,14),{position,uv}=cloth.attributes
  const flag=new T.Mesh(cloth,source.material)
  const [x,z]=f.at(offset-1.841,-1.056)
  flag.name='Grand Master’s Palace • national flag';flag.position.set(x,top+mast-.155,z)
  flag.rotation.y=f.yaw;flag.castShadow=true;flag.receiveShadow=true
  w.scene.add(flag)
  const wave=t=>{
    for(let i=0;i<position.count;i++){
      const u=uv.getX(i),v=uv.getY(i),s=2.817*t-u*9.447+v*1.176
      const fold=(.295*Math.sin(s)+.118*Math.sin(2*s-.63*v)+.033*Math.sin(s*4))*Math.sqrt(u)
      position.setXYZ(i,-3.419*u+.076*u*Math.cos(s),2.329*(v-1)-.589*u*u+.099*u*Math.cos(s),
        -.944*u+fold+.121*u*Math.sin(.932*t))
    }
    position.needsUpdate=true;cloth.computeVertexNormals()
  }
  wave(0);cloth.boundingSphere=new T.Sphere(new T.Vector3(-1.634,-1.433,-.44),3.193)
  w.tick(wave)
}

// Rear entrance to the former armoury on Merchants Street. The projecting
// wrought balcony, segmental pediment and barred lower lights are distinct
// from the two large ceremonial portals on the square.
function merchants(w,f,p,top){
  const x=f.L*.5,y=f.grade(x),floor=top-7.614,r=1.13,spring=floor-2.153
  const h=spring-y
  f.box(x,y+h/2,.089,2.274,h,.168,recess)
  p(F,[1712,1403,2174,1401,2238,2434,1675,2437],x,y+.033,.182,2*r,h+r-.028,
    {sx:21,sy:7,outer:t=>(h+r*arc(t))/(h+r),gain:1.182})
  for(const s of signs){
    const q=x+s*1.795
    for(let i=0;i<14;i++){
      const h=(floor-y-.586)/14
      f.box(q,y+h*(i+.5),.241,1.168,h-.022,.488,light)
    }
    f.box(q,y+.397,.335,1.346,.891,.659,light)
    f.box(q,floor-.623,.338,1.419,.319,.684,stone)
    f.box(x+s*1.071,floor+2.046,.185,.318,4.117,.295,light)
  }
  curved(f,x,spring,.198,r,r,.362,.288,light)
  f.box(x,spring+r+.151,.527,.318,.465,.273,light)
  f.box(x,floor-.209,.612,5.201,.374,1.243,light)
  rail(w,f,x,floor,1.213,4.942)
  shutters(f,p,x,floor,1.427,3.773,false,true)
  curved(f,x,floor+4.323,.162,1.535,.856,.196,.235,light)
  w.block(...f.at(x,.321),4.719,.713,f.yaw)
  for(const s of signs)for(let i=1;i<=7;i++){
    const u=x+s*(i*.0658*f.L+.911)
    shutters(f,p,u,floor,1.279,3.38,i===3&&s<0,true)
    shutters(f,p,u,f.grade(u)+1.634,1.249,1.921,false,false,true)
  }
}

function sideElevation(w,f,top,west){
  const p=survey(w,f),floor=top-7.613
  stonework(f,p,top,false)
  const n=west?16:15
  for(let i=0;i<n;i++){
    const x=(i+.484)*f.L/n
    if(west||i>2){
      shutters(f,p,x,floor-3.619,1.177,1.986,false,false,!west)
      if(west&&i%3!==1)basement(f,p,x,f.grade(x)+.489)
    }
    if(i%2===0||(!west&&i<6))shutters(f,p,x,floor,1.366,3.373,false,true)
  }
  if(west)gallery(w,f,p,0,f.L-.492,floor,1,false)
  else gallery(w,f,p,f.L-7.347,f.L,floor,-1,false)
}

export function mastersPalace(w,f,top,west,east,rear){
  const p=survey(w,f),datum=top-15.4,bal=top-7.613
  stonework(f,p,top,true)
  for(const [i,x] of spans.entries()){
    const portal=gates.includes(x),covered=x<13.65||x>66.743
    shutters(f,p,x,bal+.013,1.337,3.614,false,true)
    if(!portal&&!covered){
      f.box(x,bal-.067,.237,2.019,.147,.458,light)
      rail(w,f,x,bal,.472,1.919,.982)
    }
    if(!portal&&i!==1){
      shutters(f,p,x,datum+3.384,1.177,1.978,i===5||i===6)
      if(![2,7,12].includes(i))basement(f,p,x,datum+.923,i===0||i===3)
    }
  }
  for(const [i,u] of gates.entries())entrance(w,f,p,u,datum,i===0)
  for(const s of signs)post(w,f,p,gates[0]+s*5.396)
  chains(w,f,gates[0])
  tablets(w,f,p,datum)
  gallery(w,f,p,0,13.228,bal,1)
  gallery(w,f,p,66.738,f.L,bal,-1)
  curvedGallery(w,f,-1,bal);curvedGallery(w,f,1,bal)
  flags(w,f,top)
  if(west)sideElevation(w,west,top,true)
  if(east)sideElevation(w,east,top,false)
  if(rear){
    const back=survey(w,rear)
    stonework(rear,back,top,false)
    merchants(w,rear,back,top)
  }
}
