import * as T from 'three'
import {surface,glass} from './storefront.js'
import {annaFrame} from './annaStreet.js'
import {shopText} from './melitaShops.js'
import {cadenaCuts,jasonsCuts} from './gangBlock.js'
import {arc,pier,pediment,proof,crown,sash} from './merchantsStone.js'

const pair=proof('doubles',419,562),blue=proof('fred',454,606),sage=proof('sage',373,500)
const luciano=proof('luciano',532,354),red=proof('red',480,358)
const old=proof('corner',341,511),metal=proof('jewellery',446,297),name=proof('jasons',470,313)
const centre=proof('centre',267,455),market=proof('market',569,426),turn=proof('turn',320,480)
const sides=[-1,1],cream=0xe4dfcd,iron=0x292824,stone='stone',light='light',green=0x274738
const french=sage([132,315,174,305,178,386,133,396]),attic=sage([242,144,272,127,281,214,249,224])
const greenGlazing=turn([64,172,104,149,104,205,64,225])
const mahogany=red([93,247,137,215,138,285,93,305])
const writing=['FRED PERRY','JOSEPH  BUSUTTIL','ANGLO MALTESE','MELA TA','KIKO   MILANO',
  'T E L E P H O N E','202  JEWELLERY','LA BOTTEGA','ZITTI','W. & J. COPPINI & CO.',
  'FINANCIAL SERVICES','ĊETTINA','THAT’S AMORE','Mics & Co.','LA PIRA','Eyla','223','21','36','ST LUCIA STREET']
function sign(w,f,x,y,d,b,h,key){
  const mat='merchants-lettering'
  if(!w.mats[mat]){
    const c=document.createElement('canvas');c.width=1536;c.height=writing.length*128
    const ctx=c.getContext('2d')
    ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle='#fff4d8'
    writing.forEach((text,i)=>{
      ctx.font=(i===15?'italic ':i===4?'500 ':'bold ')+'94px '+([0,4,6,16,17,18].includes(i)?'Arial':'Georgia')
      ctx.fillText(text,768,64+i*128,1504)
    })
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats[mat]=new T.MeshStandardMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide})
  }
  const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
  for(let j=0;j<4;j++)uv.setY(j,1-(key+1-uv.getY(j))/writing.length)
  f.solid(x,y,d,g,mat)
}
export function rail(f,u,y,b,h,paint=iron,d=.665,curve=0,brackets=true){
  const n=Math.ceil(b/.155)
  f.box(u,y-.086,d/2,b+.204,.174,d+.137,light)
  f.box(u,y-.234,d/2,b+.116,.115,d+.071,stone)
  for(let k=0;k<=n;k++){
    const x=u+b*(k/n-.5),z=d+curve*Math.sin(Math.PI*k/n)
    f.column(x,y+h*.482,z,.013,.019,h,paint,6)
    if(k%2===0)f.ball(x,y+h*.769,z,.034,.058,.039,paint)
    for(const a of [.064,.762,.95])f.box(x,y+h*a,z,b/n+.025,.034,.041,paint)
  }
  for(const s of sides){
    for(const a of [.064,.762,.95])f.box(u+s*b*.5,y+h*a,d*.5,.038,.034,d,paint)
    for(let k=0;k<5;k++)f.box(u+s*b*.5,y+h*.5,d*k/5,.021,h,.026,paint)
    if(brackets)f.box(u+s*b*.303,y-.444,.245,.179,.589,.262,stone,0,-.571)
  }
}
export function timber(w,f,x,y,b,h,paint,sample,n=4,d=1){
  f.box(x,y+h/2,d*.47,b,h,d*.94,paint)
  surface(f,sample,x,y,d,b,h)
  glass(w,f,x,y+h*.365,d+.014,b-.068,h*.538)
  for(const s of sides){
    f.box(x+s*b*.5,y+h*.5,d*.5,.106,h,d+.06,paint)
    f.box(x+s*(b*.5+.061),y+h*.637,d*.513,.019,h*.516,d*.804,'glass')
    for(const t of [.079,.47,.92])f.box(x+s*(b*.5+.073),y+h*.5,d*t,.066,h,.053,paint)
    for(const t of [.073,.322,.89])f.box(x+s*(b*.5+.068),y+h*t,d*.5,.073,.053,d,paint)
  }
  for(let k=0;k<=n;k++)f.box(x+b*(k/n-.5),y+.516*h,d+.036,.067,h,.069,paint)
  for(const t of [.021,.324,.368,.903,.963])f.box(x,y+h*t,d+.041,b+.173,.071,.089,paint)
  for(const [a,t,r,mat] of [[-.211,.155,.19,stone],[-.087,.114,.108,light],[.014,.089,.105,paint],
    [h,.139,.163,paint],[h+.106,.076,.306,paint],[h+.169,.059,.352,0x514f42]])
    f.box(x,y+a,d*.5,b+r,t,d+r*.729,mat)
  const num=Math.max(3,Math.round(b/1.21)+1)
  for(let i=0;i<num;i++){
    const u=x+(b-.469)*(i/(num-1)-.5)
    for(const [k,z,m,l] of [[.332,.465,.303,.92],[.519,.325,.252,.667],[.73,.203,.222,.405],[.869,.136,.148,.267]])
      f.box(u,y-k,z*d,m,.213,l*d,k===.519?light:stone)
    f.column(u,y-.571,d*.66,.121,.12,.311,light,10)
  }
}
function redBox(w,f,x,y){
  const r=0x9e1f25,z=.708
  w.block(...f.at(x,z),.968,.962,f.yaw)
  f.box(x,y+1.115,z,.876,2.408,.876,0x392d2e)
  for(const s of sides)for(const t of sides)f.box(x+s*.438,y+1.164,z+t*.435,.079,2.455,.081,r)
  for(const [a,h,b,col] of [[-.017,.163,1,0x383533],[.131,.194,.961,r],[2.137,.137,.938,r],
    [2.302,.183,.947,r],[2.413,.074,1.023,r]])f.box(x,y+a,z,b,h,b,col)
  f.ball(x,y+2.398,z,.568,.213,.543,r,16)
  for(let i=-1;i<=1;i++){
    const b=i===0?1:0,c=i===0?0:i
    const pane=(u,h,m,t,d,col)=>f.box(x+u*b+d*c,y+h,z+u*c+d*b,b?m:.034,t,b?.034:m,col)
    pane(0,1.151,.816,1.87,.449,'glass')
    pane(0,2.281,.751,.114,.487,0x222d3c)
    for(const k of [-.384,-.212,.212,.384])pane(k,1.156,.032,1.895,.474,r)
    for(let j=0;j<9;j++)pane(0,.238+j*.231,.84,.029,.481,r)
  }
  sign(w,f,x,y+2.281,z+.508,.993,.112,5)
  f.box(x+.315,y+1.046,z+.506,.027,.257,.043,0xb2a587)
}
export const merchantCases=[[10.786,4.346,1.916,3.489],[20.303,3.156,1.523,3.815],[33.618,2.977,1.12,3.335],
  [41.044,3.054,1.286,3.308],[63.7,4.712,1.719,3.618]]
function vitrine(w,f,x,b,key,paint,sample='mannequins',cases=null){
  const y=f.grade(x),d=cases?.[2]??-.043,h=cases?.[3]??3.282
  const glassB=b*.727,centre=x-b*.132,front=.087
  f.box(x,y+h*.5,-d-.003,b+.018,h,.073,0x231f1c)
  surface(f,sample,centre,y+.283,-d+.057,glassB,h-.49)
  surface(f,key===2?'cafe':'entry',x+b*.355,y+.037,-d+.067,b*.257,h-.162)
  for(const s of sides){
    f.box(x+s*(b/2+.078),y+h*.5,.109,.232,h+.124,.299,paint)
    if(d>0)f.box(x+s*(b/2-.026),y+h*.5,-d*.5,.066,h,d,paint)
  }
  f.box(centre,y+.101,front,glassB+.041,.359,.274,paint)
  f.box(x+b*.232,y+h*.5,front,.099,h,.177,paint)
  glass(w,f,centre,y+.223,.148,glassB,h-.205)
  if(d>0){
    // An open entry beside a deep window. The glass and the jambs
    // stay at the building line even where the rear wall is set back.
    // The narrow fin is near the doorway, so it never obscures the
    // display when looking along the street from the telephone kiosk.
    f.box(x+b*.227,y+h/2,-.117,.064,h,.28,paint)
    f.box(x+b*.227,y+h/2,-d+.187,.064,h,.35,paint)
    glass(w,f,x+b*.358,y+.04,-d+.131,b*.252,h-.15)
    f.box(centre,y+.182,-d/2,glassB,.164,d,cream)
    for(let k=0;k<4;k++){
      const u=centre+(k/3-.5)*glassB*.806
      f.ball(u,y+h-.154,-.471,.082,.067,.09,0xffeab6)
    }
  }
  f.box(x,y+h+.246,.123,b+.442,.59,.27,paint)
  f.box(x,y+h+.58,.168,b+.532,.089,.377,paint)
  if(key!==null)sign(w,f,x,y+h+.216,.282,b+.214,.312,key)
}
function pairedDoors(w,f){
  const g=f.grade(3.137)
  const photos=[pair([107,358,191,358,191,549,106,549]),pair([224,360,301,360,306,551,229,551])]
  for(let i=0;i<2;i++){
    const x=1.886+2.338*i
    surface(f,photos[i],x,g-.061,.032,1.942,4.051,null,1.026)
    for(let k=0;k<8;k++)for(const s of sides)f.box(x+s*1.168,g+k*.424+.121,.128,.38,.401,.283,'dark')
    arc(f,x,g+2.968,.165,1.951,1.026,.214,.352,'dark')
    for(const [a,p] of [[4.979,pair([127,177,183,178,182,298,125,304])],[9.082,pair([136,25,179,25,180,100,136,100])]]){
      sash(f,x,g+a,1.337,2.812,p)
      arc(f,x,g+a+2.259,.137,1.457,.643,.129,.293,light)
      for(const s of sides)pier(f,x+s*.944,g+a,2.446,.264,.164)
      if(a<6)rail(f,x,g+a,1.852,.97,iron,.56,.232)
    }
  }
  for(const s of sides){
    const x=3.052+s*2.621
    for(let j=0;j<11;j++)f.box(x,g+.138+j*.408,.127,.793,.38,.241,'dark')
    for(const h of [6.871,11.051]){
      f.box(x,g+h,.072,.68,3.576,.187,stone)
      const rosette=new T.CircleGeometry(.346,28)
      const uv=rosette.attributes.uv
      for(let i=0;i<uv.count;i++)uv.setXY(i,(326+32*uv.getX(i))/419,1-(221-36*uv.getY(i))/562)
      f.solid(x,g+h,.184,rosette,'mc-doubles')
      f.solid(x,g+h,.183,new T.TorusGeometry(.342,.035,5,24),light)
      f.ball(x,g+h,.209,.046,.046,.041,light)
    }
  }
  rail(f,3.052,g+9.121,4.15,.877)
  for(const h of [4.844,9.045,12.996])crown(f,0,6.21,g+h,.338)
}
export function fredPerry(w,f,roof){
  // The single shell meets the taller block of St John’s Square on
  // the far right. Back the upper shops up to their own cornice.
  const height=16.981
  f.box((f.L-4.302)*.5,(roof+height)*.5,-3.642,f.L-4.302,height-roof,7.284,stone)
  roof=height
  pairedDoors(w,f)
  const y=f.grade(10.786),paint=0x1a2244
  // Address 223 retains the entrance beside the telephone box, then
  // the deep navy display, the white balconettes and the olive gallery.
  const door=blue([114,451,161,445,161,568,115,578])
  surface(f,door,7.573,y+.087,.076,1.422,3.605)
  f.box(7.573,y+3.815,.166,1.978,.172,.367,stone)
  redBox(w,f,6.448,f.grade(6.448))
  vitrine(w,f,10.786,4.346,0,paint,blue([217,455,278,453,281,534,220,545]),merchantCases[0])
  f.box(8.902,y+3.539,.143,.492,.558,.632,paint)
  sign(w,f,8.902,y+3.54,.47,1.343,.177,16)
  for(const [i,u] of [7.823,10.355,12.982].entries()){
    sash(f,u,y+4.37,1.427,2.697,french)
    rail(f,u,y+4.36,1.71,.962,cream,.387,i===1?.174:.023,false)
    arc(f,u,y+6.689,.171,1.742,.436,.13,.37,stone)
    if(i!==1)sash(f,u,y+8.464,1.326,2.914,attic)
    pediment(f,u,y+11.601,1.929,.471,i!==1)
  }
  timber(w,f,10.37,y+8.37,3.381,2.99,0x4a4934,sage([87,190,200,150,207,249,83,271]))
  for(const u of [6.236,14.426])pier(f,u,y+4.128,8.923,.452,.285)
  crown(f,6.21,14.614,y+4.363,.484)
  crown(f,6.21,14.614,y+13.468,.664)
  const amber=blue([377,213,419,230,421,278,377,258]),ochre=0xad814c
  for(const [j,x] of [16.674,20.303,24.01].entries()){
    sash(f,x,y+4.676,1.458,3.184,'green')
    if(j!==1)timber(w,f,x,y+4.321,2.587,2.773,ochre,amber)
    else{
      vitrine(w,f,x,3.156,null,0x373936,'fashion',merchantCases[1])
      surface(f,blue([365,423,393,423,394,449,368,452]),x,f.grade(x)+3.357,.297,1.986,1.541)
    }
    if(j!==1){
      vitrine(w,f,x,2.374,null,0x384536,j===2?'archway':'fashion')
      sash(f,x,y+8.317,1.263,2.751,attic)
    }
    pediment(f,x,y+11.402,2.405,.616,j!==1)
  }
  timber(w,f,20.303,y+8.194,3.724,2.862,ochre,amber,5)
  crown(f,14.615,25.882,y+13.238,.563)
  const shops=[[28.345,'oak',null,0x715139],[33.618,'lace',1,0x644434],[37.546,'verdigris',null,green],
    [41.044,'cafe',2,0x613729],[44.874,'pastizzi',3,green],[49.146,'rings',null,iron],
    [54.221,'entry',null,0x513028],[58.835,'grille',null,0x706a56],[63.7,'fashion',4,iron],
    [68.884,'mannequins',null,iron],[73.048,'oak',null,green]]
  const parcels=[[25.882,39.219,7.414],[39.219,51.576,7.261],[51.576,61.09,7.104],[61.09,f.L,6.987]]
  for(const [l,r,floor] of parcels){
    crown(f,l,r,floor-.053,.286)
    crown(f,l,r,roof,.454)
    for(const [j,[x,shop,key,tint]] of shops.filter(([x])=>x>=l&&x<r).entries()){
      const bay=merchantCases.find(([u])=>x===u)
      vitrine(w,f,x,bay?.[1]??2.58,key,tint,shop,bay)
      for(let i=0;i<2;i++){
        const h=floor+i*3.97
        sash(f,x,h,1.368,2.721,i?attic:french)
        if(i===0&&j===1)timber(w,f,x,h,3.275,2.892,l<50?green:0x683e32,l<50?greenGlazing:mahogany)
        else if(i===0)rail(f,x,h,1.746,.879,iron,.493)
        if(!i)pediment(f,x,h+2.977,1.914,.407,j===1)
      }
    }
  }
}

// The high gallery turns onto St Lucia above the Azzopardi casing.
// Its curved portion belongs to the other elevation (luciaEast). The two
// shuttered shops here face Merchants, with the small one on the right.
export function jasons(w,f){
  const y=f.grade(3.19),paint=0x662838,trim=0x401a26
  const [main,small]=jasonsCuts
  for(const [i,[,b,d,h]]of [main,small].entries()){
    const x=i?4.887:2.488,g=f.grade(x)
    f.box(x,g+.036,-d/2,b,.109,d+.11,'dark')
    surface(f,name([39,204,155,203,155,310,32,311]),x,g+.077,-d+.077,b,h-.091)
    for(const s of sides)f.box(x+s*b/2,g+1.54,.096,.088,3.138,.171,0x534d47)
    for(let k=1;k<22;k++)f.box(x,g+.137*k,-d+.094,b,.014,.015,0x544e46)
  }
  f.box(3.25,y+3.398,.139,4.866,1.117,.236,0x4f4740)
  surface(f,metal([41,49,257,49,257,220,39,219]),4.872,y+2.854,.267,1.433,1.145)
  surface(f,name([22,80,284,90,288,198,22,197]),2.478,y+2.854,.27,3.358,1.145)
  surface(f,metal([294,142,382,142,383,179,295,181]),5.953,y+2.84,.157,.612,.269)
  for(const h of [2.85,3.038,4.023])f.box(3.193,y+h,.224,4.843,.058,.164,0x70634f)
  for(let k=0;k<19;k++)f.box(5.94,y+.303+k*.54,.091,.683,.522,.169,light)
  const lights=old([72,126,146,116,145,152,72,165])
  const panel=old([66,202,103,195,102,233,65,238])
  // Two main floors above the low transom. The lower room sits on a
  // pair of stone scrolls. The curved case above it spans both shops.
  timber(w,f,2.641,8.035,2.27,2.953,paint,panel,3,.796)
  const c=2.641
  f.box(c,6.12,.073,1.216,1.536,.179,0x33312a)
  for(let j=-3;j<=3;j++)f.box(c+.16*j,6.112,.183,.019,1.496,.021,iron)
  for(const s of sides){
    f.box(c+.708*s,6.114,.18,.183,1.537,.361,light)
    f.column(c+.865*s,7.303,.562,.246,.203,.652,light,16)
    f.solid(c+.865*s,7.524,.778,new T.TorusGeometry(.155,.061,6,18),stone)
  }
  timber(w,f,3.429,12.326,5.736,2.863,paint,lights,7,1.065)
  for(const h of [12.478,13.117,15.268])f.box(3.419,h,1.103,5.781,.053,.137,trim)
  pediment(f,2.641,15.585,2.63,.771,false)
  for(const h of [18.584,18.911,19.135])f.box(3.147,h,.209,6.297,.129,.476,light)
  crown(f,0,f.L,19.94,.355)
}

function cadena(w,face){
  const f=annaFrame(w,face),green=0x23483d,blue=0x21588c,white=0xeae5d9
  for(const [i,[x,b,d,h]]of cadenaCuts.entries()){
    const y=f.grade(x),c=i?blue:green
    f.box(x,y+.061,-d/2,b,.137,d+.164,0x453f37)
    f.box(x,y+h*.5,-d+.013,b,h,.093,0x2e2723)
    surface(f,i?'mannequins':'cafe',x,y+.147,.078-d,b-.044,h-.203)
    for(const s of sides){
      f.box(x+s*(b/2-.026),y+h/2,-d/2,.061,h,d,light)
      f.box(x+s*(b/2+.098),y+h/2,.112,.233,h,.216,c)
      for(const u of [-.069,0,.069])f.bar(x+s*(b/2+.098)+u,y+h*.6,.227,.015,h*.76,.017,white)
    }
    f.box(x,y+.052,.084,b+.332,.127,.192,0x343333)
    f.box(x,y+h+.29,.137,b+.519,.671,.296,c)
    f.box(x,y+h+.669,.157,b+.533,.086,.367,c)
    if(!i){
      f.box(x+.711,y+1.177,-1.269,.712,2.074,.637,0x722925)
      f.box(x+.711,y+1.129,-.943,.627,1.847,.057,0x302d28)
      for(let j=0;j<5;j++){
        const v=y+.311+j*.349
        f.bar(x+.711,v,-.922,.647,.029,.227,0xc7c9bf)
        for(let k=0;k<6;k++){
          const u=x+.464+k*.1
          f.column(u,v+.115,-.869,.039,.038,.197,j%2?0x3d6044:0x4f2f1b,7)
          f.column(u,v+.121,-.869,.041,.042,.093,[0x9c3123,0xe6c35a,0x557452][(k+j)%3],7)
          f.column(u,v+.237,-.869,.014,.029,.063,0x344935,7)
        }
      }
      f.box(x-.913,y+.604,-1.569,.513,1.094,1.558,0x67472d)
      f.box(x-.913,y+1.183,-1.569,.617,.075,1.622,0xdacfbc)
      f.box(x+1.696,y+1.874,.145,.584,2.41,.275,0x292923)
      for(const [j,label]of ['RABBIT','PASTA','PIZZA','BURGERS','RISOTTO','PLATTERS','SALADS','DESSERTS'].entries())
        shopText(f,x+1.696,y+2.799-j*.247,.289,.465,.146,label,'#f5eadc')
      shopText(f,x,y+h+.265,.296,1.907,.526,'Cadena','#fff5e1',null,'italic bold 1em Georgia')
    }else{
      f.box(x,y+h+.236,.311,b-.062,.451,.072,white)
      shopText(f,x,y+h+.24,.355,1.494,.336,'BLUE SHOP','#2a6180')
      for(const side of sides){
        const u=x+side*.638
        surface(f,side===1?'mannequins':'cards',u,y+.26,-.691,.578,2.628)
        glass(w,f,u,y+.316,.122,.568,2.546)
        f.box(u,y+.221,.144,.61,.273,.182,blue)
        for(const s of sides)f.box(u+s*.304,y+1.59,.139,.059,3.083,.119,white)
      }
    }
  }
  // The continuous scalloped valance and quiet upper wall appear above
  // both shops in the photographs looking back from the dining terrace.
  const h=f.grade(3)+3.925
  f.box(3.39,h,.532,5.819,.076,.991,white,0,.154)
  for(let j=0;j<38;j++)f.ball(.55+.154*j,h-.119,1.015,.092,.066,.039,white)
  for(const [x,b] of [[1.486,1.106],[4.603,1.241]]){
    for(const H of [5.136,9.297]){
      sash(f,x,H,b,2.302,attic,0x736951)
      for(const s of sides){
        f.box(x+s*b*.81,H+1.15,.133,b*.474,2.32,.123,0x9e9178)
        for(let j=0;j<26;j++)f.bar(x+s*b*.81,H+.116+j*.083,.209,b*.38,.026,.034,0x726756)
      }
      f.box(x,H+2.608,.179,b+.563,.211,.378,light)
    }
  }
  rail(f,4.59,5.084,2.33,.931,iron,.682)
  crown(f,0,6.297,13.55,.33)
  f.finish()
}
export function lucianoCorner(w,f,roof){
  cadena(w,f)
  const fronts=old([72,126,146,116,145,152,72,165])
  const russian=18.372,g=f.grade(russian)
  surface(f,centre([51,164,204,159,209,409,51,413]),russian,g+.118,.041,1.917,3.073)
  surface(f,centre([24,107,249,106,246,133,26,133]),russian,g+3.352,.16,2.731,.333)
  surface(f,centre([108,2,162,2,163,62,109,62]),russian,g+4.224,.098,.683,.76)
  for(const s of sides)pier(f,russian+s*1.117,g,3.296,.338,.219)
  crown(f,russian-1.587,russian+1.587,g+4.124,.423)
  for(const h of [.285,1.556])f.box(russian-.424,g+h,.194,.973,.038,.037,0xa58d63)
  for(let k=0;k<=6;k++)f.box(russian-.893+.152*k,g+.919,.194,.017,1.278,.02,0xa58d63)
  const lower=[[8.267,'archway',null,0x785432],[11.976,'enoteca',14,green],[15.225,'oak',null,0x472d23],
    [22.673,'roller',null,0x57473b],[26.52,'entry',null,green],[30.382,'gold',null,iron],[34.382,'fashion',13,iron],
    [38.55,'verdigris',null,green],[42.683,'cafe',12,0x6d332d],[46.32,'oak',null,0x52402f],[50.348,'rings',null,iron],
    [54.421,'entry',null,0x493027],[58.226,'pastizzi',11,0x762822],[62.371,'green',null,green]]
  for(const [x,s,k,p] of lower)vitrine(w,f,x,2.512,k,p,s)
  for(const [l,r,n,k,p] of [[6.297,13.97,2,1,green],[13.97,24.786,3,0,iron],[24.786,36.323,3,2,0x614432],
    [36.323,48.182,3,1,green],[48.182,56.218,2,-1,iron],[56.218,64.325,2,0,green]]){
    const level=f.grade((l+r)/2)+5.391
    crown(f,l,r,roof,.552)
    for(let i=0;i<n;i++){
      const u=l+(r-l)*(i+.5)/n
      for(let j=0;j<3;j++){
        const h=level+j*3.583
        sash(f,u,h,1.526,j===2?1.929:2.598,j===2?attic:french,p)
        if(j===1&&i===k)timber(w,f,u,h,3.325,2.68,p,p===green?greenGlazing:fronts)
        if(j===0&&(k===-1||i===k||i===1))rail(f,u,h,2.295,.912,iron,.649,.119)
        if(j===0||j===1&&i!==k)pediment(f,u,h+2.842,2.053,.408,(j+i)%2===1)
      }
    }
  }
  const base=f.grade(71),redPaint=0x702e26
  // Restaurant, arched pasticceria, hotel door at 21, jeweller shutter.
  for(const [x,b,h,q] of [[66.751,4.221,3.314,[16,145,184,144,184,279,17,279]],
    [70.926,2.419,3.279,[223,127,304,126,303,238,221,238]],
    [73.684,1.307,2.923,[345,163,385,164,385,270,347,269]],
    [76.867,3.908,3.341,[399,145,531,145,531,274,399,274]]]){
    surface(f,luciano(q),x,base+.041,.065,b,h)
    for(const s of sides)f.box(x+s*b/2,base+h/2,.117,.121,h,.244,x===70.926?stone:redPaint)
    if(x<73)glass(w,f,x,base+.218,.125,b-.179,h-.736)
    f.box(x,base+h+.081,.127,b+.296,.184,.378,stone)
  }
  f.box(73.664,base+3.351,.162,.393,.249,.062,0x1a446a)
  sign(w,f,73.67,base+3.352,.202,1.004,.19,17)
  arc(f,70.926,base+2.416,.189,2.523,.949,.267,.38,light)
  for(const k of [66.74,70.898,74.419,77.899]){
    sash(f,k,base+4.974,1.376,2.073,red([217,105,234,93,233,140,216,146]),redPaint)
    sash(f,k,base+8.676,1.523,2.694,attic,redPaint)
    pediment(f,k,base+11.718,2.034,.394,true)
    if(k>73)rail(f,k,base+4.979,3.409,1.042,cream,.961)
  }
  timber(w,f,70.879,base+4.937,4.482,2.989,redPaint,mahogany,5)
  for(let j=0;j<25;j++)f.box(f.L-.342,base+.228+j*.532,.111,.685,.502,.274,light)
  crown(f,64.325,f.L,roof,.644)
}
export function stLucia(w,f,roof){
  const sh=0x435c47,y=f.grade(3.776)
  const upper=turn([223,129,319,164,318,225,223,191])
  f.box(.758,y+2.013,.105,1.36,4.131,.192,sh)
  surface(f,turn([175,249,226,255,225,365,176,362]),.752,y+1.234,.213,1.292,2.812)
  surface(f,turn([232,284,315,290,315,394,236,403]),3.386,y+.069,.093,3.531,3.781)
  for(const k of [1.569,5.201])f.box(k,y+1.913,.145,.141,3.881,.223,0x572b35)
  f.box(3.384,y+3.563,.176,3.655,.757,.27,0x4c212d)
  sign(w,f,3.384,y+3.563,.322,4.167,.463,15)
  for(const [x,key,item] of [[7.763,6,'rings'],[12.112,null,'jeweller'],[16.862,null,'green'],[21.148,null,'cafe'],
    [24.838,7,'enoteca'],[28.472,null,'archway'],[32.235,8,'cafe']])vitrine(w,f,x,2.854,key,key===8?green:iron,item)
  for(let i=0;i<9;i++){
    const u=3.321+i*3.629,h=f.grade(u)+6.412
    sash(f,u,h,1.486,2.764,french)
    if(i===0||i===3||i===6)timber(w,f,u,h,4.183,2.964,sh,i===0?upper:greenGlazing,5)
    else rail(f,u,h,1.861,.911,iron,.509)
    sash(f,u,h+4.214,1.376,2.79,attic)
    pediment(f,u,h+7.273,1.994,.564,i%2===1)
  }
  crown(f,0,34.065,roof,.523)
}
export function coppini(w,f,roof){
  const y=f.grade(7.219),b=0x47312a
  for(const [x,key,sample] of [[2.471,null,'entry'],[7.294,9,'jeweller'],[11.372,null,'roller'],[15.491,null,'roller'],
    [19.427,null,'fashion'],[23.589,null,'green'],[27.474,null,'rings'],[31.745,null,'enoteca']]){
    vitrine(w,f,x,2.904,key,b,sample)
    const h=f.grade(x)+5.547
    sash(f,x,h,1.394,2.686,attic)
    if(x===7.294||x===19.427||x===31.745)
      timber(w,f,x,h,3.802,2.729,0x6e604e,market([406,159,439,138,439,181,405,203]))
    else rail(f,x,h,1.845,.981,iron)
    if(h+5.04<roof)sash(f,x,h+3.817,1.36,Math.min(2.462,roof-h-4.764),french)
  }
  f.box(7.266,y+3.212,.171,3.733,.343,.202,b)
  sign(w,f,7.266,y+3.211,.295,3.503,.213,10)
  surface(f,market([0,117,101,183,97,220,0,160]),7.328,y+3.468,.277,3.401,.894)
  f.box(14.428,y+4.412,.971,.083,.097,1.948,iron)
  for(const s of sides)f.column(14.428,y+4.274,1.101+s*.632,.022,.021,.354,iron,6)
  const board=market([160,169,210,173,210,199,159,197])
  f.box(14.428,y+3.861,1.067,.094,.659,1.684,0x48475b)
  for(const s of sides){
    const trans={solid:(v,h,d,g,m)=>f.solid(14.428+s*.059,h,1.067,g.rotateY(s*Math.PI/2),m)}
    surface(trans,board,0,y+3.551,0,1.638,.619)
  }
  crown(f,0,f.L,roof)
}

const lane=q=>['lb-lane',680,1020,q]
const slate=lane([5,248,86,292,86,383,6,343])
const walnut=lane([189,429,228,445,228,511,187,496])
const honey=lane([230,354,262,376,262,437,228,414])
function bistrotTable(w,f,u,depth,y,closed){
  const wood=0x584231,aluminium=0xaba898
  f.box(u,y+.737,depth,1.023,.067,.676,wood)
  f.column(u,y+.354,depth,.043,.056,.716,iron)
  f.box(u,y+.018,depth,.531,.086,.408,iron)
  w.block(...f.at(u,depth),1.067,.736,f.yaw,.81)
  for(const s of sides){
    const x=u+s*.733
    f.box(x,y+.452,depth,.438,.046,.426,0x373838)
    for(const z of [depth-.192,depth+.192]){
      for(const a of sides)f.box(x,y+.239,z,.031,.614,.027,aluminium,a*.694)
      f.box(x+s*.215,y+.613,z,.026,.668,.029,aluminium,-s*.142)
    }
    for(const k of [.632,.748,.864])f.box(x+s*(.229+(k-.72)*.182),y+k,depth,.036,.078,.449,aluminium)
    w.block(...f.at(x,depth),.514,.479,f.yaw,.96)
    f.column(u+s*.316,y+.802,depth,.076,.057,.079,cream,9)
    f.column(u+s*.316,y+.846,depth,.059,.064,.011,wood)
  }
  f.column(u,y+1.449,depth,.024,.034,2.911,iron,8)
  if(closed){
    f.column(u,y+2.028,depth,.04,.172,1.657,0x273041,12)
    f.column(u,y+1.809,depth,.115,.124,.053,0x696862,10)
  }else{
    f.column(u,y+2.685,depth,.065,1.315,.477,cream,8)
    f.column(u,y+2.413,depth,1.316,1.316,.111,0xdacfba,8)
  }
  f.ball(u,y+2.934,depth,.044,.068,.044,iron)
}
export function archbishop(w,f){
  // Looking past the bakery along the side of the palace. The sequence
  // of balconies is visible in the 2017 frame, their spacing is estimated.
  const bays=[7.777,11.071,14.721,18.063,21.694,25.413,28.944,32.351,35.574,39.677,43.997]
  const levels=[[5.967,12.942,10.423],[12.942,23.579,11.738],[23.579,34.126,10.817],[34.126,f.L,9.492]]
  for(const [l,r,h] of levels){
    if(h>9.4)f.box((l+r)/2,(h+9.4)*.5,-2.019,r-l,h-9.4,4.038,stone)
    crown(f,l,r,h,.497)
    for(const x of [l+.142,r-.142])f.box(x,(h+3.238)/2,.038,.274,h-4.01,.156,light)
  }
  for(const [i,x] of bays.entries()){
    const ground=f.grade(x),base=ground+3.868
    const cafe=i===0||i===3||i===5||i===9||i===10
    const color=i<2?0x383b3c:i<5?0x745437:i<8?0x5d4738:0x404336
    const b=cafe?2.757:1.682
    surface(f,cafe?(i===0?lane([23,564,88,572,86,653,20,662]):(i%2?'enoteca':'cafe')):(i%2?'green':'oak'),x,ground+.041,.093,b,2.886)
    arc(f,x,ground+2.533,.151,b+.078,.601,.194,.333,light)
    for(const s of sides)pier(f,x+s*(b/2+.103),ground,2.628,.224,.198)
    if(cafe){
      f.box(x,ground+3.282,.797,b+.193,.064,1.609,0xead9ae,0,.225)
      f.box(x,ground+3.016,1.538,b+.243,.176,.091,cream)
      surface(f,lane([105,559,128,564,126,602,104,598]),x-b*.451,ground+1.373,.251,.512,.864)
      glass(w,f,x,ground+.163,.139,b-.22,2.193)
    }
    for(let j=0;j<2;j++){
      const floor=base+3.322*j
      const open=j===0?[1,4,5,8].includes(i):[1,3,6,8,10].includes(i)
      const photo=i<2?slate:i<5?(j?honey:walnut):i===7?greenGlazing:walnut
      if(open){
        sash(f,x,floor,1.429,2.439,french,color)
        rail(f,x,floor,1.679,.921,i===1?cream:iron,.47,.095)
      }else timber(w,f,x,floor,2.738,2.462,j&&i>=2&&i<5?0xba9963:color,photo,4,.776)
    }
    if(i>=2&&i<5)sash(f,x,base+6.654,1.121,1.413,attic)
  }
  for(const [i,u] of [10.83,15.443,20.376,25.321,29.41,34.123,39.831].entries()){
    const d=1.478
    bistrotTable(w,f,u,d,w.ground(...f.at(u,d)),i===0||i===1||i===4)
  }
  // Small festoon lamps strung over the lane. Keep the dip in each run
  // independent of the grade beneath it.
  for(const u of [9.832,20.331,32.884]){
    const drop=v=>5.973-.592*Math.sin(Math.PI*v)
    const pts=Array.from({length:15},(_,i)=>new T.Vector3(0,drop(i/14),i/14*5.67))
    f.solid(u,0,0,new T.TubeGeometry(new T.CatmullRomCurve3(pts),20,.011,4,false),iron)
    for(let j=0;j<5;j++){
      const t=(j+.5)/5
      f.column(u,drop(t)-.074,5.67*t,.022,.049,.157,iron,6)
      f.ball(u,drop(t)-.185,5.67*t,.063,.09,.061,cream)
    }
  }
}
