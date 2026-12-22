import * as T from 'three'
import {glass} from './storefront.js'

// VAL 1530 and the left photograph in VAL 876+877, April 2018.
// Frame origin is the western end of way 261426831. The long, coloured
// galleries of the adjoining house stop at 18.2 m.
const stone='stone',pale='light',rough='rough',dark='dark',iron='iron'
const pair=[-1,1],ivory=0xe2d9c8,sand=0xc2a782,shadow=0x403b37,night=0x252328
const graphite=0x505253,ash=0x686967,taupe=0x978070,trim=0xac9882

function cable(f,pts,r,mat=0x44382f){
  const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(path,pts.length*3,r,4,false),mat)
}

// Tint the stock limestone with broad remnants of limewash, older courses
// below the service hatch and narrow runoff directly under the roof edge.
function masonry(w,f,lo,hi){
  const span=f.L-18.2,mid=18.2+span/2
  const m=w.mats.stone.clone()
  m.name='183 Republic · weathered limestone';m.vertexColors=true
  const g=new T.PlaneGeometry(span,hi-lo,68,66),p=g.attributes.position,colors=[]
  const spot=(a,b)=>Math.exp(-a*a-b*b)
  for(let i=0;i<p.count;i++){
    const u=mid+p.getX(i),v=(hi-lo)/2-p.getY(i)
    const noise=Math.sin(i*362.41)*.036+.034*Math.sin(u*6.9+Math.cos(v*3)*2.1)
    const wash=.22*spot((u-20.51)/2.3,(v-5.3)/4.17)+.179*spot((u-31.27)/1.4,(v-4)/4.9)
    let k=.932+noise+wash-.24*spot((u-20.55)/2.91,(v-11.58)/2.08)
    for(const x of [19.53,25.637,28.864,30.08])k-=(.4+noise)*spot((u-x)/.173,v/1.291)
    k-=.193*spot(v/.238,0)
    colors.push(k*1.033,k*(.936+wash*.24),k*(.843+wash*.621))
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  f.solid(mid,(lo+hi)/2,.024,g,m)
}
function cornice(f,u,y,b,d=.36){
  for(const [v,h,ext,k,m] of [[0,.066,0,.58,stone],[.081,.103,.066,.737,dark],
    [.157,.046,.129,.841,pale],[.226,.099,.233,.858,stone],[.307,.066,.315,1,rough]])
    f.box(u,y+v,d*k*.5,b+ext,h,d*k,m)
}
function arch(f,u,y,b,r,c){
  f.solid(u,y,.11,new T.CircleGeometry(b/2,26,0,Math.PI).scale(1,2*r/b,1),night)
  for(const [offset,t,d,m] of [[.018,.045,.163,c],[.103,.069,.181,c],[.183,.024,.199,stone]]){
    const a=b/2+offset
    const arc=new T.TorusGeometry(a,t,6,22,Math.PI).scale(1,(r+offset)/a,1)
    f.solid(u,y,d,arc,m)
  }
}
function sash(w,f,u,y,b,h,finish=ivory,large=false,open=false){
  const {box}=f
  box(u,y+h/2,.061,b+.103,h+.078,.067,shadow)
  box(u,y+h/2,.094,b-.033,h-.015,.025,large?0x555554:0x363334)
  if(large){
    // Venetian blind behind the left-hand opening, with one leaf raised.
    for(const s of pair){
      const a=u+s*b/4
      box(a,y+h*.814,.114,b*.438,h*.322,.019,0xd7d2c5)
      for(let i=0;i<3;i++)box(a,y+h*(.711+i*.105),.13,b*.428,.017,.016,ash)
      if(u<21&&s>0)for(let i=0;i<10;i++)
        box(a,y+.121+i*.177,.13,b*.436,.166,.029,ivory,0,.19)
      for(let j=1;j<=5;j++)box(a,y+j*h*.107,.159,b*.45,.021,.016,0xaa9d8a)
      const t=u+s*(b/2+.116)
      box(t,y+h*.5,.137,.226,h+.245,.218,stone)
      for(const a of [-1,1])f.column(t+.066*a,y+h*.5,.236,.031,.031,h+.157,pale,7)
    }
    box(u,y+h*.644,.173,b,.081,.067,finish)
    box(u,y+h+.084,.133,b+.401,.169,.245,stone)
    box(u,y+h+.133,.207,b+.438,.072,.134,pale)
    cornice(f,u,y-.349,b+.258,.332)
  }else{
    box(u,y+h+.066,.114,b+.217,.082,.199,stone)
    box(u,y-.048,.107,b+.113,.077,.161,pale)
  }
  glass(w,f,u,y+.033,.149,b-.074,h-.061)
  for(const q of [-1,0,1])box(u+q*(b/2-.025),y+h/2,.164,q?.046:.068,h,.053,finish)
  for(const a of [0,h])box(u,y+a,.163,b,.05,.056,finish)
  if(open){
    const [x,z]=f.at(u+b*.347,.353)
    for(const a of [.017,h-.016])w.box(x,y+a,z,b*.482,.044,.042,finish,f.yaw+.647)
    box(u+b*.155,y+h/2,.512,.044,h,.05,finish)
  }
}
function hood(f,u,y,b){
  // Recessed dentils support a broad horizontal projecting drip stone.
  cornice(f,u,y+.172,b+.427,.48)
  for(let j=-3;j<=3;j++){
    const t=u+j*(b+.28)/6.74
    f.box(t,y+.159,.164,.154,.215,.277,stone)
    f.box(t,y+.087,.133,.169,.091,.191,pale)
  }
}
function consoleStone(f,u,y,depth){
  const shape=new T.Shape()
  shape.moveTo(0,0);shape.lineTo(depth,0);shape.lineTo(depth,-.115)
  shape.bezierCurveTo(depth*.936,-.234,depth*.734,-.254,depth*.672,-.371)
  shape.bezierCurveTo(depth*.527,-.611,depth*.287,-.498,depth*.236,-.897)
  shape.lineTo(0,-.897);shape.closePath()
  const g=new T.ExtrudeGeometry(shape,{depth:.234,bevelEnabled:false,curveSegments:5}).rotateY(-Math.PI/2)
  f.solid(u+.117,y,.023,g,stone)
  f.box(u,y-.052,depth-.116,.306,.119,.318,pale)
  f.box(u,y-.894,.151,.26,.059,.278,stone)
}
function bevel(f,u,y,d,b,h,col,light){
  f.box(u,y,d,b,h,.04,0x383431)
  f.box(u,y,d+.021,b-.061,h-.068,.036,light)
  f.box(u,y,d+.036,b-.121,h-.119,.038,col)
}
function room(w,f,u,y,b,small=false){
  const {box}=f,n=small?3:6,col=small?taupe:graphite,edge=small?trim:ash
  const d=small?.859:1.021,h=small?2.526:2.863,apron=small?.785:.903
  const sill=apron+.087,transom=h-.658,step=(b-.081)/n
  box(u,y+h/2,d/2,b,h,d,col)
  box(u,y-.082,d/2,b+.082,.154,d+.059,stone)
  box(u,y-.011,d/2,b+.102,.048,d+.076,pale)
  const count=small?2:4
  for(let j=0;j<count;j++)consoleStone(f,u+(j/(count-1)-.5)*(b-.31),y-.156,d-.063)
  for(const s of pair){
    const a=u+s*b/2
    box(a,y+(sill+transom)/2,d*.506,.046,transom-sill,d-.158,0x454440)
    box(a,y+h-.404,d*.506,.046,.364,d-.166,0x343539)
    box(a+s*.029,y+apron*.474,d*.507,.036,apron-.176,d-.165,edge)
    box(a+s*.041,y+apron*.474,d*.507,.036,apron-.274,d-.248,col)
    for(const offset of [.101,d-.072])box(a,y+h/2,offset,.083,h,.077,col)
    const wall={solid:(x,v,t,g,m)=>f.solid(a+s*(.028+t),v,d*.5-s*x,g.rotateY(s*Math.PI/2),m)}
    glass(w,wall,0,y+sill,.002,d-.169,transom-sill)
    for(const t of [sill,transom])box(a,y+t,d/2,.077,.078,d+.045,edge)
  }
  for(let i=0;i<n;i++){
    const t=u+(i-(n-1)/2)*step,k=small&&i===1
    box(t,y+(transom+sill)/2,d+.012,step-.074,transom-sill,.027,k?night:0x414143)
    box(t,y+h-.389,d+.015,step-.096,.372,.037,0x393739)
    for(const a of [h-.618,h-.185])box(t,y+a,d+.052,step-.051,.037,.056,edge)
    glass(w,f,t,y+h-.579,d+.037,step-.123,.369)
    if(k){
      // The small central top-hung sash is pushed out over the cloth.
      for(const s of pair)box(t+s*(step*.5-.036),y+transom-.131,d+.409,.043,.04,.787,edge,0,.339)
      box(t,y+transom-.257,d+.786,step,.044,.038,edge)
      box(t,y+transom-.128,d+.414,step-.081,.018,.762,'glass',0,.339)
    }else glass(w,f,t,y+sill,d+.03,step-.079,transom-sill)
    for(const s of pair){
      const a=t+s*(step/2-.025)
      box(a,y+(transom+sill)/2,d+.047,.042,transom-sill,.058,col)
      box(a,y+(transom+sill)/2,d+.078,.013,transom-sill,.015,edge)
      box(a,y+h-.384,d+.039,.044,.471,.057,col)
      box(a,y+sill+.517,d+.091,.015,.234,.021,iron)
      for(const v of [.408,.626])box(a,y+sill+v,d+.078,.019,.019,.046,iron)
    }
  }
  const end=small?b/3:step
  for(const s of pair)bevel(f,u+s*(b-end)/2,y+apron*.473,d+.009,end-.108,apron-.154,col,edge)
  bevel(f,u,y+apron*.473,d+.009,b-2*end-.077,apron-.154,col,edge)
  for(const [v,height,extra,m] of [[.047,.065,.044,edge],[apron-.044,.084,.082,shadow],
    [apron+.042,.096,.119,col],[apron+.096,.034,.138,edge],[transom,.096,.098,col],
    [h-.16,.085,.098,col],[h-.072,.071,.155,edge],[h-.004,.071,.216,col]]){
    box(u,y+v,(d+extra)/2,b+extra*1.35,height,d+extra,m)
  }
  const hood=new T.PlaneGeometry(b+.318,d+.334,Math.round(b/.096)*4,1)
  const p=hood.attributes.position
  for(let i=0;i<p.count;i++)p.setZ(i,.018*Math.cos(i*Math.PI/2))
  hood.computeVertexNormals();hood.rotateX(-Math.PI/2+.068)
  f.solid(u,y+h+.089,(d+.277)/2,hood,small?0x5d4941:0x564c43)
}

// Several fragments of rendered finish survive around the entrance. The
// left opening has a boarded leaf and a wired transom in the 2018 view.
function boarded(f,u,y){
  const {box}=f,b=1.483
  box(u,y+1.574,.062,b+.091,3.209,.071,shadow)
  for(let j=-4;j<=4;j++)box(u+j*.159,y+1.186,.12,.155,2.419,.061,
    [0xafa998,0xb6b2a1,0xb6ae99,0xcac4b1][(j+5)%4])
  for(const s of pair){
    box(u+s*.719,y+1.576,.142,.087,3.199,.104,0xb4ad98)
    box(u+s*.036,y+1.267,.177,.055,2.473,.061,0x998d7c)
  }
  for(const v of [1.28,2.407,3.159])box(u,y+v,.182,b+.04,.071,.086,v<1.6?0x704931:sand)
  for(let j=-17;j<=17;j++){
    const v=j*.054
    for(const s of pair){
      const a=Math.max(-.325,-.651-v),c=Math.min(.325,.651-v)
      if(a<c)box(u+v+(a+c)/2,y+2.784+s*(a+c)/2,.15,.009,(c-a)*1.414,.009,ash,-s*Math.PI/4)
    }
  }
  box(u+.981,y+1.048,.101,.258,.429,.174,0x59483e)
  for(let i=0;i<8;i++)box(u+.981,y+.899+i*.043,.196,.222,.018,.042,0x8d7e63,0,.24)
}
function entrance(f,u,y,b,small=false){
  const {box}=f,h=small?2.488:2.764,r=small?.357:.517,rose=small?0xc7ad90:0xd6b39a
  box(u,y+h/2,.081,b+.339,h+.077,.096,night)
  arch(f,u,y+h,b,r,rose)
  for(const s of pair){
    const a=u+s*(b/2+.104)
    box(a,y+h/2,.129,.231,h+.068,.164,rose)
    f.column(a,y+h/2,.181,.072,.072,h-.033,rose,10)
    box(a,y+.292,.14,.282,.681,.226,stone)
    box(a,y+h-.053,.143,.293,.112,.249,rose)
    if(small)continue
    const v=u+s*b*.249
    box(v,y+h*.486,.157,b*.492,h*.974,.066,0x906e59)
    box(v,y+h*.488,.187,b*.451,h*.964,.039,0xb79275)
    bevel(f,v,y+h*.552,.221,b*.364,h*.642,0xb09077,0xd1a58c)
    box(v,y+h*.113,.204,b*.433,.398,.06,0xb59377)
    f.ball(v+s*.028,y+1.428,.307,.045,.052,.039,0x483931)
  }
  box(u,y+h-.057,.171,b,.117,.132,small?shadow:0x7a5541)
  box(u,y+.039,.189,b+.439,.167,.366,pale)
  if(small){
    box(u,y+1.289,.14,b-.029,.138,.056,0xc7bba5)
    box(u,y+.59,.141,b-.032,1.158,.041,0x4e4941)
    box(u-.77,y+1.391,.165,.196,.147,.069,0x925428)
    box(u-.77,y+1.702,.148,.111,.191,.083,0x6b6560)
  }else {
    cornice(f,u,y+h+r+.081,b+.129,.372)
    box(u+.791,y+1.552,.243,.119,.19,.046,0xaa9b8a)
    box(u+.791,y+1.583,.269,.079,.052,.021,0x373e3b)
    box(u,y+.756,.236,.047,.497,.019,0xcdaa8d)
  }
}

function cloth(f,u,y,d){
  // Red and white hanging textile. Its dark crest is indistinct in the
  // source, so leave a central ochre field and retain the striped border.
  const g=new T.PlaneGeometry(1.293,.924,30,12),p=g.attributes.position,uv=g.attributes.uv
  const colors=[]
  for(let j=0;j<p.count;j++){
    const s=uv.getX(j),t=uv.getY(j),v=Math.sin(23*s+t*.681)
    p.setZ(j,.067*v+.053*(1-t)+.013*Math.cos(s*61));p.setY(j,p.getY(j)+.032*v*t-.107*s)
    const border=Math.min(s,1-s,t,1-t),stripe=border<.08&&Math.floor((s+t)*17)%2===0
    const col=new T.Color(stripe?0xe9dec8:s>.19&&s<.49&&t>.19&&t<.78?0xb97921:0xab2524)
    colors.push(col.r,col.g,col.b)
  }
  g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  f.solid(u,y,d,g,new T.MeshLambertMaterial({name:'183 Republic · hanging cloth',side:T.DoubleSide,vertexColors:true}))
}

export function republicGrey(w,f,roof){
  const {box,grade,L}=f,a=18.2,b=L-a,mid=a+b/2
  const hi=grade(25.82)+13.596,low=Math.min(roof-.18,grade(a)-.72)
  // The parapet is straight. The very shallow fall of the roof is hidden
  // behind it. Keep the mass inside the perpendicular side-street edge.
  // The first two door reveals on Triq it-Turġien cut into this
  // return. Retain the full width only above their lintels.
  const lintel=grade(L)+3.096
  box(mid,(lintel+hi-.369)/2,-5.319,b,hi-.369-lintel,10.668,stone)
  box(mid-.54,(low+lintel)/2,-5.319,b-1.08,lintel-low,10.668,stone)
  box(L-.535,(low+lintel)/2,-.431,1.089,lintel-low,.892,stone)
  box(mid,hi-.197,-.129,b,.398,.294,stone)
  masonry(w,f,low,hi)
  const rim=new T.BufferGeometry()
  const verts=[-b/2,0,0, b/2,0,0, b/2,0,-10.494,-b/2,0,-10.494,
    -1.62,.245,-5.173,1.62,.245,-5.173]
  rim.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  rim.setIndex([0,1,5,0,5,4,1,2,5,2,3,4,2,4,5,3,0,4]);rim.computeVertexNormals()
  f.solid(mid,hi-.362,-.123,rim,rough)
  const stack=L-1.125
  box(stack,hi+.266,-.526,.66,1.224,.749,rough)
  box(stack,hi+.871,-.526,.814,.091,.878,dark)
  box(stack,hi+1.005,-.526,.676,.19,.748,stone)
  f.column(stack-.101,hi+1.409,-.562,.079,.082,.738,0x343337,10)
  f.column(stack-.101,hi+1.776,-.562,.089,.089,.04,iron,10)
  // Align the six lights with the central hood. The door is noticeably
  // left of the gallery centre, with the last three-light room lower down.
  const left=20.114,centre=24.686,right=29.288,door=22.962,lower=30.05
  for(const x of [left,centre,right]){
    sash(w,f,x,hi-2.082,1.183,1.262)
    hood(f,x,hi-2.977,1.692)
    if(x!==centre)sash(w,f,x,hi-6.307,1.475,3.102,0x747674,true)
  }
  sash(w,f,19.992,hi-9.499,1.292,1.634,0xd0c9b7)
  sash(w,f,door,hi-9.477,1.116,1.568,0xbdb49e,false,true)
  room(w,f,centre,hi-6.294,4.988)
  const lowerBase=hi-9.643
  room(w,f,lower,lowerBase,2.417,true)
  cloth(f,lower+.079,lowerBase+.474,1.012)
  const main=grade(door)+.052,g=grade(lower)+.064
  boarded(f,19.794,grade(19.794)+.037)
  box(24.276,main+1.764,.039,.632,3.917,.026,0x9f907d)
  box(28.195,g+1.642,.037,6.871,3.812,.024,0xd5b890)
  box(27.026,g+1.837,.067,.784,1.174,.072,night)
  for(const s of pair)box(27.026+s*.371,g+1.837,.117,.064,1.18,.044,0xbfa27e)
  box(27.026,g+1.237,.118,.788,.047,.127,pale)
  entrance(f,door,main,1.469)
  entrance(f,lower,g,1.182,true)
  const t=main+3.743
  cable(f,[[a+.028,t+.27,.18],[20.709,t+.045,.171],[22.923,t+.039,.194],
    [24.494,t+.141,.21],[26.41,t+.057,.131],[28.694,t+.032,.109],[L-.047,t-.052,.113]],.018)
  cable(f,[[a+.025,t+.33,.126],[20.338,t+.105,.141],[21.084,t+.132,.132],
    [21.489,t+.729,.185],[21.224,hi-5.72,.172],[21.611,hi-3.053,.159],[21.85,hi-.03,.134]],.009)
  cable(f,[[a+.043,hi-2.011,.084],[22.35,hi-2.297,.164],[26.41,hi-2.191,.098],[L-.035,hi-2.158,.116]],.011)
  cable(f,[[a+.035,t-.594,.168],[19.816,t-.812,.181],[21.056,t-.572,.16],[21.757,t-.817,.195]],.021,ivory)
  box(24.472,t+.389,.168,.212,.26,.189,0xa49d8c)
  box(24.472,t+.389,.274,.184,.216,.035,ivory)
}
