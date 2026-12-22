import {hospitalShops,nicholasShops} from './nicholasEast.js'
import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'

// The physically cut openings run uphill between the grocery and bazaar.
// Five separate thresholds follow the pavement rather than a plinth.
export const republicDoorCuts=[
  [22.557,1.206,.519,2.92],[24.79,1.493,.843,3.107],
  [27.07,1.23,.652,2.829],[29.033,1.347,.468,2.849],[31.222,1.334,.692,2.951]
].map(([centre,width,depth,height])=>({centre,width,depth,height}))

// Lower Republic, looking down from St Nicholas Street. See
// planning/republic-101.md for the visual evidence and its limits.
// The photograph sees both faces of the projecting rooms. Sample them
// independently so the corners and the sight lines work from either end.
const shot=q=>['hr-houses',1920,1276,q]
const cream=0xd2c5aa, pearl=0xc6c8bc, smoke=0x766e63, ash=0x928977
const tan=0xb9a588, charcoal=0x554f49, metal=0x2c2b27
const pale='light', honey='stone', old='dark', sides=[-1,1]
const joinery=[
  [cream,[1467,435,1658,373,1670,737,1486,766],[1674,381,1758,390,1775,730,1681,727]],
  [tan,[1182,575,1281,542,1292,856,1189,876],[1297,544,1350,551,1358,858,1298,857]],
  [smoke,[1168,127,1260,63,1269,340,1172,386],[1271,70,1340,71,1344,330,1276,337]],
  [pearl,[1013,806,1061,788,1064,1078,1017,1086],[1073,798,1130,806,1130,1085,1070,1080]],
  [ash,[616,403,665,357,667,534,620,574],[669,350,714,353,716,533,669,531]],
  [cream,[579,724,622,709,624,897,582,908],[628,707,707,706,708,894,629,892]],
  [0xbfb59f,[678,958,724,946,726,1168,681,1165],[730,946,795,941,795,1165,732,1164]],
  [cream,[481,521,515,503,514,655,479,676],[514,499,552,498,552,649,516,648]]
].map(([c,a,b])=>[c,shot(a),shot(b)])
const louvres=shot([731,282,746,265,749,442,732,453])
const darkPane=shot([1277,66,1331,65,1333,180,1284,180])
const clearPane=shot([1019,837,1058,830,1061,951,1020,956])
const brown=shot([1632,1112,1728,1105,1731,1269,1637,1272])
const ochre=shot([1491,1093,1520,1095,1523,1269,1490,1269])
const ivory=shot([1167,1234,1219,1236,1220,1273,1170,1273])

// A curved limestone knee under the timber shell. The front corbel curves
// into a short neck, leaving an open gap between adjacent consoles.
const knees=new Map()
function consoleStone(f,x,y,d,scale,col){
  const key=[d,scale].join('/')
  if(!knees.has(key)){
    const a=new T.Shape()
    a.moveTo(0,0); a.lineTo(-d,0); a.lineTo(-d,-.115*scale)
    a.quadraticCurveTo(-.95*d,-.255*scale,-.735*d,-.258*scale)
    a.bezierCurveTo(-.49*d,-.261*scale,-.515*d,-.495*scale,-.37*d,-.574*scale)
    a.lineTo(-.19*d,-.694*scale);a.lineTo(0,-.694*scale);a.closePath()
    const g=new T.ExtrudeGeometry(a,{depth:.22*scale,curveSegments:3,bevelEnabled:false})
    g.rotateY(Math.PI/2);g.translate(-.11*scale,0,0)
    knees.set(key,g)
  }
  f.solid(x,y,.019,knees.get(key),col)
}

function tablets(){
  if(typeof document==='undefined')return
  const c=document.createElement('canvas')
  c.width=1024;c.height=128
  const p=c.getContext('2d')
  p.textAlign='center';p.textBaseline='middle'
  for(const [i,n] of [95,97,100,101].entries()){
    p.fillStyle=i===0?'#672620':'#e7e2cd';p.fillRect(i*256,0,256,128)
    p.strokeStyle=p.fillStyle=i===0?'#fffadd':'#332e26'
    p.lineWidth=3;p.strokeRect(i*256+6,6,244,116)
    p.font='600 96px Georgia,serif';p.fillText(''+n,i*256+128,68)
  }
  const map=new T.CanvasTexture(c)
  map.anisotropy=8;map.colorSpace=T.SRGBColorSpace
  const material=new T.MeshStandardMaterial({map,roughness:.54})
  material.name='Lower Republic · enamel number plates'
  return (f,n,u,y)=>{
    const g=new T.PlaneGeometry(.192,.115),uv=g.attributes.uv
    const j=[95,97,100,101].indexOf(n)
    for(let i=0;i<4;i++)uv.setX(i,(j+.017+.966*uv.getX(i))*.25)
    f.box(u,y,.154,.205,.127,.046,honey)
    f.solid(u,y,.181,g,material)
  }
}

// u=0 is the Old Hospital Street corner. The caller supplies the backing
// limestone wall and per-bay surveyed heights, as on the adjoining streets.
export function republicHundred(w,f,bays,piece){
  const {box,grade}=f,tag=tablets()
  const slat=(x,y,d,b,h,t,c,a=0)=>piece?piece(f,x,y,d,b,h,t,c,true,a):box(x,y,d,b,h,t,c,a)
  const rail=(x,y,d,b,h,t,c,a=0)=>piece?piece(f,x,y,d,b,h,t,c,false,a):box(x,y,d,b,h,t,c,a)
  function window(u,y,b,h,sample,d=.122,stone=pale){
    box(u,y+h*.5,d-.04,b+.125,h+.128,.069,0x362f26)
    surface(f,sample,u,y,d,b,h)
    for(const s of sides)box(u+s*(b+.122)*.5,y+h*.5,.092,.126,h+.104,.172,stone)
    box(u,y-.062,.138,b+.38,.114,.321,stone)
    box(u,y+h+.078,.11,b+.321,.137,.248,stone)
    box(u,y+h+.17,.124,b+.478,.069,.319,honey)
    if(sample!==louvres)slat(u,y+h*.5,d+.026,.039,h,.058,smoke)
  }
  function gallery(u,y,b,h,style,d=.849,posts=4,mode='stone'){
    const [paint,front,end]=joinery[style]
    const trim=style===2?charcoal:paint
    box(u,y+h*.5,d*.48,b-.055,h-.053,d*.938,paint)
    surface(f,front,u,y+.023,d,b-.026,h-.039)
    const apron=style===0||style===3?.405:style===1?.377:.323
    const line=style===0?.946:.84
    glass(w,f,u,y+h*apron+.04,d+.009,b-.071,(line-apron)*h-.085)
    for(const s of sides){
      const edge=u+s*b*.5
      const face={solid:(v,z,t,g,m)=>{
        const [x,q]=f.at(edge+s*t,d*.5-s*v)
        w.mesh(g,m,x,z,q,f.yaw+s*Math.PI/2)
      }}
      surface(face,end,0,y+.025,.002,d-.006,h-.041)
      for(const t of [.027,apron,line,.972]){
        slat(edge,y+t*h,d*.5,.066,.053,d+.051,trim)
      }
      rail(edge,y+h*.5,.047,.078,h,.102,trim)
      rail(edge,y+h*.5,d,.078,h,.091,trim)
    }
    for(const t of [.03,apron-.036,apron,line,.975])
      rail(u,y+t*h,d+.025,b+.089,.051,.086,trim)
    for(let i=1;i<posts;i++){
      const x=u+b*(i/posts-.5)
      slat(x,y+h*(apron+.974)*.5,d+.028,.037,h*(.974-apron),.046,trim)
      if(style!==1&&(i%2||posts===3))slat(x,y+h*apron*.5,d+.027,.046,h*apron,.044,trim)
    }
    for(const [v,ex,t,c]of [[-.21,.113,.125,mode==='iron'?charcoal:honey],[-.114,.219,.091,pale],
      [-.033,.103,.086,trim],[h,.149,.082,trim],[h+.091,.259,.096,style===0?0x94634a:trim],[h+.153,.299,.037,0x605748]])
      box(u,y+v,d*.51,b+ex,t,d+ex*.76,c)
    if(mode==='iron'){
      for(const s of sides){
        const x=u+s*b*.384
        box(x,y-.498,.426,.041,.045,1.04,metal,0,-.546)
        rail(x,y-.519,.087,.048,.594,.05,metal)
      }
    }else if(mode==='block'){
      box(u,y-.536,d*.479,b*.88,.605,.805*d,honey)
      box(u,y-.832,d*.326,b*.7,.136,.53*d,pale)
    }else{
      const xs=b>2.58?[-.392,0,.392]:[-.36,.36]
      for(const t of xs)consoleStone(f,u+b*t,y-.27,d,mode==='small'?.7:1,style===4?old:honey)
    }
  }
  function entrance(index,opening,sample,n,trim=honey,bands=false){
    const {centre:u,width:b,depth,height}=republicDoorCuts[index]
    const g=grade(u),r=b*.5,y=g+.096,t=y+opening,back=-depth+.071
    const cap=height-.096-opening,round=index!==0,paint=index===0?pearl:index===2?0x86441e:index===4?cream:0x674335
    // The rectangle in the shell is cut to the apex. Close the two
    // spandrels with a curved soffit the full depth of the doorway.
    const rise=Math.min(cap-.003,r)
    if(round){
      const shape=new T.Shape()
      shape.moveTo(-r,cap+.018);shape.lineTo(-r,0)
      shape.absellipse(0,0,r,rise,Math.PI,0,true)
      shape.lineTo(r,cap+.018);shape.closePath()
      f.solid(u,t,-depth,new T.ExtrudeGeometry(shape,{depth:depth+.024,curveSegments:13,bevelEnabled:false}),trim)
      arc(f,u,t,.073,b,rise,.126,.174,trim)
      arc(f,u,t,.159,b+.128,rise+.064,.032,.06,pale)
      if(bands)arc(f,u,t,.071,b+.25,rise+.125,.131,.131,pale)
      box(u,t+rise+.125,.159,.177,.213,.128,honey)
    }else{
      box(u,g+height+.043,.131,b+.331,.132,.276,honey)
      box(u,g+height+.128,.149,b+.425,.063,.341,pale)
    }
    const width=b-.066
    box(u,y+opening*.5,back-.036,b,opening+.072,.064,0x1f1a16)
    surface(f,sample,u,y,back,width,opening)
    box(u,t,back+.032,b,.098,.121,paint)
    box(u,t+.059,back+.04,b+.033,.044,.153,trim)
    if(round)f.solid(u,t,back,new T.CircleGeometry(r,24,0,Math.PI).scale(1,rise/r,1),0x171815)
    else box(u,t+cap/2,back-.013,b,cap,.024,0x191b19)
    if(round){
      for(let j=-3;j<=3;j++){
        const dx=j*b/8,h=rise*Math.sqrt(1-(dx/r)**2)
        slat(u+dx,t+h*.5,back+.076,.024,h,.026,metal)
      }
      slat(u,t+rise*.404,back+.081,b*.919,.026,.032,metal)
    }else{
      for(let j=-2;j<=2;j++)for(const k of sides){
        const edge=Math.min(b/2-.02,(j+1)*.275),start=Math.max(.02-b/2,j*.275)
        if(edge<=start)continue
        for(const a of [1,3])slat(u+(edge+start)/2,t+a*cap/4,back+.069,.019,Math.hypot(edge-start,cap/2),.024,metal,k*Math.atan2(edge-start,cap/2))
      }
    }
    for(const k of sides){
      const x=u+k*(r+.071),leaf=u+k*width*.247
      box(x,t-opening*.5,.075,.147,opening+.13,.176,trim)
      box(x,t-opening*.5,.156,.044,opening+.053,.057,pale)
      box(x,t,.126,.219,.129,.245,pale)
      box(x,g+.121,.091,.186,.416,.218,trim)
      box(u+k*(r-.026),y+opening/2,back+.021,.061,opening,.074,paint)
      if(index===0||index===4||index===2){
        const panel=index===2?0x925027:index===4?cream:0xd4cfbe
        for(const [cy,ph] of [[.178,.242],[.642,.537]]){
          box(leaf,y+opening*cy,back+.033,width*.406,opening*ph,.042,index===2?0x693c23:0x918978)
          box(leaf,y+opening*cy,back+.055,width*.361,opening*ph-.059,.044,panel)
        }
      }else for(let i=1;i<=3;i++)slat(u+k*width*i*.124,y+opening/2,back+.012,.009,opening,.013,0x533923)
      for(const v of [.22,.79])box(u+k*(r-.093),y+opening*v,back+.081,.127,.029,.019,metal)
    }
    rail(u,y+opening*.5,back+.046,.035,opening,.059,paint)
    box(u,g-.008,.118-depth*.5,b+.063,.207,depth+.277,pale)
    box(u,g+.043,.222,b+.124,.091,.125,honey)
    const handle=u+(index===2?-.003:.112)
    box(handle,y+1.082,back+.091,.079,.134,.027,metal)
    f.ball(handle,y+1.072,back+.149,.048,.048,.064,0x302821,8)
    if(index===2){
      box(u,y+1.276,back+.108,.159,.093,.034,0xafa399)
      box(u,y+1.276,back+.131,.119,.056,.017,0x2b261e)
    }
    if(n)tag?.(f,n,u-r-.247,y+1.743)
  }
  function carvedApron(u,y,d){
    // The pierced medallion on the wood sits above the older projecting
    // stone mask. Keep the latter in the shadow of the gallery's front rail.
    const brim=0xc4ac88
    for(const s of sides){
      box(u+s*.427,y+.549,d+.05,.061,1.018,.075,brim,-s*.217)
      box(u+s*.781,y+.836,d+.059,.149,.14,.082,brim,Math.PI/4)
      box(u+s*.781,y+.864,d+.102,.092,.073,.023,0x73573c,Math.PI/4)
      box(u+s*.204,y+.401,d+.089,.034,.577,.067,brim,-s*.066)
    }
    arc(f,u,y+.683,d+.064,.426,.24,.056,.106,brim,11)
    for(const [b,h] of [[.123,.458],[.333,.123]]){
      box(u,y+.486,d+.088,b,h,.051,0x876944)
      box(u,y+.486,d+.119,b-.039,h-.041,.028,0xd5bf98)
    }
    for(const s of sides)for(const t of sides)f.ball(u+s*.126,y+.489+t*.13,d+.098,.026,.031,.019,brim,6)
    // Deep drooping volutes, raised brows and folded acanthus flanking
    // the pendant. The central relief is projected from the original plate.
    const cy=y-.729
    f.ball(u,cy,.407,.423,.474,.32,old,8)
    for(const s of sides){
      f.ball(u+s*.475,cy+.164,.536,.305,.214,.18,honey,8)
      f.solid(u+s*.551,cy+.107,.683,new T.TorusGeometry(.106,.04,5,12),honey)
      for(let j=0;j<3;j++)f.ball(u+s*(.279+.131*j),cy+.221+j*.055,.704,.142,.061,.059,pale,6)
    }
    // The relief sits in the gallery shadow in both the photograph and
    // the scene. Recover the original stone tones before shading it again.
    const relief=w.mats['hr-houses'].clone()
    relief.name='98 Republic · carved support'
    relief.customProgramCacheKey=()=>'street-negative-0.49'
    relief.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
        '#include <map_fragment>\n diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.49));')
    }
    const shell={solid:(x,h,z,g)=>{
      const pos=g.attributes.position
      for(let j=0;j<pos.count;j++){
        const t=pos.getY(j)/.752+.5,dx=pos.getX(j)
        const half=.47+.504*Math.sin(t*Math.PI*.73)
        pos.setX(j,dx*half)
        pos.setZ(j,pos.getZ(j)-.214*Math.pow(Math.abs(dx)/.598,3)-.179*(1-t)**4)
      }
      g.computeVertexNormals()
      f.solid(x,h,z,g,relief)
    }}
    surface(shell,shot([1248,916,1358,920,1344,1007,1261,1004]),u,cy-.368,.606,1.196,.752,
      (s,t)=>.216*Math.sin(Math.PI*s)*Math.sin(Math.PI*t)+.042*Math.cos(8*s)*Math.sin(Math.PI*t))
  }
  function wire(u,y,length){
    rail(u,y+length/2,.077,.035,length,.037,0x524a3d)
    for(let j=1;j<length;j+=2.4)slat(u,y+j,.082,.095,.038,.079,metal)
  }
  // Roof steps reflect the data rather than the receding skyline in the photo.
  for(const {centre:u,width:b,ground:g,roof:y} of bays){
    const aged=u>8.22&&u<16.6||u>23&&u<27
    for(const [v,h,d,m] of [[-.535,.119,.26,aged?old:honey],[-.354,.24,.351,honey],
      [-.193,.094,.515,pale],[.111,.489,.24,aged?honey:pale],[.414,.126,.328,honey]])
      box(u,y+v,.047,b+.006,h,d,m)
    if(aged&&u<18)box(u,g+1.093,.035,b-.014,2.577,.051,old)
    for(let k=-4;k<=4;k++)rail(u+b*k/9,y-.506,.208,.112,.192,.197,0xb9a487)
  }
  hospitalShops(w,f,bays)
  // Two different bracket systems on the stone mask and the worn grey
  // balcony above it, then the pair of round-headed doors at 96 and 97.
  entrance(0,2.184,ivory,null,pale)
  entrance(1,2.256,brown,null,old,true)
  const c=grade(24.79)
  gallery(24.79,c+4.305,2.489,2.816,1,.896,3)
  gallery(24.79,c+8.525,2.503,2.883,2,.924,3,'iron')
  carvedApron(24.79,c+4.305,.896)
  box(23.538,c+3.732,.169,.31,.458,.322,0xaeab99)
  box(23.538,c+3.734,.337,.276,.399,.051,0xcac2ab)
  wire(23.538,c+3.943,5.008)
  const p=grade(28.819)
  entrance(2,2.093,ochre,97,honey)
  entrance(3,2.048,brown,null,old)
  entrance(4,2.158,ivory,95,pale,true)
  wire(26.061,p+.014,11.967)
  gallery(29.02,p+4.175,2.716,2.814,0,.874,3,'block')
  gallery(29.02,p+8.231,3.267,2.875,0,.938,4)
  // A top-hinged white sash pushed into the light, with a terracotta pot
  // in the adjacent reveal. The leaf and the frame share a physical hinge.
  const dx=28.353,hinge=p+6.737,angle=-.457
  const sideFrame={solid:(v,y,d,geo,m)=>{
    const [X,Z]=f.at(v,.972+d)
    w.mesh(geo,m,X,y,Z,f.yaw,0,angle)
  }}
  const drop=1.14
  surface(sideFrame,clearPane,dx,hinge-drop*(1+Math.cos(angle))*.5,-Math.sin(angle)*drop*.5,.676,drop)
  for(const s of sides)box(dx+s*.336,hinge-drop*Math.cos(angle)*.5,.981-drop*Math.sin(angle)*.5,.039,drop,.053,cream,0,angle)
  for(const t of [0,.65,1])box(dx,hinge-drop*t*Math.cos(angle),.98-drop*t*Math.sin(angle),.698,.041,.048,cream,0,angle)
  window(27.041,p+4.723,.821,1.534,darkPane,.105,honey)
  f.column(27.165,p+4.806,.307,.155,.111,.22,0x974b31,9)
  for(let j=0;j<7;j++)f.ball(27.165+.116*Math.sin(j*2.4),p+4.969+.034*(j%3),.301+.104*Math.cos(j*2.4),.094,.097,.109,j%2?0x474f23:0x727935,5)
  nicholasShops(w,f,bays)
  window(31.869,p+5.855,1.045,1.948,louvres)
  window(31.869,p+9.145,1.091,2.151,darkPane)
  wire(32.804,p+.15,12.065)
}
