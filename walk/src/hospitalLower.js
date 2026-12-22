import * as T from 'three'
import {annaDoor,annaFrame,annaGrate,annaPipe,annaRail,annaWire,annaUnit} from './annaStreet.js'
import {arc,crown} from './merchantsStone.js'
import {glass,surface} from './storefront.js'

// Old Hospital Street between Merchants and St Paul. See hospital-lower.md
// for the original street views and which elevations are inferred.
const south=261426788,corner=261426790,green=261426825,short=261426848,low=261426824
const stone='stone',light='light',old='dark',iron=0x272b2d,lead=0x616567,coal=0x242522
const grey=0x626c73,ash=0x92a2ae,chalk=0xe3dcc5,cream=0xd5c29b,buff=0xc39467
const greenwood=0x1d5d4b,teal=0x34645e,fir=0x26493e,bark=0x725345,cherry=0x7b2729
const navy=0x384c6a,greenDoor=0x136232,yellow=0xb89959
const S=[-1,1],pi=Math.PI
const frontages=new Map()
function plan(id,edge,d){
  frontages.set(id+'-'+edge,d.map(([centre,width,depth,height])=>({centre,width,depth,height})))
}
// Measured from the end of each footprint edge. The number 151 front has
// a narrow brown entrance, a dark four-leaf door and a teal door in order.
plan(south,2,[[3.075,1.216,.561,2.717],[9.705,1.253,.63,2.846],[15.703,1.282,.587,2.922],
  [21.901,1.414,.64,2.907],[27.958,1.206,.548,2.772],[32.778,1.493,.652,3.027],
  [39.439,1.685,.918,3.624]])
plan(corner,2,[[2.441,1.237,.568,2.759],[8.13,1.368,.615,2.861],
  [11.327,1.056,.481,2.473],[17.734,2.326,.551,2.682]])
plan(corner,3,[[4.328,1.187,.612,3.225],[6.558,1.987,.628,3.119],
  [9.228,1.874,.603,3.063],[12.137,1.243,.466,2.653],[14.833,1.087,.516,2.613],
  [17.871,1.246,.457,2.631],[23.744,1.385,.533,2.791],[26.805,1.116,.43,2.667],
  [30.136,1.338,.544,2.731],[34.274,1.171,.617,2.599],[39.394,1.216,.454,2.604]])
plan(corner,4,[[2.43,1.119,.466,2.58],[8.494,1.432,.487,2.892],[15.247,1.251,.51,2.77],
  [18.53,1.236,.461,2.732],[24.634,1.62,.557,3.155],[30.305,1.142,.483,2.556],
  [37.248,1.46,.553,2.956],[43.73,1.254,.572,2.723],[48.359,1.761,.638,3.028]])
plan(corner,5,[[2.589,1.419,.644,2.911],[6.329,1.217,.463,2.618],[11.383,1.298,.491,2.881]])
plan(green,8,[[5.865,1.306,.607,2.818],[22.241,1.683,.527,2.769]])
plan(short,3,[[3.046,1.301,.568,2.723],[10.266,1.313,.487,2.66]])
for(const edge of [1,2,3,4])plan(low,edge,[])
export function hospitalLowerCuts(id,edge){return frontages.get(id+'-'+edge)}

// The DSM at the little service yard is just three to four metres above
// the road. The ordinary housing fallback would create a false apartment
// block in front of the old hospital. All values here are absolute metres.
const southHeights=[-4.57,-4.57,-3.6,-3.6,-.67,-.67,.31,.31,-4.59,-4.59,-4.59]
const heights={
  2:[2.05,4.261,4.261,4.261,3.503],
  3:[3.503,3.503,.623,-1.026,-1.026,.311,.311,-1.631,-6.476,-6.476],
  4:[-6.476,-6.476,-6.476,-4.572,-4.572,-4.572,-6.296,-6.296,.348,.348,.348,-2.54],
  5:[-2.54,-2.54,-3.787]
}
export function hospitalLowerRoofs(id,edge,bays){
  if(id===south&&edge===2)for(const [i,bay]of bays.entries())bay.roof=southHeights[i]??bay.roof
  if(id===corner&&heights[edge])for(const [i,bay] of bays.entries())bay.roof=heights[edge][i]??bay.roof
  if(id===short&&edge===3)for(const b of bays)b.roof=-6.45
  if(id===low)for(const b of bays){
    const end=edge===1||edge===2&&b.centre<4.01
    b.roof=end?-13.92:edge===4&&b.centre<5?-14.57:-15.52
  }
  if(id===green&&edge===8)for(const b of bays)b.roof=-9.574
}
export function hospitalLower(w,face,id,edge,bays,piece){
  const cuts=hospitalLowerCuts(id,edge)
  if(!cuts)return false
  const f=annaFrame(w,face)
  if(id===south)southRow(f,cuts,bays)
  else if(id===low)service(f,edge,bays)
  else if(id===short)endBlock(f,cuts,bays)
  else if(id===green)opposite(f,cuts,bays)
  else if(edge===3)stPaul(f,cuts,bays)
  else if(edge===4)hospital(f,cuts,bays)
  else if(edge===2)stNicholas(f,cuts,bays)
  else merchants(f,cuts,bays)
  f.finish()
  return true
}

const tape=(key,w,h)=>q=>[key,w,h,q]
const paul=tape('hl-paul',1536,1023),pedestal=tape('hl-pedestal',555,741)
const flatPane=paul([92,90,126,90,126,121,92,122])
const darkPane=paul([381,397,392,398,392,426,381,426])
const rearPane=paul([676,491,686,491,686,508,676,508])
const stairPane=pedestal([398,135,432,129,432,186,398,194])
const leafPane=paul([451,245,458,250,458,281,451,278])
const panes=[flatPane,darkPane,rearPane,stairPane,leafPane]
const carvedPanel=pedestal([409,240,438,249,440,305,410,295])
const sunPanel=paul([173,188,227,214,227,247,173,225])
const clinicLight=paul([663,542,689,543,689,589,663,589])
const upright=paul([665,489,688,490,688,530,665,529])
const greyCarriage=paul([78,457,203,466,202,573,77,592])
const tealCarriage=paul([249,500,320,500,320,581,249,586])
const chiave=paul([75,403,205,415,205,460,77,448])
const fanlight=paul([250,462,320,466,320,496,249,493])
const plaque=pedestal([276,399,317,400,316,436,276,436])

function roof(f,bays){
  for(const {centre:x,width:b,roof:v}of bays){
    crown(f,x-b/2,x+b/2,v,.423)
    f.box(x,v+.151,.024,b,.316,.301,stone)
    f.box(x,v+.334,.041,b+.033,.075,.391,light)
  }
}
function casing(f,x,y,b,h,m,blind=false,grate=false){
  const {bar,box}=f,n=Math.abs(Math.round(8*x+3*y))
  box(x,y+h/2,.067,b+.143,h+.135,.099,0x49453e)
  bar(x,y+h/2,.117,b,h,.055,m)
  if(blind){
    for(const s of S){
      const u=x+s*b*.241
      bar(u,y+h/2,.16,b*.427,h-.12,.057,m)
      for(let i=1;i<18;i++)bar(u,y+i*h/18,.194,b*.383,.053,.065,m,0,.529)
    }
  }else{
    surface(f,panes[n%panes.length],x,y+.054,.149,b-.112,h-.103)
    glass(f.w,f,x,y+.054,.157,b-.112,h-.103)
    for(const k of [.33,.704])bar(x,y+h*k,.168,b,.046,.038,m)
  }
  bar(x,y+.5*h,.183,.052,h,.067,m)
  for(const s of S)box(x+s*(b*.5+.088),y+h*.5,.09,.122,h+.148,.137,stone)
  box(x,y-.064,.133,b+.319,.132,.262,light)
  box(x,y+h+.073,.093,b+.288,.14,.186,stone)
  if(grate){
    for(let i=-3;i<=3;i++)bar(x+i*b*.13,y+h*.5,.253,.026,h+.06,.026,iron)
    for(const i of [.137,.73,.839])bar(x,y+i*h,.267,b+.088,.03,.039,iron)
  }
}

function bracket(f,x,y,d){
  const shape=new T.Shape()
  shape.moveTo(.026,.025);shape.lineTo(d,.025);shape.lineTo(d,-.138)
  shape.bezierCurveTo(d*.97,-.391,d*.524,-.207,d*.475,-.504)
  shape.bezierCurveTo(d*.401,-.747,d*.115,-.62,.026,-.648)
  shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:.239,bevelEnabled:false,curveSegments:4})
  g.rotateY(-pi/2).translate(.1195,0,0)
  f.solid(x,y,0,g,stone)
  f.box(x,y-.071,d/2,.291,.137,d+.018,light)
}

// Framed aprons, underside brackets, narrow end lights and an occasional
// tilted-open sash. End lights stay transparent from the street’s steep view.
export function casework(f,x,y,b,h,c,n=4,opened=false,longPanel=false,supported=true){
  const d=b>2.4?.884:.792,{bar,box}=f,step=b/n
  const sill=Math.min(h*.29,.714),high=h-.182,trans=h*.747
  const num=supported?(b>2.389?3:2):0
  for(let i=0;i<num;i++)bracket(f,x+(i/(num-1)-.5)*(b-.407),y-.175,d)
  box(x,y-.101,d*.5,b+.145,.204,d+.129,stone)
  box(x,y+.051,d*.5,b+.085,.103,d+.121,c)
  box(x,y+h*.494,d*.457,b-.159,h*.968,d*.903,(Math.floor(x+y)&1)?0x313639:0x403f39)
  box(x,y+sill*.5,d*.5,b,sill,d,c)
  for(const s of S){
    const u=x+s*(b*.5-.062)
    for(const z of [.116,d-.025])bar(u,y+h*.492,z,.136,h*.984,.118,c)
    bar(u,y+sill+(high-sill)/2,d*.5,.089,high-sill,d-.128,0x4d5656)
    for(const t of [.069,sill,trans,high])bar(u,y+t,d*.5,.174,.073,d,c)
    for(const z of [.173,d-.147])bar(x+s*b*.504,y+sill*.5,z,.041,sill*.683,.057,c)
    for(const t of [.168,sill-.156])bar(x+s*b*.504,y+t,d*.504,.041,.052,d-.318,c)
  }
  const pale=c===cream||c===chalk
  for(let i=0;i<n;i++){
    const u=x+(i+.5-n/2)*step
    const sample=panes[(i+Math.floor(x))%panes.length]
    surface(f,sample,u,y+sill,d-.041,step-.037,high-sill)
    glass(f.w,f,u,y+sill,d+.055,step-.048,high-sill)
    bar(u,y+trans,d+.088,step,.056,.071,c)
    if(i===1&&opened){
      // Hinged upper edge and two braces on the lifted lower sash.
      const height=trans-sill-.055,theta=.682
      bar(u,y+sill+height*.5,d+.06,step-.066,height,.054,0x292f30)
      const z=d+.121+Math.sin(theta)*height/2
      const v=y+trans-Math.cos(theta)*height/2
      bar(u,v,z,step-.091,height,.049,pale?0xb6b4a2:0x697679,0,-theta)
      for(const s of S)bar(u+s*(step*.5-.028),v,z,.066,height,.063,c,0,-theta)
      bar(u,y+trans-Math.cos(theta)*height,d+.121+Math.sin(theta)*height,step,.067,.061,c)
    }
  }
  for(let j=0;j<=n;j++)bar(x+(j-n*.5)*step,y+(h+sill)*.5,d+.065,j%n?.059:.097,h-sill,.092,c)
  let left=x-b/2
  for(const dx of longPanel?[b*.234,b*.532,b*.234]:Array(n).fill(step)){
    const u=left+dx/2
    if(pale)surface(f,dx>.83?sunPanel:carvedPanel,u,y+.134,d+.007,dx-.133,sill-.231)
    for(const s of S){
      bar(u+s*(dx/2-.058),y+sill*.5,d+.045,.046,sill-.18,.083,c)
      bar(u,y+sill*.5+s*(sill*.5-.111),d+.046,dx-.094,.055,.085,c)
    }
    left+=dx
  }
  for(const [h0,a,t] of [[.064,.107,.13],[sill,.126,.111],[high,.125,.138],[h-.054,.147,.225]]){
    box(x,y+h0,d*.5,b+t,a,d+t,c)
  }
  box(x,y+h+.049,d*.5,b+.31,.046,d+.366,pale?0x8e7455:0x54473a)
}
function balcony(f,x,y,b,c,kind=0){
  casing(f,x,y+.081,1.184,2.166,c)
  const d=kind===2?.994:.795
  if(kind===2){
    f.box(x,y-.113,d*.5,b+.118,.2,d+.127,stone)
    for(let i=0;i<=15;i++){
      const u=x+b*(i/15-.5)
      annaWire(f,[[u,y+.021,d-.077],[u,y+.302,d+.092],[u,y+.823,d-.053],[u,y+1.012,d-.058]],.017,iron,5)
    }
    for(const s of S)for(let i=1;i<=6;i++)f.bar(x+s*b*.5,y+.502,d*i/7,.021,.975,.028,iron)
    for(const s of S)f.bar(x+s*b*.5,y+1.008,d*.5,.059,.055,d,iron)
    f.bar(x,y+1.011,d-.051,b+.058,.059,.061,iron)
  }else annaRail(f,x,y,b,kind===1?0x726858:iron,d,kind===1)
  for(const s of S)bracket(f,x+s*(b/2-.263),y-.18,d*.93)
}
function drying(f,x,y,d,long=false){
  const colors=long?[0x344d8b,0x355d9e,0xa3c1cf,0xe9ded2,0x34323c]:[0x46423e,0xdecfd4,0x806876]
  const width=long?2.136:1.257
  annaWire(f,[[x-width*.609,y+.06,d-.211],[x-width*.5,y,d],[x,y-.066,d+.052],[x+width*.5,y,d],[x+width*.61,y+.041,d-.216]],.009,grey)
  for(const s of S)f.bar(x+s*width*.509,y+.025,d-.251,.037,.038,.702,iron)
  colors.forEach((col,i)=>{
    const a=x+width*((i+.5)/colors.length-.5),h=.553+(i*3%5)*.063
    f.bar(a,y-.044-h*.5,d+.039,.354,h,.036,col,.04*(i%3-1),.063)
    if(i===1||i===4)for(const s of S)f.bar(a+s*.091,y-h-.217,d+.058,.142,.378,.034,col,s*.089,.067)
    for(const s of S)f.bar(a+s*.121,y-.039,d+.097,.032,.084,.022,0xac8d59)
  })
}

// Work across the mitre itself. The figure is a shaped relief rather than
// a rectangular image of the corner. Widths follow the hood, two sleeves,
// rope belt and flared hem in the 2019 detail photograph.
function francis(f){
  const [X,Z]=f.at(0),yaw=f.yaw-pi/4,w=f.w,base=f.grade(0)
  const C=Math.cos(yaw),Sine=Math.sin(yaw)
  const at=(u,d)=>[X+C*u+Sine*d,Z-Sine*u+C*d]
  const box=(u,y,d,b,h,t,m,tilt=0,rx=0)=>{
    const [x,z]=at(u,d);w.box(x,base+y,z,b,h,t,m,yaw,tilt,rx)
  }
  const solid=(u,y,d,g,m)=>{const [x,z]=at(u,d);w.mesh(g,m,x,base+y,z,yaw)}
  const ball=(u,y,d,r,m)=>{const [x,z]=at(u,d);w.ball(x,base+y,z,r,r,r,m,7)}
  const frame={solid},scale=.00374
  const lines=[[110,247,279],[119,233,293],[142,220,303],[168,213,309],[185,227,307],
    [192,199,313],[205,178,328],[223,174,341],[241,177,350],[267,196,360],[281,205,348],
    [304,204,341],[330,205,338],[352,202,325],[405,199,326],[486,195,334],[561,193,340],
    [573,196,344],[602,182,344],[623,173,354],[645,170,359]]
  const verts=[],uv=[],idx=[],stride=17
  for(const [j,[yy,l,r]] of lines.entries())for(let i=0;i<stride;i++){
    const k=i/(stride-1),px=l+(r-l)*k
    const body=Math.sin(pi*k)**.505*(yy<192?.133:yy<281?.228:yy>573?.092:.159)
    const pleats=yy>332&&yy<567?.017*Math.sin(k*31.3):0
    verts.push((px-263)*scale,(645-yy)*scale,.288+body+pleats)
    uv.push(px/555,1-yy/741)
    if(i&&j){
      const n=j*stride+i
      idx.push(n-stride-1,n-1,n,n-stride-1,n,n-stride)
    }
  }
  const figure=new T.BufferGeometry()
  figure.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  figure.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  figure.setIndex(idx);figure.computeVertexNormals()
  solid(0,3.499,0,figure,'hl-francis')
  solid(-.018,5.351,.289,new T.TorusGeometry(.192,.019,5,24),0x787a73)
  // Warm limestone rustication behind the figure and cable of small bulbs.
  for(let j=0;j<18;j++)box(0,.143+j*.354,-.174,1.145,.337,.526,j<2?old:stone)
  for(const side of S){
    box(side*.641,2.307,-.471,.139,4.61,.26,stone)
    box(side*.677,4.579,.159,.021,2.078,.026,0x69655b)
    for(let j=0;j<=4;j++)ball(side*.677,3.684+j*.426,.182,.033,0xd9d2b8)
  }
  const arcPts=[]
  for(let j=0;j<=20;j++){
    const a=pi*j/20
    arcPts.push([.677*Math.cos(a),5.547+.428*Math.sin(a),.174])
    if(j%4===2)ball(.677*Math.cos(a),5.547+.428*Math.sin(a),.194,.034,0xd9d2b8)
  }
  annaWire(frame,arcPts,.012,0x6b665c,20)
  box(.31,4.617,.437,.034,2.457,.035,lead,-.024)
  ball(.34,5.817,.441,.048,lead)
  box(0,.236,.182,.619,.471,.486,stone)
  for(const [v,a,b,d]of [[.518,.628,.099,.395],[.653,.537,.183,.336],[3.022,.671,.128,.378],
    [3.184,.732,.186,.401],[3.319,.856,.092,.468],[3.406,1.003,.094,.523],[3.47,1.072,.054,.568]]){
    box(0,v,.173,a,b,d,light)
  }
  const taper=new T.Shape()
  taper.moveTo(-.172,.69);taper.lineTo(.172,.69);taper.lineTo(.327,3.03);taper.lineTo(-.327,3.03);taper.closePath()
  solid(0,0,.119,new T.ExtrudeGeometry(taper,{depth:.219,bevelEnabled:false}),light)
  for(const s of S)box(s*.214,1.859,.345,.033,2.236,.043,0xd0c4ae,-s*.064)
  surface(frame,plaque,0,2.322,.352,.365,.318)
  box(0,2.757,.352,.451,.038,.037,0xc9bfa8)
}
function carDoor(f,cut,m,map,top){
  const {centre:x,width:b,depth:d,height:h}=cut,base=annaDoor(f,cut,m,.494)
  const z=.206-d
  surface(f,map,x,base+.118,z,b-.046,h-.623)
  surface(f,top,x,base+h-.484,z+.017,b-.043,.474,null,.474)
  const n=map===greyCarriage?4:2
  for(let j=0;j<=n;j++)f.bar(x+(j/n-.5)*(b-.054),base+(h-.442)*.5,z+.021,.058,h-.521,.058,m)
  for(const v of [.218,1.117,h-.52])f.bar(x,base+v,z+.023,b-.019,.073,.046,m)
  for(const s of S)f.ball(x+s*.121,base+1.306,z+.07,.046,.054,.047,0xb4996c)
  f.box(x,base+h+.046,.121,.166,.234,.212,light)
}

function stPaul(f,cuts,bays){
  const {grade,box,bar}=f,g=grade(0)
  francis(f)
  for(const [i,c]of cuts.entries()){
    if(i===1||i===2)carDoor(f,c,i===1?0x384448:teal,i===1?greyCarriage:tealCarriage,i===1?chiave:fanlight)
    else annaDoor(f,c,i===0?0x956632:[0x87674d,chalk,greenwood,grey][i%4],i===0?.436:0)
  }
  for(let j=0;j<27;j++)box(.477,g+.164+j*.352,.043,.934,.333,.139,stone)
  box(1.527,g+3.156,.129,3.055,.123,.257,light)
  box(4.328,grade(4.328)+3.507,.095,.229,.328,.174,light)
  f.ball(4.328,grade(4.328)+3.571,.195,.091,.116,.067,0xab9872)
  // A small tablet, as on the plain 151 doorway. The sign underneath
  // the lamppost belongs on the other street.
  tag(f,3.321,grade(4.328)+2.026,.17,.254,.136,'151')
  const a=g+3.579
  for(let j=0;j<4;j++){
    const v=a+j*3.618
    casework(f,2.568,v,2.796,2.566,j===1?cream:chalk,4,j===0,true)
    casework(f,6.527,v,2.763,2.569,j%2?cream:chalk,4,false,true)
    if(j<2)balcony(f,9.347,v+.046,1.813,grey,1)
    else casing(f,9.347,v+.448,1.213,1.936,grey,true)
    if(j===0)drying(f,9.356,v+1.225,1.062)
  }
  // Yellow cloth inside the tilted window, immediately above the grey gate.
  for(let j=-4;j<=4;j++){
    const height=.619+.161*Math.cos(j*.339)-.029*j
    bar(6.527+j*.082,a+1.479-height/2,.994+.024*Math.sin(j*2.731),.089,height,.031,
      [0xd4a559,0xe2b569,0xc7984a][(j+4)%3],-.062,-.061)
  }
  const knot=grade(12.137)+3.599
  for(const [j,v] of [knot,knot+3.096,knot+6.198,knot+9.315].entries()){
    if(j===0){
      for(const u of [12.218,15.115])casework(f,u,v,2.568,2.492,cream,4,u<14)
      drying(f,13.413,v+1.629,1.186,true)
    }else{
      casework(f,13.677,v,2.597,2.499,j===1?cherry:chalk,4)
      for(const side of S){
        const u=13.677+side*2.346
        if(j===1||j===3)balcony(f,u,v,1.734,lead,2)
        else casing(f,u,v+.499,1.167,1.666,grey,true)
      }
    }
  }
  // Tall grey, caramel and end blue boxes on the downhill run.
  const axes=[[17.932,'Clil',ash],[20.794,'Clil',buff],[23.751,'llcl',cream],
    [26.838,'cicw',chalk],[30.119,'cliw',bark],[34.271,'iii',chalk],[37.005,'cwl',cream],[39.455,'ccw',navy]]
  for(const [x,order,c]of axes){
    const y=grade(x),top=bays[Math.floor(x/bays[0].width)].roof
    if(x===20.794||x===37.005)casing(f,x,y+.838,1.127,1.556,c,false,true)
    upper(f,x,order,c,y+3.228,top)
  }
  annaUnit(f,13.65,grade(13.65)+2.242,.277)
  annaUnit(f,31.456,grade(31.456)+2.254,.298)
  for(const x of [10.397,22.147,32.242])annaPipe(f,x,grade(x)+.114,bays[Math.floor(x/bays[0].width)].roof-grade(x)-.739)
  annaWire(f,[[3.85,g+3.176,.149],[7.221,grade(7.221)+3.361,.226],[10.437,grade(10.437)+3.243,.283],
    [20.194,grade(20.194)+2.898,.327],[31.461,grade(31.461)+2.789,.174],[41.316,grade(41.316)+3.693,.156]],.017,iron,32)
  roof(f,bays)
}

function upper(f,x,order,c,first,top){
  const storeys=Math.min(order.length,Math.max(1,Math.floor((top-first-.069)/2.989)))
  const step=Math.min(3.929,(top-first-.236)/storeys)
  for(let i=0;i<storeys;i++){
    const y=first+i*step,kind=order[i]
    const h=Math.min(2.517,step-.558)
    if(h<1.14)continue
    if(kind==='c'||kind==='C')casework(f,x,y,kind==='C'?2.608:2.209,h,c,kind==='C'?4:3,i===1)
    else if(kind==='i'||kind==='b')balcony(f,x,y,1.874,c,kind==='b'?2:0)
    else casing(f,x,y+.448,1.089,Math.min(h-.368,1.814),c,kind==='l')
  }
}
function noEntry(f,x,y){
  f.box(x,y,.156,.121,.25,.277,lead)
  f.solid(x,y,.311,new T.CircleGeometry(.37,32),0xf3ead6)
  f.solid(x,y,.316,new T.CircleGeometry(.354,32),0xb3362b)
  f.box(x,y,.324,.536,.139,.012,0xf1edda)
}
function stNicholas(f,cuts,bays){
  const {L,grade,box}=f
  for(const [i,c] of cuts.entries())annaDoor(f,c,[bark,fir,grey,0x424147][i],i===1?.459:0)
  for(let j=0;j<27;j++)box(L-.475,grade(L)+.164+j*.352,.041,.925,.333,.145,stone)
  noEntry(f,L-1.452,grade(L)+2.431)
  const v=grade(L)+3.164
  box(L-2.291,v,.125,4.596,.134,.261,light)
  for(const x of [5.264,14.394])casing(f,x,grade(x)+.852,1.082,1.671,teal,false,true)
  for(const [x,k,c]of [[2.466,'icili',cream],[5.264,'wllww',grey],[8.113,'ciicl',chalk],[11.388,'lwllw',teal],
    [14.394,'iwiww',bark],[17.756,'iiiii',0x716959]]){
    const cap=bays[Math.floor(x/bays[0].width)].roof
    upper(f,x,k,c,grade(x)+3.472,cap)
  }
  annaPipe(f,12.954,grade(12.954)+.171,17.44,grey)
  roof(f,bays)
}

function merchants(f,cuts,bays){
  // The narrow sightline through the open red leaves at Kween shows the
  // green case, shallow fanlight and pale stone arch immediately opposite.
  for(const [i,c]of cuts.entries())annaDoor(f,c,[fir,bark,ash][i],i===0?.292:i===2?.391:0)
  const x=cuts[0].centre,y=f.grade(x)
  const b=2.437
  casework(f,x,y+3.503,b,2.41,greenwood,4,false,true)
  casework(f,x,y+7.142,b,2.371,cream,4,true)
  balcony(f,x,y+10.891,2.186,bark,1)
  for(let j=0;j<22;j++)f.box(.429,y+.14+.349*j,.063,.814,.337,.142,stone)
  upper(f,6.33,'cil',cream,f.grade(6.33)+3.649,bays[1].roof)
  casing(f,8.782,f.grade(8.782)+.933,.896,1.566,0x53654c,false,true)
  upper(f,8.782,'wll',bark,f.grade(8.782)+3.585,bays[1].roof)
  upper(f,11.383,'ciw',ash,f.grade(11.383)+3.457,bays[2].roof)
  annaPipe(f,4.853,f.grade(4.853)+.121,14.281,lead)
  annaWire(f,[[.241,y+3.235,.136],[4.86,y+2.962,.254],[8.312,y+3.103,.111],
    [13.581,f.grade(13.581)+3.143,.112]],.023,iron,13)
  roof(f,bays)
}

function hospital(f,cuts,bays){
  // From St Paul back towards Merchants. The roof scan picks up a lower
  // run, a pair of taller houses, a dip and finally a taller tenement.
  const {box,grade}=f
  const colors=[navy,bark,grey,0x50624d,bark,ash,greenwood,cream,fir]
  for(const [i,cut]of cuts.entries()){
    const x=cut.centre,y=grade(x)
    annaDoor(f,cut,colors[i],[0,.463,0,0,.591,0,.476,0,.386][i])
    if(i===1||i===4||i===8){
      const b=cut.width
      for(const side of S){
        box(x+side*(b*.5+.238),y+1.611,.091,.188,3.207,.179,stone)
        box(x+side*(b*.5+.231),y+.23,.134,.303,.463,.253,old)
      }
      box(x,y+cut.height+.126,.153,b+.687,.156,.298,light)
      box(x,y+cut.height+.208,.183,b+.839,.063,.369,stone)
    }else{
      box(x+.978,y+1.317,.107,.165,.249,.097,0x79766d)
      f.bar(x+.981,y+1.343,.163,.116,.024,.041,0xb5ab90)
    }
  }
  const row=[
    [2.43,'ci',navy],[5.54,'lw',grey],[8.494,'ii',0x7d5b41],
    [11.877,'lw',chalk],[15.247,'cic',cream],[18.53,'clc',ash],
    [21.773,'wll',lead],[24.634,'cii',chalk],[27.44,'wl',teal],[30.305,'ic',cream],
    [33.812,'iil',teal],[37.248,'bbii',bark],[40.466,'jwww',grey],
    [43.73,'ibii',fir],[46.004,'wll',lead],[48.359,'CiC',cream]
  ]
  for(const [i,[x,order,c]]of row.entries()){
    const top=bays[Math.floor(x/bays[0].width)].roof,y=grade(x)
    const isWindow=cuts.every(cut=>Math.abs(cut.centre-x)>1.31)
    if(isWindow){
      casing(f,x,y+1.022,1.124,1.564,c,false,true)
      if(i%3)annaGrate(f,x,y+.181,.814,.419)
    }
    const base=y+([8.494,24.634,37.248,48.359].includes(x)?4.108:3.518)
    if(x===40.466){
      // Shallow arched openings with flush guards on the common stair.
      for(let k=0;k<4;k++){
        const h=base+k*3.493
        casing(f,x,h+.16,1.263,1.974,grey)
        arc(f,x,h+2.137,.121,1.318,.387,.124,.178,light,14)
        f.solid(x,h+2.124,.148,new T.CircleGeometry(1,16,0,pi).scale(.632,.343,1),coal)
        for(let j=-4;j<=4;j++)f.bar(x+j*.143,h+.559,.279,.026,.897,.031,iron)
        f.bar(x,h+.981,.274,1.442,.051,.049,iron)
      }
    }else upper(f,x,order,c,base,top)
  }
  for(const [a,b]of [[.08,12.683],[12.706,25.369],[25.395,33.876],[33.932,46.511],[46.545,f.L-.015]]){
    const x=(a+b)/2,y=grade(x)+3.267
    box(x,y,.093,b-a,.121,.192,stone)
    box(x,y+.097,.128,b-a,.081,.243,light)
    annaWire(f,[[a,grade(a)+3.157,.133],[x,y-.342,.177],[b,grade(b)+3.155,.137]],.019,iron,14)
    if(a>.191)annaPipe(f,a,grade(a)+.156,bays[Math.floor(a/bays[0].width)].roof-grade(a)-.776,grey)
  }
  annaUnit(f,10.073,grade(10.073)+3.786,.344)
  annaUnit(f,28.916,grade(28.916)+4.647,.336)
  drying(f,15.242,grade(15.242)+5.106,1.194)
  noEntry(f,f.L-1.168,grade(f.L)+2.228)
  roof(f,bays)
  busStop(f.w)
}

// Render only the wall of the lower tenement facing Old Hospital Street.
// The longer Merchants facade is supplied by hospitalWest.js.
function endBlock(f,cuts,bays){
  const {grade}=f
  for(const [i,c]of cuts.entries())annaDoor(f,c,i?teal:grey,0,true)
  for(const [i,x]of [3.046,6.683,10.266,12.855].entries()){
    const y=grade(x),top=bays[0].roof
    if(i%2===1)casing(f,x,y+1.063,1.106,1.443,grey,false,true)
    for(let j=0;j<3;j++){
      const h=top-9.041+j*2.944
      if(i===0||i===2){
        casing(f,x,h+.055,1.076,1.993,j===2?lead:chalk)
        annaRail(f,x,h,1.771,j===2?iron:chalk,.727)
        for(const s of S)bracket(f,x+s*.608,h-.179,.68)
      }else casing(f,x,h+.428,1.055,1.451,grey)
    }
  }
  annaUnit(f,7.735,grade(7.735)+3.286,.321)
  annaPipe(f,1.023,grade(1.023)+.143,bays[0].roof-grade(1.023)-.528,grey)
  roof(f,bays)
}

function opposite(f,cuts,bays){
  const {box,bar,grade}=f
  const h=bays[0].roof
  // The large patched render field and sparsity of openings distinguish
  // this wall from the residential street on the opposite side.
  box(f.L/2,h-2.023,.057,f.L-.074,4.018,.086,0xdacdb2)
  box(f.L/2,h-.31,.11,f.L-.088,.157,.202,0xb4a588)
  box(f.L/2,h+.061,.102,f.L+.067,.247,.266,stone)
  box(f.L/2,h+.202,.114,f.L+.093,.095,.297,light)
  const x=cuts[1].centre,y=grade(x)
  annaDoor(f,cuts[0],0x4d5852,0,true)
  annaDoor(f,cuts[1],greenDoor,0,true)
  const d=-cuts[1].depth+.213
  // The source shows the complete door from the far end of the street.
  // Rebuild the join and letter slot at pedestrian scale.
  bar(x,y+1.431,d,1.625,2.543,.037,greenDoor)
  for(const s of S){
    bar(x+.783*s,y+1.421,d+.038,.038,2.578,.041,fir)
    bar(x+.751*s,y+1.087,d+.067,.045,.106,.034,iron)
  }
  bar(x,y+1.412,d+.029,.036,2.592,.028,fir)
  for(const a of [.21,2.569])bar(x,y+a,d+.03,1.653,.072,.046,greenDoor)
  bar(x+.319,y+1.446,d+.055,.279,.095,.023,0xd6d7c9)
  box(x,y+2.905,.104,1.913,.134,.192,0x546353)
  const u=x-3.134
  for(let k=0;k<2;k++){
    const a=y+(k?4.466:1.462),m=k?0x8b8b82:0x315654
    box(u,a+1.03,.139,1.327,2.061,.063,m)
    surface(f,k?upright:clinicLight,u,a+.048,.18,1.226,1.961)
    glass(f.w,f,u,a+.048,.19,1.226,1.961)
    box(u,a-.042,.149,1.45,.106,.243,light)
    for(const s of S)bar(u+s*.626,a+1.036,.209,.055,2.064,.058,m)
    if(!k){
      for(let j=-3;j<=3;j++)bar(u+j*.168,a+1.041,.23,.021,2.013,.03,iron)
      for(const j of [.17,1.37,1.839])bar(u,a+j,.244,1.301,.025,.027,iron)
    }
  }
  // The conduit flanking the olive lantern is visible above the entrance.
  const k=x-1.596
  box(k,y+3.281,.213,.079,.329,.45,iron)
  f.column(k,y+3.259,.476,.146,.077,.388,0xc5b990,6)
  f.column(k,y+3.53,.476,.023,.217,.157,iron,6)
  f.ball(k,y+3.021,.476,.062,.083,.062,iron)
  box(x-1.979,y+.586,.106,.418,.773,.118,0x638267)
  box(x-1.98,y+.577,.172,.303,.556,.033,0x477359)
  box(x-1.931,y+1.187,.089,.655,.227,.11,0xd3c3ac)
  annaPipe(f,x+.372,y+3.025,h-y-3.178,lead)
  annaPipe(f,24.704,grade(24.704)+.11,h-grade(24.704)-.435,grey)
  annaWire(f,[[.029,h-3.49,.129],[6.428,h-3.83,.137],[14.878,h-3.769,.148],
    [22.612,h-3.478,.14],[25.732,h-3.622,.137]],.021,iron,19)
  for(const v of [2.552,8.987,12.913]){
    const base=grade(v)
    casing(f,v,base+1.311,1.126,1.756,grey,false,true)
    casing(f,v,h-3.437,1.173,1.858,grey,v===12.913)
  }
  // Irregular boundary of the limewash. Each strip follows the joints
  // of the unpainted lower masonry.
  for(let j=0;j<18;j++){
    const u=.817+1.409*j,l=.209+.269*(1+Math.sin(j*4.36))
    box(u,h-4.024-l/2,.056,1.408,l+.073,.088,0xdacdb2)
  }
}

function service(f,edge,bays){
  const {box,bar}=f
  for(const [i,bay]of bays.entries()){
    const {centre:x,width:b,roof:h}=bay
    box(x,h-.163,.073,b+.003,.321,.169,stone)
    box(x,h+.042,.079,b+.008,.119,.242,light)
    if((i+edge)%3===1||edge===1)continue
    const a=h-.936
    box(x,a,.056,1.021,.481,.049,coal)
    for(let j=-3;j<=3;j++)bar(x+j*.134,a,.129,.024,.457,.024,lead)
    for(const s of S)box(x,a+.264*s,.109,1.165,.089,.191,stone)
  }
  if(edge===2){
    const x=21.527,y=f.grade(x)
    box(x,y+1.225,.06,2.876,2.453,.083,0x393f3d)
    for(let i=0;i<24;i++)bar(x+(i-11.5)*.116,y+1.218,.131,.099,2.374,.052,0x67736e)
    for(const s of S){
      bar(x+.685*s,y+1.249,.169,1.315,.075,.049,lead)
      box(x+s*1.499,y+1.302,.149,.237,2.776,.313,old)
    }
    box(x,y+2.578,.163,3.283,.21,.324,stone)
  }
}

// The stop name, route and ID are on Malta Public Transport's route page.
// Use a drawn flag and diagram rather than baking in a dated timetable.
export function paint(width,height,name,draw){
  const can=document.createElement('canvas')
  can.width=width;can.height=height
  const c=can.getContext('2d')
  c.textAlign='center';c.textBaseline='middle'
  draw(c)
  const map=new T.CanvasTexture(can)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return new T.MeshStandardMaterial({map,roughness:.68,name})
}
export function tag(f,u,y,d,b,h,text){
  const m=paint(192,96,'Doorway on St Paul Street',c=>{
    c.fillStyle='#dfd5bc';c.fillRect(0,0,192,96)
    c.fillStyle=c.strokeStyle='#424138';c.lineWidth=3;c.strokeRect(6,6,180,84)
    c.font='bold 74px Georgia, serif';c.fillText(text,96,52)
  })
  f.box(u,y,d-.023,b+.028,h+.025,.039,light)
  f.solid(u,y,d,new T.PlaneGeometry(b,h),m)
}
export function busStop(w,x=853.13,z=113.65,name='Camarata',code='6337'){
  const y=w.ground(x,z),moss=0x197340
  const sign=paint(448,640,name+' · '+code,c=>{
    c.fillStyle='#f8f5e9';c.fillRect(0,0,448,640)
    c.fillStyle='#197440';c.fillRect(0,0,448,117)
    c.fillStyle='#fff';c.font='bold 58px Arial';c.fillText('BUS STOP',224,61)
    c.fillStyle='#212c29';c.font='bold 72px Arial';c.fillText(name,224,178,406)
    c.font='38px Arial';c.fillText(code,224,249)
    c.fillStyle='#1c7043';c.fillRect(27,299,394,155)
    c.font='bold 111px Arial';c.fillStyle='#fff';c.fillText('133',224,379)
    c.font='bold 47px Arial';c.fillStyle='#22362e';c.fillText('Valletta',224,519)
    c.fillStyle='#deb850';c.fillRect(0,591,448,49)
  })
  w.cyl(x,y+1.59,z,.034,.044,3.213,0x878881,9)
  w.cyl(x,y+.102,z,.077,.089,.234,lead,9)
  w.box(x,y+2.819,z,.538,.764,.065,moss)
  for(const s of S){
    w.mesh(new T.PlaneGeometry(.506,.732),sign,x,y+2.819,z+s*.034,s===1?0:pi)
    w.box(x,y+1.593,z+s*.057,.363,.489,.031,0x797969)
    w.box(x,y+1.593,z+s*.076,.326,.453,.014,0xe9e5d8)
    w.box(x,y+1.776,z+s*.086,.302,.043,.009,moss)
    for(let j=0;j<9;j++)w.box(x,y+1.729-.039*j,z+s*.086,.268-(j%4)*.017,.007,.01,0x737e76)
  }
  w.block(x,z,.156,.156)
}

// Looking from number 151, the southern building line runs back towards
// the camera. The street plate, permit sign, shutters and deep ochre arch
// are resolved on the right edge of Panek's May 2025 panorama.
const detail=tape('hl-paul',1672,1114)
const parking=detail([1339,119,1443,107,1486,269,1372,281])
const smallNumber=['hl-paul',4575,3048,[3007,1380,3053,1382,3053,1404,3007,1403]]
const relief=['hl-paul',4575,3048,[3002,1558,3062,1553,3062,1615,3001,1613]]
const creamShutter=detail([1244,333,1262,319,1260,615,1241,617])

function southRow(f,cuts,bays){
  const {grade,box,bar,L}=f
  const tones=[cream,0xccae88,0xf1ead7,buff,cream,0xe7e1ce]
  for(const [i,c]of cuts.slice(0,-1).entries()){
    annaDoor(f,c,[bark,ash,0x778485,0x795b46,grey,0xb7c1bc][i],i===1||i===5?.353:0)
    const u=c.centre,y=grade(u)
    if(i===2||i===5){
      const b=c.width
      for(const s of S){
        box(u+s*(b/2+.204),y+1.471,.131,.196,2.943,.253,stone)
        box(u+s*(b/2+.204),y+.209,.143,.241,.42,.295,old)
      }
      box(u,y+c.height+.132,.154,b+.687,.159,.326,light)
    }
    const cap=bays[Math.floor(u/bays[0].width)].roof
    upper(f,u,['icw','clc','cci','Cccw','ciic','ccci'][i],tones[i],y+3.61,cap)
  }
  for(const [u,c,k]of [[6.289,0xb29f7e,'cwl'],[12.852,cream,'wcl'],[18.825,0xc7b08d,'icil'],
    [24.956,bark,'cllw'],[30.592,0x77756a,'lwll']]){
    const g=grade(u),h=bays[Math.floor(u/bays[0].width)].roof
    casing(f,u,g+1.054,1.047,1.507,c,false,true)
    upper(f,u,k,c,g+3.548,h)
  }
  for(const u of [7.943,17.328,26.617,34.301]){
    const g=grade(u),h=bays[Math.floor(u/bays[0].width)].roof
    annaPipe(f,u,g+.139,h-g-.731,0x726b5a)
  }
  const lx=23.54,ly=grade(lx)
  box(lx,ly+3.316,.282,.066,.099,.557,iron)
  f.column(lx,ly+3.188,.549,.163,.105,.358,0xe2d3ac,6)
  f.column(lx,ly+3.433,.549,.036,.238,.159,iron,6)
  for(const s of S)bar(lx+s*.122,ly+3.191,.603,.019,.372,.021,iron,-s*.103)
  f.ball(lx,ly+2.936,.55,.061,.072,.061,iron)
  annaWire(f,[[.118,grade(0)+3.295,.184],[7.962,grade(8)+3.151,.216],[17.328,grade(17.3)+3.38,.199],
    [lx,ly+3.308,.161],[26.616,grade(26.62)+3.126,.169],[34.211,grade(34.22)+3.212,.127]],.015,iron,18)
  // The corner house stands lower than the gallery stacks downhill.
  const u=cuts[6].centre,y=grade(u),b=cuts[6].width,depth=cuts[6].depth
  const ochre=0xe3c691
  annaDoor(f,cuts[6],0x544132,.729)
  const H=2.895
  for(const s of S){
    const a=u+s*b*.5
    box(a+s*.128,y+H*.5,.097,.183,H,.207,0xdac497)
    box(a+s*.125,y+H-.063,.159,.315,.147,.283,light)
    box(a+s*.126,y+.509,.108,.244,1.018,.244,stone)
    box(a-s*.016,y+H*.5,-depth*.458,.046,H,depth*.948,ochre)
  }
  arc(f,u,y+H,.163,b+.218,.792,.114,.211,light,24)
  const inner={solid:(a,h,d,g,m)=>f.solid(u-b/2+.051+d,h,-depth*.393-a,g.rotateY(pi/2),m)}
  surface(inner,smallNumber,0,y+2.086,.005,.234,.112)
  surface(inner,relief,0,y+1.492,.007,.225,.229)
  // The low double gate is set inside the vestibule.
  for(const h of [.14,.727])bar(u,y+h,-.147,b-.059,.044,.039,iron)
  for(let j=0;j<=12;j++){
    const a=u+(j/12-.5)*(b-.105)
    bar(a,y+.46,-.149,.026,.781,.028,iron)
    if(j%2===0)f.ball(a,y+.879,-.147,.034,.043,.034,j===6?yellow:iron)
    if(j<12)f.solid(a+(b-.105)/24,y+.603,-.139,new T.TorusGeometry(.054,.011,4,10).scale(1,1.837,1),iron)
  }
  // Two pairs of narrow ochre shutters flank the arch. The openings sit
  // in broad rectangular patches of repaired plaster.
  for(const [a,h]of [[36.646,1.663],[42.335,1.788]]){
    const base=grade(a)
    box(a,base+1.99,.048,1.536,2.492,.056,0xb6a287)
    box(a,base+1.997,.091,1.048,h+.136,.079,0x493c2b)
    for(const s of S){
      const p=a+s*.241
      const y0=base+1.994-h/2
      surface(f,creamShutter,p,y0,.139,.402,h)
      for(const t of S)bar(p+t*.218,base+1.994,.152,.039,h+.061,.064,ochre)
      for(let j=1;j<24;j++)bar(p,y0+h*j/24,.165,.396,.036,.043,0xd2b37e,0,.644)
      for(const v of [0,.48,1])bar(p,y0+h*v,.194,.465,.054,.058,ochre)
    }
    const t=a<u?34.743:u+b/2+.259,r=a<u?u-b/2-.259:L
    box((t+r)*.5,base+.487,.091,r-t,.163,.196,stone)
  }
  // Terracotta pot on the iron wall bracket, between shutter and reveal.
  const px=u-1.275,py=y+1.198
  f.column(px,py,.225,.142,.096,.166,0x93583d)
  f.column(px,py+.082,.225,.154,.15,.037,0xac7655)
  box(px,py-.102,.131,.11,.047,.302,iron)
  for(let j=-3;j<=3;j++)bar(px+.048*j,py+.201,.241+.027*Math.sin(j),.023,.248,.036,0x515439,-.317*j)
  const galleryY=y+4.249
  casework(f,u,galleryY,3.993,2.687,0xeaca91,6,false,true)
  for(const a of [-.99,.99])bracket(f,u+a,galleryY-.186,.904)
  for(let j=0;j<15;j++)f.ball(u+(j-7)*.248,galleryY+.711,1.049,.029,.031,.024,[0xebe5cb,0xb74e40,0x859974][j%3],5)
  for(const x of [36.645,42.334]){
    casing(f,x,y+4.829,1.101,1.718,ochre,true)
    casing(f,x,y+8.045,1.115,1.837,cream,true)
  }
  balcony(f,u,y+7.642,2.179,bark,1)
  // Wall-mounted street name, permit plate and a convex traffic mirror.
  // Only their support arms project, leaving the footway unobstructed.
  const cornerY=grade(45.18)
  const street=paint(832,293,'St Paul Street plate',c=>{
    c.fillStyle='#ddd4be';c.fillRect(0,0,832,293)
    c.fillStyle='#4a4840';c.font='69px Georgia, serif';c.fillText('TRIQ SAN PAWL',416,77)
    c.font='55px Georgia, serif';c.fillText('ST PAUL STREET',416,211)
    c.fillRect(315,141,201,4)
  })
  box(45.522,cornerY+3.141,.071,1.103,.423,.11,light)
  f.solid(45.522,cornerY+3.141,.132,new T.PlaneGeometry(1.041,.365),street)
  box(44.372,cornerY+2.507,.155,.084,.331,.307,lead)
  const blade={solid:(s,v,d,g,m)=>f.solid(44.372+s,v,.301+d,g.rotateY(.866),m)}
  const backing=new T.BoxGeometry(.462,.723,.044).rotateY(.866)
  f.solid(44.372,cornerY+2.507,.301,backing,iron)
  surface(blade,parking,.025,cornerY+2.165,.018,.441,.685)
  const circle=new T.CircleGeometry(.332,36),uv=circle.attributes.uv,pos=circle.attributes.position
  for(let j=0;j<uv.count;j++){
    const s=uv.getX(j),t=uv.getY(j)
    uv.setXY(j,(1515+157*s)/1672,1-(266-t*134)/1114)
    pos.setZ(j,.057*(1-4*((s-.5)**2+(t-.5)**2)))
  }
  // The pale pull loop is silhouetted beneath the round housing.
  annaWire(f,[[45.525,cornerY+2.219,.271],[45.527,cornerY+1.746,.244],
    [45.589,cornerY+1.655,.253],[45.627,cornerY+1.756,.261],[45.591,cornerY+2.169,.255]],.011,0xb8aa8b,13)
  box(45.562,cornerY+2.47,.146,.078,.081,.297,iron)
  for(let i=0;i<5;i++){
    box(L-.338,cornerY+.133+i*.295,.034,.674,.286,.125,stone)
  }
  box(L-.381,cornerY+.209,.151,.787,.439,.331,old)
  box(L-.372,cornerY+.477,.155,.798,.133,.348,light)
  f.solid(45.562,cornerY+2.47,.284,new T.TorusGeometry(.343,.024,6,32).rotateY(.754),0x9a5829)
  f.solid(45.562,cornerY+2.47,.292,circle.rotateY(.754),'hl-paul')
  roof(f,bays)
}
