import * as T from 'three'

// Local x,z metres. Shared holes in the triangulated streets and the
// pedestrian mask. © OpenStreetMap contributors, ODbL 1.0.
// Way 1120043113 and relation 6061503. See planning/basins.md.
const ditch=[[-34.75,-307.89],[-34.05,-303.77],[-12.44,-303.97],[-15.97,-314.18]]
const marina=[[872.34,-117.22],[872.28,-107.99],[872.51,-103.18],[873.25,-103.1],
  [962.91,-108.16],[970.62,-114.19],[971.37,-119.01],[970.29,-121.33],
  [955.62,-116.4],[949.46,-116.11],[896.08,-114.62]]
export const basinCuts=[ditch,marina]
export function buildBasins(w){
  for(const ring of basinCuts){
    for(let i=0;i<ring.length;i++)w.fence(...ring[i],...ring[(i+1)%ring.length],.33)
  }
  ditchPool(w)
  water(w,marina,sea,true)
  masonry(w,marina,sea)
  sheds(w)
  tender(w,891.04,-112.03,1.491,3.04,1.226,0x174c69)
  tender(w,900.86,-111.9,1.638,3.962,1.571,0x447978)
}

const sea=-47.957,pool=-18.91
const dark='dark',stone='stone',lime='light',iron='iron',wood='wood'
const colour=[0x9caa9e,0xe1d8bf,0x558489,0x46718b,0x455b52,0x9d6e4e]
const sides=[-1,1],PI=Math.PI
// The model uses the open water level at Il-Fossa, but a separate, high
// inland water plane in the land-front ditch. Their ripples differ too.
function water(w,ring,y,salt){
  const [x,z]=ring[0]
  const shape=new T.Shape(ring.map(([a,b])=>new T.Vector2(a-x,z-b)))
  const geo=new T.ShapeGeometry(shape).rotateX(-PI/2)
  const material=new T.ShaderMaterial({
    name:salt?'IlFossaWater':'DitchPool',
    uniforms:{time:{value:0},salt:{value:salt?1:0}},
    side:T.DoubleSide,
    vertexShader:`
      varying vec3 p;
      void main(){
        p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      varying vec3 p;
      uniform float salt;
      uniform float time;
      void main(){
        vec2 q=p.xz;
        vec3 v=normalize(cameraPosition-p);
        float t=time*(.63+salt*.45);
        float a=sin(q.x*4.1+q.y*9.53+t*1.32+.61*sin(4.31*q.y-t));
        float b=sin(q.x*3.23-q.y*7.23+t*1.49+1.44*sin(q.x*2.24+t*.78));
        float c=sin(q.y*21.9+q.x*7.21-t*2.016+.93*a+.45*b);
        float wave=(a+b*.61+c*.55)*.42;
        vec3 n=normalize(vec3(a-c*.75,14.-salt*5.,b+c*.54));
        vec3 r=reflect(-v,n);
        float fresnel=pow(1.-clamp(dot(v,n),0.,1.),3.);
        float bank=salt>.5 ? q.y+103.1+(q.x-873.25)*.05643 : q.y+303.86;
        float shade=smoothstep(.05,2.6,abs(bank)+wave*.12);
        vec3 base=mix(vec3(.073,.333,.307),vec3(.011,.14,.116),salt);
        vec3 col=base*(.51+.49*shade+wave*.14);
        col=mix(col,vec3(.38,.561,.72),.09+fresnel*.56+wave*.058);
        float reflection=smoothstep(.0,.16,r.z)*smoothstep(.03,.95,.68+r.z+bank*.18+wave*.21);
        float doors=step(.44,fract((q.x+r.x*3.+wave*.71)*.265));
        col=mix(col,mix(vec3(.29,.201,.134),vec3(.042,.081,.075),doors),salt*reflection*.43);
        float glint=pow(max(0.,dot(r,normalize(vec3(-.51,.73,.42)))),85.);
        col+=vec3(1.,.904,.72)*(glint*.726+.047*max(0.,c+b-1.31));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  w.mesh(geo,material,x,y,z)
  w.tick(t=>{material.uniforms.time.value=t})
}
// The closed rings run clockwise in x,z. Positive offset goes into the basin.
function edge(w,a,b){
  const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),tx=dx/l,tz=dz/l,yaw=-Math.atan2(tz,tx)
  const at=(u,d=0)=>[a[0]+tx*u+tz*d,a[1]+tz*u-tx*d]
  const box=(u,y,d,width,h,depth,col,angle=0,pitch=0)=>{
    const [x,z]=at(u,d)
    w.box(x,y,z,width,h,depth,col,yaw,angle,pitch)
  }
  const block=(u,d,width,depth)=>w.block(...at(u,d),width,depth,yaw)
  return {at,l,box,block,yaw}
}
function masonry(w,ring,y){
  const salt=ring===marina
  for(let j=0;j<ring.length;j++){
    const f=edge(w,ring[j],ring[(j+1)%ring.length])
    const n=Math.ceil(f.l/(salt?1.73:1.37)),du=f.l/n
    for(let i=0;i<n;i++){
      const u=(i+.5)*du
      const top=Math.max(y+.296,w.ground(...f.at(u))+(salt?.108:.152))
      // The outer wall of the ditch holds back a drop of several metres.
      const bottom=Math.min(y-.65,w.ground(...f.at(u,-.29))-1.035)
      f.box(u,(top+bottom)/2,.037,du+.012,top-bottom,.284,salt?dark:stone)
      f.box(u,top+.036,.041,du-.014,.122,.416,salt?'rough':lime)
      f.box(u,y+.036,.171,du+.007,.148,.046,salt?0x375945:0x648677)
      if(!salt||j<7||i%4!==2)continue
      const [x,z]=f.at(u,.075)
      w.cyl(x,top+.179,z,.066,.077,.19,iron,8)
      w.cyl(x,top+.291,z,.118,.117,.058,iron,9)
      if((i+j)%3){
        const tire=new T.TorusGeometry(.244,.063,6,14)
        const [a,b]=f.at(u,.249)
        w.mesh(tire,0x232527,a,y+.691,b,f.yaw)
        f.box(u,y+.892+(top-y-.892)/2,.263,.023,top-y-.892,.027,0xaf9268)
      }
    }
  }
}
function ditchPool(w){
  water(w,ditch,pool,false)
  masonry(w,ditch,pool)
  const walk=edge(w,ditch[1],ditch[2])
  // The pale stripes along the car-park side descend into the narrow pool.
  // Shorten each successive step where it meets the slanted end wall.
  for(let i=0;i<6;i++){
    const d=.241+i*.326,y=pool+.89-i*.161
    const left=.29-d*.101,right=walk.l-.209-d*.342
    walk.box((left+right)*.5,y-.157,d,right-left,.306,.359,i%2?lime:'paving')
    walk.box((left+right)*.5,y-.058,d+.18,right-left,.097,.041,0xbaa982)
  }
  const rear=edge(w,ditch[3],ditch[0])
  const h=pool+.719
  for(const d of [-.184,.113]){
    rear.box(rear.l/2,h,d,rear.l+.274,.166,.343,lime)
    rear.box(rear.l/2,h-.412,d,rear.l+.247,.664,.293,stone)
  }
  for(let j=0;j<=8;j++){
    const u=rear.l*j/8,[x,z]=rear.at(u,-.086)
    w.cyl(x,h+.513,z,.029,.036,.853,iron,7)
  }
  for(const v of [.486,.92])rear.box(rear.l/2,h+v,-.086,rear.l,.046,.049,iron)
}

function sheds(w){
  // The shallow sheds sit against the steep bank. Keep their small landings
  // on the inside of the collision ring, opposite the through road.
  const f=edge(w,marina[3],marina[4])
  const marks=[.47,4.12,7.56,11.91,15.22,18.7,22.6,27.11,31.32,36.37,41.58,44.73,49.84,53.41,56.67,61.46,65.86,69.21,74.08,77.73,82.12,86.15,89.48]
  for(let i=1;i<marks.length;i++){
    if(i===7||i===15)continue
    const a=marks[i-1],b=marks[i],span=b-a-.099,u=(a+b)*.5
    const base=sea+1.037+.087*(i%3),high=Math.max(base+2.315+.214*(i%4),w.ground(...f.at(u,-.69))+.176)
    const door=(i%3===0?.695:.485)*span,paint=colour[(i*7+(i%3))%colour.length]
    const at=f.box
    at(u,(high+base)/2,-.382,span,high-base,2.592,i%3===1?'light':'stone')
    at(u,base-.551,.163,span+.066,1.364,2.96,dark)
    at(u,base+.139,.974,span+.108,.132,1.54,'rough')
    at(u,high+.068,-.31,span+.189,.144,2.991,i%7===3?0x617e76:0x989481)
    at(u,high+.155,1.181,span+.185,.109,.146,i%5===2?0x326c6e:lime)
    at(u,base+1.264,.948,door+.092,2.119,.112,0x24241f)
    at(u,base+1.248,1.011,door,2.026,.091,paint)
    for(let j=0;j<7;j++)at(u,base+.413+j*.263,1.067,door-.032,.019,.027,0x4b504a)
    at(u,base+2.381,1.066,door+.32,.209,.271,i%3===0?0x465557:lime)
    for(const s of sides)at(u+s*(door/2+.08),base+1.244,1.017,.112,2.121,.173,lime)
    if(i%2&&i%3!==0){
      const x=u+span*.387
      at(x,base+1.653,.978,.437,.486,.186,0x324853)
      for(const d of [-.14,0,.14])at(x+d,base+1.649,1.094,.018,.516,.023,iron)
    }
    if(i%3===1){
      const x=u-span*.199
      for(const s of sides)at(x+s*.204,sea+.788,1.808,.038,1.63,.044,iron)
      for(let k=0;k<6;k++)at(x,sea+.104+k*.271,1.814,.466,.033,.036,iron)
    }
    if(i%5===1){
      const [x,z]=f.at(u-.918,1.424)
      w.ball(x,base+.348,z,.197,.182,.185,0x992d25,6)
      w.cyl(x,base+.535,z,.043,.052,.101,0xebddbc,6)
    }
    f.block(u,-.719,span+.09,2.319)
  }
  const slip=edge(w,marina[0],marina[1])
  // Rough grooved ramp at the recorded slipway, pointing into the basin.
  const u=slip.l-1.157,lip=w.ground(...slip.at(u))+.027,d=4.381
  const pitch=Math.atan2(lip-sea+.106,d)
  const len=d/Math.cos(pitch)
  slip.box(u,(lip+sea-.106)/2-.105,d/2,3.156,.245,len,'rough',0,-pitch)
  for(let j=0;j<12;j++)slip.box(u,lip-.158*j*Math.sin(pitch),.158*j*Math.cos(pitch),3.01,.037,.066,0x716b5e,0,-pitch)
}

// Open tenders, tied bow-on near the western end. Hull stations run from
// the transom to the stem. Keel, flare, rail, gunwale and inside are lofted
// separately so the boats also read correctly from the elevated road.
function tender(w,x,z,yaw,len,beam,paint){
  const c=Math.cos(yaw),s=Math.sin(yaw),white=0xe7e3d4
  const at=(u,d)=>[x+u*c+d*s,z-u*s+d*c]
  const box=(u,y,d,a,h,b,col)=>{
    const [px,pz]=at(u,d)
    w.box(px,sea+y,pz,a,h,b,col,yaw)
  }
  const stations=[[-.5,.716,.406],[-.39,.847,.37],[-.197,.973,.348],[.044,1,.342],
    [.203,.891,.38],[.336,.681,.426],[.447,.32,.476],[.5,.019,.53]]
  const profile=(i,side)=>{
    const [u,a,h]=stations[i],r=side*a*beam*.5
    return [[u*len,-.21,0],[u*len,-.069,r*.709],[u*len,.092,r*.873],
      [u*len,h-.086,r*.978],[u*len,h-.036,r],[u*len,h,r],[u*len,h-.003,r*.918],
      [u*len,.119,r*.713],[u*len,.068,0]]
  }
  const positions=[],tints=[],indices=[],hull=new T.BufferGeometry()
  const colors=[0x4a5549,paint,white,paint,0x373b3b,white,0xb7cbcb,0x829d9b]
  const quad=(a,b,c,d,hex)=>{
    const k=positions.length/3,col=new T.Color(hex)
    for(const p of [a,b,c,d]){
      positions.push(...p)
      tints.push(col.r,col.g,col.b)
    }
    indices.push(k,k+1,k+2,k,k+2,k+3)
  }
  for(const side of sides)for(let i=1;i<stations.length;i++){
    const p=profile(i-1,side),q=profile(i,side)
    for(let j=1;j<p.length;j++)quad(p[j-1],q[j-1],q[j],p[j],colors[j-1])
  }
  const p=profile(0,-1),q=profile(0,1)
  for(let j=1;j<=5;j++)quad(p[j-1],q[j-1],q[j],p[j],colors[j-1])
  hull.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  hull.setAttribute('color',new T.Float32BufferAttribute(tints,3))
  hull.setIndex(indices);hull.computeVertexNormals()
  // A separate vertex-colour material keeps the bottom paint distinct.
  if(!w.mats.tender)w.mats.tender=new T.MeshStandardMaterial({name:'MooredTender',vertexColors:true,side:T.DoubleSide,roughness:.54})
  w.mesh(hull,w.mats.tender,x,sea,z,yaw)
  for(const location of [-.346,-.029,.23]){
    const width=beam*(location===-.029?.854:.705)
    box(location*len,.285,0,.236,.044,width,white)
    box(location*len,.31,0,.183,.021,width-.102,wood)
  }
  box(-.479*len,.369,0,.104,.083,beam*.674,paint)
  if(len>3.4){
    box(-.531*len,.169,0,.128,.687,.111,iron)
    box(-.516*len,.565,0,.341,.272,.265,0x364552)
    box(-.52*len,.604,0,.353,.034,.271,white)
  }
  const [a,b]=at(.479*len,0)
  const tie=marina[10][1]+(marina[9][1]-marina[10][1])*(a-marina[10][0])/(marina[9][0]-marina[10][0])
  const end=w.ground(a,tie)+.139
  const cord=new T.CatmullRomCurve3([new T.Vector3(0,0,0),new T.Vector3(.068,(end-sea-.49)*.38,(tie-b)*.55),
    new T.Vector3(.094,end-sea-.49,tie-b)])
  w.mesh(new T.TubeGeometry(cord,6,.016,5,false),0xc8b087,a,sea+.49,b)
}
