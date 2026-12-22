import * as T from 'three'
import {surface} from './storefront.js'

// Anton Agius, Sette Giugno. Trace the bronze from both approaches. Each
// working plane is in pixels on its own photographic proof. Positive depth
// is towards that photographer. A single turn puts both in world space.
const X=590.38,Z=-17.22,turn=-Math.PI/2
const front={key:'gm-memorial',w:637.5,h:850,x:322,y:470,k:.00852,sign:1}
const back={key:'gj-reverse',w:426.667,h:640,x:221,y:513,k:.00814,sign:-1}
const detail=(key,w,h,left,top,right,bottom)=>({key:'gj-'+key,w,h,left,top,right,bottom})
const staff=detail('staff',560,373.333,186,79,326,266)
const bent=detail('bowed',560,373.333,174,51,388,301)
const fallen=detail('fallen',373.333,560,66,116,319,539)
const grief=detail('grief',640,426.667,178,110,312,243)
const pi=Math.PI,vec=(...p)=>new T.Vector3(...p)

// The six exposures range from midday sun to deep shade. Take only
// luminance from the photographs and keep the reflected light, patina
// and shadows in world space. The plain backs use the same bronze finish.
function bronze(w,source){
  const direct=source===front,reverse=source===back||source===grief
  const m=new T.MeshStandardMaterial({map:source?w.mats[source.key].map:null,
    color:0xffffff,vertexColors:true,roughness:.495,metalness:.36,side:T.DoubleSide})
  m.name='Sette Giugno · '+(source?.key??'cast bronze')
  m.customProgramCacheKey=()=>!source?'giugno-plain':direct?'giugno-shade':reverse?'giugno-back':'giugno-sun'
  m.onBeforeCompile=shader=>{
    // Pale paving and the bank return light to the shaded side. Keep the
    // lower folds dark and let the cheeks and shoulders catch skylight.
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 castNormal=inverseTransformDirection(normal,viewMatrix);
      float bounce=.055+smoothstep(-.3,.87,castNormal.x)*.23;
      outgoingLight+=diffuseColor.rgb*mix(vec3(.55,.48,.39),vec3(1.,1.05,1.18),
        smoothstep(-.85,.95,castNormal.y))*bounce;
      #include <opaque_fragment>
    `)
    if(source){
      // World.add transforms the bronze normals to world coordinates.
      // Fade the projected face out around the ears and towards the back.
      const varying='varying float castLight;\n'
      shader.vertexShader=varying+shader.vertexShader.replace('#include <beginnormal_vertex>',
        '#include <beginnormal_vertex>\ncastLight = normal.x * '+(reverse?'1.0':'-1.0')+';')
      shader.fragmentShader=varying+shader.fragmentShader.replace('#include <map_fragment>',`
        vec3 sampleBronze=texture2D(map,vMapUv).rgb;
        float value=dot(sampleBronze,vec3(.26,.65,.09));
        float sheen=clamp(pow(value,.52) * ${direct?'5.7':'3.55'},0.,1.72);
        // Suppress bright sky or background limestone on silhouette edges.
        float edge=1.-smoothstep(.26,.54,value);
        diffuseColor.rgb*=mix(.815,.37+sheen,edge*smoothstep(-.04,.39,castLight));
      `)
    }
  }
  return m
}

function sculpt(w,datum){
  const metal=new Map()
  const material=photo=>{
    if(!metal.has(photo))metal.set(photo,bronze(w,photo))
    return metal.get(photo)
  }
  const mount=(g,source)=>{
    g.computeVertexNormals()
    w.mesh(g,material(source),X,datum,Z,turn)
  }
  function studio(view){
    const {x:x0,y:y0,sign,k}=view
    const world=(x,y,z)=>[sign*(x-x0)*k,(y0-y)*k,sign*z*k]
    // Either follow a bent centreline or loft horizontal measured sections.
    // Intermediate rings between observations keep knuckles, elbows and folds
    // continuous. The seam on each closed ring faces into the group.
    function cast(rows,{fixed=false,photo=view,fold=.027,light=1,face=false,steps=3,n=16,roll=0}={}){
      const line=new T.CatmullRomCurve3(rows.map(q=>vec(...q.slice(0,3))))
      const radii=new T.CatmullRomCurve3(rows.map((q,i)=>vec(q[3],q[4]??q[3],i)) ,false,'catmullrom',.35)
      const pos=[],uv=[],colors=[],tri=[],count=(rows.length-1)*steps
      let last=vec(1,0,0)
      for(let i=0;i<=count;i++){
        const t=i/count,centre=line.getPoint(t),r=radii.getPoint(t)
        const u=fixed?vec(0,1,0):line.getTangent(t)
        let a=vec(u.y,-u.x,0)
        if(a.lengthSq()<.015)a=last.clone().addScaledVector(u,-last.dot(u))
        if(a.dot(last)<0)a.negate()
        a.normalize();last=a
        const b=a.clone().cross(u)
        const du=.926*r.x,dv=Math.max(.025,r.y)
        for(let j=0;j<n;j++){
          const theta=2*pi*(j/n-.25)
          const cs=Math.cos(theta),sn=Math.sin(theta),q=centre.clone()
          const ripple=1+fold*(Math.cos(5*theta+8*t)+.43*Math.cos(8*theta-19*t)+.35*Math.cos(17*theta+13*t))
          const punch=face&&sn>0?profile(cs,photo===fallen?1-t:t)*sn*sn:0
          q.addScaledVector(a,cs*Math.max(.04,r.x)*ripple)
          q.addScaledVector(b,dv*(sn*ripple+punch))
          if(photo===fallen){
            const h=q.y-464,d=q.z-105
            q.y=464+h*.866-d*.5
            q.z=105+h*.5+d*.866
          }
          if(roll){
            const dx=q.x-rows[0][0],dy=q.y-rows[0][1]
            q.x=rows[0][0]+dx*Math.cos(roll)-dy*Math.sin(roll)
            q.y=rows[0][1]+dx*Math.sin(roll)+dy*Math.cos(roll)
          }
          pos.push(...world(q.x,q.y,q.z))
          if(photo?.left!=null){
            const s=.5+.474*cs
            uv.push((photo.left+(photo.right-photo.left)*s)/photo.w,1-(photo.top+(photo.bottom-photo.top)*t)/photo.h)
          }else{
            uv.push((centre.x+du*cs*a.x)/view.w,1-(centre.y+du*cs*a.y)/view.h)
          }
          const ox=Math.sin(q.y*.44+q.x*.3)*Math.cos(q.z*.82+q.x*.2)
          const rub=(.972+.099*Math.sin(q.y*2.03-q.z*2.4+q.x)+.035*ox)*light
          colors.push((.074-.008*ox)*rub,(.076+.006*ox)*rub,(.069+.011*ox)*rub)
          if(i){
            const l=i*n+j,m=i*n+(j+1)%n
            tri.push(l-n,m-n,l,m-n,m,l)
          }
        }
      }
      for(let j=1;j<n-1;j++){
        const v=count*n
        tri.push(0,j+1,j,v,v+j,v+j+1)
      }
      const g=new T.BufferGeometry()
      for(const [name,arr,size]of [['position',pos,3],['color',colors,3],['uv',uv,2]])
        g.setAttribute(name,new T.Float32BufferAttribute(arr,size))
      g.setIndex(tri)
      mount(g,photo)
    }
    const slab=(rows,options)=>cast(rows.map(([y,l,r,d,a])=>[(l+r)/2,y,d,(r-l)/2,a]),{fixed:true,...options})
    const cord=(a,b,r,opt)=>cast([[...a,r],[...b,r]],{photo:null,n:8,steps:2,fold:0,...opt})
    // Brow ridge, sockets, cheek planes, bridge, lips and chin are formed
    // in the face surface. No floating beads at the eyes or shoulders.
    function profile(x,t){
      const bump=(u,v,b,h)=>Math.exp(-(((x-u)/b)**2+((t-v)/h)**2))
      const a=Math.abs(x)
      return .27*bump(0,.566,.154,.175)+.191*bump(0,.622,.191,.051)
        +.143*bump(0,.898,.451,.097)+.096*bump(0,.752,.357,.065)
        -.112*bump(0,.759,.269,.013)+.142*bump(.408,.399,.342,.048)
        +.142*bump(-.408,.399,.342,.048)-.092*Math.exp(-(((a-.392)/.277)**2+((t-.509)/.058)**2))
    }
    function head(x,y,z,r,image=view,lean=0,upside=false){
      const slices=[[-1,.052,-.13],[-.865,.587,-.091],[-.616,.914,-.01],[-.316,1,0],
        [-.092,.982,.013],[.181,.925,.046],[.432,.819,.107],[.704,.726,.168],[.918,.498,.199],[1,.063,.277]]
      if(upside)slices.reverse()
      cast(slices.map(([t,b,d])=>[x,y+(upside?-1:1)*t*r*1.3,z+d*r,r*b,r*b*1.013]),{
        fixed:true,face:true,photo:image,fold:.018,n:32,steps:5,roll:lean})
      if(upside){
        // A single uneven mass under the crown keeps the overhanging hair
        // together, with thin locks running diagonally across its surface.
        cast([[x,y+7,z+7,13,7],[x-.8,y+15,z+7.5,16.2,9],
          [x+1.2,y+21,z+6.5,15.7,8.7],[x+.4,y+26.1,z+5,12.6,6.5],
          [x-2,y+27.5,z+4,3,2]],{fixed:true,n:23,fold:.085,light:.745,photo:null})
      }
      // Long, fine ridges pick up the sky on the combed hair.
      for(let i=-3;i<=3;i++){
        const q=i/4,dx=q*r,tip=upside?1:-1
        if(upside){
          const taper=6*q*q
          cast([[x+dx-2,y+6.85,z+13.42-taper,.63],[x+dx+.8,y+13.1,z+16-taper,1.435],
            [x+dx+1.89,y+19.62+Math.cos(i*1.94)*2,z+15-taper,1.7],
            [x+dx*.787-1.17,y+26.55+Math.sin(i*1.6)*1.85,z+10.14-taper,.471]],
            {n:9,fold:.078,photo:null,light:.803})
          continue
        }
        cast([[x+dx*.42,y+tip*r*1.26,z-.36*r,.32],
          [x+dx*.848,y+tip*r*1.032,z+.444*r,.914],
          [x+dx,y+tip*r*(.689+.132*Math.cos(q*pi)),z+r*(.777-.226*q*q),.399]],
          {n:7,fold:.06,steps:3,light:.734,photo:null})
      }
    }
    // Fractured ridges in the cast trousers run almost the full length
    // of each leg, then break into short oblique folds at the knee.
    function crease(x,y,z,end,dx,r=1.07){
      cast([[x,y,z,.19],[x+dx*.44,y+(end-y)*.445,z+1.7,r],[x+dx,end,z,.27]],
        {n:7,fold:.05,light:1.07,photo:null})
    }
    return {cast,slab,head,cord,crease}
  }
  return {front:studio(front),back:studio(back)}
}

// The standard separates two standing men. A third has his back to
// them, visible from the bank. The trouser legs merge into the bronze
// drapery towards the middle, leaving an opening below the raised fist.
function crown({slab,cast,head,cord,crease}){
  // The inner bronze joins the opposing casts. Offset its lower sections
  // towards the square so the back figure's legs emerge above the bed.
  slab([[153,310,314,-8,3],[182,300,343,-1,10],[226,279,355,6,16],[272,269,357,9,17],
    [330,261,348,11,19],[414,242,371,11,32],[463,228,372,3,48]],{photo:null,fold:.124,light:.608})
  head(294,95,3,16.11,front,-.028)
  slab([[104,285,303,4,7],[121,284,305,4,11],[130,259,316,1,12],[142,255,316,2,16.63],
    [152,262,317,3,17.21],[166,267,314,2,15.68],[184,270,313,2,13.61],
    [196,268,312,3,14.21],[213,267,314,4,14.78],[223,268,313,3,13.08]])
  cast([[264,130,2,3],[260,140,2,7.3],[260,156,1,6.3],[258,170,4,5.9],
    [257,186,6,5.11],[254,203,7,3.63],[254,213,8,5.03],[256,219,8,2.2]])
  cast([[308,137,11,6],[310,161,16,7],[311,176,18,6.42],[307,188,19,5],
    [296,198,21,4.136],[288,204,20,5]])
  for(let j=0;j<4;j++)cord([289+j,201+j*1.66,22],[282+j,205+j*1.46,21],.94)
  for(let i=0;i<4;i++)crease(271+9*i,197,16,244,5-i*2,1.231)
  head(351,108,1,14.63)
  slab([[119,343,356,-2,6],[133,342,357,0,10],[140,329,365,1,13],[151,319,371,1,16],
    [166,320,371,2,17.789],[182,321,366,2,15.176],[202,325,362,2,15.05],
    [221,325,362,2,15.9],[232,327,359,1,13.2]])
  cast([[365,149,-3,3.28],[368,157,-5,5.21],[365,182,-8,5.68],[361,208,-11,4.46],[357,227,-11,4.07]])
  slab([[206,327,362,4,14],[226,323,361,2,13],[266,327,359,2,12],
    [291,332,355,1,11],[328,338,347,0,8]],{fold:.135})
  for(const [x,y,z,b]of [[266,138,17,8],[287,145,18,15],[333,156,16,11],[347,165,16,14]]){
    cast([[x,y,z,.3],[x+b*.4,y+2,z+1,1.03],[x+b,y-1.17,z-.57,.26]],{photo:null,light:.84,n:7})
  }
}

function rear({cast,slab,head,crease}){
  head(229,136,21,14.738,back,.024)
  slab([[147,219,236,21,8],[156,217,238,21,10],[162,195,254,20,15],[169,189,254,21,17],
    [180,193,251,22,18],[194,199,248,21,16],[205,198,248,21,17],[219,192,253,21,17],
    [227,192,255,21,14]])
  for(const s of [-1,1]){
    const x=224+s*31
    cast([[x,165,18,4],[x+4*s,177,18,8],[x+7*s,196,21,6.972],[x+10*s,210,22,6.42],
      [x+13*s,228,24,5.174],[x+16*s,240,24,4.21],[x+16*s,246,25,5.428],[x+15*s,250,25,2]])
    const q=223+s*14
    cast([[q,220,19,14],[q+s,235,19,14.67],[q+s*4,254,21,13.463],[q+6*s,276,21,10.623],
      [q+s*8,297,20,11.973],[q+s*8,308,20,9.53],[q+s*10,334,17,11.185],[q+12*s,366,15,9.482],
      [q+10*s,387,14,8.98]],{fold:.101,n:21})
    crease(q,227,32,289,s*6,1.52)
    for(let i=0;i<3;i++)crease(q-6+i*2,278+i*8,31,285+i*8,11-i,1.244)
    crease(q+s*6,307,29,365,s*8,1.046)
    cast([[q+s*10,379,14,9.37],[q+s*11,391,15,8.88],[q+s*12,397,22,9.53],
      [q+s*15,399,31,7.751],[q+s*19,402,36,3.625]],{light:.82})
    // The two outer backs and heels below the drapery on either side.
    const p=223+s*39
    cast([[p,197,-4,8],[p,223,-5,13],[p+s*1.4,264,-5,12],[p+s*2,301,-2,11],
      [p+3*s,341,-1,13],[p+3*s,382,-1,8],[p+6*s,395,2,7.53]],{fold:.084})
    cast([[p+s*3,384,2,9],[p+s*4,398,5,8],[p+s*5,410,11,3.207]])
  }
  slab([[207,199,249,21,16.81],[213,196,251,21,17.42],[217,195,251,21,17.03]],{light:.761})
}

// Lower figure clasping the pole, with the other hand over his chest.
function bearer({cast,slab,head,cord,crease}){
  head(278,248,44,16.14,staff,.029)
  slab([[259,273,291,41,8],[270,276,296,39,11],[279,268,320,38,15],
    [286,267,327,38,17.546],[296,270,329,39,18.321],[310,278,326,38,16.834],
    [326,285,325,39,15.9],[342,284,330,41,15.61],[353,282,336,39,14.2]])
  cast([[271,281,38,3.332],[267,289,41,6.231],[268,312,43,6.436],[267,330,49,5.26],
    [270,331,53,4.364],[276,318,56,6.09],[282,304,58,4.534],[286,298,58,5.12]])
  for(let i=0;i<4;i++)
    cast([[282+i*.703,298+i*1.67,60,1.22],[289,294+i*2.15,60.1,1.07],[294+i*.701,288+i*2.51,59,.517]],{photo:null,n:8})
  cord([281,299,58],[279,293,58],1.332)
  cast([[319,284,38,6.017],[328,298,37,7.311],[339,329,40,6.153],
    [343,337,42,5.163],[344,324,45,6.172],[342,303,49,4.372],[338,295,52,5.9]])
  for(let i=0;i<4;i++)
    cast([[343,297+i*2,51,1.326],[337,293+i*2,55,1.153],[331,295+i*2,54,.736]],{photo:null,n:8})
  slab([[333,285,327,40,16.154],[337,284,329,40,16.631],[343,284,331,40,15.9]],{light:.813})
  cast([[297,344,39,12.411],[297,360,40,13.34],[294,383,44,11.463],[291,402,43,10],
    [296,420,31,9.631],[303,451,22,7.944]],{fold:.121})
  cast([[318,344,38,12],[326,355,37,13.983],[340,383,40,13.163],[354,409,41,10.31],
    [358,431,37,10.688],[366,454,34,7.75]],{fold:.097})
  crease(301,353,51,399,-7,1.567)
  crease(322,352,50,403,30,2.08)
  crease(289,345,52,353,16,1.06)
  crease(314,344,52,350,11,1.06)
}

// The supporting hand lands on the front lip of the cap. The other
// mourner is seated on the far side, with a forearm across his brow.
function mourners(frontSide,backSide){
  const {cast,head,cord}=frontSide
  head(259,387,55,15.81,bent,.055)
  cast([[257,397,49,7],[237,402,41,13.132],[220,405,29,18.474],
    [209,420,16,18.181],[212,435,7,16.765]],{fold:.042})
  cast([[219,399,41,6.1],[208,404,47,7.791],[199,412,51,7.047],[194,427,55,6.04],
    [198,439,59,6.931],[202,453,66,4.424],[206,458,68,3.701]])
  for(let i=0;i<4;i++)cord([202+i*1.605,457,66],[201+i*2.407,462,76],1.077)
  cast([[234,394,27,8],[242,399,14,7.11],[248,405,-1,5.865],[251,414,-13,6.191],[252,421,-26,4.147]])
  cast([[206,435,7,12.44],[225,448,14,13.131],[248,452,11,10.071],[281,457,18,7.44]],{fold:.087})
  cast([[208,429,1,14.155],[222,439,-13,12],[237,449,-32,9.64],[255,451,-42,7.51]],{fold:.082})
  const b=backSide
  b.head(124,348,43,14.926,grief,.042)
  b.cast([[128,354,40,9],[147,367,40,19.36],[158,374,41,28.991],[168,396,39,23.327],
    [185,424,34,20.529],[191,439,34,17.977]],{fold:.047})
  b.cast([[141,366,44,8.515],[124,391,49,7.14],[107,395,49,6.258],[103,389,49,6.81],
    [105,376,51,7.1],[107,357,55,4.227],[109,345,54,6.72],[115,340,53,2.733]])
  for(let i=0;i<4;i++)b.cord([106+i*1.52,350,57],[110+i*2.06,338+i*.84,55],1.064)
  b.cast([[175,356,38,8.69],[184,363,44,9.292],[199,383,47,8.164],
    [220,405,50,6.029],[245,411,55,6.24],[271,421,58,4.229],[281,431,59,3.71]])
  b.cast([[175,437,37,14],[150,435,34,16.93],[120,444,33,13.631],[113,452,38,10.263],
    [125,470,34,8.612],[155,494,33,7.261]],{fold:.074})
  b.cast([[196,437,42,17],[185,460,43,16.13],[163,478,46,11.51],[125,486,40,10.169],
    [97,488,49,8.157],[75,498,55,6.639]],{fold:.076})
}

// Both the head and the elbow overhang the cap. His face looks up at
// the square, with hair hanging down against the front of the plinth.
function reclined({cast,head,cord,crease}){
  cast([[250,445,87,8.672],[259,440,82,11.616],[270,438,76,14.732],
    [284,439,73,20.526],[299,442,73,17.534],[311,445,71,14.635],
    [327,448,71,16.891],[345,452,69,13.443]],{fold:.047})
  head(242,464,105,17.113,fallen,0,true)
  cast([[248,448,91,8.08],[242,455,97,10.98],[240,461,101,11.32]])
  cast([[277,447,87,8.655],[294,460,97,7.31],[306,477,112,6.477],
    [313,482,116,6.131],[325,475,112,6.75],[338,469,92,4.411],[348,462,87,5.376]])
  for(let i=0;i<4;i++)cord([345,462+i*1.526,88],[356,458+i*2.03,84],.936)
  cast([[275,426,58,8.261],[289,417,49,6.105],[319,418,41,5.216],[345,419,40,4.731]])
  for(const off of [-1,1]){
    const z=67+off*10
    cast([[328,446,z,13.416],[351,451,z,13.198],[373,453,z,11.776],
      [394,445-off*2,z+4,10.87],[406,446-off*2,z+3,10.405],[421,457,z+1,8.116],[432,463,z,6.189]],{fold:.084})
    cast([[427,460,z,5.653],[440,465,z,4.97],[448,467,z+3,1.836]],{light:.71})
  }
  for(let j=0;j<4;j++)crease(316+j*7,432,85,455,9-j*2,1.432)
}

function standard({cast,cord}){
  // The lower end leans clear of the body and the bearer grips the
  // pole at (337,296). The cloth returns over it in overlapping folds.
  cord([305,28,11],[355,409,70],3.036,{n:15,light:1.127})
  for(let j=0;j<6;j++){
    const a=j/5
    cast([[305,31,11,1.646],[308+5*a,59,16+a*2,2.68],
      [315+12*a,91,21+a*4,3.621],[322+15*a,128,29+Math.sin(j*2)*4,5.342],
      [310+21*a,171,38+Math.sin(j*2)*5,5.831],[299+37*a,217-a*8,46-a*3,5.067],
      [297+43*a,242+25*a,35-a*5,4.625],[302+39*a,271+13*Math.cos(j*2),29,2.14]],
      {fold:.125,photo:null,light:.656+.144*(j%2),n:11})
  }
  cast([[304,41,11,3],[304,35,11,6.51],[301,29,11,4.28],[299,25,11,6.325],
    [299,20,11,4.243],[300,16,11,1.03]],{photo:null,light:1.327})
  for(const s of [-1,1]){
    cast([[299,23,11,3.07],[299+s*4.366,16,10,3.727],[299+s*6.48,7,6,.567]],
      {photo:null,light:1.368})
    for(let j=0;j<3;j++)cord([299,22+j,11],[299+s*(5+j),10+j*2,7],.854,{light:1.297})
  }
  cord([300,23,11],[312,26,13],1.63)
}

// A rough cast bed links the figures. Its irregular outcrops bear the
// hands and heels while preserving the hollows behind the bent knees.
function bed({cast,slab}){
  const rough={photo:null,light:.738,fold:.097}
  slab([[421,283,337,7,25],[434,243,385,6,54],[449,222,403,0,73],
    [462,206,434,0,86],[469,199,443,0,94],[473,194,448,0,96]],{...rough,n:35})
  for(const [d,x,y,r]of [[68,210,455,10],[69,259,447,16],[72,308,452,12],[68,365,457,9],
    [-63,211,449,16],[-50,263,451,14],[-47,346,446,18],[-48,393,453,13]]){
    cast([[x-r*1.07,469,d-5,1.5],[x,y+5,d,r],[x+r*1.464,468,d+2,5.821]],rough)
  }
  for(let i=0;i<9;i++){
    const theta=-.89+i*.237
    const dx=Math.sin(theta),dz=Math.cos(theta)
    cast([[314+dx*28,246,-dz*4,4],[306+dx*42,303,-dz*6,5],
      [312+dx*57,366,-dz*8,6.92],[315+dx*68,420,-dz*26,10]],{...rough,n:10})
  }
}

function group(w,y){
  const cast=sculpt(w,y)
  bed(cast.front)
  crown(cast.front)
  rear(cast.back)
  bearer(cast.front)
  mourners(cast.front,cast.back)
  reclined(cast.front)
  standard(cast.front)
}
const shade=0x393c36
export function memorial(w){
  const y=w.ground(X,Z)
  const slab=(height,width,h,depth,m)=>w.box(X,y+height,Z,width,h,depth,m,turn)
  slab(.076,4.88,.178,3.87,'light')
  slab(.24,4.189,.173,3.264,'light')
  slab(.837,2.683,1.061,2.108,'light')
  slab(1.444,2.451,.156,1.957,'light')
  slab(1.551,2.389,.057,1.831,shade)
  const panel={solid:(u,h,d,g,m)=>w.mesh(g,m,X-d,y+h,Z+u,turn)}
  surface(panel,['gm-memorial',1200,1600,[326,926,923,938,919,1165,312,1158]],
    0,.315,1.058,2.68,1.046)
  // The old photograph has strong tree shadows across the names. Compare
  // each letter with the stone just above and below it so that the grooves
  // show directly on the existing plinth under the light of the square.
  const names=new T.MeshStandardMaterial({map:w.mats['gj-reverse'].map,
    roughness:.95,transparent:true,depthWrite:false})
  names.name='Sette Giugno inscription'
  names.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      vec2 d=vec2(0.,.013);
      float ref=.5*(texture2D(map,vMapUv+d).g+texture2D(map,vMapUv-d).g);
      float relative=texture2D(map,vMapUv).g/max(.003,ref);
      diffuseColor=vec4(.048,.035,.023,1.-smoothstep(.24,.77,relative));
    `)
  }
  const reverse={solid:(u,h,d,g)=>w.mesh(g,names,X+d,y+h,Z-u,turn+pi)}
  surface(reverse,['gj-reverse',426.667,640,[85,583,316,581,316,592,85,594]],
    0,.775,1.056,1.975,.093)
  group(w,y+1.578)
  w.block(X,Z,4.88,3.87,turn)
}
