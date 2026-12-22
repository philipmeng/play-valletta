import * as T from 'three'
import {surface,glass} from './storefront.js'

// Coordinates along the actual ring edges. The portal order comes from the
// two mapped addresses and the street views, with the other bays interpolated.
// Entries are [centre, clear width, depth, height from the pavement].
const restaurant=261427490,corner=1224769990,housing=3509826
const entries=new Map([
  [restaurant+'-1',[[2.456,1.193,2.23,3.07],[5.607,1.157,.529,2.71],[10.469,1.436,.466,2.491],
    [15.471,1.237,.422,2.774],[21.628,1.353,.445,2.697],[26.155,1.315,.523,2.655],
    [31.265,1.383,.597,2.739],[35.894,1.47,.627,2.968]]],
  [corner+'-1',[[1.586,1.136,.47,2.627],[3.175,1.05,.465,2.474]]],
  [corner+'-2',[[3.637,1.187,.458,2.537],[7.511,1.315,.571,2.753],[11.431,1.155,.42,2.692],[14.042,1.222,.445,2.591]]],
  [housing+'-3',[[6.138,1.817,.778,3.334],[36.75,2.71,1.23,3.482],[65.151,1.821,.78,3.411]]]
].map(([k,v])=>[k,v.map(([centre,width,depth,height])=>({centre,width,depth,height}))]))

export function horzaDoors(id,edge){return entries.get(id+'-'+edge)}
export function horza(w,face,id,edge,bays,piece){
  const doors=horzaDoors(id,edge)
  if(!doors)return false
  const bar=(u,y,d,b,h,t,c,tilt=0)=>piece?piece(face,u,y,d,b,h,t,c,Math.min(b,h)<.091,tilt):face.box(u,y,d,b,h,t,c,tilt)
  const f={...face,w,bar}
  if(id===housing){tenement(f,bays,doors);return true}
  if(id===corner)for(const bay of bays)bay.roof=5.047
  if(id===corner&&edge===1){
    for(const v of doors)entry(f,v,teal,false)
    eastFacing(f)
  }else westHouses(f,id===corner,bays,doors)
  return true
}

const pi=Math.PI,sides=[-1,1],ash='light',ochre='stone',old='dark'
const iron=0x292b28,teal=0x1e3b37,sea=0x416059,navy=0x253342,burgundy=0x431e1c
const bark=0x291d1b,cream=0xe3d8bd,gilt=0xb58e4e,ink=0x162127
const flats=q=>['hz-flats',2048,1352,q],east=q=>['hz-window',1280,956,q]
const pale=flats([834,451,889,432,888,571,835,580])
const shade=flats([1148,463,1184,491,1182,598,1149,579])
const glint=flats([843,228,894,211,894,347,843,361])
const shutter=flats([1168,1243,1212,1243,1212,1320,1168,1320])
const relief=['hz-dusk',1280,960,[1241,577,1268,573,1269,613,1243,615]]

function rim(f,u,y,d,b,h,t,n,c){
  for(const s of sides){
    f.bar(u+s*(b-t)/2,y+h/2,d,t,h,n,c)
    f.bar(u,y+t/2+(1+s)*(h-t)/2,d,b-t,t,n,c)
  }
}
function wire(f,p,r,c){
  const path=new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q)))
  f.solid(0,0,0,new T.TubeGeometry(path,p.length*2,r,5),c)
}
function arch(f,u,y,d,b,r,t,n,c){
  const profile=new T.Shape()
  profile.absellipse(0,0,b/2+t,r+t,0,pi,false,0)
  profile.lineTo(-b/2,0);profile.absellipse(0,0,b/2,r,pi,0,true,0)
  profile.closePath()
  f.solid(u,y,d,new T.ExtrudeGeometry(profile,{depth:n,bevelEnabled:false,curveSegments:14}),c)
}
// Clip both families of crossing strips to the aperture. The knots on the
// restaurant transom are really visible through the gaps around its sign.
function lattice(f,u,y,d,b,h,pitch,c,round=false){
  for(const s of sides){
    for(let k=-Math.floor((b+h)/pitch/2);k<=(b+h)/pitch/2;k++){
      const a=k*pitch
      let l=Math.max(-b/2,-h/2-a),r=Math.min(b/2,h/2-a)
      if(round){
        const e=(h*2/b)**2,p=a+h/2,D=h*h*(e+1)-e*p*p
        if(D<=0)continue
        l=Math.max(l,(-p-Math.sqrt(D))/(1+e));r=Math.min(r,(-p+Math.sqrt(D))/(1+e))
      }
      if(r-l<.015)continue
      f.bar(u+s*(l+r)/2,y+h/2+a+(l+r)/2,d+s*.004,Math.SQRT2*(r-l),.015,.018,c,s*pi/4)
    }
  }
}
function fanlight(f,u,y,b,r,colour){
  const a=new T.Shape()
  a.absellipse(0,0,b/2,r,0,pi,false);a.lineTo(b/2,0)
  f.solid(u,y,.034,new T.ShapeGeometry(a,16),ink)
  lattice(f,u,y,.058,b,r,.194,colour,true)
  arch(f,u,y,.018,b,r,.147,.124,ash)
  arch(f,u,y,.121,b,r,.041,.058,ochre)
  for(const s of sides)f.box(u+s*(b+.138)/2,y,.112,.218,.102,.147,ash)
}
function cornice(f,x,y,b,d=.29){
  for(const [dy,t,k,m] of [[-.251,.124,.39,ochre],[-.159,.055,.54,ash],[-.086,.098,.76,ochre],[.007,.074,.95,ash],[.071,.051,1,ochre]])
    f.box(x,y+dy,d*k*.5,b,t,d*k,m)
}
function vent(f,u,y,b,h,c=iron,belly=false){
  f.box(u,y+h/2,.041,b+.044,h+.052,.06,0x756853)
  f.box(u,y+h/2,.079,b,h,.041,0x282320)
  const n=Math.ceil(b/.098)
  for(let j=0;j<=n;j++){
    const p=u+b*(j/n-.5)
    if(belly){
      wire(f,[[p,y,.088],[p,y+.105,.246],[p,y+.306,.243],[p,y+.593,.109],[p,y+h,.11]],.014,c)
      f.bar(p,y+h+.041,.113,.019,.117,.019,c)
    }else f.bar(p,y+h*.5,.108,.017,h,.018,c)
  }
  for(const v of [.12,.6,.941])f.bar(u,y+h*v,belly&&v<.41?.248:.12,b,.031,.034,c)
}
function threshold(f,{centre:u,width:b,depth:d,height:h},up,m){
  const y=f.grade(u)
  f.box(u,y+(up-.28)/2,(.162-d)/2,b+.054,.28+up,.162+d,m)
  f.box(u,y+up-.026,(.217-d)/2,b+.074,.052,.217+d,ash)
  f.w.block(...f.at(u,.123),b+.106,.274,f.yaw)
  for(const s of sides){
    f.box(u+s*(b+.143)/2,y+h/2-.061,.052,.162,h+.121,.135,m)
    f.box(u+s*(b+.052)/2,y+h/2,.123,.058,h,.077,ash)
    f.box(u+s*(b+.145)/2,y+.21,.079,.214,.66,.195,ash)
  }
  return y+up
}
function entry(f,v,c,round=true,transom=.426){
  const {centre:u,width:b,depth:depth,height:h}=v
  const up=.124+Math.min(.145,Math.abs(f.grade(u+b/2)-f.grade(u-b/2))*.52)
  const y=threshold(f,v,up,round?ash:ochre),d=-depth+.045,a=h-up-transom
  const base=c===cream?0x9b9685:0x221f1b
  f.box(u,y+(h-up)/2,d,b,h-up,.072,base)
  const portal=b>1.65
  const w=b/2
  for(const s of sides){
    const x=u+s*b/4
    f.bar(x,y+a/2,d+.061,b*.494,a,.046,c)
    if(portal){
      const h=a-.74
      f.bar(x,y+.562+h*.5,d+.087,w-.127,h,.027,0x465659)
      rim(f,x,y+.54,d+.112,w-.101,h+.038,.048,.05,c)
      for(let j=-1;j<2;j++)f.bar(x+j*(w-.11)/4,y+.556+h/2,d+.132,.019,h,.024,ink)
      glass(f.w,f,x,y+.55,d+.122,w-.157,h)
    }else{
      for(const [z,t]of [[.12,.476],[.729,a-.85]]){
        rim(f,x,y+z,d+.102,b/2-.164,t,.041,.049,base)
        rim(f,x,y+z+.035,d+.124,b/2-.232,t-.072,.019,.028,c)
      }
    }
    f.bar(x,y+.675,d+.101,b/2-.064,.08,.041,c)
    f.bar(u+s*.035,y+a/2,d+.095,.037,a,.043,base)
    f.ball(u+s*.121,y+.886,d+.159,.046,.046,.055,c===navy?cream:gilt,8)
    if(portal)f.bar(u+s*.125,y+1.009,d+.177,.03,.307,.048,gilt)
  }
  rim(f,u,y,d+.073,b,a,.064,.093,c)
  if(transom>.001){
    f.bar(u,y+a+transom/2,d+.078,b,transom,.07,ink)
    lattice(f,u,y+a,d+.131,b,transom,.214,c===navy?0x81776c:0x665e52)
    f.bar(u,y+a,.016,b,.066,.075,c)
  }
  if(round)fanlight(f,u,y+h-up,b,Math.min(.571,b*.44),c===navy?0x81776c:0x61564d)
  else{
    f.box(u,y+h-up+.119,.048,b+.376,.231,.122,ochre)
    f.box(u,y+h-up+.222,.128,b+.47,.083,.211,ash)
  }
  if(!portal){
    f.box(u+b/2+.253,y+1.21,.095,.107,.214,.074,0x736044)
    for(const dy of [-.057,.055])f.ball(u+b/2+.253,y+1.21+dy,.14,.022,.022,.012,cream)
    f.bar(u-.24,y+.754,d+.14,.233,.061,.017,gilt)
    f.bar(u-.24,y+.758,d+.15,.194,.021,.01,ink)
  }
}

// Hand-lettering, floral muslin and the address share one local atlas. The
// interior and the open shop door have separate depth, so parallax survives.
function printShop(f){
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=1024
  const ctx=canvas.getContext('2d')
  const oval=(x,y,a,b,c)=>{
    ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,a,b,0,0,2*pi);ctx.fill()
  }
  const label=(s,x,y,font,width,c)=>{
    ctx.fillStyle=c;ctx.font=font;ctx.textAlign='center';ctx.fillText(s,x,y,width)
  }
  ctx.fillStyle='#552423';ctx.fillRect(0,0,1024,513)
  oval(512,256,506,251,'#e7bb77');oval(512,256,494,240,'#512321')
  oval(512,256,481,228,'#ca935a');oval(512,256,476,223,'#742122')
  ctx.save();ctx.translate(496,254);ctx.rotate(.031);ctx.transform(1,0,-.19,1,0,0)
  label('il-Ħorża',-3,55,'bold italic 246px Georgia,serif',837,'#48151b')
  label('il-Ħorża',0,48,'bold italic 246px Georgia,serif',837,'#fff2b0')
  ctx.restore()
  const legend='TAVERNA dei MERCANTI'
  for(let j=0;j<legend.length;j++){
    const r=(j-(legend.length-1)/2)*.069
    ctx.save();ctx.translate(512+413*Math.sin(r),435-211*(1-Math.cos(r)))
    ctx.rotate(-.59*r)
    label(legend[j],0,0,'bold 43px Georgia,serif',29,'#ffe4a0');ctx.restore()
  }
  for(let j=0;j<224;j++){
    const v=Math.floor(187+17*Math.sin(j*.114)+9*Math.sin(j*.254)+6*Math.sin(j*.032))
    ctx.fillStyle='rgb('+v+','+(v-22)+','+(v-49)+')';ctx.fillRect(j,516,1,508)
  }
  for(let j=0;j<14;j++)for(let k=0;k<5;k++){
    const x=14+46*k+8*(j%2),y=536+j*38+6*Math.sin(k*43+j*7.4)
    for(let i=0;i<5;i++)oval(x+3*Math.sin(i*1.257),y+4*Math.cos(i*1.257),2.7,3.1,'#905e39')
    oval(x,y,2,2,'#d9b779');oval(x+5,y-6,3,1.5,'#645632')
  }
  for(let j=0;j<7;j++){
    const x=j%3*43+22,y=995-47*Math.floor(j/3)
    oval(x,y,18,17,['#904c2b','#9b3837','#465242','#dfceaa'][j%4]);oval(x,y,12,11,'#eee2b4')
    label('✳',x,y+6,'17px serif',19,'#80472e')
  }
  ctx.fillStyle='#f5e8ce';ctx.fillRect(254,526,146,121)
  label('7',327,621,'bold 105px Georgia,serif',75,'#344444')
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=5
  const m=new T.MeshLambertMaterial({map,name:'Il-Ħorża · enamel, muslin and lettering'})
  return (u,y,d,g,x,z,b,h)=>{
    const uv=g.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,(x+uv.getX(i)*b)/1024,1-(z+h*(1-uv.getY(i)))/1024)
    f.solid(u,y,d,g,m)
  }
}

function bistro(f,v){
  const {centre:u,width:b,height:h,depth}=v
  const print=printShop(f),y=threshold(f,v,.145,ochre),{box,bar}=f
  const lit=new T.MeshBasicMaterial({name:'Il-Ħorża · brass lamps',color:0xffdf9e})
  const red=new T.MeshLambertMaterial({name:'Il-Ħorża · wine shelves',color:0xae3f29,emissive:0x631a0b})
  // The room ends at the shell's actual return, 2.23 metres in.
  box(u,y+1.463,-depth+.059,b-.018,2.958,.078,red)
  box(u,y+2.058,-1.222,b,.098,1.937,0xae8155)
  for(const s of sides){
    box(u+s*(b/2-.023),y+1.036,-1.304,.044,2.105,1.715,ochre)
    box(u+s*.49,y+1.657,-1.279,.044,.258,.093,0x7f572c)
    f.ball(u+s*.464,y+1.724,-1.279,.058,.104,.051,lit)
  }
  for(const k of [0,1,2]){
    const a=y+.874+k*.358
    box(u,a,-2.047,b-.024,.058,.252,burgundy)
    box(u,a-.031,-1.944,b-.046,.014,.027,lit)
    for(let j=0;j<8;j++){
      const x=u+(j-3.5)*.121,z=-2.023-.037*Math.sin(j*4+k),c=[teal,burgundy,0x79552f,0x545436,0x2d201a][(j+2*k)%5]
      const t=.17+.042*Math.sin(k*5+j*8)**2
      f.column(x,a+.027+t/2,z,.035,.04,t,c,7)
      f.column(x,a+.031+t,z,.016,.034,.041,c,7)
      f.column(x,a+.082+t,z,.013,.016,.061,c,7)
      f.column(x,a+.106,z,.041,.041,.066,j%2?cream:gilt,7)
    }
  }
  box(u,y+.518,-1.601,b-.046,1.036,.227,0x4a291c)
  box(u,y+1.051,-1.539,b-.027,.069,.388,0x99653b)
  for(let j=-4;j<=4;j++)bar(u+j*.116,y+.517,-1.465,.027,.996,.041,0x673d29)
  for(const s of sides){
    const x=u+s*.282
    box(x,y+.466,-1.07,.338,.054,.319,0x642d26)
    for(const a of sides)for(const k of sides)box(x+a*.137,y+(k>0?.412:.215),-1.068+k*.131,.034,k>0?.866:.448,.032,bark)
    bar(x,y+.839,-.935,.318,.086,.051,bark)
    for(let j=-2;j<=2;j++)bar(x+j*.042,y+.654,-.94,.018,.338,.025,0x74432e)
  }
  const leaf=b*.495
  for(const s of sides){
    const x=u+s*(b/2+leaf/2+.009)
    box(x,y+1.049,.157,leaf,2.096,.079,bark)
    rim(f,x,y,.203,leaf,2.103,.064,.025,0x3e2622)
    for(const [a,t]of [[.119,.757],[.979,1.013]]){
      bar(x,y+a+t/2,.203,leaf-.146,t,.036,0x2c1a18)
      rim(f,x,y+a,.227,leaf-.153,t,.031,.028,0x51332d)
    }
    for(let j=0;j<6;j++)f.ball(x+(j-2.5)*.086,y+2.037,.223,.012,.012,.009,0x987a58)
    for(const v of [.221,1.814])f.column(u+s*.599,y+v,.177,.018,.018,.129,iron,7)
  }
  box(u-.897,y+.733,.241,.179,.118,.035,gilt)
  box(u-.897,y+.736,.264,.149,.055,.018,iron)
  box(u+1.123,y+.927,.243,.115,.053,.033,0x908076)
  // One inner leaf stays shut, the other turns back into the dining room.
  const x=u-.286
  box(x,y+.424,-.258,.558,.833,.071,0x411e16)
  rim(f,x,y,-.243,.579,2.077,.072,.104,0x47241c)
  rim(f,x,y+.814,-.193,.51,1.199,.026,.049,0x7f4831)
  print(x,y+1.411,-.282,new T.PlaneGeometry(.479,1.158),0,516,223,507)
  glass(f.w,f,x,y+.838,-.202,.472,1.155)
  for(const d of [-.262,-.784])box(u+.501,y+1.033,d,.049,2.062,.061,burgundy)
  for(const v of [.411,2.015])box(u+.501,y+v,-.52,.041,v<1?.822:.081,.571,burgundy)
  for(const v of [.831,1.984])bar(u+.501,y+v,-.52,.056,.031,.535,0xa46849)
  f.ball(u-.076,y+.936,-.151,.039,.038,.039,gilt)
  box(u,y+2.089,-.061,b,.105,.261,bark)
  const a=h-.145-2.13
  box(u,y+2.13+a/2,-.195,b,a,.063,0x42342a)
  lattice(f,u,y+2.13,-.039,b,a,.191,0x88775f)
  rim(f,u,y+2.089,.03,b,a+.066,.06,.089,bark)
  // Keep the oval backing parallel to the lettering on the sloping street.
  const plate=new T.CylinderGeometry(.444,.444,.094,50).rotateX(pi/2).scale(1,.513,1)
  f.solid(u,y+2.473,.057,plate,0x411c14)
  print(u,y+2.473,.105,new T.CircleGeometry(.444,50).scale(1,.513,1),0,0,1024,512)
  box(u,y+2.079,.082,.191,.066,.072,iron)
  box(u,y+2.045,.084,.151,.009,.062,lit)
  for(const s of sides){
    const x=u+s*1.217
    box(x,y+2.572,.127,.074,.097,.197,0x50483c)
    f.column(x,y+2.572,.247,.055,.055,.271,0x625e55,12)
    for(const r of sides)f.column(x,y+2.713-.282*(r+1)/2,.247,.048,.048,.016,lit,12)
  }
  box(u-.986,y+2.344,.094,.175,.279,.153,0xe9e1d2)
  for(let j=0;j<3;j++)bar(u-.986,y+2.243+.022*j,.176,.137,.016,.013,0x78817f)
  box(u-1.432,y+1.101,.063,.274,.186,.073,iron)
  box(u-1.432,y+1.101,.112,.237,.143,.036,0x93876d)
  for(let j=0;j<4;j++)bar(u-1.432,y+1.064+j*.025,.14,.169,.008,.006,0x5f513b)
  vent(f,u+1.421,y+.006,.438,.593,0x645d53)
  cornice(f,u,y+3.234,2.187,.457)
  box(6.542,f.grade(5.607)+1.75,.111,.19,.15,.031,0x7b6d50)
  print(6.542,f.grade(5.607)+1.75,.131,new T.PlaneGeometry(.176,.136),254,526,146,121)
}

function light(f,x,y,b,h,c,mode=0){
  const {bar}=f
  bar(x,y+h/2,.041,b+.104,h+.095,.058,0x77644f)
  bar(x,y+h/2,.075,b,h,.041,mode===2?0x282d29:mode===1?0x7c8a84:0x596263)
  if(mode>2)surface(f,[pale,glint,shade,shutter][mode-3],x,y,.098,b,h)
  rim(f,x,y,.102,b,h,.055,.067,c)
  const head=h>.95?.396:.212
  bar(x,y+h-head,.118,b,.044,.039,c)
  bar(x,y+(h-head)*.5,.119,.046,h-head,.037,c)
  if(mode===2){
    for(const s of sides)for(let j=0;j<11;j++)bar(x+s*b*.247,y+.104+j*(h-head-.109)/11,.129,b*.42,.049,.027,c)
  }
}
function consoleStone(f,u,y,d){
  f.box(u,y-.103,d*.48,.226,.201,d+.059,ash)
  f.box(u,y-.272,d*.364,.19,.187,d*.79,ochre,0,-.15)
  f.box(u,y-.423,d*.231,.18,.215,d*.543,ash,0,-.48)
  f.box(u,y-.532,.104,.157,.158,.193,ochre)
}
function gallarija(f,x,y,b,n,c,lip){
  const {bar,box}=f,d=.828,h=2.387,p=b/n
  box(x,y+h/2,.381,b,h,.754,c)
  box(x,y-.088,.431,b+.219,.176,1.032,ash)
  box(x,y-.196,.403,b+.103,.061,.946,ochre)
  for(let j=0;j<=n/2;j++)consoleStone(f,x+(b-.301)*(2*j/n-.5),y-.218,.874)
  for(const [v,t,e]of [[.06,.122,.023],[.714,.098,.036],[.812,.059,.016],[1.924,.057,.006],[2.316,.157,.052],[2.428,.075,.109]])
    bar(x,y+v,d/2+e*.5,b+e*2,t,d+e,v===.714||v===2.316?c:lip)
  for(let j=0;j<n;j++){
    const u=x+(j+.5-n/2)*p
    bar(u,y+1.374,d-.049,p-.037,1.082,.051,[0x495958,0x607276,0x596868,0x354453][j%4])
    bar(u,y+2.102,d-.041,p-.032,.296,.045,j%2?0x798585:0x667778)
    if(j%2===0){
      const a=u+p/2
      bar(a,y+.423,d-.033,p*2-.163,.417,.083,lip)
      rim(f,a,y+.126,d+.042,p*2-.079,.539,.034,.043,c)
    }
  }
  for(let j=0;j<=n;j++)bar(x+(j-n/2)*p,y+1.522,d,.053,1.554,.107,c)
  for(const s of sides){
    const u=x+s*(b/2+.009)
    bar(u,y+1.49,d*.5,.043,1.428,.689,0x465860)
    bar(u,y+.393,d*.5,.05,.413,.539,lip)
    for(const z of [.039,.404,.779])bar(u,y+1.186,z,.08,h,.067,c)
    for(const t of [.758,1.927,2.276])bar(u,y+t,d*.493,.095,.047,d,lip)
  }
}
function railing(f,x,y,b,d,c,diamonds=false){
  const {bar}=f,n=Math.max(5,Math.round(b/(diamonds?.283:.149)))
  for(const t of [.048,.186,.794,.911]){
    bar(x,y+t,d,b+.039,.039,.049,c)
    for(const s of sides)bar(x+s*b/2,y+t,d/2,.037,.038,d,c)
  }
  for(let j=0;j<=n;j++){
    const u=x+b*(j/n-.5)
    bar(u,y+.464,d,j===0||j===n?.045:.021,.916,.03,c)
    if(diamonds&&j<n){
      const p=b/n,r=Math.hypot(p*.459,.305)
      for(const s of sides)for(const t of sides)bar(u+p*.5+s*p*.221,y+.486+.153*t,d,.014,r,.02,c,s*t*Math.atan(p*.459/.305))
    }
  }
}

function balcony(f,u,y,b,c=iron){
  light(f,u,y,b*.6,2.334,teal,0)
  f.box(u,y-.089,.411,b+.187,.177,.964,ash)
  for(const s of sides)consoleStone(f,u+s*b*.381,y-.167,.83)
  railing(f,u,y,b,.847,c)
}
function sill(f,x,y,b,h,c,blinds=false){
  light(f,x,y,b,h,c,blinds?2:0)
  f.box(x,y-.066,.094,b+.244,.121,.233,ash)
  f.box(x,y+h+.077,.064,b+.264,.151,.16,ochre)
  for(const s of sides)f.box(x+s*(b+.134)/2,y+h*.5,.043,.117,h,.109,ash)
  if(blinds)for(const s of sides){
    const u=x+s*b*.754
    f.bar(u,y+h/2,.178,b*.454,h,.073,c)
    rim(f,u,y,.222,b*.463,h,.047,.046,0x24302a)
    for(let j=0;j<17;j++)f.bar(u,y+.074+(h-.156)*j/16,.227,b*.374,.043,.053,0x394940)
  }
}
function pot(f,u){
  const d=.442,y=f.w.ground(...f.at(u,d))
  f.column(u,y+.196,d,.278,.193,.424,0xb9663b,18)
  f.column(u,y+.377,d,.288,.281,.061,0xcb7d48,18)
  f.column(u,y+.413,d,.256,.258,.017,0x5e4227,18)
  f.column(u,y+.018,d,.264,.251,.044,0x8d4b2e,18)
  wire(f,[[u,y+.394,d],[u+.051,y+.78,d+.011],[u+.024,y+1.06,d-.018],[u+.064,y+1.887,d+.025]],.025,0xb89b71)
  // The East Street tree is pruned in tiers. Each shoot carries folded
  // leaf blades, with brighter tips towards the sunlit top.
  const xyz=[],col=[],idx=[],olive=[0x34462a,0x5b692b,0x304625,0x434e26,0x788339,0x4a612a].map(n=>new T.Color(n))
  for(let j=0;j<7;j++){
    const x=u+.199*Math.cos(j*2.395),z=d+.189*Math.sin(j*2.395),a=y+1.329+j*.117
    wire(f,[[u+.047,a-.234,d],[(x+u)/2,a-.071,(z+d)*.5],[x,a,z]],.012,0x795931)
    for(let k=0;k<10;k++){
      const t=j*8+k*2.4,dx=.119*Math.sin(t),dy=.146*Math.cos(k*3.95),dz=.111*Math.cos(t)
      wire(f,[[x,a,z],[x+dx*.54,a+dy*.5+.012,z+dz*.54],[x+dx,a+dy,z+dz]],.004,0x64502e)
      for(let n=0;n<9;n++){
        const q=.22+.097*n,r=t+n*2.4,cs=Math.cos(r),sn=Math.sin(r)
        const u0=x+dx*q,h0=a+dy*q+.012*Math.sin(pi*q),d0=z+dz*q
        const l=.081+.021*Math.cos(7.2*r),drop=.046*Math.sin(r*2.7)-.018,m=xyz.length/3
        const c=olive[(n+2*k+j)%olive.length]
        for(const [along,across,lift] of [[0,0,0],[.44,-.24,.14],[.46,0,.205],[1,0,0],[.44,.24,.14]]){
          xyz.push(u0+l*(along*cs-across*sn),h0+along*drop+lift*l,d0+l*(along*sn+across*cs))
          const shade=.57+.52*along+.045*j
          col.push(c.r*shade,c.g*shade,c.b*shade)
        }
        idx.push(m,m+1,m+2,m+2,m+1,m+3,m,m+2,m+4,m+4,m+2,m+3)
      }
    }
  }
  const leaves=new T.BufferGeometry()
  leaves.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  leaves.setAttribute('color',new T.Float32BufferAttribute(col,3))
  leaves.setIndex(idx)
  leaves.computeVertexNormals()
  f.solid(0,0,0,leaves,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,name:'East Street · potted tree'}))
  f.w.block(...f.at(u,.461),.849,.839,f.yaw)
}
function cornerStone(f){
  const y=f.grade(.383)
  f.box(.362,y+2.479,.091,.702,5.479,.217,ochre)
  for(const [a,t,b]of [[.075,.153,.823],[.221,.167,.733],[.318,.063,.758],[.445,.205,.704],[.587,.079,.718]])
    f.box(.378,y+a,.148,b,t,.234,ash)
  f.box(.353,y+2.61,.209,.596,.296,.036,iron)
  surface(f,['hz-east',1280,1920,[245,237,588,246,592,414,250,407]],.353,y+2.461,.231,.589,.295)
  f.box(.387,y+1.677,.211,.415,.623,.034,iron)
  surface(f,['hz-east',1280,1920,[330,702,552,693,567,1031,333,1036]],.387,y+1.371,.23,.401,.607)
  pot(f,1.43)
}
function eastFacing(f){
  const {box,L}=f
  const v=f.grade(5.821)
  // Two stopped arches. The higher one has the pronounced projecting grate.
  for(const [u,b,r,h]of [[5.014,1.261,.547,2.796],[7.203,1.277,.562,3.124]]){
    const y=f.grade(u)
    box(u,y+1.451,.049,b+.168,3.331,.104,old)
    box(u,y+1.431,.104,b,3.31,.063,ochre)
    const g=new T.Shape()
    g.absellipse(0,0,b*.5,r,0,pi,false);g.lineTo(b/2,0)
    f.solid(u,y+h,.115,new T.ShapeGeometry(g),ochre)
    arch(f,u,y+h,.044,b,r,.151,.138,ash)
    arch(f,u,y+h,.163,b,r,.046,.058,ochre)
    for(const s of sides)box(u+s*(b+.13)/2,y+h*.5,.112,.139,h,.149,ochre)
    box(u,y+h+r+.081,.159,.207,.208,.157,ash)
    if(u>6){
      surface(f,east([966,407,1058,379,1075,652,988,666]),u,y+1.037,.144,b-.183,1.853)
      rim(f,u,y+1.015,.173,b-.147,1.923,.053,.041,bark)
      for(let j=-4;j<=4;j++)f.bar(u+.119*j,y+1.965,.219,.017,1.89,.022,iron)
      for(const z of [1.12,2.11,2.34,2.854])f.bar(u,y+z,.223,b-.141,.046,.022,iron)
      box(u,y+.678,.164,.513,.389,.065,0x82654b)
      box(u,y+.269,.169,.525,.333,.045,0x3a3025)
    }else{
      vent(f,u,y+1.847,b-.059,.846,iron,true)
      box(u,y+.491,.153,.667,.838,.039,0x322e28)
      for(let k=-2;k<=2;k++)f.bar(u+k*.136,y+.484,.202,.018,.86,.019,iron)
      for(const s of sides)box(u+s*.148,y+.507,.184,.112,.912,.086,ochre)
    }
  }
  vent(f,6.068,f.grade(6.068)+.427,.353,.539)
  // Flush parking disc between the two openings.
  f.solid(6.055,v+2.556,.13,new T.CircleGeometry(.285,30),0xab4542)
  f.solid(6.055,v+2.556,.134,new T.CircleGeometry(.236,30),0x38598a)
  f.bar(6.055,v+2.556,.141,.512,.055,.018,0xb04c46,-.951)
  sill(f,7.234,-6.706,.942,1.112,navy)
  gallarija(f,4.982,-6.403,2.416,4,navy,0x414e4d)
  balcony(f,2.539,-7.074,1.847)
  box(2.761,-6.646,.904,.789,.951,.054,0x8d1f2d)
  for(let j=0;j<8;j++)f.bar(2.43+j*.094,-6.651,.936,.041,.938,.018,0x942531)
  gallarija(f,1.593,-3.51,2.261,4,0x1f3130,0x395054)
  for(const [x,y]of [[4.912,-2.654],[7.161,-2.654],[1.56,.389],[4.902,.721],[7.116,.721]])sill(f,x,y,1.082,1.774,navy,x<6)
  cornice(f,L/2,4.154,L)
  box(L/2,4.999,.103,L,.126,.273,ash)
  for(const [u,d] of [[1.899,1.186],[6.681,1.221]]){
    const y=f.w.ground(...f.at(u,d))
    f.column(u,y+.379,d,.044,.051,.815,iron,9)
    f.column(u,y+.566,d,.052,.052,.162,0xa83228,9)
    f.w.block(...f.at(u,d),.131,.131,f.yaw)
  }
}
function westHouses(f,cornerBlock,bays,doors){
  const {box}=f,first=cornerBlock?0:1
  if(!cornerBlock)bistro(f,doors[0])
  const cs=cornerBlock?[navy,teal,0x463832,cream]:[burgundy,navy,sea,bark,0x744134,0x393f3c,navy,teal]
  for(let j=first;j<doors.length;j++)entry(f,doors[j],cs[j],!j||j%3===1||j===3,j===1&&!cornerBlock?0:.345)
  if(cornerBlock){
    cornerStone(f)
    vent(f,2.314,f.grade(2.314)+.327,.771,.861)
    vent(f,5.883,f.grade(5.883)+.813,.795,1.231)
    vent(f,9.58,f.grade(9.58)+.33,1.095,1.056)
    sill(f,2.338,-6.904,1.018,1.82,navy,true)
    gallarija(f,5.884,-6.97,3.044,6,0x283a3c,0x425254)
    balcony(f,9.534,-7.543,2.36)
    gallarija(f,13.338,-7.858,3.087,6,0x514338,0x6a5546)
    for(const [j,x] of [2.283,5.883,9.57,13.369].entries()){
      sill(f,x,-3.434,1.092,1.92,j%2===0?navy:sea,j!==0)
      if(j===2)gallarija(f,9.573,.013,2.434,4,teal,sea)
      else sill(f,x,.451,1.143,1.688,navy)
    }
    // Relief on the next chamfer is a material reference, not a view of
    // this facade. Use only the centre of the carved rectangular moulding.
    for(const x of [2.283,5.883]){
      box(x,-4.117,.069,.786,1.013,.107,ash)
      rim(f,x,-4.589,.132,.73,.946,.041,.054,0xcead85)
      surface(f,relief,x,-4.537,.162,.593,.835)
    }
    cornice(f,f.L/2,4.154,f.L)
    box(f.L/2,4.999,.103,f.L,.126,.273,ash)
    return
  }
  // Successive buildings climb over six metres. The sill courses are shared
  // within a parcel only, never tilted to follow the road as the plinth is.
  const parcels=[[0,2,5.047],[2,4,7.404],[4,7,11.352],[7,9,10.971]]
  for(const [a,b,top]of parcels){
    const w=f.L/9,x=(a+b)*w/2,p=(b-a)*w
    for(let j=a;j<b;j++)bays[j].roof=top
    cornice(f,x,top-.883,p,.353)
    box(x,top-.064,.116,p,.154,.293,ash)
    if(a>0)box(a*w,f.grade(a*w)+8.068,.071,.254,16.941,.174,ochre)
  }
  for(const [u,b,h]of [[.473,.67,.532],[7.491,.851,1.148],[9.039,.614,.647],[12.524,1.338,1.484],
    [17.052,.883,.765],[19.339,1.112,1.462],[23.849,1.068,1.391],[28.46,1.294,1.328],[33.401,1.104,.869],[37.344,.691,1.104]])
    vent(f,u,f.grade(u)+(h<.9?.276:.826),b,h,iron,h>1.4)
  // The ledge and cellar grille on the right of the restaurant.
  for(const [a,b]of [[.019,1.688],[3.223,3.613],[4.152,4.853],[6.429,7.006]]){
    const x=(a+b)/2,y=f.grade(x)
    box(x,y+.197,.062,b-a,1.077,.126,ash)
    box(x,y+.737,.106,b-a,.089,.193,ash)
  }
  gallarija(f,2.457,-8.602,3.416,6,0x373934,0x555449)
  sill(f,5.687,-8.103,1.054,1.974,navy,true)
  balcony(f,7.443,-8.003,1.51)
  for(const [x,v,c]of [[2.477,-4.913,teal],[5.632,-4.913,navy],[7.536,-4.913,navy],[2.477,-1.372,teal],[5.632,-1.372,teal],[7.536,-1.372,teal]])
    sill(f,x,v,1.054,1.847,c,x===2.477)
  for(let j=0;j<3;j++)sill(f,2.408+2.528*j,2.031,.931,1.106,teal)
  for(const [u,y,c,kind,n]of [[10.625,-6.83,sea,1,4],[14.863,-6.83,0x724b38,2,6],[19.246,-4.367,navy,3,4],
    [22.652,-4.367,navy,1,4],[26.371,-4.367,teal,2,6],[31.227,-2.599,0x684638,2,6],[35.626,-2.599,teal,1,4]]){
    if(kind===1)balcony(f,u,y,2.097)
    else if(kind===2)gallarija(f,u,y,3.071,n,c,c===teal?sea:0x805946)
    else sill(f,u,y+.074,1.193,1.941,c,true)
    for(let j=1;j<4;j++){
      const t=y+j*3.457,top=bays[Math.floor(u/f.L*9)].roof
      if(t+1.935>top-.887)break
      if(j===1&&kind===3)gallarija(f,u,t,2.464,4,c,0x43545b)
      else sill(f,u,t+.13,1.211,1.875,c,j===1||j===3)
    }
  }
  for(const x of [8.362,16.774,29.451]){
    const y=f.grade(x),top=bays[Math.floor(x/f.L*9)].roof-.875
    f.column(x,(top+y)/2,.214,.054,.055,top-y,0x726d5f,7)
    for(let v=y+.264;v<top;v+=2.06)f.column(x,v,.214,.073,.073,.102,0x494a42,7)
  }
}

// Camera-facing return of the Old Prison Block. Its level loggias resolve
// into regular windows as the street rises to St Ursula. The lower storeys
// change exposed height independently of the upper window rhythm.
function stacked(f,x,y,b){
  const {box}=f
  box(x,y-.114,.462,b+.154,.236,1.064,ochre)
  box(x,y-.241,.45,b+.081,.044,.968,ash)
  for(const s of sides){
    box(x+s*b/2,y+.453,.482,.234,.922,1.046,ochre)
    box(x+s*b/2,y+.884,.483,.292,.116,1.149,ash)
    for(const t of [1,2])consoleStone(f,x+s*b*t*.205,y-.255,1.01)
  }
  box(x,y+.089,.976,b,.179,.184,ochre)
  box(x,y+.827,.984,b,.166,.202,ochre)
  box(x,y+.928,.972,b+.244,.075,.261,ash)
  for(let k=-1;k<=1;k++)box(x+k*b/4,y+.467,.975,.216,.709,.208,ochre)
  // The three courses keep the returned ends and broad piers in relief.
  // Each small opening uses the carved stone from the same building.
  for(let k=-1.5;k<=1.5;k++){
    const u=x+b*k/4
    box(u,y+.451,.948,b/4-.212,.588,.076,0x4d4236)
    surface(f,flats([1648,668,1738,699,1738,729,1648,697]),u,y+.175,1.032,b/4-.19,.581)
    for(const s of sides){
      const uc=u+s*b/16
      f.column(uc,y+.482,1.031,.051,.049,.55,ash,6)
      f.column(uc,y+.341,1.031,.091,.052,.177,ochre,7)
      f.column(uc,y+.502,1.031,.049,.091,.151,ochre,7)
    }
  }
}

function tenement(f,bays,doors){
  const {L,box,bar}=f,mid=L/2,p=L/18,top=13.079
  for(const bay of bays){bay.roof=top;bay.seed=1}
  const juliet=-5.272,upper=8.508
  for(const v of doors)entry(f,v,teal,false,v.width>2?.669:.471)
  // Restrained stone vocabulary. The ochre courses continue between the
  // pale recessed fields and the deep umbrella cornice above the third row.
  for(const [a,b]of [[0,4],[4,8],[8,10],[10,15],[15,18]]){
    const x=(a+b)*p*.5,w=(b-a)*p
    const d=a===8?.257:a===0||a===15?.127:.076
    if(a===0||a===15){
      // On the steepest part of the street this field starts above the
      // transom. Stopping at the common sill would seal the upper glass.
      const start=a===0?f.grade(doors[0].centre)+doors[0].height+.305:-5.151
      box(x,(start+12.474)*.5,.047,w-.013,12.474-start,.068,ochre)
    }
    cornice(f,x,upper,w,d+.322)
    box(x,top-.079,.105,w,.17,.275,ash)
    if(a!==0){
      box(a*p,3.493,.067,.317,18.969,.137,ochre)
      for(let k=0;k<8;k++)box(a*p,2.446+k*.751,.121,.346,.19,.127,ash)
    }
    for(let j=0;j<8*(b-a);j++)bar(p*(a+(j+.5)/8),upper-.348,d+.133,.16,.185,.418,0xc8ac86)
    if(a!==0){
      box(x,juliet-.157,.198,w,.266,.474,ochre)
      box(x,juliet-.266,.224,w,.068,.536,old)
      box(x,juliet+3.152,.074,w,.491,.167,ash)
    }
  }
  // Unbroken surround and cobalt-black cast iron rails on the seaward end.
  const tones=[0x304137,0x26382d,0x273932,0x3d513d]
  for(let j=0;j<18;j++){
    const x=(j+.5)*p,y=f.grade(x),atDoor=j===1||j===16,centre=j===8||j===9
    const c=tones[j%4],outer=j<4||j>=15
    const z=j===0||j===17?1.19:1.037
    if(j>=4){
      for(const s of sides){
        box(x+s*1.461,juliet+1.516,.107,.267,3.047,.233,ash)
        box(x+s*.739,juliet+1.423,.117,.182,2.926,.162,ash)
      }
      box(x,juliet+2.884,.121,1.658,.236,.18,ash)
      light(f,x,juliet+.023,1.339,2.71,c,j%5===2?3:0)
      railing(f,x,juliet+.01,3.098,.42,c,true)
      if(j===15||j===12){
        // The top light projects out from the otherwise flush paired leaves.
        box(x,juliet+2.52,.238,1.173,.405,.043,0x83918b,0,-.488)
        bar(x,juliet+2.338,.335,1.214,.042,.066,c)
      }
    }else if(atDoor){
      light(f,x,y+3.824,1.661,1.81,c,1)
    }else{
      const v=Math.max(juliet,y+.218)
      if(v< -3.599)light(f,x,v,1.179,-2.488-v,c,3)
    }
    if(!atDoor&&!centre&&y<juliet-3.023){
      const lower=j===15||j===17?juliet-3.452:juliet-3.51
      const x0=j===17?x+.27:x
      light(f,x0,lower,z,2.145,c,j%3===1?6:j%3===2?5:2)
      box(x0,lower-.065,.138,z+.127,.103,.321,ochre)
      if(j===3||j===12||j===14||j===15){
        const s=j===14?1:-1
        // A side-hinged casement, viewed edge-on when standing below it.
        box(x0+s*.526,lower+.817,.392,.079,1.619,.609,teal)
        bar(x0+s*.526,lower+.792,.398,.082,1.419,.472,0x445860)
      }
      const foot=y+.379
      if(lower-foot>1.371)light(f,x0,foot,.876,Math.min(1.327,lower-foot-.416),c,6)
    }
    if(centre){
      light(f,x,-8.555,.73,2.277,teal,3)
      for(const k of [-.17,.17])bar(x+k,-7.398,.139,.027,2.263,.026,0x151815)
    }
    // Above the rail each of the three storeys is aligned to a shared
    // ashlar course. The shifted stair lights are visibly taller and thinner.
    for(let floor=0;floor<3;floor++){
      const v=-1.66+floor*3.268
      const stair=(j===5||j===13)
      const a=stair?v-.511:centre?v-.424:v
      const b=stair?.846:centre?1.35:j%3===0?1.164:1.112
      const h=stair?2.661:centre?2.684:2.136
      if(centre){
        box(x,a+1.32,.082,2.132,3.164,.126,ash)
        box(x,a+1.34,.172,1.632,2.941,.088,old)
      }
      const mode=outer&&floor===0?3:[0,4,5,0,1,4,2,1][(j*5+floor*3)%8]
      const inset=centre?-.165:outer?-.064:0
      light(inset?shift(f,-inset):f,x,a,b,h,c,mode)
      if(stair){
        bar(x,a+.641,.122,b,.043,.036,c)
        bar(x,a+1.413,.122,b,.041,.036,c)
        for(const s of sides)box(x+s*.638,a+1.365,.067,.113,3.24,.124,ochre)
      }
      if((j+floor)%4===0)bar(x+1.139,a+.794,.109,.172,.088,.036,0x564a41)
    }
    if(j<4||centre||j>=15){
      box(x,10.712,.107,3.31,3.014,.196,ash)
      box(x,10.603,.216,2.809,2.602,.097,old)
      light(shift(f,.259),x,9.541,2.051,2.032,c,j%3)
      bar(x,10.536,.394,.044,1.933,.045,c)
      box(x,9.174,.309,3.339,.226,.63,ochre)
    }else{
      light(f,x,9.625,1.263,2.055,c,j%3===0?3:1)
      if(j%3!==1){
        box(x,upper+.173,.318,3.12,.176,.627,ash)
        railing(f,x,upper+.249,2.872,.588,teal)
      }
    }
  }
  // A single vertical stack of projecting limestone balconies delimits the
  // central stair. Its flanking risers stand proud of the surrounding wall.
  for(const a of [-2.085,1.183,4.451])stacked(f,mid,a,6.207)
  for(const s of sides){
    const u=mid+s*3.382
    box(u,1.209,.146,.474,19.104,.317,ochre)
    box(u,2.906,.301,.244,15.971,.136,ash)
    const x=mid+s*1.774
    box(x,f.grade(x)+1.416,.139,.45,.834,.184,0x837362)
    for(let j=0;j<6;j++)bar(x,f.grade(x)+1.096+j*.122,.236,.357,.031,.021,ink)
  }
  // Ivory ground-level render on the garden half-bay, with an enamel pointer,
  // a black service cable and angled street lantern at the return.
  const end=L-.169,t=end-1.609
  box(t,-10.445,.024,3.508,10.003,.026,0xd1c5aa)
  surface(f,flats([1049,1108,1091,1110,1090,1145,1050,1142]),end-.299,f.grade(end)+2.221,.08,.705,.579)
  wire(f,[[end-.234,juliet+3.351,.176],[end-.123,juliet+3.142,.219],[end-.134,juliet+.15,.22],[end-.435,juliet-.179,.217],[L-9.333,juliet-.222,.254]],.019,iron)
  const x=L-.641,y=juliet+1.711
  box(x,y,.207,.118,.791,.143,iron)
  wire(f,[[x,y-.214,.267],[x,y+.187,.363],[x,y+.981,1.037],[x,y+1.129,1.468]],.036,iron)
  box(x,y+1.099,1.503,.331,.156,.485,0xbdb9ac)
  box(x,y+1.007,1.512,.289,.067,.392,0xe1d8b1)
}
function shift(f,q){
  return {...f,
    bar:(u,y,d,...a)=>f.bar(u,y,d+q,...a),
    solid:(u,y,d,...a)=>f.solid(u,y,d+q,...a)}
}
