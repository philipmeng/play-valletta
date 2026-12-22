import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {trim,consoleBracket,ironRail,shopText} from './melitaShops.js'
import {surface,glass} from './storefront.js'
import {crown} from './merchantsStone.js'

// The building crosses the seam between W5 and the first St Ursula plot.
// The common platform is drawn once in the short frame, carrying back over
// the hotel door. All actual reveals stay strictly inside their own shell.
export const melitaBagelCuts=[
  [31.45,.98,.79,2.28],[34.82,1.042,.88,2.45],[37.04,1.35,1.47,3.13]
]
export const melitaBagelShortCuts=[[1.42,1.1,2.12,2.165],[6.12,1.19,.84,2.41]]
const S=[-1,1],pi=Math.PI,deck=6.91
const stone='stone',aged='dark',pale='light',iron=0x272b2a,grey=0x4c5050,black=0x172022
const blue=0x125070,teal=0x195c75,ink=0x10324a,edge=0x386e81,paint=0xf3efe4
const brass=0xc59a59,deep=0x332e28,oak=0x57443a,apricot=0xcb9081
const pane=q=>['mc-gallery',568,424,q]
const samples=[
  pane([337,138,348,145,349,168,337,163]),pane([357,151,367,156,369,181,358,176]),
  pane([376,161,385,166,387,192,377,188]),pane([392,173,401,179,404,206,394,201])
]
const slats=pane([122,4,147,17,144,98,117,86])

// A common sheet for the two legible faces of the perpendicular sign and
// the folded menus. Only headings are transcribed. Fine rules stand in for
// price lists, avoiding stale prices or a fictitious menu.
function stationery(w){
  if(w.mats.bagelStationery)return w.mats.bagelStationery
  const c=document.createElement('canvas'),k=c.getContext('2d')
  c.width=c.height=1024
  const rose='#bb5369'
  k.fillStyle='#f7f2e8';k.fillRect(0,0,1024,1024)
  k.textAlign='center';k.textBaseline='middle';k.fillStyle=k.strokeStyle=rose
  const text=(s,x,y,h,b)=>{k.font='bold '+h+'px Georgia';k.fillText(s,x,y,b)}
  const ring=(x,y,r,t)=>{k.beginPath();k.arc(x,y,r,0,pi*2);k.lineWidth=t;k.stroke()}
  ring(256,256,78,7);ring(256,256,187,3)
  for(const [letters,reverse,angle] of [['THE BAGEL',false,3.32],['HOLE',true,1.91]]){
    for(const [i,ch]of [...letters].entries()){
      const a=(i/(letters.length-1)-.5)*angle
      k.save();k.translate(256+134*Math.sin(a),256+(reverse?1:-1)*134*Math.cos(a))
      k.rotate(reverse?-a:a);text(ch,0,0,64,47);k.restore()
    }
  }
  for(const s of S)ring(256+s*117,343,5,3)
  for(const [l,titles]of [[523,['BAGELS','OUR STAPLES','MAKE YOUR OWN']],[774,['COFFEE','NOT COFFEE']]]){
    k.fillStyle='#faf9f3';k.fillRect(l,4,239,476)
    const x=l+119
    for(const [i,title]of titles.entries()){
      const y=(titles.length===3?[32,129,451]:[30,306])[i]
      k.fillStyle=k.strokeStyle=rose;text(title,x,y,i===0?30:19,196)
      k.fillRect(l+16,y+18,207,1.6)
      if(!i&&titles.length===3){
        for(let j=0;j<4;j++){
          ring(l+46+j*49,78,14,1.9);ring(l+46+j*49,78,4,1.2)
          k.fillRect(l+33+j*49,100,27,2)
        }
        continue
      }
      if(i===2)continue
      k.fillStyle='#525555'
      for(let j=0;j<(titles.length===3?7:i?4:7);j++){
        const Y=y+34+j*(titles.length===3?41:34)
        k.fillRect(l+22,Y,78+(j*19%47),3.6);k.fillRect(l+20,Y+10,112+(j*37%65),1.8)
        k.fillRect(l+203,Y,14,2.6)
      }
    }
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return w.mats.bagelStationery=new T.MeshStandardMaterial({name:'Melita · The Bagel Hole',map,roughness:.78})
}
function print(f,x,y,d,b,h,angle,rect){
  const [l,t,r,q]=rect,g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(l+(r-l)*uv.getX(i))/1024,1-(q-(q-t)*uv.getY(i))/1024)
  f.solid(x,y,d,g.rotateY(angle),stationery(f.w))
}
function backing(f,[x,b,d,h],material){
  const y=f.grade(x)
  f.box(x,y+h*.5,-d+.03,b,h+.02,.062,material)
  for(const s of S)f.box(x+s*(b*.5-.019),y+h*.5,-d*.5,.041,h,d,stone)
  f.box(x,y+.024,-.082,b,.212,.236,pale)
  f.box(x,y+h-.017,-d*.5,b,.036,d,stone)
  return y
}
function inset(f,x,y,z,b,h,c,rim){
  f.bar(x,y,z,b,h,.061,c)
  trim(f,x,y,z+.035,b-.053,h-.061,.041,rim,.039)
  trim(f,x,y,z+.061,b-.142,h-.145,.024,c,.027)
  f.bar(x,y,z+.045,b-.193,h-.196,.036,c)
}
function smallDoor(f,o,c,brassware=false){
  const [x,b,d,h]=o,y=backing(f,o,black),z=-d+.13,H=h-.222
  f.box(x,y+.02,-d/2,b,.223,d,aged)
  f.box(x,y+H/2+.142,z-.068,b-.078,H+.023,.109,c)
  trim(f,x,y+H/2+.147,z,b-.143,H-.04,.06,c)
  for(const s of S){
    const u=x+s*(b-.205)/4
    for(const [v,r]of [[.252,.36],[.71,.487]])inset(f,u,y+.14+v*H,z,(b-.25)*.5,r*H,c,brassware?ink:deep)
    if(brassware)f.ball(u,y+1.209,z+.081,.038,.04,.053,brass)
  }
  f.bar(x,y+.149+H/2,z+.053,.054,H,.06,c)
  f.box(x,y+h+.099,.051,b+.253,.192,.172,stone)
  if(brassware){
    f.box(x-.884,y+1.313,.067,.149,.34,.105,grey)
    f.box(x-.884,y+1.392,.125,.095,.07,.017,black)
    f.box(x-.884,y+1.226,.116,.056,.033,.015,brass)
  }
}
function grille(f,x,y,b,h,c=iron,n=6){
  f.box(x,y+h/2,.012,b+.127,h+.12,.063,aged)
  f.box(x,y+h/2,.063,b,h,.046,0x23201c)
  for(let i=0;i<=n;i++)f.bar(x+b*(i/n-.5),y+h/2,.114,.021,h,.023,c)
  for(let i=0;i<5;i++)f.bar(x,y+.035+(h-.07)*i/4,.116,b+.018,.024,.025,c)
}
function casement(f,x,y,b,h,c,z=.101){
  f.box(x,y+h/2,z-.066,b+.11,h+.09,.103,aged)
  f.box(x,y+h/2,z-.009,b,h,.052,black)
  for(let i=0;i<2;i++)surface(f,samples[i],x+(i-.5)*b/2,y+.055,z+.024,b*.5-.065,h-.111)
  glass(f.w,f,x,y+.05,z+.032,b-.083,h-.092)
  trim(f,x,y+h/2,z+.044,b-.028,h-.027,.067,c)
  f.bar(x,y+h/2,z+.054,.057,h,.076,c)
  f.bar(x,y+h*.653,z+.056,b,.054,.068,c)
}
function shutter(f,x,y,b,h,c=blue,z=.108){
  f.box(x,y+h/2,z-.074,b+.121,h+.121,.083,aged)
  f.box(x,y+h/2,z-.013,b,h,.058,ink)
  for(const s of S){
    const u=x+s*b*.247
    surface(f,slats,u,y+.038,z+.022,b*.464,h-.075)
    trim(f,u,y+h/2,z+.053,b*.486-.038,h-.046,.053,c)
    f.bar(u,y+h*.5,z+.049,b*.482,.091,.075,c)
    for(let j=.12;j<h-.06;j+=.077)f.bar(u,y+j,z+.064,b*.473-.056,.047,.033,c,0,.576)
  }
}
// Four front lights, end windows, three raised lower panels and a separate
// row of transoms. The end panes catch the lane in the uphill view.
function casework(f,x,y,b,h,d,c,trimColour,seed){
  const n=4,cell=(b-.097)/n
  f.box(x,y+.403,d*.49,b,.806,d,c)
  f.box(x,y+h/2,.037,b-.134,h-.102,.082,0x423c32)
  for(const [v,t,push]of [[.059,.115,.069],[.137,.038,.048],[.773,.073,.057],[.843,.056,.045],
    [h-.104,.133,.052],[h-.019,.061,.096],[h+.032,.052,.175]]){
    f.bar(x,y+v,d*.483,b+push*1.5,t,d+push*1.5,c)
  }
  for(const [v,w] of [[-.35,.282],[0,.368],[.35,.282]])
    inset(f,x+v*b,y+.458,d+.016,b*w-.046,.543,c,trimColour)
  for(let i=0;i<n;i++){
    const u=x+(i-1.5)*cell
    surface(f,samples[(seed+i)%4],u,y+.867,d-.037,cell-.034,h-.995)
    f.bar(u,y+h-.537,d+.002,cell,.067,.079,c)
  }
  for(let i=0;i<=4;i++)f.bar(x+(i-2)*cell,y+(h+.779)/2,d+.011,i===0||i===4?.108:.067,h-.824,.089,c)
  glass(f.w,f,x,y+.865,d+.033,b-.137,h-1.006)
  for(const s of S){
    const U=x+s*(b/2-.018)
    f.bar(U,y+1.659,d/2,.034,1.63,d-.156,0x435358)
    for(const v of [.065,.914])f.bar(U,y+1.645,d*v,.091,1.709,.112,c)
    f.bar(U,y+h-.51,d/2,.081,.074,d,c)
    f.bar(U,y+.44,d/2,.048,.466,d-.171,trimColour)
    f.bar(U+s*.021,y+.44,d/2,.047,.369,d-.244,c)
    const g=new T.PlaneGeometry(d-.166,h-1.016).rotateY(s*pi/2)
    f.solid(U+s*.023,y+.846+(h-1.016)/2,d/2,g,'shopGlass')
  }
}
function supports(f,x,y,d,b=.217){
  const t=new T.Shape()
  t.moveTo(-.045,0);t.lineTo(d,0);t.lineTo(d,-.122)
  t.bezierCurveTo(d-.231,-.127,d-.307,-.246,d-.324,-.412)
  t.lineTo(-.045,-.412);t.closePath()
  f.solid(x+b*.5,y,0,new T.ExtrudeGeometry(t,{depth:b,bevelEnabled:false,curveSegments:6}).rotateY(-pi/2),pale)
  f.box(x,y-.046,d/2,b+.04,.099,d+.06,stone)
}
// North end, from the joint between the two staggered black galleries to
// the visibly narrower railed doorway. Leave the temporary site boards off.
function highEnd(f,top){
  const left=29.8,lim=33.653,x=31.38
  smallDoor(f,melitaBagelCuts[0],0x66625a)
  smallDoor(f,melitaBagelCuts[1],oak)
  grille(f,33.03,f.grade(33.03)+.54,.612,1.367,0x41392e,4)
  grille(f,33.027,4.861,.632,.579,iron,4)
  grille(f,33.067,7.125,.76,1.29,iron,4)
  for(let i=0;i<3;i++)f.bar(32.871+i*.195,7.765,.174,.036,1.24,.044,iron,-.053+i*.046)
  casement(f,x,6.681,1.173,2.514,0x2c2a25)
  for(const s of S)consoleBracket(f,x+s*.537,6.491,.713,.237,.418)
  f.box(x,6.578,.393,1.78,.169,.883,pale)
  ironRail(f,x,6.657,1.581,.795)
  for(const s of S)f.bar(x+s*.765,8.127,.407,.028,1.211,.032,iron,0,-.67)
  f.box(x,10.107,.434,2.647,.214,.973,pale)
  f.box(x,10.206,.458,2.784,.079,1.04,stone)
  casework(f,x,10.243,2.514,2.695,.902,0x292623,0x43372c,0)
  for(const s of S)shutter(f,x+s*1.258,10.255,.53,2.242,iron,.086)
  f.box(x,13.078,.22,2.952,.115,.506,pale)
  casement(f,34.82,4.888,1.075,2.368,0x543e32)
  f.box(34.82,4.794,.323,1.845,.158,.723,aged)
  ironRail(f,34.82,4.875,1.686,.619,true)
  for(const s of S){
    f.bar(34.82+s*.809,5.997,.328,.029,.928,.029,iron,0,-.707)
    f.solid(34.82+s*.52,4.505,.16,new T.TorusGeometry(.078,.015,4,12),iron)
  }
  annaWire(f,[[30.081,9.058,.039],[30.536,8.997,.067],[32.37,9.153,.088],
    [33.713,8.961,.079],[34.943,9.031,.159],[35.663,9.128,.106]],.015,deep,17)
  annaWire(f,[[32.685,4.831,.072],[32.767,4.779,.221],[33.35,4.791,.225],[33.945,5.132,.087]],.014,0xc6b79d,9)

  // This end retains the flat parapet over the neighbouring old case.
  f.box((left+lim)/2,(20.27+top)/2,-2.202,lim-left,20.27-top+.012,4.422,stone)
  f.box(x,13.987,.154,3.126,.13,.349,pale)
  shutter(f,x,15.277,1.271,2.28,0x484438)
  f.box(x,15.206,.117,1.437,.134,.282,stone)
  crown(f,left+.034,lim-.033,20.27,.232)
  f.box(34.695,(17.277+top)/2,-2.342,2.094,17.277-top+.013,4.691,pale)
  shutter(f,34.645,10.254,.972,2.108,0x495247)
  f.box(34.645,10.151,.178,1.327,.174,.383,stone)
  f.box(34.645,12.481,.128,1.275,.132,.322,pale)
}
function lattice(f,x,y,z,b,h,c){
  // Clip alternating diagonals against the rectangular fanlight.
  for(const s of S)for(let i=-6;i<=6;i++){
    const u=i*.164
    const lo=Math.max(-h/2,(-b/2-u)/.462),hi=Math.min(h/2,(b/2-u)/.462)
    if(hi<=lo)continue
    f.bar(x+u+.462*(hi+lo)/2,y+s*(hi+lo)/2,z,.018,(hi-lo)*1.1015,.019,c,-s*.433)
  }
}
function hotel(f){
  const o=melitaBagelCuts[2],[x,b,d,h]=o,y=backing(f,o,deep)
  const width=b-.126,leaf=width/2,level=y+.239,top=y+h-.574
  for(const s of S){
    const u=x+s*(b/2+.093)
    f.box(u,y+h/2,.061,.184,h+.136,.159,pale)
    f.box(u+s*.107,y+h/2,.039,.053,h+.258,.156,stone)
    f.box(u-s*.067,y+h/2,.119,.041,h+.059,.061,stone)
    f.box(u,y+.371,.102,.256,.749,.227,pale)
  }
  f.box(x,y+h+.093,.056,b+.478,.179,.19,pale)
  f.box(x,y+h+.2,.084,b+.529,.047,.225,stone)
  f.box(x,y+h+.015,.131,b+.313,.055,.061,stone)
  f.box(x,y+.117,-.247,b,.241,.408,stone)
  // Both metal ring pulls stay visible, but one leaf is opened inward
  // onto the flight photographed in the stair hall.
  const z=-.869
  f.box(x,y+.119,-.753,b,.247,.754,pale)
  for(let i=0;i<3;i++){
    f.box(x,level+.057+i*.143,-1.006-.173*i,b-.089,.155,.175,aged)
    f.box(x,level+.123+i*.143,-.995-.173*i,b-.092,.046,.195,pale)
  }
  f.box(x,top+.239,z-.113,b-.054,.568,.074,0x131c25)
  f.box(x,top+.281,z-.067,.111,.105,.031,0xeeb675)
  f.box(x,y+1.815,-d+.079,.872,.447,.036,0x816347)
  f.box(x,y+2.028,-d+.111,.866,.046,.029,0xe8bd79)
  trim(f,x,top+.238,z-.041,width,.488,.059,ink)
  lattice(f,x,top+.236,z+.014,width-.063,.408,paint)
  f.box(x,top-.053,z,b-.09,.109,.144,blue)
  for(const s of S){
    const angle=s>0?-1.174:0,centre=x+s*width*.5
    const at=(u,v)=>[centre-s*u*Math.cos(angle)+v*Math.sin(angle),z+s*u*Math.sin(angle)+v*Math.cos(angle)]
    const put=(u,Y,v,B,H,D,m)=>{
      const [a,p]=at(u,v)
      f.solid(a,Y,p,new T.BoxGeometry(B,H,D).rotateY(angle),m)
    }
    const H=top-level-.108
    put(leaf*.5,level+H/2,-.042,leaf-.012,H,.081,blue)
    for(const [a,hh]of [[.533,.482],[1.269,.948],[2.006,.43]]){
      const Y=level+a,wide=leaf-.139
      for(const t of S){
        put(leaf*.5+t*wide/2,Y,.011,.038,hh,.043,teal)
        put(leaf*.5,Y+t*hh/2,.011,wide,.044,.05,edge)
      }
      put(leaf*.5,Y,.017,wide-.108,hh-.103,.037,teal)
    }
    const [a,p]=at(leaf*.5,.07)
    f.solid(a,level+1.274,p,new T.TorusGeometry(.063,.013,6,19).rotateY(angle),brass)
    f.ball(a,level+1.343,p,.032,.029,.036,brass)
    if(s===-1){
      put(leaf*.5,level+.92,.059,.215,.068,.021,brass)
      put(leaf*.5,level+.92,.074,.167,.028,.011,deep)
      shopText(f,a,level+1.786,p+.006,.151,.069,'190','#e8c584',null,'bold 1em Georgia')
    }
  }
  f.box(x-.642,y+1.38,-.44,.073,.585,.119,grey)
  for(let i=0;i<3;i++)f.box(x-.606,y+1.212+.169*i,-.44,.024,.059,.079,i===1?0x77aac4:black)
  f.box(x-1.154,y+1.55,.047,.407,.237,.099,brass)
  for(const [i,t]of ['Sally Port','Suites'].entries())
    shopText(f,x-1.154,y+1.603-i*.099,.101,i?.178:.308,.105,t,'#f6f2dc',null,'italic bold 1em Georgia')
  // Low-contrast historic stone tablet. Only the heading can be read
  // with confidence from the oblique photograph.
  f.box(x,y+h+.464,.056,.648,.408,.097,0xcfc5b3)
  shopText(f,x,y+h+.594,.108,.298,.064,'C A S A','#72695c')
  for(const [j,l]of [.469,.398,.28].entries())for(let i=0;i<8;i++)
    f.bar(x+(i-3.5)*l/8,y+h+.521-.068*j,.108,.009,.031+(i%3)*.005,.005,0xa19583)
  f.box(x-.92,y+h+.134,.157,.116,.077,.192,paint)
  f.ball(x-.92,y+h+.118,.243,.044,.034,.044,black)
  f.column(x-.774,y+h+.704,.104,.058,.056,.095,0x94372b,8)
  annaWire(f,[[35.576,y+h+.951,.116],[35.99,y+h+.806,.109],[36.166,y+h+.728,.086],
    [36.203,y+h+.329,.109],[36.155,y+h+.124,.159]],.012,grey,9)
  // The small square pot is against the jamb, inside the wall collision margin.
  const p=x+.982,g=f.grade(p)+.118
  f.box(p,g+.157,.151,.242,.32,.255,0x303333)
  f.column(p,g+.495,.147,.013,.023,.374,oak)
  for(let k=0;k<9;k++)f.ball(p+.082*Math.cos(k*2.41),g+.699+.052*Math.sin(k*1.49),.138+.051*Math.sin(k*2.41),
    .089,.138,.074,[0x344931,0x516644,0x738261][k%3],6)
}

function bagelHole(f){
  const o=melitaBagelShortCuts[0],[x,b,d,h]=o,y=backing(f,o,0x715047)
  const base=y+.129,right=x+b/2,left=x-b/2,lintel=y+h-.067
  // The interior is below the pavement. The descending stair is closed at
  // the back, and the entry stays outside the neighbouring brasserie cut.
  f.box(x,y+.008,-.19,b,.237,.322,stone)
  // The existing ground falls into this block by 18 cm per metre.
  // Compress the cellar descent so that the terrain remains underneath.
  for(let i=0;i<6;i++){
    const z=-.387-.255*i,H=base-.062-i*.058
    f.box(x,H-.093,z,b-.066,.177,.257,0x7d756c)
    f.box(x,H,z,b-.045,.036,.255,0x9b9485)
    for(let a=0;a<4;a++)f.bar(x,H+.017,z+.095-a*.057,b-.119,.008,.014,0x72685f)
  }
  const deepWall=-d+.09
  f.box(x,y+.552,deepWall,b-.042,2.155,.062,apricot)
  for(let i=0;i<7;i++)f.bar(x,y+.274*i-.331,deepWall+.035,b-.082,.009,.019,0xe7b2a0)
  for(let i=-2;i<=2;i++)f.bar(x+i*.179,y+.492,deepWall+.035,.008,1.778,.019,0xe7b2a0)
  f.box(x,y+.312,-1.878,b-.07,.906,.263,0xb47768)
  f.box(x,y+.784,-1.857,b-.069,.05,.299,0xb3a599)
  for(let i=0;i<3;i++)f.column(x-.25+i*.153,y+.924,-1.847,.042,.044,.219,paint,8)
  f.column(x+.251,y+1.446,-1.83,.079,.168,.149,grey)
  f.column(x+.251,y+1.724,-1.83,.007,.007,.457,black)
  f.column(x+.251,y+1.366,-1.83,.132,.146,.027,0xffdfac)
  for(let i=0;i<8;i++)f.bar(right-.07,y+.757,-.564-i*.182,.021,1.534,.018,paint)
  for(let j=0;j<8;j++)f.bar(right-.07,y+.105+j*.198,-1.177,.023,.019,1.324,paint)
  f.box(x,lintel-.021,-.239,b-.035,.068,.483,pale)
  f.box(x,lintel-.113,-1.261,b-.064,.145,.135,stone)
  f.box(x,lintel+.088,.02,b+.258,.134,.156,stone)
  for(const s of S){
    const u=x+s*(b/2-.009)
    f.box(u,(lintel+base)/2,.027,.049,lintel-base,.089,grey)
    f.box(u+s*.219,(lintel+base)/2,.101,.41,lintel-base-.042,.049,0x393d40)
    for(const h of [.136,.963,1.734])f.column(u,base+h,.089,.019,.019,.114,grey,8)
    if(s===-1){
      print(f,u-.219,base+1.458,.13,.356,.851,0,[526,8,757,477])
      print(f,u-.219,base+.557,.13,.356,.858,0,[777,8,1006,477])
    }else{
      f.bar(u+.218,base+.421,.13,.117,.169,.025,0xe4ded2)
      f.ball(u+.366,base+.924,.148,.019,.022,.022,brass)
    }
  }
  f.bar(x,lintel,.021,b+.038,.048,.085,grey)
  // Two thin outriggers hold the salmon type on a square white ground.
  const U=left-.099,Y=y+2.918,w=.554,D=.519
  f.box(U,Y,D,.062,w,w,0x686451)
  for(const s of S){
    f.bar(U,Y+s*(w/2-.005),D-.106,.05,.029,w+.276,0x6e6551)
    f.bar(U,Y+s*(w/2-.005),.047,.076,.081,.079,grey)
    print(f,U+s*.033,Y,D,w-.033,w-.034,s*pi/2,[4,4,507,507])
  }
  grille(f,3.076,f.grade(3.076)+.122,.897,1.629,0x55594e,6)
  smallDoor(f,melitaBagelShortCuts[1],blue,true)
  shutter(f,2.65,4.07,.943,1.864)
  shutter(f,6.454,4.07,.925,1.864)
}
function whiteRail(f,x,y,b,d,bow=false,ends=true){
  const N=Math.ceil(b/.143),Z=a=>d-(bow?.395*(a*2-1)**2:0)
  const profile=new T.Shape()
  profile.moveTo(-b/2,.014);profile.lineTo(b/2,.014)
  for(let j=N;j>=0;j--)profile.lineTo((j/N-.5)*b,-Z(j/N)-.068)
  profile.closePath()
  if(ends)f.solid(x,y-.143,0,new T.ExtrudeGeometry(profile,{depth:.144,bevelEnabled:false}).rotateX(-pi/2),pale)
  for(let j=0;j<=N;j++){
    const t=j/N,u=x+(t-.5)*b,z=Z(t)
    f.bar(u,y+.466,z,.023,.942,.024,paint)
    if(!j||j===N)continue
    const U=u-b/(2*N),a=b/(2*N)
    for(const side of S)
      f.bar(U+side*a*.5,y+.801,Z(t-.5/N),.014,.124,.015,paint,-side*.638)
    f.bar(u,y+.227,z,.041,.092,.035,paint)
  }
  for(const v of [.052,.126,.874,.938]){
    if(!bow)f.bar(x,y+v,d,b+.051,.033,.043,paint)
    else annaWire(f,Array.from({length:11},(_,i)=>[x+(i/10-.5)*b,y+v,Z(i/10)]),.019,paint,16)
  }
  if(ends)for(const s of S){
    for(const v of [.063,.936])f.bar(x+s*b/2,y+v,Z(0)/2,.036,.034,Z(0),paint)
    const count=Math.ceil(Z(0)/.132)
    for(let j=1;j<count;j++)f.bar(x+s*b/2,y+.463,Z(0)*j/count,.022,.926,.023,paint)
  }
}
function twinCases(f){
  // In the May 2019 photograph all eleven corbels belong to the same
  // dressed slab. The first one falls just across the survey join.
  const l=-.864,r=7.547,b=r-l,x=(l+r)/2,D=1.023
  for(let i=0;i<11;i++)supports(f,l+.134+i*(b-.268)/10,deck-.244,.952,.246)
  f.box(x,deck-.167,.436,b,.219,1.285,stone)
  f.box(x,deck-.085,.475,b+.057,.075,1.295,pale)
  f.box(x,deck-.029,.473,b+.031,.053,1.258,stone)
  const W=2.459,first=l+W/2+.072,last=r-W/2-.052
  casework(f,first,deck,W,2.628,D,blue,edge,2)
  casework(f,last,deck,W,2.628,D,blue,edge,0)
  whiteRail(f,(first+last)/2,deck,last-first-W+.085,1.013,false,false)
  // A white ladder-like top rail behind the low balustrade is visible
  // only near the centre of the terrace, clear of either end room.
  for(const s of S)f.bar(x+s*.579,deck+.727,.693,.039,1.384,.035,paint)
  for(const h of [.972,1.33])f.bar(x,deck+h,.694,1.214,.044,.043,paint)
}
function hotelUpper(f,short,top){
  // The little white balcony above the uphill room has two stout corbels.
  // At the far end only the higher guard bows out from the upper wall.
  if(!short){
    const x=36.968,y=10.14
    casement(f,x,y,1.149,2.287,blue)
    for(const s of S)supports(f,x+s*.507,y-.14,.754,.225)
    whiteRail(f,x,y,1.588,.754)
    f.box(x,12.61,.137,1.484,.164,.287,pale)
    return
  }
  casement(f,6.144,10.536,1.172,2.157,ink)
  f.box(6.144,10.441,.092,1.314,.139,.218,stone)
  // Use one level attic crossing the kink rather than two end walls.
  const a=-2.84,b=f.L-.089,y=17.277,depth=4.675
  f.box((a+b)/2,(top+y)/2-.015,-depth/2-.133,b-a,y-top+.043,depth,pale)
  f.box((a+b)/2,top-.444,.058,b-a,.255,.153,stone)
  f.box((a+b)/2,top-.246,.087,b-a,.137,.203,pale)
  f.box((a+b)/2,top-.115,.096,b-a,.128,.252,stone)
  f.box((a+b)/2,y-.073,-.113,b-a+.022,.155,.215,pale)
  const attic={...f,box:(u,h,d,...q)=>f.box(u,h,d-.136,...q),bar:(u,h,d,...q)=>f.bar(u,h,d-.136,...q),
    solid:(u,h,d,...q)=>f.solid(u,h,d-.136,...q)}
  casement(attic,6.144,top+.104,1.119,2.045,blue)
  whiteRail(attic,6.144,top+.094,1.62,.69,true)
  casement(attic,-1.655,top+.143,1.084,1.985,blue)
  whiteRail(attic,-1.655,top+.131,1.489,.608)
  f.box(1.696,16.26,-.081,.156,.265,.112,0xe0ddcc)
  f.box(1.696,16.292,-.026,.089,.073,.019,grey)
}
export function melitaBagel(w,face,isShort,top=14.3){
  const f=annaFrame(w,face)
  if(isShort){bagelHole(f);twinCases(f)}
  else{highEnd(f,top);hotel(f)}
  hotelUpper(f,isShort,top)
  f.finish()
  return true
}
