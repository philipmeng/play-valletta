import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// The street photograph of 24 North Street catches a small ginger tabby
// sitting just off the kerb. Local +z points towards the door.
export function northCat(w){
  const cat=new T.Group(),head=new T.Group(),eyes=new T.Group()
  cat.name='North Street · ginger cat'
  const x=905.33,z=2.22
  cat.position.set(x,w.ground(x,z),z)
  cat.rotation.y=-1.117
  w.scene.add(cat);cat.add(head);head.add(eyes)
  head.position.set(0,.313,.088)
  eyes.position.set(0,.014,.047)
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide})
  const cinnamon=0xbc743d,honey=0xd79755,ivory=0xf5d6aa,stripe=0x955126
  const parts=[]
  function fur(g,c,pattern=false){
    const p=g.attributes.position,colors=[],base=new T.Color(c)
    for(let i=0;i<p.count;i++){
      const u=p.getX(i),v=p.getY(i),s=p.getZ(i)
      const band=Math.cos(117*s+47*v+2.4*Math.sin(34*u+19*v))
      const value=pattern?.975-.34*Math.max(0,band)**3+.036*Math.sin(620*s+920*v):1
      colors.push(base.r*value,base.g*value,base.b*value)
    }
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    parts.push(g)
  }
  function finish(group){
    const mesh=new T.Mesh(mergeGeometries(parts),material)
    mesh.receiveShadow=true;mesh.layers.enable(2)
    group.add(mesh)
    parts.length=0
  }
  function round(c,x,y,z,a,b,d,angle=0,coat=false){
    const g=new T.SphereGeometry(1,coat?24:10,coat?18:8)
    fur(g.scale(a,b,d).rotateX(angle).translate(x,y,z),c,coat)
  }
  // A single loft runs from the planted haunches up the sloped spine.
  const trunk=new T.LatheGeometry([
    [.009,.005],[.074,.016],[.093,.046],[.099,.079],[.093,.123],
    [.081,.161],[.073,.191],[.071,.215],[.063,.242],[.051,.275],[.045,.317],[.01,.328]
  ].map(([a,y])=>new T.Vector2(a,y)),32)
  const pos=trunk.attributes.position
  for(let i=0;i<pos.count;i++){
    const y=pos.getY(i)
    pos.setZ(i,pos.getZ(i)*(1.43-y)-.075+.495*y)
  }
  trunk.computeVertexNormals()
  fur(trunk,cinnamon,true)
  round(ivory,0,.226,.085,.045,.078,.038,.25)
  for(const s of [-1,1]){
    round(honey,s*.073,.077,-.055,.051,.071,.094,.33,true)
    round(cinnamon,s*.041,.116,.087,.024,.111,.026,-.118,true)
    round(ivory,s*.042,.019,.101,.027,.019,.048)
  }
  const curve=new T.CatmullRomCurve3([[-.044,.065,-.135],[-.104,.038,-.177],
    [-.157,.021,-.126],[-.161,.019,-.026],[-.132,.017,.044],[-.087,.021,.069]]
    .map(a=>new T.Vector3(...a)))
  const tail=new T.TubeGeometry(curve,36,.017,8,false)
  fur(tail,honey,true)
  round(stripe,-.085,.021,.07,.017,.017,.018)
  finish(cat)

  round(honey,0,0,0,.069,.061,.063,0,true)
  for(const s of [-1,1]){
    const ear=(r,h,d,offset,c)=>fur(new T.ConeGeometry(r,h,5).scale(1,1,d)
      .rotateZ(-s*.367).translate(s*.048,.057,offset),c)
    ear(.032,.075,.55,-.005,cinnamon)
    ear(.02,.048,.42,.007,0xc87b6a)
    round(ivory,s*.014,-.016,.054,.022,.016,.018)
    for(let i=0;i<3;i++){
      const whisker=new T.QuadraticBezierCurve3(new T.Vector3(s*.019,-.012,.069),
        new T.Vector3(s*.054,-.005-.006*i,.074),new T.Vector3(s*.097,-.009-.012*i,.068))
      fur(new T.TubeGeometry(whisker,5,.00048,3,false),ivory)
    }
  }
  round(0x693d34,0,-.007,.071,.009,.006,.005)
  finish(head)
  for(const s of [-1,1]){
    round(0x50321f,s*.028,0,.007,.014,.011,.008)
    round(0xb8b755,s*.028,0,.009,.012,.009,.007)
    round(0x252014,s*.027,0,.015,.004,.008,.003)
    round(0xffedd7,s*.025,.004,.018,.002,.002,.001)
  }
  finish(eyes)
  w.tick(t=>{
    const dx=w.camera.position.x-x,dz=w.camera.position.z-z,d=Math.hypot(dx,dz)
    cat.visible=d<43
    if(!cat.visible)return
    const look=Math.atan2(dx,dz)-cat.rotation.y
    const angle=Math.atan2(Math.sin(look),Math.cos(look))
    const interest=T.MathUtils.smoothstep(7-d,0,4)*T.MathUtils.smoothstep(Math.cos(angle),-.58,.2)
    head.rotation.y=.16*Math.sin(t*1.02)+interest*T.MathUtils.clamp(angle,-1.18,1.18)
    head.rotation.x=.077*Math.sin(t*1.73)-.369*interest
    head.position.y=.313+.002*Math.sin(t*2.81)
    eyes.scale.y=.06+.94*T.MathUtils.smoothstep(Math.abs(t%5.4-2.7),.027,.132)
  })
}
