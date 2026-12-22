import * as T from 'three'
import {glass,surface} from './storefront.js'
import {walks} from './lowerGrade.js'

// Stand with the Palace at your back. The bar is downhill of Ġugar,
// past door 90, with two different curved balconies over its openings.
// Offsets measured from the St Dominic end of way 261426806.
// A view towards Hollywood shows the stepped pier immediately after
// the wall menu. It fixes the shop relative to the end of the block.
const door=47.846,windowOffset=2.493
export const bridgeOpenings=L=>[[L-door,1.071,2.391,2.303],[L-door+windowOffset,.882,.615,2.214]]
const ivory=0xf6f0dd,white=0xf5f0e5,stone='stone',lime='light',oak=0x9e6638,
  cocoa=0x553624,bronze=0x703913,iron=0x382d27,ink=0x201d1a
const signs=[-1,1],tau=2*Math.PI
const line=(f,pts,r,m,steps=pts.length)=>f.solid(0,0,0,
  new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),steps,r,5,false),m)

function artwork(){
  const canvas=document.createElement('canvas')
  canvas.width=1536;canvas.height=1024
  const c=canvas.getContext('2d')
  const fill=(x,y,b,h,col)=>{c.fillStyle=col;c.fillRect(x,y,b,h)}
  const label=(t,x,y,b,h,font,col='#30251f')=>{
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=col
    c.font=font.replace('#',h+'px');c.fillText(t,x,y,b)
  }
  fill(0,0,1536,363,'#f7f1e5')
  c.strokeStyle='#674839';c.lineWidth=4;c.strokeRect(9,9,1518,344)
  label('White Bridge',617,164,1158,212,'bold italic # "Bodoni 72", "Times New Roman", serif')
  label('თეთრი    ხიდი',267,293,303,39,'italic # serif')
  // A hand-drawn waiter with a tray beside the script lettering.
  c.save();c.translate(1246,277);c.rotate(-.37)
  label('Snack',0,-44,150,46,'italic # cursive');label('Bar',6,6,131,64,'italic # cursive');c.restore()
  c.save();c.translate(1387,126);c.rotate(.14)
  for(const [x,y,w,h,tint] of [[0,0,31,37,'#79523d'],[1,-29,41,15,'#55392f'],[3,92,33,62,'#97765e'],
    [-82,32,47,10,'#705040'],[-93,16,32,14,'#a08362'],[52,58,51,10,'#83624b']]){
    c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fillStyle=tint;c.fill()
  }
  fill(-71,31,60,13,'#997257');fill(-12,141,21,47,'#80583a');fill(14,138,24,52,'#79523d')
  c.restore()
  const chalk=(x,b,rows)=>{
    fill(x,384,b,630,'#242522')
    for(const [i,t] of rows.entries()){
      c.save();c.translate(x+b/2,384+630*(i+.52)/rows.length);c.rotate(Math.sin(i*29)*.042)
      label(t,0,0,b*.91,i===0?37:t.length<5?82:55,'# "Chalkboard SE", cursive',i%3?'#eee6d0':'#d6e0cf')
      c.restore()
    }
  }
  chalk(0,367,['Iced Coffee','and','Hot Chocolate','with Pistachio','Cream','Happy Hour','16 – 18','2 Cocktails'])
  chalk(383,300,['WHITE BRIDGE BAR','FREE','WATER','FREE','WIFI','FREE','HUGS','(SERIOUSLY)'])
  chalk(701,346,['WHITE BRIDGE BAR','LOCAL','BEER','CISK','❧','On tap'])
  fill(1064,384,463,630,'#f1ece2')
  label('Menu',1294,414,215,48,'italic # Georgia')
  for(let j=0;j<2;j++){
    const x=1073+224*j
    for(const y of [476,940]){
      fill(x,y-33,216,83,'#d3af76')
      for(let i=1;i<=27;i++){
        c.beginPath();c.ellipse(x+114+69*Math.sin(i*6.62),y+9+27*Math.cos(i*1.6),16,10,i,0,tau)
        c.fillStyle=['#724734','#c77f47','#6a7332','#f3dec4'][(i+j+(y>>5))%4];c.fill()
      }
    }
    for(let i=0;i<4;i++){
      label([['Sandwiches','Breakfast','Baguettes','Plates'],['Salads','Snacks','Platters','Desserts']][j][i],
        x+98,548+i*88,163,21,'bold italic # serif')
      for(let k=0;k<6;k++)fill(x+14,563+i*88+k*9,135+(13*k+i*19)%57,3,'#786c57')
    }
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const mat=new T.MeshStandardMaterial({name:'White Bridge · lettering and boards',map,roughness:.84,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.14})
  return (left,top,b,h)=>[mat,1536,1024,[left,top,left+b,top,left+b,top+h,left,top+h]]
}

// A segmental stone sill carries the cream railing. The darker one sits
// on a thinner plate with a simple steel stay below it, as in the front view.
function basket(f,u,level,pale){
  const {box}=f,r=pale?.619:.688,h=pale?.976:1.036,metal=pale?0xd7cab1:0x392923
  const point=(t,y,shift=0)=>[u+(r+shift)*Math.sin(t),level+y,.085+(.419+shift)*Math.cos(t)]
  function rail(y,radius,col){
    line(f,Array.from({length:21},(_,i)=>point((i/20-.5)*Math.PI,y)),radius,col,25)
  }
  const disk=new T.Shape()
  disk.absellipse(0,0,r+.025,.443,0,Math.PI,false)
  disk.closePath()
  const thick=pale?.145:.063
  f.solid(u,level,.085,new T.ExtrudeGeometry(disk,{depth:thick,bevelEnabled:false,curveSegments:14}).rotateX(Math.PI/2),pale?stone:0xb29b82)
  if(pale){
    for(const dy of [-.051,-.104,-.134])rail(dy,.026,lime)
    box(u,level-.181,.225,.19,.117,.377,stone)
    box(u,level-.304,.162,.164,.219,.227,stone,0,.537)
  }else line(f,[[u,level-.45,.052],[u,level-.397,.154],[u,level-.088,.464]],.023,metal)
  rail(.029,.018,metal);rail(h,.022,metal)
  for(let j=-7;j<=7;j++){
    const theta=j*Math.PI/14
    const [x,y,d]=point(theta,0)
    f.column(x,y+h*.5,d,.011,.011,h,metal,6)
    // Opposite curls are tangent to the arc at each upright.
    for(const s of signs){
      const pts=[]
      for(let i=0;i<=10;i++){
        const t=i*.617,rad=.094-i*.0063
        const delta=(.094-rad*Math.cos(t))/r*(j%2===0?1:-1)
        pts.push(point(theta+delta,s<0?.118+rad*Math.sin(t):h-.12-rad*Math.sin(t)))
      }
      line(f,pts,.0085,metal,10)
    }
    if(pale&&j%2===0)f.ball(x,y+.454,d,.015,.058,.014,0x9f6943,5)
  }
  // Recessed timber frames. The window behind the narrow basket is glazed.
  const tint=pale?0xead4ad:0x91613e
  box(u,level+1.021,.031,.908,2.112,.047,0x3c2c20)
  for(const s of signs){
    box(u+s*.432,level+1.058,.078,.064,2.108,.085,lime)
    const x=u+s*.193
    box(x,level+.991,.062,.365,1.93,.035,tint)
    for(const dy of [.326,.91,1.55]){
      box(x,level+dy,.084,.296,dy>1.4?.559:.475,.024,pale?0xbcae8e:0x754526)
      box(x,level+dy,.099,.259,dy>1.4?.522:.432,.021,tint)
    }
  }
  box(u,level+2.08,.09,1.05,.121,.193,lime)
}

function garden(f,x,y){
  for(const s of signs){
    const u=x+s*.606
    for(let i=0;i<8;i++){
      const base=y+i*.25
      for(const k of signs)f.box(u,base+.115,.184,.015,.418,.017,0x443325,k*.931)
      for(let j=0;j<3;j++){
        const a=i*3+j,b=2.4*a,dx=u+.139*Math.sin(b),v=base+.076*j
        f.solid(dx,v,.213,new T.SphereGeometry(1,5,3).scale(.042,.093,.023).rotateZ(b),[0x3b552f,0x517333,0x949449][a%3])
        if(a%3===1)continue
        for(let m=0;m<5;m++){
          const t=tau*m/5
          f.ball(dx+.036*Math.sin(t),v+.035*Math.cos(t),.243+.018*Math.sin(a),.031,.031,.019,[0xd77490,0xf0b3c1,0xda8996][(a+m)%3],5)
        }
        f.ball(dx,v,.253+.018*Math.sin(a),.013,.013,.017,0xe9c082,5)
      }
    }
  }
}

// Use the very same landings as the short flight under the terrace. Each
// chair foot touches its own tread, including the pair that straddle a riser.
const terraceRun=walks.find(row=>row.x===746.16)
export function landing(w,f,u,d){
  const {x,end}=terraceRun,span=(end-x)/Math.ceil((end-x)/.842)
  const [a]=f.at(u,d)
  const mid=x+(Math.floor((a-x)/span)+.5)*span
  // These slabs bridge the crossfall. Both endpoint heights come from
  // the half-metre course, including the outermost legs of the tables.
  const h=t=>w.ground(t,terraceRun.z+(t-x)*terraceRun.slope-.5)
  return (h(mid-span*.5)+h(mid+span*.5))*.5+.0005
}
function cane(){
  const c=document.createElement('canvas');c.width=c.height=256
  const g=c.getContext('2d')
  g.fillStyle='#b7a993';g.fillRect(0,0,256,256)
  for(let j=0;j<32;j++)for(let i=0;i<32;i++){
    const across=(j+i)%2===1
    const a=i*8,b=j*8
    g.fillStyle='#ddd7c3';g.fillRect(a,b,across?8:7,across?7:8)
    g.fillStyle=across?'#fffcef':'#f7f4de';g.fillRect(a+1,b+1,across?7:5,across?5:7)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  return new T.MeshStandardMaterial({name:'White Bridge · woven chair backs',map,side:T.DoubleSide,roughness:.81})
}
function terrace(w,f,u,paint){
  const woven=cane()
  function chair(x,d,q){
    const y=landing(w,f,x,d),co=Math.cos(q),si=Math.sin(q)
    const local=(a,b)=>[x+co*a+si*b,d+co*b-si*a]
    const part=(a,h,b,g,m)=>{const [X,Z]=local(a,b);f.solid(X,y+h,Z,g.rotateY(q),m)}
    for(const s of signs)for(const t of signs){
      const [x0,z0]=local(s*.201,t*.204),k=y-landing(w,f,x0,z0)
      part(s*.186,.207-k*.5,t*.18,new T.CylinderGeometry(.026,.018,.448+k,5).rotateX(-t*.085).rotateZ(s*.067),white)
    }
    part(0,.426,0,new T.BoxGeometry(.439,.039,.429),woven)
    // Taper the back and round the top corners. Curve in both axes so
    // the edge remains visible even when viewed end on.
    const g=new T.PlaneGeometry(.449,.429,10,10),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const a=p.getX(i),b=p.getY(i)
      p.setXYZ(i,a*(.988+.039*b),b-(Math.abs(a)>.213&&b>.181?.021:0),a*a*.95-b*.16)
    }
    g.computeVertexNormals()
    part(0,.643,-.227,g,woven)
    for(const s of signs)part(s*.212,.637,-.182,new T.BoxGeometry(.017,.434,.025).rotateX(-.164),white)
    w.block(...f.at(x,d),.463,.494,f.yaw+q,.875)
  }
  // Compact folding tables, small round side table, white napkin holder.
  for(const [a,d,turn] of [[-1.516,.677,.06],[1.309,.728,-.06],[3.492,.695,.041]]){
    const x=u+a,y=landing(w,f,x,d),round=a>3
    if(round){
      f.column(x,y+.762,d,.335,.335,.036,0x3b3027,24)
      for(const s of signs)for(const t of signs)
        line(f,[[x+.186*s,y+.739,d+.186*t],[x+.106*s,y+.355,d+.106*t],
          [x+.208*s,landing(w,f,x+.208*s,d+.208*t),d+.208*t]],.015,iron,10)
    }else{
      for(let j=-5;j<=5;j++)f.box(x+j*.062,y+.761,d,.059,.036,.633,j%3?0xaf8051:0xb58c5f)
      for(const s of signs){
        f.box(x,y+.759,d+s*.316,.689,.046,.033,oak)
        f.box(x+s*.338,y+.759,d,.026,.045,.639,oak)
        for(const t of signs){
          const z=d+t*(.199+s*.018),l=x-.246*s
          line(f,[[l,landing(w,f,l,z),z],[x+s*.246,y+.74,z]],.027,oak,2)
        }
        f.ball(x,y+.385,d+s*.235,.017,.016,.013,bronze,5)
      }
    }
    const v=y+.78
    f.box(x,v+.038,d-.183,.105,.078,.044,iron)
    f.box(x,v+.099,d-.179,.097,.063,.035,white)
    f.column(x+.151,v+.012,d+.047,.071,.049,.021,ivory,12)
    f.column(x+.151,v+.053,d+.047,.042,.031,.072,white,12)
    f.column(x+.151,v+.09,d+.047,.036,.036,.006,cocoa,12)
    f.solid(x+.195,v+.058,d+.047,new T.TorusGeometry(.021,.006,5,10),white)
    if(!round)f.box(x-.128,v+.006,d+.035,.134,.006,.195,0xdcbf9e)
    w.block(...f.at(x,d),.682,.679,f.yaw,.82)
    chair(x-.577,d+.054,Math.PI/2+turn)
    if(a<3)chair(x+.573,d+.034,-Math.PI/2+turn)
  }
  // A low folding sign on the outside edge of the stepped pavement.
  const x=u-1.972,y=landing(w,f,x,1.327)
  for(const s of signs)for(const side of signs){
    const a=x+s*.271,b=1.31+side*.156
    line(f,[[a,landing(w,f,a,b),b],[a,y+.99,1.31]],.022,oak,2)
  }
  const tilt=.149
  f.solid(x,y+.541,1.38,new T.BoxGeometry(.576,.894,.043).rotateX(-tilt),cocoa)
  const face={solid:(a,v,d,geo,m)=>f.solid(x,y+.541,1.407,geo.rotateX(-tilt),m)}
  surface(face,paint(702,385,342,625),0,0,0,.525,.842)
  w.block(...f.at(x,1.31),.581,.38,f.yaw,1.035)
}
function blind(f,x,y){
  const b=3.76,depth=1.107,n=18,dy=.317,tilt=Math.atan2(dy,depth)
  f.solid(x,y,.154,new T.CylinderGeometry(.061,.061,b+.062,12).rotateZ(Math.PI/2),ivory)
  for(let i=0;i<n;i++){
    const a=x+((i+.5)/n-.5)*b
    for(const [k,w,m] of [[0,1,0xf3e4bd],[-.29,.23,0xdc9555],[-.12,.052,0xdba16f]]){
      const v=a+k*b/n,d=k===0?0:.004
      f.box(v,y-dy/2+d,.149+depth/2,b/n*w+.001,.016,Math.hypot(depth,dy),m,0,tilt)
      f.box(v,y-dy-.046,.147+depth+d,b/n*w+.001,.109,.019,m)
    }
    f.ball(a,y-dy-.099,.15+depth,b/(2*n),.047,.017,0xf3dfae,6)
  }
  for(const s of signs){
    line(f,[[x+s*1.736,y-.457,.123],[x+s*1.41,y-.398,.641],
      [x+s*1.67,y-.332,1.242]],.018,ivory,5)
  }
}
function counter(f,u,y){
  const {box}=f
  box(u,y+.001,-1.089,1.069,.161,2.575,'dark')
  box(u,y+.121,.117,1.141,.084,.347,stone)
  box(u,y+1.166,-2.339,1.067,2.308,.078,0x38271f)
  for(const s of signs)box(u+s*.515,y+1.155,-1.176,.035,2.303,2.368,0x826748)
  box(u,y+2.28,-1.146,1.067,.044,2.41,0x604b32)
  box(u,y+.56,-1.972,1.069,.977,.465,0x81634c)
  for(let i=-6;i<=6;i++)box(u+i*.08,y+.549,-1.73,.073,.916,.041,0x916f50)
  box(u,y+1.062,-1.977,1.07,.066,.578,0xc3ad8a)
  box(u+.164,y+1.167,-1.959,.331,.136,.244,0x211c19)
  box(u+.164,y+1.282,-1.98,.294,.19,.056,0x34312c,0,-.287)
  const light=new T.MeshBasicMaterial({color:0xffe7b2})
  for(let j=0;j<2;j++){
    const h=y+1.425+j*.384
    box(u,h,-2.216,1.058,.045,.221,cocoa)
    box(u,h-.024,-2.173,.941,.016,.036,light)
    for(let i=0;i<10;i++){
      const a=u+(i-4.5)*.1,ht=.155+.018*((i+j*2)%4),tint=[0x5e3320,0x173e32,0x443126,0x98703c][(i+j)%4]
      f.column(a,h+.033+ht*.5,-2.162,.038,.038,ht,tint,7)
      f.column(a,h+.031+ht,-2.162,.017,.038,.053,tint,7)
      f.column(a,h+.078+ht,-2.162,.015,.015,.054,tint,7)
      f.column(a,h+.103+ht,-2.162,.017,.017,.027,j?bronze:ivory,7)
      box(a,h+.106,-2.124,.051,.066,.011,i%3?0xead59d:0x732322)
    }
  }
  for(const z of [-1.017,-2.053])f.column(u,y+2.243,z,.044,.06,.031,light)
  box(u+.462,y+1.19,-.503,.037,2.141,.947,ivory)
  f.ball(u+.419,y+1.135,-.869,.033,.034,.033,0x372a23)
}


export function whiteBridge(w,f,top){
  const paint=artwork(),u=f.L-door,v=u+windowOffset,y=f.grade(u),z=f.grade(v)
  const {box}=f
  counter(f,u,y)
  const pier=.447,foot=f.grade(pier),head=foot+3.471
  box(pier,foot+1.604,.104,.906,3.866,.259,ivory)
  for(const [v,h,b,k]of [[.418,.925,1.083,.338],[.933,.136,1.037,.31],[1.043,.083,.981,.276]])
    box(pier,foot+v,k*.386,b,h,k,ivory)
  for(const [dy,b,k]of [[0,.956,.257],[.091,1.043,.336],[.179,1.119,.405]])
    box(pier,head+dy,k*.37,b,.091,k,stone)
  box(pier,foot+2.253,.51,.037,.058,.877,iron)
  f.solid(pier,foot+2.253,.843,new T.CylinderGeometry(.221,.221,.041,32).rotateZ(Math.PI/2),0x73533a)
  for(const s of signs){
    box(pier+s*.032,foot+2.253,.844,.026,.029,.435,0xb3a891)
    for(const r of [-.151,.151])box(pier+s*.042,foot+2.253,.844+r,.021,.067,.026,0x968c7d)
  }
  box(pier+.362,foot+3.392,.391,.192,.093,.164,iron)
  box(pier+.362,foot+3.347,.412,.137,.027,.108,white)
  box(pier+.473,foot+4.772,.314,.896,.592,.554,0xd2c4a7)
  for(let i=0;i<9;i++)box(pier+.473,foot+4.564+i*.053,.598,.756,.027,.039,0x827564)
  for(const [x,g,b,h] of [[u,y,1.071,2.303],[v,z,.882,2.214]]){
    for(const s of signs)box(x+s*(b/2+.023),g+h/2,.068,.112,h+.108,.153,white)
    box(x,g+h+.037,.069,b+.153,.106,.157,white)
    box(x,g+.064,.119,b+.165,.136,.24,lime)
  }
  box(v,z+1.106,-.578,.87,2.209,.063,0x392b1e)
  box(v,z+.583,-.003,.878,.947,.05,0x302a27)
  for(const s of signs){
    box(v+s*.409,z+1.16,-.261,.048,2.056,.532,0x775034)
    box(v+s*.398,z+1.141,.016,.063,2.089,.041,white)
  }
  for(const t of [.129,1.018,2.143])box(v,z+t,.042,.819,.058,.074,white)
  glass(w,f,v,z+.177,.045,.754,.812)
  garden(f,v,z+.076)
  basket(f,u,y+3.732,false)
  basket(f,v,z+3.121,true)
  // The dense lamps hang above the cloth, clear of the climbing pavement.
  const pts=[]
  for(let i=0;i<=10;i++){
    const x=u-2.82+i*.729,h=y+5.689-.762*Math.sin(i*Math.PI/10)
    pts.push([x,h,.694])
    f.column(x,h-.048,.694,.012,.022,.087,iron,6)
    f.ball(x,h-.125,.694,.032,.053,.032,ivory,6)
  }
  line(f,pts,.007,ink,15)
  const right=v+1.16
  line(f,[[u-2.628,y+6.652,.101],[u+.289,y+6.494,.109],[right,y+6.567,.119],
      [right+.094,y+5.45,.123],[right+.113,z+3.893,.144],[right+.275,z+3.816,.151]],.024,ink,14)
  box(right+.267,z+3.969,.155,.179,.251,.178,0xd6cbae)
  // The surrounding walls step down more quickly than the roof.
  for(const [x,h] of [[u,y+6.985],[v,z+6.573]]){
    for(let a=h;a<top-2.583;a+=3.568){
      box(x,a+1.088,.058,1.244,2.182,.121,0xa8906b)
      box(x,a+1.085,.122,1.081,2.027,.022,0x787670)
      for(const d of [-.491,0,.491])box(x+d,a+1.085,.145,.043,2.011,.044,0xd3c8b4)
      for(const d of [.124,.699,1.633,2.067])box(x,a+d,.155,1.075,.041,.054,0xe8e0c9)
      box(x,a+.02,.119,1.397,.098,.32,stone)
      glass(w,f,x,a+.124,.159,1.036,1.934)
    }
  }
  // Three separate frames follow the height of the adjacent openings.
  const board=(a,b,d,width,h,img,tint)=>{
    box(a,b+h/2,d,width+.058,h+.056,.083,tint)
    surface(f,img,a,b,d+.045,width,h)
  }
  board(u-.064,y+2.389,.142,2.661,.64,paint(1,1,1534,360),ivory)
  board(u-1.427,y+.988,.107,.926,1.135,paint(1065,385,460,625),white)
  board(u+1.414,y+1.004,.109,.668,1.066,paint(1,385,365,625),white)
  board(v+1.083,z+.944,.131,.492,1.183,paint(385,386,298,624),white)
  blind(f,u-.163,y+3.246)
  terrace(w,f,u,paint)
}

