import * as T from 'three'
import {surface} from './storefront.js'
import {flight} from './bakeryFlights.js'
import {bastionLevel,stepsZ} from './barrieraGrade.js'

// Surveyed plan, estimated section. Each return is [x,z,upper street y].
// OSM ways 1247825746, 1120036724 and 261426817, © OpenStreetMap
// contributors, ODbL. Leave the Victoria Gate and Lascaris passages open.
const sections=[
  // The wall between Sant' Anton and the lower Sultan's Garden road.
  [[237.32,321.9,-22.9],[240.54,310.67,-15.6],[240.33,303.47,-10.55],
    [239.69,301.34,-8.9],[236.6,291.83,-3.15],[233.89,283.48,-3.35],
    [250.12,279.21,-7.3],[260.1,276.59,-9.4],[301.6,265.68,-17.4],[329.8,258.27,-20]],
  // St Barbara Bastion, with the Nix Mangiari stairs at its foot.
  [[363.09,276.85,-22.3],[373.03,277.97,bastionLevel(373.03)],[400,281,bastionLevel(400)],
    [437.6,285.22,bastionLevel(437.6)],[469.94,288.85,bastionLevel(469.94)],[514.7,292.98,bastionLevel(514.7)],
    [548.41,296.09,bastionLevel(548.41)],[557.54,271.22,-18.42],[589.4,283.05,-15.85],
    [636.73,300.64,-14.91],[666.18,311.57,-14.32],[684.09,318.23,-17.35]],
  // The high edge of St Sebastian Street above the Fountain Street bend.
  [[799.45,-75.5,-26.13],[831,-76.75,-25.91],[897,-79.36,-25.68],[961.27,-81.9,-25.93]]
]

export function buildRevetments(w){
  const block=new T.BoxGeometry()
  const points=block.attributes.position,unit=points.array.slice()
  for(const line of sections)for(let i=1;i<line.length;i++){
    const [x,z,y]=line[i-1],[u,v,h]=line[i]
    const yaw=-Math.atan2(v-z,u-x),length=Math.hypot(u-x,v-z)
    const cx=(x+u)*.5,cz=(z+v)*.5,cy=(y+h)*.5
    // Keep the quoins vertical even on sloping streets. A slight batter
    // and the projecting string course break up the face from below.
    function stone(start,end,inner,outer,material,foot=0){
      for(let j=0;j<points.count;j++){
        const a=unit[j*3],top=unit[j*3+1]>0,inside=unit[j*3+2]<0
        points.setXYZ(j,a*(length+.032),(top?end:start)+a*(h-y),
          inside?inner:outer+(top?0:foot))
      }
      block.computeVertexNormals()
      w.mesh(block,material,cx,cy,cz,yaw)
    }
    stone(-32,-.28,-.49,.44,'rough',.44)
    if(line===sections[1]&&i>=3&&i<=7){
      // Panek's May 2025 view is oblique. Back-project a different
      // vertical strip of weathered limestone on each run of the wall.
      // Follow the actual batter and leave the coping as cut geometry.
      const n=Math.ceil(length/19)
      const samples=[
        [795,163,948,83,949,298,796,301],
        [643,232,758,178,759,297,643,307],
        [772,179,939,94,938,295,772,303]
      ]
      for(let j=0;j<n;j++){
        const start=j*length/n,stop=(j+1)*length/n
        const low=i<4?-22.45:-26.85
        const face={solid(a,b,c,g,m){
          const p=g.attributes.position
          for(let k=0;k<p.count;k++){
            const s=p.getX(k)+a-length/2,r=p.getY(k)+b
            p.setXYZ(k,s,r+(h-y)*s/length,.465+.44*(-.28-r)/31.72)
          }
          g.computeVertexNormals()
          w.mesh(g,m,cx,cy,cz,yaw)
        }}
        surface(face,['br-wharf',960,720,samples[(i+j)%3]],(start+stop)/2,low,0,stop-start,-.425-low)
      }
    }
    stone(-.37,-.195,-.49,.559,'dark')
    stone(-.196,-.106,-.49,.572,'light')
    stone(-.106,.758,-.46,.439,'stone')
    stone(.758,.816,-.48,.48,'dark')
    stone(.816,.966,-.533,.549,'light')
    w.fence(x,z,u,v,1.37)
  }
  block.dispose()
  // Use the centre of the existing fifteen-sided footprint. The
  // projecting platform belongs to the parapet, above the stair.
  const sx=368.579,sz=279.172,y=-20.77
  w.cyl(sx,y-.125,sz,2.936,2.788,.31,'rough',36)
  w.cyl(sx,y+.097,sz,3.021,2.964,.164,'stone',36)
  w.cyl(sx,y+1.93,sz,1.967,2.061,3.645,'stone',36)
  for(const [a,b,h]of [[.288,2.167,.183],[.471,2.101,.185],[3.659,2.116,.219],
    [3.817,2.221,.104],[3.968,2.32,.206],[4.107,2.153,.089]])
    w.cyl(sx,y+a,sz,b,b,h,'light',36)
  w.mesh(new T.SphereGeometry(1.987,36,14,0,2*Math.PI,0,Math.PI/2).scale(1,.746,1),
    'stone',sx,y+4.136,sz)
  w.cyl(sx,y+5.633,sz,.252,.351,.157,'light',20)
  w.ball(sx,y+5.863,sz,.161,.227,.161,'stone',16)
  for(const a of [.192,1.477,2.713]){
    const x=sx+2.01*Math.cos(a),z=sz+2.01*Math.sin(a),yaw=Math.PI/2-a
    w.box(x,y+2.112,z,.284,.637,.086,0x241e15,yaw)
    for(const d of [-1,1])w.box(x,y+2.112+d*.362,z,.49,.113,.193,'light',yaw)
    for(const d of [-1,1])w.box(x-d*.191*Math.sin(a),y+2.112,z+d*.191*Math.cos(a),.103,.62,.13,'light',yaw)
  }
  // Separate treads for the three grades of the Nix Mangiari descent.
  // Leave level breaks between flights and turn out towards the quay.
  for(const [a,b,n] of [[373.21,405.05,24],[405.55,421.82,25],[422.18,433.87,29]]){
    flight(w,[[a,stepsZ(a)],[b,stepsZ(b)],n,1.189,1.16])
  }
  flight(w,[[434.201,288.427],[438.563,293.539],24,1.32,1.338])
  // This short flight is carried on stone upstands. The top landing
  // meets the corner of the stores on the left and the curtain on the
  // right. Cap each side on the same incline as the tread nosings.
  const edge=(d,u)=>[434.07+.648812*u+.760949*d,288.27+.760949*u-.648812*d,-41.65-3.92*Math.max(0,u)/9.542]
  for(const d of [-1.45,1.45]){
    const a=edge(d,0),b=edge(d,7.012)
    cheek(w,d<0?[431.1,289.538,-40.553]:edge(d,-2.63),a)
    cheek(w,a,b)
  }
}


function cheek(w,[x,z,y],[a,b,h]){
  const length=Math.hypot(a-x,b-z),yaw=-Math.atan2(b-z,a-x)
  for(const [top,bottom,width,mat] of [[.274,null,.396,'rough'],[.313,.274,.427,'stone'],[.427,.313,.469,'light']]){
    const g=new T.BoxGeometry(length+.037,1,width),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const level=y+(h-y)*(p.getX(i)/length+.5)
      p.setY(i,p.getY(i)>0?level+top:bottom===null?-46.12:level+bottom)
    }
    g.computeVertexNormals()
    w.mesh(g,mat,(x+a)/2,0,(z+b)/2,yaw)
  }
  w.fence(x,z,a,b,.445)
  w.colliders.at(-1).nixCheek=true
}
