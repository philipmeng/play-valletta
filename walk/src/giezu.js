// St John steps, the Franciscan church and the corner above the Bridge Bar.
// Angles follow the building rings. See planning/giezu.md for the photographs.
import * as T from 'three'
import {surface,glass} from './storefront.js'
import {annaFrame,annaDoor,annaPipe,annaGrate,annaWire} from './annaStreet.js'
import {arc,crown,pediment,pier,sash as insetSash} from './merchantsStone.js'
import {gallery,consoleStone,sash} from './christopher.js'
import {casement,balcony,light} from './theatreStreet.js'
import {plant} from './forni.js'
import {stoneTerrace} from './terrace.js'
import {shortFlight,johnAxis} from './ursulaGrade.js'
const church=55064408,port=1224769980
const S=[-1,1],pale='light',stone='stone',dark='dark',iron=0x292928,ink=0x201d1a
const cream=0xe4d7b9,crimson=0x93232b,deep=0x642027,pine=0x254437,slate=0x546068
const blue=0x1b5165,grey=0x878782,wood=0x694537,honey=0xc79b61
const portal=q=>['gz-portal',522,783,q],side=q=>['gz-return',581,386,q]
const hotel=q=>['su-luciano',395,593,q],steps=q=>['gz-john',587,783,q],bar=q=>['gz-bar',472,590,q]
const arms=portal([309,468,334,472,334,504,309,500])
const tablet=portal([299,339,325,350,325,387,299,378])
const redGlass=hotel([113,396,162,393,162,422,113,422])
const shutter=hotel([234,176,246,180,246,226,234,222])
const casetta=hotel([195,250,215,253,217,400,196,397])
const blank=side([260,106,295,109,295,169,260,168])
const transom=bar([368,155,399,147,401,193,374,198])
const maroon=hotel([89,268,98,266,98,307,88,309])
const pane=steps([422,196,437,194,437,237,422,238])
const roofs=new Map([[1224769976,6.68],[church,1.51],[port,-6.56],[1224769981,-3.28],[1224769982,-5.57],
  [1224769983,-.72],[1224769984,-2.44],[1224769985,1.56],[1224769986,1.53],
  [1224769987,-.24],[1224769988,-.39],[1224769989,-.57]])
export const giezuRoof=id=>roofs.get(id)
const west=1224769976
// Entries use the same centre and depth as the negative space in city.js.
const rows=new Map()
function add(id,edge,doors){
  rows.set(id+'-'+edge,doors.map(([centre,width,depth,height,paint,rise=0])=>({centre,width,depth,height,paint,rise})))
}
add(church,0,[[8.41,2.79,1.628,5.36,deep]])
add(port,0,[[3.145,1.169,.391,2.258,grey,.559],[6.687,1.365,.48,2.828,grey,.561],[9.819,1.061,.358,2.624,wood,.494]])
add(port,3,[[1.762,1.391,.51,2.89,pine],[5.83,1.076,.427,2.386,cream],[9.621,1.827,.546,2.757,wood,.732],
  [14.563,1.51,.437,2.817,slate],[17.411,1.613,.684,2.95,wood],[20.775,2.569,1.341,3.047,crimson]])
add(1224769981,3,[[1.68,1.188,.516,2.759,wood],[5.018,1.784,.68,3.159,pine,.859],
  [8.673,1.258,.535,2.81,cream],[13.063,1.202,.603,2.634,wood]])
add(1224769982,3,[[1.539,1.151,.519,2.56,blue],[4.359,1.854,.816,3.22,wood,.841],[7.486,1.343,.437,2.769,blue]])
add(1224769983,3,[[1.83,1.47,.61,3.13,pine,.682],[5.12,1.239,.54,2.56,grey],[7.38,.971,.32,2.21,pine]])
add(1224769984,3,[[1.561,1.216,.622,2.736,wood],[5.103,1.796,.725,3.313,cream,.812],[9.004,1.054,.363,2.465,slate]])
add(1224769985,1,[[2.547,1.468,.616,3.017,pine,.684]])
add(1224769986,2,[[1.469,1.24,.519,2.59,wood],[4.884,1.567,.604,2.887,wood]])
add(1224769987,1,[[1.779,1.472,.678,3.226,slate,.72],[7.906,1.935,.754,3.428,wood,.79]])
add(1224769988,1,[[3.38,1.964,.934,3.971,wood,.922],[7.13,2.466,1.022,4.315,wood],
  [13.78,1.031,.48,2.146,pine],[16.66,1.267,.663,2.846,wood,.568]])
add(1224769989,2,[[1.862,1.368,.436,2.787,slate],[5.833,1.76,.617,3.028,wood],[9.016,1.079,.496,2.466,pine]])
add(west,2,[[2.294,1.46,.657,2.96,pine,.679],[6.52,2.043,1.274,3.19,deep,.744],[10.428,1.45,.59,2.709,wood]])
add(west+1,2,[[1.793,1.258,.597,2.584,cream],[5.582,1.45,.658,2.828,wood,.489]])
add(west+2,2,[[1.609,1.454,.793,2.867,slate],[5.092,1.917,.956,3.085,wood],[9.448,1.417,.483,2.88,cream]])
add(west+3,2,[[1.827,1.162,.42,2.527,pine],[4.686,1.94,.827,3.273,honey,.965],
  [8.209,1.23,.545,2.634,cream],[12.35,1.654,.872,3.201,pine,.697]])
export const giezuCuts=(id,edge)=>rows.get(id+'-'+edge)

function rail(f,start,end,d){
  const n=Math.ceil((end-start)/1.71)
  for(let i=0;i<=n;i++){
    const x=start+i*(end-start)/n,y=f.grade(x)
    f.column(x,y+.468,d,.037,.054,.97,iron)
    f.column(x,y+.056,d,.072,.077,.132,iron)
    f.ball(x,y+.974,d,.067,.068,.067,iron)
    if(!i)continue
    const u=x-(end-start)/n,g=f.grade(u)
    f.box((x+u)/2,(g+y)/2+.894,d,Math.hypot(x-u,y-g),.044,.045,iron,Math.atan2(y-g,x-u))
  }
  f.w.fence(...f.at(start,d),...f.at(end,d),.092)
}
function nave(f,door,roof){
  const {w,box,L}=f,{centre:x,width:b,depth:d,height:h}=door,y=f.grade(x)
  // Six superposed pilaster faces and the square blocks at the bases
  // stand proud of the ashlar. They share a horizontal entablature.
  crown(f,0,L,roof,.617)
  box(L/2,roof+.3,.026,L,.604,.467,stone)
  box(L/2,roof+.63,.052,L+.142,.147,.607,pale)
  for(const u of [.932,2.24,5.55,11.142,14.438,15.752]){
    const from=f.grade(u)-.423,h0=roof-13.412
    const d=u===2.24||u===14.438?.353:.514
    w.block(...f.at(u,d/2),1.196,d+.135,f.yaw)
    box(u,(from+h0)/2,d/2,1.195,h0-from,d+.112,stone)
    for(const [v,k,t]of [[-.161,.113,.182],[0,.216,.256],[.195,.174,.174],[.352,.186,.077]])
      box(u,h0+v,d*.55,1.062+t*1.48,k,d+t*1.52,pale)
    pier(f,u,h0+.373,roof-h0-1.429,.857,d)
    box(u,roof-.946,d*.42,1.196,.88,d+.204,stone)
    crown(f,u-.701,u+.701,roof+.09,d+.475)
  }
  for(const u of [3.84,12.79]){
    const bottom=roof-9.169
    box(u,bottom+1.992,.018,1.45,4.05,.04,0xc2a679)
    for(const s of S)box(u+s*.806,bottom+1.96,.11,.146,4.44,.24,pale)
    box(u,bottom-.092,.14,1.929,.182,.323,pale)
    box(u,bottom+4.094,.129,1.895,.202,.28,stone)
    pediment(f,u,bottom+4.261,1.95,.614,false,.179)
    box(u,bottom-.68,.092,1.56,.949,.191,pale)
  }
  box(x,y+h*.5,-d+.033,b,h,.061,ink)
  // A glimpse through the inner screen. The partly open outer leaves
  // are panelled on both sides and meet the shadow well behind the sill.
  const paint=0x55251c
  box(x,y+.034,-.712,b,.122,1.87,'paving')
  for(const s of S){
    const u=x+s*(b/2+.207)
    box(u,y+h*.5,.12,.365,h+.15,.375,stone)
    box(u+s*.267,y+h*.5,.204,.164,h+.36,.422,pale)
    box(u,y+.344,.271,.614,.689,.6,pale)
    box(x+s*(b*.5-.149),y+h/2,-.722,.137,h-.04,1.331,paint)
    for(let i=0;i<4;i++)box(x+s*(b*.5-.244),y+.688+i*1.277,-.727,.071,1.092,1.108,deep)
    f.column(x+s*1.122,y+.599,-1.351,.076,.069,1.191,0xab8861)
  }
  box(x,y+h+.687,.157,b+.881,1.393,.383,pale)
  surface(f,arms,x,y+h+.103,.366,2.858,1.165,(s,t)=>.112*Math.sin(Math.PI*s)*Math.sin(Math.PI*t))
  crown(f,x-2.125,x+2.125,y+h+1.892,.584)
  pediment(f,x,y+h+2.023,4.252,1.281,true,.362)
  f.ball(x,y+h+2.499,.388,.597,.762,.242,pale)
  surface(f,portal([315,401,334,412,334,448,315,438]),x,y+h+1.894,.468,1.139,1.235,
    (s,t)=>.207*Math.sqrt(Math.max(0,1-4*(s-.5)**2-4*(t-.5)**2)))
  box(x,roof-6.195,.074,3.256,2.139,.253,stone)
  surface(f,tablet,x,roof-7.111,.214,2.955,1.868)
  for(const s of S)box(x,roof-6.19+s*1.104,.13,3.443,.168,.294,pale)
  pediment(f,x,roof+.705,5.681,1.383,true,.513)
  box(x,roof+2.542,.142,.127,1.259,.128,pale)
  box(x,roof+2.676,.142,.743,.11,.144,pale)
  for(const u of [2.34,4.913,11.638,14.286])plant(w,f,u,.829,1.099+(u%2)*.115)
}

function churchReturn(f,roof){
  const {box,L}=f
  crown(f,0,L,roof,.253)
  for(let i=0;i<3;i++){
    const x=L*(i+.5)/3
    for(const s of S){
      box(x+s*2.671,roof-7.518,.042,.44,14.279,.137,stone)
      box(x,roof-6.197+s*3.286,.066,4.973,.236,.149,pale)
    }
    insetSash(f,x,roof-6.95,1.97,3.584,[transom,blank,side([412,131,436,133,436,184,412,184])][i],grey,.114)
    for(let k=-2;k<=2;k++)box(x+.336*k,roof-5.156,.193,.05,3.555,.073,cream)
    for(let k=1;k<7;k++)box(x,roof-6.95+.504*k,.194,1.921,.034,.077,cream)
    box(x,roof-7.27,.146,2.598,.216,.327,pale)
    box(x,roof-8.227,.064,2.324,1.577,.156,stone)
    box(x,roof-11.756,.063,1.119,2.331,.129,0x84705b)
    for(const s of S)box(x+s*.637,roof-11.739,.107,.153,2.681,.2,pale)
    for(const t of [-13.044,-10.482])box(x,roof+t,.122,1.531,.163,.263,pale)
  }
  // Contrasting limestone at the St John corner, with the small figure
  // seen in the 2016 and 2024 street views.
  const y=f.grade(.45)+3.2
  f.column(.484,y,.264,.642,.45,.42,pale)
  f.column(.484,y-.429,.187,.411,.144,.547,stone)
  f.column(.484,y+1.26,.267,.338,.573,1.986,pale,12)
  f.ball(.484,y+2.419,.233,.256,.311,.245,pale)
  for(const s of S)box(.484+s*.333,y+1.651,.491,.212,.786,.234,pale,s*.184)
  surface(f,side([121,283,140,283,140,345,121,346]),.484,y+.23,.574,.879,2.544,
    (s,t)=>.25*Math.sin(Math.PI*s)*Math.sin(Math.PI*t))
}

function room(f,cut,colour){
  const {centre:x,width:b,depth:d,height:h}=cut,y=f.grade(x)
  const {box}=f
  box(x,y+h/2,-d+.017,b,h,.035,ink)
  box(x,y+.041,-d*.5,b,.098,d+.255,'paving')
  box(x,y+.498,-.767,b-.147,.915,.46,wood)
  box(x,y+.975,-.762,b-.109,.071,.55,0x925d3a)
  for(const s of S){
    box(x+s*(b/2-.069),y+h*.5,-.118,.137,h,.222,colour)
    box(x+s*(b/2+.114),y+h*.5,.087,.219,h,.197,pale)
  }
  box(x,y+h-.213,-.127,b,.418,.201,colour)
  box(x,y+h+.094,.111,b+.567,.188,.293,pale)
  for(let i=0;i<3;i++){
    const a=y+.995+i*.52
    box(x,a,-d+.136,b-.166,.065,.24,wood)
    for(let j=-3;j<=3;j++){
      const u=x+b*j/8.46,h=.176+.029*((j+4+i*3)%4),m=[pine,deep,0x775328,slate][(j+4+i)%4]
      f.column(u,a+.04+h/2,-d+.133,.053,.058,h,m,7)
      f.column(u,a+.107+h,-d+.133,.019,.034,.135,m,7)
      f.bar(u,a+.14,-d+.182,.085,.093,.015,cream)
    }
  }
  for(let i=-1;i<=1;i++){
    f.column(x+i*b*.279,y+h-.702,-.666,.014,.012,.627,iron)
    f.ball(x+i*b*.279,y+h-.977,-.666,.117,.119,.117,0xffd789)
  }
}
function hotelWindow(f,x,y,open){
  insetSash(f,x,y,.943,1.987,maroon,crimson)
  if(open)for(const s of S){
    const u=x+s*.747
    f.box(u,y+.994,.164,.422,2.012,.083,deep)
    surface(f,shutter,u,y+.034,.211,.406,1.939)
    for(let i=0;i<19;i++)f.bar(u,y+.068+.101*i,.232,.355,.026,.026,crimson,0,.276)
  }
  glass(f.w,f,x,y+.074,.165,.823,1.841)
}
function portCorner(f,edge,cuts,roof){
  const {L,box,w}=f,g=-17.64
  if(edge===3){
    // The lot turns through 79 degrees. An orthogonal upper box would
    // project two metres past the return wall above the bridge steps.
    const outline=[[L-10.68,0],[L,0],[L-2.11,11.409],[L-11.277,11.817]]
    const shape=new T.Shape(outline.map(([u,v])=>new T.Vector2(u,v)))
    const upper=new T.ExtrudeGeometry(shape,{depth:-1.19-roof,bevelEnabled:false})
    f.solid(0,roof,0,upper.rotateX(-Math.PI/2),stone)
    crown(f,L-10.696,L,-1.17,.281)
    crown(f,0,L-10.68,roof,.279)
    for(const [i,c] of cuts.entries()){
      if(i===5)room(f,c,crimson)
      else annaDoor(f,c,c.paint,c.rise)
    }
    // The two outer bays and central stack are at different heights.
    // The short gallery above the door has three lights in the photograph.
    for(const u of [1.86,5.874,9.569,14.55,17.433,20.78]){
      if(u<12){
        for(const j of [0,1])casement(w,f,u,g+3.744+3.452*j,1.095,1.982,j?slate:grey,'bars')
        continue
      }
      if(u>20)gallery(w,f,u,g+3.25,2.759,2.28,crimson,3,.911,redGlass)
      for(const [j,h]of [4,7.27,10.557].entries()){
        if(u>20&&!j)continue
        if(u>16&&u<18.5&&j!==1)gallery(w,f,u,g+h,2.24,2.196,crimson,3,.889,redGlass)
        else{
          hotelWindow(f,u,g+h,false)
          if(u<15&&j===0||u>16&&u<18.5)balcony(f,u,g+h,1.657,.612,cream,true)
        }
      }
      insetSash(f,u,g+13.98,.782,1.166,maroon,crimson)
    }
    box(L-5.32,g+13.241,.136,10.714,.171,.34,pale)
    annaPipe(f,L-5.216,g,15.81,iron)
    plant(w,f,L-.736,.471,1.172)
  }else{
    for(const c of cuts)annaDoor(f,c,c.paint,c.rise)
    // Trace the rake of the descending wall and the higher hotel cornice
    // independently of the lower house to its east.
    crown(f,0,L,-1.171,.281)
    box(L/2,g+13.241,.136,L,.17,.34,pale)
    for(const x of [2.505,5.651,8.762]){
      if(x===5.651){
        gallery(w,f,x,g+1.981,2.326,2.136,0xe7e5da,3,.766,hotel([274,461,312,456,314,488,275,491]))
        gallery(w,f,x,g+5.832,2.88,2.244,crimson,4,.858,hotel([259,292,303,300,303,326,260,318]))
        pediment(f,x,g+8.258,3.256,.49,true,.196)
      }else{
        hotelWindow(f,x,g+2.909,true)
        hotelWindow(f,x,g+9.437,true)
        pediment(f,x,g+11.736,1.6,.307,false,.176)
        insetSash(f,x,g+13.686,.878,1.456,maroon,deep)
        balcony(f,x,g+13.686,1.784,.523,cream,true)
      }
    }
    // Keep the limestone visible between the dark letters, including
    // the small AL PORTO line, instead of covering it with a white panel.
    const lettering=w.mats['su-luciano'].clone()
    lettering.name='Luciano Al Porto · corner lettering'
    lettering.onBeforeCompile=s=>{
      s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',
        '#include <map_fragment>\nif(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722))>.235)discard;')
    }
    const sign={solid:(x,y,d,geometry)=>f.solid(x,y,d,geometry,lettering)}
    surface(sign,casetta,.755,g+3.404,.053,.883,6.17)
    for(const h of [2.791,9.887,10.271])box(.752,g+h,.066,1.377,.107,.159,pale)
    annaPipe(f,10.82,f.grade(10.82),15.063,grey)
  }
}
function stoneBalustrade(f,x,y,b){
  f.box(x,y-.129,.491,b+.142,.257,1.054,pale)
  for(const s of S)consoleStone(f,x+s*b*.347,y-.235,.988)
  for(let i=0;i<=10;i++){
    const u=x+(i/10-.5)*(b-.238)
    if(!i||i===10)f.box(u,y+.501,.897,.237,.988,.217,pale)
    else for(const [a,r,s,h]of [[.152,.061,.097,.267],[.376,.114,.061,.185],[.572,.046,.114,.214],[.766,.077,.047,.186]])
      f.column(u,y+a,.899,r,s,h,pale)
  }
  for(const a of [.052,.921])f.box(x,y+a,.895,b,.127,.269,stone)
}
function convent(f,id,top,cuts){
  const {w,L,box}=f
  crown(f,0,L,top,.37)
  for(const door of cuts)annaDoor(f,door,door.paint,door.rise)
  annaWire(f,[[0,-12.961,.099],[.475*L,-13.213,.141],[L,-12.928,.086]])
  const broad=id===1224769988,corner=id===1224769989
  if(broad){
    // VAL 815. The simpler door has an exposed round fanlight. The
    // taller entrance to the right carries two orders and a stone rail.
    const [small,main]=cuts,{centre:x}=main,g=f.grade(x)
    arc(f,small.centre,f.grade(small.centre)+3.059,.145,2.19,1.094,.34,.37,pale)
    for(let i=-3;i<=3;i++){
      const a=i*.448
      box(small.centre+1.324*Math.sin(a),g+3.118+1.282*Math.cos(a),.331,.391,.297,.115,pale,-a)
    }
    crown(f,small.centre-1.736,small.centre+1.736,g+3.184,.464)
    for(const s of S){
      pier(f,x+s*1.71,g+.053,9.023,.499,.406)
      pier(f,x+s*2.056,g+.053,9.023,.33,.303)
    }
    crown(f,x-2.553,x+2.553,g+9.419,.717)
    casement(w,f,x,g+5.271,2.1,2.54,wood,'bars')
    arc(f,x,g+7.69,.191,2.065,.632,.173,.236,pale)
    stoneBalustrade(f,x,g+5.341,2.591)
    pediment(f,x,g+9.499,4.33,.732,true,.282)
    for(const u of [1.758,5.265,9.371,13.696,16.683]){
      if(u>11)annaGrate(f,u,g+5.052,.888,1.425)
      insetSash(f,u,g+11.529,.956,1.778,transom,cream)
    }
  }else{
    const n=corner?3:Math.max(2,Math.round(L/3.508)),g=f.grade(L/2)
    for(let i=0;i<n;i++){
      const u=L*(i+.5)/n
      if(!corner||i!==1)annaGrate(f,u,g+4.303,.862,1.519)
      if(!corner||i!==1)insetSash(f,u,g+8.102,1.165,2.077,transom,grey)
      if(!corner||i===1)insetSash(f,u,g+12.056,1.015,1.761,blank,grey)
    }
    if(corner){
      const x=5.51
      for(const s of S)casement(w,f,x+1.322*s,g+8.001,1.707,2.73,wood,'blind')
      stoneBalustrade(f,x,g+7.973,5.094)
      annaGrate(f,x,g+4.327,1.187,1.736)
      balcony(f,1.326,g+6.66,1.531,.569,cream,true)
    }
  }
  if(id!==1224769985)annaPipe(f,.269,f.grade(.269),top-f.grade(.269)-.555,0x705442)
}
function houses(f,id,top,cuts){
  const {w,L,box}=f
  const tone=[pine,blue,cream,slate][id-1224769981],g=f.grade(L/2)
  crown(f,0,L,top,.397)
  for(const [i,c]of cuts.entries()){
    const x=c.centre
    annaDoor(f,c,c.paint,c.rise)
    let j=0
    for(let y=g+4.05;y+2.654<top;y+=3.708,j++){
      if(i===1&&(!j||id%2===0&&j===1)){
        gallery(w,f,x,y,Math.min(3.293,L*.317),2.541,tone,4,.898)
      }else{
        sash(w,f,x,y,tone,i===0&&j%2===1,1.049,1.986)
        if((i+j+id)%4===0)balcony(f,x,y,1.849,.716,iron,true)
      }
    }
    if(i%2===0&&top-g>13.42)box(x,g+3.535,.074,1.874,.177,.197,stone)
  }
  annaPipe(f,.267,g,top-g-.38)
  annaWire(f,[[0,g+3.75,.23],[L*.53,g+3.41,.185],[L,g+3.517,.149]])
}

function society(f,cut){
  const {w,box}=f,x=cut.centre,y=f.grade(x),ash=0x839089
  room(f,cut,ash)
  box(x,y+3.603,.062,5.829,.858,.158,ash)
  box(x,y+4.053,.116,5.948,.135,.262,cream)
  box(x,y+3.163,.126,5.811,.112,.269,cream)
  for(const s of S){
    const u=x+s*1.946
    box(u,y+1.693,.061,1.774,2.902,.127,ash)
    box(u,y+1.616,.14,1.424,1.528,.037,0x333534)
    for(let j=0;j<8;j++){
      const a=y+1.016+.164*j
      f.bar(u-.165,a,.165,.826-.21*(j%3),.017,.016,0xb9b8a9)
      f.bar(u+.479,a,.165,.162,.018,.012,cream)
      f.bar(x+s*1.044,a+.036,.08,.178,.117,.105,[deep,wood,slate,honey][j%4])
    }
    for(const t of S)box(u+t*.806,y+1.679,.15,.091,2.913,.157,cream)
  }
  const board=document.createElement('canvas');board.width=768;board.height=248
  const a=board.getContext('2d')
  a.fillStyle='#808d86';a.fillRect(0,0,768,248);a.fillStyle='#765047'
  a.beginPath();a.arc(384,124,116,0,2*Math.PI);a.fill()
  a.textAlign='center';a.fillStyle='#ddd0b3';a.font='italic 87px Georgia';a.fillText('Café',384,103)
  a.font='bold 69px Georgia';a.fillText('S O C I E T Y',384,190,595)
  const label=new T.CanvasTexture(board);label.colorSpace=T.SRGBColorSpace;label.anisotropy=8
  f.solid(x,y+3.598,.155,new T.PlaneGeometry(2.254,.738),
    new T.MeshStandardMaterial({name:'Café Society',map:label}))
  const u=x-2.341
  // A short pole and six separate cloth bands outside the bar.
  box(u,y+3.493,.678,.043,.044,1.584,iron,0,-.331)
  for(const [i,c]of [0xb32c37,0xd66325,0xf0c342,0x368458,0x2366ac,0x684580].entries()){
    const g=new T.PlaneGeometry(1,1,17,3),p=g.attributes.position,uv=g.attributes.uv
    for(let j=0;j<p.count;j++){
      const t=uv.getX(j),v=(i+1-uv.getY(j))/6
      p.setXYZ(j,.093*Math.sin(t*8+v*1.8)+.16*t*v,.473*t-.87*v-.146*Math.sin(Math.PI*t),.142+1.318*t)
    }
    g.computeVertexNormals()
    f.solid(u,y+3.244,0,g,new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:.88}))
  }
  const [X,Z]=f.at(u,.489),g=w.ground(X,Z)
  f.column(u,g+.458,.489,.298,.298,.916,0xa91f25,18)
  for(const v of [.038,.302,.637,.89])f.column(u,g+v,.489,.317,.317,.033,deep,18)
  f.column(u,g+.952,.489,.357,.345,.053,wood,18)
  w.block(X,Z,.574,.574,f.yaw)
}
function johnWest(f,id,roof,cuts){
  const {box,w,L}=f,i=id-west,g=f.grade(L/2)
  const colour=[cream,honey,blue,cream][i]
  crown(f,0,L,roof,.365)
  for(const [j,c]of cuts.entries()){
    if(!i&&j===1)society(f,c)
    else annaDoor(f,c,c.paint,c.rise)
    const x=c.centre
    for(let k=0;k<4;k++){
      const y=g+(i?4.612:5.038)+k*3.482
      if(y+2.63>roof)break
      if(j===1&&i!==0||i===3&&j===3&&k===1){
        gallery(w,f,x,y,Math.min(2.903,L*.363),2.463,k===1?[cream,cream,honey,pine][i]:colour,4,.918)
      }else{
        insetSash(f,x,y,1.063,2.114,pane,cream)
        if(k===0&&(i+j)%3===1)balcony(f,x,y,1.741,.589,iron,true)
      }
    }
  }
  const z=g+(i?3.891:4.478)
  for(const dh of [0,.065])annaWire(f,[[.037,z-.368+dh,.22],[L*.421,z-.26+dh,.181],[L-.051,z+.7+dh,.159]])
  annaPipe(f,L-.247,f.grade(L-.247),roof-f.grade(L-.247)-.429,grey)
  light(w,f,L*.817,z+.162,.831)
  if(i===3){
    const x=9.565,y=f.grade(x)
    surface(f,steps([472,446,493,453,493,592,472,572]),x,y+.131,.17,.414,2.85)
    const a=f.at(x+.143,1.115),b=f.at(x+.143,.066)
    // Plane normal along the flight. The source pixels are the two
    // faces of the same sign, seen from above the church staircase.
    const p=f.wide(a,b),q=f.wide(b,a)
    box(x+.143,y+3.357,.586,.107,.696,1.045,cream)
    for(const t of [p,q])surface(t,steps([423,440,477,449,477,474,423,466]),t.L/2,y+3.066,.062,.988,.601)
  }
}
function eastRow(f,top){
  // VAL 1021 follows the green, burgundy and warm white timber cases
  // approaching number 128 and the north pilaster of the church.
  const {w,L,box}=f
  const series=[[1.78,grey],[6.52,pine],[9.41,wood],[13.162,cream],[16.396,pine],
    [19.987,deep],[23.638,honey],[27.227,0x343e38]]
  crown(f,5,L,top,.337)
  for(const [i,[u,m]]of series.entries()){
    if(i===0)continue // L-Arka turns onto the first five metres.
    const y=f.grade(u)
    box(u,y+1.385,.082,1.396,2.817,.188,m)
    if(i===4||i===6)surface(f,'oak',u,y+.058,.186,1.24,2.639)
    else{
      for(const s of S){
        box(u+s*.789,y+1.479,.173,.13,2.934,.291,pale)
        for(const a of [.668,1.773])f.bar(u+s*.312,y+a,.195,.494,.873,.042,m)
      }
      f.bar(u,y+1.396,.186,.046,2.787,.064,ink)
      f.ball(u+.125,y+1.368,.262,.057,.054,.061,honey)
    }
    box(u,y+2.873,.189,1.898,.174,.389,pale)
    const base=[-1.12,-1.12,-2.68,-3.76,-4.61,-5.74,-6.42,-7.133][i]
    for(let j=0;j<4;j++){
      const h=base+3.531*j
      if(h+2.601>top)break
      if(i===5||i===7&&j<2||j===0&&i!==1||j===2&&i===4){
        gallery(w,f,u,h,2.556,2.482,j===0&&i===5?wood:m,4,.873)
      }else{
        casement(w,f,u,h,1.157,2.067,m)
        if((i+j)%3===1)balcony(f,u,h,1.832,.684,j===1?cream:iron,true)
      }
    }
    if(i===1||i===4||i===7)annaPipe(f,i===1?5.164:u-1.538,y+.1,top-y-.78,slate)
  }
  for(const u of [6.61,18.453,25.27])light(w,f,u,f.grade(u)+3.601,.683)
}

export function giezu(w,face,id,edge,top){
  const cuts=giezuCuts(id,edge)
  if(!cuts&&!(id===church&&edge===1)){
    // All other faces of the church and the thin friary infill are
    // party walls. The broad back of the hotel is on the bastion.
    return id===church||id===1224769985&&edge===2
  }
  const f=annaFrame(w,face)
  if(id===church){
    if(!edge)nave(f,cuts[0],top)
    else churchReturn(f,top)
  }else if(id===port)portCorner(f,edge,cuts,top)
  else if(id<port){
    f.wide=(a,b)=>{
      const [x,z]=a,[u,v]=b,L=Math.hypot(x-u,z-v),yaw=-Math.atan2(v-z,u-x)
      return {L,solid(t,y,d,g,m){w.mesh(g,m,x+Math.cos(yaw)*t+Math.sin(yaw)*d,y,z-Math.sin(yaw)*t+Math.cos(yaw)*d,yaw)}}
    }
    johnWest(f,id,top,cuts)
  }else if(id>=1224769985)convent(f,id,top,cuts)
  else houses(f,id,top,cuts)
  f.finish()
  return true
}

// A tread has a very small longitudinal drain, a rounded worn arris and
// a vertical riser. Keep continuous ground for the player and use the
// same height function at either end of each stone, including side slopes.
export const johnSteps=[173.38,221.71,65]
function flight(w,n,position,material){
  const p=[],uv=[],ix=[],john=material==='gz-john'
  // The neutral setts at the foot of the photograph are below the last
  // pedestrian. Vary the stone crop without sampling clothes or the rail.
  const stones=john?[[744,756,761],[762,776,781],[738,751,755]]:[[599,625,637],[570,586,597],[545,559,569]]
  const W=john?587:434,H=john?783:651
  const count=john?6:8
  for(let j=0;j<n;j++){
    const edge=i=>{
      const [x,z]=position(j/n,i/count),[u,v]=position((j+1)/n,i/count)
      const y=w.ground(x,z)+.029,h=w.ground(u,v)+.029
      const top=Math.min(y-.021,h+.126)
      return [[x,y,z],[x*.039+.961*u,top,z*.039+.961*v],[u,top-.016,v],[u,h-.036,v]]
    }
    for(let i=0;i<count;i++){
      const a=edge(i),b=edge(i+1),s=stones[(j+Math.floor(j/4)+i)%3]
      const v=[s[0],s[1]-2,s[1],s[2]],l=john?281+(j*89+i*37)%176:56+(i*29+j*8)%181,r=l+(john?74:107)
      const flip=(j+i)%2
      for(let k=0;k<3;k++){
        const m=p.length/3
        p.push(...a[k],...b[k],...b[k+1],...a[k+1])
        for(const [u,h]of [[l,k],[r,k],[r,k+1],[l,k+1]])uv.push((flip?r+l-u:u)/W,1-v[h]/H)
        ix.push(m,m+1,m+2,m,m+2,m+3)
      }
    }
  }
  const mesh=new T.BufferGeometry()
  mesh.setAttribute('position',new T.Float32BufferAttribute(p,3))
  mesh.setAttribute('uv',new T.Float32BufferAttribute(uv,2));mesh.setIndex(ix);mesh.computeVertexNormals()
  if(john){
    // The steps in the reference are backlit. Bring the worn stone back
    // towards its dry limestone colour before applying the scene shadow.
    const paving=w.mats[material].clone()
    paving.customProgramCacheKey=()=>'san-gwann-treads'
    paving.onBeforeCompile=s=>{
      s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',
        '#include <map_fragment>\n diffuseColor.rgb=mix(vec3(.32,.288,.241),diffuseColor.rgb*vec3(1.18,1.08,.93),.47);')
    }
    w.mesh(mesh,paving)
  }else w.mesh(mesh,material)
}
export function giezuStreets(w,front,east,top){
  const wall=annaFrame(w,east)
  eastRow(wall,top);wall.finish()
  const [a,b,n]=johnSteps
  flight(w,n,(t,s)=>{
    const z=a+t*(b-a)
    return [johnAxis(z)+2.948-5.95*s,z]
  },'gz-john')
  const [l,r,count]=shortFlight
  flight(w,count,(t,s)=>[l+t*(r-l),221.88-.156*t+s*5.165],'su-harbour')
  flight(w,16,(t,s)=>[358.146+t*2.797-(5.726-t*.156)*s,226.63+14.37*t],'su-harbour')
  // Handrail breaks at the church entrance and the next landing.
  const railSide={...front([johnAxis(a)+.757,a],[johnAxis(b)+.757,b]),w}
  for(const [start,end]of [[.668,12.706],[13.652,27.836],[28.737,37.906],[42.682,47.227]])rail(railSide,start,end,0)
  const terrace=front([351.86,227],[354.572,239.11])
  // Three distinct pieces of masonry. The eastern face looks across
  // the steps to Luciano. The southern elevation looks over the bridge.
  const deck=-15.75
  const lower=front([354.572,239.11],[348.004,239.128])
  const retaining=front([354.572,239.11],[351.86,227])
  for(const f of [retaining,lower]){
    const {L,box}=f
    box(L/2,deck-3.718,0,L+.09,9.027,.372,stone)
    box(L/2,deck+.551,.068,L+.154,.254,.463,pale)
    box(L/2,deck+.852,.068,L+.255,.201,.546,pale)
    w.fence(...f.at(0),...f.at(L),.371)
  }
  // The bar opens from the lower path. Its green door, carved lintels
  // and long black balcony are visible in the reverse photograph.
  surface(lower,bar([106,442,137,439,145,495,113,504]),5.456,deck-6.22,.203,1.047,2.38)
  for(const x of [1.197,3.153,5.296]){
    insetSash(lower,x,deck-3.543,.882,1.947,bar([207,293,239,287,243,344,215,353]),wood,.226)
  }
  balcony(lower,3.203,deck-3.564,5.337,.8,iron,true)
  const parasols=front([351.53,227.706],[354.077,238.891])
  stoneTerrace(w,parasols,[3.26,6.536,9.66],1.341)
  for(const u of [.759,2.41,4.296,6.674,8.81,11.36]){
    terrace.column(u,deck+1.34,.007,.023,.036,1.131,iron)
    terrace.ball(u,deck+1.92,.007,.163,.173,.163,cream,9)
  }
  for(const u of [1.414,7.812,11.659])plant(w,terrace,u,.514,1.152)
}
