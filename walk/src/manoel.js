import * as T from 'three'
import {sheet} from './republic.js'

// Teatru Manoel, OSM 33458937. Old Theatre Street runs from north (u=0)
// to the corner at Old Bakery Street. The DSM shows three roof heights.
const A=[511.8,-152.4],B=[512.51,-112.88],C=[536.77,-113.22],E=[536.08,-152.73]
const start=11.06,end=26.302,gate=18.7,cut=.741
const high='mt-high',door='mt-door',corner='mt-corner',sign='mt-sign'
const sizes={'ot-dome':[375,562],[high]:[960,1285],[door]:[724,998],[corner]:[960,1440],[sign]:[500,333]}
const pale='light',stone='stone',iron='iron',sand=0xc9af84,shadow=0x534539
const sage=0x959b7b,ridge=0xb0b394,green=0x5f6552,oak=0x40291e,brass=0xb7975f
const sides=[-1,1],pi=Math.PI
const rect=(a,b,c,d)=>[a,b,c,b,c,d,a,d]
const arch=t=>Math.sqrt(Math.max(0,1-(2*t-1)**2))
function survey(w,f){
  const map=sheet(w,f)
  return (key,uv,...args)=>map(key,uv.map((v,i)=>960*v/sizes[key][i%2]),...args)
}
function volume(w,pts,b,h,mat){
  const [x,z]=pts[0]
  const p=new T.Shape(pts.map(([u,d])=>new T.Vector2(u-x,z-d)))
  const g=new T.ExtrudeGeometry(p,{depth:h-b,bevelEnabled:false}).rotateX(-pi/2)
  w.mesh(g,mat,x,b,z)
}
function trim(f,x,y,d,width,a=.311){
  for(const [offset,depth,h,mat] of [[-.139,.522,.183,stone],[0,.83,.115,pale],[.103,1,.088,stone]]){
    f.box(x,y+offset,d+a*depth/2,width+a*depth,h,a*depth,mat)
  }
}
function ring(f,u,y,d,r,height,t,depth,mat){
  const contour=new T.Shape()
  for(let i=0;i<=16;i++){
    const a=pi*i/16
    contour[i?'lineTo':'moveTo']((r+t)*Math.cos(a),(height+t)*Math.sin(a))
  }
  for(let i=16;i>=0;i--){
    const a=pi*i/16
    contour.lineTo(r*Math.cos(a),height*Math.sin(a))
  }
  contour.closePath()
  f.solid(u,y,d,new T.ExtrudeGeometry(contour,{depth,bevelEnabled:false}),mat)
}
function sash(f,p,u,b,width,h,mode=0,d=0){
  const y=b+h*.5,base=d+.027
  f.box(u,y,base,width+.361,h+.257,.148,pale)
  f.box(u,y,base+.077,width+.071,h+.069,.066,shadow)
  const coords=mode===1?[491,271,558,309,570,580,495,547]:mode===2?
    [610,715,689,716,694,872,614,866]:[174,112,284,161,277,381,157,339]
  p(mode===2?corner:high,coords,u,b,base+.117,width,h,{sx:2,sy:3,gain:mode===2?1.45:1.171})
  for(const sign of sides)f.box(u+sign*(width*.5+.123),y,base+.118,.133,h+.164,.157,pale)
  f.box(u,y,base+.146,.045,h,.038,green)
  for(const s of [.34,.69])f.box(u,b+s*h,base+.146,width,.042,.047,green)
  f.box(u,b-.076,base+.121,width+.52,.132,.316,stone)
  f.box(u,b+h+.145,base+.118,width+.417,.155,.229,pale)
  if(mode!==2){
    f.box(u,b+h+.378,base+.089,width+.389,.292,.211,stone)
    trim(f,u,b+h+.655,base,width+.471,.364)
  }
}
function column(f,u,b,d,h,r){
  const shaft=h-1.006
  f.box(u,b+.219,d,2.684*r,.493,2.684*r,pale)
  f.column(u,b+.513,d,r*1.156,r*1.311,.161,pale,17)
  f.column(u,b+.621,d,r,r*1.113,.069,stone,17)
  f.column(u,b+.649+shaft*.5,d,r*.863,r,shaft,pale,20)
  f.column(u,b+h-.308,d,r*.957,r*.895,.113,stone,17)
  f.column(u,b+h-.205,d,r*1.154,r*.933,.123,pale,17)
  f.box(u,b+h-.074,d,r*2.578,.164,r*2.572,pale)
}
function lettering(w,f,x,b){
  const canvas=document.createElement('canvas')
  canvas.width=1536;canvas.height=256
  const c=canvas.getContext('2d')
  c.fillStyle='#e0ccab';c.fillRect(0,0,1536,256)
  c.fillStyle='#4e402f';c.font='55px Georgia';c.textAlign='center';c.textBaseline='middle'
  c.fillText('AD HONESTAM POPULI OBLECTATIONEM',768,65,1450)
  c.fillStyle='#e7e1d2';c.fillRect(0,128,1536,128)
  c.fillStyle='#514336';c.font='600 79px Georgia'
  c.fillText('T E A T R U   M A N O E L',768,192,1430)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const letters=new T.MeshStandardMaterial({name:'Manoel Theatre inscription',roughness:.8,map})
  for(const j of [0,1]){
    const g=new T.PlaneGeometry(j?1.717:3.243,j?.237:.304),uv=g.attributes.uv
    for(let k=0;k<4;k++)uv.setY(k,(.498*uv.getY(k)+.001)+(j?0:.5))
    if(j)g.rotateX(-pi/2)
    f.solid(x,j?b+.012:b+4.938,j?.053:.348,g,letters)
  }
}
function entrance(w,f,p,u,isMain){
  // The footprint is cut back behind the thresholds, so each door has
  // reveal depth even in an oblique view in the narrow street.
  const b=f.grade(u)+.119,width=isMain?2.303:1.828,d=isMain?-.648:-.381
  const h=isMain?3.154:2.807,r=width/2,spring=b+h
  const slab=isMain?.412:.306
  f.box(u,b-.124,slab*.5+d*.5,width+.125,.239,slab-d,0xe7e1d2)
  f.box(u,b+h*.5,d+.045,width,h,.074,oak)
  if(isMain){
    // The right leaf is clear of the street bollard in the original view.
    for(const s of sides)p(door,[295,601,386,609,391,878,296,891],u+s*width/4,b,d+.094,width/2,h,
      {sx:3,sy:5,gain:1.615,mirror:s<0})
    p(door,[214,458,386,475,390,591,216,571],u,spring-.024,d+.096,width,r+.024,
      {outer:arch,sx:16,sy:4,gain:1.842})
    f.box(u,b+1.563,d+.126,.054,h,.049,oak)
    for(let i=1;i<3;i++)f.box(u,b+i*h/3,d+.148,width,.05,.063,oak)
    for(const sign of sides){
      f.box(u+sign*.115,b+1.213,d+.164,.05,.349,.043,brass)
      f.ball(u+sign*.115,b+1.182,d+.234,.047,.075,.06,brass,7)
    }
  }else{
    p(door,[504,569,591,586,613,831,505,845],u,b,d+.084,width,h+r,
      {outer:t=>(h+r*arch(t))/(h+r),sx:14,sy:5,mirror:u<gate,gain:1.312})
    for(let i=-1;i<=1;i++)f.box(u+i*width*.242,b+h*.5,d+.136,.046,h,.063,oak)
    for(const j of [.339,.695])f.box(u,b+j*h,d+.147,width,.045,.042,0x654535)
  }
  ring(f,u,spring,d+.048,r,r,.144,.185-d,pale)
  // Spandrel closes the rectangular top of the recessed opening.
  const section=new T.Shape()
  for(let i=0;i<=16;i++){
    const a=pi*i/16
    section[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a))
  }
  section.lineTo(-r,r+.141);section.lineTo(r,r+.141);section.closePath()
  f.solid(u,spring,d,new T.ExtrudeGeometry(section,{depth:-d,bevelEnabled:false}),pale)
  for(const sign of sides){
    const x=u+sign*(r+.093)
    f.box(x,b+h*.5,.054,.183,h,.196,pale)
    f.box(x,spring,.083,.357,.091,.331,pale)
    f.box(x,b+.172,.084,.268,.353,.241,stone)
  }
  f.box(u,spring+r-.031,.14,.247,.357,.189,stone)
  w.block(...f.at(u,.121),width+.319,.394,f.yaw)
  if(!isMain){
    const sill=spring+r+.533
    f.box(u,sill+.581,.093,1.537,1.353,.213,pale)
    p(high,[140,575,281,613,279,796,121,775],u,sill,.211,1.228,1.167,{sx:2,sy:2,gain:1.674})
    f.box(u,sill-.074,.166,1.682,.099,.354,stone)
    for(const sign of sides)f.box(u+sign*.651,sill+.326,.323,.039,.682,.044,iron)
    for(const h of [0,.579])f.box(u,sill+h,.318,1.349,.045,.055,iron)
  }
}
function theatre(w,f,roof,grade){
  const mid=(start+end)/2,width=end-start,p=survey(w,f)
  const balcony=grade+6.377
  trim(f,mid,roof-.204,0,width,.547)
  trim(f,mid,roof-.566,0,width,.324)
  trim(f,mid,balcony-.39,0,width,.318)
  for(const side of sides){
    const shoulder=mid+side*6.632
    f.box(shoulder,(grade+roof)*.5,.084,1.341,roof-grade+.291,.232,pale)
    for(const offset of [-.546,.546]){
      const a=shoulder+offset
      f.box(a,(balcony+roof)*.5,.181,.262,roof-balcony-.32,.213,stone)
      f.box(a,balcony+.2,.187,.463,.317,.274,pale)
      trim(f,a,roof-1.31,.159,.352,.332)
    }
    for(const s of sides)f.solid(shoulder+s*.291,roof-1.115,.364,new T.TorusGeometry(.146,.053,6,13),pale)
    f.box(shoulder,grade+11.633,.243,.359,.572,.101,shadow)
    const xx=mid+side*5.335
    f.box(xx,grade+2.973,.073,1.61,5.82,.181,pale)
    for(let i=0;i<8;i++)f.box(xx,grade+.416+i*.697,.123,1.695,.665,.091,pale)
  }
  for(const offset of [-3.239,0,3.239]){
    const u=gate+offset
    entrance(w,f,p,u,offset===0)
    sash(f,p,u,balcony+(offset?.745:.156),1.439,offset?3.253:3.849,offset?0:1)
    sash(f,p,u,balcony+5.721,1.298,2.434)
  }
  // AP Valletta's restoration introduced a projecting stone portico and a
  // three-layer metal balustrade. Earlier photos record just the door leaf.
  const foot=grade+.119,rise=balcony-foot-.687
  for(const s of sides){
    const x=gate+s*1.747,b=f.grade(x)+.097
    column(f,x,b,.872,foot+rise-b,.311)
    w.block(...f.at(x,.804),.849,.991,f.yaw)
    f.box(x,foot+rise*.5,.169,.559,rise,.335,pale)
    f.box(x,foot+rise-.144,.243,.791,.311,.486,stone)
  }
  f.box(gate,balcony-.397,.709,4.42,.554,1.443,pale)
  f.box(gate,balcony-.117,.756,4.732,.163,1.578,stone)
  f.box(gate,balcony+.012,.783,4.851,.115,1.636,pale)
  f.box(gate,foot+4.934,.216,3.323,.392,.253,pale)
  lettering(w,f,gate,foot)
  for(const side of sides){
    const x=gate+side*2.191
    for(const h of [0,.501,1.006])f.box(x,balcony+.062+h,.793,.046,.055,1.362,iron)
    for(let j=0;j<11;j++)f.box(x,balcony+.563,.197+j*.126,.034,1.02,.038,iron)
  }
  for(let layer=-1;layer<=1;layer++){
    const d=1.448+.05*layer
    for(let j=0;j<26;j++){
      const x=gate+(j-12.5)*.169+.036*layer
      f.box(x,balcony+.565,d,.019,.989,.039,iron,.019*layer)
      if(layer===0){
        f.box(x,balcony+.829,d,.047,.311,.043,iron)
        f.box(x,balcony+.211,d,.063,.182,.057,iron)
      }
    }
  }
  for(const lift of [.082,.314,1.03])f.box(gate,balcony+lift,1.457,4.48,.043,.157,iron)
  f.box(gate,balcony+1.087,1.453,4.545,.053,.194,0x393128)
}

function consoleStone(f,p,x,y,depth){
  const curve=new T.Shape()
  curve.moveTo(0,0);curve.lineTo(depth,0);curve.lineTo(depth,-.163)
  curve.quadraticCurveTo(depth*.98,-.682,depth*.58,-.713)
  curve.bezierCurveTo(depth*.421,-.72,depth*.671,-1.118,0,-1.139)
  curve.closePath()
  const g=new T.ExtrudeGeometry(curve,{depth:.329,bevelEnabled:false,curveSegments:4}).rotateY(-pi/2)
  // Project the scrolls onto the actual edges of the stone. The negative
  // space below the curve must stay clear when seen diagonally from below.
  const {position,normal,uv}=g.attributes
  for(let i=0;i<position.count;i++){
    const v=-position.getY(i)/1.139
    if(Math.abs(normal.getX(i))>.7){
      const u=position.getZ(i)/depth
      uv.setXY(i,(397-60*u)/960,1-(637+111*v)/1440)
    }else{
      const u=-position.getX(i)/.329
      uv.setXY(i,(737+27*u-14*v)/960,1-(642+114*v)/1440)
    }
  }
  f.solid(x+.165,y,0,g,corner)
  f.box(x,y-.095,depth/2,.412,.189,depth+.053,pale)
}
function greenBay(w,f,p,x,b,width,h,d,count,brackets=true){
  const cell=width/count
  f.box(x,b+h*.5,d/2,width,h,d,sage)
  f.box(x,b-.077,d*.511,width+.136,.163,d+.103,stone)
  f.box(x,b+h-.012,d*.544,width+.132,.151,d+.134,green)
  f.box(x,b+h+.088,d*.571,width+.197,.072,d+.181,ridge)
  for(let i=0;i<count;i++){
    const xx=x+cell*(i+.5)-width/2
    const panel=i%2?[649,404,693,411,692,517,647,511]:[584,398,625,403,625,511,584,504]
    p(corner,panel,xx,b+h*.392,d+.013,cell-.035,h*.558,{sx:2,sy:2,mirror:i%3===0,gain:1.31})
    // The 2012 downhill view resolves the pale front panels along
    // Old Theatre separately from the shaded return on Old Bakery.
    const downhill=count===10&&i%3!==1
    p(downhill?'ot-dome':corner,downhill?rect(211,334,225,364):rect(587,543,636,592),xx,b+.106,d+.017,cell-.067,.297*h,{sx:1,sy:1,gain:1.047})
    f.box(xx-cell/2,b+h*.496,d+.044,.058,h-.051,.079,ridge)
    f.box(xx,b+h*.743,d+.069,cell,.046,.054,ridge)
    if(brackets&&(i===0||i===count-1||i%2===0&&i<count-2))consoleStone(f,p,xx,b-.153,d)
  }
  for(const v of [.029,.347,.401,.935])f.box(x,b+v*h,d+.052,width+.022,.071,.084,v===.347?green:ridge)
  for(const s of sides){
    const xx=x+s*(width/2+.009)
    p(corner,[850,790,879,791,879,851,851,850],xx,b+h*.412,d/2,d*.812,h*.503,{side:s,sx:1,sy:1,gain:1.452})
    f.box(xx,b+h*.416,d/2,.083,.067,d,ridge)
    f.box(xx,b+h*.774,d/2,.058,.051,d,ridge)
  }
}
function cornerGallery(w,front,f,g,b){
  const r=1.43,d=1.034,h=2.611,dx=6.534,dy=7.222
  greenBay(w,f,survey(w,f),f.L-r-dx/2,b,dx,h,d,10)
  greenBay(w,g,survey(w,g),r+dy/2,b,dy,h,d,11)
  // Five independent glazed frames turn the rounded outer corner. A filled
  // quarter cylinder behind the panes closes the soffit and the lead roof.
  const around=(a,rho)=>f.at(f.L-r+rho*Math.sin(a),rho*Math.cos(a)-r)
  const hub=around(0,0),contour=[hub]
  for(let k=0;k<=10;k++)contour.push(around(k*pi/20,r+d-.027))
  volume(w,contour,b-.116,b+h+.044,sage)
  const n=6
  for(let k=0;k<n;k++){
    const a=k*pi/(2*n),c=(k+1)*pi/(2*n),R=(r+d)/Math.cos((c-a)/2)
    const cheek=front(around(a,R),around(c,R)),p=survey(w,cheek),x=cheek.L/2
    const tile=k%2?rect(466,379,511,497):rect(414,383,457,499)
    p(corner,tile,x,b+h*.388,.044,cheek.L+.021,1.478,{sx:2,sy:3,gain:1.107})
    p(corner,rect(467,540,509,580),x,b+.086,.034,cheek.L+.023,.856,{sx:1,sy:1})
    for(const [v,h,z,m] of [[-.052,.143,.082,stone],[.077,.073,.083,ridge],[.947,.079,.106,ridge],
      [1.019,.066,.083,green],[2.498,.154,.096,green],[2.619,.117,.196,ridge]]){
      cheek.box(x,b+v,.028,cheek.L+.067,h,z,m)
    }
    cheek.box(0,b+1.254,.048,.066,2.515,.099,ridge)
    if(k%2)consoleStone(cheek.inset(d),survey(w,cheek.inset(d)),x,b-.147,d)
  }
}
function opening(f,p,x,b,a,rounded){
  const h=2.948
  for(const side of sides)f.box(x+side*(a/2+.138),b+h/2,.091,.213,h+.193,.212,stone)
  if(rounded){
    ring(f,x,b+h,.05,a/2,.611,.159,.221,stone)
    p(corner,[837,1092,953,1096,951,1338,837,1343],x,b+.058,.094,a,h+.553,
      {outer:s=>(h+.557*arch(s))/(h+.553),sx:10,sy:4,gain:1.294})
    for(let i=-2;i<=2;i++)f.box(x+i*a*.163,b+h*.499,.136,.035,h,.047,iron)
    f.box(x,b+h-.076,.151,a,.103,.121,sage)
    f.box(x,b+h*.504,.162,.091,h,.1,sage)
  }else{
    p(corner,[619,1094,710,1100,706,1341,618,1346],x,b+.034,.121,a,h-.057,{sx:3,sy:4,gain:1.489})
    const y=b+h+.604
    f.box(x,y,.093,.965,.797,.105,stone)
    p(corner,rect(632,943,694,1017),x,y-.289,.162,.736,.616,{sx:2,sy:2,gain:1.592})
    f.box(x,b+h*.438,.158,.057,h*.808,.08,green)
    trim(f,x,b+h+.041,.016,a+.281,.362)
  }
  f.box(x,b-.039,.173,a+.273,.16,.396,stone)
}
function bonici(w,front,f,g,roof){
  const p=survey(w,f),q=survey(w,g)
  const grade=f.grade(f.L),b=grade+8.877
  const face=front(f.at(f.L-cut),g.at(cut)),a=face.L/2,t=survey(w,face)
  const width=f.L-end
  for(const [side,x,span] of [[f,end+(width-cut)/2,width-cut],[g,(g.L+cut)/2,g.L-cut],[face,a,face.L]]){
    trim(side,x,roof-.254,0,span,.391)
    trim(side,x,roof-.557,0,span,.256)
  }
  for(const [side,patch,orientation] of [[f,p,-1],[g,q,1]]){
    const origin=side===f?f.L:0
    const at=n=>origin+n*orientation
    opening(side,patch,at(2.007),side.grade(at(2.007))+.072,1.206,false)
    opening(side,patch,at(4.514),side.grade(at(4.514))+.077,1.752,true)
    sash(side,patch,at(2.042),grade+5.521,1.178,2.475,2)
    greenBay(w,side,patch,at(4.706),grade+4.531,2.614,2.229,.823,4,false)
    for(const s of sides){
      const xx=at(4.706)+s*.824
      side.box(xx,grade+4.21,.25,.286,.447,.618,stone)
      side.box(xx,grade+4.319,.409,.314,.191,.763,pale)
    }
    for(const n of side===f?[2.046,4.706]:[2.046,4.706,7.618]){
      const x=at(n)
      sash(side,patch,x,grade+10.846,1.211,1.769,2)
      trim(side,x,grade+12.958,.017,1.641,.301)
    }
    for(const dy of [.127,.573])side.box(at(1.126),grade+dy,.154,.876,.365,.301,stone)
  }
  cornerGallery(w,front,f,g,b)
  t(sign,[171,1,209,1,207,322,170,322],a,grade+1.587,.049,.683,5.863,{sx:3,sy:10,gain:1.041})
  t(corner,[403,76,509,101,510,257,395,237],a,roof-2.91,.048,1.214,1.882,
    {sx:9,sy:8,relief:(s,t)=>.179*arch(s)*arch(t)})
  t(corner,rect(411,1255,474,1356),a,grade+.072,.113,face.L+.082,1.298,{sx:2,sy:3})
  q(sign,[219,169,259,171,260,189,219,186],1.185,grade+3.664,.136,.711,.359,
    {sx:3,sy:1,gain:1.128})
  // West-facing palace doorway below a projecting stone balustrade.
  const x=f.L-8.195,low=f.grade(x)+.119,deck=grade+4.031
  p(door,[215,603,389,612,389,878,208,898],x,low,.1,1.913,deck-low-.763,{sx:3,sy:3,gain:1.07})
  for(const s of sides){
    const u=x+s*1.215
    column(f,u,low,.778,deck-low-.372,.234)
    w.block(...f.at(u,.758),.587,.714,f.yaw)
  }
  f.box(x,deck-.167,.624,3.648,.345,1.452,pale)
  trim(f,x,deck+.022,.938,3.19,.459)
  for(let j=0;j<10;j++){
    const u=x+(j-4.5)*.294
    f.column(u,deck+.331,1.23,.081,.146,.58,stone,7)
    f.column(u,deck+.707,1.23,.122,.078,.265,pale,7)
  }
  f.box(x,deck+.921,1.225,3.532,.145,.321,stone)
  sash(f,p,x,deck+.153,1.373,3.683,2)
  for(const n of [7.274,9.756,12.229]){
    const xx=f.L-n
    sash(f,p,xx,grade+9.737,1.312,3.728,2)
    trim(f,xx,grade+13.696,.036,1.693,.328)
  }
  const u=f.L-11.278
  opening(f,p,u,f.grade(u)+.113,1.473,false)
  greenBay(w,f,p,u,grade+4.614,2.369,2.438,.882,4)
  // Grey conduit, enamel signs and suspended lamp on the chamfer.
  f.box(f.L-1.107,grade+4.065,.207,.042,7.637,.057,iron)
  f.box(f.L-1.144,grade+3.164,.338,.051,.052,.489,iron)
  f.solid(f.L-1.144,grade+3.164,.601,new T.CircleGeometry(.296,18),0xf5ead1)
  f.solid(f.L-1.144,grade+3.164,.611,new T.CircleGeometry(.27,18),0xad352c)
  f.box(f.L-1.144,grade+3.164,.623,.369,.079,.022,0xf4eee5)
  face.box(a,grade+9.111,1.452,.042,.063,2.952,iron,0,-.297)
  face.column(a,grade+9.572,2.829,.056,.056,.508,iron,7)
  face.column(a,grade+9.324,2.829,.115,.35,.217,iron,10)
  face.ball(a,grade+9.137,2.829,.247,.236,.247,0xd2c9aa)
  // Old Bakery Street return. Continue the measured upper cornice over a
  // quieter sequence of tall openings in the adjoining theatre wing.
  for(const [i,x] of [7.681,10.754,13.941,17.028,20.113,22.875].entries()){
    opening(g,q,x,g.grade(x)+.098,1.678,i%3!==1)
    sash(g,q,x,grade+5.23,1.432,2.51,2)
    if(i>0){
      sash(g,q,x,grade+10.178,1.373,2.552)
      if(i===4)greenBay(w,g,q,x,grade+7.876,2.768,2.601,.832,4)
    }
  }
}

function lowerReturn(w,f,p,left,right,roof,n,office){
  const x=(left+right)/2,span=right-left,step=span/n,b=f.grade(x)
  trim(f,x,roof-.172,0,span,.426)
  trim(f,x,roof-.481,0,span,.285)
  trim(f,x,b+4.896,0,span,.258)
  for(const s of sides){
    const u=x+s*(span/2-.297),base=f.grade(u)
    f.box(u,(roof+base)/2,.097,.463,roof-base+.174,.262,pale)
    f.box(u,base+.113,.117,.602,.471,.274,stone)
  }
  for(let i=0;i<n;i++){
    const u=left+step*(i+.5),y=f.grade(u)+.127
    if(office&&i===n-1){
      f.box(u,y+1.851,.041,2.131,3.751,.116,pale)
      p(door,[501,644,599,650,613,826,505,845],u,y,.125,1.731,3.096,{sx:4,sy:3})
      p(door,[505,486,564,496,564,527,507,518],u,y+3.125,.131,1.722,.521,{sx:3,sy:2})
      f.box(u,y+3.104,.154,1.768,.061,.101,iron)
      f.box(u,y-.083,.191,2.054,.173,.472,pale)
      w.block(...f.at(u,.191),2.054,.465,f.yaw)
    }else if(!office&&(i===0||i===n-1))opening(f,p,u,y,1.627,true)
    else{
      sash(f,p,u,b+1.073,1.192,2.464,2)
      for(let j=-3;j<=3;j++)f.box(u+.161*j,b+2.246,.233,.031,2.523,.032,iron)
    }
    sash(f,p,u,b+5.863,1.325,2.738,2)
    const sill=roof-4.174
    sash(f,p,u,sill,1.221,2.572,office?2:0)
    if(office&&i===1){
      const h=b+5.714
      f.box(u,h-.085,.343,2.14,.127,.794,pale)
      for(let j=-5;j<=5;j++)f.box(u+j*.173,h+.437,.701,.026,.894,.026,iron)
      f.box(u,h+.885,.705,1.873,.049,.051,iron)
    }else if(!office&&i===1)greenBay(w,f,p,u,b+5.681,2.641,2.483,.839,4)
    else if(!office&&i===n-1)greenBay(w,f,p,u,sill-.116,2.611,2.769,.838,4)
  }
}
export function buildManoel(w,front){
  const f=front(A,B),g=front(B,C),grade=f.grade(gate)
  const low=Math.min(f.grade(0),f.grade(f.L),g.grade(g.L))-2.281
  const rear=u=>[E[0]+(C[0]-E[0])*u/f.L,E[1]+(C[1]-E[1])*u/f.L]
  const theatreRoof=grade+18.807,cornerRoof=f.grade(f.L)+15.402
  const northRoof=f.grade(start/2)+13.478
  volume(w,[A,f.at(start),rear(start),E],low,northRoof,stone)
  const wall=[f.at(start)]
  for(const offset of [-3.239,0,3.239]){
    const u=gate+offset,d=offset?-.381:-.648,a=offset?.914:1.1515
    const lintel=f.grade(u)+.119+(offset?2.807:3.154)+a+.137
    wall.push(f.at(u-a),f.at(u-a,d),f.at(u+a,d),f.at(u+a))
    f.box(u,(lintel+theatreRoof)*.5,d/2,2*a,theatreRoof-lintel,-d,pale)
  }
  volume(w,[...wall,f.at(end),rear(end),rear(start)],low,theatreRoof,pale)
  volume(w,[f.at(end),f.at(f.L-cut),g.at(cut),C,rear(end)],low,cornerRoof,stone)
  theatre(w,f,theatreRoof,grade)
  bonici(w,front,f,g,cornerRoof)
  lowerReturn(w,f,survey(w,f),0,start,northRoof,3,true)
  // Only the last 15 m of 540662217 face this street. Its existing solid
  // block and collision perimeter remain in the district builder.
  const j=front([511.54,-167.4],A),b=j.grade(j.L/2),roof=b+15.747
  j.box(j.L/2,b+6.673,-.361,j.L,18.121,.798,stone)
  lowerReturn(w,j,survey(w,j),0,j.L,roof,4,false)
}
