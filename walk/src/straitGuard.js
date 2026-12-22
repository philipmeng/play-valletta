import * as T from 'three'
import {glass,surface} from './storefront.js'

// Triq id-Dejqa, between Old Theatre and Archbishop. Distances for the
// shop entrances follow the survey X axis. The two faces run in opposite
// directions; each 16 m return at Archbishop has its own rising pavement.
const pair=[-1,1],PI=Math.PI
const iron=0x303234,black=0x1e2021,green=0x263e38,cream=0xe9dbc1
const warm=0xb48855,pale='light',stone='stone',aged='rough'
const atlasKey='sgLettering'
const light=new T.MeshStandardMaterial({color:0xffebbb,emissive:0xffc579,emissiveIntensity:.53})
const redLamp=new T.MeshStandardMaterial({color:0xff7361,emissive:0xff3923,emissiveIntensity:.75})
const photos={
  tico:['sg-tico',960,640,[292,221,526,215,530,362,289,368]],
  newLife:['sg-tico',960,640,[520,388,577,392,560,639,515,636]],
  music:['sg-malta',960,1440,[269,170,411,174,398,283,278,278]],
  malta:['sg-malta',960,1440,[605,4,669,4,656,298,589,298]],
  lounge:['sg-malta',960,1440,[610,304,721,287,733,344,630,353]],
  plaque:['sg-graffitti',960,720,[422,187,894,52,895,641,420,518]],
  plaster:['sg-bay',960,640,[623,224,938,111,941,362,630,365]],
  blocked:['sg-bay',960,640,[328,158,426,143,424,449,329,434]],
  sash:['sg-archbishop',960,1285,[258,421,692,421,750,785,223,785]],
  long:['sg-archbishop',960,1285,[91,111,826,111,887,312,44,312]],
  fan:['sg-archbishop',960,1285,[366,1063,622,1063,629,1209,357,1209]],
  blind:['de-ironwork',960,1285,[530,745,585,757,595,862,540,849]],
  spl:['de-splendid',960,1285,[667,514,685,497,710,657,685,665]],
  cocktails:['de-splendid',960,1285,[672,691,709,674,719,736,677,752]],
  street:['de-splendid',960,1285,[519,891,593,903,595,945,518,938]],
  panels:['de-splendid',960,1285,[393,170,493,144,505,344,392,367]],
}
const lettering=[
  ['BURGERS.INK','#201e1b','#ebc247','bold 87px Arial'],
  ['TOPO GIGIO','#82291e','#fff1ce','bold 88px Georgia'],
  ['TICO-TICO BAR','#751512','#ffeea9','bold 90px Georgia'],
  ['OXYGEN  LOUNGE','#252b30','#8cffbd','bold 76px Arial'],
  ['R O C K S','#b22624','#fdf3d3','bold 90px Arial'],
  ['P I Z Z E R I A','#f0dfb7','#932f23','bold 67px Georgia'],
  ['MALTESE   •   MEZZE','#efe0bf','#8c1b19','bold 68px Arial'],
  ['HAPPY HOUR','#172322','#e8d5ac','italic bold 78px Georgia'],
  ['Everybody’s','#242e27','#bfaa7c','italic 100px Georgia'],
  ['BOOKSELLERS','#292621','#bda97f','bold 76px Georgia'],
  ['67','#f0ebd8','#222527','bold 88px Georgia'],
  ['128','#ebe2ce','#232628','bold 80px Georgia'],
  ['FOR COCKTAILS','#eadfc2','#741d11','bold 69px Arial'],
  ['TOURISTS ARE WELCOME','#e0d1a9','#6f211a','bold 57px Arial'],
  ['WHAT HAPPENS IN TICO TICO','#fbe3b3','#931b19','bold 53px Arial'],
  ['STAYS IN TICO TICO','#fbe3b3','#931b19','bold 62px Arial']
]
function makeSigns(w){
  if(w.mats[atlasKey])return
  const c=document.createElement('canvas'),k=c.getContext('2d')
  c.width=1024;c.height=2048
  lettering.forEach(([word,bg,ink,font],i)=>{
    const y=i*128
    k.fillStyle=bg;k.fillRect(0,y,1024,128)
    k.textBaseline='middle';k.textAlign='center'
    k.fillStyle=ink;k.font=font
    k.shadowColor=i===3?'#3fd3b9':'#0006';k.shadowBlur=i===3?15:4
    k.fillText(word,512,y+67,i===10?266:i===11?349:948)
    k.shadowBlur=0
    if(i!==3&&i<10){
      k.strokeStyle=ink;k.lineWidth=2;k.strokeRect(13,y+8,998,112)
      if(i===2)for(let x=22;x<1022;x+=27)for(const v of [15,113]){
        k.beginPath();k.arc(x,y+v,3.5,0,2*PI);k.fill()
      }
    }
  })
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  w.mats[atlasKey]=new T.MeshStandardMaterial({name:'Strait Street enamel',map,emissiveMap:map,
    emissive:0xffffff,emissiveIntensity:.29,side:T.DoubleSide,roughness:.66})
}
function label(f,i,u,y,d,b,h){
  const a=i===10?373:i===11?321:4,t=i*128
  surface(f,[atlasKey,1024,2048,[a,t+4,1024-a,t+4,1024-a,t+124,a,t+124]],u,y,d,b,h)
}
function line(f,u,y,d,U,Y,D,r,m){
  const axis=new T.Vector3(U-u,Y-y,D-d),len=axis.length()
  const g=new T.CylinderGeometry(r,r,len,5,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize()))
  f.solid((u+U)/2,(y+Y)/2,(d+D)/2,g,m)
}
function trim(f,u,y,d,b,h,r,t,m){
  for(const s of pair){
    f.box(u+s*b/2,y+h/2,d,r,h+r,t,m)
    f.box(u,y+(s+1)*h/2,d,b,r,t,m)
  }
}
function arch(f,u,y,d,r,h,t,m){
  const s=new T.Shape()
  s.absellipse(0,0,r+t,h+t,0,PI,false)
  s.absellipse(0,0,r,h,PI,0,true);s.closePath()
  f.solid(u,y,d,new T.ExtrudeGeometry(s,{depth:.089,bevelEnabled:false,curveSegments:9}),m)
}
function canopy(f,u,y,d,b,h,m){
  const {box}=f
  box(u,y,d/2,b,.063,d,m,0,.153)
  box(u,y-d*.079-.046,d,b,.126,.071,m)
  for(const s of pair)line(f,u+s*(b*.5-.064),y-.384,.103,u+s*(b*.5-.064),y-.094,d-.039,.021,iron)
  if(h)for(let i=0;i<8;i++)f.ball(u+(i/7-.5)*(b-.114),y-.209,d-.083,.039,.053,.039,h,6)
}
// A blade seen from both directions needs a second, oppositely wound UV
// plane. A DoubleSide front alone would reverse every word from downhill.
function blade(f,u,y,d,b,h,photo,arm=true){
  const {box}=f
  box(u,y+h/2,d,.096,h+.056,b+.054,iron)
  box(u,y+h/2,d,.104,h+.02,b+.015,cream)
  if(arm){
    box(u,y+h+.158,(d+b/2)/2,.048,.043,d+b/2+.069,iron)
    for(const s of pair)box(u,y+h+.088,d+s*b*.372,.021,.179,.021,iron)
    line(f,u,y+h+.475,.086,u,y+h+.172,d+b*.371,.012,iron)
  }
  for(const s of pair){
    const face={solid:(a,v,t,g,m)=>f.solid(u+s*.055,v,d,g.rotateY(s*PI/2),m)}
    if(typeof photo==='number')label(face,photo,0,y,0,b,h)
    else surface(face,photos[photo],0,y,0,b,h)
  }
}
function lantern(f,u,y){
  const {box,column}=f
  box(u,y+.23,.139,.114,.62,.112,iron)
  box(u,y+.589,.498,.047,.047,.786,iron)
  line(f,u,y+.162,.16,u,y+.591,.599,.023,iron)
  column(u,y+.529,.793,.031,.034,.194,black)
  column(u,y+.392,.793,.077,.302,.129,black,4)
  column(u,y+.109,.793,.264,.161,.449,light,4)
  column(u,y-.145,.793,.201,.089,.064,iron,4)
  for(const a of [0,PI/2,PI,1.5*PI])line(f,u+.261*Math.sin(a),y+.342,.793+.261*Math.cos(a),
    u+.163*Math.sin(a),y-.119,.793+.163*Math.cos(a),.016,iron)
  f.ball(u,y-.215,.793,.047,.065,.047,iron)
}
function pipe(f,u,a,b){
  f.column(u,(a+b)/2,.137,.058,.058,b-a,0x896e54,7)
  for(let v=a+.52;v<b;v+=2.82)f.box(u,v,.134,.151,.065,.158,0x534738)
}
function cables(f,a,b,y,end){
  const count=Math.ceil((b-a)/6)
  for(let i=0;i<count;i++){
    const u=a+i*(b-a)/count,v=u+(b-a)/count
    const h=y+(end-y)*i/count,k=y+(end-y)*(i+1)/count
    const sag=.058+.042*(i%4)
    line(f,u,h,.211,(u+v)/2,(h+k)/2-sag,.224,.0185,black)
    line(f,(u+v)/2,(h+k)/2-sag,.224,v,k,.211,.0185,black)
    f.box(u,h,.146,.057,.121,.188,iron)
  }
}
function corbel(f,u,y,size=1){
  const {box,ball}=f
  box(u,y-.154,.466*size,.213,.21,.824*size,pale)
  box(u,y-.357,.351*size,.208,.473,.501*size,stone,.0,.482)
  box(u,y-.593,.183,.224,.132,.298*size,stone)
  ball(u,y-.239,.713*size,.125,.135,.125,pale,6)
  ball(u,y-.56,.261*size,.126,.099,.093,pale,6)
}
function gallery(f,u,y,b,h,paint,lights=4,photo=null){
  const {box}=f
  box(u,y-.11,.441,b+.204,.202,.989,pale)
  const n=Math.max(2,Math.round(b/1.53)+1)
  for(let i=0;i<n;i++)corbel(f,u+(b-.44)*(i/(n-1)-.5),y-.071)
  box(u,y+h/2,.44,b,h,.885,paint)
  if(photo)surface(f,photos[photo],u,y,.887,b,h)
  else {
    box(u,y+.634*h,.885,b-.14,h*.614,.023,'glass')
    for(let j=0;j<Math.floor(lights/2);j++){
      const x=u+((j+.5)/Math.floor(lights/2)-.5)*b
      box(x,y+h*.155,.896,b/Math.floor(lights/2)-.125,h*.212,.053,paint)
      box(x,y+h*.155,.926,b/Math.floor(lights/2)-.224,h*.149,.021,0x202d2b)
    }
  }
  for(const s of pair){
    box(u+s*(b/2-.003),y+h*.641,.466,.025,h*.617,.657,'glass')
    for(const a of [.393,.788])box(u+s*b/2,y+h*a,.46,.053,.063,.873,paint)
    box(u+s*b/2,y+h*.62,.46,.069,h*.633,.058,paint)
  }
  for(let j=0;j<=lights;j++)box(u+(j/lights-.5)*(b-.061),y+h*.632,.914,.048,h*.65,.049,paint)
  for(const [v,r,d] of [[.014,.086,1.00],[.318,.085,.974],[.787,.049,.943],[.959,.078,.961],[1,.117,1.047]])
    box(u,y+v*h,d*.5,b+(v===1?.175:.043),r,d,paint)
}
function ironBalcony(f,u,y,b,ornate=false){
  const {box}=f,paint=ornate?0xe4d7bb:iron
  box(u,y-.124,.442,b+.123,.173,.897,pale)
  for(const s of pair){
    corbel(f,u+s*(b/2-.197),y-.083,.9)
    box(u+s*b/2,y+.939,.488,.05,.057,.745,black)
    for(const d of [.228,.402,.591,.744])box(u+s*b/2,y+.464,d,.028,.931,.029,paint)
  }
  for(const h of [.034,.928])box(u,y+h,.856,b+.049,.052,.053,h>.5?black:paint)
  const count=Math.ceil(b/.163)
  for(let i=0;i<=count;i++){
    const x=u+(i/count-.5)*b
    box(x,y+.479,.855,.027,.893,.029,paint)
    if(ornate){
      box(x,y+.171,.855,.071,.153,.062,paint,.28)
      box(x,y+.684,.855,.062,.101,.053,paint,-.36)
      box(x,y+.352,.855,.079,.077,.045,paint,PI/4)
    }
  }
}
function windowBay(f,u,y,b,h,mode='shut',m=green){
  const {box}=f
  box(u,y+h/2,.087,b+.105,h+.076,.072,0x392f25)
  trim(f,u,y,.138,b+.124,h+.088,.086,.124,stone)
  box(u,y-.091,.19,b+.409,.134,.308,pale)
  if(mode==='shut'){
    surface(f,photos.blind,u,y,.126,b,h)
    box(u,y+h/2,.159,.063,h,.049,m)
    box(u,y+h*.488,.154,b,.057,.05,m)
    trim(f,u,y,.154,b,h,.061,.052,m)
  }else{
    box(u,y+h/2,.143,b,h,.036,'glass')
    trim(f,u,y,.161,b,h,.044,.041,cream)
    box(u,y+h/2,.174,.057,h,.048,cream)
    for(let j=1;j<4;j++)box(u,y+h*j/4,.167,b,.035,.039,cream)
    if(mode==='open'||mode==='round')for(const s of pair){
      const a=u+s*(b*.5+.206)
      const g=new T.BoxGeometry(b*.498,h,.059).rotateY(-s*.719)
      f.solid(a,y+h/2,.317,g,m)
      const face={solid:(_,v,__,p,mat)=>f.solid(a-s*.025,v,.344,p.rotateY(-s*.719),mat)}
      surface(face,photos.blind,0,y+.047,0,b*.491-.057,h-.094)
    }
    if(mode==='round'){
      const r=b*.5
      f.solid(u,y+h,.126,new T.CircleGeometry(r,16,0,PI),'glass')
      arch(f,u,y+h,.126,r,r,.127,stone)
      box(u,y+h+r*.5,.173,.053,r,.043,cream)
    }
    if(mode==='bars'){
      for(let j=-3;j<=3;j++)box(u+b*j/7.78,y+h/2,.239,.028,h+.044,.031,iron)
      for(const t of [.21,.74])box(u,y+h*t,.24,b+.04,.032,.031,iron)
    }
  }
}
function door(f,u,b,paint,round=false,top=2.54){
  const {box,grade}=f,y=grade(u)
  box(u,y+top/2,.09,b+.155,top+.124,.094,0x392f21)
  box(u,y+top/2,.149,b,top,.041,paint)
  trim(f,u,y,.173,b+.096,top,.111,.147,stone)
  for(const s of pair){
    for(const [v,h] of [[.114,.231],[.546,.525],[.904,.112]]){
      trim(f,u+s*b*.243,y+top*(v-h*.5),.173,b*.381,top*h,.034,.044,0x1b2625)
      box(u+s*b*.243,y+top*v,.184,b*.381-.077,top*h-.077,.032,paint)
    }
    f.ball(u+s*.09,y+1.071,.222,.039,.045,.041,warm)
  }
  box(u,y+.028,.179,b+.173,.127,.31,pale)
  box(u,y+top/2,.193,.051,top,.051,0x19201c)
  if(round){
    f.solid(u,y+top,.12,new T.CircleGeometry(b/2,18,0,PI),'glass')
    arch(f,u,y+top,.136,b/2,b/2,.146,pale)
    surface(f,photos.fan,u,y+top,.16,b,b/2,null,b/2)
  }else box(u,y+top+.112,.177,b+.375,.174,.223,pale)
}
function pub(w,f,u,b,i,paint){
  const {box,grade}=f,y=grade(u),tico=i===2,open=2.432
  const t=i===3?0x51a796:i===2||i===4?0xe57142:0xbca05c
  box(u,y+1.397,.094,b+.167,2.804,.086,paint)
  box(u,y+1.25,.142,b-.135,2.435,.027,0x20181a)
  for(const s of pair){
    box(u+s*(b/2-.031),y+open/2,.187,.134,open,.134,paint)
    box(u+s*(b/2+.047),y+open/2,.198,.04,open,.088,0x15181a)
    box(u+s*(b/2-.101),y+open/2,.201,.021,open,.072,warm)
  }
  // Narrow shopfronts. A counter, two lit back shelves, labelled bottles
  // and moving reflections occupy separate planes behind the door stiles.
  if(i===0){
    // Counter menu boards and a separate vertical pass to the kitchen.
    for(let j=-1;j<=1;j++){
      const x=u+j*.857
      box(x,y+1.562,.168,.788,.81,.061,0x59432a)
      box(x,y+1.562,.201,.737,.739,.029,0x171b1a)
      box(x,y+1.841,.218,.494,.039,.013,0xe0a83c)
      for(let k=0;k<6;k++){
        box(x-.081,y+1.738-k*.089,.219,.377+.095*Math.sin(14*k+j),.018,.012,cream)
        box(x+.253,y+1.738-k*.089,.219,.064,.018,.012,0xe0a83c)
      }
    }
    box(u,y+1.008,.183,b-.342,.051,.082,0xa1a29c)
  }else if(i===1){
    box(u,y+1.626,.174,1.277,.856,.069,0x986044)
    arch(f,u,y+1.407,.18,.443,.392,.092,stone)
    f.solid(u,y+1.407,.226,new T.CircleGeometry(.431,12,0,PI).scale(1,.902,1),0x3b2016)
    for(let k=-1;k<=1;k++)f.ball(u+k*.106,y+1.461,.241,.062,.047+.103*(1-Math.abs(k)),.027,redLamp)
    box(u,y+1.345,.208,1.176,.108,.119,0x4b3930)
  }else for(let j=0;j<2;j++){
    const v=y+1.058+j*.494,qty=Math.round(b*5.7)
    box(u,v,.173,b-.223,.06,.043,0x674437)
    box(u,v+.021,.185,b-.231,.017,.035,t)
    for(let k=0;k<qty;k++){
      const x=u+((k+.5)/qty-.5)*(b-.28),h=.16+.031*((7*k+j)%5)
      const col=[0x655e26,0x813d1a,0x4a5f54,0xaa6028,0x32523c][(k+j)%5]
      box(x,v+h/2+.033,.176,.081,h,.034,col)
      box(x,v+h+.082,.173,.038,.097,.032,col)
      box(x,v+h*.397+.041,.197,.065,h*.43,.013,(k+j)%3?0xd1aa73:0xb2533d)
    }
  }
  box(u,y+.423,.169,b-.162,.834,.074,paint)
  box(u,y+.879,.211,b-.111,.084,.076,0x865738)
  for(let k=0;k<4;k++)trim(f,u+((k+.5)/4-.5)*(b-.214),y+.105,.216,(b-.393)/4-.037,.622,.023,.025,black)
  for(let k=-1;k<=1;k++){
    const x=u+k*b*.264
    box(x,y+2.294,.172,.016,.341,.018,iron)
    f.ball(x,y+2.123,.199,.063,.089,.05,tico?redLamp:light)
  }
  glass(w,f,u,y+.091,.222,b-.169,open-.09)
  for(const s of pair){
    box(u+s*(b/2-.118),y+1.188,.253,.071,2.377,.056,paint)
    box(u+s*(b/2-.141),y+1.147,.298,.025,.47,.046,warm)
  }
  box(u,y+.033,.18,b+.215,.143,.347,pale)
  box(u,y+2.652,.211,b+.221,.468,.249,paint)
  label(f,i,u,y+2.473,.339,b+.147,.348)
  if(tico){
    canopy(f,u,y+3.122,.83,b+.48,redLamp,0x392b29)
    label(f,6,u,y+2.236,.274,b-.243,.162)
    for(const s of pair){
      box(u+s*(b/2-.044),y+1.291,.273,.038,2.34,.055,redLamp)
      for(let k=0;k<4;k++)f.ball(u+s*(b*.452-.041*k),y+2.281-.042*k,.294,.063,.131,.049,0x35412d,5)
    }
    for(const [i,v] of [[12,1.91],[13,1.681],[14,1.381],[15,1.228]]){
      box(u+b/2+.478,y+v+.079,.112,.719,.175,.052,paint)
      label(f,i,u+b/2+.478,y+v,.142,.703,.15)
    }
  }
  if(i===3){
    box(u,y+2.959,.241,b+.24,.13,.24,black)
    for(const s of pair)box(u+s*(b/2-.042),y+1.256,.262,.032,2.442,.043,0x36acbe)
    const a=u-b*.5-.443
    box(a,y+1.01,.147,.693,.941,.107,'wood')
    box(a,y+1.01,.213,.626,.866,.037,0x182322)
    label(f,7,a,y+1.183,.235,.569,.162)
    for(let j=0;j<5;j++)box(a,y+1.05-.087*j,.234,.32+.145*Math.sin(j*1.56),.012,.015,cream)
  }
  if(i===1)label(f,5,u,y+2.167,.237,b-.317,.203)
}
function table(w,f,u,seat=false,d=.772){
  const {column,at}=f,y=w.ground(...at(u,d)),r=.333
  column(u,y+.766,d,r,r,.047,seat?0x84523d:0xd7c6ab,18)
  column(u,y+.725,d,r-.022,r-.033,.042,black)
  column(u,y+.382,d,.053,.042,.679,iron)
  column(u,y+.068,d,.151,.239,.094,iron)
  if(seat)for(const a of pair){
    const x=u+.587*a,base=w.ground(...at(x,d))
    column(x,base+.237,d,.169,.15,.452,0x922823,12)
    column(x,base+.476,d,.207,.208,.058,0x815436)
    for(const v of [.086,.351])column(x,base+v,d,.171,.171,.024,0x461e18)
  }
  w.block(...at(u,d),seat?1.626:.69,.69,f.yaw)
}
function heater(w,f,u){
  const d=.57,{column,at}=f,y=w.ground(...at(u,d))
  column(u,y+.314,d,.202,.219,.621,black,10)
  column(u,y+.656,d,.123,.214,.084,iron,10)
  column(u,y+1.239,d,.036,.047,1.184,black)
  column(u,y+1.908,d,.156,.083,.251,iron,10)
  column(u,y+2.043,d,.172,.166,.192,0x826247,12)
  column(u,y+2.164,d,.469,.466,.034,black,18)
  column(u,y+2.218,d,.135,.471,.099,0x8e8170,18)
  w.block(...at(u,d),.487,.475,f.yaw)
}
function flowerPlaque(f,u){
  const {box,ball,grade}=f,y=grade(u)
  door(f,u,1.379,0x2e393d,true,2.565)
  box(u+.995,y+1.561,.142,.398,.282,.051,cream)
  surface(f,photos.plaque,u+.995,y+1.423,.171,.387,.272)
  label(f,10,u-.913,y+1.759,.159,.173,.104)
  for(const a of pair)for(const b of pair)ball(u+.995+a*.168,y+1.561+b*.111,.174,.009,.009,.006,0xb1ada3,5)
  for(let i=0;i<23;i++){
    const x=u+.553+.046*Math.sin(i*.926),h=y+1.172+i*.058
    ball(x,h,.238,.059,.053,.037,0x4f663e,5)
    for(let k=0;k<2;k++)ball(x+.051*Math.cos(i+k*2.1),h+.029*k,.267+.012*k,.041,.04,.031,
      [0xd0989d,0xf3d9d7,0xd17b8e,0xb25373][(i+k)%4],5)
  }
}
// The terrace was surveyed from the street and the 2018 surface model.
// Keep the rear wings away from the portico model facing St George's Square.
function roof(f,a,b,top,target,mat,depth=8.49){
  const {box}=f,u=(a+b)/2,len=b-a,y=Math.min(f.grade(a),f.grade(b))-.197
  if(target>top)box(u,(target+top)/2-.019,-depth/2-.022,len-.006,target-top+.039,depth,mat)
  box(u,(target+y)/2,.016,len-.003,target-y,.102,mat)
  box(u,target-.403,.076,len,.124,.198,stone)
  box(u,target-.252,.095,len,.146,.306,pale)
  box(u,target-.104,.136,len,.115,.376,stone)
  box(u,target+.017,.154,len,.131,.427,pale)
}
function north(w,f,top){
  const {box,grade}=f,U=x=>(x-513.75)/f.tx
  for(const [a,b,h,m] of [[513.75,521.45,11.28,pale],[521.45,528.24,11.33,stone],
    [528.24,537.41,11.02,aged],[537.41,546.39,10.41,stone],[546.39,556.09,9.85,pale],
    [556.09,563.22,10.43,aged],[563.22,575.03,10.26,stone],[575.03,584.51,9.77,pale],[584.51,594.68,9.83,stone]]){
    roof(f,U(a),U(b),top,h,m)
  }
  for(const [x,span,h,y] of [[521,5.82,16.17,11.28],[533,5.63,15.47,11.02],[557,6.342,15.81,9.85]]){
    const u=U(x)
    box(u,(h+y)/2,-7.54,span,h-y,6.18,stone)
    box(u,h,-7.54,span+.226,.166,6.416,pale)
    for(const s of pair)box(u+s*span*.253,h-1.98,-4.404,1.311,1.668,.119,'glass')
  }
  for(const [x,base,b,p,n] of [[518,2.572,4.392,green,6],[525.06,2.673,3.057,0x2d443c,4],
    [533.27,2.33,4.24,0x3b3427,6],[540.813,2.083,3.876,0x71654e,4],
    [549.63,1.925,3.092,0xa4987c,4],[558.77,1.582,4.489,0x45553d,6],
    [567.11,1.475,3.203,0x536456,4],[578.74,1.516,3.87,0x494a3d,6]]){
    gallery(f,U(x),base,b,2.613,p,n)
  }
  for(const [i,x] of [515.4,518.25,520.61,523.447,526.64,530.474,533.799,536.165,539.062,
    542.437,545.059,548.931,552.483,554.77,557.33,560.576,565.32,568.77,572.392,576.588,580.112,583.24].entries()){
    const y=x<537?6.393:x<556?5.961:5.574
    windowBay(f,U(x),y,1.093,1.91,i%3===1?'open':'shut')
  }
  for(const x of [516.28,521.807,529.24,536.369,544.637,553.485,563.676,571.558,575.63,582.697])
    windowBay(f,U(x),x<538?2.602:1.859,1.015,1.977,'bars')
  for(const x of [521.285,537.57,556.015,574.882])pipe(f,U(x),grade(U(x))+.123,9.53)
  // Office and shop centres are control points from the OSM survey.
  pub(w,f,U(517.37),3.221,0,0x262623)
  flowerPlaque(f,U(524.65))
  pub(w,f,U(530.57),1.584,1,0x84261b)
  pub(w,f,U(533.13),2.661,2,0x681f19)
  pub(w,f,U(542.08),2.966,3,0x333d41)
  const t=U(532.72),v=grade(t)
  blade(f,t,v+3.364,1.289,1.163,.739,'tico')
  const l=U(538.557),h=grade(l)
  blade(f,l,h+3.454,1.05,.369,1.566,'newLife')
  blade(f,l,h+2.935,1.05,.746,.544,'music',false)
  box(l,h+3.049,.519,.066,.074,1.018,iron)
  for(const [x,b,m,arched] of [[515.026,1.076,black,false],[520.378,1.33,green,true],[527.841,1.278,green,true],
    [537.019,1.418,0x393229,true],[545.553,1.103,black,false],[548.961,1.551,0x53402e,true],
    [553.412,1.39,0x62685d,false],[557.894,1.474,0x514839,true],[561.862,1.656,green,false],
    [565.412,1.284,0x40352d,false],[568.248,1.441,0x32463e,false],[572.36,1.71,0x493728,true],
    [576.531,1.655,green,false],[581.396,1.351,0x383a39,true]]){
    door(f,U(x),b,m,arched)
  }
  for(const x of [515.824,519.193,535.814,544.523])table(w,f,U(x),true)
  // The green-neon Oxygen doorway has a high fan, a caged lamp and planting.
  const o=U(542.08),v0=grade(o)
  f.solid(o+.949,v0+3.304,.19,new T.CylinderGeometry(.337,.338,.203,18).rotateX(PI/2),0x4d504d)
  for(let j=0;j<4;j++){
    const a=j*PI/2+.39
    box(o+.949+.161*Math.cos(a),v0+3.304+.161*Math.sin(a),.311,.253,.109,.028,0x292c2b,a+.26)
  }
  for(const r of [.09,.19,.29,.34])f.solid(o+.949,v0+3.304,.337,new T.TorusGeometry(r,.012,4,16),iron)
  for(const s of pair){
    const x=o+s*1.829,y=grade(x)
    f.column(x,y+.244,.413,.224,.165,.494,0x594734,9)
    f.column(x,y+.485,.413,.245,.238,.069,0x7b5943,9)
    for(let j=0;j<9;j++){
      const a=j*2.397,g=new T.SphereGeometry(1,5,4).scale(.064,.22+.061*(j%3),.034)
      f.solid(x+.146*Math.cos(a),y+.732+.054*(j%3),.414+.159*Math.sin(a),
        g.rotateZ(.693).rotateY(a),[0x305933,0x51643a,0x6c7338][j%3])
    }
    w.block(...f.at(x,.409),.498,.485,f.yaw)
  }
  for(const x of [522.446,551.206,571.201,584.165])lantern(f,U(x),grade(U(x))+3.662)
  cables(f,0,U(530.16),1.927,1.913)
  cables(f,U(534.17),U(584.49),1.818,1.283)
  // The twin iron balconies face the lane. The bookstore itself faces the
  // steeper cross street, with its cornice and stepped corner pilaster.
  for(const x of [586.889,591.688]){
    const u=U(x)
    door(f,u,1.944,0x48493b,false,2.781)
    for(const [y,mode] of [[1.372,'open'],[5.166,'round']]){
      windowBay(f,u,y,1.302,2.219,mode)
      ironBalcony(f,u,y,2.236,true)
    }
  }
  cornerPier(f,f.L-.457,9.83)
}
function cornerPier(f,u,top){
  const base=f.grade(u)-.137,h=top-base,{box,ball}=f
  box(u,(top+base)*.5,.116,.835,h,.146,stone)
  for(let i=0;i<3;i++){
    const y=base+i*h/3
    trim(f,u,y+.164,.185,.519,h/3-.393,.049,.055,pale)
    for(let j=0;j<8;j++)box(u,y+.42+j*(h/3-.754)/7,.214,.363,(h/3-.568)/8-.047,.069,pale)
  }
  for(const s of pair){
    box(u+s*.156,top+.189,.209,.544,.138,.418,stone,-s*.466)
    ball(u+s*.339,top-.369,.264,.099,.162,.105,pale)
  }
  box(u,top+.347,.22,.124,.221,.183,pale)
}
function bookseller(w,f,top){
  const {box}=f
  roof(f,0,16,top,9.83,stone,3.328)
  cornerPier(f,.486,9.83)
  for(const x of [2.338,7.539,12.073]){
    const y=f.grade(x),b=2.31
    if(x<4){
      box(x,y+1.242,.139,b+.218,2.849,.211,green)
      // Faded fascia over a closed, brown roller shutter in VLT 04.
      box(x,y+1.106,.258,b,2.723,.074,0x715340)
      for(let i=0;i<25;i++)box(x,y-.143+.106*i,.296,b,.019,.033,0x3e3329)
      box(x,y+2.812,.256,b+.345,.741,.301,green)
      box(x,y+3.124,.244,b+.458,.156,.468,0x21352e)
      label(f,8,x,y+2.837,.412,b+.244,.294)
      label(f,9,x,y+2.51,.412,b+.165,.246)
    }
    windowBay(f,x,1.568,1.294,2.173,'open')
    if(x!==7.539)windowBay(f,x,5.494,1.378,2.083,'round')
  }
  // Three dark doors, one standing open in VLT 41. Keep the pale
  // scrollwork in the heads separate from the panels below it.
  const ref=points=>['ak-arches',500,373,points]
  for(const [i,u] of [4.671,7.539,10.405].entries()){
    const floor=f.grade(u),b=1.481,y=floor+.178
    for(const s of pair){
      box(u+s*.847,y+1.416,.083,.219,3.053,.244,pale)
      for(let k=0;k<7;k++)box(u+s*.941,y+.186+k*.414,.119,.307,.389,.128,pale)
    }
    box(u,y+1.318,.052,b,2.651,.086,black)
    if(i!==1){
      surface(f,ref([78,69,178,81,179,290,76,307]),u,y,.114,b,2.667)
      for(const s of pair){
        for(const [v,h] of [[.377,.569],[1.314,1.022],[2.289,.376]])
          trim(f,u+s*.355,y+v-h/2,.143,.517,h,.038,.038,green)
        f.ball(u+s*.149,y+1.28,.159,.049,.049,.051,warm)
      }
    }else surface(f,ref([276,102,327,106,326,294,277,303]),u,y,.153,b,2.667)
    box(u,y+2.619,.152,b,.154,.089,green)
    arch(f,u,y+2.681,.139,b/2,b/2,.177,pale)
    surface(f,ref([79,0,174,13,178,64,76,52]),u,y+2.674,.163,b,.737,null,.737)
    box(u,y-.097,.138,b+.096,.212,.311,pale)
    if(i===1){
      for(const [v,p] of [[2.096,[215,126,252,129,253,149,215,148]],[1.76,[215,154,252,157,252,178,215,178]],[1.413,[217,187,252,187,252,209,217,208]]]){
        box(u-1.44,y+v,.119,.721,.297,.098,black)
        surface(f,ref(p),u-1.44,y+v-.129,.171,.681,.26)
      }
    }
  }
  gallery(f,7.539,1.116,3.179,2.982,green,4,'sash')
  gallery(f,7.539,5.371,6.448,2.849,green,9,'long')
  for(const x of [2.856,12.224]){
    ironBalcony(f,x,5.371,2.812,true)
    ironBalcony(f,x,1.165,2.539,true)
  }
  pipe(f,14.748,f.grade(14.748)+.147,9.513)
  door(f,15.192,1.096,0x282b2c)
  cables(f,.446,15.878,.789,-.306)
}
// Ground-floor openings face the street. Splendid's glass-fronted room
// turns the corner above the lamps and the older ground floor grilles.
function returnGallery(f,a,b,end){
  const {box}=f,h=2.722,y=4.492,span=b-a,u=(a+b)/2
  box(u,y-.129,.466,span,.244,.989,pale)
  box(u,y+h*.5,.461,span,h,.901,green)
  const n=Math.round(span/1.317)
  for(let i=0;i<n;i++){
    const x=a+(i+.5)*span/n
    surface(f,photos.panels,x,y,.923,span/n,h)
    box(x,y+h*.639,.937,.058,h*.654,.021,green)
    box(x+span/n*.5,y+h*.52,.934,.069,h,.049,green)
    if((i+(end?0:1))%2===0)corbel(f,x,y-.141,1.039)
  }
  for(const [v,t,p] of [[0,.114,1],[.287,.099,.979],[.777,.072,.977],[.966,.149,1.019],[1,.078,1.104]])
    box(u,y+v*h,p*.5,span+.018,t,p,green)
  if(end){
    const plan=new T.Shape()
    plan.moveTo(.035,-.958);plan.lineTo(-.958,.035);plan.lineTo(.035,.035);plan.closePath()
    const slab=(height)=>new T.ExtrudeGeometry(plan,{depth:height,bevelEnabled:false}).rotateX(-PI/2)
    f.solid(0,y-.254,0,slab(.23),pale)
    f.solid(0,y-.026,0,slab(h+.066),green)
    // The diagonal two-light face joins the straight and return frames.
    const g={solid:(u,y,d,mesh,m)=>f.solid(-.463-d*Math.SQRT1_2,y,.463+d*Math.SQRT1_2,
      mesh.rotateY(-PI/4),m)}
    const b=1.331
    const turn=(v,h,t,m)=>f.solid(-.448,y+v,.448,new T.BoxGeometry(b,h,t).rotateY(-PI/4),m)
    turn(-.118,.249,.168,pale)
    turn(h/2,h,.121,green)
    surface(g,photos.panels,0,y,.071,b,h)
    for(const v of [.012,.28,.779,.98])turn(v*h,.089,.254,green)
    turn(h+.061,.055,.348,stone)
  }
}
function splendidReturn(w,f,top){
  const {box}=f
  roof(f,0,16,top,9.149,aged,4.269)
  returnGallery(f,.296,16,false)
  for(const x of [1.465,7.011,12.354]){
    const y=f.grade(x)
    if(x===7.011)door(f,x,1.519,0x343b36,false,2.714)
    else box(x,y+1.058,.089,1.542,2.429,.071,0x5b6655)
  }
  for(const x of [5.381,10.766]){
    const y=1.394
    windowBay(f,x,y,1.217,1.624,'bars')
    for(let j=-3;j<=3;j++){
      const u=x+j*.182
      line(f,u,y+1.649,.301,u,y+.445,.581,.023,0x36372e)
      line(f,u,y+.445,.581,u,y-.088,.282,.023,0x36372e)
    }
    for(const [v,d] of [[.101,.38],[.452,.581],[.986,.468],[1.54,.366]])box(x,y+v,d,1.278,.033,.033,iron)
  }
  for(const x of [2.449,6.291,9.89,13.715])corbel(f,x,4.239,1.036)
  cables(f,.3,16,1.006,.451)
}
function guard(w,f,top){
  const U=x=>(x-594.75)/f.tx,{grade,box}=f
  for(const [a,b,h,m] of [[594.75,578.05,9.149,aged],[578.05,563.83,9.364,stone],
    [563.83,547.3,10.741,pale],[547.3,539.32,9.827,stone],[539.32,521.39,9.76,aged],[521.39,513.95,9.91,stone]]){
    roof(f,U(a),U(b),top,h,m)
  }
  returnGallery(f,0,4.549,true)
  const u=U(593.28),base=grade(u)
  blade(f,u,base+3.769,1.135,.472,1.853,'spl')
  blade(f,u,base+3.115,1.135,.518,.602,'cocktails',false)
  box(u,base+3.824,.61,.042,.045,1.113,iron)
  line(f,u,base+4.006,.089,u,base+4.784,.884,.024,iron)
  surface(f,photos.street,.546,base+2.325,.104,.84,.478)
  lantern(f,U(592.22),base+2.677)
  door(f,U(590.104),1.552,0x264037,false,2.585)
  for(const x of [586.037,581.493,577.368,572.952,568.871,564.705,560.038,555.178,551.231,547.429,
    542.975,538.347,534.286,529.434,524.524,519.662,515.994]){
    const u=U(x),y=x>564?4.997:x>547?6.091:5.399
    windowBay(f,u,y,1.122,1.962,(x>579||x<522)?'open':'shut')
  }
  for(const x of [587.302,582.483,578.252,573.877,570.414,566.033,560.651,556.555,551.986,547.606,544.914,
    541.835,538.53,522.641,519.537,516.122]){
    const u=U(x),y=x>564?1.914:2.163
    windowBay(f,u,y,1.136,x>564?1.432:1.857,x>564?'bars':'shut')
  }
  for(const x of [588.642,579.134,557.006,545.812,536.356,521.587])pipe(f,U(x),grade(U(x))+.069,8.865)
  for(const [x,b,m,r] of [[585.295,1.325,green,false],[579.962,1.586,green,false],
    [575.659,1.835,0x45342e,true],[569.296,1.577,0x64705c,false],[557.31,1.275,green,false],
    [552.325,1.645,0x433834,true],[548.662,1.27,0x2f493b,false],[541.781,1.351,0x353b2c,false],
    [524.465,1.207,0x3b453a,false],[520.904,1.618,0x292523,true],[516.492,1.97,0x31413b,false]]){
    door(f,U(x),b,m,r)
  }
  pub(w,f,U(563.07),2.478,4,0x422128)
  const r=U(563.07),y=grade(r)
  label(f,11,r+1.552,y+1.677,.137,.199,.109)
  blade(f,r+.331,y+3.029,1.116,.922,.363,4)
  // Red MALATA on stepped light boxes with a shorter turquoise return.
  const p=U(545.197),v=grade(p)
  blade(f,p,v+3.097,1.068,.509,2.109,'malta')
  blade(f,p,v+2.657,.925,.804,.441,'lounge',false)
  box(p,v+3.327,.543,.059,.042,1.044,iron)
  box(U(550.078),grade(U(550.078))+2.851,.356,.325,.289,.529,0x676765)
  for(const x of [578.447,567.105,554.824,539.806,517.86])lantern(f,U(x),grade(U(x))+3.192)
  // Infill and worn render facing the metal hood at Tico-Tico.
  for(const [x,b] of [[534.188,2.351],[529.512,2.148]]){
    const p=U(x),v=grade(p)
    box(p,v+1.607,.112,b+.249,3.252,.098,aged)
    box(p,v+3.189,.159,b+.254,.193,.101,stone)
    for(const s of pair)box(p+s*(b/2+.031),v+1.552,.155,.107,3.055,.055,stone)
    surface(f,photos.blocked,p,v-.026,.163,b,3.095)
  }
  for(const [x,b] of [[532.096,1.432],[527.406,1.573],[536.997,1.174]]){
    const u=U(x),v=grade(u)
    surface(f,photos.plaster,u,v+.029,.108,b,2.609)
  }
  const a=U(531.199)
  windowBay(f,a,1.982,1.401,1.712,'bars')
  for(let i=-4;i<=4;i++)line(f,a+i*.162,1.966,.332,a+i*.162,2.437,.479,.019,iron)
  for(const x of [525.386,531.411,537.709])heater(w,f,U(x))
  for(const x of [527.023,529.098,533.149,535.334,539.236])table(w,f,U(x),x!==529.098)
  cables(f,0,U(578.25),.953,1.071)
  cables(f,U(578.25),U(549.023),1.508,1.363)
  cables(f,U(548.597),f.L,1.416,1.479)
}
// The window bars, painted joinery and tiny shelf details share unit cubes.
// Keep photographed planes and limestone in the world-space material batch.
const unit=new T.BoxGeometry(),painted=new T.MeshLambertMaterial()
painted.name='Strait Street behind the Main Guard'
function fittings(w,f,build){
  const parts=[]
  const box=(u,y,d,b,h,t,m,rz=0,rx=0)=>{
    if(typeof m!=='number')return f.box(u,y,d,b,h,t,m,rz,rx)
    parts.push([u,y,d,b,h,t,m,rz,rx])
  }
  build({...f,box})
  if(!parts.length)return
  const mesh=new T.InstancedMesh(unit,painted,parts.length)
  const v=new T.Vector3(),q=new T.Quaternion(),e=new T.Euler(),scale=new T.Vector3()
  const matrix=new T.Matrix4(),color=new T.Color()
  for(let i=0;i<parts.length;i++){
    const [u,y,d,b,h,t,m,rz,rx]=parts[i],[x,z]=f.at(u,d)
    q.setFromEuler(e.set(rx,f.yaw,rz,'YXZ'))
    mesh.setMatrixAt(i,matrix.compose(v.set(x,y,z),q,scale.set(b,h,t)))
    mesh.setColorAt(i,color.setHex(m))
  }
  mesh.name=painted.name
  mesh.matrixAutoUpdate=false;mesh.castShadow=mesh.receiveShadow=true
  mesh.computeBoundingSphere()
  w.scene.add(mesh)
  const {center,radius}=mesh.boundingSphere
  w.tick(()=>{if(w.camera)mesh.visible=Math.hypot(center.x-w.camera.position.x,center.z-w.camera.position.z)<radius+155})
}
export function straitGuard(w,f,top,id){
  makeSigns(w)
  const model=id===261426833?(f.L<20?splendidReturn:guard):(f.L<20?bookseller:north)
  fittings(w,f,frame=>model(w,frame,top))
}
