import * as THREE from 'three';
import {buildTriton} from './triton.js';
import {avenueTrees} from './forecourt.js';

// +X towards Republic Street. RPBW gives the 8 m breach, 60 mm steel
// blades and 25 m poles. Other profiles are estimates from the views
// in planning/gate-photos.md. The material projections use Matthew Axiak’s 2019 photograph.
const axis = .8;
const tau = Math.PI * 2;
const vec = (x, y, z) => new THREE.Vector3(x, y, z);

function randomStream(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
}

// Periodic value noise at several scales, from mineral swirls to small pores.
// The same stone grain can be tinted independently on each cut slab.
function limestone() {
  const n = 768, rnd = randomStream(11937);
  const pixels = new Uint8Array(n * n * 4);
  const layer = size => {
    const field = Float32Array.from({ length: size ** 2 }, () => rnd() - .5);
    const get = (x, y) => field[(x % size) + (y % size) * size];
    const smooth = t => t*t*(3-2*t);
    return (x, y) => {
      const a = Math.floor(x), b = Math.floor(y);
      const u = smooth(x-a), v = smooth(y-b);
      return (get(a,b)*(1-u)+get(a+1,b)*u)*(1-v) + (get(a,b+1)*(1-u)+get(a+1,b+1)*u)*v;
    };
  };
  const grain = [4, 11, 29, 75, 208].map(layer);
  for (let i=0; i<n*n; i++) {
    const u=(i%n)/n, v=Math.floor(i/n)/n;
    const swirl=grain[0](4*u, 4*v), cloud=grain[1](11*u, 11*v);
    // Pale, abraded islands of sawn stone amid rougher ochre pockets.
    // Slightly elongated grain follows the bedding of each cut.
    const fleck=grain[2](29*u,58*v), sand=grain[3](75*u,75*v), pore=grain[4](208*u,208*v);
    const bed=swirl*.46+cloud*.85+fleck*.66+sand*.62+pore*.58;
    const stain=Math.min(1,Math.max(0,(-.035-bed)*2.9));
    const flecks=rnd()-.5, voids=rnd()<.021+stain*.072 ? rnd()*88:0;
    const c = 244 + swirl*15+cloud*12+fleck*12+sand*19+pore*23+flecks*(24+stain*29)
      - stain*39 - voids;
    pixels[i*4] = THREE.MathUtils.clamp(c+1,0,255);
    pixels[i*4+1] = THREE.MathUtils.clamp(c-stain*4,0,255);
    pixels[i*4+2] = THREE.MathUtils.clamp(c-stain*11,0,255);
    pixels[i*4+3] = 255;
  }
  const map = new THREE.DataTexture(pixels,n,n);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 8;
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;
  return map;
}

// One batch of individually cut slabs. Each panel can be trapezoidal or
// battered, including its bevel. Normals face the supplied exterior vector.
function stonework(scene) {
  const position=[], colour=[], uv=[];
  const grain = limestone();
  function quad(a,b,c,d,normal,color,scale=1,offset=0) {
    const e=b.clone().sub(a), f=d.clone().sub(a);
    const reverse=e.clone().cross(f).dot(normal)<0;
    const points=[a,b,c,d], u=e.length()/2.22, v=f.length()/2.22;
    for (const i of reverse ? [0,2,1,0,3,2] : [0,1,2,0,2,3]) {
      const p=points[i];
      position.push(p.x,p.y,p.z);
      colour.push(color.r*scale,color.g*scale,color.b*scale);
      uv.push(offset+(i===1 || i===2 ? u:0),offset*.73+(i>=2 ? v:0));
    }
  }
  function panel(p,normal,color,offset,edge=.011,depth=.011) {
    const [a,b,c,d]=p;
    const q=p.map((point,i) => {
      const before=p[(i+3)%4].clone().sub(point).setLength(edge);
      const after=p[(i+1)%4].clone().sub(point).setLength(edge);
      return point.clone().add(before).add(after).addScaledVector(normal,depth);
    });
    quad(...q, normal, color, 1, offset);
    for(let i=0;i<4;i++) {
      const j=(i+1)%4;
      quad(p[i],p[j],q[j],q[i],normal,color,i===2 ? 1.025 : .9,offset);
    }
  }
  function finish() {
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(colour,3));
    g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    const object=new THREE.Mesh(g,new THREE.MeshStandardMaterial({
      map:grain,vertexColors:true,roughness:.93,bumpMap:grain,bumpScale:.0048
    }));
    object.castShadow=object.receiveShadow=true;
    object.name='City Gate • cut limestone and bridge paving';
    scene.add(object);
  }
  return {panel,quad,finish};
}

function rod(w, a, b, radius, material, sides=7) {
  const delta=b.clone().sub(a), midpoint=a.clone().lerp(b,.5);
  const g=new THREE.CylinderGeometry(radius,radius,delta.length(),sides,1,true);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(vec(0,1,0),delta.normalize()));
  w.mesh(g, material,midpoint.x,midpoint.y,midpoint.z);
}

function bridge(w,cut,rnd,metal) {
  // Cross-laid paving. Each course is flush with the deck but varies in
  // length, finish and hue. Leave a narrow lime-filled joint under the bevel.
  w.box(20,-.232,axis,40,.45,12.15,0xb3a797);
  w.box(17,-1.4,axis,34,1.98,11.82,'dark');
  w.box(37,-8.35,axis,6,16.5,12.2,'dark');
  const up=vec(0,1,0);
  const paving=[0xd6cab9,0xd3c8ba,0xc3b6a9,0xe0d0b9,0xe7d6bf,
    0xd2c1ae,0xd4cbc1,0xded1c4,0xbda89b,0xccc2b6,0xd7cbb9,0xe3d5c3];
  for(let row=0,x=0;x<39.999;row++) {
    let end=Math.min(40,x+[.315,.353,.37,.402][Math.floor(rnd()*4)]);
    if(40-end<.21)end=40;
    let z=axis-5.6;
    while(z<axis+5.599) {
      let next=z+(z===axis-5.6 && row%2 ? .274+rnd()*.19 : .39+Math.floor(5*rnd())*.133);
      if(axis+5.6-next<.235)next=axis+5.6;
      const a=x+.0028,b=end-.0028,c=z+.0025,d=next-.0025;
      const tone=new THREE.Color(paving[Math.floor(rnd()*paving.length)]);
      if(x>32)tone.lerp(new THREE.Color(0xe6d2b3),.35);
      cut.panel([vec(a,-.005,c),vec(b,-.005,c),vec(b,-.005,d),vec(a,-.005,d)],up,
        tone.multiplyScalar(.94+rnd()*.118),rnd()*19,.0046,.005);
      z=next;
    }
    x=end;
  }

  // Four masonry arches and their stone springing courses above the dry ditch.
  for(let j=0;j<4;j++) {
    const middle=4.25+j*8.5, r=3.5;
    const shape=new THREE.Shape();
    shape.moveTo(-4.25,-2.3);
    shape.lineTo(-4.25,-7.6);
    for(let k=0;k<=24;k++) {
      const t=Math.PI*k/24;
      shape.lineTo(-r*Math.cos(t),-7.6+r*Math.sin(t));
    }
    shape.lineTo(4.25,-7.6); shape.lineTo(4.25,-2.3);shape.closePath();
    w.mesh(new THREE.ExtrudeGeometry(shape,{depth:11.6,bevelEnabled:false}),'dark',middle,0,axis-5.8);
    for(const side of [-1,1]) {
      for(let k=0;k<19;k++) {
        const a=Math.PI*(k+.5)/19;
        w.box(middle+3.75*Math.cos(a),-7.6+3.75*Math.sin(a),axis+side*5.82,
          .54,.61,.14,k%3 ? 'stone':'light',0,a);
      }
    }
  }
  for(let k=0;k<=4;k++) {
    w.box(k*8.5,-11.96,axis,1.5,8.75,11.62,'dark');
    w.box(k*8.5,-7.68,axis,1.83,.34,11.85,'stone');
  }

  // Narrow steel fins have broad sides, a fine edge and a cut-away neck.
  // Looking along the bridge they overlap to form a nearly continuous screen.
  const fin=new THREE.BoxGeometry(.014,1,.089,1,2,1);
  const p=fin.attributes.position;
  for(let i=0;i<p.count;i++){
    const t=Math.round((p.getY(i)+.5)*2), edge=Math.sign(p.getZ(i));
    p.setY(i,[.038,.878,1.016][t]);
    p.setZ(i,edge*[.042,.046,.022][t]);
  }
  fin.computeVertexNormals();
  const length=33.62, pitch=length/297;
  for(const side of [-1,1]) {
    const z=axis+side*5.665;
    w.box(17,-.52,z,34,.19,.53,'light');
    w.box(17,-.36,z,34,.098,.49,0x7f715c);
    w.box(17,-.084,z,34,.24,.364,'light');
    w.box(length*.5,.042,z,length,.025,.114,0x656365);
    w.box(length*.5,.067,z,length,.026,.095,metal);
    for(let i=0;i<=297;i++)w.mesh(fin,metal,.013+i*pitch,0,z);
    for(let j=0;j<18;j++){
      const span=length/18,x=(j+.5)*span;
      w.box(x,.029,z-side*.112,span-.013,.071,.151,0xcfc5b3,0,0,-.145*side);
      w.box(x,1.013,z,span-.003,.028,.097,metal);
      w.box(x,1.05,z,span-.006,.058,.135,0x695443);
      w.box(x,1.081,z,span-.006,.01,.128,0x967d63);
      w.box(x,1.024,z-side*.057,span-.003,.012,.017,0xc2b5a1);
      w.box(x-span*.5+.019,.552,z,.038,.936,.102,metal);
      for(const h of [.107,.972]) {
        w.cyl(x-span*.5+.019,h,z-side*.057,.011,.011,.009,0x777674,6,0,Math.PI/2);
      }
    }
    w.fence(0,z,34,z,.21);
    // A dark line of slotted drainage beside the curb. Local grilles join
    // the stone bed at intervals and flat circular covers break up the paving.
    const channel=axis+side*5.445;
    w.box(16.7,.001,channel,33.4,.004,.046,0x706a60);
    for(let i=0;i<6;i++) {
      const x=2.27+5.78*i;
      w.box(x,.004,channel,.6,.006,.155,0x504d46);
      for(let k=0;k<12;k++)w.box(x-.274+k*.05,.009,channel,.018,.006,.15,0xa69a83);
    }
    for(let i=0;i<4;i++){
      const x=34.25+1.77*i, zz=axis+side*3.66;
      w.box(x,.003,zz,.99,.006,.103,0x6e6e66);
      w.box(x,.006,zz,.934,.006,.068,0xa9b9b5);
      w.box(x,.009,zz,.918,.005,.022,0xe0d7be);
    }
  }
  for(const x of [6.14,20.57]){
    w.cyl(x,.002,axis,.169,.172,.006,0x898277,36);
    w.cyl(x,.005,axis,.149,.149,.008,0x585859,36);
    for(let i=-4;i<=4;i++){
      const l=Math.sqrt(.133**2-(i*.029)**2);
      w.box(x+i*.029,.01,axis,.011,.004,2*l,0x767573);
    }
  }
  for(const x of [.035,33.4]){
    w.box(x,.002,axis,.037,.005,11.23,0x81786f);
    for(const edge of [-1,1])w.box(x+edge*.025,.004,axis,.01,.006,11.23,0xb5ac9c);
  }
}

// The reveal starts as a vertical plinth. A shallow shelf supports a run
// of recessed lights, then the face slopes outward. The pole ends freely
// above this shelf and hangs from a three-point steel bracket.
const ledge=2.88, parapet=8.34;
const innerRadius=h=>4.5+.207*(h-ledge);
const frontX=h=>33.38+.082*h;
function gateWall(w,cut,s,rnd,inner,outer) {
  const z=r=>axis+s*r;
  const main=inner===4, back=40.5;
  const courses=[0,.91,1.81,ledge,4.76,5.99,6.79,7.22,7.64,8.07,parapet];
  const ivory=[0xfff2da,0xffefd2,0xfde9cb,0xfff1d7,0xf6e6d1,0xede0cf,0xe7d5bd];
  const grout=new THREE.Color(0xb2a28a);
  const face=(a,b,c,d,normal,k,target)=>{
    const length=a.distanceTo(b), topLength=d.distanceTo(c);
    // Vertical head joints stay plumb where a sloping side clips a course.
    const stretch=Math.max(length,topLength), inset=normal.clone().multiplyScalar(-.009);
    cut.quad(...[a,b,c,d].map((p,i)=>p.clone().add(inset).addScaledVector(vec(0,1,0),i<2?-.004:.004)),normal,grout);
    const point=(p,q,t)=>p.clone().lerp(q,THREE.MathUtils.clamp(t/p.distanceTo(q),0,1));
    let start=0;
    while(start<stretch-.001){
      const piece=target*(.8+rnd()*.39)*(!start&&k%2?.62:1);
      let end=start+piece;
      if(end>Math.min(length,topLength)-.37)end=stretch;
      const l=start+(start?.0032:0), r=end-(end<stretch?.0032:0);
      const pts=[point(a,b,l),point(a,b,r),point(d,c,r),point(d,c,l)];
      const tint=new THREE.Color(ivory[Math.floor(rnd()*ivory.length)]);
      // A few blocks expose a markedly darker quarry bed. Vary the grain
      // origin too, keeping the joints independent of the repetition.
      tint.multiplyScalar((k===0?.875:1)*(rnd()<.13?.77:.952+rnd()*.072));
      cut.panel(pts,normal,tint,rnd()*14,.0055,.006);
      start=end;
    }
  };
  for(let k=0;k<courses.length-1;k++){
    const y=courses[k]+.003, h=courses[k+1]-.003;
    const slanted=main&&k>=3;
    const start=slanted ? innerRadius(y):inner, finish=slanted ? innerRadius(h):inner;
    const x=frontX(y), u=frontX(h), size=k<6?2.26:k<8?1.79:1.41;
    face(vec(x,y,z(outer)),vec(x,y,z(start)),vec(u,h,z(finish)),vec(u,h,z(outer)),
      vec(-1,.082,0).normalize(),k,size);
    face(vec(back,y,z(outer)),vec(back,y,z(start)),vec(back,h,z(finish)),vec(back,h,z(outer)),
      vec(1,0,0),k,size);
    face(vec(back,y,z(start)),vec(x,y,z(start)),vec(u,h,z(finish)),vec(back,h,z(finish)),
      vec(0,slanted?.207:0,-s).normalize(),k,size);
    face(vec(back,y,z(outer)),vec(x,y,z(outer)),vec(u,h,z(outer)),vec(back,h,z(outer)),
      vec(0,0,s),k,2.74);
  }
  const cap=(y,a,b)=>{
    const x=frontX(y);
    cut.quad(vec(x,y,z(a)),vec(back,y,z(a)),vec(back,y,z(b)),vec(x,y,z(b)),vec(0,1,0),
      new THREE.Color(0xf5e3c8));
  };
  cap(parapet,main?innerRadius(parapet):inner,outer);
  if(main) {
    cap(ledge,4,4.5);
    for(let i=0;i<4;i++) {
      const px=34.42+i*1.716;
      w.box(px,ledge+.003,z(4.25),.982,.012,.128,0x5e6667);
      w.box(px,ledge+.011,z(4.25),.925,.007,.081,0xa7b2ab);
    }
  }
  const baseWidth=outer-inner;
  w.box(36.94,-8.21,z(inner+baseWidth*.5),7.12,16.42,baseWidth,'dark');
  w.box(36.86,-.184,z(inner+baseWidth*.5),7.28,.34,baseWidth+.045,'rough');
  w.fence(33.38,z(inner),back,z(inner),.1);
  w.fence(33.38,z(inner),33.38,z(outer),.1);
  w.fence(back,z(inner),back,z(outer),.1);
}

function pole(w,s,metal) {
  const x=36.92, z=r=>axis+s*r, radius=4.04;
  const mast=y=>vec(x,y,z(radius));
  const section=(a,b,r1,r2)=>w.cyl(x,(a+b)/2,z(radius),r2,r1,b-a,metal,14);
  section(3.11,6.21,.019,.101);
  section(6.21,10.02,.101,.098);
  section(10.02,19.34,.098,.063);
  section(19.34,25,.063,.028);
  const upper=mast(10.02),lower=mast(6.21);
  const hub=vec(x,7.15,z(4.94));
  const topArm=vec(x,9.34,z(4.2));
  const brackets=[];
  for(const [dx,y] of [[-1.15,7.52],[1.15,7.52],[0,6.57]]){
    const r=innerRadius(y), plate=vec(x+dx,y,z(r-.035));
    const eye=vec(x+dx,y+.025,z(r-.148));
    w.box(plate.x,y,plate.z,.268,.252,.048,metal,0,0,Math.atan(.207)*s);
    rod(w,plate,eye,.068,0x878989,10);
    rod(w,hub,eye,dx?.046:.054,metal,7);
    for(const corner of [-1,1])w.ball(plate.x+corner*.087,y+.075,z(r-.054),.016,.016,.021,0x66696a,5);
    brackets.push(eye);
  }
  rod(w,topArm,hub,.066,metal,10);
  rod(w,hub,lower,.069,metal,10);
  for(const side of [-1,1]){
    const cheek=vec(x+.112*side,10.02,z(radius));
    rod(w,cheek,topArm,.047,metal,7);
    for(const hinge of [upper,lower]){
      w.cyl(x+.106*side,hinge.y,hinge.z,.078,.078,.067,0x898986,10,Math.PI/2);
      w.cyl(x+.15*side,hinge.y,hinge.z,.04,.04,.023,metal,8,Math.PI/2);
    }
  }
  for(const arm of brackets.slice(0,2)) {
    for(const end of [upper.clone().lerp(topArm,.39),lower,brackets[2]]) {
      rod(w,end,arm,.0084,0x747879,5);
      rod(w,arm,arm.clone().lerp(end,.13),.017,metal,6);
    }
  }
}

// The thin crest above the stone is the exposed end of a much deeper
// vertical plate. The right-hand assembly frames a recessed lift to the ditch.
function blade(w,s,r,steel,metal) {
  const z=axis+s*r, a=31.96, b=40.63;
  const g=new THREE.BoxGeometry(b-a,26.35,.06,4);
  const p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const u=.5+p.getX(i)/(b-a);
    if(p.getY(i)>0)p.setY(i,p.getY(i)-u*1.21);
  }
  g.computeVertexNormals();
  w.mesh(g,steel,(a+b)/2,-2.78,z);
  w.box(a,4.772,z,.044,11.246,.069,metal);
  rod(w,vec(a,10.395,z),vec(b,9.185,z),.03,metal,5);
  for(let j=1;j<4;j++) {
    const x=a+(b-a)*j/4;
    w.box(x,4.752-.151*j,z,.013,11.26-.302*j,.068,0x6b7077);
  }
}

function lift(w,steel,metal) {
  const z=axis+12.72;
  w.box(38,-3,z,4.99,23,3.17,steel);
  w.box(35.23,-7.14,z,.65,21.08,2.86,0x555d68);
  w.box(34.84,-.206,z,.82,.319,3.19,0x979a9b);
  w.box(34.82,1.25,z,.174,2.64,2.14,0x343b45);
  for(const side of [-1,1]){
    const p=z+.445*side;
    w.box(34.715,1.164,p,.077,2.3,.865,0x525e68);
    w.box(34.67,1.162,p,.016,2.13,.742,0x46535f);
    w.box(34.66,1.215,z+side*.942,.115,2.46,.088,metal);
    w.box(34.656,1.159,z+side*.046,.057,2.31,.041,metal);
  }
  w.box(34.631,2.49,z,.21,.224,2.2,metal);
  w.box(34.514,2.485,z,.024,.108,1.64,0x485057);
  w.box(34.497,2.485,z,.019,.058,.268,0xc4cdca);
  w.box(34.621,1.339,z-.96,.034,.244,.097,0xe3e4de);
  for(const edge of [1.12,1.29]){
    w.cyl(33.4,-6.1,z+edge,.039,.039,19.19,0x343944,8);
  }
  for(let k=0;k<18;k++)w.box(33.4,3.14-1.08*k,z+1.32,.153,.066,.47,0x626a70);
}

function portal(w,cut,s,rnd,metal,steel) {
  const edge=s<0?14.78:11.04;
  gateWall(w,cut,s,rnd,4,edge);
  blade(w,s,edge+.085,steel,metal);
  pole(w,s,metal);
  if(s>0){
    gateWall(w,cut,1,rnd,14.4,19.48);
    blade(w,1,14.315,steel,metal);
    blade(w,1,19.565,steel,metal);
    lift(w,steel,metal);
  }
}

function stairs(w,s) {
  const z=radius=>axis+s*radius;
  const width=5.52, x=43.25, start=6;
  let run=start, rise=0;
  for(let flight=0;flight<5;flight++) {
    const d0=run,y0=rise;
    for(let i=0;i<10;i++) {
      rise+=.155;
      w.box(x,rise/2-.04,z(run+.211),width,rise+.08,.424,'light');
      w.box(x,rise-.036,z(run+.009),width,.047,.056,0xe1ceac);
      if(i%2===0)for(const side of [-1,1]) {
        w.box(x+side*2.584,rise-.089,z(run-.011),.175,.048,.032,0x777671);
        w.box(x+side*2.584,rise-.087,z(run-.03),.148,.025,.012,0xf2e4bb);
      }
      run+=.422;
    }
    for(const px of [40.79,45.72]) {
      rod(w,vec(px,y0+.94,z(d0)),vec(px,rise+.94,z(run)),.035,0x525552);
      for(let i=0;i<=3;i++) w.cyl(px,y0+.532+i*1.55/3,z(d0+i*4.22/3),.022,.022,.84,0x454646,6);
      w.box(px,rise+.94,z(run+.66),.067,.067,1.32,0x525552);
    }
    w.box(x,rise/2-.04,z(run+.66),width,rise+.08,1.32,'paving');
    run+=1.32;
  }
  w.block(x,z((start+run)/2),width,run-start);
  w.box(x,rise/2-.04,z(run+6),width,rise+.08,12,'stone');
  w.fence(40.5,z(run),46,z(run),.4);
}

// Weathered excavation rock below the old courses is uneven, stratified
// and visibly darker than the smooth, new stone at the centre of the breach.
function rockFace(w,s,edge,end) {
  const rnd=randomStream(s<0?18023:4709), width=end-edge;
  const face=new THREE.PlaneGeometry(width,10,78,28);
  const p=face.attributes.position;
  for(let i=0;i<p.count;i++) {
    const u=p.getX(i)+width*.5, h=p.getY(i)-1.26;
    const seam=.22*Math.sin(u*.86)+.11*Math.cos(u*2.07)+.03*Math.cos(5*u);
    const y=h+.048*(rnd()-.5)+seam*.52;
    const steps=.13*Math.cos(5.24*h)+.09*Math.cos(9.32*h+.83*u);
    const d=.165*rnd()+.13*Math.sin(1.87*u+.3*h)+steps;
    p.setXYZ(i,32.14+h*.11-d,y,axis+s*(edge+u));
  }
  face.computeVertexNormals();
  if(s<0){
    const index=face.index.array;
    for(let i=0;i<index.length;i+=3)[index[i],index[i+1]]=[index[i+1],index[i]];
    face.computeVertexNormals();
  }
  // Irregular rock below the joints, left of the opening in Axiak's photo.
  for(let i=0;i<p.count;i++){
    const r=Math.abs(p.getZ(i)-axis)-edge
    const mirror=1-Math.abs((r/9.83+(s<0?.11:.25))%2-1)
    face.attributes.uv.setXY(i,(5+108*mirror)/960,1-(441+58*(1-Math.abs((((3.98-p.getY(i))/4.05)+.013)%2-1)))/594)
  }
  w.mesh(face,'gatePhoto');
}

function rampart(w,s) {
  const z=r=>axis+s*r, edge=s<0?14.925:19.625;
  // The original blocks meet the restored wall at nearly the same level.
  // Keep the sightline to the galleries and Parliament above the parapet.
  const profile=[[33.53,edge],[33.53,37],[22.3,48],[13.8,72],[37.5,98],[35.8,135]];
  if(s>0){
    // The scarp turns into the bank’s western return. Stop the old
    // rampart here so it never crosses the surveyed front courtyard.
    profile.splice(4,2,[15.6,83.3],[10.1,121.2]);
  }
  rockFace(w,s,edge,37);
  for(let i=0;i<profile.length-1;i++) {
    const [x1,z1]=profile[i], [x2,z2]=profile[i+1];
    const length=Math.hypot(x2-x1,z2-z1);
    const top=i===0?7.89:i===1?8.76:10.1;
    const yaw=-Math.atan2(s*(z2-z1),x2-x1);
    const px=(x1+x2)/2, pz=z((z1+z2)/2);
    const dx=Math.sin(yaw)*s, dz=Math.cos(yaw)*s;
    // The local +z axis is rotated into the outward wall normal.
    const piece=(offset,y,h,d,mat,angle=0) =>
      w.box(px+dx*offset,y,pz+dz*offset,length+.14,h,d,mat,yaw,0,angle*s);
    piece(-3.6,(top-17)/2,top+17,7,'dark');
    piece(.48,(top-17)/2,top+17,1.1,i===0?'dark':'stone',-.086);
    if(!i){
      piece(.49,5.69,4.51,1.25,'dark');
      // The high courses use a separate, unobstructed stretch of old stone.
      const blocks=new THREE.PlaneGeometry(length,4.271,32,6);
      const uv=blocks.attributes.uv;
      for(let k=0;k<uv.count;k++){
        const a=1-Math.abs((((s<0?1-uv.getX(k):uv.getX(k))*length/9.81)+(s<0?.06:.214))%2-1)
        uv.setXY(k,(4+111*a)/960,1-(339+(1-uv.getY(k))*89)/594);
      }
      w.mesh(blocks,'gatePhoto',32.398,5.813,pz,-Math.PI/2);
      piece(.674,3.678,.206,1.357,'rough');
      piece(.526,7.985,.247,1.34,'rough');
      piece(.457,8.173,.182,1.45,'stone');
      const rnd=randomStream(s<0?2609:2970);
      // Irregular, projecting ledges at the transition to the rock cut.
      for(let j=edge;j<36.99;) {
        const l=Math.min(37-j,.57+rnd()*1.52);
        w.box(32.365,3.33+rnd()*.074,z(j+l/2),.841+rnd()*.174,.226+rnd()*.093,l+.01,'rough');
        if(rnd()<.4)w.box(32.373,3.031+rnd()*.11,z(j+l/2),.579+rnd()*.281,.343,l*.984,'dark');
        j+=l;
      }
    }else{
      piece(.34,top-.9,.43,1.12,'dark');
      piece(.34,top-.65,.17,1.25,'light');
      piece(.26,top-.11,1.04,1.07,'stone');
      piece(.32,top+.43,.14,1.23,'light');
    }
  }
  // The higher defensive works sit farther round the flanks.
  const h=s===1?13.15:13.87;
  w.box(39.71,(h-4)/2,z(54.3),9.85,h+4,29.5,'dark');
  w.box(39.71,h-.83,z(54.3),10.25,.32,30,'stone');
  w.box(39.71,h-.56,z(54.3),10.38,.17,30.16,'light');
  w.box(39.71,h,z(54.3),10.06,1.02,29.7,'stone');
  w.box(39.71,h+.55,z(54.3),10.21,.1,29.83,'light');
  for(let i=0;i<6;i++) {
    const zz=z(41.8+i*4.46);
    w.box(34.76,h-2.75,zz,.19,1.08,.59,0x746143);
    w.box(34.625,h-2.74,zz,.12,.87,.34,0x4b4132);
  }
  // Distant lookout on the projecting outer corner.
  const x=15.21,zz=z(70.8);
  w.cyl(x,12.5,zz,1.68,.53,2.4,'stone',8);
  w.cyl(x,13.69,zz,1.86,1.8,.31,'light',8);
  w.cyl(x,15.08,zz,1.49,1.51,2.52,'stone',8);
  for(let i=0;i<8;i++) {
    const a=(i+.5)*tau/8;
    w.box(x+Math.sin(a)*1.408,15.05,zz+Math.cos(a)*1.408,.38,1.29,.12,0x63543d,a);
  }
  w.cyl(x,16.4,zz,1.73,1.64,.28,'light',8);
  w.cyl(x,16.98,zz,.43,1.68,.95,0xc3ab86,8);
  w.ball(x,17.49,zz,.29,.35,.29,'stone');
}

function banner(w,x,y,z,european) {
  w.cyl(x,y+3.5,z,.048,.085,7,0x6a6d6a,10);
  w.ball(x,y+7,z,.102,.122,.102,0xa68a55);
  const width=384,height=256, data=new Uint8Array(width*height*4);
  const stars=Array.from({length:12},(_,i)=>[.75+.333*Math.cos(tau*i/12),.5+.333*Math.sin(tau*i/12)]);
  function dye(u,v) {
    if(european) {
      for(const [a,b] of stars) {
        const du=u-a,dv=v-b;
        if(du*du+dv*dv < .001+.00061*Math.cos(5*Math.atan2(du,dv))) return 0xffd242;
      }
      return 0x17479a;
    }
    if(u>.75) return 0xcf1736;
    const dx=Math.abs(u-.19),dy=Math.abs(v-.81);
    if(Math.min(dx,dy)<.034 && Math.max(dx,dy)<.106) {
      if(Math.min(dx,dy)>.024 || Math.max(dx,dy)>.096) return 0xb6323d;
      return 0x8b8e90;
    }
    return 0xfffcf1;
  }
  for(let j=0;j<width*height;j++) {
    const c=dye((j%width)/height,Math.floor(j/width)/height);
    data[j*4]=c>>16;data[j*4+1]=(c>>8)&255;data[j*4+2]=c&255;data[j*4+3]=255;
  }
  const map=new THREE.DataTexture(data,width,height);
  map.colorSpace=THREE.SRGBColorSpace;map.generateMipmaps=true;
  map.minFilter=THREE.LinearMipmapLinearFilter;map.magFilter=THREE.LinearFilter;map.needsUpdate=true;
  const g=new THREE.PlaneGeometry(4.2,2.8,26,12);
  const flag=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map,side:THREE.DoubleSide}));
  flag.name=european?'European flag':'Maltese flag';
  flag.position.set(x,y+6.8,z);
  w.scene.add(flag);
  const {position,uv}=g.attributes;
  function move(t) {
    const phase=t*3.2+(european?1.5:0);
    for(let j=0;j<position.count;j++) {
      const u=uv.getX(j),v=uv.getY(j),wave=phase-8*u+v*.72;
      const fold=.25*Math.sin(wave)+.115*Math.sin(wave*1.92-.72*v)+.058*Math.cos(wave*2.4);
      position.setXYZ(j,.94*u+fold*Math.sqrt(u)*1.83,2.8*(v-1)-u*u*.48+.11*u*Math.cos(wave),
        4*u+.08*u*Math.sin(phase)-.13*u*Math.cos(wave+.5));
    }
    position.needsUpdate=true;g.computeVertexNormals();
  }
  move(0);
  g.boundingSphere=new THREE.Sphere(vec(.5,-1.55,2),3.6);
  w.tick(move);
}

// A small atlas of branching sprays, shared by the promenade trees and the
// sunken garden. Gaps between twigs show sky through the edge of the crown.
function leafAtlas() {
  if(typeof document==='undefined')return null;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=1024;
  const ctx=canvas.getContext('2d'),random=randomStream(33974);
  const palettes=[
    ['#263c23','#415a2b','#5e7634','#7e9144','#9ca857'],
    ['#304127','#536836','#778441','#969e4d','#b0b667'],
    ['#1e3525','#334e32','#506938','#698447','#879857'],
    ['#34462b','#4b623d','#6b8052','#819161','#a3aa78']
  ];
  function leaf(x,y,a,size,tone) {
    ctx.fillStyle=tone;
    ctx.beginPath();ctx.ellipse(x,y,size,size*.42,a,0,tau);ctx.fill();
    ctx.fillStyle='#ebedb747';
    ctx.beginPath();ctx.ellipse(x-1,y-1.5,size*.83,size*.084,a,0,tau);ctx.fill();
  }
  palettes.forEach((palette,variant)=>{
    ctx.save();ctx.translate(512*(variant%2),512*Math.floor(variant/2));
    ctx.beginPath();ctx.rect(8,8,496,496);ctx.clip();
    for(let i=0;i<46;i++) {
      const a=i*2.39996,r=Math.sqrt(random()),x=256+Math.cos(a)*180*r,y=228+Math.sin(a)*169*r;
      const mx=256+(x-256)*.45+(random()-.5)*81,my=335+random()*55;
      ctx.strokeStyle=i%2?'#5e5437':'#4e4830';ctx.lineWidth=1.7+random()*3;
      ctx.beginPath();ctx.moveTo(254,457);ctx.quadraticCurveTo(mx,my,x,y);ctx.stroke();
      // The outer leaves catch more light, while the centre retains depth.
      for(let j=0;j<28;j++) {
        const theta=tau*random(),reach=Math.sqrt(random())*62;
        const u=x+reach*Math.cos(theta),v=y+reach*Math.sin(theta);
        const rank=Math.min(4,Math.max(0,Math.floor(random()*3.3+(318-v)/153+.32*r)));
        leaf(u,v,theta+(random()-.5)*1.1,8+random()*13,palette[rank]);
      }
    }
    ctx.restore();
  });
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  return map;
}

// The promenade uses open, spreading crowns. The cypresses in the ditch
// are composed of upright fronds instead, retaining the narrow silhouette.
function planting(w,rnd) {
  const foliage=new THREE.MeshLambertMaterial({map:leafAtlas(),vertexColors:true,side:THREE.DoubleSide,alphaTest:.34});
  foliage.name='Floriana • leaf sprays';
  const leaves=randomStream(97813);
  const tiles=Array.from({length:4},(_,i)=>{
    const g=new THREE.PlaneGeometry(1,1),uv=g.attributes.uv;
    for(let j=0;j<4;j++)uv.setXY(j,uv.getX(j)*.486+(i%2)*.5+.007,uv.getY(j)*.486+(i<2?.5:0)+.007);
    g.setAttribute('color',new THREE.Float32BufferAttribute([1.05,1.04,.98,.92,.96,.88,.46,.5,.39,.58,.61,.49],3));
    return g;
  });
  function crown(x,y,z,rx,ry,rz,variant) {
    const tall=ry>rx*2, count=tall?19:ry<1?10:20;
    const start=leaves()*tau;
    for(let i=0;i<count;i++) {
      const a=start+i*2.39996, radial=.32+.44*leaves(), level=(i+.5)/count-.5;
      const rim=tall?(.69-level*.68):1-level*level*1.63;
      const px=x+Math.cos(a)*rx*radial*rim, pz=z+Math.sin(a)*rz*radial*rim;
      const py=y+(tall?1.51:1.16)*ry*level;
      const size=.84+leaves()*.41;
      const width=(rx+rz)*.81*size*(tall?rim:1),height=ry*size*(tall?.87:1.73);
      const g=tiles[i%5===1&&!tall?3:variant].clone().scale(width,height,1);
      w.mesh(g,foliage,px,py,pz,a+.26,(leaves()-.5)*(tall?.36:1.84),(leaves()-.5)*(tall?.43:1.96));
      if(i%5===0&&!tall&&ry>1)rod(w,vec(x,y-ry*.33,z),vec(px,py,pz),ry*.013,0x645338,5);
    }
  }
  function tree(x,y,z,height,narrow) {
    w.cyl(x,y+height*.31,z,height*.012,height*.034,height*.62,0x6d5840,7);
    if(narrow) {
      crown(x,y+height*.6,z,height*.122,height*.5,height*.115,2);
      crown(x+.18,y+height*.71,z+.14,height*.101,height*.405,height*.09,0);
    } else {
      for(let i=0;i<5;i++) {
        const a=i*tau/5+rnd()*.28,r=height*.207;
        const end=vec(x+r*Math.sin(a),y+height*(.65+rnd()*.157),z+r*Math.cos(a));
        const fork=vec(x+r*.62*Math.sin(a+.29),y+height*.495,z+r*.62*Math.cos(a+.29));
        rod(w,vec(x,y+height*.275,z),fork,height*.015,0x66523f,6);
        rod(w,fork,end,height*.009,0x6a5743,5);
        crown(end.x,end.y,end.z,height*.29,height*.253,height*.313,[0,1,2,0,3][i]);
      }
      crown(x,y+height*.91,z,height*.33,height*.18,height*.38,1);
    }
  }
  w.box(16,-16.45,axis,76,.9,302,'dark');
  for(const s of [-1,1]) {
    for(let i=0;i<7;i++) {
      const z=axis+s*(12.6+7.65*i);
      const x=i<4?15:10;
      w.box(x,-15.91,z,2*x-7,.34,6.44,'stone');
      w.box(x,-15.68,z,2*x-7.7,.16,5.96,0x7b813f);
      for(let j=0;j<5;j++) crown(4.9+rnd()*(2*x-10),-15.2,z+(rnd()-.5)*4.6,1.6,.9,1.45,1);
      tree(5.86,-15.64,z,9+rnd()*4,true);
      tree(x+.3,-15.64,z,7+rnd()*4.9,false);
      if(i<4) tree(25.26,-15.64,z,8.9+rnd()*3.5,true);
    }
  }
  for(const [x,z,h] of avenueTrees){
    const y=w.ground(x,z)
    tree(x,y,z,h,false)
    w.block(x,z,h*.073,h*.073)
  }
}

export function buildGate(w) {
  const rnd=randomStream(71679), cut=stonework(w.scene);
  const metal=new THREE.MeshStandardMaterial({color:0xc8cbd0,metalness:.19,roughness:.46});
  const steel=new THREE.MeshStandardMaterial({color:0x878b96,metalness:.21,roughness:.53});
  bridge(w,cut,rnd,metal);
  for(const side of [-1,1]) {
    portal(w,cut,side,rnd,metal,steel);
    stairs(w,side);
    rampart(w,side);
  }
  cut.finish();
  buildTriton(w);
  planting(w,rnd);
  banner(w,37.4,14.43,axis-53.1,false);
  banner(w,37.4,13.71,axis+53.1,true);
}
