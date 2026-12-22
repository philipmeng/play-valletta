import * as T from 'three'
import {surface} from './storefront.js'
import {frame,light} from './theatreStreet.js'

// Our Lady of Damascus, Triq l-Arċisqof. Coordinates below are in the
// entrance elevation. The arcade, gates and bronze door occupy three
// different planes. See the April 2025 survey in the photo register.
const limestone='stone',cream='light',metal=0x232524,gilt=0xab8753
const pi=Math.PI,S=[-1,1],{sin,cos}=Math
function cut(f,u,y,d,points,depth,m){
  const polygon=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
  f.solid(u,y,d-depth,new T.ExtrudeGeometry(polygon,{depth,bevelEnabled:false}),m)
}
const curve=(r,n=24)=>Array.from({length:n+1},(_,i)=>[r*cos(pi*i/n),r*sin(pi*i/n)])
function over(f,u,y,d,r,t,depth,m=cream){
  cut(f,u,y,d,[...curve(r),...curve(r+t).reverse()],depth,m)
}
function arch(f,u,y,r,depth,h){
  cut(f,u,y,0,[...curve(r),[-r,h],[r,h]],depth,limestone)
  for(const [t,b,p] of [[0,.042,.035],[.043,.083,.073],[.129,.047,.091]])
    over(f,u,y,p,r+t,b,p+.021)
}
function arcade(w,f,y){
  const c=f.L*.5,h=y+5.412,r=1.516,b=.621
  for(const s of S){
    const u=c+s*(r+b/2)
    f.box(u,y+.31,-.382,b+.136,.631,.9,limestone)
    for(const [v,a,k,t] of [[.686,.383,.388,.124],[.816,.269,.371,.157],[.948,.301,.293,.076],
      [1.033,.27,.271,.064],[2.884,.211,.269,3.651],[4.712,.264,.237,.098],[4.811,.224,.249,.079]])
      f.column(u,y+v,-.361,a,k,t,cream,24)
    f.box(u,h-.295,-.351,.623,.569,.691,cream)
    surface(f,['gd-gable',500,375,[160,220,191,220,190,245,162,245]],u,h-.564,.015,.604,.512,
      (x,t)=>.033*Math.cos((x-.5)*2.9)*Math.sin(t*pi))
    for(const [a,w,t] of [[.063,.74,.116],[-.022,.831,.071],[.135,.87,.066]])
      f.box(u,h+a,-.354,w,t,w,cream)
    f.box(u,h+1.331,-.369,b,2.664,.738,limestone)
    const a=c+s*(r+b+1.176)
    arch(f,a,h,1.176,.738,2.664)
    const L=c-r-b-2.352,x=c+s*(c-L/2)
    f.box(x,y+3.627,-.369,L,8.898,.738,limestone)
    for(const v of [0,.113])f.box(x,h+v,-.34,L+.193,.098,.896,cream)
    light(w,f,c+s*2.257,h+1.062,.322)
  }
  arch(f,c,h,r,.738,2.664)
  // The triple rise across the roof is repeated on the drip moulding.
  const a=2.236,outline=[[-c,8.057],[-a,8.057],[a,8.057],[c,8.057],[c,8.237],[a,8.918],
    [a,9.599],[1.86,9.599],[0,10.129],[-1.86,9.599],[-a,9.599],[-a,8.918],[-c,8.237]]
  cut(f,c,y,0,outline,1.129,limestone)
  for(let i=4;i<outline.length-1;i++){
    const [x,v]=outline[i],[X,V]=outline[i+1]
    if(x===X)continue
    for(const [o,t,d] of [[.114,.081,.066],[.014,.124,.187],[-.109,.087,.091]])
      f.box(c+(x+X)/2,y+(v+V)/2-o,-.434,Math.hypot(x-X,v-V)+.068,t,1.116+d,cream,Math.atan((V-v)/(X-x)))
  }
}

// Interlocking quarter-circles repeat at both faces of each iron leaf.
// The small forged eyes are separate from the square outer frames.
function grille(f,u,y,d,b){
  const n=Math.round(b/.388),size=b/n,rows=6
  for(const s of S)f.box(u+s*(b/2-.021),y+1.295,d,.045,2.637,.042,metal)
  for(let j=0;j<=rows;j++)f.box(u,y+j*.401,d,b,.023,.024,metal)
  for(let i=1;i<n;i++)f.box(u-b/2+i*size,y+1.201,d,.023,2.421,.027,metal)
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
    if((i+j)%2===0)continue
    const x=u+(i+.5-n/2)*size,v=y+.401*(j+.5)
    for(let k=0;k<4;k++){
      const a=pi/2*k
      f.solid(x-size/2*(cos(a)-sin(a)),v-.2*(sin(a)+cos(a)),d,
        new T.TorusGeometry(size/2,.011,4,7,pi/2).rotateZ(a),metal)
      f.solid(x+.051*(cos(a)-sin(a)),v+.051*(cos(a)+sin(a)),d+.009,
        new T.TorusGeometry(.048,.009,4,8),metal)
    }
  }
}
function portal(f,y){
  const c=f.L/2,bronze=0x45453b
  // 28 reliefs from the door photograph. Raise the borders and bring
  // the centre of each panel forward independently of the bronze rails.
  f.box(c,y+1.943,.037,2.471,3.916,.076,metal)
  for(let j=0;j<7;j++)for(let i=0;i<4;i++){
    const x=c+(i-1.5)*.562,v=y+.087+j*.534
    const l=[45,102,160,217][i],r=l+50,t=[352,300,249,199,149,99,48][j]
    surface(f,['gd-door',375,500,[l,t,r,t,r,t+43,l,t+43]],x,v,.084,.54,.519,
      (u,h)=>.047*sin(pi*u)*sin(pi*h))
    frame(f,x,v+.26,.101,.554,.529,.034,bronze,.052)
    if(i===1||i===2)f.ball(c+(i-1.5)*.077,v+.063,.142,.024,.025,.024,gilt)
  }
  for(const s of S){
    const x=c+s*1.411
    f.box(x,y+.371,.24,.431,.842,.502,cream)
    f.column(x,y+2.474,.255,.164,.194,3.421,cream,18)
    for(const [h,r] of [[.805,.214],[.897,.203],[4.006,.218],[4.087,.239]])
      f.column(x,y+h,.267,r,r,.081,cream,17)
    cut(f,c,y,.221,[[s*.901,3.937],[s*1.223,3.614],[s*1.223,3.937]],.188,cream)
    const a=c+s*3.728
    f.box(a,y+1.992,.046,1.359,2.357,.059,cream)
    f.box(a,y+1.991,.116,1.222,1.563,.131,0x23322e)
    frame(f,a,y+2,.195,1.214,1.626,.051,bronze)
    surface(f,['gd-gate',500,375,[440,181,485,173,488,241,440,252]],a,y+1.614,.192,.776,.719)
    for(const h of [2.354,2.47])f.box(a,y+h,.206,.979,.031,.013,gilt)
    over(f,a,y+3.111,.154,.657,.117,.193)
  }
  f.box(c,y+4.013,.153,2.802,.21,.22,cream)
  over(f,c,y+4.118,.261,1.14,.292,.253)
  over(f,c,y+4.118,.343,1.413,.064,.299)
  for(let i=0;i<27;i++){
    const a=(i+.5)*pi/27
    f.solid(c+1.282*cos(a),y+4.118+1.282*sin(a),.27,new T.TorusGeometry(.064,.018,5,9),0xb49163)
  }
  surface(f,['gd-icon',375,500,[154,197,230,197,232,235,155,235]],c,y+4.121,.203,2.138,1.061,null,1.061)
}

function lantern(f,y){
  const x=f.L*.613,d=-8.204,h=y+10.894
  f.column(x,h,d,2.372,2.372,3.072,cream,20)
  for(let i=0;i<10;i++){
    const a=i*pi/5,g=new T.BoxGeometry(.613,1.64,.09).rotateY(a)
    f.solid(x+2.344*sin(a),h-.073,d+2.344*cos(a),g,0x554e40)
    f.column(x+2.369*sin(a+.312),h,d+2.369*cos(a+.312),.14,.156,2.821,limestone)
  }
  for(const v of [-1.209,1.272,1.471])f.column(x,h+v,d,2.538,2.538,.147,cream,30)
  f.ball(x,h+1.456,d,2.401,2.038,2.401,0xb65032,26)
  f.column(x,h+3.501,d,.204,.331,.224,metal)
  for(const t of [0,pi/2])f.box(x,h+3.845,d,.073,.825,.073,cream,t)
  const u=2.14,z=-10.73
  f.box(u,y+10.287,z,1.793,3.518,1.743,cream)
  for(const s of S)f.box(u+s*.681,y+12.874,z,.429,1.979,1.743,cream)
  for(const v of [11.853,13.889])f.box(u,y+v,z,1.911,.153,1.878,cream)
  for(const s of S)f.box(u+s*.461,y+14.046,z,1.073,.148,1.937,limestone,-s*.312)
  f.column(u,y+12.673,z,.215,.423,.619,metal,15)
  f.ball(u,y+12.266,z,.076,.143,.074,metal)
  surface(f,['gd-bell',500,375,[261,172,273,172,273,183,261,183]],u,y+12.368,z+.339,.638,.558)
}
export function damascus(w,face,ring,bottom){
  // The scallop relief is in deep shade in the reference. Bring the
  // stone back to the same value as the limestone immediately below it.
  const relief=w.mats['gd-gable']
  relief.customProgramCacheKey=()=>'damascus-scallop'
  relief.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\nfloat v=dot(diffuseColor.rgb,vec3(.22,.67,.11)); diffuseColor.rgb=(vec3(.14)+.74*sqrt(v))*vec3(1.21,.94,.62);')
  }
  const f=face(0),c=f.L/2,y=f.grade(c)+.289,L=face(1).L
  for(let j=0;j<4;j++)w.fence(...ring[j],...ring[(j+1)%4],.246)
  const height=y+9.567
  f.box(c,(height+bottom)/2,-(L+3.813)/2,f.L,height-bottom,L-3.813,limestone)
  f.box(c,y-.746,-1.925,f.L,1.466,4.293,cream)
  f.box(c,y-.217,-1.675,f.L,.171,4.38,limestone)
  f.box(c,y+7.55,-2.143,f.L,1.174,3.405,limestone)
  for(const s of S){
    const u=c+s*(c-.354)
    f.box(u,y+2.462,-3.216,.708,5.936,1.257,limestone)
    f.box(u,y+6.532,-2.208,.708,2.766,3.452,limestone)
  }
  portal(f.inset(3.813),y)
  lantern(f,y)
  arcade(w,f,y)
  for(const s of S)grille(f,c+s*3.315,y,.017,2.312)
  grille(f,c,y,.017,2.964)
}
