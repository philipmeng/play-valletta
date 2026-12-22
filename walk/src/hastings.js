import * as T from 'three'
import {sprigs} from './gardens.js'
import {surface} from './storefront.js'

// Hastings, St Michael's Bastion and St John's Curtain, metres.
// Centre lines and street furniture © OpenStreetMap contributors, ODbL.
// The older City Gate scene starts beyond the southern cut at z = −143.
const main=[[64.35,-157.79],[61.83,-159.53],[69.36,-179.01],[87.93,-281.98],[97.13,-299.19],[95.67,-306.87],[92.47,-309.77],[72.3,-314.23],[74.67,-324.28]]
const lines=[
  [3.66,main],[3.81,[[74.67,-324.28],[106.79,-316.4]]],
  [3.46,[[61.83,-159.53],[56.26,-163.34],[44.08,-143.47]]],
  [3.16,[[30.95,-143.6],[46.65,-169.44],[56.26,-163.34]]],
  [3.8,[[72.3,-314.23],[65.59,-291.02],[60.7,-292.34],[54.16,-325.16],[52.18,-350.13],[59.16,-351.06],[79.63,-350.05]]],
  [2.94,[[59.16,-351.06],[74.67,-324.28],[79.63,-350.05]]],
  [3.29,[[54.16,-325.16],[74.67,-324.28]]],[2.57,[[52.18,-350.13],[48.59,-354.3]]],
  [2.31,[[78.03,-227.06],[82.9,-226.77]]],[2.46,[[85.57,-321.6],[88.02,-348.55]]]
]
const {PI,sin,cos,hypot,atan2}=Math,tau=2*PI
const iron=0x303635,white='light',stone='stone',tufa=0x8a4c37
const axes=(front,x,z,r)=>front([x,z],[x+cos(r),z+sin(r)])
const nudge=(x,z,r,d)=>[x+d*cos(r),z+d*sin(r)]
function rotate(w,x,y,z,points,material,n=24){
  const g=new T.LatheGeometry(points.map(([r,h])=>new T.Vector2(r,h)),n)
  w.mesh(g,material,x,y,z)
}
function branch(w,a,b,r,R,m){
  const [x,y,z]=a,dx=b[0]-x,dy=b[1]-y,dz=b[2]-z,l=hypot(dx,dy,dz)
  w.cyl(x+dx*.5,y+dy*.5,z+dz*.5,R,r,l,m,6,-Math.asin(dx/l),atan2(dz,dy))
}
function strip(w,f,start,end,width,offset,lift,m){
  const count=Math.ceil((end-start)/1.32),p=[],idx=[]
  for(let i=0;i<=count;i++){
    const u=start+(end-start)*i/count
    for(const s of [-1,1]){
      const [x,z]=f.at(u,offset+s*width*.5)
      p.push(x-f.at(0)[0],w.ground(x,z)+lift,z-f.at(0)[1])
    }
    const j=i*2
    if(i)idx.push(j-2,j-1,j,j,j-1,j+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex(idx);g.computeVertexNormals();w.mesh(g,m,f.at(0)[0],0,f.at(0)[1])
}
function walkways(w,front){
  for(const [j,[width,points]] of lines.entries()){
    for(let k=1;k<points.length;k++){
      const f=front(points[k-1],points[k]),h=.034+j*.00186+k*.00076
      const l=k===1?0:-.45,r=f.L+(k===points.length-1?0:.45)
      strip(w,f,l,r,width,0,h,'paving')
      for(const s of [-1,1]){
        strip(w,f,l,r,.216,s*(width*.5-.096),h+.005,white)
        strip(w,f,l,r,.044,s*(width*.5-.235),h+.006,0x908678)
      }
    }
  }
  // OSM maps a single axial walk at the circular fountain. Widen the
  // paving here so both flanks remain passable beside the stone pool.
  for(const [x,z,r] of [[83.01,-244.66,5.71],[74.67,-324.28,6.39],[64.35,-157.79,2.18],[106.79,-316.4,3.27]]){
    const g=new T.CircleGeometry(r,32).rotateX(-PI/2),p=g.attributes.position
    for(let i=0;i<p.count;i++)p.setY(i,w.ground(x+p.getX(i),z+p.getZ(i))+.064)
    g.computeVertexNormals();w.mesh(g,'paving',x,0,z)
  }
}
function makeIron(){
  let map
  if(typeof document!=='undefined'){
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=512
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='#28312e'
    for(let i=0;i<12;i++){
      const x=(i+.5)*512/12
      ctx.fillRect(x-3,18,6,494)
      ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+9,27);ctx.lineTo(x,22);ctx.lineTo(x-9,27);ctx.closePath();ctx.fill()
      for(const y of [57,449])ctx.fillRect(x-6,y,12,15)
    }
    for(const y of [59,454,500])ctx.fillRect(0,y,512,9)
    map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;map.wrapS=T.RepeatWrapping
  }
  return new T.MeshLambertMaterial({map,alphaTest:.39,side:T.DoubleSide})
}
function railing(f,mat,y,l,h,slope=0){
  const g=new T.PlaneGeometry(l,h),p=g.attributes.position,uv=g.attributes.uv,n=Math.max(1,Math.round(l/1.85))
  for(let j=0;j<4;j++){uv.setX(j,uv.getX(j)*n);p.setY(j,p.getY(j)+p.getX(j)*slope)}
  g.computeVertexNormals();f.solid(l/2,y+h*.5,0,g,mat)
}
function longWalls(w,front,rail){
  const bulwarks=[
    [[11.09,-143.67],[42.57,-193.53],[43.48,-174.16],[64.87,-170.68],[62.68,-193.79],[58.58,-193.98],
      [81.25,-282.18],[91.71,-296.18],[94.51,-301.76],[92.82,-305.82],[73.81,-309.23],[68.67,-286.12],[67.72,-281.34],
      [61.12,-283.38],[57.75,-285.8],[56.34,-288.96],[49.86,-351.56]],
    [[52.09,-353.38],[86.38,-350.82],[98.81,-349.35],[96.1,-333.34]]]
  const roadside=[[[53.92,-143.68],[62.69,-155.96]],[[65.97,-159.64],[74.57,-168.09],[104.18,-169.21],
    [97.3,-263.07],[104.34,-304.95],[105.11,-313.19]],[[106.69,-319.69],[110.12,-325.16],[109.41,-329.45],[96.1,-333.34]]]
  function run(line,path){
    for(let j=1;j<line.length;j++){
      const frame=front(line[j-1],line[j]),n=Math.ceil(frame.L/(path?5.38:6.8)),t=frame.L/n,thick=path?.459:.86,h=path?.718:1.122
      for(let k=0;k<n;k++){
        const g=frame.slice(t*k,t*(k+1)),y0=g.grade(0),y1=g.grade(t),a=atan2(y1-y0,t),y=(y0+y1)*.5
        const len=hypot(t,y1-y0),b=path?.41:6.55
        g.box(t*.5,y+(h-b)*.5,0,len+.1,b+h,thick,path?stone:'dark',a)
        g.box(t*.5,y+h-.061,0,len+.075,.149,thick+.056,white,a)
        if(path){
          railing(g,rail,y+h,t,1.274,(y1-y0)/t)
          g.box(0,y0+1.006,0,.441,2.271,.486,stone)
          g.box(0,y0+2.169,0,.528,.125,.588,white)
        }else if(j===1&&line===bulwarks[1]){
          for(const d of [0,t*.51])g.column(d,y0+.572,.579,.026,.026,1.108,'iron',6)
          g.box(t*.5,y+1.128,.579,len,.048,.055,'iron',a)
        }
      }
      w.fence(...line[j-1],...line[j],thick)
    }
  }
  for(const b of bulwarks)run(b,false)
  for(const r of roadside)run(r,true)
}
function gate(w,front,x,z,a,d,rail,sign){
  const g=axes(front,x,z,a),y=w.ground(x,z)
  for(const s of [-1,1]){
    const u=s*d
    for(const [h,H,W,m] of [[-.27,.89,.692,stone],[.89,.977,.74,white],[.977,2.374,.559,stone],
      [2.374,2.48,.614,white],[2.48,2.639,.716,'dark'],[2.639,2.704,.576,white]])g.box(u,y+(h+H)*.5,0,W,H-h,W,m)
    g.column(u,y+2.821,0,.164,.128,.235,white,8)
    g.column(u,y+3.016,0,.159,.235,.162,stone,8)
    g.column(u,y+3.137,0,.025,.176,.094,white,8)
    w.block(...g.at(u),.749,.739,g.yaw)
    const leaf=front(g.at(u-s*.262,-.011),g.at(u-s*.213,-d+.225))
    railing(leaf,rail,y+.096,leaf.L,2.21)
    for(const v of [0,leaf.L])leaf.box(v,y+1.24,0,.072,2.38,.069,'iron')
    leaf.box(leaf.L*.5,y+.748,0,leaf.L,.078,.065,'iron')
    w.fence(...leaf.at(0),...leaf.at(leaf.L),.092)
  }
  if(sign)surface(g,['hg-gate',500,750,[179,282,328,282,328,507,179,506]],d,y+.997,.286,.484,.781)
}
function lookout(w,front){
  const x=48.68,z=-355.14,y=w.ground(x,z),r=2.926,a=atan2(-3.53,4.56),g=axes(front,x,z,a)
  rotate(w,x,y,z,[[3.21,-6.1],[3.21,.23],[3.051,.32],[3.051,.397],[2.928,.397],[2.928,3.606],
    [3.108,3.66],[3.125,3.763],[3.00,3.876]],stone,24)
  const arc=[]
  for(let i=0;i<19;i++){
    const t=tau*i/19
    arc.push(g.at(cos(t)*r,sin(t)*r))
  }
  for(let i=0;i<19;i++)w.fence(...arc[i],...arc[(i+1)%19],.17)
  const profile=[]
  for(let i=0;i<=13;i++){
    const p=PI*.5*i/13
    profile.push([3.03*cos(p),3.878+2.114*sin(p)])
  }
  rotate(w,x,y,z,profile,'light',32)
  w.cyl(x,y+6.023,z,.178,.217,.266,'stone',10);w.ball(x,y+6.30,z,.266,.272,.266,'light',9)
  w.block(...g.at(0,r+.52),1.019,1.076,g.yaw)
  for(const h of [.069,.167,.265])g.box(0,y+h,r+.507,.984,.089,1.051,white)
  g.box(0,y+1.522,r+.003,.828,2.389,.058,0x1f2424)
  for(let i=0;i<7;i++)g.box((i-3)*.108,y+1.515,r+.038,.101,2.249,.039,0x61483a)
  for(const h of [.539,2.458])g.box(0,y+h,r+.063,.785,.046,.033,'iron')
  for(const s of [-1,1]){
    g.box(.476*s,y+1.545,r-.009,.108,2.45,.122,white)
    g.box(1.224*s,y+.591,3.324,1.221,1.271,1.131,'stone')
    g.box(1.224*s,y+1.275,3.324,1.249,.102,1.147,white)
    w.block(...g.at(1.224*s,3.324),1.23,1.22,g.yaw)
  }
  for(const theta of [a+PI*.48,a+PI*.92,a+PI*1.37]){
    const f=axes(front,x,z,theta)
    f.box(0,y+1.986,r,.176,.796,.048,0x3c3831)
    for(const s of [-1,1])f.box(s*.157,y+1.986,r,.134,.834,.069,white)
  }
  g.box(0,y+2.814,r-.012,1.086,.171,.157,white)
}

function monuments(w,front){
  // Salvaged base of Ponsonby's Column, beside the Windmill Street gate.
  const p=axes(front,110.67,-321.82,.393),y=p.grade(0)
  for(let i=0;i<3;i++)p.box(0,y+.083+i*.142,0,4.93-.58*i,.166,4.64-.556*i,stone)
  for(const [h,H,W,m] of [[.42,.75,3.37,stone],[.75,.979,3.224,'dark'],[.975,1.068,3.086,white],[1.064,2.456,2.769,stone],
    [2.456,2.65,2.842,white],[2.65,2.773,3.159,stone],[2.773,2.859,3.221,white],[2.859,2.978,2.949,'dark'],[2.978,3.422,2.477,stone]]){
    p.box(0,y+(h+H)*.5,0,W,H-h,W,m)
  }
  p.ball(0,y+3.388,0,.924,.32,.924,white,13)
  surface(p,['hg-plinth',500,750,[168,322,361,329,361,413,164,410]],0,y+1.389,1.396,2.204,.948)
  surface(p,['hg-plinth',500,750,[160,214,369,228,369,259,160,247]],0,y+2.986,1.246,2.429,.414)
  surface(p,['hg-plinth',500,750,[150,248,379,260,383,274,145,261]],0,y+2.861,1.484,2.91,.121)
  w.block(110.67,-321.82,4.761,4.43,p.yaw)
  // Marble marker on the diagonal leading to the northwest spur.
  const h=axes(front,64.15,-330.37,.16),v=h.grade(0)
  h.box(0,v+.071,0,1.427,.159,.704,white)
  h.box(0,v+1.157,0,1.26,2.013,.488,0xc5c2b7)
  surface(h,['hg-havel',500,750,[175,191,262,116,267,550,188,475]],0,v+.151,.25,1.26,2.013)
  const e=front(h.at(.638),h.at(.638,-1))
  surface(e,['hg-havel',500,750,[264,118,337,147,335,524,269,550]],0,v+.151,0,.49,2.013)
  w.block(64.15,-330.37,1.47,.749,h.yaw)
  const a=axes(front,83.78,-226.7,1.717),b=a.grade(0)
  a.box(0,b+.159,0,1.375,.318,.717,stone)
  a.box(0,b+.546,0,1.146,.472,.624,tufa)
  a.box(0,b+.806,0,1.275,.101,.689,tufa)
  a.box(0,b+1.926,0,.81,2.174,.272,tufa)
  surface(a,['hg-cross',500,889,[116,58,357,19,369,727,120,705]],0,b+.842,.142,.805,2.17)
  a.box(-1.169,b+.563,.211,.618,1.129,.281,stone)
  a.box(-1.169,b+1.088,.256,.641,.085,.534,white,0,.673)
  a.box(-1.169,b+1.15,.294,.529,.031,.412,0x484937,0,.673)
  w.block(...a.at(-.439),2.286,.769,a.yaw)
}
function gun(w,front,x,z,angle){
  const f=axes(front,x,z,angle),y=f.grade(0),mat=0x333636
  const grey=0x786957
  for(const s of [-1,1]){
    for(let k=0;k<4;k++){
      f.box(k*.096,y+.517+k*.162,s*.477,2.688-k*.31,.159,.193,grey)
      for(const t of [-1,1])f.box(k*.096+t*(1.205-k*.149),y+.523+k*.162,s*.579,.057,.057,.032,mat)
    }
    for(const j of [-.804,.904]){
      f.box(j,y+.315,0,.179,.17,1.936,grey)
      f.solid(j,y+.288,.711*s,new T.CylinderGeometry(.283,.283,.146,13).rotateX(PI/2),mat)
      f.solid(j,y+.288,.828*s,new T.CylinderGeometry(.125,.125,.11,10).rotateX(PI/2),grey)
    }
  }
  f.box(0,y+.419,0,2.656,.128,.972,grey)
  f.box(-.474,y+.725,0,.725,.493,.54,grey)
  const t=.279,barrel=(u,r1,r2,h,m)=>{
    const g=new T.CylinderGeometry(r1,r2,h,15).rotateZ(t-PI/2)
    f.solid(u*cos(t),y+1.234+u*sin(t),0,g,m)
  }
  barrel(.571,.173,.277,3.498,mat)
  for(const [u,r] of [[-1.131,.308],[-.753,.28],[-.188,.256],[.917,.227],[2.251,.21]])barrel(u,r,r,.082,0x484946)
  barrel(2.317,.136,.136,.012,0x0e1212)
  f.ball(-1.257,y+.88,0,.155,.119,.128,mat,7)
  w.block(...f.at(.363),3.609,1.765,f.yaw)
}
function fountains(w,front){
  const x=83.01,z=-244.66,y=w.ground(x,z)
  rotate(w,x,y,z,[[2.652,-.123],[2.652,.14],[2.527,.187],[2.515,.471],[2.601,.494],[2.61,.567],
    [2.415,.598],[2.372,.55],[2.372,.157]],white,42)
  w.cyl(x,y+.361,z,2.406,2.406,.043,0x4b8c7b,48)
  w.block(x,z,3.568,3.568)
  const locations=[]
  for(let i=0;i<20;i++)locations.push(nudge(x,z,i*tau/20,2.526))
  for(let i=0;i<locations.length;i++)w.fence(...locations[i],...locations[(i+1)%20],.25)
  const foam=new T.MeshLambertMaterial({color:0xb4e3df,opacity:.755,side:T.DoubleSide,transparent:true,depthWrite:false})
  for(let j=0;j<5;j++){
    const r=j===0?0:1.476,[a,b]=nudge(x,z,j*PI*.5,r)
    w.cyl(a,y+.416,b,.046,.074,.153,'iron',7)
    const h=j===0?1.934:.784
    rotate(w,a,y+.436,b,[[.026,0],[.034,h*.696],[.087,h*.934],[.061,h],[0,h+.024]],foam,8)
    for(let i=0;i<3;i++)rotate(w,a,y+.389+i*.005,b,[[.16+i*.18,0],[.184+i*.18,0]],0xafd4bb,20)
  }
  // Paired low bronze basins at the mapped water points. Their surfaces
  // approach ground level, leaving room to circle each from the main path.
  for(const [x,z] of [[65.17,-306.57],[63.72,-298.93]]){
    const a=axes(front,x,z,.229),b=a.grade(0)
    a.box(0,b+.072,0,3.45,.125,4.119,white)
    a.box(0,b+.147,0,2.738,.044,3.454,0x405249)
    a.box(0,b+.178,0,2.435,.041,3.21,0x284440)
    for(let j=0;j<42;j++){
      const rad=1.37+.121*sin(j*4.54),t=tau*j/42
      a.ball(rad*.924*cos(t),b+.23,rad*1.157*sin(t),.257+.103*cos(j),.107+.069*sin(j*1.662),.279,j%2?0x4c584b:0x4c4a3d,5)
    }
    w.block(x,z,3.061,3.815,a.yaw)
  }
}
function landscape(w,front,ran){
  const stem=sprigs(w,ran),bark=0x695039
  function canopy(x,z,H,R,pine=false){
    const Y=w.ground(x,z),angle=ran()*tau
    const t=[x,Y-.09,z],e=[x+.053*H*cos(angle),Y+H*.508,z+.053*H*sin(angle)]
    branch(w,t,e,.042*H,.028*H,bark)
    w.block(x,z,H*.081,H*.081)
    for(let j=0;j<5;j++){
      const a=angle+tau*j/5,theta=j*1.364,hr=H+.256*R*sin(theta)
      const X=e[0]+.614*R*cos(a),Z=e[2]+.614*R*sin(a)
      branch(w,e,[X,Y+hr-R*.132,Z],.024*H,.011*H,bark)
      for(let k=0;k<14;k++){
        const q=j*1.623+k*2.39996,d=R*(.31+.22*ran()),sz=R*(.897+.522*ran())
        stem(X+cos(q)*d,Y+hr+sin(q*1.555)*R*.188,Z+sin(q)*d,sz,pine?.722*sz:sz,pine?0:k%2,q,-.756*ran()-(pine?.65:0),.257*cos(q))
      }
    }
    for(let j=0;j<10;j++)stem(e[0],Y+H+.21*R,e[2],R*1.82,R*1.336,0,j*2.4,-.44-j*.114,.36*cos(j))
  }
  function border(a,b,flowers,step=.858){
    const g=front(a,b),n=Math.ceil(g.L/step)
    strip(w,g,0,g.L,.195,0,.068,white)
    for(let j=0;j<n;j++){
      const [x,z]=g.at(g.L*(j+.5)/n,.26+ran()*.17),h=.35+.343*ran(),y=w.ground(x,z)
      for(let k=0;k<4;k++)stem(x,y+h*.458,z,.755+ran()*.467,h*.953,flowers&&k===0?(j%2?3:2):1,k*1.624+j,ran()*.94,.281*cos(j))
    }
  }
  for(const [x,z,h,r,p] of [
    [23.15,-154.4,5.64,3.86,1],[34.64,-159.86,5.29,3.647,1],[38.57,-148.66,4.927,3.076],
    [39.24,-174.75,5.18,3.941,1],[52.4,-158.3,4.74,2.766],[49.58,-165.20,4.62,2.931],
    [62.18,-167.58,4.744,3.369],[73.29,-172.86,5.618,2.98,1],[83.19,-172.63,5.18,3.79,1],
    [58.55,-295.54,4.11,2.668],[60.97,-318.05,4.51,2.591],[62.12,-333.18,4.65,2.972],
    [54.48,-347.136,4.31,2.141],[66.48,-341.27,4.451,2.48],[83.336,-345.71,4.286,2.361],
    [94.2,-340.03,5.596,3.22,1],[89.751,-330.58,5.176,3.835,1],[102.68,-326.83,5.1,3.278,1],
    [104.958,-321.31,5.817,3.175,1],[82.649,-315.396,4.329,2.663],[86.69,-324.84,4.65,2.81]
  ])canopy(x,z,h,r,p)
  // The meandering curtain walk follows the diagonal between the broad
  // areas of the two bastions. Keep the edge low at each lookout.
  for(let i=0;i<12;i++){
    const z=-184.8-i*8.25,x=69.36+(-179.01-z)*.18034
    if(i!==5&&i!==7&&i!==8)canopy(x+5.826,z,4.66+ran()*1.953,2.88+ran()*.794,i%3===1)
    if(i%3===0)canopy(x-4.748,z-1.55,4.27+ran()*.511,2.346+ran()*.514)
  }
  for(const row of [
    [[23,-150.1],[38.4,-174.5],true],[[47.22,-154.78],[51.24,-161.26],false],
    [[70.897,-173.96],[78.63,-217.8],true],[[81.312,-232.78],[82.21,-238.09],true],
    [[85.22,-250.3],[90.43,-281.32],true],[[62.76,-184.88],[76.442,-237.34],false],
    [[81.596,-252.17],[88.492,-276.76],false],[[95.328,-275.26],[99.108,-298.88],false],
    [[76.67,-316.43],[101.46,-310.92],true],[[77.84,-321.16],[98.041,-316.31],true],
    [[79.97,-325.64],[102.41,-319.974],false],[[80.2,-347.61],[76.95,-328.15],false],
    [[57.72,-327.6],[69.91,-327.13],true],[[56.87,-322.22],[70.48,-321.52],false],
    [[55.38,-346.11],[56.423,-333.88],false],[[64.94,-344.7],[71.8,-332.97],true],
    [[73.3,-333.86],[76.45,-347.15],true],[[61.53,-347.823],[72.11,-347.42],false],
    [[61.07,-311.49],[64.113,-294.667],false]
  ])border(...row)
  for(const [x,z] of [[80.7,-226.92],[84.01,-227.416],[85.03,-225.41],[85.261,-226.348],[84.36,-224.99]]){
    for(let j=0;j<12;j++)stem(x+.53*sin(j*2.39),w.ground(x,z)+.22,z+.508*cos(j*2.39),.684,.523,j%2?2:3,j*2.399,.191*j,.09)
  }
}
function seats(w,front){
  for(const [x,z,angle]of [[68.24,-166,-1.257],[79.22,-229.57,-1.41],[78.33,-329.09,.265],[80.05,-325.38,.252],
    [76,-320.86,3.293],[69.33,-323.31,3.11],[71.47,-320.38,1.75],[74.06,-329.77,.268],[68.69,-349.81,.159],
    [74.39,-348.02,3.263],[62.45,-348.42,3.183],[78.466,-210.157,1.75],[89.413,-268.15,1.772],
    [69.79,-197.03,1.748],[64.587,-177.948,1.739],[58.427,-309.672,-1.768],[92.764,-323.667,.193]]){
    const a=axes(front,x,z,angle),b=a.grade(0)
    for(let j=-2;j<=2;j++){
      a.box(0,b+.502,j*.112,1.892,.066,.096,'wood')
      a.box(0,b+.818+.089*j,-.27-.013*j,1.852,.074,.055,'wood',0,-.15)
    }
    for(const s of [-1,1]){
      for(const d of [-.204,.207])a.box(s*.757,b+.243,d,.096,.481,.088,iron)
      a.box(s*.757,b+.414,0,.1,.106,.588,iron)
      a.box(s*.757,b+.75,-.247,.08,.608,.072,iron,0,-.15)
      a.box(s*.837,b+.719,0,.069,.053,.534,'wood')
      a.box(s*.837,b+.617,.214,.055,.218,.071,iron)
    }
    w.block(x,z,1.916,.609,a.yaw)
  }
  for(const [x,z]of [[36.81,-177.13],[69.84,-171.54],[72.69,-330.55],[58.36,-345.42],[71.29,-349.37],[80.61,-320.97]]){
    const h=w.ground(x,z)
    w.cyl(x,h+.436,z,.237,.227,.891,0x4c4a3c,11)
    w.cyl(x,h+.889,z,.263,.264,.081,iron,11)
    w.cyl(x,h+.94,z,.188,.193,.028,0x24251f,11)
    w.block(x,z,.522,.521)
  }
}
export function buildHastings(w,front){
  let seed=30932
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const rail=makeIron()
  walkways(w,front)
  longWalls(w,front,rail)
  gate(w,front,64.35,-157.79,-.849,2.169,rail,true)
  gate(w,front,105.89,-316.57,-1.334,2.717,rail,false)
  lookout(w,front)
  monuments(w,front)
  gun(w,front,65.341,-347.52,-1.452)
  gun(w,front,56.315,-336.995,3.04)
  fountains(w,front)
  landscape(w,front,random)
  seats(w,front)
}
