import * as T from 'three'
import {annaFrame,annaDoor,annaWire,annaPipe,annaGrate,annaRail} from './annaStreet.js'
import {surface,glass} from './storefront.js'
import {arc,crown} from './merchantsStone.js'

// Follow the polygon winding. The long side runs uphill from San Ġużepp.
// On the elbow across the lane, distances increase towards the old bakery.
const corner=261426847,elbow=1473549042,apartments=1473534908
const plans={
  [corner+'-3']:[[2.465,1.419,.757,3.176],[8.49,1.366,.762,3.042],
    [14.68,1.562,.804,3.255],[20.226,1.377,.758,3.006],
    [26.374,1.619,.828,3.147],[32.55,2.859,.914,3.026]],
  [elbow+'-4']:[[2.946,1.413,.728,2.881],[7.463,2.754,1.103,2.86]],
  [apartments+'-7']:[],[apartments+'-3']:[]
}
for(const k in plans)plans[k]=plans[k].map(([centre,width,depth,height])=>({centre,width,depth,height}))
export function nicholasReturnCuts(id,edge){return plans[id+'-'+edge]}
export function nicholasReturnRoofs(id,edge,bays){
  if(!nicholasReturnCuts(id,edge))return
  for(const [i,b] of bays.entries()){
    if(id===corner)b.roof=i===0?-10.292:i<3?-9.58:-8.57
    if(id===elbow)b.roof=-9.412
    if(id===apartments&&edge===7)b.roof=-15.661
  }
}

const pale='light',stone='stone',iron=0x2d3131,ivory=0xd9d3bf,ochre=0xd6a855
const pine=0x20473d,silver=0xb1b7b2,coal=0x222726,grey=0x6d726b,side=[-1,1]
const samples=[
  ['nr-junction',1920,1280,[1048,118,1082,101,1082,167,1048,180]],
  ['nr-junction',1920,1280,[1438,232,1500,213,1501,278,1438,292]],
  ['nr-junction',1920,1280,[1323,646,1386,635,1386,714,1323,722]],
  ['nr-junction',1920,1280,[1441,617,1496,603,1495,682,1440,691]],
  ['nc-laundry',1920,1280,[1777,95,1885,99,1883,331,1779,328]],
  ['nc-republic',1920,1276,[794,394,940,453,940,557,794,510]],
  ['nc-republic',1920,1276,[745,399,784,395,784,500,745,506]]
]
const plaque=['nr-tablet',960,640,[244,224,694,218,705,388,243,393]]

function windowLight(f,x,y,b,h,col,index,hood=false){
  const {bar,box}=f,top=y+h
  box(x,y+h*.5,.051,b+.09,h+.093,.071,0x474337)
  surface(f,samples[index],x,y,.092,b,h)
  for(const s of side){
    box(x+s*(b*.5+.092),y+h*.5,.078,.137,h+.174,.127,stone)
    bar(x+s*(b*.5-.026),y+h*.5,.115,.055,h+.015,.053,col)
    bar(x,y+h*(.5+.485*s),.113,b,.06,.061,col)
  }
  bar(x,y+h/2,.119,.045,h,.053,col)
  if(hood){
    for(const k of [1,2,3,4])bar(x,y+h*k/5,.119,b,.034,.046,col)
    box(x,top+.112,.156,b+.452,.183,.339,stone)
    for(const s of side){
      const u=x+s*(b/2+.069)
      box(u,top-.066,.152,.198,.185,.276,pale)
      box(u,top-.206,.103,.141,.121,.194,stone)
    }
    box(x,top+.239,.208,b+.528,.082,.42,pale)
    box(x,y-.148,.146,b+.249,.073,.234,stone)
  }else box(x,top+.085,.11,b+.329,.142,.192,stone)
  box(x,y-.055,.148,b+.347,.116,.302,pale)
}
function bracket(f,x,y,d){
  const profile=new T.Shape()
  profile.moveTo(0,0);profile.lineTo(d,0);profile.lineTo(d,-.117)
  profile.lineTo(d-.083,-.134);profile.lineTo(d-.141,-.234)
  profile.bezierCurveTo(d-.211,-.362,.32,-.307,.218,-.572)
  profile.lineTo(0,-.572);profile.closePath()
  const g=new T.ExtrudeGeometry(profile,{depth:.228,bevelEnabled:false,curveSegments:6})
  f.solid(x+.114,y,.029,g.rotateY(-Math.PI/2),stone)
  f.box(x,y-.574,.132,.262,.082,.214,pale)
}

// A single run of windows on the first floor contrasts with the two
// shorter stacked cases farther downhill. Each end light has its own UVs
// since these two side views dominate when walking the length of the lane.
function gallery(f,x,y,b,h,d,n,paint,long=false){
  const {bar,box}=f,sill=long?.653:.855,trans=h-.48,hue=long?0x112d27:0x90683e
  box(x,y+h/2,d/2-.013,b-.024,h-.042,d,paint)
  const groups=long?n/2:1
  for(let j=0;j<groups;j++){
    const w=b/groups,u=x+w*(j+.5)-b/2
    surface(f,samples[long?4:5],u,y+sill,d+.003,w-.017,h-sill-.064)
    glass(f.w,f,u,y+sill+.03,d+.012,w-.052,h-sill-.119)
  }
  for(const s of side){
    const u=x+s*b/2
    const end={solid(a,v,z,g,m){f.solid(u+s*z,v,d/2-a*s,g.rotateY(s*Math.PI/2),m)}}
    surface(end,samples[long?4:6],0,y+sill,.012,d-.102,h-sill-.061)
    bar(u+s*.019,y+sill*.493,d/2,.052,sill-.222,d-.249,hue)
    bar(u+s*.04,y+sill*.493,d/2,.061,sill-.293,d-.321,paint)
    for(const v of [.068,d-.024])bar(u,y+h/2,v,.087,h,.089,paint)
    for(const v of [.074,sill-.043,sill+.049,trans,h-.056])bar(u,y+v,d*.5,.098,.071,d+.105,paint)
  }
  for(let i=0;i<n;i+=2){
    const u=x+b*((i+1)/n-.5),w=b*2/n
    bar(u,y+sill*.5,d+.013,w-.142,sill-.194,.04,hue)
    bar(u,y+sill*.5,d+.04,w-.209,sill-.276,.042,paint)
  }
  for(let i=0;i<=n;i++){
    const u=x+b*(i/n-.5)
    bar(u,y+(sill+h)/2,d+.044,i%2?.049:.078,h-sill,.081,paint)
    if(i%2===0)bar(u,y+sill/2,d+.05,.083,sill,.096,paint)
    else bar(u+.065,y+(sill+trans)/2,d+.102,.021,.172,.027,long?0x8b8568:0x725538)
  }
  for(const v of [.062,sill-.061,sill+.038,trans,h-.061])bar(x,y+v,d+.053,b+.099,.07,.111,paint)
  for(const [v,t,p,c] of [[-.185,.126,.093,stone],[-.077,.098,.138,pale],[0,.064,.16,hue],
    [h,.09,.155,hue],[h+.061,.075,.204,paint],[h+.121,.047,.307,grey]])
    box(x,y+v,d*.509,b+p,t,d+p*.775,c)
  const count=long?6:3
  for(let j=0;j<count;j++)bracket(f,x+(b-.422)*(j/(count-1)-.5),y-.232,d-.02)
}

function garage(f,cut){
  const {centre:x,width:b,height:h,depth:d}=cut,y=f.grade(x),z=-d+.073
  f.box(x,y+.024,-d*.5,b,.096,d+.093,'paving')
  f.box(x,y-.088,.057,b+.117,.211,.164,'dark')
  f.box(x,y+h*.5,z,b,h,.107,0x505854)
  for(let i=0;i<38;i++)f.bar(x,y+(i+.5)*h/38,z+.068,b-.117,.069,.04,0x7c867d,0,.157)
  for(const s of side){
    f.bar(x+s*(b/2-.042),y+h/2,z+.078,.08,h,.102,iron)
    f.box(x+s*(b/2+.107),y+h/2,.079,.216,h+.064,.186,pale)
    f.bar(x+s*.499,y+.227,z+.117,.189,.061,.044,iron)
  }
  f.box(x,y+h+.126,.104,b+.441,.256,.215,stone)
  f.box(x,y+h+.278,.138,b+.571,.082,.297,pale)
}

function longWall(f,bays,cuts){
  const {grade,box,L,bar}=f
  for(const [a,b,i]of [[0,1,0],[1,3,1],[3,bays.length,3]]){
    const left=a*L/bays.length,right=b*L/bays.length,roof=bays[i].roof
    crown(f,left,right,roof,.425)
    box((left+right)*.5,roof+.134,-.036,right-left,.292,.353,stone)
    box((left+right)*.5,roof+.319,-.024,right-left+.034,.093,.42,pale)
    for(let u=left+.229;u<right-.083;u+=.478)box(u,roof-.586,.164,.136,.145,.235,stone)
  }
  const colors=[0x433b2d,0x606b62,0x414f49,0x6e4534,0x1f3d31]
  for(const [j,c] of cuts.entries()){
    if(j===5){garage(f,c);continue}
    const y=annaDoor(f,c,colors[j],[.568,0,.495,0,.494][j])
    if(j===1||j===3){
      box(c.centre,y+c.height+.19,.144,c.width+.554,.114,.335,pale)
      box(c.centre,y+c.height+.282,.195,c.width+.709,.086,.417,stone)
    }
  }
  for(const [x,b,h,grille]of [[5.321,1.065,1.583,1],[11.472,.896,1.421,0],
    [17.493,1.263,1.653,1],[23.241,1.085,1.788,0],[29.339,1.127,1.754,1],[35.393,.684,1.147,0]]){
    const y=grade(x)
    annaGrate(f,x,y+.858,b,h,grille)
    if(x<25)annaGrate(f,x,y+.174,b*.578,.274)
  }
  // Low projecting sill bands terminate at each reveal on the slope.
  let left=0
  for(const c of [...cuts,{centre:L+.2,width:0}]){
    const right=c.centre-c.width/2-.204,b=right-left,x=(left+right)/2
    const slope=Math.atan2(grade(right)-grade(left),b)
    if(b>.13){
      box(x,grade(x)+.178,.047,b,.588,.057,'dark',slope)
      box(x,grade(x)+.467,.074,b,.078,.119,stone,slope)
    }
    left=c.centre+c.width/2+.204
  }
  for(const x of [2.465,8.49]){
    const first=x<4?-21.631:-20.821
    for(let j=0;j<2;j++)gallery(f,x,first+j*3.238,2.897,2.929,.869,4,
      j?0xe2b563:x<4?ochre:0xd8b674)
    windowLight(f,x,first+6.966,1.282,2.066,0x746b51,6,true)
    annaGrate(f,x,first+9.739,.832,.424)
  }
  for(const x of [5.416,11.34]){
    for(const [j,y]of [-21.216,-17.982,-14.628].entries())
      windowLight(f,x,y,.871,1.829,j===0?grey:pine,j===1?6:4)
  }
  gallery(f,21.924,-18.995,18.11,2.621,.908,28,pine,true)
  for(const [i,x]of [14.783,19.564,24.384,29.295].entries()){
    windowLight(f,x,-15.437,1.447,2.424,pine,i===1?6:4,true)
    windowLight(f,x,-11.795,1.196,1.649,0x5e6254,6,true)
  }
  for(const [i,x]of [33.572,35.586].entries()){
    for(const [j,y]of [-18.541,-15.123,-11.718].entries())
      windowLight(f,x,y,i?.752:1.108,j===2?1.507:1.863,pine,j===0?6:4,j===1)
  }
  for(const [u,cap,col] of [[.39,-10.86,grey],[6.339,-10.154,0x90755d],[12.05,-10.19,0xb5a991],[31.384,-9.151,grey]]){
    const y=grade(u)+.134
    annaPipe(f,u,y,cap-y,col)
  }
  // Incised tablet. Its wording is photographed elsewhere on this street.
  box(35.543,grade(35.543)+2.996,.109,1.202,.517,.147,pale)
  surface(f,plaque,35.543,grade(35.543)+2.802,.187,1.091,.403)
  for(const j of [0,1]){
    const v=j*.064
    annaWire(f,[[.12,-22.499+v,.203],[2.59,-22.315+v,.19],[6.73,-22.084+v,.153],
      [11.954,-21.288+v,.205],[12.289,-20.354+v,.136],[17.981,-20.174+v,.123],
      [24.712,-19.902+v,.138],[30.322,-19.419+v,.149],[31.508,-19.137+v,.237],
      [L,-19.048+v,.224]],.015,j?0x705f51:iron,42)
  }
  for(const x of [12.382,31.482]){
    const g=grade(x)
    box(x,g+1.453,.121,.265,.415,.172,0x939188)
    bar(x,g+1.453,.213,.236,.392,.032,0xb6b1a1)
    bar(x,g+1.53,.235,.113,.026,.023,iron)
  }
}

// The period frame resolves the pale projecting hood, not the writing on
// the fascia. The documented confectionery is represented without a logo.
function shop(f,cut){
  const {centre:x,width:b,height:h,depth:d}=cut,y=f.grade(x),z=-d+.047
  const {box,bar}=f
  box(x,y+.045,-d*.439,b,.136,d+.202,'paving')
  box(x,y-.115,.087,b+.06,.277,.24,'dark')
  box(x,y+h/2,z,b,h,.066,0x382d25)
  box(x,y+.599,z+.17,b-.159,.993,.293,0x91654a)
  for(const [j,base]of [.856,1.182,1.505].entries()){
    box(x,y+base,z+.202,b-.25,.045,.375,0xcfb292)
    bar(x,y+base+.043,z+.394,b-.241,.067,.029,silver)
    for(let k=0;k<8;k++){
      const u=x+(k-3.5)*.287
      f.ball(u,y+base+.133,z+.258,.119,.066,.091,[0xd9a963,0xb26d37,0xe0b774][(j+k)%3],5)
    }
  }
  for(const s of side){
    box(x+s*(b/2+.094),y+h/2,.081,.173,h+.111,.155,pale)
    bar(x+s*b*.488,y+h/2,z+.453,.075,h,.117,0x364544)
    bar(x+s*.589,y+h/2,z+.451,.051,h,.123,silver)
    bar(x+s*.484,y+1.136,z+.573,.024,.417,.039,iron)
  }
  box(x,y+h-.166,z+.457,b,.314,.136,0x304045)
  glass(f.w,f,x,y+.145,z+.448,b-.057,h-.469)
  box(x,y+h+.113,.086,b+.449,.215,.219,stone)
  // Quarter-round folding canvas with curved cheeks and scalloped edge.
  const r=.681,w=b+.281,bottom=y+2.431
  const pattern=new T.Shape()
  pattern.moveTo(0,0);pattern.lineTo(r,0);pattern.absarc(0,0,r,0,Math.PI/2);pattern.closePath()
  const cover=new T.ExtrudeGeometry(pattern,{depth:w,bevelEnabled:false,curveSegments:9})
  f.solid(x+w/2,bottom,.052,cover.rotateY(-Math.PI/2),0xd5ceaf)
  for(let k=0;k<14;k++){
    const u=x+w*((k+.5)/14-.5),r0=w/28
    f.solid(u,bottom+.002,r+.055,new T.CircleGeometry(r0,10,Math.PI,Math.PI).scale(1,.69,1),ivory)
  }
  for(const s of side)for(const a of [.08,.47,.939,1.4])
    bar(x+s*(w/2+.008),bottom+r*.49*Math.sin(a),.048+r*.49*Math.cos(a),.017,.027,r*.995,grey,0,-a)
  box(x,y+3.303,.159,b+.188,.411,.213,0x3e505d)
  bar(x,y+3.303,.269,b+.082,.325,.021,ivory)
}

function elbowWall(f,cuts,top){
  const {box,bar,grade,L}=f
  annaDoor(f,cuts[0],0x40362c,.571)
  shop(f,cuts[1])
  const floor=top-12.173
  for(let i=0;i<4;i++){
    const y=floor+i*3.021,x=2.425
    windowLight(f,x,y+.059,1.443,2.183,i===2?0x3e5043:silver,[0,1,2,0][i])
    windowLight(f,7.688,y+.791,1.099,1.376,silver,[3,1,2,0][i])
    annaRail(f,x,y,2.696,iron,.812)
    for(const k of [-1,0,1]){
      box(x+k*1.053,y-.215,.366,.256,.217,.626,pale)
      box(x+k*1.053,y-.36,.201,.211,.107,.367,stone)
    }
    bar(x,y+.846,.812,2.696,.021,.025,iron)
    if(i===2)bar(x,y+.52,.779,2.601,.781,.033,0x3d5e4f)
    if(i===3){
      arc(f,x,y+2.082,.139,1.899,.568,.171,.207,pale)
      for(const s of side)box(x+s*1.031,y+1.052,.132,.167,2.101,.199,pale)
    }
    if(i===0){
      for(let j=0;j<4;j++)
        bar(x-.432+j*.282,y+.558,.857,.276,.736+(j%2)*.212,.034,[0xbec6c5,0xd7d9d4,0x8b9698,0xe8e6d9][j],.016*(2-j))
    }
    if(i===1)box(7.693,y+1.573,.151,1.027,1.119,.033,0xe1d6bd)
  }
  for(const u of [0,L-.468]){
    const g=grade(u)
    box(u+.234,(top+g)/2,.072,.468,top-g,.105,stone)
  }
  box(L/2,floor-.252,.095,L,.151,.206,stone)
  box(L/2,floor-.167,.147,L,.056,.289,pale)
  box(L/2,top-.093,.161,L+.182,.191,.438,stone)
  box(L/2,top+.243,.037,L,.477,.271,stone)
  box(L/2,top+.499,.062,L+.041,.092,.367,'dark')
  for(let i=0;i<22;i++)box((i+.5)*L/22,top-.281,.169,.147,.17,.264,stone)
  const u=5.405,g=grade(u)+.067
  annaPipe(f,u,g,top-g-.171,0x777065)
  annaWire(f,[[.051,floor-.645,.213],[1.653,floor-.755,.171],[3.979,floor-.692,.173],
    [5.415,floor-.717,.22],[5.86,floor-.378,.132],[L,floor-.446,.143]],.022,iron)
  annaGrate(f,4.584,g+1.973,.538,.645)
}

function blankEnd(f,top){
  const {L,box,grade,bar}=f
  const lower=top-8.547
  box(L/2,top-.089,.102,L+.09,.195,.321,pale)
  box(L/2,top+.209,.06,L+.042,.414,.303,stone)
  box(L/2,top+.432,.108,L+.117,.095,.386,'dark')
  for(let j=0;j<3;j++){
    const x=5.634,y=lower+j*2.849+.637
    windowLight(f,x,y,.779,1.192,silver,j===1?2:0)
    bar(10.276,y+.488,.058,.29,.125,.068,0x3c3b36)
  }
  for(const u of [1.243,8.398,11.713]){
    const g=grade(u)
    box(u,(top+g)*.5,.034,.441,top-g,.032,stone)
  }
  const x=9.284,y=grade(x)
  annaPipe(f,x,y+.225,top-y-.282,0x6b706a)
  for(const s of side){
    box(x+.61+s*.201,y+2.976,.176,.344,.593,.312,0x777f81)
    bar(x+.61+s*.201,y+2.976,.341,.31,.561,.027,0xb1b5ae)
  }
  annaWire(f,[[x+.71,y+2.712,.19],[x+.598,y+2.38,.184],[x+.135,y+2.302,.211],
    [x+.038,y+2.471,.219],[x-.029,y+4.304,.19],[x-.79,y+4.747,.173]],.023,iron)
  bar(x-.938,y+4.726,.321,.469,.129,.324,grey)
  f.ball(x-.938,y+4.66,.375,.159,.088,.12,ivory)
}

export function nicholasReturn(w,face,id,edge,bays,piece){
  const cuts=nicholasReturnCuts(id,edge)
  if(!cuts)return false
  // The short inner notch between the slab and the neighbouring house is
  // a blind party wall. Leave its ordinary shell and suppress street doors.
  if(id===apartments&&edge===3)return true
  const f=annaFrame(w,face)
  if(id===corner)longWall(f,bays,cuts)
  else if(id===elbow)elbowWall(f,cuts,bays[0].roof)
  else blankEnd(f,bays[0].roof)
  f.finish()
  return true
}
