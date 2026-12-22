import * as T from 'three'
import {annaFrame,annaWire as wire} from './annaStreet.js'
import {arc} from './merchantsStone.js'
import {trim,shutters,consoleBracket,shopText,ironRail} from './melitaShops.js'
import {surface,glass} from './storefront.js'

// The side road at 181 is across the lane, not the start of this wall.
// Local distance is from St Ursula towards St Paul. The catalogue photos
// alternate between directions. VAL 1672 places the slatted box nearest
// St Paul, while the reverse in VAL 1675 puts the worn red case next to
// the plain bay, uphill of the wide green gallery.
const joint=31
export const melitaWeatheredCuts=[
  [2.707,1.242,.724,2.953],
  [7.956,1.241,.828,3.244],
  [11.929,1.361,.896,6.697],
  [15.572,1.804,1.125,4.068],
  [19.117,1.268,.936,3.186],
  [22.972,2.021,1.364,7.225],
  [26.586,1.433,1.037,3.543],
  [29.411,1.064,.863,6.875],
  [33.856,1.333,.987,3.434],
  [38.166,1.517,1.164,6.756],
  [42.194,1.433,.776,3.201]
]
const [corner,board,lowRail,round,small,arch,red,plain,stack,lace,blind]=melitaWeatheredCuts
const S=[-1,1],pi=Math.PI,stone='stone',aged='dark',light='light',
  iron=0x292824,rust=0x5a4230,steel=0x6e6c60,lead=0x847e74,cable=0x413930,
  ink=0x14181a,ash=0x474440,brass=0x9b794e,bronze=0x67523c,clay=0x82462e,
  pine=0x23463c,reed=0x446755,teal=0x31504a,forest=0x345440,shade=0x112920,
  plum=0x663839,crimson=0x891f24,redBead=0x976d5d,umber=0x564632,
  oak=0x976e48,ochre=0xb09364,cream=0xd5c7b1,chalk=0xe5dfd5,grey=0x696861
// Existing single-light reflections only. The street survey itself
// supplies the geometry and paint colours and is not a runtime texture.
const sample=q=>['mc-gallery',568,424,q]
const panes=[
  sample([337,138,348,145,349,168,337,163]),sample([357,151,367,156,369,181,358,176]),
  sample([376,161,385,166,387,192,377,188]),sample([392,173,401,179,404,206,394,201])
]
function course(f,x,y,b,h,d,c=stone){f.box(x,y,d*.446,b,h,d,c)}
function cap(f,x,y,b,d=.293){
  course(f,x,y-.127,b,.132,d*.617)
  course(f,x,y-.042,b+.113,.065,d*.756,light)
  course(f,x,y+.033,b+.192,.091,d)
}
function pack(f,[x,b,d],a,z,mat=stone){
  if(z>a)f.box(x,(a+z)/2,-d/2,b,z-a,d,mat)
}
function threshold(f,bay){
  const [x,b]=bay,v=Math.max(f.grade(x-b*.5),f.grade(x+b*.5))+.053
  pack(f,bay,v-.432,v,light)
  f.box(x,v-.124,.051,b+.148,.221,.207,stone)
  f.box(x,v-.021,.084,b+.121,.054,.252,light)
  return v
}
function surround(f,x,y,b,h,t=.14,d=.167,mat=stone){
  for(const s of S){
    course(f,x+(b+t)*.5*s,y+h/2,t,h,d,mat)
    course(f,x+(b+t*.219)*.5*s,y+h/2,t*.244,h,d+.059,light)
  }
  course(f,x,y+h+t*.5,b+2*t,t,d,mat)
}
// Tinted stone only where there is unmoulded wall. Reduce the
// relief at each opening edge to preserve the actual recesses.
// Broken limewash at shoulder height, the uneven damp crown above the
// brown cases and the vertical drain line are particularly clear in 1673.
function patina(f,top){
  if(!f.w.mats.stone?.clone)return
  const mat=f.w.mats.stone.clone()
  mat.vertexColors=true;mat.name='Melita · exposed limestone and salt'
  const rand=(x,y)=>{
    const v=Math.sin(x*127.1+y*311.7)*43758.5453
    return v-Math.floor(v)
  }
  const lerp=(a,b,t)=>a+t*(b-a)
  const grain=(x,y)=>{
    const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j
    return lerp(lerp(rand(i,j),rand(i+1,j),a),lerp(rand(i,j+1),rand(i+1,j+1),a),b)
  }
  const sq=x=>x*x
  function skin(a,b,Y,R){
    if(b-a<.01||R-Y<.03)return
    const mesh=new T.PlaneGeometry(b-a,R-Y,Math.max(2,Math.ceil((b-a)*5)),Math.ceil((R-Y)*4))
    const p=mesh.attributes.position,values=[]
    for(let j=0;j<p.count;j++){
      const u=(a+b)/2+p.getX(j),y=(Y+R)/2+p.getY(j)
      const v=y-f.grade(u),z=grain(3*u,1.61*y),r=grain(9*u,8*y)
      const mood=.32+.52*grain(u*.65,y*.42)+.21*r
      const stripe=y-7.12+.26*(.5-z)
      const wet=Math.exp(-Math.max(0,R-y)*.59)*(.28+.53*grain(2.7*u,.14*y)+.16*r)
      const damp=.33*Math.exp(-sq((u-31.272)*2.75))+.251*Math.exp(-sq((u-40.121)*4.4))
      const breakage=Math.exp(-sq(stripe*.67))*(.164+.495*grain(u*3,y*3))
      const foot=.218*Math.exp(-Math.max(v,0)*.942)
      const old=u>=joint,bright=u>15.93&&u<28.49
      const dark=foot+damp+wet*(old?.689:.182)+(old?.671:.26)*breakage
      const tint=Math.max(.36,(bright?1.073:1.005)+(mood-.633)*.116-dark)
      const warm=old?breakage:.0
      values.push(tint+.059*warm,tint-.038*warm,tint-.105*warm)
      const border=Math.min(u-a,b-u,y-Y,R-y)
      p.setZ(j,.009+.009*grain(u*4,y*7)+Math.min(1,Math.max(0,4*border))*warm*.019)
    }
    mesh.setAttribute('color',new T.Float32BufferAttribute(values,3))
    mesh.computeVertexNormals()
    f.solid((a+b)*.5,(Y+R)*.5,.002,mesh,mat)
  }
  // Stable grids at the two different roof heights. Each opening has
  // its own cap so the skin never spans an upper window in the same cut.
  for(const [a,b,R]of [[.016,joint,top],[joint,f.L-.019,top-2]]){
    let last=a
    for(const [x,w,,h]of melitaWeatheredCuts){
      if(x<a||x>b)continue
      skin(last,x-w/2-.003,1.7,R)
      skin(x-w/2-.003,x+w/2+.003,f.grade(x)+h+.001,R)
      last=x+w/2+.003
    }
    skin(last,b,1.7,R)
  }
}
function casement(f,x,y,b,h,paint,z=.097,rows=3,linen=false){
  f.bar(x,y+h/2,z-.038,b+.023,h+.03,.075,ink)
  for(const s of S){
    const u=x+s*b*.25
    if(linen){
      f.bar(u,y+h/2,z+.018,b*.488,h-.089,.026,0xaca797)
      for(let j=0;j<5;j++)f.bar(u+(j-2)*b*.079,y+.516*h,z+.036,.03*b,h*.86,.02,0x999688)
    }else surface(f,panes[(Math.round(x)+2+s)%4],u,y,z+.021,b*.481,h)
    trim(f,u,y+h/2,z+.065,b*.481-.044,h-.051,.05,paint,.054)
    for(let j=1;j<rows;j++)f.bar(u,y+h*(j/rows),z+.071,b*.463,.033,.049,paint)
  }
  glass(f.w,f,x,y+.033,z+.058,b-.073,h-.071)
}
function louvres(f,x,y,b,h,col,z=.084){
  f.bar(x,y+h/2,z-.028,b+.053,h+.048,.063,ink)
  shutters(f,x,y,z,b,h,col,false)
  trim(f,x,y+h*.5,z+.066,b-.022,h-.039,.053,col,.058)
  f.bar(x,y+h*.487,z+.093,b-.072,.061,.072,col)
}
function vent(f,x,y,b,h,n=4,c=lead){
  f.bar(x,y+h*.5,.056,b,h,.057,ink)
  for(let j=0;j<n;j++)f.bar(x+(j/(n-1)-.5)*(b-.025),y+h*.5,.112,.033,h,.032,c)
  for(const k of [.047,.496,.938])f.bar(x,y+h*k,.128,b,.025,.036,c)
}
function ironHook(f,x,y,z,c){
  f.bar(x,y,z,.121,.192,.051,c)
  f.solid(x,y,z+.039,new T.TorusGeometry(.094,.017,5,14),c)
  f.ball(x,y+.013,z+.112,.063,.068,.085,bronze,8)
  f.ball(x,y+.013,z+.166,.047,.049,.042,brass,7)
}
// Keep the shadow of the arch on the inside of the opening. Four
// independent courses make the flat-topped segmental hood at no. 9.
function soffit(f,[x,b,d],a,r,h,mat){
  const p=new T.Shape()
  p.moveTo(-b/2,h-a+.01)
  for(let j=0;j<=24;j++){
    const t=j*pi/24
    p.lineTo(-b*.5*Math.cos(t),r*Math.sin(t))
  }
  p.lineTo(b/2,h-a+.01);p.closePath()
  f.solid(x,a,-d,new T.ExtrudeGeometry(p,{depth:d,bevelEnabled:false}),mat)
}
function entrance(f,bay,c,kind='simple'){
  const [x,b,d,H]=bay,y=threshold(f,bay),end=f.grade(x)+H,z=-d+.093
  const segment=kind==='segment',archway=kind==='round',boss=kind==='boss'
  const height=segment?2.884:archway?3.027:bay===lace?3.011:bay===lowRail?3.105:bay===plain?2.844:end-y
  const door=archway?height:height-(kind==='fan'?.584:0)
  const colour=boss?0x5a1920:c===pine?0x162f29:c===oak?0x604533:ink
  f.bar(x,y+height/2,z-.069,b,height,.095,ink)
  if(bay===blind){
    f.bar(x,y+height/2,z,b,height,.104,lead)
    for(let j=-7;j<=7;j++)f.bar(x+j*.09,y+height*.439,z+.056,.04,height*.878,.054,grey)
    for(let j=0;j<7;j++)f.bar(x,y+height-.065-.061*j,z+.083,b-.126,.039,.049,cream,0,.42)
    surround(f,x,y,b,height,.121,.129,aged)
    return y
  }
  for(const s of S){
    const a=x+s*b*.25
    f.bar(a,y+door/2,z,b*.491,door,.083,c)
    trim(f,a,y+door/2,z+.055,b*.472-.05,door-.092,.061,c,.052)
    const rows=segment||boss?[[.103,.132],[.342,.246],[.74,.439]]:[[.196,.281],[.664,.548]]
    for(const [u,v]of rows){
      const w=b*.5-.199,h=door*v
      f.bar(a,y+door*u,z+.044,w,h,.026,colour)
      trim(f,a,y+door*u,z+.067,w,h,.039,c,.043)
      f.bar(a,y+door*u,z+.078,w-.096,h-.093,.033,c)
      if(segment||boss)trim(f,a,y+door*u,z+.101,w-.148,h-.156,.019,boss?0x9c3934:0x45564a,.028)
    }
    if(boss||segment)ironHook(f,x+s*b*.228,y+door*.502,z+.121,boss?0x813832:bronze)
    else f.ball(x+s*b*.112,y+1.197,z+.145,.034,.037,.049,brass,7)
  }
  if(kind==='fan'){
    for(const s of [-.368,-.185,0,.185,.368])
      f.bar(x+s*b,y+height-.298,z+.024,.023,.588,.023,steel)
    f.bar(x,y+height-.078,z+.021,b,.046,.063,ash)
  }
  if(!segment&&!archway){
    if(boss)surround(f,x,y,b,height,.192,.188,light)
    else if(kind!=='simple')surround(f,x,y,b,height,.147,.138,stone)
    return y
  }
  const r=segment?.311:b*.477,spring=y+height,finish=segment?y+4.261:end
  soffit(f,bay,spring,r,finish,archway?aged:stone)
  f.bar(x,spring+r/2,z-.036,b,r+.015,.076,archway?ink:c)
  if(archway){
    for(let j=-7;j<=7;j++){
      const a=j*.2,dx=Math.sin(a)*b*.476,h=Math.cos(a)*r
      f.bar(x+dx/2,spring+h/2,z+.047,.019,Math.hypot(dx,h),.023,iron,-Math.atan2(dx,h))
    }
  }else f.bar(x,spring+r*.437,z+.061,.037,r,.069,c)
  for(const s of S){
    course(f,x+s*(b/2+.171),y+height/2,.338,height,.219,segment?light:aged)
    course(f,x+s*(b/2+.05),y+height/2,.086,height,.243,stone)
    for(const [v,H,w,z]of [[-.198,.117,.439,.29],[-.103,.087,.523,.384],[.009,.115,.532,.437]])
      course(f,x+s*(b*.5+.213),spring+v,w,H,z,segment?stone:aged)
  }
  if(archway){
    arc(f,x,spring,.088,b,r,.252,.212,aged)
    arc(f,x,spring,.134,b+.473,r+.203,.169,.219,aged)
    course(f,x,end+.127,b+1.071,.251,.183,aged)
    return y
  }
  for(const [scale,t,z,mat]of [[0,.09,.163,light],[.074,.11,.258,stone],[.167,.09,.309,aged],
    [.245,.166,.413,stone],[.391,.089,.546,light],[.47,.107,.614,stone]]){
    arc(f,x,spring,z*.493,b+scale*2,r+scale*.72,t,z,mat,22)
  }
  return y
}
function stoneKnee(f,x,y,d,b,h,short=false){
  // The ochre cases have an angular limestone knee rather than the
  // carved volute under the galleries near St Ursula.
  const p=new T.Shape()
  p.moveTo(0,0);p.lineTo(d,0);p.lineTo(d,-h*.387)
  p.lineTo(d*(short?.548:.432),-h);p.lineTo(0,-h);p.closePath()
  const g=new T.ExtrudeGeometry(p,{depth:b,bevelEnabled:false}).rotateY(-pi/2)
  f.solid(x+b*.5,y,-.023,g,stone)
  f.box(x,y-.037,d*.479,b+.092,.093,d+.044,light)
}
function shelf(f,x,y,b,d,n,h,type=0){
  f.box(x,y-.087,d*.494,b+.152,.164,d+.116,type===2?aged:stone)
  f.box(x,y-.193,d*.489,b+.056,.051,d+.086,light)
  for(let j=0;j<n;j++){
    const a=x+(j/(n-1)-.5)*(b-.376)
    if(type===1)consoleBracket(f,a,y-.211,d,.332,h)
    else stoneKnee(f,a,y-.22,d,.307,h,type===2)
  }
}
function raised(f,x,y,z,b,h,col,frame){
  f.bar(x,y,z,b,h,.056,frame)
  trim(f,x,y,z+.038,b-.049,h-.058,.049,col,.061)
  f.bar(x,y,z+.037,b-.141,h-.132,.054,col)
  trim(f,x,y,z+.074,b-.19,h-.189,.023,frame,.035)
}
function aprons(f,x,y,b,h,d,col,bead,mode){
  const v=y+h*.512
  f.bar(x,v,d-.049,b,h-.117,.102,col)
  if(mode==='slats'){
    f.bar(x,v,d+.021,b-.089,h-.158,.059,0x4d3a2b)
    for(let j=0;j<=26;j++){
      const a=x+(j/26-.5)*(b-.103)
      f.bar(a,v,d+.076,j%13===0?.129:.052,h-.178,.078,[ochre,oak,0xac8a60,0x866c49][j%4])
    }
    return
  }
  if(mode==='boss'){
    for(const s of S){
      const u=x+s*b*.227,w=b*.452
      f.bar(u,v,d+.007,w,h*.83,.091,s>0?0x785149:0x744944)
      trim(f,u,v,d+.076,w-.031,h*.771,.053,col,.056)
      for(const i of S)for(const j of S)
        f.bar(u+(w*.5-.095)*i,v+j*(h*.383-.09),d+.087,.211,.063,.061,col,-i*j*.787)
    }
    f.bar(x,v,d+.107,.084,h*.801,.083,bead)
    for(const [r,z,c]of [[.138,.134,col],[.104,.172,bead],[.078,.197,col]])
      f.solid(x,v,d+z,new T.TorusGeometry(r,.024,5,16),c)
    f.ball(x,v,d+.201,.064,.063,.049,0x623c38,7)
  }else if(mode==='washed'||mode==='umber'){
    raised(f,x,v,d+.024,b-.132,h-.206,col,bead)
    // Projecting pegs and rough edges in the two unpainted aprons.
    for(let j=0;j<7;j++){
      const a=x+(b-.238)*(j/6-.5)
      f.bar(a,y+h-.132,d+.121,.056,.062,.174,mode==='washed'?oak:umber)
      f.ball(a,v-.036,d+.104,.013,.013,.017,rust,5)
    }
  }else{
    const same=mode==='three'
    for(const j of [-1,0,1]){
      const w=same?b*.305:b*(j?.217:.468),a=x+j*(same?.313:.354)*b
      raised(f,a,v,d+.019,w,h-.181,col,bead)
    }
  }
  if(['washed','umber','boss'].includes(mode)){
    for(let j=0;j<44;j++){
      const a=x+b*.818*(.5-Math.abs(Math.sin(37.78*j))),k=.253*Math.cos(j*16.61)
      if(Math.abs(x-a)<.151&&mode==='boss')continue
      f.bar(a,v+k*h,d+.099,.019+.053*(j%7)/6,.008+(j%4)*.007,.014,
        [0x987a5c,0x68503d,0xa07f5d,0xa4957a][j%4],Math.cos(j)*.294)
    }
  }
}
// Each box has its own return lights, glazing and casement rails.
// The two centre lights on the slatted balcony are open to a shadowed
// reveal. A panel painted black over a reflection would read as glass.
function gallery(f,x,y,b,h,d,n,col,bead,mode){
  const a=h*.293,m=h*.745,B=(b-.13)/n,brown=mode==='slats'||mode==='washed'||mode==='umber'
  const green=mode==='high'||mode==='three',eave=mode==='three'?.423:brown?.277:.237
  const open=mode==='slats'
  f.bar(x,y+h*.493,d*.406,b-.101,h-.097,d*.787,0x2a2822)
  aprons(f,x,y,b,a,d,col,bead,mode)
  for(const [v,t,w,k,c]of [[.052,.093,.097,.116,bead],[.123,.039,.054,.108,col],[a-.066,.071,.115,.193,bead],
    [a+.019,.081,.055,.164,col],[m,.066,.071,.126,bead],[h-.183,.139,.184,.214,col],
    [h-.099,.067,.237,.266,bead],[h-.044,.073,eave+.096,eave*1.632,green?shade:umber]])
    f.bar(x,y+v,d*.493,b+w,t,d+k,c)
  for(let j=0;j<n;j++){
    const u=x+B*(j-(n-1)/2),clear=open&&(j===1||j===2)
    if(!clear){
      const linen=mode==='washed'||mode==='three'||open
      if(linen){
        const c=mode==='washed'?0xd4cebe:open?0xc1c0b2:0xacaeaa
        f.bar(u,y+(a+m)*.5,d+.004,B-.036,m-a-.066,.039,c)
        for(const s of S)f.bar(u+s*B*.334,y+(a+m)*.5,d+.024,B*.111,m-a-.082,.017,0xbebbae)
      }else{
        f.bar(u,y+(a+m)*.5,d-.056,B-.046,m-a-.074,.056,0x66696a)
        surface(f,panes[(j+Math.round(x))%4],u,y+a+.048,d+.018,B-.058,m-a-.089)
      }
      if(open)f.bar(u,y+(a+m)*.5,d+.067,B,.028,.026,bead)
    }else{
      f.bar(u,y+(a+m)*.5,d*.807,B,m-a,.039,0x141211)
      f.bar(u+(j===1?1:-1)*B*.469,y+(a+m)*.5,d*.899,.044,m-a,d*.236,bead)
    }
    f.bar(u,y+(h+m-.17)*.5,d-.022,B-.042,h-m-.221,.073,brown?0x726957:0x7f8884)
    trim(f,u,y+(h+m-.175)*.5,d+.045,B-.032,h-m-.19,.044,col,.052)
    f.bar(u+B*.392,y+a+.248,d+.081,.031,.127,.057,brown?0x70593b:brass)
    for(const v of [a+.186,m-.209])f.bar(u-B*.442,y+v,d+.083,.023,.086,.039,bead)
  }
  for(let j=0;j<=n;j++){
    const u=x+(j-n*.5)*B
    f.bar(u,y+(a+h-.156)/2,d+.034,j===0||j===n?.103:.079,h-a-.154,.096,col)
    f.bar(u-.012,y+(a+m)*.5,d+.079,.028,m-a-.069,.036,bead)
  }
  for(const s of S){
    const u=x+s*(b*.5-.023)
    f.bar(u,y+a*.506,d*.498,.075,a-.087,d-.092,col)
    if(open){
      for(let j=0;j<8;j++)f.bar(u+s*.063,y+a*.507,d*(.126+.099*j),.084,a-.166,.042,j%3===1?oak:ochre)
    }else{
      f.bar(u+s*.049,y+a*.522,d*.491,.025,a-.228,d-.244,bead)
      f.bar(u+s*.068,y+a*.519,d*.491,.028,a-.344,d-.319,col)
    }
    for(const [start,H]of [[a,m-a],[m,h-m-.166]]){
      const v=y+start+H*.5
      f.bar(u,v,d*.501,.073,H,d-.114,brown?0x534e43:0x697476)
      for(const t of S){
        f.bar(u+s*.053,v,d*.497+t*(d-.122)*.51,.065,H,.073,col)
        f.bar(u+s*.047,v+t*H*.471,d*.502,.061,.063,d-.087,bead)
      }
    }
  }
  if(open){
    for(const s of S)glass(f.w,f,x+s*B*1.5,y+a+.052,d+.063,B-.069,m-a-.101)
    for(const s of S)wire(f,[[x+s*(b*.5-.052),y+m-.381,d+.013],[x+s*(b*.5-.051),y+m-.369,d+.831]],.019,iron,3)
  }else glass(f.w,f,x,y+a+.038,d+.062,b-.172,m-a-.087)
  if(brown){
    const count=Math.ceil(b/.107)
    for(let j=0;j<=count;j++)
      f.bar(x+(j/count-.5)*(b+.344),y+h-.005,d*.552,.061,.028,d+.379,j%4?0x695540:0x756450,0,.031)
  }
}
// Overlapping ogival arches and opposed curls replace the plain
// vertical rail at this one spot in the downhill and uphill photographs.
function ironLace(f,x,y){
  const D=.809,B=2.347,c=0x63472f,top=1.049
  f.bar(x,y-.04,D*.48,B+.097,.095,D+.055,iron)
  f.bar(x,y-.102,D*.967,B+.097,.044,.062,rust)
  for(const v of [.031,.117,.905,1.007,top]){
    f.bar(x,y+v,D,B+.059,v===top?.043:.023,v===top?.067:.027,c)
    for(const s of S)f.bar(x+s*B*.5,y+v,D*.499,.026,.027,D,c)
  }
  const N=14,pitch=B/N
  for(let j=0;j<=N;j++){
    const a=x+(j/N-.5)*B
    f.bar(a,y+.374,D,.019,.735,.019,c)
    if(j%2===0)f.bar(a,y+.689,D,.043,.033,.05,lead)
    if(j===N)continue
    for(const s of S){
      const start=a+pitch*.5*(1-s)
      wire(f,[[start,y+.642,D],[start+s*.018,y+.747,D],[start+s*.052,y+.837,D],
        [start+s*pitch*.5,y+.898,D]],.011,j%3?rust:steel,6)
      const pts=[]
      for(let k=0;k<=11;k++){
        const r=.057*(1-k*.071),ang=pi*(k*.155-.5)
        pts.push([a+pitch*(s<0?.224:.776)+s*r*Math.cos(ang),y+.956+r*Math.sin(ang),D])
      }
      wire(f,pts,.009,c,12)
    }
    f.solid(a+.5*pitch,y+.072,D,new T.TorusGeometry(.033,.008,4,8),c)
  }
  for(const s of S){
    f.bar(x+s*B*.499,y+.5,D,.041,top,.047,c)
    for(let j=0;j<4;j++)f.bar(x+s*B*.5,y+.512,.139+j*.17,.022,1.027,.021,rust)
    wire(f,[[x+s*B*.443,y-.829,.042],[x+s*B*.443,y-.45,.086],
      [x+s*B*.443,y-.202,.318],[x+s*B*.443,y-.102,D]],.028,iron,9)
  }
  for(let j=-2;j<=2;j++){
    const a=x+j*.358,z=.519+.091*Math.sin(j*4.4)
    f.column(a,y+.118,z,.133,.097,.222,j%2?clay:0x654637,8)
    f.column(a,y+.229,z,.146,.146,.058,rust,8)
    f.column(a,y+.257,z,.119,.119,.013,0x31271c,8)
    for(let i=0;i<(j+2)%4;i++)f.bar(a+.053*Math.sin(i*2),y+.331,z,.013,.21+i*.069,.011,0x5b533b,.317*i)
  }
}
function parking(f,x,y){
  const z=.154
  f.bar(x,y-.504,.082,.041,1.336,.046,steel)
  f.bar(x,y,z-.063,.493,.493,.067,iron)
  f.bar(x,y,z-.018,.451,.452,.032,chalk)
  f.bar(x,y+.137,z+.007,.129,.116,.022,0x203e84)
  shopText(f,x,y+.137,z+.026,.077,.107,'P','#f9faf8')
  for(const [v,t,W,h]of [[.04,'RESERVED FOR',.363,.044],[-.019,'CHINA CULTURAL',.396,.048],
    [-.073,'CENTRE',.219,.048],[-.163,'Permit Holders Only',.403,.039]])
    shopText(f,x,y+v,z+.007,W,h,t,'#282828')
  for(const s of S)f.ball(x+s*.189,y+.178,z+.014,.012,.012,.012,brass,5)
}
function brownEnd(f,top){
  const x=stack[0],a=lace[0],v=entrance(f,lace,oak),g=f.grade(x),deck=v+3.662
  // Under the open ironwork there is a dark timber opening. The
  // temporary hoarding below this balcony is deliberately excluded.
  pack(f,lace,v+3.009,deck)
  casement(f,a,deck,lace[1],f.grade(a)+lace[3]-deck,0x674832,-.249,3,true)
  ironLace(f,a,deck)
  f.bar(a+.797,deck+1.129,.129,.238,.283,.193,rust)
  f.bar(a+.797,deck+1.158,.239,.159,.141,.048,chalk)
  f.bar(a+.797,deck+1.382,.118,.092,.129,.046,iron)
  const Y=deck+3.907
  shelf(f,a,Y,3.047,1.11,2,.792)
  gallery(f,a,Y,3.023,3.017,1.093,4,0x92734d,umber,'slats')
  const railY=Y+3.787
  shelf(f,a,railY,2.886,1.001,2,.507,1)
  casement(f,a,railY,1.377,2.645,lead,.094,3,true)
  ironRail(f,a,railY,2.871,.961)
  for(let j=-10;j<=10;j++){
    const u=a+j*.129
    for(const h of [.116,.818])f.solid(u,railY+h,.966,new T.TorusGeometry(.044,.01,4,9),rust)
  }
  entrance(f,stack,0x594330,'fan')
  const lower=g+4.646,upper=lower+3.377
  shelf(f,x,lower,2.463,1.039,2,.688)
  gallery(f,x,lower,2.421,2.932,1.023,3,ochre,0x725635,'washed')
  shelf(f,x,upper,2.657,1.087,2,.162,2)
  gallery(f,x,upper,2.636,3.028,1.047,4,0x84725c,0x615449,'umber')
  const V=top-3.858
  louvres(f,x,V,1.336,2.437,0x786d5d)
  surround(f,x,V-.076,1.445,2.607,.121,.139)
  course(f,x,V-.157,1.873,.176,.199,aged)
  for(const s of S){
    const u=x+s*.911
    f.bar(u,V+.036,.271,.017,.029,.529,iron,0,.082)
    wire(f,[[u,V+.013,.518],[u+s*.166,V-.517,.479],[u+s*.308,upper+2.013,.576]],.007,steel,9)
  }
  // Weathered stays between the two projecting boxes. One low piece
  // is bent and one has a hair-thin second line tied to it.
  for(const [u,y,d,s,t]of [[x+1.257,upper+1.232,1.001,1,.631],[a-1.409,Y+1.186,1.059,-1,.736],
    [a+1.337,Y+1.213,1.041,1,.574]]){
    f.bar(u+s*.057,y+.043,d+t*.489,.047,.043,t,steel,0,-.121)
    wire(f,[[u,y,d+t],[u-s*.107,y+.531,d+.194],[u-s*.128,y+1.215,d]],.009,rust,7)
  }
  wire(f,[[x+1.198,upper+1.531,1.097],[x+1.399,upper+1.069,1.687],
    [a-1.496,Y+1.043,1.775],[a+1.444,Y+1.134,1.647]],.007,iron,17)
  entrance(f,blind,lead)
  parking(f,40.648,f.grade(40.648)+2.162)
  // Shallow double shutters on the bare St Paul return. One leaf is
  // seen almost edge-on looking back from the pair at number 9.
  const b=41.902,p=f.grade(b)
  louvres(f,b,p+4.352,1.08,1.775,0x625d53)
  casement(f,b,p+8.555,1.294,2.427,reed)
  for(const s of S){
    const a=b+s*.747
    f.bar(a,p+9.761,.319,.104,2.446,.582,forest)
    for(let j=0;j<25;j++)f.bar(a+s*.066,p+8.615+.095*j,.346,.053,.044,.567,0x557254)
  }
  vent(f,41.982,p+12.174,.702,1.139,4,ash)
  course(f,(joint+f.L)/2,top-.1,f.L-joint,.205,.156,aged)
}
function segmentEntrance(f){
  const x=arch[0],y=entrance(f,arch,0x3d4b3d,'segment'),h=f.grade(x)+arch[3],v=y+4.261
  const b=1.219,B=arch[1],d=arch[2]
  for(const s of S)f.box(x+s*(B+b)/4,(v+h)/2,-d*.5,(B-b)/2,h-v,d,stone)
  louvres(f,x,v,b,h-v,0x384941,-.195)
  f.box(x,v-.061,.041,b+.063,.132,.13,light)
  for(const s of S){
    const u=x+s*.43
    wire(f,[[u,v,-.057],[u-.068,v-.367,.12],[u+.024,v-.781,.179],[u-.029,v-1.039,.097]],.013,rust,9)
  }
}
function ninth(f){
  const x=red[0],u=small[0],a=arch[0],v=f.grade(red[0]),g=f.grade(arch[0]),z=f.grade(small[0])
  entrance(f,red,crimson,'boss')
  const y=v+4.628
  shelf(f,x,y,2.397,1.06,2,.743)
  gallery(f,x,y,2.356,2.81,1.025,3,plum,redBead,'boss')
  wire(f,[[x-1.133,y-.183,1.122],[x-.817,y-.361,1.175],[x-.314,y-.284,1.149],
    [x+.123,y-.388,1.103],[x+1.14,y-.179,1.15]],.012,lead,13)
  const high=g+8.364
  segmentEntrance(f)
  shelf(f,a,high,3.963,1.206,3,.781)
  gallery(f,a,high,3.959,3.179,1.145,4,forest,0x1a3b30,'high')
  for(const m of [x-.445,u+.712]){
    casement(f,m,high-.035,1.379,3.116,ash,.08,5)
    surround(f,m,high-.13,1.537,3.317,.138,.181,light)
    cap(f,m,high+3.426,2.06,.473)
    cap(f,m,high-.121,1.829,.309)
    for(const j of [-1,1])f.bar(m+j*.272,high+1.507,.158,.019,3.104,.042,ash)
  }
  entrance(f,small,teal,'fan')
  shelf(f,u,z+4.157,2.423,1.105,2,.61)
  gallery(f,u,z+4.157,2.407,2.902,1.09,3,0x22524a,0x12382f,'three')
  louvres(f,17.419,z+4.327,.763,2.3,pine)
  louvres(f,17.368,z+1.057,.702,1.334,pine)
  const v0=entrance(f,plain,0x66513e)
  pack(f,plain,v0+2.833,v0+4.661)
  casement(f,plain[0],v0+4.658,plain[1],f.grade(plain[0])+plain[3]-v0-4.658,0x7d4942,-.461,2,true)
  for(const j of [-1,0,1]){
    const A=plain[0]+j*.169,V=f.grade(plain[0])+plain[3]+.273
    f.bar(A,V,.094,.146,.209,.059,ash)
    for(let k=-3;k<=3;k++)f.bar(A,V+k*.026,.134,.153,.015,.025,lead)
  }
  vent(f,31.176,g+2.354,.742,2.001,5,0x989997)
  const v1=high+3.806,B=30.866-17.825
  course(f,24.345,v1,B,.104,.178,stone)
  // The top of this street wall is seen at a steep angle. Sparse high
  // lights sit above the green case. Their exact dimensions are inferred.
  for(const U of [19.674,23.043,26.338,29.237]){
    casement(f,U,v1+1.149,.899,1.469,0x6a6150)
    course(f,U,v1+1.091,1.167,.123,.192,stone)
  }
}
function seaEnd(f,top){
  const x=lowRail[0],a=board[0],A=round[0],b=corner[0]
  const y=entrance(f,lowRail,0x4a3428),v=y+3.679
  pack(f,lowRail,y+3.099,v)
  casement(f,x,v,lowRail[1],f.grade(x)+lowRail[3]-v,oak,-.211,3,true)
  shelf(f,x,v,1.842,.649,2,.38,1)
  ironRail(f,x,v,1.771,.642)
  entrance(f,round,pine,'round')
  const g=f.grade(A)
  cap(f,A,g+4.722,3.221,.233)
  casement(f,A,g+5.486,1.207,2.268,ash)
  surround(f,A,g+5.432,1.273,2.395,.114,.126)
  course(f,A,g+5.374,1.542,.109,.222,light)
  entrance(f,board,teal,'fan')
  const base=f.grade(x)+7.64
  for(const [u,h,B]of [[x,base,3.173],[a,base-.226,3.204]]){
    shelf(f,u,h,B,1.096,3,.776,1)
    gallery(f,u,h,B-.052,2.941,1.072,4,reed,pine,'high')
  }
  louvres(f,a,f.grade(a)+4.34,1.211,2.132,pine)
  // The small sign is visible in profile only. No shop name assigned.
  for(const h of [3.74,4.281])f.bar(a-.321,f.grade(a)+h,.512,.044,.042,1.01,iron)
  f.bar(a-.319,f.grade(a)+4.033,.699,.104,.581,.858,0x373a33)
  f.bar(a-.319,f.grade(a)+4.033,.693,.121,.498,.763,cream)
  // Two green cases are visible together below the round arch. At the
  // turn to St Ursula retain a paler base and an unlettered service bay.
  entrance(f,corner,pine)
  vent(f,5.169,f.grade(5.169)+.578,.944,1.576,6,steel)
  const deck=f.grade(b)+4.29
  for(const u of [1.971,4.719]){
    louvres(f,u,deck,1.231,2.447,u<3?forest:teal)
    course(f,u,deck-.089,1.378,.158,.214)
    casement(f,u,deck+3.791,1.069,2.273,lead)
    course(f,u,deck+3.752,1.244,.155,.207)
  }
  const middle=8.51
  course(f,middle,base+3.23,middle*2,.153,.234,light)
  for(const u of [1.974,4.728,7.991,11.958,15.672]){
    casement(f,u,base+3.815,1.253,2.238,0x747568,.099,3,true)
    course(f,u,base+3.721,1.47,.157,.201)
    vent(f,u,top-2.482,.819,.982,4,grey)
  }
  cap(f,middle,base+6.416,16.826,.393)
  course(f,joint*.5,top-.11,joint,.157,.177)
}
function serviceRuns(f){
  // Leads follow the exposed seam, dip under the enclosed cases and
  // double back at the three small vents by the plain sandstone pier.
  const line=[
    [6.446,6.857,.124],[9.344,6.679,.174],[10.721,6.668,.179],[13.328,6.801,.183],
    [14.517,7.66,.212],[16.514,7.734,.206],[17.446,7.003,.154],[18.42,6.961,.161],
    [20.517,6.528,.186],[21.228,6.635,.218],[21.811,6.809,.393],[22.937,7.053,.612],
    [24.41,6.878,.397],[25.151,6.888,.191],[27.567,6.688,.166],[28.447,7.375,.174],
    [30.044,7.506,.086],[30.77,7.576,.162],[31.814,6.988,.147],[33.116,7.181,.131],
    [35.313,7.124,.109],[36.556,7.299,.102],[38.45,7.192,.182],[40.126,7.443,.136],
    [40.81,7.599,.154],[43.771,7.882,.141]]
  wire(f,line,.015,cable,69)
  wire(f,line.map(([x,y,z],j)=>[x,y+.059+Math.sin(j*9)*.056,z+.033]),.009,lead,69)
  for(const k of [0,1,2]){
    const path=[[25.728,10.212,.171],[26.267,10.526,.219],[27.386,10.792,.147],
      [29.221,10.957,.152],[30.822,11.201,.117],[31.295,11.306,.183],[32.086,10.842,.199],
      [33.414,10.946,.141],[35.428,11.311,.159],[36.732,11.489,.14],[38.519,11.184,.196],
      [40.252,11.799,.124],[42.416,11.728,.145],[43.77,11.609,.143]]
    wire(f,path.map(([x,y,z],j)=>[x,y+k*.044+.032*Math.sin(j*2.77+k),z]),.011,k?cable:ash,53)
  }
  for(const [a,H,lo]of [[30.527,16.3,3.778],[32.017,15.34,4.147],[35.969,14.63,8.933],[40.226,14.381,4.006]]){
    const pts=[[a,H,.084],[a-.141,H-1.376,.117],[a+.017,H-2.294,.176],[a-.029,lo+(H-lo)*.52,.122],
      [a-.153,lo+1.644,.156],[a+.097,lo+.716,.203],[a+.068,lo,.176]]
    wire(f,pts,.012,cable,23)
  }
  wire(f,[[29.887,7.613,.171],[30.192,7.454,.193],[30.563,7.391,.148],
    [30.602,7.672,.176],[30.227,7.669,.218],[30.051,7.461,.259]],.012,iron,15)
}
export function melitaWeathered(w,face,top=21){
  const f=annaFrame(w,face)
  patina(f,top)
  seaEnd(f,top)
  ninth(f)
  brownEnd(f,top-2)
  serviceRuns(f)
  f.finish()
  return true
}
