import * as T from 'three'
import city from './peninsula.json' with {type:'json'}
import {taxiBox,drop,alley,kiosks,platform} from './forecourtPlan.js'
import {nelsonBuses} from './nelsonBuses.js'
import {surface} from './storefront.js'

// OSM tree pits along the two avenues. Leave the centre of the square
// and the view of the gate clear. Heights are estimates from photographs.
export const avenueTrees=[
  [-60.91,75.12,7.51],[-59.47,-40.15,6.6],[-64.62,-34.87,5.67],[-69.28,-29.21,6.2],
  [-73.92,-23.55,6.4],[-78.5,-18.24,6.61],[-82.83,-13.53,7.06],[-87.95,-7.23,6.49],
  [-66.28,-44.66,5.62],[-70.53,-40.31,5.95],[-98.9,-8.08,6.77],[-59.03,-30.08,6.06],
  [-54.22,-35.42,6.79],[-49.43,-30.64,6.2],[-44.33,-35.56,7.57],[-44.94,-45.95,6.82],
  [-49.07,-40.7,6.36],[-56.35,-47.24,6.77],[-60.31,-51.5,7.01],[-59.85,40.68,6.22],
  [-9.96,14.96,6.65],[-90.82,13.08,7.89],[-85.15,17.14,6.6],[-80.36,21.59,6.9],
  [-74.64,26.52,5.97],[-69.7,31.07,7.28],[-64.63,35.73,6.81],[-53.6,46.13,6.47],
  [-58.21,50.56,6.41],[-84.93,26.26,5.74],[-90.14,22.35,5.88],[-95.13,18.18,6.43],
  [-44.19,34.43,6.39],[-38.57,38.64,6.74],[-52.47,33.77,6.31],[-42.6,43.72,6.2],
  [-46.96,50.69,6.6],[-91.94,-5.21,6.6],[-92.89,-15.93,6.18],[-88.83,-20.78,6.41],
  [-84.46,-26.02,6.7],[-79.45,-31,6.8],[-75.14,-36.73,6.88]
]
const steel=0x43484a,trim=0xbcbfbc,graphite=0x333337,felt=0x514b42
const ticket=points=>['tz-tallinja',960,720,points]
const halt=[[ -68.22,66.77],[-72.27,72.27],[-75.63,76.49],[-79.74,81.4],
  [-85.03,88.2],[-88.36,92.76],[-91.84,97.32],[-96.74,103.94],[-100.75,109.04],
  [-105.16,114.52],[-108.36,119.05],[-112.71,124.27],[-116.28,129.62],[-120.21,134.95],[-123.59,139.73]]
const roofs=[[-67.47,76.6],[-75.16,87.3],[-82.91,97.46],[-90.42,108.16],
  [-98.05,118.15],[-105.22,128.18],[-112.89,138.45]]
function sign(w,f,x,y,d,width,height,text,bg,fg){
  const c=document.createElement('canvas')
  c.width=512;c.height=Math.round(512*height/width)
  const ctx=c.getContext('2d')
  ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height)
  ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle=fg
  ctx.font='bold '+Math.round(c.height*.63)+'px Arial, sans-serif'
  ctx.fillText(text,c.width/2,c.height*.517,c.width*.92)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const ink=new T.MeshStandardMaterial({map,roughness:.82})
  ink.name='Vjal Nelson · '+text
  f.solid(x,y,d,new T.PlaneGeometry(width,height),ink)
}
function kiosk(w,front,ring,i){
  const base=ring.reduce((s,p)=>s+w.ground(...p)/ring.length,0)
  const frames=ring.map((p,j)=>front(p,ring[(j+1)%4]))
  const airport=i>=0&&i<7,transport=i===0
  const top=base+(airport?2.61:3.04),wood=[0x866750,0x77563e,0x856148,0x916e53,0x77543b]
  const longest=frames.reduce((a,b)=>a.L>b.L?a:b)
  const shape=new T.Shape(ring.map(([x,z])=>new T.Vector2(x-ring[0][0],ring[0][1]-z)))
  w.mesh(new T.ExtrudeGeometry(shape,{depth:top-base+.73,bevelEnabled:false}).rotateX(-Math.PI/2),
    graphite,ring[0][0],base-.74,ring[0][1])
  for(const [e,f] of frames.entries()){
    const L=f.L,u=L/2
    w.fence(...f.at(0),...f.at(L),.204)
    const open=airport?(e===2||e===3&&i%3===1):i<0?e===0||e===3:e===1||i===10&&e===2
    const sill=base+.97,head=top-.418
    f.box(u,top,.042,L+.091,.107,.178,airport?steel:trim)
    f.box(u,base,.055,L+.09,.128,.136,trim)
    if(transport){
      const count=e%2?3:5
      for(let k=0;k<count;k++){
        const a=L*(k+.5)/count
        for(const [low,high] of [[base-.194,sill],[sill,head],[head,top-.054]]){
          if(e===2&&k>=2&&k<=3&&low===sill)continue
          f.box(a,(low+high)/2,.043,L/count-.017,high-low-.014,.089,
            low===sill&&e!==0?k===count-1?0x8aa83f:0xe2e2df:0xf2f1ea)
        }
      }
      if(e===2){
        f.box(u+.36,sill+.57,.056,L*.399,1.199,.056,0x293638)
        f.box(u+.36,sill,.136,L*.51,.066,.299,steel)
        surface(f,ticket([97,290,181,290,181,356,97,359]),u-.981,sill,.099,.956,head-sill-.03)
        sign(w,f,u,top-.243,.106,2.49,.343,'Malta Public Transport','#fbfcf8','#262a2b')
      }
      continue
    }
    const n=Math.round(L/(airport?.48:.173))
    for(let k=0;k<n;k++){
      const x=L*(k+.5)/n
      const skin=airport?[0xb6b8b5,0xc3c6c1,0xc2c4be][i%3]:wood[(k*17+e+Math.abs(i))%5]
      f.box(x,(sill+base-.24)/2,.041,L/n-.009,sill-base+.24,.074,skin)
      f.box(x,(top+head)/2,.041,L/n-.009,top-head-.051,.074,skin)
      if(!open)f.box(x,(head+sill)/2,.041,L/n-.009,head-sill+.003,.074,skin)
    }
    if(open){
      f.box(u,sill,.088,L,.083,.32,trim)
      f.box(u,head-.018,.035,L-.077,.076,.098,steel)
      f.box(u,(head+sill)/2,.024,L-.121,head-sill,.04,0x304044)
      for(let j=0;j<4;j++)f.box(.122+(L-.244)*j/3,(head+sill)/2,.066,.046,head-sill,.044,steel)
      for(let j=0;j<2;j++){
        const y=sill+.246+j*.324
        f.box(u,y-.042,.062,L-.34,.049,.11,0x75685a)
        for(let k=0;k<12;k++){
          const x=.26+(L-.5)*k/12,h=.14+.015*((i+8+k)%4)
          const colour=[0x9e3e2e,0x737d4d,0x847c6b,0xc49553,0x7b9896][(k+j+i+3)%5]
          if(i>1&&k%4!==1)f.box(x,y+h/2,.052,.099,h,.081,colour)
        }
      }
      if(!airport){
        f.box(u,head+.039,.747,L+.036,.087,1.53,trim,0,.049)
        for(const x of [.147,L-.147])f.box(x,head-.303,.464,.04,.038,1.146,steel,0,-.659)
      }
      if(i===1)sign(w,f,u,top-.232,.115,L-.25,.282,'TOURS & INFORMATION','#203c4f','#ffffff')
      if(i===-1&&e===0)sign(w,f,u,top-.232,.115,2.91,.3,'WHITE TAXIS MALTA','#f6f5ed','#242a32')
    }
    for(const a of [.018,L-.018])f.box(a,(base+top)/2,.06,.062,top-base,.085,trim)
  }
  // Short return at the public conveniences, alongside the cabinets.
  if(i===10)sign(w,longest,longest.L*.77,base+2.66,.129,.72,.333,'WC','#25425c','#fffeef')
}
function station(w,front){
  for(const [j,[x,z]] of roofs.entries()){
    const base=w.ground(x,z)
    const f=front([x,z],[x+.79,z+.614])
    f.box(0,base+3.526,0,11.22,.141,4.905,0x696d67)
    for(const s of [-1,1]){
      f.box(0,base+3.587,s*2.427,11.272,.135,.099,trim)
      f.box(s*5.54,base+3.481,0,.124,.116,4.943,steel)
      f.box(0,base+3.419,s*1.339,11.02,.143,.135,steel)
      for(const a of [-4.93,.39,5.023]){
        f.box(a,base+3.319,s*1.058,.093,.116,2.25,steel)
      }
      const u=-4.96,d=s*1.738,h=w.ground(...f.at(u,d))
      f.column(u,(h+base+3.48)/2,d,.065,.082,base+3.48-h,steel)
      f.column(u,h+.082,d,.133,.148,.164,graphite)
      w.block(...f.at(u,d),.255,.255)
    }
    if(!j){
      const board=front(f.at(0,-2.506),f.at(-1,-2.506))
      for(let i=0;i<3;i++){
        const u=-1.43+1.36*i
        board.box(u,base+3.116,-.026,1.221,.62,.051,steel)
        for(const d of [-.41,.41])board.box(u+d,base+3.481,-.05,.025,.174,.03,steel)
        surface(board,ticket([[417,201,466,203,466,231,417,230],
        [493,202,537,205,537,232,493,231],[561,205,601,207,601,233,561,231]][i]),
          u,base+2.813,.003,1.204,.606)
      }
    }
  }
  for(const [i,[x,z]] of halt.entries()){
    const y=w.ground(x,z),f=front([x,z],[x+.59,z-.807])
    f.column(0,y+1.24,0,.035,.046,2.48,steel)
    f.box(0,y+2.49,0,.505,.413,.126,steel)
    sign(w,f,0,y+2.49,.069,.467,.379,'A'+(i+1),'#f4f5ee','#242e35')
    f.box(0,y+1.51,0,.33,.549,.054,0xeaece5)
    for(let j=0;j<6;j++)f.box(0,y+1.319+.075*j,.034,.264,.012,.01,j?0x657481:0x579338)
    w.block(x,z,.289,.118,f.yaw)
  }
  // Node 8748834665. Rectify the two individual faces, preserving the
  // different slots, screens and card readers in Zblace's photograph.
  const x=-60.64,z=72.89
  const f=front([x,z],[x-.886,z-.464]),y=w.ground(x,z)
  for(const s of [-1,1]){
    const a=s*.436
    f.box(a,y+.901,0,.812,1.859,.803,0xe3e3dc)
    f.box(a,y+.093,0,.832,.202,.798,0x97ab49)
    const pts=s<0?[433,351,513,348,535,604,443,627]:[574,318,649,316,656,579,569,599]
    surface(f,ticket(pts),a,y+.057,.405,.807,1.756)
    f.box(a,y+1.008,-.023,.832,1.857,.038,0x667162)
  }
  for(const s of [-1,1])f.box(s*.897,y+1.089,.065,.06,2.245,.984,steel)
  f.box(0,y+2.195,.153,1.981,.092,1.359,steel)
  w.block(x,z,1.855,1.089,f.yaw)
  for(const p of [[-77.19,94.63],[-70.31,83.2],[-100.1,124.12]]){
    const [x,z]=p,g=w.ground(x,z),q=front(p,[x-.596,z+.8])
    for(const s of [-1,1])q.box(s*.717,g+.214,0,.098,.482,.478,steel)
    for(let j=-2;j<=2;j++)q.box(0,g+.476,j*.101,1.872,.057,.095,0x916e4d)
    w.block(x,z,1.885,.52,q.yaw,.514)
  }
}

// Two separate vaulted passages, OSM 878986415 and 878986417.
// The counterguard is much higher than the public path through the cut.
function vault(w,front,a,b,second){
  const f=front(a,b),r=1.624,shoulder=2.21,L=f.L,h=f.grade(0),end=f.grade(L)
  const length=Math.hypot(L,end-h),roll=Math.atan2(end-h,L)
  for(const side of [-1,1]){
    f.box(L/2,(h+end)/2+1,side*(r+.552),length+.103,2.651,1.127,'dark',roll)
    w.fence(...f.at(0,side*(r+.51)),...f.at(L,side*(r+.51)),1.188)
    // Samples of the inner face between the poster and the end of the vault.
    const strips=Math.ceil(L/3.451)
    for(let j=0;j<strips;j++){
      const u=L*j/strips,v=L*(j+1)/strips
      const p=f.at(u,side*(r-.029)),q=f.at(v,side*(r-.029))
      const g=side>0?front(q,p):front(p,q)
      const base=h+(end-h)*(j+(side>0?1:0))/strips
      const dg=(end-h)/L*(side>0?-1:1)
      const sample=['tz-vault',500,668,[323,266,438,189,444,456,331,374]]
      const sheet={solid:(x,y,d,geom,m)=>{
        const pos=geom.attributes.position
        for(let k=0;k<pos.count;k++)pos.setY(k,pos.getY(k)+dg*(pos.getX(k)+x))
        g.solid(x,y,d,geom,m)
      }}
      surface(sheet,sample,g.L/2,base-.117,.004,g.L+.004,2.37)
    }
  }
  const crown=(u,z,y,span,long,thick,angle,mat)=>{
    const geom=new T.BoxGeometry(long,span,thick).rotateX(-angle)
    const p=geom.attributes.position
    for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+p.getX(i)*(end-h)/L)
    geom.computeVertexNormals()
    f.solid(u,y,z,geom,mat)
  }
  for(let j=0;j<19;j++){
    const angle=(j+.5)*Math.PI/19,d=Math.cos(angle),v=Math.sin(angle)
    crown(L/2,(r+.162)*d,(h+end)/2+shoulder+(r+.162)*v,.323,L,.382,angle,'stone')
    for(const u of [0,L])crown(u,(r+.22)*d,(u?end:h)+shoulder+(r+.22)*v,.329,.2,.46,angle,j===9?'light':'stone')
  }
  // Solid voussoirs and face above the curved intrados, open below the arch.
  for(const u of [0,L]){
    const aperture=front(f.at(u,-1),f.at(u,1)),base=u?end:h
    const width=second?3.532:3.19
    const shape=new T.Shape()
    shape.moveTo(-width,-.55);shape.lineTo(-r,-.55);shape.lineTo(-r,shoulder)
    shape.absarc(0,shoulder,r,Math.PI,0,true)
    shape.lineTo(r,-.55);shape.lineTo(width,-.55);shape.lineTo(width,5.269)
    shape.lineTo(-width,5.269);shape.closePath()
    const g=new T.ExtrudeGeometry(shape,{depth:.46,bevelEnabled:false})
    aperture.solid(1,base,u?0:-.46,g,'stone')
    aperture.box(1,base+5.29,u?.19:-.19,width*2+.08,.183,.781,'light')
    for(const s of [-1,1])w.fence(...f.at(u,s*r),...f.at(u,s*width),.98)
  }
  f.box(L/2,(h+end)/2+4.566,0,length,1.157,5.546,'dark',roll)
  for(let j=1;j<=(second?1:3);j++){
    const u=L*j/(second?2:4),y=h+u*(end-h)/L
    f.box(u,y+3.793,0,.284,.106,.169,graphite)
    f.box(u,y+3.72,0,.246,.073,.138,0xffdfa5)
    for(const d of [-.96,.96]){
      const [x,z]=f.at(u,d)
      w.cyl(x,w.ground(x,z)+.01,z,.132,.132,.028,trim,16)
    }
  }
  if(!second){
    const [x,z]=f.at(1.27,.671),y=w.ground(x,z)
    w.cyl(x,y+.449,z,.114,.122,.942,0xcf831e)
    w.cyl(x,y+.825,z,.126,.126,.078,0xe0ddca)
    w.cyl(x,y+.926,z,.124,.122,.041,graphite)
    w.block(x,z,.262,.262)
  }
}

function counterscarp(w,front){
  // Follow the ditch edge in short courses down to the garden. The
  // pavement above meets the bridge on the same datum at both corners.
  for(let i=1;i<drop.length;i++){
    if(i===7||i===13)continue
    const a=drop[i-1],b=drop[i],f=front(a,b)
    const edge=i<4||i>16
    const kerb=i>=10&&i<=12
    const n=Math.ceil(f.L/1.57)
    w.fence(...a,...b,kerb?.239:.479)
    for(let j=0;j<n;j++){
      const u=f.L*j/n,v=f.L*(j+1)/n,x=(u+v)/2,y=(f.grade(u)+f.grade(v))/2
      const roll=Math.atan2(f.grade(v)-f.grade(u),v-u)
      f.box(x,(y-17.2)/2,.02,v-u+.04,17.06+y,.487,'rough')
      if(kerb){
        f.box(x,y-.021,0,v-u+.079,.302,.309,'light',roll)
        if(j%2)f.box(x,y+.113,0,v-u-.08,.019,.26,0xd0b34a,roll)
      }else{
        f.box(x,y+.294,0,v-u+.12,1.234,.553,'stone',roll)
        f.box(x,y+.914,0,v-u+.05,.155,.648,'light',roll)
        f.box(x,y+.754,0,v-u+.04,.037,.576,'dark',roll)
      }
      if(edge&&i!==3&&i!==17&&i!==18&&i!==19){
        // Layer of eroded, salt-darkened blocks on the scarp face.
        const rev=front(f.at(v,-.265),f.at(u,-.265))
        surface(rev,['tz-bridge',532,399,[251,84,310,85,302,168,228,165]],
          rev.L/2,y-3.848,.012,rev.L+.014,3.508)
      }
    }
  }
  // Parapets of the first, open part of the bridge.
  for(const s of [-1,1]){
    w.fence(-2.21,.8+s*5.772,0,.8+s*5.772,.739)
    for(let j=0;j<3;j++){
      w.box(-.37-j*.739,.308,.8+s*5.821,.734,.655,.832,'stone')
      w.box(-.37-j*.739,.676,.8+s*5.821,.738,.096,.918,'light')
    }
  }
  // Foreground road on the far side of the kerb. It has no navigation
  // surface. Keep it lower than the slope of the boarding pavement.
  for(let i=1;i<platform.length;i++){
    const f=front(platform[i-1],platform[i])
    const n=Math.ceil(f.L/2)
    for(let j=0;j<n;j++){
      const u=f.L*j/n,v=f.L*(j+1)/n,y=(f.grade(u)+f.grade(v))/2
      f.box((u+v)/2,y-.258,5.713,v-u+.56,.264,11.65,0x615e59,Math.atan2(f.grade(v)-f.grade(u),v-u))
    }
  }
}
export function buildForecourt(w,front){
  inlandHorizon(w,front)
  counterscarp(w,front)
  for(const [id,,,ring] of city.lots)if(kiosks.includes(id))kiosk(w,front,ring,kiosks.indexOf(id))
  kiosk(w,front,taxiBox,-1)
  station(w,front)
  nelsonBuses(w,front)
  vault(w,front,alley[0],alley[1],false)
  vault(w,front,alley[2],alley[3],true)
}

// Distant scenery only. These sightlines close the artificial sea horizon
// at the inland boundary. They never enter the navigation mask. The strips
// stop on either side of the real fountain in Zala's wide view. The three
// bronze figures, water, foreground trees and tourist office stay in 3D.
function inlandHorizon(w,front){
  const view=w.mats['lf-triton'].clone()
  view.name='Pjazza Tritoni · distant roofs'
  view.customProgramCacheKey=()=>'triton-distant-sky'
  view.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
      `#include <map_fragment>
       vec3 c=diffuseColor.rgb;
       if(c.b>c.r*1.305 && c.b>c.g*1.13 && c.b>.32)discard;
       diffuseColor.rgb=pow(c,vec3(.73))*.94;`)
  }
  function strip(a,b,left,right,sky,foot,base,h){
    const f=front(a,b),g=new T.PlaneGeometry(f.L,h,20,6)
    const uv=g.attributes.uv
    for(let k=0;k<uv.count;k++)uv.setXY(k,(left+(right-left)*uv.getX(k))/960,
      1-(foot-(foot-sky)*uv.getY(k))/720)
    f.solid(f.L/2,base+h/2,0,g,view)
  }
  strip([-60,281],[-165,220],14,428,311,414,-25,32)
  strip([-165,220],[-227,55],12,428,312,406,-19,34)
  strip([-227,55],[-227,-41],532,818,312,405,-7,30)
  strip([-227,-41],[-207,-104],818,953,300,410,-6,35)
  strip([-207,-104],[-195,-246],16,416,320,416,-24,33)
  // The foliage is on a second, nearer plane with parallax below the
  // architectural strip. Use the trees between the jets and the palms.
  const leaves=w.mats['tz-cascade']
  leaves.customProgramCacheKey=()=>'triton-background-canopy'
  leaves.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
      `#include <map_fragment>
        if(diffuseColor.b>diffuseColor.g*1.05&&diffuseColor.b>.13) discard;
        diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.65));`)
  }
  function grove(a,b,y,h,num){
    const f=front(a,b),L=f.L/num
    for(let i=0;i<num;i++){
      const x=i%2?586:546,r=i%2?717:690
      surface(f,['tz-cascade',960,720,[x,236,r,236,r,421,x,421]],L*(i+.5),y,
        .096*(i%2),L+.47,h+2.75*Math.sin(i*2.08))
    }
  }
  grove([-141,16],[-141,-47],-2.74,13.2,4)
  grove([-150,55],[-141,16],-6.5,17.81,3)
  grove([-118,210],[-184,174],-18.8,24.19,4)
  grove([-184,174],[-150,55],-13.1,19.32,6)
  grove([-163,-86],[-157,-194],-20.4,22.3,5)
  // The south and east faces of the hotel are just visible across the
  // black pedestrian lights and pines. Keep the March photograph's
  // cornice and window grid in separate planes so the corner turns.
  for(const [a,b,left,right]of [
    [[-160,-21],[-126,-37],750,800],[[-126,-37],[-132,-84],801,955],
    [[-132,-84],[-152,-141],801,955]]){
    const f=front(a,b)
    surface(f,['tz-square',960,720,[left,325,right,325,right,423,left,423]],
      f.L/2,3.32,0,f.L+.12,14.597)
    f.box(f.L/2,-2.87,-1.02,f.L+.22,12.5,2.05,'stone')
    for(const y of [3.08,10.11,17.99])f.box(f.L/2,y,.05,f.L+.383,.373,.69,'light')
    f.box(f.L/2,18.31,-2.59,f.L+.16,.628,5.63,'stone')
  }
  // The western crossing meets the paving at the chain. Keep the
  // backdrop below the ground plane around the avenue and bus kerb.
  w.box(-142,-1.01,-13.21,87.7,1.92,68.76,'paving')
  w.box(-159,-19.2,101,81,18.45,169,'street')
  w.box(-127.71,-13.74,58,85.8,15.43,67,'dark')
  const soil=0x717447
  for(let i=0;i<7;i++){
    const x=-103.62-i*5.4
    for(const z of [-11.33,11.56]){
      w.box(x,.178,z,5.07,.476,2.252,'light')
      w.box(x,.437,z,4.97,.091,2.11,soil)
      w.ball(x,1.12,z,2.271,.834,1.073,i%2?0x43603a:0x566f3c,11)
    }
  }
  // The elevated view from Castille looks across the upper bank to
  // the edge of the courtyards. Continue the masonry down to the ditch.
  for(const [a,b] of [[[13.7,83.8],[7.6,123.4]],[[7.6,123.4],[-18.42,140.95]],
     [[-18.42,140.95],[-25.4,162.9]],[[-25.4,162.9],[-41.83,154.86]]]){
    w.wall(...a,...b,-19,23.11,.69,'rough')
    w.wall(...a,...b,4.1,.522,.75,'stone')
    w.wall(...a,...b,4.62,.155,.895,'light')
  }
}
