// West side of Triq Santa Luċija. Offsets run uphill from the Baptist.
// Coordinates, survey years and photo links in planning/lucia-paul-west-survey.md.
import * as T from 'three'
import {annaFrame,annaWire as wire} from './annaStreet.js'
import {trim,shopText as text,consoleBracket,shutters,ironRail} from './melitaShops.js'
import {arc,crown,pediment} from './merchantsStone.js'
import {surface,glass} from './storefront.js'

const L=Math.hypot(1.27,51.35),pi=Math.PI,S=[-1,1]
export const luciaWestRoofs=[
  [8.4,11.66,13.02],[11.66,16.93,13.91],[16.93,24.48,13.2],[24.48,32.39,12.32],
  [32.39,37.57,13.79],[37.57,45.13,14.07],[45.13,L,13.66]
]
export const luciaWestCuts=[
  [10.2,1.577,.925,3.093],[13.45,2.828,.823,3.43],[15.83,1.234,1.126,3.537],
  [18.39,2.387,.882,3.577],[20.61,1.221,1.169,3.334],[22.96,2.472,1.749,2.985],
  [25.33,1.193,1.029,3.363],[28.25,2.922,1.554,3.27],[31.12,1.175,.948,3.263],
  [34.46,3.269,1.341,2.974],[39.53,1.942,2.017,3.364],[42.9,2.787,1.356,2.907],
  [46.71,2.761,1.923,2.958],[48.882,.602,.773,1.961]
]
const [locker,cru,redDoor,mallia,walnut,cheers,grille,lucente,gate,shop,piadina,turquoise,grano,greenDoor]=luciaWestCuts
const stone='stone',pale='light',black=0x1b1c1c,white=0xe7e5d8,grey=0x67645a,brown=0x5c3525
const red=0x6b232c,blue=0xa1afb9,cream=0xc4b89e,navy=0x323d58,brass=0xb28e52
const shade=(c,t)=>new T.Color(c).multiplyScalar(t).getHex()
const panes=[
  ['lv-pair',500,670,[188,234,202,225,202,248,188,257]],
  ['lv-pair',500,670,[220,213,237,202,237,227,220,237]],
  ['lv-pair',500,670,[244,198,258,190,258,211,244,221]],
  ['pn-prince',818,1096,[329,164,357,174,359,207,328,199]],
  ['pn-pawl',818,1096,[468,194,495,199,498,242,470,237]],
  ['pn-pawl',818,1096,[518,208,545,213,552,257,524,251]]
]

export function luciaWest(w,face){
  const f=annaFrame(w,face)
  // Match the old ochre render to the limestone's surface scale without
  // painting brick joints straight across the wall of the house below it.
  const render=w.mats.light.clone()
  render.name='Santa Luċija · limewash'
  render.color.setRGB(1.135,1.024,.892)
  f.render=render
  lockerHouse(f)
  burgundyHouse(f)
  carvedHouse(f)
  blueHouse(f)
  sandwichShops(f)
  corner(f)
  f.finish()
}

// Build into the real shell cut. The outer sill tracks the higher jamb
// while the threshold, case head and upper rooms each have their own level.
function reveal(f,[x,b,d,h],c=stone){
  const y=Math.max(f.grade(x-b/2),f.grade(x+b/2))+.105,top=f.grade(x)+h,z=.053-d
  f.box(x,y-.342,-d*.49,b+.006,.683,d*1.031,c)
  f.box(x,y-.183,.057,b+.032,.318,.148,c)
  f.box(x,y-.039,.087,b+.079,.074,.213,pale)
  f.bar(x,(top+y)/2,z-.019,b,top-y,.052,0x201d1c)
  return {x,b,y,z,h:top-y,top,d}
}
function gateArch(f,x,y,b,r,d,t=.136){
  const path=new T.Shape()
  path.moveTo(-b/2,r+.01)
  for(let j=0;j<=20;j++)path.lineTo(-b/2*Math.cos(pi*j/20),r*Math.sin(pi*j/20))
  path.lineTo(b/2,r+.01);path.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(path,{depth:d+.021,bevelEnabled:false}),stone)
  arc(f,x,y,.069,b,r,t,.162,pale)
}
function windows(f,x,y,b,h,c,state=0,r=0){
  const H=h-r
  f.box(x,y+H/2,.044,b+.158,H+.127,.119,pale)
  f.bar(x,y+H/2,.102,b,H,.043,black)
  if(r){
    f.solid(x,y+H,.131,new T.CircleGeometry(1,18,0,pi).scale(b*.5,r,1),0x302d2b)
    arc(f,x,y+H,.082,b,r,.101,.16,pale)
    for(let j=-2;j<=2;j++)f.bar(x+j*b*.141,y+H+r*.305,.149,.031,r*(1-.074*j*j),.046,c)
  }
  if(state!==2){
    surface(f,panes[(Math.floor(x*3)+Math.round(h))%6],x,y,.129,b,H)
    glass(f.w,f,x,y,.143,b,H)
    trim(f,x,y+H/2,.166,b-.061,H-.064,.06,c)
    f.bar(x,y+H/2,.174,.046,H,.052,c)
    for(let j=1;j<4;j++)f.bar(x,y+j*H/4,.171,b,.027,.042,c)
  }
  if(state===2)shutters(f,x,y,.155,b,H,c,false)
  if(state===1)for(const s of S){
    // Half-open paired shutters hinged at the reveal, seen almost end-on
    // on the descent. The slats have their own face and cast shadows.
    const a=-s*.88,W=b*.477,X=x+s*(b/2+Math.cos(a)*W/2),Z=.116+Math.abs(Math.sin(a))*W/2
    const plank=(v,offset,B,t,m)=>f.solid(X+Math.sin(a)*offset,y+v,Z+Math.cos(a)*offset,
      new T.BoxGeometry(B,t,.051).rotateY(a),m)
    plank(H/2,0,W,H,c)
    const n=Math.ceil(H/.14)
    for(let j=1;j<n;j++)plank(H*j/n,.031,W-.105,.061,shade(c,.68))
    plank(H*.487,.046,W,.069,c)
  }
  f.box(x,y-.061,.104,b+.255,.137,.254,pale)
}
function ledge(f,x,y,b,D,n,elaborate=false){
  f.box(x,y-.137,D*.475,b+.082,.203,D+.104,stone)
  f.box(x,y-.041,D*.467,b+.194,.101,D+.192,pale)
  for(let j=0;j<n;j++)consoleBracket(f,x+(j/(n-1)-.5)*(b-.338),y-.228,D-.065,elaborate?.316:.255,elaborate?.834:.563,elaborate)
}
function gallery(f,x,y,b,h,D,N,c,kind='raised'){
  const split=h*.314,top=h-.495,trimCol=shade(c,1.17),low=shade(c,.72)
  ledge(f,x,y,b,D,N>4?4:3,kind==='carved'||kind==='worn')
  f.bar(x,y+h/2,D*.459,b-.06,h-.043,D*.917,low)
  f.bar(x,y+split/2,D*.5,b,split,D,c)
  const n=kind==='red'?1:kind==='worn'?2:N
  for(let j=0;j<n;j++){
    const u=x+b*((j+.5)/n-.5),w=b/n
    trim(f,u,y+split*.492,D+.03,w-.134,split-.207,.046,trimCol)
    f.bar(u,y+split*.492,D+.032,w-.21,split-.286,.058,kind==='red'?low:c)
    if(kind==='carved')f.bar(u,y+split-.123,D+.051,w-.14,.055,.145,trimCol)
  }
  for(let j=0;j<N;j++){
    const u=x+b*((j+.5)/N-.5),w=b/N,tip=kind==='awning'&&j===1
    surface(f,panes[(j+Math.round(y*2+16))%6],u,y+split,D-.031,w-.029,h-split-.044)
    f.bar(u,y+top,D+.007,w,.06,.067,trimCol)
    if(tip){
      f.bar(u,y+top-.407,D+.159,w,.913,.053,low,0,-.38)
      f.bar(u,y+top-.822,D+.331,w+.024,.053,.063,c)
    }
  }
  glass(f.w,f,x,y+split,D-.014,b-.078,h-split-.098)
  for(let j=0;j<=N;j++)f.bar(x+b*(j/N-.5),y+h/2,D+.004,j===0||j===N?.093:.061,h,.101,c)
  for(const s of S){
    const u=x+s*b/2
    f.bar(u,y+h/2,D*.491,.067,h,D,c)
    for(const [a,t] of [[split+.065,top-split-.109],[top+.048,h-top-.134]]){
      f.bar(u+s*.037,y+a+t/2,D*.5,.023,t,D-.166,0x525651)
      if(a<top)f.bar(u+s*.056,y+a+t*.49,D*.5,.039,.043,D-.115,c)
    }
    f.bar(u+s*.058,y+(h+split)/2,D*.5,.03,h-split,.05,c)
  }
  for(const [a,k,m] of [[0,.095,low],[split-.053,.081,c],[split+.038,.063,trimCol],[h-.024,.103,c],[h+.064,.069,trimCol],[h+.121,.043,low]])
    f.bar(x,y+a,D*.496,b+(a>=h?.279:.153),k,D+(a>=h?.298:.174),m)
}
// Two different kinds of bowed rail, the large belly over 15A and the
// small guards with scrolls on the arched doorways of the palazzo.
function bow(f,x,y,b,c,small=false){
  const n=small?10:14,H=small?.886:.983
  const z=t=>.158+(small?.286:.195)*(1-t*t)
  f.box(x,y-.083,.132,b+.157,.151,.324,pale)
  for(const V of [.031,H-.082,H]){
    const P=Array.from({length:9},(_,i)=>[x+b*(i/8-.5),y+V,z(i/4-1)])
    wire(f,P,.017,c,12)
  }
  for(let i=0;i<=n;i++){
    const t=2*i/n-1,u=x+b*t/2,v=z(t)
    wire(f,[[u,y,v],[u,y+.17,v+.114],[u,y+.353,v+.14],[u,y+.741,v-.003],[u,y+H,v]],.014,c,8)
    if(small&&i%2===0&&i<n)for(const s of S)wire(f,[[u+b/n,y+.12,v+.126],[u+b*(1+s*.91)/n,y+.374,v+.16],
      [u+b*(1+s*.63)/n,y+.578,v+.103],[u+b/n,y+.535,v+.103],[u+b*(1+s*.285)/n,y+.47,v+.124]],.012,c,8)
  }
}
function panels(f,cut,c,r=.512,ornate=false){
  const {x,b,d,y,z,top}=reveal(f,cut),h=top-r-y,Y=y+h
  gateArch(f,x,Y,b,r,d)
  f.bar(x,y+h/2,z+.031,b,h,.048,c)
  for(const s of S){
    const u=x+s*b*.243
    for(const [a,H] of [[.184,.257],[.581,.45],[.9,.124]]){
      trim(f,u,y+h*a,z+.064,b*.369,h*H,.038,shade(c,1.28))
      trim(f,u,y+h*a,z+.081,b*.369-.058,h*H-.055,.021,shade(c,.71))
    }
    f.ball(u,y+h*.578,z+.136,.059,.062,.041,cut===walnut?0x40251c:brass)
    f.box(x+s*(b/2+.071),Y-h/2-.123,.044,.126,h+.245,.117,pale)
  }
  f.bar(x,y+h*.5,z+.074,.046,h,.064,c)
  f.bar(x,Y,z+.07,b,.069,.064,c)
  if(ornate){
    for(const [q,w,m] of [[.171,.049,stone],[.233,.083,pale]])arc(f,x,Y,.098,b+2*q,r+q,w,.181,m)
    for(const s of S){
      wire(f,[[x,Y,z+.09],[x+s*b*.233,Y+r*.59,z+.09],[x+s*b*.131,Y+r*.91,z+.09],
        [x+s*b*.055,Y+r*.68,z+.09],[x+s*b*.14,Y+r*.596,z+.09]],.016,cream,12)
      wire(f,[[x+s*b*.416,Y,z+.09],[x+s*b*.325,Y+r*.486,z+.09],[x+s*b*.186,Y+r*.376,z+.09],
        [x+s*b*.252,Y+r*.145,z+.09],[x+s*b*.314,Y+r*.236,z+.09]],.013,cream,10)
    }
  }else for(let j=-4;j<=4;j++){
    const a=j*.289
    wire(f,[[x,Y,z+.094],[x+b*.49*Math.sin(a),Y+r*Math.cos(a),z+.094]],.014,cut===redDoor?black:white,2)
  }
  return Y
}
function caseFrame(f,x,b,y,h,c,d=.252){
  for(const s of S){
    const u=x+s*(b*.5+.067)
    f.bar(u,y+h*.5-.127,d*.407,.137,h+.254,d,c)
    trim(f,u,y+h*.52,d*.929,.069,h-.18,.019,shade(c,1.26))
    for(const t of [.08,h-.075])f.bar(u,y+t,d*.459,.169,.144,d+.028,c)
  }
  f.bar(x,y+h-.042,d*.424,b+.346,.099,d+.099,shade(c,1.16))
}
function stock(f,x,y,z,b,n,tint=false){
  for(let j=0;j<n;j++){
    const u=x+b*((j+.5)/n-.5),h=.183+.025*(j%3),c=[0x525036,0x452f24,0x52421f,0x273f31][j%4]
    f.bar(u,y+h*.5,z,.089,h,.083,c)
    f.bar(u,y+h+.037,z,.042,.08,.046,c)
    f.bar(u,y+.09,z+.044,.081,.078,.013,tint?0xdec59a:j%2?0xe9d7bd:0xaa7355)
  }
}
function shelves(f,x,y,z,b,h,n,kind){
  const d=kind==='tiles'?.34:.163
  f.bar(x,y+h*.5,z-.064,b,h,.085,kind==='wine'?0x251c17:0x333335)
  for(let j=0;j<n;j++){
    const v=y+h*j/n
    f.bar(x,v,z+d/2,b,.037,d+.103,kind==='wine'?0x886146:0xac9e83)
    if(kind==='tiles'){
      for(let k=0;k<4;k++){
        const u=x+b*((k+.5)/4-.5),c=[0x687d87,0x996d3f,0x7e3e31,0xb0a98f][(k+j*3)%4]
        f.bar(u,v+.154,z+d*.68,b*.225,.28,.065,0xe9dbb5)
        f.bar(u,v+.155,z+d*.68+.038,b*.131,.168,.012,c,pi/4)
      }
    }else stock(f,x,v+.019,z+.084,b,Math.max(3,Math.floor(b/.142)),j%2===0)
  }
}

function lockerHouse(f){
  const {x,b,y,z,h,top}=reveal(f,locker),c=0x343934,yellow=0xf2c629
  caseFrame(f,x,b,y,h,c,.19)
  f.bar(x,y+h/2,z+.015,b,h,.04,c)
  f.bar(x,y+h*.512,z+.037,b*.778,h*.637,.039,0x1e2426)
  glass(f.w,f,x,y+.509,z+.059,b*.736,h*.634)
  trim(f,x,y+h*.516,z+.076,b*.781,h*.649,.059,c)
  for(let j=0;j<7;j++)f.bar(x,top-.04-.053*j,z+.069,b-.066,.037,.035,black)
  f.solid(x+.036,y+h*.507,z+.087,new T.CircleGeometry(.204,24),yellow)
  text(f,x+.036,y+h*.515,z+.091,.281,.11,'PUSH','#201f1b')
  text(f,x,y+.263,z+.054,.919,.063,'www.stowyourbags.com')
  text(f,x+b*.364,top-.489,z+.063,.136,.095,'15A')
  const Y=top+.322
  f.bar(x,Y,.121,b+.149,.668,.263,black)
  f.bar(x,Y,.263,b+.056,.58,.046,yellow)
  for(const [row,label]of ['luggage','storage'].entries()){
    text(f,x-.252,Y+.126-row*.241,.298,.98,.35,label,'#201e24',null,'bold 1em Georgia')
  }
  f.solid(x+.547,Y,.299,new T.CircleGeometry(.233,20),white)
  for(let i=0;i<3;i++)text(f,x+.547,Y+.119-i*.118,.307,.274,.134,['STOW','YOUR','BAGS'][i],'#242527')
  const U=x+b/2+.054
  f.bar(U,Y+.363,.482,.046,.052,.973,black)
  f.bar(U,Y,.607,.073,.553,.629,yellow)
  for(const s of S)for(const [j,label] of ['luggage','storage'].entries())
    text(f,U+s*.04,Y+.094-j*.188,.607,.501,.279,label,'#202123',null,'bold 1em Georgia',s*pi/2)
  f.bar(x+b*.5+.247,y+1.524,.087,.241,.392,.167,black)
  f.bar(x+b*.5+.247,y+1.545,.174,.154,.116,.018,0x37444c)
  windows(f,x,-1.41,1.086,2.237,white,1)
  f.bar(x,-1.52,.298,.782,.218,.191,0x9f5941)
  f.bar(x,-1.408,.293,.846,.042,.211,0xb56e51)
  for(const s of S)f.bar(x+s*.264,-1.51,.401,.021,.32,.028,grey)
  windows(f,x,2.24,1.117,2.274,cream)
  bow(f,x,2.212,1.588,white)
  windows(f,x-.149,6.267,1.041,1.582,grey,2)
  windows(f,x-.27,9.961,1.074,1.578,grey,2)
  crown(f,8.435,11.64,12.949,.224)
}
function burgundyHouse(f){
  // CRU. The folded screens are where the display glazing was in 2018.
  const {x,b,h,y,z,top}=reveal(f,cru),c=0xbcb5a8,edge=0xd5cfc0
  caseFrame(f,x,b,y,h,c,.263)
  const pitch=b/3
  for(let j=0;j<3;j++){
    const u=x+pitch*(j-1)
    for(let k=-2;k<=2;k++)f.bar(u+k*pitch*.192,y+h*.45,z+.035,pitch*.189,h*.89,.068,k===1?edge:c)
    f.bar(u,y+1.467,z+.091,pitch,.023,.042,0x644935)
    f.bar(u,y+.421,z+.074,pitch-.026,.817,.043,c)
    trim(f,u,y+.41,z+.098,pitch-.137,.531,.041,edge)
    f.bar(u,top-.381,.128,pitch-.053,.491,.265,c)
    f.bar(u,top-.324,.277,pitch-.129,.257,.047,0x3d3c36)
    for(let k=-1;k<=1;k++)f.bar(u,top-.322+k*.059,.307,pitch-.141,.026,.032,c)
    if(j===0)text(f,u,y+1.827,z+.112,.558,.32,'CRU','#31312e',null,'bold 1em Georgia')
  }
  for(let j=0;j<=3;j++){
    const u=x+b*(j/3-.5)
    f.bar(u,y+h*.425,.09,.076,h*.876,.228,c)
    f.bar(u,y+h*.425,.216,.029,h*.786,.029,edge)
    consoleBracket(f,u,top-.057,.37,.092,.347)
  }
  for(const v of [y+.039,y+.823,top-.576,top-.049,top+.209])f.bar(x,v,.164,b+.203,.073,.389,edge)
  f.bar(x,top+.075,.136,b+.201,.263,.298,c)
  for(let j=-1;j<=1;j++)for(const v of [.058,.118])f.bar(x+j*pitch,top+v,.289,pitch*.762,.025,.018,black)
  panels(f,redDoor,0x632328,.544)
  for(let j=0;j<3;j++)f.box(x+.313,top+.385+j*.096,.081+j*.027,3.958+j*.086,.098,.183+j*.062,j===1?stone:pale)
  const a=13.792
  windows(f,a,-.216,1.199,2.739,red,0,.507)
  windows(f,15.859,.933,.908,1.163,red,2)
  gallery(f,a,3.369,2.982,2.969,1.013,3,red,'red')
  windows(f,15.928,4.147,.85,1.256,red)
  // The open top loggia is inset behind a round head, immediately over
  // the squared room. Short black rails rise off the gallery canopy.
  const Y=6.947
  windows(f,a,Y,2.368,3.137,0x665342,0,.727)
  f.box(a,Y-.107,.306,2.59,.182,.695,pale)
  ironRail(f,a,Y,2.419,.614)
  windows(f,15.913,8.177,.821,1.223,red,2)
  windows(f,a,11.392,1.245,1.334,grey,2)
  for(const u of [11.772,16.802])f.box(u,6.097,.042,.219,14.927,.099,pale)
  crown(f,11.682,16.908,13.72,.324)
}
function oldShutter(f){
  const {x,b,d,y,h,z,top}=reveal(f,mallia),c=0x855c3b
  gateArch(f,x,top-.858,b,.858,d,.086)
  f.bar(x,y+h/2,z+.033,b,h,.049,0x84583a)
  for(let j=-5;j<=5;j++){
    const t=j/5.5,H=h-.858*(1-Math.sqrt(1-t*t))
    f.bar(x+j*b/11,y+H/2,z+.064,b/11-.006,H,.033,shade(c,[.86,.97,1.18,1.064][(j+5)%4]))
  }
  for(const s of S){
    f.bar(x+s*b*.43,y+h*.439,z+.095,.063,h*.806,.071,c)
    for(const v of [.398,1.198,1.969])f.bar(x+s*b*.359,y+v,z+.126,.32,.032,.04,0x524032)
  }
  f.bar(x,y+1.182,z+.139,.34,.06,.045,0x453934)
  arc(f,x,top-.864,z+.089,b*.894,.665,.058,.054,0x664129)
  // Weathered semicircular trade inscription, still on the closed leaves.
  const letters='G.MALLIA'
  for(let j=0;j<letters.length;j++){
    const a=(j/(letters.length-1)-.5)*2.167
    text(f,x+.999*Math.sin(a),top-.837+.749*Math.cos(a),z+.129,.14,.199,letters[j],
      '#37261e',null,'bold 1em Georgia')
  }
  text(f,x+b/2+.112,top-.481,.119,.14,.132,'18','#452e21',null,'bold 1em Georgia')
}
function shopTop(f,x,y,b,h,D,c){
  f.bar(x,y+h/2,D*.409,b+.234,h,D,c)
  for(const a of [0,h])f.bar(x,y+a,D*.461,b+.301,.053,D+.07,shade(c,1.206))
}
function cellar(f){
  const {x,y,z,h,b,top}=reveal(f,cheers)
  const C=0x45506a
  caseFrame(f,x,b,y,h,navy,.308)
  const w=.622
  for(const s of S){
    const u=x+s*(b-w-.096)*.5
    f.bar(u,y+h*.471,-.162,w+.122,h*.943,.069,navy)
    f.bar(u,y+.318,.019,w+.1,.605,.377,navy)
    shelves(f,u,y+.713,-.112,w,h-.813,5,'wine')
    glass(f.w,f,u,y+.657,.167,w,h-.7)
    trim(f,u,y+(h+.599)/2,.192,w+.044,h-.665,.068,C)
    f.bar(u,y+h-.092,.221,w+.056,.096,.043,navy)
  }
  // The central light is the entrance, set well behind the display cases.
  f.bar(x,y+h/2,z+.116,1.084,h,.163,0x251e1a)
  glass(f.w,f,x,y+.047,z+.204,1.081,h-.146)
  trim(f,x,y+h*.478,z+.237,1.011,h*.936,.06,navy)
  f.bar(x-.411,y+1.176,z+.295,.029,.54,.047,brass)
  shopTop(f,x,top-.027,b,.856,.496,navy)
  for(const s of S){
    const u=x+s*.917
    f.bar(u,top+.398,.454,.7,.7,.036,black)
    for(let i=0;i<7;i++)f.bar(u,top+.081+.104*i,.49,.704,.058,.068,C,0,.093)
    f.bar(u,top+.399,.52,.038,.721,.047,navy)
  }
  text(f,x,top+.342,.475,.889,.285,'CHEERS','#faf9e7',null,'1em Arial')
  text(f,x,top+.161,.475,.653,.118,'wine & more','#faf9e7',null,'1em Arial')
  f.bar(x,top+.54,.47,.635,.011,.014,white)
  for(let i=-1;i<=1;i++){
    const u=x+.114*i,H=.105+i*.035
    trim(f,u,top+.545+H*.5,.474,.072,H,.009,white)
    f.bar(u,top+.565+H,.473,.023,.049,.011,white)
  }
}
function carvedHouse(f){
  oldShutter(f)
  panels(f,walnut,brown,.482,true)
  cellar(f)
  const centre=20.693
  for(const u of [18.671,22.615]){
    windows(f,u,.543,1.157,2.319,0x725747)
    bow(f,u,.549,1.223,0xddd5b8,true)
  }
  windows(f,18.67,4.46,1.343,2.708,0x705e50,2)
  windows(f,22.61,4.449,1.447,2.803,0x69564b,2)
  ledge(f,22.581,4.423,2.814,1.003,3,true)
  ironRail(f,22.581,4.419,2.787,1.029,true)
  for(const u of [18.67,22.61]){
    f.box(u,7.357,.131,1.886,.122,.291,pale)
    f.box(u,7.495,.207,2.007,.164,.47,stone)
    windows(f,u,8.804,1.089,2.429,0x655849,2)
    pediment(f,u,11.392,1.429,.272,true)
    f.box(u,8.503,.099,1.384,.242,.245,pale)
    f.solid(u,8.505,.226,new T.TorusGeometry(.071,.018,5,11),stone)
  }
  gallery(f,centre,8.577,2.533,2.762,.942,3,0x9f9278,'worn')
  for(const u of [17.077,24.323]){
    f.box(u,6.172,.062,.235,12.245,.147,stone)
    for(const v of [3.857,7.614,11.972])f.box(u,v,.103,.336,.167,.239,pale)
  }
  crown(f,16.954,24.45,12.798,.502)
  for(let i=0;i<24;i++)f.box(17.084+i*.312,12.194,.181,.126,.122,.212,pale)
}

function diamondFan(f,cut,rail){
  const {x,b,z,y,h,d,top}=reveal(f,cut)
  const r=.537,T=top-r,c=rail?0xc8ccbc:0x9da6a4
  gateArch(f,x,T,b,r,d,.137)
  f.bar(x,y+(h-r)/2,z+.033,b,h-r,.059,c)
  f.bar(x,y+(h-r)/2,z+.078,.04,h-r,.039,shade(c,.844))
  if(rail){
    // The old wrought guard sits in the doorway, with spear tips above
    // two diagonals. Leave the centre of the arch visibly recessed.
    for(let j=-3;j<=3;j++){
      const u=x+j*b*.131
      f.bar(u,y+.478,.057,.026,.968,.024,white)
      f.ball(u,y+.981,.057,.032,.078,.032,white)
    }
    for(const v of [.154,.907])f.bar(x,y+v,.049,b,.046,.046,white)
    for(const s of S)f.bar(x+s*.223,y+.521,.044,.027,.912,.028,white,-s*.515)
  }
  for(const s of S){
    f.box(x+s*(b/2+.079),y+(h-r)/2-.121,.042,.157,h-r+.242,.131,pale)
    f.ball(x+s*.106,y+1.263,z+.101,.037,.037,.034,brass)
    for(let j=-3;j<=3;j++){
      // Intersect the diagonal u = offset + slope * v with the arch.
      const off=b*j*.135,m=s*.81,R=b/2
      const A=m*m/(R*R)+1/(r*r),B=2*m*off/(R*R),C=off*off/(R*R)-1
      const t=(Math.sqrt(B*B-4*A*C)-B)/(2*A)
      f.bar(x+off+m*t*.5,T+t*.5,z+.078,.021,t*Math.hypot(m,1),.019,white,-Math.atan(m))
    }
  }
  f.bar(x,T,z+.079,b,.067,.062,c)
  for(const [a,w,s] of [[.212,.316,.142],[.306,.598,.082]])f.box(x,top+a,s,b+w,.091,s*2.12,pale)
}
function blueHouse(f){
  diamondFan(f,grille,false)
  const {x,y,z,h,b,top}=reveal(f,lucente),oak=0x75422b
  caseFrame(f,x,b,y,h,oak,.301)
  for(const s of S){
    const u=x+s*b*.346
    shelves(f,u,y+.537,z+.207,b*.288,h-.814,4,'tiles')
    f.bar(u,y+.299,.056,b*.307,.632,.185,oak)
    trim(f,u,y+h*.549,.162,b*.297,h*.788,.079,oak)
    glass(f.w,f,u,y+.578,.137,b*.282,h-.664)
    f.bar(u,y+h-.259,.141,b*.268,.261,.069,0xd4ac60)
  }
  f.bar(x,y+h*.478,z+.065,1.158,h*.93,.042,0x392821)
  glass(f.w,f,x,y+.167,z+.112,1.12,h-.348)
  trim(f,x,y+h*.478,z+.134,1.112,h*.928,.06,brown)
  shopTop(f,x,top-.164,b,.589,.409,oak)
  f.bar(x,top+.117,.388,b-.026,.474,.043,white)
  text(f,x,top+.157,.424,1.886,.366,'LUCENTE','#241b18',null,'bold 1em Georgia')
  text(f,x,top-.022,.425,.632,.091,'VALLETTA','#241b18')
  diamondFan(f,gate,true)
  // Three different heights and two axes. The awning sash belongs to
  // the bottom room over the timber shop, not to the taller pair.
  gallery(f,28.184,1.046,2.984,2.437,.964,4,0x95a6ae,'awning')
  gallery(f,30.524,4.596,3.219,2.644,.914,4,blue,'carved')
  gallery(f,30.579,8.425,3.128,2.714,.99,5,0xb1bbc2,'carved')
  for(const [u,Y,c,mode]of [[25.55,.914,grey,0],[26.16,4.581,0x88979e,1],[26.16,8.549,blue,1]])
    windows(f,u,Y,1.218,2.252,c,mode)
  for(const [Y,t] of [[3.859,.081],[7.834,.124]])f.box(28.41,Y,.067,7.745,t,.153,pale)
  crown(f,24.52,32.367,12.176,.283)
}
function ventBox(f,u,y,d,b,h,c){
  f.bar(u,y+h*.5,d*.438,b,h,d,shade(c,.565))
  for(let j=1,n=Math.ceil(h/.086);j<n;j++)f.bar(u,y+h*j/n,d*.935,b-.035,.058,.087,c,0,.263)
  trim(f,u,y+h/2,d*.979,b-.023,h-.041,.072,c)
  for(const s of S){
    const a=u+s*b*.495
    for(let j=1,n=Math.ceil(h/.093);j<n;j++)f.bar(a,y+h*j/n,d*.483,.076,.058,d-.106,c)
    for(const v of [0,h])f.bar(a,y+v,d*.506,.113,.079,d,c)
  }
}
function groceries(f){
  const {x,y,b,h,top,z}=reveal(f,shop),c=0x667655
  caseFrame(f,x,b,y,h,c,.222)
  // Green shop with two projecting shutter boxes above an open display.
  // Its name on the lower glass is too partial to transcribe.
  shopTop(f,x,top-.104,b,.593,.592,c)
  for(const s of S){
    const u=x+s*.899
    ventBox(f,u,top+.461,.666,1.586,1.199,c)
    trim(f,u,top+.174,.557,1.393,.394,.038,shade(c,.863))
    f.bar(u,y+.337,-.112,1.376,.681,.361,c)
    shelves(f,u,y+.721,z+.026,1.381,1.844,5,'wine')
    f.bar(u,y+1.878,z+.245,1.281,.061,.049,0xede9de)
  }
  f.bar(x,y+1.221,z+.171,.396,2.394,.278,0x40392e)
  glass(f.w,f,x,y+.728,z+.358,b-.104,h-.88)
  f.bar(x-.799,top-.491,z+.331,.465,.197,.049,0x273c54)
  text(f,x-.799,top-.5,z+.374,.377,.167,'OPEN','#ff897c')
  windows(f,34.529,4.553,1.251,2.316,blue,2)
  windows(f,34.529,8.566,1.224,2.237,0x8e9ba4,1)
  windows(f,34.529,11.676,1.224,1.473,0x9da69d,2)
  // The yellow limewash stops at a vertical joint above the louvres.
  f.box(36.891,7.967,.016,1.289,10.91,.051,f.render)
  windows(f,36.861,4.658,.912,2.201,0x777465,2,.184)
  crown(f,32.417,37.537,13.542,.236)
}
function chalk(f,x,y,d,w,h){
  f.bar(x,y,d,w,h,.053,0x252422)
  trim(f,x,y,d+.029,w-.031,h-.023,.028,0x504335)
  for(let j=0;j<11;j++){
    const c=[0xbeb6a4,0x8a9a8f,0xb29080,0xbcb8b4][j%4],v=y+h*(.389-j*.076)
    f.bar(x-w*.114,v,d+.036,w*(.59-j%3*.06),.014,.008,c)
    f.bar(x+w*.358,v,d+.036,w*.087,.013,.008,c)
  }
}
function sandwichShops(f){
  groceries(f)
  const {x,y,z,b,d,h,top}=reveal(f,piadina)
  const blackboard=0x1c2123,r=.808,A=top-r
  gateArch(f,x,A,b,r,d,.124)
  f.solid(x,A,.056,new T.CircleGeometry(1,24,0,pi).scale(b/2,r,1),blackboard)
  arc(f,x,A,.078,b-.122,r-.057,.048,.102,black)
  f.bar(x,A,.064,b,.082,.141,black)
  text(f,x,A+.306,.127,1.208,.518,'PIADINA','#ffd891',null,'bold 1em Arial')
  for(const s of S){
    const u=x+s*(b*.5+.357)
    f.bar(x+s*b*.457,y+(h-r)/2,-.062,.109,h-r,.167,0x542e29)
    f.bar(x+s*b*.398,y+1.15,z+.362,.139,2.324,.127,0x882e26)
    chalk(f,u,y+1.602,.112,s>0?.754:.5,s>0?1.184:.897)
    f.solid(x+s*.743,A+.158,.101,new T.TorusGeometry(.04,.009,4,9),cream)
  }
  // These are individual counter fittings. Leave a dark passage behind.
  shelves(f,x+.39,y+1.147,z+.073,.988,1.298,4,'wine')
  f.bar(x-.373,y+1.208,z+.102,.69,2.059,.123,0x979987)
  trim(f,x-.368,y+1.218,z+.186,.67,2.09,.052,grey)
  f.bar(x+.241,y+.482,-1.057,1.353,.944,.516,brown)
  f.bar(x+.241,y+.971,-1.056,1.441,.081,.585,0xb69d76)
  f.bar(x+1.34,y+2.441,.121,.369,.437,.073,0x477c97)
  for(let j=0;j<2;j++)text(f,x+1.34,y+2.526-j*.156,.166,.302,.139,['BREWDOG','PUNK IPA'][j],'#161f27')
  f.bar(x-1.219,y+2.658,.471,.038,.052,.976,black)
  const X=x-1.219,Y=y+2.512
  f.solid(X,Y,.707,new T.CylinderGeometry(.318,.318,.071,24).rotateZ(pi*.5),0xd5c9b6)
  for(const s of S){
    f.solid(X+.039*s,Y,.707,new T.TorusGeometry(.307,.013,5,26).rotateY(pi/2),black)
    text(f,X+s*.044,Y+.037,.707,.503,.117,'MISCELA D’ORO','#423427',null,'bold 1em Georgia',s*pi/2)
  }
  const k=reveal(f,turquoise),t=0x128d85
  caseFrame(f,k.x,k.b,k.y,k.h,t,.285)
  shopTop(f,k.x,k.top-.077,k.b,.706,.371,t)
  text(f,k.x-.122,k.top+.302,.357,1.994,.467,'the shop','#f5f3ec',null,'1em Arial')
  text(f,k.x-1.19,k.top-.199,.237,.177,.138,'25')
  const B=k.x-1.473
  f.bar(B,k.top+.253,.649,.087,.538,.795,t)
  for(const s of S){
    for(let j=-1;j<=1;j++)f.bar(B+s*.052,k.top+.242,.664+j*.147,.026,.331,.095,white,0,.585)
  }
  for(const s of S){
    const u=k.x+s*.623
    f.bar(u,k.y+1.268,k.z+.108,1.219,2.631,.142,0xe2decf)
    for(let j=0;j<4;j++){
      const v=k.y+.323+j*.517
      f.bar(u,v,k.z+.341,1.181,.041,.518,0xb4bfae)
      for(let i=-1;i<=1;i++){
        const a=u+i*.306
        f.bar(a,v+.104,k.z+.438,.127,.163,.099,[0xcdbcaa,0x82a09e,0xcf9873,0x91a4ac][(i+j+2)%4])
        f.bar(a,v+.208,k.z+.432,.064,.057,.052,white)
      }
    }
  }
  glass(f.w,f,k.x,k.y+.126,k.z+.536,k.b-.096,k.h-.272)
  trim(f,k.x,k.y+k.h*.5,k.z+.54,k.b-.126,k.h-.186,.059,0xc2c3b6)
  f.bar(k.x,k.y+k.h*.5,k.z+.547,.051,k.h-.18,.091,0xb2bab6)
  // Slightly irregular ochre render above the two commercial doorways.
  f.box(41.326,8.218,.007,7.531,11.393,.057,f.render)
  windows(f,39.473,2.687,1.123,.979,0xbdb79f,2)
  windows(f,39.473,5.44,1.049,2.279,0x6d6457,2,.185)
  windows(f,39.473,9.578,1.187,2.28,0xa5a295,1)
  windows(f,43.469,3.127,.958,1.064,cream,2)
  windows(f,43.514,5.332,.711,1.827,0x514f3a,0,.169)
  for(let j=-2;j<=2;j++)f.bar(43.514+j*.127,6.24,.216,.022,1.821,.023,black)
  windows(f,43.459,9.601,1.203,2.318,0xb0ac9c,2)
  crown(f,37.594,45.097,13.956,.237)
}

function corner(f){
  const {x,b,y,z,top}=reveal(f,grano),ink=0x212322
  caseFrame(f,x,b,y,top-y,ink,.289)
  shopTop(f,x,top-.017,b,1.282,.557,ink)
  // Raised cream letters sit on a slatted black head above the valance.
  // The similarly named bar with the rounded canopy is across the street.
  for(const s of S){
    trim(f,x+s*1.354,top+.582,.532,.107,1.086,.026,0x46453e)
    for(let j=0;j<9;j++)f.bar(x+s*1.057,top+.202+j*.097,.546,.276,.051,.073,0x33332f)
  }
  for(const s of S)for(let j=0;j<3;j++)f.bar(x,top+.586+s*(.242+j*.085),.538,1.856,.045,.06,0x3a3a36)
  f.bar(x,top+.586,.531,1.994,.458,.069,0x363631)
  text(f,x,top+.589,.576,1.847,.552,'G R A N O','#f2e9d9',null,'900 1em Arial')
  for(let j=-1;j<=1;j++)f.bar(x+j*.763,top+1.257,.666,.084,.082,.395,0x3b3c3c)
  f.bar(x,top-.158,.559,b-.04,.074,.735,0xe7dcc6,0,.163)
  const scallop=new T.Shape()
  scallop.moveTo(-b*.49,0)
  for(let j=0;j<15;j++){
    const a=b*.98*(j/15-.5),w=b*.98/15
    scallop.lineTo(a,-.123)
    scallop.quadraticCurveTo(a+w*.5,-.217,a+w,-.123)
  }
  scallop.lineTo(b*.49,0);scallop.closePath()
  f.solid(x,top-.198,.921,new T.ExtrudeGeometry(scallop,{depth:.02,bevelEnabled:false,curveSegments:4}),0xe7dcc6)
  shelves(f,x+.216,y+.414,z+.027,2.123,1.839,5,'wine')
  // The counter is offset to leave the narrow staff passage on the right.
  const M=x-.409,w=1.833,counter=y-.239
  f.bar(M,y+.198,-.329,w,.396,.833,0x2e412e)
  for(let i=0;i<7;i++)for(let j=0;j<3;j++){
    f.ball(M+(i-3)*.251,y+.077+j*.117,.078,.175,.113,.086,[0x3d5134,0x2b3b25,0x48603b][(i+j*2)%3],5)
  }
  for(let i=0;i<3;i++){
    const v=counter+.614+i*.226
    f.bar(M,v,-.283,w,.04,.639,0xa7a18d)
    if(i===2)break
    for(let j=0;j<6;j++){
      const X=M+(j-2.5)*.286
      f.ball(X,v+.105,-.163,.131,.056,.132,0xc6995c,7)
      f.ball(X,v+.065,-.163,.129,.029,.139,j%2?0x687438:0x7a4337,7)
    }
  }
  glass(f.w,f,M,counter+.639,.064,w,.492)
  f.bar(M,counter+1.106,-.302,w,.037,.632,0x9e9684)
  for(let j=-1;j<=1;j++)f.bar(M+j*w*.474,counter+.856,.068,.026,.479,.03,grey)
  granoSide(f)
  // The October 2022 photograph from Cadena resolves this junction.
  // One three-light cream room on two consoles, independent of the
  // wraparound bow above Jasons and Azzopardi on the facing corner.
  const Y=7.527,W=2.691,X=48.327,D=.928,c=0xc9b99f
  f.box(48.234,8.842,.016,6.195,9.141,.053,f.render)
  const tall=1.364,vent=47.181
  f.bar(vent,4.181+tall/2,.077,.879,tall,.107,0x554f45)
  trim(f,vent,4.181+tall/2,.148,.914,tall+.029,.073,cream)
  for(let i=0;i<13;i++)f.bar(vent,4.213+i*.103,.156,.818,.066,.061,0xab9a80,0,.427)
  windows(f,45.862,3.966,.65,1.656,0x5b594e,0,.143)
  for(let j=-1;j<=1;j++)f.bar(45.862+j*.167,4.787,.227,.023,1.587,.026,black)
  windows(f,45.574,8.269,1.048,2.173,0x726553,2)
  f.box(45.574,10.583,.129,1.403,.149,.29,pale)
  f.box(45.574,10.706,.177,1.563,.085,.369,pale)
  for(const s of S)consoleBracket(f,X+s*1.024,Y-.218,D-.034,.293,.737)
  f.box(X,Y-.125,D*.481,W+.144,.222,D+.098,pale)
  f.bar(X,Y+1.303,D*.446,W,2.604,D*.889,c)
  const w0=W/3
  for(let j=-1;j<=1;j++){
    const u=X+w0*j
    f.bar(u,Y+.434,D-.05,w0,.855,.123,c)
    trim(f,u,Y+.426,D+.038,w0-.127,.581,.043,0xa99a84)
    f.bar(u,Y+.426,D+.047,w0-.224,.469,.066,c)
    surface(f,panes[j+1],u,Y+.892,D-.018,w0-.034,1.628)
  }
  for(const t of [0,.847,2.211,2.617,2.693])
    f.bar(X,Y+t,D*.486,W+(t>2.6?.207:.121),.083,D+(t>2.6?.246:.144),t===2.693?grey:c)
  for(let j=0;j<=3;j++)f.bar(X+W*(j/3-.5),Y+1.31,D,.084,2.614,.117,c)
  glass(f.w,f,X,Y+.881,D+.012,W-.077,1.69)
  for(const s of S){
    const u=X+s*W/2
    f.bar(u,Y+1.31,D*.5,.067,2.606,D,c)
    f.bar(u+s*.046,Y+1.531,D*.49,.027,1.222,D-.213,0x514e47)
    for(const j of S)f.bar(u+s*.058,Y+.398,D*(.496+j*.209),.039,.568,.29,0xb4a58a)
  }
  const A=L-.39,H=5.874
  f.bar(A,H+.318,.104,.144,.501,.156,black)
  wire(f,[[A,H+.353,.095],[A,H+.528,.332],[A,H+.526,.633],[A,H+.396,.789]],.027,black)
  f.solid(A,H+.246,.785,new T.CylinderGeometry(.059,.343,.243,4).rotateY(pi/4),0x3e3830)
  f.solid(A,H-.073,.785,new T.CylinderGeometry(.288,.227,.423,4).rotateY(pi/4),0xffd28e)
  for(const i of S)for(const j of S)f.bar(A+i*.181,H-.072,.785+j*.181,.025,.464,.028,black,-i*.096,j*.096)
  f.bar(A,H-.292,.785,.395,.053,.395,0x3f3a30)
  f.ball(A,H-.37,.785,.051,.08,.051,black)
  crown(f,45.156,L-.044,13.55,.329)
}

// The wide view past the sandwich counter (r544) separates a low recess
// with open leaves from a much taller pair of flush, bolted shutters.
function granoSide(f){
  const g=reveal(f,greenDoor),green=0x254237,edge=0x365545,iron=0x3c443a
  f.bar(g.x,g.y+g.h/2,g.z+.035,g.b,g.h,.048,0x9e9683)
  f.bar(g.x,g.top-.024,.043,g.b+.656,.055,.083,iron)
  const x=50.248,b=1.233,y=f.grade(x)+.043,h=3.238
  f.bar(x,y+h/2,.019,b+.028,h+.042,.051,0x171e1d)
  for(const s of S){
    const leaf=g.x+s*.466
    f.bar(leaf,g.y+g.h/2,.059,.313,g.h,.064,green)
    for(const j of [-1,1]){
      const t=g.y+g.h*(.5+j*.249)
      trim(f,leaf,t,.103,.301,g.h*.491,.024,edge)
      f.bar(leaf,t,.107,.026,g.h*.468,.019,edge,-s*j*.302)
    }
    const u=x+s*b*.25
    f.bar(u,y+h/2,.066,b*.5-.012,h,.061,green)
    for(const t of [.079,.493,.925]){
      f.bar(x+s*(b*.5-.047),y+t*h,.103,.103,.053,.023,iron)
      f.column(x+s*b*.5,y+t*h,.113,.014,.014,.096,edge)
      f.ball(x+s*(b*.5-.093),y+t*h,.121,.011,.012,.007,0x77776b)
    }
    f.bar(x+s*.074,y+h*.545,.117,.059,.086,.029,iron)
  }
  f.bar(x,y+h*.545,.145,.367,.023,.028,0x747560)
  f.bar(x+.035,y+h*.531,.156,.025,.084,.031,iron)
  // A narrow grille takes the cable from the louvres to the compressor.
  const a=49.348,v=4.232
  f.bar(a,v,.029,.325,.474,.069,0x211f19)
  for(let j=-1;j<=1;j++)f.bar(a+j*.091,v,.084,.012,.477,.02,iron)
  wire(f,[[47.56,5.487,.118],[47.883,5.458,.089],[48.836,4.903,.101],
    [49.096,4.59,.095],[a,4.316,.096]],.029,0xd9cbb1)
  wire(f,[[a,4.376,.095],[a,4.834,.103],[a+.047,4.941,.091],[51.35,4.99,.087]],.016,0xd9cbb1)
  wire(f,[[48.12,3.732,.068],[48.622,3.633,.089],[49.33,3.721,.093],
    [50.873,3.708,.097],[51.341,3.847,.102]],.012,iron)
  const A=50.226,V=4.636
  f.bar(A,V,.219,.961,.636,.368,0xc9c1ae)
  f.solid(A-.109,V,.412,new T.CircleGeometry(.279,28),0x454744)
  for(let j=1;j<=9;j++)f.solid(A-.109,V,.426,new T.TorusGeometry(.03*j,.004,4,24),0xaba699)
  f.solid(A-.109,V,.434,new T.CircleGeometry(.047,14),0xbab39e)
  f.bar(A+.339,V,.414,.151,.488,.029,0xbab29d)
  for(const s of S){
    f.bar(A+.351*s,V-.349,.209,.047,.042,.411,0xe0d2bd)
    f.bar(A+.351*s,V-.455,.18,.033,.417,.043,0xc9bfaa,0,1.013)
  }
  wire(f,[[A-.276,V-.338,.289],[A-.341,V-.484,.15],[A-.363,y+h,.078]],.034,0xbdb4a3)
}
