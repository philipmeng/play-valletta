import * as T from 'three'
import {sheet} from './republic.js'
import district from './peninsula.json' with {type:'json'}

// St Ursula, clockwise from the harbour. Distances run in each footprint's
// own orientation. Door reveals cut the masonry but keep the collision perimeter.
const church=534789046,convent=261427500,corner=261427499
const portals=new Map([
  [church+'-4',[[6.165,2.52,.54,5.3]]],
  [church+'-3',[[4.44,2.13,.49,4.69],[9.19,1.28,.34,2.71]]],
  [convent+'-6',[[3.09,1.57,.51,3.33],[7.11,1.87,.8,4.02],[11.21,1.62,.4,3.24],[15.24,1.65,.39,3.27],[19.53,1.49,.58,3.26],[23.96,1.75,.39,3.46],[28.139,1.377,.402,3.24]]],
  [convent+'-0',[[1.77,2.32,.37,2.77],[6.38,1.49,.66,3.13],[10.98,2.41,.46,2.94],[15.48,1.48,.71,3.1],[19.74,1.32,.53,2.85],[23.98,1.69,.46,3.31],[27.21,1.32,.58,3.04]]],
  [corner+'-1',[[2.45,1.62,.45,3.18],[6.04,1.43,.46,3.02]]]
].map(([k,a])=>[k,a.map(([centre,width,depth,height])=>({centre,width,depth,height}))]))
export function ursulaCuts(id,edge){return portals.get(id+'-'+edge)}
const pi=Math.PI,S=[-1,1],ash='light',rock='stone',worn='dark'
const brass=0x987647,iron=0x302c29,shade=0x201c19,oxide=0x4a3028,glaze=0x403f3a
const pale=0xe6dcc7,cream=0xc8bca1,slate=0x343b40,chestnut=0x542c23,oak=0x793926
const view=(name,h)=>p=>[name,p.map((v,i)=>i%2?v*960/h:v)]
const nave=view('uc-church',1280),slope=view('uc-stairs',1439),harbour=view('uc-east',1383)
const panel=nave([562,971,626,975,637,1043,569,1038])
const carving=nave([500,462,599,493,627,622,491,568])
const transom=nave([535,800,619,820,629,929,549,916])
const windowIron=nave([259,721,329,737,330,939,250,929])
const flutes=nave([116,371,185,393,103,993,24,983])
const grille=harbour([94,368,134,362,129,402,85,410])
const latticeGate=slope([746,827,782,851,788,1137,747,1076])
const sash=slope([52,118,86,111,80,179,46,185])
const linen=slope([352,500,381,518,378,564,348,550])
const creamPanel=slope([28,209,71,213,65,281,25,276])
const shutter=slope([239,689,255,687,255,760,236,763])

export function ursulaChurch(w,face,id,edge,bays,piece){
  if(id!==church&&id!==convent&&id!==corner)return false
  const bar=(x,y,d,b,h,t,c,a=0)=>piece?piece(face,x,y,d,b,h,t,c,Math.min(b,h)<.094,a):face.box(x,y,d,b,h,t,c,a)
  const f={...face,w,bar,map:sheet(w,face),doors:ursulaCuts(id,edge)}
  const g=w.ground(591.805,224.2),top=id===church?g+13.62:id===corner||edge===0?5.84:6.63
  for(const bay of bays)bay.roof=top
  if((id===convent||id===corner)&&edge===0){
    // Bridge across the thin parapet skins where the courtyard's lower
    // scan would otherwise leave a deep empty pit behind the coping.
    const ring=district.lots.find(l=>l[0]===id)[3],[x,z]=ring[0]
    const shape=new T.Shape(ring.map(([a,b])=>new T.Vector2(a-x,z-b)))
    const slab=new T.ExtrudeGeometry(shape,{depth:.197,bevelEnabled:false}).rotateX(-pi/2)
    w.mesh(slab,rock,x,top-.746,z)
  }
  if(id===church&&edge===4)principal(f,g)
  else if(id===church&&(edge===3||edge===2)||id===corner&&edge===2)descent(f,id,edge,top)
  else if(id===convent&&edge===6)upper(f,top)
  else if(id===convent&&edge===0||id===corner&&edge===1)east(f,id===corner,top)
  else if(id===convent&&[2,3,4].includes(edge)||id===corner&&edge===0){
    // Only the open parts of the cloister elevations. Other returns are
    // entirely or partly embedded in the adjoining masonry.
    for(const {centre:x} of bays)if(id!==corner||x>2.4&&x<12.5)
      for(const y of [top-8.7,top-4.31])grate(f,x,y,1.02,1.86,false)
    band(f,f.L/2,top-.43,f.L,.22)
  }
  return true
}
function prism(f,x,y,d,pts,t,m){
  const path=new T.Shape(pts.map(p=>new T.Vector2(...p)))
  f.solid(x,y,d,new T.ExtrudeGeometry(path,{depth:t,bevelEnabled:false}),m)
}
function ring(f,x,y,d,r,t,m,n=30){
  f.solid(x,y,d,new T.TorusGeometry(r,t,6,n),m)
}
function bead(f,x,y,d,b,h,n,t,c){
  for(const s of S){
    f.bar(x+s*b/2,y,d,n,h+n,t,c)
    f.bar(x,y+s*h/2,d,b,n,t,c)
  }
}
function band(f,x,y,b,t){
  for(const [dy,h,a,m]of [[-.28,.126,.53,rock],[-.181,.066,.7,ash],[-.091,.117,.83,rock],[.008,.086,1,ash]])
    f.box(x,y+dy,t*a/2,b,h,t*a,m)
}
function bow(f,x,y,d,b,r,t,z,m){
  const p=new T.Shape()
  p.absellipse(0,0,b/2+t,r+t,0,pi,false,0)
  p.lineTo(-b/2,0);p.absellipse(0,0,b/2,r,pi,0,true,0)
  p.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(p,{curveSegments:13,depth:z,bevelEnabled:false}),m)
}
function fan(f,x,y,d,b,r,m){
  const p=new T.Shape()
  p.absellipse(0,0,b/2,r,0,pi,false,0);p.lineTo(b/2,0)
  f.solid(x,y,d,new T.ShapeGeometry(p,12),m)
}
function steps(f,x,y,b,n,rise,run,depth){
  const t=n*run
  for(let j=0;j<n;j++){
    // The innermost tread continues all the way under the door.
    const l=j===0?-depth:j*run,h=rise*(n-j),z=(j+1)*run
    f.box(x,y+h/2-.188,(l+z)/2,b+.066*j,h+.376,z-l,rock)
    f.box(x,y+h-.028,(l+z+.019)/2,b+.075*j+.04,.056,z-l+.024,ash)
  }
  f.w.block(...f.at(x,t/2),b+.075*n,t+.05,f.yaw)
  return y+n*rise
}
// Set a solid arch inside the rectangular cut so both its spandrels and
// the underside have real depth at oblique views.
function archedHead(f,x,y,b,r,depth){
  const path=new T.Shape()
  path.moveTo(-b/2,r+.021);path.lineTo(-b/2,0)
  path.absellipse(0,0,b/2,r,pi,0,true,0)
  path.lineTo(b/2,r+.021);path.closePath()
  f.solid(x,y,-depth,new T.ExtrudeGeometry(path,{depth:depth+.036,bevelEnabled:false,curveSegments:13}),rock)
}
function grid(f,x,y,d,b,h,r,c,spacing=.146){
  const n=Math.ceil(b/spacing)
  for(let i=0;i<=n;i++){
    const s=2*i/n-1,H=h+r*Math.sqrt(Math.max(0,1-s*s))
    f.bar(x+s*b*.5,y+H/2,d,.021,H,.025,c)
  }
  for(let a=.086;a<h+r;a+=.241){
    const len=a<h?b:b*Math.sqrt(1-((a-h)/r)**2)
    f.bar(x,y+a,d+.011,len,.021,.024,c)
  }
}
function diamond(f,x,y,d,b,h,step,c){
  for(const s of S)for(let i=-Math.floor((h+b)*.5/step);i<=(h+b)*.5/step;i++){
    const a=i*step,l=Math.max(-b/2,-h/2-a),r=Math.min(b/2,h/2-a)
    if(r-l>.02)f.bar(x+s*(r+l)/2,y+a+(r+l)/2,d+s*.008,Math.SQRT2*(r-l),.024,.024,c,s*pi/4)
  }
}
function grate(f,x,y,b,h,cross=true){
  f.bar(x,y+h/2,.037,b+.116,h+.101,.046,0x92795e)
  f.bar(x,y+h/2,.07,b,h,.045,shade)
  f.map(...grille,x,y,.098,b,h,{gain:[.32,.41,.43],sx:2,sy:2})
  if(cross)diamond(f,x,y+h/2,.123,b,h,.259,iron)
  else grid(f,x,y,.127,b,h,0,iron,.187)
  bead(f,x,y+h/2,.103,b+.124,h+.124,.139,.173,cream)
  bead(f,x,y+h/2,.178,b+.201,h+.2,.052,.056,0xbaa485)
  f.box(x,y-.109,.136,b+.402,.101,.273,rock)
}
function archlight(f,x,y,b,h,r,fancy=false){
  const a=y+h
  f.bar(x,y+h/2,.038,b,h,.034,shade)
  fan(f,x,a,.048,b,r,shade)
  f.map(...windowIron,x,y,.062,b,h,{gain:.68})
  grid(f,x,y,.103,b,h,r,iron,fancy?.147:.184)
  bow(f,x,a,.017,b,r,.159,.175,ash)
  for(const s of S){
    f.box(x+s*(b+.138)/2,y+h/2,.105,.151,h,.185,ash)
    if(!fancy)continue
    const q=x+s*(b/2+.154)
    f.box(q,y+h/2,.187,.155,h,.094,rock)
    f.box(q,a-.035,.241,.384,.164,.378,ash)
    f.box(q,a+.056,.232,.432,.057,.44,rock)
    f.box(q,a-.208,.196,.21,.194,.196,ash)
    ring(f,q,a-.269,.317,.083,.04,ash,12)
    if(s===1)bow(f,x,a,.179,b+.163,r+.081,.037,.081,rock)
    for(const [k,z]of [[.184,.094],[.367,.061]])ring(f,x+s*k,y-.172,.207,z,.036,ash,12)
  }
  f.box(x,y-.037,.141,b+.527,.099,.306,ash)
}
function lanternArch(f,x,y,b,r,d){
  bow(f,x,y,d,b,r,.024,.035,iron)
  for(let i=0;i<=12;i++){
    const a=i*pi/12,u=x+b/2*Math.cos(a),v=y+r*Math.sin(a)
    f.bar(u,v,d+.098,.027,.028,.189,iron)
    f.ball(u,v,d+.203,.034,.039,.045,0xe9ddbe,6)
  }
}
function chapelDoor(f,o,main){
  const {centre:x,width:b,height:h,depth:t}=o,g=f.grade(x)
  const y=steps(f,x,g,b+.279,main?4:3,main?.168:.176,main?.299:.219,t)
  const d=-t+.061,r=main?1.26:1.043,a=g+h-r,H=a-y
  archedHead(f,x,a,b,r,t)
  f.box(x,y+H/2,d-.024,b,H,.065,chestnut)
  fan(f,x,a,d+.007,b,r,chestnut)
  const p=b/2-.081,l=(H-.387)/4
  for(const s of S){
    const u=x+s*b/4
    f.map(...transom,u,a,d+.021,b/2,r,{mirror:s<0,sx:14,sy:5,outer:k=>Math.sqrt(1-(s<0?1-k:k)**2),gain:1.4})
    for(let j=0;j<4;j++){
      const v=y+.302+l*(j+.5)
      f.map(...panel,u,v-l*.48,d+.028,p,l*.96,{gain:1.34})
      bead(f,u,v,d+.036,p,l-.071,.067,.044,chestnut)
      bead(f,u,v,d+.057,p-.1,l-.171,.028,.022,oak)
      for(const q of S){
        const k=u+q*(p-.13)*.25
        const relief=new T.ConeGeometry(1,.058,4).rotateY(pi/4).rotateX(pi/2).scale((p-.204)*.243,(l-.2)*.425,1)
        f.solid(k,v,d+.042,relief,s*q<0?chestnut:0x653629)
      }
    }
    for(let j=0;j<6;j++)f.bar(u+p*(j-2.5)/6,y+.145,d+.024,p/6-.009,.286,.041,0x603228)
    f.bar(u-s*(p/2-.026),y+H*.5,d+.064,.057,H,.051,chestnut)
    f.ball(x+s*.105,y+1.06,d+.109,.052,.049,.056,brass)
    ring(f,x+s*.105,y+1.007,d+.121,.051,.011,brass,12)
    const q=x+s*(b+.18)/2
    f.box(q,g+(h-r)/2,.107,.212,h-r,.199,ash)
    f.box(q,a-.021,.143,.374,.129,.257,rock)
    f.box(q,a+.065,.149,.441,.062,.293,ash)
    f.box(q,a/2+y/2,-t*.469+s*.001,.213,H,t+.066,ash)
  }
  f.bar(x,a+r/2,d+.03,.091,r,.078,chestnut)
  for(const [v,k]of [[-.045,.123],[.043,.083],[.093,.057]])f.bar(x,a+v,d+.069,b,k,.083,oak)
  bow(f,x,a,.033,b,r,.204,.151,ash)
  bow(f,x,a,.119,b+.287,r+.143,.069,.112,rock)
  for(let k=0;k<13;k++){
    const angle=(k+.5)*pi/13,R=r+.318
    f.box(x+R*Math.cos(angle),a+R*Math.sin(angle),.128,k===6?.37:.239,k===6?.449:.247,.119,ash,angle-pi/2)
  }
  ring(f,x,a+r+.341,.241,.134,.056,rock,16)
  lanternArch(f,x,a+.072,b+.094,r+.065,.256)
}
function pedestal(f,x,y,b,t,h){
  f.box(x,y+h/2-.342,t/2,b,h+.684,t,rock)
  for(const [v,dy,k,m]of [[.063,.274,1.14,worn],[.252,.12,1.07,ash],[h-.088,.163,1.09,ash],[h+.026,.082,1.16,rock],[h+.105,.086,1.23,ash]])
    f.box(x,y+v,t*k/2,b*k,dy,t*k,m)
}
function pier(f,x,g,h,b,t){
  pedestal(f,x,g,b,t,1.762)
  f.box(x,g+(h+1.813)/2,t*.42,b*.908,h-1.813,t*.849,rock)
  f.box(x,g+(h+1.96)/2,t*.83,b*.682,h-2.013,t*.344,ash)
  f.map(...flutes,x,g+2.107,t*1.006,b*.64,h-2.583,{gain:1.46})
  for(const [v,dy,k] of [[-.31,.087,.952],[-.187,.113,1.02],[-.057,.183,1.08],[.108,.122,1.17],[.209,.076,1.25]])
    f.box(x,g+h+v,t*k/2,b*k,dy,t*k,ash)
  f.w.block(...f.at(x,t*.56),b*1.179,t*1.154,f.yaw)
}
function gable(f,x,y,b,h,d,t,open=false){
  const l=b/2,m=Math.hypot(l,h),a=Math.atan2(h,l)
  if(!open)prism(f,x,y,d,[[-l,0],[l,0],[0,h]],t,rock)
  for(const s of S){
    if(open)prism(f,x,y,d,[[s*l,0],[s*l*.5,0],[s*l*.5,h*.5]],t,ash)
    const k=open?.51:1
    for(const [dh,dy,q,mate] of [[0,.202,.074,rock],[.1,.073,.145,ash],[.171,.083,.2,rock]])
      f.box(x+s*l*(1-k*.5),y+h*k/2+dh,d+(t+q)/2,m*k+.052,dy,t+q,mate,-s*a)
  }
}
function oculus(f,x,y){
  const r=1.03
  f.solid(x,y,.055,new T.CircleGeometry(r+.04,48),shade)
  // Elliptical projection of the glass in the oblique photo, rectified
  // onto a circular plate behind a second layer of actual glazing bars.
  const disk=new T.CircleGeometry(r*.924,48),uv=disk.attributes.uv
  for(let j=0;j<uv.count;j++){
    const s=uv.getX(j)-.5,t=.5-uv.getY(j)
    uv.setXY(j,(498+s*95+t*26)/960,1-(329+s*52+t*97)/1280)
  }
  f.solid(x,y,.071,disk,'uc-church')
  for(const s of S){
    f.bar(x+s*.409,y+.267,.109,1.026,.047,.042,cream,s*.611)
    f.bar(x+s*.409,y-.267,.109,1.026,.047,.042,cream,-s*.611)
  }
  f.bar(x,y,.125,.071,2*r,.054,iron)
  for(const [a,t,d,m]of [[1.045,.128,.137,rock],[1.144,.065,.233,ash],[1.256,.072,.177,rock],[1.298,.042,.234,ash]])ring(f,x,y,d,a,t,m,48)
  // Short pigeon wires trace the inner lip in the reverse street view.
  for(let j=-16;j<=16;j++){
    const a=j*.061
    f.bar(x+.914*Math.sin(a),y-.914*Math.cos(a),.202,.011,.13,.011,0x7c7262,a)
  }
}
function crest(f,x,y){
  const d=.633
  prism(f,x,y,.139,[[-1.236,0],[-.784,.627],[-.642,1.414],[0,1.728],[.642,1.414],[.784,.627],[1.236,0]],.49,ash)
  f.map(...carving,x,y,d+.009,2.488,1.765,{sx:16,sy:9,gain:1.62,
    outer:u=>1-.1*Math.abs(2*u-1)-.88*Math.abs(2*u-1)**3,
    relief:(u,v)=>.113*Math.sin(pi*v)*Math.sin(pi*u)})
  for(const s of S){
    const p=x+.795*s
    ring(f,p,y+.33,.692,.237,.052,rock,18)
    ring(f,p+s*.021,y+.311,.701,.106,.037,ash,14)
    ring(f,x+.541*s,y+1.062,.687,.103,.038,ash,14)
    f.box(x+s*.612,y+1.341,.444,.393,.121,.773,ash)
    f.box(x+s*.618,y+1.44,.452,.477,.069,.871,rock)
    f.box(x+s*.546,y+1.569,.404,.563,.122,.712,rock,-s*.35)
    for(let i=0;i<5;i++){
      const h=i*.112
      f.ball(x+s*(.483+.21*h),y+.382+h,.747,.065,.098,.056,i%2?ash:rock,6)
    }
  }
  ring(f,x,y+1.09,.773,.236,.044,ash)
  f.box(x,y+1.791,.423,.168,.372,.246,rock)
  ring(f,x,y+2.039,.43,.322,.043,ash)
  for(let k=0;k<4;k++){
    const a=k*pi/2
    prism(f,x,y+2.039,.397,[[0,0],[-.15,.297],[0,.208],[.15,.297]].map(([v,h])=>[v*Math.cos(a)-h*Math.sin(a),h*Math.cos(a)+v*Math.sin(a)]),.107,ash)
  }
}
function principal(f,g){
  const x=f.L/2
  chapelDoor(f,f.doors[0],true)
  for(const s of S){
    const p=x+s*1.842,q=x+s*4.936
    pedestal(f,p,g,.91,.961,1.356)
    f.w.block(...f.at(p,.541),1.11,1.091,f.yaw)
    f.column(p,g+3.614,.567,.274,.341,4.104,ash,24)
    for(const [h,r,t]of [[1.49,.439,.114],[1.593,.39,.116],[1.694,.346,.058],[5.489,.317,.071],[5.595,.359,.127],[5.687,.386,.071]])
      f.column(p,g+h,.567,r,r,t,rock,24)
    for(const [v,r,b]of [[5.788,.84,.148],[5.906,.941,.088],[6.178,.78,.444],[6.454,1.007,.115]])f.box(p,g+v,.515,r,b,.975,ash)
    archlight(f,x+s*3.195,g+2.56,1.097,1.896,.575,true)
    pier(f,q,g,6.799,1.374,.422)
    f.box(q,g+7.449,.235,1.583,.907,.461,rock)
    band(f,q,g+8.11,1.962,.796)
    f.box(q,g+10.743,.106,1.579,5.28,.189,rock)
    f.box(q,g+10.659,.168,.667,5.06,.317,ash)
    band(f,q,g+13.55,1.958,.606)
  }
  f.box(x,g+6.132,.319,4.417,.717,.618,rock)
  band(f,x,g+6.018,4.36,.799)
  for(let i=-3;i<=3;i++){
    for(const k of [-1,0,1])f.box(x+i*.596+k*.076,g+6.246,.684,.048,.425,.092,ash)
    f.box(x+i*.596,g+6.542,.722,.32,.118,.231,rock)
    // The small soffit panels and drops are conspicuous directly below
    // the entablature when looking up from the church steps.
    f.box(x+i*.596,g+6.551,.79,.403,.05,.422,rock)
    for(const j of [-1,0,1])for(const k of [-1,0,1])
      f.bar(x+.596*i+.092*j,g+6.515,.812+.096*k,.044,.051,.043,cream)
    for(const j of [-1,0,1])f.bar(x+.596*i+.079*j,g+5.852,.743,.041,.085,.042,cream)
  }
  band(f,x,g+6.788,4.915,1.078)
  gable(f,x,g+6.812,4.805,1.212,.012,.674,true)
  crest(f,x,g+6.818)
  oculus(f,x,g+10.713)
  band(f,x,g+13.297,f.L,.407)
  gable(f,x,g+13.454,8.44,1.992,-.726,.945)
  for(let i=-15;i<=15;i++)f.box(x+.257*i,g+13.063,.328,.115,.086,.164,rock)
  // The small stone tablet is on the west side below the barred window.
  f.box(x+3.202,g+1.504,.058,.944,.419,.097,0xc7b8a3)
  const a=document.createElement('canvas');a.width=640;a.height=278
  const ctx=a.getContext('2d');ctx.fillStyle='#cfc5b4';ctx.fillRect(0,0,640,278)
  ctx.fillStyle='#514339';ctx.font='32px Georgia, serif';ctx.textAlign='center'
  ;['ST URSULA CHURCH','AND MONASTERY','NUNS OF THE ORDER OF MALTA'].forEach((l,j)=>ctx.fillText(l,320,82+j*65))
  const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  f.solid(x+3.202,g+1.504,.108,new T.PlaneGeometry(.919,.398),new T.MeshLambertMaterial({map}))
}
function descent(f,id,edge,top){
  const L=f.L
  if(id===church&&edge===3){
    const o=f.doors[0],x=o.centre,g=f.grade(x)
    chapelDoor(f,o,false)
    for(const s of S){
      const u=x+s*1.459
      pier(f,u,g,5.233,.588,.342)
      f.box(u,g+5.626,.172,.624,.433,.349,ash)
      f.box(u,g+5.846,.252,.764,.124,.481,rock)
    }
    band(f,x,g+5.522,3.554,.497)
    band(f,x,g+6.036,3.91,.612)
    bow(f,x,g+5.492,.024,3.594,1.16,.188,.497,rock)
    bow(f,x,g+5.492,.371,3.906,1.316,.114,.217,ash)
    bow(f,x,g+5.492,.401,4.082,1.404,.091,.247,worn)
    const {centre:u,width:b,height:h,depth:d}=f.doors[1]
    const a=f.grade(u),r=.631,H=h-r
    archedHead(f,u,a+H,b,r,d)
    f.box(u,a+H/2-.139,-d+.043,b,H+.284,.075,shade)
    fan(f,u,a+H,-d+.057,b,r,shade)
    f.map(...latticeGate,u,a-.173,-d+.09,b,H+.185,{gain:1.37})
    grid(f,u,a-.163,.058,b,H+.164,r,oxide,.072)
    bow(f,u,a+H,.021,b,r,.041,.052,oxide)
    for(const s of [-1,0,1])f.bar(u+s*b*.5,a+H/2-.04,.086,.037,H+.169,.044,iron)
    for(const v of [.176,1.032,1.986])f.bar(u,a+v,.089,b+.12,.048,.034,oxide)
    f.bar(u+.136,a+1.025,.149,.069,.097,.092,brass)
    for(const s of S)for(const v of [.349,1.41,1.973]){
      f.bar(u+s*(b/2+.052),a+v,.056,.134,.055,.067,oxide)
      f.column(u+s*b*.51,a+v,.096,.022,.022,.134,iron)
    }
    pier(f,L-.698,f.grade(L),6.429,1.115,.314)
    for(const q of [1.18,6.831,11.37])grate(f,q,top-3.52,.684,1.126)
    band(f,L/2,top-.729,L,.455)
  }else{
    const end=id===corner
    band(f,L/2,top-.934,L,.451)
    const small=end?[2.093,4.741,7.246,10.015,12.506,15.024]:[1.396,4.489,7.743,10.858]
    for(const [i,u]of small.entries()){
      const x=Math.min(L-.709,u)
      grate(f,x,top-4.365,.719,1.146)
      if(end||i%2===0)grate(f,x,top-7.017,.651,.862)
      if(end&&i<5)grate(f,x,top-10.881,.647,.78,i%2===0)
      if(end&&i<4){
        const y=f.grade(x)+.53
        f.box(x,y,.041,.852,1.04,.045,0x5a544c)
        for(let j=0;j<12;j++)f.bar(x,y-.435+j*.079,.08,.815,.054,.046,0xd4c4ab)
        bead(f,x,y,.103,.837,1.011,.053,.053,cream)
      }
    }
    if(end)cornerPost(f,.669,top)
    else{
      for(const u of [1.418,4.722,8.743,11.706])grate(f,u,f.grade(u)+2.17,.636,1.034,false)
      f.column(1.119,top-8.487,.102,.058,.058,17.31,0x675547)
    }
  }
}
function cornerPost(f,u,top){
  const base=f.grade(u)-.6,y=top-9.244
  f.box(u,(base+y)*.5,.132,1.311,y-base,.27,rock)
  f.box(u,(base+y)*.5-2.03,.158,1.239,y-base-3.94,.295,worn)
  f.box(u,base+1.086,.176,1.421,2.106,.348,rock)
  f.box(u,base+2.2,.19,1.424,.145,.392,ash)
  f.box(u,y+4.063,.156,1.219,8.274,.318,rock)
  band(f,u,y,1.539,.571)
  f.box(u,y-.461,.181,1.394,.327,.371,ash)
  f.box(u,y+7.574,.167,1.435,.381,.39,rock)
  band(f,u,top-.94,1.635,.76)
  f.w.block(...f.at(u,.192),1.417,.419,f.yaw)
}
function panelDoor(f,o,paint,type='fan'){
  const {centre:x,width:b,height:h,depth:d}=o,g=f.grade(x)
  const y=steps(f,x,g,b+.089,1,.149,.167,d)
  const a=g+h,r=type==='white'?.375:type==='fan'?.58:0,H=a-r-y,p=-d+.058
  f.box(x,y+H/2,p-.031,b,H,.079,paint)
  if(r){
    archedHead(f,x,a-r,b,r,d)
    bow(f,x,a-r,.018,b,r,.129,.099,type==='white'?pale:ash)
    fan(f,x,a-r,p+.017,b,r,type==='white'?paint:shade)
  }
  if(type==='roller'){
    for(let j=0;j<H-.04;j+=.116)f.bar(x,y+.053+j,p+.034,b-.04,.105,.047,paint)
    f.box(x,a-.044,.067,b+.31,.293,.207,cream)
  }else{
    for(const s of S){
      const q=x+s*b/4
      f.bar(q,y+H/2,p+.032,b*.5-.021,H,.063,paint)
      for(let i=0;i<5;i++)f.bar(q+(i-2)*b*.096,y+H/2,p+.074,b*.091,H-.168,.031,paint)
      f.bar(q,a-r-.044,p+.093,b*.491,.093,.051,paint)
      for(const v of [.241,H*.56,H-.176]){
        f.bar(q+s*.109,y+v,p+.101,b*.296,.041,.034,type==='white'?cream:iron)
        f.bar(q+s*(b*.25-.049),y+v,p+.116,.051,.073,.055,iron)
      }
      f.ball(x+s*.097,y+1.061,p+.131,.037,.038,.036,brass,6)
    }
    if(type==='fan')for(let k=-4;k<=4;k++)for(const s of S){
      const m=k*.235,c=(2*r/b)**2,A=c+1,D=A*r*r-c*m*m
      if(D<=0)continue
      const l=Math.max(-m,(-m-Math.sqrt(D))/A),t=(-m+Math.sqrt(D))/A
      if(t>l)f.bar(x+s*(l+t)/2,a-r+m+(l+t)/2,p+.053,.018,(t-l)*Math.SQRT2,.025,paint===slate?cream:iron,-s*pi/4)
    }
    if(type==='white')for(let i=-4;i<=4;i++){
      const s=i/5,H=r*Math.sqrt(1-s*s)
      f.bar(x+b*s/2,a-r+H*.5,p+.075,b*.094,H,.043,paint)
    }
  }
  for(const s of S)f.box(x+s*(b+.11)/2,g+(h-r)/2-.078,.064,.137,h-r+.232,.109,type==='white'?pale:ash)
  if(!r)band(f,x,a+.174,b+.396,.239)
  if(type==='formal')for(const s of S){
    f.box(x+s*(b/2+.201),g+h/2,.143,.242,h,.292,rock)
    f.box(x+s*(b/2+.219),a-.024,.222,.376,.284,.449,ash)
    ring(f,x+s*(b/2+.213),a-.139,.441,.133,.04,rock,16)
    f.box(x+s*(b/2+.385),g+1.343,.042,.166,.211,.074,cream)
  }
  if(type==='formal')band(f,x,a+.439,b+1.099,.603)
}
function sill(f,x,y,b,t,stone=true){
  f.box(x,y-.096,t/2,b,.203,t,stone?ash:rock)
  f.box(x,y-.198,t*.444,b-.064,.093,t*.881,rock)
  for(const s of S){
    const u=x+s*(b*.362)
    f.box(u,y-.381,t*.284,.241,.457,t*.562,rock)
    f.box(u,y-.288,t*.505,.361,.174,t*.846,ash)
    f.box(u,y-.509,t*.39,.238,.156,t*.481,ash,0,.579)
    ring(f,u,y-.343,t*.924,.09,.038,rock,12)
  }
}
function laundry(f,x,y,d,b,c){
  for(const s of S)f.bar(x+s*b*.5,y,d+.28,.039,.038,.664,c)
  for(const v of [.246,.573])f.bar(x,y,d+v,b,.011,.013,iron)
  const width=b*.609
  f.map(...linen,x,y-1.048,d+.583,width,1.055,{gain:1.149,sx:10,sy:4,relief:(u,v)=>.032*Math.sin(u*pi*7)+.097*(1-v)**2})
  for(let j=0;j<5;j++)f.bar(x+width*(j/4-.5),y+.017,d+.609,.021,.093,.025,cream)
}
function openBalcony(f,x,y,b,c,roof=false,wash=false){
  const t=.765
  sill(f,x,y,b,t)
  f.bar(x,y+1.049,.041,b*.651,2.134,.051,glaze)
  for(const s of S){
    f.map(...shutter,x+s*b*.158,y+.037,.079,b*.314,2.068,{gain:c===iron?.35:.976,mirror:s<0})
    f.bar(x+s*(b-.059)/2,y+.516,t/2,.049,.981,.051,c)
    for(let j=0;j<=6;j++)f.bar(x+s*(b-.061)/2,y+.504,t*j/6,.024,1.001,.023,c)
    f.bar(x+s*(b-.064)/2,y+1.009,t/2,.045,.039,t,c)
    if(roof)f.box(x+s*b*.38,y+2.11,.421,.041,.044,1.115,c,0,-.667)
  }
  for(let j=0;j<=16;j++)f.bar(x+(b-.079)*(j/16-.5),y+.485,t-.018,.022,.977,.025,c)
  for(const h of [.044,.962,1.018])f.bar(x,y+h,t-.019,b,h>1?.058:.027,.041,c)
  if(roof){
    f.box(x,y+2.531,.539,b+.26,.049,1.108,0x364138,0,.133)
    for(let j=0;j<=8;j++)f.box(x+(j/8-.5)*(b+.249),y+2.491,.529,.033,.046,1.104,iron,0,.133)
  }
  if(wash)laundry(f,x,y+1.023,t,b*.944,c)
}
function gallery(f,x,y,b,c,wash=false){
  const t=.861,p=b*.25,H=2.57
  sill(f,x,y,b+.079,t+.036)
  f.bar(x,y+.429,t/2,b,.842,t,c)
  f.bar(x,y+1.665,t*.487,b,1.648,t*.967,glaze)
  for(let j=0;j<4;j++){
    const u=x+(j-1.5)*p
    f.map(...creamPanel,u,y+.1,t+.011,p-.041,.616,{gain:c===cream?.84:1.12})
    f.map(...sash,u,y+.829,t+.015,p-.043,1.195,{gain:1.297,mirror:j%2===1})
    f.map(...sash,u,y+2.122,t+.014,p-.039,.363,{gain:.73})
    bead(f,u,y+.429,t+.026,p-.073,.604,.042,.027,c)
  }
  for(let j=0;j<=4;j++)f.bar(x+b*(j/4-.5),y+1.275,t+.034,.069,H,.066,c)
  for(const s of S){
    const u=x+s*(b/2+.007)
    f.map(...sash,u,y+.812,t*.497,t-.062,1.206,{side:s,gain:1.053})
    for(const j of [.031,.443,.842])f.bar(u,y+1.274,j,.061,H,.063,c)
  }
  for(const v of [.039,.755,.829,2.032,2.128,2.525])f.bar(x,y+v,t*.5,b+.139,.063,t+.171,c)
  f.box(x,y+H+.018,t*.5,b+.203,.087,t+.22,c)
  f.box(x,y+H+.094,t*.528,b+.28,.047,t+.28,iron,0,.055)
  for(let j=0;j<=16;j++)f.box(x+(j/16-.5)*(b+.257),y+H+.114,t*.528,.034,.027,t+.266,0x504737,0,.055)
  if(wash)laundry(f,x,y+1.233,t+.091,b*.958,c)
}
// St Ursula Street. The tall arched cloister lights share a springing
// course, even though individual thresholds rise almost three metres.
function upper(f,top){
  const L=f.L
  f.doors.forEach((o,i)=>panelDoor(f,o,[pale,chestnut,pale,pale,oxide,slate,slate][i],['white','formal','white','white','fan','fan','white'][i]))
  const ledge=top-5.18
  for(const [i,x] of [1.689,4.873,7.119,11.219,15.24,19.53,23.96,28.135].entries()){
    const b=i===0?1.317:i<2?.957:i<5?1.074:1.388
    const y=i===0?ledge-4.728:i===2?f.grade(x)+4.69:i===5?-4.706:i===6?-4.962:ledge-4.064
    const h=ledge-y-.669-b*.5
    archlight(f,x,y,b,h,b*.5)
    if(i===0)diamond(f,x,y+h/2,.137,b,h,.195,iron)
    if(i>0&&i!==2){
      for(const s of S)f.box(x+s*.892,ledge+1.908,.056,.115,3.787,.116,rock)
      f.box(x,ledge+3.783,.068,1.863,.114,.125,rock)
    }
  }
  for(const y of [-1.983,.075]){
    f.bar(3.394,y,.041,.357,.789,.04,0x675444)
    f.bar(3.383,y,.067,.273,.719,.031,0x4c4136)
  }
  band(f,L/2,ledge+.049,L,.192)
  band(f,L/2,top-1.086,L,.426)
  for(let i=0;i<51;i++)f.box((i+.5)*L/51,top-1.474,.159,.214,.191,.319,rock)
  for(const x of [5.311,17.197,26.436]){
    f.box(x,top-2.887,.082,.257,3.143,.164,rock)
    band(f,x,top-1.065,.538,.48)
  }
  const low=f.grade(19.53)+3.661
  openBalcony(f,19.53,low,2.013,iron,false,false)
  for(const s of S)f.bar(19.53+s*.927,low+1.041,1.107,.047,.044,.817,iron)
  gallery(f,23.96,f.grade(23.96)+3.714,2.343,pale,true)
  openBalcony(f,28.139,f.grade(28.139)+3.847,1.845,slate)
  for(const x of [.42,17.27,26.205]){
    const g=f.grade(x)
    f.column(x,(g+ledge)/2,.108,.042,.042,ledge-g,0x978673)
    for(let y=g+1;y<ledge;y+=2.15)f.bar(x,y,.114,.115,.056,.145,cream)
  }
}
function east(f,end,top){
  const L=f.L
  band(f,L/2,top-1.119,L,end?.496:.414)
  for(let i=0;i<L/.621-1;i++)f.box((i+.523)*.621,top-1.506,.131,.154,.214,.272,rock)
  band(f,L/2,top-6.194,L,.208)
  band(f,L/2,top-10.828,L,.147)
  if(end){
    cornerPost(f,L-.667,top)
    for(const x of [2.216,6.082,9.892]){
      grate(f,x,top-10.344,x===9.892?.852:1.387,x===9.892?1.167:2.533,x!==9.892)
    }
    for(const x of [1.214,9.953])for(const y of [top-5.603,top-3.393])grate(f,x,y,.662,.83)
    for(const x of [3.552,6.887])grate(f,x,top-5.544,1.322,2.838)
    f.doors.forEach((o,i)=>panelDoor(f,o,i?0xb5afa1:0xd8d1b9,'fan'))
    for(const x of [2.461,6.048]){
      const a=f.grade(x)+3.638
      if(x<4)openBalcony(f,x,a,2.584,pale)
      else grate(f,x,a+.142,1.342,2.003,false)
    }
    for(const x of [8.433,10.065]){
      const g=f.grade(x)
      grate(f,x,g+1.654,1.069,1.274,false)
      f.box(x,g+.631,.048,1.202,1.626,.093,rock)
    }
    f.box(.21,top-6.142,.119,.369,10.055,.241,rock)
    band(f,.263,top-1.019,.713,.57)
    return
  }
  // The change in bearing is the joint between the ochre gallery and
  // the covered balcony. The upper barred rooms straddle the lower flats.
  const stations=[1.77,6.38,10.98,15.48,19.74,23.98,27.21]
  f.doors.forEach((o,i)=>panelDoor(f,o,[pale,0xaf8654,pale,0x877465,cream,cream,0xaa905e][i],['roller','formal','roller','formal','fan','fan','formal'][i]))
  for(const [i,x]of stations.entries()){
    if(i!==1&&i!==5)grate(f,x,top-10.311,1.261,2.531)
    else grate(f,x,top-9.923,1.161,2.163)
    if(i===3||i===4){
      grate(f,x,top-5.539,1.249,2.641)
      bead(f,x,top-2.238,.122,1.387,.822,.117,.153,cream)
    }else{
      grate(f,x,top-3.446,.962,1.254)
      grate(f,x,top-5.632,.683,.961)
    }
  }
  const y=-13.444
  openBalcony(f,1.77,y,2.849,cream)
  gallery(f,1.77,y+2.981,2.373,0xc59a55)
  openBalcony(f,6.38,y+.651,2.297,iron,true)
  openBalcony(f,10.98,y+.672,2.691,cream)
  gallery(f,10.98,y+3.858,2.443,0xab8e72)
  for(const a of [y+.964,y+3.939])openBalcony(f,15.48,a,2.216,iron,true,a<y+2)
  openBalcony(f,19.74,y+4.637,1.882,pale,true,true)
  grate(f,19.74,y+1.637,.922,1.081,false)
  gallery(f,23.98,y+4.924,1.996,pale)
  openBalcony(f,23.98,y+1.852,2.137,cream)
  for(const x of [5.063,8.612,22.188]){
    const g=f.grade(x),k=top-1.509
    f.column(x,(g+k)*.5,.147,.061,.061,k-g,0x88745d)
    for(let j=g+.71;j<k;j+=2.87)f.bar(x,j,.106,.17,.057,.203,0x6a5847)
  }
  for(const x of [4.204,8.465,17.28,25.868]){
    const g=f.grade(x)
    f.bar(x,g+1.866,.054,.391,.482,.077,0xa89883)
    for(let j=0;j<6;j++)f.bar(x,g+1.719+j*.052,.098,.337,.012,.024,0x766956)
  }
  f.box(4.157,-6.009,.131,.541,19.139,.261,rock)
  band(f,4.157,top-6.13,.971,.457)
  band(f,4.157,top-1.087,.971,.511)
}
