import * as T from 'three'
import {surface,streetFlags} from './storefront.js'

// The east edge of St George's Square looks across Triq l-Arċisqof.
// All survey points use the 3840 × 2560 viewing frame of sq-east.jpg.
const east=q=>['sq-east',3840,2560,q]
const ivory='light', stone='stone', green=0x193e36, black=0x192327, oak=0x544337
const paint=0x34564b, aged=0x335048, ink=0x1b2927, warm=0xcbb38d
const sides=[-1,1],PI=Math.PI
const point=(x,y)=>new T.Vector2(x,y)

function frame(f,x,y,z,width,h,t,reach,m){
  for(const s of sides){
    f.box(x+s*width/2,y+h/2,z,t,h+t,reach,m)
    f.box(x,y+h*(1+s)/2,z,width,t,reach,m)
  }
}
function bow(f,x,y,d,r,rise,t,depth,m){
  const a=new T.Shape()
  a.absellipse(0,0,r+t,rise+t,0,PI,false,0)
  a.lineTo(-r,0);a.absellipse(0,0,r,rise,PI,0,true,0);a.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(a,{depth,bevelEnabled:false,curveSegments:10}),m)
}
function scroll(f,x,y,d,r,m=ivory){
  f.solid(x,y,d,new T.TorusGeometry(r,r*.253,4,12),m)
  f.ball(x,y,d,r*.48,r*.518,r*.392,m,5)
}
function sill(f,x,y,width,d,m=ivory){
  f.box(x,y-.065,d*.405,width-.124,.106,d*.799,stone)
  f.box(x,y+.009,d*.5,width,.093,d,m)
}

// The rear and end returns of each gallery are opaque. Every face has
// timber rails, a recessed dado, opening casements and square transoms.
const lights=[
  east([1299,1657,1324,1656,1324,1701,1299,1701]),
  east([1404,1654,1426,1654,1426,1701,1404,1701]),
  east([1442,1655,1468,1655,1468,1702,1442,1702]),
  east([1491,1653,1516,1653,1516,1700,1491,1700])
]
const panel=east([1397,1720,1427,1720,1427,1758,1397,1758])
const cross=east([1447,1623,1474,1622,1474,1640,1447,1640])
const bright=east([2956,1536,2995,1534,2995,1602,2956,1603])
const endPanel=east([3005,1627,3058,1626,3058,1688,3004,1688])
function gallery(f,c,b,width,depth,n,tall,bank=false,corner=false){
  const {box}=f,body=bank?0x325951:green,trim=bank?0x487269:aged
  const a=b+tall*.358,e=b+tall*.796,h=b+tall
  box(c,b+tall/2,depth/2-.084,width,tall,depth-.086,body)
  for(const [y,d,t,l,m] of [[b-.136,.184,.175,.226,ivory],[b-.041,.128,.078,.128,stone],
    [b+.026,.068,.098,.087,trim],[a-.049,.111,.105,.082,trim],
    [a+.035,.075,.048,.061,body],[e,.054,.083,.044,trim],[h-.041,.101,.117,.186,body],
    [h+.049,.193,.073,.392,bank?trim:ivory]]){
    box(c,y,(depth+d)/2,width+l,t,depth+d,m)
  }
  const pitch=width/n
  for(let j=0;j<n;j++){
    const x=c+pitch*(j+.5-n/2)
    surface(f,bank?endPanel:panel,x,b+.087,depth-.111,pitch-.072,a-b-.191)
    surface(f,bank?bright:lights[j%4],x,a+.041,depth-.104,pitch-.084,e-a-.073)
    surface(f,bank?bright:cross,x,e+.034,depth-.111,pitch-.104,h-e-.136)
    if(bank)bow(f,x,b+.628,depth-.094,(pitch-.16)*.5,.239,.029,.068,trim)
    if(!bank&&j%4===1){
      // The small casements in the central gallery are propped out.
      const top=e-.044,win=(e-a)*.458,p=.564
      const g=new T.PlaneGeometry(pitch-.165,win)
      const uv=g.attributes.uv
      for(let k=0;k<uv.count;k++)uv.setXY(k,(1335+uv.getX(k)*29)/3840,1-(1683-uv.getY(k)*25)/2560)
      f.solid(x,top-win*Math.cos(p)*.5,depth-.036+win*Math.sin(p)*.5,g.rotateX(-p),'sq-east')
      box(x,top-win*Math.cos(p),depth-.031+win*Math.sin(p),pitch-.098,.046,.049,trim)
      for(const s of sides)box(x+s*(pitch/2-.067),top-win*Math.cos(p)*.5,
        depth-.03+win*Math.sin(p)*.5,.037,win,.039,trim,0,-p)
    }
    box(x,b+.216,depth-.041,pitch-.096,.026,.044,body)
    if(corner)bow(f,x,h-.106,depth+.101,(pitch-.013)/2,.091,.05,.084,ink)
  }
  for(let j=0;j<=n;j++){
    const x=c+(j-n/2)*pitch
    box(x,b+tall/2,depth-.049,j%3?.077:.108,tall,.135,trim)
    box(x,b+tall/2,depth+.023,.024,tall-.087,.028,body)
  }
  for(const s of sides){
    const x=c+s*(width/2-.034)
    box(x,b+tall/2,depth/2,.104,tall,depth,trim)
    const pieces=depth>1.1?2:1
    for(let j=0;j<pieces;j++){
      const v=depth*(j+.5)/pieces,p=depth/pieces-.116
      box(x+s*.062,(e+a)/2,v,.034,e-a-.127,p,'glass')
      box(x+s*.061,(h+e)/2,v,.032,h-e-.133,p,0x253933)
      box(x+s*.058,(b+a)/2,v,.027,a-b-.189,p,body)
    }
  }
}

function bracket(f,x,y,d,plain=false){
  const {box}=f
  box(x,y-.125,d/2,.451,.235,d,ivory)
  box(x,y-.343,d*.327,.361,.537,d*.671,stone)
  box(x,y-.411,d*.625,.356,.247,d*.754,ivory,0,-.505)
  box(x,y-.628,.154,.364,.153,.318,ivory)
  if(plain)return
  const proof=east([1402,1780,1423,1781,1425,1815,1400,1814])
  surface(f,proof,x,y-.574,d+.009,.415,.566)
  for(const s of sides)
    f.solid(x+s*.204,y-.269,d*.866,new T.TorusGeometry(.111,.029,4,11).rotateY(PI/2),ivory)
}

// Worked stone at the tall first-floor windows. The photographed carving
// is inset between the real scrolls, ears and segmental pediment.
function upper(f,x,b,shut,covered){
  const {box}=f,h=3.118,top=b+h
  const opening=shut?east([1345,1558,1401,1556,1401,1586,1345,1588]):
    east([1813,1546,1885,1546,1885,1697,1812,1698])
  box(x,b+h/2,.091,1.473,h,.147,ink)
  if(shut){
    for(let i=0;i<4;i++)surface(f,opening,x,b+i*h/4,.169,1.349,h/4)
  }else surface(f,opening,x,b,.168,1.38,h)
  frame(f,x,b,.178,1.401,h,.073,.131,green)
  box(x,b+h*.5,.232,.054,h,.041,green)
  box(x,top-.903,.226,1.393,.066,.049,green)
  for(const s of sides){
    const a=x+s*.849
    box(a,b+h*.50,.15,.212,h+.138,.251,ivory)
    box(a+s*.134,b+h*.524,.201,.064,h+.043,.193,stone)
    box(a,b+h-.337,.249,.286,.841,.182,ivory)
    box(a+s*.208,top-.386,.189,.128,.678,.178,ivory,s*.103)
    scroll(f,a+s*.213,top-.725,.261,.081)
    scroll(f,a+s*.083,top+.41,.201,.139)
    box(a,top+.588,.23,.344,.156,.437,ivory)
    if(!covered){
      box(a,b-.37,.164,.164,.692,.195,ivory,s*.171)
      scroll(f,a,b-.239,.198,.089)
    }
  }
  sill(f,x,b-.051,2.185,.389)
  if(!covered)surface(f,east([1809,1716,1887,1716,1886,1764,1809,1764]),x,b-.942,.079,1.381,.826)
  for(const [shift,w,t,d] of [[.038,2.2,.129,.321],[.257,1.573,.304,.267],
    [.591,1.82,.156,.454],[.731,1.991,.111,.54]]){
    box(x,top+shift,d/2,w,t,d,ivory)
  }
  surface(f,east([1782,1483,1911,1482,1915,1541,1781,1545]),x,top-.098,.352,2.123,.751)
  bow(f,x,top+.753,.141,.735,.361,.111,.314,ivory)
  bow(f,x,top+.744,.274,.619,.236,.058,.094,stone)
  for(const s of sides)for(let j=0;j<3;j++)f.ball(x+s*(.088+j*.143),top+.114+j*.036,
    .38,.081,.074,.087,ivory,5)
}

function lowerWindow(f,x,b,shut){
  const {box}=f,h=2.269,y=b+h
  box(x,b+h/2,.071,1.378,h,.149,green)
  if(shut){
    const sample=east([1817,1873,1872,1873,1872,1912,1817,1913])
    for(let i=0;i<3;i++)surface(f,sample,x,b+h*i/3,.158,1.243,h/3)
    box(x,b+h/2,.179,.052,h,.071,green)
  }else{
    box(x,b+h/2,.156,1.25,h,.032,'glass')
    for(let j=-4;j<=4;j++)box(x+j*.137,b+h/2,.205,.019,h,.041,black)
    for(let j=1;j<=4;j++)box(x,b+.453*j,.208,1.336,.018,.034,black)
  }
  frame(f,x,b,.188,1.311,h,.079,.097,green)
  frame(f,x,b-.058,.132,1.571,h+.157,.153,.254,ivory)
  sill(f,x,b-.087,1.957,.34)
  bow(f,x,y+.197,.116,.693,.59,.156,.297,ivory)
  bow(f,x,y+.194,.322,.773,.675,.039,.147,stone)
  for(const s of sides){
    box(x+s*.936,y+.13,.171,.547,.157,.341,ivory)
    box(x+s*.936,y+.231,.228,.679,.09,.444,ivory)
    scroll(f,x+s*.969,y-.043,.206,.094)
  }
  surface(f,east([1799,1809,1887,1809,1887,1863,1799,1862]),x,y+.044,.236,1.316,.799)
  for(const s of sides)for(let j=0;j<3;j++)
    f.ball(x+s*(.218+.084*j),y+.219+j*.044,.254,.064,.072,.071,creamTone(j),5)
}
const creamTone=i=>i%2?ivory:stone

function plaque(w,f,x,y){
  f.box(x,y,.287,1.037,.452,.061,0xf1ead5)
  if(typeof document==='undefined')return
  const c=document.createElement('canvas')
  c.width=512;c.height=224
  const ctx=c.getContext('2d')
  ctx.fillStyle='#f0ead7';ctx.fillRect(0,0,512,224)
  ctx.font='bold 79px Arial,sans-serif';ctx.textAlign='center'
  ctx.fillStyle='#171c24';ctx.fillText('PULIZIJA',256,96,462);ctx.fillText('VALLETTA',256,189,462)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const label=w.mats.policeLabel??=new T.MeshStandardMaterial({name:'Valletta police station',map,roughness:.764})
  f.solid(x,y,.322,new T.PlaneGeometry(1.015,.441),label)
}

function portal(w,f,x,y,police){
  const {box}=f,r=police?1.026:1.171
  const spring=y+(police?3.763:3.291)
  box(x,y+.073,.279,r*2+.239,.171,.613,stone)
  box(x,(spring+y)/2,.073,r*2+.041,spring-y,.174,ink)
  for(const s of sides){
    const u=x+s*r*.49
    box(u,y+1.643,.156,.968*r,3.044,.098,green)
    for(const [b,h] of [[.367,.727],[1.297,1.102],[2.639,.296]]){
      frame(f,u,y+b,.216,.737*r,h,.057,.047,paint)
      frame(f,u,y+b+.071,.244,.598*r,h-.142,.021,.021,green)
    }
    f.ball(x+s*.167,y+1.445,.297,.066,.068,.051,0x95733b,7)
    const a=x+s*(r+.194)
    box(a,y+1.931,.172,.364,3.812,.344,ivory)
    for(let j=0;j<10;j++)
      box(a,y+.268+j*.332,.327,.423,.296,.174,ivory)
    box(a,y+.237,.257,.531,.459,.532,stone)
    box(a,spring-.009,.28,.547,.157,.552,ivory)
    box(x+s*(r+.217),y+4.745,.218,.461,.182,.394,ivory)
    for(let j=0;j<8;j++){
      const a=j/7
      f.ball(x+s*(r-.073+.331*Math.sin(a*2.73)),y+5.176-.573*a,.417,
        .089,.087,.116,creamTone(j),5)
    }
  }
  if(police){
    box(x,y+4.064,.153,1.376,.936,.201,black)
    for(let j=-3;j<=3;j++)box(x+j*.181,y+4.079,.285,.028,.917,.062,metalFinish)
    for(const s of sides)box(x+s*.828,y+4.102,.172,.256,1.077,.313,ivory)
    box(x,y+3.611,.296,2.742,.182,.44,ivory)
    plaque(w,f,x,y+3.336)
    bow(f,x,y+4.51,.106,.797,.286,.129,.356,ivory)
    // Deep blue street lamp beside the lettered portal.
    const a=x-1.527
    box(a,y+2.988,.488,.036,.046,.809,metalFinish)
    scroll(f,a-.103,y+2.905,.669,.104,metalFinish)
    f.column(a,y+2.882,.857,.161,.106,.324,0x253970,6)
    f.column(a,y+3.108,.857,.047,.199,.161,0x102445,6)
    f.ball(a,y+3.22,.857,.04,.052,.04,bronze,5)
  }else{
    const fan=new T.CircleGeometry(r,24,0,PI)
    f.solid(x,spring,.123,fan,ink)
    bow(f,x,spring,.122,r,r*.945,.209,.276,ivory)
    bow(f,x,spring,.167,r-.108,r-.108,.059,.053,paint)
    for(let i=1;i<8;i++){
      const a=PI*i/8
      box(x+.505*Math.cos(a),spring+.505*Math.sin(a),.199,1.025,.029,.033,bronze,a)
    }
    box(x,spring,.176,2.33,.114,.118,paint)
    box(x,spring+1.147,.271,.312,.436,.273,ivory)
    for(const s of sides){
      scroll(f,x+s*.624,y+4.928,.251,.173)
      for(let i=0;i<7;i++){
        const t=i/6
        f.ball(x+s*(.191+.767*t),y+5.162-.121*Math.sin(t*PI),.407,
          .094,.102,.109,creamTone(i),5)
      }
    }
  }
  w.block(...f.at(x,.246),2*r+.749,.517,f.yaw)
}
const metalFinish=0x242a34,bronze=0x92774c

const spindle=new T.LatheGeometry([[.111,0],[.071,.125],[.117,.228],[.109,.341],
  [.056,.536],[.086,.639],[.087,.739]].map(p=>point(...p)),6)
function roofline(f,left,right,top,bank){
  const {box}=f,n=bank?3:6,step=(right-left)/n,c=(left+right)/2,w=right-left
  // Expose the sky between the turned stones above the shell.
  let y=top+.03
  for(const [h,t,d] of [[-.727,.131,.212],[-.533,.268,.274],
    [-.248,.136,.424],[-.154,.093,.521],[-.049,.105,.619]]){
    box(c,y+h,.19,w,t,d,bank?ivory:stone)
  }
  if(!bank)for(let i=0;i<60;i++){
    const x=c+(i-29.5)*w/60
    box(x,y-.377,.343,.301,.231,.337,ivory)
    box(x,y-.469,.368,.254,.117,.185,stone,0,-.412)
  }
  box(c,y+.047,.089,w,.131,.415,ivory)
  box(c,y+.914,.091,w+.022,.145,.469,ivory)
  const k=bank?14:13
  for(let i=0;i<=n;i++){
    const x=left+i*step
    box(x+(i===0?.163:i===n?-.163:0),y+.482,.077,i===0||i===n?.352:.579,.819,.409,ivory)
    if(i<n)for(let j=0;j<k;j++){
      const a=x+.284+(step-.568)*(j+.5)/k
      f.solid(a,y+.106,.088,spindle,ivory)
    }
    if(bank){
      const v=x+(i===n?-.922:.302)
      f.column(v,y+1.106,.071,.176,.247,.235,ivory,10)
      f.ball(v,y+1.355,.071,.248,.235,.248,ivory,10)
      f.column(v,y+1.527,.071,.285,.199,.112,ivory,10)
    }
  }
  if(bank){
    for(let j=0;j<5;j++)box(c,y+1.044+j*.133,-.165,w-.46,.032,.045,0xeee9d8)
    for(let j=0;j<=10;j++)box(left+.267+j*(w-.534)/10,y+1.304,-.16,.033,.641,.037,0xe7e2d2)
    box(c,top+.825,-3.45,w*.643,1.801,3.655,ivory)
    box(c,top+1.738,-3.45,w*.659,.133,3.85,ivory)
  }
}

function palazzo(w,f,end,b,top){
  const {box}=f,c=23.86,step=3.171
  // A stringcourse separates the two families of carved openings.
  for(const [v,h,d,m] of [[5.561,.193,.194,stone],[5.709,.091,.246,ivory],
    [6.066,.089,.203,ivory],[12.957,.109,.173,stone]]){
    box(end/2,b+v,d/2,end,h,d,m)
  }
  const police=c-step*4
  for(let i=-7;i<=2;i++){
    const x=c+step*i
    const covered=i===-4||Math.abs(i)<=1
    upper(f,x,b+7.104,Math.abs(i)<=1||i===-6,covered)
    if(i===-4||i===0)portal(w,f,x,b,i===-4)
    else lowerWindow(f,x,b+1.496,i===-1||i===1||i===2||i===-6)
  }
  // A separate narrow doorway occupies the last pier by the bank.
  const door=end-1.162
  box(door,b+1.343,.124,1.209,2.733,.225,green)
  frame(f,door,b+.049,.189,1.239,2.734,.118,.261,ivory)
  for(const y of [.346,.916,1.489,2.051])box(door,b+y,.245,1.073,.034,.024,paint)
  for(let j=0;j<12;j++)box(end-.323,b+6.065+j*.659,.143,.614,.571,.144,ivory)
  // The police gallery is narrower, with a short iron balcony beside it.
  gallery(f,police,b+5.76,4.553,1.128,6,3.031)
  for(let i=-2;i<=2;i++)bracket(f,police+i*.921,b+5.537,1.048)
  const ironX=c-step*5.792
  box(ironX,b+5.642,.497,4.706,.189,1.091,stone)
  for(let j=-14;j<=14;j++)box(ironX+j*.158,b+6.24,1.006,.021,.974,.024,ink)
  for(const t of [5.811,6.264,6.721])box(ironX,b+t,1.004,4.599,.043,.054,ink)
  for(const s of sides)box(ironX+s*2.268,b+6.722,.538,.045,.041,1.006,ink)
  // The front steps out over the arched centre bay. The two returns
  // have their own glazing, brackets and cornices.
  for(const s of sides)gallery(f,c+s*3.115,b+5.783,2.861,1.084,4,2.982)
  gallery(f,c,b+5.781,3.451,1.518,4,2.984)
  for(const [u,d] of [[-4.196,1.038],[-2.584,1.038],[-1.432,1.472],[0,1.452],
    [1.432,1.472],[2.584,1.038],[4.196,1.038]])bracket(f,c+u,b+5.583,d)
  // Carved heraldry grows out of the upper centre pediment.
  box(c,b+12.099,.218,.899,1.062,.352,stone)
  for(const s of sides){
    scroll(f,c+s*.416,b+12.137,.262,.172)
    f.ball(c+s*.253,b+12.502,.184,.212,.316,.163,ivory,8)
  }
  surface(f,east([1482,1409,1556,1405,1558,1487,1482,1489]),c,b+11.376,.398,1.342,1.502)
  f.column(c+.267,top+3.916,-.741,.031,.052,7.909,0xe5e2d5,8)
  f.ball(c+.267,top+7.921,-.741,.072,.079,.072,bronze,7)
  roofline(f,0,end,top,false)
  if(w.scene.getObjectByName('Maltese flag'))streetFlags(w,f,[[police+1.772,3.743,.858]])
}

function bankWindow(f,x,y,h){
  const tall=h>1.71
  const key=tall?east([2526,1517,2596,1515,2596,1634,2526,1636]):
    east([2524,1337,2594,1333,2594,1409,2524,1412])
  f.box(x,y+h/2,.124,1.319,h+.039,.079,ink)
  surface(f,key,x,y,.166,1.241,h)
  frame(f,x,y-.064,.136,1.407,h+.145,.117,.191,ivory)
  frame(f,x,y,.178,1.281,h,.052,.044,green)
  f.box(x,y+h/2,.198,.061,h,.038,green)
  sill(f,x,y-.122,1.843,.308)
  sill(f,x,y+h+.257,tall?2.015:1.794,tall?.373:.229)
}

function bank(w,f,start,b,top){
  const {box,L}=f,span=L-start,x=t=>start+span*t
  box(x(.5),b+7.226,.014,span,14.757,.102,ivory)
  for(const [v,t,d] of [[5.562,.113,.218],[5.713,.082,.281],[5.82,.119,.312]]){
    box(x(.5),b+v,d/2,span,t,d,ivory)
  }
  const a=x(.157),door=x(.443),end=x(.724)
  for(const u of [a,door,end]){
    bankWindow(f,u,b+11.342,1.359)
    if(u!==end)bankWindow(f,u,b+7.437,2.014)
  }
  gallery(f,a,b+2.87,3.589,.926,4,2.449,true)
  for(const s of sides)bracket(f,a+s*1.328,b+2.68,.87,true)
  const wEnd=(L-end+1.048)*1.329
  const endC=L-wEnd/2+.566
  gallery(f,endC,b+5.973,wEnd,1.299,8,3.668,true,true)
  for(let i=0;i<4;i++)bracket(f,endC+wEnd*(i-1.5)/4,b+5.797,1.22,true)
  // The enclosed green gallery turns the corner above the pale shopfront.
  for(const [v,h,width] of [[6.012,.123,1.027],[7.253,.132,1.113],[9.573,.148,1.223]]){
    box(L+.251,b+v,-.194,width,h,2.38,paint)
  }
  box(L+.245,b+7.792,-.243,.57,3.601,2.231,green)
  for(let j=0;j<3;j++){
    box(L+.549,b+8.352,-1.032+j*.729,.029,1.518,.597,0xc3ccc5)
    box(L+.556,b+9.304,-1.032+j*.729,.038,.309,.597,0x30493f)
  }
  // Restrict the two red emblems and lettering to their own stone faces.
  const inset=east([2940,1302,3177,1286,3179,1365,2942,1379])
  const low=east([2494,1747,2636,1745,2637,1789,2494,1791])
  surface(f,inset,x(.872),b+11.886,.132,3.532,1.087)
  surface(f,low,door,b+4.524,.143,2.269,.698)
  // Square-headed bank doorway. The glazing and fanlight are dark
  // behind two framed leaves, with a projecting white lintel above.
  box(door,b+1.649,.127,2.172,3.365,.183,green)
  box(door,b+3.426,.14,1.963,.256,.198,ink)
  for(const s of sides){
    const u=door+s*1.246
    box(u,b+1.736,.197,.391,3.548,.318,ivory)
    box(u,b+3.389,.262,.506,.187,.421,ivory)
    box(u,b+.203,.249,.492,.422,.41,stone)
    for(const v of [.253,.907,1.553,2.202,2.85]){
      frame(f,door+s*.534,b+v,.229,.774,.377,.055,.064,0x335549)
    }
    box(door+s*.122,b+1.309,.293,.076,.078,.092,bronze)
  }
  box(door,b+3.637,.213,2.852,.426,.422,ivory)
  sill(f,door,b+3.949,3.061,.533)
  box(door,b+.071,.269,2.811,.147,.663,stone)
  w.block(...f.at(door,.194),2.932,.363,f.yaw)
  for(let j=-1;j<=1;j++){
    const u=door+j*1.303
    box(u,b+5.473,.263,.083,.126,.477,ink)
    box(u,b+5.341,.506,.306,.149,.177,black,0,.313)
    box(u,b+5.293,.475,.253,.077,.103,0xd9d9c7)
  }
  // The street-level bank bay contains an enclosed shuttered aperture.
  const shutter=a+.741
  box(shutter,b+1.174,.098,1.538,2.239,.116,ink)
  frame(f,shutter,b+.068,.168,1.545,2.173,.097,.192,ivory)
  for(let i=0;i<27;i++)box(shutter,b+.122+.077*i,.197,1.408,.052,.049,paint,0,.316)
  box(shutter,b+1.138,.234,.063,2.131,.067,green)
  // Far corner's pale ground-floor infill and display openings.
  const width=L-x(.595),offset=x(.595)+width/2
  box(offset,b+2.371,.122,width,4.797,.143,0xded8c9)
  box(offset,b+4.748,.199,width,.129,.241,ivory)
  for(const [u,v] of [[offset-1.114,3.538],[offset+1.972,1.479]]){
    box(u,b+1.884,.182,v,3.684,.192,0x413933)
    frame(f,u,b+.103,.264,v+.142,3.682,.186,.232,ivory)
    box(u,b+1.918,.285,v-.093,3.493,.068,'glass')
    box(u,b+3.209,.344,v-.041,.046,.071,0x645b51)
    box(u,b+1.736,.352,.047,3.133,.049,0xb7b29f)
  }
  roofline(f,start,L,top,true)
}

export function eastEnd(w,f,top){
  const b=f.grade(f.L*.5),end=f.L-17.644
  palazzo(w,f,end,b,top)
  bank(w,f,end,b,top)
}
