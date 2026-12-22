import * as T from 'three'
import {surface} from './storefront.js'

// St Dominic runs downhill on the School of Art side and uphill on the
// opposite side. At St Anne the low doors are on the same central strip.
// Door coordinates are metres from the start of the respective OSM edge.
const school=298475114,strip=298475118,point=298475102
const cuts=new Map([
  [school+'-5',[[10.44,1.33,.51,2.89],[16.26,1.116,.35,2.33],[20.207,2.56,.58,2.879]]],
  [school+'-1',[[2.109,1.199,.429,2.426],[4.637,1.028,.332,2.692],[7.349,1.223,.506,2.716],
    [9.817,1.22,.364,2.485],[12.748,1.144,.577,2.491],[16.499,1.215,.446,2.329]]],
  [strip+'-2',[[2.819,1.324,.435,2.456],[6.981,1.351,.492,2.671],[10.181,1.108,.472,2.445],
    [13.199,1.148,.291,2.455],[16.358,1.188,.336,2.467],[19.86,1.257,.384,2.464],
    [23.697,1.138,.487,2.471],[25.985,1.155,.34,2.389],[29.656,1.226,.298,2.376],
    [32.79,1.091,.349,2.341],[36.721,1.182,.287,2.462],[40.847,1.228,.369,2.452]]],
  [strip+'-0',[[3.064,1.189,.379,2.472],[7.595,1.158,.357,2.376],[12.084,1.127,.39,2.453],
    [16.132,1.254,.258,2.531],[20.394,1.221,.221,2.441],[23.226,1.443,.162,2.466],
    [26.425,1.14,.219,2.341],[29.494,1.167,.287,2.354],[32.604,1.154,.228,2.312],
    [35.879,1.168,.348,2.542],[38.645,1.229,.219,2.527]]],
  [strip+'-1',[[2.410,1.222,.383,2.728],[6.034,1.211,.363,2.482],[10.958,1.323,.403,2.699]]],
  [strip+'-3',[[2.803,1.244,.424,2.54],[6.351,1.32,.493,2.603],[10.46,1.418,.384,2.68]]],
  [point+'-1',[[21.786,1.18,.39,2.5],[25.808,1.182,.449,2.387],[29.32,1.102,.374,2.382],
    [33.261,1.162,.296,2.404],[37.238,1.074,.318,2.422],[40.446,1.177,.376,2.646]]]
].map(([k,a])=>[k,a.map(([centre,width,depth,height])=>({centre,width,depth,height}))]))
export function bullStepsCuts(id,edge){return cuts.get(id+'-'+edge)}
const S=[-1,1],stone='stone',pale='light',old='dark',pi=Math.PI
const lead=0x48474d,metal=0x252829,black=0x1f2222,copper=0x805c46,paint=0xe2dfd2,base=0xc0b292
const jade=0x367d7c,lagoon=0x267d94,azure=0x306d94,aqua=0x7eaaa5,sage=0x869897,blue=0x516f80
const walnut=0x594439,red=0x993322,ochre=0xb07028,brass=0xb49b6d,teal=0x205469,ink=0x23302e
const pic=q=>['bs-box',500,669,q]
const stoneGlass=pic([130,49,149,44,148,126,131,126]),reflection=pic([396,23,405,35,405,68,397,59])
const darkGlass=['bn-oriel',960,1285,[184,863,210,856,209,905,181,910]]
const sash=['bn-panels',747,1000,[315,449,327,455,327,501,315,496]]
const glass=[stoneGlass,darkGlass,sash,reflection]
const numbers=[29,31,32,33,88,89,94,95,97,100,101]
function enamel(f,u,y,d,n){
  const {w}=f
  if(!w.mats.bullPlates){
    const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
    canvas.width=128;canvas.height=96*numbers.length
    c.fillStyle='#e6ddcc';c.fillRect(0,0,128,canvas.height)
    c.textBaseline='middle';c.textAlign='center';c.font='bold 55px Georgia,serif';c.fillStyle=c.strokeStyle='#243950';c.lineWidth=3
    numbers.forEach((k,i)=>{c.strokeRect(5,96*i+7,118,82);c.fillText(k,64,i*96+52)})
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    w.mats.bullPlates=new T.MeshLambertMaterial({map,name:'St Anne and St Dominic · number tiles'})
  }
  const g=new T.PlaneGeometry(.171,.123),uv=g.attributes.uv,i=numbers.indexOf(n)
  for(let k=0;k<4;k++)uv.setY(k,1-(i+.985-.97*uv.getY(k))/numbers.length)
  f.bar(u,y,d,.176,.129,.024,base);f.solid(u,y,d+.013,g,w.mats.bullPlates)
}
function frame(f,u,y,d,b,h,t,c){
  for(const s of S){
    f.bar(u+s*(b-t)/2,y+h/2,d,t,h,t,c)
    f.bar(u,y+t/2+(1+s)*(h-t)/2,d,b-t,t,t,c)
  }
}
function tube(f,path,r,c){
  const v=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(v,path.length*2,r,5),c)
}
function arc(f,x,y,d,b,r,t,depth,c){
  const a=new T.Shape()
  a.absellipse(0,0,b/2+t,r+t,0,pi,false,0)
  a.lineTo(-b/2,0);a.absellipse(0,0,b/2,r,pi,0,true,0);a.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(a,{depth,bevelEnabled:false,curveSegments:9}),c)
}
function arch(f,x,y,b,r,c){
  f.solid(x,y,.034,new T.CircleGeometry(.5,24,0,pi).scale(b,2*r,1),ink)
  arc(f,x,y,.026,b,r,.15,.138,c)
  arc(f,x,y,.156,b+.067,r+.033,.041,.039,pale)
  for(let k=1;k<9;k++){
    const a=k*pi/9,U=b*.495*Math.cos(a),Y=r*Math.sin(a)
    f.bar(x+U/2,y+Y/2,.063,.019,Math.hypot(U,Y),.028,metal,Math.atan2(-U,Y))
  }
  f.bar(x,y,.061,b+.076,.048,.081,metal)
}
function cap(f,x,y,b,d=.26){
  f.box(x,y-.127,d*.32,b-.136,.088,d*.65,stone)
  f.box(x,y-.061,d*.417,b-.075,.059,d*.86,pale)
  f.box(x,y-.004,d*.479,b,.072,d,stone)
}
function bracket(f,x,y,d,h=.578,m=stone){
  const s=new T.Shape()
  s.moveTo(0,0);s.lineTo(d,0);s.lineTo(d,-h*.23)
  s.bezierCurveTo(.978*d,-h*.5,.52*d,-h*.391,.435*d,-h*.711)
  s.bezierCurveTo(.387*d,-h,.28*d,-h,.15*d,-h);s.lineTo(0,-h);s.closePath()
  f.solid(x+.111,y,0,new T.ExtrudeGeometry(s,{depth:.222,curveSegments:4,bevelEnabled:false}).rotateY(-pi/2),m)
  f.box(x,y-.043,d*.5,.283,.105,d+.028,m)
}
function pipe(f,u,h,c=0x766450){
  const y=f.grade(u)-.268
  f.column(u,(y+h)/2,.113,.048,.048,h-y,c)
  for(let a=y+.653;a<h;a+=2.301)f.column(u,a,.113,.066,.066,.066,0x817867)
}
function ac(f,u,y,c=0xd0d0c9){
  f.bar(u,y,.281,.679,.536,.392,c)
  f.bar(u-.059,y,.493,.483,.456,.036,lead)
  for(let j=-5;j<=5;j++)f.bar(u-.059,y+j*.04,.521,.487,.013,.026,c)
  for(const s of S)f.bar(u+s*.277,y-.298,.24,.045,.062,.552,lead)
  tube(f,[[u+.288,y,.169],[u+.441,y-.045,.159],[u+.375,y-.431,.122],[u+.304,y-.502,.115]],.027,c)
}
function vent(f,x,y,b,h,c=metal,bars=true,d=.054){
  f.bar(x,y+h/2,d,b,h,.054,ink)
  frame(f,x,y,d+.052,b+.042,h+.063,.045,c)
  const n=Math.max(4,Math.round((bars?b:h)/(bars?.142:.077)))
  for(let i=1;i<n;i++){
    if(bars)f.bar(x+b*(i/n-.5),y+h/2,d+.068,.022,h,.029,c)
    else f.bar(x,y+h*i/n,d+.066,b-.024,.052,.038,c)
  }
  if(bars)for(const a of [.263,.715])f.bar(x,y+a*h,d+.067,b,.022,.027,c)
}
function fret(f,x,y,d,b,h,c=metal){
  for(const s of S)for(const t of S){
    const v=Math.min(h*.24,b*.19)
    f.bar(x+s*(b*.23),y+h*(.5+.225*t),d,.014,Math.hypot(.458*b,h*.45),.016,c,s*t*Math.atan(b*.458/(.45*h)))
    f.solid(x+s*(b*.5-v-.016),y+h/2+t*(h*.5-v-.022),d,new T.TorusGeometry(v,.009,4,9,5.614).rotateZ(s*t*.785),c)
  }
}
function door(f,i,c,type='',n=0){
  const {centre:x,width:b,height:h,depth:k}=f.cuts[i],g=f.grade(x),y=g+.128,d=.055-k
  const round=type==='arch',stained=type==='fret',modern=type==='single'||type==='blue'
  const hi=h-.129-(stained||type==='blue'?.39:0)
  f.box(x,y-.135,.069-k*.5,b+.131,.27,k+.302,pale)
  f.w.block(...f.at(x,.119),b+.231,.291,f.yaw)
  for(const s of S){
    f.box(x+s*b*.501,g+h/2,-k/2,.042,h,k+.059,stone)
    if(round)f.box(x+s*(b+.169)*.5,g+h/2,.061,.173,h+.046,.164,pale)
  }
  f.box(x,g+h+.014,-k/2,b+.043,.046,k+.046,stone)
  f.bar(x,g+h/2,d,b,h,.079,black)
  f.bar(x,y+hi/2,d+.052,b-.021,hi,.061,c)
  frame(f,x,y,d+.108,b,hi,.053,c)
  if(modern){
    const t=x-.173*b
    f.bar(t,y+hi*.5,d+.102,.046,hi,.062,c)
    f.bar(t-.149*b,y+.623*hi,d+.098,.153*b,hi*.534,.015,0x78817a)
    frame(f,t-.149*b,y+.357*hi,d+.122,.184*b,hi*.55,.03,c)
    for(const [a,bottom,W,H] of [[-.328,.077,.182,.247],[.149,.077,.52,.321],[.149,.448,.52,.46]])
      frame(f,x+b*a,y+bottom*hi,d+.107,b*W,H*hi,.034,c)
    if(type==='blue'){
      f.solid(x+.156*b,y+hi*.552,d+.135,new T.TorusGeometry(.165,.039,7,18),c)
      f.ball(x+.156*b,y+hi*.552,d+.181,.063,.064,.067,black)
    }else f.bar(x+.158*b,y+.401*hi,d+.159,b*.291,.025,.039,brass)
  }else if(type!=='flush'){
    f.bar(x,y+hi*.5,d+.094,.035,hi,.043,black)
    for(const s of S){
      const u=x+s*.24*b
      for(const [a,v]of [[.083,.185],[.761,.165]])frame(f,u,y+hi*a,d+.106,.353*b,hi*v,.047,c)
      if(stained){
        surface(f,darkGlass,u,y+hi*.322,d+.095,b*.332,.386*hi)
        frame(f,u,y+hi*.311,d+.122,b*.348,hi*.411,.033,c)
        for(const v of [.32,.514])fret(f,u,y+hi*v,d+.144,b*.294,hi*.191)
      }else{
        frame(f,u,y+hi*.312,d+.106,b*.358,hi*.409,.043,c)
        f.bar(u,y+hi*.519,d+.121,.036,hi*.386,.031,c)
        f.ball(u,y+hi*.567,d+.15,.048,.048,.064,n===101?paint:brass,6)
      }
    }
  }else f.bar(x,y+hi*.5,d+.09,.014,hi,.016,black)
  if(stained||type==='blue')fret(f,x,y+hi,d+.109,b-.084,.38)
  if(round)arch(f,x,y+hi,b,b*.408,pale)
  f.bar(x+b*.5+.129,g+1.318,.072,.082,.134,.062,lead)
  if(n)enamel(f,n===29||n===100?x+b/2+.263:x,n===29||n===100?g+1.703:g+h+.112,.119,n)
}
function pane(f,x,y,b,h,c,type='plain'){
  f.bar(x,y+h/2,.052,b+.048,h+.058,.069,0x393630)
  if(type!=='shut'){
    surface(f,glass[Math.floor(x*5)%4],x,y,.097,b,h)
    f.bar(x,y+h/2,.129,.045,h,.05,c)
    const n=h>2.3?7:h>1.35?4:2
    for(let j=1;j<n;j++)f.bar(x,y+h*j/n,.129,b,.029,.057,c)
  }
  frame(f,x,y,.133,b,h,.062,c)
  if(type==='open'||type==='shut')for(const s of S)vent(f,x+s*b*(type==='open'?.761:.246),y+.016,b*.446,h-.052,c,false,.122)
  f.box(x,y-.065,.081,b+.218,.129,.227,pale)
  if(type==='set'||type==='hood'){
    for(const s of S)f.box(x+s*(b+.135)/2,y+h/2,.081,.137,h+.161,.159,pale)
    cap(f,x,y+h+.196,b+.567)
    if(type==='hood'){
      for(const s of S)bracket(f,x+s*b*.379,y-.116,.229,.372)
      arc(f,x,y+h+.147,.023,b+.352,.328,.127,.191,stone)
      arc(f,x,y+h+.164,.206,b+.487,.387,.043,.071,pale)
    }
  }
}
function rail(f,x,y,b,c=metal,d=.702,ornate=false){
  const n=Math.round(b/.146)
  f.box(x,y-.105,d*.474,b+.094,.193,d+.131,stone)
  for(const s of S)bracket(f,x+s*(b/2-.166),y-.178,d*.949)
  for(const t of [.061,.802,.951]){
    f.bar(x,y+t,d,b+.041,.039,.047,c)
    for(const s of S)f.bar(x+s*b/2,y+t,d/2,.038,.042,d,c)
  }
  for(let j=0;j<=n;j++)f.bar(x+b*(j/n-.5),y+.489,d,.021,.937,.03,c)
  for(const s of S)for(let j=1;j<5;j++)f.bar(x+s*b/2,y+.489,d*j/5,.022,.933,.021,c)
  if(ornate)for(let j=0;j<4;j++)fret(f,x+b*(j-1.5)/4,y+.151,d+.024,b*.24,.422,c)
}
function gallery(f,x,y,b,c,n=4,d=.817){
  const h=2.369,a=b/n
  f.box(x,y-.114,d*.47,b+.169,.211,d+.19,stone)
  for(const s of n>3?[-1,0,1]:S)bracket(f,x+s*(b/2-.204),y-.201,d*.901)
  f.bar(x,y+h/2,d/2,b,h,d,c)
  for(const [v,t,k] of [[.061,.113,.024],[.721,.101,.038],[.829,.055,.025],[1.967,.077,.017],[2.363,.122,.096],[2.448,.058,.151]]){
    f.bar(x,y+v,(d+k)/2,b+k*2,t,d+k,c)
  }
  for(let j=0;j<n;j++){
    const u=x+(j+.5-n/2)*a
    surface(f,glass[j%4],u,y+.852,d+.016,a-.055,1.106)
    f.bar(u,y+2.136,d+.018,a-.053,.278,.024,j%2?0x879899:0x5a6a75)
    frame(f,u,y+.169,d+.029,a-.083,.45,.039,c)
    f.bar(u-a/2+.017,y+1.586,d+.031,.061,1.543,.053,c)
  }
  for(const s of S){
    const u=x+s*b/2
    f.bar(u,y+1.54,d/2,.023,1.396,d*.841,0x4f6068)
    f.bar(u,y+.383,d/2,.051,.41,d*.722,c)
    for(const v of [.053,d*.55,d-.019])f.bar(u,y+1.539,v,.069,1.616,.071,c)
    for(const t of [.17,.623,.81,1.97,2.301])f.bar(u,y+t,d*.5,.057,.051,d,c)
  }
  f.bar(x,y+2.485,d*.503,b+.326,.049,d+.361,0x69695e)
}
function roof(f,bays,groups){
  let from=0
  for(const [end,y]of groups){
    const a=from*f.L/bays.length,b=end*f.L/bays.length
    for(let i=from;i<end;i++){bays[i].roof=y;bays[i].seed=1}
    cap(f,(a+b)/2,y-.158,b-a,.33)
    from=end
  }
}

// Five shared meshes. Each twig carries folded blades with darker undersides.
// Separate silhouettes matter here because the camera passes at arm's length.
const crownCache=[]
const greenery=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,name:'St Dominic · potted shrubs'})
function crown(kind){
  const t=kind%5
  if(crownCache[t])return crownCache[t]
  const pos=[],colors=[],idx=[]
  const tones=[0x293b21,0x39522e,0x496437,0x577635,0x798748,0x959c61].map(n=>new T.Color(n))
  for(let j=0;j<13;j++){
    const a=j*2.397+t,r=1.012-.034*j
    const x=Math.cos(a)*r,z=Math.sin(a)*r,y=.54+j*.201+.124*Math.sin(5*a)
    for(let n=0;n<9;n++){
      const u=.213+n*.094,A=a+n*2.397,dx=Math.cos(A),dz=Math.sin(A)
      const c=tones[(n+2*j+3*t)%6],l=.533+.097*Math.sin(a+3.113*n),h=.234*Math.cos(a*3.5+n+t)
      const k=pos.length/3
      for(const [v,w,H]of [[0,0,0],[.471,-.264,.107],[.445,0,.184],[1,0,-.019],[.471,.264,.107]]){
        pos.push(x*u+l*(dx*v-dz*w),y*u+h*v+H,z*u+l*(dz*v+dx*w))
        const light=.63+.382*v+.136*u
        colors.push(c.r*light,c.g*light,c.b*light)
      }
      idx.push(k,k+1,k+2,k+2,k+1,k+3,k,k+2,k+4,k+4,k+2,k+3)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(idx);g.computeVertexNormals()
  return crownCache[t]=g
}
// A group of clay pots sits down the centre of the broad flight. The first
// and last few metres are clear. The lower vessels sit on short stone feet.
function pot(f,u,d,size=1,kind=0){
  const {w}=f,[x,z]=f.at(u,d),g=w.ground(x,z),r=.208*size
  const clay=kind%3===1?0xa55939:kind%3===2?0xbfac93:0x363933
  const t=kind===4?.359:kind===6?.22:0,y=g+t
  // Match the footprint of the clay vessel. The ends of the leaves are
  // permeable, which keeps the two walking lines either side usable.
  w.block(x,z,2*r,2*r,f.yaw)
  if(t)f.box(u,g+t/2-.059,d,r*1.66,t+.126,r*1.66,stone)
  f.column(u,y+r*.736-.063,d,r,r*.678,r*1.82+.129,clay,10)
  f.column(u,y+r*1.509,d,r*1.082,r*1.019,.062,clay,10)
  f.column(u,y+r*1.658,d,r*.924,r*.933,.031,0x362b25,10)
  if(kind===7){
    for(let i=-2;i<=2;i++)f.column(u+i*.059,y+.613-Math.abs(i)*.053,d,.034,.039,.75-Math.abs(i)*.107,0x405231,6)
    return
  }
  const b=y+r*1.7
  f.column(u,b+r*.763,d,.015,.028,r*1.602,0x635033,5)
  for(let i=0;i<4;i++){
    const a=i*2.4+u,X=u+r*.302*Math.cos(a),Z=d+r*.302*Math.sin(a)
    f.ball(X,b+r*(.793+i*.436),Z,r*.536,r*.568,r*.536,[0x304324,0x43562d,0x53692f,0x3d562a][i],5)
  }
  w.add(crown(kind+Math.floor(u)),greenery,x,b+.041,z,u*1.195,0,0,r,r,r)
}
function planters(f){
  // The changing street width is from the step in the school wall.
  // Place the plant line by street coordinate, leaving both flanks open.
  // Leave gaps across the street between the three groups of pots.
  for(let j=0;j<15;j++){
    const z=-121.04-(j%5)*.826-Math.floor(j/5)*8.732,u=(z-f.at(0)[1])/f.tz
    const d=f.at(u)[0]-(741.414-.024*Math.sin(j*.783)-Math.max(0,-z-138)*.035)
    pot(f,u,d,.939+.227*Math.sin(j*1.923),j%3)
  }
}
function pillar(w){
  const x=742.48,z=-117.37,g=w.ground(x,z),red=0xb12921,iron=0x2e2a27
  w.block(x,z,.592,.592)
  for(const [y,t,b,h,c]of [[.123,.26,.274,.491,iron],[.327,.276,.27,.065,iron],[.842,.244,.244,.993,red],
    [1.344,.271,.262,.082,red],[1.404,.308,.266,.078,red],[1.454,.319,.314,.064,red],
    [1.499,.318,.329,.043,red],[1.541,.104,.303,.062,red]])w.cyl(x,g+y,z,t,b,h,c,24)
  const yaw=.647,at=(u,d)=>[x+Math.cos(yaw)*u+Math.sin(yaw)*d,z-Math.sin(yaw)*u+Math.cos(yaw)*d]
  const box=(u,y,d,b,h,t,c)=>{const [X,Z]=at(u,d);w.box(X,g+y,Z,b,h,t,c,yaw)}
  for(let j=0;j<32;j++){
    const a=j*pi/16
    w.box(x+Math.cos(a)*.311,g+1.459,z+Math.sin(a)*.311,.029,.041,.022,0x9b2620,-a)
  }
  box(0,.864,.227,.297,.955,.027,0xb92821)
  box(0,1.219,.258,.233,.118,.055,0x942218)
  box(0,1.227,.288,.181,.043,.016,black)
  box(0,1.269,.296,.231,.023,.051,red)
  box(0,1.023,.259,.153,.238,.034,0x8c201a)
  const photo=(q,y,d,b,h)=>{
    const panel={solid:(u,Y,D,mesh,m)=>{const [X,Z]=at(u,D);w.mesh(mesh,m,X,Y,Z,yaw)}}
    surface(panel,pic(q),0,g+y,d,b,h)
  }
  photo([142,337,169,338,168,390,142,388],.922,.277,.121,.203)
  photo([125,524,197,530,197,546,126,541],.394,.247,.247,.059)
  box(.118,.855,.247,.045,.056,.031,0x695249)
  box(.118,.849,.266,.012,.023,.011,metal)
  const [a,b]=at(.062,.252)
  w.ball(a,g+.748,b,.036,.03,.042,red)
}
function schoolWall(f,bays){
  roof(f,bays,[[6,-4.5]])
  const low=-22.412
  for(const [x,b,h]of [[2.716,1.492,1.197],[7.189,1.073,1.406],[13.781,.811,1.171]]){
    const y=f.grade(x)+.269
    vent(f,x,y,b,h,lead)
    if(x>10)vent(f,x,y-.253,b,.182,lead,false)
  }
  door(f,0,lead,'arch');door(f,1,lead,'flush');door(f,2,lead,'flush')
  const {centre:u,height:h}=f.cuts[2]
  arch(f,u,f.grade(u)+h,2.558,.496,stone)
  const a=f.cuts[0],h1=f.grade(a.centre)+a.height
  arc(f,a.centre,h1+.166,.036,1.689,.537,.119,.221,stone)
  for(const x of [2.701,6.628,10.464,13.777,17.459,21.116]){
    pane(f,x,low,1.424,3.045,lead,'hood')
    pane(f,x,-16.14,1.481,2.751,lead,'set')
    pane(f,x,-11.86,1.392,2.51,lead,'set')
    pane(f,x,-7.98,1.374,1.189,lead)
    for(const y of [-16.13,-11.87,-7.999])arc(f,x,y+(y<-14?2.783:y<-10?2.61:1.21),.023,1.616,.19,.081,.167,pale)
    for(const s of S)f.bar(x+s*.265,low+1.513,.198,.031,3.002,.031,0x635e61)
  }
  for(const [y,d]of [[-4.76,.547],[-5.17,.303],[-12.19,.377],[-16.372,.26]])cap(f,f.L*.5,y,f.L,d)
  gallery(f,12.173,-16.14,5.453,lead,6,1.051)
  for(const u of [.339,f.L-.354]){
    f.box(u,-14.653,.069,.617,19.47,.183,pale)
    cap(f,u,-5.04,.888,.437)
    f.box(u,-5.515,.221,.665,.763,.421,stone)
  }
  tube(f,[[.129,-23.253,.133],[6.7,-23.532,.118],[13.74,-23.338,.144],[20.914,-23.51,.1],[23.75,-23.392,.15]],.021,metal)
  pipe(f,22.96,-5.312);pillar(f.w)
}
function table(f,u,y){
  f.column(u,y+.683,.443,.292,.292,.039,metal,14)
  f.column(u,y+.382,.443,.027,.034,.682,metal,7)
  f.column(u,y+.05,.443,.154,.157,.05,metal)
  for(const s of S){
    const t=u+s*.616
    f.bar(t,y+.448,.408,.354,.048,.372,metal)
    for(const e of S)f.bar(t+e*.115,y+.218,.448,.026,.487,.042,metal,e*.418)
    for(const h of [.655,.781])f.bar(t+s*.156,y+h,.424,.027,.069,.382,metal)
    f.bar(t+s*.156,y+.612,.424,.032,.42,.031,metal)
  }
}
function westHouses(f,bays){
  roof(f,bays,[[2,-13.13],[3,-15.912],[5,-18.177]])
  const colors=[walnut,0x62908c,paint,0xa19a88,0x41617d,walnut]
  for(const [i,v] of f.cuts.entries())door(f,i,colors[i],['arch','fret','arch','','arch',''][i],[0,88,0,0,0,0][i])
  const y=f.grade(4.637)+3.364
  pane(f,4.637,y,1.127,2.377,jade);rail(f,4.637,y,2.023,metal,.851,true);table(f,4.637,y)
  pane(f,7.349,y+.248,1.075,1.703,0x658994,'shut')
  for(const [x,h,c] of [[1.932,y+.187,ochre],[4.633,y+3.57,lead],[10.242,y-.318,sage],[15.203,-26.114,0x918c71]]){
    gallery(f,x,h,2.656,c,4,.796)
  }
  for(const x of [1.935,4.637,7.204]){
    pane(f,x,-19.457,1.052,2.127,teal,'set')
    rail(f,x,-19.521,1.937,metal,.582)
    pane(f,x,-15.877,1.132,1.722,sage,'shut')
  }
  for(const [j,x]of [10.319,13.69,17.058].entries()){
    pane(f,x,-22.537,1.074,1.769,blue,j?'shut':'open')
    if(!j)pane(f,x,-18.72,1.3,1.871,lead)
    if(j)pane(f,x,-28.174,1.106,1.747,teal)
  }
  for(const [u,l]of [[1.159,0],[6.26,4],[8.88,7],[11.05,1],[14.057,4],[17.913,3]])
    pot(f,u,.294,.789,l)
  vent(f,5.71,f.grade(5.71)+.386,.245,.258,blue,false)
  pipe(f,8.544,-16.547);pipe(f,18.68,-19.057)
  cap(f,4.21,-16.504,8.369,.257)
}
function shrine(f,x,y){
  // The small case by 101 has two pale columns and a blue-black hood.
  f.box(x,y+.317,.126,.486,.631,.184,0x40302b)
  f.bar(x,y+.323,.23,.35,.472,.058,0x393735)
  frame(f,x,y+.081,.27,.302,.438,.034,0xb99b73)
  for(const s of S){
    f.column(x+s*.208,y+.312,.26,.024,.032,.528,pale,8)
    f.box(x+s*.207,y+.562,.262,.078,.057,.092,stone)
  }
  f.box(x,y+.636,.178,.547,.07,.306,0x342a36)
  f.box(x,y+.01,.178,.558,.046,.318,pale)
}
function eastHouses(f,bays){
  roof(f,bays,[[3,-17.582],[6,-15.791],[8,-14.192],[11,-16.519]])
  const cs=[walnut,blue,0x3b4941,lagoon,jade,red,paint,paint,blue,ochre,0x425355,paint]
  const refs=[0,0,0,94,95,97,0,100,101,0,0,0]
  for(const [i,a] of f.cuts.entries()){
    door(f,i,cs[i],['','arch','','fret','fret','','fret','single','','','single','single'][i],refs[i])
    if(i===3||i===4)vent(f,a.centre+.913,f.grade(a.centre)+1.262,.292,.417,jade,false)
  }
  for(const u of [2.708,6.687,10.462]){
    if(u<10){
      pane(f,u,-28.567,1.184,2.095,paint)
      rail(f,u,-28.568,2.127,metal,.735,true)
    }
    pane(f,u,-25.24,1.147,2.109,paint)
    pane(f,u,-21.09,1.139,2.047,paint,'set')
  }
  gallery(f,10.085,-28.055,2.76,0x5797a6,4,.786)
  for(const x of [12.906,16.368,19.836,23.631]){
    const y=-26.474
    if(x===16.368){pane(f,x,y,1.09,2.312,jade);rail(f,x,y-.012,1.927,metal,.751,true)}
    else if(x===23.631)gallery(f,21.862,y+.739,2.367,walnut,3,.677)
    else pane(f,x,y+.647,.952,1.454,x===12.906?teal:0x97928a,x===12.906?'shut':'plain')
    pane(f,x,-21.814,1.131,1.972,paint,'set')
    if(x>17){
      for(const s of S)for(let j=-1;j<=1;j++)f.bar(x+.322*j,-22.103,.18,.021,.553,.037,paint,s*1.013)
      f.bar(x,-22.341,.185,1.389,.047,.06,paint)
    }
    pane(f,x,-18.392,1.098,1.67,sage,'shut')
  }
  vent(f,18.106,f.grade(18.106)+.817,.832,1.394,teal)
  for(const x of [27.197,28.227]){
    vent(f,x,f.grade(x)+.052,.855,.612,metal)
  }
  shrine(f,27.216,f.grade(27.216)+1.268)
  for(const [j,x]of [26.236,29.69,32.79,36.72,40.83].entries()){
    const y=f.grade(x)+3.453
    if(j===2||j===3)rail(f,x,y-.051,1.759,metal,.704,true)
    if(j===1)gallery(f,x,y,2.415,lead,4)
    else pane(f,x,y,1.069,2.176,blue,j>2?'shut':'set')
    pane(f,x,-19.561,1.116,1.697,blue,'shut')
  }
  pipe(f,14.538,-16.221,paint);pipe(f,28.517,-16.572)
  wireRuns(f,-19.087)
  planters(f)
}
function wireRuns(f,y){
  const n=Math.ceil(f.L/6),points=[]
  for(let j=0;j<=n;j++)points.push([.196+j*(f.L-.39)/n,y-(j%2?.294:.061),.161])
  tube(f,points,.017,0x3d3531)
}
function endWall(f,bays){
  roof(f,bays,[[1,-13.13]])
  pane(f,1.352,-24.752,1.087,1.784,creamStone,'set')
  pane(f,1.352,-20.817,1.087,1.861,lead,'shut')
  pane(f,1.352,-16.824,1.087,1.861,lead,'set')
  pipe(f,2.467,-15.147)
}
const creamStone=0xb09c75

// St Anne's panelled white and ochre doors occupy the level part of
// the lane. The tiny back courts all have their own vents and drainpipes.
function anneWest(f,bays){
  roof(f,bays,[[3,-16.519],[6,-18.453],[10,-17.582]])
  const colors=[walnut,lead,lagoon,paint,azure,0xc8c1ae,paint,ochre,0xa8a89b,0x4a7268,0x4b535b]
  for(const [i,v]of f.cuts.entries()){
    const {centre:x,height:h,width:b}=v,y=f.grade(x)
    door(f,i,colors[i],['arch','','','single','blue','flush','single','single','single','','flush'][i],[0,0,0,0,29,0,31,32,33,0,0][i])
    if(i>=5&&i<=8){
      vent(f,x,y+h+.229,b-.071,.71,i===7?paint:lead,i!==8)
      if(i===6||i===8){
        surface(f,sash,x,y+h+.229,.138,b-.115,.701)
        if(i===6)for(let j=0;j<13;j++)f.bar(x+(j-6)*.067,y+h+.426,.162,.063,.366,.023,j%2?0xd8d3b8:0xcfcdb9)
      }
    }
    const row=i<4?y+3.707:Math.max(y+3.896,-29.968)
    if(i>3&&i!==8||i===2){
      pane(f,x,row,1.028,2.272,i===4?azure:aqua)
      rail(f,x,row-.061,1.604,i===10?metal:paint,.673)
      if(i===5||i===6||i===7)ac(f,x+.294,row+.354)
    }else if(i===8)pane(f,x,row+.507,.915,1.503,blue)
    else if(!i||i===3)gallery(f,x,row,2.32,i===3?0x577a7c:walnut,4,.686)
    else pane(f,x,row,.971,2.021,sage,'shut')
    if(i>3){
      pane(f,x,-26.121,1.01,1.909,i===8?lead:aqua,i%3?'open':'plain')
      pane(f,x,-22.279,1.079,1.9,i%2?blue:base,i%2?'plain':'shut')
    }else {
      pane(f,x,row+3.832,1.05,1.656,blue,'shut')
      if(i>0)pane(f,x,-20.022,1.053,1.421,paint)
    }
  }
  for(const x of [9.834,19.168,25.339,31.206,37.617,40.763])pipe(f,x,-19.186,x===9.834?copper:paint)
  tube(f,[[31.208,-29.743,.131],[31.521,-30.301,.126],[31.821,-30.311,.138],[31.887,-30.141,.11]],.052,paint)
  for(const [x,d,s,k]of [[19.337,.292,.671,2],[21.868,.271,.637,2],[24.366,.277,.649,2],[25.534,.269,.52,1],
    [27.574,.302,.729,6],[30.321,.294,.632,3],[31.626,.329,.852,0],[33.568,.299,.871,0]])pot(f,x,d,s,k)
  const y=f.grade(27.703)
  f.bar(27.714,y+.191,.227,1.202,.061,.362,0xb69169)
  for(const s of S)f.bar(27.714+s*.499,y+.067,.227,.058,.235,.311,0x926f51)
  f.w.block(...f.at(27.714,.203),1.239,.442,f.yaw)
  vent(f,27.776,y+1.343,.431,.367,paint)
  vent(f,40.044,f.grade(40.044)+2.117,.561,.423,metal)
  wireRuns(f,-28.283)
}
function anneEast(f,bays){
  roof(f,bays,[[5,-21.057],[7,-20.547],[11,-15.063]])
  // In the views from 31 the eastern flank is almost entirely blind close
  // to the ground, with a pronounced stone plinth and band of service runs.
  for(const u of [1.996,5.596,9.196,12.796,16.396]){
    const y=f.grade(u)
    f.box(u,y+.266,.067,3.611,.753,.156,stone)
    f.box(u,y+.659,.093,3.611,.104,.206,pale)
  }
  for(const u of [.729,7.258,16.711,29.962,40.213])pipe(f,u,u<20?-21.496:-19.187,u<1?paint:0x907360)
  for(const [i,u] of [2.37,5.905,9.513,13.158,16.632].entries()){
    if(i>2)pane(f,u,-29.323,.819,1.246,lead,'shut')
    pane(f,u,-25.714,1.027,1.71,teal,i===3?'shut':'plain')
  }
  for(const [i,v] of f.cuts.entries()){
    const {centre:x}=v,g=f.grade(x)
    door(f,i,[0x405049,blue,azure,paint,lead,walnut][i],i===4?'arch':'')
    const y=g+3.354
    if(i===1||i===4)gallery(f,x,y,2.361,i===1?0x60848a:blue,4,.72)
    else {
      pane(f,x,y,1.116,2.147,teal)
      if(i===2||i===5)rail(f,x,y-.091,1.688)
    }
    pane(f,x,y+3.92,1.077,1.854,sage,i===1?'plain':'shut')
    if(i>1)pane(f,x,-18.707,1.065,1.813,blue,'set')
  }
  for(const [x,t] of [[8.253,1],[9.044,2],[14.013,4],[18.848,3]])pot(f,x,.313,.683,t)
  ac(f,19.11,-28.211);ac(f,26.774,-26.223)
  tube(f,[[.159,-30.417,.159],[4.111,-30.729,.151],[13.936,-30.597,.156],[17.019,-30.773,.159]],.024,copper)
  wireRuns(f,-22.568)
}
function bullEnd(f,bays){
  roof(f,bays,[[3,-17.582]])
  const g=f.grade(2.41),t=0xc57953
  const {centre:u,width:b,height:h}=f.cuts[0]
  for(const [a,r] of [[.026,u-b/2],[u+b/2,4.867]]){
    f.bar((a+r)/2,g+(h-.19)*.5,.023,r-a,h+.19,.015,0xe2d5b9)
    f.bar((a+r)/2,g+.367,.034,r-a,1.807,.018,t)
  }
  f.bar(2.446,g+(7.498+h)/2,.023,4.841,7.498-h,.015,0xe2d5b9)
  for(const [i,v]of f.cuts.entries()){
    const x=v.centre,y=f.grade(x)
    door(f,i,[0xc49883,blue,walnut][i],i===2?'arch':'')
    if(!i){
      for(const s of S)f.bar(x+s*.679,y+1.378,.068,.128,2.886,.141,t)
      pane(f,x,y+3.592,1.147,2.731,teal)
      rail(f,x,y+3.538,2.458,metal,.831,true)
      for(const s of S)bracket(f,x+s*.879,y+3.353,.903,.738,t)
    }else {pane(f,x,-29.995,1.14,2.065,sage,'set');rail(f,x,-30.035,1.935)}
    if(i===1)gallery(f,x,-26.196,2.654,sage,4)
    else pane(f,x,-26.21,1.192,2.316,lead,'set')
    pane(f,x,-22.14,1.198,1.951,paint,'shut')
    if(i!==1)rail(f,x,-22.212,1.676,jade,.646,true)
  }
  for(const u of [4.167,12.85])pipe(f,u,-18.61)
  cap(f,f.L/2,-22.424,f.L)
}
function bakeryEnd(f,bays){
  roof(f,bays,[[3,-16.519]])
  for(const [i,v] of f.cuts.entries()){
    const u=v.centre,g=f.grade(u)
    door(f,i,[paint,walnut,blue][i],i?'':'arch')
    pane(f,u,-21.906,1.097,1.875,i?lead:teal,'shut')
    if(i===1)rail(f,u,-22.061,2.813,metal,.793,true)
    if(i===2)gallery(f,u,-22.146,2.582,blue,4)
    pane(f,u,-19.384,1.098,1.897,i?paint:teal,'plain')
    vent(f,u+1.427,g+.397,.569,1.042,lead)
  }
  pipe(f,4.793,-16.949)
}
export function bullSteps(w,face,id,edge,bays,piece){
  const build=id===school?({0:endWall,1:westHouses,5:schoolWall})[edge]:
    id===strip?[anneWest,bullEnd,eastHouses,bakeryEnd][edge]:id===point&&edge===1?anneEast:null
  if(!build&&!(id===point&&edge===0))return false
  const bar=(u,y,d,b,h,t,c,tilt=0)=>piece?piece(face,u,y,d,b,h,t,c,Math.min(b,h)<.103,tilt):face.box(u,y,d,b,h,t,c,tilt)
  const f={...face,w,bar,cuts:bullStepsCuts(id,edge)}
  if(build)build(f,bays)
  else{roof(f,bays,[[1,-21.057]]);pipe(f,2.193,-21.637,paint);pipe(f,1.945,-21.605,copper)}
  return true
}
