import * as T from 'three'
import {glass,surface} from './storefront.js'
import {parked} from './parked.js'
import {eastWall,westWall,rise,pavement,cushions,rubberTop} from './nicholasPlan.js'
import {roadHeight} from './route.js'

// Panek, 14 May 2025, CC BY-SA 4.0. Clockwise quadrilaterals on a
// 1280 x 960 proof. The textures use the full 4608 x 3456 exposure.
// A wall runs uphill on the right, downhill on the left.
const source=q=>['sn-121',1280,960,q]
const pair=[-1,1],ash=0x766958,walnut=0x543528,oat=0xe3d5b3,
  pine=0x314336,slate=0x414343,soot=0x292925,stone='stone',pale='light'
const fronts=[
  [walnut,[394,120,451,154,455,318,392,297],[337,111,376,117,379,295,341,280]],
  [0xb48168,[485,180,521,197,528,328,488,323],[453,178,482,182,487,320,453,313]],
  [0x867d6e,[563,252,578,261,578,326,563,324],[544,251,559,253,560,322,546,321]],
  [0x288db0,[615,289,630,298,630,372,615,374],[593,284,612,287,613,373,594,372]],
  [0xe0ceaa,[491,10,537,32,539,141,491,121],[451,3,479,3,484,114,451,104]],
  [0xd1bea4,[652,343,662,345,661,382,652,382],[636,328,648,329,648,381,636,380]]
]
const doors=[source([356,411,382,410,382,495,357,496]),source([453,442,471,440,472,500,455,499]),
  source([546,428,557,428,557,489,545,489]),source([1160,236,1277,213,1277,938,1150,877])]
const pts=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
function rod(f,p,q,r,m=soot){
  const a=new T.Vector3(...p),b=new T.Vector3(...q),delta=b.clone().sub(a)
  const g=new T.CylinderGeometry(r,r,delta.length(),5,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize()))
  a.lerp(b,.5)
  f.solid(a.x,a.y,a.z,g,m)
}
function bend(f,p,r,m=soot,n=14){
  f.solid(0,0,0,new T.TubeGeometry(new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v))),n,r,5,false),m)
}
function bracket(f,x,y,d){
  const q=new T.Shape()
  q.moveTo(0,0);q.lineTo(d,0);q.lineTo(d,-.098)
  q.bezierCurveTo(d*.845,-.216,d*.511,-.131,d*.449,-.421)
  q.bezierCurveTo(d*.391,-.663,d*.126,-.55,0,-.589)
  q.closePath()
  f.solid(x+.097,y,.031,new T.ExtrudeGeometry(q,{depth:.194,bevelEnabled:false,curveSegments:5}).rotateY(-Math.PI/2),stone)
  f.box(x,y-.024,d*.49,.266,.109,d+.048,pale)
}
function gallery(w,f,x,y,b,h,type,lights=4){
  const {box}=f,[c,p,q]=fronts[type],d=type===2?.69:.853
  const rail=type===1?.343:type===2?.238:.265
  box(x,y+h/2,d*.5,b,h,d,c)
  surface(f,source(p),x,y+.02,d+.01,b-.03,h-.04)
  for(const s of pair){
    const side={solid:(a,v,k,g,m)=>f.solid(x+s*(b/2+k),v,d/2-s*a,g.rotateY(s*Math.PI/2),m)}
    surface(side,source(q),0,y+.037,.009,d-.041,h-.068)
    for(const a of [.041,d-.025])box(x+s*(b/2+.005),y+.5*h,a,.071,h,.064,c)
    box(x+s*b*.486,y+h*.77,d/2,.105,.051,d+.043,c)
  }
  glass(w,f,x,y+h*(rail+.044),d+.027,b-.126,h*(.939-rail))
  const m=type===0?0x875d40:c
  for(let k=0;k<=lights;k++){
    const u=x+(b-.058)*(k/lights-.5)
    box(u,y+h*.505,d+.029,.051,h*.953,.059,c)
    if(k===lights)continue
    const centre=u+(b-.058)/(2*lights)
    const wid=(b-.058)/lights-.124
    for(const s of pair){
      box(centre+s*wid/2,y+h*rail*.509,d+.042,.024,h*rail*.619,.046,m)
      box(centre,y+h*rail*(.51+s*.3),d+.043,wid,.024,.046,m)
    }
  }
  for(const [v,t,k,paint] of [[0,.076,.069,c],[h*rail,.093,.077,c],[h*(rail+.03),.032,.086,m],
    [h*.766,.058,.068,c],[h-.058,.095,.08,c],[h+.029,.044,.126,m],[h+.088,.047,.173,slate],
    [-.118,.186,.1,type===1?ash:pale],[-.229,.055,.067,stone]])
    box(x,y+v,(d+k)/2,b+k*1.631,t,d+k,paint)
  for(let i=-1;i<=1;i++)bracket(f,x+i*b*.392,y-.248,d-.06)
  for(let i=0;i<=15;i++)box(x+(i/15-.5)*(b+.227),y+h+.114,d*.612,.013,.023,d*1.201,slate)
}
export function lamp(f,x,y){
  f.box(x,y,.208,.038,.052,.482,soot)
  rod(f,[x,y-.245,.068],[x,y,.388],.018)
  f.column(x,y-.047,.439,.027,.218,.137,soot,4)
  f.column(x,y-.274,.439,.193,.095,.323,0xdcccae,4)
  for(let i=0;i<4;i++){
    const c=Math.cos(i*Math.PI/2),s=Math.sin(i*Math.PI/2)
    rod(f,[x+.205*c,y-.118,.439+.205*s],[x+.106*c,y-.437,.439+.106*s],.013)
  }
  f.column(x,y-.48,.439,.117,.031,.098,soot,4)
  f.ball(x,y-.536,.439,.034,.047,.034,soot,5)
}
export function cooling(f,x,y){
  const {box}=f
  for(const s of pair)box(x+s*.28,y-.296,.224,.045,.065,.39,slate)
  box(x,y,.197,.822,.567,.359,0xe3dcc6)
  box(x,y,.38,.749,.489,.021,0x67655a)
  surface(f,source([301,242,336,250,337,308,302,301]),x+.086,y-.228,.393,.486,.462)
  for(let j=-3;j<=3;j++)box(x-.297,y+j*.061,.394,.105,.019,.036,ash)
  bend(f,[[x-.359,y-.198,.198],[x-.487,y-.216,.145],[x-.483,y+.73,.074],[x-.571,y+1.741,.061]],.019,0xddd2b8)
}

// Each slat of the white gallery railing follows an elliptical plan.
function bowed(f,x,y,paleRail){
  const r=paleRail?1.182:.896,m=paleRail?0xe8e0ce:0x594035
  const xy=(t,h)=>[x+r*Math.sin(t),y+h,.134+.577*Math.cos(t)]
  for(const h of [.039,.217,.782,.948])
    bend(f,pts(22,p=>xy((p-.5)*Math.PI,h)),h===.948?.024:.014,m,25)
  for(let i=0;i<18;i++){
    const t=(i/18-.5)*Math.PI,a=t+Math.PI/18
    rod(f,xy(t,.029),xy(t,.951),.011,m)
    if(i%2===1)for(const s of pair)rod(f,xy(t,.5+s*.277),xy(a,.5-s*.277),.009,m)
  }
  const q=new T.Shape();q.absellipse(0,0,r+.048,.62,0,Math.PI,false);q.closePath()
  f.solid(x,y,.129,new T.ExtrudeGeometry(q,{depth:.149,bevelEnabled:false,curveSegments:9}).rotateX(Math.PI/2),pale)
  for(const s of pair)bracket(f,x+s*r*.555,y-.153,.44)
}
function grille(f,u,y,b){
  const path=[[0,.188],[.274,.345],[.498,.36],[.845,.216],[1.339,.122],[1.647,.111]]
  for(let i=-5;i<=5;i++)bend(f,path.map(([h,d])=>[u+i*b*.093,y+h,d]),.013,soot,11)
  for(const [h,d] of path)f.box(u,y+h,d,b,.027,.031,soot)
}
function window(w,f,x,y,b,c,guard=false){
  const {box}=f,h=guard?1.623:2.074
  box(x,y+h/2,.057,b+.211,h+.245,.143,pale)
  box(x,y+h/2,.132,b,h,.063,c)
  surface(f,source([264,90,300,109,299,209,264,201]),x,y+.035,.169,b-.073,h-.071)
  glass(w,f,x,y+.073,.183,b-.128,h-.137)
  for(const s of [-1,0,1])box(x+b*.478*s,y+h*.5,.189,.044,h,.05,c)
  for(let j=0;j<4;j++)box(x,y+.023+(h-.046)*j/3,.186,b,.048,.053,c)
  box(x,y-.077,.107,b+.319,.107,.344,stone)
  if(guard)grille(f,x,y,b+.233)
}
function entry(f,x,y,kind=0,b=1.166,h=2.834){
  const {box}=f
  box(x,y+h*.5,.035,b+.229,h+.228,.087,0x514331)
  surface(f,doors[kind],x,y+.073,.083,b,h-.073)
  for(const s of pair)box(x+s*(b+.11)*.5,y+h*.5,.08,.147,h+.18,.209,pale)
  box(x,y+h+.045,.093,b+.359,.161,.254,pale)
  box(x,y+.021,.156,b+.233,.128,.357,pale)
  box(x,y+.714,.097,b,.064,.071,kind===1?0xb5845e:kind===3?oat:walnut)
  f.ball(x+b*.28,y+1.11,.155,.039,.046,.048,0xb9955b)
  if(kind===1){
    box(x,y+h-.315,.104,b,.558,.048,slate)
    for(let i=-2;i<=2;i++)for(const s of pair)box(x+i*.17,y+h-.305,.144,.022,.766,.049,s*.643)
  }
}


// The houses nearest the camera, in their downhill order. Distances are
// measured from the Republic Street corner. The nearer terrace has one
// open bow, then walnut, salmon, weathered grey, bright blue and cream.
export function nicholasWest(w,f,top){
  const {L,box}=f
  const spans=[
    [46.12,0,2.927,1],[42.817,-1,2.696,3],[39.57,-2,1.498,0],
    [36.648,0,2.573,0],[33.28,1,2.406,1],[30.331,-3,1.29,0],
    [27.312,2,2.211,2],[23.451,3,2.782,2],[19.352,5,2.741,1],
    [16.345,5,2.14,0],[12.42,4,2.97,2],[9.074,4,2.499,1],
    [5.617,-1,2.431,3],[2.041,4,2.327,1]
  ]
  const breaks=[0,7.16,14.16,21.42,29.08,34.987,38.314,44.21,48.52]
  for(let i=1;i<breaks.length;i++){
    const a=L-breaks[i],b=L-breaks[i-1],u=(a+b)/2
    const base=Math.min(f.grade(a),f.grade(b))-.371
    if(i%3===0||i===5||i===7)box(u,(top+base)/2,-.008,b-a,top-base,.084,'light')
    for(const [v,h,d] of [[.18,.31,.185],[-.071,.144,.452],[-.254,.162,.257]])
      box(u,top+v,.094,b-a,h,d,pale)
    const drain=a+.049
    box(drain,(top+base)*.5,.124,.048,top-base,.061,i%2?0x725841:0xcaba95)
    for(let j=base+1;j<top;j+=2)box(drain,j,.149,.096,.033,.047,slate)
  }
  for(const [i,[distance,type,b,k]] of spans.entries()){
    const u=L-distance,y=f.grade(u),c=type<0?ash:fronts[type][0]
    if(type===-3||i===1)window(w,f,u,y+.957,1.024,walnut,true)
    else if(type===-2)window(w,f,u,y+.865,1.218,walnut,false)
    else if(i===10||i===11){
      // The mapped salon and butcher are on this side of the lane.
      // The long view shows only their stone openings and shading.
      entry(f,u,y,2,1.807,2.817)
      box(u,y+2.844,.282,2.406,.074,.682,oat,0,.276)
      box(u,y+2.722,.605,2.393,.158,.029,i===10?pine:ash)
    }else entry(f,u,y,k)
    const deck=y+[3.606,3.71,4.084,3.753,3.643,3.921,3.774,3.659,3.847,3.911,3.832,3.651,3.691,3.733][i]
    if(type>=0)gallery(w,f,u,deck,b,type===2?2.339:2.533,type,type===2?3:4)
    else{
      window(w,f,u,deck+.098,1.09,type===-1?oat:walnut)
      if(type===-1)bowed(f,u,deck,true)
    }
    if(i===6){
      for(const s of pair)for(let j=-2;j<=1;j++)
        box(u+.473*j,deck+.304,.951,.028,.722,.041,0xd1c4a8,s*.83)
    }
    const extra=i===4||i===10||i===13
    for(let j=1;deck+j*3.471<top-2.637;j++){
      const v=deck+j*3.471
      if(j===1&&extra)gallery(w,f,u,v,b+.028,2.492,4)
      else window(w,f,u,v,1.269,c)
    }
  }
  for(const [offset,h] of [[38.668,3.558],[31.747,3.849],[31.899,4.648]])cooling(f,L-offset,f.grade(L-offset)+h)
  for(const pos of [25.33,15.134])lamp(f,L-pos,f.grade(L-pos)+4.953)
  // An oblique dark traffic plate and the small pot just over the condenser.
  box(L-26.617,f.grade(L-26.617)+2.669,.29,.461,.473,.048,slate,0,.184)
  const u=L-39.059,y=f.grade(u)+3.956
  f.column(u,y,.154,.119,.081,.19,0x74452d)
  for(let i=0;i<11;i++)f.ball(u+.1*Math.sin(i*2.4),y+.128+.053*Math.sin(i),.191+.072*Math.cos(i*2.4),.057,.077,.053,0x425c2d,5)
}

// A keystone and two small capitals project from a plastered arch.
// Only the near pair of hoods and house plaque are clear in the frame.
function hood(f,u,y,b){
  const {box}=f
  const head=y+2.599
  for(const s of pair){
    const a=u+s*.5*b
    box(a,y+1.476,.127,.197,2.583,.248,0xb9956b)
    box(a,y+.367,.146,.23,.834,.308,pale)
    for(const [h,width] of [[-.207,.256],[-.113,.286],[-.038,.337]])
      box(a,head+h,.168,width,.088,.353,pale)
  }
  const pt=t=>[u+Math.cos(t)*b/2,head+Math.sin(t)*.631,.129]
  for(let i=0;i<24;i++){
    const t=i*Math.PI/24,a=pt(t),e=pt(t+Math.PI/24)
    const l=e[0]-a[0],dy=e[1]-a[1]
    box((a[0]+e[0])*.5,(a[1]+e[1])*.5,.149,Math.hypot(l,dy)+.009,.182,.279,stone,Math.atan2(dy,l))
  }
  box(u,head+.643,.193,.201,.284,.367,pale)
}
function number121(w,f,x,y){
  const {box}=f
  // Original oval enamel number and twin bell panels, taken individually
  // from the upright jamb, then fitted to their projecting metal cases.
  // This patch sits in deep shade in the original exposure. Compensate
  // in linear space for the second shadow cast on it in the game.
  const enamel=w.mats['sn-121'].clone()
  enamel.name='121 enamel and brass fittings'
  enamel.customProgramCacheKey=()=>'nicholas-enamel'
  enamel.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\n diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.505))*vec3(1.75,1.66,1.55);')
  }
  const detail=(q,...a)=>surface(f,[enamel,1280,960,q],...a)
  const num=new T.CircleGeometry(.105,32)
  const uv=num.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(935+30*uv.getX(i))/1280,1-(325-24*uv.getY(i))/960)
  f.solid(x-.961,y+2.133,.191,num.scale(1,.772,1),enamel)
  f.solid(x-.961,y+2.133,.19,new T.TorusGeometry(.104,.007,6,28).scale(1,.772,1),0x6b5a46)
  box(x-.682,y+1.54,.158,.245,.329,.224,0x383b3c)
  detail([977,447,992,451,992,541,978,539],x-.682,y+1.397,.273,.229,.289)
  box(x-.682,y+1.669,.282,.244,.028,.044,slate)
  box(x-.682,y+1.646,.281,.183,.013,.011,0x222527)
  box(x-.682,y+1.566,.279,.091,.039,.009,0xd0cabc)
  box(x-.682,y+1.361,.155,.256,.023,.251,slate)
  for(let i=0;i<2;i++){
    const t=y+1.49+i*.178
    box(x-.358,t,.276,.126,.17,.061,0x8a867a)
    detail([1067,431,1091,428,1091,465,1067,467],x-.358,t-.071,.311,.112,.147)
    f.ball(x-.33,t-.042,.319,.015,.015,.011,0xb6af94)
  }
  detail([1047,321,1099,313,1101,367,1047,372],x-.358,y+1.938,.257,.185,.194)
  detail([1102,0,1193,0,1195,146,1100,167],x+.415,y+2.734,.18,1.127,.386)
  for(const s of pair)box(x+.415+s*.545,y+1.407,.106,.054,2.633,.06,0xc4aa81)
  for(const h of [.137,2.629])box(x+.415,y+h,.107,1.105,.061,.062,0xc4aa81)
  for(let i=0;i<=7;i++)box(x-.102+i*.146,y+2.923,.188,.017,.394,.018,soot)
}

export function nicholasEast(w,f,bays){
  const {box}=f
  for(const [i,{centre:u,width:b,roof:top}] of bays.entries()){
    if(i>=13)break
    const y=f.grade(u),x=u+(i===11?-.593:i===10?.012:0)
    box(u,top-.073,.081,b,.152,.431,pale)
    box(u,top+.187,.055,b,.368,.247,stone)
    box(u,top+.408,.121,b,.087,.366,pale)
    if(i===11){
      entry(f,x+.415,y,3,1.203,2.721)
      number121(w,f,x,y)
      hood(f,x+.415,y,1.527)
    }else if(i===10||i===9||i===8){
      hood(f,x,y,1.568)
      entry(f,x,y,3,1.201,2.493)
      if(i===10){
        for(const s of pair)box(x+s*.73,y+1.774,.192,.196,1.747,.151,0xb49367)
        lamp(f,x-.913,y+3.423)
      }
    }else if(i===4||i===6)window(w,f,x,y+1.202,1.074,slate,true)
    else entry(f,x,y,([3,1,0,3,0,1,3,1][i%8]))
    for(let j=0;y+3.67+j*3.807<top-2.596;j++){
      const deck=y+3.744+j*3.807
      if(!j&&[0,3,7,10].includes(i))gallery(w,f,x,deck,2.71,2.534,[5,0,4,1][i%4])
      else{
        window(w,f,x,deck+.072,1.352,i%2?ash:oat)
        if(!j&&[2,6,9,11].includes(i))bowed(f,x,deck,i%2===1)
      }
    }
    if(i===3||i===7)lamp(f,u+1.541,y+3.49)
  }
}


// Dimensions along the kerb and across the carriageway. Pin each end of
// the stone to the terrain so the joints follow the change of gradient.
function strip(w,wall,z,offset,l,b,cap,h,m,raised=false){
  const x=wall(z)+offset,fall=wall(z+1)-wall(z)
  const y=t=>roadHeight(wall(t)+offset,t)+(raised?rise(t):0)
  const a=y(z-l/2),e=y(z+l/2),run=l*Math.hypot(1,fall)
  const roll=Math.atan2(roadHeight(x+b*.5,z)-roadHeight(x-b*.5,z),b)
  w.box(x,(a+e-h)/2+cap,z,Math.hypot(run,e-a),h,b,m,-Math.atan2(1,fall),Math.atan2(e-a,run),roll)
}

// The motorcycle between the two white cars faces out of the parking bay.
function motorcycle(w,z){
  const x=westWall(z)+1.113,y=roadHeight(x,z),angle=-.881
  const c=Math.cos(angle),s=Math.sin(angle),dark=0x1a1b20,silver=0xb2ada1,amber=0xca551e
  function solid(a,h,d,g,m){w.mesh(g,m,x+c*a+s*d,y+h,z-s*a+c*d,angle)}
  function oval(a,h,d,l,v,b,m,tilt=0){
    solid(a,h,d,new T.SphereGeometry(1,12,7).scale(l,v,b).rotateZ(tilt),m)
  }
  function bar(a,b,r,m){
    const p=new T.Vector3(...a),q=new T.Vector3(...b),v=q.clone().sub(p)
    const g=new T.CylinderGeometry(r,r,v.length(),7)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
    p.lerp(q,.5)
    solid(p.x,p.y,p.z,g,m)
  }
  for(const j of pair){
    const a=j*.673
    solid(a,.298,0,new T.TorusGeometry(.226,.077,9,30),dark)
    solid(a,.298,0,new T.TorusGeometry(.168,.021,7,26),slate)
    oval(a,.298,0,.071,.071,.102,ash)
    for(let i=0;i<8;i++){
      const t=i*Math.PI*.25
      bar([a,.298,0],[a+.165*Math.cos(t),.298+.165*Math.sin(t),0],.014,slate)
    }
    bar([.673,.298,j*.093],[.374,1.101,j*.085],.025,silver)
    bar([-.67,.298,j*.105],[.201,.379,j*.083],.034,slate)
    bar([.315,.99,0],[.414,1.103,j*.362],.022,dark)
    bar([.398,1.09,j*.245],[.43,1.324,j*.341],.01,soot)
    oval(.43,1.324,j*.341,.041,.067,.091,dark)
    oval(.201,.688,j*.137,.27,.069,.073,amber,.48)
  }
  oval(.044,.398,0,.318,.207,.188,slate)
  oval(.065,.721,0,.385,.207,.221,dark,.14)
  oval(-.368,.707,0,.394,.104,.185,soot,-.171)
  oval(-.72,.963,0,.228,.171,.224,dark)
  oval(-.897,.945,0,.046,.05,.172,0x8a271b)
  oval(.463,.96,0,.175,.252,.19,dark,-.485)
  oval(.581,.869,0,.117,.103,.122,0xf6e5bd,-.46)
  bar([-.141,.39,0],[-.274,.009,-.23],.018,slate)
  w.block(x,z,1.896,.541,angle)
}

export function nicholasPaving(w){
  const step=(99.05-2.01)/121
  for(let i=0;i<121;i++){
    const z=2.01+step*(i+.5)
    strip(w,eastWall,z,-pavement*.5,step+.005,pavement-.008,-.011,.126,0x827968,true)
    strip(w,eastWall,z,-(pavement-.154)/2,step-.007,pavement-.154,0,.111,
      [0xc2b9a6,0xbcb39f,0xc8bfaf,0xbfb6a8,0xc5bbab][i%5],true)
    strip(w,eastWall,z,-pavement+.073,step-.006,.146,.003,.126,'light',true)
    if(i%13===4){
      strip(w,eastWall,z,-.742,.231,.224,.009,.02,slate,true)
      for(let j=-3;j<=3;j++)strip(w,eastWall,z+j*.029,-.742,.015,.196,.013,.015,0x89877f,true)
    }
  }
  const yellow=0xc8a953
  for(let j=0;j<36;j++){
    const z=7.8+j
    strip(w,westWall,z,2.093,1.001,.072,.019,.018,(j>=25&&j<29)||j<8||j>=33?yellow:0xd6d0bf)
  }
  for(const z of [15.84,20.9,26.99,31.58,36.04,40.99])
    strip(w,westWall,z,1.223,.087,1.79,.022,.02,z>33?yellow:0xd6d0bf)
  for(const [z,c] of [[38.32,0xd6d8d4],[29.3,0xeae8e0],[24.38,0xc2c4c6],[18.56,0xa52428],[13.574,0xbac2c2]])
    parked(w,westWall(z)+1.036,z,-Math.atan2(1,.04025),c)
  motorcycle(w,34.118)
  for(const spec of cushions)speedCushion(w,spec)
}

// Rubber tiles follow both the crossfall and the rounded top. The
// painted rectangles sit on that same curve, just above each rubber rib.
function speedCushion(w,{x,z,tx,tz,n}){
  function panel(u,v,l,b,h,paint,segments){
    const g=new T.PlaneGeometry(l,b,segments,6),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const a=u+p.getX(i),d=v-p.getY(i),X=a*tx-d*tz,Z=a*tz+d*tx
      p.setXYZ(i,X,roadHeight(x+X,z+Z)+rubberTop(a,d,n)+h,Z)
    }
    g.computeVertexNormals()
    w.mesh(g,paint,x,0,z)
  }
  for(let i=0;i<n;i++){
    const c=(i-(n-1)*.5)*.735
    panel(0,c,1.282,.734,.004,0x242525,14)
    panel(0,c,1.24,.722,.009,i%2?0x414345:0x393c3e,14)
    for(let j=-2;j<=2;j++)panel(j*.193,c,.151,.327,.0118,0xd2a547,3)
    for(const s of pair)for(const t of pair)
      panel(s*.387,c+t*.249,.042,.04,.0117,0x262829,1)
  }
}
