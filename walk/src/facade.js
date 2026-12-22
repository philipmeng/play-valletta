import * as THREE from 'three';

// A single small atlas for the whole neighbourhood. The illustrated shops are fictional.
// Architectural lettering follows the named buildings in the reference views. Recesses, shutters, cornices and gallery roofs have
// separate physical depth in the street model.
export const paints = [0x174236, 0x315260, 0x723b32, 0x486657, 0x604333, 0x2a3948];
// Individual arcades use different sign proportions and window trades.
// Several fronts have no lettering at all, as on the recessed shop entrances.
export const shops = [
  ['Forn tal-Belt',4,0],['',5,3],['B A R',2,1],['',0,5],
  ['Ġelat',1,0],['',4,2],['C A R T A',0,4],['',5,1],
  ['VINI',2,1],['',3,5],['',1,2],['Il-Kafetterija',4,0],
  ['FJURI',3,5],['',5,3],['',4,4],['ĦAJT',1,2],
  ['Espresso',0,1],['',2,0],['',1,3],['P A N E',4,0],['',5,5]
];
export const shopCell = id=>id<8?[4,id]:id<15?[5,id-7]:[7,id-13];
const css = (n) => '#' + n.toString(16).padStart(6, '0');

function makeAtlas() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 2048;
  const c = canvas.getContext('2d');
  const rect = (x,y,w,h,color) => {
    c.fillStyle = color;
    c.fillRect(x,y,w,h);
  };
  function line(x,y,X,Y,color,width=2) {
    c.strokeStyle=color;
    c.lineWidth=width;
    c.beginPath(); c.moveTo(x,y); c.lineTo(X,Y); c.stroke();
  }
  function shade(y,h,a,b) {
    const g = c.createLinearGradient(0,y,0,y+h);
    g.addColorStop(0,a); g.addColorStop(1,b);
    return g;
  }
  function field(x,y,w,h,base) {
    rect(x,y,w,h,'#191e20');
    rect(x+2,y+2,w-4,h-4,base);
    rect(x+4,y+3,w-8,2,'#ffffff3b');
    rect(x+4,y+h-5,w-8,3,'#080f1380');
    rect(x+4,y+3,2,h-6,'#ffffff1d');
    rect(x+w-6,y+3,2,h-6,'#080f1377');
  }
  function glass(x,y,w,h,tone,variant) {
    rect(x,y,w,h,'#1c2726');
    rect(x+3,y+3,w-6,h-6,shade(y,h,variant % 2 ? '#648184':'#607678', '#222d2d'));
    rect(x+4,y+4,w-8,h*.23,'#131c2473');
    // Reflected rooflines and thin curtains behind the glazing.
    rect(x+5,y+h*.25,w*.6,h*.26,'#c9b99b31');
    rect(x+w*.62,y+h*.32,w*.32,h*.15,'#c9b99b30');
    if (variant % 3 === 0) {
      for (let k=0;k<5;k++) rect(x+4+k*w*.045,y+4,w*.036,h-8,'#ded2af60');
    }
    rect(x+w*.45,y+4,w*.05,h-8,'#d6e0ca23');
    for (const f of [.32,.66]) {
      rect(x,y+h*f-2,w,5,tone); rect(x,y+h*f+2,w,1,'#182823');
      rect(x,y+h*f-2,w,1,'#ffffff55');
    }
  }
  function oval(x,y,rx,ry,col,angle=0) {
    c.beginPath();c.ellipse(x,y,rx,ry,angle,0,2*Math.PI);
    c.fillStyle=col;c.fill();
  }
  function poly(points,col){
    c.beginPath(); c.moveTo(...points[0]);
    for(const p of points.slice(1)) c.lineTo(...p);
    c.closePath();c.fillStyle=col;c.fill();
  }
  function shopWindow([name,finish,trade],i) {
    const tone=css(paints[finish]),gold='#d0b17d';
    const door=[12,93,171][i%3], width=70, height=name?43:19;
    const random=(k)=>.5+.5*Math.sin(k*12.375+i*94.16);
    rect(0,0,256,256,tone);
    rect(5,height,246,247-height,shade(height,211,'#151718','#4a3626'));
    // Interior ceiling and the taper of the side walls.
    poly([[6,height],[251,height],[207,81],[45,81]],'#151717');
    poly([[8,height],[45,81],[45,183],[8,218]],'#393026');
    poly([[247,height],[207,81],[207,183],[247,218]],'#2d2821');
    for(let j=0;j<3;j++) {
      const x=43+j*84,y=66+random(j)*20;
      const gl=c.createRadialGradient(x,y,.1,x,y,42);
      gl.addColorStop(0,'#ffd4918c');gl.addColorStop(1,'#ffb34c00');
      rect(x-42,y-42,84,84,gl);
      if(i%3===0) {
        line(x,height,x,y,'#241d18',1.6);
        poly([[x-4,y-7],[x+4,y-7],[x+10,y+3],[x-10,y+3]],'#c88845');
        oval(x,y+3,8,2,'#ffedb0');
      } else rect(x-7,y,14,2,'#f3db99');
    }
    if(trade===0) { // Bread baskets and a brass-trimmed pastry counter.
      rect(9,144,238,63,'#291e18');rect(9,186,238,16,'#7f5733');
      for(let row=0;row<3;row++) {
        const yy=119+row*32;
        for(let j=0;j<9;j++){
          const x=18+j*27, h=5+random(j+row*8)*6;
          oval(x,yy-h*.78,12,h,'#a96429',-.1);
          oval(x,yy-h*.91,11,h*.73,row===1?'#eac089':'#cf9347',-.1);
          for(let a=0;a<3;a++)line(x-7+6*a,yy-h*.53,x-4+6*a,yy-h*1.46,'#f4cd91',1.7);
        }
        rect(8,yy,240,4,'#211914');rect(8,yy,240,1,gold);
      }
    } else if(trade===1) { // Bottles, espresso urn and warm brass counter.
      for(let r=0;r<2;r++) {
        const y=117+r*27;
        for(let j=0;j<19;j++) {
          const x=12+12*j,h=8+8*random(r*21+j);
          const col=['#463429','#72603c','#344332','#743923'][(j+r)%4];
          rect(x+2,y-h-6,3,9,col);rect(x,y-h,7,h,col);
          rect(x,y-h*.7,7,h*.35,'#d1b886');rect(x+1,y-h,1,h,'#ffe8b955');
        }
        rect(9,y,238,3,gold);
      }
      rect(7,176,242,46,shade(176,46,'#b48751','#4c2c20'));
      rect(7,173,242,5,'#dfc596');rect(31,147,56,25,'#92724c');
      rect(34,151,50,14,'#292521');rect(34,148,50,3,'#ddc596');
      for(let k=0;k<3;k++){rect(37+16*k,167,10,7,'#e2dfc7');}
    } else if(trade===2) { // Hanging linen and a pair of dress forms.
      line(7,104,249,104,'#ccb490',2);
      for(let j=0;j<10;j++) {
        const x=15+j*25, y=116, col=['#d8c7a8','#8b7466','#607467','#83433b'][(j+i)%4];
        poly([[x,y-8],[x+13,y],[x+11,y+53],[x-8,y+50],[x-10,y]],col);
      }
      for(const x of [48,196]){
        oval(x,105,8,12,'#be9980');rect(x-4,112,8,9,'#c9ac88');
        poly([[x-6,117],[x+6,117],[x+16,124],[x+9,146],[x+19,192],[x-20,192],[x-9,146],[x-16,124]],x>80?'#ccbca4':'#b07650');
        rect(x-10,145,20,4,'#8a603b');
      }
    } else if(trade===3) { // Jewellery busts and illuminated display islands.
      for(const x of [44,121,205]){
        rect(x-29,160,57,48,'#9f8c70');rect(x-30,157,59,4,'#e7d3a6');
        poly([[x-9,113],[x+9,113],[x+22,125],[x+13,155],[x-13,155],[x-22,125]],'#201f1e');
        for(let k=0;k<=15;k++)oval(x+Math.sin(k*.21-1.57)*14,122+Math.sin(k*.21)*17,1.35,1.35,'#efd097');
        oval(x,142,2.8,3.8,'#dba856');
      }
    } else if(trade===4) { // A postcard rack and two framed harbour views.
      for(let k=0;k<6;k++) {
        const x=12+k*39, y=94+random(k)*12;
        field(x,y,34,43,'#b99569');rect(x+4,y+4,26,33,'#e4d3b1');
        rect(x+6,y+8,22,19,'#7cabb9');rect(x+6,y+23,22,9,'#446976');
        rect(x+9,y+18,11,7,'#d6b571');oval(x+17,y+17,3,4,'#d1a778');
      }
      for(let j=0;j<3;j++)for(let k=0;k<12;k++){
        const x=10+k*20,y=152+j*15;
        rect(x,y,18,13,'#f0dbb1');rect(x+2,y+2,14,8,['#ad6c4c','#6b8990','#bba770'][(j+k)%3]);
      }
    } else { // Florist.
      for(let j=0;j<8;j++){
        const x=18+31*j,y=174+random(j)*16;
        poly([[x-12,y],[x+11,y],[x+7,y+17],[x-7,y+17]],'#996442');
        for(let k=0;k<12;k++) {
          const px=x+random(j*23+k)*32-16,py=y-4-50*random(j*13+k);
          line(x,y,px,py,'#566540',2);
          oval(px,py,4,8,'#64714a',random(k+j)*3);
          if(k%3===0)oval(px,py-6,4,4,['#f3d898','#b6343d','#ca715d'][(j+k)%3]);
        }
      }
    }
    rect(7,44,242,165,shade(48,170,'#85a8b347','#21333c12'));
    for(const x of [7,48,86,130,173,210]) {
      const y=86+random(x)*27;
      rect(x,y,38,64,'#c3b09924');rect(x,y,38,3,'#f6ddba37');
      for(const off of [4,21]) rect(x+off,y+12,11,27,'#1b30312e');
    }
    // Heavy reveals and the two leaves of the shop entrance.
    rect(9,209,238,45,tone);
    for(const x of [11,89,166]) field(x,213,76,37,tone);
    rect(door,45,width,211,'#121a1cec');rect(door+6,54,width-12,182,shade(55,172,'#273034','#594d3d'));
    rect(door+7,63,width-14,122,'#72929a40');rect(door+6,80,width-12,4,tone);
    field(door+4,192,width-8,56,tone);
    for(const x of [5,door-3,door+width-2,245]) {
      rect(x,height,6,256-height,tone);rect(x,height,1,256-height,'#f1e7be5e');
      rect(x+5,height,1,256-height,'#0c15169e');
    }
    rect(door+width-13,141,3,27,gold);
    rect(0,height,256,5,tone);
    rect(0,0,256,height,shade(0,height,'#141515',tone));
    if(name){
      c.textAlign='center';c.textBaseline='middle';c.fillStyle=i%3?'#e5d4ae':'#f8e9bc';
      c.font=i%3===0?'italic 27px Georgia, serif':i%3===1?'bold 20px Arial, sans-serif':'23px Georgia, serif';
      c.fillText(name,128,height/2+1,212);
      if(i%2===0)for(const y of [4,height-3])rect(7,y,242,1,'#d1af78aa');
    }
    rect(0,height,256,23,shade(height,23,'#070d10a8','#10151900'));
  }
  for (let row=0;row<8;row++) for (let i=0;i<6;i++) {
    const tone=css(paints[i]);
    c.save(); c.translate(i*256,row*256);
    c.beginPath(); c.rect(0,0,256,256); c.clip();
    rect(0,0,256,256,'#2e2a23');
    if (row === 0) {
      field(4,4,248,248,tone);
      for(let k=0;k<2;k++) glass(16+116*k,12,108,230,tone,i+k);
      rect(125,13,3,228,'#ffffff44');
    } else if (row === 1) {
      field(3,4,250,248,tone);
      for (let k=0;k<2;k++) {
        field(9+k*119,6,119,245,tone);
        for (const y of [17,131]) {
          rect(20+k*119,y,97,106,'#131d20');
          for(let j=0;j<12;j++) {
            rect(22+k*119,y+3+8.5*j,93,6,tone);
            rect(22+k*119,y+3+8.5*j,93,1,'#ffffff40');
          }
        }
      }
    } else if(row === 2) {
      rect(0,0,256,256,tone);
      for (let k=0;k<4;k++) {
        const x=k*64;
        glass(x+4,9,56,157,tone,k+i);
        field(x+5,176,54,71,tone);
        rect(x+12,185,40,50,'#0d171b77');
        field(x+14,188,36,45,tone);
        rect(x+1,3,2,241,'#ffffff36');
      }
      rect(0,167,256,3,'#ffffff4c'); rect(0,171,256,3,'#00000053');
    } else if(row === 3) {
      field(6,4,244,252,tone);
      rect(16,10,224,45,shade(10,45,'#111d24','#485357'));
      for(let k=1;k<12;k++) line(128,55,16+k*19,10,'#ba995c',2);
      for(let k=0;k<2;k++) {
        const x=13+115*k;
        field(x,60,114,192,tone);
        for(let l=0;l<3;l++) {
          const y=69+58*l;
          field(x+10,y,94,54,tone);
          rect(x+15,y+5,84,41,'#00000026');
          field(x+18,y+7,78,37,tone);
        }
        const hand=x+(k?17:96);
        rect(hand-2,134,5,27,'#573e1c');
        rect(hand-2,138,5,19,'#d8ac51');
      }
    } else if(row === 4) {
      // Shopfronts occupy several ranges of cells and are painted below.
    } else if (row === 5) {
      // Carved fanlight with alternating radial voussoirs.
      c.clearRect(0,0,256,256);
      for(let j=0;j<15;j++) {
        c.beginPath(); c.moveTo(128,256);
        c.arc(128,256,124,Math.PI+j*Math.PI/15,Math.PI+(j+1)*Math.PI/15);
        c.fillStyle=j%2?'#d8c39c':'#edd9b5';c.fill();
      }
      c.beginPath();c.arc(128,256,102,Math.PI,Math.PI*2);c.fillStyle='#263537';c.fill();
      for(let j=1;j<9;j++)line(128,256,128+100*Math.cos(j*Math.PI/9),256-100*Math.sin(j*Math.PI/9),'#b89764',3);
      c.beginPath();c.arc(128,256,44,Math.PI,Math.PI*2);c.strokeStyle='#bc9d6c';c.stroke();
    } else if (row === 6) {
      // Street name plaques use a white stone surround with azure type.
      rect(0,0,256,256,'#eee6cd');
      for (const a of [7,14]) {
        c.strokeStyle='#344b65'; c.lineWidth=a===7?4:2;
        c.strokeRect(a,a,256-2*a,256-2*a);
      }
      c.fillStyle='#243954';c.textAlign='center';c.font='bold 34px Georgia, serif';
      c.fillText('TRIQ',128,84);
      c.font='bold 42px Georgia, serif';
      c.fillText(['IR-REPUBBLIKA','IN-NOFSINHAR','IL-VITTORJA','IL-MERKANTI','SANT’ORSLA','L-ORDNANZA'][i],128,154,202);
      c.font='bold 24px Georgia, serif';c.fillText('IL-BELT VALLETTA',128,206,200);
    } else {
      // Ocular window.
      c.clearRect(0,0,256,256);
      for(const [r,col] of [[125,'#9b805c'],[120,'#f4deae'],[105,'#bba283'],[99,'#5d6c6c'],[88,'#293938']]) {
        c.beginPath();c.arc(128,128,r,0,Math.PI*2);c.fillStyle=col;c.fill();
      }
      for(let k=0;k<16;k++) line(128,128,128+86*Math.cos(k*Math.PI/8),128+86*Math.sin(k*Math.PI/8),'#bda67d',3);
      c.beginPath();c.arc(128,128,32,0,Math.PI*2);c.fillStyle='#5c7779';c.fill();c.stroke();
    }
    c.restore();
  }
  shops.forEach((args,i)=>{
    const [r,col]=shopCell(i);
    c.save(); c.translate(col*256,r*256);c.beginPath();c.rect(0,0,256,256);c.clip();
    shopWindow(args,i);c.restore();
  });
  // Narrow panels unique to this walk. Independent letterforms are drawn
  // here, with no photographic pixels or business logos in the game.
  for(let row=0;row<4;row++){
    c.save();c.translate(1536,row*256);c.beginPath();c.rect(0,0,256,256);c.clip();
    if(row===0){
      rect(0,0,256,256,'#201f19');rect(4,12,248,231,'#343629');
      c.scale(1,5.3);c.font='bold 23px Georgia, serif';c.fillStyle='#e5c88d';
      c.textAlign='center';c.fillText('GIO. BATTA DELIA',128,32,233);
    } else if(row===1) {
      rect(0,0,256,256,'#d4c09d');
      for(let k=0;k<4;k++)rect(64*k,0,1,256,'#a4937c');
      c.fillStyle='#4a3827';c.textAlign='center';
      c.font='48px Georgia, serif';c.fillText('BORŻA TA’',128,85,206);
      c.fillText('M A L T A',128,148,206);c.font='27px Georgia, serif';c.fillText('MALTA STOCK EXCHANGE',128,203,211);
    } else if(row===2) {
      rect(0,0,256,256,'#182427');
      for(let k=-6;k<12;k++) {
        line(k*44,0,k*44+242,256,'#877963',2);
        line(k*44,0,k*44-242,256,'#877963',2);
      }
    } else {
      rect(0,0,256,256,'#334139');
      for(let k=0;k<20;k++) {
        rect(0,k*13,256,5,'#141d1b');rect(0,k*13+5,256,2,'#65765a');
      }
    }
    c.restore();
  }
  c.save();c.translate(1792,0);
  rect(0,0,256,256,'#d9c9ab');c.fillStyle='#504536';c.textAlign='center';
  c.scale(1,5.47);c.font='21px Georgia, serif';c.fillText('DAR L-EMIGRANTI',128,32,231);
  c.restore();
  c.save();c.translate(1792,256);
  rect(0,0,256,256,'#333537');
  for(let a=0;a<2;a++)for(let b=0;b<5;b++)rect(11+a*122,7+b*50,110,43,shade(7+b*50,46,'#6c7e80','#9caaa9'));
  c.restore();
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const material=new THREE.MeshLambertMaterial({map, alphaTest:.42});
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 cell = vec2(vMapUv.x,1.0-vMapUv.y)*8.0;
      float row=floor(cell.y), col=floor(cell.x);
      vec2 local=fract(cell);
      bool windowPane=(row==0.0 || (row==2.0 && local.y<.64)) && col<6.0;
      bool displayPane=(row==4.0 || (row==5.0 && col>0.0) || (row==7.0 && col>1.0)) && local.y>.21 && local.y<.81;
      if(windowPane || displayPane) {
        vec3 viewDir=normalize(vViewPosition);
        vec3 rd=inverseTransformDirection(reflect(-viewDir,normal),viewMatrix);
        float fresnel=pow(1.0-clamp(dot(normal,viewDir),0.0,1.0),3.);
        float pane=1.0-smoothstep(.23,.54,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
        float sky=smoothstep(.03,.28,rd.y+.035*sin(15.*(rd.x+rd.z)));
        vec3 reflected=mix(vec3(.145,.13,.092),vec3(.39,.54,.65),sky);
        outgoingLight=mix(outgoingLight,reflected,pane*(.055+.32*fresnel));
      }
      #include <opaque_fragment>
    `);
  };
  return material;
}

// Fronts and cheeks share one material. Batch into spatial cells so a walk
// through an alley need not draw windows several blocks away.
export function facadeAtlas(scene) {
  const cells = new Map();
  function put(x,y,z,tx,tz,width,height,row,index) {
    const key=Math.floor(x/85)+','+Math.floor(z/85);
    if(!cells.has(key)) cells.set(key,{p:[],uv:[],idx:[]});
    const {p,uv,idx}=cells.get(key);
    const q=p.length/3, a=tx*width/2,b=tz*width/2;
    p.push(x-a,y,z-b,x+a,y,z+b,x+a,y+height,z+b,x-a,y+height,z-b);
    const l=(index+.012)/8,r=(index+.988)/8,t=1-(row+.012)/8,d=1-(row+.988)/8;
    uv.push(l,d,r,d,r,t,l,t); idx.push(q,q+1,q+2,q,q+2,q+3);
  }
  function finish() {
    const material=makeAtlas();
    for(const [key,{p,uv,idx}] of cells) {
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(p,3));
      geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
      geo.setIndex(idx); geo.computeVertexNormals();geo.computeBoundingSphere();
      const mesh=new THREE.Mesh(geo,material);
      mesh.name='Fenestration '+key;
      mesh.receiveShadow=true;
      scene.add(mesh);
    }
    cells.clear();
  }
  return {put,finish};
}
