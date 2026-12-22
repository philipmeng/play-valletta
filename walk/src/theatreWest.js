import * as T from 'three'
import {surface,glass} from './storefront.js'

// Opposite Teatru Manoel. Distances on 730429487 run towards the Carmelite
// priory, except the bar entrance, around the corner on Old Bakery Street.
const openings=[
  [2.32,1.78,.61,2.49], [9.51,1.78,1.68,2.82], [13.62,1.91,2.25,2.58],
  [31.28,2.32,2.55,2.90], [35.63,2.44,1.32,2.19], [40.18,2.08,2.75,2.70]
]
export function theatreWestDoors(edge,L){
  const cuts=edge===1?openings:edge===0?[[L-2.02,2.48,2.82,2.74]]:[]
  return cuts.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
const pair=[-1,1],pi=Math.PI,black=0x212022,iron=0x252626,brass=0xba9052
const pale='light',stone='stone',bone=0xe4dcc2,honey=0xba8b55,teak=0x6d4430,oak=0x47312a
const laurel=0x224438,ink=0x29373d,grey=0x465661,putty=0xc1b8a1,white=0xf0ede3
const glow=(color,k)=>new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:k,roughness:.83})
const bulb=glow(0xffe4a4,1.08),paper=glow(0xf9e3b5,.34),umber=glow(0xbd7e42,.23)
const plaster=glow(0xe3be81,.28),pink=glow(0x9d3045,.28),wine=glow(0x962443,.37),blue=glow(0x408ec0,.52)
const syrup=[0x553b1d,0x842f20,0x233b26,0xb58338,0x694223,0x2b493c]
const materials=new WeakMap()
function painted(w){
  if(materials.has(w))return materials.get(w)
  const c=document.createElement('canvas');c.width=2048;c.height=2048
  const p=c.getContext('2d'),labels=new Map()
  const beige='#f1e9d4',coal='#232322',pine='#153934',orange='#d8a356',coffee='#482719'
  const fill=(x,y,b,h,col)=>{p.fillStyle=col;p.fillRect(x,y,b,h)}
  const txt=(str,x,y,b,h,col=beige,font='bold 100px Arial,sans-serif')=>{
    p.save();p.translate(x,y);p.textAlign='center';p.textBaseline='middle';p.font=font
    p.scale(b/(p.measureText?.(str)?.width||b),h/76);p.fillStyle=col;p.fillText(str,0,3);p.restore()
  }
  const serif='bold 100px Georgia,serif',slant='italic 100px Georgia,serif'
  const dot=(x,y,r,c)=>{p.fillStyle=c;p.beginPath();p.arc(x,y,r,0,2*pi);p.fill()}
  function panel(id,x,y,b,h,col,draw){
    labels.set(id,[x+1,y+1,b-2,h-2]);p.save();p.translate(x,y)
    fill(0,0,b,h,col);p.beginPath();p.rect(0,0,b,h);p.clip();draw();p.restore()
  }
  const frame=(b,h,c,g=9)=>{p.lineWidth=3;p.strokeStyle=c;p.strokeRect(g,g,b-g*2,h-g*2)}
  const menu=(w,h,c,heads,rows)=>{
    const row=h/(heads.length*(rows+1)+1)
    let y=row*.79
    for(const head of heads){
      txt(head,w/2,y,w*.66,row*.59,c,serif);y+=row
      for(let i=0;i<rows;i++,y+=row){
        for(let j=0;j<2;j++){
          const x=w*(j*.456+.065)
          for(let k=0;k<7;k++)fill(x+k*w*.041,y,w*(.014+.006*((k+i*2+j)%4)),row*.14,c)
          fill(x+w*.34,y,w*.046,row*.17,c)
        }
      }
    }
  }
  panel('morels',0,0,1024,216,'#8e4f2b',()=>{
    for(let i=0;i<370;i++)fill(i*233%1024,i*139%214,15+i*91%217,.7+i%3,i%4?'#4817011c':'#efa6682b')
    txt('Morels',514,118,654,145,'#642d1c',serif);txt('Morels',511,115,654,145,'#e4a553',serif)
  })
  panel('lonza',0,216,768,338,pine,()=>{
    frame(768,338,beige,14);txt('TA’ LONZA',384,125,665,156,beige)
    txt('❧   ❦   ☙',384,259,467,63,beige,serif)
  })
  panel('pale',768,216,256,338,'#729ba3',()=>{
    frame(256,338,'#eef2ea');for(const [i,s] of ['BREWDOG','PUNK','IPA'].entries())txt(s,128,65+i*89,i?165:214,64,coal)
  })
  panel('badge',1024,0,384,384,coal,()=>{
    dot(192,192,177,beige);dot(192,192,170,coal);dot(192,192,159,beige)
    txt('67',192,155,174,115,coal);txt('K A P I T A L I',192,248,228,28,coal)
  })
  panel('zero',1408,0,640,400,'#9f252e',()=>{
    dot(320,200,174,beige);dot(320,200,167,coffee);dot(320,200,158,beige)
    txt('TRATTORIA ROMANA',320,113,215,23,coffee,serif);txt('• 06 •',320,298,114,26,coffee,serif)
    p.save();p.translate(320,203);p.rotate(-.063);fill(-235,-53,470,106,beige);fill(-231,-49,462,98,coffee)
    txt('ZERO SEI',0,-1,368,61,beige,serif);p.restore()
  })
  panel('galerie',1024,384,384,170,'#242427',()=>{
    txt('1926',192,50,115,40);txt('LA GALERIE',192,111,329,42);txt('B O U T I Q U E   A R T   S U I T E S',192,150,220,10)
  })
  panel('pasta',1408,400,340,510,coal,()=>{
    frame(340,510,beige,6)
    for(const [i,s] of ['#ZeroSeiValletta','WE SPEAK','VERY POOR','English, BUT','we COOK A','VERY GOOD','CARBONARA!'].entries()){
      p.save();p.translate(170,39+i*66);p.rotate(i%2?-.018:.014);txt(s,0,0,i===4?224:281,i?45:28,'#ede7d9',slant);p.restore()
    }
  })
  panel('zeroBlade',1748,400,300,704,'#70442f',()=>{
    for(const [i,s] of [...'ZEROSEI'].entries())txt(s,150,60+i*78+(i>3?38:0),105,58,beige,serif)
    txt('TRATTORIA',150,639,238,24);txt('R O M A N A',150,674,210,20)
  })
  panel('tap',0,554,1024,423,coal,()=>{
    txt('BEERS ON TAP',512,53,667,56,orange,slant)
    for(const [i,s] of ['67 IPA','CHAMBRAY','GRAND HARBOUR','HUSKIE','PALE ALE','PORTER'].entries()){
      const x=174+i%3*339,y=135+Math.floor(i/3)*145
      txt(s,x,y,252,42,['#f3af3e','#ecddc3','#79c0d4'][i%3],serif)
      for(let j=0;j<4;j++)for(let k=0;k<6;k++)fill(x-125+40*k,y+32+14*j,13+(i+j+k)%5*5,5,beige)
    }
  })
  panel('brew',1024,554,384,386,coal,()=>{
    dot(192,165,132,beige);dot(192,165,121,coal);txt('✦',192,161,155,138,beige,serif);txt('BREWDOG',192,330,323,57)
  })
  panel('fruit',1408,910,340,348,'#eadac6',()=>{
    txt('FRESH  JUICE',170,43,265,37,'#912b1d',serif)
    for(const [i,k] of ['#60964d','#c63318','#e58317','#522c4d'].entries()){
      const x=100+i%2*140,y=133+Math.floor(i/2)*136
      dot(x,y,42,k);dot(x+16,y-38,11,'#43733c');fill(x-50,y+52,100,7,coal)
    }
  })
  panel('chalk',1024,940,384,512,'#232222',()=>{
    frame(384,512,beige)
    for(const [i,s] of ['STOP','TRYING TO MAKE','EVERYONE HAPPY','You’re Not','Beer'].entries())txt(s,192,[63,137,204,366,438][i],i===0||i===4?165:320,i===0||i===4?65:39,beige,slant)
    txt('♧',192,284,112,74,beige,serif)
  })
  panel('fish',0,977,480,680,'#e3d3b3',()=>{
    txt('OFFICINE',240,58,344,56,'#282c35',serif);txt('D E L   P E S C E',240,115,286,28,'#282c35',serif)
    p.save();p.translate(0,162);menu(480,495,coffee,['Antipasti','Primi','Secondi'],6);p.restore()
  })
  panel('wine',480,977,544,680,'#f1ebdc',()=>menu(544,680,coffee,['Antipasti','Pasta romana','Vini'],9))
  panel('vertical',1748,1104,300,856,'#3e505e',()=>{
    dot(150,110,80,beige);txt('67',150,114,102,65,coal)
    p.save();p.translate(154,522);p.rotate(pi/2);txt('67 KAPITALI',0,0,556,123);p.restore()
  })
  panel('poster',1408,1258,340,536,'#233a44',()=>{
    for(let i=0;i<9;i++){
      const x=i%3*114,y=Math.floor(i/3)*179
      fill(x,y,112,178,['#4b657d','#a5382e','#d8883d','#2b3238'][i%4])
      txt(['MADRE','IPA','PORTER','MALTA'][i%4],x+55,y+24,92,22)
      dot(x+55,y+88,36,beige);dot(x+55,y+88,28,coffee)
      for(let j=0;j<4;j++)fill(x+13,y+131+j*10,86-j*2,3,beige)
    }
  })
  for(const [i,str] of ['67','74','75','AED','1926','73','68','66'].entries())panel(str,128*i,1660,128,88,coal,()=>{frame(128,88,beige,5);txt(str,64,44,83,42,beige,serif)})
  panel('rose',1024,1452,384,384,'#192c35',()=>{
    dot(192,192,182,beige);dot(192,192,170,'#203846');txt('CRAFT',192,151,251,61,beige,serif);txt('BEER',192,229,208,57,beige,serif)
  })
  panel('board',0,1748,512,300,coal,()=>{
    frame(512,300,beige,6);txt('YOU LOOK',256,62,410,59,beige,slant);txt('LIKE YOU NEED',256,146,447,58,beige,slant);txt('A BEER',256,231,351,67,beige,slant)
  })
  panel('sticker',512,1748,512,300,'#952822',()=>{txt('BRASSERIE',256,102,421,105);txt('DE LA SENNE',256,227,411,79)})
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8
  const mat=new T.MeshStandardMaterial({name:'Old Theatre Street · painted fascias and menus',map:texture,emissive:0xffffff,emissiveIntensity:.12,emissiveMap:texture,side:T.DoubleSide,roughness:.77})
  const label=(f,key,u,y,d,b,h,angle=0,disc=false)=>{
    const [x,v,s,t]=labels.get(key),g=disc?new T.CircleGeometry(.5,28):new T.PlaneGeometry(1,1),uv=g.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,(x+uv.getX(i)*s)/2048,1-(v+(1-uv.getY(i))*t)/2048)
    g.scale(b,h,1).rotateY(angle);f.solid(u,y,d,g,mat)
  }
  materials.set(w,label)
  return label
}

function plaque(f,sign,key,u,y,d,b,h,c=black){
  f.box(u,y,d,b+.038,h+.038,.054,c);sign(f,key,u,y,d+.029,b,h)
}
function blade(f,sign,key,u,y,b,h,c=black,disc=false){
  const d=.16+b/2
  f.box(u,y+h*.5+.09,d-.06,.036,.038,b+.26,iron)
  f.box(u,y+h*.5+.045,.18,.03,.027,.37,iron,0,-.44)
  for(const t of pair)f.box(u,y+h*.5+.017,d+t*b*.34,.017,.145,.02,iron)
  if(disc)f.solid(u,y,d,new T.CylinderGeometry(b*.51,b*.51,.086,24).rotateZ(pi*.5),c)
  else f.box(u,y,d,.082,h+.049,b+.04,c)
  for(const t of pair)sign(f,key,u+t*.044,y,d,b,h,t*pi*.5,disc)
}
function lamp(f,u,y,d=.28){
  f.box(u,y+.075,.07,.117,.18,.1,iron)
  f.box(u,y+.123,d/2,.026,.024,d,iron);f.column(u,y+.052,d,.017,.015,.15,iron)
  f.column(u,y-.033,d,.049,.142,.071,iron,12);f.ball(u,y-.076,d,.074,.061,.074,bulb)
}
function line(f,a,b,d,t,c){
  const dx=b[0]-a[0],dy=b[1]-a[1]
  f.box((a[0]+b[0])/2,(a[1]+b[1])/2,d,Math.hypot(dx,dy),t,t,c,Math.atan2(dy,dx))
}
function ellipse(f,x,y,d,a,b,mat,half=false,t=.014){
  const g=new T.RingGeometry(.5-t/(2*Math.min(a,b)),.5,half?16:24,1,0,half?pi:2*pi)
  f.solid(x,y,d,g.scale(2*a,2*b,1),mat)
}
function fan(f,u,y,b,r,d,c,grille=false){
  const g=new T.CircleGeometry(.5,24,0,pi).scale(b,r*2,1)
  f.solid(u,y,d,g,0x292725)
  for(const [a,z,m] of [[.082,.007,c],[.035,.013,0x554a3d]])ellipse(f,u,y,d+z,b/2+a,r+a,m,true,a)
  if(grille){
    for(let i=-5;i<=5;i++)for(const a of pair){
      const q=i*.24,k=Math.sqrt(Math.max(0,2-q*q)),v1=Math.max(0,(q-k)/2),v2=(q+k)/2
      if(v2>v1)line(f,[u+a*(v1-q)*b/2,y+v1*r],[u+a*(v2-q)*b/2,y+v2*r],d+.02,.023,iron)
    }
  }else{
    for(let i=1;i<14;i++){
      const a=i*pi/14,dx=Math.cos(a)*b*.495,dy=Math.sin(a)*r
      line(f,[u+dx*.23,y+dy*.23],[u+dx*.88,y+dy*.88],d+.022,.022,c)
      ellipse(f,u+dx*.905,y+dy*.905,d+.025,.058,.055,c)
    }
    ellipse(f,u,y,d+.03,b*.13,r*.27,c,true,.024)
  }
  f.box(u,y,d+.012,b+.09,.058,.05,c)
}
function jamb(f,u,y,b,h,c=pale,d=.13,t=.17){
  for(const s of pair)f.box(u+s*(b+t)/2,y+h/2,d/2,t,h,d,c)
  f.box(u,y+h+.057,d*.53,b+t*2,.13,d*1.06,c)
}
function panelDoor(f,u,y,b,h,c,arch=true,n='',sign){
  const base=y+.102
  f.box(u,y+.011,.137,b+.36,.183,.334,pale)
  f.box(u,base+h*.5,.062,b+.09,h+.1,.091,black)
  for(const s of pair){
    const x=u+s*b*.249
    f.box(x,base+h/2,.113,b*.488,h,.057,c)
    for(const [k,v] of [[.127,.175],[.525,.52],[.888,.138]]){
      f.box(x,base+h*k,.15,b*.369,h*v,.023,0x161f20)
      f.box(x,base+h*k,.164,b*.32,h*v-.058,.021,c)
    }
    f.ball(x,base+h*.526,.208,.044,.047,.045,brass)
    ellipse(f,x,base+h*.491,.22,.07,.083,brass,false,.018)
    f.box(x,base+h*.708,.19,.21,.045,.04,brass)
  }
  jamb(f,u,base,b+.105,h+.013,pale,.21)
  if(arch)fan(f,u,base+h,b+.01,b*.342,.174,c,true)
  else for(let i=-3;i<=3;i++)ellipse(f,u+i*b/7,base+h+.207,.14,b/14,.19,iron)
  if(n)plaque(f,sign,n,u-b*.5-.269,base+1.95,.154,.163,.112)
}
function gate(f,u,y,d,b,h){
  for(const z of [.058,h*.48,h-.152]){
    f.box(u,y+z,d,b,.031,.032,iron)
    for(let i=-1;i<=1;i++)ellipse(f,u+i*b*.305,y+z+.066,d+.015,.053,.059,iron)
  }
  for(let i=0;i<=6;i++){
    const a=u+b*(i/6-.5)
    f.box(a,y+h*.5,d,.018,h,.021,iron)
    f.column(a,y+h+.036,d,0,.037,.102,iron,5)
  }
}
function room(f,r,wall,back,ceiling=umber){
  const {centre:u,width:b,depth:d,height:h}=r,y=f.grade(u),floor=y+.109
  for(const s of pair)f.box(u+s*(b/2-.029),y+h/2,-d/2,.055,h,d,wall)
  f.box(u,y+h/2,-d+.04,b-.04,h,.06,back)
  f.box(u,y+h-.034,-d/2,b,.064,d,ceiling)
  f.box(u,floor-.096,-d/2+.039,b,.187,d+.193,pale)
  for(let j=0;j<Math.round(b/.4);j++){
    const n=Math.round(b/.4),a=b/n
    for(let k=0;k<Math.ceil(d/.43);k++){
      const t=d/Math.ceil(d/.43)
      f.box(u-b/2+(j+.5)*a,floor,-d+t*(k+.5),a-.007,.014,t-.007,(j+k)%2?0xc0ab94:0xd4c3a9)
    }
  }
  f.box(u,y+.006,.075,b+.17,.175,.31,pale)
  f.box(u,y+h-.085,-d*.52,b*.6,.032,.069,bulb)
  return {u,b,d,h,y,floor}
}
function bottles(f,u,y,d,b,n,seed=0){
  for(let i=0;i<n;i++){
    const x=u+b*((i+.5)/n-.5),h=.144+.017*((i*17+seed)%5),c=syrup[(i*5+seed)%syrup.length]
    const a=d+(i%3)*.015
    f.box(x,y+h*.5,a,.072,h,.072,c)
    f.box(x,y+h+.04,a,.031,.082,.033,c)
    f.box(x,y+h*.49,a+.04,.059,h*.49,.007,[0xdabe8f,0xe3dac2,0xac5b41,0xebd08a][(i+seed)%4])
  }
}
function pendant(f,u,y,d){
  f.column(u,y+.165,d,.009,.009,.33,black)
  f.column(u,y,d,.034,.108,.089,brass)
  f.ball(u,y-.093,d,.071,.093,.071,bulb,8)
}
function cask(f,u,y,d){
  for(const side of pair){
    f.column(u,y+.424+side*.206,d,side>0?.229:.279,side>0?.279:.229,.412,0x8b6443,14)
    for(const k of [.105,.295,.366])f.column(u,y+.424+side*k,d,.285-k*.115,.285-k*.115,.04,0x514b42,14)
  }
  f.column(u,y+.835,d,.224,.224,.012,oak,14)
  for(let i=-2;i<=2;i++)f.box(u+i*.083,y+.844,d,.079,.016,2*Math.sqrt(.046-(i*.083)**2),teak)
}
function plant(f,u,y,d,r=.168,c=0x585553){
  f.column(u,y+r*1.08,d,r,r*.68,r*2.16,c)
  f.column(u,y+r*2.09,d,r*1.066,r*1.066,.045,c)
  f.column(u,y+r*3.12,d,.017,.022,r*2.12,oak)
  for(let i=0;i<10;i++)f.ball(u+r*.79*Math.sin(2.4*i),y+r*(3.4+i*.158),d+r*.79*Math.cos(2.4*i),r*.55,r*.76,r*.54,[0x4e612d,0x606c3e,0x314a2a][i%3],5)
}
function table(w,f,u,d,top,c,seats=true){
  const p=f.at(u,d),y=w.ground(...p)
  f.box(u,y+.772,d,.591,.051,.531,top)
  f.box(u,y+.724,d,.541,.059,.48,0x332e29)
  f.column(u,y+.369,d,.043,.066,.71,iron)
  f.column(u,y+.046,d,.104,.224,.075,iron)
  if(seats)for(const s of pair){
    const x=u+s*.467
    f.box(x,y+.457,d,.336,.039,.358,c)
    for(const j of pair)for(const k of pair)f.box(x+k*.147,y+.23,d+j*.155,.024,.461,.024,c,-k*.074)
    for(const j of pair)f.box(x+s*.165,y+.661,d+j*.153,.026,.466,.032,c,-s*.104)
    f.box(x+s*.19,y+.875,d,.039,.086,.366,c)
    for(const j of pair)f.box(x+s*.176,y+.651,d,.017,.028,.434,c,0,j*.763)
  }
  w.block(...p,seats?1.25:.59,.53,f.yaw)
  return y
}
function balcony(f,u,y,b,c,rounded=false){
  const bulge=rounded?.18:0,thick=.51
  const front=i=>thick+bulge*(1-(2*i-1)**2)
  f.box(u,y-.069,.3,b+.071,.121,.616,pale)
  for(let i=0;i<(rounded?8:1);i++){
    const n=rounded?8:1,a=i/n,k=(i+1)/n,dx=b/n,d1=front(a),d2=front(k),d=(d1+d2)/2
    if(rounded)f.box(u+b*((i+.5)/n-.5),y-.069,.32+d*.5,dx+.012,.115,d-.46,pale)
    for(const yy of [.037,.71,.86]){
      const g=new T.BoxGeometry(Math.hypot(dx,d2-d1)+.014,yy>.8?.043:.024,.033).rotateY(-Math.atan2(d2-d1,dx))
      f.solid(u+b*((i+.5)/n-.5),y+yy,d,g,c)
    }
  }
  const n=Math.floor(b/.125)
  for(let i=0;i<=n;i++){
    const x=u+b*(i/n-.5),d=front(i/n)
    f.box(x,y+.44,d,.018,.855,.02,c)
    if(i<n)ellipse(f,x+b/n*.5,y+.776,d,.055,.061,c)
  }
  for(const s of pair){
    for(const z of [.04,.855])f.box(u+s*b/2,y+z,thick*.5,.032,.034,thick,c)
    for(let k=1;k<4;k++)f.box(u+s*b/2,y+.44,k*thick/4,.018,.853,.018,c)
    f.box(u+s*b*.36,y-.192,.226,.132,.19,.425,stone,0,-.231)
  }
}
function sash(f,piece,u,bottom,b,h,c,shutters=false){
  const y=bottom+h/2
  f.box(u,y,.034,b+.293,h+.225,.126,pale)
  piece(f,u,y,.112,b+.107,h+.085,.058,0x302a24)
  piece(f,u,y,.139,b,h,.041,c)
  surface(f,['mt-high',960,1285,[491,271,558,309,570,580,495,547]],u,bottom+.036,.167,b-.077,h-.083)
  for(const x of [-.482,0,.482])piece(f,u+x*b,y,.18,.046,h,.039,c,true)
  for(const z of [-.482,-.166,.166,.482])piece(f,u,y+h*z,.183,b,.043,.039,c,true)
  f.box(u,bottom-.075,.122,b+.393,.113,.301,pale)
  if(shutters)for(const s of pair){
    const a=u+s*b*.71
    piece(f,a,y,.13,b*.389,h+.075,.1,c)
    for(let i=0;i<16;i++)piece(f,a,bottom+(i+.5)*h/16,.184,b*.318,.033,.04,0x242924,true)
  }
}
function gallery(f,piece,u,y,b,h,c,n=4,morels=false){
  const d=.785,apron=.677,lintel=.32
  const at=(x,yy,z,width,height,dp,col,fine=false)=>piece(f,u+x,y+yy,z,width,height,dp,col,fine)
  const frame=0x312d28
  for(let i=0;i<3;i++){
    const x=u+(i-1)*b*.401
    f.box(x,y-.196,.298,.189,.352,.563,stone,0,-.332)
    f.box(x,y-.103,.375,.225,.183,.703,pale)
  }
  f.box(u,y-.042,d/2,b+.071,.122,d+.063,stone)
  at(0,h/2,d/2,b,h,d,c)
  for(const k of [0,.095,apron-.016,apron+.075,h-lintel,h-.098,h]){
    const t=(k===0||k===h)?.143:.073
    at(0,k,(d+t)/2,b+2*t,.074,d+t,c)
    at(0,k-.043,(d+t)/2,b+2*t-.017,.018,d+t-.013,frame,true)
  }
  for(let i=0;i<n;i++){
    const x=((i+.5)/n-.5)*b,a=b/n-.079,up=apron+.121,len=h-up-lintel-.043
    at(x,apron*.5,d+.016,a,apron-.203,.058,frame)
    at(x,apron*.5,d+.058,a-.067,apron-.271,.052,c)
    at(x,up+len*.5,d+.027,a,len,.057,frame)
    // The exposed pane of the projecting window is mapped from
    // Angie Balzan's frontal fragment, leaving out the street lamp.
    const pane=morels?['ot-night',1650,1650,i%2?[105,202,156,269,148,381,99,339]:[46,124,99,193,91,338,39,303]]:
      ['mt-corner',960,1440,i%3===1?[589,450,626,456,626,501,589,496]:[481,445,509,448,508,512,480,507]]
    surface(f,pane,u+x,y+up+.02,d+.059,a-.051,len-.044)
    at(x,up+len*.506,d+.067,a,.052,.04,c,true)
    at(x,h-lintel*.52,d+.031,a,.144,.033,morels?0x625449:0x40403b,true)
  }
  for(const s of pair){
    const x=s*(b/2+.016)
    at(x,apron*.5,d*.53,.047,.464,.565,frame);at(x+s*.021,apron*.5,d*.53,.036,.381,.485,c)
    at(x,(h+apron-lintel)/2,d*.53,.043,h-lintel-apron-.17,.619,0x45494b)
    for(const j of [.2,.53,.86])at(x+s*.028,(h+apron-lintel)/2,d*j,.029,h-apron-lintel-.1,.04,c,true)
    at(x+s*.028,(h+apron-lintel)/2,d*.53,.035,.053,.62,c,true)
  }
}

export function theatreWestCorner(w,f,bays,piece){
  const sign=painted(w),entry=theatreWestDoors(0,f.L)[0]
  const {u,b,y,d,floor}=room(f,entry,pink,oak,umber)
  // A low scan at the very corner picked up the stone balcony. Continue
  // the wall above it up to the first roof on the adjoining street.
  const top=6.76,base=bays.at(-1).roof
  if(top>base)f.box(f.L-2,(top+base)/2,-1.921,4,top-base,3.865,stone)
  jamb(f,u,y,b,2.76,pale,.165,.109)
  for(const [k,offset] of [[.21,.057],[.1,.084],[.049,.103]]){
    const t=b+k
    f.box(u,y+2.734+k*.39,offset,t+.16,.065,offset*1.96,teak)
    for(const s of pair)f.box(u+s*t/2,y+1.414,offset,.06,2.679,offset*1.95,k<.1?oak:teak)
  }
  // Three leaves, the middle one slid free of the street. Only the two
  // outer panes reflect the arcade, leaving the tap list clear at centre.
  for(const s of pair){
    const x=u+s*.827
    f.box(x,y+.511,.026,.793,.784,.083,oak)
    f.box(x,y+.499,.076,.658,.574,.056,teak)
    for(const j of pair)f.box(x+j*.372,y+1.4,.031,.067,2.56,.086,oak)
    for(const h of [.939,2.64])f.box(x,y+h,.033,.792,.081,.089,teak)
    glass(w,f,x,y+.95,.045,.732,1.654)
    sign(f,'badge',x,y+1.519,.067,.257,.257,0,true)
    lamp(f,u+s*1.474,y+2.97)
  }
  f.box(u,y+2.675,.028,b,.099,.131,oak)
  f.box(u-.127,floor+.451,-1.89,1.926,.914,.456,teak)
  f.box(u-.127,floor+.94,-1.89,2.01,.086,.539,black)
  sign(f,'tap',u-.411,y+.753,-1.655,1.314,.547)
  sign(f,'poster',u+.543,y+.653,-1.655,.551,.788)
  for(let i=0;i<3;i++){
    f.box(u-.129,y+1.229+i*.422,-d+.217,2.064,.058,.278,teak)
    bottles(f,u-.102,y+1.263+i*.422,-d+.26,1.963,13,3+i)
  }
  for(let i=-2;i<=2;i++){
    f.column(u-.411+i*.219,y+1.25,-1.927,.026,.035,.416,brass)
    f.box(u-.411+i*.219,y+1.388,-1.854,.039,.037,.162,brass)
  }
  f.box(u+.982,y+1.123,-2.107,.17,1.93,.487,blue)
  for(const x of [-.591,.3,.771])pendant(f,u+x,y+2.301,-.952)
  plaque(f,sign,'vertical',u+1.718,y+1.346,.163,.435,2.378,oak)
  plaque(f,sign,'67',u-1.659,y+1.318,.138,.161,.112)
  for(let i=0;i<3;i++)sign(f,['badge','rose','brew'][i],u-1.637,y+2.345-i*.349,.181,.326,.326,0,true)
  plant(f,u+1.409,y,.261,.125,0x30476b)
  plant(f,u-1.619,y,.271,.159,0x314468)
  sash(f,piece,u,y+3.33,2.294,2.17,0xd1c9b9)
  balcony(f,u,y+3.39,2.75,iron,true)
  gallery(f,piece,u,y+6.21,2.614,2.68,0x30433d)
  sash(f,piece,u,y+9.533,1.287,1.804,laurel,true)
  f.box(u,top-.165,.139,3.977,.193,.362,pale)
}
function barSide(w,f,sign,r){
  const {u,y,b,d}=room(f,r,umber,oak)
  f.box(u,y+.444,.014,b,.772,.061,0x292928)
  for(let i=0;i<9;i++)f.box(u,y+.227+i*.063,.057,b-.056,.029,.046,0x524337)
  for(const x of [-.5,0,.5])f.box(u+x*b,y+1.597,.084,.059,1.803,.116,black)
  for(const h of [.801,2.432])f.box(u,y+h,.091,b+.09,.083,.138,black)
  f.box(u,y+1.013,-.253,b,.198,.304,teak)
  bottles(f,u,y+1.112,-.296,b-.145,11,2)
  sign(f,'poster',u+.418,y+1.664,-d+.095,.727,1.178)
  pendant(f,u-.32,y+2.032,-.24)
  glass(w,f,u,y+.812,.066,b,1.61)
  jamb(f,u,y,b+.121,2.491,pale,.158,.112)
  blade(f,sign,'rose',.524,y+3.078,.602,.601,iron,true)
  plaque(f,sign,'board',.653,y+1.802,.124,.603,.48,oak)
  for(const s of pair){
    f.column(.652+s*.182,y+1.166,.175,.117,.107,.38,0x92918a,10)
    f.column(.652+s*.182,y+1.386,.191,.153,.128,.068,oak,10)
  }
  const y2=f.grade(4.497)
  jamb(f,4.491,y2,1.494,2.622,pale,.137,.119)
  surface(f,'enoteca',4.491,y2+.122,.067,1.489,2.453)
  f.box(4.491,y2+.373,.097,1.493,.503,.078,oak)
  for(const i of [-1,0,1])f.box(4.491+i*.737,y2+1.401,.113,.067,2.524,.091,black)
  f.box(4.491,y2+2.622,.111,1.499,.075,.112,black)
  lamp(f,3.461,y+2.72)
  sign(f,'badge',4.155,y2+1.697,.166,.373,.373,0,true)
  glass(w,f,4.491,y2+.629,.145,1.48,1.945)
  const t=table(w,f,2.281,.674,0x986630,0xd39935)
  f.column(2.281,t+.887,.674,.015,.035,.191,black);f.column(2.281,t+.988,.674,.057,.081,.046,black)
  for(const v of [1.243,3.453,5.452]){
    plant(f,v,f.grade(v),.334,.167,0x565959)
    w.block(...f.at(v,.334),.358,.358,f.yaw)
  }
}
function tavern(w,f,sign,r){
  const {u,y,b,floor}=room(f,r,plaster,oak)
  const mint=0xb0d0bf
  for(const s of pair)f.box(u+s*.993,y+1.444,.089,.231,2.926,.168,mint)
  f.box(u,y+2.817,.096,2.22,.199,.165,mint)
  // A shallow round head over the black double gate and diagonal muntins.
  f.box(u,y+2.526,.033,b+.075,.574,.079,mint)
  fan(f,u,y+2.268,b,.473,.172,0x474139)
  for(const s of pair){
    const x=u+s*.442
    f.box(x,y+1.184,-.227,.873,2.137,.082,oak)
    f.box(x,y+1.462,-.173,.728,1.344,.045,0x392d26)
    gate(f,x,floor+.022,.064,.852,2.051)
  }
  f.box(u,y+1.081,.135,.086,.091,.064,brass)
  f.box(u-.756,y+1.84,.163,.147,.219,.016,0xcac4a7)
  f.box(u+.713,y+2.068,.16,.142,.102,.018,honey,-.543)
  plaque(f,sign,'lonza',u,y+3.508,.173,1.309,.652,black)
  blade(f,sign,'lonza',u+.926,y+3.976,.844,.375,laurel)
  blade(f,sign,'brew',u+1.226,y+3.235,.461,.435,black)
  plaque(f,sign,'pale',u+.943,y+3.49,.166,.341,.447,0x5e7477)
  plaque(f,sign,'brew',u-1.332,y+2.878,.174,.428,.449,black)
  plaque(f,sign,'chalk',u-1.592,y+2.042,.156,.594,.883,brass)
  plaque(f,sign,'sticker',u-1.774,y+2.777,.093,.389,.258,oak)
  plaque(f,sign,'67',u-1.144,y+1.856,.139,.151,.097,brass)
  for(let i=0;i<29;i++){
    const v=u+(i-14)*.089,c=i%2?bone:0x1d3930
    f.box(v,y+3.095,.217,.09,.063,.431,c,0,.138)
    f.box(v,y+2.992,.414,.09,.164,.033,c,0,.108)
  }
  for(const s of pair){
    f.box(u+s*1.278,y+2.867,.215,.018,.024,.521,iron,0,-.627)
    f.ball(u+s*1.328,y+3.033,.414,.036,.035,.034,brass)
  }
  lamp(f,u,y+4.079,.388)
  const v=u-1.567
  cask(f,v,f.grade(v),.397)
  const yy=table(w,f,u+1.806,.818,0xdcd6c1,0x758760)
  f.column(u+1.806,yy+.873,.818,.017,.049,.177,brass)
  f.column(u+1.806,yy+.979,.818,.075,.073,.057,bulb)
  w.block(...f.at(v,.397),.469,.462,f.yaw)
  for(let i=0;i<2;i++){
    const x=u+.718+i*.037,z=.309-i*.057,base=y+.193+i*.263
    f.box(x,base,z,.661-i*.109,.253,.357,0xa47c53)
    for(const s of [-1,0,1])f.box(x,base+s*.08,z+.188,.682-i*.109,.072,.027,s?honey:0xc09a71)
    for(const s of pair)f.box(x+s*(.278-i*.047),base,z+.207,.038,.255,.029,teak)
  }
  f.box(u+1.14,y+2.409,.214,.08,.089,.227,white,0,.283)
  f.ball(u+1.178,y+2.598,.192,.061,.066,.062,0xb52f24)
}
function hotel(w,f,sign,r){
  const {u,y,b,d,floor}=room(f,r,paper,plaster,paper)
  const c=0x4d5555
  jamb(f,u,y,b,2.583,pale,.157,.216)
  for(const s of pair)f.box(u+s*.916,y+1.342,.035,.098,2.533,.139,c)
  for(const k of [-.076,.58])f.box(u+k,y+1.33,.081,.069,2.489,.092,c)
  f.box(u+.738,y+1.331,.027,.361,2.502,.067,c)
  for(let i=0;i<4;i++)f.box(u-.156,y+.347+i*.705,.068,1.434,.035,.058,c)
  for(const x of [-.186,.03])f.column(u+x,y+1.214,.196,.017,.017,.818,brass)
  f.box(u+.72,y+1.496,.093,.178,.211,.041,white)
  f.box(u,y+2.481,.069,b,.105,.128,c)
  glass(w,f,u-.181,floor,.101,1.435,2.347)
  // Warm lobby behind the steel-framed glazing.
  f.box(u+.204,y+.564,-1.368,1.229,.939,.48,0xc5ae8a)
  f.box(u+.204,y+1.043,-1.368,1.292,.065,.506,paper)
  for(let i=0;i<16;i++)f.box(u-.352+i*.074,y+.574,-1.103,.032,.881,.029,0xac855f)
  f.box(u-.284,y+1.587,-d+.103,.802,.813,.058,brass)
  for(let j=0;j<7;j++)f.box(u-.609+.108*j,y+1.592,-d+.144,.103,.749,.026,[0xb17048,0x4c5954,0xd1ac70,0xa65434,0xccad87,0x854d3e,0x536358][j])
  for(let j=0;j<3;j++)pendant(f,u-.506+j*.397,y+2.129-j*.054,-1.19)
  blade(f,sign,'galerie',u+1.29,y+2.942,.948,.401)
  for(const s of pair){
    const x=u+s*1.207
    f.box(x,y+3.613,.102,.068,.247,.138,black)
    f.box(x,y+3.541,.167,.055,.024,.045,bulb)
    plant(f,x,f.grade(x),.29,.208,0x343e3d)
    w.block(...f.at(x,.29),.441,.441,f.yaw)
    for(let k=0;k<5;k++)f.ball(x+.118*Math.cos(k*1.9),y+.827+k*.049,.441,.041,.039,.039,0xb44839,5)
  }
  f.box(u+1.016,y+.655,.198,.163,.126,.2,0xad3d31)
}
function morels(w,f,sign,r){
  const {u,y,b,d,floor}=room(f,r,umber,oak)
  for(const [i,c] of [0x382923,0x72442a,0xad784b,0x67422f,0x9e663d].entries()){
    const a=b/2+.34-i*.074,h=3.732-i*.074,z=.078+i*.031
    for(const s of pair)f.box(u+s*a,y+h/2,z,.092,h,.114,c)
    f.box(u,y+h,z,2*a+.082,.092,.114,c)
  }
  plaque(f,sign,'morels',u,y+3.126,.156,b+.02,.479,oak)
  for(const x of [-1.089,-.465,.267,1.088])f.box(u+x,y+2.666,.063,.067,.35,.102,putty)
  f.box(u,y+2.477,.065,b,.081,.111,putty)
  for(const x of [.382,1.086])f.box(u+x,y+1.303,.059,.076,2.404,.111,putty)
  f.box(u+.737,y+.332,.084,.693,.401,.123,putty)
  glass(w,f,u+.731,y+.521,.071,.591,1.9)
  sign(f,'fruit',u+.747,y+1.746,.148,.37,.421)
  sign(f,'wine',u+.745,y+1.293,.145,.281,.372)
  // Angled inner leaf, including the reflective strip on the long stile.
  const x=u+.317
  for(const t of [-1,1])f.box(x+t*.062,y+1.315,-.353+t*.349,.059,2.371,.054,putty)
  for(const v of [.14,2.451])f.solid(x,y+v,-.353,new T.BoxGeometry(.702,.062,.061).rotateY(-1.394),putty)
  for(let i=0;i<4;i++){
    f.box(u-.042,y+.501+i*.42,-d+.158,b*.859,.048,.263,teak)
    bottles(f,u-.103,y+.533+i*.42,-d+.206,1.801,10,i*2)
  }
  f.box(u-.6,y+.597,-1.32,.843,.943,.65,teak)
  f.box(u-.6,y+1.088,-1.32,.859,.067,.68,putty)
  pendant(f,u-.527,y+2.344,-1.298)
  const z=.139,v=u+.086,cy=floor+.018
  f.box(v,cy-.116,z,.649,.234,.592,stone)
  cask(f,v,cy,z)
  for(let i=0;i<20;i++){
    const angle=i*2.4,rad=.191*Math.sqrt(i/20)
    f.ball(v+rad*Math.cos(angle),cy+.987-.45*rad,z+rad*Math.sin(angle),.044,.047,.045,[0xe68c23,0xf1bd2e,0xc74f18,0xbc7323][i%4],6)
  }
  f.box(v,cy+1.039,z-.102,.024,.304,.023,oak)
  sign(f,'fruit',v,cy+1.157,z-.084,.301,.252)
  f.box(v,cy+1.157,z-.095,.308,.257,.018,white)
  w.block(...f.at(v,z),.501,.487,f.yaw)
  plant(f,u-1.374,y,.285,.147,0x976947)
  // Scroll-backed chair alongside the barrel, against the fixed leaf.
  const cx=u+.896,cz=.427,h=w.ground(...f.at(cx,cz))
  for(const a of pair)for(const j of pair)f.box(cx+.141*a,h+.23,cz+.131*j,.019,.451,.021,iron,-a*.053)
  f.column(cx,h+.448,cz,.19,.19,.042,oak)
  for(const a of pair){
    f.box(cx+a*.153,h+.596,cz-.124,.018,.334,.018,iron)
    ellipse(f,cx+a*.078,h+.681,cz-.126,.074,.079,iron)
  }
  ellipse(f,cx,h+.753,cz-.126,.168,.179,iron,true,.018)
  w.block(...f.at(cx,cz),.348,.323,f.yaw)
  for(const s of pair){
    f.box(u+s*1.466,y+3.682,.196,.094,.093,.229,white,0,.369)
    f.ball(u+s*1.466,y+3.639,.306,.035,.031,.033,black)
  }
}
function hatch(w,f,sign,r){
  const {u,y,b}=room(f,r,plaster,umber)
  for(const s of pair)f.box(u+s*(b*.5+.078),y+1.223,.107,.206,2.546,.262,oak)
  f.box(u,y+2.374,.105,b+.354,.373,.249,0x62412c)
  for(let i=0;i<4;i++)f.box(u,y+2.221+.098*i,.236,b+.326,.021,.011,0x674634)
  f.box(u,y+.584,-.278,b,1.067,.571,0x4f4033)
  f.box(u,y+1.132,.032,b+.182,.101,.531,oak)
  f.box(u,y+.604,.091,b-.066,.821,.073,0xa19272)
  for(let i=0;i<16;i++)f.box(u+(i-7.5)*.138,y+.605,.137,.037,.81,.032,0x877859)
  f.box(u,y+1.297,-1.093,b,.094,.387,oak)
  bottles(f,u,y+1.344,-1.074,b*.816,11,1)
  for(let j=0;j<3;j++)for(let i=0;i<5-j;i++)f.column(u-.483+j*.426,y+1.195+i*.031,-.124,.167,.128,.028,white)
  for(const k of pair){
    lamp(f,u+k*1.273,y+2.264,.392)
    f.box(u+k*1.197,y+.47,.252,.299,.064,.291,teak)
    for(const i of pair)f.box(u+k*1.197+i*.114,y+.217,.252,.034,.468,.248,oak)
  }
  plaque(f,sign,'fish',u+.673,y+1.722,-.069,.519,.743,teak)
  plaque(f,sign,'73',u-1.369,y+1.849,.266,.163,.109)
  pendant(f,u-.409,y+1.829,-.497)
}
function trattoria(w,f,sign,r){
  const {u,y,b,floor,d}=room(f,r,paper,wine,plaster)
  const x=u+2.996
  // The grille is folded against the white reveals, leaving the room visible
  // through an opening under the outer fanlight and a rectangular transom.
  for(const s of pair){
    const a=u+s*b*.478
    f.box(a,y+1.397,.039,.083,2.68,.098,oak)
    f.box(u+s*.913,y+1.333,-.614,.071,2.494,.106,teak)
    gate(f,u+s*.805,floor+.018,.111,.337,1.846)
    for(let i=0;i<4;i++)f.box(u+s*.941,y+1.092,-.082*i,.023,1.85,.017,iron)
  }
  f.box(u,y+2.262,-.607,b,.095,.109,oak)
  glass(w,f,u,y+2.303,-.597,b,.341)
  f.box(u,y+2.675,.035,b,.104,.12,oak)
  fan(f,u,y+2.736,b,.756,.066,0x6a6560)
  f.box(u,y+.102,.092,b,.046,.447,white)
  f.box(u+.327,y+.51,-1.811,1.193,.794,.538,oak)
  f.box(u+.327,y+.932,-1.811,1.264,.077,.586,teak)
  for(let i=0;i<3;i++)f.box(u+.051+i*.289,y+1.017,-1.843,.094,.157,.164,putty)
  // White-backed restaurant chairs, claret plaster and a hand-crank slicer.
  for(const a of [-.397,.43]){
    for(const j of pair)f.box(u+a+j*.178,y+.715,-1.41,.04,1.2,.05,bone)
    for(let i=0;i<3;i++)f.box(u+a,y+.963+.139*i,-1.41,.381,.049,.042,bone)
  }
  f.column(u-.638,y+.648,-2.135,.069,.144,.924,0xb13e36)
  f.box(u-.636,y+1.139,-2.159,.524,.075,.281,white)
  f.ball(u-.701,y+1.267,-2.168,.158,.224,.079,0xb92a25)
  ellipse(f,u-.636,y+1.268,-2.048,.155,.155,pale)
  sign(f,'zero',u+.229,y+1.76,-d+.081,1.059,.707)
  for(const a of [-.694,.51])pendant(f,u+a,y+2.18,-1.348)
  blade(f,sign,'zeroBlade',u-1.31,y+2.937,.431,1.326,oak)
  plaque(f,sign,'75',u-1.314,y+1.678,.119,.202,.274)
  plaque(f,sign,'zero',u+1.514,y+1.965,.089,.692,.488,0x873329)
  plaque(f,sign,'pasta',u+1.561,y+1.194,.097,.521,.852)
  f.column(u+1.495,y+2.793,.158,.054,.054,.201,black)
  f.column(u+1.495,y+2.69,.158,.045,.045,.014,bulb)
  // The right window is distinct from the stone door. Menus sit between
  // the inner glazing and the three horizontal rails of the street grille.
  f.box(x,y+1.758,.067,1.869,2.202,.098,teak)
  f.box(x,y+1.758,.123,1.719,2.052,.037,paper)
  for(const s of pair)sign(f,'wine',x+s*.313,y+1.496,.151,.595,.846)
  glass(w,f,x,y+.713,.171,1.694,2.061)
  gate(f,x,y+.691,.221,1.814,2.21)
  f.box(x,y+.644,.085,2.014,.091,.36,pale)
  const ty=table(w,f,44.006,.568,0xe8ddc4,bone)
  for(const s of pair){
    f.column(44.006+s*.171,ty+.815,.573,.094,.07,.029,white)
    f.box(44.006+s*.171,ty+.839,.573,.061,.018,.14,0xa33740)
  }
  f.column(44.006,ty+.892,.393,.034,.038,.189,0x5d3523)
}
function details(w,f,sign,piece,bays){
  const roof=i=>bays[i].roof,g=u=>f.grade(u)
  for(const [a,b,k] of [[0,8.349,0],[8.349,25.044,2],[25.044,50.089,6],[50.089,f.L,12]]){
    for(const [h,d,t,c] of [[-.303,.236,.132,stone],[-.175,.305,.09,pale],[-.067,.409,.117,stone]])
      f.box((a+b)/2,roof(k)+h,d/2,b-a,t,d,c)
  }
  // Different buildings retain their own course heights as the road falls.
  for(const [a,b,y] of [[.05,6.02,-2.026],[6.02,11.27,-1.343],[11.27,17.3,-.132],[17.3,24.8,-2.12],[24.8,37.1,-3.473],[37.1,45.71,-3.985],[45.71,f.L,-4.464]]){
    for(const i of [0,1])f.box((a+b)*.5,y+.127*i,.057,b-a,.061,.156+i*.096,pale)
  }
  for(const [a,b,y] of [[.2,7.98,1.068],[11.293,17.297,2.67],[17.48,24.698,1.57],[24.82,37.09,.411],[37.11,45.716,-.194],[45.808,54.15,-.549]]){
    f.box((a+b)/2,y,.041,b-a,.061,.147,pale)
  }
  for(const x of [2.04,4.579]){
    sash(f,piece,x,-1.928,1.819,2.411,putty)
    balcony(f,x,-1.907,2.271,0x4b4138,true)
    sash(f,piece,x,4.411,1.136,1.617,laurel,true)
  }
  gallery(f,piece,2.989,1.255,4.723,2.726,0x35463a,6)
  sash(f,piece,6.728,-1.381,1.027,2.03,0x303f32)
  sash(f,piece,6.726,1.565,.978,1.902,0x464842,true)
  // Narrow iron Juliet at Ta' Lonza, with a second one above the fascia.
  sash(f,piece,7.942,-2.465,1.017,1.849,oak)
  balcony(f,7.942,-2.391,1.289,iron)
  for(const side of pair){
    const x=7.942+side*.423
    for(const off of [.248,.592])ellipse(f,x,-2.391+off,.535,.155,.174,0x66605b)
    line(f,[7.942,-2.39],[7.942+side*.201,-1.952],.543,.02,0x817e73)
    line(f,[7.942+side*.201,-1.952],[7.942,-1.563],.543,.02,0x817e73)
  }
  sash(f,piece,9.574,-.931,1.011,1.832,0x838177)
  balcony(f,9.574,-.967,1.408,0x857965,true)
  gallery(f,piece,9.848,1.833,2.302,2.717,0x424f48,3)
  sash(f,piece,9.681,5.693,1.13,1.924,laurel,true)
  // La Galerie's pale stone surround and blue gallery flank the green arch.
  for(const x of [13.474,16.023]){
    sash(f,piece,x,-3.194,1.15,2.049,grey)
    balcony(f,x,-3.14,1.437,ink)
    sash(f,piece,x,3.113,1.218,2.149,grey,true)
    sash(f,piece,x,6.089,1.186,1.724,grey)
  }
  gallery(f,piece,13.589,-.281,2.379,2.742,0x485c67,3)
  sash(f,piece,16.146,-.011,1.003,2.189,grey)
  for(const [x,top,c,mode] of [[18.781,-2.106,0x4b5a55,1],[22.766,-2.106,0x37483f,0],[26.692,-2.85,0x575745,1],[31.28,-3.215,0x65412d,2],[35.217,-3.355,0x333734,0],[39.071,-3.996,ink,1],[43.866,-3.929,0x364440,0],[47.628,-4.296,0x74736a,1],[52.116,-4.53,0x604231,0]]){
    if(mode)gallery(f,piece,x,top,mode===2?3.039:2.857,2.97,c,4,mode===2)
    else sash(f,piece,x,top+.32,1.158,2.252,c,true)
    if(x===39.071||x===22.766||x===47.628)gallery(f,piece,x,top+3.516,2.77,2.847,c,4)
    else{
      sash(f,piece,x,top+3.815,1.31,2.265,c,mode!==0)
      if(mode===0)balcony(f,x,top+3.882,1.732,iron)
    }
    sash(f,piece,x,top+7.19,1.037,2.04,c,mode===0)
    if(top<-3.4)sash(f,piece,x,top+10.219,1.053,1.57,c)
  }
  for(const x of [6.011,11.317,17.207,25.047,29.209,33.082,45.726,50.182]){
    const y=g(x)
    const len=Math.min(11.55,roof(Math.min(12,Math.floor(x/4.174)))-y-.56)
    f.column(x,y+len*.5,.128,.032,.044,len,0x66594e,7)
    for(let k=0;k<5;k++)f.column(x,y+.39+2.246*k,.128,.052,.053,.067,0x463d34,7)
  }
  // The 2020 night view shows a single lamp on a transverse cable, not a
  // pavement post between the restaurant service windows and the theatre.
  const u=34.753,y=g(u)+4.661
  for(const s of pair)f.box(u,y+.095,2.124+s*1.006,.014,.014,2.094,iron,0,-s*.103)
  f.column(u,y-.084,2.124,.022,.019,.168,black)
  f.column(u,y-.162,2.124,.055,.226,.097,iron)
  f.ball(u,y-.262,2.124,.145,.133,.145,bulb)
  for(const x of [28.919,32.932,33.877,37.062,39.023,41.339,46.445,49.322]){
    const pt=f.at(x,.552),a=w.ground(...pt)
    f.column(x,a+.385,.552,.034,.046,.808,0x93948c)
    f.ball(x,a+.79,.552,.046,.053,.046,0xb4afa3,6)
    f.column(x,a+.716,.552,.047,.047,.039,iron)
    w.block(...pt,.094,.094,f.yaw)
  }
}
export function theatreWest(w,f,bays,piece){
  const sign=painted(w),cuts=theatreWestDoors(1,f.L)
  barSide(w,f,sign,cuts[0])
  panelDoor(f,6.784,f.grade(6.784),1.624,2.85,0x14382c,true,'66',sign)
  tavern(w,f,sign,cuts[1])
  hotel(w,f,sign,cuts[2])
  panelDoor(f,16.129,f.grade(16.129),1.419,2.719,grey,true,'68',sign)
  panelDoor(f,18.798,f.grade(18.798),1.615,2.883,0x384a43)
  for(const [x,b,c] of [[22.749,1.84,laurel],[26.724,1.846,oak],[47.683,2.108,ink],[52.102,1.773,teak]]){
    const y=f.grade(x)
    panelDoor(f,x,y,b,2.622,c)
    for(const s of pair)f.box(x+s*(b/2+.273),y+1.423,.171,.134,2.828,.264,stone)
    f.box(x,y+3.648,.156,b+.924,.17,.343,pale)
  }
  morels(w,f,sign,cuts[3]);hatch(w,f,sign,cuts[4])
  panelDoor(f,37.994,f.grade(37.994),1.057,2.486,0x2f424c,true,'74',sign)
  trattoria(w,f,sign,cuts[5])
  // The publicly accessible defibrillator is pinned to this stretch in OSM.
  const a=49.284,h=f.grade(a)+1.491
  f.box(a,h,.167,.409,.444,.292,0x4f8354)
  f.box(a,h,.324,.337,.349,.026,0xd6d8be)
  plaque(f,sign,'AED',a,h+.068,.35,.23,.137,laurel)
  f.box(a,h-.08,.35,.157,.039,.03,laurel);f.box(a,h-.08,.35,.039,.131,.029,laurel)
  details(w,f,sign,piece,bays)
}
