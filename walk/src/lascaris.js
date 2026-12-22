// Xatt Lascaris. Local u follows the OSM way. Positive d faces away from
// the wall. The two separated bastion footprints share the same way ID.
import {harbourMaster,lascarisPier,lascarisShoulder} from './harbourMasterPlan.js'
import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc,crown,pediment,pier} from './merchantsStone.js'
import {annaDoor,annaWire,annaPipe} from './annaStreet.js'
import {gallery} from './ursulaCentral.js'

const wharf=349698655,annex=332247566,customs=139518728,bastion=400118215,upper=400118206
const stone='stone',light='light',old='dark',pine=0x1c3932,deep=0x111c1d,iron=0x202627
const grey=0x596261,bronze=0x817158,slate=0x606765,red=0x713f35,sand=0xd3b888
const S=[-1,1],pi=Math.PI
const gateway=q=>['lx-custom',500,608,q],entry=q=>['lx-entry',500,333,q]
const detail=q=>['lx-portal',500,750,q],annexPhoto=q=>['lx-annex',500,333,q]
const plans=new Map()
const southern=(id,edge,L)=>id===bastion&&Math.abs(L-[11.122,24.706,0,7.981,28.532][edge])<.075
const register=(id,e,items=[])=>plans.set(id*100+e,items.map(([centre,width,depth,height,r=0,kind='service'])=>
  ({centre,width,depth,height,r,kind})))
const range=(n,a,b)=>Array.from({length:n},(_,j)=>a+(b-a)*j/Math.max(n-1,1))
const west=[4.79,9.065,13.34],arcade=[9.94,16.12,22.30]
const depotAxis=range(5,3.69,24.646)
register(customs,0,west.map(x=>[x,1.49,.835,2.265,.297]))
register(customs,1,arcade.map((x,i)=>[x,3.35,i===1?2.244:1.16,6.22,1.63,'sea']))
register(customs,2)
register(customs,3,[[16.965,2.694,1.36,5.92,1.324,'dwana']])
register(annex,1,depotAxis.slice(1,4).map(x=>[x,2.254,.864,4.239,0,'annex']))
register(annex,3,[[13.985,2.323,1.022,4.345,0,'annex']])
register(wharf,0,[[6.28,3.134,.578,4.214,1.48],[14.2,3.314,.607,4.355,1.49]])
register(wharf,1,[[4.48,2.615,.67,3.999,1.2]])
register(wharf,2,[[4.28,3.02,.765,4.37,1.38]])
register(wharf,3,[[3.17,3.113,.85,4.63,1.472],[10.85,3.482,.993,4.82,1.639],
 [18.33,3.1,.773,4.54,1.488],[26.5,4.353,.65,3.596,0,'plant']])
register(wharf,4,[[3.4,2.748,.755,4.57,1.32],[9.45,3.42,.992,4.99,1.62],
 [16.08,3.43,.918,4.99,1.62],[22.7,3.13,.846,4.85,1.46],[30.4,3.518,.988,5.237,1.739],
 [38.103,3.638,.866,5.239,1.758],[45.37,3.642,.93,5.226,1.745],[51.64,1.3,.639,3.198]])
register(wharf,5,[[3.63,3.323,.856,5.145,1.574],[10.11,2.72,.67,4.72,1.31],
 [15.112,1.657,.711,3.81],[21.516,3.119,1.781,3.716,0,'display'],[26.714,1.408,.632,3.712]])
register(wharf,6,[[2.352,1.658,.807,3.385],[7.162,1.746,.736,3.385],[12.1,2.384,.825,3.26],
 [16.242,1.18,.745,3.248],[23.547,8.59,6.148,4.23,0,'lift'],[30.624,1.288,.684,3.124]])

export function lascarisCuts(id,edge,L){
  if(![wharf,annex,customs,bastion,upper].includes(id))return
  return plans.get(id*100+edge)??[]
}
export function lascarisRoofs(id,e,bays,L){
  if(![wharf,annex,customs,bastion,upper].includes(id))return
  const quay=southern(id,e,L??bays.reduce((a,b)=>a+b.width,0))
  for(const b of bays){
    if(id===customs)b.roof=-31.092
    else if(id===annex)b.roof=-38.032
    else if(id===bastion)b.roof=quay?-18.875:e===11||e===0||e===10||e===1||e===3?-18.875:-18.468
    else if(id===upper)b.roof=[-14.06,-14.06,-17.46,-18.875,-18.875,-18.875,-18.875,-18.875,-16.04,-14.06][e]
    else if(e<=6)b.roof=[-36.54,-36.54,-34.89,-34.89,-34.635,b.centre<12.71?-34.635:-29.007,b.centre<17.16?-30.682:-34.468][e]
    else if(e<=10)b.roof=-34.468
    else b.roof=e===11&&b.centre<6?-30.682:-36.54
  }
}

function rail(f,x,y,b,h,z,c=iron,count=Math.ceil(b/.16)){
  for(const u of range(count+1,x-b*.5,x+b*.5))f.bar(u,y+h*.5,z,.027,h,.027,c)
  for(const dy of [.043,h-.093,h])f.bar(x,y+dy,z,b+.063,.043,.046,c)
}
function transom(f,x,y,b,r,d,c,n=11){
  f.solid(x,y,d,new T.CircleGeometry(1,22,0,pi).scale(b*.5,r,1),deep)
  for(let i=1;i<n;i++){
    const a=pi*i/n,dx=Math.cos(a)*b/2,dy=Math.sin(a)*r
    f.bar(x+dx/2,y+dy*.5,d+.018,Math.hypot(dx,dy),.023,.026,c,Math.atan2(dy,dx))
  }
  f.bar(x,y,d+.018,b,.083,.065,c)
}
// Shoulders above an elliptical opening. Extruding the whole return lets
// the reveals read correctly when viewed obliquely from either pavement.
function vault(f,x,y,d,b,h,r,t,c=old){
  const shape=new T.Shape()
  shape.moveTo(-b/2,h+.038)
  for(let j=0;j<=22;j++){
    const a=pi*(1-j/22)
    shape.lineTo(b/2*Math.cos(a),h-r+r*Math.sin(a))
  }
  shape.lineTo(b/2,h+.038);shape.closePath()
  f.solid(x,y,d-t,new T.ExtrudeGeometry(shape,{depth:t,bevelEnabled:false}),c)
}
function flag(f,x,y,d){
  f.column(x,y+1.846,d,.034,.049,3.95,grey,7)
  f.ball(x,y+3.845,d,.072,.085,.072,bronze)
  for(const s of S){
    const g=new T.PlaneGeometry(.831,1.08,7,4),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const u=p.getX(i)+.4155+(s>0?.831:0),v=p.getY(i)
      p.setXYZ(i,u,3.196+v-u*.19+Math.sin(u*5+v)*.073,.182*Math.sin(5*u+v*.46))
    }
    g.computeVertexNormals()
    f.solid(x,y,d,g,s>0?0xb72427:0xedeae4)
  }
}
function blocks(f,x,y,b,h,d,m=stone,n=11){
  f.box(x,y+h/2,d*.339,b-.069,h,d*.756,m)
  for(let j=0;j<n;j++)f.box(x,y+(j+.5)*h/n,d*.616,b,h/n-.018,d*.836,m)
  for(const [a,t,k]of [[.128,.256,.18],[.311,.102,.231],[h-.227,.144,.148],[h-.088,.11,.236],[h-.022,.048,.34]])
    f.box(x,y+a,d*.613,b+k,t,d*1.146+k*.44,light)
}
function stoneRail(f,x,y,b,d,n=15){
  const g=new T.LatheGeometry([[.059,0],[.067,.098],[.102,.245],[.11,.353],[.044,.53],[.047,.605],[.089,.68],[.083,.754]].map(a=>new T.Vector2(...a)),7)
  for(const a of range(n,x-b/2+.36,x+b/2-.36))f.solid(a,y+.061,d,g.clone(),light)
  for(const s of S)f.box(x+s*(b/2-.128),y+.46,d,.266,.897,.312,light)
  for(const h of [.076,.884])f.box(x,y+h,d,b+.088,.156,.334,light)
}
function upperLight(f,x,y,b,h,opt={}){
  const {arched=false,closed=false,shade=false,offset:z=0,point=true}=opt
  f.box(x,y+h/2,.088+z,b+.312,h+.164,.134,stone)
  f.bar(x,y+h/2,.176+z,b+.016,h,.078,deep)
  surface(f,entry([266,78,292,78,292,117,266,117]),x,y+.045,.22+z,b-.075,h-.066)
  glass(f.w,f,x,y+.055,.232+z,b-.113,h-.185)
  for(const s of S){
    f.box(x+s*(b*.5+.06),y+h/2,.198+z,.116,h+.13,.172,light)
    f.bar(x+s*(b*.5-.04),y+h/2,.233+z,.063,h,.069,pine)
    if(closed||shade){
      const u=x+s*(closed?.25:.742)*b
      f.bar(u,y+h/2,.299+z,b*.479,h,.094,pine)
      f.bar(u,y+h/2,.351+z,b*.4,h-.16,.037,deep)
      for(let i=1;i<=17;i++)f.bar(u,y+.039+i*(h-.069)/18,.37+z,b*.403,.032,.037,0x304940)
    }
  }
  f.bar(x,y+h/2,.25+z,.05,h,.045,pine)
  for(const a of [.04,.769,.996])f.bar(x,y+h*a,.251+z,b,.065,.051,pine)
  f.box(x,y-.082,.199+z,b+.461,.144,.38,light)
  if(arched)pediment(f,x,y+h+.3,b+.589,.565,point,.233+z)
  else f.box(x,y+h+.115,.165+z,b+.371,.18,.287,stone)
}
function bars(f,x,y,b,h,d=.149){
  f.box(x,y+h/2,d*.47,b+.404,h+.397,d*.93,old)
  f.bar(x,y+h/2,d+.026,b,h,.088,deep)
  surface(f,annexPhoto([312,161,337,158,337,213,312,216]),x,y,d+.074,b,h)
  for(const s of S)f.box(x+s*(b/2+.076),y+h*.5,d*.683,.151,h+.24,d+.027,stone)
  f.box(x,y-.092,d*.93,b+.404,.192,.283,light)
  f.box(x,y+h+.106,d*.93,b+.361,.183,.235,stone)
  rail(f,x,y,b-.086,h,d+.109,iron,Math.round(b/.178))
  for(const yy of [.22,.66])f.bar(x,y+h*yy,d+.116,b,.044,.037,grey)
}
// The figure is projected over a contoured shell in several horizontal
// sections. Width follows the mitre, robe, hand and the lion separately.
function publius(f){
  const y=f.grade(0),w=f.w,[x,z]=f.at(0),yaw=-2.17
  const point=(a,b)=>[x+a*Math.cos(yaw)+b*Math.sin(yaw),z-a*Math.sin(yaw)+b*Math.cos(yaw)]
  const column=(v,d,r1,r2,h,m)=>{
    const [p,q]=point(0,d)
    w.cyl(p,y+v,q,r1,r2,h,m,10)
  }
  column(1.295,-.116,.495,.574,2.82,light)
  for(const [v,r,R,h]of [[.117,.614,.619,.228],[2.602,.647,.537,.235],[2.731,.668,.654,.081],
    [2.942,.37,.594,.342],[3.224,.467,.368,.226],[3.403,.51,.43,.107],[3.507,.461,.468,.116]])
    column(v,.008,r,R,h,v<2.7?stone:light)
  function shell(rows,t,d){
    const N=14,p=[],uv=[],ix=[]
    for(const [i,[v,a,b]]of rows.entries())for(let j=0;j<=N;j++){
      const u=j/N,face=a+(b-a)*u,wid=(b-a)*.00283
      const ring=Math.sin(pi*u)
      p.push((face-274)*.00579,(508-v)*.00579,d+ring*wid*t)
      uv.push(face/500,1-v/755)
      if(i&&j){const n=p.length/3-1;ix.push(n-N-2,n-1,n,n,n-N-1,n-N-2)}
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix)
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals()
    const [p0,q0]=point(0,.134)
    w.mesh(geo,'lx-publius',p0,y+3.572,q0,yaw)
  }
  shell([[81,279,285],[94,261,296],[114,248,297],[137,246,293],[165,245,289],[178,226,309],[193,213,324],
   [224,201,347],[264,179,355],[297,169,351],[314,182,348],[357,192,341],[415,203,332],[454,207,345],[486,203,349],[508,199,337]],.91,.001)
  shell([[287,175,185],[293,165,192],[302,151,190],[309,145,173],[314,141,145]],.59,.092)
  for(const [v,r,R,h]of [[.676,.302,.346,1.334],[1.641,.216,.282,.662],[2.068,.109,.148,.393],[2.306,.036,.117,.322]])
    column(3.573+v,.11,r,R,h,old)
}

function streetPortal(f,o){
  const {centre:x,width:b,height:h,depth:d,r}=o,y=f.grade(x),s=y+h-r
  vault(f,x,y,.113,b,h,r,d+.112,old)
  f.box(x,y+.051,-d/2,b,.133,d+.124,'paving')
  f.bar(x,y+(h-r)/2,-d+.028,b,h-r,.053,pine)
  f.solid(x,s,-d+.057,new T.CircleGeometry(1,22,0,pi).scale(b/2,r,1),pine)
  // Vincentz's front-on view for the door. Only sample timber above the
  // little gate so its silhouette stays in front when seen in profile.
  surface(f,detail([175,237,321,237,321,451,175,451]),x,y+.041,.065-d,b,h-.046,null,r)
  f.bar(x,y+(h-r)/2,-d+.089,.024,h-r,.033,deep)
  f.bar(x,s,-d+.112,b,.135,.125,pine)
  arc(f,x,s,.16,b,r,.589,.367,stone,23)
  for(let j=0;j<13;j++){
    const a=(j+.5)*pi/13
    f.bar(x+1.633*Math.cos(a),s+1.613*Math.sin(a),.356,.581,.016,.025,0x806b52,a)
  }
  for(const side of S){
    const u=x+side*2.357
    blocks(f,u,y,1.026,6.849,.371,stone,10)
    f.box(u,y+.427,.145,1.277,.858,.503,light)
    f.box(u,y+.932,.152,1.383,.15,.539,stone)
    f.box(u,y+2.341,.428,.898,.374,.119,light)
    const plaque=side===1?[370,422,409,421,410,439,369,440]:[88,421,131,421,131,439,88,439]
    surface(f,detail(plaque),u,y+2.181,.498,.811,.314)
    f.box(x+side*(b/2+.292),y+(h-r)/2,.166,.568,h-r,.298,stone)
    f.box(x+side*(b/2+.256),s,.201,.571,.13,.384,light)
  }
  // The low street gate is set independently in front of the door. Sample
  // the two heraldic crosses at the gate itself.
  surface(f,detail([174,450,321,450,321,561,174,561]),x,y+.044,-.794,b-.055,1.901)
  rail(f,x,y+.076,b-.05,1.607,-.74,iron,16)
  for(const s of S)annaWire(f,[[x,y+1.92,-.688],[x+s*.278,y+1.891,-.694],[x+s*.717,y+1.74,-.694],[x+s*1.296,y+1.731,-.694]],.024,iron,10)
  f.box(x,y+6.82,.217,6.166,.327,.513,light)
  f.box(x,-38.231,.467,6.476,.43,1.131,stone)
  f.box(x,-37.999,.494,6.606,.118,1.189,light)
  stoneRail(f,x,-37.949,6.25,.929,22)
  for(const s of S)f.box(x+s*3.036,-37.505,.496,.191,.908,.729,light)
  f.box(x,-38.593,.659,.341,.17,.221,grey)
  f.bar(x,-38.681,.678,.303,.036,.19,0xd7d9c4)
}
function portico(f,o,i){
  const {centre:x,width:b,height:h,depth:d,r}=o,y=f.grade(x),s=y+h-r
  vault(f,x,y,.225,b,h,r,d+.242,old)
  f.box(x,y+.05,-d/2,b,.122,d+.124,'paving')
  arc(f,x,s,.21,b,r,.353,.401,stone)
  for(const k of S){
    f.box(x+k*(b/2+.18),y+(h-r)/2,.168,.353,h-r,.32,stone)
    f.box(x+k*(b/2+.161),s,.243,.455,.168,.437,light)
  }
  if(i!==1){
    f.bar(x,y+(h-r)/2,.127-d,b,h-r,.089,pine)
    f.box(x,y+1.583,-.887,b,3.082,.401,old)
    f.box(x,y+3.137,-.733,b,.18,.436,light)
    rail(f,x,y+3.21,b,1.231,-.602)
    transom(f,x,s,b,r,.24-d,grey,7)
    return
  }
  f.bar(x,y+(h-r)/2,.069-d,b,h-r,.13,0x141a18)
  transom(f,x,s,b,r,-.437,slate,15)
  for(const k of [.21,.64,.821])arc(f,x,s,-.352,b*k,r*k,.039,.068,grey)
  f.bar(x,s-.116,-.36,b,.229,.231,0x366058)
  const clock=new T.CylinderGeometry(.308,.313,.159,26).rotateX(pi/2)
  f.solid(x,s+1.153,-.171,clock,iron)
  f.solid(x,s+1.153,-.081,new T.CircleGeometry(.254,26),0xf8f3df)
  for(let j=0;j<12;j++){
    const a=j*pi/6
    f.bar(x+.218*Math.cos(a),s+1.153+.218*Math.sin(a),-.065,.041,.017,.016,iron,a)
  }
  f.bar(x+.065,s+1.204,-.049,.209,.028,.027,deep,.686)
  f.bar(x-.074,s+1.117,-.046,.163,.028,.032,deep,.417)
  // The central wrought iron screen, including the opposed scrolls.
  const z=-1.294,base=y+.094
  for(const k of S){
    for(let j=0;j<4;j++){
      const u=x+k*(.191+j*.406),h=j===3?2.882:2.479
      f.bar(u,base+h/2,z,.042,h,.044,slate)
      const pts=range(22,0,pi*2.41).map(t=>[u+k*(.164-Math.cos(t)*(.164-.016*t)),base+h+Math.sin(t)*(.218-.022*t),z])
      annaWire(f,pts,.021,slate,21)
    }
    for(const [offset,ky]of [[0,1],[.18,.554]])annaWire(f,[[x,base+3.91-offset,z],[x+k*.135,base+3.516-offset,z],[x+k*.563,base+3.241-offset,z],[x+k*1.278,base+3.309-offset,z],[x+k*1.436,base+3.163-offset,z],[x+k*1.26,base+3.07-offset,z],[x+k*1.216,base+3.161-offset*ky,z]],.023,slate,20)
  }
  f.bar(x,base+1.984,z,.048,3.977,.047,slate)
  for(const v of [.065,2.819])f.bar(x,base+v,z,b,.054,.046,slate)
}
function customHouse(f,e,doors){
  const L=f.L,m=L/2,top=-31.092,belt=-38.12,y=f.grade(m)
  crown(f,0,L,top,.461)
  for(const [v,h,d,c]of [[belt-.31,.219,.333,old],[belt-.144,.128,.393,light],[belt+.122,.318,.319,light],[top-.671,.252,.202,stone]])
    f.box(m,v,d*.417,L+.101,h,d,c)
  // Exposed plinth is notably darker than the upper storey.
  let left=0
  for(const o of [...doors,{centre:L,width:0}]){
    const right=o.centre-o.width/2,w=right-left
    if(w>.012){
      f.box((left+right)/2,(belt+y-.85)/2,.023,w,belt-y-.063,.042,old)
      f.box((left+right)/2,y+.305,.056,w,.844,.131,stone)
    }
    left=o.centre+o.width/2
  }
  for(const u of [.344,L-.344]){
    pier(f,u,belt+.134,6.091,.56,.31)
    f.box(u,belt-.544,.169,.765,.423,.401,light)
    f.box(u,belt-.813,.119,.69,.132,.317,stone)
  }
  if(e===3){
    streetPortal(f,doors[0])
    for(const s of S){
      for(const [j,v] of [7.437,10.831,14.205].entries()){
        const x=m+s*v
        upperLight(f,x,-36.92,1.424,3.001,{arched:true,point:j!==1})
        bars(f,x,-43.332,1.543,2.881)
        if(j!==1)bars(f,x,-45.104,.93,.648)
      }
      for(const v of [3.42,5.391])pier(f,m+s*v,belt+.15,6.017,.536,.197)
      const a=m+s*3.31,b=m+s*16.39
      for(let j=0;j<3;j++)annaWire(f,[[a,belt-.57-.067*j,.462],[a*.5+b*.5,belt-1.151-.175*j,.346],[b,belt-.5-.143*j,.462]],.017,iron,12)
    }
    upperLight(f,m,-37.901,1.774,3.722,{arched:true,point:false})
    surface(f,gateway([382,123,403,110,402,161,382,175]),m,-37.85,.31,1.602,3.571)
    f.bar(m,-35.39,.329,1.632,.097,.072,pine)
    return
  }
  if(e===1){
    for(const s of S){
      const x=m+s*12.949
      upperLight(f,x,-36.992,1.709,3.152,{arched:true,point:true,closed:s===1,shade:s===-1})
      rail(f,x,-36.886,2.365,.765,.453)
      bars(f,x,-43.137,1.762,2.211)
      for(const v of [.47,1.258])pier(f,m+s*(9.245+v),belt+.109,6.167,.452,.27)
    }
    for(let j=0;j<4;j++){
      const x=6.85+6.18*j
      for(const s of S)blocks(f,x+s*.419,-46.09,.688,6.986,.374,light)
      pier(f,x,belt+.209,5.85,.846,.487)
      f.box(x,belt-.488,.262,1.358,.5,.692,light)
    }
    for(const [i,x] of arcade.entries()){
      portico(f,doors[i],i)
      // High recessed lunettes. Columns and hood project forward of each
      // dark niche, whose arch remains behind the segmental pediment.
      const sy=-34.109
      f.solid(x,sy,.084,new T.CircleGeometry(1,21,0,pi).scale(2.098,1.634,1),old)
      f.box(x,sy-1.833,.046,4.196,3.679,.078,old)
      for(const s of S)f.box(x+s*2.226,sy-1.806,.177,.278,3.606,.298,light)
      arc(f,x,sy,.204,4.197,1.654,.291,.363,stone)
      upperLight(f,x,belt+.307,1.929,3.522,{arched:true,point:false,shade:true,offset:.088})
      stoneRail(f,x,belt+.223,4.327,.414,13)
    }
    flag(f,m,top,-.435)
    return
  }
  for(const [i,x]of (e===0?west:range(3,4.34,L-4.34)).entries()){
    upperLight(f,x,-36.965,1.586,3.081,{arched:true,point:i!==1,shade:i===2&&e===0})
    bars(f,x,-42.665,1.406,2.194)
    if(i!==1)rail(f,x,-36.933,1.69,.636,.379,iron,9)
    if(e===0)annaDoor(f,doors[i],pine,doors[i].r,true)
    else bars(f,x,-45.058,1.093,.827)
  }
  if(e===0){
    gallery(f,m,-37.607,5.276,0x1e332e,6,2.715,1.097)
    for(let i=0;i<4;i++)f.box(m+(i-1.5)*1.609,-38.234,.576,.324,.183,.897,light)
    for(let i=0;i<18;i++)f.bar(m+(i-8.5)*.304,-34.964,1.197,.122,.105,.152,0x23342c)
    f.box(m,-34.825,.628,5.738,.19,1.415,0x283632)
    publius(f)
  }
}
function annexe(f,e,doors){
  const m=f.L/2,side=e%2===0,base=-46.106
  crown(f,0,f.L,-38.032,.491)
  f.box(m,-38.71,.097,f.L+.095,.211,.267,light)
  for(const [j,x]of (side?[m]:e===1?depotAxis:range(5,3.585,f.L-3.585)).entries()){
    const door=doors.find(o=>Math.abs(o.centre-x)<.08)
    if(door){
      const {depth:d,width:b,height:h}=door,y=f.grade(x)
      f.box(x,y+.059,-d*.5,b,.15,d+.1,'paving')
      f.bar(x,y+h*.5,.03-d,b,h,.061,pine)
      surface(f,annexPhoto([234,170,257,168,257,227,234,231]),x,y+.111,.076-d,b-.048,h-.157)
      rail(f,x,y+.126,b-.15,h-.226,.107-d,iron,13)
      f.bar(x,y+h*.5,.118-d,.089,h,.067,deep)
      f.bar(x,y+h*.76,.119-d,b,.088,.074,pine)
    }else bars(f,x,-44.996,2.257,3.113)
    const b=2.802,r=1.362,sy=-41.536
    f.box(x,sy-.199,.107,b+.37,.373,.245,stone)
    transom(f,x,sy,b,r,.128,bronze)
    surface(f,annexPhoto([309,124,339,120,339,143,309,146]),x,sy,.152,b,r,null,r)
    arc(f,x,sy,.122,b,r,.277,.248,stone)
    for(const s of S)f.box(x+s*(b/2+.043),-43.918,.115,.262,4.589,.254,stone)
    if(!side&&j<4)for(const s of S)blocks(f,x+2.619+s*.435,base,.668,6.792,.247,stone,9)
    if(!side&&j%2===0)f.bar(x,-39.041,.158,.627,.173,.118,deep)
  }
  for(const s of S){
    blocks(f,m+s*(m-.506),base,.864,6.792,.264,stone,9)
    if(side)blocks(f,m+s*2.571,base,.742,6.792,.223,stone,9)
  }
}

// Auxiliary frames for the free-standing clock-fronted office and the
// tunnel arch, neither of which follows a whole edge of the bastion.
function line(w,[x,z],[u,v]){
  const L=Math.hypot(u-x,v-z),tx=(u-x)/L,tz=(v-z)/L,yaw=-Math.atan2(tz,tx)
  const at=(a,d=0)=>[x+a*tx-d*tz,z+a*tz+d*tx]
  function box(a,y,d,b,h,t,c,roll=0,pitch=0){const [i,j]=at(a,d);w.box(i,y,j,b,h,t,c,yaw,roll,pitch)}
  const solid=(a,y,d,g,c)=>{const [i,j]=at(a,d);w.mesh(g,c,i,y,j,yaw)}
  return {L,yaw,at,solid,w,tx,tz,grade:a=>w.ground(...at(a)),box,bar:box}
}
function pierhead(w,piece){
  const y=-46.301,H=10.738
  for(let i=0;i<4;i++){
    const a=harbourMaster[i],b=harbourMaster[(i+1)%4],f=line(w,a,b),m=f.L/2
    if(piece)f.bar=(x,y,z,b,h,t,c,r=0)=>piece(f,x,y,z,b,h,t,c,Math.min(b,h)<.066,r)
    w.fence(...a,...b,.226)
    w.colliders.at(-1).lascarisPier=true
    const plaque=i===0||i===3
    const points=i%2===0?range(5,2.381,f.L-2.382):[m]
    const front=plaque?points[i===0?1:0]:null,door=1.878
    crown(f,0,f.L,y+H,.464)
    f.box(m,y+H-.744,.05,f.L,.46,.139,stone)
    f.box(m,y+4.582,.109,f.L,.204,.23,light)
    f.box(m,y+4.756,.139,f.L,.147,.319,stone)
    for(const [l,r]of plaque?[[0,front-door/2],[front+door/2,f.L]]:[[0,f.L]]){
      f.box((l+r)/2,y+H/2-.52,-.503,r-l,H+1.04,1.031,stone)
      f.box((l+r)/2,y+.29,.061,r-l,.649,.162,old)
      for(let j=1;j<=21;j++)f.bar((l+r)/2,y+.281+j*.451,.025,r-l,.026,.027,0x937653)
    }
    for(const u of points){
      const middle=u===front
      if(middle){
        const spring=y+2.67
        f.box(u,y+(H+3.642)/2,-.476,door,H-3.642,1,stone)
        vault(f,u,y,.081,door,3.651,.981,1.164,stone)
        f.bar(u,y+1.335,-.878,door,2.67,.142,pine)
        f.box(u,y+.033,-.431,door,.145,.958,'paving')
        transom(f,u,spring,door,.963,-.801,grey,7)
        for(const s of S){
          f.box(u+s*1.282,y+2.269,.153,.478,4.535,.289,light)
          f.box(u+s*1.291,y+.394,.242,.584,.779,.432,stone)
          f.box(u+s*1.259,spring,.208,.613,.198,.399,light)
          f.bar(u+s*.419,y+1.345,-.777,.689,2.401,.061,0x21362e)
          f.bar(u+s*.419,y+1.531,-.734,.649,.026,.024,grey)
        }
        arc(f,u,spring,.195,door,.98,.264,.381,light)
      }else{
        bars(f,u,y+1.383,.952,1.504)
        f.box(u,y+3.041,.147,1.234,.19,.281,light)
      }
      const v=y+4.993,h=3.387,wide=1.54
      f.bar(u,v+h/2,.123,wide,h,.111,pine)
      for(const s of S){
        f.bar(u+s*.356,v+h*.537,.183,.677,h*.761,.057,0x70807b)
        f.bar(u+s*.361,v+h*.128,.196,.674,.624,.084,pine)
        f.box(u+s*(wide/2+.126),v+h/2,.133,.201,h,.258,light)
      }
      for(const j of [-1,0,1])f.bar(u+j*.517,v+h*.59,.221,.04,h*.81,.034,pine)
      for(let j=0;j<5;j++)f.bar(u,v+h*(.2+j*.194),.22,wide,.053,.025,pine)
      transom(f,u,v+h,wide,.788,.119,grey,5)
      arc(f,u,v+h,.17,wide,.788,.172,.322,light)
      arc(f,u,v+h,.205,wide+.312,.957,.083,.441,stone)
      f.box(u,v-.113,.146,wide+.538,.159,.321,light)
      for(const s of [-1.12,-.382,.382,1.12]){
        f.box(u+s,y+4.56,.349,.241,.158,.731,light)
        f.box(u+s,y+4.349,.189,.223,.24,.408,stone)
      }
    }
    if(!plaque)continue
    // The round cartouche is blank in VAL 1600. No invented clock hands.
    const p=front,h=y+H
    f.box(p,h+1.395,-.293,3.338,2.868,1.047,stone)
    for(const s of S){
      f.box(p+s*1.722,h+1.31,-.111,.231,2.618,.617,light)
      f.box(p+s*1.834,h+.155,-.063,.663,.357,.677,light)
      f.box(p+s*1.772,h+2.819,-.049,.577,.31,.798,light)
    }
    pediment(f,p,h+2.91,3.457,.558,false,.308)
    f.solid(p,h+1.527,.275,new T.TorusGeometry(.776,.105,6,28),light)
    f.solid(p,h+1.527,.368,new T.TorusGeometry(.686,.043,6,28),stone)
    f.solid(p,h+1.526,.238,new T.CircleGeometry(.695,24),0xc9a477)
    for(const s of S){
      f.solid(p+.31*s,h-.326,.427,new T.TorusGeometry(.162,.047,6,12),old)
      f.box(p+.234*s,h-.58,.469,.174,.764,.18,stone,-s*.31)
    }
    f.solid(p,h-.422,.484,new T.OctahedronGeometry(.436,1).scale(.68,1.365,.34),0xac854f)
    f.solid(p,h+3.477,.134,new T.OctahedronGeometry(.344,1).scale(.82,1,.631),light)
  }
  const a=harbourMaster[0],b=harbourMaster[1],c=harbourMaster[2]
  const cx=(a[0]+c[0])/2,cz=(a[1]+c[1])/2
  w.box(cx,y+H-.097,cz,21.967,.208,8.187,stone,-Math.atan2(b[1]-a[1],b[0]-a[0]))
}
function lowerLift(f,o){
  const {centre:x,width:b,height:h,depth:d}=o,y=f.grade(x)
  f.box(x,y+.068,-d/2,b,.178,d+.112,'paving')
  f.box(x,y+h+.326,.093,b+.62,.679,.299,light)
  surface(f,entry([155,138,345,136,345,154,155,158]),x,y+h+.025,.251,b+.342,.562)
  // The square opening on the street precedes the stone barrel vault.
  vault(f,x,y,-.418,b,h,1.835,d-.401,old)
  for(const t of [-.46,-2.9,-5.93])arc(f,x,y+h-1.835,t,b-.146,1.779,.116,.283,old)
  f.bar(x,y+h/2,.072-d,b,h,.14,deep)
  surface(f,entry([165,159,338,156,338,246,165,254]),x,y+.15,.156-d,b-.043,h-.131,null,1.753)
  // Pacopac's dated view is on a short angled inner return. Its outer edge
  // stays well behind the street jamb, independent of the far portal.
  const a=f.at(x+b/2-.12,-.901),c=f.at(x+b/2-.71,-4.915)
  const wall=line(f.w,a,c)
  surface(wall,['lx-lift',500,375,[26,48,469,16,469,367,26,351]],wall.L/2,y+.081,.014,wall.L,2.364)
  for(const s of S){
    f.box(x+s*(b/2+.203),y+h/2,.077,.386,h,.168,light)
    f.box(x+s*(b/2+.23),y+.352,.118,.486,.698,.273,stone)
    f.bar(x+s*(b/2-.047),y+1.113,-d*.51,.106,2.191,d*.96,0x83735c)
  }
  for(let j=0;j<16;j++)f.bar(x+(j-7.5)*.52,y+h-.065,-.236,.132,.133,.418,0x554a3d)
  for(const u of [x-b/2-.537,x+b/2+.471])annaPipe(f,u,y+.063,h+1.233,grey)
}
function stores(f,e,doors,bays){
  let last=0
  for(const [i,b]of bays.entries()){
    if(b.roof===bays[i+1]?.roof)continue
    const r=(i+1)*f.L/bays.length
    if(e<=6)crown(f,last,r,b.roof,.396)
    else if(b.roof>f.grade((r+last)/2))f.box((last+r)/2,b.roof-.133,.083,r-last,.291,.259,old)
    last=r
  }
  if(e>=7)return
  for(const o of doors){
    const {centre:x,width:b,height:h,depth:d,r,kind}=o,y=f.grade(x)
    if(kind==='lift'){lowerLift(f,o);continue}
    if(kind==='display'){
      f.bar(x,y+h/2,.07-d,b,h,.13,0x342b22)
      for(const s of S){
        f.box(x+s*(b/2+.111),y+h/2,.079,.186,h,.227,light)
        f.bar(x+s*b*.322,y+1.676,.276-d,.075,3.26,.12,pine)
      }
      f.box(x,y+.063,-d*.441,b,.18,d+.023,'paving')
      for(const yy of [.812,1.13,1.479]){
        f.bar(x,y+yy,-1.232,b-.124,.061,.446,0xa69b87)
        for(let i=0;i<9;i++)f.bar(x+.293*(i-4),y+yy+.091,-1.191,.187,.118,.162,i%3===0?0xc69663:0xd4aa7a)
      }
      glass(f.w,f,x,y+.137,-1.005,b-.14,2.741)
      f.box(x,y+h+.296,.131,b+.55,.528,.282,light)
      f.bar(x,y+h-.266,-.44,b,.386,.42,0x2a3433)
      continue
    }
    if(kind==='plant'){
      f.bar(x,y+h/2,.053-d,b,h,.082,deep)
      for(let i=0;i<15;i++)f.bar(x,y+.161+i*.224,.129-d,b,.113,.113,0xc2ad85)
      for(const s of S)f.bar(x+b*.231*s,y+h/2,.154-d,.079,h,.136,0xad986e)
      continue
    }
    const shutter=e>=4&&e<=5&&b>2?red:e===6?pine:0x4a5148
    if(b<2.6){annaDoor(f,o,shutter,r,true);continue}
    const post=h-r
    vault(f,x,y,.08,b,h,r,d+.092,stone)
    f.box(x,y+.036,-d*.5,b,.147,d+.093,'paving')
    f.bar(x,y+post/2,.032-d,b,post,.078,shutter)
    for(const a of range(15,x-b*.477,x+b*.477))f.bar(a,y+post/2,.093-d,.018,post,.037,0x372e27)
    transom(f,x,y+post,b,r,.069-d,0x9d8a6b,14)
    arc(f,x,y+post,.128,b,r,.252,.247,stone)
    f.bar(x,y+post/2,.127-d,.091,post,.072,shutter)
    for(const s of S){
      f.box(x+s*(b/2+.132),y+post/2,.079,.257,post,.162,stone)
      f.box(x+s*(b/2+.152),y+post,.138,.373,.153,.241,light)
      f.bar(x+s*b*.243,y+post*.439,.114-d,b*.451,.119,.076,shutter)
    }
  }
  const y=f.grade(f.L/2)
  if(e<=2){
    for(const o of doors)bars(f,o.centre,y+5.305,1.39,1.47)
    return
  }
  if(e===3){
    for(const x of [3.17,10.85,18.33])upperLight(f,x,-39.68,1.294,2.583)
    for(let j=0;j<5;j++)f.bar(26.52,-40.927+j*.241,.053,7.12,.143,.061,0x7c755d)
    return
  }
  if(e===4||e===5){
    const r=e===4?f.L:12.681
    for(const x of (e===4?range(12,2.867,50.966):[3.63,10.15])){
      upperLight(f,x,-39.768,1.352,2.771,{closed:x>24&&x<48})
      f.box(x,-36.821,.173,1.903,.118,.358,light)
    }
    f.box(r/2,-40.387,.072,r,.215,.219,old)
    if(e===4){
      for(const u of [6.427,12.744,19.445,26.567,34.147,41.792,48.792])bars(f,u,-43.619,1.126,2.438)
      for(const u of [38.103,45.37]){
        f.box(u,-39.998,.472,3.636,.252,1.085,light)
        rail(f,u,-39.877,3.459,.946,.93)
        for(const v of [-1.45,-.491,.49,1.45])f.box(u+v,-40.295,.336,.197,.383,.741,stone)
        for(const s of S){
          f.bar(u+s*1.73,-38.923,.51,.053,.052,.879,iron)
          f.bar(u+s*1.73,-39.365,.49,.053,.931,.043,iron)
        }
      }
    }
  }
  if(e===5||e===6){
    const axes=e===6?[2.352,7.162,12.096,16.242,20.945,23.547,26.149,30.624]:[14.898,18.895,22.993,26.986]
    for(const x of axes){
      const low=e===6&&x>17.3
      for(const h of low?[-39.945]:[-40.191,-35.41]){
        upperLight(f,x,h,1.358,2.199)
        bars(f,x,h+2.616,1.086,.471,.095)
        f.bar(x,h+3.346,.153,.418,.119,.133,0x61564a)
      }
    }
    const l=e===6?0:12.681
    f.box((l+f.L)/2,-40.603,.078,f.L-l,.237,.296,light)
    for(const u of e===6?[.466,17.811,33.832]:[12.866,29.134])annaPipe(f,u,f.grade(u)+.111,9.039,grey)
    for(const h of [-40.183,-39.994])annaWire(f,[[l+.2,h,.41],[(f.L+l)*.5,h-.163,.334],[f.L-.2,h+.08,.314]],.018,iron,14)
  }
}

export function lascaris(w,face,id,e,bays,piece){
  const doors=lascarisCuts(id,e,face.L)
  if(!doors)return false
  const f={...face,w}
  f.bar=(u,y,d,b,h,t,c,a=0,p=0)=>piece&&!p?piece(face,u,y,d,b,h,t,c,Math.min(b,h)<.077,a):face.box(u,y,d,b,h,t,c,a,p)
  if(id===customs)customHouse(f,e,doors)
  else if(id===annex)annexe(f,e,doors)
  else if(id===wharf)stores(f,e,doors,bays)
  else if(id===upper||id===bastion){
    const quay=southern(id,e,f.L)
    if(quay&&e===4){pierhead(w,piece);gatewayVault(w,piece)}
    rampart(f,id,e,bays,quay)
  }
  return true
}

function slit(f,x,y,b,h,framed=false){
  const r=.236*b
  f.bar(x,y+.5*h,.103,b,h,.107,deep)
  f.solid(x,y+h,.163,new T.CircleGeometry(1,12,0,pi).scale(.5*b,r,1),deep)
  if(framed){
    for(const u of S)f.box(x+u*(b/2+.079),y+.5*h,.078,.148,h,.186,light)
    arc(f,x,y+h,.133,b,r,.15,.164,light,10)
  }
  f.box(x,y-.044,.104,b+.26,.113,.231,old)
  for(const s of S)f.bar(x+s*b*.144,y+.517*h,.179,.034,h*1.074,.046,slate)
  f.bar(x,y+.618*h,.181,b,.034,.041,slate)
}
function gateCap(f,top){
  f.box(f.L/2,top+.754,.011,f.L+.069,1.622,.442,stone)
  f.box(f.L/2,top+1.613,.023,f.L+.181,.148,.606,light)
  f.box(f.L/2,top-.036,.073,f.L+.166,.196,.401,old)
  f.box(f.L/2,top+.118,.115,f.L+.175,.164,.482,light)
}
function rampart(f,id,e,bays,quay){
  const top=bays[0].roof
  if(quay)return
  if(id===upper){
    if(e===2||e===3||e===4)return
    gateCap(f,top)
    if(e===6||e===9)for(const x of range(4,2.667,f.L-2.667))slit(f,x,top-3.92,.907,1.34,true)
    return
  }
  if(e===3||e===4)return
  gateCap(f,top)
  if(e===11||e===0){
    // Exposed cut rock and the pitted face above the sloping buttresses.
    const L=f.L
    f.box(L/2,top-7.14,.024,L,14.22,.048,old)
    const profile=new T.PlaneGeometry(L,12.524,Math.ceil(L/.59),18)
    const pos=profile.attributes.position
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i),y=pos.getY(i)
      const r=.063*Math.sin(11*x+y*18)+.068*Math.sin(y*14)+.051*Math.cos(.94*x+.367*y)
      pos.setZ(i,.219+r)
    }
    profile.computeVertexNormals()
    f.solid(L/2,-37.368,0,profile,'rough')
    for(let i=0;i<Math.round(L*2.79);i++){
      const x=(.117+i*2.1747)%L,y=-40.831+(i*1.117)%9.867
      if(x<.21||x>L-.21)continue
      f.bar(x,y,.311,.147+(i%3)*.064,.199,.109,0x5f503b)
    }
    for(const u of (e===11?[2.711,17.698,26.789]:[6.972])){
      const y=f.grade(u),h=7.318+(u%2)
      const g=new T.BoxGeometry(1.613,h,.484),p=g.attributes.position
      for(let j=0;j<p.count;j++){
        const t=p.getY(j)/h+.5
        p.setZ(j,p.getZ(j)+.091-.182*t);p.setX(j,p.getX(j)*(1-.12*t))
      }
      g.computeVertexNormals()
      f.solid(u,y+h/2-.26,.081,g,stone)
      for(let j=0;j<7;j++)f.bar(u,y+.544+j,.398-j*.021,1.52-j*.017,.019,.03,0x998668)
    }
    for(let j=0;j<Math.ceil(L/2);j++){
      const a=j*L/Math.ceil(L/2),b=(j+1)*L/Math.ceil(L/2)
      const u=(a+b)/2,y=f.w.ground(...f.at(u,.46))
      f.box(u,y+.139,.19,b-a+.038,1.121,.369,stone)
      f.box(u,y+.761,.219,b-a+.027,.125,.39,light)
    }
    for(const x of range(e===11?5:2,2.079,L-2.075)){
      slit(f,x,top-4.315,.836,1.204)
      slit(f,x,top-8.365,.842,.981)
    }
  }
}
// Use the surrounding limestone atlas in world coordinates. Colour fades
// into its ordinary value at the edges, leaving the underlying joints intact.
function weatheredFace(f){
  const rock=f.w.mats.stone.clone()
  rock.name='Lascaris weathered limestone'
  rock.vertexColors=true
  const g=new T.PlaneGeometry(19.34,17,88,64),p=g.attributes.position,rgb=[]
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),j=Math.floor(y/.48)
    const hash=Math.abs(Math.sin(Math.floor(x/.84+j%2*.46)*12.032+j*37.23)*134.6)%1
    const u=x+.71*Math.sin(y*1.39)+.206*Math.cos(5*x-y)
    const v=y-.964+.813*Math.sin(1.17*x)+.726*Math.cos(2.33*x+.357*y)+.331*Math.sin(4.743*x)
    const drift=Math.max(0,1-(u/9.22)**4-(v/6.74)**4)
    const edge=Math.min(1,(9.67-Math.abs(x))*.83,(8.5-Math.abs(y))*.70)
    const stain=Math.max(0,edge*drift*(.373+.279*hash+.107*Math.sin(y*2.91+x*.776)+.109*Math.cos(x*1.89)))
    rgb.push(1-stain*.96,1-stain*.984,1-stain*.931)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  f.solid(10.317,-26.878,.012,g,rock)
  for(const [y,patch]of [[-30.568,[423,501,468,501,468,536,423,536]],[-23.938,[413,298,459,299,459,348,413,348]]]){
    slit(f,10.23,y,1.139,1.294,true)
    surface(f,['lx-custom',1280,1556,patch],10.23,y+.024,.168,1.115,1.507,null,.252)
    f.box(10.23,y-.097,.169,1.48,.106,.279,stone)
  }
}
function gatewayVault(w,piece){
  const top=-18.875
  for(const [i,ring]of [lascarisPier,lascarisShoulder].entries()){
    const shape=new T.Shape(ring.map(([x,z])=>new T.Vector2(x,-z)))
    w.mesh(new T.ExtrudeGeometry(shape,{depth:9.551,bevelEnabled:false}).rotateX(-pi/2),stone,0,-47.6,0)
    for(let j=0;j<ring.length;j++){
      const a=ring[j],b=ring[(j+1)%ring.length]
      w.fence(...a,...b,.19)
      w.colliders.at(-1).lascarisPier=true
    }
    if(i){
      const f=line(w,ring[0],ring[1]),x=f.L-1.066
      blocks(f,x,-44.88,1.878,10.31,.286,old,20)
      f.box(x,-34.201,.214,2.03,.309,.463,stone)
    }
  }
  // The road is mapped as two separated rings. Extend the head over the
  // street. The opening flares out onto the western approach at x185.
  function section(a,b){
    const h=7.026,r=1.294,shape=new T.Shape()
    shape.moveTo(-1,h)
    for(let j=0;j<=24;j++){
      const angle=pi*(1-j/24)
      shape.lineTo(Math.cos(angle),3.226+r*Math.sin(angle))
    }
    shape.lineTo(1,h);shape.closePath()
    const g=new T.ExtrudeGeometry(shape,{depth:1,bevelEnabled:false}),p=g.attributes.position
    for(let j=0;j<p.count;j++){
      const t=p.getZ(j),u=-p.getX(j)
      const value=i=>a[i]*(1-t)+b[i]*t
      const x=value(0)+u*value(3),z=value(1)+u*value(2)
      p.setXYZ(j,x,value(4)+p.getY(j)+Math.sqrt(Math.max(0,1-u*u))*value(5),z)
    }
    g.computeVertexNormals()
    w.mesh(g,stone)
  }
  const west=[185.145,368.465,4.279,.665,-44.81,.241]
  const mid=[194.96,367.965,3.098,.48,-44.7,0]
  const east=[223.977,366.814,3.095,-.029,-43.8,0]
  section(west,mid);section(mid,east)
  // Upper courses continue out over the battered scarps. The flared mouth
  // meets the north rock wall and the seaward corner of the curtain.
  // Pull the landward soffit back to the shoulder of the escarpment. The
  // upper street and the underpass are sampled on different levels here.
  const ring=[[183.569,358.415],[188.317,388.66],[223.578,382.48],[223.94,358.18],[204.437,358.38]]
  const roof=new T.Shape(ring.map(([x,z])=>new T.Vector2(x,-z)))
  w.mesh(new T.ExtrudeGeometry(roof,{depth:top+38.523,bevelEnabled:false}).rotateX(-pi/2),stone,0,-38.523,0)
  const rear=line(w,ring[1],ring[2]),side=line(w,ring[0],ring[1]),end=line(w,ring[2],ring[3])
  for(const f of [side,rear,end]){
    if(piece)f.bar=(x,y,z,b,h,t,c,r=0)=>piece(f,x,y,z,b,h,t,c,Math.min(b,h)<.067,r)
    gateCap(f,top)
    const L=f.L
    if(f===side)continue
    const count=5
    for(const x of range(count,3.24,L-3.24)){
      for(const dy of [4.556,9.497]){
        slit(f,x,top-dy-1.446,1.055,1.423,f===rear)
        for(const v of [1.143,2.035])f.bar(x,top-dy+v,.079,.192,.173,.104,0x564e3d)
      }
    }
  }
  weatheredFace(side)
  for(const u of [19.88,25.14])for(const y of [-30.613,-23.938])slit(side,u,y,1.039,1.269)
  for(const [j,f]of [side,end].entries()){
    const u=j?15.718:10.173,r=j?1.294:1.535,b=j?6.102:8.661
    const spring=(j?-43.8:-44.81)+3.226
    // Radial voussoirs meet the same ellipse as the intrados. The crown
    // is a tapered stone flush with the ring, without a separate lintel.
    arc(f,u,spring,.042,b,r,.385,.218,old,48)
    for(let k=0;k<21;k++){
      const a=(k+.018)*pi/21,c=(k+.982)*pi/21
      const t=k===10?.48:.405+.013*Math.sin(k*3.37)
      const s=new T.Shape()
      for(const [l,h]of [[a,0],[(a+c)*.5,0],[c,0],[c,t],[(a+c)*.5,t],[a,t]]){
        const v=(b/2+h)*Math.cos(l),y=(r+h)*Math.sin(l)
        if(l===a&&!h)s.moveTo(v,y)
        else s.lineTo(v,y)
      }
      s.closePath()
      f.solid(u,spring,-.066,new T.ExtrudeGeometry(s,{depth:k===10?.345:.287+.012*Math.cos(5*k),bevelEnabled:false}),k===10?light:stone)
    }
  }
  // Both extradoses now meet the full-height mass along the facade.
  const soffit=line(w,[194.966,367.963],[223.981,366.813])
  for(let j=0;j<8;j++){
    const t=(j+.5)/8,x=t*soffit.L,y=-44.7+t*.9
    for(const s of S){
      soffit.box(x,y+4.009,s*3.093,soffit.L/8+.064,1.698,.155,old)
      soffit.box(x,y+2.891,s*3.01,soffit.L/8+.067,.082,.137,iron)
    }
    if(j%2===0){
      soffit.box(x,y+4.213,0,1.185,.124,.363,iron)
      soffit.box(x,y+4.147,0,1.023,.054,.284,0xf1d7a6)
    }
  }
}
