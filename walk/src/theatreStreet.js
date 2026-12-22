import * as T from 'three'
import {glass,surface} from './storefront.js'
import {CASINO,GUARD} from './centreMap.js'

// Reuse the same hinged joinery, ironwork and suspended street furniture
// across the neighbouring lanes.
export {hinged,shutter,casement,balcony,frame,span,light}

// The four corners of Strait Street. Distances run downhill on the west
// and uphill on the east. See planning/old-theatre.md for each elevation.
const both=[-1,1],stone='stone',pale='light',dark='dark',brass=0xb08a4a,iron=0x343332
const midnight=0x1b2731,black=0x232424,cream=0xece5d7,green=0x173930,red=0xaa2c22
const walnut=0x513226,grey=0x77776f,white=0xfffaec,teal=0x42756b
const tap=730429485,bistro=540662450,school=298475106
const sq=q=>['sq-corner',798,596,q]
const sash=sq([568,107,606,119,615,228,574,220])
const gown=sq([596,473,664,474,673,564,602,574])
const vent=sq([602,302,614,310,621,362,605,359])
const boutique=sq([274,466,377,455,379,589,274,580])
const doorGlass=['hr-houses',1920,1276,[1019,835,1057,829,1060,959,1020,956]]
const pass=[ // x, width, setback, height
  [CASINO,2,[[24.69,2.734,2.557,3.187],[39.966,1.877,3.503,2.707],[46.966,1.522,1.942,2.671]]],
  [GUARD,0,[[7.86,1.531,2.41,2.547],[11.122,1.579,2.61,2.579],[14.247,1.806,2.79,2.747]]],
  [tap,1,[[3.127,1.537,2.373,2.583],[17.191,2.121,2.766,2.494],[22.092,1.229,2.837,2.551],
    [26.109,2.666,2.988,2.693],[31.287,2.688,2.879,2.749]]],
  [bistro,1,[[5.94,2.102,2.609,2.633],[15.945,2.349,2.592,2.789]]],
  [school,0,[[3.64,2.537,2.149,2.561],[9.133,2.982,2.584,2.608],[13.193,2.755,3.015,2.576]]]
]
export const theatreFaces=new Map(pass.map(([id,edge,cuts])=>[id,{edge,cuts}]))

// Labels share a single local atlas. Separate relief, glass and moulded
// surrounds keep their own highlights as the player passes the shop.
const signs=[
  ['STR·EAT','CASUAL DINER   |   EST. 2013','#14232d','#ffda8b','Georgia'],
  ['TORO NERO','S T E A K H O U S E','#151d20','#f4d976','Georgia'],
  ['WAGYU','SUSHI  ·  BAR  &  NOODLES','#191b20','#f4ede1','Arial'],
  ['M&S','O U T L E T','#2b3133','#f8f5ee','Arial'],
  ['TAPROOM','B R A S S E R I E','#1f2321','#fcfaf2','Georgia'],
  ['PACE’S MODEL CENTRE','THE  STAMP  &  COIN  CENTRE','#dfd7c8','#2c2923','Arial'],
  ['The Manoel','H   O   T   E   L','#e4d5bb','#902d28','Arial'],
  ['IL TEATRO','T R A T T O R I A   E   P I Z Z E R I A','#fff2c5','#4f341d','Georgia'],
  ['Pastaus','F r e s h   P a s t a   B a r','#f6ede1','#b3241d','Georgia'],
  ['Pastaus','PASTA FRESCA','#b42b20','#fff3e3','Georgia'],
  ['nomnom','P I N S E R I A','#fff0d1','#d16427','Arial'],
  ['BURGERS.INK','VALLETTA','#242827','#f5eee5','Arial'],
  ['KUNĊETT','ART  KAFÈ','#33352f','#f4e8c7','Georgia'],
  ['K Y O T O','','#262625','#f4f1e6','Arial'],
  ['G U E S S','','#222737','#ebdfb9','Georgia'],
  ['The menu','TODAY','#292725','#fbefe0','Georgia'],
  ['53A','','#c6bba1','#3b352e','Georgia'],
  ['55','','#c9ba9d','#413d30','Georgia'],
  ['T E F T I F','','#242724','#f3e6c9','Arial'],
  ['CITY CROWN','','#25344b','#ffe4a9','Georgia'],
  ['BLACK BULL','V A L L E T T A','#d7c3a0','#271f1b','Georgia'],
  ['MOO’S KEBAB','','#413328','#f6edcd','Arial'],
  ['MAMAVON','B I S T R O','#312e29','#fdf1d1','Georgia'],
  ['53','','#cfbd96','#403025','Georgia']
]
function artwork(w){
  if(w.mats.theatrePrint)return w.mats.theatrePrint
  const c=document.createElement('canvas')
  c.width=2048;c.height=2048
  const p=c.getContext('2d')
  p.textAlign='center';p.textBaseline='middle'
  signs.forEach(([s,t,paper,ink,font],i)=>{
    const x=i%2*1024,y=(i>>1)*166
    p.fillStyle=paper;p.fillRect(x,y,1024,166)
    p.fillStyle=ink
    p.font=(i===8||i===9?'italic ':'')+'bold '+(t?96:112)+'px '+font
    p.fillText(s,x+512,y+(t?63:85),954)
    p.font='bold 29px Arial,sans-serif';p.fillText(t,x+512,y+131,887)
  })
  const map=new T.CanvasTexture(c)
  map.anisotropy=8;map.colorSpace=T.SRGBColorSpace
  return w.mats.theatrePrint=new T.MeshStandardMaterial({name:'Old Theatre Street · signs',
    map,roughness:.64,emissiveMap:map,emissive:0xffedd2,emissiveIntensity:.32})
}
function words(w,f,k,x,y,d,b,h){
  const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
  for(let i=0;i<4;i++)uv.setXY(i,(k%2*1024+4+uv.getX(i)*1016)/2048,
    1-((k>>1)*166+3+(1-uv.getY(i))*160)/2048)
  f.solid(x,y,d,g,artwork(w))
}
function frame(f,u,y,d,b,h,t,m,z=.069){
  for(const s of both){
    f.box(u+s*(b-t)*.5,y,d,t,h,z,m)
    f.box(u,y+s*(h-t)*.5,d,b-2*t,t,z,m)
  }
}
function menu(f,x,y,d,b,h,night=false){
  f.box(x,y,d,b,h,.055,night?0x2b2822:walnut)
  f.box(x,y,d+.032,b-.044,h-.054,.017,night?black:0xf3e6c7)
  const sheet=document.createElement('canvas');sheet.width=304;sheet.height=600
  const p=sheet.getContext('2d')
  p.fillStyle=night?'#292725':'#f5e7c9';p.fillRect(0,0,304,600)
  p.fillStyle=p.strokeStyle=night?'#faecd7':'#453425';p.textAlign='center'
  p.strokeRect(9,9,286,582)
  p.font='italic 32px Georgia,serif';p.fillText(night?'Specials':'STR·EAT',152,71,249)
  // Printed line lengths reproduce the density of the menus. No prices.
  for(let i=0;i<4;i++){
    const Y=115+i*124
    p.font='italic 22px Georgia,serif'
    p.fillText(['Antipasti','Primi','Secondi','Dolci'][i],152,Y,190)
    for(let j=0;j<4;j++){
      const length=131+Math.sin((j+8*i)*17)*38
      p.fillRect(41,Y+17+j*18,length,2.8)
      for(let k=0;k<3;k++)p.fillRect(218+k*9,Y+17+j*18,4,3)
      p.fillRect(41,Y+23+j*18,length*.57,1.4)
    }
  }
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=6
  f.solid(x,y,d+.048,new T.PlaneGeometry(b-.034,h-.042),new T.MeshStandardMaterial({
    name:'Old Theatre · menu board',map,roughness:.756,emissiveMap:map,emissive:0xffe9cd,emissiveIntensity:.198}))
}
function lit(w){
  return w.mats.theatreBulbs??=new T.MeshBasicMaterial({name:'Old Theatre · lamps',color:0xffedba})
}
function light(w,f,x,y,d){
  f.box(x,y,.092,.103,.145,.177,iron)
  const pts=[[.117,0],[d*.5,.107],[d,.081],[d+.036,-.071]]
    .map(([v,h])=>new T.Vector3(0,h,v))
  f.solid(x,y,0,new T.TubeGeometry(new T.CatmullRomCurve3(pts),9,.014,5),iron)
  f.column(x,y-.119,d+.036,.043,.122,.122,0x544e43,11)
  f.ball(x,y-.173,d+.036,.064,.044,.063,lit(w),8)
}
function room(w,f,id,index,style='dine'){
  const [x,b,D,h]=theatreFaces.get(id).cuts[index],{box}=f,y=f.grade(x)
  const hotel=style==='hotel',retail=style==='clothes',counter=style!=='hotel'&&!retail
  const tone=hotel?'Lobby':id===tap?'Brasserie':id===school?'Pasta':'Diner'
  const panel=w.mats['theatre'+tone]??=new T.MeshStandardMaterial({name:'Old Theatre · '+tone,
    map:w.mats.light.map,color:hotel?0x5d483b:id===tap?0x8e684d:id===school?0xc09164:0x77553a,
    emissive:0xffbb69,emissiveIntensity:hotel?.032:.079,roughness:.82})
  const plinth=w.mats.theatreWood??=new T.MeshStandardMaterial({name:'Old Theatre · bar timber',
    color:0x63402c,emissive:0xb46431,emissiveIntensity:.204,roughness:.63})
  const end=-D+.063
  for(const s of both){
    box(x+s*(b/2-.026),y+h/2,-D*.5,.05,h,D,panel)
    box(x+s*(b/2-.049),y+.383,-D*.5,.058,.698,D,hotel?walnut:plinth)
    box(x+s*(b/2-.064),y+.76,-D*.5,.067,.073,D,walnut)
  }
  box(x,y+.026,-D*.5,b,.111,D+.084,0x827660)
  for(let i=0;i<6;i++)for(let j=0;j<7;j++)
    box(x+(i-2.5)*b/6,y+.082,-(j+.5)*D/7,b/6-.004,.016,D/7-.004,
      (i+j)%2?(hotel?0x443f35:0xac9477):0xd1bfa6)
  box(x,y+h/2,end-.038,b,h,.075,retail?panel:plinth)
  box(x,y+h-.037,-D*.5,b,.072,D,cream)
  box(x,y+.04,.199,b+.147,.112,.395,pale)
  if(retail){
    surface(f,boutique,x,y+.13,end+.014,b-.118,h-.28)
    for(const a of both){
      box(x+a*b*.37,y+1.848,-D*.48,.031,.034,D*.7,iron)
      for(let j=0;j<7;j++){
        const d=-D*(.22+j*.084)
        box(x+a*b*.37,y+1.513,d,.389,.555,.07,[0x564233,0x23313a,0xe8dfc7,0x697771,0xa4876b][(j+(a>0?2:0))%5])
      }
    }
  }else if(counter){
    surface(f,'enoteca',x,y+.78,end+.012,b-.123,h-.946)
    const z=end+.706
    box(x,y+.506,z,b-.174,.871,.51,plinth)
    for(let k=-2;k<=2;k++)box(x,y+.235+k*.139+.349,z+.257,b-.201,.087,.032,k%2?0x865535:plinth)
    box(x,y+1.021,z,b-.109,.101,.569,0xc3aa83)
    box(x,y+.931,z+.282,b-.176,.028,.017,lit(w))
    for(let j=0;j<2;j++){
      const h=y+1.272+j*.417
      box(x,h,end+.151,b-.174,.046,.238,walnut)
      for(let i=0;i<Math.floor(b/.118)-2;i++){
        const u=x-b/2+.206+i*.119,d=end+.186
        const m=[0x472a19,0x344930,0x785029,0x665138,0x333a26][(j+2*i+index)%5]
        f.column(u,h+.131,d,.035,.04,.223,m,8)
        f.column(u,h+.273,d,.014,.019,.084,m,7)
        f.column(u,h+.13,d,.04,.041,.084,(i+j)%3?cream:brass,7)
      }
    }
  }else{
    box(x,y+1.204,end+.014,b*.69,2.246,.082,walnut)
    frame(f,x,y+1.237,end+.087,b*.746,2.36,.077,brass)
    for(const side of both)box(x+side*b*.166,y+1.207,end+.097,b*.295,2.146,.065,green)
  }
  if(!retail)roomDetails(w,f,x,y,b,D,h,id,index,hotel)
  if(id===school&&index>0){
    for(let j=0;j<3;j++)flour(f,x-b/2+.332+.345*j,y+.092,-.317-(j%2)*.136,j)
  }
  box(x,y+h-.14,-.278,b-.219,.025,.104,lit(w))
  for(const k of [-1,0,1]){
    const z=-D*(.373+(k===0?.237:0)),u=x+k*b*.221
    box(u,y+h-.242,z,.012,.422,.012,black)
    f.ball(u,y+h-.482,z,.084,.082,.084,lit(w),9)
  }
  frame(f,x,y+h/2,.086,b+.121,h+.033,.078,style==='dine'?iron:walnut,.184)
  w.block(...f.at(x,.115),b+.096,.262,f.yaw)
  return [x,y,b,h]
}

function hinged(f,x,y,b,h,m){
  const {box}=f
  box(x,y+h*.5,.081,b,h,.124,0x302b26)
  for(const s of both){
    const u=x+s*b*.239
    box(u,y+h*.5,.174,b*.461,h-.071,.089,m)
    for(const [a,g]of [[.14,.198],[.5,.431],[.862,.198]]){
      frame(f,u,y+h*a,.235,b*.371,h*g,.027,0x302e29)
      frame(f,u,y+h*a,.257,b*.351,h*g-.051,.019,m,.044)
    }
    f.ball(x+s*.101,y+h*.463,.291,.036,.036,.047,brass)
    box(x+s*(b*.5+.071),y+h*.5,.104,.133,h+.094,.197,pale)
  }
  box(x,y+h+.094,.138,b+.333,.166,.281,stone)
  box(x,y-.038,.173,b+.289,.146,.357,pale)
}
function shutter(f,x,y,b,h,m){
  const {box}=f
  box(x,y+h*.5,.094,b,h,.126,0x363a37)
  for(let k=0;k<Math.ceil(h/.093);k++)box(x,y+.047+.093*k,.173,b-.032,.084,.031,m)
  for(const a of both)box(x+a*b*.5,y+h*.5,.139,.069,h,.171,iron)
  box(x,y+.046,.186,b,.095,.052,black)
}
function casement(w,f,x,y,b,h,m,style='pane',d=0){
  const {box}=f
  box(x,y+h*.5,d+.072,b+.225,h+.284,.128,stone)
  box(x,y+h*.5,d+.139,b,h,.025,black)
  surface(f,style==='blind'?sash:doorGlass,x,y,d+.157,b-.036,h-.039)
  frame(f,x,y+h*.5,d+.187,b,h,.057,m)
  box(x,y+h*.5,d+.203,.058,h,.049,m)
  if(style!=='blind'){
    for(const k of [.32,.685])box(x,y+h*k,d+.204,b,.028,.038,m)
    glass(w,f,x,y+.039,d+.216,b-.058,h-.081)
  }
  box(x,y-.094,d+.175,b+.391,.157,.362,pale)
  box(x,y+h+.143,d+.142,b+.306,.126,.292,pale)
  if(style==='bars')for(let i=-3;i<=3;i++)box(x+i*b/8,y+h*.5,d+.243,.018,h,.036,iron)
}
function balcony(f,x,y,b,depth,paint,plain=false){
  const {box}=f
  box(x,y-.091,depth*.5,b+.092,.166,depth,stone)
  box(x,y-.026,depth*.5,b+.133,.06,depth+.068,pale)
  for(const s of both){
    const u=x+s*(b*.5-.061)
    for(const t of [.069,.536,1.042])box(u,y+t,depth*.5,.037,.039,depth,paint)
    for(let k=0;k<6;k++)box(u,y+.554,depth*(k+.5)/6,.018,.969,.017,paint)
  }
  for(const t of [.066,.533,1.047])box(x,y+t,depth,b,.039,.044,paint)
  for(let i=0,n=Math.ceil(b/.126);i<=n;i++){
    const u=x+(i/n-.5)*b
    box(u,y+.546,depth,i%5?.015:.026,1.003,.021,paint)
    if(!plain&&i%2===0)f.ball(u,y+.533,depth,.03,.042,.027,paint,5)
  }
  for(let j=0,n=Math.max(2,Math.round(b/1.72));j<n;j++){
    const u=x+(j/(n-1)-.5)*(b-.525)
    box(u,y-.313,depth*.42,.248,.324,.863*depth,pale)
    box(u,y-.499,depth*.267,.221,.25,.546*depth,stone)
    box(u,y-.665,depth*.151,.189,.154,.319*depth,stone)
  }
}


// A pedestal table occupies a single strip against the wall. The two chairs
// face each other along the street. Depth is measured from the limestone.
function terrace(w,f,x,d,c,style=0){
  const {box}=f,y=w.ground(...f.at(x,d))
  const top=style===1?0xe7d6b9:style===2?0xd6b775:0x41342d
  box(x,y+.766,d,.681,.052,.613,top)
  f.column(x,y+.381,d,.047,.054,.729,iron)
  box(x,y+.033,d,.455,.031,.396,iron)
  for(const s of both){
    const u=x+s*.641,a=w.ground(...f.at(u,d))
    for(const t of both){
      const v=d+.19*t
      for(const k of both)box(u+k*.167,a+.23,v,.03,.456,.027,style===2?c:walnut,-k*.118)
      box(u+s*.205,a+.657,v,.037,.506,.033,style===2?c:0xa37347,-s*.069)
      if(style!==2)box(u,a+.643,v,.426,.036,.047,0xa37347)
    }
    box(u,a+.452,d,.446,.048,.436,c)
    if(style===2){
      // Lattice-backed café chairs on the Pastaus side. Stagger the
      // crossing slats and curve the shoulders towards the sitter.
      for(let i=-4;i<=4;i++){
        const z=d+i*.043
        box(u+s*(.221-.002*i*i),a+.683,z,.027,.409,.019,c,s*-.088)
        box(u+s*.202,a+.69+i*.041,d,.032,.014,.404,c)
      }
    }else{
      box(u+s*.214,a+.773,d,.031,.154,.404,c,-s*.106)
      if(style===1)box(u+s*.237,a+.775,d,.013,.016,.173,cream)
    }
    box(x+s*.197,y+.797,d,.227,.007,.338,style===2?red:cream)
    f.column(x+s*.113,y+.846,d+.199,.033,.031,.099,0xb6caca,7)
  }
  f.column(x,y+.854,d-.054,.046,.056,.119,green)
  for(let k=0;k<5;k++){
    const u=x+Math.sin(k*2.4)*.035,v=d-.054+Math.cos(k*2.4)*.035
    box(u,y+.943,v,.011,.116,.009,0x546539)
    f.ball(u,y+1+.023*Math.sin(k),v,.032,.033,.029,k%2?cream:0xc9574c,5)
  }
  w.block(...f.at(x,d),1.751,.69,f.yaw)
}
function foliage(f,x,y,d,b,h,seed){
  // Foliage wraps three sides of the Wagyu surround. Keep the flowers
  // separate from the opening so the frame still casts its shadow.
  const colors=[0x43612b,0x24391e,0x6a7837,0x476335,0x283e27]
  let a=seed
  const r=()=>((a=Math.imul(1664525,a)+1013904223>>>0)/4294967296)
  for(let j=0;j<Math.ceil(b*h*89);j++){
    const u=x+(r()-.5)*b,v=y+(r()-.5)*h,t=d+.186*r()
    f.ball(u,v,t,.066+r()*.045,.112,.071,colors[j%5],5)
    if(seed<10&&r()<.47){
      const c=[0x8a2242,0xc9283e,0xedbebd,0xc64a70,0xe7869e,0xfce0c3][j%6]
      for(let i=0;i<4;i++)f.ball(u+.044*Math.sin(i*1.571),v+.044*Math.cos(i*1.571),t+.067,.04,.042,.031,c,4)
      f.ball(u,v,t+.095,.027,.025,.027,0xe1b169,4)
    }
  }
}
function plant(w,f,x,d,h=1){
  const y=w.ground(...f.at(x,d))
  f.box(x,y+.209,d,.376,.423,.37,0x554d3e)
  f.box(x,y+.406,d,.423,.059,.401,0x726053)
  f.box(x,y+.432,d,.371,.025,.352,0x423223)
  for(let i=0;i<21;i++){
    const a=2.4*i,r=.129*(i%5)/4,H=(.286+.22*(i%7)/6)*h
    const pts=[],idx=[]
    for(let j=0;j<5;j++){
      const l=j/4,R=r+l*l*(.046+.077*Math.sin(i*.32)**2),W=.03*(j===4?.04:j===3?.68:1)
      for(const t of both)pts.push(R*Math.cos(a)+t*W*Math.sin(a),l*H,R*Math.sin(a)-t*W*Math.cos(a))
      const k=j*2
      if(j)idx.push(k-2,k-1,k,k,k-1,k+1)
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx)
    f.solid(x,y+.43,d,g,[0x48652b,0x293d21,0x6a7628,0x546a38][i%4])
  }
  w.block(...f.at(x,d),.387,.391,f.yaw)
}
function limestone(f,x,y,b,h,d=.104){
  for(const s of both){
    for(let j=0;j<Math.ceil(h/.397);j++){
      const H=h/Math.ceil(h/.397)
      f.box(x+s*(b*.5+.111),y+(j+.5)*H,d,.218,H-.008,.234,j%3?stone:pale)
    }
    f.box(x+s*(b*.5+.022),y+h*.5,d+.117,.058,h,.071,pale)
  }
  for(const [t,w,z]of [[.076,.41,.21],[.175,.586,.274],[.256,.639,.316]])
    f.box(x,y+h+t,d,b+w,t<.1?.146:.065,z,pale)
}
function railEnds(f,x,y,b){
  const {box}=f
  for(const s of both){
    box(x+s*(b/2+.105),y+1.617,.098,.137,3.231,.219,pale)
    box(x+s*(b/2+.115),y+.13,.151,.197,.416,.332,stone)
    box(x+s*(b/2+.104),y+3.133,.161,.247,.116,.352,pale)
  }
}
function club(w,f,top){
  const {box,grade,L}=f,deck=grade(0)+6.625
  // Casino Maltese. The iron gallery wraps the corner over a continuous
  // line of limestone corbels. The narrow vents sit between them.
  balcony(f,26.92,deck,53.735,1.009,iron,true)
  for(let j=0;j<13;j++){
    const x=2.201+j*4.149
    casement(w,f,x,deck+.092,1.449,3.403,0x223439,'blind')
    box(x,deck+3.814,.15,2.044,.215,.396,pale)
    box(x,deck+3.972,.212,2.121,.089,.448,stone)
    for(const s of both){
      const u=x+s*.927
      f.solid(u,deck+2.874,0,new T.TubeGeometry(new T.CatmullRomCurve3(
        [[0,-.105,.113],[0,.126,.52],[0,.148,.877],[0,.025,1.251]].map(p=>new T.Vector3(...p))),7,.013,4),iron)
    }
  }
  for(let j=0;j<22;j++){
    const x=1.138+j*2.466
    if(x>35&&x<44)continue
    box(x,deck-1.206,.089,.479,.924,.128,stone)
    surface(f,vent,x,deck-1.622,.166,.367,.836)
  }
  for(const [v,h,d] of [[-.46,.164,.376],[-.216,.144,.505],[-.051,.113,.665],[.831,.119,.366]])
    box(L/2,top+v,.104,L,h,d,pale)
  for(let k=0;k<120;k++)f.column((k+.5)*L/120,top+.395,.131,.093,.066,.781,pale,7)
  // Fine joints on the corner quoin and cameras below the street plate.
  for(let i=0;i<12;i++)box(.597,grade(0)+.249+i*.494,.061,i%2?1.48:1.16,.481,.217,pale)
  box(.173,grade(0)+2.843,.263,.046,5.594,.051,iron)
  for(const v of [2.693,3.243,3.85])box(.211,grade(0)+v,.374,.136,.136,.302,grey,0,.278)
  for(const [x,b,h] of [[3.255,2.941,3.308],[7.334,1.234,2.987]]){
    const y=grade(x)
    limestone(f,x,y,b,h)
    surface(f,x<4?gown:boutique,x,y+.184,.139,b-.058,h-.214)
    glass(w,f,x,y+.187,.189,b-.061,h-.216)
    box(x,y+.104,.169,b+.193,.221,.349,pale)
    if(x<4){
      box(x,y+3.913,.283,b+.371,.356,.447,midnight,0,.098)
      words(w,f,14,x,y+3.92,.541,1.42,.244)
      box(x,y+4.153,.243,b+.474,.108,.612,white)
    }
  }
  // The shaded side wall continues to the wider opening of the retail bay.
  for(const u of [10.114,14.182,17.906,21.148,28.087,31.156,34.226]){
    const y=grade(u)
    if(u===10.114||u===31.156)hinged(f,u,y+.061,1.517,2.807,green)
    else{
      casement(w,f,u,y+1.032,1.237,1.821,iron,'bars')
      box(u,y+.376,.117,1.656,.532,.256,stone)
    }
  }
  let [u,y,b]=room(w,f,CASINO,0,'clothes')
  limestone(f,u,y,b,3.277)
  for(let i=0;i<8;i++)box(u,y+3.239+i*.103,.157,3.621,.086,.288,0x465050)
  words(w,f,3,u,y+3.643,.322,2.254,.63)
  for(const s of both){
    glass(w,f,u+s*1.037,y+.093,.119,.62,3.036)
    box(u+s*.721,y+1.627,.133,.035,3.109,.043,iron)
  }
  // STR·EAT, looking across to the two entrances on the Main Guard side.
  const [x,g]=room(w,f,CASINO,1)
  box(x,g+3.282,.24,4.149,1.026,.423,midnight)
  frame(f,x,g+3.296,.488,3.913,.859,.019,brass,.035)
  words(w,f,0,x,g+3.295,.511,3.735,.712)
  for(const s of both){
    box(x+s*1.476,g+1.385,.168,1.088,2.755,.306,midnight)
    frame(f,x+s*1.479,g+.623,.337,.882,.979,.035,0x334449)
    if(s<0){
      box(x-1.477,g+1.989,.363,.742,1.046,.063,walnut)
      surface(f,'pastizzi',x-1.477,g+1.502,.397,.677,.691)
      words(w,f,15,x-1.477,g+2.332,.398,.681,.206)
    }else menu(f,x+s*1.477,g+1.989,.363,.742,1.046)
    box(x+s*.942,g+1.4,.265,.073,2.703,.277,black)
    box(x+s*2.194,g+1.856,.165,.376,3.725,.318,green)
    w.block(...f.at(x+s*2.194,.315),.519,.602,f.yaw)
    foliage(f,x+s*2.194,g+1.872,.365,.415,3.672,13+s)
    light(w,f,x+s*2.176,g+2.151,.594)
  }
  box(x,g+3.919,.248,4.811,.194,.556,green)
  foliage(f,x,g+3.936,.324,4.792,.243,18)
  for(const v of [-1.411,0,1.411])light(w,f,x+v,g+3.872,.709)
  box(x-.818,g+1.453,.246,.044,.58,.048,brass)
  glass(w,f,x-.551,g+.103,.234,.711,2.446)
  plant(w,f,x+2.978,.479,1.753)
  const [a,k]=room(w,f,CASINO,2)
  limestone(f,a,k,1.654,2.69)
  words(w,f,18,a,k+3.141,.259,2.166,.393)
  hinged(f,51.02,grade(51.02)+.071,1.379,2.72,0x39302c)
  for(const i of [37.753,40.139,42.525])terrace(w,f,i,1.416,0x634432)
}
function guardReturn(w,f,top){
  const {box,grade}=f,g=grade(10.192)
  box(10.936,g+6.184,-.534,15.017,4.272,1.084,stone)
  box(10.942,g+8.332,.013,15.232,.182,.473,pale)
  for(const x of [1.839,4.284]){
    const y=grade(x)
    shutter(f,x,y,1.672,2.56,0x494d4a)
    casement(w,f,x,y+3.369,1.194,1.841,black,'blind')
    if(x<3)words(w,f,19,x,y+2.961,.185,2.086,.539)
  }
  // The lower timber frontage has an open bar, two arched French doors
  // upstairs and a light-painted terrace rail with horizontal rods.
  for(const i of [0,1]){
    const [x,y,b,h]=room(w,f,GUARD,i)
    for(const s of both)box(x+s*(b/2+.155),y+1.384,.207,.324,2.817,.34,walnut)
    box(x,y+h+.14,.212,b+.851,.361,.403,walnut)
    foliage(f,x,y+h+.289,.354,b+1.64,.279,4+i)
    if(i===0){
      glass(w,f,x,y+1.157,.144,b,h-1.217)
      box(x,y+.542,.186,b,1.108,.24,walnut)
      frame(f,x,y+.569,.331,b-.103,.789,.056,0x70422d)
    }
    casement(w,f,x,g+3.48,1.37,2.053,cream)
    f.solid(x,g+5.596,.186,new T.CircleGeometry(.693,24,0,Math.PI).scale(1,.531,1),0x49382c)
    f.solid(x,g+5.596,.202,new T.TorusGeometry(.731,.048,5,24,Math.PI).scale(1,.531,1),pale)
  }
  balcony(f,9.439,g+3.407,6.088,1.078,0xc3c2ab,true)
  box(9.478,g+1.447,.253,1.578,2.944,.465,walnut)
  w.block(...f.at(9.478,.252),1.578,.476,f.yaw)
  words(w,f,20,9.478,g+1.946,.503,1.431,.736)
  for(const u of [6.189,12.374])light(w,f,u,g+2.582,.629)
  const [x,y,b,h]=room(w,f,GUARD,2)
  limestone(f,x,y,b,h)
  casement(w,f,x,y+4.605,1.401,1.867,white)
  for(const s of both){
    box(x+s*1.141,y+1.484,.194,.316,2.971,.297,green)
    w.block(...f.at(x+s*1.131,.344),.578,.617,f.yaw)
    foliage(f,x+s*1.131,y+1.492,.321,.509,2.931,3+s)
    box(x+s*.919,y+1.376,.186,.073,2.757,.212,green)
  }
  foliage(f,x,y+2.869,.313,2.604,.568,2)
  for(const [v,k] of [[3.679,2],[4.586,1]]){
    box(x,y+v,.283,3.142,.812,.249,black)
    words(w,f,k,x,y+v,.423,3.053,.741)
  }
  box(17.305,g+1.609,.073,2.583,3.391,.126,cream)
  shutter(f,17.305,g,2.203,2.733,grey)
  box(17.3,g+4.369,.419,2.507,2.004,.864,0xb7ad97)
  for(let i=-1;i<=1;i++)casement(w,f,17.3+i*.815,g+4,.781,1.147,cream,'pane',.722)
  for(const u of [6.487,8.66,10.875])terrace(w,f,u,1.357,0x593c29)
}


function hotelBlock(w,f,top){
  const {grade,box,L}=f
  // The limestone and timber from the corner to the model shop.
  const [c,y]=room(w,f,tap,0)
  limestone(f,c,y,1.554,2.608)
  words(w,f,12,c,y+2.939,.299,2.17,.533)
  for(const x of [6.012,10.635])hinged(f,x,grade(x)+.114,1.373,2.654,green)
  const k=8.306,a=grade(k)
  surface(f,boutique,k,a+.153,.153,2.123,2.535)
  glass(w,f,k,a+.142,.213,2.077,2.55)
  frame(f,k,a+1.435,.183,2.227,2.703,.081,black)
  box(k,a+2.992,.164,2.541,.469,.273,black)
  words(w,f,13,k,a+2.99,.338,2.34,.388)
  // PACE’S MODEL CENTRE. An accordion gate, a separate residential leaf
  // and an inset white shop door are visible in the WhosWho street view.
  hinged(f,12.286,grade(12.286)+.056,1.132,2.547,walnut)
  const p=14.002,Y=grade(p)
  box(p,Y+1.364,.084,1.782,2.823,.141,0x392e28)
  surface(f,'books',p,Y+.1,.163,1.651,2.542)
  for(let j=-7;j<=7;j++){
    box(p+j*.113,Y+1.379,.203,.019,2.616,.024,0x6b6356)
    if(j===7)continue
    for(let i=0;i<7;i++)for(const s of both)
      box(p+j*.113+.056,Y+.276+i*.366,.219,.012,.378,.013,grey,s*.302)
  }
  box(p-.511,Y+3.086,.156,3.248,.568,.268,pale)
  words(w,f,5,p-.511,Y+3.09,.297,3.07,.468)
  for(let i=0;i<4;i++)box(p+1.013,Y+1.938-i*.139,.163,.116,.115,.048,[red,iron,teal,cream][i])
  const [x,g,b,h]=room(w,f,tap,1)
  // Nine-pane transom and the timber apron under the fixed right pane.
  const left=x-b/2
  frame(f,x,g+h/2,.164,b+.168,h+.127,.095,cream,.145)
  box(x,g+2.124,.223,b+.094,.115,.096,cream)
  for(let j=1;j<9;j++)box(left+b*j/9,g+2.313,.235,.027,.317,.061,cream)
  glass(w,f,x,g+2.179,.23,b,.26)
  box(x-.225,g+1.144,.21,.089,2.145,.109,cream)
  box(x+.449,g+.5,.181,1.176,.957,.166,cream)
  frame(f,x+.447,g+.528,.26,1.04,.694,.034,0xbfb7a8)
  glass(w,f,x+.435,g+1.003,.244,1.171,1.057)
  box(x+.441,g+.982,.207,1.256,.086,.174,cream)
  box(x-.324,g+1.148,.288,.025,.233,.037,brass)
  menu(f,x-1.563,g+1.979,.193,.579,1.14,true)
  words(w,f,4,x-1.562,g+2.454,.258,.562,.177)
  for(const s of both)light(w,f,x+s*1.233,g+2.606,.405)
  words(w,f,16,x+1.375,g+1.667,.145,.247,.129)
  hinged(f,19.587,grade(19.587)+.098,1.157,2.182,cream)
  box(19.587,grade(19.587)+2.504,.118,1.143,.423,.17,0x313533)
  for(let j=-3;j<=3;j++)box(19.587+j*.138,grade(19.587)+2.496,.224,.026,.425,.026,grey)
  // No. 55. Recessed stone surround, key block, white transom, a red
  // wall alarm and the line of globe lights receding into the hotel.
  const [u,q]=room(w,f,tap,2,'hotel')
  limestone(f,u,q,1.274,2.779)
  for(const s of both){
    box(u+s*.794,q+1.463,.114,.354,2.941,.236,pale)
    box(u+s*.638,q+1.351,.274,.062,2.682,.114,cream)
    light(w,f,u+s*1.372,q+3.376,.411)
    plant(w,f,u+s*.951,.454,1.431)
  }
  box(u,q+2.362,.197,1.264,.111,.218,cream)
  glass(w,f,u,q+2.412,.215,1.154,.282)
  box(u,q+2.842,.282,.167,.233,.198,pale)
  words(w,f,6,u+.139,q+3.391,.207,1.827,.427)
  // Small black rampant figure immediately to the left of the hotel name.
  const crest=u-.934
  f.ball(crest,q+3.414,.222,.056,.118,.027,black,8)
  f.ball(crest+.015,q+3.536,.224,.055,.052,.031,black,8)
  for(const s of both){
    box(crest+s*.063,q+3.487,.217,.033,.129,.032,black,-s*.694)
    box(crest+s*.059,q+3.286,.218,.039,.111,.036,black,-s*.812)
  }
  f.solid(crest-.092,q+3.432,.226,new T.TorusGeometry(.066,.012,6,14,Math.PI*1.33),black)
  words(w,f,17,u-.785,q+1.327,.243,.144,.112)
  box(u-.783,q+1.538,.245,.173,.237,.066,brass)
  box(u-.765,q+1.147,.224,.117,.146,.092,black)
  f.ball(u+.953,q+2.749,.334,.068,.077,.061,red)
  box(u+.997,q+2.871,.309,.088,.106,.256,white,0,.272)
  for(const i of [3,4]){
    const [v,m,B,H]=room(w,f,tap,i)
    limestone(f,v,m,B,H)
    box(v,m+H+.316,.172,B+.498,.688,.322,pale)
    words(w,f,7,v,m+H+.323,.343,B+.151,.498)
    for(const s of both)light(w,f,v+s*.944,m+H+.709,.411)
    if(i===3){
      box(v,m+.438,.127,B,.797,.147,cream)
      glass(w,f,v,m+.824,.189,B-.041,H-.854)
    }
    for(const s of both)box(v+s*(B/2+.037),m+1.399,.16,.073,2.709,.221,0xcac2a8)
  }
  for(const u of [35.183,38.491]){
    const a=grade(u)
    if(u>37)hinged(f,u,a+.148,1.451,2.631,0x585046)
    else shutter(f,u,a+.068,2.088,2.484,0x50493c)
    casement(w,f,u,a+3.071,1.181,.563,green)
  }
  // The long projecting balustrade follows the hotel front in the 2025
  // uphill photo. Keep it level above the falling tables.
  const deck=grade(16)+4.191
  box(23.65,deck-.159,.544,19.952,.317,1.149,pale)
  for(const t of [.081,.911])box(23.65,deck+t,1.011,19.957,.167,.229,pale)
  for(let j=-5;j<=5;j++)box(23.65+j*1.961,deck+.494,1.016,.261,.791,.224,stone)
  for(let i=0;i<10;i++)for(let j=0;j<6;j++){
    const x=23.65+(i-5)*1.961+.29+j*.276
    f.column(x,deck+.346,1.025,.047,.103,.431,pale,7)
    f.column(x,deck+.695,1.025,.099,.044,.322,pale,7)
  }
  const positions=[1.994,5.787,9.295,12.621,16.357,19.555,22.275,25.776,29.053,32.198,35.56,39.212]
  for(const [i,u] of positions.entries()){
    const base=i<4?grade(1.497)+3.956:i<10?deck:grade(34)+4.354
    for(let j=0;j<4;j++){
      const y=base+3.522*j
      if(y+2.631>top-.224)break
      const historic=i<4||i>=10
      casement(w,f,u,y+.085,historic?1.288:1.53,2.441,historic?green:cream,historic&&i%3?'blind':'pane')
      if((historic&&i%2===j%2)||(i>3&&i<10&&j===2))balcony(f,u,y,2.285,.73,historic?iron:cream)
    }
  }
  for(let i=0;i<4;i++)box(L/2,top-.524+i*.173,.201,L,.112,.345+i*.085,pale)
  for(const u of [15.79,17.932,24.953,27.226,29.5,31.776])terrace(w,f,u,1.353,black,1)
}
function eastTables(w,f,top){
  const {box,grade,L}=f
  // NomNom and the long striped valance above the open window.
  const [x,y,b,h]=room(w,f,bistro,0)
  for(const s of both)box(x+s*(b/2+.181),y+1.398,.154,.321,2.866,.297,0xe68e43)
  box(x,y+.697,.205,b,.994,.359,cream)
  w.block(...f.at(x,.36),b+.294,.699,f.yaw)
  box(x,y+1.216,.39,b+.294,.079,.614,0x925337)
  for(let j=0;j<3;j++)words(w,f,10,x-3.479+j*1.963,y+h+.321,.264,1.96,.466)
  for(let j=0;j<11;j++)box(x+(j-5)*.263,y+h+.037,.617,.265,.043,1.204,
    j%2?cream:0xe28a46,0,.223)
  for(const s of both){
    box(x+s*1.362,y+h-.033,.61,.045,.047,1.27,0xa06f35,0,.22)
    box(x+s*1.321,y+h-.401,.589,.036,.037,1.304,0x965631,0,.614)
  }
  for(const u of [1.629,3.544,8.921,12.36,18.41]){
    const g=grade(u)
    if(u<4)casement(w,f,u,g+.617,1.171,1.85,0x56857b)
    else if(u===12.36){
      box(u,g+1.364,.103,2.062,2.704,.152,black)
      surface(f,'cafe',u,g+.089,.204,1.971,2.548)
      glass(w,f,u,g+.095,.235,1.948,2.527)
      frame(f,u,g+1.369,.247,2.049,2.628,.071,walnut)
    }else hinged(f,u,g+.094,1.449,2.632,u===8.921?teal:green)
  }
  const [v,t,B,H]=room(w,f,bistro,1)
  box(v,t+H+.231,.24,B+.609,.559,.464,black)
  words(w,f,11,v,t+H+.234,.482,B+.496,.479)
  for(const s of both)box(v+s*(B/2+.067),t+H*.5,.215,.152,H,.426,black)
  menu(f,v-1.704,t+1.748,.131,.606,1.02,true)
  box(v,t+.712,.236,B,1.267,.361,0x754831)
  w.block(...f.at(v,.324),B+.26,.61,f.yaw)
  box(v,t+1.323,.312,B+.223,.12,.577,black)
  for(let j=-1;j<=1;j++)light(w,f,v+.866*j,t+H+.672,.649)
  for(const u of [1.892,5.38,8.603,11.88,14.996,18.057]){
    for(let j=0;j<2;j++){
      const base=grade(11)+3.813+j*3.611
      casement(w,f,u,base,1.388,2.38,u<7?cream:green,j?'blind':'pane')
      if((u<7&&!j)||(u>14&&j))balcony(f,u,base,2.466,.787,iron)
    }
  }
  for(const u of [2.129,4.45,6.728,12.108,14.484,16.803])terrace(w,f,u,1.433,u<8?0x4e918a:0x354046,2)
  for(let k=0;k<3;k++)box(L/2,top+k*.133-.28,.144,L,.09,.254+k*.114,pale)
}
function pastaus(w,f,top){
  const {box,L,grade}=f
  const [m,Y,B,H]=room(w,f,school,0)
  box(m,Y+H+.138,.286,B+1.41,.47,.546,0x3d3430)
  words(w,f,21,m,Y+H+.138,.577,B+.972,.384)
  box(m,Y+.694,.114,B,1.3,.223,0x715137)
  glass(w,f,m,Y+1.283,.173,B,1.217)
  plant(w,f,m-1.673,.568,1.428)
  for(const i of [1,2]){
    const [u,y,b,h]=room(w,f,school,i)
    const paint=i===2?red:stone
    for(const s of both){
      box(u+s*(b/2+.192),y+h*.5,.188,.327,h+.093,.388,paint)
      if(i===2)menu(f,u+s*(b/2+.225),y+1.697,.403,.429,.86,true)
    }
    box(u,y+h+.328,.491,b+.71,.699,1.017,i===1?red:black)
    if(i===1)words(w,f,9,u,y+h+.376,1.023,b+.293,.737)
    else pastaBlade(w,f,u,y+h+.559,1.031)
    if(i===2){
      for(let j=-3;j<=3;j++)box(u+j*.317,y+h+.843,.749,.052,.566,.082,cream)
      for(let j=0;j<3;j++)box(u,y+h+.721+j*.175,.753,2.973,.098,.109,cream)
      glass(w,f,u-.661,y+.082,.206,1.344,h-.09)
      box(u+.023,y+1.363,.232,.037,h,.074,iron)
    }
  }
  const v=17.672,y=grade(v)
  hinged(f,v,y+.052,1.913,2.647,walnut)
  words(w,f,22,v,y+3.027,.234,2.715,.587)
  plant(w,f,15.694,.411,1.341)
  // The school elevation has continuous pale vertical sunshades. The
  // broad first-floor opening is offset from the narrow paired uprights.
  const deck=grade(2.252)+4.13
  for(const [u,b]of [[2.662,1.155],[6.197,1.326],[9.614,1.391],[13.066,2.359],[17.966,1.385]]){
    for(let j=0;j<5;j++){
      const q=deck+.279+3.043*j
      if(q+2.017>top)break
      casement(w,f,u,q,b,1.771,0x9f9b88)
    }
  }
  for(const [j,x] of [1.094,4.586,7.788,11.056,15.45,20.002].entries()){
    const q=deck+(j%2?.044:.373)
    box(x,(q+top)/2,.28,.217,top-q,.752,pale)
    box(x+.159,(q+top)/2,.463,.119,top-q,.491,0xe1d1af)
  }
  box(L*.5,top-.179,.235,L,.178,.579,pale)
  for(const [j,x] of [2.397,4.652,7.366,9.528,11.711,13.961,18.059].entries())
    terrace(w,f,x,1.426,[0xd49433,0x75a337,0xa62b22,0xd0bf3b,0xf1e9c7,0x343637,0x9b4027][j],2)
}

export function theatreStreet(w,f,top,id){
  if(id===CASINO)club(w,f,top)
  if(id===GUARD)guardReturn(w,f,top)
  if(id===tap)hotelBlock(w,f,top)
  if(id===bistro)eastTables(w,f,top)
  if(id===school)pastaus(w,f,top)
}


// The limestone edgings follow each street grade. Use a shallow crown at
// the kerb so that the hand-set shop thresholds can stay at their survey
// heights. Both ends die away before the pedestrian crossings.
function streetEdge(w,start,end,x0,drift,radius){
  const count=Math.ceil((end-start)/.791),L=(end-start)/count
  for(const s of both)for(let j=0;j<count;j++){
    const z=-start-(j+.5)*L,x=x0+drift*(z+start)+s*radius
    // The café frontage has its own wider kerb under the iron rails.
    if(s>0&&start>170&&z< -197.4)continue
    const fall=(w.ground(x,z-L/2)-w.ground(x,z+L/2))/L
    const line=w.ground(x,z),raise=j&&j<count-1?.041:.019
    w.box(x+s*.07,line+raise-.064,z,.152,.128,L-.006,j%7===4?'stone':'light',drift,0,Math.atan(fall))
    if(j%13===4){
      const g=x-s*.169,y=w.ground(g,z)
      w.box(g,y+.003,z,.26,.013,.443,0x3d3c3a,drift,0,Math.atan(fall))
      for(let k=-4;k<=4;k++)w.box(g,y+.013-k*.043*fall,z+k*.043,.236,.009,.014,0x191c1b,drift,0,Math.atan(fall))
    }
  }
}
// Slim suspended lamps between the galleries, with a looser lit strand
// above the restaurant terraces. Use a catenary approximation over each span.
function span(w,x1,x2,z,H,sag,skew,bulbs){
  const cable=[],L=x2-x1,g=w.ground(x1,z)+H
  const at=t=>new T.Vector3(L*t,-4*sag*t*(1-t),skew*t)
  for(let j=0;j<=18;j++)cable.push(at(j/18))
  w.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(cable),18,.012,5),iron,x1,g,z)
  for(let j=0;j<=1;j++)w.box(x1+L*j,g,z+skew*j,.212,.139,.173,iron)
  for(let j=0;j<bulbs;j++){
    const p=at((j+.5)/bulbs),x=x1+p.x,y=g+p.y,a=z+p.z
    if(bulbs===1){
      w.cyl(x,y-.094,a,.043,.036,.194,iron)
      w.cyl(x,y-.207,a,.074,.199,.124,0x343333,14)
      w.cyl(x,y-.274,a,.21,.21,.027,iron,14)
      w.ball(x,y-.294,a,.124,.082,.124,lit(w),12)
    }else{
      w.cyl(x,y-.043,a,.029,.033,.094,iron,6)
      w.ball(x,y-.124,a,.039,.054,.039,lit(w),7)
    }
  }
}
export function theatrePaving(w){
  streetEdge(w,113.37,167.09,510.358,.0195,1.462)
  streetEdge(w,174.59,221.17,508.192,.0036,1.678)
  for(let j=0;j<6;j++)span(w,507.3,514.68,-41.41-3.044*j,6.22,.61,j%2?.937:-.937,9)
  for(const z of [-71.6,-87.32,-97.3])span(w,507.6,514.62,z,8.34,.409,.892,1)
  for(const z of [-117.77,-158.52]){
    const x=510.36+.0195*(z+113)
    span(w,x-2.533,x+2.626,z,6.874,.397,-.63,1)
  }
  for(const z of [-183.22,-201.06,-216.61])span(w,505.5,510.71,z,7.696,.456,.39,1)
}

// Each side wall is visible from the opposite pavement at different
// angles. Oak dado panels, framed photographs and light fittings give
// the doorway depth without placing a false wall across the entrance.
function roomDetails(w,f,x,y,b,D,h,id,index,hotel){
  const isBar=id===CASINO&&index===1,brasserie=id===tap&&index===1
  const n=D>2.8?3:2,span=(D-.249)/n
  for(const s of both){
    const u=x+s*(b*.5-.086)
    for(let j=0;j<n;j++){
      const d=-.139-span*(j+.5)
      f.box(u,y+.424,d,.024,.564,span-.09,isBar?0x443028:hotel?0x392d27:0x6b4530)
      for(const v of [.174,.666])f.box(u-.016*s,y+v,d,.021,.031,span-.1,0x8b653c)
      f.box(u,y+1.092,d+.5*span,.037,2.143,.038,walnut)
      const wPhoto=.59*span,H=hotel?.621:brasserie?.593:.474
      const m=hotel?0x785d42:brasserie?0x765639:iron
      f.box(u,y+1.568,d,.047,H+.116,wPhoto+.115,m)
      f.box(u-.027*s,y+1.568,d,.027,H+.059,wPhoto+.061,0xd3b98b)
      const plate=new T.PlaneGeometry(wPhoto,H).rotateY(-s*Math.PI/2)
      const photo=['sq-east','mt-corner','sq-casino','ot-dome','ot-night'][(j+index+(s<0?2:0))%5]
      f.solid(u-.045*s,y+1.568,d,plate,photo)
    }
    f.box(u,y+h-.149,-D/2,.105,.089,D-.098,0x4a3325)
    f.box(u,y+h-.174,-D/2,.107,.017,D-.116,brass)
  }
  if(isBar){
    for(const a of [.263,.661,.972])f.box(x,y+a,-D+.991,b-.22,.029,.031,lit(w))
    f.box(x,y+1.912,-D+.498,b-.181,.148,.413,0x503629)
    f.box(x,y+1.823,-D+.524,b-.235,.021,.273,lit(w))
    for(let i=0;i<5;i++){
      const u=x-.502+i*.254
      f.column(u,y+1.725,-D+.688,.012,.013,.189,brass)
      f.column(u,y+1.588,-D+.688,.056,.035,.103,0xc8b89b,8)
    }
  }
  if(brasserie){
    // Dark arm of the bar and the little chalkboard at the entrance.
    f.box(x+.641,y+.691,-.98,.575,1.041,1.508,walnut)
    f.box(x+.641,y+1.242,-.98,.619,.084,1.564,0x70482b)
    for(const j of [0,1,2]){
      const d=-.598-j*.324
      f.column(x+.489,y+1.33,d,.046,.039,.135,0xb1a789,9)
      f.column(x+.489,y+1.457,d,.019,.019,.131,0x797162,7)
    }
    f.box(x-1.835,y+2.804,.128,.202,.299,.184,0xafa694)
    f.ball(x-1.835,y+2.952,.139,.056,.051,.061,red)
    f.box(x-1.611,y+2.963,.314,.124,.109,.314,0xb4b1a6,0,.281)
    f.ball(x-1.612,y+2.919,.478,.041,.048,.042,black)
  }
  if(hotel){
    for(const i of [-1,0,1])f.ball(x+i*.138,y+2.039,-.842,.077,.073,.075,lit(w),11)
    f.box(x,y+2.133,-.842,.452,.023,.027,brass)
  }
}
function flour(f,u,y,d,k){
  const h=.591+(k%3)*.103
  f.column(u,y+h*.513,d,.143,.172,h,0xc5b798,9)
  f.column(u,y+h+.04,d,.083,.144,.071,0xe1d7b9,8)
  f.column(u,y+h+.119,d,.119,.074,.099,0xcdb796,9)
  f.column(u,y+h+.087,d,.09,.095,.019,walnut,9)
  f.box(u,y+h*.62,d+.148,.18,.14,.017,cream)
  f.box(u,y+h*.62,d+.157,.076,.044,.008,k%2?0x8b4331:0x335b58)
}
function pastaBlade(w,f,u,y,d){
  // The small house, crooked hand lettering and fork are a cut-out
  // above the black light box in the frontal 2017 photograph.
  const c=document.createElement('canvas');c.width=1024;c.height=512
  const ctx=c.getContext('2d')
  const path=[[45,217],[471,31],[964,214],[927,252],[916,423],[721,439],[691,487],[267,487],[222,443],[67,437]]
  ctx.fillStyle='#fff8e9'
  ctx.beginPath();for(const [a,b] of path)ctx.lineTo(a,b)
  ctx.closePath();ctx.fill()
  ctx.strokeStyle='#272927';ctx.lineWidth=13
  ctx.beginPath();ctx.moveTo(74,233);ctx.lineTo(481,54);ctx.lineTo(943,232);ctx.stroke()
  for(const q of [0,1,2]){
    ctx.beginPath();ctx.moveTo(714+q*14,106+q*7);ctx.lineTo(769+q*14,31+q*7);ctx.stroke()
  }
  ctx.beginPath();ctx.moveTo(728,109);ctx.lineTo(692,166);ctx.stroke()
  ctx.fillStyle='#b6231e';ctx.textAlign='center';ctx.font='italic bold 221px "Brush Script MT", Georgia,serif'
  ctx.fillText('Pastaus',496,398,789)
  ctx.fillStyle='#322922';ctx.font='bold 43px Georgia,serif';ctx.fillText('Fresh Pasta Bar',479,462,403)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const mat=new T.MeshStandardMaterial({name:'Pastaus · house sign',map,alphaTest:.47,emissiveMap:map,
    emissive:0xfff0d7,emissiveIntensity:.42,roughness:.71})
  f.solid(u,y,d,new T.PlaneGeometry(2.184,1.166),mat)
}
