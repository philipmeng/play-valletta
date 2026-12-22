import * as T from 'three'
import {annaFrame,annaDoor,annaPipe,annaRail,annaGrate,annaWire,annaUnit} from './annaStreet.js'
import {gallery,sash,ledge,metal,pots} from './ursulaCentral.js'
import {glass,surface} from './storefront.js'
import {plant} from './forni.js'

// North Street below Republic, the turn on Steps Street and the houses
// between St Joseph and the French Curtain. Distances follow each wall,
// including both short returns on the dogleg. See planning/il-fossa.md.
const west=261426829,green=261426831,flats=261426804,east=1335597174,row=261426845
const iron=0x2b302f,teak=0x775336,pine=0x1e4a38,moss=0x678070,coal=0x45494b
const bone=0xdfd7c4,ochre=0xb28e54,blue=0x465f73,oxide=0x7c433a,ash=0x8b8c84
const S=[-1,1],stone='stone',pale='light'
const register=new Map()
function house(id,e,roofs,doors){
  const cuts=doors.map(([centre,colour,width=1.218,round=0,depth=.526])=>
    ({centre,width,colour,depth,height:width>1.8?2.949:2.67+round*.64,round}))
  register.set(id+'-'+e,{roofs,cuts})
}
// Runs count the cells in the DSM strip, including the very narrow returns.
house(west,1,[[2,-13.62],[4,-17.48],[6,-16.53],[9,-17.85]],
  [[2.14,oxide,1.31,.44],[7.61,pine],[11.485,teak,1.101],[17.46,ash,1.51,.47],
   [22.32,blue],[28.51,pine,1.313,.539],[33.89,teak,1.681]])
house(green,5,[[2,-20.69],[4,-16.72]],[[2.37,moss,1.48],[7.28,teak,1.147],[12.714,ash,1.12],[15.868,teak,1.18,.4]])
house(flats,1,[[4,-12.9]],[])
house(green,1,[[2,-9.8],[5,-11.6]],[[3.118,ash],[11.4,teak,1.06],[17.315,moss,1.36,.38]])
house(green,2,[[1,-11.6]],[])
house(green,3,[[2,-19.04],[4,-22.03]],[[4.6,teak],[9.31,blue,1.131],[15.55,pine,1.59,.57]])
house(green,4,[[1,-22.03],[3,-17.94],[6,-20.69]],[[1.49,pine,1.045],[7.64,teak,1.306,.41],
  [12.79,oxide],[17.82,ash,1.429],[23.64,blue,1.334,.43]])
house(east,0,[[3,-20.31],[4,-17.11]],[[2.49,blue],[7.383,bone],[13.83,pine,1.147]])
house(east,1,[[1,-17.11]],[])
house(east,2,[[2,-17.11],[4,-13.12],[5,-10.7]],[[2.538,ash,1.427],[6.831,teak],[13.422,pine,1.204],[19.92,blue]])
house(row,0,[[2,-18.84],[3,-15.5],[6,-8.69],[8,-19.59],[10,-18.61]],
  [[2.296,blue],[6.41,pine,1.44,.5],[10.71,ash],[15.83,teak,1.46],[20.48,teak,1.684],
   [24.143,ash],[28.08,bone,1.655],[33.937,pine],[38.69,blue,1.376]])
house(row,1,[[5,-18.61]],[[3.7,pine,1.381],[10.857,teak,1.261,.421],[16.12,ash]])
house(row,2,[[2,-18.61],[3,-20.33],[6,-20.81],[8,-22.53],[10,-22.72]],
  [[2.038,teak],[6.88,blue],[10.684,pine,1.219],[14.815,bone,1.24],[21.073,teak,1.429,.519],
   [26.16,ash],[31.69,teak],[36.118,moss,1.368,.495],[40.24,bone]])
house(row,3,[[2,-22.72],[5,-18.84]],[[3.15,ash],[8.393,teak,1.424,.47],[14.82,pine],[18.12,blue,1.168]])

export function fossaCuts(id,edge){return register.get(id+'-'+edge)?.cuts}
export function fossaRoofs(id,edge,bays){
  const record=register.get(id+'-'+edge)
  if(!record)return
  for(const [j,b] of bays.entries()){
    const band=record.roofs.find(([end])=>end>j)
    if(band){b.roof=band[1];b.seed=1}
  }
}

function services(f,l,r,h){
  const a=f.grade(l)+h,b=f.grade(r)+h
  annaWire(f,[[l,a,.131],[l+(r-l)*.36,a*.64+b*.36-.217,.135],
    [l+(r-l)*.49,a*.51+b*.49-.228,.154],[r,b,.136]],.021,coal,15)
  f.bar(r-.55,b-.049,.127,.322,.215,.196,0xaba28a)
  annaWire(f,[[r-.4,b,.098],[r-.289,b-.134,.206],[r-.278,b-.489,.119],[r-.18,b-.786,.146]],.018,iron)
}
function laundry(f,x,y,d,width){
  for(const s of S)f.bar(x+s*width/2,y+.021,d/2,.034,.046,d+.037,iron)
  annaWire(f,[[x-width/2,y,d],[x,y-.156,d],[x+width/2,y,d]],.009,iron)
  const colours=[0x3d455c,0x222532,0x9a233b,0x23212c,0x735665,0xe2d4c6,0x333e58]
  for(let j=0;j<7;j++){
    const u=x+(j-3)*width/7.7,h=.486+.161*(j%3),v=y-.151+.014*(j-3)**2
    const g=new T.PlaneGeometry(width/7.21,h,7,5),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const t=.5-p.getY(i)/h
      p.setZ(i,.039*Math.sin(i*2.36)+t*t*(.056+.061*Math.cos(3*j)))
      p.setY(i,p.getY(i)+.022*t*Math.sin(i*4.7))
    }
    g.computeVertexNormals()
    f.solid(u,v-h/2,d,g,colours[j])
    f.bar(u+.091,v,d+.029,.025,.089,.028,0xb79052)
  }
}

// The panel and hinge light are both from Nguyen's photograph. Each
// sash is separate so a partly opened light casts its own moving shadow.
const panel=['fn-green',451,680,[332,314,391,322,392,388,329,385]]
const hinge=['fn-green',451,680,[335,147,386,159,391,266,342,253]]
const windowGlass=['fn-green',451,680,[272,177,296,149,298,270,272,280]]
function projecting(f,x,y,b,n,open){
  const h=2.467,d=.965,c=0x1e553e
  gallery(f,x,y,b,c,n,h,d)
  for(let i=0;i<n;i++){
    const u=x+b*((i+.5)/n-.5),w=b/n
    surface(f,panel,u,y+.103,d+.079,w-.129,.513)
    surface(f,windowGlass,u,y+.822,d+.094,w-.079,1.026)
    if(i===open){
      const angle=-.43
      const g=new T.PlaneGeometry(w-.048,1.11).rotateX(angle)
      f.solid(u,y+1.372,d+.343,g,0x3b5550)
      for(const s of S)f.bar(u+s*(w-.074)*.5,y+1.372,d+.344,.056,1.133,.057,c,0,angle)
      f.bar(u,y+.871,d+.579,w,.073,.071,c,0,angle)
    }else glass(f.w,f,u,y+.82,d+.109,w-.108,1.03)
  }
  const end=f.at(x-b/2-.053,.223),front=f.at(x-b/2-.053,d-.116)
  const face={solid(u,v,z,g,m){f.w.mesh(g,m,end[0]+u*(front[0]-end[0]),v,end[1]+u*(front[1]-end[1]),f.yaw-Math.PI/2)}}
  surface(face,hinge,.5,y+.794,0,.61,1.167)
  for(let j=0;j<=Math.floor(b/.112);j++)f.bar(x-b*.5+j*.112,y+h+.155,.55,.052,.042,1.323,0x786d5a,0,.087)
  f.box(x,y+h+.139,.574,b+.302,.038,1.409,'dark',0,.087)
}

function northReturn(f){
  const u=x=>f.L-x
  // VAL 874, looking down from Republic Street. Lower windows sit
  // below the corner's continuous storey bands as the ground falls.
  for(const [a,b,n] of [[7.02,3.189,5],[12.62,2.642,4]]){
    const x=u(a),y=-23.785
    projecting(f,x,y,b,n,a<10?2:1)
    if(a>10)laundry(f,x,y+2.032,1.526,2.327)
    pots(f,x+.19,f.grade(x)+.01,.383,.961)
  }
  const x=u(3.035),y=f.grade(x)
  sash(f,x,y+3.885,1.023,1.94,coal)
  annaRail(f,x,y+3.902,1.383,iron,.531)
  annaGrate(f,u(9.35),f.grade(u(9.35))+.69,.728,1.12,1)
  pots(f,u(9.44),f.grade(u(9.44))+.053,.299,.937)
  plant(f.w,f,u(17.06),.412,.667)
  plant(f.w,f,u(16.527),.388,.547)
  services(f,18.21,37.951,3.977)
}

function northLower(f){
  const {grade}=f
  for(const [x,y,c,b]of [[2.37,-30.48,moss,1.92],[7.43,-30.23,bone,2.2],[12.682,-28.174,ochre,2.417],[15.83,-27.981,teak,1.82]]){
    if(x>9)gallery(f,x,y,b,c,3,2.295)
    else{ sash(f,x,y+.02,1.066,2.125,c);metal(f,x,y,b,iron,.643) }
    sash(f,x,y+3.54,1.108,2.21,x<9?bone:teak)
    annaRail(f,x,y+3.492,b-.12,iron,.79)
    if(x>10)gallery(f,x,y+6.886,b-.084,teak,3,2.39)
    else sash(f,x,y+7.12,1.095,1.736,moss,'l')
  }
  for(const x of [4.856,9.809,14.273])annaGrate(f,x,grade(x)+.977,.857,1.139)
  laundry(f,12.685,-23.197,1.209,2.18)
  annaPipe(f,9.21,grade(9.21)+.226,11.29)
  annaUnit(f,5.27,-27.283)
  for(const x of [10.84,11.252,13.93,14.382,14.913])plant(f.w,f,x,.39,.566+.106*Math.sin(x*5))
  services(f,.31,17.05,3.53)
  northReturn(f)
}


// West side is mostly in shadow in VAL 874. Keep a narrow stack of
// side lights, pale boxes and iron lamp arms opposite the green rooms.
function westSide(f){
  const g=f.grade
  for(const [x,y,c,b,t]of [[2.156,-23.05,oxide,2.237,2],[7.101,-23.05,bone,2.081,1],
    [11.38,-25.39,teak,2.911,0],[17.48,-26.633,ash,2.063,1],[22.18,-26.633,blue,2.279,2],
    [28.42,-28.506,pine,2.397,1],[33.94,-28.506,ochre,2.517,0]]){
    if(t===1)gallery(f,x,y,b,c)
    else{ sash(f,x,y+.062,1.235,2.316,c,t===2?'d':'');metal(f,x,y,b,iron,.749,t===0) }
    if(t===0)gallery(f,x,y+3.739,b,c,3,2.487,.942)
    else sash(f,x,y+4.179,1.105,1.954,t===2?bone:c,t===1?'l':'')
    if(y+9.98<f.top(x))sash(f,x,y+7.8,1.067,1.605,c)
    if(y-g(x)>4.81)annaGrate(f,x+.088,g(x)+3.21,.841,.552)
  }
  for(const x of [4.69,9.299,14.482,19.874,25.3,31.24,36.179]){
    annaGrate(f,x,g(x)+1.12,.992,1.33,x<5?1:0)
    const y=f.top(x)
    sash(f,x,y-3.642,1.113,1.741,x>14?bone:ash,x>21?'l':'')
  }
  for(const x of [8.208,15.89,24.803,35.53])annaPipe(f,x,g(x)+.183,f.top(x)-g(x)-.751,ash)
  laundry(f,11.48,-19.651,1.39,2.68)
  pots(f,5.031,g(5.031)+.086,.364,.765)
  services(f,.14,15.824,3.757);services(f,15.824,37.064,3.47)
}

function stoneRail(f,x,y,w){
  // Pierced white stone railings closing the view in VAL 884.
  ledge(f,x,y-.061,w+.08,1.015)
  for(const s of S)f.box(x+s*(w-.142)/2,y+.481,.529,.154,.918,1.009,pale)
  for(let i=0;i<9;i++){
    const u=x+(i-4)*(w-.425)/8
    f.column(u,y+.332,.951,.068,.106,.431,pale,7)
    f.column(u,y+.697,.951,.096,.052,.304,pale,7)
  }
  for(const a of [.127,.863])f.box(x,y+a,.954,w+.094,.129,.228,pale)
}
function turn(f,id,e){
  const inward=e===2&&id===green||e===1&&id===east
  const upper=e===1&&id===green||e===2&&id===east
  const g=f.grade
  const data=inward?[1.295,4.216]:id===green?
    upper?[1.312,5.922,9.147,12.27,16.171,18.528]:[1.58,4.87,7.134,10.06,13.81,16.33]:
    upper?[1.368,4.697,7.871,11.069,13.92,16.943,19.92]:[1.397,4.161,7.602,10.71,13.963]
  // Three sections of wall at the turn, seams and service pipes are
  // deliberately exposed. No street-facing timber gallery spans this cut.
  for(const [j,x] of data.entries()){
    const y=g(x),top=f.top(x),c=[bone,teak,ash,blue][(j+e)%4]
    if(!f.cuts.some(a=>Math.abs(a.centre-x)<1.42)&&!inward)annaGrate(f,x,y+.84,.69,.927)
    if(inward){if(!j)annaGrate(f,x,y+3.5,.747,1.14);continue}
    const base=top-3.449
    for(let i=0; base-3.43*i>y+3.101;i++){
      if(i===1&&j%4===3||!i&&j===2)continue
      const a=base-3.43*i
      sash(f,x,a,i===1?.911:1.047,i===1?1.589:1.839,c,(j+i)%3===1?'l':'')
    }
  }
  if(upper&&id===green){
    gallery(f,3.133,-20.432,2.98,bone,4,2.486,.848)
    laundry(f,13.91,-21.728,1.129,1.868)
  }
  if(!upper&&!inward){
    const x=id===east?11.12:5.67
    laundry(f,x,g(x)+5.124,1.355,1.962)
    if(id===east){
      plant(f.w,f,9.31,.437,.724);plant(f.w,f,9.862,.398,.627)
      f.box(11.227,-27.164,.813,2.088,.052,1.985,0xb0a88d,0,.605)
      for(const s of S)f.bar(11.227+s,-27.592,.806,.032,.034,1.537,iron,0,.087)
    }
  }
  if(!inward){
    for(const x of [f.L*(id===east?.389:.315),f.L-.715])annaPipe(f,x,g(x)+.199,f.top(x)-g(x)-.416,ash)
    const a=f.L*.33
    annaWire(f,[[.202,g(.202)+4.115,.108],[a-.168,g(a)+4.158,.124],
      [a,g(a)+5.115,.139],[a+.291,g(a)+6.283,.144],[f.L-.114,g(f.L)+5.626,.101]],.021,iron,21)
    if(id===east)annaUnit(f,f.L*.722,g(f.L*.722)+6.86)
  }
  services(f,.148,f.L-.162,3.079)
}

// Across the French Curtain, read the row left-to-right in the 2012
// photograph. The roof survey places the tall apartment core further
// back from this elevation, facing St Joseph Street.
const curtain=q=>['fn-curtain',1140,757,q]
const curtainLights=[curtain([188,293,198,293,198,322,188,323]),
  curtain([415,392,427,391,427,419,415,419]),curtain([720,365,742,364,742,393,720,393]),
  curtain([799,365,837,364,837,396,799,396]),curtain([936,373,954,373,954,415,936,415])]
function fountainRow(f){
  const stations=[
    // distance, number of exposed floors, projecting balcony floors, paint
    [1.841,4,12,teak],[4.879,4,0,bone],[6.906,4,15,teak],
    [9.238,3,0,ash],[10.963,3,7,ochre],[12.398,3,0,ash],
    [14.966,3,6,bone],[18.171,3,0,ash],[21.114,3,6,bone],[22.886,2,0,ash],
    [26.383,3,7,teak],[30.502,3,7,teak],[34.109,3,0,bone],[36.333,3,7,bone],[40.292,3,0,bone]
  ]
  for(const [j,[x,n,bal,c]]of stations.entries()){
    const top=f.top(x),step=(top-f.grade(x)-3.11)/n
    if(!f.cuts.some(a=>Math.abs(a.centre-x)<1.42))annaGrate(f,x,f.grade(x)+.791,.895,1.472)
    for(let i=0;i<n;i++){
      const y=top-(n-i)*step-.006,open=bal&(1<<i),h=open?2.236:1.639,b=open?1.185:1.023
      sash(f,x,y+(open?0:.524),b,h,c)
      surface(f,curtainLights[j%5],x,y+(open?.155:.63),.219,b-.16,h-.226)
      glass(f.w,f,x,y+(open?.168:.644),.224,b-.186,h-.264)
      if(open){
        const wide=j===11||j===13
        annaRail(f,x,y-.055,wide?2.784:1.79,i===1&&j>4?bone:iron,wide?.871:.724)
        if(i===1&&(j===6||j===8)){
          f.box(x-.431,y+.942,.979,.808,.887,.051,0xe5e0d8,0,-.136)
          f.box(x-.431,y+1.416,.868,.808,.055,.256,bone)
        }
      }
    }
  }
  for(const x of [3.257,8.165,12.979,24.33,32.903,41.842]){
    const h=f.top(x)-f.grade(x)
    annaPipe(f,x,f.grade(x)+.052,h+.198,ash)
    if(x>8&&x<26){
      f.column(x,f.top(x)+.871,-.882,.279,.279,.885,ash,13)
      f.column(x,f.top(x)+1.32,-.882,.298,.298,.073,coal,13)
    }
  }
  for(const x of [1.472,6.21,20.483,31.47,39.343]){
    const h=f.top(x)
    f.column(x,h+1.682,-1.628,.018,.025,4.186,iron,6)
    for(const b of [.68,1.254])f.bar(x,h+2.5+b*.75,-1.628,b,.023,.024,iron)
  }
  services(f,1.116,22.836,3.14);services(f,22.836,42.032,3.14)
}

function josephRow(f,id,e){
  const court=id===row&&e===0,flat=id===flats
  if(flat){
    for(const x of [2.216,6.119,12.074,16.254]){
      for(let j=0;j<5;j++){
        const y=-31.213+3.682*j
        sash(f,x,y,1.094,1.893,j%2?bone:ochre,j%3===0?'l':'')
        if(x<3||x>15)annaRail(f,x,y-.057,1.542,iron,.295)
      }
    }
    for(const x of [4.293,9.124,14.042])f.box(x,-24.022,.086,.452,22.291,.234,pale)
    for(const y of [-24.695,-14.396])ledge(f,f.L/2,y,f.L,.362)
    return
  }
  const stations=court?[2.296,4.38,6.41,8.079,10.71,13.491,15.83,18.22,20.48,22.382,24.143,26.31,28.08,31.081,33.937,36.534,38.69,40.835]:
    id===green?[1.49,4.931,7.64,10.016,12.79,15.34,17.82,20.637,23.64]:
    e===1?[1.561,3.7,6.463,8.678,10.857,13.656,16.12,18.029]:[1.474,3.15,5.687,8.393,11.501,14.82,18.12]
  for(const [j,x]of stations.entries()){
    const y=f.grade(x),top=f.top(x),stair=court&&Math.abs(x-28.08)<.1
    const c=[bone,teak,ash,blue,ochre,moss][(e+2*j+Math.floor(x/7))%6]
    if(!f.cuts.some(a=>Math.abs(a.centre-x)<1.38))annaGrate(f,x,y+.971,.889,1.372,j%3===0)
    const count=Math.round((top-y-3.29)/3.572),pitch=(top-y-3.429)/count
    for(let i=0;i<count;i++){
      const v=top-pitch*(count-i)-.058
      if(stair||i===0&&j%4===2||j===4&&i===1){
        sash(f,x,v+.102,1.183,2.149,c)
        if(stair)stoneRail(f,x,v,2.393)
        else metal(f,x,v,1.883,iron,.681,j===2)
      }else if(j%5===0&&i===1&&id!==row)gallery(f,x,v,2.05,c,3,2.24)
      else sash(f,x,v+.517,.984,1.613,c,(i+j)%4===0?'l':'')
    }
  }
  for(const x of [4.921,f.L*.722])annaPipe(f,x,f.grade(x)+.104,f.top(x)-f.grade(x)-.36,ash)
  if(court){
    surface(f,['an-joseph',651,868,[264,539,544,532,575,641,249,647]],.91,f.grade(.91)+2.781,.225,1.162,.424)
    for(const x of [12.814,25.471])f.box(x,-21.592,.132,.416,25.692,.248,pale)
  }
  services(f,.143,f.L-.19,3.116)
}

export function fossaFront(w,face,id,e,bays){
  const plan=register.get(id+'-'+e)
  if(!plan)return false
  const f=annaFrame(w,face),step=bays[0].width
  f.cuts=plan.cuts
  f.top=x=>bays[Math.min(bays.length-1,Math.floor(x/step))].roof
  let l=0
  for(const [end,roof]of plan.roofs){
    const r=end*step
    ledge(f,(l+r)/2,roof-.115,r-l,.359)
    f.box((l+r)/2,roof+.196,.026,r-l,.421,.187,stone)
    f.box((l+r)/2,roof+.446,.058,r-l,.095,.262,pale)
    l=r
  }
  for(const cut of plan.cuts)annaDoor(f,cut,cut.colour,cut.round)
  if(id===west)westSide(f)
  else if(id===green&&e===5)northLower(f)
  else if(id===east||id===green&&e<4)turn(f,id,e)
  else if(id===row&&e===2)fountainRow(f)
  else josephRow(f,id,e)
  f.finish()
  return true
}
