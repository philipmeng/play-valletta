import * as T from 'three'
import {annaDoor,annaGrate,annaPipe,annaWire,annaUnit} from './annaStreet.js'
import {gallery} from './christopher.js'
import {ursulaFrame,sash,metal,ledge} from './ursulaCentral.js'
import {arc} from './merchantsStone.js'
import {surface} from './storefront.js'
import {tag} from './hospitalLower.js'

// Triq San Pawl, from Triq San Kristofru down to Triq San Duminku.
// On the north side the axes follow the continuous run in VAL 66–70.
// The street falls six metres while the three ranks of windows stay level.
const corner=730425523,first=730425512,pair=730425511,ochre=730425528
const long=730425529,end=730425517,south=261426822
const stone='stone',light='light',old='dark',S=[-1,1]
const pine=0x285040,coal=0x272a29,brass=0xa68046,teal=0x377068,olive=0x746f54
const grey=0x676a65,fog=0x9b9b90,linen=0xd9d5b9,ash=0xa5a390,honey=0xd7b663
const umber=0x513728,red=0x7c2831,slate=0x53606b,blue=0x455f76
// centre, clear width, reveal, lintel height, joinery, arch rise, emphasis
const plans={
  [corner]:[5,12.14,[[3.488,1.083,.615,2.616,0x8e8978]]],
  [first]:[2,12.14,[[2.039,1.843,.982,3.896,0x213d32,.829,117],[5.314,1.164,.617,2.482,pine]]],
  [pair]:[0,12.14,[[2.247,1.658,.734,3.284,ash,.608]]],
  [ochre]:[3,11.72,[[1.235,1.277,.626,2.535,0x7c4b30],[4.718,1.78,.955,2.759,0xad853e,0,121],
    [8.626,1.096,.651,2.438,0x494843],[13.715,1.237,.611,2.543,0xb7a079]]],
  [long]:[2,10.57,[[1.951,1.734,.913,2.764,0x797667,0,125],[7.503,1.432,.696,2.615,0xb7aa94],
    [10.623,1.166,.653,2.527,0x46463c],[12.89,1.305,.624,2.668,umber],[15.745,1.723,1.012,2.81,honey,0,131]]],
  [end]:[1,10.57,[[1.056,1.057,.631,2.426,0x313237],[3.075,1.316,.664,3.206,0x898577,.591]]],
  [south]:[2,0,[[2.623,1.417,.735,2.937,0x37433b,.487],[6.375,1.255,.633,2.538,red],
    [10.176,1.597,.755,2.789,blue],[14.103,1.294,.68,2.643,grey],[18.45,1.677,.846,3.195,pine,.73],
    [22.527,1.17,.601,2.538,0x8d8271],[26.46,1.878,.84,3.317,0x3c372c,.752],
    [30.683,1.34,.633,2.683,0x524735],[34.767,1.596,.684,2.741,0x486760],
    [39.03,1.188,.591,2.632,0x715041],[42.975,1.69,.763,3.223,olive,.716],
    [46.989,1.554,.823,3.246,slate,.618],[50.429,1.217,.659,2.764,umber]]]
}
const southRoofs=[[0,4,4.23],[4,6,9.57],[6,8,10.512],[8,11,8.864],[11,13,16.468]]
const plan=(id,e)=>plans[id]?.[0]===e?plans[id]:null
export function paulWestCuts(id,e){
  return plan(id,e)?.[2].map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
function bands(id,bays){
  const b=bays[0].width
  return id===south?southRoofs.map(([i,j,y])=>[i*b,j*b,y]):[[0,b*bays.length,plans[id][1]]]
}
export function paulWestRoofs(id,e,bays){
  if(!plan(id,e))return
  for(const [a,b,y]of bands(id,bays))for(const bay of bays)if(bay.centre>=a&&bay.centre<b){
    bay.roof=y;bay.seed=1
  }
}
export function paulWest(w,face,id,e,bays,piece){
  const row=plan(id,e)?.[2]
  if(!row)return false
  const f=ursulaFrame(w,face,row,bays,piece,bands(id,bays))
  for(const [i,[x,b,,h,c,r,n]]of row.entries()){
    const y=annaDoor(f,f.cuts[i],c,r||0)
    if(n)gateway(f,x,y,b,h,n)
    else if(!r&&!(id===corner||id===long&&i===1||id===south&&[2,5,8].includes(i)))transom(f,x,y+h,b)
    if(id===end&&i===1)for(let j=0;j<15;j++)
      f.bar(x,y+.173+j*.151,-.525,b-.016,.137,.042,0x9a9589)
  }
  if(id===south)facing(f,row)
  else north(f,id)
  return true
}

// Each entry has a lower leaf and a separate square or circular grille.
// The two diagonals terminate on the inside of each frame, including the
// circular cutouts high in the three rusticated stone portals.
function lattice(f,x,y,d,b,h,round){
  const s=Math.SQRT1_2
  for(const a of S)for(let j=-7;j<=7;j++){
    const t=j*.143
    const q=round?Math.sqrt(Math.max(0,b*b/4-t*t)):0
    const l=round?-q:Math.max(t-b*s,-t-h*s)
    const r=round?q:Math.min(t+b*s,h*s-t)
    if(r-l>.017)f.bar(x+((l+r)/2-t)*s,y+a*((l+r)/2+t)*s,d,r-l,.024,.025,0x56544b,a*Math.PI/4)
  }
}
function transom(f,x,v,b){
  const h=.798
  f.bar(x,v+.51,.073,b,h,.079,coal)
  lattice(f,x,v+.51,.126,b,h,false)
  for(const s of S){
    f.box(x+s*(b/2+.075),v+.518,.097,.145,.947,.185,stone)
    f.box(x+s*b*.371,v+1.035,.109,b*.258,.246,.232,light,-s*.122)
  }
  f.box(x,v+1.016,.09,b+.374,.193,.163,stone)
  f.box(x,v+1.044,.145,.221,.336,.251,light)
}
function gateway(f,x,y,b,h,n){
  const arch=n===117,r=b*.406,head=y+h+(arch?.498:r*2+.563)
  const eye=y+h+r+.178
  if(!arch){
    f.solid(x,eye,.061,new T.CircleGeometry(r+.022,28),0x252624)
    f.solid(x,eye,.084,new T.TorusGeometry(r+.045,.063,7,28),light)
    lattice(f,x,eye,.132,r*2,r*2,true)
    arc(f,x,eye,.122,2*r+.195,r+.094,.244,.238,stone,20)
  }
  for(const s of S){
    const u=x+s*(b*.5+.234),base=y+.957,H=head-.442-base,blocks=Math.round(H/.358)
    f.box(u,y+.376,.143,.569,1.137,.312,old)
    for(let i=0;i<blocks;i++){
      const d=.254+(i%2)*.013
      f.box(u,base+H*(i+.5)/blocks,d/2,.423,H/blocks-.019,d,stone)
    }
    for(const [off,w,t,d]of [[-.497,.542,.118,.342],[-.361,.453,.136,.307],[-.234,.553,.112,.37],[-.092,.635,.153,.394]])
      f.box(u,head+off,d/2,w,t,d,light)
    f.box(u,y+.916,.176,.556,.086,.35,light)
  }
  for(const side of [-2,-1,0,1,2]){
    const a=side*.29,v=arch?y+h-.833:eye,R=arch?.99:r+.236
    f.box(x+Math.sin(a)*R,v+Math.cos(a)*R,.158,.259,side?.351:.457,.199,side?stone:light,-a)
  }
  ledge(f,x,head+.067,b+1.117,.48)
  tag(f,x-b/2-.237,y+1.944,.289,.217,.121,String(n))
  f.box(x+b/2+.046,y+1.368,.254,.11,.236,.07,brass)
  for(let j=0;j<3;j++)f.bar(x+b/2+.045,y+1.427-j*.058,.294,.063,.02,.017,coal)
}
function post(f,u,b,y,cap){
  const n=Math.round((cap-y-1.5)/.435),a=(cap-y-1.5)/n
  f.box(u,y+.405,.133,b+.035,1.292,.287,old)
  for(let j=0;j<n;j++){
    f.box(u,y+1.073+a*(j+.5),.134,b-(j%2)*.056,a-.022,.284,stone)
    f.box(u,y+1.074+a*(j+.5),.236,.302,a-.025,.122,light)
  }
  for(const [t,c,d]of [[1.044,1.02,.299],[1.179,1.056,.338],[cap-y-.448,1.05,.341],
    [cap-y-.279,1.086,.398],[cap-y-.098,1.13,.47]])
    f.box(u,y+t,d/2,b*c,.153,d,light)
}
function spout(f,x,c=0x786459){
  annaPipe(f,x,f.grade(x),f.top(x)-f.grade(x)-.309,c)
}
function caseAt(f,x,y,b,c,n=4,h=2.623,d=.917){
  gallery(f.w,f,x,y,b,h,c,n,d)
  // The two ridges read clearly on the side of the projecting rain cap.
  f.bar(x,y+h+.094,d*.5,b+.298,.079,d+.334,0x584e40,0,.08)
  f.bar(x,y+h+.064,d+.169,b+.272,.069,.071,c)
}
// The return turns in two facets above the corner pier. Only the short
// glazed nose crosses the side wall. The existing entrance and windows on
// Triq San Kristofru start behind it, on a separate perpendicular frame.
function hippedNose(f,y){
  const colour=0x394d40
  const p=[[-.947,-.796],[-.947,-.043],[.085,1.015]]
  const outline=new T.Shape(p.map(([x,d])=>new T.Vector2(x,-d)))
  outline.lineTo(.085,-.796);outline.closePath()
  const h=2.952,b=.749
  for(const [v,th,c]of [[-.253,.253,stone],[0,b,colour],[b,h-b,0x374440],[h,.166,colour]]){
    const a=new T.ExtrudeGeometry(outline,{depth:th,bevelEnabled:false}).rotateX(-Math.PI/2)
    f.solid(0,y+v,0,a,c)
  }
  for(let i=0;i<2;i++){
    const [x1,d1]=p[i],[x2,d2]=p[i+1],w=Math.hypot(x2-x1,d2-d1)
    const tx=(x2-x1)/w,tz=(d2-d1)/w,turn=f.yaw-Math.atan2(tz,tx)
    const n=i?2:1
    function batten(m,v,off,W,H,D,c=colour){
      const [X,Z]=f.at(x1+tx*m-off*tz,d1+tz*m+off*tx)
      f.w.box(X,y+v,Z,W,H,D,c,turn)
    }
    for(const v of [.04,b,b+.086,h-.105,h,h+.096])batten(w/2,v,.033,w+.113,.084,.155)
    for(let k=0;k<=n;k++)batten(k*w/n,h/2,.027,.098,h,.13)
    batten(w/2,h-.825,.031,w+.058,.079,.098)
    for(let j=0;j<n;j++){
      const c=(j+.5)*w/n
      for(const a of S){
        batten(c,.365+a*.203,.049,w/n-.11,.056,.06)
        batten(c+a*(w/n-.158)*.5,.365,.049,.056,.444,.06)
      }
    }
  }
  f.box(-.212,y-.397,.21,.44,.232,.644,light)
  f.box(-.134,y-.63,.155,.357,.29,.422,stone)
  f.box(-.055,y-.867,.103,.276,.177,.278,light)
}
function north(f,id){
  const {grade:g,L,box,bar}=f
  if(id===corner){
    post(f,.894,1.68,g(.83),5.334)
    caseAt(f,1.975,6.564,3.74,0x394d40,6,2.952,1.015)
    hippedNose(f,6.564)
    sash(f,3.488,1.071,1.288,2.646,grey)
    sash(f,4.749,9.769,1.082,1.751,0x7d8680)
    annaGrate(f,3.488,g(3.488)+3.583,.613,.722)
    ledge(f,3.749,.712,3.85)
    // The small circular traffic sign appears below the stone capital.
    f.solid(.645,g(.645)+3.469,.328,new T.CircleGeometry(.251,20),0x9a2921)
    bar(.645,g(.645)+3.469,.353,.337,.073,.023,0xf0ead9)
    // Globe on a curled bracket at the head of the projecting gallery.
    annaWire(f,[[3.996,8.799,.063],[3.996,8.928,.624],[3.996,8.786,1.266],[3.996,8.493,1.346]],.032,coal)
    f.solid(3.996,8.688,.951,new T.TorusGeometry(.216,.018,5,15).rotateY(1.57),coal)
    f.ball(3.996,8.286,1.346,.248,.229,.248,0xe3d8b6,12)
    f.column(3.996,8.489,1.346,.122,.272,.137,coal,14)
    f.column(3.996,8.045,1.346,.076,.031,.089,coal,8)
    return
  }
  if(id===first){
    caseAt(f,2.039,1.643,3.016,teal,4,2.591)
    sash(f,5.314,2.298,1.192,2.249,teal)
    annaGrate(f,5.314,g(5.314)+4.352,.703,.369)
    for(const x of [2.039,5.314]){
      sash(f,x,6.124,1.354,2.418,0xc4bfb0)
      sash(f,x,9.832,1.214,1.408,fog)
    }
    ledge(f,L/2,5.33,L,.198)
    spout(f,.28,0x988771)
  }else if(id===pair){
    const x=2.247
    // The lower room has a blank, projecting masonry apron.
    box(x,.113,.36,2.395,1.037,.753,stone)
    box(x,.124,.755,2.184,.807,.087,light)
    for(const s of S)box(x,.126+s*.36,.799,2.141,.061,.045,old)
    sash(f,x,.652,1.412,1.504,ash)
    for(const s of S){
      const u=x+s*.393,v=g(x)+1.855
      bar(u,v,-.598,.315,.462,.043,0x3e403d)
      for(const k of [-1,0,1])bar(u,v+.152*k,-.568,.334,.033,.042,ash)
      bar(u,v,-.553,.041,.458,.024,ash)
    }
    caseAt(f,x,3.556,2.558,0x746f62,3,2.456,.868)
    sash(f,x,7.582,1.399,2.559,linen)
    spout(f,4.665)
  }else if(id===ochre){
    for(const [j,x]of [1.235,4.718,8.626,11.291,13.715].entries()){
      if(j===1){
        caseAt(f,x,1.043,3.108,0x7c7668,4,2.54)
        caseAt(f,x,5.163,3.239,0xac996f,4,2.789)
        // Pair of slender flagstaffs projecting from the high case.
        for(const s of S)annaWire(f,[[x+s*1.615,6.024,.882],[x+s*1.666,6.979,2.751]],.022,linen,3)
      }else{
        if(j===3){
          annaGrate(f,x,g(x)+.517,.86,1.324)
          caseAt(f,x,.987,2.279,0x918672,3,2.353)
        }else{
          sash(f,x,j===0?1.33:-.633,1.231,j===0?2.43:2.573,j===0?grey:fog)
          if(j){
            metal(f,x,-.632,2.189,j===2?0x544e44:linen,.801)
            if(j===2)bar(x,2.257,.453,2.319,.084,.987,0x403f39,0,.078)
          }else annaGrate(f,x,g(x)+4.249,.647,.38)
        }
        if(j===2||j===4)sash(f,x,3.166,1.231,2.521,fog)
        sash(f,x,6.443,1.155,1.964,ash)
      }
      sash(f,x,9.318,1.106,1.524,j===1?linen:fog)
    }
    ledge(f,L/2,8.765,L,.19)
    spout(f,2.647,0x8d5842);spout(f,9.983,0x454445)
  }else if(id===long){
    const x=1.951
    caseAt(f,x,-.449,3.012,0x796d50,4,2.543,.954)
    caseAt(f,x,3.661,3.207,0x9c8d65,4,2.765,1.038)
    for(const [j,u]of [1.951,5.084,7.503,10.623,12.89,15.745].entries()){
      if(j===1){
        annaGrate(f,u,g(u)+.339,1.101,1.544)
        sash(f,u,g(u)+2.556,1.083,1.508,olive,'l')
        annaUnit(f,u,-2.002,.354)
      }
      if(j===2)caseAt(f,u,-2.127,2.722,0x887e6b,4,2.508)
      else if(j>2&&j<5)sash(f,u,-2.373,1.116,2.138,j===4?umber:fog)
      if(j>0){
        if(j===3)caseAt(f,u,1.745,2.57,0x826e53,4,2.555)
        else sash(f,u,1.929,1.229,2.188,j===4?umber:ash)
        if(j===5)sash(f,u,-2.191,1.181,2.259,ash)
        sash(f,u,5.197,1.235,2.535,linen)
        // Recessed upper lights guarded by a thin, unprojecting iron rail.
        bar(u,6.026,.318,1.32,.044,.044,coal)
        for(let k=-4;k<=4;k++)bar(u+k*.143,5.613,.307,.021,.797,.022,coal)
      }
      sash(f,u,8.395,1.123,1.474,j===1?olive:ash)
    }
    ledge(f,10.775,4.831,13.578,.178)
    spout(f,3.842,0x655c4e);spout(f,11.611)
  }else if(id===end){
    post(f,4.636,.946,g(4.636),2.896)
    caseAt(f,3.214,4.159,3.722,0xdeddd2,5,2.777,1.021)
    for(const u of [1.056,3.075]){
      sash(f,u,-2.191,1.201,2.259,ash)
      sash(f,u,1.108,1.263,1.849,fog)
      sash(f,u,7.895,1.184,1.871,linen)
    }
    annaGrate(f,3.075,g(3.075)+3.974,.611,1.198)
    spout(f,.153)
  }
}

// Looking uphill from St Nicholas Street the red and blue cases recede
// into a row of pale timber and darker ironwork. The ground joins are
// mostly hidden. Use separate compositions within each DSM roof terrace.
function facing(f,row){
  const x=row.map(a=>a[0]),g=f.grade
  const pier=f.L-.771
  post(f,pier,1.428,g(pier),g(pier)+6.081)
  for(const [l,r,y]of f.bands){
    // The shared shell rises to the lowest terrace. Carry the three high
    // party walls back under the parapet without crossing the side doors.
    if(l>0){
      const top=y-.036,bottom=southRoofs[0][2]-.146
      f.box((l+r)/2,(top+bottom)/2,-1.766,r-l-.026,top-bottom,2.416,stone)
    }
    const h=y-(l===0?4.398:l>41?9.583:4.14)
    ledge(f,(l+r)/2,h,r-l,.218)
    if(l>0)spout(f,l+.096,l>28?0x5f625a:0x8b765f)
  }
  const a=-4.428,b=-.206
  caseAt(f,x[0],a,3.379,red,5,2.676,.909)
  sash(f,x[1],a+.354,1.203,2.228,grey,'o')
  sash(f,x[2],a+.217,1.162,2.437,0x415874)
  metal(f,x[2],a+.118,2.244,coal,.776,true)
  caseAt(f,x[3],a+.233,2.703,0x485950,4,2.606,.866)
  for(const i of [0,2])caseAt(f,x[i],b+.311,i?2.994:3.52,i?blue:linen,i?4:5,2.618)
  for(const i of [1,3])sash(f,x[i],b+.654,1.29,2.143,i===1?fog:pine,i===1?'l':'')
  // Reuse a sample of the faded raised timber panel and dark side glass
  // visible in the uphill photograph, on corresponding physical parts.
  const panel=['pm-uphill',1330,977,[280,36,333,36,334,102,280,102]]
  const pane=['pm-uphill',1330,977,[293,252,324,251,323,311,293,311]]
  for(let j=-2;j<=2;j++){
    const u=x[0]+j*3.379/5
    surface(f,panel,u,a+.14,.956,.509,.393)
    if(j===-2||j===2)surface(f,pane,u,a+.758,.925,.566,1.162)
  }
  annaGrate(f,8.241,g(8.241)+.487,.686,1.131)
  annaGrate(f,12.144,g(12.144)+1.678,.799,.677,true)
  spout(f,4.675);spout(f,11.945,0x454b4a)
  for(const i of [4,5,6,7]){
    const u=x[i],v=i<6?-2.806:-1.722,c=i<6?pine:0x675648
    if(i===4||i===7)caseAt(f,u,v,i===4?3.779:2.749,c,i===4?5:4,2.764)
    else{
      sash(f,u,v+.315,1.394,2.301,i===6?grey:c,i===5?'o':'')
      if(i===6)metal(f,u,v+.194,2.88,coal,.897)
    }
    if(i===6||i===4)caseAt(f,u,v+4.154,i===6?3.073:3.502,i===6?0x867d63:0x566d64,5,2.753)
    else sash(f,u,v+4.507,1.277,2.232,linen,i===5?'':'o')
    sash(f,u,v+8.808,1.159,2.175,c,i===4?'l':'')
    if(i===4||i===5)annaGrate(f,u+1.551,g(u+1.551)+.638,.703,.912)
  }
  annaUnit(f,20.473,-1.431,.317)
  for(const i of [8,9,10]){
    const u=x[i]
    if(i===9)caseAt(f,u,-.957,3.412,0x37443e,5,2.672)
    else sash(f,u,-.631,1.278,2.332,i===8?pine:umber,i===10?'o':'')
    if(i===8){
      sash(f,u,2.78,1.458,2.276,pine)
      metal(f,u,2.712,2.775,coal,.79)
    }else sash(f,u,2.98,1.245,2.025,grey,i===9?'l':'o')
    sash(f,u,6.371,1.142,1.671,i===8?grey:olive)
  }
  annaGrate(f,36.799,g(36.799)+1.118,.899,1.245)
  annaGrate(f,41.214,g(41.214)+.415,.69,1.157,true)
  const level=g(f.L)+7.157
  caseAt(f,x[11],level-3.655,2.719,0x49674f,4,2.569)
  sash(f,x[12],level-3.171,1.298,2.332,slate,'o')
  caseAt(f,f.L-1.979,level,3.664,slate,6,2.419,.888)
  sash(f,x[11],level+.295,1.411,2.117,grey)
  for(const i of [11,12]){
    sash(f,x[i],level+3.905,1.291,2.066,0x757773,i===12?'o':'')
    sash(f,x[i],level+7.533,1.244,2.253,fog)
    sash(f,x[i],level+10.808,1.051,1.345,fog)
  }
  spout(f,48.76)
}
