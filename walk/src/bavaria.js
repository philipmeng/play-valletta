import * as T from 'three'
import {surface,glass} from './storefront.js'

// Palazzo Carneiro. The upper road forms the datum for all three sides,
// even where the lane by the short return drops an entire storey.
const ID=33506481, floor=-25.60, roof=-10.28
const span=Math.hypot(764.98-756.96,226.58-178.08)
const entrance={centre:span/2,width:2.902,depth:.961,height:6.028}
const sides=[-1,1],stone='stone',trim='light',old='dark',iron=0x292b2b
const sage=0x33453b, black=0x242725, brass=0x574837
const gendus=q=>['bv-gendus',3669,2752,q],portal=q=>['bv-portal',1533,1535,q]
const upperGlass=[
  gendus([1516,481,1643,457,1648,758,1515,777]),
  gendus([886,587,985,567,983,848,883,860]),
  portal([1063,376,1150,339,1151,556,1061,577])
]
const lights=gendus([857,1356,966,1348,965,1602,858,1610])
const shutter=portal([692,502,744,486,743,558,691,577])
const tablet=['bv-memorial',960,640,[277,145,678,150,687,405,273,404]]
const doorleaf=portal([504,1036,602,1018,588,1253,489,1253])

export function bavariaRoofs(id,edge,bays){
  if(id===ID)for(const b of bays)b.roof=roof
}
export function bavariaCuts(id,edge){
  if(id===ID&&edge===2)return [entrance]
}

function arc(f,x,y,d,r,w,depth,m,a=0,b=Math.PI){
  const sh=new T.Shape()
  sh.absarc(0,0,r,a,b,false)
  sh.absarc(0,0,r+w,b,a,true)
  sh.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(sh,{depth,curveSegments:16,bevelEnabled:false}),m)
}
function prism(points,depth){
  const sh=new T.Shape(points.map(p=>new T.Vector2(...p)))
  return new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false,curveSegments:10})
}
function pipe(f,u,y,d,points,rad,m,steps=12){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  f.solid(u,y,d,new T.TubeGeometry(path,steps,rad,5,false),m)
}

// The grille bows out at knee height and curls back under its sill.
// A single indexed mesh for the curved pickets, short returns and
// horizontal ties keeps the view along St Sebastian lightly batched.
function cage(f,u,y,b,h,bar){
  const stations=[[0,.326],[.068,.477],[.194,.613],[.292,.648],
    [.382,.602],[.488,.456],[.549,.359],[.636,.309],[1,.309]]
  function size(t){
    const i=stations.findIndex(([a])=>a>=t)
    if(i<1)return stations[0][1]
    const [a,d]=stations[i-1],[e,z]=stations[i]
    return d+(z-d)*(t-a)/(e-a)
  }
  const pos=[],idx=[]
  function rod(list,r){
    let n=pos.length/3
    for(let k=0;k<list.length;k++){
      const [x,Y,D]=list[k],vertical=list[0][1]!==list.at(-1)[1]
      for(const [a,b]of [[r,0],[0,r],[-r,0],[0,-r]])pos.push(x+(vertical?a:0),Y+(vertical?0:a),D+b)
      if(k)for(let j=0;j<4;j++){
        const p=n+j,q=n+(j+1)%4
        idx.push(p-4,q-4,p,p,q-4,q)
      }
      n+=4
    }
  }
  const r=b*.5
  for(let k=0;k<=10;k++){
    const x=b*(k/10-.5)
    rod(stations.map(([v,d])=>[x,h*v,d]),k===0||k===10?.022:.013)
  }
  for(let k=0;k<=19;k++){
    const t=k/19,d=size(t)
    rod([[-r,h*t,d],[r,h*t,d]],k%5?.013:.018)
    if(d>.345&&k%2===0)for(const s of sides)
      bar(u+s*r,y+h*t,(d+.234)/2,.022,.021,d-.234,iron)
  }
  const mesh=new T.BufferGeometry()
  mesh.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  mesh.setIndex(idx);mesh.computeVertexNormals()
  f.solid(u,y,0,mesh,iron)
  for(const s of sides){
    // Scrolls on the sides show best in the long, nearly tangential view.
    for(const k of [-1,1]){
      const line=[]
      for(let j=0;j<=12;j++){
        const t=j/12,theta=6.08*t,rad=.022+.107*t
        line.push([0,k*(.174+1.43*rad*Math.sin(theta)),.409+rad*Math.cos(theta)])
      }
      line.push([0,0,.484])
      pipe(f,u+s*(r+.006),y+.692,0,line,.014,iron,16)
    }
    for(const v of [.102,.505,.719,.978])
      bar(u+s*(r+.052),y+h*v,.316,.147,.032,.041,iron)
  }
}

function stoneConsole(f,x,y,centre){
  // Side profile of each cantilever, from the wall out to the balcony lip.
  const sh=new T.Shape()
  sh.moveTo(.18,-.27);sh.lineTo(1.893,-.27);sh.lineTo(1.893,-.577)
  sh.lineTo(1.721,-.643)
  if(centre){
    sh.quadraticCurveTo(1.599,-1.225,1.132,-1.353)
    sh.lineTo(.911,-1.411);sh.lineTo(.851,-1.621);sh.lineTo(.241,-1.654)
  }else{
    sh.bezierCurveTo(1.735,-1.047,1.433,-1.351,1.083,-1.379)
    sh.bezierCurveTo(.623,-1.47,.751,-2.027,.449,-2.186)
    sh.lineTo(.185,-2.196)
  }
  sh.closePath()
  const b=centre?.584:.521
  const g=new T.ExtrudeGeometry(sh,{depth:b,bevelEnabled:false,curveSegments:10}).rotateY(-Math.PI/2)
  f.solid(x+b/2,y,0,g,trim)
  f.box(x,y-.362,1.046,b+.254,.167,1.901,stone)
  f.box(x,y-.508,1.069,b+.15,.109,1.834,trim)
  f.box(x,y-.624,1.611,b+.064,.167,.378,stone)
  if(!centre){
    f.box(x,y-2.191,.375,b+.121,.115,.511,trim)
    f.box(x,y-2.411,.333,b-.052,.372,.351,stone)
  }
}

function loggia(f,x,y,bar){
  const depth=1.936,step=2.199
  for(const [v,b,h,d,m]of [[-.262,9.706,.177,2.022,stone],[-.135,9.811,.086,2.088,trim],
    [-.045,9.889,.117,2.138,stone],[.051,9.786,.091,2.067,trim]]){
    f.box(x,y+v,d/2,b,h,d,m)
  }
  const profile=[[.132,0],[.132,.107],[.099,.126],[.097,.165],[.127,.211],[.137,.277],
    [.124,.343],[.077,.532],[.074,.602],[.097,.65],[.127,.657],[.127,.728],[.144,.745],[.144,.812]]
  // Square-section, pinched limestone balusters as photographed head-on.
  const bal=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r*1.33,h)),4,Math.PI/4)
  const base=y+.132
  for(let k=-2;k<=2;k++){
    const u=x+step*k
    stoneConsole(f,u,y,k===0)
    f.box(u,base+.405,depth,.413,.826,.314,trim)
    f.box(u,base+.405,depth+.157,.314,.647,.054,stone)
    for(const v of [.067,.771])f.box(u,base+v,depth,.459,.091,.381,trim)
    if(k<2)for(let i=0;i<5;i++)f.solid(u+.393+i*.356,base,depth,bal,trim)
  }
  for(const s of sides){
    const u=x+s*step*2
    for(let i=0;i<4;i++)f.solid(u,base,.472+i*.367,bal,trim)
    for(const [off,b,h,m]of [[.051,.352,.117,stone],[.932,.41,.129,stone],[1.032,.474,.111,old]]){
      f.box(u,y+off,1.001,b,h,2.019,m)
      if(s===1)f.box(x,y+off,depth,9.315,h,b,m)
    }
    // Both angled poles are bare in Panek's May 2025 street view.
    pipe(f,u,y,0,[[0,.815,1.873],[0,2.178,3.374],[0,3.54,4.876]],.036,0xe0dfce,5)
    f.ball(u,y+3.54,4.875,.066,.072,.069,0xc1bc9e,7)
    for(const v of [.37,.72])bar(u,y+v,2.129,.126,.083,.096,iron)
  }
}

export function bavaria(w,f,id,edge,bays,piece){
  if(id!==ID||edge<1||edge>3)return false
  bavariaRoofs(id,edge,bays)
  const {L,box}=f,c=L/2,front=edge===2,east=edge===1
  const bar=(u,y,d,b,h,t,m,angle=0,near=true)=>{
    if(piece&&typeof m==='number')piece(f,u,y,d,b,h,t,m,near,angle)
    else box(u,y,d,b,h,t,m,angle)
  }
  const y0=floor,top=y0+14.642,up=y0+8.241,low=y0+2.084
  const start=Math.min(...bays.map(b=>b.ground),f.grade(0),f.grade(L),y0)-.561
  const wallFace=.228
  // Above the sunk lane the same eaves run level with the carriageway,
  // leaving exposed ashlar below the projecting base course.
  if(start<y0-.441)box(c,(start+y0)/2,.068,L,y0-start,.182,stone)
  const frames=[]
  function outline(x,y,b,h,d,m,trimWidth=.066){
    for(const s of sides){
      bar(x+s*b/2,y+h/2,d,trimWidth,h+trimWidth,.073,m)
      bar(x,y+h*(1+s)/2,d,b,trimWidth,.077,m)
    }
  }
  function sill(x,y,b,heavy=false){
    for(const [v,w,h,d,m]of [[-.167,-.18,.109,.36,stone],[-.096,-.061,.072,.409,trim],
      [-.019,0,.082,heavy?.516:.45,trim]])box(x,y+v,d-.09,b+w,h,.19,m)
  }
  function hood(x,y,b,high=false){
    const d=high?.578:.513
    box(x,y-.129,.269,b-.302,.236,.231,stone)
    for(const [v,w,h,z,m]of [[-.036,-.1,.095,d-.117,trim],[.049,-.047,.078,d-.075,stone],
      [.114,0,.065,d,trim],[.164,.051,.041,d+.018,stone]]){
      box(x,y+v,(z+.162)*.5,b+w,h,z-.162,m)
    }
    if(high)for(let j=-6;j<=6;j++)bar(x+j*(b-.214)/13,y+.081,d-.087,.071,.054,.048,0xb39870)
  }
  function vent(x,y,b=.432){
    box(x,y,.261,b,.162,.085,0x352f2c)
    for(let j=0;j<4;j++)bar(x,y-.076+j*.051,.312,b,.027,.033,0xb6aea0)
    for(const s of sides)bar(x+s*b/2,y,.308,.029,.198,.042,0xd0c5ac)
  }
  function opening(x,y,b,h,high,style='plain',index=0){
    const blind=style==='blind',glazed=style!=='louvres',simple=style==='simple'
    const paint=simple?0xb9b69e:high?sage:black
    if(!blind)frames.push([x-b/2,x+b/2,y,y+h])
    if(blind){
      box(x,y+h/2,.237,b,h,.036,stone)
    }else{
      box(x,y+h/2,.037,b+.02,h+.04,.049,black)
      if(glazed){
        surface(f,high?upperGlass[index%3]:lights,x,y,.069,b-.034,h)
        glass(w,f,x,y,.078,b-.04,h)
        const cross=high?.675:.666
        for(let k=-1;k<=1;k++)bar(x+k*b*.25,y+h/2,.095,k?.021:.069,h,.046,paint)
        for(let k=1;k<=5;k++)bar(x,y+k*h/6,.097,b,k===4?.083:.022,.044,paint)
        bar(x,y+h*cross,.115,b,.047,.058,paint)
      }else{
        box(x,y+h/2,.133,b,h,.126,sage)
        for(const s of sides)for(let j=0;j<3;j++){
          const z=x+s*b*.244,v=y+j*h/3
          surface(f,shutter,z,v+.07,.201,b*.409,h/3-.158)
          outline(z,v+.059,b*.414,h/3-.141,.207,0x435743,.043)
        }
      }
      outline(x,y,b-.055,h-.049,glazed?.098:.192,paint)
      box(x,y-.042,.169,b+.049,.114,.282,trim)
    }
    if(simple)return
    const head=y+h,outer=b+(high?.97:.722)
    for(const s of sides){
      const u=x+s*b/2
      box(u+s*.093,y+h/2,.217,.189,h+.117,.193,trim)
      box(u+s*.221,y+h/2,.246,.08,h+.111,.107,stone)
      if(high){
        box(u+s*.309,y+h*.535,.248,.086,h*1.074,.138,trim)
        box(u+s*.384,head+.297,.271,.128,1.024,.136,trim)
        box(u+s*.425,head+.626,.31,.122,.36,.178,stone)
        box(u+s*.352,head-.14,.312,.214,.138,.147,trim)
      }
    }
    box(x,head+.119,.184,b+.349,.237,.28,trim)
    if(high){
      box(x,head+.535,.285,b+.277,.403,.096,trim)
      box(x,head+.278,.314,b+.319,.068,.147,stone)
      box(x,head+.385,.342,b+.204,.039,.103,trim)
      box(x,head+.773,.309,b+.671,.093,.147,stone)
      if(style!=='louvres'){
        hood(x,head+1.017,outer+.223,true)
        sill(x,y,outer+.059,true)
      }
      if(!blind&&!east&&style!=='louvres')vent(x,y-.561,.365)
    }else{
      hood(x,head+.536,outer+.259)
      sill(x,y,outer+.053)
      if(!blind&&style!=='flat')cage(f,x,y+.042,b+.034,h-.078,bar)
      if(!east){
        box(x,y-1.082,.245,b+.509,1.83,.049,stone)
        for(const s of sides)box(x+s*(b*.5+.209),y-1.063,.272,.07,1.811,.079,trim)
      }
    }
  }
  function mainEntrance(){
    const {width:b,depth:D,height:h}=entrance,r=b/2
    const grade=f.grade(c),ground=grade+.116,lintel=grade+h
    const spring=lintel-r,back=-D+.089,leaf=spring-ground-.152
    frames.push([c-r,c+r,y0,lintel])
    // Close the two corners between the round head and the shell cut.
    const arch=new T.Shape()
    arch.absarc(0,0,r,Math.PI,0,true)
    arch.lineTo(r,r+.018);arch.lineTo(-r,r+.018);arch.closePath()
    f.solid(c,spring,-D,new T.ExtrudeGeometry(arch,{depth:D+.306,bevelEnabled:false,curveSegments:22}),trim)
    box(c,grade-.026,(.393-D)*.5,b+.37,.284,D+.393,stone)
    box(c,ground-.018,(.432-D)*.5,b+.474,.065,D+.432,trim)
    box(c,ground+leaf/2,-D+.031,b,leaf+.286,.077,black)
    surface(f,doorleaf,c,ground,back,b-.04,leaf)
    const wreath=new T.TorusGeometry(.117,.026,6,20)
    for(const s of sides){
      const u=c+s*r,x=c+s*.467
      box(u+s*.14,(spring+y0)*.5,(.363-D)*.5,.289,spring-y0+.017,D+.363,trim)
      box(u+s*.375,(spring+y0)*.5,.279,.195,spring-y0,.173,stone)
      for(const [dx,w,d]of [[.055,.084,.388],[.154,.037,.409],[.343,.062,.378],[.483,.079,.374]]){
        box(u+s*dx,ground+leaf*.5,d,w,leaf+.251,.092,trim)
      }
      for(const [off,w,depth]of [[-.161,.473,.431],[-.063,.566,.487],[.024,.62,.52]]){
        box(u+s*.219,spring+off,depth-.099,w,.104,.212,trim)
      }
      for(let k=1;k<10;k++)bar(u+s*.27,y0+.435*k,.379,.48,.009,.009,0xb6a485)
      box(u+s*.208,ground+.118,.353,.538,.261,.253,stone)
      // Flush wicket in the green planked door, with two ring knockers.
      const t=c+s*r*.671
      bar(t,ground+leaf*.366,back+.026,.029,leaf*.734,.017,0x182922)
      bar(c+s*r*.335,ground+leaf*.729,back+.026,r*.679,.027,.018,0x182922)
      bar(c+s*r/2,ground+.081,back+.031,r-.04,.135,.039,0x23392c)
      const hand=ground+1.826
      f.ball(x,hand+.058,back+.063,.123,.149,.05,black,8)
      f.ball(x,hand+.054,back+.111,.083,.106,.073,brass,8)
      f.solid(x,hand-.064,back+.17,wreath,0x332e28)
      f.ball(x,hand-.18,back+.075,.052,.067,.046,0x40362c,7)
      for(const k of sides)f.ball(x+k*.078,hand+.17,back+.093,.045,.075,.053,black,6)
    }
    bar(c,ground+leaf/2,back+.024,.034,leaf,.03,0x172922,0,false)
    // Fanlight spokes end at a raised semicircular timber boss.
    f.solid(c,spring,back,new T.CircleGeometry(r-.006,38,0,Math.PI),0x181b1d)
    f.solid(c,spring,back+.093,new T.CircleGeometry(.443,22,0,Math.PI),sage)
    arc(f,c,spring,back+.038,.433,.05,.099,0x37493a)
    for(let i=1;i<13;i++){
      const a=i*Math.PI/13
      box(c+.93*Math.cos(a),spring+.93*Math.sin(a),back+.067,.069,.947,.097,sage,a-Math.PI/2)
    }
    for(const [off,m]of [[-.126,0x23382d],[-.063,sage],[.001,0x35493d]])
      box(c,spring+off,back+.083,b,.083,.139,m)
    arc(f,c,spring,back+.036,r-.079,.082,.101,sage)
    for(const [a,w,d,m]of [[0,.491,.361,trim],[.041,.093,.409,stone],[.149,.036,.433,trim],
      [.34,.074,.402,stone],[.429,.08,.427,trim],[.513,.038,.377,stone]]){
      arc(f,c,spring,.139,r+a,w,d-.139,m)
    }
    for(let k=1;k<14;k++){
      const a=k*Math.PI/14
      bar(c+(r+.241)*Math.cos(a),spring+(r+.241)*Math.sin(a),.369,.011,.417,.012,0xbcaa8f,a-Math.PI/2)
    }
    f.solid(c,lintel-.039,.322,prism([[-.226,0],[.226,0],[.328,.735],[-.328,.735]],.298),trim)
    // Shallow stone inscription directly to the right of the green door.
    const sign=c+3.019
    box(sign,y0+2.905,.318,.964,.613,.119,stone)
    surface(f,tablet,sign,y0+2.617,.382,.931,.586)
    // Both sloping shoulders of the central ground floor bay.
    for(const s of sides){
      const x=c+s*4.194
      box(x,y0+2.487,.243,.667,4.998,.263,trim)
      box(x,y0+5.017,.287,.87,.175,.336,stone)
      box(x,y0+5.124,.327,.913,.081,.399,trim)
      box(x,y0+.336,.269,.793,.708,.334,stone)
      for(let k=1;k<=11;k++)bar(x,y0+.43*k,.379,.648,.009,.013,0xc8af8a)
    }
  }

  function balconyDoors(){
    const base=y0+7.496,H=4.316
    // The outer closed shutters flank an arched centre with short
    // projecting half-leaves and a broken curved head above.
    for(const s of sides){
      const u=c+s*3.092
      opening(u,base,1.488,H,true,'louvres')
      hood(u,base+H+1.017,2.809,true)
      box(c+s*1.326,base+2.636,.274,.212,5.273,.256,trim)
      box(c+s*1.325,base+4.71,.314,.372,.314,.293,stone)
      box(c+s*1.452,base+5.014,.323,.781,.153,.421,trim)
      // The centre of the segmental pediment is left open.
      const a=s===1?.486:Math.PI-1.114,b=s===1?1.114:Math.PI-.486
      for(const [r,t,d,m]of [[2.036,.118,.381,trim],[2.158,.08,.45,stone],
        [2.237,.064,.526,trim],[2.295,.073,.594,stone]]){
        arc(f,c,base+3.987,.168,r,t,d-.168,m,a,b)
      }
    }
    const w0=1.857,r=w0/2,spring=base+3.927
    frames.push([c-r,c+r,base,spring])
    box(c,(base+spring)/2,.053,w0,spring-base,.056,black)
    surface(f,upperGlass[1],c,base,.089,w0-.055,3.916)
    glass(w,f,c,base,.103,w0-.059,3.888)
    f.solid(c,spring,.256,new T.CircleGeometry(r,24,0,Math.PI),sage)
    for(let k=1;k<10;k++){
      const h=k*.09
      bar(c,spring+h,.278,2*Math.sqrt(r*r-h*h),.032,.026,0x1d3028)
    }
    arc(f,c,spring,.218,r,.171,.148,trim)
    arc(f,c,spring,.235,r+.159,.083,.198,stone)
    f.solid(c,spring+.857,.289,prism([[-.147,0],[.146,0],[.247,.307],[-.232,.307]],.203),trim)
    const split=base+2.564
    for(const s of sides){
      const u=c+s*r*.5
      box(c+s*(r+.095),base+1.972,.231,.192,3.95,.246,trim)
      bar(c+s*(r+.174),base+1.976,.364,.062,3.963,.061,0xe6d6b7)
      for(let j=0;j<2;j++){
        const v=split+j*.669
        surface(f,shutter,u,v,.215,r*.935,.644)
        outline(u,v,r*.924,.638,.237,sage,.054)
      }
      // An inset piece of glazing can be seen between the open shutters.
      const angle=-s*.748,dx=s*.383*Math.cos(angle),dd=-s*.383*Math.sin(angle)
      const leafOrigin=c+s*(r-.018)
      function leaf(v,a,h,b,d,m){
        const [X,Z]=f.at(leafOrigin+dx+Math.cos(angle)*v+.03*Math.sin(angle),.325+dd-Math.sin(angle)*v)
        w.box(X,base+a,Z,b,h,d,m,f.yaw+angle)
      }
      leaf(0,1.303,2.506,.799,.067,sage)
      for(let i=0;i<28;i++)leaf(0,.161+i*.086,.037,.711,.093,0x21382e)
      for(const k of sides)leaf(.374*k,1.319,2.546,.058,.124,sage)
      for(const a of [.108,1.284,2.511])leaf(0,a,.073,.779,.126,sage)
    }
    bar(c,base+2.36,.264,.072,4.697,.069,sage)
    bar(c,split,.266,w0,.078,.098,sage)
    loggia(f,c,base,bar)
    // The podium reads 34 m above sea level at the middle of the DSM.
    box(c,roof+.859,-2.709,9.732,1.718,5.683,stone)
    box(c,roof+1.706,-2.709,9.788,.095,5.722,trim)
  }
  if(front){
    mainEntrance()
    balconyDoors()
    for(const s of sides){
      // Six large sash windows on each side above five real openings
      // and a stone-filled end bay at pavement level.
      for(let i=0;i<6;i++){
        const x=c+s*(6.246+i*3.174)
        opening(x,up,1.421,3.558,true,'plain',i+(s<0?1:0))
        opening(x,low,1.298,2.609,false,i===5?'blind':'plain')
      }
      // Short lengths of conduit surviving below the ashlar string.
      const a=c+s*4.6,b=c+s*9.995
      pipe(f,0,0,0,[[a,y0+6.898,.369],[a+s*.344,y0+6.752,.36],
        [b-s*.415,y0+6.843,.337],[b,y0+6.302,.296],[b,y0+5.619,.283]],.015,brass)
      box(b,y0+5.581,.307,.131,.142,.117,0x817668)
    }
  }else if(east){
    // Below this return the road drops to the pedestrian passage. The
    // unornamented intermediate light belongs to a stair or landing.
    for(const [i,u]of [1.061,5.158,L-2.141].entries()){
      opening(u,up,1.288,3.561,true,'plain',1-i%2)
      if(i)opening(u,low,1.259,2.591,false,i===2?'plain':'flat')
    }
    opening(3.139,up+.103,1.211,3.305,true,'simple')
    for(const x of [2.26,4.307,7.562,L-2.142])vent(x,y0+6.392,.499)
  }else{
    // VAL 1735, right-hand return on Triq il-Punent. The TWO blind
    // first-floor recesses beside the corner still retain their hoods.
    for(let i=0;i<4;i++){
      const x=2.107+2.476*i
      opening(x,up,1.196,3.555,true,i<2?'blind':'plain',i%2)
      opening(x,low,1.244,2.599,false)
    }
    vent(3.391,y0+5.966)
  }

  // The ashlar is segmented so the dark glass really sits behind the
  // surrounding stone. Build full-height strips in every open interval.
  const stops=Array.from(new Set([0,L,...frames.flatMap(q=>q.slice(0,2))])).sort((a,b)=>a-b)
  function strip(a,b,y,t,m=stone){
    if(t-y>.001&&b-a>.001)box((a+b)*.5,(y+t)*.5,wallFace*.5,b-a,t-y,wallFace,m)
  }
  for(let k=1;k<stops.length;k++){
    const a=stops[k-1],b=stops[k],u=(a+b)/2
    let y=start
    const openings=frames.filter(([l,r])=>l<u&&r>u).sort((a,b)=>a[2]-b[2])
    for(const [,,low,high] of openings){
      strip(a,b,y,low);y=high
    }
    strip(a,b,y,roof)
  }

  function course(l,r,y,h,d,m){
    if(r-l>0)box((l+r)*.5,y,d*.5,r-l,h,d,m)
  }
  const bands=[[5.148,.049,.261,trim],[6.338,.054,.273,stone],[6.906,.111,.354,trim],[6.997,.068,.386,stone],
    [13.892,.082,.323,trim],[14.038,.151,.302,stone],[14.43,.091,.348,trim],
    [14.51,.084,.391,stone],[14.627,.153,.482,trim],[14.731,.087,.533,stone],
    [14.858,.196,.607,trim],[14.992,.088,.647,stone],[15.511,.094,.354,trim]]
  for(const [h,b,d,m]of bands){
    if(front&&h<7.4){
      course(0,c-4.09,y0+h,b,d,m);course(c+4.09,L,y0+h,b,d,m)
    }else course(-.084,L+.084,y0+h,b,d,m)
  }
  course(-.018,L+.018,roof+.075,.175,.282,stone)
  // Paired pilasters turn the corners, with the broad lower plinth
  // continuing over the exposed wall overlooking the Ġendus crossing.
  for(const s of sides){
    if(!front&&(east?s<0:s>0))continue
    const x=s<0?.462:L-.462
    box(x,(top+start)/2,.177,1.155,top-start,.298,trim)
    for(const k of sides)box(x+k*.511,y0+7.915,.299,.125,13.314,.115,stone)
    for(const [v,h,b,d,m]of [[1.157,.384,1.199,.422,stone],[1.418,.104,1.28,.488,trim],
      [1.54,.11,1.237,.44,stone],[1.709,.081,1.287,.452,trim],[6.463,.073,1.199,.416,trim],
      [6.726,.11,1.286,.451,stone],[6.843,.087,1.31,.51,trim],[6.957,.125,1.377,.568,stone],
      [13.838,.117,1.22,.451,trim],[13.961,.084,1.261,.506,stone]]){
      box(x,y0+v,.5*d,b,h,d,m)
    }
  }
  return true
}
