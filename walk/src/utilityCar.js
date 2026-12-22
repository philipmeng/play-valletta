import * as T from 'three'
import {surfaces} from './parked.js'
import {westWall} from './nicholasPlan.js'

// Short utility wagon in the foreground of Panek's 14 May 2025 view.
// The square tail, glazed side, flares, sill and carrier are visible.
// The unseen nose and opposite side are reconstructed without badges.
const pair=[-1,1],V=(...v)=>new T.Vector3(...v)
const {PI,sin,cos}=Math
const black=0x17191b,iron=0x282b2b,tyre=0x222326,trim=0x363837,steel=0x767a77
const axle=[-1.19,1.172],track=.738

export function utilityCar(w){
  // Leave the wheel flare clear of the projecting stone window sill.
  const z=44.55,x=westWall(z)+1.165,yaw=-Math.atan2(1,.04025)
  const street=(a,b)=>w.ground(x+cos(yaw)*a+sin(yaw)*b,z-sin(yaw)*a+cos(yaw)*b)
  const [body,glass,shadow]=surfaces(w,0xeee8d6)
  const [[rl,rr],[fl,fr]]=axle.map(u=>pair.map(s=>street(u,s*track)))
  const pitch=Math.atan2(fl+fr-rl-rr,2*(axle[1]-axle[0]))
  const roll=-Math.atan2(rr+fr-rl-fl,4*track)
  const y=(rl+rr+fl+fr)/4-(axle[0]+axle[1])*.5*sin(pitch)
  const transform=new T.Matrix4().makeRotationFromEuler(new T.Euler(roll,0,pitch,'YXZ'))
  const draw=(g,m)=>w.mesh(g.applyMatrix4(transform),m,x,y,z,yaw)
  const box=(m,u,h,d,b,v,t,a=0,r=0)=>{
    const g=new T.BoxGeometry(b,v,t)
    if(a)g.rotateZ(a)
    if(r)g.rotateX(r)
    draw(g.translate(u,h,d),m)
  }
  const rod=(m,a,b,r,n=7)=>{
    const p=V(...a),q=V(...b),dir=q.clone().sub(p),c=p.lerp(q,.5)
    const g=new T.CylinderGeometry(r,r,dir.length(),n,1,true)
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.normalize()))
    draw(g.translate(c.x,c.y,c.z),m)
  }
  const panel=(m,rows)=>{
    const n=rows[0].length,idx=[],g=new T.BufferGeometry()
    for(let i=1;i<rows.length;i++)for(let j=1;j<n;j++){
      const k=i*n+j
      idx.push(k-n-1,k-n,k,k-n-1,k,k-1)
    }
    g.setAttribute('position',new T.Float32BufferAttribute(rows.flat(2),3))
    g.setIndex(idx);g.computeVertexNormals();draw(g,m)
  }
  const contact=(a,b,l,d)=>{
    const g=new T.PlaneGeometry(l,d,14,8).rotateX(-PI/2),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const u=a+p.getX(i),v=b+p.getZ(i)
      p.setXYZ(i,u,street(u,v)-y+.017,v)
    }
    w.mesh(g,shadow,x,y,z,yaw)
  }
  contact(0,0,4.88,2.351)
  w.block(x,z,3.973,1.851,yaw)

  // Radius-edged wings and an unbroken swage line along each side.
  const wing=[[-.581,.456],[-.556,.533],[-.477,.782],[-.424,.853],[-.356,.895],[-.256,.915],
    [.256,.915],[.356,.895],[.424,.853],[.477,.782],[.556,.533],[.581,.456]]
  box(black,0,.434,0,3.862,.226,1.164)
  box(iron,-.02,.719,0,3.731,.497,1.138)
  box(body,-.004,1.021,0,3.762,.209,1.639)
  const cabin=new T.BoxGeometry(2.568,.716,1.544)
  const frame=cabin.attributes.position
  for(let j=0;j<frame.count;j++){
    if(frame.getX(j)>0)frame.setX(j,frame.getY(j)>0?1.05:1.302)
  }
  cabin.computeVertexNormals()
  draw(cabin.translate(-.606,1.481,0),body)
  for(const s of pair){
    const profile=[[-1.876,.456],...axle.flatMap(a=>wing.map(([u,v])=>[a+u,v])),[1.867,.456]]
    panel(body,profile.map(([u,h])=>[[u,h,.795*s],[u,.937,.813*s],[u,1.035,.829*s],
      [u,1.08,.826*s],[u,1.128,.793*s],[u,1.15,.764*s]]))
    box(body,-.585,1.154,.777*s,2.579,.053,.062)
    box(steel,-.59,1.178,.794*s,2.576,.012,.015)
    for(const [j,a] of axle.entries()){
      const inside=wing.map(([u,v])=>[a+u,v-.026,.57*s])
      panel(black,inside.map(([u,v,d],i)=>[[u,.426,d],[u,v,d],[u,v+.012,.898*s]]))
      panel(trim,wing.map(([u,v])=>{
        const k=Math.abs(u)>.47?Math.sign(u):u/.58
        return [[a+u+.042*k,v+.068,.811*s],[a+u+.041*k,v+.064,.857*s],
          [a+u+.027*k,v+.053,.893*s],[a+u+.018*k,v+.023,.92*s],
          [a+u,v-.008,.922*s],[a+u,v-.029,.896*s],[a+u,v-.032,.836*s]]
      }))
      box(black,a-.537,.347,s*.741,.039,.329,.297,.113)
      box(iron,a-.535,.471,s*.735,.055,.05,.323)
      // Actual contacts are corrected individually because of the bend
      // in the street grade just beneath the middle of the wagon.
      const shoulder=Math.max(...[-.106,0,.106].map(c=>
        street(a,s*track+c)-street(a,s*track)+c*sin(roll)))
      const h=.402+street(a,s*track)-y-a*sin(pitch)+s*track*sin(roll)+shoulder
      const wheel=(m,r,d,v,n=24)=>{
        draw(new T.CylinderGeometry(r,r,v,n).rotateX(PI/2).translate(a,h,s*d),m)
      }
      const bead=(r,t,d,m)=>{
        draw(new T.TorusGeometry(r,t,6,28).translate(a,h,s*d),m)
      }
      contact(a,s*track,.782,.477)
      wheel(tyre,.382,track,.199)
      for(const d of [.649,.832])bead(.344,.042,d,tyre)
      wheel(tyre,.353,.84,.034);bead(.331,.009,.86,0x303032)
      for(let i=0;i<30;i++){
        const v=i*PI/15+.03*j
        box(0x2b2b2b,a+.379*cos(v),h+.379*sin(v),s*.748,.027,.058,.217,v,i%2?.102:-.102)
      }
      wheel(black,.244,.861,.018);bead(.225,.012,.874,trim)
      wheel(iron,.203,.874,.012)
      wheel(black,.148,.881,.025)
      for(let k=0;k<10;k++){
        const v=k*PI/5
        box(0x101113,a+.176*cos(v),h+.176*sin(v),s*.884,.044,.053,.012,v)
        if(k%2===0)draw(new T.CylinderGeometry(.014,.015,.027,6).rotateX(PI/2)
          .translate(a+.081*cos(v),h+.081*sin(v),s*.905),steel)
      }
      wheel(trim,.062,.902,.052,12)
    }
    // Raised step is carried by two steel outriggers below each door.
    box(black,-.015,.441,s*.794,1.338,.06,.079)
    for(const a of [-.463,.428])box(black,a,.302,s*.737,.069,.063,.365)
    box(iron,-.019,.315,s*.86,1.244,.053,.184)
    box(steel,-.019,.338,s*.953,1.206,.015,.011)
    for(const t of [.813,.855,.897])box(black,-.019,.349,s*t,1.187,.011,.025)
  }

  // The cream hard top has a rolled gutter. The rear quarter glass has
  // an external black rubber frame, with a fine diagonal security screen.
  const roof=[[-.805,1.816],[-.791,1.891],[-.757,1.946],[-.684,1.978],[-.511,1.994],
    [0,2.004],[.511,1.994],[.684,1.978],[.757,1.946],[.791,1.891],[.805,1.816]]
  panel(body,[-1.911,-1.857,.393,.464].map(a=>roof.map(([v,h])=>[a,h,v])))
  for(const a of [-1.907,.461])panel(body,roof.map(([v,h])=>[[a,1.808,v],[a,h,v]]))
  const shade=glass.clone()
  shade.name='Tinted utility glass'
  if(shade.isShaderMaterial)shade.fragmentShader=shade.fragmentShader.replace('vec3(.28,.38,.46)','vec3(.05,.069,.081)').replace('vec3(.009,.017,.021)','vec3(.004,.005,.006)')
  const pane=(m,a,h,d,b,v,r,tilt=0)=>{
    const path=new T.Shape()
    const u=b/2,t=v/2
    path.moveTo(-u+r,-t);path.lineTo(u-r,-t)
    path.quadraticCurveTo(u,-t,u,-t+r);path.lineTo(u-tilt,t-r)
    path.quadraticCurveTo(u-tilt,t,u-tilt-r,t);path.lineTo(-u+r,t)
    path.quadraticCurveTo(-u,t,-u,t-r);path.lineTo(-u,-t+r)
    path.quadraticCurveTo(-u,-t,-u+r,-t)
    const g=new T.ShapeGeometry(path,5)
    if(d<0)g.rotateY(PI).scale(-1,1,1)
    draw(g.translate(a,h,d),m)
  }
  for(const s of pair){
    box(steel,-.717,1.812,s*.802,2.389,.023,.036)
    box(body,-.716,1.828,s*.798,2.387,.027,.043)
    for(const [a,b,r,t] of [[-1.145,1.267,.086,0],[.126,.968,.061,.199]]){
      pane(black,a,1.489,s*.782,b,.592,r,t)
      pane(a<0?shade:glass,a,1.489,s*.788,b-.052,.536,r-.012,t)
    }
    // Narrow crossed wires clipped against the rear glass.
    for(const sign of pair)for(let i=-13;i<=13;i++){
      const k=i*.061,l=Math.max(-.566,k-.239),r=Math.min(.566,k+.239)
      if(r-l>.038)rod(iron,[-1.145+l,1.489+sign*(l-k),s*.791],[-1.145+r,1.489+sign*(r-k),s*.791],.0028,4)
    }
    box(trim,-.423,1.47,s*.777,.011,.683,.016)
    for(const a of [-.421,.648]){
      rod(iron,[a,.479,s*.799],[a,1.042,s*.831],.006)
      rod(iron,[a,1.042,s*.831],[a,1.15,s*.778],.006)
    }
    box(black,-.262,.968,s*.831,.297,.083,.027)
    box(iron,-.265,.97,s*.854,.233,.034,.035)
    for(const h of [.605,1.019]){
      box(body,.646,h,s*.834,.138,.073,.021)
      box(steel,.646,h,s*.852,.023,.082,.023)
    }
    for(const a of [-1.853,-1.262,-.67,-.079,.363]){
      box(black,a,1.857,s*.806,.117,.078,.055)
      rod(black,[a,1.863,s*.818],[a,2.064,s*.732],.024)
      box(black,a,2.033,0,.053,.048,1.528)
      box(iron,a,2.123,s*.748,.069,.149,.039,-.096)
    }
    for(const h of [2.063,2.199])rod(black,[-1.878,h,s*.742],[.405,h,s*.742],.023,8)
    rod(iron,[-1.886,2.199,s*.739],[-1.105,2.199,s*.739],.025)
    rod(iron,[.597,1.311,s*.77],[.553,1.336,s*.952],.023)
    box(black,.554,1.414,s*.965,.069,.179,.143)
    box(glass,.516,1.414,s*.965,.007,.146,.116)
  }
  for(const a of [-1.871,.399])box(black,a,2.199,0,.035,.042,1.481)
  for(let i=-4;i<=4;i++)box(iron,-.739,2.061,i*.149,2.247,.022,.024)

  // Sloping windscreen, wipers and bonnet crown. Match both corners
  // of the windscreen to the straight upper limbs of the front doors.
  const angle=Math.atan2(.258,.678)
  box(body,.578,1.487,0,.104,.739,1.567,angle)
  box(black,.633,1.501,0,.033,.672,1.506,angle)
  box(glass,.651,1.507,0,.011,.613,1.438,angle)
  for(const s of pair){
    rod(black,[.801,1.212,s*.433],[.753,1.293,s*.058],.011)
    rod(black,[.784,1.249,s*.51],[.739,1.336,s*.016],.012)
    box(body,1.308,1.129,s*.677,1.152,.069,.232,-.016)
    box(black,1.723,1.038,s*.827,.072,.158,.033)
    box(steel,1.717,1.051,s*.849,.037,.087,.021)
    box(0xcd7e28,1.086,1.021,s*.829,.142,.058,.021)
  }
  box(body,1.284,1.153,0,1.168,.14,1.088,-.031)
  box(iron,1.809,.767,0,.174,.552,1.597)
  box(black,1.904,.852,0,.043,.479,.833)
  for(let j=-4;j<=4;j++)box(trim,1.937,.856+.046*j,0,.024,.016,.797)
  box(body,1.899,1.122,0,.092,.099,1.634)
  box(black,1.905,.497,0,.198,.151,1.776)
  box(black,-1.912,.495,0,.157,.143,1.751)
  box(body,-1.881,1.142,0,.067,1.331,1.541)
  box(black,-1.919,1.476,0,.025,.591,1.133)
  box(shade,-1.934,1.481,0,.008,.529,1.069)
  for(const s of pair){
    box(iron,-1.919,1.109,s*.583,.016,1.369,.016)
    for(const [a,b,d,r,m] of [[1.912,.879,.595,.165,black],[1.931,.879,.595,.132,steel],
      [1.946,.879,.595,.114,0xdadad1],[1.954,.881,.595,.079,0xf0efe7],
      [1.926,.651,.613,.052,0xf4e6cb],[1.927,1.047,.752,.044,0xd78b33],
      [-1.931,.734,.703,.069,0xb22023],[-1.932,.901,.703,.062,0xce7421],[-1.933,.606,.705,.044,0xbebdb6]]){
      draw(new T.CylinderGeometry(r,r,.026,18).rotateZ(PI/2).translate(a,b,d*s),m)
    }
    const a=s<0?-1.942:2.014,h=s<0?.82:.497
    box(black,a,h,0,.028,.141,.549)
    box(0xeeeade,a+s*.015,h,0,.013,.111,.514)
    box(0x264282,a+s*.025,h,s*.234,.007,.109,.042)
  }
}
