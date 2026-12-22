import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc,pediment,crown} from './merchantsStone.js'

// The name of this module was inherited from the initial survey strip.
// Regency House is east of the courts. Savoy itself is in lawCourts.js.
const west=391539984,middle=391539986,east=391539978
const openings={
  lucia:[[1.645,1.491,1.038,2.725],[4.965,1.818,1.183,2.737],[8.463,2.846,1.777,2.975],[12.756,3.394,1.328,2.979]],
  [west]:[[3.175,3.096,2.105,3.246],[5.954,1.734,2.455,4.227],[9.221,3.175,1.55,2.8]],
  [middle]:[[1.015,1.471,1.77,2.813],[4.466,4.148,2.11,2.923],[7.706,1.358,1.447,2.392],[10.519,2.957,4.202,3.197],[13.698,2.135,1.733,2.646]],
  [east]:[[1.478,2.553,2.154,2.493],[3.94,1.851,1.43,2.493],[7.018,3.451,2.247,3.838],[9.974,1.937,4.064,3.02],[12.59,2.268,2.05,2.811]]
}
function face(id,e){
  if(id===west&&e===0)return 'lucia'
  if((e===1&&(id===west||id===middle))||(e===5&&id===east))return id
}
export function savoyCuts(id,e){return openings[face(id,e)]?.map(row=>row.slice())}
export function savoyRoof(id){if([west,middle,east].includes(id))return 14.4}

const stone='stone',pale='light',iron=0x272727,white=0xe4dece,green=0x234039,bronze=0x987445,black=0x191918
const both=[-1,1],cyan=0x1bcee2
const corner=q=>['svy-lucia',960,1439,q],bags=q=>['svy-bubbles',1920,1280,q]
const logo=corner([746,645,943,639,947,697,748,701])
const panel=bags([553,238,1290,242,1290,493,554,490])
const copy=[
  ['E.B. DOWLING','#e8dcc4','67px Georgia'],['JEWELLERS','#decdb1','56px Georgia'],
  ['REGENCY','#342c23','bold 80px Georgia'],['HOUSE','#342c23','bold 80px Georgia'],
  ['Bananas','#745026','italic bold 70px Georgia'],['CHARLES','#43766e','bold 77px sans-serif'],
  ['BAR','#43766e','bold 77px sans-serif'],['GRAM','#f39b5e','900 90px sans-serif'],
  ['COST. BORG','#e6ddd0','69px Georgia'],['MONSOON','#75aea8','61px Georgia'],
  ['CHILDREN','#b3b8b8','68px Georgia'],['THE','#6f6251','60px Georgia'],
  ['GRAM','#6f6251','60px Georgia']
]
function word(w,f,j,x,y,d,b,h){
  if(!w.mats.regencyType){
    const a=document.createElement('canvas');a.width=1024;a.height=copy.length*100
    const c=a.getContext('2d')
    c.textAlign='center';c.textBaseline='middle'
    for(const [i,[text,color,font]] of copy.entries()){
      c.save();c.fillStyle=color;c.font=font;c.translate(512,i*100+50)
      c.scale(943/Math.max(1,c.measureText(text).width),1);c.fillText(text,0,0);c.restore()
    }
    const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
    w.mats.regencyType=new T.MeshStandardMaterial({name:'Regency House lettering',map,roughness:.75,alphaTest:.35,
      emissiveMap:map,emissive:0xffffff,emissiveIntensity:.23})
  }
  const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
  for(let i=0;i<4;i++)uv.setY(i,1-(j+.973-.946*uv.getY(i))/copy.length)
  f.solid(x,y,d,g,w.mats.regencyType)
}
function frame(f,x,y,d,b,h,t,m){
  for(const s of both){
    f.box(x+s*b/2,y+h/2,d,t,h+t,.091,m)
    f.box(x,y+h*(s+1)/2,d,b,t,.091,m)
  }
}
function line(f,x,y,d,X,Y,t,m){
  f.box((x+X)*.5,(y+Y)*.5,d,Math.hypot(X-x,Y-y)+.006,t,t,m,Math.atan2(Y-y,X-x))
}
// O La LAAA's graphic is mounted on the glass itself. The same burst of
// turquoise letters is visible one floor above and on the side of the bay.
function burst(f,x,y,d,s){
  f.solid(x-.216*s,y+.166*s,d,new T.TorusGeometry(.108*s,.015*s,5,22).scale(.593,1.59,1),cyan)
  for(let i=0;i<6;i++){
    const a=.61-i*.444,c=Math.cos(a),t=Math.sin(a)
    const p=(r,v)=>[x+s*(-.216+r*c-v*t),y+s*(.166+r*t+v*c)]
    const stroke=(a,b,c,e)=>line(f,...p(a,b),d,...p(c,e),.021*s,cyan)
    stroke(.158,-.012,.704,-.066)
    if(i===1||i===3||i===5)stroke(.704,-.066,.704,.079)
    else{stroke(.158,-.012,.704,.081);stroke(.508,-.046,.508,.048)}
  }
}
function frock(f,x,y,d,color){
  f.column(x,y+.606,d,.023,.023,1.154,bronze)
  f.column(x,y+.112,d,.19,.206,.052,iron)
  f.column(x,y+1.1,d,.259,.144,.505,0xe8e0d1)
  f.column(x,y+.671,d,.148,.302,.485,color)
  f.column(x,y+1.401,d,.077,.086,.127,0xb39672)
}
function recess(w,f,cut,m,back){
  const [x,b,D,h]=cut,y=f.grade(x)
  f.box(x,y+h*.5,-D+.023,b,h,.052,back)
  f.box(x,y+.012,-D*.5,b,.09,D+.084,pale)
  f.box(x,y+h-.032,-D*.5,b,.066,D,m)
  for(const s of both){
    f.box(x+s*(b*.5-.022),y+h/2,-D/2,.052,h,D,m)
    f.box(x+s*(b*.5+.046),y+h/2,.063,.103,h+.072,.151,m)
    f.box(x+s*b*.29,y+h-.081,-.32,.135,.027,.116,0xffe9c6)
  }
  f.box(x,y+h+.027,.063,b+.20,.095,.151,m)
  return y
}
function access(w,f,cut,side){
  const [x,b,D,h]=cut,y=recess(w,f,cut,black,0x352e29)
  f.box(x,y+3.735,.118,b+.14,.849,.281,iron)
  surface(f,logo,x,y+3.33,.269,b+.126,.811)
  f.box(x,y+3.186,.246,b+.291,.154,.438,black)
  for(let i=0;i<(side?5:1);i++)f.box(x,y+3.06-i*.061,.179,b+.081,.038,.176,black)
  if(!side)surface(f,corner([755,739,940,733,944,755,755,757]),x,y+2.715,.072,b,.271)
  for(const s of both){
    f.box(x+s*b*.289,y+1.382,.054,.051,2.728,.095,black)
    f.box(x+s*b*.391,y+.144,-.361,b*.216,.234,.717,iron)
    frock(f,x+s*b*.381,y+.243,-.296,s<0?0xd8cdb7:0x806a53)
    f.box(x+s*b*.263,y+1.173,-D+.111,b*.451,2.101,.113,0x6c5b48)
    for(let j=0;j<4;j++)f.box(x+s*b*.263,y+.398+j*.472,-D+.24,b*.447,.042,.321,0xdbceb8)
  }
  surface(f,'fashion',x,y+.092,-D+.166,b*.45,2.221)
  glass(w,f,x,y+.11,.101,b,h-.34)
}
function boutique(w,f,cut){
  const [x,b,D]=cut,y=recess(w,f,cut,0x253032,black)
  for(let i=0;i<7;i++)f.box(x+.319,y+.092+i*.169,-.218-i*.309,.976,.177,.316,white)
  f.box(x-.518,y+.179,.04,.736,.354,.694,pale)
  f.box(x-.518,y+.406,.041,.724,.073,.705,cyan)
  frock(f,x-.519,y+.437,.014,0x292527)
  for(let i=0;i<3;i++)f.box(x+b*.5-.025*i,y+1.514,.257-i*.114,.065,3.028,.094,cyan)
  for(const a of [2.942,4.179])f.box(x,y+a,.147,b+.082,.089,.504,cyan)
  f.box(x,y+3.556,-.147,b,1.128,.066,0x3a4440)
  for(const s of both){
    f.box(x+s*.631,y+3.151,.098,.265,.321,.139,0xcac8bb)
    f.box(x+s*.631,y+3.151,.174,.226,.284,.031,s<0?0x787975:0x8c6755)
  }
  burst(f,x-.087,y+3.528,.414,1.035)
  glass(w,f,x,y+2.987,.394,b,1.139);glass(w,f,x-.519,y+.427,.393,.707,2.48)
}
function steppedDoor(w,f,cut,kind){
  const [x,b,D,h]=cut,house=kind==='regency',charles=kind==='bar',y=recess(w,f,cut,house?0xab9e88:0x41372b,black)
  if(house){
    f.box(x,y+3.657,.081,b+.23,.981,.184,0xc7b89d)
    for(let i=0;i<2;i++)word(w,f,2+i,x,y+3.858-i*.407,.191,b*(i?.686:.811),.439)
    f.box(x,y+h-.19,.023,b,.375,.133,0x403c33)
    for(let j=0;j<10;j++)f.box(x,y+.089+j*.149,-.781-j*.31,b-.07,.155,.318,j%2?0xb2a998:0xc3b5a4)
    for(const s of both)f.box(x+s*(b*.5-.099),y+1.691,-2.221,.054,.07,3.385,bronze,0,.449)
    f.box(x,y+2.672,-D+.113,b-.187,.563,.142,0x59504a)
    return
  }
  const d=-D+.124
  for(const s of both){
    const a=x+s*b*.236
    f.box(a,y+1.078,d,b*.46,2.167,.175,0x4f3b2e)
    for(let i=0;i<2;i++)frame(f,a,y+.132+i*.942,d+.102,b*.319,.802,.054,0x785b40)
    f.ball(x+s*.101,y+.985,d+.149,.054,.053,.062,bronze)
  }
  if(charles){
    f.box(x,y+3.037,.133,b+.091,.762,.214,white)
    for(let j=0;j<2;j++)word(w,f,5+j,x,y+3.169-j*.273,.25,j?.618:1.32,.393)
    for(let j=-2;j<=2;j++)f.solid(x+j*.222,y+2.261,.087,new T.TorusGeometry(.106,.015,5,14),iron)
  }
}
function jeweller(w,f,cut){
  const [x,b,D,h]=cut,y=recess(w,f,cut,0xd3ccc2,0xe7e2d8)
  f.box(x,y+3.296,.062,b+.27,.898,.179,black)
  word(w,f,0,x,y+3.414,.173,3.167,.614);word(w,f,1,x+.873,y+3.036,.173,1.34,.237)
  for(const s of both)f.box(x+s*(b*.5+.159),y+2.04,.046,.261,4.093,.192,pale)
  const a=x-.428
  f.box(a,y+.265,-.316,b-.921,.382,.702,white)
  f.box(a,y+1.421,-1.371,b-.92,2.291,.088,0xddd9c9)
  for(let i=0;i<3;i++){
    const v=y+.467+i*.614
    f.box(a,v,-1.048,b-.91,.032,.436,0xc0b7a8)
    for(let j=0;j<5;j++){
      const p=a+(j-2)*.406
      f.column(p,v+.147,-1.057,.149,.103,.276,(i+j)%4?white:iron)
      f.solid(p,v+.188,-.954,new T.TorusGeometry(.092,.009,4,12).scale(1,1.25,1),bronze)
    }
  }
  f.box(a+1.126,y+h*.5,.023,.064,h,.068,0x979287)
  glass(w,f,x,y+.148,.064,b,h-.168)
}
function bubbles(w,f,cut,i){
  const [x,b,D,h]=cut,y=recess(w,f,cut,i===0?iron:0xe0d0b7,i?0xc2b696:0x363027)
  if(i===2){
    f.box(x,y+3.754,.023,b+.441,.892,.058,black)
    // Use only the mirrored word on the entrance to the upper shop.
    surface(f,bags([685,262,1154,260,1158,399,688,398]),x,y+3.493,.066,b+.149,.495)
    f.box(x,y+2.701,.02,b,1.064,.096,pale)
    f.solid(x,y+2.216,.075,new T.CircleGeometry(b*.386,24,0,Math.PI).scale(1,.724,1),0x23221e)
    arc(f,x,y+2.216,.126,b*.781,.412,.063,.141,pale)
    for(const s of both){
      f.solid(x+s*.195,y+2.336,.128,new T.TorusGeometry(.115,.012,5,12),0x88795b)
      line(f,x,y+2.225,.135,x+s*.33,y+2.532,.023,bronze)
      const a=x+s*.619
      f.box(a,y+1.093,.089,.275,1.943,.214,0xa1937f)
      f.box(a,y+1.071,.199,.253,1.773,.031,0x6b5a47)
      for(let j=0;j<5;j++){
        f.box(a,y+.381+j*.31,.241,.253,.021,.126,white)
        f.ball(a,y+.456+j*.31,.254,.096,.056,.061,j%2?0xe0d6bb:0x87705c)
      }
    }
    for(let n=0;n<6;n++)f.box(x,y+.11+n*.167,-.123-n*.259,b-.079,.175,.263,stone)
    return
  }
  const source=i?bags([1367,235,1884,233,1883,495,1366,494]):panel
  f.box(x,y+2.998,.057,b+.142,.946,.136,pale)
  surface(f,source,x,y+2.597,.134,b+.03,.832)
  if(i){
    surface(f,bags([1386,525,1858,523,1861,1176,1393,1176]),x,y+.103,-.689,b-.046,2.339)
    f.box(x-.324,y+1.236,-.015,.035,2.447,.043,0xb9aea1)
    f.box(x-.604,y+.176,-.316,.514,.251,.592,white)
    glass(w,f,x,y+.078,.038,b-.021,2.369)
    return
  }
  surface(f,bags([713,539,1084,544,1084,724,739,724]),x,y+1.416,-D+.072,b-.125,1.035)
  for(const s of both){
    const a=x+s*.818
    f.column(a,y+.835,-.226,.025,.026,1.596,0xa69983)
    f.box(a,y+.121,-.226,.507,.047,.148,black)
    for(let j=0;j<2;j++){
      const v=y+.379+j*.732
      f.column(a,v+.264,-.227,.201,.325,.47,s<0?0xa65339:0x604e64)
      surface(f,bags(s<0?[606,728,740,733,762,860,603,857]:[1048,927,1191,923,1224,1083,1050,1089]),a,v,.1,.593,.511)
    }
  }
  const q=x+b*.49
  f.box(q,y+1.365,.147,.391,1.513,.127,0xb47846)
  for(const s of both)f.ball(q,y+1.365+s*.755,.147,.197,.187,.063,0xb47846)
  surface(f,bags([1261,588,1354,586,1352,1058,1260,1057]),q,y+.562,.219,.348,1.607)
  for(const s of both){
    f.box(x-1.374+s*.118,y+3.789,.089,.197,.252,.153,0xdac6a8)
    f.box(x-1.374+s*.118,y+3.728,.17,.16,.066,.029,0xab542d)
  }
}
function arcade(w,f,cut,kind){
  const [x,b,D,h]=cut,arch=kind==='borg',banana=kind==='banana',gram=kind==='gram',mon=kind==='monsoon'
  const trim=banana?0x754839:arch?0x49372a:gram?0x958672:mon?0x302e2c:white
  const y=recess(w,f,cut,trim,banana?0x40332c:0x322c29)
  if(arch){
    // Round fanlight and stone shoulders inside the formerly square void.
    const r=1.362,p=new T.Shape();p.moveTo(-b/2,0);p.lineTo(-b/2,r+.012);p.lineTo(b/2,r+.012);p.lineTo(b/2,0)
    for(let j=1;j<=24;j++)p.lineTo(b/2*Math.cos(j*Math.PI/24),r*Math.sin(j*Math.PI/24))
    p.closePath()
    f.solid(x,y+h-r,-D,new T.ExtrudeGeometry(p,{depth:D+.017,bevelEnabled:false}),stone)
    arc(f,x,y+h-r,.125,b,r,.187,.279,pale)
    f.box(x,y+3.124,-.159,b,1.466,.273,black)
    word(w,f,8,x,y+3.05,.022,2.845,.591)
  }
  if(arch||kind==='last'){
    const z=arch?2.668:3.246,l=arch?1.235:1.044,col=arch?0x78352f:0xdacba0
    f.box(x,y+z,l/2,b+.183,.066,l*1.028,col,0,.201)
    f.box(x,y+z-l*.101-.078,l,b+.161,.159,.039,col)
    for(const s of both)f.box(x+s*(b*.5-.06),y+z-.102,l/2,.042,.034,l*1.018,bronze,0,.201)
  }
  if(gram){
    f.box(x,y+3.294,.072,b+.219,1.207,.198,0xb9aca0)
    for(let i=-2;i<=2;i++)f.box(x+i*.407,y+3.028,.258,.041,.762,.055,0xa39889)
    f.box(x,y+3.36,.296,b+.113,.062,.215,bronze)
    word(w,f,7,x,y+3.329,.417,b+.28,.741)
    word(w,f,11,x+1.191,y+2.508,.155,.225,.108)
    word(w,f,12,x+1.191,y+2.376,.155,.23,.111)
    for(const s of both){
      f.box(x+s*.826,y+1.313,.127,.379,2.298,.343,0x736450)
      surface(f,'fashion',x+s*.826,y+.339,.308,.342,1.949)
    }
  }
  if(banana){
    f.box(x,y+3.469,.072,b+.194,1.042,.203,0x69523e)
    for(const a of [-1.563,-.519,.519,1.563])f.box(x+a,y+3.929,.218,.911,.293,.097,black)
    for(const s of both){
      f.column(x+s*(b*.5+.012),y+1.791,.189,.126,.163,3.661,0x784b39)
      f.box(x+s*b*.362,y+.911,-.116,.61,1.65,.351,0x433d32)
      surface(f,'cards',x+s*b*.362,y+.15,.071,.579,1.569)
      for(const v of [.476,.819,1.162,1.505])f.box(x+s*b*.362,y+v,.087,.622,.026,.05,bronze)
    }
    f.box(x,y+3.731,.212,b+.451,.158,.404,trim)
    // The scalloped hanging sign sits inside a deep stained timber frame.
    f.box(x,y+3.319,.201,b-.309,.617,.051,0xd6c19e)
    for(let k=-7;k<=7;k++)for(const s of both){
      f.ball(x+k*.251,y+3.319+.284*s,.204,.155,.068,.026,0xd6c19e,10)
    }
    word(w,f,4,x,y+3.246,.262,b-.81,.453)
    for(const side of both){
      const loop=new T.TorusGeometry(.111,.016,5,20).scale(1.51,.648,1).rotateZ(side*.237)
      f.solid(x+side*.141,y+3.513,.261,loop,bronze)
    }
    // Individual racks leave a view between the tall souvenirs and the
    // stock at the back, even when walking close beside the front cards.
    for(const side of both){
      const a=x+side*1.427
      f.box(a,y+1.134,-D+.139,.942,2.101,.136,0x4e3831)
      for(let i=0;i<4;i++){
        const h=y+.215+i*.458
        f.box(a,h,-D+.25,.939,.029,.394,0xc3a17c)
        for(let j=-2;j<=2;j++){
          const q=a+.17*j
          f.column(q,h+.14,-D+.292,.065,.054,.244,[0xe2d7c2,0x597689,0xbd6042,0x8b9e73][(i+j+2)%4],10)
          f.box(q,h+.14,-D+.236,.071,.102,.013,0xf2e4cb)
        }
      }
    }
    for(let i=-1;i<=1;i++){
      const u=x+i*.657
      surface(f,'cards',u,y+.292,-D+.128,.596,1.632)
      f.box(u,y+1.936,-D+.159,.607,.032,.123,bronze)
      f.box(u,y+2.143,-D+.188,.444,.039,.08,i?0xeddec0:0x537bd5)
    }
    return
  }
  if(mon){
    f.box(x,y+3.375,.123,b+.133,.81,.263,black)
    for(let j=0;j<2;j++)word(w,f,9+j,x,y+3.523-j*.313,.265,j?1.424:2.729,j?.224:.429)
  }
  surface(f,'mannequins',x,y+.239,-D+.077,b-.127,2.103)
  for(const s of both){
    const p=x+s*b*.322
    f.box(p,y+.136,-.352,b*.289,.174,.596,trim)
    frock(f,p,y+.192,-.38,s===1?0x394853:0x8e7448)
    f.box(x+s*b*.199,y+1.269,.028,.031,2.508,.052,trim)
  }
  glass(w,f,x,y+.071,.082,b,Math.min(h,2.461)-.122)
}

// Bowed upper ironwork is a single run across the cadastral breaks.
// Lower platforms are straight and belong to the individual openings.
function rail(f,a,b,y,curved,m=iron,left=true,right=true){
  const x=(a+b)*.5,len=b-a,d=curved?.922:.82
  const tail=Math.max(0,b-f.L)
  f.box(x-tail*.5,y-.114,d*.5,len-tail,.192,d+.139,curved?stone:pale)
  f.box(x,y-.204,d,len,.062,.13,curved?0xa7967b:white)
  for(const j of [.054,.522,1.039])f.box(x,y+j,d,len,j>1?.049:.026,j>1?.057:.03,m)
  const n=Math.round(len/(curved?.166:.189))
  for(let i=0;i<=n;i++){
    const u=a+len*i/n
    if(curved){
      for(const [v,V,o,O] of [[.048,.303,0,.087],[.303,.74,.087,-.039],[.74,1.02,-.039,0]])
        f.box(u,y+(v+V)*.5,d+(o+O)*.5,.02,Math.hypot(V-v,O-o)+.018,.025,m,0,Math.atan2(O-o,V-v))
      if(!(i%2))f.solid(u,y+.41,d+.067,new T.TorusGeometry(.075,.012,4,9),m)
    }else{
      f.box(u,y+.533,d,.022,1.009,.024,m)
      if(i<n&&!(i%2))for(const j of [.202,.84])f.box(u+len/(2*n),y+j,d,len/n,.018,.024,m)
    }
  }
  if(curved){
    const k=Math.round(len/1.127)
    for(let i=0;i<k;i++){
      const u=a+(i+.5)*len/k
      if(u<0||u>f.L)continue
      for(const [v,h,l,B] of [[-.298,.157,.88,.356],[-.447,.161,.604,.267],[-.579,.144,.347,.239]])
        f.box(u,y+v,l*.47,B,h,l,pale)
    }
  }
  for(const q of [left?a:null,right?b:null])if(q!==null){
    for(const v of [.063,1.036])f.box(q,y+v,d/2,.035,.05,d,m)
    for(let k=1;k<6;k++)f.box(q,y+.528,d*k/6,.021,.988,.024,m)
  }
}
function light(f,x,y,b,h,m,split,louvre){
  f.box(x,y+h/2,.057,b+.16,h+.132,.133,0x463f37)
  f.box(x,y+h/2,.136,b,h,.033,louvre?0x33332c:0x48514f)
  frame(f,x,y,.196,b,h,.089,m)
  const n=split?4:2
  for(let i=1;i<n;i++)f.box(x+b*(i/n-.5),y+h/2,.207,.051,h,.05,m)
  if(louvre)for(let j=0;j<12;j++)f.box(x,y+h-(j+.61)*h/13,.218,b-.074,.022,h/20,m,0,-.5)
  else for(let i=1;i<(split?5:2);i++)f.box(x,y+h*i/(split?5:2),.204,b,.041,.054,m)
  for(const s of both)f.box(x+s*(b/2+.118),y+h/2,.119,.14,h+.288,.269,pale)
  f.box(x,y-.126,.129,b+.482,.15,.323,pale)
  f.box(x,y+h+.141,.116,b+.417,.173,.247,pale)
}
function upstairs(f,x,y,t){
  light(f,x,y+.049,1.481,2.643,0x696051,false,false)
  pediment(f,x,y+3.069,2.181,.434,false,.21)
  f.box(x,y+.444,.214,1.398,.777,.057,green)
  for(const s of both){
    f.box(x+s*.357,y+.445,.252,.587,.639,.043,0x2c4e40)
    // Slender hoops supporting the occasional festa hangings.
    f.box(x+s*1.035,y+1.687,.894,.024,1.373,.025,iron)
    const p=new T.QuadraticBezierCurve3(new T.Vector3(0,0,.894),new T.Vector3(0,.796,.48),new T.Vector3(0,.13,.107))
    f.solid(x+s*1.035,y+2.367,0,new T.TubeGeometry(p,10,.012,4,false),iron)
  }
  const v=t-1.426
  f.box(x,v+.015,.133,1.418,.327,.304,stone)
  f.box(x,v+.34,.193,1.042,1.103,.126,0x41433d)
  frame(f,x,v-.127,.241,1.052,1.084,.119,pale)
  for(let i=-1;i<=1;i++)f.box(x,v+.257+i*.206,.32,1.026,.036,.054,0xa09a8f)
}
function belt(f,axes,t,a,b){
  // Interrupted under the attic vents, with short upright returns.
  let last=a
  for(const x of axes){
    const end=x-.623
    if(end>last)f.box((last+end)/2,t-1.352,.118,end-last,.16,.261,pale)
    for(const s of both)f.box(x+s*.602,t-1.029,.111,.107,.804,.252,pale)
    last=x+.623
  }
  if(b>last)f.box((last+b)/2,t-1.352,.118,b-last,.16,.261,pale)
  crown(f,a,b,t-.074,.483)
  f.box((a+b)/2,t-.026,.092,b-a,.09,.415,0x827865)
}
function mainFloor(f,x,y,b,kind,shade){
  const shut=kind==='shutter',plain=kind==='plain'
  const v=shut?y+1.025:y+.039,h=shut?1.64:2.618
  light(f,x,v,b,h,shade,b>1.799,shut)
  if(!shut&&!plain){
    f.box(x,y+3.053,.113,b+.379,.401,.241,pale)
    frame(f,x,y+2.909,.262,b+.046,.284,.063,0xc7b99e)
    f.box(x,y+3.355,.176,b+.624,.154,.374,pale)
  }
  if(kind==='sun')burst(f,x-.016,v+1.564,.285,.937)
}
function endOrder(f,x,y,t){
  f.box(x,y+.464,.113,.777,7.995,.243,stone)
  f.box(x,y+6.672,.064,.681,3.786,.155,stone)
  for(const v of [y+.231,y+.346,y+3.76,t-2.769,t-1.713])
    f.box(x,v,.153,.913,.103,.359,pale)
  for(let j=-3;j<=3;j++)f.box(x+j*.089,t-2.346,.154,.054,.629,.144,pale)
  surface(f,corner([616,97,687,87,687,156,624,163]),x,t-2.746,.24,1.049,.93)
  for(const s of both)f.solid(x+s*.354,t-2.107,.266,new T.TorusGeometry(.113,.024,6,15),pale)
}
function upper(f,k,t){
  const L=f.L,a=t-11.556,b=t-7.112
  const axes=k==='lucia'?[1.493,6.978,13.118]:k===west?[3.142,9.156]:k===middle?[4.371,10.46]:[1.634,5.364,9.27,12.595]
  if(k===west||k==='lucia'||k===middle)f.box(L/2,a+2.014,.009,L,4.352,.037,k===middle?0xcbb898:0xd9cdb8)
  const rows=k==='lucia'?[[1.562,1.318,'plain',green],[4.94,1.247,'shutter',green],[8.212,1.361,'door',0xaf946b],[12.718,1.465,'sun',white]]:
    k===west?[[3.148,1.497,'sun',white],[5.942,1.111,'shutter',0x494a42],[9.181,1.482,'door',white]]:
    k===middle?[[1.076,1.087,'shutter',0x453e35],[4.392,2.988,'plain',0xad8959],[7.694,1.095,'shutter',0x83654a],[10.425,1.436,'plain',0xab906c],[13.481,1.134,'shutter',0x363732]]:
    [[1.463,1.426,'door',0x647363],[3.965,1.266,'door',0x818273],[7.17,1.423,'door',0x857b68],[10.156,1.245,'plain',green],[12.661,1.311,'plain',green]]
  for(const row of rows)mainFloor(f,row[0],a,...row.slice(1))
  const low=k==='lucia'?[[.343,2.784,iron],[6.93,9.55,0x7c7566],[11.391,14.196,0x218da8]]:
    k===west?[[1.74,4.574,iron],[7.819,10.629,iron]]:
    k===middle?[[2.251,6.682,0x948263],[9.011,11.924,0x796447]]:
    [[.141,8.863,0x55554d],[9.125,11.192,green],[11.727,13.745,iron]]
  for(const [l,r,m] of low)rail(f,l,r,a,false,m)
  if(k==='lucia'){
    f.box(12.795,a+.52,.865,2.738,.901,.045,0x187da5)
    burst(f,12.781,a+.49,.902,.66)
    endOrder(f,L-.406,a,t)
  }else if(k===west){
    endOrder(f,.403,a,t)
    f.box(7.142,a+1.15,.169,.179,.298,.17,0x983528)
  }else if(k===middle){
    f.box(13.067,a+.154,.232,1.019,.684,.462,0xb4b1a1)
    f.solid(12.938,a+.154,.479,new T.CircleGeometry(.25,18),0x6b685d)
    for(let i=-4;i<=4;i++)f.box(13.068,a+.158+i*.06,.502,.898,.019,.023,0xd5cfbb)
  }else{
    for(const p of [.238,3.173,6.002,8.677])f.box(p,a+1.847,.888,.044,3.756,.047,green)
    f.box(4.492,a+3.683,.592,8.764,.079,1.281,green,0,.14)
    f.box(4.492,a+3.534,1.207,8.764,.164,.058,green)
    // Narrow eastern pier and the rank of exterior floods visible below
    // the green canopy. The gable belongs to the next building.
    f.box(L-.219,b+2.08,.108,.395,4.451,.291,pale)
    for(let j=0;j<4;j++)f.box(L-.358+j*.091,b+3.862,.216,.052,.57,.147,stone)
    for(const v of [b-.018,b+3.562,b+4.255])f.box(L-.246,v,.18,.486,.141,.395,pale)
    for(const x of [.51,2.44,4.713,6.789,8.443,10.796]){
      f.box(x,a-.316,.339,.051,.046,.531,iron)
      f.box(x,a-.389,.586,.246,.159,.147,iron,0,.56)
      f.box(x,a-.432,.659,.219,.108,.026,white,0,.56)
    }
    // The DSM's rise occurs behind the cornice, clear of the stepped
    // cadastral edge at x458.18 and the internal light well.
    f.box(8.041,t+1.504,-8.021,11.92,3.032,8.704,stone)
    f.box(8.041,t+3.025,-8.021,12.061,.109,8.764,pale)
  }
  if(k===east){
    rail(f,0,3.236,b,true,iron,false,true)
    for(let i=1;i<axes.length;i++)rail(f,axes[i]-1.24,axes[i]+1.24,b,true)
  }else rail(f,k===west?-.924:0,k==='lucia'?L+.927:L,b,true,iron,k==='lucia',false)
  for(const x of axes)upstairs(f,x,b,t)
  belt(f,axes,t,k===west?-.36:0,k==='lucia'?L+.36:L)
}

// The two 2017 elevations show small pearl bulbs on high, slack
// transverse cables. The endpoints are fixed to masonry above the shops.
function streetLights(w){
  for(const [x,X,h]of [[433.7,436.1,7.62],[442.45,445.89,8.91],[450.47,452.04,5.38],[459.61,462.73,7.72],[467.02,468.15,8.69]]){
    const start=-3.85-(x-429.83)*.0189,end=6.67-(X-430.56)*.04717
    const at=t=>new T.Vector3(x+(X-x)*t,h-1.56-.864*4*t*(1-t)+.137*t,start-.164+(end-start+.374)*t)
    const middle=at(.5)
    const line=new T.CatmullRomCurve3(Array.from({length:9},(_,i)=>at(i/8).sub(middle)))
    w.mesh(new T.TubeGeometry(line,20,.011,5,false),0x433c35,middle.x,middle.y,middle.z)
    for(let j=1;j<=13;j++){
      const p=at(j/14)
      w.cyl(p.x,p.y-.035,p.z,.022,.028,.073,iron,8)
      w.ball(p.x,p.y-.11,p.z,.047,.067,.047,0xf2e8d5,8)
    }
  }
}

export function savoyShops(w,f,id,e,top){
  const k=face(id,e),cuts=openings[k]
  if(!cuts)return false
  if(k===west)streetLights(w)
  if(k===west||k==='lucia'){
    const x=k===west?.811:f.L-.902,y=f.grade(x)
    f.box(x,y+1.683,.033,k===west?1.621:1.791,3.403,.095,0xdacbb0)
    f.box(x,y+.219,.075,k===west?1.642:1.819,.438,.165,pale)
    f.box(k===west?2.369:f.L/2,y+3.233,.119,k===west?4.737:f.L,.133,.286,pale)
    if(k===west){
      access(w,f,cuts[0],false);boutique(w,f,cuts[1]);jeweller(w,f,cuts[2])
    }else{
      steppedDoor(w,f,cuts[0],'wood');steppedDoor(w,f,cuts[1],'wood')
      arcade(w,f,cuts[2],'monsoon');access(w,f,cuts[3],true)
    }
  }else if(k===middle){
    bubbles(w,f,cuts[0],2);arcade(w,f,cuts[1],'banana');steppedDoor(w,f,cuts[2],'bar')
    steppedDoor(w,f,cuts[3],'regency');arcade(w,f,cuts[4],'gram')
  }else{
    bubbles(w,f,cuts[0],0);bubbles(w,f,cuts[1],1);arcade(w,f,cuts[2],'borg')
    steppedDoor(w,f,cuts[3],'regency');arcade(w,f,cuts[4],'last')
  }
  upper(f,k,top)
  return true
}
