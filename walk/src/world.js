import {streetPhotos,photoFile} from './streetPhotos.js'
import * as T from 'three'
import { ground } from './route.js'

const up = new T.Vector3(0,1,0)
const unit = new T.BoxGeometry(1,1,1)
const shapes = new Map()
const sharedShape = (key,make) => { if (!shapes.has(key)) shapes.set(key,make()); return shapes.get(key) }

// Normalised left, top, width, height in the original photo. These
// regions are uploaded to the GPU. The place cards keep the full files.
export const photoRegions={
  'slp-ascent':[.415,.791,.259,.124],
  'slp-john':[.098,.101,.567,.872],
  'slp-paul':[.306,0,.342,.577],
  'slp-corner':[.614,.798,.24,.119],
  'slp-door':[.231,.372,.464,.512],
  'slp-crest':[.198,.238,.598,.576],
  'slp-plaque':[.276,.174,.462,.651],
  'slp-statue':[.377,.383,.235,.614],
  'slp-facade':[.055,.643,.112,.127],
  'pn-peter':[.028,.184,.264,.575],
  'pn-press':[.238,.155,.514,.383],
  'pn-grey':[.052,.123,.563,.67],
  'zak-pier':[.002,.18,.373,.79],
  'zak-blue':[.34,.112,.304,.736],
  'zak-axis':[.375,.732,.077,.166],
  'pz-mizzi':[.331,.274,.396,.679],
  'pz-bronze':[.36,.302,.27,.501],
  'pz-reverse':[.157,.327,.725,.657],
  'pz-shoulder':[0,.732,1,.267],
  'pz-wings':[0,.242,1,.431],
  'svy-lucia':[.622,.042,.376,.51],
  'svy-bubbles':[.27,.166,.729,.78],
  'repE-turn':[.709,.04,.153,.72],
  'jsq-lion':[.23,.042,.468,.68],
  'jsq-kiosk':[.755,.501,.081,.131],
  'jsq-flags':[.715,0,.285,.824],
  'jsq-return':[.253,.027,.402,.669],
  'prv-portal':[.237,.125,.532,.464],
  'prv-angle':[.188,.549,.454,.39],
  'prv-east':[.575,.224,.077,.149],
  'prv-carving':[.407,.354,.593,.518],
  'ko-aps':[.291,.234,.49,.573],
  'ko-evening':[.787,.55,.061,.062],
  'ko-melita':[.643,.339,.347,.212],
  'ko-royal':[.747,.122,.099,.191],
  'ko-carts':[.096,.142,.299,.353],
  'ko-john':[.027,.381,.109,.219],
  'me-gallery':[.02,.147,.2,.17],
  'me-door':[.235,.115,.521,.885],
  'me-orthodox':[.27,.104,.73,.86],
  'cp-curtain':[.339,.578,.129,.054],
  'cp-tower':[.031,.107,.413,.485],
  'cp-quay':[.003,.129,.209,.588],
  'cp-scarp':[0,.113,.102,.561],
  'cp-blue':[.609,.331,.312,.236],
  'tz-tallinja':[.082,.261,.622,.629],
  'tz-tritons':[.286,.483,.351,.488],
  'tz-travertine':[.302,.557,.326,.285],
  'tz-vault':[.607,.249,.308,.459],
  'tz-bridge':[.406,.175,.212,.265],
  'lf-triton':[0,.403,1,.28],
  'tz-cascade':[.536,.293,.463,.314],
  'tz-square':[.757,.412,.243,.266],
  'bw-bend':[.583,.492,.087,.069],
  'bw-steps':[.541,.59,.369,.39],
  'mb-victoria':[.141,.194,.067,.042],
  'mb-tile':[.303,.34,.391,.274],
  'mb-decelis':[.49,.29,.427,.71],
  'mb-tablet':[0,0,.677,1],
  'bw-anton':[.298,.167,.087,.061],
  'bw-overlook':[.056,.429,.081,.103],
  'lv-climb':[.374,.157,.072,.119],
  'lv-glass':[.152,.042,.707,.942],
  'lv-upper':[.311,.192,.406,.246],
  'lv-arch':[.312,.511,.291,.23],
  'lv-axis':[.708,.254,.125,.203],
  'lv-plaque':[.114,.109,.812,.721],
  'lv-saint':[.313,.107,.334,.678],
  'lv-pair':[.286,.183,.281,.582],
  'br-open':[.322,.269,.074,.092],
  'br-wide':[.149,.496,.635,.115],
  'br-front':[.059,.583,.773,.185],
  'br-wharf':[.554,.061,.44,.379],
  'br-east':[.537,.177,.212,.493],
  'br-navy':[.231,.088,.629,.778],
  'fl-boat':[.284,.456,.4,.149],
  'fl-boat-port':[.318,.49,.371,.148],
  // The low door and painted wall extend past the blue timber balconies.
  'fl-blue':[.101,.485,.895,.491]
}

const shadeLift={'slp-door':.745,'pc-doors':.625,'sw-crest':.689,'prv-angle':.61,'pz-bronze':.625,'pz-shoulder':.993,'pz-reverse':.794,'zak-bow':.695}
import {WebBatch} from './webBatch.js'

export function materials(loader=new T.TextureLoader()) {
  const out={}
  const surfaces={
    stone:[4.2,[1.16,1.13,1.07],.7], light:[3.4,[1.12,1.2,1.32],.3],
    dark:[5.2,[.99,1,1.02],.84], paving:[3.65,[1.16,1.37,1.65],.53],
    rough:[3.6,[.96,.96,.93],.65], street:[3.45,[1.38,1.51,1.7],.52]
  }
  // Limit the GPU copy on touch devices. The full-resolution photographs
  // remain available to the photo viewer and on desktop displays.
  const limit=globalThis.matchMedia?.('(pointer:coarse)').matches?2048:Infinity
  const fitTexture=(t,key)=>{
    if(photoRegions[key]){
      const [u,v,b,h]=photoRegions[key],image=t.image
      const w=image.width*b,a=image.height*h,s=Math.min(1,limit/Math.max(w,a))
      const tile=document.createElement('canvas')
      tile.width=Math.round(w*s);tile.height=Math.round(a*s)
      const ctx=tile.getContext('2d')
      if(ctx){
        ctx.imageSmoothingQuality='high'
        ctx.drawImage(image,u*image.width,v*image.height,w,a,0,0,tile.width,tile.height)
        t.repeat.set(1/b,1/h)
        t.offset.set(-u/b,(v+h-1)/h)
        t.image=tile;t.needsUpdate=true
        return
      }
    }
    const image=t.image,scale=limit/Math.max(image.width,image.height)
    if(scale>=1)return
    const surface=document.createElement('canvas')
    surface.width=Math.round(image.width*scale);surface.height=Math.round(image.height*scale)
    const ctx=surface.getContext('2d')
    if(!ctx)return
    ctx.imageSmoothingQuality='high'
    ctx.drawImage(image,0,0,surface.width,surface.height)
    t.image=surface;t.needsUpdate=true
  }
  const load=(file,color=false)=>{
    const fit=tex=>fitTexture(tex,file)
    const t=loader.loadKey?loader.loadKey(file,fit,photoRegions[file])
      :loader.load(globalThis.vallettaAssets?.[file] ?? ('./'+photoFile(file)),fit)
    t.colorSpace=color?T.SRGBColorSpace:T.NoColorSpace
    t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=color?8:4
    return t
  }
  for (const [key,[scale,tint,bump]] of Object.entries(surfaces)){
    const m=new T.MeshStandardMaterial({map:load(key,true),normalMap:load(key+'-normal'),roughness:.89,normalScale:new T.Vector2(bump,bump),color:new T.Color(...tint),side:T.DoubleSide})
    m.userData.uvScale=scale; m.name=key; out[key]=m
  }
  // Original photographs stay intact. Surface coordinates are assigned by
  // the landmark meshes and the paving shader, independent of world scale.
  for(const [name,key] of [['gatePhoto','bridge'],['auberge','castille'],['fins','parliament'],['rustication','teatru']]){
    const map=load(key,true)
    map.wrapS=map.wrapT=T.ClampToEdgeWrapping
    const m=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.91,
      emissiveMap:map,emissiveIntensity:name==='auberge'?.134:.03,emissive:0xffffff})
    if(name==='rustication')m.color.setRGB(.55,.502,.427)
    m.name=name;out[name]=m
  }
  for(const {key} of streetPhotos){
    const map=load(key,true)
    map.wrapS=map.wrapT=T.ClampToEdgeWrapping
    const m=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.89})
    // A little indirect light in the recessed shop interiors.
    // Compensate for the warm cast on the weathered Melita carving
    // and the deep shadow already present in the recessed green doors.
    if(key==='mb-tile')m.color.setRGB(1.93,2.21,2.62)
    if(key==='mb-tablet')m.color.setRGB(1.079,1.221,1.23)
    if(key==='tz-vault')m.color.setRGB(3.11,3.04,2.91)
    if(key==='tz-square')m.color.setRGB(1.54,1.51,1.42)
    if(key==='tz-tallinja')m.color.setRGB(1.28,1.32,1.37)
    if(key==='fl-blue')m.color.setRGB(1.31,1.338,1.376)
    if(key==='sm-oculus')m.color.setRGB(.912,1.209,1.814)
    if(key==='sm-store')m.color.setRGB(1.536,1.684,1.448)
    if(key==='sm-shield')m.color.setRGB(1.51,1.46,1.37)
    if(key==='pz-shoulder')m.color.setRGB(.38,.406,.429)
    if(key==='mc-james')m.color.setRGB(.643,.598,.525)
    // These flagstones were photographed in deep shade under a balcony.
    if(key==='fn-treads')m.color.setRGB(2.24,2.57,3.18)
    // Only small pieces of ironwork, glass and timber use the night
    // exposures. Recover the shadowed side without tinting the white cases.
    if(['mw-rails','mw-iron','mw-cross'].includes(key))m.color.setRGB(1.75,1.746,1.634)
    // Neutralise the amber streetlight falling on the recessed panel.
    if(key==='mk-vault')m.color.setRGB(1.046,1.797,3.234)
    // Sunlit mortar and shadowed jambs from the same exposure.
    if(key==='zk-patrick')m.color.setRGB(1.51,1.484,1.423)
    if(key.startsWith('shop-')||key==='rp-window'||key==='rp-filigree'||key==='rp-run'||key==='rp-doors'){
      m.emissiveMap=map;m.emissive.set(0xffffff);m.emissiveIntensity=.14
    }
    // Shaded details have already been exposed once in the source frame.
    // Gently lift the deepest shadows before re-lighting the texture.
    if(shadeLift[key]||key==='fn-treads'||key==='md-preti'||/^(mc|it|ju|ic|do|sw|sc|sg|de|lc|sn|pm|dm|fj|ef)-/.test(key)||key.startsWith('rc-')||key==='rr-grech'||key==='sq-corner'||key==='sq-arches'){
      const lift=shadeLift[key]??(key==='fn-treads'?.734:key==='md-preti'?.674:key.startsWith('sn-')?.708:key==='pm-balcony'?.716:key==='rc-west'?.52:key==='rc-grech'?.68:key==='rc-east'?.72:key==='rr-grech'?.76:key.startsWith('sq-')?.70:.86)
      m.customProgramCacheKey=()=>'street-negative-'+lift
      m.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
          '#include <map_fragment>\n diffuseColor.rgb=pow(diffuseColor.rgb,vec3('+lift+'));')
      }
    }
    m.name=key;out[key]=m
  }
  out.paving.republic=load('republic',true)
  return Object.assign(out,{
    iron:new T.MeshStandardMaterial({color:0x344141,roughness:.54,metalness:.38}),
    wood:new T.MeshStandardMaterial({color:0x795033,roughness:.83}),
    glass:new T.MeshStandardMaterial({color:0x304751,roughness:.21,metalness:.27}),
    flat:new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  })
}

// Compile the architecture into a few indexed draws per neighbourhood. Store vertices
// relative to the city, never latitude/longitude, so GPU coordinates stay well-conditioned.
export class World {
  constructor(scene,mats=materials(),compact=false){
    this.compact=compact
    this.scene=scene;this.mats=mats;this.ground=ground;this.callbacks=[];this.colliders=[]
    this.chunks=new Map();this.groups=[];this.mat=new T.Matrix4()
    this.normalMat=new T.Matrix3();this.p=new T.Vector3();this.n=new T.Vector3()
    this.scale=new T.Vector3();this.rot=new T.Quaternion();this.e=new T.Euler();this.color=new T.Color()
    this.mapShapes=[];this.work=0
  }
  tick(fn){this.callbacks.push(fn)}
  box(x,y,z,a,b,c,m,ry=0,rz=0,rx=0){this.add(unit,m,x,y,z,ry,rz,rx,a,b,c)}
  ball(x,y,z,a,b,c,m,s=8){this.add(sharedShape('s'+s,()=>new T.SphereGeometry(1,s,Math.max(4,Math.ceil(s*.66)))),m,x,y,z,0,0,0,a,b,c)}
  cyl(x,y,z,r1,r2,h,m,s=12,rz=0,rx=0){
    const r=Math.max(r1,r2)||.0001,t=r1/r,b=r2/r
    this.add(sharedShape('c'+[s,t,b].join(':'),()=>new T.CylinderGeometry(t,b,1,s)),m,x,y,z,0,rz,rx,r,h,r)
  }
  wall(a,b,c,d,y,h,w,m){this.box((a+c)/2,y+h/2,(b+d)/2,Math.hypot(c-a,d-b),h,w,m,-Math.atan2(d-b,c-a))}
  mesh(g,m,x=0,y=0,z=0,ry=0,rz=0,rx=0){this.add(g,m,x,y,z,ry,rz,rx,1,1,1)}
  add(g,m,x,y,z,ry,rz,rx,sx,sy,sz){
    if(!sx||!sy||!sz)return
    const mat=m?.isMaterial?m:this.mats[m]||this.mats.flat
    const flat=mat===this.mats.flat
    const k=mat.id+':'+Math.floor((x+12)/65)+':'+Math.floor((z+28)/65)
    let b=this.chunks.get(k)
    if(!b){
      b=this.compact?new WebBatch(mat,flat):{m:mat,positions:[],normals:[],colors:[],uv:[],indices:[]}
      this.chunks.set(k,b)
    }
    const {position,normal,uv,color}=g.attributes
    if(!normal)g.computeVertexNormals()
    const normals=g.attributes.normal
    const {p,n,rot,e,scale,normalMat,mat:matrix}=this
    matrix.compose(p.set(x,y,z),rot.setFromEuler(e.set(rx,ry,rz,'YXZ')),scale.set(sx,sy,sz))
    normalMat.getNormalMatrix(matrix)
    if(flat) this.color.set(m??0xd8be99)
    if(this.compact){
      b.append(g,this)
      this.work+=position.count
      return
    }
    const offset=b.positions.length/3, tex=mat.userData.uvScale
    for(let j=0;j<position.count;j++){
      p.fromBufferAttribute(position,j).applyMatrix4(matrix)
      n.fromBufferAttribute(normals,j).applyNormalMatrix(normalMat)
      b.positions.push(p.x,p.y,p.z);b.normals.push(n.x,n.y,n.z)
      if(flat) b.colors.push(this.color.r,this.color.g,this.color.b)
      else if(mat.vertexColors) b.colors.push(color?.getX(j)??1,color?.getY(j)??1,color?.getZ(j)??1)
      if(tex){
        if(Math.abs(n.y)>.68)b.uv.push(p.x/tex,-p.z/tex)
        else b.uv.push((Math.abs(n.x)>.72?p.z:p.x)/tex,p.y/tex)
      }else if(!flat)b.uv.push(uv?.getX(j)??0,uv?.getY(j)??0)
    }
    const idx=g.index?.array
    for(let j=0,count=idx?idx.length:position.count;j<count;j++)b.indices.push(offset+(idx?idx[j]:j))
    this.work+=position.count
  }
  flush(){
    for(const b of this.chunks.values()){
      const g=new T.BufferGeometry()
      if(this.compact)b.finish(g)
      else{
        for(const [name,data,size] of [['position',b.positions,3],['normal',b.normals,3],['color',b.colors,3],['uv',b.uv,2]]){
          if(data.length)g.setAttribute(name,new T.Float32BufferAttribute(data,size))
          data.length=0
        }
        g.setIndex(b.indices);b.indices.length=0
      }
      g.computeBoundingSphere()
      if(!Number.isFinite(g.boundingSphere.radius))throw new Error('Invalid coordinates in '+b.m.name)
      const mesh=new T.Mesh(g,b.m)
      mesh.castShadow=!b.m.transparent&&b.m.name!=='paving'&&b.m.name!=='street'
      mesh.receiveShadow=true;mesh.matrixAutoUpdate=false
      this.scene.add(mesh);this.groups.push(mesh)
    }
    this.chunks.clear()
  }
  block(x,z,w,d,yaw=0,hop=0){
    this.colliders.push({x,z,hop,c:Math.cos(yaw),s:Math.sin(yaw),a:w/2,b:d/2,r:Math.hypot(w,d)/2+1})
  }
  fence(x,z,u,v,d=.25){this.block((x+u)/2,(z+v)/2,Math.hypot(u-x,v-z),d,-Math.atan2(v-z,u-x))}
}
