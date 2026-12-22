import * as T from 'three'
import {surface,glass} from './storefront.js'

const ivory='light',stone='stone',aged='dark',iron=0x292b29,black=0x171b1c,brass=0xb59a62
const offwhite=0xddd5ba,grey=0x757970,green=0x244237,red=0x852d31,blue=0x253e5c,oak=0x543a2b
const sides=[-1,1],pi=Math.PI,hash=n=>((Math.imul(n^(n>>>14),0x45d9f3b)>>>0)%10007)/10007
const photos=(key,width,height)=>q=>['de-'+key,width,height,q]
const splendid=photos('splendid',960,1285),corners=photos('ironwork',960,1285)
const trim=photos('timber',1024,768),study=photos('stone',960,1543)
const timber=[
  // paint, edge colour, side lights, lower panels
  [green,0x485f4f,splendid([397,214,444,207,445,278,396,283]),splendid([395,320,486,305,488,339,397,354])],
  [blue,0x355877,trim([223,433,255,439,254,545,224,546]),trim([226,577,257,575,256,634,225,636])],
  [red,0x9d3a3e,trim([329,567,349,566,349,629,329,630]),trim([328,660,351,658,352,689,328,694])],
  [0x9b8a73,0xc1b098,trim([355,365,386,363,386,409,356,409]),trim([352,441,385,442,385,466,352,466])],
  [0x455b4c,0x637c66,study([430,838,456,837,456,882,430,882]),study([418,922,475,916,476,956,416,963])]
]
const greenLeaf=corners([539,759,587,765,600,859,554,847])
const paleWindow=study([260,585,315,629,313,838,260,791])
const transom=splendid([393,165,443,156,443,188,394,195])
const streetName=splendid([518,891,592,903,592,948,517,937])
const baseCove=study([420,977,480,997,479,1028,420,1012])
const unit=new T.BoxGeometry(),instanceMat=new T.MeshLambertMaterial()
instanceMat.name='Strait Street timber, fittings and ironwork'

// Keep the thousands of thin, painted rails and glazing bars instanced with
// the building they belong to. Stone remains in the world UV/shadow batch.
function fittings(w,f,piece=null){
  const data=[]
  const bar=(u,y,d,b,h,t,m,tilt=0,pitch=0)=>{
    if(piece&&!pitch)piece(f,u,y,d,b,h,t,m,true,tilt)
    else data.push([u,y,d,b,h,t,m,tilt,pitch])
  }
  function finish(){
    if(!data.length)return
    const mesh=new T.InstancedMesh(unit,instanceMat,data.length)
    const p=new T.Vector3(),r=new T.Quaternion(),s=new T.Vector3(),mat=new T.Matrix4(),c=new T.Color(),e=new T.Euler()
    for(const [i,[u,y,d,b,h,t,m,tilt,pitch]]of data.entries()){
      const [x,z]=f.at(u,d)
      r.setFromEuler(e.set(pitch,f.yaw,tilt,'YXZ'))
      mesh.setMatrixAt(i,mat.compose(p.set(x,y,z),r,s.set(b,h,t)))
      mesh.setColorAt(i,c.setHex(m))
    }
    mesh.name='Lower Strait Street joinery'
    mesh.matrixAutoUpdate=false;mesh.receiveShadow=mesh.castShadow=true
    mesh.computeBoundingSphere()
    w.scene.add(mesh)
    const {center,radius}=mesh.boundingSphere
    w.tick(()=>{mesh.visible=Math.hypot(center.x-w.camera.position.x,center.z-w.camera.position.z)<radius+142})
  }
  return {...f,w,bar,finish}
}

function border(f,u,y,d,b,h,t,depth,m){
  for(const s of sides){
    f.bar(u+s*(b-t)/2,y+h/2,d,t,h,depth,m)
    f.bar(u,y+(h-t)*(1+s)/2+t/2,d,b-t,t,depth,m)
  }
}

function arch(f,x,y,d,r,rise,t,p,colour=stone,n=14){
  const v=[],ind=[]
  for(let i=0;i<=n;i++){
    const a=i*pi/n,c=Math.cos(a),s=Math.sin(a)
    for(const [k,z]of [[0,0],[0,p],[t,p],[t,0]])v.push((r+k)*c,(rise+k)*s,z)
    if(i)for(let j=0;j<4;j++){
      const a=(i-1)*4+j,b=(i-1)*4+(j+1)%4
      ind.push(a,b,b+4,a,b+4,a+4)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ind);g.computeVertexNormals()
  f.solid(x,y,d,g,colour)
}

function fan(f,x,y,b,rise,m=iron){
  f.solid(x,y,.12,new T.CircleGeometry(b/2,12,0,pi).scale(1,rise*2/b,1),0x202524)
  for(let i=1;i<=6;i++){
    const dx=.5*b*Math.cos(i*pi/7),dy=rise*Math.sin(i*pi/7)
    f.bar(x+dx/2,y+dy/2,.16,.024,Math.hypot(dx,dy),.029,m,-Math.atan2(dx,dy))
  }
  arch(f,x,y,.053,b/2,rise,.169,.19)
  arch(f,x,y,.195,b/2+.152,rise+.151,.059,.08,ivory)
}

function seat(f,u,base,b,n=1){
  const min=Math.min(f.grade(u-b/2),f.grade(u+b/2))-.14
  for(let j=0;j<n;j++){
    const y=base-j*.128,d=n===1?.396:.287+j*.179
    const h=Math.max(.075,y-min)
    f.box(u,y-h/2,d/2,b+.102*j,h,d,j?aged:stone)
    f.box(u,y-.031,d-.042,b+.054+j*.102,.062,.152,ivory)
  }
  const depth=n===1?.43:.5
  f.w.block(...f.at(u,depth/2),b+.1,depth,f.yaw,.41)
}

function bracket(f,x,y,d,carved=false){
  f.box(x,y-.14,d*.423,.233,.218,d*.787,stone,0,-.164)
  f.box(x,y-.371,d*.188,.188,.34,d*.473,ivory,0,-.42)
  if(carved){
    f.box(x,y-.221,d*.565,.259,.212,d*.582,ivory)
    surface(f,baseCove,x,y-.323,d*.859,.243,.208)
    f.ball(x,y-.42,d*.428,.125,.12,.129,stone,7)
  }
}

function gallery(f,x,y,b,paint,n=4,d=.798,carved=false){
  const [body,rim,lights,panel]=timber[paint],h=2.424,pitch=b/n
  f.box(x,y-.116,d*.537,b+.234,.213,d+.211,stone)
  f.box(x,y-.052,d*.544,b+.338,.092,d+.286,ivory)
  const brackets=Math.max(2,Math.round(b/1.13))
  for(let j=0;j<brackets;j++)bracket(f,x+(b-.29)*(j/(brackets-1)-.5),y-.139,d,carved)
  f.bar(x,y+h/2,d*.479,b,h,d*.956,body)
  for(const [v,r,t] of [[.056,.085,.085],[.774,.104,.112],[.872,.049,.059],[1.91,.074,.068],[2.342,.11,.123],[2.459,.154,.218]])
    f.bar(x,y+v,(d+t)/2,b+t*1.63,r,d+t,rim)
  for(let j=0;j<n;j++){
    const u=x-b/2+(j+.5)*pitch
    surface(f,panel,u,y+.102,d-.009,pitch-.081,.612)
    surface(f,lights,u,y+.908,d-.012,pitch-.091,.958)
    surface(f,transom,u,y+1.973,d-.008,pitch-.088,.299)
    f.bar(u,y+.446,d+.013,pitch-.171,.434,.032,body)
    f.bar(u,y+.427,d+.037,pitch-.217,.346,.042,rim)
    f.bar(u,y+1.377,d+.018,pitch-.045,.025,.039,rim)
  }
  for(let j=0;j<=n;j++)f.bar(x-b/2+j*pitch,y+1.198,d+.017,.071,2.28,.099,rim)
  for(const s of sides){
    const a=x+s*(b*.5+.022)
    f.bar(a,y+1.573,d/2,.074,1.411,d-.102,0x425057)
    for(const k of [.048,.481,.959])f.bar(a,y+1.209,d*k,.115,2.339,.062,body)
    for(const k of [1.421,1.927])f.bar(a,y+k,d/2,.113,.054,d,rim)
    f.bar(a,y+.419,d/2,.121,.53,d*.711,rim)
  }
  if(carved){
    f.box(x,y+2.568,(d+.164)/2,b+.375,.071,d+.248,0x726858,0,.092)
    for(let j=0;j<Math.round(b/.174);j++)f.bar(x-b/2+.087+j*.174,y+2.573,d+.218,.151,.076,.111,0x8d7e63)
  }
}

function shutters(f,x,y,b,h,paint,kind){
  const [body,rim,lights]=timber[paint]
  f.bar(x,y+h/2,.064,b+.182,h+.198,.096,0x3b352b)
  surface(f,kind==='open'?paleWindow:lights,x,y,.121,b,h)
  border(f,x,y,.151,b+.052,h+.052,.063,.079,rim)
  f.bar(x,y+h/2,.172,.063,h,.081,body)
  f.bar(x,y+h*.723,.162,b,.069,.083,body)
  f.box(x,y-.081,.144,b+.317,.142,.357,stone)
  f.box(x,y+h+.133,.142,b+.316,.174,.362,ivory)
  if(!kind)return
  for(const s of sides){
    const u=x+s*(kind==='open'?b*.731:b*.251)
    const width=b*(kind==='open'?.417:.485)
    f.bar(u,y+h/2,.213,width,h,.082,body)
    if(paint===0)surface(f,greenLeaf,u,y+.036,.26,width-.065,h-.069)
    border(f,u,y,.277,width,h,.058,.061,rim)
    for(let j=1;j<14;j++)f.bar(u,y+h*j/14,.278,width-.086,.031,.038,rim,0,-.378)
  }
}

function rail(f,x,y,b,white=false,d=.745){
  const m=white?offwhite:iron
  f.box(x,y-.079,d*.496,b+.159,.167,d+.114,stone)
  for(const k of [-.412,0,.412])bracket(f,x+b*k,y-.084,d,true)
  for(const k of [.072,.924,1.015])f.bar(x,y+k,d,b,k>1?.047:.032,.051,k>1?iron:m)
  const n=Math.ceil(b/.142)
  for(let i=0;i<=n;i++){
    const a=x+b*(i/n-.5)
    f.bar(a,y+.536,d,.024,.942,.029,m)
    if(white)for(const v of [.15,.246,.733,.881])f.bar(a,y+v,d,.067,.065,.062,m,pi/4)
  }
  for(const s of sides){
    for(const v of [.071,1.015])f.bar(x+s*b/2,y+v,d/2,.05,.043,d,m)
    for(let i=1;i<=4;i++)f.bar(x+s*b/2,y+.521,d*i/5,.026,.917,.027,m)
  }
}

function door(f,x,paint,arched,n=1,b=1.45){
  const [body,rim,pane,panel]=timber[paint],base=f.grade(x)+.139+(n-1)*.129
  const h=arched?2.493:2.745
  seat(f,x,base,b+.341,n)
  f.bar(x,base+h/2,.079,b+.209,h+.118,.114,0x342825)
  for(const s of sides){
    const a=x+s*b*.246
    f.bar(a,base+h/2,.158,b*.481,h,.079,body)
    for(const [v,k] of [[.152,.606],[.845,1.197]]){
      surface(f,panel,a,base+v,.209,b*.392,k)
      border(f,a,base+v,.221,b*.423,k,.047,.052,rim)
    }
    f.bar(a,base+1.097,.267,.072,.236,.064,brass)
    f.box(x+s*(b*.5+.112),base+h*.5,.147,.192,h+.115,.286,stone)
    f.bar(a,base+.111,.223,b*.405,.059,.051,rim)
  }
  surface(f,arched?transom:pane,x,base+2.114,.203,b-.09,h-2.189)
  for(let i=-3;i<=3;i++)f.bar(x+i*b/8,base+2.11+(h-2.11)*.5,.233,.026,h-2.144,.036,iron)
  f.bar(x,base+2.111,.231,b,.054,.047,rim)
  if(arched)fan(f,x,base+h,b,.553)
  else f.box(x,base+h+.119,.127,b+.53,.204,.359,ivory)
}

function grate(f,x,y,b=1.34,h=1.864){
  shutters(f,x,y,b,h,0)
  for(let j=0;j<9;j++){
    const u=x+b*(j/8-.5)
    f.bar(u,y+h*.632,.232,.029,h*.735,.028,iron)
    f.bar(u,y+h*.193,.334,.032,h*.204,.031,iron,0,-.572)
    f.bar(u,y+h*.049,.329,.033,h*.182,.037,iron,0,.851)
  }
  for(const v of [.031,.122,.259,.431,.617,.817,.97])f.bar(x,y+h*v,v<.05?.303:v<.19?.441:.232,b+.026,.026,.034,iron)
}

function pipe(f,x,a,b){
  const h=b-a
  if(h<1)return
  f.bar(x,(a+b)/2,.184,.073,h,.08,0x594e3f)
  for(let v=a+.239;v<b;v+=2.584)f.bar(x,v,.166,.128,.051,.165,iron)
  f.bar(x,a,.228,.093,.18,.096,iron,0,-.684)
}

// Downward-facing lanterns with angled glass sides and a forged wall arm.
function lamp(f,x,y){
  f.bar(x,y+.382,.122,.123,.541,.218,iron)
  f.bar(x,y+.548,.459,.046,.049,.798,iron)
  f.bar(x,y+.42,.423,.029,.033,.564,iron,0,-.384)
  f.bar(x,y+.464,.818,.038,.204,.038,iron)
  f.column(x,y+.276,.805,.051,.342,.192,iron,4)
  f.column(x,y-.007,.805,.307,.191,.402,0xe6d2a5,4)
  f.column(x,y-.222,.805,.213,.178,.074,iron,4)
  f.column(x,y-.314,.805,.062,.03,.142,iron,7)
  for(const s of sides){
    f.bar(x+s*.247,y,.805,.031,.446,.033,iron,-s*.278)
    f.bar(x,y,.805+s*.247,.032,.454,.031,iron,0,s*.287)
  }
}

// The photographed glass comes from Louise Muscat's canopy study. Map a
// different trapezoid from the same frame around each little flared shade.
const shades=[
  [335,41,363,41,381,93,318,93],[426,138,454,138,466,170,421,170],
  [660,62,684,62,698,107,648,107],[790,38,805,38,818,60,780,60],
  [746,208,758,206,768,238,734,238],[807,152,815,152,831,181,797,181],
  [861,82,876,80,884,128,842,128],[550,115,566,114,583,147,543,147]
]

function canopy(f){
  const w=f.w
  const mat=w.mats.deShades??=new T.MeshStandardMaterial({
    name:'Mdina Glass lamps',map:w.mats['de-lamps'].map,emissiveMap:w.mats['de-lamps'].map,
    emissive:0xffffff,emissiveIntensity:.62,side:T.DoubleSide,roughness:.42
  })
  const pack=shades.map(q=>{
    const g=new T.CylinderGeometry(.104,.211,.294,12,2,true),uv=g.attributes.uv
    for(let i=0;i<uv.count;i++){
      const s=1-Math.abs(uv.getX(i)*4%2-1),v=uv.getY(i)
      const px=j=>((1-s)*q[j]+s*q[2+j])*v+((1-s)*q[6+j]+s*q[4+j])*(1-v)
      uv.setXY(i,px(0)/960,1-px(1)/640)
    }
    return g
  })
  const bulb=new T.MeshStandardMaterial({color:0xffecbf,emissive:0xffdea3,emissiveIntensity:.74,name:'Lamp filaments'})
  for(let i=0;i<29;i++){
    // Staggered catenaries in two clusters. The central metre stays free
    // for walkers, but high above the route the lights can cross it.
    const x=612.6+i*1.77+(i>14?2.44:0)
    const u=x-601.62,span=6.79-(x-602.88)*.0238
    const height=f.grade(u)+4.862+.146*Math.sin(i*2.27)
    const cable=t=>height-.322*4*t*(1-t)+.114*t
    for(let j=0;j<6;j++){
      const a=j/6,b=(j+1)/6
      f.bar(u,(cable(a)+cable(b))*.5,span*(a+b)/2,.021,.021,span/6+.039,iron,0,-Math.atan2(cable(b)-cable(a),span/6))
    }
    const count=i%4===2?3:4
    for(let j=0;j<count;j++){
      const t=(j+.462+hash(37*i+71*j)*.293)/count,d=t*span
      const h=.126+hash(611*i+41*j+5)*.662,a=cable(t)-h
      const m=(7*i+j*3+(i%3))%pack.length
      f.bar(u,cable(t)-h/2,d,.018,h,.018,iron)
      f.bar(u,a,d,.082,.084,.082,brass)
      f.solid(u,a-.181,d,pack[m],mat)
      f.column(u,a-.33,d,.213,.207,.012,brass,12)
      f.column(u,a-.343,d,.181,.165,.017,bulb,12)
    }
  }
}

function shieldCorner(f,y,top){
  const x=f.L-.483
  const crest=photos('relief',960,1285)
  const lower=photos('bays',960,1285)
  f.box(x,(top+y)/2,.16,.918,top-y,.476,stone)
  const count=Math.round((top-y)/.517)
  for(let i=0;i<count;i++){
    const h=(top-y)/count
    f.column(x,y+h*(i+.5),.337,.321,.326,h-.026,ivory,10)
    f.box(x-.342,y+h*(i+.5),.189,.563,h-.034,.522,stone)
  }
  for(const [k,r,h]of [[-.874,.646,.114],[-.677,.507,.246],[-.471,.589,.144],[-.279,.767,.144],[-.111,.871,.183]])
    f.column(x,top+k,.326,r,r-.04,h,stone,12)
  const g=new T.PlaneGeometry(1.354,1.652,10,10),uv=g.attributes.uv,p=g.attributes.position
  for(let j=0;j<uv.count;j++){
    const a=uv.getX(j),b=uv.getY(j)
    p.setZ(j,.21*Math.sin(a*pi)*Math.sin(b*pi))
    uv.setXY(j,(155+a*176+8*b)/960,1-(466-207*b-22*a)/1285)
  }
  g.computeVertexNormals()
  f.solid(x,top-1.735,.716,g,'de-relief')
  const h=top-y
  for(const offset of [2.546,5.941]){
    const u=f.L-offset
    const t=y+h*.665
    f.box(u,t+1.314,.083,1.944,2.946,.157,stone)
    surface(f,crest([573,538,785,579,873,842,615,779]),u,t,.189,1.477,2.791)
    for(const s of sides){
      f.box(u+s*.846,t+1.39,.216,.168,3.012,.228,ivory)
      bracket(f,u+s*.84,t-.105,.52,true)
    }
    f.box(u,t-.103,.241,2.127,.223,.518,ivory)
    f.box(u,t+2.976,.207,2.201,.382,.549,stone)
    surface(f,crest([561,363,796,416,884,570,501,464]),u,t+2.797,.506,2.124,.947)
    const a=y+1.953,b=y+h*.331,c=t-.831
    const ph=b-a-.207
    for(const [v,size]of [[a,ph],[b,c-b-.285]]){
      surface(f,lower([351,784,463,810,460,969,344,951]),u,v,.087,1.493,size)
      for(const s of sides)f.box(u+s*.816,v+size*.5,.158,.171,size+.279,.289,stone)
      f.box(u,v-.088,.217,1.864,.188,.536,ivory)
      f.bar(u,v+size*.5,.109,.049,size,.072,offwhite)
    }
    rail(f,u,b,1.871,false,.419)
    arch(f,u,c-.254,.129,1.008,.528,.174,.375,stone)
    f.box(u,c-.209,.201,2.289,.184,.453,aged)
    surface(f,lower([379,404,492,443,508,544,374,505]),u,c-.379,.533,1.406,.641)
  }
  lamp(f,f.L-4.351,y+3.396)
  f.box(x,y+2.106,.661,.702,.422,.054,ivory)
  surface(f,streetName,x,y+1.913,.694,.685,.391)
  f.w.block(...f.at(x,.307),1.148,.689,f.yaw)
}

// Hand-lettered plates share one atlas. Two-sided blade signs keep the
// lettering legible from both directions without mirroring the type.
const labels=[
  ['Aaron’s Kitchen','107   •   TRIQ L-ARĊISQOF','#e1b73f','#6f241b'],
  ['C A R M E N','','#542526','#ecddba'],
  ['GUILTY','','#302729','#fbd7b8'],
  ['ALCHEMY','MIXOLOGY','#efe9d9','#1f2121'],
  ['N','JAPANESE BISTROT','#353a3a','#ece3cd'],
  ['M:UN','','#f7eed9','#3a3031'],
  ['S:UN','FUSION DINING','#fbf1d9','#24292b'],
  ['DOMA','','#253533','#f9ebc6'],
  ['97','NOTES','#efece2','#151615'],
  ['SAILORS’','PARADISE','#272b33','#f2dec3'],
  ['KENNEDY','BAR   &   BISTRO','#3d463d','#f4e5c0'],
  ['MAE WEST','','#762732','#f8debf'],
  ['BORG BAKERY','','#eee4c6','#492f21'],
  ['TRIQ ID-DEJQA','STRAIT  STREET','#e6dac1','#403a32']
]
function lettering(w){
  if(w.mats.deSigns)return w.mats.deSigns
  const sheet=document.createElement('canvas')
  sheet.width=2048;sheet.height=2048
  const c=sheet.getContext('2d')
  c.textAlign='center';c.textBaseline='middle'
  labels.forEach(([name,desc,bg,fg],i)=>{
    const a=i%4*512,b=Math.floor(i/4)*512,x=a+256,y=b+256,round=i>=3&&i<=8
    c.fillStyle=bg;c.fillRect(a,b,512,512)
    c.strokeStyle=fg;c.lineWidth=5
    if(round){
      for(const r of [235,223]){c.beginPath();c.arc(x,y,r,0,2*pi);c.stroke()}
    }else c.strokeRect(a+13,b+16,486,480)
    c.fillStyle=fg
    if(i===12){
      c.beginPath();c.ellipse(x,y-106,62,61,-.13,0,2*pi);c.fill()
      c.strokeStyle=bg;c.lineWidth=5
      for(const k of [-28,0,28]){c.beginPath();c.moveTo(x+k-4,y-136);c.lineTo(x+k+4,y-82);c.stroke()}
    }
    const size=round?(i===4||i===8?186:i===3?63:99):i===12?58:i===0?57:62
    c.font=(i===0?'italic ':'')+'bold '+size+'px '+(i===1||i===4||i===9||i===12?'Georgia':'Arial')
    const v=i===12?y+58:desc?y-42:y
    c.save();c.translate(x,v);c.scale(1,round?1:3);c.fillText(name,0,0,round?376:456);c.restore()
    if(desc){
      c.font=i===8?'bold 48px Arial':'bold 28px Arial'
      c.save();c.translate(x,y+(round?82:91));c.scale(1,round?1:2.37);c.fillText(desc,0,0,round?366:451);c.restore()
    }
    if(i===8){c.font='18px Arial';c.fillText('GROOVE & CUISINE',x,y+132)}
  })
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return w.mats.deSigns=new T.MeshStandardMaterial({name:'Strait Street signs',map,roughness:.76,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.105})
}

function letter(f,key,x,y,d,b,h,side=0,round=false){
  const g=round?new T.CircleGeometry(b*.5,28):new T.PlaneGeometry(b,h)
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++){
    const s=.01+.98*uv.getX(i),t=.01+.98*uv.getY(i)
    uv.setXY(i,(key%4+s)/4,1-(Math.floor(key/4)+1-t)/4)
  }
  if(side)g.rotateY(side*pi*.5)
  f.solid(x,y,d,g,lettering(f.w))
}
function blade(f,i,x,y){
  const round=i>=3&&i<=8,b=round?.536:.756,h=round?b:.372,d=b/2+.314
  f.bar(x,y,.149,.125,.481,.238,iron)
  f.bar(x,y+.286,d,.053,.052,b+.401,iron)
  f.bar(x,y,.395,.054,.058,.558,iron)
  for(const s of sides){
    f.bar(x,y+.216,d+s*.136,.018,.12,.021,iron)
    letter(f,i,x+s*.047,y,d,b,h,s,round)
  }
  if(round)f.solid(x,y,d,new T.CylinderGeometry(.275,.275,.082,28).rotateZ(pi/2),iron)
  else f.bar(x,y,d,.085,h+.043,b+.041,iron)
}

function furniture(f,x,base,span=.93){
  const oak=0x835a37,d=.692
  f.column(x,base+.765,d,.315,.313,.066,oak,12)
  f.column(x,base+.392,d,.037,.062,.759,iron,7)
  f.column(x,base+.022,d,.17,.237,.064,iron,9)
  f.column(x,base+.867,d,.044,.033,.152,0xcfc6a0,7)
  for(const s of sides){
    const a=x+s*span*.609,y=f.grade(a)
    for(const t of sides){
      f.bar(a,y+.229,d+t*.147,.035,.547,.034,iron,.533)
      f.bar(a,y+.229,d+t*.147,.031,.534,.031,iron,-.526)
      f.bar(a+s*.173,y+.668,d+t*.151,.027,.526,.033,iron,-s*.133)
    }
    for(const v of [-.139,-.044,.051,.146])f.bar(a+v,y+.459,d,.082,.037,.391,oak)
    for(const v of [.749,.858])f.bar(a+s*.204,y+v,d,.046,.088,.411,oak)
  }
  f.w.block(...f.at(x,.621),1.788,.646,f.yaw)
}

function barroom(f,u,id,b=2.284,tables=true){
  const y=f.grade(u)+.122,h=2.786,paint=[0x94252a,0x602323,0x3d292d,0x20262a,0x544632,0x1a3137,
    0x26272b,0x304337,0x342f2d,0x2b3540,0x273c33,0x65303d][id]
  const {bar}=f
  seat(f,u,y,b+.251)
  bar(u,y+h*.5,.061,b+.197,h+.182,.095,0x171714)
  for(const s of sides){
    const x=u+s*(b*.5+.157)
    f.box(x,y+h*.5,.119,.301,h+.117,.274,stone)
    bar(x-s*.127,y+h*.5,.225,.149,h+.114,.222,paint)
    bar(u+s*b*.389,y+h*.5,.149,.117,h-.129,.11,paint)
    if(id!==0){
      bar(u+s*b*.39,y+h*.81,.248,.036,.454,.051,brass)
      bar(u+s*b*.39,y+h*.74,.249,.127,.044,.056,brass)
    }
  }
  f.box(u,y+h+.104,.144,b+.692,.212,.332,ivory)
  if([0,2,3,8,9,10].includes(id))fan(f,u,y+h+.113,b+.112,id===0?.291:.635)
  const ox=u-.159*b,rx=u+.281*b
  bar(ox,y+1.177,.112,b*.552,2.316,.085,0x271f19)
  for(const v of [.889,1.298,1.699,2.094]){
    bar(ox,y+v,.177,b*.526,.057,.121,oak)
    bar(ox,y+v-.042,.203,b*.495,.021,.058,0xe7b065)
    for(let j=0;j<7;j++){
      const a=ox+b*(j-3)*.068
      const k=(j+Math.round(v*10)+id)%6,r=.121+.069*hash(13*j+27*id)
      const c=[0x45542e,0x97571f,0x68352c,0x43605d,0xb68b4f,0x60402e][k]
      bar(a,y+v+.03+r/2,.182,.059,r,.067,c)
      bar(a,y+v+.063+r,.183,.032,.079,.035,c)
      bar(a,y+v+.117,.221,.059,.056,.009,k%2?0xb9a172:0xddd1ab)
    }
  }
  for(const v of [.202,.477,.732])bar(ox,y+v,.211,b*.516,.243,.111,paint)
  bar(ox,y+.902,.274,b*.56,.084,.249,oak)
  bar(rx,y+1.253,.136,b*.31,2.463,.083,0x22211e)
  surface(f,'enoteca',rx,y+.106,.194,b*.293,2.299)
  border(f,rx,y+.036,.249,b*.323,2.492,.082,.074,paint)
  bar(rx-b*.102,y+1.283,.319,.047,.497,.068,brass)
  glass(f.w,f,ox,y+.943,.239,b*.478,1.283)
  for(const p of [-.307,0,.303]){
    const x=u+p*b
    bar(x,y+2.572,.145,.018,.366,.018,iron)
    f.column(x,y+2.362,.167,.039,.1,.134,0x876d45,9)
    f.ball(x,y+2.293,.19,.064,.047,.058,0xffd387,6)
  }
  if(id===0){
    for(const s of sides){
      bar(u+s*(b/2+.138),y+1.516,.318,.437,3.091,.257,paint)
      bar(u+s*b*.251,y+1.206,.331,b*.444,2.396,.112,paint)
      border(f,u+s*b*.251,y+.111,.411,b*.376,.568,.055,.053,0xb05043)
      bar(u+s*b*.251,y+1.597,.403,b*.361,1.482,.043,0x332a24)
      bar(u+s*b*.251,y+1.585,.438,b*.369,.057,.05,paint)
    }
    bar(u,y+2.817,.347,b+.716,.798,.376,paint)
    letter(f,id,u,y+2.822,.542,b+.529,.618)
  }else if(id>=3&&id<=8)blade(f,id,u-b*.512,y+2.791)
  else{
    bar(u,y+2.565,.299,b+.031,.463,.098,paint)
    letter(f,id,u,y+2.576,.354,b-.034,.419)
    if(id===2||id===10)blade(f,id,u-b*.51,y+2.917)
  }
  if(tables)furniture(f,u-.53,f.grade(u-.53))
}

function bakery(f,u,b){
  const y=f.grade(u)+.153,h=2.746,body=0x654232,pale=0xe5d6b8,rust=0x904b38
  seat(f,u,y,b+.234)
  f.bar(u,y+h/2,.06,b,h,.092,0x231d18)
  for(const s of sides){
    f.box(u+s*(b*.5+.157),y+h/2,.116,.291,h+.348,.263,stone)
    f.bar(u+s*(b*.5-.035),y+h/2,.165,.119,h,.194,body)
  }
  const x=u-.215*b,t=u+.258*b
  f.bar(t,y+1.253,.137,b*.369,2.486,.102,0x382519)
  surface(f,'entry',t,y+.321,.194,b*.344,2.12)
  border(f,t,y+.032,.263,b*.402,2.519,.074,.097,body)
  f.bar(t,y+.298,.266,b*.384,.557,.092,body)
  f.bar(t-b*.141,y+1.113,.357,.054,.39,.073,brass)
  const c=b*.483
  f.bar(x,y+.331,.225,c,.656,.272,body)
  const crust=[0xb66a31,0xca863d,0xd19750,0x985326]
  for(let k=0;k<3;k++){
    const v=y+.699+k*.456
    f.bar(x,v,.209,c,.072,.283,0x987049)
    f.bar(x,v-.041,.261,c-.095,.024,.122,0xffda8b)
    for(let j=0;j<3;j++){
      const a=x+(j-1)*c*.298,yy=v+.181+(j%2)*.013
      f.ball(a,yy,.222,.178,.122,.101,crust[(j+k)%4],8)
      for(let i=-1;i<=1;i++)f.bar(a+i*.065,yy+.037,.318,.017,.112,.014,0xdcb576,-.32)
    }
  }
  f.bar(x,y+2.111,.204,c,.063,.247,body)
  surface(f,'pastizzi',x,y+2.127,.197,c-.132,.289)
  glass(f.w,f,x,y+.656,.371,c,1.867)
  border(f,x,y+.657,.369,c,1.846,.063,.073,body)
  f.bar(u,y+2.553,.284,b+.026,.139,.251,body)
  f.bar(u,y+2.962,.236,b+.41,.653,.214,pale)
  letter(f,12,u,y+2.945,.351,b+.359,.588)
  // Shallow striped blind with a scalloped hem over the little counter.
  const n=19,pitch=(b+.408)/n
  for(let j=0;j<n;j++){
    const a=u+pitch*(j-(n-1)*.5),colour=j%2?pale:rust
    f.bar(a,y+2.498,.61,pitch+.002,.049,.884,colour,0,.246)
    f.bar(a,y+2.312,1.029,pitch+.002,.204,.037,colour)
    f.solid(a,y+2.211,1.042,new T.CircleGeometry(pitch*.498,7,pi,pi),colour)
  }
  for(const s of sides)f.bar(u+s*(b/2+.1),y+2.262,.629,.033,.044,.938,iron,0,-.313)
  f.w.block(...f.at(u,.176),b+.062,.412,f.yaw)
}

function cornerPost(f,x,from,to,width=.501){
  const n=Math.max(1,Math.round((to-from)/.491)),a=(to-from)/n
  for(let i=0;i<n;i++){
    const b=width+(i%2?.063:.003)
    f.bar(x,from+a*(i+.5),.082,b,a-.021,.165,i%2?0xbdab8d:0xcdbb98)
  }
}

function pot(f,x,y,d=.41){
  f.column(x,y+.274,d,.249,.161,.534,0x413731,8)
  f.column(x,y+.513,d,.259,.261,.105,0x554533,8)
  f.column(x,y+.772,d,.038,.061,.593,oak,6)
  for(let j=0;j<11;j++){
    const a=j*2.491,r=.178+.073*Math.sin(j*1.47)
    f.ball(x+r*Math.cos(a),y+.879+(j%4)*.121,d+r*Math.sin(a),.181,.219,.168,[0x36513b,0x465831,0x4e603a,0x2b482d][j%4],6)
  }
  f.w.block(...f.at(x,d),.545,.532,f.yaw)
}

// Draw the sill and door elevations in short, level runs. The steep descent
// breaks the continuous corbels and cornices at each change of property.
function row(f,from,to,roof,plan,opt={}){
  const width=(to-from)/plan.length
  if(width<1.1)return
  const groups=opt.groups??[plan.length]
  let i=0
  for(const count of groups){
    const start=from+width*i,mid=start+width*count/2,base=f.grade(mid)
    const top=(i===0?opt.firstRoof:null)??roof
    const height=top-base
    const floors=Math.max(1,Math.floor((height-.67)/3.78)-1)
    const step=(height-4.085)/floors
    const slots=Math.max(1,Math.min(5,floors))
    const cornice=width*count
    f.box(mid,top-.291,.159,cornice+.037,.198,.443,stone)
    f.box(mid,top-.138,.167,cornice+.046,.109,.597,ivory)
    f.box(mid,top+.053,.073,cornice,.235,.253,stone)
    f.box(mid,base+3.756,.112,cornice,.145,.231,stone)
    if(height>12.798)f.box(mid,top-.497,.089,cornice,.142,.289,aged)
    for(let k=0;k<count;k++,i++){
      const [paint,kind,profile,other=0]=plan[i],u=from+width*(i+.5)
      const y=f.grade(u),b=Math.min(2.666,width-.864)
      if(typeof kind==='number')barroom(f,u,kind,Math.min(2.557,width-.747),!opt.narrow&&other!==2)
      else if(kind==='bake')bakery(f,u,Math.min(2.923,width-.57))
      else if(kind==='grille')grate(f,u,y+1.221,Math.min(1.51,width-.683),1.795)
      else if(kind==='blind'){
        f.box(u,y+1.903,.048,Math.min(1.979,width-.416),2.607,.113,aged)
        f.box(u,y+1.908,.103,Math.min(1.731,width-.628),2.319,.083,stone)
      }else if(kind==='gate'){
        door(f,u,paint,true,1,Math.min(1.999,width-.527))
        for(let j=-5;j<=5;j++)f.bar(u+j*.149,y+1.444,.315,.026,2.418,.041,iron)
        for(const v of [.424,2.451])f.bar(u,y+v,.32,1.641,.036,.041,iron)
      }else door(f,u,paint,kind==='arch',kind==='step'?2:1,Math.min(1.561,width-.702))
      for(let j=0;j<slots;j++){
        const v=base+4.017+step*j
        if(v+1.891>top-.292)break
        const type=profile[j]||'s'
        const h=Math.min(type==='r'||type==='i'?2.376:1.958,top-v-.568)
        if(type==='g'&&top-v>2.792)gallery(f,u,v,b,paint,4,opt.narrow?.702:.811,j===0&&!opt.narrow)
        else if(type==='g'&&j===slots-1)shutters(f,u,v+.081,1.311,h,paint,'shut')
        else if(type==='r'||type==='i'){
          shutters(f,u,v,1.317,h,paint,'open')
          rail(f,u,v,Math.min(2.384,width-.331),type==='i',opt.narrow?.519:.676)
        }else if(type==='v'){
          const bw=1.21
          f.bar(u,v+.891,.067,bw,1.71,.094,0x2b302d)
          for(let n=-3;n<=3;n++)f.bar(u+n*.151,v+.89,.145,.029,1.675,.051,iron)
          f.box(u,v+.037,.141,bw+.312,.145,.274,ivory)
          f.box(u,v+1.823,.141,bw+.312,.145,.274,ivory)
        }else if(type==='b'){
          f.box(u,v+1.062,.109,1.634,2.142,.181,stone)
          f.box(u,v+1.069,.17,1.372,1.89,.124,aged)
        }else shutters(f,u,v+.017,1.271,h,paint,type==='o'?'open':type==='s'?'shut':null)
      }
      if(other===1)lamp(f,u+width*.414,y+3.391)
      if(other===3&&!opt.narrow)pot(f,u+width*.375,f.grade(u+width*.375))
    }
    pipe(f,start+.109,f.grade(start)+.262,top-.301)
    if(!opt.narrow&&count>=3)cornerPost(f,start+.327,f.grade(start)-.121,base+3.633,.304)
  }
}

function cable(f,u,v,h,k,d=.263){
  const y1=f.grade(u)+h,y2=f.grade(v)+k,mid=(u+v)/2,low=(y1+y2)/2-.137
  for(const [x,z,a,b] of [[u,mid,y1,low],[mid,v,low,y2]]){
    f.bar((x+z)*.5,(a+b)*.5,d,Math.hypot(z-x,b-a),.022,.031,iron,Math.atan2(b-a,z-x))
  }
}

function flagsAndLights(f){
  for(let i=0;i<10;i++){
    const u=1.385+i*5.149,span=5.431+.078*i,y=f.grade(u)+4.138
    for(let j=0;j<4;j++){
      const a=j/4,b=(j+1)/4,drop=t=>.318*4*t*(1-t)
      f.bar(u,y-(drop(a)+drop(b))/2,(a+b)*span/2,.019,.019,span/4+.029,iron,0,Math.atan2(drop(b)-drop(a),span/4))
      for(const t of [a+.061,a+.182]){
        f.bar(u,y-drop(t)-.048,t*span,.034,.115,.046,iron)
        f.ball(u,y-drop(t)-.128,t*span,.049,.073,.049,0xffd29b,5)
      }
    }
    if(i===9){
      f.bar(u,y-.864,.673,.038,.036,1.17,iron,0,-.133)
      for(let j=0;j<6;j++){
        const g=new T.PlaneGeometry(.929,.129,8,1),p=g.attributes.position
        for(let k=0;k<p.count;k++){
          const s=g.attributes.uv.getX(k)
          p.setY(k,p.getY(k)+.088*s+.028*Math.sin(7*s))
          p.setZ(k,.148*s*Math.sin(8.714*s+.036*j))
        }
        g.rotateY(-pi/2);g.computeVertexNormals()
        f.solid(u,y-1.012-j*.124,.724,g,[0xbb3d3d,0xe68231,0xe9c644,0x3e785a,0x366299,0x865278][j])
      }
    }
  }
}

function lampStreet(f,top){
  canopy(f)
  row(f,0,f.L,top,[
    [0,'grille','ors',1],[0,'arch','gsg'],[0,'plain','sio'],[4,'grille','sis'],
    [0,'arch','rgr',3],[0,'plain','oos'],[3,'gate','igs'],[3,'grille','gis',1],
    [0,'blind','ros'],[0,'arch','ogs'],[4,'grille','vso'],[0,'step','srs'],
    [1,'arch','ggo',3],[1,'grille','oso'],[3,'gate','iss'],[0,'arch','gsg',1],
    [3,'grille','orr'],[0,'step','sss'],[0,'grille','gsr']
  ],{groups:[3,2,3,2,2,3,2,2]})
  for(let a=0;a<70;a+=10.413)cable(f,a,Math.min(a+10.413,f.L),3.851,3.966)
}

function facingLamps(f,top){
  // The shuttered corner and its rusticated column are continuous with
  // the west-facing façade already modelled in St George's Square.
  shieldCorner(f,f.grade(f.L),top)
  row(f,0,f.L-7.89,top,[
    [0,2,'gisr',2],[0,'gate','gsoo'],[1,'grille','rosg',1],[1,'arch','gogs'],
    [0,'plain','soss'],[2,'blind','riis'],[2,1,'grrs',2],[2,'grille','orso'],
    [4,'arch','rsgs'],[0,'plain','gis',3],[3,'step','sgis'],[0,'grille','grsg'],
    [0,'gate','orso',1],[0,'plain','sgrs'],[4,'grille','goss'],[3,'arch','gsso'],
    [0,'blind','rros'],[0,'grille','grss']
  ],{groups:[2,2,1,3,2,2,2,2,2],firstRoof:6.7})
  // White-painted grille beside the small Guilty blade.
  for(let i=-3;i<=3;i++)f.bar(4.334+i*.104,f.grade(4.334)+1.731,.211,.027,1.36,.033,offwhite)
  f.bar(4.334,f.grade(4.334)+1.73,.123,.77,1.383,.073,0x842f32)
  for(let i=0;i<7;i++)cable(f,i*10,(i+1)*10,3.336,3.492)
}

function theGut(f,top){
  // The former music halls form a high row above the bars, dropping in
  // height by the low section just before the St Dominic junction.
  const long=41.264,roof=Math.max(top,3.937),low=Math.max(top,-6.664)
  if(roof>top+.021){
    // The two walls meet at a slight angle. Stop inside the return so the
    // raised hall cannot occlude the St Christopher upper windows.
    f.box((long+.43)/2,(top+roof)/2,-4.495,long-.43,roof-top+.02,9.024,stone)
    f.box((long+.43)/2,roof-.123,-4.529,long-.43+.062,.294,9.163,ivory)
  }
  row(f,0,long,roof,[
    [0,3,'rgs',2],[0,4,'gos',2],[0,5,'sro',1],[0,'arch','ogs'],
    [0,'grille','rso'],[0,6,'gso'],[0,7,'ogs',2],[0,8,'rrs'],[0,'gate','ogs',1],
    [0,'grille','gso'],[0,9,'ror',2]
  ],{groups:[3,3,3,2]})
  row(f,long,f.L,low,[[3,'plain','gs'],[0,'arch','rs'],[0,11,'gs',2],[0,10,'rs']],{groups:[2,2]})
  flagsAndLights(f)
  for(let i=0;i<5;i++)cable(f,11*i,11*i+11,3.498,3.49)
}

export function straitEast(w,frame,id,j,top){
  let build
  if(id===261427491&&j===0)build=lampStreet
  else if(id===261427493&&j===2)build=facingLamps
  else if(id===298475113&&j===0)build=theGut
  else if(id===298475110&&j===5)build=(f,t)=>row(f,0,f.L,t,[
    [0,'arch','gso',1],[0,'grille','ois'],[3,'step','sgs']
  ],{groups:[2,1]})
  else if(id===261426826&&j===4)build=(f,t)=>row(f,0,f.L,t,[
    [0,'gate','gris'],[3,'grille','ooss'],[3,'step','rgos',1],[2,'step','gosg'],
    [0,'arch','srog'],[0,'grille','gsos'],[3,'gate','rsis']
  ],{groups:[2,2,3],narrow:true})
  else if(id===261426836&&j===0)build=(f,t)=>row(f,0,f.L,t+.061,[
    [1,'step','go'],[1,'grille','os'],[0,'step','rs'],[0,'arch','gs',1],
    [3,'grille','so'],[0,'step','rg'],[4,'plain','gs']
  ],{groups:[2,2,3],narrow:true})
  else return false
  const f=fittings(w,frame)
  build(f,top)
  f.finish()
  return true
}

export function straitEastEnd(w,frame,id,edge,bays,piece){
  const bakeryEnd=id===1473549041&&(edge===3||edge===4)
  if(!bakeryEnd&&!(id===261426810&&edge===0))return false
  const f=fittings(w,frame,piece)
  const roof=bakeryEnd?-8.384:-10.803
  for(const b of bays)b.roof=roof
  if(!bakeryEnd){
    row(f,0,f.L,roof,[[3,'arch','rs'],[3,'grille','gs'],[0,'step','os'],[0,'step','rg',1],[4,'grille','gso']],
      {groups:[2,3],narrow:true})
  }else if(edge===4){
    row(f,0,f.L,roof,[[0,'bake','ggs'],[0,'grille','oss'],[2,'step','rgr'],[2,'arch','soo',1]],
      {groups:[2,2],narrow:true})
    f.box(.388,f.grade(.388)+3.584,.174,.656,.387,.148,ivory)
    letter(f,13,.39,f.grade(.388)+3.573,.257,.636,.359)
    lamp(f,4.039,f.grade(4.039)+3.439)
  }else{
    row(f,0,f.L,roof,[[0,'arch','ogs'],[0,'grille','gso']],{groups:[2],narrow:true})
    const x=f.L-1.965,y=f.grade(x)
    f.bar(x,y+.591,.204,1.718,1.202,.231,oak)
    for(let i=0;i<5;i++)f.bar(x-.653+i*.326,y+.552,.333,.308,.895,.073,0x795438)
    f.box(x,y+1.134,.247,1.888,.137,.54,stone)
    for(let j=0;j<4;j++)f.ball(x-.465+j*.31,y+1.305,.237,.143,.099,.123,0xba773e,7)
    f.w.block(...f.at(x,.233),1.774,.451,f.yaw)
  }
  f.finish()
  return true
}
