import * as T from 'three'
import {arcadeDepth as setBack,reginaBays} from './reginaPlan.js'
import {annaFrame,annaWire} from './annaStreet.js'
import {surface,glass} from './storefront.js'
import {arc,crown} from './merchantsStone.js'

// The colonnade is real public space. Shop coordinates are measured on the
// inner line. A separate upper wall bridges the path from end to end.
const stone='stone',ivory='light',wear='dark',S=[-1,1],pi=Math.PI
const black=0x191a1b,iron=0x2d3230,blue=0x15233d,brass=0xad8a56,wood=0x603c28,
  soft=0xe5dfcf,steel=0x94938b,sand=0xd6c9ab,bottle=0x1c3e34,ivoryPaint=0xf3ecda
const lucia=q=>['repE-arch',683,1024,q],grate=q=>['repE-lights',723,1024,q]
// Turn proof is a native resolution extract from the 8,959px panorama.
const turn=q=>['repE-turn',8959,3111,q.map((v,i)=>v+(i%2?230:6600))]
const crystalStripe=lucia([484,432,562,353,561,428,483,488])
const granite=lucia([481,522,495,509,494,649,483,641])
const lintel=turn([636,708,660,730,673,812,648,799])
const worn=turn([433,1366,467,1351,468,1572,431,1591])
const pavement=grate([228,565,476,554,465,665,224,669])
const checker=grate([140,922,549,896,573,1004,121,1013])
const tile=grate([204,700,470,696,524,797,182,817])
const shutters=['sq-regina',660,468,[319,149,337,149,338,180,320,180]]
const brackets=turn([583,1022,627,1019,603,1089,563,1106])
const fleur=turn([851,947,870,944,877,972,860,977])
function rim(f,x,y,d,b,h,t,m){
  for(const s of S){
    f.bar(x+s*(b-t)/2,y,d,t,h,t,m)
    f.bar(x,y+s*(h-t)/2,d,b,t,t,m)
  }
}
function block(f,x,z,b,d){
  f.w.block(...f.at(x,z),b,d,f.yaw)
}
function sign(f,x,y,z,b,h,s,fg='#fbf0ce',bg=null,font='bold 1em Arial',outline=null){
  const c=document.createElement('canvas'),ctx=c.getContext('2d')
  c.width=Math.max(144,Math.min(960,Math.ceil(b*330)));c.height=Math.max(68,Math.min(256,Math.ceil(h*330)))
  if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height)}
  ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font=font.replace('1em',Math.floor(c.height*.79)+'px')
  const text=[s,c.width/2,c.height*.528,c.width*.953]
  if(outline){
    ctx.strokeStyle=outline;ctx.lineWidth=c.height*.061;ctx.lineJoin='round'
    ctx.strokeText?.(...text)
  }
  ctx.fillText(...text)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const m=new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.26,alphaTest:.367})
  m.name='Kingsway · '+s
  f.solid(x,y,z,new T.PlaneGeometry(b,h),m)
}
function bayOutline(f,x,y,z,b,r,depth,ceiling,col){
  // Only the spandrel above the curve is solid. The lower curve follows
  // the actual arch opening all the way through its substantial thickness.
  const p=new T.Shape()
  p.moveTo(-b/2,ceiling);p.lineTo(b/2,ceiling);p.lineTo(b/2,0)
  for(let i=1;i<=28;i++)p.lineTo(b/2*Math.cos(i*pi/28),r*Math.sin(i*pi/28))
  p.closePath()
  f.solid(x,y,z-depth/2,new T.ExtrudeGeometry(p,{depth,bevelEnabled:false}),col)
}
function sideFrame(f,at,dir){
  const yaw=f.yaw+dir*pi/2,w=f.w
  return {
    box(u,y,d,b,h,t,m){const [X,Z]=f.at(at+dir*d,-u);w.box(X,y,Z,b,h,t,m,yaw)},
    solid(u,y,d,g,m){f.solid(at+dir*d,y,-u,g.rotateY(yaw-f.yaw),m)}
  }
}
function lantern(f,u,y,d){
  f.column(u,y+.422,d,.018,.017,.77,iron,6)
  f.column(u,y+.115,d,.075,.246,.186,iron,6)
  f.column(u,y-.155,d,.199,.121,.379,0xf1d3a1,6)
  f.column(u,y-.376,d,.158,.046,.094,iron,6)
  f.ball(u,y-.474,d,.045,.068,.046,iron)
  for(let k=0;k<6;k++){
    const a=pi*k/3
    f.bar(u+.152*Math.cos(a),y-.156,d+.151*Math.sin(a),.028,.416,.028,iron)
  }
}
function vault(f,x,Y,width,groin){
  // Draw the soffit downwards. The two intersecting elliptical barrels at
  // the ends gather into four pointed corners. The middle cells are flat.
  const w=width/2,l=(setBack-.47)/2,n=groin?16:1
  const v=[],tri=[]
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
    const a=i*2/n-1,b=j*2/n-1
    const h=groin?Math.sqrt(Math.max(0,1-Math.min(a*a,b*b))):1
    v.push(a*w,2.098*h,-l*b)
    if(i<n&&j<n){
      const k=i*(n+1)+j,t=k+n+1
      tri.push(k,k+1,t,t,k+1,t+1)
    }
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3)).setIndex(tri)
  g.computeVertexNormals();f.solid(x,Y,-setBack+l,g,ivory)
  if(!groin){
    const span=width-.49,Z=-(setBack+.45)/2,dy=Y+2.058
    for(const s of S){
      f.box(x+s*span/2,dy,Z,.289,.28,2*l,palePaint)
      f.box(x,dy,Z+s*(l-.35),span,.238,.296,palePaint)
    }
  }
}
const palePaint=0xe2d9c5
function mainPiers(f,base){
  const start=.461,step=(f.L-.922)/8,spring=base+4.456
  for(let i=0;i<=8;i++){
    const u=start+i*step
    for(const [h,B,H,D,v,m]of [[.322,1.184,.933,1.345,-.226,wear],
      [.827,1.092,.117,1.241,-.243,ivory],[1.04,1.029,.323,1.179,-.24,stone],
      [2.875,.934,3.49,1.126,-.219,ivory],[4.442,1.075,.186,1.242,-.194,ivory]]){
      f.box(u,base+h,v,B,H,D,m)
    }
    f.box(u,base+5.65,-.237,.934,2.389,1.091,stone)
    surface(f,worn,u,base+1.21,.352,.801,3.015)
    block(f,u,-.226,1.17,1.336)
    const cross=sideFrame(f,u,1)
    if(i===0||i===8){
      // A full spanning arch at each mouth. The square’s last arch still
      // has its own exterior archivolt, piers and balcony in squares.js.
      bayOutline(cross,setBack*.5,spring,-.152,setBack-.083,2.047,.759,2.375,ivory)
      if(i===8)arc(cross,setBack*.5,spring,.337,setBack-.191,1.989,.177,.237,ivory)
    }else if(i===2||i===6||i===1||i===7){
      bayOutline(cross,setBack*.5,spring,-.03,setBack-.636,1.966,.352,2.298,palePaint)
      arc(cross,setBack*.5,spring,-.026,setBack-.696,1.891,.131,.404,ivory)
    }else{
      f.box(u,spring+1.871,-setBack*.5,.371,.643,setBack,ivory)
      for(const Z of [-.903,-setBack+.229]){
        f.box(u,spring+1.355,Z,.555,.539,.609,ivory)
        f.box(u,spring+1.625,Z,.718,.111,.724,ivory)
        for(let l=-2;l<=2;l++)f.box(u+l*.106,spring+1.334,Z+.31,.056,.359,.097,stone)
      }
    }
    if(i===8)break
    const x=u+step/2,hole=step-.931
    bayOutline(f,x,spring,-.237,hole,2.036,1.089,2.392,ivory)
    arc(f,x,spring,.347,hole-.027,2.019,.123,.32,stone,22)
    for(let k=0;k<=12;k++){
      const a=pi*k/12
      f.bar(x+Math.cos(a)*(hole/2+.061),spring+2.088*Math.sin(a),.512,.118,.013,.012,0x9e8766,a)
    }
    vault(f,x,spring,step+.019,i<2||i>5)
    if(i%2===0||i===7)lantern(f,x,spring+1.188,-setBack*.52)
  }
  // No long membrane across the passage. Only the horizontal floor above
  // the shops and the raised back of the upper building are continuous.
  f.box(f.L/2,base+6.791,-setBack/2,f.L,.364,setBack,stone)
  const rear=f.inset(setBack)
  for(const x of [.46,f.L-.408]){
    rear.box(x,base+2.211,.146,.664,4.833,.412,ivory)
    rear.box(x,base+4.433,.214,.769,.207,.506,stone)
  }
}
function baluster(f,x,y,z){
  for(const [v,r,q,h]of [[.093,.096,.104,.172],[.205,.064,.092,.097],[.365,.107,.059,.256],
    [.545,.054,.109,.121],[.681,.098,.049,.199],[.826,.113,.105,.098]])f.column(x,y+v,z,r,q,h,ivory,7)
}
function balcony(f,x,y,b){
  f.box(x,y-.122,.437,b+.131,.241,1.085,stone)
  f.box(x,y-.011,.463,b+.232,.103,1.129,ivory)
  for(const s of S){
    const u=x+s*(b/2-.265)
    for(let j=0;j<4;j++)f.box(u,y-.277-j*.131,.433-j*.077,.443-.043*j,.178,.954-j*.148,j===1?ivory:stone)
    surface(f,brackets,u,y-.821,.893,.334,.532)
    f.box(x+s*(b/2-.115),y+.442,.883,.215,.895,.245,ivory)
    f.box(x+s*(b/2-.115),y+.906,.443,.268,.147,1.011,stone)
    for(let j=0;j<2;j++)baluster(f,x+s*(b/2-.116),y,.219+j*.304)
  }
  f.box(x,y+.128,.88,b,.141,.234,stone)
  f.box(x,y+.911,.887,b+.066,.159,.272,ivory)
  for(let j=0;j<7;j++)baluster(f,x+(j-3)*(b-.698)/6,y,.882)
}
function upper(f,base,top){
  const roof=top+2.223,step=(f.L-.922)/8
  const len=f.L,first=base+6.902
  f.box(len/2,(first+roof)/2,-(setBack+.61)/2,len,roof-first,setBack-.61,stone)
  f.box(len/2,(top+roof)/2,-setBack-3.05,len,roof-top,6.101,stone)
  for(let j=0;j<8;j++){
    const x=.461+step*(j+.5),b=step+(j===0||j===7?.461:0)
    const X=x+(j===0?-.2305:j===7?.2305:0)
    let from=first
    for(const [i,dy]of [7.801,12.331].entries()){
      const y=base+dy,H=i?3.571:3.502,W=i?1.716:1.902
      f.box(X,(from+y)/2,-.286,b,y-from,.668,stone)
      for(const s of S){
        const edge=X+s*b/2,a=x+s*W/2
        f.box((a+edge)/2,y+H/2,-.284,Math.abs(a-edge),H,.665,stone)
        f.box(x+s*(W+.164)/2,y+H/2,.069,.168,H+.213,.206,ivory)
        f.bar(x+s*(W/2-.086),y+H/2,-.214,.061,H,.097,0x49483a)
      }
      f.bar(x,y+H*.5,-.41,W,H,.134,0x343531)
      surface(f,shutters,x,y,-.326,W,H)
      f.bar(x,y+H/2,-.261,.062,H,.072,0x53564d)
      for(let k=1;k<6;k++)f.bar(x,y+H*k/6,-.264,W,.036,.072,0x56594e)
      glass(f.w,f,x,y,-.19,W,H)
      f.box(x,y-.107,.082,W+.431,.167,.364,ivory)
      f.box(x,y+H+.154,.12,W+.505,.311,.277,ivory)
      f.box(x,y+H+.324,.146,W+.717,.108,.395,ivory)
      if(!i||j===2||j===5)balcony(f,x,y-.124,i?2.349:2.818)
      else for(const s of S)surface(f,lintel,x+s*(W/2+.021),y-.122,.281,.155,.227)
      from=y+H
    }
    f.box(X,(from+roof)/2,-.284,b,roof-from,.665,stone)
  }
  for(const x of [.518,5.417,len-5.417,len-.518]){
    f.box(x,base+11.631,.123,.681,9.644,.342,stone)
    for(const [dy,b,h]of [[6.978,.904,.283],[7.236,.794,.158],[16.241,.842,.137],[16.717,1.113,.267]])
      f.box(x,base+dy,.176,b,h,.422,ivory)
    for(const s of S){
      f.ball(x+s*.277,base+16.457,.288,.211,.235,.208,stone)
      surface(f,fleur,x+s*.277,base+16.229,.472,.363,.441)
    }
  }
  for(const h of [base+6.789,base+7.035,top-.51,top-.186])f.box(len/2,h,.124,len+.244,.158,.384,ivory)
  for(let i=0;i<88;i++)f.box((i+.5)*len/88,top-.354,.189,.212,.153,.273,stone)
  crown(f,0,len,roof,.367)
  for(let j=0;j<8;j++)f.box(.461+step*(j+.5),top+.798,.073,step-.588,1.191,.152,ivory)
}

// Terrazzo and square glass pavement lights, laid to the local slope. All
// four corners of each plate meet their neighbours and the terrain.
function flag(f,x,z,b,d,material,a){
  const horizontal={solid:(u,h,v,g,m)=>{
    g.rotateX(-pi/2)
    const p=g.attributes.position
    for(let j=0;j<p.count;j++){
      const y=f.w.ground(...f.at(x+p.getX(j),z+p.getZ(j)))
      p.setY(j,y+a)
    }
    g.computeVertexNormals()
    f.solid(x,0,z,g,m)
  }}
  surface(horizontal,material,0,0,0,b,d)
}
function terrazzo(f){
  const p=reginaBays
  for(let i=0;i<16;i++){
    const width=f.L/16
    flag(f,(i+.5)*width,-(setBack+.097)/2,width+.006,setBack-.087,pavement,.024)
  }
  for(const k of [1,3,4,5,6,7,8]){
    const [x]=p[k]
    for(const s of S)for(let j=0;j<2;j++){
      const X=x+s*.57,Z=-setBack+.765+1.198*j,Y=f.w.ground(...f.at(X,Z))
      const ironPlate=j===1&&(k===3||k===5||k===6||k===8&&s<0)
      flag(f,X,Z,.927,.979,ironPlate?checker:tile,.034)
      for(const t of S){
        f.bar(X+t*.467,Y+.034,Z,.018,.017,.979,0x756955,0,.019)
        f.bar(X,Y+.034-t*.011,Z+t*.491,.957,.017,.018,0x756955)
      }
    }
  }
}
function shopFrame(f,[x,b,d,h,name]){
  const y=f.grade(x),timber=name==='borg'||name==='bar',arched=['crystal','swan','case','kingsway'].includes(name)
  f.box(x,y+.042,-d/2,b,.074,d+.117,'paving')
  f.bar(x,y+h/2,-d+.035,b,h,.064,timber?0x523929:0x393732)
  f.bar(x,y+h-.061,-d/2,b,.112,d,0x4d4438)
  for(const s of S){
    f.bar(x+s*(b/2-.031),y+h/2,-d/2,.053,h,d,timber?0x664a36:soft)
    f.box(x+s*(b/2+.099),y+h*.5,.046,.195,h,.147,ivory)
  }
  const transom=arched?h-1.492:h-1.271
  // No cross-bar at head height. In the photographed shop the shelf of
  // the transom sits just above the doors, below the deep upper lights.
  f.bar(x,y+transom,-.111,b,.122,.24,timber?wood:iron)
  if(arched){
    const rise=h-transom
    bayOutline(f,x,y+transom,-.386,b,rise,.868,rise+.086,ivory)
    arc(f,x,y+transom,-.099,b-.102,rise-.06,.075,.169,iron)
    arc(f,x,y+transom,.094,b,rise,.132,.181,ivory)
    f.bar(x,y+transom+rise/2,-.603,b,rise,.136,0x332e28)
    for(let j=-3;j<=3;j++){
      const H=rise*Math.sqrt(1-(j/4)**2)
      f.bar(x+b*j/8,y+transom+H/2,-.181,.046,H,.049,iron)
    }
  }else{
    f.bar(x,y+transom+.654,-.236,b,1.263,.095,0x292621)
    for(const s of S)f.bar(x+s*b*.25,y+transom+.641,-.131,.047,1.171,.06,greyWood)
  }
  for(const s of S)f.bar(x+s*(b/2-.063),y+transom/2,-.076,.102,transom,.152,timber?wood:iron)
  for(let j=0;j<4;j++)f.column(x+b*((j+.5)/4-.5),y+transom-.214,-d*.598,.062,.085,.084,0xffe5b5)
}
const greyWood=0x464138
function smallList(f,x,y,d,b,h,groups=3){
  f.bar(x,y+h/2,d,b,h,.059,0x242324)
  for(let j=0;j<groups;j++){
    const Y=y+h-(j+.197)*h/groups
    f.bar(x-b*.214,Y,d+.035,b*.407,.021,.014,j===1?0xb58559:0xe9dbc8)
    for(let i=0;i<6;i++){
      const w=b*(.42+((i*3+j*2)%5)*.06)
      f.bar(x-b*.423+w*.5,Y-(i+1.4)*h/groups*.102,d+.038,w,.011,.019,sand)
      f.bar(x+b*.386,Y-(i+1.4)*h/groups*.102,d+.036,b*.117,.012,.016,soft)
    }
  }
}
function pot(f,u,z,h){
  const y=f.w.ground(...f.at(u,z))+.019
  f.column(u,y+.194,z,.21,.159,.39,0x383d38)
  f.column(u,y+.383,z,.227,.217,.062,0x242825)
  f.column(u,y+.391,z,.199,.198,.036,0x382820)
  for(let k=0;k<11;k++){
    const p=2.398*k,r=.156+(k%3)*.053,v=.45+(h-.45)*(.67+(k%4)*.105)
    const a=u+r*Math.cos(p),b=z+r*Math.sin(p)
    annaWire(f,[[u,y+.382,z],[u+(a-u)*.588,y+v*.772,z+(b-z)*.655],[a,y+v,b]],.013,bottle,5)
    f.ball(a,y+v,b,.061,.169,.069,[bottle,0x557647,0x355335][k%3],6)
  }
  block(f,u,z,.416,.415)
}
function sweets(f,[x,b,d,h,name]){
  const y=f.grade(x),tea=name==='yole'
  const lit=tea?0x7cd9ca:0x88a741
  f.bar(x,y+.468,-d*.609,b-.42,.781,.664,tea?lit:0xdecead)
  f.bar(x,y+.919,-d*.606,b-.288,.114,.733,0xe7dfc6)
  f.bar(x,y+.184,-d*.455,b-.371,.112,.061,0xb6a575)
  if(tea){
    // A new pale timber interior replaced the 2024 iron grille, while
    // the green marble reveals and existing pavement lights survive.
    f.bar(x,y+3.324,.049,b,.966,.18,0x3e3229)
    for(let i=0;i<43;i++)f.bar(x+b*((i+.5)/43-.5),y+3.318,.15,.025,.93,.051,0x181a19)
    for(const s of S){
      surface(f,granite,x+s*b/2,y+.004,.136,.183,3.85)
      f.bar(x+s*(b/2-.169),y+1.361,-.149,.054,2.648,.082,black)
    }
    sign(f,x-.159,y+3.295,.184,1.285,.535,'yolé','#8ce9ea',null,'bold 1em Arial')
    f.bar(x+.694,y+3.303,.179,.342,.362,.081,0xecfbf5)
    f.bar(x,y+1.72,-d+.123,b,3.234,.102,0xc59968)
    for(let i=0;i<38;i++)f.bar(x+((i+.5)/38-.5)*b,y+1.684,-d+.187,.018,3.145,.014,0x936c47)
    for(let i=-1;i<=1;i++){
      const u=x+i*.526
      f.bar(u,y+1.994,-d+.259,.496,.804,.051,0x203336)
      f.bar(u,y+1.994,-d+.297,.459,.746,.028,i===1?0x939fdd:0x70c8d7)
      f.column(u,y+1.917,-d+.36,.083,.054,.163,0xf4edc5)
      f.ball(u,y+2.005,-d+.36,.078,.063,.062,i===1?0xd18d7c:0xa8dcaa)
      for(let j=0;j<4;j++)f.bar(u,y+2.251-j*.039,-d+.335,.22+(j%3)*.048,.009,.017,creamTint)
    }
    for(let i=0;i<6;i++){
      const U=x+.666+Math.cos(i*1.76)*.333
      f.column(U,y+1.035,-1.6+(i%2)*.224,.051,.038,.109,0x8fdcd5,9)
    }
    f.bar(x-.622,y+1.112,-d*.619,.366,.242,.084,creamTint,0,-.18)
    glass(f.w,f,x,y+.129,-.189,b-.29,2.663)
    f.bar(x-1.321,y+3.982,.146,.173,.219,.116,0x972721)
  }else{
    f.bar(x,y+3.335,.078,b+.03,1.362,.253,0x242326)
    f.bar(x,y+4.142,.081,b+.09,.211,.141,sand)
    sign(f,x,y+4.141,.171,2.288,.237,'PEARL’S GOWNS','#91252f')
    // Two-colour applied wordmark with the suspended orange rings.
    for(const [v,b,label,fg]of [[-.642,.729,'Dr','#72b34b'],[.379,1.521,'Juice','#ae2849']]){
      sign(f,x+v,y+3.327,.231,b,.673,label,fg,null,'bold 1em Arial','#fffef6')
    }
    for(const r of [.098,.198,.306])f.solid(x+.491,y+3.734,.231,new T.TorusGeometry(r,.021,5,20).scale(1,.436,1),0xe88827)
    for(const s of S){
      const u=x+s*(b/2-.168)
      f.bar(u,y+1.418,.052,.348,2.688,.198,iron)
      for(const h of [1.269,1.807]){
        f.bar(u,y+h,.177,.308,.431,.026,h>1.4?0xfde4ab:0xd8e3d4)
        f.ball(u,y+h,.201,.087,.122,.024,0xe4523b)
      }
    }
    smallList(f,x+b/2+.551,y+.621,.139,.774,2.599,5)
    smallList(f,x+.122,y+1.781,-d+.101,2.457,.676,2)
    f.bar(x+.683,y+.764,-1.416,1.041,1.317,.476,0x322d29)
    for(let j=0;j<4;j++){
      f.bar(x+.683,y+.421+j*.264,-1.362,.979,.033,.485,soft)
      for(let i=0;i<5;i++){
        const X=x+.289+i*.189
        f.bar(X,y+.554+j*.264,-1.293,.148,.206,.084,[0x6a8054,0xc48043,0xb8975e,0xd8c7a6][(i+j)%4])
        f.bar(X,y+.542+j*.264,-1.236,.127,.094,.022,creamTint)
      }
    }
    glass(f.w,f,x+.683,y+.294,-1.128,1.063,1.188)
    for(const s of S)for(let i=0;i<4;i++){
      const X=x+.841+s*.117,H=y+1.548+.074*i
      f.column(X,H,-1.498,.083,.061,.155,0xbecd52,8)
    }
    for(const s of S)f.column(x-.641+.111*s,y+1.105,-1.279,.103,.079,.308,soft)
    pot(f,x+b/2+.481,.392,1.051)
    f.column(x-1.649,y+.392,.423,.193,.172,.757,steel)
    f.column(x-1.649,y+.793,.423,.157,.21,.084,iron)
    block(f,x-1.649,.423,.395,.405)
  }
}
const creamTint=0xf3e9da
function jewellery(f,[x,b,d,h,name]){
  const y=f.grade(x)
  for(const s of S){
    surface(f,granite,x+s*b*.488,y+.061,.126,.134,3.758)
    f.bar(x+s*b*.41,y+1.665,-.117,.043,3.291,.065,steel)
  }
  f.bar(x,y+3.621,.094,b,.681,.18,0x20211f)
  for(let k=0;k<27;k++)f.bar(x+((k+.5)/27-.5)*b,y+3.621,.212,.022,.673,.074,k%3?steel:0x635747)
  if(name==='swan'){
    surface(f,crystalStripe,x,y+3.343,.256,b-.084,.541)
    f.bar(x,y+3.218,.163,b-.047,.056,.313,steel)
  }else{
    f.bar(x,y+3.633,.239,b,.21,.032,black)
    for(const s of S)f.bar(x+s*.623,y+3.633,.271,.916,.029,.021,steel)
  }
  f.bar(x,y+.493,-d*.58,b-.449,.826,.515,0x3a4446)
  f.bar(x,y+.944,-d*.58,b-.387,.064,.566,0xe1d6b3)
  f.bar(x,y+1.747,-d+.105,b-.324,1.867,.066,0x7e847d)
  surface(f,'jeweller',x,y+1.271,-d+.183,b-.387,1.326)
  for(let i=-3;i<=3;i++){
    const u=x+i*.363,Y=y+1.009+.078*(i%2===0)
    f.bar(u,(Y+y+.952)/2,-d*.58,.289,Y-y-.915,.216,0xb3b0a5)
    f.ball(u,Y+.093,-d*.58,.1,.136,.053,soft,7)
    annaWire(f,[[u-.086,Y+.171,-d*.58+.027],[u,Y+.052,-d*.58+.077],[u+.086,Y+.171,-d*.58+.027]],.007,steel,7)
    f.ball(u,Y+.05,-d*.58+.077,.015,.022,.011,0x8dd4db)
  }
  glass(f.w,f,x,y+.031,-.044,b-.113,3.231)
}
function formal(f,[x,b,d,h,name]){
  const y=f.grade(x)
  if(name==='office'){
    // A separate gated entry above the green paving lights. The documents
    // and later views identify the block, but not a current office list.
    const z=-.516
    f.bar(x,y+1.712,z-.097,b,3.255,.126,0x574f44)
    for(let i=-2;i<=2;i++)f.bar(x+i*b/4,y+1.527,z,.051,3.016,.059,iron)
    for(let i=0;i<4;i++){
      const u=x+(i-1.5)*b/4
      f.bar(u,y+.237,z,b/4,.321,.067,iron)
      for(let j=0;j<4;j++){
        const Y=y+.701+j*.63
        for(const s of S)annaWire(f,[[u,Y+.281,z],[u+s*.144,Y+.187,z],[u+s*.155,Y-.139,z],[u,Y-.276,z]],.014,iron,7)
      }
    }
    f.bar(x,y+3.164,.014,b,.475,.168,0x393429)
    sign(f,x,y+3.167,.11,b-.24,.264,'KINGSWAY PALACE','#e1d1af',null,'1em Georgia')
  }else{
    for(const s of S){
      f.bar(x+s*(b*.5-.091),y+1.621,.004,.104,3.29,.166,wood)
      f.bar(x+s*.346,y+1.483,-.052,.057,2.818,.073,wood)
    }
    f.bar(x,y+3.16,.109,b,.596,.252,0x493429)
    sign(f,x,y+3.193,.245,b-.447,.315,'COST. BORG','#f1e2b5',null,'1em Georgia')
    f.bar(x,y+.286,-.751,b-.117,.496,1.021,0x4d3228)
    surface(f,'fashion',x,y+.455,-d+.085,b-.144,2.246)
    for(let i=-2;i<=2;i++){
      const u=x+i*.469
      f.bar(u,y+.925,-1.06,.314,.732,.151,i%2?0x4e4e49:0x232d34)
      for(const s of S)f.bar(u+s*.101,y+1.139,-.969,.061,.324,.063,0xbea682,-s*.299)
    }
    glass(f.w,f,x,y+.17,-.136,b-.177,2.702)
  }
}
function cafeBay(f,[x,b,d,h,name]){
  const y=f.grade(x),main=name==='kingsway',edge=name==='case'
  const n=edge?4:6
  for(let i=0;i<n;i++){
    const u=x+(i-(n-1)/2)*b/n
    f.bar(u,y+1.638,-d+.122,b/n-.031,3.083,.097,0x463027)
    if(!edge)for(let j=0;j<4;j++){
      const Y=y+.862+j*.441
      f.bar(u,Y,-d+.249,b/n,.043,.213,brass)
      for(let k=0;k<4;k++){
        const U=u+((k+.5)/4-.5)*b/n,H=.166+((i+j+k)%4)*.035
        f.bar(U,Y+H/2,-d+.269,.071,H,.078,[bottle,0x8e572a,0x98784e,0x373c36][(i+k+j)%4])
        f.bar(U,Y+H+.036,-d+.269,.033,.088,.044,0xc6a36f)
        f.bar(U,Y+H*.505,-d+.221,.062,.062,.021,soft)
      }
    }
  }
  for(const s of S)f.bar(x+s*(b/2-.084),y+1.676,.041,.118,3.255,.196,blue)
  f.bar(x,y+3.127,.046,b,.65,.195,blue)
  rim(f,x,y+3.134,.154,b-.121,.526,.018,brass)
  if(main){
    sign(f,x,y+3.124,.167,2.333,.321,'K I N G S W A Y','#e8d1a1',null,'1em Georgia')
    for(const s of S)f.bar(x+s*.902,y+1.414,-.193,.056,2.755,.079,brass)
    f.bar(x,y+.541,-1.884,b-.338,.941,.742,blue)
    f.bar(x,y+1.068,-1.793,b-.285,.094,.901,0xe4d9c3)
    for(let i=0;i<4;i++){
      const u=x+((i+.5)/4-.5)*(b-.325)
      rim(f,u,y+.568,-1.496,.794,.721,.021,brass)
      f.column(u,y+2.363,-.68,.017,.013,.845,brass)
      f.ball(u,y+1.902,-.68,.101,.099,.1,0xffedbf)
    }
  }else if(edge){
    f.bar(x,y+1.335,-.9,b-.092,2.612,.185,0x746452)
    for(const s of S){
      const X=x+s*.688
      f.bar(X,y+1.451,-.177,.103,2.796,.117,brass)
      f.bar(X,y+1.46,-.619,.416,.076,.428,black)
    }
    glass(f.w,f,x,y+.096,-.15,b,2.658)
    f.bar(x,y+.282,-.085,b,.525,.118,blue)
  }else{
    f.bar(x,y+.585,-.846,b-.113,.994,.529,blue)
    f.bar(x,y+1.128,-.838,b,.116,.679,soft)
    rim(f,x,y+.583,-.572,b-.31,.687,.018,brass)
    smallList(f,x,y+1.56,-d+.472,1.354,1.206)
  }
}
function seating(f,x,inside){
  const d=inside?.778:3.701,y=f.w.ground(...f.at(x,d))+.031
  f.column(x,y+.368,d,.036,.041,.717,iron)
  f.column(x,y+.064,d,.213,.269,.069,black)
  f.column(x,y+.758,d,.351,.353,.062,brass,14)
  f.column(x,y+.792,d,.341,.343,.02,0xe9dfce,14)
  for(const s of S){
    const X=x+s*.548
    for(const k of S)for(const l of S)f.bar(X+k*.138,y+.24,d+l*.151,.028,.467,.028,iron,k*.063,l*.068)
    f.bar(X,y+.467,d,.401,.069,.437,0x202430)
    f.bar(X+s*.193,y+.721,d,.047,.471,.432,0x263145,-s*.107)
    f.column(x+s*.148,y+.861,d+s*.081,.059,.049,.122,soft,8)
  }
  block(f,x,d,1.574,.711)
}
function bench(f,u,z,b){
  const y=f.w.ground(...f.at(u,z))+.033
  for(let j=0;j<7;j++)f.bar(u,y+.454,z+(j-3)*.063,b,.051,.052,j%2?0x7d5030:wood)
  for(const s of S){
    const x=u+s*(b/2-.281)
    for(const t of S)f.bar(x,y+.244,z+t*.154,.039,.38,.039,iron)
    for(const dy of [.06,.414])f.bar(x,y+dy,z,.049,.047,.389,iron)
  }
  block(f,u,z,b,.446)
}
function squareEnd(f){
  const u=1.398,z=-.274,y=f.w.ground(...f.at(u,z))+.043
  // The cabinet partly shields the pier, not the walking aisle. Its
  // display is segmented into individually framed shelves and cases.
  f.bar(u,y+1.266,z,.917,2.476,.624,0x3f3d36)
  f.bar(u,y+1.414,z+.34,.784,1.779,.054,0x282a2c)
  for(let j=0;j<4;j++){
    const Y=y+.603+j*.409
    f.bar(u,Y,z+.379,.789,.029,.101,steel)
    for(let k=0;k<5;k++){
      const X=u+(k-2)*.146
      f.bar(X,Y+.144,z+.377,.123,.237,.064,[0x735d3a,blue,0x7a2631,0x2d6d77][(3*j+k)%4])
      f.bar(X,Y+.121,z+.415,.09,.052,.016,soft)
    }
  }
  f.bar(u,y+.367,z+.369,.728,.086,.105,iron)
  block(f,u,z,.917,.73)
  for(const s of S){
    f.column(.674,y+.421,.929+s*.239,.196,.183,.839,black,10)
    f.column(.674,y+.842,.929+s*.239,.194,.216,.066,iron,10)
  }
  block(f,.674,.929,.452,.931)
}
function fittings(f){
  bench(f,5.664,-1.201,2.024)
  bench(f,26.154,-1.188,2.447)
  bench(f,35.195,-1.182,1.933)
  squareEnd(f)
  const rear=annaFrame(f.w,f.inset(setBack))
  for(const row of reginaBays){
    shopFrame(rear,row)
    if(['crystal','swan'].includes(row[4]))jewellery(rear,row)
    else if(['yole','juice'].includes(row[4]))sweets(rear,row)
    else if(['borg','office'].includes(row[4]))formal(rear,row)
    else cafeBay(rear,row)
  }
  for(const x of [3.451,5.555,10.722,12.887])seating(rear,x,true)
  for(const x of [8.052,12.735])seating(rear,x,false)
  for(const x of [6.831,14.291])pot(rear,x,.486,1.152)
  pot(rear,9.852,3.715,1.17)
  smallList(rear,10.542,rear.grade(10.542)+1.302,.134,.63,.899)
  // Tall freestanding silver patio heater against the wall, as in the
  // open-air café view. The inner end remains clear to the shop thresholds.
  const x=6.345,Y=rear.grade(x)
  rear.column(x,Y+.489,.687,.217,.282,.911,0x7d7b73)
  rear.column(x,Y+1.484,.687,.087,.186,1.181,steel)
  rear.column(x,Y+2.079,.687,.273,.366,.069,greyWood)
  block(rear,x,.687,.5,.496)
  for(const t of [22.31,27.511]){
    const y=rear.grade(t)
    annaWire(rear,[[t-1.72,y+4.548,.157],[t-1.62,y+4.732,.261],[t,y+4.772,.292],[t+1.66,y+4.813,.123]],.013,iron)
  }
  rear.finish()
}
export function republicEast(w,face,top=15.557){
  const f=annaFrame(w,face),base=f.grade(3)
  mainPiers(f,base)
  upper(f,base,top)
  terrazzo(f)
  fittings(f)
  f.finish()
}
