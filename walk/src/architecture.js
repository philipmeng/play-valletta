import {peninsulaFloor} from './terrain.js'
import {buildAuberge,standards} from './castille.js'
import {opera} from './opera.js'
import {buildSquare} from './square.js'
import * as T from 'three'
import {ground,roadHeight} from './route.js'

const ivory=0xead8af, shadow=0x605346, gold=0xac8850
function floor(w,x1,x2,z1,z2,mat,lift=0,step=2){
  const g=new T.PlaneGeometry(x2-x1,z2-z1,Math.ceil((x2-x1)/step),Math.ceil((z2-z1)/step))
  g.rotateX(-Math.PI/2);g.translate((x1+x2)/2,0,(z1+z2)/2)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setY(i,roadHeight(p.getX(i),p.getZ(i))+lift)
  g.computeVertexNormals();w.mesh(g,mat)
}
function blade(w,x,z,y,h){
  w.cyl(x,y+h/2,z,.033,.061,h,'iron',12)
  w.ball(x,y+h+.04,z,.084,.084,.084,gold)
  const g=new T.PlaneGeometry(3,1.9,14,8);g.translate(1.5,0,0)
  const p=g.attributes.position
  const map=w.scene.getObjectByName('Maltese flag')?.material.map
  const m=new T.MeshStandardMaterial({map:map??null,side:T.DoubleSide,roughness:1})
  const flag=new T.Mesh(g,m);flag.position.set(x,y+h-1.15,z)
  flag.rotation.y=-1.31;flag.castShadow=true
  w.scene.add(flag)
  w.tick(t=>{
    for(let i=0;i<p.count;i++){const s=p.getX(i);p.setZ(i,s*(.2*Math.sin(3*s-3*t+p.getY(i)*.45)+.047*Math.cos(5*s-5*t)))}
    p.needsUpdate=true;g.computeVertexNormals()
  })
}
function sign(w,text,x,y,z,width,height,yaw,bg='#233d43',fg='#fdf2d3',font='Georgia'){
  const c=document.createElement('canvas');c.width=768;c.height=Math.round(768*height/width)
  const ctx=c.getContext('2d')
  ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height)
  ctx.strokeStyle=fg;ctx.lineWidth=3;ctx.strokeRect(7,7,c.width-14,c.height-14)
  ctx.font='bold '+Math.floor(c.height*.47)+'px '+font;ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,c.width/2,c.height*.53,716)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  w.mesh(new T.PlaneGeometry(width,height),new T.MeshLambertMaterial({map}),x,y,z,yaw)
}
// The recessed curtain wall picks up the arcade opposite. The reflection is
// painted locally so it costs no extra scene pass on mobile.
function lobbyGlass(){
  const c=document.createElement('canvas')
  c.width=1024;c.height=256
  const ctx=c.getContext('2d')
  const fill=(x,y,a,b,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,a,b)}
  const wash=ctx.createLinearGradient(0,0,0,256)
  for(const [stop,col] of [[0,'#263b45'],[.39,'#6c898c'],[.73,'#405554'],[1,'#27332f']]) wash.addColorStop(stop,col)
  fill(0,0,1024,256,wash)
  for(let i=0;i<12;i++){
    const u=i*89-8, y=45+Math.sin(i*.67)*6
    fill(u,y,90,148,'#d4c49e44')
    fill(u,y,91,4,'#f4e1b763')
    for(let row=0;row<2;row++)for(const offset of [9,51]){
      fill(u+offset,y+12+row*36,21,26,'#182c3788')
      fill(u+offset-3,y+38+row*36,27,2,'#ffe3b275')
    }
    fill(u+5,134,74,64,'#10232c76')
    fill(u+19,150,2,46,'#b8bdaa87')
    fill(u+59,150,2,46,'#b8bdaa87')
    fill(u+6,159,73,2,'#b4ab8f66')
    fill(u,198,89,58,'#d1c9a149')
    fill(u+16,104,52,2,'#f9e8ab88')
    fill(u+82,0,5,256,'#1a303933')
  }
  const map=new T.CanvasTexture(c); map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return new T.MeshStandardMaterial({map,roughness:.24,metalness:.12,emissive:0x0b1316})
}
function lobby(w,a,b,za,zb,glazing) {
  const width=b-a-3.3, depth=zb-za-3.25, cx=(a+b)/2, cz=(za+zb)/2
  w.box(cx,1.24,cz,width,4.5,depth,glazing)
  // Glazing turns the corners and continues through the two inner elevations.
  for(let side=0;side<4;side++){
    const s=side%2?1:-1,L=side<2?width:depth, n=Math.round(L/2.05)
    const frame=(u,y,d,ww,h,t,m)=>side<2?
      w.box(cx+u,y,cz+s*(depth/2+d),ww,h,t,m):
      w.box(cx+s*(width/2+d),y,cz+u,t,h,ww,m)
    for(let i=0;i<=n;i++)frame(i*L/n-L/2,1.17,.041,.068,4.36,.105,'iron')
    for(const y of [-.64,1.68,2.86]) frame(0,y,.056,L,.059,.12,0x717e7a)
    frame(0,2.969,.63,L+.31,.075,1.35,0xa69e8f)
    if(side===0){
      for(const d of [-1.17,0,1.17]) frame(d,.56,.094,.083,2.27,.097,0x778683)
      for(const d of [-.19,.19]) frame(d,.42,.18,.043,.86,.072,0xb2b8ab)
      frame(0,1.7,.26,2.84,.09,.63,0x87958f)
    }
  }
}
function passage(w){
  // The outer panes let the stone rampart read through the enclosed crossing.
  const glass=new T.MeshStandardMaterial({color:0x95c2cf,transparent:true,
    opacity:.16,depthWrite:false,metalness:.12,roughness:.18})
  const cx=88.5, z=34, deck=5.09, height=2.44, span=9.28
  w.box(cx,deck,z,span,.204,2.84,0x8b918c)
  w.box(cx,deck+height,z,span,.13,2.88,0xb2b5ac)
  w.box(cx,deck+height*.5,z,span,height-.13,2.56,glass)
  for(const s of [-1,1]){
    const f=z+s*1.298
    for(const [y,t] of [[.136,.085],[1.013,.043],[height-.093,.061]]){
      w.box(cx,deck+y,f,span,t,.076,'iron')
    }
    for(let j=0;j<=7;j++){
      w.box(cx+span*(j/7-.5),deck+height/2,f,.054,height,.068,0x566263)
    }
    w.box(cx,deck-.026,z+s*1.401,span,.12,.062,0x555f61)
  }
  for(let j=0;j<6;j++)w.box(cx+(j-2.5)*1.43,deck-.118,z,.078,.064,2.49,0x5c6362)
}
// Joe Ambrogio's frontal view of the projecting corner provides an oblique
// sample of the stone. Locate each slab in that plane, clear of roof and shade.
// Projection and texture adaptation licensed under CC BY-SA 4.0.
function limestoneUV(a,b){
  return [(435+124*a+b*(-25+38*a))/960,1-(158-49*a+b*(294+22*a))/720]
}
function stoneModule(seed){
  const geo=new T.BoxGeometry(),uv=geo.attributes.uv
  const a=(seed*31%43)/49,b=(seed*19%47)/51
  for(let j=0;j<uv.count;j++){
    uv.setXY(j,...limestoneUV(a+.116*uv.getX(j),b+.031*(1-uv.getY(j))))
  }
  return geo
}
function corner(w){
  // Battered corner set forward of the screen. Four independent surfaces keep
  // the joints aligned from the pavement to the top of the clerestory.
  const centre=[63.57,19.72]
  for(let side=0;side<4;side++){
    const g=new T.PlaneGeometry(1,1,15,34),{uv,position:p}=g.attributes
    for(let j=0;j<uv.count;j++){
      const a=uv.getX(j),b=1-uv.getY(j),expand=.49*b
      p.setXYZ(j,(a-.5)*(7.248+2*expand),18.51-19.27*b,3.624+expand)
      uv.setXY(j,...limestoneUV(a,b))
    }
    g.computeVertexNormals()
    w.mesh(g,'fins',centre[0],0,centre[1],side*Math.PI/2)
  }
  w.box(centre[0],18.48,centre[1],7.28,.099,7.28,'light')
  w.block(centre[0],centre[1],8.22,8.22)
}
function parliament(w){
  const glazing=lobbyGlass(),modules=Array.from({length:47},(_,i)=>stoneModule(i))
  for(const [a,b,za,zb] of [[59,84,16.6,48.4],[93,116.4,13.9,41.4]]){
    const cx=(a+b)/2,cz=(za+zb)/2,width=b-a,dep=zb-za
    const top=a===59?15.99:16.92,base=3.414
    w.block(cx,cz+2.77,width-4.8,dep-8.86)
    lobby(w,a+1.75,b-1.75,za+5.61,zb,glazing)
    for(let k=0;k<5;k++){
      const x=a+1.64+k*(width-3.28)/4
      for(const z of [za+1.976,zb-2.31]){
        w.box(x,1.07,z,.594,4.813,.625,0x706e63)
        for(const d of [-1,1])w.box(x+d*.292,1.07,z,.038,4.8,.67,0x95948a)
        w.block(x,z,.635,.67)
      }
    }
    w.box(cx,(top+base)/2,cz,width-.54,top-base,dep-.54,'glass')
    w.box(cx,base-.073,cz,width+.314,.251,dep+.314,'light')
    w.box(cx,base-.228,cz,width-2.32,.095,dep-1.931,0x574f47)
    for(let k=0;k<19;k++)w.box(cx,base-.283,za+1.2+k*(dep-2.4)/18,width-2.412,.027,.036,0x393734)
    w.box(cx,top+.042,cz,width+.173,.142,dep+.162,'light')
    if(a===59){
      w.box(cx,top+1.038,cz,width-2.34,2.064,dep-2.3,0x384f50)
      w.box(cx,top+2.161,cz,width+.516,.148,dep+.762,0x969584)
      for(let j=0;j<=13;j++)w.box(a+1.2+j*(width-2.4)/13,top+1,za+1.126,.062,2.09,.077,'iron')
    }
    for(const side of [0,1,2,3]){
      const L=side<2?width:dep,s=side%2?1:-1,n=Math.round(L/.978),step=L/n
      const yaw=side<2?(s>0?0:Math.PI):s*Math.PI/2
      const rows=side===1?12:26,dy=(top-base)/rows
      function piece(u,y,W,H,D,reach,mat){
        const X=side<2?a+u:(s===1?b:a)+s*reach,Z=side<2?(s===1?zb:za)+s*reach:za+u
        if(typeof mat==='number')w.add(modules[mat%47],'fins',X,y,Z,yaw,0,0,W,H,D)
        else w.box(X,y,Z,W,H,D,mat,yaw)
      }
      for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
        const u=(i+.5)*step,y=base+(j+.5)*dy,t=i/(n-1),r=j/(rows-1)
        // The two solids have different perforation masks. The openings end
        // abruptly in staggered groups and keep the high edges of the east wing intact.
        const noise=Math.sin(i*31+j*37)*.034+Math.sin(i*3.17+j*1.634)*.043
        const wedge=a===59
          ? t>.41+r*.226+noise+.073*Math.cos(j/2)&&t<.952&&r<.84+noise&&r>.08+noise
          : ((t>.068&&t<.708-.48*r+noise&&r<.706+noise&&r>.052+noise)||
             (t>.719+r*.215+noise&&t<.976&&r<.53+noise&&r>.05))
        const open=side===0?wedge:(side!==1&&j>1&&j<rows-4&&i>1&&i<n-2&&Math.sin(t*4.6+r*.97+side)>.24)
        const id=i*57+j*19+a+side
        if(!open){
          piece(u,y,step-.007,dy-.007,.268,.046,id)
          continue
        }
        const q=.5+.5*Math.sin(i*.37+j*.179),reach=.373+.222*q
        const web=step*(.23+.228*q)
        piece(u+(step-web)*.5,y,web-.006,dy-.009,.348,.08,id)
        piece(u,y+.34*dy,step-.012,.312*dy,reach+.284,reach*.5,'light')
        // A bevel and pale end are particularly conspicuous at the corner.
        piece(u+step*.299,y,step*.194,dy-.013,reach,.152+reach*.5,'light')
        piece(u+step*.296,y-.016,step*.206,.298,reach*.194,.16+reach*.92,id+4)
      }
    }
  }
  corner(w);passage(w)
  for(const h of [9.76,13.763]){
    w.box(88.5,h,32.52,9.38,.17,2.084,'iron')
    for(const t of [0,1])w.box(88.5,h+1.06,31.549+1.98*t,9.36,.052,.043,0x83857a)
    for(let j=0;j<74;j++)w.box(83.935+j*.125,h+.536,31.549,.017,1.056,.021,'iron')
  }
  sign(w,'IL-PARLAMENT TA’ MALTA',75,2.28,23.776,5.54,.421,Math.PI)
  // The bastion facing the gap between Parliament's wings.
  const ring=[[65.8,74.6],[59.7,112.5],[92.9,133.4],[110.4,125.1],[127.9,114.7],[104.2,56],[65.8,74.6]]
  for(let i=1;i<ring.length;i++){
    const [x,z]=ring[i-1],[a,b]=ring[i]
    w.wall(x,z,a,b,-2,19,2.7,'dark');w.wall(x,z,a,b,16.2,.35,3.4,'light')
    w.wall(x,z,a,b,16.6,1.42,2.9,'rough');w.wall(x,z,a,b,18,.22,3.2,'stone')
    w.fence(x,z,a,b,2.7)
  }
  for(let i=0;i<8;i++)w.box(76+i*4,13,70-i*1.85,1.15,1.94,.65,shadow,.451)
  w.box(87,15,87,37,6,35,'stone')
}
// The Merchants Street return is built once, in merchantsStone.js.
function castille(w){
  buildAuberge(w);standards(w)
  blade(w,152.54,144.3,30.51,5.46)
}
function lamp(w,x,z){
  const y=ground(x,z)
  w.cyl(x,y+.15,z,.21,.26,.32,'iron')
  w.cyl(x,y+.68,z,.1,.16,.93,'iron')
  w.cyl(x,y+2.45,z,.049,.094,2.82,'iron')
  for(const h of [1.05,1.22,3.63,3.85])w.cyl(x,y+h,z,.127,.125,.093,'iron')
  w.cyl(x,y+3.98,z,.27,.075,.24,'iron',6)
  w.cyl(x,y+4.42,z,.343,.25,.69,0xe9dcb1,6)
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3
    w.cyl(x+.296*Math.sin(a),y+4.42,z+.296*Math.cos(a),.028,.024,.71,'iron',5,-.13*Math.sin(a),.13*Math.cos(a))
  }
  w.cyl(x,y+4.79,z,.427,.385,.082,'iron',6)
  w.cyl(x,y+4.99,z,.065,.424,.32,'iron',6);w.ball(x,y+5.21,z,.075,.123,.075,'iron')
  w.block(x,z,.34,.34)
}
function seat(w,x,z,ry){
  const y=ground(x,z)
  const box=(u,h,d,a,b,c,m)=>w.box(x+Math.cos(ry)*u+Math.sin(ry)*d,y+h,z-Math.sin(ry)*u+Math.cos(ry)*d,a,b,c,m,ry)
  for(const s of [-1,1]){
    box(.73*s,.2,0,.09,.41,.36,'iron')
    box(.73*s,.66,.26,.07,.65,.052,'iron')
    box(.73*s,.61,0,.06,.073,.52,'iron')
  }
  for(let j=0;j<4;j++)box(0,.43,.138*j-.202,2.03,.074,.129,'wood')
  for(let j=0;j<3;j++)box(0,.58+j*.153,.259,2.03,.13,.076,'wood')
  w.block(x,z,2.01,.56,ry)
}
export function buildStreet(w){
  peninsulaFloor(w)
  // Fine longitudinal bands pick up the scored limestone of the pedestrian axis.
  for(const s of [-1,1]){
    const z=1+s*4.52
    floor(w,40,337,z-.12,z+.12,'dark',.016,1)
    floor(w,40,337,z+.16,z+.23,'light',.019,1)
  }
  for(const x of [56,75,94,114,134,154]){
    for(const s of [-1,1]){
      const z=1+s*4.94
      if(s===1 && x>120)continue
      lamp(w,x,z)
      if(x<116 && s===1)seat(w,x+4,z,0)
    }
  }
  for(const [x,z] of [[159.9,23],[159.8,51],[158.9,73],[151.1,92],[131,124],[135,157],[150,181],[174,187],[161,222],[175,229]])lamp(w,x,z)
  for(let x=137;x<165;x+=3.8){
    if(Math.abs(x-147)<2.8)continue
    const z=178,y=ground(x,z)
    w.cyl(x,y+.39,z,.115,.169,.8,'iron');w.ball(x,y+.78,z,.132,.12,.132,'iron')
    w.cyl(x,y+.604,z,.124,.146,.047,gold);w.block(x,z,.26,.26)
  }
  for(let i=0;i<14;i++){
    const x=55+5*i,z=8.78,y=ground(x,z)
    w.cyl(x,y+.263,z,.147,.153,.61,0xb5ac95,18)
    w.cyl(x,y+.539,z,.149,.146,.057,'iron',18)
    w.block(x,z,.27,.27,0,.568)
  }
  // Narrow grate on South Street and a low return along the theatre.
  floor(w,163.162,163.27,7.4,71.7,0x473f37,.015,.4)
  for(let z=7.51;z<71.6;z+=.176)w.box(163.214,ground(163.214,z)+.023,z,.098,.011,.019,0x807565)
  for(let j=0;j<52;j++){
    const z=8.39+1.206*j
    w.box(160.088,ground(160.088,z)+.038,z,.198,.132,1.2,'stone',0,0,-.063)
  }
  parliament(w);opera(w);castille(w);buildSquare(w,lamp,seat)
}
