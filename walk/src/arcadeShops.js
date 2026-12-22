import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'

// King's Gate Building, facing Freedom Square. Bay zero is nearest City Gate.
// The four corners below are in the pixels of the local source images. The
// shared sheet projector works on 960-wide proofs (see arcade-photos.md).
const refs={
  entrance:['kg-entrance',1920,1280],
  office:['kg-office',960,1280],
  east:['kg-aed',3651,1643],
  cafe:['kg-royale',960,1285],
  corner:['kg-square',960,717],
  winter:['rs-arcade',3326,2412]
}
function photos(w,f){
  const project=sheet(w,f)
  return (ref,quad,u,y,d,width,h,gain=1,opts={})=>{
    const [key,W,H]=refs[ref]
    const scaleY=ref==='winter'?960/W:960/H
    project(key,quad.map((v,i)=>v*(i%2?scaleY:960/W)),u,y,d,width,h,{gain,sx:5,sy:4,...opts})
  }
}

const sides=[-1,1], bronze=0x342d29, nickel=0xb6afa0, brass=0xb3996f, ink=0x201f20
const glow=new T.MeshStandardMaterial({color:0xffefcd,emissive:0xffdc9a,emissiveIntensity:.56,roughness:.68})
const aluminium=0xd6d0bf, slate=0x323437
const shopNames=[
  ['S T A T I O N E R Y','#ebe3cc','#403526','500 71px Georgia, serif'],
  ['VISCO','#212639','#f2ecde','italic bold 103px Arial, sans-serif'],
  null,
  ['Chemimart','#e6ddc9','#243e38','bold 65px Georgia, serif'],
  null,
  ['L’Accademia','#692a20','#ffe5ae','italic 99px Georgia, serif'],
  ['SOUVENIRS  &  NOVELTIES','#e4d4b4','#54281c','bold 59px Georgia, serif'],
  ['T H E   C A P I T A L','#ece2c7','#742e25','bold 64px Georgia, serif'],
  ['C A F É   R O Y A L E','#dbc79e','#39291e','500 62px Georgia, serif']
]

// A single texture for the lettering, the recessed displays and the cards
// on the rotating racks. The fixed shop fittings sit in front of this layer.
function shopAtlas(w){
  if(w.mats.arcadeSigns)return w.mats.arcadeSigns
  const canvas=document.createElement('canvas')
  canvas.width=2048;canvas.height=2048
  const ctx=canvas.getContext('2d')
  const rect=(x,y,a,b,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,a,b)}
  const text=(s,x,y,font,col,max)=>{
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font;ctx.fillStyle=col
    ctx.fillText(s,x,y,max)
  }
  const disc=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
  const tones=['#834334','#ce9b53','#507085','#9a9573','#ddc9a8','#677965','#635054','#32343e']
  const choose=n=>tones[(n*3+Math.floor(n/5))%tones.length]
  for(const [i,row] of shopNames.entries()){
    if(!row)continue
    const [s,base,col,font]=row,y=i*144
    rect(0,y,1024,144,base)
    if(i===3){
      rect(251,y+6,522,88,'#998b72')
      rect(255,y+10,514,80,'#152948')
      text('Chemimart',512,y+52,'bold 77px Arial, sans-serif','#d2c4a4',479)
      text('City Gate',512,y+119,'bold 36px Georgia, serif','#342f2c',195)
      continue
    }
    if(i===8){
      // The café fascia is one long bronze outline with a rounded central
      // crest. The medallion is projected separately from the close-up.
      rect(203,y+56,618,5,col)
      rect(203,y+127,618,5,col)
      text('C A F É   R O Y A L E',512,y+96,'bold 56px Georgia, serif',col,587)
      continue
    }
    if(i===0||i>=5){
      ctx.lineWidth=2;ctx.strokeStyle=col
      ctx.strokeRect(14,y+12,996,120)
    }
    text(s,512,y+75,font,col,930)
  }
  // Panels for the different trades. Ambient occlusion in the back corners
  // of a case and warm strips at the front of each shelf remain in shadow.
  for(const [i,row] of shopNames.entries()){
    const x=1024+(i%3)*340,y=Math.floor(i/3)*660
    const gradient=ctx.createLinearGradient(x,y,x+340,y)
    const light=i===3?'#b5aca2':i===0?'#866f54':i===1?'#39353c':'#573f2f'
    for(const [p,col] of [[0,'#1b1715'],[.22,light],[.82,light],[1,'#251b15']])gradient.addColorStop(p,col)
    rect(x,y,340,660,gradient)
    // Receding ceiling bays and narrow pools of downlight.
    for(let j=0;j<5;j++){
      rect(x+j*16,y+j*18,340-j*32,9,'#211e1c')
      for(const k of sides)rect(x+156+k*(106-j*17),y+8+j*18,29-j*4,5,'#ebcf94')
    }
    if(i===4){
      // A receding aisle between the display cases. The small return at the
      // back is offset so the entrance still reads at an oblique angle.
      rect(x+72,y+100,196,395,'#302c27')
      for(let j=0;j<4;j++){
        const inset=j*17
        rect(x+89+inset,y+135+inset,168-2*inset,320-2*inset,j%2?'#211e1a':'#4a3f34')
      }
      for(let k=0;k<5;k++)for(const sign of sides){
        const top=y+140+k*81,left=x+(sign===1?242:4)
        rect(left,top,94,60,'#655346')
        for(let n=0;n<6;n++)rect(left+14*n+3,top+6,12,54,choose(k*3+n))
        rect(left,top+60,94,7,'#b29f7e')
      }
      for(let j=0;j<6;j++){
        const size=66+j*19
        rect(x+170-size,y+485+j*29,size*2,27,j%2?'#776d61':'#665f53')
      }
      continue
    }
    if(!row||i===5||i===8){
      rect(x+20,y+105,300,552,'#231b18')
      for(let j=0;j<3;j++){
        rect(x+23+j*104,y+125,84,94,'#493227')
        rect(x+26+j*104,y+128,78,88,'#211a17')
        for(let k=0;k<7;k++){
          rect(x+30+j*104,y+141+k*9,24+(k*23+j*19)%38,2,'#ac9475')
          rect(x+96+j*104,y+141+k*9,4,2,'#b29d7d')
        }
      }
      for(let k=0;k<24;k++){
        const h=28+(k*11)%23,b=x+13*k+18
        rect(b,y+300-h,11,h,choose(k));rect(b+3,y+293-h,5,10,'#ada382')
        rect(b,y+279,11,12,'#dbc699')
      }
      rect(x+8,y+302,324,9,'#6c4830')
      rect(x+8,y+359,324,289,'#332720')
      continue
    }
    for(let j=0;j<6;j++){
      const level=y+183+j*83
      const n=i===1?5:i===3?12:7
      for(let k=0;k<n;k++){
        const a=x+11+k*318/n, b=318/n-3, v=k+j*17+i*8
        const h=i===1?60:36+(v*29)%34,t=level-h
        rect(a,t,b,h,i===3?'#e3dece':choose(v))
        if(i===1){
          disc(a+b/2,t+29,22,'#292531')
          disc(a+b/2,t+29,9,choose(v+4))
          rect(a+3,t+53,b-6,3,'#d1bf98')
        }else{
          rect(a+1,t+4,b-2,8,i===3?choose(v):'#d7cba8')
          rect(a+3,t+21,b-6,2,'#433e36')
          rect(a+3,t+26,b*.53,2,'#433e36')
          rect(a+1,level-6,b-2,4,i===3?choose(v+1):'#c0a36a')
        }
      }
      rect(x+7,level,326,7,'#c1aa86');rect(x+7,level+8,326,5,'#4a3529')
    }
  }
  // The directory in the VCA detail records upper-level offices. These
  // names reproduce its lettering, without assigning them to exterior shops.
  rect(1706,2,336,655,'#9c4b38')
  rect(1721,8,306,620,'#eee6d3')
  for(const [j,name] of ['DIGITONE','SWINGER BY V.F.','WATER SERVICES CORPORATION','',
    'BAJADA ENTERPRISES LTD.','ENEMALIA','','PBS LTD.','','CHOCOLATE BOUTIQUE',
    'WARNERS','SWINGER BY V.F.','AUDIO','','','','','','',''].entries()){
    const top=19+j*29.8
    rect(1735,top,279,2,'#827967')
    ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#242322'
    ctx.font='bold 15px Arial, sans-serif';ctx.fillText(name,1747,top+15,258)
  }
  // The square recess above row two is available for the arcade plaque.
  const red='#8f312b',gold='#e8aa52'
  rect(0,288,1024,144,red)
  text('CITY  GATE',512,347,'bold 42px Georgia, serif',gold,250)
  text('ARCADE',512,397,'bold 56px Georgia, serif',gold,254)
  ctx.beginPath();ctx.moveTo(385,326);ctx.lineTo(512,300);ctx.lineTo(639,326);ctx.closePath()
  ctx.strokeStyle=gold;ctx.lineWidth=4;ctx.stroke()
  for(const s of sides)text('♦',512+s*151,371,'38px Georgia, serif',gold,33)
  // Individual daylight and sunset postcard designs, repeated at rack scale.
  for(let j=0;j<7;j++)for(let i=0;i<4;i++){
    const x=5+i*250, y=1301+j*105
    rect(x,y,244,101,'#e5dac2')
    rect(x+4,y+4,236,90,j%3===0?'#cf8664':'#7098ac')
    rect(x+4,y+62,236,33,j%3===0?'#714f5a':'#336782')
    for(let k=0;k<16;k++){
      const h=11+(i*11+j*5+k*19)%29
      rect(x+4+k*14.5,y+67-h,15,h,k%3?'#bd9060':'#dec593')
    }
    disc(x+69+i*22,y+27,15,'#d9ba8e')
    rect(x+55+i*22,y+26,28,18,'#cba278')
    text('MALTA',x+185,y+81,'bold 20px Georgia, serif','#f6e5c2',90)
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return w.mats.arcadeSigns=new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffffff,
    emissiveIntensity:.17,roughness:.81,name:'City Gate displays'})
}

function panel(w,f,uv,u,y,d,width,h,turn=0){
  const g=new T.PlaneGeometry(width,h),coords=g.attributes.uv
  const [x,z,a,b]=uv
  for(let i=0;i<4;i++)coords.setXY(i,(x+a*coords.getX(i))/2048,1-(z+b*(1-coords.getY(i)))/2048)
  f.solid(u,y,d,g.rotateY(turn),shopAtlas(w))
}

// Bronze scrolls around an eight-sided frosted pendant, matched to the close
// view down the colonnade. The suspension rod meets the actual level soffit.
function lantern(f,u,soffit){
  const d=1.875, y=soffit-1.772
  f.column(u,soffit-.027,d,.103,.092,.056,bronze,10)
  f.column(u,y+1.083,d,.016,.016,1.415,bronze,6)
  f.column(u,y,d,.222,.222,.766,0xcbb896,8)
  for(const sign of sides){
    f.column(u,y+sign*.391,d,.263,.263,.054,bronze,8)
    f.column(u,y+sign*.451,d,.143,.143,.071,bronze,8)
  }
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4
    f.column(u+.225*Math.cos(a),y,d+.225*Math.sin(a),.022,.022,.811,bronze,5)
  }
  for(let i=0;i<4;i++){
    const angle=i*Math.PI/2
    for(const s of sides){
      const path=new T.CatmullRomCurve3([[.243,.295],[.174,.403],[.148,.526],[.188,.616],[.26,.613],[.276,.554],[.235,.523],[.21,.558]]
        .map(([x,h])=>new T.Vector3(x,s*h,0)))
      f.solid(u,y,d,new T.TubeGeometry(path,11,.016,4,false).rotateY(angle),bronze)
    }
  }
}

function plaques(f,paint,step){
  const pier=8*step,corner=f.L-.506
  const plaque=(ref,corners,u,h,d,width,height)=>{
    const y=f.grade(u)+h
    f.box(u,y,d,width+.014,height+.019,.057,'light')
    paint(ref,corners,u,y-height/2,d+.031,width,height)
  }
  plaque('cafe',[341,100,615,100,621,456,342,456],pier,3.13,3.977,.793,1.016)
  plaque('cafe',[308,948,662,946,665,1153,305,1158],pier,1.137,3.982,.987,.585)
  plaque('corner',[742,229,854,230,857,277,744,277],corner,3.642,3.98,.757,.328)
  plaque('corner',[757,457,858,458,863,557,761,557],corner,1.965,3.98,.695,.697)
}

function highWindows(f,paint,u,y,width,i){
  const h=i===3?1.652:2.006,b=y+(i===3?4.012:3.608)
  f.box(u,b+h/2,.008,width,h,.117,bronze)
  if(i===8){
    f.box(u,b+h/2,.085,width-.037,h-.046,.036,0xc9b897)
    for(const s of sides){
      const a=u+s*width*.245
      paint('cafe',[78,6,294,6,294,176,77,177],a,b+.702,.109,1.727,1.248,1.54)
    }
  }else{
    paint('winter',[1405,1328,1567,1308,1566,1461,1405,1473],u,b+.019,.087,width-.05,h-.043,[4.3,4.72,5.4])
  }
  for(let j=0;j<=4;j+=i===8?2:1)f.box(u+width*(j/4-.5),b+h/2,.113,j%2?.036:.065,h+.018,.101,bronze)
  for(const h0 of [0,.651,h])f.box(u,b+h0,.122,width+.067,.062,.096,bronze)
  f.box(u,b+h+.108,.045,width+.21,.166,.238,'light')
}

function entrance(w,f,paint,u,y,width){
  f.box(u,y+2.836,.031,width,5.659,.13,0x1a1917)
  paint('entrance',[759,372,1153,373,1154,561,759,561],u,y+4.228,.107,width-.76,1.42,3.68)
  paint('entrance',[732,730,1197,728,1197,891,733,892],u,y+.835,.108,width-.548,2.076,4.83)
  for(const s of sides){
    const x=u+s*(width*.5-.145)
    f.box(x,y+2.84,.222,.343,5.721,.544,0x383431)
    f.box(x,y+.22,.241,.389,.459,.564,0x514e46)
    f.box(x,y+4.03,.214,.379,.15,.573,0x5c5850)
    f.box(u+s*(width*.5-.445),y+1.562,.199,.149,2.83,.227,bronze)
    f.box(u+s*.081,y+1.11,.253,.026,.548,.034,nickel)
  }
  for(let j=-2;j<=2;j++)f.box(u+j*(width-.88)/4,y+1.614,.172,.05,2.843,.054,bronze)
  for(let i=0;i<3;i++){
    f.box(u,y+.141+i*.135,.31-i*.079,width-.676,.138,.324,0x60574c)
    f.box(u,y+.206+i*.135,.474-i*.079,width-.67,.021,.036,nickel)
  }
  // The red sign in the 2013 entrance view was already replaced by 2017.
  // A later oblique photo resolves the vertical ribs and raised grey letters.
  const span=width-.67
  f.box(u,y+3.557,.283,span,1.227,.412,0xcebca1)
  paint('east',[2423,602,2661,709,2662,933,2422,886],u,y+2.963,.503,span-.049,1.194,1.12,{
    sx:168,sy:4,relief:(s,v)=>.009*Math.cos(84*Math.PI*s)
  })
  for(const h of [2.943,4.168])f.box(u,y+h,.296,span+.027,.044,.48,0xeee0c6)
  for(const side of sides){
    const x=u+side*(width/2-.165)
    const marble=[2156,121,2335,82,2330,922,2158,928]
    f.box(x,y+2.903,.32,.47,5.804,.546,slate)
    for(let j=0;j<2;j++){
      const level=y+2.896*j
      paint('east',marble,x,level,.596,.466,2.899,1.743,{mirror:j===1})
      paint('east',marble,x-side*.239,level,.318,.543,2.899,1.743,{side:-side})
    }
    f.box(x,y+.202,.342,.505,.404,.556,slate)
    const ad=side<0?[2165,943,2328,935,2329,1060,2168,1067]:[2689,946,2725,966,2729,1068,2691,1065]
    paint('east',ad,x,y+1.848,.601,.457,side<0?.389:.678,1.36)
  }
  // The small red wayfinding panel wraps onto the left-hand pier.
  paint('east',[2361,950,2423,973,2424,1065,2362,1062],u-width*.5+.406,y+1.848,.322,.455,.389,1.46,{side:1})
  // Narrow diagonal grilles are visible above the sign even when passing
  // the arcade at eye level. Their lower frame sits behind the white fascia.
  const grille=span-.091
  for(let j=0;j<=7;j++)f.box(u+(j/7-.5)*grille,y+4.932,.246,.024,1.493,.035,bronze)
  for(let j=0;j<=3;j++)f.box(u,y+4.185+j*.498,.248,grille,.027,.035,bronze)
  const dx=grille/7, incline=Math.atan2(.495,dx)
  for(let j=-3;j<=3;j++)for(let k=0;k<3;k++)for(const side of sides){
    f.box(u+j*dx,y+4.436+k*.498,.251,Math.hypot(dx,.495),.012,.018,bronze,side*incline)
  }
  f.box(u,y+2.875,.272,span-.062,.051,.397,0x655d51)
  f.box(u,y+2.842,.393,span-.49,.041,.102,glow)
  glass(w,f,u,y+.409,.218,width-.94,2.461)
}

// The 2019 close view of no. 23 resolves a stone fascia, the three unequal
// upper lights, bent slats, black reveals, and 25 shutter ribs. Preserve the
// dark recess below the shutter and the actual bilingual raised lettering.
function office(w,f,paint,u,y,width){
  const span=width-.261, reveal=.187, shutters=span-.312
  f.box(u,y+2.904,.013,width,5.82,.189,'light')
  f.box(u,y+1.473,.151,span+.04,2.95,.248,ink)
  f.box(u,y+.078,.318,span+.109,.156,.345,slate)
  paint('office',[146,670,842,680,879,1189,104,1181],u,y+.159,.333,shutters,2.716,1.09,{
    sx:5,sy:100,relief:(_,v)=>.019*Math.sin(v*25*Math.PI*2)
  })
  for(const s of sides){
    f.box(u+s*(span/2-.06),y+1.496,.328,.111,2.926,reveal,ink)
    f.box(u+s*span*.284,y+.227,.377,.132,.026,.08,bronze)
  }
  f.box(u,y+3.275,.213,span+.103,.832,.375,'light')
  paint('office',[134,487,869,507,880,655,119,639],u,y+2.875,.405,span+.074,.807,1.05)
  const a=span*.5, bottom=y+3.697, h=1.988
  const panes=[
    [188,150,383,156,377,474,156,471],
    [411,195,606,193,607,482,402,478],
    [630,166,820,172,844,487,630,484]]
  for(let j=0;j<3;j++){
    const x=u+(j-1)*span/3
    paint('office',panes[j],x,bottom,.16,span/3,h,1.51)
    glass(w,f,x,bottom,.193,span/3-.052,h)
  }
  for(let j=0;j<4;j++)f.box(u-a+span*j/3,bottom+h/2,.208,.074,h,.145,aluminium)
  for(const t of [0,.684,h])f.box(u,bottom+t,.214,span+.062,.064,.122,aluminium)
  f.box(u,bottom+h+.11,.151,span+.24,.159,.331,'light')
}

function shopWindow(w,f,paint,u,y,width,i){
  const drink=i===5||i===8, gift=i===6||i===7
  const frame=[0x594333,0x3b3a36,0,0x918f83,0,0x643f30,0x4a4035,0x594638,0x3d342e][i]
  const door=drink?1.57:1.278, offset=[-.42,.534,0,.267,0,-.317,-.892,.814,-.529][i]
  const left=u-width*.5,right=u+width*.5,c=u+offset
  const rear=id=>[1026+id%3*340,Math.floor(id/3)*660+2,336,656]
  f.box(u,y+1.435,.035,width,2.875,.102,ink)
  f.box(u,y+3.213,.132,width,.761,.319,'light')
  f.box(u,y+3.197,.294,width-.065,.668,.092,frame)
  if(i===3){
    // The fascia is stacked. A navy enamel nameplate is fixed to the
    // travertine band, above the broad dark grey panel with metal letters.
    f.box(u,y+3.652,.227,width,.766,.361,'light')
    panel(w,f,[3,144*i+3,1018,138],u,y+3.659,.412,width-.114,.697)
    f.box(u,y+2.962,.285,width,.684,.208,slate)
    paint('east',[65,76,1530,533,1531,800,64,556],u,y+2.63,.398,width-.059,.66,1.57,{sx:16,sy:4})
  }else{
    panel(w,f,[3,144*i+3,1018,138],u,y+3.196,.347,width-.137,.597)
  }
  for(const h of (i===3?[2.57,4.036]:[2.821,3.596]))f.box(u,y+h,.229,width+.118,.073,.314,brass)
  panel(w,f,rear(4),c,y+1.394,.097,door,2.708)
  f.box(c,y+.054,.197,door,.102,.388,0x9a9185)
  f.box(c,y+2.45,.165,door,.077,.146,frame)
  f.box(c,y+1.265,.179,.046,2.397,.094,frame)
  for(const s of sides){
    f.box(c+s*.091,y+1.12,.274,.026,.543,.031,nickel)
    for(const b of [.896,1.346])f.box(c+s*.092,y+b,.226,.028,.028,.09,nickel)
  }
  glass(w,f,c,y+.112,.217,door,2.63)
  for(const x of [left,right,c-door/2,c+door/2]){
    f.box(x,y+1.39,.227,.108,2.86,.42,frame)
    f.box(x,y+1.44,.442,.035,2.712,.011,brass)
  }
  for(const [a,b] of [[left,c-door*.5],[c+door*.5,right]]){
    const x=(a+b)/2,ww=b-a-.109
    f.box(x,y+.139,.211,ww,.321,.432,frame)
    f.box(x,y+.314,.257,ww,.056,.409,nickel)
    if(i===3){
      // Only the right-hand case carried the paper notice. Use the lower
      // shelves twice in the opposite case without reversing the printing.
      if(a===left){
        for(let j=0;j<2;j++)paint('east',[1024,1238,1392,1222,1395,1583,1011,1611],x,y+.331+j*1.115,.102,ww,1.115,1.42)
      }else paint('east',[1009,821,1426,856,1400,1585,984,1618],x,y+.331,.102,ww,2.23,1.66,{sx:8,sy:5})
      for(const s of sides)f.box(x+s*(ww/2-.034),y+1.487,.316,.042,2.21,.039,nickel)
      // The forward row sits on glass edges in front of the deep shelves.
      for(let j=0;j<3;j++)for(let k=0;k<5;k++){
        const p=x+(k-2)*.136+.088*j, base=y+.646+j*.312, ht=.102+((k*7+j*11)%6)*.016
        f.column(p,base+ht*.5,.281,.034,.035,ht,k%3===2?0x9cb7b4:0xe4deca,6)
        f.column(p,base+ht+.014,.281,.021,.021,.028,k%2?aluminium:0x768b8e,6)
      }
    }else panel(w,f,rear(i),x,y+1.572,.098,ww,2.463)
    f.box(x,y+(i===3?2.512:2.643),.225,ww-.157,.041,.062,glow)
    f.box(x,y+2.454,.345,ww,.038,.117,frame)
    if(gift)paint('winter',[1698,1545,1849,1545,1849,1605,1698,1602],x,y+1.683,.147,ww,.743,[6.9,7.6,8.1])
    if(drink){
      f.box(x,y+.577,.23,ww,.564,.281,0x61402a)
      f.box(x,y+.904,.233,ww,.094,.347,0xc3af8d)
      for(let j=0;j<3;j++){
        const p=x+(j-1)*ww*.28
        f.column(p,y+2.42,.244,.009,.009,.752,bronze,5)
        f.column(p,y+2.01,.244,.064,.107,.183,brass,9)
        f.column(p,y+1.919,.244,.092,.076,.031,glow,9)
        f.column(p,y+.968,.303,.089,.063,.025,0xefe4cc,9)
        f.column(p,y+1.027,.303,.053,.039,.093,0xf2eada,9)
        f.column(p,y+1.074,.303,.046,.046,.004,0x443124,9)
      }
    }else{
      for(let j=0;j<(gift?3:5);j++)f.box(x,y+.629+j*.312,.236,ww,i===3?.014:.031,.229,i===3?0x7d9589:brass)
    }
    glass(w,f,x,y+.359,.386,ww,2.427)
  }
}

// Two brackets hold a narrow, double-sided LED cross. Three individual
// rectangles keep the areas between its arms open when seen along the walk.
function pharmacy(w,f,paint,c,y,width){
  const u=c+width/2+.116, h=y+3.479, d=1.064
  for(const s of sides){
    f.box(u,h+s*.144,.581,.067,.047,.543,bronze)
    f.box(u,h+s*.144,.347,.174,.134,.034,brass)
  }
  const segments=[
    [.312,.319,.311,[1836,182,1933,161,1934,267,1836,286]],
    [0,.923,.317,[1741,312,2038,263,2037,372,1741,411]],
    [-.312,.319,.311,[1845,399,1940,389,1940,495,1847,505]]]
  for(const [dh,b,a,quad] of segments){
    f.box(u,h+dh,d,.147,a,b,aluminium)
    for(const side of sides)paint('east',quad,u+side*.077,h+dh-a*.5,d,b-.012,a,3.02,{side,sx:3,sy:3})
  }
  // Cabinet on the narrow white return outside the pharmacy. The supplied
  // image cuts off its base, so the bottom of the plinth is modelled.
  f.box(u,y+.893,.482,.382,1.777,.306,0x148158)
  f.column(u,y+1.194,.486,.191,.19,.043,0x176850,8)
  f.box(u,y+1.499,.568,.359,.45,.184,0x41745b)
  paint('east',[1679,1137,1765,1136,1763,1635,1663,1639],u,y+.431,.665,.358,1.326,1.018)
  paint('east',[1618,1141,1677,1134,1661,1637,1609,1638],u-.194,y+.431,.491,.282,1.326,1.079,{side:-1})
  f.box(u,y+2.061,.338,.335,.487,.041,bronze)
  paint('east',[1629,936,1691,945,1692,1102,1625,1096],u,y+1.842,.362,.304,.446,1.06)
  w.block(...f.at(u,.548),.403,.249,f.yaw)
}

function cards(w,f,u){
  const y=f.grade(u),d=.736
  f.column(u,y+.058,d,.166,.198,.116,bronze,9)
  f.column(u,y+.918,d,.019,.019,1.756,nickel,7)
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2+.228, s=Math.sin(a), c=Math.cos(a)
    for(const sign of sides)f.column(u+s*.15+sign*c*.147,y+1.014,d+c*.15-sign*s*.147,.007,.007,1.465,nickel,4)
    for(let j=0;j<7;j++){
      const h=y+.381+j*.205
      panel(w,f,[6+i*250,1302+j*105,241,99],u+s*.151,h,d+c*.151,.284,.166,a)
      const [x,z]=f.at(u+s*.169,d+c*.169)
      w.box(x,h-.075,z,.3,.019,.035,nickel,f.yaw+a)
    }
  }
  f.column(u,y+1.778,d,.033,.043,.068,brass,8)
  w.block(...f.at(u,d),.42,.43,f.yaw)
}

// Tall, black-framed stools at the inner café. Keep them tight to the
// outside line of piers, leaving the longitudinal walking lane open.
function highTable(w,f,u){
  const d=3.313,y=w.ground(...f.at(u,d)),iron=0x292728
  f.box(u,y+1.062,d,.786,.04,.657,0xd3c9b7)
  f.box(u,y+.547,d,.063,1.063,.063,iron)
  f.box(u,y+.025,d,.497,.051,.468,iron)
  f.box(u+.127,y+1.16,d+.116,.123,.158,.031,0x53a2ab)
  for(const side of sides){
    const x=u+side*.609, z=d+.058*side, base=w.ground(...f.at(x,z))
    for(const a of sides)for(const b of sides){
      f.box(x+a*.163,base+.383,z+b*.167,.021,.775,.022,iron,.116*a,-.116*b)
    }
    f.box(x,base+.778,z,.425,.072,.425,0x373333)
    f.box(x+side*.198,base+.928,z,.041,.302,.419,0x393536,-side*.137)
    for(const b of sides){
      f.box(x,base+.277,z+b*.18,.359,.019,.019,iron)
      f.box(x+b*.18,base+.277,z,.019,.019,.359,iron)
    }
  }
  w.block(...f.at(u,d),1.791,.682,f.yaw)
}

// The corner café has light-coloured perforated chair backs, a narrow
// parasol trim and small square tables. Keep the furniture between piers.
function cafeTable(w,f,u){
  const d=3.749,y=w.ground(...f.at(u,d)), cream=0xe2d0ad
  f.column(u,y+.045,d,.241,.267,.072,bronze,12)
  f.column(u,y+.403,d,.046,.067,.717,bronze,8)
  f.box(u,y+.767,d,.745,.056,.745,0xd4ba91)
  for(const s of sides){
    const px=u+s*.221,pd=d+s*.134
    f.column(px,y+.803,pd,.082,.067,.016,0xeee5d4,10)
    f.column(px,y+.847,pd,.047,.033,.077,0xf5e5ca,10)
    f.column(px,y+.887,pd,.042,.042,.004,0x67432f,10)
    const a=u+s*.605, b=d-.092*s,base=w.ground(...f.at(a,b))
    for(const j of sides)for(const k of sides)f.box(a+j*.168,base+.234,b+k*.175,.035,.468,.035,cream,j*.076,k*-.057)
    f.box(a,base+.45,b,.43,.046,.417,cream)
    const back=a+s*.227
    f.box(back,base+.677,b,.049,.4,.427,cream,-s*.097)
    f.box(back+s*.017,base+.881,b,.044,.042,.392,cream,-s*.095)
    // Slotted perforations in the moulded backs.
    for(let k=-4;k<=4;k++){
      f.box(back+s*.026,base+.708,b+k*.039,.01,.115,.012,0x99896d,-s*.097)
    }
  }
  f.column(u,y+1.518,d,.019,.027,2.997,0x73553b,9)
  const mat=0xf3e4c4
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4
    const canopy=new T.PlaneGeometry(1,1,8,4)
    const {position:p,uv}=canopy.attributes
    for(let k=0;k<p.count;k++){
      const t=uv.getX(k)*2-1,r=(1-uv.getY(k))*.974+.026
      p.setXYZ(k,.527*r*t,.482*(1-r)-.063*(1-t*t)*r,1.271*r)
    }
    canopy.computeVertexNormals()
    const underside=canopy.clone()
    const indices=underside.index.array
    for(let k=0;k<indices.length;k+=3)[indices[k],indices[k+2]]=[indices[k+2],indices[k]]
    underside.computeVertexNormals()
    f.solid(u,y+2.488,d,canopy.rotateY(a),mat)
    f.solid(u,y+2.482,d,underside.rotateY(a),0xd9bf8f)
    const [x,z]=f.at(u+1.268*Math.sin(a),d+1.268*Math.cos(a))
    w.box(x,y+2.435,z,1.054,.079,.02,mat,f.yaw+a)
    w.box(x,y+2.451,z,1.054,.014,.024,0x895035,f.yaw+a)
  }
  f.column(u,y+2.987,d,.041,.065,.084,brass,9)
  w.block(...f.at(u,d),1.806,.815,f.yaw)
}

// The VCA detail shows a suspended list with removable slats, a curved shoe
// and an oxblood plaque with gold lettering below the lattice.
function directory(w,f,u,ceiling){
  const y=ceiling-1.532,d=.48
  for(const s of sides)f.column(u+s*.381,ceiling-.367,d,.016,.016,.783,bronze,6)
  f.box(u,y,d,.975,1.439,.091,0x83372a)
  const shoe=new T.Shape()
  shoe.moveTo(-.487,0);shoe.quadraticCurveTo(0,-.277,.487,0);shoe.lineTo(-.487,0)
  f.solid(u,y-.718,d-.044,new T.ExtrudeGeometry(shoe,{depth:.087,bevelEnabled:false}),0x83372a)
  panel(w,f,[1707,3,334,652],u,y,d+.049,.955,1.413)
  for(const s of sides)f.box(u+s*.415,y+.012,d+.067,.042,1.342,.047,0xe2d2b0)
  f.box(u,y-1.186,d-.118,1.674,.446,.114,0x713523)
  panel(w,f,[3,291,1018,138],u,y-1.186,d-.056,1.653,.432)
}

function cafeAwning(f,u,y,width,paint,i){
  // Fabric projects into the arcade well above head height. A single
  // projecting hedge and circular sign mark the café beside the entrance.
  const a=i===5?2.16:1.367, span=i===5?width-.769:width-.198,
    x=i===5?u+.33:u, roll=y+2.809, fall=.239, rim=roll-fall*a
  f.box(x,roll,.393,span+.049,.121,.161,0xbda887)
  f.box(x,(roll+rim)/2,a/2+.354,span,.036,Math.hypot(a,a*fall),0xf0dfbe,0,Math.atan(fall))
  f.box(x,rim-.068,a+.352,span,.153,.043,0xd7bf92)
  f.box(x,rim-.114,a+.378,span,.017,.012,0x92583e)
  for(const s of sides){
    const b=x+s*(span*.5-.108)
    f.box(b,(roll+rim)/2-.071,a/2+.341,.035,.035,Math.hypot(a,a*fall),nickel,0,Math.atan(fall))
    f.box(b,rim-.06,.34+a/2,.026,.026,a,bronze,0,-.082)
  }
  if(i===8){
    paint('cafe',[12,341,95,342,94,413,11,413],u,y+3.223,.352,.342,.248,1.27)
    return
  }
  const p=u-width/2+.204
  f.box(p,y+2.951,.315,.544,5.883,.543,0x31452b)
  for(let k=0;k<3;k++){
    const level=y+.215+k*1.862
    paint('east',[2745,588,2871,613,2884,1060,2748,1056],p,level,.603,.55,1.873,1.634,
      {mirror:k===1,sx:9,sy:12,relief:(s,v)=>.027*Math.sin(33*s)*Math.cos(23*v)})
  }
  f.box(p,y+1.689,.619,.516,.761,.038,0xf3e6d4)
  paint('east',[2747,1068,2873,1073,2872,1169,2747,1166],p,y+1.58,.643,.493,.375,1.153)
  f.box(p,y+2.922,.842,.044,.068,.56,bronze)
  f.solid(p,y+2.91,1.197,new T.CylinderGeometry(.268,.268,.108,28).rotateZ(Math.PI/2),nickel)
  for(const side of sides)paint('east',[2910,949,2995,953,2993,1011,2913,1009],p+side*.056,y+2.735,1.197,.39,.349,1.34,{side})
}

export function arcadeShop(w,g,c,yy,step,i){
  const paint=photos(w,g), width=step-.514
  const ceiling=g.grade(g.L/2)+6.648
  lantern(g,c,ceiling)
  w.block(...g.at(c,.214),step,.656,g.yaw)
  for(const side of sides){
    const p=c+side*(step*.5-.131)
    g.box(p,(ceiling+yy)*.5,.118,.26,ceiling-yy+.113,.412,'light')
    g.box(p,yy+.264,.145,.262,.596,.469,'dark')
  }
  if(i===4)return entrance(w,g,paint,c,yy,width)
  if(i===2)return office(w,g,paint,c,yy,width)
  highWindows(g,paint,c,yy,width,i)
  shopWindow(w,g,paint,c,yy,width,i)
  if(i===3)pharmacy(w,g,paint,c,yy,width)
  if(i===5){
    directory(w,g,c-1.661,ceiling)
    highTable(w,g,c-.944)
  }
  if(i===5||i===8)cafeAwning(g,c,yy,width,paint,i)
  if(i===6||i===7)cards(w,g,c+(i===6?2.201:-2.326))
  if(i===8){
    plaques(g,paint,step)
    cafeTable(w,g,c-.528)
  }
}

