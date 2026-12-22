// Santa Luċija looking across the street, from Merchants to the St Paul
// return. Coordinates run down the slope. Floors are level within a room.
// The church wing comes to within 81 cm of the street line at u28.63–32.63.
import * as T from 'three'
import {annaWire as wire,annaFrame,annaPipe} from './annaStreet.js'
import {trim,consoleBracket,shopText as text,shutters} from './melitaShops.js'
import {surface,glass} from './storefront.js'
import {arc,crown,pediment} from './merchantsStone.js'
import {bowRail} from './saintPaulCorner.js'
import {pots} from './ursulaCentral.js'

export const luciaEastRoofs=[[0,16.24,19.94],[16.24,29.31,15.96],
  [29.31,35.47,12.16],[35.47,38.91,14.07],[38.91,44,12.2]]
export const luciaEastCuts=[
  [1.977,2.241,1.776,3.491],[4.068,1.17,.733,3.427],[6.622,2.748,2.589,3.361],
  [9.809,2.291,2.471,3.317],[13.738,2.093,2.525,3.507],
  [18.837,1.696,.715,2.577],[22.4,2.072,1.316,4.165],[26.483,1.706,.924,3.668],
  [30.542,1.51,.711,3.662],[34.266,1.401,.966,3.229],
  [37.174,2.878,2.313,2.939],[41.393,4.39,2.58,3.153]
]
const [az,house,grano,shoes,roll,notice,portal,chapel,fan,small,choc,cafe]=luciaEastCuts
const S=[-1,1],pi=Math.PI,stone='stone',old='dark',pale='light'
const black=0x18191c,iron=0x323335,ink=0x222328,mahogany=0x52271b,cream=0xe5d4b2,
  white=0xf1ead8,blue=0x164c72,navy=0x163c5f,sky=0x356a8b,patina=0x554233,
  blush=0xd6b699,brass=0xb59050,wine=0x662838,burgundy=0x401a26,teak=0x9b602e,
  ivory=0xe8ded1,linen=0xb7aa91,silver=0x99988e,bronze=0x805330,shale=0x48504f
const panes=[
  ['pn-prince',818,1096,[329,164,357,174,359,207,328,199]],
  ['mp-paul',3264,2448,[2392,1124,2558,1140,2615,1420,2434,1418]],
  ['pn-pawl',818,1096,[468,194,495,199,498,242,470,237]],
  ['mc-corner',487,730,[154,182,165,180,165,206,154,209]]]
const serif='bold 1em Georgia'
function profile(f,x,y,b,d=.274,m=pale){
  f.box(x,y-.068,d*.364,b-.04,.137,d*.763,stone)
  f.box(x,y+.021,d*.443,b+.031,.067,d,m)
}
function aperture(f,cut,r=0){
  const [x,b,d,h]=cut,v=f.grade(x)+h-r,y=f.grade(x-b/2)+.065,z=-d+.079
  f.box(x,y-.315,.041-d/2,b,.61,d+.207,stone)
  f.box(x,y-.029,.045-d/2,b+.036,.058,d+.231,'paving')
  if(r){
    const p=new T.Shape()
    p.moveTo(-b/2,r+.013)
    for(let j=0;j<=20;j++)p.lineTo(-b/2*Math.cos(j*pi/20),r*Math.sin(j*pi/20))
    p.lineTo(b/2,r+.013);p.closePath()
    f.solid(x,v,-d,new T.ExtrudeGeometry(p,{depth:d+.063,bevelEnabled:false}),stone)
    arc(f,x,v,.075,b,r,.141,.177,pale)
  }
  return {x,y,b,d,z,v,H:v-y}
}
function shop(f,cut,col,wall,back,r=0){
  const a=aperture(f,cut,r),{x,y,b,d,z,v,H}=a
  f.box(x,v-.042,-d/2,b,.081,d,wall)
  f.bar(x,y+H/2,z-.036,b,H,.072,back)
  for(const s of S){
    const u=x+s*(b/2-.042)
    f.bar(u,y+H/2,-d/2,.062,H,d-.011,wall)
    f.bar(u,y+.209,-d/2,.128,.418,d,bronze)
    f.bar(u,y+H/2,.07,.152,H,.21,col)
  }
  for(const k of [-.23,.23]){
    f.column(x+k*b,v-.087,-d*.39,.081,.071,.071,brass,8)
    f.ball(x+k*b,v-.132,-d*.39,.052,.025,.052,0xffe6aa,6)
  }
  return a
}
function tablet(f,x,y,n){
  f.bar(x,y,.146,.233,.143,.082,0x31436a)
  text(f,x,y,.191,.191,.126,n,'#fbf9f4',null,serif)
}
function door(f,cut,c,r=0,t=.431){
  const {x,y,b,z,v,H}=aperture(f,cut,r),height=H-(r?0:t)
  f.bar(x,y+height*.5,z-.039,b,height,.081,c)
  for(const s of S){
    const u=x+s*b*.244
    for(const [a,k] of [[.174,.229],[.57,.472],[.889,.103]]){
      trim(f,u,y+height*a,z+.024,b*.372,k*height,.045,c)
      trim(f,u,y+height*a,z+.049,b*.372-.068,k*height-.066,.017,c)
    }
    f.ball(u,y+height*.605,z+.074,.057,.059,.039,brass,7)
    f.solid(u,y+height*.573,z+.088,new T.TorusGeometry(.064,.012,4,12),brass)
    f.box(x+s*(b*.5+.083),y+H/2,.08,.17,H,.174,pale)
  }
  f.bar(x,y+height/2,z+.028,.046,height,.053,c)
  f.bar(x,y+.946,z+.063,.216,.074,.056,brass)
  const fy=y+height
  f.bar(x,fy-.021,z+.016,b,.109,.086,c)
  if(!r){
    f.bar(x,v-t/2,z,b,t,.076,ink)
    for(let j=-2;j<=2;j++)for(const s of S){
      const u=x+j*b/5,p=b/10*s
      wire(f,[[u,fy,z+.062],[u+p*.795,fy+t*.405,z+.062],[u+p*.784,fy+t*.789,z+.062],
        [u+p*.227,fy+t*.736,z+.062],[u+p*.32,fy+t*.521,z+.062],[u+p*.565,fy+t*.575,z+.062]],.013,linen,9)
    }
    profile(f,x,v+.11,b+.422,.254)
  }else{
    f.solid(x,v,z,new T.CircleGeometry(1,21,0,pi).scale(b*.498,r,1),black)
    for(let j=1;j<=9;j++){
      const a=pi*j/10,dx=b*.494*Math.cos(a),dy=r*Math.sin(a)
      f.bar(x+dx*.5,v+dy*.5,z+.075,.02,Math.hypot(dx,dy),.022,linen,-Math.atan2(dx,dy))
    }
    arc(f,x,v,z+.049,b-.172,r-.081,.084,.098,c)
  }
}
function blind(f,x,y,b,d,c){
  const t=.416,L=d/Math.cos(t),v=y-d*Math.tan(t)
  f.bar(x,(y+v)/2,d/2,b,.056,L,c,0,t)
  f.bar(x,v,d,b+.042,.131,.062,c)
  for(const s of S){
    f.bar(x+s*(b/2-.055),v-.174,d/2,.025,.035,d*1.076,black,0,-.352)
    f.bar(x+s*(b/2-.056),v-.354,.074,.093,.28,.122,black)
  }
}
function board(f,x,y,d,b,h,c,label,fg,font=serif){
  f.bar(x,y,d,b,h,.144,c)
  trim(f,x,y,d+.082,b-.021,h-.017,.044,c)
  text(f,x,y,d+.091,b*.883,h*.714,label,fg,null,font)
}
function bottle(f,x,y,z,col,k){
  const t=.204+.029*(k%4),r=.037+.009*(k%3)
  f.column(x,y+t*.397,z,r*.865,r,t*.79,col,6)
  f.column(x,y+t*.814,z,.018,r,t*.132,col,6)
  f.column(x,y+t*.948,z,.019,.02,t*.199,brass,6)
  f.bar(x,y+t*.381,z+r*.891,r*1.46,t*.304,.011,[white,blush,0xb78246][k%3])
}
function coins(f,x,y,d){
  for(let j=0;j<2;j++){
    f.solid(x+j*.097,y,d+.013*j,new T.CircleGeometry(.082,13),brass)
    f.solid(x+j*.097,y,d+.014*j+.002,new T.TorusGeometry(.07,.005,4,13),0xe7be72)
  }
}
// A. Azzopardi's painted case and the smaller black GRANO arch below it
// are separate signs. The original fan of faded gold lettering survives.
function aperitivo(f){
  const {x,y,b,d,z,v}=shop(f,grano,ink,0x463429,0x32241c)
  surface(f,'enoteca',x,y+.31,z+.018,b-.138,2.624)
  f.bar(x,y+.512,-1.99,b-.17,.992,.498,0x553f30)
  f.bar(x,y+1.024,-1.968,b-.123,.066,.59,0xa5815b)
  for(const s of S){
    const u=x+s*1.053
    f.bar(u,y+1.248,-.277,.589,2.501,.118,black)
    for(let j=0;j<5;j++){
      const h=y+.286+.42*j
      f.bar(u,h,-.016,.623,.046,.527,patina)
      for(let i=-1;i<=1;i++)bottle(f,u+i*.164,h+.024,.063,
        [0x605b2c,0x903b1d,0x344337,0xc29350][(i+2*j+(s===1?2:1))%4],j+1+i)
    }
    for(const m of S)f.bar(u+m*.315,y+1.333,.166,.075,2.66,.165,ink)
    glass(f.w,f,u,y+.079,.184,.566,2.34)
    f.bar(u,y+2.541,.165,.642,.571,.139,black)
    text(f,u,y+2.715,.243,.557,.112,s<0?'GOLD & SILVER':'ANTIQUE','#c59e63',null,serif)
    text(f,u,y+2.585,.245,.506,.107,s<0?'ESTABLISHED':'JEWELLERY','#c59e63',null,serif)
    if(s<0)coins(f,u-.047,y+2.404,.247)
    else for(const a of S)f.bar(u,y+2.399,.247,.233,.069,.012,brass,a*pi*.25)
    f.bar(x+s*.616,y+1.217,.049,.031,.713,.061,brass)
    f.bar(x+s*.641,y+1.217,-.012,.02,2.198,.034,brass)
  }
  glass(f.w,f,x,y+.134,-.041,1.423,2.119)
  // Shallow barrel canopy over the black arch.
  f.solid(x,y+2.287,.167,new T.CircleGeometry(1,24,0,pi).scale(.758,.537,1),black)
  arc(f,x,y+2.287,.107,1.448,.459,.082,.234,black)
  text(f,x,y+2.423,.192,.947,.273,'G R A N O','#fcfbf5')
  f.bar(x,v-.07,.026,b+.167,.713,.245,ink)
  arc(f,x,v+.274,.112,b+.058,.119,.049,.22,ink)
  for(const s of S)f.bar(x,v+.299,.127,b*.52,.135,.111,ink,-s*.074)
  trim(f,x,v-.026,.169,b-.022,.494,.041,black)
  text(f,x,v-.013,.198,2.489,.344,'A.  AZZOPARDI','#ddbe85',null,'1em Georgia')
  blind(f,x,v-.303,b+.223,1.347,0xc79766)
  for(const s of S)f.bar(x+s*.521,y+2.266,-1.319,.262,.064,.248,0xe5ac63)
}
function boutique(f){
  const {x,y,b,z,v,H}=shop(f,az,black,0x705b3c,0x493a30)
  for(const s of S){
    const u=x+s*.736
    surface(f,s<0?'rings':'jeweller',u,y+.324,z+.185,.642,2.017)
    trim(f,u,y+1.335,z+.204,.695,2.083,.062,brass)
    f.bar(u,y+.378,-.493,.609,.729,.943,0x50352b)
    f.bar(u,y+.747,-.514,.646,.05,1.014,brass)
    glass(f.w,f,u,y+.747,-.056,.64,1.271)
  }
  f.bar(x,v-.188,.159,b+.238,.632,.144,0x221f22)
  trim(f,x,v-.188,.243,b+.132,.571,.041,black)
  surface(f,['slp-corner',717,960,[464,802,589,817,585,853,462,845]],x,v-.439,.251,b-.042,.501)
  blind(f,x,v-.539,b+.108,1.067,0x155e81)
  f.bar(x,v-.867,.047,b-.034,.326,.096,0x252934)
  f.bar(x,y+H*.37,z+.145,.115,H*.742,.17,black)
  door(f,house,0xc7b89d)
  tablet(f,house[0],f.grade(house[0])+3.725,'167')
  const a=shop(f,shoes,teak,0xc39053,0x864322)
  board(f,a.x,a.v-.013,.135,a.b+.184,.467,0x253879,'Marquis de Vissac','#f8f5ee','italic 1em Georgia')
  for(const s of S){
    f.bar(a.x+s*1.038,a.y+1.475,.038,.124,2.923,.201,teak)
    for(let k=0;k<5;k++){
      const u=a.x+s*.781,Y=a.y+.369+k*.409
      f.bar(u,Y,-.873,.493,.054,1.668,0xd2b68b)
      for(let j=0;j<3;j++){
        const d=-.264-.497*j
        for(const t of S){
          const q=u+t*.082
          f.ball(q,Y+.056,d,.077,.034,.158,cream,6)
          f.ball(q,Y+.099,d+.061,.074,.063,.103,[wine,0x294e63,0xb5a273,0xb66c39][(k+j)%4],6)
        }
      }
    }
  }
  for(let i=0;i<6;i++){
    const u=a.x+(i-2.5)*.308
    f.bar(u,a.y+1.794,a.z+.122,.264,1.391,.111,[blue,teak,wine,linen,0x6c6047,ivory][i])
    f.bar(u,a.y+1.53,a.z+.186,.025,.835,.016,0xcdae7f)
  }
  f.bar(a.x,a.y+2.518,a.z+.102,a.b-.106,.079,.279,patina)
  glass(f.w,f,a.x,a.y+.132,-.087,a.b-.226,a.H-.54)
}
function iceCream(f){
  const peach=0xe69577,mint=0x57bfaa
  const {x,b,y,v,z}=shop(f,roll,0xf0ded3,peach,mint,.617)
  f.solid(x,v,-.047,new T.CircleGeometry(1,17,0,pi).scale(b*.49,.615,1),0xbacab5)
  arc(f,x,v,.106,b-.155,.536,.098,.16,ivory)
  for(let j=1;j<=6;j++){
    const a=pi*j/7,dx=b*.433*Math.cos(a),dy=.537*Math.sin(a)
    f.bar(x+.5*dx,v+.5*dy,.044,.029,Math.hypot(dx,dy),.04,iron,-Math.atan2(dx,dy))
  }
  f.bar(x,v,.048,b,.108,.156,ivory)
  f.bar(x,y+.567,-1.684,b-.094,1.11,.735,mint)
  f.bar(x,y+1.134,-1.684,b-.077,.064,.766,silver)
  f.bar(x-.557,y+.577,-1.3,.8,.986,.05,peach)
  for(const s of S){
    const u=x+s*.457
    f.solid(u,y+1.174,-1.625,new T.CylinderGeometry(.276,.276,.034,18),0x56595c)
    f.bar(u,y+1.42,-1.411,.853,.022,.017,silver)
  }
  glass(f.w,f,x,y+1.144,-1.418,b-.176,.348)
  for(let j=0;j<5;j++){
    const u=x+(j-2)*.368
    f.bar(u,y+2.237,-1.792,.357,.463,.038,[0xe78652,0xa74460,0xf380a0,0xae475b,0xc2528a][j])
    f.solid(u,y+2.208,-1.765,new T.CircleGeometry(.107,8),0xeab07a)
    f.bar(u,y+2.127,-1.751,.103,.075,.023,0xeae0d2)
    f.bar(u,y+2.398,-1.752,.244,.023,.028,white)
  }
  for(let j=0;j<6;j++)f.bar(x-.745+j*.295,y+.956,z+.058,.19,1.714,.107,j%2?0xe9cb98:peach)
  const q=x-.964,h=y+2.77
  f.bar(q,h+.371,.635,.037,.039,1.271,black)
  f.bar(q,h,.777,.093,.607,.982,patina)
  for(const s of S){
    f.bar(q+s*.047,h,.777,.024,.529,.913,0x3a928c)
    text(f,q+s*.064,h+.049,.777,.857,.258,'Roll & Chill','#fffbeb',null,'italic 1em Georgia',s*pi/2)
    text(f,q+s*.064,h-.133,.777,.851,.071,'ROLLED ICE CREAM & MORE','#fffaed',null,serif,s*pi/2)
  }
  wire(f,[[q,h+.37,.268],[q,h+.59,.623],[q,h+.362,.858],[q,h+.562,1.067],
    [q,h+.432,1.123],[q,h+.422,1.051]],.019,black,12)
}

// A separate mesh follows each silhouette. Use the frontal proofs only
// for reliefs and casework, never to flatten the doorway onto the wall.
function contour(f,key,W,H,points,x,y,z,b,h,t,m){
  const X=points.map(p=>p[0]),Y=points.map(p=>p[1])
  const l=Math.min(...X),r=Math.max(...X),a=Math.min(...Y),v=Math.max(...Y)
  const shape=new T.Shape(points.map(([u,w])=>new T.Vector2(((u-l)/(r-l)-.5)*b,(v-w)/(v-a)*h)))
  const body=new T.ExtrudeGeometry(shape,{depth:t,bevelEnabled:false})
  f.solid(x,y,z,body,m)
  const g=new T.ShapeGeometry(shape),{uv,position}=g.attributes
  for(let i=0;i<position.count;i++){
    const p=position.getX(i)/b+.5,q=position.getY(i)/h
    uv.setXY(i,(l+(r-l)*p)/W,1-(v-(v-a)*q)/H)
    position.setZ(i,.004+.053*Math.sin(p*pi)*Math.sin(q*pi))
  }
  g.computeVertexNormals();f.solid(x,y,z+t,g,key)
}
function paul(f,x,y){
  const a=y+6.94
  f.box(x,a+.969,.051,3.127,3.038,.11,old)
  // Plain and plum-coloured panes around an inset, leaded fan.
  for(const s of S){
    f.box(x+s*1.536,a+1.029,.13,.181,3.133,.296,stone)
    f.bar(x+s*1.429,a+.998,.162,.037,2.999,.069,linen)
    for(let i=0;i<7;i++)f.ball(x+s*1.548,a-.357+.426*i,.309,.042,.042,.04,white,6)
  }
  f.bar(x,a+.951,.112,2.834,2.961,.057,0x948d83)
  f.bar(x,a+.576,.157,2.826,.307,.045,0x644744)
  for(const s of S)f.bar(x+s*1.182,a+.961,.141,.431,2.925,.021,0x745345)
  for(const s of S)f.bar(x+s*.96,a+.96,.189,.028,2.967,.042,cream)
  for(const j of [.411,.743,2.025])f.bar(x,a+j,.19,2.882,.038,.044,linen)
  wire(f,[[x-.96,a+2,.201],[x,a+1.613,.201],[x+.96,a+2,.201]],.023,cream,14)
  arc(f,x,a+2.428,.161,2.866,.212,.148,.351,stone)
  arc(f,x,a+2.491,.207,3.249,.232,.109,.459,pale)
  profile(f,x,a-.515,3.246,.422)
  f.box(x,a-.256,.334,1.203,.522,.695,pale)
  surface(f,['slp-statue',900,600,[380,545,507,545,514,592,375,592]],x,a-.469,.688,1.009,.389)
  f.box(x,a+.012,.426,1.474,.129,.869,pale)
  // Keep the raised hand and the separate rays of the halo distinct.
  contour(f,'slp-statue',900,600,[[383,493],[384,478],[401,474],[408,441],[422,420],
    [410,383],[414,359],[402,339],[387,305],[379,282],[371,268],[373,251],[382,248],
    [395,263],[395,279],[426,315],[438,314],[434,296],[441,286],[461,285],[470,296],
    [466,316],[487,324],[506,344],[520,340],[526,351],[522,383],[505,397],[511,442],
    [494,461],[498,488],[528,498],[381,498]],x,a+.078,.343,1.371,2.199,.307,0xebdec7)
  for(let j=-4;j<=4;j++){
    const t=j*.358
    f.bar(x+.227*Math.sin(t),a+1.795+.227*Math.cos(t),.62,.036,.198,.023,bronze,-t)
  }
  for(const s of S)for(let j=1;j<3;j++)f.ball(x+s*j*.335,a+.114,.776,.042,.057,.045,white,5)
}
function oculus(f,x,y){
  f.solid(x,y,.157,new T.CircleGeometry(.823,28),0x392e25)
  for(const s of S)for(let i=-4;i<=4;i++){
    const k=i*.186,t=s*.583
    f.bar(x+k*Math.cos(t),y+k*Math.sin(t),.192,.026,2*Math.sqrt(.812**2-k*k),.028,linen,t)
  }
  for(const [r,t,z,m] of [[.937,.147,.182,pale],[.848,.042,.343,cream],[1.073,.059,.172,stone]])
    f.solid(x,y,z,new T.TorusGeometry(r,t,6,24),m)
  profile(f,x,y-1.103,2.605,.417)
  arc(f,x,y+.637,.143,2.138,.61,.153,.311,pale)
  arc(f,x,y+.763,.174,2.29,.589,.061,.38,stone)
}
function sidePortal(f){
  const {x,y,b,v,z,H}=aperture(f,portal,1.017)
  const pink=0xc0987e,ash=0xddd2bf
  // The limewash ends under the statue. Follow the jambs and heads so it
  // cannot close a doorway, including the high side of a sloping sill.
  const band=y+6.05
  let l=16.298
  for(const [u,B,,h]of [notice,portal,chapel]){
    const e=u-B/2,start=f.grade(e)-1.302,t=f.grade(u)+h
    f.box((l+e)*.5,(start+band)*.5,.008,e-l,band-start,.022,0xe0d4bc)
    f.box(u,(t+band)*.5,.008,B,band-t,.022,0xe0d4bc)
    l=e+B
  }
  const start=f.grade(29.31)-.414
  f.box((l+29.31)*.5,(start+band)*.5,.008,29.31-l,band-start,.022,0xe0d4bc)
  wire(f,[[16.19,band+.06,.089],[18.376,band-.011,.075],[21.64,band+.134,.103],
    [23.721,band+.015,.087],[28.734,band+.053,.074],[29.29,band+.347,.179]],.029,iron,13)
  f.box(29.251,band+.461,.068,.192,15.613,.195,stone)
  f.bar(x,y+H/2,z-.034,b,H,.077,mahogany)
  // The panel joints and both lion-head knockers correspond to Vincentz 02.
  surface(f,['slp-door',640,960,[238,506,426,506,426,818,237,818]],x,y,z+.011,b,H)
  for(const s of S){
    const u=x+s*.479
    for(const [a,t] of [[.227,.218],[.527,.338],[.803,.157]])trim(f,u,y+a*H,z+.022,.741,t*H,.023,0x572b1c)
    f.solid(u,y+H*.503,z+.075,new T.TorusGeometry(.091,.02,5,15),0x342c23)
    f.ball(u,y+H*.534,z+.078,.069,.076,.067,black,7)
    const l=x+s*1.327
    f.box(l,y+H*.5,.161,.61,H,.365,pink)
    f.box(l,y+.136,.163,.821,.64,.361,blush)
    f.box(l,y+.497,.174,.741,.158,.363,stone)
    for(const a of [-.105,.006,.109])f.box(l,v+a,.197,.768,.104,.554,a<0?stone:blush)
    f.box(l,v+.785,.205,.414,1.566,.465,pink)
    consoleBracket(f,l,v+1.505,.657,.393,1.332,true)
    surface(f,['slp-door',640,960,[163,380,208,380,209,495,163,495]],l,v+.199,.672,.431,1.183,
      (p,k)=>.072*Math.sin(p*pi)*Math.sin(k*3*pi))
    profile(f,l,v+1.595,.991,.736)
    arc(f,l,v+1.67,.233,.819,.295,.114,.498,pale)
    f.solid(l-s*.274,v+1.883,.58,new T.TorusGeometry(.118,.039,6,14),blush)
  }
  f.solid(x,v,z,new T.CircleGeometry(1,20,0,pi).scale(b/2,1.016,1),black)
  surface(f,['slp-door',640,960,[241,415,428,415,427,503,240,503]],x,v,z+.012,b,.995,null,.974)
  arc(f,x,v,.172,b,1.016,.261,.477,blush)
  arc(f,x,v,.385,b+.309,1.174,.06,.116,stone)
  for(let j=0;j<=8;j++){
    const a=pi*j/8
    f.ball(x+1.196*Math.cos(a),v+1.183*Math.sin(a),.458,.041,.045,.04,white,6)
  }
  profile(f,x,v+1.447,2.591,.427)
  pediment(f,x,v+1.945,2.022,.363,true,.23)
  contour(f,'slp-crest',900,600,[[193,300],[241,269],[325,311],[322,269],[349,238],[395,248],
    [407,215],[392,202],[414,184],[450,166],[521,196],[506,221],[513,253],[558,234],[594,247],
    [603,284],[692,277],[701,302],[607,367],[559,358],[543,413],[469,417],[466,469],[444,471],
    [440,416],[375,417],[337,378],[303,345]],x,v+1.298,.476,1.623,.929,.115,pale)
  paul(f,x,y)
  for(const [cut,s] of [[notice,-1],[chapel,1]]){
    const a=aperture(f,cut),U=x+3.436*s
    f.box(a.x,a.y+a.H/2,a.z+.028,a.b,a.H,.133,ash)
    for(const j of S)f.box(a.x+j*(a.b/2+.073),a.y+a.H/2,.055,.149,a.H,.154,pale)
    const m=s<0?a.x:a.x+.31,Y=s<0?a.y+1.33:a.y+.729,w=s<0?1.093:.803
    f.bar(m,Y,a.z+.109,w,.907,.04,0x453e33)
    for(let j=-3;j<=3;j++)f.bar(m+j*w*.139,Y,a.z+.155,.023,.941,.024,linen)
    for(const t of S)f.bar(m,Y+t*.172,a.z+.149,w,.029,.039,linen)
    oculus(f,U,v+.981)
    profile(f,U,v-.208,2.876,.443)
    const hi=v-.323
    if(a.v<hi)f.box(a.x,(a.v+hi)/2,.032,a.b+.326,hi-a.v,.087,ash)
    if(s<0){
      f.bar(m,a.y+1.968,a.z+.189,1.269,.949,.102,mahogany)
      surface(f,['slp-facade',631,960,[48,652,89,633,89,706,46,718]],m,a.y+1.558,a.z+.245,1.152,.819)
    }
  }
  const pl=28.196,g=f.grade(pl)
  // The downgoing tread reveals a tall solid plinth below the second grille.
  f.box(chapel[0],f.grade(chapel[0])-.282,.021,1.972,1.026,.099,ash)
  for(const side of S)for(const off of [.044,.098])
    f.box(chapel[0]+side*(chapel[1]*.5+off),g+1.496,.126,.024,2.612,.112,pale)
  f.box(pl,g+1.851,.138,.891,.813,.109,0xd8d5cb)
  surface(f,['slp-plaque',900,600,[268,123,643,124,647,475,273,476]],pl,g+1.451,.195,.876,.814)
  const u=28.655
  f.bar(u,g+4.509,.452,.047,1.357,.048,silver,0,.779)
  f.ball(u,g+4.965,.957,.195,.13,.325,silver,9)
  f.ball(u,g+4.903,.944,.171,.092,.291,white,8)
  for(const s of S)f.box(x+s*.909,y+12.648,.069,.153,2.257,.202,pale)
  f.bar(x,y+12.624,.063,1.676,2.106,.079,0xbdbaa6)
  trim(f,x,y+12.624,.142,1.57,2.047,.067,linen)
  for(const t of [-1,0,1])f.bar(x,y+12.624+t*.439,.156,1.485,.021,.061,ivory)
  profile(f,x,y+11.496,2.196,.374)
  profile(f,x,y+13.837,2.128,.361)
  // Projecting arrow sign and papal colours in the St Lucia Street view.
  const U=29.127,h=f.grade(U)+3.345
  f.bar(U,h+.475,.763,.052,.054,1.535,ivory)
  f.bar(U,h,1.012,.102,.873,.933,0xab5129)
  for(const s of S){
    const turn=pi/2*s
    for(const [n,label]of ['ST PAUL’S','SHIPWRECK','CHURCH'].entries())
      text(f,U+s*.056,h+.235-.232*n,1.012,.779,.203,label,'#fff0d1',null,serif,turn)
  }
  wire(f,[[U,h+.546,.062],[U,h+1.969,1.431],[U,h+2.601,2.148]],.028,ivory,5)
  for(const c of [0,1]){
    const p=[],tri=[]
    for(let j=0;j<=6;j++)for(let i=0;i<=3;i++){
      const a=(c+i/3)*.5,k=j/6
      p.push(-.131*Math.sin(a*pi*2+k*3)-.075*k,2.593-a*.977-1.478*k+.083*Math.sin(pi*a),2.136-a*1.039+.038*k)
      if(i&&j){const m=4*j+i;tri.push(m-5,m-4,m,m-5,m,m-1)}
    }
    const geom=new T.BufferGeometry()
    geom.setAttribute('position',new T.Float32BufferAttribute(p,3));geom.setIndex(tri);geom.computeVertexNormals()
    const back=geom.clone();back.setIndex(tri.slice().reverse());back.computeVertexNormals()
    f.solid(U,h,0,geom,c?white:0xe7bf37)
    f.solid(U,h,0,back,c?white:0xe7bf37)
  }
}

// The narrow window and the broad café have separate thresholds. The
// gold edges sit outside the glass. The white shop mark floats on the pane.
function scotland(f,cut){
  const smallCase=cut===choc
  const {x,y,v,b,z,d,H}=shop(f,cut,blue,0xe0cead,0x9e8260)
  const y1=y+1.541
  for(const s of S){
    const u=x+s*(b/2+.013)
    f.bar(u,(v+y)/2,.095,.212,H,.216,blue)
    trim(f,u,(v+y)/2,.21,.143,H-.124,.021,sky)
    f.bar(u-s*.139,(v+y)/2,.098,.058,H,.147,brass)
    f.bar(u-s*.135,y+.083,.123,.097,.221,.173,brass)
    const l=y+2.325
    f.bar(u,l,.297,.043,.047,.283,black)
    f.column(u,l,.338,.086,.052,.267,0xffdda1,4)
    f.column(u,l+.167,.338,.021,.114,.069,black,4)
    f.ball(u,l-.151,.338,.045,.052,.048,black,5)
    for(const t of S)f.bar(u+t*.069,l,.338,.013,.276,.014,black,-t*.134)
  }
  f.bar(x,(v+y)/2,z+.036,b-.152,H-.12,.064,0x714b36)
  for(let j=0;j<4;j++){
    const level=y+.849+j*.377
    f.bar(x,level,z+.16,b-.201,.052,.279,ink)
    const N=smallCase?6:10
    for(let i=0;i<N;i++){
      const u=x+(b-.412)*((i+.5)/N-.5),above=.137+.062*((i+j*11)%3)
      f.bar(u,level+above/2,z+.155,(b-.732)/N,above,.151,
        [0x202c49,0xb68062,0x982630,0xb5a274,0x4b6151][(i+j*2)%5])
      f.bar(u,level+above*.486,z+.235,.061,.067,.012,cream)
      if(i%3===1)f.bar(u,level+above*.578,z+.238,.211,.017,.009,brass)
    }
  }
  // Ribbed counter, glazed refrigerator and staggered trays of pastries.
  const w=b-(smallCase?.357:1.128),X=x+(smallCase?0:.392),front=-d*.598
  f.bar(X,y+.407,front-.348,w,.806,.741,smallCase?bronze:blue)
  for(let j=0;j<21;j++)f.bar(X+((j+.5)/21-.5)*w,y+.41,front+.033,.029,.734,.054,smallCase?teak:sky)
  for(let j=0;j<3;j++){
    const W=w-.16,Y=y+.824+j*.231
    f.bar(X,Y,front-.296,w+.023,.038,.696,j?brass:cream)
    if(j===2)break
    for(let i=0;i<4;i++){
      const u=X+((i+.5)/4-.5)*W
      f.bar(u,Y+.048,front-.248,W/4-.031,.061,.439,0x472e21)
      if((i+j)%3===0){
        surface(f,'pastizzi',u,Y+.087,front-.024,W*.243,.109)
      }else for(let k=-1;k<=1;k++){
        f.column(u+k*W*.063,Y+.107,front-.139,.062,.073,.066,(k+i)%2?0xa66a37:0x572b22,7)
        f.ball(u+k*W*.063,Y+.146,front-.139,.047,.026,.049,(i+j)%2?0xefc891:0xb04135,6)
      }
      f.bar(u+.072,Y+.043,front+.017,.127,.082,.019,white,0,-.22)
    }
  }
  glass(f.w,f,X,y+.837,front+.022,w,.472)
  for(const s of S)f.bar(X+s*w*.49,y+1.06,front+.019,.023,.488,.027,brass)
  for(let j=0;j<2;j++){
    const X1=X+(j-.5)*w*.549
    const lampY=v-.677
    f.column(X1,v-.264,-1.117,.014,.014,.577,brass)
    for(let k=0;k<12;k++){
      const a=pi*k/6
      wire(f,[[X1,lampY-.15,-1.117],[X1+.177*Math.cos(a),lampY-.078,-1.117+.177*Math.sin(a)],
        [X1+.267*Math.cos(a),lampY+.132,-1.117+.267*Math.sin(a)]],.017,brass,5)
    }
    f.ball(X1,lampY-.055,-1.117,.108,.088,.106,0xffda99)
  }
  const door=smallCase?0:1.014
  glass(f.w,f,x+door/2,y+.068,.048,b-.286-door,H-.182)
  f.bar(x+door/2,y+.116,.048,b-.22-door,.213,.084,brass)
  f.bar(x+door/2,v-.037,.072,b-.171-door,.085,.14,brass)
  if(!smallCase){
    // Door is folded back along the left-hand reveal.
    const p=x-b/2+door+.109
    f.bar(p,y+H/2,.102,.052,H,.117,brass)
    f.bar(x-b*.5+.167,y+1.384,-.903,.033,2.602,.043,brass)
    f.bar(x-b*.5+.224,y+1.131,-.867,.073,.513,.022,brass)
    f.bar(x+.847,y+H/2,.083,.039,H,.068,brass)
  }
  const u=x+(smallCase?-.934:1.419),M=smallCase?.826:1
  text(f,u,y1+.314,.08,.923*M,.094,'EXQUISITE   CHOCOLATE','#f6e8c9',null,serif)
  text(f,u,y1+.104,.078,.922*M,.266,'Sunday ᴵᴺ','#fff5db',null,'1em Georgia')
  text(f,u,y1-.099,.078,.996*M,.271,'Scotland','#fff3d8',null,'1em Georgia')
  text(f,u,y1-.322,.078,.867*M,.069,'MADE FOR IDLE HANDS','#f7e7c4')
  f.bar(x,v+.145,.219,b+.332,.401,.516,blue)
  for(const t of [-.064,.319])f.bar(x,v+t,.472,b+.369,.053,.118,sky)
  for(let j=0;j<7;j++)f.bar(x+(j-3)*b*.133,v-.091,.243,.196,.025,.267,navy)
  if(smallCase){
    text(f,x,v+.135,.484,2.313,.241,'EXQUISITE  CHOCOLATE')
    const u=x-b/2+.068,Y=v+.974
    f.bar(u,Y+.308,.619,.056,.059,1.231,navy)
    f.bar(u,Y,.747,.113,.612,.973,navy)
    for(const s of S){
      text(f,u+s*.062,Y+.074,.749,.56,.169,'Sunday ᴵᴺ','#efe9d6',null,'1em Georgia',s*pi/2)
      text(f,u+s*.062,Y-.048,.749,.627,.171,'Scotland','#efe9d6',null,'1em Georgia',s*pi/2)
      text(f,u+s*.062,Y-.191,.749,.557,.063,'EST. 2017','#efe9d6',null,serif,s*pi/2)
    }
  }else{
    for(const [i,n] of ['COFFEE','ICE CREAM','CAKES'].entries())
      text(f,x+(i-1)*b*.318,v+.135,.485,i===1?.931:.692,.243,n)
    f.bar(x,v+.701,.186,b+.282,.729,.461,navy)
    for(let i=0;i<4;i++){
      const u=x+(i-1.5)*(b+.251)/4
      trim(f,u,v+.72,.448,(b+.232)/4-.032,.684,.052,blue)
      for(let j=-4;j<=4;j++)f.bar(u,v+.72+j*.067,.467,(b+.223)/4-.084,.031,.062,sky,0,.395)
    }
    f.bar(x,v+1.104,.236,b+.427,.092,.621,blue)
  }
}

function windowAt(f,x,y,b,h,c,style='sash'){
  const r=style==='arch'?b*.474:0
  f.box(x,y+(h-r)/2,.054,b+.131,h-r+.104,.128,old)
  if(r){
    f.solid(x,y+h-r,.112,new T.CircleGeometry(1,18,0,pi).scale(b*.487,r,1),0x4b5454)
    arc(f,x,y+h-r,.087,b,r,.153,.201,pale)
    arc(f,x,y+h-r,.156,b-.112,r-.05,.065,.092,c)
  }
  surface(f,panes[Math.floor(x*9+71)%4],x,y,.124,b-.017,h,null,r)
  glass(f.w,f,x,y,.145,b-.02,h-r)
  trim(f,x,y+(h-r)*.5,.165,b-.048,h-r-.035,.062,c)
  for(const s of S)f.box(x+s*(b*.5+.078),y+(h-r)*.5,.08,.17,h-r+.125,.17,pale)
  f.bar(x,y+h*.49,.186,.055,h,.078,c)
  if(style!=='arch')for(const k of [.271,.519,.756])f.bar(x,y+h*k,.176,b,.04,.074,c)
  if(style==='closed'||style==='open')shutters(f,x,y,.233,b,h,c,style==='open')
  profile(f,x,y-.017,b+.437,.254)
  if(!r)profile(f,x,y+h+.124,b+.388,.277)
}
function rail(f,x,y,b,c,d,n=2,ornate=false){
  f.box(x,y-.117,d*.45,b+.11,.215,d+.191,pale)
  for(const k of [.042,.844,.951])f.bar(x,y+k,d,b+.035,.031,.034,c)
  const cnt=Math.ceil(b/.171)
  for(let i=0;i<=cnt;i++){
    const u=x+(i/cnt-.5)*b
    f.bar(u,y+.492,d,.022,.924,.027,c)
    if(ornate&&i!==cnt&&i%2===0)
      wire(f,[[u,y+.902,d],[u+.166,y+.086,d],[u+.312,y+.862,d]],.01,c,4)
  }
  for(const s of S){
    for(const k of [.061,.926])f.bar(x+s*b/2,y+k,d*.49,.037,.043,d,c)
    for(let z=.16;z<d;z+=.141)f.bar(x+s*b/2,y+.48,z,.022,.898,.021,c)
  }
  if(n)for(let i=0;i<n;i++)consoleBracket(f,x+(i/(n-1)-.5)*(b-.447),y-.206,d*.917,.261,d*.764,true)
}
// The central apron is longer than the side panels. The case returns have
// their own glass, raised quoin strips and a small upper ventilator.
function caseAt(f,x,y,b,h,c,n,d=.918,ends=S){
  const w=b/n,H=h*.287,v=h*.804
  f.bar(x,y+H*.5,d*.5,b,H,d,c)
  f.bar(x,y+(H+h)*.5,d*.517,b,h-H,.921*d,0x41403c)
  for(const [a,t] of [[-.372,.217],[0,.476],[.372,.217]]){
    const u=x+b*a
    trim(f,u,y+H*.49,d+.038,b*t,H-.184,.039,c)
    trim(f,u,y+H*.49,d+.072,b*t-.101,H-.294,.04,c===wine?burgundy:linen)
    for(const s of S)f.ball(u+s*b*t*.273,y+H*.491,d+.117,.027,.026,.027,bronze,6)
  }
  for(let i=0;i<n;i++){
    const u=x+(i-(n-1)/2)*w
    surface(f,panes[(i+1)%4],u,y+H,d-.012,w-.016,h-H)
    for(const a of S)f.bar(u+a*.46*w,y+(v+H)/2,d+.032,.039,v-H,.062,c)
  }
  glass(f.w,f,x,y+H,d+.009,b,h-H)
  for(let j=0;j<=n;j++)f.bar(x+(j/n-.5)*b,y+.5*(H+h),d+.041,.069,h-H,.087,c)
  for(const a of ends){
    const U=x+a*b/2
    f.bar(U,y+H/2,d/2,.043,H,d,c)
    f.bar(U,y+(H+h)/2,d/2,.044,h-H,d,0x435052)
    for(const t of [.045,.907])f.bar(U+a*.034,y+h/2,d*t,.072,h,.068,c)
    for(const t of [.103,H-.084,v])f.bar(U+a*.042,y+t,d/2,.083,.048,d,c)
  }
  for(const [a,t,p,k]of [[0,.075,.118,c],[H-.023,.101,.137,c],[H+.056,.051,.194,c],
    [v,.051,.109,c],[h,.128,.156,c],[h+.107,.068,.226,c===wine?burgundy:linen]])
    f.bar(x,y+a,d*.488,b+p,t,d+p,k)
  f.box(x,y-.129,d*.473,b+.101,.198,d+.158,pale)
  for(let j=0;j<3;j++){
    const u=x+(j-1)*(.5*b-.194)
    consoleBracket(f,u,y-.213,d*.964,.271,.602,true)
    for(let k=-2;k<=2;k++)f.bar(u+k*.072,y-.227,d-.027,.048,.084,.061,ivory)
  }
}
function lowerHouses(f){
  const {x,v,y,z,b,H}=aperture(f,fan,.729)
  f.bar(x,y+H/2,z,b,H,.05,shale)
  f.solid(x,v,z,new T.CircleGeometry(1,18,0,pi).scale(b/2,.728,1),black)
  for(let j=-4;j<=4;j++){
    const u=x+j*.147
    f.bar(u,y+H/2,z+.074,.028,H,.034,white)
    for(const s of S)wire(f,[[u,y+1.32,z+.085],[u+s*.072,y+1.481,z+.085],
      [u+s*.051,y+1.629,z+.085],[u,y+1.574,z+.085]],.012,white,6)
  }
  for(const a of [.211,1.096,1.273,1.811,2.735])f.bar(x,y+a,z+.074,b,.042,.038,cream)
  for(let j=-3;j<=3;j++)f.bar(x+.329*Math.sin(j*.451),v+.329*Math.cos(j*.451),
    z+.059,.027,.662,.035,cream,-j*.451)
  door(f,small,0x462d23)
  tablet(f,small[0]-.951,f.grade(small[0])+2.607,'172')
  for(const h of [.033,4.095,8.291]){
    windowAt(f,x,h,1.489,2.683,linen)
    rail(f,x,h,2.428,h<1?white:iron,.769,2,true)
    windowAt(f,34.089,h+.157,1.193,2.246,bronze)
    if(h>2)rail(f,34.089,h+.145,1.537,iron,.591)
  }
  annaPipe(f,32.513,y+.229,15.228,0x665648)
  scotland(f,choc)
  scotland(f,cafe)
  const a=37.182,M=39.787,B=42.569,H0=f.grade(a)+choc[3]+.568
  windowAt(f,a,H0+.056,1.334,2.333,navy)
  rail(f,a,H0,2.894,blue,.671,0)
  for(const u of [a-.784,a+.45])pots(f,u,H0+.077,.591,1.091)
  windowAt(f,40.584,-.686,1.294,2.039,blue)
  pots(f,40.584,-1.032,.321,1.153)
  for(const h of [2.017,5.627]){
    caseAt(f,a,h,2.779,2.641,cream,4)
    caseAt(f,B,h,2.496,2.645,0xd9c5a6,4,.918)
    windowAt(f,M,h-.023,1.451,2.807,linen,'arch')
    bowRail(f,M,h,1.894,white)
  }
  rail(f,a,8.767,2.728,iron,.822,0,true)
  windowAt(f,a,8.79,1.419,2.217,linen,'closed')
  windowAt(f,M,8.891,1.423,2.537,linen,'arch')
  bowRail(f,M,8.881,1.879,white)
  windowAt(f,B,8.891,1.384,2.324,linen,'sash')
  rail(f,B,8.839,2.508,0x817365,.757,0)
  windowAt(f,a,11.653,1.269,1.401,linen)
  annaPipe(f,43.929,f.grade(43.929)+.267,16.792,0x736751)
}

// The gallery has a quarter-round corner with the same depth on both
// streets. The straight Merchants section belongs to the return wall.
function turn(f){
  const y=12.326,h=2.863,D=1.065,H=h*.287,v=h*.804
  caseAt(f,2.34,y,4.68,h,wine,6,D,[1])
  const curve=(a,t,r,c)=>f.solid(0,y+a,0,new T.CylinderGeometry(r,r,t,15,1,false,-pi/2,pi/2),c)
  curve(-.129,.198,D+.047,pale)
  curve(H/2,H,D,wine)
  curve((H+h)/2,h-H,D-.042,0x424343)
  for(const [dy,t,s,c]of [[0,.075,.047,wine],[H-.023,.101,.055,wine],[H+.056,.051,.084,wine],
    [v,.051,.043,wine],[h,.128,.065,wine],[h+.107,.068,.097,burgundy]])curve(dy,t,D+s,c)
  const radial=(a,d,k,b,l,t,c)=>f.solid(-Math.sin(a)*d,y+k,Math.cos(a)*d,
    new T.BoxGeometry(b,l,t).rotateY(-a),c)
  for(let j=0;j<5;j++){
    const angle=j*pi/8
    radial(angle,D+.041,(H+h)/2,.071,h-H,.087,wine)
    if(j===4)continue
    const a=angle+pi/16
    radial(a,D-.012,(H+h)/2,.428,h-H,.028,j%2?0x748085:0x5c6160)
    for(const s of S){
      radial(a,D+.057,H*.5+.257*s,.381,.053,.064,burgundy)
      radial(a+s*.151,D+.058,H*.5,.047,.512,.056,burgundy)
    }
  }
  for(let j=0;j<6;j++)radial(pi/4,.678-.078*j,-.29-.14*j,.304-.017*j,.157,1.004-j*.128,stone)
  f.ball(-.617,y-.539,.617,.223,.162,.223,pale)
  f.solid(-.715,y-.573,.715,new T.TorusGeometry(.124,.042,5,14).rotateY(-pi/4),stone)
  profile(f,.198,y-1.229,.614,.491)
}

// The projecting iron balconies have curved shoulders cut back into the
// stone slab. The piers and cantilevers below are separate from the rail.
function shoulders(f,x,y,b,d,c){
  const p=new T.Shape(),line=[],w=b/2
  const edge=(u,z)=>{
    if(line.length)p.lineTo(u,z);else p.moveTo(u,z)
    line.push(new T.Vector3(u,0,z))
    f.bar(x+u,y+.48,z,.024,.922,.025,c)
  }
  for(let j=0;j<=4;j++)edge(-w-.446*(1-Math.sin(j*pi/8)),d-.59*Math.cos(j*pi/8))
  for(let j=1;j<14;j++){
    const u=(j/14-.5)*b
    edge(u,d)
    f.solid(x+u,y+.13,d,new T.TorusGeometry(.059,.009,4,10),c)
  }
  for(let j=0;j<=4;j++)edge(w+.446*(1-Math.cos(j*pi/8)),d-.59*Math.sin(j*pi/8))
  p.lineTo(w+.446,0);p.lineTo(-w-.446,0);p.closePath()
  f.solid(x,y,0,new T.ExtrudeGeometry(p,{depth:.205,bevelSize:.038,bevelThickness:.029,
    bevelSegments:1}).rotateX(pi/2),pale)
  const path=new T.CatmullRomCurve3(line)
  for(const k of [.039,.811,.935])f.solid(x,y+k,0,new T.TubeGeometry(path,26,.019,5,false),c)
  for(const s of S){
    for(const k of [.067,.919])f.bar(x+s*(w+.446),y+k,(d-.59)/2,.027,.036,d-.59,c)
    consoleBracket(f,x+s*b*.356,y-.22,d,.351,1.009,true)
  }
}
function upper(f){
  const a=1.977,b=6.622,c=11.735
  for(const u of [a,b]){
    const y=u===a?4.71:3.652
    windowAt(f,u,y,1.436,2.56,0xae9c7f)
    rail(f,u,y,1.928,0x8d7661,.473,0)
  }
  windowAt(f,4.068,4.013,1.044,.889,linen)
  windowAt(f,13.545,3.319,1.337,2.422,0xb69c76)
  rail(f,13.647,3.305,1.982,0xb09670,.761,2)
  caseAt(f,11.13,3.353,3.043,2.77,0xb5976c,4,.981)
  for(const u of [a,b,c]){
    const y=8.432
    windowAt(f,u,y,1.342,2.681,u===a?0x685456:wine,u===a?'closed':'open')
    shoulders(f,u,y,2.128,1.051,white)
    for(const s of S)consoleBracket(f,u+s*.825,y+2.902,.321,.162,.579,true)
    if(u!==a){
      windowAt(f,u,12.35,1.408,2.827,0x643039,u===b?'open':'closed')
      rail(f,u,12.347,2.172,white,.932,2,true)
    }
    for(const s of S)consoleBracket(f,u+s*.843,15.637,.336,.231,.501,true)
    pediment(f,u,15.633,2.494,.606,false,.298)
  }
  turn(f)
  f.box(8.11,11.861,.045,16.238,.148,.149,stone)
  f.box(8.11,11.936,.064,16.238,.055,.177,pale)
  f.box(8.11,18.836,.059,16.239,.195,.154,old)
  f.box(8.11,19.008,.084,16.239,.089,.24,pale)
  annaPipe(f,15.768,f.grade(15.768)+.282,20.949,0x643b2a)
  annaPipe(f,15.443,f.grade(15.443)+3.185,17.34,0x84624a)
  wire(f,[[.03,5.041,.111],[3.364,4.692,.131],[6.106,4.461,.135],[9.137,4.038,.156],
    [13.722,3.926,.126],[15.727,4.404,.13]],.023,black,17)
}
export function luciaEast(w,face){
  const f=annaFrame(w,face)
  boutique(f)
  aperitivo(f)
  iceCream(f)
  upper(f)
  sidePortal(f)
  lowerHouses(f)
  for(const [a,b,h] of luciaEastRoofs)crown(f,a,b,h,.356)
  f.finish()
}
