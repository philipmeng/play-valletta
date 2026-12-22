import * as T from 'three'
import {ground} from './route.js'

// Positions and alignments adapted from the Malta OSM extract. Heights, surface
// materials and public art are stylised. The playable path crosses both streets.
export function buildSquare(w,lamp,seat){
  const dark=0x363f3c,bronze=0x495448,trim=0xd9c6a2
  const line=[[61.4,158.9],[72.6,150.4],[80.8,162.8],[103.7,189.8],[104.9,191.6],[108.7,196.7],[121.3,212.6],[139.4,235.6]]
  for(let i=1;i<line.length;i++){
    const [x,z]=line[i-1],[u,v]=line[i]
    w.wall(x,z,u,v,4.75,2.14,1.12,'stone')
    w.wall(x,z,u,v,6.89,.17,1.28,'light')
    w.wall(x,z,u,v,6.52,.08,1.17,'dark')
    w.fence(x,z,u,v,1.1)
  }
  function inlay(points,width,mat,lift){
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[u,v]=points[i]
      const len=Math.hypot(u-x,v-z),a=-Math.atan2(v-z,u-x)
      const g=new T.PlaneGeometry(len+.072,width,Math.ceil(len),Math.ceil(width))
      g.rotateX(-Math.PI/2);g.rotateY(a);g.translate((x+u)/2,0,(z+v)/2)
      const p=g.attributes.position
      for(let j=0;j<p.count;j++)p.setY(j,ground(p.getX(j),p.getZ(j))+lift)
      g.computeVertexNormals();w.mesh(g,mat)
    }
  }
  const streets=[
    [[77.5,143.9],[91.9,159.3],[113,184.3],[119.5,182.7],[125.8,177.1],[130.8,174.5],[147.2,174.6],[165.3,176.2]],
    [[118.9,192.4],[129.1,205],[146.4,205.9],[168.3,205.6],[197.4,204.8]],
    [[109.4,194.7],[113,190.6],[115,182],[119.5,182.7],[122.4,187.7],[118.9,192.4],[113,190.6]]]
  for(const path of streets){
    inlay(path,5.83,0x93816a,.008)
    inlay(path,5.51,'street',.019)
  }
  for(const x of [145.35,146.31,147.27,148.23,149.19]){
    w.box(x,6.024,174.65,.48,.015,4.67,0xf0e6cd)
  }
  for(const z of [203.84,204.8,205.76,206.72,207.68]){
    w.box(167.42,6.024,z,4.1,.015,.47,0xefe4ca)
  }
  for(const [x,z] of [[107,173],[124,153],[109,144.6],[126.3,195],[134.1,212],[160.4,211]])lamp(w,x,z)
  for(const [x,z,a] of [[115,160,-.83],[121,167,-.83],[132,157,1.51],[131.9,138.2,1.97],[133,181,.12],[141,196,0],[145,196,0],[131,209,.05]])seat(w,x,z,a)
  // The small circular water feature, west of the Auberge (way 1227344353).
  {
    const x=126.96,z=142.42,y=ground(x,z)
    w.cyl(x,y+.197,z,2.497,2.996,.467,'light',72)
    w.cyl(x,y+.413,z,2.431,2.511,.127,'stone',64)
    w.cyl(x,y+.456,z,2.24,2.24,.06,0x628b83,64)
    for(let j=0;j<28;j++){
      const a=j*2*Math.PI/28
      w.box(x+2.37*Math.cos(a),y+.483,z+2.37*Math.sin(a),.32,.136,.529,'light',-a)
    }
    w.block(x,z,4.944,4.944)
    const rim=new T.RingGeometry(2.866,3.68,72,3)
    rim.rotateX(-Math.PI/2)
    const p=rim.attributes.position
    for(let i=0;i<p.count;i++)p.setY(i,ground(x+p.getX(i),z+p.getZ(i))-y+.019)
    rim.computeVertexNormals();w.mesh(rim,'light',x,y,z)
    inlay([[110.36,141.2],[123.38,142.16]],.93,'light',.017)
    inlay([[130.5,142.68],[146.55,143.876]],.93,'light',.017)
    // A narrow continuous stream carries highlights underneath the spray.
    const water=new T.MeshStandardMaterial({color:0xafc5bd,roughness:.175,
      transparent:true,opacity:.48,depthWrite:false,emissive:0x263c43})
    for(let j=1;j<=8;j++){
      const a=j*Math.PI/4,pts=[]
      for(let k=0;k<=20;k++){
        const t=k/20,r=1.46*(1-.88*t)
        pts.push(new T.Vector3(r*Math.sin(a),3*t*(1-t),r*Math.cos(a)))
      }
      w.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),23,.013,5,false),water,x,y+.48,z)
    }
    const glow=document.createElement('canvas');glow.width=glow.height=32
    const ctx=glow.getContext('2d'),g=ctx.createRadialGradient(13,11,1,16,16,15)
    g.addColorStop(0,'#ffffffe8');g.addColorStop(.41,'#e3fafbb2');g.addColorStop(1,'#c6e4ee00')
    ctx.fillStyle=g;ctx.fillRect(0,0,32,32)
    const pos=new Float32Array(9*26*3),geo=new T.BufferGeometry()
    const attr=new T.BufferAttribute(pos,3)
    geo.setAttribute('position',attr)
    const jets=new T.Points(geo,new T.PointsMaterial({map:new T.CanvasTexture(glow),size:.079,color:0xd4f4f7,transparent:true,opacity:.84,depthWrite:false}))
    jets.position.set(x,y+.48,z);jets.frustumCulled=false;w.scene.add(jets)
    w.tick(t=>{
      jets.visible=Math.hypot(w.camera.position.x-x,w.camera.position.z-z)<115
      if(!jets.visible)return
      for(let i=0;i<9;i++)for(let j=0;j<26;j++){
        const a=i*.785398,r=(i?1.46:0),k=(j/26+t*.91+.2*i)%1
        const h=i?.75:1.8
        const d=r*(1-.88*k)+Math.sin(j*2.78+i)*.033
        attr.setXYZ(i*26+j,d*Math.sin(a),4*k*(1-k)*h,d*Math.cos(a))
      }
      attr.needsUpdate=true
    })
  }
  // A loose marble loop marks the 2015 summit memorial (node 8500311660).
  {
    const x=139.4,z=163.3
    w.box(x,6.08,z,2.43,.16,2.26,'dark',.15)
    w.box(x,6.225,z,2.09,.19,2.01,'light',.15)
    const knot=new T.TorusKnotGeometry(.66,.181,118,11,2,3).scale(.93,1.08,.96)
    w.mesh(knot,0xfff8ef,x,7.56,z,.81,.18,.39)
    w.block(x,z,2.43,2.26,.15)
  }
  // Bronze silhouettes on local limestone plinths indicate the other memorials.
  for(const [x,z,h,a] of [[102,143.8,1.44,.8],[122.1,162.1,1.38,.63],[149,186.3,1.63,-.4],[135.3,186.7,1.19,-.63]]){
    const y=ground(x,z)
    for(const [level,dim,height,m] of [[.095,2.39,.19,'dark'],[.26,2.06,.14,'light'],[.4,1.72,.14,'dark'],[h/2+.42,1.37,h,'stone'],[h+.46,1.56,.14,'light']]){
      w.box(x,y+level,z,dim,height,dim,m,a)
    }
    const H=y+h+.54
    w.box(x+.693*Math.sin(a),H-.72,z+.693*Math.cos(a),.81,.62,.05,dark,a)
    w.block(x,z,2.39,2.39,a)
    w.cyl(x,H+1.22,z,.368,.307,.832,bronze,9)
    w.cyl(x,H+1.68,z,.143,.26,.191,dark,9)
    w.ball(x,H+1.876,z,.165,.21,.17,bronze,11)
    for(const s of [-1,1]){
      w.cyl(x+s*.159,H+.461,z+s*.08,.164,.116,.99,bronze,9)
      w.cyl(x+s*.344,H+1.29,z,.106,.068,.721,dark,8,s*.127)
      w.ball(x+s*.159,H+.086,z+.082+s*.08,.136,.086,.207,dark,8)
    }
  }
  // Warm-toned stone and metal tree surrounds define pedestrian space.
  for(const [x,z] of [[138,216],[134,214.7],[121,179],[106,166],[114,151],[112,147]]){
    const y=ground(x,z)
    w.cyl(x,y+.42,z,.57,.43,.84,0xae7654,12)
    w.cyl(x,y+.84,z,.61,.61,.12,0xc2845c,12)
    w.cyl(x,y+.913,z,.52,.52,.05,0x564439,12)
    for(let i=0;i<24;i++){
      const a=i*2.399
      w.ball(x+Math.sin(a)*.41,y+.964+(i%4)*.068,z+Math.cos(a)*.41,.22,.21,.23,i%3?0x596839:0x698047,6)
      if(i%3===0)w.ball(x+Math.sin(a)*.46,y+1.23+(i%5)*.029,z+Math.cos(a)*.46,.112,.097,.12,i%2?0xdb4b41:0xe47e69,6)
    }
    w.block(x,z,1.16,1.16)
  }
}
