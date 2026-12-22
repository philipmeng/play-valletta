import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaPipe,annaWire} from './annaStreet.js'
import {sash} from './ursulaCentral.js'
import {arc,crown} from './merchantsStone.js'
import {surface,glass} from './storefront.js'
import {paint} from './hospitalLower.js'
import {sanitaryOffice} from './sanitaryPlan.js'

// Two freestanding halls on the sea side of the road. The very long wall
// opposite is the line of stores under the curtain. The garden backs onto
// an unrelated, much higher residential terrace on Triq il-Mediterran.
const hall=139435709,annex=348844642,stores=139518749,houses=349698658
const stone='stone',light='light',old='dark',rough='rough',iron=0x29302f,pine=0x203b35
const grey=0x797973,ivory=0xddd8c6,black=0x1c2020,lead=0x534e44,S=[-1,1],pi=Math.PI
const hallTop=-35.27,annexTop=-35.44,storeTop=-34.35
const cut=(centre,width,depth,height,c,r)=>({centre,width,depth,height,c,r})
const longDoors=Array.from({length:14},(_,i)=>cut(6.104+i*9.518,i===8?2.469:2.16,.765,4.318,
  [0x323d38,0x203432,0x586b5c,0x32493c,0x435757][i%5],1.067))
const plans={
  [hall]:[[],[cut(8.278,4.452,4.73,8.368)],[],[cut(7.961,4.172,2.643,8.17)]],
  [annex]:[[],[],[cut(14.92,1.95,.92,3.411,pine,.27)],[]],
  [stores]:[longDoors,[],[],[]],
  [houses]:[[],[],[],[],[
    cut(3.49,1.373,.545,2.678,pine,.36),cut(10.6,1.692,.56,2.676,grey,0),
    cut(16.927,1.198,.579,2.645,ivory,.302),cut(23.296,1.153,.543,2.758,pine,.352),
    cut(31.618,1.289,.563,2.716,0x584233,.412),cut(38.701,1.354,.492,2.67,ivory,.317),
    cut(45.518,1.51,.524,2.594,0x2c4b54,0),cut(55.202,1.286,.537,2.624,pine,.339),
    cut(61.225,1.214,.566,2.688,0x544839,.327),cut(69.31,1.366,.479,2.648,ivory,0),
    cut(74.68,1.121,.524,2.683,0x344e57,.304)]]
}
export function pixkerijaCuts(id,e){return plans[id]?.[e]}
export function pixkerijaRoofs(id,e,bays){
  if(!plans[id]?.[e])return
  for(const b of bays){
    const u=e===1?b.centre:e===4?76.82-b.centre:e===0?0:77
    b.roof=id===hall?hallTop:id===annex?annexTop:id===stores?storeTop:
      u<12.18?-14.28:u<32.4?-14.63:u<56.7?-12.691:u<68.83?-13.31:-14.62
  }
}
export function pixkerija(w,face,id,e,bays,piece){
  const cuts=pixkerijaCuts(id,e)
  if(!cuts)return false
  const f=annaFrame(w,face)
  if(id===houses)gardenSide(f,e,bays,cuts)
  else if(id===stores)warehouses(f,e,cuts)
  else if(id===annex)wing(f,e,cuts)
  else {
    if(e%2)marketEnd(f,e,cuts[0])
    else marketSide(f,e)
    if(e===1)quarantine(w)
    if(!e)lantern(f)
  }
  f.finish()
  return true
}

const photo=(key,q)=>['px-'+key,1280,853,q]
const streaks=photo('hall',[235,162,411,171,406,210,238,200])
const windows=photo('hall',[290,523,362,523,364,640,292,639])
const square=photo('hall',[290,260,364,260,361,323,290,323])
const boards=photo('portal',[599,572,653,561,653,670,604,674])
const wingLight=photo('wing',[826,416,887,415,888,467,826,468])
const wingHead=photo('wing',[817,280,876,275,882,358,820,360])
const seaGlass=photo('hall',[935,286,995,287,996,347,935,344])
const windowStone=photo('quay',[1153,492,1224,487,1225,546,1154,547])
const wharfDoor=photo('wing',[173,423,211,425,209,501,173,502])

// Rectangular cuts remain in the footprint. This infill models the full
// curved soffit from the face to the back, rather than covering the arch.
function soffit(f,x,ys,b,r,d,mat=stone,lip=.047){
  const outline=new T.Shape()
  outline.moveTo(-b/2,r+.012)
  for(let j=0;j<=24;j++){
    const a=pi*(1-j/24)
    outline.lineTo(b*.5*Math.cos(a),r*Math.sin(a))
  }
  outline.lineTo(b/2,r+.012);outline.closePath()
  f.solid(x,ys,-d,new T.ExtrudeGeometry(outline,{depth:d+lip,bevelEnabled:false}),mat)
}
function pane(f,x,y,b,h,n,m,c,d=.147,texture=windows){
  f.bar(x,y+h/2,d-.027,b+.082,h+.075,.057,0x534d42)
  surface(f,texture,x,y,d+.009,b,h)
  for(let j=0;j<=n;j++)f.bar(x+b*(j/n-.5),y+h/2,d+.031,j&&j<n?.038:.065,h,.055,c)
  for(let j=0;j<=m;j++)f.bar(x,y+h*j/m,d+.031,b,j&&j<m?.028:.067,.05,c)
  f.box(x,y-.074,d-.065,b+.241,.133,.244,light)
}
function roundLight(f,x,y,d,r,bars=true){
  f.solid(x,y,d,new T.CircleGeometry(r,24),0x222a2a)
  f.solid(x,y,d+.026,new T.RingGeometry(r-.021,r+.064,24),0xcbb799)
  if(bars)for(const a of [0,pi/2])f.bar(x,y,d+.042,r*2,.036,.037,ivory,a)
}
// The stone balls sit on short moulded necks and square footings. Both
// corner plinths are visible on the diagonal photograph from the garden.
function finial(f,x,y,d=.035,r=.274){
  f.box(x,y+.05,d,.836,.145,.692,old)
  f.box(x,y+.202,d,.692,.176,.598,stone)
  f.column(x,y+.378,d,.183,.268,.241,stone,9)
  f.column(x,y+.514,d,.227,.207,.066,light,9)
  f.ball(x,y+.75,d,r,r*1.04,r,stone,9)
}
function pier(f,x,y,top,b=.834,orb=true){
  const h=top-y
  f.box(x,y+h*.5,.137,b,h,.287,stone)
  f.box(x,y+.673,.18,b+.085,1.372,.374,light)
  f.box(x,y+1.398,.218,b+.123,.116,.439,stone)
  for(const [offset,w,t,d,col] of [[.41,.11,.151,.332,stone],[.252,.18,.157,.376,old],[.091,.27,.162,.431,stone]])
    f.box(x,top-offset,d/2,b+w,t,d,col)
  if(orb)finial(f,x,top,-.012)
}
function band(f,h){
  crown(f,-.038,f.L+.038,h,.32)
  f.box(f.L/2,h-.016,-.292,f.L+.1,.271,.585,old)
  f.box(f.L/2,h+.119,-.295,f.L+.17,.097,.721,stone)
}
function lamp(f,x,y){
  f.bar(x,y,.2,.153,.327,.325,lead)
  f.bar(x,y+.103,.719,.052,.059,1.239,iron,0,-.133)
  f.bar(x,y+.215,1.302,.386,.192,.476,0x564e3f)
  f.bar(x,y+.112,1.302,.297,.058,.428,ivory)
}
function marketEnd(f,e,p){
  const {centre:x,width:b,depth:depth,height:h}=p,y=f.grade(x),r=b/2,spring=y+h-r
  const top=hallTop,D=-depth+.086
  band(f,top)
  for(const u of [.792,x-b/2-.798,x+b/2+.798,f.L-.81])pier(f,u,-46.45,top,1.324)
  soffit(f,x,spring,b,r,depth,stone,.076)
  arc(f,x,spring,.129,b,r,.524,.174,light,24)
  // A quoin at each radial joint, with a deeper central keystone.
  for(let j=0;j<=14;j++){
    const a=j*pi/14,rad=r+.268
    f.bar(x+rad*Math.cos(a),spring+rad*Math.sin(a),.228,.524,.014,.016,0x91795a,a)
  }
  f.box(x,y+h+.18,.167,.411,.66,.176,stone)
  for(const s of S){
    f.box(x+s*(b/2+.109),(spring+y)/2,.056,.232,spring-y,.219,light)
    f.box(x+s*(b/2+.109),spring,.127,.331,.209,.338,stone)
    const u=s<0?3.236:f.L-2.893
    const wy=top-8.08
    arc(f,u,top-5.568,.137,2.44,1.121,.324,.16,light,14)
    for(const k of S)f.box(u+k*1.375,top-7.231,.103,.299,3.287,.192,stone)
    f.box(u,top-4.391,.198,.353,.443,.119,stone)
    pane(f,u,wy,1.11,1.832,2,4,0x9c917d,.108)
    pane(f,u,top-3.144,1.061,1.012,2,2,0xb8ab92,.097,square)
    f.box(u,top-3.492,.124,3.144,.188,.221,light)
    f.box(u,top-1.762,.093,2.963,.287,.207,stone)
    surface(f,streaks,u,top-.772,.025,2.722,.31)
    f.box(u,top-9.668,.056,3.139,.993,.109,old)
  }
  f.box(x,y+.039,-depth/2,b,.084,depth+.141,'paving')
  f.box(x,y+2.066,D,b-.046,4.074,.115,0x141819)
  for(const s of S){
    f.box(x+s*(b/2-.144),y+2.002,D+.077,.312,4.056,.327,old)
    f.box(x+s*(b/2-.056),y+4.002,D/2,.102,.203,depth-.101,light)
  }
  f.box(x,y+4.132,D+.057,b,.199,.213,old)
  roundLight(f,x,y+6.36,D+.017,.586,false)
  f.box(x,y+5.48,D+.062,b,.193,.204,stone)
  f.box(x,y+4.909,D+.109,1.98,.501,.201,light)
  const name=paint(512,120,'Fish market lintel',c=>{
    c.fillStyle='#c6b99f';c.fillRect(0,0,512,120)
    c.fillStyle='#605344';c.font='62px Georgia,serif';c.fillText('PIXKERIJA',256,62)
  })
  f.solid(x,y+4.909,D+.215,new T.PlaneGeometry(1.901,.445),name)
  // Full-depth hoist rails and the black iron screen at the mouth.
  for(const u of [-1.74,-.08,1.74]){
    f.bar(x+u,y+4.354,D/2,.12,.147,depth-.137,pine)
    f.bar(x+u,y+4.47,D/2,.203,.061,depth-.128,pine)
  }
  for(let j=0;j<3;j++)f.bar(x,y+4.369,-.33-j*.96,b,.094,.106,pine)
  for(const k of S)f.bar(x+k*.329,y+4.721,-.773,.936,.065,.08,iron,-k*.8)
  f.bar(x,y+4.05,-.802,.034,.687,.038,black)
  f.solid(x,y+3.712,-.802,new T.TorusGeometry(.113,.019,5,11,pi*1.48),iron)
  for(let j=0;j<=32;j++)f.bar(x+(j/32-.5)*b,y+1.833,-.232,j%16?.031:.084,3.579,.036,j%5?0x4e5050:grey)
  for(const k of [.162,1.845,3.601])f.bar(x,y+k,-.229,b,.045,.063,grey)
  f.bar(x,y+1.386,-.171,.211,.108,.083,0x54554f)
  if(e===1){
    annaPipe(f,4.754,y+.228,4.502,lead)
    annaWire(f,[[4.89,y+.209,.19],[4.303,y+.177,.26],[2.58,y+.216,.31],[2.53,y-.014,.3]],.049,lead)
    surface(f,photo('hall',[1138,565,1168,566,1168,596,1138,597]),f.L-.363,y+2.318,.348,.491,.572)
    lamp(f,f.L-.259,y+5.471)
  }
}

function marketSide(f,e){
  const top=hallTop,y=top-10.095,start=2.261,step=(f.L-2*start)/6
  band(f,top)
  f.box(f.L/2,y-.175,.074,f.L,2.285,.176,light)
  f.box(f.L/2,y+1.06,.127,f.L,.192,.288,old)
  for(let j=0;j<=6;j++){
    const u=start+j*step
    pier(f,u,y-1.236,top,1.043)
    if(!j||j===6)continue
    if(j===2||j===4)lamp(f,u,top-2.04)
  }
  for(const s of S){
    const u=s<0?.432:f.L-.432
    pier(f,u,y-1.236,top,.795,false)
    if((e===0&&s===1)||(e===2&&s===-1)){
      f.bar(u-s*.849,y+1.364,.071,.77,2.322,.091,0x253430)
      for(let j=-2;j<=2;j++)f.bar(u-s*.849+j*.137,y+1.374,.134,.076,2.119,.042,0x677166)
    }
  }
  for(let j=0;j<6;j++){
    const u=start+(j+.5)*step,b=step-1.5
    arc(f,u,y+6.731,.122,b,2.27,.215,.205,light,18)
    for(const s of S)f.box(u+s*(b/2+.106),y+3.88,.125,.236,5.795,.228,stone)
    roundLight(f,u,y+7.861,.046,.558)
    f.box(u,y+6.238,.107,b+.15,.179,.224,stone)
    f.box(u,y+5.532,.081,.172,1.234,.167,light)
    f.box(u,y+4.935,.117,b+.158,.145,.233,stone)
    f.box(u,y+1.877,.146,b+.168,.148,.303,light)
    for(const s of S){
      const x=u+s*step*.176,wy=y+2.002,h=2.207
      f.box(x,y+1.427,.08,.852,.746,.096,j===4&&s===1?0x79644e:0x8d877a)
      surface(f,windowStone,x,y+1.076,.143,.782,.685)
      for(const k of S)f.box(x+k*.465,y+1.438,.137,.122,.806,.224,old)
      pane(f,x,wy,.951,h,2,4,ivory,.097,((j+s)%3===0)?square:seaGlass)
      f.solid(x,wy+h,.059,new T.CircleGeometry(.489,14,0,pi),0x303637)
      for(const a of [pi/3,pi*2/3])f.bar(x+.239*Math.cos(a),wy+h+.239*Math.sin(a),.127,.492,.038,.056,ivory,a)
      arc(f,x,wy+h,.129,.992,.49,.121,.195,light,10)
      for(const k of S)f.box(x+k*.556,wy+h/2,.127,.151,h+.134,.204,stone)
    }
  }
}
// The newer roof appears almost white in Cummings' 2022 view, raised
// above the low perimeter with a continuous slit broken by short fins.
function lantern(f){
  const top=hallTop,x=f.L*.5,d=-7.941,L=f.L-5.445
  f.box(x,top+.449,d,L,.703,10.29,0x38342e)
  for(const s of S)for(let j=0;j<15;j++){
    const u=x+L*(j/14-.5)
    f.box(u,top+.535,d+s*5.252,.266,.941,.39,stone)
  }
  f.box(x,top+1.063,d,L+.439,.474,10.882,stone)
  f.box(x,top+1.336,d,L+.502,.107,10.981,0xd3d0c7)
  for(let i=-3;i<=3;i++)f.bar(x+i*4.817,top+1.397,d,.049,.018,10.88,0xaea99e)
  for(const u of [1.74,f.L-1.84]){
    f.column(u,top+.45,-5.669,.54,.491,.902,ivory,12)
    f.column(u,top+.918,-5.669,.562,.571,.073,0xb3afa3,12)
  }
  f.box(f.L-1.781,top+.507,-11.061,1.678,1.191,1.866,old)
  f.box(f.L-1.781,top+1.156,-11.061,1.798,.14,2.022,0x788181)
}
function wing(f,e,cuts){
  const top=annexTop,y=top-10.522,n=e%2?3:7,margin=1.502,step=(f.L-2*margin)/n
  band(f,top)
  for(let j=0;j<=n;j++)pier(f,margin+step*j,y-.746,top,.782)
  for(const x of [.358,f.L-.358])pier(f,x,y-.63,top,.714,false)
  const segments=cuts.length?[[0,cuts[0].centre-.975],[cuts[0].centre+.975,f.L]]:[[0,f.L]]
  for(const [a,b] of segments){
    f.box((a+b)/2,y+.394,.118,b-a,1.084,.233,old)
    f.box((a+b)/2,y+1.064,.169,b-a,.169,.338,light)
  }
  for(let j=0;j<n;j++){
    const x=margin+step*(j+.5),b=Math.min(step*.58,2.262),h=1.925
    const wy=top-4.709
    f.box(x,y+4.519,.083,step-.731,.521,.162,stone)
    if(cuts.length&&j===3){
      annaDoor(f,cuts[0],pine,.27,true)
      for(const s of S)f.box(x+s*1.173,y+2.189,.153,.342,3.978,.246,light)
    }else{
      const count=e===3&&j!==1?4:2
      pane(f,x,y+2.121,count===2?1.201:2.38,1.821,count,3,pine,.096,wingLight)
    }
    surface(f,wingHead,x,wy,.063,b,h+b*.5,null,b*.5)
    for(const a of [-.5,-.25,0,.25,.5]){
      const v=h+Math.sqrt(Math.max(0,.25-a*a))*b
      f.bar(x+b*a,wy+v/2,.124,.058,v,.067,pine)
    }
    for(let k=1;k<=3;k++)f.bar(x,wy+k*h/3,.126,b,.053,.082,pine)
    for(const s of S)f.box(x+s*(b/2+.108),wy+h/2,.135,.216,h+.023,.218,light)
    arc(f,x,wy+h,.137,b,b/2,.202,.217,light,15)
    f.box(x,wy-.089,.141,b+.507,.16,.292,stone)
    if(e===3&&j===1)glass(f.w,f,x,wy,.164,b-.15,h-.051)
  }
  if(e===2){
    lamp(f,2.172,top-2.16)
    annaWire(f,[[.136,top-.41,.238],[f.L/2,top-1.144,.433],[f.L-.23,top-.496,.207]],.016,iron,14)
  }
  if(e===0){
    // Rooftop plant, the stair enclosure and the transverse seams are
    // particularly prominent from the high road above the warehouses.
    for(let j=1;j<6;j++)f.box(j*f.L/6,top+.053,-7.689,.169,.138,14.68,old)
    f.box(23.8,top+1.066,-6.862,3.026,2.125,2.97,stone)
    f.box(23.8,top+2.192,-6.862,3.26,.158,3.16,light)
    f.bar(23.8,top+.961,-8.379,.857,1.933,.042,grey)
    for(let j=0;j<5;j++){
      f.box(5.22+j*2.97,top+.211,-7.096,2.832,.391,3.112,0x374343)
      f.bar(5.22+j*2.97,top+.434,-7.096,2.781,.085,3.051,0x708084)
    }
    for(let j=0;j<3;j++)f.column(19.4+j*1.096,top+.753,-6.797,.476,.421,1.516,ivory,10)
  }
}

// Thin radial fanlights above a pair of painted leaves. The long chaplet
// of iron balconies on the curtain is open to the air, unlike Pinto's
// western neighbours with their enclosed timber galleries.
function fanlight(f,x,y,d,b,r,c){
  f.solid(x,y,d,new T.CircleGeometry(1,16,0,pi).scale(b*.5,r,1),0x171e1e)
  for(let j=1;j<10;j++){
    const a=pi*j/10,l=Math.hypot(.5*b*Math.cos(a),r*Math.sin(a))
    f.bar(x+b*.25*Math.cos(a),y+r*.5*Math.sin(a),d+.038,l,.027,.034,c,Math.atan2(r*Math.sin(a),b*.5*Math.cos(a)))
  }
  for(const k of [.382,.686])f.solid(x,y,d+.057,new T.RingGeometry(k-.019,k+.017,16,1,0,pi).scale(b/2,r,1),c)
}
function storeDoor(f,p,j){
  const {centre:x,width:b,height:h,depth:d,c,r}=p
  const y=f.grade(x),H=h-r,z=-d+.067
  f.box(x,y+.051,-d/2,b,.103,d+.106,'paving')
  soffit(f,x,y+H,b,r,d)
  arc(f,x,y+H,.099,b,r,.22,.189,light,12)
  f.box(x,y+H/2,z-.041,b,H,.077,c)
  surface(f,j%4?wharfDoor:boards,x,y+.078,z+.009,b-.099,H-.118)
  for(let k=0;k<=10;k++)f.bar(x+(k/10-.5)*b,y+H/2,z+.019,k%5?.009:.067,H,.043,k%5?iron:c)
  for(const l of [.19,1.578,H-.098])f.bar(x,y+l,z+.05,b,.102,.064,c)
  fanlight(f,x,y+H,z,b,r,0x706e64)
  for(const s of S){
    f.box(x+s*(b/2+.105),y+H/2,.077,.211,H,.168,light)
    f.bar(x+s*.132,y+1.365,z+.134,.149,.083,.075,0x827156)
    const a=x+3.261*s
    annaGrate(f,a,y+1.406,.701,.927,j%4?0:1)
    f.box(a,y+.222,.048,3.309,.63,.093,old)
  }
  f.box(x,y+h+.148,.179,.34,.374,.281,stone)
  if(j%3===2)f.bar(x-.433,y+2.341,z+.053,.326,.25,.034,0xd6d3c5)
}
function warehouses(f,e,cuts){
  const top=storeTop
  if(e!==0){
    // The high returns are embedded in St Lucy Curtain. Across the low
    // passages behind them only the retaining masonry is exposed.
    if(e===2){
      crown(f,0,f.L,top,.213)
      for(let j=0;j<14;j++){
        const u=(j+.5)*f.L/14
        const h=top-f.grade(u)
        if(h<1.84)continue
        f.box(u,top-h/2,.091,.524,h,.201,old)
        if(h>4.5)annaGrate(f,u+1.204,top-2.335,.578,.735)
      }
    }
    return
  }
  band(f,top)
  for(let j=0;j<=14;j++){
    const x=cuts[0].centre+(j-.5)*9.518
    const low=f.grade(x),h=top-low
    f.box(x,low+h*.5,.161,1.256,h,.317,stone)
    f.box(x,top-.366,.227,1.537,.322,.445,old)
    finial(f,x-.339,top,-.021,.229);finial(f,x+.366,top,-.021,.216)
    if(j>0&&j<14)annaPipe(f,x-.775,low+.18,h-.577,j%2?lead:0x786852)
    if(j%3===2)lamp(f,x,top-1.781)
  }
  for(const [j,p] of cuts.entries()){
    const {centre:x}=p,y=top-5.052
    storeDoor(f,p,j)
    arc(f,x,y+.487,.081,7.149,3.198,.241,.121,stone,18)
    for(const s of S)f.box(x+s*3.699,y-2.273,.067,.235,5.617,.124,stone)
    pane(f,x,y+.009,1.945,2.289,2,3,p.c,.121,wingLight)
    f.box(x,y+2.501,.141,2.254,.178,.294,light)
    for(const k of [-1,0,1]){
      const u=x+k*1.185
      f.box(u,y-.626,.205,.356,.893,.441,stone)
      f.box(u,y-.664,.447,.364,.841,.395,stone,0,.53)
      f.box(u,y-.311,.432,.404,.266,.885,light)
    }
    f.box(x,y-.103,.529,3.788,.226,1.102,stone)
    f.box(x,y+.019,.489,3.876,.078,1.178,light)
    for(let k=0;k<=23;k++)f.bar(x+(k-11.5)*.151,y+.545,1.014,.026,.987,.031,pine)
    for(const a of [.143,1.021])f.bar(x,y+a,1.014,3.53,.044,.048,pine)
    for(const s of S){
      f.bar(x+s*1.738,y+1.018,.547,.057,.05,.971,pine)
      for(let k=1;k<=5;k++)f.bar(x+s*1.738,y+.553,.1+k*.154,.03,.986,.029,pine)
    }
    if(j%2===0)annaWire(f,[[x-4.75,top-.649,.363],[x,top-.919,.148],[x+4.75,top-.567,.329]],.015,lead,9)
    // Shallow transverse barrel-vault ridges and stone access boxes on
    // the flat service deck are seen from the high garden and East Street.
    f.box(x,top+.019,-7.281,9.351,.097,14.133,0x9f9d91)
    f.box(x-4.608,top+.142,-7.283,.155,.188,14.264,old)
    if(j%3===1)f.box(x+1.043,top+.271,-2.27,.562,.575,.469,stone)
  }
}

function gardenSide(f,e,bays,cuts){

  // The wall already made by Lower Barrakka is 1.91 m tall and shares
  // these exact endpoints. Put the garden vents above its coping.
  for(const [k,b] of bays.entries()){
    f.box(b.centre,b.roof-.126,.081,b.width+.015,.234,.229,stone)
    f.box(b.centre,b.roof+.046,.03,b.width+.033,.107,.321,light)
    if(e===1){
      if(k%3!==1)annaGrate(f,b.centre,b.roof-1.418,.758,.648)
      if(k%4===2)annaPipe(f,b.centre-1.516,b.ground+2.118,b.roof-b.ground-2.372,lead)
    }
  }
  if(e!==4){
    if(e===3)for(const x of [2.793,7.876])annaGrate(f,x,f.grade(x)+1.499,.89,1.016)
    if(!e)annaGrate(f,2.735,f.grade(2.735)+1.29,.952,1.039)
    return
  }
  for(const [j,p] of cuts.entries()){
    annaDoor(f,p,p.c,p.r)
    const a=p.centre,y=f.grade(a),g=bays[Math.floor(a/bays[0].width)].roof
    if(g>y+p.height+1.481){
      sash(f,a,y+3.596,1.087,1.215,p.c,'l')
      if(j===3||j===5)f.box(a,y+3.416,.202,1.548,.132,.396,stone)
    }
    const nx=cuts[j+1]?.centre
    if(!nx)continue
    const x=(a+nx)/2,wy=f.grade(x)
    if(nx-a<5.91)annaGrate(f,x,wy+1.307,.71,.926)
    else{
      sash(f,x,wy+1.041,1.038,1.536,p.c,j%3?'l':'')
      if(j%2)annaGrate(f,x,wy+.193,.73,.378)
      if(g-wy>5.523)annaGrate(f,x,wy+3.876,.802,.674)
    }
    if(j%2===0)annaPipe(f,a+1.254,y+.199,g-y-.441,0x837665)
  }
}

// This block is missing from the set of OSM building outlines. Its
// return follows the kink in the waterline. Cut two actual openings into
// the west wall, one of them half filled in below the old lintel.
function frameAt(w,[x,z],[a,b]){
  const L=Math.hypot(a-x,b-z),tx=(a-x)/L,tz=(b-z)/L,yaw=-Math.atan2(tz,tx)
  const at=(u,d=0)=>[x+tx*u-tz*d,z+tz*u+tx*d]
  const box=(u,y,d,B,h,t,c,rz=0,rx=0)=>{const [X,Z]=at(u,d);w.box(X,y,Z,B,h,t,c,yaw,rz,rx)}
  const solid=(u,y,d,g,c)=>{const [X,Z]=at(u,d);w.mesh(g,c,X,y,Z,yaw)}
  const column=(u,y,d,r,R,h,c,n)=>{const [X,Z]=at(u,d);w.cyl(X,y,Z,r,R,h,c,n)}
  return annaFrame(w,{at,L,tx,tz,yaw,solid,box,column,grade:u=>w.ground(...at(u))})
}
function quarantine(w){
  const ring=sanitaryOffice,faces=ring.map((a,i)=>frameAt(w,a,ring[(i+1)%ring.length]))
  const f=faces[5],top=-34.883,base=-49.667
  // A short return runs into the bank well outside the road. Follow
  // the rising ground in courses and stop before the upper shoulder.
  const a=ring[4],b=[692.2,365.92],bank=frameAt(w,a,b)
  for(let i=0;i<6;i++){
    const l=bank.L/6,x=(i+.5)*l,y=bank.grade(x+l/2)+.685
    bank.box(x,y-1.614,0,l+.019,3.227,.502,old)
    bank.box(x,y+.016,0,l+.023,.14,.554,stone)
  }
  w.fence(...a,...b,.526)
  if(w.colliders?.length)w.colliders.at(-1).sanitaryReturn=true
  const small=cut(2.916,1.592,1.021,3.104,lead,.675)
  const large=cut(10.728,2.205,1.154,4.081,pine,1.009)
  const outline=ring.slice()
  for(const p of [small,large]){
    const {centre:x,width:b,depth:d,height:h,r}=p,a=x-b/2,k=x+b/2,y=f.grade(x)
    outline.push(f.at(a),f.at(a,-d),f.at(k,-d),f.at(k))
    f.box(x,(y+h+top)/2,-d/2,b,top-y-h,d,stone)
    soffit(f,x,y+h-r,b,r,d,old)
    f.box(x,y+.072,-d/2,b,.161,d+.083,'paving')
    if(p===small){
      f.box(x,y+1.568,-d+.099,b,3.117,.147,black)
      f.box(x,y+.941,-.121,b,1.871,.314,stone)
      f.box(x,y+1.928,-.09,b,.104,.387,old)
      arc(f,x,y+h-r,.122,b,r,.283,.264,old,13)
    }else officeLeaf(f,p,y)
  }
  const [x,z]=ring[0]
  const shape=new T.Shape(outline.map(([a,b])=>new T.Vector2(a-x,z-b)))
  w.mesh(new T.ExtrudeGeometry(shape,{depth:top-base,bevelEnabled:false}).rotateX(-pi/2),stone,x,base,z)
  for(const [j,u] of faces.entries()){
    const len=u.L
    w.fence(...ring[j],...ring[(j+1)%ring.length],.256)
    if(w.colliders?.length)w.colliders.at(-1).sanitaryOffice=true
    if(j===5){sanitaryPortal(u,large,top);u.finish();continue}
    const height=top-(j<3?-46.48:-45.114)
    u.box(len/2,top-height-.664,.111,len,2.583,.247,old)
    u.box(len/2,top-.171,.089,len+.124,.294,.266,old)
    u.box(len/2,top+.036,.13,len+.112,.138,.308,light)
    if(j===4){
      // Two pairs of high, square vents in the weathered road wall.
      for(const a of [6.114,12.526,17.216,19.989,23.916,26.143]){
        annaGrate(u,a,top-2.152,.673,.795)
        u.box(a,top-2.691,.064,1.21,.348,.128,old)
      }
      u.box(4.231,top-4.751,.139,8.334,8.512,.217,old)
      arc(u,4.231,top-5.027,.227,7.734,3.621,.321,.231,stone)
      u.box(9.084,top-4.933,.199,.533,9.813,.448,stone)
      u.box(9.084,top-.878,.291,.667,1.573,.584,old)
      annaPipe(u,len-1.021,top-8.011,7.58,0x776855)
    }else if(j===2){
      for(let k=0;k<4;k++){
        const a=(k+.5)*len/4
        u.box(a,top-4.85,.123,3.63,7.953,.24,old)
        arc(u,a,top-3.537,.196,3.471,1.811,.24,.23,stone,14)
        u.box(a,top-3.76,.234,3.718,.14,.302,stone)
        for(const s of S)u.box(a+s*1.939,top-5.468,.112,.324,8.109,.241,stone)
      }
    }else{
      for(const a of [.544,len-.552])u.box(a,top-height/2,.111,.717,height,.254,old)
      if(j===0)u.box(len*.5,top+.26,-1.23,len-.933,.51,2.432,old)
    }
    // Broken, low roof parapet. Insets keep the vegetation on the roof.
    const n=Math.ceil(len/1.26)
    for(let k=0;k<n;k++){
      const a=(k+.5)*len/n,t=.174+.132*Math.sin(k*2.624+j)
      u.box(a,top+t*.5,-.275,len/n+.01,t,.642,k%3?old:rough)
      if((j*3+k)%4===0)for(let v=-2;v<=2;v++){
        u.bar(a+v*.046,top+t+.081,-.34,.091,.312-.052*Math.abs(v),.064,v%2?0x5e6439:0x72713e,.44*v)
      }
    }
    u.finish()
  }
}
function officeLeaf(f,p,y){
  const {centre:x,width:b,depth:d,height:h,r}=p
  const z=-d+.164,H=h-r
  f.box(x,y+H/2,z-.088,b,H,.152,0x2b302c)
  surface(f,photo('portal',[596,523,710,516,715,688,604,700]),x,y+.084,z+.002,b-.055,H-.128)
  for(const s of S){
    const u=x+s*b*.246
    f.bar(x+s*b*.468,y+H/2,z+.053,.072,H,.113,0x3d483b)
    f.bar(u,y+2.362,z+.038,.365,.354,.08,0x1c211b)
    for(const k of S){
      f.bar(u+k*.207,y+2.362,z+.083,.053,.462,.092,0x526053)
      f.bar(u,y+2.362+k*.207,z+.089,.459,.053,.09,0x525942)
      if(s>0)f.bar(u,y+2.362,z+.086,.464,.033,.058,0x4d5044,k*pi/4)
    }
    f.bar(u,y+.227,z+.066,b*.47,.16,.101,0x3d4b41)
    f.bar(u,y+1.156,z+.067,b*.47,.054,.088,0x343c2f)
  }
  f.bar(x,y+H/2,z+.061,.077,H,.127,0x354436)
  f.bar(x,y+H,z+.039,b,.176,.194,0x3b4941)
  fanlight(f,x,y+H,z,b,r,0x5c5140)
  arc(f,x,y+H,.186,b,r,.339,.257,light,18)
  for(const s of S)f.box(x+s*(b/2+.171),y+H/2,.131,.342,H,.276,light)
}
function sanitaryPortal(f,p,top){
  const x=p.centre,y=f.grade(x)
  // Preserve each distinct jamb and the displaced pieces of the cornice.
  const patches=[
    [6.678,1.362,[393,212,453,211,488,660,408,674]],
    [14.77,1.422,[837,126,902,114,956,639,859,646]],
    [16.971,.997,[991,174,1058,159,1111,604,1042,608]]]
  for(const [i,[a,b,quad]] of patches.entries()){
    const d=i===2?.291:.357
    f.box(a,(top+y)/2,d/2,b,top-y,d,old)
    surface(f,photo('portal',quad),a,y+.332,d+.011,b-.023,top-y-.668,(s,t)=>.023*Math.sin(s*16)*Math.sin(t*33))
    f.box(a,top-.23,d*.672,b+.227,.436,d*1.345,stone)
    f.box(a,top-.079,d*.711,b+.364,.165,d*1.499,light)
    f.box(a,y+.381,d*.521,b+.102,.797,d*1.072,old)
  }
  crown(f,0,5.688,top-.812,.304)
  crown(f,5.871,15.696,top,.374)
  f.box(15.114,top+.182,-.189,1.677,.39,1.571,old)
  for(const a of [1.42,4.12]){
    f.box(a,top-3.042,.092,1.064,1.812,.153,0x514638)
    surface(f,photo('portal',a<3?[147,351,180,342,176,436,144,440]:[249,328,290,315,285,416,258,427]),a,top-3.96,.182,1.062,1.812)
    for(const s of S)f.box(a+s*.624,top-3.172,.134,.204,2.359,.291,stone)
    f.box(a,top-2.06,.199,1.521,.216,.376,light)
  }
  f.box(2.834,top-4.487,.172,5.509,.317,.418,old)
  for(const a of [.614,2.321,4.788])f.box(a,top-4.83,.234,.364,.439,.53,old,0,.247)
  for(const s of S)f.box(x+s*2.579,(top+y)/2-1.446,.079,.372,top-y-2.929,.173,old)
  f.box(x,top-3.656,.146,5.577,.305,.311,stone)
  f.box(x,top-3.41,.198,5.924,.217,.468,old)
  // A separate curved backing behind the tablet, on its own plane.
  const spring=top-3.228
  arc(f,x,spring,.142,5.077,2.133,.521,.265,old,21)
  arc(f,x,spring,.216,4.676,1.967,.196,.321,stone,21)
  f.box(x,spring+.889,.213,1.797,1.495,.482,light)
  surface(f,photo('portal',[591,229,669,218,673,281,600,293]),x,spring+.274,.468,1.373,1.092)
  for(const s of S){
    f.box(x+s*.837,spring+.904,.416,.218,1.469,.158,old)
    f.box(x,spring+.902+s*.688,.37,1.937,.207,.257,old)
  }
  f.box(x,top-3.988,.268,.267,.226,.473,0xb6b1a4)
  f.bar(x,top-4.047,.518,.184,.119,.066,ivory)
  f.box(15.204,y+.817,.37,.503,.512,.098,0x443e31)
  f.bar(15.204,y+.827,.451,.382,.358,.085,0x485045)
  annaWire(f,[[15.348,y+.725,.462],[15.783,y+.143,.304],[16.581,y+.095,.215],[16.955,y+1.568,.266]],.023,lead)
}
