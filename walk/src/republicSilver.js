import * as T from 'three'
import {glass} from './storefront.js'

// No. 218, beside the Malta Society of Arts. The doorway aligns with the
// second high grille east of no. 219 in ms-palazzo, not the POI centroid.
// https://www.voyagesetevasions.com/shopping/malte/la-valette/the-silversmith-s-shop.jpg
// https://ameblo.jp/peach00peach-sweetlove/entry-12933910780.html (September 2025)
// https://mindtrip.ai/attraction/valletta-malta/silversmiths-shop/at-X6wx6FZv
// These are reference views only. The lettering and displays below are drawn
// in code. Interior depth and individual pieces of jewellery are illustrative.
const wood=0x532a1e,edge=0x7a412d,shadow=0x281613,brass=0xb08a56,ivory=0xe8dbbf
const red=0x712322,coal=0x242320,silver=0xe2e5e1,arms=[-1,1]
const name='The Silversmith’s Shop'

export function republicSilver(w,f){
  const x=25.23,y=f.grade(x)
  const draw=lettering(w,f)
  entrance(w,f,x,y,draw)
  signs(f,x,y,draw)
  pavement(w,f,x,draw)
}

// A single atlas keeps the small serif inscriptions sharp at eye level.
function lettering(w,f){
  const sheet=document.createElement('canvas')
  sheet.width=1536;sheet.height=1024
  const c=sheet.getContext('2d'),ink='#251e1c',white='#fcf7e8',grey='#deddd8'
  const script=' "Snell Roundhand","Brush Script MT","URW Chancery L",Georgia,serif'
  const label=(word,x,y,width,size,color,face=script)=>{
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=color
    c.font=(face===script?'italic ':'')+size+'px '+face
    c.fillText(word,x,y,width)
  }
  const field=(x,y,b,h,color)=>{c.fillStyle=color;c.fillRect(x,y,b,h)}
  function cross(x,y,r,color){
    c.fillStyle=color;c.beginPath()
    for(let j=0;j<4;j++)for(const [u,v] of [[-.16,.16],[-.445,.97],[0,.68],[.445,.97]]){
      const a=-j*Math.PI/2
      c.lineTo(x+r*(u*Math.cos(a)-v*Math.sin(a)),y+r*(v*Math.cos(a)+u*Math.sin(a)))
    }
    c.closePath();c.fill()
  }
  field(0,0,1536,326,grey)
  label(name,766,142,1472,178,ink)
  label('M. Borg',124,278,198,45,ink,'Arial,sans-serif')
  label('Since 1972',1270,278,235,45,ink,'Arial,sans-serif')
  field(1432,230,84,80,'#981e22');cross(1474,270,37,white)
  field(0,332,1536,127,'#f0ece1')
  label(name,768,396,1430,121,'#6f1924')
  field(0,465,758,326,'#361d15')
  for(let i=0;i<125;i++)field(3+(i*73)%413,467+(i*71)%320,82+(i*53)%254,1,'#683b263d')
  for(const [t,px,py,b,s] of [['The',330,516,167,94],['Silversmith’s',379,624,635,111],['Shop',350,735,309,101]])
    label(t,px,py,b,s,white)
  cross(66,721,39,white);label('M. BORG',657,748,128,19,white,'Georgia,serif')
  field(768,467,169,110,'#f0ebdb');label('218',852,523,135,76,ink,'Georgia,serif')
  field(0,797,199,227,'#212324')
  for(const [i,line] of ['Our passion','is working','in silver'].entries())label(line,99,839+47*i,176,36,white)
  cross(100,990,21,white)
  // Earring cards and fine filigree. Discrete necklaces sit in front of
  // these at the bottom of each cabinet, behind reflective glazing.
  field(965,462,571,562,'#d3b287')
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
    const x=1010+i*121,y=563+j*174
    field(x-37,y-72,79,141,(i+j)%4?'#e9d7b2':'#674539')
    for(let k=0;k<2;k++){
      const px=x-15+k*33,py=y-2+(i*8+j*11)%31
      c.strokeStyle='#8e7363';c.lineWidth=4
      c.beginPath();c.moveTo(px,y-53);c.lineTo(px,py);c.stroke()
      for(const off of [0,-2]){
        c.strokeStyle=off?'#fafcf8':'#888077';c.lineWidth=off?3:5
        c.beginPath();c.ellipse(px+off,py+off,12,20,0,0,Math.PI*2);c.stroke()
      }
      cross(px,py,8,white)
    }
  }
  const tex=new T.CanvasTexture(sheet)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
  const mat=new T.MeshStandardMaterial({name:'Borg lettering',map:tex,roughness:.83,side:T.DoubleSide})
  return (rect,x,y,d,b,h,ry=0,rx=0)=>{
    const [a,k,ww,hh]=rect,g=new T.PlaneGeometry(b,h),uv=g.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,(a+uv.getX(i)*ww)/1536,1-(k+(1-uv.getY(i))*hh)/1024)
    g.rotateX(rx);g.rotateY(ry);f.solid(x,y,d,g,mat)
  }
}

function signs(f,x,y,draw){
  const {box,solid}=f
  for(const [d,w,h,depth,m] of [[.082,3.82,1.016,.19,wood],[.192,3.752,.979,.058,red],[.23,3.482,.746,.04,coal]])
    box(x,y+3.536,d,w,h,depth,m)
  draw([4,4,1528,317],x,y+3.536,.252,3.421,.694)
  // Folding white shade. Each fabric scallop has a rounded lower edge.
  const white=0xf0ece1,b=3.86,h=y+2.687
  box(x,y+2.86,.773,b,.052,1.411,white,0,.255)
  box(x,h,1.454,b,.062,.073,0xc5bdb1)
  box(x,h-.087,1.466,b,.158,.023,white)
  draw([5,336,1526,118],x,h-.086,1.48,1.854,.143)
  const hem=new T.Shape()
  hem.moveTo(-b/2,0);hem.lineTo(b/2,0)
  for(let i=0;i<15;i++){
    const a=b/2-i*b/15
    hem.quadraticCurveTo(a-b/30,-.144,a-b/15,0)
  }
  solid(x,h-.16,1.472,new T.ShapeGeometry(hem,6),white)
  for(const s of arms){
    box(x+s*1.851,y+2.82,.768,.036,.036,1.413,0xb7a58d,0,.245)
    box(x+s*1.851,y+2.59,.516,.03,.039,.965,0xaa9a83,0,-.27)
  }
  // The uphill side of the hanging sign has its cross on the left.
  const a=x-2.114
  box(a,y+3.088,.079,.107,1.339,.152,shadow)
  box(a,y+3.476,.881,.084,.086,1.76,wood)
  box(a,y+3.238,.332,.07,.078,.696,wood,0,-.71)
  for(const d of [.732,1.53])box(a,y+3.36,d,.024,.189,.026,coal)
  box(a,y+2.98,1.14,.084,.593,1.322,wood)
  for(const s of arms)draw([4,469,747,316],a+s*.044,y+2.98,1.14,1.297,.556,s*Math.PI/2)
  draw([773,472,159,100],a-.101,y+2.105,.078,.199,.125)
  box(a-.101,y+2.105,.032,.215,.142,.085,shadow)
  box(a+.165,y+1.67,.059,.247,.497,.106,ivory)
  box(a-.622,y+1.32,.052,.339,.213,.109,0xeae4d2)
  for(let i=0;i<6;i++)box(a+.165,y+1.82-i*.051,.114,.137+(i%2)*.027,.012,.01,0x837464)
  const emblem=new T.Shape()
  for(let j=0;j<4;j++)for(const [u,v] of [[-.019,.019],[-.058,.128],[0,.083],[.058,.128]]){
    const t=-j*Math.PI/2
    emblem.lineTo(u*Math.cos(t)-v*Math.sin(t),v*Math.cos(t)+u*Math.sin(t))
  }
  solid(a-.177,y+1.788,.09,new T.ExtrudeGeometry(emblem,{depth:.022,bevelEnabled:false}),0x9e6035)
}

// Open display leaves are hinged to the door posts. The arched glazed
// panels, solid bottom rails and the shelves share the same oblique frame.
function cabinet(w,f,x,y,s,draw){
  const angle=-s*.474,cos=Math.cos(angle),sin=Math.sin(angle)
  const pivot=x+s*1.343
  const at=(u,d)=>[pivot+cos*u+sin*d,.32+cos*d-sin*u]
  const place=(u,v,d,g,m)=>{
    const [a,b]=at(u,d)
    f.solid(a,y+v,b,g.rotateY(angle),m)
  }
  const box=(u,v,d,b,h,l,m)=>{
    const [a,bz]=at(u,d),[X,Z]=f.at(a,bz)
    w.box(X,y+v,Z,b,h,l,m,f.yaw+angle)
  }
  w.block(...f.at(pivot,.372),.898,.219,f.yaw+angle)
  const body=new T.Shape()
  body.moveTo(-.445,.27);body.lineTo(.445,.27);body.lineTo(.445,2.296)
  body.quadraticCurveTo(0,2.586,-.445,2.296);body.closePath()
  place(0,0,-.077,new T.ExtrudeGeometry(body,{depth:.118,bevelEnabled:false}),wood)
  box(0,.479,.061,.739,.315,.05,edge)
  box(0,.479,.092,.641,.228,.019,0x49201a)
  box(0,1.512,.062,.745,1.59,.067,0xe1bf8a)
  for(const j of arms){
    box(j*.393,1.494,.113,.057,1.686,.144,edge)
    box(j*.366,1.49,.183,.012,1.61,.012,brass)
  }
  for(let i=0;i<=5;i++){
    const t=.711+i*.315
    box(0,t,.148,.76,.019,.123,i%5?0xbdab83:edge)
    if(i===5)break
    if(i===1||i===3){
      const [a,b]=at(0,.099)
      draw([968,464,563,552],a,y+t+.157,b,.715,.291,angle)
    }else{
      for(let j=-1;j<=1;j++){
        const v=j*.231,scale=j===s?.8:1
        box(v,t+.121,.124,.191,.219,.043,(j+i+s)%3?0x5b392a:0x243134)
        const curve=new T.QuadraticBezierCurve3(new T.Vector3(-.069,.207,0),new T.Vector3(0,-.035,0),new T.Vector3(.069,.207,0))
        place(v,t+.002,.153,new T.TubeGeometry(curve,10,.005,4),silver)
        const pendant=i===2?new T.OctahedronGeometry(.024):new T.TorusGeometry(.024,.005,4,12)
        place(v,t+.066,.159,pendant.scale(scale,scale,1),j===s?0xd2b06e:silver)
      }
    }
  }
  const [a,b]=at(0,.195)
  // Use the street's reflective glass on a pane in the door's own plane.
  glass(w,{solid:(u,v,d,g,m)=>f.solid(u,v,d,g.rotateY(angle),m)},a,y+.727,b,.716,1.529)
  for(const h of [.483,2.16])box(-s*.433,h,.056,.047,.135,.062,brass)
}

function entrance(w,f,x,y,draw){
  const {box,column}=f
  box(x,y+.013,-1.03,1.922,.337,2.666,'light')
  box(x,y+.187,-1.053,1.914,.018,2.089,0x9d836b)
  box(x,y+2.66,-1.16,1.923,.123,2.39,0xad8062)
  box(x,y+1.374,-2.339,1.924,2.62,.077,shadow)
  const glow=new T.MeshBasicMaterial({color:0xffe1ac})
  for(const z of [-.477,-1.453,-2.083])column(x,y+2.589,z,.083,.09,.028,glow,12)
  for(const s of arms){
    box(x+s*.945,y+1.422,-1.181,.052,2.57,2.365,0xb1906a)
    box(x+s*.94,y+1.405,.029,.099,2.696,.221,wood)
    box(x+s*.891,y+1.403,.13,.022,2.52,.036,edge)
    box(x+s*.753,y+.575,-1.24,.346,.774,1.833,wood)
    box(x+s*.751,y+.988,-1.24,.369,.045,1.873,brass)
    box(x+s*.887,y+1.639,-1.358,.066,1.237,1.589,0x563922)
    for(const [j,h] of [1.021,1.399,1.793].entries()){
      box(x+s*.719,y+h,-1.36,.322,.032,1.562,ivory)
      box(x+s*.588,y+h+.314,-1.36,.012,.012,1.457,glow)
      draw([969,469,561,546],x+s*.733,y+h+.166,-1.35,1.322,.267,-s*Math.PI/2)
    }
    for(const d of [-.575,-2.116])box(x+s*.723,y+1.63,d,.326,1.241,.067,wood)
    glass(w,{solid:(u,v,d,g,m)=>f.solid(u,v,d,g.rotateY(-s*Math.PI/2),m)},x+s*.56,y+1.05,-1.35,1.475,1.14)
    cabinet(w,f,x,y,s,draw)
  }
  box(x,y+2.584,.047,1.921,.223,.201,wood)
  box(x,y+2.596,.16,1.794,.112,.034,shadow)
  for(let i=0;i<3;i++){
    const t=1+i*.389
    box(x,y+t,-2.135,1.226,.033,.324,edge)
    box(x,y+t+.346,-2.012,1.161,.016,.018,glow)
    draw([969,469,561,546],x,y+t+.19,-2.182,1.131,.276)
  }
  box(x,y+.582,-2.107,1.26,.81,.312,wood)
  glass(w,f,x,y+.976,-1.967,1.243,1.183)
  // Narrow revolving stand just inside the left jamb.
  column(x-.605,y+.953,-.194,.014,.014,1.533,brass)
  column(x-.605,y+.228,-.194,.134,.18,.066,coal)
  for(let i=0;i<4;i++)for(const s of arms){
    const a=x-.605+s*.076,b=y+.863+i*.208
    box(a,b,-.162,.146,.204,.11,i%2?0x144366:0x21557e)
    box(a,b+.05,-.106,.118,.047,.006,0x96ced4)
    box(a,b-.061,-.094,.156,.012,.013,silver)
  }
}

function pavement(w,f,x,draw){
  const {box,column,ball,grade,at}=f
  function planter(u,d,r,h,shrub){
    const base=grade(u)
    column(u,base+h/2,d,r,r*.61,h,shrub?0x935733:0x785137,10)
    column(u,base+h-.028,d,r+.02,r+.013,.068,shrub?0xb2764e:0x97704d,10)
    column(u,base+h+.007,d,r*.909,r*.908,.015,shadow,10)
    column(u,base+h+.161,d,.024,.034,.362,wood)
    for(let i=0;i<12;i++){
      const a=i*2.4,b=i<7?r*.73:r*.369,k=(i%3)*.043
      ball(u+Math.sin(a)*b,base+h+.241+(i<7?0:.192)+k,d+Math.cos(a)*b,r*.657,r*.86,r*.6,[0x42532c,0x69743d,0x31462b,0x60723f][i%4],6)
    }
    w.block(...at(u,d),r*2.27,r*2.27,f.yaw)
  }
  planter(x-2.056,.389,.194,.699,false)
  planter(x+2.031,.469,.293,.419,true)
  const a=x-2.577,b=grade(a),d=.839
  for(const s of arms){
    box(a,b+.447,d+s*.122,.481,.754,.039,coal,0,-s*.283)
    for(const j of arms)box(a+j*.231,b+.414,d+s*.132,.034,.865,.052,wood,0,-s*.283)
  }
  draw([3,800,193,221],a,b+.447,d+.144,.423,.654,0,-.283)
  box(a,b+.826,d,.516,.049,.069,wood)
  w.block(...at(a,d),.502,.54,f.yaw)

  // Small barred casement downhill from 218, with a pot on its sill.
  const u=29.65,g=grade(u)+1.019
  box(u,g+.764,.042,1.298,1.784,.125,'light')
  box(u,g+.758,.128,1.078,1.589,.06,shadow)
  for(const s of arms){
    box(u+s*.236,g+.76,.165,.396,1.452,.031,s===1?0x756452:0x302b2b)
    box(u+s*.48,g+.758,.203,.06,1.583,.086,wood)
  }
  for(const k of [-1,0,1])box(u+k*.268,g+.751,.211,.032,1.504,.049,coal)
  glass(w,f,u,g+.039,.183,.914,1.473)
  box(u,g-.056,.171,1.309,.121,.387,'light')
  box(u,g+.106,.295,.846,.212,.207,0x874b35)
  for(let j=0;j<9;j++)ball(u-.32+j*.08,g+.248+.067*Math.cos(j*3),.287,.086,.125,.092,j%2?0x647448:0x455734,6)
  w.block(...at(u,.199),1.307,.396,f.yaw)
}
