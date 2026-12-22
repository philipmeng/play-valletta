import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc,sash,crown,pier} from './merchantsStone.js'
import {rail} from './merchantsShops.js'
import {nameplate} from './straitUpper.js'
import {sprigs} from './gardens.js'

const pale='light',stone='stone',iron=0x282626,ebony=0x22221f,bronze=0x967a48
const archive=q=>['lc-doors',778,518,q],autumn=q=>['lc-front',720,540,q],corner=q=>['lc-square',1740,528,q]
const wing=archive([714,271,734,273,735,307,713,307])
const centre=autumn([344,287,368,288,367,337,344,338])
const entry=archive([449,362,494,362,494,450,450,450])
const sides=[-1,1]
function ionic(f,u,y,d,h){
  // Attic base, tapered drum shaft, necking, volutes and stepped abacus.
  f.box(u,y+.148,d,2.154,.297,2.154,pale)
  for(const [v,r,t] of [[.35,1.129,.139],[.465,1.067,.116],[.558,.912,.09],[.641,1.008,.091],[.74,.886,.123],
    [h-.928,.757,.087],[h-.816,.811,.114],[h-.7,.874,.149],[h-.558,.953,.123]])
    f.column(u,y+v,d,r,r,t,pale,30)
  f.column(u,y+(h-.079)/2,d,.697,.838,h-1.677,pale,32)
  for(let i=1;i<10;i++){
    const r=.844-i*.0141
    f.column(u,y+.787+(h-1.677)*i/10,d,r,r,.016,0xbfa888,32)
  }
  for(const s of sides){
    const x=u+s*.801
    f.solid(x,y+h-.477,d,new T.CylinderGeometry(.341,.341,1.462,20).rotateX(Math.PI/2),pale)
    for(const t of sides){
      for(const r of [.274,.145])
        f.solid(x,y+h-.477,d+t*.743,new T.TorusGeometry(r,.046,6,20),stone)
      f.ball(x,y+h-.477,d+t*.768,.107,.106,.094,pale)
    }
  }
  f.box(u,y+h-.276,d,1.79,.237,1.591,pale)
  f.box(u,y+h-.064,d,2.363,.177,1.821,pale)
}
function gates(f,a,b,y,d){
  const n=Math.round((b-a)/.149)
  for(let i=0;i<=n;i++){
    const x=a+(b-a)*i/n
    f.box(x,y+1.981,d,.042,3.911,.04,iron)
    f.column(x,y+4.034,d,.003,.063,.163,iron,5)
  }
  for(const k of [.17,.33,1.045,1.188,3.738,3.9])f.box((a+b)/2,y+k,d,b-a,.066,.081,iron)
  for(const x of [a,(a+b)/2,b]){
    f.box(x,y+1.981,d,.122,3.975,.151,ebony)
    f.ball(x,y+4.017,d,.091,.119,.097,bronze)
  }
}
function cypresses(w,f,x,y,d,sprig,rng,h){
  const [a,b]=f.at(x,d)
  w.block(a,b,1.525,1.481,f.yaw)
  f.box(x,y+.297,d,1.737,.619,1.444,stone)
  f.box(x,y+.604,d,1.82,.093,1.529,pale)
  f.box(x,y+.662,d,1.593,.039,1.38,0x4a3729)
  f.column(x,y+2.287,d,.13,.271,3.399,0x544634)
  for(let j=0;j<8;j++){
    const t=j/8,r=(1-.873*t)*.914
    f.ball(x+.14*Math.sin(3*j),y+2.416+t*(h-2.12),d,r,(h-1.89)*.172,r*.9,j%2?0x27391b:0x324726,8)
  }
  for(let j=0;j<233;j++){
    const t=rng(),z=j*2.39996,r=(1-t*.87)*(.98+.38*rng())
    const [X,Z]=f.at(x+Math.cos(z)*r,d+Math.sin(z)*r)
    sprig(X,y+1.93+t*(h-1.46),Z,.89-t*.38,.947+rng()*.374,j%2,Math.PI/2-z,t*.313,.175-rng()*.353)
  }
}
function pennant(w,f,x,y,d){
  f.column(x,y+2.585,d,.043,.068,5.273,0xc3baa9)
  f.ball(x,y+5.203,d,.095,.099,.095,bronze)
  const map=w.scene.getObjectByName('Maltese flag')?.material.map
  if(!map)return
  const g=new T.PlaneGeometry(2.419,1.582,18,6)
  const [X,Z]=f.at(x,d)
  const flag=new T.Mesh(g,new T.MeshLambertMaterial({map,side:T.DoubleSide}))
  const p=g.attributes.position,uv=g.attributes.uv
  flag.position.set(X,y+4.18,Z)
  flag.name='Courts of Justice · roof flag'
  const wave=time=>{
    for(let i=0;i<p.count;i++){
      const s=uv.getX(i)
      p.setXYZ(i,-2.362*s,.019+1.583*(uv.getY(i)-.5)-.404*s+.126*s*Math.sin(time*2.8-7*s),.348*s*Math.sin(time*3.6-8*s))
    }
    p.needsUpdate=true;g.computeVertexNormals()
  }
  wave(0);w.tick(wave);w.scene.add(flag)
}
export function lawCourts(w,f,roof){
  const x=f.L/2,y=f.grade(x),gap=5.222,d=5.546,porch=30.276,h=14.592
  const base=y+.862,beam=base+h
  // The existing two-storey frontage is set well behind the court railings.
  for(let k=0;k<34;k++){
    const a=y+.45+k*.566
    if(a<roof-.175)f.box(x,a,.018,f.L,.021,.073,0xbba88f)
  }
  for(const k of [1.11,1.418,7.881,8.052,8.294,15.62,17.89,18.083])
    f.box(x,y+k,.157,f.L+.145,.162,.372,pale)
  crown(f,0,f.L,roof,.59)
  for(let i=-1;i<=1;i++){
    const u=x+i*4.877
    f.box(u,base+2.038,.096,2.963,4.058,.169,0x48251a)
    surface(f,entry,u,base,.206,2.813,5.821,null,1.428)
    arc(f,u,base+4.39,.243,2.82,1.428,.244,.314,pale)
    arc(f,u,base+4.39,.275,3.31,1.685,.103,.404,stone)
    for(const s of sides){
      f.box(u+s*1.591,base+2.197,.228,.284,4.395,.376,pale)
      f.box(u+s*1.39,base+2.112,.25,.094,4.157,.106,0x67392a)
      f.box(u+s*.122,base+1.607,.293,.039,.73,.079,bronze)
    }
    sash(f,u,base+8.822,1.538,3.057,centre,ebony,.186)
    f.box(u,base+12.327,.231,2.628,.237,.464,pale)
    f.box(u,base+12.548,.312,2.921,.131,.609,pale)
    for(const s of sides)f.box(u+s*1.097,base+12.119,.266,.192,.451,.393,stone)
  }
  let seed=962
  const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const sprig=sprigs(w,rng)
  for(const s of sides){
    const u=x+s*18.78
    for(const a of [u-2.997,u+2.997])pier(f,a,y+.32,17.744,1.093,.426)
    for(const a of [1.866,10.222]){
      sash(f,u,y+a,1.459,2.848,wing,iron,.221)
      sash(f,u,y+a+4.157,1.327,1.243,archive([713,225,732,225,732,247,713,247]),iron,.221)
      f.box(u,y+a+3.25,.237,2.277,.161,.489,pale)
      f.box(u,y+a+3.449,.237,2.017,.164,.395,pale)
    }
    const p=x+s*12.98
    pier(f,p,base,h,1.817,.751)
    for(let j=0;j<2;j++){
      const q=x+s*(8.035+j*2.621)
      f.box(q,base+h*.5,.378,.943,h,.787,pale)
      f.box(q,base+h-.367,.469,1.362,.491,1.141,pale)
    }
    cypresses(w,f,x+s*10.079,y,d+3.003,sprig,rng,s>0?11.316:9.631)
  }
  // Individual columns stand in front of the gates. The bottom step remains
  // outside the collision line of the existing east–west footway.
  for(let j=0;j<6;j++){
    const u=x+(j-2.5)*gap
    ionic(f,u,base,d,h)
    if(j<5)gates(f,u+.251,u+gap-.251,base,d-.814)
    f.box(u,beam-.09,d*.487,2.281,.238,d,stone)
  }
  for(let j=0;j<5;j++){
    const reach=d+2.817-j*.446
    f.box(x,y+.062+j*.173,reach*.5,porch+.636-.23*j,.193,reach,pale)
  }
  w.block(...f.at(x,4.097),porch+.841,8.783,f.yaw)
  for(const [rise,thick,over,m]of [[.272,.682,0,stone],[.72,.214,.128,pale],[1.02,.38,.223,stone],
    [1.407,.452,.316,pale],[1.743,.241,.48,stone],[1.998,.32,.681,pale]]){
    f.box(x,beam+rise,(d+1.254+over)/2,porch+2*over,thick,d+1.254+over,m)
  }
  const a=porch*.5+.561,apex=3.261,gable=beam+2.089
  const triangle=new T.Shape([new T.Vector2(-a,0),new T.Vector2(a,0),new T.Vector2(0,apex)])
  f.solid(x,gable,-.021,new T.ExtrudeGeometry(triangle,{depth:d+1.783,bevelEnabled:false}),stone)
  const tympanum=new T.BufferGeometry()
  tympanum.setAttribute('position',new T.Float32BufferAttribute([-a,0,0,a,0,0,0,apex,0],3))
  tympanum.setAttribute('uv',new T.Float32BufferAttribute([132/720,1-149/540,578/720,1-159/540,365/720,1-110/540],2))
  f.solid(x,gable,d+1.785,tympanum,'lc-front')
  // Clip the photographed masonry to the triangular tympanum, including
  // the horizontal weathering under the cornice, without any sky pixels.
  for(const s of sides){
    const angle=-s*Math.atan2(apex,a)
    for(const [v,t,b] of [[-.252,.179,.421],[.01,.205,.681],[.226,.149,.836]])
      f.box(x+s*a/2,gable+apex/2+v,d+1.884,Math.hypot(a,apex)+.348,t,b,pale,angle)
  }
  pennant(w,f,x,gable+apex,2.178)
  const tab=x-15.861
  f.box(tab,base+1.644,.386,.942,.662,.194,stone)
  surface(f,['lc-plaque',412,274,[133,99,272,99,272,189,133,189]],tab,base+1.345,.493,.897,.592)
}

// The Savoy arcade is much nearer the pavement than the law courts.
// Its limestone corner turns into the square with stacked balustrades.
function balusters(f,x,y,b){
  f.box(x,y-.1,.51,b+.371,.208,1.143,pale)
  f.box(x,y-.246,.459,b+.179,.154,.971,stone)
  f.box(x,y+.894,.921,b+.165,.146,.235,pale)
  for(const s of sides){
    f.box(x+b/2*s,y+.887,.464,.202,.162,.946,pale)
    f.box(x+b/2*s,y+.412,.904,.186,.854,.214,stone)
    f.box(x+s*b*.347,y-.49,.306,.264,.646,.534,stone)
    f.ball(x+s*b*.347,y-.407,.554,.143,.21,.242,stone)
  }
  for(let i=1;i<7;i++){
    const u=x+(i/7-.5)*b
    f.column(u,y+.121,.908,.103,.134,.249,pale)
    f.column(u,y+.315,.908,.117,.067,.282,pale)
    f.column(u,y+.575,.908,.047,.132,.263,pale)
    f.column(u,y+.763,.908,.111,.053,.16,pale)
  }
}
function awning(w,f,u,y,b,round){
  const cloth=round?0xc3b6aa:0xd9d1bc
  if(round){
    for(let i=0;i<11;i++){
      const a=Math.PI*(i+.5)/22
      f.box(u,y+3.225+1.119*Math.cos(a),.099+1.168*Math.sin(a),b,.068,.189,cloth,0,a)
    }
  }else f.box(u,y+3.753,.684,b,.087,1.674,cloth,0,.564)
  f.box(u,y+3.174,1.316,b,.231,.084,cloth)
  for(const s of sides)f.box(u+s*(b/2-.094),y+3.5,.659,.034,.041,1.512,iron,0,.52)
}
export function savoy(w,f,ret,roof){
  const y=f.grade(13)
  for(const face of [f,ret]){
    const n=face===f?9:3,b=face.L/n
    crown(face,0,face.L,roof,.623)
    for(const h of [4.78,5.077,5.321,10.763,16.013,18.629])
      face.box(face.L/2,y+h,.146,face.L,.139,.351,pale)
    for(let k=0;k<n;k++){
      const u=b*(k+.5)
      for(let j=0;j<2;j++){
        const base=y+5.795+j*5.28
        const outer=face===f?k===n-1||k===0:k===0
        const bay=outer||k%3===1
        sash(face,u,base,b*.435,3.174,corner([436,181,463,172,463,214,436,220]),0x655d53)
        if(outer)balusters(face,u,base-.09,2.124)
        else if(bay)rail(face,u,base-.094,2.383,1.015,iron,.768)
        else if(j===0)rail(face,u,base,1.694,.986,iron,.21,0,false)
        face.box(u,base+3.457,.141,b*.54,.164,.346,pale)
      }
      if(k%3===0)for(let h=0;h<25;h++)
        face.box(u-b/2+.246,y+5.836+.517*h,.109,h%2?.69:.51,.493,.232,pale)
    }
    for(let i=0;i<7;i++)face.box(face.L/2,y+4.59+.273*i,.072,face.L,.242,.161,pale)
  }
  const sections=[[0,3.48,-1,'lace'],[3.48,9.28,17,'cards'],[9.28,13.67,19,'oak'],
    [13.67,20.111,18,'brass'],[20.111,24.33,-1,'mannequins'],[24.33,28.821,-1,'fashion'],[28.821,f.L,21,'cafe']]
  for(const [a,b,i,scene]of sections){
    const x=(a+b)/2,l=b-a-.371,paint=i===17?0xaa231d:i===18?0x173d2f:i===21?0x4e3928:0xd2c4ab
    f.box(x,y+1.667,.064,l,3.334,.167,ebony)
    surface(f,scene,x,y+.138,.154,l-.106,3.126)
    glass(w,f,x,y+.17,.24,l-.153,3.086)
    for(const s of sides){
      f.box(x+s*(l/2+.092),y+2.335,.124,.293,4.789,.302,pale)
      f.box(x+s*l*.233,y+1.727,.26,.071,3.315,.111,paint)
    }
    f.box(x,y+3.782,.193,l+.119,.906,.34,paint)
    if(i<0||i===21)awning(w,f,x,y,l+.22,i===-1&&a>23)
    if(i>=0){
      nameplate(w,f,i,x-(i===17?.799:0),y+3.779,.379,l*(i===17?.5:.869),i===17?.713:.493)
      if(i===17)nameplate(w,f,20,x+1.403,y+3.747,.382,1.682,.348)
    }
    f.box(x,y+.072,.16,l+.193,.174,.32,pale)
  }
  for(const u of [1.798,5.283,8.32]){
    surface(ret,'cafe',u,y+.042,.061,2.939,3.651)
    glass(w,ret,u,y+.229,.119,2.816,2.93)
    awning(w,ret,u,y,3.13,false)
  }
}
