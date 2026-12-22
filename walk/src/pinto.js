import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'

// Lower Fort St Elmo. The long side is viewed from Piazza Valletta.
// Keep the primary school courts distinct from the historic barracks.
const stores=247680420,school=908814596,annexe=908814597,homes=261426820,returnWall=908814595,notch=20163626
const pale='light',stone='stone',aged='dark',rock='rough',black=0x191818
const metal=0x372d29,rust=0x653e2e,iron=0x292726,limestone=0xc7af88
const sides=[-1,1],floor=-46.198,levels=[floor,floor+4.633,floor+9.117],roof=-30.603
const basil=q=>['pt-pinto',3862,2592,q],jeff=q=>['pt-grilles',960,640,q]
const fenestra=[
  jeff([324,100,348,106,348,180,324,174]),jeff([498,130,525,135,525,214,498,207]),
  jeff([705,162,735,168,735,261,705,254]),jeff([828,189,855,195,855,291,828,281]),
  basil([3299,1750,3353,1763,3352,1885,3299,1867]),basil([2990,1663,3033,1674,3032,1775,2991,1763])
]
const joinery=[
  basil([2068,1711,2119,1712,2115,1804,2068,1804]),basil([1842,1714,1890,1713,1890,1798,1840,1798]),
  jeff([367,95,393,102,393,199,367,192]),jeff([549,128,584,133,584,249,549,241]),
  basil([1846,1558,1892,1557,1892,1669,1845,1666]),basil([2068,1430,2111,1431,2111,1536,2069,1533]),
  basil([3553,1824,3666,1857,3667,2047,3551,1990]),jeff([756,168,787,174,787,289,756,281])
]
const wall=[
  basil([3682,1872,3815,1911,3814,2087,3681,2034]),
  basil([1704,1424,1733,1425,1731,1622,1704,1624]),
  basil([1908,1563,1957,1566,1957,1652,1909,1653]),
  basil([1335,1375,1512,1377,1512,1404,1335,1403]),
  basil([2016,1731,2054,1731,2054,1812,2016,1811])
]
const sheet=[
  basil([3203,1566,3431,1610,3376,1765,3145,1704]),
  basil([2895,1516,3054,1551,3002,1641,2840,1597]),
  basil([1814,1382,1990,1388,1986,1412,1802,1409]),
  basil([3431,1620,3663,1672,3612,1830,3388,1767])
]
// Individual profiles are cut once through the vertical stack. The
// intervening spandrels and floor slabs are put back in apertures().
const slot=(centre,width,depth,height)=>({centre,width,depth,height})
const short=[slot(4.102,1.28,.65,8.17),slot(12.383,1.392,.746,8.17)]
const back=[slot(2.365,1.572,.79,13.266),slot(10.748,1.716,.713,13.332),slot(18.287,1.758,.767,13.332)]
const long=(L=Math.hypot(85.41,44.90))=>Array.from({length:13},(_,j)=>{
  const wide=j===6||j===8
  return slot((j+.5)*L/13,wide?2.509:j===7?1.943:1.728,wide?1.145:.775+(j%3)*.059,13.43)
})
const plans={
  [stores]:{0:short,1:[],2:back,3:long,5:[],6:[],7:[]},
  [school]:{3:[],4:[],6:[],7:[]},
  [annexe]:{0:[],1:[],2:[],4:[],5:[]},[homes]:{0:[]},[returnWall]:{0:[]},[notch]:{1:[]}
}
export function pintoCuts(id,e,L){
  const v=plans[id]?.[e]
  return typeof v==='function'?v(L):v
}
function course(id,e,u,L){
  if(id===notch)return -15.958
  if(id===returnWall)return u<5?-7.619:-5.612
  if(id===school)return -6.694
  if(id===annexe)return -13.785
  if(id===homes)return u<13.93?-6.93:u<24?-6.721:-8.539
  if(e===0)return -30.512
  if(e===1)return -29.939
  if(e===6)return u>L-9?-28.99:-25.245
  if(e===7)return -30.176
  if(e===5)return -27.733
  return roof
}
export function pintoRoofs(id,e,bays,L){
  if(!plans[id]?.[e])return
  for(const b of bays){b.roof=course(id,e,b.centre,L);b.seed=1}
}
function edge(f,x,y,d,b,h,depth,m){
  f.bar(x,y+h/2,d,b,h,depth,m)
}
// Surface cutouts are deliberately in separate planes. The arched
// transoms, lower doors and bars cast independent shadows at eye height.
function grating(f,x,y,d,b,h,n,worn=false){
  for(let k=1;k<=n;k++){
    if(worn&&k===2)continue
    const phase=worn&&k===3?.053:0
    f.bar(x+(k/(n+1)-.5)*b,y+h/2,d,.021,h,.031,iron,phase)
  }
  for(let k=1;k<=3;k++)f.bar(x,y+h*k/4,d+.018,b+.034,.024,.026,metal)
}
function shutter(f,x,y,d,b,h,j){
  f.bar(x,y+h/2,d,b+.026,h+.025,.076,0x2b241e)
  const colour=[0x635648,0x345949,0x77634d,0x393e39,0x28534f][j%5]
  const total=Math.ceil(h/.167)
  for(let k=0;k<total;k++)f.bar(x,y+(k+.5)*h/total,d+.035,b-.091,h/total-.017,.054,colour,0,-.31)
  for(const s of sides)edge(f,x+s*(b-.076)/2,y,d+.056,.069,h,.062,colour)
}
function window(f,x,y,b,h,k,ogive=false){
  const cap=ogive?.693:0
  f.bar(x,y+h/2,.046,b+.11,h-cap+.071,.065,0x43392a)
  surface(f,fenestra[k%fenestra.length],x,y,.084,b,h,null,cap)
  for(const s of sides){
    const u=x+s*(b+.124)/2
    edge(f,u,y-.063,.104,.143,h-cap+.093,.145,k%2?0xb6a17c:limestone)
    edge(f,x+s*(b-.048)/2,y,.133,.036,h-cap,.033,0x342a21)
  }
  if(cap)arc(f,x,y+h-cap,.117,b+.02,cap,.138,.182,stone,11)
  else f.bar(x,y+h+.062,.103,b+.375,.16,.142,0xd2b78b)
  f.bar(x,y-.066,.125,b+.316,.139,.219,0xbba37d)
  grating(f,x,y+.009,.14,b-.048,h-.065-cap*.5,6,k%9===3)
}
function fill(f,x,b,d,y,h,m=stone){
  if(h>0)f.box(x,y+h/2,-d/2+.012,b+.024,h,d+.024,m)
}
function entrance(f,x,y,b,h,d,i,level,wide){
  const r=wide?.512:level===0&&i%3===1?.071:.243
  const opening=-d+.066,cap=y+h-r,coat=[0x285953,0x5c5d58,0x345157,0x676460,0x275549,0x775d41]
  const sample=wide?6:level===0?[0,1,4,3,0,7,3,0,5][i%9]:[2,5,3,7,4,5,0,3][(level+i)%8]
  f.bar(x,y+h/2,opening-.037,b+.036,h,.067,0x211d1a)
  const broken=(i+level*3)%4===0||wide
  const span=broken?b*.544:b
  surface(f,joinery[sample],x-(b-span)*.5,y,opening+.007,span,h-.026,null,broken?0:r)
  if(broken){
    const w=b-span,a=x+span/2
    edge(f,a,y,opening+.009,w-.021,h-.107,.024,0x141515)
    edge(f,a+w*.392,y,opening+.051,w*.145,h*.702,.06,coat[(i+level)%6])
    for(let k=0;k<3;k++)f.bar(a,y+h*.693+k*.362,opening+.059,w,.045,.046,rust)
  }
  const transom=y+h-(wide?1.202:.872)
  f.bar(x,transom,opening+.071,b,.085,.092,metal)
  if(!broken)edge(f,x,y,opening+.072,.063,transom-y,.079,coat[(i+level)%6])
  for(let k=-2;k<=2;k++)edge(f,x+k*b/5,transom,opening+.078,.025,h-(transom-y)-.124,.041,iron)
  for(const s of sides){
    edge(f,x+s*(b/2-.036),y,opening+.059,.072,h-r,.087,metal)
    f.box(x+s*(b/2+.111),(y+cap)/2,.117,.228,h-r+.034,.221,level?stone:aged)
    f.bar(x+s*(b+.042)/2,(y+cap)/2,.026,.042,h-r+.017,.081,0x856a49)
  }
  arc(f,x,cap,.125,b,r,.211,.206,level?stone:aged,11)
  // Cut the crown into the depth of the opening.
  for(let j=0;j<14;j++){
    const a=(j+.5)/7-1,t=r*(1-Math.sqrt(1-a*a))+.025
    f.bar(x+(.5+j-7)*b/14,y+h-.5*t,-d*.5,b/14+.003,t+.027,d+.033,0x9c8564)
  }
  f.box(x,y+.035,-d*.5+.028,b+.082,.083,d+.169,'paving')
}
function apertures(f,cuts,e){
  for(const [i,q]of cuts.entries()){
    const {centre:x,width:b,depth:d}=q,base=f.grade(x),end=base+q.height
    const main=e===3,wide=main&&(i===6||i===8)
    const s=e===0?2:3
    let cursor=base-.24
    for(let j=0;j<s;j++){
      const y=levels[j]+.012,h=(wide?3.815:3.694)-(e===0?.453:0)
      fill(f,x,b,d,cursor,y-cursor)
      entrance(f,x,y,b,h,d,i+(e===2?5:0),j,wide&&j===2)
      cursor=y+h
    }
    fill(f,x,b,d,cursor,end-cursor+.036)
    if(!main)continue
    for(const dir of sides){
      if(wide||(!i&&dir<0))continue
      const xw=x+dir*2.241
      for(let j=0;j<3;j++){
        const odd=i*3+j+(dir>0?1:0)
        const h=j===2?2.677:2.498,y=levels[j]+.914
        if(odd%23===0&&j)shutter(f,xw,y,.112,1.044,h,odd)
        else window(f,xw,y,j===2?1.108:1.018,h,odd,i===7&&j===2)
      }
    }
    if(wide||i===7){
      const b=5.891,y=levels[2]+.07,h=1.806
      arc(f,x,y+h,.279,b,2.359,.276,.395,stone,20)
      for(const dir of sides)f.box(x+dir*(b/2+.136),y+h/2,.282,.277,h,.4,stone)
      f.box(x,y+h+2.454,.314,.403,.341,.446,pale)
    }
  }
}

// The narrow eaves run over two flights of external galleries. Their
// rusty canopy has a short offset over the broad upper arches.
function corrugated(f,a,b,y){
  const x=(a+b)/2,n=Math.ceil((b-a)/3.775),span=(b-a)/n
  const z=1.073,depth=2.228
  f.bar(x,y-.08,z,b-a,.087,depth,0x67402f,0,.276)
  for(let i=0;i<n;i++){
    const spec=sheet[i%4],u=a+(i+.5)*span
    const board={solid(c,h,d,g,m){g.rotateX(-Math.PI/2+.276);f.solid(c,h,d,g,m)}}
    surface(board,spec,u,y-depth/2,z,span+.006,depth)
    for(let j=0;j<14;j++){
      const c=u+(j-6.5)*span/14
      f.bar(c,y+.009,z,j%4?.021:.034,.038,depth+.034,j%5===0?0x985c3d:0x633c2a,0,.276)
    }
  }
  f.bar(x,y-.347,2.117,b-a,.108,.102,0x713f28)
  f.bar(x,y+.259,.039,b-a,.169,.149,rust)
}
function rail(f,l,r,h,d,level){
  const L=r-l,x=(l+r)/2
  for(const t of [.181,.913])f.bar(x,h+t,d,L+.053,.046,.051,metal)
  const n=Math.ceil(L/.166)
  for(let k=1;k<n;k++){
    const broken=level===0&&l>7&&((Math.floor(l*3)+k)%119===0)
    const bent=level===0&&l>2&&k%16===7
    if(!broken)f.bar(l+L*k/n,h+.543,d,.022,.761,.027,k%4===0?rust:iron,bent?.074:0)
  }
}
function galleries(f,a,b,n,main){
  const d=1.624
  // Stand the return posts clear of the two tall reveals. The same
  // positions carry the decking and rail panels on both tiers.
  const nodes=Array.from({length:n+1},(_,j)=>a+(b-a)*j/n+(main?0:j===3?-1.31:j===1?.46:0))
  for(const y of levels.slice(1)){
    f.bar((a+b)/2,y-.128,.793,b-a,.162,1.659,0x544338)
    f.bar((a+b)/2,y-.153,d,b-a,.237,.153,rust)
    f.bar((a+b)/2,y-.218,d+.052,b-a,.053,.166,metal)
  }
  for(let j=0;j<=n;j++){
    const x=nodes[j],g=f.grade(x)
    f.column(x,(g-33.044)/2,d,.044,.059,-33.044-g,metal,7)
    f.column(x,g+.155,d,.104,.116,.322,rust,7)
    // The occupied footprint is only the foot of a cast-iron stanchion.
    const [X,Z]=f.at(x,d)
    f.w.block(X,Z,.161,.161,f.yaw)
    edge(f,x,g+.065,d,.057,-33.161-g,.092,j%5?0x472f25:0x302723)
    for(const h of [levels[1],levels[2],-33.06]){
      f.bar(x,h-.149,.877,.114,.144,1.719,metal)
      f.bar(x,h-.411,1.313,.062,.782,.061,rust,0,.799)
      for(const offset of [-.173,-.061])f.column(x,h+offset,d,.096,.088,.065,metal,7)
    }
    if(j===n)break
    const span=nodes[j+1]-x
    for(let i=1;i<=2;i++){
      const y=levels[i],gap=main&&i===1&&(j===4||j===13||j===21)||main&&i===2&&j===12
      if(!gap)rail(f,x,x+span,y,d,i-1)
      else{
        rail(f,x,x+span*.51,y,d,i-1)
        f.bar(x+span*.508,y+.537,d,.047,.941,.04,iron,.042)
      }
      for(let k=0;k<11;k++){
        if(gap&&k===9)continue
        f.bar(x+(k+.5)*span/11,y-.035,.788,span/11-.016,.062,1.572,
          [0x887362,0x7c7064,0x62554b,0x807164][(j+k)%4])
      }
    }
    // Open scaffold rails across the road-facing half of the lower galleries.
    if(main&&j<=11){
      for(const h of [2.733,3.677,6.929,7.933,8.77])
        f.bar(x+span/2,floor+h,d+.119,span+.056,.024,.026,0x6b655c,Math.sin(j*19+h)*.012)
      edge(f,x,floor+.041,d+.115,.041,8.856,.039,0x6f6657)
      for(let k=0;k<3;k++)f.bar(x,floor+5.917+k*.995,.902,.029,.041,1.683,0x756b5e)
      if(j%3===0)f.bar(x+span/2,floor+6.814,d+.043,Math.hypot(3.38,span),.026,.027,0x727366,.742)
    }
  }
  if(main){
    const left=6*f.L/13,right=9*f.L/13
    corrugated(f,a,left,-32.716)
    corrugated(f,left,right,-32.447)
    corrugated(f,right,b,-32.716)
  }else corrugated(f,a,b,-32.716)
  for(let j=0;j<2;j++){
    const height=levels[1+j]+.129
    for(const [u,v] of [[a,.102],[b,-.102]]){
      f.bar(u+v,height+.795,d/2,.046,.053,d,iron)
      for(let k=0;k<9;k++)f.bar(u+v,height+.395,(k+.5)*d/9,.024,.792,.028,metal)
    }
  }
}
function chain(f,a,b,y,depth=.124){
  const width=b-a
  for(const [z,h,t,m]of [[-.374,.221,.189,aged],[-.228,.151,.384,stone],[-.121,.064,.308,aged],[-.051,.093,.493,pale]])
    f.box((a+b)/2,y+z,depth,width+.013,h,t,m)
}
function parapet(f,L){
  chain(f,0,L,roof)
  const count=13,b=L/count
  for(let j=0;j<count;j++){
    const x=(j+.5)*b
    for(const h of [.089,1.027]){
      f.box(x,roof+h,-.062,b+.016,.156,.56,stone)
      f.bar(x,roof+h+.083,-.038,b+.009,.054,.639,h<1?0x766451:0xd4c399)
    }
    f.box(x-b*.5+.413,roof+.541,-.036,.826,1.014,.523,stone)
    f.bar(x-b*.5+.416,roof+.984,-.02,.967,.093,.636,limestone)
    // Neck, bulb and foot resolve as separate pieces in the skyline.
    for(let k=0;k<17;k++){
      const u=x-b/2+1.013+k*(b-.939)/17
      f.bar(u,roof+.509,-.075,.104,.744,.148,0xbda27c)
      f.bar(u,roof+.711,-.094,.194,.231,.202,k%5?0xb89b6d:0x8c7656)
      f.bar(u,roof+.338,-.091,.171,.178,.2,limestone)
      f.bar(u,roof+.234,-.09,.239,.143,.241,0xb29c79)
    }
    for(let k=0;k<5;k++)f.bar(x+(k-2)*b/5,roof-.521,.166,.318,.16,.347,0xbea989)
    if(j%3===1||j===12){
      const u=x-.409
      f.box(u,roof+.778,-4.443,1.518,1.63,1.344,aged)
      f.box(u,roof+1.655,-4.443,1.734,.162,1.526,stone)
      for(const s of sides){
        f.bar(u+s*.375,roof+1.233,-3.763,.291,.452,.039,0x393229)
        f.bar(u+s*.375,roof+1.459,-3.713,.32,.062,.14,0xae936d)
      }
    }
  }
  f.box(L-.319,roof+.551,-.07,.628,1.065,.568,stone)
  for(const x of [4.078,37.77,63.42,72.381,88.055]){
    for(let k=0;k<9;k++)f.ball(x+Math.sin(k*3.8)*.627,roof+.138-k*.058,.21,.264,.239,.256,
      [0x4c5833,0x626537,0x434723][k%3],5)
  }
}
function stain(f,x,y,w,h,index){
  // Small, irregular islands of remaining limewash on the masonry.
  // The narrow wall samples are never stretched over a full storey.
  const n=x*17.92+y*.814,phase=Math.sin(n*.961)
  if(phase<-.53)return
  const source=index===3?2:index
  const b=w*(.36+.25*Math.abs(Math.cos(n))),t=Math.min(h*.37,b*(source===1?2.52:1.19))
  const patch={solid(u,v,d,g,m){
    const a=g.attributes.position
    for(let i=0;i<a.count;i++){
      const X=a.getX(i)/b,Y=a.getY(i)/t
      const jag=.89-.48*(2*Y)**4+.133*Math.cos(n+Y*43)
      a.setX(i,b*(X*jag+.065*Math.sin(Y*19+n)))
      a.setY(i,t*(Y*(.98-.4*(X*2)**4)+.058*Math.sin(X*32+n)))
    }
    f.solid(u,v,d,g,m)
  }}
  surface(patch,wall[source],x+w*.112*Math.cos(n*13),y+.11+(h-t-.31)*Math.max(0,phase),.027,b,t)
}
function paving(f){
  // Weeds at the thresholds and loose spalls on the bare parade ground
  // remain below ankle height. No debris colliders across the approach.
  for(let i=0;i<73;i++){
    const u=1.335+((i*13.8173)%(f.L-3.39)),d=.843+Math.abs(Math.sin(i*6.292+12))*1.071+(i%4===0?3.88+3.01*Math.sin(i):0)
    const [x,z]=f.at(u,d),h=f.w.ground(x,z)
    for(let k=0;k<7;k++){
      const rock=i%5===0,sz=rock?.113:.068,c=rock?[0xb6a381,0xa68c6b,0xb4a286]:[0x42482d,0x585629,0x313820]
      f.bar(u+Math.sin(i*8+k)*.483,h+.035,d+.296*Math.cos(i+3*k),sz,.091,sz*.779,c[k%3],.9*Math.cos(i-k),.397)
    }
  }
}
function mainGallery(f,cuts){
  const L=f.L
  parapet(f,L)
  apertures(f,cuts,3)
  galleries(f,.854,L-.282,26,true)
  for(let i=1;i<=12;i++){
    const x=L*i/13
    for(const y of levels)stain(f,x,y+.015,i%3?1.263:1.066,4.477,i===4&&y===floor?4:(i+2)%4)
    f.bar(x,levels[2]-1.48,.11,.041,10.164,.044,0x705e4e)
    if(i%3===0)annaWire(f,[[x-3.797,levels[1]-.183,1.597],[x,levels[1]-.579,1.775],[x+4.736,levels[1]-.132,1.683]],.014,iron,10)
  }
  for(const u of [9.593,24.421,47.387,61.908,83.421]){
    f.column(u,floor+6.528,.192,.047,.051,13.132,0x624839,7)
    for(let k=0;k<6;k++)f.bar(u,floor+.925+k*2.073,.181,.138,.076,.182,0x382e29)
  }
  paving(f)
}
function portico(f,cuts){
  const L=f.L
  apertures(f,cuts,2)
  galleries(f,8.237,L-.908,4,false)
  chain(f,0,L,roof)
  for(const x of [.67,4.059,5.596,7.663]){
    // Two separate orders on the return pier. A dark slot remains
    // between them, framed by dressed square imposts and heavy caps.
    f.box(x,floor+7.375,.264,1.059,14.826,.514,stone)
    const [X,Z]=f.at(x,.326)
    f.w.block(X,Z,1.367,.672,f.yaw)
    for(const [h,b,t,d,m] of [[.433,1.364,.839,.683,aged],[.946,1.219,.21,.597,pale],
      [13.964,1.159,.168,.652,aged],[14.177,1.382,.247,.721,pale],
      [14.416,1.54,.23,.943,stone],[14.805,1.731,.258,1.162,aged]]){
      f.box(x,floor+h,d*.5-.027,b,t,d,m)
    }
  }
  for(const x of [8.852,13.708,15.331,20.846,21.814]){
    const b=x>20?.526:1.068
    for(let i=0;i<3;i++)stain(f,x,levels[i]+.039,b,4.421,(i+Math.floor(x))%5)
  }
  // Five high lights behind the eaves and the two small gable ends.
  const t=roof+4.635
  f.box(L/2,(t+roof)/2,-5.347,L-.184,t-roof,7.421,stone)
  const g={...f,solid:(x,y,d,geom,m)=>f.solid(x,y,d-1.631,geom,m),
    bar:(x,y,d,...args)=>f.bar(x,y,d-1.631,...args),box:(x,y,d,...args)=>f.box(x,y,d-1.631,...args)}
  chain(g,0,L,t)
  for(const [j,x]of [1.838,6.815,11.127,15.19,19.541].entries()){
    window(g,x,roof+1.112,1.368,2.218,3+j)
    if(j===1||j===4){
      for(const s of sides)g.box(x+s*1.992,roof+2.118,.166,.539,4.374,.513,stone)
      g.box(x,t-.333,.217,4.476,.236,.454,pale)
      for(const s of sides)g.box(x+s*1.063,t+.291,.176,2.289,.245,.446,pale,-s*.304)
      g.box(x-1.978,t+.209,.203,.64,.809,.806,stone)
    }
  }
  // Truncated chimney groups silhouetted behind the raised end house.
  for(const x of [.693,3.169,6.21,17.118]){
    f.box(x,t+.488,-5.23,.832,1.183,1.068,aged)
    f.box(x,t+1.146,-5.23,.992,.173,1.169,pale)
    f.bar(x,t+.778,-4.683,.258,.411,.039,0x423832)
  }
}
function gateEnd(f,e,bays,cuts){
  const L=f.L,t=bays[0].roof
  chain(f,0,L,t)
  if(e===0){
    apertures(f,cuts,e)
    for(const [k,x]of [3.827,9.062,13.885].entries()){
      window(f,x,floor+10.171,1.296,2.157,k)
      f.box(x,floor+12.537,.137,1.671,.169,.302,aged)
    }
    for(const x of [1.657,6.167,10.479,15.111])stain(f,x,floor+.198,.691,6.653,1)
    for(const x of [.484,15.977]){
      f.box(x,floor+7.357,.09,.731,14.762,.16,stone)
      for(let j=0;j<17;j++)f.bar(x,floor+.604+j*.843,.186,.829,.377,.079,0xb19976)
    }
    for(const u of [1.291,5.745,15.127])f.bar(u,floor+7.048,.125,.309,.33,.213,0x302821)
  }else if(e===1){
    for(const y of levels)window(f,L/2,y+.998,1.09,2.526,1,true)
  }else{
    for(const u of [1.247,4.342])window(f,u,t-2.335,.664,1.517,3)
  }
}
// The seaward side abuts a different, much higher terrace. It has
// recessed service vents and parapets, not a second set of galleries.
function seaBack(f,e,bays){
  for(const {centre:x,width:b,roof:y} of bays){
    const g=f.grade(x),h=y-g
    f.box(x,y-.221,-.06,b+.011,.292,.436,aged)
    f.box(x,y-.063,-.055,b+.024,.121,.505,stone)
    if(h>2.536&&e===5){
      f.bar(x,y-1.273,.056,.965,.641,.083,0x282521)
      for(let j=0;j<7;j++)f.bar(x+(j-3)*.127,y-1.272,.122,.038,.704,.045,metal)
      f.bar(x,y-.889,.09,1.145,.129,.161,0xbba483)
    }
    if(h>4.623){
      f.box(x,y-3.764,.054,b,.141,.103,aged)
      f.bar(x,y-2.439,.071,.271,.367,.086,0x5f503e)
    }
  }
  const L=f.L
  if(e===5){
    // The back course continues above the main rooftop and stands off
    // the higher bastion. Model the turn above the clipped end in plan.
    const y=bays[0].roof
    f.box(L/2,(y+roof)/2,-.348,L,y-roof,.695,aged)
    for(let j=0;j<13;j++){
      const u=(j+.5)*L/13
      f.box(u,y+.421,-1.489,1.107,.986,1.144,stone)
      f.box(u,y+.927,-1.489,1.319,.127,1.283,pale)
      for(const s of sides)f.bar(u+s*.263,y+.658,-.906,.228,.277,.032,0x584936)
    }
  }
  if(e===6){
    for(const [i,x]of [2.924,13.576,21.188,38.445,49.716].entries()){
      const t=course(stores,e,x,L)
      f.box(x,t+.377,-1.414,1.554,.877,1.338,stone)
      f.box(x,t+.834,-1.409,1.739,.171,1.576,pale)
      f.bar(x,t+.492,-.729,.372,.387,.044,i%3?0x342b24:iron)
    }
  }
}

// Valletta Primary School. The civic block has a four-storey range on
// North Street, plus a low link beside the sunken yard and a higher wing
// on Merchants. The two private courts remain closed to the walk.
const classroom=q=>['ev-school',960,960,q]
const northLight=classroom([412,93,494,146,493,209,412,160])
const shadeLight=classroom([356,289,400,315,400,368,356,346])
function classroomPane(f,u,g,b,h,guard,shaded){
  f.bar(u,g+h/2,.042,b+.121,h+.159,.056,0x47463d)
  surface(f,shaded?shadeLight:northLight,u,g,.079,b,h)
  glass(f.w,f,u,g+.022,.087,b-.046,h-.062)
  const steel=0xaaa797
  for(let i=0;i<4;i++)edge(f,u+b*(i/3-.5),g-.032,.104,.056,h+.075,.059,steel)
  for(let j=0;j<=5;j++)f.bar(u,g+h*j/5,.109,b+.041,.054,.066,steel)
  f.box(u,g-.093,.106,b+.192,.14,.264,pale)
  if(guard){
    for(let i=0;i<10;i++)edge(f,u+(.5-(i+.5)/10)*b,g-.06,.164,.025,h+.099,.021,metal)
    for(const y of [.139,.535,h-.296])f.bar(u,g+y,.178,b+.094,.036,.035,iron)
  }
}
function schoolCourt(f,id,e,bays){
  const L=f.L,t=bays[0].roof,low=id===annexe
  chain(f,0,L,t,-.056)
  if(low&&e===1){
    f.bar(L/2,t-1.26,.076,1.782,.477,.122,0x212424)
    for(let i=0;i<12;i++)f.bar(L/2+(i-5.5)*.148,t-1.25,.159,.045,.525,.044,0xa7a396)
    return
  }
  const groups=Math.max(1,Math.round(L/(low?6.35:5.902)))
  const span=L/groups,n=span>5.45?3:2
  const sills=low?[t-3.496]:[t-3.318,t-6.935,t-10.566,t-14.187]
  for(let j=0;j<groups;j++){
    const x=(j+.5)*span
    const pilaster=j*span+.145
    f.box(pilaster,(t+f.grade(pilaster))/2,.086,.276,t-f.grade(pilaster),.218,pale)
    for(let k=0;k<n;k++){
      const u=x+(k-(n-1)*.5)*(span-.681)/n,g=f.grade(u)
      for(let l=0;l<sills.length;l++){
        const y=sills[l]
        if(y<g+.369)continue
        classroomPane(f,u,y,(span-.691)/n-.221,low?1.894:1.963,y-g<2.845,(j+l+k)%5===0)
      }
    }
  }
  for(const h of sills){
    if(h>f.grade(L/2)+.362)f.box(L/2,h-.222,.107,L,.107,.274,stone)
  }
  if(low){
    f.box(L/2,t+.041,-.227,L,.176,.457,pale)
    for(let j=0;j<Math.floor(L/9);j++){
      const x=(j+.5)*L/Math.floor(L/9)
      f.box(x,t+.081,-2.526,1.526,.167,1.342,aged)
      f.bar(x,t+.231,-2.526,1.289,.212,1.163,0x888d8a)
    }
  }
  for(const u of [.415,L-.322]){
    const g=f.grade(u)
    f.column(u,(g+t)/2,.174,.046,.054,t-g,0x968d76,7)
  }
}
function homeCourt(f,id,bays){
  const start=id===homes?13.924:0,L=f.L
  for(const {centre:x,width:b,roof:t}of bays)chain(f,x-b*.5,x+b*.5,t,-.037)
  const east=id===returnWall
  for(const [j,x]of (east?[1.774,5.675,9.775]:[16.167,19.845,23.79,27.726]).entries()){
    const y=course(id,0,x,L)
    for(let k=0;k<3;k++){
      const h=y-3.245-3.524*k
      if(f.grade(x)+.568>h)continue
      if((k+j)%3===0)shutter(f,x,h,.083,1.127,1.923,j+k)
      else{
        classroomPane(f,x,h,1.073,1.826,false,true)
        for(const s of sides)edge(f,x+s*.735,h-.031,.105,.296,1.888,.061,east?0xd6cfc0:0x667872)
      }
    }
    if(j%2===0)f.column(x+.992,(y+f.grade(x))/2,.147,.04,.045,y-f.grade(x),0x74654f,7)
  }
  if(start)f.box(start/2,-14.257,-.011,start,.197,.276,aged)
}
export function pinto(w,face,id,e,bays,piece){
  const cuts=pintoCuts(id,e,face.L)
  if(!cuts)return false
  const f=annaFrame(w,face)
  if(id===stores){
    if(e===3)mainGallery(f,cuts)
    else if(e===2)portico(f,cuts)
    else if(e===5||e===6)seaBack(f,e,bays)
    else gateEnd(f,e,bays,cuts)
  }else if(id===school||id===annexe)schoolCourt(f,id,e,bays)
  else if(id===notch)chain(f,0,f.L,bays[0].roof,-.141)
  else homeCourt(f,id,bays)
  f.finish()
  return true
}
