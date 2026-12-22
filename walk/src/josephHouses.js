import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'
import {annaFrame,annaDoor,annaPipe,annaGrate,annaWire,annaUnit} from './annaStreet.js'

// Street order as seen from the French Curtain. The first two fronts
// are on the return from Republic Street. Each roof band follows samples
// inside the footprint, independent of the stairs immediately outside it.
const block=1335597174
const iron=0x222521,milk=0xdcdcd2,bronze=0x83664a,grey=0x858580,green=0x344e43
const bayCuts=plans=>plans.map(([centre,width,depth,height,col,curve])=>({centre,width,depth,height,col,curve}))
const high=bayCuts([[1.736,1.335,.481,2.974,green,.45],[6.583,1.693,.66,3.104,0x6c4231],
  [11.097,1.318,.618,2.887,0x52412c],[15.734,1.187,.592,3.056,0x586571,.502],
  [20.31,1.46,.737,2.903,green]])
const low=bayCuts([[10.196,1.38,.628,2.714,0x526672],[14.275,1.255,.62,2.844,bronze,.488],
  [18.076,1.18,.461,2.79,green],[22.571,1.53,.525,2.829,0x6e302b],
  [27.582,1.273,.611,2.882,milk],[32.561,1.407,.563,2.866,0x474c51,.452],
  [38.583,1.412,.695,3.03,bronze,.496],[43.058,1.354,.624,2.94,green],
  [49.736,1.355,.586,2.83,0x715644],[54.712,1.571,.719,2.996,grey,.652],
  [59.644,1.33,.577,2.874,green],[64.936,1.335,.531,2.867,bronze]])
const bands=[[-11.482,3],[-15.247,5],[-16.453,9],[-19.597,12],[-19.804,15],[-20.309,17]]
export function josephCuts(id,e){if(id===block)return e===5?high:e===6?low:undefined}
export function josephRoofs(id,e,bays){
  if(id!==block)return
  if(e===5)for(const [i,b]of bays.entries())b.roof=[-11.879,-12.525,-13.586,-13.586,-11.482,-11.482][i]
  if(e===6)for(const [i,b]of bays.entries())b.roof=bands.find(([,end])=>end>i)[0]
}
// Rectified small panels from the oblique view taken from across the road.
// The panorama is a second, almost frontal, observation of the lower houses.
const p=q=>['fj-corner',1152,768,q]
// Pick texture BETWEEN the cables, window jambs and balcony shadows. The
// wire and the pipe have their own geometry and must only appear once.
// Registration of the 900 × 841 corner detail in the original photograph.
const detail=q=>['fj-corner',3976,2652,q.map((v,i)=>i%2?181+1730*v/841:476+1850*v/900)]
const stone=detail([346,9,407,37,407,139,346,120])
const white=detail([441,636,552,633,551,691,441,675])
const ochre=detail([390,486,507,491,506,586,390,584])
const plaster=detail([558,279,608,295,608,351,558,339])
const pane=p([437,199,467,206,467,254,437,247])
const recess=p([420,135,443,145,444,177,421,169])
const sash=p([486,342,504,345,504,377,486,375])
const warm=p([548,268,566,271,566,299,548,298])
const wood=p([274,100,318,78,318,141,274,159])
const limestone=['fj-curtain',13312,2996,[9193,1513,9249,1513,9251,1610,9192,1610]]
const doors=['fj-curtain',13312,2996,[9879,1693,9939,1693,9939,1750,9879,1750]]
const S=[-1,1]
function wash(f,l,r,base,top,sample,unit=2.31){
  const nx=Math.ceil((r-l)/unit),ny=Math.ceil((top-base)/1.673)
  const w=(r-l)/nx,h=(top-base)/ny
  const [key,W,H,[a,b,c,d,e,g,k,m]]=sample
  const render=sample!==stone&&sample!==limestone
  // Mirror the painted render at joints. Keep the stone courses upright.
  const patches=[sample[3],[c,d,a,b,k,m,e,g],[k,m,e,g,c,d,a,b],[e,g,k,m,a,b,c,d]]
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
    const patch=patches[i%2+(render?2*(j%2):0)]
    surface(f,[key,W,H,patch],l+(i+.5)*w,base+j*h,.026,w+.002,h+.002)
  }
}
function window(f,x,y,b,h,col,sample,r=0){
  f.box(x,y+(h-r)/2,.061,b+.17,h-r+.133,.065,0x38352f)
  surface(f,sample,x,y,.104,b,h,null,r)
  if(r)arc(f,x,y+h-r,.107,b,r,.139,.181,'light')
  else f.box(x,y+h+.072,.083,b+.316,.134,.218,'stone')
  for(const s of S){
    f.box(x+s*(b+.066)/2,y+(h-r)/2,.111,.087,h-r+.082,.167,'light')
    f.bar(x+s*(b-.051)/2,y+(h-r)/2,.15,.064,h-r,.047,col)
    f.bar(x,y+(h-r)*(1+s)/2,.16,b,.062,.058,col)
  }
  if(h>1.9)f.bar(x,y+h-r-.326,.168,b,.057,.058,col)
  f.bar(x,y+(h-r)/2,.154,.039,h-r,.046,col)
  f.box(x,y-.064,.151,b+.229,.119,.297,'light')
  glass(f.w,f,x,y+.044,.134,b-.096,h-r-.086)
}
function balcony(f,x,y,b,colour=iron,d=.769,n=3,open=0,panels=false){
  const start=x-b/2,end=x+b/2
  f.box(x,y-.103,d*.498,b+.189,.187,d+.093,'stone')
  f.box(x,y-.004,d*.502,b+.205,.071,d+.169,'light')
  for(let j=0;j<n;j++){
    const a=start+.174+(b-.348)*j/(n-1)
    f.box(a,y-.317,d*.432,.252,.311,d*.846,'stone')
    f.box(a,y-.456,d*.365,.19,.15,d*.745,'light',0,.217)
  }
  for(const y0 of [.106,1.061])f.bar(x,y+y0,d,b+.043,.044,.047,colour)
  const count=Math.round(b/(panels?.66:.144))
  for(let i=0;i<=count;i++){
    const u=start+i*b/count
    f.bar(u,y+.586,d,.026,.961,.031,colour)
    if(panels&&i<count){
      const c=u+b/count*.5
      f.bar(c,y+.579,d-.021,b/count-.071,.832,.025,0x4e4942)
      for(const s of S)f.bar(c,y+.58+s*.408,d+.011,b/count-.04,.031,.027,colour)
    }
  }
  for(const s of S){
    if(open===s)continue
    const u=s<0?start:end
    for(const v of [.11,1.061])f.bar(u,y+v,d/2,.044,.045,d,colour)
    for(let j=1;j<7;j++)f.bar(u,y+.578,d*j/7,.022,.96,.022,colour)
  }
}
function trim(f,a,b,top,strong=false){
  const x=(a+b)/2
  f.box(x,top+.131,.044,b-a,.403,.336,'stone')
  f.box(x,top+.348,.107,b-a+.043,.109,.446,'light')
  f.box(x,top-.198,.105,b-a+.038,.082,.363,'dark')
  if(strong)for(let u=a+.169;u<b-.067;u+=.331)f.bar(u,top-.093,.201,.156,.21,.221,0xbda57e)
}
function cable(f,a,b,y,h=y){
  annaWire(f,[[a,y,.19],[a+(b-a)*.32,y*.68+h*.32-.142,.231],
    [a+(b-a)*.65,y*.35+h*.65-.187,.226],[b,h,.19]],.019,0x494134,17)
}
// A single black balcony turns the corner above an ochre vaulted bay.
// In profile its support blocks run out to meet the street-side slab.
function corner(f,L,side){
  const a=side?L-L/3:0,b=side?L:L*3/17
  const levels=[-24.932,-21.916,-18.633,-15.236,-11.482]
  const paints=[white,ochre,plaster,stone]
  for(let j=0;j<4;j++){
    if(side&&!j)continue
    wash(f,a,b,levels[j],levels[j+1],paints[j])
  }
  trim(f,a,b,levels[4],true)
  for(const v of [levels[2],levels[3]])f.box((a+b)/2,v-.168,.093,b-a,.154,.231,'light')
  if(side){
    const x=L-2.135
    for(const h of [levels[1],levels[2]]){
      window(f,x,h+.056,1.328,2.34,h===levels[1]?bronze:milk,h===levels[1]?recess:pane,h===levels[1]?.666:0)
      balcony(f,x,h,h===levels[1]?2.119:4.268,iron,h===levels[1]?.752:.954,4,h===levels[2]?1:0)
    }
    f.box(x,levels[3]+1.077,.289,2.177,2.541,.531,0xa78a62)
    surface(f,wood,x,levels[3]+.081,.565,2.103,2.094)
    for(const u of [-1.044,-.351,.351,1.044])f.bar(x+u,levels[3]+1.143,.59,.055,2.169,.071,0x927654)
    for(const v of [.085,.522,1.841,2.179])f.bar(x,levels[3]+v,.593,2.171,.065,.065,0xaa8d65)
    for(const s of S)f.box(x,levels[3]+1.143+s*1.132,.334,2.355,.153,.713,'light')
    for(let j=-1;j<=1;j++)f.bar(x+j*.677,levels[3]-.193,.284,.227,.372,.577,0xc1a979)
    window(f,L-6.184,levels[1]+.391,1.041,1.544,bronze,warm)
    window(f,L-6.184,levels[2]+.487,1.151,1.567,milk,pane)
    window(f,L-6.184,levels[3]+.438,1.098,1.568,bronze,recess)
    f.ball(L-.229,levels[2]-.583,.711,.194,.145,.283,0xddd9be)
    f.bar(L-.229,levels[2]-.481,.372,.065,.074,.717,iron)
    return
  }
  for(let j=0;j<4;j++){
    const y=levels[j],c=j===3?bronze:j===2?milk:j===1?iron:bronze
    const u=j===3?2.607:4.007
    window(f,u,y+.097,1.331,j===3?2.609:2.254,j===3?bronze:milk,j===3?recess:j===2?pane:sash,j===3?.671:0)
    window(f,7.574,y+.704,1.229,1.345,j===3?bronze:milk,j===3?recess:warm)
    window(f,10.19,y+.092,1.21,2.22,j===3?bronze:milk,j===3?recess:sash)
    if(j===2)balcony(f,2.404,y,6.717,iron,.954,6,-1)
    else balcony(f,u,y,j===3?2.581:1.59,c,j===3?.797:.369,3,0,j===3||!j)
    balcony(f,10.194,y,j===2?2.119:1.691,c,j===2?.94:.522,3,0,j===3||!j)
  }
  f.box(6.459,-16.515,.129,.313,9.98,.16,'stone')
  f.bar(.324,-18.096,.97,.665,.24,.257,0x312b23)
  for(let i=0;i<9;i++)f.ball(.324+.273*Math.cos(i*2),-17.909+.082*Math.sin(i),.976,.097,.14,.119,green)
  annaPipe(f,.719,-24.97,13.53,bronze)
  cable(f,0,11.983,-22.323)
  // A slender upright over the flower box and a short arm bent out
  // towards the street. The cable follows the corner below the balcony.
  f.bar(1.168,levels[2]+1.334,.934,.029,2.61,.033,iron)
  f.bar(1.024,levels[2]+2.558,.934,.361,.038,.038,iron,.444)
  f.ball(.874,levels[2]+2.478,.937,.087,.06,.079,0x514e44)
  annaWire(f,[[.117,-19.12,.171],[.632,-19.791,.211],[.548,-21.966,.197],
    [.746,-22.416,.174],[1.089,-22.343,.165]],.017,0x4c4137,18)
  // The lower two levels are visible only after descending the stairs.
  for(const u of [7.574,10.19]){
    window(f,u,-27.304,1.101,1.541,milk,warm)
    if(u===7.574)annaGrate(f,u,-29.488,.813,1.097,1)
  }
}
function hillside(f,bays){
  const unit=f.L/17
  // Left to right in the panorama. Storeys are held level across each
  // party wall, even when the thresholds are at different elevations.
  const groups=[
    [3,5,[13.465,15.867,18.361],[1],-15.247],
    [5,9,[22.48,27.135,32.569],[0,2],-16.453],
    [9,12,[38.775,43.289],[0,1],-19.597],
    [12,15,[49.905,54.359,58.448],[1],-19.804],
    [15,17,[62.063,65.266],[0],-20.309]]
  for(const [l,r,xs,rails,top]of groups){
    const a=l*unit,b=r*unit
    trim(f,a,b,top)
    if(l===5||l===9)wash(f,a+.044,b-.041,top-3.383,top-.247,limestone,2.758)
    if(l===3)f.box((a+b)*.5,top-.549,.221,b-a,.161,.539,'dark')
    annaPipe(f,a+.221,f.grade(a)+.239,top-f.grade(a)-.17,0x665446)
    for(const [i,u] of xs.entries()){
      const y=f.grade(u)
      for(let j=0;j<4;j++){
        const h=top-3.558-3.426*j
        if(h<y+2.935)break
        const rail=rails.includes(i),c=j%2?milk:iron
        window(f,u,h+(rail?.062:.662),rail?1.324:1.141,rail?2.22:1.56,j%2?milk:bronze,
          l===9&&i===1?doors:j%2?pane:recess,rail&&((l===9&&i===1)||(l===12&&i===1))?.362:0)
        if(rail){
          const width=l===3?3.405:l===12?2.974:2.565
          balcony(f,u,h,width,c,.728,3,0,(j===1&&l===5)||l===9||l===12)
          if(l===5&&j===1)annaUnit(f,u-1.271,h+1.384)
        }
      }
    }
    if(r<17)cable(f,a,b,f.grade(a)+3.418,f.grade(b)+3.393)
    for(const u of [a+.47,b-.514])f.bar(u,top+1.062,.031,.028,1.451,.032,iron)
    f.bar((a+b)*.5,top+1.692,.031,b-a-.997,.029,.029,iron)
  }
  for(const u of [12.757,31.436,44.107,53.763]){
    const top=bays[Math.floor(u/unit)].roof
    f.column(u,top+.453,-.86,.424,.423,.945,0x323c40,14)
    f.column(u,top+.93,-.86,.466,.466,.051,iron,14)
    f.bar(u+.67,top+.95,.078,.038,3.164,.034,grey)
    for(let j=0;j<4;j++)f.bar(u+.67,top+1.752+j*.204,.08,1.148-j*.162,.022,.022,grey)
  }
}
function sebastianReturn(f,bays){
  for(const [j,x]of [2.114,6.119,10.887,14.24].entries()){
    const top=bays[j].roof
    trim(f,j*f.L/6,(j+1)*f.L/6,top)
    for(let k=0;k<3;k++){
      const y=top-3.95-k*3.363
      if(y<f.grade(x)+2.965)continue
      window(f,x,y+.076,1.216,2.335,j===2?green:bronze,k===1?pane:recess)
      if(!j&&!k){
        f.box(x,y+1.25,.418,2.892,2.611,.826,0x8f815f)
        surface(f,wood,x,y+.053,.853,2.757,2.425)
        for(let i=0;i<=4;i++)f.bar(x+(i-2)*.676,y+1.31,.88,.051,2.509,.086,bronze)
      }else if(k===1||j===2)balcony(f,x,y,2.386,j===2?iron:grey,.815,3)
    }
  }
  for(const u of [4.295,13.235,19.43])annaPipe(f,u,f.grade(u)+.19,10.98)
  cable(f,.03,f.L,-20.118,-22.714)
}
export function josephHouses(w,face,id,edge,bays){
  const cuts=josephCuts(id,edge)
  if(!cuts)return false
  const f=annaFrame(w,face)
  corner(f,f.L,edge===5)
  for(const cut of cuts)annaDoor(f,cut,cut.col,cut.curve)
  if(edge===5)sebastianReturn(f,bays)
  else hillside(f,bays)
  f.finish()
  return true
}
