import * as T from 'three'
import {sheet} from './republic.js'
import {surface,glass} from './storefront.js'

// Looking at the buildings, St Christopher is on the left. u increases uphill
// towards Archbishop St. See planning/republic-lombard.md for survey and credits.
const W='lb-wing', C='lb-portico', S='lb-bank', P='lb-portal'
const heights={[W]:825,[C]:333,[S]:669,[P]:740}
const sides=[-1,1],light='light',stone='stone',iron='iron',brass=0xb29355
const chalk=0xe2ded0,bronze=0x372e28,pine=0x204038,ebony=0x1c2222
const arch=s=>Math.sqrt(Math.max(0,1-(2*s-1)**2))
const rect=(a,b,c,d)=>[a,b,c,b,c,d,a,d]
const from960=pts=>pts.map(v=>v*500/960)
function survey(w,f){
  const map=sheet(w,f)
  return (key,pts,u,y,d,width,h,opts={})=>map(key,pts.map((p,i)=>960*p/(i%2?heights[key]:500)),u,y,d,width,h,opts)
}
function curve(f,x,y,z,a,b,t,depth,mat,segments=16){
  const outline=new T.Shape()
  for(let i=0;i<=segments;i++){
    const q=i*Math.PI/segments
    outline[i?'lineTo':'moveTo']((a+t)*Math.cos(q),(b+t)*Math.sin(q))
  }
  for(let i=segments;i>=0;i--){
    const q=i*Math.PI/segments
    outline.lineTo(a*Math.cos(q),b*Math.sin(q))
  }
  outline.closePath()
  f.solid(x,y,z,new T.ExtrudeGeometry(outline,{depth,bevelEnabled:false}),mat)
}
function course(f,x,y,width,d,base=0){
  for(const [lift,extra,h,w,m] of [[-.129,-.125,.17,0,stone],[0,0,.122,.079,light],[.088,.038,.055,.114,stone]]){
    const reach=Math.max(.05,d+extra)
    f.box(x,y+lift,base+reach/2,width+w,h,reach,m)
  }
}
function railing(f,x,y,d,width,h,col=iron){
  for(const k of [0,.14,.942,1])f.box(x,y+k*h,d,width,k===1?.05:.026,.055,col)
  const n=Math.max(5,Math.round(width/.155))
  for(let i=0;i<=n;i++)f.box(x+width*(i/n-.5),y+h*.5,d,.024,h,.024,col)
}
function door(f,x,b,d,width,h,color){
  f.box(x,b+.5*h,d,width,h,.065,0x191b1c)
  for(const sign of sides){
    const u=x+sign*width*.247
    f.box(u,b+h/2,d+.037,width*.479,h-.047,.054,color)
    for(const [v,a] of [[.193,.26],[.657,.544]]){
      f.box(u,b+v*h,d+.065,width*.382,a*h,.029,0x131b19)
      f.box(u,b+v*h,d+.085,width*.347,a*h-.081,.037,color)
    }
    f.ball(x+sign*.105,b+1.086,d+.145,.049,.048,.064,brass)
  }
}
function lettering(w,f){
  // The restaurants and civic buildings share their lettering and table linen.
  // No business logo, photo or page capture is copied into the canvas.
  const panels=[
    ['DA PABLO','T R A T T O R I A   D I   M A R E','#9f3025','#f4dfb9','bold 106px Georgia'],
    ['MARGO’S','A U T H E N T I C   N E A P O L I T A N   P I Z Z A','#2e2a24','#d8c8aa','bold 108px Georgia'],
    ['LOMBARD','B A N K   M A L T A','#b6965e','#251f17','bold 98px Georgia'],
    ['THE MALTA CHAMBER','OF COMMERCE, ENTERPRISE AND INDUSTRY','#30292b','#eee3ca','bold 62px Georgia'],
    ['SULLIVAN','S H I P P I N G   A G E N C I E S','#222e39','#ede2c8','bold 86px Georgia'],
    ['ATM','','#273851','#eef0ec','bold 139px Arial'],
    ['67','','#f4ebd4','#29271f','bold 156px Georgia'],
    ['58','','#f4ebd4','#29271f','bold 156px Georgia'],
    ['64','','#f4ebd4','#29271f','bold 156px Georgia'],
    ['63','','#f4ebd4','#29271f','bold 156px Georgia'],
    ['Fresh Pasta','H O M E M A D E   G N O C C H I','#252b27','#e7e2c8','italic 110px Georgia'],
    ['Fresh Fish','S E A F O O D   &   O C T O P U S','#222927','#eeebdb','italic 110px Georgia'],
    ['TRIQ IR-REPUBBLIKA','','#eeebd9','#172627','bold 74px Georgia']
  ]
  if(!w.mats.lbLetters){
    const sheet=document.createElement('canvas')
    sheet.width=1024;sheet.height=3072
    const ctx=sheet.getContext('2d')
    ctx.textAlign='center';ctx.textBaseline='middle'
    panels.forEach(([line,sub,bg,fg,font],index)=>{
      const i=index+1,y=i*192
      ctx.fillStyle=bg;ctx.fillRect(0,y,1024,192)
      ctx.fillStyle=fg;ctx.strokeStyle=fg;ctx.lineWidth=i>=7&&i<=10?10:3
      ctx.strokeRect(13,y+11,998,170)
      ctx.font=font;ctx.fillText(line,512,y+(sub?73:100),942)
      if(sub){ctx.font='500 32px Arial';ctx.fillText(sub,512,y+147,924)}
    })
    for(let i=0;i<32;i++)for(let j=0;j<6;j++){
      ctx.fillStyle=['#fbf4ed','#c17a7c','#852034'][i%2+j%2]
      ctx.fillRect(i*32,2880+j*32,32,32)
    }
    const map=new T.CanvasTexture(sheet)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.lbLetters=new T.MeshStandardMaterial({name:'Lombard block signs',map,roughness:.82,side:T.DoubleSide})
  }
  return (id,u,y,d,a,b,table=false)=>{
    const g=new T.PlaneGeometry(a,b),uv=g.attributes.uv
    for(let i=0;i<4;i++){
      uv.setXY(i,table?.36*uv.getX(i):uv.getX(i),1-(id*192+1+(1-uv.getY(i))*190)/3072)
    }
    if(table)g.rotateX(-Math.PI/2)
    f.solid(u,y,d,g,'lbLetters')
  }
}

function stepped(f,w,x,b,d,width){
  const rise=Math.max(.06,b-f.grade(x))
  const n=Math.max(1,Math.ceil(rise/.174))
  for(let i=0;i<n;i++){
    const tip=d+.205*(n-i)
    f.box(x,b-(n-1-i)*rise/n-.112,tip*.5,width+.06,.216,tip,light)
  }
  w.block(...f.at(x,(d+n*.205)/2),width,d+n*.205,f.yaw)
}
function shutter(f,p,x,y,d,width,h,open=false){
  const mid=y+h*.5
  f.box(x,mid,d+.028,width+.245,h+.206,.082,light)
  f.box(x,mid,d+.083,width+.046,h+.048,.055,ebony)
  p(W,rect(203,367,275,470),x,y,d+.115,width,h,{sx:2,sy:3,gain:1.14,mirror:x%3>1.5})
  if(!open){
    f.box(x,mid,d+.137,.047,h,.054,pine)
    for(const k of [.33,.68])f.box(x,y+h*k,d+.137,width,.042,.049,pine)
  }else for(const sign of sides){
    const u=x+sign*width*.687
    f.box(u,mid,d+.16,width*.343,h,.126,pine)
    for(let i=0;i<12;i++)f.box(u,y+h*(i+.5)/12,d+.232,width*.283,h*.034,.057,0x3e5545,0,-.34)
  }
  f.box(x,y-.095,d+.133,width+.425,.163,.302,stone)
  f.box(x,y+h+.132,d+.121,width+.41,.125,.286,light)
}

// The two projecting pavilion fronts can share surveyed ornamental details.
// Model the white iron against glazing, so oblique views reveal real rail depth.
function whiteIron(f,x,y,d,width,h){
  railing(f,x,y,d,width,h,chalk)
  const n=Math.max(3,Math.round(width/.354))
  const curl=new T.TorusGeometry(.112,.015,4,9)
  for(let i=0;i<n;i++){
    const u=x+width*((i+.5)/n-.5)
    f.solid(u,y+.166,d+.025,curl,chalk)
    f.solid(u,y+h-.145,d+.025,curl,chalk)
    f.box(u,y+h/2,d+.02,.025,h,.027,chalk)
    for(const sign of sides)f.box(u+sign*.049,y+.307,d+.028,.029,.228,.025,chalk,sign*-.432)
  }
  f.box(x,y+h+.023,d,width+.064,.057,.08,ebony)
  for(const sign of sides){
    const xx=x+sign*(width/2-.025)
    for(const k of [0,h])f.box(xx,y+k,d-.292,.04,.047,.609,k?iron:chalk)
    for(let i=1;i<=4;i++)f.box(xx,y+h/2,d-i*.151,.03,h,.03,chalk)
  }
}
function pavilion(w,f,p,sign,x,width,mark,deck,top){
  const y=f.grade(x)+.125, overall=top-y,d=.474
  f.box(x,y+overall/2-.28,d/2,width,overall+.56,d,stone)
  w.block(...f.at(x,.34),width,.68,f.yaw)
  // A white fanlight in a carved field, with round portrait medallions.
  const spring=deck-2.436, sill=spring-.348
  f.box(x,(y+sill)*.5,d+.041,1.873,sill-y+.27,.118,light)
  door(f,x,y,d+.112,1.515,sill-y,0x272522)
  p(W,rect(195,761,297,824),x,sill-.79,d+.215,1.53,.775,{sx:2,sy:1,gain:1.1})
  p(W,[81,585,412,585,422,742,77,742],x,spring-.241,d+.079,width-.13,2.091,{sx:7,sy:5})
  p(W,rect(168,642,320,724),x,spring,d+.154,2.033,1.1,{sx:16,sy:5,outer:arch,gain:1.39})
  curve(f,x,spring,d+.086,1.024,1.105,.089,.117,light)
  f.box(x,spring-.028,d+.143,2.83,.122,.192,light)
  for(const s of sides){
    f.box(x+s*1.349,(sill+y)*.5,d+.063,.134,sill-y,.142,light)
    if(s<0)continue
    const xx=x+sign*1.464
    f.box(xx,y+1.545,d+.113,.613,.414,.073,bronze)
    mark(sign>0?4:5,xx,y+1.545,d+.153,.598,.379)
    if(sign>0)mark(9,x-1.15,y+1.68,d+.134,.193,.124)
  }
  stepped(f,w,x,y,d+.26,2.172)
  // The paired narrow lights sit against the outer jambs, not evenly spaced.
  course(f,x,deck-.08,width+.057,1.141)
  f.box(x,deck+.015,.784,width+.184,.164,.907,light)
  const upper=top-3.516
  p(W,[90,308,386,308,405,470,81,470],x,deck+.044,d+.01,width-.016,3.637,{sx:6,sy:4})
  for(const [delta,a,left,right] of [[-1.077,.536,132,175],[0,1.14,198,278],[1.077,.536,301,344]]){
    const u=x+delta
    f.box(u,deck+1.56,d+.065,a+.206,3.05,.148,light)
    p(W,rect(left,365,right,471),u,deck+.164,d+.143,a,2.864,{sx:2,sy:3,gain:1.22})
    for(const k of [1,2])f.box(u,deck+.137+.97*k,d+.16,a,.044,.038,pine)
    f.box(u,deck+3.262,d+.087,a+.158,.454,.124,light)
    p(W,delta?rect(125,333,178,359):rect(195,330,280,357),u,deck+3.012,d+.16,a+.128,.427)
  }
  for(const k of [-1.473,-.705,.705,1.473]){
    f.box(x+k,deck+1.784,d+.173,.089,3.412,.144,light)
    f.box(x+k,deck+3.503,d+.173,.164,.117,.202,stone)
  }
  course(f,x,deck+3.674,3.342,.314,d)
  curve(f,x,deck+3.771,d+.102,.869,.31,.096,.215,light)
  p(W,rect(203,216,266,284),x,deck+3.997,d+.146,.932,.932,{sx:7,sy:7})
  f.solid(x,deck+4.466,d+.159,new T.TorusGeometry(.432,.052,6,18),stone)
  p(W,rect(93,164,374,209),x,upper-.847,d+.072,width-.058,.668,{sx:7,sy:2})
  course(f,x,upper-.06,width+.082,.354,d)
  whiteIron(f,x,deck+.117,1.155,width+.081,1.003)
  shutter(f,p,x,upper+.261,d,1.141,2.239)
  whiteIron(f,x,upper+.235,d+.413,1.902,.776)
  p(W,[169,80,301,84,297,123,166,119],x,upper+.242,d+.421,1.925,.766)
  course(f,x,top-.107,width+.152,.414,d)
  p(W,rect(95,165,374,207),x,top-.627,d+.084,width,.329,{sx:5,sy:1})
}
function ionic(f,p,u,b,cap,d){
  const start=b+.303,h=cap-start-.335
  f.box(u,b+.084,d,.702,.208,.686,light)
  for(const [lift,a,c] of [[.192,.33,.351],[.245,.305,.309],[.283,.291,.295]]){
    f.column(u,b+lift,d,a,c,.065,light,16)
  }
  f.column(u,start+h/2,d,.232,.285,h,light,20)
  for(const [z,a,c,height] of [[-.309,.272,.233,.1],[-.243,.289,.272,.048],[-.171,.326,.295,.097]]){
    f.column(u,cap+z,d,a,c,height,light,15)
  }
  f.box(u,cap-.062,d,.708,.13,.669,light)
  for(const sign of sides){
    const x=u+sign*.236
    f.solid(x,cap-.184,d+.265,new T.TorusGeometry(.098,.037,5,13),light)
    f.ball(x,cap-.184,d+.277,.052,.052,.044,stone)
  }
  p(C,[282,159,319,155,319,171,282,175],u,cap-.333,d+.321,.702,.307,{sx:4,sy:2,gain:1.12})
}
function exchange(w,f,p,mark,top){
  const a=28.75,b=49.241,x=(a+b)/2,width=b-a,wing=4.226
  const n=5,bay=(width-2*wing-.753)/n,deck=top-11.517,cap=deck-.986
  const landing=f.grade(x+2*bay)+.119,depth=1.532
  for(const side of sides)pavilion(w,f,p,side,x+side*(width-wing)/2,wing,mark,deck,top)
  f.box(x,(deck+landing)/2,.019,width-2*wing,deck-landing+.61,.061,0x8d795c)
  // Individual black grilles sit behind the six columns. Keep a real depth
  // between the capital faces and their matching wall pilasters.
  for(let i=-2;i<=2;i++){
    const u=x+i*bay,low=f.grade(u),entrance=i===0
    const wr=entrance?1.483:1.053,bottom=landing+(entrance?.04:.671)
    f.box(u,(cap+landing)*.5,.089,bay-.091,cap-landing+.06,.096,'dark')
    if(entrance){
      f.box(u,(bottom+cap-.562)/2,.144,wr+.352,cap-.46-bottom,.128,light)
      door(f,u,bottom,.254,wr,cap-.692-bottom,0x212927)
      // Only the right end of the carved lintel is unobscured between the
      // columns in Vincentz's oblique view. Reflect it about the door axis.
      for(const side of sides)p(C,from960([600,381,646,375,646,400,600,406]),
        u+side*.437,cap-.759,.337,.874,.473,{sx:2,sy:1,gain:1.56,mirror:side<0})
      mark(4,u+1.019,bottom+1.768,.236,.36,.238)
    }else{
      const spring=cap-1.286
      f.box(u,(spring+bottom)/2,.168,wr+.194,spring-bottom+.102,.096,stone)
      f.box(u,(spring+bottom)/2,.229,wr,spring-bottom,.042,ebony)
      curve(f,u,spring,.164,wr/2,.57,.11,.123,light)
      p(C,[209,212,233,209,233,270,210,272],u,bottom,.255,wr,spring-bottom+.582,
        {outer:s=>.784+.216*arch(s),sx:8,sy:4,gain:1.876,mirror:i<0})
      f.box(u,bottom-.084,.255,wr+.21,.147,.317,light)
    }
    for(const sign of sides)f.box(u+sign*bay*.497,(cap+landing)/2,.188,.194,cap-landing,.281,stone)
    const h=1.986+Math.abs(i)*.11
    railing(f,u,landing+.085,.997,bay-.182,h,iron)
    for(let j=0;j<9;j++){
      const xx=u+(j-4)*(bay-.341)/8
      f.column(xx,landing+h+.176,.996,.004,.04,.173,iron,5)
    }
    for(const sign of sides){
      const xx=u+sign*(bay*.5-.121)
      f.box(xx,landing+h/2+.153,1.001,.056,h+.332,.06,iron)
      f.ball(xx,landing+h+.362,1,.057,.064,.057,brass,6)
    }
    const hd=landing-low+.28
    f.box(u,landing-.5*hd,.687,bay+.02,hd,1.354,stone)
    if(landing-low>.105)f.box(u,landing-.214,.835,bay,.154,1.648,light)
  }
  f.box(x,landing-.184,.91,bay*5+.737,.367,1.82,stone)
  w.block(...f.at(x,.585),bay*5+.737,1.17,f.yaw)
  for(let i=0;i<=n;i++)ionic(f,p,x+(i-2.5)*bay,landing,cap,depth)
  f.box(x,cap+.355,.931,bay*5+.93,.777,1.871,light)
  course(f,x,deck-.109,bay*5+.973,2.008)
  p(C,from960([265,308,907,202,907,260,265,349]),x,cap+.073,1.876,bay*5+.83,.592,
    {sx:12,sy:3,gain:1.235,relief:(s,t)=>.022*Math.sin(t*Math.PI)})
  // Five bays above the entablature. The round central light is set in
  // the row of smaller, square-framed windows under the recessed attic.
  for(let i=-2;i<=2;i++){
    const u=x+bay*i
    shutter(f,p,u,deck+.178,0,1.26,2.812)
    p(W,rect(193,332,281,353),u,deck+3.163,.192,1.647,.321,{sx:3,sy:1})
    if(i===0){
      p(W,rect(201,216,267,284),u,deck+4.077,.086,1.033,1.033,{sx:6,sy:6})
      f.solid(u,deck+4.599,.145,new T.TorusGeometry(.45,.057,5,21),light)
    }else{
      p(C,from960([666,35,723,17,723,58,666,76]),u,deck+4.131,.135,1.395,.891,
        {sx:2,sy:2,gain:1.212})
      f.box(u,deck+4.063,.121,1.5,.086,.221,stone)
    }
    shutter(f,p,u,top-3.176,0,1.294,2.241)
    railing(f,u,top-3.263,.387,bay-.105,.831,iron)
    for(const s of sides)f.box(u+s*bay*.477,top-2.892,.194,.038,.789,.384,iron)
    p(W,rect(95,165,261,207),u,top-4.431,.084,bay,.616,{sx:4,sy:1})
    const panel=u===x
    f.box(u,deck+.437,1.732,panel?bay+.053:.361,.977,.529,light)
    if(!panel)for(let k=0;k<4;k++){
      const dx=bay*.183+(k%2)*bay*.202,xx=u+(k<2?-dx:dx)
      f.column(xx,deck+.236,1.743,.106,.137,.229,light,7)
      f.column(xx,deck+.439,1.743,.073,.131,.215,light,7)
      f.column(xx,deck+.651,1.743,.135,.071,.219,light,7)
    }
  }
  f.box(x,deck+.865,1.729,bay*5+.847,.125,.644,light)
  f.box(x,deck+.072,1.755,bay*5+.787,.109,.589,light)
  course(f,x,top-3.595,width-2*wing,.531)
  course(f,x,top-.084,width-2*wing,.415)
  f.box(x,top-.563,.079,width-2*wing,.31,.191,light)
  for(let i=-5;i<=5;i++)p(W,rect(198,336,276,353),x+i*1.094,top-.679,.186,1.097,.262,{sx:2,sy:1})
  for(let j=0;j<61;j++)f.box(x+(j-30)*.19,deck-.207,1.932,.079,.099,.189,light)
  f.box(x,deck+.871,1.727,.44,.19,.371,stone)
  f.box(x,deck+3.167,2.081,.074,4.853,.074,chalk,0,.164)
  f.ball(x,deck+5.551,2.474,.072,.071,.07,brass)
}

// Trace the stepped underside of the projecting gallery supports in profile.
// As a solid they cast the characteristic scalloped shadow on the façade.
function corbels(f,x,y,span,qty,depth,color=light){
  const outline=new T.Shape()
  outline.moveTo(0,0);outline.lineTo(depth,0);outline.lineTo(depth,-.094)
  outline.quadraticCurveTo(depth*.908,-.426,depth*.596,-.466)
  outline.lineTo(depth*.522,-.461);outline.quadraticCurveTo(depth*.434,-.789,0,-.864)
  outline.closePath()
  const bracket=new T.ExtrudeGeometry(outline,{bevelEnabled:false,depth:.248,curveSegments:4})
  bracket.rotateY(-Math.PI/2)
  for(let i=0;i<qty;i++){
    const u=x+span*(i/(qty-1)-.5)
    f.solid(u+.124,y,0,bracket,color)
    f.box(u,y-.096,depth*.487,.297,.106,depth*.961,color)
  }
}
function gallery(w,f,p,x,y,width,h,count,palette,depth=.86){
  const trim=palette===ebony?0x2d3030:palette===pine?0x38513d:0x716658
  const e=depth+.037,lower=h*.272,cell=width/count,glaze=h*.648
  f.box(x,y+h/2,depth*.49,width,h,depth,palette)
  f.box(x,y-.101,depth*.543,width+.193,.178,depth*1.1,light)
  f.box(x,y-.021,depth*.541,width+.275,.063,depth*1.129,stone)
  f.box(x,y+h,depth*.57,width+.24,.123,depth*1.227,palette)
  f.box(x,y+h+.089,depth*.578,width+.294,.063,depth*1.269,iron)
  corbels(f,x,y-.147,width-.283,Math.max(2,Math.ceil(count*.52)),depth*1.043,palette===ebony?light:stone)
  for(let i=0;i<count;i++){
    const u=x+width*((i+.5)/count-.5)
    const front=[[322,1020,341,1006,343,1069,322,1082],[392,952,410,938,412,1010,392,1024],
      [427,927,449,908,454,983,429,1003],[472,891,493,872,498,956,477,969]][i%4]
    const sample=front.map((p,i)=>p*500/1280)
    p(S,sample,u,y+lower+.04,depth+.009,cell-.023,glaze,{sx:1,sy:2,gain:i%4<2?.981:1.363})
    f.box(u,y+lower*.476,e,cell-.096,lower*.665,.069,trim)
    f.box(u,y+lower*.478,e+.019,cell-.144,lower*.54,.061,palette)
    f.box(u-cell*.5,y+h/2,e,.057,h,.071,palette)
  }
  for(const sign of sides){
    const edge=x+sign*(width/2+.009)
    p(S,[750,611,822,625,849,789,769,763].map(v=>v*500/1280),
      edge,y+lower+.044,.5*depth,depth*.857,glaze,{side:sign,sx:2,sy:2,gain:1.71})
    f.box(edge,y+lower/2,depth*.5,.064,lower*.74,depth*.854,trim)
    f.box(edge+sign*.022,y+lower/2,depth*.5,.056,lower*.56,depth*.73,palette)
    for(const a of [.04,.97])f.box(edge,y+h/2,a*depth,.086,h,.086,palette)
  }
  glass(w,f,x,y+lower+.052,depth+.019,width-.055,glaze)
  for(const r of [.041,.246,.289,.712,.936]){
    f.box(x,y+h*r,e,width+.092,r===.289?.091:.063,.091,palette)
    for(const sign of sides)f.box(x+sign*width/2,y+h*r,.472*depth,.093,.068,depth,palette)
  }
}
function portal(w,f,p,x,mark){
  const foot=f.grade(x)+.145,plinth=foot+1.423,head=foot+3.988,
    transom=head+1.165,crown=head+3.49,sill=crown+.277,lintel=sill+3.625
  stepped(f,w,x,foot,.26,2.545)
  const colWidth=.637,far=1.671
  for(const sign of sides){
    const xx=x+sign*far
    f.box(xx,foot+2.818,.13,colWidth+.126,5.672,.297,light)
    for(let k=0;k<14;k++){
      f.box(xx,foot+(k+.5)*.394,.235,colWidth+(k%2?.051:.117),.368,k%2?.21:.26,k%2?light:'dark')
    }
    for(const k of [0,5.494,5.661])f.box(xx,foot+k+.099,.241,.946,.139,.581,light)
    p(P,sign>0?[362,422,429,422,469,729,404,728]:[52,423,121,424,96,729,7,730],
      xx,plinth,.394,.749,4.052,{sx:2,sy:7,gain:1.087})
    f.box(xx,crown-.957,.203,.764,1.614,.397,stone)
  }
  door(f,x,foot,.084,2.31,head-foot-.178,0x151a19)
  p(P,[146,542,340,542,361,739,130,739],x,foot+.749,.224,2.301,3.036,{sx:4,sy:5,gain:1.6})
  for(const sign of sides){
    f.box(x+sign*.018,foot+1.984,.236,.044,3.815,.047,ebony)
    f.solid(x+sign*.595,foot+1.228,.251,new T.TorusGeometry(.107,.019,5,12),brass)
    f.ball(x+sign*.595,foot+1.347,.264,.061,.076,.046,brass)
  }
  f.box(x,head-.056,.209,2.674,.207,.335,light)
  p(P,[153,441,331,440,336,504,150,505],x,head+.028,.144,2.145,1.087,{sx:6,sy:3,gain:1.65})
  for(const sign of sides)for(let j=-2;j<=2;j++){
    f.box(x+j*.355,head+.555,.181,.022,1.282,.031,iron,sign*.621)
  }
  f.box(x,transom+.053,.161,2.657,.196,.361,light)
  // The erased escutcheon is intentionally blank, framed by gilded fronds.
  p(P,[45,244,414,244,440,431,51,431],x,transom+.107,.424,4.483,crown-transom+.069,
    {sx:12,sy:7,gain:1.151,relief:(s,t)=>.141*arch(s)*(1-t)})
  f.box(x,sill-.132,.217,3.178,.229,.455,light)
  for(const sign of sides){
    const xx=x+sign*1.586
    f.box(xx,crown-.204,.302,1.571,.173,.66,light,sign*-.32)
    f.box(xx,crown-.352,.302,1.689,.073,.642,stone,sign*-.32)
    f.solid(x+sign*.921,crown+.061,.598,new T.TorusGeometry(.097,.048,5,12),stone)
  }
  p(P,[105,65,343,65,395,238,75,238],x,sill-.044,.171,3.742,lintel-sill+.178,
    {sx:8,sy:6,gain:1.09,relief:(s,t)=>.116*Math.abs(s-.5)})
  p(P,[191,81,278,81,289,234,182,234],x,sill,.229,1.544,lintel-sill,{sx:3,sy:5,gain:.934})
  glass(w,f,x,sill,.241,1.526,lintel-sill)
  f.box(x,sill+1.825,.269,.084,3.681,.067,ebony)
  for(let k=1;k<5;k++)f.box(x,sill+k*.73,.258,1.617,.038,.057,iron)
  course(f,x,lintel+.066,3.198,.399)
  p(P,[118,1,345,1,349,69,126,69],x,lintel+.079,.239,3.444,.986,
    {outer:s=>.429+.571*arch(s),sx:14,sy:4,gain:1.18})
  curve(f,x,lintel+.491,.165,1.649,.526,.109,.291,light)
  mark(7,x-1.348,foot+2.041,.411,.25,.144)
  f.box(x+2.932,foot+1.743,.136,1.145,.824,.105,bronze)
  p(S,[453,1606,503,1601,506,1684,454,1687].map(v=>v*500/1280),x+2.932,foot+1.743-.398,.194,1.067,.776,
    {sx:2,sy:2,gain:1.594})
  mark(3,x+2.932,foot+1.651,.209,1.01,.321)
}
function spinola(w,f,p,mark,top){
  const left=9.353,gate=11.814,edge=28.75,first=top-13.431
  // Plaster only above the dressed-stone dado, remaining matte and chalky.
  for(let i=0;i<4;i++){
    const span=(edge-left)/4
    p(S,rect(369,256,429,316),left+(i+.5)*span,first,.043,span+.001,top-first,
      {mirror:i%2===1,sx:1,sy:2,gain:1.123})
  }
  course(f,(left+edge)/2,top-4.347,edge-left,.333)
  course(f,(left+edge)/2,top-.233,edge-left,.435)
  for(const x of [11.911,16.297,20.944,25.779]){
    f.box(x,top-2.832,.094,.942,1.347,.081,light)
    f.box(x,top-2.832,.155,.79,1.204,.069,ebony)
    for(const s of sides)f.box(x+s*.187,top-2.829,.198,.334,1.121,.063,0x696052)
  }
  portal(w,f,p,gate,mark)
  gallery(w,f,p,18.836,first,8.363,3.142,10,ebony,1.123)
  for(const x of [16.218,21.215]){
    const h=first-3.154
    shutter(f,p,x,h,0,1.029,2.358)
    f.box(x,h-.063,.272,1.79,.121,.61,stone)
    railing(f,x,h,.554,1.716,1.036,ebony)
    for(const s of sides){
      f.box(x+s*.849,h+.994,.315,.026,.051,.487,iron)
      for(let i=0;i<4;i++)f.box(x+s*.849,h+.499,.108+i*.114,.03,1,.033,iron)
    }
    shutter(f,p,x,first+.483,0,1.775,3.875)
  }
  // The angled pole runs along the outer cheek of the long dark gallery.
  f.box(23.075,first+1.506,2.099,.076,4.997,.076,iron,0,.931)
  f.ball(23.075,first+2.996,4.136,.078,.079,.074,brass)
  const grade=f.grade(21.22)+.1
  door(f,21.22,grade,.085,2.337,first-3.612-grade,0x373833)
  railing(f,21.22,grade,.204,2.33,first-3.631-grade)
  stepped(f,w,21.22,grade,.173,2.353)
  const store=25.932,b=f.grade(store)+.114
  f.box(store,b+1.901,.087,4.824,3.891,.21,bronze)
  surface(f,'roller',store,b+.033,.213,4.593,3.314)
  for(let i=0;i<26;i++)f.box(store-2.179+i*.174,b+1.634,.232,.019,3.244,.021,iron)
  f.box(store,b+3.854,.162,4.864,.742,.296,bronze)
  p(S,[953,1285,1278,1196,1278,1367,966,1410].map(v=>v*500/1280),
    store,b+3.53,.32,4.815,.641,{sx:4,sy:1,gain:1.398})
  f.box(store,b+3.361,.436,4.83,.079,.779,0xc9bba1,0,.148)
  f.box(store,b+3.226,.816,4.83,.221,.079,0xddd0b5)
  w.block(...f.at(store,.145),4.865,.322,f.yaw)
  // The green end elevation has a continuous lower gallery over two arches
  // and three pairs of short boxes higher up. No gallery turns this corner.
  course(f,left/2,top-.19,left,.537)
  const floor=first-.443,spring=floor-2.46
  for(const x of [2.486,6.9]){
    const lo=f.grade(x)+2.808
    f.box(x,(lo+spring)/2,.071,3.107,spring-lo,.148,0x292621)
    f.box(x,(lo+spring)/2,.163,2.738,spring-lo,.068,0x544231)
    curve(f,x,spring,.056,0,0,1.514,.057,bronze)
    curve(f,x,spring,.091,1.53,1.539,.191,.248,light)
    for(let i=0;i<6;i++)f.box(x+(i-2.5)*.471,(lo+spring)/2,.201,.062,spring-lo,.061,ebony)
    f.box(x,lo-.089,.264,3.437,.198,.496,pine)
    railing(f,x,lo,.502,3.274,1.081,ebony)
    for(const s of sides){
      f.box(x+s*1.62,(lo+spring)/2,.138,.187,spring-lo,.346,light)
      f.box(x+s*1.557,lo-.338,.194,.219,.461,.336,pine)
    }
    for(let j=0;j<3;j++)gallery(w,f,p,x,floor+3.775+j*3.083,3.643,2.43,5,pine,.781)
  }
  gallery(w,f,p,4.727,floor,8.866,2.917,12,pine,1.046)
  const atm=6.98,y=f.grade(atm)
  f.box(atm,y+1.136,.084,1.19,2.234,.219,iron)
  f.box(atm,y+1.217,.187,.989,1.926,.129,0x788185)
  f.box(atm,y+1.443,.26,.614,.427,.077,0x172a36)
  f.box(atm,y+1.453,.304,.524,.326,.042,0x30577a)
  f.box(atm,y+.923,.317,.64,.076,.243,0x202f35,0,-.263)
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)f.box(atm+(i-1)*.064,y+.972+j*.034,.381-j*.043,.041,.019,.029,0xa7abaa)
  mark(6,atm,y+2.029,.265,.918,.236)
  w.block(...f.at(atm,.189),1.212,.41,f.yaw)
  for(const x of [.314,9.092]){
    f.box(x,(floor+f.grade(x))/2,.124,.491,floor-f.grade(x)+.312,.23,light)
    course(f,x,f.grade(x)+.354,.684,.388)
  }
}

// Only the front part of the portico projects beyond the mapped wall.
// Compress the depth inside the base footprint's 1.66 m pavement.
function colonnade(f){
  const t=.56
  return {...f,
    box:(u,y,d,w,h,a,...args)=>f.box(u,y,d*t,w,h,a*t,...args),
    solid:(u,y,d,g,m)=>f.solid(u,y,d*t,g,m),
    column:(u,y,d,...args)=>f.column(u,y,d*t,...args),
    ball:(u,y,d,...args)=>f.ball(u,y,d*t,...args)
  }
}
export function republicLombard(w,f,top,side){
  const mark=lettering(w,f),p=survey(w,f),arcade=colonnade(f)
  spinola(w,f,p,mark,top)
  exchange(w,arcade,survey(w,arcade),lettering(w,arcade),13.4)
  westShops(w,f,p,mark,side)
}

// No. 64, immediately uphill of the white fanlight at La Borsa.
// The projecting sign, stickers and two different menu cases are drawn on
// one original atlas. The restaurant photos are visual references only.
function pabloDetails(f){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=1024
  const c=canvas.getContext('2d')
  const rect=(x,y,width,height,colour)=>{c.fillStyle=colour;c.fillRect(x,y,width,height)}
  function text(value,x,y,font,colour,limit=435){
    c.fillStyle=colour;c.textAlign='center';c.font=font;c.fillText(value,x,y,limit)
  }
  rect(0,0,1024,1024,'#f6f1e6')
  text('Da Pablo',250,157,'88px Arial','#312725')
  text('Trattoria di mare',250,209,'36px Arial','#633b33')
  rect(72,231,354,2,'#bda386')
  text('V A L L E T T A',250,268,'18px Arial','#8b7163')
  // A slim freestanding slate leans against the left jamb in the close view.
  rect(0,320,368,704,'#292726')
  text('Today Special',183,392,'italic 44px Georgia','#f2ebe0',316)
  const chalk=['Octopus','Swordfish','Tagliatelle','Lobster','Gnocchi','Local rabbit']
  for(const [i,label] of chalk.entries()){
    text(label,180+i%2*8,478+i*86,'italic 35px Georgia','#e8e2d7',305)
    rect(108+i*4,499+i*86,142-i*5,1,'#a09b8a')
  }
  for(const [x,other] of [[376,false],[703,true]]){
    rect(x,340,317,514,other?'#f4f1e5':'#f2e6c8')
    if(other)rect(x,340,317,53,'#6f2529')
    text(other?'MARGO’S':'Da Pablo',x+159,376,'bold 26px Georgia',other?'#faf3e2':'#7c332d',264)
    for(let j=0;j<3;j++)for(let i=0;i<4;i++){
      const left=x+14+j*99,y=413+i*110
      rect(left+12,y,63,6,'#605449')
      for(let k=0;k<8;k++)rect(left,y+14+9*k,86-(j*43+i*13+k*17)%27,3,'#776f62')
    }
  }
  for(let j=0;j<6;j++){
    const x=523+(j%3)*164,y=7+156*Math.floor(j/3)
    rect(x+1,y+1,154,146,['#159698','#258884','#27303a','#328b52','#a74e39','#fff1d4'][j])
    c.beginPath();c.arc(x+79,y+55,28,0,2*Math.PI);c.strokeStyle='#f5f1dd';c.lineWidth=5;c.stroke()
    rect(x+22,y+100,111,5,'#e4e3d4');rect(x+37,y+115,80,4,'#eee9d8')
  }
  text('CLOSED',522,952,'bold 49px Georgia','#55473d',268)
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8
  const mat=new T.MeshStandardMaterial({name:'Da Pablo · specials and menu cases',map:texture,roughness:.84,side:T.DoubleSide})
  return (xywh,x,y,d,a,b,side=0)=>{
    const geo=new T.PlaneGeometry(a,b),uv=geo.attributes.uv,[u,v,width,h]=xywh
    for(let i=0;i<4;i++)uv.setXY(i,(u+uv.getX(i)*width)/1024,1-(v+(1-uv.getY(i))*h)/1024)
    if(side)geo.rotateY(side*Math.PI/2)
    f.solid(x,y,d,geo,mat)
  }
}

function pabloWire(f,points,r,mat,segments=12){
  const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)))
  f.solid(0,0,0,new T.TubeGeometry(curve,segments,r,5,false),mat)
}
function bentChair(f,u,d,s,top){
  const seat=top-.328,tone=0xecebe3
  // The interlocking curved rails of the white stacking chairs are visible
  // in both photographs of the terrace.
  const p=(a,b,c)=>[u+s*a,seat+b,d+c]
  for(const t of sides){
    const a=u+s*.16,z=d+t*.164
    pabloWire(f,[[u-s*.201,f.grade(u-s*.201)+.009,d+t*.173],p(-.154,-.041,.151*t),
      p(-.128,.021,.162*t),p(.063,.033,.172*t),p(.174,.051,.17*t),
      [a+s*.039,f.grade(a+s*.039)+.008,z]],.016,tone)
    pabloWire(f,[p(-.165,0,.166*t),p(-.17,.123,.187*t),p(-.094,.178,.198*t),
      p(.097,.163,.201*t),p(.181,.291,.196*t),p(.201,.412,.182*t),
      p(.212,.333,-.139*t),p(.198,.164,-.189*t),p(.168,.024,-.168*t)],.0135,tone,19)
  }
  pabloWire(f,[p(.169,.1,-.169),p(.186,.202,-.14),p(.2,.259,.005),
    p(.186,.219,.152),p(.171,.109,.17)],.0138,tone)
  const mesh=new T.PlaneGeometry(.369,.36,7,5).rotateX(-Math.PI/2)
  const ps=mesh.attributes.position
  for(let j=0;j<ps.count;j++){
    const x=ps.getX(j),z=ps.getZ(j),v=x*x+z*z
    ps.setXYZ(j,x,.36*v,z*(1-1.77*x*x))
  }
  mesh.computeVertexNormals()
  f.solid(u,seat,d,mesh,tone)
  f.box(u,seat-.006,d,.328,.024,.328,tone)
}
// Continuous gingham over four turned-down, lightly rippled edges. Use
// the original two table footprints and leave the uphill passage untouched.
function pavementTable(w,f,u,d){
  const h=f.grade(u)+.768,leg=0x47362d
  for(const s of sides)for(const t of sides){
    const x=u+s*.255,y=f.grade(x)
    f.box(x,(y+h)/2,d+t*.245,.044,h-y,.047,leg)
  }
  f.box(u,h-.041,d,.608,.065,.605,0x785335)
  function linen(x,y,z,a,b,turn){
    const g=new T.PlaneGeometry(a,b,24,6),{uv,position:p}=g.attributes
    for(let k=0;k<p.count;k++){
      const s=uv.getX(k),v=1-uv.getY(k),r=2*s-1
      const dy=turn?v*(.228+.046*r**8):0
      const curl=turn?.008+.018*v*Math.sin(s*25+v*2)+.014*v*r**6:0
      const localX=(s-.5)*a*(1+(turn?.033*v:0))
      if(!turn)p.setXYZ(k,localX,.0015*Math.sin(v*16+s*28),b*(v-.5))
      else if(Math.abs(turn)===1)p.setXYZ(k,localX,-dy,turn*curl)
      else p.setXYZ(k,turn*.5*curl,-dy,localX)
      const column=(turn&&Math.abs(turn)===2?1-s:s)
      uv.setXY(k,(2+column*1019)/1024,1-(2882+v*186)/3072)
    }
    g.computeVertexNormals()
    f.solid(x,y,z,g,'lbLetters')
  }
  // Five matched strips reproduce one square check in each direction.
  for(let i=0;i<5;i++)linen(u,h,d-.2472+.1236*i,.622,.1236,0)
  for(const s of sides){
    linen(u,h,d+s*.308,.622,.23,s)
    linen(u+s*.311,h,d,.616,.23,s*2)
    bentChair(f,u+s*.522,d,s,h)
    const x=u+s*.192
    f.column(x,h+.012,d,.092,.068,.019,0xe1ddcf,16)
    f.column(x,h+.024,d,.089,.093,.01,0xf4eee0,16)
    f.column(x,h+.03,d,.071,.071,.004,0xd4d0c4,16)
    f.box(x,h+.035,d,.083,.006,.192,0xebe4d8)
    for(const a of sides){
      const xx=x+a*.022
      f.box(xx,h+.04,d-.015,.009,.008,.124,0xa29d8d)
      f.box(xx,h+.042,d+.065,.014,.007,.057,0xc6c2b7)
      if(a>0)for(let k=-1;k<=1;k++)f.box(xx+k*.006,h+.044,d+.097,.003,.005,.026,0xb7b4af)
    }
    if(!w.mats.pabloTumbler)w.mats.pabloTumbler=new T.MeshStandardMaterial({
      name:'Trattoria glass',transparent:true,opacity:.34,depthWrite:false,roughness:.1,color:0xb7c7c6,side:T.DoubleSide})
    const a=u+s*.048,z=d+.061
    f.column(a,h+.053,z,.029,.035,.098,'pabloTumbler',12)
    f.solid(a,h+.102,z,new T.TorusGeometry(.028,.003,4,12).rotateX(Math.PI/2),0xc2c6bd)
  }
  f.column(u,h+.015,d-.131,.043,.054,.031,brass)
  f.column(u,h+.113,d-.131,.011,.014,.174,bronze)
  f.column(u,h+.212,d-.131,.049,.081,.061,0xffeab9)
  w.block(...f.at(u,d),1.485,.645,f.yaw)
}
function daPablo(w,f,x){
  const b=f.grade(x)+.118,spring=b+2.224,r=1.256,rise=.329
  const red=0xac292a,rim=0x812228,bright=0xc44137,dark=0x1a1816
  const {box}=f,print=pabloDetails(f)
  stepped(f,w,x,b,.183,2.53+.267)
  // Two concentric stone arches remain in the wall over a much flatter
  // three-light transom. Radial joints follow the visible cut voussoirs.
  curve(f,x,spring,.016,r,rise,.225,.084,light,26)
  curve(f,x,spring,.02,r+.188,rise+.18,.021,.09,0xb79970,26)
  curve(f,x,spring,.024,r+.21,rise+.206,.253,.059,stone,26)
  for(let i=1;i<16;i++){
    const a=i*Math.PI/16,c=Math.cos(a),s=Math.sin(a)
    box(x+(r+.262)*c,spring+(rise+.261)*s,.108,.01,.431,.013,0xbda47f,a-Math.PI/2)
  }
  for(const s of sides){
    const u=x+s*(r+.125)
    for(let i=0;i<7;i++)box(u,b+(i+.5)*2.224/7,.064,.246,2.224/7-.006,.114,i%3?light:stone)
  }
  f.solid(x,spring,.139,new T.CircleGeometry(1,32,0,Math.PI).scale(r,rise,1),0x392f28)
  curve(f,x,spring,.14,r-.064,rise-.066,.066,.088,red,28)
  for(const s of sides){
    box(x+s*.469,spring+.122,.185,.02,.255,.061,rim)
    box(x+s*.47,spring+.115,.221,.009,.231,.019,bright)
  }
  box(x,spring,.182,2*r+.019,.069,.091,red)
  box(x,spring-.041,.213,2*r+.043,.027,.077,rim)
  box(x,b+1.089,.032,2*r,2.18,.05,0x251d1a)
  // Existing exterior wall stays solid. A short reveal allows both side
  // panels, their bevels and brass hardware to stand proud of the entrance.
  box(x,b+.051,.157,.919,.107,.294,0x252328)
  box(x,b+.122,.094,.873,.062,.182,0x3d302a)
  surface(f,'enoteca',x,b+.18,.073,.889,1.997)
  for(const s of sides){
    box(x+s*.415,b+1.175,.113,.056,2.059,.126,0x4c3c30)
    box(x+s*.339,b+1.664,.099,.085,.039,.024,0xf8dda0)
    const u=x+s*.849
    box(u,b+1.092,.112,.825,2.189,.113,red)
    box(u,b+1.333,.163,.533,1.467,.049,rim)
    surface(f,s<0?'cafe':'enoteca',u,b+.658,.191,.481,1.419)
    glass(w,f,u,b+.655,.204,.48,1.422)
    for(const a of sides){
      box(u+a*.247,b+1.371,.207,.025,1.447,.042,red)
      box(u+a*.387,b+1.093,.163,.048,2.183,.066,rim)
      box(u,b+1.367+a*.722,.207,.514,.031,.037,red)
      box(u,b+.289+a*.107,.184,.504,.017,.035,bright)
    }
    box(u,b+.289,.172,.515,.227,.024,rim)
    box(u,b+.288,.193,.452,.162,.018,red)
    box(u,b+.63,.194,.548,.042,.078,red)
  }
  // The posted notices and service stickers stay with the right glass leaf.
  const right=x+.849
  for(const [j,[a,v]] of [[-.11,.758],[-.119,.917],[.099,.74],[.144,1.124],[.144,.879]].entries())
    print([526+j%3*164,9+Math.floor(j/3)*156,151,144],right+a,b+v,.216,.13,.109)
  print([379,861,305,153],right,b+1.967,.218,.186,.091)
  box(x+1.205,b+.738,.218,.046,.19,.057,brass)
  box(x+1.183,b+.777,.262,.091,.023,.054,brass)
  for(const s of sides){
    const u=x+s*1.438
    box(u,b+3.147,.027,.588,.917,.046,0x742621)
    box(u,b+3.147,.061,.529,.851,.038,0x39332a)
    for(let j=-1;j<=1;j++)box(u+j*.173,b+3.147,.095,.018,.848,.033,0x787365)
    for(let j=-2;j<=2;j++)box(u,b+3.147+j*.164,.111,.533,.019,.028,0x736b59)
    // The cropped photograph shows the ends of the paired balcony supports.
    const a=x+s*.709
    box(a,b+3.764,.261,.191,.192,.514,stone)
    box(a,b+3.652,.264,.153,.098,.411,light)
  }
  box(x,b+3.803,.327,1.961,.119,.699,stone)
  box(x,b+3.142,.061,.194,.151,.113,0x403e37)
  box(x,b+3.142,.126,.142,.092,.021,0xb49054)
  box(x-1.596,b+2.253,.117,.291,.323,.134,0x8b8881)
  box(x-1.595,b+2.251,.189,.248,.278,.023,0xc9c8b9)
  f.ball(x+1.124,b+2.983,.113,.041,.044,.039,red)
  pabloWire(f,[[x-1.744,b+3.91,.118],[x-1.746,b+3.611,.118],
    [x-1.58,b+3.496,.118],[x-1.249,b+3.471,.118]],.014,bronze,8)
  box(x-1.254,b+3.463,.127,.242,.138,.072,0xe2dfc8)
  // The shop title is on a perpendicular white blade beside the right grille.
  const sign=x+1.744
  box(sign,b+3.385,.548,.049,.556,.919,0xf0ebdc)
  for(const s of sides){
    print([4,5,493,305],sign+s*.026,b+3.385,.553,.889,.527,s)
    box(sign,b+3.388+s*.198,.196,.046,.033,.353,bronze)
  }
  const menu=x+1.524
  box(menu,b+1.566,.125,.367,.614,.169,rim)
  box(menu,b+1.562,.223,.302,.498,.036,0xb3956d)
  print([379,341,309,509],menu,b+1.558,.247,.25,.4)
  for(const s of sides){
    f.ball(menu+.089*s,b+1.873,.152,.096,.032,.065,red,9)
    box(menu+s*.172,b+1.552,.206,.023,.606,.116,red)
  }
  box(menu,b+1.833,.214,.372,.036,.109,red)
  box(menu,b+1.257,.217,.375,.039,.098,red)
  box(x+1.879,b+1.569,.248,.276,.688,.026,0xbab8aa)
  print([705,344,312,506],x+1.879,b+1.569,.263,.268,.655)
  box(x-1.422,b+.761,.186,.435,1.434,.062,0x44362b)
  print([2,324,362,697],x-1.422,b+.761,.219,.422,1.418)
  const pot=x-.874
  f.column(pot,b+.14,.246,.116,.086,.282,0x956847,12)
  f.column(pot,b+.285,.246,.134,.132,.049,0xa97c59,12)
  // Curved, tapering yucca leaves, contained on the stone step.
  for(let i=0;i<17;i++){
    const theta=i*2.399,r=.119+.067*Math.sin(i*12.3),height=.247+.286*(i%7)/6
    const blade=new T.PlaneGeometry(1,1,1,5),{position:ps,uv}=blade.attributes
    for(let j=0;j<ps.count;j++){
      const v=uv.getY(j),q=(uv.getX(j)-.5)*.057*(1-v**2),a=r*v**1.5
      ps.setXYZ(j,Math.cos(theta)*a+Math.sin(theta)*q,height*(v-.26*v**4),.68*(Math.sin(theta)*a-Math.cos(theta)*q))
    }
    blade.computeVertexNormals()
    f.solid(pot,b+.296,.242,blade,[0x4b6229,0x697b3b,0x344822][i%3])
  }
  pavementTable(w,f,x+.812,1.114)
  pavementTable(w,f,x-.908,1.114)
}
// Leave the neighbouring closed pizza shop and its dated lettering intact.
function formerPizzeria(w,f,mark,x){
  const b=f.grade(x)+.118,red=0x733a2e,width=2.747
  const spring=b+2.265
  stepped(f,w,x,b,.183,width+.267)
  for(const sign of sides){
    f.box(x+sign*(width*.5+.124),b+1.123,.098,.251,2.475,.223,light)
    f.box(x+sign*(width*.5+.142),spring,.123,.369,.129,.308,stone)
  }
  curve(f,x,spring,.047,width/2,1.028,.248,.211,stone)
  curve(f,x,spring,.128,.001,.001,1.035,.032,ebony)
  f.box(x,spring+.136,.085,width-.092,.314,.132,ebony)
  curve(f,x,spring,.176,width/2-.129,.911,.124,.143,red)
  for(let j=-2;j<=2;j++){
    const a=j*.424
    f.box(x+.421*Math.sin(a),spring+.424*Math.cos(a),.227,.038,.875,.047,red,-a)
  }
  f.box(x,b+1.126,.063,width,2.26,.126,red)
  for(const sign of sides){
    const u=x+sign*width*.236
    door(f,u,b,.132,width*.449,2.116,0x4c3429)
    f.box(u,b+.18,.224,width*.453,.339,.132,red)
    for(const k of [0,.463])f.box(x+sign*k*width,b+1.151,.224,.109,2.308,.14,red)
    f.box(x+sign*.131,b+.962,.292,.036,.316,.042,brass)
  }
  f.box(x,spring,.211,width,.146,.213,red)
  mark(2,x,spring+.271,.31,width-.109,.441)
  mark(10,x+width/2+.131,b+1.801,.231,.217,.129)
}
function westShops(w,f,p,mark,side){
  // The Chamber's main roof extends over the narrow uphill party wall.
  // Da Pablo has a separate red entrance. Do not paint over the white
  // fanlight in the 2025 photograph as a consequence of the shared address.
  const top=9.4
  daPablo(w,f,51.064)
  formerPizzeria(w,f,mark,54.702)
  course(f,51.079,13.266,3.694,.383)
  for(const y of [1.27,5.197,9.344]){
    shutter(f,p,51.106,y,.046,1.314,2.539,true)
    if(y<2)railing(f,51.106,y,.384,1.87,1.004)
  }
  f.box(52.852,5.113,.086,.096,16.202,.105,iron)
  for(const [lo,hi] of [[52.94,59.937],[59.937,66.987],[66.987,f.L-.85]]){
    course(f,(lo+hi)*.5,top-.117,hi-lo,.416)
    if(lo<66)course(f,(lo+hi)*.5,top-4.047,hi-lo,.257)
    for(const x of [lo+.126,hi-.126]){
      if(x>73)continue
      const y=f.grade(x)
      f.box(x,(y+top)/2,.078,.251,top-y,.133,light)
      for(let i=0;i<7;i++)f.box(x,y+.257+i*.484,.142,.343,.443,.146,stone)
    }
  }
  for(const [x,a] of [[58.16,1.861],[61.703,1.529],[65.102,2.135]]){
    const y=f.grade(x)+.107,h=2.816
    f.box(x,y+h/2,.091,a+.428,h+.145,.197,light)
    if(x>64){
      surface(f,'roller',x,y,.219,a,h)
      railing(f,x,y,.243,a,h,0x524a42)
    }else door(f,x,y,.176,a,h,x<59?pine:bronze)
    f.box(x,y+h+.199,.122,a+.641,.128,.349,stone)
    f.box(x,y+h+.286,.139,a+.714,.066,.371,light)
    stepped(f,w,x,y,.183,a+.233)
  }
  for(const x of [54.731,58.052,61.801,65.114]){
    shutter(f,p,x,5.736,.022,1.181,2.667,x===58.052||x===65.114)
    shutter(f,p,x,1.935,.018,1.298,2.62,x===54.731||x===61.801)
  }
  gallery(w,f,p,58.047,1.806,2.855,2.641,4,0x51453a)
  gallery(w,f,p,63.446,5.749,5.836,2.696,8,0x695c4d)
  for(const x of [54.723,61.794,65.117]){
    const y=1.811
    f.box(x,y-.049,.269,1.948,.133,.658,stone)
    railing(f,x,y,.583,1.923,.963)
    for(const s of sides)f.box(x+s*.938,y+.964,.288,.039,.041,.576,iron)
  }
  patisserie(w,f,side,p,mark)
}

// No. 58. The 2024 inauguration photographs show one continuous room
// behind the two tall shop windows and a chamfered pier between them.
function cakeGraphics(){
  // The hanging sign, price screens and street plates share a single atlas.
  const c=document.createElement('canvas')
  c.width=c.height=1024
  const ctx=c.getContext('2d')
  const fill=(x,y,b,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,b,h)}
  const letters=(label,x,y,max,font,col)=>{
    ctx.font=font;ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.fillText(label,x,y,max)
  }
  const ink='#1d1b1b',white='#fffbef',mint='#97c8bd',rose='#edb5b9'
  fill(0,0,512,512,ink)
  ctx.beginPath()
  for(let j=0;j<=480;j++){
    const a=2*Math.PI*j/480,cos=Math.cos(a),sin=Math.sin(a)
    const r=(194-9*Math.cos(12*a))/Math.pow(cos**6+sin**6,1/6)
    ctx[j?'lineTo':'moveTo'](256+r*Math.cos(a),256+r*Math.sin(a))
  }
  ctx.closePath();ctx.strokeStyle=white;ctx.lineWidth=4;ctx.stroke()
  for(const [j,line] of ['THE','CAKE','BOX'].entries())
    letters(line,256,157+j*101,292,'88px Georgia',white)
  for(let j=0;j<2;j++){
    const y=j*254
    fill(512,y,512,254,white)
    fill(516,y+4,505,35,j?mint:rose)
    letters(j?'D R I N K S':'C H O C O L A T E S',768,y+22,456,'600 22px Arial',ink)
    // Abstract item lines avoid presenting an invented 2026 price list.
    for(let i=0;i<8;i++)for(let k=0;k<2;k++){
      const x=532+k*246,t=y+57+23*i
      fill(x,t,82+(i*23+j*18+k*15)%86,4,'#686362')
      fill(x+184,t,25,4,'#937571')
    }
  }
  for(const [j,label] of ['TRIQ IR-REPUBBLIKA','TRIQ L-ARĊISQOF'].entries()){
    fill(0,512+j*113,512,113,ink)
    letters(label,256,569+j*113,460,'bold 40px Georgia',white)
  }
  fill(0,738,512,143,'#244275');fill(0,813,512,68,'#ac3224')
  letters('CITY',256,780,290,'bold 60px Arial',white);letters('TOURS',256,849,363,'bold 59px Arial',white)
  fill(512,512,512,512,'#222121')
  letters('THE CAKE BOX',768,594,411,'38px Arial',white)
  letters('Coffee',768,700,428,'italic 85px Georgia',white)
  letters('& cakes',768,795,401,'italic 76px Georgia',white)
  for(let j=0;j<3;j++)fill(652+j*11,884+j*22,230+19*j,3,white)
  // Large, offset discs printed on the front of the street-facing case.
  ctx.save();ctx.beginPath();ctx.rect(0,881,320,143);ctx.clip()
  fill(0,881,320,143,'#f9f7ee')
  for(const [x,y,r,col] of [[39,868,81,'#194f7e'],[214,890,83,'#c7adb9'],[94,1049,83,'#72bbbe'],[337,1048,89,'#224979']]){
    ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
    ctx.strokeStyle=col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+3,0,Math.PI*2);ctx.stroke()
  }
  fill(23,903,63,9,white);letters('MADE IN MALTA',55,908,55,'bold 7px Arial',ink)
  ctx.restore()
  fill(320,881,192,70,ink)
  letters('◀ THE MALTA',414,901,178,'bold 24px Arial',white)
  letters('EXPERIENCE',420,933,163,'bold 25px Arial',white)
  fill(320,951,192,73,'#c8bda5')
  letters('TRIQ IR-REPUBBLIKA',416,972,177,'bold 17px Georgia',ink)
  letters('REPUBLIC STREET',416,1003,165,'17px Georgia',ink)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const mat=new T.MeshStandardMaterial({name:'Republic Street corner signs',map,roughness:.683,side:T.DoubleSide,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.17})
  const rects=[[0,0,512,512],[512,0,512,254],[512,254,512,254],[0,512,512,113],[0,625,512,113],[0,738,512,143],[512,512,512,512],
    [0,881,320,143],[320,881,192,70],[320,951,192,73]]
  return (frame,index,x,y,d,b,h,angle=0,reverse=false)=>{
    const [a,t,width,height]=rects[index]
    const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
    for(let j=0;j<4;j++)uv.setXY(j,(a+1+uv.getX(j)*(width-2))/1024,1-(t+1+(1-uv.getY(j))*(height-2))/1024)
    if(reverse)g.rotateY(Math.PI)
    if(angle)g.rotateX(angle)
    frame.solid(x,y,d,g,mat)
  }
}
function cornerSlab(w,ring,bottom,depth,material){
  const [x0,z0]=ring[0]
  const shape=new T.Shape(ring.map(([x,z])=>new T.Vector2(x-x0,z0-z)))
  const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false})
  w.mesh(g.rotateX(-Math.PI/2),material,x0,bottom,z0)
}
// The miniature limestone house in the window is a two-tier cake. Use
// the same local axes as the case so even the red gallery has a return.
function houseCake(f,x,y,d){
  const ivory=0xf3daa8,red=0xb01d29,cream=0xffefd7,grey=0x596165,ink=0x362923
  f.column(x,y+.011,d,.213,.215,.019,brass,28)
  for(const [base,r,h,n] of [[.022,.16,.226,7],[.248,.115,.164,5]]){
    f.column(x,y+base+h/2,d,r,r,h,0xbb986b,24)
    for(let j=0;j<n;j++){
      const dy=base+(j+.5)*h/n
      for(let i=0;i<14;i++){
        const a=(i+.5*(j%2))*Math.PI/7
        const g=new T.BoxGeometry(2*r*Math.tan(Math.PI/14)-.002,h/n-.0015,.009)
        g.translate(0,0,r).rotateY(a)
        f.solid(x,y+dy,d,g,[0xf3daa8,0xe9cd99,0xf6e0b5,0xf4d9a1][(i+j*3)%4])
      }
    }
    f.column(x,y+base+h-.004,d,r+.011,r+.006,.014,ivory,28)
  }
  // Red panel door, shutters, projecting timber bay and a spray of flowers.
  f.box(x,y+.098,d+.164,.066,.145,.015,red)
  f.solid(x,y+.168,d+.172,new T.CircleGeometry(.034,16,0,Math.PI),red)
  f.ball(x+.022,y+.088,d+.175,.005,.005,.005,brass)
  for(const s of sides){
    f.box(x+s*.098,y+.137,d+.132,.033,.053,.016,cream)
    for(const k of sides)f.box(x+s*.098+k*.02,y+.137,d+.138,.009,.061,.019,red)
    f.box(x+s*.048,y+.259,d+.117,.019,.034,.027,ivory)
    f.box(x+s*.047,y+.346,d+.134,.025,.046,.012,cream)
  }
  f.box(x,y+.321,d+.111,.137,.097,.052,red)
  for(let i=-1;i<=1;i++){
    f.box(x+i*.042,y+.334,d+.139,.033,.046,.005,cream)
    f.box(x+i*.042,y+.335,d+.143,.004,.047,.004,red)
    f.box(x+i*.042,y+.298,d+.139,.028,.016,.005,0x911626)
  }
  f.box(x,y+.373,d+.116,.149,.015,.061,red)
  for(let i=0;i<24;i++){
    const a=3.86*i/23-.26
    f.ball(x+.052*Math.cos(a),y+.16+.052*Math.sin(a),d+.18+.004*Math.sin(i*141),
      .008,.009,.007,[0x545c2f,0xd74172,0x8e2148][i%3],5)
  }
  // Foil knight, shield and a tiny waved flag.
  f.column(x,y+.416,d,.079,.079,.018,brass,16)
  for(const s of sides){
    f.column(x+s*.021,y+.458,d,.011,.009,.073,grey)
    f.ball(x+s*.023,y+.426,d+.011,.012,.009,.024,ink)
    f.ball(x+.036*s,y+.531,d,.018,.02,.024,0x838582)
    f.box(x+s*.038,y+.502,d+.013,.016,.052,.02,grey,0,-.539)
  }
  f.column(x,y+.507,d,.039,.026,.068,0xadb2b4,10)
  f.ball(x,y+.567,d,.024,.031,.026,grey)
  f.box(x,y+.568,d+.024,.036,.007,.008,ink)
  f.solid(x-.035,y+.477,d+.051,new T.CircleGeometry(.033,12),cream)
  f.box(x-.035,y+.478,d+.055,.01,.062,.005,red)
  f.box(x-.035,y+.486,d+.055,.054,.01,.005,red)
  f.box(x+.095,y+.553,d-.028,.005,.315,.006,brass,-.19)
  for(let i=0;i<14;i++)f.box(x+.128+i*.009,y+.669-.001*i+.009*Math.sin(i*.43),
    d-.027-.014*Math.cos(i*.43),.011,.075,.006,i<7?cream:red,-.055)
}

function cakeInterior(w,f,side,put){
  const u=f.L-2.331,floor=-1.5,top=2.34
  const mint=0x92bfb3,blush=0xeab3b1,white=0xfff4ea,black=0x272526
  // Boarded ceiling and the two returns share one corner cavity. The
  // interior wall to the right deliberately stays clear of menu boards.
  const outline=[f.at(f.L-4.64,-.028),f.at(f.L-.85,-.028),side.at(.85,-.028),side.at(4.29,-.028),f.at(f.L-4.64,-4.29)]
  cornerSlab(w,outline,floor-.18,.18,0xe5dad1)
  cornerSlab(w,outline,top-.08,.08,white)
  f.box(u,.368,-4.217,4.537,3.889,.13,0xf1d4cc)
  side.box(2.173,.371,-4.535,4.255,3.87,.146,0xf1d4cc)
  for(const dx of [-1.366,0,1.366])for(const z of [-.982,-2.957]){
    f.column(u+dx,top-.101,z,.083,.087,.059,black,8)
    f.column(u+dx,top-.139,z,.076,.074,.021,0xffebb1,8)
  }
  // The side photograph looks through one clear light to a fluted mint
  // wall perpendicular to Republic Street. Leave a passage on the right.
  const bar=cornerFrame(w,side.at(.28,-4.387),side.at(4.183,-4.387)),mid=bar.L/2
  bar.box(mid,.368,-.046,bar.L,3.889,.124,mint)
  for(let i=0;i<51;i++)bar.box(mid+(i-25)*.076,.394,.03,.033,3.77,.046,0xb3d4c5)
  for(const [i,x] of [mid-.829,mid+.829].entries()){
    bar.box(x,floor+2.22,.133,1.548,.726,.132,black)
    put(bar,i+1,x,floor+2.22,.207,1.5,.69)
  }
  bar.box(mid,floor+3.133,.131,.984,.984,.121,white)
  put(bar,0,mid,floor+3.133,.196,.956,.956)
  const center=mid+.056,desk=1.048
  bar.box(center,floor+.504,desk,3.311,1.007,.77,blush)
  bar.box(center,floor+.983,desk,3.418,.086,.845,white)
  bar.box(center,floor+.061,desk+.007,3.345,.093,.798,brass)
  for(let i=-18;i<=18;i++)bar.box(center+i*.087,floor+.512,desk+.394,.059,.871,.02,0xf4cdca)
  for(let j=0;j<2;j++){
    const y=floor+1.054+j*.259
    bar.box(center-.37,y,desk,2.33,.026,.543,white)
    for(let i=-3;i<=3;i++){
      const x=center-.369+i*.315
      const icing=[0xf5f2db,0xaf2a38,0x653832,0xe9c783][(i+4+j)%4]
      bar.column(x,y+.035,desk,.136,.115,.024,white,8)
      bar.column(x,y+.098,desk,.116,.113,.125,icing,9)
      bar.column(x,y+.168,desk,.118,.12,.024,i%2?white:icing,9)
      bar.ball(x+.024,y+.199,desk,.037,.024,.032,0xbc3846,6)
      bar.box(x,y+.053,desk+.208,.098,.062,.016,white,0,-.185)
    }
  }
  glass(w,bar,center-.368,floor+1.02,desk+.279,2.322,.613)
  bar.box(center-.368,floor+1.639,desk,2.352,.039,.584,white)
  for(const dx of [-1.527,.79])bar.box(center+dx,floor+1.313,desk+.278,.031,.61,.026,brass)
  bar.box(center+1.09,floor+1.199,desk-.066,.379,.341,.104,black,0,.24)
  const caseX=f.L-3.516,display=0x273336
  const glow=new T.MeshBasicMaterial({name:'Cake Box · case lighting',color:0xfff1d4})
  const pink=new T.MeshLambertMaterial({name:'Cake Box · pink light',color:0xeec2cd,emissive:0xff84ba,emissiveIntensity:.44})
  // A short return to the display case, plus individual pastries, price
  // cards and lights, visible obliquely from both streets.
  f.box(caseX,floor+.516,-.389,1.893,.994,.467,white)
  put(f,7,caseX,floor+.508,-.147,1.891,.9)
  for(const level of [1.004,1.232,1.478]){
    f.box(caseX,floor+level,-.371,1.922,.023,.479,display)
    f.box(caseX,floor+level-.021,-.168,1.871,.013,.017,glow)
    if(level>1.4)continue
    for(let j=0;j<7;j++){
      const x=caseX+(j-3)*.251,y=floor+level
      f.column(x,y+.027,-.366,.108,.108,.021,white,12)
      const kind=(j+(level>1.2?2:0))%4
      if(kind===0||kind===3){
        // Glazed strawberry tart or a fluted cupcake with piped cream.
        f.column(x,y+.061,-.368,.081,.066,.049,kind===0?0xb97137:0x338889,16)
        f.column(x,y+.088,-.368,.074,.076,.016,kind===0?0x992033:0xf3deaf,16)
        for(let k=0;k<7;k++){
          const a=k*2*Math.PI/7
          f.ball(x+Math.sin(a)*.044,y+.109,-.366+Math.cos(a)*.044,.023,.022,.023,kind===0?0xca2e33:white)
        }
        f.ball(x,y+.126,-.368,.028,.034,.029,kind===0?0xffedd6:0xb52b3a)
      }else{
        for(let k=0;k<5;k++)f.box(x,y+.048+k*.023,-.368,.135,.024,.139,
          k%2?white:kind===1?0x74352d:0xd9993f)
        f.ball(x-.017,y+.155,-.368,.034,.019,.034,kind===1?0x381e17:white)
      }
      f.box(x,y+.037,-.211,.087,.047,.009,white,0,-.22)
    }
  }
  for(const s of sides)f.box(caseX+s*.943,floor+1.228,-.147,.023,.478,.023,display)
  glass(w,f,caseX,floor+1.014,-.142,1.871,.459)
  houseCake(f,caseX+.636,floor+1.49,-.392)
  // A bar and stools occupy the short rear return beyond the entrance.
  side.box(3.454,floor+1.031,-1.711,1.427,.064,.375,0x976e46)
  for(const a of [3.064,3.833]){
    side.column(a,floor+.739,-2.095,.162,.147,.046,0x9f7a57,15)
    for(const s of sides)for(const q of sides)
      side.box(a+s*.112,floor+.375,-2.095+q*.112,.018,.728,.021,black,s*.1,-q*.11)
  }
  f.box(f.L-2.235,.191,-4.127,1.458,3.361,.072,pink)
  f.box(f.L-2.235,1.896,-4.087,1.48,.054,.112,glow)
  // Slim hanging plant between the bakery badge and entrance.
  const x=f.L-3.031
  for(let i=0;i<9;i++){
    const u=x+.082*Math.cos(i*4),d=-.714+.101*Math.sin(i*4)
    const n=9+i%5
    f.column(u,1.773-.042*n,d,.005,.007,.084*n,0x48542e,4)
    for(let j=0;j<n;j++)f.ball(u+.021*(j%2?1:-1),1.748-.084*j,d,.038,.06,.024,
      [0x7d9848,0x4d6428,0x394c28,0x597a39][(i+j)%4],5)
  }
  for(let j=0;j<4;j++){
    const x=caseX+(j-1.5)*.403
    f.column(x,2.113,-.392,.077,.064,.112,black,10)
    f.column(x,2.047,-.392,.039,.061,.032,glow,12)
  }
}
function cakeBalcony(f,a,b,deck,count,ornate=false){
  const length=b-a,c=(a+b)/2,rail=0x292c2b,metal=0x9b9b91
  f.box(c,deck-.082,.454,length,.152,.966,0x574839)
  for(let j=0;j<7;j++)f.box(c,deck-.015,.067+j*.137,length,.066,.132,j%2?0x92694a:0xa77853)
  f.box(c,deck-.059,.941,length,.164,.053,rail)
  for(let i=0;i<count;i++){
    const u=a+.244+i*(length-.488)/(count-1)
    f.box(u,deck-.197,.458,.085,.114,1.012,ornate?metal:rail)
    if(!ornate)continue
    f.box(u,deck-.539,.061,.087,.802,.095,metal)
    f.box(u,deck-.576,.478,.081,.072,1.088,metal,0,-.675)
    for(const [v,d,r] of [[-.422,.255,.163],[-.343,.593,.066],[-.66,.163,.068]])
      f.solid(u,deck+v,d,new T.TorusGeometry(r,.021,4,13).rotateY(Math.PI/2),metal)
  }
  // A thin near-black balustrade with opposed C-scrolls in each bay.
  for(const [dy,h] of [[.091,.023],[.284,.021],[.821,.023],[.987,.048]])
    f.box(c,deck+dy,.918,length,h,.049,rail)
  const n=Math.round(length/.196)
  for(let j=0;j<=n;j++){
    const x=a+j*length/n
    f.box(x,deck+.538,.917,.024,.943,.025,rail)
    f.box(x,deck+.554,.917,.047,.171,.049,rail,0,.031)
    if(j===n)continue
    for(const s of sides)f.solid(x+length/n*.5,deck+.542+s*.356,.917,new T.RingGeometry(.066,.082,10,1,s<0?.31:3.45,5.63),rail)
  }
}
function cornerFrame(w,[x,z],[u,v]){
  const L=Math.hypot(u-x,v-z),tx=(u-x)/L,tz=(v-z)/L,yaw=-Math.atan2(tz,tx)
  const at=(s,d=0)=>[x+tx*s-tz*d,z+tz*s+tx*d]
  return {L,at,yaw,grade:s=>w.ground(...at(s)),
    box:(s,y,d,b,h,t,m,r=0,p=0)=>{const [X,Z]=at(s,d);w.box(X,y,Z,b,h,t,m,yaw,r,p)},
    solid:(s,y,d,g,m)=>{const [X,Z]=at(s,d);w.mesh(g,m,X,y,Z,yaw)},
    column:(s,y,d,a,b,h,m,n=8)=>{const [X,Z]=at(s,d);w.cyl(X,y,Z,a,b,h,m,n)},
    ball:(s,y,d,a,b,c,m,n=7)=>{const [X,Z]=at(s,d);w.ball(X,y,Z,a,b,c,m,n)}}
}
// A pair of two-person tables at each bay on the Archbishop Street side.
// Keep a continuous clear lane past the chalkboard and chair backs.
function bakeryTerrace(w,f,put){
  const frame=0x37393a,linen=0xede7d7
  for(const [j,u] of [1.947,3.559,5.185].entries())for(const [i,d] of [.542,1.663].entries()){
    const x=u+(i?.064:0),y=w.ground(...f.at(x,d))
    f.box(x,y+.744,d,.661,.036,.635,0x565353)
    f.box(x,y+.709,d,.602,.038,.567,frame)
    f.column(x,y+.369,d,.032,.039,.695,frame,8)
    f.box(x,y+.025,d,.354,.06,.362,frame)
    f.box(x,y+.771,d,.324,.016,.164,linen)
    f.box(x,y+.803,d-.011,.105,.061,.092,0x1d2123)
    for(let k=0;k<4;k++)f.box(x,y+.841+k*.005,d-.01,.076,.004,.051,linen)
    for(const s of sides){
      const a=x+s*.493,b=d+.038*Math.sin(3*j+s),g=w.ground(...f.at(a,b))
      const c=(s===1)!==Boolean(i)?0x397379:0x928971
      f.box(a,g+.436,b,.407,.041,.441,c)
      for(const q of sides){
        for(const k of sides)f.box(a+k*.183,g+.212,b+q*.197,.027,.465,.027,c,-k*.116)
        f.box(a,g+.641,b+q*.216,.434,.026,.028,c)
        f.box(a-s*.169,g+.532,b+q*.215,.028,.221,.026,c)
        f.box(a+s*.193,g+.634,b+q*.211,.027,.418,.03,c,-s*.103)
      }
      f.box(a+s*.211,g+.741,b,.033,.215,.455,c,-s*.097)
      for(const q of sides)f.box(a+s*.206,g+.748,b+.224*q,.053,.193,.021,c,-s*.097)
    }
    w.block(...f.at(x,d),1.486,.644,f.yaw)
  }
  const a=1.013,d=1.498,y=w.ground(...f.at(a,d))
  // Turn the A-board to face walkers approaching from Republic Street.
  const board=cornerFrame(w,f.at(a,d-.288),f.at(a,d+.288))
  for(const s of sides){
    for(const v of [.025,.551])board.box(v,y+.531,s*.14,.048,1.116,.043,frame,0,-s*.246)
    board.box(.288,y+.622,s*.115,.522,.807,.046,frame,0,-s*.246)
    put(board,6,.288,y+.626,s*.146,.473,.731,-s*.246,s<0)
  }
  w.block(...f.at(a,d),.641,.622,f.yaw)
}
function patisserie(w,f,side,p,mark){
  const put=cakeGraphics(),right=side??cornerFrame(w,f.at(f.L),f.at(f.L,-5.97))
  const facet=cornerFrame(w,f.at(f.L-.85),right.at(.85))
  const floor=-1.5,deck=2.828,white=0xf8f3e9,black=0x202223
  const center=f.L-3.026,other=2.847
  cakeInterior(w,f,right,put)
  // A short chamfer keeps the street faces of the limestone pier at the
  // observed angle. A single solid polygon avoids open seams at eye level.
  const r=[f.at(f.L-1.448),f.at(f.L-.85),right.at(.85),right.at(1.465),right.at(1.465,-1.447)]
  cornerSlab(w,r,-1.995,4.39,stone)
  for(const [g,x,b,main] of [[f,center,3.137,true],[right,other,2.729,false]]){
    for(const sign of sides){
      const u=x+sign*(b/2-.074)
      g.box(u,floor+1.896,-.037,.157,3.801,.374,white)
      g.box(u-sign*.121,floor+1.861,-.141,.041,3.736,.072,black)
    }
    g.box(x,2.274,-.031,b+.1,.187,.393,white)
    g.box(x,floor-.128,-.049,b+.063,.272,.334,white)
    if(main){
      // Left-hand display and a narrower, full-height entrance on its right.
      const split=x+.469,door=x+.935
      glass(w,g,x-.478,floor+.999,-.081,1.881,2.643)
      glass(w,g,door,floor+.041,-.047,.926,2.487)
      g.box(split,floor+1.839,-.08,.035,3.679,.055,black)
      g.box(door,floor+3.086,-.112,.938,1.094,.187,0x16191a)
      g.box(door,floor+2.521,-.087,.939,.036,.136,0xffeccd)
      g.box(x,floor+.021,-.012,b-.159,.049,.284,black)
      g.box(x+1.105,floor+.91,.063,.033,.711,.042,0xbdbcbc)
      for(const q of [-1,1])g.box(x+1.105,floor+.91+q*.264,.019,.03,.031,.127,iron)
      for(const t of [-.369,.369])g.box(x-.49+t,1.923,-.332,.015,.566,.022,iron)
      g.box(x-.49,1.215,-.334,.857,.859,.091,black)
      put(g,0,x-.49,1.215,-.282,.852,.855)
    }else{
      const sill=.89,head=3.241
      g.box(x,floor+sill/2-.043,-.015,b-.183,sill+.141,.229,white)
      g.box(x,floor+sill,-.014,b+.069,.079,.349,white)
      g.box(x,floor+3.487,-.017,b-.181,.482,.22,white)
      g.box(x,floor+head,-.028,b+.053,.083,.341,white)
      glass(w,g,x,floor+sill,-.081,b-.303,head-sill)
    }
    const u=main?f.L-1.139:1.152
    g.solid(u,floor+2.176,.124,new T.CircleGeometry(.222,24),white)
    g.solid(u,floor+2.176,.132,new T.CircleGeometry(.208,24),0xb1222d)
    g.box(u,floor+2.176,.147,.309,.063,.018,white)
    g.box(u,floor+2.714,.088,.591,.162,.076,main?stone:black)
    if(main){
      put(g,9,u,floor+2.714,.129,.578,.16)
      put(g,8,u,floor+2.561,.137,.579,.134)
    }else put(g,4,u,floor+2.714,.129,.582,.154)
    for(const dy of [.761,.889])g.box(u,floor+dy,.056,.646,.093,.144,light)
  }
  const middle=facet.L/2
  for(const dy of [.761,.889])facet.box(middle,floor+dy,.046,facet.L+.066,.094,.164,light)
  facet.box(middle-.165,floor+.442,.102,.481,.598,.215,0x725a43)
  facet.box(middle-.165,floor+.443,.219,.402,.524,.043,0x998268)
  for(let i=0;i<5;i++)facet.box(middle-.167,floor+.482+i*.031,.246,.279,.014,.021,bronze)
  facet.column(middle+.318,.431,.117,.057,.057,4.353,0x777b7b,9)
  for(const y of [-1.268,-.196,.954,2.154])facet.column(middle+.318,y,.117,.068,.068,.045,iron,9)
  facet.box(middle-.101,floor+1.812,.098,.462,.382,.129,black)
  put(facet,5,middle-.101,floor+1.812,.169,.454,.369)
  facet.box(middle,2.19,.21,.053,.15,.421,iron)
  facet.column(middle,2.137,.362,.134,.106,.102,white,9)
  facet.ball(middle,2.069,.362,.089,.077,.089,black)
  for(const y of [2.419,2.474]){
    f.box(f.L-2.77,y,.046,3.841,.024,.033,iron)
    facet.box(middle,y,.044,facet.L+.049,.024,.033,iron)
    right.box(3.378,y,.046,5.059,.024,.033,iron)
  }
  course(facet,middle,9.278,facet.L+.241,.411)
  // The balcony turns the corner without a break in either rail.
  const stop=f.L-.467
  cakeBalcony(f,f.L-5.023,stop,deck,6)
  cakeBalcony(right,.467,5.854,deck,5,true)
  const diag=cornerFrame(w,f.at(stop,.918),right.at(.467,.918))
  cakeBalcony({...diag,box:(u,y,d,...args)=>diag.box(u,y,d-.918,...args),
    solid:(u,y,d,...args)=>diag.solid(u,y,d-.918,...args)},0,diag.L,deck,0)
  for(const g of [f,right]){
    const u=g===f?f.L-5.023:5.854
    for(const y of [.086,.291,.984])g.box(u,deck+y,.468,.051,.052,.944,black)
    for(let i=1;i<5;i++)g.box(u,deck+.534,i*.188,.018,.871,.022,black)
  }
  // Adjacent arched doorway and the green timber bay above it.
  const u=68.514,y=f.grade(u)+.088
  door(f,u,y,.098,1.804,2.621,0x1c3832)
  f.solid(u,y+2.621,.133,new T.CircleGeometry(.91,20,0,Math.PI),ebony)
  curve(f,u,y+2.621,.053,.914,.918,.216,.219,light)
  for(let j=-2;j<=2;j++)f.box(u+Math.sin(j*.482)*.437,y+2.625+.444*Math.cos(j*.482),.161,.033,.883,.054,brass,-j*.482)
  gallery(w,f,p,u,deck+.092,2.845,2.66,5,pine,.899)
  for(const offset of [-1.089,1.089]){
    const x=f.L-3.133+offset
    shutter(f,p,x,deck+.088,.031,1.247,2.565,offset<0)
    shutter(f,p,x,6.287,.025,1.229,2.37,offset>0)
  }
  const axis=3.471,sideSurvey=survey(w,right)
  shutter(right,sideSurvey,axis,deck+.068,.018,1.426,2.686,true)
  shutter(right,sideSurvey,axis,6.287,.025,1.24,2.37)
  for(const s of sides){
    const a=axis+s*1.456
    right.box(a,deck+1.311,.124,.029,2.547,.03,iron)
    right.box(a,deck+2.226,.49,.029,.032,.991,iron,0,.725)
    right.ball(a,deck+2.614,.128,.051,.064,.049,iron)
  }
  // Pairs of swept bars form points immediately below the handrail.
  for(let j=0;j<14;j++){
    const u=.467+5.387*(j+.5)/14
    for(const s of sides){
      const curve=new T.QuadraticBezierCurve3(new T.Vector3(u+s*.174,deck+.488,.929),
        new T.Vector3(u+s*.17,deck+.707,.929),new T.Vector3(u,deck+.814,.929))
      right.solid(0,0,0,new T.TubeGeometry(curve,7,.0095,4),0x292c2b)
    }
  }
  course(right,3.381,9.276,5.127,.411)
  shutter(f,p,u,6.261,.029,1.323,2.46,true)
  f.box(f.L-4.879,floor+1.412,.158,.423,.638,.052,0xd8d5cf)
  for(let k=0;k<7;k++)f.box(f.L-4.879,floor+1.497-k*.028,.192,.271-.021*(k%3),.007,.013,0x646360)
  for(const q of sides)for(const s of sides)f.ball(f.L-4.879+s*.18,floor+1.412+q*.286,.191,.011,.011,.009,iron)
  bakeryTerrace(w,right,put)
  // Short cast-iron pavement posts and a metal post by the rainwater pipe.
  for(const [g,x,d,paint] of [[f,center-1.372,.808,iron],[f,center+1.303,.831,iron],[facet,middle+.294,.561,0x939897]]){
    const [X,Z]=g.at(x,d),y=w.ground(X,Z)
    g.column(x,y+.338,d,.058,.076,.676,paint,9)
    g.column(x,y+.066,d,.084,.094,.135,paint,9)
    g.column(x,y+.648,d,.086,.086,.057,paint,9)
    g.ball(x,y+.728,d,.078,.091,.078,paint)
    w.block(X,Z,.185,.185)
  }
}
