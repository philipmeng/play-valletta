import * as T from 'three'
import {surface,glass} from './storefront.js'
import {annaWire} from './annaStreet.js'

// Evans, between Merchants Street and the car park. The OSM outline is
// the footprint of the basement and yards. The upper part is considerably
// narrower and has three distinct setbacks behind the Merchants kerb.
const lab=48179630,school=908814598
const low=-18.01,walk=-17.22,roof=-1.486,attic=2.174
const S=[-1,1],stone='stone',light='light',aged='dark'
const dark=0x24292c,steel=0x434d4c,sage=0x525f57,bronze=0x58463a
const chalk=0xdcd7c6,wire=0x4d443b,iron=0x262e30,teal=0x1f544e
const ent=35.551
const gate={centre:ent,width:2.369,depth:1.112,height:3.575}
const side={centre:6.712,width:1.817,depth:.817,height:2.924}
export function evansCuts(id,edge){
  if(id===lab&&edge===0)return [gate]
  if(id===lab&&edge===1)return [side]
}
export function evansRoofs(id,edge,bays){
  if(id!==lab&&id!==school)return
  // The main masses begin at the continuous podium. Building them here
  // independently preserves the two open wells overlooking Merchants.
  for(const bay of bays){
    bay.roof=id===lab?low:walk
    bay.seed=1
  }
}
export function evans(w,face,id,e,bays,piece){
  if(id!==lab&&id!==school)return false
  const f={...face,w}
  f.bar=(u,y,d,b,h,t,c,a=0)=>piece?piece(face,u,y,d,b,h,t,c,Math.min(h,b)<.076,a):f.box(u,y,d,b,h,t,c,a)
  if(id===school){
    if(e===5)classrooms(f)
    // Remaining edges face the two enclosed yards. The upper section
    // is drawn in one piece, aligned to the classroom window courses.
    return true
  }
  if(e===0)main(f)
  if(e===1)service(f)
  if(e===2)endDeck(f)
  if(e===3||e===5)sideWall(f,e)
  if(e===4)back(f)
  return true
}

const ev=p=>['ev-front',1280,853,p],sc=p=>['ev-school',960,960,p]
const panes=[
  ev([798,388,806,388,806,410,798,410]),ev([873,389,884,389,884,409,873,409]),
  ev([1121,383,1131,383,1131,405,1121,405]),ev([997,471,1008,471,1008,497,997,497]),
  ev([667,469,691,469,691,502,667,502]),ev([474,487,484,487,484,504,474,504])
]
const grille=ev([226,473,246,473,246,509,226,509])
const crest=ev([584,301,633,299,634,346,584,348])
const doors=ev([599,633,620,633,620,661,599,661])
const silver=sc([412,93,494,146,493,209,412,160])
const smoked=sc([356,289,400,315,400,368,356,346])
function moulding(f,x,y,z,b,deep=false){
  for(const [v,d,h,m]of (deep?[[0,.411,.125,light],[-.137,.301,.15,aged],[-.274,.233,.132,stone]]:
    [[0,.143,.061,light],[-.071,.114,.082,aged]]))
    f.box(x,y+v,z+d/2,b,h,d,m)
}
function drain(f,u,y,d,h,c=steel){
  f.column(u,y+h/2,d,.05,.05,h,c,8)
  for(let k=0;k<h;k+=3.48)f.column(u,y+k+.088,d,.062,.063,.084,wire,8)
}
// The wall projects just past the frames. Independent shallow sill, head,
// reveal shadow and recessed T transom give the windows depth in raking sun.
function opening(f,u,y,d,j,k,screen=false){
  const {box,bar}=f
  // The ground-level plinth follows the parking court line, just in
  // front of the very slight setback of the upper two wings.
  if(j===0&&d<0)d=0
  const b=1.532,h=j===3?2.081:2.216
  const c=screen?sage:j===3?dark:j===0?0x6a6c64:steel
  box(u,y+h*.5,d+.038,b+.159,h+.168,.114,aged)
  bar(u,y+h*.5,d+.112,b+.012,h+.023,.054,0x28282a)
  surface(f,screen?grille:panes[(k*5+3*j)%panes.length],u,y+.025,d+.141,b-.046,h-.047)
  if(!screen)glass(f.w,f,u,y+.04,d+.148,b-.082,h-.079)
  for(const s of S){
    bar(u+s*(b-.06)/2,y+h*.5,d+.177,.058,h,.094,c)
    bar(u,y+h*.5+s*(h-.06)/2,d+.18,b,.063,.082,c)
    box(u+s*(b+.077)/2,y+h*.5,d+.109,.079,h+.096,.204,stone)
  }
  if(screen){
    for(let k=-5;k<=5;k++)bar(u+.125*k,y+h*.5,d+.183,.021,h,.029,steel)
    for(const off of [.662,1.469])bar(u,y+off,d+.185,b,.034,.034,steel)
  }else{
    const a=j===0?1.473:1.406
    bar(u,y+a,d+.184,b,.067,.086,c)
    bar(u,y+a/2,d+.188,.061,a,.073,c)
    if(j===0)for(let k=-4;k<=4;k++)bar(u+k*.148,y+.974,d+.224,.018,1.948,.022,steel)
  }
  box(u,y-.044,d+.115,b+.185,.087,.255,light)
  box(u,y+h+.065,d+.095,b+.176,.132,.203,stone)
}
const sills=[-19.405,-15.096,-10.385,-5.63]
function rows(f,u,d,k,start=0,screen=false){
  for(let j=start;j<=3;j++)opening(f,u,sills[j],d,j,k,screen&&j===2)
}
function block(f,l,r,z,depth,top,bottom=low){
  f.box((l+r)*.5,(bottom+top)/2,z-depth*.5,r-l,top-bottom,depth,stone)
}
function courses(f,l,r,d,top=roof){
  for(const y of [-16.429,-11.712,-6.951])moulding(f,(l+r)/2,y,d,r-l)
  moulding(f,(l+r)/2,top-.11,d,r-l+.05,true)
}
function sealed(f,cut,mainDoor){
  const {centre:x,width:b,height:h,depth:t}=cut,y=f.grade(x),z=-t+.06
  const {box,bar}=f
  box(x,y+.053,-t/2,b,.112,t+.033,'paving')
  box(x,y+h/2,z-.038,b,h,.074,dark)
  surface(f,doors,x,y+.072,z+.003,b-.061,h-.111)
  for(const k of [-1,0,1])bar(x+k*(b-.091)/2,y+h/2,z+.033,.081,h,.074,steel)
  for(const v of [.158,h-.711,h-.059])bar(x,y+v,z+.036,b,.073,.068,steel)
  for(const s of S){
    bar(x+.122*s,y+1.262,z+.108,.032,.493,.042,0xb99a64)
    box(x+s*(b+.155)/2,y+h/2,.093,.165,h+.061,.214,light)
    box(x+s*(b+.407)/2,y+h/2,.044,.109,h+.097,.147,aged)
    if(y+h>low)box(x+s*(b+.114)/2,(low+y+h)/2,-t/2,.127,y+h-low,t,stone)
  }
  box(x,y+h+.118,.102,b+.642,.236,.233,light)
  if(!mainDoor)return
  for(const s of S){
    const u=x+s*1.746
    box(u,y+2.285,.177,.478,4.533,.362,stone)
    box(u,y+.374,.211,.576,.751,.403,aged)
    box(u,y+4.397,.217,.623,.295,.482,light)
  }
  box(x,y+4.224,.177,3.159,.745,.363,stone)
  for(let k=-4;k<=4;k++){
    const u=x+k*.321
    f.column(u,y+4.325,.384,.106,.106,.134,light,7)
    f.ball(u,y+4.199,.382,.082,.102,.082,aged,6)
  }
  moulding(f,x,y+4.815,.235,4.353,true)
  box(x,y+4.813,.277,4.372,.123,.782,light)
}
function balcony(f,x){
  const y=-11.535
  f.box(x,y+1.587,.133,1.651,3.372,.241,light)
  surface(f,ev([598,470,617,470,617,517,598,517]),x,y,.26,1.438,3.112)
  for(const k of [-1,0,1])f.bar(x+.704*k,y+1.567,.304,.048,3.148,.057,dark)
  f.bar(x,y+2.419,.309,1.463,.066,.061,dark)
  f.box(x,y-.064,.509,2.989,.181,1.037,light)
  moulding(f,x,y+3.875,.188,2.674,true)
  for(const k of [-1,0,1]){
    f.box(x+k*1.047,y-.254,.429,.294,.222,.863,stone)
    f.box(x+k*1.047,y-.464,.213,.225,.198,.452,light)
  }
  for(const v of [.096,1.102])f.bar(x,y+v,.994,2.725,.044,.043,iron)
  for(let k=-9;k<=9;k++)f.bar(x+k*.149,y+.584,.991,.025,1.054,.028,iron)
  for(const s of S){
    f.bar(x+s*1.343,y+1.102,.584,.044,.046,.844,iron)
    for(let k=1;k<=5;k++)f.bar(x+s*1.343,y+.568,k*.167,.024,1.032,.024,iron)
  }
}
function main(f){
  // The east service projection belongs only to the plinth. The measured
  // upper widths give seven windows, five below the arms, and seven more.
  const L=71.105,l=26.318,r=44.784
  const y=f.grade(ent),h=y+gate.height
  block(f,0,l,-.155,12.627,roof)
  block(f,r,L,-.155,12.627,roof)
  block(f,l,r,0,8.713,attic,h)
  for(const s of S){
    const a=ent+s*gate.width/2
    block(f,s===-1?l:a,s===-1?a:r,0,8.713,h)
  }
  block(f,l,r,-gate.depth,8.713-gate.depth,h)
  // Set the shallow attic back at the rear of the five-bay centre.
  block(f,l,r,-8.63,4.286,roof)
  for(const [a,b] of [[0,l],[r,L]]){
    courses(f,a,b,-.155)
    for(let k=0;k<7;k++){
      const u=a+(b-a)*(k+.619)/7.238
      rows(f,u,-.155,k+(a?12:0),0,!a)
      if(k===3)for(const s of S){
        const z=u+s*1.318
        f.bar(z,-13.698,.598,.043,2.423,.056,0x98928a)
        f.bar(z,-13.705,.319,.043,.051,.613,0x958f86)
        f.bar(z,-13.684,.372,.035,2.29,.034,0xa5a299,s*.095)
      }
      for(const v of [-16.82,-11.132,-6.658])if(!(k===3&&v===-16.82))
        f.bar(u+.933,v,-.124,.214,.093,.055,bronze)
    }
  }
  for(let k=-2;k<=2;k++){
    const x=ent+[-7.27,-4.107,0,4.107,7.27][k+2]
    for(let j=0;j<4;j++){
      if(k===0&&j===0)continue
      if(k===0&&j===2)balcony(f,x)
      else if(k===0&&j===1){
        // Deep lintel panel in line with the architrave over the entrance.
        opening(f,x,sills[j],0,j,9)
      }else opening(f,x,sills[j],0,j,k+9)
    }
  }
  for(const s of S){
    const u=ent+s*9.273
    drain(f,u,-19.974,.081,18.264,0x8c8173)
    f.box(u,-2.832,.171,.254,.207,.394,aged)
  }
  moulding(f,ent,attic-.106,0,r-l+.212,true)
  // Crown, shield and carved foliage. Sample only the relief, leaving
  // the surrounding limestone under the same sun as the other bays.
  surface(f,crest,ent,-2.193,.024,2.888,2.813,
    (u,v)=>.193*Math.pow(Math.sin(Math.PI*u)*Math.sin(Math.PI*v),.786))
  for(const x of [ent-5.03,ent+2.738,ent+6.501])f.bar(x,-3.163,.021,.214,.101,.064,bronze)
  sealed(f,gate,true)
  for(const x of [24.553,46.362]){
    f.box(x,-14.763,.108,1.086,.598,.459,0xc1bfad)
    for(let j=-3;j<=3;j++)f.bar(x,-14.763+j*.063,.348,.963,.017,.023,steel)
  }
  annaWire(f,[[.302,-16.169,.088],[14,-16.495,.128],[25,-16.346,.19],[33.147,-16.441,.219]],.019,wire,19)
}

// The high, two-light east end sits behind the flat roof of a single
// storey service extension. The side door is on the St Elmo end.
function service(f){
  const x=side.centre,y=f.grade(x),z=-5.319,d=-16.467,t=y+side.height
  const {box,bar}=f
  for(const s of S){
    const a=x+s*side.width/2
    block(f,s===-1?0:a,s===-1?a:f.L,0,5.647,d)
    const u=x+s*3.129
    opening(f,u,y+.821,.025,0,2,true)
    drain(f,u+1.038*s,y+.138,.175,d-y-.331,0x887c6c)
  }
  block(f,x-side.width/2,x+side.width/2,0,5.65,d,t)
  block(f,x-side.width/2,x+side.width/2,-side.depth,5.65-side.depth,t)
  sealed(f,side,false)
  box(x,t+.1,.888,3.627,.108,1.916,0x7a2b3e,0,.091)
  bar(x,t+.016,1.837,3.626,.124,.066,0x6b2230)
  for(const s of S)f.column(x+s*1.391,t+.086,.233,.037,.037,.427,teal)
  moulding(f,f.L/2,d+.03,0,f.L)
  for(const u of [3.396,9.489])rows(f,u,z,u<5?3:2,1)
  courses(f,.118,12.928,z)
  for(const s of S)bar(10.638+s*.378,-15.24,.214,.048,4.857,.06,steel)
  for(let i=0;i<18;i++)bar(10.638,-17.532+i*.268,.212,.789,.045,.053,steel)
  for(const v of [-16.487,-15.781,-15.326])bar(11.48,v,.079,1.552,.043,.044,steel)
}
function endDeck(f){
  // End the return before the reveal of the St Elmo side entrance.
  block(f,0,f.L,.003,4.98,-16.467)
  moulding(f,f.L/2,-16.413,0,f.L)
  for(const u of [.624,2.34,4.259])drain(f,u,f.grade(u)+.123,.147,2.918,0xcac7ba)
  for(const u of [1.227,3.499]){
    f.box(u,-18.041,.136,.883,.727,.248,0x6e635a)
    for(let k=-3;k<=3;k++)f.bar(u,-18.026+k*.067,.274,.779,.026,.023,0x383c3c)
  }
  for(const v of [-16.112,-15.472])f.bar(1.015,v,-.145,2.064,.042,.047,steel)
  for(const x of [.074,1.045,2.016])f.bar(x,-15.981,-.15,.043,1.051,.043,steel)
}
function sideWall(f,e){
  if(e===3){
    block(f,0,7.614,.005,1.308,-16.492)
    moulding(f,3.811,-16.433,0,7.62)
    drain(f,.36,f.grade(.36)+.292,.166,2.962,chalk)
    for(const x of [2.28,4.631]){
      f.box(x,-18.328,.061,1.003,.819,.153,aged)
      f.bar(x,-18.316,.167,.832,.689,.074,steel)
      for(let j=-4;j<=4;j++)f.bar(x,-18.319+.069*j,.216,.838,.036,.031,0x8c806d)
    }
    return
  }
  const a=f.L-12.783
  block(f,.236,a+.25,-.068,13.27,-16.468)
  moulding(f,(a+.236)/2,-16.423,0,a-.236)
  for(const u of [2.7,6.591])opening(f,u,-19.173,0,0,1,true)
  for(const u of [a+3.523,a+9.347])rows(f,u,.004,5)
  courses(f,a+.096,f.L-.143,0)
  drain(f,f.L-.382,-20.169,.146,18.309,chalk)
}
function condenser(f,x,y,d){
  f.box(x,y,d,1.109,.793,.507,0x928679)
  f.solid(x-.166,y,d+.265,new T.CircleGeometry(.294,16),0x3b3d3a)
  for(let j=-4;j<=4;j++)f.bar(x-.149,y+.068*j,d+.279,.618,.024,.022,0x887e72)
  f.bar(x+.356,y+.181,d+.268,.219,.062,.023,0x773b2e)
  for(const s of S)f.bar(x+s*.386,y-.432,d,.042,.055,.605,iron)
}
function back(f){
  // Recess depths from the surface survey on the flanks of the blocked
  // central light. Paired open lightwells separate the two lower roofs.
  const {bar,box}=f
  const edges=[0,14.565,26.454,44.681,56.53,f.L]
  const depths=[8.447,4.872,.937,4.91,8.411]
  for(let i=0;i<5;i++){
    const a=edges[i],b=edges[i+1],d=-depths[i],n=[3,3,5,3,3][i]
    block(f,a,b,d,11.441+d,roof)
    courses(f,a,b,d)
    for(let k=0;k<n;k++){
      const u=a+(k+.5)*(b-a)/n
      if(i===0&&k===1){
        opening(f,u,sills[3],d,3,3)
        opening(f,u,sills[2],d,2,3)
        bar(u,-15.191,d+.166,1.396,2.346,.177,teal)
        box(u,-16.309,d+.174,1.749,.139,.481,light)
      }else rows(f,u,d,1+i+k,1)
    }
    if(i===2){
      for(const u of [a+.511,b-.511])drain(f,u,-17.738,d+.243,16.013,0xc0b59d)
      for(const u of [a+1.854,b-1.854]){
        box(u,-16.989,d+.123,1.081,.609,.176,aged)
        for(let j=-3;j<=3;j++)bar(u,-16.983+j*.065,d+.226,.954,.029,.066,steel)
      }
    }
    const q=a+.393
    drain(f,q,-16.11,d+.123,14.157,i%2===0?chalk:steel)
    if(i!==2){
      const prev=i===0||i===4
      const t=i<2?b-.285:a+.285
      drain(f,t,-16.294,d+.205,14.573,0x6b5949)
      for(const x of [t-.113,t+.113])bar(x,-8.065,d+.213,.047,11.253,.055,dark)
      for(const v of [-6.965,-11.728])
        box(i<2?b:a,v,d+1.831,.199,.133,prev?3.664:3.962,stone)
    }
  }
  // The low roofs sit below the passer-by's eye line. Short parapet piers
  // and a thin rail let the service ducting remain visible from the street.
  for(const s of S){
    const x=s===-1?7.293:f.L-7.293
    block(f,x-7.293,x+7.293,-2.492,6.137,-16.474)
    box(x,-16.422,-5.498,14.563,.11,6.211,0x898477)
    moulding(f,x,-16.55,-2.488,14.617)
    for(const v of [-16.201,-15.918]){
      bar(x,v,-3.173,12.945,.041,.053,wire)
      for(const u of [-1,1])box(x+6.473*u,v,-5.813,.052,.041,5.273,wire)
    }
    for(const u of [x-6.487,x-2.182,x+2.17,x+6.487])bar(u,-16.165,-3.176,.047,.574,.051,steel)
    for(let i=0;i<3;i++){
      const u=x+(i-1)*2.369
      condenser(f,u,-17.388,-2.093)
      annaWire(f,[[u+.41,-17.372,-1.843],[u+.629,-17.228,-2.127],[u+.641,-16.23,-2.365],
        [u+.791,-16.279,-3.227],[u+.9,-16.271,-7.935]],.032,chalk,8)
    }
    for(let k=0;k<4;k++)bar(x+1.7+k*.089,-16.293,-5.627,.045,.047,5.723,wire)
  }
  for(const [a,b]of [[.023,25.944],[45.167,f.L-.046]]){
    const n=Math.ceil((b-a)/4.07)
    for(let j=0;j<=n;j++){
      const u=a+.17+(b-a-.34)*j/n,y=f.grade(u)
      box(u,y+.665,-.196,.387,1.506,.446,aged)
      box(u,y+1.409,-.206,.445,.186,.495,light)
    }
    for(let j=0;j<n;j++){
      const u=a+.17+(b-a-.34)*(j+.5)/n,y=f.grade(u)
      const width=(b-a-.34)/n
      box(u,y+.324,-.202,width,.957,.383,aged)
      moulding(f,u,y+.901,-.228,width)
      bar(u,y+1.318,-.203,width,.044,.051,iron)
      for(let k=1;k<14;k++)bar(u+width*(k/14-.5),y+1.083,-.21,.024,.477,.023,iron)
    }
  }
  for(const u of [19.465,51.341]){
    for(const k of [-1,1])bar(u+k*.698,-14.892,-2.111,.079,3.972,.073,0x989894)
    bar(u,-12.884,-2.109,1.468,.068,.071,steel)
    condenser(f,u,-16.721,-4.536)
  }
}

// The classroom range faces the street behind a raised walkway. The 2015
// view looks along the rails to the triple-height recessed stair screen.
// The pale end bay beside the church is independently visible in 2020.
function schoolLight(f,x,y,d,level,screen,width=1.585){
  const {bar,box}=f,b=width,h=1.968
  bar(x,y+h/2,d+.04,b+.088,h+.085,.056,0x504d45)
  surface(f,level?silver:smoked,x,y,d+.078,b,h)
  glass(f.w,f,x,y+.046,d+.084,b-.076,h-.096)
  for(const k of [-1.5,-.5,.5,1.5])bar(x+k*b/3,y+h/2,d+.101,.055,h+.06,.066,0xa29f90)
  for(let k=0;k<=5;k++)bar(x,y+h*k/5,d+.104,b+.033,k%5?.036:.068,.066,0xaba597)
  box(x,y-.059,d+.09,b+.173,.093,.208,light)
  if(screen){
    for(let k=-5;k<=5;k++)bar(x+b*k/11,y+h/2,d+.181,.019,h+.147,.025,iron)
    for(const z of [.054,.421,1.438,1.975])bar(x,y+z,d+.188,b+.107,.029,.032,iron)
    for(const k of [-2,-1,0,1,2])bar(x+b*k*.16,y+1.284,d+.188,.018,.339,.023,iron,k%2?.298:-.298)
  }
}
function classrooms(f){
  const {L,box,bar}=f,x0=2.573,x1=26.288,x2=31.833
  const fl=walk+.052,top=-6.665,d=-3.402
  const plaster=0xe0d8c0,beam=0xc0ac99
  const fill=(a,b,z,depth,t,mat)=>box((a+b)*.5,(walk+t)/2,z-depth*.5,b-a,t-walk,depth,mat)
  // The tiny corner bay, also seen behind the church's white end gate.
  fill(.04,x0,-.055,10.336,top,'light')
  for(const v of [fl+.846,fl+4.31,fl+7.747])schoolLight(f,1.029,v,-.014,v>fl+1,v<fl+1,1.012)
  box(1.302,top+.113,-.245,2.615,.238,.486,light)
  fill(x0,x1,d,7.258,top,plaster)
  fill(x1,x2,-2.388,8.274,top+.62,light)
  fill(x2,L,-3.022,5.678,top+1.796,stone)
  for(const [a,b,z,h]of [[x0,x1,d,top],[x1,x2,-2.388,top+.62],[x2,L,-3.022,top+1.796]]){
    box((a+b)*.5,h+.105,z-.06,b-a,.227,.338,light)
    box((a+b)*.5,h+.234,z-.061,b-a+.031,.067,.417,stone)
  }
  // Each classroom group has three sets of steel casements between the
  // projecting uprights. Neutral glazing avoids dating the replacement.
  const span=(x1-x0)/4
  for(let j=0;j<4;j++){
    const a=x0+span*j
    for(let k=0;k<3;k++){
      const x=a+span*(k+.5)/3
      for(let level=0;level<=2;level++){
        const y=fl+.772+3.431*level
        if(level===0&&j===2&&!k){
          box(x,fl+1.421,d+.076,1.386,2.801,.128,0x533833)
          for(let t=0;t<5;t++)bar(x,fl+.257+.531*t,d+.155,1.23,.409,.048,0x462e29)
          bar(x+.493,fl+1.153,d+.189,.127,.028,.06,0xb29b71)
          bar(x+.817,fl+1.414,d+.113,.105,.209,.092,steel)
        }else schoolLight(f,x,y,d,level,!level,1.446)
      }
    }
    for(const v of [fl+3.046,fl+6.528,fl+9.944]){
      box(a+span/2,v,d+.138,span,.256,.388,plaster)
      bar(a+span/2,v-.331,d+.033,.287,.033,.047,steel)
      bar(a+span/2,v-.419,d+.033,.287,.035,.047,steel)
    }
    bar(a,fl+5.008,d+.192,.185,10.124,.449,beam)
  }
  const x=(x1+x2)*.5,t=-2.388
  drain(f,x1+.277,fl+.07,t+.136,10.368,0x71655a)
  // Hood and shadow of the stair screen. Its deep fins stand away from
  // the back glazing and continue across both storeys.
  box(x,fl+6.703,t+.157,3.647,6.489,.305,beam)
  for(const k of [-1,0,1]){
    const u=x+k*1.084
    bar(u,fl+6.707,t+.32,1.023,6.069,.044,0x554942)
    for(let j=0;j<3;j++)bar(u,fl+4.674+j*2.013,t+.351,.983,1.958,.037,0x78695f)
  }
  for(const k of [-1.5,-.5,.5,1.5])bar(x+k*1.089,fl+6.7,t+.503,.107,6.315,.453,beam)
  for(const v of [3.577,9.847])bar(x,fl+v,t+.499,3.495,.136,.467,plaster)
  // Recess between the two pillars, twin leaves, turn in handrail and
  // low stair. The OSM school perimeter remains closed to the player.
  box(x,fl+1.325,t+.069,2.536,2.663,.122,0x372925)
  for(const k of S){
    box(x+k*.601,fl+1.385,t+.144,1.159,2.491,.078,0x533533)
    box(x+k*1.366,fl+1.384,t+.563,.279,2.852,1.132,light)
  }
  box(x,fl+1.371,t+.542,.121,2.722,1.152,light)
  box(x,fl+2.822,t+.562,3.256,.273,1.278,light)
  for(let j=0;j<3;j++)box(x,fl+.064+j*.116,t+1.216-.285*j,2.878,.14,.319,'paving')
  for(const k of [-1,1]){
    const u=x-2.197+.189*k
    f.column(u,fl+3.446,t+.497,.044,.155,.218,iron,6)
    f.column(u,fl+3.229,t+.493,.107,.059,.219,0xdbc691,6)
    bar(u,fl+3.442,t+.298,.034,.04,.416,iron)
  }
  annaWire(f,[[x1-.091,fl+6.021,d+.317],[x1+.271,fl+5.981,t+.221],[x-.91,fl+5.978,t+.79],
    [x+1.633,fl+6.018,t+.839]],.027,iron,9)
  f.ball(x+1.651,fl+6.051,t+.874,.257,.061,.126,0xc4baa4,7)
  // Plain old wall beyond the stair: tall, slot-like recess, a grille
  // and a battered service door. End wall of the next lot stays separate.
  const q=x2+2.013
  box(q,fl+7.145,-2.968,1.139,4.475,.173,aged)
  bar(q,fl+7.145,-2.857,.775,4.232,.069,0x615345)
  for(let j=0;j<9;j++)bar(q,fl+5.293+j*.443,-2.811,.764,.041,.048,steel)
  box(q,fl+1.473,-2.922,1.496,2.983,.214,aged)
  bar(q,fl+1.425,-2.793,1.248,2.751,.118,teal)
  for(const s of S)bar(q+s*.276,fl+1.487,-2.701,.476,2.416,.093,0x243e39)
  box(q,fl+3.671,-2.917,1.186,.668,.198,aged)
  bar(q,fl+3.68,-2.79,1.029,.544,.071,dark)
  for(let j=-3;j<=3;j++)bar(q+.141*j,fl+3.68,-2.74,.026,.539,.043,steel)
  // The rail sits over a low retaining wall in front of the classrooms.
  box(L*.5,fl-.058,-1.735,L,.115,3.546,'paving')
  const l=x0-.078,r=x1+1.024
  for(const [a,b]of [[l,r],[x2-.886,L-.123]]){
    const count=Math.ceil((b-a)/.134)
    for(let j=0;j<=count;j++)bar(a+(b-a)*j/count,fl+.516,-.141,j%10?.024:.056,1.08,.032,teal)
    for(const v of [.058,.926,1.083])bar((a+b)*.5,fl+v,-.128,b-a,.048,.071,teal)
  }
  for(const u of [x0+span,x0+span*2,x0+span*3]){
    bar(u,fl+1.957,-.146,.058,2.878,.064,teal)
    bar(u,fl+3.362,-1.622,.062,.069,3.109,teal)
  }
  for(const s of S){
    const u=x+s*1.614
    bar(u,fl+.969,-.713,.049,.057,1.257,teal)
    for(let j=0;j<6;j++)bar(u,fl+.438,-.183-j*.185,.027,.972,.034,teal)
  }
}
