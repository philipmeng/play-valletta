import * as T from 'three'
import {glass,surface} from './storefront.js'
import {arc,crown} from './merchantsStone.js'

// The addresses count uphill. The Old Bakery frame runs towards the corner,
// whereas Archbishop starts there. Keep the shell and all fittings in sync.
const id=261427491,L=Math.hypot(70.99,.25),corner=5.98
export const dumplingLength=21.4
const bake=[
  [L-18.99,1.463,.558,3.194],[L-12.857,1.366,.684,3.868],
  [L-8.617,2.052,.421,3.151],[L-5.069,.854,1.785,2.727],
  [L-3.331,1.679,1.721,3.107]]
const arch=[[2.638,1.719,1.413,3.008],[5.742,1.152,.53,2.847]]
const apertures=[,,bake,arch].map(row=>row.map(([centre,width,depth,height])=>({centre,width,depth,height})))
export function dumplingCuts(lot,edge){if(lot===id)return apertures[edge]}

const S=[-1,1],pi=Math.PI,light='light',stone='stone',iron=0x26282a,black=0x191b1f
const green=0x334036,blue=0x334860,ivory=0xe7ddc9,bronze=0x997849
const shot=q=>['dd-mission',968,1296,q]
// Rectify individual architectural planes, not an image of the entire street.
// All landmarks are in the displayed, EXIF-oriented photograph.
const acanthus=shot([457,837,530,821,531,915,461,929])
const scroll=shot([461,833,534,818,533,878,464,889])
const hood=shot([638,456,797,371,801,405,646,488])
const glassPanel=shot([326,505,463,390,464,446,324,557])
const paintedPanel=shot([322,569,464,462,464,525,324,619])
const ashlar=shot([810,422,887,386,895,541,816,578])
const shutters=shot([247,976,278,969,276,1100,250,1104])
const pane=shot([675,190,735,133,749,317,685,354])
const fret=shot([149,1127,182,1128,183,1168,150,1164])
const plaque=[shot([362,1122,385,1124,386,1159,362,1156]),shot([502,1127,537,1130,537,1175,502,1171])]
function line(f,a,b,r,m=iron,n=6){
  const p=new T.Vector3(...a),v=new T.Vector3(...b).sub(p)
  const g=new T.CylinderGeometry(r,r,v.length(),n,1,true)
  p.addScaledVector(v,.5)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()))
  f.solid(p.x,p.y,p.z,g,m)
}
function wire(f,pts,r=.012,m=iron,n=10){
  const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(path,n,r,5,false),m)
}
function rim(f,x,y,z,b,h,s,c,d=.041){
  for(const i of S){
    f.box(x+i*b/2,y,z,s,h+s,d,c)
    f.box(x,y+i*h/2,z,b,s,d,c)
  }
}
function fillArch(f,x,y,b,r,z,m){
  f.solid(x,y,z,new T.CircleGeometry(1,24,0,pi).scale(b/2,r,1),m)
}
function recess(f,{centre:x,width:b,depth:d,height:h},r=0){
  const y=f.grade(x)
  if(r){
    const p=new T.Shape();p.moveTo(-b/2,h)
    for(let i=0;i<=24;i++){const a=pi*(1-i/24);p.lineTo(b/2*Math.cos(a),h-r+r*Math.sin(a))}
    p.lineTo(b/2,h);p.closePath()
    f.solid(x,y,-d,new T.ExtrudeGeometry(p,{depth:d+.047,bevelEnabled:false}),light)
  }
  f.box(x,y+.054,-d/2,b,.11,d+.058,'paving')
  f.box(x,y-.023,.064,b+.084,.233,.235,stone)
  return y
}
function solidDoor(f,cut,r,c){
  const {centre:x,width:b,depth:d,height:h}=cut
  const y=recess(f,cut,r),H=h-r-.091,z=-d+.064
  f.box(x,y+.085+H/2,z-.044,b,H,.092,c)
  rim(f,x,y+.085+H/2,z+.032,b-.103,H-.05,.086,black)
  for(const i of S){
    const u=x+b*.213*i
    for(const [k,t]of [[.227,.345],[.574,.263],[.843,.176]]){
      f.box(u,y+.091+k*H,z+.022,b*.341,t*H,.043,c)
      rim(f,u,y+.091+k*H,z+.053,b*.336,t*H,.031,black)
    }
    f.ball(x+.09*i,y+1.23,z+.091,.043,.047,.048,bronze)
    f.box(x+i*(b/2+.078),y+(h-r)/2,.058,.156,h-r,.176,light)
  }
  f.box(x,y+h-r,z+.038,b,.112,.146,c)
  fillArch(f,x,y+h-r,b,r,z-.013,black)
  arc(f,x,y+h-r,.072,b,r,.115,.193,light)
  f.box(x-b/2-.157,y+1.493,.187,.109,.214,.082,iron)
  for(let j=0;j<4;j++)f.ball(x-b/2-.157,y+1.444+j*.032,.232,.01,.009,.009,ivory)
}

// Draw the light boxes, chalkboard and translucent street illustration on
// one sheet. There is no reproduction of the restaurant reference image.
function lettering(w){
  if(w.mats.dumplingArt)return
  const sheet=document.createElement('canvas')
  sheet.width=1536;sheet.height=1024
  const c=sheet.getContext('2d')
  c.textAlign='center';c.textBaseline='middle';c.lineCap='round';c.lineJoin='round'
  const text=(s,x,y,font,color='#fff',max=460)=>{
    c.fillStyle=color;c.font=font;c.fillText(s,x,y,max)
  }
  const disc=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=col;c.fill()}
  const path=(p,col='#fff',r=7)=>{
    c.strokeStyle=col;c.lineWidth=r;c.beginPath()
    for(const a of p)c[a.length===2?'lineTo':a.length===4?'quadraticCurveTo':'bezierCurveTo'](...a)
    c.stroke()
  }
  const cream='#fffbe9'
  c.fillStyle='#6b3020'
  c.fillRect(0,0,516,1024)
  // Two symmetrical half-round ends and straight letter runs along the sides.
  c.shadowColor='#98caff';c.shadowBlur=13
  let n=0
  const title='DRUNKEN DUMPLING'
  const glyph=(x,y,a)=>{
    c.save();c.translate(x,y);c.rotate(a)
    text(title[n++],0,0,'900 59px Arial',cream)
    c.restore()
  }
  for(let i=0;i<4;i++)glyph(51,628-i*82,-pi/2)
  for(let i=0;i<8;i++){
    const a=(i-3.5)*.378
    glyph(256+205*Math.sin(a),306-235*Math.cos(a),a)
  }
  for(let i=0;i<4;i++)glyph(461,382+i*82,pi/2)
  // Two round lamps separate the date from the lettering.
  for(const s of S)disc(256+s*204,741,16,cream)
  Array.from('ESTD 2021').forEach((t,i)=>{
    const a=(i-4)*.252;c.save();c.translate(256+197*Math.sin(a),730+213*Math.cos(a));c.rotate(-a)
    text(t,0,0,'900 38px Arial',cream);c.restore()
  })
  c.save();c.translate(0,20)
  path([[173,329],[165,279,177,236],[205,248,231,278],[251,271,286,280],[322,244,331,238],[347,288,337,333],[370,411,316,432],[277,452,197,432],[142,415,173,329]],cream,12)
  for(const s of S){
    const p=256+s*47
    path([[p-19,343],[p-4,323,p+18,342]],cream,10)
    path([[p-8,291],[p+s*17,267],[p+s*19,309]],cream)
    for(let i=0;i<3;i++)path([[256+66*s,368+i*17],[256+109*s,354+i*25]],cream,6)
  }
  disc(256,366,10,cream);path([[220,381],[226,408,256,385],[280,411,293,384]],cream,9)
  path([[197,432],[128,480,143,595],[152,661,167,680],[306,697,333,668],[368,553,320,430]],cream,12)
  path([[320,433],[350,402,350,360],[352,328,383,342],[402,349,390,417],[380,478,341,488]],cream,11)
  path([[186,445],[239,480,322,442]],cream,10)
  path([[219,466],[255,517,299,460]],cream)
  for(const s of S){
    const p=256+s*62
    path([[p-25,675],[p-31,628,p+29,632,p+32,679]],cream)
    path([[p-17,678],[p-15,662]],cream);path([[p+3,680],[p+3,663]],cream)
  }
  path([[185,496],[167,532,203,557],[236,566,218,530],[203,504]],cream,10)
  c.beginPath();c.ellipse(263,571,55,78,.23,0,2*pi);c.stroke()
  text('福',264,569,'bold 77px serif',cream)
  c.restore();c.shadowBlur=0
  c.fillStyle='#242227';c.fillRect(528,0,299,843)
  c.strokeStyle='#887b71';c.lineWidth=3;c.strokeRect(537,8,281,826)
  for(const [j,t]of ['CHINESE','Home Made','Food','DRUNKEN','DUMPLING','Taste of','Home'].entries()){
    c.save();c.translate(677,82+j*109);c.rotate(.022*Math.sin(17*j))
    text(t,0,0,'italic 60px Georgia',j<5?'#eee5d4':'#b6a18c',246);c.restore()
  }
  c.fillStyle='#d2eddf';c.fillRect(528,860,299,158)
  c.fillStyle='#c55931';c.beginPath();c.ellipse(679,934,98,57,-.08,0,2*pi);c.fill()
  text('Buon',676,911,'bold italic 31px Georgia');text('giorno',681,943,'bold italic 34px Georgia')
  text('99',925,924,'bold 60px Georgia','#211819')
  text('143',1080,928,'bold 48px Arial','#fff')
  // Cold blue and charcoal cut-vinyl shopfronts behind a silhouette of a
  // street cart. Clear slits reveal the actual counter fittings behind it.
  c.save();c.translate(845,0)
  c.fillStyle='#aebbb5';c.fillRect(0,0,686,840)
  for(let i=0;i<12;i++){
    const x=i*63-15,h=65+Math.floor(148*(1+Math.cos(i*27)))
    c.fillStyle=['#717977','#444e52','#969994'][i%3];c.fillRect(x,h,60,649-h)
    c.fillStyle='#364143';c.fillRect(x-3,h-11,66,10)
    for(let a=0;a<2;a++)for(let b=0;b<5;b++){
      c.fillStyle=(b+i)%3?'#c1bdb2':'#394145'
      c.fillRect(x+6+a*26,h+15+b*58,17,35)
    }
    if(i%3!==0)c.clearRect(x+7,455,44,170)
    if(i%2===0){
      c.fillStyle='#e0deda';c.fillRect(x+43,h+28,42,151)
      for(let j=0;j<3;j++)text('茶食酒家街市'[j+i%4],x+64,h+52+j*47,'35px serif','#423e3e')
    }
  }
  for(let i=0;i<4;i++)path([[7,i*43],[246,268-i*19,684,47+i*23]],'#262f33',3)
  c.fillStyle='#404a4d';c.fillRect(0,656,686,22)
  for(let i=0;i<3;i++){
    const x=81+i*223
    for(let k=0;k<2;k++){
      c.beginPath();c.arc(x-33+97*k,663,40,0,pi*2);c.lineWidth=7;c.stroke()
    }
    path([[x-37,657],[x-96,585],[x+44,593],[x+67,661],[x,652],[x+44,593]],'#283233',10)
    disc(x+15,530,21,'#293033')
    path([[x+14,554],[x-9,593],[x+13,635]],'#293033',24)
  }
  c.restore()
  const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const art=new T.MeshStandardMaterial({map,alphaTest:.45,side:T.DoubleSide,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.18})
  art.name='Old Bakery Street sign painting';w.mats.dumplingArt=art
  const lit=art.clone();lit.emissiveIntensity=1.03;lit.color.setRGB(.16,.12,.105);lit.name='Drunken Dumpling lights'
  w.mats.dumplingLit=lit
}
function print(f,x,y,d,b,h,q,glow=false,pitch=0,g=new T.PlaneGeometry(b,h)){
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(q[0]+q[2]*uv.getX(i))/1536,1-(q[1]+q[3]*(1-uv.getY(i)))/1024)
  if(pitch)g.rotateX(pitch)
  f.solid(x,y,d,g,glow?'dumplingLit':'dumplingArt')
}

function sign(f,x,y,d=.162){
  const b=.671,h=1.319,r=b/2
  const p=new T.Shape()
  p.moveTo(-r,r-h/2)
  p.absarc(0,r-h/2,r,pi,2*pi,false);p.lineTo(r,h/2-r)
  p.absarc(0,h/2-r,r,0,pi,false);p.closePath()
  f.solid(x,y,d-.106,new T.ExtrudeGeometry(p,{depth:.104,bevelEnabled:true,bevelSize:.012,bevelThickness:.009,curveSegments:12}),0x874928)
  const g=new T.ShapeGeometry(p,12),uv=g.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,.5+uv.getX(i)/b,.5+uv.getY(i)/h)
  // Keep the luminous face proud of the rounded extruded metal back.
  print(f,x,y,d+.018,b,h,[1,2,510,1020],true,0,g)
  wire(f,[[x,y+.545,d-.05],[x+.042,y+.831,.057],[x-.027,y+1.089,.048]],.008,0x726456)
}
function herbs(f,x,y,d,k=1,high=false){
  const c=high?0x774536:0x282726
  f.column(x,y+.162*k,d,.186*k,.132*k,.324*k,c,8)
  f.column(x,y+.296*k,d,.199*k,.198*k,.049*k,c,8)
  for(let j=0;j<11;j++){
    const a=j*2.41,t=.217+Math.sin(j*16)*.09
    const X=x+k*Math.sin(a)*t,D=d+k*Math.cos(a)*t
    const y2=y+k*(high&&j%2===0?-.073*(j+1):.354+.145*Math.cos(j*4.847))
    const end=[X,y2,D]
    wire(f,[[x,y+.24*k,d],[(x+X)*.5,y+.462*k,(d+D)*.5],end],.014*k,0x3a4c24,4)
    const tone=[0x466121,0x425828,0x668446,0x839745][j%4]
    f.ball(X,y2,D,.06*k,.079*k,.05*k,tone,5)
    if(high)for(let t=0;t<6;t++){
      const w=.5+.47*Math.cos(j+t*1.187),end=t%2?1:-1
      const leaf=new T.CircleGeometry(.064*k,5)
      leaf.scale(.614,1.087,1);leaf.rotateZ(end*.839);leaf.rotateY(.618*Math.cos(t+j))
      f.solid(X*(1-w)+x*w+.034*end,y2*(1-w)+w*(y+.394*k),D*(1-w)+d*w+.043,leaf,t%3?tone:0x6e893d)
    }
  }
}
function chalk(f,x){
  const y=f.grade(x)
  for(const s of S){
    for(const t of S)line(f,[x+s*.243,y-.031,.357+t*.241],[x+s*.243,y+1.517,.332],.019,iron)
    f.box(x,y+.829+s*.649,.507-s*.107,.491,.037,.072,0x6d655d,.004,-.159)
  }
  f.box(x,y+.833,.469,.469,1.308,.052,black,0,-.161)
  print(f,x,y+.838,.504,.451,1.287,[531,4,287,835],false,-.161)
  f.w.block(...f.at(x,.339),.475,.501,f.yaw)
}
function counter(f,cut,side=false){
  const {centre:x,width:b,depth:d,height:h}=cut
  const base=recess(f,cut,side?0:.749),sill=side?.687:.379
  const z=-.107,bar=side?2.98:h-.749
  f.box(x,base+sill/2-.262,.017,b,sill+.524,.092,light)
  f.box(x,base+sill-.045,.052,b+.038,.087,.083,stone)
  // Deep, open reveals with a counter, pots and stacks of bamboo steamers.
  f.box(x,base+h/2,-d+.021,b,h,.036,0x563632)
  f.box(x,base+h-.05,-d/2,b,.092,d,0x482b22)
  for(const s of S)f.box(x+s*(b/2-.021),base+h/2,-d/2,.041,h,d,0x8c6143)
  f.box(x,base+.56,-d*.668,b,.991,.531,0x49332a)
  f.box(x,base+1.072,-d*.668,b,.052,.589,0xd5b082)
  for(let i=-1;i<=1;i++){
    const p=x+i*.41
    for(let j=0;j<2+(i===0);j++){
      f.column(p,base+1.157+j*.115,-d*.65,.143,.148,.11,0xac7846,10)
      f.column(p,base+1.207+j*.115,-d*.65,.15,.15,.023,0xe7b978,10)
    }
    f.column(p,base+1.999,-d*.733,.009,.009,.648,black)
    f.column(p,base+1.813,-d*.733,.057,.123,.142,0xa83523)
    f.ball(p,base+1.734,-d*.733,.061,.058,.062,f.w.mats.dumplingBulb)
  }
  const H=bar-sill
  rim(f,x,base+sill+H/2,z,b-.059,H-.061,.071,black,.172)
  if(side){
    f.box(x,base+sill+.206,z,b-.072,.412,.093,black)
    f.box(x,base+sill+H/2,z+.017,.091,H,.175,black)
    f.box(x,base+sill+.428,z+.019,b,.037,.125,iron)
  }else{
    fillArch(f,x,base+bar,b,.749,z-.047,black)
    arc(f,x,base+bar,z,b-.086,.697,.046,.147,black)
    // Two mirrored diagonals in the metal mesh above the window.
    for(const s of S)for(let j=-12;j<25;j++){
      const a=j*.068,scale=.749*1.73,B=b*.466
      const k=1/(B*B)+1/(scale*scale),v=a/(scale*scale),D=v*v-k*(a*a/(scale*scale)-1)
      if(D<=0)continue
      const lo=Math.max(-B,(v-Math.sqrt(D))/k),hi=Math.min(a,(v+Math.sqrt(D))/k)
      if(hi>lo)line(f,[x+s*lo,base+bar+(a-lo)/1.73,z-.011],[x+s*hi,base+bar+(a-hi)/1.73,z-.011],.006,0x4d4b44,4)
    }
  }
  const F=side?.451:.088
  print(f,x,base+sill+(H+F)/2,z-.111,b-.095,H-F-.054,[849,6,674,825])
  glass(f.w,f,x,base+sill,z+.019,b-.055,H)
  if(!side){
    f.box(x+.571,base+2.107,z+.056,.258,.346,.013,0xe5dfcc)
    for(let j=0;j<4;j++)f.box(x+.571,base+2.169-j*.044,z+.065,.131+.061*(j%2),.012,.007,iron)
    f.box(x,base+1.085,.247,b+.377,.048,.528,black)
    for(const s of S){
      const u=x+s*(b/2+.082)
      line(f,[u,base+1.062,.427],[u,base+1.589,.051],.012,iron)
      f.box(u,base+1.051,.245,.031,.062,.475,iron)
    }
    f.w.block(...f.at(x,.243),b+.379,.496,f.yaw)
    f.box(x-.198,base+.107,.303,.692,.213,.268,ivory)
    f.box(x-.198,base+.186,.303,.725,.042,.293,light)
    for(let i=0;i<8;i++)f.ball(x-.482+i*.085,base+.227+.039*Math.sin(i*35),.3,.096,.071,.126,i%2?0x537134:0x355530,5)
    f.box(x,base+h+.07,.146,.217,.081,.178,ivory)
    f.box(x,base+h+.021,.155,.184,.033,.123,f.w.mats.dumplingBulb)
  }
}
function takeaway(f){
  const [, , ,door,window]=apertures[2]
  const x=door.centre,b=door.width,d=door.depth,y=recess(f,door)
  f.box(x,y+1.391,-d+.024,b,2.682,.035,0x562e1d)
  f.box(x,y+.61,-d+.177,b,1.064,.306,0x8c5737)
  f.box(x,y+1.163,-d+.189,b,.048,.337,0xb68b63)
  for(const s of S){
    f.box(x+s*(b-.039)/2,y+1.365,-d/2,.037,2.73,d,0xb68051)
    for(let j=0;j<3;j++)f.box(x+j*.222-.204,y+1.799+s*.168,-d+.042,.156,.215,.018,0xdfcfb6)
  }
  rim(f,x,y+1.399,-.236,b-.057,2.559,.079,black,.105)
  f.box(x,y+.224,-.24,b,.209,.101,black)
  f.box(x+.206,y+1.224,-.149,.025,.359,.037,bronze)
  glass(f.w,f,x,y+.205,-.215,b-.067,2.47)
  for(let i=0;i<2;i++)f.solid(x-.119,y+1.478+.218*i,-.199,new T.CircleGeometry(.097,13),i?0x3b7187:0x447455)
  f.box(x,y+.009,.383,.817,.033,.55,0x373638)
  counter(f,window)
  const X=L-3.451,Y=f.grade(X),v=Y+3.574
  f.box(X,v,.093,4.859,.129,.143,0x938977)
  f.box(X,v+.041,.829,4.837,.044,1.606,0xe8e6dc,0,.078)
  f.box(X,v-.06,1.627,4.872,.092,.104,0xe7e7ef)
  f.box(X,v-.19,1.609,4.824,.211,.025,0xeeeae3)
  for(let i=0;i<18;i++){
    const g=new T.CircleGeometry(1,10,pi,pi).scale(.134,.052,1)
    f.solid(X-2.278+i*.268,v-.292,1.614,g,0xeeeae3)
  }
  for(const s of S){
    const a=X+2.348*s
    f.box(a,v-.032,.819,.041,.057,1.57,0x958f86,0,.052)
    f.box(a,v,.146,.096,.193,.151,ivory)
    line(f,[a,v-.049,.086],[a-s*.354,v-.056,.844],.029,ivory)
    line(f,[a-s*.354,v-.056,.844],[a,v-.095,1.599],.027,ivory)
    herbs(f,X+s*1.024,Y+2.751,.212,.716,true)
  }
  sign(f,L-1.635,Y+2.483);chalk(f,L-1.731)
  herbs(f,L-.898,Y+2.386,.288,.799,true)
  herbs(f,L-4.375,f.grade(L-4.375),.32,1.05)
  herbs(f,L-5.842,f.grade(L-5.842),.314,1.192)
  const a=L-5.738
  f.box(a,Y+2.769,.57,.156,.478,.925,0x3e594e)
  for(const s of S){
    const g=new T.PlaneGeometry(.873,.431),uv=g.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,(532+288*uv.getX(i))/1536,1-(864+151*(1-uv.getY(i)))/1024)
    g.rotateY(s*pi/2);f.solid(a+s*.082,Y+2.769,.57,g,'dumplingLit')
  }
  f.box(L-.914,v-.147,.075,.131,.127,.037,0x953130)
  print(f,L-.914,v-.147,.097,.125,.094,[1005,883,151,88])
  wire(f,[[L-.933,v-.082,.059],[L-.904,v+1.474,.046],[L-3.543,v+1.219,.057],[L-5.754,v+1.13,.058]],.014,0x847c6b)
}

// The two long green cases are separated by a band of carved consoles.
// The short case on the crossing has a broad apron and only two plain S
// brackets, quite different from the carvings further down the hill.
function corbel(f,x,y,d,ornate){
  const p=new T.Shape()
  p.moveTo(0,0);p.lineTo(0,-.933);p.lineTo(.156,-.933)
  p.bezierCurveTo(.151,-.452,d*.853,-.858,d,-.093);p.lineTo(d,0);p.closePath()
  const b=ornate?.321:.338
  const g=new T.ExtrudeGeometry(p,{depth:b,bevelEnabled:false})
  g.rotateY(-pi/2)
  f.solid(x+b/2,y,0,g,ornate?stone:light)
  f.box(x,y-.939,.139,b+.076,.082,.304,light)
  if(!ornate)return
  f.box(x,y-.166,d-.171,b+.019,.348,.298,stone)
  surface(f,scroll,x,y-.354,d-.013,b+.021,.35,(s,t)=>.03*Math.sin(pi*s)*Math.sin(pi*t))
  for(const i of S){
    const edge=f.slice(0,1)
    edge.solid=(_x,Y,_z,geom,m)=>{
      geom.rotateY(i*pi/2);f.solid(x+i*(b/2+.009),Y,d*.492,geom,m)
    }
    surface(edge,acanthus,0,y-.791,0,d*.951,.786)
  }
}
function gallery(f,x,y,b,c,n,decor=true,short=false){
  const h=short?2.322:2.791,d=short?.817:.923,z=d-.073
  f.box(x,y-.127,d*.472,b+.223,.203,d+.153,decor?stone:light)
  f.box(x,y-.028,d*.495,b+.161,.081,d+.116,light)
  for(let i=0,k=decor?4:2;i<k;i++)corbel(f,x-(b-.322)*.5+i*(b-.322)/(k-1),y-.236,d,decor)
  f.box(x,y+h/2,z/2,b,h,z,c)
  const top=y+h-.155,bottom=y+.87
  for(const [yy,a,H]of [[top,.175,.102],[top+.095,.292,.067],[y+.055,.125,.085],[bottom-.041,.119,.068]])
    f.box(x,yy,(d+a/2)*.5,b+a,H,d+a/2,c)
  const apron=decor?Math.min(n,4):1
  for(let j=0;j<apron;j++){
    const B=(b-.201)/apron,u=x-(b-.201)/2+B*(j+.5)
    rim(f,u,y+.45,z+.041,B-.063,.575,.046,c,.084)
    f.box(u,y+.445,z+.043,B-.181,.459,.092,c)
  }
  if(decor&&!short)surface(f,paintedPanel,x,y+.101,d+.025,b-.171,.68)
  const H=top-bottom,B=(b-.11)/n
  f.box(x,bottom+H*.5,d-.068,b-.068,H,.014,0x354045)
  if(decor&&!short)surface(f,glassPanel,x,bottom,d-.035,b-.109,H-.061)
  for(let j=0;j<n;j++){
    const u=x-(b-.11)/2+B*(j+.5)
    f.box(u,top-.238,d-.019,B-.058,.341,.035,decor&&!short?0x613739:0x777870)
    if(!decor||short)f.box(u,bottom+(H-.483)*.5,d-.028,B-.091,H-.523,.043,j%2?0x505d61:0x394958)
    if(decor&&!short&&j===1&&y< -3)
      f.box(u,bottom+.711,d+.216,B-.084,.514,.055,c,0,-.694)
  }
  for(let i=0;i<=n;i++)f.box(x-(b-.11)/2+i*B,bottom+H*.5,d+.008,.067,H,.086,c)
  f.box(x,top-.451,d+.013,b,.054,.093,c)
  glass(f.w,f,x,bottom+.035,d+.019,b-.125,H-.522)
  for(const s of S){
    const u=x+s*(b/2+.019)
    f.box(u,bottom+H*.5,d*.466,.056,H,d*.747,0x303c3c)
    for(const v of [.14,.474,.869])f.box(u+.016*s,bottom+H*.5,d*v,.091,H,.056,c)
    for(const v of [top-.435,bottom,y+.205,y+.697])f.box(u+.016*s,v,d*.472,.083,.068,d*.835,c)
  }
}
function upper(f,x,y,w=1.385,h=2.481,trim=true){
  f.box(x,y+h/2,.044,w+.182,h+.192,.073,0x2e2822)
  f.box(x,y+h/2,.091,w,h,.058,green)
  surface(f,pane,x,y,.132,w,h)
  rim(f,x,y+h/2,.171,w,h,.076,green)
  f.box(x,y+h/2,.172,.054,h,.054,green)
  for(let i=1;i<5;i++)f.box(x,y+i*h/5,.146,w,.023,.047,iron)
  const cap=y+h
  for(const i of S)f.box(x+i*(w/2+.137),y+h*.5,.094,.165,h+.288,.188,stone)
  f.box(x,y-.117,.188,w+.452,.149,.369,light)
  f.box(x,y-.227,.123,w+.271,.089,.249,stone)
  f.box(x,cap+.131,.122,w+.487,.228,.215,stone)
  if(!trim)return
  f.box(x,cap+.336,.176,w+.557,.153,.303,light)
  f.box(x,cap+.449,.197,w+.64,.082,.37,stone)
  surface(f,hood,x,cap+.061,.39,w+.579,.397)
}
function acUnit(f,x,y,d){
  f.box(x,y+.343,d,.905,.683,.317,0xc8c3af)
  f.solid(x-.08,y+.353,d+.161,new T.CircleGeometry(.246,19),0x4e5049)
  for(let j=-4;j<=4;j++)f.box(x-.082,y+.352+j*.049,d+.165,.503,.012,.02,0xaca991)
  f.box(x+.293,y+.476,d+.163,.171,.067,.015,0x983d32)
  wire(f,[[x+.442,y+.24,d],[x+.614,y+.191,d],[x+.681,y+.341,.154]],.026,ivory)
}
function rail(f,x,y,b,bow){
  const d=bow?.693:.752,h=bow?1.181:1.003
  f.box(x,y-.088,d/2,b+.15,.16,d+.093,bow?light:iron)
  for(const i of S){
    const u=x+i*b*.5
    f.box(u,y+.478,d/2,.035,.981,d,iron)
    for(let j=1;j<=4;j++)f.box(u,y+.487,j*d*.2,.031,.987,.028,iron)
    line(f,[u,y-.786,.044],[u,y-.145,d-.054],.027)
  }
  for(const v of [.042,h-.051,h-.165])f.box(x,y+v,d,b+.103,.04,.051,iron)
  for(let i=0;i<=12;i++){
    const X=x-b/2+i*b/12
    if(bow)wire(f,[[X,y+.032,d],[X,y+.191,d+.122],[X,y+.71,d+.118],[X,y+h-.104,d]],.017)
    else f.box(X,y+.506,d,.021,.99,.026,iron)
    f.ball(X,y+h-.116,d+.026,.027,.047,.029,iron,5)
  }
  acUnit(f,x+.12,y+.011,d*.427)
}
function camera(f,x,y,s){
  f.box(x,y,.136,.121,.111,.218,ivory)
  line(f,[x,y,.173],[x+s*.126,y-.115,.339],.068,0xe8e6db,9)
  f.ball(x+s*.117,y-.116,.345,.061,.056,.063,black)
}
function turn(f,top,a,b,side){
  const wall=side?b:b-a,p=side?0:L,q=side?1:-1,Y=f.grade(p),roof=7.392
  // Match the higher corner *once*, inside the existing perimeter.
  if(!side){
    f.box(L-corner/2,(roof+top)/2,-3.697,corner,roof-top+.026,7.385,stone)
    f.box(L-3.246,8.347,-5.822,3.198,1.96,2.78,stone)
    f.box(L-3.246,9.368,-5.822,3.363,.105,2.907,light)
    f.box(L-3.251,8.249,-4.419,1.146,1.261,.048,green)
  }
  // The corner is rendered in pale plaster. Leave the limestone visible on
  // both returns and leave uninterrupted holes down to the thresholds.
  const end=side?7.077:b,cap=Y+4.736
  let from=side?0:a
  const skin=(a,b,floor)=>{if(b>a)f.box((a+b)/2,(floor+cap)/2,.015,b-a,cap-floor,.018,light)}
  for(const {centre:x,width:w,height:h}of side?apertures[3]:apertures[2].slice(3)){
    skin(from,x-w/2,Y-.964);skin(x-w/2,x+w/2,f.grade(x)+h);from=x+w/2
  }
  skin(from,end,Y-.964)
  f.box(p+q*.549,Y+1.97,.072,1.211,4.626,.135,light)
  f.box(p+q*.556,Y+.464,.122,1.335,1.72,.249,stone)
  for(const [h,d]of [[1.08,.284],[1.368,.204]])f.box(p+q*.531,Y+h,.086,1.303,.066,d,light)
  const t=p+q*.249
  wire(f,[[t,Y+4.596,.18],[p+q*1.329,Y+4.067,.051],[p+q*2.717,Y+3.947,.062],[p+q*(wall-.063),Y+4.401,.047]],.015,0x615d50)
  for(let j=0;j<3;j++)f.box(p+q*(.563+j*1.408),Y+4.366-j*.146,.104,.042,.106,.075,0x958c76)
  if(side){
    counter(f,apertures[3][0],true)
    solidDoor(f,apertures[3][1],.393,0x292429)
    print(f,5.742,f.grade(5.742)+3.109,.199,.187,.167,[852,869,148,112])
    f.box(2.729,Y+3.62,.097,.543,.433,.123,ivory)
    for(let j=0;j<7;j++)f.box(2.729,Y+3.485+.047*j,.162,.477,.014,.019,0x646157)
    sign(f,1.321,Y+2.537,.203)
    // The traffic disc faces approaching walkers on the diagonal.
    const u=.657,H=Y+3.981,d=.365
    line(f,[u,H,.088],[u,H,d],.038)
    for(const [r,c,t]of [[.352,0xe7e3d9,.041],[.329,0xb91c34,.054]]){
      const g=new T.CircleGeometry(r,31);g.translate(0,0,t);g.rotateY(-.789);f.solid(u,H,d,g,c)
    }
    const g=new T.BoxGeometry(.526,.114,.013);g.translate(0,0,.069);g.rotateY(-.789);f.solid(u,H,d,g,ivory)
    f.box(1.811,H-.044,.194,.423,.298,.185,iron,.082,.31)
    f.box(1.811,H-.084,.297,.369,.244,.066,f.w.mats.dumplingBulb,.082,.31)
    f.box(2.394,H+.018,.131,.339,.239,.145,0x9d9483)
    camera(f,4.845,Y+3.329,-1)
    f.column(7.143,Y+6.196,.132,.069,.069,11.232,0x86523f)
    for(let j=0;j<5;j++)f.column(7.143,Y+2.32+j*2.154,.132,.087,.087,.054,0x674732)
    upper(f,5.689,Y+4.644,1.113,2.454,false);rail(f,5.689,Y+4.617,1.918,true)
    upper(f,2.151,Y+5.176,1.518,2.192,false)
  }else{
    takeaway(f)
    gallery(f,L-3.728,Y+4.957,2.699,blue,4,false)
    f.box(L-5.761,Y+4.485,.142,.289,.299,.21,0x878886)
    f.box(L-5.684,Y+4.276,.105,.159,.158,.119,0x9b372f)
  }
  for(let j=0;j<2;j++){
    const h=Y+9.067+j*4.18
    if(side)for(const x of [2.178,5.789])upper(f,x,h,1.411,2.412,false)
    else{
      const X=L-3.728
      if(j===0)gallery(f,X,h,2.699,blue,4,false)
      else upper(f,X,h,1.485,2.481,false)
    }
    f.box((a+b)/2,h-.419,.071,wall,.098,.157,light)
  }
  crown(f,a,b,roof)
}

function colours(f,x,y,s,slovak){
  // Each cloth hangs from its top edge along a raked staff, with the free
  // hem tucked back by gravity. Curved faces preserve the oblique silhouette.
  const base=1.006,root=y+.205
  const origin=[x,root,base],tip=[x+s*.573,root+1.864,base+1.914]
  line(f,origin,tip,.023,ivory);f.ball(...tip,.046,.048,.046,bronze)
  line(f,[x,root+.749,base],[x+s*.14,root+.462,base+.475],.016,0x959189)
  const at=(u,v)=>{
    const a=.284+u*.682,wind=.238*Math.sin(v*2.628+u*3.26)+.049*Math.cos(10*u-v)
    return [x+s*(.573*a+v*.232+wind*v),root+1.864*a-v*1.937-.167*u*v,base+1.914*a-.157*v]
  }
  const band=(l,r,c)=>{
    const g=new T.PlaneGeometry(1,1,12,12),{position:p,uv}=g.attributes
    for(let i=0;i<p.count;i++){
      const u=l+(r-l)*uv.getX(i),v=1-uv.getY(i)
      p.setXYZ(i,...at(u,v))
    }
    g.computeVertexNormals();f.solid(0,0,0,g,c)
  }
  if(slovak){
    band(0,1/3,0xf3f1eb);band(1/3,2/3,0x244785);band(2/3,1,0xc53c39)
    // The hoist is uppermost on this diagonally hung tricolour.
    const shield=shot([214,788,244,809,236,844,208,828])
    for(const t of S){
      const end=f.slice(0,1)
      end.solid=(_x,_y,_z,g,m)=>{
        const p=g.attributes.position
        for(let i=0;i<p.count;i++){
          const u=.49+.267*p.getX(i),v=.333-.223*p.getY(i)
          const [X,Y,Z]=at(u,v)
          p.setXYZ(i,X+.023*t,Y,Z)
        }
        g.computeVertexNormals();f.solid(0,0,0,g,m)
      }
      surface(end,shield,0,0,0,1,1)
    }
  }else{
    band(0,1,0x142558)
    const shape=new T.Shape()
    for(let j=0;j<10;j++){
      const a=j*pi/5,r=j%2?.027:.065
      shape[j===0?'moveTo':'lineTo'](Math.sin(a)*r,Math.cos(a)*r)
    }
    shape.closePath()
    for(let i=0;i<12;i++){
      const a=i*pi/6,U=.5+.331*Math.sin(a),V=.45+.237*Math.cos(a)
      for(const t of S){
        const g=new T.ShapeGeometry(shape)
        const p=g.attributes.position
        for(let j=0;j<p.count;j++){
          const [X,Y,Z]=at(U+p.getX(j)*.662,V-p.getY(j)*.479)
          p.setXYZ(j,X+.013*t,Y,Z)
        }
        g.computeVertexNormals();f.solid(0,0,0,g,0xf8d44c)
      }
    }
  }
}

function consulate(f,top){
  const [east,entry,roller]=apertures[2]
  const left=L-dumplingLength,right=L-corner,W=right-left,mid=(left+right)*.5
  const roof=3.427,Y=f.grade(entry.centre),x=entry.centre
  f.box(mid,(top+roof)/2,-3.348,W,roof-top+.023,6.674,stone)
  crown(f,left,right,roof,.385)
  f.box(mid,roof-1.791,.075,W,.136,.189,light)
  f.box(mid,roof-6.162,.053,W,.116,.129,stone)
  for(let j=0;j<7;j++)f.box(left+.667+j*2.305,roof-1.032,.058,.196,.498,.026,0x514539)
  // 141. The coursed stone frames flanking the entrance are significantly
  // darker than the white, moulded surround of the round-headed door.
  const y=recess(f,entry,.679),b=entry.width,d=entry.depth,H=entry.height-.679
  const z=-d+.091
  f.box(x,y+H/2,z,b,H,.126,0x2b1814)
  fillArch(f,x,y+H,b,.676,z,black)
  for(let j=-4;j<=4;j++){
    const a=j*.316
    line(f,[x,y+H,z+.04],[x+.667*Math.sin(a),y+H+.673*Math.cos(a),z+.042],.014,iron)
  }
  for(const s of S){
    const u=x+.314*s
    f.box(x+s*.779,y+H/2,.092,.212,H,.225,light)
    f.box(x+s*.932,y+H/2,.062,.087,H,.118,light)
    for(const [h,t]of [[.591,.712],[1.701,1.198],[2.721,.498]]){
      rim(f,u,y+h,z+.095,.489,t,.046,0x512e20)
      f.box(u,y+h,z+.084,.377,t-.111,.042,0x38221c)
    }
    f.ball(x+.073*s,y+1.306,z+.154,.047,.044,.047,bronze)
    f.box(x+s*.783,y+H,.163,.273,.094,.269,light)
    f.box(x+s*1.38,y+1.716,.098,.503,.568,.113,0xbba16f)
    surface(f,plaque[+(s>0)],x+s*1.38,y+1.444,.161,.478,.542)
  }
  f.box(x,y+H-.036,z+.076,b,.137,.15,0x4a2a20)
  for(const [t,k,z]of [[.0,.109,.109],[.109,.067,.209],[.176,.139,.133],[.313,.043,.174]])
    arc(f,x,y+H,z,b+2*t,.679+t,k,.19,light)
  f.box(x,y+4.306,.082,1.597,.455,.137,light)
  f.box(x,y+4.538,.111,1.869,.084,.186,stone)
  f.box(x,y+4.627,.159,2.129,.098,.264,light)
  f.box(x-.444,y+1.126,-.281,.189,.251,.074,iron)
  f.ball(x-.517,y+2.432,-.264,.078,.082,.057,bronze)
  // 142. The pale roller is closed in both the 2017 and later oblique
  // views. The first floor above it has an open balcony, not a gallery.
  const m=roller.centre,P=recess(f,roller,.696),R=roller.height-.696
  fillArch(f,m,P+R,roller.width,.696,-.048,green)
  f.box(m,P+R*.5,-.152,roller.width,R,.114,0x313831)
  for(let i=0;i<19;i++)f.box(m,P+.131+i*.125,-.071,roller.width,.109,.056,0x4a504a)
  f.box(m,P+R+.178,-.017,.326,.249,.022,ivory)
  surface(f,shot([671,1089,699,1092,697,1117,671,1115]),m,P+R+.061,.001,.306,.221)
  for(const i of S)f.box(m+i*1.111,P+1.723,.068,.179,3.379,.145,light)
  f.box(m,P+3.335,.065,2.341,.359,.129,light)
  f.box(m,Y+5.612,.109,1.971,3.022,.196,light)
  f.box(m,Y+5.48,.219,1.256,2.677,.081,black)
  for(const i of S)f.box(m+i*.394,Y+5.531,.281,.419,2.479,.081,0x726755,.0,i*.072)
  rail(f,m,Y+4.132,2.488,false)
  camera(f,m+1.478,Y+6.413,1);camera(f,m-1.442,Y+6.085,-1)
  const grill=L-6.731
  f.box(grill,P+2.09,.082,.536,1.161,.049,0x413931)
  surface(f,shot([842,999,888,995,905,1099,854,1104]),grill,P+1.521,.119,.508,1.135)
  for(let i=-1;i<=1;i++)f.box(grill,P+2.09+i*.271,.161,.533,.032,.052,iron)
  // Downhill side. The smaller upper and lower cases are offset from
  // the main doorway. The frontage ends before the scaffolded house.
  solidDoor(f,east,.656,green)
  surface(f,fret,east.centre,f.grade(east.centre)+2.539,-.227,east.width,.656,null,.656)
  f.box(L-20.693,f.grade(L-20.693)+1.526,.053,.859,2.951,.095,green)
  rim(f,L-20.693,f.grade(L-20.693)+1.619,.126,.91,2.921,.067,stone)
  f.box(L-20.689,f.grade(L-20.693)+1.856,.162,.649,1.433,.047,black)
  const low=L-16.312
  f.box(low,Y+.277,.052,.918,1.523,.076,stone)
  f.box(low,Y+.284,.098,.664,1.263,.052,black)
  for(let j=-1;j<=1;j++)f.box(low+j*.141,Y+.31,.131,.026,1.171,.031,iron)
  for(const v of [16.185,17.952]){
    const t=L-v
    f.box(t,Y+4.355,.079,1.083,2.234,.137,green)
    f.box(t,Y+3.223,.14,1.308,.103,.289,light)
    surface(f,shutters,t,Y+3.286,.162,1.073,2.166)
    rim(f,t,Y+4.365,.211,1.019,2.203,.042,green)
  }
  f.box(low-.686,Y+4.406,.422,.085,2.134,.719,green)
  f.box(low-.686,Y+4.386,.782,.109,2.16,.082,iron)
  gallery(f,L-20.153,Y+3.281,1.933,green,3,true,true)
  gallery(f,L-19.663,Y+6.759,3.187,green,5,true,true)
  // Above the band of render, the two outer stone bays rise uninterrupted.
  const Y1=Y+5.893,Y2=Y+9.582
  const rich=L-9.001
  surface(f,ashlar,rich,Y+5.259,.039,5.934,8.63)
  for(const v of [7.246,9.71]){
    upper(f,L-v,Y1+1.037,1.323,2.188)
    upper(f,L-v,Y2+.947,1.287,2.765)
  }
  for(const v of [15.986,17.607]){
    upper(f,L-v,Y1+.316,1.032,2.48)
    upper(f,L-v,Y2+.465,1.047,2.737)
  }
  for(const v of [19.097,20.719])upper(f,L-v,Y2+.402,1.034,2.727)
  gallery(f,x,Y1,4.329,0x354035,7)
  gallery(f,x,Y2,4.217,0x3a4b37,6)
  colours(f,x-2.085,Y1,-1,true)
  colours(f,x+2.085,Y1,1,false)
  for(let j=0;j<2;j++){
    const h=Y+6.867+j*.086
    wire(f,[[left,h-.304,.163],[x-2.346,h-.398,.156],[x+.254,h-.344,.075],[x+2.515,h-.304,.177],[m,h+.466,.185],[right,h+.808,.058]],.013,0x4f423a,33)
  }
}
export function dumpling(w,f,lot,edge,top){
  if(lot!==id||!(edge===2||edge===3))return false
  lettering(w)
  w.mats.dumplingBulb??=new T.MeshBasicMaterial({color:0xffefd0})
  f={...f,w}
  if(edge===2){
    turn(f,top,L-corner,L,false)
    consulate(f,top)
  }else turn(f,top,0,7.42,true)
  return true
}
