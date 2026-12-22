import * as T from 'three'
import { sheet, palaceLayout, southBays } from './republic.js'
import { glass, surface } from './storefront.js'

// Local metres along the two actual palace elevations. The photographer's
// pixel coordinates and corresponding Commons files are in republic-photos.md.
const F='pf-front', S='pf-stone', E='pf-entry'
const pale='light',stone='stone',iron='iron',sides=[-1,1]
const bronze=0x826331, verdigris=0x153d31, ebony=0x272522
const rect=(x,y,u,v)=>[x,y,u,y,u,v,x,v]
const arcTop=s=>Math.sqrt(Math.max(.0001,1-(2*s-1)**2))
const panels={
  // Close daylight view. Avoid the people in the foreground by extracting
  // the architectural surfaces individually, including the fluted shafts.
  quoins:[115,602,173,607,169,825,106,821],
  carved:[127,663,163,665,163,680,126,678],
  capital:[430,617,470,622,467,647,433,644],
  shaft:[443,645,464,648,454,816,433,816],
  block:[424,830,508,830,513,881,426,884],
  window:[275,627,332,631,330,697,271,693],
  console:[231,673,271,660,271,694,232,693],
  frame:[190,708,405,719,402,744,191,732],
  jamb:[194,734,214,735,208,856,192,857],
  arch:[497,642,608,653,609,740,497,733],
  fan:[513,677,592,683,591,729,510,724],
  house:[254.9,502.5,302.8,502.5,302.6,568.9,254.3,569],
  shop:rect(87,64,926,893),
  delia:[621,444.7,765.2,444.7,763.2,460.8,619.3,460.5],
  hilfiger:rect(660,498.2,706.1,505.3),
  recessed:rect(110,514,182.8,567.5), dark:rect(381,515.4,430,565.3),
  souvenirs:rect(508.6,546.3,619,567.4),
  shopBlind:rect(508.1,537.4,621.2,545.1)
}

// Vincentz's views of this same wall supply its original doors and stonework.
// Other licensed shop photographs supply small display areas behind the glass.
const goods={
  cards:['shop-gop',208,370,22,195,60,194,71,290,36,299],
  cardstand:['shop-gop',208,370,70,186,85,185,89,273,73,274],
  stationery:['shop-gop',208,370,53,141,153,147,153,243,52,249],
  silver:['shop-ornaments',277,370,5,5,272,5,272,365,5,365],
  fan:['shop-south7',370,246,19,0,117,7,114,60,22,41],
  door:['shop-south7',1920,1280,150,366,556,421,538,1189,179,1262],
  ten:['shop-south7',1920,1280,568,523,596,521,597,552,567,553],
  sideStone:['shop-south7',645,430,189,257,221,259,220,355,186,353],
  rosette:['shop-south7',645,430,188,98,233,105,231,141,187,135],
  surrounds:['shop-south7',1920,1280,164,253,575,320,571,413,147,359],
  volute:['shop-south7',1920,1280,940,424,1019,437,1012,524,944,511],
  quoins:['shop-south8',1920,1280,1376,96,1503,72,1506,139,1375,165],
  redPanel:['shop-south8',1920,1280,561,470,644,429,644,521,562,555],
  redPanel2:['shop-south8',1920,1280,448,525,513,491,513,569,449,592],
  wine:['shop-wine',370,246,265,119,286,113,287,159,265,154],
  menu:['shop-wine',370,246,314,150,330,152,333,181,313,179],
  cafe:['shop-south8',370,246,187,103,231,91,231,162,187,194],
  chalk:['shop-south8',370,246,224,166,249,165,259,221,216,227],
  entry:['shop-mercanti',370,246,166,111,207,109,207,169,166,169]
}
function display(paint,type,u,y,d,width,h,options={}){
  const [key,W,H,...outline]=goods[type]
  paint(key,outline.map((v,i)=>v*960/(i%2?H:W)),u,y,d,width,h,options)
}
function trim(f,u,y,d,r,rise,t,depth,material){
  const points=[]
  for(let j=0;j<=22;j++){
    const a=j*Math.PI/22
    points.push(new T.Vector2((r+t)*Math.cos(a),(rise+t)*Math.sin(a)))
  }
  for(let j=22;j>=0;j--){
    const a=j*Math.PI/22
    points.push(new T.Vector2(r*Math.cos(a),rise*Math.sin(a)))
  }
  f.solid(u,y,d,new T.ExtrudeGeometry(new T.Shape(points),{depth,bevelEnabled:false}),material)
}

// Raised letter boards remain legible at a grazing angle. Use the historic
// photographed signs where available. The South Street names share one atlas.
const boards=[
  ['C. GALEA','#f1e3c0','#171713','900 112px "Arial Black", Arial, sans-serif'],
  ['SOUVENIRS','#fcf7df','#b11d19','900 112px "Arial Black", Arial, sans-serif'],
  ['A. B. C.  LIMITED','#362f27','#f5db9c','bold 57px Georgia, serif'],
  ['MANON','#51594b','#fff8e6','94px Optima, sans-serif'],
  ['7','#17293a','#ffffff','66px Georgia, serif'],
  ['11','#17293a','#ffffff','66px Georgia, serif'],
  ['310','#e3d4b0','#342b25','60px Georgia, serif'],
  ['307','#e3d4b0','#342b25','60px Georgia, serif'],
  ['SMSMondial','#f7f4ed','#1c5087','bold 80px Arial, sans-serif'],
  ['melita','#1953a7','#f8ffff','bold 99px Arial, sans-serif'],
  ['TRABUXU','#712a26','#f7e2b5','bold 67px Georgia, serif'],
  ['BISTRO','#7a2c22','#f5ddb2','bold 67px Georgia, serif'],
  ['OPEN','#28271e','#e8ce91','bold 65px Georgia, serif'],
  ['6','#17293a','#ffffff','66px Georgia, serif'],
  ['THE KEBAB FACTORY','#b11e23','#fff9df','900 37px Arial, sans-serif'],
  ['306','#17293a','#ffffff','66px Georgia, serif']
]
function sign(w,f,u,y,d,width,h,index){
  const atlasH=128*boards.length
  if(!w.mats.palaceLetters){
    const c=document.createElement('canvas')
    c.width=1024;c.height=atlasH
    const ctx=c.getContext('2d')
    boards.forEach(([name,color,ink,font],i)=>{
      const o=i*128
      ctx.fillStyle=color;ctx.fillRect(0,o,1024,128)
      ctx.fillStyle=ink
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font
      ctx.letterSpacing='0px'
      if(i===0){
        ctx.save();ctx.translate(512,o+66);ctx.scale(1.64,1)
        ctx.letterSpacing='4px';ctx.fillText(name,0,0,555);ctx.restore()
      }else if(i===1){
        // Nine upright letters on a narrow vertical strip at the right jamb.
        for(let k=0;k<name.length;k++){
          ctx.save();ctx.translate(56+114*k,o+64);ctx.rotate(-Math.PI/2)
          ctx.fillText(name[k],0,0,106);ctx.restore()
        }
        ctx.fillRect(0,o+4,1024,3);ctx.fillRect(0,o+121,1024,3)
      }else if(i===3){
        ctx.letterSpacing='9px'
        ctx.fillText(name,512,o+66,455)
        ctx.fillRect(567,o+113,57,3)
        ctx.fillStyle='#d4b97c';ctx.letterSpacing='3px';ctx.font='31px Optima, sans-serif'
        ctx.fillText('GASTRO BAR',163,o+71,252)
        ctx.fillText('& BISTRO',842,o+71,235)
      }else if(i===8){
        ctx.fillText(name,512,o+63,995)
        ctx.fillStyle='#ed7730'
        ctx.fillRect(0,o+112,1024,16)
      }else if(i===9){
        ctx.save();ctx.translate(512,o+72);ctx.scale(1.67,1)
        ctx.fillText(name,0,0)
        ctx.fillStyle='#f63ea1'
        ctx.beginPath();ctx.arc(39,-35,9.1,0,Math.PI*2);ctx.fill();ctx.restore()
      }else if(i===14){
        ctx.save();ctx.translate(512,o+64);ctx.scale(5.74,1)
        ctx.font='bold 19px Arial, sans-serif';ctx.fillText('THE',0,-42)
        ctx.font=font;ctx.fillText('KEBAB',0,-12,135);ctx.fillText('FACTORY',0,24,151)
        ctx.fillRect(-67,46,134,1.7);ctx.restore()
      }else if((i>=4&&i<=7)||i===13||i===15){
        ctx.save();ctx.translate(512,o+64);ctx.scale(6.13,1)
        ctx.fillText(name,0,0,142);ctx.restore()
      }else{
        ctx.letterSpacing=i===2?'6px':i===12?'32px':'9px'
        ctx.fillText(name,512,o+66,947)
        ctx.fillRect(18,o+6,988,2);ctx.fillRect(18,o+120,988,2)
      }
    })
    const map=new T.CanvasTexture(c)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.palaceLetters=new T.MeshStandardMaterial({name:'Palace street lettering',map,roughness:.79})
  }
  const g=new T.PlaneGeometry(width,h),a=g.attributes.uv
  for(let i=0;i<a.count;i++)a.setY(i,1-(index*128+2+(1-a.getY(i))*124)/atlasH)
  if(index===1)g.rotateZ(-Math.PI/2)
  f.solid(u,y,d,g,w.mats.palaceLetters)
}

function rusticatedPier(f,paint,u,low,high,width){
  const h=high-low
  f.box(u,low+h/2,.083,width,h,.257,stone)
  paint(S,panels.quoins,u,low+.448,.219,width,h-.55,{sx:4,sy:8,gain:1.39})
  f.box(u,low+.179,.166,width+.182,.51,.433,pale)
  f.box(u,low+.49,.154,width+.213,.114,.517,pale)
  for(let j=0;j<7;j++){
    const yy=low+.728+j*(h-.963)/7
    for(const s of sides) {
      const x=u+s*width*.278
      f.box(x,yy,.208,width*.35,.242,.136,pale)
      paint(S,panels.carved,x,yy-.108,.282,width*.338,.218,{sx:2,sy:1,gain:1.237})
    }
  }
  f.box(u,high-.194,.182,width+.228,.24,.56,stone)
  f.box(u,high-.017,.193,width+.338,.12,.644,pale)
}

function flutedColumn(f,paint,x,base,course){
  const d=.539,bottom=base+1.147,top=course-.934,h=top-bottom
  const radius=.197
  // Each shaft swells gently below the midpoint. The flutes carry around
  // the cylindrical silhouette as the player crosses a doorway.
  const n=48,layers=8,points=[],uv=[],idx=[]
  for(let i=0;i<=layers;i++)for(let j=0;j<=n;j++){
    const t=i/layers, angle=j*Math.PI*2/n
    const r=radius*(1.022-.114*t+.034*Math.sin(Math.PI*t))*(j%3===0?1.042:.958)
    points.push(Math.sin(angle)*r,t*h,Math.cos(angle)*r)
    const s=(Math.sin(angle)+1)*.5
    uv.push((433+21*s+t*10)/960,1-(816-170*t+s*2)/(2233/2))
    const a=i*(n+1)+j,b=a+n+1
    if(i<layers&&j<n)idx.push(a,a+1,b,b,a+1,b+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  f.solid(x,bottom,d,g,S)
  for(const t of [0,.337,.677,.989]){
    const yy=bottom+h*t
    f.column(x,yy,d,.224,.231,.089,pale,14)
    f.column(x,yy+.063,d,.234,.236,.036,stone,14)
  }
  f.column(x,top+.136,d,.306,.202,.322,pale,12)
  f.box(x,top+.324,d,.604,.127,.606,pale)
  paint(S,panels.capital,x,top-.015,d+.312,.581,.362,{
    sx:8,sy:4,gain:1.23,relief:(s,t)=>.049*Math.sin(s*4*Math.PI)**2*t
  })
  for(const s of sides)f.ball(x+s*.217,top+.202,d+.237,.074,.079,.073,pale,6)
}

function portal(w,f,paint,x,course,retail){
  const floor=f.grade(x),d=.388,uWidth=2.071, spring=course-2.101
  const interior=spring-floor
  f.box(x,(floor+spring)*.5,.072,uWidth+.176,interior,.153,0x22211a)
  // The two vestibules are different. One has a closed green double door,
  // the other looks through the illuminated fluted lobby into the clothing shop.
  paint(retail?E:F,retail?panels.shop:panels.house,x,floor+.069,.161,uWidth,interior-.085,
    {gain:retail?1.147:1.71,sx:7,sy:8})
  for(const s of sides){
    const u=x+s*(uWidth*.5+.021)
    f.box(u,(spring+floor)/2,.209,.117,interior,.466,retail?ebony:verdigris)
    f.box(u+s*.114,(spring+floor)/2,.199,.116,interior,.391,pale)
    if(retail){
      f.box(u-s*.108,floor+interior*.482,.33,.126,interior*.956,.087,verdigris)
      f.box(u-s*.161,floor+1.23,.391,.042,.442,.047,bronze)
    }else{
      f.box(x+s*.117,floor+1.257,.228,.044,.273,.05,bronze)
      f.box(x+s*.116,floor+1.618,.198,.142,.168,.066,bronze)
      f.ball(x+s*.116,floor+1.631,.279,.061,.053,.078,bronze,7)
    }
    const centre=x+s*2.172
    f.box(centre,floor+.483,.437,1.309,1.064,1.043,stone)
    f.box(centre,floor+.107,.446,1.452,.236,1.195,pale)
    f.box(centre,floor+1.061,.441,1.41,.153,1.125,pale)
    paint(S,panels.block,centre,floor+.226,.965,1.298,.752,{gain:1.147,mirror:s<0})
    for(const t of [1.762,2.566])flutedColumn(f,paint,x+s*t,floor,course)
    w.block(...f.at(centre,.482),1.392,1.11,f.yaw)
  }
  f.box(x,floor+.029,.402,2.614,.135,.914,pale)
  // Both bronze fanlights use the unobstructed daylight carving.
  paint(S,panels.arch,x,spring-.042,d-.058,2.817,1.518,{outer:arcTop,sx:20,sy:6,gain:1.19})
  paint(S,panels.fan,x,spring,d-.034,2.027,.936,{outer:arcTop,sx:18,sy:4,gain:1.277})
  trim(f,x,spring,d-.008,1.013,.933,.071,.081,verdigris)
  trim(f,x,spring,d-.076,1.335,1.301,.107,.171,pale)
  f.box(x,spring-.017,d,2.215,.101,.161,verdigris)
  f.box(x,spring+1.382,.425,.278,.283,.194,stone)
  if(retail){
    f.box(x,spring-.114,.497,2.173,.302,.109,ebony)
    paint(F,panels.hilfiger,x,spring-.247,.558,2.103,.258,{sx:6,sy:1,gain:1.15})
    f.box(x,course-.548,.839,5.968,.663,.172,0x534735)
    paint(F,panels.delia,x,course-.849,.934,5.881,.604,{sx:9,sy:2,gain:1.34})
    for(const sign of sides){
      const p=x+sign*2.123
      f.box(p,course-1.581,.872,.048,.054,1.117,bronze,0,-.559)
      f.ball(p,course-1.285,1.347,.045,.045,.045,bronze,7)
      const uv=sign<0?[638.8,491.4,644.3,489.7,650.2,510.4,644.7,512.6]
        :[743.1,492.9,749.8,487.1,760.2,504.1,753.9,509.2]
      paint(F,uv,p,course-1.945,1.347,.409,.657,{
        gain:1.325,sx:8,sy:5,relief:(s,t)=>.059*(1-t)*Math.sin(s*8+t*2)
      })
      // The square timber planters sit just in front of each plinth.
      const u=x+sign*1.753, d=1.318
      f.box(u,floor+.238,d,.487,.454,.487,0x967451)
      for(const y of [.055,.445])f.box(u,floor+y,d,.534,.083,.534,0xc3a481)
      for(let i=-2;i<=2;i++)f.box(u+i*.094,floor+.247,d+.246,.082,.318,.025,0xb39164)
      f.column(u,floor+.522,d,.206,.165,.157,0x24442f,10)
      shrub(f,u,floor+.51,d,.82)
      w.block(...f.at(u,d),.523,.523,f.yaw)
    }
  }
  sign(w,f,x+1.352,floor+2.023,.426,.259,.166,retail?7:6)
}

function lintel(f,paint,x,base,head,width){
  const h=head-base
  for(const s of sides){
    const p=x+s*(width*.5+.136)
    f.box(p,base+h*.5,.199,.244,h,.348,pale)
    paint(S,panels.jamb,p,base+.149,.381,.231,h-.252,{sx:2,sy:5,mirror:s>0,gain:1.31})
    f.box(p,base+.223,.181,.363,.482,.441,pale)
    f.box(p,head-.124,.211,.387,.267,.496,stone)
  }
  f.box(x,head+.137,.167,width+.647,.334,.519,stone)
  paint(S,panels.frame,x,head-.009,.434,width+.645,.321,{sx:5,sy:2,gain:1.251})
  f.box(x,head+.351,.179,width+1.031,.109,.655,pale)
}
function clerestory(f,paint,x,head,course){
  const y=head+.417,h=course-y-.531
  f.box(x,y+h/2,.098,1.34,h+.11,.229,pale)
  paint(S,panels.window,x,y,.228,1.21,h,{gain:1.22})
  f.box(x,y+h*.506,.256,.059,h,.116,verdigris)
  for(const s of sides){
    const a=x+s*1.063
    paint(S,panels.console,a,y,.187,.798,.743,{mirror:s>0,sx:5,sy:4,gain:1.254})
    f.box(x+s*.651,y+h*.49,.167,.087,h,.186,pale)
  }
}

function souvenirAwning(f,paint,x,head){
  const width=4.254
  f.box(x,head-.343,.936,width,.072,1.682,0xcfbf9e,0,.417)
  f.box(x,head-.812,1.696,width,.31,.064,0xe2d2b2)
  paint(F,panels.shopBlind,x,head-.955,1.735,width-.04,.289,{gain:1.044,sx:6,sy:1})
  for(const s of sides){
    f.box(x+s*1.957,head-.426,.948,.032,.074,1.671,iron,0,.42)
    f.box(x+s*1.958,head-.917,.923,.038,.044,1.582,iron,0,-.271)
  }
}
function goodsStand(w,f,paint,x,y,d,idx){
  f.box(x,y+.073,d,.57,.113,.411,iron)
  f.box(x,y+.857,d,.501,1.591,.271,0x635543)
  for(let j=0;j<4;j++){
    display(paint,(j+idx)%2===0?'cards':'cardstand',x,y+.125+j*.383,d+.146,.496,.355,{sx:2,sy:2})
    f.box(x,y+.123+j*.383,d+.18,.557,.041,.168,bronze)
  }
  w.block(...f.at(x,d),.552,.404,f.yaw)
}

function hats(w,f,u,y,d){
  f.column(u,y+.051,d,.208,.231,.066,iron)
  f.column(u,y+.946,d,.017,.023,1.827,iron,7)
  for(let i=0;i<7;i++){
    const x=u+.065*Math.cos(i*2),h=y+.359+i*.221,z=d+.065*Math.sin(i*2)
    const straw=[0xc8a668,0xf4deba,0xe1bf7a,0xf4e6c8][i%4]
    f.column(x,h,z,.196,.21,.024,straw,13)
    f.column(x,h+.072,z,.099,.126,.131,straw,11)
    f.column(x,h+.04,z,.124,.13,.033,[0x282727,0x9a4637,0x3b5c67][i%3],11)
  }
  w.block(...f.at(u,d),.456,.453,f.yaw)
}

// The opening announcement shows the round café mark and green-and-white
// woven cane. The wordmark is redrawn here so it stays sharp at eye level.
function giorgioFinish(w,cane=false){
  const key=cane?'giorgioCane':'giorgioMark'
  if(w.mats[key])return w.mats[key]
  const c=document.createElement('canvas'),n=cane?256:512
  c.width=n;c.height=n
  const g=c.getContext('2d'),cream='#fff9e8'
  g.fillStyle='#123c31';g.fillRect(0,0,n,n)
  if(cane){
    for(let i=-1;i<33;i++)for(let j=-1;j<33;j++){
      g.fillStyle=(i+j+64)%6<3?((i+j)%2?'#d5cbb0':cream):((i+j)%2?'#21503d':'#133c2b')
      g.fillRect(i*8,j*8,7.9,(i-j)%2?7.1:7.9)
    }
  }else{
    g.translate(256,256);g.textAlign='center';g.textBaseline='middle'
    g.fillStyle=cream;g.strokeStyle=cream;g.lineWidth=5
    g.beginPath();g.arc(0,0,242,0,Math.PI*2);g.stroke()
    g.font='bold 24px Arial, sans-serif';g.letterSpacing='4px'
    g.fillText('CAFÉ & BISTRO',0,-138,316)
    g.font='17px Arial, sans-serif';g.letterSpacing='3px'
    g.fillText('SINCE 1987',0,-99,216)
    g.fillText('SLIEMA • VALLETTA',0,147,310)
    g.save();g.rotate(-.153);g.letterSpacing='-3px'
    g.font='italic bold 122px "Snell Roundhand", "Brush Script MT", cursive'
    g.fillText('Giorgio’s',-4,12,429)
    g.lineWidth=3;g.beginPath();g.moveTo(-106,82);g.quadraticCurveTo(6,63,186,79);g.stroke()
    g.restore()
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return w.mats[key]=new T.MeshStandardMaterial({name:cane?'Giorgio’s woven cane':'Giorgio’s café roundel',
    map,roughness:.75,side:T.DoubleSide})
}

function giorgioTable(w,f,u,b){
  const green=0x173e31,cane=giorgioFinish(w,true),oak=0x986638,d=1.083
  f.column(u,b+.043,d,.207,.235,.063,green,14)
  f.column(u,b+.405,d,.034,.053,.704,green,8)
  f.column(u,b+.733,d,.333,.314,.041,bronze,20)
  f.column(u,b+.757,d,.325,.325,.022,pale,20)
  for(const s of sides){
    const x=u+s*.637
    f.column(u+s*.169,b+.78,d,.076,.056,.015,0xfff8eb,10)
    f.column(u+s*.169,b+.822,d,.049,.032,.075,0xfff8eb,10)
    f.column(u+s*.169,b+.859,d,.041,.041,.004,0x43271a,10)
    f.column(x,b+.465,d,.222,.221,.042,oak,14)
    f.solid(x,b+.49,d,new T.CircleGeometry(.211,18).rotateX(-Math.PI/2),cane)
    for(const a of sides)for(const c of sides)
      f.box(x+a*.152,b+.228,d+c*.152,.031,.472,.031,oak,a*.103,-c*.103)
    const back=x+s*.194
    for(const c of sides)f.box(back,b+.65,d+c*.189,.034,.448,.032,oak,-s*.123)
    f.solid(back+s*.017,b+.73,d,new T.PlaneGeometry(.367,.284).rotateY(Math.PI/2),cane)
    tube(f,back,b+.86,d,[[0,-.112,-.191],[.026*s,.027,-.178],[.04*s,.064,0],
      [.026*s,.027,.178],[0,-.112,.191]],.021,oak)
  }
  w.block(...f.at(u,d),1.753,.654,f.yaw)
}

function giorgioBlind(f,u,top,width,reach){
  const count=reach>1?17:9,step=width/count,fall=reach*.264
  const tilt=Math.atan2(fall,reach),len=Math.hypot(reach,fall)
  const green=0x173f32
  f.box(u,top,.236,width+.102,.132,.227,green)
  for(let i=0;i<count;i++){
    const x=u+(i-(count-1)/2)*step,m=i%2?0xfff6df:green
    f.box(x,top-fall*.5,.251+reach*.5,step+.0003,.036,len,m,0,tilt)
    const hem=new T.Shape()
    hem.moveTo(-step/2,.014);hem.lineTo(step/2,.014);hem.lineTo(step/2,-.117)
    hem.quadraticCurveTo(0,-.195,-step/2,-.117);hem.closePath()
    f.solid(x,top-fall,.244+reach,new T.ExtrudeGeometry(hem,{depth:.023,bevelEnabled:false,curveSegments:5}),m)
  }
  for(const s of sides){
    const x=u+s*(width/2-.081)
    f.box(x,top-fall*.5-.061,.228+reach*.5,.029,.031,len,bronze,0,tilt)
    f.box(x,top-fall-.132,.236+reach*.5,.026,.027,len,green,0,-.166)
  }
}

function giorgio(w,f,u,b,head,width,main){
  const green=0x113a30,gold=0xb69b65,low=b+(main?.098:.627),high=head-.091
  const h=high-low,mid=low+h/2
  f.box(u,mid,.052,width,h,.126,green)
  surface(f,main?'cafe':'amber',u,low+.04,.122,width-.065,h-.066)
  for(const s of sides){
    const x=u+s*width*.487
    f.box(x,mid,.194,.072,h,.207,green)
    f.box(x-s*.051,mid,.265,.015,h,.032,gold)
    f.column(u+s*width*.25,high-.231,.187,.009,.009,.417,bronze,5)
    f.ball(u+s*width*.25,high-.517,.199,.099,.094,.092,caseLight(w),8)
  }
  for(const y of [low+.039,high-.577,high])f.box(u,y,.193,width,.068,.197,green)
  if(main){
    for(const s of sides){
      f.box(u+s*.548,mid,.246,.055,h,.134,green)
      f.box(u+s*.095,b+1.203,.353,.026,.547,.039,gold)
      for(const t of [.976,1.428])f.box(u+s*.095,b+t,.316,.027,.022,.092,gold)
      f.box(u+s*.274,low+.098,.253,.497,.128,.039,gold)
      const x=u+s*1.019
      f.box(x,b+.541,.212,.914,.913,.161,green)
      for(let i=-5;i<=5;i++)f.box(x+i*.073,b+.552,.302,.043,.816,.024,0x224737)
      for(let k=0;k<2;k++){
        const y=b+1.019+k*.269
        f.box(x,y,.215,.882,.033,.165,gold)
        for(let j=-2;j<=2;j++){
          const p=x+j*.154
          f.column(p,y+.026,.211,.068,.06,.016,0xfdf1d8,7)
          f.ball(p,y+.065,.211,.063,.04,.057,[0xab6033,0xe7b468,0x7f4730][(k+j+3)%3],6)
        }
      }
    }
    f.box(u,mid,.235,.045,h,.127,green)
    sign(w,f,u+width*.5+.141,b+1.968,.396,.19,.161,15)
  }else{
    f.box(u,b+.31,.132,width+.035,.642,.274,stone)
    f.box(u,low,.193,width+.197,.114,.408,pale)
  }
  glass(w,f,u,low+.069,.309,width-.089,h-.117)
  const mark=giorgioFinish(w)
  f.solid(u+(main?-1.012:0),b+(main?1.89:1.91),.323,new T.CircleGeometry(main?.339:.301,44),mark)
  giorgioBlind(f,u,head+.011,width+.091,main?1.317:.68)
  if(main){
    // The small projecting disc is legible when approaching along Republic Street.
    const x=u+width/2+.279
    f.box(x,head+.491,.672,.036,.044,1.096,green)
    f.box(x,head+.428,.44,.088,.191,.148,green)
    for(const s of sides)f.column(x,head+.421,.938+s*.112,.013,.013,.149,bronze,7)
    f.solid(x,head+.069,.938,new T.CylinderGeometry(.329,.329,.058,40).rotateZ(Math.PI/2),green)
    for(const s of sides)f.solid(x+s*.034,head+.069,.938,new T.CircleGeometry(.324,40).rotateY(s*Math.PI/2),mark)
  }
  w.block(...f.at(u,.18),width,.362,f.yaw)
}

function kebabFactory(w,f,paint,u,course){
  const b=f.grade(u),head=course-1.694,h=head-b,width=2.493
  const shade=0x721e31,edge=0x591724,oak=0x4b3024,steel=0x555250
  lintel(f,paint,u,b,head,width)
  f.box(u,b+h*.5,.043,width,h,.122,oak)
  display(paint,'cafe',u,b+.103,.122,width-.076,h-.176,{sx:5,sy:5,gain:1.206})
  for(const side of sides)f.box(u+side*1.205,b+h*.5,.184,.092,h,.195,ebony)
  f.box(u+.125,b+h*.5,.175,.069,h,.132,ebony)
  f.box(u+.289,b+1.228,.273,.035,.438,.043,steel)
  f.box(u,b+.069,.212,width+.145,.131,.513,pale)
  // Stainless serving counter beneath the glass of the take-away window.
  f.box(u-.554,b+.546,.189,1.222,.951,.154,oak)
  for(let j=0;j<10;j++)f.box(u-1.091+j*.119,b+.562,.281,.092,.906,.028,0x775035)
  for(const y of [.986,1.456])f.box(u-.549,b+y,.234,1.258,.046,.205,steel)
  for(const x of [-1.121,.034])f.box(u+x,b+1.221,.301,.024,.433,.036,steel)
  for(let k=0;k<4;k++){
    const x=u-1+k*.291
    f.box(x,b+1.046,.218,.276,.071,.174,0xaaa29a)
    f.ball(x,b+1.091,.218,.113,.05,.066,[0x8d4931,0xb88d36,0x68803b,0x963b1e][k],6)
  }
  glass(w,f,u-.54,b+1.035,.33,1.175,.441)
  glass(w,f,u+.662,b+.123,.214,.984,h-.322)
  // Rolled burgundy blind with articulated support arms and a plain valance.
  const top=b+3.387
  f.box(u,top,.26,2.815,.108,.247,edge)
  f.box(u,top-.341,.951,2.804,.042,1.566,shade,0,.442)
  f.box(u,top-.775,1.659,2.805,.233,.039,shade)
  f.box(u,top-.88,1.659,2.809,.026,.05,edge)
  for(const s of sides){
    f.box(u+s*1.308,top-.407,.93,.035,.04,1.543,steel,0,.427)
    f.box(u+s*1.309,top-.831,.877,.031,.034,1.447,steel,0,-.146)
  }
  const x=u-.618,z=.96
  f.box(x,b+.209,z,1.49,.414,.413,ebony)
  f.box(x,b+.388,z,1.561,.065,.458,steel)
  f.box(x,b+.648,z,1.44,.484,.389,0x274229)
  for(let i=0;i<30;i++){
    const xx=x+(i%10-4.5)*.145,zz=z+(Math.floor(i/10)-1)*.137
    f.ball(xx,b+.843+.048*Math.sin(i*4.115),zz,.119,.143,.114,
      [0x354829,0x486133,0x536731,0x3d522d,0x263e28][i%5],5)
  }
  f.box(x,b+.625,1.225,.611,.6,.077,0x8e2021)
  sign(w,f,x,b+.625,1.267,.596,.586,14)
  w.block(...f.at(x,z),1.548,.562,f.yaw)
}

function streetOpening(w,f,paint,x,i,course){
  const base=f.grade(x),width=i===3?3.789:i===2?2.295:3.034,head=course-2.616
  const h=head-base
  lintel(f,paint,x,base,head,width)
  clerestory(f,paint,x,head,course)
  f.box(x,base+h*.5,.053,width,h,.117,ebony)
  if(i===3){
    // The open souvenir entrance lies between the two ceremonial portals.
    display(paint,'entry',x,base+.063,.124,width,h-.059)
    for(const s of sides){
      const p=x+s*width*.333
      for(let j=0;j<3;j++){
        paint(F,panels.souvenirs,p,base+.157+j*.64,.23,width*.331,.601,{sx:5,sy:1,mirror:(j+s)%2===0})
        f.box(p,base+.138+j*.64,.261,width*.333,.045,.123,0xc9aa73)
      }
    }
    souvenirAwning(f,paint,x,head)
    goodsStand(w,f,paint,x-1.982,base,.647,0)
    goodsStand(w,f,paint,x+1.992,base,.689,1)
    goodsStand(w,f,paint,x-1.396,base,.723,1)
    hats(w,f,x+1.365,base,.831)
  } else if(i===5) {
    giorgio(w,f,x,base,head,width,true)
  } else {
    paint(F,i===0?panels.recessed:panels.dark,x,base+.081,.145,width-.036,h-.117,
      {sx:5,sy:5,gain:i===0?.945:1.486})
    glass(w,f,x,base+.088,.223,width-.056,h-.128)
    const u=x+width*(i===0?-.133:.187)
    f.box(u,base+h*.492,.254,.085,h-.081,.099,0x473e31)
    f.box(u-.076,base+1.188,.334,.034,.432,.065,bronze)
    if(i===2){
      // The 2021 photograph predates the telecom outlet. Its new sign and
      // payment kiosk follow the 2022 opening and 2023 shopfront application.
      f.box(x,head-.244,.208,width,.501,.237,0xe1dfd8)
      sign(w,f,x,head-.255,.333,width-.057,.447,9)
      for(let i=0;i<4;i++)for(let j=-2;j<=2;j++){
        f.box(x+j*.438,head-.051-i*.017,.34,.415,.01,.01,0x0b235a)
      }
      for(const s of sides){
        const centre=x+s*.298, spring=course-.85
        trim(f,centre,spring,.264,.245,.222,.048,.059,pale)
        f.box(centre,spring-.546,.244,.442,1.034,.036,verdigris)
        for(let j=0;j<7;j++)f.box(centre,spring-.124-j*.128,.271,.437,.038,.062,0x26583f,0,.169)
      }
      const k=x-.552
      f.box(k,base+.802,.169,.524,1.534,.058,0xb5bfc2)
      f.box(k,base+1.249,.202,.433,.427,.018,0x1b2638)
      f.box(k,base+1.263,.213,.342,.278,.013,0x477da2)
      f.box(k,base+.91,.204,.308,.038,.028,0x22272d)
    }else{
      // The glass travel office is the first bay beside Ordnance Street.
      // Keep its small window lettering below the stone lintel.
      sign(w,f,x+.622,base+1.817,.238,1.342,.212,8)
    }
  }
  f.box(x,base+.051,.21,width+.369,.122,.571,pale)
}

export function palaceShops(w,f,top){
  const paint=sheet(w,f), course=f.grade(f.L*.5)+5.566
  const {centres,piers}=palaceLayout(f.L)
  for(const [i,u] of piers.entries())rusticatedPier(f,paint,u,f.grade(u),course-.447,i%3===0?1.144:.831)
  for(const [i,x] of centres.entries()){
    if(i===1||i===4)portal(w,f,paint,x,course,i===4)
    else streetOpening(w,f,paint,x,i,course)
  }
}

function sideDoor(f,paint,x,y,high){
  // No. 10 is the green door with three letter slots and two lion knockers
  // immediately before the corner restaurant. The fanlight has a deep reveal.
  const ww=1.711,h=high-y-1.897
  display(paint,'door',x,y+.061,.141,ww,h,{gain:[1.17,1.46,1.22],sx:14,sy:18})
  // The three slots and their apartment numbers are already in the
  // rectified woodwork. Only the knockers project in front of the panels.
  f.box(x,y+h*.512,.165,.047,h-.086,.089,verdigris)
  display(paint,'fan',x,y+h+.395,.146,ww,.86,{outer:arcTop,sx:18,sy:6,gain:1.219})
  trim(f,x,y+h+.392,.124,ww/2,.86,.177,.202,pale)
  trim(f,x,y+h+.384,.206,ww/2+.129,.975,.073,.192,stone)
  f.box(x,y+h+.203,.147,2.172,.392,.274,pale)
  display(paint,'surrounds',x,y+h+.019,.288,ww,.375,{gain:1.274})
  for(const s of sides){
    f.box(x+s*(ww/2+.109),y+h/2,.153,.219,h+.111,.255,pale)
    f.box(x+s*(ww/2+.109),y+h+.348,.196,.335,.094,.384,stone)
    const post=x+s*(ww/2+.158)
    display(paint,'sideStone',post,y+.39,.286,.276,h-.389,{mirror:s<0})
    display(paint,'rosette',post,y+h+.022,.306,.315,.337,{mirror:s<0})
    for(const v of [-.116,.116])f.box(post+v,y+h*.5+.184,.304,.025,h-.293,.047,stone)
    f.box(post,y+.178,.202,.363,.353,.282,pale)
    f.box(post,y+.372,.211,.391,.073,.326,stone)
    f.ball(x+s*.481,y+h*.602,.181,.075,.103,.054,iron,7)
    f.solid(x+s*.481,y+h*.602-.083,.236,new T.TorusGeometry(.061,.012,4,11),iron)
  }
  f.box(x,y+.036,.216,ww+.682,.117,.517,pale)
  display(paint,'ten',x+1.012,y+h-.55,.329,.139,.122,{gain:1.16,sx:1,sy:1})
  f.box(x-.98,y+1.251,.297,.104,.24,.035,0x919084)
  f.box(x-.98,y+1.304,.323,.076,.018,.023,iron)
}

function tube(f,u,y,d,points,r,material){
  const curve=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)))
  f.solid(u,y,d,new T.TubeGeometry(curve,Math.max(5,points.length+1),r,5,false),material)
}
function litSconce(f,u,y){
  f.box(u,y,.293,.149,.233,.091,ebony)
  tube(f,u,y,.34,[[0,0,0],[0,.125,.065],[0,.154,.259],[0,.079,.407],[0,-.055,.413]],.021,ebony)
  f.column(u,y-.082,.753,.055,.063,.101,ebony,8)
  f.column(u,y-.17,.753,.062,.185,.11,ebony,12)
  f.column(u,y-.228,.753,.186,.186,.038,ebony,12)
  f.ball(u,y-.252,.753,.069,.073,.069,0xffe8bd,8)
}
function shrub(f,u,y,d,scale=1){
  f.column(u,y+.47*scale,d,.025,.044,.989*scale,0x6d5031,5)
  for(let i=0;i<13;i++)f.ball(u+Math.cos(2.4*i)*.187*scale,y+(.251+i*.078)*scale,d+Math.sin(2.4*i)*.176*scale,
    .139*scale,.179*scale,.144*scale,[0x304d2f,0x546534,0x485d3a][i%3],5)
}
function plant(w,f,u,y){
  f.column(u,y+.287,.739,.259,.193,.572,0x454235,8)
  f.column(u,y+.554,.739,.302,.279,.107,0x5b5544,8)
  shrub(f,u,y+.537,.739,1.465)
  w.block(...f.at(u,.714),.505,.563,f.yaw)
}

// The blade and its long rectangular tail can be read from both directions.
// The ellipse is cut directly from the original photograph with mesh UVs.
function abcBlade(f,paint,u,y){
  const d=.98
  f.box(u,y+.336,.621,.063,.068,1.33,iron)
  f.box(u,y+.138,.164,.141,.512,.172,iron)
  for(const s of sides)f.box(u,y+.264,d+s*.286,.028,.211,.025,iron)
  f.solid(u,y,d,new T.CylinderGeometry(1,1,.077,32).rotateZ(Math.PI/2).scale(1,.265,.516),0x534639)
  for(const side of sides){
    const oval=new T.CircleGeometry(1,32)
    const uv=oval.attributes.uv
    for(let i=0;i<uv.count;i++){
      const s=uv.getX(i),t=uv.getY(i)
      uv.setXY(i,(111.5+s*96)/1920,1-(345-t*50)/1280)
    }
    oval.scale(.5,.253,1).rotateY(side*Math.PI*.5)
    f.solid(u+side*.042,y,d,oval,'shop-south8')
    paint('shop-south8',[137/2,345*.75,182/2,345*.75,182/2,455*.75,137/2,455*.75],
      u+side*.035,y-1.299,d,.435,1.085,{side,sx:2,sy:5,gain:1.07})
  }
  f.box(u,y-.755,d,.062,1.107,.464,0x544835)
  const arrow=new T.Shape([new T.Vector2(-.233,0),new T.Vector2(0,-.185),new T.Vector2(.233,0)])
  const end=new T.ExtrudeGeometry(arrow,{depth:.054,bevelEnabled:false}).rotateY(Math.PI*.5)
  f.solid(u-.027,y-1.301,d,end,0xe9cc75)
}

// The bay immediately beside C. Galea is a single full-height showcase.
// The two arched openings nearer Republic Street are visible in ABC's archive.
// The narrow strip lights and their fittings sit behind the front glass.
function caseLight(w){
  return w.mats.abcStrip??=new T.MeshStandardMaterial({
    name:'Cabinet strip light',color:0xf5f0df,emissive:0xffefd1,emissiveIntensity:1.35
  })
}

function abcDisplay(w,f,paint,u,base,course){
  const walnut=0x482d23,edge=0x63432d,plinth=0x585852
  const width=2.811,head=course-1.435,h=head-base,low=base+.377,high=head-.293
  const light=caseLight(w)
  lintel(f,paint,u,base,head,width)
  for(const side of sides){
    const x=u+side*(width*.5+.146)
    f.box(x,head-.339,.247,.356,.502,.373,pale)
    display(paint,'volute',x,head-.56,.442,.373,.473,{gain:1.145,sx:6,sy:5,mirror:side>0,
      relief:(s,t)=>.055*Math.sin(Math.PI*s)**2*Math.sin(t*2*Math.PI)})
    f.box(x,head-.502,.244,.325,.042,.424,stone)
    for(const i of [-1,1])f.ball(x+i*.151,head-.135,.453,.043,.063,.038,pale,6)
    f.box(u+side*(width/2-.054),base+h*.5,.197,.107,h,.416,walnut)
    f.box(u+side*(width/2-.121),base+h*.5,.261,.036,h,.266,edge)
  }
  f.box(u,base+.171,.202,width+.077,.34,.481,plinth)
  f.box(u,base+.35,.228,width+.069,.056,.494,0x777168)
  f.box(u,base+.411,.212,width,.098,.392,walnut)
  for(const side of sides)f.box(u+side*.609,base+.171,.445,.008,.306,.008,0x3a3b39)
  f.box(u,head-.132,.217,width,.312,.414,walnut)
  f.box(u,head+.018,.223,width+.109,.059,.494,edge)
  f.box(u,high,.226,width+.036,.055,.457,0x281d18)
  f.box(u,(high+low)/2,.035,width-.199,high-low,.059,0x33251c)
  const tones=[0x38472e,0xac792c,0x4d5c35,0xa57328,0x303e29]
  for(let k=0;k<5;k++){
    const x=u+(k-2)*.509
    f.box(x,low+(high-low)*.549,.079,.497,(high-low)*.851,.028,tones[k])
    f.box(x+.255,(high+low)*.5,.116,.026,high-low,.114,walnut)
  }
  for(const side of sides){
    const x=u+side*.875
    f.box(x,high-.096,.258,.748,.025,.044,light)
    f.box(x,high-.123,.23,.773,.021,.062,0xbfb496)
    f.box(u+side*1.247,(low+high)/2,.209,.012,high-low-.208,.022,0xb9ae96)
  }
  f.box(u,high-.095,.26,.871,.024,.039,light)
  // Suspend the cases on brass hooks. The straps stand proud of the stock.
  const leather=[0x683d24,0x332a22,0x7e4827,0x263633,0x553128,0x943f27,0x4d4032]
  f.box(u,high-.349,.222,2.489,.033,.041,bronze)
  for(let j=0;j<7;j++){
    const x=u+(j-3)*.338,y=high-.847-.171*Math.cos(j*2.443),c=leather[j]
    f.box(x,(y+high-.311)*.5,.182,.013,high-.346-y,.019,bronze)
    tube(f,x,y,.196,[[-.085,.104,0],[-.084,.216,0],[0,.254,0],[.084,.216,0],[.085,.104,0]],.011,c)
    f.box(x,y,.21,.271,.216,.113,c)
    f.box(x,y+.049,.272,.282,.121,.021,c)
    f.box(x,y-.024,.288,.033,.082,.017,bronze)
    f.box(x,y-.012,.3,.018,.014,.009,0xe4c28a)
  }
  // Side shelves carry boxed stationery and bands of pens. Keep the
  // broad middle clear of uprights, as in the street-level view.
  for(let k=0;k<4;k++){
    const y=low+.067+k*.438
    f.box(u,y,.201,2.538,.054,.262,edge)
    f.box(u,y-.026,.336,2.557,.033,.023,walnut)
    if(k===3)continue
    for(let i=0;i<6;i++){
      const x=u+(i-2.5)*.401
      if((k+i)%3===1){
        for(let j=0;j<5;j++){
          const c=leather[(j+k+i)%7]
          f.box(x+(j-2)*.049,y+.159,.201,.041,.241+.023*Math.sin(j*3+i),.129,c)
          f.box(x+(j-2)*.049,y+.213,.268,.031,.014,.004,0xc8a163)
        }
      }else{
        const c=leather[(k*3+i)%7],step=.038
        for(let j=0;j<3+(i+k)%4;j++)
          f.box(x+.009*Math.sin(j),y+.049+j*step,.221,.274,.034,.163,j%2===0?c:0xb9a277)
      }
    }
  }
  glass(w,f,u,low+.045,.374,width-.191,high-low-.059)
  w.block(...f.at(u,.189),width+.055,.488,f.yaw)
}

function stationers(w,f,paint,u,course,i){
  if(i===2)return abcDisplay(w,f,paint,u,f.grade(u),course)
  const base=f.grade(u),spring=course-2.627,ww=i===1?2.164:2.453,h=spring-base
  // The original ABC shop has large arched heads and projecting displays.
  for(const side of sides){
    f.box(u+side*(ww/2+.115),base+h*.5,.128,.234,h,.321,pale)
    f.box(u+side*(ww/2+.115),spring-.08,.171,.377,.161,.465,stone)
  }
  f.box(u,base+h*.5,.042,ww,h,.122,ebony)
  display(paint,'fan',u,spring,.173,ww,1.098,{outer:arcTop,sx:18,sy:5})
  trim(f,u,spring,.085,ww/2,1.096,.189,.25,pale)
  trim(f,u,spring,.135,ww/2+.135,1.221,.092,.232,stone)
  f.box(u,spring+1.213,.252,.291,.273,.371,pale)
  f.box(u,spring-.179,.146,ww,.349,.224,0x453327)
  if(i===1)sign(w,f,u,spring-.179,.265,ww-.024,.323,2)
  else for(const s of sides)f.box(u+s*.527,spring-.185,.261,.946,.187,.023,0xb99757)
  const short=h-.363
  if(i===1){
    display(paint,'entry',u,base+.045,.136,ww-.09,short-.03,{gain:1.394})
    for(const s of sides){
      f.box(u+s*.897,base+short*.519,.182,.075,short-.058,.22,0x805c3a)
      goodsStand(w,f,paint,u+s*1.066,base,.551,s===1?1:0)
    }
  }else{
    for(const s of sides){
      display(paint,'stationery',u+s*ww*.248,base+.258,.121,ww*.488,short-.262,
        {gain:1.211,mirror:s<0,sx:3,sy:8})
      f.box(u+s*ww*.441,base+short*.521,.157,.05,short-.102,.161,0x825b37)
    }
    for(const v of [0,.498,.983])f.box(u,base+.245+v*(short-.28),.156,ww,.067,.16,bronze)
    f.box(u,base+short*.51,.164,.062,short,.148,0x684d31)
    glass(w,f,u,base+.263,.246,ww-.084,short-.292)
    f.box(u,base+.146,.168,ww,.216,.282,0x594335)
  }
  f.box(u,base+.063,.17,ww+.3,.146,.421,pale)
}

// South Street nos. 7–9. The recesses are cut in city.js. The local +d
// direction faces the pedestrian, so furnishings in the rooms have d < 0.
// No visitor images are embedded. The lettering and woodwork are geometry.
function restaurantMaterials(w){
  if(w.mats.palaceDining)return w.mats.palaceDining
  const canvas=document.createElement('canvas')
  canvas.width=1536;canvas.height=1024
  const g=canvas.getContext('2d')
  let seed=20260207
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  // Each board has its own grain, local ripple, knots, nail marks and tint.
  function timber(x,y,W,H,colour){
    g.save();g.beginPath();g.rect(x,y,W,H);g.clip()
    g.fillStyle=colour;g.fillRect(x,y,W,H)
    const knot=x+W*(.125+.74*rand()),row=y+H*rand()
    for(let i=0;i<H*1.42;i++){
      const h=y+H*rand(),a=x+W*rand()*.93
      const b=Math.min(x+W,a+W*(.15+.65*rand()))
      const s=i%5===0?x:a,t=i%5===0?x+W:b
      const amp=rand()*1.45+.063
      g.beginPath()
      for(let j=0;j<=25;j++){
        const u=s+(t-s)*j/25, k=(h-row)/H
        const v=h+amp*Math.sin(.028*u+h*.155)-17*k*Math.exp(-(((u-knot)/93)**2+k*k*7))
        if(j===0)g.moveTo(u,v)
        else g.lineTo(u,v)
      }
      g.lineWidth=rand()*1.92+.32
      g.strokeStyle=i%2===0?'rgba(32,16,7,.189)':'rgba(255,239,197,.143)';g.stroke()
    }
    for(let i=0;i<4;i++){
      g.beginPath();g.ellipse(knot,row,4+8*i,1+2*i,-.059,0,Math.PI*2)
      g.strokeStyle='#4d321a66';g.lineWidth=.9;g.stroke()
    }
    g.fillStyle='#ffe1ad6f';g.fillRect(x,y,W,2)
    g.fillStyle='#2519099a';g.fillRect(x,y+H-3,W,3)
    g.restore()
  }
  for(let i=0;i<4;i++)timber(0,i*128,1536,128,['#936b4c','#8d6445','#845f45','#966d4e'][i])
  for(let i=0;i<8;i++){
    const x=i%4*312,y=512+Math.floor(i/4)*256
    timber(x,y,312,256,['#d6ac70','#cfa578','#daba88','#c09460','#e4c797','#d6b484','#bc956c','#dab989'][i])
    // Mixed wine-crate stamps, without assigning particular vineyards.
    g.save();g.translate(x+156,y+128);g.rotate(i===1?Math.PI*.5:i===6?-Math.PI*.5:0)
    g.scale(i%2?.85:.94,i%2?.85:.94)
    g.fillStyle=i%3===1?'#7c3c25':'#59442d';g.strokeStyle=g.fillStyle
    g.globalAlpha=.69;g.textAlign='center';g.textBaseline='middle'
    g.font='bold 24px Georgia, serif'
    g.fillText(['RISERVA','VINO','ROSSO','BIANCO','VINO','RISERVA','ROSSO','VINO'][i],0,36)
    g.lineWidth=2.03
    g.beginPath();g.ellipse(0,-29,54,39,0,0,Math.PI*2);g.stroke()
    for(let j=0;j<5;j++)for(let k=0;k<5-j;k++){
      g.beginPath();g.arc((k-(4-j)/2)*12,-49+j*11,5.31,0,Math.PI*2);g.fill()
    }
    for(let j=0;j<3;j++)g.fillRect(-77+15*j,58+j*7,154-30*j,2.4)
    g.restore()
  }
  // The roadside carving is modelled on three sides of a turned bottle.
  timber(1248,512,288,512,'#72502f')
  g.fillStyle='#f2d9a2';g.font='bold 57px Georgia, serif';g.textAlign='center';g.textBaseline='middle'
  for(let i=0;i<7;i++)g.fillText('TRABUXU'[i],1392,568+i*66)
  const wood=new T.CanvasTexture(canvas)
  wood.colorSpace=T.SRGBColorSpace;wood.anisotropy=8
  const labels=new T.MeshStandardMaterial({name:'South Street timber',map:wood,roughness:.82,side:T.DoubleSide})
  const n=128,pixels=new Uint8Array(n*n*4)
  for(let i=0;i<n*n;i++){
    const x=i%n,y=Math.floor(i/n),k=(Math.floor(x/16)%2)+(Math.floor(y/16)%2)
    const thread=(x%2===y%2?.966:1)*(.969+rand()*.031)
    const c=[[252,240,218],[219,136,117],[175,39,32]][k]
    pixels.set([c[0]*thread,c[1]*thread,c[2]*thread,255],4*i)
  }
  const map=new T.DataTexture(pixels,n,n)
  map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(2.29,2.29)
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
  map.generateMipmaps=true;map.anisotropy=8;map.needsUpdate=true
  const checks=new T.MeshStandardMaterial({name:'Checked bistro linen',map,roughness:.94,side:T.DoubleSide})
  const bulb=new T.MeshStandardMaterial({name:'Restaurant bulbs',color:0xffdfa3,emissive:0xffac51,emissiveIntensity:1.28})
  const warm=new T.MeshStandardMaterial({name:'Shelf lighting',color:0xf2b873,emissive:0xb56b23,emissiveIntensity:.57})
  const white=new T.MeshStandardMaterial({name:'Table linen',color:0xf9efe1,roughness:.84,side:T.DoubleSide})
  return w.mats.palaceDining={labels,checks,bulb,warm,white}
}
function woodPrint(f,m,x,y,z,width,height,x0,y0,x1,y1,turn=0){
  const g=new T.PlaneGeometry(width,height),uv=g.attributes.uv
  for(let j=0;j<4;j++){
    uv.setXY(j,(x0+(x1-x0)*uv.getX(j))/1536,1-(y1-(y1-y0)*uv.getY(j))/1024)
  }
  f.solid(x,y,z,g.rotateY(turn),m.labels)
}

// Raised pin, two black lowercase letters and the red tube lettering were
// traced by proportion from the February 2026 view of this particular branch.
function pastaSign(f,u,y,m){
  const width=2.526,dy=.191,ink=0x141821,red=0xe73436
  f.box(u,y+.382,.079,width+.048,.809,.201,0x302218)
  for(let i=0;i<4;i++){
    const row=y+dy*(3.5-i),z=.217+.004*(i%2)
    f.box(u,row,.155,width,dy-.006,.114,0x674931)
    woodPrint(f,m,u,row,z,width-.005,dy-.005,2,i*128+2,1534,i*128+125)
    for(const s of sides)f.ball(u+s*1.202,row,z+.004,.013,.014,.006,0x35281c,6)
  }
  const point=(x,h)=>[(x-347)*.00404,(481-h)*.00404,.252]
  function stroke(points,colour,r=.022){
    const data=points.map(([x,h])=>point(x,h))
    const c=data.map(p=>new T.Vector3(...p))
    const path=c.length===2?new T.LineCurve3(...c):new T.CatmullRomCurve3(c)
    f.solid(u,y,0,new T.TubeGeometry(path,c.length===2?1:3*c.length,r,7,false),colour)
    for(const p of [data[0],data.at(-1)])f.ball(u+p[0],y+p[1],p[2],r,r,r,colour,6)
  }
  stroke([[118,374],[118,444]],ink,.024)
  stroke([[144,444],[144,395]],ink,.023)
  stroke([[144,411],[148,386],[164,375],[181,382],[188,410],[188,446]],ink,.023)
  stroke([[188,411],[193,386],[210,375],[226,385],[232,409],[232,447]],ink,.023)
  stroke([[253,462],[253,379]],red)
  stroke([[253,379],[285,379],[300,386],[303,397],[298,409],[283,416],[253,416]],red)
  function letterA(x,h){
    stroke([[x,h],[x+27,h-68]],red);stroke([[x+27,h-68],[x+54,h]],red)
    stroke([[x+10,h-24],[x+44,h-24]],red)
  }
  letterA(316,449)
  stroke([[434,386],[415,379],[393,383],[385,393],[389,407],[412,414],
    [431,423],[434,437],[426,447],[407,451],[386,444]],red)
  stroke([[450,382],[506,383]],red)
  stroke([[478,383],[478,454]],red)
  letterA(521,455)
  // Rolling pin and turned handles, angled upwards towards the right.
  const ax=u+.231,ay=y+.609,theta=.164
  for(const [offset,length,r] of [[0,.866,.077],[-.543,.216,.025],[.543,.216,.025]]){
    const x=ax+offset*Math.cos(theta),h=ay+offset*Math.sin(theta)
    const shape=new T.CylinderGeometry(r,r,length,12).rotateZ(theta-Math.PI/2)
    f.solid(x,h,.266,shape,ink)
  }
  for(const s of sides)f.ball(ax+s*.579,ay+s*.096,.266,.089,.037,.029,ink,8)
  f.box(u,y+.824,.241,2.947,.091,.434,pale)
  for(let i=-11;i<=11;i++){
    f.ball(u+.119*i,y+.914,.466,.042,.061,.059,pale,7)
    if(i!==11)f.box(u+.119*(i+.5),y+.919,.474,.028,.092,.038,stone,Math.PI/4)
  }
  f.box(u,y+.998,.201,3.122,.124,.618,pale)
  f.box(u,y+1.101,.195,.492,.062,.324,0x5b3b29)
  f.box(u,y+1.191,.287,.062,.182,.137,iron)
  f.box(u,y+1.302,.519,.296,.204,.102,ebony,0,.299)
  f.box(u,y+1.283,.576,.233,.149,.015,0x919395,0,.299)
  f.box(u,y+1.279,.586,.154,.087,.013,0xc1c2b8,0,.299)
  f.box(u,y+1.29,.395,.058,.052,.26,iron)
  tube(f,u,y,.462,[[0,1.294,.023],[.09,1.175,0],[.181,1.145,.015],[.206,1.018,.037]],.009,ebony)
}

function cellar(f,m,u,y,z,width,rows,shift){
  const count=Math.floor(width/.156),dark=0x4d2b1c,oak=0x85512d
  f.box(u,y+.183*rows,z-.119,width,.367*rows,.076,0x331e16)
  for(const s of sides)f.box(u+s*width*.5,y+.181*rows,z,.048,.366*rows+.036,.209,dark)
  for(let j=0;j<=rows;j++){
    const h=y+.366*j
    f.box(u,h,z,width,.037,.227,oak)
    if(j)f.box(u,h-.031,z-.026,width-.051,.011,.119,m.warm)
    if(j===rows)continue
    for(let i=0;i<count;i++){
      const k=i+j*count+shift,x=u+width*((i+.5)/count-.5),z0=z+.013*Math.sin(k*17)
      if((i+j)%7===0){f.box(x,h+.186,z,.021,.351,.199,dark);continue}
      const r=.038+.006*Math.sin(156*k), ht=.186+.016*Math.cos(97*k)
      const glass=[0x40321b,0x513121,0x2b4235,0x573325,0x342822][k%5]
      // Profile includes a heavy bottom, shoulder and neck, all in one draw.
      const p=[[r,0],[r,ht],[r*.413,ht+.039],[r*.413,ht+.109],[0,ht+.109]]
      f.solid(x,h+.019,z0,new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),6),glass)
      f.column(x,h+.097,z0,r+.001,r+.002,.084,[0xe3ce9f,0xaf8549,0xe9ddba,0x832522][k%4],6)
      if(k%3===1)f.box(x,h+.105,z0+r,.038,.022,.008,0x752414)
      if(k%2===1)f.column(x,h+ht+.119,z0,r*.446,r*.449,.026,0xcd8355,6)
    }
  }
}

function room(w,f,m,u,y,width,depth,H,pasta,index=0){
  const dark=pasta?0x473022:0x37241b,timber=pasta?0x734526:0x593322,z=-depth*.5
  // Floor, side returns, timber dado, stone bond, ceiling and back wall.
  f.box(u,y+.044,z,width+.034,.098,depth+.038,0x8c7355)
  f.box(u,y+.054,.1,width+.197,.119,.38,stone)
  f.box(u,y+H-.027,z,width+.04,.087,depth+.023,dark)
  f.box(u,y+H/2,-depth+.031,width,H,.079,0x65412c)
  for(let i=0;i<7;i++){
    const x=u+width*((i+.5)/7-.5)
    f.box(x,y+.094,z,width/7-.007,.008,depth,[(pasta?0xbca58c:0x86685b),pasta?0xb7a38c:0x9c7961][i%2])
    f.box(x,y+H-.08,z,width/7-.015,.042,depth,[dark,timber,0x69442d][(i+index)%3])
  }
  for(const s of sides){
    const x=u+s*(width/2-.019)
    f.box(x,y+H*.5,z,.069,H,depth+.071,pasta?0xb0926e:0x71533d)
    for(let j=0;j<10;j++)for(let i=0;i<6;i++){
      const pos=-depth*(i+.5)/6
      const dz=(j%2===0?.023:-.023)*Math.cos(i)
      f.box(x-s*.034,y+1.219+j*.221,pos+dz,.036,.213,depth/6-.012,
        (pasta?[0xe7cfa3,0xecd8b0,0xddc69c,0xd6bf9d]:[0xb8aa9e,0xb2a399,0xbeb1a5,0xada196])[(i+7*j+s+4)%4])
    }
    f.box(x-s*.043,y+.602,z,.069,1.057,depth,dark)
    for(let j=0;j<10;j++)f.box(x-s*.079,y+.573,-depth*(j+.5)/10,.045,.89,depth/10-.025,timber)
    f.box(x-s*.075,y+1.126,z,.108,.086,depth,0x9e6941)
    f.box(x-s*.089,y+.169,z,.109,.143,depth,dark)
    for(let j=0;j<3;j++){
      const d=-depth*(j+.45)/3,xx=u+s*width*.304
      f.column(xx,y+H-.117,d,.088,.079,.037,ebony,10)
      f.column(xx,y+H-.138,d,.064,.064,.012,m.bulb,10)
    }
  }
  // Trabuxu has a service counter facing one opening and portraits on
  // the vermilion return. Keep the other bay open to the dining tables.
  const rear=-depth+.176
  if(pasta||index===0){
    const span=pasta?width-.189:width*.63,x=u+(pasta?0:-.487)
    f.box(x,y+.617,rear,span,1.048,.277,timber)
    f.box(x,y+1.149,rear+.078,span+.032,.067,.473,0xa77646)
    cellar(f,m,x,y+1.225,rear,span-.073,pasta?4:3,index*7)
    f.box(x,y+(pasta?2.721:2.342),rear,span,.081,.366,dark)
    if(pasta){
      for(const side of sides){
        const a=x+.992*side
        f.box(a,y+1.937,rear+.133,.088,1.612,.139,0x92582f)
        for(let j=0;j<4;j++)f.column(a,y+2.832,rear+j*.064,.078,.071,.225,0xc3945f,9)
      }
    }else{
      // Recessed, lit glass deli case with three trays.
      const a=u-.878
      f.box(a,y+.846,-1.935,1.356,1.487,.197,0x46301d)
      for(let j=0;j<3;j++){
        const h=y+.551+j*.271
        f.box(a,h,-1.784,1.263,.031,.418,m.white)
        for(let i=-4;i<=4;i++)f.ball(a+i*.123,h+.072,-1.699,.072,.052,.069,
          [0xa79b5c,0xc4a559,0xbf7051,0xb75d39,0x6e8139][(j*3+i+7)%5],8)
        f.box(a,h+.217,-1.683,1.267,.013,.028,m.bulb)
      }
      for(const s of sides)f.box(a+s*.637,y+.914,-1.584,.034,.969,.044,bronze)
      f.box(a,y+1.418,-1.682,1.308,.066,.382,bronze)
      glass(w,f,a,y+.511,-1.568,1.229,.875)
    }
  }
  if(!pasta){
    const x=u+(index?0:1.111),span=index?3.19:.938
    f.box(x,y+1.837,rear-.058,span,3.319,.063,index?0x882c23:0xbfa98f)
    // The framed street views are stand-ins for pictures visible in the room.
    const photos=['rs-arcade','pf-front','rc-east','rc-west','rs-palace']
    for(let i=0;i<(index?5:1);i++){
      const a=x+(index?(i-2)*.534:0),h=y+1.712+.32*(i%2),W=i%2?.403:.471
      f.box(a,h,rear+.029,W,.652,.092,0x352522)
      f.box(a,h,rear+.081,W-.055,.599,.032,0xead8b5)
      surface(f,[photos[i],1,1,[.32,.14,.689,.14,.689,.685,.32,.685]],a,h-.25,rear+.102,W-.123,.482)
    }
    if(index){
      f.box(u,y+.551,rear+.262,3.022,.787,.346,0x49352c)
      f.box(u,y+.487,rear+.443,3.066,.109,.498,0x764337)
      setting(w,f,m,u-.807,y+.094,-1.679,true)
    }
  }
  for(const s of sides){
    const x=u+s*width*(pasta?.278:.259),d=-depth*(s>0?.59:.342),drop=pasta?.239:s<0?.592:.825
    f.column(x,y+H-drop/2,d,.011,.011,drop,ebony,6)
    f.column(x,y+H-drop-.038,d,.04,.052,.093,bronze,8)
    f.ball(x,y+H-drop-.149,d,pasta?.061:.111,pasta?.059:.126,pasta?.061:.111,m.bulb,10)
  }
}

// All angles are in façade space. The front edge of a pavement table stays
// behind the clear walking line even when its chairs are pulled out.
function bentwood(f,x,y,d,side,red){
  const finish=red?0x632023:0x231d1a
  f.column(x,y+.447,d,.196,.207,.069,finish,12)
  for(const a of sides)for(const b of sides)f.box(x+.126*a,y+.211,d+.126*b,.032,.416,.032,ebony,.115*a,-.116*b)
  const X=side*.214
  tube(f,x,y,d,[[.154*side,.443,-.15],[X,.748,-.196],[X,.875,-.128],[X,.913,0],[X,.875,.128],
    [X,.748,.196],[.154*side,.443,.15]],.023,finish)
  if(red)f.box(x+X,y+.731,d,.061,.272,.337,0x762d2d)
  else tube(f,x,y,d,[[X,.452,-.109],[X,.633,-.124],[X,.759,0],[X,.633,.124],[X,.452,.109]],.014,finish)
}

function setting(w,f,m,x,y,d,checked,exterior=false){
  const width=exterior?.58:.664,h=.757,cloth=checked?m.checks:m.white
  f.column(x,y+.04,d,.208,.251,.053,ebony,10)
  f.column(x,y+.387,d,.044,.064,.679,ebony,8)
  f.box(x,y+h-.025,d,width,.059,width,cloth)
  if(checked){
    // Loose red gingham falls over each edge, with the corners hanging lower.
    for(let j=0;j<4;j++){
      const p=[],uv=[],ids=[]
      for(let i=0;i<=12;i++){
        const t=i/12,a=width*(t-.5),hem=.154+.113*(2*t-1)**4+.011*Math.sin(12*t)
        p.push(a,0,width/2,a,-hem,width/2+.03+.013*Math.sin(19*t))
        uv.push(t,1,t,1-hem/width)
        const k=2*i
        if(i<12)ids.push(k,k+1,k+2,k+2,k+1,k+3)
      }
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(p,3))
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      g.setIndex(ids);g.computeVertexNormals();g.rotateY(j*Math.PI/2)
      f.solid(x,y+h+.002,d,g,cloth)
    }
  }
  for(const s of sides){
    bentwood(f,x+s*(width/2+.193),y,d,s,!checked)
    f.column(x+s*.162,y+h+.013,d,.112,.087,.019,m.white,11)
    f.column(x+s*.155,y+h+.063,d+.165,.033,.025,.111,0xb5b8aa,7)
  }
  f.column(x,y+h+.109,d-.023,.028,.038,.216,0x504931,7)
  f.column(x,y+h+.238,d-.023,.013,.029,.046,bronze,7)
  if(exterior)w.block(...f.at(x,d),width+1.03,.624,f.yaw)
}

function trailing(f,u,h,d){
  const colours=[0x30451b,0x637331,0x7f8c38,0x42542b]
  f.column(u,h,d,.168,.111,.173,0x493626,8)
  for(const s of sides)f.box(u+s*.098,h+.201,d,.009,.319,.011,iron,.336*s)
  // Each strand has a slightly different drop and alternates leaves along a stem.
  for(let j=0;j<7;j++){
    const a=j*2.4,l=.31+.144*(j%3),x=Math.cos(a),z=Math.sin(a)
    const path=[[x*.07,.063,z*.072],[x*.19,.024,z*.17],[x*.223,-l*.44,z*.191],[x*.182,-l,z*.21]]
    tube(f,u,h,d,path,.007,0x3f4924)
    for(let i=0;i<6;i++){
      const t=i/5,leaf=new T.SphereGeometry(1,7,5).scale(.053,.087,.012)
      const v=leaf.attributes.position
      for(let k=0;k<v.count;k++){
        const h=v.getY(k)/.087
        v.setX(k,v.getX(k)*(.89+.382*h))
        v.setZ(k,v.getZ(k)+.015*h*h+.006*Math.sin(k))
      }
      leaf.computeVertexNormals()
      leaf.rotateZ((i%2?.71:-.91)+.27*x);leaf.rotateY(a+t)
      f.solid(u+x*(.161+.042*Math.sin(t*4))+(i%2?.026:-.029),
        h+.056-t*l,d+z*(.141+.069*t),leaf,colours[(i+j)%4])
    }
  }
}

function heater(f,u,y,d,m){
  f.box(u,y,d,.713,.144,.171,0x93928c)
  f.box(u,y,d+.091,.669,.115,.037,0x201c19)
  for(const s of sides){
    f.box(u,y+s*.021,d+.114,.608,.013,.016,m.warm)
    f.box(u+s*.368,y,d,.042,.163,.182,ebony)
    f.box(u,y+s*.057,d+.135,.696,.015,.021,iron)
  }
  for(let i=-7;i<=7;i++)f.box(u+i*.042,y,d+.134,.009,.112,.016,ebony)
}

function pastaCounter(f,u,y){
  const timber=0xc09562
  f.box(u,y+.48,-.971,.734,.947,1.668,0x8f5d37)
  f.box(u,y+.967,-.97,.815,.082,1.756,0xc08751)
  for(let i=-3;i<=3;i++)f.box(u+i*.102,y+.527,-.132,.09,.789,.064,timber)
  for(let i=0;i<3;i++){
    const z=-.375-i*.399,base=y+1.007+i*.137
    f.box(u,(y+.987+base)*.5,z,.678,base-y-.965,.362,0xaa7041)
    for(const s of sides){
      f.box(u+s*.349,base+.092,z,.039,.186,.377,0xf0c584)
      for(let j=0;j<2;j++)f.box(u,base+.041+j*.066,z+s*.18,.683,.054,.021,timber)
    }
    // Nest shapes vary in colour and diameter across the tiered counter.
    for(let k=0;k<8;k++){
      const x=u+(k%4-1.5)*.154,zz=z+(k<4?-.069:.069)
      for(let j=0;j<3;j++){
        const nest=new T.TorusGeometry(.058-j*.008,.0145,4,8)
        nest.rotateX(Math.PI/2+.145*Math.cos(k*17));nest.rotateZ(j*.135)
        f.solid(x,base+.115+j*.023,zz,nest,[0xefc449,0xf8d878,0xe5ab4e][(i+j)%3])
      }
    }
    f.box(u+.228,base+.229,z,.012,.214,.013,0x976a3b)
    f.box(u+.228,base+.349,z,.184,.079,.024,0xe47726,0,-.2)
    f.box(u+.228,base+.349,z+.017,.117,.011,.003,0x884821)
    f.box(u+.228,base+.349,z,.258,.022,.028,0xea882b)
  }
}
function greyParasol(w,f,u,y,d,s){
  // Two open umbrellas flank the sightline of the 2026 street photograph.
  const top=y+2.716,r=.857
  f.column(u,y+.047,d,.191,.23,.094,0x555553,8)
  f.column(u,y+1.381,d,.019,.029,2.662,0x92918a,8)
  for(let i=0;i<8;i++){
    const a=(i+s*.299)*Math.PI/4
    const panel=new T.CylinderGeometry(.056,r,.344,1,1,true,a,Math.PI/4)
    f.solid(u,top-.184,d,panel,[0xdddcd4,0xc6c6bf,0xd2d2cc,0xd9d8d4][i%4])
    f.solid(u,top-.401,d,new T.CylinderGeometry(r,r+.014,.097,1,1,true,a,Math.PI/4),0xc4c3bd)
    tube(f,u,top-.014,d,[[0,0,0],[.411*Math.sin(a),-.181,.411*Math.cos(a)],
      [r*Math.sin(a),-.352,r*Math.cos(a)]],.01,0x9d9c96)
  }
  f.column(u,top,d,.043,.088,.079,0xb5b5b1,8)
  w.block(...f.at(u,d),.441,.441,f.yaw)
}

function imPasta(w,f,paint,u){
  const m=restaurantMaterials(w),b=f.grade(u),width=2.501,H=3.52
  room(w,f,m,u,b,width,3.6,H,true)
  lintel(f,paint,u,b,b+H+.771,width)
  pastaSign(f,u,b+H,m)
  for(const s of sides){
    const x=u+s*1.206
    f.box(x,b+H*.5,.033,.116,H,.232,0x392a20)
    f.box(x,b+1.701,-.237,.143,3.298,.396,0x422c20)
    f.box(x,b+1.739,-.193,.167,2.995,.037,0x7f5a39)
    heater(f,u+s*.777,b+H-.217,.128,m)
    trailing(f,u+s*.946,b+H-.446,.169)
    greyParasol(w,f,u+s*1.468,b,1.304,s)
  }
  f.box(u,b+H-.074,.082,width+.037,.176,.295,0x271e19)
  f.box(u,b+H-.247,-.035,.784,.216,.075,0x302b24)
  f.box(u,b+H-.354,.032,width,.058,.188,0x261d16)
  sign(w,f,u-width*.5-.133,b+1.946,.389,.144,.159,4)
  pastaCounter(f,u-.737,b+.094)
  setting(w,f,m,u+.285,b+.092,-2.006,false)
  // Small white tables stand below the two pale canopies at the edges.
  for(const s of sides)setting(w,f,m,u+s*1.277,b,.881,false,true)
}

function hangingBottle(f,m,u,y){
  const d=.362
  f.box(u,y+1.178,.282,.076,.073,.523,iron)
  f.box(u,y+1.093,.147,.143,.435,.195,iron)
  f.box(u,y+.992,.222,.037,.06,.347,iron,0,-.477)
  f.column(u,y+1.017,d,.022,.024,.271,iron,7)
  const shape=[[0,0],[.151,.004],[.167,.026],[.167,.577],[.159,.621],[.071,.722],
    [.049,.876],[.063,.899],[.062,.934],[0,.934]]
  f.solid(u,y,d,new T.LatheGeometry(shape.map(p=>new T.Vector2(...p)),16),0x664021)
  // Carved vertical letters follow the turned surface, visible on approach
  // from both ends of the street and from the opposite pavement.
  for(const a of [-Math.PI/2,0,Math.PI/2]){
    const face=new T.CylinderGeometry(.169,.169,.556,8,1,true,a-.55,1.1)
    const uv=face.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,(1324+uv.getX(i)*137)/1536,1-(1017-uv.getY(i)*493)/1024)
    f.solid(u,y+.298,d,face,m.labels)
  }
  for(const [h,r] of [[.041,.17],[.526,.183],[.596,.176],[.872,.067]])
    f.column(u,y+h,d,r,r,.032,0x54341f,16)
  f.ball(u,y+1.563,.437,.216,.211,.216,0x24221d,12)
  f.box(u,y+1.563,.187,.082,.092,.285,iron)
  f.column(u,y+1.399,.442,.129,.108,.033,m.bulb,9)
}

// The paired entrances have dark-red reveals, reclaimed wine-case fronts
// and a single carved bottle at the right-hand jamb of the second shop.
function bistro(w,f,paint,u,course,index){
  const m=restaurantMaterials(w),b=f.grade(u),H=3.45,width=3.371,head=b+H
  const red=0x9a241f,edge=0x671b17
  room(w,f,m,u,b,width,2.7,H,false,index)
  lintel(f,paint,u,b,head+.813,width)
  for(const s of sides){
    const x=u+s*(width*.5-.052)
    display(paint,'volute',x+s*.191,head+.461,.467,.345,.358,{gain:1.1,mirror:s<0})
    f.box(x,b+H/2,.063,.143,H,.283,red)
    f.box(x-s*.061,b+H/2,-.193,.069,H,.377,edge)
    for(let i=0;i<4;i++){
      f.box(x-s*.09,b+1.711,-.102-i*.062,.098,3.284,.053,i%2?red:edge)
    }
    // Folded timber doors reveal the full width of the two openings.
    f.box(x-s*.114,b+.841,-.209,.072,1.226,.308,red)
    f.box(x-s*.159,b+1.313,-.13,.039,.317,.043,bronze)
  }
  f.box(u,head+.386,.12,width+.127,.91,.206,red)
  f.box(u,head-.107,.046,width,.17,.275,edge)
  f.box(u,head+.803,.185,width+.081,.078,.264,red)
  const usable=width-.127
  for(let row=0;row<2;row++){
    const n=row===index?6:7,ww=usable/n
    for(let i=0;i<n;i++){
      const x=u+ww*(i-(n-1)/2),k=(i+row*3+index*5)%8,yy=head+.204+row*.339
      const sx=k%4*312,sy=512+Math.floor(k/4)*256
      f.box(x,yy,.232,ww-.009,.329,.065,0x734b30)
      woodPrint(f,m,x,yy,.268,ww-.019,.319,sx+3,sy+3,sx+309,sy+253)
    }
  }
  f.box(u,b+.055,.159,width+.148,.103,.391,edge)
  const s=index?1:-1
  setting(w,f,m,u+s*.481,b+.092,-1.329,true)
  setting(w,f,m,u+s*.591,b,1.022,true,true)
  // A single suspended carving occupies the *shared* pier in the
  // visitor photograph, between the two wine-case panels.
  if(!index){
    const x=(southBays[6]+southBays[7])/2
    hangingBottle(f,m,x,b+1.983)
    f.box(x-.313,b+1.462,.172,.166,.223,.125,0x67818a)
    f.box(x-.313,b+1.584,.178,.187,.059,.149,iron)
    f.box(u-2.187,b+1.663,.148,.649,1.008,.113,0x352522)
    display(paint,'menu',u-2.187,b+1.224,.211,.574,.864)
  }else{
    const x=u+width*.5+.392
    f.box(x,b+1.482,.127,.417,.602,.061,0xa88041)
    sign(w,f,x,b+1.618,.166,.398,.134,10)
    for(let i=0;i<5;i++)f.box(x,b+1.482-i*.045,.166,.252-Math.sin(i*4)*.078,.009,.009,0x745431)
  }
  // The corrugated grey metal hood projects just past the cornice.
  f.box(u,head+1.274,.327,width+.744,.024,.72,0x616466,0,.145)
  for(let j=-17;j<=17;j++)f.box(u+.114*j,head+1.287,.327,.042,.03,.725,0x75797a,0,.145)

}

// A small four-sided postcard spinner. Its cards sample photographs already
// in the project. Each print has a white border and sits behind a wire lip.
function spinner(w,f,u,y,d){
  const metal=0x625950,white=0xefe7d7
  const views=['rs-palace','rc-east','ss-opera25','rs-arcade','rc-grech','pf-front','gatePhoto','rc-west']
  f.column(u,y+.057,d,.227,.245,.075,metal,10)
  f.column(u,y+.964,d,.016,.022,1.873,metal,7)
  f.box(u,y+1.031,d,.291,1.452,.297,0x44392b)
  f.box(u,y+1.798,d,.402,.044,.412,white)
  for(const dir of sides){
    f.box(u+dir*.17,y+1.039,d,.015,1.544,.365,metal)
    f.box(u,y+1.039,d+dir*.17,.368,1.544,.016,metal)
    for(let j=0;j<10;j++){
      const h=y+.331+.144*j
      f.box(u,h,d+dir*.212,.409,.014,.016,metal)
      f.box(u+dir*.212,h,d,.016,.014,.412,metal)
      for(let column=0;column<2;column++){
        const x=(column-.5)*.186,index=(column*3+j+(dir>0?2:5))%views.length
        const face=new T.PlaneGeometry(.171,.121)
        const side=new T.PlaneGeometry(.171,.121)
        if(dir<0)face.rotateY(Math.PI)
        side.rotateY(dir*Math.PI/2)
        f.box(u+x,h+.046,d+dir*.178,.183,.136,.03,white)
        f.box(u+dir*.178,h+.046,d+x,.03,.136,.183,white)
        f.solid(u+x,h+.046,d+dir*.197,face,views[index])
        f.solid(u+dir*.197,h+.046,d+x,side,views[(index+2)%views.length])
      }
    }
  }
  w.block(...f.at(u,d),.459,.459,f.yaw)
}

function tote(f,u,y,d,navy,scale=1){
  const ink=navy?0x132946:0xd5bc8c,canvas=navy?0x1e3957:0xf0d6a2
  const width=.348*scale,h=.37*scale
  // Curved fabric seams, the loop handles and printed eight-pointed cross
  // remain in profile when passing the stands from either side.
  f.box(u,y+h*.5,d,width*.95,h,.087,ink)
  const panel=new T.PlaneGeometry(width,h,8,6),p=panel.attributes.position
  for(let i=0;i<p.count;i++){
    const t=p.getX(i)/width+.5,s=p.getY(i)/h+.5
    p.setX(i,p.getX(i)*(.961+.065*s))
    p.setY(i,p.getY(i)-.009*scale*s*Math.sin(t*Math.PI))
    p.setZ(i,scale*(.011*Math.sin(Math.PI*t)+.0035*Math.sin(7*Math.PI*t+s)))
  }
  panel.computeVertexNormals()
  f.solid(u,y+h*.5,d+.046,panel,canvas)
  tube(f,u,y+h,d+.031,[[-.092*scale,-.04,0],[-.085*scale,.125*scale,0],
    [0,.174*scale,0],[.085*scale,.125*scale,0],[.092*scale,-.04,0]],.011*scale,ink)
  for(const s of sides)f.box(u+s*.091*scale,y+h-.035,d+.062,.022*scale,.067*scale,.011,ink)
  if(navy){
    // Four notched arms taper towards a common centre.
    const r=.131*scale
    for(let j=0;j<4;j++){
      const arm=new T.Shape([new T.Vector2(0,0),new T.Vector2(-.42*r,r),
        new T.Vector2(0,.721*r),new T.Vector2(.42*r,r)])
      f.solid(u,y+h*.45,d+.063,new T.ShapeGeometry(arm).rotateZ(j*Math.PI*.5),0xfffdf3)
    }
  }else{
    // Fine lines suggest the little gallery and shutters printed on canvas.
    const line=0x725139
    const draw=(x,t,a,b,c=line)=>f.box(u+x*scale,y+t*scale,d+.064,a*scale,b*scale,.005,c)
    for(const t of [.082,.098,.231,.244])draw(0,t,.246,.008)
    for(let k=-2;k<=2;k++)draw(k*.051,.162,.006,.134)
    for(const t of [.124,.187])draw(0,t,.202,.006)
    for(const s of sides){
      draw(s*.086,.061,.018,.033)
      draw(s*.077,.253,.05,.009,0xa43c2e)
    }
    f.solid(u,y+.249*scale,d+.065,new T.TorusGeometry(.045*scale,.004,4,12,Math.PI),0x8a3627)
  }
}

function souvenirStand(w,f,u,b,d,invert){
  const ivory=0xf0e5cb
  f.box(u,b+.092,d,.57,.124,.361,ivory)
  f.box(u,b+.809,d,.509,1.386,.132,ivory)
  for(const s of sides)f.box(u+s*.245,b+.841,d+.037,.03,1.452,.127,0xfff5df)
  for(let i=0;i<2;i++){
    const h=b+.194+i*.666
    f.box(u,h+.556,d+.087,.418,.026,.065,0x9f8259)
    tote(f,u,h,d+.157,i===invert,1.09)
  }
  for(const s of sides){
    f.box(u+s*.212,b+.998,d+.106,.052,.099,.021,0xb13324)
    f.box(u+s*.212,b+.998,d+.121,.008,.073,.008,ivory)
    f.box(u+s*.212,b+1.008,d+.121,.039,.009,.008,ivory)
  }
  f.box(u,b+1.524,d,.575,.059,.396,ivory)
  for(let i=0;i<3;i++){
    const straw=[0xc49c58,0xf1d192,0xe1b976][(i+invert)%3],y=b+1.566+i*.036
    f.column(u,y,d,.207,.223,.03,straw,14)
    if(i===2){
      f.column(u,y+.076,d,.099,.128,.129,straw,12)
      f.column(u,y+.045,d,.122,.129,.039,invert?0x203650:0xa02e22,12)
    }
  }
  w.block(...f.at(u,d+.027),.589,.456,f.yaw)
}

function galea(w,f,paint,u,course){
  const base=f.grade(u),head=course-1.637,width=2.684
  const h=head-base,frame=0x372820,top=h-.604
  lintel(f,paint,u,base,head,width)
  f.box(u,base+h*.5,.037,width,h,.103,frame)
  f.box(u,head-.268,.172,width+.068,.57,.331,frame)
  sign(w,f,u,head-.267,.344,width-.022,.494,0)
  f.box(u,head-.569,.172,width+.175,.073,.469,frame)
  // The vertical souvenir sign faces the street on the right jamb of No. 6.
  const jamb=u+width*.5+.153
  f.box(jamb,base+1.787,.408,.28,2.154,.116,0xa0261d)
  sign(w,f,jamb,base+1.787,.473,2.114,.243,1)
  sign(w,f,jamb,base+3.041,.41,.172,.166,13)
  display(paint,'entry',u,base+.063,.108,1.082,top-.052,{gain:1.234})
  for(const s of sides){
    const x=u+s*.936
    f.box(u+s*.551,base+top*.5,.15,.069,top,.215,frame)
    f.box(u+s*1.311,base+top*.5,.151,.056,top,.234,frame)
    display(paint,s===1?'silver':'cards',x,base+.186,.121,.676,top-.244,{gain:1.091,sx:3,sy:5})
    for(let i=0;i<4;i++){
      const y=base+.167+.589*i
      f.box(x,y,.172,.697,.038,.175,0x88593b)
      if(i>0)f.box(x,y-.028,.196,.638,.017,.022,caseLight(w))
    }
    f.box(x,base+top-.079,.2,.713,.021,.038,caseLight(w))
    glass(w,f,x,base+.139,.266,.704,top-.207)
  }
  f.box(u,base+.047,.145,width+.291,.136,.448,pale)
  spinner(w,f,u-1.391,base,.782)
  souvenirStand(w,f,u-.766,base,.904,1)
  souvenirStand(w,f,u+.969,base,.826,0)
}

// Antiquities behind the two skinny display cabinets flanking Manon's doors.
function cabinet(w,f,u,b,s){
  const metal=0xb09461, oak=0x44332d
  f.box(u,b+1.377,.153,.563,2.392,.173,oak)
  for(const side of sides)f.box(u+.281*side,b+1.359,.263,.038,2.487,.239,metal)
  for(let i=0;i<4;i++)f.box(u,b+.348+i*.578,.276,.569,.026,.227,0xb7bbae)
  // Camera body, rangefinder, lens and leather strap.
  const cam=b+(s<0?1.609:.461)
  f.box(u,cam,.291,.298,.166,.121,ebony)
  f.box(u,cam+.094,.301,.297,.041,.109,0x9f9787)
  f.box(u+.066,cam+.129,.302,.071,.037,.091,ebony)
  f.solid(u,cam,.369,new T.CylinderGeometry(.071,.078,.049,12).rotateX(Math.PI/2),iron)
  f.solid(u,cam,.401,new T.TorusGeometry(.054,.009,4,12),metal)
  // Brass balance on a raised plinth.
  const cy=b+.956
  f.box(u,cy,.291,.271,.04,.142,metal)
  f.column(u,cy+.158,.306,.013,.026,.302,metal,7)
  f.box(u,cy+.31,.311,.451,.017,.018,metal,0,.058)
  for(const side of sides){
    const x=u+side*.172
    f.column(x,cy+.129+side*.012,.308,.083,.051,.039,metal,10)
    for(const k of sides)f.box(x+k*.027,cy+.22+side*.012,.308,.008,.152,.009,metal,k*.315)
  }
  const basket=b+(s<0?.443:1.592)
  f.column(u,basket,.312,.171,.143,.155,0xb08957,9)
  for(let i=0;i<3;i++)f.column(u,basket-.026+.059*i,.312,.156+i*.011,.157+i*.011,.013,0x89613d,9)
  tube(f,u,basket,.305,[[-.148,.06,0],[-.089,.203,0],[.079,.203,0],[.148,.06,0]],.011,0xbe975f)
  glass(w,f,u,b+.224,.482,.569,2.369)
}

function terraceSeat(w,f,u,y,d,side){
  const rose=0xca9986,edge=0xb48473
  const centre=u+side*.556
  f.column(centre,y+.456,d,.208,.207,.032,rose,15)
  for(const a of sides)for(const t of sides)f.box(centre+a*.123,y+.219,d+t*.123,.022,.448,.022,edge,a*.123,-t*.095)
  const back=[]
  for(let i=0;i<=12;i++){
    const angle=Math.PI*i/12,cs=Math.cos(angle),sn=Math.sin(angle)
    const p=[side*(.106+.174*sn),.53+.379*sn,.222*cs]
    back.push(p)
    tube(f,centre,y,d,[[side*(.085+.086*sn),.457,.177*cs],[p[0]*.89,.49+sn*.164,.219*cs],p],.0073,rose)
  }
  tube(f,centre,y,d,back,.017,edge)
  w.block(...f.at(centre,d),.468,.468,f.yaw)
}
function seating(w,f,u,y,d){
  f.column(u,y+.037,d,.233,.238,.065,ebony,16)
  f.column(u,y+.397,d,.034,.057,.679,ebony)
  f.column(u,y+.734,d,.357,.357,.043,0xac8b55,20)
  f.column(u,y+.761,d,.344,.342,.018,0x232120,20)
  f.column(u+.098,y+.823,d-.082,.04,.033,.107,0xe6e1ce,8)
  w.block(...f.at(u,d),.669,.661,f.yaw)
  for(const s of sides)terraceSeat(w,f,u,y,d,s)
  const ivory=0xece4d4
  f.column(u,y+1.768,d,.021,.028,2.04,bronze,8)
  f.column(u,y+2.573,d,.142,1.092,.416,ivory,10)
  f.column(u,y+2.327,d,1.093,1.097,.106,ivory,10)
  f.column(u,y+2.811,d,.041,.156,.081,ivory,10)
  for(let j=0;j<10;j++){
    const a=j*Math.PI/5
    tube(f,u,y+2.35,d,[[0,.393,0],[.56*Math.cos(a),.183,.56*Math.sin(a)],
      [1.087*Math.cos(a),0,1.087*Math.sin(a)]],.012,0xb29b73)
  }
}
function manon(w,f,paint,u,course){
  const y=f.grade(u),head=course-1.664,h=head-y,width=3.27
  const sage=0x586252, metal=0xbe995c
  lintel(f,paint,u,y,head,width)
  f.box(u,y+h*.5,.051,width,h,.159,sage)
  display(paint,'wine',u,y+.141,.153,1.907,h-.864,{gain:1.174})
  for(const s of sides){
    const x=u+s*1.297
    cabinet(w,f,x,y,s)
    f.box(x,y+.159,.308,.604,.301,.279,sage)
    f.box(u+s*.951,y+h*.421,.209,.092,h-.581,.218,sage)
    f.box(u+s*.049,y+h*.421,.221,.074,h-.578,.201,sage)
    f.box(u+s*.481,y+.178,.21,.864,.243,.154,metal)
    f.box(u+s*.197,y+1.193,.326,.134,.552,.053,metal)
    f.box(u+s*.199,y+1.198,.37,.042,.348,.058,bronze)
    glass(w,f,u+s*.482,y+.309,.241,.826,h-1.025)
    litSconce(f,u+s*1.795,y+2.894)
    for(const t of [-1,1])f.box(x+t*.321,y+h*.416,.294,.06,h-.602,.297,sage)
  }
  f.box(u,head-.31,.324,width+.047,.636,.356,sage)
  sign(w,f,u,head-.313,.51,width-.052,.542,3)
  f.box(u,head-.657,.341,width+.138,.087,.423,sage)
  f.box(u,y+.059,.213,width+.353,.123,.631,pale)
  sign(w,f,u+.474,y+1.946,.277,.367,.149,12)
  sign(w,f,u-1.792,y+1.865,.39,.145,.151,5)
  // Leafy pots, angled menu and the two pink wire chairs stay tight to the wall.
  plant(w,f,u+1.983,y)
  const m=u+1.324,d=.883
  f.column(m,y+.033,d,.182,.203,.052,ebony,10)
  f.column(m,y+.541,d,.026,.033,1.04,ebony,8)
  f.box(m,y+1.159,d,.51,.673,.062,ebony,0,-.366)
  // The cabinet and pavement menu belong to Manon. Do not put the name
  // of an unrelated bar from the older menu photograph on this board.
  f.solid(m,y+1.16,d+.036,new T.PlaneGeometry(.443,.563).rotateX(-.366),0xe3d8bc)
  for(let i=-7;i<=7;i++){
    const v=i*.031
    f.box(m,y+1.147+v,d+.048-.383*v,i%5?.249+.043*Math.cos(i):.119,i%5?.005:.012,.004,i%5?0x797461:sage,0,-.366)
  }
  w.block(...f.at(m,d),.433,.391,f.yaw)
  seating(w,f,u-1.197,y,1.164)
}

// The two oblique views down South Street and the street numbers put ABC
// before C. Galea, despite the displaced point for ABC in the OSM extract.
export function palaceSide(w,f,top){
  const paint=sheet(w,f),course=top-13.984
  f.box(f.L/2,course-.392,.072,f.L,.122,.249,pale)
  for(const u of [.623,f.L-.624]){
    const y=f.grade(u)
    rusticatedPier(f,paint,u,y,course-.259,1.104)
    for(let i=0;i<7;i++)for(const side of sides){
      display(paint,'quoins',u+side*.309,y+.621+i*(course-y-1.222)/7,.287,.381,.22,{gain:1.118,sx:2,sy:1})
    }
  }
  const [,,,,giftShop,pasta,bistroA,bistroB,no10,corner]=southBays
  // Two glazed café windows, then no. 3, then ABC under its oval blade.
  for(const x of [2.219,4.082]){
    const b=f.grade(x),head=course-2.127
    lintel(f,paint,x,b,head,1.356)
    giorgio(w,f,x,b,head,1.356,false)
  }
  const cabinet=f.grade(.718)
  for(const h of [.487,1.265]){
    f.box(.718,cabinet+h,.424,.687,.742,.319,0x777b74)
    f.box(.718,cabinet+h,.597,.637,.693,.045,0x9c9f98)
    f.box(.928,cabinet+h,.633,.027,.132,.034,iron)
    for(let j=0;j<4;j++)f.box(.67,cabinet+h+.156+j*.026,.623,.384,.011,.012,0x535957)
  }
  w.block(...f.at(.718,.417),.716,.476,f.yaw)
  giorgioTable(w,f,3.137,f.grade(3.137))
  kebabFactory(w,f,paint,southBays[1],course)
  for(let i=2;i<4;i++)stationers(w,f,paint,southBays[i],course,i-1)
  abcBlade(f,paint,8.697,course-1.042)
  galea(w,f,paint,giftShop,course)
  imPasta(w,f,paint,pasta)
  bistro(w,f,paint,bistroA,course,0)
  bistro(w,f,paint,bistroB,course,1)
  sideDoor(f,paint,no10,f.grade(no10),course-.274)
  manon(w,f,paint,corner,course)
  const y=f.grade(1.173)
  f.box(1.173,y+3.834,.257,1.359,.582,.187,pale)
  f.tile(1.173,y+3.579,.359,1.262,.511,6,1)
}
