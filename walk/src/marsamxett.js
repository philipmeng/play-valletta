import * as T from 'three'
import city from './peninsula.json' with {type:'json'}
import {surface} from './storefront.js'

// Local metres. The 2018 surface survey separates the two rooflines,
// the Carmelite belfry and the small tower lot behind the Anglican nave.
const pi=Math.PI,sides=[-1,1],stone='stone',light='light',dark='dark'
const iron=0x283233,timber=0x433228,bronze=0x877049,glass=0x2b3035,deep=0x211e1a
const ivory=0xe5d8bf,shutter=0x213a34,trim=0xb4a082
const cam=q=>['mx-carmel',960,1280,q],port=q=>['mx-pauls',960,640,q]
const skyline=q=>['mx-dome',960,640,q],spire=q=>['mx-spire',960,1285,q]
const pts=id=>city.lots.find(a=>a[0]===id)[3]
const v=(...a)=>new T.Vector2(...a)
const turn=(p,n=12)=>new T.LatheGeometry(p.map(q=>v(...q)),n)
const ground=(w,p)=>Math.min(...p.map(a=>w.ground(...a)))
const ring=(r,t,n=16)=>new T.TorusGeometry(r,t,5,n)

function cap(f,x,y,d,width,z,m=light){
  f.box(x,y-.118,d,width-.082,.142,z-.058,stone)
  f.box(x,y+.021,d,width,.135,z,m)
}
function border(f,x,y,d,width,h,t,z,m){
  for(const s of sides){
    f.box(x+s*width/2,y+h/2,d,t,h+t,z,m)
    f.box(x,y+(1+s)*h/2,d,width,t,z,m)
  }
}
function poly(f,x,y,d,p,t,m){
  const g=new T.BufferGeometry(),q=p.map(a=>v(...a)),n=q.length
  if(T.ShapeUtils.isClockWise(q))q.reverse()
  const pos=[],index=[]
  for(const a of [0,t,0,t])for(const b of q)pos.push(b.x,b.y,a)
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(q,[]))index.push(a,c,b,a+n,b+n,c+n)
  for(let i=0;i<n;i++){
    const k=2*n+i,l=2*n+(i+1)%n
    index.push(k,l,l+n,k,l+n,k+n)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(index);g.computeVertexNormals()
  f.solid(x,y,d,g,m)
}
function arch(f,x,y,d,r,h,t,z,m,n=11){
  const outline=[]
  for(let k=0;k<=n;k++){
    const a=pi*k/n
    outline.push([(r+t)*Math.cos(a),(h+t)*Math.sin(a)])
  }
  if(r&&h)for(let k=n;k>=0;k--){
    const a=pi*k/n
    outline.push([r*Math.cos(a),h*Math.sin(a)])
  }
  poly(f,x,y,d,outline,z,m)
}
function half(f,x,y,d,r,h,m){
  f.solid(x,y,d,new T.CircleGeometry(1,14,0,pi).scale(r,h,1),m)
}
function rod(f,a,b,r,m,n=7){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),length=u.distanceTo(v)
  const g=new T.CylinderGeometry(r,r,length,n)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.clone().sub(u).normalize()))
  const c=u.lerp(v,.5)
  f.solid(c.x,c.y,c.z,g,m)
}
function pediment(f,x,y,d,width,h,thickness,m=stone){
  const t=Math.atan2(2*h,width),len=Math.hypot(width/2,h)
  poly(f,x,y,d,[[-width/2,0],[width/2,0],[0,h]],thickness,m)
  for(const a of sides){
    const u=x+a*width/4
    f.box(u,y+h*.5,d+thickness+.066,len+.151,.211,.277,light,-a*t)
    f.box(u,y+h*.5+.157,d+thickness+.103,len+.226,.127,.366,stone,-a*t)
  }
  cap(f,x,y,d+thickness+.032,width+.293,.387)
}

// A revolved profile with a non-circular plan. The angle is shared
// between the shell, the raised ribs and the openings of the drum.
function oval(w,x,z,rx,rz,profile,m,n=64){
  const g=turn(profile,n).scale(rx,1,rz)
  w.mesh(g,m,x,0,z)
}
function tangent(front,x,z,rx,rz,a,b){
  const point=t=>[x+rx*Math.cos(t),z+rz*Math.sin(t)]
  return front(point(a+b),point(a-b))
}
function ribbed(w,x,z,rx,rz,h,height,last,n,m){
  const curve=[],limit=Math.acos(last)
  for(let i=0;i<=18;i++){
    const a=limit*i/18
    curve.push([Math.cos(a),h+height*Math.sin(a)])
  }
  oval(w,x,z,rx,rz,curve,m,n*3)
  for(let j=0;j<n;j++){
    const angle=j*2*pi/n,c=Math.cos(angle),s=Math.sin(angle)
    const path=new T.CatmullRomCurve3(curve.map(([r,y])=>new T.Vector3(rx*r*c,y,rz*r*s)))
    w.mesh(new T.TubeGeometry(path,14,n>20?.139:.083,5,false),light,x,0,z)
  }
}
function drum(w,front,x,z,rx,rz,low,high,n,lantern=false){
  const angle=2*pi/n,h=high-low
  oval(w,x,z,rx,rz,[[.97,low-.04],[.97,high]],stone,n*2)
  const base=lantern?.222:.316
  for(const [a,r] of [[low,1.014],[high-.176,1.025]]){
    oval(w,x,z,rx,rz,[[.969,a-base],[r-.009,a-.119],[r,a+.024],[r,a+.146],[.969,a+.169]],light,n*2)
  }
  for(let i=0;i<n;i++){
    const f=tangent(front,x,z,rx,rz,(i+.5)*angle,angle/2),u=f.L/2
    const b=low+h*.183,r=u*(lantern?.542:.516),top=low+h*.721
    const sill=top-b
    f.box(u,(top+b)/2,-.146,2*r,sill,.258,glass)
    half(f,u,top,.008,r,r,glass)
    if(!lantern){
      surface(f,skyline([544,269,551,269,551,284,544,284]),u,b,.017,r*1.977,sill)
      f.box(u,b+sill*.39,.033,.052,sill*.781,.052,iron)
      f.box(u,b+sill*.48,.034,1.893*r,.048,.063,iron)
    }
    arch(f,u,top,.018,r,r,lantern?.085:.135,.098,light,8)
    for(const s of sides)f.box(u+s*(r+.044),(top+b)/2,.055,.095,sill,.125,light)
    f.box(u,b-.086,.019,r*2+.386,.178,.337,light)
    f.box(0,(low+high)/2,.008,lantern?.244:.476,h-.081,.327,light)
    f.box(0,high-.513,.035,lantern?.391:.709,.245,.464,stone)
    if(!lantern)f.box(0,low+.639,.032,.609,1.108,.384,stone)
  }
}
function carmelRoof(w,front){
  const x=530.16,z=-187.375,rx=16.286,rz=12.697,h=18.928
  // The lantern's position and the ellipticity of the drum follow the
  // local surface samples. Masonry texture UVs flow around the shell.
  const m=new T.MeshStandardMaterial({name:'Carmelite dome stone',map:w.mats.light?.map||null,
    color:0xbcae9e,roughness:.89,side:T.DoubleSide})
  m.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',
      '#include <uv_vertex>\n#ifdef USE_MAP\n vMapUv *= vec2(16.,4.75);\n#endif')
  }
  m.customProgramCacheKey=()=>'mx-limestone-dome'
  oval(w,x,z,rx,rz,[[.89,6.089],[.902,8.176],[1.009,9.496],[1.01,10.876]],stone)
  drum(w,front,x,z,rx,rz,10.758,17.976,32)
  oval(w,x,z,rx,rz,[[.975,17.618],[1.026,17.863],[1.041,18.146],
    [1.029,18.249],[1.025,18.508],[1.012,18.736],[1.012,h+.12],[.973,h+.214]],light)
  for(let i=0;i<32;i++){
    const f=tangent(front,x,z,rx*1.018,rz*1.018,(i+.5)*pi/16,pi/32)
    f.box(f.L/2,18.563,.006,f.L+.03,.633,.083,trim)
    for(let j=0;j<5;j++)f.box(j*f.L/5,18.574,.076,j?.092:.252,.569,.119,light)
  }
  ribbed(w,x,z,rx,rz,h,16.126,.262,32,m)
  oval(w,x,z,1,1,[[4.238,33.971],[4.406,34.582],[4.327,34.895],
    [3.958,35.03],[3.805,35.339],[3.889,35.575],[3.283,35.625],[3.265,36.41]],light,40)
  drum(w,front,x,z,3.353,3.353,36.199,42.36,16,true)
  oval(w,x,z,1,1,[[3.08,42.106],[3.51,42.29],[3.582,42.626],[3.036,42.838],
    [2.817,43.846],[2.946,44.059],[2.468,44.315]],stone,40)
  for(let i=0;i<16;i++){
    const a=pi*i/8
    w.ball(x+3.215*Math.cos(a),42.994,z+3.215*Math.sin(a),.232,.29,.238,light,6)
  }
  ribbed(w,x,z,2.714,2.714,44.166,2.256,.24,12,m)
  w.mesh(turn([[.774,46.092],[.804,46.334],[.537,46.512],[.437,47.232],[.568,47.421]],16),light,x,0,z)
  w.ball(x,47.805,z,.536,.586,.536,bronze,10)
  w.box(x,49.548,z,.145,2.868,.134,iron)
  w.box(x,50.021,z,1.845,.132,.144,iron)
  for(const a of sides)w.ball(x+a*.91,50.021,z,.151,.15,.128,bronze,6)
}

function campanile(w,front){
  const x=552.046,z=-178.921,b=9.44,top=25.263,d=3.069
  for(const s of sides)for(const a of sides){
    w.box(x+s*2.344,(top+b)/2,z+a*2.344,1.497,top-b,1.497,stone)
  }
  for(const y of [b+.37,16.697,17.374,top-.735,top-.097]){
    w.box(x,y,z,6.617,.374,6.617,light)
  }
  for(let j=0;j<4;j++){
    const f=tangent(front,x,z,d*Math.SQRT2,d*Math.SQRT2,j*pi/2,pi/4)
    const c=f.L/2
    for(const h of [14.182,22.294]){
      const p=[[-c,h+2.441],[c,h+2.441],[c,h],[1.612,h]]
      for(let i=1;i<=12;i++)p.push([1.607*Math.cos(pi*i/12),h+1.649*Math.sin(pi*i/12)])
      p.push([-c,h]);poly(f,c,0,-.97,p,1.008,stone)
      arch(f,c,h,.041,1.611,1.647,.211,.116,light)
      for(const s of sides){
        f.box(c+s*1.716,h-2.021,.071,.216,4.048,.207,light)
        f.box(c+s*2.522,h-1.019,.11,.506,6.152,.25,stone)
        cap(f,c+s*2.522,h+2.073,.114,.809,.492)
      }
    }
  }
  w.box(x,top+.132,z,6.248,.184,6.244,stone)
  const bell=turn([[.673,0],[.542,.158],[.361,.649],[.34,.885],[.089,1.016]],16)
  w.mesh(bell,bronze,x,21.343,z)
  w.box(x,22.581,z,.228,.38,3.736,timber)
}

function shrine(w,front){
  const f=front([510.639,-175.468],[511.707,-174.394]),x=f.L/2,y=-9.865
  const {box}=f
  // The corner niche looks diagonally into the meeting of the two
  // streets. Its sculpture and carved brackets are cut from one photo.
  box(x,y+1.473,.593,1.383,3.125,1.365,stone)
  box(x,y+1.634,1.218,1.052,2.535,.169,timber)
  surface(f,cam([377,759,538,752,544,1130,369,1131]),x,y+.129,1.32,1.27,2.947)
  for(const a of sides){
    box(x+a*.611,y+1.655,1.34,.087,2.758,.117,light)
    f.column(x+a*.642,y+1.618,1.418,.03,.032,2.739,bronze,6)
    box(x+a*.584,y+3.172,1.367,.215,.284,.313,stone)
    f.solid(x+a*.571,y+3.091,1.527,ring(.082,.024,10),light)
  }
  // The relief is shallow at eye height, with a deep canopy and voluted
  // pendant bracket projecting farther into the street.
  cap(f,x,y+3.239,1.25,1.681,.889)
  surface(f,cam([361,700,543,692,545,733,365,738]),x,y+3.089,1.705,1.594,.205)
  f.ball(x,y+3.51,1.347,.172,.163,.169,light,8)
  box(x,y+3.811,1.354,.039,.622,.043,ivory)
  box(x,y+3.911,1.354,.412,.047,.049,ivory)
  cap(f,x,y+.074,1.18,1.795,1.167)
  box(x,y-.091,1.194,1.671,.125,1.027,stone)
  poly(f,x,y-.103,.821,[[-.731,0],[.731,0],[.531,-.483],[.222,-1.044],
    [.063,-1.31],[-.063,-1.31],[-.222,-1.044],[-.531,-.483]],.691,stone)
  surface(f,cam([360,1198,538,1194,516,1277,380,1278]),x,y-.794,1.528,1.047,.681)
  for(const a of sides){
    f.solid(x+a*.49,y-.327,1.571,ring(.164,.042,12),light)
    f.solid(x+a*.269,y-.798,1.545,ring(.102,.033,10),light)
  }
  for(let i=-4;i<=4;i++)f.ball(x+i*.173,y+.219,1.614,.042,.042,.042,ivory,5)
  f.ball(x,y-1.351,1.198,.137,.173,.146,light,6)
}

function carmelPier(f,x,b,top,d){
  const {box}=f,h=top-b
  box(x,b+h/2,d-.192,1.284,h,.556,stone)
  box(x,b+h*.494,d+.051,.977,h-.926,.375,light)
  for(const [height,width,t,z] of [[.589,1.468,1.74,.775],[1.521,1.616,.206,.842],
    [1.839,1.247,.371,.675],[2.115,1.403,.177,.788],[h-1.31,1.279,.196,.703],
    [h-.067,1.599,.202,.833]]){
    box(x,b+height,d-.057,width,t,z,light)
  }
  for(const a of [-1,0,1]){
    const u=x+a*.408
    f.column(u,top-.818,d+.259,.194,.103,.792,light,7)
    f.solid(u,top-.445,d+.445,ring(.148,.045,9),light)
    box(u,top-.193,d+.231,.437,.149,.496,light)
  }
}
function albWindow(f,x,b,d){
  const {box}=f,h=2.379
  box(x,b+1.104,d,2.139,2.757,.143,stone)
  surface(f,cam([599,429,673,476,678,561,602,528]),x,b,d+.081,1.701,h)
  half(f,x,b+h,d+.09,.866,.803,shadeGlass)
  arch(f,x,b+h,d+.078,.867,.803,.194,.193,light)
  box(x,b+1.187,d+.119,.063,h,.086,ivory)
  for(const a of sides){
    box(x+a*.908,b+1.163,d+.15,.138,h,.195,light)
    f.column(x+a*1.184,b+1.495,d+.196,.129,.15,3.691,light,8)
    cap(f,x+a*1.184,b+3.409,d+.197,.397,.391)
  }
  cap(f,x,b-.094,d+.214,2.881,.697)
  pediment(f,x,b+3.63,d-.02,2.825,.443,.323)
  for(const a of [-1.5,-.5,.5,1.5])f.solid(x+a*.43,b-.994,d+.271,baluster,light)
  cap(f,x,b-1.018,d+.152,2.749,.647)
}
const shadeGlass=0x3a3329
const baluster=turn([[.145,0],[.112,.128],[.153,.224],[.081,.406],[.081,.631],[.142,.703],[.144,.815]],7)
function lowDoor(f,x,b,d,scale=1){
  const {box}=f,r=1.18*scale,h=4.116*scale,y=b+h
  box(x,b+h/2,d,2*r,h,.143,deep)
  half(f,x,y,d+.083,r,r*.917,timber)
  half(f,x,y,d+.092,r*.849,r*.749,glass)
  arch(f,x,y,d+.048,r,r*.917,.203,.24,light)
  for(const a of sides){
    box(x+a*r*.5,b+h*.472,d+.061,r*.912,h*.939,.087,timber)
    border(f,x+a*r*.5,b+h*.207,d+.117,r*.73,h*.591,.057,.046,0x795a40)
    box(x+a*(r+.105),b+h/2,d+.161,.27,h,.369,light)
    box(x+a*(r+.13),y-.154,d+.173,.489,.291,.487,stone)
    f.ball(x+a*.186,b+1.223,d+.161,.067,.076,.058,bronze,7)
  }
  box(x,y-.111,d+.104,2*r,.193,.176,timber)
  box(x,y+r*.88+.081,d+.275,.291,.488,.317,light)
  cap(f,x,y+r+.546,d+.159,r*2+.92,.567)
}
function carmel(w,front){
  const p=pts(33808113),f=front(p[2],p[3]),g=front(p[3],p[0])
  const {box}=f,c=f.L/2,b=-13.364,top=6.785,bottom=ground(w,p)-2.029
  const sl=front(p[2],p[1])
  // Projecting door surrounds and the low plinths on the two streets.
  for(const u of [c-8.041,c+8.041])w.block(...f.at(u,.274),3.279,.552,f.yaw)
  w.block(...f.at(c,.451),5.427,.913,f.yaw)
  w.block(...g.at(3.197,.289),3.339,.588,g.yaw)
  // Keep the rising Old Mint Street frontage a single continuous wall.
  g.box(g.L/2,(top+bottom)/2,-11.914,g.L,top-bottom,23.842,stone)
  g.box(18.386,7.647,-12.045,36.416,2.105,23.55,stone)
  g.box(37.89,5.911,-12.204,16.715,4.327,23.17,stone)
  for(const [edge,len] of [[f,f.L],[g,g.L],[sl,sl.L]]){
    for(const [level,t,d,m] of [[b+.434,2.125,.269,dark],[b+1.512,.215,.383,light],
      [b+1.899,.172,.32,stone],[top-1.665,.153,.307,light],[top-.493,.256,.606,stone],
      [top-.213,.161,.718,light],[top+.093,.417,.911,stone],[top+.354,.187,1.027,light]]){
      edge.box(len/2,level,d*.5-.067,len+.38,t,d,m)
    }
    if(edge===sl)continue
    const step=len/Math.round(len/.829)
    for(let i=.5;i<len/step;i++)edge.box(step*i,top-.762,.362,.396,.477,.454,light)
  }
  pediment(f,c,top+.429,-.11,9.903,2.684,.564)
  for(const s of sides){
    const x=c+s*8.041
    carmelPier(f,c+s*3.228,b,top-1.677,.363)
    carmelPier(f,c+s*5.923,b,top-1.677,.169)
    carmelPier(f,c+s*10.921,b,top-1.677,.366)
    lowDoor(f,x,b+.236,.132)
    const oculus=b+7.859
    box(x,oculus,.127,2.017,2.412,.169,stone)
    f.solid(x,oculus,.231,new T.CircleGeometry(.803,20),glass)
    f.solid(x,oculus,.29,ring(.861,.137,20),light)
    cap(f,x,oculus+1.236,.245,2.422,.585)
    albWindow(f,x,b+12.641,.133)
    for(const u of [c+s*4.593,c+s*9.91])box(u,b+8.314,.132,.089,12.39,.107,stone)
  }
  lowDoor(f,c,b+.297,.187,1.454)
  albWindow(f,c,b+12.482,.223)
  box(c,b+.164,.191,4.788,.298,.461,light)
  for(const s of sides){
    f.column(c+s*2.322,b+4.813,.543,.325,.358,7.755,light,10)
    cap(f,c+s*2.322,b+8.821,.539,.976,.984)
  }
  pediment(f,c,b+9.106,.226,5.802,1.161,.664)
  f.solid(c,top+1.294,.503,new T.CircleGeometry(.454,18),stone)
  f.solid(c,top+1.294,.552,ring(.42,.073,16),light)
  for(const x of [1.142,5.227,g.L-6.23,g.L-1.099])carmelPier(g,x,b,top-1.677,.159)
  for(const x of [3.197,g.L-3.691]){
    albWindow(g,x,b+12.604,.144)
    lowDoor(g,x,b+.113,.133)
    arch(g,x,b+6.218,.134,1.422,.525,.138,.294,light)
  }
  // Magikmixa's 2023 detail is at the downhill end of the Old Mint
  // wall. Use the face only between the real projecting corner scrolls.
  surface(g,['mw-carving',960,540,[120,51,489,73,517,499,121,438]],
    g.L-1.099,top-2.936,.559,1.263,1.095,(u,t)=>.104*Math.sin(u*pi)*Math.sin(t*pi))
  // A long, mostly blind return separates the two enriched end bays.
  for(const x of [10.471,16.491,22.511,28.531,34.551]){
    g.box(x,b+9.361,.095,.682,15.664,.342,stone)
    cap(g,x,top-1.891,.091,.873,.533)
    // VAL 668 shows flat blind panels with a stepped apron and paired
    // rounded courses at the foot of each pilaster.
    const base=-9.043
    g.box(x,(base+bottom)/2,.124,1.049,base-bottom,.361,stone)
    for(const [v,t,k,d] of [[0,.179,1.219,.493],[.173,.154,.99,.399],[.339,.117,1.083,.454],[.454,.117,1.192,.504]])
      g.box(x,base+v,.183,k,t,d,light)
    for(const s of sides)g.box(x+s*.435,(top+base-1.269)/2,.121,.056,top-base-2.211,.053,light)
  }
  for(const x of [7.373,13.397,19.421,25.439,31.462,37.476]){
    g.box(x,-8.871,.069,3.803,.426,.142,stone)
    g.box(x,-8.648,.118,3.867,.079,.194,light)
    for(const s of sides)g.box(x+s*1.848,-2.085,.066,.069,13.068,.118,light)
    g.box(x,b+16.184,.061,1.331,.747,.159,dark)
    for(const a of [-.39,0,.39])g.box(x+a,b+16.188,.159,.07,.757,.125,light)
    for(const s of sides)g.box(x,b+16.184+s*.422,.143,1.517,.141,.265,light)
  }
  shrine(w,front)
  carmelRoof(w,front)
  campanile(w,front)
}

// The Anglican church has Ionic capitals on its exterior. The smooth
// shafts, scrolls and stepped abaci are independent of the entablature.
function ionic(f,x,b,d,height,r){
  const {box}=f,y=b+height
  box(x,b+.144,d,2.501*r,.297,2.501*r,light)
  f.solid(x,b,d,turn([[1.176*r,.283],[1.208*r,.357],[1.135*r,.467],[1.034*r,.551],
    [1.032*r,.617],[r,.71],[r*.969,height*.303],[r*.849,height-.66],
    [r*.91,height-.577],[r*.996,height-.493],[r*1.147,height-.388],[r*1.193,height-.328]],14),light)
  box(x,y-.143,d,2.679*r,.286,2.263*r,light)
  for(const s of sides){
    const u=x+s*1.123*r
    f.solid(u,y-.338,d,new T.CylinderGeometry(.207,.207,2.121*r,12).rotateX(pi/2),stone)
    f.solid(u,y-.338,d+r*1.061,ring(.173,.046,12),light)
    f.ball(u,y-.338,d+r*1.087,.081,.086,.055,ivory,6)
  }
}
function rails(f,a,b,y,d,h=.952){
  const n=Math.max(1,Math.round((b-a)/.173))
  for(const height of [.097,h-.193,h])f.box((a+b)/2,y+height,d,b-a,.037,.043,iron)
  for(let j=0;j<=n;j++){
    const x=a+(b-a)*j/n,post=(j%12===0||j===n)
    const width=post?.063:.019
    f.box(x,y+h/2,d,width,h+.141,width,iron)
    if(post)f.column(x,y+h+.144,d,.013,.062,.187,iron,6)
  }
}
function cathedralDoor(f,u,y,d,width,height){
  f.box(u,y+height/2,d,width,height,.115,shutter)
  for(const a of sides){
    border(f,u+a*width/4,y+.247,d+.083,width*.393,height*.264,.065,.074,iron)
    border(f,u+a*width/4,y+height*.411,d+.083,width*.393,height*.505,.061,.079,iron)
  }
  f.box(u,y+height/2,d+.104,.061,height,.063,deep)
  border(f,u,y-.033,d+.104,width+.352,height+.228,.199,.417,light)
  border(f,u,y-.081,d+.068,width+.704,height+.481,.133,.316,stone)
  cap(f,u,y+height+.537,d+.197,width+1.082,.641)
  for(const s of sides)f.ball(u+s*.179,y+1.167,d+.163,.053,.051,.047,bronze,6)
}
function temple(w,front){
  const p=pts(31233248),f=front(p[1],p[2]),c=f.L/2,b=-11.897,eave=.178,ridge=4.746
  const {box}=f,low=ground(w,p)-2.442
  // The tall rear plinth meets the descending stair street. Recess the
  // two-door westwork behind the free-standing six-column portico.
  box(c,(b+low)/2,-25.621,31.224,b-low,45.51,dark)
  box(c,b-.112,-25.577,31.708,.294,45.438,light)
  for(const s of sides){
    box(c+11.386*s,(b+low)/2,-1.478,8.413,b-low,2.872,stone)
    box(c+11.386*s,b-.129,-1.498,8.697,.264,2.956,light)
  }
  const back=-46.744,frontD=-6.359,W=23.776
  box(c,(b+eave)/2,(back+frontD)/2,W,eave-b,frontD-back,stone)
  const frontEnd=-1.958
  // Gabled roof with raised edge courses over the two colonnades.
  poly(f,c,0,back-.435,[[-12.216,eave-.202],[12.216,eave-.202],[12.216,1.707],
    [0,ridge],[-12.216,1.707]],-back+frontEnd+.951,light)
  for(const s of sides){
    box(c+s*6.015,3.312,-24.233,12.517,.251,45.625,0xb6a592,-s*.244)
    box(c+s*12.121,1.782,-24.259,.363,.556,45.889,light)
  }
  box(c,4.871,-24.15,.447,.243,45.723,paleRoof)
  for(let i=0;i<6;i++)ionic(f,c+(i-2.5)*4.156,b,frontEnd-1.48,eave-b,.666)
  for(let i=0;i<6;i++){
    const a=c+(i-2.5)*4.156
    box(a,(b+eave)/2,frontD+.11,1.033,eave-b,.403,light)
    cap(f,a,eave-.237,frontD+.229,1.426,.569)
  }
  for(const s of sides){
    const x=c+s*4.156
    cathedralDoor(f,x,b+.084,frontD+.118,2.128,5.615)
    const plinth=b+6.308
    poly(f,x,plinth,frontD+.021,[[-2.027,0],[2.027,0],[1.207,1.327],[-1.207,1.327]],.788,stone)
    cap(f,x,plinth+.023,frontD+.424,4.047,.997)
  }
  box(c,eave+.632,frontEnd-2.049,23.209,1.305,5.079,stone)
  surface(f,port([336,228,678,284,675,313,337,260]),c,eave+.142,frontEnd+.556,22.814,1.104)
  cap(f,c,eave+.041,frontEnd-2.046,23.407,5.228)
  cap(f,c,eave+1.502,frontEnd-2.039,23.637,5.476)
  pediment(f,c,eave+1.684,frontEnd-.389,23.778,2.886,1.009)
  for(let j=0;j<54;j++){
    const x=c-(j-26.5)*.424
    box(x,eave+1.369,frontEnd+.627,.193,.209,.344,light)
    box(x,eave+4.225-Math.abs(x-c)*.242,frontEnd+.679,.199,.213,.207,light)
  }
  const stairs=Math.max(8,Math.round((b-f.grade(c))/.163)),tread=2.903/stairs
  for(let j=0;j<stairs;j++){
    const y=f.grade(c)+(b-f.grade(c))*(j+1)/stairs,d=-j*tread
    box(c,y-.116,d-tread/2,14.363,.249,tread+.043,light)
  }
  for(const s of sides){
    const a=c+s*7.331
    rod(f,[a,f.grade(c)+1.076,-.082],[a,b+1.024,-stairs*tread],.047,iron)
    for(let j=0;j<stairs;j+=2)box(a,f.grade(c)+(b-f.grade(c))*(j+1)/stairs+.51,
      -tread*j,.033,1.012,.035,iron)
    const flank=c+s*11.357
    rails(f,flank-3.519,flank+3.519,b,-.128)
    for(const k of sides){
      box(flank+3.704*k,b+.542,-.221,.648,1.134,.713,stone)
      cap(f,flank+3.704*k,b+1.162,-.223,.787,.868)
    }
  }
  // The shorter return has an oculus in its pediment in place of the
  // inscription at Independence Square.
  const rear=front(f.at(c+W/2,back),f.at(c-W/2,back)),rc=rear.L/2
  for(let i=0;i<6;i++)ionic(rear,rc+(i-2.5)*4.069,b,.33,eave-b,.492)
  pediment(rear,rc,1.772,.021,23.986,2.991,.836)
  rear.solid(rc,2.946,.891,new T.CircleGeometry(.736,20),glass)
  rear.solid(rc,2.946,.934,ring(.82,.109,20),light)
  cap(rear,rc,eave+.117,.212,24.093,1.275)
  for(const a of [-1,1])border(rear,rc+a*8.061,b+5.647,.16,1.529,3.313,.126,.245,stone)
  for(const s of sides){
    const offset=c+s*W/2
    const g=s===-1?front(f.at(offset,back),f.at(offset,frontD)):front(f.at(offset,frontD),f.at(offset,back))
    const L=g.L
    for(const [y,z,h,d] of [[b+.328,.181,.694,.53],[eave+.03,.271,.214,.788],
      [eave+.614,.244,.942,.677],[eave+1.175,.228,.186,.871],[eave+1.475,.33,.286,1.012]]){
      g.box(L/2,y,z,L+.826,h,d,light)
    }
    for(let j=0;j<5;j++){
      const a=L/2+(j-2)*4.032
      const y=b+5.388
      g.box(a,y+1.656,.084,1.673,3.324,.083,glass)
      border(g,a,y,.133,1.783,3.401,.138,.189,light)
      for(let i=-1;i<=1;i++)g.box(a+i*.421,y+1.656,.173,.034,3.356,.037,ivory)
      for(let i=1;i<6;i++)g.box(a,y+.543*i,.173,1.652,.031,.045,ivory)
      cap(g,a,y+3.62,.155,2.277,.356)
    }
    for(let j=-2.5;j<=2.5;j++){
      const a=L/2+j*4.032
      g.box(a,(eave+b)/2,.143,.792,eave-b,.412,light)
      cap(g,a,eave-.228,.184,1.271,.589)
      g.box(a,b+.702,.189,.991,1.511,.522,light)
    }
    for(const a of [5.138,L-5.138]){
      for(const k of sides)ionic(g,a+k*1.549,b,.895,eave-b,.512)
      cathedralDoor(g,a,b+.166,.078,1.883,4.179)
      g.box(a,b+7.539,.119,1.796,3.374,.102,glass)
      border(g,a,b+5.862,.157,1.928,3.467,.192,.243,light)
      for(const k of sides){
        g.box(a+k*3.162,(b+eave)/2,.526,.865,eave-b,1.128,stone)
        cap(g,a+k*3.162,eave-.156,.591,1.248,1.426)
      }
      g.box(a,eave+.626,.507,7.751,1.376,1.561,stone)
      cap(g,a,eave+1.538,.487,7.904,1.937)
    }
    if(s===-1){
      rails(g,-.776,L+.276,b,3.542,.878)
      for(let i=0;i<5;i++){
        g.box(L*i/4,b+.477,3.54,.512,1.037,.513,stone)
        cap(g,L*i/4,b+1.094,3.54,.698,.683)
      }
      g.box(1.239,b+3.227,.213,.992,.836,.084,iron)
    }
  }
}
const paleRoof=0xddd1bb

function spireTower(w,front){
  const plot=pts(730429489),min=ground(w,plot)-2.942
  const x=524.56,z=-266.053,radius=4.801,deck=18.455,top=40.736
  // The medieval street grid and the cadastral tower lot disagree with
  // the survey at the western edge. Seat the structure on the mapped lot.
  w.box(526.921,(min-13.59)/2,-269.224,14.232,-13.59-min,16.148,dark)
  w.box(526.924,-13.543,-269.219,14.489,.242,16.395,light)
  w.box(x,(min+1.184)/2,z,9.564,1.184-min,9.564,stone)
  w.box(x,3.119,z,9.176,4.227,9.176,light)
  w.box(x,11.437,z,8.687,12.347,8.687,stone)
  for(const [y,width,h,m] of [[-10.627,9.967,.25,dark],[-10.406,10.156,.196,light],
    [.875,9.779,.173,light],[1.167,10.147,.283,stone],[1.438,10.42,.237,light],
    [5.603,9.491,.328,stone],[5.925,9.844,.258,light],[15.889,9.474,.349,light],
    [16.366,9.593,.691,stone],[16.972,9.943,.395,light],[17.258,10.174,.256,stone],
    [17.536,9.711,.283,light],[18.549,9.832,.208,light]]){
    w.box(x,y,z,width,h,width,m)
  }
  const finial=turn([[.529,0],[.539,.242],[.411,.433],[.441,.635],[.277,1.133],
    [.344,1.281],[.142,1.619],[.049,1.98]],9)
  for(const k of sides)for(const l of sides){
    const a=x+k*4.176,c=z+l*4.176
    w.box(a,18.323,c,1.127,1.368,1.127,light)
    w.mesh(finial,stone,a,18.882,c)
  }
  const a=(top-deck),spireGeom=new T.CylinderGeometry(.089,3.955,a,8).rotateY(pi/8)
  w.mesh(spireGeom,light,x,deck+a/2,z)
  w.ball(x,top+.158,z,.151,.251,.15,bronze,7)
  for(let j=0;j<4;j++){
    const theta=j*pi/2,f=tangent(front,x,z,radius*Math.SQRT2,radius*Math.SQRT2,theta,pi/4)
    const {box}=f,c=f.L/2
    for(const k of sides){
      for(let i=0;i<12;i++)box(c+k*4.323,-10.996-i*.547,.052,i%2?.892:.738,.503,.159,light)
      box(c+k*3.792,10.892,-.395,.808,9.835,.557,light)
      box(c+k*2.287,10.88,-.354,.688,9.761,.549,light)
      cap(f,c+k*2.287,15.442,-.263,1.044,.727)
      cap(f,c+k*3.792,15.442,-.263,1.116,.781)
    }
    // Rusticated archivolt, round light and small projecting balcony.
    const lower=-10.205
    box(c,lower+1.881,.054,2.692,3.805,.149,dark)
    surface(f,spire([561,756,610,769,642,882,570,876]),c,lower+.112,.136,2.335,3.68)
    half(f,c,lower+3.766,.147,1.305,1.269,dark)
    arch(f,c,lower+3.766,.079,1.297,1.276,.454,.183,light,13)
    f.solid(c,lower+3.293,.186,new T.CircleGeometry(.558,16),deep)
    for(const k of sides){
      for(let i=0;i<8;i++)box(c+1.51*k,lower+(i+.5)*.476,.173,i%2?.538:.423,.455,.291,light)
    }
    box(c,lower-.101,.373,4.211,.226,.932,light)
    for(let k=-2.5;k<=2.5;k++){
      box(c+k*.581,lower-.518,.274,.284,.744,.483,stone)
      box(c+k*.581,lower-.315,.413,.31,.283,.592,light)
    }
    f.solid(c,-2.183,.071,new T.CircleGeometry(.644,16),deep)
    f.solid(c,-2.183,.122,ring(.755,.115,16),light)
    f.solid(c,3.506,-.147,ring(1.435,.116,20),stone)
    f.solid(c,3.506,-.151,ring(1.672,.062,20),light)
    box(c,3.506,-.173,.147,.143,.114,iron)
    const b=7.817
    box(c,b+2.58,-.364,2.162,5.148,.25,shadeGlass)
    surface(f,spire([464,328,504,337,517,382,474,375]),c,b+.086,-.203,2.067,4.943)
    half(f,c,b+5.107,-.228,1.094,1.181,deep)
    arch(f,c,b+5.107,-.27,1.092,1.184,.228,.287,light)
    for(let k=0;k<18;k++)box(c,b+.253+.267*k,-.166,2.011,.068,.132,timber,0,.18)
    cap(f,c,b-.112,-.237,2.573,.551)
    for(let k=-6;k<=6;k++)box(c+k*.56,18.025,-.252,.192,.777,.191,stone)
    const segment=tangent(front,x,z,1,1,theta,pi/4)
    for(let k=0;k<3;k++){
      const y=deck+5.288+k*4.974,r=.422-k*.067
      const d=3.655*(top-y)/a-.644
      segment.solid(segment.L/2,y,d,new T.CircleGeometry(r,14).rotateX(-.167),deep)
      segment.solid(segment.L/2,y,d+.035,ring(r+.082,.091,14).rotateX(-.167),stone)
      const profile=[[-1.39*r,0],[-r,.714*r],[0,1.522*r],[r,.714*r],[1.39*r,0]]
      poly(segment,segment.L/2,y+r+.084,d-.16,profile,.233,light)
    }
  }
}

// Share the small stone and iron mouldings across both churches. Broad
// surfaces keep their limestone maps. Narrow trim needs only its tint.
function details(w,front){
  const matrix=new T.Matrix4(),rotation=new T.Quaternion(),euler=new T.Euler()
  const position=new T.Vector3(),scale=new T.Vector3(),items=[]
  const colours={stone:0xd9c39f,light:0xead7b6,dark:0xbaa383}
  function wrap(a,b){
    const f=front(a,b),draw=f.box
    return {...f,box(u,y,d,l,h,t,m,rz=0,rx=0){
      const tint=typeof m==='number'?m:colours[m]
      if(tint===undefined||(typeof m!=='number'&&Math.min(l,h,t)>.236&&Math.max(l,h,t)>2.038)){
        draw(u,y,d,l,h,t,m,rz,rx);return
      }
      const [x,z]=f.at(u,d)
      items.push([x,y,z,l,h,t,tint,f.yaw,rz,rx])
    }}
  }
  function finish(){
    const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),items.length)
    const color=new T.Color()
    items.forEach(([x,y,z,l,h,t,m,yaw,rz,rx],i)=>{
      rotation.setFromEuler(euler.set(rx,yaw,rz,'YXZ'))
      matrix.compose(position.set(x,y,z),rotation,scale.set(l,h,t))
      mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color.set(m))
    })
    mesh.name='Marsamxett churches · stone mouldings and ironwork'
    mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere()
    w.scene.add(mesh)
  }
  return {wrap,finish}
}

export function buildMarsamxett(w,front){
  const {wrap,finish}=details(w,front)
  carmel(w,wrap)
  temple(w,wrap)
  spireTower(w,wrap)
  finish()
}
