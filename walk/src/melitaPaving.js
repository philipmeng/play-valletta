import * as T from 'three'

// Walking towards St Ursula, the two footways narrow with the houses.
// The short flight beside the open bagel counter stops at the kerb.
// Coordinates follow the west wall of W5 and the joint at Sally Port.
const west=z=>241.51-(z-180.27)*.92/43.80
const east=z=>z<215.88?250.5-(z-177.9)*2.2/38.6:
  z<216.55?248.335+(z-215.88)*.132:248.43-(z-216.37)*.24/8.66
export const melitaSteps=[208.06,208.93,209.72,210.455,211.135,211.782,212.414,213.076,
  213.741,214.446,215.149,215.911,216.713,217.714,218.881]
export const pavementEdge=z=>east(z)-1.236
// Each patch is approximately one footway wide. The sun glint in the
// centre of St Ursula belongs to that photograph, not this shaded flight.
// Use the dry flanks, with separate extents on the near and far edges
// so that the original perspective doesn't stretch the limestone joints.
const rows=[
  [599,624,629,636, 29,157, 24,150],
  [570,585,588,596, 288,418, 295,430],
  [599,624,629,636, 282,421, 287,430],
  [545,557,562,568, 37,140, 27,135],
  [570,585,588,596, 21,139, 16,135],
  [545,557,562,568, 292,405, 298,413]
]
function surface(w,name){
  const p=[],uv=[],indices=[]
  return {
    face(a,b,c,d,l,r,y,v,L=l,R=r){
      const n=p.length/3
      for(const [x,h,z]of [a,b,c,d])p.push(x-245,h,z-205)
      for(const [u,t]of [[l,y],[r,y],[R,v],[L,v]])uv.push(u/434,1-t/651)
      indices.push(n,n+1,n+2,n,n+2,n+3)
    },
    finish(){
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(p,3))
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      g.setIndex(indices)
      g.computeVertexNormals()
      w.mesh(g,name,245,0,205)
    }
  }
}
function wornFlight(w){
  // Sample different parts of the local St Ursula close-up for the
  // tread, rounded arris and riser. Each tread has a shallow worn channel.
  const mesh=surface(w,'su-harbour'),kerb=surface(w,'stone')
  for(let i=1;i<melitaSteps.length;i++){
    const a=melitaSteps[i-1],b=melitaSteps[i],h=rows[i%rows.length]
    const x=(z,t)=>east(z)+.012-t*1.248
    const strip=t=>{
      const top=w.ground(x(a,t),a),bottom=w.ground(x(b,t),b)
      const worn=.012*Math.sin(t*Math.PI)**2
      const y=top+.042-worn,lip=Math.max(bottom+.065,Math.min(y-.002,bottom+.131))
      return [[x(a,t),y,a],[x(b-.037,t),lip,b-.037],
        [x(b,t),lip-.015-worn*.31,b],[x(b,t),bottom-.031,b]]
    }
    const layout=[0,.186,.431,.664,.891,1]
    for(let j=1;j<layout.length;j++){
      const u=layout[j-1],v=layout[j],s=strip(u),t=strip(v)
      const photo=(k,row)=>{
        const start=row?6:4
        const f=(i%7<3?k:1-k)
        return h[start]+(h[start+1]-h[start])*f
      }
      for(let k=0;k<3;k++)mesh.face(s[k],t[k],t[k+1],s[k+1],
        photo(u,k),photo(v,k),h[k],h[k+1],photo(u,k+1),photo(v,k+1))
    }
    const side=strip(1),low=([x,y,z])=>[x,w.ground(x,z)-.047,z]
    for(const j of [0,1])kerb.face(side[j+1],side[j],low(side[j]),low(side[j+1]),0,120,0,30)
  }
  mesh.finish()
  kerb.finish()
}
function slabs(w,wall,sign,start,end,width,count){
  const paving=surface(w,'light'),edge=surface(w,'stone')
  const unit=(end-start)/count
  for(let i=0;i<count;i++){
    const a=start+unit*i+.004,b=start+unit*(i+1)-.004
    const point=(z,t,h)=>{
      const x=wall(z)+t*sign
      return [x,w.ground(x,z)+h,z]
    }
    const gap=width-.188
    const draw=(mesh,l,r)=>{
      const beveled=t=>.044-.006*t/width
      const A=point(a,l,beveled(l)),B=point(a,r,beveled(r)),C=point(b,r,beveled(r)),D=point(b,l,beveled(l))
      if(sign<0)mesh.face(A,B,C,D,0,1,0,1)
      else mesh.face(B,A,D,C,0,1,0,1)
      const P=point(a,r,-.034),Q=point(b,r,-.034)
      if(sign<0)mesh.face(C,B,P,Q,0,1,0,1)
      else mesh.face(B,C,Q,P,0,1,0,1)
    }
    draw(i%8===2?edge:paving,-.008,gap-.005)
    draw(edge,gap+.004,width)
  }
  paving.finish()
  edge.finish()
}
function gully(w,z){
  const x=pavementEdge(z)-.191
  const y=w.ground(x,z)
  const tilt=Math.atan2(w.ground(x+.172,z)-w.ground(x-.172,z),.344)
  const pitch=Math.atan2(w.ground(x,z-.282)-w.ground(x,z+.282),.564)
  w.box(x,y+.012,z,.342,.021,.524,0x393837,0,tilt,pitch)
  for(let j=-5;j<=5;j++){
    const Z=z+j*.044
    w.box(x,w.ground(x,Z)+.026,Z,.309,.017,.022,0x645c50,0,tilt,pitch)
  }
}
export function melitaPaving(w){
  slabs(w,west,1,180.27,224.07,.941,47)
  slabs(w,east,-1,177.9,melitaSteps[0],1.236,33)
  wornFlight(w)
  slabs(w,east,-1,melitaSteps.at(-1),225.03,1.236,7)
  // South of St Ursula the lower block has two narrower stone kerbs.
  slabs(w,z=>242.24-(z-229.85)*.19/23.87,1,229.85,253.72,.82,27)
  slabs(w,z=>248.05-(z-229.86)*.42/21.93,-1,229.86,251.79,.87,25)
  for(const z of [182.88,197.76,210.64,221.87])gully(w,z)
}
