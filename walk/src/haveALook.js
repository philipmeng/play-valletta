import * as T from 'three'
import {surface,glass} from './storefront.js'

// Number 240, just past the HSBC return. The same dimensions open the
// building shell, the thin stone facing and the independent timber reveal.
export const lookOpening=[18.685,2.946,2.864,2.695]
const walnut=0x544031,black=0x232626,cream=0xeee6cd,green=0x24433f,brass=0xbca175
const metal=0x746e62,both=[-1,1]
function fascia(f,x,y){
  const canvas=document.createElement('canvas')
  canvas.width=1536;canvas.height=256
  const c=canvas.getContext('2d')
  c.fillStyle='#47352c';c.fillRect(0,0,1536,256)
  c.strokeStyle='#c8a574';c.lineWidth=4
  c.strokeRect(13,13,1510,230)
  c.lineWidth=1.5;c.strokeRect(23,23,1490,210)
  c.textBaseline='middle';c.textAlign='center';c.font='italic 151px Georgia, serif'
  for(const [offset,color] of [[7,'#1a1613'],[0,'#e6caa4']]){
    c.fillStyle=c.strokeStyle=color
    c.fillText('HAVE A LOOK 2',773+offset,132+offset,1345)
    c.beginPath();c.moveTo(736,206+offset);c.quadraticCurveTo(878,146+offset,1067,211+offset)
    c.quadraticCurveTo(1227,256+offset,1317,117+offset);c.lineWidth=6;c.stroke()
  }
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  f.box(x,y,.225,3.431,.642,.396,green)
  f.solid(x,y,.431,new T.PlaneGeometry(3.36,.591),new T.MeshStandardMaterial({
    name:'Have A Look 2 · timber fascia',map,emissive:0xffe0c1,emissiveMap:map,emissiveIntensity:.22,roughness:.621}))
}
function stand(w,f,u,d,postcards){
  const y=w.ground(...f.at(u,d)),b=postcards?.387:.332
  f.column(u,y+.927,d,.023,.023,1.814,metal)
  for(const s of both){
    f.box(u,y+.063,d+s*.144,b,.037,.028,metal)
    for(const k of both)f.ball(u+s*b*.422,y+.032,d+k*.144,.036,.041,.034,black,6)
  }
  f.box(u,y+.059,d,.089,.034,.323,metal)
  f.box(u,y+1.088,d,b,1.536,.255,black)
  surface(f,postcards?'cards':'prints',u,y+.334,d+.13,b-.023,1.516)
  for(const s of both){
    f.box(u+s*b*.493,y+1.079,d+.132,.013,1.57,.018,metal)
    for(let k=0;k<9;k++){
      f.box(u+s*(b*.5+.008),y+.397+.169*k,d,.025,.142,.204,[0xddd7bd,0xb87858,0x597e95,0x839273][(k+2*s+4)%4])
      f.box(u,y+.364+.169*k,d+.146,b+.019,.012,.012,metal)
    }
  }
  w.block(...f.at(u,d),b+.055,.362,f.yaw)
}
function bottles(f,u,y,d,width,rows,cols,stock){
  const colors=[0x822b24,0x394b29,0xba8031,0x556c69,0x2d3527,0x372e29,0x7c4a22]
  f.box(u,y+.19*rows,d-.147,width,.38*rows,.08,0x30271e)
  for(let j=0;j<rows;j++){
    const h=y+.38*j
    f.box(u,h,d,width,.031,.248,stock?cream:walnut)
    for(let k=0;k<cols;k++){
      const x=u+width*((k+.5)/cols-.5),n=(j*5+Math.floor(k/3)+stock)%7
      const c=colors[n],a=.156+.022*(j%3)
      f.column(x,h+.019+a*.5,d,.049,.049,a,c,8)
      f.column(x,h+a+.041,d,.019,.049,.054,c,8)
      f.column(x,h+a+.106,d,.019,.019,.085,c,7)
      f.column(x,h+a+.149,d,.022,.022,.027,n%2?brass:black,7)
      f.box(x,h+.093,d+.049,.075,.083,.011,[cream,0xf6d695,0xb43d36,0x93c4be][(n+j)%4])
      f.box(x,h+.113,d+.056,.055,.014,.004,n%3?0x394a36:0x702e16)
    }
  }
}
export function haveALook(w,f){
  const [x,b,D,h]=lookOpening,y=f.grade(x),{box}=f
  box(x,y+.036,-D/2,b,.118,D,0xaa9177)
  box(x,y+h-.023,-D/2,b,.041,D,0xddc9a9)
  for(const s of both){
    box(x+s*(b/2-.017),y+h/2,-D*.5,.037,h,D,0xb09a7a)
    box(x+s*1.559,y+1.345,.175,.185,2.691,.303,green)
    box(x+s*1.558,y+1.35,.342,.127,2.648,.032,0x436059)
    box(x+s*1.561,y+.234,.236,.252,.446,.309,walnut)
  }
  // The terrace view only shows stock at the front edge. Use separate
  // shelving behind it so looking in from either pavement has real parallax.
  surface(f,'entry',x,y+.102,-D+.045,b-.09,h-.148)
  bottles(f,x-.58,y+.16,-D+.309,1.531,6,12,0)
  box(x+.883,y+.682,-.638,.981,1.234,1.209,0x45332a)
  box(x+.888,y+1.319,-.629,1.04,.057,1.314,cream)
  bottles(f,x+.873,y+1.353,-.209,.915,3,7,1)
  for(const k of [-1.377,-.657,.428,1.401])box(x+k,y+1.352,.079,.058,2.583,.126,green)
  glass(w,f,x+.914,y+.135,.141,.908,2.427)
  box(x+.854,y+.41,.137,.959,.657,.119,0x563527)
  box(x-.989,y+1.287,-.652,.821,2.374,.689,0x26322e)
  bottles(f,x-.984,y+.214,-.232,.731,5,6,2)
  glass(w,f,x-.984,y+.202,.122,.661,2.325)
  const glow=w.mats.lookGlow??=new T.MeshBasicMaterial({name:'Number 240 · case lights',color:0xffdfa5})
  for(const z of [-.371,-1.889])box(x,y+h-.062,z,1.279,.022,.099,glow)
  fascia(f,x,y+2.983)
  // Short striped canvas blind under the balcony. Each stripe has its
  // own scalloped lower edge. The brackets sit outside the timber sign.
  const count=19,width=3.565/count
  for(let j=0;j<count;j++){
    const u=x+(j-(count-1)*.5)*width,c=j%2?cream:0x637d77
    box(u,y+3.232,.788,width+.001,.044,1.267,c,0,.177)
    box(u,y+3.051,1.399,width+.001,.155,.023,c)
    f.solid(u,y+2.979,1.413,new T.CircleGeometry(width*.5,10,Math.PI,Math.PI).scale(1,.84,1),c)
  }
  for(const s of both)box(x+s*1.728,y+2.912,.834,.032,.046,1.222,metal,0,-.293)
  stand(w,f,x-1.18,.574,true)
  stand(w,f,x-.721,.479,false)
  w.block(...f.at(x,.167),3.307,.391,f.yaw)
}
