import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'

// 261427493, edge 1. U is measured from Republic Street towards Strait.
// The recess is visual only. city.js keeps the mapped perimeter for collision.
export const barristerDoors=[[41.50,1.342,3.225,2.83]]
export const barristerHeights=[[0,9.04,13.25],[9.04,17.21,9.11],[17.21,27.11,2.62],
  [27.11,37.02,5.1],[37.02,Infinity,6.7]]

const cream='light',honey='stone',old='dark',chalk=0xe7dcc3,ivory=0xf2e9d6
const ink=0x17171b,steel=0x433e35,blue=0x182033,navy=0x101621,edge=0x303547,
  gold=0xbe9955,copper=0x8d5232,olive=0x757249,leaf=0x29443d
const sides=[-1,1],pi=Math.PI
const sign=p=>['br-street',p.map((v,i)=>960*v/(i%2?333:500))]
const join=p=>['br-gates',p.map((v,i)=>960*v/(i%2?669:500))]
const tablet=sign([135,108,363,108,365,210,135,212])
const bare=sign([90,6,365,3,361,101,90,102])
const lightPane=join([197,178,257,224,257,266,197,225])
const panels=join([193,229,262,274,261,316,192,278])
const windowSide=join([170,188,188,178,188,222,169,227])
const gate=join([62,343,124,364,112,604,42,610])
const greenDoor=join([179,409,211,425,211,568,171,571])

function fillet(f,x,y,d,b,h,r,m){
  for(const s of sides){
    f.box(x+s*b*.5,y,d,r,h+r,r,m)
    f.box(x,y+s*h*.5,d,b,r,r,m)
  }
}
function conduit(f,pts,r,m,steps=pts.length*2){
  f.solid(0,0,0,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),steps,r,5),m)
}
function cornice(f,x,y,b,d,m=honey){
  for(const [v,e,t,k] of [[-.108,.54,.072,old],[-.046,.69,.069,m],[.009,.91,.052,m],[.061,1,.064,cream]])
    f.box(x,y+v,d*e/2,b,t,d*e,k)
}
function scroll(f,x,y,d,m){
  const p=new T.Shape()
  p.moveTo(0,0);p.lineTo(d,0);p.lineTo(d,-.177)
  p.bezierCurveTo(d,-.47,d*.57,-.39,d*.45,-.46)
  p.lineTo(.06,-.46);p.lineTo(.02,-.14);p.closePath()
  f.solid(x+.127,y,0,new T.ExtrudeGeometry(p,{curveSegments:5,depth:.254,bevelEnabled:false}).rotateY(-pi/2),m)
  f.box(x,y-.012,d/2,.284,.062,d+.024,m)
}
function downpipe(f,x,a,b,d,c){
  f.column(x,(a+b)/2,d,.059,.064,b-a,c)
  for(let y=a+.45;y<b;y+=2.08){
    f.column(x,y,d,.078,.071,.078,c)
    f.box(x,y-.052,d/2,.183,.037,d,steel)
    f.column(x,y-.063,d,.07,.074,.017,steel)
  }
}

// Lettering and fine vent patterns have transparent cut-outs. The masonry,
// grille cages, thresholds and door leaves remain solid geometry.
function transfer(f,x,y,d,b,h,draw,side=0,bg=null,W=512,H=512){
  const a=document.createElement('canvas')
  a.width=W;a.height=H
  const c=a.getContext('2d')
  if(bg){c.fillStyle=bg;c.fillRect(0,0,W,H)}
  draw(c,W,H)
  const map=new T.CanvasTexture(a)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const mat=new T.MeshStandardMaterial({map,alphaTest:.265,roughness:.55,side:T.DoubleSide})
  mat.name='San Kristofru · painted details'
  f.solid(x,y,d,new T.PlaneGeometry(b,h).rotateY(side*pi/2),mat)
}
function diamond(c,x,y,size){
  c.save();c.translate(x,y);c.scale(size/100,size/100)
  c.strokeStyle='#e1bb6e';c.lineWidth=2
  c.beginPath();c.moveTo(0,-48);c.lineTo(48,0);c.lineTo(0,48);c.lineTo(-48,0);c.closePath()
  for(const p of [-26,26]){c.moveTo(p,-38);c.lineTo(p,38)}
  c.moveTo(-11,16);c.lineTo(-11,-16);c.lineTo(5,-16)
  c.quadraticCurveTo(23,-9,6,0);c.lineTo(-11,0);c.lineTo(7,0)
  c.quadraticCurveTo(25,9,8,16);c.closePath();c.stroke();c.restore()
}
function plates(f,x,y){
  for(const s of sides){
    const u=x+s*1.247,Y=y+1.684
    f.box(u,Y,.035,.627,.752,.072,cream)
    f.box(u,Y,.083,.596,.72,.042,navy)
    transfer(f,u,Y,.106,.593,.718,(c,W)=>{
      diamond(c,W/2,66,74)
      c.fillStyle='#e5c584';c.textAlign='center'
      if(s<0){
        c.font='24px Georgia';c.fillText('T H E',W/2,268)
        c.font='bold 64px Georgia';c.fillText('BARRISTER',W/2,344,480)
        c.font='23px Georgia';c.fillText('H O T E L',W/2,411)
      }else{
        c.textAlign='left';c.font='24px Georgia'
        c.fillText('57, St. Christopher Street',51,231)
        c.fillText('Valletta, Malta',51,268)
        c.font='italic 22px Georgia';c.fillText('The Barrister Hotel',51,367)
        c.font='20px Georgia';c.fillText('thebarristerhotel.com',51,475)
      }
    },0,'#15142b',512,624)
    for(const a of sides)for(const t of sides)f.ball(u+a*.269,Y+t*.333,.11,.009,.009,.006,gold,5)
  }
  const u=x+1.221
  for(const t of [2.742,3.12])f.box(u,y+t,.115,.052,.049,.23,ink)
  f.box(u,y+2.943,.263,.116,.826,.365,blue)
  for(const s of sides)transfer(f,u+s*.059,y+2.943,.263,.319,.777,(c,W)=>{
    c.font='52px Georgia';c.textAlign='center';c.fillStyle='#9e834c'
    for(let i=0;i<5;i++)c.fillText('HOTEL'[i],W/2,93+i*110)
  },s,'#fff6e3',256,624)
}
// Herringbone grille over the open navy leaves. Shared knots at each waist.
function fan(f,x,y){
  f.box(x,y+2.62,-.077,1.34,.446,.1,navy)
  f.box(x,y+2.377,.007,1.341,.088,.166,blue)
  for(let j=-5;j<=5;j++){
    const list=[]
    for(let t=0;t<=16;t++)list.push([x+j*.118+.058*Math.sin(t*pi/4),y+2.423+t*.025,.005])
    conduit(f,list,.0068,chalk,20)
    for(const p of [2,6,10,14])f.ball(...list[p],.011,.011,.008,gold,4)
  }
  // Opposite-handed loops complete the lace between adjacent wires.
  for(let j=-5;j<=5;j++)conduit(f,Array.from({length:17},(_,t)=>[
    x+j*.118-.058*Math.sin(t*pi/4),y+2.423+t*.025,.005]),.0068,chalk,20)
}
function architrave(f,x,y){
  for(const s of sides){
    f.box(x+s*.792,y+1.54,.088,.244,3.087,.188,cream)
    for(const [dx,d,b,m] of [[.7,.126,.068,ivory],[.739,.151,.039,cream],[.862,.163,.054,cream],[.895,.112,.049,ivory]]){
      f.box(x+s*dx,y+1.681,d,b,2.414,d+.017,m)
      f.box(x,y+2.822+dx-.67,d,dx*2,b,d+.017,m)
    }
    f.box(x+s*.789,y+.182,.14,.259,.602,.295,honey)
    f.box(x+s*.793,y+.457,.138,.271,.058,.314,cream)
  }
  // Cinched hood above the square stone lintel.
  const p=new T.Shape()
  p.moveTo(-.91,0);p.lineTo(.91,0);p.lineTo(.91,.048)
  p.quadraticCurveTo(.708,.154,.733,.341);p.lineTo(-.733,.341)
  p.quadraticCurveTo(-.708,.154,-.91,.048);p.closePath()
  f.solid(x,y+3.063,.004,new T.ExtrudeGeometry(p,{depth:.204,bevelEnabled:false,curveSegments:6}),cream)
  f.box(x,y+3.046,.133,1.813,.079,.283,cream)
  f.box(x,y+3.024,.154,.727,.049,.294,ivory)
  cornice(f,x,y+3.515,1.641,.293,cream)
  f.box(x,y+3.321,.109,1.46,.154,.212,cream)
  for(const r of [.121,.082,.057])f.solid(x-1.036,y+4.065,.052,new T.TorusGeometry(r,.016,5,12),honey)
}
function lobby(w,f,x,y){
  const {box}=f
  box(x,y+.03,-1.48,1.343,.115,3.437,cream)
  box(x,y+.093,-.386,.613,.014,.618,0x57524e)
  box(x,y+.091,-1.623,1.054,.012,1.321,0x622922)
  for(let i=0;i<3;i++)for(const s of sides){
    box(x+s*(.477-i*.03),y+.098,-1.623,.012,.006,1.228-i*.06,i===1?gold:0xbf7256)
    box(x,y+.098,-1.623+s*(.614-i*.03),.96-i*.06,.006,.012,i===1?gold:0xbf7256)
  }
  for(let j=-1;j<=1;j++)box(x,y+.103,-1.622+j*.313,.219,.006,.219,0xb8844d,0,.0)
  box(x,y+1.429,-3.17,1.338,2.732,.08,0x73604e)
  box(x,y+2.37,-1.58,1.339,.103,3.196,0xd3cab9)
  for(const s of sides){
    box(x+s*.655,y+1.178,-1.814,.031,2.243,2.739,0xc6bbae)
    box(x+s*.609,y+1.227,-.304,.095,2.295,.616,blue)
    for(const [cy,h] of [[.401,.417],[1.467,1.482]]){
      box(x+s*.555,y+cy,-.309,.026,h,.478,navy)
      for(const t of sides){
        box(x+s*.54,y+cy,-.312+t*.217,.028,h,.036,edge)
        box(x+s*.54,y+cy+h*t/2,-.307,.028,.036,.46,edge)
      }
    }
    box(x+s*.528,y+1.236,-.125,.092,.019,.019,steel)
    f.ball(x+s*.486,y+1.236,-.125,.022,.045,.045,gold)
    box(x+s*.507,y+1.21,-.71,.112,2.294,.079,chalk)
    f.column(x+s*.393,y+2.294,-1.138,.055,.051,.031,0xffe7b4)
  }
  box(x-.535,y+.91,-.283,.02,.099,.186,gold)
  box(x-.522,y+.91,-.283,.008,.054,.118,ink)
  box(x,y+.169,-.714,.99,.172,.075,chalk)
  box(x,y+2.257,-.714,1.244,.151,.083,chalk)
  f.ball(x,y+2.284,-.325,.038,.036,.041,ink)
  glass(w,f,x,y+.244,-.69,.916,1.941)
  transfer(f,x,y+1.512,-.675,.472,.472,c=>diamond(c,256,256,494))
  box(x+.411,y+1.079,-.658,.132,.018,.029,gold)
  f.ball(x+.445,y+1.079,-.654,.033,.03,.029,gold)
  box(x+.34,y+1.231,-.667,.118,.157,.015,chalk)
  for(let i=0;i<5;i++)box(x+.34,y+1.27-.018*i,-.655,.067,.004,.011,steel)
  // The front desk, a short stair behind it and a potted palm can be
  // glimpsed through the glass. The cut stops inside the existing shell.
  for(let j=0;j<6;j++){
    box(x+.522-j*.14,y+1.41+j*.148,-2.995,.215,.079,.336,0x403429)
    box(x+.544-j*.14,y+1.842+j*.081,-2.904,.019,.81-j*.135,.019,ink)
  }
  box(x-.211,y+.858,-2.753,.874,.082,.411,'wood')
  for(const t of sides)box(x-.211+t*.329,y+.489,-2.62,.041,.772,.041,ink)
  box(x-.356,y+1.028,-2.857,.346,.247,.068,ink)
  f.column(x+.377,y+.292,-2.573,.168,.114,.4,0x393432)
  for(let j=0;j<13;j++)box(x+.38+.105*Math.sin(j),y+.899,-2.574+.127*Math.cos(j),.048,.956+(j%4)*.072,.046,0x2c4030,-.42*Math.sin(j),.282*Math.cos(j))
}
function shrub(w,f,x,right){
  const y=f.grade(x)-.044,d=.317
  f.box(x,y+.195,d,.914,.479,.508,0x252328)
  f.box(x,y+.422,d,.929,.057,.522,0x16171a)
  f.box(x,y+.449,d,.863,.018,.47,0x3c2c21)
  w.block(...f.at(x,d),.93,.534,f.yaw)
  let seed=right?8753:36531
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const colors=right?[0x54642a,0x879339,0x466021,0x738736,0x9b9b4a]:[0x374525,0x304e29,0x254324,0x5d712f,0x576c37]
  const layers=colors.map(()=>[[],[]])
  for(let j=0;j<10;j++){
    const u=.769*(random()-.5),z=.25*(random()-.5),h=.906+.584*random(),v=u*.56+.247*(random()-.5)
    f.box(x+(u+v)/2,y+(h+.38)/2,d+z,.023,h-.33,.027,0x51432d,Math.atan2(u-v,h-.4))
    for(let k=0;k<67;k++){
      const theta=2*pi*random(),rad=.283*Math.sqrt(random()),a=random()*pi,T=random()*pi*2
      const cx=v+rad*Math.sin(theta),cz=z+rad*.8*Math.cos(theta)
      const cy=h-.384*random()+.112*Math.sin(a)-.1*Math.abs(v)
      const [pos,ix]=layers[Math.floor(random()*colors.length)],i=pos.length/3
      const b=.019+.018*random(),l=.048+.047*random()
      const dx=Math.sin(T)*.76*l,dz=Math.cos(T)*.76*l
      pos.push(cx-dx,cy-.51*l,cz-dz,cx+b*Math.cos(T),cy,cz-b*Math.sin(T),
        cx+dx,cy+l,cz+dz,cx-b*Math.cos(T),cy+.29*l,cz+b*Math.sin(T))
      ix.push(i,i+1,i+2,i,i+2,i+3)
    }
  }
  layers.forEach(([pos,ix],i)=>{
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setIndex(ix);f.solid(x,y,d,g,colors[i])
  })
}
function threshold(w,f){
  const x=barristerDoors[0][0],y=f.grade(x)
  architrave(f,x,y);fan(f,x,y);lobby(w,f,x,y);plates(f,x,y)
  // The two rubber mats sit on different levels of the descending pavement.
  const slope=Math.atan2(f.grade(x+.8)-f.grade(x-.8),1.6)
  f.box(x,y-.019,.382,1.733,.047,.278,0x2a2929,slope,.073)
  for(let i=-22;i<=22;i++)f.box(x+i*.036,y+.007+i*.036*Math.sin(slope),.382,.013,.007,.247,0x49433e,slope,.073)
  for(const t of sides)shrub(w,f,x+t*1.341,t>0)
}
function reveal(f,x,y,b,h,d=.045,m=cream){
  f.box(x,y+h/2,d,b,h,.049,0x201f21)
  for(const s of sides){
    f.box(x+s*(b/2+.063),y+h/2,d+.034,.139,h+.218,.198,m)
    f.box(x+s*(b/2+.014),y+h/2,d+.111,.043,h+.102,.074,m)
  }
  f.box(x,y+h+.063,d+.049,b+.286,.131,.201,m)
  f.box(x,y+h+.007,d+.112,b+.128,.047,.097,m)
  f.box(x,y-.039,d+.062,b+.332,.125,.263,m)
  f.box(x,y-.009,d+.173,b+.356,.044,.097,m)
}
function grilled(f,x,y,b,h){
  reveal(f,x,y,b,h,.037)
  f.box(x,y+h/2,.069,b-.045,h-.026,.029,0x232327)
  f.box(x,y+h/2,.094,.042,h,.041,0xc6bfb2)
  for(const j of [-1,0,1])f.box(x,y+h/2+h*j/4,.104,b,.027,.026,0xa79d89)
  for(const v of sides)f.box(x+v*(b/2+.029),y-.158,.12,.182,.166,.219,cream)
  for(let i=-4;i<=4;i++){
    const u=x+b*i/8.47
    conduit(f,[[u,y,.122],[u,y+.056,.243],[u,y+.219,.264],[u,y+h-.172,.264],
      [u,y+h-.055,.243],[u,y+h-.01,.12]],.0125,ivory,12)
  }
  for(let i=0;i<=12;i++)f.box(x,y+.084+(h-.168)*i/12,.254,b+.053,.017,.019,chalk)
}
function shutter(f,x,y,b,h,c,d=.049){
  reveal(f,x,y,b,h,d,honey)
  for(const s of sides){
    const u=x+s*b/4
    f.box(u,y+h/2,d+.034,b/2-.035,h-.042,.087,c)
    fillet(f,u,y+h/2,d+.093,b/2-.089,h-.103,.038,c)
    for(let i=0;i<18;i++)
      f.box(u,y+.101+i*(h-.183)/17,d+.096,b/2-.124,(h-.128)/21,.041,c,0,-.354)
    f.box(u,y+.52*h,d+.124,b/2-.046,.079,.026,c)
  }
}
function french(w,f,x,y,h=2.105,b=1.186){
  reveal(f,x,y,b,h)
  f.box(x,y+h/2,.076,b-.052,h-.047,.018,0x584f49)
  for(const s of sides){
    const u=x+s*b*.242
    f.box(u,y+h*.407,.092,b*.45,h*.759,.011,s<0?0x9a9184:0x776f68)
    for(let j=0;j<5;j++)f.box(u+(j-2)*b*.087,y+h*.406,.103,.036,h*.744,.018,j%2?0x786f67:0xada291)
  }
  f.box(x,y+h/2,.128,.074,h,.056,navy)
  f.box(x,y+h*.774,.129,b,.042,.054,blue)
  fillet(f,x,y+h/2,.13,b-.059,h-.056,.055,blue)
  for(let i=0;i<3;i++)f.box(x,y+.183+i*.166,.174,b+.054,.024,.023,0x8f774f)
  glass(w,f,x,y+.029,.144,b-.084,h-.064)
}
function gallery(w,f,x,y,b,h,d,c,hotel=false){
  for(const j of [-1,0,1])scroll(f,x+j*(b*.5-.221),y-.121,d-.065,hotel?cream:honey)
  f.box(x,y-.057,d/2,b+.068,.153,d+.074,hotel?cream:honey)
  f.box(x,y+.032,d/2,b+.144,.064,d+.119,old)
  f.box(x,y+h/2+.027,d*.5,b,h-.032,d,c)
  const sill=y+h*.338,rail=y+h*.763,head=y+h-.097
  const panel=y+(sill-y)/2+.034
  for(const t of sides){
    const u=x+t*b/2
    for(const [a,z] of [[sill,rail],[rail,head]]){
      f.box(u,(a+z)/2,d*.524,.031,z-a-.071,d-.146,hotel?0x434249:0x614f32)
      f.map(...windowSide,u+t*.018,a+.051,d*.526,d-.173,z-a-.102,{side:t,gain:hotel?[.71,.79,.93]:1.047})
    }
    for(const dz of [.124,d-.044])f.box(u,(sill+head)/2,dz,.064,head-sill,.057,c)
    for(const a of [y+.122,sill,rail,head])f.box(u,a,d*.5,.079,.068,d,c)
    for(const e of sides){
      f.box(u,panel,d/2+e*(d-.296)/2,.048,sill-y-.344,.039,c)
      f.box(u,panel+e*(sill-y-.344)/2,d/2,.048,.04,d-.302,c)
    }
  }
  const b0=b-.126
  f.box(x,(head+sill)/2,d+.02,b0,head-sill,.044,hotel?0x515458:0x584639)
  if(hotel){
    for(let j=0;j<4;j++){
      const u=x+((j+.5)/4-.5)*b0
      f.box(u,(rail+sill)/2,d+.044,b0/4-.103,rail-sill-.082,.012,j===2?0x766e66:0x524d4c)
      f.map(...lightPane,u,rail+.026,d+.046,b0/4-.045,head-rail-.078,{gain:[.31,.344,.408]})
    }
  }else{
    f.map(...lightPane,x,sill+.04,d+.048,b0,head-sill-.046,{gain:[.83,.864,.815],sx:7})
    f.map(...panels,x,y+.078,d+.012,b0,sill-y-.124,{gain:c===olive?[.724,.791,.498]:[.372,.48,.435]})
  }
  glass(w,f,x,sill+.051,d+.051,b0,head-sill-.081)
  for(let i=0;i<=4;i++)f.box(x+(i/4-.5)*b0,(head+sill)/2,d+.056,i===2?.085:.066,head-sill,.07,c)
  for(const a of [y+.098,sill-.063,sill,rail,head])f.box(x,a,d+.051,b,.069,.083,c)
  for(const t of [-1,0,1]){
    const u=x+t*b*.36,z=t?b*.199:b*.444
    fillet(f,u,panel,d+.04,z,sill-y-.302,.044,hotel?edge:c)
    fillet(f,u,panel,d+.031,z-.077,sill-y-.387,.033,c)
  }
  for(const [a,width,out,thick] of [[-.104,.054,.09,.061],[-.04,.144,.143,.064],[.038,.225,.188,.071]])
    f.box(x,y+h+a,(d+out)/2,b+width,thick,d+out,c)
}
function hotel(w,f){
  const y=f.grade(41.5),bays=[41.5,44.92,48.42,51.94]
  threshold(w,f)
  // Adjacent ventilator and low mesh hatch, both visible on the front view.
  f.box(38.66,y+2.328,.048,.803,1.309,.112,navy)
  for(let i=-1;i<=1;i++){
    const u=38.66+i*.222
    f.box(u,y+2.328,.111,.186,1.153,.028,ink)
    for(let j=0;j<19;j++)f.box(u,y+1.798+j*.058,.136,.153,.023,.023,edge,0,-.31)
  }
  f.box(38.62,y+.858,.04,.837,.519,.098,ink)
  transfer(f,38.62,y+.858,.105,.831,.503,(c,W,H)=>{
    c.strokeStyle='#6a5947';c.lineWidth=2
    for(const s of sides)for(let i=-18;i<=36;i++){
      c.beginPath();c.moveTo(i*17,0);c.lineTo(i*17+s*196,H);c.stroke()
    }
  })
  for(const x of bays.slice(1))grilled(f,x,y+.935,1.047,1.724)
  for(let j=0;j<3;j++){
    const base=y+3.981+3.853*j
    for(const x of bays){
      if(x===44.92)gallery(w,f,x,base-.194,2.592,2.788,.835,navy,true)
      else french(w,f,x,base,j===2?1.931:2.163,1.156)
    }
    for(const x of [39.948,43.141,46.632,50.255]){
      f.box(x,base+1.193,.073,.155,.193,.158,cream)
      for(const t of sides)f.box(x,base+1.193+t*.093,.074,.142,.024,.147,0xd7bb87)
    }
  }
  // Empty flag support, to the downhill side of the second gallery.
  f.box(45.319,y+7.369,1.075,.053,.055,.616,steel)
  f.box(45.319,y+7.177,1.067,.047,.658,.044,steel,0,.872)
  f.box(45.319,y+7.149,.81,.058,.476,.074,steel)
  downpipe(f,53.471,f.grade(53.471)-.182,6.429,.104,0x9b8b74)
  conduit(f,[[42.69,y+3.021,.113],[43.62,y+2.986,.092],[45.791,y+2.858,.094],
    [48.127,y+2.993,.095],[50.383,y+2.927,.106],[53.43,y+2.988,.098]],.011,steel)
  cornice(f,45.542,5.011,f.L-37.02,.231,honey)
  f.box(45.542,6.365,.09,f.L-37.02,.187,.227,cream)
}
function door(f,x,b,h,d=.037,green=false){
  const y=f.grade(x)+.119
  reveal(f,x,y,b,h,d,honey)
  f.map(...(green?greenDoor:gate),x,y,d+.043,b,h,{sx:5,sy:5,gain:green?1.261:1.913})
  if(green){
    f.box(x,y+h/2,d+.071,.033,h,.054,leaf)
    for(const t of sides)for(const j of [.234,.734])
      fillet(f,x+t*b/4,y+j*h,d+.072,b/2-.123,h*.389,.026,leaf)
  }
  f.box(x,y-.13,d+.043,b+.123,.251,.256,cream)
  f.ball(x+b*.35,y+.992,d+.123,.035,.033,.042,gold)
  f.box(x-b*.213,y+1.081,d+.086,.197,.063,.032,steel)
  f.box(x-b*.213,y+1.081,d+.103,.153,.017,.012,gold)
}
function rail(f,x,y,b,d,m=chalk){
  f.box(x,y-.063,d/2,b+.109,.132,d+.035,cream)
  for(let i=0;i<=12;i++){
    const u=x+(i/12-.5)*b
    f.box(u,y+.478,d,.024,.992,.024,m)
    if(i===12)continue
    for(const high of [.122,.829]){
      f.solid(u+b/24,y+high,d,new T.TorusGeometry(Math.min(.069,b/27),.009,4,10),m)
    }
  }
  for(const s of sides){
    const u=x+s*b/2
    for(let j=1;j<=5;j++)f.box(u,y+.476,d*j/6,.022,.957,.022,m)
    f.box(u,y-.149,d*.51,.058,.071,d,steel)
    f.box(u,y-.292,d*.45,.046,.737,.042,steel,0,.991)
    for(const z of [.149,.399])f.solid(u,y-.263,z,new T.TorusGeometry(.095,.015,4,11).rotateY(pi/2),steel)
  }
  for(const h of [.042,.207,.747,.916,.986]){
    const t=h>.95?.053:.022
    f.box(x,y+h,d,b+.069,t,t,m)
    for(const s of sides)f.box(x+s*b/2,y+h,d/2,t,t,d,m)
  }
}
function garage(f,x){
  const y=f.grade(x)
  f.box(x,y+1.627,.037,2.957,3.493,.084,0x4c332c)
  for(let j=0;j<4;j++){
    const u=x+(j-1.5)*.727
    f.box(u,y+1.66,.084,.72,3.219,.064,[0x945244,0x9b5746,0x985649,0x884c40][j])
    f.box(u+.347,y+1.648,.128,.031,3.155,.028,0x683a31)
    f.box(u,y+2.978,.128,.625,.464,.031,0x884c42)
    f.box(u,y+.163,.126,.691,.195,.019,0x734635)
    for(const k of [.605,1.374,2.454])f.box(u+.354,y+k,.157,.049,.143,.044,steel)
  }
  for(const s of sides){
    f.box(x+s*1.554,y+1.621,.074,.174,3.613,.165,old)
    f.box(x+s*.109,y+1.246,.179,.021,.253,.089,steel)
    f.box(x+s*1.372,y+.693,.16,.092,.077,.067,steel)
  }
  f.box(x,y+3.416,.094,3.391,.159,.238,honey)
  f.box(x,y+3.545,.117,3.49,.097,.258,cream)
  f.box(x,y-.009,.09,2.898,.331,.235,old)
  transfer(f,x,y+1.898,.159,2.573,1.593,(c,W)=>{
    c.textAlign='center';c.fillStyle='#d2b29e'
    c.font='bold 54px Georgia';c.fillText('GARAGE',W/2,102)
    c.font='bold 64px Georgia';c.fillText('KEEP CLEAR',W/2,204)
    c.strokeStyle='#d2b29e';c.lineWidth=10
    for(const x of [142,W-142]){
      c.beginPath();c.arc(x,376,79,0,2*pi);c.stroke()
      c.beginPath();c.moveTo(x-52,321);c.lineTo(x+52,431);c.stroke()
    }
  },0,null,832,512)
}
function wornWall(f){
  const x=11.622,y=f.grade(x)
  f.box(13.125,y+7.873,.037,8.117,16.702,.08,old)
  for(let i=0;i<3;i++)f.map(...bare,10.432+2.678*i,y+.45+(i%2)*.246,.083,2.669,.82,{mirror:!!i,gain:1.031})
  // Raised criss-cross grille beside the round sign's unpainted reverse.
  const u=10.34
  reveal(f,u,y+1.667,.608,1.716,.099,cream)
  for(const s of sides){
    for(let i=-2;i<=8;i++){
      const delta=i*.193
      const t=Math.max(0,-delta/.93),r=Math.min(.537,(1.66-delta)/.93)
      if(r-t<.031)continue
      const mid=(r+t)/2
      f.box(u+s*(mid-.2685),y+1.698+delta+mid*.93,.199,s===1?.025:.024,(r-t)*1.367,.023,ivory,-s*.821)
    }
  }
  f.box(12.249,y+.713,.106,.658,1.513,.089,0x7b735b)
  fillet(f,12.249,y+.72,.159,.684,1.497,.044,0x514d40)
  f.ball(12.041,y+.742,.187,.019,.038,.021,steel)
  f.box(12.305,y+2.82,.279,.064,.054,.471,steel)
  f.solid(12.305,y+2.82,.469,new T.CylinderGeometry(.315,.315,.039,26).rotateZ(pi/2),0x6b7172)
  for(const s of sides)f.box(12.305+s*.029,y+2.82,.468,.022,.024,.56,0xa69e8b)
  door(f,15.418,1.231,2.654,.108)
  const g=f.grade(15.418)
  reveal(f,15.418,g+3.161,1.018,2.435,.111,honey)
  for(let j=-4;j<=4;j++){
    f.box(15.418+j*.112,g+3.671,.289,.032,1.034,.033,0xd4bea3)
    f.box(15.418+j*.112,g+4.835,.251,.024,1.351,.031,0x523322)
  }
  for(const k of [3.196,4.18,4.247,5.425])f.box(15.418,g+k,.27,1.074,.04,.079,k<4.2?chalk:steel)
  for(const v of [6.611,10.178])for(const u of [10.875,15.287])shutter(f,u,y+v,1.107,2.171,0x58534a,.104)
  conduit(f,[[13.264,g+3.22,.121],[14.083,g+2.983,.198],[14.729,g+2.862,.223],[15.973,g+3.171,.19]],.022,steel)
  downpipe(f,17.145,f.grade(17.145)-.12,8.939,.16,0xb1ab9d)
}
function middle(w,f){
  wornWall(f)
  const y=f.grade(22.036)
  door(f,19.539,1.646,2.674)
  french(w,f,19.539,y+3.657,2.298,1.312)
  rail(f,19.539,y+3.597,2.082,.784,0xc3b49b)
  downpipe(f,21.736,f.grade(21.736)-.127,2.462,.148,copper)
  garage(f,24.224)
  shutter(f,24.224,y+4.142,1.477,2.075,0x533f30)
  cornice(f,24.224,y+6.491,1.986,.364)
  for(const u of [19.593,24.224])shutter(f,u,y+7.256,.931,1.31,0xac9b7c)
  const g=f.grade(32.203)
  for(const [i,u] of [28.998,32.272,35.187].entries()){
    door(f,u,i===1?1.477:1.098,i===1?3.114:2.712,.059,i!==0)
    if(i===1){
      french(w,f,u,g+3.842,2.433)
      rail(f,u,g+3.754,2.352,.895)
      for(const s of sides)scroll(f,u+s*.92,g+3.618,.806,cream)
      gallery(w,f,u,g+7.22,2.365,2.685,.917,leaf)
    }else{
      gallery(w,f,u,g+3.83,2.493,2.794,1.008,i?leaf:olive)
      if(i)gallery(w,f,u,g+7.276,2.478,2.813,.912,leaf)
      else shutter(f,u,g+7.515,1.357,2.231,0x5f513a)
    }
    shutter(f,u,g+10.792,1.141,1.889,i?0x495349:0x706344)
    cornice(f,u,g+12.997,1.585,.263)
  }
  downpipe(f,36.788,f.grade(36.788)-.1,4.935,.128,steel)
  conduit(f,[[17.076,y+3.182,.156],[21.13,y+2.966,.178],[21.722,y+3.7,.267],
    [24.836,y+3.468,.251],[27.437,y+3.689,.213],[30.64,g+3.402,.164],
    [34.845,g+3.251,.198],[37.16,g+3.341,.17]],.015,0x403934,30)
}
// The dark limestone and the floor bands meet the last house on Republic
// Street. The approach photograph only resolves a little of these side bays.
function turn(w,f,top){
  const c=4.52,b=w.ground(671.435,-5.436)
  f.box(c,(top+f.grade(9)-.34)/2,.05,9.04,top-f.grade(9)+.34,.104,old)
  for(const y of [b+4.974,b+9.922])cornice(f,c,y,9.04,.25)
  for(const u of [1.894,5.969]){
    const y=f.grade(u)
    if(u<2)grilled(f,u,y+1.082,1.079,1.971)
    else door(f,u,1.653,3.421,.097)
    for(const k of [b+5.742,b+10.702,top-3.672]){
      if(k===b+5.742&&u>2){
        french(w,f,u,k,2.438,1.41)
        rail(f,u,k-.05,2.771,.858,steel)
      }else shutter(f,u,k,1.274,2.468,0x3c493f,.13)
      cornice(f,u,k+2.791,1.809,.368)
    }
  }
  f.box(1.26,b+4.314,.158,1.534,.713,.151,cream)
  f.map(...tablet,1.26,b+3.979,.236,1.503,.68,{gain:1.45,sx:6})
  downpipe(f,8.461,f.grade(8.461)-.18,top-.381,.174,0x655447)
}
export function barrister(w,f,top){
  const face={...f,map:sheet(w,f)}
  turn(w,face,top);middle(w,face);hotel(w,face)
  for(const [a,r,h] of barristerHeights){
    const b=Math.min(r,f.L)
    cornice(face,(a+b)/2,h-.166,b-a,.372)
    f.box((a+b)/2,h-.042,.174,b-a,.084,.406,cream)
  }
  for(const [i,u] of [35.043,37.101,39.324,43.227,45.338,47.296,49.21,51.178].entries()){
    const d=1.028,g=w.ground(...f.at(u,d)),tilt=i===6?.172:i===2?-.065:.008
    for(const [a,h,r,m] of [[.359,.784,.03,ink],[.682,.096,.0315,0xc49b30],[.777,.084,.031,ink]]){
      f.solid(u-a*Math.sin(tilt),g+a*Math.cos(tilt),d,new T.CylinderGeometry(r,r,h,8).rotateZ(tilt),m)
    }
    w.block(...f.at(u-.374*Math.sin(tilt),d),.077+Math.abs(tilt)*.56,.083,f.yaw)
  }
}
