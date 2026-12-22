import * as T from 'three'
import {surface,glass} from './storefront.js'

// Read from left to right in Williamross93's June 2015 photograph from
// the fort. The photographed roofline has two quite different neighbours.
const photo=q=>['fe-approach',2592,1936,q]
const limestone='stone',fresh='light',old='dark',sides=[-1,1]
const milk=0xd2cbbb, putty=0xb5a384, indigo=0x253448, ivory=0xe2dabf
const umber=0x694e37, red=0x915148, iron=0x353134
const whitePane=photo([1582,1340,1649,1341,1649,1383,1582,1381])
const whiteDoor=photo([1292,1116,1311,1116,1311,1214,1292,1213])
const timberPane=photo([1500,1041,1518,1041,1518,1068,1500,1068])
const shuttered=photo([1435,1564,1534,1566,1532,1646,1435,1642])
const glassDoor=photo([1119,1264,1132,1261,1132,1337,1119,1333])
const galleryFrames=[
  [milk,photo([65,935,157,936,156,1014,65,1013])],
  [milk,photo([193,938,288,938,287,1011,194,1012])],
  [putty,photo([686,1086,724,1086,725,1149,686,1146])],
  [indigo,photo([997,1212,1053,1210,1053,1298,997,1292])],
  [ivory,photo([1091,1121,1137,1121,1138,1220,1091,1216])],
  [ivory,photo([1177,1109,1231,1109,1231,1217,1178,1210])],
  [putty,photo([2450,1107,2566,1109,2566,1214,2450,1214])],
  [0x263638,photo([997,1212,1053,1210,1053,1298,997,1292])]
]
// From the two ochre bays past the copper drainpipe, then down the splay.
// The same spans cut both the building core and its thin render layers.
const entrances={
  3:[[1.641,1.482,.811,3.58],[Math.hypot(9.4,.64)-1.688,1.482,.798,2.68]],
  4:[[1.263,1.534,.821,3.79],[4.817,.848,.79,1.997],[6.947,.954,.797,2.723],
    [9.172,1.467,.749,3.339],[13.971,1.375,.902,3.204],[18.612,1.176,.936,3.187],
    [21.027,1.828,.777,2.767],[22.688,.861,.799,2.714],[24.136,1.352,.754,2.724],
    [26.827,1.257,.774,2.996],[29.497,1.316,.852,3.355],[31.107,1.282,.823,2.876],
    [32.362,.749,.748,2.161],[36.98,1.753,.78,2.994],[39.33,2.173,.726,2.865],
    [46.03,1.342,.764,2.812],[53.697,1.353,.768,2.823],[57.812,1.296,.788,2.799]]
}
export function fortHomeCuts(id,edge){
  if(id===1335597174)return entrances[edge]?.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}

export function fortHomes(w,f,id,edge,bays,piece){
  const south=id===908814595&&(edge===2||edge===3)
  const north=id===1335597174&&(edge===3||edge===4)
  if(!south&&!north)return false
  const {L,box,grade}=f
  const cuts=fortHomeCuts(id,edge)
  const bar=(u,y,d,b,h,t,m,angle=0,fine=true)=>{
    if(piece)piece(f,u,y,d,b,h,t,m,fine,angle)
    else box(u,y,d,b,h,t,m,angle)
  }
  function surround(x,y,b,h,frame,d=.155){
    for(const s of sides){
      bar(x+s*b/2,y+h/2,d,.056,h+.045,.074,frame)
      bar(x,y+h*(1+s)/2,d,b,.061,.076,frame)
    }
  }
  function coat(l,r,bottom,top,d,thick,m){
    function strip(a,b,y){
      if(b-a>.001&&top>y)box((a+b)/2,(y+top)/2,d,b-a,top-y,thick,m)
    }
    let start=l
    for(const {centre:x,width:b,height:h} of cuts){
      const a=Math.max(l,x-b/2),end=Math.min(r,x+b/2)
      if(end<=a)continue
      strip(start,a,bottom);strip(a,end,Math.max(bottom,grade(x)+h))
      start=end
    }
    strip(start,r,bottom)
  }
  // A real curved soffit and a separate projecting archivolt. The former
  // meets the rectangular shell cut across its full depth.
  function bow(x,y,r,rise,thick,d,depth,m,infill=false){
    const sh=new T.Shape()
    sh.absellipse(0,0,r,rise,Math.PI,0,true)
    if(infill){sh.lineTo(r,rise+.014);sh.lineTo(-r,rise+.014)}
    else sh.absellipse(0,0,r+thick,rise+thick,0,Math.PI,false)
    sh.closePath()
    f.solid(x,y,d,new T.ExtrudeGeometry(sh,{depth,bevelEnabled:false,curveSegments:10}),m)
  }
  function fan(x,y,r,h,d,m,n){
    f.solid(x,y,d,new T.CircleGeometry(r,20,0,Math.PI).scale(1,h/r,1),0x20232a)
    bow(x,y,r-.028,h-.028,.059,d+.009,.052,m)
    for(let j=1;j<n;j++){
      const a=Math.PI*j/n,dx=(r-.022)*Math.cos(a),dy=(h-.022)*Math.sin(a)
      bar(x+dx/2,y+dy/2,d+.04,.031,Math.hypot(dx,dy),.041,m,-Math.atan2(dx,dy))
    }
    bar(x,y,d+.036,r*2,.076,.068,m)
  }
  function portal(index,paint,style,step=.161,rise=0,lining=fresh){
    const {centre:x,width:b,height:h,depth:D}=cuts[index]
    const g=grade(x),y=g+step,end=g+h,r=b*.5,d=.071-D,head=end-rise
    const rail=style==='black'?.53:style==='green'?.513:0
    const top=head-rail,H=top-y
    // Walls and paving run continuously from street to closed leaf.
    for(const s of sides)box(x+s*(r+.023),g+h*.5,(.142-D)/2,.055,h,D+.142,lining)
    box(x,end+.02,(.137-D)/2,b+.02,.055,D+.137,lining)
    box(x,y-(step+.284)/2,(.207-D)/2,b+.127,step+.284,D+.207,limestone)
    box(x,y-.026,(.233-D)/2,b+.162,.063,D+.233,fresh)
    if(step>.25)box(x,g+.059,.252,b+.069,.171,.274,limestone)
    box(x,g+h/2,d-.041,b+.028,h,.07,0x201f1e)
    if(rise){
      bow(x,head,r,rise,0,-D,D+.145,lining,true)
      bow(x,head,r,rise,.109,.122,.066,lining)
      if(style!=='cellar')fan(x,head,r-.022,rise-.023,d,paint,style==='ivory'?1:7)
    }
    if(style==='cellar')return
    if(style==='roller'){
      box(x,y+H/2,d,b,H,.053,paint)
      for(let i=0;i<21;i++)bar(x,y+H*(i+.5)/21,d+.029,b,.034,.035,0x74503d)
      for(const s of sides)box(x+s*(r-.027),y+H/2,d+.061,.061,H,.082,iron)
      return
    }
    if(style==='black'){
      // Inset scrolls in 179's rectangular iron transom.
      for(const s of sides)for(const a of sides){
        const points=[]
        for(let j=0;j<=14;j++){
          const theta=j*.461,rad=.019+.009*j
          points.push(new T.Vector3(s*(.168+rad*Math.cos(theta)),a*(.112+rad*.78*Math.sin(theta)),0))
        }
        points.push(new T.Vector3(.591*s,-a*.089,0),new T.Vector3(.714*s,a*.154,0))
        f.solid(x,top+.257,d+.051,new T.TubeGeometry(new T.CatmullRomCurve3(points),23,.014,4,false),0x50473a)
      }
    }
    if(style==='green')for(let k=-3;k<=3;k++)bar(x+k*.155,top+.26,d+.097,.019,.484,.035,iron)
    const p=style==='grid'?0x25262a:paint
    for(const s of sides){
      const u=x+s*b*.245,wid=b*.471
      box(u,y+H/2,d,wid,H-.024,.067,p)
      surround(u,y+.058,wid-.063,H-.12,paint,d+.054)
      if(style==='grid'){
        for(const k of [-1,1])bar(u+k*wid*.158,y+H/2,d+.067,.04,H-.14,.05,paint)
        bar(u,y+H*.46,d+.071,wid,.138,.061,paint)
      }else if(style==='timber'){
        for(let k=1;k<=4;k++)bar(u+wid*(k/5-.5),y+H*.5,d+.037,.012,H-.142,.018,0x462f22)
      }else if(style!=='plain'){
        const spans=style==='jade'||style==='black'?[[.078,.922]]:[[.066,.221],[.277,.738],[.795,.928]]
        for(const [l,a] of spans){
          const v=y+H*l,height=H*(a-l)
          box(u,v+height/2,d+.046,wid-.181,height,.024,style==='blue'&&l===.277?0x2c3a43:paint)
          surround(u,v,wid-.176,height,paint,d+.074)
          if(style==='blue'&&l===.277){
            for(let j=-1;j<=1;j++)bar(u+j*.073,v+height/2,d+.093,.031,height,.034,paint)
            bar(u,v+height*.51,d+.093,wid-.166,.087,.047,paint)
          }
        }
      }
      if(style!=='timber'&&style!=='grid'){
        const q=y+H*(style==='jade'?.546:.505),metal=style==='black'||style==='green'?0xbe9958:0xd7d3bc
        f.ball(u,q,d+.114,.059,.059,.044,metal,8)
      }
    }
    bar(x,top,d+.067,b,.084,.091,paint)
    bar(x,y+H*.5,d+.063,.046,H,.073,paint)
    if(style==='ivory'||style==='black'||style==='green'){
      box(x+r-.047,y+1.256,-.21,.111,.358,.124,iron)
      for(let j=0;j<4;j++)bar(x+r-.05,y+1.146+j*.068,-.131,.05,.025,.019,putty)
    }
  }
  function window(x,y,b,h,panel=whitePane,frame=milk,lintel=true){
    box(x,y+h*.5,.075,b+.139,h+.11,.088,0x3f3930)
    surface(f,panel,x,y,.127,b,h)
    surround(x,y,b,h,frame)
    if(b>1.06)bar(x,y+h/2,.166,.045,h,.048,frame)
    if(h>1.53)bar(x,y+h*.783,.166,b,.047,.049,frame)
    box(x,y-.06,.116,b+.267,.112,.277,fresh)
    if(lintel){
      box(x,y+h+.094,.101,b+.369,.154,.235,limestone)
      box(x,y+h+.193,.127,b+.463,.055,.302,fresh)
    }
  }
  function arch(x,b,h,door,colour=umber){
    const y=grade(x)+.098,r=b*.5
    window(x,y,b,h,door,colour,false)
    f.solid(x,y+h,.116,new T.CircleGeometry(r,20,0,Math.PI),0x282829)
    for(let i=0;i<11;i++){
      const a=(i+.5)*Math.PI/11,ring=r+.073
      box(x+ring*Math.cos(a),y+h+ring*Math.sin(a),.114,
        (r+.135)*.285,i===5?.234:.144,i===5?.27:.20,i===5?fresh:limestone,a-Math.PI/2)
    }
    for(let j=1;j<6;j++){
      const a=j*Math.PI/6
      bar(x+r*.5*Math.cos(a),y+h+r*.5*Math.sin(a),.15,.027,r,.024,iron,a-Math.PI/2)
    }
    for(const s of sides){
      box(x+s*(r+.075),y+h*.5,.117,.141,h,.19,limestone)
      box(x+s*(r+.075),y+h,.123,.23,.102,.271,fresh)
      box(x+s*(r+.075),y+.132,.095,.237,.377,.268,old)
    }
    bar(x,y+h,.191,b+.109,.094,.096,colour)
    box(x,y-.063,.177,b+.246,.128,.4,fresh)
    f.ball(x+.121,y+.977,.199,.036,.036,.044,0xa28755,6)
  }
  function gutter(u,b,t){
    bar(u,(b+t)/2,.107,.083,t-b,.095,0x6c5e4d,0,false)
    for(let y=b+.58;y<t;y+=2.28)bar(u,y,.108,.135,.038,.137,iron)
    box(u,b+.031,.155,.102,.132,.215,0x6c5e4d,0,-.425)
  }
  function knee(x,y,d,m){
    box(x,y-.182,d*.5,.216,.195,d*.978,m)
    box(x,y-.388,d*.317,.202,.23,d*.631,m,0,-.378)
    box(x,y-.529,.129,.185,.168,.248,m)
  }
  function openRail(x,y,b,d=.736,col=iron){
    box(x,y-.076,d*.521,b+.16,.16,d+.156,limestone)
    for(const s of sides){
      knee(x+s*b*.383,y-.051,d,fresh)
      for(const a of [.085,.988])bar(x+s*b/2,y+a,d/2,.05,.048,d,col)
      for(let i=1;i<=4;i++)bar(x+s*b/2,y+.511,i*d/5,.023,.942,.024,col)
    }
    for(const a of [.095,.147,.91,.987])bar(x,y+a,d,b+.071,.043,.055,col)
    const k=Math.ceil(b/.139)
    for(let i=0;i<=k;i++)bar(x+b*(i/k-.5),y+.5,d,.023,.934,.027,col)
  }
  function gallery(x,y,b,h,index,d=.866){
    const [paint,panel]=galleryFrames[index]
    box(x,y+h*.5,d*.499,b-.05,h-.053,d-.032,paint)
    surface(f,panel,x,y+.023,d+.008,b-.035,h-.047)
    glass(w,f,x,y+.358*h,d+.016,b-.069,h*.567)
    for(const s of sides){
      const edge=x+s*b/2
      const face={solid:(u,t,v,g,m)=>{
        const [X,Z]=f.at(edge+s*v,d/2-s*u)
        w.mesh(g,m,X,t,Z,f.yaw+s*Math.PI/2)
      }}
      surface(face,timberPane,0,y+.351*h,.003,d-.102,.568*h)
      for(const a of [.028,.327,.783,.948])
        bar(edge,y+a*h,d*.5,.064,.056,d+.09,paint)
      for(const a of [.053,.944])bar(edge,y+h*.5,d*a,.073,h,.086,paint,0,false)
      knee(x+b*s*.378,y-.117,d,index===3?old:fresh)
    }
    const lights=b>2.446?4:3
    for(let i=0;i<=lights;i++){
      const u=x+b*(i/lights-.5)
      bar(u,y+.648*h,d+.035,.054,.635*h,.07,paint)
      if(i%2===0||i===lights)bar(u,y+.176*h,d+.022,.069,.314*h,.069,paint)
    }
    for(const a of [.033,.288,.341,.785,.933,.973])
      bar(x,y+h*a,d+.039,b+.088,.049,.067,paint,0,false)
    for(const [a,e,t,m]of [[-.159,.227,.148,limestone],[-.051,.112,.114,paint],
      [h,.133,.084,paint],[h+.075,.259,.089,index===5?red:paint],[h+.135,.298,.039,0x63594d]])
      box(x,y+a,d/2,b+e,t,d+e*.75,m)
    if(index===5){
      // A timber casement propped open over the pavement.
      const u=x-b*.23,top=y+.77*h,angle=-.533,H=.89
      const leaf={solid:(v,a,t,g,m)=>{
        const [X,Z]=f.at(v,d+.087+t)
        w.mesh(g,m,X,a,Z,f.yaw,0,angle)
      }}
      surface(leaf,timberPane,u,top-H*(1+Math.cos(angle))/2,-Math.sin(angle)*H/2,.646,H)
      for(const s of sides)box(u+s*.327,top-H*Math.cos(angle)/2,d+.095-Math.sin(angle)*H/2,.049,H,.049,milk,0,angle)
      for(const t of [0,1])bar(u,top-t*H*Math.cos(angle),d+.095-Math.sin(angle)*H*t,.696,.049,.046,milk)
    }
  }
  function cornice(x,b,y,depth=.419,trim=fresh){
    for(const [v,h,r,m]of [[-.417,.082,.52,old],[-.273,.196,.735,limestone],
      [-.101,.129,1,trim],[.186,.435,.45,limestone],[.447,.082,.714,trim]])
      box(x,y+v,.063,b+.024,h,depth*r,m)
  }
  function plazaSide(){
    // OSM edge 2 faces the ditch. The 2018 DSM plateau is about 37–41 m
    // above sea level behind this wall. Do not sample the road at its foot.
    const spans=[0,.313*L,.641*L,L]
    const tops=[-2.09,-3.92,-5.179]
    for(const bay of bays)bay.roof=tops[bay.centre<spans[1]?0:bay.centre<spans[2]?1:2]
    for(let j=0;j<3;j++){
      const start=spans[j],end=spans[j+1],centre=(start+end)/2,b=end-start,t=tops[j]
      const floor=grade(centre),step=(t-floor-1.02)*.25
      cornice(centre,b,t,.687)
      // Narrow masonry edge strips turn the corner and break at every slab.
      for(const side of sides)for(let k=0;k<24;k++){
        const unit=(t-floor+.684)/24
        box(centre+side*(b/2-.31),floor-.49+(k+.5)*unit,.051,k%2?.56:.687,unit-.022,.117,k%4===1?limestone:fresh)
      }
      for(let k=0;k<2;k++){
        const x=start+b*(.285+.426*k),y=grade(x)
        if(j===2&&k===1)window(x,y+.882,1.645,1.73,timberPane,putty,true)
        else arch(x,1.657,2.177,k===0?'oak':'green',k===0?umber:indigo)
        for(let level=1;level<=3;level++){
          const base=floor+step*level+.269
          if(level===2){
            window(x,base,1.24,2.166,whiteDoor,milk)
            openRail(x,base-.07,1.906,.447,putty)
            for(const s of sides)bar(x+s*.918,base+1.279,.148,.473,2.241,.082,0xb0a38b)
          }else{
            gallery(x,base+.103,2.959,Math.min(2.506,step-.421),k===0?0:1,.835)
            if(level===1){
              // The scalloped masonry hood above the lower pair.
              const lintel=base+.103+Math.min(2.506,step-.421)+.251
              for(const s of sides)bar(x+s*.732,lintel+.087,.344,1.503,.119,.522,0x9b855e,-s*.133,false)
            }
          }
        }
        window(x,t-.856,.536,.291,timberPane,umber,false)
      }
      gutter(centre,floor+.183,t-.323)
      if(j===1)box(centre,t+.668,-2.487,4.012,1.326,3.118,limestone)
    }
  }
  function republicSide(){
    // The narrow return is foreshortened in the fort view. Its three axes
    // carry small ochre boxes and shuttered lights above dark stone arches.
    const t=-5.179
    for(const bay of bays)bay.roof=t
    cornice(L/2,L,t,.687)
    const base=grade(L*.18)
    for(let i=0;i<3;i++){
      const u=L*(i+.5)/3,y=grade(u)
      arch(u,1.523,i===1?2.535:2.312,i===1?'green':'oak',i===1?indigo:umber)
      if(i===2)window(u,y+3.645,1.326,1.481,whitePane)
      for(let k=0;k<3;k++){
        const a=base+4.135+3.647*k
        if(i===1||i===0&&k===2||i===2&&k===0){
          gallery(u,a+.087,2.59,2.563,i===1?2:1)
        }else{
          window(u,a,1.323,2.064,k===1?glassDoor:whitePane)
          if(k===1)openRail(u,a-.057,1.873,.522)
        }
      }
    }
    for(const x of [.268,L-.268])gutter(x,grade(x)+.144,t-.282)
  }
  function firstCorner(){
    // VAL 876+877 (right) and 1531. Two stacked central galleries, not a
    // row of side boxes. The tall portals have deeply curved stone hoods.
    const t=-6.865,c=L*.502,g=grade(c),low=g+5.215,high=g+10.148
    const verdigris=0x295246,worn=0x79603e,ochre=0xc49d63,honey=0xe0be85
    const dark=0x352e25,brass=0x8b5238
    for(const bay of bays)bay.roof=t
    cornice(L/2,L,t,.652,old)
    for(const [a,b,m] of [[0,1.12,fresh],[1.12,8.64,limestone],[8.64,L,old]]){
      const y=Math.min(grade(a),grade(b))-.3
      coat(a,b,y,t,.028,.043,m)
    }
    // The deep pale voussoirs are built as separate stepped arches.
    function sweep(x,y,r,rise,width,d,m){
      const sh=new T.Shape(),n=16
      const points=Array.from({length:n+1},(_,i)=>i/n*2-1)
      sh.moveTo(-r,0)
      for(const k of points.slice(1))sh.lineTo(k*r,rise*(1-k*k))
      for(const k of points.reverse())sh.lineTo(k*(r+width*.54),width+rise*(1-k*k))
      sh.closePath()
      f.solid(x,y,.066,new T.ExtrudeGeometry(sh,{depth:d-.066,bevelEnabled:false}),m)
    }
    function curved(x,y,b,h,door=false){
      const pane=door?verdigris:dark,r=b/2,rise=.243
      const q=y+h
      const v=door?cuts[x<c?0:1].height-.238:0
      box(x,y+(h+v)/2,.099,b+.024,h-v,.073,0x222320)
      f.solid(x,q-.003,.143,new T.CircleGeometry(r,22,0,Math.PI).scale(1,rise/r,1),0x27251e)
      sweep(x,q,r,.243,.143,.259,fresh)
      sweep(x,q+.135,r+.087,.252,.085,.288,limestone)
      for(const s of sides){
        box(x+s*(r+.066),y+h/2,.164,.148,h+.057,.211,fresh)
        box(x+s*(r+.166),y+h/2,.149,.072,h+.247,.17,limestone)
        bar(x+s*(r-.015),y+h/2,.17,.049,h,.06,pane)
      }
      box(x,y-.087,.17,b+.455,.148,.363,fresh)
      if(door){
        portal(x<c?0:1,verdigris,'jade',.238)
        for(const s of sides){
          box(x+s*(r+.063),y+.224,.195,.254,.692,.293,old)
        }
        box(x,y+v,.198,b+.041,.172,.197,fresh)
        bar(x,y+(h+v)/2,.157,.043,h-v,.034,iron)
        for(const [dy,w,d,m] of [[.225,.104,.321,old],[.306,.187,.397,limestone],[.481,.086,.462,fresh],
          [.562,.091,.563,limestone]])sweep(x,q+dy,r+.31,.342,w,d,m)
        box(x,y-.134,.211,b+.48,.203,.44,limestone)
        w.block(...f.at(x,.221),b+.48,.451,f.yaw)
      }else{
        surface(f,timberPane,x,y+.032,.148,b-.059,h*.731)
        glass(w,f,x,y+.024,.164,b-.062,h*.72)
        for(const v of [.194,.399,.58,.746])bar(x,y+h*v,.186,b,.039,.054,verdigris)
        bar(x,y+h*.372,.185,.065,h*.744,.051,verdigris)
        box(x,y-.195,.126,b+.289,.081,.271,limestone)
      }
    }
    for(const [j,x] of [1.641,L-1.688].entries()){
      const y=grade(x)+.238
      curved(x,y,1.482,low-.979-y,true)
      curved(x,low+.673,1.342,2.916)
      const b=high+.448
      window(x,b,1.357,2.782,whitePane,ochre,false)
      for(const s of sides){
        box(x+s*.807,b+1.402,.124,.168,3.094,.245,fresh)
        box(x+s*.731,b+1.408,.238,.059,3.072,.056,limestone)
      }
      for(const k of [.185,.372,.564,.732])bar(x,b+2.78*k,.191,1.344,.039,.061,worn)
      box(x,b+2.898,.189,1.788,.188,.374,fresh)
      box(x,b-.143,.209,1.873,.108,.417,limestone)
      f.ball(x,b+3.202,.138,.411,.231,.111,limestone,9)
      for(const [v,w,d,m] of [[3.19,.106,.302,old],[3.289,.194,.375,limestone],[3.473,.092,.484,fresh]]){
        sweep(x,b+v,.966,.345,w,d,m)
      }
      box(x,b+4.096,.078,.468,.239,.078,dark)
      surround(x,b+3.967,.519,.271,putty,.104)
      for(const s of sides)box(x+s*.895,b+3.308,.189,.202,.259,.334,limestone)
    }
    curved(c,g+1.171,1.248,2.312)
    box(c+1.266,g+1.657,.103,.734,.676,.139,0x273832)
    surround(c+1.266,g+1.308,.713,.703,verdigris,.191)
    for(let i=0;i<5;i++)bar(c+.995+i*.131,g+1.637,.236,.021,.696,.026,iron)
    // Separate leaves and end lights let the top-hung sash project over
    // the footway without baking a second copy into the panes behind it.
    function ochreBox(y,upper){
      const b=upper?3.827:3.756,h=upper?3.127:3.171,d=1.089
      const paint=upper?ochre:worn,edge=upper?honey:0xac8557,bottom=1.112,rail=h-.622
      box(c,y+h/2,d*.479,b-.04,h-.052,d*.96,paint)
      for(const s of sides){
        const x=c+s*b/2
        const end={solid:(u,t,v,g,m)=>{
          const [X,Z]=f.at(x+s*v,d/2-s*u)
          w.mesh(g,m,X,t,Z,f.yaw+s*Math.PI/2)
        }}
        surface(end,timberPane,0,y+bottom,.008,d-.128,h-bottom-.116)
        for(const a of [.062,d-.052])bar(x,y+h*.5,a,.089,h,.085,edge,0,false)
        for(const a of [.061,.942,bottom,rail,h-.061])bar(x,y+a,d/2,.098,.072,d+.046,paint)
        for(const a of [.178,.787])bar(x+s*.027,y+a,d/2,.069,.044,d-.286,edge)
        if(!upper&&s<0){
          // The left return leaf is ajar.
          const [X,Z]=f.at(x-.261,.416)
          w.box(X,y+1.755,Z,.042,1.243,.814,edge,f.yaw-.714)
        }
      }
      for(let i=0;i<4;i++){
        const x=c+(i-1.5)*b/4,wid=b*.25-.093,H=rail-bottom-.063
        surface(f,timberPane,x,y+rail+.036,d+.008,wid,h-rail-.122)
        if(i===(upper?1:2)){
          box(x,y+bottom+.689,d-.023,wid,H,.099,0x242220)
          const tilt=upper?-.259:-.787,len=upper?.377:.957,z=d+.094-Math.sin(tilt)*len/2
          const v=y+rail-.055-Math.cos(tilt)*len/2
          box(x,v,z,wid-.013,len,.032,upper?0x72614c:0x86928d,0,tilt)
          for(const s of sides){
            box(x+s*wid*.5,v,z,.047,len+.041,.042,edge,0,tilt)
            box(x,v+s*len*.5*Math.cos(tilt),z+s*len*.5*Math.sin(tilt),wid,.046,.051,edge,0,tilt)
          }
        }else{
          surface(f,timberPane,x,y+bottom+.022,d+.007,wid,H)
          glass(w,f,x,y+bottom+.022,d+.016,wid,H)
          bar(x,y+bottom+H*.51,d+.045,wid,.038,.047,paint)
        }
      }
      for(let i=0;i<=4;i++){
        const x=c+(i-2)*b/4
        bar(x,y+h/2,d+.036,.092,h,.093,paint,0,false)
        if(i&&i<4)bar(x+.033,y+1.683,d+.094,.024,.23,.031,edge)
      }
      for(const a of [.065,.956,bottom,rail,h-.086])bar(c,y+a,d+.034,b+.123,.096,.129,paint,0,false)
      if(upper)for(const [x,width] of [[c-b*.375,.671],[c,1.613],[c+b*.375,.671]]){
        surround(x,y+.198,width,.627,edge,d+.091)
        box(x,y+.507,d+.075,width-.119,.477,.11,ochre)
        surround(x,y+.287,width-.205,.443,0xd9b678,d+.132)
      }
      for(const [v,extra,H,m]of [[-.216,.181,.214,limestone],[-.082,.268,.087,fresh],[.012,.162,.094,paint],
        [h,.112,.123,edge],[h+.105,.193,.113,paint],[h+.181,.306,.063,0x5b4233]])
        box(c,y+v,d*.51,b+extra,H,d+extra*.691,m)
      for(let i=-15;i<=15;i++)box(c+i*.132,y+h+.201,d+.128,.053,.05,.097,0x6d5441)
      if(upper)for(const s of [-1,0,1]){
        const p=c+s*1.494
        knee(p,y-.233,d,fresh)
        box(p,y-.389,.544,.328,.115,1.051,limestone)
        box(p,y-.793,.238,.307,.114,.443,old)
      }
      else{
        box(c,y-.389,.484,b-.204,.191,.949,old)
        box(c,y-.534,.329,b-.545,.156,.723,limestone)
      }
    }
    ochreBox(low,false);ochreBox(high,true)
    // Jointed metal downpipe and looping service wires below the lower box.
    const x=L-.143,y=grade(x)+.093,n=18,H=(t+.622-y)/n
    for(let j=0;j<n;j++){
      const v=y+j*H
      f.column(x,v+H/2,.152,.074,.078,H+.012,j%4===1?0x984e32:brass,10)
      f.column(x,v+.034,.152,.104,.101,.078,0x57362d,10)
      if(j%3===1)box(x,v+.099,.101,.217,.041,.184,iron)
    }
    function wire(points,r){
      const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
      f.solid(0,0,0,new T.TubeGeometry(path,32,r,5,false),iron)
    }
    wire([[.049,low+.296,.193],[.463,low+.683,.179],[.787,low+1.11,.223],[1.325,low+.449,.313],
      [2.606,low+.115,.264],[3.127,low-.637,.167],[5.326,low-1.241,.179],
      [6.382,low-1.357,.187],[7.598,low-.504,.189],[L-.124,low+.206,.227]],.026)
    wire([[.061,low+.582,.221],[.743,low+.131,.216],[1.036,low+.494,.277],[1.86,low+.495,.35],
      [2.376,low+.747,.373],[2.817,low+.381,.375]],.015)
  }
  function northRow(){
    const v=25.4,a=32.857
    const finish=(colour,name)=>{
      const m=w.mats.light.clone()
      m.name=name
      m.color.setHex(colour)
      m.normalScale.multiplyScalar(.57)
      return m
    }
    const yellow=finish(0xffecb0,'St Elmo · ochre render')
    const apricot=finish(0xf7cbab,'St Elmo · apricot render')
    function adjacent(t){
      const grey=0x8c918a,shadow=0x4b514e,cream=0xe6dec4,dark=0x282a28
      // 179 has low boxed planters under the upper windows and a fifth
      // beneath the narrow, off-centre light beside the entrance.
      function plants(x,y,b){
        box(x,y-.172,.296,b+.21,.333,.532,0xc8bfa7)
        box(x,y-.011,.316,b+.111,.044,.383,0x4d3924)
        for(let i=0;i<14;i++){
          const p=x+b*((i+.5)/14-.5),h=.066+.086*Math.sin(i*5.3)
          f.ball(p,y+h,.344+.14*Math.cos(i*3),.088,.12,.091,[0x686d36,0x8c913f,0x586134][i%3],5)
          if(!(i%4))f.ball(p,y-.087,.563,.041,.146,.054,0x6d7836,5)
        }
      }
      function bay(x,y,b,h,n,paint,edge,d=.889,slats=false){
        const sill=h*.336,transom=h*.799
        box(x,y+h/2,d/2,b,h,d,paint)
        surface(f,whitePane,x,y+sill,d+.008,b-.102,h-sill-.072)
        glass(w,f,x,y+sill,d+.016,b-.118,h-sill-.095)
        for(let i=0;i<=n;i++){
          const u=x+b*(i/n-.5)
          bar(u,y+(sill+h)*.5,d+.057,.083,h-sill,.094,paint,0,false)
          if(i===n)continue
          const z=u+b/(2*n)
          surround(z,y+transom+.066,b/n-.169,h-transom-.167,edge,d+.042)
          if(slats)for(let k=0;k<14;k++)bar(z,y+sill+.045+k*(transom-sill)/14,d+.034,b/n-.106,.023,.029,0x88877b)
        }
        for(const a of [.053,sill-.081,sill,transom,h-.048])
          bar(x,y+a,d+.048,b+.14,.073,.126,paint,0,false)
        const broad=b>4
        for(const [u,wid] of broad?[[x-1.602,1.349],[x,1.502],[x+1.602,1.349]]:[[x,b-.297]]){
          surround(u,y+.143,wid,sill-.318,edge,d+.053)
          box(u,y+sill*.479,d+.061,wid-.157,sill-.445,.098,paint)
        }
        for(const s of sides){
          const end={solid:(u,t,z,g,m)=>{
            const [X,Z]=f.at(x+s*(b/2+z),d/2-s*u)
            w.mesh(g,m,X,t,Z,f.yaw+s*Math.PI/2)
          }}
          surface(end,timberPane,0,y+sill,.007,d-.117,h-sill-.111)
          for(const v of [.097,d-.045])bar(x+s*b/2,y+h*.5,v,.088,h,.077,paint)
          for(const v of [.045,sill,transom,h-.074])bar(x+s*b/2,y+v,d*.5,.098,.068,d+.126,paint)
        }
        for(const [v,t,e,m] of [[-.126,.187,.155,broad?fresh:limestone],[-.001,.091,.186,edge],[h,.122,.212,paint],
          [h+.099,.081,.271,edge],[h+.153,.041,.321,slats?0x994850:shadow]])box(x,y+v,d/2,b+e,t,d+e*.746,m)
        const nK=broad?5:n===3?2:3
        for(let j=0;j<nK;j++)knee(x+(b-.486)*(j/(nK-1)-.5),y-.104,d,broad?fresh:limestone)
      }
      function plate(x,y,num){
        if(typeof document==='undefined')return
        const cv=document.createElement('canvas');cv.width=192;cv.height=108
        const ctx=cv.getContext('2d')
        ctx.fillStyle=num===179?'#efe9d7':'#362619';ctx.fillRect(0,0,192,108)
        ctx.fillStyle=num===179?'#201f1e':'#fff8e8';ctx.font='bold 87px Georgia,serif';ctx.textAlign='center'
        ctx.fillText(String(num),96,87)
        const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace
        f.solid(x,y,num===173?.311:num===171?.134:.161,new T.PlaneGeometry(.237,.138),new T.MeshStandardMaterial({map,name:'Republic '+num}))
      }
      const g=grade(3.936),u=1.263
      const base=grade(u)+.135
      portal(0,0x1c2020,'black',.135)
      for(const s of sides){
        const x=u+s*.822
        box(x,base+1.721,.128,.138,3.842,.216,fresh)
      }
      for(let i=0;i<3;i++)box(u+.8,base+1.078+i*.197,.262,.09,.136,.059,iron)
      box(u,base+3.731,.119,1.842,.158,.243,fresh)
      box(u,base-.078,.184,1.869,.16,.377,fresh)
      plate(u,base+3.956,179)
      box(2.669,base+.235,.167,1.279,.61,.328,limestone)
      window(3.372,g+2.914,.891,1.955,timberPane,shadow,false)
      plants(3.372,g+2.914,.873)
      portal(1,dark,'cellar',.028,.207,limestone)
      box(4.161,g+1.623,.13,.245,.412,.051,iron)
      box(4.161,g+1.623,.16,.219,.383,.018,0xeae7dd)
      for(let k=0;k<4;k++)bar(4.161,g+1.742-k*.034,.174,.127,.007,.008,grey)
      box(5.977,g+1.469,.113,.183,.235,.078,limestone)
      for(let k=0;k<9;k++)bar(5.92+k%3*.053,g+1.407+Math.floor(k/3)*.054,.156,.029,.029,.016,dark,.785)
      portal(2,milk,'ivory',.279)
      window(6.947,grade(6.947)+2.933,.896,.664,timberPane,putty,false)
      for(const x of [1.334,6.975]){
        for(const y of [t-8.864,t-5.721]){
          window(x,y,.844,1.683,timberPane,grey,false);plants(x,y,.879)
        }
      }
      bay(4.145,t-9.769,3.749,2.69,4,grey,shadow)
      bay(4.145,t-6.301,2.551,2.494,3,grey,milk)
      for(const x of [1.336,4.145,6.981]){
        const y=t-3.156
        window(x,y,.963,2.033,timberPane,grey,false)
        for(let i=-5;i<=5;i++)bar(x+i*.097,y+.464,.232,.044,.935,.044,0xf0ecdf)
        for(const v of [0,.926])bar(x,y+v,.235,1.112,.046,.064,milk)
        for(let i=0;i<4;i++)bar(x,y+2.043-i*.045,.218,.96,.048,.048,0xa7774d)
      }
      // 173. Three different enclosures align over the recessed pale
      // doorway, the pale blind in the bottom one under a burgundy edge.
      const mid=13.971,a=8.229,b=19.609
      coat(a,b,grade(mid)-1.169,t,.047,.066,apricot)
      const limewash=0xe6e5df,blue=0x86969d
      for(const [x,wid,m] of [[10.263,4.056,0x999184],[13.971,3.35,fresh],[17.548,4.062,limewash]]){
        const low=grade(x)-.476
        coat(x-wid/2,x+wid/2,low,t-10.962,.092,.048,m)
      }
      portal(4,0xd3c4a6,'ivory',.212,.574)
      box(mid,grade(mid)+3.294,.194,.249,.298,.214,limestone)
      plate(mid,grade(mid)+3.375,173)
      // The truck restriction is fixed to the wall, left of 173.
      const X=12.813,Y=grade(mid)+2.75
      for(const [r,d,m]of [[.386,.182,iron],[.379,.193,0xad3226],[.3,.205,0xefede1]])
        f.solid(X,Y,d,new T.CircleGeometry(r,32),m)
      box(X+.062,Y+.025,.218,.298,.161,.013,0x222329)
      box(X-.166,Y-.017,.218,.119,.107,.014,0x222329)
      box(X,Y-.064,.22,.437,.032,.016,0x222329)
      for(const k of sides)f.solid(X+k*.143,Y-.112,.236,new T.CircleGeometry(.051,14),0x222329)
      portal(3,0x948976,'grid',.208,.63,0x999184)
      const low=grade(11.089)+1.212
      window(11.089,low,1.493,1.396,timberPane,putty,false)
      for(const s of sides)bar(11.089+s*.228,low+.697,.202,.041,1.396,.042,putty)
      bar(11.089,low+1.113,.208,.455,.054,.038,putty)
      // 171. A shuttered sash and two very different fanlights are clear
      // in the rental exterior. Only the fan to the right is a door.
      const W=16.738,V=grade(W)+1.019
      window(W,V,1.089,1.521,timberPane,blue,false)
      fan(W,V+1.521,.544,.426,.171,blue,3)
      bow(W,V+1.521,.585,.458,.069,.124,.091,limewash)
      for(const s of sides){
        const x=W+s*.263
        for(let i=0;i<17;i++)bar(x,V+.088+i*.082,.203,.422,.039,.043,0x6e7e84)
        surround(x,V+.046,.468,1.418,blue,.218)
        bar(x,V+.775,.228,.463,.047,.056,blue)
      }
      box(W,V+2.015,.189,.164,.227,.191,limewash)
      portal(5,blue,'blue',.083,.551,limewash)
      plate(17.481,grade(17.481)+1.329,171)
      for(const x of [17.416,17.87])for(let k=0;k<5;k++)bar(x,t-11.487+k*.025,.133,.162,.014,.021,grey)
      box(17.61,t-11.127,.137,3.782,.145,.096,limewash)
      for(const s of sides){
        const x=mid+s*4.033
        for(let i=0;i<3;i++){
          const y=t-10.224+3.543*i
          window(x,y,1.251,i===2?1.717:2.163,whitePane,cream,i!==2)
          if(s===1&&i===0){
            for(const k of sides){
              box(x+k*.813,y+1.1,.217,.379,2.113,.085,milk)
              for(let q=0;q<22;q++)bar(x+k*.813,y+.142+q*.091,.267,.311,.044,.036,0xb2b4a6)
            }
          }else if(i===1||i===2)for(let k=0;k<16;k++)bar(x,y+.099+k*(i===2?.101:.13),.204,1.203,.037,.039,i===1?umber:putty)
        }
      }
      for(const y of [t-10.917,t-7.29,t-3.766])box(mid,y,.119,b-a,.142,.248,limestone)
      bay(mid,t-10.562,4.829,2.612,7,cream,ivory,.947,true)
      bay(mid,t-6.972,4.813,2.629,7,ivory,milk,.962)
      bay(mid,t-3.496,4.768,2.727,7,0xe8bf65,0xffda82,.949)
      for(const [h,col] of [[t-4.159,0x272927],[t-.584,0x765c35]]){
        for(let k=-17;k<=17;k++)bar(mid+.144*k,h,1.063,.082,.052,.171,col)
      }
      // The middle sash tips out of the cream enclosure.
      const pivot=t-4.866
      box(mid,pivot-.54,1.127,.548,1.102,.046,0x43474a,0,-.207)
      for(const s of sides)box(mid+s*.278,pivot-.536,1.149,.052,1.117,.071,ivory,0,-.207)
      bar(mid,pivot-1.079,1.262,.601,.063,.083,ivory)
      // Braided drops follow the stone/render joint before sagging to
      // each junction box. No wires are strung across the carriageway.
      const baseWire=t-10.93
      function cable(path,r,m){
        const curve=new T.CatmullRomCurve3(path.map(([x,y,d])=>new T.Vector3(x,y+baseWire,d)))
        f.solid(0,0,0,new T.TubeGeometry(curve,path.length*4,r,4,false),m)
      }
      cable([[.013,.414,.188],[.392,.423,.13],[1.958,.368,.134],[2.375,.229,.197],
        [5.637,.159,.173],[7.221,.108,.185],[8.108,-.029,.214],[8.655,-.126,.216],
        [10.451,-.181,.184],[11.913,-.252,.258],[12.514,-.455,.227],[12.788,-.695,.177]],.021,iron)
      cable([[8.258,-.117,.213],[8.148,.387,.161],[8.155,1.577,.159],[8.118,3.964,.177],
        [8.243,6.779,.152],[8.205,10.654,.155]],.017,0x706254)
      cable([[11.647,.256,.226],[11.529,-.133,.252],[11.849,-.289,.275],[12.169,-.259,.19],
        [12.775,-.542,.214],[14.041,-.569,.16],[15.338,-.312,.177],[15.747,-.096,.179],
        [17.773,-.349,.211],[19.211,-.306,.223],[19.571,-.294,.185]],.015,0x675f50)
      for(const [x,y] of [[8.183,.257],[11.455,.19],[11.782,.282],[19.217,-.042]]){
        box(x,baseWire+y,.198,.217,.302,.177,milk)
        bar(x,baseWire+y+.145,.238,.241,.031,.144,grey)
      }
      for(let i=0;i<28;i++)box(a+.224+i*.403,t-.484,.19,.181,.188,.273,limestone)
    }
    // At this end only the upper floors are unobstructed in the view
    // across the fort. The balcony is a deep terrace, not a roof fence.
    function terrace(mid,y,b){
      const d=1.262
      const baluster=new T.LatheGeometry([[.071,0],[.071,.086],[.044,.107],[.086,.231],[.079,.295],
        [.043,.419],[.041,.471],[.071,.535],[.071,.603]].map(q=>new T.Vector2(...q)),8)
      const bowl=new T.LatheGeometry([[.126,0],[.142,.042],[.095,.077],[.101,.121],
        [.198,.209],[.204,.237],[.215,.243],[.215,.285],[.185,.294],[.184,.244],[0,.197]].map(q=>new T.Vector2(...q)),12)
      box(mid,y-.115,d/2,b+.182,.247,d+.204,limestone)
      box(mid,y-.227,d/2,b+.279,.062,d+.301,old)
      box(mid,y+.081,d,b,.168,.229,limestone)
      box(mid,y+.836,d,b+.06,.138,.254,fresh)
      for(let k=0;k<11;k++)f.solid(mid+(k-5)*(b-.896)/10,y+.16,d,baluster,fresh)
      for(const s of sides){
        const x=mid+s*(b/2-.221),u=mid+s*b*.313
        box(x,y+.429,d,.466,.845,.357,limestone)
        box(x,y+.857,d,.519,.077,.422,fresh)
        f.solid(x,y+.894,d,bowl,0xdbc8a5)
        for(const h of [.079,.837])box(x,y+h,d*.5,.214,.149,d,limestone)
        for(let i=0;i<4;i++)f.solid(x,y+.161,d*(i+.5)/4,baluster,fresh)
        f.column(x,y+.313,.648,.3,.231,.607,0x854835,10)
        for(let i=0;i<7;i++)f.ball(x+.25*Math.cos(i*2),y+1.074+.161*Math.sin(i*4),
          .636+.218*Math.sin(i*2),.156,.33,.135,i%2?0x675f2d:0x525d38,6)
        // Laced white canvas pitched forward off the timber glazing.
        box(u,y+2.242,.851,1.074,.051,1.526,0xd2cbbb,0,.553)
        for(const k of sides){
          box(u+k*.535,y+2.206,.851,.035,.047,1.552,iron,0,.553)
          bar(u+k*.534,y+.972,1.49,.032,1.895,.032,iron)
        }
        bar(u,y+1.814,1.498,1.099,.098,.052,0xd4cfc3)
      }
      box(mid,y+1.313,.113,b-.091,2.668,.156,0x302923)
      surface(f,photo([1697,1006,1934,1007,1934,1108,1697,1107]),mid,y+.051,.204,b-.249,2.574)
      for(let k=0;k<=6;k++)bar(mid+(k-3)*(b-.269)/6,y+1.32,.219,.067,2.686,.093,0x513c2e)
      for(const h of [.084,1.124,2.591])bar(mid,y+h,.211,b,.086,.171,0x624635)
    }
    function fortEnd(l,r,g,t,corner){
      if(!corner){
        const u=l+1.178,p=45.317
        for(const [y,m] of [[g+4.243,whitePane],[g+7.969,photo([1561,1132,1652,1136,1652,1188,1562,1188])]]){
          window(u,y,1.619,1.06,m,milk,false)
          for(const s of sides)bar(u+s*.279,y+.542,.187,.041,1.086,.056,milk)
        }
        window(u,g+1.058,1.697,1.289,timberPane,iron,false)
        box(u,g+.93,.241,1.119,.738,.519,0xa69984)
        f.solid(u-.19,g+.94,.508,new T.CircleGeometry(.27,20),0x333530)
        for(let j=-4;j<=4;j++)bar(u-.19,g+.94+j*.057,.523,.552,.016,.015,greyMetal)
        gutter(l+.076,grade(l)+.253,t-.241)
        portal(15,0x686052,'ivory',.175,.51)
        window(44.147,grade(44.147)+1.103,1.148,1.689,timberPane,umber)
        window(44.467,g+4.443,1.182,1.921,photo([1760,1234,1812,1234,1812,1323,1760,1322]),umber,false)
        for(const h of [.591,1.319])bar(44.467,g+4.443+h,.203,1.171,.048,.058,umber)
        window(46.17,g+4.327,1.013,1.601,timberPane,indigo,false)
        bow(46.17,g+5.957,.637,.566,.144,.047,.194,limestone)
        box(46.17,g+4.284,.316,1.944,.155,.713,limestone)
        for(let k=-4;k<=4;k++)f.column(46.17+k*.206,g+4.653,.599,.063,.07,.619,fresh,6)
        box(46.17,g+4.987,.592,1.986,.102,.183,fresh)
        terrace(p,-14.199,4.247)
        return
      }
      // The adjacent sunroom has one top-hung outward-opening light.
      const u=50.035,y=-14.187,p=57.825
      box(u,y-.107,.329,4.819,.201,.849,limestone)
      surface(f,photo([1992,1057,2224,1054,2242,1150,1995,1150]),u,y+.037,.08,4.62,2.409)
      glass(w,f,u,y+.129,.097,4.57,2.241)
      for(let j=-2;j<=2;j++)bar(u+1.144*j,y+1.235,.123,.086,2.451,.135,greyMetal)
      for(const k of [0,2.463])bar(u,y+k,.138,4.741,.101,.241,greyMetal)
      const leaf=u+1.716
      box(leaf,y+1.394,.559,1.139,2.139,.043,0x374458,0,-.368)
      for(const s of sides)box(leaf+s*.569,y+1.394,.568,.061,2.151,.059,greyMetal,0,-.368)
      box(leaf,y+.404,.945,1.195,.072,.077,greyMetal)
      for(let k=-2;k<=2;k++)box(u+k*.901,y+.12,.554,.849,.24,.374,0x8d5643)
      window(u,g+4.407,1.977,2.284,photo([2087,1234,2177,1234,2177,1348,2087,1348]),indigo,false)
      window(u+1.773,g+4.981,.465,1.023,timberPane,indigo,false)
      box(u-2.132,g+7.346,.582,.168,.149,1.312,0x48382e)
      box(u-2.132,g+6.982,.381,.141,.116,1.174,0x48382e,0,-.667)
      window(u-.42,g+1.176,1.618,1.707,whitePane,putty)
      portal(16,0x837867,'timber',.175)
      portal(17,0x8d7e65,'ivory',.186)
      coat(52.596,r-.005,g-.936,t,.061,.038,limestone)
      gutter(52.653,grade(52.653)+.124,t-.101)
      for(const H of [4.098,8.016]){
        window(54.135,g+H,.976,1.581,timberPane,putty,false)
        bar(54.135,g+H+.787,.183,.071,1.59,.055,putty)
      }
      window(55.691,g+1.06,.941,1.629,timberPane,putty,false)
      window(p,g+4.297,1.225,1.709,glassDoor,putty)
      gallery(p,g+7.407,2.483,2.694,6,.884)
      for(const s of sides)box(p+s*.607,g+10.281,.509,1.381,.095,1.149,0x624537,-s*.211)
      for(let j=0;j<17;j++)box(L-.19,g+.254+j*.717,.112,.382,.67,.215,j%2?fresh:limestone)
    }
    const greyMetal=0xa4a59b
    const edges=[0,19.609,v,a,40.823,47.557,L]
    const heights=[-6.794,-8.041,-8.633,-9.613,-10.231,-9.812]
    for(let j=0;j<6;j++){
      const l=edges[j],r=edges[j+1],mid=(l+r)/2,b=r-l,t=heights[j],g=grade(mid)
      for(const bay of bays)if(bay.centre>=l&&bay.centre<r)bay.roof=t
      const bottom=Math.min(grade(l),grade(r),g)-.65
      coat(l+.007,r-.007,bottom,t,.026,.019,j===1?apricot:j===3?yellow:j===4?old:limestone)
      cornice(mid,b,t,j===0?.398:.318)
      if(j===0)adjacent(t)
      else if(j===1){
        // Neighbour seen to the right of the 171 listing photograph.
        portal(6,0xa88669,'roller',.083)
        portal(7,milk,'plain',.158)
        portal(8,0x786757,'timber',.12)
        for(const s of sides){
          const x=mid+s*1.418
          for(let i=0;i<3;i++){
            const base=g+3.494+i*3.392
            window(x,base,1.196,2.239,whiteDoor,i%2?indigo:milk,false)
            openRail(x,base-.106,2.325,.814,i===1?0x504647:iron)
            box(x,base-.261,.428,2.576,.086,.97,fresh)
            if(i===0&&s===-1){
              // The canvas is tied out to the top of the railing.
              box(x+.118,base+1.735,.529,1.722,1.789,.035,0xd6d2ba,0,-.408)
              for(let k=0;k<10;k++)bar(x-.661+.174*k,base+.925,.896,.048,.112,.06,0xdddac8)
              box(x-.891,base+1.573,.208,.313,1.632,.085,0x823630)
            }else if(i<2&&s===1)box(x+.208,base+.184,.527,.486,.535,.296,0x54774b)
          }
        }
        for(let k=0;k<3;k++){
          box(mid,g+3.348+3.392*k,.105,b,.081,.131,0xbb9069)
          window(mid,g+4.445+k*3.392,.364,.857,timberPane,putty,false)
        }
        gutter(l+.165,g+.1,t-.057)
        // Bracket lamp between the first pair of iron balconies.
        box(mid,g+5.286,.392,.055,.054,.746,iron)
        box(mid,g+5.48,.703,.284,.35,.281,0xd5c9ae)
        f.column(mid,g+5.733,.703,.06,.287,.165,iron,4)
        for(const s of sides)for(const a of sides)bar(mid+s*.143,g+5.48,.703+a*.143,.024,.377,.024,iron)
      }else if(j===2){
        // VAL 881–882 and 1533 resolve the two separate houses. The
        // pale gallery in the 2015 panorama had gone by April 2018.
        const u=26.827,p=30.99,charcoal=0x263638
        coat(28.72,r,grade(r)-.524,t,.064,.054,fresh)
        coat(28.771,30.276,g-.31,g+3.681,.108,.042,0xcab792)
        portal(9,0x253833,'plain',.122,.293)
        portal(10,0x404744,'green',.317)
        portal(11,0x774a32,'timber',.315)
        portal(12,0x2d302c,'plain',.04)
        box(u-.822,g+1.749,.15,.331,.245,.181,0x48595b)
        bar(u-.822,g+1.811,.248,.247,.034,.03,iron)
        // Filled-in arch between the old green door and new plaster.
        for(let j=0;j<7;j++)box(28.16,g+.217+j*.369,.059,1.066,.348,.038,j%2?0xbfaf94:fresh)
        f.solid(28.16,g+2.619,.087,new T.CircleGeometry(.533,16,0,Math.PI).scale(1,.53,1),0xc6b496)
        window(28.183,g+4.262,.681,.998,timberPane,iron,false)
        for(let n=0;n<2;n++){
          const y=g+3.562+3.083*n
          gallery(u,y,2.131,2.271,7,.862)
          if(n)for(let i=0;i<13;i++)bar(u,y+.859+i*.071,.918,2.032,.026,.016,iron)
          for(let i=-9;i<=9;i++)bar(u+i*.129,y+2.425,.904,.063,.054,.201,n?iron:0xaa6747)
          for(let i=-1;i<=1;i++)surround(u+i*.656,y+.145,.548,.423,0x202a2b,.911)
        }
        box(u,g+9.983,.134,1.855,.221,.31,limestone)
        box(u,g+10.116,.162,1.961,.058,.349,old)
        box(27.069,t-1.257,.14,3.283,.149,.299,limestone)
        for(let i=0;i<3;i++){
          const y=g+3.786+2.953*i
          gallery(p,y,2.467,2.269,7,.809)
          for(const [x,w] of [[p-.858,.483],[p,1.032],[p+.858,.483]])surround(x,y+.137,w,.45,0x52605b,.886)
          for(let j=-10;j<=10;j++)bar(p+j*.126,y+2.412,.834,.062,.048,.164,iron)
          window(29.169,y+.454,.357,.651,timberPane,charcoal,false)
          box(p,y-.284,.381,2.482,.169,.742,limestone)
        }
        window(32.394,g+2.523,.786,.999,timberPane,iron,false)
        for(let k=0;k<=5;k++)bar(32.046+k*.14,g+2.975,.279,.026,.937,.026,iron)
        for(let k=0;k<=2;k++)bar(32.394,g+2.572+k*.231,.275,.813,.028,.031,iron)
        gutter(28.689,g+.1,t-.17)
      }else if(j===3){
        // Rose-red banding continues behind the two white window boxes.
        for(const h of [3.748,7.338,10.845])bar(mid,g+h,.092,b,.174,.12,red,0,false)
        const x=l+1.58,door=l+4.123
        for(let k=0;k<2;k++){
          const y=g+3.747+3.591*k
          gallery(x,y+.142,2.293,2.485,5,.92)
          window(door,y+.111,1.18,2.34,whiteDoor,red,false)
          box(door,y-.015,.428,2.135,.132,.854,red)
          window(r-1.246,y+1.976,1.343,.754,whitePane,milk,false)
        }
        window(x,grade(x)+.796,1.178,1.619,timberPane,putty,false)
        portal(13,umber,'timber',.108)
        portal(14,0x948b78,'plain',.121)
        surface(f,shuttered,39.33,grade(39.33)+.199,-.597,2.011,2.57)
        for(const u of [door-.831,door+.884]){
          bar(u,g+6.82,.826,.043,7.297,.042,iron)
          for(const h of [3.801,5.417,7.393,8.45])bar(u,g+h,.421,.037,.041,.914,iron)
        }
        for(const h of [4.994,8.432])bar(door,g+h,.832,2.363,.038,.035,iron)
        gutter(r-.163,grade(r)+.487,t-.136)
      }else fortEnd(l,r,g,t,j===5)
    }
  }
  if(south){if(edge===2)plazaSide();else republicSide()}
  else if(edge===3)firstCorner()
  else northRow()
  return true
}
