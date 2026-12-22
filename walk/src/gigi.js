import * as T from 'three'
import {glass} from './storefront.js'
import {annaFrame,annaDoor,annaWire,annaPipe,annaUnit,annaGrate,annaRail} from './annaStreet.js'
import {arc,crown} from './merchantsStone.js'

const lot=261426810,L=Math.hypot(11.94,40.4),L2=Math.hypot(14.43,.54)
const apertures=[,[
  [2.656,1.197,.47,2.866],[9.671,1.496,.561,2.631],[17.658,1.527,.588,2.748],
  [24.813,1.527,.615,2.821],[L-6.868,2.718,4.725,2.58],[L-3.793,2.598,.281,2.58]
],[
  [3.119,1.321,.439,2.788],[7.466,1.592,.518,2.745],[L2-2.992,1.722,1.263,2.287]
]].map(row=>row.map(([centre,width,depth,height])=>({centre,width,depth,height})))
export function gigiCuts(id,edge){return id===lot?apertures[edge]:undefined}

const S=[-1,1],pi=Math.PI,stone='stone',light='light',iron=0x252729,black=0x141b25
const cream=0xe5dac0,ivory=0xe4e4d9,silver=0xa7aaac,grey=0x737471,teal=0x214045
const bottle=0x7fa5bf,label=0x3880b6,red=0xa42f22,blue=0x153678
const lev=-27.176
const shop=L-6.868
export function gigi(w,face,id,edge,bays){
  if(!gigiCuts(id,edge))return false
  const f=annaFrame(w,face)
  artwork(w)
  for(const bay of bays)bay.roof=-10.483
  if(edge===1){
    block(f)
    supermarket(f)
  }else returns(f)
  f.finish()
  return true
}

// Storefront graphics are drawn at model scale from the photographed signs.
// Their original panels, depth and glass all remain separate geometry.
const rect={
  name:[0,0,651,278],cash:[675,0,867,186],here:[1553,0,217,178],
  detergent:[0,303,975,168],cisk:[998,305,609,155],ice:[1621,305,393,147],
  oreo:[0,504,471,652],purple:[485,504,664,652],pan:[1165,504,769,583],
  tobacco:[0,1173,211,482],atm:[239,1173,215,705],city:[477,1173,225,384],
  reuse:[732,1173,723,841],bcrs:[1482,1173,540,112],rack:[1472,1311,549,696],
  water:[0,1907,684,98],box:[0,1674,211,127],display:[473,1573,222,297]
}
function artwork(w){
  if(w.mats.gigiArt)return
  const sheet=document.createElement('canvas');sheet.width=sheet.height=2048
  const k=sheet.getContext('2d')
  const ink='#1d3373',white='#fdfbfa',metal='#b9c1ca'
  const fill=(x,y,b,h,c)=>{k.fillStyle=c;k.fillRect(x,y,b,h)}
  const circle=(x,y,r,c)=>{
    k.beginPath();k.arc(x,y,r,0,2*pi);k.fillStyle=c;k.fill()
  }
  const stroke=(x,y,w,h,r,col,t=5)=>{
    k.beginPath();k.moveTo(x+r,y);k.lineTo(x+w-r,y);k.quadraticCurveTo(x+w,y,x+w,y+r)
    k.lineTo(x+w,y+h-r);k.quadraticCurveTo(x+w,y+h,x+w-r,y+h)
    k.lineTo(x+r,y+h);k.quadraticCurveTo(x,y+h,x,y+h-r);k.lineTo(x,y+r)
    k.quadraticCurveTo(x,y,x+r,y);k.closePath();k.strokeStyle=col;k.lineWidth=t;k.stroke()
  }
  const text=(s,x,y,c,font,b)=>{
    k.fillStyle=c;k.font=font;k.textAlign='center';k.textBaseline='middle';k.fillText(s,x,y,b)
  }
  const tile=(id,col,fn)=>{
    const [x,y,b,h]=rect[id]
    k.save();k.translate(x,y);k.beginPath();k.rect(0,0,b,h);k.clip();fill(0,0,b,h,col)
    fn(b,h);k.restore()
  }
  tile('name','#f6f6ed',(b,h)=>{
    stroke(4,4,b-8,h-8,52,'#385486',9)
    for(const [i,c]of Array.from('GiGi’s').entries()){
      const X=[109,213,316,418,473,557][i]
      const Y=i===4?97:150
      const W=[99,33,99,33,47,98][i],F=i===4?'bold 196px Arial':'bold 267px Arial'
      text(c,X+7,Y+5,'#768eab',F,W);text(c,X+2,Y+1,'#9eb0cb',F,W)
      text(c,X,Y,'#234f91',F,W)
    }
  })
  tile('cash',metal,(b,h)=>{
    text('CASH',174,119,ink,'88px Georgia',319)
    text('&',379,66,ink,'bold 81px Georgia',87)
    text('CARRY',621,119,ink,'88px Georgia',391)
    fill(343,101,84,6,ink);fill(353,114,94,6,ink)
    for(const x of [362,424])circle(x,133,8,ink)
  })
  tile('here',white,()=>{
    text('ATM',109,49,ink,'bold 82px Arial',202)
    text('HERE',109,133,ink,'bold 66px Arial',197)
  })
  tile('detergent',metal,()=>{
    const word='detergents&sweets'
    for(let j=0;j<word.length;j++){
      const x=44+j*55.2
      if(j===0||j===10||j===16)circle(x,82,53,ink)
      const F=j===10?'italic 94px Georgia':'bold 99px Arial'
      text(word[j],x+2,89,'#4d6475',F,53);text(word[j],x,86,'#f2f6fb',F,53)
    }
  })
  tile('cisk','#ecc33e',()=>{
    text('CISK',163,74,'#7f191f','900 117px Arial',284)
    text('LAGER',161,133,'#412c23','bold 26px Georgia',183)
    text('FINEST QUALITY',446,63,'#704120','bold 29px Georgia',252)
    text('LAGER BEER',446,107,'#543621','bold 28px Georgia',211)
  })
  tile('ice','#e4edee',()=>{text('ALGIDA',195,85,'#b82f31','900 italic 92px Arial',348)})
  tile('oreo','#1c4984',()=>{
    for(let i=0;i<18;i++)circle(213+195*Math.cos(i*5.38),317+296*Math.sin(i*6.73),i%4*5+5,'#6489b7')
    circle(322,345,182,'#261e23');circle(325,312,176,'#efe9dc')
    circle(323,286,163,'#372e30');circle(323,286,139,'#191822')
    for(let i=0;i<17;i++)circle(323+111*Math.sin(2*pi*i/17),286+111*Math.cos(2*pi*i/17),12,'#4f413e')
    k.save();k.translate(205,154);k.rotate(-.219)
    for(const [t,c]of [[19,'#061c47'],[7,'#5ca2db'],[0,white]])text('OREO',0,t,c,'900 italic 137px Arial',386)
    k.restore();text('Twist   •   Lick   •   Dunk',230,577,'#deedfc','italic 42px Georgia',422)
  })
  tile('purple','#392b69',()=>{
    k.save();k.translate(443,321);k.rotate(.316)
    fill(-112,-282,233,561,'#392356');fill(-105,-273,221,104,'#583229')
    for(let i=0;i<4;i++)fill(-97+i*51,-262,45,71,'#78483a')
    text('Dairy',0,-77,white,'italic bold 79px Georgia',199)
    text('Milk',0,8,white,'italic bold 96px Georgia',188)
    k.restore();text('Cadbury',202,182,'#eadfbb','italic 87px Georgia',351)
  })
  tile('pan','#b84523',(b,h)=>{
    fill(0,0,b,115,'#db9253');fill(0,429,b,160,'#e1d9c6')
    for(const [x,col]of [[240,'#428185'],[514,'#8a3e2b']]){
      k.fillStyle=col;k.beginPath();k.ellipse(x,247,167,91,0,0,pi*2);k.fill()
      k.fillStyle='#dcc3a2';k.beginPath();k.ellipse(x,183,174,63,0,0,pi*2);k.fill()
      k.fillStyle=col;k.beginPath();k.ellipse(x,175,132,47,0,0,pi*2);k.fill()
      fill(x,153,198,17,'#382a29')
    }
    text('HOUSEHOLD',378,493,'#833727','bold 61px Arial',673)
  })
  tile('tobacco','#202127',(b,h)=>{
    fill(8,8,b-16,52,'#302e31');text('18+',106,33,white,'bold 38px Arial',158)
    for(let i=0;i<6;i++)for(let j=0;j<5;j++){
      fill(9+33*i,67+42*j,29,37,['#853827','#273458','#b4ab8f'][(i+j)%3])
      fill(11+33*i,85+42*j,24,12,white)
    }
    fill(8,303,195,143,'#33393e');fill(39,347,137,31,'#151718')
  })
  tile('atm','#202542',(b,h)=>{
    fill(0,0,b,58,'#dfb737');text('EURONET',106,27,'#22386b','bold 37px Arial',202)
    fill(0,60,b,82,white);text('ATM',108,104,'#15386d','900 77px Arial',198)
    fill(8,168,b-16,279,'#5d636b')
    fill(26,190,b-52,118,'#263b51');text('ATM',106,243,white,'bold 39px Arial',119)
    fill(36,392,b-72,28,'#182022')
    text('ATM',108,505,white,'900 64px Arial',185);circle(108,588,63,white);circle(108,588,53,ink)
    text('€',108,589,white,'bold 71px Arial',83);fill(0,h-31,b,27,'#d7ad28')
  })
  tile('city','#a4cfe0',()=>{
    text('CITY ICE',114,73,ink,'bold 58px Georgia',209)
    text('ICE',112,185,'#bf3a33','900 56px Arial',181)
    text('SOLD',112,252,'#b73228','900 47px Arial',191)
    text('HERE',112,319,'#b73228','900 47px Arial',191)
  })
  tile('reuse','#7ec356',(b,h)=>{
    fill(2,0,404,338,'#d9dddd')
    for(const [i,t]of ['Insert','Confirm','Collect'].entries()){
      text(String(i+1),466,65+i*98,'#1368b1','bold 76px Arial',62)
      text(t,594,67+i*98,'#30524b','bold 32px Arial',167)
    }
    fill(0,344,b,116,'#195a9f');text('◇ BCRS',187,407,white,'bold 68px Arial',354)
    text('bcrsmalta.mt',186,607,white,'bold 34px Arial',327)
    for(const [x,c]of [[467,'#1c70b2'],[622,'#384345']]){
      fill(x-38,532,76,144,c);fill(x-33,528,64,8,'#dfdbce')
      if(x===467)fill(x-18,499,36,31,c)
      circle(x,672,18,white);text('✓',x,672,'#23743b','bold 29px Arial',31)
    }
    text('PLASTIC',466,755,white,'bold 26px Arial',119);text('CANS',624,755,white,'bold 26px Arial',102)
  })
  tile('bcrs','#1f62a9',()=>{
    text('◇ BCRS',141,55,white,'bold 58px Arial',255)
    text('bcrsmalta.mt',408,55,white,'bold 32px Arial',217)
  })
  tile('water','#609acd',(b,h)=>{
    for(let i=0;i<4;i++){fill(171*i+5,12,147,71,'#bcd7e1');text('kristal',171*i+82,44,'#204678','bold 37px Georgia',137)}
  })
  tile('box','#e3c396',()=>text('CISK',99,49,'#a83b2a','bold 71px Arial',176))
  tile('display','#102536',()=>{text('BCRS',106,107,'#c7eced','bold 46px Arial',177);fill(52,182,117,6,'#8ebbb5')})
  tile('rack','#373f40',(b,h)=>{
    const colors=['#ad4231','#689748','#edb432','#eceddd','#833728','#245373','#bc913a']
    for(let j=0;j<7;j++){
      let i=0,x=1,y=96*(7-j)
      fill(0,y,b,11,'#e8e7df');fill(0,y-4,b,4,'#9a9d98')
      while(x<b-11){
        const m=(j*23+i*53)%29,width=21+m*.674,H=48+(m*14%36)
        const col=colors[(i+3*j)%7]
        fill(x,y-H,width,H-4,col)
        fill(x+1,y-H*.85,width*.119,H*.733,'#e2ddd2')
        fill(x+2,y-H*.66,width-3,H*.355,i%3?'#f2efde':'#9c4127')
        fill(x+4,y-H*.586,width*.654,5,col)
        if(i%2)fill(x+width*.2,y-H-6,.61*width,7,'#cebc9d')
        if(i%3===1)fill(x,y+2,width*.73,6,'#ae6322')
        x+=width+3;i++
      }
    }
  })
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const inked=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.76,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.123})
  inked.name='GiGi’s painted shopfronts'
  w.mats.gigiArt=inked
  const lit=inked.clone();lit.emissiveIntensity=.65;lit.color.setRGB(.51,.51,.51);lit.name='GiGi’s illuminated shelves'
  w.mats.gigiLit=lit
  w.mats.gigiLight=new T.MeshBasicMaterial({color:0xfff7d6,side:T.DoubleSide})
  const clear=new T.MeshStandardMaterial({color:0xccedff,roughness:.21,transparent:true,opacity:.22,depthWrite:false})
  clear.name='Wrapped drinking water';w.mats.gigiWrap=clear
}
function print(f,key,x,y,d,b,h,lit=false,side=0,radius=0){
  let g
  if(radius){
    const r=radius,a=b/2,H=h/2,path=new T.Shape()
    path.moveTo(-a+r,-H);path.lineTo(a-r,-H);path.quadraticCurveTo(a,-H,a,-H+r)
    path.lineTo(a,H-r);path.quadraticCurveTo(a,H,a-r,H)
    path.lineTo(-a+r,H);path.quadraticCurveTo(-a,H,-a,H-r)
    path.lineTo(-a,-H+r);path.quadraticCurveTo(-a,-H,-a+r,-H);path.closePath()
    g=new T.ShapeGeometry(path,8)
  }else g=new T.PlaneGeometry(b,h)
  const uv=g.attributes.uv,[a,v,w,H]=rect[key]
  for(let i=0;i<uv.count;i++){
    const u=radius?uv.getX(i)/b+.5:uv.getX(i),t=radius?uv.getY(i)/h+.5:uv.getY(i)
    uv.setXY(i,(a+u*w)/2048,1-(v+H*(1-t))/2048)
  }
  if(side)g.rotateY(side*pi/2)
  f.solid(x,y,d,g,lit?'gigiLit':'gigiArt')
}
function rack(f,x,y,d,b,h,s=0){
  print(f,'rack',x,y,d,b,h,true,s)
  for(let j=0;j<7;j++){
    const Y=y-h/2+.045+j*h*.139
    if(s)f.bar(x+s*.026,Y,d,.06,.029,b,ivory)
    else f.bar(x,Y,d+.016,b,.026,.061,ivory)
  }
}
function stockroom(f,cut){
  const {centre:x,width:b,height:h,depth:D}=cut,y=f.grade(x)
  // Sand-coloured ceramic tiles, lit fridges along the left jamb, red
  // freezer next in the same aisle, then the smaller shelves at the back.
  // Terrain continues beneath the non-enterable shop and rises 66 cm at
  // its back left. Follow that grade in the small tiles, with the top of
  // each row just clear of the slope. Keep the entrance threshold level.
  const pitch=Math.atan(.133),lift=.157
  for(let j=0;j<12;j++){
    const d=D*(j+.5)/12
    for(let k=0;k<7;k++){
      const a=(k-3)*b/7
      f.box(x+a,y+lift+d*.133-.028,-d,b/7-.004,.063,D/12+.002,
        [0xcbb28f,0xd6bc97,0xc8ac87,0xd3b590][(k*17+j*3+j*k)%4],0,pitch)
    }
  }
  f.box(x,y+lift-.076+.133*D*.5,-D/2,b,.069,D*1.009,0x8f795b,0,pitch)
  f.box(x,y+h-.042,-D/2,b,.071,D-.014,ivory)
  for(let i=0;i<4;i++){
    const d=-.441-i*1.147
    f.box(x,y+h-.107,d,b,.118,.193,0xc9c6bc)
    f.box(x,y+h-.13,d-.314,i===0?.196:.689,.027,.287,'gigiLight')
  }
  f.box(x,y+h*.5,-D+.047,b,h,.077,ivory)
  for(let j=-1;j<=1;j++){
    const u=x+j*.841
    rack(f,u,y+1.155,-D+.153,.814,1.993)
    f.bar(u+.39,y+1.159,-D+.229,.034,2.034,.213,silver)
    f.box(u-.39,y+1.166,-D+.224,.022,2.024,.054,'gigiLight')
  }
  for(const s of S){
    const X=x+s*(b*.5-.024)
    f.box(X,y+1.281,-D/2,.033,2.506,D,cream)
    if(s>0){
      for(const d of [-1.289,-2.981,-4.212])rack(f,X-.19,y+1.21,d,d<-4?.848:1.527,2.043,-1)
      f.box(X-.361,y+.587,-1.847,.571,.982,1.443,0xbbc1b4)
      f.box(X-.344,y+1.112,-1.867,.674,.071,1.565,0xefebdc)
      f.box(X-.382,y+1.315,-1.753,.363,.356,.297,0x343636)
      continue
    }
    for(const [i,d,B]of [[0,-1.109,1.379],[1,-2.375,1.061],[2,-3.566,1.164]]){
      const z=X+.411
      f.box(X+.196,y+1.152,d,.39,2.186,B,i===0?black:i===1?red:ivory)
      rack(f,z,y+1.091,d,B-.045,1.805,1)
      for(const side of S)f.box(z+.02,y+1.084,d+side*(B/2-.054),.036,1.819,.025,'gigiLight')
      f.bar(z+.028,y+1.091,d,.057,1.886,.052,black)
      if(i<2)print(f,i===0?'cisk':'ice',z+.009,y+2.111,d,B-.014,.229,true,1)
    }
  }
  // Clear middle aisle. A short sweet stand turns towards the foyer.
  rack(f,x-.379,y+.933,-3.429,.627,1.5)
  f.box(x-.381,y+.921,-3.594,.632,1.624,.282,0x91462f)
  for(let j=0;j<3;j++){
    const u=x+.812+j*.155
    f.column(u,y+1.254,-2.372,.064,.061,.217,[0xf3de9a,red,0x407a36][j])
    f.column(u,y+1.371,-2.372,.06,.06,.022,red)
  }
  for(const s of S)f.box(x+s*b/2,y+1.319,.019,.049,h,.082,silver)
  f.box(x,y+.035,.119,b+.034,.242,.252,0x7a7467)
}
function water(f,x,y,d,s){
  for(let j=0;j<7;j++){
    const Y=y+.159+j*.341,u=x+s*(.913+(s>0&&j===6?.095:0)),n=s>0&&j===6?3:4
    const b=n*.194
    f.bar(u,Y+.166,d-.141,b-.012,.328,.341,0x557594)
    for(let i=0;i<n;i++){
      const a=u+(i-(n-1)/2)*.193
      f.column(a,Y+.134,d+.084,.087,.086,.234,bottle,8)
      f.column(a,Y+.276,d+.084,.033,.087,.063,0x96afc8,8)
      f.column(a,Y+.316,d+.084,.033,.033,.023,label,7)
      f.bar(a-.047,Y+.187,d+.162,.012,.11,.009,0xb4c9d7)
      f.bar(a,Y+.089,d+.166,.151,.074,.012,0x3178ae)
    }
    f.box(u,Y+.169,d+.009,b,.327,.345,'gigiWrap')
    print(f,'water',u,Y+.079,d+.188,b-.012,.075)
  }
}
function cashpoint(f,x,y){
  f.box(x,y+1.291,-.047,.651,2.525,.215,black)
  print(f,'atm',x,y+1.295,.071,.628,2.488)
  f.box(x,y+1.596,.111,.478,.488,.137,0x626e75)
  f.box(x,y+1.607,.184,.323,.286,.023,0x163047)
  f.bar(x,y+1.608,.204,.273,.172,.022,0x7194a7)
  for(let j=0;j<3;j++)for(const s of S)f.bar(x+s*.193,y+1.512+j*.086,.192,.032,.042,.009,ivory)
  f.box(x,y+1.176,.191,.423,.078,.235,0x82878b,0,-.172)
  for(let j=0;j<3;j++)for(let k=0;k<4;k++)f.bar(x-.087+k*.053,y+1.217+j*.009,.142+j*.048,.039,.018,.033,k===3?0x768e5c:iron)
  f.box(x,y+.954,.108,.479,.138,.117,0x767c84)
  f.bar(x,y+.959,.17,.371,.029,.021,black)
  f.box(x,y+.124,.082,.651,.211,.296,0x565754)
  f.box(x-.56,y+1.328,.024,.486,1.86,.192,iron)
  print(f,'tobacco',x-.56,y+1.332,.124,.457,1.813)
}
function supermarket(f){
  const main=apertures[1][4],slot=apertures[1][5],y=f.grade(shop),x=shop
  stockroom(f,main)
  for(const s of S)water(f,x,y,-.091,s)
  // Four light grey fascias. Two separate illustrated panels flank the
  // open door, vending cabinet and cash machine in the two centre bays.
  const bays=[[L-10.072,2.981,'purple'],[x,2.864,'name'],[slot.centre,2.761,'detergent'],[L-1.149,2.203,'pan']]
  for(const [u,b,t]of bays){
    const Y=y+2.946
    f.box(u,Y,.118,b,.686,.199,0xaab2bf)
    if(t==='purple'||t==='pan'){
      f.box(u,y+1.311,.094,b-.127,2.573,.194,ivory)
      print(f,'cash',u,Y,.223,b-.042,.616)
      print(f,t,u,y+1.324,.205,b-.211,2.425)
      glass(f.w,f,u,y+.146,.225,b-.213,2.371)
      if(t==='pan')print(f,'name',u+b*.4,Y+.198,.229,.361,.152,false,0,.029)
    }else if(t==='detergent'){
      print(f,t,u,Y,.227,b-.058,.587)
      f.box(u,y+1.256,-.199,b-.24,2.523,.103,iron)
      f.box(u+.529,y+1.318,-.076,1.312,2.539,.092,ivory)
      print(f,'oreo',u+.529,y+1.32,-.019,1.241,2.473)
      glass(f.w,f,u+.531,y+.1,.061,1.239,2.432)
      cashpoint(f,u-.913,y)
    }else{
      f.box(x,Y+.093,.224,1.578,.646,.071,0x314967)
      print(f,'name',x,Y+.092,.264,1.546,.634,true,0,.076)
      f.box(x,Y+.592,.368,.218,.062,.267,0x898982)
      f.box(x,Y+.553,.369,.164,.021,.217,'gigiLight')
      annaWire(f,[[x,Y+.615,.345],[x+.366,Y+.58,.173],[x+1.356,Y+.34,.154],[x+1.477,Y+.305,.045]])
    }
  }
  const T=L-2.35
  f.box(T,y+2.947,.269,.617,.548,.094,ivory)
  print(f,'here',T,y+2.947,.319,.616,.536)
  f.box(T,y+2.013,.28,.612,1.167,.082,0x97b5c8)
  print(f,'city',T,y+2.013,.327,.608,1.16)
  f.box(T,y+1.001,.257,.58,.799,.053,ivory)
  for(let j=0;j<5;j++)f.bar(T,y+1.25-j*.094,.293,.319+.107*(j%2),.042,.024,0x414b59)
  for(let s of S)print(f,'atm',x+1.462+s*.065,y+3.083,.413,.312,.679,false,s)
  f.box(x+1.462,y+3.083,.411,.119,.683,.32,blue)
  f.box(x+1.461,y+3.081,.57,.117,.671,.052,0xe8c354)
}

function waste(f,cut){
  const {centre:x,width:b,height:h}=cut,y=f.grade(x)
  f.box(x,y+.064,-.529,b,.126,1.236,0x9b9b94)
  f.box(x,y+1.137,-.692,b-.034,2.179,.898,iron)
  print(f,'reuse',x,y+1.071,-.224,b-.092,1.961)
  const u=x-.416
  f.box(u,y+1.82,-.207,.286,.199,.052,0x26282f)
  print(f,'display',u,y+1.82,-.172,.246,.166,true)
  f.solid(u,y+1.485,-.176,new T.CircleGeometry(.176,24),black)
  f.solid(u,y+1.485,-.16,new T.TorusGeometry(.153,.025,6,24),0x252833)
  f.box(u-.264,y+1.481,-.172,.123,.19,.094,0x263133)
  f.bar(u-.263,y+1.484,-.117,.054,.018,.024,0x77f7a9)
  for(const s of S){
    f.box(x+s*(b/2-.039),y+1.121,-.142,.072,2.216,.411,0x3d4748)
    f.box(x+s*.054,y+1.142,-.196,.079,.124,.068,0x51585b)
  }
  f.bar(x,y+.623,-.207,.019,1.068,.036,iron)
  f.box(x,y+2.14,-.143,b-.094,.194,.15,0x175987)
  print(f,'bcrs',x,y+2.151,-.052,b-.111,.216,true)
  f.box(x,y+h+.011,.172,b+.22,.094,.711,0x51616b,0,.033)
  f.box(x,y+h-.057,.214,.213,.034,.174,'gigiLight')
}
function window(f,x,y,b,h,door=false,opened=false){
  f.box(x,y+h/2,.054,b+.135,h+.137,.081,0x615a4f)
  f.box(x,y+h/2,.114,b,h,.086,0x31383d)
  for(const s of S){
    f.bar(x+s*(b+.114)/2,y+h/2,.091,.09,h+.241,.127,0xbbab91)
    f.bar(x+s*b*.476,y+h/2,.172,.064,h,.067,ivory)
    f.bar(x,y+(s+1)*h*.5,.174,b,.057,.074,ivory)
  }
  f.bar(x,y+h/2,.182,.049,h,.064,ivory)
  f.box(x,y-.093,.144,b+.276,.121,.239,stone)
  f.box(x,y+h+.123,.101,b+.238,.145,.159,stone)
  if(door){
    f.bar(x,y+.405,.179,b-.059,.771,.055,ivory)
    f.bar(x,y+.781,.208,b,.043,.081,silver)
  }
  if(opened){
    const a=f.at(x-b/2,.179),d=f.at(x-.24*b,.628)
    f.w.wall(...a,...d,y,h,.062,ivory)
    f.w.wall(...a,...d,y+.092,h-.177,.064,0x283338)
  }else if(!door&&x*17%3<1.2){
    for(let j=0;j<14;j++)f.bar(x,y+.079+j*(h-.127)/14,.194,b-.091,.061,.037,0x9b9991)
  }
}
// Balcony legs alternate charcoal, zinc and white concrete. Their 3 lintel
// supports step up below the deck. The bottom left one was recently painted
// in the source view. Only the uppermost left balcony is fully screened.
function platform(f,x,y,b,c,style){
  const d=.945
  f.box(x,y-.104,d*.491,b+.174,.217,d+.104,style===1?light:stone)
  f.box(x,y-.017,d*.467,b+.216,.059,d+.228,style===1?ivory:0xae9b80)
  for(let i=-1;i<=1;i++){
    const u=x+i*(b*.5-.166)
    f.box(u,y-.259,.465,.198,.184,.958,style===1?light:stone)
    f.box(u,y-.416,.148,.225,.157,.327,style===1?light:stone)
  }
  for(const s of S){
    f.bar(x+s*b/2,y+.514,d/2,.039,1.037,.033,c)
    f.bar(x+s*b/2,y+1.012,d/2,.038,.048,d,c)
    for(let j=1;j<=6;j++)f.bar(x+s*b/2,y+.52,d*j/6,.021,1.021,.028,c)
  }
  for(let j=0;j<=15;j++)f.bar(x+(j/15-.5)*b,y+.52,d,.027,1.045,.028,c)
  for(let v of [.062,1.016])f.box(x,y+v,d,b+.066,.051,.049,c)
  if(style===4||style===5){
    arc(f,x,y+2.295,.093,b+.146,.406,.128,.197,stone,15)
    f.box(x,y+2.796,.105,b+.34,.113,.14,stone)
  }
  if(style===4){
    for(let j=0;j<3;j++){
      const u=x+(j-1)*b/3
      f.box(u,y+.523,d-.027,b/3-.061,.937,.051,0x3a3638)
      f.bar(u,y+.487,d+.01,b/3-.184,.726,.042,0x4e4848)
    }
  }
  if(style===1){
    // Light domestic details behind the rail are deliberately static.
    annaWire(f,[[x-1.182,y+1.888,.682],[x,y+1.775,.817],[x+1.16,y+1.958,.691]],.009,iron)
    for(const [i,col]of [0x633343,0xc97172,0xa63e59].entries()){
      const u=x-.738+.683*i
      f.bar(u,y+1.536,.788,.619,.577,.015,col,.06*(i-.5),.081)
      f.bar(u-.197,y+1.795,.803,.02,.086,.031,0xceba84)
    }
    f.bar(x-.912,y+.647,d+.048,.628,.663,.04,0x6b2b29)
    f.column(x+.919,y+.196,.517,.171,.137,.319,0x853c2c)
    f.ball(x+.911,y+.393,.511,.159,.215,.164,0x3e5c36,7)
  }
  if(style===2){
    f.bar(x+.872,y+.446,.513,.454,.067,.413,black)
    f.bar(x+.886,y+.71,.369,.472,.617,.062,black)
    for(const s of S)f.bar(x+.874+.177*s,y+.213,.661,.04,.439,.041,black)
  }
}
function wallRise(f,u,b,top){
  f.box(u,lev+3.772,.138,b,.193,.222,agedTone)
  f.box(u,lev+3.891,.194,b,.062,.311,stone)
  crown(f,u-b/2,u+b/2,top,.226)
}
const agedTone=0xa6967f
function block(f){
  const top=-10.483
  wallRise(f,f.L/2,f.L,top)
  const A=apertures[1]
  for(let i=0;i<4;i++)annaDoor(f,A[i],[teal,0x7e7261,0x715043,0x3e5c5f][i],i===0?.427:0)
  for(const x of [1.297,4.769,6.824,12.263,14.73,19.994,21.683,26.782,28.712])
    annaGrate(f,x,f.grade(x)+1.144,.921,1.042,x<4.8?1:0)
  for(const x of [5.915,15.787,22.929,29.467]){
    annaPipe(f,x,f.grade(x)+.152,top-f.grade(x)-.383,0x8d8170)
  }
  // Four close window pairs and two vertical stacks frame the shop. The
  // warm unpainted limestone is interrupted by narrow downpipe channels.
  for(let j=0;j<4;j++){
    const Y=lev+4.061+3.161*j
    for(const x of [L-11.022,L-9.594,L-1.915,L-.662])window(f,x,Y+.698,1.042,1.112,false,j===2&&x>L-.691)
    for(const [i,x]of [shop,L-3.793].entries()){
      window(f,x,Y,1.041,2.007,true,j===1&&i===0)
      const dark=i%2===j%2
      const style=j===0?1+i:j===3?4+i:0
      platform(f,x,Y,2.47,dark?iron:grey,style)
      if(i===0&&j===1)annaUnit(f,x-.826,Y+.042,.415)
      if(i===1&&j===2)annaUnit(f,x+.747,Y+.042,.417)
    }
    for(const x of [L-8.669,L-5.206,L-2.403])
      f.bar(x,Y-.482,.078,.145,.073,.028,0x5d5040)
    // Continue the same slab rhythm where the street becomes residential.
    const z=Y+.371
    for(const [i,x]of [2.566,9.381,17.764,24.577].entries()){
      window(f,x,z,1.061,2.019,true,j===1&&i===2)
      if((i+j)%3===0)annaRail(f,x,z,2.014,grey,.799)
      else platform(f,x,z,2.397,i%2?iron:grey,0)
    }
    for(const x of [4.754,6.933,12.172,14.24,19.808,21.679,26.99,28.53])
      window(f,x,z+.809,.946,1.137)
  }
  annaWire(f,[[shop-2.153,lev+3.872,.149],[shop-2.164,lev+7.042,.149],[shop-.333,lev+7.426,.163],[shop+1.673,lev+7.399,.156]],.017,silver)
  annaWire(f,[[L-1.416,lev+16.486,.151],[L-1.468,lev+12.43,.149],[L-2.957,lev+11.261,.184],[L-2.294,lev+8.73,.197]],.013,0x584d3d)
  for(let i=0;i<3;i++)annaWire(f,[[.17,lev+3.794+i*.052,.171],[11,lev+3.611+i*.054,.157],[26,lev+3.631+i*.044,.203],[L-.142,lev+3.735+i*.053,.21]],.016,0x4f4d45,21)
}
function returns(f){
  const A=apertures[2]
  for(let i=0;i<2;i++)annaDoor(f,A[i],i===0?teal:0x544236)
  waste(f,A[2])
  for(const x of [1.379,5.439,9.459,13.572])annaGrate(f,x,f.grade(x)+1.071,.818,1.218)
  for(let j=0;j<4;j++){
    const Y=lev+4.142+j*3.147
    for(const x of [1.326,3.06,6.209,8.356,11.806,13.315])window(f,x,Y+.645,1.019,1.184,false,j===2&&x===6.209)
    if(j<2)annaUnit(f,5.084,Y+.682,.272)
  }
  annaPipe(f,4.425,lev+.572,15.74,silver)
  annaPipe(f,10.279,lev+.632,15.726,0x796453)
  wallRise(f,L2/2,L2,-10.483)
}
