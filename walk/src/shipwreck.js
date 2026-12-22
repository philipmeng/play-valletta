import * as T from 'three'

// San Pawl Nawfragu, facing Lower Barrakka. Modelled from the February
// 2024 unveiling and the daylight photograph of Jennings Falzon's bronze.
// The festal curtains, flowers and pyrotechnics are temporary decorations.
const X=682.92,Z=297.32,pi=Math.PI,sides=[-1,1]
const stone='stone',pale='light',iron=0x282b2b,white=0xdad9c5
const V=(x,y,z)=>new T.Vector3(x,y,z)
function mesh(p,indices){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setIndex(indices);g.computeVertexNormals()
  return g
}
function shaft(f,y){
  const {box}=f
  // The central square-base inset is exposed on all four sides. The lettering
  // is visible from the garden, within a limestone frame under the cyma.
  for(const [h,b,t,m] of [[.164,1.936,.381,stone],[.406,1.831,.134,pale],[.651,1.762,.369,stone],
    [.841,1.679,.068,pale],[.921,1.601,.092,stone],[.987,1.522,.049,pale],
    [1.074,1.447,.135,stone],[1.748,1.279,1.271,stone],[2.393,1.392,.087,stone],
    [2.467,1.542,.087,pale],[2.526,1.61,.061,stone],[2.573,1.683,.039,pale],
    [2.63,1.724,.079,stone],[2.687,1.66,.047,pale]])box(0,y+h,0,b,t,b,m)
  const cy=y+1.739
  for(const t of sides){
    box(0,cy,t*.661,1.348,1.274,.052,pale)
    box(t*.661,cy,0,.052,1.274,1.348,pale)
    box(0,cy,t*.692,.938,1.04,.025,stone)
    box(t*.692,cy,0,.025,1.04,.938,stone)
    for(const s of sides){
      box(t*.568,cy,s*.715,.219,1.234,.062,pale)
      box(s*.715,cy,t*.568,.062,1.234,.217,pale)
      box(0,cy+t*.574,s*.715,1.03,.127,.064,pale)
      box(s*.715,cy+t*.574,0,.064,.127,1.03,pale)
    }
  }
  // Four square profile bends around the head, rather than a stack of
  // concentric circular mouldings.
  const p=new T.Shape()
  p.moveTo(.632,2.183);p.lineTo(.705,2.183)
  p.bezierCurveTo(.716,2.251,.802,2.276,.814,2.36)
  p.quadraticCurveTo(.812,2.411,.753,2.433)
  p.lineTo(.632,2.433);p.closePath()
  const mould=new T.ExtrudeGeometry(p,{depth:1.446,curveSegments:5,bevelEnabled:false}).translate(0,0,-.723)
  for(let i=0;i<4;i++)f.solid(0,y,0,mould.clone().rotateY(i*pi/2),stone)
  const a=document.createElement('canvas');a.width=1024;a.height=112
  const c=a.getContext('2d')
  c.textAlign='center';c.textBaseline='middle';c.font='500 73px Arial, sans-serif'
  const text='SAN PAWL NAWFRAGU'
  c.fillStyle='#c7aa74';c.fillText(text,516,59,990)
  c.fillStyle='#684e2b';c.fillText(text,511,54,990)
  const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const sign=new T.MeshStandardMaterial({name:'SAN PAWL NAWFRAGU',map,alphaTest:.291,roughness:.645})
  f.solid(0,cy,.713,new T.PlaneGeometry(.898,.098),sign)
}
function figure(f,y){
  const patina=(name,c,m,r)=>new T.MeshStandardMaterial({
    name:'Nawfragu · '+name,color:c,metalness:m,roughness:r,side:T.DoubleSide,emissive:0x070704})
  const metal=patina('bronze',0x514d44,.47,.493)
  const worn=patina('worn bronze',0x686051,.43,.423)
  const shadow=patina('recesses',0x333634,.37,.629)
  const ov=(x,h,z,a,b,c,m=metal,rz=0,rx=0,ry=0,n=8)=>{
    const g=new T.SphereGeometry(1,n,Math.max(5,n-3)).scale(a,b,c).rotateZ(rz).rotateX(rx).rotateY(ry)
    f.solid(x,y+h,z,g,m)
  }
  // Profile rows run from the ground upwards. Offset centres describe the
  // falling back of the torso and the separate step of each knee and foot.
  function loft(rows,m=metal,fold=.005,pleats=7,n=20){
    const pos=[],idx=[]
    for(let j=0;j<rows.length;j++){
      const [h,x,z,w,d,phase=0,slope=0]=rows[j]
      for(let i=0;i<n;i++){
        const a=i*2*pi/n,s=Math.sin(a),c=Math.cos(a)
        const v=fold*(.76*Math.cos(pleats*a+phase)+.24*Math.sin(2*pleats*a-phase*.71))
        pos.push(x+(w+v)*s,h+s*slope,z+(d+v)*c)
        const k=j*n+i,l=j*n+(i+1)%n
        if(j>0)idx.push(k-n,l-n,k,k,l-n,l)
      }
    }
    const end=(rows.length-1)*n
    for(let i=1;i<n-1;i++)idx.push(0,i+1,i,end,end+i,end+i+1)
    f.solid(0,y,0,mesh(pos,idx),m)
  }
  // Smooth variable-radius sweeps for bent limbs, cloth hems, hair and fire.
  function path(points,r,m=metal,n=7,N=points.length*3){
    const curve=new T.CatmullRomCurve3(points.map(p=>V(...p))),fr=curve.computeFrenetFrames(N,false)
    const pos=[],idx=[]
    for(let j=0;j<=N;j++){
      const p=curve.getPointAt(j/N),h=j/N*(points.length-1),k=Math.min(points.length-2,Math.floor(h))
      const b=(points[k][3]??r)*(1-h+k)+(points[k+1][3]??r)*(h-k)
      for(let a=0;a<n;a++){
        const v=a*2*pi/n,q=p.clone().addScaledVector(fr.normals[j],b*Math.cos(v)).addScaledVector(fr.binormals[j],b*Math.sin(v))
        pos.push(q.x,q.y,q.z)
        const i=j*n+a,l=j*n+(a+1)%n
        if(j)idx.push(i-n,l-n,i,i,l-n,l)
      }
    }
    const end=n*N
    for(let i=1;i<n-1;i++)idx.push(0,i+1,i,end,end+i,end+i+1)
    f.solid(0,y,0,mesh(pos,idx),m)
  }
  // Feet, ankle and twisting folds of the tunic around the forward knee.
  ov(.102,.029,.222,.101,.03,.215,shadow,0,0,-.16)
  ov(.095,.068,.227,.091,.053,.182,metal,0,.116,-.16)
  for(let i=0;i<4;i++)ov(.017+i*.036,.062,.373+.013*Math.sin(i),.021,.019,.036,worn)
  path([[.111,.073,.16,.056],[.124,.241,.183,.078],[.104,.485,.251,.091]],.073)
  ov(.377,.141,-.115,.153,.065,.081,metal,.133,-.097,.24)
  path([[.392,.136,-.099,.053],[.278,.183,-.144,.076],[.229,.37,-.121,.081]],.079)
  loft([[.106,.014,-.128,.067,.07],[.194,.056,-.113,.129,.108,.12,-.042],
    [.347,.008,-.071,.159,.13,.66,-.04],[.532,-.036,-.059,.173,.161,1.5,-.036],
    [.72,.017,-.043,.238,.188,2.35],[.93,.069,-.036,.219,.206,3.47],
    [1.159,.064,-.048,.21,.178,4.35],[1.342,.028,-.062,.192,.13,4.54]],metal,.017,9,30)
  loft([[.235,.134,.181,.142,.121,0,-.035],[.268,.135,.178,.154,.125,.039,-.044],
    [.386,.109,.211,.135,.128,.34,-.045],[.551,.105,.231,.127,.132,.73,-.028],
    [.668,.107,.215,.122,.154,1.253],[.742,.119,.158,.129,.144,2.352],
    [.869,.133,.089,.162,.172,2.661],[1.043,.116,.053,.18,.151,2.797]],metal,.012,7,25)
  // Billowing cloak returns behind the leg and flares out over the left hip.
  loft([[.315,.219,-.142,.126,.091,.27],[.402,.254,-.095,.151,.122,.716],
    [.585,.252,-.055,.176,.147,1.124,-.034],[.741,.232,-.008,.196,.193,1.721],
    [.893,.237,.019,.177,.182,2.3,.068],[1.007,.228,.035,.152,.147,2.77,.021],
    [1.114,.171,.046,.112,.116,3.373,-.045]],shadow,.012,8,27)
  loft([[.741,.095,.012,.165,.156],[.942,.078,.003,.246,.198,.171],
    [1.111,.026,-.007,.206,.182,.651],[1.252,-.007,-.027,.241,.166,.991,.036],
    [1.38,-.024,-.014,.29,.165,1.722,.053],[1.448,-.033,-.001,.229,.13,1.913,.064],
    [1.489,-.039,.005,.119,.1,2.141,.036]],metal,.011,8,28)
  for(let j=0;j<4;j++){
    const s=j*.042
    path([[-.298,1.264+s,-.08,.025],[-.32+s*.571,1.299+s,.046,.042],
      [-.176+s*.31,1.235+s,.184,.034],[.013,1.028+s,.201,.031],
      [.197,.988+s*.584,.219,.035],[.341,1.006-s*.473,.123,.019]],.031,j===2?worn:metal)
    path([[-.16-s*.287,1.217-s,.151,.017],[-.092,1.022-s,.221,.028],
      [.029,.919-s,.296,.029],[.223,.897-s,.288,.037],[.389,.801-s,.128,.024],[.366,.453-s,-.069,.009]],.03,j===3?worn:metal)
    path([[-.211,1.302-s,-.061,.024],[-.127,1.158-s,-.192,.035],[.113,1.063-s,-.232,.04],
      [.338,.967-s,-.198,.039],[.414,.807-s,-.091,.024]],.033)
  }
  // One hand cups a bundle of branches against the upper chest.
  path([[.194,1.412,-.018,.096],[.273,1.295,-.028,.102],[.363,1.096,.046,.079],
    [.276,1.112,.153,.068],[.122,1.147,.211,.053]],.083,metal,10,18)
  ov(.091,1.162,.215,.065,.061,.061,metal,-.065)
  for(let i=0;i<4;i++)path([[.108,1.14+i*.025,.243],[.057,1.145+i*.024,.268],[.019,1.136+i*.021,.246,.009]],.013,worn,6,6)
  path([[.128,1.172,.22],[.103,1.217,.25],[.069,1.223,.239,.011]],.019)
  for(let j=0;j<7;j++){
    const p=.163+.021*j,h=1.211+.023*(j%3)
    path([[.036,.988+j*.018,.144],[.139,1.143,.172+j*.007],[p,h,.159+(j%2)*.045]],.015,shadow,6,6)
    ov(p,h,.159+(j%2)*.045,.018,.025,.018,worn,0,0,0,6)
  }
  // Extended right arm with a viper circling the wrist and hanging below it.
  path([[-.214,1.326,-.011,.109],[-.304,1.181,.082,.085],[-.424,1.059,.197,.068],
    [-.512,.972,.264,.072],[-.627,.884,.333,.046]],.082,metal,11,19)
  ov(-.689,.863,.359,.093,.041,.057,metal,.17,.074,.012,10)
  for(let i=0;i<4;i++)path([[-.719,.872,.319+i*.023,.015],[-.784,.857+i*.006,.331+i*.023,.012],
    [-.811+.008*Math.abs(i-1),.833+i*.009,.34+i*.021,.008]],.015,worn,6,6)
  path([[-.673,.876,.397],[-.719,.902,.395],[-.759,.896,.391,.009]],.019)
  path([[-.552,.951,.238,.004],[-.559,.964,.312,.012],[-.597,.88,.38,.014],
    [-.634,.845,.331,.015],[-.622,.923,.285,.014],[-.607,.975,.352,.015],
    [-.616,.897,.393,.014],[-.635,.764,.393,.011],[-.61,.724,.416,.014],[-.59,.711,.43,.007]],.012,worn,7,33)
  ov(-.606,.722,.421,.027,.013,.014,worn,-.704)
  // The head turns and inclines towards the viper. Work in a local basis
  // so the nose, brow arches, cheek planes and curled beard turn together.
  path([[-.045,1.43,.013,.107],[-.078,1.542,.026,.087],[-.109,1.65,.039,.095]],.098,metal,10,11)
  const a=-.776,cp=Math.cos(a),sp=Math.sin(a)
  const face=(x,h,z,r)=>[-.112+cp*x+sp*z,1.62+h-.154*z,.052-sp*x+cp*z,r]
  const part=(x,h,z,b,u,d,m=metal,t=0,n=9)=>{
    const [p,q,r]=face(x,h,z);ov(p,q,r,b,u,d,m,t,.154,a,n)
  }
  const lock=(list,r,m=metal,n=6)=>path(list.map(p=>face(...p)),r,m,n,list.length*2)
  part(0,.017,-.002,.121,.153,.128,metal,0,14)
  part(0,-.026,.069,.097,.11,.081,metal,0,11)
  part(0,-.016,.139,.021,.047,.029,metal,-.023)
  part(0,-.047,.158,.017,.014,.022,worn)
  part(0,-.098,.128,.041,.013,.015,shadow)
  part(0,-.151,.105,.082,.079,.052,metal)
  for(const s of sides){
    part(.116*s,-.021,.012,.018,.036,.023,metal,.119*s)
    part(.047*s,-.038,.106,.048,.043,.034,metal,.18*s)
    part(.044*s,.001,.128,.026,.009,.009,shadow,-s*.15)
    lock([[.012*s,.012,.144,.009],[.049*s,.024,.137,.014],[.081*s,.018,.106,.006]],.011,worn)
    lock([[.004*s,-.066,.161,.009],[.036*s,-.06,.147,.013],[.068*s,-.101,.126,.007]],.016)
    for(let i=0;i<5;i++){
      const e=i*.014
      lock([[(.018+e)*s,-.077+e,.117-e*.31,.013],[(.03+e)*s,-.126+e,.149-e*.41,.021],
        [(.029+e*.721)*s,-.183+e,.148-e*.39,.017],[(.007+e*.706)*s,-.231+e,.126-e*.243,.004]],.018,i%2?metal:worn)
    }
    for(let i=0;i<6;i++){
      const q=i*.033
      lock([[.028*s,.154,.056-q*.537,.022],[.087*s,.142-q*.516,.079-q,.032],
        [.124*s,.086-q*.773,.029-q*.78,.035],[.128*s,.041-q,-.046-q*.584,.028],
        [.157*s,.048-q,-.074-q*.691,.008]],.022,i%3?metal:shadow)
    }
    lock([[.008*s,.16,.044,.024],[.038*s,.132,.109,.031],[.074*s,.085,.109,.027],
      [.103*s,.117,.048,.007]],.021,worn)
    lock([[.099*s,.034,.074,.019],[.115*s,-.018,.047,.021],[.095*s,-.075,.074,.016],
      [.052*s,-.133,.095,.011]],.017)
  }
  // The fire is cast as part of the sculpture. Thin, sharply curling tips
  // emerge from the charred branches below the outstretched hand.
  for(let j=0;j<5;j++)
    ov(-.48+(j-2)*.069,.042,.256+.016*(j%3),.071,.042,.115,shadow,.151*j,-.073,.327*j,7)
  for(let j=0;j<8;j++){
    const dx=(j-3.5)*.042,x=-.491+dx,d=.279+.065*Math.cos(4.615*j)
    const h=[.24,.465,.322,.535,.408,.283,.38,.181][j]
    path([[x,.052,d,.043],[x+.022*Math.sin(j),h*.38,d-.024,.056],[x+dx*.263,h*.713,d+.027,.039],
      [x+dx*.535,h*.918,d+.021,.014],[x+dx*.728+.024*Math.sin(j*6.8),h,d+.004,.002]],.03,j%3?metal:shadow,8,12)
  }
}
function rails(w,f,y){
  const {box}=f
  function run(x,d,b,h,n,m,axis=0){
    const a=axis?0:1,z=axis?1:0
    for(const v of [.06,h]){
      box(x,y+v,d,a*b+.033,.028,z*b+.033,m)
    }
    for(let j=0;j<=n;j++){
      const u=(j/n-.5)*b,r=j%5===0?.028:.016
      box(x+a*u,y+h*.5,d+z*u,r,h,r,m)
      if(j%5===0)box(x+a*u,y+.022,d+z*u,.061,.054,.061,m)
    }
  }
  run(0,1.261,3.025,.438,21,iron)
  for(const s of sides)run(1.512*s,.427,1.664,.438,11,iron,1)
  run(0,-1.206,3.232,1.036,24,white)
  for(const s of sides)run(1.615*s,-.826,.762,1.036,6,white,1)
  w.block(...f.at(0,.029),3.262,2.566,f.yaw)
}
export function shipwreck(w,front){
  const f=front([X,Z],[X+1,Z]),g=w.ground(X,Z)
  // A small level pad takes up the crossfall. The right return ends
  // before the separate staircase at x = 685.
  const y=Math.max(...sides.flatMap(s=>sides.map(t=>w.ground(X+s*1.64,Z+t*1.29))))+.033
  const low=Math.min(g-.36,y-.458)
  f.box(0,(y+low)*.5-.039,0,3.351,y-low-.073,2.665,'dark')
  f.box(0,y-.043,0,3.427,.094,2.71,pale)
  shaft(f,y)
  rails(w,f,y)
  figure(f,y+2.715)
}
