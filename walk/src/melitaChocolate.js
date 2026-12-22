import * as T from 'three'
import {annaFrame,annaWire,annaPipe} from './annaStreet.js'
import {shopText,trim,shutters,ironRail,timberGallery,gallerySlab} from './melitaShops.js'
import {glass,surface} from './storefront.js'
import {arc,crown} from './merchantsStone.js'

// West face of Melita Street. Looking up the street from St Paul, the
// shop is at the second opening. Its mapped centre is at world z=164.86.
// The other openings are estimates between the measured projecting bays.
export const chocolateCuts=[
  [1.603,1.015,.565,2.029],[4.90,1.466,3.645,2.349],
  [8.093,1.344,1.017,3.442],[12.512,1.37,.966,3.026],[16.713,1.08,.668,2.491]
]
const S=[-1,1],pine=0x233c33,lichen=0x586e5d,ink=0x1c1e20,bark=0x352b27,
  bronze=0x966f43,brass=0xbf975c,wood=0x56392c,cream=0xe1c89b,walnut=0x291d19,
  lime='light',stone='stone',black=0x161617
const glassPane=['mc-gallery',568,424,[137,101,152,114,151,145,137,136]]
const cocoa=['#ecd7ac','#bf9e75']
function sign(f,x,y,z,b,h,label,col=cocoa[0],font='bold 1em Arial'){
  shopText(f,x,y,z,b,h,label,col,null,font)
}

// Small wall-mounted chocolate maker's shield. Extrude the sloping
// shoulders so its silhouette holds up in both directions of approach.
function plaque(f,x,y){
  for(const [r,z,col]of [[.352,.029,wood],[.322,.068,brass],[.309,.093,walnut]]){
    const pts=Array.from({length:6},(_,j)=>new T.Vector2(Math.sin(j*Math.PI/3)*r,Math.cos(j*Math.PI/3)*r))
    f.solid(x,y,z,new T.ExtrudeGeometry(new T.Shape(pts),{depth:.044,bevelEnabled:false}),col)
  }
  sign(f,x,y+.073,.143,.395,.093,'CHOCOLATE')
  sign(f,x,y-.012,.143,.288,.089,'DISTRICT')
  sign(f,x,y-.106,.143,.323,.041,'Premium Sweets & Treats',cocoa[1],'italic 1em Georgia')
  for(const s of S)f.bar(x+s*.034,y-.174,.145,.035,.063,.017,bronze,s*.48)
}

function dispensers(f,x,y,z){
  // Brass-capped cylinders and five spouts, each in its own steel clip.
  f.bar(x,y+.356,z-.075,.901,.081,.106,wood)
  for(let j=0;j<5;j++){
    const u=x+(j-2)*.151
    f.column(u,y+.238,z,.067,.066,.335,[0x44271d,0x79503a,0x3d251b,0xa7714e,0x382118][j],10)
    for(const h of [.092,.413])f.column(u,y+h,z,.076,.076,.038,brass,10)
    f.column(u,y+.038,z,.063,.027,.081,bronze,8)
    f.bar(u,y-.018,z,.029,.068,.031,brass)
    f.bar(u-.032,y+.257,z+.061,.012,.259,.011,0xd4ac77)
    f.bar(u,y+.226,z+.068,.073,.058,.014,cream)
  }
}
// Warm shelf strips and lighter timber on the inward faces. Local
// emissive finishes keep the effect inside the deep recess at night.
function cabinetFinish(c,intensity){
  return new T.MeshStandardMaterial({name:'Chocolate District · lit timber',color:c,
    emissive:c,emissiveIntensity:intensity,roughness:.72})
}
function interior(f,[x,b,d,h],y){
  const strip=cabinetFinish(0xffd99a,1.45),lining=cabinetFinish(0x93644b,.19)
  const counter=cabinetFinish(0xe1c093,.24),soffit=cabinetFinish(0xcead80,.17)
  // The photograph shows a short flight descending below the pavement.
  // Keep the walking surface continuous over the cellar and compress
  // the stairs into a stone lip with a dark landing beyond.
  f.box(x,y+.041,.032,b+.024,.098,.445,lime)
  f.box(x,y+.018,-d*.5,b,.077,d,lining)
  for(let j=0;j<9;j++)f.bar(x,y+.06,-.378*j-.293,b,.014,.009,bark)
  f.bar(x,y+.094,-.153,b,.008,.023,brass)
  for(const s of S){
    f.box(x+s*(b/2-.02),y+h/2,-d/2,.043,h,d,lining)
    for(let j=0;j<26;j++){
      f.bar(x+s*.697,y+.476,-.081-j*.137,.032,.891,.113,wood)
      f.bar(x+s*.691,y+1.408,-.081-j*.137,.041,.888,.011,bronze)
    }
    f.box(x+s*.66,y+1.837,-d*.5,.109,.121,d,soffit)
    f.bar(x+s*(b/2-.044),y+h*.457,-.944,.041,.052,1.832,bronze,0,-.093)
    for(const a of [.234,1.598]){
      f.bar(x+s*.666,y+2.072,-a,.089,.19,.094,black)
      f.box(x+s*.66,y+1.971,-a,.101,.021,.116,strip)
    }
  }
  // A continuous shallow vault runs back from the fascia. Cut the
  // transverse ribs shorter so each one springs from the side ledges.
  arc(f,x,y+1.878,-d*.5,1.383,.388,.104,d,soffit,24)
  for(const z of [-.655,-1.322,-2.459,-3.219]){
    arc(f,x,y+1.875,z,1.226,.298,.146,.169,stone,18)
    for(const s of S)f.box(x+s*.483,y+2.024,z,.048,.021,.088,strip)
  }
  f.bar(x,y+1.058,.058-d,b,2.111,.098,bark)
  f.box(x,y+.414,.168-d,b,.828,.224,counter)
  for(const s of S)f.bar(x+s*.237,y+.399,.296-d,.018,.758,.017,wood)
  const colours=[0xc69c6e,0x744739,0xb97448,0xf0cb90,0xab3b42,0x958750,0x522e2e,0xc98f44]
  for(const i of [0,1,2,3]){
    const Y=y+.827+i*.288
    f.bar(x,Y,.212-d,b,.032,.224,wood)
    f.box(x,Y+.027,.292-d,b,.013,.042,strip)
    for(let j=0;j<13;j++){
      if((i*2+j)%9===5)continue
      const u=x+(j-6)*.105,H=.142+.03*((3*j+i)%4)
      f.bar(u,Y+H*.5+.027,.209-d,.087,H,.148,colours[(j*3+i*7)%8])
      f.bar(u,Y+H*.62,.291-d,.062,.033,.015,cream)
    }
  }
  dispensers(f,x-.32,y+1.30,-2.682)
  // Short return of the pale counter, brass edge, slatted dark top.
  f.box(x+.339,y+.493,-2.223,.768,.881,.586,counter)
  trim(f,x+.339,y+.505,-1.912,.667,.729,.019,bronze)
  f.box(x+.339,y+.974,-2.223,.775,.112,.648,bark)
  f.bar(x+.34,y+.93,-1.89,.749,.018,.014,brass)
  for(let j=0;j<8;j++)f.bar(x+.054+j*.085,y+1.079,-2.136,.068,.109,.141,colours[j])
  f.bar(x+.244,y+1.233,-2.409,.268,.178,.067,black,0,-.21)
  glass(f.w,f,x+.35,y+1.026,-1.928,.699,.233)
}

function shop(f,cut){
  const [x,b,,h]=cut,y=f.grade(x)
  interior(f,cut,y)
  const mahogany=cabinetFinish(0x523e34,.155)
  f.box(x,y+h+.163,.151,3.23,.497,.375,mahogany)
  f.bar(x,y+h+.404,.153,3.266,.034,.458,black)
  f.bar(x,y+h-.081,.218,3.111,.036,.217,brass)
  sign(f,x,y+h+.177,.343,1.69,.141,'CHOCOLATE DISTRICT','#c5a982')
  sign(f,x,y+h-.02,.345,1.151,.052,'HOME OF THE FINEST CACAO',cocoa[1])
  plaque(f,x-2.023,y+1.997)
  for(const s of S){
    const u=x+s*(b*.5+.373)
    f.box(u,y+1.147,.135,.742,2.225,.216,mahogany)
    for(const i of [0,1]){
      const v=y+.608+i*1.064
      trim(f,u,v,.265,.642,.979,.049,bark)
      f.bar(u,v,.259,.541,.891,.03,0x2e2926)
      f.bar(u,v+.167,.277,.307,.009,.009,bronze)
      const words=s<0?['CHOCOLATE','COFFEE']:['CACAO','TASTINGS']
      sign(f,u,v+.254,.282,.388,.074,words[i],cocoa[0],'bold 1em Georgia')
      // Thin, irregular strokes suggest the small gold descriptions
      // without inventing a readable menu, prices or opening hours.
      for(let k=0;k<(i?8:4);k++)for(let j=-2;j<=2;j++){
        const a=Math.sin(j*5+k*9+s)
        if(Math.abs(j)===2&&a>.28)continue
        f.bar(u+j*.071,v+.089-k*.039-(k>4?.065:0),.279,.059+.009*a,.007,.01,0xbd9f78)
      }
      f.bar(u,v-.367,.281,.17,.009,.009,bronze)
    }
    for(const v of [.259,1.163,2.065])f.bar(u-s*.352,y+v,.267,.052,.107,.031,bronze)
    f.bar(x+s*(b*.5-.035),y+1.149,.024,.075,2.299,.18,black)
  }
  // Closed four-panel green louvres directly over the fascia.
  f.box(x,y+3.985,.008,1.328,1.964,.057,ink)
  shutters(f,x,y+3.046,.066,1.29,1.887,pine,false)
  trim(f,x,y+3.986,.147,1.281,1.91,.063,pine)
  f.box(x,y+2.995,.101,1.476,.107,.271,stone)
}

function pavement(f){
  const x=chocolateCuts[1][0],grade=(u,z)=>f.w.ground(...f.at(u,z))
  // Two pale courses and a narrow kerb separate the low shopfront
  // from the darker road. Match the surveyed crossfall slab by slab.
  for(const [depth,width,n]of [[.309,.602,21],[.906,.569,20],[1.295,.186,17]]){
    const pitch=18.2/n
    for(let i=0;i<n;i++){
      const u=(i+.5)*pitch,a=grade(u,depth)
      const cross=Math.atan2(grade(u,depth-width/2)-grade(u,depth+width/2),width)
      f.box(u,a-.012,depth,pitch-.012,.085,width-.009,i%7===2?stone:lime,0,cross)
    }
  }
  const board=x-2.085,d=.858,y=grade(board,d)+.032
  for(const s of S){
    f.bar(board,y+.566,d+s*.125,.562,.98,.032,ink,0,-s*.229)
    for(const v of S)f.bar(board+v*.301,y+.518,d+s*.139,.039,1.091,.041,walnut,0,-s*.229)
    f.bar(board,y+1.048,d+s*.016,.621,.042,.053,bark)
  }
  sign(f,board,y+.832,d+.111,.395,.088,'CHOCOLATE','#f0dcc0')
  sign(f,board,y+.749,d+.134,.286,.084,'DISTRICT')
  sign(f,board,y+.537,d+.181,.424,.077,'Tastings',cocoa[1],'italic 1em Georgia')
  f.w.block(...f.at(board,d),.619,.514,f.yaw,1.1)
  const table=x+2.395,z=.662,Y=grade(table,z)+.031
  for(const [a,r,r2,h,c]of [[.058,.146,.294,.11,ink],[.547,.038,.064,.912,ink],[.967,.166,.054,.128,ink],[1.047,.402,.402,.063,wood],[1.083,.405,.403,.015,0x906043]])
    f.column(table,Y+a,z,r,r2,h,c,20)
  f.w.block(...f.at(table,z),.733,.737,f.yaw,1.09)
  for(const u of [1.253,6.671,11.086,15.396]){
    const v=1.362,g=grade(u,v)
    f.column(u,g+.451,v,.043,.061,.928,ink,10)
    f.column(u,g+.687,v,.05,.052,.092,0xc89a3b,10)
    f.column(u,g+.057,v,.072,.09,.127,black,10)
    f.ball(u,g+.911,v,.05,.05,.05,ink)
    f.w.block(...f.at(u,v),.105,.105,f.yaw,.961)
  }
}

function casement(f,x,y,b,h,c,closed=false){
  f.box(x,y+h*.5,.013,b,h,.047,ink)
  if(closed)shutters(f,x,y,.083,b,h,c,false)
  else{
    surface(f,glassPane,x,y+.055,.043,b-.092,h-.109)
    glass(f.w,f,x,y+.053,.052,b-.089,h-.108)
    f.bar(x,y+h*.5,.103,.058,h,.061,c)
    for(const t of [.353,.718])f.bar(x,y+h*t,.089,b,.049,.059,c)
  }
  trim(f,x,y+h*.5,.109,b,h,.069,c)
  for(const s of S)f.box(x+s*(b*.5+.093),y+h/2,.058,.123,h+.134,.161,lime)
  f.box(x,y-.047,.093,b+.387,.111,.253,lime)
  f.box(x,y+h+.099,.077,b+.395,.149,.208,stone)
}
function entry(f,[x,b,d,h],c,fan=0){
  const y=f.grade(x),H=h-fan
  f.box(x,y+.034,-d*.472,b,.117,d+.203,lime)
  f.box(x,y+h/2,.051-d,b,h,.109,ink)
  for(const s of S){
    f.box(x+s*(b+.151)*.5,y+H/2,.065,.167,H+.016,.193,stone)
    f.box(x+s*b*.244,y+H*.5,.129-d,b*.471,H-.081,.108,c)
    for(const [k,j]of [[.242,.278],[.663,.432]])trim(f,x+s*b*.244,y+k*H,.194-d,b*.37,j*H,.051,c)
    f.ball(x+s*b*.192,y+1.154,.246-d,.049,.049,.053,brass)
    f.bar(x+s*b*.106,y+1.052,.211-d,.026,.193,.032,bronze)
  }
  if(fan){
    arc(f,x,y+H,.076,b,fan,.165,.199,lime)
    for(let i=-3;i<=3;i++){
      const angle=i*Math.PI/8
      annaWire(f,[[x,y+H,.169-d],[x+Math.sin(angle)*b*.49,y+H+Math.cos(angle)*fan,.165-d]],.017,bronze,2)
    }
    f.bar(x,y+H,.152-d,b,.093,.061,c)
  }else f.box(x,y+h+.064,.056,b+.343,.162,.228,lime)
}
function lowWindow(f,[x,b,d,h]){
  const y=f.grade(x),a=y+.667
  f.box(x,y+.322,-d*.459,b,.644,d+.117,stone)
  f.box(x,a-.038,-d*.46,b+.229,.119,d+.282,lime)
  f.box(x,(a+y+h)/2,.041-d,b,y+h-a,.092,0x272828)
  shutters(f,x,a,.141-d,b,h-.683,pine,false)
  for(let k=-3;k<=3;k++)f.bar(x+k*b/8,(a+y+h)/2,-.046,.023,y+h-a,.025,ink)
  for(const j of [.178,h-.891])f.bar(x,a+j,-.039,b,.036,.037,ink)
  f.box(x,y+h+.054,.072,b+.206,.145,.198,stone)
}
function windows(f,top){
  const y=f.grade(5),a=y+5.943,b=y+10.081,c=y+14.322
  crown(f,0,10.513,top,.336)
  crown(f,10.513,18.2,top,.426)
  f.box(14.35,y+13.506,.096,7.71,.193,.247,lime)
  f.box(5.255,y+9.274,.053,10.51,.128,.195,stone)
  for(const [x,v]of [[2.122,0],[7.31,1],[12.476,2],[16.995,3]]){
    const w=v===3?1.183:1.354
    casement(f,x,c+.531,w-.191,1.838,v===1?lichen:pine,v===2)
    f.box(x,c+2.683,.064,w+.331,.454,.193,lime)
    casement(f,x,c+2.953,.813,.816,pine,true)
    if(v===0||v===2){
      casement(f,x,b+.337,w,2.341,pine,v===2)
      timberGallery(f,x,a,3.175,v===0?3:4,v===0?0x6f8477:0x425d52,2)
    }else{
      timberGallery(f,x,b,v===3?2.291:3.379,v===3?3:5,v===3?0x365046:0x526c5e,2)
      casement(f,x,a,w+.078,2.667,pine)
      gallerySlab(f,x,a,2.202,.791,2)
      ironRail(f,x,a,2.221,.809,true)
    }
  }
  for(const [x,b,h]of [[1.602,.944,1.409],[8.103,1.178,1.582],[12.51,1.116,1.404],[16.712,1.088,1.781]]){
    casement(f,x,y+(x>15?2.921:3.796),b,h,pine,true)
  }
  for(const x of [4.735,10.432,14.757])casement(f,x,y+11.937,.753,1.076,lichen,x===10.432)
  annaPipe(f,14.725,y,11.411,0x6f6656)
  annaPipe(f,10.478,y,8.977,0x978972)
  for(const [v,r]of [[0,.011],[.058,.009]])annaWire(f,[[0,y+5.696+v,.145],[4.689,y+5.39+v,.144],
    [10.472,y+5.617+v,.203],[14.723,y+5.302+v,.165],[18.2,y+5.431+v,.269]],r,0x524d43,28)
}
export function melitaChocolate(w,face,top){
  const f=annaFrame(w,face)
  const [grille,retail,door,green,window]=chocolateCuts
  lowWindow(f,grille)
  shop(f,retail)
  entry(f,door,pine,.588)
  entry(f,green,lichen,.389)
  lowWindow(f,window)
  const y=f.grade(3.05)
  // A pale service box and exposed conduit stand out against the stone.
  f.box(2.154,y+.742,.187,.787,1.434,.361,0xd8cdb4)
  f.w.block(...f.at(2.154,.184),.789,.366,f.yaw)
  trim(f,2.154,y+.751,.377,.679,1.265,.022,0xaaa28e)
  for(let j=0;j<4;j++)f.bar(2.323,y+1.25+j*.027,.393,.171,.014,.014,ink)
  annaWire(f,[[0,y+5.441,.097],[1.463,y+5.418,.097],[2.381,y+5.408,.097],[2.438,y+5.122,.1],
    [2.53,y+5.036,.103],[5.292,y+5.113,.101],[8.307,y+5.048,.1]],.023,0xb8a289,19)
  for(const [x,v,h]of [[2.104,2.02,.381],[6.943,2.064,.379],[9.246,1.302,.738]]){
    f.box(x,y+v,.086,.197,h,.157,0xa69b86)
    for(const s of S)f.bar(x+.057*s,y+v,.179,.014,h-.082,.016,0x746c5c)
  }
  f.box(10.434,y+2.891,.225,.843,.601,.047,0xece7dc)
  for(const [i,t]of ['NO PARKING','RESERVED','RESIDENTS'].entries())
    sign(f,10.434,y+3.026-i*.136,.254,.661,.112,t,'#363631')
  pavement(f)
  windows(f,top)
  f.finish()
}
