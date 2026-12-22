import * as T from 'three'
import {arcadeLot as police,passageEnds} from './porticelloPlan.js'
import {surface,glass} from './storefront.js'
import {paint} from './hospitalLower.js'
import {arc} from './merchantsStone.js'
import {annaWire,annaGrate} from './annaStreet.js'

// All heights have the same datum as the quay. The public passage has
// its own walls and crown. Its location is shared with the navigation mesh.
const stores=348844641,low=400118181,high=400118183
const stone='stone',aged='dark',pale='light',S=[-1,1],pi=Math.PI
const sea=0x4283a6,marine=0x193751,blue=0x375f8e,slate=0x4d5961
const salt=0xeeeae1,putty=0xc2b9a5,brown=0x776049,ash=0x8a8780
const shadow=0x2d2923,iron=0x303336,white=0xf3f2ef
const bay=-39.44,cap=-36.19,station=-35.798,archHead=-40.70,spring=-42.72
const oldSide={0:[[3.17,1.619,.749,3.362,'oak'],[8.029,1.659,.677,3.239,'plank'],[13.207,1.49,.721,3.232,'oak'],
  [27.568,1.853,.734,3.114,'blue']],
  2:[[4.893,1.658,.738,2.806,'side']],3:[[5.879,2.103,.734,2.919,'front']],
  6:[[27.873,1.568,.776,3.517,'red']]}
const wharfDoors={
  0:[[9.441,3.14,.779,5.676,'shed']],
  1:[[8.024,2.812,.774,4.729,'arch'],[11.597,2.766,.756,4.684,'arch'],[15.17,2.739,.768,4.642,'arch'],
     [18.743,2.736,.759,4.591,'rib'],[22.316,2.71,.744,4.559,'rib'],[25.889,2.696,.762,4.477,'rib']],
  2:[[7.047,1.665,.721,3.053,'plank'],[16.908,2.419,.758,3.116,'rib'],[22.919,1.388,.714,2.884,'oak']],
  3:[[3.662,2.474,.747,3.443,'plank'],[11.213,1.628,.716,3.129,'oak'],[16.311,2.538,.739,3.522,'rib'],
    [23.425,1.498,.716,3.571,'plank'],[30.881,2.948,.753,3.751,'arch'],[37.113,1.366,.72,3.164,'oak']]
}
const designs={
  [police]:[8,oldSide],[stores]:[4,wharfDoors],
  [low]:[4,{0:[[3.198,2.126,.708,2.488,'rib']],1:[[3.577,1.156,.683,2.339,'plank'],[10.485,1.974,.695,2.481,'rib']]}],
  [high]:[4,{0:[[5.673,1.449,.657,2.711,'plank']],1:[[4.209,2.948,.742,3.217,'rib']],2:[[6.449,1.448,.699,2.989,'oak']]}]
}
for(const [,doors] of Object.values(designs))for(const [e,a]of Object.entries(doors))
  doors[e]=a.map(([centre,width,depth,height,style])=>({centre,width,depth,height,style}))
export const porticelloCuts=(id,e)=>designs[id]?.[1][e]
export function porticelloRoofs(id,e,bays){
  if(!designs[id])return
  for(const b of bays){
    b.roof=id===police?(e===0?(b.centre>21?station:bay):e===6?(b.centre<11.57?station:bay):
      e===7?bay:-42.476):id===stores?cap:id===low?-37.72:-37.018
  }
}
const photo=q=>['pt-marsa',1920,1280,q]
const openLeaf=photo([531,764,550,766,550,828,531,826]),pane=photo([482,753,497,754,497,824,482,822])
const blind=photo([1081,940,1103,938,1104,1012,1082,1015])
function text(f,x,y,d,b,h,name,label,bg,c,face='bold 70px Georgia,serif',angle=0){
  const canvas=paint(820,144,name,ctx=>{
    ctx.fillStyle=bg;ctx.fillRect(0,0,820,144)
    ctx.fillStyle=c;ctx.font=face;ctx.fillText(label,410,75,762)
  })
  f.solid(x,y,d,new T.PlaneGeometry(b,h).rotateZ(angle),canvas)
}
function capWall(f,a,b,y,m=stone){
  for(const [h,t,k,c]of [[-.196,.104,.142,m],[-.078,.161,.229,m],[.063,.113,.335,m===white?white:pale]])
    f.box((a+b)/2,y+h,k*.43,b-a+.018,t,k,c)
}
function fill(f,x,y,d,b,r,t,m){
  const shape=new T.Shape()
  shape.moveTo(-b/2,r+.007)
  for(let i=0;i<=24;i++)shape.lineTo(-Math.cos(i*pi/24)*b/2,r*Math.sin(i*pi/24))
  shape.lineTo(b/2,r+.007);shape.closePath()
  f.solid(x,y,d-t,new T.ExtrudeGeometry(shape,{depth:t,bevelEnabled:false}),m)
}
// Alternating shallow stone wedges break the continuous ring at the bed
// joints. They sit just proud of the reveal and never cross into the bore.
function voussoirs(f,x,y,b,r,k,d,n=13,m=stone){
  arc(f,x,y,d*.43,b,r,k,d,m,20)
  for(let i=0;i<n;i++){
    const a=pi*i/n+.004,c=pi*(i+1)/n-.004,j=i===Math.floor(n/2)
    const p=new T.Shape(),q=b/2,t=k+(j?.126:0)
    p.moveTo(q*Math.cos(a),r*Math.sin(a));p.lineTo(q*Math.cos(c),r*Math.sin(c))
    p.lineTo((q+t)*Math.cos(c),(r+t)*Math.sin(c))
    p.lineTo((q+t)*Math.cos(a),(r+t)*Math.sin(a));p.closePath()
    f.solid(x,y,d*.893,new T.ExtrudeGeometry(p,{depth:j?.082:.027+(i%3)*.008,bevelEnabled:false}),j?pale:m)
  }
}
function gate(f,edge){
  const [a,b]=passageEnds[edge],u=(a+b)/2,w=b-a
  voussoirs(f,u,spring,w,archHead-spring,.441,.182,17)
  for(const s of S){
    const x=u+s*(w/2+.249)
    f.box(x,spring-2.117,.053,.501,4.237,.123,aged)
    for(const [dy,t,z]of [[-.259,.114,.257],[-.121,.163,.366],[.002,.091,.414]])
      f.box(x,spring+dy,z/2,.568,t,z,stone)
  }
  if(edge===6)return
  const l=10.294
  // The short square shoulders are separated from the extruded barrel
  // vault to keep the apex and public walking surface independent.
  fill(f,u,spring,.014,w,archHead-spring,l+.032,aged)
  f.box(u,(bay+archHead)/2,-l/2,w,bay-archHead,l+.008,stone)
  for(const s of S)f.box(u+s*(w/2+.066),(spring-47.8)/2,-l/2,.139,spring+47.8,l+.015,aged)
  // Fit a surveyed patch to the inner curve at the Boat Street entrance.
  const arch=new T.PlaneGeometry(1,1,40,7),P=arch.attributes.position,U=arch.attributes.uv
  for(let i=0;i<P.count;i++){
    const k=U.getX(i),h=U.getY(i),t=pi*(.15+.7*k)
    P.setXYZ(i,-(w/2-.019)*Math.cos(t),(archHead-spring-.019)*Math.sin(t),-.11-h*1.132)
    U.setXY(i,(144+680*k)/960,1-(.099+.11*h+.171*(2*k-1)**2))
  }
  arch.computeVertexNormals();f.solid(u,spring,0,arch,'pt-vault')
  for(const d of [1.35,8.79]){
    arc(f,u,spring,-d,w-.147,archHead-spring-.075,.085,.256,stone,24)
    for(const s of S)f.box(u+s*(w/2-.036),spring-2.31,-d,.086,4.617,.256,stone)
  }
  for(const s of S){
    const side=u+s*(w/2-.056)
    for(const d of [-2.364,-7.945]){
      f.bar(side,spring-.713,d,.129,.206,.213,iron)
      f.bar(side-.086*s,spring-.777,d,.106,.142,.203,0xf0deba)
    }
    annaWire(f,[[side,spring-.411,-.092],[side,spring-.582,-2.419],[side,spring-.739,-4.966],
      [side,spring-.623,-7.923],[side,spring-.451,-10.213]],.021,iron,6)
  }
  f.box(a+.013,-44.558,-4.966,.045,2.366,1.44,brown)
  for(let j=0;j<9;j++)f.bar(a+.04,-44.558,-5.59+j*.157,.043,2.311,.148,putty)
  f.bar(a+.067,-44.558,-5.286,.084,.079,.221,iron)
}
function shutter(f,o){
  const {centre:x,width:b,depth:d,height:h,style}=o,y=f.grade(x),z=-d+.067
  const r={arch:1.398,rib:h>4?1.352:.155,red:.806,oak:.541}[style]||0
  const top=y+h-r,c={red:0x7c3024,plank:0x686753,oak:0x614632,rib:0x526262,shed:shadow,blue:marine,arch:0x4b4741}[style]
  f.box(x,y+.019,-d/2,b,.154,d+.048,'paving')
  f.box(x,y-.115,.038,b+.023,.195,.116,aged)
  f.box(x,y+h/2,-d+.02,b,h,.043,shadow)
  if(r>.25){
    fill(f,x,top,.017,b,r,d+.022,stone)
    voussoirs(f,x,top,b,r,h>4?.258:.225,.117,h>4?13:9)
    for(let k=-2;k<=2;k++)f.bar(x+b*k/6,top+r*.336,z,.03,r*.679,.046,iron)
  }else{
    f.box(x,top+.085,.098,b+.399,.224,.209,stone)
    if(style==='shed'){
      for(const s of S)for(let i=0;i<2;i++)f.box(x+s*(b/2-.098*i),top-.108-i*.194,.068,.208,.201,.172,stone)
    }
  }
  const H=h-r
  for(const s of S){
    f.box(x+s*(b/2+.092),y+H/2,.071,.179,H,.145,stone)
    if(h>4)f.box(x+s*(b/2+.109),top-.082,.119,.353,.191,.267,pale)
  }
  if(style==='red')surface(f,blind,x,y+.051,z+.034,b-.071,H-.066)
  if(style==='shed'){
    for(let i=0;i<2;i++)f.bar(x,y+3.077+i*.904,z+.103,b,.078,.098,ash)
    for(let i=0;i<8;i++)f.bar(x+(i-3.5)*b/8,y+.749,z+.019,.066,1.453,.068,0x3b3530,(i-3.5)*.072)
    return
  }
  if(style==='rib'&&h<=4){
    for(let j=0;j<Math.floor(H/.102);j++)f.bar(x,y+.069+j*.102,z,b-.024,.098,.069,j%5?c:0x596867)
  }else if(style!=='red'){
    const n=Math.ceil(b/.163)
    for(let k=0;k<n;k++)f.bar(x+(k+.5-n/2)*b/n,y+H/2,z,b/n-.011,H-.056,.055,c)
    if(h>4){
      for(const s of S){
        const l=b*.442,t=H*.703
        f.bar(x+s*b*.238,y+H*.487,z+.046,Math.hypot(l,t),.074,.062,0x5e5547,s*Math.atan2(t,l))
        for(const j of [.252,.763])f.bar(x+s*b*.387,y+H*j,z+.079,b*.179,.079,.049,iron)
      }
    }
  }
  for(const t of [.107,.918])f.bar(x,y+t*H,z+.072,b,.098,.056,style==='red'?marine:iron)
  f.bar(x,y+H/2,z+.06,.03,H,.047,iron)
  f.bar(x+.122,y+1.227,z+.109,.223,.063,.043,ash)
}
// The pediment is on the old station, behind the lower glazed dining room.
// Its central opening has a segmental hood, flanked by two triangular ones.
function light(f,x,y,z,b,h,n=2,r=0){
  f.bar(x,y+h*.5,z,b,h,.058,marine)
  if(r){
    fill(f,x,y+h-r,z+.063,b,r,.098,stone)
    arc(f,x,y+h-r,z+.064,b,r,.116,.134,pale,15)
  }
  surface(f,n>2?openLeaf:pane,x,y+.058,z+.044,b-.095,h-.114,null,r)
  const w=b/n
  for(let i=0;i<=n;i++)f.bar(x-b/2+i*w,y+(h-r)/2,z+.089,.075,h-r,.091,sea)
  for(const v of [.036,h-(r||.536)])f.bar(x,y+v,z+.091,b,.067,.087,sea)
  if(!r)f.bar(x,y+h-.027,z+.091,b,.067,.094,sea)
  glass(f.w,f,x,y+.071,z+.064,b-.082,h-(r||.119))
  f.bar(x,y-.067,z+.089,b+.313,.131,.261,salt)
  f.bar(x,y-.177,z+.061,b+.135,.086,.145,putty)
}
function boxFlowers(f,x,y,z){
  f.bar(x,y-.146,z,.828,.205,.227,slate)
  for(let j=0;j<7;j++){
    const a=x+(j-3)*.115
    f.ball(a,y+.025+.03*Math.sin(j*4),z,.078,.083,.098,j%2?0x315338:0x48562d,5)
    if(j%3!==0)f.ball(a,y+.083,z+.046,.047,.05,.043,j===4?0xcd832b:0xe9cb8c,5)
  }
}
function pilaster(f,x,z){
  f.bar(x,-39.047,z,.761,6.493,.182,salt)
  for(let j=0;j<16;j++)f.bar(x,-42.01+j*.361,z+.099,.774,.338,.092,white)
  for(const [v,b,h,t]of [[-42.176,.881,.203,.219],[-36.504,.854,.137,.224],[-36.368,.904,.118,.278],[-36.236,1.015,.141,.331]])
    f.bar(x,v,z+.06,b,h,t,salt)
}
function fronton(f){
  const centre=8.315,z=-9.687,b=10.331
  f.box(centre,(station-42.705)*.5,z-.198,b,station+42.705,.458,white)
  const g=new T.Shape();g.moveTo(-b/2,0);g.lineTo(0,1.835);g.lineTo(b/2,0);g.closePath()
  f.solid(centre,station,z-.268,new T.ExtrudeGeometry(g,{depth:.34,bevelEnabled:false}),salt)
  for(const s of S){
    pilaster(f,centre+s*4.627,z+.146)
    const theta=-s*Math.atan2(1.835,b*.5)
    for(const [v,t,h,c]of [[.003,.497,.195,salt],[.123,.591,.094,white],[-.155,.321,.086,putty]])
      f.bar(centre+s*b*.25,station+.914+v,z+.158,Math.hypot(b/2,1.835)+.198,h,t,c,theta)
  }
  for(const [v,t,h]of [[-.94,.244,.102],[-.864,.258,.059],[-.227,.339,.079],[-.139,.411,.126],[-.006,.594,.139]])
    f.bar(centre,station+v,z+.103,b+.186,h,t,v===-.94?salt:white)
  f.solid(centre,station+.771,z+.137,new T.CircleGeometry(.295,20),slate)
  f.solid(centre,station+.771,z+.161,new T.TorusGeometry(.337,.062,5,24),white)
  text(f,centre,station-.528,z+.175,4.691,.564,'Old Marine Police Station','POLICE STATION','#f6f3e9','#9c927e','bold 94px Georgia,serif')
  for(const i of [-1,0,1]){
    const x=centre+i*2.487
    light(f,x,-41.378,z+.117,1.358,2.971)
    boxFlowers(f,x,-41.488,z+.389)
    const u=x,v=-38.114
    f.bar(u,v,z+.295,2.003,.119,.391,salt)
    if(i)for(const s of S)f.bar(u+s*.484,v+.242,z+.314,1.147,.128,.371,white,-s*.466)
    else arc(f,u,v,z+.291,1.884,.557,.139,.415,white,15)
  }
  text(f,centre+4.641,-39.093,z+.319,3.849,.646,'Porticello · station','Porticello','#f5f4ee','#1d4771','italic 134px Georgia,serif',pi/2)
}
function policeWall(f,e){
  const waterfront=e===6,a=waterfront?0:passageEnds[0][1],b=waterfront?passageEnds[6][0]:f.L,x=(a+b)/2
  if(!waterfront){
    // The generic shell stops at the low glazed extension. Carry the
    // two flat roof slabs only as far as their respective passage jambs.
    const limit=passageEnds[0][0]
    f.box(limit/2,bay-.181,-5.147,limit,.352,10.181,stone)
    f.box(x,station-.189,-5.155,b-a,.354,10.181,salt)
    f.box(a+.121,(station+bay)/2,-5.147,.239,station-bay,10.179,salt)
    f.box(b-.117,(station-42.32)/2,-5.152,.241,station+42.32,10.274,salt)
    for(const end of [limit,a])f.box(end+(end===a?.119:-.119),(bay-42.5)/2,-5.14,.232,bay+42.5,10.236,aged)
    for(const j of [1.252,2.285]){
      f.box(x-3.396,station+.329,-j,.867,.669,.698,putty)
      for(let i=0;i<8;i++)f.bar(x-3.396,station+.093+i*.059,-j+.377,.696,.03,.044,slate)
    }
  }
  f.box(x,(station-42.319)/2,.069,b-a,station+42.319,.121,white)
  // A short infill behind the end cornices covers the difference between
  // the surveyed shell divisions and the jambs of the cross-passage.
  f.box(x,(station-41.473)/2,-.434,b-a,station+41.473,1.015,stone)
  for(const v of [-42.29,-42.154,-36.938,-36.725,-36.571])f.bar(x,v,.126,b-a,.102,.259,salt)
  capWall(f,a,b,station,white)
  for(const u of [a+.576,b-.584])pilaster(f,u,.136)
  if(waterfront){
    text(f,1.658,-39.111,.162,3.743,.682,'Porticello · waterside','Porticello','#f5f4ee','#1d4771','italic 135px Georgia,serif',pi/2)
    for(const [u,k]of [[3.75,1.533],[6.577,1.558],[9.271,1.267]])light(f,u,-45.412,.079,k,2.783,2,k/2)
    light(f,3.943,-41.149,.199,1.606,2.688)
    light(f,7.441,-41.149,.199,4.064,2.688,4)
    for(const u of [3.954,6.431,8.634])boxFlowers(f,u,-41.404,.421)
    f.bar(6.414,-38.122,.186,6.797,.179,.386,salt)
    for(let j=0;j<40;j++)f.bar(3.138+j*.167,-38.273,.27,.082,.125,.125,white)
    for(let j=0;j<3;j++)annaWire(f,[[.091,-36.192+j*.119,.321],[3.827,-36.619+j*.065,.181],[7.124,-36.879+j*.099,.224],
      [9.929,-36.955+j*.061,.273],[11.466,-39.437+j*.13,.238]],.018,iron,6)
  }else{
    for(const u of [22.922,25.184,28.113,30.621])light(f,u,-41.279,.199,1.371,2.738)
    for(const u of [23.243,25.363,30.384])light(f,u,-44.381,.092,1.319,1.821,2,.654)
    f.bar(27.594,-41.771,.158,2.343,.155,.318,white)
    text(f,27.568,-41.993,.243,2.105,.354,'Porticello · Boat Street','Porticello','#f3f5ed','#193d5c','italic 134px Georgia,serif')
  }
}
function wing(f,e){
  const land=e===0,a=land?0:16.12,b=land?16.27964:f.L
  gate(f,e)
  capWall(f,land?0:11.57,land?20.82964:f.L,bay)
  for(let k=0;k<=3;k++){
    const u=!land&&k===2?25.918:a+.416+(b-a-.832)*k/3
    f.box(u,-42.917,.065,.417,6.654,.157,stone)
    for(let i=0;i<14;i++)f.box(u,-45.619+i*.391,.097,.439,.361,.162,i%5===1?aged:stone)
  }
  for(const u of [a+1.448,b-1.377]){
    f.column(u,-42.054,.14,.057,.062,4.797,ash,7)
    for(let j=0;j<5;j++)f.column(u,-40.044-j,.144,.082,.076,.068,iron,7)
  }
  for(const v of [-40.109,-40.244])f.box((a+b)/2,v,.119,b-a,.097,.218,stone)
  if(land){
    for(const x of [5.834,10.593])annaGrate(f,x,f.grade(x)+1.326,1.325,1.637,1)
  }else{
    for(const [x,i]of [[18.739,0],[23.143,1]]){
      const h=-42.513
      f.box(x,h-.841,.071,1.496,1.687,.108,aged)
      surface(f,photo(i?[991,865,1025,870,1025,976,992,976]:[883,867,918,872,918,978,882,978]),x,h-1.697,.131,1.448,2.442,null,.763)
      voussoirs(f,x,h,1.477,.763,.336,.169,11)
      for(const s of S)f.box(x+s*.901,h-.819,.105,.299,1.732,.215,stone)
      f.box(x,h-1.757,.135,2.159,.154,.267,pale)
      f.box(x,h+1.079,.217,.485,.436,.047,salt)
    }
    for(const [x,y]of [[18.011,-39.251],[21.673,-39.469],[24.69,-39.36]])for(let j=0;j<8;j++)
      f.ball(x+j*.239,y+.152*Math.sin(j),.027+.156*Math.cos(j),.273,.328,.317,[0x586339,0x3b532c,0x69663d][j%3],6)
    for(let j=0;j<6;j++)f.bar(21.407,bay+.134+j*.144,-.622,7.526,.125,.096,brown)
    for(const x of [17.69,21.462,25.143])f.bar(x,bay+.461,-.581,.082,1.049,.129,iron)
    f.box(30.764,-41.633,.083,1.072,2.278,.107,0x4e3328)
    arc(f,30.764,-40.494,.101,1.072,.532,.116,.179,stone)
  }
}
function diningDoor(f,o){
  const {centre:x,width:b,depth:d,height:h}=o,g=f.grade(x)
  f.box(x,g+.035,-d*.5,b,.115,d+.009,'paving')
  f.box(x,g+h*.5,-d+.049,b,h,.075,0x313832)
  for(let i=-1;i<2;i++)f.bar(x+i*(b/2-.059),g+h*.5,-d+.133,.063,h,.126,salt)
  for(const s of S){
    f.bar(x+s*.144,g+1.381,-d+.19,.042,.573,.069,ash)
    f.bar(x+s*(b/2+.061),g+h*.5,.106,.119,h,.196,white)
  }
  glass(f.w,f,x,g+.121,-d+.113,b-.169,h-.201)
}
function veranda(f,e){
  // Light glazed annex within the lower footprint. Divisions on the front
  // and two sides frame a glimpse of the furniture behind reflective panes.
  const y=-42.941
  const ranges=e===3?[[.089,4.742,3],[7.015,f.L-.089,3]]:e===2?[[.117,4.024,2],[5.78,f.L-.083,2]]:[[.071,f.L-.071,e===4?5:2]]
  for(const [l,r,n] of ranges){
    const b=(r-l)/n
    for(let i=0;i<n;i++){
      const a=l+b*i,x=a+b/2,g=Math.min(f.grade(a),f.grade(a+b)),h=y-g
      f.bar(x,g+h/2,.049,b,h+.101,.047,0x303e41)
      f.bar(x,g+.711,.136,b*.782,.093,.11,0xd6d1bf)
      f.bar(x,g+.571,.089,b*.622,.266,.046,0x344667)
      for(const s of S){
        f.bar(x+s*b*.237,g+.531,.121,.289,.785,.069,0x898c82)
        f.bar(x+s*b*.237,g+.997,.138,.191,.034,.041,salt)
      }
      glass(f.w,f,x,g+.034,.171,b-.083,h)
      for(const s of S)f.bar(x+s*b/2,g+h*.5,.174,.073,h,.156,white)
      f.bar(x,g+.096,.169,b,.101,.147,salt)
    }
  }
  f.bar(f.L/2,y+.109,.159,f.L,.231,.304,white)
  f.bar(f.L/2,y+.321,.103,f.L,.213,.157,0x424748)
  f.bar(f.L/2,y+.464,.176,f.L,.152,.362,white)
  if(e!==3)return
  fronton(f)
  const b=f.L
  for(const s of S){
    const x=b/2+s*b/4
    const roof=new T.Shape()
    roof.moveTo(-b/4,0);roof.lineTo(s<0?b/4:-b/4,1.051);roof.lineTo(b/4,0);roof.closePath()
    f.solid(x,y+.528,.062,new T.ExtrudeGeometry(roof,{depth:.091,bevelEnabled:false}),0x404c4e)
    f.box(x,y+1.037,-4.82,b*.513,.115,10.009,white,-s*.186)
    f.bar(x,y+1.057,.195,b*.513,.154,.156,white,-s*.186)
  }
  f.bar(b*.5,y+.976,.179,.125,1.121,.153,white)
  text(f,3.578,-44.894,.19,1.808,.456,'Porticello · glass entry','Porticello','#edece4','#195579','italic 108px Georgia,serif')
}
function furniture(f,x,d,small){
  const Y=(a,b)=>f.w.ground(...f.at(a,b))
  const y=Y(x,d),b=small?.797:1.225,t=.726
  f.bar(x,y+.774,d,b,.053,t,white)
  for(const s of S){
    f.bar(x,y+.675,d+s*t/2,b,.199,.033,white)
    f.bar(x+s*b/2,y+.641,d,.043,.269,t,salt)
  }
  for(const a of small?[0]:[-.316,.316]){
    f.bar(x+a,y+.807,d,.421,.016,t+.035,blue)
    for(const s of S){
      f.bar(x+a,y+.682,d+s*(t/2+.021),.42,.259,.018,blue)
      const c=x+a,z=d+s*.617,g=Y(c,z)
      f.bar(c,g+.406,z,.454,.082,.438,putty)
      f.bar(c,g+.681,z+s*.203,.425,.451,.061,0xabaa9e)
      for(const k of S){
        f.bar(c+k*.217,g+.298,z-s*.192,.034,.584,.032,salt)
        f.bar(c+k*.217,g+.466,z+s*.211,.034,.907,.033,salt)
        f.bar(c+k*.217,g+.609,z,.033,.048,.465,white)
      }
      f.bar(c,g+.911,z+s*.211,.46,.033,.041,salt)
      f.column(c,y+.827,d+.205*s,.122,.109,.023,white,12)
      f.column(c,y+.844,d+.205*s,.087,.078,.013,salt,12)
      f.column(c+.165,y+.851,d+.066*s,.008,.008,.071,ash,5)
      f.column(c+.165,y+.916,d+.066*s,.041,.026,.069,0xcbd3ce,7)
    }
  }
  for(const a of S)for(const k of S)f.bar(x+a*b*.429,y+.371,d+k*.304,.053,.751,.052,iron)
  f.w.block(...f.at(x,d),b+.089,1.691,f.yaw)
}
function shade(f,x,d,r){
  const g=f.w.ground(...f.at(x,d)),y=g+2.836
  f.column(x,g+1.354,d,.031,.047,2.72,iron,8)
  f.column(x,g+.051,d,.213,.229,.089,slate,8)
  f.column(x,y+.031,d,.045,.067,.072,iron,7)
  for(const i of S)for(const j of S){
    const pts=[0,0,0,i*r,-.43,j*r,i*r,-.336,0,0,-.336,j*r]
    const m=new T.BufferGeometry()
    m.setAttribute('position',new T.Float32BufferAttribute(pts,3))
    m.setIndex(i*j>0?[0,1,2,0,3,1]:[2,1,0,1,3,0]);m.computeVertexNormals()
    f.solid(x,y,d,m,i===j?0xafa18e:0xbcaf9c)
    annaWire(f,[[x,y-.163,d],[x+i*r*.612,y-.294,d+j*r*.612],[x+i*r,y-.451,d+j*r]],.017,iron,5)
  }
}
// Boards are cut to the actual crossfall rather than elevating the
// player or forcing the whole waterfront to the same level.
function decking(f,l,b,d){
  const n=Math.round(d/.182),cols=Math.ceil(b/.29),shape=new T.PlaneGeometry(b,d,cols,n)
  const p=shape.attributes.position,uv=shape.attributes.uv
  for(let i=0;i<p.count;i++){
    const u=l+b*uv.getX(i),v=.036+d*uv.getY(i)
    p.setXYZ(i,u,f.w.ground(...f.at(u,v))+.032,v)
  }
  shape.computeVertexNormals()
  f.solid(0,0,0,shape,0x907765)
  for(let i=1;i<n;i++){
    const v=.036+i*d/n
    for(let j=0;j<3;j++){
      const a=l+j*b/3,c=a+b/3,G=f.w.ground(...f.at(a,v)),H=f.w.ground(...f.at(c,v))
      f.bar((a+c)/2,(G+H)/2+.034,v,Math.hypot(c-a,H-G),.006,.009,0x584032,Math.atan2(H-G,c-a))
    }
  }
}
function terrace(f,e){
  const little=e===6
  if(!little)decking(f,.048,f.L-.114,5.343)
  // The service corridor widens on the outside of the corner. The
  // tables are aligned with the quay rather than the near-vertical road.
  const centres=little?[[2.732,2.285],[5.632,2.481],[8.533,2.873]]:[[1.874,3.736],[4.931,3.696],[7.988,3.645]]
  for(const [x,d]of centres){
    furniture(f,x,d,little)
    // Locate the pole between the two chairs, through the centre of
    // the table. The canvas leaves a clear 2.38 m over the quay.
    shade(f,x,d,little?1.236:1.382)
  }
  if(little)return
  for(const u of [1.091,4.243,7.395,9.336]){
    const d=5.673-u*.067,y=f.w.ground(...f.at(u,d))
    if(u>1.1){
      const prev=u>9?7.395:u-3.152
      const centre=(prev+u)/2
      const h=f.w.ground(...f.at(centre,5.673-centre*.067))
      // Each safety panel is a thin sheet between two white planters.
      const m=new T.PlaneGeometry(u-prev-.376,1.041).rotateY(.067)
      f.solid(centre,h+.551,5.673-centre*.067,m,'shopGlass')
      f.solid(centre,h+1.077,5.673-centre*.067,new T.BoxGeometry(u-prev,.019,.025).rotateY(.067),0xb4bcb7)
      f.w.fence(...f.at(prev,5.673-prev*.067),...f.at(u,d),.064)
    }
    f.bar(u,y+.576,d,.387,1.178,.42,white)
    f.column(u,y+1.264,d,.234,.157,.215,ash,10)
    for(let i=0;i<8;i++){
      const a=u+.157*Math.cos(i*pi/4),z=d+.151*Math.sin(i*pi/4)
      f.ball(a,y+1.404,z,.14,.113,.127,i%2?0x4e6738:0x45602b,5)
      if(i%3)f.ball(a,y+1.499,z,.068,.069,.073,i%2?0xe0ad69:0xa05454,5)
    }
    f.w.block(...f.at(u,d),.425,.446,f.yaw)
  }
}
function littleWindow(f,x,y,b,h,c){
  f.box(x,y+h/2,.039,b+.217,h+.224,.064,aged)
  f.bar(x,y+h/2,.086,b,h,.043,shadow)
  surface(f,photo([1226,754,1244,752,1244,792,1227,795]),x,y+.021,.113,b-.046,h-.042)
  for(const a of S){
    f.bar(x+a*(b-.051)/2,y+h/2,.147,.038,h,.049,c)
    f.bar(x,y+h/2+a*(h-.046)/2,.149,b,.043,.054,c)
  }
  f.bar(x,y+h/2,.136,.039,h,.05,c)
  f.bar(x,y+h*.649,.141,b,.043,.051,c)
  f.box(x,y-.091,.107,b+.29,.129,.229,stone)
}
// Raised arcade over the lower arched sheds. The old wall is deep and
// partly infilled. Dark, rough inner jambs are drawn behind the stones.
function arches(f,x,y,b,h,r,i){
  const top=y+h-r,t=.112,closed=i%4===1
  f.box(x,y+(h-r)/2,.033,b,h-r,.036,closed?0x695f4c:0x292620)
  f.solid(x,top,.061,new T.CircleGeometry(1,15,0,pi).scale(b/2,r,1),closed?0x635846:0x2c2922)
  if(!closed){
    surface(f,photo(i%3?[1404,763,1422,776,1420,815,1406,812]:[1351,739,1372,745,1371,806,1353,804]),
      x,y,.074,b-.074,h,null,r)
    for(const s of S)f.bar(x+s*b*.245,y+h*.425,.112,.033,h*.848,.049,iron)
    f.bar(x,y+h*.643,.125,b,.052,.047,iron)
  }else{
    for(let j=0;j<Math.floor((h-r)/.362);j++)f.box(x,y+.17+j*.362,.081,b,.339,.049,aged)
  }
  for(const s of S){
    f.box(x+s*(b/2+.064),y+(h-r)/2,.091,.14,h-r,.182,stone)
    f.box(x+s*(b/2-.072),y+(h-r)/2,.083,.149,h-r,.099,0x594d3b)
    f.box(x+s*(b/2+.049),top,.114,.281,.126,.225,stone)
  }
  arc(f,x,top,.09,b,r,t,.178,stone,14)
  arc(f,x,top,.089,b-.206,r-.103,.108,.074,0x605544,15)
  f.box(x,y-.116,.11,b+.275,.196,.213,stone)
}
function waterfrontStores(f,e){
  capWall(f,0,f.L,cap,aged)
  for(const [u,h]of [[.346,cap],[f.L-.31,cap]])for(let j=0;j<19;j++){
    const y=h-1.112-.444*j
    if(y>f.grade(u)+.17)f.box(u,y,.053,j%2?.599:.714,.407,.121,j%4?stone:aged)
  }
  if(e===1){
    littleWindow(f,1.688,-40.053,.721,2.177,slate)
    arches(f,4.134,-40.139,2.016,3.472,1.008,0)
    littleWindow(f,6.689,-40.051,.713,2.138,slate)
    for(let j=0;j<9;j++)arches(f,9.234+j*3.431,-40.226,2.364,3.325,1.178,j+2)
    for(const v of [-40.641,-40.482])f.box(f.L/2,v,.061,f.L,.094,.136,aged)
    // The first arch is partly blocked with stone at its foot.
    arches(f,4.438,-45.282,2.612,3.817,1.267,1)
    f.box(4.438,-44.871,.149,2.793,1.101,.131,stone)
    for(const [i,x]of [29.647,33.358,37.117].entries()){
      arches(f,x,-44.51,2.306,2.957,1.117,i+2)
      f.box(x,-44.89,.106,2.409,1.521,.212,aged)
    }
    for(const x of [6.498,16.911,26.974,35.262]){
      f.box(x,-40.972,.124,.197,.224,.275,slate)
      f.bar(x,-40.91,.349,.073,.064,.395,iron)
      f.bar(x,-40.94,.575,.305,.104,.318,putty)
    }
    f.box(8.433,cap+.537,-.692,5.691,1.097,.316,stone)
    for(const x of [12.451,21.881,38.908])f.column(x,cap+.831,-.463,.027,.039,2.359,ash)
    f.box(39.297,cap+.187,-.226,1.042,.573,.972,stone)
  }else if(e===0){
    littleWindow(f,9.908,-39.683,1.207,2.236,0x306265)
    arches(f,4.416,-41.548,3.186,4.079,1.526,6)
    f.box(4.446,-41.533,.211,3.164,.986,.127,stone)
    f.column(2.084,cap+.785,-1.679,.772,.8,1.812,stone,12)
    for(let j=0;j<4;j++)f.column(2.084,cap+.171+j*.461,-1.679,.813,.803,.061,pale,12)
    f.box(5.612,cap+.239,-1.987,1.554,.693,1.063,0xcac3b6)
    for(const x of [7.636,11.3])f.column(x,cap+1.181,-1.949,.026,.037,2.658,iron)
  }else if(e===3){
    for(const [i,x]of [2.963,7.16,11.748,16.41,21.152,25.571,30.806,35.295,38.698].entries()){
      if(i===4||i===7)arches(f,x,-39.422,1.904,2.471,.879,i)
      else if(i!==1)littleWindow(f,x,-39.147,i%2?1.173:.959,1.755,slate)
    }
    for(const x of [7.616,20.142,26.965,34.265])annaGrate(f,x,f.grade(x)+1.528,.921,1.268)
    for(const x of [1.573,13.975,26.563,35.216]){
      const y=f.grade(x)
      f.column(x,(y+cap)/2,.081,.058,.062,cap-y-.319,ash,7)
    }
    for(let j=0;j<5;j++)f.box(36.198,-40.347+j*.311,.07,4.015,.295,.125,aged)
  }else{
    for(const x of [3.246,10.726,13.164,20.025,24.741])annaGrate(f,x,f.grade(x)+1.574,1.103,1.158)
    for(const x of [4.575,8.749,18.519,22.038])littleWindow(f,x,-38.852,1.209,1.731,slate)
    f.box(14.638,cap+.331,-.567,5.149,.773,.756,stone)
  }
}
function sheds(f,id,e){
  const tall=id===high,y=tall?-37.018:-37.72
  capWall(f,0,f.L,y,stone)
  if(tall){
    if(e===0)for(const x of [2.451,9.33])annaGrate(f,x,f.grade(x)+1.192,1.121,1.181)
    if(e===1)for(const x of [1.37,7.287])annaGrate(f,x,-39.828,.837,.579)
    if(e===2)for(const x of [2.289,10.835])littleWindow(f,x,-40.314,1.122,1.138,slate)
    if(e===3)annaGrate(f,3.582,-39.479,1.154,.536)
  }else{
    if(e===2||e===3)for(const x of [f.L*.297,f.L*.729])annaGrate(f,x,-39.394,.849,.493)
    if(e===1)annaGrate(f,6.633,-39.658,1.019,.761)
  }
  if(e===1)f.box(f.L*.518,y+.081,-2.463,f.L*.703,.168,3.816,stone)
  if(e===3){
    const x=f.L-.787,g=f.grade(x)
    f.column(x,(y+g)/2,.123,.057,.069,y-g,ash,7)
    f.bar(x,y-.081,.169,.168,.308,.211,slate)
  }
}
export function porticello(w,face,id,e,bays,piece){
  const start=w.colliders.length
  if(!designs[id]||e<0||e>=designs[id][0])return false
  const f={...face,w,bar:(x,y,d,b,h,t,c,a=0,p=0)=>piece&&!p?piece(face,x,y,d,b,h,t,c,Math.min(b,h)<.076,a):face.box(x,y,d,b,h,t,c,a,p)}
  for(const o of porticelloCuts(id,e)||[]){
    if(o.style==='front'||o.style==='side')diningDoor(f,o)
    else shutter(f,o)
  }
  if(id===police){
    if(e===0||e===6){
      policeWall(f,e)
      wing(f,e)
      if(e===6)terrace(f,e)
    }else if(e===7){
      capWall(f,0,f.L,bay)
      annaGrate(f,3.619,-43.522,1.377,1.724)
      annaGrate(f,7.832,-43.336,1.073,1.345)
    }else{
      veranda(f,e)
      if(e===4)terrace(f,e)
    }
  }else if(id===stores)waterfrontStores(f,e)
  else sheds(f,id,e)
  for(const b of w.colliders.slice(start))b.quayDining=true
  return true
}
