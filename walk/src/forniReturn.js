import * as T from 'three'
import {annaFrame,annaDoor,annaPipe,annaGrate,annaWire,annaUnit,annaRail} from './annaStreet.js'
import {gallery,sash,metal,ledge} from './ursulaCentral.js'
import {arc,pediment,crown} from './merchantsStone.js'
import {surface,glass} from './storefront.js'
import {bead,knockers,head,fan,rim} from './oldBakery.js'
import {consoleStone} from './christopher.js'

// The north edge goes downhill from Archbishop. The south edge starts
// at St Christopher and ends at the two houses already in dumpling.js.
const north=1447162842,south=261427491
const iron=0x252529,cream=0xd8cfb4,green=0x2d5241,teal=0x1d5042,wood=0x613e2d
const steel=0x616672,ox=0x652930,burgundy=0x822537,white=0xe3e0d3,dull=0x9a967e
const buff=0xc8ad7a,brass=0xaf8e58,umberTone=0x5c392a,grey=0x717577,ink=0x1e2023
const stone='stone',light='light',pi=Math.PI,S=[-1,1]
const cuts=a=>a.map(([centre,width,depth,height,colour,arch])=>({centre,width,depth,height,colour,arch}))
const N=cuts([
  [2.824,2.074,.672,3.031,teal,.771],[5.76,1.159,.447,2.74,wood],[7.825,1.21,.674,2.85,0x492919],
  [9.716,1.015,.458,2.688,wood,.434],[11.491,1.241,.569,3.047,green],[13.471,1.029,.465,2.933,green,.47],
  [15.531,1.38,.492,2.818,teal],[18.276,1.491,.72,3.622,0x146049,.552],[20.932,1.307,.553,3.167,iron,.567],
  [23.42,1.279,.602,3.021,wood],[26.065,1.127,.513,2.754,teal],[28.834,1.825,.44,2.81,grey],
  [31.277,1.17,.436,2.926,burgundy],[34.274,1.464,.589,3.647,steel,.564],
  [36.688,1.123,.532,3.702,steel,.229],[39.108,1.447,.72,3.83,steel,.605],[42.01,1.38,.637,3.139,0x34535d]
])
const P=cuts([
  [2.946,1.758,1.862,3.137],[8.487,2.306,.703,4.969],[12.036,1.077,.454,3.622],
  [16.586,1.25,.506,3.066,green,.494],[21.407,1.538,.574,3.092,wood,.708],
  [26.49,2.045,.497,2.964,grey],[31.316,1.16,.427,2.668,teal],[35.176,1.226,.517,2.88,iron],
  [38.36,1.83,.712,3.739,0x694533,.738],[42.159,1.187,.473,2.713,green],
  [44.945,1.034,.472,2.525,0x3f5548],[47.983,1.393,.577,3.023,wood,.469]
])
export function forniReturnCuts(id,e){
  if(id===north&&e===0)return N
  if(id===south&&e===2)return P
}
const northTops=[6.65,6.65,6.65,6.65,5.82,5.82,-.53,-.53,-.53,-2.82,1.67]
export function forniReturnRoofs(id,e,bays){
  if(id===north&&e===0)northTops.forEach((h,i)=>{bays[i].roof=h})
}
const corner=q=>['bn-oriel',471,630,q],old=q=>['bn-panels',500,669,q]
const letters=q=>['frt-letterarju',642,860,q],hotel=q=>['frt-coleridge',642,860,q]
const sea=q=>['frt-ninetytwo',642,860,q]
const corners=[
  corner([324,373,412,395,419,424,327,405]),
  corner([310,239,390,268,395,294,314,266])
]
const enamel=[old([182,551,287,562,289,590,184,589]),old([353,566,415,569,419,593,355,593]),
  old([187,340,279,378,281,403,190,373])]
const cases=[
  old([181,450,284,474,289,544,184,530]),old([350,505,413,520,417,561,354,555]),
  old([184,276,276,332,279,371,186,322]),old([187,116,268,180,271,216,190,158])
]

function drain(f,u,top,c){
  const y=f.grade(u)+.156
  annaPipe(f,u,y,top-y-.279,c)
}
function sill(f,x,y,b,c=light){
  f.box(x,y-.064,.161,b,.137,.346,c)
  f.box(x,y-.192,.107,b-.139,.107,.243,stone)
}
function scrolls(f,x,y,d,b,c,n=8){
  for(let i=0;i<n;i++){
    const u=x+(i+.5-n/2)*b/n
    f.solid(u,y,d,new T.TorusGeometry(b/n*.372,.012,4,10).scale(.83,1.54,1),c)
  }
}
// Slightly bowed ironwork between the projecting cases. Each strip is
// tangent to the curve, including the narrow returns against the wall.
function bow(f,x,y,c){
  const g=new T.CylinderGeometry(.937,.868,.174,12,1,false,-1.54,3.08)
  g.scale(.873,1,.789)
  f.solid(x,y-.096,.045,g,light)
  consoleStone(f,x,y-.165,.679)
  for(const h of [.093,.836,.934]){
    const rail=new T.TorusGeometry(.78,.024,5,21,pi)
    f.solid(x,y+h,.038,rail.rotateX(pi/2).scale(1,1,.903),c)
  }
  for(let i=-8;i<=8;i++){
    const a=i*pi/16,x1=x+Math.sin(a)*.78,d=.038+.704*Math.cos(a)
    f.bar(x1,y+.472,d,.024,.942,.024,c)
    if(i%2)f.solid(x1,y+.459,d,new T.TorusGeometry(.097,.014,4,11).scale(1,2.583,1).rotateY(a),c)
  }
}
function casework(f,x,y,b,h,d,c,n,lights,lower,flap=false){
  const foot=h*.296,w=b/n,top=h-.461
  f.box(x,y-.091,d/2,b+.142,.182,d+.089,light)
  const count=b>4.13?4:b>2.936?3:2
  for(let j=0;j<count;j++)consoleStone(f,x+(j/(count-1)-.5)*(b-.426),y-.186,d*.957)
  f.bar(x,y+h/2,d/2-.024,b-.076,h,d-.023,0x292a26)
  f.bar(x,y+foot/2,d/2,b,foot,d,c)
  for(const s of S){
    const u=x+s*b/2
    f.bar(u,y+(foot+h)/2,d/2,.067,h-foot,d-.055,0x404a4c)
    for(const t of [.057,d-.052])f.bar(u,y+h/2,t,.105,h,.094,c)
    for(const t of [foot,top])f.bar(u,y+t,d/2,.115,.064,d,c)
    f.bar(u,y+foot/2,d/2,.092,foot-.206,d-.167,c)
  }
  if(lights)surface(f,lights,x,y+foot,d+.011,b-.057,h-foot-.037)
  if(lower)surface(f,lower,x,y+.045,d+.012,b-.028,foot-.068)
  for(let j=0;j<n;j++){
    const u=x+(j+.5-n/2)*w
    if(!lower)bead(f,u,y+foot*.486,d+.027,w-.071,foot-.161,.047,.05,c)
    if(flap&&j===n-2){
      const b1=w*.919,span=top-foot-.047
      f.bar(u,y+foot+span/2,d+.039,w-.036,span,.028,ink)
      const pitch=-.282,pivot=d+.076+Math.sin(-pitch)*span/2
      f.bar(u,y+top-span*.479,pivot,b1,span,.043,0x666964,0,pitch)
      for(const s of S){
        f.bar(u+s*(b1/2-.025),y+top-span*.479,pivot+.034,.058,span,.043,c,0,pitch)
        f.bar(u,y+top-span*.479+s*Math.cos(pitch)*span*.481,pivot+.041+s*Math.sin(pitch)*span*.482,b1,.046,.065,c,0,pitch)
      }
    }
  }
  glass(f.w,f,x,y+foot+.031,d+.019,b-.072,h-foot-.135)
  for(let i=0;i<=n;i++)f.bar(x+(i-n/2)*w,y+(h+foot)/2,d+.045,i%n?.049:.101,h-foot,.086,c)
  for(const [v,t,p] of [[.027,.103,.136],[foot-.017,.094,.136],[foot+.051,.042,.097],[top,.058,.091],[h,.141,.199],[h+.115,.074,.266]])
    f.bar(x,y+v,d/2,b+p,t,d+p,c)
  for(let i=0,k=Math.ceil(b/.146);i<=k;i++)f.bar(x+(i/k-.5)*b,y+h+.181,d/2,.05,.037,d+.24,c)
}
function backing(f,u,y,b,h,colour,open=false){
  f.box(u,y+h/2,.057,b+.298,h+.196,.082,stone)
  f.bar(u,y+h/2,.108,b,h,.044,ink)
  surface(f,hotel([158,515,231,515,225,621,155,624]),u,y,.134,b,h)
  bead(f,u,y+h/2,.159,b,h,.06,.05,colour)
  f.bar(u,y+h/2,.187,.059,h,.055,colour)
  if(open)for(const s of S){
    const a=u+s*(b*.735+.048)
    f.bar(a,y+h/2,.134,.441*b,h,.073,colour)
    for(let j=0;j<22;j++)f.bar(a,y+.078+(h-.154)*j/21,.172,.396*b,.035,.05,0x423f39,0,.456)
  }
  sill(f,u,y,b+.351)
}
function archbishopEnd(f){
  const g=f.grade(2.824)
  for(let i=0;i<9;i++){
    const o=N[i]
    annaDoor(f,o,o.colour,o.arch)
  }
  for(const [i,c] of [0x668081,0x85908b].entries()){
    const y=g+3.684+3.458*i
    casework(f,2.824,y,3.506,2.503,.852,c,5,corners[i],i?
      corner([312,285,396,310,399,334,313,306]):corner([329,425,420,439,424,464,330,452]))
  }
  backing(f,2.824,g+11.359,1.875,1.598,white)
  arc(f,2.824,g+12.774,.141,1.893,.286,.127,.186,stone)
  ledge(f,2.408,g+10.622,4.816,.237)
  surface(f,corner([262,501,275,502,276,518,262,517]),.661,g+2.726,.078,.441,.274)
  for(const [shift,c]of [[-.314,0xe1d8b3],[.318,0xb1a398]])f.bar(2.824+shift,g+1.747,-.514,.174,.26,.024,c)
  // VAL 518–519, ornate paired stacks with circular iron balconies
  // between them. The central red apron has one elongated relief panel.
  for(let j=0;j<4;j++){
    const y=-8.985+j*3.481
    for(const [u,c,b,n]of [[8.615,[ox,cream,green,white][j],3.428,5],[14.176,[green,white,cream,white][j],3.187,4]]){
      const q=j===0?(u<10?0:1):j===2?3:2
      casework(f,u,y,b,2.509,.877,c,n,cases[q],enamel[j===0?q:j===2?1:2],j===1&&u>10)
      for(const s of [-1,1]){
        f.bar(u+s*b*.408,y+.37,.914,.256,.418,.035,c)
        f.ball(u+s*b*.398,y+.37,.958,.07,.079,.041,c,6)
      }
      f.solid(u,y+.386,.936,new T.TorusGeometry(.136,.037,5,15).scale(1,1.059,1),c)
      f.ball(u,y+.385,.942,.109,.119,.089,c,6)
    }
    for(const u of [5.631,11.372]){
      const c=j===0&&u<6?ox:j===2?green:white
      backing(f,u,y,1.117,2.317,c,!j&&u<6)
      if(j)bow(f,u,y,j===3?iron:0xbfad8a)
      else metal(f,u,y,1.621,u<6?iron:white,.337)
      ledge(f,u,y+2.559,1.72,.305)
    }
  }
  ledge(f,10.408,-9.158,11.874,.305)
  for(let i=0;i<10;i++)for(const u of [10.529,12.454])f.box(u,-12.873+i*.337,.084,.366,.319,.127,light)
  const a=18.192,b=20.877,y=-9.168
  for(const h of [y,y+3.573]){
    backing(f,a,h+.119,1.29,1.993,white)
    casework(f,b,h,2.838,2.061,.726,white,4,cases[2],null,h===y+3.573)
    ledge(f,a,h+.126,1.59,.308)
    pediment(f,a,h+2.483,1.518,.268,false,.187)
  }
  for(const u of [a,b]){
    sash(f,u,-1.841,1.278,1.867,white)
    sash(f,u,1.636,1.271,1.592,white,'l')
    pediment(f,u,.413,1.699,.279,false)
  }
  for(const [u,t]of [[4.558,6.65],[16.383,5.82],[22.472,5.82]])drain(f,u,t,0x604737)
  for(const d of [.01,.077])annaWire(f,[[.018,g+3.142,.139],[2.281,g+3.114,.159],[4.521,-9.412,.184],
    [9.885,-9.726,.126],[16.758,-9.469,.134],[22.635,-9.489,.132+d]],.014,iron,23)
}
export function forniReturn(w,f,id,e,bays,piece){
  if(!forniReturnCuts(id,e))return false
  const facade=annaFrame(w,f)
  if(id===north){
    archbishopEnd(facade)
    literary(facade)
    coleridge(facade)
    for(const [a,b] of [[0,4],[4,6],[6,9],[9,10],[10,11]])
      crown(facade,a*f.L/17,b*f.L/17,northTops[a],.361)
  }else uphill(facade,bays)
  facade.finish()
  return true
}

// No. 86, original name and grille on the inner timber.
function literary(f){
  const x=N[10].centre,g=f.grade(x),z=-N[10].depth+.106
  annaDoor(f,N[9],wood)
  annaDoor(f,N[10],teal)
  const r=N[11],bottom=f.grade(r.centre)
  f.box(r.centre,bottom+.056,-r.depth/2,r.width,.122,r.depth+.027,'paving')
  f.bar(r.centre,bottom+r.height/2,-r.depth+.039,r.width,r.height,.068,grey)
  for(let i=0;i<25;i++)f.bar(r.centre,bottom+.123+i*.108,-r.depth+.092,r.width,.021,.049,0x494c4c)
  annaDoor(f,N[12],burgundy)
  surface(f,letters([295,725,375,725,374,756,295,756]),x,g+2.238,z+.089,.992,.441)
  f.box(x,g+3.061,.126,1.691,.514,.261,stone)
  surface(f,letters([278,682,390,681,391,709,278,711]),x,g+2.899,.265,1.461,.376)
  f.box(x+.779,g+2.155,.111,.213,.229,.087,stone)
  surface(f,letters([391,756,407,756,408,776,391,777]),x+.779,g+2.044,.158,.204,.22)
  const y=g+3.57
  backing(f,x,y,1.117,1.783,green)
  surface(f,letters([287,517,375,518,379,669,288,670]),x,y,.214,1.143,1.842)
  for(const v of [y+.032,y+.89,y+1.837])f.bar(x,v,.239,1.143,.039,.037,green)
  const eyeX=23.485
  f.solid(eyeX,y+1.145,.046,new T.CircleGeometry(1,24).scale(.731,.596,1),ink)
  for(const [a,r]of [[.716,.072],[.816,.044]])f.solid(eyeX,y+1.145,.122,new T.TorusGeometry(a,r,5,28).scale(1,.821,1),light)
  for(let j=-4;j<=4;j++)for(const s of S)f.bar(eyeX+j*.112,y+1.145-j*.078*s,.079,
    Math.sqrt(.59-j*j*.029)*1.807,.023,.037,0x948272,s*.85)
  sash(f,28.864,y,1.214,1.824,cream,'o')
  for(let j=0;j<8;j++)f.bar(28.864,y+.068+j*.095,.238,1.168,.079,.053,buff,0,.416)
  for(const u of [23.564,26.065,28.779,31.334]){
    const h=y+3.381
    backing(f,u,h,1.186,2.321,cream)
    surface(f,letters([88,225,151,227,148,361,57,362]),u,h,.214,1.168,2.312)
    for(const s of S)f.box(u+s*.755,h+1.167,.099,.206,2.65,.252,stone)
    ledge(f,u,h+2.943,2.042,.464)
  }
  casework(f,x,y+3.161,4.526,2.49,.922,0xb29972,6,
    letters([170,236,481,236,484,305,166,305]),letters([163,323,489,324,494,374,155,372]),true)
  casework(f,31.277,g+3.205,2.406,2.375,.787,burgundy,3,
    hotel([2,447,32,447,18,515,0,516]),null,true)
  f.box(31.277,g+3.104,.218,2.337,.271,.487,stone)
  drain(f,32.662,-.53,0x5b4d40)
  annaWire(f,[[22.337,y+1.994,.14],[26.266,y+1.973,.122],[29.093,y+2.046,.075],[32.611,y+2.077,.142]],.023,iron,14)
}
function topiary(f,x){
  const y=f.grade(x),d=.339
  f.box(x,y+.371,d,.47,.855,.447,0x383b41)
  f.box(x,y+.807,d,.485,.056,.467,0x46494e)
  f.column(x,y+1.198,d,.027,.031,1.161,0x715538)
  for(let j=0;j<8;j++){
    const a=j*2.416
    f.ball(x+.134*Math.sin(a),y+1.792+.145*Math.cos(1.472*a),d+.144*Math.cos(a),
      .176,.179,.158,[0x394c2d,0x53613d,0x3e552d][j%3],6)
    for(let n=0;n<4;n++){
      const t=a+n*1.872,k=.236*Math.sin(t)
      f.ball(x+Math.cos(a)*k,y+1.79+Math.cos(t)*.276,d+Math.sin(a)*k,
        .091,.093,.089,[0x395931,0x596b3b,0x66724c,0x637344][n],4)
    }
    f.ball(x+.14*Math.sin(a),y+.848,d+.144*Math.cos(a),.071,.083,.079,0x777f52,5)
  }
  f.w.block(...f.at(x,d),.483,.473,f.yaw)
}
function coleridge(f){
  // Grey raised-panel leaves on either side of the narrow glazed opening.
  const Y=f.grade(36.688),lintel=Y+3.721
  for(let i=13;i<=15;i++){
    const {centre:x,width:b,depth:d,height:h,arch:r}=N[i]
    const g=f.grade(x),y=Y+.304,mid=g+h-r,z=-d+.063
    f.box(x,(g+y)/2-.086,-d/2+.063,b+.055,y-g+.176,d+.147,light)
    head(f,x,mid,b,r,d);fan(f,x,mid,z,b,r,iron)
    f.bar(x,(mid+y)/2,z,b,mid-y,.092,steel)
    f.bar(x,mid,z+.057,b,.096,.062,grey)
    if(i===14){
      f.box(x,mid-.446,.018,b+.11,.215,.082,stone)
      f.bar(x,mid-.59,z+.066,b,.085,.102,steel)
      surface(f,hotel([320,325,367,322,370,372,314,370]),x,y+.238,z+.051,b-.205,mid-y-.928)
      glass(f.w,f,x,y+.236,z+.071,b-.207,mid-y-.928)
    }else{
      const H=mid-y
      for(const s of S){
        const a=x+s*b*.25
        bead(f,a,y+H/2,z+.072,b/2-.057,H-.106,.071,.084,steel)
        bead(f,a,y+H/2,z+.101,b/2-.247,H-.428,.043,.038,0x797980)
      }
      if(i===13){
        knockers(f,x,y+1.625,z+.166,b,brass)
        for(let j=-3;j<=3;j++){
          const rise=r*Math.sqrt(1-j*j/16)
          for(const s of S)f.bar(x+j*b*.103,mid+rise*.423,z+.103,.427*rise,.033,.034,ink,s*.779)
        }
      }
      for(const s of S){
        f.box(x+s*(b/2+.202),(mid+y)*.5,.069,.379,H+.08,.158,light)
        f.box(x+s*(b/2+.054),(mid+y)*.5,.167,.083,H+.037,.169,stone)
      }
      arc(f,x,mid,.131,b,r,.189,.244,light)
      f.box(x,mid+r+.088,.139,.221,.328,.263,stone)
      ledge(f,x,lintel+.374,2.33,.377)
      backing(f,x,lintel+.943,1.103,1.56,0x605645)
    }
    if(i>13){
      f.bar(x,y-.092,.102,b,.183,.126,ink)
      for(let j=0;j<14;j++)f.bar(x+(j/13-.5)*b,y-.171,.176,.022,.317,.039,0x494945,0,-.581)
    }
  }
  for(const u of [32.937,37.678,40.462])topiary(f,u)
  for(const [h,b,n]of [[Y+7.385,2.856,3],[Y+10.905,3.951,4]]){
    backing(f,36.688,h,1.478,2.189,0x53545b,true)
    annaRail(f,36.688,h,b,iron,.809)
    for(const a of [.173,.773])scrolls(f,36.688,h+a,.824,b,iron,n*4)
    for(let j=0;j<n;j++)consoleStone(f,36.688+(j/(n-1)-.5)*(b-.61),h-.126,.714)
  }
  f.box(36.704,(-.506-2.82)*.5,-.544,7.438,2.315,1.131,light)
  ledge(f,36.667,-.535,7.696,.392)
  // 92 is the narrower last house. Both upper lights in the photograph
  // are open, as is one small hinged panel in the blue apron.
  const a=N[16],x=a.centre,y=f.grade(x)+4.174
  annaDoor(f,a,a.colour)
  casework(f,x,y,2.676,2.665,.917,0x565f72,3,
    sea([157,366,412,292,430,478,141,529]),sea([142,555,430,499,438,622,125,659]),true)
  f.bar(x+.866,y+.476,1.119,.571,.317,.034,0x677280,0,-.951)
  f.box(x,y-.051,.623,.998,.094,.752,0x454e58)
  for(let i=-5;i<=5;i++)rim(f,x+i*.156,y-.563,.82,.082,.012,iron,11)
  for(const s of S)annaWire(f,[[x+s*.836,y-.571,.827],[x+s*.886,y-.328,.835],[x+s*.807,y-.123,.838],[x+s*.56,y-.197,.837]],.019,iron,10)
  surface(f,sea([299,778,324,776,325,800,297,803]),x,y-1.022,.195,.207,.191)
  for(const a of [y+3.317,y+6.579,y+9.728]){
    backing(f,x,a,1.304,2.175,dull)
    annaRail(f,x,a,2.271,0x544f45,.731)
    scrolls(f,x,a+.734,.747,2.207,iron,9)
    for(const s of S)consoleStone(f,x+s*.925,a-.163,.676)
  }
  drain(f,40.57,-.55,0xa79680)
  annaWire(f,[[32.517,lintel+.439,.092],[35.45,lintel+.404,.192],[36.57,lintel+.247,.083],[38.011,lintel+.406,.145],[40.41,lintel+.477,.109],[41.11,y-.41,.126]],.019,iron,22)
}

// The disc and the plaque use original lettering. These addresses are
// documented. Dimensions of the commercial doors themselves are estimates.
function plaque(f,x,y,d,b,h,lines,type='house'){
  const c=document.createElement('canvas');c.width=640;c.height=Math.round(640*h/b)
  const k=c.getContext('2d'),mid=c.height*.5
  k.fillStyle=type==='luggage'?'#f0eee6':type==='house'?'#4d392e':'#bba168'
  k.fillRect(0,0,640,c.height)
  k.strokeStyle='#71624b';k.lineWidth=6;k.strokeRect(6,6,628,c.height-12)
  k.fillStyle=type==='luggage'?'#576361':type==='house'?'#f7f4e8':'#29251e'
  k.textAlign='center';k.textBaseline='middle'
  const size=Math.min(c.height*.66/lines.length,981/Math.max(...lines.map(t=>t.length)))
  k.font='bold '+size+'px '+(type==='luggage'?'sans-serif':'Georgia')
  for(const [i,t]of lines.entries())k.fillText(t,type==='luggage'?372:320,mid+size*1.181*(i+.5-lines.length/2),type==='luggage'?459:565)
  if(type==='luggage'){
    k.fillStyle='#d78234';k.fillRect(32,mid-41,94,91)
    k.strokeStyle='#d78234';k.lineWidth=15;k.beginPath();k.arc(79,mid-43,31,pi,2*pi);k.stroke()
    k.fillStyle='#f3ede4';k.fillRect(50,mid-20,58,43)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  const material=new T.MeshStandardMaterial({map});material.name=lines.join(' ')
  f.box(x,y,d-.025,b+.021,h+.019,.052,0x726553)
  f.solid(x,y,d+.004,new T.PlaneGeometry(b,h),material)
}
function lockers(f){
  const {centre:x,width:b,depth:d,height:h}=P[0],y=f.grade(x)
  f.box(x,y+.027,-d/2,b,.092,d+.082,'paving')
  f.box(x,y+h-.047,-d/2,b,.092,d+.046,cream)
  for(const s of S){
    f.box(x+s*(b/2-.043),y+h/2,-d/2,.081,h,d,0xd6d0bf)
    f.bar(x+s*(b/2-.077),y+h/2,-.086,.108,h,.097,0x4f585a)
  }
  f.bar(x,y+1.424,.027,.058,2.84,.078,iron)
  f.box(x,y+h/2,-d+.073,b,h,.114,0x353739)
  for(let j=-1;j<=1;j++)for(let i=0;i<5;i++){
    const u=x+j*.484,v=y+.38+i*.491
    f.bar(u,v,-d+.169,.453,.457,.113,(j+2*i)%3?0xadb5ab:0xb7773a)
    f.bar(u+.142,v,-d+.249,.071,.079,.044,0x313d40)
  }
  glass(f.w,f,x,y+.122,-.025,b-.133,2.527)
  f.bar(x+.176,y+1.301,.059,.039,.433,.067,0x746f65)
  plaque(f,x,y+2.918,.148,1.903,.421,['PR Luggage Storage'],'luggage')
  plaque(f,x+.994,y+1.816,.121,.217,.119,['128A'])
}
const aged=q=>['frt-portals',741,880,q]
function oldHouse(f){
  const {centre:x,width:b,height:h,depth:d}=P[1],g=f.grade(x),y=g+.214,z=-d+.083,t=g+h-.997
  f.box(x,g+.067,-d/2+.074,b+.095,.308,d+.164,light)
  f.box(x,g-.054,.221,b+.19,.283,.274,stone)
  head(f,x,t,b,.997,d)
  fan(f,x,t,z,b,.997,iron)
  surface(f,aged([165,277,342,276,347,363,166,362]),x,t,z+.009,b,.997,null,.997)
  for(let j=1;j<12;j++){
    const a=pi*j/12,v=.959*Math.sin(a),u=b*.479*Math.cos(a)
    f.bar(x+u/2,t+v/2,z+.027,Math.hypot(u,v),.021,.024,0xc5aa7a,Math.atan2(v,u))
  }
  arc(f,x,t,.066,b,.997,.247,.237,'dark')
  arc(f,x,t,.19,b+.124,1.066,.061,.156,light)
  f.bar(x,(y+t)/2,z,b,t-y,.094,0x334430)
  surface(f,aged([149,394,362,395,363,738,146,744]),x,y,z+.055,b,t-y-.106)
  f.bar(x,(y+t)/2,z+.063,.023,t-y,.041,0x364d37)
  f.box(x,t-.044,z+.068,b,.153,.155,0x715945)
  knockers(f,x,g+1.772,z+.113,b,brass)
  for(const s of S){
    const a=x+s*1.819
    f.box(a,g+2.613,.179,.911,5.298,.369,'dark')
    f.box(a,g+2.731,.354,.633,4.193,.212,stone)
    const uv=s<0?[51,320,104,319,100,684,42,686]:[404,315,454,315,457,681,401,684]
    surface(f,aged(uv),a,g+.673,.466,.639,4.063)
    for(const k of [-1,1])f.box(a+k*.352,g+2.705,.376,.074,4.224,.143,light)
    for(const [v,l,r,h]of [[.278,1.07,.56,.693],[.702,.97,.542,.182],[.889,.86,.489,.142],
      [4.691,.929,.554,.186],[5.706,1.203,.672,.201],[5.934,1.319,.752,.137]])
      f.box(a,g+v,r/2,l,h,r,stone)
    f.box(a,g+5.236,.328,.833,1.037,.682,light)
    surface(f,aged(s<0?[16,201,131,199,125,304,23,311]:[367,202,484,203,478,308,383,306]),a,g+4.697,.675,1.118,1.058)
    for(const k of S)f.solid(a+k*.348,g+5.401,.693,new T.TorusGeometry(.151,.037,6,15,pi*1.62).rotateZ(k*.651),0xc5b28c)
  }
  f.box(x,g+6.179,.309,4.693,.356,.621,stone)
  f.box(x,g+6.997,.307,4.882,1.226,.684,stone)
  surface(f,aged([5,1,500,1,490,120,7,120]),x,g+6.411,.657,4.834,1.17)
  ledge(f,x,g+7.758,5.053,.804)
  const o=P[2],u=o.centre,v=f.grade(u),w=o.width,zz=-o.depth+.074
  f.box(u,v+.028,-o.depth/2,w,.093,o.depth+.093,light)
  f.bar(u,v+1.795,zz,w,o.height,.099,0x29352b)
  // Stop before the bicycle and reproduce the missing lower panels in relief.
  surface(f,aged([563,507,650,504,649,644,566,644]),u,v+.632,zz+.058,w,1.586)
  surface(f,aged([566,644,649,644,649,604,566,604]),u,v+.077,zz+.058,w,.559)
  f.bar(u,v+1.149,zz+.07,.018,2.149,.033,0x35382d)
  for(const s of S){
    f.box(u+s*(w/2+.189),v+1.873,.109,.337,3.827,.219,'dark')
    f.box(u+s*(w/2+.088),v+1.873,.233,.079,3.877,.136,light)
    f.ball(u+s*.265,v+1.156,zz+.102,.047,.041,.047,white)
  }
  surface(f,aged([567,377,662,378,655,497,558,496]),u,v+2.234,.074,w+.112,1.342)
  for(let i=-2;i<=2;i++)f.bar(u+i*.219,v+3.077,.104,.023,.947,.045,0x856e52)
  for(const h of [2.675,2.889,3.103,3.316,3.538])f.bar(u,v+h,.112,1.155,.021,.04,0xa48c68)
  ledge(f,u,v+3.871,1.954,.357)
  backing(f,u,g+6.541,1.174,2.469,dull)
  for(const [u,h,b]of [[x,g+7.761,4.911],[x,g+11.02,3.899]]){
    backing(f,u,h+.037,1.587,2.231,green,true)
    metal(f,u,h,b,iron,.762)
  }
  sash(f,12.039,g+10.867,1.271,1.937,green,'l')
}
function uphill(f,top){
  lockers(f)
  oldHouse(f)
  // Only the south edge's shell and lintels are in city.js. The centre
  // survey rises two metres, then meets the earlier consulate model.
  for(const [a,b,y]of [[0,24.154,top],[24.154,33.618,4.317],[33.618,49.59,3.421]]){
    if(y>top)f.box((a+b)/2,(top+y)/2,-1.668,b-a+.007,y-top,3.342,stone)
    crown(f,a,b,y,.343)
  }
  for(const o of P.slice(3))annaDoor(f,o,o.colour,o.arch)
  for(const [x,y,n,c,mode]of [[2.946,-13.377,3,green,'grs'],[5.221,-11.513,3,dull,'sls'],
    [16.62,-12.296,3,grey,'rss'],[19.014,-12.29,3,white,'sls'],[21.409,-12.293,3,green,'ggs'],
    [25.986,-11.504,4,cream,'gsrs'],[29.298,-11.505,4,green,'slss'],[31.56,-11.505,4,umberTone,'rrss'],
    [35.18,-9.633,3,teal,'sls'],[38.36,-9.636,3,green,'rgs'],[41.72,-9.635,3,teal,'sls'],
    [44.966,-9.169,3,white,'gls'],[48.024,-9.167,3,0x65564a,'rrs']]){
    for(let j=0;j<n;j++){
      const v=y+3.398*j,m=mode[j]
      if(m==='g')gallery(f,x,v,x===38.36?3.61:2.355,c,x===38.36?5:4,2.384,.781)
      else{
        sash(f,x,v+(m==='r'?.017:.467),1.141,m==='r'?2.174:1.882,c,m==='l'?'l':m==='r'?'o':'')
        if(m==='r')metal(f,x,v,x===38.36?3.97:2.107,iron,.711)
      }
    }
  }
  for(const x of [5.457,14.69,18.918,23.607,29.107,33.21,40.541,46.55]){
    const y=f.grade(x)
    annaGrate(f,x,y+.763,1.082,1.523,x===14.69?1:0)
  }
  for(const x of [15.156,26.269,31.494,45.073])annaUnit(f,x,f.grade(x)+6.293)
  const u=38.36,g=f.grade(u)
  arc(f,u,g+3.001,.23,1.959,.796,.189,.26,light)
  for(const s of S){
    f.box(u+s*1.181,g+1.488,.166,.369,3.143,.347,stone)
    f.box(u+s*1.181,g+2.931,.223,.54,.259,.471,light)
    consoleStone(f,u+s*1.616,g+4.118,.65)
  }
  plaque(f,u-1.826,g+1.855,.184,.775,.422,['SOCIETÀ','DANTE ALIGHIERI','MALTA'],'brass')
  plaque(f,u+1.189,g+2.13,.397,.199,.141,['134'])
  for(const [a,b]of [[.086,5.486],[13.728,23.803],[23.803,33.729],[33.729,49.55]]){
    const y=f.grade(a)+3.45,m=(a+b)/2
    annaWire(f,[[a,y,.074],[m,Math.max(y+.243,f.grade(m)+3.983),.093],[b,f.grade(b)+3.481,.118]],.018,iron,9)
    drain(f,b-.121,b>24?3.366:top)
  }
}
