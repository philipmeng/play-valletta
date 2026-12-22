import * as T from 'three'
import {surface,glass} from './storefront.js'
import {annaFrame,annaWire,annaPipe} from './annaStreet.js'
import {crown} from './merchantsStone.js'
import {gallery,sash,ledge} from './ursulaCentral.js'
import {consoleStone} from './christopher.js'

// Looking uphill from San Duminku in Rhododendrites' 80653, the shop
// stands between a pair of blue panels and a single low brown doorway.
// Coordinates are on the full Merchants Street frame of 261426805.
export const dolceriaStart=33.26
export const dolceriaCuts=[
  [37.778,1.153,.716,2.84],[40.812,1.216,.763,2.816],
  [42.951,1.389,.711,2.848],[46.181,2.894,1.95,2.75],
  [50.957,1.288,.706,2.447]
]
const S=[-1,1],pi=Math.PI,stone='stone',light='light',iron=0x302e2b,
  blue=0x134a83,royal=0x163d6d,navy=0x152c45,white=0xe7e2d3,
  straw=0xdfc292,coffee=0x4a332d,cream=0xeee4c8,bronze=0x976945
const study=q=>['me-light',1920,1440,q]
const sweets=study([1641,827,1685,802,1689,933,1642,944])
const shutters=study([1822,501,1858,488,1858,652,1821,664])
const side=study([1530,459,1559,457,1559,577,1531,582])
const timber=study([1529,610,1564,605,1564,677,1531,681])
const panels=study([1519,839,1534,832,1534,958,1519,962])
function rim(f,x,y,d,b,h,c,t=.051){
  for(const s of S){
    f.bar(x+s*b/2,y,d,t,h+t,.042,c)
    f.bar(x,y+s*h/2,d,b-t,t,.049,c)
  }
}
function signs(w){
  const c=document.createElement('canvas');c.width=1024;c.height=512
  const ctx=c.getContext('2d')
  ctx.textAlign='center';ctx.textBaseline='middle'
  function label(s,x,y,max,font,col){
    ctx.font=font;ctx.fillStyle=col;ctx.fillText(s,x,y,max)
  }
  ctx.fillStyle='#454445';ctx.fillRect(0,0,1024,254)
  label('C. Camilleri',516,104,878,'italic 168px Georgia','#181718')
  label('C. Camilleri',513,99,878,'italic 168px Georgia','#e5d9ba')
  label('D O L C E R I A',512,217,624,'37px Georgia','#e1d4b4')
  ctx.fillStyle='#efe0c1';ctx.fillRect(0,255,1024,257)
  label('C. CAMILLERI   DOLCERIA',509,335,974,'84px "Times New Roman", serif','#835e44')
  ctx.fillStyle='#86775f';ctx.fillRect(0,266,1024,4);ctx.fillRect(0,406,1024,4)
  ctx.fillStyle='#162838';ctx.fillRect(0,419,148,93)
  label('153',75,467,119,'bold 60px Georgia','#fff3db')
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  w.mats.dolceriaText=new T.MeshStandardMaterial({map,roughness:.77,name:'Camilleri fascia and valance'})
}
function sign(f,x,y,d,b,h,a,t,v,r){
  surface(f,['dolceriaText',1024,512,[a,t,v,t,v,r,a,r]],x,y,d,b,h)
}
function entry(f,i){
  const [x,b,depth,h]=dolceriaCuts[i],g=f.grade(x),d=-depth+.082
  const brown=i===4,stoneDoor=i===0,col=brown?coffee:stoneDoor?0x7e6d4b:navy
  f.box(x,g-.026,-depth/2+.028,b+.029,.193,depth+.129,'paving')
  f.box(x,g+h/2,d-.051,b,h,.054,col)
  for(const s of S){
    const u=x+s*(b/2+.096)
    f.box(u,g+h/2,.053,.201,h,.119,stone)
    if(!brown)f.box(u-s*.036,g+h/2,.112,.081,h,.083,light)
  }
  f.box(x,g+h+.094,.064,b+.394,.191,.138,stone)
  if(brown){
    for(const s of S){
      const u=x+s*b*.243
      f.bar(u,g+h/2,d,b*.45,h-.139,.055,0x573c31)
      rim(f,u,g+1.587,d+.052,b*.358,1.449,coffee)
      f.bar(u,g+1.587,d+.062,b*.314,1.384,.041,0x2d2925)
      glass(f.w,f,u,g+.915,d+.094,b*.318,1.342)
      rim(f,u,g+.46,d+.066,b*.341,.551,0x835b48)
      f.bar(u,g+.46,d+.073,b*.264,.426,.043,0x47332a)
    }
    f.ball(x-.094,g+1.107,d+.118,.05,.034,.052,bronze)
  }else{
    surface(f,panels,x,g+.143,d,b-.085,h-.197)
    rim(f,x,g+h/2,d+.031,b-.101,h-.099,col,.073)
    f.bar(x+.361*b,g+1.211,d+.1,.036,.546,.053,0xa79369)
    f.bar(x,g+.201,d+.047,b,.259,.047,navy)
    if(stoneDoor){
      f.box(x,g+.106,-.228,b,.129,.526,'paving')
      f.box(x,g+h+.223,.071,b+.611,.117,.189,light)
      for(const s of S)f.box(x+s*.836,g+.304,.126,.437,.701,.24,0x373637)
    }
  }
}
function awning(f,x,y){
  // The cream canopy projects out from the metal fascia. It is seen
  // foreshortened over the uphill doorways in the street photograph.
  const w=3.212,d=1.248
  f.box(x,y+3.079,.116,w-.108,.611,.179,0x42403d)
  sign(f,x,y+2.787,.211,w-.131,.572,1,3,1022,250)
  f.box(x,y+3.432,.194,w+.058,.106,.231,0x948979)
  f.box(x,y+3.241,.811,w,.047,Math.hypot(.348,d),cream,0,.272)
  f.bar(x,y+3.068,1.436,w+.062,.056,.094,white)
  f.bar(x,y+2.944,1.437,w,.239,.036,cream)
  sign(f,x,y+2.828,1.458,w-.012,.236,1,257,1023,413)
  for(const s of S){
    const a=x+s*(w/2-.059)
    f.bar(a,y+3.251,.813,.034,.063,1.315,white,0,.271)
    f.bar(a,y+2.977,.806,.034,.037,1.228,0x726d61,0,-.123)
    f.bar(a,y+3.177,.165,.096,.492,.225,iron)
    f.ball(a,y+3.414,.252,.062,.078,.079,white)
  }
}
function shop(f){
  const [x,b,d,h]=dolceriaCuts[3],y=f.grade(x),left=x-b/2,right=x+b/2
  const door=left+.674,caseX=x+.684
  f.box(x,y-.034,-d/2+.032,b,.247,d+.125,'paving')
  f.box(x,y+1.413,-d+.071,b,2.75,.119,0x453328)
  f.box(x,y+h-.043,-d/2,b,.078,d,0x796452)
  f.box(x,y+h-.202,-.995,2.447,.033,.093,0xffdd99)
  for(const s of S){
    f.box(x+s*(b/2-.057),y+h/2,-.29,.119,h,.657,royal)
    f.box(x+s*(b/2+.044),y+h/2,.081,.106,h+.087,.145,blue)
  }
  f.box(door,y+1.268,-1.669,1.339,2.438,.083,navy)
  for(let j=0;j<2;j++){
    const a=door+(j-.5)*.563
    f.box(a,y+1.323,-1.601,.55,2.463,.061,blue)
    f.box(a,y+.416,-1.566,.461,.632,.048,royal)
    rim(f,a,y+.424,-1.541,.389,.495,blue)
    for(let k=0;k<4;k++)for(const s of S){
      const v=y+.967+k*.441
      f.box(a+s*.12,v,-1.55,.197,.401,.031,0x263641)
      glass(f.w,f,a+s*.12,v-.197,-1.527,.185,.392)
    }
  }
  f.bar(door+.105,y+1.084,-1.483,.04,.36,.059,bronze)
  f.bar(door,y+2.642,-1.551,1.163,.175,.053,0x294758)
  // Folding shutters stay in the reveals. The counter is behind a clear
  // pane, with a second layer of shelving well back in the room.
  for(const s of S)for(let j=0;j<2;j++){
    const u=door+s*(.61-j*.057)
    f.bar(u,y+1.345,-.329,.065,2.617,.726,blue)
    for(let k=0;k<5;k++)f.bar(u-s*.038,y+.315+k*.531,-.324,.023,.447,.588,k?navy:royal)
    for(let k=0;k<5;k++)f.bar(u-s*.047,y+.553+k*.532,-.324,.026,.036,.714,blue)
  }
  surface(f,sweets,caseX,y+.632,-1.481,1.448,1.962)
  f.box(caseX,y+.466,-.351,1.465,.794,.914,royal)
  rim(f,caseX,y+.46,.132,1.333,.514,blue,.061)
  for(const k of [0,1,2]){
    const v=y+.863+k*.283
    f.bar(caseX,v,-.101,1.431,.034,.434,0xf2dfbc)
    f.bar(caseX,v+.012,.112,1.435,.05,.03,bronze)
    for(let j=0;j<6;j++){
      const a=caseX+(j-2.5)*.227
      f.column(a,v+.042,-.083,.115,.082,.029,white,10)
      const col=[0x9c5727,0xdc9747,0x88452f,0xe7b873][(j+k)%4]
      if(k===1){
        f.column(a,v+.092,-.079,.077,.097,.073,col,9)
        f.ball(a,v+.139,-.08,.079,.032,.078,cream)
        f.ball(a,v+.17,-.08,.024,.019,.024,0x962c23)
      }else{
        f.ball(a,v+.102,-.08,.101,.061,.077,col,7)
        for(const s of S)f.bar(a+s*.038,v+.154,-.08,.011,.01,.077,cream,.133)
      }
    }
  }
  for(const u of [left+.053,left+1.347,right-.051])f.bar(u,y+h/2,.115,.088,h+.051,.084,blue)
  f.bar(x,y+h-.093,.121,b,.178,.117,royal)
  glass(f.w,f,caseX,y+.841,.153,1.455,1.793)
  f.bar(left-.331,y+1.677,.111,.453,.621,.188,royal)
  f.bar(left-.331,y+1.677,.209,.369,.517,.035,0xede4ce)
  for(let j=0;j<8;j++)f.bar(left-.339,y+1.84-j*.043,.231,.237-(j%3)*.029,.009,.012,coffee)
  sign(f,left-.343,y+2.192,.127,.192,.132,1,421,146,509)
  f.box(left-.343,y+2.259,.058,.207,.152,.128,bronze)
  awning(f,x,y)
}
function plant(f,x,s,tall=false){
  const y=f.grade(x),z=.178,h=s*(tall?.756:.329),r=.161*s
  f.column(x,y+h/2-.019,z,r,r*.776,h+.042,tall?0x383a35:0x912e31,11)
  f.column(x,y+h-.027,z,r+.009,r+.009,.051,0x443a2c,11)
  for(let j=0;j<11;j++){
    const a=j*2.399,t=j/10,H=(.484+.279*Math.sin(j*7))*s,R=(.161+.13*t)*s
    const p=f0=>[x+Math.cos(a)*R*f0,y+h+H*f0,z+.132*Math.sin(a)*f0]
    if(tall){
      const q=new T.Shape()
      q.moveTo(-.011,0);q.quadraticCurveTo(-.078,H*.619,0,H)
      q.quadraticCurveTo(.077,H*.436,.014,0);q.closePath()
      const g=new T.ExtrudeGeometry(q,{depth:.007,bevelEnabled:false,curveSegments:3})
      f.solid(x+.044*Math.cos(a),y+h-.028,z+.039*Math.sin(a),g.rotateZ(.308+.179*Math.cos(a)).rotateY(a),j%3?0x405838:0x848644)
    }else{
      annaWire(f,[p(0),p(.63),p(.96)],.007,0x423d20,3)
      for(const k of [.61,.98]){
        const tilt=.675*Math.sin(a+2.61*k)
        f.solid(...p(k),new T.SphereGeometry(1,6,4).scale(.097,.176,.032).rotateZ(tilt).rotateY(.288*Math.sin(a)),
          [0x3c562f,0x5b733e,0x2e432a,0x59704d][(j+(k>.7?2:0))%4])
      }
    }
  }
}
function lantern(f,x,y){
  annaWire(f,[[x,y-.447,.149],[x,y-.239,.155],[x,y-.069,.241],[x,y,.395],[x,y,.966]],.025,iron)
  annaWire(f,[[x,y-.298,.108],[x,y-.02,.51],[x,y-.08,.675],[x,y-.211,.648],[x,y-.154,.543]],.012,iron)
  for(const v of [-.234,-.442])f.bar(x,y+v,.083,.092,.091,.143,iron)
  f.column(x,y-.096,.843,.019,.025,.192,iron)
  f.column(x,y-.217,.843,.051,.279,.149,iron,4)
  f.column(x,y-.535,.843,.246,.124,.498,0xf4ebce,4)
  f.column(x,y-.824,.843,.144,.071,.116,iron,4)
  for(let k=0;k<4;k++){
    const a=pi*k/2
    annaWire(f,[.245,.129].map((r,i)=>[x+r*Math.cos(a),y-.298-i*.485,.843+r*Math.sin(a)]),.016,iron,4)
  }
}

function ironwork(f,x,y,b,deep=false){
  const z=deep?.722:.264
  if(deep){
    ledge(f,x,y-.031,b+.173,z+.056)
    for(const v of [-.41,0,.41])consoleStone(f,x+b*v,y-.131,z)
    for(const v of [.038,.293,.571,.804,1.053]){
      f.bar(x,y+v,z,b,.031,.034,0x816b53)
      for(const s of S)f.bar(x+s*b/2,y+v,z/2,.031,.03,z,0x715f49)
    }
    for(let i=0;i<6;i++)f.bar(x+(i/5-.5)*b,y+.529,z,.033,1.087,.038,0x89755c)
  }else{
    for(let j=0;j<=16;j++){
      const u=x+(j/16-.5)*b
      annaWire(f,[[u,y,.201],[u,y+.161,.401],[u,y+.363,.432],[u,y+.654,.24],[u,y+1.013,.234]],.014,iron,8)
      if(j<16)f.solid(u+b/32,y+.947,.236,new T.TorusGeometry(b/33,.011,4,10),iron)
    }
    for(const v of [.048,.873,1.014])f.bar(x,y+v,.24,b+.054,.029,.043,iron)
    for(const s of S)f.bar(x+s*b/2,y+.527,.186,.044,1.067,.157,iron)
  }
}
function oriel(f,x,y,b,h,c,n){
  gallery(f,x,y,b,c,n,h,.871)
  for(const s of S){
    const g={solid:(a,v,d,geo,m)=>f.solid(x+s*(b/2+d),v,.431,geo.rotateY(s*pi/2),m)}
    surface(g,side,0,y+.829,.035,.622,h-1.424)
    surface(g,timber,0,y+.136,.046,.637,.474)
    f.bar(x+s*(b/2+.051),y+1.524,.429,.046,h-1.428,.043,c)
  }
}
function homes(f,top){
  // The short rail at Camilleri is almost flush. The rusted rails on
  // the upper floors stand on projecting limestone ogees.
  const y=f.grade(46.181)
  oriel(f,41.998,y+3.754,2.771,2.418,0xd7be8c,4)
  oriel(f,37.86,y+4.338,2.714,2.517,white,4)
  sash(f,46.181,y+3.502,1.699,1.145,coffee,'d')
  ironwork(f,46.181,y+3.477,2.083)
  sash(f,46.181,y+5.412,1.183,1.671,white)
  const a=50.957
  f.box(a,y+3.779,.081,1.562,1.721,.163,stone)
  surface(f,shutters,a,y+3.067,.171,1.297,1.359)
  rim(f,a,y+3.747,.206,1.353,1.447,0x724042)
  f.bar(a,y+3.747,.226,.061,1.446,.062,0x672c30)
  for(let i=0;i<19;i++)f.bar(a,y+3.093+i*.074,.218,1.263,.023,.034,0x743633)
  sash(f,a,y+6.513,1.167,1.826,white)
  sash(f,34.981,y+4.669,1.376,2.109,white)
  ironwork(f,34.981,y+4.736,1.774)
  for(const [x,c]of [[34.981,white],[37.891,cream],[41.998,straw],[46.181,cream],[50.957,white]]){
    const lower=x<40?y+8.041:x<45?y+7.218:y+8.479
    for(let j=0;j<4;j++){
      const q=lower+j*3.791
      if(q>top-1.838)continue
      if(j<2&&(x===37.891||x===34.981&&j===1))oriel(f,x,q,2.479,2.358,c,4)
      else {
        sash(f,x,q,1.239,Math.min(2.097,top-q-.693),c,j>1?'l':'')
        if((!j&&x>40)||(j===1&&x===41.998))ironwork(f,x,q-.045,2.145,true)
      }
    }
  }
  const k=f.L
  // Keep the blank pier of the red-shuttered corner. The side door,
  // tables and sign at 39B are built separately in dominicStreet.
  for(const [a,b]of [[dolceriaStart,39.198],[39.198,48.267],[48.267,k]]){
    crown(f,a,b,top,.408)
    f.box((a+b)/2,top+.193,.073,b-a,.416,.22,stone)
    f.box((a+b)/2,top+.384,.094,b-a,.069,.268,light)
  }
  annaPipe(f,39.223,f.grade(39.223)+.145,top-f.grade(39.223)-.811,0x68594c)
  for(const t of [0,.083]){
    annaWire(f,[[33.516,y+6.489+t,.117],[38.355,y+6.982+t,.181],[41.66,y+7.066+t,.126],
      [44.035,y+6.493+t,.201],[47.833,y+7.932+t,.181],[52.612,y+8.722+t,.149],[k,y+8.69+t,.158]],.016,iron,21)
  }
  annaWire(f,[[44.313,y+6.639,.128],[44.391,y+5.328,.17],[44.341,y+3.347,.172],[46.517,y+3.478,.2]],.014,iron,12)
}
export function dolceria(w,face,top){
  const f=annaFrame(w,face)
  signs(w)
  const u=34.981,g=f.grade(u)
  f.box(u,g+1.403,.032,2.204,2.838,.092,0x7f796e)
  for(let j=0;j<34;j++)f.bar(u,g+.092+j*.081,.111,2.084,.076,.047,0xb9b2a6)
  for(const s of S)f.box(u+s*1.117,g+1.384,.082,.147,2.784,.149,stone)
  for(const i of [0,1,2,4])entry(f,i)
  shop(f)
  const y=f.grade(46.181)
  plant(f,44.011,.962,true);plant(f,44.391,.527,true)
  plant(f,47.513,1,true);plant(f,48.451,1.076)
  f.bar(48.116,y+1.214,.096,.501,.838,.164,0x687174)
  for(let i=0;i<19;i++){
    const v=y+3.533-i*.089,x=47.887+.076*Math.cos(i*.65)+Math.max(i-9,0)*.021
    f.solid(x,v,.176,new T.SphereGeometry(1,5,4).scale(.039,.085,.033).rotateZ(i%2?.61:-.81),
      [0x485d34,0x526e45,0x718453][i%3])
  }
  lantern(f,48.597,y+4.412)
  lantern(f,39.614,y+4.539)
  homes(f,top)
  f.finish()
}
