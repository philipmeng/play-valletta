import * as T from 'three'
import {surface,glass} from './storefront.js'
import {annaFrame,annaWire} from './annaStreet.js'
import {sprigs} from './gardens.js'
import {streetTrees} from './lowerBarrakka.js'

// Stand on the Savoy side of Republic. The drawing runs from the
// Pius V end towards the red postbox, then turns into St John's Square.
// Positions are measured on the original, unsplit OSM edges.
const idJohn=33504671
const cosmetics=[3.128,2.846,4.297,3.432],photographic=[6.754,2.024,1.741,3.218]
const displayL=[10.498,2.362,2.241,3.057],menswear=[13.634,2.176,3.268,3.067],
  displayR=[16.793,2.476,2.362,3.079],sideGlass=[3.742,2.486,2.148,3.257]
const restaurant=[8.052,2.321,2.98,3.088],pass=[11.526,2.153,2.089,2.891],
  narrow=[14.947,.959,.69,2.144],churchDoor=[20.054,1.264,.91,2.981]
const cuts=[
  [sideGlass],[restaurant,pass,narrow,churchDoor],,,, [cosmetics,photographic,displayL,menswear,displayR]
]
export const johnSquareCuts=(id,e)=>id===idJohn?cuts[e]:undefined
export const johnSquareRoof=id=>id===idJohn?13.7:undefined

const sides=[-1,1],pi=Math.PI,{cos,sin}=Math
const limestone='stone',pale='light',grey='dark',coal=0x262622,iron=0x3c3732,bronze=0x635544,
  chalk=0xf2eee3,cream=0xe6dbbe,gold=0xeaa42a,umber=0x55372b,wood=0x966343,green=0x20453e,
  honey=0xa4885e,taupe=0xb9ad94,silver=0xc5bdae,linen=0xe9d7b6,black=0x151922
const quoin=q=>['jsq-return',960,1439,q]
const parade=q=>['jsq-flags',1920,1920,q]
const cornice=quoin([425,304,518,343,518,379,425,341])
const panes=quoin([442,125,476,166,476,254,441,229])
const grille=quoin([438,391,488,421,488,551,439,530])
const oldGlass=parade([1659,346,1690,317,1696,599,1666,620])
const sideDisplay=quoin([424,735,521,748,519,858,419,881])
const frontage=parade([1771,1034,1880,1004,1882,1401,1771,1378])
function border(f,x,y,d,b,h,c,t=.04,z=.048){
  for(const s of sides){
    f.bar(x+s*(b-t)/2,y,d,t,h,z,c)
    f.bar(x,y+s*(h-t)/2,d,b-2*t,t,z,c)
  }
}
function band(f,x,y,b,set){
  for(const [v,h,d,c,w=0]of set)f.box(x,y+v,d*.46,b+w,h,d,c||limestone)
}
function knob(f,x,y,d,r,c){f.ball(x,y,d,r,r,r,c,7)}

// Keep the photographed sign proportions independently of device font size.
// The dark edges of the lettering stand proud of the gold shop surround.
function sign(f,k,x,y,d,b,h,a=0){
  const w=f.w
  if(!w.mats.johnLetter){
    const c=document.createElement('canvas');c.width=1024;c.height=1280
    const ctx=c.getContext('2d')
    ctx.textAlign='center';ctx.textBaseline='middle'
    for(let i=0;i<2;i++){
      ctx.save();ctx.translate(0,i*256);ctx.fillStyle=i?'#382917':'#fff8d9'
      ctx.font='bold 145px Georgia,serif';ctx.fillText('L’OCCITANE',512,80,966)
      ctx.font='bold 72px Georgia,serif';ctx.fillText('EN PROVENCE',512,192,698)
      ctx.restore()
    }
    ctx.fillStyle='#18191b';ctx.font='bold 255px Arial,sans-serif'
    ctx.fillText('celio',437,658,623)
    ctx.save();ctx.translate(806,602);ctx.fillStyle='#a72528'
    for(let n=0;n<3;n++){ctx.fillRect(-19,-82,38,164);ctx.rotate(pi/3)}
    ctx.restore()
    ctx.fillStyle='#fbf0cf';ctx.font='53px Georgia,serif';ctx.fillText('G. Spiteri Debono',512,910,931)
    ctx.fillStyle='#fff9e7';ctx.font='74px Arial,sans-serif';ctx.fillText('K A N T I N A',512,1099)
    ctx.font='italic 49px Georgia,serif';ctx.fillText('café & wine',512,1195)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.johnLetter=new T.MeshStandardMaterial({name:'Lettering at St John’s Square',map,alphaTest:.41,roughness:.61,side:T.DoubleSide})
  }
  const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
  for(let i=0;i<4;i++)uv.setY(i,1-(k+1-uv.getY(i))*.2)
  if(a)g.rotateX(a)
  f.solid(x,y,d,g,'johnLetter')
}
function entablature(f,e,top){
  const len=f.L,x=len*.5
  band(f,x,top,len,[[.037,.15,.189,pale],[-.093,.157,.243,limestone],
    [-.296,.108,.368,grey],[-.403,.126,.398,pale],[-.545,.214,.318,limestone],
    [-.672,.073,.209,pale],[-.792,.193,.141,limestone],[-.938,.103,.183,pale],
    [-1.031,.076,.104,limestone],[-5.218,.117,.21,pale],[-5.334,.128,.186,limestone],
    [-5.454,.078,.143,pale],[-5.702,.426,.092,limestone],[-5.952,.084,.15,pale]])
  for(let j=0,n=Math.round(len/.39);j<n;j++)
    f.box((j+.5)*len/n,top-.511,.279,.209,.158,.123,limestone)
  const at=e===5?[.371,len-.38]:e===0?[.328,len-.302]:[.309,len-.341]
  for(const x of at){
    f.box(x,top-5.777,.046,.563,11.454,.119,limestone)
    f.box(x,top-.738,.137,.777,.581,.281,limestone)
    f.box(x,top-.363,.214,.839,.098,.428,pale)
    band(f,x,top,.722,[[-5.223,.101,.245,pale],[-5.425,.29,.173,limestone],[-5.643,.111,.195,pale]])
  }
}
function windowLight(f,x,y,b,h,bars,variant){
  const v=y+h/2,h0=y+h
  f.box(x,v,.042,b+.428,h+.394,.122,limestone)
  f.bar(x,v,.114,b+.053,h+.057,.044,0x312b24)
  surface(f,bars?(variant?grille:oldGlass):panes,x,y,.14,b,h)
  border(f,x,v,.166,b,h,bars?umber:green,.057)
  if(bars){
    const n=7
    for(let k=1;k<n;k++)f.bar(x+b*(k/n-.5),v,.221,.031,h,.037,iron)
    for(let k=1;k<14;k++)f.bar(x,y+k*h/14,.212,b,.024,.041,iron)
    for(let j=1;j<n;j+=2)for(let k=1;k<14;k+=3)f.bar(x+b*(j/n-.5),y+k*h/14,.256,.048,.046,.035,bronze)
  }else{
    f.bar(x,v,.193,.045,h,.042,green)
    for(let k=1;k<6;k++)f.bar(x,y+k*h/6,.186,b,.024,.035,green)
    for(const s of sides)f.bar(x+s*b*.25,v,.187,.021,h,.039,green)
  }
  for(const s of sides){
    const u=x+s*(b*.5+.117)
    f.box(u,v,.152,.198,h+.143,.169,limestone)
    f.box(u-.076*s,v,.225,.059,h+.099,.103,pale)
    f.box(u,h0-.009,.18,.249,.147,.275,pale)
    f.box(u,h0+.109,.184,.293,.099,.323,limestone)
  }
  band(f,x,y,b+.419,[[-.034,.078,.297,pale,.09],[-.137,.124,.253,limestone,.019],
    [-.239,.085,.19,pale],[-.314,.076,.145,limestone]])
  band(f,x,h0,b+.46,[[.057,.088,.256,pale],[.209,.189,.184,limestone],[.337,.064,.238,pale,.044],
    [.399,.089,.287,limestone,.147],[.483,.096,.371,pale,.252]])
  if(bars)surface(f,cornice,x,h0+.132,.185,b+.331,.165)
}
// John Paul II's visit to Malta. The dark bronze plaque is set between
// pairs of tall, iron-barred lights. See the 2017 Pius V panorama.
// Its central silhouette, lettering block and bronze edges are separately
// sampled. Avoid replacing the small inscription with a guessed transcription.
function memorial(f,x,y){
  const c=0x38342c,b=1.84,h=3.387
  f.box(x,y+h*.5+.029,.074,b+.296,h+.337,.184,pale)
  f.box(x,y+h*.5+.162,.204,b-.129,h-.461,.151,c)
  f.solid(x,y+h-.161,.284,new T.CircleGeometry(.358,25),c)
  surface(f,parade([1529,442,1578,373,1588,666,1529,707]),x,y+.417,.288,b-.215,h-.512,
    (u,v)=>.126*Math.sin(u*pi)*Math.sin(pi*v)**.534+.024*Math.sin(u*17+v*4))
  const patina=0x3c3932,edge=0x625747,rim=0x4f493d
  // Shallow, continuous ripples descend from the shoulders to the hem.
  // Keep the underlying image visible between the folded edges.
  const pp=[],ii=[]
  for(let j=0;j<=18;j++)for(let i=0;i<=22;i++){
    const t=j/18,s=i/22,z=(s-.5)*2,p=j*23+i
    const width=.529-.109*t+.14*t**7
    const d=.338+.123*sin(s*pi)+.042*cos(12*pi*s+1.3*t)*(1.1-t*.55)
    pp.push(x+z*width-.067*t,y+.51+2.351*t+.037*sin(4*pi*s)-.201*z*z*t**5,d)
    if(i&&j)ii.push(p-24,p-23,p,p-24,p,p-1)
  }
  const cape=new T.BufferGeometry()
  cape.setAttribute('position',new T.Float32BufferAttribute(pp,3))
  cape.setIndex(ii);cape.computeVertexNormals()
  f.solid(0,0,0,cape,patina)
  for(const s of sides){
    const line=[[.312,.54],[.386,1.032],[.335,1.699],[.351,2.238],[.243,2.695],[.081,2.791]]
    annaWire(f,line.map(([a,h])=>[x+s*a-.031,y+h,.466+.018*sin(h*6)]),.022,rim,18)
  }
  f.ball(x-.092,y+2.976,.411,.213,.267,.101,0x494337,13)
  f.ball(x-.144,y+3.104,.419,.188,.143,.115,edge,12)
  f.ball(x-.226,y+2.972,.485,.074,.107,.064,rim,10)
  annaWire(f,[[x-.306,y+3.133,.499],[x-.108,y+3.209,.525],[x+.039,y+3.136,.492]],.024,edge,10)
  annaWire(f,[[x+.382,y+2.456,.413],[x+.274,y+2.267,.511],[x-.061,y+2.43,.547],
    [x-.313,y+2.573,.534]],.084,rim,14)
  annaWire(f,[[x-.438,y+2.519,.407],[x-.545,y+2.263,.486],[x-.613,y+2.644,.506]],.092,patina,12)
  f.ball(x-.613,y+2.702,.508,.078,.131,.062,edge,8)
  for(let j=0;j<4;j++)f.bar(x-.69+j*.04,y+2.801,.527,.022,.143-.013*j,.047,edge,.183-j*.102)
  f.bar(x+.539,y+1.789,.473,.031,2.513,.041,edge,-.037)
  f.bar(x+.578,y+2.941,.478,.259,.031,.044,edge,-.037)
  f.ball(x+.547,y+2.271,.487,.091,.107,.059,rim,8)
  surface(f,parade([1536,714,1594,666,1595,734,1537,780]),x,y-.069,.178,b+.013,.428)
  for(const s of sides)f.bar(x+s*.855,y+1.851,.247,.046,2.951,.065,0x4b463e)
  f.bar(x,y+.386,.251,b,.061,.138,bronze)
  f.bar(x,y+h+.539,.436,.083,.079,.852,coal)
  f.bar(x,y+h+.488,.876,.403,.128,.224,coal,0,-.297)
  f.bar(x,y+h+.432,.813,.351,.054,.136,cream,0,-.297)
}
function windows(f,e,top){
  entablature(f,e,top)
  const v=top-8.845
  const pp=e===5?[3.144,6.804,10.452,14.102,17.76]:e===0?[3.837]:
    [2.384,6.427,10.453,14.459,18.475]
  for(const [j,x] of pp.entries()){
    if(e===5&&j===2)memorial(f,x,v-.626)
    else windowLight(f,x,v,1.319,2.381,true,!!(j%2))
    windowLight(f,x,top-5.151,1.274,2.444,false,false)
  }
}

// Recesses are built into the common city shell. Keep the sides, sill,
// window assemblies and inner ceiling flush with those cuts.
function shop(f,cut,inside,back,floor=0x948575){
  const [x,b,d,h]=cut,y=f.grade(x)
  f.bar(x,y+.038,-d/2,b,.103,d+.152,floor)
  f.bar(x,y+h*.5,-d+.055,b,h,.101,back)
  f.bar(x,y+h-.087,-d/2,b,.129,d+.097,inside)
  for(const s of sides)f.bar(x+s*(b/2-.021),y+h/2,-d/2,.057,h,d+.054,inside)
  for(let j=0;j<Math.ceil(d/1.38);j++)for(const s of sides){
    const a=x+s*b*.303,z=-.553-1.154*j
    if(z< -d+.143)continue
    f.column(a,y+h-.153,z,.081,.106,.049,bronze,10)
    f.column(a,y+h-.183,z,.086,.088,.021,0xfff5cd,12)
  }
  return y
}
function jambs(f,x,y,b,h,c){
  border(f,x,y+h/2,.024,b+.048,h+.058,c,.071,.083)
  for(const s of sides)f.bar(x+s*(b*.5-.047),y+h/2,-.077,.078,h,.156,c)
  f.box(x,y+.068,.029,b+.163,.123,.226,grey)
}
function bathShop(f){
  const [x,b,d,h]=cosmetics,y=shop(f,cosmetics,0xe5b463,0xd49a38,wood)
  const surround=3.493,metal=0x423a2e,marigold=0xf1ae26
  f.bar(x,y+h+.023,.074,surround,.613,.214,marigold)
  border(f,x,y+h+.028,.187,surround-.067,.573,metal,.024,.032)
  sign(f,1,x-.013,y+h+.015,.203,1.686,.453)
  sign(f,0,x,y+h+.038,.232,1.686,.453)
  for(const s of sides){
    const a=x+s*(b*.5+.06)
    f.bar(a,y+1.583,.061,.437,3.213,.176,marigold)
    border(f,a,y+1.602,.151,.396,3.139,metal,.024,.029)
    f.bar(a-s*.246,y+1.579,-.12,.062,3.198,.437,metal)
    f.bar(a-s*.327,y+1.579,-.267,.054,3.187,.066,metal)
    f.bar(a-s*.259,y+1.564,-.857,.044,.064,1.266,bronze)
    // Warm, recessed shelves around a long central display table.
    const u=x+s*(b/2-.256)
    f.bar(u,y+1.112,-d*.622,.409,2.079,d*.704,wood)
    for(let i=0;i<4;i++){
      const t=y+.773+i*.369
      f.bar(u-s*.012,t,-d*.586,.473,.055,d*.711,0x724829)
      f.bar(u-s*.21,t+.045,-d*.586,.073,.032,d*.697,0xffe4a1)
      for(let j=0;j<10;j++){
        const q=(j+3*i+(s===1?1:0))%6
        const H=.126+.031*q
        f.bar(u-s*.226,t+H*.5+.061,-1.193-.284*j,.101,H,.14,[0xddd5bc,0xf6e7ba,0x837aa3,0xd68b37,0xa74e44,0xa7b778][q])
      }
    }
  }
  f.bar(x,y+3.115,-.032,b,.179,.21,metal)
  f.bar(x,y+1.815,-d+.207,1.892,1.815,.265,wood)
  f.bar(x,y+2.091,-d+.404,1.791,.519,.054,0x7a532e)
  sign(f,0,x,y+2.092,-d+.443,1.43,.337)
  for(let i=0;i<5;i++)f.bar(x,y+.383+i*.328,-d+.271,1.817,.043,.479,0xb7823e)
  for(let i=0;i<2;i++){
    const z=-2.278-i*1.16
    f.bar(x,y+.489,z,.784,.836,1.107,0xad672d)
    f.bar(x,y+.925,z,.94,.083,1.177,0xf1c481)
    f.bar(x,y+.865,z+.489,.918,.033,.164,0xffefbe)
    for(let j=0;j<8;j++){
      const a=x+(j%4-1.5)*.191,depth=z-.207+.389*Math.floor(j/4)
      f.column(a,y+1.051,depth,.061,.068,.164,[0xd28838,0x8b776f,0xe3d9b6][j%3],8)
      f.column(a,y+1.156,depth,.046,.046,.047,bronze,8)
    }
  }
  f.box(x,y+.059,.031,b+.24,.127,.243,'paving')
}
function cameraShop(f){
  // The bronze fascia and dark red anniversary panel are visible in the
  // western half of the 2017 Pius V panorama, between the two retailers.
  const [x,b,d,h]=photographic,y=shop(f,photographic,0x766355,0x391d19,0x62443a)
  for(const s of sides)f.box(x+s*(b/2+.142),y+1.783,.124,.278,3.644,.296,pale)
  f.box(x,y+3.524,.135,b+.548,.247,.289,pale)
  f.bar(x,y+3.075,.012,b+.011,.577,.125,0x54362c)
  border(f,x,y+3.075,.084,b,.554,bronze,.026,.043)
  sign(f,3,x,y+3.064,.113,1.96,.725)
  jambs(f,x,y,b,2.74,0x403226)
  f.bar(x,y+1.523,-d+.119,b-.236,2.868,.079,0x762626)
  // Tall gilded numerals on the red panel, seen through the jambs.
  const c=document.createElement('canvas');c.width=198;c.height=768
  const ctx=c.getContext('2d')
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#e0b776';ctx.font='205px Georgia'
  for(const [i,k]of ['1','5','0'].entries())ctx.fillText(k,99,138+i*201)
  ctx.font='36px Georgia';ctx.fillText('YEARS',99,687)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  f.solid(x,y+1.494,-d+.166,new T.PlaneGeometry(.526,2.067),new T.MeshStandardMaterial({name:'No. 50, 2017 anniversary',map,alphaTest:.47}))
  glass(f.w,f,x,y+.093,-.205,b-.085,2.601)
}
function dress(f,x,y,d,c,head=false){
  const rings=[[.213,0],[.219,.094],[.199,.212],[.217,.507],[.237,.581],[.185,.627],[.094,.687],[.082,.656]]
  const g=new T.LatheGeometry(rings.map(([s,h])=>new T.Vector2(s,h)),12).scale(1,.987,.623)
  f.solid(x,y,d,g,c)
  for(const s of sides)f.bar(x+s*.245,y+.443,d,.131,.264,.173,c,s*.231)
  f.bar(x,y+.343,d+.126,.039,.61,.014,c)
  if(head){
    f.column(x,y+.698,d,.058,.074,.142,taupe,9)
    f.ball(x,y+.847,d,.084,.119,.096,taupe,8)
    for(const s of sides){
      f.bar(x+s*.289,y+.121,d,.074,.464,.083,taupe,s*.104)
      f.column(x+s*.109,y-.398,d,.092,.061,.84,0x373944,10)
      f.ball(x+s*.109,y-.801,d+.021,.077,.044,.152,0x46332a,7)
    }
  }else f.bar(x,y+.77,d,.018,.217,.021,iron)
}
function merchandise(f,x,y,d,b,key){
  const step=(b-.147)/3
  for(let k=0;k<3;k++){
    const a=x+(k-1)*step
    const col=[0x2a2a28,cream,0x71503f,0x425264,0x573034,0x9a7654]
    f.bar(a,y+2.663,-d+.332,.039,.047,.611,iron)
    dress(f,a,y+1.614,-d+.683,col[(k+key)%6])
    f.bar(a,y+2.556,-d+.685,.026,.487,.025,iron)
    for(let n=0;n<3;n++){
      const v=y+.355+n*.392
      f.bar(a,v,-d+.485,step,.057,.654,wood)
      for(let j=0;j<4;j++)f.bar(a,v+.067+j*.061,-d+.523,.358+.016*(j%2),.057,.351,col[(j+k+key+n+6)%6])
    }
  }
}
function mensShop(f,cut,j,side=false){
  const [x,b,d,h]=cut,y=shop(f,cut,cream,0x98856b,0x7f7368)
  jambs(f,x,y,b,h-.042,black)
  for(const s of sides)f.bar(x+s*(b/2+.115),y+1.768,.029,.171,3.593,.124,cream)
  f.bar(x,y+h+.264,.029,b+.412,.573,.116,cream)
  if(!side){
    sign(f,2,x,y+h+.287,.162,1.505,.411)
  }
  if(j===1){
    for(const s of sides){
      for(let k=0;k<3;k++){
        const u=x+s*(b*.5-.189)
        f.bar(u,y+.661+k*.504,-d*.741,.372,.063,d*.43,wood)
        for(let n=0;n<5;n++)f.bar(u,y+.743+k*.504,-d*.56-.28*n,.203,.109,.266,[iron,taupe,0xa67a69,umber][(n+k)%4])
      }
      const a=x+s*(b/2+.293)
      f.bar(a,y+1.369,.104,.178,.431,.029,silver)
      f.bar(a,y+1.377,.13,.139,.287,.031,0x454040)
    }
    dress(f,x,y+1.324,-d+.573,0x77858a,true)
    f.bar(x,y+.313,-d+.57,.793,.478,.76,wood)
    f.bar(x,y+.412,-d+.178,.816,.038,.065,silver)
  }else{
    f.bar(x,y+.237,-d*.498,b-.119,.133,d-.115,0x262824)
    if(side){
      surface(f,sideDisplay,x,y+.342,-d+.125,b-.122,2.668)
      for(let i=-1;i<=1;i++)dress(f,x+i*.677,y+1.152,-1.403-.103*cos(3*i),[0x28323d,0x4b3d35,0x8c8a7d][i+1],true)
    }else{
      surface(f,frontage,x,y+.166,-d+.121,b-.072,2.788)
      merchandise(f,x,y,d-.067,b,j?4:0)
      if(j===2){
        dress(f,x,y+1.412,-1.432,0xebe9df)
        f.bar(x,y+2.559,-1.432,.02,.891,.033,iron)
        f.bar(x,y+1.927,-1.284,.452,.23,.032,0x292b28)
        dress(f,x,y+.648,-1.442,0xbabdc2)
      }
    }
    glass(f.w,f,x,y+.213,-.11,b-.133,h-.33)
  }
}
function canopy(f,x,y,b){
  for(const s of sides){
    const a=x+s*(b/2-.125)
    f.bar(a,y-.343,.528,.043,.05,1.239,iron,0,.619)
    f.bar(a,y-.411,.446,.041,.044,.973,bronze,0,.26)
  }
  f.bar(x,y,.103,b+.123,.113,.261,iron)
  f.bar(x,y-.336,.586,b,.066,1.236,cream,0,.605)
  // A fresh cream blind, with the lettering following the canvas angle.
  // The side window in the photograph is in deep shade.
  sign(f,2,x,y-.293,.617,1.984,.579,-.966)
  f.bar(x,y-.746,1.095,b,.168,.051,linen)
  f.bar(x,y-.832,1.095,b,.026,.053,taupe)
}
function alongRepublic(f){
  bathShop(f);cameraShop(f)
  const b=8.935,u=13.679,y=f.grade(u)
  f.bar(u,y+3.311,.011,b,.546,.109,cream)
  for(const s of sides){
    f.bar(u+s*1.568,y+1.573,.025,.718,3.148,.12,cream)
    f.bar(u+s*4.411,y+1.799,.056,.171,3.597,.184,cream)
    const a=u+s*2.243
    f.bar(a,y+3.825,.168,4.475,.107,.418,0x554c42,0,.122)
    f.bar(a,y+3.691,.211,4.368,.151,.171,linen)
    f.bar(a,y+3.593,.231,4.365,.123,.049,cream)
  }
  for(const [j,door]of [displayL,menswear,displayR].entries())mensShop(f,door,j)
  for(const [x,v,c]of [[1.88,4.387,cream],[7.903,4.21,0x843926],[9.438,4.139,cream],[10.159,4.145,ashGrey]]){
    f.bar(x,y+v,.127,.194,.281,.193,c)
    f.bar(x,y+v-.131,.131,.153,.05,.229,honey)
  }
  annaWire(f,[[.9,y+4.046,.095],[3.553,y+3.977,.079],[5.637,y+4.011,.061],
    [8.329,y+3.928,.133],[9.733,y+4.061,.141],[15.361,y+3.956,.109],[20.663,y+4.011,.093]],.016,iron,39)
  const c=document.createElement('canvas');c.width=260;c.height=500
  const ctx=c.getContext('2d')
  ctx.fillStyle='#233357';ctx.fillRect(0,0,260,500)
  ctx.fillStyle='#f5f5df';ctx.fillRect(0,0,260,39)
  ctx.fillStyle='#c0292a';ctx.fillRect(130,6,24,27)
  ctx.fillStyle='#eeeee6';ctx.font='bold 49px Arial';ctx.textAlign='center'
  for(const [j,q]of ['TAXI','BOOTH','','','VALLETTA','MAIN','ENTRANCE'].entries())ctx.fillText(q,130,97+j*63,238)
  for(const [b,h,v]of [[122,66,221],[93,45,189],[34,12,179]])ctx.fillRect(130-b/2,v,b,h)
  ctx.fillStyle='#233357';ctx.fillRect(91,199,78,28)
  for(const s of sides){ctx.beginPath();ctx.arc(130+42*s,251,8,0,2*pi);ctx.fill()}
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  f.bar(f.L-.61,y+2.277,.101,.337,.579,.07,silver)
  f.solid(f.L-.61,y+2.277,.142,new T.PlaneGeometry(.302,.542),new T.MeshStandardMaterial({map,name:'Valletta taxi directions'}))
}
const ashGrey=0x928b83

function kitchen(f,cut,main){
  const [x,b,d,h]=cut,y=shop(f,cut,0xb6a78b,0x49332b,0x665542)
  f.box(x,y+h+.163,.046,b+.471,.365,.203,pale)
  for(const s of sides){
    f.box(x+s*(b*.5+.123),y+h/2,.063,.252,h+.161,.197,limestone)
    f.bar(x+s*(b*.5-.037),y+h/2,.007,.088,h,.171,umber)
  }
  f.bar(x,y+h-.102,.022,b,.201,.144,umber)
  f.bar(x,y+2.425,.031,b,.103,.114,umber)
  for(let j=-2;j<=2;j++)f.bar(x+.361*j,y+(h+2.271)/2,-.177,.026,h-2.531,.04,umber)
  glass(f.w,f,x,y+2.493,-.186,b,h-2.61)
  if(main){
    f.bar(x,y+h+.282,.324,b+.429,.478,.714,0x3e3832,0,.047)
    f.bar(x,y+h+.52,.367,b+.538,.078,.849,0x50433a)
    sign(f,4,x,y+h+.274,.696,1.799,.464)
    for(const s of sides){
      f.bar(x+s*(b/2-.219),y+1.213,-.617,.259,2.294,1.296,0x402c24)
      f.bar(x+s*(b/2-.355),y+1.173,-.427,.044,.627,.044,bronze)
    }
    f.bar(x,y+.536,-d+.666,b-.194,.953,.814,wood)
    f.bar(x,y+1.045,-d+.633,b-.113,.076,.924,cream)
  }else{
    f.bar(x,y+.548,-.334,b,1.129,.677,0x49372c)
    for(let i=-2;i<=2;i++)border(f,x+i*.397,y+.593,.018,.367,.784,wood)
    f.bar(x,y+1.091,-.267,b+.134,.101,.947,linen)
    for(const s of sides)f.bar(x+s*.703,y+1.173,-.211,.177,.117,.216,bronze)
  }
  for(let j=0;j<3;j++){
    const v=y+1.304+.394*j
    f.bar(x,v,-d+.359,b-.193,.055,.516,wood)
    for(let i=0;i<7;i++){
      const u=x+(i-3)*.237,p=-d+.482,j0=(i+2*j)%4
      f.column(u,v+.141,p,.036,.046,.231,[green,0x483728,olive,0x462e2b][j0],7)
      f.column(u,v+.289,p,.013,.024,.076,bronze,6)
      f.bar(u,v+.119,p+.039,.064,.074,.017,j0===2?gold:cream)
    }
  }
}
const olive=0x5e6334
function churchJoin(f){
  const [x,b,d,h]=churchDoor,y=f.grade(x)
  for(const s of sides)f.box(x+s*(b*.5+.093),y+2.13,.066,.174,4.302,.166,limestone)
  f.bar(x,y+h/2,-d+.107,b,h,.226,0x482d25)
  for(let j=0;j<7;j++)f.bar(x+b*(j-3)/7,y+1.117,-d+.216,b/7-.013,2.077,.056,umber)
  f.bar(x,y+2.14,-d+.261,b,.087,.068,0x241e19)
  f.box(x,y+.042,-d/2+.039,b+.133,.199,d+.215,'paving')
  knob(f,x-.427,y+1.017,-d+.291,.047,iron)
  const v=y+h+.793
  f.bar(x,v,.075,b,1.178,.106,0x261e1d)
  // Diagonal lattice above the plain door. Clip the runs to the frame.
  for(const s of sides)for(let j=-4;j<=4;j++){
    const z=j*.227,l=1.102-Math.abs(z)
    f.bar(x+z/2,v+s*z/2,.143,.018,l*Math.SQRT2,.019,bronze,s*pi/4)
  }
  border(f,x,v,.175,b,1.223,iron,.054)
  const [a,B,D,H]=narrow,Y=f.grade(a)
  f.box(a,Y+H/2,-D+.042,B,H,.123,0x34312b)
  f.box(a,Y+H/2,-D+.139,B-.18,H-.265,.108,0x56473c)
  for(const s of sides)f.bar(a+s*(B/2-.022),Y+H/2,-D*.49,.052,H,D,umber)
  f.bar(a,Y+.051,-D/2,B,.159,D+.091,taupe)
  for(const u of [3.696,17.898]){
    const l=f.grade(u)
    f.box(u,l+.533,.067,1.16,.808,.142,grey)
    f.bar(u,l+.514,.147,1.023,.619,.025,iron)
    for(let j=-4;j<=4;j++)f.bar(u+j*.103,l+.511,.174,.023,.606,.037,bronze)
    f.box(u,l+.924,.092,1.217,.113,.196,pale)
  }
}
function squareFront(f,e){
  if(e===0){
    mensShop(f,sideGlass,0,true)
    canopy(f,sideGlass[0],f.grade(sideGlass[0])+3.632,2.827)
  }else{
    kitchen(f,restaurant,true);kitchen(f,pass,false);churchJoin(f)
    const y=f.grade(10.18)
    // Slate folding blind across the entrance, drawn back from the heat.
    f.bar(10.223,y+3.543,.227,6.218,.121,.534,0x483d33)
    f.bar(10.221,y+3.279,.474,6.173,.679,.111,0x584c3c,0,-.7)
    f.bar(10.227,y+3.006,.723,6.158,.093,.077,0x423832)
    for(const u of [5.45,13.786]){
      f.bar(u,y+2.579,.114,.193,.314,.173,taupe)
      f.bar(u,y+2.428,.124,.14,.049,.167,0xffe6a9)
    }
  }
}

// Everything below is free-standing. The terrace uses the actual slope
// from the tree wells to the church steps, rather than a raised platform.
function block(w,x,z,b,d,a=0){
  w.block(x,z,b,d,a)
  if(w.colliders?.length)w.colliders.at(-1).johnSquare=true
}
function arm(w,a,b,r,c){
  const [x,y,z]=a,U=b[0]-x,V=b[1]-y,W=b[2]-z,l=Math.hypot(U,V,W)
  w.cyl(x+U/2,y+V/2,z+W/2,r,r,l,c,7,-Math.asin(U/l),Math.atan2(W,V))
}
function sunshade(w,x,z,rotation,m){
  const y=w.ground(x,z),h=y+3.611,r=2.297,c=0x8e7a60
  const pos=(a,b,Y)=>[x+a*cos(rotation)+b*sin(rotation),Y,z-a*sin(rotation)+b*cos(rotation)]
  w.box(x,y+.081,z,.593,.172,.586,honey,rotation)
  w.cyl(x,y+1.826,z,.049,.058,3.418,c,12)
  w.cyl(x,h-.625,z,.086,.081,.214,silver,12)
  w.ball(x,h+.031,z,.088,.081,.088,cream,8)
  block(w,x,z,.605,.609,rotation)
  const p=[],idx=[],col=[]
  for(let s=0;s<8;s++){
    const corner=t=>[Math.round(cos(pi*t/4)),Math.round(sin(pi*t/4))]
    const [u,v]=corner(s),[U,V]=corner(s+1)
    const a=pos(u*r,v*r,h-.565)
    arm(w,[x,h-.063,z],a,.022,c)
    const b=pos(u*r*.461,v*r*.461,h-.312)
    arm(w,[x,h-.967,z],b,.019,c)
    for(let j=0;j<=5;j++)for(let i=0;i<=5;i++){
      const t=i/5,k=j/5,X=(u*(1-t)+U*t)*k*r,Z=(v*(1-t)+V*t)*k*r
      const Y=h-.522*k-.099*sin(k*pi)-sin(t*pi)*.053*k,n=p.length/3
      p.push(...pos(X,Z,Y))
      const t1=1-.107*k+.017*cos(t*17)+.018*sin(s*30)
      col.push(t1,t1*.99,t1*.926)
      if(i&&j)idx.push(n-7,n-1,n,n-7,n,n-6)
    }
    arm(w,pos(u*r,v*r,h-.568),pos(U*r,V*r,h-.568),.019,linen)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3))
  g.setIndex(idx);g.computeVertexNormals();w.mesh(g,m)
}
function terraceSet(w,x,z,a,i){
  const y=w.ground(x,z),c=0x353a39,t=0x504d45
  const P=(u,d)=>[x+u*cos(a)+d*sin(a),z-u*sin(a)+d*cos(a)]
  w.cyl(x,y+.074,z,.123,.334,.057,c,12)
  w.cyl(x,y+.401,z,.043,.054,.678,c,8)
  w.box(x,y+.745,z,.822,.063,.721,t,a)
  w.box(x,y+.782,z,.806,.018,.706,0x827867,a)
  for(const s of sides){
    const [a1,b1]=P(.042*s,.612*s),d=a+(s>0?pi:0)+.11*sin(i*2+s),g=w.ground(a1,b1)
    const at=(u,v)=>[a1+u*cos(d)+v*sin(d),b1-u*sin(d)+v*cos(d)]
    const [X,Z]=at(0,-.204)
    w.box(a1,g+.452,b1,.443,.061,.442,0x242b2b,d)
    w.box(X,g+.704,Z,.441,.327,.051,0x2a3331,d,0,-.101)
    for(let j=0;j<5;j++)w.box(X,g+.603+.05*j,Z,.408,.012,.061,c,d)
    for(const m of sides){
      const [A,B]=at(m*.212,-.217)
      w.box(A,g+.637,B,.026,.502,.027,c,d,0,-.078)
      for(const n of sides){
        const [M,N]=at(m*.181,n*.173),bottom=w.ground(M,N),H=g+.462-bottom
        w.cyl(M,bottom+H*.5,N,.015,.013,H,c,6)
      }
    }
    const [p,q]=P(-.168*s,.19*s)
    w.box(p,y+.796,q,.244,.009,.174,i%2?taupe:cream,a)
  }
  const [u,v]=P(.24,.031)
  w.cyl(u,y+.848,v,.046,.053,.12,i%2?0x78786b:0xb98165,9)
  w.ball(u,y+.945,v,.072,.071,.072,olive,6)
  w.cyl(x,y+.859,z,.036,.043,.152,silver,8)
  block(w,x,z,.953,1.831,a)
}
function greenery(w){
  let seed=83615
  const random=()=>((seed=seed*16807%2147483647)/2147483647)
  const sprig=sprigs(w,random)
  let y=0
  const trunks={
    cyl(x,h,z,...rest){w.cyl(x,y+h,z,...rest)},
    block(x,z,b,d){block(w,x,z,b+.49,d+.49)}
  }
  const leaves=(x,h,z,b,H,...rest)=>sprig(x,y+Math.max(h,3.753+.658*H),z,b,H,...rest)
  const {tree}=streetTrees(trunks,0,leaves,random)
  const canopy=new T.MeshStandardMaterial({color:0xe5cca4,roughness:.94,side:T.DoubleSide,vertexColors:true,name:'Canvas at Kantina'})
  for(const [x,z,H,b] of [[352.41,15.861,8.968,3.865],[351.224,22.268,9.412,4.043],[354.74,29.103,8.192,3.247]]){
    y=w.ground(x,z)
    w.box(x,y+.011,z,1.29,.043,1.349,0x655747,0,0,-.079)
    for(const s of sides)w.box(x+s*.666,y+.032,z,.079,.061,1.394,grey,0,0,-.079)
    tree(x,z,H,b,true)
  }
  sunshade(w,353.771,19.624,.062,canopy)
  sunshade(w,353.873,25.093,.053,canopy)
  // The west side of the square remains a continuous through route.
  for(const [i,[x,z,a]] of [[351.648,18.036,.042],[354.991,18.648,.082],[351.906,20.278,-.129],
    [355.313,21.299,-.024],[352.36,23.529,-.083],[355.697,23.872,.044],
    [352.181,25.815,.14],[355.787,26.857,-.049],[352.183,28.705,.027],[356.729,29.835,.148]].entries())
    terraceSet(w,x,z,a,i)
  for(const [x,z]of [[349.131,17.994],[349.147,25.855],[349.367,31.873]]){
    const y=w.ground(x,z)
    for(const s of sides){
      w.box(x,y+.448,z+.111*s,.074,.062,1.894,wood,0,0,-.082)
      w.box(x+.112*s,y+.447,z,.125,.074,1.917,wood,0,0,-.082)
      const v=w.ground(x,z+s*.683)
      w.box(x,v+.214,z+s*.683,.369,.418,.091,iron)
    }
    block(w,x,z,.443,1.958)
  }
  for(const [i,[x,z]]of [[350.416,16.589],[350.553,24.832],[350.688,27.626],[356.913,20.093]].entries()){
    const y=w.ground(x,z)
    w.cyl(x,y+.312,z,.238,.168,.651,i%2?0x615849:chalk,12)
    w.cyl(x,y+.641,z,.215,.215,.043,0x554539,12)
    for(let j=0;j<11;j++){
      const a=j*2.39,dx=.108*cos(a),dz=.108*sin(a)
      sprig(x+dx,y+1.16+.146*sin(a),z+dz,.631,1.092,j%2,a,.087*j,.4*cos(a))
    }
    block(w,x,z,.556,.556)
  }
}

export function johnSquare(w,face,id,e,top){
  if(!johnSquareCuts(id,e))return false
  const f=annaFrame(w,face)
  windows(f,e,top)
  if(e===5)alongRepublic(f)
  else squareFront(f,e)
  f.finish()
  if(e===1)greenery(w)
  return true
}
