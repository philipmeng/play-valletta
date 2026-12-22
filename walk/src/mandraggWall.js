import * as T from 'three'
import {surface} from './storefront.js'
import {west,east,landing,flank} from './mandraggGrade.js'

// The high harbour wall, its west return and the short retaining end
// beside the stairs. Outward normals face the water. The 2017 Qoan
// photographs show the cordon, projecting scupper and worn stone shield.
// The plate and scupper positions are estimated from the two oblique views.
const crown=-24.088,cord=-27.723,aged='dark',pale='light',stone='stone'
const slope=.0125
const depth=y=>.482+(cord-y)*slope

// One continuous, perspective-correct exposure across the long face. Keep
// the stone texture's metre-scale joints and relief at walking distance.
// Fade out before the lamp standards, boatyard and bedrock on the negative.
// Use a separate material so the garage doors using fl-quay are untouched.
function patina(w,f){
  const shot=w.mats?.['fl-quay'],rock=w.mats?.dark
  if(!shot?.map||!rock?.map)return
  const finish=shot.clone()
  finish.normalMap=rock.normalMap
  finish.normalScale.copy(rock.normalScale)
  finish.customProgramCacheKey=()=>'mandragg-masonry'
  finish.onBeforeCompile=s=>{
    s.uniforms.blockwork={value:rock.map}
    s.uniforms.blockTint={value:rock.color}
    s.vertexShader='varying vec2 courseUV;\n'+s.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      courseUV=position.xy/5.2;
      #ifdef USE_NORMALMAP
        vNormalMapUv=courseUV;
      #endif
    `)
    s.fragmentShader='varying vec2 courseUV; uniform sampler2D blockwork; uniform vec3 blockTint;\n'+s.fragmentShader
    s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
      {
        vec2 px=vec2(vMapUv.x,1.-vMapUv.y)*vec2(960.,1440.);
        vec3 wall=texture2D(blockwork,courseUV).rgb*blockTint;
        vec3 stain=texture2D(map,vMapUv).rgb;
        float fall=px.y+.078*px.x-927.;
        float mask=smoothstep(0.,22.,fall)*(1.-smoothstep(978.,1008.,px.y));
        float lamp=smoothstep(931.,959.,px.y)*(1.-smoothstep(9.,22.,abs(px.x-432.)));
        mask*=1.-lamp;
        mask*=smoothstep(51.,102.,px.x)*(1.-smoothstep(814.,862.,px.x));
        float level=courseUV.y*5.2;
        float damp=1.-smoothstep(-42.,-38.,level);
        wall*=mix(vec3(1.),vec3(.78,.76,.70),damp);
        diffuseColor.rgb*=mix(wall,stain*vec3(1.05,1.01,.96),.74*mask);
      }
    `)
  }
  const g=new T.PlaneGeometry(f.L-.034,19.5,36,18),{uv,position:p}=g.attributes
  for(let j=0;j<uv.count;j++){
    const t=uv.getX(j),v=1-uv.getY(j)
    // The near end is on the right in the ferry photograph.
    const q=t/(1.36-.36*t),a=51+812*q
    uv.setXY(j,a/960,1-(927-.078*a+v*(174+51*q))/1440)
    p.setZ(j,depth(cord-.166-19.5*v)+.008)
  }
  g.computeVertexNormals()
  f.solid(f.L/2,cord-.166-9.75,0,g,finish)
}

function shield(f,u){
  // Stone surround and scrolls, with the surviving worn field on its
  // curved face. There is no reconstruction of missing heraldic charges.
  const y=cord+.28
  const outline=new T.Shape()
  outline.moveTo(-.446,1.673)
  outline.quadraticCurveTo(0,2.013,.446,1.673)
  outline.bezierCurveTo(.354,.891,.688,.547,0,.213)
  outline.bezierCurveTo(-.688,.547,-.354,.891,-.446,1.673)
  const shape=new T.ExtrudeGeometry(outline,{bevelSegments:2,bevelSize:.044,bevelThickness:.043,depth:.102})
  f.solid(u,y,.451,shape,pale)
  for(const side of [-1,1]){
    for(const [x,h,r]of [[.526,1.515,.126],[.521,.678,.147],[.239,.245,.093]]){
      f.solid(u+side*x,y+h,.494,new T.TorusGeometry(r,.058,6,15),stone)
      f.ball(u+side*x,y+h,.502,r*.71,r*.71,r*.394,aged)
    }
    f.box(u+.506*side,y+1.067,.47,.113,.698,.114,stone,-side*.093)
    f.box(u+.334*side,y+.433,.481,.496,.117,.149,pale,.59*side)
    f.box(u+.333*side,y+1.773,.523,.641,.155,.123,pale,-side*.322)
  }
  f.ball(u,y+1.916,.522,.194,.128,.107,pale)
  f.ball(u,y+.176,.511,.145,.13,.096,stone)
  surface(f,['fl-quay',960,1440,[495,850,505,849,506,870,494,871]],u,y+.561,.607,.712,1.076,
    (s,t)=>.026*Math.sin(s*Math.PI)*Math.sin(t*Math.PI))
}

function outlet(f){
  const x=12.31,y=cord+.714
  f.box(x,y,.42,1.063,.978,.09,aged)
  f.box(x,y,.47,.788,.691,.062,0x3d3429)
  surface(f,['fl-mandra',960,640,[801,463,820,465,820,482,801,480]],x,y-.336,.506,.752,.68)
  for(const s of [-1,1])f.box(x+.449*s,y,.501,.129,.733,.201,stone)
  f.box(x,y+.408,.517,1.127,.17,.292,pale)
  f.box(x,y-.358,.551,1.014,.092,.372,aged,0,.175)
  // Broken dark courses descending below the outlet, not a painted pipe.
  for(let j=0;j<15;j++){
    const v=cord-.436-j*.337
    f.box(x+.087*Math.sin(j*2.15)-.032*j,v,depth(v)+.009,.696-j*.027,.321,.034,
      j%3===2?aged:'rough')
  }
}

function courses(w,f){
  w.fence(...f.at(0),...f.at(f.L),.884)
  if(w.colliders?.length)w.colliders.at(-1).mandraggWall=true
  const L=f.L,u=L/2
  // The lower masonry leans out into the quay. Keep its full batter
  // inside the narrow collision strip including the pedestrian's radius.
  const g=new T.BoxGeometry(L,20.23,1),p=g.attributes.position
  for(let j=0;j<p.count;j++)p.setZ(j,p.getZ(j)<0?-.451:depth(cord+p.getY(j)-10.115))
  g.computeVertexNormals()
  f.solid(u,cord-10.115,0,g,aged)
  f.box(u,(crown+cord)/2-.089,0,L,crown-cord-.178,.84,stone)
  f.box(u,crown-.123,0,L,.192,.895,aged)
  f.box(u,cord-.136,.468,L,.128,.17,aged)
  f.box(u,cord+.107,.455,L,.107,.153,stone)
  f.solid(u,cord,.463,new T.CylinderGeometry(.165,.165,L,14).rotateZ(Math.PI/2),pale)
  const caps=Math.ceil(L/.994)
  for(let i=0;i<caps;i++){
    const x=(i+.5)*L/caps
    f.box(x,crown-.094,.002,L/caps-.006,.189,.937,i%11===4?stone:pale)
    if(i%2)f.solid(x,cord,.463,new T.CylinderGeometry(.17,.17,L/caps-.016,14).rotateZ(Math.PI/2),i%7?stone:aged)
  }
  // Isolated repairs and beds cut to the quoin rather than a second
  // photograph tiled all the way round the parapet.
  for(let j=0;j<9;j++)for(let i=0;i<L/.858-1;i++){
    const r=Math.sin(i*821.36+j*24.47)*771.78
    if(r-Math.floor(r)>.078)continue
    const x=(i+.5+(j%2)*.5)*.858
    f.box(x,cord+.367+.354*j,.421,.823,.343,.027,i%4?aged:pale)
  }
}

function corner(w,p){
  const [x,z]=p
  w.cyl(x,cord-10.116,z,.501,.753,20.24,aged,8)
  w.cyl(x,(cord+crown)/2,z,.454,.454,crown-cord,stone,8)
  w.cyl(x,crown-.114,z,.493,.498,.225,pale,10)
  w.cyl(x,cord,z,.538,.538,.258,stone,10)
  w.mesh(new T.TorusGeometry(.468,.166,8,16).rotateX(Math.PI/2),pale,x,cord,z)
}
export function mandraggWall(w,front){
  const wall=front(east,west),side=front(west,flank),end=front(landing,east)
  for(const f of [wall,side,end])courses(w,f)
  for(const p of [west,east])corner(w,p)
  patina(w,wall)
  shield(wall,wall.L*.529)
  outlet(side)
}
