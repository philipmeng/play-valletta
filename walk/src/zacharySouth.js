import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {glass,surface} from './storefront.js'
import {trim,shopText,shopBlade,shutters,gallerySlab,ironRail,timberGallery} from './melitaShops.js'

// Looking towards St John's, this is the wall on the right. Its ring is
// walked in the opposite direction. The short elevations on the square
// run from the edge of the shops towards St Catherine's.
const A=547689943,B=A+1,C=A+2,D=A+3,E=A+8,F=A+9
const roofs={[A]:15.52,[B]:15.58,[C]:18.23,[D]:18.18,[E]:17.42,[F]:16.05}
export const zacharySouthRoof=id=>roofs[id]
const rows={
  [A]:[[1.534,2.297,2.44,3.27,'orsay'],[4.29,1.915,1.774,3.107,'play'],[7.383,3.144,2.46,3.047,'dry']],
  [B]:[[1.456,2.12,1.548,3.157,'rack'],[3.635,1.236,.82,3.018,'fold'],[5.082,.717,.62,2.986,'bars']],
  [C]:[[1.674,2.27,2.286,3.208,'black'],[4.696,2.14,2.342,3.193,'watch']],
  [D]:[[1.772,2.276,2.246,3.243,'window'],[4.224,1.277,.899,3.135,'doors'],
    [6.763,2.614,2.288,3.13,'cloth'],[9.869,2.527,2.128,3.118,'case'],
    [12.19,1.09,.875,2.883,'panel'],[14.327,2.14,2.396,3.077,'shoes']]
}
export function zacharySouthCuts(id,e){
  if(rows[id]&&e===(id===D?5:3))return rows[id].map(a=>a.slice(0,4))
}

const pale='light',stone='stone',S=[-1,1],pi=Math.PI
const charcoal=0x1d1f1e,jet=0x131414,soot=0x282521,bronze=0x593d34,
  iron=0x302d29,gold=0xbd9353,putty=0x9d9381,chalk=0xe2ddce,canvas=0xf1e9d7,
  pine=0x1f3c2d,blueGrey=0x677570,slate=0x485256,mahogany=0x632f1d,walnut=0x8a5836,
  powder=0x748388,clay=0xc2a575,azure=0x20386e,wheat=0xf3d769,cream=0xeadaba
const glassPat=['msh-tiffany',1267,1900,[693,654,728,651,730,715,690,718]]
function crown(f,x,y,b,scale=1){
  for(const [h,r,q,d,c] of [[.068,.138,.12,.168,stone],[.165,.066,.237,.211,pale],
    [.254,.123,.378,.344,stone],[.34,.048,.436,.39,pale]])
    f.box(x,y+h*scale,d*.43*scale,b+q*scale,r*scale,d*scale,c)
}
function hole(f,x,y,b,h,col,kind=0,hood=false){
  f.bar(x,y+h/2,.013,b,h,.093,charcoal)
  if(kind!==1){
    surface(f,glassPat,x,y,.064,b,h)
    glass(f.w,f,x,y,.081,b,h)
    trim(f,x,y+h/2,.104,b-.067,h-.051,.082,col)
    f.bar(x,y+h/2,.115,.053,h,.072,col)
    for(const t of [.31,.65])f.bar(x,y+h*t,.122,b,.051,.036,col)
  }
  if(kind===1||kind===2)shutters(f,x,y+.005,.153,b,h-.01,col,kind===2)
  for(const s of S)f.box(x+s*(b*.5+.067),y+h*.5,.038,.134,h+.162,.126,pale)
  f.box(x,y-.064,.068,b+.388,.127,.186,stone)
  f.box(x,y-.149,.054,b+.275,.056,.148,pale)
  if(hood)crown(f,x,y+h,b+.187,.837)
  else f.box(x,y+h+.081,.051,b+.306,.161,.172,pale)
}
function lantern(f,x,y){
  f.bar(x,y+.176,.094,.125,.524,.18,iron)
  f.bar(x,y+.31,.456,.061,.057,.827,iron)
  annaWire(f,[[x,y+.005,.12],[x,y+.141,.336],[x,y+.217,.326],[x,y+.238,.266],[x,y+.273,.468],[x,y+.304,.651]],.021,iron)
  f.column(x,y+.253,.761,.055,.083,.208,iron)
  f.column(x,y+.103,.761,.112,.299,.124,iron,14)
  f.column(x,y+.035,.761,.31,.308,.046,iron,14)
  f.ball(x,y-.063,.761,.154,.2,.154,0xf4e5ca,11)
  f.ball(x,y-.274,.761,.032,.043,.032,iron)
}
function portico(f,id,roof){
  // At the museum end the shutters and raised stone sills sit directly on
  // the wall. The opposed long open balcony belongs across the lane.
  const h=id===D?4.036:4.166,blue=id===B?0x4d5555:blueGrey,a=id===A,b=id===B
  const axes=a?[1.474,4.361,7.566]:b?[1.398,4.192]:id===C?[1.656,4.699]:[1.866,4.326,6.77,9.803,12.238,14.352]
  const v=f.grade(f.L*.5)
  const n=(a||b)?2:3
  for(let i=0;i<n;i++){
    const y=v+h+(i===0?0:i===1?3.965:7.643)
    for(const [j,x] of axes.entries()){
      if(id===D&&i===1&&j===2){
        timberGallery(f,x,y,2.964,5,0x86745a,2);continue
      }
      const rail=id===D&&i===0&&(j===1||j===4)
      const w=id===D&&j===4?1.017:a?1.21:1.248
      const opened=(i===0&&a&&j!==1)||(id===D&&j===3&&i===1)
      hole(f,x,y+(rail?0:.14),w,rail?2.38:i===2?1.863:2.165,
        i===0?blue:id===D&&j<2?pine:powder,opened?2:(j+i+1)%4===0?0:1,i===0&&!a)
      if(rail){
        gallerySlab(f,x,y,1.965,.796,2)
        ironRail(f,x,y,1.95,.81,true)
      }
    }
  }
  if(id===C||id===D){
    const x=id===C?.23:f.L-.236
    for(let j=0;j<31;j++)f.box(x,v+.204+j*.414,.055,j%2?.418:.603,.387,.163,j%4===0?stone:pale)
    for(const y of [v+3.728,v+7.743,v+11.386])f.box(f.L/2,y,.055,f.L,.115,.178,pale)
  }
  // The vertical services and little drooping cable follow the wall,
  // without a wire across the neighbouring street.
  if(!b){
    const x=id===A?2.912:id===C?6.157:5.149
    f.column(x,(v+roof)*.5,.111,.039,.039,roof-v,putty,7)
    for(let y=v+.345;y<roof;y+=1.69)f.column(x,y,.109,.055,.055,.053,iron,7)
    annaWire(f,[[.036,v+3.827,.217],[x*.53,v+3.54,.222],[x,v+3.646,.223],[f.L-.063,v+3.732,.216]],.014,iron,12)
  }
  if(b||id===D)lantern(f,b?.315:8.293,v+3.932)
  if(a||b)f.box(f.L/2,roof-.191,.016,f.L,.355,.144,stone)
  else crown(f,f.L*.5,roof-.34,f.L-.46)
}
function arch(f,x,y,w,d,h,r,m){
  const q=new T.Shape(),b=w/2
  q.moveTo(-b,-r);q.absellipse(0,-r,b,r,pi,0,true);q.lineTo(b,h);q.lineTo(-b,h);q.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(q,{depth:d+.033,bevelEnabled:false,curveSegments:14}),m)
}
function mannequin(f,x,y,z,c){
  const shell=0xc7bca7
  f.ball(x,y+1.52,z,.104,.154,.123,shell,9)
  f.column(x,y+1.171,z,.194,.116,.424,c,10)
  f.column(x,y+.813,z,.131,.227,.343,c,10)
  for(const s of S){
    f.bar(x+s*.094,y+.368,z,.085,.686,.093,shell,.065*s)
    f.bar(x+s*.195,y+1.102,z,.067,.488,.076,c,.112*s)
    f.ball(x+s*.199,y+.855,z,.034,.063,.037,shell)
  }
}
function watches(f,x,y,d,b){
  f.bar(x,y+.428,d,b,.847,.518,walnut)
  for(let j=0;j<15;j++)f.bar(x+(j/14-.5)*(b-.045),y+.427,d+.266,.021,.811,.044,0x5c3c28)
  f.bar(x,y+.837,d,b+.042,.102,.586,soot)
  f.bar(x,y+1.489,d-.236,b,1.218,.058,charcoal)
  f.bar(x,y+2.07,d,b+.044,.122,.583,clay)
  f.bar(x,y+1.984,d,b,.03,.37,0xffe2a5)
  for(const s of S)f.bar(x+s*b*.492,y+1.458,d+.251,.031,1.104,.031,brassFrame)
  for(let j=0;j<4;j++){
    const u=x+b*(j/4-.375),v=y+1.04+(j===1||j===2?.103:0)
    f.bar(u,(y+.87+v)*.5,d,b*.223,v-y-.87,.238,j===1?clay:cream)
    f.bar(u,v+.128,d,.04,.266,.03,iron)
    f.ball(u,v+.151,d+.031,.059,.059,.017,gold,10)
    f.ball(u,v+.151,d+.047,.048,.048,.011,j%2?slate:chalk,10)
    f.bar(u,v+.159,d+.062,.004,.056,.006,charcoal,.858)
  }
  glass(f.w,f,x,y+.887,d+.27,b-.046,1.118)
}
const brassFrame=0x796546
function shelves(f,x,y,z,b,k){
  const sign=k==='play'
  f.bar(x,y+1.289,z,b,2.57,.11,sign?azure:0x544337)
  for(let i=0;i<4;i++){
    const h=y+.31+i*.561
    f.bar(x,h,z+.106,b,.062,.294,sign?wheat:cream)
    for(let j=0;j<4;j++){
      const u=x+b*(j/4-.375)
      if(k==='shoes'){
        const mat=[charcoal,walnut,clay,slate][(i+j)%4]
        f.ball(u,h+.091,z+.126,.165,.052,.068,mat,8)
        f.ball(u+.047,h+.158,z+.125,.086,.073,.046,mat,8)
      }else{
        const mat=[0x215375,0xca7229,0xe3cf6d,0x8e3628,0x76977d][(j+2*i)%5]
        f.bar(u,h+.215,z+.146,b*.21,.319,.071,mat)
        f.bar(u,h+.254,z+.188,b*.187,.052,.019,cream)
      }
    }
  }
}
function shop(f,[x,b,d,h,k]){
  const y=f.grade(x),dark=k==='dry',slim=['bars','fold','panel','doors','rack'].includes(k)
  const col=dark||k==='black'?jet:k==='panel'?pine:k==='doors'?mahogany:k==='play'?azure:k==='orsay'?soot:charcoal
  f.box(x,y+.028,-d*.5,b,.09,d+.175,'paving')
  f.bar(x,y+h/2,-d+.037,b,h,.067,slim?iron:dark?0x2c251d:0xc1a47c)
  f.bar(x,y+h-.064,-d*.481,b,.117,d*.95,slim?putty:chalk)
  if(slim){
    const g=k==='doors'||k==='panel',p=k==='rack'||k==='fold'
    f.bar(x,y+1.51,-d+.112,b,2.918,.068,p?pine:g?col:soot)
    trim(f,x,y+1.444,-d+.162,b-.131,2.69,.081,p?pine:g?col:soot)
    if(g){
      for(const s of S)for(const v of [.433,1.469,2.274]){
        const u=x+s*b*.205
        trim(f,u,y+v,-d+.176,b*.332,v===1.469?1.097:.471,.044,col)
        f.bar(u,y+v,-d+.183,b*.257,v===1.469?1.013:.388,.055,col)
      }
      for(const s of S)f.ball(x+s*.088,y+1.06,-d+.23,.034,.041,.039,gold)
    }else if(k==='rack'){
      for(let i=0;i<23;i++){
        const q=y+.171+i*.108
        f.bar(x,q,-d+.323,b-.074,.092,.516,i%4===0?0x137266:0x2a8a75,-.002,-.035)
        f.bar(x,q+.042,-d+.572,b-.081,.02,.031,0x6ca894)
      }
      for(const s of S)f.bar(x+s*(b*.5-.12),y+1.426,-d+.611,.046,2.67,.055,pine)
    }else{
      for(let i=0;i<5;i++)f.bar(x+(i/4-.5)*(b-.131),y+1.535,-d+.232,.029,2.696,.038,pine)
      for(let i=0;i<6;i++)f.bar(x,y+.24+i*.501,-d+.233,b,.032,.033,pine)
      if(k==='fold'){
        f.bar(x+.51,y+1.468,.184,.26,2.819,.346,pine)
        for(const v of [.411,1.38,2.395])f.bar(x+.51,y+v,.36,.263,.041,.017,iron)
      }
    }
    for(const s of S)f.box(x+s*(b/2+.065),y+h/2,.06,.133,h,.136,pale)
    return
  }
  const bijoux=k==='watch'||k==='case'
  for(const s of S){
    const u=x+s*b*.478
    f.bar(u,y+h/2,-.064,.107,h,.189,col)
    f.bar(x+s*b*.457,y+h*.482,-d*.462,.049,h*.94,d*.771,col)
    if(dark||k==='cloth'||k==='orsay'||k==='window')
      mannequin(f,x+s*b*.29,y+.111,-d*.629,s<0?0x876551:0x31434c)
    else if(bijoux)watches(f,x+s*b*.262,y,-d+.673,b*.423)
    else if(k==='shoes'||k==='play')shelves(f,x+s*b*.234,y,-d+.196,b*.45,k)
    if(!dark)f.bar(x+s*b*.369,y+h-.169,-.521,.184,.064,.14,0xffe2aa)
  }
  if(dark||k==='cloth'||k==='orsay'||k==='window'){
    for(let j=0;j<13;j++){
      const u=x+(j/12-.5)*b*.773,c=[ivory,blueGrey,mahogany,jet,slate][Math.floor(j/2)%5]
      f.bar(u,y+1.184,-d+.316,.149,.9,.356,c,.045)
      f.bar(u,y+1.683,-d+.284,.026,.185,.022,iron)
    }
    f.bar(x,y+1.759,-d+.279,b-.13,.052,.043,gold)
  }
  f.bar(x,y+.11,-.029,b,.084,.181,col)
  f.bar(x,y+h-.09,-.018,b,.181,.161,col)
  if(k==='orsay'||k==='play')arch(f,x,y+h,b,d,.026,.521,k==='play'?pine:stone)
  if(k==='black')arch(f,x,y+h,b,d,.075,.341,jet)
  glass(f.w,f,x,y+.134,-.073,b-.111,h-.223)
  if(dark){
    f.bar(x,y+3.197,.122,b+.251,.588,.337,jet)
    f.bar(x,y+3.51,.224,b+.391,.061,.541,iron)
    for(const s of S)f.bar(x+s*(b*.5+.064),y+1.46,.045,.137,2.92,.26,jet)
    shopText(f,x,y+3.16,.296,b*.886,.462,'SuperdryStore.','#d9341c',null,'bold 1em Arial')
    f.bar(x+b*.316,y+1.512,-.034,b*.292,2.734,.05,0x182826)
    shopText(f,x+b*.316,y+2.046,.004,b*.239,.202,'SUPERDRY®','#efa243')
  }else if(k==='orsay'){
    shopText(f,x,y+3.598,.054,b*.715,.524,'orsay','#3a3631',null,'1em Georgia')
    shopText(f,x-.011,y+3.616,.076,b*.715,.524,'orsay','#f2ede5',null,'1em Georgia')
  }else if(k==='play'){
    f.bar(x,y+3.191,.044,b,.238,.164,pine)
    f.bar(x,y+.968,-1.11,b*.88,.738,.386,azure)
    shopText(f,x,y+1.054,-.902,.938,.33,'PLAY','#f2e181')
  }else if(k==='watch'){
    f.bar(x,y+3.337,.068,b+.135,.357,.16,iron)
    shopText(f,x,y+3.337,.157,b*.806,.178,'EDWARDS  LOWELL','#decba0',null,'1em Georgia')
  }
}
const ivory=0xeadfcb
// Warped sections around a sloping hoist. The Swiss cross follows the
// same folds on both faces. At the lottery a narrow yellow hanging banner
// is tied back to its wall, just outside the arched head.
function flags(f,x,y,swiss){
  if(!swiss){
    f.bar(x,y+.91,.332,.032,.697,.042,iron,0,1.36)
    f.bar(x,y+.151,.436,.052,1.989,.556,wheat,0,.158)
    for(const s of S){
      f.ball(x+s*.027,y+.786,.542,.012,.167,.152,0xc25771)
      f.ball(x+s*.027,y-.585,.308,.012,.177,.183,0x4474a6)
      const u=x+s*.039
      for(const [i,letter]of [...'PLAY'].entries())
        shopText(f,u,y+.406-i*.242,.455-i*.036,.202,.289,letter,'#293573',null,'bold 1em Arial',s*pi/2)
    }
    return
  }
  const pole=[x-.068,y+1.898,2.174]
  annaWire(f,[[x,y,.036],pole],.035,0xe4e3dc,4)
  f.bar(x,y,.069,.172,.341,.142,iron)
  f.ball(...pole,.069,.069,.069,putty)
  // Sew the arms into the hoist's grid. Duplicate decals would clip
  // into the fabric at the hollows of its folds.
  const U=[0,.084,.175,.255,.327,.394,.449,.51,.558,.606,.673,.745,.825,.904,1]
  const V=[0,.082,.174,.277,.394,.506,.606,.72,.826,.915,1]
  const geo=new T.PlaneGeometry(1,1,U.length-1,V.length-1),a=geo.attributes.position
  const sets=[[],[]]
  for(let i=0;i<a.count;i++){
    const j=i%U.length,k=(i-j)/U.length,u=U[j],v=V[k]
    a.setXYZ(i,x+.062*Math.sin(10*u+3*v)+.081*v,y+.815+.965*u-1.286*v-.074*Math.sin(pi*u),
      .939+1.11*u+.243*v+.051*Math.sin(5*u+v))
    if(j<U.length-1&&k<V.length-1){
      const white=j>=2&&j<12&&k>=4&&k<6||j>=5&&j<9&&k>=2&&k<8
      const l=i+U.length
      sets[Number(white)].push(i,l,i+1,l,l+1,i+1)
    }
  }
  geo.computeVertexNormals()
  for(const [i,tri] of sets.entries()){
    geo.setIndex(tri)
    f.solid(0,0,0,geo,i?canvas:0xb11e21)
  }
}

function blinds(f,id){
  const y=f.grade(2)
  if(id===A)flags(f,5.152,y+3.288,false)
  if(id===B){
    f.bar(3.987,y+3.169,.163,2.969,.183,.353,iron)
    f.bar(3.987,y+3.06,.309,2.903,.091,.326,pine,0,.31)
    f.bar(3.987,y+2.944,.454,2.903,.209,.037,pine)
    for(let j=0;j<20;j++)f.ball(2.608+j*.145,y+2.848,.454,.074,.066,.019,pine,6)
  }
  if(id===C){
    flags(f,4.925,y+3.037,true)
    shopBlade(f,2.824,y+3.503,1.158,.296,charcoal,'BIRKENSTOCK','#fffcef')
    const u=1.674,h=y+2.435,r=.663
    for(let j=0;j<7;j++){
      const t=(j+.5)*pi/14
      f.bar(u,h+r*Math.cos(t),r*Math.sin(t),2.418,.043,.168,jet,0,t)
      f.bar(u,h+(r+.022)*Math.cos(t+pi/28),(r+.022)*Math.sin(t+pi/28),2.44,.026,.024,iron,0,t+pi/28)
    }
    for(const s of S){
      const q=new T.Shape()
      q.moveTo(0,0);q.lineTo(0,r);q.absarc(0,0,r,pi/2,0,true);q.closePath()
      f.solid(u+s*1.195,h,0,new T.ExtrudeGeometry(q,{depth:.028,bevelEnabled:false}).rotateY(-pi/2),jet)
    }
  }
}

function solidGround(w,x1,x2,z1,z2,y,m){
  w.box((x1+x2)/2,(y+2.23)/2,(z1+z2)/2,x2-x1,y-2.23,z2-z1,m)
}
function barrier(w,x1,x2,z1,z2,zone){
  w.block((x1+x2)/2,(z1+z2)/2,x2-x1,z2-z1)
  const q=w.colliders.at(-1)
  q.zacharySouth=true;q.museumZone=zone
}
// One separate run per flight. Their blockers can be removed when the
// walking height gains a second surface for the raised museum entrance.
function flight(w,x,z1,z2,run,count,low,high){
  for(let i=0;i<count;i++){
    const y=low+(high-low)*(i+1)/count,X=x+run*i/count,step=run/count
    solidGround(w,X,X+step,z1,z2,y-.053,stone)
    w.box(X+step*.5-.014,y-.027,(z1+z2)/2,step+.022,.054,z2-z1,pale)
  }
}
function screen(w,x1,x2,z,y1,y2,h,thick=.085){
  const len=Math.hypot(x2-x1,y2-y1),slope=Math.atan2(y2-y1,x2-x1)
  const mesh=new T.Shape()
  mesh.moveTo(x1,y1-.144);mesh.lineTo(x2,y2-.144);mesh.lineTo(x2,y2+h)
  mesh.lineTo(x1,y1+h);mesh.closePath()
  w.mesh(new T.ExtrudeGeometry(mesh,{depth:thick,bevelEnabled:false}),bronze,0,0,z-thick/2)
  w.box((x1+x2)*.5,(y1+y2)*.5+h,z,len+.041,.048,thick+.042,iron,0,slope)
  const n=Math.ceil(len/.438)
  for(let j=0;j<=n;j++){
    const a=j/n
    w.box(x1+a*(x2-x1),y1+a*(y2-y1)+h*.46,z,.036,h+.084,thick+.018,0x473229)
  }
}
function lift(w,f){
  // The towers are two different widths and heights. Keep the stairs
  // and duct silhouettes visible through the thin bronze lattice.
  const z=2.94
  f.bar(z,9.11,.073,4.587,6.786,.13,0x282625)
  for(const sign of S)f.bar(z+sign*.664,9.135,.194,.11,7.002,.343,0x262523)
  f.bar(z,9.235,.205,1.31,6.932,.18,0x344043)
  for(let j=0;j<=6;j++)f.bar(z,5.918+j*1.05,.313,1.339,.039,.048,jet)
  glass(w,f,z,5.727,.335,1.314,6.781)
  for(const [u,b,bottom,top] of [[1.463,1.843,5.401,14.244],[4.396,1.434,5.806,13.418]]){
    const h=top-bottom,y=(top+bottom)/2
    f.bar(u,y,.316,b,h,.592,0x503d38)
    f.bar(u,y,.663,b,h,.087,0x65514a)
    for(const s of S)f.bar(u+s*(b*.5-.029),y,.372,.072,h,.75,0x483734)
    for(let j=0;j<7;j++)f.bar(u+(j/6-.5)*b,y,.709,.021,h,.026,0x493837)
    const n=Math.round(h/.483)
    for(let j=0;j<n;j++){
      f.bar(u,bottom+h*j/n,.706,b,.036,.046,0x453634)
      if(j%3===0)f.bar(u-.075,bottom+h*(j+.45)/n,.708,b*.56,.063,.018,0x69554f)
      for(let k=1;k<6;k++)f.bar(u,bottom+h*(j+k/6)/n,.714,b,.01,.015,0x54413a)
    }
    f.bar(u,top,.375,b+.065,.081,.782,bronze)
  }
  // Concrete lift enclosure has a narrow dark joint between two cheeks.
  solidGround(w,189.167,190.91,64.193,67.984,7.991,0xc6c1b5)
  for(let j=0;j<2;j++)w.box(189.177,5.117,65.143+j*1.897,.061,5.782,1.871,0xd2cfc6)
  w.box(189.177,5.123,66.092,.068,5.752,.018,0x49443a)
  const left=6.328
  for(let j=0;j<16;j++)f.box(left,3.005+j*.796,.057,.312,.787,.176,j%3===1?pale:stone)
  barrier(w,189.126,190.918,64.116,68.17,'lift')
}
function stair(w,f){
  const x=1.417,y=5.775,b=1.114,h=2.498
  f.bar(x,y+h/2,.048,b,h,.093,jet)
  f.bar(x-.29,y+h/2,.108,.401,h,.05,0x2a2923)
  for(const s of S){
    f.box(x+s*(b/2+.134),y+h/2,.184,.265,h+.304,.407,pale)
    f.box(x+s*(b/2+.236),y+h/2,.217,.085,h+.359,.482,stone)
    f.bar(x+s*(b/2-.021),y+h/2,.155,.069,h,.258,powder)
    f.box(x+s*(b/2+.044),y+h/2,.227,.064,h+.064,.384,pale)
  }
  f.box(x,y+h+.119,.194,b+.465,.239,.425,stone)
  crown(f,x,y+h+.264,b+.704)
  f.box(x,y-.035,.312,b+.057,.069,.914,'paving')
  f.bar(2.617,y+1.694,.064,.579,.461,.112,canvas)
  f.bar(2.617,y+1.567,.131,.579,.062,.024,0xb03228)
  shopText(f,2.617,y+1.776,.127,.33,.115,'MUŻA','#593830')
  for(const v of [1.632,1.669])f.bar(2.617,y+v,.128,.365,.012,.021,slate)
  hole(f,x,9.773,.994,1.944,slate,0,true)
  f.column(.135,10.485,.129,.029,.027,11.489,0x867861)
  for(const q of [.227,.424,2.749])f.box(q,12.534,.05,.105,.106,.161,stone)
  // The exposed runs and the two brown perforated stair screens lie
  // wholly on the forecourt, well back from St Zachary Street.
  flight(w,183.8,69.629,73.6,1.681,6,2.991,3.998)
  solidGround(w,185.481,186.237,69.412,73.6,3.998,stone)
  flight(w,186.237,69.629,73.6,1.201,4,3.998,4.701)
  solidGround(w,185.507,187.456,69.325,69.636,4.015,stone)
  solidGround(w,185.471,187.558,72.385,73.6,4.754,stone)
  screen(w,185.587,187.565,72.413,3.942,4.704,.941)
  solidGround(w,187.438,187.569,69.425,73.6,4.701,pale)
  flight(w,187.569,69.621,72.346,1.762,6,4.701,y)
  solidGround(w,189.331,191.02,69.462,72.379,y,pale)
  solidGround(w,187.564,189.595,72.345,73.624,y,stone)
  for(const z of [69.55,72.39]){
    screen(w,187.414,189.329,z,4.635,y,.905)
    screen(w,189.329,z<70?190.961:189.643,z,y,y,.905)
  }
  screen(w,185.409,187.416,69.56,3.903,4.682,.99)
  const q=new T.Shape()
  q.moveTo(183.825,2.56);q.lineTo(187.5,2.56);q.lineTo(187.5,4.735)
  q.lineTo(185.453,4.735);q.lineTo(183.825,3.849);q.closePath()
  w.mesh(new T.ExtrudeGeometry(q,{depth:.31,bevelEnabled:false}),pale,0,0,69.296)
  solidGround(w,187.455,190.976,69.309,69.627,4.695,stone)
  barrier(w,183.8,191.02,69.264,73.6,'entrance')
}
function buttress(w,f){
  const z=77.983
  // This return of the original Auberge façade carries a large masonry
  // spur, with a small round-headed passage pierced through its foot.
  const q=new T.Shape()
  q.moveTo(185.74,4.67);q.lineTo(187.391,4.67);q.lineTo(187.391,6.839)
  q.absarc(188.045,6.839,.654,pi,0,true);q.lineTo(188.699,4.67)
  q.lineTo(189.65,4.67);q.lineTo(189.65,11.482);q.lineTo(185.74,7.322);q.closePath()
  w.mesh(new T.ExtrudeGeometry(q,{depth:.849,bevelEnabled:false,curveSegments:10}),stone,0,0,z-.425)
  for(let j=0;j<12;j++){
    const t=(j+.5)/12
    w.box(185.74+3.91*t,7.363+4.154*t,z,.468,.161,.922,j%4?stone:pale,0,.8157)
  }
  w.box(185.728,6.491,z,.045,.676,.492,0x30453e)
  const u=3.167
  for(const t of S)f.bar(u+t*.152,13.489,.125,.042,1.115,.093,0x492e20)
  f.bar(u,13.486,.136,.092,1.258,.124,0x442b1d)
  f.bar(u,13.534,.142,1.216,.101,.139,0x442b1d)
  f.ball(u,13.534,.224,.162,.158,.049,bronze)
  hole(f,1.481,6.049,1.181,2.45,powder,1,true)
  hole(f,1.444,10.306,1.138,1.96,powder,1,true)
  hole(f,6.129,10.32,1.107,1.931,blueGrey,1,true)
  hole(f,10.904,10.239,1.09,1.912,powder,1,true)
  hole(f,10.867,6.119,1.057,2.214,blueGrey,1,true)
  for(const t of [.139,8.306])f.column(t,10.162,.086,.024,.024,11.445,0x75624d)
  for(let i=0;i<5;i++)f.box(2.11+i*.788,16.067,.058,.763,.125,.234,stone)
  flight(w,183.8,73.6,87.579,1.686,6,2.991,3.998)
  flight(w,185.486,73.6,87.579,1.137,4,3.998,4.701)
  solidGround(w,186.623,189.651,73.6,87.579,4.701,stone)
  solidGround(w,185.791,189.602,73.588,77.591,5.722,stone)
  solidGround(w,185.796,186.724,77.591,78.476,4.699,stone)
  w.box(187.631,5.748,75.537,3.948,.082,4.032,pale)
  screen(w,187.542,189.499,73.611,5.716,5.716,.813)
  // The stair continues onto a long raised stone seat. The inclined
  // square hides a few more of the bottom treads at each successive pier.
  solidGround(w,187.538,189.55,78.409,87.528,5.628,stone)
  w.box(188.504,5.657,82.951,2.083,.13,9.127,pale)
  barrier(w,183.8,189.658,73.6,87.58,'terrace')
}
export function zacharySouth(w,face,id,e,top){
  const retail=rows[id]&&e===(id===D?5:3)
  if(!retail&&!(e===0&&(id===A||id===E||id===F))&&!(id===E&&e===2))return false
  const f=annaFrame(w,face)
  if(retail){
    portico(f,id,top??roofs[id])
    for(const row of rows[id])shop(f,row)
    blinds(f,id)
  }else if(id===A)lift(w,f)
  else if(id===F)buttress(w,f)
  else if(e===0)stair(w,f)
  else{
    f.column(1.938,10.81,.071,.029,.029,10.413,0x8b7663)
    for(let j=0;j<13;j++)f.box(.19,5.934+j*.748,.059,.374,.733,.183,j%3?pale:stone)
    f.box(.271,13.017,.341,.391,.454,.719,stone)
    f.box(.277,13.292,.369,.511,.108,.826,pale)
  }
  f.finish()
  return true
}
