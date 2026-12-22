import * as T from 'three'
import {surface} from './storefront.js'

// One long, nearly blind elevation across two plots. Keep the openings
// horizontal as the road climbs 4.7 m from Strait to Republic Street.
const pale='light',stone='stone',aged='dark',iron=0x272b29,oak=0x513e2c
const signs=[-1,1],pi=Math.PI
const image=p=>['sk-corner',764,1080,p]
const hash=i=>((Math.imul(i*51+17141,2654435761)^(i*13463))>>>0)/4294967296

function wire(f,pts,r=.012,paint=iron,n=pts.length*2){
  const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(path,n,r,5,false),paint)
}

// A single small lettering sheet. The board's courtyard, foliage and row of
// flags are new drawings. The Tiny Malta reference remains outside the game.
function lettering(w){
  if(w.mats.museumSigns)return w.mats.museumSigns
  const c=document.createElement('canvas')
  c.width=c.height=1024
  const g=c.getContext('2d')
  function fill(color,x,y,b,h){g.fillStyle=color;g.fillRect(x,y,b,h)}
  function line(msg,x,y,width,font,colour='#f6f2d8'){
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=colour;g.font=font;g.fillText(msg,x,y,width)
  }
  fill('#101621',0,0,1024,1024)
  g.letterSpacing='8px'
  line('MYSTERIUM',516,109,934,'900 132px Arial','#c8bda6')
  g.letterSpacing='17px'
  line('FIDEI',521,267,601,'900 138px Arial','#c8bda6')
  g.letterSpacing='0px'
  function artwork(x,y,s){
    g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.rect(0,0,432,606);g.clip()
    fill('#5697c3',0,0,432,606);fill('#c4af81',0,112,432,494)
    for(const k of signs){
      g.save();g.translate(k<0?0:432,0);g.transform(-k,-.48,0,1,0,0)
      fill('#ad9875',-4,96,175,360)
      for(let i=0;i<5;i++){
        fill('#534d43',7+i*35,123,19,32);fill('#655744',7+i*35,193,19,39)
        fill('#4b473b',6+i*35,275,21,62);fill('#e8cda5',3+i*35,118,27,5)
      }
      for(const v of [90,170,251,354])fill('#e0d0ac',0,v,175,7)
      g.restore()
    }
    for(let i=0;i<235;i++){
      const x=hash(i*347)*446,y=245+hash(i*524)*340+Math.abs(x-215)*.47
      fill(['#336451','#233f2f','#324631','#457553','#1f3832'][i%5],x-15,y-19,29,22)
    }
    fill('rgba(15,22,31,.39)',0,0,432,606)
    g.shadowColor='#100f0d';g.shadowBlur=6
    ;['St. Catherine’s','Monastery and','Secret Garden'].forEach((v,i)=>line(v,216,87+i*42,358,'italic bold 39px Georgia'))
    ;['AFTER MORE THAN','400 YEARS','IT’S YOUR TIME','TO DISCOVER IT'].forEach((v,i)=>line(v,216,248+i*36,376,'bold 30px Georgia'))
    g.shadowBlur=0
    fill('#e9e4d6',182,420,68,70)
    for(let j=0;j<15;j++)for(let i=0;i<15;i++)if(hash(220*j+i*37)>.43)fill('#20313b',186+i*4,425+j*4,4,4)
    fill('#151d2a',0,521,432,85)
    const colours=['#c43635','#ede7d5','#316a51','#b52333','#c43c30','#1c466e','#d6d1b4','#a42331']
    for(const [i,col] of colours.entries()){
      fill(col,12+i*52,536,43,29)
      fill(i%3?'#eee5c6':'#f9ece1',12+i*52,536,i%3?14:43,i%3?29:8)
      if(i%2)fill(i===3?'#ffcd62':'#21436e',41+i*52,536,14,29)
    }
    line('MYSTERIUM  FIDEI',216,588,400,'bold 19px Georgia')
    g.restore()
  }
  artwork(5,400,1)
  fill('#e4e1d5',460,412,244,401);fill('#35485b',472,424,220,377);fill('#f2f0e4',480,432,204,361)
  line('P',582,489,184,'bold 91px Arial','#385575')
  ;['PARKING','STRICTLY','WITHIN','THE LINES'].forEach((t,i)=>line(t,582,566+i*53,185,'bold 38px Arial','#162733'))
  fill('#eeeae0',725,410,290,196)
  line('TRIQ',870,467,244,'bold 33px Georgia','#342f29');line('SAN KRISTOFRU',870,527,262,'bold 36px Georgia','#292421')
  fill('#f5f1dc',732,645,268,152)
  line('TRIQ ID-DEJQA',866,720,242,'bold 35px Georgia','#2b2720')
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return w.mats.museumSigns=new T.MeshStandardMaterial({name:'Mysterium Fidei lettering',map,roughness:.83,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.16})
}
function plate(b,h,x,y,width,height){
  const geo=new T.PlaneGeometry(b,h),uv=geo.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(x+width*uv.getX(i))/1024,1-(y+height*(1-uv.getY(i)))/1024)
  return geo
}

// The two sides of the high perpendicular blade need separate lettering.
function blade(w,f,u,base){
  const y=base+4.16
  f.box(u,y,.091,.035,1.02,.041,iron)
  for(const h of [-.365,0,.385])f.box(u,y+h,.056,.093,.052,.122,iron)
  f.box(u,y+.01,.69,.048,.449,1.167,0x131921)
  for(const s of signs)f.solid(u+s*.025,y+.01,.69,plate(1.154,.435,4,6,1016,369).rotateY(s*pi/2),lettering(w))
  f.box(u,y-.328,.645,.029,.02,1.05,iron)
  f.box(u,y+.474,.68,.036,.361,.034,iron)
  f.box(u,y+.566,.68,.034,.034,.195,iron)
  for(const [h,d] of [[.655,.68],[.565,.585],[.565,.775]])f.ball(u,y+h,d,.024,.024,.024,iron,6)
  const curl=(d,h,r,sgn=1,start=0)=>{
    const pts=[]
    for(let i=0;i<=16;i++){
      const a=start+i*.462,q=r*(1-i*.052)
      pts.push([u,y+h+q*Math.sin(a),d+sgn*q*Math.cos(a)])
    }
    wire(f,pts,.009,iron,16)
  }
  // The lower brace comes up from the far side of the jamb. Separate
  // scrolled straps straddle the cross rather than touching its bar.
  wire(f,[[u,y-.375,.081],[u,y-.519,.271],[u,y-.483,.478],[u,y-.333,.645],[u,y-.352,1.08],[u,y-.26,1.211]],.014)
  for(const s of signs){
    wire(f,[[u,y+.254,.672],[u,y+.369,.68+s*.102],[u,y+.382,.68+s*.238],[u,y+.246,.68+s*.477]],.012)
    curl(.68+s*.437,.314,.065,s,-1.6)
    curl(.68+s*.207,.28,.061,s)
  }
  for(const [d,h,r] of [[.251,-.423,.08],[.388,-.387,.05],[.78,-.408,.079],[1.083,-.286,.068],[.55,-.367,.043]])curl(d,h,r)
  wire(f,[[u,y-.598,.34],[u,y-.412,.51],[u,y-.327,.729],[u,y-.414,.782],[u,y-.337,.873]],.013)
}

function visitorBoard(w,f,u,d){
  // The board faces the descending and ascending paths. Rotate the stand,
  // both sloping boards and the collision footprint together.
  const ang=-1.17,g=w.ground(...f.at(u,d))+.028
  function place(geometry,x,y,z,m,angle=0,pitch=0){
    geometry.rotateX(pitch).rotateY(angle).translate(x,y,z).rotateY(ang)
    f.solid(u,g,d,geometry,m)
  }
  for(const s of signs){
    for(const q of signs)place(new T.BoxGeometry(.026,1.127,.029),q*.326,.547,s*.122,0xa8adb0,0,-s*.19)
    place(new T.BoxGeometry(.668,.931,.032),0,.622,s*.125,0xccccbd,0,-s*.19)
    place(plate(.613,.872,8,404,426,598),0,.627,s*.144,lettering(w),s===1?0:pi,-.19)
    place(new T.BoxGeometry(.021,.023,.287),s*.327,.392,0,iron)
  }
  place(new T.BoxGeometry(.711,.027,.051),0,1.109,0,iron)
  w.block(...f.at(u,d),.67,.44,f.yaw+ang)
}

// Twig silhouettes and a second, living shrub stand on either side of
// the door. Tapered clay pots are also used for the two small indoor plants.
function plant(w,f,u,y,d,s,leafy,indoors=false){
  f.column(u,y+.179*s,d,.208*s,.161*s,.358*s,indoors?0x8e583e:0x202321,12)
  f.column(u,y+.343*s,d,.221*s,.22*s,.045*s,indoors?0xac7050:0x191a19,12)
  f.column(u,y+.37*s,d,.201*s,.201*s,.012*s,0x34261d,12)
  const p=(x,q,z)=>[u+x*s,y+q*s,d+z*s],wood=leafy?0x523a24:0x534638
  for(let j=0;j<6;j++){
    const a=j*2.4,b=Math.cos(a),c=Math.sin(a),h=1.22+hash(j*53)*.61
    wire(f,[p(0,.33,0),p(b*.051,.76,c*.03),p(.14*b,h*.78,.116*c),p(.26*b,h,.173*c)],.011*s,wood,5)
    for(let k=0;k<3;k++){
      const r=.185+k*.055,t=1.05+.11*k+.081*b
      wire(f,[p(.087*b,t-.27,.068*c),p(r*b,t-.06,r*c*.68),p((r+.055)*b,t+.045,(r+.076)*c*.68)],.004*s,wood,4)
    }
  }
  if(leafy){
    const colors=[0x254927,0x455e26,0x1b341c,0x5a732f]
    for(let i=0;i<4;i++){
      const values=[],idx=[]
      for(let j=0;j<47;j++){
        const a=j*2.39+i*1.327,t=hash(j*17+i*123),r=.09+.22*Math.sin(t*pi)
        const x=Math.cos(a)*r,z=Math.sin(a)*r*.67,h=.997+t*.861,q=j*5
        const points=[[x*.715,h+.029,z*.713],[x-.042*Math.sin(a),h+.03,z+.043*Math.cos(a)],[x*1.39,h-.024,z*1.38],[x+.033*Math.sin(a),h+.03,z-.03*Math.cos(a)],[x,h+.061,z]]
        for(const point of points)values.push(...point)
        idx.push(q,q+1,q+4,q+1,q+2,q+4,q+2,q+3,q+4,q+3,q,q+4)
      }
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(values,3));geo.setIndex(idx);geo.scale(s,s,s)
      f.solid(u,y,d,geo,colors[i])
    }
  }
  if(!indoors)w.block(...f.at(u,d),.42*s,.42*s,f.yaw)
}

// The external arch is an applied, shallow band of voussoirs. The actual
// dark timber opening under it is square-headed.
function wedge(f,u,y,d,rx,ry,t,b,n,mat){
  for(let i=0;i<n;i++){
    const lo=i*pi/n+.004,hi=(i+1)*pi/n-.004
    const shape=new T.Shape()
    for(const [r,a] of [[0,lo],[t,lo],[t,(lo+hi)/2],[t,hi],[0,hi],[0,(lo+hi)/2]]){
      const x=(rx+r)*Math.cos(a),v=(ry+r)*Math.sin(a)
      if(a===lo&&!r)shape.moveTo(x,v)
      else shape.lineTo(x,v)
    }
    shape.closePath()
    const geo=new T.ExtrudeGeometry(shape,{steps:1,bevelEnabled:false,depth:b+(i%3)*.003})
    f.solid(u,y,d,geo,mat[i%mat.length])
  }
}

function vestibule(w,f,u,y){
  // The shell is cut to 1.32 x 2.65 x 2.50. A sequence of shrinking ribs
  // gives a sightline into the cloister without moving the walking limit.
  f.box(u,y+.056,-1.21,1.329,.154,2.54,'paving')
  f.box(u,y+1.367,-2.48,1.326,2.58,.03,0x201b15)
  f.box(u,y+2.612,-1.23,1.322,.052,2.46,0x71583c)
  for(const s of signs){
    f.box(u+s*.646,y+1.371,-1.209,.039,2.537,2.431,stone)
    f.box(u+s*.615,y+.235,-1.386,.079,.223,2.135,aged)
    f.box(u+s*.607,y+1.32,-1.31,.049,.535,.37,oak)
    f.box(u+s*.576,y+1.32,-1.31,.021,.461,.328,0xd5bc8b)
    for(let i=0;i<6;i++)f.box(u+s*.561,y+1.457-.041*i,-1.303,.009,.008,.222,0x776445)
    // A small brass pull on the folded, open leaf.
    f.box(u+s*.587,y+1.359,-.47,.045,2.44,.894,0x192b24)
    for(const h of [.46,1.202,2.025])f.box(u+s*.561,y+h,-.492,.014,h===.46?.429:.687,.698,0x2c4035)
    f.ball(u+s*.51,y+1.11,-.814,.03,.036,.04,0xb98b4f)
    plant(w,f,u+s*.335,y+.13,-1.905+.21*s,.357,true,true)
  }
  for(const [i,z] of [-.18,-1.04,-1.85,-2.45].entries()){
    const r=.536-i*.057,spring=y+1.944-i*.076
    wedge(f,u,spring,z,r,r*.913,.112,.112,9,[stone,pale,stone])
    for(const s of signs){
      f.box(u+s*(r+.057),(y+spring)/2,z+.053,.114,spring-y,.111,stone)
      f.box(u+s*(r+.052),spring-.025,z+.047,.174,.106,.171,pale)
    }
  }
  f.box(u,y+1.039,-2.439,.632,1.84,.031,0x614c36)
  f.box(u,y+.927,-2.412,.431,1.537,.019,0x29231a)
  f.column(u,y+2.429,-1.13,.008,.008,.296,iron)
  const bulb=w.mats.museumGlow??=new T.MeshBasicMaterial({color:0xffce7e,name:'Convent lantern'})
  f.ball(u,y+2.148,-1.13,.081,.131,.081,bulb)
  for(let j=0;j<6;j++){
    const a=j*pi/3,p=[.117*Math.cos(a),.117*Math.sin(a)]
    wire(f,[[u,y+2.332,-1.13],[u+p[0],y+2.207,-1.13+p[1]],[u+p[0]*.8,y+2.064,-1.13+p[1]*.8],[u,y+1.974,-1.13]],.008,iron,7)
  }
  for(const h of [2.06,2.203])f.column(u,y+h,-1.13,.112,.106,.018,iron,8)
}
function entrance(w,f){
  const u=5.27,y=f.grade(u),spring=y+2.603
  vestibule(w,f,u,y)
  f.box(u,y+.054,.126,1.443,.151,.386,pale)
  for(const s of signs){
    f.box(u+s*.596,y+1.32,.051,.131,2.641,.216,0x172720)
    f.box(u+s*.535,y+1.32,.11,.028,2.633,.096,0x29362e)
    f.box(u+s*.763,y+1.319,.068,.198,2.673,.158,stone)
    for(let i=0;i<8;i++)f.box(u+s*1.027,spring-(i+.5)*.34,.184,.339,.334,.224,i%3===0?pale:stone)
  }
  f.box(u,y+2.587,.045,1.32,.127,.235,0x152824)
  f.box(u,y+2.536,.142,1.162,.038,.049,0x263931)
  f.box(u,y+3.104,.072,1.734,.903,.179,stone)
  wedge(f,u,spring,.139,.863,.651,.334,.156,13,[stone,stone,stone,pale,stone])
  // Record the battered surrounds at the scale of single old stone blocks.
  for(let j=0;j<8;j++){
    const v=spring-(j+.5)*.34
    for(const s of signs){
      const p=hash(j*31+(s+1)*213)
      f.box(u+s*1.026,v,.302,.329,.329,.014,j%3===1?pale:stone)
      f.box(u+s*(.944+.162*p),v-.149,.312,.068+.069*p,.031,.009,0x937954)
    }
  }
  // Short spotlight at the upper-left impost.
  f.solid(u-1.051,y+3.342,.22,new T.CylinderGeometry(.071,.069,.081,12).rotateX(pi/2),0xaaa69c)
  f.solid(u-.993,y+3.294,.29,new T.CylinderGeometry(.039,.055,.197,10).rotateZ(.773).rotateX(-.47),0xcacbc4)
  f.ball(u-.936,y+3.23,.334,.047,.032,.033,0x33312e)
  for(const [v,b,h] of [[2.01,.127,.198],[1.654,.231,.427]]){
    f.box(u-.747,y+v,.173,b+.029,h+.026,.039,0x484634)
    if(v<2)f.solid(u-.747,y+v,.194,plate(b,h,7,405,427,596),lettering(w))
    else{
      f.box(u-.747,y+v,.198,b,h,.015,0xe6dfcf)
      for(const i of [0,1,2])f.box(u-.747,y+v+.036-i*.036,.208,.068-.011*i,.012,.006,0x4b4441)
    }
  }
  blade(w,f,u,y)
  plant(w,f,u-.942,w.ground(...f.at(u-.942,.543)),.543,1,false)
  plant(w,f,u+1.265,w.ground(...f.at(u+1.265,.56)),.56,1.046,true)
  visitorBoard(w,f,u+.991,1.245)
}

// Recesses are made from separate wall courses. Keep the metal screen in
// shade behind the outer stone, with blind infill in selected openings.
function register(f,left,right,y,h,holes,depth,material=pale){
  let x=left
  function panel(a,b,mid,height,d=depth){
    if(b>a+.001&&height>.003)f.box((a+b)/2,mid,d*.49,b-a,height,d,material)
  }
  for(const [u,b,t,mode=0] of holes){
    const lo=u-b/2,hi=u+b/2,k=(h-t)/2
    panel(x,lo,y,h)
    panel(lo,hi,y-(h+t)/4,k)
    panel(lo,hi,y+(h+t)/4,k)
    f.box(u,y,.016,b,t,.039,mode===1?0xa58b67:0x4a3d2f)
    if(mode!==1){
      const cols=Math.max(3,Math.round(b/.164)),rows=Math.max(2,Math.round(t/.259))
      const metal=mode===2?0x574634:0x39362b
      for(let i=1;i<cols;i++)f.box(u+b*(i/cols-.5),y,.072,.024,t,.027,metal)
      for(let j=1;j<rows;j++)f.box(u,y+t*(j/rows-.5),.093,b,.028,.016,metal)
    }
    if(mode!==2){
      f.box(u,y-t*.5-.079,depth+.024,b+.339,.158,.172,stone)
      for(const s of signs)f.box(u+s*(b+.142)*.5,y,depth+.014,.143,t+.013,.099,pale)
      f.box(u,y+t*.5+.061,depth+.014,b+.284,.129,.108,pale)
    }
    x=hi
  }
  panel(x,right,y,h)
}
function course(f,y,h,d,m=pale,span=f.L,start=0){
  f.box(start+span/2,y,d*.48,span+.026,h,d,m)
}

function noEntry(f,u,y,d){
  f.solid(u,y,d,new T.CylinderGeometry(.248,.248,.045,24).rotateX(pi/2),0xe4e0d5)
  f.solid(u,y,d+.025,new T.CircleGeometry(.228,24),0xa62624)
  f.box(u,y,d+.028,.375,.075,.006,0xeee8dc)
}
function parking(w,f,u,offset){
  const y=f.grade(u)
  f.column(u,y+1.27,offset,.024,.028,2.61,0x747876)
  f.box(u,y+2.358,offset+.01,.337,.563,.024,0x6e716d)
  f.solid(u,y+2.358,offset+.027,plate(.321,.543,461,413,242,397),lettering(w))
  if(offset>.45)w.block(...f.at(u,offset),.077,.077,f.yaw)
}

// Keep the street's limestone bond continuous across repairs. Vary the
// patina at the foot of the wall and in the darker bay left of the arch.
// The mesh uses the stock metre-scale UVs, including its normal map.
function masonry(w,f,a,b,bottom,high,tone=0){
  if(!w.mats.conventStone){
    const m=w.mats.stone.clone()
    m.vertexColors=true
    m.name='St Catherine limestone'
    w.mats.conventStone=m
  }
  const geo=new T.PlaneGeometry(b-a,high-bottom,Math.ceil((b-a)*2.31),Math.ceil((high-bottom)*2.71))
  const p=geo.attributes.position,rgb=[]
  for(let i=0;i<p.count;i++){
    const u=p.getX(i)+(a+b)/2,v=p.getY(i)+(high+bottom)/2,h=v-f.grade(u)
    const salt=Math.min(.35,.32*Math.exp(-Math.abs(h)/.63)),grain=hash(Math.round((u+16)*1083+v*481))
    const wear=tone*Math.exp(-.068*(u-2.91)**2-.195*(v+8.84)**2)
    const value=.954-salt-wear+.049*grain+.043*Math.sin(u*2+v*1.04)*Math.cos(v*2.92)
    rgb.push(value,value*.965,value*.904)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  f.solid((a+b)/2,(bottom+high)/2,.054,geo,w.mats.conventStone)
}

// South half, rising to Panek's bracketed corner at Republic Street. In
// the photograph the top storey is completely plain on this elevation.
export function conventSide(w,f,top){
  const L=f.L,fr=top-2.41
  masonry(w,f,0,L,f.grade(0)-.165,-4.543)
  const low=[1.08,5.81,10.19,14.58,18.82,22.76]
  const upper=[1.49,5.54,9.33,12.56,16.54,19.03,22.95]
  const crown=[.99,5.73,10.19,14.73,18.94,22.98]
  register(f,0,L,-3.091,2.904,low.map((u,i)=>[u,1.06,i===1?1.07:1.28,2]),.169,stone)
  register(f,0,L,.242,3.762,upper.map((u,i)=>[u,.992,1.027,[3,5].includes(i)?1:0]),.181)
  register(f,0,L,3.535,2.824,crown.map((u,i)=>[u,1.064,.807,i===4?1:0]),.178)
  for(const [v,h,b] of [[top,.155,.457],[top-.143,.139,.308],[fr+.101,.161,.542],[fr-.053,.164,.451],[fr-.256,.244,.368],[fr-.942,.092,.27]])
    course(f,v,h,b)
  for(const u of low)f.box(u,-3.827,.17,1.394,.181,.224,pale)
  // The high blocked strip and the screens stop before the corner pilaster.
  for(const u of [4.03,11.65,17.245,21.188])f.box(u,1.433,.193,.096,6.731,.106,pale)
  const end=L-.491,base=f.grade(end)
  f.box(end,(base+fr)/2,.126,.962,fr-base+.133,.316,pale)
  for(const [v,h,b] of [[base+.238,.46,.43],[base+.533,.127,.518],[base+.693,.163,.426],[fr-1.973,.189,.392],[fr-.821,.164,.44],[fr-.647,.154,.475],[fr-.408,.173,.491],[fr-.202,.19,.598]])
    f.box(end,v,b/2,1.138,h,b,pale)
  w.block(...f.at(end,.259),1.138,.518,f.yaw)
  surface(f,image([215,303,275,285,267,385,218,396]),end,fr-1.86,.309,1.029,1.023)
  // The grilles on the last two wells sample the actual screened masonry
  // behind the ironwork. They remain recessed when seen from the side.
  for(const u of low.slice(-2))
    surface(f,image([136,684,171,677,170,747,136,751]),u,-3.731,.058,1.054,1.264)
  wire(f,[[L-1.01,base+.054,.195],[L-.981,base+3.62,.195],[L-1.132,fr-1.26,.232],[L-1.128,fr-.19,.327]],.021,0x746047,11)
  noEntry(f,L-1.281,base+3.04,.321)
  f.box(L-1.298,base+3.04,.201,.044,.054,.21,iron)
  for(const [i,u] of [4.23,11.71,19.94].entries())parking(w,f,u,i===2?.197:.262)
}

function lowerConvent(w,f,top){
  const L=f.L
  const y=f.grade(5.27)
  masonry(w,f,0,4.61,f.grade(0)-.244,-4.543,.277)
  masonry(w,f,5.93,L,f.grade(5.93)-.244,-4.543)
  masonry(w,f,4.61,5.93,y+2.65,-4.543)
  // Replacements are concentrated in the reclaimed upper courses.
  for(let j=0;j<29;j++){
    const u=1.52+hash(353*j+113)*24.63,v=-8.065+Math.floor(hash(171*j+25)*10)*.333
    if(v<f.grade(u)||Math.abs(u-5.27)<1.68)continue
    f.box(u,v,.057,.381+.31*hash(928*j+83),.318,.017,j%4===0?pale:stone)
  }
  register(f,0,L,-3.091,2.904,[3.169,4.986,8.693,13.226,17.836,22.266].map((u,i)=>[u,i<2?.876:1.041,1.254,2]),.162,stone)
  register(f,0,L,.242,3.762,[2.943,4.834,6.894,10.637,11.962,16.08,18.92,22.54,24.062].map((u,i)=>[u,.955,1.028,[1,4,6].includes(i)?1:0]),.17)
  register(f,0,L,3.535,2.824,[4.41,6.848,10.767,12.354,16.553,20.441,24.31].map((u,i)=>[u,1.102,.846,i===2?1:0]),.179)
  for(const [y,h,d] of [[-1.76,.11,.313],[-1.616,.163,.323],[top-.484,.109,.31],[top-.316,.224,.364],[top-.13,.158,.465],[top,.132,.532]])course(f,y,h,d)
  f.box(.684,.21,.157,1.354,10.44,.174,pale)
  course(f,top+.818,1.561,.159,pale,2.712)
  course(f,top+1.623,.134,.273,pale,2.712)
  f.box(1.339,top+.799,-1.073,2.858,1.593,2.214,pale)
  entrance(w,f)
  for(const u of [8.541,14.731,21.343])parking(w,f,u,.278)
  const v=f.grade(1.16)+3.54
  f.box(.854,v,.189,.798,.518,.101,stone)
  f.solid(.854,v,.246,plate(.743,.471,728,413,282,186),lettering(w))
  f.box(1.157,v+2.125,.245,.136,.27,.131,iron)
  wire(f,[[1.17,v+2.188,.217],[1.16,v+2.51,.474],[1.17,v+2.63,1.052],[1.17,v+2.45,1.182]],.028)
  f.column(1.171,v+2.425,1.192,.098,.217,.13,0x50524a,12)
  f.ball(1.174,v+2.336,1.192,.205,.087,.149,0xc9c4ad)
  wire(f,[[.05,v+2.04,.294],[1.148,v+2.156,.256],[6.15,v+1.497,.257],[13.183,v+1.492,.262],[21.047,v+1.898,.268],[L,v+2.442,.261]],.012,0x635642,27)
}

function corner(w,f,edge,top){
  const g=f.grade(f.L-.46)
  masonry(w,f,0,f.L,f.grade(0)-.109,-4.54,.394)
  const openings=edge===12?[[1.197,1.016,1.237,2]]:[[f.L*.478,.778,1.112,2]]
  register(f,0,f.L,-3.082,2.914,openings,.168,aged)
  register(f,0,f.L,.317,3.906,openings,.157,stone)
  register(f,0,f.L,3.646,2.765,openings,.161,stone)
  for(const [y,h,d] of [[-1.683,.198,.297],[top-.293,.273,.344],[top-.091,.152,.419],[top+.034,.143,.49]])course(f,y,h,d)
  const span=f.L
  if(edge===12){
    const u=span-.51
    f.box(u,(top+g)/2,.142,1.036,top-g,.171,pale)
    f.box(span/2,top+.775,-.267,span+.056,1.627,.623,pale)
    course(f,top+1.631,.151,.274)
    f.box(u,g+3.23,.27,.055,.582,.052,iron)
    noEntry(f,u,g+2.97,.327)
    wire(f,[[u,g+3.432,.258],[u,g+3.652,.316],[u,g+3.798,.546],[u,g+3.816,.833]],.024)
    wire(f,[[u,g+3.716,.406],[u,g+3.662,.581],[u,g+3.548,.633],[u,g+3.508,.542],[u,g+3.561,.551]],.011)
    f.box(u,g+3.813,.81,.031,.152,.027,iron)
    f.box(u-.843,g+3.317,.135,.832,.482,.095,stone)
    f.solid(u-.843,g+3.317,.187,plate(.775,.427,735,650,262,141),lettering(w))
  }
  wire(f,[[0,g+2.39,.191],[span/2,g+2.092,.189],[span,g+2.44,.176]],.019)
}
function straitReturn(w,f,top){
  // Street falls a further four metres under the same roof. Screened
  // ventilation, filled bays and an uninterrupted plinth replace shops.
  const L=f.L
  const row=(centres,width,height,blind)=>centres.map((u,i)=>[u,width,height,blind.includes(i)?1:2])
  masonry(w,f,0,L,f.grade(0)-.31,-4.54,.224)
  const slots=[1.801,5.59,9.634,13.632,17.594,21.396,25.371,29.454,33.44]
  register(f,0,L,-3.082,2.914,row(slots,.977,1.21,[2,6]),.172,stone)
  register(f,0,L,.317,3.906,row(slots.map((u,i)=>u+(i%3===0?.196:-.167)),1.034,1.174,[1,7]),.168)
  register(f,0,L,3.646,2.765,row(slots,.965,.829,[0,2,5]),.171)
  for(const [y,h,d] of [[-1.683,.198,.297],[top-.293,.273,.344],[top-.091,.152,.419],[top+.034,.143,.49]])course(f,y,h,d)
  for(const [i,u] of slots.entries()){
    const low=f.grade(u)
    if(i<5){
      f.box(u,-8.367,.106,.719,.987,.125,stone)
      f.box(u,-8.367,.176,.512,.745,.021,0x463b2f)
      for(let n=-2;n<=2;n++)f.box(u+n*.084,-8.367,.205,.022,.753,.038,iron)
      for(const s of signs)f.box(u,-8.367+s*.121,.226,.517,.022,.017,iron)
    }
    if(i%3===1){
      f.box(u-1.455,(low+top)/2,.176,.092,top-low,.097,0x817b68)
      for(let j=low+1.002;j<top;j+=3.471)f.box(u-1.455,j,.189,.139,.055,.132,iron)
    }
  }
  for(let j=0;j<3;j++){
    const a=j*L/3,b=(j+1)*L/3
    wire(f,[[a,f.grade(a)+4.291,.232],[(a+b)/2,f.grade((a+b)/2)+3.944,.271],[b,f.grade(b)+4.291,.232]],.014,iron,14)
  }
}
export function mysterium(w,face,top){
  lowerConvent(w,face(0),top)
  straitReturn(w,face(9),top)
  for(let j=10;j<=12;j++)corner(w,face(j),j,top)
}
