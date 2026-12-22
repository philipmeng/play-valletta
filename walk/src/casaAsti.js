import * as T from 'three'
import {glass} from './storefront.js'
import {frame,casement,balcony} from './theatreStreet.js'
import {gallery,consoleStone,entry,returns} from './christopher.js'

// Local u increases downhill, away from Melita. Neither the corner return
// nor the building opposite is part of this elevation. See casa-asti.md.
const upper=1224769967,lower=1224769968
const bar=[3.884,2.132,2.55,3.381],hotel=[1.81,1.32,1.96,2.86]
const next=[5.354,1.256,.523,2.656],last=[8.791,1.421,.814,2.653]
const S=[-1,1],iron=0x252725,white=0xf6f3eb,cream=0xd9cdb7,oak=0x5b3828
const brass=0x997041,walnut=0x422a20,coal=0x1f1e1c,stone='stone',pale='light'

function bays(id,edge){
  if(edge===1)return id===upper?[bar]:id===lower?[hotel,next,last]:undefined
}
export function astiCuts(id,edge){
  return bays(id,edge)?.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}

// Re-draw the blade, the framed wall board and the glazed transom together.
// The blade has separate outward faces so that both read the same way.
function ink(w){
  if(w.mats.astiPrint)return w.mats.astiPrint
  const c=document.createElement('canvas'),p=c.getContext('2d')
  c.width=1024;c.height=1024
  p.fillStyle='#faf7f0';p.fillRect(0,0,1024,1024)
  p.textAlign='center';p.textBaseline='middle'
  function line(s,x,y,colour,font,b){
    p.fillStyle=colour;p.font=font;p.fillText(s,x,y,b)
  }
  for(const [i,ch]of [...'ASTI'].entries())line(ch,126,122+i*198,'#204797','bold 208px Arial',215)
  for(const [i,row]of ['GUEST','HOUSE'].entries())
    line(row,126,849+i*103,'#af332f','bold 108px Arial',213)
  const deco='#222129'
  p.strokeStyle=deco;p.lineWidth=10
  for(const u of [437,493,549]){
    p.beginPath();p.moveTo(u-126,-6);p.lineTo(u,126);p.lineTo(u+126,-6);p.stroke()
  }
  line('C A S A',493,180,'#8f795b','28px Georgia',172)
  line('ASTI',493,263,'#8e6246','109px Georgia',340)
  line('casaastimalta.com',493,352,deco,'25px Georgia',359)
  // Tonal blocks stand in for the four small pictures on the notice.
  for(let i=0;i<4;i++){
    const x=328+i%2*168,y=394+(i>>1)*114
    p.fillStyle=['#af7850','#e1c49e','#4b4041','#be9761'][i];p.fillRect(x,y,164,110)
    p.fillStyle=['#4f3326','#514b41','#bd9f7a','#534632'][i];p.fillRect(x+26,y+13,47,94)
    p.fillStyle='#eed7af';p.fillRect(x+89,y+44,67,48)
  }
  p.fillStyle='#ffe1a1';p.fillRect(274,663,750,361)
  line('ASTI',649,870,deco,'143px Georgia',305)
  line('BRASSERIE',649,969,deco,'43px Georgia',224)
  p.strokeStyle=deco;p.lineWidth=14
  for(const s of S)for(let i=0;i<3;i++){
    const x=649+s*(204+31*i),y=962-i*46
    p.beginPath();p.moveTo(x,1024);p.lineTo(x,y);p.lineTo(649+389*s,y);p.stroke()
  }
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return w.mats.astiPrint=new T.MeshStandardMaterial({name:'Casa Asti · lettering',map,
    roughness:.58,emissiveMap:map,emissive:0xfff7ee,emissiveIntensity:.29})
}
function label(w,f,x,y,d,b,h,coords,angle=0,arch=false){
  const g=arch?new T.CircleGeometry(1,36,0,Math.PI).scale(b/2,h,1):new T.PlaneGeometry(b,h)
  const [l,t,r,q]=coords,uv=g.attributes.uv
  for(let i=0;i<uv.count;i++){
    const v=arch?2*uv.getY(i)-1:uv.getY(i)
    uv.setXY(i,(l+uv.getX(i)*(r-l))/1024,1-(q-v*(q-t))/1024)
  }
  f.solid(x,y,d,g.rotateY(angle),ink(w))
}
function lit(w){
  return w.mats.astiBulbs??=new T.MeshBasicMaterial({name:'Casa Asti · sconces',color:0xffdc94})
}
function vestibule(w,f,bay,isBar){
  const [x,b,d,h]=bay,{box}=f,y=returns(f,bay),end=-d+.083
  const glow=w.mats.astiInterior??=new T.MeshStandardMaterial({name:'Casa Asti · interior',
    color:0x975e37,emissive:0xf39c4f,emissiveIntensity:.35,roughness:.81})
  box(x,y+h/2,end-.042,b,h,.087,isBar?walnut:glow)
  box(x,y+.118,-d/2,b,.046,d,oak)
  box(x,y-.165,.052,b+.041,.383,.16,stone)
  box(x,y+.064,.093,b+.044,.104,.21,walnut)
  for(const s of S)box(x+s*(b/2-.042),y+h/2,-d*.541,.077,h,d*.911,isBar?walnut:cream)
  if(isBar){
    box(x,y+.559,end+.741,b-.15,.902,.434,walnut)
    box(x,y+1.043,end+.751,b-.14,.12,.565,oak)
    box(x,y+1.12,end+.755,b-.183,.024,.593,brass)
    for(let i=0;i<3;i++){
      const h=y+1.317+i*.435
      box(x,h,end+.144,b-.146,.05,.244,oak)
      box(x,h+.187,end+.034,b-.13,.329,.039,i?glow:0x524774)
      for(let j=0;j<11;j++){
        const a=x-.827+j*.162,D=end+.16,H=.147+(j+i)%4*.021
        f.column(a,h+.022+H/2,D,.043,.043,H,[0x5a5132,0x394431,oak,0x433747][(i+j*3)%4],6)
        f.column(a,h+.064+H,D,.014,.024,.091,0x343126,6)
        box(a,h+.101,D+.041,.058,.072,.018,(i+j)%3?cream:brass)
      }
    }
  }else{
    box(x,y+.528,end+.369,b*.83,.888,.522,oak)
    box(x,y+1.004,end+.369,b*.918,.097,.593,cream)
    frame(f,x,y+1.614,end+.03,.813,.801,.059,oak)
    f.solid(x,y+1.614,end+.057,new T.CircleGeometry(.23,20),cream)
    for(const s of S)box(x+s*.056,y+1.648,end+.078,.136,.018,.025,iron,s*.67)
    box(x,y+2.569,-1.174,.022,.513,.022,iron)
    f.column(x,y+2.264,-1.174,.102,.164,.21,lit(w))
  }
  return y
}

function shutters(w,f){
  const {box}=f,[x,b,,h]=bar,r=b/2,y=vestibule(w,f,bar,true),spring=y+2.402,lift=h-2.402
  // The cut reaches the crown of the arch. Return stone across the
  // shoulders of the opening to leave a real curved reveal in the shell.
  for(const s of S){
    const shoulder=new T.Shape()
    shoulder.moveTo(0,lift);shoulder.lineTo(s*r,lift);shoulder.lineTo(s*r,0)
    shoulder.bezierCurveTo(s*r,.5523*lift,s*.5523*r,lift,0,lift)
    f.solid(x,spring,-.319,new T.ExtrudeGeometry(shoulder,{depth:.326,bevelEnabled:false}),stone)
    // Each folded leaf follows half of the original arch.
    const wing=new T.Shape()
    wing.moveTo(0,0);wing.lineTo(s*r,0);wing.lineTo(s*r,lift)
    wing.bezierCurveTo(.448*s*r,lift,0,.5523*lift,0,0)
    const u=x+s*r
    f.solid(u,spring,.068,new T.ExtrudeGeometry(wing,{depth:.078,bevelEnabled:false}),white)
    box(u+s*r/2,(spring+y+.129)*.5,.107,r,2.273,.078,white)
    for(const v of [.379,1.687,2.263])box(u+s*.018,y+v,.163,.032,.299,.033,coal)
    box(u+s*r/2,y+.337,.153,r-.086,.112,.05,white)
    const a=u+s*r*.562
    f.solid(a,y+1.991,.173,new T.TorusGeometry(.305,.067,7,22),0x263d21)
    for(let k=0;k<17;k++){
      const t=k*Math.PI*2/17
      f.ball(a+.316*Math.cos(t),y+1.991+.316*Math.sin(t),.227,.067,.081,.046,
        [0x2a4525,0x486435,0x283d25][k%3],5)
    }
  }
  const arch=new T.TorusGeometry(r-.033,.063,8,39,Math.PI).scale(1,lift/r,1)
  f.solid(x,spring,-.042,arch,white)
  label(w,f,x,spring,-.097,b-.088,lift-.039,[278,671,1020,1018],0,true)
  frame(f,x,y+1.248,-.116,b,2.317,.094,white,.139)
  for(const s of S){
    const u=x+s*.768
    box(u,y+.511,-.127,.478,.711,.084,white)
    frame(f,u,y+1.599,-.119,.511,1.454,.043,white,.099)
    glass(w,f,u,y+.831,-.073,.436,1.477)
  }
  // Door propped open into the bar, visible in the hotel view.
  for(const t of [-.231,-1.146])box(x+.473,y+1.224,t,.086,2.158,.079,white)
  f.solid(x+.473,y+1.549,-.693,new T.PlaneGeometry(.87,1.431).rotateY(-Math.PI/2),'shopGlass')
  for(const v of [.191,.81,2.291])box(x+.473,y+v,-.693,.132,.069,1.029,white)
  box(x+.473,y+.509,-.693,.108,.599,.984,white)
  box(x+.39,y+1.11,-.231,.031,.206,.035,brass)
  box(x+r*1.559,y+1.149,.166,.257,.214,.059,iron)
}

export function casaAsti(w,f,id,edge,top=14.3){
  if(!bays(id,edge))return false
  if(id===upper)shutters(w,f)
  else{
    guesthouse(w,f)
    entranceBalcony(w,f,top-8.67)
    trellis(w,f)
    entry(f,next,0x423127,true)
    entry(f,last,0x2d3835,true)
  }
  upperFloors(w,f,id,top)
  return true
}
function guesthouse(w,f){
  const {box}=f,[x,b,,h]=hotel,y=vestibule(w,f,hotel,false)
  // The black glazed lobby doors sit behind the white folded door leaves.
  for(const s of S){
    const a=x+s*(b/2+.076),d=-.726
    box(a,y+h/2,.067,.157,h+.197,.145,pale)
    box(a+s*.081,y+h/2,.071,.042,h+.251,.175,stone)
    box(a,y+.361,.117,.195,.779,.163,stone)
    box(x+s*.579,y+1.258,-.352,.079,2.312,.659,white)
    for(const [j,t]of [[.569,.612],[1.338,.641],[2.043,.378]]){
      const u=x+s*.542
      for(const v of S){
        box(u,y+j+t/2*v,-.356,.041,.036,.55,cream)
        box(u,y+j,-.356+v*.257,.041,t,.036,cream)
      }
    }
    f.ball(x+s*.515,y+1.338,-.357,.051,.078,.069,coal)
    const u=x+s*.275
    frame(f,u,y+1.249,d,.547,2.329,.066,coal,.093)
    glass(w,f,u,y+.171,d+.033,.458,2.134)
    box(x+s*.113,y+1.273,d+.09,.031,.342,.026,brass)
  }
  box(x,y+h+.094,.064,b+.39,.177,.194,pale)
  box(x,y+h+.137,.108,b+.486,.059,.244,stone)
  box(x,y+h-.21,-.297,b,.436,.04,coal)
  box(x,y+2.442,-.072,b,.08,.111,white)
  for(let i=-2;i<=2;i++)f.solid(x+i*.239,y+h-.197,-.039,new T.TorusGeometry(.132,.019,5,15),iron)
  box(x,y+2.673,-.056,b,.036,.041,iron)

  // A lantern, letter box and discreet entry board flank the opening.
  const a=x-1.135
  box(a,y+1.568,.088,.284,.471,.172,coal)
  box(a,y+1.722,.193,.18,.039,.058,iron)
  box(a,y+2.076,.057,.287,.204,.084,iron)
  box(a,y+2.076,.101,.25,.173,.023,brass)
  box(a,y+2.295,.119,.039,.048,.211,iron)
  f.column(a,y+2.436,.214,.111,.071,.243,lit(w),5)
  f.column(a,y+2.579,.214,.028,.151,.081,iron,5)
  for(const s of S)box(a+s*.08,y+2.446,.255,.013,.234,.019,iron,-s*.127)
  const p=x+1.266
  box(p,y+1.768,.026,.641,1.073,.073,white)
  label(w,f,p,y+1.768,.065,.608,1.044,[308,4,678,647])
  box(p,y+.98,.069,.176,.238,.113,iron)
  for(const s of S){
    const u=p+s*.293
    box(u,y+2.438,.11,.048,.059,.239,white)
    f.column(u,y+2.394,.209,.061,.077,.112,white)
    f.column(u,y+2.329,.209,.07,.068,.024,lit(w))
  }
  blade(w,f,x+1.759,y+2.718)
}
function blade(w,f,u,bottom){
  const {box}=f,b=.693,H=2.651,d=1.039,h=bottom+H/2
  box(u,h,d,.122,H,b,iron)
  for(const s of S){
    label(w,f,u+s*.062,h,d,b-.046,H-.057,[6,4,248,1020],s*Math.PI/2)
    const y=h+s*(H/2-.037)
    box(u,y,.677,.054,.04,1.354,iron)
    box(u,y,.052,.148,.156,.106,iron)
  }
  box(u,h,.506,.032,Math.hypot(H-.071,.989),.033,iron,0,-Math.atan2(.989,H-.071))
}
function upperFloors(w,f,id,top){
  // Both shells share level floors over the sloping street. Measure down
  // from the common parapet, except where the lowest ledge must clear a door.
  const {box}=f,L=f.L
  box(L/2,top-.326,.051,L,.242,.106,stone)
  box(L/2,top-.196,.095,L,.073,.216,pale)
  box(L/2,top-.072,.131,L,.132,.274,stone)
  if(id===upper){
    const vent=top-10.444
    f.box(5.181,vent,.025,.505,.501,.066,0x40342b)
    for(const a of [-.15,0,.15])f.box(5.181+a,vent,.081,.023,.512,.031,iron)
    f.box(5.181,vent-.027,.086,.5,.024,.03,iron)
    gallery(w,f,bar[0],top-8.862,3.045,2.67,0x305968,5,.775)
    for(const h of [top-8.731,top-4.617])casement(w,f,.916,h,.921,1.766,0x557178)
    for(const x of [2.998,4.824])casement(w,f,x,top-4.626,1.182,1.886,0x517787)
  }else{
    const u=hotel[0]
    casement(w,f,u,top-8.664,1.261,2.086,white)
    casement(w,f,u,top-4.633,1.092,1.857,white)
    const rail=Math.max(top-11.645,f.grade(next[0])+next[3]+1.126)
    for(const x of [5.13,7.087])for(const v of [rail+.074,top-7.811,top-4.067]){
      casement(w,f,x,v,x<6?1.191:.894,x<6?2.322:1.766,white)
      if(x<6&&v>rail+1)balcony(f,x,v,1.313,.391,iron,true)
    }
    balcony(f,5.822,rail,3.611,.851,iron)
    for(const x of [4.678,5.635,6.605])hangingPlants(f,x,rail+.949,.923,.827)
    // The shallower corrected descent leaves less space below the four
    // galleries. Fit the first pair of corbels above the last door.
    const low=Math.max(top-12.909,f.grade(last[0])+last[3]+1.542)
    const step=(top-2.598-low)/3
    for(let i=0;i<4;i++)gallery(w,f,9.103,low+i*step,2.317,
      i===3?2.102:Math.min(2.28,step-1.288),i?0x3a454a:0x482f25,4,.774)
  }
}

function pot(w,f,u,d,b,topiary){
  const y=w.ground(...f.at(u,d)),h=b*.943
  if(topiary)f.box(u,y+h*.5-.041,d,b,h+.082,b,white)
  else f.column(u,y+h*.5-.032,d,b*.5,b*.369,h+.066,0x976148,10)
  f.column(u,y+h,d,b*.405,b*.403,.026,0x392c1e)
  const n=topiary?19:8
  for(let i=0;i<n;i++){
    const a=i*2.4,v=i/n,k=b*(.32-.193*v)
    const c=[0x385630,0x29462a,0x546d39,0x3a5229][i%4]
    const x=u+k*Math.sin(a),D=d+k*Math.cos(a)
    f.ball(x,y+h+b*(.188+v*(topiary?1.19:.557)),D,b*.193,b*.292,b*.225,c,5)
    if(!topiary&&!(i%3))f.ball(x,y+h+b*(.37+v*.547),D,.037,.029,.042,0xac4058,5)
  }
  w.block(...f.at(u,d),b+.035,b+.034,f.yaw)
}
function grille(f,x,y){
  // Bent-out lower bars over the door with a scrolled iron end at each side.
  f.box(x,y,.036,.692,1.29,.089,0x372f26)
  for(let i=-3;i<=3;i++){
    const path=[[.659,.138],[.211,.141],[-.065,.179],[-.352,.387],[-.537,.346],[-.645,.14]]
    f.solid(x+i*.103,y,0,new T.TubeGeometry(
      new T.CatmullRomCurve3(path.map(([a,d])=>new T.Vector3(0,a,d))),11,.014,5),iron)
  }
  for(const [a,d]of [[.606,.144],[.327,.14],[-.109,.198],[-.325,.388],[-.509,.367],[-.633,.158]])
    f.box(x,y+a,d,.679,.026,.023,iron)
  for(const s of S)f.solid(x+s*.327,y-.374,.232,
    new T.TorusGeometry(.119,.016,5,15,5.99).rotateY(Math.PI/2),iron)
}
function hangingPlants(f,x,y,d,b){
  f.box(x,y+.067,d,b,.149,.188,0x392e23)
  for(let i=0;i<7;i++){
    const u=x+(i-3)*b/7,h=y+.159+(i*11%5)*.016
    f.ball(u,h,d,.104,.102,.096,i%2?0x546232:0x465130,5)
    if(!(i%3))f.ball(u,h+.064,d+.066,.039,.046,.051,0xae4758,5)
  }
}
function entranceBalcony(w,f,y){
  const {box}=f,x=hotel[0],d=.804,b=1.736
  grille(f,x,y-1.798)
  for(const s of S)consoleStone(f,x+s*.679,y-.189,d)
  box(x,y-.097,d/2,b+.108,.21,d+.056,stone)
  box(x,y-.016,d/2,b+.176,.082,d+.096,pale)
  box(x,y+.511,d,b,1.046,.092,cream)
  for(const s of S){
    const u=x+s*(b-.083)/2
    box(u,y+.5,d/2,.092,.99,d,cream)
    frame(f,x+s*b*.246,y+.496,d+.052,.723,.814,.041,white,.042)
    hangingPlants(f,x+s*.448,y+1.109,d,.691)
  }
  box(x,y+1.049,d/2,b+.103,.103,d+.185,white)
  for(let j=0;j<11;j++){
    const u=x+(j-5)*.161,h=.173+.11*((j*5)%4)
    box(u,y-h*.5-.083,d+.06,.01,h,.013,cream)
    for(let k=0;k<2;k++)f.ball(u,y-h*(1-k*.59)-.088,d+.06,.016,.019,.016,lit(w),5)
  }
}
function trellis(w,f){
  const u=.016,y=f.grade(u)+.087
  // The lattice straddles the cadastral seam. Even the lowest planter
  // sits tight against the north wall, away from the centre of the stair.
  for(const s of S)for(let i=-1;i<=8;i++){
    const a=.282*i+.316,lo=Math.max(-.413,-a),hi=Math.min(.413,2.596-a)
    if(hi>lo)f.box(u+s*(lo+hi)*.5,y+a+(lo+hi)*.5,.063+s*.009,
      Math.SQRT2*(hi-lo),.025,.024,0x966f4b,s*Math.PI/4)
  }
  for(let i=0;i<18;i++){
    const a=i*2.39
    f.ball(u+Math.cos(a)*.319,y+2.39-.067*i,.123+Math.sin(a)*.043,
      .11,.161,.109,[0x536f2f,0x335528,0x617a38][i%3],5)
  }
  pot(w,f,.043,.312,.503,true)
  pot(w,f,.573,.265,.277,false)
  pot(w,f,3.544,.319,.497,true)
  pot(w,f,4.019,.28,.309,false)
}
