import * as T from 'three'
import {surface,glass} from './storefront.js'
import {annaPipe,annaWire,annaGrate} from './annaStreet.js'
import {arc,crown,pediment} from './merchantsStone.js'

// Castille Place and the three buildings inside St James Counterguard.
// Front frames look out of the building, with u increasing to the right.
// All heights are in the walking model's bridge-deck datum.
const HQ=139518745, LAP=699723936, CAS=1281173735, POW=479020983
const stone='stone',light='light',dark='dark',iron=0x252728,brass=0xa98c58,ink=0x171c1b,
  chalk=0xe6dcc7,bronze=0x493d37,warm=0xc19d74,grey=0x73685d,slate=0x394749,
  white=0xefeae0,S=[-1,1],pi=Math.PI
const doors=new Map()
function row(id,e,list=[]){
  doors.set(id*100+e,list.map(([centre,width,depth,height])=>({centre,width,depth,height})))
}
for(const [id,count]of [[HQ,4],[CAS,6],[LAP,5],[POW,4]])for(let e=0;e<count;e++)row(id,e)
row(HQ,0,[[16.626,2.924,2.864,4.04]])
row(POW,0,[[8.26,1.047,.891,2.257]])
row(CAS,3,[[6.446,2.45,2.027,3.783]])
row(LAP,2,[[9.964,1.861,1.114,2.678]])
export function centralBankCuts(id,e){return doors.get(id*100+e)}
const roof={[HQ]:15.47,[LAP]:2.388,[CAS]:2.442,[POW]:2.125}
export function centralBankRoofs(id,e,bays){
  if(!centralBankCuts(id,e))return
  for(const b of bays)b.roof=roof[id]
}
function wrap(w,f,piece){
  const bar=(x,y,d,b,h,z,c,a=0,k=0)=>piece&&!k&&typeof c==='number'?
    piece(f,x,y,d,b,h,z,c,Math.min(b,h)<.08,a):f.box(x,y,d,b,h,z,c,a,k)
  return {...f,w,bar}
}
function obstacle(f,x,d,b,t){
  f.w.block(...f.at(x,d),b,t,f.yaw)
  f.w.colliders.at(-1).centralBank=true
}
function rim(f,x,y,d,b,h,t,z,c){
  for(const s of S){
    f.bar(x+s*b/2,y,d,t,h+t,z,c)
    f.bar(x,y+s*h/2,d,b-t,t,z,c)
  }
}
function inscribe(f,x,y,d,b,h,words,R=0){
  const key='bankInscription'+words
  if(!f.w.mats[key]){
    const c=document.createElement('canvas');c.width=2048;c.height=120
    const k=c.getContext('2d')
    k.font='bold 98px Georgia,serif';k.textAlign='center';k.textBaseline='middle'
    k.fillStyle='#231f1c'
    for(const [i,ch]of [...words].entries())k.fillText(ch,2048*(i+.5)/words.length,62,87)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    f.w.mats[key]=new T.MeshLambertMaterial({map,alphaTest:.33,side:T.DoubleSide})
  }
  const g=new T.PlaneGeometry(b,h,R?36:1,1),p=g.attributes.position
  if(R){
    for(let i=0;i<p.count;i++){
      const a=p.getX(i)/R;p.setXYZ(i,R*Math.sin(a),p.getY(i),R*(Math.cos(a)-1))
    }
    g.computeVertexNormals()
  }
  f.solid(x,y,d,g,f.w.mats[key])
}
// The roof has alternating solid and pierced panels. Each spindle is a
// turned profile, including the foot, swollen stem and paired neck rings.
const turning=new T.LatheGeometry([[.068,0],[.068,.083],[.043,.112],[.075,.187],[.062,.273],
  [.034,.463],[.044,.538],[.076,.569],[.076,.624]].map(([a,b])=>new T.Vector2(a,b)),7)
function parapet(f,v,holes,step=.254){
  const L=f.L
  f.box(L/2,v+.146,-.095,L,.297,.428,stone)
  f.box(L/2,v+.977,-.087,L,.129,.468,light)
  let q=0
  for(const [u,n]of holes){
    const l=u-step*n/2,r=u+step*n/2
    if(l>q)f.box((l+q)/2,v+.609,-.095,l-q,.639,.399,stone)
    for(let j=0;j<n;j++)f.solid(l+(j+.5)*step,v+.291,-.057,turning,light)
    q=r
  }
  if(q<L)f.box((q+L)/2,v+.609,-.095,L-q,.639,.399,stone)
}
function emblem(f,x,v){
  const path=new T.Shape()
  path.moveTo(-1.997,0);path.lineTo(-1.997,.96)
  path.bezierCurveTo(-1.39,.998,-1.303,1.433,-1.398,1.914)
  path.lineTo(-.891,1.914);path.quadraticCurveTo(0,2.734,.891,1.914)
  path.lineTo(1.398,1.914);path.bezierCurveTo(1.303,1.433,1.39,.998,1.997,.96)
  path.lineTo(1.997,0);path.closePath()
  f.solid(x,v,-.121,new T.ExtrudeGeometry(path,{depth:.364,bevelSegments:1,bevelThickness:.029,bevelSize:.021}),light)
  arc(f,x,v+1.91,.096,1.834,.368,.092,.409,stone)
  for(const s of S)f.box(x+s*1.168,v+1.955,.089,.514,.086,.442,stone)
  // Follow the carved outline rather than printing the rectangular field.
  // The crest, left supporter and shield are part of the same relief.
  const outline=[[548,433],[573,414],[568,359],[555,346],[578,331],[574,302],[595,308],[596,278],[613,268],
    [632,277],[636,249],[655,234],[688,236],[705,259],[701,277],[715,277],[729,267],[745,280],
    [749,301],[762,307],[758,333],[782,341],[761,356],[758,407],[784,419],[784,432],[747,446],[699,443],
    [693,461],[649,461],[639,445],[588,446],[553,441]]
  const pos=[],uv=[],indices=[]
  for(const [j,[a,b]]of [[666,346],...outline].entries()){
    pos.push((a-666)*.00922,(505-b)*.00867,j?.022:.235)
    uv.push(a/1280,1-b/853)
    if(j)indices.push(0,1+j%outline.length,j)
  }
  const geom=new T.BufferGeometry()
  geom.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geom.setIndex(indices);geom.computeVertexNormals()
  f.solid(x,v,.284,geom,'cb-arms')
  f.column(x,v+4.143,-.317,.033,.067,5.935,grey)
  f.ball(x,v+7.138,-.317,.079,.091,.079,brass)
  // A white hoist and red fly, cut along their shared wavy seam.
  for(const j of [0,1]){
    const cloth=new T.PlaneGeometry(.854,1.181,9,6),p=cloth.attributes.position
    for(let i=0;i<p.count;i++){
      const u=p.getX(i)+.427+j*.854,h=p.getY(i)
      p.setXYZ(i,-u*.763,h-u*.271+.057*Math.sin(6*u),u*.585+.159*Math.sin(u*5+h*.844))
    }
    cloth.computeVertexNormals()
    const key='bankCloth'+j
    f.w.mats[key]??=new T.MeshLambertMaterial({color:j?0xc22f39:white,side:T.DoubleSide})
    f.solid(x,v+6.454,-.318,cloth,key)
  }
  for(const [b,h]of [[.135,.047],[.047,.135]])f.box(x-.129,v+6.824,-.077,b,h,.023,grey)
}
function bankWindow(f,x,y,b,h,lower=false){
  f.box(x,y+h/2,.042,b+.18,h+.182,.103,dark)
  const q=lower?[152,407,179,407,179,457,151,457]:[156,306,183,306,183,338,156,338]
  surface(f,['cb-castille',940,627,q],x,y,.105,b,h)
  rim(f,x,y+h/2,.141,b+.085,h+.086,.094,.147,stone)
  rim(f,x,y+h/2,.206,b+.203,h+.216,.042,.039,light)
  for(const s of S)f.bar(x+s*b*.376,y+h/2,.147,.035,h,.043,grey)
  f.bar(x,y+h*.5,.148,.052,h,.047,grey)
  f.bar(x,y+h*.818,.15,b,.049,.05,grey)
  glass(f.w,f,x,y,.167,b-.044,h-.043)
  f.box(x,y-.112,.148,b+.432,.134,.293,stone)
  if(lower){
    pediment(f,x,y+h+.463,b+.517,.531,true,.207)
    const tri=new T.Shape().moveTo(-b/2-.155,0).lineTo(0,.462).lineTo(b/2+.155,0)
    f.solid(x,y+h+.458,.06,new T.ExtrudeGeometry(tri,{depth:.157,bevelEnabled:false}),stone)
  }else{
    for(const s of S)f.box(x+s*(b*.5+.041),y+h+.126,.161,.226,.114,.157,light)
  }
}
function crownWall(f,centres,front=false){
  const v=roof[HQ],L=f.L
  crown(f,0,L,v,.454)
  f.box(L/2,v-1.361,.098,L,.105,.214,stone)
  f.box(L/2,v-1.471,.089,L,.067,.182,light)
  const pierced=front?[2.508,5.134,7.749,12.24,21.046,25.438,28.057,30.705]:centres.filter((_,i)=>i%2===0)
  parapet(f,v,pierced.map(u=>[u,5]))
  for(const s of S){
    const u=L/2+s*(L/2-.37),g=f.grade(u)
    f.box(u,(v+g)/2-.511,.123,.737,v-g+.571,.256,stone)
    for(const [y,b,h,d]of [[v-.624,.881,.137,.373],[v-.873,.813,.211,.317],
      [v-1.054,.901,.122,.39],[g+.326,.961,.74,.34],[g+.731,1.062,.162,.431]]){
      f.box(u,y,.5*d,b,h,d,stone)
    }
  }
  for(const x of centres){
    const mid=front&&x>8.3&&x<L-8.3
    bankWindow(f,x,v-4.274,mid?1.622:1.279,1.417)
    if(!mid)bankWindow(f,x,v-8.907,1.183,2.393,true)
  }
  if(front){
    inscribe(f,L/2,v-.891,.075,11.703,.57,"BANK ĊENTRALI TA’ MALTA")
    emblem(f,L/2,v)
  }
}
function portal(f,o){
  const {centre:x,width:b,depth:d,height:h}=o,y=f.grade(x)
  for(const s of S){
    const u=x+s*.872
    f.bar(u,y+1.797,-d+.126,1.061,3.647,.054,slate)
    rim(f,u,y+1.568,-d+.188,.943,2.916,.055,.078,bronze)
  }
  f.box(x,y+.024,-d/2,b,.099,d+.172,'paving')
  f.bar(x,y+3.281,-.516,b,1.425,.224,ink)
  for(let j=-7;j<=7;j++)f.bar(x+j*.174,y+3.447,-.389,.044,.94,.068,slate)
  f.column(x,y+2.583,-1.341,1.28,1.28,.247,0x858782,24)
  f.column(x,y+1.317,-1.341,.068,.074,2.552,0x7c7a70)
  for(const j of [-1,0,1]){
    const a=.627+2*pi*j/3
    const [X,Z]=f.at(x+.604*Math.sin(a),-1.341+.604*Math.cos(a))
    for(const v of [.082,2.444])f.w.box(X,y+v,Z,.052,.076,1.233,grey,f.yaw+a)
    const p=f.at(x+1.171*Math.sin(a),-1.341+1.171*Math.cos(a))
    f.w.cyl(p[0],y+1.264,p[1],.027,.027,2.351,grey,7)
    const sheet=new T.PlaneGeometry(1.165,2.271).rotateY(a-pi/2)
    f.solid(x+.604*Math.sin(a),y+1.255,-1.341+.604*Math.cos(a),sheet,'shopGlass')
  }
  for(const s of S){
    const u=x+s*1.342
    f.bar(u,y+1.283,-.169,.091,2.557,.133,0x7f827b)
    f.bar(u,y+2.489,-.284,.201,.136,.48,0x96948a)
  }
  f.bar(x,y+2.683,-.121,b-.046,.121,.102,ink)
}
function porch(f,o){
  const g=f.grade(f.L/2),m=f.L/2,top=g+5.211
  for(const s of S){
    const x=m+s*5.146,y=f.grade(x)
    f.box(x,y+1.928,.037,2.243,4.13,.11,dark)
    const q=s<0?[434,407,486,407,486,506,434,507]:[700,409,739,410,740,469,699,478]
    surface(f,['cb-castille',940,627,q],x,y+.087,.113,2.028,3.93)
    glass(f.w,f,x,y+.109,.125,2.017,3.881)
    rim(f,x,y+2.033,.144,2.101,3.993,.111,.142,ink)
    for(const k of S)f.bar(x+k*.468,y+3.472,.186,1.407,.091,.095,ink,k*.781)
    f.bar(x,y+1.689,.177,.086,3.308,.061,ink)
    for(const k of S){
      annaWire(f,[[x+k*.617,y+1.241,.216],[x+k*.621,y+.69,.297],[x+k*.554,y+.474,.301],
        [x+k*.279,y+.307,.303],[x+k*.031,y+.421,.25]],.031,0xafb0a7,12)
      f.box(x+k*.346,y+1.21,.233,.623,.05,.085,0x959287)
    }
  }
  for(const i of [-1,0,1]){
    const x=m+i*5.146,b=i?2.131:o.width,y=f.grade(x)
    for(const s of S)f.box(x+s*(b/2+.085),y+1.965,.077,.158,4.061,.168,stone)
    f.box(x,g+4.129,.094,b+.356,.217,.237,stone)
    const keystone=new T.Shape().moveTo(-.149,0).lineTo(.149,0).lineTo(.227,.695).lineTo(-.227,.695)
    f.solid(x,g+3.952,.093,new T.ExtrudeGeometry(keystone,{depth:.221,bevelSegments:1,bevelThickness:.022,bevelSize:.026}),light)
  }
  for(const u of [1.099,6.132,f.L-6.132,f.L-1.099]){
    const y=f.grade(u)
    for(const k of S){
      const x=u+k*.322
      f.box(x,(y+top)/2-.37,.149,.546,top-y-.361,.304,stone)
      f.box(x,y+.256,.206,.627,.579,.464,light)
      f.box(x,top-.741,.198,.657,.152,.454,light)
      f.box(x,top-.616,.237,.701,.103,.527,stone)
    }
  }
  for(const [y,h,t,c]of [[top-.451,.252,.312,stone],[top-.266,.117,.407,dark],
    [top-.136,.161,.471,stone],[top-.033,.07,.544,light]])f.box(m,y,t/2-.072,f.L+.175,h,t,c)
  parapet(f,top,[[3.487,13],[m,13],[f.L-3.487,13]],.267)
}
function slab(w,arr,low,hi,c){
  const [x,z]=arr[0]
  const shape=new T.Shape(arr.map(([u,v])=>new T.Vector2(u-x,z-v)))
  const g=new T.ExtrudeGeometry(shape,{depth:hi-low,bevelEnabled:false}).rotateX(-pi/2)
  w.mesh(g,c,x,low,z)
}
// A single rectangular mass would fill the two recessed flanks. The
// polygon still defines the movement boundary, but the architecture
// steps back to the photographed wall behind the three-bay portico.
export function centralBankHead(w,front,ring){
  const [a,b,c,d]=ring,facade=front(a,b),L=facade.L,M=L/2,p=3.616,T=roof[HQ],B=1.74
  const rear=facade.inset(p),left=rear.at(0),right=rear.at(L),v=M-8.864,u=M+8.864
  const o=centralBankCuts(HQ,0)[0],y=facade.grade(M),h=y+5.20
  const corners=[left,right,c,d]
  slab(w,corners,B,T,stone)
  for(let e=0;e<4;e++){
    const f=wrap(w,front(corners[e],corners[(e+1)%4]))
    const axes=e%2?[2.367,5.17,7.799,10.37,14.668,f.L-14.668,f.L-10.37,f.L-7.799,f.L-5.17,f.L-2.367]:
      [2.011,4.274,6.487,12.177,M,21.064,26.727,28.946,31.206]
    crownWall(f,axes,e===0)
    if(e)for(const s of S)annaPipe(f,s<0?.982:f.L-.982,f.grade(f.L/2)-.468,T-f.grade(f.L/2)-.616,0x92704b)
  }
  const {centre:x,width:bw,depth:z,height:hx}=o
  const l=x-bw/2,r=x+bw/2
  slab(w,[facade.at(v),facade.at(l),facade.at(l,-z),facade.at(r,-z),facade.at(r),
    facade.at(u),rear.at(u),rear.at(v)],B,h,stone)
  facade.box(x,(h+y+hx)/2,-z/2,bw,h-y-hx,z,stone)
  const f=wrap(w,facade)
  portal(f,o)
  porch(wrap(w,facade.slice(v,u)),o)
  for(const [a,b]of [[rear.at(v),facade.at(v)],[facade.at(u),rear.at(u)]]){
    const q=front(a,b),m=q.L/2
    q.box(m,y+2.778,.053,1.281,1.553,.135,ink)
    rim({...q,bar:q.box},m,y+2.778,.134,1.342,1.625,.122,.177,light)
    for(const s of S)q.box(m+s*.302,y+3.189,.131,.873,.081,.042,0x494238,s*.796)
    crown(q,0,q.L,h,.398)
    q.box(m,h+.515,-.082,q.L,1.033,.464,stone)
    q.box(m,h+1.039,-.073,q.L,.086,.545,light)
  }
}

function tree(f,x,y,d,r){
  f.column(x,y+.229,d,r*.61,r*.539,.461,0x5b5141,13)
  f.column(x,y+.456,d,r*.643,r*.661,.099,0x635443,13)
  f.column(x,y+1.189,d,.041,.063,1.692,0x624534)
  for(let j=0;j<9;j++){
    const a=j*2*pi/9,z=d+Math.sin(a)*r*.467,u=x+Math.cos(a)*r*.498
    if(!(j%2))annaWire(f,[[x,y+1.032,d],[x+(u-x)*.414,y+1.44,d+(z-d)*.4],[u,y+1.788,z]],.022,0x705943,5)
    f.ball(u,y+1.909+.086*Math.sin(5*a),z,r*.561,r*.494,r*.533,
      [0x485c2f,0x606e38,0x465730,0x5c693c][j%4],6)
  }
  f.ball(x,y+2.112,d,r*.786,r*.551,r*.745,0x61743b,7)
}
function landing(f,o,base){
  const {centre:x,width:b,height:h,depth:d}=o
  f.box(x,base-.127,-d/2,b,.263,d+.016,'paving')
  f.bar(x,base+(h-.55)/2,-d+.04,b,h-.238,.073,ink)
  for(const i of [-1,0,1]){
    const u=x+i*b*.315
    f.bar(u,base+1.458,-d+.102,b*.302,2.917,.063,0x282a29)
    f.bar(u,base+1.486,-d+.152,.047,2.846,.055,grey)
  }
  for(const s of S){
    f.bar(x+s*(b/2-.063),base+1.416,-d*.5,.084,2.836,d-.116,iron)
    f.bar(x+s*(b/2-.117),base+1.38,-.201,.038,2.705,.044,0xb6b4a2)
  }
}
function porthole(f,u,y){
  for(const [d,r,c]of [[.102,.513,stone],[.184,.479,bronze],[.193,.441,ink]])
    f.solid(u,y,d,new T.CircleGeometry(r,24),c)
  f.solid(u,y,.197,new T.TorusGeometry(.474,.037,5,26),0x806c54)
  for(const v of [-.136,.077])f.bar(u,y+v,.204,.837,.024,.03,0x42413c)
}
function rotunda(f,o){
  const m=o.centre,g=f.grade(m),v=g+.761,rad=3.197,z=-1.529
  landing(f,o,v)
  for(const s of S){
    const u=m+s*4.376
    f.box(u,g+2.02,.032,3.999,4.346,.09,stone)
    f.box(u,g+4.234,.158,4.036,.206,.346,light)
    for(let k=0;k<11;k++)f.bar(u,g+.198+k*.373,.089,3.912,.013,.017,0x88705a)
    porthole(f,u,g+2.353)
    for(let k=0;k<4;k++){
      f.box(m+s*(2.796+k*.288),v-.203,.603-k*.057,.324,.414,.569,stone)
      f.box(m+s*(2.796+k*.288),v+.056,.599-k*.057,.321,.142,.563,0x36372e)
    }
  }
  // Concentric shallow steps under the circular entrance drum.
  for(let j=0;j<5;j++){
    const r=rad+.112+(4-j)*.291
    f.column(m,g+.076+j*.152,z,r,r,.159,light,36)
    f.column(m,g+.132+j*.152,z,r+.022,r+.022,.035,0xb9ae99,36)
  }
  for(const [v0,r,h,col]of [[3.241,rad+.124,.795,white],[3.692,rad+.098,.122,light],
    [3.854,rad-.127,.226,chalk],[4.029,rad-.292,.17,white],[4.133,rad-.414,.068,light]])
    f.column(m,v+v0,z,r,r,h,col,42)
  inscribe(f,m,v+3.248,z+rad+.155,5.941,.397,"BANK ĊENTRALI TA’ MALTA",rad+.155)
  const radial=(a,y,r,b,h,t,c)=>{
    const [X,Z]=f.at(m+Math.sin(a)*r,z+Math.cos(a)*r)
    f.w.box(X,y,Z,b,h,t,c,f.yaw+a)
  }
  for(const s of S){
    const a=s*.409,u=m+Math.sin(a)*rad,d=z+Math.cos(a)*rad
    f.column(u,v+1.423,d,.173,.194,2.846,white,15)
    for(const h of [.084,2.783])f.column(u,v+h,d,.246,.252,.132,light,15)
    for(let j=0;j<3;j++){
      const a=s*(.557+j*.213)
      radial(a,v+1.43,rad-.074,.699,2.735,.067,ink)
      for(const k of S)radial(a+k*.095,v+1.441,rad,.046,2.441,.047,0xa49f91)
      for(let i=1;i<=4;i++)radial(a+s*(i-2.5)*.038,v+1.423,rad-.012,.019,2.327,.034,0x514f48)
      for(let k=0;k<=12;k++)radial(a,v+.218+k*.199,rad-.01,.554,.024,.039,0x5a564e)
    }
    const px=m+s*1.879
    for(const d of [1.352,2.684])f.column(px,g+(d>2?.556:1.075),d,.025,.026,.849,0x848687)
    annaWire(f,[[px,g+1.507,1.297],[px,g+1.509,1.445],[px,g+1.021,2.537],[px,g+.893,2.713]],.029,0x8e8d86,10)
    tree(f,m+s*3.173,g+.082,.836,.647)
  }
  // The mapped walkway is east of this fan, beyond the last tread.
  blockFan(f,m,rad+1.276,z)
}
function blockFan(f,m,r,z){
  for(let i=-3;i<=3;i++){
    const x=i*1.012,reach=Math.sqrt(r*r-x*x)+z
    obstacle(f,m+x,reach/2,1.034,reach)
  }
}
function striped(f,e){
  const L=f.L,r=roof[CAS]
  const a=e===2?3.088:1.285,b=L-1.194,m=(a+b)/2
  const n=e===2?7:6,base=r-6.26
  // A darker strip of cladding alternates with every pale band. The
  // windows interrupt the bands at different heights on the two runs.
  f.bar(m,(r+base)/2,.034,b-a,r-base,.095,0x877362)
  for(let i=0;i<n;i++){
    const k=(b-a)/n,u=a+(i+.5)*k
    for(const s of S){
      const x=u+s*k*.327
      surface(f,['cb-cassar',940,702,[242,367,271,370,271,437,242,433]],
        x,base+.238,.09,k*.625,5.655)
      f.bar(x,r-2.943,.105,.022,5.701,.035,0x71604d)
    }
    const y=r-(e===2?4.33:4.17),h=2.173
    f.bar(u,y+h/2,.13,.686,h,.103,ink)
    f.bar(u,y+h/2,.194,.483,h-.126,.053,0x353837)
    f.bar(u,y+h*.571,.226,.566,.04,.046,grey)
    glass(f.w,f,u,y+.084,.235,.52,h-.148)
    for(const s of S)f.box(u+s*.399,y+h/2,.177,.124,h+.173,.162,stone)
    for(let j=0;j<7;j++){
      const v=r-.741-j*.82
      if(v<y-.119||v>y+h+.122)f.bar(u,v,.171,k+.018,.251,.193,0xd5cbb4)
      else for(const s of S)f.bar(u+s*(k+.743)*.25,v,.169,(k-.743)*.5,.25,.191,0xd5cbb4)
    }
  }
  f.box(m,r-.202,.167,b-a+.11,.167,.423,light)
  f.box(m,r-.097,.146,b-a+.14,.09,.397,stone)
}
// The enclosed bank plots flank a continuous scarp facing the terminal.
// The long cordon follows the roof level rather than the sloping pavement.
// Keep the batter inside the clearance of the existing perimeter walls.
function scarp(f,top){
  const {L,w}=f,m=L/2,n=Math.max(1,Math.round(L/3.253)),span=L/n
  const foot=Math.min(...[0,m,L].map(x=>w.ground(...f.at(x,1.1))))-.84
  const belt=top-1.256
  const h=Math.max(.965,belt-foot-.235)
  f.box(m,belt-.231-h*.5,.094,L,h,.514,dark,0,-.172/h)
  f.box(m,belt-.159,.113,L,.196,.442,stone)
  f.box(m,belt+.194,.073,L,.112,.307,light)
  for(let j=0;j<n;j++){
    const u=(j+.5)*span,[X,Z]=f.at(u,.226)
    const cord=new T.CylinderGeometry(.201,.201,span-.009,12).rotateZ(pi/2)
    w.mesh(cord,stone,X,belt,Z,f.yaw)
    f.box(u,top-.196,.053,span-.011,.387,.273,j%5===2?light:stone)
    f.box(u,top-.023,.063,span-.007,.123,.369,stone)
    if(j%3===1){
      // Small recessed weep holes punctuate the lower masonry.
      const y=w.ground(...f.at(u,.959))+1.221
      const d=.351+.172*((belt-.231-y)/h-.5)
      if(y<belt-.629){
        f.box(u,y,d+.004,.148,.258,.033,0x44392f)
        f.box(u,y-.134,d+.011,.18,.035,.035,stone)
      }
    }
  }
}
function connectingWall(w){
  const x=-71.61,z=114.51,dx=-9.85,dz=14.67,L=Math.hypot(dx,dz)
  const tx=dx/L,tz=dz/L,yaw=-Math.atan2(dz,dx)
  const at=(u,d=0)=>[x+u*tx-d*tz,z+u*tz+d*tx]
  const box=(u,y,d,a,h,t,c,tilt=0,pitch=0)=>{
    const [X,Z]=at(u,d)
    w.box(X,y,Z,a,h,t,c,yaw,tilt,pitch)
  }
  const f={L,w,at,box,yaw},top=(roof[CAS]+roof[LAP])*.5
  box(L/2,(top-10.1)/2,-.487,L+.055,top+10.1,1.003,stone)
  box(L/2,top-.101,-.605,L+.045,.219,1.013,light)
  box(L/2,top-1.27,-.999,L,.249,.213,stone)
  scarp(f,top)
  obstacle(f,L/2,-.346,L+.084,1.575)
}
function cassar(f,e,cuts){
  const L=f.L,h=roof[CAS]
  if(e===3)rotunda(f,cuts[0])
  else if(e===2||e===4)striped(f,e)
  else scarp(f,h)
  if(e!==1)return
  // The low drums and long lantern are on the roof behind the screens.
  const v=h+.096
  for(const [u,d,r]of [[9.628,-8.224,1.878],[30.124,-6.776,1.607]]){
    f.column(u,v+.136,d,r,r,.271,stone,24)
    f.ball(u,v+.284,d,r-.109,.452,r-.109,0xd7c5a9,16)
  }
  f.box(20.72,v+.206,-10.29,16.508,.559,3.853,stone)
  f.box(20.72,v+.51,-10.29,16.198,.223,3.328,slate)
  for(let j=0;j<15;j++)f.bar(13.001+j*1.104,v+.656,-10.29,.074,.073,3.367,grey)
}

// Laparelli is cut below the end of the public square. Its east elevation
// has deep paired stone mullions behind a second set of horizontal fins.
// The upper and lower rows leave a much wider strip at eye level.
function grille(f,a,b,n){
  const top=roof[LAP],base=top-5.203,h=4.711,c=(a+b)/2,w=b-a
  const dx=w/n
  f.bar(c,base+h/2-.232,.021,w,h+.563,.062,0x514a3d)
  for(let j=0;j<n;j++){
    const x=a+(j+.5)*dx
    f.bar(x,base+h/2,.099,dx*.953,h,.098,0x292926)
    f.bar(x,base+2.251,.157,.068,h,.061,0x66513d)
    glass(f.w,f,x,base,.143,dx-.042,h)
  }
  for(let j=0;j<=n;j++){
    const x=a+j*dx,d=j===0||j===n?.396:.306
    f.box(x,base+h/2,.202,d,h,.318,stone)
    const source=j%3===0?[735,267,773,260,773,303,735,310]:
       j%3===1?[589,342,621,331,622,392,590,398]:[797,287,837,274,837,392,796,396]
    for(const [v,height]of [[0,1.087],[1.087,.886],[1.973,.995],[2.968,.859],[3.827,.884]])
      surface(f,['cb-screen',940,702,source],x,base+v,.366,d-.006,height-.004)
  }
  for(const v of [.162,.618,1.087,1.526,1.973,2.968,3.394,3.827,4.257]){
    f.box(c,base+v,.359,w+.331,.116,.162,light)
    f.bar(c,base+v-.06,.432,w+.331,.018,.019,0xa28b6d)
  }
}
function walkwayRail(f,a,b){
  const y=-3.15,m=(a+b)*.5,L=b-a,d=2.131
  f.box(m,y+.394,d,L,.861,.276,stone)
  f.box(m,y+.14,d+.021,L,.18,.363,light)
  for(let j=0;j<Math.ceil(L/1.469);j++){
    const n=Math.ceil(L/1.469),x=a+(j+.5)*L/n
    f.box(x,y+.492,d+.141,L/n-.012,.538,.057,stone,0,-.095)
    f.solid(x,y+.828,d,new T.CylinderGeometry(.149,.149,L/n-.006,12).rotateZ(Math.PI/2),light)
  }
  obstacle(f,m,d,L,.376)
}
function laparelli(f,e,cuts){
  const Y=roof[LAP],L=f.L
  if(e===4)connectingWall(f.w)
  if(e===4||e===3)return scarp(f,Y)
  f.box(L/2,Y-.176,.031,L,.241,.129,stone)
  f.box(L/2,Y-.026,.057,L,.093,.165,light)
  if(e!==2)return
  for(const [a,b,n]of [[.626,3.972,5],[4.501,7.761,5],[12.596,15.42,4],
    [15.976,18.673,4],[19.206,21.956,4],[22.508,25.246,4],[25.806,27.318,2]])grille(f,a,b,n)
  const o=cuts[0],u=o.centre,g=f.grade(u)
  landing(f,o,g+.084)
  f.box(u,g+.046,-.476,1.865,.14,1.248,'paving')
  f.box(u,g+3.793,.104,3.723,1.865,.217,ink)
  for(const k of [-1,0,1])f.bar(u+k*1.036,g+3.769,.212,.093,1.933,.127,bronze)
  for(const s of S){
    const x=u+s*1.525
    f.bar(x,g+1.471,.146,1.127,3.073,.308,0x493634)
    f.bar(u+s*.995,g+1.394,.245,.107,2.729,.404,0x33292a)
    f.bar(u+s*.841,g+1.268,-.013,.067,2.453,.109,0x706757)
  }
  f.bar(u,g+2.816,.176,4.179,.419,.411,0x503831)
  f.bar(u,g+3.048,.203,4.261,.057,.46,0x2f2826)
  for(let j=0;j<23;j++){
    const w=27.845/23
    f.box((j+.5)*w,Y-.347,.206,w-.008,.761,.433,j%7===5?light:stone)
  }
  for(const x of [.19,27.697])f.box(x,Y-2.694,.166,.479,5.23,.345,stone)
  walkwayRail(f,.67,7.253);walkwayRail(f,12.758,25.864)
}
function gable(f,y,b,r){
  const m=f.L/2
  const p=new T.Shape().moveTo(-b/2,0).lineTo(0,r).lineTo(b/2,0)
  f.solid(m,y,-.273,new T.ExtrudeGeometry(p,{depth:.202,bevelEnabled:false}),stone)
  for(const s of S){
    f.box(m+s*b*.25,y+r/2,-.151,Math.hypot(b*.5,r)+.111,.155,.307,dark,-s*Math.atan2(r,b*.5))
  }
}
// The 2017 signs were temporary. No hours, wayfinding or current admission
// offer is reproduced on the former Victor Pasmore Gallery.
function powder(f,e,cuts){
  const h=roof[POW],L=f.L
  f.box(L/2,h-.154,.032,L+.081,.224,.168,dark)
  f.box(L/2,h-.026,.068,L+.128,.067,.213,0x77695a)
  if(e===0||e===2)gable(f,h-.041,8.807,1.411)
  if(e===0){
    const o=cuts[0],u=o.centre,y=f.grade(u)
    f.box(u,y+o.height*.5,-o.depth+.053,o.width,o.height,.088,0x3d3228)
    for(let i=-3;i<=3;i++)f.bar(u+i*.136,y+1.131,-o.depth+.101,.124,2.214,.023,0x584538)
    for(const v of [.256,1.917])f.bar(u,y+v,-o.depth+.123,.923,.087,.043,ink)
    f.ball(u+.326,y+1.184,-o.depth+.166,.037,.037,.03,brass)
    f.box(u,y+.02,-.351,o.width,.131,1.091,dark)
    for(const x of [3.284,13.399]){
      const v=y+1.607,b=1.116,H=1.459
      f.bar(x,v+H/2,.042,b,H,.111,ink)
      surface(f,['cb-magazine',810,605,[275,309,334,311,333,392,273,392]],x,v,.109,b,H)
      glass(f.w,f,x,v+.077,.121,b-.229,H-.139)
      for(const s of S)f.box(x+s*(b*.5+.081),v+H/2,.08,.164,H+.167,.179,stone)
      f.box(x,v-.035,.119,b+.281,.085,.226,light)
      f.box(x,v+H+.16,.059,b+.653,.296,.138,stone)
    }
    const wall=5.596,d=1.934
    f.box(wall/2,y+.438,d,wall,.991,.307,stone)
    f.box(wall/2,y+.955,d,wall+.043,.102,.346,light)
    obstacle(f,wall/2,d,wall,.334)
    f.column(L-1.232,y+.345,.363,.303,.187,.775,0x51463b,9)
    f.ball(L-1.232,y+.846,.363,.362,.289,.356,0x55713b)
    obstacle(f,L-1.232,.363,.514,.529)
    // The shallow ridge belongs to the powder store, not to a new floor.
    for(const s of S)f.box(L/2+s*2.184,h+.619,-5.761,4.677,.167,11.278,wornRoof,-s*.308)
  }else if(e===1||e===3){
    const u=L*.497
    f.box(u,h-2.179,.041,.642,.973,.101,0x463d33)
    rim(f,u,h-2.179,.102,.669,.998,.104,.12,stone)
    for(let i=-1;i<=1;i++)f.bar(u+i*.176,h-2.179,.129,.022,.957,.018,iron)
  }
}
const wornRoof=0x807365
export function centralBank(w,face,id,e,bays,piece){
  const cuts=centralBankCuts(id,e)
  if(!cuts||id===HQ)return false
  const f=wrap(w,face,piece)
  if(id===POW)powder(f,e,cuts)
  else if(id===LAP)laparelli(f,e,cuts)
  else cassar(f,e,cuts)
  return true
}
