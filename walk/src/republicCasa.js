import {jeweller} from './republicRetail.js'
import * as T from 'three'
import {glass,surface} from './storefront.js'

// Looking at the south wall, u increases uphill from St Dominic Street.
// Survey marks refer to the upright images in planning/republic-casa.md.
const cafeFront=q=>['at-door',825,550,q]
const flowerBox=q=>['at-gallery',550,825,q]
const palace=q=>['cp-palace',1410,1053,q]
const door=q=>['cp-door',900,1205,q]
const messina=q=>['cp-messina',960,1425,q]
const flag=q=>['cp-sign',1000,667,q]
const {PI,sin,cos,abs}=Math
const V=(...p)=>new T.Vector3(...p)
const sides=[-1,1],pale='light',stone='stone'
const iron=0x292727,green=0x1a3531,trim=0x2e413a,cream=0xeadbc2
const graphite=0x66666a,grey=0x848184,gold=0xb99a56,honey=0xd39141,sienna=0xc18643
function frame(f,u,y,d,b,h,t,r,m){
  for(const s of sides){
    f.box(u+s*b/2,y+h/2,d,t,h+t,r,m)
    f.box(u,y+(s+1)*h/2,d,b,t,r,m)
  }
}
function shape(f,u,y,d,a,t,m){
  f.solid(u,y,d,new T.ExtrudeGeometry(a,{depth:t,curveSegments:12,bevelEnabled:false}),m)
}
function arch(f,u,y,d,r,h,t,reach,m){
  const a=new T.Shape()
  a.absellipse(0,0,r+t,h+t,0,PI,false)
  a.lineTo(-r,0);a.absellipse(0,0,r,h,PI,0,true);a.closePath()
  shape(f,u,y,d,a,reach,m)
}
function head(f,u,y,d,r,h,m){
  f.solid(u,y,d,new T.CircleGeometry(1,30,0,PI).scale(r,h,1),m)
}
function wire(f,p,q,r,m=iron,n=6){
  const a=V(...p),b=V(...q),c=a.clone().lerp(b,.5),v=b.sub(a)
  const g=new T.CylinderGeometry(r,r,v.length(),n,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()))
  f.solid(c.x,c.y,c.z,g,m)
}
function curve(f,u,y,d,pts,r,m=iron,n=12){
  const spine=new T.CatmullRomCurve3(pts.map(p=>V(...p)))
  f.solid(u,y,d,new T.TubeGeometry(spine,n,r,5,false),m)
}
function notice(f,u,y,d,b,h,paint,width=512,height=256){
  const c=document.createElement('canvas')
  c.width=width;c.height=height
  const ctx=c.getContext('2d')
  const text=(str,x,cy,font,fill,max=width-12)=>{
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font;ctx.fillStyle=fill
    ctx.fillText(str,x,cy,max)
  }
  paint(ctx,text)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  f.solid(u,y+h/2,d,new T.PlaneGeometry(b,h),new T.MeshLambertMaterial({map,alphaTest:.26}))
}
function plaque(f,u,y,d,b,h,label,paper='#e9dfc5',ink='#392b24'){
  notice(f,u,y,d,b,h,(ctx,text)=>{
    ctx.fillStyle=paper;ctx.fillRect(0,0,512,128)
    text(label,256,66,'bold 86px Georgia, serif',ink,470)
  },512,128)
}
function lantern(f,u,y,d=.233){
  f.box(u,y-.1,.11,.07,.643,.171,iron)
  f.box(u,y+.218,d*.5,.044,.039,d+.187,iron)
  f.column(u,y+.17,d,.024,.177,.127,iron,4)
  f.column(u,y-.041,d,.153,.11,.291,0xf5deb1,4)
  f.column(u,y-.218,d,.133,.061,.079,iron,4)
  for(let i=0;i<4;i++){
    const a=i*PI/2
    wire(f,[u+sin(a)*.153,y+.108,d+.153*cos(a)],[u+sin(a)*.118,y-.195,d+.118*cos(a)],.014)
  }
  f.ball(u,y-.301,d,.043,.058,.043,iron,6)
}
function sash(f,u,y,b,h,m=green,d=.087,paint=0x6f7770,t=.103){
  f.box(u,y+h/2,d-.052,b+.13,h+.13,.116,0x38362f)
  f.box(u,y+h/2,d+.011,b,h,.052,paint)
  frame(f,u,y,d+.011,b+.106,h+.107,t,.205,pale)
  frame(f,u,y,d+.02,b-.057,h-.057,.064,.088,m)
  f.box(u,y+h/2,d+.053,.068,h,.069,m)
  for(let j=1;j<3;j++)f.box(u,y+h*j/3,d+.051,b,.035,.056,m)
  f.box(u,y-.081,d+.036,b+.294,.097,.267,pale)
}
function vents(f,u,y,b,h,d=.107,m=green){
  f.box(u,y+h/2,d-.066,b,h,.128,0x1f2724)
  for(let i=0,n=Math.floor(h/.072);i<n;i++)
    f.box(u,y+(i+.52)*h/n,d+.012,b,.049,.064,m,0,-.43)
  frame(f,u,y,d+.014,b,h,.064,.09,m)
  f.box(u,y+h/2,d+.03,.054,h,.079,m)
}
function grid(f,u,y,d,b,h,n=6,k=6){
  for(let i=0;i<=n;i++)f.box(u+b*(i/n-.5),y+h/2,d,.019,h,.023,iron)
  for(let i=0;i<=k;i++)f.box(u,y+h*i/k,d+.013,b,.02,.025,iron)
}
function bracket(f,u,y,d,m=pale){
  // The lower profile rolls back into the wall in two cuts.
  const a=new T.Shape().moveTo(0,0).lineTo(-d,0).lineTo(-d,-.122)
  a.lineTo(-d*.82,-.147);a.bezierCurveTo(-d*.803,-.53,-d*.276,-.182,-d*.228,-.632)
  a.lineTo(-d*.236,-.669);a.lineTo(0,-.669);a.closePath()
  f.solid(u-.121,y,0,new T.ExtrudeGeometry(a,{depth:.242,curveSegments:6,bevelEnabled:false}).rotateY(PI/2),m)
}
function ironwork(f,u,y,d,b,n){
  for(const v of [.021,.472,.932])f.box(u,y+v,d,b,.042,.056,iron)
  for(let i=0;i<=n;i++){
    const x=u+b*(i/n-.5)
    f.box(x,y+.47,d,.022,.922,.027,iron)
    if(i===n)continue
    for(const s of sides){
      f.solid(x+b/(2*n),y+.468+s*.349,d,new T.TorusGeometry(.069,.012,4,8),iron)
      f.box(x+b/(2*n),y+.472,d,.113,.113,.024,iron,s*PI/4)
    }
  }
}

// Several of the street's most recognisable features are viewed end-on.
// The projecting side lights are glazed and panelled as well as the front.
const windowPanes=[
  [783,382,813,382,808,456,778,457],
  [839,380,871,373,867,455,837,455],
  [963,369,1006,363,1005,452,962,454],
  [1037,361,1081,356,1073,453,1031,453],
  [1115,351,1166,348,1162,449,1109,451]
]
function gallery(w,f,u,y,b,h,n,opt={}){
  const m=opt.colour??green,t=opt.trim??trim,r=opt.reach??.945
  const {box}=f
  const lip=opt.lip??.084,split=opt.small?.437:.355
  const middle=y+h*split,transom=opt.small?y+h-.087:y+h*.773
  const lightH=transom-middle-.154,span=b/n
  box(u,y+h*.49,r*.47,b,h*.982,r*.934,m)
  for(const [v,d,height,over,material] of [[0,.041,.122,.1,t],[.084,.009,.048,.031,m],[h*split,.061,.096,.091,t],
    [h*split+.067,.032,.041,.063,m],[h-.061,.066,.108,.112,t],[h+.028,.131,.09,.214,m],
    [h+.097,.179,.048,.307,opt.roof??0x894037]]){
    box(u,y+v,(r+d)/2,b+over,height,r+d,material)
  }
  for(let i=0;i<n;i++){
    const x=u+span*(i+.5-n/2)
    const p=span-.095,z=r+.003
    box(x,y+h*split*.503,r-.021,span-.073,h*split-.166,.058,m)
    if(opt.casa){
      surface(f,palace([831,509,925,509,923,573,831,568]),x,y+.137,z,p,h*split-.239)
      surface(f,palace(windowPanes[i%5]),x,middle+.093,z,p,lightH)
      surface(f,palace([1043,296,1085,290,1081,328,1037,334]),x,transom+.049,z,p,y+h-transom-.192)
    }else if(opt.flower){
      const a=316+i*55
      surface(f,flowerBox([a,129-i*3,a+41,127-i*3,a+41,169-i*3,a,171-i*3]),x,y+.137,r+.014,p,h*split-.239)
      surface(f,flowerBox([a,51-5*i,a+41,47-5*i,a+41,105-3*i,a,108-3*i]),x,middle+.093,z,p,lightH)
    }else if(opt.corner){
      surface(f,messina([549,870,637,871,637,904,548,903]),x,y+.137,z,p,h*split-.239)
      surface(f,messina([546,796,580,797,580,840,546,840]),x,middle+.093,z,p,lightH)
      surface(f,messina([547,752,581,753,581,776,547,776]),x,transom+.047,z,p,y+h-transom-.19)
    }else{
      box(x,middle+.093+lightH/2,z,p,lightH,.025,opt.glazing??0x8c9289)
      if(!opt.small)box(x,(transom+y+h-.1)/2,z,p,y+h-transom-.182,.026,opt.glazing??0xb2aca1)
    }
    frame(f,x,y+.136,r+.006,p-.046,h*split-.238,.031,.046,t)
    frame(f,x,middle+.094,r+.007,p,lightH,.038,.063,t)
    if(!opt.small)frame(f,x,transom+.041,r+.007,p,y+h-transom-.166,.037,.052,t)
    if(opt.flower){
      for(let k=0;k<10;k++){
        const a=k*PI/5
        box(x+sin(a)*.087,y+h*.219+.087*cos(a),r+.048,.049,.127,.037,t,-a)
      }
      f.ball(x,y+h*.219,r+.071,.051,.051,.029,m)
    }
    if(opt.casa)for(const s of sides)
      f.ball(x+s*p*.379,middle-.116,r+.054,.028,.03,.046,0xadaba3,6)
  }
  glass(w,f,u,middle+.091,r+.046,b-.091,y+h-middle-.189)
  for(let i=0;i<=n;i++)box(u+(i-n/2)*span,y+h/2,r-.01,.079,h,.12,m)
  if(!opt.small)box(u,transom,r+.006,b,.078,.101,t)
  for(const s of sides){
    const x=u+s*b/2
    box(x,y+h/2,r/2,.087,h,r,m)
    box(x+s*.047,middle+.091+lightH/2,r*.481,.023,lightH,r-.174,opt.glazing??0x6b7774)
    if(!opt.small)box(x+s*.047,(transom+y+h-.079)/2,r*.481,.023,y+h-transom-.163,r-.174,opt.glazing??0x808684)
    for(const v of [.137,h*split-.107,h*split+.084,transom-y,h-.133])box(x+s*.059,y+v,r/2,.041,.048,r-.081,t)
    for(const a of [.078,r-.084])box(x+s*.058,y+h*.501,a,.037,h-.139,.054,t)
  }
  if(opt.nobase)return
  box(u,y-.108,(r+.046)/2,b+.176,.138,r+.108,opt.ledge??pale)
  const count=opt.count??Math.round(b/1.48)+1
  for(let j=0;j<count;j++)bracket(f,u+(b-.578)*(j/(count-1)-.5),y-.172,r+lip,opt.bracket??pale)
}

function casaEntry(w,f,u,y){
  const {box}=f
  // Five stone steps lead into the shaded hallway, seen between folded
  // shutters, as described in the museum's access statement.
  for(let j=0;j<5;j++){
    box(u,y+.077+j*.156,-.188-j*.326,2.187,.164,.343,pale)
    box(u,y+.154+j*.156,-.042-j*.326,2.196,.027,.054,0xc4b294)
  }
  box(u,y+.73,-2.358,2.195,.109,1.5,pale)
  box(u,y+4.048,-1.564,2.182,.092,3.171,0x9a8060)
  box(u,y+2.141,-3.136,2.18,4.117,.055,0x534436)
  box(u,y+2.107,-3.097,1.436,2.569,.04,0x30291f)
  head(f,u,y+3.382,-3.064,.715,.539,0x28271d)
  for(const s of sides){
    const v=u+s*1.084
    box(v,y+2.024,-1.564,.033,4.062,3.119,0xc29f79)
    const x=u+s*.974
    box(x,y+1.853,-.605,.127,3.553,1.139,green)
    for(const [lo,h] of [[.407,.913],[1.46,1.266],[2.887,.552]]){
      box(x-s*.074,y+lo+h/2,-.613,.032,h,.911,0x122623)
      for(const z of [-.144,-1.087])box(x-s*.099,y+lo+h/2,z,.037,h,.048,trim)
      for(const v of [lo,lo+h])box(x-s*.099,y+v,-.608,.037,.038,.979,trim)
    }
    f.ball(x-s*.134,y+1.993,-.611,.069,.063,.074,0x73522e,8)
    f.solid(x-s*.163,y+1.899,-.611,new T.TorusGeometry(.091,.017,6,13).rotateY(PI/2),0x745439)
    // The two folded gate leaves and smooth handrail.
    for(let j=0;j<8;j++)box(x-s*.182,y+.792,-.13-j*.123,.018,1.006,.026,iron)
    for(const b of [.29,.47,1.209,1.296])box(x-s*.182,y+b,-.576,.033,.03,1.062,b===1.296?gold:iron)
    for(const z of [-.239,-1.071,-1.791])box(u+s*.674,y+.529-z*.463,z,.044,.94,.044,iron)
    wire(f,[u+s*.674,y+1.054,-.182],[u+s*.674,y+1.79,-1.827],.037,gold)
    // A slim iron fan and grille sit above the black-green leaves.
    box(u+s*1.205,y+1.947,.116,.257,3.768,.322,graphite)
    box(u+s*1.139,y+1.917,.276,.094,3.635,.106,grey)
    box(u+s*1.309,y+2.218,.22,.059,3.12,.139,grey)
    box(u+s*1.201,y+.345,.147,.433,.843,.444,grey)
    box(u+s*1.199,y+3.619,.141,.386,.133,.409,grey)
    box(u+s*1.063,y+1.999,.026,.061,3.344,.24,pale)
    box(u+s*.813,y+2.105,-3.034,.103,2.674,.145,0x997f64)
  }
  // The central visitor opening is kept behind the street collision line.
  box(u,y+.071,.051,2.206,.208,.181,pale)
  box(u,y+3.71,-.126,2.201,.801,.293,0x493c2d)
  box(u,y+3.549,.031,2.15,.162,.274,green)
  // Gold monogram in the cast-iron fanlight, cut to its actual radial shape.
  const fan=new T.CircleGeometry(1,36,0,PI),p=fan.attributes.position,uv=fan.attributes.uv
  for(let k=0;k<p.count;k++){
    const q=(p.getX(k)+1)/2,v=p.getY(k)
    uv.setXY(k,(205+276*q-16*v)/900,1-(491-29*q-129*v)/1205)
  }
  f.solid(u,y+3.597,.134,fan.scale(1.034,.912,1),'cp-door')
  const cheek=new T.Shape().moveTo(-1.337,3.595).lineTo(-1.337,4.125)
  cheek.quadraticCurveTo(-.947,4.201,-.918,4.832).lineTo(.918,4.832)
  cheek.quadraticCurveTo(.947,4.201,1.337,4.125).lineTo(1.337,3.595)
  cheek.lineTo(1.04,3.595);cheek.absellipse(0,3.595,1.04,.921,0,PI,false);cheek.closePath()
  shape(f,u,y,.035,cheek,.188,graphite)
  arch(f,u,y+3.596,.173,1.021,.917,.089,.166,grey)
  for(const s of sides)
    curve(f,u,y,.284,[[s*1.324,4.107,0],[s*1.111,4.224,0],[s*.978,4.446,0],[s*.921,4.786,0]],.035,grey,8)
  for(const [v,b,h,r] of [[4.793,1.995,.079,.342],[4.921,2.128,.178,.387],[5.064,2.36,.081,.458],
    [5.197,2.306,.16,.436],[5.339,2.566,.121,.525],[5.458,2.685,.096,.613]])
    box(u,y+v,.5*r,b,h,r,v===5.458?grey:graphite)
  surface(f,door([164,580,188,585,186,606,164,602]),u-1.179,y+2.674,.346,.174,.155)
  for(const [a,b,width,h,q] of [[2.122,2.748,.997,.372,[639,628,807,618,811,681,639,685]],
    [2.106,1.915,.61,.65,[669,707,775,707,779,817,673,812]],
    [1.617,2.119,.227,.291,[598,729,635,729,638,780,599,779]],
    [1.617,1.786,.155,.263,[606,792,631,793,629,842,606,839]]]){
    box(u+a,y+b+h/2,.066,width+.013,h+.012,.142,pale)
    surface(f,door(q),u+a,y+b,.142,width,h)
  }
  // The banner hangs crosswise. Two outward faces let the text read from
  // either direction on the street. Its hem has a shallow free drape.
  box(u,y+5.438,1.507,.067,.082,3.032,0xbbb2a0)
  for(const s of sides){
    wire(f,[u+s*.734,y+5.281,.214],[u,y+5.423,2.996],.011,0x97866e)
    const g=new T.PlaneGeometry(1,1,12,11),{position:q,uv}=g.attributes
    for(let i=0;i<q.count;i++){
      const x=uv.getX(i),v=1-uv.getY(i),a=s*(x-.5)
      q.setXYZ(i,s*.004+(.023+v*.065)*sin(a*8+.3*v),-.024*sin(PI*x)-v*2.083,-a*1.147)
      uv.setXY(i,(404+x*176+v*(13*x-6))/1000,1-(143+v*334)/667)
    }
    g.computeVertexNormals()
    f.solid(u,y+5.385,2.265,g,'cp-sign')
  }
  box(u,y+3.888,-1.859,.032,.342,.032,iron)
  f.column(u,y+3.585,-1.859,.136,.105,.281,0xf2bd7a,6)
  for(const v of [3.739,3.421])f.column(u,y+v,-1.859,.154,.158,.039,iron,6)
  // Warm ochre hall, a green inner partition and a small framed portrait.
  for(const s of sides)box(u+s*.377,y+2.075,-3.014,.039,2.559,.071,green)
  box(u,y+2.148,-2.99,.521,.671,.035,gold)
  box(u,y+2.148,-2.962,.452,.597,.034,0x392521)
  f.ball(u,y+2.244,-2.933,.091,.116,.03,0xb57b55)
  f.ball(u,y+2.005,-2.933,.186,.111,.03,0x643526)
  w.block(...f.at(u,.139),2.898,.428,f.yaw)
}

export function republicCasa(w,f,top,dominic,christopher){
  casaEntry(w,f,15.82,f.grade(15.82))
  casa(w,f,top)
  if(dominic)sideDoor(w,dominic,top)
  jeweller(w,f,top)
  cornerPalace(w,f,christopher)
}

// Small circular tables stay level while individual feet reach the slope.
function bistro(w,f,u,d,checked=false,reverse=false){
  const y=w.ground(...f.at(u,d)),r=checked?.316:.274
  const {box}=f,m=checked?iron:0x343f32
  f.column(u,y+.738,d,r,r,.046,checked?cream:0x514339,18)
  if(checked){
    const mat=w.mats.casaCloth??=(()=>{
      const c=document.createElement('canvas');c.width=c.height=96
      const a=c.getContext('2d')
      a.fillStyle='#f2e4cb';a.fillRect(0,0,96,96);a.fillStyle='rgba(144,18,23,.65)'
      for(let i=0;i<6;i++){a.fillRect(0,16*i,96,8);a.fillRect(16*i,0,8,96)}
      const map=new T.CanvasTexture(c)
      map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
      return new T.MeshStandardMaterial({map,roughness:.95,side:T.DoubleSide})
    })()
    const g=new T.PlaneGeometry(.662,.662,14,14),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),z=p.getY(i),a=Math.hypot(x,z)
      const r2=Math.min(1,.321/(a||1))
      p.setXYZ(i,x*r2,-Math.max(0,a-.322)*1.39,-z*r2)
    }
    g.computeVertexNormals()
    f.solid(u,y+.767,d,g,mat)
    f.column(u,y+.842,d,.015,.044,.168,0xa57839)
    f.column(u,y+.946,d,.042,.073,.089,0xf5c286)
  }
  for(const s of sides){
    wire(f,[u-s*.184,y+.712,d-.024],[u+s*.194,f.grade(u+s*.194),d-.024],.012,m)
    wire(f,[u-s*.184,y+.712,d+.074],[u+s*.194,f.grade(u+s*.194),d+.074],.012,m)
    const a=u+s*.506,level=f.grade(a)
    const seat=checked?0x332828:((s===1)!==reverse?0x1b335d:0xd3a327)
    box(a,level+.457,d,.346,.052,.362,seat)
    for(const side of sides){
      const b=d+side*.159
      wire(f,[a-s*.158,f.grade(a-s*.158),b],[a+s*.191,level+.864,b],.011,m)
      wire(f,[a+s*.183,f.grade(a+s*.183),b],[a-s*.171,level+.449,b],.012,m)
    }
    for(const v of [.732,.828])box(a+s*.176,level+v,d,.033,.049,.382,m)
    box(a+s*.152,level+.171,d,.029,.023,.329,m)
  }
  w.block(...f.at(u,d),1.381,r*2,f.yaw)
}
function casa(w,f,top){
  const {box}=f,y=f.grade(15.82)
  for(const [a,b,d,v] of [[-.181,.25,.127,stone],[-.046,.104,.243,pale],[.039,.066,.307,stone],
    [.128,.127,.237,pale],[1.015,.144,.213,pale],[1.126,.091,.286,pale]]){
    box(14.012,top+a,.044,28.101,b,d*2,v)
  }
  for(let i=0;i<6;i++)box(.356+i*5.47,top+.544,.029,.731,1.017,.417,pale)
  const lathe=new T.LatheGeometry([[.076,0],[.081,.082],[.048,.146],[.109,.269],[.118,.359],
    [.051,.521],[.079,.598],[.059,.717],[.093,.771]].map(v=>new T.Vector2(...v)),8)
  for(let j=0;j<5;j++)for(let i=0;i<13;i++)f.solid(.899+j*5.47+i*.367,top+.191,.047,lathe,pale)
  for(const a of [9.65,19.207,24.678]){
    box(a,top-.568,.037,.274,.155,.084,0x494339)
    box(a,top-.668,.054,.281,.04,.099,stone)
  }
  for(const a of [.269,27.882]){
    box(a,y+5.918,.016,.345,11.693,.137,pale)
    for(const [v,h,d] of [[-1.556,.129,.354],[-1.421,.117,.428],[-1.286,.16,.482]])
      box(a,top+v,.079,.252+d,h,d,pale)
  }
  // High half-round reveals above the two enclosed, six-light gallariji.
  const deck=y+5.428
  for(const a of [7.801,23.634]){
    head(f,a,deck+3.692,.082,2.202,1.214,0x948066)
    arch(f,a,deck+3.701,.074,2.211,1.213,.061,.079,pale)
    gallery(w,f,a,deck,5.329,3.439,6,{casa:true,count:4,reach:1.037})
    box(a,deck+3.514,.039,1.739,.321,.107,0x665747)
  }
  sash(f,15.82,y+5.547,1.355,3.051,green)
  surface(f,palace([557,301,616,289,607,507,546,505]),15.82,y+5.589,.127,1.245,2.943)
  box(15.82,y+7.046,.159,.04,2.973,.027,green)
  for(let i=1;i<4;i++)box(15.82,y+5.602+i*.722,.164,1.269,.021,.039,green)
  sash(f,3.572,y+5.498,1.106,3.024,trim)
  for(const [a,h] of [[7.842,1.647],[5.248,1.294]])vents(f,a,deck-h-.514,1.032,h)
  // The central doorway has a narrow service entrance and small lamp to
  // its downhill side. The uphill side has a much wider carriage opening.
  const aux=13.153,level=f.grade(aux)
  box(aux,level+1.383,.043,.991,2.858,.137,0x897252)
  box(aux,level+1.437,.096,.835,2.536,.087,0xc7b894)
  for(const j of [0,1,2])frame(f,aux,level+.341+j*.765,.168,.676,.632,.042,.051,0xb3a481)
  box(aux,level+.087,.137,1.004,.233,.34,pale)
  lantern(f,10.106,f.grade(10.106)+2.587)
  const x=23.66,h=f.grade(x),spring=deck-.954
  box(x,(h+spring)*.5,.027,3.32,spring-h+.277,.081,green)
  head(f,x,spring,.079,1.659,.539,green)
  arch(f,x,spring,.046,1.663,.542,.147,.154,pale)
  for(const s of sides)box(x+s*1.744,(h+spring)*.5,.101,.159,spring-h+.391,.204,pale)
  surface(f,palace([861,770,1107,801,1104,1037,856,1006]),x,h+.218,.097,3.279,spring-h-.217)
  for(const i of [-1,0,1])box(x+i*.798,h+(spring-h+.368)/2,.106,i?.021:.042,spring-h+.301,.04,0x1d2924)
  box(x,h+.038,.099,3.38,.367,.248,'dark')
  box(x,h+.239,.118,3.381,.046,.257,pale)
  box(27.171,h+2.998,.091,.662,.798,.193,0x282623)
  grid(f,27.171,h+2.58,.204,.693,.816,3,3)
  vents(f,27.209,h+1.692,.402,.238,.094,0x465451)
  // The wire sags in the long gap between the two projecting bays.
  curve(f,15.82,deck+.327,.046,[[-5.614,0,0],[-1.9,-.124,.023],[3.91,-.073,.043],[5.481,.02,.02]],.018,0x5c564d)
  curve(f,26.9,deck+.221,.256,[[-.579,.01,.545],[-.213,-.07,.162],[1.168,-.169,-.086]],.027)
  cucina(w,f,y)
  for(const a of [.655,2.899,5.144,7.392,9.641,11.887,14.135,16.383,18.628,20.879,23.124,25.371,27.617]){
    const d=1.349,Y=w.ground(...f.at(a,d))
    const p=[[.106,-.022],[.109,.067],[.081,.103],[.073,.159],[.098,.19],[.046,.31],[.031,.886],
      [.054,.913],[.077,.952],[.079,.997],[.052,1.041],[.017,1.057],[0,1.061]]
    f.solid(a,Y,d,new T.LatheGeometry(p.map(l=>new T.Vector2(...l)),10),0x28282a)
    w.block(...f.at(a,d),.163,.163,f.yaw)
  }
}

function cucina(w,f,base){
  const {box}=f
  // Numbers 75 and 76 in the former kitchens. The later red canopy and
  // checked tables belong to Locanda Toscana. The ceramic jar remains.
  gallery(w,f,2.607,base+2.078,3.374,2.173,4,{small:true,reach:.924,count:2})
  for(const [a,b] of [[2.639,1.728],[7.851,2.002]]){
    const y=f.grade(a),v=y+2.622
    box(a,y+1.261,.082,b,2.729,.187,0x271b16)
    head(f,a,v,.134,b/2,.346,0x271b16)
    arch(f,a,v,.083,b/2,.357,.137,.161,pale)
    for(const s of sides){
      box(a+s*(b/2+.079),y+1.267,.16,.152,2.836,.209,pale)
      box(a+s*b*.469,y+1.405,.168,.09,2.551,.218,green)
      for(let j=0;j<5;j++)
        f.ball(a+s*(.296+.041*(j%2)),y+1.16+j*.152,.195,.044,.053,.021,j%2?0xcd8852:0xe9b767)
    }
    box(a,y+.048,.202,b+.048,.263,.43,pale)
    box(a,y+.667,.189,b-.183,.76,.116,0x49342b)
    for(let row=0;row<2;row++){
      const H=y+1.269+row*.496
      box(a,H,.211,b-.293,.049,.076,0x80503b)
      for(let j=0;j<6;j++){
        const x=a+(j-2.5)*.153,m=[0x41392a,0x693829,0x373b2c][(row+j)%3]
        f.column(x,H+.147,.22,.046,.051,.241,m,7)
        f.column(x,H+.318,.22,.018,.032,.106,m,7)
        f.column(x,H+.153,.22,.048,.052,.113,0xd5b384,7)
      }
    }
    glass(w,f,a,y+1.021,.28,b-.216,1.397)
    if(a<4)continue
    box(a,y+2.925,.514,2.384,.056,1.072,0x8d2b24,0,.367)
    for(let j=-6;j<=6;j++){
      box(a+j*.18,y+2.661,.997,.181,.145,.041,0x953229)
      f.ball(a+.18*j,y+2.594,.997,.09,.066,.021,0x953229,7)
    }
    for(const s of sides)wire(f,[a+s*1.086,y+2.054,.149],[a+s*1.086,y+2.732,.984],.031)
  }
  const u=5.132,y=f.grade(u)
  for(const a of [1.164,9.778])lantern(f,a,f.grade(a)+2.316)
  f.solid(u,y+2.029,.128,new T.LatheGeometry([[.088,0],[.119,.061],[.158,.12],[.209,.313],
    [.189,.417],[.099,.498],[.136,.552],[.088,.569]].map(a=>new T.Vector2(...a)),15),0x29394f)
  for(const s of sides)f.solid(u+s*.157,y+2.402,.174,new T.TorusGeometry(.076,.018,5,12),0x8f7450)
  notice(f,u,y+1.546,.134,1.71,1.434,(ctx,text)=>{
    text('Ristorante',256,65,'italic bold 76px Georgia, serif','#713621')
    text('Locanda Toscana',256,349,'italic bold 64px Georgia, serif','#713621')
  },512,416)
  for(const a of [1.035,3.984,6.147,9.272])bistro(w,f,a,.522,true)
  box(1.102,f.grade(1.102)+1.452,.149,.628,.743,.123,iron)
  notice(f,1.102,f.grade(1.102)+1.143,.219,.531,.617,(ctx,text)=>{
    ctx.fillStyle='#eddabb';ctx.fillRect(0,0,512,512)
    text('Locanda Toscana',256,56,'italic 54px Georgia, serif','#6f301f')
    for(let i=0;i<12;i++){
      ctx.fillStyle=i%4?'#aa916e':'#714432'
      ctx.fillRect(44,110+29*i,i%4?414:184,i%4?5:11)
    }
  },512,512)
}

function sideDoor(w,f,top){
  const {L,box}=f
  for(const v of [-.189,-.071,.043])box(L-4.624,top+v,.087,9.259,.093,.354,pale)
  for(const a of [L-2.228,L-6.826]){
    sash(f,a,top-6.273,1.309,2.851)
    for(const s of sides)vents(f,a+s*1.061,top-6.268,.631,2.851)
  }
  const a=L-2.312,b=L-6.581,y=f.grade(a)
  box(a,y+2.786,.074,1.225,1.831,.142,0x302b21)
  grid(f,a,y+1.886,.157,1.177,1.78,8,6)
  frame(f,a,y+1.847,.123,1.27,1.90,.107,.228,pale)
  // Side-street entrance. The museum identifies the accessible entrance
  // on this street but its exact distance from the corner is unverified.
  box(b,y+1.659,.1,1.871,3.47,.179,green)
  frame(f,b,y+.076,.102,1.933,3.355,.185,.296,pale)
  for(const s of sides){
    for(const p of [.379,1.721])frame(f,b+s*.448,y+p,.226,.677,1.149,.07,.049,trim)
    f.ball(b+s*.116,y+1.512,.291,.051,.064,.083,gold)
  }
  lantern(f,b+1.214,y+2.485)
  for(const a of [L-.218,L-8.977])box(a,y+5.022,.058,.37,10.733,.153,stone)
}

// Bowed rejas on the ochre wall of Messina Palace. The central ribs curl
// forward, with a separate iron scroll plate at each open side.
function grille(f,u,y,b,h){
  const {box}=f
  box(u,y+h/2,.081,b,h,.176,0x393328)
  frame(f,u,y,.161,b+.061,h+.073,.087,.134,pale)
  const knots=[[0,.182],[.078,.471],[.215,.721],[.364,.689],[.651,.278],[.805,.201],[1,.19]]
  const at=t=>{
    let j=1
    while(j<knots.length-1&&knots[j][0]<t)j++
    const [t0,d]=knots[j-1],[t1,e]=knots[j]
    return d+(e-d)*(t-t0)/(t1-t0)
  }
  for(let i=0;i<9;i++)curve(f,u-b/2+b*i/8,y,0,knots.map(([p,z])=>[0,p*h,z]),.016,iron,17)
  for(let j=0;j<13;j++)box(u,y+h*j/12,at(j/12)+.006,b,.02,.025,iron)
  for(const s of sides){
    const x=u+s*b*.5
    for(const t of sides){
      const pts=[]
      for(let k=0;k<=14;k++){
        const a=k*.314,r=.182*(1-k/18)
        pts.push([0,h*.249+t*(.162+r*cos(a)),.392+.83*r*sin(a)])
      }
      curve(f,x,y,0,pts,.015,iron,15)
    }
    wire(f,[x,y+.121,.179],[x,y+h*.268,.675],.016,iron)
    wire(f,[x,y+h*.268,.683],[x,y+h*.647,.211],.016,iron)
  }
}

function atilem(w,f){
  const {box}=f,u=44.67,y=f.grade(u)
  const darkGreen=0x234326
  // Atilem Coffee & Wine, 68C. The white sign, hand-painted leaf, narrow
  // entrance, ladder and folding chairs are visible in both January posts.
  box(u,y+.038,-.659,1.12,.151,1.686,'dark')
  box(u,y+1.128,-1.541,1.124,2.239,.051,0x3b291e)
  box(u,y+2.222,-.757,1.102,.065,1.561,cream)
  for(const s of sides){
    box(u+s*.543,y+1.151,-.763,.031,2.155,1.538,0xc6b49b)
    box(u+s*.562,y+1.118,.06,.039,2.31,.139,darkGreen)
  }
  box(u+.213,y+.563,-1.173,.658,.931,.596,0x372a25)
  box(u+.229,y+1.052,-1.167,.733,.089,.665,0x69442d)
  box(u-.417,y+1.441,-.571,.214,.618,.792,0xe1d6bd)
  for(const a of [-.511,-1.242]){
    f.column(u+.051,y+2.131,a,.024,.024,.175,iron)
    f.ball(u+.051,y+2.014,a,.041,.073,.041,0xfad698)
  }
  for(const h of [1.441,1.724]){
    box(u+.048,y+h,-1.454,.899,.021,.111,0xa98752)
    for(let j=-3;j<=3;j++)f.column(u+j*.116,y+h+.124,-1.449,.023,.041,.219,j%2?0x4b4426:0x75332d,7)
  }
  box(u,y+2.665,.085,1.198,.655,.166,cream)
  surface(f,cafeFront([232,165,318,168,318,214,231,212]),u,y+2.344,.178,1.18,.65)
  // Select the painted leaves separately, stopping above the café chair
  // and the bollard in the source. Keep the projecting frame in relief.
  const x=u-1.164
  box(x,y+1.182,.139,1.074,2.27,.152,0x72604b)
  for(const [j,top] of [321,271,225].entries()){
    const h=y+.089+j*.725
    frame(f,x,h,.213,.983,.697,.051,.068,0xa48962)
    const panel=j?[163,top,225,top+1,224,top+39,163,top+39]:[181,320,225,321,224,353,181,352]
    surface(f,cafeFront(panel),x,h+.028,.244,.918,.643)
  }
  surface(f,cafeFront([252,42,312,43,309,143,251,141]),u,y+3.174,.156,.83,1.309)
  for(const [a,s] of [[u-2.031,-1],[u+1.105,1],[u+3.675,1]]){
    box(a,y+2.793,.149,.138,.119,.184,0x352f24)
    f.ball(a+s*.008,y+2.747,.239,.057,.044,.025,0xedd49f)
  }
  const a=u+2.425,Y=f.grade(a)
  box(a,Y+1.46,.071,.696,.848,.134,0x362f24)
  grid(f,a,Y+1.044,.142,.728,.828,6,7)
  for(const [i,b] of [-3.146,-1.678,1.095,3.465].entries())bistro(w,f,u+b,.552,false,i%2===0)
  // Ladder rested on the paving between the two right-hand tables.
  const p=u+1.838,base=f.grade(p)
  for(const s of sides)box(p+s*.201,base+.886,.287,.026,1.791,.036,0xb58f55,0,-.145)
  for(let i=0;i<6;i++)box(p,base+.161+i*.281,.39-.041*i,.426,.024,.034,0xb58f55)
  for(const s of sides){
    const root=p+s*.214,v=base+.9+s*.207
    for(let j=0;j<12;j++){
      const k=2.4*j,l=.05+j*.0074
      f.ball(root+l*sin(k),v+l*cos(k),.364+.047*sin(k*3),.049,.043,.042,
        [0x813d2c,0xb05538,0x3a5a2a,0xc79c3b,0x84914c][j%5],6)
    }
  }
  w.block(...f.at(p,.25),.657,.441,f.yaw)
  // Two distinct windows flank the sign. The grated one is immediately
  // below a three-pane timber box decorated with raised flowers.
  const level=y+3.141
  sash(f,u,level,.818,1.344,0x415839,.092,0xb4ab83,.164)
  sash(f,a,level,1.053,1.732,green,.103,0x69655a)
  const bottom=level+1.811,soffit=f.grade(44)+16-9.047-.21
  gallery(w,f,a,bottom,2.132,soffit-bottom-.147,3,{small:true,nobase:true,flower:true,reach:.651,roof:0x283a28})
  for(const s of sides)
    curve(f,a+s*.78,bottom-.029,.116,[[0,-.395,0],[0,-.162,.069],[0,-.07,.399],[0,0,.511]],.021)
  curve(f,u,y+3.033,.104,[[-3.983,.032,0],[-2.767,-.031,0],[-.491,.016,0],[2.726,.048,0],[4.209,.117,0]],.011,0x7e542e)
  for(const s of sides)f.ball(u-1.014,y+3.044+s*.057,.174,.105,.061,.052,s>0?cream:0x9f402c)
  // The exposed run bends down beside the two sconces and meets the
  // conduit in front of the green service door.
  curve(f,u,y,.102,[[2.905,5.054,0],[2.919,4.102,0],[2.956,3.415,0],[3.047,3.35,0],[4.439,3.112,0],[4.505,3.004,0],[4.553,1.524,0],[4.581,.677,0]],.015,0xb08138,32)
  for(const [a,h] of [[2.923,4.402],[2.946,3.683],[4.526,2.489],[4.55,1.613]])
    box(u+a,y+h,.101,.069,.029,.068,0x916532)
}

// Palazzo Messina's timber gallery bends around the corner. Construct
// the four curving lights between the two tangent runs of straight glass.
function turn(w,f,y,h){
  const seg=4,r=.984,c=f.L
  const soffit=new T.CylinderGeometry(r+.113,r+.113,.196,12,1,false,0,PI/2)
  f.solid(c,y-.101,0,soffit,sienna)
  for(const a of [PI/8,3*PI/8]){
    const [x,z]=f.at(c+.493*sin(a),.493*cos(a))
    w.box(x,y-.294,z,.211,.176,.899,pale,f.yaw+a)
    w.box(x,y-.466,z,.174,.152,.476,pale,f.yaw+a)
  }
  for(let i=0;i<seg;i++){
    const a=(i+.5)*PI/(2*seg),b=2*r*Math.tan(PI/(4*seg))
    const block=(d,v,z,ht,depth,m)=>{
      const [x,s]=f.at(c+d*sin(a),d*cos(a))
      w.box(x,y+v,s,z,ht,depth,m,f.yaw+a)
    }
    block(r/2,h/2,b+.006,h,r,green)
    block(r+.021,.435,b-.061,.593,.028,trim)
    block(r+.025,1.454,b-.06,.984,.036,0x777e72)
    block(r+.023,2.304,b-.06,.431,.035,0x787566)
    for(const [v,t,d,m] of [[-.136,.218,.149,honey],[0,.087,.092,trim],[.873,.096,.063,trim],[1.986,.071,.021,trim],[h-.045,.116,.091,trim],[h+.081,.102,.154,0x302f25]]){
      block(r+d/2,v,b*(1+d/r)+.014,t,d+.023,m)
    }
  }
}
// The blank strips of render on either side of the sign preserve the
// uneven yellow wash. Mirror their edges at different scales so there
// are no seams across separate wall sections or baked-in shop fittings.
function paintedPlaster(w){
  const m=new T.MeshStandardMaterial({
    map:w.mats['at-door'].map,normalMap:w.mats.light.normalMap,
    roughness:.97,normalScale:new T.Vector2(.19,.19),side:T.DoubleSide
  })
  m.name='Messina Palace · ochre plaster'
  m.customProgramCacheKey=()=>'messina-plaster'
  m.onBeforeCompile=shader=>{
    // Keep the box UVs normalised. Orient both samples by the wall normal
    // in the batched city geometry, including the St Christopher return.
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      vec2 plasterUV=abs(normal.y)>.68?position.xz:vec2(abs(normal.x)>.72?position.z:position.x,position.y);
      vMapUv=plasterUV/1.83;
      #ifdef USE_NORMALMAP
        vNormalMapUv=vMapUv;
      #endif
    `)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 ochreUV=abs(fract(vMapUv*.5)*2.0-1.0);
      vec2 washUV=abs(fract(mat2(.174,.088,-.088,.174)*vMapUv)*2.0-1.0);
      vec3 pigment=texture2D(map,(vec2(138.,425.)+vec2(84.,68.)*ochreUV)/vec2(825.,550.)).rgb;
      vec3 wash=texture2D(map,(vec2(570.,417.)+vec2(104.,88.)*washUV)/vec2(825.,550.)).rgb;
      diffuseColor.rgb*=mix(pigment,wash,.32)*vec3(1.03,1.09,1.20)+vec3(.018,.014,.012);
    `)
  }
  return m
}
function ochre(f,a,b,top,opening){
  // Render the painted lower storeys in strips so that the small café
  // can be recessed without a coloured wall across its threshold.
  const slabs=opening?[[a,44.104],[44.104,45.236],[45.236,b]]:[[a,b]]
  for(const [l,r] of slabs){
    const base=l===44.104?f.grade(44.67)+2.27:Math.min(f.grade(l),f.grade(r))-.317
    f.box((l+r)/2,(base+top)/2,.021,r-l,top-base,.074,'messinaPlaster')
  }
}
function upperWindows(f,a,b,top,deck,points){
  const {box}=f,c=(a+b)/2
  for(const [v,h,d,m] of [[-.48,.074,.15,'dark'],[-.392,.112,.223,stone],
    [-.295,.109,.308,'dark'],[-.122,.188,.344,pale],[.081,.187,.211,stone]])
    box(c,top+v,.033,b-a+.072,h,d*2,m)
  for(const u of points){
    sash(f,u,top-4.207,1.124,2.168,green,.091,0x80837d)
    box(u,top-4.359,.103,1.556,.101,.276,'dark')
    sash(f,u,deck+.204,1.226,2.419,green,.097,0x9da497)
    box(u,deck+2.814,.15,1.697,.138,.39,'dark')
    box(u,deck+2.942,.162,1.794,.113,.456,pale)
  }
}
function stChristopher(w,f,top,deck){
  const {box}=f
  ochre(f,0,10.5,deck,false)
  upperWindows(f,0,10.49,top,deck,[2.423,5.407,8.747])
  box(5.258,deck-.116,.483,10.526,.211,1.067,sienna)
  for(let i=0;i<11;i++)bracket(f,.344+i*.969,deck-.211,.989)
  gallery(w,f,1.956,deck,3.927,2.691,6,{corner:true,nobase:true,reach:.984,roof:0x312d26})
  ironwork(f,7.166,deck,.982,6.544,32)
  box(10.425,deck+.481,.503,.055,.957,.983,iron)
  // The portal at number 141 has carved scrolls beside the flat lintel
  // and a black diamond-patterned fanlight.
  const u=8.277,y=f.grade(u),h=y+3.802
  box(u,y+1.847,.094,1.816,3.891,.143,0x192521)
  head(f,u,h,.187,.901,.761,0xb6a279)
  for(let j=-5;j<=5;j++){
    const a=j*.149,k=.716*Math.sqrt(1-(a/.901)**2)
    for(const s of sides)box(u+a,h+k*.489,.226,.024,k+.027,.021,iron,.299*s)
  }
  arch(f,u,h,.069,.901,.758,.245,.266,pale)
  arch(f,u,h,.196,1.083,.976,.081,.203,stone)
  box(u,h-.078,.187,1.931,.13,.183,green)
  box(u,h+1.117,.157,3.151,.11,.426,pale)
  for(const s of sides){
    box(u+s*1.027,y+1.861,.164,.26,3.962,.311,pale)
    box(u+s*1.124,y+2.031,.306,.053,3.613,.066,stone)
    box(u+s*1.011,y+.286,.195,.336,.769,.413,stone)
    f.solid(u+s*1.338,h+.846,.217,new T.TorusGeometry(.137,.052,6,15),pale)
    curve(f,u+s*1.335,h+.827,.173,[[s*.127,.071,0],[s*.162,-.164,0],[0,-.348,0],[s*.061,-.531,0]],.06,pale,8)
    lantern(f,u+s*1.384,y+2.439,.418)
    for(const v of [.741,2.103])frame(f,u+s*.431,y+v,.189,.647,1.21,.049,.057,0x303c32)
    f.ball(u+s*.122,y+1.63,.22,.045,.061,.046,gold)
  }
  box(u+1.972,y+1.67,.119,.447,.798,.183,green)
  plaque(f,u-1.755,y+1.762,.149,.748,.163,'141 · MESSINA')
  box(u,y+.048,.157,2.018,.181,.396,pale)
  const a=2.698,b=f.grade(a)
  box(a,b+1.392,.082,1.049,2.873,.136,0x292e26)
  frame(f,a,b+.103,.172,1.172,2.729,.173,.267,pale)
  box(a,b+.154,.201,1.197,.263,.402,pale)
  for(const a of [2.698,5.275]){
    sash(f,a,deck-2.353,.946,1.889,green,.142,0x48493e)
    grid(f,a,deck-2.176,.279,.978,.879,8,3)
  }
  grille(f,5.275,deck-4.445,1.027,1.783)
  w.block(...f.at(5.275,.258),1.089,.554,f.yaw)
  box(.923,b+2.966,.087,.863,.391,.108,pale)
  surface(f,messina([568,1091,624,1091,624,1108,568,1106]),.923,b+2.968,.145,.839,.371)
}
function cornerPalace(w,f,chris){
  const {box,L}=f,top=f.grade(44)+16,deck=top-9.047,a=38.27
  w.mats.messinaPlaster??=paintedPlaster(w)
  ochre(f,a,L,deck,true)
  upperWindows(f,a,L,top,deck,[40.853,44.721,48.988,52.782])
  // A continuous line of pale consoles crosses the iron balcony and
  // continues around the corner along Triq San Kristofru.
  box((a+L)/2,deck-.107,.491,L-a,.21,1.139,sienna)
  box((a+L)/2,deck-.169,1.034,L-a,.043,.117,0xd8a163)
  for(let i=0;i<17;i++){
    const x=a+.406+i*1.012
    if(abs(x-47.095)>1.186)bracket(f,x,deck-.195,1.042)
  }
  const end=L-6.126
  gallery(w,f,(end+L)/2,deck,L-end+.023,2.691,9,{nobase:true,corner:true,reach:.984,roof:0x312d26})
  gallery(w,f,40.142,deck,3.481,2.698,5,{nobase:true,corner:true,reach:.984,roof:0x312d26})
  ironwork(f,(41.901+end)*.5,deck,.989,end-41.878,34)
  turn(w,f,deck,2.691)
  // Weathered stone at the corner above the projecting green timber.
  box(L-.637,top-3.201,.068,1.266,5.571,.182,stone)
  surface(f,messina([542,302,607,311,613,570,551,563]),L-.671,top-4.784,.165,1.091,3.951)
  box(L-.834,(deck+f.grade(L))/2,.092,1.583,deck-f.grade(L)+.366,.193,'messinaPlaster')
  box(L-.843,f.grade(L)+.427,.126,1.721,1.088,.271,sienna)
  box(L-.843,f.grade(L)+1.015,.114,1.727,.166,.223,honey)
  const y=f.grade(41.612)
  for(const b of [y+2.012,y+4.592]){
    sash(f,41.537,b,.986,1.58,green,.096,0xaeaa8f)
    box(41.537,b-.116,.367,1.838,.136,.873,pale)
    for(const s of sides){
      bracket(f,41.537+s*.634,b-.176,.664)
      const edge=41.537+s*.863
      for(const t of [.042,.493,.953])box(edge,b+t,.431,.044,.039,.702,iron)
      for(let k=0;k<4;k++){
        const z=.081+.175*k
        box(edge,b+.494,z,.024,.912,.022,iron)
        for(const height of [.14,.839])
          f.solid(edge,b+height,z+.0875,new T.TorusGeometry(.069,.012,4,8).rotateY(PI/2),iron)
      }
    }
    ironwork(f,41.537,b+.021,.781,1.727,8)
  }
  vents(f,41.521,y+.647,.566,.767,.096,green)
  // White-framed service door and the paired projecting cages above it.
  const x=50.317,b=f.grade(x)
  box(x,b+.952,.122,1.159,2.104,.169,0x163b2c)
  frame(f,x,b+.086,.161,1.218,1.984,.064,.129,0x37492f)
  box(x,b+1.659,.218,.366,.341,.041,0x645747)
  frame(f,x,b+1.488,.232,.414,.389,.046,.074,0x2d4939)
  box(x,b+.057,.14,1.267,.179,.346,'dark')
  grille(f,51.173,deck-4.233,1.176,2.227)
  sash(f,51.173,deck-1.932,1.154,1.479,green,.107,0x4f4a3a)
  grid(f,51.173,deck-1.946,.216,1.161,.893)
  grille(f,47.095,f.grade(44.67)+3.156,1.114,1.775)
  for(const p of [49.221,52.381]){
    const b=f.grade(p)
    box(p,b+2.915,.143,.046,5.991,.059,0x965722)
    box(p,b+1.362,.176,.127,.423,.079,0xa45e23)
  }
  const side=52.823,H=f.grade(side)
  box(side,H+1.201,.077,1.051,2.605,.092,0x33342a)
  frame(f,side,H+.111,.152,1.171,2.396,.112,.227,pale)
  for(const v of [.431,1.504])frame(f,side,H+v,.137,.827,.756,.046,.044,trim)
  atilem(w,f)
  // An enamel no-entry disc with the small blue exit plate beneath it.
  const pole=53.677,Y=f.grade(pole)
  f.column(pole,Y+1.534,1.191,.032,.042,3.147,0x84817a)
  f.solid(pole,Y+2.889,1.192,new T.CylinderGeometry(.312,.312,.049,28).rotateX(PI/2),cream)
  f.solid(pole,Y+2.889,1.222,new T.CircleGeometry(.294,28),0xb32823)
  box(pole,Y+2.889,1.226,.469,.092,.022,0xfff5e8)
  box(pole,Y+2.289,1.194,.391,.452,.041,cream)
  notice(f,pole,Y+2.082,1.219,.362,.415,(ctx,text)=>{
    ctx.fillStyle='#233553';ctx.fillRect(0,0,256,256)
    for(const [i,s] of ['EXIT','FROM','VALLETTA'].entries())text(s,128,41+i*78,'bold 58px Arial','#e8e6de',229)
  },256,256)
  w.block(...f.at(pole,1.19),.113,.113,f.yaw)
  if(chris)stChristopher(w,chris,top,deck)
}
