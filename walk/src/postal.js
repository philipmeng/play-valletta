import * as T from 'three'
import {surface,glass} from './storefront.js'
import {gallery,entry,sash,lines,rainpipe,lintel,returns,consoleStone} from './christopher.js'
import {casement,light,frame,balcony} from './theatreStreet.js'
import {arc} from './merchantsStone.js'
import {disc} from './vilhena.js'

const both=[-1,1],pi=Math.PI,lightStone='light',stone='stone',old='dark',iron=0x252325,cream=0xe3d4ad
const dark=0x151718,walnut=0x5d3a24,umber=0x3d2c26,spruce=0x224337,bottle=0x102c2a,gold=0xb68a48
const pink=0x925e66,copper=0x8f5037,blue=0x293d55
const post=q=>['ba-door',358,478,q],upper=q=>['ba-pub',358,478,q]
// Openings along the east side, from St Frederick Street to Merchants
// Street. The three central addresses share the gallery at the roofline.
export const postalDoors=[
  [2.706,1.281,.613,2.779],[6.516,2.631,2.164,3.176],
  [10.165,1.486,3.611,3.776],[13.522,3.041,2.749,3.381],
  [18.872,2.107,.454,3.264],[22.699,1.32,.437,2.734],
  [26.267,1.535,.575,2.795],[31.451,2.667,1.869,3.045]
]
const signs=[
  ['The Pub','#1e1b18','#dfb15d','bold 124px Georgia'],
  ['THE PUB     •     136, Archbishop str. Valletta','#1a1817','#ead8b8','bold 84px Arial'],
  ['Angelica','#763b48','#f1ce92','italic 128px Georgia'],
  ['134   •   ANGELICA','#824a58','#ecd098','76px Georgia'],
  ['136','#171713','#bf914c','88px Georgia'],
  ['SOUL FOOD','#34312d','#eddfc2','78px Arial'],
  ['UPTOWN MINI MARKET','#384c3d','#ffeeb7','bold 97px Arial'],
  ['TRIQ L-ARĊISQOF','#e8dbc6','#33302a','bold 106px Arial'],
  ['→','#176497','#f4f3e1','bold 174px Arial'],
  ['135','#0f2620','#e2cb92','bold 114px Georgia'],
  ['GROKK','#202420','#d7c5a2','bold 119px Georgia']
]
function lettering(w){
  if(w.mats.postalInk)return w.mats.postalInk
  const c=document.createElement('canvas');c.width=2048;c.height=2048
  const p=c.getContext('2d')
  signs.forEach(([s,b,t,font],i)=>{
    const y=i*184
    p.fillStyle=b;p.fillRect(0,y,2048,184)
    p.textBaseline='middle';p.textAlign='center';p.font=font;p.fillStyle=t
    p.fillText(s,1024,y+94,1889)
    if(i===0||i===2){
      p.lineWidth=4;p.strokeStyle=t
      p.strokeRect(22,y+15,2004,154)
      for(const k of both){
        p.beginPath();p.ellipse(1024+k*698,y+92,65,19,0,0,2*pi);p.stroke()
      }
    }
  })
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
  return w.mats.postalInk=new T.MeshLambertMaterial({name:'Archbishop Street · lettering',map,emissiveMap:map,
    emissive:0xffe5c1,emissiveIntensity:.238})
}
function label(w,f,i,u,y,d,b,h,half=1021){
  const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
  for(let k=0;k<uv.count;k++)uv.setXY(k,(1024+(uv.getX(k)*2-1)*half)/2048,1-(184*i+3+178*(1-uv.getY(k)))/2048)
  f.solid(u,y,d,g,lettering(w))
}
function wire(f,pts,r,m=iron){
  const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(path,pts.length*2,r,5),m)
}
function lamp(w,f,u,y,d){
  const lit=w.mats.postalLights??=new T.MeshBasicMaterial({color:0xffdf9f,name:'Archbishop Street · lanterns'})
  f.box(u,y,.14,.11,.269,.242,iron)
  f.column(u,y,d,.105,.067,.247,lit,6)
  f.column(u,y+.171,d,.069,.151,.105,iron,6)
  f.column(u,y-.149,d,.083,.066,.059,iron,6)
  for(let j=0;j<4;j++)f.column(u+.079*Math.sin(j*pi/2),y,d+.073*Math.cos(j*pi/2),.012,.012,.285,iron,4)
}
function scrolls(f,x,y,d,b,h){
  for(const s of both){
    const u=x+s*b*.5
    for(const v of [y,y+h])f.box(u,v,d/2,.037,.033,d,iron)
    for(let i=0;i<7;i++)f.box(u,y+h*.5,d*(i+.3)/7,.019,h,.024,iron)
  }
  for(const t of [.015,.083,h-.084,h])f.box(x,y+t,d,b+.066,.038,.046,iron)
  for(const s of both)for(let i=0;i<3;i++){
    const u=x+s*(.142+.424*i)
    f.box(u,y+h*.5,d,.019,h,.024,iron)
    for(const q of both){
      const a=Array.from({length:19},(_,j)=>{
        const t=j/18,r=.248-.229*t
        return [u+s*(.199-r*Math.cos(t*8.8)),y+h*.5+q*(.194+.85*r*Math.sin(t*8.8)),d]
      })
      wire(f,a,.014)
    }
  }
  f.solid(x,y+h*.5,d+.009,new T.TorusGeometry(.219,.023,5,25),iron)
  f.solid(x,y+h*.5,d+.011,new T.TorusGeometry(.152,.015,5,25),iron)
}

function museum(w,f){
  const door=postalDoors[2],[u,b,depth,h]=door,y=returns(f,door)
  const back=f.inset(depth)
  f.box(u,y+1.795,-depth-.021,b,3.43,.066,umber)
  surface(back,['ba-lobby',478,358,[144,74,289,74,289,328,144,328]],u,y+.112,.033,b-.02,3.156)
  // A projecting post box, lights and partitions give the lobby depth
  // even when seen from the far side of The Pub's awning.
  const red=0xb2222c
  for(const [a,t,r,h,c] of [[.154,.185,.192,.061,dark],[.402,.141,.155,.469,dark],
    [.932,.137,.148,.623,red],[1.251,.165,.136,.057,red],[1.292,.181,.159,.044,red],
    [1.339,.195,.196,.06,red],[1.383,.083,.175,.033,red]]){
    f.column(u+.412,y+a,-2.511,t,r,h,c,24)
  }
  // Bend the photographed collection plate and slot around the barrel.
  surface(f,['ba-lobby',642,479,[410,239,454,239,454,363,410,363]],
    u+.412,y+.641,-2.401,.219,.61,a=>.038-.046*(2*a-1)**2)
  f.box(u+.414,y+1.18,-2.356,.153,.03,.031,iron)
  f.box(u+.414,y+1.209,-2.345,.165,.016,.064,red)
  for(const s of both){
    f.ball(u+s*.695,y+2.445,-1.767,.036,.095,.096,0xfcf2c1)
    f.box(u+s*.679,y+2.391,-1.767,.077,.057,.145,lightStone)
  }
  for(const s of both){
    const x=u+s*.661
    f.box(x,y+1.546,-.732,.119,2.841,1.233,bottle)
    const leaf={solid:(v,a,d,g,m)=>f.solid(u+s*(.589-d),a,-.729+s*v,g.rotateY(-s*pi/2),m)}
    surface(leaf,post(s<0?[136,226,175,226,175,397,136,397]:[176,226,219,226,219,397,176,397]),0,y+.119,.012,1.177,2.789)
    f.box(u+s*.887,y+1.806,.063,.239,3.909,.223,lightStone)
    f.box(u+s*.886,y+.315,.117,.325,.811,.332,stone)
    const bracket=u+s*.97
    consoleStone(f,bracket,y+4.781,.944)
    surface(f,post([111,122,135,123,134,185,111,185]),bracket,y+3.661,.332,.433,1.067,
      (a,b)=>.08*Math.sin(pi*a)*(.45+b))
    for(const k of [-1,1])f.column(bracket+k*.09,y+4.429,.561,.051,.043,.416,lightStone,8)
  }
  f.box(u,y+3.385,.027,b,.734,.143,bottle)
  surface(f,['ba-post',344,642,[129,320,213,320,214,361,129,361]],u,y+3.021,.108,b,.732)
  f.box(u,y+2.986,.053,b+.116,.081,.253,bottle)
  f.box(u,y+.063,.038,b+.217,.181,.496,lightStone)
  // Brass plaque and its four raised studs. The lettering is preserved
  // as photographed, independently of the stonework behind the sign.
  f.box(u+1.291,y+2.049,.121,.606,.436,.126,0xac9477)
  surface(f,['ba-plate',478,358,[237,110,453,53,456,246,238,234]],u+1.291,y+1.833,.188,.6,.431)
  for(const s of both)for(const q of both)f.ball(u+1.29+s*.262,y+2.048+q*.174,.197,.012,.014,.011,gold)
  f.box(u,y+4.283,.082,1.507,.943,.191,stone)
  surface(f,post([137,119,216,119,215,176,138,176]),u,y+3.777,.186,1.422,1.044,
    (a,b)=>.186*Math.sin(a*pi)*Math.sin(pi*b))
  f.box(u,y+4.899,.476,3.188,.279,.971,lightStone)
  for(const v of [4.725,4.956,5.061])f.box(u,y+v,.479,3.341,.079,1.062,stone)
  scrolls(f,u,y+5.083,.941,3.043,1.134)
  sash(w,f,u,y+5.092,spruce,false,1.147,2.643)
  surface(f,post([145,1,206,1,206,24,145,24]),u,y+5.117,.206,1.12,2.527)
  f.box(u+1.793,y+3.892,.192,.222,.379,.219,blue)
  f.ball(u+1.511,y+3.715,.158,.069,.067,.094,0x942820)
  label(w,f,9,u-1.223,y+2.58,.119,.211,.12,172)
}

function room(w,f,door,paint){
  const [u,b,d,h]=door,y=returns(f,door)
  f.box(u,y+h*.5,-d+.091,b,h,.154,paint)
  for(const s of both){
    f.box(u+s*(b/2-.058),y+h/2,-d*.5,.129,h,d,paint)
    f.box(u+s*(b/2+.049),y+h/2,.101,.148,h+.091,.206,paint)
  }
  f.box(u,y+h-.173,-d*.5,b,.223,d,0x493527)
  return y
}
function pub(w,f){
  const door=postalDoors[3],[u,b,d,h]=door,y=room(w,f,door,0x281f1b)
  const pane=u-.62
  for(let j=0;j<4;j++){
    const v=y+.887+j*.461
    f.box(u,v,-d+.391,b-.289,.061,.435,walnut)
    for(let i=0;i<13;i++){
      const x=u+(i-6)*.185,a=.175+.054*Math.sin(i*14+j*3)
      const c=[0x4d6329,0x77472f,0x8e5a1e,0x265148,0x5e2920][(i*3+j)%5]
      f.column(x,v+.033+a/2,-d+.542,.051,.053,a,c,8)
      f.column(x,v+.064+a,-d+.542,.018,.024,.098,c,7)
      f.column(x,v+.11,-d+.542,.054,.054,.081,i%2?cream:0x9e3424,8)
    }
  }
  f.box(u,y+.594,-1.73,b-.261,1.112,.503,walnut)
  f.box(u,y+1.166,-1.72,b-.216,.104,.581,umber)
  for(let i=-2;i<=2;i++){
    f.box(u+.508*i,y+.583,-1.468,.076,1.065,.069,umber)
    f.solid(u+.504*i,y+.16,-1.362,new T.TorusGeometry(.142,.021,5,16).rotateX(pi/2),gold)
  }
  for(const s of both){
    const x=u+s*1.108
    wire(f,[[x,y+2.983,-1.776],[x,y+2.641,-1.776]],.009)
    f.column(x,y+2.607,-1.776,.069,.218,.157,0xb68542,10)
    f.ball(x,y+2.508,-1.776,.075,.067,.075,w.mats.postalLights??0xffecac)
  }
  for(let j=0;j<11;j++){
    for(let i=0;i<9;i++){
      const a=u-1.466+i*.21+(j%2)*.095
      if(a<=u+.32)f.box(a,y+.165+j*.078,.048,.204,.072,.117,j%4===0?0x814228:0x884e32)
    }
  }
  frame(f,pane,y+1.884,.108,1.723,1.846,.091,iron,.14)
  for(let k=-2;k<=2;k++)f.box(pane+k*.299,y+1.89,.138,.034,1.769,.067,iron)
  for(let j=-2;j<=2;j++)f.box(pane,y+1.888+j*.314,.151,1.681,.04,.064,iron)
  glass(w,f,pane,y+.991,.083,1.63,1.754)
  for(const [x,v] of [[-1.502,.194],[.303,.183],[1.51,.155]])f.box(u+x,y+1.516,.09,v,3.032,.205,dark)
  f.box(u+.895,y+2.565,.091,1.13,.682,.101,0x604435)
  for(let i=-3;i<=3;i++){
    const a=i*.346
    f.box(u+.9+.294*Math.sin(a),y+2.272+.294*Math.cos(a),.167,.019,.583,.028,0xa98557,-a)
  }
  f.box(u+.896,y+2.242,.177,1.119,.087,.095,dark)
  for(const s of both)lamp(w,f,u+(s<0?-1.494:1.674),y+2.399,.293)
  f.box(u,y+3.152,.124,3.689,.559,.353,dark)
  label(w,f,0,u,y+3.152,.307,3.652,.525)
  for(const s of both)label(w,f,4,u+s*1.552,y+3.099,.316,.249,.167,215)
  f.box(u,y+3.849,.801,3.95,.058,1.719,0xe6dbbe,0,.181)
  f.box(u,y+3.593,1.622,3.94,.264,.042,iron)
  label(w,f,1,u,y+3.596,1.648,3.932,.242)
  for(let j=0;j<16;j++){
    f.solid(u+(j-7.5)*.246,y+3.47,1.619,new T.CylinderGeometry(.123,.123,.046,12).rotateX(pi/2),iron)
  }
}


function café(w,f,door,i,paint){
  const [u,b,d,h]=door,y=room(w,f,door,umber),z=-d+.316
  f.box(u,y+1.561,z,b-.257,2.786,.127,0x251e1a)
  for(let j=0;j<4;j++){
    f.box(u,y+.77+j*.486,z+.145,b-.238,.053,.296,walnut)
    for(let k=-3;k<=3;k++)f.column(u+k*.247,y+.926+j*.486,z+.179,.069,.08,.231,
      [0x522118,0xaaa182,0xad7653,0x483227][(j+3+k)%4],9)
  }
  f.box(u,y+.716,-d*.395,b-.306,1.197,.507,0x46301f)
  f.box(u,y+1.323,-d*.395,b-.218,.1,.568,0xb6976c)
  frame(f,u,y+h*.491,.057,b,h-.164,.105,paint,.137)
  for(const side of both){
    const x=u+side*b*.393
    f.box(x,y+1.188,.112,b*.147,2.341,.096,paint)
    frame(f,x,y+1.193,.184,b*.131,2.227,.047,0x3d322b)
  }
  const height=y+h-.285
  f.box(u,height,.151,b+.185,.474,.262,paint)
  label(w,f,i,u,height,.289,b+.173,.439,i===10?403:i===2?1020:579)
  f.box(u,y+h+.337,.857,b+.521,.057,1.768,paint,0,.213)
  f.box(u,y+h+.042,1.704,b+.522,.238,.047,paint)
  if(i===2)label(w,f,3,u,y+h+.045,1.734,2.856,.206,650)
  for(const side of both){
    wire(f,[[u+side*b*.51,y+h-.396,.154],[u+side*b*.51,y+h+.118,1.643]],.023)
    lamp(w,f,u+side*(b*.5+.176),y+2.086,.302)
  }
}
function frontTable(w,f,u,d,h){
  const y=w.ground(...f.at(u,d))
  f.column(u,y+.027,d,.231,.267,.049,iron,10)
  f.column(u,y+h/2,d,.034,.058,h,iron,8)
  f.column(u,y+h,d,.319,.315,.065,walnut,20)
  f.column(u+.076,y+h+.143,d,.044,.034,.221,0xb3711a,10)
  f.column(u+.076,y+h+.261,d,.045,.043,.017,cream,10)
  w.block(...f.at(u,d),.693,.693,f.yaw)
  for(const s of both){
    const x=u+s*.531
    f.column(x,y+h*.675,d,.182,.179,.061,0x704325,12)
    for(const t of both)for(const e of both)
      f.box(x+t*.101,y+h*.329,d+.097*e,.029,h*.673,.029,iron)
    f.box(x,y+h*.273,d,.229,.029,.033,iron)
    w.block(...f.at(x,d),.391,.392,f.yaw)
  }
}
function upperFloors(w,f,y,top){
  const u=postalDoors[2][0]
  // The first iron railing sits on the scrolled stonework. Above
  // it the enclosed green gallery is flanked by two bowed guards.
  for(const s of both){
    const x=s===1?13.522:6.516
    const base=y+5.018
    const paint=s===1?bottle:spruce
    casement(w,f,x,base+.143,1.465,2.465,paint,'open')
    frame(f,x,base+1.394,.131,1.819,2.759,.157,lightStone,.23)
    for(const t of both)consoleStone(f,x+.555*t,base-.128,.461)
    const v=y+9.095
    f.box(x,v+1.015,.112,2.584,2.11,.148,old)
    arc(f,x,v+2.026,.056,2.547,.599,.211,.287,lightStone)
    sash(w,f,x,v+.013,paint,false,1.389,2.289)
    f.box(x,v-.115,.436,3.386,.207,.881,lightStone)
    for(let j=-10;j<=10;j++){
      const a=x+j*.151
      wire(f,[[a,v,.713],[a,v+.273,1.008],[a,v+.612,.978],[a,v+1.063,.837]],.015)
    }
    for(const q of [.03,.992,1.055])f.box(x,v+q,.843,3.185,.041,.059,iron)
    for(const t of both)for(const q of [.034,1.04])f.box(x+1.55*t,v+q,.493,.059,.046,.798,iron)
    f.box(x+1.722*s,y+6.453,.089,.216,12.92,.167,lightStone)
  }
  gallery(w,f,u,y+8.926,3.108,2.893,spruce,5,1.049,upper([136,172,184,121,185,207,135,246]))
  for(const [v,d,h]of [[top-.561,.268,.165],[top-.293,.464,.256],[top-.08,.578,.157]])
    f.box(10.028,v,.054,10.889,h,d,lightStone)
}
export function postalFront(w,f,top){
  const grade=f.grade(10.165)
  entry(f,postalDoors[0],0x354435,true)
  café(w,f,postalDoors[1],2,pink)
  museum(w,f);pub(w,f);upperFloors(w,f,grade,top)
  frontTable(w,f,6.619,1.027,.804)
  frontTable(w,f,12.787,1.196,1.026)
  for(const [u,v,p] of [[2.262,0,0x5b5639],[18.728,0,0x3b4338],[22.699,1,0x463426],
    [26.173,2,0x714536],[31.451,0,0x3a493e]]){
    const y=f.grade(u)
    if(v===0){
      gallery(w,f,u,y+4.315,2.819,2.704,p,4)
      sash(w,f,u,y+8.103,p,true)
      balcony(f,u,y+7.997,2.311,.778,iron)
    }else{
      sash(w,f,u,y+4.417,p)
      balcony(f,u,y+4.336,2.626,.806,iron)
      gallery(w,f,u,y+7.987,2.691,2.659,p,4)
    }
    sash(w,f,u,top-2.756,p,false,1.052,1.593)
  }
  // The restaurant at the next address closed in early 2026. A plain
  // shutter avoids advertising a business we cannot verify as its successor.
  const door=postalDoors[4],[a,b,d,h]=door,g=returns(f,door)
  f.box(a,g+h*.5,-.273,b,h,.143,0x3d3a34)
  for(let i=0;i<37;i++)f.box(a,g+.144+i*.082,-.18,b-.091,.076,.086,i%4===0?0x776957:0x6a6052)
  for(const s of both)f.box(a+s*(b+.17)*.5,g+h*.5,.144,.178,h+.039,.235,lightStone)
  lintel(f,a,g+h+.119,b+.564)
  entry(f,postalDoors[5],spruce,true)
  entry(f,postalDoors[6],walnut)
  café(w,f,postalDoors[7],10,0x313730)
  for(const u of [.32,4.269,16.219,24.291,34.162])rainpipe(f,u,top-.134)
  lines(f,.281,8.959,4.236)
  lines(f,11.371,f.L-.246,4.236)
  for(const [l,r] of [[.02,4.571],[15.508,f.L]])lintel(f,(l+r)/2,top-.257,r-l,.339)
}

export const soulDoors=[[3.171,1.597,.53,2.926],[8.951,1.569,.621,2.791],
  [13.821,1.374,.68,3.049],[19.116,1.333,.602,3.026],[24.379,1.171,.542,2.795],
  [30.02,1.581,.586,3.093],[35.787,1.29,.383,2.787],[42.491,1.67,.496,3.013],[47.64,2.742,2.357,3.426]]
function domestic(w,f,doors,roof,scheme){
  for(const [j,door]of doors.entries()){
    const [u,b]=door,y=f.grade(u),m=scheme[j],top=roof(u),base=y+4.112
    entry(f,door,m,j%3!==1)
    const space=(doors[j+1]?.[0]??f.L)-u
    if(space>4.051&&space<7.195){
      const x=u+space*.527
      casement(w,f,x,f.grade(x)+1.184,.998,1.277,m,'bars')
      sash(w,f,x,base+.234,m,false,.972,1.953)
      if(j%2===0)rainpipe(f,x+.811,top-.291)
    }
    if(j%3!==2)gallery(w,f,u,base,2.686,2.651,m,4)
    else {sash(w,f,u,base+.075,m,true);balcony(f,u,base,2.039,.763,iron)}
    if(top>base+6){
      if(j%4===2||j%4===1)gallery(w,f,u,base+3.424,2.859,2.529,m,4)
      else {sash(w,f,u,base+3.617,m,false,1.148,2.113);balcony(f,u,base+3.509,2.113,.814,iron)}
    }
    if(top>base+9.12)sash(w,f,u,base+6.973,m,false,1.099,1.668)
    if(j%3===2)light(w,f,u+b*.5+.284,y+3.269,.533)
  }
  lines(f,.124,f.L-.279,3.879)
}
export function soulFront(w,f,top){
  domestic(w,f,soulDoors.slice(0,-1),()=>top,[bottle,spruce,0x324247,0x745343,walnut,blue,0x4a5147,0x52635a])
  café(w,f,soulDoors.at(-1),5,0x43423b)
  gallery(w,f,47.733,4.593,3.489,2.741,bottle,6)
  sash(w,f,47.733,8.477,spruce,true)
  lintel(f,f.L/2,top-.226,f.L,.281)
}

const uptown=[[3.108,1.483,.478,2.719],[8.738,1.194,.473,2.693],[13.235,1.379,.423,2.589],
  [18.291,1.305,.577,2.797],[23.827,1.169,.48,2.602],[28.475,1.136,.417,2.869],
  [32.191,2.716,2.167,3.026],[37.127,1.263,.392,2.633],[41.825,1.463,.458,2.753]]
const bishopEast=[[3.183,1.334,.437,2.915],[8.014,1.25,.536,2.668],[12.142,1.525,.498,3.11],
  [17.072,1.391,.403,2.62],[21.33,1.191,.422,2.711],[26.061,1.473,.546,2.651],
  [30.513,1.318,.389,2.677],[35.389,1.546,.457,2.536],[39.511,1.164,.388,2.601],[43.759,1.197,.541,2.708]]
const get=(id,edge)=>id===261427489&&edge===1?uptown:id===261427496&&edge===7?bishopEast:null
export function bishopCuts(id,edge){
  return get(id,edge)?.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
function grocery(w,f){
  const door=uptown[6],[u,b,d,h]=door,y=room(w,f,door,0x3d4942)
  const colors=[0x697638,0x56612b,0x86362b,0xc98733,0x9e4142,0xb5925c,0xe4ce7c]
  for(let i=0;i<5;i++){
    const v=.532+i*.386
    f.box(u,y+v,-1.534,b-.221,.056,.56,cream)
    for(let k=0;k<14;k++){
      const x=u+(k-6.5)*.166
      const c=colors[(i*9+k*3)%7]
      f.box(x,y+v+.159,-1.425,.146,.261,.207,c)
      f.box(x,y+v+.127,-1.311,.133,.061,.018,cream)
    }
  }
  f.box(u,y+2.852,.092,b+.381,.507,.214,0x344b3e)
  label(w,f,6,u,y+2.851,.209,b+.355,.489,744)
  for(const s of both){
    frame(f,u+s*.893,y+1.371,.098,.832,2.427,.059,0x37523e)
    glass(w,f,u+s*.893,y+.196,.083,.761,2.323)
  }
  f.box(u,y+.166,.057,b,.143,.359,lightStone)
  gallery(w,f,u,y+4.419,3.319,2.519,0x425140,5)
  sash(w,f,u,y+7.982,spruce,true)
}
export function bishopHomes(w,f,id,edge,bays){
  // Three small outlines from the street survey overlap the inferred
  // block. Their exposed returns are already covered by the long wall.
  if((id===1224769995||id===1224769997)&&edge===3)return true
  const doors=get(id,edge)
  if(!doors)return false
  const east=doors===bishopEast
  const colors=east?[spruce,0x26473b,0x455553,blue,walnut,walnut,0x424536,0x233b39,0xa58e51,0xc59342]:
    [0x514535,0x334536,0x403128,blue,0x844639,0x54452e,bottle,spruce]
  const roof=u=>bays[Math.min(bays.length-1,Math.floor(u/f.L*bays.length))].roof
  domestic(w,f,doors.filter(d=>d!==uptown[6]),roof,colors)
  if(!east)grocery(w,f)
  else{
    const y=f.grade(.817)
    disc(f,.673,y+3.247)
    label(w,f,8,.666,y+2.714,.141,.749,.328,133)
    label(w,f,7,1.057,y+2.267,.149,.968,.216,626)
    for(let i=0;i<11;i++)f.box(.666,y+.173+i*.357,.057,1.312,.346,.122,lightStone)
  }
  for(const b of bays)lintel(f,b.centre,b.roof-.163,b.width+.013,.331)
  return true
}

