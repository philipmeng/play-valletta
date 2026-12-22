// Old Bakery Street looking north. Distances increase from Santa Luċija.
// The shrine above 48 is on the Santa Luċija return. The last four metres
// of this same wall, including the opening at 67, belong to theatreWest.
import * as T from 'three'
import {annaDoor,annaPipe,annaWire,annaRail} from './annaStreet.js'
import {sash,ledge} from './ursulaCentral.js'
import {arc} from './merchantsStone.js'
import {glass,surface} from './storefront.js'

const block=730429487
const both=[-1,1],pi=Math.PI,stone='stone',light='light'
const black=0x222021,iron=0x282927,coal=0x353433,glassGrey=0x454846
const green=0x203f35,pine=0x335446,grey=0x696863,ash=0xafa496
const red=0x813035,claret=0x622934,plum=0x683940,wood=0x704229,oak=0x975d38
const gold=0xbd924d,cream=0xebdfbf,white=0xf1ecdb,pink=0xb97a5e
const bulb=new T.MeshLambertMaterial({color:0xffedb4,emissive:0xffc775,emissiveIntensity:.77})
const roomLight=new T.MeshLambertMaterial({color:0xc19159,emissive:0xe8a051,emissiveIntensity:.24})
const entries=[
  [1.614,1.091,.537,2.524,green],[4.28,1.985,2.42,3.006,'iber'],
  [7.787,1.432,.532,3.13,0x474c49,.435],[10.963,2.328,.628,3.119,'shutter'],
  [14.31,1.18,.553,2.922,wood,.417],[16.14,1.172,.616,2.928,oak,.413],
  [19.064,2.422,2.36,2.481,'rubino'],[21.437,.934,.469,2.778,0xc59f72,.36],
  [24.388,2.745,1.779,2.923,'gasan'],[28.667,1.728,.647,3.378,0x333538],
  [32.2,1.751,.593,2.733,'shutter'],[35.96,3.015,1.882,3.16,'tango'],
  [39.644,1.365,.625,3.096,red],[42.863,1.422,.71,3.467,claret],
  [45.55,1.541,.486,3.048,grey,.417],[48.972,2.651,2.606,2.521,'kamy'],
  [54.122,3.407,3.321,2.974,'gambit'],[58.287,1.473,.521,2.978,grey],
  [61.086,2.01,1.664,3.17,'marco'],[64.957,2.64,1.86,3.009,'display'],
  [69.197,2.433,2.491,3.026,'gtg']
].map(([centre,width,depth,height,kind,r])=>({centre,width,depth,height,kind,r}))
const profile=[[5,19.05],[8,8.772],[9,7.117],[11,8.271],[13,7.708],[18,9.18]]
const belongs=(id,e)=>id===block&&e===0
export const bakeryRubinoCuts=(id,e)=>belongs(id,e)?entries:undefined
export function bakeryRubinoRoofs(id,e,bays){
  if(!belongs(id,e))return
  let i=0
  for(const [end,y]of profile)while(i<end)bays[i++].roof=y
}

// One canvas for the gilded lettering, blades, window cards and numerals.
// The broken arch above RUBINO has its own shaped timber backing.
function lettering(f){
  const c=document.createElement('canvas'),p=c.getContext('2d'),slots={}
  c.width=2048;c.height=1536
  const ink='#262426',gilt='#e2b46e',chalk='#eae1ca',wine='#8e3031',oat='#f6f2df'
  const face='Georgia,serif',block='bold 100px Arial,sans-serif',serif='100px '+face,script='italic '+serif
  function text(t,x,y,b,h,col,font=block,angle=0){
    p.save();p.translate(x,y);p.rotate(angle);p.textAlign='center';p.textBaseline='middle'
    p.font=font;p.fillStyle=col;p.scale(b/(p.measureText(t).width||b),h/73);p.fillText(t,0,2);p.restore()
  }
  function tile(key,x,y,b,h,bg,draw){
    slots[key]=[x+1,y+1,b-2,h-2]
    p.save();p.translate(x,y);p.beginPath();p.rect(0,0,b,h);p.clip()
    if(bg){p.fillStyle=bg;p.fillRect(0,0,b,h)}
    draw();p.restore()
  }
  const line=(k,x,y,b,h,bg,t,col,font=block)=>tile(k,x,y,b,h,bg,()=>text(t,b/2,h/2,b*.87,h*.61,col,font))
  tile('crest',0,0,1096,284,null,()=>{
    const title='ESTABLISHED 1906'
    for(let j=0;j<title.length;j++){
      const a=(j-(title.length-1)/2)*.053
      text(title[j],548+693*Math.sin(a),39+662*(1-Math.cos(a)),24,36,gilt,serif,a)
    }
    text('RUBINO',548,192,847,113,gilt,serif)
  })
  line('trade',0,288,1096,125,'#2e2b27','CONFECTIONERY',gilt,serif)
  for(const [i,lines]of [
    ['IMPORTED SCOTCH','BOTTLED SPIRITS','SOLD HERE','NOUGAT','PASTRY','DAINTY CAKES'],
    ['LARGE','ASSORTMENT','OF CHOCOLATE','SICILIAN CAKES','ORDERS ACCEPTED','FOR WEDDINGS','BAPTISMS']
  ].entries())tile('side'+i,1100+i*181,0,178,793,'#302f2b',()=>{
    // Each line runs diagonally along the fixed painted panel.
    lines.forEach((t,j)=>text(t,89,112+j*87,Math.min(182,t.length*13),23,gilt,serif,i?.83:-.83))
    text('Ecc.',89,752,62,26,gilt,serif)
  })
  for(let i=0;i<5;i++)tile('m'+i,1466+i*113,0,110,127,'#a22929',()=>{
    p.beginPath();p.arc(55,63,49,0,2*pi);p.lineWidth=1.3;p.strokeStyle=chalk;p.stroke()
    text('MICHELIN',55,53,93,15,oat);text(String(2020+i),55,77,55,15,oat,serif)
  })
  for(const [i,title]of ['RUBINO','Tapas','KAMY'].entries())tile('paper'+i,1466+181*i,132,178,279,oat,()=>{
    text(title,89,32,115,23,wine,i===1?script:serif)
    for(let j=0;j<15;j++)for(let k=0;k<7;k++){
      p.fillStyle=j%4?'#6f6052':'#271812';p.fillRect(12+k*17+(k===6?25:0),63+j*13,6+(k*j)%10,2.4)
    }
  })
  tile('gasan',0,420,753,154,'#4c5056',()=>{
    p.fillStyle='#f9faf2';p.fillRect(25,28,20,99)
    for(let i=0;i<2;i++){
      p.beginPath();p.moveTo(55,27+i*47);p.lineTo(150,27+i*47);p.lineTo(56,65+i*60);p.fill()
    }
    text('GasanMamo',438,67,523,68,'#fafafa');text('Insurance',473,121,181,25,'#fafafa')
  })
  line('tango',762,420,328,154,'#efe5c5','Tango',ink,script)
  line('iber',0,581,646,129,null,'IBER&CO',ink,'bold 100px monospace')
  line('wine',0,717,635,83,null,'W I N E    B A R',ink)
  tile('kamy',1466,421,276,371,'#efdfd8',()=>{
    for(let j=0;j<48;j++){
      p.strokeStyle='rgba(127,106,102,.14)';p.beginPath()
      p.moveTo(j*9-50,0);p.bezierCurveTo(j*9+20,122,j*10-90,169,j*11-115,371);p.stroke()
    }
    for(const v of [49,315]){
      p.strokeStyle='#785040';p.lineWidth=2;p.strokeRect(21,v,234,8)
      for(let i=-1;i<=1;i++){p.beginPath();p.arc(138+i*22,v+(v===49?-8:15),10,0,2*pi);p.stroke()}
    }
    text('KAMY',131,173,205,65,'#301e24',script);text('Cocktail Bar',116,230,126,22,'#4b2527',script)
  })
  tile('gambit',646,584,442,214,'#e0b45d',()=>{
    text('G',81,113,109,112,'#4a2325',serif);text('ambit',254,131,230,62,'#4a2325',script)
    text('BISTRO & BAR',290,180,163,13,ink);p.fillStyle=ink;p.fillRect(365,30,38,42);p.fillRect(355,71,57,6)
  })
  tile('gtg',1749,427,274,129,'#735a47',()=>{text('gtg',79,54,114,69,oat,serif);text('advocates',191,63,88,12,oat)})
  tile('marco',1739,563,304,211,'#e4decb',()=>{
    text("MARCO'S",152,64,268,64,ink)
    text('WHOLESALE',152,127,164,25,ink);text('RETAILER',152,164,154,25,ink)
  })
  for(const [i,k]of ['48','49','52','52A','54','55','57','59','60','61','66','OPEN'].entries())
    line(k,i*111,813,107,77,'#34302a',k,oat,serif)
  line('keep',1340,810,293,74,wine,'KEEP CALM',chalk)
  // Rows of printed pages and coloured cassette labels in Gambit's window.
  tile('pages',0,903,512,506,'#d7bd94',()=>{
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){
      p.fillStyle=['#e8d9b6','#dcca9e','#f7ebc8'][(i+j)%3];p.fillRect(i*128,j*169,125,165)
      for(let k=0;k<22;k++){p.fillStyle='#ae9272';p.fillRect(i*128+13,j*169+14+k*6,53+Math.sin(k*17+i)*12+32,2)}
    }
  })
  tile('tapes',521,903,491,502,'#141312',()=>{
    for(let j=0;j<10;j++)for(let k=0;k<6;k++){
      const x=k*82,y=j*50
      p.fillStyle='#353130';p.fillRect(x,y,79,48)
      p.fillStyle=['#6b776d','#cf984e','#cdc8af','#74231e'][(j*13+k*17+j*k)%4];p.fillRect(x+5,y+5,69,14)
      p.fillStyle=ink;p.fillRect(x+17,y+22,43,11)
    }
  })
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
  const mat=new T.MeshLambertMaterial({map:tex,alphaTest:.3,side:T.DoubleSide})
  mat.name='Lettering and window displays on Old Bakery Street'
  return function sign(key,x,y,d,b,h,turn=0,tilt=0){
    const [u,v,r,q]=slots[key],g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
    for(let j=0;j<4;j++)uv.setXY(j,(u+r*uv.getX(j))/c.width,1-(v+q*(1-uv.getY(j)))/c.height)
    f.solid(x,y,d,g.rotateY(turn).rotateX(tilt),mat)
  }
}

const caseLight=['ob-bustro',2592,1936,[484,337,721,426,686,978,391,891]]
const caseTop=['ob-bustro',2592,1936,[1558,869,2025,1079,2030,1141,1554,958]]
const shut=['ob-scappi',960,717,[573,172,630,138,632,268,574,287]]
const roll=['ob-post',2592,1936,[2331,1194,2580,1188,2585,1685,2343,1660]]
const flower=['ob-portal',960,717,[428,251,455,247,458,278,428,282]]
function label(f,key,x,y,d,b,h,c=wood,side=false){
  f.box(x,y,d,side?.046:b+.04,h+.04,side?b+.04:.044,c)
  if(side){
    for(const s of both)f.sign(key,x+s*.025,y,d,b,h,s*pi/2)
    f.bar(x,y+h/2+.152,d*.6,.031,.035,d*1.25,iron)
    for(const i of both)f.bar(x,y+h/2+.08,d+i*b*.39,.016,.15,.018,iron)
  }else f.sign(key,x,y,d+.024,b,h)
}
function frame(f,x,y,d,b,h,c,t=.057){
  for(const s of both){
    f.bar(x+s*(b-t)/2,y,d,t,h,.065,c)
    f.bar(x,y+s*(h-t)/2,d,b-t,t,.069,c)
  }
}
function room(f,o,c=wood){
  const {centre:x,width:b,height:h,depth:d}=o,y=f.grade(x)
  f.box(x,y+.049,-d/2,b,.104,d+.128,'paving')
  f.box(x,y-.041,.052,b+.061,.161,.114,'light')
  f.box(x,y+h-.039,-d/2,b,.079,d,coal)
  f.box(x,y+h/2,-d+.023,b,h,.048,c)
  for(const s of both)f.box(x+(b/2-.024)*s,y+h/2,-d/2,.048,h,d,c)
  return y
}
function pendant(f,x,y,d,r=.14){
  f.bar(x,y+.2,d,.016,.401,.018,coal)
  f.column(x,y,d,r*.61,r,.139,black,10)
  f.column(x,y-.069,d,r*.88,r*.858,.019,bulb,10)
}
function bottle(f,x,y,d,k){
  const c=[0x473428,0x453125,0x233427,0x293226,0x76312b][k%5]
  f.column(x,y+.106,d,.044,.044,.21,c,6)
  f.column(x,y+.226,d,.017,.044,.043,c,6)
  f.column(x,y+.274,d,.018,.018,.066,c,6)
  f.column(x,y+.118,d,.046,.046,.083,k%3===0?gold:cream,6)
  f.column(x,y+.306,d,.019,.019,.022,k%2===0?red:gold,6)
}
function rack(f,x,y,d,b,n=7){
  for(let j=0;j<3;j++){
    f.box(x,y+j*.379,d,b,.044,.202,wood)
    for(let i=0;i<n;i++)bottle(f,x+(i+.5-n/2)*b/n,y+.025+j*.379,d,i+j)
  }
}
function chair(f,x,y,d,c,k=1){
  f.bar(x,y+.463,d,.452,.087,.436,c)
  for(const a of both)for(const s of both)
    f.bar(x+.176*a,y+.216,d+s*.163,.031,.46,.032,wood,-.07*a)
  f.bar(x+.212*k,y+.728,d,.054,.425,.426,c)
  f.bar(x+.219*k,y+.938,d,.054,.032,.451,wood)
}
function dining(f,x,y,d,c){
  f.column(x,y+.383,d,.044,.049,.707,iron)
  f.column(x,y+.113,d,.088,.249,.098,iron)
  f.bar(x,y+.769,d,.716,.046,.673,oak)
  for(const s of both){
    chair(f,x+s*.546,y,d,c,s)
    f.column(x+s*.217,y+.81,d,.119,.088,.023,white)
    const u=x+s*.125
    f.column(u,y+.844,d-.209,.008,.02,.107,cream,6)
    f.column(u,y+.941,d-.209,.045,.037,.087,0xd7cbb8,7)
  }
}
function iber(f,o){
  const {centre:x,width:b}=o,y=room(f,o,stone)
  rack(f,x+.191,y+1.269,-2.169,1.26)
  for(let i=0;i<8;i++)f.bar(x-.566,y+1.8+i*.081,-1.376,.643,.046,.053,wood)
  pendant(f,x+.441,y+2.355,-1.408)
  f.box(x-.544,y+1.201,-1.361,.824,2.241,.052,0x885e31)
  for(let i=0;i<15;i++)f.bar(x-.544,y+1.752+i*.032,-.053,.815,.019,.023,0xb5965d)
  for(const v of [.534,1.073,1.425])f.bar(x-.548,y+v,.038,.659,.029,.122,gold)
  for(let i=0;i<3;i++){
    f.ball(x-.747+i*.194,y+1.512+(i%2)*.074,.035,.144,.092,.101,0xaf7841,7)
    bottle(f,x-.734+i*.194,y+1.092,.023,i)
  }
  label(f,'paper1',x-.536,y+.667,.103,.445,.58,cream)
  frame(f,x-.56,y+1.21,.141,.808,2.203,cream,.071)
  glass(f.w,f,x-.557,y+.179,.17,.738,2.113)
  f.bar(x+.887,y+1.237,-.437,.073,2.196,.97,cream)
  for(const s of both)f.bar(x+s*(b/2-.036),y+1.433,.094,.081,2.785,.108,cream)
  f.box(x,y+2.53,.079,b,.432,.153,0xc6bbaa)
  for(let i=0;i<6;i++)f.bar(x,y+2.391+i*.071,.166,b,.01,.029,0x918475)
  f.sign('wine',x,y+2.49,.189,1.567,.21)
  for(let i=0;i<4;i++)f.bar(x,y+2.761+i*.086,.121,b,.024,.078,grey)
  // Arched pine boards above the slatted transom at 49.
  f.box(x,y+3.25,.118,b,.491,.182,0xe2ad65)
  f.solid(x,y+3.49,.206,new T.CircleGeometry(1,24,0,pi).scale(.994,.663,1),0xdba659)
  arc(f,x,y+3.489,.189,b-.102,.601,.093,.109,black)
  for(const s of both)f.bar(x+s*.973,y+3.255,.216,.081,.51,.082,black)
  for(let i=0;i<5;i++){
    const a=3.158+i*.189
    f.bar(x,y+a,.211,1.89*Math.sqrt(1-(Math.max(0,a-3.48)/.661)**2),.009,.012,0xae7947)
  }
  f.sign('iber',x,y+3.441,.241,1.68,.411)
  f.bar(x,y+3.026,.217,b+.02,.073,.074,black)
  f.bar(x-1.324,y+1.071,.17,.714,.058,.29,wood)
  label(f,'paper1',x-1.45,y+1.455,.058,.425,.64,oak)
  f.column(x-1.123,y+1.189,.178,.099,.066,.178,white,8)
  f.ball(x-1.122,y+1.311,.187,.098,.082,.096,pine,6)
  for(const s of both)f.box(x+s*1.243,y+2.499,.157,.192,.063,.192,bulb,0,.61)
}
function rubino(f,o){
  const {centre:x,width:b}=o,y=room(f,o,0x614538)
  const rim=0x241f1b,trim=0x423a30
  // The door is on the left, the low red plaques sit inside its return.
  f.box(x,y+1.535,-2.273,2.284,1.514,.073,roomLight)
  f.box(x-.379,y+.584,-1.817,1.186,1.12,.488,wood)
  f.bar(x-.383,y+1.137,-1.811,1.251,.054,.54,cream)
  rack(f,x+.669,y+1.015,-2.107,.832,5)
  for(const s of both)pendant(f,x+s*.588,y+2.073,-1.29,.107)
  for(const s of both){
    const u=x+s*1.422
    f.box(u,y+1.434,.151,.427,2.065,.273,rim)
    f.sign('side'+(s>0?1:0),u,y+1.421,.293,.39,1.971)
    frame(f,u,y+1.417,.315,.435,2.011,rim,.031)
    f.box(u,y+.242,.159,.447,.433,.286,pink)
    f.box(x+s*1.625,y+1.376,.266,.044,2.146,.099,black)
    f.box(x+s*1.167,y+3.666,.344,.044,.04,.668,black,0,-.238)
    f.box(x+s*1.167,y+3.698,.648,.224,.129,.062,grey,0,-.739)
  }
  f.box(x-1.126,y+.248,.067,.25,.445,.48,pink)
  f.bar(x-1.138,y+1.357,-.327,.049,2.151,1.251,wood)
  for(let i=0;i<4;i++)f.sign('m'+i,x-1.109,y+.672+i*.326,-.116,.253,.274,pi/2)
  f.bar(x-1.112,y+1.296,.235,.176,2.283,.058,0x776a56)
  f.bar(x-.991,y+1.412,.273,.072,2.121,.072,rim)
  f.bar(x-.978,y+1.289,-.647,.067,2.272,.067,rim)
  f.bar(x-.581,y+2.32,-.644,.854,.114,.09,rim)
  f.box(x+.489,y+.236,.129,1.469,.424,.314,pink)
  f.box(x+.481,y+.489,-.163,1.447,.076,.831,oak)
  f.box(x+.484,y+.936,-.592,1.442,.896,.067,wood)
  for(let i=0;i<3;i++){
    const a=y+1.076+i*.355
    f.bar(x+.512,a,-.259,1.291,.027,.366,0xb59a6b)
    for(let j=0;j<3;j++){
      const u=x+.073+j*.427
      if(i===0)bottle(f,u,a+.025,-.216,j)
      else{
        f.column(u,a+.099,-.244,.075,.065,.114,0xe4cebd,9)
        f.column(u,a+.153,-.244,.079,.079,.02,0xa4645a,9)
        f.solid(u+.083,a+.108,-.244,new T.TorusGeometry(.033,.009,4,9),white)
      }
    }
  }
  f.box(x+.118,y+.711,.008,.319,.357,.045,wood,0,-.11)
  f.sign('m4',x+.118,y+.714,.034,.276,.309,0,-.11)
  for(const a of [-.235,.441,1.17])f.bar(x+a,y+1.413,.234,.065,2.01,.112,rim)
  for(const v of [.467,2.214])f.bar(x+.471,y+v,.249,1.453,.062,.097,rim)
  glass(f.w,f,x+.47,y+.489,.251,1.373,1.691)
  for(let i=0;i<6;i++)f.bar(x+.467,y+2.19+i*.049,.292,1.452,.045,.064,coal)
  label(f,'paper0',x+.804,y+1.588,.139,.345,.557,cream)
  // Reverse painted glass with an inclined lower transom and a projecting,
  // segmental crown. Keep the curve in the silhouette, not just in print.
  f.box(x,y+2.645,.125,3.29,.501,.38,black)
  f.box(x,y+2.673,.342,3.273,.485,.084,trim,0,.251)
  f.sign('trade',x,y+2.669,.391,3.188,.411,0,.251)
  f.box(x,y+3.201,.243,3.29,.626,.397,0x47443f)
  const arch=new T.Shape()
  arch.moveTo(-1.041,0);arch.quadraticCurveTo(0,.547,1.041,0);arch.closePath()
  f.solid(x,y+3.51,.024,new T.ExtrudeGeometry(arch,{depth:.418,bevelEnabled:false}),0x47443f)
  f.sign('crest',x,y+3.331,.448,3.139,.833)
  for(const s of both){
    f.box(x+s*1.606,y+3.212,.446,.078,.663,.082,rim)
    f.box(x+s*1.332,y+3.515,.266,.608,.071,.487,rim)
  }
  for(const [a,d]of [[2.405,.28],[2.87,.415],[2.926,.449]])f.box(x,y+a,d/2,3.36,.049,d+.084,rim)
  for(const d of [.069,.449])annaWire(f,[[-1.053,0],[-.755,.134],[0,.277],[.756,.134],[1.053,0]].map(([u,a])=>[x+u,y+3.509+a,d]),.039,rim,18)
}
function kamy(f,o){
  const {centre:x,width:b}=o,y=room(f,o,0x50362a)
  rack(f,x+.387,y+.955,-2.323,1.341)
  for(const s of both)pendant(f,x+s*.563,y+2.132,-1.47,.113)
  f.box(x,y+2.496,.152,b+.317,.24,.539,coal)
  f.box(x,y+2.388,.232,b-.107,.055,.271,black)
  for(const s of both){
    f.bar(x+s*(b/2-.081),y+1.268,.041,.087,2.288,.127,iron)
    f.bar(x+s*.316,y+1.278,-.438,.054,2.264,.083,iron)
  }
  for(const v of [.175,1.616,2.109,2.37])f.bar(x,y+v,-.451,b,.053,.068,iron)
  glass(f.w,f,x-.502,y+.157,-.445,1.506,2.192)
  // The glazed right leaf is folded open. Leave the chair pair entirely
  // within the shallow threshold alcove and the street side clear.
  for(const v of [.199,1.132,1.635,2.174])f.bar(x+.531,y+v,-.651,.045,.04,1.158,iron)
  f.bar(x+.531,y+1.181,-.107,.053,2.031,.061,iron)
  const t=x-.427
  f.column(t,y+.389,-.163,.032,.059,.68,wood)
  f.column(t,y+.736,-.163,.21,.204,.036,wood,12)
  for(const s of both){
    const a=t+.317*s
    f.bar(a,y+.423,-.047,.443,.113,.413,0x842031)
    f.ball(a,y+.754,-.216,.234,.279,.052,wood,10)
    f.ball(a,y+.753,-.18,.207,.247,.042,0x962236,10)
    for(const v of both)for(const q of both)f.bar(a+.166*v,y+.219,-.061+q*.153,.032,.386,.033,wood,-v*.093)
  }
  for(const v of [.917,1.268,1.605]){
    f.bar(x-1.607,y+v,.164,.452,.103,.251,wood)
    for(let i=0;i<4;i++)f.ball(x-1.761+i*.092,y+v+.117,.158,.073,.077+.068*(i%2),.063,i%2?pine:0x6d814a,6)
  }
  label(f,'keep',x-1.091,y+1.817,-.375,.28,.161,claret)
  label(f,'kamy',x+1.568,y+1.57,.111,.457,.826,coal)
  label(f,'kamy',x-1.646,y+.623,.367,.496,.811,oak,true)
  for(const s of both)f.bar(x-1.646,y+.524,.37+s*.26,.051,1.024,.05,oak)
  for(const s of both)f.column(x+s*.764,y+2.364,.253,.041,.036,.039,bulb)
}
function gambit(f,o){
  const {centre:x,width:b}=o,y=room(f,o,0x5d3423)
  f.sign('tapes',x-.927,y+1.639,-3.234,1.329,1.576)
  f.sign('pages',x-1.626,y+1.544,-.998,1.733,2.474,pi/2)
  dining(f,x+.617,y+.065,-2.289,0x485449)
  for(const s of both)pendant(f,x+.884*s,y+2.422,-1.711)
  for(const v of [.703,1.781,2.273])for(let i=0;i<3;i++){
    const a=x+.062+i*.498
    f.bar(a,y+v,-3.192,.421,.453,.063,black)
    frame(f,a,y+v,-3.144,.412,.431,gold,.026)
    surface(f,caseLight,a,y+v-.173,-3.151,.31,.346)
  }
  frame(f,x,y+1.542,-.045,b-.04,2.843,wood,.098)
  f.bar(x+.498,y+1.535,-.023,.088,2.805,.133,wood)
  f.bar(x-.423,y+1.539,-.024,.062,2.811,.107,wood)
  f.bar(x-.592,y+1.039,-.166,2.069,.059,.349,oak)
  f.bar(x-.592,y+.224,-.081,2.071,.263,.15,wood)
  glass(f.w,f,x-.59,y+.334,-.049,2.029,2.455)
  glass(f.w,f,x+1.056,y+.169,-.23,1.021,2.553)
  label(f,'OPEN',x+1.134,y+1.778,-.269,.327,.184,gold)
  // Typewriter on the inside ledge. The two rails hold a paper roller.
  const a=x-1.051,h=y+1.09
  f.bar(a,h,-.219,.452,.051,.257,iron)
  f.bar(a,h+.123,-.149,.355,.221,.122,black)
  f.box(a,h+.237,-.151,.473,.05,.049,coal)
  for(const i of both)f.ball(a+i*.233,h+.238,-.151,.024,.036,.032,black)
  for(let j=0;j<3;j++)for(let i=0;i<8;i++)f.column(a+(i-3.5)*.041,h+.039+j*.013,-.284+j*.038,.012,.012,.015,ash,5)
  f.box(x,y+3.117,.078,b+.287,.319,.231,light)
  label(f,'gambit',x-1.782,y+2.807,.61,.89,.453,oak,true)
  f.bar(x-1.892,y+1.043,.185,.433,.059,.376,wood)
  for(const s of both)f.bar(x-1.892+s*.16,y+.914,.141,.028,.321,.029,iron,0,.76)
}
function office(f,o){
  const {centre:x,width:b,depth:d,height:h,kind}=o,y=room(f,o,kind==='gtg'?light:0xb6afa3)
  if(kind==='gtg'){
    f.box(x,y+.169,-d/2,b,.22,d+.134,'paving')
    f.bar(x,y+1.516,-d+.142,b-.22,2.414,.056,0x353732)
    glass(f.w,f,x,y+.304,-d+.172,b-.295,2.292)
    frame(f,x,y+1.537,-d+.206,b-.18,2.477,grey)
    for(const s of both)f.box(x+s*(b/2+.137),y+1.626,.05,.302,3.209,.152,0x70594d)
    f.box(x,y+3.492,.093,b+.546,.892,.198,0x735a47)
    f.sign('gtg',x,y+3.472,.195,1.2,.527)
    f.sign('66',x-b*.451,y+3.346,.201,.164,.131)
    f.box(x,y+3.124,.14,b+.291,.098,.297,cream)
  }else{
    f.bar(x,y+1.449,-d+.178,b-.308,2.562,.098,0x303535)
    f.bar(x,y+.703,-.912,b-.61,1.091,.631,grey)
    f.box(x,y+1.262,-.919,b-.531,.081,.74,wood)
    f.bar(x+.432,y+1.447,-1.111,.571,.353,.052,coal)
    frame(f,x,y+1.428,.074,b,2.756,0x4c5056,.108)
    for(let i=0;i<7;i++)f.bar(x-b/2+.096+i*.063,y+1.426,.112,.054,2.695,.054,0x555961)
    glass(f.w,f,x+.18,y+.115,.068,b-.481,2.587)
    f.box(x,y+2.939,.122,b+.293,.567,.278,0x464e50)
    f.sign('gasan',x+.079,y+2.951,.265,b-.237,.477)
    f.sign('54',x-1.306,y+3.109,.267,.106,.071)
    f.bar(x-1.247,y+2.907,.324,.081,.072,.216,white,0,.26)
  }
}
function boutique(f,o){
  const {centre:x,width:b,depth:d,kind}=o,y=room(f,o,0x473b30),main=kind==='tango',marco=kind==='marco'
  for(let i=-1;i<=1;i++){
    const a=x+i*b*.276,c=[red,main?cream:0xb2945e,0x4f524d][i+1]
    f.column(a,y+.495,-.973,.026,.047,.767,iron)
    f.column(a,y+.873,-.973,.143,.273,.712,c,8)
    f.ball(a,y+1.359,-.973,.194,.295,.142,c)
    f.ball(a,y+1.746,-.973,.103,.14,.093,0xc9a785)
    f.bar(a,y+1.987,-1.284,.062,.7,.083,gold)
    pendant(f,a,y+2.469,-.916,.08)
  }
  frame(f,x,y+1.486,.01,b-.04,2.759,0x635444,.061)
  glass(f.w,f,x,y+.158,.032,b-.107,2.654)
  const h=main?2.974:2.785,span=b+.203
  f.box(x,y+h,.485,span,.074,1.009,white,0,.207)
  for(let i=0,n=Math.ceil(span/.186);i<n;i++){
    const a=x+span*((i+.5)/n-.5),c=main||i%2?white:marco?grey:0x845448
    f.bar(a,y+h-.156,.967,span/n,.134,.031,c)
    f.ball(a,y+h-.206,.965,span/n*.502,.068,.019,c,7)
    if(!main&&i%2===0)f.box(a,y+h+.032,.496,span/n,.025,1.017,c,0,.207)
  }
  if(main)f.sign('tango',x,y+2.526,.091,1.311,.433)
  if(marco){
    label(f,'marco',x+1.08,y+3.063,.627,.802,.584,coal,true)
    label(f,'marco',x,y+3.306,.12,1.577,.543,coal)
  }
}

// The lower box over Rubino has a ribbed apron and an awning light.
// Other stacks differ in pane count, lower panels and bracket spacing.
function oriel(f,x,y,b,c,n=4,h=2.597,style='',d=.822){
  const low=style==='slats'?.943:.719,top=h-.533,step=b/n
  const count=style==='clear'?2:b>=3.55?4:b>2.46?3:2
  f.box(x,y-.076,d*.49,b+.089,.152,d+.162,light)
  for(let k=0;k<count;k++){
    const u=x+(k/(count-1)-.5)*(b-.399)
    f.box(u,y-.206,d*.453,.258,.134,d*.986,stone)
    f.box(u,y-.341,d*.352,.215,.218,d*.678,light)
    f.box(u,y-.498,d*.198,.221,.121,d*.413,stone)
    f.box(u,y-.589,d*.172,.258,.071,d*.384,light)
  }
  f.bar(x,y+h/2,d/2,b-.061,h-.008,d-.108,glassGrey)
  f.bar(x,y+low/2,d/2,b,low,d,c)
  for(const s of both){
    const a=x+b*s/2
    f.bar(a,y+(h+low)/2,d/2,.051,h-low,d-.041,glassGrey)
    for(const j of [.064,.448,d])f.bar(a,y+h/2,j,.075,h,.066,c)
    for(const v of [low,top,h])f.bar(a,y+v,d/2,.091,.055,d,c)
    f.bar(a,y+.358,d/2,.071,.489,d-.225,c)
  }
  const open=style==='slats'||style==='swing'
  for(let i=0;i<n;i++){
    const a=x+(i+.5-n/2)*step
    if(style==='slats'){
      for(let j=0;j<6;j++){
        const u=a+step*((j+.5)/6-.5)
        f.bar(u,y+low/2,d+.027,.018,low,.051,0x574235)
        f.solid(u,y+low-.079,d+.071,new T.TorusGeometry(.033,.007,4,8),c)
      }
    }else{
      frame(f,a,y+low/2,d+.026,step-.077,low-.151,c,.038)
      if(step>.58)f.bar(a,y+low/2,d+.036,step-.211,low-.292,.041,c)
    }
    const lifted=open&&i===Math.floor(n/2)
    if(lifted){
      const t=top-low
      f.bar(a,y+low+t/2,d-.039,step,t,.041,0x231f1c)
      // A short upper sash hinged at the top and propped into the street.
      const rise=.318,throwOut=.448
      for(const s of both)f.box(a+s*(step/2-.031),y+top-rise*.5,d+.069+throwOut*.5,.032,Math.hypot(rise,throwOut),.041,c,0,-Math.atan2(throwOut,rise))
      f.bar(a,y+top-rise,d+.067+throwOut,step,.041,.043,c)
      f.box(a,y+top-rise*.5,d+.056+throwOut*.5,step-.058,Math.hypot(rise,throwOut),.014,0x818e91,0,-Math.atan2(throwOut,rise))
    }else{
      surface(f,caseLight,a,y+low,d+.004,step-.031,top-low)
      if(style==='slats'||i%3===1)f.bar(a,y+(low+top)/2,d+.047,step,.023,.044,c)
    }
    surface(f,caseTop,a,y+top,d+.011,step-.036,h-top-.033)
  }
  for(let i=0;i<=n;i++)f.bar(x+(i-n/2)*step,y+(h+low)/2,d+.047,i%n?.054:.096,h-low,.072,c)
  glass(f.w,f,x,y+low,d+.023,b-.024,h-low)
  for(const [a,t,k]of [[.033,.086,.117],[low,.089,.105],[top,.058,.076],[h-.017,.076,.122],[h+.047,.068,.217]])
    f.bar(x,y+a,d/2,b+k,t,d+k,c)
}
function framed(f,x,y,b,h,c,opt=''){
  sash(f,x,y,b,h,c,opt)
  ledge(f,x,y+h+.217,b+.437,.331)
  for(const s of both)f.box(x+s*(b/2+.073),y+h/2,.087,.122,h+.236,.148,light)
  if(opt==='l')for(const s of both)surface(f,shut,x+s*b*.234,y+.111,.228,b*.399,h-.211)
}
function curved(f,x,y,b){
  const depth=a=>.272+.401*(1-(2*a/b)**2),points=[]
  const sh=new T.Shape();sh.moveTo(-b/2,0)
  for(let i=0;i<=16;i++){
    const a=(i/16-.5)*b,d=depth(a)
    sh.lineTo(a,-d);points.push([a,d])
    f.bar(x+a,y+.503,d,.023,.928,.022,iron)
    if(i%2)f.solid(x+a,y+.549,d+.002,new T.TorusGeometry(.07,.011,4,10).scale(1,3.57,1),iron)
  }
  sh.lineTo(b/2,0);sh.closePath()
  f.solid(x,y-.142,0,new T.ExtrudeGeometry(sh,{depth:.159,bevelEnabled:false}).rotateX(-pi/2),light)
  for(const v of [.076,.846,.977])annaWire(f,points.map(([u,d])=>[x+u,y+v,d]),v>.9?.024:.014,iron,16)
  for(const s of both){
    f.box(x+s*b*.319,y-.269,.199,.207,.295,.36,stone)
    f.bar(x+s*b*.5,y+.978,.152,.032,.051,.29,iron)
  }
}
function highHouse(f){
  // 49. Four façade bays under two seven-storey stacks and the long
  // recessed centre. The Sacred Heart balcony turns in from Santa Luċija.
  const left=[0x566260,0x504e49,0xe3bc66,0xd6ae61,0xdabe75,cream,white]
  const right=[0xae8864,0x765446,0xba9271,0xd8b572,cream,cream,white]
  const mid=[-4.37,-.96,2.43,5.84,9.25,12.68,16.06]
  for(const [k,a]of mid.entries()){
    const y=a+(k===0?.39:0)
    oriel(f,3.886,y,3.712,left[k],5,k===6?2.304:2.65,k===0?'clear':'',.92)
    if(k>0&&k<6)surface(f,flower,3.886,y+.235,1.008,.206,.2)
    if(k<2||k===6){
      for(const u of [7.83,11.091,14.369]){
        sash(f,u,y+.078,1.21,2.163,k===0?grey:wood)
        annaRail(f,u,y,2.326,k===1?0x78644b:iron,k===6?.461:.604)
      }
    }else{
      const colour=[0,0,0x242626,0x577857,0x29433f,0x467870][k]
      for(const s of both)sash(f,11.074+s*3.011,y+.074,1.093,2.041,colour,'l')
      for(const s of both){
        const u=11.08+s*3.181
        f.box(u,y-.082,.486,2.467,.211,.997,light)
        f.box(u,y-.246,.348,.238,.366,.657,stone)
        if(k!==4){
          f.bar(u,y+.455,.927,2.451,.831,.072,colour)
          for(let i=-3;i<4;i++){
            const a=u+i*.334
            f.bar(a,y+.465,.972,.282,.611,.033,0x323936)
            f.solid(a,y+.455,1.001,new T.TorusGeometry(.099,.013,4,9).scale(1,2.1,1),colour)
          }
        }
        f.bar(u,y+.912,.945,2.522,.108,.143,colour)
      }
      oriel(f,11.081,y,4.106,colour,6,2.502,'',1.031)
    }
    if(k<6)f.box(11.01,a+2.936,.066,10.063,.138,.201,stone)
    // The first tan room has two carved white consoles, three glazed
    // lights and a projecting pane. Broad panelled rooms sit above it.
    const v=k===0?f.grade(19.064)+4.344:a+.354
    oriel(f,k?18.007:19.064,v,k?3.62:2.134,right[k],k?5:3,k===6?2.127:2.504,k?'':'slats',k?.877:.797)
  }
  for(const s of both){
    const a=11.011+s*5.097
    f.box(a,7.149,.057,.299,22.586,.154,stone)
    for(let k=0;k<7;k++)f.box(a,mid[k]-.168,.118,.463,.18,.302,light)
  }
  f.box(19.544,f.grade(19)+5.552,.022,5.163,4.163,.014,light)
  for(let j=0;j<3;j++)annaWire(f,[[15.984+j*.032,-.357,.199],[15.913+j*.046,-2.434,.298],[16.214,-3.627,.246],[16.028,-3.192,.223],[16.103,-4.554,.138]],.013,coal,11)
}
function middle(f){
  // 54–56, the restored pale house with a single dark five-light box.
  const y=f.grade(28.667),x=28.667
  for(const s of both){
    const u=x+s*3.403
    framed(f,u,y+5.406,1.363,2.493,ash,'l')
    sash(f,u,y+3.692,.8,1.071,grey)
  }
  oriel(f,x,y+5.08,3.354,0x554b3e,5,2.539,'',.924)
  for(const u of [25.208,x,32.015]){
    framed(f,u,y+9.391,1.253,2.32,wood)
    annaRail(f,u,y+9.374,1.263,iron,.206)
  }
  ledge(f,x,y+8.84,10.749,.287)
  // 57–58, twin wine-red balconies. The lower one has an open window
  // and side leaves, and the longer upper box stands on four consoles.
  const h=f.grade(39.644)
  for(const u of [35.965,42.855]){
    sash(f,u,h+4.036,1.192,2.051,plum,'o')
    framed(f,u,h+8.141,1.423,2.735,plum,'l')
  }
  oriel(f,39.644,h+3.951,1.897,claret,3,2.328,'swing',.739)
  oriel(f,39.644,h+8.069,4.613,plum,6,2.742,'',.988)
  for(const s of both)f.bar(39.644+s*1.127,h+5.232,.591,.364,.816,.056,ash)
  for(let j=0;j<54;j++)f.box(34.12+j*.182,7.546,.197,.079,.121,.203,light)
  // At 59 the weathered white gallery has a columned clerestory above it.
  const a=f.grade(48.972)
  oriel(f,48.51,a+3.488,2.577,0x5b4437,4,2.372)
  oriel(f,48.51,a+7.047,2.695,white,4,2.668,'swing')
  for(const s of both){
    sash(f,48.412+s*2.11,a+3.697,.879,1.634,green)
    sash(f,48.412+s*2.11,a+7.388,.939,2.104,grey,'l')
  }
  f.bar(47.961,6.793,.066,7.618,1.057,.063,0x45433b)
  for(let j=0;j<=8;j++)f.column(44.257+j*.931,6.8,.202,.094,.11,1.163,light)
  ledge(f,48.009,6.289,7.981,.331)
}
function lower(f){
  const y=f.grade(54.122)
  // Match the red case pair and pale projecting window beneath the gear
  // visible behind the festoons in the photograph looking up from Manoel.
  for(const [i,c]of [0x583b36,red,red].entries())oriel(f,54.196,y+3.834+i*3.253,2.517,c,4,2.497)
  const g=f.grade(61.086)
  for(const u of [57.527,60.911]){
    sash(f,u,g+4.041,1.29,2.071,ash)
    for(let j=0;j<2;j++)oriel(f,u,g+6.996+j*3.397,2.479,j?cream:0xb59872,4,2.317)
  }
  const a=f.grade(69.197)
  for(const v of [3.954,7.334,10.552]){
    sash(f,69.183,a+v+.021,1.211,2.319,green,'o')
    curved(f,69.183,a+v,2.691)
  }
  sash(f,64.944,a+3.816,1.651,2.184,green)
  annaRail(f,64.944,a+3.801,2.854,iron,.516)
  for(const v of [7.181,10.472])oriel(f,64.944,a+v,4.115,green,6,2.593,'',.889)
  // Glazing on the broad green box at the theatre end. Keep the mullions
  // and top lights proud of the rectified panes.
  surface(f,['rb-east',277,416,[24,56,60,99,60,124,24,92]],64.944,a+10.472+.769,.905,4.011,1.243)
}
function domestic(f,o){
  const {centre:x,width:b,kind:c,height:h}=o
  if(c==='shutter'){
    const y=room(f,o,grey)
    surface(f,roll,x,y+.108,-o.depth+.072,b-.066,h-.144)
    for(let i=.18;i<h;i+=.088)f.bar(x,y+i,-o.depth+.09,b-.091,.011,.01,0x686362)
    ledge(f,x,y+h+.126,b+.227,.212)
    return
  }
  const y=annaDoor(f,o,c,o.r)
  if(x<2){
    arc(f,x,y+2.573,.048,1.291,.637,.153,.055,stone)
    label(f,'48',x-.79,y+2.004,.124,.254,.151,ash)
  }else if(x===14.31||x===16.14){
    f.box(x,y+h+.035,.157,.209,.25,.25,stone)
    f.sign(x===14.31?'52':'52A',x,y+h+.05,.285,.151,.105)
  }else if(x===21.437){
    f.column(x,y+h+.226,.254,.081,.059,.166,bulb,5)
    f.column(x,y+h+.362,.254,.023,.131,.111,iron,5)
    f.bar(x,y+h+.132,.172,.034,.044,.236,iron)
  }else if(x===28.667||x===42.863){
    ledge(f,x,y+h+.268,b+.517,.346)
    for(let i=-3;i<=3;i++)surface(f,flower,x+i*.202,y+h-.037,.175,.186,.178)
  }else if(x===45.55)f.sign('59',x+b/2-.064,y+h-.135,.169,.161,.089)
}
export function bakeryRubino(w,face,id,e,bays,piece){
  if(!belongs(id,e))return false
  const f={...face,w}
  f.bar=(u,y,d,b,h,t,c,rz=0,rx=0)=>piece&&!rx?piece(face,u,y,d,b,h,t,c,Math.min(h,b)<.071,rz):face.box(u,y,d,b,h,t,c,rz,rx)
  f.sign=lettering(f)
  let left=0
  for(const [end,y]of profile){
    const right=end*f.L/bays.length,mid=(left+right)/2,span=right-left
    ledge(f,mid,y-.174,span,.433)
    f.box(mid,y-.527,.073,span,.107,.21,stone)
    left=right
  }
  const fronts={iber,rubino,gasan:office,gtg:office,tango:boutique,display:boutique,marco:boutique,kamy,gambit}
  for(const o of entries)(fronts[o.kind]??domestic)(f,o)
  highHouse(f);middle(f);lower(f)
  for(const [a,z]of [[6.024,18.53],[22.265,8.235],[33.424,6.676],[44.279,7.224],[51.335,7.113],[59.264,8.629],[67.316,8.638],[71.731,8.684]])
    annaPipe(f,a,f.grade(a)+.091,z-f.grade(a)-.199,0x64584e)
  const u=[.33,6.063,13.259,16.551,22.266,26.072,33.45,37.71,44.096,51.34,56.23,62.188,67.441,71.74]
  for(let i=1;i<u.length;i++){
    const a=u[i-1],b=u[i],x=(a+b)/2
    if((x>15&&x<21)||(x<6))continue
    for(const t of [0,.049])annaWire(f,[[a,f.grade(a)+3.311+t,.136],[x,f.grade(x)+3.156+t,.156],[b,f.grade(b)+3.309+t,.139]],.013,coal,6)
  }
  return true
}
