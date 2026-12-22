import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'

// Old Mint above the palace, and the fountain that closes its eastern vista.
// Both are drawn over the surveyed wall skins. Neither opens the perimeter.
export const mintDoors=[]
const sides=[-1,1],pi=Math.PI,stone='stone',light='light',rough='dark',iron=0x292829
const cream=0xcabc9e,blue=0x2b537d,ochre=0xb78c48,pine=0x29473e,grey=0x837460
const sample=(id,p)=>[id,p.map((v,i)=>v*960/(i%2?669:500))]
const basin=p=>sample('mi-basin',p),icon=p=>sample('mi-icon',p),all=p=>sample('mi-fountain',p)
const join=p=>sample('br-gates',p)
const dry=basin([91,516,424,521,403,650,100,645])
const inside=basin([164,202,334,202,343,481,168,484])
const crust=basin([2,108,143,112,146,444,1,443])
const picture=icon([161,233,303,207,317,445,153,469])
const plate=icon([174,515,285,503,293,577,175,591])
const crest=icon([98,170,380,125,377,179,109,219])
const drum=all([125,277,365,281,365,314,125,313])
const paint=all([19,515,67,515,66,564,19,563])
const gate=join([65,342,125,365,109,602,45,610])
const sash=join([197,174,258,220,257,267,195,222])
const sidePane=join([169,188,188,177,188,221,169,227])
const apron=join([192,226,260,273,259,313,191,271])
function round(f,x,y,d,r,h,t,z,m){
  const p=new T.Shape()
  p.absellipse(0,0,r+t,h+t,0,pi)
  p.absellipse(0,0,r,h,pi,0,true)
  p.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(p,{depth:z,curveSegments:12,bevelEnabled:false}),m)
}
function cap(f,x,y,b,d,m=stone){
  for(const [h,t,k,c] of [[-.088,.077,.656,rough],[-.005,.103,.78,m],[.069,.062,.98,light]])
    f.box(x,y+h,d*k/2,b,t,d*k,c)
}
function ring(f,x,y,d,b,h,t,m){
  for(const s of sides){
    f.box(x+s*b*.5,y,d,t,h+t,t,m)
    f.box(x,y+s*h*.5,d,b,t,t,m)
  }
}
// Concave courses change direction on either side of the niche. Each course
// is a solid strip, leaving a deep reveal around the little arched vault.
function arcWall(f,x,y,b,h,d,m,bow=.535){
  const half=b/2,n=18,p=new T.Shape()
  p.moveTo(-half,.017);p.lineTo(half,.017)
  for(let j=0;j<=n;j++){
    const t=1-2*j/n
    p.lineTo(half*t,d+bow*t*t)
  }
  p.closePath()
  f.solid(x,y+h,0,new T.ExtrudeGeometry(p,{depth:h,bevelEnabled:false}).rotateX(pi/2),m)
}
function aedicule(f,map,x,y){
  f.box(x,y+1.112,.242,1.153,2.28,.508,rough)
  f.box(x,y+.094,.379,1.593,.168,.818,stone)
  f.box(x,y+.183,.387,1.547,.068,.802,light)
  f.box(x,y-.045,.319,1.505,.144,.747,rough)
  f.box(x,y-.193,.523,.492,.341,.117,light)
  map(...plate,x,y-.35,.585,.482,.321,{gain:1.37})
  const rise=t=>.714+.286*Math.sqrt(Math.max(0,1-(2*t-1)**2))
  map(...picture,x,y+.213,.517,.67,1.381,{outer:rise,gain:1.61,sx:12,sy:9})
  round(f,x,y+1.198,.509,.333,.394,.042,.083,0x43332e)
  for(const t of sides){
    const u=x+t*.494
    f.box(x+t*.357,y+.693,.539,.045,.994,.093,0x43332e)
    f.box(u,y+.863,.421,.206,1.343,.205,stone)
    f.column(u,y+.923,.592,.077,.091,1.127,light,14)
    for(let j=-2;j<=2;j++){
      const a=.471*j
      f.column(u+Math.sin(a)*.082,y+.925,.592+.082*Math.cos(a),.009,.012,1.089,cream,5)
    }
    for(const [v,b,h] of [[.241,.269,.114],[.322,.221,.067],[1.491,.192,.042],[1.551,.233,.078],[1.607,.284,.041]])
      f.box(u,y+v,.511,b,h,.414,stone)
    f.solid(x+t*.667,y+.329,.578,new T.TorusGeometry(.072,.024,6,14),light)
    f.box(x+t*.638,y+.471,.47,.139,.404,.226,stone,t*.238)
    f.column(x+t*.589,y+2.089,.411,.004,.107,.266,stone,4)
  }
  f.box(x,y+1.692,.392,1.355,.172,.669,stone)
  map(...crest,x,y+1.617,.733,1.324,.158,{gain:1.62})
  cap(f,x,y+1.841,1.491,.818)
  const p=new T.Shape()
  p.moveTo(-.688,0);p.lineTo(0,.275);p.lineTo(.688,0);p.closePath()
  f.solid(x,y+1.927,.036,new T.ExtrudeGeometry(p,{depth:.675,bevelEnabled:false}),stone)
  for(const s of sides){
    f.box(x+s*.341,y+2.091,.425,.785,.062,.795,light,-s*.385)
    f.box(x+s*.293,y+2.03,.72,.627,.033,.082,rough,-s*.388)
  }
  f.box(x,y+2.392,.56,.083,.554,.094,light)
  f.box(x,y+2.493,.56,.315,.073,.093,light)
}
export function mintFountain(w,f){
  const x=3.956,y=f.grade(x),map=sheet(w,f),b=4.354
  for(const t of sides){
    const l=t<0?0:x+b/2,r=t<0?x-b/2:f.L
    const h=t<0?5.877:6.188
    f.box((l+r)/2,y+(h-.62)/2,.208,r-l,h+.62,.428,stone)
    f.box(x+t*2.539,y+2.791,.425,.739,6.103,.839,stone)
    cap(f,(l+r)/2,y+h-.073,r-l,.518,stone)
    f.box(x+t*2.438,y+5.96,.445,.778,.154,.934,light)
    for(let j=0;j<13;j++)f.box(x+t*2.579,y+.108+j*.465,.782,j%2?.746:.893,.456,.171,j%3?stone:light)
    for(const j of [.802,2.12,3.424])map(...crust,x+t*1.461,y+j-.64,.236,.991,1.262,
      {mirror:t<0,gain:1.17,relief:u=>.457*((1.461+t*(u-.5)*.991)/2.177)**2})
  }
  arcWall(f,x,y-.225,b,4.206,.229,stone,.459)
  arcWall(f,x,y+3.952,b,.15,.325,rough)
  arcWall(f,x,y+4.093,b,.074,.391,light)
  arcWall(f,x,y+4.167,b,.819,.271,stone)
  map(...drum,x,y+4.253,.395,4.355,.513,{sx:24,relief:t=>.535*(t*2-1)**2,gain:1.39})
  arcWall(f,x,y+4.975,b,.083,.366,cream)
  // Project the weathered canvas of the blocked-up half dome only inside
  // the carved stone arch. The arch and three beads step forward separately.
  const crown=t=>.694+.306*Math.sqrt(Math.max(0,1-(2*t-1)**2))
  map(...inside,x,y+1.018,.347,1.394,2.279,{sx:18,sy:8,outer:crown,gain:.956,
    relief:(t,a)=>.136*(2*t-1)**2+.104*Math.pow(Math.max(0,a-.694)/.306,2)})
  for(const [r,d,t,m] of [[.688,.176,.115,stone],[.686,.415,.038,cream],[.764,.414,.031,light]]){
    round(f,x,y+2.592,d,r,r,t,.125,m)
    for(const s of sides)f.box(x+s*(r+t/2),y+1.809,d+.074,t,1.611,.153,m)
  }
  f.box(x-.952,y+1.391,.418,.179,.275,.177,light)
  f.box(x-.952,y+1.39,.517,.139,.032,.063,rough)
  // Closed upper surface and the moulded, bowed granite apron.
  const path=[[0,.023],[1.067,.023],[1.07,.144],[1.034,.194],[1.048,.262],
    [1.114,.373],[1.187,.421],[1.216,.497],[1.213,.562],[1.176,.632],[1.08,.688],
    [1.083,.721],[1.195,.73],[1.226,.787],[1.198,.857],[1.04,.893],[0,.889]]
  const base=y+.147,d=.366
  const g=new T.LatheGeometry(path.map(([r,h])=>new T.Vector2(r,h)),40,-pi/2,pi)
  const points=g.attributes.position
  for(let j=0;j<points.count;j++)points.setZ(j,points.getZ(j)*.747)
  g.computeVertexNormals()
  f.solid(x,base,d,g,light)
  const curv=t=>.745*Math.sqrt(Math.max(0,1-(2*t-1)**2))
  map(...dry,x,base+.023,d+.028,2.364,.825,{sx:32,sy:10,gain:.78,relief:(t,v)=>{
    const r=[1.06,1.068,1.045,1.056,1.121,1.187,1.222,1.174,1.089,1.211,1.214][Math.round(v*10)]
    return curv(t)*r
  }})
  f.solid(x,y+.057,.246,new T.CylinderGeometry(1,1,.171,36,1,false,-pi/2,pi).scale(2.062,1,1.273),rough)
  w.block(...f.at(x,.694),2.411,1.286,f.yaw)
  for(const s of sides)w.block(...f.at(x+s*2.525,.414),.845,.91,f.yaw)
  aedicule(f,map,x,y+4.979)
  // As seen from Old Mint, the small prohibition disc is mounted low left.
  f.solid(x-2.474,y+1.131,.885,new T.CircleGeometry(.317,28),0x983129)
  map(...paint,x-2.474,y+.811,.89,.645,.644,{sx:7,gain:1.166})
  const arm=new T.CatmullRomCurve3([[2.707,4.863,.839],[2.737,5.158,1.06],[2.715,5.325,1.581]].map(a=>new T.Vector3(...a)))
  f.solid(x,y,0,new T.TubeGeometry(arm,9,.024,6),iron)
  f.ball(x+2.715,y+5.297,1.647,.127,.053,.212,grey)
}
function bracket(f,x,y,d){
  const s=new T.Shape()
  s.moveTo(.019,0);s.lineTo(d,0);s.lineTo(d,-.133)
  s.bezierCurveTo(d*.986,-.42,d*.58,-.232,d*.362,-.578)
  s.lineTo(.133,-.657);s.lineTo(.025,-.657);s.closePath()
  f.solid(x+.134,y,0,new T.ExtrudeGeometry(s,{depth:.268,bevelEnabled:false,curveSegments:5}).rotateY(-pi/2),stone)
  f.box(x,y-.021,d/2,.322,.079,d+.033,light)
  for(const t of sides)f.solid(x+t*.137,y-.177,d-.15,new T.TorusGeometry(.078,.014,4,9).rotateY(pi/2),cream)
}
function windowBay(f,x,y,b,h,m,grille=false){
  f.box(x,y+h*.5,.058,b,h,.077,iron)
  for(const t of sides){
    f.box(x+t*(b/2+.08),y+h/2,.098,.153,h+.19,.198,stone)
    f.box(x+t*(b/2+.021),y+h/2,.184,.046,h+.119,.066,light)
  }
  f.box(x,y+h+.079,.111,b+.357,.165,.212,stone)
  f.box(x,y-.032,.151,b+.409,.104,.301,light)
  if(grille){
    f.map(...sash,x,y+.024,.099,b-.052,h-.053,{gain:[.284,.274,.236]})
    for(let j=-4;j<=4;j++)f.box(x+b*j/9,y+h/2,.216,.024,h,.023,m)
    for(const k of [.046,.256,.751,.926])f.box(x,y+k*h,.206,b+.092,.024,.028,m)
    return
  }
  for(const t of sides){
    const u=x+t*b/4
    f.box(u,y+h/2,.106,b/2-.028,h-.072,.072,m)
    ring(f,u,y+h/2,.167,b/2-.074,h-.116,.044,m)
    for(let j=0;j<12;j++)f.box(u,y+.148+(h-.282)*j/11,.147,b/2-.124,(h-.204)/15,.05,m,0,-.391)
    f.box(u,y+h*.476,.178,b/2-.027,.079,.044,m)
  }
}
function portal(f,x,y,b,h,c,type){
  const fan=type==='arch',hood=type==='hood',frame=hood?rough:stone
  for(const t of sides){
    f.box(x+t*(b/2+.104),y+h/2-.154,.122,.219,h+.376,.239,frame)
    f.box(x+t*(b/2+.018),y+h/2,.195,.044,h,.117,light)
    f.box(x+t*(b/2+.091),y+h-.036,.155,.317,.136,.306,light)
  }
  f.box(x,y+h/2,.067,b,h,.073,iron)
  f.map(...gate,x,y,.108,b,h,{gain:c===pine?1.8:[1.747,1.378,1.057]})
  f.box(x,y+h*.407,.143,.044,h*.818,.058,c)
  for(const t of sides){
    const u=x+t*b/4
    ring(f,u,y+h*.246,.14,b/2-.135,h*.324,.039,c)
    ring(f,u,y+h*.596,.14,b/2-.135,h*.283,.039,c)
    f.ball(x+t*.083,y+1.214,.201,.034,.036,.033,0xa48053)
  }
  f.box(x,y-.114,.143,b+.077,.267,.279,rough)
  f.box(x,y-.02,.182,b+.129,.067,.364,light)
  f.box(x,y+h+.032,.168,b+.339,.13,.315,frame)
  if(fan||hood){
    const r=b/2+.09,v=hood?.392:.665
    f.solid(x,y+h+.085,.13,new T.CircleGeometry(1,20,0,pi).scale(r,v,1),iron)
    for(let j=1;j<10;j++){
      const a=pi*j/10,u=r*Math.cos(a),l=v*Math.sin(a)
      f.box(x+u/2,y+h+.085+l/2,.21,.02,Math.hypot(u,l),.021,cream,-Math.atan2(u,l))
    }
    round(f,x,y+h+.085,.025,r,v,.156,.281,frame)
    round(f,x,y+h+.085,.27,r+.066,v+.06,.073,.115,light)
    f.box(x,y+h+v+.184,.225,.183,.209,.377,stone)
  }else cap(f,x,y+h+.201,b+.738,.416)
}
function balcony(w,f,x,y,b,c,open=false){
  const d=open?.803:.919,h=2.675
  for(const t of sides)bracket(f,x+t*(b/2-.294),y-.126,d-.024)
  f.box(x,y-.074,d/2,b+.111,.161,d+.098,stone)
  f.box(x,y+.016,d/2,b+.183,.069,d+.145,light)
  if(open){
    windowBay(f,x,y+.029,1.337,h-.278,c)
    for(let j=0;j<=14;j++){
      const u=x+(j/14-.5)*b
      f.box(u,y+.533,d,.023,.967,.023,cream)
      if(j%2===0)f.solid(u,y+.512,d,new T.TorusGeometry(.104,.012,4,12),light)
    }
    for(const v of [.113,.307,.767,1.018]){
      f.box(x,y+v,d,b+.083,.036,.045,cream)
      for(const t of sides)f.box(x+t*b/2,y+v,d/2,.035,.037,d,cream)
    }
    for(const t of sides)for(let j=1;j<6;j++)f.box(x+t*b/2,y+.53,d*j/6,.023,.961,.024,cream)
    return
  }
  const tone=c===ochre?[1.07,.829,.559]:c===blue?[.317,.616,1.17]:c===pine?[.333,.454,.343]:[.954,.871,.723]
  f.box(x,y+h/2,d/2,b,h,d,c)
  f.map(...apron,x,y+.083,d+.005,b-.081,.735,{gain:tone})
  f.map(...sash,x,y+.873,d+.005,b-.082,1.633,{gain:[.899,.858,.819],sx:5})
  const n=b>2.88?5:b>2.347?4:3
  for(let k=0;k<=n;k++)f.box(x+(k/n-.5)*(b-.096),y+1.695,d+.033,.07,1.727,.077,c)
  for(let k=0;k<3;k++)ring(f,x+(k-1)*b/3.12,y+.452,d+.027,b/3-.117,.524,.039,c)
  for(const t of sides){
    const u=x+t*b/2
    f.map(...sidePane,u+t*.008,y+.849,d/2,d-.132,1.664,{side:t,gain:.975})
    for(const z of [.113,d-.033])f.box(u,y+h/2,z,.082,h,.089,c)
    for(const a of [.084,.816,2.047,2.528])f.box(u,y+a,d*.5,.078,.065,d,c)
  }
  for(const a of [.073,.823,.89,2.047,2.528])f.box(x,y+a,d+.039,b+.083,.064,.11,c)
  for(let i=0;i<3;i++)f.box(x,y+2.546+.077*i,d/2,b+.086+i*.086,.084,d+.126+i*.079,c)
  glass(w,f,x,y+.931,d+.058,b-.104,1.531)
}
// Use grouped floor datums across the slope. Gallery colours and the mix
// of paired timber boxes, open rails and bare bays follow VAL 669–671.
export function mintPalace(w,base,bays){
  const f={...base,map:sheet(w,base)}
  const palette=[pine,grey,grey,ochre,cream,ochre,cream,grey,grey,blue,cream,cream,grey,pine,pine,grey,cream]
  const plan=['grs','sss','oss','gsg','sgs','ogs','sgs','gso','sgs','gos','ssg','ogo','sss','gso','sgr','oss','grs']
  for(const [i,bay] of bays.entries()){
    const {centre:x,ground:g,roof:y,width:b}=bay,c=palette[i]
    const e=g+.166,scheme=plan[i]
    if([0,3,7,10,14].includes(i)){
      windowBay(f,x,e+.738,1.427,2.143,iron,true)
      for(const t of sides)f.box(x+t*.531,e+.574,.124,.169,.223,.187,light)
      f.box(x,e+.167,.052,.668,.28,.097,iron)
      for(let j=0;j<5;j++)f.box(x+.121*(j-2),e+.167,.111,.019,.271,.018,grey)
    }else{
      const type=[2,8,11].includes(i)?'hood':[4,9,13,16].includes(i)?'arch':'square'
      portal(f,x,e,1.442+(i%3)*.137,type==='arch'?2.556:2.776,i===8?0x662c27:pine,type)
    }
    const capHeight=y-.231
    cap(f,x,capHeight,b+.025,.315)
    f.box(x,y-.054,.133,b+.005,.149,.305,light)
    const first=f.grade(bays[Math.max(0,i-i%2)].centre)+4.087
    const n=capHeight-first>14.2?4:3,step=Math.min(4.356,(capHeight-first-.357)/n)
    for(let j=0;j<n;j++){
      const h=first+j*step,kind=scheme[j]??'s'
      if(kind==='g'||kind==='o'){
        balcony(w,f,x,h,kind==='o'?2.923:i%4===2?2.883:i%4===3?2.142:2.583,c,kind==='o')
      }else{
        const rise=Math.min(j===n-1?1.989:2.236,step-.723)
        windowBay(f,x,h+.141,1.181+.12*(i%2),rise,c,kind==='r')
        cap(f,x,h+rise+.426,1.807,.331)
      }
    }
    if([1,4,7,11,14,16].includes(i)){
      const u=x+b/2-.316,bottom=f.grade(u)-.276
      f.column(u,(bottom+y)/2,.103,.053,.064,y-bottom,0x885039)
      for(let v=bottom+.638;v<y;v+=2.721){
        f.column(u,v,.103,.08,.069,.098,0x6e3e2e)
        f.box(u,v-.053,.073,.152,.034,.114,iron)
      }
    }
    if(i%2===0&&i<bays.length-1){
      const p=[[-.5,3.417],[.103,3.256],[.589,3.148],[1.191,3.374],[1.5,3.565]]
        .map(([j,h])=>new T.Vector3(x+b*j,f.grade(x+b*j)+h,.287))
      f.solid(0,0,0,new T.TubeGeometry(new T.CatmullRomCurve3(p),16,.014,5),iron)
    }
  }
}
