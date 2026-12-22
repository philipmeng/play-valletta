// The English Curtain separates the upper road from the shore. Both
// entrances to the inclined passage are open to the lower walking layer.
import * as T from 'three'
import city from './peninsula.json' with {type:'json'}
import {surface} from './storefront.js'
import {sallyStart as A,sallyEnd as B,sallyHalfWidth as R,sallyTop as H,sallyAt as at,sallyFloor as floor} from './bavariaGrade.js'

const ids=[298475561,298475562,298475563,298475564,298475565,298475567,540662216]
export const isBavariaShore=id=>ids.includes(id)
const old='dark',stone='stone',pale='light',blue=0x35577d,iron=0x434544
const sides=[-1,1],pi=Math.PI,vec=(x,y)=>new T.Vector2(x,y)
const curtain=q=>['bs-curtain',1280,621,q]
const topStone=curtain([309,393,626,449,810,580,466,554])
const cleanStone=curtain([1127,214,1244,217,1243,363,1120,349])
function block(w,a,b,d,t,upper=false){
  w.fence(...at(a,d),...at(b,d),t)
  if(upper&&w.colliders?.length)w.colliders.at(-1).sallyUpper=true
}
function fence(w,u,a,b,t,upper=false){
  w.fence(...at(u,a),...at(u,b),t)
  if(upper&&w.colliders?.length)w.colliders.at(-1).sallyUpper=true
}
function section(f,u,y,d,pts,t,m){
  const g=new T.ExtrudeGeometry(new T.Shape(pts.map(([a,b])=>vec(a,b))),{depth:t,bevelEnabled:false})
  f.solid(u,y,d,g,m)
}
function mass(w,ring,y,h,m){
  const [x,z]=ring[0],shape=new T.Shape(ring.map(([a,b])=>vec(a-x,z-b)))
  w.mesh(new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false}).rotateX(-pi/2),m,x,y,z)
}
function bank(f,a,b,r,t,y,z,m){
  f.box((a+b)*.5,(y+z)*.5,(r+t)*.5,b-a,z-y,t-r,m)
}
// Each band is a ruled surface in the tunnel frame. v is cross-road,
// u runs from the town mouth to the harbour. The barrel follows the fall.
function roofStrip(f,u,b,pts,m){
  const p=[],idx=[]
  for(let i=0;i<pts.length;i++){
    const [v,y]=pts[i]
    for(const x of [u,b])p.push(x,floor(x)+y,v)
    const j=i*2
    if(i)idx.push(j-2,j-1,j,j,j-1,j+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex(idx);g.computeVertexNormals()
  f.solid(0,0,0,g,m)
}
const spring=1.968
function curve(r=R){return Array.from({length:25},(_,i)=>[r*Math.cos(i*pi/24),spring+r*Math.sin(i*pi/24)])}
function opening(w,front,u,outer){
  // Positive face depth points into daylight.
  const s=outer?1:-1,f=front(at(u,s*3.42),at(u,-s*3.42)),x=f.L/2,y=floor(u)
  const profile=[[3.44,-.3],[R,-.3],...curve(),[-R,-.3],[-3.44,-.3],[-3.44,H-y-.18],[3.44,H-y-.18]]
  section(f,x,y,-.162,profile,.194,old)
  const n=21
  for(let j=0;j<n;j++){
    const key=j===(n-1)/2,a=(j+.016)*pi/n,b=(j+.984)*pi/n
    const radial=(t,r)=>[r*Math.cos(t),r*Math.sin(t)],d=R+(key?.573:.454)
    section(f,x,y+spring,.021,[radial(a,R-.024),radial(a,d),radial(b,d),radial(b,R-.024)],.166+(key?.076:0),key?pale:j%4?stone:old)
  }
  for(const d of sides){
    for(let j=0;j<6;j++)f.box(x+d*(R+.218),y+spring*(j+.5)/6,.089,.47,spring/6-.006,.195,j%4?stone:pale)
    f.box(x+d*(R+.223),y+spring,.144,.541,.117,.239,stone)
  }
  const crest=y+spring+R+.62
  f.box(x,crest+.14,.059,2.143,.317,.196,stone)
  f.box(x,crest+.349,.079,2.26,.098,.259,pale)
  f.box(x,crest+.501,.244,.092,.383,.435,iron)
  f.box(x,crest+.414,.498,.324,.154,.367,0x544d40)
  f.box(x,crest+.345,.52,.245,.061,.263,0xffefbd)
  f.box(x-.156,crest+1.095,.093,.028,1.614,.028,0x524e40)
}

// Frank Vincentz, 8 March 2013, CC BY-SA 3.0. One continuous field of
// dressed stone crosses the two short returns above the arched recess.
// Horizontal distances are measured from the arch, not from each plane.
function weathering(w,front){
  const mat=w.mats?.['bs-port'],wall=w.mats?.dark
  if(mat?.map&&wall?.map){
    mat.normalMap=wall.normalMap
    mat.normalScale.copy(wall.normalScale)
    mat.customProgramCacheKey=()=>'english-curtain-weathering'
    mat.onBeforeCompile=shader=>{
      shader.uniforms.curtainLimestone={value:wall.map}
      shader.uniforms.curtainTint={value:wall.color}
      shader.vertexShader='varying vec2 curtainStoneUV;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
        #include <uv_vertex>
        // Identical world coordinates and relief to the continuous wall
        // behind this finish, including the setback at the portal.
        curtainStoneUV=position.zy/5.2;
        #ifdef USE_NORMALMAP
          vNormalMapUv=curtainStoneUV;
        #endif
      `)
      shader.fragmentShader='varying vec2 curtainStoneUV; uniform sampler2D curtainLimestone; uniform vec3 curtainTint;\n'+shader.fragmentShader
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
        {
          vec2 px=vec2(vMapUv.x,1.-vMapUv.y)*vec2(1280.,853.);
          // The real lamp, wiring and raised arch are separate meshes.
          // Avoid projecting a second lamp from the original photograph.
          float wire=(1.-smoothstep(5.,17.,abs(px.x-628.)))*smoothstep(276.,297.,px.y);
          vec3 shot=texture2D(map,vMapUv).rgb;
          shot=mix(shot,texture2D(map,vMapUv+vec2(.022,.0007)).rgb,wire);
          vec3 block=texture2D(curtainLimestone,curtainStoneUV).rgb*curtainTint;
          float height=curtainStoneUV.y*5.2;
          float reach=abs(px.x-630.);
          float fade=smoothstep(0.,1.,(height+39.44)/1.83)*
                     smoothstep(0.,1.,(-31.29-height)/1.98)*
                     (1.-smoothstep(366.,538.,reach));
          float arch=length((px-vec2(632.,543.))*vec2(1.,.98));
          fade*=smoothstep(153.,182.,arch);
          fade*=max(smoothstep(123.,197.,reach),smoothstep(-37.04,-36.02,height));
          // Keep some of the existing block course and its bump relief
          // under the patina. Break up the edge with the actual stains.
          float age=clamp(.43-dot(shot,vec3(.27,.62,.11)),0.,.41);
          fade=clamp(fade*(1.+age*.84),0.,1.);
          diffuseColor.rgb*=mix(block,shot*vec3(1.085,1.045,.984),.84*fade);
        }
      `)
    }
  }
  // The lower corners keep clear of the crane, cars and street furniture.
  // The upper courses narrow in the photograph and rise to the right.
  for(const [a,b,d,low] of [[-17.45,-3.42,29.637,-39.44],[-3.42,3.42,B+.048,-37.04],[3.42,17.45,29.637,-39.44]]){
    const f=front(at(d,-a),at(d,-b)),h=-31.29-low
    const g=new T.PlaneGeometry(b-a,h,24,14),{position:p,uv}=g.attributes
    for(let j=0;j<p.count;j++){
      const k=(p.getX(j)+(a+b)/2)/17.45,r=(p.getY(j)+h/2+low+39.44)/8.15
      const x=630+k*(593-47*r)+4*k*k,y=479-253*r-k*(12-3*r)
      uv.setXY(j,x/1280,1-y/853)
    }
    f.solid(f.L/2,low+h/2,0,g,'bs-port')
  }
}
function vault(w,front,f){
  bank(f,A,B,-3.42,3.42,H-.322,H,'paving')
  // A shell above the barrel closes all sightlines through the deck.
  for(const d of sides){
    bank(f,A,B,Math.min(d*R,d*3.419),Math.max(d*R,d*3.419),-43.075,H-.182,old)
    roofStrip(f,A,B,[[R*d,.006],[R*d,spring]],old)
    roofStrip(f,A,B,[[d*(R-.08),.059],[d*(R-.08),.157],[d*R,.157]],stone)
  }
  roofStrip(f,A,B,curve(),old)
  roofStrip(f,A-.67,B,[[R,.011],[-R,.011]],'paving')
  roofStrip(f,B,38.58,[[1.55,.013],[-1.55,.013]],'paving')
  for(const u of [A+.6,8.64,13.11,17.59,22.08,26.54,B-.65]){
    roofStrip(f,u-.123,u+.123,curve(R-.084),stone)
    for(const d of sides)f.box(u,floor(u)+1.039,d*(R-.041),.246,2.21,.11,stone)
    if(u>A+1.2&&u<B-1){
      f.box(u,floor(u)+4.169,0,.682,.137,.314,iron)
      f.box(u,floor(u)+4.096,0,.561,.051,.206,0xfff1bc)
    }
  }
  for(const u of [A,B]){
    const town=u===A
    opening(w,front,u,!town)
    fence(w,u+(town?.161:-.406),-3.42,3.42,town?.475:1.298,true)
    if(town){
      f.box(u+.16,H+.324,0,.437,.891,6.87,stone)
      f.box(u+.16,H+.828,0,.53,.132,6.93,pale)
      for(const j of [-1,1]){
        block(w,A-.957,A+.21,j*(R+.472),1.147)
        bank(f,A-.94,A+.02,j*2.84-.544,j*2.84+.544,-34.68,H+.152,old)
        f.box(A-.482,H+.196,j*2.84,1.021,.132,1.184,stone)
      }
      // Close the small wedge between the wing and the battered base of
      // the auberge. The ground falls a full storey on the Fountain side.
      const joint=front(at(3.831,-3.38),at(3.831,-4.84))
      joint.box(joint.L/2,H-4.217,0,joint.L,9.981,.942,old)
      joint.box(joint.L/2,H+.829,0,joint.L+.017,.154,1.017,pale)
      fence(w,3.831,-4.84,-3.42,1.11)
    }else{
      bank(f,28.32,29.361,-3.42,3.42,H-.244,H+.762,old)
      f.box(28.822,H+.843,0,1.243,.198,6.871,stone)
    }
  }
}
function curtainWall(w,front,f){
  for(const [a,b] of [[-68.07,-3.42],[3.42,84.88]]){
    const length=b-a,count=Math.ceil(length/6.75),unit=length/count
    // The lip and the lower face are in one collision strip. The ends
    // stop at the returns of the vault so the arch is open end to end.
    fence(w,28.953,a,b,1.933)
    bank(f,28.256,29.621,a,b,-46.982,H+.767,old)
    bank(f,28.134,29.636,a,b,H+.756,H+.956,stone)
    bank(f,29.56,29.747,a,b,H-.516,H-.266,pale)
    bank(f,29.56,29.723,a,b,-38.929,-38.713,stone)
    for(let j=0;j<count;j++){
      const v=a+unit*(j+.5),q=front(at(29.624,v+unit/2),at(29.624,v-unit/2))
      // A few surviving drain holes high in the weathered seaward face.
      q.box(q.L*.53,H-1.456,.064,.174,.201,.143,0x4e4536)
      q.box(q.L*.53,H-1.628,.116,.392,.109,.342,stone)
      if(j%3===2)for(let k=0;k<6;k++)f.ball(29.742,-28.327+Math.sin(1.3*k)*.39,v+.26*k,.213,.257+(k%2)*.14,.337,k%2?0x5a6437:0x414b2d,5)
      const cap=front(at(28.139,v-unit/2),at(28.139,v+unit/2))
      if(j%3===0)surface(cap,topStone,unit/2,H+.023,.002,unit-.028,.703)
      f.box(28.829,H+.957,v,1.519,.037,unit-.021,j%4?stone:pale)
    }
  }
}
function stairs(w,front,f){
  const lo=38.58,hi=41.88,n=12,s=(hi-lo)/n
  for(let i=0;i<n;i++){
    const u=lo+s*(i+.5),y=floor(u)
    f.box(u,y-.195+.023,0,s+.009,.39,2.936,'paving')
    f.box(u+s*.45,y-.029,0,.046,.095,2.938,stone)
  }
  for(const d of sides){
    const v=d*1.58
    f.box(40.23,-43.165,v,3.434,2.862,.263,old)
    f.box(40.23,-41.695,v,3.517,.166,.317,pale)
    block(w,lo-.102,hi+.115,v,.326)
    const rail=front(at(38.96,v),at(38.96,v+d*12.261))
    for(const h of [.525,.986])rail.box(rail.L/2,-42.108+h,0,rail.L,.046,.046,blue)
    for(let k=0;k<=8;k++)rail.column(rail.L*k/8,-41.797,0,.031,.032,1.394,blue)
    rail.box(rail.L/2,-43.095,0,rail.L,1.98,.471,old)
    rail.box(rail.L/2,-42.208,0,rail.L,.277,.532,stone)
    w.fence(...rail.at(0),...rail.at(rail.L),.54)
    // The blue guards finish at the landing. Stone cheeks alone flank
    // the flight, consistent with the mapped absence of a handrail.
    rail.column(.042,-41.589,0,.046,.046,1.013,blue)
  }
}

export function bavariaShore(w,front){
  const f=front(at(0),at(55))
  vault(w,front,f)
  curtainWall(w,front,f)
  weathering(w,front)
  stairs(w,front,f)
  lookout(w,front)
  quayEdge(w,front)
  shoreBuildings(w,front)
}
function shoreBuildings(w,front){
  for(const [id,,,ring] of city.lots){
    if(!isBavariaShore(id))continue
    const frame=i=>front(ring[i],ring[(i+1)%ring.length])
    const g=ring.reduce((a,v)=>a+w.ground(...v),0)/ring.length
    if(id===298475562){mural(w,front,ring,g);continue}
    if(id===298475567){
      // In 2018 this plot is a low empty apron, not a house.
      for(const i of [0,1,2,3]){
        const f=frame(i)
        for(let j=0;j<4;j++){
          const a=f.L*j/4,b=f.L*(j+1)/4,y=f.grade(a),h=f.grade(b),t=Math.atan2(h-y,b-a)
          f.box((a+b)/2,(y+h)/2+.132,0,Math.hypot(b-a,h-y)+.051,.588,.249,old,t)
          f.box((a+b)/2,(y+h)/2+.468,0,Math.hypot(b-a,h-y)+.029,.112,.317,pale,t)
        }
      }
      continue
    }
    const main=id===540662216,low=id===298475564
    const roof=g+(main?3.775:low?2.823:id===298475563?3.753:3.168)
    const m=main?stone:id===298475565?0x446f83:low?0x788888:id===298475561?0xcdb892:0xc6b590
    mass(w,ring,-47.882,roof+47.882,m)
    for(let i=0;i<ring.length;i++){
      const f=frame(i)
      f.box(f.L/2,roof+.048,-.053,f.L+.029,.141,.304,main?pale:0x897e70)
      f.box(f.L*.5,g+.146,.028,f.L,.336,.116,old)
    }
    if(main){
      const f=frame(1),a=frame(5)
      for(const u of [2.633,6.098,9.882]){
        shutter(f,u,g+.015,2.541,2.527,u<3?0x375347:0x47655f)
        f.box(u,g+1.135,.234,.664,.057,.066,iron)
        f.box(u,roof-.427,.023,.66,.214,.115,0x43402d)
      }
      shutter(frame(2),2.443,g+1.45,1.27,1.33,0x263e36,true)
      shutter(frame(0),2.424,g+.07,2.227,2.691,0x374c42)
      shutter(a,2.46,g+1.473,1.171,.954,0x565f50,true)
      shutter(a,7.029,g+.312,1.873,2.274,0x67685d)
      f.box(5.612,roof+.237,-2.302,9.96,.101,3.741,0xc0bda8)
      for(let j=0;j<34;j++)f.box(.811+j*.288,roof+.313,-2.321,.079,.063,3.717,0x968e82)
      f.column(1.099,roof+.612,-5.019,.417,.419,1.243,0x52635d,12)
      f.column(1.099,roof+1.234,-5.019,.444,.449,.066,iron,12)
    }else{
      const f=frame(low?3:0),a=frame(low?1:2)
      const col=id===298475565?0x3e7777:low?0x94b9ba:id===298475561?0x637765:0x41544b
      const n=f.L>5?2:1
      for(let j=0;j<n;j++){
        const x=f.L*(j+.5)/n
        shutter(f,x,g+.071,f.L/n-.645,2.36,col)
        f.box(x,g+1.191,.188,.566,.033,.088,iron)
        f.box(x,g+1.096,.201,.057,.222,.082,iron)
      }
      shutter(a,a.L*.53,g+1.072,1.181,1.035,col,true)
      if(id===298475565||id===298475563){
        a.box(a.L/2,roof-.272,.637,a.L-.08,.068,1.4,0x9eaa9e,0,.132)
        for(let k=0;k<22;k++)a.box((k+.5)*a.L/22,roof-.224,.645,.039,.05,1.37,0xc7c4ab,0,.132)
      }
    }
  }
}

// The flanking French Curtain turns inland exactly at the little round
// sentry box. Its long return stops before the Il-Fossa basin.
function lookout(w,front){
  const a=[810.02,-97.25],b=[872.97,-98.86],f=front(a,b)
  w.fence(...a,...b,1.972)
  f.box(f.L/2,-35.505,-.045,f.L+.115,20.623,1.361,old)
  f.box(f.L/2,H+.396,-.038,f.L+.199,.936,1.485,stone)
  for(let i=0;i<33;i++){
    const u=(i+.5)*f.L/33
    f.box(u,H+.895,-.019,f.L/33-.012,.202,1.552,i%4?stone:pale)
    if(i%3===0){
      f.box(u,H-1.514,-.734,.28,.217,.115,0x584638)
      f.box(u,H-1.735,-.731,.412,.145,.407,stone)
    }
  }
  f.box(f.L/2,H-.677,-.683,f.L,.267,.253,pale)
  f.box(f.L/2,H-12.675,-.723,f.L,.191,.224,stone)
  const [x,z]=a
  w.block(x,z,3.55,3.55)
  for(const [y,rt,rb,h,c] of [[-3.4,1.44,.388,2.41,old],[-2.098,1.579,1.31,.252,pale],
    [-.132,1.481,1.474,3.816,stone],[1.841,1.514,1.521,.217,pale],[1.993,1.59,1.563,.104,stone],
    [3.186,1.484,1.45,.88,stone],[3.702,1.576,1.507,.211,pale],[3.825,1.662,1.575,.123,stone],
    [3.995,1.441,1.587,.221,old]]){
    w.cyl(x,H+y,z,rt,rb,h,c,24)
  }
  // Leave the three slit openings clear through the circular drum.
  for(let i=0;i<36;i++){
    const a0=i*pi/18
    if(i===0||i===31||i===25)continue
    const r=1.279
    w.box(x+r*Math.cos(a0),H+2.404,z+r*Math.sin(a0),.265,.816,.435,stone,-a0-pi/2)
  }
  w.ball(x,H+4.048,z,1.494,1.113,1.494,stone,16)
  w.cyl(x,H+5.183,z,.139,.289,.201,old,12)
  const face=front([x-1.506,z-.537],[x-1.506,z+.537])
  face.box(.537,H+1.111,0,.956,2.291,.095,0x403c31)
  for(let i=0;i<7;i++)face.box(.119+i*.139,H+1.107,.059,.13,2.227,.059,0x57675f)
  for(const s of sides)face.box(.537+s*.503,H+1.098,.03,.105,2.372,.191,pale)
  face.box(.537,H+2.324,.059,1.197,.184,.21,stone)
  // An angled cut of limestone below the lookout.
  const g=front([x-.874,z-1.206],[x-1.382,z-.27])
  surface(g,cleanStone,g.L/2,H-1.244,.116,.966,1.914)
}
function quayEdge(w,front){
  // The lip of the road is inside the actual coastline. Leave the strip
  // of waterfront rock below it and the approach from the car park free.
  const points=[[797.13,-223.95],[811.78,-186.43],[827.15,-156.12],[831.95,-147.57],
    [839.43,-138.92],[847.06,-132.95],[863.51,-126.84],[887.78,-123.37]]
  for(let j=1;j<points.length;j++){
    const f=front(points[j-1],points[j]),n=Math.ceil(f.L/2.372)
    for(let i=0;i<n;i++){
      const a=f.L*i/n,b=f.L*(i+1)/n,y=f.grade(a),h=f.grade(b)
      const ang=Math.atan2(h-y,b-a),length=Math.hypot(b-a,h-y)
      f.box((a+b)/2,(y+h)/2-.703,0,length+.037,2.58,.461,old,ang)
      f.box((a+b)/2,(y+h)/2+.648,0,length-.008,.169,.547,pale,ang)
      if(i%4===2){
        f.box((a+b)/2,(y+h)/2+.329,-.239,.182,.157,.06,0x40392e)
        f.box((a+b)/2,(y+h)/2+.252,-.278,.295,.067,.198,stone)
      }
    }
    w.fence(...points[j-1],...points[j],.58)
  }
  // The last return terminates at the rough limestone shelf.
  const f=front(at(0),at(55))
  for(const [v,u] of [[-23,42.285],[10.72,41.625],[33.62,52.066]]){
    const [x,z]=at(u,v),b=w.ground(x,z)
    f.column(u,b+2.934,v,.051,.084,6.299,0x5b6263)
    f.column(u,b+.424,v,.114,.153,.982,iron)
    f.box(u+.314,b+6.017,v,.738,.085,.085,0x52595a)
    f.box(u+.804,b+5.974,v,.522,.163,.221,0x6a7378)
    f.box(u+.808,b+5.879,v,.426,.053,.164,0xf7e1b1)
    w.block(x,z,.313,.313)
  }
}
function shutter(f,x,y,b,h,m,slats){
  f.box(x,y+h*.5,.026,b+.17,h+.18,.082,pale)
  f.box(x,y+h*.5,.086,b+.046,h+.048,.049,0x454343)
  for(const s of sides){
    f.box(x+s*(b/2+.016),y+h*.5,.13,.079,h+.116,.15,stone)
    f.box(x+s*b*.25,y+h*.5,.111,b*.5-.047,h-.04,.086,m)
  }
  if(slats){
    for(let i=0;i<Math.floor(h/.151);i++)f.box(x,y+(i+.5)*.15,.158,b-.124,.119,.053,m,0,.287)
  }else for(let i=1;i<Math.floor(b/.196);i++)f.box(x+(i/Math.floor(b/.196)-.5)*b,y+h*.5,.166,.018,h-.027,.02,0x48483e)
  f.box(x,y+h*.5,.167,.056,h,.057,m)
  f.box(x,y+h+.072,.102,b+.332,.125,.238,pale)
  f.box(x,y-.053,.094,b+.296,.115,.246,stone)
}
function mural(w,front,r,g){
  // The bar's wall has changed several times. Low return and tall head
  // sit on two different parapets. Both the door and windows are modelled.
  const f=front(r[0],r[1]),L=f.L,b=g+.087,cream=0xe8e4d7,ink=0x26292b,grey=0xc4c4c1
  const centre=2.777,step=4.598
  // The stepped backing and the separate utility room at the higher level.
  mass(w,r,-46.99,b+4.043+46.99,0xb78048)
  bank(f,.016,step,-7.46,.004,b+3.98,b+5.657,0xb78c55)
  f.box(L/2,b+.103,.054,L-.012,.208,.114,ink)
  f.box(L/2,b+1.684,.053,L-.013,3.034,.108,cream)
  f.box(L*.5,b+3.176,.071,L-.018,.064,.132,ink)
  f.box(centre,b+4.121,.077,3.174,1.984,.144,cream)
  for(const d of sides){
    // Whitewash, triangular ear, black outline and round painted eyes.
    const x=centre+1.586*d
    f.box(x,b+4.092,.156,.056,1.966,.036,ink)
    section(f,x,b+5.076,.134,[[0,0],[-.08*d,.571],[-.599*d,0]],.041,ink)
    section(f,x,b+5.068,.168,[[-.06*d,0],[-.116*d,.434],[-.514*d,0]],.031,cream)
    const pupil=centre+d*.735
    for(const [r,z,m] of [[.377,.173,ink],[.314,.185,cream],[.218,.2,ink]])f.ball(pupil,b+4.584,z,r,r,.016,m,16)
    for(let i=0;i<3;i++)f.box(centre+d*.984,b+3.683+.154*i,.17,1.081,.042,.038,ink,d*(-.238+.091*i))
    f.box(centre+d*.152,b+3.656,.178,.321,.045,.026,ink,d*.136)
  }
  f.box(centre,b+5.119,.155,2.272,.055,.039,ink)
  f.box(centre,b+4.092,.168,.478,.386,.063,ink)
  f.box(centre,b+3.841,.17,.055,.31,.035,ink)
  f.box(step*.5,b+5.684,.008,step+.15,.11,.323,stone)
  f.box((L+step)*.5,b+4.063,.04,L-step+.108,.128,.281,pale)
  f.box(8.53,b+3.562,.093,4.409,.29,.086,ink,-.067)
  f.box(8.55,b+3.566,.144,4.287,.193,.051,cream,-.067)
  for(const [x,h] of [[3.747,1.475],[8.796,1.402]]){
    shutter(f,x,b+1.133,1.286,h,cream,true)
    f.box(x,b+1.051,.157,1.593,.142,.297,grey)
  }
  const x=6.332
  f.box(x,b+1.451,.112,1.645,2.877,.041,grey)
  f.box(x,b+1.339,.159,1.308,2.534,.064,0x232826)
  for(const d of sides){
    f.box(x+.787*d,b+1.48,.168,.116,2.908,.191,cream)
    f.box(x+.518*d,b+1.178,.223,.363,2.327,.114,cream)
    for(let k=0;k<3;k++)f.box(x+d*.518,b+.419+k*.726,.286,.291,.631,.042,grey)
  }
  f.box(x,b+2.561,.196,1.295,.364,.075,0x554032)
  for(let j=-6;j<=6;j++)f.box(x+j*.094,b+2.561,.25,.013,.366,.016,0x927865)
  for(let j=0;j<51;j++){
    const u=.182+((j*1.86)%(L-.362)),t=.38+(j*.676)%2.656
    if(Math.abs(u-x)<1.02||t>1&&[3.747,8.796].some(v=>Math.abs(u-v)<.956))continue
    f.box(u,b+t,.121,.173,.035,.028,ink,.582*Math.sin(j*6.925))
  }
  const back=front(r[2],r[3]),left=front(r[3],r[0]),right=front(r[1],r[2])
  for(const h of [back,left,right]){
    h.box(h.L/2,b+4.054,0,h.L+.035,.114,.272,stone)
    h.box(h.L/2,b+.14,.054,h.L,.283,.139,0x756853)
  }
  // In the 2015 view from the quay the high part is on the right,
  // opposite the cat on the road side. The round lookout and Fountain
  // Street flats place this shot here despite its misleading GPS tag.
  const inked=q=>['cp-blue',960,720,q],k=back.L-step
  surface(back,inked([687,315,782,303,782,392,687,388]),k/2,b+.072,.108,k,3.956)
  surface(back,inked([784,263,871,248,872,392,784,392]),k+step/2,b+.072,.108,step,5.564)
  back.box(k+step/2,b+5.682,0,step+.127,.117,.341,stone)
  const door=k*.432
  back.box(door,b+1.226,.139,1.292,2.437,.078,0x181b20)
  for(let j=-3;j<=3;j++)back.box(door+j*.161,b+1.221,.192,.027,2.421,.034,0x566471)
  for(const d of sides)back.box(door+d*.698,b+1.278,.161,.109,2.546,.193,cream)
  back.box(door,b+2.491,.162,1.51,.129,.178,cream)
  const hatch=k-.303
  back.box(hatch,b+1.122,.147,1.569,.814,.086,0x252327)
  back.box(hatch,b+.718,.19,1.817,.105,.265,cream)
  for(const d of sides)back.box(hatch+d*.838,b+1.119,.146,.111,.844,.162,cream)
  for(const u of [1.54,4.922])shutter(left,u,b+.915,1.237,1.616,0xb4c8b8,true)
  shutter(right,3.567,b+.143,1.761,2.351,0x477b80)
  for(const u of [2.08,7.45]){
    const y=g+.762
    back.column(u,y+.021,.931,.466,.461,.059,0xa99376,12)
    back.column(u,y-.376,.931,.047,.067,.743,iron)
    back.column(u,y-.698,.931,.239,.269,.056,iron)
    for(const d of sides){
      back.box(u+d*.691,g+.438,.92,.418,.089,.399,0x846e50)
      for(const k of sides)back.box(u+d*.691,g+.177,.92+k*.137,.058,.485,.059,iron)
      back.box(u+d*.859,g+.694,.92,.061,.445,.365,0x90785a)
    }
    w.block(...back.at(u,.934),1.937,1.135,back.yaw)
  }
  for(const u of [.318,4.831,10.438])back.column(u,b+1.656,1.974,.039,.054,3.785,0x62645a)
  back.box(back.L/2,b+3.321,1.044,back.L-.237,.066,2.22,0x6a7a75,0,.106)
  for(const u of [.318,4.831,10.438])w.block(...back.at(u,1.974),.145,.145)
}
