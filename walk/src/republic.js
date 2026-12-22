import * as T from 'three'

// Photographic source regions are surveyed on Commons' 960 px wide previews.
// Texture coordinates address the full originals. No canvas readback, crop,
// generated replacement or file transformation is needed. See republic-photos.md.
const P = 'rs-palace', A = 'rs-arcade', G = 'gatePhoto'
const height = {[P]:640,[A]:960*2412/3326,[G]:960*2515/4064,
  'pf-stone':2233/2,'pf-front':2553/4,'pf-entry':960}

// Axes traced from the six openings and seven piers in Diego Delso's
// frontal photograph. The two portals have wider projecting galleries than
// their pilaster spacing. All floors and the street entrances share the survey.
export function palaceLayout(length){
  const metres=px=>length*(px-51)/854
  return {centres:[147.4,278.7,405,556.8,682.4,812.4].map(metres),
    piers:[69,221.8,329.8,481.5,632.2,739,888].map(metres)}
}
// Door and window centres on South Street, measured along the unchanged
// palace edge towards Strait Street. The corner bays widen past ImPasta.
export const southBays=[2.954,6.665,10.483,14.28,18.194,21.747,27.189,32.444,38.415,43.715]
const materials = new WeakMap()
const limestone='light', honey='stone', iron='iron'
const green=0x184334, fir=0x12382f
const signs=[-1,1]

// Reuse each photograph and the world's batching path. Vertex gains are
// exposure corrections for sunlit masonry, dark-painted wood and shadowed
// alcoves. They also let the same bound texture serve both sides of a return.
function photo(w,name){
  const original=w.mats[name]
  if(!original) return w.mats.light
  if(materials.has(original)) return materials.get(original)
  const m=original.clone()
  m.name=name+' relief'
  m.vertexColors=true
  m.color.setRGB(1,1,1)
  m.roughness=.87
  m.side=T.DoubleSide
  if(m.map){
    m.emissiveMap=m.map
    m.emissive?.setRGB(1,1,1)
    m.emissiveIntensity=name===A?.092:.024
  }
  // Lift the very dark green paint and ironwork without bleaching the
  // exposed highlights on the stone. The original file remains untouched.
  if(name==='shop-south7'){
    m.customProgramCacheKey=()=>'south-street-door'
    m.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
        '#include <map_fragment>\n diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.67));')
    }
  }
  materials.set(original,m)
  return m
}

// Unit square to a tilted four-corner window in the reference photograph.
// Independent projective maps are used for masonry, timber fronts and cheeks.
// Subdivision keeps perspective stable when walking very close to a surface.
function rectify([x0,y0,x1,y1,x2,y2,x3,y3],H) {
  const a=x1-x2,b=x3-x2,c=x0-x1+x2-x3
  const d=y1-y2,e=y3-y2,k=y0-y1+y2-y3
  const det=a*e-b*d
  const g=(c*e-b*k)/det, h=(a*k-c*d)/det
  const ax=x1*(1+g)-x0, bx=x3*(1+h)-x0
  const ay=y1*(1+g)-y0, by=y3*(1+h)-y0
  return (s,t)=>{
    const w=1+g*s+h*t
    return [(x0+s*ax+t*bx)/(960*w),1-(y0+s*ay+t*by)/(H*w)]
  }
}

export function sheet(w,f){
  // A patch can be a front, either return, or a relief profile. On a return
  // the x-axis of the photograph follows the depth of the projecting box.
  return (src,uv,u,y,d,width,h,opt={})=>{
    const {gain=1,sx=3,sy=3,side=0,outer,relief,mirror=false}=opt
    const map=rectify(uv,height[src]??960), pos=[],tex=[],indices=[],rgb=[]
    const tint=typeof gain==='number'?[gain,gain,gain]:gain
    for(let j=0;j<=sy;j++)for(let i=0;i<=sx;i++){
      const s=i/sx, t=j/sy
      const upper=outer?outer(s):1, v=t*upper
      const x=(s-.5)*width,z=relief?relief(s,v):0
      pos.push(side?z*side:x,v*h,side?-side*x:z)
      tex.push(...map(mirror?1-s:s,1-v))
      rgb.push(...tint)
      if(i<sx&&j<sy){
        const a=i+j*(sx+1),b=a+sx+1
        indices.push(a,a+1,b,b,a+1,b+1)
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(tex,2))
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    g.setIndex(indices)
    g.computeVertexNormals()
    f.solid(u,y,d,g,photo(w,src))
  }
}

// The street elevation and side elevation have different windows and
// catch the light at quite different angles. Each set has its own UV survey.
// Corner order is top left, top right, bottom right, bottom left.
const details={
  palace:{
    long:[481.4,379.9,575.1,400.1,574.2,462.2,480.3,449.1],
    narrow:[409.2,237.5,469.9,259.7,469.2,336.8,406.8,318.7],
    second:[572.9,311.2,612.1,326.6,613,384.4,573.8,373.1],
    cheek:[392.5,240.5,407.6,236.4,406.2,318.9,392.4,316.3],
    largeCheek:[461.3,383.3,480.1,379.9,479.2,449,461.4,446.7],
    twin:[394.4,337.7,443.8,349.3,443,420.5,390.9,413.1],
    twinHigh:[491.8,251.8,531,266.5,530.4,339.6,490.4,326.6],
    attic:[406.5,98.8,450.7,120.1,449.3,184.1,405.3,162.5],
    capital:[351.4,181.1,382.1,194.5,381.2,215.3,351.3,201.8],
    pilaster:[355.9,206.7,379.5,216.2,376.8,288.8,352.2,281.5],
    frieze:[358.6,138.8,440.6,176.9,438.1,211.3,357.7,172.5],
    friezeBack:[274,170.8,355.3,136.8,354.1,171.9,272.8,203.3],
    sill:[390.2,315.8,468.9,337.6,468,354,389.3,335.7],
    bracket:[399.3,326.5,415.8,331.1,415.3,347.2,398.7,341.9],
    surround:[268.9,109.4,330.7,79.4,328,149.7,266.7,176.4],
    sideBay:[229.5,370.8,289,355.5,286.7,434.6,226.5,441.8],
    sideBay2:[179.4,290.4,223.8,274.4,221.7,333.4,176.5,344.9],
    sideEnd:[290.7,355.6,310.6,358.2,305.2,433.7,286.9,434.3],
    shut:[269.1,223.3,307.8,209.4,302.6,303.4,265.8,316.2],
    shutters:[160.6,186.6,194.9,169,190.8,218.6,157.3,234.7],
    sash:[217.3,155,248.5,139.8,246.7,192.5,214.4,205.7],
    limestone:[310,208.7,330.5,202.3,327.9,282.4,306.3,289.9]
  },
  arcade:{
    westFront:[32.3,267.1,75.8,267.2,75.3,299.1,32.2,298.9],
    westAlt:[88.9,267.3,130.5,267.4,130.3,299.1,88.5,299],
    westBay:[231.9,271.8,248.4,271.8,248.2,291.6,231.7,291.6],
    westAshlar:[214.1,264.7,227.5,264.7,227.5,288.1,214.1,288.1],
    westCornice:[9.2,242,127.7,242.1,127.5,261.4,9.1,261.7],
    topLight:[475.6,170.3,524.7,155.9,524,200.9,475.8,213],
    topAlt:[403.5,197.1,441.9,184.2,442.1,224.9,403.3,235.5],
    openLight:[473.6,230.1,522.6,217.1,522.4,261.3,473.5,271.9],
    openAlt:[400.5,247.8,440.4,239.2,440.1,276.6,400.4,286.9],
    cheek:[525.8,155.6,532.2,159.2,531.6,204.4,525.6,201.3],
    bay:[589.3,212.3,614.9,206.8,614.8,233.3,589.8,238.7],
    niche:[293.3,275.1,326.2,263.7,325.9,313.8,293.2,322.6],
    cornice:[554.3,113.3,714.4,72.6,715.5,108.7,555,153.1],
    ashlar:[669.6,126.2,715.6,115.6,716.7,226.9,669.5,235.7],
    pier:[542.4,154.7,557,150.2,557.7,261.5,542.2,265],
    console:[573.9,187.5,617.4,177.1,617,195.2,573.4,205.7],
    floor:[471.9,216.3,525.8,202.7,526,210.2,472.7,224.2]
  }
}

function arch(f,u,y,d,r,h,t,m,n=16){
  const points=[]
  for(let j=0;j<=n;j++)points.push(new T.Vector2((r+t)*Math.cos(j*Math.PI/n),(h+t)*Math.sin(j*Math.PI/n)))
  for(let j=n;j>=0;j--)points.push(new T.Vector2(r*Math.cos(j*Math.PI/n),h*Math.sin(j*Math.PI/n)))
  const g=new T.ExtrudeGeometry(new T.Shape(points),{depth:t*.87,bevelEnabled:false})
  f.solid(u,y,d,g,m)
}

function guard(f,u,y,d,width,stone=false){
  const material=stone?limestone:iron
  const count=Math.round(width/(stone?.31:.194))
  const thick=stone?.234:.058
  for(const yy of [.069,.894])f.box(u,y+yy,d,width+.108,stone?.14:.053,thick,material)
  for(let j=0;j<count;j++){
    const a=u+width*((j+.5)/count-.5)
    if(stone){
      f.column(a,y+.33,d,.089,.061,.39,0xc8b087,6)
      f.column(a,y+.644,d,.042,.106,.35,limestone,6)
    } else {
      f.box(a,y+.481,d,.029,.813,.037,iron)
      if(!(j%3))f.box(a,y+.469,d,.071,.131,.066,0x59482f)
    }
  }
  if(!stone)for(const s of signs) {
    f.box(u+s*width/2,y+.894,d*.5,.055,.057,d,iron)
    for(let j=1;j<4;j++)f.box(u+s*width/2,y+.485,d*j/4,.028,.808,.033,iron)
  }
}

function limestoneBracket(f,paint,u,y,d,wide){
  // A carved face on a curved cantilever. It remains a solid support when
  // seen up the narrow side road.
  const q=[[.06,0],[d,0],[d,-.143],[d*.875,-.257],[d*.67,-.318],[d*.43,-.427],[d*.29,-.652],[.06,-.716]]
  const g=new T.ExtrudeGeometry(new T.Shape(q.map(([z,y])=>new T.Vector2(-z,y))),{depth:wide,bevelEnabled:false})
  g.rotateY(Math.PI*.5)
  f.solid(u-wide*.5,y,0,g,limestone)
  paint(P,details.palace.bracket,u,y-.231,d+.008,wide,.235,{sx:2,sy:1,gain:.92})
}

function fan(f,paint,u,y,d,width,long){
  const a=width*.5,b=width*.451
  const outline=Array.from({length:21},(_,i)=>new T.Vector2(a*Math.cos(i*Math.PI/20),b*Math.sin(i*Math.PI/20)))
  const cap=new T.ExtrudeGeometry(new T.Shape(outline),{depth:d-.18,bevelEnabled:false})
  f.solid(u,y,.152,cap,green)
  const sample=long?[242,352,292,352,292,375,242,375]:[114,239,155,239,155,263,114,263]
  paint('pf-front',sample,u,y,d-.018,width,b,{
    sx:16,sy:3,outer:s=>Math.sqrt(Math.max(.0001,1-(2*s-1)**2)),gain:[1.47,1.88,1.59]
  })
  arch(f,u,y,d-.024,a-.047,b-.047,.055,0x254e40,20)
}

function balcony(f,paint,u,y,width,style,index=0){
  const palace=style==='long'||style==='short'||style==='flank'
  const west=style==='west',open=style==='open',long=style==='long'
  const face=palace?details.palace:details.arcade
  const front=palace?(long?face.long:style==='flank'?(index%2?face.sideBay2:face.sideBay):index%2?face.second:face.narrow)
    :west?(index%2?face.westAlt:face.westFront)
    :open?(index%2?face.openAlt:face.openLight):(index%2?face.topAlt:face.topLight)
  const side=palace?(long?face.largeCheek:style==='flank'?face.sideEnd:face.cheek):face.cheek
  const depth=long?1.113:palace?.982:.921, h=long?2.846:palace?2.801:3.007
  const m=palace?green:fir, pieces=long?8:4
  const gain=palace?(style==='flank'?[1.54,1.72,1.88]:[1.03,1.062,1.067]):west?[1.094,1.037,1.023]:[1.65,1.99,1.82]
  // Body, shuttered cheeks and overhanging timber hood.
  f.box(u,y+h/2,depth/2-.019,width,h,depth+.019,m)
  if(long) {
    const front=index===1?[437,454,683,521,688,620,430,573]:[616,377,769,377,769,438,616,438]
    paint(index===1?'pf-stone':'pf-front',front,u,y,depth+.004,width,h,
      {sx:pieces*2,sy:7,gain:index===1?[1.5,1.38,1.32]:[1.74,1.82,1.64]})
  } else if(style==='short'&&index===0) {
    paint('pf-stone',[286,276,431,302,416,390,263,365],u,y,depth+.004,width,h,{sx:8,sy:6,gain:[1.6,1.42,1.43]})
  } else paint(west?G:palace?P:A,front,u,y,depth+.004,width,h,{sx:pieces,sy:5,gain})
  for(const s of signs){
    const x=u+s*width/2
    paint(palace?P:A,side,x+s*.009,y,depth*.5,depth,h,{
      side:s,sx:1,sy:4,gain:palace?[1.33,1.42,1.39]:[2.9,3.15,2.72],mirror:s<0
    })
    f.box(x,y+h*.5,depth-.009,.076,h,.093,m)
    f.box(x,y+h*.5,.154,.068,h,.107,m)
  }
  const panels=palace?.283:.298
  for(const [offset,t] of [[.021,.078],[panels,.068],[.828,.042],[.991,.095]]){
    f.box(u,y+h*offset,depth+.027,width+.033,t,.065,m)
  }
  for(let i=1;i<pieces;i++)f.box(u+width*(i/pieces-.5),y+h*.499,depth+.029,.045,h-.087,.054,m)
  f.box(u,y+h+.076,depth*.51,width+.227,.132,depth+.193,m)
  f.box(u,y+h+.173,depth*.511,width+.325,.074,depth+.268,0x29483c)
  f.box(u,y-.119,depth*.476,width+.214,.222,depth+.247,limestone)
  paint(palace?P:A,palace?face.sill:face.floor,u,y-.212,depth*.976+.127,width+.193,.209,{sx:6,sy:1,gain:palace?1:2.39})
  for(const s of signs){
    if(palace)limestoneBracket(f,paint,u+s*width*.368,y-.223,depth*.925,.293)
    else f.box(u+s*width*.387,y-.377,.371,.276,.388,.796,limestone,0,-.479)
  }
  if(long)for(const s of signs)limestoneBracket(f,paint,u+s*width*.117,y-.223,depth*.899,.26)
  if(style==='short'||long)fan(f,paint,u,y+h+.175,depth,long?2.185:1.953,long)
  // The lower row in the arcade photo includes bottom-hinged projecting
  // lights. Keeping them separate preserves their shadow on the apron.
  if(open)for(let j=0;j<4;j++){
    if((index+j)%5===0)continue
    const middle=u+width*((j+.5)/4-.5), ww=width*.226
    f.box(middle,y+h*.603,depth+.243,ww,.865,.048,'glass',0,-.527)
    for(const s of signs)f.box(middle+s*ww*.48,y+h*.603,depth+.23,.045,.904,.053,m,0,-.527)
    f.box(middle,y+h*.603-.367,depth+.453,ww+.051,.055,.059,m)
  }
}

function photoCourse(f,paint,y,width,count,front=true){
  const q=front?details.palace.frieze:details.palace.friezeBack
  f.box(width/2,y-.157,.103,width+.325,.407,.469,honey)
  f.box(width/2,y+.064,.19,width+.508,.139,.711,limestone)
  f.box(width/2,y-.368,.127,width+.226,.088,.423,limestone)
  const step=width/count
  for(let j=0;j<count;j++){
    const mid=(j+.5)*step
    paint(P,q,mid,y-.352,.343,step+.003,.366,{gain:front?1.04:1.45,sy:2,sx:4})
    for(let i=0;i<6;i++){
      const x=mid+step*((i+.5)/6-.5)
      f.box(x,y-.171,.395,.154,.186,.159,limestone)
    }
  }
}

function palaceParapet(f,paint,y,n,front){
  photoCourse(f,paint,y,f.L,n*2,front)
  const axes=front?palaceLayout(f.L).piers:Array.from({length:n+1},(_,i)=>Math.min(f.L-.276,Math.max(.276,i*f.L/n)))
  for(let i=0;i<=n;i++){
    const x=axes[i]
    f.box(x,y+.506,.098,.56,1.021,.537,honey)
    f.box(x,y+1.034,.139,.801,.157,.726,limestone)
    if(front||i%3===0)for(const offset of (i===0||i===n?[-.17,.17]:[0])){
      f.column(x+offset,y+1.271,.123,.087,.124,.363,limestone,7)
      f.ball(x+offset,y+1.462,.123,.135,.173,.133,limestone,6)
    }
    if(i<n)guard(f,(x+axes[i+1])*.5,y+.095,.101,axes[i+1]-x-.539,true)
  }
}

function lancets(f,paint,u,y,width,h,idx,attic=false){
  const q=attic?details.palace.attic:idx%2?details.palace.twinHigh:details.palace.twin
  const spring=attic?.776:.617
  // Limestone archivolts surround dark reveals. Relief comes forward along
  // the outer edges, impost and central mullion, keeping the panes set back.
  f.box(u,y+h*.487,.066,width*.98,h*.968,.147,honey)
  paint(P,q,u,y,.155,width,h,{sx:14,sy:12,gain:attic?1.04:.98,relief:(s,t)=>{
    const mid=Math.min(Math.abs(s-.289),Math.abs(s-.711))/.159
    const distance=Math.hypot(mid,Math.max(0,t-spring)/.148)
    return .075*Math.min(1,Math.max(0,(distance-.794)*3.21))+.03*Math.max(0,(t-.912)*11)
  }})
  for(const s of signs){
    const a=u+s*width*.212
    f.box(u+s*width*.435,y+h*spring*.5,.212,.083,h*spring,.104,limestone)
    arch(f,a,y+h*spring,.197,width*.159,h*.143,.077,limestone,11)
    for(const x of [u+s*width*.408,u+s*width*.023]){
      f.box(x,y+h*spring,.229,.155,.137,.163,limestone)
    }
  }
  f.column(u,y+h*spring*.5,.221,.068,.082,h*spring,limestone,8)
  f.box(u,y-.04,.198,width+.36,.139,.371,limestone)
  if(attic)f.box(u,y+h+.054,.188,width+.486,.156,.448,limestone)
  else {
    arch(f,u,y+h*.607,.193,width*.445,h*.348,.105,limestone)
    const rim=new T.TorusGeometry(.185,.042,5,16)
    f.solid(u,y+h*.811,.263,rim,limestone)
  }
}

function ironBalcony(f,paint,u,y,width){
  f.box(u,y-.116,.468,width+.153,.215,1.233,limestone)
  paint(P,details.palace.sill,u,y-.212,1.093,width+.148,.19,{sx:5,sy:1})
  for(const s of signs)limestoneBracket(f,paint,u+s*width*.344,y-.216,.992,.25)
  guard(f,u,y+.013,1.021,width,false)
  for(let j=0;j<5;j++){
    const x=u+width*((j+.5)/5-.5)
    const ring=new T.TorusGeometry(.137,.013,4,12)
    ring.scale(1,1.465,1)
    f.solid(x,y+.486,1.045,ring,iron)
  }
}

function palacePier(f,paint,x,low,high,wide){
  const h=high-low
  f.box(x,low+h*.5,.092,wide,h,.263,limestone)
  paint(P,details.palace.pilaster,x,low,.229,wide,h-.488,{sx:3,sy:4,gain:.956})
  for(const s of signs)f.box(x+s*wide*.424,low+h*.49,.244,.071,h*.966,.076,limestone)
  f.box(x,high-.643,.171,wide+.127,.501,.381,honey)
  paint(P,details.palace.capital,x,high-.891,.37,wide+.135,.503,{
    sx:6,sy:3,gain:1.01,relief:(s,t)=>.048*(1-Math.cos(4*Math.PI*s))*t
  })
  f.box(x,high-.395,.236,wide+.244,.089,.46,limestone)
}

export function ferreriaUpper(w,f,top){
  const paint=sheet(w,f), {L,grade}=f, base=grade(L/2)
  const courses=[base+5.566,base+10.64,base+15.322,top-.49]
  const step=L/6, {centres,piers}=palaceLayout(L)
  photoCourse(f,paint,courses[1],L,12)
  photoCourse(f,paint,courses[2],L,12)
  palaceParapet(f,paint,courses[3],6,true)
  for(let i=0;i<=6;i++){
    const u=piers[i]
    for(let j=0;j<3;j++)palacePier(f,paint,u,courses[j]+.148,courses[j+1],j===2?.537:.683)
    if(i===6)continue
    const x=centres[i], main=i===1||i===4
    for(let j=0;j<2;j++){
      const h=courses[j]+.279
      // Clean ashlar from the return sits between the projecting bays. These
      // narrow strips preserve the courses without duplicating any windows.
      for(const s of signs)paint(P,details.palace.limestone,x+s*step*.366,courses[j]+.121,.024,
        step*.118,courses[j+1]-courses[j]-.491,{sx:1,sy:4,gain:[1.63,1.69,1.73],mirror:s<0})
      if(main===(j===0)){
        balcony(f,paint,x,h,main?step*1.101:step*.613,main?'long':'short',i)
      } else {
        lancets(f,paint,x,h+.078,2.978,3.509,i+j)
        ironBalcony(f,paint,x,h,main?4.719:4.34)
      }
    }
    const low=courses[2]+.18
    if(main){
      const span=4.689
      const outline=s=>.137+.863*Math.sqrt(Math.max(0,1-(s*2-1)**2))
      const left=i===1?220:622
      paint('pf-front',[left,146,left+113,146,left+113,198,left,198],x,low,.208,span,2.27,{
        sx:16,sy:7,outer:outline,relief:(s,t)=>.076*(1-Math.abs(s*2-1))+.041*t
      })
      arch(f,x,low+.217,.294,span*.473,2.031,.134,limestone,20)
      arch(f,x,low+.214,.318,span*.426,1.789,.068,honey,20)
      for(const sign of signs){
        f.box(x+sign*span*.458,low+.173,.268,.473,.356,.506,limestone)
        f.ball(x+sign*span*.414,low+.515,.288,.194,.322,.18,limestone,7)
      }
      f.ball(x,low+2.323,.306,.171,.208,.119,limestone,7)
    }else lancets(f,paint,x,low+.108,2.732,2.607,i,true)
  }
}

function sideWindow(f,paint,u,y,style,narrow=false){
  const q=style==='sash'?details.palace.sash:style==='open'?details.palace.shutters:details.palace.shut
  const width=narrow?1.621:1.914,h=narrow?2.329:2.736
  const upper=style==='closed'
  f.box(u,y+h*.5,.047,width,h,.103,honey)
  paint(P,q,u,y,.106,width,h,{sx:4,sy:5,gain:style==='sash'?1.48:1.37})
  f.box(u,y-.038,.105,width+.282,.147,.386,limestone)
  if(upper)arch(f,u,y+h*.754,.119,width*.469,.579,.091,limestone,10)
  for(const sign of signs){
    f.box(u+sign*(width/2+.037),y+h*.5,.111,.105,h+.069,.164,limestone)
    if(style==='open') {
      const x=u+sign*width*.559
      f.box(x,y+h*.507,.208,.29,h*.879,.132,green)
      for(let j=0;j<3;j++)f.box(x,y+h*(j*.374+.125),.281,.289,.052,.051,fir)
    }
  }
}

// Windows and the limestone balustrade at either end of the City Gate block.
function endWindow(f,paint,u,y,upper,west=false){
  const a=details.arcade
  const width=west?1.641:1.842,h=1.928
  f.box(u,y+h/2,.074,width+.361,h+.328,.198,limestone)
  paint(west?G:A,west?a.westBay:a.bay,u,y,.182,width,h,{
    gain:west?1.14:[2.14,2.73,3.24],sx:3,sy:3
  })
  f.box(u,y+.951,.214,.057,1.933,.06,fir)
  f.box(u,y-.107,.163,width+.469,.132,.453,limestone)
  if(!upper)return
  f.box(u,y-.199,.471,2.946,.287,1.226,limestone)
  paint(A,a.console,u,y-.324,1.091,2.941,.257,{gain:[2.04,2.63,3.88],sy:1})
  guard(f,u,y-.016,.947,2.713,true)
  for(const s of signs){
    f.box(u+s*1.339,y+.402,.521,.163,.876,.964,honey)
    f.box(u+s*.871,y-.49,.361,.297,.423,.766,limestone,0,-.476)
  }
}

function arcadeCornice(f,paint,top,west=false){
  const a=details.arcade,L=f.L,n=Math.round(L/9)
  for(const [h,ht,depth] of [[-.486,.122,.382],[-.238,.387,.558],[.022,.165,.749],[.174,.089,.854],[.594,.897,.489],[1.083,.165,.609]]){
    f.box(L/2,top+h,.087,L+.311,ht,depth,limestone)
  }
  for(let i=0;i<n;i++){
    const mid=L*(i+.5)/n
    paint(west?G:A,west?a.westCornice:a.cornice,mid,top+.252,.34,L/n+.002,.781,{
      gain:west?1.2:[2.475,3.172,4.409],sx:6,sy:2
    })
  }
}

function arcadeWall(f,paint,u,base,top,width,west){
  const a=details.arcade
  // The close masonry is restricted to clean patches between openings. No
  // darker, displaced image of a gallery remains behind its physical mesh.
  if(west){
    for(let j=0;j<3;j++)for(let k=0;k<4;k++){
      paint(G,a.westAshlar,u+(j-1)*width/3,base+(top-base)*k/4,.024,width/3+.004,(top-base)/4+.004,{
        sx:1,sy:1,mirror:!!(j%2),gain:[.845,.877,.912]
      })
    }
  }else{
    for(let k=0;k<2;k++)paint(A,a.ashlar,u+width*(k-.5)*.5,base,.026,width*.5+.003,top-base,{
      gain:[3.4,5.036,8.275],sx:2,sy:5,mirror:k===1
    })
  }
}

function centralLoggia(f,paint,u,y){
  const a=details.arcade
  for(let j=0;j<2;j++){
    const low=y+4.169*j
    const width=j===0?2.971:1.69, h=j===0?3.889:2.188
    paint(A,a.niche,u,low,.191,width,h,{
      gain:[2.33,3.05,4.128],sx:8,sy:5,outer:s=>.657+.343*Math.sqrt(Math.max(0,1-(s*2-1)**2))
    })
    arch(f,u,low+h*.636,.183,width*.457,h*.338,.193,limestone)
    for(const s of signs)f.box(u+s*width*.488,low+h*.315,.191,.184,h*.65,.432,limestone)
    f.box(u,low-.125,.354,width+.485,.217,1.191,limestone)
    guard(f,u,low+.009,.875,width+.336,true)
  }
}

export function arcadeUpper(w,f,top,deck){
  const paint=sheet(w,f), step=f.L/9
  arcadeCornice(f,paint,top)
  const y=deck+1.566
  for(let i=0;i<9;i++){
    const u=step*(i+.5)
    arcadeWall(f,paint,u,deck,top-.503,step,false)
    if(i===4)centralLoggia(f,paint,u,y)
    else if(!i||i===8){
      for(const side of signs){
        const x=u+side*(step*.5-.354)
        f.box(x,(deck+top)/2,.133,.643,top-deck,.374,honey)
        paint(A,details.arcade.pier,x,deck,.326,.632,top-deck-.548,{gain:[2.819,4.232,6.112],sx:1,sy:3})
      }
      endWindow(f,paint,u,y+.285,false)
      endWindow(f,paint,u,y+4.168,true)
    }else {
      balcony(f,paint,u,y,4.392,i===2||i===5||i===7?'open':'arcade',i)
      balcony(f,paint,u,y+4.177,4.392,'arcade',i+1)
    }
  }
}

// Return faces use the local edge direction to identify the corner which
// actually meets Republic Street. Levels line up with the main frontage.
export function republicReturn(w,f,top,palace){
  const west=f.tz>0, paint=sheet(w,f),L=f.L
  if(palace){
    const y=f.grade(west?L:0), n=west?Math.max(3,Math.round(L/4.28)):southBays.length,step=L/n
    const start=top-13.984, courses=[start,start+5.074,start+9.756,top-.49]
    for(let j=1;j<3;j++)photoCourse(f,paint,courses[j],L,n,false)
    palaceParapet(f,paint,courses[3],n,false)
    f.box(L/2,start,.124,L+.174,.227,.479,limestone)
    for(let i=0;i<n;i++){
      const u=west?L-step*(i+.5):southBays[i]
      for(let j=0;j<2;j++){
        const sill=courses[j]+.268
        if(!west&&j===0&&i>=6){
          // Vincentz's view back from the corner shows open iron balconies
          // above the bistro and No. 11, with a pale shutter above No. 10.
          sideWindow(f,paint,u,sill+.188,i===8?'sash':i===6?'closed':'open')
          if(i!==8)ironBalcony(f,paint,u,sill+.097,i===9?3.803:2.831)
          if(i===9){
            limestoneBracket(f,paint,u,sill-.119,.996,.273)
            for(const side of signs)paint('shop-south7',[506,61.5,542.5,68.25,535.5,162,505,129],u+side*1.307,
              sill-.741,.998,.237,.614,{sx:3,sy:5,mirror:side<0,gain:1.083})
          }
        }else if((i%5===1&&j===1)||((i%5===0||i%5===2||(i===4&&!west))&&j===0)){
          balcony(f,paint,u,sill,Math.min(step*.849,3.673),'flank',i+j)
        } else {
          sideWindow(f,paint,u,sill+.35,(i+2*j)%3===0?'open':'closed')
          if(i%4===1&&!j)ironBalcony(f,paint,u,sill+.114,step*.683)
        }
      }
      if(i===0||i===n-1){
        const h=courses[2]+.282
        paint(P,details.palace.surround,u,h,.104,2.968,2.654,{gain:1.52})
        f.box(u,h-.082,.141,3.192,.161,.428,limestone)
        f.box(u,h+2.726,.138,3.224,.189,.426,limestone)
      }else sideWindow(f,paint,u,courses[2]+.323,i%3===1?'open':'sash',true)
    }
    for(const edge of [.35,L-.35])palacePier(f,paint,edge,Math.max(start+.114,y+5.1),courses[2]-.204,.658)
    return
  }
  const n=Math.max(3,Math.round(L/(west?5.323:4.883))), step=L/n
  const base=top-11.28, low=base+1.56
  arcadeCornice(f,paint,top,west)
  for(let i=0;i<n;i++){
    const u=west?L-step*(i+.5):step*(i+.5)
    arcadeWall(f,paint,u,base,top-.53,step,west)
    for(let j=0;j<2;j++){
      const y=low+j*4.177
      if(west&&i%4!==0)balcony(f,paint,u,y,Math.min(step*.826,4.327),'west',i+j)
      else endWindow(f,paint,u,y+.157,j===1||(!west&&i%3===1),west)
    }
    if(i%4===0)for(const side of signs) {
      const x=u+side*(step*.5-.237)
      f.box(x,(base+top)*.5,.092,.443,top-base,.302,limestone)
    }
  }
  f.box(L/2,base+.272,.121,L+.199,.397,.536,limestone)
}
