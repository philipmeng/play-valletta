import * as T from 'three'

// Two slightly converging building lines. The straight kerbs stop on
// their respective corners, without cutting across Melita or St John.
const north=x=>166.77-(x-249.62)*1.96/90.62
const south=x=>177.90-(x-250.5)*3/91.60
const variation=i=>.5+.5*Math.sin(3.49*i+2.74*Math.sin(i*11.32))

// Keep the walking shadow and street occlusion uniforms installed by
// movingShadows, without baking the citywide road mask onto these slabs.
export function pavingMaterial(w,material){
  material.vertexColors=true
  material.onBeforeCompile=(shader,renderer)=>w.mats.street.onBeforeCompile(shader,renderer)
  material.customProgramCacheKey=()=>w.mats.street.customProgramCacheKey()+'-paul'
  return material
}
export function strip(w,material,cx=295,cz=171){
  const p=[],uv=[],indices=[],colour=[]
  const quad=(a,b,c,d,shade=1,flip=false)=>{
    const i=p.length/3
    for(const [x,y,z,l=1,u=0,v=0] of (flip?[b,a,d,c]:[a,b,c,d])){
      p.push(x-cx,y,z-cz)
      colour.push(l*shade,l*shade,l*shade)
      uv.push(u,v)
    }
    indices.push(i,i+1,i+2,i,i+2,i+3)
  }
  const finish=()=>{
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('color',new T.Float32BufferAttribute(colour,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(indices)
    g.computeVertexNormals()
    w.mesh(g,material,cx,0,cz)
  }
  return {quad,finish}
}

// Narrow, gently worn flags against the doorways, a continuous sloping
// band on the street side. Each step is limited by the actual local fall.
function footway(w,stone,wall,start,end,sign,width){
  const gap=width-.207,flip=sign<0
  const at=(x,d,h,l=1)=>{
    const z=wall(x)+d*sign
    return [x,w.ground(x,z)+h,z,l]
  }
  const quad=(a,b,c,d,s)=>stone.quad(a,b,c,d,s,flip)
  const low=([x,,z])=>[x,w.ground(x,z)-.025,z]
  const count=Math.round((end-start)/(flip?.692:.745))
  const joint=i=>start+(end-start)*i/count+((i&&i<count)?(variation(i+sign)-.5)*.109:0)
  for(let i=0;i<count;i++){
    const a=joint(i),b=joint(i+1)
    const drop=w.ground(a,wall(a))-w.ground(b,wall(b))
    const rise=Math.max(0,Math.min(.076,drop-.014))
    const shade=.825+.151*variation(i+67*sign)
    const tread=(d,wear=0)=>{
      const h=.044-wear,lip=h+rise*Math.min(1,d/.195)
      return [at(a,d,h,.87),at(b-.024,d,lip),at(b,d,lip-.009,.84),at(b,d,-.019)]
    }
    let left=tread(.001)
    for(const right of [tread(.201),tread(gap*.61,.006),tread(gap)]){
      for(let j=0;j<3;j++)quad(left[j],right[j],right[j+1],left[j+1],shade*[1,1.063,.58][j])
      if(i===0)quad(left[0],low(left[0]),low(right[0]),right[0],.7)
      left=right
    }
    for(const j of [0,1])quad(left[j],low(left[j]),low(left[j+1]),left[j+1],.61)
    // Two small iron access covers set into the light flags at Kir Royal.
    if(wall===south&&(i===16||i===19)){
      const d=i===16?.986:.442
      const stamp=(offset,size,halfDepth,raise,m)=>{
        const g=new T.BufferGeometry(),p=[]
        for(const [r,s] of [[-1,1],[-1,-1],[1,-1],[1,1]]){
          const x=(a+b)/2+offset+r*size,v=d+s*halfDepth
          const wear=.006*Math.min((v-.201)/(.61*gap-.201),(gap-v)/(.39*gap))
          const [l,h]=tread(v,wear)
          p.push(x-295,l[1]+(h[1]-l[1])*(x-a)/(h[0]-a)+raise,wall(x)-v-171)
        }
        g.setAttribute('position',new T.Float32BufferAttribute(p,3))
        g.setIndex([0,1,2,0,2,3])
        w.mesh(g,m,295,0,171)
      }
      stamp(0,.169,.134,.003,0x544f47)
      stamp(0,.148,.116,.005,0x777269)
      for(let j=-4;j<=4;j++)stamp(.031*j,.008,.093,.007,0x47423f)
    }
  }

  // The pale edge is cut into longer blocks than the individual treads.
  const n=Math.round((end-start)/.941)
  for(let i=0;i<n;i++){
    const a=start+(end-start)*i/n,b=start+(end-start)*(i+1)/n
    const tint=.801+.152*variation(i-62)
    const profile=(x,lip)=>[at(x,gap,.053+lip),at(x,width-.023,.05+lip),
      at(x,width,.037+lip),at(x,width,-.026)]
    let p=profile(a,-.009)
    for(const q of [profile(a+.016,0),profile(b-.016,0),profile(b,-.009)]){
      for(let j=0;j<3;j++)quad(p[j],p[j+1],q[j+1],q[j],tint*(j===2?.55:j===1?1.03:1))
      quad(p[0],q[0],low(q[0]),low(p[0]),.53)
      p=q
    }
    for(const x of [a,b])if(x===start||x===end){
      const [u,v,t,r]=profile(x,-.009)
      stone.quad(u,v,low(v),low(u),.71,flip===(x===end))
      stone.quad(v,t,r,low(v),.71,flip===(x===end))
    }
  }
}
function carriageway(w,start=250.50,stop=340.24,upper=north,lower=south,left=1.15,right=1.43){
  // Restrict the road sample to the clean aggregate between the patches
  // of sunlight. Blend the tyre wear with a finer, oblique projection so
  // the sloping road has no visible rows of repeated light and shadow.
  const m=pavingMaterial(w,new T.MeshStandardMaterial({map:w.mats['nc-republic'].map,
    side:T.DoubleSide,roughness:.982,color:new T.Color(1.06,1.075,1.105)}))
  m.name='St Paul · asphalt'
  const shade=m.onBeforeCompile,key=m.customProgramCacheKey
  m.customProgramCacheKey=()=>key()+'-aggregate'
  m.onBeforeCompile=(shader,renderer)=>{
    shade(shader,renderer)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 streetMetres = (vMapUv-vec2(.713,.066))*vec2(2100.,120.);
      vec2 tread = abs(fract(streetMetres * vec2(.178,.141))-.5)*2.;
      vec2 fine = abs(fract(mat2(.739,.674,-.674,.739)*streetMetres*.471)-.5)*2.;
      vec3 asphalt = texture2D(map,vec2(.713,.066)+vec2(.112,.122)*tread).rgb;
      vec3 gravel = texture2D(map,vec2(.728,.083)+vec2(.074,.087)*fine).rgb;
      diffuseColor.rgb *= .49*asphalt + .38*gravel + vec3(.033,.032,.029);
    `)
  }
  const road=strip(w,m)
  const bands=[[0,.65],[.019,.84],[.119,.95],[.258,.86],[1/3,.917],
    [.46,.95],[.516,.868],[.578,1.013],[2/3,1.039],[.756,.921],[.848,.88],[.97,.934],[1,.61]]
  const sample=(x,[q,t])=>{
    const a=upper(x)+left,b=lower(x)-right,z=a+(b-a)*q
    return [x,w.ground(x,z)+.012,z,t*(1.021+.033*Math.sin(1.35*x+q)),
      .713+(x-250)/2100,.066+(z-165)/120]
  }
  let x=start
  while(x<stop){
    const end=Math.min(stop,x+(x<260||x>=337?.5:1))
    for(let j=1;j<bands.length;j++){
      const a=bands[j-1],b=bands[j]
      road.quad(sample(x,a),sample(x,b),sample(end,b),sample(end,a))
    }
    x=end
  }
  road.finish()
}
function roadDetails(w){
  const band=(x1,x2,d1,d2,h1,h2,m)=>{
    const pos=[]
    for(const [x,d,h] of [[x1,d1,h1],[x1,d2,h1],[x2,d2,h2],[x2,d1,h2]]){
      const z=north(x)+d
      pos.push(x-295,w.ground(x,z)+h,z-171)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals()
    w.mesh(g,m,295,0,171)
  }
  for(const x of [254.31,260.016,265.75,271.24]){
    band(x,x+.091,2.868,3.238,.017,.017,0x77977d)
    band(x,x+.638,3.23,3.324,.017,.017,0x80a88d)
  }
  // Broken ends of parking bays, no dividing stripe in the through lane.
  for(const x of [274.44,284.59,295.32,311.05,316.73,322.14,327.48,333.02]){
    band(x-.037,x+.037,2.816,3.239,.017,.017,0xbeb9a6)
    band(x-.308,x+.256,3.236,3.307,.017,.017,0xccc5b3)
  }
  // Segmented black rubber strip in the uphill photograph. Leave a
  // drainage gap at the kerb and the full parking width on the north.
  const x=325.14,start=3.45,end=south(x)-north(x)-1.673,n=14
  const ramp=[[-.244,.014],[-.169,.042],[-.067,.065],[.065,.065],[.17,.042],[.244,.014]]
  for(let j=0;j<n;j++){
    const a=start+(end-start)*j/n+.003,b=start+(end-start)*(j+1)/n-.003
    for(let k=1;k<ramp.length;k++){
      const [u,h]=ramp[k-1],[v,H]=ramp[k]
      band(x+u,x+v,a,b,h,H,j%3===1?0x28282a:0x222224)
    }
    if(j%2)band(x-.049,x+.05,a+.091,b-.091,.067,.067,0xcfcab5)
    for(const d of [a+.042,b-.042]){
      const z=north(x)+d
      w.cyl(x,w.ground(x,z)+.066,z,.017,.02,.005,0x70706b,6)
    }
  }
}
export function paulPaving(w){
  const stone=strip(w,pavingMaterial(w,w.mats.light.clone()))
  footway(w,stone,north,249.62,340.24,1,1.16)
  footway(w,stone,south,250.50,342.10,-1,1.44)
  stone.finish()
  carriageway(w)
  roadDetails(w)
}

export const gangNorth=x=>166.92-(x-347.36)*1.64/79.78
const gangSouth=x=>174.2-(x-346.8)*1.3/77.4
const churchNorth=()=>165.3,churchSouth=x=>172.53-(x-430.63)*2.11/83.67
const churchSteps=x=>166.94+(x-450.84)*.03/22.85
export function gangPaving(w){
  const stone=strip(w,pavingMaterial(w,w.mats.light.clone()))
  footway(w,stone,gangNorth,347.36,427.14,1,1.02)
  footway(w,stone,gangSouth,346.8,424.2,-1,.973)
  footway(w,stone,churchNorth,431.5,450.8,1,.973)
  footway(w,stone,churchSouth,430.63,473.69,-1,1.036)
  footway(w,stone,churchSteps,450.84,473.69,1,.725)
  stone.finish()
  carriageway(w,347.36,424.2,gangNorth,gangSouth,1.01,.963)
  carriageway(w,431.5,450.8,churchNorth,churchSouth,.963,1.026)
  carriageway(w,450.84,473.69,churchSteps,churchSouth,.715,1.026)
}
