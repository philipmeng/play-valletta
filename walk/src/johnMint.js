import {annaFrame,annaPipe,annaDoor,annaGrate,annaWire,annaRail} from './annaStreet.js'
import {gallery,sash,metal,ledge,pots} from './ursulaCentral.js'
import {arc,crown} from './merchantsStone.js'
import {consoleStone} from './christopher.js'
import {surface,glass} from './storefront.js'

// The St John junction is staggered. The little blue shrine is on the
// opposite, south side of Old Mint, against the rear of the priory.
const houses=730429469,S=[-1,1]
const stone='stone',pale='light',aged='dark',iron=0x292b29,ebony=0x242522
const ivory=0xddd6bd,white=0xece6d7,deep=0x25423f,green=0x406157,sage=0x76877b
const oak=0x76503c,blackwood=0x45322b,wine=0x733a37,grey=0x727470
const row=plan=>plan.map(([centre,width,depth,height,colour,rise])=>({centre,width,depth,height,colour,rise}))
const entries={
  0:row([[2.18,1.51,.62,3.27,deep,.539],[6.23,1.286,.516,3.05,oak,.402],
    [9.26,1.037,.485,2.816,blackwood],[12.64,1.695,.674,3.37,blackwood,.79],
    [17.341,1.411,.5,3.104,ivory,.38],[21.62,2.31,.696,3.39,green,.69],
    [24.011,1.005,.476,2.584,sage],[27.693,1.387,.56,3.081,wine,.61],
    [31.676,1.572,.635,3.407,wine,.717],[35.846,1.433,.524,3.414,oak,.573],
    [40.19,1.677,.63,3.23,blackwood,.808],[44.23,1.55,.563,3.021,deep,.402],
    [47.891,1.253,.415,2.696,sage],[52.428,1.619,.59,3.085,grey,.403],
    [56.705,1.299,.46,2.917,green,.515]]),
  1:row([[2.033,1.471,.586,2.921,green,.488],[6.125,1.093,.46,2.621,oak],
    [9.722,1.596,.623,3.23,blackwood,.726],[14.304,1.842,.588,3.004,sage,.263],
    [17.494,1.192,.479,2.693,grey],[21.543,1.302,.545,2.621,green]])
}
// Exclusive end index and surveyed absolute cornice level. Match the
// corner's relatively low roof across the turn onto St John Street.
const roofs={0:[[6,-5.804],[8,-8.087],[10,-7.408],[12,-11.005],[14,-12.044]],
  1:[[2,-12.044],[4,-11.394],[6,-12.915]]}
export function johnMintCuts(id,e){if(id===houses)return entries[e]}
export function johnMintRoofs(id,e,bays){
  if(id!==houses||!roofs[e])return
  let j=0
  for(const [end,h] of roofs[e])while(j<end)bays[j++].roof=h
}
export function johnMint(w,face,id,e,bays,piece){
  const doors=johnMintCuts(id,e)
  if(!doors)return false
  const f=annaFrame(w,face)
  let a=0
  for(const [end,h] of roofs[e]){
    const b=end*f.L/bays.length
    crown(f,a,b,h,.362)
    f.box((a+b)/2,h-.842,.044,b-a,.122,.137,stone)
    a=b
  }
  for(const o of doors)annaDoor(f,o,o.colour,o.rise)
  if(e===0)mintHouses(f)
  else johnHouses(f)
  let last=.14
  for(const x of e===0?[.43,10.782,19.275,25.187,33.663,42.293,50.178,58.63]:[.539,7.871,15.987,23.211]){
    const y=f.grade(x),top=bays[Math.floor(x*bays.length/f.L)].roof
    annaPipe(f,x,y+.1,top-y-.879,0x766654)
    if(x-last>1){
      const mid=(x+last)*.5,h=f.grade(last)+3.701
      annaWire(f,[[last,h,.133],[mid,(h+y+3.51)/2,.154],[x,y+3.736,.136]],.013,iron)
    }
    last=x
  }
  f.finish()
  return true
}

function openRail(f,x,y,b,c=deep,rail=iron,plants=false){
  sash(f,x,y+.117,1.263,2.414,c)
  metal(f,x,y,b,rail,.681,plants)
  for(const s of S)consoleStone(f,x+s*(b/2-.259),y-.16,.648)
}
function clothes(f,x,y,b,d){
  for(const s of S)f.bar(x+s*b/2,y,d*.5,.034,.036,d,ivory)
  annaWire(f,[[x-b/2,y,d],[x,y-.098,d],[x+b/2,y,d]],.007,iron)
  for(const [dx,l,w,c] of [[-.368,.89,.54,0xcbb8a9],[-.134,.66,.401,white],[.093,1.04,.594,0xb4bfc6],[.361,.763,.541,0xd8d3c9]]){
    const u=x+dx*b,t=y-.098+dx*dx*.392
    f.bar(u,t-l*.5,d,w,l,.023,c,dx*.074,-.015)
    f.bar(u,t-l+.047,d+.017,w,.019,.025,0xa89f93,dx*.074)
    for(const s of S)f.bar(u+s*w*.38,t+.007,d+.013,.025,.062,.045,oak)
  }
}
function mintHouses(f){
  // Above St Mark the parapet remains level through three narrow houses.
  for(const [x,c] of [[2.18,deep],[6.23,deep],[12.64,oak],[17.341,ivory],[21.83,green]]){
    if(x===2.18||x===12.64||x===21.83)gallery(f,x,-19.297,2.972,c,5,2.721,.862)
    else openRail(f,x,-19.297,2.214,c,x===17.341?ivory:iron,x===6.23)
    if(x===17.341||x===6.23)gallery(f,x,-14.826,2.703,c,4,2.634,.816)
    else sash(f,x,-14.369,1.261,2.048,c,x===12.64?'l':'o')
    sash(f,x,-10.392,1.162,1.767,c,x===17.341?'l':'')
    ledge(f,x,-8.367,1.717,.328)
  }
  for(const [x,y]of [[9.193,-18.91],[9.193,-14.26],[9.193,-10.13],[23.998,-14.37]]){
    sash(f,x,y,.71,1.401,oak,'l')
  }
  for(const [x,y]of [[4.405,1.18],[15.01,1.609],[29.54,.609],[38.086,1.34],[46.154,.681],[54.635,1.651]])
    annaGrate(f,x,f.grade(x)+y,.751,.975,y>1)
  for(const [x,y]of [[4.11,.274],[10.659,.24],[15.172,.247],[19.659,.307],[33.372,.218],[49.68,.26]])
    annaGrate(f,x,f.grade(x)+y,.632,.336)
  clothes(f,17.341,-13.184,2.674,1.276)
  for(const [a,b,y] of [[.07,10.684,-15.451],[10.757,19.185,-7.657],[19.451,25.211,-15.501],
    [25.337,33.693,-20.741],[33.842,42.137,-16.147],[42.325,50.498,-20.775]]){
    f.box((a+b)/2,y,.062,b-a,.127,.192,pale)
    f.box((a+b)/2,y-.117,.039,b-a,.093,.14,stone)
  }
  for(const [x,c] of [[27.693,wine],[31.676,wine],[35.846,oak],[40.19,blackwood]]){
    const y=x<33.8?-20.156:-19.889
    if(x===31.676||x===35.846)gallery(f,x,y,3.238,c,5,2.609,.839)
    else openRail(f,x,y,2.445,c,iron,x===27.693)
    if(x===40.19)gallery(f,x,-15.339,2.754,c,4,2.335,.765)
    else sash(f,x,y+4.683,1.333,2.004,c,x===31.676?'o':'')
    sash(f,x,y+8.402,1.13,1.623,c,x===35.846?'l':'')
  }
  // Lower roofs and plainer stone openings opposite the blue niche.
  for(const [x,c] of [[44.237,deep],[47.891,sage],[52.428,grey],[56.705,green]]){
    const y=x<50?-20.139:-20.059
    if(x===44.237)gallery(f,x,y,2.864,c,4)
    else if(x===52.428)openRail(f,x,y,2.496,c,ivory)
    else sash(f,x,y+.199,1.303,2.084,c,'o')
    sash(f,x,y+4.237,1.171,1.831,c,x===52.428?'l':'')
  }
  pots(f,56.705,-19.882,.363,.887)
}
function johnHouses(f){
  for(const [x,y,b,h]of [[4.044,1.73,.724,.915],[11.978,.812,1.082,1.297],[19.36,1.94,.771,1.027],[21.549,2.933,1.184,1.122]])
    annaGrate(f,x,f.grade(x)+y,b,h)
  // Keep shared sills level on the steep descent, with smaller half-storey
  // windows in the extra space gained at the lower end.
  for(const [x,c]of [[2.033,green],[6.125,green],[9.722,ivory],[14.304,ivory],[17.593,deep],[21.547,green]]){
    const y=x<8?-20.059:x<16?-21.25:-22.287
    if(x===2.033)openRail(f,x,y,2.289,c)
    else sash(f,x,y+.23,1.273,2.291,c,x===9.722?'o':'')
    sash(f,x,y+4.411,1.211,2.065,c,x===6.125?'l':'')
    if(x>8&&x<16)sash(f,x,y+7.348,1.122,1.103,c)
    if(x>16&&x<20)annaGrate(f,x,f.grade(x)+3.473,.919,.956)
  }
  for(const y of [-21.495,-17.041]){
    annaRail(f,12.043,y,7.167,iron,.682)
    for(let i=0;i<5;i++)consoleStone(f,9.018+i*1.506,y-.171,.615)
  }
  clothes(f,12.376,-15.441,2.677,1.013)
  for(const [a,b,y]of [[.092,7.861,-16.267],[8.107,15.704,-14.186],[15.976,23.568,-18.374]])
    ledge(f,(a+b)/2,y,b-a,.194)
}

// Match the photographed 2022 case, not the peaked silver housing on the
// 2012 inventory sheet. Keep each part on its own plane, with the icon
// behind a hinged glazed door. All UVs refer to the registered photograph.
const sample=q=>['zk-icon',960,1280,q]
const painting=sample([359,365,691,369,692,773,351,769])
const inscription=sample([431,985,603,982,605,1108,428,1110])
const cards=sample([454,926,620,924,619,963,452,962])
const votive=sample([402,849,422,849,422,892,403,892])
function carmel(f,x){
  const g=f.grade(x),y=g+1.764,blue=0x799db1,shadow=0x638ca2,glint=0x9ab4c0
  const brass=0xc29657,clay=0xaa795a,ivory=0xf0e7d2
  // The pale lower niche is set into two broad jambs and extends under
  // the newer blue shelf. The memorial plaque is set well back from it.
  f.box(x,g+.854,.037,1.442,1.85,.098,0xd5c3a6)
  for(const s of S)f.box(x+s*.606,g+.869,.102,.229,1.843,.21,pale)
  f.bar(x,y-.319,.092,.368,.273,.04,0x896c50)
  surface(f,inscription,x,y-.449,.115,.362,.262)
  for(const s of S)for(const t of S)f.ball(x+s*.166,y-.319+t*.113,.119,.008,.008,.006,0xb39b76,5)
  f.bar(x,y+.718,.142,1.397,1.444,.291,blue)
  f.bar(x,y+.063,.311,1.092,.137,.066,ivory)
  f.bar(x,y+.681,.282,.825,.977,.049,0x2f444a)
  f.bar(x,y+.681,.308,.816,.967,.039,blue)
  f.bar(x,y+.681,.329,.719,.872,.012,shadow)
  surface(f,painting,x,y+.257,.339,.696,.849)
  glass(f.w,f,x,y+.257,.369,.696,.849)
  for(const s of S){
    f.bar(x+s*.374,y+.681,.354,.052,.963,.077,blue)
    f.bar(x,y+.681+s*.452,.353,.713,.054,.078,blue)
    const u=x+s*.55
    f.bar(u,y+.738,.33,.138,1.338,.189,blue)
    for(const a of [-.037,0,.037]){
      f.bar(u+a,y+.663,.427,.011,.827,.009,shadow)
      f.bar(u+a+.005,y+.663,.429,.003,.822,.007,glint)
    }
    for(const [v,b,h,d]of [[.086,.181,.169,.172],[.173,.159,.019,.169],
      [1.162,.158,.019,.164],[1.177,.177,.013,.191],[1.261,.169,.021,.18],
      [1.286,.179,.028,.197],[1.303,.178,.012,.194],
      [1.363,.174,.029,.171],[1.393,.201,.031,.188],[1.427,.236,.042,.193],
      [1.466,.267,.031,.21],[1.491,.294,.022,.223]])
      f.bar(u,y+v,.376,b,h,d,ivory)
    f.column(x+.407,y+.681+s*.347,.37,.005,.005,.086,clay)
  }
  f.ball(x-.387,y+.694,.402,.011,.011,.008,brass)
  f.ball(x-.387,y+.694,.408,.006,.004,.004,ebony)
  for(const [v,h,d,c] of [[1.269,.028,.363,ivory],[1.291,.014,.397,white],
    [1.304,.014,.367,ivory],[1.376,.019,.334,ivory],[1.397,.023,.355,white],
    [1.438,.059,.376,ivory],[1.476,.016,.408,white]])f.bar(x,y+v,d/2,1.124,h,d,c)
  for(const [v,b,h,d,c]of [[-.079,1.31,.071,.377,shadow],[-.038,1.362,.032,.436,blue],
    [-.013,1.438,.029,.494,shadow],[.008,1.49,.018,.539,glint]])f.bar(x,y+v,d/2,b,h,d,c)
  surface(f,cards,x+.037,y-.139,.401,.35,.084)
  f.bar(x+.037,y-.097,.393,.351,.083,.01,ivory)
  for(const a of [-.233,.113]){
    const u=x+a
    f.column(u,y+.067,.433,.024,.021,.096,0x9c1823,10)
    f.column(u,y+.117,.433,.027,.028,.01,0xc32d36,10)
    f.ball(u,y+.123,.433,.011,.016,.011,0xec4c3b)
    surface(f,votive,u,y+.021,.458,.039,.087)
  }
  // Fix the little brass cross to the stone, above the flat white cornice.
  f.bar(x+.013,y+1.684,.353,.018,.306,.047,brass)
  f.bar(x+.013,y+1.746,.353,.208,.018,.047,brass)
  f.bar(x+.013,y+1.681,.175,.013,.036,.354,0x926c41)
  f.box(x+.881,y-.111,.076,.147,.114,.121,white)
  f.bar(x+.881,y-.11,.146,.086,.012,.021,grey,-.38)
  annaPipe(f,x-.948,g+.247,6.157,0x956340)
  f.column(x-.948,g+1.622,.127,.083,.086,2.809,0xd3c3a2)
}
function serviceDoor(f,x,b,h,c,r=0){
  const y=f.grade(x),bottom=y+.082,H=h-r
  f.box(x,y+.032,.061,b+.34,.202,.177,aged)
  f.bar(x,bottom+H/2,.047,b,H,.076,ebony)
  const n=Math.round(b/.147)
  for(let j=0;j<n;j++)f.bar(x+b*((j+.5)/n-.5),bottom+H/2,.094,b/n-.008,H-.038,.043,c)
  for(const s of S){
    f.box(x+s*(b/2+.122),bottom+H/2,.094,.248,H+.108,.201,stone)
    f.bar(x+s*b*.451,bottom+H/2,.127,.078,H,.039,c)
    f.bar(x,bottom+H*(.5+s*.442),.127,b-.095,.119,.038,c)
    f.bar(x+s*b*.364,bottom+H*.381,.146,.219,.047,.027,iron)
  }
  f.bar(x,bottom+H/2,.12,.027,H,.046,iron)
  f.ball(x+.081,bottom+1.14,.198,.044,.049,.048,0x94784b)
  if(r){
    // The fanlight ends at the intrados. No rectangle of dark glass
    // projects into the spandrels.
    const n=26
    for(let j=0;j<n;j++){
      const a=b*((j+.5)/n-.5),t=r*Math.sqrt(1-(2*a/b)**2)
      f.bar(x+a,bottom+H+t/2,.047,b/n+.002,t,.069,ebony)
      if(j%2)f.bar(x+a,bottom+H+t/2,.102,.023,t,.028,grey)
    }
    arc(f,x,bottom+H,.14,b,r,.239,.287,stone)
    f.box(x,bottom+h+.121,.156,.289,.362,.325,pale)
    f.bar(x,bottom+H,.156,b,.105,.067,c)
  }else f.box(x,bottom+H+.116,.104,b+.528,.224,.211,aged)
}
function cell(f,x,y,b,h,c,style='',guard=false){
  sash(f,x,y,b,h,c,style)
  for(const s of S)f.box(x+s*(b/2+.111),y+h/2,.106,.197,h+.392,.224,stone)
  f.box(x,y+h+.151,.122,b+.48,.219,.24,stone)
  if(guard){
    for(let i=-3;i<=3;i++)f.bar(x+i*b/8,y+h*.5,.263,.023,h,.026,iron)
    for(const t of [.183,.513,.842])f.bar(x,y+h*t,.267,b,.027,.03,iron)
  }
}
export function johnMintCore(w,face,edge,top){
  if(edge!==4&&edge!==5)return false
  const f=annaFrame(w,face),mint=edge===5
  crown(f,0,f.L,top,.459)
  const axes=mint?[3.46,8.217,12.356,16.634,20.885,25.169,29.439,33.701,37.98,42.32,46.523,50.758,55.011,59.263]:[2.25,6.914,11.531]
  // A single long masonry roof on the church side. The windows follow
  // level floor lines, while the secondary doors follow the street grade.
  for(const dy of [-1.062,-5.893,-15.684]){
    f.box(f.L/2,top+dy,.072,f.L,.119,.193,stone)
    f.box(f.L/2,top+dy+.097,.115,f.L,.074,.257,pale)
  }
  for(let j=0;j<axes.length;j++){
    const x=axes[j]
    const bay=mint?j:j+14
    if(mint&&j===0){
      carmel(f,x)
      cell(f,x,f.grade(x)+3.928,.932,1.238,blackwood,'l')
    }else if(bay!==7&&bay!==10&&bay!==11&&bay!==14){
      cell(f,x,top-19.281,1.193,2.237,green,bay%3?'':'l',true)
    }else if(bay===7||bay===14)annaGrate(f,x,top-18.961,1.087,1.241)
    if(bay!==10&&bay!==11){
      cell(f,x,top-14.278,1.311,2.643,bay%4===1?sage:deep,bay%5===1?'l':'')
      ledge(f,x,top-14.303,1.805,.353)
    }else annaGrate(f,x,top-13.36,.862,1.277)
    cell(f,x,top-9.637,1.216,2.139,bay%4?deep:sage,bay%6===2?'o':'')
    cell(f,x,top-4.384,.969,1.512,bay%3?green:sage,bay%5===4?'l':'')
    if(bay%2===0){
      f.box(x,top-.922,.253,.231,.169,.633,aged)
      f.box(x,top-.943,.578,.121,.076,.016,iron)
    }
  }
  const drains=mint?[.332,10.183,23.344,35.874,48.774,61.163]:[.459,9.778,14.054]
  for(const x of drains){
    const y=f.grade(x)
    annaPipe(f,x,y+.207,top-y-1.374,0x877361)
  }
  for(const [x,b,h,c,r] of mint?[[8.217,1.446,2.821,green],[20.88,2.447,3.864,blackwood,1.021],
    [33.702,1.624,3.191,deep,.54],[44.341,1.789,2.777,oak],
    [52.76,1.237,2.681,blackwood],[59.262,1.431,2.867,sage,.513]]:[[2.251,2.087,3.454,blackwood,.72],
    [11.535,1.473,2.944,deep]])serviceDoor(f,x,b,h,c,r)
  for(const x of mint?[6.064,12.355,16.633,25.168,29.44,37.99,42.316,46.523,50.757,55.01,57.104]:[5.473,8.362]){
    const y=f.grade(x)
    annaGrate(f,x,y+1.697,.909,1.202)
    annaGrate(f,x,y+.31,.691,.414)
  }
  let start=mint?4.758:.472
  for(const x of drains)if(x>start){
    const y=f.grade(start)+3.727,h=f.grade(x)+3.767
    annaWire(f,[[start,y,.119],[(start+x)*.5,(y+h)*.5-.093,.131],[x,h,.134]],.013,iron)
    start=x
  }
  f.finish()
  return true
}
