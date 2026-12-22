import {lip} from './boatGrade.js'
import * as T from 'three'
import {surface} from './storefront.js'
import {parked} from './parked.js'
import {sprigs} from './gardens.js'
import {streetTrees} from './lowerBarrakka.js'

// The only geometry beyond the shore is optical scenery. Trace the water
// line and roofs in two photographs taken from Valletta, leaving the real
// sky and the moving water visible. The older half stops before Tigné.
function farShore(w,key,height,trace,from,to,scale,distance,water){
  const pts=[],uv=[],idx=[],first=trace[0][0],span=trace.at(-1)[0]-first
  for(const [i,[x,y]] of trace.entries()){
    const t=(x-first)/span,angle=from+(to-from)*t,v=water(t)
    const X=596+distance*Math.cos(angle),Z=-303+distance*Math.sin(angle)
    pts.push(X,-48.89,Z,X,-47.96+(v-y)*scale,Z)
    uv.push(x/896,1-v/height,x/896,1-y/height)
    if(i)idx.push(i*2-2,i*2,i*2+1,i*2-2,i*2+1,i*2-1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  const m=new T.MeshBasicMaterial({name:key,map:w.mats[key].map,side:T.DoubleSide,color:0xf0f1f3})
  w.mesh(g,m)
}
function horizon(w){
  farShore(w,'ms-inlet',204,[
    [1,145],[23,132],[58,125],[73,124],[96,129],[124,126],[151,126],
    [164,126],[167,121],[177,125],[205,123],[218,124],[219,117],[221,117],
    [222,124],[246,122],[262,122],[276,119],[298,118],[298,123],[334,121],
    [348,120],[357,122],[375,116],[401,117],[414,119],[427,118],[438,112],[456,108]
  ],-2.884,-1.318,.95,886,t=>146+3.8*t)
  farShore(w,'ms-point',640,[
    [1,346],[31,347],[52,350],[76,347],[109,351],[130,350],[134,335],[157,334],
    [157,326],[166,325],[171,318],[177,318],[178,308],[188,300],[189,288],[193,286],
    [194,268],[220,264],[224,261],[254,259],[279,264],[283,282],[306,280],[317,281],
    [335,278],[369,278],[382,281],[384,301],[390,300],[391,271],[402,268],[406,254],
    [452,254],[461,264],[468,270],[472,266],[496,265],[509,269],[516,280],[525,278],
    [531,262],[564,262],[577,256],[609,254],[629,264],[636,245],[655,243],[678,245],
    [680,240],[714,240],[714,355],[753,357],[777,356],[786,352],[807,355],[832,350],
    [857,354],[884,356],[895,361]
  ],-1.34,-.722,.389,612,t=>398+17*t)
}

function parapet(w,front,a,b){
  const f=front(a,b),n=Math.ceil(f.L/1.441)
  // The seaward edge of the parking apron runs obliquely across the
  // bottom of the flight. Its wall follows the bend, block by block.
  for(let i=0;i<n;i++){
    const width=f.L/n,u=(i+.5)*width,y=f.grade(u)+1.086
    f.box(u,y-1.542,0,width+.002,2.948,.621,'rough')
    f.box(u,y-.072,0,width-.009,.152,.727,'stone')
    const samples=[[395,304,463,311,462,343,395,333],[465,312,537,321,537,362,465,345],
      [539,322,618,330,618,379,539,363],[620,330,674,337,671,368,620,382]]
    surface(f,['ms-parapet',800,533,samples[i%4]],u,y-1.035,.318,width+.001,.874)
  }
  w.fence(...a,...b,.728)
}

function light(w,x,z){
  const y=w.ground(x,z),iron=0x46575c
  w.cyl(x,y+.333,z,.107,.154,.746,iron,12)
  w.cyl(x,y+3.651,z,.052,.098,7.239,iron,10)
  w.box(x,y+7.274,z+.587,.082,.082,1.273,iron,0,0,-.067)
  w.ball(x,y+7.271,z+1.351,.186,.079,.44,iron,10)
  w.ball(x,y+7.241,z+1.361,.154,.063,.421,0xf0ede0,10)
  w.block(x,z,.303,.303)
}

export function marsamxettLanding(w,front){
  horizon(w)
  // This wall was in deep shadow in the westward exposure. Recover
  // the worn stone surface before the scene applies its own shadows.
  const material=w.mats['ms-parapet']
  material.customProgramCacheKey=()=>'apron-limestone'
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
      '#include <map_fragment>\n diffuseColor.rgb=vec3(.074,.051,.027)+pow(diffuseColor.rgb,vec3(.37))*vec3(1.28,1.15,1.07);')
  }
  // The upper road and car park are above the lower waterfront road.
  for(let j=1;j<lip.length;j++)parapet(w,front,lip[j-1],lip[j])
  for(const [x,z,yaw,colour] of [
    [575.017,-307.829,1.267,0x25444d],[577.57,-308.491,1.267,0xaba897],
    [580.213,-309.14,1.267,0x54585b],[586.742,-310.643,1.328,0xf0efdf],
    [589.32,-311.153,1.328,0x38424e],[607.461,-316.131,1.29,0x873935],
    [610.151,-316.773,1.29,0xb9bdbc],[612.708,-317.444,1.29,0x243046],
    [615.434,-318.311,1.29,0xb0b1a8],[624.74,-320.457,1.288,0xe2e1d9],
    [577.291,-295.751,.293,0xf0ede1],[609.173,-298.955,-.1,0x465968]
  ])parked(w,x,z,yaw,colour)
  // Painted bays are broken at the turn and by the way out onto the road.
  for(const [X,Z,n] of [[573.6,-307.51,4],[585.43,-310.31,3],[606.07,-315.73,6]]){
    for(let i=0;i<n;i++){
      const x=X+2.629*i,z=Z-.671*i
      for(let j=-3;j<=3;j++){
        const a=x+j*.158,b=z+j*.642
        w.box(a,w.ground(a,b)+.027,b,.074,.023,.665,0xd1cdb9,.241)
      }
    }
  }
  for(const [x,z] of [[573.471,-302.603],[603.39,-307.849],[632.264,-305.041]])light(w,x,z)
  let seed=437
  const rand=()=>((seed=seed*48271%2147483647)/2147483647)
  const sprig=sprigs(w,rand)
  for(const [x,z,h,r] of [[584.122,-311.218,4.408,2.318],[619.618,-319.643,4.865,2.886]]){
    const g=w.ground(x,z)
    w.cyl(x,g+.046,z,.616,.667,.204,'stone',12)
    streetTrees(w,g,sprig,rand).tree(x,z,h,r,false)
  }
  // The short cheeks at the bottom of the steps face the lower house
  // and the projecting terrace seen in the street photograph.
  for(const [a,b] of [[[594.272,-291.12],[594.139,-298.137]],[[601.536,-293.409],[601.278,-298.676]]]){
    const f=front(a,b)
    for(let j=0;j<7;j++){
      const u=(j+.5)*f.L/7,y=f.grade(u)
      f.box(u,y-.086,0,f.L/7+.005,2.188,.53,'rough')
      f.box(u,y+1.019,0,f.L/7-.005,.112,.623,'light')
    }
    w.fence(...a,...b,.636)
  }
}
