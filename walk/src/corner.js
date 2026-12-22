import {sphinxOpening,casaOpening} from './republicBank.js'
import {lookOpening} from './haveALook.js'
import {gugarDoors} from './gugar.js'
import {bridgeOpenings} from './whiteBridge.js'
import {paintedUpperCuts} from './paintedUpper.js'
import {paintedLowerCuts} from './paintedLower.js'
import {centreRecesses} from './straitCentre.js'
import {upperRecesses} from './straitUpper.js'
import {merchantCases} from './merchantsShops.js'
import {galleryBays,sideDoors,zampaSign,grechCafe} from './grechElevation.js'
import {southBays} from './republic.js'
import {reserveTables} from './terrace.js'
import * as T from 'three'
import {surface,glass} from './storefront.js'

// Survey points on the Commons previews. All quads are clockwise from upper
// left. A pane, a door or a carving gets its own local perspective and depth.
const east=quad=>['rc-east',960,1439,quad], west=quad=>['rc-west',960,1439,quad]
const shop=quad=>['rc-grech',960,640,quad],church=quad=>['rc-portal',370,246,quad]
const eastSash=east([801,314,850,236,877,397,819,460])
const gold=0xbd985e, cream=0xe1d8be,green=0x234f3d,dark=0x15362e, trim=0x3c6552
const light='light',stone='stone',black=0x262522,bronze=0x715640
const directions=[
  ['THE WEMBLEY STORE','#f3d28c',106],['EST.  1924','#edd398',80],
  ['TIMELESS','#f7dda0',114],['T R E A S U R E S','#f4d291',76],['FINE JEWELLERY','#f0c57e',65],
  ['TRIQ IR-REPUBBLIKA','#332c22',88],['STERLING','#574128',110],
  ['DOMUS ZAMITTELLO','#513c2b',81],['OTTICA RANDAZZO','#393333',84],
  ['Linen & Co.','#ece9df',109],['STARBUCKS','#faf6ee',98],
  ['7','#322c27',108],['10','#493a26',108],['P A N E R A I','#fcf9ef',110],
  ['IWC','#fff8eb',133],['S C H A F F H A U S E N','#faf5ea',77],
  ['P U L S A R','#f3efea',129],['WATCH   DEALERS','#f0ece4',94],
  ['★   ★   ★   ★','#493619',96],['MICHELIN','#ffffff',99],['2025','#ffffff',113],
  ['★','#f7f5e9',122],['R','#f7f5e9',133],['THE MELIOR','#29241d',100],
  ['B O U T I Q U E','#29241d',73],['STERLING','#e1b873',112],['BVLGARI','#fff9ed',106],
  ['12','#def5e3',109],['3','#def5e3',109],['6','#def5e3',109],['9','#def5e3',109]
]
const signHeight=directions.length*144
function lettering(w,f,row,u,y,d,width,h){
  if(!w.mats.cornerType){
    const canvas=document.createElement('canvas')
    canvas.width=1536;canvas.height=signHeight
    const ctx=canvas.getContext('2d')
    ctx.textAlign='center';ctx.textBaseline='middle'
    directions.forEach(([text,color,size],i)=>{
      ctx.fillStyle=color
      ctx.font=(i===10?'900 ':i>=27?'400 ':'600 ')+size+'px '+([6,8,9,10,13,15,19,20,25,27,28,29,30].includes(i)?'Arial,sans-serif':'Georgia,serif')
      ctx.letterSpacing=i===0?'7px':i===10?'8px':'3px'
      ctx.fillText(text,768,72+144*i,1492)
    })
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.cornerType=new T.MeshStandardMaterial({map,name:'Republic Street lettering',alphaTest:.3,roughness:.46})
  }
  const g=new T.PlaneGeometry(width,h),uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setY(i,1-(144*row+2+140*(1-uv.getY(i)))/signHeight)
  f.solid(u,y,d,g,w.mats.cornerType)
}

function arch(f,u,y,d,r,h,thick,reach,mat){
  const shape=new T.Shape()
  shape.absellipse(0,0,r+thick,h+thick,0,Math.PI,false,0)
  shape.lineTo(-r,0)
  shape.absellipse(0,0,r,h,Math.PI,0,true,0);shape.closePath()
  f.solid(u,y,d,new T.ExtrudeGeometry(shape,{depth:reach,curveSegments:18,bevelEnabled:false}),mat)
}
function frame(f,u,y,d,width,height,t,depth,mat){
  for(const s of [-1,1]){
    f.box(u+s*width/2,y+height/2,d,t,height+t,depth,mat)
    f.box(u,y+(1+s)*height/2,d,width,t,depth,mat)
  }
}
function rail(f,u,y,d,width,h,mat){
  f.box(u,y-.06,d/2,width+.23,.125,d+.11,light)
  for(const v of [0,.12,h-.104,h])f.box(u,y+v,d,width+.06,.033,.042,mat)
  const count=Math.round(width/.135)
  for(let i=0;i<=count;i++){
    const x=u+width*(i/count-.5)
    f.box(x,y+h/2,d,i%4?.016:.029,h,.024,mat)
    for(const v of [.21,h-.21])f.ball(x,y+v,d,.026,.057,.026,mat,5)
  }
  for(const s of [-1,1])f.box(u+s*width/2,y+h,d/2,.035,.043,d,mat)
}
function shade(f,u,y,width,depth=1.65){
  const pitch=.355,len=depth/Math.cos(pitch),hem=y-depth*Math.tan(pitch),d=.264+depth/2
  f.box(u,(y+hem)/2,d,width,.047,len,0xe9e1ce,0,pitch)
  f.box(u,hem-.078,depth+.26,width,.158,.043,0xe9e1ce)
  f.box(u,hem-.157,depth+.261,width,.011,.05,0xaca088)
  for(let i=1;i<=5;i++)f.box(u+width*(i/6-.5),(y+hem)/2+.023,d,.009,.006,len,0xd4c9ae,0,pitch)
  for(const s of [-1,1]){
    const x=u+s*(width/2-.076)
    f.box(x,(y+hem)/2-.052,d,.038,.045,len,cream,0,pitch)
    f.box(x,hem-.172,d,.032,.032,depth,bronze,0,-.122)
    f.box(x,y-.392,.248,.061,.822,.079,bronze)
  }
}
function cornice(f,y){
  for(const [h,sz,d,m] of [[-.446,.106,.36,stone],[-.231,.282,.301,light],[-.065,.078,.55,stone],[.041,.143,.704,light],[.233,.209,.48,stone],[.368,.087,.574,light]])
    f.box(f.L/2,y+h,.069,f.L+.029,sz,d,m)
}
function shopCase(w,f,u,y,width,back,casing,base=.22,head=2.84,d=.16){
  const height=head-base
  f.box(u,y+head/2,.048,width+.086,head,.105,casing)
  surface(f,back,u,y+base,d,width,height)
  glass(w,f,u,y+base,d+.065,width,height)
  frame(f,u,y+base,d+.047,width,height,.069,.158,casing)
  frame(f,u,y+base+.038,d+.133,width-.076,height-.076,.014,.014,gold)
  f.box(u,y+base-.054,d+.044,width+.12,.083,.303,casing)
}
function volute(f,u,y,d,width,photo){
  f.box(u,y-.175,d*.39,width,.366,d*.84,stone)
  f.box(u,y-.367,d*.336,width*.81,.291,d*.64,light,0,-.56)
  f.box(u,y-.123,d*.47,width*1.26,.117,d*.97,light)
  f.box(u,y-.485,.156,width*.78,.142,.346,stone)
  surface(f,photo,u,y-.411,d-.027,width*.975,.284)
  for(const s of [-1,1]){
    f.solid(u+s*width*.429,y-.28,d*.742,new T.TorusGeometry(.115,.024,5,16).rotateY(Math.PI/2),light)
    f.ball(u+s*width*.428,y-.28,d*.745,.037,.061,.061,stone)
  }
}

// The diagonal entrance joins the two long shop windows. Their transoms,
// balcony ledges and parapet share a datum even as the road rises.
export function wembley(w,f,j,top,y){
  const {box,L}=f,mid=L/2,turn=j===2
  const extend=d=>turn?[mid,L+.8*d]:[mid+(j?-1:1)*.205*d,L+.41*d]
  const course=(level,h,d,m)=>{
    const [u,b]=extend(d)
    box(u,y+level,d/2-.009,b,h,d,m)
  }
  course(1.76,3.56,.146,green)
  course(5.349,3.555,.054,0xede4d1)
  for(const [h,t,d,m] of [[.096,.193,.34,dark],[.237,.064,.357,trim],[2.633,.116,.338,dark],[2.729,.073,.366,green],[2.793,.026,.38,gold],[3.481,.066,.37,dark],[3.555,.081,.429,green],[3.623,.067,.484,trim],[3.701,.121,.486,light]])
    course(h,t,d,m)
  if(turn){
    shopCase(w,f,mid,y,1.39,'jeweller',dark,.062,2.643,.15)
    for(const s of [-1,1]){
      box(mid+s*.082,y+1.312,.28,.037,2.528,.042,bronze)
      box(mid+s*.129,y+1.199,.36,.022,.57,.032,gold)
      for(let k=0;k<5;k++)box(mid+s*(.818+.055*k),y+3.103,.227,.026,.71,.087,trim)
    }
    box(mid,y+2.969,.285,1.664,.563,.17,green)
    arch(f,mid,y+3.021,.26,.791,.392,.076,.171,dark)
    arch(f,mid,y+3.021,.433,.778,.381,.015,.009,gold)
    lettering(w,f,2,mid,y+3.194,.393,2.174,.218)
    lettering(w,f,3,mid,y+3.024,.393,1.88,.144)
    lettering(w,f,4,mid,y+2.871,.393,1.58,.122)
    box(mid,y+.044,.305,L,.102,.64,light)
    box(mid,y+4.461,.086,.984,.306,.116,0xe0d1af)
    lettering(w,f,5,mid,y+4.468,.149,1.064,.159)
  }else{
    lettering(w,f,0,mid,y+3.147,.199,L-1.921,.512)
    for(const s of [-1,1])lettering(w,f,1,mid+s*(mid-.539),y+3.13,.204,1.427,.166)
    const step=L/4
    for(let k=0;k<4;k++){
      const u=(k+.5)*step,width=step-.296
      // Keep the display itself and leave the other jeweller's printed sill out.
      const caseViews=[[59,140,144,212],[290,137,319,215],[72,153,121,213],[94,147,143,213]]
      const [a,b,r,t]=caseViews[(k+2*j)%4]
      shopCase(w,f,u,y,width,['shop-boutique',370,315,[a,b,r,b,r,t,a,t]],green,.704,2.523,.169)
      box(u,y+.448,.195,width+.057,.458,.189,green)
      frame(f,u,y+.323,.298,width-.203,.25,.027,.036,trim)
      // Slim brass light bar and a raised case beneath the glazing.
      box(u,y+2.469,.269,width-.094,.018,.043,0xfbe7b5)
      box(u,y+.747,.267,width-.069,.088,.042,bronze)
    }
  }
  const count=turn?1:4
  for(let k=0;k<=count;k++){
    const u=.112+k/count*(L-.224)
    box(u,y+1.4,.214,.197,2.41,.216,green)
    for(const sign of [-1,1])box(u+sign*.069,y+1.4,.324,.026,2.212,.033,trim)
    for(const h of [.244,.352,2.413,2.526])box(u,y+h,.239,.268,.077,.266,dark)
    if(turn||k===1||k===3){
      box(u,y+1.872,.369,.062,.441,.074,0xffe5af)
      for(const h of [1.643,2.101])box(u,y+h,.353,.105,.052,.176,gold)
    }
  }
  w.block(...f.at(mid,.171),L,.354,f.yaw)
  const n=turn?1:3
  for(let k=0;k<n;k++){
    const u=(k+.5)*L/n
    for(const base of [4.126,10.71]){
      if(turn&&base<5)continue
      const ww=turn?.912:1.128
      const pane=j===1&&base<5?east([93,537,133,558,133,686,71,666]):'first'
      surface(f,pane,u,y+base,.072,ww,2.247)
      frame(f,u,y+base,.106,ww,2.247,.115,.161,light)
      rail(f,u,y+base,.316,ww+.105,.799,base>7?'iron':cream)
      box(u,y+base+2.332,.082,ww+.274,.075,.219,stone)
    }
  }
  course(8.493,2.51,.812,dark)
  const [c,b]=extend(.822),bays=turn?3:9
  surface(f,j===0?'end':'balcony',c,y+7.234,.821,b,2.479)
  for(let k=0;k<=bays;k++){
    const u=c+b*(k/bays-.5)
    box(u,y+8.5,.851,.059,2.51,.078,green)
    if(k%2===1 && k<bays)volute(f,u,y+7.038,.821,.322,east([82,373,117,389,105,409,68,400]))
  }
  for(const [h,t,d,m] of [[7.018,.121,.969,stone],[7.131,.119,.994,light],[7.239,.109,.926,green],[7.931,.078,.945,green],[9.364,.058,.949,green],[9.753,.149,1.028,dark],[9.862,.062,1.079,green]])
    course(h,t,d,m)
  course(top-y-.178,.193,.449,light)
  course(top-y+.273,.751,.224,stone)
  course(top-y+.729,.153,.399,light)
}

// Domus Zamittello, no. 7. The broad carved surround, oval light and dark
// gallery are one vertical bay. The shop blinds sit below the iron rails.
export function zamittello(w,f,top){
  const {L,box}=f,c=L*.5,y=f.grade(c),teal=0x123437
  cornice(f,top)
  for(const h of [6.29,10.208]){
    box(c,y+h,.091,L,.113,.311,light)
    box(c,y+h-.09,.045,L,.051,.226,stone)
  }
  for(const s of [-1,1])box(c+s*(c+1.689)/2,y+3.535,.072,c-1.689,.121,.34,light)
  for(const sign of [-1,1])for(let i=0;i<2;i++){
    const u=c+sign*(3.597+3.462*i),b=f.grade(u),ww=i?2.367:2.493
    if(sign<0)watchRoom(w,f,u,b,ww,i===0)
    else {
      const glazing=i?west([285,710,326,710,315,778,287,780]):west([192,698,249,704,247,781,196,789])
      shopCase(w,f,u,b,ww,glazing,bronze,.126,2.769,.17)
      for(const s of [-1,1]){
        box(u+s*ww*.299,b+1.456,.254,.036,2.628,.066,bronze)
        box(u+s*(ww/2+.16),b+1.56,.085,.234,3.126,.276,light)
      }
      box(u,b+3.097,.116,ww+.345,.576,.262,light)
      // The narrow trays, tall necklace forms and metal shelves stay
      // distinct from the reflected gallery when passing the window.
      for(let tier=0;tier<3;tier++){
        const shelf=b+.395+tier*.465
        box(u,shelf,.243,ww-.165,.034,.062,gold)
        for(let k=-2;k<=2;k++){
          const x=u+k*.366,sz=.077+.024*Math.cos(tier*4+k)
          box(x,shelf+.034,.237,.242,.061,.067,0xa58d65)
          f.ball(x,shelf+.082+sz,.222,.093,sz,.029,cream,7)
          f.solid(x,shelf+.087+sz,.256,new T.TorusGeometry(.057,.006,4,14,Math.PI).rotateZ(Math.PI),gold)
        }
      }
      if(i)surface(f,west([197,652,251,671,252,695,197,684]),u,b+2.843,.259,ww-.098,.524)
      else lettering(w,f,6,u,b+3.084,.259,3.317,.328)
      shade(f,u,b+3.515,ww+.412,1.774)
    }
    const railY=y+3.664
    surface(f,west([213,559,249,570,247,647,213,636]),u,railY,.081,1.402,1.984)
    frame(f,u,railY,.126,1.436,2.014,.136,.233,light)
    arch(f,u,railY+1.977,.097,.772,.233,.166,.221,light)
    rail(f,u,railY,.435,1.77,.88,0xe4dfd2)
    const base=y+6.938
    surface(f,eastSash,u,base,.091,1.702,2.249)
    frame(f,u,base,.088,1.764,2.318,.145,.231,light)
    box(u,base+1.125,.157,.053,2.26,.084,teal)
    for(const h of [-.084,2.365])box(u,base+h,.11,2.144,.129,.39,light)
    surface(f,east([780,244,849,134,856,179,791,290]),u,base+2.437,.112,1.986,.666)
    arch(f,u,base+2.425,.144,.959,.564,.132,.242,light)
    arch(f,u,base+2.418,.196,.982,.672,.059,.257,stone)
    for(const s of [-1,1])box(u+s*.884,base+2.507,.272,.322,.178,.351,stone)
    // The uppermost short openings are set back under the cornice.
    if(top-base>4.5){
      surface(f,eastSash,u,top-1.923,.082,1.067,1.233)
      frame(f,u,top-1.923,.124,1.128,1.258,.109,.179,light)
    }
  }
  hotelDoor(w,f,c,y)
  arch(f,c,y+3.44,.162,1.153,.642,.156,.33,light)
  arch(f,c,y+3.462,.201,1.331,.778,.083,.354,stone)
  // The volutes curl outwards from the arch. The swag hangs from a
  // fluted shelf beneath the oval cross-light, one loop on either side.
  box(c,y+4.497,.163,2.546,.432,.338,light)
  for(const s of [-1,1]){
    const path=[new T.Vector3(s*.037,.127,.016),new T.Vector3(s*.545,-.054,.066),new T.Vector3(s*1.103,.146,.016)]
    for(const h of [4.416,4.48])f.solid(c,y+h,.364,new T.TubeGeometry(new T.CatmullRomCurve3(path),18,.034,7),light)
    const scroll=[]
    for(let k=0;k<=32;k++){
      const a=k*.197,r=.236-k*.006
      scroll.push(new T.Vector3(s*(1.625-r*Math.cos(a)),r*Math.sin(a),.014))
    }
    scroll.unshift(new T.Vector3(s*1.092,.682,0),new T.Vector3(s*1.163,.334,.005))
    f.solid(c,y+3.966,.422,new T.TubeGeometry(new T.CatmullRomCurve3(scroll),40,.055,7),light)
    f.ball(c+s*1.623,y+3.966,.441,.092,.088,.076,stone)
  }
  for(let k=-10;k<=10;k++)box(c+k*.119,y+4.714,.376,.048,.207,.086,stone,0,-.261)
  for(const [v,width,h,d] of [[4.606,2.694,.081,.463],[4.822,2.824,.106,.553],[4.91,2.946,.069,.583]])
    box(c,y+v,d*.491,width,h,d,light)
  box(c,y+4.536,.392,.305,.317,.229,light)
  for(let i=-1;i<=1;i++)box(c+i*.092,y+4.532,.51,.033,.206,.024,stone)
  f.solid(c,y+5.598,.087,new T.CircleGeometry(.636,36).scale(.836,1,1),0x193036)
  box(c,y+5.598,.109,.046,1.168,.042,teal)
  box(c,y+5.598,.109,.947,.046,.042,teal)
  for(const [r,t,d] of [[.646,.084,.151],[.74,.034,.122]])f.solid(c,y+5.598,d,new T.TorusGeometry(r,t,7,36).scale(.836,1,1),light)
  box(c,y+6.632,.465,6.476,.266,1.292,light)
  for(let i=0;i<6;i++)volute(f,c+(i-2.5)*1.137,y+6.53,1.083,.434,west([54,370,120,393,102,455,49,432]))
  // Project each end of the gallery back to the wall with its own shutters.
  box(c,y+8.156,.487,6.201,2.801,1.123,teal)
  surface(f,west([26,113,239,339,235,455,8,306]),c,y+6.798,1.059,6.19,2.766)
  for(const s of [-1,1]){
    const x=c+s*3.111
    for(let i=0;i<19;i++)box(x,y+7.741+i*.075,.637,.062,.045,.72,teal,0,.016)
    for(const d of [.227,1.026])box(x,y+8.181,d,.092,2.728,.093,teal)
  }
  for(let i=0;i<=8;i++)box(c+(i-4)*.773,y+8.156,1.077,.052,2.763,.086,teal)
  for(const h of [6.84,7.559,9.088,9.571,9.671])box(c,y+h,.509,6.414,.089,1.284,teal)
  for(const s of [-1,1]){
    const u=c+s*1.41
    surface(f,eastSash,u,y+9.824,.068,1.224,1.25)
    frame(f,u,y+9.824,.123,1.249,1.27,.145,.192,light)
    arch(f,u,y+11.109,.127,.861,.443,.152,.22,light)
  }
}

// Charles Grech and the narrower entrances west of St Barbara's.
// Horizontal order follows the camera looking from the corner down the street.
export function zampa(w,f,top){
  const {L,box}=f,y=f.grade(L/2),oak=0x93613a
  cornice(f,top)
  const [jewels,cafe]=galleryBays
  jeweller(w,f,jewels[0],f.grade(jewels[0]),jewels[1])
  grechCafe(w,f,cafe[0],f.grade(cafe[0]),cafe[1],room)
  sideDoors(w,f,shopCase,frame,arch,lettering)
  // Square cross-light above the watch shop. The other two balconies
  // have actual voids in the building shell, cut and lined in loggia().
  surface(f,['rc-grech',3886,2592,[3547,779,3731,731,3748,921,3555,954]],14.296,y+4.597,.068,1.014,1.104)
  for(const s of [-1,1])box(14.296+s*.53,y+5.144,.106,.064,1.223,.137,light)
  const shutter=shop([657,58,722,28,725,120,666,147])
  for(const [k,u] of [1.513,4.574,6.731,9.913,14.296].entries()){
    // Leave the illuminated gallery clear of any windows behind it.
    if(k!==1&&k!==2){
      for(const s of [-1,1]){
        const x=u+s*.617
        for(let n=-1;n<=1;n++)box(x+.083*n,y+7.283,.155,.053,.271,.247,light)
      }
      for(const [v,d,span] of [[7.453,.414,2.192],[7.523,.464,2.279],[10.224,.288,2.288],[10.306,.431,2.492]])
        box(u,y+v,.142,span,.072,d,light)
    }
    const ww=k===1||k===2?1.366:1.823
    if(k!==1&&k!==2){
      surface(f,shutter,u,y+7.597,.081,ww,2.518)
      frame(f,u,y+7.597,.121,ww,2.548,.112,.198,light)
      box(u,y+8.82,.129,.051,2.521,.151,oak)
    }
    surface(f,shutter,u,top-2.358,.081,ww*.787,1.563)
    frame(f,u,top-2.358,.106,ww*.794,1.602,.088,.189,light)
  }
  const c=5.363,b=y+6.554
  box(c,b+.213,.454,4.762,.275,1.125,light)
  for(let i=0;i<5;i++){
    const x=c+(i-2)*1.057
    box(x,b-.118,.425,.305,.604,.758,light)
    box(x,b-.22,.774,.317,.448,.298,light,0,-.565)
    box(x,b+.034,.54,.426,.099,1.033,stone)
  }
  arch(f,c,b+2.565,.05,2.167,.891,.254,.257,light)
  box(c,b+1.57,.431,4.447,2.413,.955,oak)
  surface(f,['rc-grech',3886,2592,[1995,705,2409,477,2415,832,1990,979]],c,b+.357,.924,4.454,2.414)
  for(const v of [.348,1.071,2.349,2.793])box(c,b+v,.474,4.677,.093,1.064,oak)
  for(let i=0;i<=7;i++)box(c+(i-3.5)*.635,b+1.737,.952,.038,1.342,.067,oak)
  for(const s of [-1,1]){
    const g=new T.PlaneGeometry(.847,2.411)
    const uv=g.attributes.uv
    for(let i=0;i<4;i++){
      const v=uv.getY(i),a=uv.getX(i)
      uv.setXY(i,(2419+39*a)/3886,1-(829-342*v+8*a)/2592)
    }
    f.solid(c+s*2.231,b+1.567,.468,g.rotateY(s*Math.PI*.5),'rc-grech')
    box(c+s*2.231,b+1.738,.498,.061,1.361,.071,oak)
  }

}

// The façade faces the street across five short map edges. The low stair,
// portal and stepped entablature have real depth. No part of the pavement,
// people or scaffolding in the source pictures is projected on the building.
export function barbara(w,f,top){
  const {box,L}=f,u=L/2,y=f.grade(u),spring=y+7.035
  const elevation=q=>['rc-barbara',260,370,q]
  box(u,y+.682,.098,L,1.386,.359,'dark')
  for(const s of [-1,1]){
    const a=u+s*3.306
    surface(f,church(s<0?[81,71,115,71,114,166,82,166]:[263,74,294,75,294,161,264,159]),a,y+1.629,.087,1.467,4.243)
    frame(f,a,y+1.596,.118,1.547,4.333,.184,.242,light)
    surface(f,elevation([148,85,179,69,187,136,154,149]),a,spring+1.694,.085,1.461,3.838)
    frame(f,a,spring+1.694,.12,1.535,3.838,.111,.257,stone)
    for(const v of [1.478,5.603])box(a,spring+v,.149,1.925,.146,.458,light)
    for(const x of [u+s*1.886,u+s*(u-.403)]){
      box(x,y+7.288,.176,.631,14.516,.538,light)
      for(const h of [1.304,6.154,7.949,13.621]){
        box(x,y+h,.255,.792,.218,.606,stone)
        box(x,y+h+.192,.255,.937,.146,.742,light)
      }
      for(const h of [6.16,13.578])surface(f,church([123,44,146,45,144,63,124,61]),x,y+h-.397,.573,.79,.628)
    }
  }
  for(const s of [-1,1]){
    const x=u+s*1.89
    f.column(x,y+3.712,.488,.279,.333,4.891,light,14)
    for(const h of [1.314,1.606,5.926,6.239])f.column(x,y+h,.479,.409,.412,.187,stone,14)
  }
  for(const [v,d,t] of [[1.244,.573,.132],[6.277,.875,.157],[6.44,1.015,.176],[7.692,.874,.162],[7.91,1.139,.243],[8.086,1.29,.127],[14.095,1.059,.213],[14.342,1.236,.285]])
    box(u,y+v,d*.393,L+.145,t,d,light)
  box(u,y+7.083,.355,L,.989,.698,stone)
  surface(f,church([60,22,324,22,320,43,59,43]),u,y+6.7,.71,L-.294,.739)
  box(u,y+3.31,.274,3.065,5.061,.65,stone)
  surface(f,church([164,101,211,101,211,195,164,195]),u,y+.792,.628,2.052,3.968)
  frame(f,u,y+.788,.659,2.187,4.028,.207,.334,bronze)
  surface(f,church([145,50,231,50,232,99,145,99]),u,y+4.611,.717,3.576,1.609)
  for(const s of [-1,1])box(u+s*.844,y+5.994,.719,1.979,.162,.546,stone,-s*.422)
  for(let i=0;i<5;i++)box(u,y+.076+i*.156,.623,4.727-i*.286,.16,2.332-i*.297,light)
  w.block(...f.at(u,.854),4.67,1.764,f.yaw)
  const b=y+8.053
  surface(f,['rc-niche',246,370,[35,17,205,18,210,279,38,277]],u,b,.173,3.112,5.371)
  arch(f,u,b+3.775,.149,1.484,1.506,.177,.371,light)
  arch(f,u,b+3.773,.287,1.654,1.694,.084,.294,stone)
  for(const s of [-1,1])box(u+s*1.559,b+1.873,.354,.199,3.815,.366,light)
  for(const [h,width] of [[0,2.018],[.183,1.762],[1.372,1.456]])box(u,b+h,.271,width,.193,.67,light)
  box(u,b+.787,.296,1.249,1.059,.516,stone)
  surface(f,['rc-niche',246,370,[97,198,142,198,144,258,93,258]],u,b+.264,.56,1.091,1.051)
  surface(f,elevation([77,49,126,28,141,42,75,78]),u,top-1.29,.121,4.964,1.29)
  for(const s of [-1,1]){
    box(u+s*1.387,top-.352,.241,3.21,.184,.609,light,-s*.435)
    box(u+s*1.387,top-.174,.296,3.27,.092,.763,stone,-s*.435)
  }
}

// The OSM block on the north extends across multiple addresses. Leave the
// gallery end caps and individual casement openings visible between shops.
export function oppositeShops(w,f,top){
  const {L,box}=f,y=f.grade(L/2)
  cornice(f,top)
  const shutters=east([227,234,251,260,246,346,220,321])
  // The May 2026 approach shows a single arch at Linen & Co. between
  // Randazzo and the Reserve cafe. There is no third shop in that interval.
  melior(w,f,top,shutters)
  const c=1.985,width=3.612
  shopCase(w,f,c,y,width,'brass',0x949795,.189,3.015,.122)
  opticalWindow(w,f,c,y,width)
  box(c,y+3.319,.179,3.864,.633,.253,0xe4e2d9)
  lettering(w,f,8,c,y+3.335,.318,5.825,.397)
  for(const h of [4.273,7.73,11.294]){
    highWindow(f,c,y+h,shutters,0x29413c)
    rail(f,c,y+h,.363,1.891,.815,'iron')
  }
  const a=6.53
  shopCase(w,f,a,y,4.288,'fashion',0x4b4138,.076,3.36,.153)
  box(a,y+2.907,.222,4.292,.462,.115,0x483d35)
  lettering(w,f,9,a,y+2.943,.291,5.113,.414)
  arch(f,a,y+3.32,.051,2.129,1.508,.227,.251,light)
  for(let i=0;i<=32;i++){
    const k=i/16-1
    const h=Math.sqrt(1-k*k)*1.51
    box(a+2.096*k,y+3.326+h/2,.082,.139,h+.024,.133,0x3b3531)
  }
  shade(f,a,y+4.25,4.624,2.152)
  // The silver scarf rail, folded cloth and hat trees sit under one blind.
  for(const x of [a-1.628,a-.099]){
    for(const side of [-1,1]){
      f.column(x+side*.63,y+.63,1.374,.021,.021,1.258,bronze)
      box(x+side*.63,y+.069,1.374,.054,.057,.732,bronze)
    }
    box(x,y+1.271,1.374,1.413,.044,.041,bronze)
    for(let j=0;j<13;j++){
      const cloth=[0x39627d,0x3d3a5b,0x8c5559,0x937562,0xb69e93,0xb7ab87,0x465657,0x624455][j*3%8]
      const px=x+(j-6)*.094,h=.95+.16*Math.sin(j*3.62),d=1.394+.024*Math.cos(j)
      box(px,y+1.249-h/2,d,.134,h,.172,cloth,.049*Math.cos(j))
      for(const v of [.049,.085,.182])box(px,y+1.249-h+v,d+.091,.124,.014,.013,cream)
      f.solid(px,y+1.286,d,new T.TorusGeometry(.041,.008,5,12).rotateY(Math.PI/2),bronze)
    }
    w.block(...f.at(x,1.374),1.36,.65,f.yaw)
  }
  for(const x of [a+.893,a+1.65]){
    f.column(x,y+.066,1.147,.241,.285,.12,black,12)
    f.column(x,y+.918,1.147,.031,.032,1.764,bronze)
    for(let i=0;i<6;i++){
      const v=y+.495+i*.238
      f.column(x,v,1.147,.292,.292,.038,0xccab75,17)
      f.column(x,v+.083,1.147,.144,.178,.149,0xe2c598,14)
      f.column(x,v+.053,1.147,.166,.174,.044,[0x4c3729,green,0x8e3d29][i%3],14)
    }
    w.block(...f.at(x,1.147),.551,.551,f.yaw)
  }
  w.block(...f.at(4.556,.141),9.112,.356,f.yaw)
}

// Distances along each mapped wall, opening width, interior depth and soffit.
// Keep the thresholds fixed even when the street changes grade at the corner.
// All offsets use the original long OSM frontage from the Wembley corner.
// The Sterling party wall on the map is not the edge of the shop windows.
export const row={corner:9.25,sterling:24.33,club:32.18,end:44.53}
const meliorAxis=12.105
export const stElmoOpening=L=>[L-30.756,1.041,1.94,2.463]
export const shopOpenings=new Map([
  [261427493,{edge:0,bays:()=>[lookOpening,sphinxOpening,casaOpening]}],
  ...upperRecesses,...centreRecesses,
  [261426826,{edge:0,bays:()=>[
    [1.432,1.194,.721,2.824],[3.377,1.141,.803,2.972],[5.051,1.025,.722,2.673],[6.669,1.104,.738,2.651],
    [9.169,1.324,.712,2.856],[16.31,2.668,5.712,3.97],[25.23,1.93,2.39,2.72],[39.272,1.286,.727,2.761]
  ]}],
  [730430041,{edge:3,bays:()=>merchantCases}],
  [261426806,{edge:4,bays:L=>[...bridgeOpenings(L),...gugarDoors(L),stElmoOpening(L),...paintedLowerCuts(L),...paintedUpperCuts(L),[L-2.032,1.976,1.789,3.094]]}],
  [6061482,{edge:2,bays:()=>[[southBays[5],2.501,3.6,3.52],[southBays[6],3.371,2.7,3.45],[southBays[7],3.371,2.7,3.45]]}],
  [547689915,{edge:3,bays:L=>[[L/2-7.059,2.367,2.3,2.8],[L/2-3.597,2.493,2.85,2.8],[L/2,2.32,4.15,3.44]]}],
  [547689926,{edge:3,bays:()=>galleryBays}],
  [730430040,{edge:1,bays:()=>{
    const width=row.club-row.sterling
    return [[row.corner+meliorAxis,3.68,3.85,4.27],
      [row.sterling+width*.247,2.68,1.28,3.07],[row.sterling+width*.753,2.68,2.58,3.07],
      [row.club+2.07,2.36,4.3,5.17]]
  }}]
])

function downlight(w){
  return w.mats.displayLight??=new T.MeshBasicMaterial({color:0xffedbd,name:'Warm cabinet light'})
}
function room(w,f,u,y,width,depth,h,wall,floor){
  const {box}=f
  box(u,y+.033,-depth*.5,width,.094,depth+.06,floor)
  box(u,y+h-.039,-depth*.5,width,.094,depth+.04,wall)
  box(u,y+h*.5,.045-depth,width,h,.065,wall)
  for(const s of [-1,1]){
    box(u+s*(width*.5-.026),y+h*.5,-depth*.5,.066,h,depth,wall)
    box(u+s*(width*.5-.064),y+.141,-depth*.5,.044,.14,depth,bronze)
    for(let k=0;k<3;k++){
      const d=-depth*(.167+k/3)
      f.column(u+s*width*.302,y+h-.092,d,.084,.066,.034,black,12)
      f.column(u+s*width*.302,y+h-.113,d,.056,.056,.013,downlight(w),12)
    }
  }
}
function handles(f,u,y,d,h,metal){
  for(const s of [-1,1]){
    const x=u+.087*s
    f.column(x,y,d,.014,.014,h,metal)
    for(const sign of [-1,1])f.box(x,y+sign*(h/2-.049),d-.046,.02,.021,.098,metal)
  }
}
function hotelDoor(w,f,u,y){
  const {box,ball,column}=f,blue=0x1c374c,edge=0x305067,brass=0xc39c55
  room(w,f,u,y,2.32,4.15,3.44,0xe0cfac,'light')
  // Vaulted lobby seen through two panes. A sample of a Maltese carved
  // vault supplies only the distant ceiling, clear of any passers-by.
  surface(f,['pf-entry',440,440,[71,2,398,2,398,210,71,210]],u,y+1.9,-4.01,2.19,1.45)
  box(u,y+1.025,-4,1.256,1.92,.062,0x5b4130)
  frame(f,u,y+.076,-3.95,1.286,1.941,.085,.1,0xb9955d)
  for(let k=0;k<3;k++){
    const d=-1.42-1.166*k
    arch(f,u,y+2.559,d,1.014,.75,.152,.157,light)
    for(const s of [-1,1]){
      const x=u+s*1.078
      box(x,y+1.29,d,.16,2.61,.203,light)
      for(const h of [.134,2.476,2.562])box(x,y+h,d,.233,.093,.297,stone)
    }
    box(u,y+3.033,d,.019,.57,.019,brass)
    ball(u,y+2.694,d,.083,.185,.083,downlight(w))
    for(let n=0;n<6;n++){
      const a=n*Math.PI/3,x=u+Math.cos(a)*.228,z=d+Math.sin(a)*.228
      f.solid(u,y+2.584,d,new T.BoxGeometry(.45,.019,.022).rotateY(a),brass)
      column(x,y+2.638,z,.032,.019,.117,brass)
      ball(x,y+2.735,z,.036,.077,.036,downlight(w))
    }
  }
  box(u,y+.114,-2.14,1.291,.015,3.39,0x742c21)
  for(const s of [-1,1]){
    box(u+s*.58,y+.127,-2.14,.019,.007,3.391,gold)
    const x=u+s*1.331
    box(x,y+1.88,.206,.364,3.789,.497,light)
    for(const [h,width,t] of [[.222,.448,.477],[.494,.459,.094],[3.429,.393,.136],[3.694,.46,.365],[3.888,.51,.078]])
      box(x,y+h,.253,width,t,.456,stone)
    // The blue door leaves fold back along the inner walls of the reveal.
    const a=u+s*1.056
    box(a,y+1.527,-.405,.105,2.849,1.174,blue)
    for(const h of [.243,1.088,2.817])box(a-s*.05,y+h,-.405,.059,.107,1.172,edge)
    for(const d of [-.925,.118])box(a-s*.05,y+1.517,d,.067,2.791,.094,edge)
    for(const h of [.331,1.129,2.613])column(a,y+h,.187,.033,.033,.147,brass)
    for(let k=0;k<4;k++)box(x+(k-1.5)*.066,y+1.973,.459,.027,2.802,.031,stone)
    // Paired brass plaques, red guide plate and individual picture lights.
    const p=u+s*1.738
    box(p,y+1.936,.219,.47,.481,.083,0x5c4b35)
    box(p,y+1.936,.266,.439,.448,.017,0xd6b46c)
    frame(f,p,y+1.731,.28,.405,.406,.007,.01,bronze)
    lettering(w,f,7,p,y+1.953,.288,.423,.069)
    lettering(w,f,18,p,y+1.86,.289,.372,.043)
    lettering(w,f,11,p,y+2.052,.29,.725,.094)
    box(p,y+2.603,.259,.134,.198,.147,brass)
    box(p,y+2.502,.286,.113,.015,.086,downlight(w))
    if(s<0){
      box(p,y+1.474,.217,.312,.325,.083,0xb51e25)
      lettering(w,f,19,p,y+1.525,.269,.383,.062)
      lettering(w,f,20,p,y+1.414,.269,.446,.085)
    }
    const z=.746
    for(const [h,sz,t] of [[.075,.504,.15],[.167,.419,.056],[.345,.36,.341],[.554,.45,.098]])
      box(x,y+h,z,sz,t,sz,light)
    for(const [h,r1,r2,t] of [[.627,.132,.184,.056],[.716,.083,.114,.139],[.815,.211,.095,.113],[.945,.278,.202,.158],[1.042,.242,.281,.051],[1.088,.279,.241,.058]])
      column(x,y+h,z,r1,r2,t,0x65675f,16)
    for(let j=0;j<24;j++){
      const t=2.4*j,r=.061*Math.sqrt(j),xx=x+r*Math.cos(t),zz=z+r*Math.sin(t),h=1.33-r*.64
      ball(xx,y+h,zz,.088,.114,.073,[0x375632,0x617439,0x33452a][j%3],5)
      if(j%3)ball(xx,y+h+.098,zz,.057,.052,.064,j%2?0x9f1c24:0xc93233,6)
    }
    w.block(...f.at(x,z),.544,.537,f.yaw)
  }
  box(u,y+.074,.298,2.407,.149,.95,light)
  box(u,y+.157,.131,1.626,.014,.789,0x34302d)
  glass(w,f,u,y+.132,-.091,2.053,2.761)
  frame(f,u,y+.146,-.088,2.069,2.777,.057,.113,blue)
  box(u,y+1.531,-.058,.022,2.752,.028,bronze)
  handles(f,u,y+1.414,.021,1.172,brass)
  glass(w,f,u,y+2.951,.045,2.157,.453)
  const fan=new T.Shape()
  fan.absellipse(0,0,1.151,.642,0,Math.PI,false,0);fan.closePath()
  f.solid(u,y+3.435,.145,new T.ShapeGeometry(fan),0x5a5a49)
  arch(f,u,y+3.435,.146,1.124,.613,.039,.086,blue)
  for(const h of [2.942,3.443])box(u,y+h,.164,2.343,.098,.208,blue)
  w.block(...f.at(u,.171),3.967,.38,f.yaw)
}

function watchRoom(w,f,u,y,width,panerai){
  const {box,solid}=f,depth=panerai?2.85:2.3,ebony=0x19191b,oak=panerai?0xc7945c:0x897967
  room(w,f,u,y,width,depth,2.8,panerai?0x363b3a:0x685c4b,panerai?0x273545:0xa39680)
  frame(f,u,y+.065,.085,width,2.744,.104,.261,ebony)
  box(u,y+3.112,.121,width+.229,.663,.275,ebony)
  for(const h of [2.815,3.391])box(u,y+h,.153,width+.265,.041,.311,0x353536)
  if(panerai){
    lettering(w,f,13,u,y+3.109,.27,3.618,.372)
    const b=y+1.64,z=-depth+.161
    solid(u,b,z,new T.CircleGeometry(.803,40),0x14282e)
    solid(u,b,z+.009,new T.TorusGeometry(.792,.024,5,36),0x929685)
    for(let k=0;k<12;k++){
      const a=k*Math.PI/6,x=u+.615*Math.sin(a),h=b+.615*Math.cos(a)
      if(k%3===0)lettering(w,f,27+k/3,x,h,z+.034,2.568,.214)
      else box(x,h,z+.03,.043,.136,.019,0xc8efd3,-a)
    }
    box(u-.142,b+.083,z+.051,.394,.038,.02,cream,-.525)
    box(u+.183,b+.167,z+.073,.586,.027,.02,cream,.749)
    f.ball(u,b,z+.087,.047,.047,.017,gold)
    box(u-.53,y+.397,-1.671,.688,.237,.677,0x515135)
    box(u-.53,y+.648,-1.948,.691,.623,.153,0x636243,0,-.116)
    for(const s of [-1,1])box(u-.53+.32*s,y+.549,-1.682,.095,.38,.616,0x565538)
  }else{
    lettering(w,f,14,u,y+3.185,.272,4.663,.312)
    lettering(w,f,15,u,y+2.967,.272,2.913,.122)
    // IWC's store photograph shows twin lit cabinets below bookcases.
    box(u,y+1.29,-2.132,2.041,2.418,.158,0x432b1d)
    for(const s of [-1,1]){
      const x=u+s*.478
      box(x,y+1.429,-2.013,.862,.701,.09,0xcc9e61)
      box(x,y+1.097,-1.902,.864,.057,.32,downlight(w))
      box(x,y+1.762,-1.932,.873,.027,.232,downlight(w))
      for(let k=-2;k<=2;k++){
        const a=x+k*.15,h=1.321+.061*Math.cos(k*2)
        box(a,y+(1.12+h)/2,-1.896,.036,h-1.12,.054,bronze)
        box(a,y+h,-1.874,.069,.123,.054,gold)
        solid(a,y+h,-1.839,new T.CircleGeometry(.04,12),k%2?cream:black)
      }
      for(let k=0;k<8;k++)box(x+s*(.38-.075*k),y+2.107,-1.996,.069,.348+.047*Math.cos(k),.165,k%3?cream:0x846a46)
      for(const h of [.732,1.01,1.854])box(x,y+h,-1.939,.931,.067,.32,0x5a3a25)
    }
  }
  for(const s of [-1,1]){
    const x=u+s*(width/2-.187)
    box(x,y+1.431,-depth*.565,.23,2.499,depth*.818,oak)
    for(const h of [.942,1.483,2.034,2.434]){
      box(x-s*.098,y+h,-depth*.544,.219,.064,depth*.79,oak)
      box(x-s*.174,y+h-.037,-depth*.544,.046,.016,depth*.733,downlight(w))
    }
  }
  // A walk-by view alternately reveals the foreground stand and wall dial.
  const c=u+(panerai?-.587:.587)
  box(c,y+.472,-.319,.995,.802,.577,oak)
  box(c,y+.908,-.32,1.036,.079,.606,bronze)
  for(let i=0;i<3;i++){
    const x=c+.299*(i-1),b=y+.952+(i%2)*.133
    box(x,(b+y+.923)/2,-.291,.228,b-y-.912,.19,cream)
    box(x,b+.116,-.288,.027,.208,.026,gold)
    box(x,b+.199,-.272,.09,.219,.085,i===2?0x372b23:0x21262e)
    solid(x,b+.199,-.224,new T.CircleGeometry(.056,16),i?0x1e3148:cream)
    solid(x,b+.199,-.223,new T.TorusGeometry(.057,.009,4,14),i%2?gold:0xb6b1a3)
    box(x-.012,b+.214,-.216,.007,.039,.004,gold,.689)
  }
  glass(w,f,u,y+.075,.08,width-.077,2.63)
  box(u,y+1.427,.098,.052,2.665,.087,ebony)
  box(u+(panerai?.119:-.119),y+1.379,.154,.023,.789,.055,bronze)
  w.block(...f.at(u,.096),width+.18,.234,f.yaw)
}

function bust(f,x,b,d,size,tint){
  f.column(x,b+.04,d,size*.58,size*.61,.081,bronze,12)
  const profile=[[0,.09],[.415,.09],[.42,.143],[.518,.557],[.67,.821],[.68,.873],[.619,.91],[.332,1.019],[.281,1.145],[0,1.145]]
  const form=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),24).scale(size,size,size*.76)
  f.solid(x,b,d,form,tint)
  const path=new T.CatmullRomCurve3([[-.318,1.016,.135],[-.291,.79,.453],[0,.45,.406],[.291,.79,.453],[.318,1.016,.135]].map(p=>new T.Vector3(...p).multiplyScalar(size)))
  f.solid(x,b,d,new T.TubeGeometry(path,16,.009,5),gold)
  f.ball(x,b+.423*size,d+size*.413,.029,.049,.023,0xe3d6b4)
}

function jeweller(w,f,u,y,width){
  const {box}=f
  room(w,f,u,y,width,1.72,2.91,0x846f54,'light')
  surface(f,'rings',u,y+.149,-1.599,width-.138,2.437)
  for(const s of [-1,1]){
    const x=u+s*.766
    box(u+s*.436,y+1.388,.054,.074,2.806,.146,black)
    box(x,y+2.321,-.242,.636,.583,.423,0x393337)
    box(x,y+2.038,-.247,.597,.022,.395,downlight(w))
    bust(f,x,y+.622,-.395,.331,s===1?0xe5d1ab:0x3a3027)
    frame(f,x,y+.447,.044,.642,2.206,.057,.166,black)
  }
  glass(w,f,u,y+.071,.127,width,2.768)
  frame(f,u,y+.049,.143,width+.058,2.805,.117,.257,black)
  handles(f,u,y+1.324,.241,.894,bronze)
  zampaSign(w,f,u,y,width)
  w.block(...f.at(u,.153),width+.193,.334,f.yaw)

}

function opticalWindow(w,f,u,y,width){
  const {box}=f
  box(u,y+1.401,.295,width-.216,1.673,.113,0xa0977c)
  for(let j=0;j<6;j++){
    const h=y+.721+j*.252
    box(u,h,.415,width-.257,.024,.234,0xdfcda8)
    for(let k=-3;k<=3;k++){
      const x=u+k*.267,tint=[0x392b24,0x283237,0x534139,0x1b201e][(k+7*j+3)%4]
      for(const s of [-1,1]){
        const a=x+s*.042
        f.solid(a,h+.061,.461,new T.CircleGeometry(.036,10).scale(1,.79,1),tint)
        f.solid(a,h+.061,.463,new T.TorusGeometry(.036,.004,4,10).scale(1,.79,1),k%2?bronze:black)
        box(a+s*.033,h+.046,.41,.008,.009,.093,black,0,-.235)
      }
      box(x,h+.072,.461,.026,.007,.013,gold)
    }
  }
  frame(f,u,y+.562,.424,width-.202,1.703,.066,.241,bronze)
  glass(w,f,u,y+.6,.54,width-.283,1.648)
  w.block(...f.at(u,.363),width,.41,f.yaw)
}

// Projected joints divide the limestone piers. The shop windows interrupt
// each course instead of sitting over a continuous wall.
function courses(f,left,right,y,h){
  const u=(left+right)*.5
  for(let i=0;i<h;i++){
    const depth=i%4===1?.175:.167
    f.box(u,y+.176+i*.353,depth/2-.018,right-left,.325,depth,light)
  }
}
function highWindow(f,u,y,sample,paint){
  surface(f,sample,u,y,.067,1.496,2.178)
  frame(f,u,y,.12,1.584,2.22,.142,.239,light)
  f.box(u,y+1.128,.102,.052,2.193,.105,paint)
  for(const v of [-.089,2.317,2.432])f.box(u,y+v,.182,1.941,.105,.415,light)
}
function melior(w,f,top,shutters){
  const {box,L}=f,u=meliorAxis,y=f.grade(u),mid=(4.012+L)/2
  room(w,f,u,y,3.68,3.85,4.27,stone,'light')
  box(u,y+.102,-.772,1.284,.019,1.56,0x2b2824)
  box(u,y+.038,.271,3.753,.117,.603,0x44413b)
  surface(f,'cafe',u,y+.101,-3.72,1.634,2.874)
  arch(f,u,y+2.766,-3.65,.81,.679,.132,.17,light)
  for(const s of [-1,1]){
    const p=u+s*2.226
    courses(f,s<0?9.112:u+1.832,s<0?u-1.832:L,y,17)
    box(u+s*1.681,y+1.386,.08,.331,2.802,.469,0xe2dccb)
    box(u+s*1.493,y+2.912,.066,.696,.328,.511,0xe2dccb)
    box(u+s*1.493,y+3.749,.066,.696,1.434,.511,0xe2dccb)
    box(u+s*1.137,y+3.531,.023,.055,1.672,.157,black)
    box(u+s*1.432,y+1.405,-.616,.036,2.684,1.169,0x52514a)
    box(u+s*1.431,y+1.368,.01,.048,2.729,.062,black)
    box(u+s*1.137,y+1.372,-.337,.033,1.032,.051,bronze)
    box(p,y+2.523,.231,.243,.369,.187,black)
    box(p,y+2.523,.33,.155,.29,.033,downlight(w))
    if(s===-1){
      box(p,y+2.048,.193,.482,.516,.067,gold)
      lettering(w,f,23,p,y+2.052,.237,.941,.088)
      lettering(w,f,24,p,y+1.958,.237,.766,.068)
      for(const side of [-1,1])box(p+side*.089,y+2.195,.241,.215,.022,.027,bronze,side*.557)
    }
    // Black shelving at stool height and a receding row of individual seats.
    for(let i=0;i<3;i++){
      const d=-1.34-i*.862,x=u+s*1.036
      box(u+s*1.605,y+1.081,d,.425,.069,.863,0x895931)
      f.column(x,y+.787,d,.205,.202,.064,0xb38558,16)
      for(const a of [-1,1])for(const b of [-1,1])box(x+a*.117,y+.45,d+b*.121,.043,.659,.043,0x93613e,-a*.156,b*.115)
      box(u+s*1.729,y+2.461,d,.142,.287,.156,black)
      for(const h of [2.315,2.612])box(u+s*1.729,y+h,d,.128,.018,.139,downlight(w))
    }
  }
  const seam=L-.412
  for(const h of [.18,.469,4.713,5.751])box(seam,y+h,.177,.742,.116,.244,stone)
  box(seam,y+2.939,.118,.561,5.879,.194,light)
  f.column(seam+.18,y+2.903,.277,.048,.048,5.783,0x504e46)
  for(const h of [.568,1.895,3.749,5.311])f.column(seam+.18,y+h,.279,.061,.061,.069,0x453b2d)
  // Nearly square upper window with two rounded corners in a pale surround.
  box(u,y+3.629,.025,2.329,1.767,.051,0x384040)
  const head=new T.Shape()
  head.moveTo(-1.17,0);head.lineTo(-1.17,.26);head.quadraticCurveTo(-1.17,.715,-.735,.715)
  head.lineTo(.735,.715);head.quadraticCurveTo(1.17,.715,1.17,.26);head.lineTo(1.17,0);head.closePath()
  f.solid(u,y+4.242,.036,new T.ShapeGeometry(head),0x363838)
  // A continuous flat stone fillet follows the two radiused corners.
  const trim=new T.Shape()
  trim.moveTo(-1.841,0);trim.bezierCurveTo(-1.841,.69,-1.37,1.019,-.794,1.019)
  trim.lineTo(.794,1.019);trim.bezierCurveTo(1.37,1.019,1.841,.69,1.841,0)
  trim.lineTo(1.145,0);trim.bezierCurveTo(1.145,.311,1.004,.458,.73,.458)
  trim.lineTo(-.73,.458);trim.bezierCurveTo(-1.004,.458,-1.145,.311,-1.145,0);trim.closePath()
  f.solid(u,y+4.463,-.189,new T.ExtrudeGeometry(trim,{depth:.51,bevelEnabled:false,curveSegments:12}),0xe2dccb)
  box(u,y+2.768,.09,2.923,.092,.223,black)
  glass(w,f,u,y+2.814,.107,2.256,1.719)
  lettering(w,f,10,u,y+3.161,.133,4.123,.351)
  lettering(w,f,21,u,y+4.238,.133,3.37,.273)
  box(u,y+4.021,.134,.46,.019,.022,cream)
  lettering(w,f,22,u,y+3.792,.133,4.582,.318)
  // A double-sided green blade is legible from both approaches.
  const x=u+2.32
  for(const h of [3.561,3.885])box(x,y+h,.435,.061,.044,.761,black)
  f.solid(x,y+3.729,.914,new T.CylinderGeometry(.456,.456,.165,32).rotateZ(Math.PI/2),black)
  for(const s of [-1,1]){
    const face=x+s*.087
    f.solid(face,y+3.729,.914,new T.CircleGeometry(.431,32).rotateY(s*Math.PI/2),0x125840)
    for(const r of [.253,.405])f.solid(face+s*.007,y+3.729,.914,new T.TorusGeometry(r,.017,5,30).rotateY(s*Math.PI/2),0xe9eee4)
    for(let j=-2;j<=2;j++)box(face+s*.017,y+3.751,.913+.069*j,.022,.282-.052*Math.abs(j),.037,cream,0,.24*j)
  }
  w.block(...f.at(u,.133),L-9.112,.285,f.yaw)
  reserveTables(w,f,u)
  const board=u+2.109
  box(board,y+.621,1.68,.591,1.036,.079,black,0,-.134)
  // Black Reserve board with the stacked star-and-R mark and a cup.
  // Its letter planes and illustration share the slope of the A-frame.
  const onBoard=(v)=>1.735-(v-.621)*.135
  for(const [i,h] of [[21,.998],[22,.87]])lettering(w,f,i,board,y+h,onBoard(h),1.182,.112)
  box(board,y+.938,onBoard(.938),.154,.007,.011,cream)
  f.solid(board,y+.584,onBoard(.584),new T.CircleGeometry(.162,28).rotateX(-.134),0xba916a)
  f.solid(board,y+.584,onBoard(.584)+.007,new T.CircleGeometry(.136,28).rotateX(-.134),0x6b4131)
  for(const r of [.096,.078,.053])f.solid(board,y+.583,onBoard(.584)+.011,new T.TorusGeometry(r,.008,4,21,Math.PI*1.51).rotateZ(2.362).rotateX(-.134),cream)
  for(const [v,b] of [[.293,.315],[.243,.219]])box(board,y+v,onBoard(v),b,.011,.015,cream)
  for(const s of [-1,1])box(board+s*.273,y+.548,1.485,.048,1.139,.058,black,0,.265)
  w.block(...f.at(board,1.597),.59,.523,f.yaw)
  // Above the portal the gallery overhangs the white stone hood.
  for(const h of [5.987,6.152,9.585,13.019])box(mid,y+h,.101,L-4.012,.152,.423,light)
  for(let i=0;i<4;i++){
    const a=mid+(i-1.5)*2.797
    highWindow(f,a,y+10.084,shutters,green)
    rail(f,a,y+10.084,.438,1.695,.88,'iron')
    surface(f,shutters,a,y+13.434,.057,1.117,1.339)
    frame(f,a,y+13.434,.116,1.184,1.391,.104,.154,light)
    if(i===0||i===3){
      highWindow(f,a,y+6.554,shutters,green)
      rail(f,a,y+6.554,.423,1.801,.923,cream)
    }
  }
  const c=mid-.267
  box(c,y+7.841,.383,5.239,2.877,.964,green)
  for(const s of [-1,1])surface(f,'balcony',c+s*1.305,y+6.495,.875,2.621,2.669)
  for(let i=0;i<=10;i++){
    const a=c+(i-5)*.519
    box(a,y+7.828,.902,.071,2.807,.104,dark)
    if(i%2===1)volute(f,a,y+6.39,.917,.429,west([863,211,953,171,945,282,865,303]))
  }
  for(const h of [6.424,7.152,8.851,9.244])box(c,y+h,.465,5.397,.12,1.126,green)
}

// The newer oblique photograph shows gold names on black, veined crowns.
// The straight-on 2016 view fixes the glazing, door and centre sign axes.
export function sterling(w,f){
  const {box,L}=f,c=L/2,y=f.grade(c),marble=0x28272a
  courses(f,0,L*.247-1.341,y,12)
  courses(f,L*.247+1.341,L*.753-1.341,y,12)
  courses(f,L*.753+1.341,L,y,12)
  for(const s of [-1,1]){
    const u=L*(s<0?.247:.753),depth=s<0?1.28:2.58,b=f.grade(u)
    room(w,f,u,b,2.68,depth,3.07,0xcea870,'light')
    surface(f,s<0?'brass':'jeweller',u,b+.13,-depth+.139,2.543,2.736)
    if(s<0){
      box(u,b+.486,-.41,2.327,.863,.867,0xb9986b)
      box(u,b+.967,-.43,2.312,.107,.843,cream)
      box(u,b+1.577,-.81,1.705,1.25,.131,0xdfbc83)
      frame(f,u,b+.949,-.676,1.79,1.278,.052,.184,gold)
      box(u,b+2.17,-.461,1.731,.023,.495,downlight(w))
      bust(f,u,b+1.027,-.413,.681,0xeee0c7)
      for(const a of [-1,1])bust(f,u+a*.591,b+1.023,-.301,.286,0x4e4033)
    }else{
      box(u+.473,b+1.517,.064,.042,2.887,.115,gold)
      box(u-.609,b+1.517,.064,.042,2.887,.115,gold)
      handles(f,u+.476,b+1.344,.181,.764,bronze)
    }
    glass(w,f,u,b+.083,.089,2.612,2.907)
    frame(f,u,b+.066,.096,2.671,2.958,.117,.224,gold)
    for(const sign of [-1,1]){
      box(u+sign*1.439,b+1.565,.128,.194,3.16,.322,light)
      box(u+sign*1.551,b+1.565,.121,.047,3.16,.209,stone)
    }
    box(u,b+3.074,.162,2.989,.099,.493,bronze)
    const g=new T.Shape()
    g.moveTo(-1.381,0);g.lineTo(-1.381,.267);g.quadraticCurveTo(-1.195,.743,0,.792)
    g.quadraticCurveTo(1.195,.743,1.381,.267);g.lineTo(1.381,0);g.closePath()
    f.solid(u,b+3.132,.11,new T.ExtrudeGeometry(g,{depth:.164,bevelEnabled:false,curveSegments:12}),marble)
    for(let k=-6;k<=6;k++){
      const x=k*.191,pts=[]
      for(let j=0;j<7;j++)pts.push(new T.Vector3(x+.025*Math.cos(j*3.6+k)+j*.042*Math.sin(k*4.77),.012+j*(.119-.063*x*x),0))
      f.solid(u,b+3.136,.278,new T.TubeGeometry(new T.CatmullRomCurve3(pts),8,k%3?.003:.007,4),k%3?0x7d766e:0xa4a195)
    }
    arch(f,u,b+3.39,.089,1.436,.589,.172,.129,light)
  }
  box(c,y+2.109,.219,1.022,.579,.117,marble)
  w.block(...f.at(c,.129),L,.279,f.yaw)
}
