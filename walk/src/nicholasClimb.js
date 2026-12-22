import * as T from 'three'
import {annaFrame,annaDoor,annaWire,annaPipe,annaGrate} from './annaStreet.js'
import {sash,metal,ledge} from './ursulaCentral.js'
import {casework} from './hospitalLower.js'
import {glass,surface} from './storefront.js'
import {parked} from './parked.js'
import {westWall} from './nicholasPlan.js'
import {streetMark} from './hospitalWest.js'
import {lamp,cooling} from './nicholasStreet.js'

// Panek's two frames were exposed three seconds apart. Here u increases
// *towards* Republic, from the postbox at the Merchants Street end. The
// reverse sightline ends at u=51.18. The angled ironwork and reveals are
// separate from the photographic surfaces so they read in both directions.
const photo=q=>['sn-uphill',1680,1313,q]
const ivory=0xe2dac0,cream=0xd1bd93,iron=0x252628,stone='stone',chalk='light'
const S=[-1,1],wood=0x513b2c,smoke=0x615849,sea=0x769b8d,pine=0x27473f
const turquoise=photo([648,540,683,518,683,598,648,607])
const louvre=photo([692,162,707,146,707,246,692,264])
const paleWindow=photo([1004,532,1055,511,1055,646,1002,651])
const shutters=photo([606,577,638,559,638,601,606,616])
const saint=photo([1328,525,1350,522,1349,562,1327,565])
const shrine=photo([1488,2,1679,2,1679,144,1489,226])
const tablet=photo([1566,386,1655,360,1651,436,1561,454])
const lampBase=photo([884,565,899,562,899,597,884,600])
const corner=photo([875,264,881,260,881,345,875,345])
const oldWall=photo([710,438,747,427,747,523,710,534])
const runs=[
  // Centre, width, depth, height, paint, arch rise.
  [3.94,1.192,.54,2.81,pine],[7.49,1.743,.587,2.95,wood,.58],
  [12.87,1.318,.47,2.76,smoke],[16.48,1.467,.544,3.08,0x5c645f],
  [22.42,1.38,.571,3.05,wood],[25.83,1.116,.624,2.71,0x75604a],
  [29.67,3.103,.463,3.152,0x766f61],[33.25,2.037,.383,3.498,sea,.694],
  [40.66,1.305,.569,2.814,wood],[45.43,1.355,.599,2.754,0x31291f],
  [49.793,1.237,.522,2.91,0x252224]
]
export const climbDoors=runs.map(r=>r.slice(0,4))
const aperture=([centre,width,depth,height])=>({centre,width,depth,height})

// Elliptical stone with a stepped edge. The two pairs of diagonals bow in
// plan, as do the rings at the ends of each panel. A rectangular balcony
// here would hide the lamp, the downpipe and part of the second arch.
export function ironBow(f,x,y,r,d,soffit=chalk,mesh=false){
  const pt=(a,h)=>[x+r*Math.sin(a),y+h,.064+d*Math.cos(a)]
  const sweep=(a,b,h,k,t,n=8)=>annaWire(f,Array.from({length:n+1},(_,i)=>pt(a+(b-a)*i/n,h+(k-h)*i/n)),t,iron,n)
  for(const [p,b,t,c]of [[0,.044,.05,soffit],[-.05,.025,.107,soffit],[-.157,.013,.046,soffit]]){
    const q=new T.Shape()
    q.absellipse(0,0,r+b,d+b,0,Math.PI,false)
    q.closePath()
    f.solid(x,y+p,.064,new T.ExtrudeGeometry(q,{depth:t,bevelEnabled:false,curveSegments:14}).rotateX(Math.PI/2),c)
  }
  for(const h of [.031,.152,.876,1.022])sweep(-Math.PI/2,Math.PI/2,h,h,h===1.022?.025:.013,29)
  const n=mesh?4:6
  for(let j=0;j<=n;j++){
    const a=Math.PI*(j/n-.5),b=a+Math.PI/n
    const [u,,v]=pt(a,0)
    f.column(u,y+.519,v,.015,.014,1.013,iron,6)
    if(j===n)break
    for(const s of S){
      sweep(a,b,.51+.36*s,.51-.36*s,.012)
      for(const w of [a+.076,b-.076])annaWire(f,Array.from({length:11},(_,i)=>{
        const t=i*Math.PI/5
        return pt(w+.068*Math.cos(t),.52+s*.429+.066*Math.sin(t))
      }),.009,iron,10)
      if(mesh)sweep(a,b,.514+s*.353,.514,.011)
      else if(j===2||j===3)sweep(a,b,.512,.512+.347*s,.011)
    }
  }
}
function bowHouse(f,row,white){
  const [x,b,d,h,c]=row,y=f.grade(x),deck=y+(white?3.43:3.544)
  annaDoor(f,aperture(row),c)
  f.box(x,y+1.571,-d+.107,b-.253,1.909,.018,white?0x38443c:0x312620)
  for(const s of S){
    for(const [a,k,g]of [[.094,.178,.122],[.169,.049,.148],[.236,.055,.086]]){
      f.box(x+s*(b/2+a),y+h/2,g/2,k,h+.13,g,white?chalk:stone)
    }
    f.box(x+s*.356,y+h+.196,.111,.943,.152,.266,stone)
    f.box(x+s*.342,y+h+.296,.148,1.016,.059,.329,chalk)
  }
  for(let j=0;j<4;j++)f.box(x,deck-.269-j*.091,.223-j*.032,.667-j*.082,.102,.502-j*.081,white?chalk:stone)
  ironBow(f,x,deck,white?.958:.878,white?.714:.69,white?chalk:stone)
  const col=white?0xe2dfcf:wood
  f.box(x,deck+1.205,.036,1.274,2.437,.079,white?0x93876d:0x322720)
  surface(f,white?paleWindow:corner,x,deck+.052,.083,1.156,2.288)
  for(const s of [-1,0,1])f.bar(x+s*.573,deck+1.185,.099,.061,2.357,.048,col)
  for(const h of [.019,1.899,2.361])f.bar(x,deck+h,.119,1.205,.072,.051,col)
  if(white){
    glass(f.w,f,x,deck+.125,.144,1.057,2.173)
    surface(f,saint,x+1.097,y+1.787,.077,.169,.296)
    cooling(f,x-1.295,deck+1.196)
    for(const [u,v] of [[-.44,.661],[.088,.758]])f.bar(x+u,deck+1.04,v,.243,.052,.055,0xce5d33,.084)
    f.box(x-2.246,y+1.725,.059,1.256,1.387,.141,0x70624c)
    surface(f,paleWindow,x-2.246,y+1.056,.136,1.199,1.346)
    f.box(x-2.246,y+1.011,.126,1.392,.094,.259,chalk)
  }else{
    surface(f,lampBase,x+.928,y+1.857,.081,.206,.349)
    lamp(f,x+.946,y+2.323)
    for(const a of [x-.319,x-2.788,x-4.307])f.bar(a,deck+1.278,.458,.034,.042,.913,iron)
    for(let i=0;i<6;i++)annaWire(f,[[x-4.307,deck+1.298,.248+i*.116],[x-1.928,deck+1.155,.246+i*.116],[x-.319,deck+1.298,.244+i*.116]],.005,0xe4d9c1)
    annaGrate(f,x-2.63,y+.977,1.109,1.737)
    sash(f,x-2.63,deck+.239,1.159,1.882,wood,'l')
  }
}
function glazedCase(f){
  const x=48.072,y=f.grade(x),z=y+3.033,c=0x735335
  f.box(x,z+.697,.143,1.421,1.392,.292,wood)
  for(const s of S){
    for(const [a,d]of [[.691,.312],[.631,.318]])f.bar(x+s*a,z+.693,d,.046,1.362,.089,c)
    f.bar(x+s*.384,z-.101,.171,.064,.249,.282,iron,0,-.591)
    f.box(x+s*.389,z-.19,.092,.209,.221,.196,wood)
    f.box(x,z+.701+s*.661,.309,1.455,.085,.133,c)
  }
  surface(f,shrine,x,z+.082,.306,1.236,1.213)
  for(let j=-2;j<3;j++){
    f.ball(x+j*.198,z+.193+.066*(j%2),.331,.054,.049,.026,j%2?0xd1b788:0x8c3d32)
    for(const s of S)f.bar(x+j*.198+s*.037,z+.105,.318,.051,.107,.023,pine,s*.52)
  }
  glass(f.w,f,x,z+.074,.377,1.231,1.239)
  ledge(f,x,z+1.466,1.609,.411)
  surface(f,tablet,x,y+1.933,.064,.667,.441)
  f.box(x-.851,y+1.882,.098,.259,.321,.17,smoke)
  f.bar(x-.85,y+1.891,.193,.211,.263,.041,0x876d51)
  f.bar(x-.85,y+1.932,.221,.136,.018,.019,iron)
}
function archAndShutter(f){
  const arch=runs[7],[x,b,d,h,c,r]=arch,base=f.grade(x)
  annaDoor(f,aperture(arch),c,r)
  const leaf=h-r
  surface(f,turquoise,x,base+1.143,-d+.16,b-.121,leaf-1.222)
  for(let j=-5;j<=5;j++)f.bar(x+j*.177,base+leaf/2,-d+.173,.017,leaf-.114,.021,0x658578)
  f.bar(x,base+leaf/2,-d+.188,.054,leaf-.084,.049,0x527468)
  f.box(x+.398,base+2.05,-d+.201,.47,.543,.033,0xd2c4a9)
  for(let i=0;i<5;i++)f.bar(x+.394,base+2.146-.054*i,-d+.221,.341,.013,.017,0x8d846e)
  f.bar(x-.431,base+2.097,-d+.191,.31,.189,.082,0x988777)
  const [u,w,t,a]=runs[6],y=f.grade(u)
  f.box(u,y+a/2,-t+.057,w,a,.097,0x6f685d)
  for(let i=0;i<4;i++)surface(f,shutters,u,y+.112+i*.69,-t+.113,w-.086,.691)
  for(let i=0;i<27;i++)f.bar(u,y+.113+i*.104,-t+.119,w-.066,.019,.018,0x584f44)
  for(const s of S){
    f.box(u+s*(w/2+.197),y+1.504,.032,.398,3.588,.091,chalk)
    f.bar(u+s*(w/2-.024),y+1.357,-.216,.074,2.754,.174,smoke)
  }
  f.box(u,y+a+.146,.043,w+.793,.294,.092,chalk)
  f.box(u,y+a-.228,-.161,w,.457,.322,0xb6aa95)
  f.box(u,y+a-.478,-.183,w,.057,.322,iron)
  f.box(u,y-.073,-.166,w,.174,.669,'paving')
  lamp(f,30.123,y+6.081)
}

// The four nearer fields have different finishes. Mask plaster against
// every jamb rather than applying it across the opening.
function skin(f,l,r,top,c){
  const y=Math.min(f.grade(l),f.grade(r))-.342
  const slab=(a,b,lo)=>{if(b-a>.007)f.box((a+b)/2,(lo+top)/2,.005,b-a,top-lo,.05,c)}
  let cur=l
  for(const [u,b,,h] of runs)if(u>=l&&u<r){
    slab(cur,u-b/2,y)
    slab(u-b/2,u+b/2,f.grade(u)+h)
    cur=u+b/2
  }
  slab(cur,r,y)
}
function houses(f,roof){
  // The first 2018 DSM band is 44 m AMSL. Across the join by the
  // second balcony the eaves drop to 42 m.
  const edges=[0,5.86,10.79,14.494,18.093,23.97,27.281,35.31,37.775,42.10,47.034,f.L-48.52]
  const paints=[chalk,stone,'dark',stone,chalk,'dark',stone,stone,stone,0xe1dccb,0x837359]
  for(let j=1;j<edges.length;j++){
    const a=edges[j-1],b=edges[j],u=(a+b)/2,top=a>=37.77?-.66:1.334
    f.box(u,(roof+top)/2-.022,-2.565,b-a,top-roof+.044,5.124,stone)
    skin(f,a,b,top,paints[j-1])
    ledge(f,u,top,b-a,.287)
    f.box(u,top+.261,.012,b-a,.469,.298,stone)
    f.box(u,top+.532,.012,b-a,.087,.341,chalk)
  }
  // Keep the pitted central elevation relatively bare. The street
  // photograph shows isolated small vents on two staggered datums.
  for(const [x,y,b,h]of [[25.34,4.361,.636,1.108],[28.641,4.765,.557,.918],[31.183,4.89,.622,1.201],
      [33.58,5.626,.54,1.412],[36.205,6.008,.794,1.423],[38.681,6.32,.782,1.207],[40.825,6.551,1.172,1.686],
      [26.19,9.366,.547,1.29],[30.76,9.48,.769,1.361],[34.426,9.49,.459,1.066],[37.568,9.271,.815,1.593]]){
    const a=f.grade(x)+y
    f.box(x,a+h/2,.053,b+.138,h+.121,.061,0xac9776)
    surface(f,louvre,x,a,.093,b,h)
    f.bar(x,a+h/2,.115,.042,h,.044,cream)
    f.box(x,a-.043,.119,b+.248,.088,.195,stone)
  }
  for(const x of [23.061,27.66,32.13,36.38,40.685]){
    sash(f,x,-4.574,1.019,1.636,0x8c795d,'l')
  }
  for(const x of [43.143,45.428,49.793]){
    for(const y of [-11.24,-7.673,-4.377])sash(f,x,y,1.222,2.054,x>48?smoke:ivory,x<44?'l':'')
  }
  for(const [x,b,c,k] of [[1.497,2.26,ivory,2],[3.994,1.956,smoke,0],[7.498,2.668,0xc6b692,1],
      [10.715,2.096,smoke,0],[13.174,2.27,ivory,1],[16.476,2.675,0xb69b7b,3],
      [19.959,2.35,cream,0],[22.41,2.291,smoke,1]]){
    const deck=f.grade(x)+3.744
    for(let j=0;j<4;j++){
      const y=deck+j*3.393
      if((!j&&k===1)||(j===1&&k===2)||(j===2&&k===3))casework(f,x,y,b,2.516,c,4,false,true)
      else{
        const balcony=!j&&(k===3||x<4.2)
        sash(f,x,y+(balcony?.051:.261),1.124,balcony?2.35:1.927,c,j>1?'l':'')
        if(balcony){
          if(k===3)ironBow(f,x,y,.879,.596)
          else metal(f,x,y,1.959,iron,.538)
        }
      }
    }
  }
  // At long range only the near face of this small stone figure can
  // be made out. Its place is independently recorded on OSM.
  const u=19.54,y=f.grade(u)+3.166
  f.box(u,y-.061,.156,.612,.145,.389,stone)
  f.box(u,y+.046,.188,.724,.107,.424,chalk)
  f.column(u,y+.413,.191,.089,.192,.628,ivory)
  f.ball(u,y+.734,.18,.099,.133,.104,ivory)
  for(const s of S)f.ball(u+s*.104,y+.52,.217,.059,.145,.068,cream)
  f.box(u,y+1.024,.221,.764,.095,.452,chalk)
  for(const x of [9.78,18.055,24.051,38.936,47.028])annaPipe(f,x,f.grade(x)+.081,-f.grade(x)-1.173,x===38.936?0x9c5434:0xa3a09a)
  for(const u of [20.98,23.371,26.849,32.189,35.718,38.689,39.421,41.664]){
    const wide=u<27?.36:.488
    surface(f,oldWall,u,f.grade(u)+2.659,.036,wide,1.049)
  }
  annaWire(f,[[26.103,-10.961,.094],[32.892,-10.847,.105],[39.246,-11.844,.171],[42.21,-11.684,.201],[48.435,-12.456,.194]],.016,smoke,23)
  annaWire(f,[[36.261,-10.769,.118],[38.54,-12.433,.238],[41.657,-11.856,.189],[42.71,-10.332,.123]],.009,ivory,16)
  for(const i of [0,1,2,3,4,5,10])annaDoor(f,aperture(runs[i]),runs[i][4],runs[i][5])
  annaGrate(f,1.314,f.grade(1.314)+1.209,1.238,1.242,1)
  annaGrate(f,10.379,f.grade(10.379)+.932,1.296,1.711)
  annaGrate(f,19.768,f.grade(19.768)+1.12,1.036,1.42)
  lamp(f,14.744,f.grade(14.744)+3.612)
}
export const climbParking=[[54.12,0xe7e6e0],[59.59,0xf4f3ef],[64.275,0x293f53],[75.301,0x474344]]
function bays(w){
  const turn=-Math.atan2(1,.04025)
  for(const [z,c]of climbParking){
    parked(w,westWall(z)+1.177,z,turn,c)
    for(const s of S){
      const a=z+s*2.178,x=westWall(a)+2.284
      streetMark(w,[x-.741,a],[x,a],.077,0xd6bc79)
      streetMark(w,[x,a],[x-s*.028,a-s*.714],.076,0xd6bc79)
    }
  }
}
export function nicholasClimb(w,face,roof){
  const f=annaFrame(w,face)
  houses(f,roof)
  glazedCase(f)
  bowHouse(f,runs[9],true)
  bowHouse(f,runs[8],false)
  archAndShutter(f)
  f.finish()
  bays(w)
}
