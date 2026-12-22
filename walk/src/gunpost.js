// Gunpost Bar and the public walk at the St Sebastian bend. Axes for
// the bell-mouthed stair, the tower and the artillery wall are distinct.
import * as T from 'three'
import {surface} from './storefront.js'
import {sallyTop as road} from './bavariaGrade.js'
import {gunpostTop as deck,gunpostRim as rim,gateAt,rampLeft,rampRight} from './gunpostGrade.js'

const red=0x932e26,rust=0x7a2820,green=0x1c543f,cream=0xedd8ae,
  dark=0x26241d,steel=0x42453e,canvas=0x315352,iron='iron',lime='light'
const photo=xy=>['bv-gunpost',960,1439,xy]
const addMass=(w,pts,base,cap,mat)=>{
  const [x,z]=pts[0],shape=new T.Shape(pts.map(([a,b])=>new T.Vector2(a-x,z-b)))
  const g=new T.ExtrudeGeometry(shape,{depth:cap-base,bevelEnabled:false})
  w.mesh(g.rotateX(-Math.PI/2),mat,x,base,z)
}
function lookout(w,front){
  const f=front([745.64,-307.16],[746.39,-303.19])
  const W=f.L,D=3.79,H=9.71
  const box=(u,y,d,b,h,t,m)=>f.box(u,deck+y,d,b,h,t,m)
  box(W/2,H/2-.12,-D/2,W,H+.24,D,'stone')
  w.block(...f.at(W/2,-D/2),W,D,f.yaw)
  box(W/2,1.747,.01,W+.028,3.5,.051,0xd6cbb3)
  box(W/2,1.732,-D/2,W+.043,3.462,D+.029,'light')
  // The second opening is offset toward the return. Only the top part
  // of the exposure is clear of poles and shade cloth.
  surface(f,photo([494,234,692,132,708,449,482,502]),W/2,deck+4.963,.01,W,H-4.963)
  for(const [u,h,a] of [[W*.507,5.789,.898],[W*.747,3.678,.8]]){
    box(u,h+.56,.042,a+.105,1.22,.062,0xb4a07d)
    box(u,h+.56,.074,a,1.103,.038,0x191f17)
    box(u,h+.56,.097,a*.77,1.044,.023,0x1d332a)
    box(u,h-.008,.11,a+.13,.06,.154,lime)
    for(let i=0;i<=5;i++)box(u-a*.5+i*a/5,h+.55,.143,.022,1.132,.028,green)
    for(const y of [h,h+1.11])box(u,y,.126,a+.042,.032,.064,green)
  }
  box(1.432,1.151,.038,.967,2.33,.065,cream)
  box(1.432,1.127,.075,.85,2.255,.072,0x24352b)
  for(let j=0;j<7;j++)box(1.079+j*.118,1.117,.122,.106,2.224,.045,green)
  for(const y of [.191,1.038,2.072])box(1.425,y,.152,.836,.108,.054,0x224736)
  f.ball(1.754,deck+1.03,.208,.053,.053,.054,0xb59850)
  for(const [u,h,b,a,uv] of [[2.485,1.42,.498,.65,[635,654,667,655,667,693,635,694]],
      [1.986,1.562,.41,.36,[610,661,633,659,633,683,610,685]]]){
    box(u,h+a/2,.074,b+.046,a+.044,.064,lime)
    surface(f,photo(uv),u,deck+h,.113,b,a)
  }
  const disc=new T.CylinderGeometry(.197,.197,.103,24).rotateX(Math.PI/2)
  f.solid(3.011,deck+3.271,.127,disc,'light')
  f.ball(3.011,deck+3.271,.213,.035,.035,.06,dark)
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6
    f.box(3.011+.145*Math.sin(a),deck+3.271+.145*Math.cos(a),.181,.014,.046,.012,steel,-a)
  }
  f.box(2.071,deck+3.53,.667,.162,.206,1.369,'wood',0,.214)
  f.box(2.071,deck+3.304,.306,.113,.525,.127,steel,0,.768)
  f.column(1.042,deck+H+.097,-.287,.031,.033,.263,steel)
  f.column(1.042,deck+H+.23,-.287,.066,.05,.04,iron)
  const side=front(f.at(W),f.at(W,-D))
  side.box(1.12,deck+1.178,.027,1.07,2.344,.068,cream)
  side.box(1.12,deck+1.143,.075,.934,2.292,.037,0x27342c)
  for(const y of [.622,1.75])side.box(1.117,deck+y,.108,.742,.897,.05,green)
  // Narrow slot under the concrete cantilever on the seaward side.
  side.box(3.431,deck+H-1.42,.013,.684,.698,.051,dark)
  side.box(3.425,deck+H-1.005,.153,.764,.142,.337,'light')
}
function globe(f,u,d){
  f.column(u,deck+1.763,d,.066,.091,1.725,green,10)
  for(const h of [1.048,2.571,2.62])f.column(u,deck+h,d,.087,.091,.053,0x183d31)
  f.ball(u,deck+2.769,d,.151,.168,.151,0xf2f1e6,12)
}
// Split the paint at the same radii as the stone. Each strip contains
// the horizontal tread, the rounded nosing and the vertical riser.
function stairFlight(w,front){
  const f=front(gateAt(0),gateAt(1)),rad=6,run=.32,rise=(deck-road)/8
  for(const [l,r,m] of [[-.306,-.069,lime],[-.069,.069,red],[.069,.306,lime]]){
    const p=[],ix=[],n=10
    const point=(a,R,y)=>[R*Math.sin(a),y,R*Math.cos(a)-rad]
    for(let j=0;j<8;j++){
      const R=rad+run*j,y=deck+.033-j*rise
      for(let k=0;k<=n;k++){
        const a=l+(r-l)*k/n,I=p.length/3
        p.push(...point(a,R-.014,y),...point(a,R+run-.016,y),
          ...point(a,R+run,y-.014),...point(a,R+run,y-rise-.027))
        if(k)for(let t=0;t<3;t++){
          const i=I+t
          ix.push(i-4,i-3,i,i-3,i+1,i)
        }
      }
      for(const a of [l,r]){
        const I=p.length/3
        p.push(...point(a,R,y),...point(a,R+run,y),...point(a,R+run,road-.03),...point(a,R,road-.03))
        ix.push(I,I+1,I+2,I,I+2,I+3)
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals()
    f.solid(0,0,0,g,m)
  }
  const edge=(u,d)=>f.at(u,d)
  // Little retaining walls on the street side, with separate inset ramp.
  const cheek=front(edge(-1.86,-.26),edge(-2.617,2.243))
  cheek.box(cheek.L/2,road+.948,0,cheek.L+.09,1.962,.206,rust)
  cheek.box(cheek.L/2,road+1.96,0,cheek.L+.118,.094,.241,cream)
  w.fence(...cheek.at(0),...cheek.at(cheek.L),.226)
  const ramp=new T.BufferGeometry(),rp=[]
  for(const d of [-.028,2.246,4.86]){
    const y=deck+.034-Math.max(0,d)*1.36/4.86
    for(const u of [rampLeft(d),rampRight(d)])rp.push(u,y,d,u,road-.029,d)
  }
  ramp.setAttribute('position',new T.Float32BufferAttribute(rp,3))
  const idx=[]
  for(const k of [0,4]){
    for(const n of [0,2])idx.push(k+n,k+n+1,k+n+4,k+n+4,k+n+1,k+n+5)
    idx.push(k,k+4,k+2,k+2,k+4,k+6)
  }
  ramp.setIndex(idx);ramp.computeVertexNormals()
  f.solid(0,0,0,ramp,0xad5140)
  for(const d of [.053,2.388,4.73])f.column(rampRight(d),deck-d*.28+.414,d,.019,.021,.884,green)
  const rail=front(edge(rampRight(0),0),edge(rampRight(4.86),4.86))
  rail.box(rail.L/2,(deck+road)/2+.866,0,Math.hypot(rail.L,1.36),.046,.043,green,-Math.atan2(1.36,rail.L))
  w.fence(...rail.at(0),...rail.at(rail.L),.076)
  for(const [start,end] of [[-.254,2.246],[2.246,4.86]])
    w.fence(...edge(rampLeft(start),start),...edge(rampLeft(end),end),.085)
  for(let i=0;i<10;i++){
    const a=1.833+i*.144
    f.box(a,deck+.49,-.103,.019,.953,.018,red)
    if(i%3===1)f.solid(a,deck+.948,-.1,new T.TorusGeometry(.083,.009,5,12),red)
  }
  for(const h of [.061,.834,1.044])f.box(2.589,deck+h,-.105,1.563,.028,.032,red)
  w.fence(...edge(1.786,-.16),...edge(3.425,-.16),.082)
  for(const side of [-1,1]){
    const X=side*1.227
    for(const [h,b,t,c] of [[.139,.315,.3,cream],[1.061,.136,.335,rust]]){
      f.box(X,deck+h,-.124,1.272,b,t,c)
    }
    for(const x of [.681,1.738])f.box(side*x,deck+.578,-.118,.171,1.004,.318,cream)
    for(let i=0;i<6;i++)f.box(side*(.762+.164*i),deck+.61,-.002,.027,.896,.033,rust)
    w.fence(...edge(.61*side,-.131),...edge(side*1.864,-.131),.292)
    globe(f,side*.845,-.143)
    globe(f,side*1.778,-.159)
  }
  // The red gates are folded back. Only the central 1.22 m gap is open.
  surface(f,photo([457,704,531,704,531,746,457,746]),.966,deck+.542,.044,.677,.386,null,.266)
  f.box(-1.111,deck+.862,.06,.617,.169,.043,0xe2d9ba)
  surface(f,photo([216,705,280,705,280,721,216,721]),-1.111,deck+.789,.084,.609,.147)
  f.box(-1.223,deck+.278,.098,.349,.51,.044,0x49352a)
  surface(f,photo([223,756,260,758,258,811,221,809]),-1.223,deck+.033,.124,.335,.475)
}
// A traced outline keeps the sky and pavement out of the little painted
// advertising board. UVs refer directly to the unaltered Commons image.
function paintedSigns(w,front){
  const a=gateAt(1.494,4.605),b=gateAt(2.494,4.305),f=front(a,b)
  const trace=(list,u,height,wide,d)=>{
    const xs=list.map(p=>p[0]),ys=list.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys)
    const s=wide/(Math.max(...xs)-x),h=height/(Math.max(...ys)-y)
    const shape=new T.Shape(list.map(([a,b])=>new T.Vector2((a-x)*s,height-(b-y)*h)))
    const g=new T.ShapeGeometry(shape),uv=g.attributes.uv,p=g.attributes.position
    for(let i=0;i<p.count;i++)uv.setXY(i,(x+p.getX(i)/s)/960,1-(y+(height-p.getY(i))/h)/1439)
    f.solid(u,road,d-.022,new T.ExtrudeGeometry(shape,{depth:.022,bevelEnabled:false}),0x604126)
    f.solid(u,road,d+.003,g,'bv-gunpost')
  }
  trace([[828,1438],[817,1375],[798,1342],[807,1254],[817,1211],[761,1160],[731,1080],
    [707,1050],[699,1003],[717,959],[711,920],[722,897],[700,862],[704,814],[729,790],[759,787],
    [789,809],[796,847],[774,883],[751,894],[750,934],[780,950],[818,928],[837,919],[802,885],
    [797,853],[813,817],[843,794],[880,784],[913,814],[920,860],[889,897],[894,913],[916,903],
    [945,920],[957,958],[952,1058],[939,1149],[958,1192],[953,1438]],.365,1.576,.684,0)
  trace([[570,1438],[580,1375],[604,1289],[648,1213],[690,1179],[722,1185],[766,1234],[791,1344],
    [798,1438]],-.062,.678,.543,.043)
  f.box(.611,road+.593,-.114,.051,1.292,.063,'wood',0,.147)
  w.block(...f.at(.487,-.035),1.09,.226,f.yaw)
}
function dining(w,front,at,count,width,depth){
  const f=front(at[0],at[1]),d=-depth/2,n=count
  // Individual cambered panels hang under the tubular shade frame.
  for(let i=0;i<=count;i++){
    const u=i*width/n
    for(const v of [-depth,0]){
      f.column(u,deck+1.357,v,.027,.03,2.697,green,7)
      w.block(...f.at(u,v),.078,.078)
    }
    f.box(u,deck+2.669,d,.047,.058,depth+.061,steel)
    if(i===count)continue
    const span=width/n
    for(let k=0;k<6;k++){
      const c=(k+.5)/6,h=2.632-.128*Math.sin(Math.PI*c)
      f.box(u+c*span,deck+h,d,span/6+.014,.02,depth-.084,i%2?canvas:0x264a50,-.126*Math.cos(c*Math.PI))
    }
    for(const v of [0,-depth])f.box(u+span/2,deck+2.661,v,span+.025,.067,.041,green)
    for(const v of [-1.338,1.308]){
      const x=u+span*.5,z=d+v
      f.box(x,deck+.752,z,.817,.058,.842,0xd6c8ab)
      f.box(x,deck+.387,z,.082,.696,.069,steel)
      f.box(x,deck+.044,z,.56,.061,.556,steel)
      f.ball(x-.18,deck+.8,z,.087,.029,.084,cream)
      f.column(x+.11,deck+.857,z-.12,.042,.035,.166,0xbba981,7)
      for(const j of [-1,1]){
        f.box(x+j*.622,deck+.451,z,.399,.069,.436,0xc0a585)
        for(const t of [-1,1])f.box(x+j*.622,deck+.197,z+t*.154,.294,.439,.034,0xa9a597)
        f.box(x+j*.827,deck+.659,z,.05,.521,.424,0xc4b696,j*.124)
        for(let m=-1;m<=1;m++)f.box(x+j*.856,deck+.801,z+m*.094,.024,.159,.025,0x7a7464)
      }
      w.block(...f.at(x,z),1.743,.831,f.yaw)
    }
  }
}
function buildings(w,front){
  // The low rectangular annex is fixed by 1335990522. The surface
  // survey shows a much lower and irregular roof north of the tower.
  const annex=[[745.85,-299.44],[756.43,-301.45],[757.23,-297.09],[746.82,-295.02]]
  addMass(w,annex,road-.16,road+4.89,'stone')
  addMass(w,annex,road+4.89,road+5.007,lime)
  const s=front(annex[3],annex[2]),r=front(annex[1],annex[0])
  for(const f of [s,r,front(annex[0],annex[3]),front(annex[2],annex[1])]){
    f.box(f.L/2,road+4.823,.043,f.L+.173,.143,.129,lime)
    f.box(f.L/2,road+4.471,.034,f.L+.081,.073,.091,'dark')
  }
  for(const u of [1.563,4.221,6.592,9.011]){
    s.box(u,road+3.297,.049,.914,.629,.116,'dark')
    s.box(u,road+3.305,.113,.746,.473,.038,0x20251e)
    for(let i=-2;i<=2;i++)s.box(u+i*.131,road+3.305,.149,.019,.489,.028,steel)
    s.box(u,road+3.018,.151,.913,.062,.225,lime)
    r.box(u,deck+1.128,.076,1.831,2.306,.16,0xd4c7a6)
    r.box(u,deck+1.116,.172,1.712,2.183,.054,green)
    for(const j of [-1,1])r.box(u+.405*j,deck+1.331,.206,.728,1.537,.042,'glass')
  }
  const annex2=[[758.9,-316.15],[754.64,-314.4],[752.3,-310.87],[750.08,-310.14],
    [750.81,-306.28],[753.42,-306.72],[754.97,-305.56],[757.54,-304.55],[761.2,-304.1]]
  addMass(w,annex2,deck-.513,deck+2.264,'dark')
  addMass(w,annex2,deck+2.264,deck+2.424,0xba8362)
  for(let j=1;j<8;j++){
    const f=front(annex2[j],annex2[j+1])
    f.box(f.L/2,deck+2.293,.06,f.L+.163,.111,.135,0xbf7553)
    f.box(f.L/2,deck+1.316,.03,f.L-.168,1.623,.061,green)
    f.box(f.L/2,deck+1.329,.069,f.L-.32,1.491,.037,0x242c29)
  }
  // West awning follows the extent of the separate roof, OSM 1335990521.
  dining(w,front,[[731.738,-307.655],[744.21,-307.328]],4,12.374,5.593)
  // The blue shade seen to the right of the tower.
  const f=front([746.286,-302.948],[746.717,-300.131])
  for(const d of [0,-3.575]){
    f.box(1.379,deck+2.627,d,2.835,.052,.044,green)
    for(const u of [0,2.774]){
      f.column(u,deck+1.326,d,.033,.033,2.648,steel)
      w.block(...f.at(u,d),.097,.097)
    }
  }
  for(let j=0;j<2;j++)f.box(1.384,deck+2.617,-.914-j*1.789,2.767,.036,1.762,0x274650)
}
function terrace(w,front){
  const left=gateAt(-2.72),right=gateAt(3.405),toe=[744.79,-294.61],bend=[757.23,-297.09],west=[726.66,-307.274],
    a=[726.66,-314.14],b=[762.24,-298.61]
  addMass(w,[west,left,gateAt(-1.808,-.243),gateAt(0,.026),gateAt(1.817,-.243),right,
    toe,bend,b,[758.9,-316.15],a],road-.094,deck+.009,'paving')
  for(const [l,r] of [[west,left],[right,toe],[toe,bend],[bend,b]]){
    const f=front(l,r)
    f.box(f.L/2,road+.65,0,f.L+.021,1.583,.353,'dark')
    f.box(f.L/2,deck+.483,0,f.L+.035,1.098,.302,cream)
    f.box(f.L/2,deck+1.038,0,f.L+.047,.122,.343,rust)
    w.fence(...l,...r,.356)
    if(r===left||r===toe)for(let i=0;i<2;i++)globe(f,f.L*(i+.278)/2,0)
  }
  // Along the very short bevel between the return and the gate.
  const t=front(left,gateAt(-1.816,-.188))
  t.box(t.L/2,road+1.15,0,t.L+.04,2.418,.287,cream)
  t.box(t.L/2,deck+1.033,0,t.L+.038,.134,.321,rust)
  w.fence(...left,...gateAt(-1.816,-.188),.302)
  const y=front([717.18,-307.407],west)
  for(let i=0;i<14;i++){
    const u=y.L*(i+.5)/14,h=y.grade(u)
    y.box(u,h+.147,0,y.L/14+.019,1.505,.478,'stone')
    y.box(u,h+.921,0,y.L/14+.016,.164,.511,lime)
  }
  w.fence(...y.at(0),...y.at(y.L),.499)
}
function promenade(w,front){
  // Carry the coping, water table and two long courses across the seam
  // with the Sally Port segment, then turn along the surveyed wall.
  for(let j=0;j<rim.length-1;j++){
    const f=front(rim[j],rim[j+1]),n=Math.ceil(f.L/1.431),step=f.L/n
    const top=j===2||j===3?deck:road
    const center=f.L/2
    w.fence(...rim[j],...rim[j+1],j===0?1.813:1.685)
    const shoulder=j===3?road+.49:top-.149
    f.box(center,(-47.05+shoulder)/2,0,f.L+.171,shoulder+47.05,1.403,'dark')
    f.box(center,-38.817,.688,f.L+.143,.187,.213,'stone')
    f.box(center,top-.397,.706,f.L+.166,.241,.195,'light')
    for(let i=0;i<n;i++){
      const u=step*(i+.5),x=f.at(u)[0]
      const level=j===3&&x<726.66?w.ground(...f.at(u,-1.477)):top
      const rail=j===0&&i>=9&&i<=11||j===1&&i>=7&&i<=10
      const cap=level+(rail?.486:.956)
      f.box(u,(cap+top-2.283)/2,0,step+.009,cap-top+2.041,1.422,i%4?'stone':'dark')
      f.box(u,cap-.113,0,step-.005,.216,1.511,'stone')
      f.box(u,cap-.003,0,step-.012,.042,1.571,i%5?'stone':lime)
      if(rail){
        for(const y of [.683,1.044])f.box(u,top+y,-.627,step+.019,.041,.039,0xa89d85)
        for(const q of [-.5,.5])f.column(u+step*q,top+.767,-.627,.021,.024,.596,0x9d9178)
      }
      if(i%5===1)f.box(u,top-1.277,.713,.183,.157,.035,0x48392c)
    }
    if(j>1)continue
    for(const u of j===0?[4.23,9.772,15.315,20.838]:[4.851,10.277,15.703]){
      const d=-2.217
      // Look out to sea from the timber slats. Slender iron standards
      // rise beyond the wooden seat to support the raked back.
      for(const dir of [-1,1]){
        const x=u+dir*.798
        for(const side of [-1,1])f.box(x,road+.233,d+side*.187,.036,.484,.037,steel)
        f.box(x,road+.427,d,.041,.042,.531,steel)
        f.box(x,road+.673,d-.273,.039,.498,.042,steel,0,-.216)
      }
      for(let k=-1;k<=1;k++){
        f.box(u,road+.461,d+k*.147,1.993,.047,.137,0xb69765)
        f.box(u,road+.713+k*.126,d-.246-k*.029,1.993,.104,.039,k?0xad8a58:0xbe9966,0,-.216)
      }
      w.block(...f.at(u,d-.03),2.016,.58,f.yaw)
    }
  }
}
export function gunpost(w,front){
  promenade(w,front)
  terrace(w,front)
  buildings(w,front)
  lookout(w,front)
  stairFlight(w,front)
  paintedSigns(w,front)
}
