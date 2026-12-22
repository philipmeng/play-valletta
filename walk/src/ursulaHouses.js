import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc,crown,pediment,pier} from './merchantsStone.js'

// Triq Sant' Orsla. The northern row reads left to right from Archbishop
// Street. The southern edge starts at the opposite end, at St Christopher.
const north=261427496,south=261427490,church=139515306
const entries=new Map([
  [north+'-0',[
    [2.29,1.24,.467,3.064],[5.109,1.618,.621,3.399],[8.016,1.247,.487,2.988],
    [10.435,1.142,.423,2.962],[13.055,1.345,.465,3.247],[15.499,1.568,.614,3.508],
    [18.64,1.667,.532,3.374],[21.397,1.215,.561,3.117],[25.435,1.601,.511,3.379],
    [28.326,1.479,.456,3.074],[31.301,1.413,.477,2.941],
    [34.861,1.907,3.481,3.77],[38.275,1.476,.536,3.225],[41.436,1.748,.643,3.748],
    [44.177,1.624,.555,3.251],[46.609,1.17,.441,2.938],[48.532,1.074,.425,2.869]
  ]],
  [church+'-1',[[1.004,1.264,.331,2.865],[7.047,5.944,2.226,11.447],[13.038,1.306,.373,2.973]]],
  [north+'-4',[[1.024,1.258,.433,2.994],[2.953,1.338,.48,3.034],[6.272,1.826,.614,3.601],[10.188,1.409,.487,3.137],[12.505,1.238,.527,2.953]]],
  [south+'-2',[
    [2.227,1.233,.46,2.918],[5.763,1.525,.463,3.174],[9.561,1.339,.489,2.994],[13.182,1.446,.674,3.188],
    [17.891,1.577,.58,3.382],[21.412,1.223,.442,3.062],[25.745,1.651,.649,3.542],
    [29.19,1.535,.638,3.419],[32.953,1.916,.757,3.895],[36.944,1.459,.48,3.026],
    [41.066,1.392,.411,3.13],[44.565,1.946,.872,3.563],[48.132,1.58,.599,3.312],
    [51.87,1.35,.59,3.068],[55.24,1.586,.557,3.315],[58.433,1.429,.466,3.167],
    [61.24,1.183,.49,3.144],[63.18,1.573,.543,3.197],[65.309,1.239,.416,3.165],
    [67.996,1.407,.42,3.157],[70.671,1.801,.508,3.37],[73.169,1.041,.438,2.863],[75.57,1.542,.454,3.198]
  ]]
].map(([k,v])=>[k,v.map(([centre,width,depth,height])=>({centre,width,depth,height}))]))
export function ursulaHouseCuts(id,edge){return entries.get(id+'-'+edge)}
const S=[-1,1],pi=Math.PI,pale='light',stone='stone',iron=0x242524,ink=0x181a19
const ivory=0xe2d8bb,ochre=0xc6a564,grey=0xad9c7f,chalk=0xe5dfcf,hazel=0x6c4731
const coal=0x374143,oak=0x372629,red=0x92282f,green=0x23543a,mint=0x709481,brass=0xb59863
const sc=q=>['uh-street',613,925,q],rk=q=>['uh-roque',477,720,q],mi=q=>['uh-michael',480,720,q]
const bluePane=sc([272,325,282,327,282,347,272,345])
const screen=sc([53,189,85,179,84,226,53,239])
const routePlate=sc([544,466,611,458,611,467,544,474])
const ironwork=sc([228,514,242,519,242,546,228,542])
const fleuron=rk([184,386,280,353,280,387,184,402])
const oakPanel=rk([242,467,268,461,267,551,238,554])
const ventPanel=rk([407,273,446,260,450,317,411,327])
const fill=rk([159,384,100,396,96,546,149,541])
function rim(f,x,y,d,b,h,t,c){
  for(const s of S){
    f.bar(x+s*b/2,y,d,t,h+t,.052,c)
    f.bar(x,y+s*h/2,d,b,t,.056,c)
  }
}
function tube(f,a,r,m,n=10){
  const path=new T.CatmullRomCurve3(a.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(path,n,r,5,false),m)
}
function lip(f,x,y,b,d=.279){
  for(const [v,h,t,m] of [[-.111,.128,.63,stone],[.006,.107,.8,pale],[.103,.086,1,stone]])
    f.box(x,y+v,d*t*.47,b,h,d*t,m)
}
function strip(f,x,y,b,h,r,d,c){
  const p=new T.Shape()
  p.moveTo(-b/2,h)
  for(let i=0;i<=22;i++){
    let t=pi*(1-i/22);p.lineTo(Math.cos(t)*b/2,h-r+Math.sin(t)*r)
  }
  p.lineTo(b/2,h);p.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(p,{depth:d+.044,bevelEnabled:false}),c)
}
function studs(f,x,y,d,b,h,n,c){
  for(let j=0;j<=n;j++)f.bar(x+b*(j/n-.5),y+h/2,d,.028,h,.026,c)
  for(const t of [.04,.91,1])f.bar(x,y+h*t,d,b,.035,.048,c)
}
function gate(f,x,y,b,h,d,c=iron){
  const n=Math.ceil(b/.119)
  studs(f,x,y,d,b,h,n,c)
  for(let i=0;i<=n;i++){
    const u=x+b*(i/n-.5)
    f.column(u,y+h+.048,d,.003,.03,.121,c,5)
    if(i%3===0)f.bar(u,y+h*.686,d,.049,.089,.047,c)
  }
  for(const s of S)f.bar(x+s*(b-.048)*.5,y+h/2,d,.056,h+.203,.056,c)
}
function balcony(f,x,y,b,c=iron,d=.692){
  f.box(x,y-.09,d/2,b+.148,.182,d+.091,pale)
  studs(f,x,y,d,b,.899,Math.ceil(b/.13),c)
  for(const s of S){
    const u=x+s*b/2
    for(let j=0;j<=3;j++)f.bar(u,y+.452,d*(j+.15)/4,.033,.906,.028,c)
    for(const h of [.06,.9])f.bar(u,y+h,d/2,.043,.044,d,c)
  }
  for(let i=-1;i<=1;i++){
    const u=x+i*b*.271
    f.solid(u,y+.453,d,new T.TorusGeometry(Math.min(.19,b*.085),.013,4,12).scale(1,1.82,1),c)
  }
}
function consoleStone(f,x,y,d,scroll){
  const p=new T.Shape()
  p.moveTo(-.03,0);p.lineTo(d,0);p.lineTo(d,-.126)
  if(scroll)p.bezierCurveTo(d,-.482,d*.65,-.508,d*.516,-.339)
  else p.lineTo(d*.646,-.243)
  p.bezierCurveTo(d*.387,-.348,d*.376,-.611,.037,-.657);p.lineTo(-.03,-.716);p.closePath()
  f.solid(x+.144,y,0,new T.ExtrudeGeometry(p,{depth:.288,bevelEnabled:false,curveSegments:5}).rotateY(-pi/2),stone)
  f.box(x,y-.03,d*.5,.359,.092,d+.049,pale)
  if(scroll)for(const s of S){
    const curve=[]
    for(let k=0;k<=14;k++){
      const a=k*.483,r=.013+.131*k/14
      curve.push([x+s*.151,y-.256+r*Math.sin(a),d-.202+r*Math.cos(a)])
    }
    tube(f,curve,.021,0xb19a78,14)
  }
}
// Separate glazed faces on the case and its shallow returns. The solid
// lower panels stop at the handrail on the two open-fronted balconies.
function gallery(f,x,y,b,c,n=4,h=2.35,opt={}){
  const {box,bar}=f,d=opt.depth||.887,low=opt.low||.814,width=b/n
  const N=b>3.75?4:b>2.67?3:2
  for(let j=0;j<N;j++)consoleStone(f,x+(b-.431)*(j/(N-1)-.5),y-.121,d-.023,opt.carved)
  box(x,y-.074,d*.49,b+.123,.163,d+.137,pale)
  bar(x,y+low*.5,d*.5,b,low,d,c)
  for(let j=0;j<n;j++){
    const u=x+(j-(n-1)/2)*width
    rim(f,u,y+low*.5,d+.024,width-.075,low-.181,.043,c)
    bar(u,y+low*.5,d+.041,width-.148,low-.301,.036,c)
  }
  for(const s of S){
    const u=x+s*(b/2+.008)
    bar(u,y+low*.5,d*.537,.061,low-.16,d*.67,c)
    if(opt.open)continue
    bar(u,y+(low+h)*.5,d*.535,.051,h-low,d*.92,0x4b4b43)
    for(const v of [.1,.557,.976])bar(u,y+(low+h)/2,d*v,.077,h-low,.082,c)
    bar(u,y+h-.436,d/2,.084,.057,d,c)
  }
  for(const a of [.042,low-.05,low+.025])bar(x,y+a,d*.51,b+.142,.069,d+.102,c)
  if(opt.open)return
  bar(x,y+(low+h)/2,d-.048,b,h-low,.084,0x34332f)
  for(let j=0;j<n;j++){
    const u=x+(j-(n-1)/2)*width
    if(c===ivory||c===ochre||c===grey)surface(f,j%3?screen:bluePane,u,y+low,d+.009,width-.031,h-low-.059)
    else bar(u,y+(h+low)/2,d+.002,width-.065,h-low-.033,.036,[0x454842,0x363b3b,0x585448][j%3])
    if(j===opt.awning)box(u,y+h-.621,d+.215,width-.02,.039,.59,chalk,0,.535)
  }
  glass(f.w,f,x,y+low,d+.026,b,h-low)
  for(let j=0;j<=n;j++)bar(x+(j/n-.5)*b,y+(low+h)*.5,d+.035,j===0||j===n?.095:.056,h-low,.071,c)
  bar(x,y+h-.436,d+.036,b,.056,.092,c)
  for(const [a,B,t,k]of [[-.057,.082,.135,.101],[.044,.202,.064,.165],[.103,.251,.057,.243]])
    bar(x,y+h+a,(d+k)/2-.014,b+B,t,d+k,c)
}
// Two different profiles occur within this block. The ochre corner has
// rounded cheeks, while the cream balcony opposite bows out in the middle.
function curvedCase(f,x,y,b,h,serpentine){
  const {w,bar}=f,c=serpentine?ivory:grey
  const points=serpentine?
    [[-.5,.059],[-.5,.983],[-.263,.819],[-.189,.852],[-.119,1.013],[0,1.106],[.119,1.013],[.189,.852],[.263,.819],[.5,.983],[.5,.059]]:
    [[-.5,.055],[-.5,.502],[-.482,.751],[-.427,.947],[-.349,.988],[-.18,.99],[0,.99],[.18,.99],[.349,.988],[.427,.947],[.482,.751],[.5,.502],[.5,.055]]
  const outline=points.map(([a,z])=>[b*a,z])
  for(const [dy,H,k,m]of [[-.142,.237,1.052,serpentine?0x6c6560:stone],[-.014,.104,1.077,c],
    [.357,.669,1,c],[.711,.1,1.051,c],[.797,.054,1.077,c],[h-.049,.131,1.045,c],[h+.07,.099,1.114,c],[h+.136,.057,1.159,serpentine?0x895849:grey]]){
    const contour=new T.Shape(outline.map(([u,d])=>new T.Vector2(u*(.75+k*.25),-k*d)))
    f.solid(x,y+dy-H/2,0,new T.ExtrudeGeometry(contour,{depth:H,bevelEnabled:false}).rotateX(-pi/2),m)
  }
  for(let j=1;j<outline.length;j++){
    const [u,a]=outline[j-1],[v,d]=outline[j],l=Math.hypot(v-u,d-a)
    const [X,Z]=f.at(x+u,a),yaw=f.yaw-Math.atan2(d-a,v-u)
    const px=(s,q,t,L,H,k,m)=>{
      w.box(X+s*Math.cos(yaw)+t*Math.sin(yaw),y+q,Z-s*Math.sin(yaw)+t*Math.cos(yaw),L,H,k,m,yaw)
    }
    px(l/2,(h+.719)/2,-.03,l+.018,h-.72,.049,0x464747)
    px(l/2,h-.447,.027,l+.043,.067,.085,c)
    if(l>.44){
      for(const s of [.084,l-.084])px(s,.363,.027,.039,.479,.06,c)
      for(const s of [.138,.586])px(l/2,s,.027,l-.116,.043,.062,c)
      px(l/2,.365,.031,l-.245,.332,.059,c)
      if(serpentine)px(l/2,.367,.071,.198,.171,.048,c)
    }
    if(j===1)px(0,h/2,0,.115,h,.12,c)
    const n=Math.ceil(l/.813)
    for(let i=1;i<=n;i++)px(i*l/n,h/2,0,.087,h,.115,c)
  }
  for(const s of S)consoleStone(f,x+s*b*.354,y-.235,.862,true)
  if(serpentine){
    f.box(x,y-.351,.423,.453,.296,.709,stone)
    f.solid(x,y-.446,.773,new T.TorusGeometry(.193,.055,5,15).scale(1,.848,1),pale)
    f.ball(x,y-.416,.773,.11,.121,.067,stone)
    for(const s of S){
      const u=x+s*1.264
      f.ball(u,y-.604,.346,.136,.214,.146,pale)
      for(let j=0;j<4;j++)f.ball(u,y-.824-.141*j,.416,.085-.009*j,.119,.061,pale,6)
    }
  }
}
function bowRail(f,x,y){
  f.box(x,y-.079,.274,1.875,.137,.613,pale)
  for(let j=-5;j<=5;j++){
    const u=x+j*.143
    tube(f,[[u,y,.49],[u,y+.104,.577],[u,y+.263,.678],[u,y+.354,.653],[u,y+.547,.503],[u,y+.787,.476]],.019,ivory)
  }
  for(const [v,d]of [[.013,.461],[.731,.482],[.788,.492]])f.bar(x,y+v,d,1.556,.041,.06,ivory)
  for(const s of S)f.bar(x+s*.779,y+.787,.261,.045,.049,.503,ivory)
}
function windowLight(f,x,y,b,h,c,shutter=false,arch=0){
  const {bar,box}=f
  box(x,y+h/2,.048,b+.292,h+.313,.096,stone)
  bar(x,y+h/2,.102,b,h,.063,0x30302a)
  if(arch){
    f.solid(x,y+h,.139,new T.CircleGeometry(1,15,0,pi).scale(b/2,arch,1),ink)
    arc(f,x,y+h,.107,b,arch,.127,.21,pale)
  }
  rim(f,x,y+h/2,.147,b,h,.092,c)
  if(shutter){
    for(const s of S)surface(f,screen,x+s*b*.248,y,.153,b*.469,h)
    for(let i=1;i<12;i++)bar(x,y+i*h/12,.168,b-.073,.033,.044,c)
  }else{
    for(const s of S)surface(f,bluePane,x+s*b*.246,y,.143,b*.457,h)
    for(const p of [.38,.773])bar(x,y+p*h,.168,b,.042,.066,c)
  }
  bar(x,y+h/2,.174,.083,h,.087,c)
  box(x,y-.092,.132,b+.418,.141,.317,pale)
}
function archDoor(f,v,c,round,open=false){
  const {centre:x,width:b,depth:d,height:h}=v,{box,bar}=f,y=f.grade(x)
  const r=round?b*.451:.492,z=open?-.076:-d+.096,t=y+h-r
  box(x,y-.062,.078,b+.308,.258,.333,pale)
  box(x,y+.008,-d/2,b,.11,d+.076,'paving')
  for(const s of S){
    box(x+s*(b+.153)*.5,y+(h-r)/2,.074,.163,h-r,.172,pale)
    bar(x+s*(b-.086)/2,y+(h-r)/2,z,.098,h-r,.121,c)
  }
  if(round){
    strip(f,x,y,b,h,r,d,pale)
    arc(f,x,t,.092,b,r,.163,.179,pale)
    arc(f,x,t,.176,b+.19,r+.084,.049,.081,stone)
    f.solid(x,t,z,new T.CircleGeometry(1,18,0,pi).scale(b/2,r,1),ink)
    for(let i=1;i<9;i++){
      const a=i*pi/9,l=Math.hypot(Math.cos(a)*b/2,Math.sin(a)*r)
      bar(x+Math.cos(a)*b/4,t+Math.sin(a)*r*.5,z+.03,l,.023,.045,0x6b6356,Math.atan2(Math.sin(a)*r,Math.cos(a)*b/2))
    }
  }else{
    box(x,y+h+.091,.06,b+.338,.201,.134,pale)
    surface(f,ironwork,x,t,-.165,b,r)
    studs(f,x,t,-.124,b,r,Math.ceil(b/.153),iron)
  }
  bar(x,t,z+.037,b,.123,.09,c)
  if(open)return
  box(x,y+(h-r)/2,z-.061,b,h-r,.098,c)
  const leaves=b>1.29?2:1
  for(let j=0;j<leaves;j++){
    const u=x+b*((j+.5)/leaves-.5),w=b/leaves
    for(const [p,k]of [[.242,.332],[.64,.394],[.895,.092]]){
      rim(f,u,y+(h-r)*p,z+.012,w-.142,(h-r)*k,.041,c)
      bar(u,y+(h-r)*p,z+.016,w-.249,(h-r)*k-.091,.029,c)
    }
    const a=u+(j?-1:1)*w*.21
    f.ball(a,y+1.179,z+.063,.053,.057,.059,brass,6)
    f.solid(a,y+1.109,z+.103,new T.TorusGeometry(.057,.012,4,11),brass)
  }
}

// A shallow three-dimensional relief cut on the contour of both figures,
// the scallop and the wing poking out to the left of the lower figure.
function michael(f){
  const y=f.grade(.22),angle=f.yaw-pi/4,[X,Z]=f.at(.046,.046),w=f.w
  const box=(h,d,b,H,t,c)=>w.box(X+d*Math.sin(angle),y+h,Z+d*Math.cos(angle),b,H,t,c,angle)
  const mesh=(g,m)=>w.mesh(g,m,X,y,Z,angle)
  const patch={solid:(u,h,d,g,m)=>mesh(g.translate(u,h,d),m)}
  // Chamfered plinth tangent to both uncut walls at the OSM corner.
  for(const [h,d,b,H,t,c] of [[.232,-.28,1.816,1.364,1.028,stone],[.945,-.234,1.818,.122,.98,pale],
    [4.123,-.226,1.701,6.326,.83,0xc5a381],[1.815,.217,.844,1.71,.279,pale],
    [2.698,.282,.954,.145,.354,stone],[2.844,.298,1.102,.167,.432,pale],
    [7.33,-.197,1.874,.194,1.034,pale],[7.476,-.191,1.938,.12,1.077,stone]])
    box(h,d,b,H,t,c)
  surface(patch,mi([140,527,296,527,288,704,146,704]),0,1.602,.364,.829,1.047)
  for(const s of S)mesh(new T.BoxGeometry(.064,1.572,.076).translate(s*.351,1.821,.37),pale)
  // Each triple gives the scanline and its left and right silhouette.
  const rows=[[56,212,230],[64,191,257],[80,166,282],[90,150,291],[105,156,305],
    [119,151,312],[137,156,316],[163,154,322],[179,151,327],[185,151,344],[195,149,340],
    [205,147,327],[209,147,285],[229,143,285],[259,139,282],[278,137,279],[282,173,278],
    [304,184,270],[322,179,268],[328,157,271],[340,154,283],[355,143,294],[378,134,309],
    [395,121,348],[411,112,356],[426,109,364],[429,144,363],[442,137,362],[452,125,367],[472,120,315],[497,130,300],[522,151,281]]
  const p=[],uv=[],idx=[],n=19
  for(const [j,[v,a,b]] of rows.entries())for(let i=0;i<=n;i++){
    const s=i/n,u=a+(b-a)*s
    const z=.232+.114*Math.sin(s*pi)+.145*Math.exp(-(((u-211)/41)**2+((v-125)/26)**2))
      +.171*Math.exp(-(((u-226)/68)**2+((v-236)/153)**2))+.139*Math.exp(-(((u-223)/107)**2+((v-410)/66)**2))
    p.push((u-222)*.00622,2.606+(522-v)*.00648,z)
    uv.push(u/480,1-v/720)
    if(j&&i){const a=j*(n+1)+i;idx.push(a-n-2,a-1,a,a-n-2,a,a-n-1)}
  }
  // Close the cut edge back into the niche so the wings and feet read
  // as solid stone from the two oblique approaches.
  const edge=[0,...rows.map((_,i)=>i*(n+1)+n),...rows.map((_,i)=>(rows.length-1-i)*(n+1))]
  const flank=[]
  for(let j=1;j<edge.length;j++){
    const a=p.slice(edge[j-1]*3,edge[j-1]*3+3),b=p.slice(edge[j]*3,edge[j]*3+3)
    const A=[a[0],a[1],.171],B=[b[0],b[1],.171]
    flank.push(...a,...A,...B,...a,...B,...b)
  }
  const skirt=new T.BufferGeometry()
  skirt.setAttribute('position',new T.Float32BufferAttribute(flank,3));skirt.computeVertexNormals()
  mesh(skirt,0xc1ad95)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals();mesh(g,'uh-michael')
  const curve=new T.CatmullRomCurve3([[.743,4.719,.309],[.544,4.246,.383],[.342,3.997,.421],[.097,3.737,.517],[-.243,3.463,.537]].map(a=>new T.Vector3(...a)))
  mesh(new T.TubeGeometry(curve,13,.008,4),brass)
  for(const [r,d,c]of [[.267,.252,chalk],[.245,.26,0xb32926]])f.solid(1.225,y+2.832,d,new T.CircleGeometry(r,26),c)
  f.bar(1.225,y+2.832,.275,.41,.079,.019,chalk)
  w.block(...f.at(.003,.106),1.708,.762,angle)
}
function stRoque(f,doors,bays){
  const {box,bar}=f,{centre:x,width:b,depth:d,height:h}=doors[1],y=f.grade(x),r=2.883,z=-d+.037
  for(const bay of bays)bay.roof=y+14.29
  for(const i of [0,2]){
    const a=doors[i]
    archDoor(f,a,oak,false)
    surface(f,ventPanel,a.centre,y+4.086,.087,.523,.733)
    rim(f,a.centre,y+4.45,.097,.549,.742,.049,0x88583e)
  }
  strip(f,x,y,b,h,r,d,stone)
  arc(f,x,y+h-r,.072,b,r,.126,.141,pale,28)
  // High stone soffit, secondary arch, recessed fan and the inside cornice.
  const spring=y+h-r
  f.solid(x,spring,z+.021,new T.CircleGeometry(1,28,0,pi).scale(2.947,2.858,1),0xd0b797)
  arc(f,x,spring,z+.09,5.57,2.662,.133,.196,pale,28)
  // Concave semi-dome over the doorway, built up toward the outer lip.
  const shell=new T.PlaneGeometry(1,1,26,9),pos=shell.attributes.position
  for(let i=0;i<pos.count;i++){
    const a=pi*(pos.getX(i)+.5),v=.5+pos.getY(i)
    pos.setXYZ(i,2.837*v*Math.cos(a),2.715*v*Math.sin(a),.054+.565*v*v)
  }
  shell.computeVertexNormals();f.solid(x,spring,z,shell,pale)
  arc(f,x,spring,z+.607,5.59,2.654,.116,.111,stone,28)
  for(const [v,H,D]of [[-.173,.179,.104],[-.054,.073,.184],[.025,.092,.241]]){
    box(x,spring+v,z+D/2,b,H,D,pale)
    for(const s of S)box(x+s*(b-D)/2,spring+v,-d*.469,D,H,d+.248,pale)
  }
  for(const s of S){
    const u=x+s*3.508
    box(u,y+1.628,.143,1.067,3.491,.332,stone)
    lip(f,u,y+.715,1.278,.472)
    lip(f,u,y+3.403,1.29,.436)
    box(u,y+5.964,.047,.998,4.917,.115,stone)
    box(u,y+10.972,.043,.841,4.846,.144,stone)
    box(x+s*5.586,y+3.402,.093,2.911,.216,.213,pale)
    // Low pediments over the flanking blind fields.
    pediment(f,x+s*5.441,y+12.974,2.974,.612,false,.24)
    for(const q of S){
      const u=x+s*5.441+q*.974
      box(u,y+12.271,.114,.298,.682,.254,pale)
      for(const a of [-.114,.114])f.ball(u+a,y+12.532,.244,.084,.146,.106,stone)
      f.solid(u,y+12.356,.263,new T.TorusGeometry(.115,.032,5,13),pale)
    }
    surface(f,fill,x+s*2.337,y+.421,z+.005,1.126,6.851)
  }
  crown(f,.02,f.L-.02,y+14.293,.361)
  windowLight(f,x,y+11.967,2.182,.763,oak,false,.259)
  // Dark coffered two-leaf portal in the deep central bay, with the carved
  // swag immediately below the broken segmental head.
  const D=3.081,H=5.521
  box(x,y+3.057,z+.053,D,5.39,.127,oak)
  for(const s of S){
    const u=x+s*.763
    surface(f,oakPanel,u,y+.42,z+.129,1.482,H-.32)
    for(let j=0;j<6;j++){
      const v=y+.863+j*.858
      rim(f,u,v,z+.154,1.296,.718,.077,0x48302b)
      rim(f,u,v,z+.178,1.069,.544,.054,0x54352b)
    }
    box(x+s*1.646,y+3.05,z+.132,.222,5.627,.26,pale)
    box(x+s*1.858,y+3.551,z+.081,.127,4.645,.135,stone)
    f.ball(x+.133*s,y+1.577,z+.23,.081,.079,.069,brass)
    box(x+s*1.891,y+5.622,z+.167,.305,.844,.289,pale)
  }
  for(const [a,b,c]of [[5.901,3.467,.253],[6.244,4.289,.416],[6.405,4.48,.476]])
    box(x,y+a,z+c*.5,b,.175,c,pale)
  surface(f,fleuron,x,y+5.653,z+.357,3.487,.498,(u,t)=>.035*Math.cos(13*u*pi)+.127*Math.sin(pi*u)*Math.sin(pi*t))
  for(const s of S)box(x+s*1.145,y+6.861,z+.243,2.431,.166,.493,pale,-s*.321)
  arc(f,x,y+6.405,z+.216,4.156,.782,.14,.46,stone)
  for(let j=0;j<3;j++)box(x,y+.062+j*.112,-d/2-.128*j,b,.127,d+.276-.306*j,pale)
  for(const s of S)gate(f,x+s*1.538,y+.183,2.811,1.492,.063)
  box(x-.757,y+2.774,z+.242,.394,.263,.018,0xe5ddc9)
}

function planter(f,x,y,d){
  f.box(x,y+.337,d,.482,.689,.481,0x38312a)
  f.box(x,y+.678,d,.423,.017,.422,0x2b2216)
  for(let i=0;i<16;i++){
    const a=2.4*i,r=.183*Math.sqrt(i/16),h=1.053-.33*(i/16)+Math.sin(i*13.21)*.202
    const p=new T.Shape()
    p.moveTo(-.042,0);p.quadraticCurveTo(-.103,h*.625,0,h);p.quadraticCurveTo(.094,h*.627,.04,0)
    const g=new T.ShapeGeometry(p,4).rotateZ(-r*1.14).rotateY(a)
    f.solid(x+r*Math.cos(a),y+.671,d-r*Math.sin(a),g,[0x526226,0x324823,0x35431e,0x64723d][i%4])
  }
  f.w.block(...f.at(x,d),.52,.512,f.yaw)
}
function hotel(f,v,x,y){
  const {box,bar}=f,b=v.width,d=v.depth
  box(x,y+.095,-d*.5,b,.176,d+.094,pale)
  box(x,y+3.23,-d*.62,b,.094,d*.753,pale)
  for(const s of S){
    const u=x+s*(b-.124)/2
    box(u,y+1.669,-d*.565,.092,3.134,d*.866,0xe5d0b0)
    bar(u,y+.586,-d*.57,.127,.926,d*.834,0x766044)
    bar(u,y+1.067,-d*.57,.167,.102,d*.834,0xb1946e)
    for(let i=0;i<2;i++){
      const z=-1.138-i*1.208
      bar(u-.092*s,y+1.922,z,.116,1.19,.833,0x493723)
      bar(u-.165*s,y+1.922,z,.028,1.052,.725,0xc4a87e)
    }
    bar(x+s*.832,y+1.509,-.394,.142,2.744,.792,coal)
    f.ball(x+s*.735,y+1.432,-.639,.068,.061,.069,brass)
  }
  box(x,y+1.588,-d+.059,b,3.157,.08,0xbba687)
  for(let j=-1;j<=1;j++)bar(x+j*.538,y+2.053,-d+.113,.49,1.086,.037,0x658183)
  bar(x,y+.645,-d+.292,1.53,.918,.452,hazel)
  box(x,y+1.106,-d+.267,1.632,.096,.602,pale)
  const glow=new T.MeshBasicMaterial({color:0xffeac5})
  for(const q of [-1.28,-2.606]){
    f.column(x,y+3.021,q,.02,.016,.344,brass)
    f.ball(x,y+2.744,q,.118,.171,.118,glow,10)
    f.solid(x,y+2.723,q,new T.TorusGeometry(.148,.016,4,14),brass)
  }
  for(const a of [-1.358,1.35])planter(f,x+a,f.grade(x+a),.377)
  bar(x+1.312,y+1.942,.165,.324,.296,.043,brass)
  bar(x+.986,y+1.463,.185,.111,.22,.041,ink)
  f.ball(x+1.291,y+1.945,.209,.061,.076,.019,0x79562c)
  for(const a of [-.078,.078])bar(x+1.316,y+1.938+a,.199,.208,.008,.017,0x6b5636)
  // CCTV camera and cast metal entrance lantern.
  bar(x-1.291,y+3.655,.192,.107,.074,.344,ivory)
  box(x-1.291,y+3.653,.37,.132,.133,.272,ivory,0,.277)
  f.ball(x-1.291,y+3.611,.51,.048,.045,.018,ink)
  const u=x+4.51
  bar(u,y+2.315,.198,.05,.05,.368,iron)
  f.column(u,y+2.112,.358,.119,.075,.271,glow,4)
  f.column(u,y+2.29,.358,.026,.176,.093,iron,4)
  for(const a of S)bar(u+a*.086,y+2.106,.397,.014,.304,.015,iron,-a*.13)
}
function course(f,bays,ends){
  let i=0
  for(const [to,top]of ends){
    const a=bays[i].centre-bays[i].width/2
    for(;i<to;i++)bays[i].roof=top
    const z=bays[to-1].centre+bays[to-1].width/2
    lip(f,(a+z)/2,top-.177,z-a,.424)
  }
}
function drain(f,x,h,c){
  const y=f.grade(x)
  f.column(x,(h+y)/2,.253,.046,.053,h-y,c,7)
  for(let u=y+.36;u<h;u+=2.88)f.bar(x,u,.188,.126,.046,.258,c)
}
function drying(f,x,y,d,b,s=1){
  for(const a of S)f.bar(x+a*b*.49,y,d+.334,.035,.042,.77,iron)
  for(const q of [.37,.643])f.bar(x,y+.014,d+q,b,.012,.014,iron)
  for(let i=0;i<3;i++){
    const w=.411+.069*i,h=.468+.107*((i+s)%3)
    f.bar(x+(i-1)*.562,y-h/2+.037,d+.658,w,h,.029,[0xada29d,0xd0a5a4,0x514e4f,0x425f78][(i+s)%4],.037*i)
  }
}
function northRow(f,bays,doors){
  course(f,bays,[[2,10.734],[4,12.334],[7,14.121],[8,12.911],[10,12.697],[12,10.925]])
  const x=i=>doors[i].centre,g=i=>f.grade(x(i))
  const colors=[ochre,oak,hazel,ink,ochre,coal,oak,hazel,oak,0x2a3e56,hazel,coal,coal,coal,red,red,red]
  doors.forEach((v,i)=>archDoor(f,v,colors[i],[1,4,5,6,8,11,13,14].includes(i),i===11))
  michael(f)
  // The ochre corner with three projecting cases and a rounded central
  // upper box. The larger second house carries two weathered cases.
  const y=g(1)
  gallery(f,2.745,y+3.836,2.59,ochre,4,2.459,{carved:true})
  gallery(f,7.655,y+3.836,2.214,ochre,3,2.459)
  windowLight(f,5.371,y+4.191,1.397,2.21,ochre,true)
  curvedCase(f,5.318,y+7.647,3.636,2.712,false)
  for(const u of [2.274,8.074]){
    windowLight(f,u,y+7.611,1.184,2.516,hazel,true)
    pediment(f,u,y+10.306,1.675,.223,true)
  }
  lip(f,4.652,y+7.128,8.97,.32)
  for(const u of [10.437,15.677]){
    windowLight(f,u,y+4.357,1.051,1.968,grey,true)
    windowLight(f,u,y+8.547,1.198,2.588,grey,true)
  }
  for(const z of [4.06,7.979])gallery(f,13.031,y+z,2.987,grey,4,2.597,{carved:true})
  lip(f,12.99,y+11.707,7.678,.297)
  for(const u of [18.642,25.43]){
    gallery(f,u,g(7)+4.26,2.281,oak,3,2.356)
    windowLight(f,u,g(7)+8.372,1.432,2.554,oak,true)
  }
  for(const u of [20.99,23.318])windowLight(f,u,g(7)+4.469,1.049,1.461,oak,false,.436)
  gallery(f,22.04,g(7)+8.096,4.829,oak,7,2.761,{carved:true})
  for(const u of [18.747,22.036,25.287])windowLight(f,u,g(7)+12.488,1.173,2.179,oak,true)
  // Two exposed straight iron balconies over the blue and brown doors.
  for(const [i,h]of [[9,8.018],[10,11.495]]){
    for(const u of [28.423,31.258]){
      windowLight(f,u,g(9)+h,1.053,2.243,hazel)
      if(i===9)windowLight(f,u,g(9)+4.085,.903,1.661,hazel,true)
    }
    balcony(f,29.854,g(9)+h,4.756,ivory,.882)
  }
  // Palazzo Consiglia. The outer arched entries rise to small iron
  // balconies. The main hotel entrance is the left arch in the photograph.
  const v=g(11)
  hotel(f,doors[11],x(11),v)
  for(const i of [11,13]){
    const u=x(i)
    pediment(f,u,g(i)+3.542,2.302,.591,false,.174)
    windowLight(f,u,v+4.245,1.395,2.704,coal)
    balcony(f,u,v+4.243,1.631,iron,.352)
    windowLight(f,u,v+8.246,1.492,2.781,coal)
  }
  const middle=x(12)
  gate(f,middle,g(12)+.082,1.407,.946,.073,0x7f6e50)
  windowLight(f,middle,v+4.319,2.192,1.967,coal,false,.872)
  gallery(f,middle,v+4.195,3.034,coal,4,1.016,{open:true,carved:true})
  drying(f,middle,v+5.122,.902,2.649,1)
  gallery(f,middle,v+8.051,4.437,coal,6,2.799,{carved:true,awning:4})
  lip(f,38.154,v+7.346,9.646,.304)
  for(const u of [33.201,36.406,40.188,42.711]){
    f.box(u,v+5.513,.079,.358,11.199,.174,stone)
    lip(f,u,v+7.269,.595,.312)
    lip(f,u,v+11.311,.647,.354)
  }
  pediment(f,middle,v+11.465,4.927,.946,false,.231)
  for(const u of [34.894,38.155,41.344])windowLight(f,u,v+12.915,1.336,1.928,coal,true)
  // Distinct stagger between the red galleries and the projecting cross.
  const r=g(14)
  gallery(f,44.323,r+3.967,2.386,red,3,2.286,{awning:2})
  gallery(f,47.333,r+6.266,3.085,red,4,2.303,{carved:true})
  windowLight(f,44.377,r+7.335,1.113,2.237,red)
  windowLight(f,48.426,r+3.654,.878,1.771,red,true)
  f.bar(46.66,r+4.405,.197,.709,.258,.302,red)
  f.bar(46.66,r+4.405,.199,.259,.789,.303,red)
  f.box(45.532,r+1.826,.091,.626,.407,.168,pale)
  f.bar(45.532,r+1.826,.184,.119,.031,.028,red);f.bar(45.532,r+1.826,.183,.04,.137,.027,red)
  gate(f,x(14),r+.081,1.528,.803,.084)
  for(const u of [9.104,16.861,26.924,32.758,42.945])drain(f,u,10.368,0x826854)
}

function roqueEnd(f,bays,doors){
  course(f,bays,[[2,11.323],[4,9.671]])
  const y=f.grade(6.27),c=[0x536e62,ivory,0x554738,hazel,oak]
  doors.forEach((v,i)=>archDoor(f,v,c[i],i===2))
  for(const u of [1.204,3.157]){
    windowLight(f,u,y+4.829,1.278,1.971,grey,u>2)
    windowLight(f,u,y+8.997,1.394,2.437,hazel)
    pediment(f,u,y+11.558,1.711,.223,true,.164)
  }
  gallery(f,6.289,y+4.246,3.111,grey,4,2.425,{carved:true})
  drying(f,6.29,y+5.253,.896,2.928,2)
  gallery(f,10.597,y+7.913,4.437,ochre,6,2.721,{carved:true})
  for(const u of [6.173,9.673,12.465]){
    if(u<9){
      windowLight(f,u,y+8.856,1.487,2.683,grey)
      pediment(f,u,y+11.568,2.041,.297,false)
    }else windowLight(f,u,y+4.258,1.265,2.361,grey,true)
  }
  lip(f,6.846,y+7.479,13.345,.336)
  for(const u of [4.277,8.321,13.634])drain(f,u,y+12.472,0x7a6049)
}
function southRow(f,bays,doors){
  course(f,bays,[[2,9.826],[6,11.614],[9,11.202],[12,11.74],[15,10.596],[17,11.428],[19,10.012]])
  const paints=[oak,mint,hazel,green,ivory,hazel,coal,hazel,oak,hazel,green,oak,green,hazel,
    ivory,ivory,ivory,ivory,ivory,mint,hazel,green,ochre]
  doors.forEach((v,i)=>archDoor(f,v,paints[i],[1,3,4,6,7,8,10,11,12,14,19].includes(i)))
  // Houses nearest the St Christopher intersection are partly obscured in
  // the long views. Avoid extending the distinctive #192 front into them.
  for(const [i,c,type]of [[0,oak,0],[1,grey,1],[2,grey,0],[3,mint,2],[4,ivory,1],[5,green,0],[6,grey,2]]){
    const u=doors[i].centre,y=f.grade(u)
    if(type===0){
      for(const h of [4.264,8.364])windowLight(f,u,y+h,1.393,2.142,c,h>6)
      balcony(f,u,y+4.256,1.664,iron,.528)
    }else{
      gallery(f,u,y+4.044,2.778,c,4,2.398,{carved:i===4})
      if(type===1)gallery(f,u,y+8.036,2.917,c,4)
      else windowLight(f,u,y+8.185,1.278,2.122,c,true)
    }
    windowLight(f,u,y+11.806,1.203,1.621,c,i%2)
  }
  // VAL 313/314. Grey portal courses, gold galleries, opposing curved
  // Juliet rails. The shaped wooden apron sits on two fluted colonnettes.
  const y=f.grade(32.953)
  for(const [a,b]of [[27.587,28.376],[30.032,31.874],[34.01,36.144],[37.778,38.183]]){
    f.bar((a+b)/2,y+1.624,.064,b-a,4.052,.144,0x83817c)
  }
  for(const u of [31.699,34.211]){
    f.column(u,y+1.826,.223,.157,.192,3.035,pale,12)
    for(const a of [.255,3.427])lip(f,u,y+a,.598,.48)
    f.box(u,y+.363,.167,.455,.927,.375,stone)
  }
  curvedCase(f,32.959,y+4.517,3.466,2.398,true)
  gallery(f,32.959,y+8.542,3.687,ochre,5,2.62,{carved:true})
  for(const u of [29.19,36.944]){
    windowLight(f,u,y+4.497,1.519,2.45,ochre,true)
    bowRail(f,u,y+4.478)
    windowLight(f,u,y+8.559,1.512,2.681,ochre,true)
    pediment(f,u,y+11.355,1.931,.356,false)
  }
  lip(f,32.857,y+7.847,10.654,.369)
  // Green cases flank the taller arched portal of #196. A dark green
  // devotional plaque and small scrolls sit just above its fanlight.
  const z=f.grade(44.565)
  gallery(f,41.052,z+4.027,2.64,coal,4,2.444)
  gallery(f,44.561,z+7.803,3.519,0x46564a,5,2.484,{carved:true})
  windowLight(f,44.571,z+5.057,1.139,1.075,oak,false,.451)
  for(const u of [41.1,48.122])windowLight(f,u,z+8.064,1.248,2.438,green,true)
  windowLight(f,48.112,z+4.23,1.436,2.327,ivory)
  balcony(f,48.112,z+4.234,2.012,iron,.661)
  lip(f,44.565,z+3.935,2.87,.341)
  f.ball(44.573,z+4.628,.143,.491,.586,.171,0x234337,11)
  arc(f,44.566,z+4.542,.185,1.167,.671,.147,.318,pale)
  for(const a of S)f.solid(44.566+a*.606,z+4.284,.258,new T.TorusGeometry(.186,.053,5,12),stone)
  f.ball(44.493,z+4.813,.309,.138,.195,.096,0x547760,8)
  f.ball(44.569,z+4.441,.32,.33,.25,.086,0x365848,8)
  for(const u of [41.101,44.584,48.11])windowLight(f,u,z+11.821,1.153,1.841,green,true)
  // The upper limit of the photographed red case is the open balcony.
  const a=f.grade(55.24)
  windowLight(f,51.795,a+4.181,1.21,2.143,hazel,true)
  balcony(f,51.797,a+4.162,1.854)
  gallery(f,55.247,a+4.117,2.606,grey,3,2.207)
  gallery(f,55.247,a+7.593,3.702,red,5,2.287,{carved:true})
  balcony(f,55.247,a+10.944,3.212,red)
  for(const u of [51.786,58.338]){
    windowLight(f,u,a+7.91,1.057,1.966,hazel,true)
    windowLight(f,u,a+11.317,1.247,1.914,red)
  }
  windowLight(f,55.236,a+10.965,1.681,2.39,red)
  windowLight(f,58.329,a+4.35,1.187,1.728,grey)
  // VAL 317–319. Three matching pale doors support three stacked cream
  // cases, then a pair of green bays at the Archbishop Street end.
  const q=f.grade(63.18)
  for(const v of [3.994,7.575,11.076])gallery(f,63.167,q+v,3.991,ivory,5,2.389,{carved:v<5,awning:v<5?1:null})
  drying(f,63.175,q+4.938,.918,3.826,3)
  for(const u of [60.145,66.194])pier(f,u,q-.066,3.784,.239,.127)
  const e=f.grade(70.671)
  for(const [u,c]of [[68.037,mint],[75.605,green]]){
    gallery(f,u,e+3.621,2.427,c,3,2.324,{depth:.805})
    windowLight(f,u,e+6.824,1.127,1.769,ivory)
    gallery(f,u,e+9.227,2.767,ivory,4,2.122)
  }
  windowLight(f,70.706,e+3.963,1.283,2.055,grey)
  balcony(f,70.706,e+3.996,1.822,ivory,.396)
  gallery(f,70.706,e+6.747,3.494,ivory,4,2.195,{awning:1})
  windowLight(f,70.706,e+10.327,1.631,2.459,oak)
  balcony(f,70.706,e+10.31,3.24,iron,.749)
  for(let k=0;k<4;k++){
    const u=69.79+.593*k
    f.column(u,e+10.493,.6,.207,.123,.344,0x915638)
    f.ball(u,e+10.812,.59,.224,.208,.196,0x475032,6)
  }
  for(const u of [69.501,71.871])planter(f,u,f.grade(u),.326)
  surface(f,routePlate,77.059,e+3.36,.113,.846,.123)
  for(const u of [3.985,11.248,16.09,23.463,27.45,38.432,49.972,60.061,66.549,74.062])
    drain(f,u,f.grade(u)+13.163,0x736450)
}
export function ursulaHouses(w,face,id,edge,bays,piece){
  const doors=ursulaHouseCuts(id,edge)
  if(!doors)return false
  const bar=(u,y,d,b,h,t,c,tilt=0)=>piece?piece(face,u,y,d,b,h,t,c,Math.min(b,h,t)<.047,tilt):face.box(u,y,d,b,h,t,c,tilt)
  const f={...face,bar,w}
  if(id===church)stRoque(f,doors,bays)
  else if(id===south)southRow(f,bays,doors)
  else if(edge===0)northRow(f,bays,doors)
  else roqueEnd(f,bays,doors)
  return true
}
