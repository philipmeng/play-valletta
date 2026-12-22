// South Street, beside the former opera house. Source images by Txllxt TxllxT
// and Andrzej Otrębski, CC BY-SA 4.0. The surface mappings share that licence.
// See planning/south-photos.md for the original files and the reconstruction.
import * as T from 'three'

// Measured in a 2592 × 3886 viewing frame over each uncropped portrait.
// Points go clockwise from the upper left. Each plane of a gallery has its
// own projection; the sides, apron, shutters and panes are never coplanar.
const green = {
  face: [
    [469,1852,665,1935,657,2051,449,1993],
    [497,1654,684,1777,668,1908,474,1812],
    [506,1574,694,1710,685,1767,498,1645]
  ],
  end: [
    [399,1853,461,1853,447,1981,383,1973],
    [434,1654,488,1654,470,1806,411,1805],
    [446,1572,503,1570,492,1640,438,1640]
  ],
  paint:0x325b43, lip:0x55775d, count:3
}
const blue = {
  face: [
    [511,1206,787,1526,776,1612,492,1331],
    [547,1030,803,1372,787,1487,521,1161],
    [553,933,811,1324,805,1360,547,1002]
  ],
  end: [
    [397,1204,506,1202,490,1328,384,1305],
    [433,1009,518,1008,499,1156,407,1157],
    [447,930,526,927,520,995,435,999]
  ],
  paint:0x25434a, lip:0x4c6972, count:6
}
// Farther up the hill the boxes have rectangular panels and glass ends.
// Use the larger near-field moulding for the front panels so the carved
// shield of the first blue gallery remains unique to that building.
const uphill = {
  face:[
    [515,1244,629,1376,620,1440,505,1318],
    [497,1657,561,1697,542,1837,475,1808],
    [513,1589,573,1629,564,1684,504,1645]
  ],
  end:[
    [1060,1492,1099,1491,1098,1549,1057,1548],
    [1064,1425,1102,1427,1100,1480,1062,1479],
    [1066,1388,1103,1387,1103,1415,1065,1416]
  ],
  paint:0x354e52,lip:0x647771,count:4
}
const blueLeaf = [967,1515,1023,1523,1009,1758,952,1751]
const greenLeaf = [961,349,1082,445,1056,860,921,780]
const reflection = [1106,677,1207,809,1192,997,1091,893]
const casement = [506,1668,563,1704,542,1826,486,1797]
const scroll = [1060,950,1206,1099,1197,1243,1046,1105]
const stoneBand = [2128,441,2240,284,2256,642,2141,769]
const limestone = [35,1305,295,1489,234,1862,10,1756]

// Measurements on the uncropped 6000 × 4000 photograph of 31 January 2025.
// Convert to the same normalised frame as the two older portrait photographs.
const theatreView=q=>q.map((v,i)=>v*(i%2?3886/4000:2592/6000))
const hotelSash=theatreView([1669,1584,1735,1595,1734,1703,1665,1695])
const hotelShutter=theatreView([1629,1570,1660,1575,1652,1689,1623,1687])
const gable=theatreView([471,1988,696,2003,672,2206,445,2190])
const cornerPanel=theatreView([402,2379,761,2401,757,2471,392,2454])
const balconyBlue={...green,paint:0x2d4247,lip:0x4c6464}

// Recover the projective transform from the four measured corners. Sampling
// it on a small grid avoids the sheared diagonal of a two-triangle UV quad.
const projections = new Map()
function projection(q) {
  if(projections.has(q))return projections.get(q)
  const [ax,ay,bx,by,cx,cy,dx,dy]=q
  const p=bx-cx,r=dx-cx,s=ax-bx+cx-dx
  const t=by-cy,u=dy-cy,v=ay-by+cy-dy
  const det=p*u-r*t, g=(s*u-r*v)/det, h=(p*v-s*t)/det
  const project=(x,y)=>{
    const a=1-x-y,b=(1+g)*x,c=(1+h)*y
    const k=1/(a+b+c)
    return [(a*ax+b*bx+c*dx)*k/2592,1-(a*ay+b*by+c*dy)*k/3886]
  }
  projections.set(q,project)
  return project
}

export function photograph(f,m,q,x,y,d,width,height,yaw=0,crop=[0,0,1,1]) {
  const transform=projection(q), [l,t,r,b]=crop
  const g=new T.PlaneGeometry(width,height,width>2?10:4,height>1.3?6:3)
  const uv=g.attributes.uv
  for(let i=0;i<uv.count;i++) {
    const px=l+(r-l)*uv.getX(i), py=b+(t-b)*uv.getY(i)
    uv.setXY(i,...transform(px,py))
  }
  if(yaw)g.rotateY(yaw)
  f.solid(x,y+height*.5,d,g,m)
}

function shelf(f,u,y,d,width,drop=1) {
  // A scrolled stone console supports the projecting sill. This cross section
  // lies perpendicular to the wall and is extruded across the bracket.
  const shape=new T.Shape()
  shape.moveTo(0,0)
  shape.lineTo(d,0)
  shape.lineTo(d,-.106)
  shape.bezierCurveTo(d,-.35,.46*d,-.215,.397*d,-.482)
  shape.bezierCurveTo(.37*d,-.611,.166*d,-.646,0,-.646)
  shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:width,bevelEnabled:false,curveSegments:5})
  g.rotateY(-Math.PI/2).scale(1,drop,1)
  f.solid(u+width*.5,y,0,g,'light')
  f.box(u,y+.022,d/2,width+.052,.104,d+.09,'stone')
  for(const side of [-1,1]) {
    const x=u+side*(width*.5+.005)
    const ring=new T.TorusGeometry(.068*Math.sqrt(drop),.014,5,14)
    ring.rotateY(Math.PI/2)
    f.solid(x,y-.128*drop,d-.136,ring,0xb29a72)
  }
}

function gallery(f,m,u,y,width,style,detail={}) {
  const {box}=f, {paint,lip,face,end}=style,count=detail.count??style.count
  const h=detail.height??2.51, d=detail.depth??.893
  const base=h*.347, transom=h*.81, dark=0x21312f
  if(!detail.flush){
    for(const s of [-1,1])shelf(f,u+s*width*.364,y-.26,d*.93,.263,detail.short?.437:1)
    if(width>=3.82&&!detail.short)shelf(f,u,y-.26,d*.93,.224)
    box(u,y-.095,d*.478,width+.32,.198,d+.255,'light')
    box(u,y-.219,d*.51,width+.229,.094,d+.133,'stone')
    box(u,y-.156,d+.116,width+.296,.042,.052,0xd1ba95)
  }
  // A dark interior recessed behind casements and closed end panels.
  box(u,y+h*.5,d*.466,width-.154,h-.12,d*.908,dark)
  const rows=[[0,base],[base,transom],[transom,h]]
  rows.forEach(([a,b],j)=>{
    const x=detail.ornate&&j===0?scroll:face[j]
    const mat=detail.ornate&&j===0?m.shutters:m.climb
    if(style===blue&&j===0){
      photograph(f,m.recent,cornerPanel,u,y+a,d,width,b-a)
    }else if(detail.ornate&&j===0) {
      for(const sign of [-1,1]){
        photograph(f,mat,x,u+sign*width*.25,y+a,d,width*.5,b-a,0,sign===1?[1,0,0,1]:undefined)
      }
    }else if(style===uphill||j===1&&detail.open) {
      // A top-hung pane tips away from the bay. Its original glass and
      // louvres still line up with the fixed transom above it.
      const pane=width/count
      for(let k=0;k<count;k++) {
        const x=u+pane*(k+.5-count/2),angle=j===1&&k===detail.open?-.232:0
        const crop=style===uphill?(k%2?[1,0,0,1]:[0,0,1,1]):[k/count,0,(k+1)/count,1]
        if(!angle)photograph(f,mat,face[j],x,y+a,d,pane,b-a,0,crop)
        else {
          const frame=f.solid
          const hinged={solid:(x0,y0,d0,g,material)=>{
            g.translate(0,-(b-a)*.5,0).rotateX(angle)
            frame(x0,y+b,d0,g,material)
          }}
          photograph(hinged,mat,face[j],x,y+a,d,pane,b-a,0,crop)
          const dz=Math.sin(-angle)*(b-a)*.5, cy=y+b-Math.cos(angle)*(b-a)*.5
          for(const sign of [-1,1])box(x+sign*(pane*.5-.018),cy,d+dz+.009,.037,b-a,.049,paint,0,angle)
          box(x,cy-(b-a)*.48,d+2*dz,pane,.051,.059,lip)
        }
      }
    }else photograph(f,mat,x,u,y+a,d,width,b-a)
    for(const side of [-1,1]){
      const dx=u+side*width*.5
      photograph(f,m.climb,end[j],dx,y+a,d*.5,d,b-a,side*Math.PI/2)
    }
  })
  // Timber profiles are real relief, so the projecting returns, joints,
  // mouldings and drip rails retain a silhouette when seen from below.
  for(const [level,thick,overhang,material] of [
    [.007,.083,.051,paint],[.079,.034,.034,lip],[base-.056,.032,.031,lip],
    [base,.074,.066,paint],[base+.052,.025,.04,lip],[transom,.045,.031,paint],
    [h-.011,.085,.04,paint],[h+.046,.035,.072,lip],
    [h+.104,.086,.113,paint],[h+.157,.028,.129,0x3e4b49]
  ]){
    const depth=d+overhang
    if(level>h)box(u,y+level,depth*.5,width+2*overhang,thick,depth,material)
    else {
      box(u,y+level,d+.009,width+2*overhang,thick,overhang*1.5,material)
      for(const sign of [-1,1])box(u+sign*(width*.5+.008),y+level,d*.5,overhang*1.5,thick,d,material)
    }
  }
  for(const side of [-1,1]){
    box(u+side*(width*.5-.016),y+h*.5,d-.006,.081,h,.082,paint)
    box(u+side*(width*.5-.038),y+h*.5,.023,.104,h,.095,paint)
  }
  for(let i=1;i<count;i++){
    const a=u+width*(i/count-.5)
    box(a,y+(h+base)*.5,d+.012,.034,h-base,.038,paint)
    if(style!==blue)box(a,y+base*.5,d+.012,.032,base,.037,paint)
  }
}

function leaf(f,m,hinge,y,d,width,height,angle,teal) {
  const {solid}=f,c=Math.cos(angle),s=Math.sin(angle)
  // Both the wood and the two photo surfaces pivot around the hinge.
  const x=hinge+c*width*.5, z=d-s*width*.5, thickness=.054
  const support=new T.BoxGeometry(width,height,thickness)
  support.rotateY(angle)
  solid(x,y+height*.5,z,support,teal?blue.paint:green.paint)
  for(const side of [-1,1]) {
    const bias=side*(thickness*.5+.004)
    photograph(f,teal?m.climb:m.shutters,teal?blueLeaf:greenLeaf,x+s*bias,y,z+c*bias,width,height,angle+(side<0?Math.PI:0))
  }
}

function window(f,m,u,y,width,height,mode,teal) {
  const {box}=f, paint=teal?blue.paint:green.paint
  const r=width*.5
  // A shallow recess behind the shutters, with a stepped limestone surround.
  box(u,y+height*.5,.067,width+.206,height+.18,.148,'light')
  box(u,y+height*.5,.15,width+.018,height+.02,.046,0x292b2a)
  for(const sign of [-1,1]){
    box(u+sign*(r+.089),y+height*.5,.145,.134,height+.096,.133,'light')
    box(u+sign*(r+.023),y+height*.5,.184,.041,height+.114,.055,0xdac6a5)
    box(u+sign*(r-.024),y+height*.5,.191,.062,height,.065,paint)
  }
  for(const [h,w,t,d] of [[-.123,.391,.062,.312],[-.047,.532,.097,.421],[height+.052,.299,.117,.237],[height+.151,.403,.067,.303]])
    box(u,y+h,.122,width+w,t,d,'light')
  const pane=width*.467
  for(const sign of [-1,1]){
    const a=u+sign*pane*.506
    photograph(f,teal?m.climb:m.shutters,teal?casement:reflection,a,y+.031,.19,pane,height-.062,0,
      sign===-1?[0,0,1,1]:[1,0,0,1])
  }
  box(u,y+height*.5,.193,.049,height,.061,paint)
  for(const dy of [.02,height-.02])box(u,y+dy,.197,width,.058,.067,paint)
  if(mode!=='glass')for(const sign of [-1,1]){
    const open=mode==='open'||(mode==='half'&&sign===1)
    const a=open?(sign<0?4.13:-.81):sign<0?0:Math.PI
    const hinge=u+sign*(r-.012)
    leaf(f,m,hinge,y+.009,open?.278:.239,r-.017,height-.018,a,teal)
    for(const t of [.143,.844])f.column(hinge,y+height*t,.277,.021,.023,.127,'iron',7)
  }
}

function blindArch(f,x,y,span) {
  const {box}=f
  for(const [r,rise,t,d,depth] of [[span,1.65,.176,.197,.192],[span-.095,1.546,.097,.214,.193],[span-.239,1.431,.071,.224,.151]]){
    const shape=new T.Shape()
    shape.absellipse(0,0,r+t,rise+t,0,Math.PI,false,0)
    shape.absellipse(0,0,r,rise,Math.PI,0,true,0)
    shape.closePath()
    f.solid(x,y,d,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:20}),'light')
    for(const side of [-1,1])box(x+side*(r+t*.5),y-2.784,d+depth*.5,t,5.568,depth,'light')
  }
  for(let i=0;i<35;i++){
    const a=Math.PI*(i+.5)/35
    box(x+(span-.136)*Math.cos(a),y+1.51*Math.sin(a),.385,.079,.105,.086,'stone',a-Math.PI/2)
  }
  box(x,y+1.734,.334,.249,.244,.212,'light')
}

function roofRail(f,u,y,width) {
  const n=Math.ceil(width/.332)
  for(const [h,t,d] of [[.075,.145,.295],[.774,.122,.231],[.858,.068,.288]])
    f.box(u,y+h,.06,width+.095,t,d,'light')
  for(let i=0;i<n;i++) {
    const x=u+width*((i+.5)/n-.5)
    if(i===0||i===n-1||i===Math.floor(n/2))f.box(x,y+.42,.055,.276,.693,.234,'light')
    else {
      f.column(x,y+.296,.059,.088,.058,.307,'stone',8)
      f.column(x,y+.578,.059,.049,.088,.268,'light',8)
    }
  }
}

function hotelTop(f,m,base,top){
  const {box,L}=f,mid=L/2
  // The central bay has a clear three-light fan over the gallery. Sample
  // only the curved opening to keep its stone reveal in physical relief.
  const y=base+4.519+(top-base-4.832)/3+2.546
  const rx=1.247,ry=.696,cap=new T.Shape()
  cap.absellipse(0,0,rx,ry,0,Math.PI,false,0)
  cap.closePath()
  const pane=new T.ShapeGeometry(cap,26),uv=pane.attributes.uv,p=pane.attributes.position
  for(let i=0;i<p.count;i++){
    const s=(p.getX(i)/rx+1)*.5,t=p.getY(i)/ry
    uv.setXY(i,(1579+202*s)/6000,1-(1881+29*s-58*t)/4000)
  }
  f.solid(mid,y,.131,pane,m.recent)
  const rim=new T.Shape()
  rim.absellipse(0,0,rx+.079,ry+.068,0,Math.PI,false,0)
  rim.absellipse(0,0,rx,ry,Math.PI,0,true,0)
  rim.closePath()
  f.solid(mid,y,.027,new T.ExtrudeGeometry(rim,{depth:.154,bevelEnabled:false,curveSegments:18}),'light')
  for(const sign of [-1,1])box(mid+sign*.457,y+.309,.144,.047,.63,.053,blue.paint)
  box(mid,y-.006,.162,2*rx+.084,.069,.099,blue.paint)
  box(mid,y+1.084,.077,L,.088,.207,0xb29f83)
  box(mid,y+1.188,.118,L,.113,.273,'light')
  // Upper sashes have narrow leaves folded back against the stone. The
  // two taller French doors below have shallow white metal safety grilles.
  for(let k=-1;k<=1;k++){
    const x=mid+k*L/3
    for(const high of k===0?[true]:[true,false]){
      const bottom=high?top-3.101:y-2.368,h=high?1.658:2.27,b=high?1.092:1.117
      box(x,bottom+h/2,.064,b+.242,h+.238,.157,'light')
      box(x,bottom+h/2,.134,b+.066,h+.052,.081,0x233136)
      photograph(f,m.recent,hotelSash,x,bottom,.182,b,h)
      for(const a of [-1,1]){
        const c=x+a*(b/2+.221)
        box(c,bottom+h*.5,.167,.44,h+.062,.092,blue.paint)
        photograph(f,m.recent,hotelShutter,c,bottom,.217,.418,h)
        box(x+a*(b/2-.011),bottom+.5*h,.19,.044,h,.033,0xc3c3b3)
      }
      box(x,bottom+h*.5,.192,.038,h,.037,0xb5b2a1)
      box(x,bottom-.079,.155,b+.336,.094,.398,'light')
      if(!high){
        for(const j of [-1,0,1]){
          box(x+j*.362,bottom+.427,.276,.021,.86,.027,0xc5bfae)
          for(const a of [-1,1])f.solid(x+j*.362,bottom+.427+a*.173,.286,
            new T.TorusGeometry(.146,.012,4,14),0xc7bda5)
        }
        for(const v of [.06,.418,.816])box(x,bottom+v,.27,b,.028,.037,0xbab4a8)
      }
    }
  }
  roofRail(f,mid,top+.318,L-.074)
}

// The bank's side elevation is unusually regular. A deep string course
// separates its two main storeys from a slightly shorter attic. In the
// uphill view the Maltese and company flags fly above the bank lettering.
function bank(f,m,base,top){
  const {L,box}=f,step=(L-1.1)/6
  for(const [y,h,d] of [[base+7.424,.064,.166],[top-4.661,.117,.246],
    [top-4.527,.162,.377],[top-4.393,.094,.463],[top-2.944,.077,.169]])
    box(L/2,y,.073,L,h,d,'light')
  for(let k=0;k<6;k++){
    const x=.55+(k+.5)*step
    for(let j=0;j<3;j++){
      const y=[base+4.667,base+8.217,top-2.636][j],h=j===2?1.496:2.374
      // Slender openings, flat sills and dark recessed louvres. The open
      // leaves form the only interruption to the otherwise flush facade.
      window(f,m,x,y,j===2?1.051:1.192,h,
        j===1&&k===3?'half':(k+2*j)%4===0?'glass':'shut',true)
    }
  }
  for(const side of [-1,1]){
    const u=L*.5+side*4.313
    f.column(u,top+1.317,.151,.024,.044,3.326,0xc6bda7,8)
    f.ball(u,top+3.005,.151,.061,.061,.061,0xcfc3ac)
    // Each strip follows the same folds, including the ink on the bank flag.
    function cloth(x0,x1,t0,t1,material,detail=false){
      const g=new T.PlaneGeometry(1,1,12,4),p=g.attributes.position,uv=g.attributes.uv
      for(let i=0;i<p.count;i++){
        const a=x0+uv.getX(i)*(x1-x0),t=t1-uv.getY(i)*(t1-t0)
        p.setXYZ(i,1.116*a+.044*Math.sin(t*4+a*2)*a,
          -.924*t-.455*a-.139*a*Math.sin(5*a+t),
          .062+.418*a+.174*Math.sin(a*9.276-t)*a)
        if(detail)uv.setXY(i,uv.getX(i)*.256,(.062+uv.getY(i)*.874)/7)
      }
      g.computeVertexNormals()
      f.solid(u,top+2.873,.126+(detail?.018:0),g,material)
    }
    if(side<0){
      cloth(0,.5,0,1,0xe7e1d5)
      cloth(.5,1,0,1,0xa8293b)
      cloth(.104,.164,.066,.278,0x696565,true)
      cloth(.048,.222,.136,.208,0x696565,true)
    }else{
      cloth(0,1,0,1,0xe7e1d5)
      if(m.letters)cloth(.158,.865,.228,.738,m.letters,true)
    }
  }
}

export function southUpper(w,f,id,top) {
  const i=id-547689915, {L,box}=f, mid=L*.5, base=f.grade(mid)
  const m={climb:w.mats['ss-climb'],shutters:w.mats['ss-shutters'],letters:w.mats.southNames,recent:w.mats['ss-opera25']}
  // Recessed limestone frieze and an overhanging cornice above the openings.
  const bands=Math.ceil(L/2.85)
  for(let k=0;k<bands;k++)photograph(f,m.climb,limestone,L*(k+.5)/bands,top-.817,.039,L/bands,.389,0,
    k%2?[.97,.47,.02,.87]:[.02,.16,.97,.56])
  box(mid,top-.828,.079,L,.069,.167,'light')
  for(let k=0;k<Math.floor(L/.363);k++)box(.206+k*.363,top-.225,.193,.139,.139,.17,'light')
  if(i===0){
    box(mid,base+7.869,.076,L-1.059,7.648,.156,'light')
    // The blind recess, two projecting gallariji and open stone parapet
    // form a single composition above the first pair of shops.
    for(const side of [-1,1]){
      photograph(f,m.climb,limestone,mid+side*2.941,base+4.065,.159,.557,7.36,0,
        side<0?[.16,.01,.51,.99]:[.75,.01,.442,.99])
    }
    blindArch(f,mid,base+9.681,2.368)
    const projection=f.inset(-.169)
    gallery(projection,m,mid,base+4.072,2.903,balconyBlue,{flush:true,height:2.485,depth:.857})
    gallery(projection,m,mid,base+7.245,4.077,blue,{height:2.579,depth:1.01,short:true})
    photograph(f,m.recent,gable,mid,base+9.866,.182,2.264,1.568)
    box(mid,base+10.596,.198,2.232,.089,.129,'light')
    roofRail(f,mid,top+.322,L-.547)
    return
  }
  if(i===3){
    bank(f,m,base,top)
    return
  }
  const count=i===1?3:i===2?1:2, span=L/count
  const options=[
    null,
    [['open','shut','shut'],['shut','gallery','glass'],['gallery','shut','half']],
    [['glass','shut','glass']],
    null,
    [['gallery','open','glass'],['shut','half','shut']]
  ][i]
  for(let j=0;j<3;j++) {
    const y=base+4.398+j*(top-base-4.832)/3
    for(let k=0;k<count;k++){
      if(i===1&&(j===2||j===1&&k!==1))continue
      const u=span*(k+.5), mode=options[k][j], teal=i<3
      if(mode==='gallery'){
        const ornate=i===4, style=ornate?green:uphill
        const width=Math.min(span-.513,i===1&&j===0?3.45:3.19)
        gallery(f,m,u,y+.121,width,style,{ornate,open:j===1?2:1,height:2.39,short:j===0,
          ...(i===1&&j===1?{count:5,depth:.523}:{})})
      }else{
        const w0=i===2?1.392:1.488
        window(f,m,u,y+.154,w0,2.096-j*.081,mode,teal)
      }
    }
  }
  if(i===1)hotelTop(f,m,base,top)
  // A narrow dressed stone border, with restrained variations between lots.
  if(i===2||i===4)for(const edge of [-1,1]){
    const a=mid+edge*(mid-.211)
    for(let k=0;k<5;k++){
      const h=(top-base-4.793)/5
      photograph(f,m.shutters,stoneBand,a,base+3.957+k*h,.195,.331,h,0,k%2?[1,0,0,1]:undefined)
    }
  }
}
