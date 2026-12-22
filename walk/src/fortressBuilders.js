import * as T from 'three'
import {annaFrame,annaDoor,annaPipe,annaGrate,annaWire} from './annaStreet.js'
import {sash,metal,gallery,ledge} from './ursulaCentral.js'
import {arc,crown} from './merchantsStone.js'
import {surface,glass} from './storefront.js'

// The four high windows belong on St Mark. The glass slit and the raised
// letters turn up the stair, beside the worn, rounded corner of the store.
const museum=372943057,round=400118166,flats=400118170
const stone='stone',pale='light',old='dark',cream=0xe3dccb,ink=0x252825,green=0x26443c
const bronze=0x6f6658,white=0xede9de,grey=0x767974,red=0x7c4938,S=[-1,1],pi=Math.PI
const roof=-12.31,lower=-16.82
const plan=(tops,draw,doors=[])=>({tops,draw,cuts:doors.map(([centre,width,depth,height,c,r])=>({centre,width,depth,height,c,r}))})
const rows={
  [museum]:{
    0:plan(roof,stores),
    1:plan(roof,stair,[[13.86,1.617,1.114,8.429],[22.477,1.299,.704,2.506]]),
    2:plan([roof,roof,roof,roof,lower],mark,[[10.164,1.888,.786,2.29],[15.39,2.076,1.107,2.477]]),
    3:plan([lower,lower,-16.21,-15.982],stores),
    4:plan([-15.982,-14.852,roof],stores),
    5:plan(roof,stores)
  },
  [round]:{
    1:plan(-5.48,melita,[[1.974,1.521,.604,3.221,green,.347],[6.265,1.981,.651,3.044,grey],
      [11.428,1.276,.694,3.345,ink],[18.713,1.214,.579,2.953,0x433329]]),
    8:plan(-5.48,andrew,[[2.118,1.187,.524,2.898,green],[6.659,2.261,.613,2.677,0x617669],
      [10.753,1.238,.577,3.033,ink,.462],[14.316,1.193,.545,2.941,red,.278],
      [19.127,1.257,.608,2.893,0x504338,.41],[23.359,2.405,.661,2.733,green]])
  },
  [flats]:{
    0:plan(1.036,stepsRow,[[2.135,1.27,.669,2.98,green,.46],[5.739,1.657,.601,3.125,bronze],
      [10.31,1.416,.729,3.373,ink,.649],[17.807,1.521,.658,3.039,green]]),
    1:plan(1.036,stepsRow,[[1.961,1.521,.589,3.227,ink,.493],[5.689,1.44,.557,3.171,green],
      [9.351,1.215,.584,3.239,green,.453]]),
    3:plan(1.036,andrew,[[2.397,2.189,.595,2.918,green],[5.893,1.239,.657,3.108,0x5d3b2d,.508],
      [8.593,1.33,.579,2.902,cream,.505],[11.854,1.584,.71,3.003,green]])
  }
}
export function fortressBuildersCuts(id,e){return rows[id]?.[e]?.cuts}
export function fortressBuildersRoofs(id,e,bays){
  const p=rows[id]?.[e]
  if(p)bays.forEach((b,i)=>{b.roof=Array.isArray(p.tops)?p.tops[i]:p.tops})
}
export function fortressBuilders(w,face,id,e,bays,piece){
  const p=rows[id]?.[e]
  if(!p)return false
  const f=annaFrame(w,face)
  if(id!==museum){
    crown(f,0,f.L,p.tops,.344)
    for(const cut of p.cuts)annaDoor(f,cut,cut.c,cut.r)
  }
  p.draw(f,p.cuts,e,bays)
  f.finish()
  return true
}
const main=q=>['sm-centre',960,726,q],evening=q=>['fb-front',960,717,q]
const corner=q=>['fb-entry',960,717,q],tablet=q=>['fb-tablet',960,717,q]
const upper=main([495,111,562,111,566,210,490,210])
const french=main([865,493,891,493,896,530,874,530])
const plaque=main([383,358,563,358,583,471,365,472])
const coarse=corner([458,231,548,258,548,444,458,439])
const rough=main([52,270,183,274,162,380,22,376])
const patina=main([311,148,466,148,471,333,302,333])
const restored=main([320,35,454,35,450,106,312,106])
const etched=tablet([382,414,756,412,757,446,382,448])
const badge=tablet([51,535,256,536,248,671,34,675])
const oakLight=evening([435,545,484,545,484,613,435,613])
const doorLight=tablet([391,175,699,174,697,402,380,402])
const sideLight=corner([144,193,181,202,171,318,134,316])
function patch(f,img,a,b,y,h,d=.041){surface(f,img,(a+b)/2,y,d,b-a,h)}
function vent(f,x,y,b=.467,h=.323){
  f.bar(x,y,.074,b+.05,h+.052,.07,cream)
  f.bar(x,y,.118,b,h,.024,0x202325)
  for(let i=1;i<6;i++)f.bar(x,y+h*(i/6-.5),.149,b,.016,.058,0xa8a8a5,0,-.39)
}
function light(f,x,y,b,h,r,img,n,m,depth=.16){
  const H=h-r
  f.box(x,y+H/2,.072,b+.122,H,.083,0x4e483d)
  surface(f,img,x,y,.12,b,h,null,r)
  glass(f.w,f,x,y+.035,.133,b-.051,H-.04)
  for(let i=0;i<=n;i++){
    const k=i/n,u=x+(k-.5)*b,dy=i===0||i===n?0:2*r*Math.sqrt(k*(1-k))
    f.bar(u,y+(H+dy)/2,.151,b<1.3?.034:i===n/2?.069:.033,H+dy,.055,white)
  }
  for(let j=1;j<m;j++)f.bar(x,y+j*h/m,.153,b,.028,.05,white)
  arc(f,x,y+H,.161,b,r,.045,.085,cream,14)
  arc(f,x,y+H,depth-.054,b+.067,r+.033,.1,.182,pale,14)
  for(const s of S)f.box(x+s*(b/2+.079),y+H/2,depth-.058,.127,H,.174,pale)
  f.box(x,y-.063,depth-.036,b+.291,.127,.27,pale)
}
// A true segmental head across the thickness of the reveal. Unlike the
// fanlights on Melita the planked door follows the arch continuously.
function portal(f,cut,kind){
  const {centre:x,width:b,height:h,depth:d}=cut,y=f.grade(x),z=-d+.083
  const r=kind===0?.328:.398,H=h-r,cap=y+H
  const shape=new T.Shape()
  shape.moveTo(-b/2,h+.012)
  for(let i=0;i<=30;i++){
    const t=i/15-1
    shape.lineTo(t*b/2,H+r*(1-t*t))
  }
  shape.lineTo(b/2,h+.012);shape.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(shape,{depth:d+.051,bevelEnabled:false}),pale)
  f.box(x,y+.042,-d/2,b,.085,d+.182,'paving')
  f.box(x,y-.062,.064,b+.087,.136,.162,old)
  const finish=kind===2?0x26312e:0xe4dfd0
  f.box(x,y+h*.5,z-.044,b,h,.079,finish)
  for(let i=1;i<12;i++){
    const k=i/12-.5,m=H+r*(1-4*k*k)
    f.bar(x+k*b,y+m/2,z,i===6?.018:.007,m,.014,kind===2?0x162323:0x8b8377)
  }
  if(kind===2){
    glass(f.w,f,x,y+.092,z+.033,b-.114,H-.117)
    for(const s of S){
      f.bar(x+s*b*.457,y+H*.5,z+.289,.068,H,.629,cream)
      f.bar(x+s*.152,y+1.1,z+.102,.032,.571,.036,0xb9b9b2)
      f.bar(x+s*.152,y+1.1,z+.063,.021,.049,.094,0xb9b9b2)
    }
    f.bar(x,y+H*.5,z+.02,.047,H,.043,bronze)
    f.bar(x,y+.141,z+.029,b,.116,.041,bronze)
  }else{
    for(const s of S){
      f.ball(x+s*.104,y+1.055,z+.054,.043,.043,.053,bronze)
      if(kind===1){
        for(const i of S)for(const j of S){
          const u=x+s*.585+i*.086,a=y+1.572+j*.094
          f.bar(u,a,z+.02,.146,.158,.026,0x34291c)
          f.bar(u,a,z+.033,.102,.132,.011,0x523c25)
        }
        for(const k of [.501,1.242])f.bar(x+s*.265,y+k,z+.03,.432,.032,.036,bronze)
      }
    }
  }
}
function parapet(f,a,b,top,depth=.195){
  f.box((a+b)/2,top-.083,.022,b-a,.164,depth,old)
  f.box((a+b)/2,top-.041,.031,b-a,.077,depth+.027,pale)
}
function mark(f,cuts){
  const end=f.L*.8
  parapet(f,0,end,roof)
  parapet(f,end,f.L,lower)
  // An irregular seam between the rebuilt ashlar and the surviving
  // warehouse. No photo spanning an aperture, parked vehicle or tree.
  for(const [a,b,y]of [[.4,4.13,-17.953],[4.13,7.977,-17.672],[7.977,11.879,-17.461],[11.879,15.774,-17.299],[15.774,end,-17.08]])
    patch(f,restored,a,b,y,roof-y-.139)
  for(const [a,b,y,h]of [[.386,3.533,-24.495,6.539],[3.533,5.582,-23.536,5.824],[5.582,8.248,-19.503,1.814],
    [8.25,10.269,-24.451,4.575],[10.27,12.918,-25.541,3.684],[12.918,14.235,-23.189,3.735]])
    patch(f,a<3?coarse:a<5?rough:patina,a,b,y,h,.044)
  for(const [a,b,y]of [[.43,2.317,-26.374],[2.317,3.03,-25.701],[3.03,4.481,-24.967],[4.481,5.482,-24.155],
    [5.482,7.158,-26.464],[7.158,8.648,-25.652],[8.648,9.21,-25.337],[11.135,13.001,-25.169],[13.001,14.31,-25.482],[16.45,end,-24.714]]){
    const lo=f.grade((a+b)*.5)-.199
    f.box((a+b)*.5,(y+lo)*.5,.021,b-a-.007,y-lo,.06,pale)
  }
  for(let j=0;j<3;j++){
    const [a,b,c]=[[-28.402,-23.472,pale],[-23.472,-17.953,old],[-17.953,roof,pale]][j]
    f.column(.294,(a+b)/2,-.293,.512,.512,b-a,c,22)
  }
  for(const x of [3.304,7.357,11.403,15.445])light(f,x,-17.164,1.102,2.534,.136,upper,2,5,.217)
  for(const x of [7.353,15.429])light(f,x,-22.904,1.941,2.847,.427,french,4,4,.25)
  light(f,6.273,-26.049,1.341,1.776,.289,oakLight,2,3,.218)
  light(f,15.396,-25.132,1.782,1.612,.328,doorLight,2,3,.22)
  for(const [x,y,b,h]of [[3.962,-24.412,.365,.44],[4.235,-20.547],[5.846,-19.311],[9.014,-19.311],
    [10.014,-20.549],[13.086,-20.549],[15.445,-19.311,.543,.184],[17.442,-19.311,.36,.352],
    [11.694,-24.046,.311,.311],[13.644,-24.046,.327,.307]])vent(f,x,y,b,h)
  // Both escutcheons are part of a single relief in a slightly raked frame.
  f.box(11.409,-19.923,.124,2.278,1.659,.173,pale)
  surface(f,plaque,11.409,-20.699,.22,2.196,1.552,(u,v)=>{
    const t=((u-.5)*2)%1
    return .123*Math.max(0,1-((Math.abs(t)-.33)/.308)**2-((v-.47)/.379)**2)
  })
  for(const s of S)f.box(11.409,-19.923+s*.788,.158,2.296,.053,.182,stone)
  portal(f,cuts[0],1);portal(f,cuts[1],2)
  f.box(13.27,-26.481,.092,1.037,.709,.139,pale)
  surface(f,badge,13.27,-26.814,.165,1.015,.665)
  f.box(15.399,-25.318,.157,2.049,.188,.15,pale)
  surface(f,etched,15.399,-25.411,.237,2.039,.185)
  f.ball(16.643,-24.647,.153,.056,.064,.069,0x902b22)
  f.bar(16.803,-24.635,.171,.116,.116,.244,ink,0,.427)
  // The raised access alongside the rock wall and caged upper landing.
  const y=-23.218
  light(f,17.236,y+.022,.907,2.117,.441,sideLight,2,2,.178)
  f.box(17.254,y-2.707,.215,1.441,5.403,.445,stone)
  f.box(17.264,y-.079,.244,1.53,.172,.578,pale)
  rail(f,16.532,17.987,y,.497,.918)
  patch(f,coarse,18.019,f.L,-23.41,6.409)
  patch(f,rough,18.019,19.857,-27.93,4.514)
  patch(f,patina,19.859,f.L,-27.93,4.514)
  const u=19.28,a=-20.871
  f.box(u,a+1.172,.074,1.409,2.342,.092,old)
  f.box(u,a+.901,.148,1.248,1.839,.075,ink)
  f.solid(u,a+1.801,.189,new T.CircleGeometry(.627,18,0,pi),ink)
  arc(f,u,a+1.801,.161,1.248,.624,.154,.185,stone)
  f.box(u,a-.068,.471,1.43,.154,1.047,white)
  rail(f,u-.702,u+.702,a,.972,.997)
  for(const s of S)for(let i=0;i<=6;i++)f.bar(u+s*.691,a+.49,.149+i*.139,.023,1,.024,white)
  for(const s of S)f.bar(u+s*.691,a+.977,.546,.046,.053,.888,white)
}
function rail(f,a,b,y,d,h){
  const n=Math.ceil((b-a)/.128)
  for(let i=0;i<=n;i++)f.bar(a+(b-a)*i/n,y+h/2,d,.022,h,.022,white)
  for(const dy of [.056,h])f.bar((a+b)/2,y+dy,d,b-a+.039,.043,.048,white)
}
// Polylines in the tall, narrow alphabet of the building itself. The
// bastioned outline stops short of the beginning of the last two words.
const glyphs={
 T:[[0,1,1,1],[.5,1,.5,0]],H:[[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],
 E:[[1,1,0,1,0,0,1,0],[0,.5,1,.5]],F:[[1,1,0,1,0,0],[0,.5,.89,.5]],
 O:[[0,.04,0,.96,.08,1,.92,1,1,.96,1,.04,.92,0,.08,0,0,.04]],
 R:[[0,0,0,1,.94,1,1,.96,1,.56,.94,.51,.03,.51,1,0]],
 S:[[1,.79,1,.96,.9,1,.09,1,0,.96,0,.741,1,.258,1,.045,.92,0,.096,0,0,.042,0,.221]],
 B:[[0,0,0,1,.892,1,1,.945,1,.571,.87,.5,0,.5],[.87,.5,1,.437,1,.061,.91,0,0,0]],
 U:[[0,1,0,.035,.079,0,.94,0,1,.035,1,1]],I:[[.5,0,.5,1]],L:[[0,1,0,0,1,0]],
 D:[[0,0,0,1,.72,1,1,.892,1,.113,.73,0,0,0]]
}
function lettering(f){
  function stroke(x,y,xx,yy){
    const l=Math.hypot(xx-x,yy-y),a=Math.atan2(yy-y,xx-x)
    f.bar((x+xx)/2+.017,(y+yy)/2-.023,.111,l+.067,.091,.063,0x806f56,a)
    f.bar((x+xx)/2,(y+yy)/2,.175,l+.042,.072,.196,0xb19974,a)
    f.bar((x+xx)/2,(y+yy)/2,.277,l+.043,.068,.028,0xe2d5b7,a)
  }
  function draw(x,y,b,h,p){
    for(let i=2;i<p.length;i+=2)stroke(x+p[i-2]*b,y+p[i-1]*h,x+p[i]*b,y+p[i+1]*h)
  }
  for(const [j,word]of ['THE','FORTRESS','BUILDERS'].entries()){
    for(const [k,ch]of [...word].entries()){
      const x=5.126+k*.843,y=-15.139-j*1.263
      for(const path of glyphs[ch])draw(x,y,.281,.724,path)
    }
  }
  draw(8.17,-18.654,4.329,4.289,[.042,.863,0,.992,.327,.908,.327,.816,.698,.816,.698,.908,1,.992,.935,.647,.851,.647,.851,.357,.935,.357,1,.007,.698,.093,.698,.184,.327,.184,.327,.093,0,.007,.042,.153])
}
function stair(f,cuts){
  const [slit,service]=cuts,{centre:x,height:h,depth:d,width:b}=slit
  const y=f.grade(x),z=-d+.083
  parapet(f,0,f.L,roof)
  // Pale modern insert with the full-height glazing on its right.
  for(const [a,c]of [[0,3.858],[3.977,13.031],[14.678,15.56],[15.56,20.51],[20.51,f.L-.31]]){
    const top=a===3.977||a===14.678?-13.667:roof-.14,base=Math.max(-19.72,f.grade(c)-.21)
    f.box((a+c)/2,(top+base)*.5,.022,c-a,top-base,.116,pale)
    if(a>15)patch(f,restored,a,c,-18.059,roof+17.87,.085)
  }
  f.box(3.914,-15.192,.076,.12,5.229,.128,old)
  f.box(9.803,-13.11,.079,11.683,1.049,.191,stone)
  f.box(x,(y+h-13.675)*.5,.024,b+.102,-13.675-y-h,.11,pale)
  for(const [a,c]of [[4.034,13.031],[14.678,15.569]]){
    const base=Math.min(f.grade(a),f.grade(c))-.39
    f.box((a+c)/2,(-19.719+base)*.5,.022,c-a,-19.719-base,.115,pale)
  }
  lettering(f)
  // Real glass over the lit landing, with the flight visible beyond it.
  f.box(x,y+h/2,z-.053,b,h,.095,0x202725)
  f.box(x,y+.056,-d/2,b,.122,d+.07,'paving')
  surface(f,sideLight,x,y+2.097,z+.012,b,h-2.116)
  for(let j=0;j<9;j++){
    const u=x+b*(j-4)/9,a=y+2.524+.138*j
    f.bar(u,a,z+.139,b/9+.003,.124,.212,0x778082)
    f.bar(u,a+.431,z+.204,.017,.788,.024,grey)
  }
  f.bar(x,y+3.864,z+.195,1.978,.033,.04,white,.651)
  for(const s of S){
    f.bar(x+s*b*.479,y+h*.5,-.185,.073,h,.083,cream)
    f.bar(x+s*b*.335,y+.962,-.434,.045,1.858,.059,grey)
  }
  for(const a of [.103,2.147,h-.063])f.bar(x,y+a,-.185,b,.061,.083,cream)
  f.bar(x,y+1.11,-.175,.051,2.106,.076,cream)
  glass(f.w,f,x,y+.107,-.172,b-.063,h-.164)
  patch(f,patina,15.627,20.82,-22.77,4.605)
  patch(f,rough,20.826,f.L-.262,-22.45,4.273)
  // A single square-revealed return window and low white door survive
  // at the warehouse corner below the lettering.
  sash(f,19.256,-17.574,1.247,2.291,cream)
  for(const s of S)f.box(19.256+s*.764,-16.424,.199,.181,2.523,.423,pale)
  f.box(19.256,-15.196,.199,1.713,.198,.423,pale)
  portal(f,service,0)
  const top=-22.988
  for(const [a,c]of [[16.15,21.805],[23.151,f.L-.137]]){
    const lo=Math.min(f.grade(a),f.grade(c))-.391
    f.box((a+c)/2,(lo+top)*.5,.015,c-a,top-lo,.114,pale)
  }
  f.box(22.47,-23.645,.011,1.373,1.316,.075,pale)
  f.box(20.567,top,.091,8.721,.153,.275,stone)
  rail(f,16.322,20.191,top+.067,.159,1.138)
  for(let k=0;k<7;k++)f.bar(16.399+k*.598,top+.637,.162,.045,1.254,.05,grey)
  vent(f,21.163,-24.607,.33,.245)
  f.box(21.469,-25.235,.108,.257,.398,.127,white)
  for(let j=0;j<6;j++)f.bar(21.404,-25.107-j*.049,.177,.061,.013,.014,bronze)
  annaPipe(f,15.827,f.grade(15.827),4.417,grey)
}
function stores(f,cuts,e,bays){
  for(const {centre:x,width:b,roof:h}of bays){
    parapet(f,x-b/2,x+b/2,h,.284)
    const bottom=Math.min(f.grade(x-b/2),f.grade(x+b/2))-.716
    if(h>bottom+.502){
      f.box(x,(bottom+h)/2,.009,b-.01,h-bottom-.107,.078,e===3||e===4?old:stone)
      if(e===3||e===4)patch(f,x>9?patina:x>5?rough:coarse,x-b/2,x+b/2,bottom,h-bottom-.146,.054)
      f.box(x,h-.276,.082,b,.127,.195,stone)
    }
  }
  if(e===5){
    // High face of the retaining wall. No fictitious entrances into the
    // roof terrace from the public pavement.
    for(const x of [2.804,8.556,14.283])vent(f,x,-13.968,.656,.257)
    const x=8.458,y=roof
    f.box(x,y+.074,-1.956,10.128,.156,3.846,'paving')
    rail(f,3.484,13.443,y+.151,-.268,.973)
    for(const p of [3.497,13.425])for(let i=0;i<20;i++)f.bar(p,y+.595,-.27-i*.128,.026,.902,.027,white)
    for(const p of [3.497,13.425])f.bar(p,y+1.089,-1.498,.042,.048,2.481,white)
  }else if(e===0){
    f.box(2.784,-15.819,.101,.721,.856,.185,0x9a998d)
    for(let k=0;k<4;k++)f.bar(2.784,-15.54-.063*k,.193,.501,.026,.019,grey)
  }
}

function windowCap(f,x,y,b){
  for(const s of S){
    const p=x+s*(b*.5+.071)
    f.box(p,y-.194,.168,.188,.384,.239,stone)
    f.box(p,y-.382,.191,.201,.079,.239,pale)
    f.box(p,y-.131,.264,.146,.247,.142,pale,0,.371)
    f.ball(p,y-.112,.37,.092,.089,.061,pale,6)
  }
  for(const [a,w,h,d,k]of [[.046,.443,.124,.246,pale],[.155,.537,.102,.29,stone],[.244,.669,.091,.332,pale]])
    f.box(x,y+a,.523*d,b+w,h,d,k)
}
function shutters(f,x,y,b,h){
  sash(f,x,y,b,h,cream,'l')
  for(const s of S)for(let j=0;j<3;j++){
    const p=x+s*b*.247,a=y+h*(j+.5)/3,r=b*.448
    f.bar(p,a,.207,r,h/3-.057,.037,0x493f33)
    for(let i=0;i<9;i++)f.bar(p,a+(i-4)*h/30,.236,r,.038,.054,white,0,-.433)
    f.bar(p,y+h*j/3,.229,r+.05,.069,.062,cream)
  }
  f.bar(x,y+h/2,.247,.064,h,.047,cream)
}
function scrollBalcony(f,x,y,b){
  const d=.803
  f.box(x,y-.075,d/2,b+.096,.151,d+.061,pale)
  for(let i=0;i<4;i++){
    const p=x+(i/3-.5)*(b-.214)
    f.bar(p,y-.185,d/2,.124,.101,d,ink)
    f.bar(p,y-.319,d*.417,.067,.071,d*.849,ink,0,-.439)
    f.bar(p,y-.413,.097,.121,.471,.13,ink)
  }
  for(const s of S){
    f.bar(x+s*b*.5,y+.946,d/2,.047,.054,d,green)
    for(let i=0;i<6;i++)f.bar(x+s*b*.5,y+.475,(i+1)*d/7,.022,.926,.023,green)
  }
  for(const a of [.051,.936])f.bar(x,y+a,d,b+.032,.047,.047,green)
  // Seven lyre motifs separated by returned double bars, as in VAL 404.
  for(let i=0;i<7;i++){
    const p=x+(i-3)*b/7
    for(const s of S){
      f.bar(p+s*b/14,y+.496,d,.017,.87,.021,green)
      for(const t of S){
        const path=[[0,0],[.055,.112],[.104,.221],[.115,.344],[.035,.39],[.005,.292],[.053,.272],[.065,.316]]
        annaWire(f,path.map(([a,h])=>[p+a*s,y+.488+h*t,d]),.012,green,10)
      }
    }
    f.ball(p,y+.488,d,.046,.082,.031,green,5)
    f.solid(p,y+.49,d,new T.TorusGeometry(.143,.012,4,16).scale(1,2.94,1),green)
  }
}
function tablet102(f,x,y){
  const c=document.createElement('canvas');c.width=c.height=128
  const g=c.getContext('2d')
  g.fillStyle='#373530';g.fillRect(0,0,128,128)
  g.fillStyle='#eeebdd';g.beginPath();g.arc(64,64,52,0,2*pi);g.fill()
  g.fillStyle='#1e2425';g.textAlign='center';g.textBaseline='middle';g.font='bold 51px Georgia'
  g.fillText('102',64,67,99)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  const mat=new T.MeshStandardMaterial({map});mat.name='Triq Melita · 102'
  f.solid(x,y,.231,new T.CircleGeometry(.102,18),mat)
}
function melita(f,cuts){
  const y=-10.461
  f.box(f.L/2,y-.204,.077,f.L,.245,.189,pale)
  f.box(f.L/2,y-.058,.097,f.L,.088,.225,stone)
  for(const [x,b,col]of [[1.987,1.353,green],[5.311,1.217,cream],[8.203,1.292,cream],
    [11.428,1.217,white],[15.731,1.279,cream],[18.732,1.244,cream],[21.604,1.241,null]]){
    const h=2.992
    if(!col){
      f.box(x,y+h/2,.063,b+.215,h+.147,.114,pale)
      f.box(x,y+h/2,.114,b,h,.073,old)
      f.box(x,y+h/2,.151,b-.071,h-.082,.03,stone)
    }else if(col===cream)shutters(f,x,y,b,h)
    else sash(f,x,y,b,h,col)
    windowCap(f,x,y+h+.141,b)
  }
  for(const x of [15.717,21.616]){
    const a=f.grade(x)
    sash(f,x,a+.607,1.362,2.209,bronze)
    f.bar(x,a+2.222,.231,1.34,.102,.059,bronze)
    f.box(x,a+.535,.172,1.647,.212,.367,pale)
  }
  const o=cuts[2],x=o.centre,g=f.grade(x),cap=g+o.height
  for(const s of S)for(const [l,b,d]of [[.882,.126,.109],[.796,.058,.15],[.738,.056,.176]]){
    f.box(x+s*l,g+o.height/2,d,b,o.height,.088,pale)
    f.box(x+s*(l+.042),cap-.104,d,.162,.467,.113,pale)
  }
  f.box(x,cap+.085,.122,1.943,.326,.186,pale)
  tablet102(f,x,cap+.064)
  ledge(f,x,cap+.426,2.133,.343)
  for(let k=0;k<5;k++){
    const p=x+(k-2)*.203
    f.solid(p,cap-.249,-o.depth+.165,new T.TorusGeometry(.082,.011,4,11).scale(1,1.582,1),0x5e6056)
  }
  scrollBalcony(f,x+.093,y,4.764)
  metal(f,1.985,y,2.11,green,.559)
  for(const p of [3.874,14.362,22.899])annaPipe(f,p,f.grade(p),-5.921-f.grade(p),p>20?bronze:grey)
  annaWire(f,[[.06,y-.514,.095],[4.292,y-.643,.127],[8.714,y-.88,.188],[10.128,y-.598,.122]],.014,ink)
  annaGrate(f,8.718,f.grade(8.718)+1.335,.721,1.007,1)
  for(const s of S){
    f.bar(14.846+s*.291,y-.578,.241,.038,.32,.039,red)
    f.bar(14.846+s*.291,y-.729,.387,.041,.044,.356,red)
  }
}
function juliet(f,x,y,b){
  const d=.603
  f.box(x,y-.091,d*.5,b+.133,.192,d+.089,pale)
  for(const s of S){
    const p=x+s*b*.349
    f.box(p,y-.254,.207,.196,.231,.436,stone)
    f.box(p,y-.349,.147,.183,.292,.264,pale,0,.392)
    f.bar(x+s*b/2,y+.466,d*.5,.027,.944,.026,green)
    for(let k=0;k<6;k++)f.bar(x+s*b/2,y+.081+.166*k,d/2,.031,.029,d,green)
  }
  for(let k=0;k<6;k++)f.bar(x,y+.081+.166*k,d,b+.041,.031,.032,green)
  for(const j of [-1,0,1])f.bar(x+j*b*.487,y+.479,d,.033,.95,.035,green)
}
function stepsRow(f,cuts,e){
  const xs=e===1?[1.949,5.689,9.378]:[2.069,5.878,10.273,14.429,17.873]
  for(const [i,x]of xs.entries()){
    const g=f.grade(x)
    for(const [j,y]of [-12.54,-8.79,-5.045,-1.432].entries()){
      if(y<g+3.58)continue
      const passage=e===0&&i===2
      const h=passage?1.623:j===3?1.677:2.387,b=passage?.987:1.169
      const a=y+(passage?.545:0)
      if((e===0&&i===1&&j===2)||(e===1&&i===2&&j===1))
        sash(f,x,a,b,h,white,'o')
      else if(passage||j===3)sash(f,x,a,b,h,passage?cream:green)
      else shutters(f,x,a,b,h)
      if(!passage&&j<3){
        juliet(f,x,y-.069,2.075)
        if((i+j)%3!==1)f.bar(x,y+1.164,.293,1.123,2.258,.059,green)
        if((i+j)%3!==1)for(let k=1;k<19;k++)f.bar(x,y+.061+k*.118,.329,1.027,.056,.043,0x365549,0,-.375)
      }
    }
    if(e===0&&i===3)annaGrate(f,x,g+1.116,1.173,1.592,1)
  }
  for(const x of e===1?[.377,7.57]:[.291,7.989,16.131,20.006])annaPipe(f,x,f.grade(x),.513-f.grade(x),bronze)
  f.box(f.L/2,-1.978,.069,f.L,.157,.193,stone)
  for(const o of cuts)ledge(f,o.centre,f.grade(o.centre)+o.height+.268,o.width+.527,.249)
}
function andrew(f,cuts,e){
  const short=e===3
  if(short){
    for(const [x,b,c]of [[2.291,2.704,0x987252],[5.824,2.013,cream]]){
      for(const [j,y]of [-8.145,-4.919,-1.756].entries()){
        const color=j?(x<3?0xbab6a7:0xc8c0ab):c
        gallery(f,x,y,b,color,3,2.277,.731)
      }
    }
    for(const y of [-8.074,-4.84,-1.657]){
      sash(f,8.571,y,1.168,2.176,red)
      metal(f,8.571,y,1.99,0x744236,.618)
      shutters(f,11.871,y,1.257,2.128)
    }
    annaWire(f,[[.145,-8.771,.03],[1.106,-8.929,.118],[1.174,-9.259,.097],[4.359,-9.383,.08],
      [6.526,-9.254,.125],[7.344,-9.153,.119],[13.78,-9.239,.057]],.022,ink,19)
    for(const u of [1.064,7.258,12.967])annaPipe(f,u,f.grade(u),.534-f.grade(u),bronze)
    return
  }
  const y=-9.449
  for(const [i,o]of cuts.entries()){
    const x=o.centre
    if(i===1||i===4){
      gallery(f,x,y,2.891,i===1?0x315646:0xd3cbbc,4,2.717,.807)
    }else{
      if(i===2||i===5)shutters(f,x,y,1.341,2.382)
      else sash(f,x,y,1.362,2.453,cream)
      if(i===3||i===0)metal(f,x,y,2.366,green,.679)
      windowCap(f,x,y+2.579,1.38)
    }
  }
  for(const x of [4.302,12.388,21.294])annaPipe(f,x,f.grade(x),-6.117-f.grade(x),grey)
  for(const x of [8.817,16.636])annaGrate(f,x,f.grade(x)+1.011,.968,1.359)
}
