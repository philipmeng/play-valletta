import * as T from 'three'

// A short, high-roofed five-door city car. Local +X points to the nose,
// +Y is up and +Z is the passenger side. Measurements in metres.
const V=(...p)=>new T.Vector3(...p)
const sides=[-1,1],axles=[-1.122,1.174],pi=Math.PI
const tyre=0x242529,seal=0x14191b,rubber=0x303136,silver=0xc7c8c1,lip=0x777b79
const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,12,8)
const cylinder=new T.CylinderGeometry(1,1,1,24).rotateX(pi/2)

export function surfaces(w,paint){
  const cache=w.mats
  const color=new T.Color(paint),id='car lacquer '+color.getHexString()
  if(!cache[id]){
    cache[id]=new T.MeshStandardMaterial({name:id,color,roughness:.244,metalness:.265,side:T.DoubleSide})
  }
  if(!cache.carWindows){
    // Reflect the existing limestone street panorama through tinted glass.
    // A slightly bowed screen gives parallax even at walking speed.
    const street=cache['rs-palace']?.map
    cache.carWindows=street?new T.ShaderMaterial({
      name:'Hatchback glass',side:T.DoubleSide,uniforms:{street:{value:street}},
      vertexShader:`varying vec3 n,p;
        void main(){
          p=(modelMatrix*vec4(position,1.)).xyz;
          n=mat3(modelMatrix)*normal;
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }`,
      fragmentShader:`varying vec3 n,p; uniform sampler2D street;
        void main(){
          vec3 eye=normalize(cameraPosition-p),N=normalize(n);
          vec3 R=reflect(-eye,N);
          float incidence=clamp(1.-abs(dot(eye,N)),0.,1.);
          vec2 uv=vec2(.5+.43*sin(atan(R.z,R.x)*2.0+p.x*.075),.52+.58*R.y);
          vec3 image=texture2D(street,clamp(uv,vec2(.04,.25),vec2(.96,.97))).rgb;
          vec3 sky=mix(vec3(.47,.64,.73),vec3(.14,.32,.54),clamp(R.y,0.,1.));
          vec3 reflection=mix(image,sky,smoothstep(.48,.72,R.y));
          gl_FragColor=vec4(vec3(.009,.017,.021)+reflection*vec3(.28,.38,.46)*(.48+pow(incidence,2.)),1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    }):new T.MeshStandardMaterial({name:'Hatchback glass',color:0x233c48,roughness:.2,side:T.DoubleSide})
    const size=48,data=new Uint8Array(size*size*4)
    for(let j=0;j<size;j++)for(let i=0;i<size;i++){
      const p=4*(j*size+i),a=(i+.5)*2/size-1,b=(j+.5)*2/size-1
      data[p]=data[p+1]=data[p+2]=255
      data[p+3]=Math.floor(174*Math.max(0,1-a**4-b**4)**2)
    }
    const map=new T.DataTexture(data,size,size)
    map.magFilter=T.LinearFilter;map.minFilter=T.LinearFilter;map.needsUpdate=true
    cache.carShadow=new T.MeshBasicMaterial({name:'Parking contact',color:0x1c1815,
      map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,side:T.DoubleSide})
  }
  return [cache[id],cache.carWindows,cache.carShadow]
}

export function parked(w,x,z,yaw=0,paint=0x743536){
  const [body,glass,shade]=surfaces(w,paint)
  const cos=Math.cos(yaw),sin=Math.sin(yaw)
  const street=(a,b)=>w.ground(x+cos*a+sin*b,z-sin*a+cos*b)
  const ground=axles.map(a=>sides.map(s=>street(a,s*.696)))
  const [[rl,rr],[fl,fr]]=ground
  const rise=Math.atan2((fl+fr-rl-rr)/2,axles[1]-axles[0])
  const roll=-Math.atan2((fr+rr-fl-rl)/2,1.392)
  const y=(fl+fr+rl+rr)/4-.026*Math.sin(rise)
  const basis=new T.Matrix4().makeRotationFromEuler(new T.Euler(roll,0,rise,'YXZ'))
  const draw=(geom,m)=>w.mesh(geom.applyMatrix4(basis),m,x,y,z,yaw)
  const piece=(unit,m,a,b,c,l,h,d,t=0,r=0,p=0)=>{
    const g=unit.clone().scale(l,h,d)
    if(t||r||p)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(p,r,t,'YXZ')))
    draw(g.translate(a,b,c),m)
  }
  const box=(...p)=>piece(cube,...p),oval=(...p)=>piece(sphere,...p)
  function rod(m,a,b,r,n=6){
    const p=V(...a),q=V(...b),dir=q.clone().sub(p)
    const g=new T.CylinderGeometry(r,r,dir.length(),n)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize()))
    const mid=p.lerp(q,.5)
    draw(g.translate(mid.x,mid.y,mid.z),m)
  }
  const line=(m,points,r)=>{for(let i=1;i<points.length;i++)rod(m,points[i-1],points[i],r)}
  // A strip of interpolated sections retains smooth crown and shoulder
  // highlights while keeping the shut lines and glass edges crisp.
  function skin(m,rows){
    const g=new T.BufferGeometry(),index=[],n=rows[0].length
    for(let j=1;j<rows.length;j++)for(let i=1;i<n;i++){
      const k=j*n+i
      index.push(k-n-1,k-n,k,k-n-1,k,k-1)
    }
    g.setAttribute('position',new T.Float32BufferAttribute(rows.flat(2),3))
    g.setIndex(index);g.computeVertexNormals();draw(g,m)
  }
  function contact(a,b,l,d){
    const g=new T.PlaneGeometry(l,d,10,6).rotateX(-pi/2),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const u=a+p.getX(i),v=b+p.getZ(i)
      p.setXYZ(i,u,street(u,v)-y+.019,v)
    }
    w.mesh(g,shade,x,y,z,yaw)
  }
  contact(.01,0,4.335,2.167)
  w.block(x,z,3.596,1.649,yaw)

  // Belt height and half-width through the tail, doors, front wings and
  // bumper. Closely spaced stations round off both ends in plan view.
  const sections=[[-1.795,.796,.531],[-1.774,.853,.656],[-1.701,.921,.738],
    [-1.557,.962,.778],[-1.31,.965,.801],[-.79,.937,.803],[-.14,.907,.807],
    [.542,.868,.804],[.829,.856,.802],[1.263,.819,.793],[1.539,.749,.753],
    [1.699,.683,.689],[1.783,.63,.566],[1.809,.61,.423]]
  function sample(u,i){
    const k=sections.findIndex(s=>s[0]>u)
    if(k<1)return sections[k<0?sections.length-1:0][i]
    const a=sections[k-1],b=sections[k]
    return T.MathUtils.lerp(a[i],b[i],(u-a[0])/(b[0]-a[0]))
  }
  const wide=u=>sample(u,2),belt=u=>sample(u,1)
  const panel=[...sections.map(a=>a[0])]
  for(const a of axles){
    for(let i=0;i<=22;i++)panel.push(a+.348*Math.cos(i*pi/22))
    panel.push(a-.352,a+.352)
  }
  panel.sort((a,b)=>a-b)
  for(const s of sides){
    skin(body,panel.map(a=>{
      const w=wide(a),h=belt(a),distance=Math.min(...axles.map(c=>Math.abs(a-c)))
      const base=distance>.3481?.202:.304+Math.sqrt(Math.max(0,.348**2-distance**2))
      const mid=base+(h-.11-base)*.34
      return [[a,base,s*(w-.031)],[a,mid,s*(w-.009)],[a,h-.11,s*w],
        [a,h-.059,s*(w+.002)],[a,h-.013,s*(w-.019)],[a,h,s*(w-.054)]]
    }))
    box(rubber,.026,.209,s*.758,1.58,.072,.067)
    box(body,.026,.25,s*.768,1.575,.049,.051)
    for(const a of axles){
      const k=axles.indexOf(a),offset=ground[k][s===1?1:0]-y-a*Math.sin(rise)+s*.696*Math.sin(roll)
      const h=.293+offset
      contact(a,s*.696,.716,.396)
      const arc=Array.from({length:23},(_,i)=>{
        const angle=pi*i/22,u=a+.348*Math.cos(angle)
        return [u,.304+.348*Math.sin(angle),s*(wide(u)-.032)]
      })
      skin(seal,arc.map(([u,v,t])=>[[u,v,t],[u,v-.012,s*.527]]))
      // Close the back of the arch, so the opposite pavement cannot
      // appear in the clearance between the tyre and the painted wing.
      draw(new T.CircleGeometry(.348,22,0,pi).translate(a,.304,s*.527),seal)
      line(body,arc,.018)
      // Rounded tyre shoulder, recessed brake rotor, swept alloy spokes
      // and a thin machined lip leave real gaps between the spokes.
      const wheel=(m,r,d,t)=>piece(cylinder,m,a,h,s*d,r,r,t)
      wheel(tyre,.294,.692,.145)
      for(const d of [.622,.753]){
        draw(new T.TorusGeometry(.259,.039,6,28).translate(a,h,s*d),tyre)
      }
      wheel(seal,.22,.772,.036)
      wheel(lip,.167,.791,.014)
      wheel(rubber,.118,.8,.012)
      draw(new T.TorusGeometry(.202,.014,6,26).translate(a,h,s*.803),silver)
      for(let j=0;j<7;j++){
        const t=j*2*pi/7+.125*k
        box(silver,a+.125*Math.cos(t),h+.125*Math.sin(t),s*.806,.157,.039,.025,t+.152)
      }
      wheel(silver,.065,.814,.025)
      wheel(rubber,.032,.828,.009)
      for(let i=0;i<4;i++){
        const q=.25*pi+i*.5*pi
        piece(cylinder,lip,a+.046*Math.cos(q),h+.046*Math.sin(q),s*.829,.009,.009,.008)
      }
    }
  }
  box(seal,0,.264,0,3.396,.218,1.168)
  // Hood, rear deck and the supporting inner shell underneath the glass.
  skin(body,sections.map(([a,h,w])=>[-1,-.87,-.59,0,.59,.87,1].map(t=>
    [a,h+.048*(1-t*t),t*(w-.054)])))
  for(const [a,h,d] of [sections[0],sections.at(-1)]){
    const s=Math.sign(a)
    skin(body,[-1,-.84,-.51,0,.51,.84,1].map(t=>[
      [a-.066*s,.199,t*(d-.032)],[a-.012*s,.311,t*(d-.008)],[a,.497,t*d],
      [a,h,t*(d-.054)],[a,h+.048*(1-t*t),t*(d-.054)]]))
  }
  // Windscreen and rear screen curve out at their centres. Each top
  // edge shares its vertex locations with the rolled edge of the roof.
  const span=[-1,-.86,-.62,-.32,0,.32,.62,.86,1]
  const rear=t=>[-1.327+.05*t*t,1.431-.034*t*t,t*.553]
  const front=t=>[.323-.052*t*t,1.442-.032*t*t,t*.57]
  const sill=(s,t)=>s===1?[.981-.096*t*t,.889-.033*t*t,.726*t]:
    [-1.724+.052*t*t,.966-.016*t*t,.692*t]
  for(const s of sides){
    const top=s===1?front:rear
    const rows=[0,.24,.55,.8,1].map(f=>span.map(t=>{
      const a=sill(s,t),b=top(t)
      return a.map((v,i)=>v+(b[i]-v)*f+(i===0?s*.048*f*(1-f):0))
    }))
    skin(glass,rows)
    for(const j of [0,span.length-1])line(body,rows.map(r=>r[j]),s===1?.045:.064)
    line(seal,rows[0],.018)
    line(body,rows.at(-1),.027)
  }
  skin(body,[rear, t=>[-1.204,1.491-.059*t*t,t*.574],
    t=>[-.895,1.519-.066*t*t,t*.601],t=>[-.435,1.523-.068*t*t,t*.61],
    t=>[.051,1.504-.063*t*t,t*.597],front].map(fn=>span.map(fn)))
  for(const s of sides){
    const sillLine=[[-1.675,.95,.692],[-1.333,.978,.734],[-.981,.971,.751],
      [-.365,.94,.761],[.265,.908,.759],[.661,.882,.753],[.885,.856,.726]]
    const upper=[[-1.277,1.397,.553],[-1.178,1.433,.571],[-.922,1.454,.601],
      [-.358,1.455,.611],[.086,1.439,.596],[.274,1.405,.574],[.271,1.41,.57]]
    const sidePoint=([u,v,d])=>[u,v,s*d]
    const low=sillLine.map(sidePoint),high=upper.map(sidePoint)
    skin(glass,[low,high])
    skin(body,[low,low.map(([a])=>[a,belt(a)-.006,s*(wide(a)-.022)])])
    line(seal,low,.022);line(body,high,.031)
    // Rear quarter panel, B-pillar and painted A-pillar.
    skin(body,[[low[0],low[1],low[2]],[high[0],high[1],high[2]]])
    line(body,[low[0],high[0],high[1]],.051)
    line(seal,[low[2],high[2]],.022)
    rod(seal,low[3],high[3],.055,8)
    rod(seal,low[5],high[5],.021)
    for(const points of [[[-1.017,.955],[-1.029,.679],[-.818,.484],[-.717,.231]],
      [[-.363,.939],[-.394,.727],[-.411,.243]],[[.713,.863],[.746,.598],[.733,.255]]]){
      line(0x2b2b2b,points.map(([a,b])=>[a,b,s*(wide(a)-Math.max(0,.659-b)*.049)]),.006)
    }
    for(const [a,b] of [[-.868,.817],[-.176,.789]]){
      oval(seal,a,b,s*.799,.108,.028,.012)
      oval(body,a,b+.009,s*.819,.103,.02,.023)
    }
    rod(seal,[.643,.902,s*.732],[.597,.966,s*.874],.031)
    oval(body,.607,.986,s*.885,.099,.062,.096)
    oval(seal,.555,.985,s*.887,.057,.057,.092)
    oval(glass,.514,.987,s*.889,.025,.047,.076)
    rod(rubber,[.934,.888,s*.375],[.839,.968,s*.014],.008)
  }
  // Fascia, inset grille, clear-lens lamps and rear hatch furniture.
  box(seal,1.804,.397,0,.039,.225,.914)
  for(let j=-2;j<=2;j++)box(rubber,1.827,.395+j*.041,0,.017,.014,.886)
  box(seal,1.809,.601,0,.028,.089,.709)
  box(silver,1.826,.63,0,.021,.018,.735)
  oval(silver,1.835,.593,0,.021,.042,.057)
  box(rubber,-1.797,.366,0,.041,.054,1.205)
  box(seal,-1.801,.733,0,.028,.062,.368)
  oval(silver,-1.812,.792,0,.016,.038,.05)
  box(body,-1.36,1.431,0,.213,.044,1.171,.023)
  box(0x9c1719,-1.467,1.426,0,.012,.026,.311)
  rod(seal,[-1.711,1.014,.043],[-1.651,1.066,-.381],.012)
  oval(rubber,-1.713,1.018,.053,.027,.026,.029)
  draw(new T.TorusGeometry(.077,.005,4,20).translate(-1.236,.794,-.804),rubber)
  rod(seal,[-.948,1.485,0],[-1.093,1.733,0],.009)
  for(const s of sides){
    oval(seal,1.677,.633,s*.572,.074,.112,.237,.112,s*.472)
    oval(silver,1.69,.641,s*.57,.074,.094,.228,.131,s*.472)
    oval(0xe7ebdf,1.729,.644,s*.542,.062,.072,.114,0,s*.497)
    oval(0xd18737,1.602,.651,s*.742,.031,.044,.06,0,s*.477)
    oval(seal,1.711,.369,s*.57,.069,.073,.092,0,s*.461)
    oval(lip,1.754,.373,s*.564,.032,.05,.051)
    oval(0x701923,-1.706,.792,s*.654,.084,.193,.094)
    oval(0xbb2630,-1.741,.796,s*.656,.068,.169,.082)
    oval(0xd3c9af,-1.763,.779,s*.654,.053,.036,.079)
    box(0xa92c2b,-1.76,.287,s*.476,.023,.034,.151)
    const a=s===1?1.838:-1.819,b=s===1?.452:.56
    box(seal,a,b,0,.021,.127,.537)
    box(0xeeeade,a+s*.012,b,0,.011,.106,.511)
    box(0x223f85,a+s*.019,b,s*.23,.006,.106,.047)
    for(const j of sides)oval(lip,a+s*.019,b,j*.185,.006,.006,.006)
  }
}
