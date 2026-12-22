import * as T from 'three'
import {surface} from './storefront.js'

// The figure looks directly across the square towards the co-cathedral.
// Profiles run from the bottom hem through the coat, neck and crown.
// Each row carries a world height, the half-width, the extent either
// side of the ear plane and two readings on the upright photo proofs.
const coat=[
  [0,.427,.196,.19,248,708,253,536],
  [.036,.431,.199,.196,253,688,258,521],
  [.111,.387,.184,.181,231,642,235,471],
  [.177,.224,.145,.151,137,597,141,401],
  [.211,.126,.116,.116,88,565,83,363],
  [.237,.097,.099,.102,69,539,66,346]
]
const head=[
  [.216,.09,.08,.083,51,344,58,340],
  [.259,.091,.105,.088,54,326,61,322],
  [.281,.098,.139,.094,57,306,64,306],
  [.315,.112,.152,.104,65,279,67,289],
  [.376,.127,.144,.127,74,242,72,265],
  [.425,.13,.137,.142,77,209,71,244],
  [.472,.123,.136,.14,72,181,64,221],
  [.51,.102,.121,.122,59,157,52,205],
  [.537,.059,.076,.081,34,145,31,195],
  [.547,.002,.005,.006,2,139,2,190]
]
const bell=(x,y,a,b)=>Math.exp(-((x/a)**2+(y/b)**2))
// Model the brow, orbits, bridge, moustache, lips and jaw in depth so
// the silhouette survives the short, oblique walk around the plinth.
function relief(u,y){
  const a=Math.abs(u)
  return .018*bell(a-.049,y-.451,.042,.014)-.012*bell(a-.051,y-.421,.029,.016)
    +.008*bell(a-.077,y-.391,.03,.022)+.025*bell(u,y-.417,.014,.05)
    +.042*bell(u,y-.394,.019,.015)+.011*bell(a-.026,y-.389,.011,.008)
    +.015*bell(u,y-.367,.059,.013)+.006*bell(u,y-.339,.038,.009)
    -.006*bell(u,y-.35,.038,.005)+.011*bell(u,y-.311,.036,.014)
}

function sculpt(w,x,y,z,shape,rear){
  const face=shape===head,n=face?56:40
  const tex=rear?'pz-reverse':face?'pz-bronze':'pz-shoulder'
  const [width,height,cx]=rear?[740,555,385]:face?[660,440,326]:[540,720,280]
  const geometry=new T.PlaneGeometry(1,1,n,(shape.length-1)*8)
  const {position,uv}=geometry.attributes
  for(let i=0;i<position.count;i++){
    const t=uv.getX(i),v=uv.getY(i)*(shape.length-1)
    const k=Math.min(shape.length-2,Math.floor(v)),f=v-k
    const [h,r,front,back,dx,row,rx,rr]=shape[k].map((a,j)=>a+(shape[k+1][j]-a)*f)
    // Blend equal-angle sampling with equal spacing on the photograph.
    // Near the narrow crown, a pure sine would collapse neighbouring
    // texture samples against the edge of the photographed silhouette.
    const s=.87*Math.sin(Math.PI*(t-.5))+.13*(2*t-1)
    const c=Math.sqrt(Math.max(0,1-s*s)),u=r*s
    const skin=face?relief(u,h):.012*bell(Math.abs(u)-.066-(.233-h)*.625,h-.104,.048,.183)
    const d=(rear?-back:front)*c+(rear?0:skin*c)
    // Keep the rear and front vertices coincident along the two ears.
    position.setXYZ(i,rear?-u:u,h,d)
    const px=cx+(rear?rx:dx)*s
    uv.setXY(i,Math.min(width-3,Math.max(3,px))/width,1-(rear?rr:row)/height)
  }
  geometry.computeVertexNormals()
  w.mesh(geometry,tex,x,y,z,Math.PI/2)
}
export function mizzi(w){
  const X=330.58,Z=58.9,y=w.ground(X,Z),top=y+2.091
  const f={solid:(u,h,d,g,m)=>w.mesh(g,m,X+d,h,Z-u,Math.PI/2)}
  const base=(a,b,dx,dz,mat)=>w.box(X,y+(a+b)*.5,Z,dx,b-a,dz,mat)
  base(-.203,.114,1.364,1.681,'light')
  base(.114,.239,.743,.811,'stone')
  base(.239,.31,.648,.715,'light')
  base(.31,.874,.691,.761,'stone')
  base(.874,2.091,.658,.698,'light')
  w.block(X,Z,1.364,1.681,0,.213)
  w.block(X,Z,.745,.803,0)
  const p=q=>['pz-mizzi',750,1000,q]
  surface(f,p([258,729,523,729,527,939,257,930]),0,y+.31,.351,.759,.564)
  surface(f,p([285,294,515,287,522,723,268,723]),0,y+.875,.332,.696,1.216)
  // Rear surface photographed on the approach in March 2025.
  const back={solid:(u,h,d,g,m)=>w.mesh(g,m,X-d,h,Z+u,-Math.PI/2)}
  surface(back,['zak-axis',680,510,[264,382,297,383,292,451,261,451]],0,y+.876,.332,.695,1.214)
  for(const rear of [true,false])for(const profile of [coat,head])sculpt(w,X,top,Z,profile,rear)
  for(const s of [-1,1]){
    w.ball(X-.013,top+.371,Z+s*.131,.025,.041,.021,0x34312c,10)
    w.ball(X+.003,top+.374,Z+s*.136,.012,.024,.012,0x171914,8)
  }
  w.ball(X+.152,top+.168,Z,.026,.032,.023,0x3d3931,9)
  w.box(X,top+.007,Z,.267,.027,.771,0x433f37)
}
