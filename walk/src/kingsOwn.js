import * as T from 'three'
import {surface,glass} from './storefront.js'
import {annaFrame,annaWire} from './annaStreet.js'
import {gallery,ledge,metal,sash} from './ursulaCentral.js'
import {arc,crown,pediment,pier} from './merchantsStone.js'
import {consoleStone} from './christopher.js'

// Street-facing edges run towards Melita on the north side and back
// towards St Barbara on the south side. Each window is cut from the mass.
// Arrays are centre, width, depth and lintel height above the local street.
const collis=547689934,bank=547689935,chemist=547689938,club=540662451
const cases=new Map([
  [collis,[[2.52,3.64,2.78,3.8]]],
  [bank,[[1.36,2.172,.783,3.635],[3.348,1.417,2.847,3.518],[5.16,.958,.369,2.015]]],
  [chemist,[[2.012,2.977,2.918,3.61],[7.332,3.424,3.199,3.67],[12.84,3.177,2.716,3.496]]],
  [club,[[1.804,2.084,1.647,3.782],[5.226,2.161,1.853,3.762],
    [8.673,2.071,2.52,4.107],[11.856,2.097,1.952,3.764],
    [15.293,3.034,2.43,3.682],[19.334,2.352,3.36,3.814],
    [22.881,1.853,1.148,2.612],[25.874,2.178,3.61,2.657],
    [28.975,2.004,2.28,3.072],[31.692,2.437,2.385,3.072]]]
])
const johnCuts=[[4.728,2.184,2.138,3.195],[8.299,2.871,1.892,3.326],[11.105,1.591,1.185,2.958]]
export function kingsCuts(id,e){
  if(id===club&&e===2)return johnCuts
  if(e===(id===club?1:5))return cases.get(id)
}
const S=[-1,1],dark=0x242422,green=0x214838,brass=0xb79855,oak=0x593829,white=0xe9e1cd,
  glassBlue=0x4b646a,brown=0x492821,slate=0x182124,cream=0xe9d4ad,iron=0x302c2a
const sample=(name,w,h)=>q=>['ko-'+name,w,h,q]
const aps=sample('aps',960,639),royal=sample('royal',960,640),carts=sample('carts',960,640)
const evening=sample('evening',640,960),melita=sample('melita',500,750),john=sample('john',500,750)
const signRows=[
  ['COLLIS WILLIAMS','#211c16','#ecddbb'],['PHARMACY    PERFUMERY    BEAUTY','#211c16','#c7b485'],
  ['APS  BANK','#e1ca9f','#4b3e34'],['C H E M I M A R T','#174639','#faf8ef'],
  ['280','#d6c196','#211913'],['E U R O P E   D I R E C T','#14305b','#fff7d5'],
  ['E • JEWELS','#e8e3d8','#252a32'],['KING’S OWN','#1b302a','#ecdeab'],
  ['B A N D   C L U B','#1b302a','#dbbb73'],['Frank Zampa','#301611','#fff5dd'],
  ['Frank Zampa','#11100f','#ecca7d'],['F Z','#11100f','#ecca7d'],['ROYAL PHARMACY','#3b2923','#fff2d4'],
  ['PHARMACY','#16523e','#ffffff'],['CAVLAMER','#28272a','#dcc88d'],
  ['17 • 18','#132920','#e4c589'],['21','#104a38','#fff4c3'],['274','#284435','#dcca91']
]
function lettering(w,f,i,x,y,z,b,h){
  if(!w.mats.kingsLetter){
    const canvas=document.createElement('canvas')
    canvas.width=1024;canvas.height=128*signRows.length
    const ctx=canvas.getContext('2d')
    ctx.textAlign='center';ctx.textBaseline='middle'
    signRows.forEach(([name,bg,ink],j)=>{
      ctx.fillStyle=bg;ctx.fillRect(0,j*128,1024,128)
      ctx.fillStyle=ink;ctx.font=j===13||j===5?'bold 100px Arial':'bold 104px Georgia'
      ctx.fillText(name,512,128*j+68,963)
    })
    const tex=new T.CanvasTexture(canvas)
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
    w.mats.kingsLetter=new T.MeshStandardMaterial({name:'Lettering on Republic Street',map:tex,roughness:.64})
  }
  const a=i*128+2,t=a+124
  surface(f,['kingsLetter',1024,signRows.length*128,[4,a,1020,a,1020,t,4,t]],x,y,z,b,h)
}
function frame(f,x,y,d,b,h,c,t=.075){
  for(const s of S){
    f.bar(x+s*(b-t)/2,y,d,t,h,t,c)
    f.bar(x,y+s*(h-t)/2,d,b-t*2,t,t,c)
  }
}
function room(f,cut,c,back=0x403731){
  const [x,b,d,h]=cut,y=f.grade(x)
  f.box(x,y+.012,-d/2,b,.068,d+.08,'paving')
  f.bar(x,y+h-.041,-d/2,b,.066,d,cream)
  f.box(x,y+h/2,-d+.033,b,h,.058,back)
  for(const s of S){
    f.bar(x+s*(b/2-.031),y+h/2,-d/2,.066,h,d,c)
    f.bar(x+s*(b/2+.026),y+h/2,.05,.098,h+.04,.143,c)
  }
  f.bar(x,y+h+.052,.053,b+.154,.128,.16,c)
  return y
}
function necklace(f,x,y,d,i){
  // Sit the chain in front of the tapered bust. A complete hoop would
  // disappear inside it, particularly from the lower pavement.
  const gold=i%3===1?0xe9ddc6:0xe4b768
  const ivory=i%3===2?0xf9eccf:0xfff3df
  f.column(x,y+.031,d,.109,.128,.058,ivory,10)
  f.column(x,y+.172,d,.077,.121,.264,ivory,12)
  f.ball(x,y+.254,d,.133,.065,.09,ivory,10)
  f.column(x,y+.303,d,.068,.084,.064,ivory,10)
  const drop=.123+(i%3)*.025
  annaWire(f,[[-.081,.308,.028],[-.086,.25,.08],[0,drop,.125],[.086,.25,.08],[.081,.308,.028]]
    .map(([a,b,c])=>[x+a,y+b,d+c]),.0077,gold,16)
  f.ball(x,y+drop-.013,d+.131,.021,.031,.014,gold,8)
  f.ball(x,y+drop-.017,d+.145,.013,.021,.009,[0x82292d,0xfaf8ed,0x27605e][i%3],8)
}
function boutiqueCase(f,x,y,d,b){
  f.bar(x,y+1.515,d-.101,b,1.906,.08,0xab805a)
  for(const [j,v]of [.654,1.256].entries()){
    f.bar(x,y+v-.042,d+.193,b,.075,.649,0xf1dec0)
    f.bar(x,y+v-.012,d+.509,b,.026,.03,0xffefc4)
    for(let k=0;k<3;k++){
      const u=x+(k-1)*b*.306,h=[.424,.547,.402][k]
      const card=[0x9f3029,0xeecda0,j?0x162622:0xc2926a][k]
      f.bar(u,y+v+h/2,d+.012,.378,h,.063,card)
      f.bar(u,y+v+h-.07,d+.048,.161,.01,.013,j&&k!==1?0xe8cb88:0x896747)
      necklace(f,u,y+v,d+.191,j*3+k)
      for(const side of S){
        f.bar(u+side*.159,y+v+.038,d+.344,.083,.076,.092,0xf0ddbf)
        f.solid(u+side*.159,y+v+.095,d+.347,new T.TorusGeometry(.026,.006,4,12),brass)
      }
    }
  }
  for(let j=0;j<9;j++)f.bar(x+(j-4)*.164,y+2.487,d+.376,.032,.026,.048,0xffeed6)
}
function merchandise(f,x,y,d,b,h,type){
  const gems=type==='jewels',pale=gems?0xeedbb9:white
  f.bar(x,y+h/2,d-.056,b,h,.092,gems?0x815942:0x746756)
  for(let j=0;j<(gems?2:4);j++){
    const v=y+(gems?.867:.438)*j
    f.bar(x,v,d+.122,b,.05,.397,pale)
    const n=gems?3:6
    for(let k=0;k<n;k++){
      const u=x+b*((k+.5)/n-.5),i=k+j*2
      if(gems){
        necklace(f,u,v+.028,d+.152,i)
      }else{
        const height=.159+.034*((i*5+j)%6),colour=[0x61858d,0xece5d4,0xd2a461,0xf4d7c8,0x452d37,0xc1c8c2][i%6]
        f.bar(u,v+height/2+.024,d+.114,b/n*.778,height,.129,colour)
        f.bar(u,v+height*.594,d+.182,b/n*.595,.049,.013,0xf2dfbe)
      }
    }
  }
  f.bar(x,y+h-.04,d+.091,b,.042,.195,0xffebbd)
}
function shop(f,cut,trim=green,style='beauty',side=-1,hood=true){
  const [x,b,d,h]=cut,y=room(f,cut,trim),caseWidth=b*.308
  const u=x+side*(b-caseWidth)*.49
  // Distinct rear and window displays, with an uninterrupted central view.
  merchandise(f,x,y+.659,-d+.121,b-.207,1.81,style)
  f.bar(u,y+.331,-.284,caseWidth,.588,.636,trim)
  merchandise(f,u,y+.648,-.521,caseWidth-.055,1.893,style)
  f.bar(u-side*caseWidth/2,y+1.52,.021,.061,2.92,.09,trim)
  glass(f.w,f,u,y+.553,.082,caseWidth-.047,h-.67)
  const door=x-side*.252*b
  glass(f.w,f,door,y+.112,-.269,b*.443,h-.246)
  frame(f,door,y+h/2,-.287,b*.455,h-.192,trim)
  f.bar(door+side*b*.181,y+1.1,-.21,.041,.512,.053,brass)
  for(const a of S)f.box(x+a*(b*.5+.157),y+h/2,.062,.219,h+.27,.141,'light')
  if(hood)ledge(f,x,y+h+.352,b+.774,.349)
}
function cross(f,x,y,d){
  f.bar(x,y+.535,d*.5,.058,.048,d,iron)
  f.bar(x,y+.178,d*.5,.045,.043,d,iron)
  for(const [width,height]of [[.936,.382],[.382,.936]]){
    f.bar(x,y,d,.16,height,width,0x104633)
    for(const s of S)f.bar(x+s*.083,y,d,.018,height-.074,width-.079,0xb4eeb1)
  }
}
function roundBalcony(f,x,y,r){
  // At Melita the balusters curve out at hip level and back in at the foot.
  const foot=new T.CylinderGeometry(r,r*.91,.129,20,1,false,-Math.PI/2,Math.PI)
  f.solid(x,y-.063,.06,foot,'light')
  f.solid(x,y-.319,.059,new T.CylinderGeometry(r*.86,.158,.421,20,1,false,-Math.PI/2,Math.PI),'stone')
  f.ball(x,y-.526,.082,.224,.165,.196,'light')
  for(const [v,b,t]of [[.067,.966,.022],[.95,1.034,.035],[.303,1.112,.015]]){
    const ring=new T.TorusGeometry(b*r,t,5,24,Math.PI).rotateX(Math.PI/2)
    f.solid(x,y+v,.06,ring,iron)
  }
  for(let j=0;j<=18;j++){
    const a=Math.PI*j/18
    annaWire(f,[[.055,.965],[.298,1.115],[.541,1.09],[.867,1.019],[.956,1.031]]
      .map(([v,b])=>[x+r*b*Math.cos(a),y+v,.061+r*b*Math.sin(a)]),.015,iron,6)
  }
}
function band(f,a,b,y,h=.136,d=.171){f.box((a+b)/2,y,d*.38,b-a,h,d,'light')}

function collisFront(w,f,y,top){
  const x=2.52
  shop(f,cases.get(collis)[0],0x574535,'beauty',1)
  lettering(w,f,0,x,y+3.102,.119,3.58,.395)
  lettering(w,f,1,x,y+2.916,.12,3.58,.191)
  for(const s of S){
    f.box(x+s*1.919,y+1.881,.115,.264,3.931,.299,'light')
    f.box(x+s*2.029,y+1.872,.063,.143,3.81,.168,'stone')
  }
  f.box(x,y+3.803,.136,4.061,.339,.28,'stone')
  cross(f,.447,y+3.035,1.035)
  const blind=aps([702,167,738,182,738,263,703,248])
  for(const h of [5.09,13.47]){
    sash(f,x,y+h,1.34,2.439,0x725749,'l')
    surface(f,blind,x,y+h+.038,.227,1.323,2.337)
    ledge(f,x,y+h+2.719,1.946)
  }
  const round=new T.CircleGeometry(1,30).scale(.84,.576,1)
  f.solid(x,y+10.304,.072,round,glassBlue)
  f.solid(x,y+10.304,.103,new T.TorusGeometry(.815,.097,6,32).scale(1,.71,1),'light')
  for(const s of S)f.bar(x+s*.247,y+10.304,.125,.051,.971,.072,brown)
  band(f,0,f.L,y+12.058,.172,.212)
  crown(f,0,f.L,top,.358)
}
function archTop(f,x,y,b,h,r){
  // Fill only the spandrels. The sky must not be visible through the
  // stone above a semicircular opening cut from a rectangular shop mass.
  const path=new T.Shape()
  path.moveTo(-b/2,h);path.lineTo(b/2,h);path.lineTo(b/2,h-r)
  for(let i=0;i<=20;i++)path.lineTo(.5*b*Math.cos(Math.PI*i/20),h-r+r*Math.sin(Math.PI*i/20))
  path.closePath()
  f.solid(x,y,-.149,new T.ExtrudeGeometry(path,{depth:.198,bevelEnabled:false}),'stone')
  arc(f,x,y+h-r,.142,b,r,.109,.152,'light')
}
function apsFront(w,f,y,top){
  const [display,door,atm]=cases.get(bank)
  const x=door[0],a=display[0]
  room(f,door,0xcca978,0x3b3022)
  archTop(f,x,y,door[1],door[3],.705)
  f.box(x,y+.111,-1.634,1.396,.205,2.345,'paving')
  for(const s of S)f.bar(x+s*.643,y+1.034,-1.33,.032,.051,2.435,brass)
  f.bar(x,y+3.997,.052,1.88,1.007,.114,cream)
  lettering(w,f,2,x,y+3.774,.114,1.238,.237)
  const brand=aps([287,267,457,299,458,372,286,360])
  const shield=aps([351,182,417,198,416,280,350,267])
  const sign=evening([512,542,531,536,530,566,513,567])
  room(f,display,green);room(f,atm,0x3c3733)
  f.bar(a,y+1.637,-.505,2.161,3.237,.124,green)
  surface(f,brand,a,y+3.076,.147,2.361,1.096)
  surface(f,shield,a,y+4.094,.187,.846,.941,(u,v)=>.083*Math.sin(Math.PI*u)*Math.sin(Math.PI*v))
  f.bar(a,y+3.505,.057,2.458,1.356,.117,green)
  for(const s of S)frame(f,a+s*.521,y+1.505,-.191,1.031,2.935,green,.09)
  const night=aps([580,429,613,427,611,465,581,469])
  surface(f,night,a+.512,y+1.436,-.391,.891,.884)
  surface(f,aps([308,379,365,391,365,502,305,507]),a-.505,y+.905,-.39,.898,1.709)
  glass(w,f,a-.514,y+.84,-.167,.934,1.799)
  f.bar(atm[0],y+1.007,-.219,.842,1.909,.052,0x3b3e3d)
  // The night view only resolves the small illuminated ATM badge.
  surface(f,sign,atm[0],y+1.542,-.187,.471,.273)
  frame(f,atm[0],y+1.193,-.143,.714,.533,0x755e42)
  f.bar(atm[0],y+1.173,-.113,.586,.345,.023,0x829bac)
  f.bar(atm[0],y+.784,-.041,.686,.071,.215,slate)
  f.box(atm[0],y+2.755,.029,1.266,.654,.081,'light')
  ledge(f,atm[0],y+2.398,1.613)
  const panel=aps([492,208,581,227,581,262,492,242])
  for(let j=0;j<3;j++){
    const v=y+4.794+j*4.151
    if(j<2){
      gallery(f,x,v,2.368,green,3,2.958,.821)
      surface(f,panel,x,v+.101,.904,2.206,.558)
      ledge(f,x,v-.171,2.808,1.021)
    }else sash(f,x,v,1.388,2.287,green,'l')
    for(const u of [1.241,5.432])sash(f,u,v+.411,.837,1.754,green,u<2?'o':'l')
  }
  crown(f,0,f.L,top,.316)
}
function chemistFront(w,f,y,top){
  const [left,middle,right]=cases.get(chemist)
  for(const [i,cut]of [left,middle,right].entries()){
    const x=cut[0]
    shop(f,cut,i===2?0xae9777:0x385545,'beauty',i===1?1:-1)
    if(i!==2)lettering(w,f,3,x,y+3.083,.145,cut[1]-.08,.337)
    sash(f,x,y+4.419,1.986,2.845,green)
    if(i===1){
      for(const s of S){
        pier(f,x+s*1.846,y+.324,8.479,.401,.243)
        f.box(x+s*1.83,y+6.541,.136,.461,4.795,.206,'stone')
      }
      arc(f,x,y+7.404,.155,3.18,1.52,.294,.309,'light')
      arc(f,x,y+7.404,.328,3.411,1.651,.096,.163,'stone')
      ledge(f,x,y+4.286,3.872,.785)
      for(let j=-6;j<=6;j++){
        f.column(x+j*.269,y+4.757,.723,.102,.071,.794,'light')
        f.ball(x+j*.269,y+4.703,.723,.125,.161,.125,'stone')
      }
      f.box(x,y+5.198,.743,3.877,.134,.274,'light')
      sash(f,x,y+9.211,1.469,2.451,green)
      roundBalcony(f,x,y+9.177,.973)
    }else metal(f,x,y+4.33,2.528,iron,.601)
    if(i!==1){
      for(const v of [8.293,12.367]){
        sash(f,x,y+v,1.171,2.337,green)
        roundBalcony(f,x,y+v-.068,.889)
      }
    }else{
      sash(f,x,y+13.148,1.339,2.306,green)
      ledge(f,x,y+15.743,2.113)
    }
  }
  for(const u of [.245,4.685,9.927,14.702])pier(f,u,y+.194,15.821,.391,.145)
  cross(f,4.181,y+3.854,1.297)
  lettering(w,f,16,4.681,y+1.992,.233,.241,.181)
  for(const h of [3.961,15.882,16.313])band(f,0,f.L,y+h,.164,.243)
  crown(f,0,f.L,top,.505)
}
function chemistReturn(f,top){
  const y=f.grade(f.L)
  // Direction is towards Republic. The small double plaque and limestone
  // console lie just behind the corner on Melita, not on the main façade.
  for(const [i,toCorner] of [2.438,6.111,9.903,13.607].entries()){
    const x=f.L-toCorner,g=f.grade(x)
    sash(f,x,g+.276,1.792,2.774,green,i===0?'':'l')
    const v=y+4.405
    sash(f,x,v,1.352,2.39,green)
    metal(f,x,v-.081,2.194,iron,.61)
    if(i===0)surface(f,melita([335,316,361,296,361,372,336,388]),x,v+.079,.241,1.212,2.256)
    for(const h of [8.373,12.43]){
      sash(f,x,y+h,1.176,2.286,green)
      roundBalcony(f,x,y+h-.106,.857)
    }
  }
  surface(f,melita([445,281,487,274,486,299,445,304]),f.L-.754,y+3.934,.102,.933,.515)
  crown(f,0,f.L,top,.427)
}

function cartsPalace(w,f,y){
  // 280. Paired circular vents, a deeply shadowed principal door and one
  // corbelled stone balcony. Three narrow lit windows rise above each bay.
  const bays=cases.get(club)
  for(let i=0;i<4;i++){
    const cut=bays[i],x=cut[0]
    if(i===2){
      room(f,cut,0xb49e79)
      archTop(f,x,y,cut[1],cut[3],.993)
      for(const side of S){
        pier(f,x+1.284*side,y,3.147,.414,.34)
        f.bar(x+side*.501,y+1.973,-2.238,.974,3.887,.171,green)
        for(const h of [.593,1.661,2.841])
          frame(f,x+side*.501,y+h,-2.128,.807,.935,0x47624a,.059)
        f.ball(x+.121*side,y+1.141,-2.074,.071,.083,.057,brass)
      }
      lettering(w,f,4,x-1.492,y+2.028,.281,.32,.196)
      lettering(w,f,5,x+1.487,y+1.802,.285,.484,.313)
      for(const s of S)consoleStone(f,x+s*.966,y+5.097,1.157)
      ledge(f,x,y+5.238,3.041,1.25)
      f.box(x,y+5.724,1.076,2.88,.862,.261,'light')
      for(const s of S){
        f.box(x+s*1.313,y+5.741,.556,.246,.88,1.068,'light')
        for(let i=0;i<3;i++)f.column(x+s*(.424+i*.277),y+5.735,1.23,.081,.114,.662,'stone',8)
      }
      f.box(x,y+6.185,.655,3.082,.138,1.323,'light')
    }else{
      shop(f,cut,i===1?0x3d3837:0x51463c,i===3?'jewels':'beauty')
      if(i===1)lettering(w,f,14,x,y+3.221,.142,2.09,.438)
      if(i<2){
        f.solid(x,y+4.459,.051,new T.CircleGeometry(.42,22),0x473b2c)
        f.solid(x,y+4.459,.125,new T.TorusGeometry(.421,.107,6,24),'light')
        ledge(f,x,y+3.965,2.282,.274)
      }
    }
    for(const [k,h] of [5.381,8.971,12.496,15.99].entries()){
      const v=y+h
      sash(f,x,v,1.172,k===3?1.782:2.282,0x44574c,k===3?'l':'')
      if(i===2&&k>0)metal(f,x,v-.028,1.866,iron,.462)
      if(i===0&&k===1)surface(f,carts([342,107,353,119,353,173,342,164]),x,v+.051,.222,1.076,2.142)
    }
  }
  for(const yy of [.174,5.044,7.989,8.174,16.062])band(f,0,13.547,y+yy,.129,.227)
  for(const a of [0,3.439,6.881,10.394,13.546]){
    for(let i=0;i<14;i++){
      const x=Math.max(a,.271)
      f.box(x,y+.343+i*.542,.054,.539,.525,.147,i%3===1?'light':'stone')
    }
  }
  // The roof steps up at Carts Street, in front of the lower court.
  f.box(6.773,16.982,-3.549,13.546,1.031,7.09,'stone')
  crown(f,0,13.546,17.502,.427)
}
function frank(w,f,y){
  // Match the 2026 shop photo. Two lit shelves on the left, a fluted
  // central pier and a quarter-round case returning into the open door.
  const [display,door]=cases.get(club).slice(6,8)
  const red=0x401f18,edge=0x241614,x=24.375
  for(const cut of [display,door]){
    const [u,b,d,h]=cut
    room(f,cut,red,0x614435)
    if(cut===display)boutiqueCase(f,u,y,-d+.156,b-.132)
    else merchandise(f,u,y+.639,-d+.161,b-.142,1.859,'jewels')
    for(let i=0;i<4;i++)f.bar(u,y+2.504,-.191-i*.267,.273,.035,.096,0xffeed2)
  }
  const a=display[0]
  f.bar(a,y+.33,-.381,display[1],.598,.769,edge)
  glass(w,f,a,y+.584,.036,display[1],2.036)
  const centre=25.082,d=-.476
  f.column(centre,y+.313,d,.428,.433,.593,edge,24)
  for(const z of [.619,1.218,2.536])f.column(centre,y+z,d,.427,.427,.051,cream,24)
  for(const [i,v]of [.648,1.25].entries()){
    f.bar(centre+.06,y+v+.244,d-.042,.358,.49,.044,0xeccda9)
    necklace(f,centre+.078,y+v,d+.118,i)
    for(const side of S)f.bar(centre+.073+side*.162,y+v+.073,d+.158,.049,.138,.071,0xf2e2c9)
  }
  const pane=new T.CylinderGeometry(.425,.425,1.97,16,1,true,-.62,2.37)
  f.solid(centre,y+1.598,d,pane,w.mats.shopGlass)
  f.bar(centre+.414,y+1.589,d-.024,.043,1.965,.044,brass)
  for(let i=0;i<12;i++)f.bar(door[0],y+.047,-.158-i*.276,2.126,.011,.147,i%2?0x796558:0x3d332a)
  f.bar(x,y+3.211,.092,6.193,1.056,.169,red)
  for(const [u,b,h,v]of [[21.598,.747,2.709,0],[24.323,1.14,2.709,0],[27.187,.438,2.709,0],[x,6.174,.623,3.098]]){
    f.bar(u,y+v+h/2,.101,b,h,.162,red)
    const n=Math.floor(b/.13)
    for(let k=0;k<n;k++)f.bar(u+b*((k+.5)/n-.5),y+v+h/2,.199,.033,h,.049,0x714131)
  }
  for(const v of [2.743,3.029,3.742])f.bar(x,y+v,.183,6.265,.064,.181,edge)
  lettering(w,f,9,25.968,y+3.034,.239,1.626,.307)
  f.bar(x,y+4.456,1.043,5.418,.756,.082,0x141211)
  lettering(w,f,10,x,y+4.173,1.089,2.382,.472)
  for(const s of S)lettering(w,f,11,x+s*2.038,y+4.248,1.089,.717,.365)
}
export function telephoneBox(w,x,z){
  // Disused telephone booth 8752395945. All four sides are visible when
  // walking between the entrance to the club and the box.
  const y=w.ground(x,z),red=0xa5231b
  w.block(x,z,.994,.994)
  w.box(x,y+.067,z,1.035,.138,1.035,0x393531)
  w.box(x,y+1.162,z,.906,2.143,.906,slate)
  for(const [h,b,t] of [[.21,1.012,.173],[2.146,1.012,.089],[2.294,1.008,.23],[2.443,1.096,.072]])
    w.box(x,y+h,z,b,t,b,red)
  w.ball(x,y+2.426,z,.691,.19,.692,red,18)
  for(let j=0;j<4;j++){
    const yaw=j*Math.PI/2,dx=Math.cos(yaw),dz=-Math.sin(yaw)
    const at=(u,d)=>[x+dx*u-dz*d,z+dz*u+dx*d]
    const f={solid(u,h,d,g,m){const [a,b]=at(u,d);w.mesh(g,m,a,h,b,yaw)},
      box(u,h,d,b,H,D,m){const [a,v]=at(u,d);w.box(a,h,v,b,H,D,m,yaw)}}
    surface(f,['sq-box',438,660,[126,182,256,185,255,221,125,219]],0,y+2.213,.513,.832,.169)
    surface(f,['sq-box',438,660,[128,238,246,239,247,623,131,625]],0,y+.281,.456,.837,1.851)
    glass(w,f,0,y+.282,.469,.837,1.836)
    for(const s of S)f.box(s*.446,y+1.2,.451,.094,2.216,.099,red)
    for(const s of S)f.box(s*.207,y+1.205,.484,.026,1.826,.024,red)
    for(let i=0;i<=8;i++)f.box(0,y+.286+i*.23,.488,.848,.029,.034,red)
    if(j===0)f.box(.349,y+1.154,.519,.041,.274,.052,brass)
  }
}
function clubFront(w,f,y,top){
  telephoneBox(w,323.41,-1.45)
  const bays=cases.get(club),edge=16.967,clubX=bays[5][0]
  shop(f,bays[4],slate,'jewels')
  lettering(w,f,6,bays[4][0],y+3.248,.156,2.86,.41)
  for(const v of [5.106,8.912,12.723])sash(f,15.308,y+v,1.411,2.564,green,'l')
  ledge(f,15.264,y+15.978,3.583,.327)
  const h=room(f,bays[5],brown,0x362c24)
  for(const s of S) {
    pier(f,clubX+s*1.359,h,3.954,.361,.269)
    f.bar(clubX+s*.549,h+1.552,-2.846,1.06,2.962,.081,green)
    frame(f,clubX+s*.549,h+1.708,-2.785,.946,2.362,brass,.067)
    for(const v of [.743,1.356,2.054])f.bar(clubX+s*.549,h+v,-2.706,.921,.055,.055,brass)
    f.bar(clubX+s*1.07,h+1.555,-.188,.145,3.067,.401,0x231e19)
  }
  f.bar(clubX,y+3.209,.089,2.417,.669,.155,0x1b302a)
  lettering(w,f,7,clubX,y+3.176,.176,2.236,.338)
  lettering(w,f,8,clubX,y+2.938,.176,1.726,.211)
  lettering(w,f,17,clubX-1.344,y+2.102,.312,.258,.174)
  f.box(clubX,y+.08,-.261,2.341,.139,.732,'stone')
  f.box(clubX,y+.173,-1.717,2.329,.249,2.413,'light')
  for(const v of [4.40,10.164]){
    gallery(f,clubX,y+v,3.159,0x17382f,5,3.062,.922)
    surface(f,royal([735,112,783,96,782,161,735,181]),clubX,y+v+.837,.989,2.953,1.706)
    for(let j=-2;j<=2;j++)f.bar(clubX+.596*j,y+v+1.775,1.006,.055,1.987,.063,0x17382f)
  }
  sash(f,clubX,y+13.641,1.549,2.39,green)
  for(const u of [22.874,25.934,29.007,31.913]){
    sash(f,u,y+4.198,1.187,2.248,glassBlue)
    sash(f,u,y+9.431,1.449,2.953,green,u>30?'l':u<26?'d':'')
    ledge(f,u,y+12.798,2.084,.356)
    sash(f,u,y+14.26,1.21,1.788,green,'l')
  }
  // Continuous open rails turn the corner below the big carved consoles.
  for(const [v,d]of [[3.993,.959],[9.357,1.167]]){
    metal(f,(20.953+f.L+d)/2,y+v,f.L+d-20.953,iron,d)
    for(let k=0;k<8;k++){
      const x=21.569+k*1.629
      if(v>6)consoleStone(f,x,y+v-.144,1.126)
      else f.box(x,y+v-.216,.392,.172,.203,.866,'stone')
    }
  }
  frank(w,f,y)
  for(const cut of bays.slice(8)){
    const x=cut[0]
    shop(f,cut,brown,'beauty',-1,false)
    f.bar(x,y+2.989,.628,cut[1]+.124,.052,1.237,green,0,.275)
    for(let k=0;k<12;k++)f.bar(x+cut[1]*((k+.5)/12-.5),y+2.731,1.212,cut[1]/12-.008,.206,.055,green)
  }
  f.bar(30.363,y+3.404,.156,5.5,.708,.13,0x231a16)
  lettering(w,f,12,30.363,y+3.237,.244,4.64,.36)
  f.bar(30.387,y+4.469,1.031,5.432,.774,.079,brown)
  lettering(w,f,12,30.387,y+4.179,1.08,5.269,.567)
  cross(f,33.179,y+3.227,1.012)
  band(f,edge,f.L,y+13.36,.146,.299)
  crown(f,13.546,f.L,top,.539)
}
function johnReturn(f,top){
  const y=f.grade(0)
  for(const [i,cut]of johnCuts.entries())shop(f,cut,i?0x353535:0x453730,i===2?'beauty':'jewels')
  // The blank corner pier carries a tall framed display before the first
  // recessed opening seen in the 2017 view towards Strait Street.
  f.box(1.542,y+1.87,.04,1.897,3.307,.083,0x302e2d)
  surface(f,john([19,315,63,321,61,433,19,436]),1.542,y+.468,.097,1.629,2.785)
  glass(f.w,f,1.542,y+.41,.125,1.684,2.928)
  for(const yy of [3.993,9.357])metal(f,6.111,y+yy,12.216,iron,yy<6?.959:1.167)
  for(let j=0;j<8;j++)consoleStone(f,.865+1.513*j,y+9.205,1.126)
  for(const x of [1.847,5.709,9.651]){
    for(const h of [4.19,9.416,14.26])sash(f,x,y+h,1.322,h===14.26?1.776:2.401,green,h===14.26?'l':'')
  }
  crown(f,0,12.258,top,.54)
}
export function kingsOwn(w,face,id,e,top){
  const returns=id===chemist&&e===4
  if(!returns&&!kingsCuts(id,e))return false
  const f=annaFrame(w,face),y=f.grade(f.L/2)
  if(id===collis)collisFront(w,f,y,top)
  if(id===bank)apsFront(w,f,y,top)
  if(id===chemist&&e===5)chemistFront(w,f,y,top)
  if(id===chemist&&e===4)chemistReturn(f,top)
  if(id===club&&e===1){
    cartsPalace(w,f,y)
    clubFront(w,f,y,top)
  }
  if(id===club&&e===2)johnReturn(f,top)
  f.finish()
  return true
}
