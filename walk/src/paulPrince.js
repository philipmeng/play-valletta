// St Paul Street, St John corner uphill to the end of the red gallery.
// u increases towards Melita. The position of 316 is the right edge of
// the hotel, not its mapped point (which is inside the building).
import * as T from 'three'
import {annaFrame,annaWire as wire,annaRail,annaGrate,annaPipe} from './annaStreet.js'
import {trim,shopText,consoleBracket} from './melitaShops.js'
import {arc,pediment,crown} from './merchantsStone.js'
import {glass,surface} from './storefront.js'
import {batteryLeaves} from './batterySteps.js'

export const paulPrinceCuts=[
  [3.767,1.992,2.96,3.04],[6.302,1.018,.732,2.981],[7.98,1.223,.911,3.149],
  [10.574,1.182,.744,2.903],[13.186,2.614,.682,2.811],[16.948,1.211,.901,3.127],
  [21.253,1.169,.727,2.837],[24.134,2.197,1.361,3.691],
  [27.781,1.288,.789,2.656],[34.131,1.579,1.251,3.892],
  [37.285,1.118,.732,2.438],[40.895,1.452,1.127,3.833],[42.94,1.089,.983,3.296],
  [45.401,1.174,.69,2.937],[47.752,1.22,.802,3.097],[49.904,1.053,.723,2.905]
]
const pi=Math.PI,S=[-1,1],stone='stone',pale='light',old='dark',iron=0x28292b,
  ink=0x171719,blue=0x364c6b,clay=0x8d7763,sage=0x757a68,deep=0x384136,
  wine=0x842329,red=0x9a3137,gilt=0xba9053,honey=0xdeb054,paper=0xeee8db,
  black=0x27272b,ivory=0xd7c9ad,wood=0x754331
// Reuse individual lights from other Valletta galleries and the nearby
// St Paul niche. These four samples are glass only, not entire case fronts.
const lights=[
  ['prv-angle',1920,1280,[671,719,691,715,689,766,670,776]],
  ['mp-paul',3264,2448,[154,968,382,979,356,1280,92,1261]],
  ['prv-angle',1920,1280,[684,776,701,770,700,810,684,815]],
  ['mp-paul',3264,2448,[2392,1124,2558,1140,2615,1420,2434,1418]]
]
// Viewing proof sizes after the JPEG orientation has been applied.
const prince=q=>['pn-prince',818,1096,q],pawl=q=>['pn-pawl',818,1096,q]
const palacePanes=[
  prince([329,164,357,174,359,207,328,199]),
  prince([379,188,402,192,401,219,379,214]),
  prince([430,198,451,204,454,236,431,231]),
  prince([478,214,499,222,504,251,482,246]),
  prince([522,230,541,236,546,261,528,256]),
  prince([568,245,585,252,593,278,572,273])
]
const pawlPanes=[
  pawl([468,194,495,199,498,242,470,237]),
  pawl([518,208,545,213,552,257,524,251]),
  pawl([574,219,596,225,603,270,581,265]),
  pawl([621,231,645,237,658,283,636,277])
]
function course(f,x,y,b,d=.231,m=pale){
  f.box(x,y-.067,d*.413,b,.151,d*.843,stone)
  f.box(x,y+.026,d*.479,b+.048,.072,d,m)
}
function plant(f,x,y,z,h){
  const [X,Z]=f.at(x,z)
  batteryLeaves(f.w,X,y,Z,h,x+z)
}
function blooms(f,x,y,b,d=.281){
  f.bar(x,y,d,b,.161,.194,0x3f3b31)
  for(const s of S)f.bar(x+s*b*.37,y-.079,d-.044,.035,.289,.258,iron)
  for(let i=0;i<4;i++){
    const u=x+(i-1.5)*b*.244
    plant(f,u,y+.079,d,.27+.146*Math.cos(x*7+i))
    if(i%2)for(let j=0;j<3;j++)f.ball(u+.041*(j-1),y+.192+.033*Math.cos(i+j),d+.058,.034,.046,.034,paper,5)
  }
}
function pot(f,x,tall=false){
  const y=f.grade(x),h=tall?.766:.477,d=.257
  f.column(x,y+h*.50,d,.178,.142,h,tall?0x9b988e:0x423a31,12)
  f.column(x,y+h-.021,d,.171,.176,.033,0x3e3126,12)
  if(tall){
    f.column(x,y+h+.214,d,.016,.027,.432,wood,6)
    plant(f,x,y+h+.274,d,.43)
  }else for(let j=0;j<5;j++)plant(f,x,y+h+.197*j,d,.79-.098*j)
}
function shutter(f,x,y,b,h,z,c){
  f.bar(x,y+h/2,z,b,h,.063,c)
  trim(f,x,y+h/2,z+.038,b-.075,h-.067,.047,c)
  const n=Math.round(h/.093)
  for(let k=1;k<n;k++)f.bar(x,y+h*k/n,z+.047,b-.089,.061,.051,c,0,.53)
}
function windowAt(f,x,y,b,h,c,style='',surround=false){
  f.box(x,y+h*.5,.039,b+.134,h+.126,.093,old)
  f.bar(x,y+h*.5,.087,b,h,.04,ink)
  if(style==='closed'){
    for(const s of S)shutter(f,x+s*b*.245,y,b*.482,h,.108,c)
  }else{
    if(style==='folded'){
      f.bar(x,y+h*.5,.116,b-.048,h-.052,.031,ivory)
      for(const s of S)for(const t of S)trim(f,x+s*b*.24,y+h*(.5+t*.242),.136,b*.36,h*.379,.023,0xb2a991)
    }else{
      surface(f,lights[Math.floor(3*x)%4],x,y,.111,b-.038,h-.021)
      glass(f.w,f,x,y,.134,b-.042,h-.035)
    }
    trim(f,x,y+h*.5,.15,b-.058,h-.062,.066,c)
    f.bar(x,y+h*.5,.159,.044,h,.055,c)
    for(const j of [1,2,3])if(j===3||style!=='folded')
      f.bar(x,y+h*j*.25,.168,b,j===3?.059:.021,.037,c)
    if(style==='wings')for(const s of S)shutter(f,x+s*.707*b,y,.377*b,h,.153,c)
  }
  if(surround){
    for(const s of S){
      f.box(x+s*(b/2+.11),y+h/2,.09,.209,h+.114,.173,stone)
      f.box(x+s*(b/2+.052),y+h/2,.151,.087,h+.114,.132,pale)
    }
    course(f,x,y+h+.11,b+.586,.274)
  }
  course(f,x,y-.094,b+(surround?.552:.243),surround?.317:.209)
}
function gallery(f,x,y,b,h,n,c,pattern='frames',k=3,d=.897,panes){
  const a=h*(pattern==='stiles'?.376:.309),t=h*(pattern==='open'?1:.808)
  const w=b/n,rim=new T.Color(c).multiplyScalar(1.22).getHex()
  f.bar(x,y+a*.5,d*.499,b,a,d,c)
  if(pattern==='stiles'||pattern==='open'){
    for(let i=0;i<=n;i++)f.bar(x+(i-n/2)*w*.963,y+a*.5,d+.032,.064,a,.072,rim)
    f.bar(x,y+a*.841,d+.027,b,.036,.058,rim)
  }else for(const j of [-1,0,1]){
    if(pattern==='long'&&j)continue
    const width=pattern==='long'?b-.237:pattern==='equal'?b*.29:b*(j?.192:.466)
    const u=x+b*(pattern==='equal'?.325:.361)*j
    trim(f,u,y+a*.498,d+.028,width,a*.731,.057,rim)
    trim(f,u,y+a*.498,d+.051,width-.118,a*.731-.11,.032,c)
    if(pattern==='frames'&&j)trim(f,u,y+a*.49,d+.047,width-.194,a*.731-.201,.018,rim)
  }
  f.bar(x,y+(a+h)*.5,.048,b,h-a,.083,0x373631)
  for(let j=0;j<n;j++){
    const u=x+(j+.5-n*.5)*w
    if(pattern==='open'){
      f.bar(u,y+(a+h)*.5,.091,w-.027,h-a,.049,0x837968)
      trim(f,u,y+(a+h)*.5,.139,w-.14,h-a-.158,.033,0xb8a78d)
    }else{
      surface(f,panes?.[j]??lights[(Math.floor(x)+j)%4],u,y+a,d-.044,w-.014,t-a)
      surface(f,lights[(1+j)%4],u,y+t,d-.044,w-.014,h-t)
    }
    if(pattern==='long'||pattern==='frames')trim(f,u,y+(a+t)*.5,d-.002,w-.069,t-a-.057,.025,rim)
  }
  if(pattern!=='open')glass(f.w,f,x,y+a,d-.019,b,h-a)
  for(let i=0;i<=n;i++)f.bar(x+(i-n/2)*w,y+(a+h)/2,d-.005,.071,h-a,.093,c)
  for(const s of S){
    const u=x+s*b*.5
    f.bar(u,y+(h+a)/2,d*.49,.043,h-a,d,pattern==='open'?ivory:0x4d5659)
    for(const p of [.06,.952])f.bar(u+s*.031,y+h*.5,d*p,.063,h,.079,c)
    for(const p of [.145,.855])f.bar(u+s*.035,y+a*.5,d*p,.047,a*.709,.044,rim)
    for(const p of [.149,.851])f.bar(u+s*.035,y+a*p,d*.5,.047,.042,d*.717,rim)
  }
  for(const [v,tall,p,m]of [[.032,.077,.072,rim],[a,.092,.098,c],[a+.061,.038,.064,rim],
      [t,.074,.085,c],[h,.105,.14,c],[h+.085,.069,.191,rim],[h+.139,.057,.265,c]])
    f.bar(x,y+v,d*.489,b+p,tall,d+p,m)
  if(k>=2){
    f.box(x,y-.083,d*.488,b+.074,.162,d+.121,pale)
    for(let i=0;i<k;i++)consoleBracket(f,x+(i/(k-1)-.5)*(b-.359),y-.153,d-.026,.249,b>3.4?.949:.77)
  }else if(k===1){
    for(let i=0;i<4;i++){
      const u=x+(i/3-.5)*(b-.243)
      f.bar(u,y-.043,d*.5,.061,.077,d,iron)
      wire(f,[[u,y-.427,.052],[u,y-.283,d*.418],[u,y-.055,d*.916]],.026,iron,7)
      f.solid(u,y-.149,d*.302,new T.TorusGeometry(.121,.018,4,12).rotateY(pi*.5),iron)
    }
  }
}
function fillArch(f,x,y,b,r,d,m=stone){
  const q=new T.Shape()
  q.moveTo(-b/2,r+.01)
  for(let i=0;i<=24;i++)q.lineTo(-b*.5*Math.cos(i*pi/24),r*Math.sin(i*pi/24))
  q.lineTo(b/2,r+.01);q.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(q,{depth:d+.026,bevelEnabled:false}),m)
}
function plate(f,x,y,text){
  f.bar(x,y,.212,.207,.125,.044,0xf4e6d2)
  shopText(f,x,y,.236,.166,.093,text,'#392f26',null,'bold 1em Georgia')
}
function portal(f,index,paint,r=0,style='plain'){
  const [x,b,d,H]=paulPrinceCuts[index],y=f.grade(x),h=H-r,z=-d+.092
  const trimColor=style==='yellow'?honey:pale,leaf=b*.471
  f.box(x,y-.006,-d*.421,b,.267,d+.214,'paving')
  f.box(x,y+.156,-d*.654,b,.097,d*.71,pale)
  f.bar(x,y+h*.5,z-.037,b,h,.092,ink)
  for(const s of S){
    const v=x+s*b*.244,u=x+s*(b*.5+.101),c=style==='yellow'?0x762024:paint
    f.bar(v,y+h*.5,z+.009,leaf,h,.081,paint)
    trim(f,v,y+h*.5,z+.071,leaf-.06,h-.165,.061,c)
    const two=style==='yellow'||index===1
    for(const [p,t]of two?[[.382,.436],[.786,.194]]:[[.56,.719]]){
      trim(f,v,y+h*p,z+.093,leaf-.152,h*t,.039,c)
      trim(f,v,y+h*p,z+.119,leaf-.198,h*t-.045,.021,paint)
    }
    if(r||index===8){
      const j=y+h*.52
      f.ball(v,j,z+.15,.043,.05,.039,gilt,7)
      f.solid(v,j-.069,z+.164,new T.TorusGeometry(.06,.011,5,12),gilt)
      if(s===-1)f.bar(v,j+.202,z+.124,b*.192,.053,.033,gilt)
    }
    f.box(u,y+h*.5,.063,.197,h+.063,.181,trimColor)
    f.box(u-s*.067,y+h*.5,.146,.05,h+.027,.101,trimColor)
    f.box(u,y+.32,.082,.246,.717,.208,style==='yellow'?honey:stone)
    if(r)f.box(u,y+h-.036,.146,.231,.126,.158,trimColor)
  }
  if(!r){course(f,x,y+H+.104,b+.537,.239,trimColor);return}
  fillArch(f,x,y+h,b,r,d)
  const fan=-.259
  f.solid(x,y+h,fan,new T.CircleGeometry(1,28,0,pi).scale(b*.5,r,1),ink)
  f.bar(x,y+h,fan+.034,b,.101,.081,paint)
  arc(f,x,y+h,.053,b,r,.182,.188,trimColor)
  arc(f,x,y+h,.148,b+.071,r+.028,.045,.117,trimColor)
  if(style!=='prince'){
    for(let i=1;i<14;i++){
      const a=i*pi/14,dx=b*.476*Math.cos(a),dy=r*.972*Math.sin(a)
      f.bar(x+dx*.5,y+h+dy*.5,fan+.042,Math.hypot(dx,dy),.018,.028,0x625a49,Math.atan2(dy,dx))
    }
    arc(f,x,y+h+.022,fan+.056,b*.26,r*.26,.017,.022,clay)
  }
  if(style==='yellow'){
    // Concave shoulders and flat ochre cornice at 318 and its right neighbour.
    for(const s of S){
      const q=new T.Shape()
      q.moveTo(0,0);q.lineTo(.305,0);q.quadraticCurveTo(.061,.244,.078,r+.312)
      q.lineTo(-.114,r+.312);q.lineTo(-.114,0);q.closePath()
      const g=new T.ExtrudeGeometry(q,{depth:.201,bevelEnabled:false})
      if(s<0)g.scale(-1,1,1)
      f.solid(x+s*(b*.5+.033),y+h,-.014,g,honey)
    }
    for(const [v,w,t]of [[.233,.351,.241],[.388,.517,.291],[.465,.688,.341]])
      f.box(x,y+H+v,t*.41,b+w,.119,t,honey)
  }else if(style==='prince'||style==='suites'){
    const curve=r*.638
    for(const [v,rad,d,t,m]of [[.243,.292,.232,.129,stone],[.281,.401,.38,.082,pale],[.34,.461,.427,.051,pale]]){
      arc(f,x,y+H-curve+v,.171,b+rad,curve,t,d,m)
      for(const s of S)f.box(x+s*(b*.5+rad*.5+.116),y+H-curve+v+t*.5,.162,.242,t,d,m)
    }
  }
}

// Hand-built penny-farthing silhouettes for the actual rear wall and the
// smaller sign above the shop. The small wheel is uphill of the large one.
function cycle(f,x,y,z,r,c,spokes){
  for(const [u,v,w]of [[x,y,r],[x+r*1.379,y-.737*r,r*.264]]){
    f.solid(u,v,z,new T.TorusGeometry(w,.026*r,5,36),c)
    f.ball(u,v,z,.046*r,.046*r,.031*r,c,6)
    if(spokes)for(let i=0;i<(w===r?23:8);i++)
      f.bar(u,v,z,w*1.98,.009,.012,c,pi*i/(w===r?23:8))
  }
  const path=points=>wire(f,points.map(([a,b])=>[x+a*r,y+b*r,z+.006]),r*.038,c,11)
  path([[0,0],[0,1.04],[.02,1.37],[.39,1.39],[.44,1.53]])
  path([[0,1.22],[.68,.98],[1.094,.383],[1.364,-.737]])
  f.bar(x+.467*r,y+1.205*r,z,.404*r,r*.107,r*.092,c)
}
function bakery(f){
  const [x,b,d,H]=paulPrinceCuts[0],y=f.grade(x),floor=y+.192,r=.463,t=y+H-r
  const logo=(u,v,z,k)=>{
    cycle(f,u,v,z,k*.121,0x335641,false)
    shopText(f,u-.18*k,v+.062*k,z+.023,k*.074,k*.058,'the','#282321',null,'1em Georgia')
    shopText(f,u,v-.008*k,z+.023,k*.523,k*.098,'m a s t e r s','#221c17',null,'bold 1em Georgia')
  }
  f.box(x,y+.037,-d*.49,b,.297,d+.16,'paving')
  f.box(x,y+.007,.143,b+.018,.191,.243,stone)
  fillArch(f,x,t,b,r,.164)
  f.solid(x,t,-.039,new T.CircleGeometry(1,28,0,pi).scale(b*.5,r,1),paper)
  arc(f,x,t,.012,b-.048,r-.021,.037,.094,ivory)
  f.bar(x,t,-.025,b,.059,.163,creamWhite)
  logo(x,t+.193,.024,1)
  const left=['boulangerie','bakery','coffee','sandwiches','croissants']
  const right=['artisanal','bread','sourdough']
  for(const s of S){
    const u=x+s*b*.752
    f.bar(u,t-1.174,.063,b*.495,2.35,.081,paper)
    trim(f,u,t-1.174,.091,b*.496,2.35,.018,ivory)
    for(const [i,line]of (s===-1?left:right).entries()){
      const dy=s===-1?.144+i*.379:[.163,.362,.746][i]
      shopText(f,u,t-dy,.113,Math.min(.942,line.length*.102),.187,line,'#2f2620',null,'bold 1em Georgia')
    }
    if(s===-1)logo(u,t-2.105,.131,1.08)
    else{
      // The remaining writing is behind a freestanding menu in the view.
      f.bar(u,t-1.61,.108,.628,.598,.024,0xf0e9de)
      trim(f,u,t-1.61,.124,.512,.494,.011,ivory)
    }
    const a=x+(s<0?-1.795:1.462),v=f.grade(a)+.089
    const height=s<0?1.10:1.246,z=.339
    f.bar(a,v+.549*height,z,.571,height,.051,paper)
    for(const sign of S){
      f.bar(a+sign*.303,v+.491*height,z,.061,height+.167,.071,wood)
      f.bar(a,v+(.535+.462*sign)*height,z,.612,.057,.069,wood)
    }
    for(const [j,line]of (s<0?['THE','Classic','COMBO']:['sourdough','sandwiches']).entries())
      shopText(f,a,v+height*(.879-.11*j),z+.032,j===0&&s===-1?.094:.487,.104,line,
        j===1?'#a55942':'#603b29',null,'bold 1em Georgia')
    for(let j=0;j<5;j++){
      const v0=v+.198+.064*j
      if(s>0)f.bar(a,v0+.054,z+.034,.481,.073,.017,[0xc89058,0x607544,0xeddeac,0x405e2a,0xc29364][j],.049)
      else f.ball(a+(j-2)*.069,v+.29+.047*Math.cos(j*1.476-2.96),z+.04,.093,.114-.014*Math.abs(j-2),.025,0xc99c5d,7)
    }
  }
  // The counter and wire baskets sit on the downhill side. The glass
  // slider covers that half only, leaving the right-hand passage open.
  const back=-d+.049
  for(const s of S)f.bar(x+s*(b/2-.032),floor+1.352,-d*.514,.058,2.72,d*.976,s===-1?0xe4af39:0xd7be8f)
  f.bar(x,floor+1.31,back,b,2.63,.079,0xead6b0)
  cycle(f,x+.175,floor+1.295,back+.062,.501,0x242629,true)
  f.bar(x,floor+2.501,-d*.485,b,.074,d,0xc8a878)
  for(const z of [-.366,-1.228,-2.183]){
    f.bar(x,floor+2.406,z,b,.13,.121,0x523523)
    f.column(x-.132,floor+2.289,z,.065,.071,.141,ink,9)
    f.column(x-.132,floor+2.209,z,.069,.062,.028,0xffe7a1,9)
  }
  f.bar(x-.61,floor+.514,-1.813,.678,1.026,1.814,0xcda575)
  f.bar(x-.61,floor+1.036,-1.816,.724,.063,1.871,0x35533a)
  f.bar(x-.61,floor+.557,-.895,.546,.756,.029,0x352d27)
  trim(f,x-.61,floor+.557,-.876,.552,.758,.042,0xcc995f)
  for(const z of [-1.31,-1.968,-2.45]){
    f.column(x-.547,floor+1.103,z,.214,.213,.039,ivory,14)
    f.column(x-.547,floor+1.177,z,.158,.166,.128,0xbc773e,14)
    f.ball(x-.547,floor+1.25,z,.164,.046,.167,0xb5622c,12)
  }
  for(let i=0;i<5;i++){
    const u=x-.701,v=floor+.379+i*.349,z=-.609
    f.bar(u,v,z,.478,.025,.341,0xeadcb9)
    for(let j=0;j<2+(i%2);j++){
      const t=u+(j-.5-(i%2)*.5)*.135
      f.ball(t,v+.082,z-.075*Math.cos(j+i),.084,.069,.108,(i+j)%3?0xd29344:0x9f582d,8)
    }
    for(const h of [.007,.121])f.bar(u,v+h,z+.174,.496,.012,.019,ink)
    for(let j=-3;j<=3;j++)f.bar(u+j*.08,v+.065,z+.173,.011,.132,.012,ink)
    f.bar(u+.126,v+.136,z+.19,.131,.085,.016,paper)
  }
  for(const s of S)f.bar(x-.701+s*.246,floor+1.174,-.413,.028,2.316,.027,ink)
  f.bar(x+.022,y+1.369,-.17,.033,2.346,.051,ink)
  f.bar(x-.474,y+.238,-.17,1.02,.061,.062,iron)
  glass(f.w,f,x-.482,y+.204,-.156,1.007,H-r-.228)
  f.bar(x-.124,y+1.138,-.151,.178,.036,.04,iron)
  f.bar(x-.508,y+1.323,-.131,.257,.168,.018,paper)
  shopText(f,x-.508,y+1.323,-.112,.219,.04,'OPENING HOURS','#633226')
  f.bar(x+1.428,t+.584,.134,.168,.491,.217,0xf0e6ce)
  for(const s of S)f.bar(x+1.428+s*.087,t+.584,.138,.013,.521,.233,iron)
  // Seen edge-on from the opposite side, face-on beside the corner
  // statue in the 2023 street photograph. Align with the leading fascia.
  const u=x+1.948,v=t+.109
  f.bar(u,v,.421,.072,.428,.794,paper)
  for(const s of S){
    f.solid(u+s*.038,v-.012,.421,new T.TorusGeometry(.099,.005,4,22).rotateY(pi/2),0x3e5943)
    f.solid(u+s*.038,v-.089,.421-s*.135,new T.TorusGeometry(.026,.005,4,12).rotateY(pi/2),0x3e5943)
    f.bar(u+s*.038,v+.059,.421,.011,.173,.009,0x3e5943)
    shopText(f,u+s*.046,v,.421,.519,.097,'m a s t e r s','#251f1d',null,'bold 1em Georgia',s*pi/2)
    shopText(f,u+s*.046,v+.063,.421+s*.164,.091,.049,'the','#251f1d',null,'1em Georgia',s*pi/2)
  }
}
const creamWhite=0xe7dcbd
function screen(f,a,b,L,n){
  const x=(a+b)*.5,h=4.64,v=5.685,r=.622,t=.458
  for(const [l,j]of [[0,a],[b,L]])f.box((l+j)*.5,5.712,-t*.5,j-l,2.199,t,stone)
  f.box(x,4.775,-t*.5,b-a,.31,t,stone)
  f.box(x,6.541,-t*.5,b-a,.487,t,stone)
  fillArch(f,x,v,b-a,r,t)
  f.box(x,h+.29,-.178,b-a+.034,.111,.535,pale)
  for(let i=0;i<n;i++){
    const u=a+(i+.5)*(b-a)/n
    for(const [z,T,R,B]of [[.435,.133,.098,.116],[.563,.122,.101,.063],[.697,.16,.047,.1],[.811,.083,.088,.055]])
      f.column(u,h+z,-.191,R,B,T,pale,8)
  }
  f.box(x,h+.913,-.196,b-a+.041,.13,.314,pale)
  course(f,L/2,6.801,L-.026,.207)
}
function corner(f){
  // W5 returns just 3.10 m on St John before it meets Café Society.
  // The balustraded attic is open on both faces, above the shared deck.
  screen(f,2.369,5.276,9.08,9)
  const {w}=f
  screen({
    box:(x,y,d,b,h,t,m)=>w.box(342.1+d,y,178-x,t,h,b,m),
    column:(x,y,d,...args)=>w.cyl(342.1+d,y,178-x,...args),
    solid:(x,y,d,g,m)=>w.mesh(g,m,342.1+d,y,178-x,pi/2)
  },.418,2.193,2.671,6)
  bakery(f)
  portal(f,1,0x736557,.238)
  portal(f,2,blue,.581,'suites')
  const y=f.grade(7.98)
  for(let i=-4;i<=4;i++)f.bar(7.98+i*.123,y+.58,.039,.018,.917,.024,iron)
  for(const t of [.222,.953,1.061])f.bar(7.98,y+t,.044,1.06,.038,.046,iron)
  gallery(f,3.827,-.899,3.416,2.239,5,blue,'long',1)
  gallery(f,3.795,1.91,2.841,2.294,4,0x526d8a,'frames',2)
  for(const [v,c]of [[-.664,0x816c59],[2.081,blue],[4.932,0x929497]])windowAt(f,6.273,v,.73,1.357,c,'closed')
  for(const [v,c,d]of [[-1.007,0x96896d,.678],[1.523,iron,.577]]){
    windowAt(f,8.017,v,.931,1.999,deep)
    annaRail(f,8.017,v,1.548,c,d,true)
  }
  gallery(f,8.008,4.011,1.692,1.959,3,blue,'long',2,.768)
  annaPipe(f,8.976,-4.147,10.872,0x655851)
  wire(f,[[1.497,-.79,.164],[3.923,-.951,.21],[5.812,-.776,.128],[8.97,-.62,.199]],.014,iron,14)
}

function shutterShop(f){
  const [x,b,d,h]=paulPrinceCuts[4],y=f.grade(x)
  f.box(x,y+h*.5,-d+.061,b,h,.086,0x615e55)
  f.box(x,y+.019,-d*.5,b,.211,d+.156,stone)
  for(let k=1;k<31;k++){
    const u=y+.061+k*(h-.152)/31
    f.bar(x,u,-d+.122,b-.134,.074,.068,k%5===0?0xb6b5a6:0xbdbdaf,0,.119)
  }
  for(const s of S){
    f.bar(x+s*(b/2-.045),y+h/2,-d+.152,.084,h,.186,0x898983)
    f.bar(x+s*.427,y+.288,-d+.194,.188,.042,.057,iron)
  }
  f.box(x,y+h+.138,.124,b+.123,.321,.419,0xb3ae9e)
  f.bar(x,y+h+.05,.266,b+.094,.072,.199,0x827b68)
}
function middle(f){
  // Between 309 and 314 only the upper balcony, the two iron railings
  // and the green door beside a roller are clear in the oblique view.
  portal(f,3,0x345c48,.384,'suites')
  shutterShop(f)
  portal(f,5,0x544338,.592)
  crown(f,9.08,18.43,9.55,.26)
  for(const [v,m]of [[-.677,0xafa189],[1.949,iron]]){
    windowAt(f,10.592,v,1.035,1.916,0x6c7863)
    annaRail(f,10.592,v,1.838,m,.667,true)
  }
  gallery(f,10.602,4.82,2.039,2.418,3,0x566577,'long',2)
  for(const x of [13.193,16.949]){
    windowAt(f,x,.178,1.155,2.073,0x554c43,'closed')
    windowAt(f,x,4.764,1.282,2.197,0x746552,'wings',true)
  }
  course(f,14.87,3.997,7.103)
  annaPipe(f,18.216,-3.192,12.681,0x9d9283)
}
function suites(f){
  const x=21.223,g=f.grade(x)
  const [u,b,d,h]=paulPrinceCuts[7],y=f.grade(u)
  portal(f,6,0x524741,.356)
  portal(f,7,black,.473,'suites')
  for(const s of S){
    const U=u+s*b*.216
    for(let i=0;i<5;i++)f.bar(U+(i-2)*b*.081,y+.576,.04,.023,.832,.031,paper)
    wire(f,[[u,y+1.173,.055],[U,y+1.151,.046],[U+.179*s,y+1.033,.039],[u+s*b*.479,y+.892,.039]],.021,paper)
    for(const j of S)wire(f,[[U,y+.398,.055],[U+.138*j,y+.741,.055],[U+.124*j,y+.939,.055],[U+.034*j,y+.931,.055],[U+.058*j,y+.831,.055]],.012,paper,9)
  }
  f.bar(u,y+.221,.046,b-.051,.042,.036,paper)
  f.bar(u,y+.635,.036,.041,1.081,.043,paper)
  annaGrate(f,19.32,g+.982,.572,1.146)
  windowAt(f,x,1.147,1.112,2.013,black,'wings')
  annaRail(f,x,1.147,2.469,0xe7e2d3,.775,true)
  for(const s of S)consoleBracket(f,x+.981*s,.988,.735,.193,.536)
  for(let i=0;i<8;i++)plant(f,x+.451+.084*i,1.169+.148*i,.782,.426)
  for(const v of [19.468,24.168]){
    windowAt(f,v,1.909,1.095,1.253,paper)
    windowAt(f,v,5.847,1.187,2.24,black,'wings')
  }
  gallery(f,x,5.384,2.942,2.724,5,0x272b30,'long',3)
  course(f,22.444,9.465,7.411,.131,stone)
  course(f,22.444,10.998,7.897,.181,old)
  // Narrow oval hanging 314 marker at the left hand side of the arch.
  f.bar(22.611,y+2.944,.394,.043,.056,.743,iron)
  f.ball(22.611,y+2.693,.585,.042,.278,.194,iron,10)
  for(const s of S)shopText(f,22.611+s*.043,y+2.621,.584,.194,.105,'314','#ecebdd',null,'italic 1em Georgia',s*pi/2)
  // The climber spills over the white guard in the 2017 survey, and a
  // violet crown projects above the stepped pavement in October 2023.
  for(let i=0;i<19;i++){
    const u=22.856+.178*Math.sin(.704*i)-.446*Math.max(0,(i-10)/8)
    const z=.186+Math.max(0,i-6)*.063,v=y+.296*i
    plant(f,u,v,z,i>8?.873:.529)
    if(i>8)for(let j=0;j<4;j++)
      f.ball(u+.244*Math.cos(i*3+j),v+.154*Math.sin(j*2),z+.222+.115*Math.sin(i),.073,.091,.064,
        j===0?0xaaa9d7:0x716fa2,6)
  }
  wire(f,[[22.718,y+.157,.174],[22.564,y+1.63,.156],[23.084,y+3.1,.189],[22.73,y+4.615,.194]],.029,0x544a2d,17)
}
function camera(f,x,y,s){
  f.bar(x,y,.173,.088,.199,.218,ivory)
  f.bar(x+s*.066,y-.034,.312,.16,.107,.237,paper,-.306*s,-.451)
  f.ball(x+s*.086,y-.084,.429,.062,.052,.034,iron,8)
}
function emblem(f,x,v,b,r){
  // A small oval, with its own UVs, on the diagonal iron fan, recessed
  // in the actual depth of the door. Do not project the flag onto glass.
  const o=-.207,c=0x5f5745
  for(let j=-6;j<=6;j++)for(const s of S){
    const k=.132*j,m=Math.sqrt(2-k*k)
    const left=(-s*k-m)/2,right=(-s*k+m)/2
    let a=left,t=right
    if(s===1)a=Math.max(a,-k)
    else t=Math.min(t,k)
    if(t-a<.014)continue
    const A=x+a*b*.49,B=x+t*b*.49,V=v+(s*a+k)*r*.983,W=v+(s*t+k)*r*.983
    f.bar((A+B)/2,(V+W)/2,o,Math.hypot(B-A,W-V),.015,.019,c,Math.atan2(W-V,B-A))
  }
  const g=new T.CircleGeometry(1,32)
  const uv=g.attributes.uv
  for(let j=0;j<uv.count;j++){
    const a=uv.getX(j)-.5,t=.5-uv.getY(j)
    uv.setXY(j,(698.5+28*a+2*t)/818,1-(834.8+45*t+9*a)/1096)
  }
  f.ball(x,v+r*.498,o+.024,.196,.285,.039,0x97836b,15)
  f.solid(x,v+r*.498,o+.065,g.scale(.185,.271,1),'pn-prince')
}
function princeDoor(f){
  const [x,b,,h]=paulPrinceCuts[9],y=f.grade(x),r=.792
  portal(f,9,0x555e4b,r,'prince')
  emblem(f,x,y+h-r,b,r)
  shopText(f,x-b/2-.135,y+1.467,.204,.193,.146,'316','#433e36',null,'bold 1em Georgia')
  f.bar(x+b/2+.09,y+1.435,.214,.104,.439,.101,iron)
  for(let i=0;i<4;i++)f.ball(x+b/2+.09,y+1.302+i*.069,.267,.017,.019,.011,gilt,6)
  pot(f,x-1.202)
  pot(f,x+1.154)
  camera(f,35.93,3.712,-1)
  f.ball(32.281,y+3.91,.198,.056,.064,.067,wine,7)
  wire(f,[[31.776,2.734,.128],[32.553,2.729,.131],[32.987,2.739,.064],
    [33.278,2.985,.073],[34.07,3.3,.083],[35.1,2.834,.088],[35.899,2.907,.164]],.016,0x645646,24)
}
function palace(f){
  portal(f,8,0x6e7063)
  princeDoor(f)
  const x=31.409
  windowAt(f,27.767,1.329,1.171,1.622,sage,'folded')
  windowAt(f,x,1.039,1.169,2.137,sage)
  // The compact curved Juliet above the narrow grille has a shallow
  // depth, even though it is directly below the much wider box above it.
  for(const v of [1.064,1.153,1.981]){
    const pts=[]
    for(let i=0;i<=12;i++)pts.push([x+.703*Math.cos(i*pi/12),v,.111+.467*Math.sin(i*pi/12)])
    wire(f,pts,.021,iron,18)
  }
  for(let j=0;j<13;j++){
    const q=pi*j/12
    f.bar(x+.701*Math.cos(q),1.506,.114+.465*Math.sin(q),.026,.947,.022,iron)
  }
  f.column(x,.964,.024,.672,.612,.152,stone,16)
  annaGrate(f,x+.126,-1.037,.781,1.648)
  for(let j=0;j<7;j++)plant(f,x+.26+.094*Math.sin(j),-.967+j*.218,.187,.496)
  const top=9.122,down=4.648
  for(const [v,b,h,s]of [[down+.096,1.157,2.416,3.325],[top+.084,1.202,2.531,3.487]]){
    for(const side of S){
      const u=x+side*s
      windowAt(f,u,v,b,h,v>7?sage:0xc1c0ad)
      blooms(f,u,v+.034,b*.861)
    }
  }
  gallery(f,x,down,4.272,2.628,5,0x666961,'stiles',4,1.116,[
    lights[1],prince([408,474,444,478,447,509,409,504]),
    prince([474,486,508,493,514,527,476,523]),
    prince([536,505,565,506,572,536,538,533]),lights[3]])
  gallery(f,x,top,4.734,2.659,6,sage,'equal',4,1.087,palacePanes)
  surface(f,prince([315,224,602,304,610,341,313,259]),x,top+.094,1.092,4.573,.579)
  // Two poles present in the 2022 survey. Flags were flying in 2017.
  for(const s of S){
    const u=x+s*2.122
    wire(f,[[u,down+.194,.963],[u+s*.212,down+1.246,2.074],[u+s*.38,down+2.151,3.028]],.029,0x686257,5)
    f.ball(u+s*.38,down+2.151,3.028,.054,.054,.054,0xb2a285,7)
  }
  wire(f,[[26.447,4.251,.12],[27.296,4.239,.092],[29.235,4.279,.221],[31.401,4.385,1.135],[33.57,4.457,1.113],[34.243,4.37,.157],[36.08,4.301,.115]],.017,0x544539,20)
  f.bar(35.811,3.269,.121,.211,.353,.128,ivory)
  course(f,31.232,14.486,9.563,.109,stone)
}

function sanPawl(f){
  const x=40.895,y=f.grade(x),low=y+4.436
  portal(f,10,0x702728)
  portal(f,11,wine,.802,'yellow')
  portal(f,12,wine,.61,'yellow')
  // In the later photographs only the dressed surrounds are ochre.
  const v=f.grade(37.285)
  for(const s of S)f.bar(37.285+s*.634,v+1.225,.218,.169,2.501,.064,honey)
  f.bar(37.285,v+2.467,.172,1.446,.171,.181,honey)
  plate(f,36.573,v+1.693,'317')
  plate(f,x-.907,y+1.716,'318')
  windowAt(f,38.645,v+.768,.747,1.572,0x672c2c,'closed')
  f.bar(38.645,v+.641,.178,1.108,.168,.394,honey)
  for(const s of S)f.bar(38.645+s*.473,v+1.552,.122,.154,1.868,.239,honey)
  f.bar(38.645,v+2.476,.134,1.096,.199,.274,honey)
  for(const u of [39.692,41.881])pot(f,u,true)
  // A fan grille on the 2017 plate survives the repaint. The photo is
  // clipped at the intrados and the radiating bars remain separate relief.
  surface(f,pawl([522,790,647,801,649,874,511,866]),x,y+3.037,-.229,1.422,.778,null,.778)
  windowAt(f,37.407,1.89,.764,1.988,0x5f2d2c,'closed')
  annaRail(f,37.396,1.859,1.79,0xbaac91,.57,true)
  for(let i=-3;i<=3;i++){
    const u=37.396+i*.248
    wire(f,[[u-.121,2.303,.594],[u-.087,2.562,.594],[u,2.682,.594],[u+.087,2.562,.594],[u+.121,2.303,.594]],.011,ivory,8)
  }
  for(const u of [36.36,43.813]){
    f.box(u,7.859,.042,.617,10.635,.12,pale)
    for(const t of [3.579,7.775,12.955])course(f,u,t,.692,.23)
    camera(f,u,3.344,u<40?1:-1)
  }
  const upper=8.837
  for(const [u,v]of [[38.618,8.894],[43.027,8.888]]){
    windowAt(f,u,4.84,1.076,2.453,0x954342,'folded',true)
    windowAt(f,u,v,1.127,2.469,red,'',true)
    pediment(f,u,v+2.897,1.775,.717,true,.226)
    // The stone tympanum only. The timber frame below is now red.
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute([-.551,0,0,.551,0,0,0,.447,0],3))
    g.setAttribute('uv',new T.Float32BufferAttribute([299/818,1-49/1096,379/818,1-68/1096,345/818,1-34/1096],2))
    g.computeVertexNormals()
    f.solid(u,v+2.949,.14,g,'pn-pawl')
  }
  course(f,40.104,7.784,7.831,.222)
  course(f,40.104,8.671,7.823,.155,stone)
  gallery(f,x,low,2.008,2.401,3,0x87262c,'open',0,.833)
  for(const [t,b,d]of [[.075,2.095,.949],[.195,1.983,.788],[.328,1.771,.582]])
    f.bar(x,low-t,d*.461,b,.159,d,honey)
  gallery(f,x,upper,2.701,2.553,4,red,'frames',3,1.014,pawlPanes)
  pediment(f,x,11.784,2.079,.803,false,.187)
  crown(f,36.034,44.102,13.618,.294)
  wire(f,[[36.048,3.613,.132],[38.653,3.557,.182],[39.995,3.616,.113]],.014,0x635749,11)
}
function lastHouse(f){
  // Its first gallery occupies the edge of the October 2022 study.
  // The end bay and door spacing up to the next roof break are fitted.
  portal(f,13,0x604337,.309)
  portal(f,14,0x544335,.516)
  portal(f,15,0x5d5449,.244)
  gallery(f,45.762,4.163,2.459,2.434,4,0x703334,'long',3)
  windowAt(f,45.768,8.431,1.173,2.237,0xaaa084,'',true)
  blooms(f,45.822,8.439,.752)
  for(const x of [48.126,49.964]){
    windowAt(f,x,4.334,.962,2.012,0x6c5e4b,x>49?'closed':'')
    windowAt(f,x,8.429,1.055,2.207,0xafa28b)
  }
  annaRail(f,49.068,4.273,3.218,iron,.643,true)
  course(f,47.592,12.401,6.86,.201,old)
  annaPipe(f,44.229,.143,11.958,0x6b6050)
  f.bar(44.412,3.794,.079,.257,.341,.152,0x978e7a)
  wire(f,[[44.251,4.644,.136],[44.517,3.581,.14],[45.923,3.821,1.078],[47.144,3.816,.156],[50.982,3.979,.127]],.015,0x605549,16)
}
export function paulPrince(w,face,top){
  const f=annaFrame(w,face)
  corner(f)
  middle(f)
  suites(f)
  palace(f)
  sanPawl(f)
  lastHouse(f)
  f.finish()
  return true
}
