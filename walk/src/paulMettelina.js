// South-facing rooms of the Castellania block. Measurements increase
// towards St John. The return uses its own zero at the corner.
import * as T from 'three'
import {annaFrame,annaDoor,annaPipe,annaWire,annaRail} from './annaStreet.js'
import {trim,shopText} from './melitaShops.js'
import {arc,crown} from './merchantsStone.js'
import {surface,glass} from './storefront.js'
import {gallery,sash,metal,ledge} from './ursulaCentral.js'

export const paulMettelinaCuts=[
  [49.44,1.608,1.03,3.718],[53.154,2.741,.824,2.911],
  [56.697,1.251,.733,2.965],[59.215,1.595,1.052,3.446],[61.719,1.156,.942,3.156],
  [64.677,2.614,1.331,3.057],[67.492,1.332,.876,3.616],
  [69.727,2.43,2.566,3.197],[72.494,1.311,.923,3.41],[75.351,3.076,.95,3.227],
  [78.996,1.744,1.048,3.677],[82.42,2.037,4.414,3.081],[84.733,1.082,.795,2.969],
  [86.966,2.439,1.078,2.858],[89.621,1.267,.912,3.14]
]
export const johnCafeCuts=[[2.837,2.681,3.18,3.034],[7.42,2.461,3.6,3.679],
  [10.61,1.764,.699,3.192],[13.653,2.662,.836,2.755],[16.3,1.12,.918,3.034]]

const S=[-1,1],pi=Math.PI,stone='stone',pale='light',old='dark',iron=0x232321,black=0x202121
const brass=0xb1935a,walnut=0x523d30,forest=0x144036,blue=0x235985,cream=0xe9dfcc
const ivory=0xf1ede1,dust=0x958e80,silver=0xa5a59c,ink=0x191a1c,olive=0x53684b
const grey=q=>['pn-grey',463,620,q],press=q=>['pn-press',463,620,q]
const weathered=grey([130,429,192,441,192,463,130,450])
const blueBlind=grey([252,87,270,84,273,219,253,219])
const cutPanel=press([193,273,275,273,275,303,193,303])
const cane=press([198,188,224,188,224,243,198,243])
const door=(f,c,col,r=0)=>annaDoor(f,{centre:c[0],width:c[1],depth:c[2],height:c[3]},col,r)
function blade(f,u,y,b,h,name,sub,c=black,paper='#efece3'){
  f.bar(u,y+.476*h,b*.53,.052,.051,b+.18,iron)
  f.bar(u,y,b*.57,.078,h,b,c)
  for(const s of S){
    const type=(name,y,t)=>shopText(f,u+s*.044,y,b*.57,b*.92,t,name,paper,null,'bold 1em Arial',s*pi/2)
    type(name,y+(sub?.172:0)*h,(sub?.53:.57)*h)
    if(sub)type(sub,y-.232*h,.292*h)
  }
}
function shop(f,cut,c,glassColour=0x38352f){
  const [u,b,d,h]=cut,y=f.grade(u),z=.121-d
  f.box(u,y+.03,-d/2,b,.152,d+.086,'paving')
  f.box(u,y-.077,.039,b,.196,.149,old)
  f.box(u,y+h/2,z-.076,b,h,.118,glassColour)
  for(let i=-1;i<=1;i++){
    const x=u+i*b*.321
    trim(f,x,y+h/2,z,b*.317,h-.096,.076,c)
    for(let k=1;k<12;k++)f.bar(x+b*.026*(k-6),y+h*.543,z-.013,.023,h*.739,.013,0x635f54)
  }
  for(const v of [.162,.781,.96])f.bar(u,y+h*v,z+.022,b,.076,.102,c)
  glass(f.w,f,u,y+.213,z+.068,b-.073,h-.269)
  ledge(f,u,y+h+.218,b+.543,.259)
  for(const s of S)f.box(u+s*(b/2+.073),y+h*.5,.061,.149,h,.171,pale)
}
function windowHead(f,u,y,b){
  ledge(f,u,y+.231,b+.525,.344)
  for(const s of S)f.box(u+s*(b*.5+.082),y-.019,.121,.172,.318,.247,old)
  for(let i=-3;i<=3;i++)f.ball(u+i*b*.127,y+.042,.184,.085,.064,.056,0xb09871)
}
function archivolt(f,u,y,b,h){
  f.box(u,y+h*.5,.053,b,h,.101,old)
  arc(f,u,y+h,.184,b,.545,.151,.246,pale)
  f.solid(u,y+h,.114,new T.CircleGeometry(1,21,0,pi).scale(b/2,.544,1),old)
  sash(f,u,y+.012,b*.75,h-.119,walnut)
  for(const s of S)f.box(u+s*(b/2+.069),y+h/2,.061,.162,h,.164,pale)
}
// Directly sample each of the five panes, the weathered apron and the
// upper shutters. Keep the panes behind the mouldings and the glazing.
function greyHouse(f){
  const c=paulMettelinaCuts
  const y=door(f,c[0],0x363232,.829)
  for(const s of S){
    f.solid(49.44+s*.367,y+1.545,-.828,new T.TorusGeometry(.108,.022,5,15),brass)
    f.ball(49.44+s*.367,y+1.622,-.837,.067,.081,.059,brass)
  }
  shop(f,c[1],0x363638)
  for(const [x,b,v,t,n,col]of [[53.04,3.388,3.924,2.74,5,0x5b6972],[51.631,3.937,8.363,2.943,5,0x9a9fa1]]){
    gallery(f,x,v,b,col,n,t,.928)
    for(let k=0;k<n;k++){
      const l=100+24.9*k,r=l+19.6
      if(v<6)surface(f,grey([l,372+3.22*k,r,375+3.22*k,r,412+4.99*k,l,409+4.99*k]),
        x+(k-2)*b/5,v+.838,.946,b/5-.08,t-1.391)
    }
    for(const s of [-1,0,1]){
      const w=(s?.231:.447)*b,u=x+s*b*.346
      f.bar(u,v+.354,.99,w,.49,.042,col)
      surface(f,weathered,u,v+.161,1.016,w-.047,.415)
      trim(f,u,v+.36,1.036,w-.025,.426,.03,col)
    }
    f.bar(x,v+t+.098,.576,b+.226,.075,1.242,v>6?0x938f84:0x694b3c,0,.061)
    for(let i=0;i<25;i++)f.bar(x+(i-12)*b/24,v+t+.105,1.133,.046,.052,.12,col)
  }
  sash(f,49.414,4.106,1.144,2.121,0xa6a39a)
  for(const x of [48.913,54.345]){
    sash(f,x,8.442,1.043,2.67,0x7f8fa3,'l')
    for(const s of S)surface(f,blueBlind,x+s*.259,8.461,.224,.436,2.596)
  }
  const x=55.01,v=3.16
  annaWire(f,[[x,v+.393,.05],[x,v+.553,.539],[x,v+.508,.78],[x,v+.351,.81]],.029,iron)
  f.column(x,v,.81,.221,.155,.517,0xc3bd9f,4)
  for(const s of S)f.bar(x+s*.141,v,.81,.03,.546,.032,iron,-s*.149)
  f.column(x,v+.307,.81,.049,.331,.167,iron,4)
  f.column(x,v-.304,.81,.22,.047,.139,iron,4)
  crown(f,48,55.5,15.22,.291)
}

function bonnici(f){
  const c=paulMettelinaCuts,x=59.215
  for(const j of [2,3,4]){
    const [u,b,,h]=c[j],y=door(f,c[j],forest)
    for(const s of S)f.box(u+s*(b/2+.11),y+h/2,.134,.171,h,.292,pale)
    for(let i=0;i<5;i++)f.solid(u+(i-2)*b*.17,y+h-.278,.058,
      new T.TorusGeometry(.119,.014,4,16).scale(1,1.56,1),0xb2a38c)
    ledge(f,u,y+h+.24,b+.478,.381)
  }
  for(const [a,b]of [[55.5,56.025],[57.345,58.412],[60.03,61.119],[62.317,62.93]])
    for(let i=0;i<12;i++)f.box((a+b)/2,-1.359+i*.309,.062,b-a,.291,.132,pale)
  ledge(f,x,2.456,7.42,.285)
  for(const u of [56.727,61.66])for(const y of [3.178,7.906]){
    sash(f,u,y,1.151,2.173,forest)
    windowHead(f,u,y+2.331,1.152)
  }
  archivolt(f,x,2.961,2.414,2.826)
  annaRail(f,x,3.002,2.666,iron,.938,true)
  for(let i=-3;i<=3;i++)for(const s of S)
    f.solid(x+.341*i,3.522,.941,new T.TorusGeometry(.161,.014,5,18).scale(.67,1.41,1).rotateZ(s*.535),iron)
  for(const s of S){
    f.box(x+s*.948,2.732,.427,.288,.419,.806,pale)
    f.ball(x+s*.948,2.59,.68,.148,.17,.171,'stone')
  }
  f.box(x,6.119,.074,3.493,.216,.182,stone)
  const v=7.355,d=.926
  arc(f,x,10.484,.263,2.391,.894,.146,.294,stone)
  f.solid(x,10.484,.072,new T.CircleGeometry(1,20,0,pi).scale(1.196,.894,1),old)
  gallery(f,x,v,3.286,0x154c3c,4,3.152,d)
  for(let i=0;i<4;i++){
    const u=x+(i-1.5)*3.286/4
    surface(f,cane,u,v+.83,d+.018,.703,1.726)
    surface(f,cane,u,v+2.72,d+.018,.706,.316)
  }
  for(const s of [-1,0,1])surface(f,cutPanel,x+s*1.116,v+.151,d+.097,s?.601:1.277,.461)
  for(let i=-14;i<=14;i++)f.bar(x+i*.122,10.612,.567,.072,.079,1.218,forest,0,.078)
  crown(f,55.5,62.93,13.83,.599)
  for(let i=0;i<34;i++)f.box(55.61+i*.215,13.287,.326,.124,.175,.249,stone)
  blade(f,62.187,2.346,.873,.532,'BONNICI’S','PRESS',ivory,'#1a1c1a')
  shopText(f,x,2.063,.276,1.755,.211,'BONNICI PRESS','#524535','#e4d5b8','bold 1em Georgia')
}

function office(f,c){
  const [x,b,d,h]=c,y=f.grade(x),r=b/2
  f.box(x,y+.021,-d/2,b,.141,d,'paving')
  f.box(x,y+h/2,-d+.056,b,h,.103,0x6e6760)
  for(const s of S){
    const u=x+s*(r-.023)
    f.box(u,y+h/2,-d/2,.062,h,d,pale)
    f.bar(u,y+1.103,.498,.088,2.183,.942,0x3e3936,-s*.03)
    // The public faces of two open shutters carry rows of property cards.
    for(let i=0;i<4;i++)for(let j=0;j<2;j++){
      const v=y+.388+.444*i,z=.276+j*.412
      f.bar(u-s*.051,v,z,.014,.396,.353,ivory)
      f.bar(u-s*.062,v+.041,z,.014,.199,.304,i%2?0xa5b1ad:0xbfb099)
      f.bar(u-s*.062,v-.112,z,.014,.032,.271,0x706865)
    }
    f.box(u+s*.105,y+1,.069,.181,2,.184,pale)
  }
  arc(f,x,y+1.99,.181,b,1.173,.147,.2,stone)
  arc(f,x,y+1.99,.081,b-.095,1.122,.112,.183,black)
  f.bar(x,y+2.037,-d+.176,1.287,.81,.083,ink)
  shopText(f,x,y+2.05,-d+.235,1.174,.222,'EXCEL HOMES')
  f.bar(x,y+.472,-1.019,.591,.791,.519,0x494038)
  f.bar(x,y+.9,-1.267,1.879,.088,.63,walnut)
  f.bar(x,y+.449,-1.28,1.704,.83,.57,0xbeb09c)
  for(const s of S)f.bar(x+s*.306,y+1.239,-1.331,.463,.407,.082,0x373532)
  glass(f.w,f,x,y+.12,-.553,b-.133,2.387)
  blade(f,x+r+.108,y+2.917,.763,.738,'EXCEL','HOMES',0x332e2d)
}

function twoArches(f){
  const c=paulMettelinaCuts
  shop(f,c[5],0x716657)
  // The very narrow unfinished house has deep open doorways, three
  // projecting stone landings, and no continuous run of balcony rail.
  for(const [u,v,h,b] of [[64.692,1.693,2.62,2.294],[64.787,5.881,2.613,2.36],
    [64.975,9.928,2.376,1.933],[64.933,14.1,2.412,1.942]]){
    f.box(u,v+h/2,.046,1.274,h,.154,0x443830)
    trim(f,u,v+h/2,.133,1.279,h,.046,0x746353)
    f.bar(u,v+h/2,.163,.073,h,.083,0x6b584b)
    ledge(f,u,v,b,.827)
    for(const s of S){
      f.box(u+s*.531,v-.36,.266,.226,.429,.534,old)
      f.box(u+s*.536,v-.545,.159,.17,.262,.35,stone)
    }
  }
  crown(f,62.93,66.33,17.96)
  door(f,c[6],walnut,.681)
  office(f,c[7])
  door(f,c[8],0x203934,.512)
  const [x,b,d,h]=c[9],y=f.grade(x)
  f.box(x,y+h/2,-d+.118,b,h,.131,0xe7dfcd)
  f.box(x,y+.038,-d/2,b,.16,d+.127,'paving')
  for(const s of S){
    f.bar(x+s*.018,y+1.524,-d+.229,.03,3.086,.123,ivory)
    f.bar(x+s*.101,y+1.288,-d+.292,.024,.434,.059,0x746e61)
    f.box(x+s*1.348,y+h-.165,.346,.296,.554,.687,pale)
  }
  f.box(x,y+h+.147,.35,b+.197,.74,.827,pale)
  for(let i=-1;i<=1;i++){
    const u=x+.947*i
    f.bar(u,y+h+.144,.772,.678,.367,.051,0x8d8677)
    for(let n=-2;n<=2;n++)for(let j=-1;j<=1;j++)f.solid(u+n*.118,y+h+.144+j*.105,.814,
      new T.TorusGeometry(.057,.012,4,8),ivory)
  }
  // Earlier records show green cases and a red gate. By October 2023
  // both cases are off-white and Excel occupies the arched frontage.
  for(const u of [69.58,75.125]){
    sash(f,u,.505,1.44,2.951,0xd7cab2)
    metal(f,u,.516,2.694,iron,.826)
    for(const s of S)f.box(u+s*.954,.225,.326,.268,.371,.656,stone)
    gallery(f,u,4.821,3.174,0xe4ded0,4,2.886,.974)
    archivolt(f,u,9.014,3.191,2.161)
    metal(f,u,9.014,3.264,iron,.53)
    ledge(f,u,8.986,3.399,.671)
  }
  sash(f,72.396,9.268,1.118,1.858,cream,'l')
  for(const u of [67.386,72.452,77.071])f.box(u,3.681,.064,.129,.331,.127,0x9c9588)
  crown(f,66.33,77.56,13.56,.297)
}
function shrub(f,x,y,z){
  f.column(x,y+.25,z,.243,.176,.449,0x904d35)
  f.column(x,y+.444,z,.255,.255,.056,0xb57551)
  f.column(x,y+.79,z,.022,.033,.792,walnut)
  for(let j=0;j<11;j++){
    const a=j*2.39
    f.ball(x+.133*Math.sin(a),y+1.271+.036*j,z+.117*Math.cos(a),.151,.194,.17,[0x425434,0x546339,0x78804d][j%3])
  }
}
function chair(f,u,y,z,s,col){
  for(const j of S){
    f.bar(u+j*.125,y+.239,z,.035,.565,.378,col,s*j*.578)
    f.bar(u+.22*s,y+.679,z+j*.19,.031,.562,.034,col,-.08*s)
    f.bar(u+.226*s,y+.851+j*.069,z,.042,.108,.422,col)
  }
  for(let j=-2;j<=2;j++)f.bar(u+.084*j,y+.488,z,.072,.035,.429,col)
}
function table(f,x,z,c=cream){
  const [X,Z]=f.at(x,z),y=f.w.ground(X,Z)+.071
  f.column(x,y+.747,z,.427,.427,.042,ivory,24)
  for(const i of S){
    f.bar(x,y+.376,z,.035,.93,.036,c,i*.625)
    chair(f,x+i*.595,f.w.ground(...f.at(x+i*.595,z))+.078,z,i,c)
  }
  f.column(x+.135,y+.836,z,.052,.038,.134,ivory)
  f.ball(x+.143,y+.963,z,.086,.092,.092,olive)
  f.w.block(X,Z,1.652,.808,f.yaw)
}
function cupcake(f,u,y,d,k){
  const glaze=[0xf3e5d1,0x8b4937,0xd58d87,0xa7ae7a,0xf6ca8a][k%5]
  f.column(u,y+.051,d,.072,.056,.101,0xb58453,9)
  f.ball(u,y+.114,d,.077,.059,.077,glaze,8)
  f.column(u,y+.169,d,.009,.059,.079,glaze)
  f.ball(u+.019,y+.207,d,.02,.021,.019,k%2?0xb02b3a:walnut)
}

function mettelina(f,cut){
  const [x,b,d,h]=cut,y=f.grade(x),paint=0x3c678b,reed=0x6384a0
  f.box(x,y+.035,-d/2,b,.153,d+.083,'paving')
  f.box(x,y-.045,.14,b+.19,.174,.334,old)
  f.box(x,y+h/2,-d+.068,b,h,.124,0xcaba99)
  for(const s of S){
    f.box(x+s*(b*.5-.02),y+h/2,-d/2,.061,h,d,0xc3b39b)
    for(let i=1;i<=3;i++)f.bar(x+s*.846,y+1.151+i*.448,-2.83,.264,.051,2.219,walnut)
    f.bar(x+s*.895,y+1.418,-3.927,.085,2.766,.063,black)
    f.column(x+s*.438,y+2.835,-1.974,.014,.014,.518,iron)
    f.column(x+s*.438,y+2.531,-1.974,.066,.212,.162,brass,18)
    f.ball(x+s*.438,y+2.468,-1.974,.081,.065,.081,0xffdf95)
  }
  for(let k=0;k<4;k++)f.bar(x,y+2.994,-.87-k*.96,b,.147,.164,walnut)
  for(let j=0;j<4;j++){
    const v=y+.944+j*.486
    f.bar(x,v,-4.003,1.854,.061,.449,0x262522)
    for(let i=0;i<9;i++){
      const u=x+(i-4)*.193,H=.18+(i*3+j)%4*.04
      f.column(u,v+H/2+.038,-3.994,.072,.076,H,i%3?0x88613c:0x574436)
      f.column(u,v+H+.043,-3.994,.078,.078,.034,black)
      f.bar(u,v+.115,-3.919,.124,.112,.021,ivory)
    }
  }
  // A narrow black display cabinet, light timber counter and three
  // glass shelves visible through the open leaf beside the fixed one.
  f.bar(x,y+.336,-2.925,1.793,.491,.831,0xb79465)
  for(const s of S)f.bar(x+s*.825,y+1.07,-2.557,.042,1.014,.056,black)
  for(let j=0;j<3;j++){
    const v=y+.611+j*.312
    f.bar(x,v,-2.89,1.677,.037,.719,ivory)
    for(let k=0;k<7;k++)cupcake(f,x+(k-3)*.223,v+.017,-2.699,k+j*4)
  }
  f.bar(x,y+1.568,-2.883,1.721,.061,.733,black)
  glass(f.w,f,x,y+.52,-2.524,1.656,1.057)
  for(const s of S){
    const u=x+s*.906
    f.bar(u,y+1.489,.093,.359,2.963,.264,paint)
    for(const v of [.456,2.58])trim(f,u,y+v,.243,.247,.443,.036,reed)
    f.bar(u,y+.147,.104,.422,.258,.356,paint)
  }
  const u=x-.378
  f.bar(u,y+1.489,-.254,.073,2.857,.118,paint)
  trim(f,u,y+1.421,-.238,.732,2.686,.091,paint)
  for(let j=1;j<5;j++)f.bar(u,y+.417+j*.469,-.248,.748,.069,.137,paint)
  f.bar(u,y+.323,-.242,.683,.472,.096,paint)
  glass(f.w,f,u,y+.581,-.201,.672,2.063)
  f.bar(x+.697,y+1.438,-.758,.09,2.771,1.123,paint)
  for(let j=0;j<5;j++)f.bar(x+.637,y+.541+j*.468,-.745,.081,.063,1.109,reed)
  f.bar(x+.049,y+1.398,-.187,.035,.243,.076,brass)
  f.bar(x,y+h-.17,.106,b+.065,.467,.294,paint)
  trim(f,x,y+h-.159,.262,b-.059,.349,.037,reed)
  shopText(f,x,y+h-.175,.297,1.446,.329,'Mettelina','#dec89e',null,'italic 1em Georgia')
  blade(f,x-1.125,y+2.776,.62,.736,'Mettelina','CUPCAKES',ivory,'#385572')
  for(const s of S)f.bar(x+s*1.206,y+2.246,.195,.16,.342,.223,iron)
  table(f,80.515,.757,ivory)
  shrub(f,83.832,f.grade(83.832)+.102,.462)
  const a=83.566,v=f.grade(a)+.113
  for(const s of S)f.bar(a,v+.49,1.002+s*.181,.608,1,.05,0xa16e3a,0,-s*.322)
  f.bar(a,v+.5,1.21,.538,.882,.041,blue,0,-.322)
  shopText(f,a,v+.785,1.188,.495,.103,'Mettelina')
  shopText(f,a,v+.365,1.308,.468,.114,'CUPCAKES')
  f.ball(a,v+.531,1.244,.15,.107,.057,cream)
  f.w.block(...f.at(a,.864),.968,1.079,f.yaw)
}

function finalHouse(f){
  const c=paulMettelinaCuts
  door(f,c[10],0x46382c,.784)
  mettelina(f,c[11])
  const v=door(f,c[12],blue)
  for(const s of S)for(let i=-1;i<=1;i++)f.bar(84.733+i*.193,v+2.648,.094,.034,.642,.054,ivory,s*.794)
  shop(f,c[13],forest,0x23403b)
  door(f,c[14],0x665b46,.427)
  // A vivid blue projecting room below two quite different balconies.
  sash(f,79.012,-.172,1.39,2.143,0x2b668e,'l')
  gallery(f,82.223,-.07,2.611,0x166796,3,2.636,.91)
  sash(f,86.766,-.355,1.384,2.372,olive,'l')
  metal(f,86.766,-.351,1.947,olive,.77)
  gallery(f,89.164,1.577,2.614,0xac9071,5,2.689,.944)
  for(const [h,c]of [[3.253,0xb29f80],[6.998,iron]]){
    sash(f,82.124,h,1.411,2.409,walnut)
    if(h<4){
      ledge(f,82.124,h+.076,2.093,.716)
      for(let i=-6;i<=6;i++)f.column(82.124+i*.142,h+.501,.631,.048,.063,.866,c)
      f.box(82.124,h+.982,.63,2.104,.122,.16,stone)
    }else metal(f,82.124,h,1.994,c,.572)
    sash(f,79.063,h+.299,1.309,1.966,0x877e6c,'l')
    ledge(f,86.73,h+.716,1.781,.166)
    for(const s of S)f.box(86.73+s*.736,h+1.627,.037,.127,1.72,.091,pale)
  }
  sash(f,89.223,6.961,1.202,2.33,walnut)
  metal(f,89.223,6.961,1.888,iron,.61)
  for(const v of [-.97,-.308]){
    f.solid(77.873,v,.252,new T.CircleGeometry(.287,28),0x79746a)
    f.solid(77.873,v,.278,new T.TorusGeometry(.287,.021,4,28),0x494840)
    f.bar(77.873,v,.289,.537,.067,.059,0x554e43)
  }
  crown(f,77.56,f.L,10.58,.372)
}
export function paulMettelina(w,face){
  const f=annaFrame(w,face)
  greyHouse(f)
  bonnici(f)
  twoArches(f)
  finalHouse(f)
  for(const [x,h]of [[48.104,14.661],[62.844,13.04],[77.529,12.96],[85.592,9.945]])
    annaPipe(f,x,f.grade(x),h-f.grade(x),0x806d56)
  for(const [a,b,v,t]of [[48,55.5,3.592,3.303],[55.5,62.93,2.911,2.669],
    [62.93,66.33,2.669,1.747],[66.33,77.56,1.747,.258],[77.56,81.011,.258,-.185],[81.011,87.57,-.185,-.602],[87.57,90.618,-.602,-.651]]){
    for(const dh of [0,.079])annaWire(f,[[a,v+dh,.246],[(a+b)/2,(v+t)/2+dh-.262,.225],[b,t+dh,.239]],.014,0x393835)
  }
  f.finish()
}

// Looking back from the tables towards the blue corner, the two green
// openings are followed by the older shutter. The return rises in two steps.
export function johnCafe(w,face){
  const f=annaFrame(w,face),green=0x246052
  for(let i=0;i<2;i++){
    const [x,b,d,h]=johnCafeCuts[i],v=f.grade(x)
    f.box(x,v+.031,-d/2,b,.132,d+.083,'paving')
    f.box(x,v+h/2,-d+.061,b,h,.112,0x282b21)
    for(const s of S){
      f.bar(x+s*b*.5,v+h/2,.088,.142,h,.218,green)
      f.bar(x+s*(b*.5-.169),v+h/2,-.396,.076,h,.845,green)
      for(let j=0;j<9;j++)f.ball(x+s*(b*.5-.16),v+.37+j*.227,-.143,.153,.21,.16,j%2?olive:0x2a4329)
    }
    f.bar(x,v+.541,-2.216,2.244,.986,.675,0x655139)
    f.bar(x,v+1.064,-2.216,2.394,.112,.788,walnut)
    for(let j=0;j<3;j++){
      const y=v+1.161+j*.456
      f.bar(x,y,-d+.28,2.312,.061,.348,walnut)
      for(let k=0;k<12;k++)f.column(x+.16*(k-5.5),y+.171,-d+.33,.034,.061,.287,[0x745139,green,olive][(k+j)%3])
    }
    f.bar(x,v+h-.144,.061,b+.278,.466,.205,green)
    shopText(f,x,v+h-.137,.181,2.133,.237,i?'R O U T E   8 8':'88   ROUTE 88   88')
    if(i)shopText(f,x,v+2.678,-d+.193,1.937,.211,'cocktails','#f18caf',null,'italic 1em Georgia')
  }
  f.solid(1.413,-1.668,.812,new T.CylinderGeometry(.361,.361,.079,28).rotateZ(pi/2),ivory)
  for(const s of S)shopText(f,1.413+s*.045,-1.674,.814,.623,.123,'ROUTE 88','#173e38',null,'bold 1em Arial',s*pi/2)
  f.bar(1.413,-1.437,.446,.038,.037,.864,iron)
  for(const k of [2,3]){
    const [x,b,d,h]=johnCafeCuts[k],v=f.grade(x)
    f.box(x,v+h/2,-d+.064,b,h,.102,0x6b6760)
    f.box(x,v,-d/2,b,.132,d+.138,'paving')
    for(let j=1;j<h/.112;j++)f.bar(x,v+.11*j,-d+.146,b,.086,.093,k===2?0x8a8981:0x9f9588)
    ledge(f,x,h+v+.24,b+.203)
  }
  door(f,johnCafeCuts[4],walnut,.479)
  table(f,6.72,.886,cream)
  table(f,9.057,.854,cream)
  for(const [x,y,c]of [[2.615,-.32,0x3e5148],[7.32,.289,0x344332],[13.753,2.324,0x5a6255]]){
    gallery(f,x,y,2.727,c)
    sash(f,x,y+3.957,1.55,2.381,c,'l')
    metal(f,x,y+3.957,2.519,iron,.679)
    if(x>5)gallery(f,x,x>12?9.205:y+8.133,2.774,c,4,x>12?2.29:2.667,.882)
  }
  for(const [x,y]of [[4.849,0],[10.614,1.016],[16.35,2.929]])
    for(const a of [0,3.789,7.662])if(y+a+1.91<(x<5?10.58:12.18))sash(f,x,y+a,1.082,1.947,olive,a===0?'l':'')
  for(const [a,b,y]of [[0,5.32,10.58],[5.32,11.97,13.26],[11.97,f.L,12.31]])crown(f,a,b,y,.311)
  f.finish()
}
