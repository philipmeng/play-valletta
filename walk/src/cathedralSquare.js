import * as T from 'three'
import {surface,glass} from './storefront.js'
import {annaFrame} from './annaStreet.js'
import {arc,crown} from './merchantsStone.js'
import {shutters,trim,consoleBracket,shopText} from './melitaShops.js'
import {squareTerrace} from './terrace.js'
import {mizzi} from './mizzi.js'

// View from the cathedral steps: three arches each side of St Zachary,
// five along each terrace, and a final arch turning onto St John Street.
// Their upper floors share a level even where the pavement falls away.
const north=540662453,south=730430041
const S=[-1,1],pale='light',stone='stone',bronze=0x35342e,cream=0xdad3c3,grey=0x837a6b,
  iron=0x363634,brass=0xb28e59,sand=0xbca98c
const roof=18.4,deck=7.44,spring=5.259,cornice=15.64
const side=q=>['pz-wings',1370,914,q]
const louvres=side([471,403,489,403,489,434,471,434])
const sash=side([892,345,907,345,907,371,892,371])
const blackening=side([466,317,648,317,648,332,466,333])
const cellar=side([8,501,74,493,74,588,7,579])
const office=side([1285,494,1366,496,1366,579,1285,579])
const greyStone=side([468,279,626,278,626,289,468,289])

export function arcadePlan(id,e,L){
  if(id!==north&&id!==south)return
  const left=id===south
  const wing=e===(left?6:8),long=e===(left?5:9),end=e===(left?4:10)
  if(!wing&&!long&&!end)return
  const a=end&&left?L-4.3:0,len=end?4.3:L
  const n=wing?3:end?1:5
  // Give the external corner enough stone for both tunnel returns.
  const inset=wing?.34:long?.364:.115,step=(len-2*inset)/n
  const width=Math.min(3.321,step*.742)
  const cuts=[]
  for(let i=0;i<n;i++){
    const u=a+inset+step*(i+.5)
    const depth=end?.678:i===0||i===n-1?.559:wing?1.32:1.78
    cuts.push([u,width,depth,0])
  }
  return {cuts,wing,long,end,left,a,b:a+len}
}

// A common absolute spring level is converted to the per-threshold
// dimensions used by the shell builder. The arch then fills the spandrel.
export function cathedralSquareCuts(id,e,L){
  const p=arcadePlan(id,e,L)
  if(p)return p.cuts.map(([u,b,d])=>[u,b,d,5.922])
}
function course(f,u,b,y,height,d=.151,col=stone){
  f.box(u,y,d/2-.013,b,height,d,col)
}
function surround(f,x,b,y,d,h){
  const r=b/2
  const shape=new T.Shape()
  shape.moveTo(-r,h);shape.lineTo(r,h)
  for(let i=0;i<=24;i++)shape.lineTo(r*Math.cos(i*Math.PI/24),r*Math.sin(i*Math.PI/24))
  shape.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(shape,{depth:d+.056,bevelEnabled:false}),stone)
  arc(f,x,y,.089,b,r,.084,.164,pale,24)
  // Radial block joints, fanned out from the semicircular soffit.
  for(let i=0;i<15;i++){
    const start=(i+.026)*Math.PI/15,end=(i+.974)*Math.PI/15
    const r0=r+.084,r1=r+.414
    const block=new T.Shape()
    block.moveTo(r0*Math.cos(start),r0*Math.sin(start))
    for(const [a,r] of [[start,r1],[end,r1],[end,r0]])block.lineTo(r*Math.cos(a),r*Math.sin(a))
    block.closePath()
    f.solid(x,y,.025,new T.ExtrudeGeometry(block,{depth:i===7?.195:.128,bevelEnabled:false}),i%4===1?pale:stone)
  }
}
function lantern(f,x,y,d){
  f.column(x,y+.294,d,.014,.014,.742,bronze)
  f.column(x,y-.097,d,.139,.184,.139,bronze,6)
  f.column(x,y-.328,d,.149,.116,.342,0xeadfc8,6)
  f.column(x,y-.537,d,.133,.064,.079,bronze,6)
  for(let k=0;k<6;k++){
    const a=k*Math.PI/3
    f.bar(x+.134*Math.cos(a),y-.337,d+.134*Math.sin(a),.016,.35,.016,bronze)
  }
}
// Looking from the cathedral steps, the units on the left count from
// the outer corner towards the middle. On the right the order reverses.
function tenant(p,i){
  if(p.left){
    if(p.end)return 'glass'
    if(p.wing&&i===2)return 'thun'
    if(p.long)return ['glass','manouche','souvenirs','caravaggio'][i]
  }else{
    if(p.wing&&i===0)return 'agius'
    if(p.long)return [null,null,'sanGiovanni',null,'shoe'][i]
  }
}
const brands={
  thun:['T H U N',0xe8e0d0,'#449c9d',1.426],
  shoe:['BRITISH',0x1d1b1a,'#fffdef',1.997],
  manouche:['MANOUCHE',0x3a2d25,'#fff2d3',1.981],
  agius:['Agius',0x362920,'#f7eccc',1.291],
  souvenirs:['SOUVENIRS THAT DON’T SUCK',0x926538,'#fff9ea',2.826],
  glass:['VALLETTA  GLASS',0x393b38,'#e1ddc9',2.143],
  sanGiovanni:['SAN GIOVANNI',0x30312d,'#f2e3bd',2.131],
  caravaggio:['C A R A V A G G I O',0x442022,'#f3e9d0',2.239]
}
function display(f,x,y,b,d,h,name){
  const [word,bg,fg,width]=brands[name]
  const gift=name==='thun',prints=name==='souvenirs',shoes=name==='shoe',vases=name==='glass'
  const restaurant=['sanGiovanni','caravaggio','manouche'].includes(name)
  const rack=-.64*d,z=-.169*d,base=y+Math.min(h-.341,2.645)
  f.bar(x,base,z,b-.097,.456,.116,bg)
  shopText(f,x,base+(shoes?.06:0),z+.063,width,shoes?.323:.281,word,fg,null,
    name==='agius'?'italic bold 1em Georgia':restaurant?'1em Georgia':'bold 1em Arial')
  if(shoes)shopText(f,x,base-.126,z+.064,1.544,.143,'shoe store co ltd',fg,null,'italic 1em Georgia')
  if(gift)f.bar(x,base-.121,z+.066,1.634,.019,.017,0x5cacab)
  if(base+.253<spring)f.bar(x,(spring+base+.242)/2,z-.064,b-.124,spring-base-.24,.049,gift?0xd0c4ad:bronze)
  for(const s of S)f.bar(x+s*(b/2-.092),base-1.233,z,.113,2.731,.132,bg)
  if(restaurant){
    const lining=name==='sanGiovanni'?0x685747:name==='caravaggio'?0x563a2d:0x85654e
    f.bar(x,y+1.345,-d+.083,b-.16,2.52,.09,lining)
    for(let k=0;k<3;k++){
      const Y=y+1.024+k*.393
      f.bar(x,Y,-d+.195,b-.23,.049,.136,0xb19a74)
      for(let j=0;j<14;j++){
        const u=x+(j-6.5)*(b-.38)/14,r=j%3?.038:.063
        f.column(u,Y+.137,-d+.18,r,r,.199,[0x89733b,0x663427,0x425034,0xd0ad73][(j+3*k)%4],6)
        f.column(u,Y+.269,-d+.18,r*.41,r*.51,.092,0x423a2c,6)
        f.bar(u,Y+.138,-d+.237,.064,.077,.01,cream)
      }
    }
    for(let i=-2;i<=2;i++)f.bar(x+i*b*.235,y+1.259,rack,.06,2.432,.067,bronze)
    f.bar(x,y+.4,rack,b-.071,.7,.078,0x41352a)
    f.bar(x,y+.736,rack,b-.078,.065,.099,brass)
  }else if(prints){
    // Open entrance to the left, a speckled card stand on the right.
    surface(f,'books',x,y+.164,-d+.088,b-.134,h-.236)
    f.box(x+.493,y+.635,rack,1.74,1.182,.284,'dark')
    for(let i=0;i<3;i++){
      const u=x-.075+i*.568
      f.bar(u,y+1.002,rack+.158,.537,.686,.067,0xe4decf)
      surface(f,['prints','balcony','archway'][i],u,y+.747,rack+.197,.384,.505)
    }
    for(let i=0;i<7;i++)for(let j=0;j<3;j++)
      f.bar(x-.188+.231*i,y+1.466+.238*j,rack,.203,.217,.092,[0x846758,0x726044,0xf8d7a4,0x608c9c,0xd8cbac][(i+j*3)%5])
    for(let j=0;j<3;j++)f.bar(x+.496,y+1.35+.237*j,rack,1.756,.046,.313,sand)
    f.bar(x-.407,y+1.276,z,.073,2.335,.084,bronze)
  }else{
    const wood=gift?0xca8952:shoes?0x48413a:0x897154
    const back=gift?0xf0c796:shoes?0x978574:0x6a6759
    f.bar(x,y+1.283,-d+.117,b-.103,2.428,.073,back)
    f.bar(x,y+.284,rack,b-.157,.451,d*.39,wood)
    const w=b-.49
    for(let k=0;k<4;k++){
      const shelf=y+.53+k*.464
      f.bar(x,shelf,rack,w+.123,.047,d*.294,gift?0xf9deac:wood)
      for(let j=0;j<7;j++){
        const u=x+w*(j-3)/7,tint=[0x476772,0x9a656c,0x7e967e,0xc59745,0x376087,0xbc7350][(j+2*k)%6]
        if(shoes){
          f.ball(u,shelf+.091,rack,.147,.069,.064,j%2?0x55362c:0x1b1918,8)
          f.bar(u+.063,shelf+.14,rack,.141,.065,.112,0x37271e)
        }else if(gift){
          for(const s of S)f.ball(u+s*.066,shelf+.241,rack,.039,.037,.03,0xe5bc8e,6)
          f.ball(u,shelf+.103,rack,.083,.091,.067,j%3?0xffe4b9:0xc59468,7)
          f.ball(u,shelf+.206,rack,.083,.074,.07,0xf3d1a1,8)
          f.ball(u,shelf+.201,rack+.07,.018,.016,.019,0x35231a,6)
          f.bar(u,shelf+.158,rack+.03,.141,.03,.078,0xa24a38)
        }else{
          const r=.059+.037*Math.cos(k*2+j*.54)**2
          f.ball(u,shelf+r+.029,rack,r,r+.024,r,tint,9)
          f.column(u,shelf+r*2+.065,rack,.053,.026,.127,vases?tint:brass,9)
        }
      }
    }
    for(let j=-2;j<=2;j++)f.column(x+.517*j,base-.258,rack,.037,.049,.072,0xffe7bc,8)
    if(gift)for(const s of S){
      f.column(x+s*(b*.5+.014),y+.372,.123,.13,.098,.702,0xe8e5d7,10)
      f.ball(x+s*(b*.5+.014),y+.83,.123,.167,.178,.167,0x365332,11)
    }
  }
  const gap=prints?1.161:0
  glass(f.w,f,x+gap/2,y+.103,z+.034,b-.163-gap,base-y-.335)
}


function archway(f,p,i){
  const [x,b,d]=p.cuts[i],y=f.grade(x),r=b/2,apex=spring+r
  // Close to the true cut height, including along crossfall.
  surround(f,x,b,spring,d,y+5.922-spring)
  f.box(x,y+.018,-d*.5,b,.109,d+.107,'paving')
  const name=tenant(p,i),closure=p.end||p.long&&i===1
  const blind=closure&&(!p.left||!p.end)
  const h=spring-y-.062
  f.bar(x,y+(apex-y)*.5,-d+.036,b,apex-y,.074,0x302a23)
  for(const s of S){
    f.bar(x+s*(b/2-.081),y+h*.5,-d+.091,.068,h,.106,bronze)
    f.bar(x+s*.053,y+1.29,-d+.195,.033,.51,.03,brass)
  }
  if(name)display(f,x,y,b,d,h,name)
  else if(closure){
    surface(f,blind?office:cellar,x,y+.117,-d+.108,b-.138,h-.194)
    if(!blind)glass(f.w,f,x,y+.09,-d+.167,b-.133,h-.144)
    else for(let k=1;k<19;k++)f.bar(x,y+.1+k*(h-.43)/19,-d+.125,b-.209,.009,.011,0x554d43)
  }else{
    surface(f,i%2?'oak':'amber',x,y+.097,-d+.09,b-.15,h-.139)
    f.bar(x,y+h*.5,-d+.133,.062,h,.085,bronze)
    glass(f.w,f,x,y+.11,-d+.174,b-.164,h-.172)
  }
  f.bar(x,spring-.154,-d+.167,b-.052,.347,.145,bronze)
  const depth=Math.min(d*.53,.544)
  lantern(f,x,apex-.594,-depth)
}
function balustrade(f,x,y,b){
  const n=Math.round(b/.281)
  for(const [dy,w,h,d,m]of [[-.202,.03,.156,.815,stone],[-.083,.112,.117,.93,pale],
    [.046,.041,.136,.878,stone],[.83,.04,.117,.869,stone],[.918,.123,.079,.933,bronze]]){
    f.box(x,y+dy,.774-d*.5,b+w,h,dy>.5?.237:d,m)
    if(dy>.5)for(const s of S)f.box(x+s*(b/2-.064),y+dy,.263,.164,h,.592,m)
  }
  for(let i=0;i<n;i++){
    const u=x+b*((i+.5)/n-.5)
    f.column(u,y+.241,.658,.103,.059,.233,pale,8)
    f.column(u,y+.436,.658,.051,.104,.172,stone,8)
    f.column(u,y+.622,.658,.082,.051,.207,pale,8)
    for(const v of [.123,.321,.732])f.column(u,y+v,.658,.092,.091,.062,stone,8)
  }
  for(const s of S){
    for(let j=0;j<2;j++)f.column(x+s*(b/2-.071),y+.438,.168+j*.247,.062,.076,.672,stone,8)
    f.box(x+s*(b/2-.083),y+.44,.661,.167,.796,.222,pale)
  }
  for(const k of [-1,0,1]){
    const u=x+k*(b*.5-.237)
    consoleBracket(f,u,y-.222,.748,.256,.58)
    // The volute sits against the curved end of the corbel. Building
    // the scroll in relief avoids baking the deep noon shadows onto it.
    f.box(u,y-.372,.648,.261,.195,.234,pale)
    f.column(u,y-.424,.628,.127,.116,.192,stone,12)
    for(const sign of S){
      const g=new T.TorusGeometry(.083,.018,5,13).rotateY(Math.PI/2)
      f.solid(u+sign*.133,y-.378,.632,g,pale)
    }
    f.box(u,y-.763,.145,.279,.09,.232,pale)
  }
}
function window(f,x,y,high,balcony,open){
  const b=high?1.467:1.679,h=high?1.757:2.44
  f.box(x,y+h*.5,.029,b+.22,h+.16,.101,stone)
  surface(f,open?sash:louvres,x,y,.086,b,h)
  trim(f,x,y+h*.5,.141,b,h,.079,cream)
  f.bar(x,y+h*.5,.139,.036,h,.071,cream)
  if(open){
    for(let j=1;j<4;j++)f.bar(x,y+h*j/4,.148,b,.03,.063,cream)
    shutters(f,x,y,.158,b,h,grey,true)
    glass(f.w,f,x,y,.189,b-.061,h-.055)
  }else shutters(f,x,y,.119,b,h,grey,false)
  course(f,x,b+.198,y-.057,.109,.213,pale)
  if(balcony)balustrade(f,x,y-.037,2.403)
}
function upper(f,p){
  const mid=(p.a+p.b)/2,len=p.b-p.a
  const between=(y,h,d,c)=>course(f,mid,len,y,h,d,c)
  between(7.064,.124,.207,pale)
  between(7.239,.148,.181)
  between(14.646,.185,.15)
  crown(f,p.a,p.b,cornice,.486)
  surface(f,blackening,mid,15.152,.489,len,.358)
  for(let j=0;j<Math.ceil(len/.408);j++)
    f.box(p.a+(j+.5)*len/Math.ceil(len/.408),15.219,.216,.209,.171,.296,stone)
  between(18.262,.294,.187)
  between(18.411,.095,.231,pale)
  for(const [i,[x,b,d]]of p.cuts.entries()){
    const centre=i===1&&p.wing||p.long&&(i===2||i===(p.left?3:1))
    const low=p.wing||p.end||i!==(p.left?1:3)&&i!==(p.left?4:0)
    window(f,x,low?deck:8.032,false,low,i%3===1||i===4)
    window(f,x,centre||p.end?11.49:12.018,true,centre||p.end,i%3===2)
    surface(f,greyStone,x,16.081,.038,2.077,1.618)
    surface(f,louvres,x,16.241,.071,1.177,1.21)
    trim(f,x,16.839,.11,1.191,1.239,.083,cream)
    shutters(f,x,16.245,.145,1.162,1.202,grey,!!(i%2))
    if(low)for(const s of S)course(f,x+s*1.486,.301,10.922,7.272,.158)
  }
}

export function cathedralSquare(w,face,id,e,top){
  const p=arcadePlan(id,e,face.L)
  if(!p)return false
  const f=annaFrame(w,face),span=p.b-p.a
  // Close each stepped addition to the same absolute cornice level.
  // Keep the through street completely open below it.
  const depth=p.end?4.273:p.wing?5.799:4.266
  if(top<roof)f.box((p.a+p.b)/2,(top+roof)*.5,-depth/2,span,roof-top,depth,stone)
  for(let i=0;i<p.cuts.length;i++)archway(f,p,i)
  for(let i=0;i<=p.cuts.length;i++){
    const prev=p.cuts[i-1],next=p.cuts[i]
    const a=prev?prev[0]+prev[1]*.5:p.a,b=next?next[0]-next[1]*.5:p.b
    const x=(a+b)/2,g=f.grade(x)-.266
    for(let k=0;k<8;k++){
      const h=(spring-g)/8
      course(f,x,b-a,g+h*(k+.5),h-.024,.19,k%5===0?pale:stone)
    }
    for(let j=0;j<5;j++){
      const h=(7.032-spring)/5,t=h*(j+.5)
      const space=r=>Math.sqrt(Math.max(0,(r+.391)**2-t*t))-r
      const l=a+(prev?space(prev[1]*.5):0),r=b-(next?space(next[1]*.5):0)
      if(r>l)course(f,(l+r)*.5,r-l,spring+t,h-.021,.132)
    }
    if(i>0&&i<p.cuts.length&&p.long&&i%2===1){
      f.bar(x,4.31,.19,.384,.33,.064,0x907c61)
      f.ball(x,4.344,.248,.068,.081,.09,bronze)
    }
  }
  upper(f,p)
  if(p.long){
    squareTerrace(w,face,p.left)
    if(!p.left)mizzi(w)
  }
  f.finish()
  return true
}

export {surround as johnSurround, lantern as johnLantern, upper as johnUpper}
