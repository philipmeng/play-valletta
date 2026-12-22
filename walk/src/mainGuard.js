import * as T from 'three'
import { surface } from './storefront.js'

// Looking from the Grand Master's Palace, local x runs from the west
// fountain to the east one. Depth is positive towards St George's Square.
const cream='light', stone='stone', metal=0x26302c, bronze=0x4d4534
const fern=0x193f36, trim=0x34564b, oak=0x473125, dark=0x181c1a
const {PI,cos,sin}=Math, sides=[-1,1]
const guard=q=>['mg-guard',960,566,q], arms=q=>['mg-arms',960,717,q]
const V=(x,y,z)=>new T.Vector3(x,y,z)
const up=V(0,1,0)

function turn(profile,n=12){
  return new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),n)
}
function rod(f,a,b,r,m,n=6){
  const v=b.clone().sub(a),p=a.clone().lerp(b,.5)
  const g=new T.CylinderGeometry(r,r,v.length(),n,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize()))
  f.solid(p.x,p.y,p.z,g,m)
}
function border(f,x,y,d,w,h,t,z,m){
  for(const s of sides){
    f.box(x+s*w/2,y+h/2,d,t,h+t,z,m)
    f.box(x,y+(1+s)*h/2,d,w,t,z,m)
  }
}
function arch(f,x,y,d,r,t,reach,m){
  const a=new T.Shape()
  a.absarc(0,0,r+t,0,PI,false);a.lineTo(-r,0)
  a.absarc(0,0,r,PI,0,true);a.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(a,{depth:reach,curveSegments:14,bevelEnabled:false}),m)
}
function circle(f,x,y,d,r,m,depth=.03,n=32){
  f.solid(x,y,d,new T.CylinderGeometry(r,r,depth,n).rotateX(PI/2),m)
}
function ring(f,x,y,d,r,t,m,n=24){
  f.solid(x,y,d,new T.TorusGeometry(r,t,5,n),m)
}
function protect(w,f,x,d,width,depth,hop=0){
  w.block(...f.at(x,d),width,depth,f.yaw,hop)
}

// The grooves are cut into the actual shaft. Closely spaced points at
// the arrises keep the ridges sharp when lit from the square.
function doricShaft(){
  const pos=[],idx=[]
  const profile=[[0,.476],[1.44,.465],[3.72,.418],[5.456,.378]]
  const pattern=[[0,0],[.075,.012],[.275,.029],[.5,.036],[.725,.029],[.925,.012]]
  const n=20*pattern.length
  for(const [j,[y,r]] of profile.entries())for(let k=0;k<n;k++){
    const [t,cut]=pattern[k%pattern.length]
    const a=(Math.floor(k/pattern.length)+t)*PI/10
    const radius=r*(1-cut/.466)
    pos.push(radius*sin(a),y,radius*cos(a))
    if(!j)continue
    const i=(j-1)*n+k,b=(j-1)*n+(k+1)%n
    idx.push(i,b,b+n,i,b+n,i+n)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setIndex(idx);g.computeVertexNormals()
  return g
}

// Straight, turned parapets, including the shorter rear attic seen
// through the first row. Each run ends in a squared stone die.
const baluster=turn([[.108,0],[.106,.071],[.068,.106],[.122,.234],
  [.107,.295],[.041,.49],[.089,.554],[.089,.623]],6)
function parapet(f,x1,x2,y,d,n,post=.422,spacing=.344){
  const span=x2-x1,pitch=span/n,k=Math.max(1,Math.round((pitch-post)/spacing))
  f.box((x1+x2)/2,y+.047,d,span+post,.124,.454,cream)
  f.box((x1+x2)/2,y+.761,d,span+post,.104,.466,stone)
  f.box((x1+x2)/2,y+.847,d,span+post+.047,.073,.54,cream)
  for(let i=0;i<=n;i++){
    const x=x1+i*pitch
    f.box(x,y+.406,d,post,.727,.408,cream)
    if(i===n)break
    for(let j=0;j<k;j++)
      f.solid(x+post/2+(j+.5)*(pitch-post)/k,y+.099,d,baluster,cream)
  }
}

// Strike the relief out of a hand-traced silhouette of the two
// supporters and the crowned Garter. Each row is (y, left, right)
// on the 960 px Commons proof. The front swells towards the viewer
// and the return faces and back are separate limestone surfaces.
function carving(f,c,y,d,rows,depth,bulges){
  const k=.00493,n=16,xyz=[],uv=[],idx=[],edge=[]
  for(let j=0;j<rows.length;j++){
    const [v,left,right]=rows[j]
    for(let i=0;i<=n;i++){
      const a=i/n,u=left+a*(right-left)
      const crown=Math.pow(Math.max(0,sin(a*PI)),.48)
      let h=0
      for(const [x0,y0,rx,ry,amp] of bulges)
        h+=amp*Math.exp(-(((u-x0)/rx)**2+((v-y0)/ry)**2))
      const x=(u-496)*k,b=(405-v)*k
      xyz.push(x,b,depth*(.29+.67*crown)+h*crown)
      uv.push(u/960,1-v/717)
      if(i===n||!i)edge.push([x,b])
      if(!i||!j)continue
      const o=j*(n+1)+i
      idx.push(o-n-2,o-1,o,o-n-2,o,o-n-1)
    }
  }
  const skin=new T.BufferGeometry()
  skin.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  skin.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  skin.setIndex(idx);skin.computeVertexNormals()
  const path=[...edge.filter((_,i)=>!(i%2)),...edge.filter((_,i)=>i%2).reverse()]
  const body=new T.Shape(path.map(p=>new T.Vector2(...p)))
  f.solid(c,y,d-.256,new T.ExtrudeGeometry(body,{depth:.256+depth*.287,bevelEnabled:false}),stone)
  f.solid(c,y,d,skin,'mg-arms')
}

function royalArms(f,c,y){
  const d=4.061
  f.box(c,y+.326,d-.288,3.985,.718,.804,cream)
  surface(f,arms([104,518,902,518,912,638,98,637]),c,y+.023,d+.119,3.978,.611)
  for(const [h,t,w,z] of [[-.041,.082,4.138,.97],[.676,.096,4.082,.879],[.783,.119,4.19,.933]]){
    f.box(c,y+h,d-.293,w,t,z,cream)
  }
  f.box(c,y+.998,d-.314,3.934,.363,.718,stone)
  surface(f,arms([110,409,891,407,894,476,107,475]),c,y+.83,d+.049,3.92,.346)
  const v=y+1.178
  carving(f,c,v,d-.117,[
    [179,221,244],[186,212,252],[199,197,273],[210,188,270],[229,172,290],
    [253,166,297],[278,163,305],[298,146,312],[312,143,331],[333,139,342],
    [358,143,351],[381,149,344],[391,93,350],[403,84,360],[417,81,102],[425,84,98]
  ],.324,[[245,236,56,48,.139],[190,296,37,43,.069],[251,310,31,38,.082],[302,380,32,22,.11]])
  carving(f,c,v,d-.116,[
    [184,743,752],[193,742,774],[207,741,778],[230,733,782],[249,730,786],
    [270,742,791],[299,728,798],[317,704,804],[329,696,811],[354,669,824],
    [366,656,841],[377,647,869],[389,644,884],[403,647,886]
  ],.327,[[752,240,30,38,.13],[768,318,47,48,.115],[746,386,65,9,.071]])
  // The torso of the unicorn, its raised tail and the two ears.
  carving(f,c,v,d-.199,[[334,877,891],[343,868,894],[365,846,888],[383,826,885],[402,816,882]],.185,[])
  carving(f,c,v,d-.132,[[180,774,779],[189,768,780],[206,762,775]],.187,[])
  carving(f,c,v,d-.068,[
    [58,484,493],[69,474,508],[80,464,514],[95,462,535],[111,462,534],
    [125,419,536],[137,420,558],[153,401,564],[167,372,605],[187,369,624],
    [202,374,621],[213,390,618],[229,367,617],[247,364,629],[267,359,639],
    [289,348,648],[314,335,654],[340,326,666],[367,313,678],[386,316,687],
    [404,329,658],[421,431,559],[426,471,528]
  ],.398,[[497,130,43,47,.11],[499,279,80,102,.16],[481,397,124,25,.153]])
}

function clock(f,c,y){
  circle(f,c,y,4.24,.359,metal,.439)
  circle(f,c,y,4.459,.349,bronze,.053)
  const face=new T.CircleGeometry(.302,48),uv=face.attributes.uv
  for(let j=0;j<uv.count;j++)
    uv.setXY(j,(477.22+uv.getX(j)*22.96)/960,1-(269.08-uv.getY(j)*22.41)/566)
  f.solid(c,y,4.49,face,'mg-guard')
  ring(f,c,y,4.488,.333,.032,metal,36)
  ring(f,c,y,4.504,.302,.012,0x988062,36)
  circle(f,c,y,4.516,.024,bronze,.026,10)
}

// Cantilevered scrolling brackets and downward-facing pendant lanterns.
function lantern(f,c,y,s){
  const p=(x,h)=>V(c+s*x,y+h,3.866)
  for(const [x,h,t] of [[0,0,.416],[.107,.061,.274]])f.box(c+s*x,y+h,3.866,.091,t,.174,metal)
  const lines=[[[0,0],[.6,.17],[1.106,.39],[1.696,1.04],[1.85,1.066],[1.966,.978],[1.976,.651]],
    [[.017,.319],[.745,.407],[1.38,.778],[1.67,1.056],[1.815,1.038]]]
  for(const pts of lines)for(let j=1;j<pts.length;j++)rod(f,p(...pts[j-1]),p(...pts[j]),.022,metal)
  for(const [a,b,r] of [[.191,.188,.12],[.48,.251,.095],[.771,.376,.088],[1.062,.513,.094],[1.816,.95,.061]]){
    ring(f,c+s*a,y+b,3.866,r,.016,metal,13)
    f.ball(c+s*a,y+b,3.866,.027,.027,.023,metal,5)
  }
  const x=c+s*1.976
  f.column(x,y+.561,3.866,.051,.102,.181,metal)
  f.column(x,y+.38,3.866,.105,.269,.211,0x4e5950,12)
  f.column(x,y+.269,3.866,.281,.279,.033,metal,12)
  f.ball(x,y+.242,3.866,.18,.172,.18,0xe3daba,10)
  f.column(x,y+.089,3.866,.103,.047,.073,metal,9)
}

function grille(f,x,y,d,w,h){
  const count=Math.round(w/.166)
  for(let i=0;i<=count;i++){
    const a=x+w*(i/count-.5)
    f.box(a,y+h/2,d,.021,h,.025,metal)
    if(i===count)continue
    const pitch=w/count
    for(const t of [.054,.508,.957]){
      const v=y+h*t
      for(const s of sides){
        f.box(a+pitch/2,v,d+.009,.014,Math.hypot(pitch,.203),.016,metal,s*Math.atan(pitch/.203))
      }
    }
  }
  for(const t of [0,.259,.751,1])f.box(x,y+t*h,d,w+.027,.022,.042,metal)
}

function sentryWindow(f,x,y,s,rose){
  const {box}=f
  const b=y+1.118,h=2.88
  box(x,b+h/2,.049,1.623,h+.088,.147,dark)
  surface(f,guard(s<0?[317,369,370,368,371,470,318,470]:[604,367,657,367,657,465,605,466]),
    x,b,.128,1.529,h)
  border(f,x,b,.141,1.549,h,.087,.083,fern)
  box(x,b+h/2,.166,.074,h,.059,fern)
  grille(f,x,b+.024,.231,1.497,h-.048)
  for(const a of sides){
    const u=x+a*.891
    box(u,b+1.468,.133,.175,3.123,.242,cream)
    box(u+a*.083,b+1.419,.228,.04,3.044,.111,rose)
    box(u+a*.08,b+2.947,.144,.294,.309,.302,cream)
  }
  for(const [v,w,t,d,m] of [[-.07,2.023,.139,.351,cream],[2.987,1.896,.145,.289,cream],
    [3.167,1.773,.245,.18,cream],[3.331,2.031,.091,.263,rose],[3.402,2.247,.093,.423,cream],
    [3.473,2.185,.083,.514,stone]]){
    box(x,b+v,d*.5,w,t,d,m)
  }
  // Half-round vents below the ironwork.
  const vent=new T.Shape()
  vent.absellipse(0,0,.627,.191,0,PI,false,0);vent.closePath()
  f.solid(x,y+.104,.118,new T.ShapeGeometry(vent,10),dark)
  for(let j=-4;j<=4;j++){
    const h=.189*Math.sqrt(1-(j/5)**2)
    box(x+j*.125,y+.103+h*.5,.135,.018,h,.022,metal)
  }
}

function guardDoor(w,f,c,y,rose){
  const {box}=f
  const bottom=y+.267,r=1.128,spring=bottom+3.397
  box(c,y+.176,.344,2.563,.18,.704,stone)
  box(c,y+.257,.34,2.478,.046,.742,cream)
  protect(w,f,c,.344,2.524,.698,.291)
  box(c,bottom+1.699,.066,2*r+.068,3.431,.163,dark)
  surface(f,guard([448,378,529,378,529,500,450,500]),c,bottom,.152,r*2,3.399)
  const semi=new T.CircleGeometry(r,36,0,PI),{uv,position}=semi.attributes
  for(let i=0;i<uv.count;i++){
    uv.setXY(i,(488.6+position.getX(i)*35.6)/960,1-(377.42-position.getY(i)*36.06)/566)
  }
  f.solid(c,spring,.151,semi,'mg-guard')
  arch(f,c,spring,.162,r-.112,.127,.084,fern)
  arch(f,c,spring,.201,r+.014,.179,.105,cream)
  arch(f,c,spring,.293,r+.159,.059,.067,rose)
  arch(f,c,spring,.193,r-.217,.039,.031,trim)
  box(c,spring+.529,.205,.092,1.061,.092,fern)
  const stoneKey=new T.Shape([[-.101,0],[.101,0],[.209,.428],[-.209,.428]].map(p=>new T.Vector2(...p)))
  f.solid(c,spring+r-.049,.218,new T.ExtrudeGeometry(stoneKey,{depth:.222,bevelEnabled:false}),cream)
  for(const s of sides){
    const x=c+s*(r+.114)
    box(x,bottom+1.68,.163,.183,3.49,.32,cream)
    box(x,spring,.191,.276,.113,.378,cream)
    box(x+s*.102,bottom+1.644,.292,.029,3.459,.069,rose)
    const a=c+s*.564
    for(const [b,h] of [[.729,1.927],[2.828,.324]]){
      border(f,a,bottom+b,.174,.842,h,.056,.065,0x233731)
      border(f,a,bottom+b+.083,.193,.703,h-.166,.022,.028,trim)
    }
    box(c+s*1.057,bottom+1.695,.203,.097,3.377,.107,fern)
    box(c+s*.045,bottom+1.695,.197,.077,3.374,.11,0x203730)
    f.ball(c+s*.118,bottom+1.198,.264,.051,.052,.064,0xa1814f,8)
    // Narrow engaged columns in the older stone doorway.
    const b=c+s*1.978
    box(b,y+.485,.281,.657,.78,.541,stone)
    box(b,y+.924,.278,.702,.125,.59,cream)
    f.column(b,y+2.92,.288,.217,.265,3.882,cream,18)
    for(const [v,a,r,t] of [[.989,.301,.314,.088],[1.078,.259,.299,.077],
      [4.845,.253,.235,.087],[4.956,.289,.248,.148],[5.099,.319,.299,.168]])
      f.column(b,y+v,.283,a,r,t,cream,16)
    for(const a of sides){
      ring(f,b+a*.195,y+5.063,.486,.088,.023,cream,12)
      f.ball(b+a*.195,y+5.066,.49,.036,.038,.043,stone)
    }
    for(const [h,width,t,d] of [[5.214,.666,.113,.642],[5.367,.761,.196,.713],[5.516,.869,.112,.781]]){
      box(b,y+h,d/2,width,t,d,cream)
    }
    protect(w,f,b,.287,.66,.585)
    sentryWindow(f,c+s*4.023,y,s,rose)
  }
  for(const t of [.508,2.751,3.246,3.373])box(c,bottom+t,.187,r*2,.076,.109,fern)
  // A low louvred door vent, bell box and the narrow side entrance.
  box(c+2.608,y+.684,.139,.436,.987,.161,metal)
  for(let i=0;i<11;i++)box(c+2.608,y+.29+.079*i,.224,.392,.024,.036,trim,0,-.189)
  box(c+2.61,y+1.418,.187,.207,.247,.087,bronze)
  f.ball(c+2.61,y+1.416,.238,.033,.033,.014,0xc4aa76)
  box(c+1.34,y+4.525,.364,.147,.133,.149,0x933824)
  box(c+6.226,y+1.507,.107,1.067,2.786,.203,dark)
  border(f,c+6.226,y+.146,.201,1.105,2.823,.105,.19,stone)
  box(c+6.226,y+1.517,.214,.895,2.593,.045,0x26342c)
  box(c+5.913,y+1.37,.252,.115,.062,.073,bronze)
}

function portico(w,f,c,y,rose){
  const {box}=f
  // The forward edge of the porch sits four metres out in the square.
  box(c,y+.021,2.123,17.834,.173,4.266,stone)
  box(c,y+.078,2.073,17.635,.087,4.173,'paving')
  for(let j=-10;j<=10;j++)box(c+.832*j,y+.122,2.084,.007,.003,4.129,0xb7a68c)
  for(let j=1;j<=5;j++)box(c,y+.122,.68*j,17.624,.003,.008,0xb7a68c)
  box(c,y+5.863,.093,16.792,1.907,.216,cream)
  box(c,y+6.117,1.988,16.791,.572,4.031,cream)
  for(let i=-13;i<=13;i++)box(c+i*.612,y+5.745,1.902,.193,.219,3.864,oak)
  for(const s of sides){
    box(c+s*7.915,y+2.955,.253,.906,5.692,.469,rose)
    box(c+s*7.915,y+5.791,.269,1.139,.278,.596,cream)
    protect(w,f,c+s*7.915,.233,.954,.456)
  }
  guardDoor(w,f,c,y,rose)
  const shaft=doricShaft()
  const capital=turn([[.378,0],[.426,.043],[.41,.084],[.423,.108],[.443,.133],
    [.495,.194],[.524,.235],[.532,.305]],32)
  for(let i=0;i<6;i++){
    const x=c+(i-2.5)*3.166
    f.solid(x,y+.117,3.558,shaft,cream)
    f.solid(x,y+5.56,3.558,capital,cream)
    box(x,y+5.891,3.558,1.083,.138,1.066,rose)
    box(x,y+5.987,3.558,1.162,.091,1.121,cream)
    protect(w,f,x,3.558,.86,.86)
  }
  for(const [at,height,width,d,m] of [[6.267,.521,16.987,4.08,rose],[6.558,.074,17.071,4.141,cream],
    [6.908,.665,16.962,4.031,cream],[7.259,.063,17.128,4.186,rose],
    [7.34,.121,17.361,4.271,cream],[7.468,.153,17.726,4.427,stone],[7.573,.081,17.925,4.48,cream]]){
    box(c,y+at,d/2,width,height,d,m)
  }
  // Narrow fluted tablets and the little row of six guttae below each.
  for(let j=-7;j<=7;j++){
    const x=c+j*1.122
    box(x,y+6.899,4.045,.424,.606,.072,rose)
    for(const a of [-.137,0,.137])box(x+a,y+6.897,4.085,.051,.572,.038,cream)
    box(x,y+6.535,4.106,.491,.067,.109,cream)
    for(let k=0;k<6;k++)f.column(x+(k-2.5)*.074,y+6.458,4.134,.02,.032,.102,cream,6)
  }
  for(const s of sides){
    parapet(f,c+s*5.02-2.955,c+s*5.02+2.955,y+7.636,3.812,2,.624,.357)
    lantern(f,c+s*8.262,y+7.461,s)
    for(let j=0;j<3;j++){
      const z=.578+j*1.225
      box(c+s*8.494,y+6.925,z,.112,.62,.409,rose)
      for(const e of [-1,0,1])box(c+s*8.563,y+6.919,z+e*.13,.042,.565,.034,cream)
    }
    box(c+s*7.985,y+7.701,1.928,.515,.151,3.802,cream)
    box(c+s*7.985,y+8.453,1.928,.529,.094,3.794,cream)
    for(let j=0;j<9;j++)f.solid(c+s*7.985,y+7.777,.269+j*.385,baluster,cream)
  }
  // The second, narrower line of stonework is behind the openwork.
  box(c,y+7.947,-.82,14.218,1.261,2.331,cream)
  box(c,y+8.619,-.814,14.503,.134,2.535,stone)
  parapet(f,c-6.721,c+6.721,y+8.689,.221,4,.589,.31)
  for(const s of sides)f.ball(c+s*6.73,y+9.803,.22,.246,.253,.246,cream,13)
  clock(f,c,y+6.636)
  royalArms(f,c,y+7.684)
}

function officeWindow(f,x,y,open){
  const {box}=f,b=y+1.934
  box(x,b+.995,.058,1.326,2.059,.134,dark)
  border(f,x,b,.133,1.317,2.021,.13,.157,cream)
  for(const [v,l,h,d] of [[-.108,1.662,.155,.264],[2.183,1.741,.119,.243],
    [2.276,1.857,.084,.352],[2.348,1.987,.086,.425]]){
    box(x,b+v,d/2,l,h,d,cream)
  }
  const sh=guard([884,361,920,361,921,434,884,435])
  for(const s of sides){
    const u=x+s*.307
    if(!open){
      surface(f,sh,x,b+.053,.135,1.195,1.922)
      break
    }
    box(u,b+.968,.136,.589,1.926,.044,'glass')
    for(const h of [.658,1.293])box(u,b+h,.178,.592,.034,.057,fern)
    box(x+s*.884,b+.554,.193,.566,.941,.121,fern)
    for(let k=0;k<13;k++)box(x+s*.885,b+.147+k*.067,.265,.48,.034,.052,trim,0,.41)
    box(u,b+1.492,.173,.591,.979,.108,fern)
    for(let k=0;k<14;k++)box(u,b+1.064+k*.062,.233,.5,.033,.05,trim,0,.31)
  }
  border(f,x,b+.038,.187,1.218,1.954,.048,.073,fern)
  box(x,b+1.025,.195,.056,1.928,.078,fern)
  box(x,b+1.022,.216,1.185,.052,.074,fern)
}

function entrance(f,x,y,office){
  const {box}=f
  const w=office?1.466:1.783,h=office?3.201:2.318
  box(x,y+h/2,.067,w+.13,h,.139,dark)
  for(const s of sides){
    const u=x+s*w*.241
    box(u,y+h*.466,.141,w*.472,h*.928,.087,office?fern:metal)
    box(u,y+h*.59,.193,w*.402,h*.569,.041,office?0x263e35:'glass')
    border(f,u,y+.204,.204,w*.378,.489,.037,.042,office?trim:0x5c564b)
    box(x+s*.104,y+1.193,.227,.028,.453,.05,0xad8d52)
    box(x+s*(w/2+.104),y+h*.536,.147,.153,h*1.088,.285,cream)
  }
  box(x,y+h+.161,.093,w,.521,.158,0x252c2c)
  border(f,x,y+h-.101,.162,w+.066,.573,.082,.162,cream)
  for(const [v,d,t,e] of [[.57,.267,.151,.381],[.694,.328,.098,.533],[.79,.409,.088,.648]])
    box(x,y+h+v,d*.5,w+e,t,d,cream)
  if(office){
    box(x,y+5.116,.106,1.656,.625,.198,stone)
    border(f,x,y+4.819,.199,1.612,.591,.052,.053,cream)
    for(const s of sides){
      f.ball(x+s*.857,y+5.084,.196,.095,.159,.08,cream)
      box(x+s*.966,y+2.426,.157,.17,.222,.131,metal)
    }
  }
}

function westBays(f,y){
  const {box}=f
  // The western wing has two rows of apertures and white iron balconies.
  for(const [i,x] of [7.59,12.511,17.502,22.343,26.682,30.53].entries()){
    const high=i===3||i===5
    const b=y+3.291
    box(x,b+.917,.056,1.599,1.956,.118,dark)
    surface(f,guard([13,317,57,317,57,382,13,383]),x,b,.126,1.462,1.887)
    border(f,x,b,.147,1.567,1.99,.115,.182,cream)
    for(const z of [.064,.663,1.301,1.913])box(x,b+z,.19,1.481,.047,.049,0xdac8a7)
    box(x,b+.989,.188,.046,1.932,.059,0xe2d9bd)
    box(x,b+2.148,.153,1.856,.166,.243,cream)
    box(x,b+2.284,.182,2.063,.112,.406,cream)
    box(x,b-.126,.208,2.062,.133,.508,cream)
    if(high){
      box(x,b-.081,.463,2.243,.137,.998,cream)
      for(const j of [0,.292,.538,.842])box(x,b+j,.931,2.126,.035,.035,0xe1dfce)
      for(const s of sides){
        box(x+s*1.041,b+.417,.935,.034,.835,.034,cream)
        box(x+s*1.041,b+.849,.491,.038,.039,.887,cream)
        box(x,b+.415,.949,2.221,.031,.032,0xe9e2cf,s*.352)
      }
    }else grille(f,x,b+.09,.226,1.429,1.786)
    if(i===2||i===4||i===0){
      entrance(f,x,y,false)
    }else{
      box(x,y+1.293,.061,1.724,2.217,.129,'glass')
      border(f,x,y+.209,.13,1.831,2.277,.14,.208,cream)
      for(let j=-1;j<=1;j++)box(x+j*.42,y+1.333,.205,.057,2.136,.044,0x837563)
      for(const v of [.268,1.913,2.388])box(x,y+v,.206,1.667,.05,.079,metal)
      box(x,y+2.59,.217,2.077,.121,.491,cream)
    }
  }
}

function cafe(w,f,x,y){
  const {box}=f,z=2.327
  box(x,y+.07,z,.56,.134,.56,0x625f56)
  f.column(x,y+1.333,z,.032,.045,2.642,bronze)
  f.column(x,y+2.723,z,.105,2.033,.59,0xf9eed7,8)
  f.column(x,y+3.063,z,.061,.069,.136,bronze,8)
  for(let k=0;k<8;k++){
    const a=(k+.5)*PI/4
    const b=V(x+2.006*sin(k*PI/4),y+2.422,z+2.006*cos(k*PI/4))
    rod(f,V(x,y+2.993,z),b,.019,bronze)
    const edge=new T.BoxGeometry(1.561,.146,.022).rotateY(a)
    f.solid(x+1.866*sin(a),y+2.361,z+1.866*cos(a),edge,0xf3e8ce)
  }
  // Small groups of two under the canopy, with linen falling over
  // the tabletop edge and the thin dark backs of metal dining chairs.
  for(const s of sides){
    const a=x+s*.899
    f.column(a,y+.375,z,.041,.059,.762,metal)
    f.column(a,y+.052,z,.221,.254,.091,metal)
    box(a,y+.764,z,.901,.055,.837,0xfcf7ed)
    for(const b of sides){
      box(a+b*.449,y+.635,z,.021,.262,.84,0xf2eadd)
      box(a,y+.633,z+b*.413,.906,.261,.021,0xf5ece1)
      const v=z+b*.728
      for(const e of sides){
        for(const t of sides)box(a+e*.192,y+.223,v+t*.195,.027,.452,.027,metal)
        box(a+e*.197,y+.664,v+b*.204,.022,.46,.029,metal,0,b*.091)
        box(a,y+.671,v+b*.205,.552,.022,.022,metal,e*.766)
      }
      box(a,y+.453,v,.439,.06,.441,0x584638)
      box(a,y+.88,v+b*.225,.438,.057,.033,metal)
      f.column(a,y+.801,z+b*.277,.137,.101,.018,0xeae9db,12)
      f.column(a+.244,y+.853,z+b*.191,.043,.038,.127,0xa0afb0,8)
    }
  }
  protect(w,f,x,z,2.631,1.929,1.08)
  protect(w,f,x,z,.477,.465)
}

function wings(w,f,c,y,top){
  const {box}=f
  for(const [l,r,left] of [[0,c-8.425,true],[c+8.425,f.L,false]]){
    const x=(l+r)/2,span=r-l,mat=left?cream:stone
    box(x,y+2.914,.002,span,6.108,.065,mat)
    const roof=y+6.186
    if(roof>top)box(x,(roof+top)/2,-.804,span,roof-top,1.66,mat)
    for(const [h,v,d,m] of [[5.929,.137,.213,mat],[6.054,.11,.288,cream],[6.153,.088,.431,cream]]){
      box(x,y+h,.047,span,v,d,m)
    }
    parapet(f,l+.144,r-.144,roof+.014,-.008,7,.367,.341)
  }
  westBays(f,y)
  // Dining terrace on the west, clear of the outer columns.
  for(const a of [22.05,25.883,29.704])cafe(w,f,a,y)
  const door=c+20.036
  entrance(f,door,y,true)
  for(const [j,x] of [c+11.214,c+15.714,door+4.394,door+8.981,door+13.783].entries()){
    officeWindow(f,x,y,j===1||j===3)
    for(const a of (j%2?[0]:[-.69,.695])){
      f.box(x+a,y+.579,.071,.653,.594,.119,metal)
      border(f,x+a,y+.284,.131,.679,.583,.028,.047,bronze)
      for(let i=-3;i<=3;i++)f.box(x+a+i*.074,y+.581,.145,.019,.554,.029,0x4b5045)
    }
  }
}

// The historic Maltese flag hangs from the pole immediately behind
// the crest. Reuse the gate's George Cross artwork and cloth convention.
function flag(w,f,c,y){
  const pole=2.96
  f.column(c,y+11.128,pole,.038,.068,6.921,0xd8d6c7,10)
  f.ball(c,y+14.636,pole,.085,.089,.085,0xc2ac7b)
  const map=w.scene.getObjectByName('Maltese flag')?.material.map
  if(!map)return
  const g=new T.PlaneGeometry(1,1,19,9)
  const mesh=new T.Mesh(g,new T.MeshLambertMaterial({map,side:T.DoubleSide}))
  const [x,z]=f.at(c,pole)
  mesh.position.set(x,y+14.379,z);mesh.rotation.y=f.yaw;mesh.name='Main Guard ensign'
  const {position:p,uv}=g.attributes
  const animate=t=>{
    for(let i=0;i<p.count;i++){
      const a=uv.getX(i),b=uv.getY(i)-1,q=t*2.39-a*7.513+b
      p.setXYZ(i,-.036-2.113*a+.043*sin(q)*a,1.581*b-.513*a*a+.075*a*cos(q),
        .332*a+.138*Math.sqrt(a)*(1.28*sin(q)+.53*sin(2.17*q-b)))
    }
    p.needsUpdate=true;g.computeVertexNormals()
  }
  animate(0)
  g.boundingSphere=new T.Sphere(V(-1.088,-.99,.133),1.831)
  w.scene.add(mesh);w.tick(animate)
}

function curvedFront(f,x,y,d,points,depth,m){
  const shape=new T.Shape(points.map(p=>new T.Vector2(...p)))
  f.solid(x,y,d,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}),m)
}

// A shallow concave cornice spans the two rusticated columns. Its
// projecting corners and the moulded bowl follow different curves.
function canopy(f,x,y,d,half,t,depth,m){
  const outline=new T.Shape()
  outline.moveTo(-half,0)
  outline.lineTo(half,0);outline.lineTo(half,-depth)
  outline.quadraticCurveTo(0,-depth+.758,-half,-depth)
  outline.closePath()
  f.solid(x,y,d,new T.ExtrudeGeometry(outline,{depth:t,bevelEnabled:false,curveSegments:14}).rotateX(-PI/2),m)
}
function basin(f,x,y,d,points,m){
  const shape=new T.LatheGeometry(points.map(([r,h])=>new T.Vector2(r,h)),30,-PI/2,PI)
  shape.scale(1,1,.774)
  f.solid(x,y,d,shape,m)
}

function spout(f,x,y,side){
  const {ball,box}=f
  // Scrolls curl into a sculpted lion mask immediately above the pan.
  for(const s of sides){
    const a=x+s*.538
    ring(f,a,y+1.686,1.244,.221,.073,stone,17)
    ball(a,y+1.674,1.235,.119,.128,.133,cream)
    box(x+s*.627,y+1.908,1.119,.181,.479,.191,cream,s*.566)
    for(let j=0;j<4;j++)
      ball(x+s*(.211+.025*cos(j)),y+1.486+j*.128,1.353,.093,.137,.107,stone,6)
  }
  ball(x,y+1.684,1.321,.226,.262,.206,stone,10)
  for(const s of sides){
    ball(x+s*.097,y+1.765,1.481,.107,.045,.07,cream)
    ball(x+s*.091,y+1.736,1.507,.043,.029,.032,bronze)
    ball(x+s*.067,y+1.642,1.541,.082,.074,.068,cream)
  }
  ball(x,y+1.694,1.591,.057,.043,.052,bronze)
  circle(f,x,y+1.542,1.552,.074,dark,.134,10)
  ring(f,x,y+1.542,1.629,.064,.012,bronze,12)
  // The winged creature faces the other fountain on the opposite corner.
  ball(x,y+2.234,1.285,.157,.308,.203,stone,9)
  ball(x+side*.079,y+2.523,1.372,.114,.158,.143,cream)
  ball(x+side*.153,y+2.48,1.492,.089,.083,.122,stone)
  for(const a of sides){
    const outline=[[.042,.047],[.309,.318],[.546,.304],[.618,.169],
      [.604,-.096],[.482,-.253],[.438,-.079],[.319,-.144],[.193,-.137]]
    curvedFront(f,x,y+2.299,1.183,outline.map(([u,h])=>[a*u,h]),.102,stone)
    for(let j=0;j<5;j++){
      const q=j*.052
      rod(f,V(x+a*(.169+q),y+2.461+q*.48,1.31),
        V(x+a*(.234+q*1.503),y+2.26-.836*q,1.297),.042,cream,5)
    }
    rod(f,V(x+a*.066,y+2.088,1.318),V(x+a*.128,y+1.963,1.388),.044,stone)
  }
}

function fountain(w,f,x,y,side){
  const {box,ball}=f
  // Three steps follow the curved lip, with a squared backing folded
  // against the outer wall. The side entrances stay clear of the return.
  const reach=1.756
  basin(f,x,y,reach,[[2.724,-.148],[2.724,.089],[2.52,.089],[2.52,.195],[2.308,.195],
    [2.308,.294],[1.851,.294],[1.793,.407],[1.788,.486],[1.832,.689],[1.862,.808],
    [1.897,.929],[1.841,1.017],[1.917,1.072],[1.92,1.145],[1.719,1.159],[1.683,.986],[.002,.954]],cream)
  basin(f,x,y,reach,[[.001,.983],[1.668,.983]],0x657d70)
  for(const [t,h,b,q] of [[5.369,.102,.025,1.753],[4.969,.135,.128,1.762],
    [4.6,.107,.247,1.757],[3.634,.729,.668,1.803],[3.842,.127,1.091,1.809]]){
    box(x,y+b,q/2,t,h,q,cream)
  }
  box(x,y+3.358,.497,3.625,4.555,.926,stone)
  box(x,y+2.072,1.04,1.696,1.613,.186,stone)
  box(x,y+2.724,1.104,.984,.199,.416,cream)
  box(x,y+2.847,1.101,1.106,.079,.503,cream)
  // A suspended stone drapery with folded edges and a scalloped head.
  box(x,y+3.753,1.027,1.533,1.737,.203,cream)
  for(const s of sides){
    for(let j=0;j<3;j++){
      rod(f,V(x+s*(.758-j*.067),y+4.603,1.175),
        V(x+s*(.861-j*.063),y+3.129+j*.041,1.216),.044,stone)
    }
    for(let j=0;j<2;j++){
      const pts=[]
      for(let k=0;k<8;k++){
        const a=k/7
        pts.push(V(x+s*a*.74,y+4.629-j*.059-.174*sin(a*PI),1.176+j*.033))
      }
      f.solid(0,0,0,new T.TubeGeometry(new T.CatmullRomCurve3(pts),9,.039,5,false),stone)
    }
    const a=x+s*1.321
    box(a,y+1.289,1.42,.657,.265,.707,cream)
    f.column(a,y+3.102,1.418,.217,.287,3.418,cream,16)
    for(let j=0;j<5;j++){
      const r=.307-j*.009
      f.column(a,y+1.652+j*.626,1.418,r,r+.009,.183,stone,16)
    }
    f.column(a,y+1.419,1.418,.282,.322,.086,stone,16)
    f.column(a,y+4.823,1.418,.307,.216,.151,stone,16)
    box(a,y+4.952,1.41,.651,.125,.662,cream)
    box(a,y+5.043,1.422,.781,.077,.801,stone)
    if(s===side){
      ring(f,a,y+1.669,1.766,.162,.081,cream,14)
      box(a,y+1.368,1.838,.308,.372,.333,stone)
    }
  }
  spout(f,x,y,side)
  // The alternating recessed fascia and large dentils describe the
  // concave transition between the canopy and the shield above it.
  for(const [b,t,h,d,m] of [[5.064,.103,1.749,1.874,cream],[5.156,.467,1.677,1.82,stone],
    [5.622,.102,1.867,1.983,cream],[5.817,.161,2.084,2.163,stone],[5.969,.092,2.158,2.209,cream],
    [6.053,.692,1.791,1.762,stone],[6.73,.072,1.857,1.874,cream]]){
    canopy(f,x,y+b,0,h,t,d,m)
  }
  for(let j=-5;j<=5;j++)box(x+j*.349,y+5.766,1.604+.0141*j*j,.219,.151,.386,cream)
  const face=[[0,-.394],[.255,-.232],[.312,.015],[.276,.307],[0,.35],
    [-.276,.307],[-.312,.015],[-.255,-.232]]
  curvedFront(f,x,y+6.416,1.43,face,.122,cream)
  for(const s of sides){
    box(x+s*.142,y+6.439+s*.15,1.559,.249,.237,.038,0x856e52)
    for(const a of [-1,0,1])ball(x+s*.133+a*.058,y+6.429-s*.143,1.571,.019,.029,.021,bronze,5)
    ball(x+s*.426,y+6.432,1.42,.11,.308,.115,cream)
    ring(f,x+s*.573,y+6.204,1.469,.105,.035,stone,14)
  }
  box(x,y+6.757,1.49,.413,.092,.173,cream)
  for(let i=-2;i<=2;i++)ball(x+.081*i,y+6.841,1.482,.039,.064,.038,stone)
  protect(w,f,x,.901,4.671,1.878)
  // The third step projects beyond the bowl. It can be cleared by a
  // jump, while the upper lip itself remains a solid barrier.
  protect(w,f,x,2.007,4.539,.686,.32)
  protect(w,f,x,2.578,3.976,.464,.32)
  protect(w,f,x,2.983,3.209,.429,.32)
  protect(w,f,x,3.326,2.09,.367,.32)
  protect(w,f,x,2.109,3.694,1.409)
  protect(w,f,x,2.803,2.982,.753)
}

export function mainGuard(w,f,top){
  const c=41.055,y=f.grade(c)
  const rose=w.mats.light.clone()
  rose.color.multiply(new T.Color(.994,.784,.738))
  rose.name='Main Guard • rose limewash'
  portico(w,f,c,y,rose)
  wings(w,f,c,y,top)
  flag(w,f,c,y)
  fountain(w,f,2.671,f.grade(2.67),-1)
  fountain(w,f,f.L-2.291,f.grade(f.L-2.29),1)
}
