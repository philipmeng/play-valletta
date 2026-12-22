// APS House, St Paul Street, VAL 599–600. The two structural openings
// share the public façade. Only the left arch looks into the lobby.
import * as T from 'three'
import {annaWire as wire} from './annaStreet.js'
import {arc} from './merchantsStone.js'
import {glass,surface} from './storefront.js'
import {trim,shopText as text,shutters,consoleBracket} from './melitaShops.js'

const S=[-1,1],pi=Math.PI,green=0x245649,deep=0x1a3a33,edge=0x447361,
  white=0xe6e2d8,render=0xe0dacf,metal=0xcac8bf,ink=0x212226,brass=0xb5975d
const panes=[
  ['pn-prince',818,1096,[329,164,357,174,359,207,328,199]],
  ['mp-paul',3264,2448,[2392,1124,2558,1140,2615,1420,2434,1418]],
  ['pn-pawl',818,1096,[468,194,495,199,498,242,470,237]]]
export const apsDoors=[[46.67,2.68,3.85,3.91,deep,1.2],[53.11,2.18,.81,3.43,white,1.012]]

// White stucco returns and a real intrados through the facing.
function reveals(f){
  let left=43.51
  const strip=(a,b,y)=>f.box((a+b)/2,(y-5.41)/2,.033,b-a,y+5.41,.084,render)
  for(const [x,b,d,h,,r] of apsDoors){
    const y=f.grade(x),v=y+h-r,z=x-b/2
    strip(left,z,.511)
    left=x+b/2
    f.box(x,(.511+y+h)/2,.033,b,.511-y-h,.084,render)
    const shape=new T.Shape()
    shape.moveTo(-b/2,r+.01)
    for(let j=0;j<=24;j++)shape.lineTo(-b*.5*Math.cos(j*pi/24),r*Math.sin(j*pi/24))
    shape.lineTo(b/2,r+.01);shape.closePath()
    f.solid(x,v,-d,new T.ExtrudeGeometry(shape,{depth:d+.076,bevelEnabled:false}),render)
    const a=x<49
    for(const s of S){
      f.box(x+s*(b/2+.137),y+(h-r)/2,.111,.274,h-r,.129,a?'light':white)
      f.box(x+s*(b/2-.012),y+(h-r)/2,-d/2,.033,h-r,d+.018,white)
      if(a){
        f.box(x+s*(b/2+.05),y+(h-r)/2,.175,.078,h-r,.103,'stone')
        f.box(x+s*(b/2+.173),v-.068,.181,.464,.156,.238,'light')
        f.box(x+s*(b/2+.171),v-.186,.14,.398,.081,.172,'stone')
        f.box(x+s*(b/2+.149),y+.267,.134,.321,.54,.22,'stone')
      }
    }
    arc(f,x,v,.129,b,r,.274,.156,a?'light':white)
    if(a)arc(f,x,v,.213,b+.083,r+.044,.076,.094,'stone')
  }
  strip(left,56.30,.511)
}

// The VP mark on the upright banner also appears on the lobby glass.
// In the local plane, +u points towards the right side of the lettering.
function vp(f,x,y,z,h,side=0){
  const at=(u,v)=>[x+(side?0:u*h),y+v*h,z-(side?side*u*h:0)]
  for(const line of [[[-.48,.49],[-.27,.057],[-.24,.055],[.14,.454]],
    [[.1,-.49],[.123,.154],[.146,.443],[.254,.478],[.381,.399],[.328,.32],[.191,.29],[.123,.334]]])
    wire(f,line.map(p=>at(...p)),h*.028,ink,12)
}
function reception(f){
  const [x,b,d,h,,r]=apsDoors[0],y=f.grade(x),v=y+h-r
  f.box(x,y+.023,-d*.494,b,.132,d+.157,'paving')
  f.box(x,y+.109,-d*.532,b,.085,d*.936,0xc7bdb2)
  for(const s of S){
    const u=x+s*(b/2-.081)
    f.bar(u,y+1.435,-.295,.114,2.69,.683,deep)
    f.bar(u,y+.513,-.294,.126,.71,.622,green)
    f.bar(u-s*.039,y+1.57,-1.945,.05,2.842,.21,render)
    f.box(u,y+.331,-d/2,.13,.388,d-.202,0xd0c6b8)
    f.box(u,v-.083,-d/2,.193,.117,d-.095,'light')
    f.box(u,v-.179,-d/2,.139,.092,d-.112,'stone')
  }
  // The fanlight sits above the clear walking-height sightline.
  f.bar(x,v-.056,-.151,b,.142,.154,deep)
  arc(f,x,v,-.182,b-.126,r-.076,.081,.102,deep)
  for(let i=-3;i<=3;i++){
    const a=i*.374,co=Math.cos(a),si=Math.sin(a)
    const at=(p,q)=>[x+1.217*(p*si+q*co),v+1.094*(p*co-q*si),-.175]
    wire(f,[at(.061,0),at(.57,0),at(.984,0)],.013,metal,3)
    for(const s of S)wire(f,[at(.204,0),at(.46,.073*s),at(.73,.122*s),at(.883,.071*s),
      at(.782,.038*s),at(.741,.085*s)],.014,metal,9)
  }
  const a=x+.247
  f.box(x,y+1.93,-d+.04,b,3.84,.091,0xbcb5ab)
  const rear=-d+.144
  f.box(a,y+1.211,rear,1.332,2.204,.123,0x797570)
  for(const s of S)f.bar(a+s*.31,y+1.203,rear+.068,.608,2.081,.029,0x9b9892)
  for(const s of S){
    f.box(a+s*.812,y+1.252,-2.843,.252,2.22,.441,'light')
    f.box(a+s*.812,y+.36,-2.817,.291,.444,.482,'stone')
    f.box(a+s*.812,y+2.332,-2.805,.329,.124,.536,'light')
    f.box(a+s*.814,y+2.193,-2.567,.082,.216,.039,0xffefd6)
  }
  arc(f,a,y+2.355,-2.843,1.372,.65,.255,.442,'light')
  arc(f,a,y+2.355,-2.622,1.395,.669,.053,.093,white)
  // Short, radiused, vertically reeded desk along the left-hand wall.
  for(let j=0;j<=12;j++){
    const ang=j*pi/24,u=x-.821+.443*Math.sin(ang),z=-1.633+.443*Math.cos(ang)
    f.bar(u,y+.66,z,.061,1.014,.063,0x44342c)
    f.bar(u,y+1.178,z,.079,.06,.075,ink)
  }
  f.bar(x-1.039,y+.672,-1.43,.5,1.037,.444,0x342925)
  f.bar(x-.802,y+.667,-1.964,.87,1.021,.684,0x342925)
  f.solid(x-.82,y+1.183,-1.634,new T.CylinderGeometry(.476,.476,.051,20),ink)
  for(let j=0;j<9;j++)f.bar(x-1.246+j*.048,y+.668,-1.196,.024,1.009,.068,0x503f34)
  f.column(x+1.103,y+.496,-2.276,.088,.1,.656,0xb43126,10)
  f.bar(x+1.073,y+.851,-2.279,.145,.058,.087,ink)
  glass(f.w,f,x,y+.138,-.477,b-.225,2.447)
  vp(f,x-.8,y+1.634,-.466,.643)
}

function grille(f){
  const [x,b,d,h,,r]=apsDoors[1],y=f.grade(x),v=y+h-r,z=-d+.176
  f.box(x,y+h/2,-d+.054,b-.019,h,.081,0x302e2a)
  f.box(x,y+.668,z,b,1.384,.288,'stone')
  f.box(x,y+1.362,z+.04,b,.082,.349,'light')
  f.bar(x+.415,y+.854,z+.168,.476,.668,.048,0xccc5b0)
  text(f,x+.415,y+.993,z+.194,.316,.108,'APS','#544733',null,'bold 1em Georgia')
  const base=y+1.405,top=base+.51
  for(let j=0;j<6;j++){
    const u=x+(j-2.5)*.354
    f.bar(u,base+.28,z,.027,.574,.037,white)
    for(const s of S)wire(f,[[u,base,z],[u+s*.148,base+.12,z],[u+s*.15,base+.317,z],
      [u+s*.073,base+.404,z],[u+s*.04,base+.304,z],[u+s*.09,base+.287,z]],.015,white,10)
  }
  // Clip both directions of the lozenge lattice against the actual arch.
  for(const sign of S)for(let j=-8;j<=8;j++){
    const lo=j*.352
    const inside=t=>Math.abs(lo+sign*t*.707)<b/2-.023&&((lo+sign*t*.707)/(b/2))**2+(Math.max(0,top+t-v)/r)**2<1
    let start=-1,stop=-1
    for(let k=0;k<113;k++){
      const t=k*.014
      if(inside(t)){if(start<0)start=t;stop=t}
    }
    if(stop-start>.024){
      const mid=(start+stop)/2
      f.bar(x+lo+sign*mid*.707,top+mid,z,.032,(stop-start)*1.225,.035,white,-sign*.615)
    }
  }
}

function ornate(f,x,y,b,d,bow=false){
  const n=bow?5:8
  const at=t=>[x+(t-.5)*b,d+(bow?.247*Math.sin(pi*t):0)]
  f.box(x,y-.105,d*.45,b+.149,.218,d+.119,'light')
  if(bow)f.solid(x,y-.1,d-.021,new T.CylinderGeometry(1,1,.211,24).scale(b*.545,1,.292),'light')
  for(const q of [.058,.908,1.013])wire(f,Array.from({length:9},(_,j)=>{
    const [u,z]=at(j/8);return [u,y+q,z]}),.024,metal,12)
  for(let j=0;j<=n;j++){
    const [u,z]=at(j/n)
    f.bar(u,y+.517,z,.028,1.018,.029,metal)
    if(j===n)continue
    for(const s of S){
      const p=(a,t)=>{const [q,m]=at((j+a)/n);return [q,y+.487+s*t,m]}
      wire(f,[p(0,.012),p(.65,.018),p(.91,.195),p(.606,.373),p(.211,.339),p(.182,.182),
        p(.396,.134),p(.503,.242),p(.356,.269)],.017,metal,12)
    }
  }
  for(const s of S){
    f.bar(x+s*b/2,y+1.013,d/2,.036,.042,d,metal)
    for(let j=.126;j<d-.03;j+=.132)f.bar(x+s*b/2,y+.534,j,.021,.942,.022,metal)
  }
}

function caseAt(f,y,c){
  const x=49.905,b=3.384,d=1.016
  f.box(x,y-.105,.449,b+.112,.211,1.191,'light')
  for(const a of [-1.334,0,1.334])consoleBracket(f,x+a,y-.202,.939,.275,.548,true)
  f.bar(x,y+.428,d/2,b,.858,d,c)
  trim(f,x,y+.42,d+.014,b-.226,.603,.059,deep)
  trim(f,x,y+.42,d+.037,b-.313,.506,.038,edge)
  f.bar(x,y+1.743,.082,b,1.798,.151,0x343c3a)
  for(let j=0;j<3;j++){
    const u=x+(j-1)*b/3
    surface(f,panes[j],u,y+.875,d-.071,b/3-.023,1.667)
    trim(f,u,y+1.462,d-.018,b/3-.08,1.137,.048,c)
  }
  glass(f.w,f,x,y+.875,d-.052,b-.058,1.704)
  for(let j=0;j<4;j++)f.bar(x+(j-1.5)*b/3,y+1.715,d,.071,1.743,.097,c)
  for(const s of S){
    const u=x+s*b/2
    f.bar(u,y+1.732,d/2,.038,1.766,d,0x414d4b)
    for(const a of [.114,.893])f.bar(u+s*.04,y+1.273,a,.08,2.511,.086,c)
    for(const a of [.109,.729,.878,2.051,2.52])f.bar(u+s*.043,y+a,.488,.069,.061,.829,edge)
  }
  for(const [a,h,l,m] of [[0,.093,.088,deep],[.854,.09,.096,edge],[2.064,.063,.026,c],
    [2.561,.118,.154,c],[2.652,.072,.235,deep]])
    f.bar(x,y+a,d*.492,b+l,h,d+l,m)
}

function upper(f){
  for(const [i,y] of [.737,3.992,7.245].entries()){
    f.box(49.905,y-.229,.077,12.78,.149,.207,'stone')
    f.box(49.905,y-.155,.104,12.79,.071,.253,'light')
    for(const s of i<2?S:[-1,0,1]){
      const u=49.905+s*3.705,b=1.472,h=2.344
      f.bar(u,y+1.227,.05,b,2.464,.097,0x2a3030)
      const open=i===2&&!s,part=i===1
      for(const a of S)f.box(u+a*(b/2+.071),y+1.212,.095,.17,h+.155,.185,'light')
      if(i<2){
        arc(f,u,y+h-.105,.076,b,.184,.16,.16,'light')
        arc(f,u,y+h-.112,.127,b-.022,.186,.035,.052,green)
      }else{
        f.box(u,y+h+.13,.128,b+.534,.131,.342,'light')
        for(const a of S)consoleBracket(f,u+a*.699,y+h+.072,.257,.133,.206)
      }
      if(part||open){
        surface(f,panes[s+1],u,y+.074,.102,b,h-.063)
        glass(f.w,f,u,y+.064,.121,b,h-.065)
        trim(f,u,y+1.202,.145,b-.066,h-.094,.056,green)
        f.bar(u,y+1.214,.149,.046,h-.035,.066,deep)
        if(part)for(let j=0;j<(s<0?5:11);j++)f.bar(u,y+h-.041-j*.089,.187,b-.036,.07,.052,green,0,.35)
      }
      if(!part)shutters(f,u,y+.029,.156,b,h,open?edge:s<0?green:0x426154,open)
      if(i===0||!s){
        ornate(f,u,y,b+(s?.451:1.486),s?.476:.922,!!s)
        for(const a of (s?[0]:[-1.11,0,1.11]))consoleBracket(f,u+a,y-.17,s?.512:.874,.229,.447,true)
      }else f.box(u,y-.01,.146,b+.375,.155,.389,'light')
    }
  }
  caseAt(f,.732,green)
  caseAt(f,3.996,0x2e5e50)
}

export function apsFront(f){
  reveals(f)
  reception(f)
  grille(f)
  upper(f)
  // Cole's 2025 view shows paired projecting cloths above street level.
  // Leave a gap between the two banners for a legible oblique approach.
  const y=f.grade(49.92)
  for(const [x,m] of [[49.431,white],[50.35,ink]]){
    f.bar(x,y+3.946,.761,.042,.045,1.518,ink)
    f.bar(x,y+3.268,.864,.024,1.318,1.171,m)
    for(const s of S)if(m===ink){
      text(f,x+s*.016,y+3.022,.863,.865,.314,'FPM','#f0ede3',null,'bold 1em Georgia',s*pi/2)
      text(f,x+s*.016,y+2.826,.863,1.004,.083,'Fondazzjoni Patrimonju Malti','#f0ede3',null,'1em Georgia',s*pi/2)
    }else vp(f,x+.033*s,y+3.082,.876,.721,s)
  }
  for(const [h,b,a] of [[1.89,.837,.424],[1.404,.43,.304]]){
    f.bar(49.72,y+h,.123,b,a,.094,brass)
    for(const s of S)for(const q of S)f.ball(49.72+s*(b/2-.051),y+h+q*(a/2-.045),.172,.014,.014,.012,ink,5)
  }
  text(f,49.72,y+1.932,.173,.65,.14,'APS HOUSE','#42392f',null,'1em Georgia')
  text(f,49.72,y+1.805,.173,.471,.084,'ST PAUL STREET','#42392f')
  text(f,49.72,y+1.404,.173,.28,.149,'275','#342e29',null,'bold 1em Georgia')
}
