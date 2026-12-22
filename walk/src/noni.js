import {archedNeighbour,squareNeighbour} from './noniNeighbours.js'
import * as T from 'three'
import {surface,glass} from './storefront.js'

// Doorways of Malta, fig. 175. The folded outer doors are almost half
// the width of the opening. A second, glazed pair sits inside the reveal.
export const noniEntrance={width:1.715,height:2.773,depth:2.643}
const green=0x173a32,edge=0x294d40,recess=0x112b26,oak=0x523a2b
const metal=0x31302c,pale='light',stone='stone',gold=0xb19665
const sides=[-1,1]
const upstairs=q=>['rp-doors',960,540,q]
function frame(f,x,y,d,w,h,t,z,m){
  for(const s of sides){
    f.box(x+s*w*.5,y+h*.5,d,t,h+t,z,m)
    f.box(x,y+(1+s)*h/2,d,w,t,z,m)
  }
}

// Original lettering for this reconstruction. The architect preserved
// the foil bakery sign and fixed the new name over it on a glass sheet.
function lettering(w,f,x,b){
  if(typeof document==='undefined')return
  const make=(name,clear,paint)=>{
    const canvas=document.createElement('canvas')
    canvas.width=1536;canvas.height=480
    const ctx=canvas.getContext('2d')
    ctx.textAlign='center';ctx.textBaseline='middle'
    paint(ctx)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    return new T.MeshStandardMaterial({name,map,alphaTest:clear?.28:0,
      emissive:0xffffff,emissiveMap:map,emissiveIntensity:clear?.22:.115,roughness:clear?.22:.6})
  }
  const bakery=make('Xmun Borg & Sons',false,c=>{
    const band=c.createLinearGradient(0,0,0,480)
    for(const [at,col] of [[0,'#101710'],[.24,'#222620'],[.59,'#161916'],[1,'#161f1d']]){
      band.addColorStop(at,col)
    }
    c.fillStyle=band;c.fillRect(0,0,1536,480)
    const foil=c.createLinearGradient(0,0,1496,250)
    for(const [k,col] of [[0,'#988973'],[.174,'#ddd1bc'],[.404,'#979687'],[.527,'#555957'],[.82,'#c8b99d'],[1,'#a39272']])
      foil.addColorStop(k,col)
    const words=(s,x,y,font,width)=>{
      c.font=font+' Arial, sans-serif'
      c.fillStyle='#18170f';c.fillText(s,x+3,y+5,width)
      c.fillStyle=foil;c.fillText(s,x,y,width)
    }
    words('XMUNBORG',472,125,'600 198px',882)
    words('&',943,146,'600 110px',68)
    words('SONS',1241,125,'600 194px',499)
    words('B A K E R Y',768,272,'700 108px',772)
    words('C O N F E C T I O N E R Y',768,390,'700 98px',1150)
    for(const p of [102,1434])words('211',p,389,'500 97px',110)
    let seed=132073
    const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
    for(let j=0;j<12500;j++){
      c.fillStyle=j%7?'rgba(24,29,17,.27)':'rgba(239,221,183,.21)'
      c.fillRect(1536*r(),480*r(),1+4*r(),1+2*r())
    }
    // The pale, eroded letters show through the fine perforated sheet.
    c.fillStyle='rgba(20,20,17,.32)'
    for(let i=0;i<1536;i+=6)c.fillRect(i,0,1.6,480)
    for(let i=0;i<480;i+=6)c.fillRect(0,i,1536,1.6)
  })
  f.solid(x,b+.465,.321,new T.PlaneGeometry(2.904,.93),bakery)
  const plate=make('Noni · lettering on glass',true,c=>{
    // Outline the squared strokes on the right of the glazing. No opaque
    // backing covers the sign underneath. Keep the cut corners of the O.
    const poly=pts=>{
      c.beginPath()
      for(const [a,v] of pts)c.lineTo(a,v)
      c.closePath()
      c.lineWidth=9;c.strokeStyle='#191d19';c.stroke()
      c.lineWidth=4;c.strokeStyle='#fffbea';c.stroke()
    }
    const N=a=>poly([[a,275],[a,118],[a+32,118],[a+77,195],[a+77,118],[a+112,118],[a+112,275],
      [a+79,275],[a+35,195],[a+35,275]])
    N(1042);N(1291)
    poly([[1167,143],[1192,118],[1255,118],[1279,143],[1279,250],[1255,275],[1192,275],[1167,250]])
    poly([[1202,162],[1211,153],[1236,153],[1244,162],[1244,230],[1236,240],[1211,240],[1202,230]])
    poly([[1417,118],[1459,118],[1459,275],[1417,275]])
    c.font='600 28px Arial,sans-serif';c.fillStyle='#f5efdb'
    c.fillText('R E P U B L I C   S T R .    ◇    V L T',1251,320,424)
  })
  f.solid(x,b+.466,.394,new T.PlaneGeometry(2.889,.918),plate)
  glass(w,f,x,b+.017,.386,2.867,.886)
}

function shutterCases(f,x,y){
  const paper=document.createElement('canvas')
  paper.width=1024;paper.height=768
  const c=paper.getContext('2d')
  c.textAlign='center';c.textBaseline='middle'
  const ink=(s,a,b,h,m,w)=>{
    c.font='600 '+h+'px Georgia, serif';c.fillStyle=m;c.fillText(s,a,b,w)
  }
  c.fillStyle='#b72d24';c.fillRect(0,0,394,395)
  c.strokeStyle='#dfaaa0';c.lineWidth=3;c.strokeRect(16,16,362,362)
  for(const [s,j,h] of [['✧',70,59],['MICHELIN',160,58],['2023',230,53],['✶',314,47]])
    ink(s,196,j,h,'#fdf3de',324)
  c.fillStyle='#e2cfad';c.fillRect(416,0,397,396)
  ink('NONI',615,62,46,'#4e3d28',228)
  c.fillStyle='#6c5735';c.fillRect(485,110,259,4)
  ink('Forbes',614,171,77,'#2f281e',253)
  for(let i=0;i<3;i++){
    c.fillStyle='#786139';c.fillRect(583+31*i,238,7,71)
    for(let j=0;j<3;j++)c.fillRect(577+31*i+6*j,221,3,23)
  }
  ink('TRAVEL GUIDE',614,352,19,'#483c34',273)
  for(let i=0;i<4;i++){
    const u=i*253
    c.fillStyle=i%2?'#f3eee4':'#fcf9ef';c.fillRect(u,411,250,353)
    ink('N O N I',u+125,439,17,'#403b35',76)
    for(let k=0;k<6;k++){
      const width=65+Math.cos(k*17+i)*27
      for(const [row,b] of [[0,width],[1,width+71],[2,width+35]]){
        c.fillStyle=row?'#a9a599':'#665845'
        c.fillRect(u+125-b/2,470+k*44+row*8,b,row?2:3)
      }
    }
  }
  const map=new T.CanvasTexture(paper)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const m=new T.MeshStandardMaterial({map,roughness:.42,emissive:0xfff9ea,emissiveIntensity:.15,
    emissiveMap:map,name:'Noni · shutter menus and plaques'})
  function panel(u,h,d,b,v,a,k,w,t){
    const g=new T.PlaneGeometry(b,v),uv=g.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,(a+w*uv.getX(i))/1024,1-(k+t*(1-uv.getY(i)))/768)
    f.solid(u,h,d,g,m)
  }
  for(const side of sides){
    const u=x+side*1.314
    const b=side<0?.307:.386,v=side<0?.311:.452
    f.box(u,y+2.362,.353,b+.015,v+.015,.053,side<0?0x732c25:gold)
    panel(u,y+2.362,.382,b,v,side<0?1:417,1,392,392)
    for(const i of sides)for(const j of sides)f.ball(u+i*(b/2-.014),y+2.362+j*(v/2-.014),.388,.009,.009,.006,gold,5)
    f.box(u,y+1.739,.374,.689,.453,.116,0x39251c)
    panel(u,y+1.739,.435,.575,.364,0,411,503,352)
    f.box(u,y+1.739,.44,.027,.383,.016,oak)
    for(const a of sides)f.box(u+a*.293,y+1.739,.44,.024,.386,.014,oak)
  }
}


function upstairsBay(f,x,y,n){
  const height=n===0?1.892:2.025
  const p=n===0?upstairs([535,263,590,249,594,294,536,306]):
    n===1?upstairs([363,323,399,316,391,432,355,437]):upstairs([434,307,470,301,471,346,435,351])
  f.box(x,y+height/2,.093,1.568,height+.154,.14,0x302e28)
  surface(f,p,x,y,.175,1.385,height)
  frame(f,x,y-.027,.193,1.431,height+.071,.068,.085,green)
  frame(f,x,y-.102,.131,1.696,height+.257,.193,.281,pale)
  f.box(x,y-.163,.19,2.01,.148,.413,stone)
  f.box(x,y-.255,.139,1.859,.057,.304,pale)
  f.box(x,y+height+.171,.176,1.992,.124,.397,stone)
  if(n===0){
    f.box(x,y+height*.5,.231,.068,height,.057,green)
    for(const b of [.443,.953,1.463])f.box(x,y+b,.236,1.388,.023,.024,green)
  }else f.box(x,y+height/2,.207,.058,height,.072,green)
}

function lobby(w,f,x,b){
  const {box}=f,{width:B,depth:D,height:H}=noniEntrance
  const sill=b+.149
  const enamel=new T.MeshStandardMaterial({name:'Noni · entrance soffit',color:0xf6e2c1,
    emissive:0xffc178,emissiveIntensity:.47,roughness:.91})
  const lamp=new T.MeshBasicMaterial({name:'Noni · warm bulbs',color:0xffe4ac})
  const oakWall=new T.MeshStandardMaterial({name:'Noni · walnut',color:0x68472c,emissive:0xaa572a,
    emissiveIntensity:.28,roughness:.81})
  // A white splayed vestibule, then dark timber. Floorboards run into the
  // room. The two halves of the glazed entrance have different widths.
  box(x,b+.048,-1.187,B,.163,D+.379,stone)
  for(let i=-5;i<=5;i++)box(x+i*.148,b+.131,-1.46,.146,.033,D-.29,i%2?oakWall:0xaa7650)
  box(x,b+.132,.077,1.733,.041,.618,enamel)
  for(const side of sides){
    const u=x+side*(B/2-.03)
    box(u,b+H/2,-D*.5,.063,H,D,oakWall)
    box(u-side*.02,b+1.431,.014,.084,2.665,.71,enamel)
    box(u-side*.024,b+.414,-1.53,.072,.621,2.073,oak)
    box(u-side*.045,b+.75,-1.53,.085,.052,2.074,oakWall)
  }
  box(x,b+2.589,-.018,B,.362,.728,enamel)
  box(x,b+H-.079,-D*.5,B,.155,D,0xa98064)
  box(x,b+1.387,-D+.023,B,2.738,.038,oakWall)
  surface(f,'enoteca',x,b+.28,-D+.054,1.56,2.144)
  for(let i=0;i<2;i++){
    const d=-1.043-i*.931
    box(x-.314,b+2.428,d,.011,.519,.014,metal)
    f.column(x-.314,b+2.121,d,.054,.134,.164,metal,14)
    f.ball(x-.314,b+2.027,d,.057,.063,.057,lamp,8)
  }
  // The staff portrait hides the counter. The lit shelves recall the
  // bottles visible through the glass in the empty-street view.
  for(let j=0;j<4;j++){
    const v=b+.509+j*.399
    box(x+.475,v,-1.784,.574,.052,.409,oakWall)
    box(x+.475,v-.027,-1.715,.467,.013,.059,lamp)
    for(let i=0;i<5;i++){
      const u=x+.257+.107*i,d=-1.726+.052*Math.sin(i+j)
      const tint=[0x51442e,0x3c4022,0x532c1c,0x6a502e][(i+j*3)%4]
      f.column(u,v+.142,d,.036,.04,.221,tint,9)
      f.column(u,v+.263,d,.014,.036,.038,tint,9)
      f.column(u,v+.311,d,.014,.014,.064,tint,8)
      f.column(u,v+.147,d,.04,.041,.069,(i+j)%2?enamel:0xdfc591,9)
      f.column(u,v+.344,d,.015,.014,.021,gold,8)
    }
  }
  box(x-.382,b+.581,-1.953,.783,.868,.852,oakWall)
  box(x-.382,b+1.023,-1.953,.825,.064,.899,0xbd9a6b)
  box(x-.382,b+1.473,-1.928,.736,.031,.458,lamp)
  for(const a of sides)box(x-.382+a*.357,b+1.248,-1.729,.021,.441,.021,metal)
  glass(w,f,x-.382,b+1.063,-1.715,.71,.386)
  for(let i=0;i<5;i++)f.ball(x-.664+i*.143,b+1.115,-1.843,.063,.043,.074,0xc6945a,6)
  const frameD=-.228
  frame(f,x,sill,frameD,1.589,2.238,.059,.092,0x231f1d)
  box(x-.272,b+1.278,frameD,.068,2.249,.071,0x241e17)
  for(const [du,width] of [[-.528,.456],[.269,.977]])glass(w,f,x+du,b+.168,frameD+.039,width,2.187)
  box(x+.006,b+.842,-.043,.027,1.392,.033,0x312b24)
  box(x-.115,b+1.543,-.043,.267,.027,.035,gold)
  box(x-.247,b+1.543,-.127,.028,.027,.184,gold)
  // Recessed cast-iron grate flush with the sloping pavement.
  for(let i=-17;i<=17;i++){
    const u=x+i*.064
    const y=w.ground(...f.at(u,.612))
    box(u,y+.006,.622,.066,.018,.662,0x332e28)
    box(u,y+.022,.622,.018,.024,.646,i%5?0x574d42:0x654937)
    for(const d of [.313,.473,.779,.923])box(u,y+.024,d,.066,.024,.017,0x554431)
  }
  return lamp
}

export function noni(w,f,bay){
  const {box}=f,{centre:x,ground:b,roof:top,width}=bay
  const paint=0x15231e,trim=0x22312b
  const lamp=lobby(w,f,x,b)
  // The upper shop wall stops at the lintel. Leave the opening clear.
  box(x,b+3.519,.062,3.528,1.497,.094,pale)
  for(const a of sides){
    const u=x+a*1.314
    box(u,b+1.424,.228,.886,2.657,.138,paint)
    frame(f,u,b+.151,.298,.797,2.542,.075,.089,trim)
    for(let j=0;j<4;j++){
      const at=b+.214+j*.632
      box(u,at+.256,.304,.663,.463,.027,0x101813)
      frame(f,u,at+.023,.324,.677,.472,.028,.046,trim)
      box(u,at+.251,.321,.585,.376,.027,paint)
    }
    for(const y of [.193,1.429,2.637])for(let j=-3;j<=3;j++)
      f.ball(u+j*.106,b+y,.351,.012,.012,.011,metal,5)
    if(a>0){
      box(u+.292,b+1.369,.364,.219,.105,.042,gold)
      box(u+.242,b+1.371,.389,.1,.042,.012,0x7b5d33)
      f.ball(u+.344,b+1.372,.399,.023,.023,.018,0xe9c895,7)
    }
    const lo=f.grade(u)-.191
    box(u,(b+.133+lo)*.5,.166,.886,b+.133-lo,.301,stone)
  }
  shutterCases(f,x,b)
  const y=b+2.831
  box(x,y+.461,.184,3.081,1.075,.231,paint)
  frame(f,x,y-.007,.329,2.975,.952,.087,.096,recess)
  box(x,y+1.028,.269,3.317,.097,.543,stone)
  box(x,y+1.096,.311,3.407,.066,.597,paint)
  lettering(w,f,x,y)
  for(const a of sides){
    const u=x+a*1.146
    box(u,y+1.36,.306,.022,.042,.584,metal)
    box(u,y+1.338,.082,.111,.12,.079,metal)
    f.column(u,y+1.302,.577,.054,.062,.124,metal,10)
    f.column(u,y+1.224,.577,.043,.046,.127,lamp,10)
    for(const v of [1.155,1.271])
      f.solid(u,y+v,.577,new T.TorusGeometry(.087,.007,4,14).rotateX(Math.PI/2),gold)
    for(const k of sides)box(u+k*.085,y+1.212,.577,.009,.12,.009,metal)
    for(const h of [.042,.887])f.ball(x+a*1.393,y+h,.411,.018,.018,.021,gold,6)
    box(x+a*1.555,y+.61,.245,.093,.579,.221,metal)
  }
  // White services, black run and CCTV on the downhill end of the sign.
  box(x+1.635,y+.718,.133,.185,.301,.139,0xb9b6a1)
  f.column(x+1.63,y+.532,.226,.065,.081,.101,0xc7bfae,11)
  f.ball(x+1.63,y+.489,.262,.049,.047,.051,0x242823,8)
  box(x+1.58,y+.507,.239,.016,1.051,.016,metal,.167)
  w.block(...f.at(x,.184),width-.041,.389,f.yaw)

  const rows=Math.max(1,Math.min(3,Math.round((top-b-4.117)/3.396)))
  for(let i=0;i<rows;i++)upstairsBay(f,x,b+4.216+i*(top-b-4.206)/rows,i)
  for(const [v,h,t,m] of [[-.249,.224,.33,stone],[-.052,.164,.549,pale],
    [.083,.091,.627,stone],[.306,.365,.291,pale],[.515,.096,.451,stone]]){
    box(x,top+v,.083,width+.009,h,t,m)
  }
}

// 45.77 m of the north wall. The two stacks at the high end, their thin
// projecting roofs, the deep green ribbon of small lights and the stone
// hoods above it follow VAL 1526 (April 2018). See planning/noni.md for
// survey limits and positions reconstructed from the opposite street.
const study=(key,h)=>q=>[key,1920,h,q]
const west=study('nc-republic',1276),east=study('nc-laundry',1280),across=study('hr-houses',1276)
const planks=across([1645,1119,1724,1123,1730,1266,1640,1266])
const frosted=across([1019,835,1057,829,1060,959,1020,954])
const darkLight=east([1777,95,1885,99,1883,331,1779,328])
const brightLight=west([745,399,784,395,784,500,745,506])
const slats=across([636,755,698,755,697,807,636,806])
const ochre=0xd8ad55,cream=0xcbbea1,slate=0x758077,pine=0x194137,grille=0x2e2c28
const galleryStyles=[
  [ochre,0xac813a,west([794,394,940,453,940,557,794,510]),brightLight,
    west([803,538,854,555,854,602,803,585])],
  [pine,0x2a5549,darkLight,frosted,null],
  [slate,0x4e5c57,east([905,786,924,766,924,863,906,869]),east([928,755,961,758,961,849,928,846]),
    east([927,871,961,871,960,925,926,924])],
  [cream,0x947f61,east([1250,598,1374,465,1375,626,1250,682]),brightLight,
    east([1391,709,1531,716,1531,808,1391,803])],
  [0xd3c7af,0xaca08d,frosted,brightLight,east([1391,709,1531,716,1531,808,1391,803])]
]

function support(depth){
  const path=new T.Shape()
  path.moveTo(.042,0);path.lineTo(depth,0);path.lineTo(depth,-.122)
  path.lineTo(depth*.894,-.146);path.lineTo(depth*.84,-.236)
  path.bezierCurveTo(depth*.774,-.396,.322,-.319,.254,-.573)
  path.lineTo(.218,-.626);path.lineTo(.042,-.626);path.closePath()
  return new T.ExtrudeGeometry(path,{bevelEnabled:false,depth:.246,curveSegments:5})
    .rotateY(-Math.PI/2).translate(.123,0,0)
}
function arch(f,u,y,b,rise,c){
  const r=b/2,s=new T.Shape()
  s.moveTo(-r-.15,0);s.absellipse(0,0,r+.15,rise+.156,Math.PI,0,true)
  s.lineTo(r,0);s.absellipse(0,0,r,rise,0,Math.PI,false);s.closePath()
  f.solid(u,y,.049,new T.ExtrudeGeometry(s,{depth:.174,curveSegments:8,bevelEnabled:false}),pale)
  f.solid(u,y,.099,new T.CircleGeometry(r,24,0,Math.PI).scale(1,rise/r,1),0x242622)
  for(let j=1;j<10;j++){
    const a=j*Math.PI/10,du=r*Math.cos(a),dy=rise*Math.sin(a)
    f.box(u+du*.5,y+dy*.5,.146,.022,Math.hypot(du,dy),.027,c,-Math.atan2(du,dy))
  }
  f.solid(u,y,.161,new T.TorusGeometry(r*.313,.021,5,16,Math.PI).scale(1,rise/r,1),c)
}
// Separate planes for the front, end lights and lower panels. A dark
// reveal between glazing and mouldings stays visible from the pavement.
function enclosed(w,f,u,y,b,h,d,n,style){
  const {box,small}=f,[paint,edge,panes,side,board]=galleryStyles[style]
  const base=style===1?.694:h*.321,transom=h-.548
  box(u,y+h/2,d*.482,b-.036,h-.077,d*.961,paint)
  const groups=style===1?Math.ceil(n/3):1
  for(let j=0;j<groups;j++){
    const bw=b/groups,x=u+(j+.5)*bw-b/2
    surface(f,panes,x,y+base,d,bw-.033,h-base-.063)
    glass(w,f,x,y+base+.02,d+.008,bw-.072,h-base-.112)
  }
  for(const a of sides){
    const x=u+a*b/2
    const end={solid(v,k,t,g,m){
      g.rotateY(a*Math.PI/2)
      f.solid(x+a*t,k,d*.512-a*v,g,m)
    }}
    surface(end,side,0,y+base,.008,d-.113,h-base-.098)
    if(board)surface(end,board,0,y+.09,.012,d-.141,base-.169)
    for(const v of [.084,d-.027])small(x,y+h/2,v,.084,h,.086,paint)
    for(const v of [.061,base-.046,base+.029,transom,h-.088])
      small(x,y+v,d*.497,.103,.057,d+.072,paint)
    for(const p of [.17,d-.155])small(x+a*.019,y+base*.5,p,.062,base-.218,.047,edge)
  }
  const pairs=Math.ceil(n/2)
  for(let j=0;j<pairs;j++){
    const bw=b/pairs,x=u+(j+.5)*bw-b/2
    if(board)surface(f,board,x,y+.086,d+.005,bw-.11,base-.177)
    if(style===4)box(x,y+base*.5,d+.023,bw-.219,base-.294,.044,paint)
    for(const s of sides){
      small(x+s*(bw*.5-.105),y+base*.489,d+.046,.044,base-.268,.061,paint)
      small(x,y+base*.49+s*(base*.5-.149),d+.046,bw-.183,.04,.061,paint)
    }
  }
  for(let j=0;j<=n;j++){
    const x=u+b*(j/n-.5),thick=j%2?.051:.078
    small(x,y+(base+h)*.5,d+.037,thick,h-base,.085,paint)
    if(j%2===0)small(x,y+base*.493,d+.028,.082,base,.098,paint)
    if(j%2&&j<n){
      small(x+.052,y+(base+transom)/2,d+.088,.016,.199,.022,edge)
      for(const dy of [-.096,.096])small(x+.052,y+(base+transom)/2+dy,d+.067,.027,.037,.068,edge)
    }
  }
  for(const v of [.066,base-.078,base+.017,transom,h-.085])
    small(u,y+v,d+.041,b+.11,v===base-.078?.048:.082,.118,paint)
  for(const [v,ex,t,c] of [[-.19,.086,.123,stone],[-.09,.169,.088,pale],
    [-.013,.207,.074,edge],[h,.161,.093,edge],[h+.071,.238,.066,paint],[h+.131,.315,.044,0x575447]]){
    box(u,y+v,d*.518,b+ex,t,d+ex*.741,c)
  }
  // Set the long gallery's consoles over the ground-floor stone piers.
  const bracket=support(d*.962),outer=(b-.459)/2
  const supports=style===1?[-4.856,-2.201,.906,4.351]:[-outer,0,outer]
  for(const offset of supports){
    const x=u+offset
    f.solid(x,y-.228,.017,bracket,stone)
    box(x,y-.331,d*.461,.324,.087,d*.924,pale)
    box(x,y-.862,.144,.304,.119,.286,pale)
  }
}
function opening(w,f,x,y,b,h,paint,kind){
  const {box,small}=f,high=kind==='high',barred=kind==='guard'
  const sample=kind==='louvre'?slats:barred?darkLight:high?frosted:brightLight
  box(x,y+h/2,.064,b+.173,h+.108,.095,0x373127)
  surface(f,sample,x,y,.117,b,h)
  for(const a of sides){
    small(x+a*(b/2-.017),y+h/2,.138,.067,h+.039,.066,paint)
    box(x+a*(b/2+.086),y+h/2,.121,.139,h+.171,.214,high?stone:pale)
  }
  box(x,y-.063,.156,b+.382,.104,.335,pale)
  box(x,y-.129,.115,b+.287,.064,.249,stone)
  box(x,y+h+.053,.148,b+.326,.122,.306,stone)
  box(x,y+h+.156,.201,b+.482,.097,.424,pale)
  if(high)box(x,y+h+.229,.217,b+.53,.065,.467,stone)
  small(x,y+h/2,.149,.056,h,.062,paint)
  if(kind==='louvre'){
    for(let i=0;i<17;i++)small(x,y+(i+.5)*h/17,.159,b-.109,.024,.038,paint)
  }else{
    for(const v of (h>1.65?[.325,.64,.853]:[.64]))small(x,y+h*v,.143,b,.043,.054,paint)
    glass(w,f,x,y+.025,.168,b-.085,h-.06)
  }
  if(barred){
    for(let j=-4;j<=4;j++)small(x+b*.113*j,y+h/2,.265,.027,h+.124,.026,grille)
    for(const v of [0,.24,.78,1])small(x,y+h*v,.269,b+.099,.029,.041,grille)
  }
}
function frontDoor(f,x,b,h,paint,curved=false){
  const {grade,box,small}=f,g=grade(x),y=Math.max(g,grade(x-b/2),grade(x+b/2))+.061
  box(x,g+.024,.169,b+.416,(y-g)*2+.02,.338,stone)
  box(x,y-.015,.195,b+.344,.062,.389,pale)
  box(x,y+h*.5,.078,b+.207,h+.055,.131,0x29251d)
  for(const a of sides){
    const u=x+a*b*.239
    box(u,y+h/2,.163,b*.47,h,.066,paint)
    for(const [v,k] of [[.031,.259],[.348,.179],[.596,.376]]){
      const span=b*.371
      if(paint===oak)surface(f,planks,u,y+v*h,.202,span,h*k)
      for(const t of sides){
        small(u+t*span/2,y+(v+k/2)*h,.217,.036,k*h,.044,paint)
        small(u,y+(v+k/2+t*k/2)*h,.216,span,.035,.042,paint)
      }
    }
    box(x+a*(b/2+.092),y+h*.5,.112,.168,h+.135,.228,pale)
    box(x+a*(b/2+.094),y+.144,.142,.25,.391,.282,stone)
    f.ball(x+a*b*.095,y+h*.434,.245,.043,.044,.053,metal,6)
    box(x+a*b*.095,y+h*.434,.209,.079,.165,.029,gold)
  }
  box(x-b*.245,y+h*.58,.21,.221,.056,.036,gold)
  box(x-b*.245,y+h*.58,.23,.195,.021,.018,metal)
  box(x,y+h,.16,b+.156,.081,.181,paint)
  if(curved)arch(f,x,y+h,b,b*.355,metal)
  else{
    box(x,y+h+.217,.072,b,.38,.116,0x2c3531)
    for(let k=-4;k<=4;k++)small(x+k*b*.112,y+h+.207,.156,.023,.361,.024,metal)
    box(x,y+h+.463,.135,b+.397,.123,.282,pale)
  }
}


export function noniRow(w,face,bays,piece){
  const f={...face,small:(x,y,d,b,h,t,c,tilt=0)=>piece?
    piece(face,x,y,d,b,h,t,c,true,tilt):face.box(x,y,d,b,h,t,c,tilt)}
  const {box,grade,small}=f
  const roof=j=>bays[j].roof
  const span=(a,b,y,z,h,t,m)=>box((a+b)/2,y,z,b-a,h,t,m)
  const at=i=>bays[i].centre-bays[i].width/2
  // Keep the same roof breaks and collision line as the surveyed shell.
  for(const [a,b,k] of [[0,at(3),0],[at(3),at(6),3],[at(7),at(9),7],[at(9),f.L,9]]){
    for(const [v,t,h,m]of [[-.486,.254,.091,stone],[-.332,.341,.192,pale],
      [-.182,.47,.109,stone],[-.068,.607,.111,pale],[.186,.277,.417,stone],[.407,.356,.081,pale]]){
      if(k!==9||v<0)span(a,b,roof(k)+v,.098,h,t,m)
    }
    for(const x of [a+.165,b-.165]){
      // Neither of the door surrounds is crossed by a pilaster. Keep
      // the vertical joint to the upper storeys of the adjoining bays.
      const low=grade(x)+(Math.abs(x-bays[6].centre)<2.5?5.457:-.41)
      box(x,(roof(k)+low)/2,.044,.316,roof(k)-low,.116,pale)
    }
  }
  // Two ochre pairs. The low galleries have different front glazing,
  // while all four single-light returns carry the same raised apron.
  const westTop=roof(0)
  for(const [x,c]of [[2.491,oak],[8.938,green]]){
    const wBay=x<5?3.142:3.693
    frontDoor(f,x,1.683,2.617,c,true)
    enclosed(w,f,x,westTop-9.573,wBay,3.039,1.043,5,0)
    enclosed(w,f,x,westTop-5.213,wBay,3.214,1.041,5,0)
  }
  for(const [x,y] of [[5.639,westTop-9.531],[5.639,westTop-5.132]]){
    opening(w,f,x,y,.92,2.296,oak,'louvre')
  }
  opening(w,f,5.604,grade(5.604)+.856,1.041,1.965,green,'guard')
  span(.088,at(3)-.044,westTop-1.498,.088,.129,.342,pale)
  for(let j=0;j<29;j++)box(.345+j*.42,westTop-1.651,.159,.186,.214,.248,stone,0,.188)
  // Low green joinery at 213. Four upper windows are set back behind
  // weathered projecting hoods. The bare cable bends around their sills.
  const b=roof(3)
  for(const x of [13.871,16.834,19.851,22.796]){
    opening(w,f,x,b-5.619,1.289,2.514,edge,'high')
    opening(w,f,x,b-2.367,1.23,1.276,edge,'louvre')
  }
  enclosed(w,f,17.698,b-8.445,10.263,2.413,.971,18,1)
  frontDoor(f,13.884,1.528,2.417,green)
  frontDoor(f,20.239,1.584,2.523,oak,true)
  opening(w,f,16.838,grade(16.838)+.723,1.386,1.799,pine,'guard')
  archedNeighbour(f,bays[6].centre)
  for(const [x,top]of [[.726,westTop-1.695],[11.687,westTop-.564],[14.944,b-.456],
    [21.362,b-.518],[23.113,b-.665],[36.839,roof(7)-.643],[44.996,roof(9)-.576]]){
    const lo=grade(x)+.315
    f.column(x,(top+lo)/2,.148,.035,.035,top-lo,0x93816a,7)
    for(let a=lo+.316;a<top;a+=1.68)small(x,a,.167,.139,.049,.083,metal)
  }
  for(const [a,c,v] of [[11.994,16.394,.047],[16.394,20.549,-.037],[20.549,24.859,.072]]){
    small((a+c)/2,b-5.974+v,.223,c-a+.012,.028,.032,metal,(a<13?.02:a<20?-.058:.112))
  }
  // No. 211 retains the pair of folded shutters, glazed entrance, foil
  // sign, menu boards and its original roof. No added business names downhill.
  noni(w,f,bays[6])
  const c=roof(7),d=roof(9)
  squareNeighbour(w,f,bays[6].centre)
  opening(w,f,33.201,grade(33.201)+.824,1.043,1.881,oak,'guard')
  frontDoor(f,35.849,1.508,2.578,oak)
  opening(w,f,bays[6].centre+3.068,c-4.051,1.313,2.177,edge,'high')
  for(const h of [c-7.937,c-4.178])opening(w,f,35.477,h,1.287,2.383,oak,'louvre')
  // The sightline from the balcony of 101 fixes the last three galleries,
  // the oxidised brown windows beside them and the parapet at Old Hospital.
  // Rubbed soot runs down the limestone from the cornice, especially
  // on the plain pier next to the three tall timber windows.
  const wallWidth=f.L-at(9)-.217
  const skin=new T.PlaneGeometry(wallWidth,10.763,38,47),points=skin.attributes.position,tints=[]
  const worn=w.mats.stone.clone()
  worn.vertexColors=true;worn.name='Old Hospital · rain-stained ashlar'
  for(let i=0;i<points.count;i++){
    const s=points.getX(i)/wallWidth+.5,t=points.getY(i)/10.763+.5
    const streak=(.36+.64*Math.sin(s*86+t*.967)**6)*Math.exp(-((s-.13)**2)/.029)
    const soot=.565*streak+.522*Math.exp((t-1)*27)+.069*Math.cos(s*61+t*29)+.041*Math.sin(i*6.477)
    const shade=Math.max(.21,1.01-soot)
    tints.push(shade,shade*.981,shade*.958)
  }
  skin.setAttribute('color',new T.Float32BufferAttribute(tints,3))
  f.solid(at(9)+wallWidth*.5+.105,d-5.882,.029,skin,worn)
  const lamp=38.26,hLamp=d-10.146
  box(lamp,hLamp+.235,.227,.081,.074,.416,metal)
  f.column(lamp,hLamp,.381,.159,.089,.418,0x706963,4)
  f.column(lamp,hLamp+.261,.381,.048,.228,.125,metal,4)
  f.column(lamp,hLamp-.232,.381,.132,.039,.073,metal,4)
  f.ball(lamp,hLamp-.332,.381,.039,.078,.039,metal,6)
  for(const s of sides)for(const k of sides)box(lamp+s*.087,hLamp,.381+k*.087,.018,.433,.018,metal,-s*.113,k*.113)
  const gable=43.125,side=39.87
  frontDoor(f,side,1.483,2.484,0x635344)
  box(gable,grade(gable)+1.542,.052,4.192,3.442,.091,0xb2aba1)
  frontDoor(f,gable,1.65,2.191,0x49453c)
  for(const [j,h] of [d-10.769,d-7.538,d-4.322].entries()){
    const height=2.593,depth=.961,b=3.87
    enclosed(w,f,gable,h,b,height,depth,6,4)
    // The central four fields read as one broad raised timber panel.
    box(gable,h+.409,depth+.084,b*.607,.671,.081,0xcbbda5)
    box(gable,h+.411,depth+.128,b*.578,.553,.023,0x998d7c)
    box(gable,h+.411,depth+.147,b*.561,.496,.026,0xd5c9b3)
    for(let k=0;k<6;k++){
      const x=gable+(k-2.5)*b/6
      box(x,h+2.318,depth+.013,.489,.283,.014,j?0x9a8c85:0x655b4c)
      if(j){
        // The pale roller curtains are pulled to slightly different heights.
        const drop=1.007-.082*Math.cos(k*1.29+j)
        box(x,h+1.967-drop/2,depth+.016,.536,drop,.012,k%2?0xb2a4a1:0xb7aca2)
        small(x,h+1.966-drop,depth+.024,.536,.018,.023,0x998d83)
      }else box(x,h+1.434,depth+.016,.536,1.065,.012,0x46413e)
      if(j===1||k!==3)continue
      box(x,h+1.434,depth+.028,.541,1.062,.016,0x392f23)
      const a=-.427,H=1.093,fall=H*Math.cos(a),out=-H*Math.sin(a)
      for(const s of sides)box(x+s*.282,h+2.011-fall/2,depth+.065+out/2,.053,H,.055,cream,0,a)
      box(x,h+2.011-fall,depth+.065+out,.611,.058,.055,cream)
      box(x,h+2.011-fall/2,depth+.058+out/2,.529,H,.026,j?0xab9e96:'glass',0,a)
    }
    for(const k of [-1,0,1])box(gable+k*1.631,h-.762,.14,.326,.329,.248,pale)
    glass(w,f,gable,h+.895,depth+.034,b-.135,1.094)
    for(let j=0;j<30;j++)small(gable+(j-14.5)*.136,h+height+.178,.528,.029,.024,1.238,0x8b8376)
    const lo=h+.096,H=2.302
    opening(w,f,side,lo,1.462,H,oak,'high')
    box(side,lo+H/2,.179,1.387,H-.08,.027,0x3b332b)
    for(const dx of [-.671,0,.671])small(side+dx,lo+H/2,.222,.059,H,.081,oak)
    for(const dy of [.034,1.767,2.268])small(side,lo+dy,.222,1.403,.071,.079,oak)
    for(let i=-3;i<=3;i++)small(side+i*.179,lo+2.015,.214,.027,.46,.047,oak)
    glass(w,f,side,lo+.03,.235,1.349,H-.08)
  }
  // Blind arch above the corrugated top hood and pierced rooftop wall.
  f.solid(gable,d-1.561,.055,new T.CircleGeometry(1.193,24,0,Math.PI).scale(1,.519,1),0x9b8264)
  f.solid(gable,d-1.581,.081,new T.CircleGeometry(1.107,24,0,Math.PI).scale(1,.461,1),stone)
  for(const k of [-1,0,1])box(gable+k*.418,d-1.388,.098,.384,.257,.066,0xb59e7f)
  const a=at(9),width=f.L-a,pitch=width/20
  span(a,f.L,d+.041,.073,.161,.331,stone)
  span(a,f.L,d+.729,.072,.144,.388,pale)
  for(const dx of [a+.183,a+width/2,f.L-.183])box(dx,d+.387,.074,.368,.615,.294,stone)
  const form=new T.LatheGeometry([[.102,0],[.104,.069],[.067,.095],[.115,.181],[.11,.255],
    [.056,.346],[.038,.467],[.076,.512],[.078,.559]].map(([x,y])=>new T.Vector2(x,y)),7)
  for(let n=1;n<20;n++)if(n!==10)f.solid(a+pitch*n,d+.113,.09,form,pale)

}
