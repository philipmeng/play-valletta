import * as T from 'three'
import {sheet} from './republic.js'
import {glass,surface} from './storefront.js'

// Triq id-Dejqa. Looking into the north windows, u increases towards
// St George's Square. The southern walls run in the opposite direction.
// All setbacks and the openings cut into the city shell share this survey.
const LAW=141054675, NORTH=730429485, HOTEL=391539983, LINK=391539985, CLUB=391539982
const stone='stone',pale='light',iron='iron',gold=0xb29254,cream=0xe2d6bc,
  paper=0xf8ecd3,black=0x222326,slate=0x353739,dark=0x21211f,green=0x1c4033,
  walnut=0x523528,navy=0x164162,wine=0x842626,blue=0x185083,sides=[-1,1],pi=Math.PI
const archBays=Array.from({length:11},(_,i)=>[4.45+i*6.164,4.995,3.34,6.355])
const northBays=[
  [1.588,2.157,1.25,2.859], [8.076,2.375,3.766,3.389],
  [32.838,2.515,2.667,3.17], [46.882,1.772,1.877,3.077],
  [54.223,4.743,2.081,3.267], [63.655,2.535,2.963,3.155],
  [76.833,2.315,2.245,2.93]
]
const hotelBays=[[11.362,4.557,3.774,3.896],[22.977,3.448,1.862,3.338]]
const linkBays=[[3.247,2.031,1.29,3.067]]
const southBays=[[2.558,2.629,1.257,2.858],[26.494,3.766,1.328,3.327]]
export const centreRecesses=[
  [LAW,{edge:3,bays:()=>archBays}], [NORTH,{edge:0,bays:()=>northBays}],
  [HOTEL,{edge:3,bays:()=>hotelBays}], [LINK,{edge:7,bays:()=>linkBays}],
  [CLUB,{edge:3,bays:()=>southBays}]
]
const photos={yard:['sc-yard',960,640],arches:['sc-court',1280,1440],
  bridge:['sc-bridge',1280,853],doors:['sc-doors',1280,853]}
function sample(w,f){
  const map=sheet(w,f)
  return (key,quad,...rest)=>{
    const [image,W,H]=photos[key]
    map(image,quad.map((p,i)=>960*p/(i%2?H:W)),...rest)
  }
}
const panels=[
  ['32'],['34'],['46'],['54'],['55'],['63'],['173'],
  ['QORTI TAL-FAMILJA','FAMILY COURT'],['THE LITTLE CUCINA'],['IL BOCCONE'],
  ['PALAZZO PRECA','R E S T A U R A N T'],['CARCASS','T H E   C I T Y   B A R'],
  ['GRAND CENTRAL','6 3    S T R A I T    S T R E E T'],['M&S','S I M P L Y   F O O D'],
  ['PAPANNIS','ITALIAN  TRATTORIA'],['KUNĊETT','A R T    K A F È'],
  ['THE EMBASSY','V A L L E T T A    H O T E L'],['A K I'],['TRIQ ID-DEJQA','STRAIT STREET'],
  ['PARKING RESERVED','FOR COURT OFFICIALS'],['MARKS & SPENCER'],['WC'],['45'],
  ['GIN','& TAPAS'],['56']
]
function signs(w,f){
  if(!w.mats.straitSigns){
    const c=document.createElement('canvas');c.width=1024;c.height=panels.length*144
    const ctx=c.getContext('2d')
    ctx.textAlign='center';ctx.textBaseline='middle'
    for(const [i,[text,sub]] of panels.entries()){
      const single=text.length<4,mid=144*i+72
      ctx.fillStyle=i===11?'#ff5944':i===12||i===16?'#e9d3a9':i===7||i===18||i===19||i<=6||i===22||i===24?'#201f1e':'#fff5dc'
      const font=[7,8,11,12,13,15,17,19,20,21].includes(i)?'Arial':'Georgia'
      ctx.font=(i===11?'800 ':i===16?'400 ':'600 ')+(single?120:sub?89:103)+'px '+font
      ctx.fillText(text,512,mid-(sub?22:0),998)
      if(sub){
        ctx.font='600 '+(i===19?47:40)+'px Arial'
        ctx.fillText(sub,512,mid+42,964)
      }
    }
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.straitSigns=new T.MeshStandardMaterial({name:'Strait Street lettering',map,alphaTest:.25,side:T.DoubleSide,roughness:.65,emissive:0xffffff,emissiveIntensity:.24,emissiveMap:map})
  }
  return (id,x,y,d,b,h,side=0)=>{
    const small=panels[id][0].length<4
    const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
    for(let i=0;i<4;i++)uv.setXY(i,small?.5+.39*(uv.getX(i)-.5):uv.getX(i),1-(id+.018+.964*(1-uv.getY(i)))/panels.length)
    if(side)g.rotateY(side*pi/2)
    f.solid(x,y,d,g,w.mats.straitSigns)
  }
}

function arc(f,u,y,d,r,h,t,depth,m){
  const a=new T.Shape()
  a.absellipse(0,0,r+t,h+t,0,pi,false,0);a.lineTo(-r,0)
  a.absellipse(0,0,r,h,pi,0,true,0);a.closePath()
  f.solid(u,y,d,new T.ExtrudeGeometry(a,{depth,curveSegments:11,bevelEnabled:false}),m)
}
function stick(f,x,y,z,u,v,d,r,m=iron){
  const a=new T.Vector3(u-x,v-y,d-z),g=new T.CylinderGeometry(r,r,a.length(),5,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),a.normalize()))
  f.solid((x+u)/2,(y+v)/2,(z+d)/2,g,m)
}
function cap(f,u,y,d,b,h,m){
  f.solid(u,y,d,new T.CircleGeometry(b/2,16,0,pi).scale(1,h/(b/2),1),m)
}
function course(f,a,b,y,reach=.32){
  for(const [dy,h,d,m] of [[-.139,.21,.55,stone],[.006,.09,1,pale],[.078,.061,1.08,cream]]){
    f.box((a+b)/2,y+dy,d*reach/2-.008,b-a,h,d*reach,m)
  }
}
function frame(f,x,y,d,b,h,t,m,reach=.099){
  for(const side of sides){
    f.box(x+side*(b+t)/2,y+h*.5,d,t,h,reach,m)
    f.box(x,y+h*(1+side)*.5+side*t*.5,d,b+t*2,t,reach,m)
  }
}
function number(f,type,x,b,i){
  f.box(x,b+1.77,.106,.252,.178,.081,paper)
  type(i,x,b+1.77,.15,.347,.138)
}
function consoleStone(f,x,y,depth=.777){
  f.box(x,y-.093,depth*.5,.218,.18,depth,pale)
  f.box(x,y-.347,depth*.352,.19,.216,depth*.77,pale,0,-.651)
  f.box(x,y-.529,.111,.216,.163,.252,stone)
}
function railing(f,x,y,b,d,c=iron,scroll=false){
  const n=Math.ceil(b/.174)
  for(const k of [.062,.89,.989])f.box(x,y+k,d,b,.033,.048,c)
  for(let j=0;j<=n;j++){
    const t=x+(j/n-.5)*b
    f.box(t,y+.512,d,.026,.933,.026,c)
    if(scroll&&j!==n)f.solid(t+b/(2*n),y+.702,d,new T.RingGeometry(.058,.074,8,1,.256,5.653),c)
  }
  for(const s of sides)f.box(x+s*b/2,y+.989,d*.5,.05,.048,d,c)
}
function sash(f,x,y,b,h,c=green,flags=''){
  const mid=y+h*.5
  frame(f,x,y,.06,b,h,.122,pale,.156)
  f.box(x,mid,.068,b,h,.064,black)
  f.box(x,mid,.104,b-.114,h-.142,.017,'glass')
  for(const s of [-1,0,1])f.box(x+s*(b-.064)/2,mid,.144,.066,h,.078,c)
  for(const t of [0,.342,.682,1])f.box(x,y+.044+t*(h-.088),.145,b,.061,.078,c)
  f.box(x,y-.103,.134,b+.346,.134,.273,stone)
  if(flags.includes('s'))for(const s of sides){
    const t=x+s*b*.696
    f.box(t,mid,.18,b*.346,h,.103,c)
    for(let j=1;j<10;j++)f.box(t,y+h*j/10,.244,b*.292,.059,.061,c,0,-.471)
  }
  if(flags.includes('r')){
    f.box(x,y-.133,.323,b+.526,.159,.738,pale)
    for(const s of sides)consoleStone(f,x+s*b*.413,y-.211,.561)
    railing(f,x,y-.048,b+.437,.602,flags.includes('p')?0xd2c4a9:c,true)
  }
}
function gallery(f,p,x,y,b,h,c,n=5){
  const d=.773
  f.box(x,y-.051,d*.51,b+.171,.184,d+.184,pale)
  for(let j=0;j<4;j++)consoleStone(f,x+(j/3-.5)*(b-.324),y-.122,d)
  f.box(x,y+h*.494,d*.487,b,h-.029,d-.03,c)
  f.box(x,y+h*.57,d,b-.081,h*.523,.061,'glass')
  for(const s of sides){
    const t=x+s*b*.5
    f.box(t,y+h*.572,d*.51,.056,h*.537,d-.133,'glass')
    f.box(t,y+h*.569,d*.581,.081,h*.542,.041,c)
    for(const k of [.317,.591,.833])f.box(t,y+k*h,d*.512,.083,.052,d,c)
    f.box(t,y+h*.149,d*.522,.032,h*.211,d*.712,c)
  }
  for(let i=0;i<=n;i++){
    const v=x+(i/n-.5)*b
    f.box(v,y+h*.49,d+.035,i===0||i===n?.09:.055,h*.961,.073,c)
    if(i<n){
      const u=v+b/(2*n)
      f.box(u,y+h*.164,d+.032,b/n-.082,h*.205,.033,dark)
      f.box(u,y+h*.164,d+.057,b/n-.136,h*.165,.051,c)
    }
  }
  for(const k of [.034,.305,.576,.837,.927])f.box(x,y+h*k,d+.038,b+.135,k===.576?.041:.091,.081,c)
  f.box(x,y+h-.024,d*.531,b+.312,.142,d+.255,c)
  for(const s of sides)p('arches',[472,99,561,116,562,249,476,234],x+s*(b/2+.047),y+.116,.409,.64,.526,{side:s,gain:1.58,sx:1,sy:2})
}
function door(f,x,y,b,h,c,arch=false){
  f.box(x,y+h/2,.046,b,h,.104,black)
  for(const s of sides){
    const t=x+s*.243*b
    f.box(t,y+h/2,.11,.474*b,h-.076,.061,c)
    for(const k of [.22,.704]){
      f.box(t,y+h*k,.15,b*.389,h*.367,.019,black)
      f.box(t,y+h*k,.17,b*.352,h*.334,.032,c)
    }
    f.box(x+s*.084,y+1.201,.191,.027,.277,.032,gold)
  }
  frame(f,x,y,.082,b,h,.154,pale,.223)
  if(arch){
    cap(f,x,y+h+.076,.091,b,b*.431,black)
    arc(f,x,y+h+.076,.03,b/2,b*.431,.174,.188,pale)
    for(const t of [-.68,0,.68])f.box(x+Math.sin(t)*b*.22,y+h+.084+Math.cos(t)*b*.212,.112,.034,b*.41,.032,iron,-t)
  }else f.box(x,y+h+.217,.162,b+.46,.111,.351,stone)
}
function light(f,x,y,d=.497){
  f.box(x,y-.109,.084,.119,.38,.14,iron)
  f.box(x,y,d*.5,.043,.043,d,iron)
  stick(f,x,y-.244,.147,x,y,d*.78,.018)
  f.column(x,y-.08,d,.055,.202,.123,iron,4)
  f.column(x,y-.301,d,.176,.119,.311,0xffe3a6,4)
  f.column(x,y-.491,d,.134,.081,.079,iron,4)
  for(const s of sides)f.box(x+s*.104,y-.295,d,.023,.327,.027,iron,s*-.132)
}
function screen(f,type,x,y,depth,width,height,sign,c,metal=gold){
  f.box(x,y,depth,width,height,.096,c)
  frame(f,x,y-height/2,depth+.039,width,height,.035,metal,.046)
  type(sign,x,y,depth+.054,width*.947,height*.862)
}
function room(f,bay,wall=cream,floor=0xc5ada0){
  const [x,b,d,h]=bay,y=f.grade(x)+.076
  f.box(x,y-.12,-d/2,b,.24,d+.015,floor)
  f.box(x,y+h-.148,-d/2,b,.144,d,0xddd4c1)
  f.box(x,y+h/2,-d+.066,b,h,.103,wall)
  for(const s of sides)f.box(x+s*(b/2-.036),y+h/2,-d/2,.081,h,d,wall)
  for(const s of sides){
    f.column(x+s*b*.235,y+h-.259,-d*.416,.079,.075,.073,black,7)
    f.column(x+s*b*.235,y+h-.291,-d*.416,.063,.066,.035,0xffe8ad,7)
  }
  return y
}
function stool(w,f,x,d,y=f.grade(x)){
  f.column(x,y+.73,d,.164,.162,.055,walnut,8)
  for(const v of sides)for(const t of sides)
    f.box(x+t*.11,y+.35,d+v*.107,.025,.696,.033,slate,t*.058,-v*.068)
  for(const v of sides){
    f.box(x,y+.233,d+v*.117,.255,.021,.028,slate)
    f.box(x+v*.117,y+.233,d,.026,.021,.256,slate)
  }
  w.block(...f.at(x,d),.285,.286,f.yaw)
}
function barRow(f,x,y,d,width,count){
  f.box(x,y,d,width,.055,.291,walnut)
  for(let j=0;j<count;j++){
    const u=x+((j+.5)/count-.5)*width,h=.175+((7*j)%4)*.021
    const color=[0x447163,0x753b29,0x324748,0xd59d50,0x738367][j%5]
    f.column(u,y+h*.5+.034,d,.051,.053,h,color,6)
    f.column(u,y+h+.083,d,.015,.024,.102,color,6)
    f.box(u,y+.121,d+.052,.07,.07,.015,paper)
  }
}

export function straitCentre(w,f,top,id){
  const p=sample(w,f),type=signs(w,f)
  if(id===4)westRow(w,f,top,p,type)
  if(id===LAW)courts(w,f,top,p,type)
  if(id===NORTH)eastRow(w,f,top,p,type)
  if(id===HOTEL)hotel(w,f,top,type)
  if(id===LINK)annex(w,f,top,type)
  if(id===CLUB)rear(w,f,top,p,type)
}

// The twin openings of No. 32 are a high counter and a taller open
// doorway. Sample just the bar furniture, the labels and the two signs.
// The people on the left of the photograph remain outside these patches.
function yard(w,f,p,type){
  const x=18.92,y=f.grade(x)+.051
  const a=x-1.616,b=x+1.472
  f.box(x,y+1.83,.038,8.441,3.715,.08,0xc5b292)
  for(const [t,width,height,quad] of [
    [a,2.419,2.285,[252,223,404,192,405,245,253,274]],
    [b,2.72,2.707,[436,182,682,129,682,197,438,236]]
  ]){
    const h=height+.368
    f.box(t,y+h,.128,width+.142,.626,.173,walnut)
    p('yard',quad,t,y+h-.293,.22,width+.097,.584,{gain:1.44,sx:6,sy:3})
    frame(f,t,y+h-.297,.217,width+.115,.594,.033,gold,.049)
  }
  f.box(a,y+1.174,.126,2.362,2.242,.105,navy)
  p('yard',[285,295,399,284,399,454,286,444],a,y+.253,.193,2.196,1.978,{gain:1.18,sx:7,sy:5})
  for(let i=0;i<2;i++){
    f.box(a,y+1.468+.316*i,.216,2.181,.027,.059,0xc4a66f)
    for(let j=-5;j<=5;j++){
      const t=a+j*.179
      f.box(t,y+1.575+.316*i,.211,.043,.161,.028,0x70907a)
      f.box(t,y+1.578+.316*i,.231,.049,.052,.012,paper)
    }
  }
  glass(w,f,a,y+.262,.264,2.207,1.932)
  f.box(a,y+1.044,.331,2.616,.099,.465,walnut)
  f.box(a,y+.033,.241,2.582,.13,.445,pale)
  f.box(b,y+1.342,.102,2.689,2.689,.114,navy)
  p('yard',[493,241,660,218,660,461,493,454],b,y+.096,.169,2.579,2.504,{gain:1.56,sx:8,sy:6})
  frame(f,b,y+.019,.204,2.601,2.596,.074,blue,.144)
  f.box(b,y+.037,.306,2.78,.099,.57,slate)
  for(const sign of sides){
    const u=b+sign*1.241
    f.box(u,y+1.317,.34,.131,2.526,.444,blue)
    for(const k of [.329,1.987])f.box(u,y+k,.553,.119,.43,.04,navy)
  }
  for(const u of [x-3.303,x+.01,x+3.373]){
    f.box(u,y+1.137,.295,.819,.067,.511,walnut)
    f.box(u,y+.936,.263,.063,.494,.056,walnut,0,-.623)
    light(f,u,y+2.721,.388)
    stool(w,f,u+.126,.68)
  }
  for(const u of [a-.68,a+.618,b+.976])stool(w,f,u,.755)
  const tilt=Math.atan2(f.grade(x+3.9)-f.grade(x-3.9),7.8)
  f.box(x,y-.028,.418,7.925,.039,.857,0x415032,tilt)
  p('yard',[731,184,776,175,779,264,732,270],x+3.986,y+2.117,.155,.51,.854,{gain:1.41})
  number(f,type,x-.059,y,0)
  for(const [u,h,b] of [[x-2.631,2.188,.438],[x+.417,2.542,.409]]){
    const d=u<x?.341:.598
    f.box(u,y+h-.497,d,b,.866,.098,blue)
    if(u<x)p('yard',[266,308,303,306,304,353,266,351],u,y+h-.897,d+.057,b-.071,.721,{gain:1.87})
    else p('yard',[465,261,494,257,496,356,463,358],u,y+h-.892,d+.057,b-.072,.763,{gain:1.78})
  }
  // Separate bulbs hang from the loose cable above both shop signs.
  for(let j=0;j<12;j++){
    const height=k=>y+3.839-.171*Math.sin(pi*k/12)
    const u=x-3.996+j*.666
    stick(f,u,height(j),.283,u+.666,height(j+1),.283,.009)
    f.column(u,height(j)-.049,.283,.021,.028,.092,iron,5)
    f.ball(u,height(j)-.128,.283,.048,.056,.048,0xffe6a3,5)
  }
  f.box(x-3.949,y+3.201,.322,.072,.076,.701,iron)
  f.solid(x-3.949,y+2.944,.59,new T.CylinderGeometry(.255,.255,.081,18).rotateZ(pi/2),cream)
}
function westRow(w,f,top,p,type){
  const raises=[[0,12.32,top],[12.32,42.84,top+8.37],[42.84,58.53,top+1.33],[58.53,f.L,top]]
  for(const [a,b,roof] of raises){
    if(roof>top)f.box((a+b)/2,(top+roof)/2-.063,-3.946,b-a,roof-top+.126,7.892,stone)
    course(f,a,b,roof-.225,.455)
    course(f,a,b,Math.min(roof-1.55,f.grade((a+b)/2)+8.022),.169)
    const count=Math.round((b-a)/4.35)
    for(let j=0;j<count;j++){
      const x=a+(b-a)*(j+.5)/count
      const h=f.grade(x)
      if((j===0||j===count-1)&&x>12&&x<44)f.box(x,h+3.055,.103,.051,5.961,.042,iron)
      for(let k=0;k<5;k++){
        const y=h+4.604+3.554*k
        if(y+2.554>roof-.4)continue
        const c=[green,0x8a8068,0x354240,0x383531,0x665340][(j+Math.ceil(a)+k)%5]
        if((k===0&&[1,3,8,10,14,17].includes(Math.round(x/4.4)))||(k===2&&j===3))
          gallery(f,p,x,y,Math.min(3.25,(b-a)/count-.429),2.675,c)
        else sash(f,x,y,k===0?1.42:1.118,k===0?2.435:2.208,c,
          k===0&&j%2===1?'rp':k===1&&j%3===0?'s':'')
      }
    }
  }
  for(const [x,b,paint,arched] of [[2.216,1.861,walnut,true],[5.945,1.436,green,false],[9.848,1.926,navy,true],
    [13.382,1.431,0x72523b,false],[24.164,1.352,slate,false],[36.474,1.496,0x27413c,true],
    [45.219,1.756,0x394942,true],[50.031,1.341,0x4b483a,false],[59.255,1.514,green,true],
    [63.163,1.326,0x755240,false],[69.032,1.804,0x4a3926,true],[75.58,1.414,slate,false]]){
    door(f,x,f.grade(x)+.083,b,2.698,paint,arched)
  }
  for(const x of [39.637,42.563,65.842,72.387]){
    const y=f.grade(x)+.046
    frame(f,x,y,.066,2.139,2.889,.165,pale,.214)
    p('doors',[844,332,891,309,892,650,843,603],x,y,.18,2.136,2.882,{gain:3.21,sx:2,sy:3})
    for(let j=0;j<20;j++)f.box(x,y+j*.144,.19,2.149,.014,.019,0x625954)
  }
  yard(w,f,p,type)
  // The court annex has a taller, more formal threshold than the houses.
  const x=28.972,y=f.grade(x)+.089
  for(const s of sides){
    f.box(x+s*1.53,y+1.873,.116,.38,3.774,.244,pale)
    for(let i=0;i<7;i++)f.box(x+s*1.53,y+.3+i*.497,.211,.445,.467,.189,stone)
    f.box(x+s*1.495,y+3.716,.201,.58,.149,.48,pale)
  }
  door(f,x,y,2.276,3.127,0x253436)
  screen(f,type,x,y+3.632,.17,2.611,.461,7,0xd4c09b)
  course(f,x-2.026,x+2.026,y+4.057,.463)
  number(f,type,x-1.928,y,1)
  f.box(x+2.258,y+1.652,.088,.678,.442,.19,0xb7a77c)
  type(7,x+2.258,y+1.653,.196,.631,.215)
  for(let j=0;j<4;j++)f.box(x+2.258,y+1.563-j*.02,.203,.419,.007,.014,slate)
  // Gray doors and the checked window curtains at 46, looking west
  // along the same row as the photographed jamb marked 45.
  const a=53.69,z=f.grade(a)+.069
  f.box(a,z+1.644,.104,3.176,3.258,.219,0x49494a)
  surface(f,'enoteca',a,z+.083,.234,2.802,2.751)
  for(const s of sides){
    const u=a+s*1.231
    f.box(u,z+1.412,.306,.719,2.698,.157,0x686866)
    frame(f,u,z+1.017,.399,.552,1.475,.042,cream,.045)
    for(let k=0;k<5;k++)for(let j=0;j<6;j++)
      f.box(u+(k-2)*.106,z+1.166+j*.206,.405,.111,.209,.018,(k+j)%2?0xb04742:0xedddcb)
    f.box(u,z+1.831,.429,.561,.195,.036,slate)
    type(8,u,z+1.831,.453,.551,.118)
    f.box(u,z+.515,.384,.556,.64,.047,0x515350)
    f.box(u,z+.516,.417,.47,.551,.05,0x646462)
  }
  screen(f,type,a,z+3.022,.243,3.052,.41,8,slate)
  number(f,type,a+1.812,z,2)
  number(f,type,50.925,f.grade(50.925),22)
  light(f,a-1.881,z+3.045)
  for(const [lo,hi] of [[.43,13.824],[14.014,24.47],[24.47,37.78],[37.78,50.864],[50.864,68.203],[68.203,77.6]]){
    for(let j=0;j<5;j++){
      const u=lo+(hi-lo)*j/5,v=lo+(hi-lo)*(j+1)/5
      const h=t=>f.grade(t)+4.041-.126*Math.sin(pi*(t-lo)/(hi-lo))
      stick(f,u,h(u),.11,v,h(v),.11,.018)
    }
  }
  for(const u of [4.24,25.391,37.66,48.459,61.165,70.88]){
    const y=f.grade(u);f.column(u,y+3.321,.127,.044,.05,6.642,0x6d6962)
    light(f,u+.181,y+3.913,.669)
  }
}

// Squared sockets in the shell are closed with real curved soffits. They
// remain outside the walkable footprint, as in the rest of this street.
function courts(w,f,top,p,type){
  const span=6.164
  for(const [i,bay] of archBays.entries()){
    const [x,b,d,h]=bay,base=f.grade(x)+.035,spring=base+3.45,r=b/2
    const shape=new T.Shape()
    shape.moveTo(-r,2.91);shape.lineTo(-r,0)
    for(let j=1;j<=18;j++)shape.lineTo(-r*Math.cos(j*pi/18),2.467*Math.sin(j*pi/18))
    shape.lineTo(r,2.91);shape.closePath()
    f.solid(x,spring,-d+.03,new T.ExtrudeGeometry(shape,{depth:d+.046,bevelEnabled:false}),pale)
    f.box(x,base-.161,-d/2,b,.31,d+.03,'paving')
    f.box(x,base+2.796,-d+.091,b,5.62,.158,'light')
    arc(f,x,spring,.016,r,2.467,.315,.19,stone)
    arc(f,x,spring,.203,r+.282,2.76,.067,.098,pale)
    for(const s of sides){
      const u=x+s*(b/2+.241)
      f.box(u,base+1.69,.087,.488,3.486,.208,pale)
      f.box(u,base+.253,.159,.541,.533,.352,stone)
      for(const a of [0,.58,3.287,3.421])f.box(u,base+a,.184,.594,.115,.42,pale)
    }
    const zz=-d+.184
    f.box(x,base+1.644,zz,2.947,3.288,.108,dark)
    for(const s of sides){
      f.box(x+s*.701,base+1.632,zz+.084,1.371,3.156,.064,0x797969)
      for(const j of [-1,0,1])f.box(x+s*.701+j*.411,base+1.61,zz+.147,.033,3.049,.052,0x55574f)
      f.box(x+s*1.741,base+1.552,zz+.128,.409,.256,.047,navy)
    }
    f.solid(x,base+4.22,zz+.063,new T.CircleGeometry(.489,24),slate)
    f.solid(x,base+4.22,zz+.089,new T.RingGeometry(.47,.586,22),cream)
    for(let j=-3;j<=3;j++){
      const height=.901*Math.sqrt(1-(j/4)**2)
      f.box(x+j*.113,base+4.22,zz+.106,.019,height,.029,iron)
    }
    if(i!==0){
      const u=x-span/2
      f.box(u,base+1.679,.092,.681,.278,.08,0xc7b896)
      type(19,u,base+1.679,.141,.658,.221)
      if(i%2===0)p('arches',[806,763,857,763,858,828,807,828],u,base+1.52,.15,.643,.343,{gain:1.6,sx:2,sy:2})
    }
    // Deep stone consoles and intermediate pilasters sit slightly forward
    // of the arch. Use a level datum for every two bays on the uphill run.
    const y=f.grade(4.45+Math.floor(i/2)*2*span)+7.385
    course(f,x-span/2,x+span/2,y,.626)
    for(let k=-2;k<=2;k++)consoleStone(f,x+k*1.154,y-.198,.526)
    for(const s of sides){
      const t=x+s*1.48
      sash(f,t,y+.537,1.451,2.774,0x554d42)
      cap(f,t,y+3.279,.153,1.461,.802,slate)
      arc(f,t,y+3.279,.109,.73,.803,.127,.116,pale)
    }
    const mid=top-y
    for(let k=0;k<Math.floor((mid-4.62)/3.351);k++){
      const level=y+4.571+k*3.352
      for(const s of sides)sash(f,x+s*1.539,level,1.256,2.165,0x51483c)
    }
  }
  const start=4.45+10.5*span
  for(const x of [start+2.19,start+5.48,start+8.91]){
    for(let y=f.grade(x)+1.291;y<top-2.523;y+=3.642){
      sash(f,x,y,1.476,2.159,0x5a5045)
      if(y<f.grade(x)+2)for(let j=-4;j<=4;j++)f.box(x+j*.168,y+1.095,.214,.026,2.172,.034,iron)
    }
  }
  for(const x of [.754,start+.366,f.L-.522])f.box(x,(top+f.grade(x))/2,.122,.784,top-f.grade(x),.256,pale)
  course(f,0,f.L,top-.267,.636)
}

function eastRow(w,f,top,p,type){
  // OSM points locate the individual establishments within this long wall.
  // The three changes of roofline follow the surface grid over the block.
  for(const [a,b,paint,n,extra] of [[0,14.047,green,4,0],[14.047,30.547,0x463829,4,1.756],
    [30.547,41.397,0x465257,3,1.756],[41.397,58.274,0x2c3437,4,1.756],
    [58.274,69.523,0x8b7c67,3,0],[69.523,f.L,green,3,0]]){
    const roof=top+extra
    if(extra)f.box((a+b)/2,top+extra/2-.02,-2.77,b-a,extra+.04,5.54,stone)
    course(f,a,b,roof-.16,.574)
    const base=f.grade((a+b)/2)
    for(let j=0;j<n;j++){
      const x=a+((j+.5)/n)*(b-a)
      for(let k=0;k<5;k++){
        const y=base+4.415+k*3.573
        if(y+2.43>roof-.382)continue
        const bridged=x>47.33&&x<58.274
        if(!k&&Math.abs(x-51.55)<2.46)continue
        if(!bridged&&((!k&&(j===n-1||j===1&&a>15))||(k===1&&j===0&&a>0)))
          gallery(f,p,x,y,Math.min(3.14,(b-a)/n-.242),2.686,paint)
        else if(bridged){
          sash(f,x,y,2.18,2.467,slate)
          f.box(x,y+1.221,.196,.077,2.476,.101,iron)
          if(k>1){f.box(x,y-.177,.252,2.554,.124,.611,slate);railing(f,x,y-.029,2.455,.499)}
        }else sash(f,x,y,1.357,2.373,paint,!k?'r':k===2&&j%2===0?'s':'')
      }
    }
    f.box(a+.113,base+4.086,.072,.089,7.96,.094,0x65625b)
    light(f,a+.68,base+3.844)
    if(a<42)course(f,a,b,base+4.015,.167)
  }
  for(const [x,b,c,arch] of [[4.544,1.396,0x28605d,false],[15.805,1.694,green,true],
    [18.741,1.268,walnut,true],[23.472,1.705,0x594c40,false],[28.958,1.596,navy,false],
    [38.328,1.483,green,true],[42.148,1.977,walnut,true],[59.428,1.201,0x69543d,false],
    [69.932,1.938,green,true],[73.131,1.503,walnut,false]])
    door(f,x,f.grade(x)+.062,b,2.677,c,arch)
  for(const [x,b] of [[12.249,2.071],[21.108,1.711],[26.263,2.07],[36.093,1.451],[44.363,1.632]]){
    const y=f.grade(x)
    frame(f,x,y+.87,.124,b,1.932,.134,pale,.216)
    f.box(x,y+1.849,.112,b,1.941,.105,0x33372f)
    for(let j=0;j<9;j++)f.box(x+(j/8-.5)*b,y+1.842,.244,.024,1.96,.047,iron)
    for(const t of [.893,1.805,2.793])f.box(x,y+t,.254,b+.07,.035,.053,iron)
    if(x<14)for(let j=0;j<8;j++)for(const t of [1.344,2.294])
      f.solid(x+(j/8-.4375)*b,y+t,.259,new T.RingGeometry(.097,.113,10).scale(1,2.731,1),iron)
  }
  const [snack,preca,carcass,office,ms,papanni,coffee]=northBays
  for(const [bay,id,color,back] of [[snack,9,0x5f382b,'pastizzi'],[coffee,15,0x334c4b,'cafe']]){
    const [x,b,d,h]=bay,y=room(f,bay)
    surface(f,back,x,y+.11,-d+.131,b-.143,h-.4)
    f.box(x,y+.39,-.452,b-.179,.8,.624,color)
    f.box(x,y+.809,-.389,b-.117,.075,.74,woodTop)
    frame(f,x,y,.072,b,h,.099,color,.174)
    screen(f,type,x,y+h+.133,.112,b+.162,.427,id,color)
    if(id===9)glass(w,f,x,y+.878,-.083,b-.061,1.257)
    else{
      f.box(x-.703,y+1.685,-.125,.756,1.12,.057,black)
      type(15,x-.703,y+1.657,-.09,.68,.361)
      stool(w,f,x+.659,.481)
    }
  }
  // Teal front, white interior doors, roped threshold and brass chandelier.
  {
    const [x,b,d,h]=preca,y=room(f,preca,0xc1ae90,0xb9a581)
    const z=-d+.169
    f.box(x,y+1.152,z,1.511,2.28,.069,walnut)
    cap(f,x,y+2.278,z+.04,1.52,.513,walnut)
    arc(f,x,y+2.281,z+.069,.754,.509,.124,.089,cream)
    surface(f,'cafe',x,y+.038,z+.12,1.421,2.251)
    for(const s of sides){
      const q=x+s*(b/2-.183)
      f.box(q,y+1.489,-.583,.192,2.985,.928,paper)
      for(const k of [.576,1.992])frame(f,q,y+k-.384,-.099,.119,.771,.026,cream,.036)
      for(let i=0;i<3;i++){
        const t=x+s*(b/2-.107),v=-1.243-i*.607
        f.box(t,y+1.743,v,.081,.742,.524,gold)
        f.box(t-s*.052,y+1.743,v,.031,.615,.425,0x624836)
      }
      f.column(x+s*1.144,y+.457,.427,.025,.037,.906,gold)
      f.column(x+s*1.144,y+.027,.427,.117,.17,.059,gold)
      f.ball(x+s*1.144,y+.957,.427,.069,.071,.069,gold)
      stick(f,x+s*1.144,y+.907,.427,x+s*1.34,y+.826,.242,.029,wine)
      f.box(x+s*1.364,y+1.562,.087,.225,3.21,.254,navy)
    }
    for(let i=0;i<9;i++)for(let j=-2;j<=2;j++){
      const u=x+j*.397,t=-.32-i*.395
      f.box(u,y+.006,t,.269,.012,.269,(i+j)%2?0x766b60:0x927558,0,0)
      f.box(u,y+.015,t,.139,.014,.139,paper)
    }
    f.box(x,y+.01,.166,1.531,.027,.735,wine)
    f.column(x,y+2.831,-1.671,.033,.038,.844,gold)
    for(let j=0;j<6;j++){
      const u=x+.347*Math.cos(j*pi/3),z=-1.671+.347*Math.sin(j*pi/3)
      stick(f,x,y+2.448,-1.671,u,y+2.496,z,.026,gold)
      f.column(u,y+2.562,z,.044,.081,.176,paper)
      f.ball(u,y+2.406,z,.026,.086,.024,gold)
    }
    frame(f,x,y,-.303,b-.521,2.749,.062,paper)
    glass(w,f,x,y+.018,-.301,b-.558,2.746)
    f.box(x,y+1.317,-.267,.042,2.609,.031,cream)
    screen(f,type,x,y+h+.089,.182,2.656,.447,10,navy)
    number(f,type,x+1.608,y,3)
    light(f,x+1.497,y+3.062,.324)
    const u=x-1.482
    f.box(u,y+3.753,.588,.067,.072,1.177,iron)
    f.solid(u,y+3.149,.751,new T.CylinderGeometry(.486,.486,.082,22).rotateZ(pi/2),navy)
    for(const s of sides)type(10,u+s*.046,y+3.15,.751,.888,.276,s)
    w.block(...f.at(x,.236),b+.18,.512,f.yaw)
  }
  {
    const [x,b,d,h]=carcass,y=room(f,carcass,0x533c2d,0x716150)
    for(let j=0;j<3;j++)barRow(f,x,y+.956+j*.392,-d+.388,b-.244,12)
    f.box(x,y+.477,-.607,b-.224,.941,.611,walnut)
    f.box(x,y+.975,-.624,b-.127,.076,.761,0x996641)
    frame(f,x,y,.082,b,h,.156,walnut,.152)
    screen(f,type,x,y+h+.197,.165,2.794,.569,11,black,0x95392d)
    screen(f,type,x,y+2.479,-d+.22,1.879,.57,11,slate,wine)
    number(f,type,x-1.64,y,24)
    for(const s of sides){
      light(f,x+s*1.531,y+3.152,.434)
      f.box(x+s*2.034,y+1.097,.224,1.153,.079,.467,woodTop)
      stool(w,f,x+s*2.027,.625)
    }
  }
  {
    const [x,b,d,h]=office,y=room(f,office,cream)
    f.box(x,y+1.329,-d+.159,b-.116,2.676,.091,slate)
    for(let i=0;i<7;i++)f.box(x,y+.082+i*.133,-.881-i*.132,b-.293,.167,.162,pale)
    glass(w,f,x,y+.042,-.271,b-.11,h-.161)
    frame(f,x,y,.045,b,h,.129,slate,.159)
    f.box(x+.355,y+h*.5,-.234,.046,h,.062,slate)
    screen(f,type,x,y+h+.149,.158,b+.115,.507,12,0x293735)
    number(f,type,x-.999,y,5)
  }
  {
    const [x,b,d,h]=ms,y=room(f,ms,0x77755f,0xd1c6aa)
    for(let j=0;j<4;j++){
      const t=y+.292+.412*j
      f.box(x,t,-1.501,b-.375,.054,.604,0xb8b2a1)
      for(let i=-8;i<=8;i++)f.box(x+i*.245,t+.159,-1.43,.206,.19+((i+8+j)%3)*.044,.297,
        [0x903e2e,0x7c923b,0x495e45,0xc88d49,0xd2ccad][(i+10+2*j)%5])
    }
    frame(f,x,y,.055,b,h,.106,slate,.129)
    for(const n of [-1,0,1])f.box(x+b*n*.243,y+h*.481,-.107,.066,h-.126,.078,slate)
    glass(w,f,x,y+.032,-.121,b-.117,h-.193)
    screen(f,type,x,y+h+.198,.16,b+.168,.575,13,0x234438,slate)
  }
  restaurant(w,f,type,papanni)
  bridge(w,f,p,51.479)
  // A painted limestone corner before Santa Luċija and the electrical
  // cabinet on the Embassy wall are visible in the 2013 approach.
  p('bridge',[213,165,386,165,397,601,211,601],.306,f.grade(.3)+.558,.047,.465,2.792,{gain:1.28,sx:1,sy:3})
}
const woodTop=0x855334
function restaurant(w,f,type,bay){
  const [x,b,d,h]=bay,y=room(f,bay,0xbc9c77,0x9d7c65)
  surface(f,'enoteca',x,y+.11,-d+.156,b-.202,h-.374)
  for(const s of sides){
    const u=x+s*1.024
    f.box(u,y+1.471,-.109,.459,2.946,.194,walnut)
    for(const k of [.476,1.554,2.447])f.box(u,y+k,.003,.303,.668,.071,0x39251e)
    const v=x+s*2.784,t=f.grade(v)
    f.column(v,t+.399,.461,.041,.059,.708,iron)
    f.column(v,t+.072,.461,.124,.314,.107,iron)
    f.box(v,t+.781,.473,.876,.055,.71,0xf0b7bb)
    for(const u of sides)f.box(v+u*.413,t+.694,.474,.062,.182,.715,0xe6b8b3)
    for(let j=-5;j<=5;j++)f.box(v+j*.065,t+.815,.475,.03,.017,.683,j%2?paper:0x9d4b43)
    for(const k of sides){
      const a=v+k*.611
      f.box(a,t+.45,.485,.34,.062,.381,walnut)
      f.box(a,t+.704,.306,.352,.453,.067,walnut)
      for(const r of sides)f.box(a+r*.135,t+.238,.471,.034,.449,.268,slate)
    }
    f.column(v,t+.892,.461,.047,.066,.156,cream)
    f.ball(v,t+.998,.461,.074,.066,.074,wine)
    f.column(u+s*.689,y+2.408,.266,.196,.098,.198,0x846044,8)
    for(let j=-2;j<=2;j++){
      f.ball(u+s*.694+j*.092,y+2.534+(j%2)*.048,.301,.134,.117,.11,0x354d27,6)
      f.ball(u+s*.689+j*.089,y+2.579+(j%2)*.068,.39,.053,.044,.052,0xaf3931,6)
    }
    w.block(...f.at(v,.456),1.681,.806,f.yaw)
  }
  frame(f,x,y,.084,b,h,.121,walnut,.153)
  screen(f,type,x,y+h+.126,.124,b+.454,.542,14,walnut)
  number(f,type,x+1.469,y,4)
  f.box(x-1.551,y+.699,.345,.574,1.199,.082,walnut,0,.164)
  f.box(x-1.55,y+.735,.391,.464,1.064,.029,black,0,.164)
  type(14,x-1.55,y+.99,.457,.416,.117)
  for(let i=0;i<9;i++)f.box(x-1.55,y+.327+i*.066,.343+i*.011,.277+(i%3)*.036,.013,.013,cream)
  w.block(...f.at(x-1.544,.351),.618,.487,f.yaw)
}

// AP Valletta designed the timber link to fold into a shallow balcony.
// The louvred leaves meet here in the open, trading-hours position.
function bridge(w,f,p,u){
  const y=f.grade(u)+4.395,D=4.092,timber=0x49382e,louvre=0x695444
  for(const h of [0,2.646]){
    f.box(u,y+h,D/2,1.795,.182,D+.163,timber)
    f.box(u,y+h+.09,D/2,1.929,.061,D+.247,slate)
  }
  for(let i=0;i<5;i++){
    const d=D*i*.25
    f.box(u,y+1.316,d,1.821,2.596,.107,timber)
    if(i===4)continue
    f.box(u,y+1.332,d+.514,1.699,2.592,.96,'glass')
    for(const s of sides){
      const x=u+s*.872
      p('bridge',[623,285,641,285,641,350,623,351],x,y+.112,d+.512,.913,2.409,{side:s,gain:1.214,sx:2,sy:4})
      for(let l=0;l<21;l++)
        f.box(x+s*.021,y+.163+l*.113,d+.512,.092,.047,.931,l%3?louvre:timber,s*.397)
      for(const j of [.181,1.236,2.412])f.box(x+s*.048,y+j,d+.517,.092,.072,.965,timber)
    }
  }
  for(const s of sides){
    stick(f,u+s*.748,y-.094,D*.511,u+s*.748,y-.88,.08,.068)
    stick(f,u+s*.748,y-.094,D*.511,u+s*.748,y-.88,D-.08,.068)
    for(let j=0;j<6;j++)f.box(u+s*.279,y-.142,.25+j*.721,1.044,.101,.102,walnut)
  }
  f.box(u,y-.186,D/2,1.686,.13,.135,iron)
  f.column(u,y-.403,D/2,.074,.047,.349,iron)
  f.ball(u,y-.657,D/2,.115,.169,.115,0xfbe9be)
}

// The hotel entrance on Strait Street is separate from the retail entrance
// on Santa Luċija. Keep the double-height glass and the corner’s stone skin.
function hotel(w,f,top,type){
  const base=f.grade(11.362),height=top-base
  const ash=0xbeb59d,clad=0xd8c9b1,metal=0x38312e
  f.box(f.L/2,base+height*.5+2.218,.016,f.L,height-4.436,.07,clad)
  for(let j=0;j<9;j++){
    const x=(j+.5)*f.L/9,b=f.L/9
    f.box(x,base+height*.5+2.267,.063,b-.092,height-4.534,.056,j%3?clad:0xd2c3aa)
    for(let k=0;k<6;k++){
      const y=base+4.902+k*3.59
      f.box(x,y+1.32,.111,2.037,2.754,.062,metal)
      f.box(x,y+1.331,.157,1.892,2.597,.063,'glass')
      for(const s of [-1,0,1])f.box(x+s*.914,y+1.326,.231,.068,2.571,.115,metal)
      f.box(x,y+2.212,.236,1.922,.062,.082,metal)
      for(const s of sides)f.box(x+s*1.079,y+1.333,.169,.126,2.901,.274,ash)
      f.box(x,y-.109,.226,2.379,.158,.396,clad)
      if(j%3===0||j===5){
        f.box(x,y-.093,.381,2.196,.147,.822,slate)
        railing(f,x,y,2.101,.727,metal)
      }else if(k<3)railing(f,x,y,1.993,.286,metal)
    }
  }
  for(let i=0;i<7;i++){
    const y=base+4.281+i*3.59
    f.box(f.L/2,y,.084,f.L,.163,.148,ash)
    f.box(f.L/2,y+.115,.147,f.L,.048,.078,cream)
  }
  for(const u of [.102,6.164,15.375,21.519,27.504]){
    f.box(u,base+height/2+1.99,.105,.179,height-4.261,.28,metal)
    f.box(u,base+height/2+1.99,.249,.068,height-4.319,.044,0xfce6b7)
  }
  course(f,0,f.L,top-.197,.447)
  for(let j=0;j<9;j++)f.box((j+.5)*f.L/9,top-1.929,.114,2.337,1.634,.094,0x636462)
  const [front,aki]=hotelBays
  for(const [lo,hi] of [[0,9.077],[13.652,21.225],[24.731,f.L]]){
    const mid=(lo+hi)/2,y=f.grade(mid)
    f.box(mid,y+1.877,.046,hi-lo,4.576,.104,pale)
    for(let i=0;i<6;i++)f.box(mid,y+.313+i*.633,.102,hi-lo,.019,.026,ash)
    f.box(mid,y+.353,.104,hi-lo,.731,.134,0x968c80)
  }
  f.box(f.L/2,base+4.166,.136,f.L,.399,.347,clad)
  for(const [x,b] of [[2.896,3.654],[6.881,2.812],[16.033,2.619],[19.238,2.807]]){
    const y=f.grade(x)
    frame(f,x,y+.534,.153,b,2.848,.073,metal,.143)
    f.box(x,y+1.942,.161,b,2.799,.095,0x4b4b45)
    for(let j=0;j<20;j++)f.box(x,y+.665+j*.133,.233,b-.063,.057,.051,0x373831,0,-.377)
    f.box(x,y+2.042,.247,.081,2.679,.079,metal)
  }
  {
    const [x,b,d,h]=front,y=room(f,front,0xd1bfa6,0xd6d0c5)
    // Entrance glimpsed from the lane. Cut white treads lead away from
    // the glass to the gallery. The fine black rail follows their rake.
    f.box(x+1.091,y+1.304,-d+.211,1.746,2.598,.189,0x4f4439)
    f.box(x+1.079,y+.523,-2.337,1.901,1.02,.838,black)
    f.box(x+1.079,y+1.057,-2.337,1.953,.071,.904,walnut)
    type(16,x+1.081,y+1.94,-d+.346,1.584,.411)
    for(let j=0;j<10;j++){
      const z=-.956-j*.269
      f.box(x-1.218,y+.104+j*.164,z,1.442,.192,.302,0xf1e8d8)
      f.box(x-.528,y+.633+j*.164,z,.032,1.023,.028,metal)
    }
    stick(f,x-.528,y+1.138,-.967,x-.528,y+2.614,-3.374,.031,metal)
    for(const s of sides){
      f.column(x+s*1.318,y+3.11,-1.369,.023,.023,1.026,metal)
      f.column(x+s*1.318,y+2.696,-1.369,.164,.169,.586,gold)
      f.column(x+s*1.318,y+2.388,-1.369,.154,.148,.036,paper)
    }
    f.box(x,y+3.594,.13,b+.312,.577,.399,metal)
    type(16,x,y+3.594,.344,3.469,.489)
    f.box(x,y+3.917,.427,b+.528,.137,.867,black)
    for(const side of sides){
      f.box(x+side*(b/2+.091),y+1.974,.117,.204,3.926,.29,metal)
      f.box(x+side*1.24,y+1.63,-.174,.083,3.282,.094,metal)
      f.box(x+side*.111,y+1.262,-.06,.041,.839,.078,gold)
      type(16,x+side*.671,y+1.644,-.127,.996,.299)
    }
    f.box(x,y+1.633,-.177,.063,3.251,.087,metal)
    glass(w,f,x,y+.046,-.177,b-.089,3.211)
    f.box(x,y+.013,-.308,b-.173,.037,.713,0x403732)
    number(f,type,x-2.606,y,6)
  }
  {
    const [x,b,d,h]=aki,y=room(f,aki,0x423328,slate)
    f.box(x,y+1.727,-d+.18,b-.213,3.198,.086,black)
    for(let j=0;j<22;j++)f.box(x+(j-10.5)*.137,y+1.426,-1.368,.044,2.875,.057,0x856340)
    f.box(x,y+.503,-.703,b-.328,.992,.664,slate)
    f.box(x,y+1.027,-.694,b-.247,.068,.738,woodTop)
    glass(w,f,x,y,-.073,b,3.19)
    frame(f,x,y,.046,b,h,.106,black,.161)
    f.box(x,y+1.66,.074,.071,h,.103,black)
    screen(f,type,x,y+h+.23,.17,b+.166,.602,17,black,black)
  }
  f.box(f.L-1.259,f.grade(f.L-1.259)+.614,.203,.703,1.233,.392,0xabaa9e)
  w.block(...f.at(f.L-1.259,.223),.759,.444,f.yaw)
}

function annex(w,f,top,type){
  const base=f.grade(f.L/2)
  course(f,0,f.L,top-.142,.452)
  for(let k=0;k<4;k++){
    const y=base+4.618+3.516*k
    course(f,.075,f.L-.075,y-.348,.201)
    for(let j=0;j<4;j++){
      const x=(j+.5)*f.L/4
      sash(f,x,y,1.489,2.33,k===0?green:0x706354,k===0?'r':'')
      if(k===3)f.box(x,y+3.199,.192,1.243,.618,.211,slate)
    }
  }
  const [x,b,d,h]=linkBays[0],y=room(f,linkBays[0],0x605348)
  f.box(x,y+1.368,-d+.206,b-.243,2.71,.177,0x29332f)
  for(const q of sides)f.box(x+q*b*.224,y+1.433,-d+.322,b*.382,2.463,.105,0x594637)
  frame(f,x,y,.124,b,h,.139,pale,.29)
  glass(w,f,x,y+.088,-.159,b-.141,2.745)
  for(const u of [7.132,11.216]){
    const y=f.grade(u)
    frame(f,u,y+.058,.156,2.817,3.121,.117,stone,.372)
    surface(f,'roller',u,y+.097,.126,2.796,3.091)
    f.box(u,y+1.589,.148,.079,3.134,.07,slate)
    for(let j=0;j<20;j++)f.box(u,y+.16+.148*j,.152,2.783,.019,.021,0x5a574d)
  }
  light(f,5.276,f.grade(5.276)+3.31)
}
function rear(w,f,top,p,type){
  const a=12.488,b=25.246
  for(const [lo,hi,c] of [[0,a,0x706046],[a,b,green],[b,f.L,0x67473b]]){
    const y=f.grade((lo+hi)/2)
    course(f,lo,hi,top-.223,.464)
    for(let j=0;j<3;j++){
      const u=lo+((j+.5)/3)*(hi-lo)
      if(Math.abs(u-26.494)>2.182){
        if(j===1&&lo!==b)gallery(f,p,u,y+4.177,3.854,2.769,c,6)
        else sash(f,u,y+4.456,1.322,2.606,c,'r')
      }
      sash(f,u,y+8.29,1.326,2.346,c,j===2?'s':'')
    }
    f.column(lo+.138,y+4.129,.106,.045,.049,8.259,0x605a54)
    light(f,lo+.48,y+3.564)
  }
  for(const [x,b,d,h] of southBays){
    const y=room(f,[x,b,d,h],0x655948)
    frame(f,x,y,.071,b,h,.134,pale,.171)
    if(x<9){
      f.box(x,y+1.419,-d+.164,b-.132,2.811,.082,0x313430)
      screen(f,type,x,y+h+.169,.141,1.086,.439,21,0x2a3b53,cream)
      for(const s of sides)f.box(x+s*.68,y+1.236,-d+.247,1.038,2.421,.078,0x787468)
      type(18,1.18,y+2.887,.266,1.257,.254)
    }else{
      f.box(x,y+1.354,-d+.154,b-.113,2.627,.065,0x354138)
      surface(f,'fashion',x,y+.153,-d+.228,b-.134,2.534)
      for(const s of sides)f.box(x+s*b*.252,y+h*.497,-.112,.057,h,.089,0x2e3435)
      glass(w,f,x,y+.041,-.122,b-.095,h-.097)
      screen(f,type,x,y+h+.207,.167,b+.181,.476,20,0x393b35,slate)
    }
  }
  for(const [x,b,c,arch] of [[6.34,1.58,walnut,true],[10.735,1.679,slate,false],[15.324,1.795,green,true],
    [19.491,1.499,walnut,false],[22.724,1.483,green,true],[31.289,1.682,navy,true],[35.15,1.821,walnut,false]]){
    door(f,x,f.grade(x)+.08,b,2.816,c,arch)
  }
}
