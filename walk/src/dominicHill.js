import * as T from 'three'
import {annaFrame,annaDoor,annaWire,annaPipe,annaGrate,annaUnit,annaRail} from './annaStreet.js'
import {gallery,sash,metal,ledge} from './ursulaCentral.js'
import {crown,pediment} from './merchantsStone.js'
import {surface} from './storefront.js'

// These faces run in opposite directions. The turn into St Ursula is at
// the start of the western wall and the far end of the eastern wall.
const iron=0x22292a,slate=0x444e50,slateGreen=0x28403a,pine=0x2a5040,blue=0x537e94
const sky=0x749aaa,cream=0xe6dcbd,ochre=0xb69955,rust=0x933b38,wine=0x671f31
const white=0xece7dc,oak=0x714630,ash=0x998f77,stone='stone',light='light'
const slope=(roof,entrances)=>({
  roof,cuts:entrances.map(([centre,width,depth,height,colour,rise])=>({centre,width,depth,height,colour,rise}))
})
const west=slope([6.46,6.46,6.46,5.4,5.4,7.4,7.4,7.4,3.4,3.4,3.4],[
  [2.324,1.282,.595,2.841,slateGreen],[6.084,1.597,.812,3.267,slate,.676],
  [10.164,1.19,.586,2.798,slateGreen],[15.979,1.72,.846,3.175,oak,.676],
  [18.516,1.164,.495,2.71,pine],[22.186,1.314,.577,2.808,ash],
  [26.371,1.798,.782,3.221,0x482f24,.803],[30.329,1.351,.62,2.81,ash],
  [34.473,1.383,.606,2.792,blue],[38.612,1.455,.64,2.858,slateGreen,.498],
  [42.316,1.22,.442,2.704,0x703631]
])
const east=slope([11.36,11.36,11.36,11.36,3.39,3.39,1.37,1.37,1.37,6.46,6.46],[
  [2.171,1.437,.674,3.103,rust,.606],[6.14,1.225,.615,2.946,rust],
  [10.442,1.861,.851,3.46,wine,.85],[14.693,1.237,.486,2.777,cream],
  [18.921,1.429,.638,2.868,pine],[23.11,1.267,.537,2.695,0x7f7264],
  [27.734,1.316,.448,2.602,0x544230],[31.842,1.718,.698,2.957,0x345346,.649],
  [36.177,1.165,.494,2.714,0x394638],[40.362,1.432,.578,2.858,0x145084,.515],
  [44.453,1.308,.532,2.776,0x364246]
])
const side=(id,edge)=>id===261426822&&edge===1?west:id===261426842&&edge===3?east:null
export function dominicHillCuts(id,edge){return side(id,edge)?.cuts}
export function dominicHillRoofs(id,edge,bays){
  const row=side(id,edge)
  if(row)for(const [i,bay] of bays.entries())bay.roof=row.roof[i]??bay.roof
}

// Keep stone courses level in a single house. Across a party wall, use the
// adjacent roof sample instead of carrying bands up the 4.9 m incline.
function block(f,row,i,j,first,step,count){
  const unit=f.L/row.roof.length,a=i*unit,b=j*unit,y=row.roof[i],m=(a+b)/2
  crown(f,a,b,y,.362)
  for(let k=0;k<count;k++)f.box(m,first+k*step-.209,.082,b-a-.021,.098,.172,k?'stone':'light')
  for(const x of [a+.139,b-.139]){
    const g=f.grade(x)-.2,h=y-g-.438
    f.box(x,g+h/2,.046,.265,h,.112,stone)
    for(let k=.17;k<h-.314;k+=.746)f.box(x,g+k,.079,.286,.333,.082,light)
    f.box(x,g+.368,.101,.37,.716,.224,'dark')
  }
  // Shallow, stepped wall plinths either side of the reveals.
  let l=a
  for(const door of [...row.cuts.filter(c=>c.centre>a&&c.centre<b),{centre:b,width:0}]){
    const r=door.centre-door.width/2
    if(r>l){
      const x=(r+l)/2,v=f.grade(x),bb=r-l
      f.box(x,v+.206,.035,bb,1.091,.088,'dark')
      f.box(x,v+.782,.062,bb,.081,.138,light)
    }
    l=door.centre+door.width/2
  }
}
function blind(f,x,y,b,c){
  f.bar(x,y+.194,.481,b,.073,.792,c,0,.403)
  f.bar(x,y-.029,.834,b,.13,.057,c)
  for(const s of [-1,1])f.bar(x+s*(b/2-.081),y-.192,.483,.032,.043,.817,iron,0,-.572)
}
function balcony(f,x,y,b,c,d=.704,style='',plants=false){
  sash(f,x,y+.063,1.198,2.265,c,style)
  metal(f,x,y,b,iron,d,plants)
  for(const s of [-1,1])f.box(x+s*(b*.5-.158),y-.17,d*.39,.177,.107,d*.785,light)
}
// The listing for 154 shows both sides of the two leaves. Four long
// recessed panels, paired black ring knockers, low letter slot to the left
// as seen from the street. The fanlight above them is an estimate.
function blueLeaves(f,cut){
  const {centre:x,height:h,width:b,depth:d,rise:r}=cut
  const y=f.grade(x),z=-d+.152,H=h-r-.152,c=cut.colour
  for(const s of [-1,1]){
    const u=x+s*b*.239
    f.bar(u,y+.111+H/2,z,b*.461,H,.052,c)
    for(const [offset,v,w,t] of [[-.135,.662,.192,.595],[.135,.662,.192,.595],[0,.149,.451,.208]]){
      const a=u+offset,yy=y+.111+v*H
      f.bar(a,yy,z+.034,w+.041,H*t+.035,.027,0x27639b)
      f.bar(a,yy,z+.053,w,H*t,.023,0x0a345b)
      f.bar(a,yy,z+.069,w-.035,H*t-.062,.019,c)
    }
    const high=y+1.566
    f.bar(u,high+.086,z+.067,.078,.125,.074,iron)
    f.ball(u,high+.124,z+.109,.044,.058,.035,iron)
    f.solid(u,high,z+.128,new T.TorusGeometry(.075,.015,5,14).scale(.857,1.132,1),iron)
    f.ball(u,high-.084,z+.098,.035,.032,.033,iron)
  }
  f.bar(x-b*.239,y+.756,z+.042,.213,.065,.028,iron)
  f.bar(x-b*.239,y+.756,z+.061,.17,.029,.014,0x0a1218)
  f.bar(x-b*.239,y+.776,z+.076,.19,.019,.033,0x3b4243)
}
function fittings(f,row){
  for(const cut of row.cuts){
    const {centre:x,height:h,width:b,colour,rise}=cut
    const g=annaDoor(f,cut,colour,rise)
    if(row===east&&cut===east.cuts[9])blueLeaves(f,cut)
    if(!rise)ledge(f,x,g+h+.246,b+.569,.286)
    if(b>1.55){
      for(const s of [-1,1]){
        f.box(x+s*(b/2+.129),g+.428,.124,.256,.858,.278,'dark')
        f.box(x+s*(b/2+.117),g+h-rise,.172,.328,.145,.364,light)
      }
      f.box(x,g+h+.096,.149,.21,.306,.306,light)
    }
  }
  const runs=row===west?[3.86,11.53,19.814,31.873,40.68]:[4.425,16.466,24.91,33.601,38.758]
  for(const x of runs){
    const top=row.roof[Math.floor(x/f.L*row.roof.length)],g=f.grade(x)
    annaPipe(f,x,g,top-g-.557,x===runs[0]?0x7b7464:0xb0a592)
    f.box(x+.163,g+2.819,.126,.219,.318,.145,0xccc4b5)
    annaWire(f,[[x+.2,g+2.892,.129],[x+.215,g+3.18,.184],[x,g+3.413,.211]],.012)
  }
  const pts=[]
  for(let i=0;i<=14;i++){
    const x=.406+(f.L-.812)*i/14
    pts.push([x,f.grade(x)+(i%2?3.499:3.715),.346])
  }
  annaWire(f,pts,.018,0x49463e,48)
}
function uphill(f){
  block(f,west,0,3,-9.63,4.041,4)
  for(let k=0;k<4;k++){
    const y=-9.63+k*4.041
    for(const x of [2.324,10.164]){
      sash(f,x,y+.116,1.242,2.339,slateGreen,k===2?'l':'')
      annaRail(f,x,y,1.956,iron,.492)
      ledge(f,x,y+2.696,1.797,.33)
    }
    balcony(f,6.084,y,2.54,slateGreen,.719,k===3?'o':'',k===1)
  }
  for(const x of [4.847,8.051])annaGrate(f,x,f.grade(x)+.448,.755,.423)
  blind(f,2.324,-6.777,1.68,cream)
  block(f,west,3,5,-8.506,3.725,3)
  annaGrate(f,13.45,f.grade(13.45)+1.046,1.118,1.368,1)
  for(let k=0;k<3;k++){
    const y=-8.506+k*3.725
    sash(f,13.49,y+.455,1.098,1.805,pine,k===1?'o':'l')
    if(k===1)balcony(f,17.14,y,2.389,pine,.723,'',true)
    else gallery(f,17.14,y,2.895,pine,4,2.495,.818)
  }
  for(const x of [13.49,17.14])sash(f,x,2.646,1.086,1.575,pine,'l')
  block(f,west,5,8,-7.476,3.797,4)
  for(let k=0;k<4;k++){
    const y=-7.476+k*3.797
    for(const x of [22.186,30.329]){
      sash(f,x,y+.439,1.29,1.938,ash,k%2?'l':'d')
      ledge(f,x,y+2.637,1.796,.338)
    }
    if(!k||k===2)balcony(f,26.371,y,3.138,oak,.812,'o')
    else gallery(f,26.371,y,3.408,oak,5,2.547,.824)
  }
  pediment(f,26.371,-.537,1.988,.442,true)
  block(f,west,8,11,-6.217,3.892,2)
  for(const y of [-6.217,-2.325]){
    gallery(f,34.473,y,2.989,blue,4,2.51,.755)
    sash(f,38.612,y+.332,1.191,1.853,slateGreen,'o')
    balcony(f,42.316,y,2.197,slateGreen,.639)
  }
  for(const x of [34.473,38.612,42.316])sash(f,x,1.287,1.028,1.249,slateGreen,'l')
  for(const [x,y]of [[8.797,-1.26],[19.004,-7.348],[24.378,-2.931],[36.649,-5.46]])annaUnit(f,x,y,.207)
}
function downhill(f){
  block(f,east,0,4,-6.095,4.217,4)
  for(let k=0;k<4;k++){
    const y=-6.095+4.217*k,c=k===3?cream:rust
    if(k===2)balcony(f,2.171,y,2.426,c)
    else gallery(f,2.171,y,2.962,c,4,2.739,.846)
    balcony(f,10.442,y,3.21,c,.805,k===0?'o':'d',k===1)
    for(const x of [6.14,14.693]){
      sash(f,x,y+.435,1.241,2.151,c,k===0||k===2?'l':'')
      ledge(f,x,y+2.854,1.821,.304)
    }
  }
  // Service floor behind the taller St Paul parapet.
  f.box(8.29,12.851,-6.078,15.11,3.109,3.94,stone)
  for(const x of [2.21,6.14,10.37,14.62])f.box(x,12.85,-4.082,1.074,1.601,.092,slate)
  for(const x of [8.224,12.629])annaGrate(f,x,f.grade(x)+.427,.784,.479,1)
  block(f,east,4,6,-7.875,3.684,3)
  for(let k=0;k<3;k++){
    const y=-7.875+k*3.684
    if(k)gallery(f,18.921,y,2.476,pine,3,2.439,.758)
    else balcony(f,18.921,y,2.227,pine,.737,'o',true)
    sash(f,23.11,y+.438,1.226,1.857,pine,k===1?'o':'l')
  }
  block(f,east,6,9,-8.927,3.476,3)
  for(let k=0;k<3;k++){
    const y=-8.927+k*3.476
    for(const x of [27.734,36.177])sash(f,x,y+.398,1.206,1.821,slateGreen,k===2?'l':'')
    if(k===1)gallery(f,31.842,y,3.449,slateGreen,5,2.345,.791)
    else balcony(f,31.842,y,2.662,slateGreen,.731)
  }
  block(f,east,9,11,-9.869,4.002,4)
  for(let k=0;k<4;k++){
    const y=-9.869+k*4.002
    if(k===2)balcony(f,40.362,y,2.621,ochre)
    else gallery(f,40.362,y,2.826,k===3?cream:ochre,4,2.437,.81)
    if(k===1||k===3)gallery(f,44.453,y,2.883,sky,4,2.614,.84)
    else balcony(f,44.453,y,2.286,slate,.733,'d')
  }
  blind(f,44.453,-6.997,1.921,white)
  for(const [x,y]of [[8.176,-.98],[21.177,-3.41],[29.724,-4.191],[42.417,-8.724]])annaUnit(f,x,y,.209)
}

// The listed Pietà (00530) stands on the corner across the cross street,
// on the northwest arris of 824472096. The image coordinates below refer
// directly to Pygar1954's 1280 × 1707 original. The cloak, the recumbent
// figure and the bracket have separate profiles and depth fields.
const shrinePhoto='sd-pieta'
const robe=[
  [444,753],[465,733],[492,698],[490,631],[494,607],[514,583],[531,535],[558,476],
  [582,377],[602,313],[637,264],[675,239],[680,187],[675,144],[683,124],[700,108],
  [727,98],[747,102],[764,110],[779,133],[784,167],[786,217],[793,240],[811,250],
  [843,258],[860,273],[874,330],[895,382],[896,407],[927,423],[914,429],[925,441],
  [936,447],[901,457],[847,436],[827,405],[815,428],[889,463],[940,561],[944,590],
  [923,603],[886,687],[909,740],[937,754],[928,774],[461,778]
]
const figure=[
  [505,304],[505,286],[518,270],[542,260],[565,265],[581,280],[595,305],[618,331],
  [648,356],[671,394],[689,438],[736,421],[773,406],[794,412],[815,429],[798,436],
  [855,441],[882,445],[899,458],[907,512],[922,616],[942,651],[961,676],[984,703],
  [965,697],[930,679],[896,671],[889,655],[882,603],[864,553],[852,633],[857,680],
  [876,710],[905,732],[875,729],[836,720],[816,707],[812,684],[819,655],[808,575],
  [825,527],[748,517],[677,530],[651,513],[595,476],[557,427],[549,395],[542,405],
  [540,440],[555,489],[578,536],[594,593],[585,609],[559,585],[549,541],[525,506],
  [503,467],[496,419],[500,355],[511,316]
]
function carving(f,base,outline,project,back,levels=2){
  const pts=outline.map(([x,y])=>new T.Vector2(x,-y))
  let triangles=T.ShapeUtils.triangulateShape(pts,[])
  // Share new vertices on neighbouring triangles. This keeps the original
  // cut silhouette while giving the marble a rounded profile at a grazing angle.
  for(let i=0;i<levels;i++){
    const edges=new Map(),next=[]
    const middle=(a,b)=>{
      const key=Math.min(a,b)*65536+Math.max(a,b)
      if(!edges.has(key))edges.set(key,pts.push(pts[a].clone().lerp(pts[b],.5))-1)
      return edges.get(key)
    }
    for(const [a,b,c]of triangles){
      const ab=middle(a,b),bc=middle(b,c),ca=middle(c,a)
      next.push([a,ab,ca],[b,bc,ab],[c,ca,bc],[ab,bc,ca])
    }
    triangles=next
  }
  const front=new T.BufferGeometry(),p=[],uv=[]
  for(const {x,y}of pts){
    p.push(...project(x,-y))
    uv.push(x/1280,1+y/1707)
  }
  front.setAttribute('position',new T.Float32BufferAttribute(p,3))
  front.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  front.setIndex(triangles.flat())
  front.computeVertexNormals()
  f.solid(0,base,0,front,shrinePhoto)
  const skin=new T.BufferGeometry(),verts=[],faces=[]
  for(const [i,[x,y]]of outline.entries()){
    const [u,v,d]=project(x,y),j=i*2,k=(j+2)%(outline.length*2)
    verts.push(u,v,d,u*.943,v,back(x,y))
    faces.push(j,j+1,k,k,k+1,j+1)
  }
  skin.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  skin.setIndex(faces)
  f.solid(0,base,0,skin,0xddd5c1)
}
function figures(f,y){
  const depth=(x,v)=>{
    const hill=(u,c,w,h)=>Math.exp(-(((x-u)/w)**2+((v-c)/h)**2))
    return .156+.125*hill(731,169,78,124)+.137*hill(720,356,173,154)
      +.184*hill(715,562,170,132)+.114*hill(750,691,146,107)
      +.031*Math.sin(x*.061+v*.023)**2*Math.min(1,Math.max(0,(v-232)/135))
  }
  const xyz=(x,v,d)=>[(x-704)*.00215,(779-v)*.002286,d]
  carving(f,y,robe,(x,v)=>xyz(x,v,depth(x,v)),()=>.058,3)
  carving(f,y,figure,(x,v)=>{
    const a=Math.exp(-(((x-789)/127)**2+((v-488)/44)**2))
    const b=Math.exp(-(((x-619)/69)**2+((v-397)/93)**2))
    const c=Math.exp(-(((x-538)/42)**2+((v-297)/44)**2))
    return xyz(x,v,.357+.113*a+.094*b+.073*c+.032*Math.cos((x+v*.124)*.021)**2)
  },(x,v)=>Math.min(.271,depth(x,v)-.014),3)
  // Glass vigil lamp on the front lip, including its small metal socket.
  f.box(-.121,y-.078,.643,.222,.038,.268,0xbab1a0)
  f.solid(-.121,y-.032,.714,new T.CylinderGeometry(.057,.078,.082,12),0x786d58)
  f.solid(-.121,y+.072,.714,new T.SphereGeometry(.036,10,7).scale(1,1.54,1),0xffedbf)
  const shade=new T.LatheGeometry([[.079,0],[.078,.122],[.074,.17],[.057,.207],[.024,.221],[0,.225]]
    .map(([x,y])=>new T.Vector2(x,y)),12)
  const clear=new T.MeshStandardMaterial({name:'St Dominic vigil lamp',transparent:true,roughness:.13,depthWrite:false,opacity:.43,color:0xb8c4c1})
  f.solid(-.121,y-.016,.714,shade,clear)
}
function bracket(f,y){
  // The tapered stone console is a solid, with a narrower carved front
  // face and a second return towards each of the two orthogonal walls.
  const points=[[.066,-1.759,.125],[.121,-1.611,.169],[.429,-.714,.539],
    [.511,-.55,.585],[.568,-.414,.609],[.617,-.273,.637],[.632,-.128,.642]]
  const v=[],ids=[]
  for(const [i,[b,h,d]]of points.entries()){
    for(const [x,z]of [[-b*.747,d],[b*.747,d],[b,d-.146],[b,-b],[-b,-b],[-b,d-.146]])v.push(x,h,z)
    if(i)for(let j=0;j<6;j++){
      const a=(i-1)*6+j,b=(i-1)*6+(j+1)%6
      ids.push(a,b,b+6,a,b+6,a+6)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ids)
  f.solid(0,y,0,g,0xc7b699)
  const field=[[474,1122],[566,1096],[639,1078],[717,1098],[819,1121],[764,1379],
    [729,1495],[729,1549],[691,1552],[666,1511],[624,1439]]
  carving(f,y,field,(x,v)=>{
    const t=(v-1100)/451
    return [(x-646-t*59)*.002027,-.681-.948*t,.573-t*.381+.023*Math.cos(x*.05)]
  },(x,v)=>.442-(v-1100)*.000733)
  for(const [h,b,d,t,m] of [[-.044,1.109,.572,.115,0xddd5c4],[-.127,1.355,.698,.079,white],
    [-.194,1.301,.658,.073,light],[-.255,1.222,.629,.074,0xc7b99d],[-.342,1.186,.641,.079,white],
    [-.414,1.197,.647,.049,light],[-1.694,.271,.238,.061,light],[-1.755,.183,.167,.066,0xc5b797]]){
    const path=new T.Shape()
    path.moveTo(-b/2,b*.529);path.lineTo(-b/2,-d+.117);path.lineTo(-b*.387,-d)
    path.lineTo(b*.387,-d);path.lineTo(b/2,-d+.117);path.lineTo(b/2,b*.529);path.closePath()
    f.solid(0,y+h-t/2,0,new T.ExtrudeGeometry(path,{depth:t,bevelEnabled:false}).rotateX(-Math.PI/2),m)
  }
  surface(f,[shrinePhoto,1280,1707,[394,856,888,847,839,1078,466,1095]],0,y-.586,.657,.981,.41,
    (u,v)=>.012*Math.sin(u*27)*Math.cos(v*8)-.037*(1-v)**2)
  for(let j=-3;j<=3;j++){
    f.solid(j*.139,y-.506,.603,new T.ConeGeometry(.075,.149,6).rotateZ(Math.PI),0xc4b79c)
    f.solid(j*.139,y-.569,.604,new T.SphereGeometry(.031,6,4),white)
  }
  f.solid(0,y-1.80,.108,new T.SphereGeometry(.082,8,6).scale(.84,1.116,1),0xd3c9b5)
}
function residents(w,x,y,z){
  const canvas=document.createElement('canvas');canvas.width=288;canvas.height=432
  const c=canvas.getContext('2d')
  c.fillStyle='#d4d1c7';c.fillRect(0,0,288,432)
  c.lineWidth=4;c.strokeStyle='#33353b';c.strokeRect(7,7,274,418)
  c.beginPath();c.arc(144,107,84,0,Math.PI*2);c.fillStyle='#bd8b7b';c.fill()
  c.fillStyle='#ded9ce';c.fillRect(79,91,130,33)
  c.fillStyle='#262831';c.textAlign='center';c.font='bold 45px Arial'
  for(const [i,line]of ['EXCEPT FOR','RESIDENTS','AND FOR','UNLOADING'].entries())c.fillText(line,144,247+i*52,231)
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  const m=new T.MeshStandardMaterial({name:'St Ursula resident restriction',map,roughness:.817})
  w.box(x,y,z,.516,.764,.036,iron,Math.PI+.052)
  w.mesh(new T.PlaneGeometry(.509,.757),m,x-.001,y,z-.019,Math.PI+.052)
}
function shrine(w){
  const x=748.81,z=222.14,yaw=-Math.PI*.75+.0515,tx=Math.cos(yaw),tz=-Math.sin(yaw)
  const at=(u,d)=>[x+tx*u-tz*d,z+tz*u+tx*d]
  const f={
    solid:(u,y,d,g,m)=>{const [a,b]=at(u,d);w.mesh(g,m,a,y,b,yaw)},
    box:(u,y,d,b,h,t,m)=>{const [X,Z]=at(u,d);w.box(X,y,Z,b,h,t,m,yaw)}
  }
  const g=w.ground(x-.175,z-.201),base=g+4.457
  // The ochre stone corner has a limewashed strip behind the group.
  const p=new T.Shape()
  p.moveTo(-.633,.695);p.lineTo(-.338,-.042);p.lineTo(.338,-.042)
  p.lineTo(.633,.695);p.closePath()
  f.solid(0,g+2.355,0,new T.ExtrudeGeometry(p,{depth:4.967,bevelEnabled:false}).rotateX(-Math.PI/2),0xe7dfce)
  for(const s of [-1,1]){
    const [a,b]=at(s*.485,-.462)
    w.box(a,g+3.529,b,1.281,7.421,.084,0xdfd7c7,yaw+s*Math.PI/4)
  }
  bracket(f,base)
  figures(f,base)
  residents(w,x+.752,g+2.509,z-.167)
  w.box(x+.845,g+3.474,z-.144,.194,.312,.173,0xc5c4bd,Math.PI+.052)
  w.box(x+.937,g+4.56,z-.146,.339,.298,.167,0xa6957b,Math.PI+.052)
  w.cyl(x+.937,g+5.884,z-.143,.046,.046,2.571,0xb9b3a0,8)
  annaWire(f,[[-.781,g+3.506,-.502],[-.736,g+3.156,-.494],[-.921,g+3.021,-.753]],.016,iron,6)
  annaWire(f,[[-.121,base-.081,.737],[-.654,base-.181,.531],[-.837,base-.301,-.423]],.007,0x898887,9)
}

export function dominicHill(w,face,id,edge,bays,piece){
  const row=side(id,edge)
  if(!row)return false
  const f=annaFrame(w,face)
  fittings(f,row)
  if(row===west)uphill(f)
  else {downhill(f);shrine(w)}
  f.finish()
  return true
}
