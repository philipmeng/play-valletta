import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {arc} from './merchantsStone.js'
import {glass} from './storefront.js'
import {consoleBracket,ironRail,shutters,trim,shopText} from './melitaShops.js'

// VAL 265+266. The right panel repeats the doorway of 11 at its left
// edge. Keep it once, with the change to a plain wall just past its rail.
// Recess the whole vertical strip so the room above each entrance has
// proper returns and a sill when seen along rather than across the lane.
const start=11.82, joint=21.657
export const melitaPaulCuts=[
  [13.266,1.494,.808,7.353],
  [16.720,1.281,.732,7.391],
  [20.184,1.601,1.251,7.727],
  [23.884,1.483,1.049,7.129],
  [31.976,1.347,1.231,7.124]
]
const [ten,light,eleven,twelve,thirteen]=melitaPaulCuts
const stone='stone',pale='light',oak=0x534d40,cream=0xd2c5a7,
  shadow=0x1b201f,iron=0x393936,brass=0x90724e,bronze=0x5f4d3c,
  pine=0x516650,reed=0x687865,leaf=0x638675,
  blue=0x45605e,sage=0x728377,frost=0x91a399,putty=0x8f9790,
  pearl=0xdddbc7,ash=0x656457,smoke=0x526266,grey=0x858476
const sides=[-1,1],pi=Math.PI
function band(f,x,y,b,h,d,c=stone){
  f.box(x,y,d*.445,b,h,d,c)
}
function beam(f,x,y,b,d=.332){
  band(f,x,y-.141,b+.023,.138,d*.609,stone)
  band(f,x,y-.055,b+.113,.061,d*.727,pale)
  band(f,x,y+.025,b+.185,.092,d)
}
function surround(f,x,y,b,h,t=.132,d=.172,c=stone){
  for(const s of sides){
    band(f,x+s*(b+t)/2,y+h*.5,t,h,d,c)
    band(f,x+s*(b+t*.217)/2,y+h*.5,t*.217,h,d+.038,pale)
  }
  band(f,x,y+h+t*.501,b+t*2,t,d,c)
  band(f,x,y+h+t*.128,b+t*.72,t*.256,d+.038,pale)
}
function pack(f,[x,b,d],a,v,c=stone){
  if(v>a)f.box(x,(a+v)/2,-d/2,b,v-a,d,c)
}
function step(f,bay){
  const [x,b,d]=bay,y=f.grade(x)
  const z=Math.max(f.grade(x+b*.5),f.grade(x-b*.5))+.054
  pack(f,bay,y-.36,z,pale)
  f.box(x,z-.127,.083,b+.116,.247,.216,pale)
  f.box(x,z-.019,.083,b+.127,.048,.238,stone)
  return z
}
// Pack the stone between the arch and the horizontal floor above it.
// A shallow ellipse also works for the segment-headed balcony openings.
function soffit(f,[x,b,d],spring,rise,top){
  const p=new T.Shape()
  p.moveTo(-b/2,top-spring+.008)
  for(let k=0;k<=24;k++){
    const a=k*pi/24
    p.lineTo(-b*.5*Math.cos(a),rise*Math.sin(a))
  }
  p.lineTo(b/2,top-spring+.008);p.closePath()
  f.solid(x,spring,-d,new T.ExtrudeGeometry(p,{depth:d,bevelEnabled:false}),stone)
}
function grille(f,x,y,d,b,h,c=iron){
  // Clip the diagonals to the four edges of their iron frame.
  const slope=1.693
  for(let k=-13;k<=12;k++){
    const v=k*.322,l=Math.max(0,-v/slope),r=Math.min(b,(h-v)/slope)
    if(r-l<.012)continue
    for(const s of sides)
      f.bar(x+s*(l+r-b)*.5,y+v+slope*(l+r)*.5,d+.006*s,(r-l)*Math.hypot(1,slope),.018,.022,c,s*Math.atan(slope))
  }
}
function panes(f,x,y,z,b,h,c,rows=3,curtain=false){
  f.bar(x,y+h*.5,z-.088,b,h,.108,shadow)
  for(const s of sides){
    const u=x+s*b*.249
    f.bar(u,y+h/2,z-.035,b*.476,h-.066,.033,curtain?0x888476:smoke)
    if(curtain){
      for(let j=0;j<6;j++){
        const a=u+(j-2.5)*b*.063
        f.bar(a,y+h*.393,z-.009,b*.063,h*.729,.021,[0x979180,0xa59f8e,0x8c8576][j%3])
      }
    }
    trim(f,u,y+h/2,z+.022,b*.5-.054,h-.067,.051,c,.075)
    for(let j=1;j<rows;j++)f.bar(u,y+h*j/rows,z+.029,b*.465,.041,.051,c)
  }
  glass(f.w,f,x,y+.036,z+.013,b-.098,h-.071)
}
function knocker(f,x,y,z,style){
  if(style===10){
    f.bar(x,y+.117,z,.214,.053,.039,iron)
    f.bar(x,y+.142,z+.023,.243,.021,.043,ash)
    f.ball(x,y-.036,z+.027,.042,.048,.056,iron,7)
    return
  }
  f.bar(x,y,z,.074,.203,.041,bronze)
  f.ball(x,y+.081,z+.033,.049,.058,.063,brass,7)
  f.solid(x,y-.009,z+.065,new T.TorusGeometry(.056,.011,5,14).scale(1,1.38,1),brass)
  f.ball(x,y-.106,z+.032,.027,.041,.029,bronze,7)
  if(style===11){
    f.bar(x,y+.013,z+.027,.203,.049,.051,bronze)
    f.bar(x,y-.139,z+.024,.234,.061,.051,brass)
  }
}
function entrance(f,bay,n){
  const [x,b,d,H]=bay,v=step(f,bay),end=f.grade(x)+H
  const col=n===10?blue:n===11?leaf:n===12?0x6d9079:0x2f453a
  const h=n===10?2.177:n===11?2.482:n===12?2.515:2.669,z=-d+.125
  f.bar(x,v+h/2,z-.031,b,h,.08,shadow)
  for(const s of sides){
    const u=x+s*b*.25
    f.bar(u,v+h/2,z,b*.49,h,.063,col)
    trim(f,u,v+h/2,z+.046,b*.477-.066,h-.074,.057,col,.049)
    if(n!==10){
      for(const [k,r] of n===11?[[.151,.193],[.574,.491],[.902,.108]]:[[.145,.161],[.608,.62]]){
        const a=v+h*k,w=b*.5-.194
        f.bar(u,a,z+.049,w,h*r,.031,n===13?pine:n===11?0x668271:0x688471)
        trim(f,u,a,z+.068,w,h*r,.033,col,.049)
        trim(f,u,a,z+.083,w-.071,h*r-.066,.016,col,.023)
      }
    }
    knocker(f,x+s*b*.132,v+(n===11?.957:1.164),z+.091,n)
    if(n===10)f.bar(x+s*.174,v+.88,z+.099,.038,.166,.04,iron)
  }
  const spring=v+h,r=n===10?.942:b*.476
  f.bar(x,spring+r*.5,z-.051,b,r+.019,.112,0x141813)
  if(n===10){
    grille(f,x,spring,z+.049,b,r,iron)
    pack(f,bay,spring+r,v+3.823)
    surround(f,x,v,b,h+r,.175,.144,pale)
    f.bar(x,spring+r+.098,.164,.221,.109,.044,iron)
    shopText(f,x,spring+r+.098,.191,.117,.087,'10','#f5efe0')
  }else{
    soffit(f,bay,spring,r,v+(n===11?3.767:3.991))
    for(let i=-6;i<=6;i++){
      const a=i*.221,dx=Math.sin(a)*b*.479,dy=Math.cos(a)*r
      f.bar(x+dx*.5,spring+dy*.5,z+.054,.019,Math.hypot(dx,dy),.024,iron,-Math.atan2(dx,dy))
    }
    arc(f,x,spring,.071,b,r,.09,.177,pale)
    arc(f,x,spring,.136,b+.194,r+.094,.133,.176,stone)
    for(const s of sides){
      const a=x+s*(b*.5+.128)
      band(f,a,v+h/2,.228,h,.193)
      band(f,a-s*.076,v+h/2,.056,h,.234,pale)
      for(const [dy,q] of [[.106,.251],[h-.155,.074],[h-.069,.096],[h+.016,.071]])
        band(f,a,v+dy,.326,q,dy===.106?.249:.308,pale)
      if(n===11)consoleBracket(f,x+s*.855,v+3.521,.849,.227,.91)
    }
    if(n!==11){
      // The hood is concentric, with only a short block at each spring.
      for(const [t,c,depth]of [[.251,stone,.376],[.349,pale,.496],[.431,stone,.578]])
        arc(f,x,spring,depth*.459,b+t*2,r+t,.094,depth,c)
      for(const s of sides)beam(f,x+s*(b*.5+.334),spring+.031,.328,.548)
    }
  }
  return {v,end}
}
function smallRail(f,x,y,b){
  const z=.216
  for(const h of [.041,.366,.403])f.bar(x,y+h,z,b,.023,.025,iron)
  for(const s of sides){
    f.bar(x+s*b*.49,y+.224,z,.024,.374,.027,iron)
    for(const t of sides){
      const points=[]
      for(let j=0;j<=20;j++){
        const angle=j*.378,r=.142*(1-j/24)
        points.push([x+s*b*.25+t*(b*.109+r*Math.cos(angle)),y+.206+r*Math.sin(angle),z])
      }
      annaWire(f,points,.011,iron,21)
    }
  }
}
function upper(f,bay,number,v,end){
  const [x,b,d]=bay,shallow=number>=12
  const y=v+(number===10||number===0?3.823:number===11?3.767:3.991)
  const w=number===0?1.159:number===10?1.188:shallow?1.109:1.308
  const h=end-y-(shallow?.131:.212),r=shallow?.216:0
  if(shallow)soffit(f,bay,y+h-r,r,end)
  else pack(f,bay,y+h,end)
  for(const s of sides)f.box(x+s*(b+w)/4,y+h/2,-d*.5,(b-w)*.5,h,d,stone)
  if(shallow){
    panes(f,x,y,-.224,w,h,oak,3,true)
    arc(f,x,y+h-r,.064,w,r,.078,.144,stone)
    arc(f,x,y+h-r,.119,w+.131,r+.062,.054,.133,pale)
    f.bar(x,y+h-.084,-.182,w,.041,.03,oak)
  }else{
    panes(f,x,y,-.247,w,h-.68,number===0?ash:grey,4,number!==0)
    f.bar(x,y+h-.33,-.267,w,.702,.077,0x24221f)
    trim(f,x,y+h-.34,-.208,w-.041,.617,.076,ash)
    if(number===10)for(const a of [-.19,.19])f.bar(x+a,y+h-.34,-.166,.036,.593,.06,ash)
    surround(f,x,y,w,h,.157,.178,stone)
    beam(f,x,y+h+.191,w+.364,.27)
  }
  if(number===0||number===10){
    beam(f,x,y-.042,w+.311,.259)
    smallRail(f,x,y,w+.088)
  }else{
    const B=shallow?1.783:2.146,D=shallow?.631:.939
    beam(f,x,y-.076,B,D)
    band(f,x,y-.283,B-.145,.122,D*.761)
    ironRail(f,x,y,B-.051,D*.887)
    if(shallow){
      for(let i=-4;i<=4;i++)f.solid(x+i*.184,y+.182,D*.898,new T.TorusGeometry(.068,.009,4,11),iron)
    }
  }
}
function casement(f,bay){
  const [x,b,d,H]=bay,v=step(f,bay),h=2.823
  pack(f,bay,v,v+.141,pale)
  panes(f,x,v+.139,-d+.125,b,h,frost,3)
  surround(f,x,v+.053,b,h+.115,.21,.189,pale)
  beam(f,x,v+h+.34,b+.21,.291)
  beam(f,x,v+.089,b+.151,.249)
  pack(f,bay,v+h+.139,v+3.823)
  upper(f,bay,0,v,f.grade(x)+H)
}
function louvres(f,x,y,b,h,hood=true){
  f.bar(x,y+h/2,.023,b+.035,h,.084,shadow)
  shutters(f,x,y,.084,b,h,sage,false)
  trim(f,x,y+h*.5,.147,b-.037,h-.014,.058,frost,.055)
  for(const s of sides){
    f.bar(x+s*b*.242,y+h*.67,.182,b*.469,.068,.044,sage)
    f.bar(x+s*b*.242,y+h*.37,.182,b*.469,.068,.044,sage)
  }
  if(hood){
    surround(f,x,y,b+.091,h+.018,.149,.172)
    beam(f,x,y+h+.278,b+.495,.362)
  }
  beam(f,x,y-.078,b+.431,.433)
}
function relief(f,x,y,z,b,h,c){
  // Simple raised stone-like triangles on the painted timber aprons.
  const p=new T.Shape()
  p.moveTo(-b/2,0);p.lineTo(b/2,0);p.lineTo(0,h);p.closePath()
  f.solid(x,y,z,new T.ExtrudeGeometry(p,{depth:.055,bevelEnabled:true,bevelThickness:.008,
    bevelSize:.016,bevelSegments:1}),c)
  f.bar(x,y-.061,z+.024,b+.156,.072,.099,c)
}
// The seven-light box has alternating triangular tablets and broad
// recessed rectangles. The upper box below the cornice has five lights.
// The last gallery has a different single central panel and a side light.
function gallery(f,x,y,b,h,d,n,paint,edge,kind){
  const base=h*.309,rail=h*.773,pitch=(b-.102)/n
  const body=kind===1?0x657169:kind===2?0x758a7e:0x4b655c
  f.bar(x,y+h*.5,d*.483,b,h,d*.964,body)
  for(const [v,H,e,c]of [[.061,.111,.111,edge],[.148,.062,.056,paint],
    [base-.062,.102,.12,edge],[base+.019,.059,.198,paint],
    [rail,.075,.102,edge],[h-.207,.136,.122,paint],[h-.103,.091,.181,edge],
    [h-.017,.092,.317,paint]]){
    f.bar(x,y+v,d*.505,b+e,H,d+e,c)
  }
  const ranges=kind===1?[.144,.284,.144,.284,.144]:[.192,.616,.192]
  let cursor=x-b*.5
  for(let j=0;j<ranges.length;j++){
    const w=b*ranges[j],a=cursor+w*.5,u=y+base*.498
    f.bar(a,u,d-.004,w-.022,base-.279,.091,paint)
    if(j%2===0&&kind!==3){
      relief(f,a,u-.124,d+.052,w*.621,base*.292,edge)
    }else{
      f.bar(a,u+.011,d+.037,w-.193,base-.411,.06,edge)
      trim(f,a,u+.011,d+.083,w-.179,base-.407,.045,paint,.056)
      f.bar(a,u,d+.112,w-.293,base-.532,.042,paint)
      f.bar(a,u-.178,d+.095,w-.104,.05,.085,edge)
    }
    f.bar(a-w*.5+.019,u,d+.042,.047,base-.19,.063,edge)
    cursor+=w
  }
  for(let j=0;j<n;j++){
    const a=x+(j-(n-1)*.5)*pitch
    // Paired gauze curtains and the narrow dark transoms above them.
    f.bar(a,y+(base+rail)*.5,d-.006,pitch-.042,rail-base-.066,.042,kind===1?0xadaea5:0x909893)
    for(const s of sides)f.bar(a+s*pitch*.311,y+(base+rail)*.5,d+.021,pitch*.136,rail-base-.056,.019,
      (j+(s>0?1:0))%3===0?0xa1a69e:0x969c96)
    f.bar(a,y+(rail+h-.159)*.5,d-.011,pitch-.024,h-rail-.143,.045,kind===3?smoke:0x79817b)
    f.bar(a+pitch*.299,y+base+.407,d+.072,.029,.112,.028,edge)
  }
  for(let j=0;j<=n;j++){
    const a=x+(j-n/2)*pitch
    f.bar(a,y+(base+h-.154)*.5,d+.046,j&&j<n?.066:.092,h-base-.183,.081,paint)
    f.bar(a,y+rail-.087,d+.085,.104,.126,.054,edge)
  }
  for(const s of sides){
    const a=x+s*(b*.5+.015)
    for(const [v,H,c]of [[base*.532,base-.261,paint],[(base+rail)*.5,rail-base-.087,0x7b8784],
      [(rail+h-.186)*.5,h-rail-.163,smoke]]){
      f.bar(a,y+v,d*.485,.061,H,d-.079,c)
      for(const k of sides){
        f.bar(a+s*.049,y+v,d*.485+k*(d-.169)*.5,.057,H,.064,paint)
        f.bar(a+s*.044,y+v+k*H*.47,d*.485,.047,.067,d-.086,paint)
      }
    }
    f.bar(a+s*.032,y+base*.552,d*.502,.073,base*.374,d*.581,edge)
  }
  glass(f.w,f,x,y+base+.043,d+.037,b-.113,h-base-.244)
  band(f,x,y-.073,b+.046,.139,d+.088)
  band(f,x,y-.169,b-.042,.083,d+.041,pale)
  const count=kind===1?4:3
  for(let i=0;i<count;i++){
    const a=x+(i/(count-1)-.5)*(b-.457)
    consoleBracket(f,a,y-.206,d-.029,kind===1?.372:.288,kind===1?.994:.652,kind===1)
    if(kind===1){
      band(f,a,y-1.19,.371,.116,.361)
      band(f,a,y-1.293,.265,.103,.26,pale)
      f.ball(a,y-1.36,.106,.067,.092,.067,stone,6)
    }
  }
}
function highWindow(f,x,y,b,h,shade=0x747974){
  f.bar(x,y+h*.5,.034,b,h,.077,shadow)
  f.bar(x,y+h*.5,.071,b-.079,h-.056,.036,shade)
  f.bar(x,y+h*.473,.118,.034,h-.077,.031,ash)
  f.bar(x,y+h*.411,.117,b-.067,.032,.036,ash)
  for(const s of sides)band(f,x+s*b*.5,y+h*.5,.08,h,.151,stone)
  band(f,x,y+h-.008,b+.052,.096,.211,stone)
  band(f,x,y+.017,b+.114,.092,.161,pale)
}
function ovalGrille(f,x,y,b,h){
  const r=b*.5,c=h*.5-r,q=new T.Shape()
  q.absarc(0,c,r,0,pi,false);q.absarc(0,-c,r,pi,2*pi,false);q.closePath()
  f.solid(x,y,.037,new T.ShapeGeometry(q,10),0x242626)
  for(const s of sides){
    const a=new T.TorusGeometry(r,.052,5,17,pi)
    if(s<0)a.rotateZ(pi)
    f.solid(x,y+c*s,.078,a,pale)
    f.box(x+r*s,y,.062,.103,c*2,.183,stone)
  }
  // Intersect each diagonal with the caps so the lattice is cut to the
  // opening rather than painted onto the surrounding limestone.
  const slope=1.38
  for(let j=-10;j<=10;j++){
    const k=j*.173,start=Math.max(-r,(-h*.5-k)/slope),end=Math.min(r,(h*.5-k)/slope)
    if(end<=start)continue
    const inside=u=>u*u+Math.max(0,Math.abs(k+slope*u)-c)**2<r*r
    let l=start,a=end
    while(l<end&&!inside(l))l+=.006
    while(a>l&&!inside(a))a-=.006
    if(a-l<.015)continue
    for(const s of sides)
      f.bar(x+s*(l+a)*.5,y+k+slope*(l+a)*.5,.088+s*.008,(a-l)*Math.hypot(1,slope),.023,.028,grey,s*Math.atan(slope))
  }
}
function first(f,top){
  const x=light[0]
  casement(f,light)
  for(const [bay,n]of [[ten,10],[eleven,11]]){
    const {v,end}=entrance(f,bay,n)
    upper(f,bay,n,v,end)
  }
  const lower=top-9.527,higher=top-5.206
  gallery(f,x,lower,5.624,3.411,1.137,7,putty,0x697267,1)
  gallery(f,x,higher,3.854,2.967,1.041,5,frost,0x657769,2)
  for(const a of [ten[0],eleven[0]]){
    louvres(f,a,lower+.036,1.149,3.047,false)
    louvres(f,a,higher+.197,1.168,2.287)
    f.bar(a,higher-.426,.049,.548,.284,.108,0x382e22)
    for(let j=0;j<3;j++)f.bar(a,higher-.525+j*.094,.114,.535,.027,.025,ash)
  }
  const b=joint-start,m=(start+joint)*.5
  for(const [u,D,H,c]of [[.526,.272,.172,stone],[.341,.365,.213,pale],[.18,.481,.139,stone],[.061,.537,.09,pale]])
    band(f,m,top-u,b,H,D,c)
  // Low plinth stones follow the slope. Their joints stop at each
  // threshold instead of crossing doorways or the large pale casement.
  let a=start
  for(const [u,B]of [ten,light,eleven,[joint,0]]){
    const l=u-B*.5
    if(l-a>.29){
      const y=f.grade(l)+.672
      band(f,(l+a)*.5,y-.55,l-a,1.104,.07,pale)
      band(f,(l+a)*.5,y,l-a,.094,.121,stone)
    }
    a=u+B*.5
  }
}
function last(f,top){
  for(const [bay,n]of [[twelve,12],[thirteen,13]]){
    const {v,end}=entrance(f,bay,n)
    upper(f,bay,n,v,end)
  }
  const x=27.82,base=top-11.549,y=f.grade(x)
  // The gallery on the corner building is alone on its storey. Two
  // tall dark windows flank it, each with a separate narrow vent above.
  gallery(f,x,base,3.512,3.057,.997,4,0x617669,0x384e45,3)
  for(const a of [twelve[0],thirteen[0]]){
    panes(f,a,base+.137,.082,1.028,2.418,reed,3)
    slit(f,a,base+2.827,.886,.498)
  }
  for(const a of [twelve[0],x,thirteen[0]]){
    highWindow(f,a,top-6.92,1.028,1.626)
    slit(f,a,top-5.081,.997,.438)
    highWindow(f,a,top-2.979,.949,1.69,0x606961)
  }
  const m=(joint+f.L)*.5,B=f.L-joint
  band(f,m,top-.161,B,.217,.156,stone)
  band(f,m,top-.033,B,.086,.237,pale)
  // The oval is capped at both ends. Beneath it the pavement-level
  // cellar opening is canted to the street, not an extra entrance.
  const a=25.721,b=28.266
  ovalGrille(f,a,y+2.634,1.021,2.743)
  slit(f,a,f.grade(a)+.148,1.037,.733)
  beam(f,a,f.grade(a)+.967,1.094,.197)
  slit(f,b,y+2.167,.765,1.196)
  for(let k=0;k<11;k++)f.bar(b,y+2.263+.099*k,.144,.683,.047,.067,0x424944,0,.368)
  band(f,b,y+.922,1.09,1.326,.088,0x80786a)
  trim(f,b,y+.923,.107,1.084,1.318,.059,0x8b8675)
  f.bar(b+.289,y+.919,.151,.031,.211,.031,ash)
  const u=21.916,V=f.grade(u)
  // Only the shape and spacing of the two wall plaques are legible.
  // No modern occupant is inferred for this doorway.
  f.bar(u,V+1.915,.094,.918,.671,.159,pearl)
  f.bar(u,V+1.336,.096,.554,.357,.159,cream)
  for(let k=0;k<4;k++){
    f.bar(u-.317,V+2.109-.118*k,.184,.032,.031,.013,iron)
    f.bar(u-.016,V+2.109-.118*k,.184,.436-(k%3)*.072,.018,.016,grey)
  }
  for(const s of sides){
    f.bar(u+.404*s,V+1.915,.187,.016,.547,.018,grey)
    f.ball(u+.396*s,V+2.191,.188,.019,.019,.018,ash,5)
  }
}
function slit(f,x,y,b,h){
  f.bar(x,y+h*.5,.023,b,h,.058,0x34352f)
  for(const s of sides)f.box(x+s*b*.498,y+h*.5,.057,.094,h,.139,stone)
  band(f,x,y+h+.026,b+.118,.111,.164)
  band(f,x,y-.031,b+.084,.083,.21,pale)
}
function cables(f){
  for(let i=0;i<3;i++){
    const v=i*.033
    annaWire(f,[[start+.033,9.426+v,.163],[13.301,9.313+v,.247],[15.735,9.263+v,.153],
      [18.651,9.148+v,.152],[19.247,9.192+v,.546],[20.532,8.961+v,.698],[21.41,9.108+v,.105],
      [22.59,8.939+v,.134],[23.379,8.942+v,.393],[24.817,8.768+v,.425],[25.257,8.436+v,.169],
      [28.237,8.404+v,.144],[30.914,8.267+v,.158],[31.839,8.229+v,.556],
      [33.001,8.298+v,.156],[35.303,8.17+v,.128]],.011,i?ash:iron,45)
  }
  annaWire(f,[[21.239,12.798,.19],[21.513,12.731,.105],[23.493,12.067,.081],
    [24.631,11.789,.105],[26.652,11.575,.09]],.014,ash,14)
}
export function melitaPaul(w,face,top=23.71){
  const f=annaFrame(w,face)
  first(f,top)
  last(f,top)
  cables(f)
  f.finish()
  return true
}
