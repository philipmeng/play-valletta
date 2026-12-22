import * as T from 'three'
import {annaFrame,annaWire as wire} from './annaStreet.js'
import {trim,shopText as text,consoleBracket,shutters} from './melitaShops.js'
import {arc,crown} from './merchantsStone.js'
import {surface,glass} from './storefront.js'

// The addresses on this block increase downhill. All the axes are measured
// from St John Street, including the short garage between 61 and 62.
export const paulHotelCuts=[
  [40.24,1.716,1.056,3.628],[42.732,1.982,.814,2.286],[44.506,.837,.929,2.426],
  [46.613,1.169,.937,2.997],[49.418,2.917,1.039,2.632],
  [53.259,1.26,1.292,3.283],[56.89,2.262,3.682,4.195],[60.53,2.112,1.004,3.687],
  [64.049,2.038,.901,3.406],[67.817,1.939,1.123,3.61],[71.382,1.963,.772,2.59],
  [75.959,3.536,.716,2.971]
]
export const paulHotelSideCuts=[[2.34,1.722,.819,2.935],[6.141,1.359,1.064,3.129]]
const [blue,garage,oakDoor,red,meli,side,hotel,green,fan,carved,asciak,board]=paulHotelCuts
const L=79.797,S=[-1,1],pi=Math.PI,stone='stone',light='light',old='dark'
const navy=0x213654,darkBlue=0x16233a,blueTrim=0x425976,white=0xe6e2d7,grey=0x6a6d71,
  grey2=0x51565b,slate=0x454747,black=0x181b1f,ivory=0xcac4ae,brass=0xab8c56,steel=0x777575,
  plum=0x573949,lilac=0x785968,maroon=0x6e1726,walnut=0x703b23,oxide=0x654234
// Proof coordinates in the complete, upright photographs. lv-pair is
// trimmed on the GPU. Every sample stays within the registered rectangle.
const portal=p=>['pj-portal',1100,821,p]
const pair=p=>['lv-pair',500,670,p]
const panes=[pair([188,234,202,225,202,248,188,257]),pair([220,213,237,202,237,227,220,237]),
  pair([244,198,258,190,258,211,244,221]),pair([193,399,202,395,201,420,193,425])]
function band(f,a,b,y,h,d,m=light){
  f.box((a+b)/2,y,d*.46,b-a,h,d,m)
}
function sill(f,x,y,b,depth=.271){
  f.box(x,y-.094,depth*.363,b-.098,.151,depth*.75,stone)
  f.box(x,y-.005,depth*.457,b,.076,depth,light)
}
function lace(f,x,y,d,b,h,c=white){
  // A welded fan of reverse C curves. Repeat the two halves across the
  // centre joint rather than drawing a grille over the door photograph.
  const n=b>1.35?4:3
  for(let i=0;i<n;i++)for(const s of S){
    const u=x+(i-(n-1)*.5)*b/n,r=s*b/(n*2)
    wire(f,[[u,y-h*.47,d],[u+r*.04,y-h*.29,d],[u+r*.78,y-.18*h,d],[u+r*.88,y+.13*h,d],
      [u+r*.45,y+h*.36,d],[u+r*.19,y+.19*h,d],[u+r*.38,y+.11*h,d]],.012,c,9)
    wire(f,[[u,y-.131*h,d],[u+r*.64,y+.18*h,d],[u+r*.89,y+.48*h,d]],.011,c,5)
  }
}
function threshold(f,cut,mat=light){
  const [x,b,d,h]=cut,g=f.grade(x),y=Math.max(f.grade(x-b/2),f.grade(x+b/2))+.091
  f.box(x,y-.214,-d*.49,b+.004,.428,d*1.02+.011,mat)
  f.box(x,y-.168,.068,b+.067,.261,.167,stone)
  f.box(x,y-.039,.093,b+.084,.073,.218,mat)
  return {x,b,d,y,z:-d+.081,cap:g+h}
}
function roundedHead(f,cut,r,t=.123){
  const [x,b,d,h]=cut,y=f.grade(x)+h-r
  const q=new T.Shape()
  q.moveTo(-b/2,r+.01)
  for(let i=0;i<=18;i++)q.lineTo(-b/2*Math.cos(i*pi/18),r*Math.sin(i*pi/18))
  q.lineTo(b/2,r+.01);q.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(q,{depth:d+.033,bevelEnabled:false}),stone)
  arc(f,x,y,.086,b,r,t,.157,light)
  return y
}
function leafDetail(f,x,y,z,b,h,c,style){
  for(const s of S){
    const u=x+s*b*.237
    for(const [p,q] of [[.151,.192],[.516,.437],[.862,.157]]){
      trim(f,u,y+h*p,z,b*.345,h*q,.046,c)
      trim(f,u,y+h*p,z+.021,b*.345-.067,h*q-.075,.013,0x332629,.018)
    }
    f.bar(u,y+h*.748,z+.013,b*.406,.044,.041,c)
    if(style!=='plain'){
      f.ball(u,y+h*.581,z+.059,.055,.061,.043,brass,7)
      if(style==='ring')f.solid(u,y+h*.55,z+.093,new T.TorusGeometry(.078,.014,5,15),brass)
    }
    f.bar(x+s*b*.452,y+h*.5,z+.016,.054,h,.047,c)
  }
  f.bar(x,y+h*.5,z+.017,.045,h,.063,c)
}
function doorway(f,cut,c,t=.47,style='ring'){
  const {x,b,y,z,cap}=threshold(f,cut),h=cap-y-t
  f.bar(x,(cap+y)/2,z-.043,b,cap-y,.063,c)
  if(cut===oakDoor){
    for(let k=-3;k<=3;k++)f.bar(x+k*.11,y+h*.5,z,.104,h,.041,k%2?c:0x663b24)
    f.solid(x,y+1.414,z+.086,new T.TorusGeometry(.085,.014,5,16),brass)
    f.bar(x,y+.88,z+.047,.228,.052,.027,black)
  }else leafDetail(f,x,y,z,b,h,c,style)
  if(t){
    f.bar(x,cap-t*.5,z+.013,b,t,.038,black)
    if(cut===side){
      surface(f,portal([126,261,257,252,257,319,124,321]),x,cap-t+.024,z+.039,b-.048,t-.049)
      for(const a of S)surface(f,portal([125,343,184,343,182,487,121,488]),
        x+a*b*.228,y+h*.502,z+.013,b*.345,h*.47)
    }else lace(f,x,cap-t*.5,z+.081,b-.023,t-.023,cut===red?ivory:white)
    f.bar(x,cap-t,z+.055,b,.069,.078,c)
  }
  for(const s of S)f.box(x+s*(b/2+.079),(cap+y)/2-.122,.033,.152,cap-y+.244,.101,light)
  f.box(x,cap+.089,.06,b+.283,.159,.141,light)
  return cap
}
function roller(f,cut,c){
  const {x,y,z,b,cap}=threshold(f,cut,stone),h=cap-y
  f.bar(x,y+h/2,z-.054,b,h,.079,black)
  const n=Math.ceil(h/(cut===garage?.242:.101))
  for(let j=0;j<n;j++)
    f.bar(x,y+(j+.5)*h/n,z,b-.038,h/n-.009,.089,j%4===1?c-0x040403:c,0,.022)
  for(const s of S)f.bar(x+s*(b/2-.048),y+h*.5,z+.053,.079,h,.075,slate)
  return {x,y,z,b,cap}
}
function lightWindow(f,x,y,b,h,c,leaves=0,arch=false){
  const r=arch?.207:0
  f.box(x,y+(h-r)*.5,.049,b+.15,h-r+.172,.134,light)
  f.bar(x,y+(h-r)*.5,.122,b,h-r,.057,black)
  if(arch){
    arc(f,x,y+h-r,.095,b,r,.088,.191,light)
    f.solid(x,y+h-r,.15,new T.CircleGeometry(1,15,0,pi).scale(b*.5,r,1),slate)
  }
  if(leaves!==2){
    for(const s of S)surface(f,panes[(Math.floor(x)+s+4)%4],x+s*b*.229,y+.064,.161,b*.423,h-r-.116)
    glass(f.w,f,x,y+.052,.173,b-.082,h-r-.096)
    trim(f,x,y+(h-r)/2,.189,b-.048,h-r-.048,.066,c)
    f.bar(x,y+(h-r)/2,.198,.043,h-r,.04,c)
    for(let j=1;j<=3;j++)f.bar(x,y+(h-r)*j/4,.198,b,.035,.036,c)
  }
  if(leaves===2)shutters(f,x,y,.173,b,h-r,c,false)
  if(leaves===1){
    // Set the open leaves at an angle, with small full-depth louvres.
    for(const s of S){
      const a=-s*.947,v=x+s*b*.628,D=.178+b*.181
      const slat=(dy,w,H,t,m,d=0)=>f.solid(v+Math.sin(a)*d,y+dy,D+Math.cos(a)*d,
        new T.BoxGeometry(w,H,t).rotateY(a),m)
      slat((h-r)/2,b*.452,h-r,.07,c)
      for(let i=1,count=Math.round((h-r)/.101);i<count;i++)slat((h-r)*i/count,b*.375,.051,.04,grey2,.045)
      slat((h-r)*.5,b*.452,.074,.058,c,.052)
    }
  }
  sill(f,x,y,b+.295)
  if(!arch)sill(f,x,y+h+.213,b+.43,.324)
}
function balcony(f,x,y,b,d){
  f.box(x,y-.112,d*.491,b+.133,.197,d+.091,stone)
  f.box(x,y-.038,d*.49,b+.193,.074,d+.158,light)
  for(const s of S){
    for(let j=0;j<4;j++)f.bar(x+s*b*.5,y+.472,(j+.42)*d/4,.023,.941,.024,white)
    for(const v of [.051,.84,.941])f.bar(x+s*b*.5,y+v,d*.5,.029,.033,d,white)
  }
  for(const v of [.022,.101,.841,.946])f.bar(x,y+v,d,b+.052,.028,.03,white)
  const n=Math.round(b/.222),a=b/n
  for(let j=0;j<=n;j++){
    const u=x-b/2+j*a
    f.bar(u,y+.486,d,.017,.934,.017,white)
    if(j<n){
      wire(f,[[u,y+.47,d],[u+a*.153,y+.729,d],[u+a*.5,y+.844,d],
        [u+a*.849,y+.732,d],[u+a,y+.47,d]],.012,white,8)
      f.solid(u+a*.5,y+.174,d,new T.TorusGeometry(.074,.009,4,10),white)
    }
  }
}
function gallery(f,x,y,b,h,c,n,d=.876,style='flat'){
  const t=h*.304,k=h-.517,p=(b-.123)/n,trimColour=c===navy?blueTrim:c===plum?lilac:c
  f.box(x,y-.112,d*.49,b+.109,.184,d+.095,stone)
  f.box(x,y-.028,d*.502,b+.159,.068,d+.197,light)
  f.bar(x,y+h/2,d*.453,b-.049,h-.103,d*.89,black)
  f.bar(x,y+t/2,d*.5,b,t,d,c)
  for(const s of S){
    const u=x+s*(b*.5-.028)
    f.bar(u,y+t+(h-t)/2,d/2,.052,h-t,d-.11,0x6a6e6b)
    for(const z of [.049,d])f.bar(u,y+h/2,z,.105,h,.103,c)
    for(const v of [.075,t-.134,t,k,h-.092])f.bar(u,y+v,d/2,.101,.081,d,c)
    trim(f,u-s*.039,y+t/2,d+.025,.049,t-.179,.014,c)
  }
  for(let i=0;i<n;i++){
    const u=x+(i-(n-1)/2)*p
    surface(f,panes[(i+Math.floor(x))%4],u,y+t,d-.036,p-.038,k-t-.027)
    f.bar(u,y+(h+k)/2,d-.033,p-.026,h-k-.052,.043,0x717674)
    if(i)f.bar(u-p*.5,y+(t+h)/2,d+.016,.05,h-t,.103,c)
  }
  glass(f.w,f,x,y+t,d-.008,b-.119,k-t)
  for(const v of [.061,t-.018,t+.045,k,h-.129,h-.032])
    f.bar(x,y+v,d*.5,b+(v>h-.17?.262:.087),.083,d+(v>h-.17?.251:.107),c)
  const N=n===8?4:n===4&&style!=='sheet'?3:n
  for(let i=0;i<N;i++){
    const central=N===3,i0=i-(N-1)/2,u=x+i0*(central?.355*b:b/N)
    const w=central?(i0?.224:.439)*b:b/N-.096
    trim(f,u,y+t*.5,d+.033,w,t-.192,.041,trimColour)
    if(style!=='sheet')trim(f,u,y+t*.5,d+.055,w-.09,t-.296,.025,c)
  }
  if(style==='sheet'){
    f.bar(x,y+h+.042,d*.548,b+.303,.052,d+.271,slate,0,.067)
    for(let i=0;i<b+.26;i+=.097)
      f.bar(x-(b+.26)*.5+i,y+h+.069,d*.548,.026,.036,d+.272,grey,0,.067)
  }
}
function corbels(f,x,y,b,d,n,deep=false){
  for(let i=0;i<n;i++)consoleBracket(f,x+(i/(n-1)-.5)*(b-.387),y-.192,d,.258,deep?.782:.502,deep)
}
function blueHouse(f){
  const cap=doorway(f,blue,0x182c60,.568)
  f.box(40.24,cap+.789,.059,1.41,1.032,.141,black)
  trim(f,40.24,cap+.793,.137,1.418,1.081,.123,0xc4b698)
  const y=cap+.795
  for(const r of [.129,.329,.362])f.solid(40.24,y,.202,new T.TorusGeometry(r,.015,5,24),white)
  for(let i=0;i<8;i++){
    const a=pi*i/4
    f.solid(40.24+Math.cos(a)*.227,y+Math.sin(a)*.227,.209,new T.TorusGeometry(.084,.012,4,12),white)
  }
  for(const s of S)for(const j of S)wire(f,[[40.24,y+.357*j,.211],[40.24+.392*s,y+.48*j,.211],
    [40.24+.636*s,y+.325*j,.211],[40.24+.578*s,y+.081*j,.211],[40.24+.431*s,y+.202*j,.211],
    [40.24+.509*s,y+.296*j,.211]],.015,white,14)
  for(const s of S)f.box(40.24+s*.811,y,.079,.127,1.247,.184,light)
  sill(f,40.24,cap+.221,2.241)
  const base=f.grade(40.24)+5.233
  lightWindow(f,40.24,base,1.397,2.324,white)
  balcony(f,40.24,base+.057,2.432,.712)
  // Thin white infill around the garage and the narrow varnished door.
  const y0=f.grade(42.8),top=y0+4.944
  for(const [a,b,bottom]of [[41.326,41.741,y0-.31],[41.741,43.723,f.grade(42.732)+2.286],
    [43.723,44.087,y0-.31],[44.087,44.925,f.grade(44.506)+2.426],[44.925,45.207,y0-.31]])
    f.bar((a+b)/2,(bottom+top)/2,.026,b-a,top-bottom,.063,0xece9e1)
  const g=roller(f,garage,0xbfbab0)
  f.bar(g.x,g.y+1.301,g.z+.076,.336,.217,.031,0xc5bdb0)
  text(f,g.x,g.y+1.325,g.z+.095,.306,.104,'GARAGE','#97382f')
  doorway(f,oakDoor,walnut,0)
  f.bar(44.005,y0+1.691,.089,.131,.149,.048,grey)
  text(f,44.005,y0+1.691,.119,.105,.123,'62')
  lightWindow(f,43.179,y0+2.573,1.041,1.935,walnut,2,true)
  gallery(f,43.296,base+.035,2.681,2.649,navy,4,.851)
  corbels(f,43.296,base+.035,2.63,.815,3)
  gallery(f,41.85,base+3.75,5.252,2.669,navy,8,.943)
  corbels(f,41.85,base+3.75,5.15,.913,5)
  crown(f,38.52,45.24,8.25,.392)
  for(const x of [38.683,45.084])f.box(x,1.951,.046,.281,11.46,.124,stone)
  for(const x of [38.9,39.127])f.bar(x,cap+.255-(x-38.9)*2,.202,.189,.288,.146,0xbebbad)
}
function meliHouse(f){
  doorway(f,red,maroon,.66)
  const {x,b,y,z,cap}=roller(f,meli,0x564f49)
  // Narrow glass display cabinets flank the lowered roller. The painted
  // sign retains Meli's Monogram and the street address visible in 1695.
  for(const s of S){
    const u=x+s*(b/2-.13)
    f.bar(u,(cap+y)/2,-.201,.249,cap-y,.378,0x514e48)
    for(let i=0;i<5;i++){
      f.bar(u,y+.199+i*.432,.041,.241,.048,.225,steel)
      f.bar(u,y+.346+i*.432,.058,.149,.198,.046,[0xb7b0a7,0x7d8275,0xddccba][i%3])
    }
    glass(f.w,f,u,y+.103,.136,.242,cap-y-.178)
    trim(f,u,(cap+y)/2,.151,.258,cap-y,.036,steel)
  }
  f.bar(x,cap+.361,.177,b+.146,.739,.36,0xbab9ae)
  for(let i=0;i<2;i++)f.bar(x,cap+.656+i*.052,.368,b+.117,.032,.028,i?0x6893b4:0x4378ad)
  text(f,x+.284,cap+.432,.369,b-.658,.348,'FRANCIS MELI','#324b83')
  text(f,x+.277,cap+.217,.37,b-.642,.107,'COMMISSION AGENTS RETAILERS WHOLESALERS IMPORTERS & EXPORTERS','#8a5835')
  text(f,x+.219,cap+.112,.371,b-.761,.103,'64 ST PAUL STR VALLETTA','#835634')
  text(f,x-1.172,cap+.397,.37,.517,.502,'M','#396694',null,'bold 1em Georgia')
  text(f,x-1.051,cap+.428,.376,.211,.311,'F','#6094af')
  const base=cap+4.7
  lightWindow(f,46.681,base-3.093,1.212,2.541,plum,1)
  gallery(f,49.516,base-3.279,3.041,2.595,plum,4,.971,'sheet')
  corbels(f,49.516,base-3.279,3.013,.858,3)
  for(const u of [46.738,49.757])lightWindow(f,u,base+1.552,1.103,2.241,plum,u<48?1:2)
  band(f,45.24,51.46,base+.571,.142,.158)
  band(f,45.24,51.46,base+.473,.091,.114,stone)
  crown(f,45.24,51.46,7.76,.314)
  f.bar(x,cap+.761,.197,b+.119,.093,.42,slate)
  f.bar(x,y+.122,z+.077,b-.021,.124,.038,black)
}
function hotelEntry(f){
  doorway(f,side,grey,.549)
  const q=f.grade(side[0])+side[3]-.069
  arc(f,side[0],q,.041,2.229,.796,.107,.112,stone)
  f.box(side[0],q+.839,.103,.211,.18,.182,light)
  for(const s of S)f.box(side[0]+s*1.16,q-1.727,.029,.126,3.454,.087,stone)
  const {x,b,y,cap}=threshold(f,hotel,'dark'),spring=roundedHead(f,hotel,.761,.172)
  for(const s of S){
    const u=x+s*(b/2+.44)
    f.box(u,(y+cap)/2,.129,.427,cap-y+.111,.276,light)
    for(const [dy,v,w]of [[.133,.256,.658],[.315,.107,.558],[.402,.093,.495],
      [3.861,.082,.498],[3.984,.163,.551],[4.109,.085,.651]]){
      f.box(u,y+dy,.187,w,v,.395,light)
    }
    surface(f,portal([448,132,497,129,496,346,443,351]),u,y+.495,.27,.417,3.274)
    const margin=x+s*(b/2+.152)
    f.box(margin,(spring+y)/2,.057,.263,spring-y,.153,stone)
    f.box(margin,spring-.041,.111,.315,.122,.257,light)
    f.box(margin,spring+.016,.133,.322,.057,.29,light)
    f.bar(u,y+1.762,.336,.573,.451,.121,0x1e1d1d)
    text(f,u,y+1.832,.402,.289,.263,'66','#f5f2e9',null,'1em Georgia')
    text(f,u,y+1.688,.402,.4,.073,'S A I N T  P A U L’ S','#e1ddcf',null,'1em Georgia')
    text(f,u,y+1.608,.402,.315,.062,'B O U T I Q U E','#e1ddcf')
  }
  arc(f,x,spring,.142,b+.297,.896,.069,.146,light)
  arc(f,x,spring,.165,b+.074,.79,.036,.129,light)
  surface(f,portal([546,144,827,132,824,229,547,239]),x,spring,-.098,b,.769,null,.758)
  for(const h of [.052,.159,.281])f.bar(x,spring-h,-.115,b,.11,.189,grey2)
  // Recessed entry in the 2025 view. The earlier scaffolding and skip
  // in the surviving doorway photograph are outside the UV patches.
  const H=spring-y-.349
  f.bar(x,y+H*.5,-3.602,b,H,.099,0x241e1c)
  for(const s of S){
    const u=x+s*(b/2-.082)
    f.bar(u,y+H/2,-.673,.125,H,1.113,grey2)
    for(const [v,r]of [[.212,.324],[.721,.543]]){
      f.bar(u-s*.067,y+H*v,-.674,.044,H*r,.803,0x313537)
      f.bar(u-s*.093,y+H*v,-.674,.021,H*r-.102,.729,grey)
    }
    f.bar(u-s*.135,y+1.44,-.965,.032,.464,.041,brass)
    f.bar(x+s*.594,y+H*.46,-3.437,.753,H*.88,.097,0x43382f)
    trim(f,x+s*.594,y+H*.46,-3.37,.568,H*.741,.044,walnut)
    f.bar(x+s*.978,y+1.929,-2.472,.083,.489,.249,brass)
    f.bar(x+s*.911,y+1.935,-2.472,.077,.348,.195,0xe5c89f)
  }
  f.bar(x,y+.022,-1.769,b-.141,.036,3.425,0x6d6860)
  f.bar(x,y+.046,-.634,b-.354,.021,.903,0x2e3233)
  glass(f.w,f,x,y+.141,-1.84,b-.099,H-.096)
  const {x:u,y:g,b:B,z}=threshold(f,green,stone),head=roundedHead(f,green,.626,.281)
  f.solid(u,head,z-.024,new T.CircleGeometry(1,18,0,pi).scale(B/2,.636,1),0x37423a)
  f.bar(u,(g+head)/2,z-.075,B,head-g,.112,0x27312b)
  // Forged sheet-metal pair at 67. Seams and rows of rivets show through
  // several generations of green paint. Both knockers are at the meeting stile.
  const h=(head-g)/5
  for(const s of S){
    for(let j=0;j<5;j++){
      const a=u+s*B*.25,v=g+h*(j+.5)
      f.bar(a,v,z,B*.5-.009,h-.008,.047,[0x48574c,0x46574f,0x596354,0x4c5c54,0x475850][(j+(s>0?1:0))%5])
      for(const d of [-.41,-.15,.15,.41])
        f.bar(a+d*B*.5,v+h*.412,z+.03,.021,.023,.016,j<2?oxide:0x748074)
      if(j<2)f.bar(a+s*.131,v-.143,z+.029,.289,.024,.012,oxide)
    }
    f.bar(u+s*.121,g+1.599,z+.041,.041,.143,.031,black)
    f.bar(u+s*.136,head+.091,z+.037,.031,.184,.047,black)
  }
  f.bar(u,g+.95,z+.058,.446,.059,.062,oxide)
  f.solid(u,g+1.467,z+.11,new T.TorusGeometry(.106,.021,6,19),0x463128)
  f.box(u,head+.648,.156,.271,.349,.183,light)
}
// The lower gallery swells forward twice at the waist and rises over
// the middle panes. Project the old photograph on the shaped face only.
// Outer hinges, applied stiles, the mitred skirt and hipped fields cast
// their own shadows without bringing back the neighbouring sign.
function hotelGalleries(f){
  const x=hotel[0],y=f.grade(x)+5.341,b=3.856,h=3.357,upper=y+4.806
  const protrusion=t=>.276*Math.max(0,Math.cos(pi*(t-.5)*1.91))**1.45
  const curve=(i,j)=>.048+protrusion(i)
  const sheet=pair([159,390,263,328,265,444,159,478])
  f.bar(x,y+h/2,.411,b,h,.811,grey2)
  surface(f,sheet,x,y,.824,b,h,curve)
  function follow(dy,z,H,D,col){
    const g=new T.BoxGeometry(b,H,D,24,1,1),p=g.attributes.position
    for(let j=0;j<p.count;j++){
      const amount=protrusion(.5+p.getX(j)/b)
      p.setXYZ(j,p.getX(j),p.getY(j)+amount*(dy>h-.24?.45:.012),p.getZ(j)+amount)
    }
    g.computeVertexNormals();f.solid(x,y+dy,z,g,col)
  }
  for(const [v,m]of [[-.142,stone],[-.041,light],[.048,grey2],[1.073,grey],[1.147,grey2],
    [2.606,grey],[3.191,grey2],[3.331,grey]])
    follow(v,.518,.115,v>3.17?1.14:.881,m)
  for(const t of [.019,.231,.306,.5,.694,.769,.981]){
    const d=.903+protrusion(t)
    f.bar(x+(t-.5)*b,y+2.166,d,.069,2.127,.093,grey)
    f.bar(x+(t-.5)*b,y+2.527,d+.042,.097,.096,.064,grey2)
  }
  for(let i=0;i<8;i++)for(const j of [0,1]){
    const k=[.068,.171,.331,.442,.558,.669,.829,.932][i],u=x+(k-.5)*b,
      d=.929+protrusion(k),v=y+.335+j*.394
    f.bar(u,v,d,.308,.312,.105,grey)
    const g=new T.ConeGeometry(.228,.076,4,1).rotateY(pi/4).rotateX(pi/2).scale(1,.931,1)
    f.solid(u,v,d+.082,g,j?0x727679:0x606366)
  }
  for(const s of S){
    const u=x+s*(b*.5-.023)
    f.bar(u,y+.524,.448,.08,1.014,.893,grey)
    f.bar(u,y+1.982,.465,.103,1.615,.696,slate)
    for(const t of [.036,.433,.858])f.bar(u,y+h*.5,t,.141,h,.063,grey)
  }
  corbels(f,x,y,b-.243,.873,3,true)
  const W=4.117,H=3.037
  f.bar(x,upper+H/2,.41,W,H,.815,grey2)
  surface(f,pair([163,208,262,145,262,247,163,309]),x,upper,.833,W,H)
  for(const s of S){
    f.bar(x+s*2.06,upper+1.873,.416,.043,1.796,.706,0x626665)
    for(const z of [.069,.809])f.bar(x+s*2.05,upper+1.52,z,.101,H,.107,grey)
  }
  for(let i=0;i<=5;i++)f.bar(x+W*(i/5-.5),upper+1.501,.864,.056,2.886,.078,grey)
  for(const v of [-.154,-.048,.052,.893,.966,2.299,2.854,3.001])
    f.bar(x,upper+v,.452,W+(v>2.8?.382:.129),.099,v>2.8?1.071:.916,v<0?0xbba17e:grey)
  corbels(f,x,upper,W,.903,4,true)
  for(const s of S){
    const u=x+s*3.507
    lightWindow(f,u,y+.246,1.412,2.863,grey,1,true)
    lightWindow(f,u,upper+.118,1.439,2.51,grey,1)
    for(const j of [-2,-1,0,1,2])f.box(u+j*.105,y+.029,.128,.079,.088,.147,light)
    f.box(x+s*5.192,upper-1.462,.029,.377,10.988,.083,light)
  }
  band(f,51.46,62.32,upper-.44,.203,.215,stone)
  band(f,51.46,62.32,upper-.292,.112,.302)
  crown(f,51.46,62.32,9.78)
}
function nextHouse(f){
  for(const c of [fan,carved]){
    const {x,b,y,z}=threshold(f,c),r=c===fan?.871:.844,t=roundedHead(f,c,r),h=t-y
    f.bar(x,y+h/2,z-.051,b,h,.088,c===fan?0x525750:0x282421)
    f.solid(x,t,z,new T.CircleGeometry(1,18,0,pi).scale(b/2,r,1),black)
    if(c===fan){
      for(let j=-7;j<=7;j++)f.bar(x+j*b/16,y+h*.5,z+.011,.011,h,.013,0x38382f)
      f.bar(x,y+h*.5,z+.026,.061,h,.039,slate)
      f.bar(x,y+1.017,z+.042,b,.073,.057,slate)
      f.bar(x,y+1.017,z+.084,.239,.123,.042,black)
      for(let j=-3;j<=3;j++){
        const a=j*.411
        wire(f,[[x,t,z+.058],[x+.49*Math.sin(a),t+.41*Math.cos(a),z+.058],
          [x+.807*Math.sin(a),t+.721*Math.cos(a),z+.058]],.014,white,5)
        f.solid(x+.782*Math.sin(a),t+.694*Math.cos(a),z+.055,new T.TorusGeometry(.104,.012,4,13),white)
      }
    }else{
      leafDetail(f,x,y,z,b,h,0x332822,'ring')
      for(let i=-4;i<=4;i++)for(const s of S){
        // Intersect each 45-degree bar with the elliptical fan itself.
        const k=i*.19,A=4/(b*b),D=A+1/(r*r)
        const m=(Math.sqrt(A*A*k*k+D*(1-A*k*k))-A*k*s)/D
        f.bar(x+k+s*m/2,t+m/2,z+.048,Math.SQRT2*m,.021,.022,ivory,s*pi/4)
      }
      for(const s of S){
        const u=x+s*1.215
        f.box(u,y+1.415,.129,.293,2.997,.317,light)
        consoleBracket(f,u,t+1.038,.925,.298,1.219,true)
      }
      f.box(x+1.525,y+1.587,.172,.402,.544,.126,walnut)
      for(const s of S)f.bar(x+1.527+s*.086,y+1.587,.24,.148,.397,.027,ivory)
    }
    f.box(x,t-.028,.087,b+.142,.105,.213,light)
    f.box(x,t+r+.047,.102,.267,.255,.241,light)
  }
  const r=roller(f,asciak,0x73675b)
  for(let j=0;j<24;j++)f.bar(r.x+(j-11.5)*.105,r.cap+.493,.112,.096,1.078,.258,0xa59d89)
  text(f,r.x,r.cap+.383,.259,2.121,.629,'Asciak','#24252a',null,'bold 1em Arial')
  for(const j of [-1,0,1])f.solid(r.x+j*.162,r.cap+.826,.267,new T.TorusGeometry(.091,.027,6,12),0x24252a)
  f.box(r.x,r.cap+1.093,.217,.178,.097,.214,slate)
  const base=f.grade(carved[0])+4.052
  gallery(f,67.817,base,3.037,2.673,white,4,.944)
  for(const u of [64.168,71.409]){
    lightWindow(f,u,base+.248,1.261,2.32,ivory,2,true)
    lightWindow(f,u,base+4.398,1.293,2.718,white)
  }
  crown(f,62.32,73.18,7.45,.329)
  const {x,y,b,z,cap}=threshold(f,board)
  f.bar(x,y+(cap-y)/2,z-.044,b,cap-y,.068,black)
  for(let i=0;i<6;i++){
    const u=x+(i-2.5)*b/6
    for(let j=0;j<3;j++){
      const h=[1.13,1.13,.406][j],v=y+j*1.13+h/2
      f.bar(u,v,z,b/6-.006,h-.008,.066,[0xb49361,0xc8aa73,0xb49870,0xc5a875][(i*3+j)%4])
      for(const s of S)f.bar(u+s*.248,v+.137,z+.041,.018,.019,.016,steel)
    }
  }
  f.box(x,cap+.084,.087,b+.432,.174,.213,oxide)
  f.bar(x,cap-.039,.107,b+.414,.061,.252,0x4d312a)
  lightWindow(f,75.919,base+.233,1.28,2.241,ivory,2,true)
  lightWindow(f,75.822,6.687,1.349,2.111,white)
}
// The white enclosure is one continuous polygon, including its soffit.
// The forward step before the oblique three-pane bay shows clearly in
// VAL 1715. This section is modelled once, in the St Paul frame.
function wrap(f){
  const y=1.91,h=2.617
  const route=[[-6.994,.898,5],[-2.645,.898,0],[-2.645,1.166,2],[-.605,1.166,3],
    [1.171,-.605,2],[1.171,-2.497,0],[0,-2.497,0]]
  const path=new T.Shape()
  path.moveTo(-6.994,0)
  for(const [u,d] of route)path.lineTo(u,-d)
  path.closePath()
  const plate=(a,t,m)=>f.solid(L,y+a,0,new T.ExtrudeGeometry(path,{depth:t,bevelEnabled:false}).rotateX(-pi/2),m)
  plate(-.171,.169,stone);plate(-.072,.124,light)
  plate(.022,h-.064,0xb4b1aa)
  for(const [i,[u,d,n]]of route.slice(0,-1).entries()){
    const [x,z]=route[i+1],length=Math.hypot(x-u,z-d),yaw=-Math.atan2(z-d,x-u)
    const box=(a,b,r,w,H,D,m)=>{
      f.solid(L+u+a*Math.cos(yaw)+r*Math.sin(yaw),y+b,d-a*Math.sin(yaw)+r*Math.cos(yaw),
        new T.BoxGeometry(w,H,D).rotateY(yaw),m)
    }
    for(const [level,height,offset,thick,c]of [[-.165,.109,0,.212,old],[-.054,.093,.036,.244,stone],
      [.083,.084,.059,.128,white],[.763,.111,.058,.149,white],[1.999,.082,.056,.094,white],
      [2.413,.125,.059,.203,white],[2.527,.083,.062,.284,ivory],[2.592,.041,.081,.381,0x787770]]){
      box(length/2,level,offset,length+.077,height,thick,c)
    }
    const count=n||1,w=length/count
    for(let j=0;j<count;j++){
      const a=(j+.5)*w
      box(a,.406,.051,w-.014,.637,.093,white)
      box(a,1.377,.047,w-.049,1.154,.079,n?[0x969998,0xc2c1b8,0x989a9b,0xd9d5ca,0x707676][(i+j)%5]:white)
      box(a,2.207,.04,w-.044,.326,.076,n?0xb8b7b1:white)
      box(a-w/2,1.278,.106,.087,2.478,.103,white)
      if(i===3||i===4)for(const s of S)box(a+s*w*.407,1.387,.092,.019,1.054,.019,ivory)
    }
    for(let j=0;j<length;j+=.089)box(j,2.629,.079,.023,.033,.379,grey)
  }
  for(const u of [-6.58,-5.194,-3.834,-2.71,-1.666,-.618])
    consoleBracket(f,L+u,1.754,u< -2.8?.811:1.083,.267,.34,true)
  // Curved upper masonry and its projecting eaves continue past the straight
  // shell. Only the weathered crown turns the corner at the roof.
  for(const [a,t,r,m]of [[4.573,6.013,.854,stone],[5.88,.147,1.005,stone],[6.003,.133,1.11,light],
    [6.181,.203,1.184,old],[10.366,.156,1.011,light],[10.559,.171,1.084,stone]])
    f.solid(L-.564,a+t/2,-.564,new T.CylinderGeometry(r,r,t,21,1,false,0,pi/2),m)
  for(const [v,t,d,m]of [[5.889,.135,.201,stone],[6.075,.195,.342,old],[6.23,.082,.41,light]])
    band(f,73.18,L-.548,v,t,d,m)
  crown(f,73.18,L-.523,10.66,.364)
}
export function paulHotel(w,face){
  const f=annaFrame(w,face)
  blueHouse(f);meliHouse(f);hotelEntry(f);hotelGalleries(f);nextHouse(f);wrap(f)
  for(const [a,b,v]of [[38.52,45.24,-.986],[45.24,51.46,-1.442],[51.46,62.32,-1.559],
    [62.32,73.18,-1.727],[73.18,78.69,-1.732]]){
    const p=(a+b)/2
    wire(f,[[a,v,.094],[p-1,v-.154,.127],[p,v-.131,.117],[b-.627,v-.031,.108],[b,v,.081]],.026,0x433d35,14)
  }
  f.finish()
}
export function paulHotelSide(w,face){
  const f=annaFrame(w,face)
  const [first,last]=paulHotelSideCuts
  roller(f,first,0x716963)
  doorway(f,last,0x584740,.493,'plain')
  lightWindow(f,2.418,-2.16,1.207,2.195,0x746d60,2)
  lightWindow(f,6.041,-1.757,1.331,2.487,ivory)
  for(const u of [1.186,2.277])consoleBracket(f,u,1.754,1.06,.307,.34,true)
  lightWindow(f,6.172,2.806,1.302,2.301,grey,1)
  gallery(f,2.304,6.125,2.599,2.466,0x48504c,3,.731)
  corbels(f,2.304,6.125,2.577,.714,3)
  lightWindow(f,6.184,6.557,1.349,2.376,grey)
  balcony(f,6.184,6.562,1.759,.482)
  for(const [v,t,d,m]of [[5.889,.135,.201,stone],[6.075,.195,.342,old],[6.23,.082,.41,light]])
    band(f,.54,1.057,v,t,d,m)
  crown(f,.54,8.4,10.66,.305)
  wire(f,[[1.041,-1.487,.134],[3.396,-1.493,.17],[4.77,-.589,.168],[8.4,-.514,.13]],.023,black)
  f.finish()
}
