import * as T from 'three'
import {surface,glass} from './storefront.js'

// The five window axes belong to the same palazzo. The two western shops
// and the portal share the same stringcourses and dentilled cornice.
// All survey points below refer to the original, unaltered Commons images.
const proof=q=>['rc-band',2448,3264,q]
const stone='stone',ivory='light',wood=0x193731,ink=0x10211f
const plum=0x431d1f,brass=0xb38b51,soot=0x242327,white=0xdfdfd3
const sides=[-1,1]
const pt=(x,y,z)=>new T.Vector3(x,y,z)
function frame(f,u,y,d,width,h,t,reach,m){
  for(const s of sides){
    f.box(u+s*width*.5,y+h*.5,d,t,h,reach,m)
    f.box(u,y+(s+1)*h*.5,d,width+t,t,reach,m)
  }
}
function bow(f,u,y,d,r,rise,t,reach,m){
  const a=new T.Shape()
  a.absellipse(0,0,r+t,rise+t,0,Math.PI,false,0)
  a.lineTo(-r,0)
  a.absellipse(0,0,r,rise,Math.PI,0,true,0)
  a.closePath()
  f.solid(u,y,d,new T.ExtrudeGeometry(a,{depth:reach,curveSegments:12,bevelEnabled:false}),m)
}
function strut(f,a,b,r,m){
  const v=b.clone().sub(a),c=a.clone().lerp(b,.5)
  const g=new T.CylinderGeometry(r,r,v.length(),7,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(pt(0,1,0),v.normalize()))
  f.solid(c.x,c.y,c.z,g,m)
}
function lamp(w){
  return w.mats.displayLight??=new T.MeshBasicMaterial({color:0xffedbd,name:'Warm cabinet light'})
}

// Only the faces of the stone signs are replaced. The jambs, architraves,
// jewellery display, shop openings and handles are built by sterling().
function shopCrowns(f){
  const y=f.grade(f.L/2)
  surface(f,proof([197,2126,338,2128,324,2208,181,2209]),f.L/2,y+1.826,.285,1.001,.56)
  for(const a of [.247,.753]){
    // Trim the irregular marble silhouette to its own pair of Bézier curves.
    const g=new T.PlaneGeometry(2.746,.783,24,5),{position:p,uv}=g.attributes
    for(let i=0;i<p.count;i++){
      const x=uv.getX(i)*2-1,t=uv.getY(i),q=Math.abs(x)
      const h=t*(.266+.516*Math.pow(Math.max(0,1-q*q),.655))
      p.setY(i,h)
      uv.setXY(i,(618+168*x+h*7)/2448,1-(2014-147*h+x*3)/3264)
    }
    f.solid(f.L*a,y+3.139,.296,g,'rc-band')
  }
}

// A warm vestibule visibly separates the external fanlight, dark hinged
// leaves, inner red glazed screen and the skylit hall. The pavement collision
// line remains on the street side of the two shallow black steps.
function doorway(w,f,c,y){
  const {box}=f
  box(c,y+.082,.128,2.471,.165,.647,0x302d2e)
  box(c,y+.239,-.06,2.37,.152,.446,0x222227)
  box(c,y+.322,-2.147,2.354,.085,4.273,0xd3b385)
  box(c,y+5.118,-2.129,2.354,.08,4.267,0xead8af)
  for(const s of sides){
    const u=c+s*1.137
    box(u,y+2.72,-2.153,.084,4.744,4.279,0xe0c398)
    box(u-s*.051,y+.815,-2.17,.063,.925,4.191,0x76503a)
    for(const h of [1.26,3.716,3.81])box(u-s*.064,y+h,-2.101,.103,.077,4.17,ivory)
    box(u-s*.102,y+2.126,-.605,.113,3.56,1.184,0x2b2021)
    for(const h of [.91,1.817,2.72,3.507]){
      box(u-s*.166,y+h,-.599,.041,.711,.871,0x503126)
      for(const z of [-1.043,-.168])box(u-s*.193,y+h,z,.029,.749,.041,0x795b43)
    }
    box(u-s*.184,y+1.447,-.962,.068,.317,.085,brass)
    // The flat pilaster, its black foot and the paired Ionic volutes.
    const a=c+s*1.659
    box(a,y+2.996,.208,.58,4.14,.393,0x998e81)
    box(a,y+.497,.241,.814,1.035,.493,0x242426)
    for(const [h,b,v,d] of [[1.054,.857,.105,.55],[1.159,.749,.103,.495],[1.235,.683,.063,.445],
      [5.034,.704,.119,.447],[5.197,.762,.201,.545],[5.481,.825,.361,.607],[5.697,.971,.099,.703]])
      box(a,y+h,d/2,b,v,d,ivory)
    for(const e of sides){
      f.solid(a+e*.246,y+5.418,.62,new T.TorusGeometry(.139,.027,5,16),ivory)
      f.ball(a+e*.246,y+5.418,.619,.056,.056,.042,stone)
    }
    surface(f,proof([907,1527,1028,1517,1012,1591,922,1594]),a,y+5.064,.616,.763,.526)
    box(c+s*1.267,y+2.686,.209,.167,5.372,.303,0x35302e)
    box(c+s*1.183,y+2.701,.269,.072,5.283,.226,0xada397)
    for(let i=0;i<12;i++)f.ball(c+s*1.278,y+1.799+i*.307,.384,.019,.019,.02,white,5)
  }
  for(let i=0;i<3;i++)box(c,y+.372,-.973-i*1.145,2.199,.01,.043,0x94724b)
  // Hall photograph measured in the upright 930 × 1240 viewing frame.
  // The crop confines the foreground tables to the far side of the screen.
  const hall=['rc-hall',930,1240,[124,116,776,116,776,1188,124,1188]]
  const lit=w.mats['rc-hall']
  if(lit){
    lit.emissiveMap=lit.map
    lit.emissive.set(0xffeed2)
    lit.emissiveIntensity=.69
  }
  surface(f,hall,c,y+.358,-4.181,2.283,4.759)
  const d=-2.516
  for(const x of [-1.056,-.712,0,.712,1.056])box(c+x,y+1.765,d,.061,2.774,.117,plum)
  for(const v of [.39,.831,1.57,2.701,3.039,3.152,3.916])box(c,y+v,d,2.181,.087,.127,plum)
  for(const s of sides){
    for(const h of [1.57,3.119]){
      for(let j=0;j<3;j++)box(c+s*(.554+.181*j),y+h,d+.007,.178,.108,.087,0x83242c)
    }
    box(c+s*.056,y+1.382,d+.081,.029,.214,.037,brass)
    box(c+s*.686,y+3.557,d,.055,.775,.085,plum)
    f.solid(c+s*.589,y+4.216,d,new T.TorusGeometry(.348,.021,5,20).scale(1,.51,1).rotateZ(s*.396),plum)
  }
  box(c,y+4.342,d,.061,.771,.124,plum)
  bow(f,c,y+3.947,d-.053,1.05,.781,.071,.118,plum)
  glass(w,f,c,y+.383,d+.059,2.096,4.244)
  for(const v of [3.93,4.659,5.077,5.199])
    box(c,y+v,.195,v===3.93?2.275:2.563,v===5.077?.324:.098,.327,v>5?ivory:soot)
  // The iron rosette and looped scrolls survive as a rectified transom,
  // with the turned side posts and the projecting surround in real relief.
  surface(f,proof([1062,1726,1399,1728,1399,1837,1062,1835]),c,y+3.981,.227,2.216,.647)
  frame(f,c,y+3.966,.252,2.224,.684,.038,.076,0x46372a)
  for(let j=-4;j<=4;j++)f.ball(c+j*.284,y+4.739,.382,.024,.024,.021,white,5)
  for(const v of [-1.063,-3.375]){
    f.column(c,y+4.954,v,.151,.168,.104,brass)
    f.ball(c,y+4.831,v,.109,.144,.109,lamp(w))
  }
  w.block(...f.at(c,.208),2.547,.491,f.yaw)
  for(const s of sides)w.block(...f.at(c+s*1.671,.229),.877,.506,f.yaw)
}

// The right side of the 2024 exposure shows a shuttered door, an unusually
// narrow inset bag display and just part of the neighbouring boutique.
function rightShops(w,f,c,y){
  const {box,L}=f,roller=c+(L-c)*.402,shop=c+(L-c)*.791,caseX=(roller+shop)/2
  for(const [l,r] of [[c+2.073,roller-1.214],[roller+1.214,shop-1.226],[shop+1.226,L]]){
    if(r<=l)continue
    for(let i=0;i<12;i++)box((l+r)/2,y+.18+i*.357,.069,r-l,.326,.168,ivory)
  }
  for(const u of [roller,shop]){
    for(const s of sides)box(u+s*1.059,y+1.683,.134,.214,3.421,.325,ivory)
    box(u,y+3.413,.106,2.115,.721,.201,u===shop?0x9a8271:0x221f20)
    bow(f,u,y+3.592,.115,1.015,.28,.188,.209,ivory)
    box(u,y+3.956,.193,.28,.358,.355,ivory)
    box(u,y+3.076,.189,2.162,.097,.235,soot)
    box(u,y+.123,.163,2.161,.226,.386,ivory)
  }
  surface(f,proof([1740,2073,1936,2073,1972,2540,1800,2539]),roller,y+.235,.147,1.961,2.786)
  for(let j=0;j<22;j++)box(roller,y+.262+j*.126,.158,1.977,.008,.015,0x746758)
  frame(f,roller,y+.225,.189,1.998,2.839,.062,.175,0x403b3a)
  // The jamb display contains three real photographed bags. Other fixtures
  // on the clipped right side are inferred from the visible white cabinetry.
  box(caseX,y+1.877,.179,.996,1.623,.235,white)
  surface(f,proof([2081,2143,2197,2141,2243,2346,2126,2352]),caseX,y+1.176,.303,.846,1.398)
  frame(f,caseX,y+1.154,.299,.917,1.448,.051,.125,0xdbccb1)
  glass(w,f,caseX,y+1.179,.363,.831,1.383)
  box(shop,y+1.617,.092,1.982,2.872,.16,0xf2e2c5)
  for(const s of sides){
    const x=shop+s*.673
    surface(f,proof([2081,2143,2197,2141,2243,2346,2126,2352]),x,y+.446,.187,.498,2.334)
    for(let j=0;j<=3;j++)box(x,y+.438+j*.78,.242,.54,.031,.175,white)
    box(shop+s*.389,y+1.595,.235,.041,2.789,.112,brass)
    box(shop+s*.097,y+1.433,.339,.024,.48,.031,brass)
  }
  glass(w,f,shop,y+.247,.307,1.922,2.739)
  if(typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=640;canvas.height=128
    const pen=canvas.getContext('2d')
    pen.font='500 92px Arial, sans-serif';pen.textAlign='center';pen.textBaseline='middle'
    pen.fillStyle='#ffe7a1';pen.fillText('Mc Baileys',320,64,604)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    f.solid(shop,y+3.427,.235,new T.PlaneGeometry(2.031,.441),
      new T.MeshStandardMaterial({name:'Mc Baileys lettering',map,alphaTest:.3,emissive:0x553414}))
  }
  // A low, narrow exhibition placard stands to the right of the portal.
  const a=c+2.652
  box(a,y+.937,.763,.597,1.832,.074,0x29282a)
  surface(f,proof([1667,2283,1761,2285,1801,2673,1735,2662]),a,y+.066,.804,.552,1.738)
  for(const s of sides)box(a+s*.209,y+.035,.719,.099,.058,.497,0xa9a6a3)
  w.block(...f.at(a,.712),.61,.492,f.yaw)
  w.block(...f.at((c+2.116+L)/2,.194),L-c-2.116,.389,f.yaw)
}

function balcony(f,from,to,y,pale){
  const {box}=f,m=pale?white:0x222826,n=Math.round((to-from)/.16)
  const c=(from+to)/2,span=to-from,pitch=span/n
  box(c,y-.125,.42,span+.09,.157,.952,pale?ivory:0x454542)
  box(c,y-.024,.46,span+.146,.066,.996,m)
  for(const v of [.037,.17,.782,.889])box(c,y+v,.892,span+.016,.026,.041,m)
  for(let j=0;j<=n;j++){
    const x=from+j*pitch
    box(x,y+.452,.893,j%6?.016:.026,.876,.021,m)
    if(j===n)continue
    if(pale&&j%3===1)
      f.solid(x+pitch/2,y+.483,.908,new T.TorusGeometry(.104,.012,4,15),m)
    if(!pale){
      const g=new T.TorusGeometry(pitch/2,.011,4,9,Math.PI).scale(1,1.415,1)
      f.solid(x+pitch/2,y+.768,.893,g,m)
      if(j%2)f.solid(x+pitch/2,y+.101,.899,new T.TorusGeometry(.056,.01,4,10),m)
    }
  }
  for(const u of [from,to]){
    for(const v of [.037,.889])box(u,y+v,.515,.031,.033,.773,m)
    for(let i=1;i<=5;i++)box(u,y+.463,.89-i*.127,.015,.826,.019,m)
  }
  for(let j=0;j<4;j++){
    const u=from+.31+(span-.62)*j/3
    if(!pale){
      strut(f,pt(u,y-.125,.817),pt(u,y-.962,.137),.023,m)
      box(u,y-.566,.176,.049,.829,.072,m)
    }else{
      box(u,y-.167,.453,.319,.162,.913,ivory)
      box(u,y-.389,.333,.248,.237,.643,stone)
      box(u,y-.496,.212,.242,.257,.433,ivory)
    }
  }
}

function windows(w,f,u,y,level,opened=false){
  const {box}=f,low=level===0,high=level===2
  const b=y+[4.557,7.551,11.688][level]
  const width=low?1.469:high?1.347:1.568,h=low?1.58:high?1.865:2.491
  const sample=low?[617,1514,777,1513,766,1729,598,1726]:
    high?[1171,599,1280,602,1287,719,1168,712]:[224,959,386,974,317,1234,155,1230]
  box(u,b+h/2,.182,width+.188,h+.169,.141,0x443f36)
  surface(f,proof(opened?[1705,1514,1811,1516,1823,1588,1713,1587]:sample),u,b,.26,width,h)
  frame(f,u,b,.266,width,h,.069,.117,low?white:wood)
  if(!opened)box(u,b+h/2,.303,.049,h,.061,low?white:wood)
  if(!low){
    for(const v of high?[.285,.623]:[.307,.688,.823])
      box(u,b+h*v,.302,width,.036,.053,v>.8?wood:0xbebba8)
    glass(w,f,u,b,.322,width,h)
    const bw=high?.565:.676
    for(const s of sides){
      const x=u+s*(width/2+bw*.5+.025),sh=h*(high?1:.782)
      box(x,b+sh*.5,.306,bw,sh,.115,ink)
      surface(f,proof([1109,553,1155,568,1154,709,1108,704]),x,b+.04,.369,bw-.052,sh-.079)
      frame(f,x,b+.021,.364,bw-.025,sh-.038,.044,.059,wood)
      for(const a of [1,2])box(x,b+sh*a/3,.378,bw,.044,.063,wood)
      for(let i=1;i<=17;i++)box(x,b+i*sh/18,.375,bw-.077,.012,.026,0x2f4a41,0,.47)
    }
    for(const s of sides)box(u+s*(width*.5+.144),b+h*.5,.152,.176,h+.221,.194,ivory)
    for(const v of [-.19,-.073])box(u,b+v,.23,width+.63,.095,.499,ivory)
    for(let i=-2;i<=2;i++)f.ball(u+i*.423,b-.062,.496,.026,.023,.026,lamp(w),5)
  }else{
    for(const s of sides)box(u+s*.822,b+.76,.212,.109,1.771,.199,ivory)
    if(opened){
      for(const s of sides){
        const yaw=-s*.638,x=u+s*1.017
        f.solid(x,b+.797,.493,new T.BoxGeometry(.693,1.557,.063).rotateY(yaw),white)
        for(let i=1;i<=19;i++)
          f.solid(x,b+.078*i,.525,new T.BoxGeometry(.586,.037,.039).rotateX(.31).rotateY(yaw),0x9d9585)
      }
    }else for(let i=1;i<=19;i++)box(u,b+.076*i,.321,1.445,.014,.025,0xbfb8a6,0,.33)
  }
  if(level===1){
    box(u,b+h+.319,.181,1.927,.456,.292,ivory)
    surface(f,proof([222,848,435,876,415,945,193,925]),u,b+h+.062,.337,1.972,.482)
    for(const s of sides)box(u+s*.541,b+h+.678,.248,1.132,.116,.482,ivory,-s*.257)
    for(const v of [.058,.484])box(u,b+h+v,.231,2.14,.081,.467,ivory)
  }else{
    bow(f,u,b+h-.038,.167,width/2+.042,.178,.111,.213,ivory)
    surface(f,proof([1146,530,1303,541,1301,577,1139,568]),u,b+h+.086,.385,width+.193,.316)
    f.ball(u,b+h+.373,.314,.091,.122,.099,ivory)
  }
}

function elevation(w,f,y,top,west){
  const {box,L}=f
  // Projecting band courses run behind the two independent balconies.
  const l=west?0:4.045,r=west?L:L-.016
  for(const h of [4.224,4.368,6.723,6.845,7.052]){
    const start=h>6?0:l
    box((L+start)/2,y+h,.079,L-start+.016,h===7.052?.184:.094,h===6.845?.49:.36,ivory)
  }
  for(let i=0;i<7;i++)
    box((l+r)/2,y+4.557+i*.345,.049,r-l,.303,.171,ivory)
  // A recessed field frames each pair of upper windows. The centre bay
  // instead stands slightly proud and has its own segmental pediment.
  box((l+r)/2,top-1.201,.125,r-l,.375,.267,ivory)
  box(west?.16:L-.16,(top+y+6.981)/2,.093,.321,top-y-6.989,.233,ivory)
  for(const [v,h,d] of [[-1.014,.104,.437],[-.867,.135,.504],[-.704,.193,.402],[-.311,.145,.678],[-.168,.158,.853],[.016,.161,1.096]])
    box(L/2,top+v,.112,L+.037,h,d,ivory)
  const count=Math.floor(L/.443)
  for(let i=0;i<count;i++){
    const u=L*(i+.5)/count
    box(u,top-.504,.277,.189,.281,.454,stone)
    box(u,top-.442,.42,.218,.174,.358,ivory)
  }
  const axes=west?[.247*L,.753*L]:[2.07+(L-2.07)*.402,2.07+(L-2.07)*.791]
  for(const u of axes){
    for(let i=0;i<3;i++)windows(w,f,u,y,i,!west&&i===0)
    box(u,top+.077,.504,.149,.132,.239,0x75674e)
    box(u,top+.078,.633,.118,.081,.023,white)
  }
  balcony(f,west?.165:4.117,L-.176,y+4.513,west)
}

// Project the black-stained joinery of each bowed face independently.
// Its row of five lights and the deeper central moulding define the curve
// overhead when the player walks immediately below the gallery.
function gallery(w,f,c,y){
  const {box}=f,base=y+7.071
  for(const s of [-1,0,1]){
    const a=c+s*1.743
    for(const [v,b,h,reach] of [[-.24,.851,.258,1.136],[-.456,.706,.187,.973],[-.752,.579,.479,.784],[-1.077,.415,.298,.551],[-1.326,.377,.225,.341]])
      box(a,base+v,reach/2,b,h,reach,ivory)
    surface(f,proof([1194,1374,1282,1378,1274,1465,1193,1460]),a,base-.992,.797,.593,.612)
    for(const e of sides){
      f.solid(a+e*.195,base-.733,.837,new T.TorusGeometry(.112,.024,5,15).rotateY(Math.PI/2),stone)
      f.ball(a+e*.195,base-.733,.838,.05,.057,.057,ivory)
    }
    if(!s)surface(f,proof([1198,1468,1271,1465,1266,1589,1197,1591]),a,base-1.484,.557,.429,.641)
  }
  const corners=[[-2.409,.248],[-2.327,1.042],[-1.032,1.229],[-.394,1.374],[.394,1.374],[1.032,1.229],[2.327,1.042],[2.409,.248]]
  const pane=proof([1095,1198,1183,1194,1185,1243,1094,1256])
  for(let i=0;i<corners.length-1;i++){
    const [x,z]=corners[i],[nx,nz]=corners[i+1],b=Math.hypot(nx-x,nz-z)
    const yaw=-Math.atan2(nz-z,nx-x),u=c+(x+nx)/2,d=(z+nz)/2
    // An oriented local frame keeps photos, glass and frame aligned along
    // each segment of the polygonal bow, including its two end returns.
    const part={solid:(a,h,depth,g,m)=>{
      g.rotateY(yaw)
      f.solid(u+a*Math.cos(yaw)+depth*Math.sin(yaw),h,d-a*Math.sin(yaw)+depth*Math.cos(yaw),g,m)
    }}
    const mould=(v,h,breadth,m,length=b+.068,depth=0)=>{
      part.solid(0,base+v,depth,new T.BoxGeometry(length,h,breadth),m)
    }
    mould(-.152,.203,.248,ivory)
    mould(-.029,.094,.234,ivory)
    mould(.419,.798,.148,wood)
    surface(part,pane,0,base+.118,.079,b*.882,.502)
    for(const [v,h,thick] of [[.063,.068,.206],[.679,.09,.202],[.776,.109,.263],[1.92,2.237,.085],[2.423,.092,.142],[2.946,.136,.206],[3.075,.124,.433]])
      mould(v,h,thick,v===1.92?0x42565a:ink)
    // Use a photograph of the same building's sky-reflecting sash, without
    // the transient red floodlighting of the anniversary display.
    for(const [v,h] of [[.876,1.473],[2.508,.325]]){
      surface(part,proof([238,969,374,984,334,1124,192,1110]),0,base+v,.049,b-.121,h)
      glass(w,part,0,base+v,.061,b-.122,h)
    }
    for(const s of sides)part.solid(s*(b/2-.026),base+1.48,.013,new T.BoxGeometry(.077,2.876,.153),ink)
    for(let j=0;j<Math.round(b/.31);j++){
      const a=b*((j+.5)/Math.round(b/.31)-.5)
      part.solid(a,base+.884,.145,new T.SphereGeometry(.032,5,4),lamp(w))
    }
  }
  for(const [v,b,h] of [[-.112,4.795,.17],[3.07,4.862,.099]])
    box(c,base+v,.57,b,h,1.128,v<0?ivory:ink)
  bow(f,c,base+3.004,.144,1.089,.36,.132,.312,ivory)
  bow(f,c,base+3.042,.253,1.144,.396,.069,.269,stone)
}

// The white and red national flag hangs on the left. A second, claret
// standard has gold divisions and a white cross, visible in the street view.
function flags(w,f,c,y){
  const national=w.scene.getObjectByName('Maltese flag')?.material.map
  if(!national)return
  const canvas=document.createElement('canvas')
  canvas.width=384;canvas.height=256
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#73112c';ctx.fillRect(0,0,384,256)
  ctx.fillStyle='#c6993c';ctx.fillRect(186,0,12,256);ctx.fillRect(0,122,384,12)
  // La Valette's arms alternate the cross of the Order with the silver
  // falcon and the rampant gold lion. Draw small original silhouettes so
  // that the standard remains legible when the cloth catches a breeze.
  for(const [x,y] of [[0,0],[198,134]]){
    ctx.fillStyle='#f0e9dc';ctx.fillRect(x+82,y,22,122);ctx.fillRect(x,y+50,186,22)
  }
  for(const [x,y] of [[198,0],[0,134]]){
    const fig=(colour,points)=>{
      ctx.fillStyle=colour;ctx.beginPath()
      points.forEach(([a,b],i)=>i?ctx.lineTo(x+a,y+b):ctx.moveTo(x+a,y+b))
      ctx.closePath();ctx.fill()
    }
    fig('#ede7d9',[[11,32],[19,22],[32,18],[43,25],[48,37],[60,43],[74,77],[80,98],
      [55,84],[51,94],[60,101],[38,101],[42,94],[41,79],[34,90],[37,99],[20,99],
      [27,91],[29,76],[20,58],[23,37],[26,31]])
    fig('#aca294',[[34,39],[49,44],[59,56],[67,81],[52,72],[43,61]])
    fig('#ecbe61',[[96,34],[103,26],[102,19],[116,17],[125,12],[126,22],[136,30],
      [130,44],[130,56],[141,62],[148,58],[155,46],[147,27],[154,14],[172,19],[167,24],
      [158,22],[157,28],[163,44],[159,59],[146,71],[145,80],[155,90],[152,101],[130,101],
      [134,94],[142,93],[126,81],[116,92],[114,103],[95,103],[97,96],[106,94],[108,82],
      [123,66],[115,58],[99,65],[90,58],[91,51],[100,55],[111,48],[109,40],[99,43],[93,40]])
    ctx.fillStyle='#611026';ctx.fillRect(x+25,y+24,4,4);ctx.fillRect(x+111,y+23,4,4)
  }
  const standard=new T.CanvasTexture(canvas)
  standard.colorSpace=T.SRGBColorSpace;standard.anisotropy=4
  for(const s of sides){
    const a=c+s*2.397,base=pt(a,y+7.338,.423),tip=pt(a+s*.484,y+10.885,2.684)
    strut(f,base,tip,.028,0xa69777)
    strut(f,pt(a,y+8.289,.271),base.clone().lerp(tip,.286),.017,soot)
    f.ball(tip.x,tip.y,tip.z,.079,.043,.079,brass)
    const cloth=new T.PlaneGeometry(1,1,22,12),{uv,position}=cloth.attributes
    const flag=new T.Mesh(cloth,new T.MeshLambertMaterial({map:s<0?national:standard,side:T.DoubleSide}))
    const [x,z]=f.at(tip.x,tip.z)
    flag.position.set(x,tip.y,z);flag.rotation.y=f.yaw
    flag.name=s<0?'La Valette • Maltese flag':'La Valette • club standard'
    w.scene.add(flag)
    const wave=t=>{
      for(let i=0;i<position.count;i++){
        const u=uv.getX(i),v=uv.getY(i)-1,fold=2.11*t-7.91*u+v*1.61+s
        const wind=(.177*Math.sin(fold)+.111*Math.sin(1.941*fold))*Math.sqrt(u)
        position.setXYZ(i,s*.219*v+u*.444+wind,1.607*v-.23-2.045*u-.11*u*u+.09*u*Math.cos(fold),
          1.023*v-.148+u*1.417+.13*u*Math.sin(fold+.813))
      }
      position.needsUpdate=true;cloth.computeVertexNormals()
    }
    wave(0);cloth.boundingSphere=new T.Sphere(pt(.199,-1.894,.21),2.43)
    w.tick(wave)
  }
}

export function bandClub(w,f,top,sterlingFrame){
  const c=2.07,y=f.grade(c)
  if(sterlingFrame){
    shopCrowns(sterlingFrame)
    elevation(w,sterlingFrame,y,top,true)
  }
  doorway(w,f,c,y)
  rightShops(w,f,c,y)
  elevation(w,f,y,top,false)
  windows(w,f,c,y,2)
  gallery(w,f,c,y)
  flags(w,f,c,y)
}
