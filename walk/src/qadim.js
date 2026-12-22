import * as T from 'three'

// Triq l-Isptar, just before the one-way road reaches Republic Street.
// The platform point (852.31, 4.04) is in the lane. Match its station
// along the street and put the pole beside the alighting pavement.
const z=4.04, westWall=848.4+(z-1.2)*4.8/98.63, x=westWall+1.12
const yaw=Math.atan2(2.6,105.05),side=yaw+Math.PI/2
const stopList=[
  ['3651','Qadim'],['2393','Fossa'],['2394','Gendus'],['2395','Marsamxett'],
  ['2397','Mandragg'],['3649','Arcisqof'],['3648','Kristofru'],['2370','Fossa'],
  ['2371','Iermu'],['2372','Imgerbeb'],['3668','Kavallieri'],['2816','Barrakka'],
  ['2817','Liesse'],['2375','Kurcifiss'],['2439','Polyclinic'],['6182','Boffa'],['3018','Valletta']
]

// Both direction plates and the narrow case insert use a single texture.
// Repaint the symbols and legends at run time. The face next to the pole
// changes on the reverse. The bus, name and number must read normally.
function panels(){
  const c=document.createElement('canvas');c.width=1024;c.height=1024
  const k=c.getContext('2d'),ink='#152432',white='#f4f5f2',amber='#e4a96c'
  const rect=(x,y,b,h,m)=>{k.fillStyle=m;k.fillRect(x,y,b,h)}
  const disc=(x,y,r,m)=>{k.beginPath();k.arc(x,y,r,0,Math.PI*2);k.fillStyle=m;k.fill()}
  const text=(txt,x,y,size,b,m=ink,align='center',weight=600)=>{
    k.fillStyle=m;k.font=weight+' '+size+'px Arial, sans-serif'
    k.textBaseline='middle';k.textAlign=align;k.fillText(txt,x,y,b)
  }
  rect(0,0,1024,1024,white)
  for(let face=0;face<2;face++){
    const a=face*398+3
    // Dark side silhouette, four windows, passenger door and low wheel arches.
    k.beginPath();k.moveTo(a+94,88);k.lineTo(a+94,30)
    k.quadraticCurveTo(a+94,21,a+104,21);k.lineTo(a+269,21)
    k.quadraticCurveTo(a+302,21,a+302,47);k.lineTo(a+302,78)
    k.lineTo(a+269,88);k.closePath();k.fillStyle='#334752';k.fill()
    rect(a+103,30,16,52,white)
    for(let j=0;j<4;j++)rect(a+125+j*42,30,37,25,white)
    for(const u of [141,246]){
      disc(a+u,86,15,white);disc(a+u,86,11,ink);disc(a+u,86,4,'#a8b7b9')
    }
    text('BUS STOP',a+196,138,56,356,ink,'center',700)
    for(const v of [180,261,344])rect(a,v,392,2,'#aab1b1')
    text('Il-Belt Valletta',a+196,222,47,366)
    text('Qadim',a+196,304,52,361)
    rect(a+6,353,94,94,amber)
    text('133',a+53,385,39,82,'#372a22','center',700)
    text('Il-Belt',a+53,414,16,79)
    text('Valletta',a+53,432,16,79)
    rect(a,562,392,43,'#33434b')
    rect(a+(face?103:4),567,285,33,'#eeefea')
    text('3651',a+(face?52:341),586,36,94,white)
  }
  // A compact route diagram replaces the time columns. No simulated
  // departure times or claims of live information are shown.
  rect(800,0,224,1024,'#eceee9')
  rect(800,0,224,69,'#47994f')
  text('Qadim',813,34,31,131,white,'left',700)
  text('3651',1010,35,21,63,white,'right')
  rect(811,80,202,34,amber)
  text('133',817,98,24,43,ink,'left',700)
  text('Il-Belt Valletta',1004,98,18,139,ink,'right')
  rect(811,124,202,1,'#b9c0bb')
  text('Route 133',813,151,20,194,ink,'left')
  rect(823,192,3,655,'#b47745')
  stopList.forEach(([ref,name],i)=>{
    const v=191+41*i
    if(i===0||i===16)rect(837,v-15,174,30,'#d9e4d2')
    disc(824.5,v,i===0||i===16?7:5,'#a86e3b')
    if(i>0&&i<16)disc(824.5,v,2.6,white)
    text(name,843,v+1,16,114,ink,'left',i===0||i===16?700:400)
    text(ref,1007,v+1,14,42,'#4a555a','right',400)
    rect(838,v+19,173,1,'#c6cdcd')
  })
  text('Malta Public Transport',912,915,16,204)
  text('publictransport.com.mt',912,946,15,204,ink,'center',400)
  rect(800,986,224,38,'#275476')
  text('Il-Belt Valletta',912,1006,18,210,white)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return new T.MeshStandardMaterial({name:'Qadim · 3651',map,emissive:0xffffff,
    emissiveMap:map,emissiveIntensity:.105,roughness:.66})
}

export function qadimStop(w){
  const y=w.ground(x,z),c=Math.cos(yaw),s=Math.sin(yaw)
  const point=(u,d)=>[x+c*u+s*d,z-s*u+c*d]
  const at=(u,v,d,b,h,t,m)=>{
    const [X,Z]=point(u,d);w.box(X,y+v,Z,b,h,t,m,yaw)
  }
  const pole=0x959e9f,edge=0x626d70,cap=0xb6bcba,black=0x252d31,silver=0xc7cbc8
  const sign=panels()
  function face(u,v,d,b,h,angle,left,top,right,bottom){
    const g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
    for(let j=0;j<uv.count;j++)uv.setXY(j,(left+(right-left)*uv.getX(j))/1024,
      1-(bottom+(top-bottom)*uv.getY(j))/1024)
    const [X,Z]=point(u,d)
    w.mesh(g,sign,X,y+v,Z,angle)
  }

  // Spun cap, galvanised socket and collar, overlength below the graded road.
  for(const [v,rt,rb,h,m] of [[1.469,.054,.056,3.114,pole],[.018,.073,.086,.061,edge],
    [.058,.058,.072,.026,cap],[3.036,.056,.056,.028,edge],[3.055,.043,.056,.016,cap]])
    w.cyl(x,y+v,z,rt,rb,h,m,14)
  for(const h of [.327,.955,1.711,2.371,2.935]){
    w.cyl(x,y+h,z,.058,.058,.02,cap,14)
    w.cyl(x,y+h-.011,z,.057,.057,.005,edge,14)
  }
  // Project the flag toward the footway. Its face is normal to traffic.
  const u=-.275,v=2.684,b=.45,h=.686
  at(u,v,0,b+.014,h+.013,.039,edge)
  at(u,v,0,b+.006,h+.007,.046,silver)
  for(const t of [-1,1]){
    at(u,v+t*(h/2+.004),0,b+.012,.012,.052,t===1?cap:black)
    at(u+t*(b/2+.002),v,0,.009,h,.046,cap)
    for(const r of [-1,1])at(-.056,v+.275*t,.023*r,.059,.027,.009,edge)
  }
  for(const [j,t] of [1,-1].entries()){
    const a=j*398+3
    face(u,v,.0241*t,b,h,yaw+j*Math.PI,a,3,a+392,606)
    for(const dy of [.14,.049,-.046,-.293])
      at(u,v+dy,.025*t,b,.0027,.0026,0x9ea5a4)
    for(const du of [-.208,.208])for(const dy of [-.291,.321]){
      const [X,Z]=point(u+du,t*.026)
      w.ball(X,y+v+dy,Z,.0041,.0041,.0028,edge,5)
    }
  }

  // The reader stands alongside the post. Its glazed case faces the road,
  // perpendicular to the two tall flags, with clips and a lip at each end.
  const centre=1.332
  for(const t of [-1,1]){
    at(.065,centre+t*.378,0,.04,.035,.112,edge)
    at(.088,centre+t*.416,0,.052,.017,.245,black)
    at(.089,centre,t*.115,.045,.827,.014,black)
    at(.108,centre,t*.108,.008,.806,.004,cap)
    at(.099,centre+t*.29,-.124,.022,.064,.009,edge)
    for(const r of [-1,1]){
      const [X,Z]=point(.115,r*.115)
      w.ball(X,y+centre+t*.397,Z,.004,.005,.005,silver,5)
    }
  }
  at(.083,centre,0,.029,.823,.227,edge)
  face(.101,centre,0,.211,.808,side,801,4,1023,1021)
  const [X,Z]=point(.028,0)
  w.block(X,Z,.196,.261,yaw)
}
