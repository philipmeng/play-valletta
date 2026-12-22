import * as T from 'three'
import {annaFrame,annaPipe,annaDoor,annaGrate,annaWire,annaRail} from './annaStreet.js'
import {gallery,sash,metal,ledge,pots} from './ursulaCentral.js'
import {arc,crown,pediment} from './merchantsStone.js'
import {consoleStone} from './christopher.js'
import {surface,glass} from './storefront.js'

// Two blocks either side of St Mark. Looking down St Patrick toward the
// dome, u decreases on the right. The 121 gallery turns from Melita onto
// Old Mint at the diagonally opposite end of the second block.
const patrick=730429469,melita=730429474,pi=Math.PI,S=[-1,1]
const dark='dark',stone='stone',pale='light',coal=0x232424,iron=0x292c2a
const white=0xedeae0,cream=0xd9caac,ivory=0xe9e4d6,oak=0x7e5c41,brown=0x50392e,wine=0x653437
const spruce=0x214839,green=0x375948,sage=0x788877,blue=0x174779,azure=0x095fb5
const lagoon=0x31878b,marine=0x335d5b,grey=0x777a74,bronze=0xa07942
const plan=(ends,doors,pipes,draw)=>({ends,pipes,draw,
  cuts:doors.map(([centre,width,depth,height,c,r=0])=>({centre,width,depth,height,c,r}))})
// Roof changes use the local surface-to-road difference, compensating
// for the smoothed game datum on the steep Vassalli and Old Mint returns.
const sides={
 [patrick]:{
  2:plan([[1,-12.915],[3,-10.116],[4,-12.581],[5,-15.486],[7,-12.38],[11,-10.912],[12,-10.097],[15,-6.611]],
    [[1.564,2.324,.552,2.842,ivory],[4.304,1.391,.627,3.127,0x8f2230,.68],
     [6.864,1.697,.482,2.876,green,.219],[8.519,1.059,.48,2.849,green,.427],
     [10.507,1.316,.487,2.997],[13.574,1.119,.543,3.037,oak,.546],
     [16.124,2.729,.616,3.011,oak,.645],[18.808,1.177,.493,2.837,spruce],
     [20.442,.995,.523,2.874,blue],[22.618,2.624,.738,2.881],
     [26.238,1.395,.539,3.071,green,.604],[29.633,1.414,.71,3.318,lagoon,.41],
     [32.124,1.238,.473,2.862,lagoon],[35.334,2.207,.643,3.552,wine,.79],
     [38.719,1.331,.597,3.276,green,.574],[42.252,1.431,.531,3.189,sage,.572],
     [45.732,1.205,.521,3.036,brown],[49.357,1.573,.65,3.2,green,.58],
     [52.817,1.505,.538,3.091,brown,.526],[56.181,1.273,.539,2.974,cream,.511]],
    [3.09,12.27,17.781,24.424,28.283,33.356,37.20,44.05,50.919,58.316],patrickStreet),
  3:plan([[4,-6.611],[6,-6.102],[8,-5.804]],
    [[2.056,2.239,.533,2.888,grey],[5.336,1.492,.638,3.205,coal,.566],
     [10.992,1.971,.744,3.874,brown,.886],[16.327,1.297,.537,3.123,oak,.484],
     [20.964,1.406,.549,3.265,cream,.553],[25.08,1.334,.596,3.182,spruce,.569],
     [30.326,1.165,.478,2.832,green]],
    [3.647,14.036,18.718,27.648,32.123],markEast)
 },
 [melita]:{
  0:plan([[3,-4.13],[4,-6.531],[5,-4.13],[7,-10.342],[11,-10.709]],
    [[2.164,1.488,.567,3.354,green,.626],[5.836,1.139,.588,3.119,brown],
     [9.962,1.419,.613,3.044,oak,.573],[13.838,1.949,.671,3.606,spruce,.734],
     [17.8,1.543,.583,3.189,oak,.629],[22.302,1.233,.614,3.135,cream,.441],
     [26.341,1.468,.623,3.073,green,.387],[30.179,1.621,.582,3.287,sage,.771],
     [34.204,1.062,.45,2.772,green],[38.901,1.774,.514,3.228,brown,.497],
     [42.501,1.174,.498,2.967,grey]],
    [.504,7.949,15.889,20.292,28.131,36.191,43.877],markWest),
  1:plan([[2,-10.709],[3,-8.417],[6,-2.259]],
    [[2.025,1.381,.549,3.165,oak,.662],[5.885,1.564,.533,3.146,green,.379],
     [9.871,1.391,.642,3.251,brown,.612],[13.389,1.274,.607,3.177,spruce,.431],
     [16.317,1.908,.578,3.445,brown,.565],[20.424,1.273,.632,3.16,green,.497],
     [24.051,1.47,.541,3.293,grey,.57]],
    [.493,7.573,11.844,18.043,25.517],vassalli),
  2:plan([[4,-2.259],[11,-2.755]],
    [[1.97,1.347,.535,3.225,green,.463],[4.585,1.226,.534,3.007,grey],
     [7.985,2.289,.77,3.394,spruce],[10.507,1.013,.432,2.957,green],
     [13.439,1.73,.677,3.147],[16.65,1.126,.547,3.053,oak,.41],
     [20.067,1.44,.628,3.234,brown,.501],[23.58,1.724,.604,3.219,cream,.39],
     [36.971,1.796,.727,3.697,spruce]],
    [3.437,11.721,18.185,25.947],melitaStreet),
  3:plan([[3,-2.755],[6,-4.13]],
    [[13.672,1.431,.728,3.128,green,.564],[16.735,1.364,.659,3.283,oak,.554],
     [21.244,1.979,.644,3.274,brown,.438],[24.437,1.275,.52,3.137,green]],
    [11.74,15.515,19.47,25.716],oldMint)
 }
}
export function mintHeadCuts(id,edge){return sides[id]?.[edge]?.cuts}
export function mintHeadRoofs(id,edge,bays){
  const p=sides[id]?.[edge]
  if(!p)return
  let j=0
  for(const [stop,h] of p.ends)while(j<stop)bays[j++].roof=h
}
export function mintHead(w,face,id,edge,bays,piece){
  const p=sides[id]?.[edge]
  if(!p)return false
  const f=annaFrame(w,face)
  f.top=x=>bays[Math.min(bays.length-1,Math.floor(x*bays.length/f.L))].roof
  let start=0
  for(const [stop,h]of p.ends){
    const end=stop*f.L/bays.length
    crown(f,start,end,h,.361)
    f.box((start+end)/2,h-.769,.058,end-start,.127,.153,stone)
    start=end
  }
  for(const o of p.cuts)if(o.c)annaDoor(f,o,o.c,o.r)
  p.draw(f,p.cuts)
  const ends=[.167,...p.pipes,f.L-.167]
  for(const x of p.pipes){
    const y=f.grade(x)
    annaPipe(f,x,y+.083,f.top(x)-y-.928,0x7d624e)
  }
  for(let i=1;i<ends.length;i++){
    const l=ends[i-1],r=ends[i]
    if(r-l<1.124||p.draw===melitaStreet&&l>25)continue
    const a=f.grade(l)+3.809,h=f.grade(r)+3.804
    annaWire(f,[[l,a,.146],[(l+r)*.5,(a+h)*.5-.183,.177],[r,h,.146]],.013,iron)
  }
  f.finish()
  return true
}

function label(f,x,y,d,b,h,name,ink,bg,font='Georgia',badge=false){
  const canvas=document.createElement('canvas')
  canvas.width=512;canvas.height=Math.round(512*h/b)
  const g=canvas.getContext('2d'),H=canvas.height
  g.fillStyle=bg;g.fillRect(0,0,512,H)
  g.fillStyle=g.strokeStyle=ink;g.textAlign='center';g.textBaseline='middle'
  if(badge){
    g.lineWidth=4
    g.beginPath();g.arc(256,H*.294,H*.119,0,2*pi);g.stroke()
    for(let i=0;i<8;i++){
      g.save();g.translate(256,H*.294);g.rotate(i*pi/4)
      g.beginPath();g.moveTo(0,-H*.137);g.lineTo(22,-H*.189);g.lineTo(-14,-H*.159);g.stroke();g.restore()
    }
    g.font='71px Georgia';g.fillText(name,256,H*.588,463)
    g.font='36px Arial';g.fillText('SUITES & DORMS',256,H*.746,365)
  }else{
    g.font='bold '+H*.741+'px '+font;g.fillText(name,256,H*.532,466)
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mat=new T.MeshStandardMaterial({map});mat.name='Old Mint · '+name
  f.solid(x,y,d,new T.PlaneGeometry(b,h),mat)
}
function light(f,x,y,b=.41){
  const z=b+.15
  f.bar(x,y+.181,z*.5,.05,.042,z,iron)
  annaWire(f,[[x,y-.16,.073],[x,y+.059,.306],[x,y+.147,z-.016]],.021,iron)
  f.column(x,y,z,.144,.102,.309,0xe9d5a6,4)
  f.column(x,y+.206,z,.039,.217,.12,iron,4)
  f.column(x,y-.178,z,.139,.075,.075,iron,4)
  for(const s of S)for(const t of S)f.bar(x+s*.083,y,z+t*.083,.019,.307,.02,iron)
  f.ball(x,y+.28,z,.034,.045,.034,iron)
}
function profile(f,x,y,b,h,c,style=''){
  sash(f,x,y,b,h,c,style)
  for(const s of S)f.box(x+s*(b/2+.115),y+h*.5,.097,.152,h+.273,.204,pale)
  ledge(f,x,y+h+.276,b+.529,.337)
}
function open(f,x,y,b,c,rail=iron,flowers=false){
  sash(f,x,y+.051,1.208,2.348,c)
  metal(f,x,y,b,rail,.673,flowers)
  for(const s of S)consoleStone(f,x+s*(b/2-.25),y-.15,.592)
}
function stack(f,x,y,c,b,pattern,step=3.586){
  for(let i=0;i<pattern.length;i++){
    const t=y+i*step,k=pattern[i]
    if(k==='-'||t+2.494>f.top(x)-.427)continue
    if(k==='g'||k==='G')gallery(f,x,t,b,c,k==='G'?5:4,2.487,.796)
    else if('wrip'.includes(k))open(f,x,t,b-.203,c,k==='w'?ivory:iron,k==='p')
    else sash(f,x,t+.257,1.161,1.836,c,k)
  }
}
function ring(f,x,y,d,r,c,sy=1){
  f.solid(x,y,d,new T.TorusGeometry(r,.011,4,18).scale(1,sy,1),c)
}

// Mandera's photographs retain the small mask in the 2017 survey. The
// ironwork is now white against bright blue doors. The centre balconette
// has seven scrolled lozenges and two separate chairs.
function mandera(f,o){
  const {centre:x,width:b,depth:d,height:h}=o,g=f.grade(x),z=.095-d
  f.box(x,g+.039,-d/2,b,.118,d+.081,'paving')
  f.box(x,g+h/2,z-.045,b,h,.094,azure)
  f.bar(x,g+h-.2,z+.025,b,.391,.042,coal)
  for(let i=0;i<6;i++){
    const u=x+(i-2.5)*b/6
    ring(f,u,g+h-.204,z+.071,.084,cream)
    f.bar(u,g+h-.195,z+.067,.247,.017,.017,cream,i%2?.64:-.64)
  }
  for(const s of S){
    const a=x+s*b*.247
    for(const [v,H]of [[.412,.421],[1.399,1.202],[2.289,.315]]){
      f.bar(a,g+v,z+.011,b*.403,H,.066,0x0c4d91)
      f.bar(a,g+v,z+.045,b*.358,H-.061,.034,azure)
      f.bar(a,g+v,z+.076,b*.302,H-.132,.032,0x136cbb)
    }
    f.ball(a,g+1.556,z+.121,.055,.062,.042,iron)
    ring(f,a,g+1.506,z+.16,.071,iron,1.23)
    f.box(x+s*(b*.5+.117),g+h*.5,.084,.236,h,.187,stone)
    f.box(x+s*(b*.5+.043),g+h*.5,.147,.071,h,.089,pale)
    const u=x+s*1.011
    f.column(u,g+.27,.227,.12,.091,.568,0x847c70,8)
    for(let i=-3;i<4;i++)f.bar(u+i*.018,g+.828,.231+i*.011,.026,.612-.041*Math.abs(i),.033,i%2?0x345737:0x536439,i*.05)
    f.ball(u,g+2.17,.148,.059,.073,.075,white)
  }
  f.bar(x,g+1.344,z+.069,.021,2.61,.047,0x163e5c)
  f.bar(x-.528,g+1.083,z+.101,.049,.31,.087,iron)
  f.bar(x+.327,g+.751,z+.115,.308,.079,.032,iron)
  f.box(x,g+h+.165,.094,b+.478,.334,.209,stone)
  f.box(x,g+h+.04,.156,b+.104,.099,.103,pale)
  f.box(x+1.373,g+1.489,.095,.809,.643,.087,iron)
  label(f,x+1.373,g+1.489,.141,.796,.629,'MANDERA’S','#ead2a6','#0e171d','Georgia',true)
  f.bar(x+1.467,g+2.198,.132,.219,.196,.114,0x8c292f)
  f.bar(x+1.467,g+2.198,.19,.187,.158,.013,white)
  f.bar(x+1.467,g+2.198,.206,.104,.056,.015,0xa02929,.828)
  const y=g+3.844
  f.box(x,y-.393,.139,.311,.303,.229,stone)
  surface(f,['mh-mask',960,1285,[401,1008,558,1004,559,1175,403,1171]],x,y-.549,.261,.304,.326,
    (a,v)=>.094*Math.sin(pi*a)*Math.sin(pi*v))
  for(let j=0;j<3;j++){
    const t=y+j*3.964
    sash(f,x,t+.083,1.203,2.534,azure)
    if(j===0){
      f.box(x,t+1.304,.111,2.059,2.686,.205,stone)
      f.bar(x,t+1.301,.222,1.185,2.426,.02,0x394954)
      for(const s of S)f.bar(x+s*.583,t+1.299,.258,.106,2.461,.087,azure)
      for(const h of [.781,1.491,2.13])f.bar(x,t+h,.259,1.174,.074,.089,azure)
      f.bar(x,t+1.31,.265,.066,2.475,.077,azure)
    }
    const b=2.188,d=j?.73:.542
    ledge(f,x,t-.013,b+.083,d+.076)
    if(j)for(const s of S)consoleStone(f,x+s*.832,t-.186,.66)
    for(const v of [.068,.899])f.bar(x,t+v,d,b,.041,.045,white)
    for(const s of S)for(const v of [.068,.899])f.bar(x+s*b/2,t+v,d*.5,.032,.037,d,white)
    for(let i=0;i<=14;i++){
      const u=x+(i-7)*b/14
      f.bar(u,t+.478,d,.017,.842,.02,white)
      if(i%2){
        for(const s of S){
          ring(f,u,t+.477+s*.085,d+.016,.062,white,1.193)
          for(const v of [.153,.816])ring(f,u+s*.073,t+v,d,.064,white)
          for(const a of S)f.bar(u+s*.071,t+.484+a*.128,d,.017,.287,.023,white,s*a*.535)
        }
      }
    }
    if(j===1)for(const s of S){
      const u=x+s*.526
      f.bar(u,t+.459,.453,.398,.064,.321,ivory)
      for(const a of S)f.bar(u+a*.179,t+.398,.442,.031,.802,.023,ivory)
      ring(f,u,t+.72,.333,.174,white,1.318)
    }
  }
  label(f,x,y-.119,.637,.226,.126,'52','#f7edd9','#262326','Arial')
  sash(f,x,y+11.862,1.104,1.638,azure)
  f.column(x+1.322,y+3.06,.137,.071,.071,.269,0x99948b)
}
function votive(f,x){
  // Between the red arch and the green pair, visible in the hotel view.
  const y=f.grade(x)+1.702
  for(const s of S)f.bar(x+s*.12,y+.606,.125,.307,.038,.258,brown,-s*.69)
  surface(f,['mh-votive',960,1285,[340,296,622,296,621,658,340,658]],x,y+.131,.128,.345,.433,
    (s,t)=>.122*Math.sin(pi*s)*Math.sin(pi*t))
  f.bar(x,y+.142,.115,.196,.052,.238,bronze)
  f.bar(x,y-.06,.117,.153,.174,.16,brown)
  surface(f,['mh-votive',960,1285,[438,757,553,758,547,906,435,904]],x,y-.149,.201,.145,.18)
  glass(f.w,f,x,y-.15,.204,.148,.174)
  f.column(x,y+.053,.116,.062,.103,.042,iron)
  f.column(x,y-.187,.116,.057,.076,.057,grey)
  annaWire(f,[[x,y-.195,.123],[x-.06,y-.27,.114],[x-.06,y-.46,.112],[x-.019,y-.482,.111]],.009,iron)
}
// In the hotel view the two white folding gates are open around a pale
// passage. Leave the red and gold board unlettered. Neither the distribution
// trolley nor the empty blue crate establishes the business name.
function delivery(f,o){
  const {centre:x,width:b,depth:d,height:h}=o,y=f.grade(x)
  f.box(x,y+.043,-d/2,b,.122,d+.055,dark)
  f.box(x,y+h/2,-d+.041,b,h,.077,0xc8c3b3)
  f.bar(x,y+1.257,-d+.12,b,.057,.079,grey)
  for(const s of S){
    const u=x+s*.914
    f.box(x+s*(b/2+.074),y+h/2,.062,.155,h,.132,wine)
    f.bar(u,y+h/2,.073,.744,h-.127,.097,ivory)
    for(let j=-3;j<=3;j++)f.bar(u+.115*j,y+h/2,.163,.023,h-.118,.033,white)
    for(const v of [.138,.843,1.503,2.407,2.771])f.bar(u,y+v,.186,.764,.041,.039,0xb8b2a2)
    f.bar(u-s*.352,y+1.289,.23,.042,.34,.07,iron)
  }
  f.bar(x,y+h+.145,.159,b+.057,.438,.153,wine)
  f.bar(x+.261,y+h+.145,.247,1.801,.382,.034,0xb3a266)
  f.bar(x,y+h+.393,.195,b+.144,.054,.437,brown)
  // Sack truck folded flat against the leaf.
  const u=x+.835
  for(const s of S){
    f.solid(u+s*.214,y+.134,.426,new T.CylinderGeometry(.102,.102,.071,12).rotateZ(pi/2),coal)
    f.bar(u+s*.175,y+.607,.349,.038,.978,.044,0xb59d61,0,-.136)
  }
  for(const v of [.266,.446,.894,1.068])f.bar(u,y+v,.438-v*.136,.391,.029,.043,0xb59d61)
  f.bar(u,y+.081,.472,.389,.025,.347,grey)
  f.bar(x+1.679,y+.203,.242,.461,.354,.336,0x233e8e)
  for(let j=-2;j<=2;j++)f.bar(x+1.679+j*.089,y+.202,.417,.046,.196,.015,0x192c60)
}
function endYard(f,g){
  const u=1.564
  f.bar(u,g+1.446,-.39,2.261,2.766,.089,0xe1dbd2)
  for(const s of S){
    f.bar(u+s*1.103,g+1.412,-.332,.042,2.753,.057,grey)
    f.bar(u+s*.106,g+1.326,-.311,.034,.268,.061,iron)
  }
  f.bar(u,g+1.445,-.337,.021,2.748,.031,grey)
  f.bar(u,g+2.326,-.284,1.246,.471,.074,white)
  f.bar(3.095,g+1.629,.158,.417,.733,.308,0xaf9b85)
  f.bar(3.095,g+1.761,.32,.278,.307,.023,0xddd8c5)
  f.bar(3.095,g+1.967,.33,.157,.045,.043,iron)
  annaGrate(f,5.64,g+.304,.59,.218)
}
// Rectify just the narrow end light of the 2023 teal gallery. The rest
// of the box, its lower raised panels and consoles are separate pieces.
function tealCase(f,x,y,b){
  gallery(f,x,y,b,lagoon,4,2.487,.796)
  const sample=['mh-patrick',960,1280,[728,695,746,697,746,738,728,738]]
  for(let j=0;j<4;j++){
    const u=x+(j-1.5)*b/4
    surface(f,sample,u,y+.839,.812,b/4-.11,1.121)
    f.bar(u,y+1.422,.851,.028,1.099,.037,marine)
  }
}
function patrickStreet(f,cuts){
  const g=f.grade(1.566)
  mandera(f,cuts[4]);votive(f,5.701)
  // Garage with its blind parapet and the arched doorway at the junction.
  f.box(1.563,g+3.574,.382,2.899,1.037,.762,pale)
  f.box(1.563,g+4.146,.409,3.03,.123,.872,pale)
  endYard(f,g);delivery(f,cuts[9])
  f.box(1.566,g+5.752,.088,2.32,3.24,.182,stone)
  arc(f,1.566,g+6.181,.179,1.161,.57,.124,.186,pale)
  light(f,2.493,g+4.708,.692)
  for(const v of [8.147,11.676])sash(f,1.53,g+v,1.11,1.823,sage,'l')
  stack(f,4.429,g+3.749,cream,2.321,'g-ss',3.78)
  gallery(f,4.38,g+7.592,2.687,0x63444a,4,2.656)
  for(const v of [4.029,7.817,11.8,15.294])sash(f,7.546,g+v,.974,1.82,grey)
  light(f,5.703,g+2.731,.193)
  // The house adjoining 52 has a slim brass letter plate, an iron
  // fan grille and a narrow double band of pale stone above its arch.
  f.bar(13.572,f.grade(13.574)+1.02,-.401,.248,.058,.028,bronze)
  f.bar(14.391,f.grade(13.574)+2.197,.163,.374,.173,.034,0x293854)
  for(const h of [-.038,.039])f.bar(14.391,f.grade(13.574)+2.197+h,.189,.326,.011,.012,ivory)
  for(const [u,v]of [[15.544,1.244],[16.184,1.734]]){
    f.bar(u,f.grade(16.124)+v,-.418,.294,.184,.033,ivory)
    f.bar(u,f.grade(16.124)+v,-.398,.238,.063,.019,wine)
  }
  annaGrate(f,13.001,f.grade(13)+2.594,.423,.934)
  for(const [x,y,b,c,p]of [
    [15.15,-24.571,3.743,cream,'GGls'],[19.69,-24.35,2.631,blue,'g--'],
    [22.66,-24.265,2.351,green,'---s'],[26.181,-24.225,2.681,cream,'ggps'],
    [29.636,-24.36,2.894,lagoon,'--oo'],
    [35.331,-24.023,2.865,wine,'irgs'],[38.731,-23.486,2.582,green,'pgos'],
    [42.217,-23.282,2.626,cream,'girs'],[45.652,-23.019,2.531,grey,'ogis'],
    [49.298,-22.728,2.581,green,'igws'],[52.829,-22.448,2.758,cream,'wgos'],
    [56.174,-21.855,2.499,brown,'ilo']])stack(f,x,y,c,b,p)
  for(const [x,c,b]of [[19.702,cream,2.721],[22.591,cream,2.361]]){
    gallery(f,x,-20.831,b,c,4,2.53)
    if(x<21)gallery(f,x,-17.873,b,c,4,2.248)
  }
  tealCase(f,29.636,-24.36,2.894);tealCase(f,30.526,-20.769,3.078)
  sash(f,22.472,-24.162,1.187,2.301,green)
  metal(f,22.472,-24.252,2.284,iron,.714)
  for(const x of [23.963,26.706,32.879,40.669,50.238,55.073])light(f,x,f.grade(x)+3.994)
  for(const x of [25.16,27.427,31.151,51.408,53.996]){
    const y=f.grade(x),h=x<30?1.869:1.333
    f.column(x,y+.198,.269,.155,.106,.449,brown)
    f.column(x,y+h*.5,.272,.028,.047,h,oak)
    for(let i=-1;i<2;i++)f.ball(x+i*.176,y+h+i*.109,.29,.261,.419,.24,i?0x3d573c:0x415d31,7)
  }
  // Pale parapet ending in a turned urn at the high, St Mark end.
  const y=f.grade(58.132)
  f.box(58.207,y+.43,.193,1.712,.898,.415,stone)
  ledge(f,58.207,y+.936,1.936,.506)
  const u=57.715
  for(const [v,h,a,b,c] of [[1.019,.117,.187,.194,pale],[1.148,.159,.123,.201,stone],
    [1.276,.124,.229,.131,pale],[1.456,.27,.245,.224,stone],[1.622,.065,.26,.261,pale]])
    f.column(u,y+v,.251,a,b,h,c,12)
}

// The two arms of the green case share a level even though Old Mint
// descends steeply away from Melita. Each has its own supported slab.
// Both flanks terminate in one canted glass light carrying the flagpole.
function cornerCase(f,returning){
  const y=-10.557,d=.921,b=returning?5.213:5.782,c=0x28514b
  const dir=returning?1:-1,end=returning?0:f.L,x=end+dir*b/2,n=returning?6:5
  f.box(x,y-.135,d/2,b,.267,d+.111,pale)
  f.bar(x,y+1.632,.399,b,3.234,.788,0x283b36)
  f.bar(x,y+.531,d/2,b,1.056,d,c)
  for(let i=0;i<n;i++){
    const a=end+dir*b*(i+.5)/n,t=b/n
    f.bar(a,y+.502,.936,t-.117,.599,.041,marine)
    f.bar(a,y+.502,.954,t-.214,.498,.052,c)
    f.bar(a,y+.502,.979,t-.306,.411,.024,marine)
    f.bar(a,y+2.022,.884,t,1.965,.061,0x49585a)
    f.bar(a,y+2.027,.92,.037,1.669,.067,c)
    f.bar(a,y+1.811,.925,t,.051,.076,c)
    if(i<n-1)f.bar(a+dir*t/2,y+2.015,.944,.109,1.969,.116,c)
  }
  glass(f.w,f,x,y+1.117,.959,b,1.849)
  for(const v of [.096,1.036,2.49,3.066])f.bar(x,y+v,.497,b,.116,1.057,c)
  f.bar(x,y+3.173,.554,b+.177,.147,1.246,0x282b28)
  for(let j=0;j<5;j++){
    const u=end+dir*b*(.121+.195*j)
    for(const [v,a,q]of [[-.282,.24,.774],[-.507,.246,.546],[-.728,.209,.308]])
      f.box(u,y+v,q/2,.296,a,q,pale)
    f.box(u,y-.606,.41,.274,.626,.261,pale,0,-.748)
  }
  if(returning)return
  const frame=(u,h,v,b,a,t,col)=>{
    const [X,Z]=f.at(u,v)
    f.w.box(X,h,Z,b,a,t,col,f.yaw+pi/4)
  }
  frame(end+.228,y-.133,.228,1.283,.268,.652,pale)
  frame(end+.229,y+1.547,.229,1.289,3.096,.668,c)
  frame(end+.487,y+2.031,.487,1.127,1.822,.056,0x596666)
  frame(end+.506,y+2.031,.506,.067,1.822,.083,c)
  for(const h of [1.082,1.836,2.509,3.073])frame(end+.52,y+h,.52,1.277,.081,.064,c)
  frame(end+.309,y+3.186,.309,1.57,.143,.918,0x262825)
  frame(end+.523,y+.521,.523,1.04,.603,.063,marine)
  f.column(end+.677,y+3.622,.686,.025,.037,7.187,0xb2a899)
  for(const s of S){
    const t=s<0?white:0xba2933
    f.bar(end+.679+s*.086,y+6.345,.694,.181,1.017,.04,t,.005,-.05)
  }
  f.ball(end+.677,y+7.235,.686,.061,.071,.061,bronze)
  // Small corner cartouche above the flag.
  frame(end+.065,y+6.765,.065,.418,.622,.182,pale)
  for(const s of S)for(const v of [-.191,.152])f.ball(end+.143+s*.147,y+6.759+v,.143-s*.147,.116,.152,.129,pale)
  frame(end+.181,y+6.753,.181,.324,.421,.048,0xcbb594)
}
function ink(f,o){
  const {centre:x,width:b,depth:d,height:h}=o,y=f.grade(x),z=.111-d
  f.box(x,y+.029,-d/2,b,.095,d+.094,dark)
  f.box(x,y+h/2,-d+.026,b,h,.058,0x262a2b)
  for(const s of S){
    const a=x+s*b*.247
    f.bar(a,y+1.313,z,b*.434,2.069,.079,0x374246)
    f.bar(a,y+.381,z+.036,b*.442,.637,.071,coal)
    glass(f.w,f,a,y+.696,z+.066,b*.433,1.641)
    for(const t of S)f.bar(a+t*b*.224,y+1.287,z+.053,.047,2.498,.071,iron)
    f.bar(x+s*.093,y+1.183,z+.118,.021,.296,.044,0xc3b697)
    f.box(x+s*(b*.5+.086),y+h*.5,.083,.185,h,.154,dark)
  }
  f.bar(x,y+2.737,.017,b+.039,.429,.185,0x272525)
  label(f,x,y+2.734,.117,b-.126,.333,'INK CITY','#efe9da','#282627','Georgia')
  f.box(x,y+h+.076,.112,b+.431,.207,.229,stone)
}
function melitaStreet(f,doors){
  // Window order and successive tiers are visible behind the government
  // building in the 2018 view. Leave its work scaffold out.
  for(const [x,c,b,p] of [[1.972,spruce,2.618,'ggil'],[5.692,spruce,2.846,'igg'],
    [8.931,green,2.791,'gig'],[13.44,green,2.762,'ggg'],
    [16.708,cream,2.816,'gig'],[20.053,cream,2.752,'ggr'],[23.519,cream,2.594,'igg']]){
    stack(f,x,-14.676,c,b,p,3.761)
  }
  for(const x of [1.973,5.692,8.932,13.437,16.718,20.052,23.519]){
    if(f.top(x)>-2.52)sash(f,x,-4.327,1.037,1.16,green,'l')
  }
  light(f,24.981,-14.28,.672)
  ink(f,doors[4])
  const x=doors.at(-1).centre,y=f.grade(x)
  for(const [a,b] of [[27.615,1.377],[32.129,1.397],[36.971,1.43],[41.286,1.405]]){
    if(a!==36.971)sash(f,a,-15.805,b,3.157,spruce,'l')
    if(a!==41.286)profile(f,a,-10.857,b,3.562,spruce,'l')
  }
  for(const s of S)f.box(x+s*1.047,y+2.052,.112,.289,4.165,.206,pale)
  f.box(x,y+3.947,.127,2.36,.451,.243,pale)
  f.bar(x,y+3.33,.004,1.691,.626,.096,0x263638)
  f.bar(x,y+3.014,.082,1.716,.069,.061,spruce)
  f.bar(x+1.522,y+1.784,.114,.576,.451,.122,bronze)
  surface(f,['mh-office',960,1285,[856,848,935,849,940,915,859,912]],x+1.522,y+1.558,.18,.569,.443)
  ledge(f,x,y+4.223,2.451,.266)
  cornerCase(f,false)
}
function oldMint(f){
  cornerCase(f,true)
  const g=f.grade(4.146),a=4.075
  f.box(a,g+2.503,.123,1.735,3.04,.248,stone)
  sash(f,a,g+1.018,1.353,2.45,spruce)
  arc(f,a,g+3.49,.213,1.375,.634,.145,.251,pale)
  f.bar(a,g+3.531,.144,1.336,.221,.047,iron)
  for(let j=-6;j<=6;j++){
    const h=.599*Math.sqrt(1-(j/6.6)**2)
    f.bar(a+j*.1,g+3.528+h/2,.215,.101,h,.058,spruce)
  }
  ledge(f,a,g+4.456,2.065,.336)
  annaRail(f,a,g+1.041,1.506,spruce,.361)
  f.box(a,g+.474,.083,1.803,1.15,.192,stone)
  for(const x of [7.365,9.647]){
    annaGrate(f,x,-17.263,.672,1.321)
    sash(f,x,-14.392,.931,1.79,green)
    profile(f,x,-10.682,1.078,1.735,green,'l')
    for(const s of S)f.box(x+s*.717,-9.432,.098,.147,3.602,.196,pale)
  }
  ledge(f,8.509,-14.529,4.321,.32)
  ledge(f,8.509,-7.791,4.236,.326)
  open(f,12.658,-11.147,1.936,spruce)
  annaGrate(f,12.736,-13.476,.797,.934)
  for(const [x,c]of [[16.438,oak],[20.119,oak],[24.121,green]]){
    const y=-16.497
    sash(f,x,y+.121,1.396,2.954,c)
    arc(f,x,y+3.142,.176,1.36,.423,.175,.227,pale)
    profile(f,x,y+4.338,1.245,2.416,c,'l')
    sash(f,x,y+8.145,1.215,1.739,green)
  }
  for(const y of [-16.439,-12.276]){
    annaRail(f,20.251,y,10.459,iron,.684)
    for(let i=0;i<7;i++)consoleStone(f,15.491+i*1.587,y-.168,.661)
  }
  light(f,14.963,-16.686,.511)
}

function vassalli(f){
  // The old Melita corner stands above the rest of the stepped street.
  // Three paired window orders share their sills. The two lower frames
  // have different finishes and glazing subdivisions in the survey.
  const pairs=[
    [[154,554,369,559,346,854,145,853],[506,557,623,556,666,848,503,851]],
    [[267,377,372,377,357,463,257,465],[498,362,590,364,598,456,503,457]],
    [[299,202,381,200,377,249,293,251],[473,192,552,190,561,245,475,246]]
  ]
  for(const [i,[y,h,b]]of [[-15.173,2.873,1.413],[-10.843,2.201,1.333],[-6.965,1.904,1.224]].entries()){
    for(const [j,x] of [18.338,20.817].entries()){
      f.box(x,y+h/2,.083,b+.607,h+.569,.186,pale)
      f.bar(x,y+h/2,.189,b+.163,h+.174,.111,0x4a4134)
      surface(f,['mh-sash',960,1285,pairs[i][j]],x,y,.251,b,h)
      glass(f.w,f,x,y,.291,b,h)
      for(const s of S){
        f.box(x+s*(b/2+.179),y+h*.5,.159,.288,h+.489,.317,pale)
        f.box(x+s*(b/2+.276),y+h*.5,.235,.094,h+.487,.229,pale)
        f.box(x,y+h*.5+s*(h*.5+.114),.147,b+.479,.208,.293,pale)
      }
      f.bar(x,y+h*.5,.27,.051,h,.068,!i&&!j?spruce:cream)
    }
    ledge(f,19.584,y-.147,4.766,.379)
  }
  f.box(19.583,-4.611,.155,5.39,.226,.326,stone)
  ledge(f,19.583,-4.382,5.633,.553)
  stack(f,24.092,-14.003,green,3.054,'gos',3.662)
  stack(f,14.398,-16.289,cream,3.301,'sig',3.812)
  stack(f,9.892,-18.306,green,2.713,'ig',3.594)
  stack(f,5.91,-19.902,green,2.811,'gl',3.642)
  stack(f,2.01,-20.16,green,2.884,'ip',3.601)
  for(const x of [3.882,8.251,11.964,15.007,22.693]){
    const y=f.grade(x)
    annaGrate(f,x,y+1.511,.638,.866)
    if(x>12)annaGrate(f,x,y+.165,.712,.439)
  }
  light(f,12.172,-16.494)
}
function markEast(f){
  // The cream cases and ironwork follow the upper and lower plain walls
  // either side of the change into the classical, shuttered house.
  for(const x of [2.079,5.355,8.206,11.023,13.867,16.372]){
    const y=-20.109
    if(x<4)open(f,x,y,2.344,green)
    else profile(f,x,y,1.16,2.472,oak,x>10?'l':'')
    f.box(x,y-.377,.126,1.423,.414,.222,pale)
    for(const s of S){
      f.box(x+s*.439,y-.662,.144,.167,.348,.267,stone)
      f.box(x+s*.439,y-.916,.098,.136,.276,.198,stone)
    }
    profile(f,x,-15.694,1.181,2.541,oak,x===8.206?'o':'l')
    pediment(f,x,-12.662,1.765,.282,x<8.341)
    sash(f,x,-11.127,1.037,1.896,oak)
  }
  ledge(f,9.011,-11.989,17.903,.43)
  ledge(f,9.011,-7.877,17.903,.358)
  for(const x of [.507,17.916]){
    for(let i=0;i<22;i++)f.box(x,-24.899+(i+.5)*.774,.058,i%2?.501:.681,.766,.14,pale)
  }
  gallery(f,20.987,-19.785,2.682,cream,4,2.423)
  gallery(f,24.945,-19.709,2.991,cream,4,2.556)
  for(const [u,y]of [[20.987,-15.697],[24.945,-15.563],[29.584,-19.797]]){
    sash(f,u,y,1.27,2.562,brown)
    metal(f,u,y,1.915,iron,.698)
    for(const s of S)consoleStone(f,u+s*.691,y-.159,.666)
  }
  // A bentwood chair behind the narrow black railing.
  f.bar(29.628,-19.353,.397,.408,.068,.388,oak)
  for(const s of S)for(const v of [.257,.56])f.bar(29.628+s*.162,-19.564,v,.032,.433,.032,brown)
  f.bar(29.628,-18.968,.269,.391,.423,.059,oak)
  for(const x of [20.987,24.945,29.584]){
    if(x>28)sash(f,x,-15.351,.965,1.724,cream)
    sash(f,x,-10.975,1.004,1.562,cream,'l')
  }
  for(const x of [7.079,9.322,12.839,15.127,19.191,23.247,28.08])annaGrate(f,x,f.grade(x)+1.366,.734,.941)
  light(f,6.631,-20.431)
}
function markWest(f){
  for(const [x,b,c,p]of [[2.164,2.807,green,'ogis'],[5.795,2.676,green,'grss'],
    [9.963,2.803,cream,'-gis'],[13.838,2.701,cream,'gps'],[17.801,2.628,wine,'iwls']]){
    stack(f,x,-18.942,c,b,p,3.655)
  }
  profile(f,9.961,-18.738,1.227,2.179,green,'l')
  ledge(f,5.816,-15.888,11.496,.298)
  for(const [x,c,p]of [[22.297,cream,'gs'],[26.333,cream,'wi'],[30.186,sage,'gl'],
    [34.178,green,'io'],[38.882,green,'gs'],[42.503,grey,'pl']]){
    stack(f,x,-20.33,c,2.711,p,3.767)
  }
  for(const x of [22.297,26.333,30.186,34.178,38.882,42.503])
    sash(f,x,-13.601,1.032,1.491,green,x>30?'l':'')
  for(const x of [4.054,7.612,11.607,15.892,19.725,24.128,28.415,32.237,36.588,40.985]){
    const y=f.grade(x)
    annaGrate(f,x,y+1.491,.839,.942,x===24.128)
    if(x>12)annaGrate(f,x,y+.21,.813,.448)
  }
  for(const x of [7.195,23.575,36.898])light(f,x,f.grade(x)+3.896,.596)
  pots(f,30.238,-19.358,.893,.542)
}
