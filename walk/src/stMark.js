// The long outer wall of the Falconeria faces St Mark. Walk up either
// flight of stairs to find the same roof only one storey above Melita.
import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaWire,annaPipe,annaRail,annaUnit} from './annaStreet.js'
import {gallery,sash,ledge,metal} from './ursulaCentral.js'
import {arc,crown,pediment} from './merchantsStone.js'
import {surface,glass} from './storefront.js'

const stores=446785512,hotel=553336257,palace=400118168,pupi=730429476,sotto=730429477
const stone='stone',old='dark',pale='light',cream=0xe4dfce,grey=0x686d70,iron=0x22272a
const black=0x151717,pine=0x23443d,sage=0x587263,brown=0x57372a,oak=0x8c5327
const red=0x852032,port=0x672637,blue=0x39536b,sky=0x788f9d,brass=0xb69555
const S=[-1,1],pi=Math.PI
const patch=(key,q,w=416,h=311)=>['sm-'+key,w,h,q]
const relief=(s,t)=>Math.sin(pi*s)*Math.sin(pi*t)*(.076+.014*Math.cos(10*pi*s)*Math.cos(6*pi*t))
const vent=patch('works',[153,38,196,37,196,86,154,86])
const plans=new Map()
function row(id,e,profile,openings=[]){
  plans.set(id*10+e,{profile,doors:openings.map(([centre,width,depth,height,c,r=0,kind])=>
    ({centre,width,depth,height,c,r,kind}))})
}
for(const e of [0,1,3])row(stores,e,[[Infinity,-11.39]])
row(stores,2,[[12,-11.39]],[
  [3.89,1.61,.54,3.26,pine],[15.01,2.065,.685,3.47,pine,.77],
  [25.282,2.53,.559,3.32,pine,.353,'store'],[33.31,1.92,.794,3.184,pine],
  [44.43,2.343,.998,3.165,iron,0,'cafe']
])
row(stores,4,[[Infinity,-11.39]],[
  [3.828,1.55,.523,3.208,pine,.57],[10.638,1.606,.506,3.433,pine,.51],
  [17.519,1.775,.596,3.33,pine,.449],[24.687,2.041,.776,3.369,iron,.464],
  [31.936,1.687,.604,3.18,pine,.56],[37.974,1.195,.507,2.374,pine,.342],
  [43.62,1.736,.523,2.057,pine,.304],[49.461,1.473,.568,2.122,pine,.394]
])
row(stores,5,[[Infinity,-11.39]],[[6.953,1.657,.646,2.894,pine,.274]])
row(hotel,5,[[3,16.958]],[
  [2.441,2.229,1.272,3.587,brown,.59,'bar'],[6.777,2.045,1.651,3.604,brown,0,'lobby'],
  [10.945,1.432,1.16,3.366,iron,0,'glazing']])
row(hotel,0,[[4,16.958],[6,19.345]],[[18.902,1.654,.551,2.746,red],[22.174,1.118,.454,2.655,red]])
row(palace,4,[[2,19.345],[4,8.326],[6,1.535],[9,-1.226],[11,-3.366]],[
  [2.299,1.353,.494,2.706,red],[6.058,1.26,.623,2.993,red],
  [9.801,1.183,.477,2.63,port],[12.981,1.695,.687,4.034,port,.674],
  [16.132,1.239,.47,2.491,port],[20.46,1.57,.723,3.228,brown,.634],
  [24.72,1.183,.568,2.694,pine],[28.222,1.513,.56,2.84,grey],
  [31.61,1.27,.451,2.89,pine,.368],[35.622,1.186,.45,2.714,blue,.524],
  [40.985,1.22,.631,3.162,blue],[44.048,1.596,.446,3.099,oak,.573]
])
row(palace,5,[[4,-3.366],[6,-1.059],[9,1.564],[11,-.508],[13,.597]],[
  [2.265,1.416,.582,2.984,blue,.235],[5.336,1.056,.492,2.664,grey],
  [10.983,1.419,.51,3.321,brown],[14.092,1.416,.611,3.123,grey],
  [19.68,1.749,.642,3.552,oak,.768],[24.267,1.192,.473,2.846,pine],
  [27.24,1.324,.557,2.814,port,.26],[31.882,1.158,.472,2.695,cream],
  [36.65,2.547,.456,3.003,pine,.214],[42.392,1.527,.632,3.123,oak],
  [47.512,1.223,.518,2.746,grey],[50.231,1.142,.594,2.805,sage,.565]
])
row(palace,6,[[2,.597],[4,2.224],[7,4.662]],[
  [2.226,1.421,.429,2.697,sage],[7.346,1.6,.489,3.041,grey,.552],
  [11.511,1.288,.593,3.203,brown],[17.422,1.154,.472,2.627,pine],
  [21.38,1.346,.516,2.913,cream,.452],[22.916,1.241,.51,2.857,cream,.454],
  [26.72,1.649,.52,2.975,pine]
])
row(palace,7,[[2,4.662]],[[3.78,1.313,.472,2.61,oak]])
row(palace,8,[[2,4.662],[5,15.548],[9,16.09],[10,8.72]],[
  [2.46,1.457,.456,2.805,pine],[5.678,1.376,.613,2.896,port],
  [10.08,2.526,.604,3.113,grey],[15.427,1.519,.581,3.246,blue],
  [21.84,1.394,.541,2.926,pine],[29.882,1.697,.656,3.228,brown,.416],
  [34.688,1.363,.569,2.864,sage],[37.367,1.245,.491,2.79,grey]
])
row(palace,9,[[1,8.72],[5,16.09],[8,16.34],[9,15.466],[11,8.525]],[
  [1.631,1.483,.608,2.897,grey],[6.881,1.314,.507,2.928,pine],
  [12.632,1.588,.671,3.15,oak,.347],[19.733,1.761,.654,3.023,pine],
  [25.831,1.19,.527,2.659,cream],[31.262,1.661,.618,3.147,port,.515],
  [37.754,1.681,.759,3.18,pine,0,'laparelli'],[42.57,1.329,.479,2.873,pine]
])
row(pupi,1,[[2,12.347],[5,13.904],[8,12.866],[10,11.839]],[
  [2.245,1.354,.532,3.164,pine],[6.573,1.229,.612,2.845,iron,.437],
  [11.02,1.672,.628,3.236,port,.609],[15.499,1.26,.58,2.756,oak],
  [20.88,1.72,.641,3.072,brown,.335],[25.727,1.214,.543,2.866,pine],
  [28.15,1.767,1.162,3.127,iron,.302,'pupi'],[32.37,1.392,.512,2.828,pine],
  [36.14,1.464,.589,3.041,grey],[39.762,1.365,.553,2.858,blue]
])
row(sotto,1,[[2,11.167],[6,10.759],[8,16.852],[11,16.321]],[
  [2.183,1.44,.567,2.954,oak],[6.19,1.233,.523,2.716,pine,.577],
  [10.448,1.218,.531,2.845,iron],[15.661,1.522,.629,3.082,pine],
  [21.028,1.409,.644,2.91,blue,.474],[25.272,1.282,.516,2.769,brown],
  [31.229,1.34,.633,2.923,grey],[36.096,1.886,.548,2.844,oak],
  [38.06,1.336,1.241,3.011,pine,0,'sotto'],[42.429,1.225,.527,2.711,pine]
])
row(pupi,2,[[3,11.839],[6,13.137],[9,16.613],[12,16.824]],[
  [2.052,1.272,.468,3.011,blue],[8.851,1.584,.476,2.986,oak,.537],
  [13.481,1.682,.679,3.078,grey],[19.62,1.51,.783,3.294,pine,.556,'bonheur'],
  [23.104,1.209,.511,2.896,pine],[28.518,2.168,.45,2.92,grey],
  [33.927,1.51,.663,3.065,blue],[40.434,1.224,.53,2.645,sky],
  [44.301,1.405,.64,3.086,blue],[47.985,2.792,.512,3.053,grey,0,'hastings']
])
// Domestically scaled returns to the west. Heights split at the changes
// in the surface model. Individual door positions here are estimates.
function houses(id,e,profile,points){
  row(id,e,profile,points.map(([x,c,b,h,r])=>[x,b,.39+.093*b,h,c,r]))
}
houses(pupi,0,[[3,16.824],[5,14.853],[9,12.923],[12,12.347]],[
  [2.547,blue,1.49,3.11],[6.272,blue,1.27,2.81],[10.128,oak,1.78,3.21,.718],
  [15.266,sage,1.23,2.76],[20.779,brown,1.52,3.046],[25.38,iron,2.15,2.87],
  [32.375,sky,1.31,2.91,.58],[36.701,grey,1.19,2.8],[41.313,pine,1.58,3.13,.36],[47.2,pine,1.429,3.17]])
houses(pupi,3,[[3,16.824],[5,17.944],[8,16.973],[10,16.824]],[
  [2.404,sky,1.47,3.08],[6.117,grey,1.093,2.722],[11.21,oak,1.56,3.16,.638],
  [17.366,pine,1.26,2.92],[22.17,pine,1.614,2.97],[27.672,cream,1.193,2.775],
  [33.17,iron,1.214,2.888],[36.91,blue,1.62,3.076,.574],[40.144,blue,1.29,2.97]])
houses(sotto,0,[[3,16.026],[5,17.117],[8,11.898],[10,11.566],[12,11.167]],[
  [2.783,blue,1.23,2.936],[6.59,grey,1.5,3.14],[11.398,pine,1.361,2.79],
  [16.481,oak,1.72,3.295,.618],[21.071,pine,1.356,2.89],[27.636,cream,1.176,2.68],
  [32.256,sky,1.51,3.215,.461],[38.147,pine,1.423,3.2],[43.724,grey,1.33,2.723],[47.67,pine,1.58,3.08]])
houses(sotto,2,[[3,16.321],[6,14.246],[10,12.662],[13,12.889]],[
  [2.813,pine,1.217,2.884],[8.116,oak,1.51,3.13],[12.124,grey,1.723,3.058,.623],
  [17.573,iron,2.305,3.181],[22.982,pine,1.539,3.055],[27.483,pine,1.161,2.946],
  [32.141,sage,1.244,2.762],[37.247,port,1.373,2.995,.634],[44.93,blue,1.603,3.088],[49.24,grey,1.103,2.669]])
houses(sotto,3,[[3,12.889],[5,14.138],[8,18.006],[11,16.026]],[
  [2.521,grey,1.545,3.044],[7.085,pine,1.385,2.966,.633],[11.108,port,1.677,3.243],
  [17.621,blue,1.31,2.81],[22.408,oak,1.396,3.047],[26.417,sage,1.233,2.735],
  [32.324,pine,1.469,2.91],[37.291,pine,2.271,3.13],[42.462,blue,1.384,3.11]])

export const stMarkCuts=(id,e)=>plans.get(id*10+e)?.doors
export function stMarkRoofs(id,e,bays){
  const plan=plans.get(id*10+e)
  if(plan)for(const [i,b]of bays.entries())b.roof=plan.profile.find(([end])=>i<end)[1]
}

// Recesses keep the public collision line at the threshold. The jambs,
// soffit and doors remain visible even when looking obliquely from uphill.
function text(f,x,y,d,b,h,lines,bg,fg,font='Arial'){
  const c=document.createElement('canvas')
  c.width=Math.min(1024,Math.ceil(b*330));c.height=Math.min(588,Math.ceil(h*420))
  const k=c.getContext('2d'),W=c.width,H=c.height
  k.fillStyle=bg;k.fillRect(0,0,W,H)
  k.textBaseline='middle';k.textAlign='center';k.fillStyle=fg
  k.font='bold '+H*.73/lines.length+'px '+font
  lines.forEach((line,j)=>k.fillText(line,W/2,H*(j+.545)/lines.length,W*.936))
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  const mat=new T.MeshStandardMaterial({map});mat.name='Valletta · '+lines.join(' ')
  f.solid(x,y,d,new T.PlaneGeometry(b,h),mat)
}
function recess(f,o){
  const {centre:x,width:b,depth:d,height:h,c,r}=o,y=f.grade(x)
  f.box(x,y+.023,-d/2,b,.098,d+.059,'paving')
  f.box(x,y+h-.041,-d/2,b,.09,d,c)
  for(const s of S)f.box(x+s*(b/2-.022),y+h/2,-d/2,.048,h,d,stone)
  f.box(x,y+h/2,-d+.012,b,h,.033,black)
  if(r&&o.kind!=='store')arc(f,x,y+h-r,.086,b,r,.139,.178,stone)
  return y
}
function shop(f,o){
  const {centre:x,width:b,depth:d,height:h,c,kind:k}=o,y=recess(f,o),end=-d+.051
  if(k==='hastings'){
    for(let j=0;j<31;j++)f.bar(x,y+.057+j*.094,end,b,.087,.041,j%3?0x99988d:0x939388)
    f.box(x,y+h+.222,.142,b+.217,.573,.229,cream)
    surface(f,patch('hastings',[104,251,152,234,151,256,104,270],332,416),x,y+h-.039,.261,b+.17,.528)
    return
  }
  const lobby=k==='lobby',food=k==='pupi'||k==='sotto'
  if(food){
    // Looking down into the basement, with the open leaf folded against
    // the left wall. A dark landing hides the end of the shallow cut.
    f.box(x,y+2.39,end,b-.1,.93,.06,0x735346)
    f.bar(x,y+2.58,end+.05,.29,.072,.08,0xffdf97)
    for(let j=0;j<4;j++)f.bar(x,y+.05-j*.079,-.192-j*.242,b-.171,.062,.244,0x645041)
    for(const s of S)f.bar(x+s*b*.473,y+1.5,-.482,.067,2.947,.836,c)
    for(const s of S)f.bar(x+s*(b/2+.035),y+h/2,.081,.093,h,.164,c)
    f.box(x,y+h+.187,.1,b+.071,.462,.239,k==='sotto'?brown:iron)
    text(f,x,y+h+.184,.226,b+.015,.422,k==='sotto'?['SOTTO','P I Z Z E R I A']:['I  P U P I','P I Z Z E R I A'],
      k==='sotto'?'#633827':'#182433','#fff4d3',k==='sotto'?'Arial':'Georgia')
    const side=x+b/2+.772
    f.box(side,y+2.094,.13,.911,1.025,.175,c)
    f.bar(side,y+2.094,.229,.786,.915,.023,cream)
    for(let i=0;i<14;i++)for(const s of S)
      f.bar(side+.174*s,y+2.458-i*.055,.247,i%4?.277:.167,i%4?.006:.017,.01,i%4?0x756d5b:port)
    glass(f.w,f,side,y+1.645,.263,.779,.899)
    for(const s of S)f.bar(x+s*(b/2+.117),y+h+.094,.144,.055,.203,.069,brass)
    if(k==='pupi')text(f,x-b/2-.254,y+1.64,.172,.176,.141,['37'],'#ddd3b8','#24201b')
    return
  }
  surface(f,lobby?'enoteca':'cafe',x,y+.089,end,b-.114,h-.241)
  const m=lobby?brass:c
  const a=-d*.645
  for(const v of [-.47,0,.47])f.bar(x+v*b,y+h/2,a,.068,h,.071,m)
  for(const v of [.068,.748,.965])f.bar(x,y+h*v,a,b,.084,.082,m)
  for(const s of S)f.bar(x+s*.106,y+1.39,a+.077,.026,.668,.045,brass)
  glass(f.w,f,x,y+.09,a+.032,b-.141,h-.227)
  if(k==='cafe'){
    const sign=patch('ramp',[96,136,126,133,130,173,100,175])
    f.box(x,y+h+.75,.188,1.177,1.375,.236,0x586261)
    surface(f,sign,x,y+h+.122,.319,1.119,1.266)
    f.box(x,y+h+.031,.587,b+1.14,.102,1.242,cream,0,.126)
    f.bar(x,y+h-.051,1.193,b+1.218,.124,.052,grey)
    for(const s of S)f.bar(x+s*b*.412,y+h+.22,.492,.039,.057,1.105,iron,0,.437)
  }
}

// Trace the eroded stone and the diamond grille in Falconeria 04. Each
// row is height on the 416px proof and the left and right silhouettes.
// The perimeter returns into the wall, leaving no rectangular backing.
function storeCarving(f,x,y){
  const border=[[59,198,211],[63,186,222],[73,177,232],[77,164,240],
    [79,97,243],[82,86,259],[84,81,302],[94,78,319],[102,65,321],
    [112,68,324],[121,74,337],[132,65,333],[140,73,340],[150,82,331],
    [159,90,326],[168,76,345],[177,65,338],[184,77,347],[195,93,346],
    [202,85,337],[211,72,333],[218,69,345],[225,58,350],[236,52,343],
    [245,49,352],[253,51,356],[260,78,369],[269,84,359],[276,82,350],
    [283,90,330],[287,151,276],[291,190,214]]
  // Use a regular grid inside each slice so the lip, pierced opening,
  // worn leaves and horizontal ledge have independent depth.
  const pos=[],uv=[],idx=[],nx=88,rows=[]
  for(let i=1;i<border.length;i++){
    const a=border[i-1],b=border[i],n=Math.ceil((b[0]-a[0])/2)
    for(let j=0;j<n;j++)rows.push(a.map((v,k)=>v+(b[k]-v)*j/n))
  }
  rows.push(border.at(-1))
  const bump=t=>Math.exp(-t*t)
  for(const [j,[v,l,r]] of rows.entries())for(let i=0;i<=nx;i++){
    const u=l+(r-l)*i/nx,t=Math.hypot((u-202)/47,(v-161)/52)
    const borderDist=Math.min(u-l,r-u,v-59,291-v)
    const shoulder=Math.min(1,borderDist/11)
    const side=Math.hypot((Math.abs(u-202)-93)/32,(v-142)/48)
    const leaves=.018*Math.cos(u*.185+v*.13)*Math.sin(v*.128)
    const depth=.071+.108*bump((t-1.14)*6)+.047*bump((t-1.36)*8)+
      .063*bump((side-1)*4)+.102*bump((v-266)/12)+leaves
    const projection=t<.934?.029:.012+shoulder*depth*Math.min(1,(t-.9)*7)
    const k=pos.length/3
    pos.push((u-202)*.00942,(291-v)*.00958,projection)
    uv.push(u/416,1-v/311)
    if(i&&j)idx.push(k-nx-2,k-1,k,k-nx-2,k,k-nx-1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  f.solid(x,y+3.774,0,g,'sm-oculus')
  // Bars are clipped to the ellipse, crossing just in front of the
  // photographed ironwork. The back of the vent stays dark in sunlight.
  for(const s of S)for(let i=-3;i<=3;i++){
    const t=i*.247,l=Math.sqrt(1-t*t)
    f.bar(x+t*.312,y+5.019-s*t*.349,.054,.923*l,.016,.021,0x51452d,s*.837)
  }
}
function storeArch(f,o,y){
  const {centre:x,width:b,depth:d,height:h,r}=o
  const shape=new T.Shape()
  shape.moveTo(-b/2,h+.035)
  for(let i=0;i<=40;i++){
    const a=pi*(1-i/40)
    shape.lineTo(Math.cos(a)*b/2,h-r+Math.sin(a)*r)
  }
  shape.lineTo(b/2,h+.035);shape.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(shape,{depth:d+.041,bevelEnabled:false}),stone)
  // The original arch was a shallow segment. The individual stones
  // follow its ellipse instead of a semicircle over a rectangular void.
  for(let j=0;j<11;j++){
    const q=new T.Shape()
    for(const side of [0,1])for(let i=0;i<=5;i++){
      const a=pi*(j+.009+.982*(side?5-i:i)/5)/11
      const X=Math.cos(a)*(b/2+.2*side),Y=Math.sin(a)*(r+(j===5?.272:.172)*side)
      if(!side&&!i)q.moveTo(X,Y)
      else q.lineTo(X,Y)
    }
    q.closePath()
    f.solid(x,y+h-r,.04,new T.ExtrudeGeometry(q,{depth:j===5?.142:.086,bevelEnabled:false}),j%3===0?pale:stone)
  }
}


function warehouse(f,e,doors){
  for(const o of doors){
    if(o.kind==='cafe')shop(f,o)
    else if(o.kind==='store'){
      const y=recess(f,o),x=o.centre
      surface(f,patch('store',[72,222,226,222,227,411,69,411],311,416),x,y+.041,-o.depth+.046,2.508,3.254,null,.337)
      storeArch(f,o,y)
      storeCarving(f,x,y)
      f.box(x,y+6.245,.069,.415,.269,.121,iron)
    }else annaDoor(f,o,o.c,o.r,true)
  }
  if(e===2){
    for(const u of [7.63,18.78,30.328,40.682]){
      const y=f.grade(u)
      annaGrate(f,u,y+2.934,1.274,2.463)
      // A second lattice sits in the vertical bars, set back from the rim.
      surface(f,vent,u,y+2.961,.09,1.214,2.372)
      for(let j=0;j<8;j++)f.bar(u,y+3.125+j*.287,.108,1.243,.029,.027,pine)
      annaGrate(f,u+.19,y+.15,.848,.816)
    }
    for(const u of [1.28,21.191,37.654])annaPipe(f,u,f.grade(u)+.081,-11.628-f.grade(u),pine)
    for(const u of [11.128,28.441]){
      f.box(u,-10.693,-1.493,.782,1.76,.963,stone)
      f.box(u,-9.795,-1.493,1.074,.162,1.274,pale)
      f.box(u,-10.336,-.995,.36,.457,.071,iron)
    }
    for(const u of [2.112,39.202,46.927])f.box(u,-16.55,.08,.398,.603,.113,0x48574e)
  }
  if(e===3){
    // Almost blind party wall. Follow the changes in pitch of the old drain.
    const lead=0x544234
    for(const path of [[[5.613,-11.59],[5.62,-15.3],[.76,-18.008],[.752,-18.641]],
      [[9.612,-11.63],[9.59,-17.247],[14.119,-19.736],[14.115,-21.632]],
      [[21.48,-11.557],[21.47,-19.192],[18.652,-20.267],[18.647,-22.979]]])
      for(let i=1;i<path.length;i++){
        const [a,y]=path[i-1],[b,v]=path[i]
        f.bar((a+b)/2,(y+v)/2,.145,Math.hypot(b-a,v-y)+.038,.104,.095,lead,Math.atan2(v-y,b-a))
      }
    for(let j=0;j<7;j++){
      f.bar(.589+j*.433,-12.834,.308,.047,.057,.623,iron)
      f.bar(.589+j*.433,-12.755,.604,.046,.16,.046,iron)
    }
    for(const u of [15.612,22.673])annaGrate(f,u,-16.671,1.109,1.726)
    for(let n=0;n<5;n++){
      const a=.376+n*4.794,b=a+4.794
      const y=f.grade(a)+.946,v=f.grade(b)+.946
      f.bar((a+b)/2,(y+v)/2,.199,Math.hypot(b-a,v-y)+.031,.062,.056,pine,Math.atan2(v-y,b-a))
      for(const x of [a,(a+b)/2,b])f.bar(x,f.grade(x)+.932,.117,.054,.096,.198,pine)
    }
  }
  if(e===4){
    for(const x of [3.828,10.638,17.519,24.687,31.936,37.974,43.62,49.461]){
      const y=-16.965
      f.box(x,y+1.302,.057,1.409,2.637,.074,iron)
      surface(f,vent,x,y,.109,1.39,2.575)
      for(let j=-3;j<=3;j++)f.bar(x+j*.196,y+1.297,.134,.023,2.589,.029,pine)
      for(let j=1;j<=3;j++)f.bar(x,y+j*.64,.135,1.405,.038,.033,pine)
      ledge(f,x,y-.011,1.839,.303)
      for(let j=-2;j<=2;j++){
        f.column(x+j*.282,y-.514,.127,.071,.054,.604,stone,7)
        f.ball(x+j*.282,y-.539,.126,.109,.144,.1,pale)
      }
      ledge(f,x,y-.869,1.668,.236)
      const base=f.grade(x)
      annaGrate(f,x,base+4.429,1.226,x===24.687?3.102:1.613)
      if(x===24.687)annaRail(f,x,base+4.424,1.43,iron,.293)
    }
    const x=21.12
    f.box(x,-19.178,.115,2.46,1.719,.232,old)
    surface(f,patch('shield',[111,78,293,78,303,217,110,216]),x,-20.088,.24,2.55,1.893,relief)
    f.box(x,-22.174,.112,11.918,.464,.186,cream)
    surface(f,patch('factory',[25,616,956,626,959,660,17,647],960,717),x,-22.381,.213,11.898,.422)
    surface(f,patch('works',[233,261,339,264,340,301,234,304]),28.61,-23.233,.059,3.277,1.034)
    // The new enamel street plate sits near the upper flight.
    surface(f,patch('name',[39,78,386,74,385,249,38,253],416,312),1.139,f.grade(1.139)+2.301,.112,.682,.341)
    for(const u of [7.486,14.013,23.089,30.418,45.391])annaPipe(f,u,f.grade(u)+.064,-11.489-f.grade(u),0x684634)
    for(const u of [5.507,12.96,26.745,33.66])f.box(u,-12.453,.045,.314,.338,.113,iron)

  }
  if(e===5){
    for(const x of [2.34,12.351])annaGrate(f,x,-15.905,1.32,3.779)
    f.box(15.992,-16.684,.077,1.78,2.904,.114,old)
    for(let i=0;i<7;i++)f.bar(15.234+.247*i,-16.674,.167,.059,2.833,.104,grey)
  }
}
// The two flags project from the *ends* of the open stone balcony.
// Slack in the lower cloth leaves both signs readable from street level.
function flag(f,x,y,right){
  const pole=new T.CylinderGeometry(.022,.029,3.077,8).rotateX(.72)
  f.solid(x,y+1.163,1.889,pole,iron)
  f.ball(x,y+2.338,2.919,.065,.065,.065,brass)
  function panel(a,b,c){
    const g=new T.PlaneGeometry(1,1,8,8),p=g.attributes.position
    for(let j=0;j<p.count;j++){
      const s=p.getX(j)+.5,t=a+(b-a)*(.5-p.getY(j))
      p.setXYZ(j,(right?1:-1)*(.86*s+.098*Math.sin(s*9+t*2)),2.303-1.251*t-.697*s,
        2.874-1.103*t+.39*s+.095*Math.sin(s*8-t*3))
    }
    g.computeVertexNormals()
    f.solid(x,y,0,g,new T.MeshStandardMaterial({side:T.DoubleSide,color:c}))
  }
  if(right){
    panel(0,1,0x143c80)
    for(let j=0;j<12;j++){
      const a=j*pi/6,s=.48+.23*Math.cos(a),t=.5+.164*Math.sin(a)
      f.ball(x+.86*s+.098*Math.sin(s*9+t*2),y+2.303-1.251*t-.697*s,
        2.874-1.103*t+.39*s+.095*Math.sin(s*8-t*3),.028,.022,.023,0xf4c354,5)
    }
  }else{panel(0,.5,cream);panel(.5,1,0xb82330)}
}
function hotelWindow(f,x,y,h,b=1.31,open=false){
  sash(f,x,y,b,h,red,open?'o':'l')
  const board=patch('side',[137,158,142,161,142,174,137,171],277,416)
  if(open){
    for(const s of S)surface(f,board,x+s*(b*.756+.04),y+.08,.243,b*.425,h-.147)
  }else {
    surface(f,board,x,y+.07,.189,b-.136,h-.143)
    f.bar(x,y+h*.5,.247,.061,h-.114,.049,red)
    for(let j=0;j<14;j++)f.bar(x,y+.131+j*(h-.262)/13,.223,b-.131,.034,.051,red,0,-.31)
  }
  ledge(f,x,y+h+.129,b+.412,.211)
}
function osborne(f,e,doors){
  // Side wall has a blind dressed opening in place of another row of
  // shutters. Projecting quoins tie the two streets together.
  if(e===5)for(const o of doors)shop(f,o)
  else for(const o of doors)annaDoor(f,o,red)
  const corner=e===5?f.L-.483:.483
  for(let j=0;j<17;j++){
    const y=-2.126+.54*j
    f.box(corner,y,.114,.989,.493,.301,j%4?stone:pale)
    f.box(corner,y+.022,.263,.973,.338,.074,stone)
  }
  for(const y of [6.912,7.151,15.936]){
    f.box(f.L/2,y,.114,f.L,.157,.27,pale)
    f.box(f.L/2,y-.134,.077,f.L,.091,.182,stone)
  }
  if(e===0){
    for(const u of [7.334,10.612,14.453]){
      annaGrate(f,u,f.grade(u)+.478,.852,1.287)
      if(u!==14.453)sash(f,u,-.49,1.261,1.947,pine,'l')
      for(const y of [2.692,7.936,10.823,13.594])hotelWindow(f,u,y,1.84,1.075,u===7.334&&y>10)
    }
    for(const u of [2.471,4.301])f.box(u,3.483,.086,.125,2.519,.164,pale)
    ledge(f,3.386,4.846,2.153,.257)
    for(const u of [18.902,22.174]){
      for(const y of [-.216,3.459,7.936,10.823,13.594,16.514])
        if(u===18.902&&y<4)gallery(f,u,y,2.875,red,4,2.42,.78)
        else hotelWindow(f,u,y,1.843,1.106,y===3.459||y===13.594)
    }
    for(const u of [12.331,16.701])annaPipe(f,u,f.grade(u)+.154,15.838-f.grade(u),0xb5a47d)
    return
  }
  const x=6.777,slab=1.714
  for(const u of [2.441,x,10.945]){
    hotelWindow(f,u,slab+.096,3.526,1.472,true)
    if(u!==x){
      pediment(f,u,5.625,2.681,.756,false,.345)
      arc(f,u,4.725,.187,1.64,.621,.104,.232,pale)
      for(const s of S)f.box(u+s*1.256,5.436,.242,.224,.553,.323,stone)
    }
    for(const y of [7.961,10.796,13.71]){
      if(u===x&&y===7.961)continue
      hotelWindow(f,u,y,1.985,1.346,y===10.796||u===2.441)
    }
  }
  gallery(f,x,7.815,3.817,red,5,2.527,.973)
  surface(f,patch('osborne',[136,176,148,168,149,197,136,205],277,416),x,8.627,1.022,3.659,1.553)
  for(const u of [x-1.413,x-.416,x+.416,x+1.413]){
    f.box(u,slab-.368,.422,.311,.547,.769,stone)
    f.box(u,slab-.615,.356,.249,.278,.696,pale)
  }
  ledge(f,x,slab,5.008,1.147)
  for(let j=0;j<21;j++){
    const u=x+(j-10)*.232
    f.column(u,slab+.537,1.014,.063,.04,.863,stone,8)
    f.ball(u,slab+.447,1.014,.093,.168,.093,pale)
    f.bar(u,slab+.158,1.014,.17,.096,.163,0xd8c3a0)
  }
  f.box(x,slab+.978,1.014,5.098,.167,.243,pale)
  for(const s of S){
    f.box(x+s*2.431,slab+.978,.538,.222,.158,1.048,pale)
    for(const d of [.21,.461,.714])f.column(x+s*2.431,slab+.516,d,.062,.069,.852,pale)
    flag(f,x+s*2.393,slab+.632,s>0)
  }
  for(const [u,lines]of [[2.441,['The Osborne','Bar']],[9.019,['HOTEL','Osborne']]]){
    f.box(u,-.012,.142,1.581,.756,.184,0x837663)
    text(f,u,-.019,.24,1.477,.65,lines,'#83725f','#fff1d3','Georgia')
  }
  for(const u of [5.096,8.464]){
    f.box(u,.312,.14,.108,.448,.18,brass)
    f.box(u,.312,.237,.077,.374,.039,0xffffdf)
    f.column(u,f.grade(u)+.314,.316,.205,.148,.649,cream,14)
    f.ball(u,f.grade(u)+.684,.316,.201,.218,.204,pine,10)
  }
}
function laparelli(f,o){
  const x=o.centre,y=f.grade(x)
  annaDoor(f,o,pine)
  ledge(f,x,y+3.563,2.481,.354)
  const image=q=>patch('laparelli',q,416,416)
  surface(f,image([188,308,255,288,257,411,189,411]),x,y+.114,-o.depth+.167,1.527,2.964)
  surface(f,image([281,368,310,362,311,398,282,402]),x+1.384,y+1.397,.133,.489,.423)
  gallery(f,x,1.647,3.242,pine,4,2.676,.846)
  surface(f,image([140,108,278,45,278,82,139,142]),x,1.682,.931,3.193,.687)
  surface(f,image([138,37,274,1,275,43,138,105]),x,2.453,.903,3.124,1.197)
  for(const u of [x-3.341,x+3.312]){
    sash(f,u,y+1.043,1.22,2.107,pine,'l')
    sash(f,u,1.653,1.195,2.625,grey)
    metal(f,u,1.624,1.439,iron,.664)
    f.box(u,1.356,.201,.297,.418,.291,stone)
    sash(f,u,5.632,1.159,1.783,pine,'l')
  }
  sash(f,x,5.632,1.343,1.783,pine)
  annaWire(f,[[x-3.717,1.05,.152],[x-1.854,.72,.11],[x+1.87,.994,.211],[x+5.116,1.574,.109]],.018,iron)
  for(const s of S){
    f.box(x+s*1.334,.943,.182,.183,.178,.287,iron)
    f.box(x+s*1.334,.885,.345,.151,.105,.056,0xcdccac)
  }
}


// Read each line parallel to the street. One character per window axis,
// starting with the lowest inhabited floor. Floor elevations are level
// within a house even where two adjacent entrances differ by a full step.
const fenestration=new Map()
function elevation(id,e,lines){fenestration.set(id*10+e,lines)}
elevation(palace,4,[
  [red,[2.299,6.058],[-2.314,1.401,5.327,9.116,12.934,16.352],['Gg','sg','og','sg','so','ss']],
  [port,[9.801,12.981,16.132],[-5.236,-1.449,2.539,5.439],['.GR','rGr','sgs','sss']],
  [pine,[20.46,24.72],[-8.079,-4.437,-.976],['rG','os','ss']],
  [grey,[28.222,31.61,35.622],[-10.219,-6.497,-3.308],['Gsr','sgs','sss']],
  [blue,[38.281,40.985,44.048],[-12.06,-8.443,-5.568],['srG','sos','sss']]
])
elevation(palace,5,[
  [blue,[2.265,5.336,8.262,10.983,14.092],[-13.505,-9.559,-6.181],['GosGr','sgrso','sssss']],
  [pine,[17.39,20.147,22.964],[-12.652,-8.07,-4.335],['sGr','rGo','sss']],
  [cream,[25.48,28.11,31.882,35.7],[-13.249,-9.591,-5.546,-1.89],['rsGr','sgGo','rGos','ssss']],
  [sage,[38.874,42.392],[-13.417,-9.517,-5.576,-2.943],['or','Gs','os','ss']],
  [port,[45.282,47.636,50.231],[-13.11,-9.691,-6.079,-2.539],['sGr','ros','oGo','sss']]
])
elevation(palace,6,[
  [sage,[2.226,5.176,7.346],[-12.144,-8.261,-4.462,-1.72],['Gsr','oGr','sos','sss']],
  [blue,[11.511,14.476],[-10.601,-6.741,-2.85,-.016],['oo','Gr','go','ss']],
  [pine,[17.422,20.351,23.733,26.72],[-8.454,-4.712,-.937,1.976],['sGor','rGos','srrg','ssss']]
])
elevation(palace,7,[[pine,[1.885,5.49],[-6.514,-2.548,1.419],['so','Gr','os']]])
elevation(palace,8,[
  [cream,[2.46],[-5.448,-1.372,1.974],['r','G','o']],
  [grey,[4.868,6.991],[-5.448,-1.372,1.974],['ss','oo','ss']],
  [grey,[36.21,38.304],[-1.401,2.424,5.949],['ro','sr','ss']]
])
elevation(palace,9,[
  [grey,[1.856],[-.958,2.943,5.938],['r','s','s']],
  [pine,[5.973,9.233,12.632,16.256,19.733],[-.721,3.227,7.328,10.836,13.567],['soGos','orGro','roGor','sosss','sssss']],
  [port,[22.338,25.831,29.028,31.885],[.682,4.676,8.782,12.772],['rGos','rGsr','osgo','ssss']]
])
elevation(pupi,1,[
  [pine,[2.245,6.573],[2.941,6.91,10.041],['oG','ro','ss']],
  [port,[11.02,14.927,18.511],[2.478,6.29,10.574],['rGr','oGo','sss']],
  [pine,[21.551,25.727,28.15,31.415],[1.495,5.695,9.756],['Gsoo','osGr','soss']],
  [blue,[34.129,36.528,39.762],[.759,4.731,8.927],['srG','ogG','sss']]
])
elevation(sotto,1,[
  [pine,[2.183,5.987],[.841,4.947,8.466],['rG','oo','ss']],
  [oak,[10.448,13.393,16.118,19.893,23.124],[1.249,5.33,8.366],['sGrGs','sosor','sssss']],
  [grey,[26.382,29.542,31.983],[1.943,5.974,10.01,13.891],['Gss','Gor','rsg','oss']],
  [pine,[35.439,38.746,42.429],[1.679,5.834,9.927,13.294],['osr','rGs','oGo','sss']]
])
elevation(pupi,2,[
  [blue,[2.052,5.068,8.851,11.034],[1.702,5.523,9.267],['Gosr','orGs','ssso']],
  [pine,[13.481,16.53,19.62,23.104],[3.446,7.113,10.468],['rsGo','srGr','ssss']],
  [grey,[26.323,29.669,33.927,36.251],[4.075,8.064,12.362],['rGsR','oGso','sros']],
  [0x274e7c,[40.434,44.301],[4.194,7.831,11.349,14.319],['oG','GG','GG','ss']],
  [sky,[47.985],[4.194,7.957,11.755,14.412],['G','G','r','s']]
])
elevation(pupi,3,[
  [cream,[2.405,5.863,9.658],[4.491,8.524,12.182,14.835],['rrs','oro','rrs','sss']],
  [blue,[13.387,17.366,20.451],[5.601,9.814,13.965],['sGr','oGs','sos']],
  [sage,[23.616,27.672,31.433],[6.005,10.291,14.086],['orr','rGr','sos']],
  [blue,[34.58,37.365,40.144],[6.448,10.358,14.164],['sGo','ros','sss']]
])
elevation(pupi,0,[
  [blue,[2.547,6.272,10.128],[6.091,10.289,14.128],['oGr','sGs','sos']],
  [sage,[14.661,17.645,20.779],[4.417,8.372,12.116],['srG','sro','oss']],
  [sky,[23.264,26.177,29.067,32.375,35.943],[3.528,7.39,10.545],['srrGo','rGsor','ssoss']],
  [pine,[39.836,43.017,47.2],[2.689,6.674,9.759],['grG','soG','sss']]
])
elevation(sotto,0,[
  [blue,[2.783,6.59,10.242],[9.041,12.923],['rGs','oro']],
  [pine,[13.935,16.481,19.638],[5.593,9.422,13.616],['rGr','sGs','sos']],
  [cream,[22.055,25.068,28.208,31.328],[4.046,8.126],['oGrs','ssos']],
  [sky,[34.835,38.147],[3.302,7.78],['rG','so']],
  [pine,[42.255,45.065,47.965],[1.925,5.817,8.837],['rGo','sos','sss']]
])
elevation(sotto,2,[
  [pine,[2.813,5.558,8.116,10.708],[2.241,6.318,10.188,13.636],['soGr','rgGr','soos','ssss']],
  [iron,[14.493,17.573,20.677],[2.954,6.991,11.233],['rGr','oGs','sss']],
  [sage,[23.678,27.483,31.925,35.817,38.64],[4.035,7.943,10.339],['sGors','roGsr','sssss']],
  [grey,[41.652,44.93,49.24],[6.934,10.289],['oGr','sss']]
])
elevation(sotto,3,[
  [grey,[2.521,6.416,10.671],[6.918,10.143],['sGo','ors']],
  [port,[13.674,17.621],[7.578,11.608],['ro','os']],
  [sage,[21.18,24.218,27.521,30.327],[7.97,11.893,15.316],['oGsr','rGrs','ssso']],
  [blue,[34.148,37.291,40.044,42.723],[8.996,12.956],['srGr','osos']]
])
// Across St Andrew Street from the Spencer memorial. The 2023 photograph
// resolves eight, four, four, four and six lights, with a separate narrow
// stair window between the first two cases. The 2017 panorama gives the
// three deeper green tiers above the light grey one.
function spencerGalleries(f){
  const cases=[[11.625,5.592,8],[18.685,2.71,4],[22.534,2.681,4],[26.721,2.747,4],[30.892,4.052,6]]
  const ironGreen=0x213831,putty=0x94a1aa
  for(const [level,y]of [-2.301,2.023,6.353,10.701].entries()){
    const c=level?ironGreen:putty
    const rail=level?0x232722:cream
    const h=3.186,d=.882
    for(const [x,b,n]of cases){
      const l=x-b/2,r=x+b/2
      // Side panes turn with the gallery. A single broad panel between
      // two smaller raised panels spans the lower part of each front.
      f.box(x,y-.073,d*.51,b+.129,.167,d+.123,stone)
      f.bar(x,y+1.595,d*.465,b-.035,h,.889*d,0x394343)
      f.bar(x,y+.537,d*.5,b,1.071,d,c)
      for(const s of S){
        const u=x+s*b/2
        for(const z of [.042,.443,d])f.bar(u,y+1.594,z,.071,h,.084,c)
        for(const v of [1.059,2.547,3.174])f.bar(u,y+v,.444,.076,.081,d,c)
      }
      for(let j=0;j<n;j++){
        const u=l+(j+.5)*b/n
        const pane=(j+level)%4===0?'uc-case':'uh-street'
        const patch=pane==='uc-case'?[pane,597,800,[158,305,175,312,170,341,154,332]]:
          [pane,613,925,[272,325,282,327,282,347,272,345]]
        surface(f,patch,u,y+1.036,d,b/n-.021,h-1.067)
        if(level===0&&j%3!==1)f.bar(u,y+1.829,d+.011,b/n-.062,1.402,.018,0x59646a)
      }
      glass(f.w,f,x,y+1.066,d+.029,b-.046,h-1.113)
      for(let j=0;j<=n;j++)f.bar(l+j*b/n,y+2.082,d+.051,.084,2.095,.087,c)
      for(const v of [.062,.965,1.071,2.526,3.12,3.192])
        f.bar(x,y+v,d+.048,b+.097,.082,.139,c)
      let a=l+.091
      for(const amount of [.26,.48,.26]){
        const width=(b-.182)*amount
        for(const s of S){
          f.bar(a+width/2,y+.506+s*.327,d+.024,width-.102,.054,.083,c)
          f.bar(a+width/2+s*(width-.108)/2,y+.505,d+.024,.052,.688,.074,c)
        }
        f.bar(a+width/2,y+.498,d+.029,width-.278,.472,.06,c)
        a+=width
      }
      const supports=n===8?5:n===6?4:3
      for(let j=0;j<supports;j++){
        const u=l+.219+j*(b-.438)/(supports-1)
        f.box(u,y-.243,.421,.247,.193,.829,pale)
        f.box(u,y-.404,.336,.23,.157,.633,stone)
        f.box(u,y-.544,.218,.197,.136,.439,pale)
      }
      f.box(x,y+h+.068,.492,b+.287,.074,1.027,0x534c41,0,.061)
      if(!level)for(let u=l-.06;u<r+.109;u+=.173)f.bar(u,y+h+.038,.989,.081,.059,.072,brown)
    }
    sash(f,15.97,y+.537,1.033,1.943,level?ironGreen:cream,'l')
    annaRail(f,34.017,y,2.131,rail,d)
    sash(f,34.026,y+.126,1.095,2.371,level?ironGreen:cream)
  }
}
function upper(f,id,e,bays){
  if(id===palace&&e===8)spencerGalleries(f)
  const top=x=>bays[Math.min(bays.length-1,Math.floor(x*bays.length/f.L))].roof
  for(const [colour,axes,levels,rows] of fenestration.get(id*10+e)){
    for(const [j,x]of axes.entries())for(const [i,y]of levels.entries()){
      const type=rows[i][j]
      if(!type||type==='.'||y>top(x)-1.173)continue
      const B=Math.min(axes[j+1]-x||4,x-axes[j-1]||4,x*2,(f.L-x)*2)
      const h=Math.min(2.53,top(x)-y-.763,(levels[i+1]??Infinity)-y-.834)
      if(type==='G'){
        const b=Math.min(B-.336,B>3.5?3.067:2.719)
        gallery(f,x,y,b,colour,b>2.855?5:4,h,.816)
        continue
      }
      const narrow=type==='s'||type==='g',w=narrow?1.088:1.263,H=narrow?Math.min(h,1.759):h
      sash(f,x,y,w,H,colour,type==='s'?'l':type==='o'&&B>2.798?'o':'')
      if(type==='r'||type==='R')metal(f,x,y-.016,w+.34,colour,type==='R'?.782:.534)
      if(type==='g')annaGrate(f,x,y+.101,.966,H-.184)
      if(type==='r'&&i===0&&B>3.29&&h>2.247)pediment(f,x,y+H+.248,w+.568,.352,j%2===0)
    }
  }
}
function returns(f,id,e,doors,bays){
  let last=.13
  for(const o of doors){
    const {centre:x,width:b,c,r,kind}=o
    if(kind==='laparelli')laparelli(f,o)
    else if(kind==='pupi'||kind==='sotto'||kind==='hastings')shop(f,o)
    else{
      const y=annaDoor(f,o,c,r)
      if(kind==='bonheur')text(f,x+b*.5+.488,y+1.671,.159,.459,.263,['BONHEUR','GUEST HOUSE'],'#303830','#e9d9b4','Georgia')
    }
    const gap=x-b/2-last
    if(gap>2.346&&kind!=='laparelli'){
      const u=last+gap*.494,y=f.grade(u)
      if(gap>3.32)sash(f,u,y+.773,1.147,1.712,c,'l')
      else annaGrate(f,u,y+.915,.847,1.134,0)
    }
    last=x+b/2+(kind==='pupi'||kind==='sotto'?1.343:.233)
  }
  upper(f,id,e,bays)
  let l=.018
  for(const [j,b]of bays.entries()){
    if(bays[j+1]?.roof===b.roof)continue
    const r=b.centre+b.width/2
    const x=[r-.31,r-.733,r-1.08,r-1.827].find(t=>doors.every(o=>Math.abs(t-o.centre)>o.width*.5+.246))
    if(x){
      const y=f.grade(x)
      annaPipe(f,x,y+.079,b.roof-y-.516,j%2?0x756456:grey)
      const a=Math.max(f.grade(l)+3.598,f.grade(x)+3.691)
      annaWire(f,[[l,a+.291,.163],[(l+x)/2,a,.166],[x,a+.182,.145]],.014,iron)
    }
    if(r-l>5)f.box((r+l)/2,b.roof-.802,.064,r-l,.114,.134,stone)
    l=r
  }
  if(id===palace&&e===4){
    const x=12.981
    surface(f,patch('bargain',[46,109,113,77,112,147,46,190],311,416),x,-4.491,.873,2.601,1.551)
    surface(f,patch('bargain',[135,57,165,41,166,76,133,86],311,416),16.132,2.698,.223,1.021,1.438)
    annaUnit(f,21.884,-5.624)
    pillarBox(f)
  }
  if(id===palace&&e===6){
    const q=coords=>patch('andrew',coords,312,416)
    surface(f,q([148,133,199,133,200,169,148,172]),23.934,f.grade(23.934)+3.233,.088,.764,.565)
    surface(f,q([120,265,213,265,213,300,114,296]),22.916,f.grade(22.916)+2.238,-.339,1.174,.436)
    surface(f,q([7,15,114,9,117,121,6,128]),20.351,-8.349,.884,2.667,2.321)
  }
  if(id===pupi&&e===2){
    surface(f,patch('hastings',[106,181,149,154,150,211,106,236],332,416),47.985,4.988,.883,2.646,1.662)
    surface(f,patch('hastings',[68,166,90,145,87,195,65,213],332,416),44.301,8.568,.873,2.844,1.603)
  }
  if(id===sotto&&e===1)annaUnit(f,33.51,1.822)
}
function pillarBox(f){
  // OSM node on the Casa Scaglia side of the street. Keep the fluted
  // cap and post slot clear of the stairs on the opposite side.
  const [x,z]=[195.32,-220.04],w=f.w,y=w.ground(x,z),verm=0xac271c
  for(const [v,h,r,c] of [[.157,.317,.291,iron],[.831,1.073,.276,verm],[1.377,.067,.296,verm],
    [1.433,.058,.325,verm],[1.481,.041,.299,verm],[1.526,.054,.139,verm]])w.cyl(x,y+v,z,r,r,h,c,24)
  w.box(x,y+1.228,z-.262,.271,.071,.046,iron)
  w.box(x,y+1.291,z-.281,.332,.034,.082,verm)
  w.box(x,y+.934,z-.272,.176,.233,.019,cream)
  w.block(x,z,.534,.534,0)
}
export function stMark(w,face,id,e,bays){
  const plan=plans.get(id*10+e)
  if(!plan)return false
  const f=annaFrame(w,face)
  let start=0
  for(const [j,b]of bays.entries())if(bays[j+1]?.roof!==b.roof){
    const end=b.centre+b.width/2
    if(id===stores)f.box((start+end)/2,b.roof-.071,.061,end-start,.153,.176,pale)
    else crown(f,start,end,b.roof,.329)
    start=end
  }
  if(id===stores)warehouse(f,e,plan.doors)
  else if(id===hotel)osborne(f,e,plan.doors)
  else returns(f,id,e,plan.doors,bays)
  f.finish()
  return true
}
