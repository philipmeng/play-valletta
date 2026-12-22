import {haveALook,lookOpening} from './haveALook.js'
import * as T from 'three'
import {glass,surface} from './storefront.js'

// From St George's Square down to St Christopher Street. Coordinates on
// the two vertical Commons previews are measured in the original frame.
const office=q=>['eb-tourism',1280,1714,q]
const casa=q=>['eb-gaspe',1280,1714,q]
const square=q=>['sq-east',3840,2560,q]
const sides=[-1,1],PI=Math.PI
const pale='light',stone='stone',green=0x164037,trim=0x306158,iron=0x252e2b
const ivory=0xece5d4,dark=0x15221e,brass=0xb49359,wood=0x554337
const v=(x,y)=>new T.Vector2(x,y)
const signRows=[
  ['sphinx','#30251f','144px Georgia, serif'],
  ['Pastizzeria','#291f1e','bold 138px Arial, sans-serif'],
  ['ATM','#f0f1f0','600 138px Arial, sans-serif'],
  ['233','#694f38','500 131px Georgia, serif'],
  ['230','#70685c','bold 133px Georgia, serif'],
  ['229','#fffdf6','bold 139px Georgia, serif'],
  ['MINISTRY FOR TOURISM','#44311e','bold 65px Georgia, serif'],
  ['TRIQ IR-REPUBBLIKA','#153d64','bold 69px Arial, sans-serif'],
  ['PASTIZZI   •   QASSATAT   •   PIZZA','#ffeedb','bold 46px Arial, sans-serif'],
  ['€','#d7dcda','600 141px Arial, sans-serif'],
  ['HSBC','#2b2929','bold 146px Arial, sans-serif'],
  ...['TUNA & SPINACH PIE','PEAS PIE','CHEESE PIE','WUDY ROLL','CHICKEN PIE','MEAT PIE'].map(t=>[t,'#232023','bold 124px Arial, sans-serif'])
]
function label(w,f,row,x,b,d,width,height){
  if(typeof document==='undefined')return
  if(!w.mats.lowerBankSigns){
    const canvas=document.createElement('canvas')
    canvas.width=1024;canvas.height=160*signRows.length
    const ctx=canvas.getContext('2d')
    ctx.textAlign='center';ctx.textBaseline='middle'
    signRows.forEach(([s,col,font],i)=>{
      ctx.font=font;ctx.fillStyle=col;ctx.fillText(s,512,80+160*i,1015)
    })
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.lowerBankSigns=new T.MeshStandardMaterial({map,alphaTest:.32,name:'Lower Republic Street lettering'})
  }
  const g=new T.PlaneGeometry(width,height),uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setY(i,1-(row+.015+.97*(1-uv.getY(i)))/signRows.length)
  f.solid(x,b+height/2,d,g,w.mats.lowerBankSigns)
}
function protect(w,f,x,d,width,reach,step=0){
  w.block(...f.at(x,d),width,reach,f.yaw,step)
}
function surround(f,x,y,d,width,h,t,z,m){
  for(const s of sides){
    f.box(x+s*width/2,y+h/2,d,t,h+t,z,m)
    f.box(x,y+(1+s)*h/2,d,width,t,z,m)
  }
}
function arch(f,x,b,d,r,t,z,m,rise=r){
  const p=new T.Shape()
  p.absellipse(0,0,r+t,rise+t,0,PI,false,0)
  p.lineTo(-r,0);p.absellipse(0,0,r,rise,PI,0,true,0);p.closePath()
  f.solid(x,b,d,new T.ExtrudeGeometry(p,{depth:z,bevelEnabled:false,curveSegments:12}),m)
}
function block(f,l,r,b,h,m,d=.085){
  f.box((l+r)/2,b+h/2,d/2-.012,r-l,h,d,m)
}
function drip(f,x,y,width,d,m=pale){
  f.box(x,y-.061,d*.402,width-.107,.133,d*.781,stone)
  f.box(x,y+.025,d*.5,width,.078,d,m)
}
function key(f,x,y,d,w,h,m){
  const a=new T.Shape([v(-w*.34,0),v(w*.34,0),v(w*.5,h),v(-w*.5,h)])
  f.solid(x,y,d,new T.ExtrudeGeometry(a,{depth:.144,bevelEnabled:false}),m)
}
function fan(f,x,y,d,r,m=green){
  f.solid(x,y,d,new T.CircleGeometry(r,26,0,PI),dark)
  arch(f,x,y,d+.002,r-.069,.078,.068,m)
  for(let i=1;i<16;i++){
    const a=i*PI/16
    f.box(x+Math.cos(a)*r*.528,y+Math.sin(a)*r*.528,d+.034,r*.857,.017,.021,m,a)
  }
  f.solid(x,y,d+.035,new T.CircleGeometry(r*.187,13,0,PI),m)
  f.box(x,y,d+.046,2*r,.067,.071,m)
}
function door(f,x,y,width,height,d=.156,m=green){
  const {box}=f
  box(x,y+height/2,d-.04,width,height,.082,m)
  surround(f,x,y,d+.006,width,height,.052,.105,dark)
  for(const s of sides){
    for(const [a,b] of [[.091,.184],[.345,.408],[.824,.119]]){
      surround(f,x+s*width*.249,y+a*height,d+.032,width*.387,height*b,.043,.064,m)
      surround(f,x+s*width*.249,y+a*height+.047,d+.039,width*.387-.106,height*b-.093,.019,.031,trim)
    }
    f.ball(x+s*.127,y+1.273,d+.083,.049,.048,.063,brass,8)
  }
  box(x,y+height/2,d+.024,.047,height,.044,dark)
}
function ironRail(f,x,b,d,width,height,m=iron){
  const {box}=f
  const n=Math.round(width/.191),step=width/n
  for(const h of [0,.139,height-.119,height])box(x,b+h,d,width+.031,.031,.042,m)
  for(let i=0;i<=n;i++){
    const a=x+(i-n/2)*step
    box(a,b+height/2,d,i%5?.017:.032,height,.024,m)
    if(i===n)break
    const loop=new T.TorusGeometry(step*.477,.011,3,9,PI).scale(1,1.63,1)
    f.solid(a+step/2,b+height-.204,d,loop,m)
    if(i%2===0)f.solid(a+step/2,b+.169,d,new T.TorusGeometry(.057,.012,4,8),m)
  }
  for(const s of sides){
    box(x+s*width/2,b+height,d*.53,.028,.044,d*.965,m)
    for(let i=1;i<=4;i++)box(x+s*width/2,b+height/2,i*d*.2,.02,height,.028,m)
  }
}

const spindle=new T.LatheGeometry([[.114,0],[.072,.098],[.121,.209],[.109,.31],
  [.044,.489],[.085,.574],[.093,.679]].map(p=>v(...p)),7)
function parapet(f,l,r,b,n){
  const span=r-l,step=span/n,k=Math.max(3,Math.round((step-.396)/.347))
  drip(f,(l+r)/2,b,span,.424)
  f.box((l+r)/2,b+.775,.125,span,.161,.49,pale)
  for(let i=0;i<=n;i++){
    const x=l+i*step
    f.box(x+(i===0?.096:i===n?-.096:0),b+.391,.097,i===0||i===n?.254:.441,.711,.428,pale)
    if(i===n)continue
    for(let j=0;j<k;j++)f.solid(x+.216+(step-.432)*(j+.5)/k,b+.049,.133,spindle,pale)
  }
}
// Curved, scrolled corbel with a narrow neck and a broad bracket shelf.
function corbel(f,x,b,d,t=.306){
  const shape=new T.Shape()
  shape.moveTo(.084,0);shape.lineTo(d,0);shape.lineTo(d,-.108)
  shape.bezierCurveTo(.96*d,-.168,.793*d,-.167,.727*d,-.343)
  shape.bezierCurveTo(.57*d,-.624,.409*d,-.637,.084,-.714)
  shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:t,bevelEnabled:false,curveSegments:6}).rotateY(-PI/2)
  f.solid(x+t/2,b,0,g,pale)
  f.box(x,b+.011,d/2,t+.074,.076,d,pale)
}
// Each projecting bay has recessed glazed panels, separate timber seams
// and a solid side return. Reference corners are ordered clockwise.
function gallery(f,x,b,width,d,n,variant='green',height=2.983){
  const {box}=f,thin=variant==='plain'
  const colour=thin?0x183530:green
  const edge=thin?0x28443d:trim
  box(x,b+height/2,d*.5-.045,width,height,d-.094,colour)
  const rail=b+height*.355,transom=b+height*.808,pitch=width/n
  surface(f,casa([112,590,759,227,783,699,87,927]),x,b+.055,d-.087,width-.056,height-.103)
  for(const [at,h,e,z,m] of [[b-.128,.175,.171,.108,pale],[b-.018,.081,.217,.129,ivory],
    [b+.065,.099,.092,.044,edge],[rail,.117,.103,.056,colour],[rail+.084,.039,.086,.078,edge],
    [transom,.075,.057,.047,colour],[b+height-.052,.123,.118,.124,edge],
    [b+height+.051,.094,.293,.203,pale]]){
    box(x,at,(d+z)/2,width+e,h,d+z,m)
  }
  for(let i=0;i<=n;i++){
    const a=x+(i-n/2)*pitch
    box(a,(b+height+rail)/2,d-.021,.07,b+height-rail,.139,edge)
    box(a,(b+height+rail)/2,d+.052,.031,b+height-rail-.058,.018,colour)
    if(!(i%4)||i===n)box(a,(b+rail)/2,d-.021,.079,rail-b,.124,colour)
  }
  for(const s of sides){
    const u=x+s*(width/2-.039)
    box(u,b+height/2,d/2,.094,height,d,edge)
    box(u+s*.061,(rail+transom)/2,d/2,.029,transom-rail-.144,d-.217,'glass')
    box(u+s*.061,(b+height+transom)/2,d/2,.032,b+height-transom-.165,d-.215,0x425751)
    box(u+s*.056,(rail+b)/2,d/2,.037,rail-b-.19,d-.14,colour)
  }
  const count=Math.round(width/1.625)+1
  for(let i=0;i<count;i++)corbel(f,x+(.5-i/(count-1))*(width-.553),b-.182,d+.026)
}

const closed=office([958,669,1069,611,1120,852,983,903])
const open=office([486,544,535,507,538,635,489,672])
function opening(f,x,b,width,height,opened=false){
  f.box(x,b+height/2,.117,width+.128,height+.056,.116,dark)
  surface(f,opened?open:closed,x,b,.182,width,height)
  surround(f,x,b,.212,width+.067,height+.042,.057,.088,green)
  surround(f,x,b-.069,.171,width+.25,height+.218,.103,.194,pale)
  if(!opened)for(let i=-1;i<=1;i++)
    f.box(x+i*width/4,b+height/2,.211,.039,height,.065,green)
  else{
    f.box(x+width*.067,b+height*.476,.224,width*.799,.045,.052,trim)
    f.box(x+width*.157,b+height*.415,.227,.044,height*.806,.061,trim)
  }
  drip(f,x,b-.15,width+.557,.364)
}

// The corner view of the ground floor shows three glazed posters *before*
// the glass lobby. The sign above the lobby faces Republic Street. See
// planning/bank-corner.md for the second, square-facing entrance.
function bankReturn(w,f,b){
  const y=b+5.973,h=3.668
  // Meet the last pane of the St George's Square gallery. Segment lengths
  // vary along the curved portion and settle into a regular sash spacing.
  const chain=[[-1.297,.564],[-1.121,.998],[-.714,1.245],[-.173,1.348],[.491,1.35]]
  for(let i=1;i<=7;i++)chain.push([.491+i*.908,1.35])
  chain.push([6.847,.764],[6.847,.158])
  const edge=0x365e52,rail=0x12362e,paint=0x275349
  const base=new T.Shape(chain.map(([u,d])=>v(u,-d)))
  base.lineTo(-1.297,-.158);base.closePath()
  const slab=(at,t,c)=>f.solid(0,at,0,new T.ExtrudeGeometry(base,{depth:t,bevelEnabled:false}).rotateX(-PI/2),c)
  slab(y-.213,.197,pale);slab(y+h-.07,.101,paint)
  const glassPanes=[
    square([2843,1543,2882,1541,2882,1607,2843,1608]),
    square([2956,1536,2995,1534,2995,1602,2956,1603]),
    square([3016,1532,3052,1532,3052,1598,3017,1601])
  ]
  for(let j=1;j<chain.length;j++){
    const [a,d]=chain[j-1],[c,e]=chain[j],len=Math.hypot(c-a,e-d)
    const cs=(c-a)/len,sn=(e-d)/len,rot=-Math.atan2(sn,cs)
    const face={solid:(u,at,t,g,m)=>f.solid(a+u*cs-t*sn,at,d+u*sn+t*cs,g.rotateY(rot),m)}
    const slat=(u,at,t,x,z,r,m)=>face.solid(u,y+at,t,new T.BoxGeometry(x,z,r),m)
    const m=len/2,win=len-.095
    slat(m,h*.5,-.097,len+.038,h,.164,paint)
    surface(face,square([3005,1627,3058,1626,3058,1688,3004,1688]),m,y+.089,.004,win,1.102)
    surface(face,glassPanes[j%3],m,y+1.371,.009,win,1.504)
    surface(face,square([2842,1499,2883,1496,2883,1526,2842,1527]),m,y+2.958,.009,win,.554)
    for(const [at,thick,depth,color] of [[-.092,.078,.209,ivory],[.03,.081,.158,edge],
      [.29,.038,.121,edge],[1.213,.087,.166,rail],[1.29,.083,.212,edge],
      [1.341,.036,.15,rail],[2.918,.082,.151,rail],[3.543,.093,.176,rail],[3.651,.131,.326,paint]]){
      slat(m,at,.006,len+.044,thick,depth,color)
    }
    for(const u of [0,len]){
      slat(u,1.83,.018,.089,3.558,.108,paint)
      slat(u,1.88,.074,.037,3.441,.024,edge)
    }
    // Shaped transom corners and an ogee on each solid lower panel.
    const wid=win*.47,ht=Math.min(.304,win*.506)
    arch(face,m,y+.828,.024,wid,.028,.04,rail,ht)
    for(const s of sides){
      slat(m+s*wid,.57,.047,.022,.537,.032,rail)
      slat(m+s*wid,.786,.053,.053,.051,.037,edge)
      face.solid(m+s*(win/2-.048),y+3.409,.034,new T.CircleGeometry(.081,9),rail)
    }
    const n=Math.max(2,Math.round(len/.282))
    for(let k=0;k<n;k++)arch(face,(k+.5)*len/n,y+3.497,.11,len/(2*n)-.021,.024,.035,rail,.088)
  }
  for(const x of [.738,2.562,4.38,6.235]){
    corbel(f,x,y-.191,1.339,.31)
    f.box(x,y-.305,1.223,.362,.091,.251,ivory)
    f.box(x,y-.399,1.146,.333,.066,.195,pale)
  }
  f.box(3.379,y-.901,.177,6.881,.221,.313,pale)
  f.column(3.98,y-.725,.315,.064,.081,.084,0x992e21,8)
}

// One small canvas supplies the three promotional fields. Their hue, inset
// frames and arrangement come from the oblique view. The poster illustrations
// are independent placeholders for campaign artwork that changes over time.
function bankPosters(w,f,u,b){
  if(typeof document==='undefined')return
  if(!w.mats.lbPanel){
    const canvas=document.createElement('canvas');canvas.width=1152;canvas.height=768
    const ctx=canvas.getContext('2d')
    const rect=(x,y,a,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,a,h)}
    const disc=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fill()}
    const palettes=[['#9fc4c5','#377b80','#eff0e6','#925647'],['#bfcdc4','#527b79','#c89264','#943f32'],['#d6bd8c','#a2774e','#e4d6ba','#805438']]
    for(const [i,colors] of palettes.entries()){
      const x=i*384
      ctx.save();ctx.translate(x,0)
      rect(0,0,384,768,'#efede6')
      rect(5,5,374,463,colors[0]);disc(254-i*71,103,76,colors[2])
      for(let j=0;j<7;j++){
        const k=43*j,top=128+(j*27+i*59)%144
        rect(27+k,top,48,434-top,colors[1+j%3])
        rect(24+k,top-3,54,10,colors[(i+j+2)%3])
        for(let n=0;n<4;n++)rect(40+k,top+22+n*46,17,25,j%3?'#414f50':'#c3c8bb')
      }
      for(let j=0;j<6;j++)rect(6,396+j*11,372,12,colors[j%3])
      rect(51,407,282,153,'#29375c')
      for(let j=0;j<4;j++)rect(79,431+j*26,212-(i+j)%4*19,9,'#e2e0d7')
      rect(51,560,282,7,'#ae3439')
      for(let j=0;j<6;j++)rect(29,602+j*11,305-(i+j)%4*15,4,'#a5a49e')
      rect(291,700,52,32,'#a63029')
      ctx.fillStyle='#2e3134';ctx.font='bold 23px Arial';ctx.fillText('HSBC',29,729)
      ctx.restore()
    }
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.lbPanel=new T.MeshStandardMaterial({name:'Bank · glazed panels',map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.105,roughness:.57})
  }
  for(let j=0;j<3;j++){
    const x=u+(j-1)*1.929
    f.box(x,b+2.254,.136,1.701,3.016,.07,0x746f64)
    f.box(x,b+2.23,.195,1.574,2.932,.102,0xc6bfb0)
    const g=new T.PlaneGeometry(1.453,2.804),uv=g.attributes.uv
    for(let i=0;i<4;i++)uv.setX(i,(uv.getX(i)*.989+j+.005)/3)
    f.solid(x,b+2.228,.249,g,w.mats.lbPanel)
    surround(f,x,b+.793,.264,1.509,2.874,.032,.05,0x9d9c91)
    for(const s of sides){
      f.box(x+s*.82,b+2.25,.26,.12,3.142,.323,pale)
      for(const at of [.868,3.625])f.ball(x+s*.689,b+at,.276,.021,.021,.019,0x787874,5)
    }
    f.box(x,b+.732,.269,1.713,.157,.377,ivory)
    glass(w,f,x,b+.766,.368,1.574,2.937)
  }
}
function bankLobby(w,f,b){
  const u=8.977,y=f.grade(u),ox=u-.789,venetian=0x31424b
  const lightMetal=0xbcbeb6,red=0xb02e2a
  // The building shell is retained. Stack the lobby inside the projected
  // jambs so the printed directory and handles sit behind the outer glass.
  f.box(u,y+1.755,.122,3.415,3.473,.066,0x252d2d)
  for(let i=0;i<7;i++){
    const x=u-1.466+i*.492
    f.box(x,y+1.791,.161,.484,3.214,.029,[0x414846,0x5f6963,0x444d48,0x71756b][i%4])
    f.box(x,y+3.356,.198,.492,.051,.095,0x9d9b8d)
  }
  for(const s of sides){
    f.box(u+s*1.747,y+1.756,.266,.236,3.661,.505,pale)
    f.box(u+s*1.597,y+1.758,.27,.071,3.37,.412,s<0?red:0xaaa89c)
    f.box(u+s*1.566,y+1.775,.447,.039,3.341,.084,lightMetal)
  }
  f.box(u,y+3.529,.274,3.708,.22,.508,pale)
  f.box(u,y+.039,.302,3.696,.208,.58,pale)
  f.box(u,y+.155,.319,3.252,.054,.436,lightMetal)
  f.box(ox,y+1.518,.193,1.196,2.775,.051,0xa62c2c)
  f.box(ox,y+1.348,.232,1.018,1.652,.06,0x747979)
  f.box(ox,y+1.581,.269,.808,.594,.029,0x182123)
  f.box(ox,y+1.588,.293,.667,.401,.028,0x516a78)
  label(w,f,9,ox,y+1.492,.313,.306,.196)
  f.box(ox,y+1.149,.325,.773,.083,.143,lightMetal,0,.176)
  f.box(ox,y+.864,.284,.618,.056,.058,dark)
  for(let i=0;i<3;i++)for(let j=0;j<4;j++)f.box(ox+(i-1)*.055,y+1.205,.285+j*.028,.036,.012,.022,iron)
  label(w,f,2,ox,y+2.288,.231,.738,.26)
  const board=u+1.045
  f.box(board,y+1.876,.212,.797,2.871,.065,0x282940)
  for(let j=0;j<12;j++){
    f.box(board-.05+(j%4)*.018,y+3.109-.212*j,.251,.548-j%3*.064,.036,.01,j%3?0xbfc4c9:0xebece2)
    f.box(board-.275,y+3.03-.212*j,.25,.093,.018,.012,0xace2e2)
  }
  for(const s of sides){
    glass(w,f,u+s*.756,y+.19,.451,1.503,3.174)
    f.box(u+s*.039,y+1.777,.457,.026,3.223,.032,lightMetal)
    f.column(u+s*.161,y+1.359,.569,.017,.017,1.04,lightMetal)
    for(const k of sides)f.box(u+s*.161,y+1.359+k*.447,.523,.032,.032,.1,lightMetal)
    f.box(u+s*.759,y+1.416,.465,1.444,.034,.011,0xc7cdca)
  }
  // The small arched light is separate from the gallery. The emblem now
  // precedes the lettering in the square photograph from January 2025.
  const head=b+4.998
  f.box(u,head-.329,.117,.628,.691,.088,iron)
  f.solid(u,head,.158,new T.CircleGeometry(.314,16,0,PI).scale(1,.71,1),dark)
  arch(f,u,head,.155,.313,.079,.094,pale,.223)
  for(const s of sides)f.box(u+s*.353,head-.321,.15,.078,.648,.19,pale)
  f.box(u,head-.332,.181,.031,.724,.051,venetian)
  f.box(u,head-.412,.175,.608,.041,.044,venetian)
  // Four raised red triangles surround two white facets. Lettering casts
  // its own shadow on the limestone, with no printed stone rectangle.
  const emblem=u-.592,cy=b+3.893
  const facet=(points,d,m)=>f.solid(emblem,cy,d,
    new T.ExtrudeGeometry(new T.Shape(points.map(([x,y])=>v(x,y))),{depth:.064,bevelEnabled:false}),m)
  const k=.259
  facet([[-k,k],[k,k],[k,-k],[-k,-k]],.122,ivory)
  for(const s of sides){
    facet([[-k,s*k],[k,s*k],[0,0]],.129,0xc9272b)
    facet([[s*k,-k],[s*k,k],[2*s*k,0]],.129,0xc9272b)
  }
  label(w,f,10,u+.514,b+3.587,.189,2.466,.607)
  for(const s of sides){
    f.box(u+s*1.039,b+4.337,.401,.036,.039,.64,iron,0,.194)
    f.box(u+s*1.039,b+4.266,.721,.247,.151,.144,iron,0,.307)
    f.box(u+s*1.039,b+4.211,.699,.19,.064,.102,ivory,0,.307)
  }
  protect(w,f,u,.29,3.643,.575)
}

function bank(w,f,top){
  const {box}=f,r=16.871,b=top-14.85
  // Carry the west corner's three courses, gallery rails and roofline
  // around the mitre. Their heights remain level as the pavement falls.
  block(f,.004,r,b-.898,15.685,pale,.104)
  for(const [h,t,d] of [[5.562,.113,.218],[5.713,.082,.281],[5.82,.119,.312],
    [14.159,.132,.233],[14.383,.266,.286],[14.627,.186,.471],[14.769,.104,.588]]){
    box(r/2,b+h,d/2,r,t,d,pale)
  }
  parapet(f,.012,r,top+.03,3)
  for(let i=0;i<5;i++)box(r/2,top+1.069+i*.133,-.15,r-.126,.031,.047,ivory)
  for(let j=0;j<=10;j++)box(.143+j*(r-.286)/10,top+1.323,-.15,.033,.649,.039,ivory)
  for(let j=1;j<=3;j++){
    const x=j*r/3-.193
    f.column(x,top+1.136,.068,.178,.237,.227,pale,10)
    f.ball(x,top+1.385,.068,.249,.229,.246,pale,10)
    f.column(x,top+1.557,.068,.278,.197,.109,pale,10)
  }
  const bankLight=square([2526,1517,2596,1515,2596,1634,2526,1636])
  for(const x of [3.914,8.977,14.039]){
    for(const level of [0,1]){
      if(!level&&x<6)continue
      const y=b+(level?11.342:7.437),h=level?1.359:2.014
      box(x,y+h/2,.12,1.329,h+.111,.124,iron)
      surface(f,level?square([2524,1337,2594,1333,2594,1409,2524,1412]):bankLight,
        x,y,.191,1.254,h)
      surround(f,x,y-.036,.152,1.45,h+.158,.134,.201,pale)
      box(x,y+h/2,.218,.056,h,.047,dark)
      drip(f,x,y-.121,1.876,.323)
      drip(f,x,y+h+.223,1.919,.359)
    }
  }
  bankReturn(w,f,b)
  const start=f.grade(.43)
  box(3.51,(start+b+4.763)/2,.076,7.035,b+4.763-start+.503,.132,0xdfdcd1)
  box(3.527,b+4.741,.207,7.055,.134,.353,pale)
  for(const x of [.398,6.902]){
    box(x,b+2.211,.193,.359,5.031,.388,pale)
    box(x,b+4.453,.258,.421,.63,.395,ivory)
  }
  for(const x of [.815,6.871]){
    for(const y of [13.345,13.428])box(x,b+y,.113,.338,.027,.057,iron)
  }
  box(.359,b+5.231,.404,.066,.071,.442,ivory,0,-.265)
  box(.361,b+5.226,.611,.161,.134,.296,ivory,0,.527)
  box(.363,b+5.151,.738,.117,.098,.026,iron,0,.527)
  // The lower band of pale limestone extends across the three poster cases.
  // Their sill is level despite the falling pavement beneath the gallery.
  box(3.539,b+.272,.235,6.943,.918,.374,pale)
  box(3.539,b+4.241,.242,6.877,.915,.368,pale)
  bankPosters(w,f,3.583,b)
  protect(w,f,3.534,.226,7.016,.458)
  bankLobby(w,f,b)
  // Keep the last barred window, which is outside the strong oblique.
  const u=14.035,y=f.grade(u),h=b+3.927-y
  box(u,y+h/2,.135,2.36,h,.133,iron)
  surface(f,bankLight,u,y+.366,.211,2.041,h-.477)
  surround(f,u,y+.303,.151,2.329,h-.254,.227,.292,pale)
  drip(f,u,b+4.023,2.848,.471)
  drip(f,u,y+.261,2.617,.298)
  for(let a=-4;a<=4;a++)box(u+a*.231,y+h*.533,.246,.024,h-.465,.037,iron)
  for(let a=0;a<3;a++)box(u,y+.876+a*1.203,.248,2.113,.029,.051,iron)
  // Dark double direction plate and the small red alarm beneath the cornice.
  for(let j=0;j<2;j++){
    box(.921,b+3.979+j*.177,.458,1.482,.148,.059,iron)
    box(.331,b+3.982+j*.177,.492,.091,.046,.018,ivory)
  }
  label(w,f,7,.98,b+4.069,.493,1.196,.174)
  box(1.134,b+3.984,.494,.74,.025,.014,ivory)
  box(.676,b+3.989,.495,.065,.06,.012,ivory,.774)
}

function houses237(w,f,top){
  const {box}=f,left=16.871,end=27.069,c=(left+end)/2
  const h=top-7.715
  const [centre,width,,height]=lookOpening
  const bottom=f.grade(end)-.371,lintel=f.grade(centre)+height
  for(const [a,d,h] of [[left,centre-width/2,bottom],[centre-width/2,centre+width/2,lintel],[centre+width/2,end,bottom]])
    block(f,a,d,h,top-h-.002,pale,.11)
  parapet(f,left,end,top+.046,3)
  for(let j=0;j<=48;j++){
    box(left+.1+j*.208,top+1.226,-.264,.017,.769,.017,iron)
  }
  box(c,top+1.608,-.264,end-left,.027,.027,iron)
  for(const s of sides){
    const x=c+s*3.285,b=f.grade(x)
    opening(f,x,h+.012,1.332,3.62,s===1)
    drip(f,x,h+3.904,1.796,.333)
    if(s===1)for(const a of sides){
      const p=x+a*.995
      box(p,h+.775,.315,.585,1.547,.133,green)
      for(let j=0;j<16;j++)box(p,h+.105+j*.089,.39,.45,.029,.044,trim)
    }
    const at=b+3.452
    box(x,at-.091,.521,3.335,.167,1.071,pale)
    box(x,at+.829,.121,s===1?1.359:2.481,1.659,.145,dark)
    surround(f,x,at+.03,.198,s===1?1.378:2.46,1.648,.073,.106,green)
    surface(f,casa([491,429,545,398,548,576,491,598]),x,at+.107,.195,s===1?1.236:2.301,1.479)
    box(x,at+.862,.224,.051,1.559,.073,green)
    ironRail(f,x,at+.027,.978,3.235,1.016)
    if(s<0){haveALook(w,f);continue}
    box(x,b+1.558,.13,3.195,3.179,.148,0x262728)
    for(let j=0;j<39;j++)box(x,b+.102+j*.079,.213,3.136,.011,.028,0x3a3c3a)
    surround(f,x,b+.113,.184,3.121,3.037,.156,.188,iron)
    protect(w,f,x,.153,3.278,.318)
  }
  const b=f.grade(c)
  door(f,c,b+.171,1.481,2.921,.18)
  box(c,b+3.394,.152,1.523,.617,.136,iron)
  for(let i=-3;i<=3;i++)f.solid(c+i*.188,b+3.392,.257,
    new T.TorusGeometry(.103,.012,4,10).scale(1,2.476,1),ivory)
  surround(f,c,b+.137,.211,1.766,3.612,.214,.369,pale)
  drip(f,c,b+3.919,2.182,.473)
  const lightTop=h-.313,lightBottom=b+3.995
  box(c,(lightTop+lightBottom)/2,.132,.73,lightTop-lightBottom,.178,dark)
  box(c,(lightTop+lightBottom)/2,.231,.074,lightTop-lightBottom,.056,green)
  for(let j=0;j<4;j++)box(c,lightBottom+j*(lightTop-lightBottom)/4,.239,.73,.058,.049,green)
  box(c,b+.074,.287,1.988,.164,.625,stone)
  protect(w,f,c,.182,2.05,.381)
  gallery(f,c,h-.153,3.389,1.092,5,'plain',3.639)
  for(const a of sides)corbel(f,c+a*1.392,h-.438,.732,.342)
}

function ensign(w,f,c,top){
  const d=-.205
  f.column(c,top+2.345,d,.035,.062,5.141,0xdad8cc,9)
  f.ball(c,top+4.921,d,.065,.082,.065,brass)
  const map=w.scene.getObjectByName('Maltese flag')?.material.map
  if(!map)return
  const g=new T.PlaneGeometry(1,1,19,8)
  const mesh=new T.Mesh(g,new T.MeshLambertMaterial({map,side:T.DoubleSide}))
  const [x,z]=f.at(c,d)
  mesh.position.set(x,top+4.829,z);mesh.rotation.y=f.yaw;mesh.name='Republic Street roof flag'
  const {position:p,uv}=g.attributes
  const flap=t=>{
    for(let i=0;i<p.count;i++){
      const a=uv.getX(i),b=uv.getY(i)-1,q=t*2.39-a*7.513+b+.624
      p.setXYZ(i,-.036-2.411*a+.043*Math.sin(q)*a,1.695*b-.659*a*a+.089*a*Math.cos(q),
        .33*a+.147*Math.sqrt(a)*(1.31*Math.sin(q)+.59*Math.sin(2.17*q-b)))
    }
    p.needsUpdate=true;g.computeVertexNormals()
  }
  flap(0)
  g.boundingSphere=new T.Sphere(new T.Vector3(-1.236,-1.15,.151),2)
  w.scene.add(mesh);w.tick(flap)
}

// No. 233. Both upper orders have small turned balusters recessed below
// the shutters. The lower centre bay steps out over two freestanding columns.
function ministry(w,f,top){
  const {box}=f,l=27.069,r=46,c=(l+r)/2,b=f.grade(c),span=r-l
  const spring=b+3.592,deck=b+5.613,mid=(deck+top)/2-.042
  const ochre=0xe5c997,cream=0xead5ac,white=0xf0e8da
  block(f,l,r,b-.919,top-b+.917,cream,.098)
  const pitch=(deck-b+.806)/16
  for(let i=0;i<16;i++){
    box(c,b-.815+pitch*(i+.5),.099,span-.011,pitch-.03,.085,i%3?ochre:0xe7cd9f)
    box(c,b-.815+pitch*i,.109,span-.011,.027,.024,0xa88d67)
  }
  block(f,l,r,b-.917,1.696,stone,.161)
  for(const [y,z,h] of [[deck-.174,.24,.232],[mid-.221,.273,.131],[mid-.398,.214,.073],
    [top-.349,.227,.102],[top-.213,.292,.115],[top+.206,.179,.395]]){
    box(c,y,z*.5,span,h,z,pale)
  }
  for(const y of [deck,mid,top]){
    drip(f,c,y,span+.056,.435)
    if(y===deck)continue
    for(let i=0;i<95;i++)box(l+.106+i*(span-.212)/94,y-.164,.284,.079,.099,.107,ivory)
  }
  const xs=[c-7.451,c-4.063,c,c+4.063,c+7.451]
  for(const [i,x] of xs.entries()){
    const central=i===2,radius=central?1.041:.779,base=central?b+.146:b+.887
    const h=spring-base
    box(x,base+h/2,.151,2*radius,h,.061,dark)
    if(central){
      door(f,x,base,1.954,h,.199)
      box(x,b+.023,.431,2.52,.25,.849,stone)
      box(x,b+.147,.341,2.35,.123,.663,pale)
      protect(w,f,x,.327,2.431,.668)
    }else{
      surface(f,office([757,1395,871,1378,893,1676,764,1683]),x,base,.189,1.55,h)
      box(x,base+.49*h,.224,.055,h,.062,green)
      box(x,base+.435*h,.217,1.525,.031,.045,trim)
      drip(f,x,base-.064,1.982,.306)
    }
    fan(f,x,spring,.195,radius)
    for(const s of sides){
      box(x+s*(radius-.026),base+h/2,.219,.076,h,.072,green)
      box(x+s*(radius+.076),base+h/2,.185,.15,h,.128,white)
    }
    arch(f,x,spring,.149,radius,.157,.117,white)
    key(f,x,spring+radius-.031,.193,.424,.753,pale)
    for(const t of [-.99,-.56,.56,.99]){
      box(x+Math.sin(t)*(radius+.262),spring+Math.cos(t)*(radius+.262),.145,.022,.243,.009,0xaa926f,-t)
    }
    for(let j=0;j<2;j++){
      const y=j?mid:deck,t=j?top:mid,at=y+1.324
      opening(f,x,at,central?1.65:1.552,t-at-1.036,j?i!==3:i<2)
      if(!central||j){
        box(x,y+.645,.112,1.393,.826,.071,0xc7aa7d)
        for(let k=-1.5;k<=1.5;k++)f.solid(x+k*.336,y+.312,.209,spindle,pale)
        box(x,y+.266,.167,1.497,.112,.235,pale)
        box(x,y+1.073,.174,1.713,.169,.292,pale)
      }else{
        for(const s of sides){
          const a=x+s*1.092
          box(a,at+.643,.276,.517,1.315,.135,green)
          for(let m=0;m<13;m++)box(a,at+.078+m*.097,.349,.405,.038,.051,trim)
        }
      }
    }
  }
  for(const side of sides){
    for(const u of [1.544,2.359,5.76,9.071])for(const j of [0,1]){
      const x=c+u*side,beg=(j?mid:deck)+.101,cap=(j?top:mid)-.482
      box(x,(beg+cap)/2,.156,.395,cap-beg,.151,white)
      for(const [y,width,h,z] of [[beg+.525,.457,.991,.265],[beg+1.042,.583,.091,.316],
        [beg+1.147,.502,.094,.264],[cap,.589,.095,.331],[cap+.087,.648,.077,.359]]){
        box(x,y,z*.5,width,h,z,pale)
      }
      for(const s of sides){
        const pos=x+s*.222
        f.solid(pos,cap-.054,.309,new T.TorusGeometry(.084,.023,4,10),white)
        f.ball(pos,cap-.054,.306,.045,.044,.036,pale)
      }
    }
    const x=c+side*1.53,y=f.grade(x)
    const ledge=deck-.855
    box(x,(b+y+.441)/2,.656,.767,b-y+.593,.767,pale)
    f.column(x,b+.589,.656,.315,.394,.171,white,16)
    f.column(x,(ledge+b+.666)/2,.656,.251,.298,ledge-b-.666,white,18)
    f.column(x,ledge+.048,.656,.347,.262,.151,white,16)
    box(x,ledge+.176,.656,.769,.147,.805,pale)
    box(x,ledge+.289,.656,.84,.091,.883,pale)
    protect(w,f,x,.65,.761,.781)
    box(x,deck+.536,1.034,.395,.864,.413,pale)
    box(x,deck+.566,.583,.255,.895,1.002,pale)
  }
  box(c,deck-.292,.572,3.883,.486,1.17,stone)
  drip(f,c,deck-.014,4.27,1.364)
  for(let i=0;i<10;i++)f.solid(c+(i-4.5)*.266,deck+.136,1.033,spindle,pale)
  box(c,deck+.092,1.027,3.213,.125,.242,pale)
  box(c,deck+.906,1.042,3.433,.171,.344,pale)
  drip(f,c,deck+1.052,3.652,1.304)
  const sign=c-2.485
  box(sign,b+2.339,.191,.698,.671,.094,wood)
  box(sign,b+2.339,.242,.611,.585,.018,brass)
  label(w,f,6,sign,b+2.211,.255,.548,.161)
  label(w,f,3,sign,b+2.441,.256,.583,.134)
  for(const s of sides){
    const x=c+s*5.769
    box(x,deck-.614,.149,.35,.21,.073,wood)
    surround(f,x,deck-.721,.177,.357,.221,.049,.061,pale)
    for(const a of sides)box(x,deck-.612,.212,.394,.037,.034,ivory,.53*a)
  }
  const tympanum=new T.Shape([v(-2.636,0),v(0,1.058),v(2.636,0)])
  f.solid(c,top+.024,-.154,new T.ExtrudeGeometry(tympanum,{depth:.432,bevelEnabled:false}),cream)
  for(const s of sides){
    box(c+s*1.321,top+.577,.143,2.93,.216,.589,pale,-s*.383)
    box(c+s*1.321,top+.721,.146,2.966,.097,.669,white,-s*.383)
  }
  ensign(w,f,c,top)
}

// The same opening cuts the structural shell and pale stone facing.
export const sphinxOpening=[52.287,2.225,1.974,3.414]
export const casaOpening=[68.615,1.446,2.314,3.397]
function sphinx(w,f,top){
  const {box}=f,l=46,r=54.7,centre=(l+r)/2,[x,B,D,H]=sphinxOpening,b=f.grade(x)
  for(const [a,c,h] of [[l,x-B/2,b-.351],[x-B/2,x+B/2,b+H],[x+B/2,r,b-.351]])
    block(f,a,c,h,top-h-.012,pale,.102)
  drip(f,centre,top-.427,r-l,.318)
  drip(f,centre,top-.198,r-l+.021,.457)
  drip(f,centre,top+.149,r-l+.081,.481)
  box(centre,top+.031,.016,r-l,.311,.31,stone)
  // The open ironwork at the bottom of the stack is visible on the
  // uphill edge of the Casa Gaspe photograph.
  for(const a of [48.368,52.265]){
    for(let j=0;j<2;j++){
      const y=b+4.754+j*3.167
      box(a,y-.076,.51,3.225,.194,1.037,pale)
      for(const s of sides)corbel(f,a+s*1.227,y-.15,.912,.263)
      ironRail(f,a,y+.023,.933,3.063,.924,green)
      for(const s of sides){
        const pos=a+s*.686
        box(pos,y+1.292,.126,1.116,2.521,.087,green)
        surface(f,casa([490,428,545,397,548,564,494,599]),pos,y+.163,.177,.986,2.211)
        box(pos,y+1.418,.195,1.057,.042,.052,trim)
        box(pos,y+.689,.195,1.057,.04,.052,trim)
        box(pos,y+1.319,.193,.046,2.384,.061,green)
      }
    }
    gallery(f,a,b+11.104,3.02,.982,4,'plain',2.665)
    gallery(f,a,b+14.449,3.028,.987,4,'green',2.72)
    for(const h of [b+13.671,b+17.059]){
      box(a,h,1.18,3.176,.038,.523,0x756852,0,.297)
      for(let j=-7;j<=7;j++)f.ball(a+j*.209,h-.082,1.43,.116,.077,.022,0x756852,5)
    }
  }
  const shut=48.086,y=f.grade(shut)
  box(shut,y+1.712,.149,3.72,3.53,.166,0xaaa69b)
  for(let i=0;i<38;i++)box(shut,y+.138+i*.084,.228,3.565,.074,.063,i%3?0xd2cec1:0xcac7b9)
  surround(f,shut,y+.057,.209,3.664,3.249,.127,.169,0x8d8a84)
  box(shut,y+3.438,.303,3.888,.269,.422,0x817b6b)
  box(shut,y+3.291,.326,3.845,.033,.414,0x504a40)
  box(shut,y+.684,.264,.493,.067,.07,iron)
  protect(w,f,shut,.196,3.83,.291)

  // No. 232. The arched double leaves fold back against the wall.
  // Each leaf rises towards its free edge, mirroring half the arch.
  const oak=0x915732,edge=0x613821,lightOak=0xb0794c,steel=0xb6b3aa
  const spring=b+H-.224,R=B/2
  const spandrel=new T.Shape()
  spandrel.moveTo(-R,.225);spandrel.lineTo(-R,0)
  spandrel.absellipse(0,0,R,.224,PI,0,true,0)
  spandrel.lineTo(R,.225);spandrel.closePath()
  f.solid(x,spring,-.276,new T.ExtrudeGeometry(spandrel,{depth:.369,bevelEnabled:false,curveSegments:16}),stone)
  arch(f,x,spring,.085,R,.172,.06,pale,.224)
  arch(f,x,spring,-.193,R-.063,.074,.291,edge,.157)
  key(f,x,b+H,.069,.315,.195,stone)
  for(const side of sides){
    const a=x+side*(R+.542),bottom=f.grade(a)+.062
    const ht=spring-bottom
    box(x+side*(R-.019),b+1.632,-D/2,.041,3.237,D,stone)
    box(x+side*(R-.038),b+1.631,-.047,.074,3.183,.308,edge)
    for(let j=0;j<5;j++)box(x+side*(R-.049),b+.23+j*.251,-D/2,.022,.246,D-.012,ivory)
    box(a,bottom+ht/2,.154,1.05,ht,.103,oak)
    const cap=new T.Shape([v(-side*.525,-.004),v(side*.525,-.004),v(side*.525,.209)])
    cap.quadraticCurveTo(side*.032,.193,-side*.525,0);cap.closePath()
    f.solid(a,spring,.102,new T.ExtrudeGeometry(cap,{depth:.105,bevelEnabled:false,curveSegments:8}),oak)
    for(const k of sides)box(a+k*.463,bottom+ht*.5,.212,.118,ht,.047,oak)
    for(const h of [.238,1.183,2.32])box(a,bottom+h,.216,1.02,.137,.058,oak)
    box(a,spring-.372,.212,.526,.495,.035,0x402619)
    surround(f,a,spring-.6,.237,.531,.46,.064,.069,lightOak)
    for(let i=0;i<8;i++)box(a,spring-.558+i*.054,.236,.488,.028,.056,edge,0,.352)
    box(a,spring+.034,.229,.887,.028,.049,lightOak,side*.195)
    surround(f,a,bottom+.358,.212,.78,1.837,.036,.031,edge)
    if(side<0){
      box(a,bottom+1.18,.332,.837,.064,.326,lightOak)
      for(const [h,t,c] of [[1.56,.269,ivory],[1.964,.211,0xf3efef],[.726,.377,0x382a27]]){
        box(a,bottom+h,.256,.413,t,.017,c)
        for(let j=-2;j<=2;j++)box(a,bottom+h+j*.027,.268,j?.289:.355,.009,.008,j?0x88786d:0xb55438)
      }
      box(a+.229,spring+.266,.154,.262,.174,.133,0x982322)
      box(a+.229,spring+.291,.222,.217,.094,.027,0xdc2831)
    }else sphinxMenu(f,a,bottom+.085)
    protect(w,f,a,.168,1.067,side<0?.542:.326)
  }
  // Illuminated hanging cream panel above the serving hatch.
  box(x,b+2.844,-.211,1.988,.644,.185,0xab9a74)
  box(x,b+2.844,-.113,1.952,.611,.027,new T.MeshStandardMaterial({
    color:0xfff9de,emissive:0xfff6c1,emissiveIntensity:.42,roughness:.47,name:'Sphinx · lightbox'}))
  for(const t of sides)box(x+t*.702,b+3.242,-.207,.009,.217,.009,iron)
  label(w,f,0,x,b+2.696,-.092,4.143,.414)
  label(w,f,1,x,b+2.574,-.092,1.033,.117)
  // A short tiled reveal opens to the serving counter, shelves and chiller.
  box(x,b+.043,-D/2,B,.133,D,0xcab99a)
  box(x,b+.021,.103,B,.124,.224,stone)
  box(x,b+H-.05,-D/2,B,.102,D,0x938568)
  box(x,b+H/2,-D+.024,B,H,.058,0x908b6c)
  box(x,b+2.382,-1.64,.516,.033,.105,0xfff8cf)
  box(x-.729,b+1.17,-1.55,.517,2.126,.524,0x742525)
  box(x-.724,b+1.136,-1.278,.452,1.853,.035,0x262a24)
  for(let j=0;j<4;j++){
    const y=b+1.081+j*.224
    box(x-.722,y,-1.239,.454,.026,.109,steel)
    for(let k=-1;k<=1;k++)f.column(x-.72+k*.127,y+.098,-1.234,.042,.047,.158,[0x883229,0xd0b983,0x445c48][(j+1+k)%3],7)
  }
  glass(w,f,x-.729,b+.221,-1.164,.455,1.786)
  box(x+.18,b+1.164,-1.691,1.223,.791,.489,0x40443b)
  box(x+.366,b+1.702,-1.594,.446,.285,.282,ivory)
  box(x+.328,b+1.702,-1.444,.303,.224,.024,0x1c201d)
  box(x+.781,b+1.806,-1.323,.325,.648,.466,0x3b302b)
  box(x+.898,b+1.803,-1.086,.087,.593,.077,0x972c24)
  for(const j of [0,1]){
    box(x+.899,b+1.797+j*.294,-.747,.35,.038,.526,ivory)
    for(let k=0;k<3;k++)f.column(x+.793+k*.099,b+1.89+j*.294,-.588,.046,.047,.145,[0xc49a46,0x527983,0x91372a][k],9)
  }
  sphinxCase(w,f,x,b)
}

function sphinxMenu(f,x,y){
  f.box(x,y+1.135,.258,.898,2.27,.026,0xf5f4ef)
  if(typeof document==='undefined')return
  const canvas=document.createElement('canvas')
  canvas.width=384;canvas.height=1024
  const c=canvas.getContext('2d')
  c.textAlign='center';c.textBaseline='middle'
  c.fillStyle='#f4f3ef';c.fillRect(0,0,384,1024)
  c.fillStyle='#2c2829';c.font='bold 82px Georgia,serif';c.fillText('sphinx',192,51,354)
  c.font='bold 24px Arial,sans-serif';c.fillText('Pastizzeria',192,99)
  const rows=['Pastizzi Rikotta','Pastizzi Pizelli','Qassatat Rikotta','Qassatat Pizelli','Qassatat Spinaci',
    'Meat Pies','Chicken Pies','Ham & Cheese','Bacon Puff','Closed Pizza','Pizza Olives','Pizza Capri',
    'Wudy Roll','Beef Roll','Arancini','Macaroni','Ross','Tortellini','Imqaret','Croissants',
    '','COLD DRINKS','Juices','Soft Drinks','Water','Energy Drinks']
  c.font='bold 30px Arial,sans-serif'
  rows.forEach((text,i)=>c.fillText(text,192,147+33.84*i,358))
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  f.solid(x,y+1.135,.274,new T.PlaneGeometry(.883,2.254),new T.MeshStandardMaterial({map,name:'Sphinx · door menu'}))
}

function sphinxCase(w,f,x,b){
  const {box}=f,steel=0xbebbb4,satin=0x848480
  const a=x+.027
  box(a,b+.391,-.57,1.86,.568,.641,0x79746b)
  for(let i=0;i<3;i++)box(a,b+.178+.162*i,-.233,1.82,.035,.038,steel)
  box(a,b+.657,-.244,1.86,.141,.076,steel)
  for(const s of sides)box(a+s*.917,b+.882,-.229,.043,1.524,.068,satin)
  for(let j=0;j<3;j++){
    const y=b+.745+j*.313,d=-.272-j*.06
    box(a,y,d-.297,1.79,.033,.598,satin)
    box(a,y,d,1.801,.047,.024,steel)
    for(let k=0;k<6;k++){
      const u=a+(k-2.5)*.293
      if(!j&&k>0){
        box(u,y+.047,d-.271,.282,.049,.489,0xbf7838)
        box(u,y+.08,d-.263,.265,.023,.458,0xe5b765)
        for(let h=0;h<4;h++)f.column(u+Math.sin(h*7+k*3)*.063,y+.096,d-.103-h*.103,.039,.045,.008,h%3?0xb95527:0x843420,7)
      }else{
        if(!j||j===1&&k===0)surface(f,'pastizzi',u,y+.016,d-.455,.288,.17)
        for(let h=0;h<2;h++){
          const p=d-.108-h*.164
          f.ball(u,y+.076,p,.127,.058,k%2?.083:.068,[0xd88a37,0xeabe75,0xca7837,0xdb9d54][(k+j+h)%4],7)
          for(let n=-1;n<=1;n++)box(u+n*.061,y+.128,p,.016,.012,.083,0xf2cc88,.08*n)
        }
      }
      if(j===1){
        box(u,y-.019,d+.022,.205,.078,.011,ivory)
        label(w,f,11+k,u,y-.039,d+.029,.205,.044)
      }
    }
  }
  box(a,b+1.642,-.574,1.881,.046,.712,steel)
  box(a,b+1.607,-.363,1.677,.027,.057,0xffebac)
  glass(w,f,a,b+.728,-.189,1.818,.891)
}

function gaspe(w,f,top){
  const {box}=f,l=54.7,r=63.865,x=58.496,b=f.grade(60.686),deck=b+4.964
  block(f,l,r,b-.613,top-b+.607,stone,.087)
  block(f,l+.013,r-.395,b-.519,5.371,0xe6d1a9,.117)
  block(f,l+.033,r-.799,deck-.022,top-deck+.013,pale,.105)
  drip(f,(l+r)/2,top-.287,r-l,.326)
  drip(f,(l+r)/2,top-.083,r-l+.137,.479)
  const shop=56.915,y=f.grade(shop)
  // One steel assembly sub-divided into the original roller, faded
  // lettering, weathered uprights and the notices on the right jamb.
  const grey=0x989792
  box(shop,y+1.876,.145,4.194,3.881,.142,grey)
  box(shop,y+1.53,.197,3.322,2.954,.109,iron)
  surface(f,casa([143,1195,482,1150,479,1603,151,1590]),shop,y+.18,.261,3.245,2.738)
  for(let i=0;i<24;i++)box(shop,y+.225+i*.116,.265,3.256,.009,.013,0x222526)
  for(const s of sides){
    const a=shop+1.834*s
    box(a,y+1.734,.243,.428,3.553,.176,grey)
    const face=s===1?casa([500,1155,553,1145,563,1613,494,1608]):
      casa([70,1180,101,1180,105,1497,51,1491])
    surface(f,face,a,y+.071,.339,.414,2.908)
    box(a-s*.199,y+1.54,.344,.036,2.849,.029,0xc6c1b8)
    box(a,y+3.365,.435,.042,.045,.327,iron)
    box(a,y+3.381,.602,.073,.33,.15,ivory,-s*.461)
  }
  surface(f,casa([110,1090,489,998,491,1095,106,1159]),shop,y+3.027,.325,3.346,.612)
  box(shop,y+2.989,.329,3.551,.138,.16,0xc2bdaf)
  box(shop,y+2.907,.329,3.617,.041,.213,grey)
  box(shop,y+.092,.222,3.513,.253,.409,pale)
  box(shop,y+3.729,.396,4.277,.161,.349,iron)
  const roller=new T.CylinderGeometry(.105,.105,4.183,12).rotateZ(PI/2)
  f.solid(shop,y+3.762,.643,roller,0xb9a78f)
  box(shop,y+3.643,.66,4.171,.072,.183,ivory)
  protect(w,f,shop,.168,4.299,.387)
  const ent=60.686,base=b+.112,spring=base+2.895
  box(ent,b+1.572,.145,1.633,3.056,.12,dark)
  surface(f,casa([700,1185,874,1170,916,1695,712,1695]),ent,base,.218,1.514,2.875)
  box(ent,b+1.545,.238,.038,2.869,.067,dark)
  box(ent,spring-.015,.252,1.633,.131,.116,green)
  // Lettering follows the arch on the photographed stone tablet.
  surface(f,casa([611,981,948,900,968,1130,600,1165]),ent,spring+.032,.179,2.464,1.327)
  fan(f,ent,spring,.198,.777,iron)
  arch(f,ent,spring,.203,.778,.051,.082,pale)
  for(const s of sides){
    const a=ent+s*.987
    box(a,b+1.473,.192,.382,3.139,.215,stone)
    for(let i=-1;i<=1;i++)box(a+.094*i,b+1.525,.321,.081,2.882,.063,i===0?stone:pale)
    box(a,b+.158,.232,.463,.463,.279,pale)
    box(a,spring+.026,.251,.611,.153,.442,pale)
    const p=new T.Shape([v(-.293,0),v(.293,0),v(0,.211)])
    f.solid(a,spring+.105,.104,new T.ExtrudeGeometry(p,{depth:.317,bevelEnabled:false}),stone)
    f.ball(ent+s*.429,b+1.772,.303,.068,.067,.062,brass,10)
  }
  const plaque=62.646
  box(plaque,b+2.502,.148,1.109,.605,.086,wood)
  surface(f,casa([1017,1205,1191,1188,1205,1287,1029,1308]),plaque,b+2.219,.202,1.083,.572)
  box(ent-1.009,b+1.817,.381,.154,.305,.11,0x575552)
  box(ent-1.009,b+1.857,.444,.124,.146,.02,iron)
  box(ent-1.009,b+1.732,.444,.096,.036,.022,ivory)
  label(w,f,4,ent-.984,b+2.486,.368,.648,.148)
  drip(f,ent,spring+1.317,2.528,.413)
  box(ent,b+.037,.21,1.714,.14,.418,stone)
  protect(w,f,ent,.213,2.368,.449)

  gallery(f,x,deck,7.383,1.038,8,'green',3.157)
  const terrace=deck+3.277
  for(const a of [x-2.385,x,x+2.385])opening(f,a,terrace+.094,1.166,2.405,a===x)
  ironRail(f,x,terrace,1.082,7.44,1.119,0x2f594e)
  for(let i=0;i<22;i++){
    const point=x-3.491+i*.331
    f.solid(point,terrace+.558,1.112,new T.TorusGeometry(.131,.011,3,12).scale(1,2.04,1),trim)
  }
  for(let i=0;i<=3;i++){
    const a=x-3.425+i*2.28
    box(a,terrace+1.65,1.072,.023,2.742,.024,trim)
    box(a,terrace+2.81,.569,.032,.03,1.072,iron,0,-.293)
    f.solid(a,terrace+2.967,1.062,new T.TorusGeometry(.058,.015,4,9),green)
  }
  gallery(f,x,terrace+3.607,7.263,1.037,8,'green',2.934)
  for(const a of [x-2.328,x,x+2.328])opening(f,a,top-2.736,1.133,1.874,a<x)
  for(const a of [55.421,57.096,60.902]){
    box(a,deck-.368,.669,.094,.244,.106,iron)
    box(a,deck-.523,.703,.341,.137,.306,0x65676b,0,.173)
    box(a,deck-.59,.706,.291,.045,.234,0xffedbe,0,.173)
  }
  // Drain and utility runs continue past the upper return of the gallery.
  for(const [a,z] of [[62.265,.149],[63.387,.143],[63.737,.127]]){
    const at=deck-.763
    f.column(a,(at+top)/2,z,.021,.021,top-at,0x433a32,6)
    for(let i=0;i<5;i++)box(a,at+.454+2.88*i,z,.085,.033,.079,iron)
  }
  box(63.387,deck+.123,.207,.52,.421,.267,0xaaa394)
  box(63.387,deck+.296,.207,.572,.055,.293,0x898173)
  box(62.846,deck-.774,.135,1.318,.034,.041,iron,.037)
  box(63.582,deck-.943,.163,.494,.032,.035,iron,-.686)
  f.column(63.776,b+1.826,.18,.037,.039,4.302,0x666362,7)
}

// Buildings of Malta, VAL 758 + 759. The battered fitting uphill of 229
// is a single shop with locked side shutters, not another Casa Gaspe roller.
function boardedPaint(){
  if(typeof document==='undefined')return 0x3b4d46
  const canvas=document.createElement('canvas')
  canvas.width=512;canvas.height=640
  const g=canvas.getContext('2d')
  let seed=229
  const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  g.fillStyle='#404f4b';g.fillRect(0,0,512,640)
  for(let i=0;i<2200;i++){
    g.fillStyle=i%2?'rgba(34,47,38,.09)':'rgba(185,172,151,.055)'
    g.fillRect(r()*512,r()*640,1+6*r(),4+r()*97)
  }
  // Fine, irregular nicks concentrated at the edges and along the foot.
  for(let i=0;i<490;i++){
    const u=r(),x=512*(i%4?u:(i%8?u*u*.13:1-u*u*.13)),y=641*(1-r()**2)
    for(let j=0;j<7;j++){
      g.fillStyle=['#262d29','#8e8171','#a9957f','#708079'][j%4]
      g.fillRect(x+15*r(),y+12*r(),r()*3.9,r()*4.5)
    }
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
  return new T.MeshStandardMaterial({map,roughness:.88,name:'229 · worn timber shutters'})
}

// Low, four-light gallery sitting directly over the shop cornice. Its
// moulded apron has a wide centre boss and two almost square outer panels.
function oldCase(w,f,x,y){
  const {box}=f,b=2.913,d=.779,paint=0x354a43,rim=0x536159,lip=0x243a34
  box(x,y+1.025,d*.5,b,2.05,d-.097,paint)
  for(const s of sides){
    box(x+s*(b/2-.024),y+1.036,d/2,.064,2.081,d,rim)
    box(x+s*(b/2+.014),y+1.436,d*.498,.019,1.077,d-.187,'glass')
  }
  for(const [bottom,h,w,z,m]of [[.022,.075,.086,.118,lip],[.11,.044,.051,.068,rim],
    [.793,.066,.119,.095,lip],[.851,.056,.092,.111,rim],[1.716,.063,.014,.054,paint],
    [2.043,.105,.069,.081,paint],[2.143,.058,.207,.145,rim],[2.187,.034,.32,.192,lip]]){
    box(x,y+bottom,(d+z)/2,b+w,h,d+z,m)
  }
  for(const [a,W]of [[-.989,.491],[0,1.273],[.989,.491]]){
    const u=x+a
    surround(f,u,y+.217,d-.014,W+.084,.489,.059,.154,lip)
    surround(f,u,y+.223,d+.051,W+.048,.464,.04,.073,rim)
    const g=new T.BufferGeometry(),vtx=[]
    const points=[[-W/2,-.187],[W/2,-.187],[W/2,.187],[-W/2,.187]]
    for(let k=0;k<4;k++)vtx.push(...points[k],0,...points[(k+1)%4],0,0,0,.076)
    g.setAttribute('position',new T.Float32BufferAttribute(vtx,3));g.computeVertexNormals()
    f.solid(u,y+.457,d+.03,g,0x40554e)
  }
  for(let j=0;j<4;j++){
    const a=x+(j-1.5)*b/4
    surface(f,casa(j===1?[503,438,538,423,540,548,507,565]:[212,581,253,555,254,706,213,733]),a,y+.919,d-.025,.636,.765)
    glass(w,f,a,y+.932,d-.012,.591,.745)
    box(a,y+1.874,d-.029,.63,.265,.036,j%2?0xc4c1b9:0xbdbdb1)
    surround(f,a,y+.915,d+.008,.637,.79,.052,.092,paint)
    surround(f,a,y+.958,d+.021,.565,.711,.024,.098,rim)
    surround(f,a,y+1.749,d+.011,.631,.263,.035,.094,rim)
    box(a+.315,y+1.306,d+.063,.02,.18,.032,iron)
  }
  for(let i=-2;i<=2;i++)box(x+i*b/4,y+1.476,d+.041,.042,1.21,.109,paint)
}

function lockedShop(w,f){
  const {box}=f,x=65.977,b=f.grade(x),paint=boardedPaint(),rim=0x374640,lead=0x383b36,
    worn=0x907d66,rust=0x624c3b,depth=.377
  // The three boarded panels have visibly different lower repairs. The centre
  // is patched in red ply, with two missing pieces and a strip of split wood.
  box(x,b+1.622,.186,3.026,3.206,.31,0x242925)
  for(const [a,size]of [[-1.122,.661],[-.045,1.355],[1.081,.751]]){
    const u=x+a
    box(u,b+2.025,depth,size,2.358,.062,paint)
    const count=size>1?7:4
    for(let i=1;i<count;i++)box(u+size*(i/count-.5),b+2.046,depth+.032,.007,2.206,.006,0x37443f)
    box(u,b+.928,.422,size,.046,.047,rim)
    box(u,b+.897,.418,size-.043,.012,.034,worn)
  }
  for(const a of [-1.489,-.762,.663,1.488]){
    box(x+a,b+1.65,.418,.076,3.24,.108,rim)
    box(x+a-.029,b+1.66,.478,.009,3.12,.009,0x505f58)
    box(x+a,b+3.126,.481,.099,.219,.046,lead)
    box(x+a,b+3.168,.509,.069,.121,.028,rim,PI/4)
  }
  box(x+1.077,b+.464,.367,.734,.772,.083,paint)
  for(const side of sides)for(let j=0;j<5;j++)
    box(x+1.077+side*.253,b+.16+j*.038,.421,.132,.015,.026,lead)
  box(x-1.128,b+.451,.352,.599,.83,.059,worn)
  for(let j=0;j<7;j++)box(x-1.144,b+.159+j*.061,.392,.324,.046,.063,j%2?0x847361:0x716552)
  for(const s of sides)box(x-1.129+s*.207,b+.411,.422,.112,.667,.044,0x958978)
  box(x-1.129,b+.754,.403,.62,.149,.044,paint)
  box(x-.047,b+.533,.37,1.291,.499,.022,0x70453d)
  for(const [a,t,h]of [[-.635,.08,.64],[-.283,.044,.717],[.182,.049,.635],[.499,.179,.644]])
    box(x+a,b+.454,.41,t,h,.054,0x918678)
  box(x-.058,b+.779,.413,1.318,.112,.066,0xa3927e,-.019)
  for(let i=0;i<7;i++)box(x+.268+i*.047,b+.699-i*.006,.428,.049,.081+i*.013,.051,i%2?worn:0x988671,.091)
  box(x-.046,b+.123,.413,1.29,.148,.041,rim)
  // One continuous, rusty lock bar. The hasp hangs off-centre on the left.
  box(x,b+1.469,.495,3.074,.048,.043,rust,-.012)
  for(const a of [-1.413,-.776,-.622,.679,1.405])
    f.ball(x+a,b+1.469-a*.012,.524,.014,.014,.011,iron,6)
  box(x-.703,b+1.367,.524,.152,.033,.041,0x7d7364)
  f.solid(x-.655,b+1.329,.546,new T.TorusGeometry(.033,.008,4,10),iron)
  box(x-.655,b+1.294,.549,.074,.068,.039,0x95816a)
  box(x-1.115,b+1.781,.421,.288,.284,.014,ivory)
  box(x-1.115,b+1.781,.432,.274,.267,.012,iron)
  for(let j=0;j<4;j++)box(x-1.117,b+1.888-.022*j,.441,.239-j*.021,.009,.004,ivory)
  f.ball(x-1.064,b+1.734,.443,.048,.06,.009,0x8d7353,6)
  // Narrow scrolled brackets and a stepped cornice with traces of red paint.
  box(x,b+3.433,.25,3.037,.427,.391,rim)
  for(const [y,z,d,c]of [[3.23,.047,.527,rim],[3.597,.083,.566,lead],[3.68,.074,.632,rim],
    [3.738,.042,.709,lead],[3.785,.038,.762,rim]])box(x,b+y,d/2,3.056+(d-.5)*.66,z,d,c)
  box(x-.517,b+3.721,.36+.334,.032,.016,.056,0x873a2c)
  for(const a of [-1.45,-.76,.668,1.452]){
    const u=x+a
    const contour=new T.Shape()
    contour.moveTo(0,0);contour.lineTo(.187,0)
    contour.bezierCurveTo(.231,-.134,.021,-.168,.112,-.246)
    contour.lineTo(.127,-.304);contour.lineTo(0,-.304);contour.closePath()
    f.solid(u+.049,b+3.574,.432,new T.ExtrudeGeometry(contour,{depth:.098,bevelEnabled:false,curveSegments:6}).rotateY(-PI/2),0x43524b)
    f.solid(u,b+3.349,.548,new T.TorusGeometry(.043,.011,4,10).rotateY(PI/2),rim)
    box(u,b+3.812,.551,.047,.093,.454,lead)
  }
  oldCase(w,f,x,b+3.891)
  // The grate is flush to the sloping pavement rather than the level sill.
  const fall=Math.atan2(f.grade(x+1)-f.grade(x-1),2)
  const pavement=w.ground(...f.at(x,.741))
  box(x,pavement+.013,.741,2.171,.021,.519,iron,fall)
  for(let k=-16;k<=16;k++)box(x+k*.064,pavement+.031+k*.064*Math.tan(fall),.741,.025,.024,.516,0x736d62,fall)
  protect(w,f,x,.227,3.065,.564)
}

// Rotate complete leaves about real pintles. Fold the right leaf farther
// into the entrance, exposing the rear half-landing between the stiles.
function entrance229(w,f){
  const [x,W,D,H]=casaOpening,b=f.grade(x),{box}=f
  const leaf=0x17352f,edge=0x30463e,black=0x221e1a,brushed=0x948978
  box(x,b+.058,-D/2,W,.197,D,0x817c72)
  box(x,b+.078,.112,W,.179,.357,pale)
  for(let i=0;i<5;i++)for(let j=-1;j<=1;j++)box(x+j*.457,b+.161,-.237-i*.432,.452,.013,.425,(i+j)%2?0x55534e:0xb5a899)
  box(x,b+H-.044,-D/2,W,.086,D,0x84735d)
  box(x,b+1.694,-D+.037,W,H,.071,0x4a4031)
  for(let j=0;j<4;j++){
    box(x,b+.235+j*.117,-1.289-.256*j,1.281,.137,.263,0x695c4c)
    box(x,b+.311+j*.117,-1.278-.256*j,1.302,.023,.269,0xad967b)
  }
  box(x,b+1.466,-D+.085,1.14,1.573,.067,0x30221a)
  box(x,b+2.362,-D+.121,1.246,.164,.166,0x4b3726)
  box(x,b+2.631,-D+.099,1.104,.305,.041,0x868679)
  for(const side of sides){
    const u=x+side*W/2
    box(u-side*.017,b+1.714,-D/2,.05,H,D,0xc6b99f)
    box(u-side*.041,b+1.51,-.056,.08,2.92,.196,black)
    box(u+side*.107,b+1.626,.099,.225,3.59,.098,pale)
    box(u+side*.107,b+.217,.147,.227,.673,.075,0xa39d91)
    box(u-side*.086,b+1.127,-1.622,.041,.039,1.21,0x806749,0,.425)
    const angle=-side*(side<0?1.019:1.289),cs=Math.cos(angle),sn=Math.sin(angle)
    const pos=(t,z)=>[u-side*.077-side*t*cs+z*sn,-.128+side*t*sn+z*cs]
    const panel=(t,h,d,r,hgt,z,m)=>{
      const [aa,dd]=pos(t,d)
      f.solid(aa,b+h,dd,new T.BoxGeometry(r,hgt,z).rotateY(angle),m)
    }
    panel(.326,1.557,0,.661,2.78,.079,leaf)
    panel(.326,.415,.038,.651,.495,.036,0x142d27)
    for(const [h,height]of [[.995,.493],[1.853,.972],[2.628,.392]]){
      panel(.326,h,.05,.421,height-.024,.026,0x0f2724)
      panel(.326,h,.069,.333,height-.122,.026,leaf)
      for(const s of sides){
        panel(.326+s*.235,h,.057,.055,height+.066,.051,edge)
        panel(.326,h+height*.5*s,.057,.467,.048,.054,edge)
        panel(.326+s*.181,h,.071,.023,height-.081,.036,0x2d4a42)
      }
    }
    const [kx,kd]=pos(.5,.121)
    f.ball(kx,b+1.813,kd,.053,.055,.053,brushed,10)
    if(side<0){
      panel(.33,1.306,.09,.303,.071,.04,brushed)
      panel(.33,1.306,.112,.225,.032,.015,black)
    }
  }
  // Low rectangular transom with paired diamonds, ovals and a small rosette.
  box(x,b+3.178,-.232,W,.474,.081,0x211e1c)
  surround(f,x,b+2.981,-.014,W-.066,.376,.058,.121,leaf)
  for(const side of sides){
    for(const s of sides)for(const j of [0,1])
      box(x+side*.311,b+3.166+s*(.084-j*.025),.044,.635,.013,.024,0x584b3c,-s*side*(.253-j*.075))
    for(let k=0;k<4;k++){
      const g=new T.TorusGeometry(.061,.009,4,12).scale(1.21,.795,1)
      f.solid(x+side*(.105+k*.149),b+3.166,.037,g,0x594e3e)
    }
  }
  for(let k=0;k<8;k++){
    const a=PI*k/4
    f.solid(x+.057*Math.cos(a),b+3.166+.057*Math.sin(a),.069,
      new T.TorusGeometry(.039,.007,4,9).scale(1,.59,1).rotateZ(a),0x75654e)
  }
  box(x,b+3.516,.097,W+.449,.239,.119,pale)
  box(x,b+3.507,.169,.23,.132,.028,0x2c3643)
  surround(f,x,b+3.449,.186,.214,.115,.007,.007,ivory)
  label(w,f,5,x,b+3.443,.193,.465,.127)
  protect(w,f,x,.097,W+.36,.215)
}

function endHouse(w,f,top){
  const {box}=f,l=63.865,r=f.L,c=(l+r)/2,b=f.grade(c)
  const [u,width,,h]=casaOpening,bottom=f.grade(r)-.365
  for(const [a,z,y]of [[l,u-width/2,bottom],[u-width/2,u+width/2,f.grade(u)+h],[u+width/2,r,bottom]])
    block(f,a,z,y,top-y-.003,'dark',.103)
  // The ochre exposed wall in the background appears on both dated views.
  surface(f,casa([1144,337,1265,294,1275,672,1180,694]),u+.043,b+3.61,.098,2.307,3.462)
  surface(f,casa([1135,313,1235,301,1269,579,1170,614]),64.281,b+.36,.099,.796,4.901)
  for(const y of [b+4.974,b+9.922,top-.374,top-.143]){
    const start=y===b+4.974?69.902:l
    drip(f,(start+r)/2,y,r-start,y>top-.5?.376:.223)
  }
  lockedShop(w,f)
  entrance229(w,f)
  // The wire coil and pale conduit turn the seam at the left edge.
  for(let j=0;j<4;j++)f.solid(64.252,b+3.866,.226+j*.02,
    new T.TorusGeometry(.157+j*.012,.009,4,19).scale(.968,1.174,1),0xbeb7a6)
  box(64.137,b+4.113,.225,.223,.109,.278,0xd6cdbe,0,.331)
  box(64.137,b+4.056,.358,.167,.084,.04,0x413e37,0,.331)
  f.column(67.547,b+3.629,.162,.016,.016,7.209,0xd1cbbc,6)
  for(let i=0;i<6;i++)box(67.544,b+.486+i*1.137,.17,.056,.022,.043,0x827d6d)
  box(68.675,b+3.671,.138,2.249,.023,.031,0x867c6c,.019)
  // The farther opening and upper tiers are outside the shop photograph.
  const a=c+3.082,base=f.grade(a)
  box(a,base+2.077,.146,2.205,3.638,.112,wood)
  surface(f,casa([145,1190,478,1156,479,1603,157,1583]),a,base+.137,.212,2.016,3.728)
  surround(f,a,base+.158,.202,2.263,3.802,.231,.177,stone)
  box(a,base+3.988,.294,2.594,.163,.518,wood)
  drip(f,a,base+4.155,2.738,.591,stone)
  protect(w,f,a,.142,2.541,.324)
  opening(f,a,b+5.742,1.337,2.531,true)
  for(const s of sides)for(const y of [b+10.702,top-3.672])
    opening(f,c+s*3.082,y,1.337,2.531,false)
  for(const y of [b+6.768,b+10.45]){
    opening(f,c,y+.079,1.668,2.864,y<b+8)
    box(c,y-.069,.505,3.073,.162,1.074,pale)
    for(const s of sides)corbel(f,c+s*1.063,y-.175,.922)
    ironRail(f,c,y+.026,.983,2.947,.974)
  }
  gallery(f,c,top-4.058,3.402,.979,5,'plain',3.054)
  box(r-.997,b+4.741,.184,1.647,.393,.121,ivory)
  label(w,f,7,r-.997,b+4.563,.252,1.53,.345)
}

export function republicBank(w,f,top){
  bank(w,f,top)
  houses237(w,f,top)
  ministry(w,f,top)
  sphinx(w,f,top)
  gaspe(w,f,top)
  endHouse(w,f,top)
}
