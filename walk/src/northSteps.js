import * as T from 'three'
import {surface} from './storefront.js'
import {ursulaFrame, gallery, sash, metal, ledge} from './ursulaCentral.js'
import {annaDoor,annaGrate,annaPipe,annaUnit,annaWire} from './annaStreet.js'
import {pediment} from './merchantsStone.js'
import {redCut,northEntrance} from './northRedDoor.js'

// The steps at Republic Street are on the other side of the crossing.
// Here the lane rises to the school recess and the church on Merchants.
const west=261426803,east=261426820,school=908814596,church=386907434
const stone='stone',pale='light',aged='dark',iron=0x282828,green=0x264939
const grey=0x849096,ash=0x8d8677,blue=0x345986,old=0x625445,sand=0xd0a45b
const teak=0x5c3a2f,cream=0xe2d1ae,slate=0x586467,teal=0x32645c
const S=[-1,1],pi=Math.PI
const western=[
  [3.29,1.586,.639,3.264,green,.636],[9.4,1.302,.53,2.945,teak],
  [14.22,1.252,.527,2.824,green],[18.605,1.609,.572,3.24,teak,.656],
  [24.13,1.177,.495,2.758,slate],[29.36,1.966,.704,3.105,old],
  [33.05,1.258,.532,2.742,teal],[39.45,1.375,.574,2.943,ash,.552],
  [43.56,1.089,.501,2.901,grey],[48.628,1.299,.627,2.886,teak],
  [52.212,1.37,.553,2.805,teak],[58.181,1.715,.704,3.225,green,.674],
  [64.42,1.279,.556,2.666,ash],[69.86,1.422,.594,2.897,slate,.553],
  [73.102,1.133,.437,2.505,old],[78.918,1.605,.637,2.997,teal],
  [84.5,1.231,.495,2.738,slate],[88.64,1.471,.551,3.032,old,.531],
  redCut
]
const eastern=[
  [5.598,1.212,.534,2.931,grey],[11.175,1.46,.572,2.766,teak],
  [14.129,1.182,.523,2.738,old],[18.699,1.372,.656,2.919,sand],
  [23.723,1.266,.528,2.878,cream],[27.232,1.54,.544,3.145,old,.535],
  [31.925,1.231,.577,2.874,slate],[34.965,1.336,.539,2.76,teak]
]
const schoolEntry=[[3.19,2.43,.832,3.569,teal]]
const mainEntry=[[6.06,1.96,.836,3.861,cream]]
function cuts(id,e){
  if(id===west&&e===1)return western
  if(id===east&&e===3)return eastern
  if(id===school&&e===9)return schoolEntry
  if(id===church&&e===1)return mainEntry
}
export function northStepsCuts(id,e){
  return cuts(id,e)?.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}

// Samples in the old land-use outline fell into the road. Use the interior
// DSM plateaux and a common datum through the corners on both side streets.
const runs={
  [west+'-1']:[[0,5,19.33],[5,11,16.98],[11,17,16.67],[17,22,17.02],[22,24,13.75]],
  [east+'-3']:[[0,3,0,-8.55],[3,7,13.83],[7,9,0,-6.93]],
  [east+'-4']:[[0,1,0,-6.93]],
  [school+'-9']:[[0,2,0,-6.694]],[school+'-0']:[[0,1,0,-6.694]],[school+'-1']:[[0,6,0,-6.694]],
  [church+'-0']:[[0,6,0,-5.22]],[church+'-1']:[[0,3,0,-5.22]]
}
function bands(id,e,bays){
  const runsHere=runs[id+'-'+e]
  if(!runsHere)return
  return runsHere.map(([i,j,rise,y])=>{
    const group=bays.slice(i,j)
    return [i*bays[0].width,j*bays[0].width,y??(group.reduce((s,b)=>s+b.ground,0)/group.length+rise)]
  })
}
export function northStepsRoofs(id,e,bays){
  const levels=bands(id,e,bays)
  if(!levels)return
  for(const [l,r,y]of levels)for(const b of bays)if(b.centre>=l&&b.centre<r){
    b.roof=y;b.seed=1
  }
}
export function northSteps(w,face,id,e,bays,piece){
  const levels=bands(id,e,bays)
  if(!levels)return false
  const row=cuts(id,e)??[]
  // Church parapet returns and pediment have a separate coursing profile.
  const f=ursulaFrame(w,face,row,bays,piece,id===church?[]:levels)
  if(id===church){
    if(e===1)magdalene(f)
    else flank(f)
  }else if(id===school||e===4)academy(f,id,e)
  else{
    row.forEach((a,i)=>a===redCut?northEntrance(w,f,f.cuts[i]):annaDoor(f,f.cuts[i],a[4],a[5]))
    if(id===east)houseEast(f)
    else houseWest(f)
  }
  return true
}

const corner=q=>['nc-republic',1920,1276,q]
const amber=corner([794,394,940,453,940,557,794,510])
const dark=corner([778,91,808,112,808,221,778,198])
const cool=['nc-laundry',1920,1280,[1778,91,1888,97,1886,335,1778,328]]
function room(f,x,y,b,c,n=4,d=.826,h=2.424){
  gallery(f,x,y,b,c,n,h,d)
  // A window on each return, directly visible looking down the street.
  for(const s of S){
    const g=new T.PlaneGeometry(d-.185,h-1.397)
    const uv=g.attributes.uv,[,W,H,p]=c===grey?cool:c===sand?amber:dark
    for(const [i,k]of [0,1,3,2].entries())uv.setXY(i,p[2*k]/W,1-p[2*k+1]/H)
    f.solid(x+s*(b/2+.027),y+.778+(h-1.397)*.5,d/2,g.rotateY(s*pi/2),c===grey?cool[0]:amber[0])
  }
}
function pipe(f,x){
  const y=f.grade(x)
  annaPipe(f,x,y+.055,Math.min(f.top(x-.1),f.top(x+.1))-y-.238,0x786552)
}
function ironWindow(f,x,y,b,h,c){
  sash(f,x,y,b,h,c)
  for(let i=0;i<=6;i++)f.bar(x+(i-3)*b*.154,y+h/2,.282,.022,h,.023,iron)
  for(const v of [.166,.849])f.bar(x,y+v*h,.287,b,.036,.037,iron)
}
function lines(f,ends){
  for(let i=1;i<ends.length;i++){
    const a=ends[i-1],b=ends[i],u=(a+b)*.5,y=f.grade(u)+3.641
    annaWire(f,[[a,y+.198,.265],[u,y,.336],[b,y+.206,.269]],.015,iron,8)
    f.box(a,y+.195,.158,.046,.096,.218,iron)
  }
}
function houseEast(f){
  const g=x=>f.grade(x),a=g(5.6),b=g(13.115)
  // VAL 875. Twin blue lights, grey three-pane room, grille, boxed
  // louvres and two square, stone-filled openings in the sunlit wall.
  ironWindow(f,1.6,g(1.6)+.803,1.47,1.494,old)
  sash(f,2.693,a+4.499,.947,.98,blue)
  room(f,5.595,a+3.271,2.074,grey,3,.881,2.529)
  f.bar(5.595,a+5.87,.482,2.316,.076,1.089,0x893e2b)
  ironWindow(f,7.513,g(7.513)+.91,1.02,1.292,grey)
  annaUnit(f,7.834,a+3.291)
  sash(f,5.6,a+6.57,1.228,1.809,ash,'l')
  for(const y of [a+6.642,a+9.803]){
    f.box(7.923,y+.664,.061,1.244,1.552,.103,aged)
    f.box(7.923,y+.664,.12,1.119,1.396,.078,stone)
    f.box(7.923,y-.055,.145,1.434,.106,.314,pale)
  }
  for(const x of [2.144,5.632,10.826])for(const v of [10.32,13.664])
    sash(f,x,a+v,1.038,1.646,ash,x===5.632?'l':'')
  sash(f,2.144,a+7.441,1.072,1.614,old)
  // Two unaligned ochre cases, over guarded mezzanine openings.
  for(const x of [11.153,14.133]){
    ironWindow(f,x,b+3.249,1.077,1.418,old)
    metal(f,x,b+3.222,1.376,iron,.367)
  }
  room(f,11.258,b+5.274,2.111,sand,3,.791)
  room(f,11.744,b+8.952,2.991,cream,5,.924,2.623)
  room(f,14.367,b+5.638,1.955,0xc2a471,3,.738)
  sash(f,14.443,b+9.567,1.131,1.766,old)
  for(const [x,c,caseLevel,w]of [[17.277,cream,2,2.482],[20.211,slate,1,2.748],[23.72,grey,2,2.641],
    [27.212,ash,0,2.578],[30.421,grey,1,2.863],[33.493,teal,2,2.794],[35.955,ash,0,1.731]]){
    const floor=f.top(x),n=floor-g(x)>15.15?4:3
    for(let j=0;j<n;j++){
      const y=floor-3.36*(n-j)+.176
      if(caseLevel===j+1)room(f,x,y,w,c,w>2.32?4:3)
      else{
        sash(f,x,y,1.117,1.916,c,(j===2&&x<23)?'o':'')
        if(!j&&x!==35.955&&x!==23.72)metal(f,x,y,1.965,iron,.639)
      }
    }
  }
  for(const x of [9.298,16.017,21.664,25.482,29.253,36.593])pipe(f,x)
  for(const x of [16.684,21.186,29.604])annaGrate(f,x,g(x)+.997,1.189,1.191)
  lines(f,[.39,4.161,9.164,16.047,22.568,28.84,36.578])
}

function houseWest(f){
  // Across the portal Axiak records a blind corner, dark green enclosures
  // at alternating heights and much shorter open iron balconies in between.
  const columns=[
    [1.721,old,'sssss'],[5.688,green,'gsgss'],[9.404,teak,'rsrss'],
    [12.732,green,'sggss'],[16.457,cream,'rssgs'],[19.131,old,'sssss'],
    [22.089,ash,'rsgs'],[25.349,grey,'ggss'],[29.331,slate,'ssrs'],
    [33.13,teal,'rgss'],[37.047,cream,'sgss'],[40.611,green,'rrss'],
    [43.59,ash,'gsss'],[48.613,old,'srss'],[51.752,old,'sggs'],
    [55.264,ash,'srss'],[58.172,green,'ggss'],[61.325,slate,'rsss'],
    [64.446,teal,'srss'],[68.318,grey,'rsgs'],[72.488,ash,'rsss'],
    [75.735,blue,'ggss'],[79.19,slate,'srss'],[82.278,old,'ssrs'],
    [85.56,cream,'sggs'],[89.712,ash,'grss'],[93.954,old,'srs'],[redCut[0],slate,'-ss']
  ]
  for(const [i,[x,c,pattern]]of columns.entries()){
    const first=f.top(x)-pattern.length*(i<6?3.151:i>=26?3.224:3.284)
    for(const [k,type]of [...pattern].entries()){
      if(type==='-')continue // First floor belongs to the cast-iron balcony.
      const y=first+k*(i<6?3.151:i>=26?3.224:3.284)
      if(type==='g')room(f,x,y,2.55+(i%2)*.218,c,4,.844,2.313)
      else{
        sash(f,x,y+(type==='r'?0:.253),1.03+i%3*.055,type==='r'?2.154:1.724,c,(i+k)%6?'':'l')
        if(type==='r')metal(f,x,y,2.179,iron,.651,k===0&&i%2===0)
      }
    }
  }
  for(const x of [5.934,11.64,16.45,21.385,26.124,36.416,41.644,46.133,55.171,61.017,
    67.058,75.569,81.693,86.485,91.72]){
    const y=f.grade(x)
    ironWindow(f,x,y+.803,1.115,1.533,slate)
    if(x===36.416||x===81.693)annaUnit(f,x,y+2.62)
  }
  for(const x of [7.656,16.986,21.128,31.402,38.479,45.41,53.683,62.562,70.964,77.479,83.379,92.548])pipe(f,x)
  for(const [a,b,y]of f.bands)ledge(f,(a+b)*.5,y-3.665,b-a,.227)
  lines(f,[.49,7.75,16.886,22.143,31.503,38.5,45.363,53.842,62.712,71.06,77.391,83.624,92.68])
}
function academy(f,id,e){
  const top=f.top(1),x=f.L/2
  // North Street rises a floor along the school. The classroom head
  // courses are level, with the undercroft visible at the lower end.
  const sills=[3.318,6.935,10.566]
  const finish=id===school?0xb8b8af:slate
  if(id===school&&e===9){
    annaDoor(f,f.cuts[0],teal)
    const g=f.grade(x)
    for(const s of S)f.box(x+1.467*s,g+1.857,.093,.238,3.797,.209,stone)
    ledge(f,x,g+3.912,3.517,.473)
    for(let i=-6;i<=6;i++)f.bar(x+i*.181,g+2.985,-.659,.029,.745,.053,iron)
    for(const u of [1.393,4.994])for(const sill of sills)sash(f,u,top-sill,1.238,1.943,finish)
    for(const u of [.52,f.L-.52])pipe(f,u)
    return
  }
  const long=e===1,n=long?7:1
  for(let i=0;i<n;i++){
    const u=(i+.5)*f.L/n,ground=f.grade(u)
    for(const sill of sills)sash(f,u,top-sill,1.386,1.986,finish)
    const low=Math.max(top-14.544,ground+.777)
    ironWindow(f,u,low,1.374,1.824,finish)
    if(low-ground>1.663)annaGrate(f,u,ground+.425,1.272,.713)
  }
  for(const sill of [sills[0],sills[2]])ledge(f,x,top-sill-.13,f.L,.243)
  if(long)for(const u of [.436,7.615,18.938,25.94])pipe(f,u)
}
const photo=p=>['ns-madalena',1658,2344,p]
function flank(f){
  const {L,box}=f,top=-5.22
  box(L/2,top-.104,.104,L,.233,.27,pale)
  ledge(f,L/2,top-1.264,L,.369)
  // The conservation description records just two lights in the otherwise
  // plain exposed side, framed by pilasters on the two corners.
  for(const x of [.647,L-.583]){
    const y=f.grade(x)-.44
    box(x,(top+y-1.458)/2,.076,.738,top-y-1.458,.178,stone)
    ledge(f,x,top-1.532,.927,.294)
  }
  for(const x of [L*.298,L*.708]){
    const y=top-5.923
    box(x,y+1.109,.082,1.58,2.601,.148,pale)
    surface(f,photo([774,838,898,844,896,1083,776,1079]),x,y,.165,1.212,2.218)
    ledge(f,x,y-.027,1.816,.342)
    ledge(f,x,y+2.523,1.833,.305)
    for(const s of S)box(x+.241*s,y+1.109,.179,.034,2.219,.044,iron)
  }
  for(let j=0;j<8;j++){
    const b=L/8,x=(j+.5)*b
    box(x,f.grade(x)+.41,.055,b,1.452,.129,aged)
  }
  const x=L-.232,y=f.grade(x)
  annaWire(f,[[x,y+5.676,.191],[x,y+6.044,.24],[x,y+6.261,.61],[x,y+6.729,1.718]],.041,slate)
  f.ball(x,y+6.735,1.793,.154,.101,.321,0xc7c7b8,9)
  box(x,y+5.953,.145,.183,.749,.168,iron)
}
function magdalene(f){
  const {L,box,ball,solid,column,bar}=f,x=6.06,g=f.grade(x),d=-.76
  // The principal planes follow the two entablatures, not the perspective
  // slope in the photograph. The shallow side wings stop below the scrolls.
  const band=(x,y,b,dep)=>ledge(f,x,g+y,b,dep)
  for(const [v,h,t,c]of [[14.296,.217,.257,pale],[13.038,.173,.389,aged],[12.834,.225,.31,stone],
    [12.606,.133,.247,pale],[7.168,.154,.483,aged],[7.003,.181,.402,pale],
    [6.785,.285,.343,stone],[6.582,.136,.276,pale]])
    box(x,g+v,t/2,L,h,t,c)
  for(const s of S){
    const side=x+s*3.64
    box(side,g+.532,.126,4.842,1.52,.276,aged)
    band(side,1.38,4.845,.42)
    box(side,g+1.203,.172,4.82,.135,.357,pale)
    for(const [r,b]of [[5.519,.992],[2.39,.659]]){
      const u=x+s*r
      for(const [l,h]of [[1.401,6.401],[7.226,12.317]]){
        box(u,g+(l+h)/2,.156,b,h-l,.32,stone)
        box(u,g+h,.184,b+.112,.176,.392,pale)
        box(u,g+h+.178,.194,b+.194,.183,.449,stone)
        band(u,h+.383,b+.285,.492)
      }
      if(r<3){
        band(u,10.945,.923,.499)
        for(let j=-1;j<=1;j++)box(u+.215*j,g+10.74,.346,.119,.173,.157,pale)
      }
    }
    const xx=x+s*3.599
    box(xx,g+4.249,.069,1.751,5.573,.161,stone)
    box(xx,g+4.353,.163,1.896,.069,.157,pale)
    // Carved swags contained wholly on each returned shoulder.
    const path=[],shape=new T.Shape()
    shape.moveTo(2.699,7.292);shape.lineTo(4.492,7.292)
    for(let i=0;i<=17;i++){
      const t=i/17,a=2.966+1.526*(1-t)**2.674,b=7.57+t*3.368
      shape.lineTo(a,b);path.push([x+s*a,g+b,.316])
      if(i%2===0)ball(x+s*a,g+b,.341,.084,.098,.087,pale)
    }
    shape.lineTo(2.699,10.933);shape.closePath()
    solid(x,g,.018,new T.ExtrudeGeometry(shape,{depth:.254,bevelEnabled:false}).scale(s,1,1),stone)
    annaWire(f,path,.059,aged,20)
    const u=x+2.409*s
    box(u,g+3.722,.248,.105,.533,.193,iron)
    box(u,g+3.727,.39,.067,.066,.313,iron)
    column(u,g+3.811,.537,.134,.083,.275,0xe1d3b2,6)
    column(u,g+3.989,.537,.041,.163,.107,iron,6)
    column(u,g+3.642,.537,.096,.03,.096,iron,6)
    for(let k=-1;k<=1;k++)bar(u+k*.104,g+3.801,.613,.017,.295,.018,iron,-k*.135)
    ball(u,g+4.078,.538,.037,.056,.037,iron)
  }
  // Panelled cream doors on three shallow stone treads in a deep reveal.
  box(x,g+2,d-.039,1.96,3.733,.077,0xcbb696)
  surface(f,photo([748,1502,926,1504,923,1824,748,1822]),x,g+.367,d+.004,1.941,3.466)
  for(let j=0;j<3;j++)box(x,g+.061+j*.121,-.124-.268*j,1.958,.124,.28,pale)
  for(const k of [-1,0,1])bar(x+k*.671,g+2.08,d+.017,.044,3.427,.049,0xc8b8a0)
  for(const v of [1.118,1.482,2.383,3.432])bar(x,g+v,d+.021,1.93,.045,.048,0xcbb89e)
  ball(x,g+1.561,d+.092,.052,.056,.071,0x8f6f44)
  for(const s of S){
    box(x+s*1.102,g+1.958,.139,.236,3.918,.302,pale)
    box(x+s*1.238,g+2.636,.133,.077,2.551,.272,stone)
    const u=x+s*1.478
    box(u,g+3.623,.14,.26,.826,.292,stone)
    surface(f,photo(s<0?[682,1480,714,1480,714,1576,682,1576]:[961,1482,996,1482,996,1577,961,1577]),
      u,g+3.133,.307,.349,.995,(a,b)=>.103*Math.sin(a*pi)*Math.sin(b*pi))
    const pts=[]
    for(let k=0;k<=15;k++){
      const a=k/15*pi*1.389,r=.715-.639*k/15
      pts.push([x+s*(.914+r*Math.cos(a)),g+4.649+r*Math.sin(a),.482])
    }
    annaWire(f,pts,.079,pale,17)
  }
  for(const [h,b,t]of [[3.992,2.602,.339],[4.24,2.953,.403],[4.536,3.328,.607],
    [7.739,1.815,.291],[10.798,2.081,.417],[11.387,2.442,.593]])band(x,h,b,t)
  box(x,g+4.265,.183,2.833,.431,.379,stone)
  box(x,g+11.06,.197,1.992,.486,.377,stone)
  const ringY=g+5.561
  const disc=new T.CircleGeometry(.64,36),uv=disc.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(776+uv.getX(i)*119)/1658,1-(1370-uv.getY(i)*115)/2344)
  solid(x,ringY,.207,disc,'ns-madalena')
  for(const [r,a,t,m]of [[.811,.109,.189,stone],[.721,.071,.297,pale],[.629,.033,.345,aged]])
    solid(x,ringY,t,new T.TorusGeometry(r,a,6,32),m)
  for(let i=-2;i<=2;i++){
    const l=2*Math.sqrt(.3969-(i*.243)**2)
    bar(x+i*.243,ringY,.228,.024,l,.042,iron)
    bar(x,ringY+i*.243,.231,l,.024,.042,iron)
  }
  surface(f,photo([774,838,898,844,896,1083,776,1079]),x,g+7.963,.093,1.287,2.567)
  for(const s of S){
    box(x+s*.727,g+9.26,.127,.162,2.831,.27,pale)
    box(x+s*.852,g+9.275,.113,.083,2.977,.231,stone)
  }
  for(let i=-2;i<=2;i++)bar(x+i*.249,g+9.252,.111,.026,2.581,.033,iron)
  for(const v of [8.021,8.739,9.927,10.521])bar(x,g+v,.116,1.289,.032,.038,iron)
  pediment(f,x,g+13.188,6.014,1.348,true,.286)
  box(x,g+14.659,.235,.511,.496,.447,stone)
  band(x,15.011,.648,.582)
  box(x,g+15.51,.204,.144,.911,.164,pale)
  box(x,g+15.658,.201,.756,.14,.169,pale)
}
