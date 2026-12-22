import * as T from 'three'
import {annaFrame,annaDoor,annaPipe,annaWire,annaUnit,annaGrate,annaRail} from './annaStreet.js'
import {glass,surface} from './storefront.js'
import {crown} from './merchantsStone.js'

// Looking uphill from the crossing, the photographed "182" is on the
// crimson residential door. The operator lists the grocery next to it as 183.
const lot=261426842,shop=7.96
const openings=rows=>rows.map(([centre,width,depth,height])=>({centre,width,depth,height}))
const paul=openings([[1.937,1.402,.625,2.8],[4.979,1.306,.69,3.207],
  [shop,2.676,3.935,3.162],[11.535,1.268,.703,3.207],[14.964,1.3,.594,2.96],
  [19.906,1.78,.86,3.267],[23.85,1.298,.602,2.739],[29.362,1.519,.739,3.007],
  [33.658,1.398,.477,2.639],[39.184,1.463,.563,2.8],[43.816,1.198,.576,2.877],
  [47.751,2.115,.883,3.131],[52.18,1.308,.632,2.909]])
const nicholas=openings([[2.228,1.287,.646,2.55],[7.418,1.713,.636,2.674],
  [11.938,1.33,.472,2.82],[17.204,1.302,.615,2.664],[21.914,1.594,.566,2.791],
  [26.398,1.254,.547,2.555],[31.998,1.595,.759,3.092],[37.018,1.261,.619,2.863],
  [42.053,1.412,.686,3.073],[45.477,1.212,.615,2.903]])
export function paulMarketCuts(id,edge){
  if(id===lot)return edge===2?paul:edge===1?nicholas:undefined
}
// Stepped parapet estimates from near-street samples of the 2018 surface
// model. The taller surface behind the first parapet is set back.
const terraces={
  1:[-11.57,-9.58,-4.57,-4.57,-3.69,-3.69,-5.51,-5.51,2.38,2.38,2.38,2.38],
  2:[2.38,2.38,2.38,6.25,3.33,3.33,1.28,.44,.44,1.28,1.28,11.36,11.36]
}
export function paulMarketRoofs(id,edge,bays){
  if(id!==lot||!terraces[edge])return
  for(const [i,bay]of bays.entries())bay.roof=terraces[edge][i]??bay.roof
}
const S=[-1,1],stone='stone',pale='light',aged='dark',iron=0x252b2d,umber=0x704535
const russet=0x933b38,wine=0x771d31,darkWine=0x532030,indigo=0x254681,cobalt=0x3968a5
const bottle=0x154637,deep=0x122f2b,chalk=0xe3d7bd,grey=0x617679
const src=q=>['pm-uphill',1330,977,q]
const maroon=src([280,36,333,36,334,102,280,102])
const lattice=src([149,409,200,440,200,485,148,458])
const number=src([119,448,138,458,138,475,119,465])
const darkGlass=src([293,252,324,251,323,311,293,311])
const curtain=src([165,62,201,92,200,229,164,194])
const moonGlass=src([914,233,943,229,941,274,914,276])
const cloudGlass=src([1174,258,1197,247,1196,317,1173,330])
const ironArch=src([1015,503,1040,493,1044,542,1016,554])
const lights=[moonGlass,darkGlass,curtain,cloudGlass]
// Most of the street is seen lengthwise, so the short glass lights in
// the returns matter as much as those across the front.
function sidePane(f,s,x,y,d,b,h,photo){
  surface({solid:(u,Y,z,g,m)=>f.solid(u,Y,z,g.rotateY(s*Math.PI/2),m)},
    photo,x,y,d,b,h)
}
function border(f,x,y,z,b,h,s,c){
  for(const t of S){
    f.bar(x+t*b/2,y,z,s,h+s,.034,c)
    f.bar(x,y+t*h/2,z,b,s,.036,c)
  }
}
function sash(f,x,y,b,h,c,style=0){
  f.box(x,y+h*.5,.041,b+.067,h+.048,.054,0x423c32)
  f.bar(x,y+h*.5,.086,b,h,.043,c)
  const leaf=b*.5-.074
  for(const s of S){
    const a=x+s*(b*.247-.005)
    if(style===4){
      f.bar(a,y+h/2,.124,leaf,h-.103,.042,0x353934)
      for(let k=0;k<15;k++)f.bar(a,y+.14+(h-.28)*k/14,.167,leaf,.076,.055,c,0,.559)
    }else surface(f,lights[style],a,y+.061,.113,leaf,h-.122)
    border(f,a,y+h/2,.149,leaf,h-.131,.041,c)
  }
  if(style!==4)f.bar(x,y+h*(style===2?.675:.507),.153,b,.034,.036,c)
  for(const s of S)f.box(x+s*(b+.11)/2,y+h/2,.064,.114,h+.086,.11,stone)
  f.box(x,y-.052,.115,b+.313,.108,.209,pale)
  f.box(x,y+h+.074,.096,b+.283,.154,.159,stone)
}
function corbel(f,x,y,d){
  const t=new T.Shape()
  t.moveTo(0,0);t.lineTo(0,-.584);t.lineTo(.161,-.584)
  t.bezierCurveTo(.195,-.199,d*.82,-.382,d*.922,-.1)
  t.lineTo(d*.922,0);t.closePath()
  const g=new T.ExtrudeGeometry(t,{bevelEnabled:false,depth:.243,curveSegments:5})
  f.solid(x+.1215,y,0,g.rotateY(-Math.PI/2),stone)
  f.box(x,y-.057,d*.482,.278,.112,d*.953,pale)
  f.box(x,y-.546,.123,.269,.092,.187,pale)
}
// Deep tiered gallariji with solid aprons, glazed returns and a separate
// strip of high lights. The red panels are sampled from the case above 183.
function loggia(f,x,y,b,h,c,n=4,d=.882){
  const pitch=b/n,sill=y+h*.339,top=y+h,split=y+h*.769
  const red=c===wine||c===darkWine,shade=red?0x491527:c===chalk?0xbfa785:0x202f3c
  f.box(x,y-.089,d*.485,b+.19,.186,d+.151,stone)
  f.box(x,y-.035,d*.534,b+.264,.083,d+.112,pale)
  for(const k of [-.408,0,.408])corbel(f,x+b*k,y-.174,d)
  f.box(x,y+h*.5,d*.475,b,h,d*.935,c)
  for(const s of S){
    const a=x+s*b*.5
    f.bar(a,y+h*.538,d*.53,.068,h*.371,d*.651,shade)
    f.bar(a,y+h*.86,d*.53,.068,h*.168,d*.651,0x57616a)
    sidePane(f,s,a+s*.039,y+h*.399,d*.492,d*.558,h*.301,red?darkGlass:moonGlass)
    sidePane(f,s,a+s*.039,y+h*.803,d*.492,d*.558,h*.102,cloudGlass)
    f.bar(a,y+h*.165,d*.53,.108,h*.242,d*.63,shade)
    f.bar(a+s*.025,y+h*.165,d*.53,.097,h*.175,d*.518,c)
    if(red)sidePane(f,s,a+s*.076,y+h*.047,d*.49,d*.614,h*.237,maroon)
    for(const dy of [.319,.364,.743,.961])f.bar(a,y+h*dy,d*.491,.129,.073,d*.974,c)
    for(const j of [.125,.847])f.bar(a,y+h/2,d*j,.115,h,d*.077,c)
  }
  for(let j=0;j<n;j++){
    const a=x-b/2+(j+.5)*pitch, w=pitch-.096
    if(red)surface(f,maroon,a,y+.05,d-.008,w,h*.271)
    else{
      f.bar(a,y+h*.165,d-.03,w,h*.249,.064,shade)
      f.bar(a,y+h*.165,d+.005,w-.036,h*.218,.035,c)
      border(f,a,y+h*.165,d+.027,w-.132,h*.186,.022,c)
    }
    const sample=red?(j===1?curtain:darkGlass):lights[(j+Math.floor(x))%4]
    surface(f,sample,a,sill+.036,d-.016,w,split-sill-.069)
    f.bar(a,split+(top-split)*.478,d-.027,w,top-split-.126,.057,j%2?0x7e8581:0x555b5c)
  }
  for(let j=0;j<=n;j++)f.bar(x-b/2+j*pitch,y+h*.5,d+.016,.086,h,.096,c)
  for(const [Y,H,V,C]of [[y+.043,.086,.123,c],[sill-.051,.052,.137,shade],[sill+.018,.105,.161,c],
    [split,.072,.137,c],[top-.073,.1,.196,c],[top,.066,.247,shade]])
    f.bar(x,Y,d+.014,b+.144,H,V,C)
  f.box(x,top+.046,d*.53,b+.285,.092,d+.222,c)
}

// Lettering and the small Valletta sticker are drawn locally. No part of a
// commercial image or a Google street view forms a texture in this scene.
function print(f,key,x,y,d,b,h,W,H,paint,transparent=false){
  const mats=f.w.mats
  if(!mats[key]){
    const a=document.createElement('canvas');a.width=W;a.height=H
    const k=a.getContext('2d')
    k.textAlign='center';k.textBaseline='middle';k.lineJoin='round';k.lineCap='round'
    paint(k)
    const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    const m=new T.MeshBasicMaterial({name:key,map,transparent,depthWrite:!transparent,side:T.DoubleSide})
    mats[key]=m
  }
  f.solid(x,y,d,new T.PlaneGeometry(b,h),key)
}
function badge(k,x,y,r){
  k.fillStyle='#063d32';k.beginPath();k.arc(x,y,r,0,2*Math.PI);k.fill()
  k.strokeStyle='#fffff5';k.lineWidth=r*.055;k.stroke()
  k.save();k.translate(x-r*.726,y-r*.508);k.scale(r/100,r/100)
  k.strokeStyle='#fffdf1';k.lineWidth=12
  k.beginPath();k.moveTo(-1,48);k.bezierCurveTo(23,-10,51,-20,11,86)
  k.bezierCurveTo(87,-49,71,-1,50,76);k.bezierCurveTo(114,-46,99,-8,82,65)
  k.bezierCurveTo(75,94,91,97,99,69);k.stroke()
  k.beginPath();k.moveTo(119,25);k.bezierCurveTo(85,94,113,113,147,28)
  k.bezierCurveTo(137,76,119,159,85,119);k.stroke();k.restore()
}
// Original crowned-lion illustration for the wide display on the left.
// The top of the glass and gaps around the print still show the shelves.
function display(k){
  const ink='#422924',honey='#f3ba39',chestnut='#8b4831'
  function shape(c,points,t=5){
    k.beginPath()
    for(const p of points)p.length===2?k.lineTo(...p):k.bezierCurveTo(...p)
    k.closePath();k.fillStyle=c;k.fill();k.lineWidth=t;k.strokeStyle=ink;k.stroke()
  }
  function disk(x,y,r,c){
    k.beginPath();k.arc(x,y,r,0,Math.PI*2);k.fillStyle=c;k.fill()
    k.strokeStyle=ink;k.lineWidth=5;k.stroke()
  }
  shape('#073b30',[[647,577],[709,580],[932,539],[986,532],[986,772],[583,772]])
  shape('#ae3226',[[184,432],[347,458],[448,768],[0,768],[0,724],[54,569],[94,489]])
  shape(honey,[[170,525],[325,498],[400,614],[473,678],[506,608],[569,634],[529,763],
    [86,763],[98,719],[163,668],[87,681],[41,745],[2,736],[23,646]])
  for(const [x,y] of [[238,229],[333,234],[345,347],[265,405],[142,391],[100,271],[142,171]])
    disk(x,y,88,chestnut)
  shape(chestnut,[[96,189],[117,111,242,102,311,161],[399,208,415,366,334,469],
    [238,555],[246,508],[137,556],[159,500],[74,438,39,362,67,297]])
  disk(131,210,42,honey);disk(131,210,25,'#c37639')
  shape(honey,[[173,301],[124,165,289,128,324,252],[338,276],[394,317],[375,396,344,422,292,427],[181,376]])
  shape('#f9da88',[[213,327],[238,312,326,350,365,304],[425,386,310,460,239,391],[235,347]])
  for(const x of [229,312]){
    disk(x,260,19,'#fff8e6');disk(x+6,259,8,ink)
    shape(ink,[[x-32,238],[x-3,211],[x+23,236],[x,226]])
  }
  shape(ink,[[297,285],[371,289],[346,324],[318,324]])
  shape('#f5bc37',[[167,129],[143,60],[203,95],[228,28],[264,95],[316,54],[301,131]])
  shape('#e0522d',[[172,118],[296,119],[301,143],[173,142]])
  for(const x of [186,234,281])disk(x,131,7,'#f9d166')
  shape('#e2a244',[[508,414],[539,413],[548,771],[504,771]])
  shape('#fbca45',[[476,371],[570,371],[544,437],[508,437]])
  shape('#eb612e',[[484,358],[478,314,509,288,512,252],[537,291],[562,267],[552,342],[542,358]])
  shape(honey,[[475,605],[460,548,500,528,553,549],[591,583,578,645,539,661],[486,658]])
  for(let i=0;i<3;i++)shape(honey,[[505,557+i*32],[564,539+i*32,580,601+i*32,511,588+i*32]],3)
  k.fillStyle=ink;k.font='italic bold 39px Georgia';k.fillText('Viva',248,661);k.fillText('Valletta',245,707)
  k.fillStyle='#faf9ec';k.shadowColor='#0b1110';k.shadowBlur=6
  k.font='italic bold 49px Arial';k.fillText('We are open',782,113);k.fillText('06:00–22:00',781,178)
  badge(k,757,478,102)
  k.fillStyle='#fff';k.font='bold italic 103px Arial';k.fillText('my.mt',785,688)
}
function grocery(f,cut){
  const {centre:x,width:b,depth:d,height:h}=cut
  const base=f.grade(x),y=base+.166,cap=base+h
  // A real recess opens through the street shell. Light coves, ceiling
  // tracks, chillers, produce crates and bottles can be seen through glass.
  const glow=new T.MeshBasicMaterial({name:'Market strip light',color:0xfffae1})
  const interior=new T.MeshLambertMaterial({name:'Painted shop wall',color:0xe9e0c6,emissive:0x62594f})
  const tile=new T.MeshLambertMaterial({name:'Market terrazzo',color:0xcbc7bc,emissive:0x4b4740})
  f.box(x,y-.153,-d*.5,b,.309,d,tile)
  f.box(x,cap-.059,-d*.5,b,.096,d,interior)
  f.box(x,y+1.461,-d+.072,b,2.992,.099,interior)
  for(const s of S){
    f.box(x+s*(b*.5-.031),y+1.463,-d*.5,.052,2.959,d-.033,interior)
    f.bar(x+s*.432,cap-.127,-2.119,.049,.053,3.38,iron)
    for(let j=0;j<4;j++){
      f.column(x+s*.432,cap-.212,-.689-j*.914,.071,.071,.139,iron,8)
      f.column(x+s*.432,cap-.288,-.689-j*.914,.054,.061,.017,glow,8)
    }
    for(let j=0;j<2;j++)f.box(x+s*.903,cap-.125,-1.226-j*1.64,.062,.027,1.468,glow)
    f.ball(x+s*(b/2-.069),y+1.97,-.282,.068,.122,.119,glow,9)
  }
  for(let j=0;j<=5;j++)f.bar(x,y+.004,-.13-.711*j,b-.075,.003,.013,0x8f8a80)
  for(let j=-1;j<=1;j++)f.bar(x+j*.656,y+.004,-d/2,.013,.003,d,0x8f8a80)
  const stock=[0x258b77,0xb92420,0xda852f,0xfff0bc,0x377895,0x814e2d,0x699f3c,0xe6b440]
  // Rear fridges. Standalone vertical light strips separate the glass doors.
  f.box(x,y+1.185,-d+.219,b-.211,2.326,.213,deep)
  for(let i=0;i<4;i++)f.box(x+(i-1.5)*.755,y+1.213,-d+.61,.031,1.911,.046,glow)
  for(let j=0;j<5;j++){
    const Y=y+.287+j*.379
    f.bar(x,Y,-d+.426,b-.313,.055,.432,0xefeadd)
    for(let i=0;i<15;i++){
      const u=x+(i-7)*.148,c=stock[(Math.floor(i/3)+j*3)%8]
      const h=.21+((13*i+7*j)%5)*.019
      f.bar(u,Y+h/2+.029,-d+.46,.117,h,.166,c)
      f.bar(u,Y+h*.54,-d+.542,.111,h*.35,.007,j%2?0xeadab6:0xebeddd)
      if(j<3)f.bar(u,Y+h+.051,-d+.458,.057,.058,.065,c)
    }
  }
  glass(f.w,f,x,y+.229,-d+.646,b-.312,1.983)
  f.box(x,y+2.319,-d+.486,b-.269,.221,.33,bottle)
  print(f,'pm-back',x,y+2.314,-d+.66,1.37,.169,512,64,k=>{
    k.fillStyle='#0c4537';k.fillRect(0,0,512,64);k.fillStyle='#fff7ef';k.font='bold 39px Arial';k.fillText('CHILLED DRINKS',256,36)
  })
  // Near-side shelving is staggered to keep the central aisle open.
  for(const s of S){
    const a=x+s*.997
    f.bar(a+s*.211,y+1.133,-2.164,.092,2.156,2.272,bottle)
    f.bar(a,y+.164,-2.146,.429,.319,2.267,0x786042)
    for(let j=0;j<5;j++){
      const Y=y+.326+j*.369
      f.bar(a,Y,-2.165,.442,.043,2.224,0xc6b4a1)
      f.bar(a-s*.224,Y,-2.165,.015,.057,2.242,0xe4ddba)
      for(let i=0;i<12;i++){
        const H=.208+((i+3*j)%6)*.019,c=stock[(Math.floor(i/3)+2*j+(s===1?1:3))%8],z=-1.165-i*.185
        f.bar(a-s*.043,Y+.021+H*.5,z,.262,H,.149,c)
        f.bar(a-s*.176,Y+.051+H*.5,z,.012,.096,.134,j%3?0xefe3ce:0xe5c674)
      }
    }
  }
  for(let j=0;j<3;j++){
    const Y=y+.442+j*.338,z=-.713-j*.089
    f.bar(x-.917,Y-.068,z,.665,.162,.363,0x916336,0,.161)
    f.bar(x-.917,Y-.015,z+.179,.685,.123,.041,0xbf8753,0,.161)
    for(let k=0;k<2;k++)for(let i=0;i<5;i++)
      f.ball(x-1.171+.124*i,Y+.063+.016*Math.cos(i*2+j)+k*.04,z+.082-k*.129,
        .054+i*.003,.061,.059,[0x92ae34,0xe88820,0xb33428][j],5)
  }
  // The shop front is asymmetrical. A large fixed display occupies the
  // left part, with a single glazed door to its right under the deep soffit.
  const a=x-.493,leaf=x+.788,green=0x173a30
  f.box(x,base+.024,-.119,b,.197,.596,0x968c7c)
  f.box(x,base+.142,-.226,b-.026,.067,.465,0xc6bfb0)
  for(const s of S){
    const u=x+s*(b/2+.123)
    f.box(u,base+1.841,.112,.316,3.713,.308,green)
    f.box(u,base+.444,.131,.335,.968,.335,0x393936)
    for(const t of [.952,2.774,3.027,3.493,3.765])f.bar(u,base+t,.271,.344,.047,.122,0x1f4335)
    for(const r of S)f.bar(u+r*.136,base+1.863,.284,.027,1.712,.04,0x224337)
    f.bar(x+s*(b/2-.023),base+1.577,-.239,.109,2.884,.538,green)
    f.bar(x,y+1.274+s*1.248,-.428,b-.13,.086,.102,bottle)
  }
  f.bar(x+.312,y+1.26,-.411,.107,2.533,.083,green)
  f.bar(a,y+.333,-.417,1.565,.566,.087,green)
  for(const s of S){
    f.bar(a+s*.708,y+.342,-.352,.039,.408,.041,bottle)
    f.bar(a,y+.342+s*.195,-.349,1.419,.04,.046,bottle)
  }
  glass(f.w,f,leaf,y+.091,-.44,.866,2.324)
  glass(f.w,f,a,y+.647,-.44,1.485,1.745)
  print(f,'pm-window',a,y+1.34,-.37,1.471,1.346,1000,766,display,true)
  print(f,'pm-roundel',leaf,y+1.495,-.369,.46,.46,256,256,k=>badge(k,128,128,119),true)
  f.box(x,base+2.769,-.043,b,.166,.761,deep)
  for(const u of [-.942,-.376,.39,.976])f.column(x+u,base+2.675,-.013,.034,.045,.019,glow,10)
  // The sign stands clear of the horizontal louvres and a moulded cap.
  f.box(x,base+3.232,.167,b+.044,.87,.39,0x111d18)
  for(let j=0;j<15;j++)f.bar(x,base+2.83+.057*j,.376,b+.013,.021,.045,0x28372e)
  for(const s of S)f.bar(x+s*.543,base+3.204,.398,.048,.867,.063,green)
  for(const h of [2.794,3.664,3.747])f.box(x,base+h,.189,b+.73,.071,.479,green)
  print(f,'pm-Market',x,base+3.313,.449,1.912,.479,1200,291,k=>{
    k.shadowColor='#10231b';k.shadowBlur=10
    badge(k,137,144,128)
    k.textAlign='left';k.fillStyle='#fffefa';k.font='bold italic 165px Arial'
    k.fillText('Convenience',254,148,922)
  },true)
  for(const [u,c] of [[.972,0xa42525],[.777,0xeee5cd],[1.18,0xcfc9b2]]){
    f.box(x+u,base+3.897,.119,.141,.209,.194,c)
    f.ball(x+u,base+3.923,.224,.034,.043,.027,chalk,7)
  }
  f.box(x+.455,base+3.883,.279,.218,.169,.148,0x645b4e,0,.417)
  f.bar(x+.455,base+3.884,.369,.202,.138,.026,0xe8dfcf,0,.417)
}

// The shuttered bay in the 2025 view is gone in the operator's 2026
// exterior. A weathered stone sill and two boarded panels remain.
function formerGallery(f,x,y){
  const span=1.786
  f.box(x,y+1.399,.064,span,2.687,.114,0xa69980)
  f.box(x,y+1.176,.135,1.123,2.16,.069,0x6f5138)
  for(let j=0;j<2;j++)f.box(x,y+.645+j*1.078,.177,1.094,1.054,.04,j?0xc98f52:0xc59561)
  for(const s of S){
    f.box(x+s*.822,y+1.326,.186,.221,2.758,.344,0xddc79e)
    f.box(x+s*.615,y+2.583,.197,.431,.228,.319,0xd9c19a,s*.781)
  }
  f.box(x,y+2.712,.209,1.886,.179,.277,0xe0cda6)
  f.box(x,y-.033,.327,2.038,.225,.691,0xa28b6c)
  for(const s of S)f.box(x+s*.593,y-.269,.225,.274,.276,.456,0x756249)
  // Broken vertical staining beside the reveal, denser near the sill.
  print(f,'pm-sill',x,y+1.117,.08,2.787,3.704,330,470,k=>{
    for(let j=1;j<=4750;j++){
      const u=Math.sin(j*9.243),v=Math.sin(j*1.281),t=.5+.5*Math.sin(j*17.196)
      const X=165+(j%2?1:-1)*(118+29*u*t),Y=372*t+16*v
      k.fillStyle='rgba(51,38,26,'+(.031+t*.094)+')'
      k.fillRect(X,Y,2+u*1.9,3+5*t)
    }
  },true)
  f.box(x+1.571,y+1.326,.096,.463,.652,.162,0x51483b)
  f.bar(x+1.571,y+1.326,.177,.385,.559,.053,0x332f27)
  annaWire(f,[[x+.941,y+2.282,.136],[x+1.357,y+2.195,.163],[x+2.029,y+2.133,.17],[x+2.624,y+1.123,.139]],.013,iron)
}

function door(f,cut,col,rise=0,fan=null){
  const {centre:x,width:b,height:h,depth:d}=cut,y=f.grade(x),cap=y+h
  annaDoor(f,cut,col,rise)
  if(fan){
    const z=-d+.146,H=Math.min(.496,h*.16)
    f.bar(x,cap-H/2,z,b-.127,H,.045,0x261e19)
    surface(f,fan,x,cap-H+.026,z+.032,b-.146,H-.056)
    f.bar(x,cap-H,z+.025,b-.066,.091,.074,col)
  }
  if(rise){
    f.box(x,cap-.026,.132,.196,.289,.198,pale)
    for(const s of S)f.box(x+s*(b/2+.059),cap-rise,.136,.261,.089,.228,pale)
  }
}
function streetTablet(f,x,y,text){
  f.box(x,y,.089,1.079,.401,.098,pale)
  print(f,'pm-'+text,x,y,.143,1.045,.365,608,216,k=>{
    k.fillStyle='#f7f3e6';k.fillRect(0,0,608,216)
    k.strokeStyle='#1f364c';k.lineWidth=6;k.strokeRect(8,8,592,200)
    k.fillStyle='#182941';k.font='54px Georgia';k.fillText('TRIQ',304,56)
    k.font='bold 84px Georgia';k.fillText(text,304,144,552)
  })
}
function approach(f){
  const x=paul[1].centre,y=f.grade(x)
  // Squared limestone reveal and wrought scrollwork above the crimson door.
  f.box(x,y+3.373,.138,1.818,.109,.193,pale)
  f.box(x,y+3.469,.118,1.841,.063,.194,stone)
  surface(f,number,x-.979,y+2.337,.058,.221,.15)
  f.box(x-.994,y+1.481,.092,.257,.212,.09,0x685347)
  f.bar(x-.994,y+1.537,.14,.217,.021,.009,0x2b2721)
  for(const s of S){
    const u=x-.994+s*.094
    f.ball(u,y+1.423,.149,.009,.009,.008,0x958461)
  }
  f.box(x+.894,y+1.756,.128,.095,.281,.089,iron)
  f.ball(x+.893,y+1.701,.177,.017,.021,.014,0xd8b577)
  for(let j=0;j<5;j++)f.bar(x+.894,y+1.789+j*.015,.174,.066,.006,.008,0x7d7772)
  // The real scroll grille sits just in front of the dark transom. Keep
  // its individual turns readable when looking along the road.
  for(const s of S){
    const uc=x+s*.294,v=y+2.965,z=-paul[1].depth+.203
    for(const t of S)annaWire(f,[[x,v-.168*t,z],[uc-s*.053,v+.136*t,z],
      [uc+s*.072,v+.149*t,z],[uc+s*.129,v+.062*t,z],
      [uc+s*.051,v+.025*t,z],[uc+s*.032,v+.074*t,z]],.011,0xa89565,9)
    f.bar(x+s*.274,v,z,.637,.017,.018,0x978561,s*.55)
  }
  f.box(x+.947,y+3.43,.138,.147,.205,.091,iron)
  annaWire(f,[[.035,-11.62,.159],[3.697,-11.822,.197],[5.99,-11.967,.165],[6.381,-11.664,.207]],.014,iron)
  const base=-10.791
  for(const [j,Y]of [base,-6.559,-2.572].entries()){
    const h=j===2?2.57:2.856
    loggia(f,1.908,Y,2.492,h,j===0?darkWine:wine,3,.893)
    sash(f,4.979,Y+.564,1.328,1.948,j===2?darkWine:umber,j===0?2:j)
    if(j)loggia(f,shop,Y,2.973,h,wine,4,.943)
    else formerGallery(f,shop,Y)
    f.box(4.951,Y-.107,.049,9.888,.142,.151,stone)
    f.box(4.951,Y-.004,.082,9.888,.061,.192,pale)
  }
  // Side-by-side cream iron balconies in the next house. They project
  // over the narrow transoms rather than being applied to the glazing.
  for(const [j,Y] of [-10.294,-6.047,-1.882].entries()){
    for(const u of [11.535,14.964]){
      sash(f,u,Y+.091,1.181,2.597,chalk,j===1?0:2)
      annaRail(f,u,Y,1.966,chalk,.825,j===0)
      if(j===0)for(const s of S){
        const u0=u+s*.824
        annaWire(f,[[u0,Y-.708,.091],[u0,Y-.564,.541],[u0,Y-.297,.691],
          [u0,Y-.218,.428],[u0,Y-.351,.309],[u0,Y-.414,.429]],.022,chalk,9)
      }
    }
    f.box(13.428,Y-.228,.054,6.506,.106,.115,stone)
  }
  sash(f,14.964,2.384,1.263,2.198,chalk,4)
  annaGrate(f,13.201,f.grade(13.2)+1.201,.595,.892,1)
  annaPipe(f,9.829,f.grade(9.829),16.87,0xc4b599)
  f.box(5.871,1.578,.138,10.809,.212,.263,pale)
  for(let i=0;i<14;i++)f.box(.391+i*.856,1.672,.316,.272,.312,.62,stone)
  streetTablet(f,.634,f.grade(.634)+2.478,'SAN PAWL')
}
function diamondRail(f,x,y,b,d){
  // The square-mesh rust-coloured balcony between the pale wrought iron
  // and the dark green case is carried on carved slabs, not iron struts.
  f.box(x,y-.092,d*.479,b+.178,.201,d+.152,stone)
  for(const s of S){
    corbel(f,x+s*b*.372,y-.156,d)
    f.bar(x+s*b*.5,y+.527,d,.055,1.079,.055,iron)
    f.bar(x+s*b*.5,y+1.039,d*.5,.043,.046,d,iron)
    for(let k=1;k<6;k++)f.bar(x+s*b*.5,y+.522,d*k/6,.018,1.03,.019,iron)
  }
  for(const t of [.048,1.044])f.bar(x,y+t,d,b+.093,.051,.045,iron)
  // Clip both families of diagonal bars to the handrail and toe rail.
  for(const s of S)for(let i=-4;i<=11;i++){
    const a=i*b/12,lo=Math.max(0,-a),hi=Math.min(.785,b-a)
    if(hi-lo<.012)continue
    f.bar(x+s*(a+(lo+hi)*.5-b/2),y+.052+(lo+hi)*.625,d,
      (hi-lo)*1.601,.019,.021,0x532f2e,s*.896)
  }
}
function uphill(f){
  const scheme=[
    [wine,.46],[wine,0,lattice],null,[0x784033,0,lattice],[umber,.488],
    [bottle,.573],[deep,0,ironArch],[indigo,.56],[cobalt,0],[grey,.484],[umber,0],
    [0x813b37,.621],[russet,0,lattice]]
  for(const [j,cut] of paul.entries()){
    if(cut.centre===shop)grocery(f,cut)
    else door(f,cut,...scheme[j])
  }
  approach(f)
  // The lower run between the green cases and the ivory high building.
  // Its roof is over ten metres below the next cornice at St Dominic.
  for(const [x,c,base,rows,pattern] of [
    [19.88,bottle,-9.008,3,'rgg'],[23.85,deep,-9.008,3,'gww'],
    [29.35,indigo,-8.492,2,'gg'],[33.65,cobalt,-8.492,2,'rg'],
    [39.18,0x33558a,-7.696,2,'gg'],[43.816,chalk,-7.696,2,'wr'],
    [47.751,chalk,-6.095,4,'ggwg'],[52.18,russet,-6.095,4,'gwwg']]){
    for(let j=0;j<rows;j++){
      const Y=base+j*(x>46?4.217:4.042),type=pattern[j]
      if(type==='g')loggia(f,x,Y,x>46?2.89:2.697,j===0?2.754:2.618,j===3?chalk:c,x>46?4:3)
      else{
        sash(f,x,Y+(type==='r'?.039:.605),1.294,type==='r'?2.443:1.879,c,j===1?4:0)
        if(type==='r'&&x===19.88)diamondRail(f,x,Y,2.428,.959)
        else if(type==='r')annaRail(f,x,Y,2.174,x>36?chalk:iron,.862)
      }
    }
  }
  // Mark the masonry separation between the tall and low houses.
  for(const [u,n,base] of [[20.877,8.328,-9.008],[35.504,20.865,-8.492],[50.108,8.29,-6.095]]){
    f.box(u,base-.079,.058,n,.123,.105,stone)
    f.box(u,base+.032,.087,n,.086,.154,pale)
  }
  for(const x of [17.605,21.793,26.681,31.653,36.413,41.614,45.212,50.194]){
    annaGrate(f,x,f.grade(x)+.534,.682,x===45.212?.753:1.041,x===17.605?1:0)
  }
  for(const x of [17.007,25.441,37.165,46.167]){
    const y=f.grade(x)
    annaPipe(f,x,y,(x<20?2.97:x>46?10.714:.231)-y,x>40?chalk:0x846454)
  }
  annaUnit(f,21.989,-6.815,.283)
  annaWire(f,[[9.883,-11.053,.131],[16.978,-10.857,.133],[25.42,-9.494,.151],
    [36.701,-8.077,.189],[46.173,-7.017,.151],[54.26,-6.459,.145]],.017,iron,35)
  for(const [x,y]of [[17.14,-10.604],[36.681,-8.038],[46.181,-6.982]]){
    f.box(x,y,.168,.211,.287,.116,0x978678)
    f.bar(x,y,.237,.173,.241,.043,0xbdafa0)
  }
}

// The cross street drops a further six metres. A different rhythm of
// basement lights and steps fits the progressively taller exposed walls.
function descent(f){
  const colours=[deep,bottle,0x354949,umber,grey,umber,bottle,grey,wine,darkWine]
  const arches=[.442,0,.589,0,.52,0,.67,0,.468,0]
  for(const [i,cut]of nicholas.entries()){
    door(f,cut,colours[i],arches[i],i===7?ironArch:i===9?lattice:null)
  }
  for(const [j,[x,base,types]] of [
    [2.228,-18.091,'ww'],[7.418,-17.542,'gr'],[11.938,-16.726,'wgw'],
    [17.204,-16.241,'rrg'],[21.914,-15.30,'gww'],[26.398,-14.634,'rw'],
    [29.583,-14.634,'ww'],[33.807,-13.741,'ggw'],[37.018,-13.741,'www'],
    [42.053,-12.912,'rgg'],[45.477,-12.518,'wgw']
  ].entries()){
    const c=colours[j>=7?j-1:j]
    for(let i=0;i<types.length;i++){
      const type=types[i],Y=base+(j===0?3.155:j<7?3.725:4.059)*i
      if(type==='g')loggia(f,x,Y,j===7?2.586:2.447,2.498,c,3,.813)
      else{
        const rail=type==='r'
        sash(f,x,Y+(rail?.076:.521),1.055+(j%3)*.091,rail?2.43:1.818,c,(i+j)%5)
        if(rail)annaRail(f,x,Y,j===3?1.422:1.844,iron,.647)
      }
    }
  }
  for(const [x,b,h]of [[4.645,.622,.804],[9.749,.474,.601],[14.078,.758,.902],
    [19.583,.716,1.263],[24.411,.543,.74],[29.415,.767,1.201],[34.884,.673,.806],[39.373,.539,.699],[43.928,.468,.794]]){
    annaGrate(f,x,f.grade(x)+.429,b,h,+(h>.85))
  }
  for(const [x,top]of [[5.417,-10.414],[15.202,-5.073],[23.521,-6.195],[31.524,-6.243],[40.188,1.558]]){
    const low=f.grade(x)
    annaPipe(f,x,low,top-low,x<30?0xaa6044:0xb19f90)
  }
  annaUnit(f,19.396,-11.46,.226)
  annaUnit(f,31.481,-8.238,.243)
  annaWire(f,[[.098,-18.296,.143],[5.417,-18.314,.112],[15.202,-16.907,.125],
    [23.521,-15.362,.147],[31.369,-14.352,.156],[40.188,-13.218,.172],[47.564,-11.634,.206]],.019,iron,29)
  for(const x of [33.807,37.018,42.053,45.477])sash(f,x,-1.123,1.125,1.799,umber,x>41?0:4)
  streetTablet(f,46.899,-13.067,'SAN NIKOLA')
}
export function paulMarket(w,face,id,edge,bays,piece){
  if(!paulMarketCuts(id,edge))return false
  const f=annaFrame(w,face)
  for(const {centre:x,width:b,roof:y}of bays){
    crown(f,x-b*.5,x+b*.5,y,.436)
    f.box(x,y+.112,.043,b,.225,.227,stone)
    f.box(x,y+.263,.049,b+.017,.083,.315,pale)
  }
  if(edge===2)uphill(f)
  else descent(f)
  f.finish()
  return true
}
