import * as T from 'three'
import {surface,glass} from './storefront.js'

// Old Theatre Street, from the West Street corner towards the basilica.
// The three doorways share the same coordinates as the cuts in the lot.
export const carmelEntrances=[
  {centre:11.48,width:2.64,height:2.975,depth:.69},
  {centre:15.04,width:1.309,height:2.469,depth:2.53},
  {centre:20.67,width:1.738,height:2.634,depth:2.215}
]
const stone='stone',light='light',dark='dark',iron=0x25292a,black=0x201f1c
const navy=0x15394a,sea=0x23546a,slate=0x424b53,ivory=0xe6dfcc,cream=0xf5eede
const brass=0xb08d58,clay=0xad613c,red=0xa02c26,oak=0x956039,grey=0xa3917d
const pi=Math.PI,sides=[-1,1]
const priory=q=>['ot-priory',1555,1037,q]
// The proof is an oblique 1,680 × 3,290 crop of a 5,472 × 3,648 image.
const row=q=>['cs-row',5472,3648,q.map((v,i)=>v*3290/1330+(i%2?50:2110))]

function arc(f,u,y,d,r,t,material,angle=0,length=pi){
  f.solid(u,y,d,new T.TorusGeometry(r,t,5,Math.max(8,Math.ceil(length*8)),length).rotateZ(angle),material)
}
function wire(f,points,r,material=iron){
  const curve=new T.CatmullRomCurve3(points.map(pt=>new T.Vector3(...pt)))
  f.solid(0,0,0,new T.TubeGeometry(curve,points.length*2,r,5,false),material)
}
function mould(f,u,y,d,b,h,t,m){
  for(const s of sides){
    f.trim(u+s*(b-t)/2,y+h/2,d,t,h,.034,m)
    f.trim(u,y+(1+s)*h/2,d,b,t,.037,m)
  }
}
// Sockets cut through the full-depth shell, with a semicircle of joinery
// above the rectangular reveal. Keep the entrance visible from both sides.
function shell(f,bays){
  const {box}=f,base=f.grade(0)-.67
  const high=f.grade(17)
  const roofs=[f.grade(2)+16.06,high+13.01,high+14.51,high+16.58]
  const spans=[0,5.126,9.263,17.437,f.L]
  for(const [i,top] of roofs.entries()){
    const a=spans[i],b=spans[i+1],c=(a+b)*.5,len=b-a
    const panel=(l,r,low)=>box((l+r)*.5,(low+top)*.5,-3.179,r-l,top-low,6.395,stone)
    let left=a
    for(const {centre:u,width,depth,height} of carmelEntrances){
      if(u<a||u>=b)continue
      const lo=u-width*.5,hi=u+width*.5,y=f.grade(u)
      panel(left,lo,base)
      panel(lo,hi,y+height)
      box(u,y+height*.5,-depth-.051,width,height+.2,.103,0x29231f)
      box(u,y+height-.014,-depth*.5,width,.024,depth,0x8c7553)
      left=hi
    }
    panel(left,b,base)
    box(c,top-.214,.056,len,.284,.21,stone)
    box(c,top-.044,.148,len,.096,.353,dark)
    box(c,top+.062,.131,len,.099,.46,light)
    if(i===3)for(let j=.5;j<15;j++)box(a+j*len/15,top-.337,.155,.193,.222,.279,stone)
    for(const bay of bays)if(bay.centre>=a&&bay.centre<b)bay.roof=top
  }
}
function louvre(f,u,y,b,h,m){
  f.box(u,y+h*.5,.061,b+.082,h+.066,.075,0x5c5140)
  f.box(u,y+h*.5,.112,b,h,.046,0x292928)
  const n=Math.max(8,Math.ceil(h/.079))
  for(let i=0;i<n;i++)f.trim(u,y+h*(i+.45)/n,.141,b-.041,.052,.027,m)
  mould(f,u,y,.155,b,h,.059,m)
  f.trim(u,y+h/2,.172,.065,h,.041,m)
  f.trim(u,y+h*.55,.168,b,.063,.056,m)
  f.box(u,y-.058,.125,b+.122,.087,.221,light)
}
function gallery(w,f,u,y,b,m,rim,ornate=false){
  const {box,trim}=f,d=.761,h=2.32
  box(u,y-.095,d*.5,b+.135,.174,d+.19,light)
  box(u,y-.204,d*.47,b+.066,.057,d+.13,stone)
  for(const s of sides){
    const x=u+s*(b*.5-.196)
    box(x,y-.319,.343,.279,.197,.624,stone)
    box(x,y-.457,.243,.236,.211,.428,light)
    box(x,y-.553,.161,.219,.111,.259,stone)
  }
  box(u,y+h*.5,.408,b,h,.728,m)
  for(const [k,v]of [[.084,.108],[.756,.1],[1.902,.081],[2.253,.099],[2.349,.09]])
    box(u,y+k,.425,b+(k>2?.17:.092),v,d+(k>2?.135:.067),k===2.349?rim:m)
  mould(f,u,y+.143,.798,b-.122,.499,.032,rim)
  if(ornate){
    surface(f,row([263,409,323,472,326,523,271,464]),u,y+.136,.822,b-.112,.535)
    for(const r of [.084,.161])arc(f,u,y+.399,.844,r,.017,sea,0,pi*2)
    f.ball(u,y+.399,.846,.057,.057,.045,sea)
    for(let j=-6;j<=6;j++)box(u+j*(b+.114)/13,y+2.421,.443,(b+.133)/13,.06,.901,j%2?0x915538:0xa46642,0,.044)
  }
  for(let j=0;j<3;j++){
    const step=(b-.057)/3,x=u+(j-1)*step
    for(const [k,v]of [[.821,1.03],[1.971,.238]]){
      trim(x,y+k+v/2,.784,step-.068,v,.024,j%2?0x30373a:0x424849)
      glass(w,f,x,y+k,.811,step-.065,v)
      mould(f,x,y+k,.813,step-.038,v,.027,rim)
      if(ornate)trim(x,y+k+v*.52,.818,step-.064,.025,.029,m)
    }
  }
  for(const s of sides){
    box(u+s*b*.5,y+1.338,.422,.028,1.027,.533,0x3a4246)
    for(const v of [.141,.702])trim(u+s*(b*.5+.018),y+1.349,v,.04,1.081,.038,rim)
    for(const v of [.782,1.909])trim(u+s*(b*.5+.019),y+v,.421,.043,.038,.601,rim)
  }
}
function oratory(w,f){
  const {centre:u}=carmelEntrances[0],{box,trim,column}=f,y=f.grade(u)
  const linen=0xd7cdb8,top=y+3.744
  box(u,y+.031,.004,1.722,.159,.947,light)
  box(u,y+1.466,-.175,1.512,2.862,.113,slate)
  for(const s of sides){
    const x=u+s*.329,p=u+s*.829,j=u+s*1.515
    mould(f,x,y+.26,-.083,.588,2.473,.043,0x364049)
    trim(x,y+1.677,-.08,.554,.035,.042,0x323b41)
    trim(u,y+1.497,-.071,.024,2.79,.043,0x222931)
    // Each leaf has paired brass mounts joined by a horizontal drop pull.
    for(const dx of [-.095,.095]){
      f.ball(x+dx,y+1.427,-.042,.045,.089,.044,brass)
      f.ball(x+dx,y+1.429,.004,.033,.033,.027,0x674f30)
    }
    wire(f,[[x-.096,y+1.429,.021],[x-.08,y+1.409,.065],[x+.08,y+1.409,.065],[x+.096,y+1.429,.021]],.018,brass)
    for(let i=0;i<3;i++)trim(u+s*(.936+.123*i),y+1.705,.061,.026,2.317,.032,iron)
    for(const k of [.75,2.509])trim(u+s*1.054,y+k,.049,.573,.028,.031,iron)
    box(u+s*1.139,y+.232,.203,1.01,.552,.609,stone)
    box(u+s*1.139,y+.534,.229,1.078,.086,.649,light)
    box(j,y+1.745,.184,.329,2.461,.394,light)
    column(p,y+1.706,.346,.132,.144,2.244,light,14)
    for(const [v,r,h,m]of [[.623,.174,.092,linen],[.7,.166,.042,ivory],[2.749,.147,.042,linen],[2.814,.176,.078,linen],[2.892,.197,.089,ivory]]){
      column(p,y+v,.346,r,r*.98,h,m,13)
      box(j,y+v,.191,r*2+.032,h,.43,m)
    }
    box(p,y+2.953,.286,.438,.051,.537,light)
    box(u+s*1.432,y+3.511,.212,.216,.428,.318,light)
    for(let j=0;j<3;j++)column(u+s*(.999+j*.122),y+3.559,.184,.037,.043,.372,ivory,8)
    box(u+s*.832,y+3.665,.289,.196,.509,.413,light)
    for(let i=-2;i<=2;i++)trim(u+s*.832+.034*i,y+3.672,.503,.018,.356,.021,linen)
    // Small floodlights on the outside of the reveal.
    wire(f,[[u+s*1.787,y+3.338,.086],[u+s*2.033,y+3.626,.412],[u+s*2.033,y+3.798,.45]],.017)
    box(u+s*2.033,y+3.814,.428,.184,.151,.059,iron,s*.261,-.24)
    box(u+s*2.033,y+3.821,.465,.153,.104,.022,0x595952,s*.261)
  }
  for(const [v,b,h,d,m]of [[3.012,3.444,.125,.513,light],[3.155,3.424,.186,.455,stone],
    [3.267,3.544,.067,.579,light],[3.341,3.759,.092,.727,light],[3.389,3.831,.035,.779,ivory],
    [3.445,1.93,.133,.489,light],[3.671,1.78,.358,.449,light],[3.873,2.037,.085,.512,ivory]]){
    box(u,y+v,d/2-.041,b,h,d,m)
  }
  f.solid(u,top,.055,new T.CircleGeometry(1.486,32,0,pi),0x393633)
  for(const [r,t,d,m] of [[1.509,.098,.161,light],[1.596,.046,.234,linen],[1.36,.066,.169,ivory],[1.278,.024,.163,grey],[.784,.029,.157,grey]])arc(f,u,top,d,r,t,m)
  for(let i=1;i<8;i++){
    const a=pi*(i-.5)/7
    trim(u+1.014*Math.cos(a),top+1.014*Math.sin(a),.157,.022,.513,.026,0xbbab8e,a-pi/2)
  }
  // The photographed inscription sits behind the projecting garland.
  // The gallery above it has been repainted blue since the 2012 close-up.
  surface(f,priory([608,611,933,611,935,671,604,671]),u,y+3.51,.425,1.342,.266)
  for(const s of sides){
    wire(f,[[u+s*.056,y+4.031,.356],[u+s*.242,y+4.117,.379],[u+s*.542,y+3.995,.389],[u+s*.675,y+4.031,.397]],.056,linen)
    f.ball(u+s*.663,y+4.031,.4,.072,.072,.059,ivory)
  }
  for(const s of [-1,0,1]){
    const x=u+s*.814,v=y+(s?3.939:4.214)
    column(x,v+.064,.355,.111,.074,.152,linen)
    f.ball(x,v+.129,.355,.109,.094,.109,ivory)
    column(x,v+.232,.355,.012,.047,.142,linen)
  }
  for(let j=0;j<=12;j++){
    const a=j*pi/12
    f.ball(u+.245*Math.cos(a),y+4.046-.271*Math.sin(a),.486,.046,.05,.042,j%2?linen:ivory,6)
  }
  trim(u,y+4.616,.343,.047,.349,.061,ivory)
  trim(u,y+4.683,.343,.229,.051,.063,ivory)
  gallery(w,f,u,y+6.02,2.101,navy,0x335a6a,true)
  for(const s of sides)w.block(...f.at(u+s*1.132,.259),1.031,.643,f.yaw)
}

function entrance(f,{centre:u,width:b,depth,height:h},m){
  const y=f.grade(u),r=b/2
  f.box(u,y+.092,-depth*.5+.131,b+.04,.229,depth+.367,light)
  for(const s of sides)f.box(u+s*(r-.04),y+h/2,.055,.094,h,.145,m)
  f.box(u,y+h,.074,b+.079,.079,.164,m)
  f.solid(u,y+h,.073,new T.CircleGeometry(r,23,0,pi),0x282522)
  arc(f,u,y+h,.102,r,.041,m)
  arc(f,u,y+h,.059,r+.083,.044,light)
  return y
}
function kafeSign(f,u,y){
  const {box,column}=f,d=.593
  const sheet=document.createElement('canvas')
  sheet.width=512;sheet.height=512
  const c=sheet.getContext('2d')
  c.fillStyle='#f4efe5';c.fillRect(0,0,512,512)
  c.textAlign='center';c.fillStyle='#241f20'
  c.save();c.translate(247,144);c.rotate(-.083);c.font='italic 600 126px "Brush Script MT","Segoe Script",cursive'
  c.fillText('Gourmet',0,0,376);c.restore()
  c.fillStyle='#ae342d'
  // Narrow upright strokes, a high crossbar and rounded shoulders, as
  // painted on the two square KAFE panels. No accented E on these signs.
  const stroke=p=>{
    c.beginPath()
    for(const [x,y] of p)c.lineTo(x,y)
    c.lineJoin='round';c.lineWidth=22;c.strokeStyle='#ae342d';c.stroke()
  }
  stroke([[91,172],[91,409]]);stroke([[155,172],[95,291],[159,408]])
  stroke([[186,409],[210,187],[220,175],[231,184],[255,409]]);stroke([[196,313],[244,313]])
  for(const x of [294,381]){
    stroke([[x+58,181],[x,181],[x,409]])
    stroke([[x,295],[x+46,295]])
  }
  stroke([[381,401],[448,401]])
  c.font='42px Arial,sans-serif';c.fillStyle='#554d48';c.fillText('103 OLD THEATRE STREET',266,461,374)
  for(const x of [23,489])for(const y of [23,489]){c.beginPath();c.arc(x,y,6,0,2*pi);c.fill()}
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
  const mat=new T.MeshStandardMaterial({name:'Gourmet Kafe · hand-painted signs',map,roughness:.861})
  box(u-1.084,y+1.622,.097,.484,.486,.042,ivory)
  f.solid(u-1.084,y+1.622,.12,new T.PlaneGeometry(.48,.48),mat)
  const x=u+1.193
  box(x,y+2.587,d,.038,.568,.571,ivory)
  for(const s of sides){
    f.solid(x+s*.021,y+2.587,d,new T.PlaneGeometry(.568,.568).rotateY(s*pi/2),mat)
    column(x,y+2.949,d+s*.233,.009,.009,.271,iron)
  }
  box(x,y+3.128,.076,.109,.216,.086,iron)
  wire(f,[[x,y+3.118,.065],[x,y+3.042,.398],[x,y+3.159,.846],[x,y+3.095,1.046],[x,y+3.016,1.019]],.018)
  wire(f,[[x,y+3.056,.158],[x,y+3.234,.301],[x,y+3.189,.423],[x,y+3.137,.387]],.012)
  column(x,y+2.995,1.012,.038,.058,.103,iron)
  f.ball(x,y+2.945,1.012,.037,.021,.037,cream)
}
function bistro(w,f,u,wrap){
  const y=f.grade(u)+.037,d=.755,{box,trim}=f
  for(let j=-2;j<=2;j++)box(u+j*.105,y+.737,d,.098,.031,.551,j%2?0x875334:0x9d6644)
  f.column(u,y+.381,d,.034,.049,.688,black)
  for(const s of sides)trim(u,y+.034,d,.607,.054,.055,iron,s*.059)
  box(u,y+.822,d+.052,.119,.133,.083,red)
  box(u,y+.898,d+.052,.094,.028,.07,cream)
  f.column(u+.119,y+.788,d,.012,.029,.074,ivory)
  for(const s of sides){
    const a=u+s*.483
    for(const t of sides)for(const k of sides)trim(a,y+.251,d+t*.167,.026,.603,.023,0x7b2923,.645*k)
    for(let j=-2;j<=2;j++)trim(a+j*.069,y+.461,d,.062,.026,.376,oak)
    for(const k of sides)trim(a+s*.201,y+.643,d+k*.176,.023,.418,.022,0x7b2923,-s*.148)
    for(let i=0;i<2;i++)box(a+s*(.209+.013*i),y+.715+.087*i,d,.026,.072,.401,oak)
    if(s===wrap){
      box(a+s*.25,y+.569,d,.042,.519,.346,0xb22d25,-s*.082)
      box(a+s*.211,y+.838,d,.131,.047,.356,red)
      for(let j=-3;j<4;j++)trim(a+s*.272,y+.304,d+j*.046,.024,.082,.015,red)
    }
  }
  w.block(...f.at(u,.736),1.525,.837,f.yaw)
}
function cafe(w,f){
  const door=carmelEntrances[1],{centre:u,height:h}=door,y=entrance(f,door,navy)
  const {box,trim}=f
  for(const s of sides){
    const a=u+s*.295
    // Painted iron scrolls over the painted blue, glazed pair.
    const pts=[[-.258,.042],[-.174,.092],[-.189,.188],[-.261,.152],[-.2,.042],[-.046,.141],[.104,.358],[.201,.302],[.149,.255]]
    wire(f,pts.map(([x,v])=>[a+x*s,y+h+v,.127]),.013,ivory)
    arc(f,a,y+h+.143,.131,.102,.012,ivory,.305,pi*1.97)
    for(const j of [-1,1])arc(f,u+s*.101+j*.044,y+h+.412,.125,.073,.012,ivory,.12,pi*1.93)
  }
  // One leaf folds back inside the recess, keeping the room in view.
  box(u-.308,y+1.351,-.076,.621,2.286,.081,navy)
  box(u-.308,y+1.608,-.024,.458,1.492,.041,0x524438)
  mould(f,u-.308,y+.831,.003,.5,1.548,.042,sea)
  mould(f,u-.308,y+.309,-.016,.484,.397,.042,sea)
  glass(w,f,u-.308,y+.873,.013,.452,1.473)
  for(let i=0;i<4;i++)trim(u-.432,y+.95+i*.099,.007,.115,.062,.011,[0x508b77,0xd6c483,0x6d9ba3,0xededcf][i])
  box(u-.07,y+1.34,.057,.037,.308,.054,brass)
  box(u+.526,y+1.339,-.321,.099,2.261,.638,navy)
  box(u+.466,y+1.639,-.321,.026,1.418,.489,0x596060)
  box(u,y+1.26,-2.383,1.296,2.321,.068,0x523629)
  box(u-.462,y+.654,-1.896,.353,.906,1.086,0x764934)
  box(u-.462,y+1.139,-1.896,.451,.077,1.116,ivory)
  for(const d of [-1.013,-1.911]){
    f.column(u+.085,y+2.325,d,.009,.009,.428,iron)
    f.column(u+.085,y+2.055,d,.066,.119,.161,0xffd99c)
    f.ball(u+.085,y+1.979,d,.081,.052,.081,0xffeabb)
  }
  for(const [x,v] of [[u-1.092,.741],[u+.962,.889]]){
    box(x,y+v,.067,.562,.751,.054,oak)
    box(x,y+v,.098,.522,.704,.017,0x28332f)
    for(let j=0;j<9;j++)for(let k=0;k<3;k++)trim(x-.149+.129*k,y+v+.266-j*.066,.113,.069+.045*Math.sin(j*21+k)**2,.011,.006,j%3?0xb0ae95:0xd3b57f)
  }
  const x=u+1.722
  box(x,y+1.943,.076,.877,1.509,.079,light)
  box(x,y+1.963,.127,.765,1.43,.035,0x312d28)
  mould(f,x,y+1.276,.15,.754,.378,.033,navy)
  trim(x,y+1.473,.157,.039,.373,.03,sea)
  box(u+.946,y+2.852,.114,.182,.199,.146,0xad2427)
  f.ball(u+.946,y+2.247,.117,.101,.126,.037,ivory)
  f.ball(u+.946,y+2.247,.152,.075,.096,.023,0x476688)
  f.ball(u+.946,y+2.011,.124,.235,.117,.077,0xd3bfa0)
  kafeSign(f,u,y)
  bistro(w,f,u-1.043,-1);bistro(w,f,u+1.404,1)
  gallery(w,f,u,y+3.668,2.164,navy,sea)
  louvre(f,u,y+6.769,1.154,1.971,navy)
  gallery(w,f,u,y+9.451,2.317,navy,sea)
}
function postcards(w,f,u,y){
  const d=.838
  f.column(u,y+.935,d,.019,.02,1.844,0x666660)
  for(let j=0;j<4;j++){
    const a=j*pi/2
    const [x,z]=f.at(u,d)
    const sliver=(offset,v,t,b,h,k,m)=>{
      const r=t*Math.cos(a)+offset*Math.sin(a),q=offset*Math.cos(a)-t*Math.sin(a)
      w.box(x+f.tx*q-f.tz*r,y+v,z+f.tz*q+f.tx*r,b,h,k,m,f.yaw+a)
    }
    sliver(0,.092,.135,.041,.068,.294,iron)
    for(const s of sides)sliver(s*.119,1.225,.135,.012,1.288,.014,ivory)
    for(let i=0;i<7;i++){
      const z=.664+i*.174
      sliver(0,z,.149,.227,.177,.022,0xe8dfc7)
      sliver(0,z,.165,.199,.145,.012,[0x7b9eaa,0x50829c,0xdcaa79,0x58898d][(i+j)%4])
      sliver(0,z-.033,.175,.199,.069,.008,[0xa46f50,0xe9d488,0xc8ac91][(i+2*j)%3])
      sliver(0,z-.048,.188,.242,.011,.014,ivory)
    }
  }
  w.block(...f.at(u,d),.416,.404,f.yaw)
}
function grocery(w,f){
  const door=carmelEntrances[2],{centre:u,width:b,height:h}=door,y=entrance(f,door,navy)
  const {box,trim}=f
  f.solid(u,y+h,.078,new T.CircleGeometry(.804,21,0,pi),0xbcb19c)
  for(const s of sides){
    // A round head, pale folding shutters and the two swan-neck lamps.
    const a=u+s*(b*.5+.37)
    box(a,y+1.415,.11,.661,2.632,.103,ivory)
    mould(f,a,y+.387,.186,.578,1.925,.05,cream)
    for(const v of [.518,2.161])trim(a,y+v,.203,.479,.078,.051,0xd2c9b6)
    for(const k of [0,1])trim(a+s*.236,y+1.251+k*.314,.213,.052,.183,.042,iron)
    wire(f,[[a,y+3.239,.104],[a,y+3.234,.43],[a,y+3.112,.582]],.023)
    f.column(a,y+3.046,.579,.061,.137,.111,iron)
    f.ball(a,y+2.99,.579,.088,.057,.088,cream)
  }
  box(u,y+3.633,.131,2.161,.133,.338,stone)
  box(u,y+3.765,.171,2.317,.108,.417,light)
  const returnU=u-2.39
  // Two deep blind panels and the little light-coloured relief are
  // visible between the drainpipe and the church in the 2022 exposure.
  for(const x of [returnU,u-.427]){
    box(x,y+4.746,.049,.831,1.346,.057,0xa48560)
    box(x+.046,y+4.662,.088,.722,1.179,.031,stone)
    box(x,y+5.319,.104,.864,.065,.161,0x866b4e)
  }
  box(returnU,y+1.708,.055,1.306,3.473,.056,0x9a7959)
  box(returnU+.039,y+1.626,.092,1.208,3.183,.036,stone)
  for(const s of sides)box(returnU+s*.741,y+1.745,.12,.121,3.492,.182,light)
  box(returnU,y+3.338,.142,1.685,.127,.239,stone)
  box(returnU,y+3.455,.161,1.855,.106,.321,light)
  const tin=[0xe3af43,0xd46136,0xc79d7a,0x78a089,0x477376,0x941f20,0x486588]
  for(let j=0;j<5;j++){
    const v=y+.451+j*.384
    box(u,v,-1.975,1.708,.051,.364,0x85573a)
    for(let k=0;k<10;k++)trim(u-.741+.163*k,v+.152,-1.906,.131,.257,.148,tin[(j*11+k*3)%7])
  }
  box(u+.514,y+.658,-.932,.629,1.014,1.603,0x74624c)
  box(u+.514,y+1.196,-.922,.709,.089,1.759,ivory)
  // Black rotating souvenir display beside the hinged shutter.
  const a=u+.972
  box(a,y+1.302,.332,.427,1.727,.244,black)
  for(let j=0;j<9;j++)for(let k=-2;k<=2;k++){
    trim(a+k*.074,y+.539+j*.178,.478,.058,.133,.029,tin[(j*5+k+11)%7])
    trim(a+k*.074,y+.54+j*.178,.498,.043,.035,.015,ivory)
  }
  w.block(...f.at(a,.329),.453,.415,f.yaw)
  for(let j=0;j<4;j++){
    const v=y+.17+j*.276,x=u-.887
    box(x,v,.45,.588,.239,.426,j===3?0xe4dac1:0x326351)
    box(x,v+.127,.45,.612,.037,.445,j%2?0xb9b797:0x568268)
    for(let k=-2;k<=2;k++)trim(x+k*.104,v,.677,.077,.094,.028,j===3?0xa29175:0x2a4736)
    if(j===3)for(let k=-2;k<=2;k++)f.ball(x+k*.105,v+.145,.417,.061,.066,.067,k%2?0x73814a:0xbd673c,6)
  }
  w.block(...f.at(u-.887,.46),.643,.507,f.yaw)
  postcards(w,f,u+.417,y+.045)
  gallery(w,f,u-.645,y+5.689,2.765,navy,sea)
  gallery(w,f,u-.645,y+9.017,2.843,navy,sea)
  for(const v of [6.105,9.581,12.978])louvre(f,u+1.615,y+v,.708,1.48,navy)
  louvre(f,u-.66,y+12.878,1.073,1.525,navy)
  box(u,y+3.915,.191,.549,.073,.297,light)
  f.ball(u,y+4.136,.228,.201,.267,.094,ivory)
  surface(f,['cs-row',5472,3648,[3315,2284,3346,2310,3348,2379,3317,2360]],u, y+3.956,.307,.306,.423,
    (s,t)=>.038*Math.sin(s*pi)*Math.sin(t*pi))
}
// The sloping pavement is a thin finish. The terrain remains the support
// surface. Posts and all loose furniture have their own movement bounds.
function verge(w,f){
  for(let i=0;i<42;i++){
    const a=i*f.L/42,b=(i+1)*f.L/42,dy=f.grade(b)-f.grade(a)
    const tilt=Math.atan2(dy,b-a),len=Math.hypot(b-a,dy)
    const y=(f.grade(a)+f.grade(b))/2
    f.box((a+b)/2,y-.013,.544,len-.005,.09,1.115,'paving',tilt)
    f.box((a+b)/2,y-.014,1.136,len-.002,.105,.131,light,tilt)
  }
  for(const [a,b] of [[9.863,9.863],[13.005,13.005],[14.384,14.384],[16.849,19.289],[21.692,23.087]]){
    const y=f.grade(a),d=1.141
    for(const u of a===b?[a]:[a,b]){
      const v=f.grade(u)
      f.column(u,v+.501,d,.033,.046,.961,iron,8)
      f.column(u,v+.125,d,.061,.067,.232,iron,8)
      f.ball(u,v+1.019,d,.058,.061,.058,iron)
      w.block(...f.at(u,d),.117,.117,f.yaw)
    }
    if(a!==b){
      f.box((a+b)*.5,y+.853,d,b-a,.042,.042,iron)
      w.block(...f.at((a+b)*.5,d),b-a,.069,f.yaw)
    }
  }
  for(const [u,d,r]of [[8.124,.451,.254],[10.214,.749,.181],[12.775,.743,.183],[18.374,.534,.233],[22.782,.607,.263]]){
    const y=f.grade(u)+.027
    f.column(u,y+r,d,r,r*.663,2*r,clay,11)
    f.column(u,y+1.85*r,d,r*1.058,r*1.029,r*.341,0xc07551,11)
    f.column(u,y+2*r,d,r*.899,r*.896,.026,0x453522,9)
    for(let j=0;j<9;j++){
      const a=j*2.4
      f.ball(u+r*.744*Math.sin(a),y+3.601*r+.114*Math.cos(j),d+r*.702*Math.cos(a),
        r*.606,r*(1.42+.405*Math.cos(a)),r*.605,[0x52613e,0x334730,0x616b46,0x485535][j%4],5)
    }
    w.block(...f.at(u,d),r*2.372,r*2.414,f.yaw)
  }
}
function west(f){
  // The December 2022 view from West Street shows an almost blind stone
  // wall, one waist-height pair of shutters, two vents and a lantern.
  const y=f.grade(11.48)
  louvre(f,8.51,y+1.225,.779,.961,navy)
  louvre(f,6.687,y+6.987,1.31,2.157,navy)
  for(const du of [-.15,.15])f.solid(6.687+du,y+6.65,.049,new T.CircleGeometry(.076,9),0x716350)
  f.column(17.254,y+7.289,.163,.054,.063,14.584,0x855541,8)
  for(let j=0;j<14;j+=2.051)f.column(17.254,y+.236+j,.163,.077,.078,.091,0x5c5043,8)
  const a=9.453,v=y+6.401
  wire(f,[[a,v,.133],[a,v,.987],[a,v,1.113]],.022)
  wire(f,[[a,v-.438,.128],[a,v-.114,.807],[a,v-.031,.888]],.019)
  f.box(a,v-.174,.099,.056,.566,.052,iron)
  f.column(a,v-.07,.987,.047,.189,.199,iron,4)
  f.column(a,v-.303,.987,.159,.116,.307,0xcfb891,4)
  f.column(a,v-.471,.987,.132,.114,.047,iron,4)
  for(let i=0;i<4;i++)f.column(a+.137*Math.cos(i*pi/2),v-.286,.987+.137*Math.sin(i*pi/2),.012,.011,.333,iron,5)
  wire(f,[[.22,y+6.607,.126],[4.724,y+6.331,.105],[7.677,y+6.313,.086],[a,v,.113]],.011,0x514938)
}
export function carmelShops(w,frame,bays,piece){
  const f={...frame,trim:(u,y,d,b,h,t,c,angle=0)=>piece?
    piece(frame,u,y,d,b,h,t,c,true,angle):frame.box(u,y,d,b,h,t,c,angle)}
  shell(f,bays)
  west(f)
  oratory(w,f)
  cafe(w,f)
  grocery(w,f)
  verge(w,f)
  joseph(w,frame)
}

// NICPMI 00558. The angled plinth and figure face into the crossroads.
// Profile rings wrap the 2019 photograph around the robe, sleeves and
// child individually, so each silhouette survives an oblique approach.
function joseph(w,front){
  const a=front.yaw-pi/4,y=front.grade(0),[X,Z]=front.at(0)
  const pt=(u,d)=>[X+u*Math.cos(a)+d*Math.sin(a),Z-u*Math.sin(a)+d*Math.cos(a)]
  const box=(u,v,d,b,h,t,m,tilt=0)=>{
    const [x,z]=pt(u,d)
    w.box(x,y+v,z,b,h,t,m,a,tilt)
  }
  const solid=(u,v,d,g,m)=>{const [x,z]=pt(u,d);w.mesh(g,m,x,y+v,z,a)}
  const f={box,solid}
  // A triangular backing fills the space behind the plinth against the
  // two square walls, without closing off any of the walking street.
  const prism=(b,v,h,d,m)=>{
    const s=new T.Shape([new T.Vector2(-b/2,0),new T.Vector2(0,b/2),new T.Vector2(b/2,0)])
    solid(0,v,d,new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false}).rotateX(-pi/2),m)
  }
  prism(1.355,0,5.941,.029,stone)
  box(0,4.099,.042,1.216,2.666,.03,0xc9bca5)
  box(0,.179,.129,.682,.558,.571,light)
  const shape=new T.Shape([[-.256,0],[.256,0],[.578,1.956],[-.578,1.956]].map(p=>new T.Vector2(...p)))
  solid(0,.432,-.128,new T.ExtrudeGeometry(shape,{depth:.538,bevelEnabled:false}),light)
  for(const s of sides)box(s*.429,1.419,.399,.044,1.989,.048,ivory,-s*.163)
  box(0,1.151,.423,.199,.227,.032,0x453c33)
  box(0,1.151,.446,.141,.185,.031,black)
  surface(f,['cs-plaque',960,720,[290,168,777,155,714,719,338,719]],0,1.428,.423,.529,.648)
  for(const s of sides){
    arc(f,s*.199,2.239,.456,.083,.025,ivory,-.698,4.37)
    box(s*.104,2.285,.421,.08,.145,.055,ivory,s*.521)
  }
  const stages=[[2.352,1.225,.129,.921],[2.435,1.359,.071,1.073],[2.503,1.395,.067,1.118],
    [2.575,1.065,.092,.906],[2.857,.82,.499,.767],[3.087,.874,.066,.807],[3.154,.964,.089,.858],[3.218,1.013,.069,.895],[3.322,.836,.149,.732]]
  for(const [v,b,h,d]of stages)box(0,v,.174,b,h,d,light)
  const [xx,zz]=pt(0,.207)
  w.block(xx,zz,.882,.551,a)
  // Wrap the photographed surfaces on a varying elliptical section.
  const scale=.00209,x=p=>(p-528)*scale,h=p=>3.396+(813-p)*scale
  const carve=(rows,wrinkle=0)=>{
    const pos=[],uv=[],idx=[],n=26
    for(const [i,[row,l,r,d,t]]of rows.entries()){
      for(let j=0;j<n;j++){
        const theta=2*pi*j/n,b=Math.cos(theta),s=Math.sin(theta),u=l+(r-l)*(.5+.5*b)
        const fold=Math.sin(13*b+.003*row)*Math.sin(7*b-.002*row)
        pos.push(x(u),h(row),d+t*s+Math.max(0,s)*wrinkle*fold)
        uv.push(u/960,1-row/1280)
        if(i){
          const a=i*n+j,b=i*n+(j+1)%n
          idx.push(a,b,b-n,a,b-n,a-n)
        }
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(idx);g.computeVertexNormals();solid(0,0,0,g,'cs-joseph')
  }
  carve([[813,380,660,.322,.153],[782,388,664,.329,.17],[757,390,669,.352,.193],
    [691,411,658,.331,.174],[616,407,680,.325,.171],[554,409,656,.311,.192],
    [486,427,674,.321,.217],[412,431,655,.299,.201],[349,423,625,.293,.193],
    [327,407,635,.278,.186],[253,398,634,.28,.198],[195,418,611,.275,.164],
    [177,458,571,.262,.117],[154,490,550,.255,.074]],.027)
  carve([[353,560,637,.423,.053],[335,470,647,.421,.092],[294,392,706,.45,.128],
    [252,378,702,.472,.142],[219,402,696,.451,.129],[198,418,653,.425,.104],
    [179,434,480,.371,.052]],.012)
  carve([[456,653,673,.297,.024],[399,642,714,.303,.097],[319,624,706,.329,.116],[265,645,693,.347,.068],[212,637,685,.394,.024]])
  carve([[798,618,662,.34,.021],[697,631,663,.33,.032],[614,625,698,.36,.074],
    [566,624,680,.361,.052],[514,604,692,.39,.083],[477,609,680,.395,.084],
    [371,574,638,.408,.064],[345,575,612,.413,.027]],.031)
  carve([[205,493,560,.291,.083],[161,485,571,.317,.107],[126,480,596,.315,.121],
    [95,486,596,.302,.125],[61,502,581,.301,.088],[45,538,565,.294,.026],[43,552,554,.291,.003]])
  carve([[240,641,691,.493,.043],[221,630,704,.495,.072],[199,633,711,.494,.081],[178,651,704,.482,.06],[164,682,694,.476,.018]])
  arc(f,x(535),h(100),.244,.218,.007,0x675943,0,2*pi)
  box(x(559),h(162),.546,.024,.154,.028,0x3a3025,-.23)
  box(x(569),h(129),.547,.117,.022,.027,0x3a3025,-.23)
  solid(0,3.297,.635,new T.CylinderGeometry(.041,.058,.071,10),0x72563a)
  solid(0,3.386,.635,new T.SphereGeometry(.034,8,7).scale(1,1.85,1),cream)
  box(0,3.279,.562,.036,.046,.181,0x644d39)
}

// Four paired stacks on the adjoining 16.48 m of West Street. Measured
// on the 680 × 438 preview of the second photograph from 4 December 2022.
const westView=q=>['cs-west',680,438,q]
export function carmelReturn(w,frame,bays,piece){
  const f={...frame,trim:(u,y,d,b,h,t,c,angle=0)=>piece(frame,u,y,d,b,h,t,c,true,angle)}
  const {L,box}=f,level=f.grade(L-2.22)
  const base=level+3.368,top=level+15.833
  const start=bays.at(-4).centre-bays.at(-4).width/2
  for(const bay of bays.slice(-4))bay.roof=top
  for(const v of [7.105,15.601,15.848])box((L+start)/2,level+v,.058,L-start,.156,.17,light)
  const lower=westView([287,268,324,253,325,302,288,312])
  const timber=westView([288,319,323,309,323,343,289,351])
  const upper=westView([219,165,252,136,252,173,220,199])
  const panels=westView([219,202,252,177,252,193,219,218])
  for(const [j,dx] of [2.567,6.224,10.138,14.368].entries()){
    const u=L-dx,g=f.grade(u),h=base-g-.346
    const b=1.643
    box(u,g+h*.5,.06,1.191,h,.115,black)
    box(u,g+.16,.107,1.34,.23,.256,light)
    box(u,g+h*.46,.129,1.056,h*.807,.074,navy)
    for(const s of sides){
      const v=u+s*.247
      mould(f,v,g+.298,.166,.421,(h-.694)*.573,.038,sea)
      mould(f,v,g+.417+(h-.694)*.573,.166,.421,(h-.694)*.338,.036,sea)
      f.trim(u+s*.531,g+h/2,.141,.065,h,.123,navy)
    }
    f.ball(u+.114,g+1.151,.193,.041,.048,.034,brass)
    for(let i=-5;i<=5;i++)f.trim(u+i*.093,g+h-.206,.158,.019,.338,.045,iron)
    gallery(w,f,u,base,b,0x1b354b,0x385365)
    surface(f,lower,u,base+.814,.806,b-.112,1.071)
    surface(f,timber,u,base+.16,.823,b-.164,.464)
    for(const s of sides)f.trim(u+s*.269,base+1.335,.82,.039,1.068,.039,navy)
    for(let i=0;i<4;i++)box(u,base-.231-i*.064,.361-i*.049,b-i*.088,.081,.733-.092*i,0x4b5255)
    // Narrowest upper gallery is the one beside the figure. The next
    // three have four tall sashes and a deeper stone cornice.
    const width=j===0?1.769:2.697,Y=level+8.132
    gallery(w,f,u,Y,width,navy,sea)
    surface(f,upper,u,Y+.801,.833,width-.087,1.426)
    surface(f,panels,u,Y+.12,.824,width-.093,.591)
    const lights=j===0?3:4
    for(let k=1;k<lights;k++)f.trim(u+width*(k/lights-.5),Y+1.478,.853,.063,1.393,.043,navy)
    for(const a of [.788,1.284,1.85,2.228])f.trim(u,Y+a,.861,width,.058,.036,navy)
    for(const s of sides){
      const v=u+s*width*.346
      box(v,Y-.38,.426,.361,.368,.713,light)
      box(v,Y-.617,.281,.274,.23,.464,stone)
      f.solid(v,Y-.51,.577,new T.CylinderGeometry(.144,.144,.318,13).rotateZ(pi/2),light)
    }
    for(let k=0;k<lights*4;k++)box(u+((k+.5)/(lights*4)-.5)*(width+.229),Y+2.397,.511,
      (width+.23)/(lights*4)-.003,.046,1.139,k%2?0x623c2a:0x7a4e34,0,.071)
    louvre(f,u+.28,level+11.975,.893,1.573,navy)
    if(j!==3){
      louvre(f,u-1.806,level+8.028,.591,1.055,navy)
      louvre(f,u-1.793,g+1.352,.416,.931,navy)
    }
  }
  f.column(L-.918,level+10.827,.125,.055,.064,9.085,0xb79663,9)
  wire(f,[[L-.918,level+6.287,.125],[L-1.027,level+5.929,.166],[L-6.021,level+5.929,.166],
    [L-6.74,level+5.846,.182],[L-7.08,level+5.18,.185],[L-9.472,level+5.172,.185]],.054,0xc4a577)
  for(let i=0;i<2;i++)f.solid(L-1.254-.279*i,level+2.178,.115,new T.CircleGeometry(.088,12),0x596a6b)
}
