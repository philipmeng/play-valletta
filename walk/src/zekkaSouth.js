// Triq iż-Żekka, south. The origin is the Teatro Manoel junction.
// U increases towards Santa Luċija and the low point of the street.
import {annaDoor,annaGrate,annaPipe,annaUnit,annaWire} from './annaStreet.js'
import {sash,metal,ledge,gallery,pots} from './ursulaCentral.js'
import {arc,pediment} from './merchantsStone.js'
import {surface} from './storefront.js'

const owns=(id,e)=>id===730429487&&e===2
const stone='stone',ivory='light',worn='dark'
const green=0x2b4c42,oak=0x69442e,black=0x232629,pear=0x9e896a
const bone=0xddd2b6,white=0xe8e4d4,slate=0x575e5b,teal=0x32635b
const rust=0x864b37,blue=0x314e65,red=0x762d32,umber=0x443730
const both=[-1,1]
const rows=[
  [2.25,1.68,.743,3.382,oak,.692],[6.168,1.366,.567,3.197,green],
  [10.041,1.42,.704,3.331,umber,.642],[14.35,1.205,.628,2.896,slate],
  [18.508,1.773,.83,3.302,teal,.421],[22.163,1.291,.582,3.089,bone],
  [26.063,1.511,.611,3.208,oak,.667],[29.914,1.824,.756,3.384,green,.844],
  [33.222,1.164,.591,2.766,oak],[37.684,1.461,.635,3.209,slate,.487],
  [41.874,1.47,.719,3.218,blue],[45.837,2.108,.76,3.411,teal,.738],
  [49.97,1.283,.724,3.296,umber],[53.847,1.534,.782,3.475,red,.726],
  [57.928,1.922,.776,3.563,green,.914],[61.643,1.294,.624,2.971,green],
  [65.859,1.418,.727,3.219,slate,.666],[69.972,1.34,.589,3.157,oak],
  [73.679,1.637,.736,3.368,green,.67]
].map(([centre,width,depth,height,col,r])=>({centre,width,depth,height,col,r}))
// Step at measured scan boundaries. The short edge sample beside the
// theatre catches the gutter, so follow the last full bay of that street.
const profile=[[3,6.989],[7,3.477],[10,6.208],[12,5.375],
  [14,7.079],[15,4.4],[17,3.541],[19,-.12]]
export const zekkaSouthCuts=(id,e)=>owns(id,e)?rows:undefined
export function zekkaSouthRoofs(id,e,bays){
  if(!owns(id,e))return
  let i=0
  for(const [end,y]of profile)while(i<end)bays[i++].roof=y
}

// Materials from the opposite corner of this crossing. Keep the pale
// panel and the return light separate so they read looking up the hill.
const sample=q=>['ce-mint',2592,3886,q]
const light=sample([1027,1562,1095,1555,1077,1794,1009,1803])
const apron=sample([16,1463,326,1384,303,1483,5,1557])
const capital=sample([837,1018,919,1101,924,1140,825,1048])
function oriel(f,x,y,b,col,wide=false){
  const count=wide?5:b>2.57?4:3,h=wide?2.678:2.502,d=wide?.954:.858
  gallery(f,x,y,b,col,count,h,d)
  if(col===bone||col===white||col===pear){
    for(let j=0;j<count;j++){
      const u=x+b*((j+.5)/count-.5)
      surface(f,apron,u,y+.227,d+.074,b/count-.239,.295)
    }
  }
  for(const s of both){
    const u=x+s*(b/2-.243)
    f.box(u,y-.31,d-.088,.332,.204,.169,stone)
    surface(f,capital,u,y-.396,d+.006,.298,.173)
  }
}

function sill(f,u,y,b,c,shade){
  sash(f,u,y,b,2.03,c,shade)
  // The thin cap and projecting hood are independent of the recess below.
  ledge(f,u,y+2.394,b+.541,.356)
  for(const s of both)f.box(u+s*(b*.5+.045),y+2.129,.188,.128,.218,.152,ivory)
}

// The high first floor and long horizontal band at the top of the
// street continue the levels already modelled on the Old Theatre return.
function upperCorner(f){
  for(const [v,b,d,h]of [[-4.464,11.972,.203,.166],[-4.337,11.972,.267,.103],[-.549,11.972,.274,.127]])
    f.box(b*.5,v,d*.5,b,h,d,stone)
  for(const u of [.301,11.724]){
    const y=f.grade(u)-.206
    for(let i=0;i<13;i++)f.box(u,y+.413*(i+.5),.077,i%2?.478:.54,.399,.189,stone)
    f.box(u,.959,.088,.359,10.434,.168,stone)
    ledge(f,u,6.378,.574,.286)
  }
  for(const [u,c]of [[2.25,oak],[6.168,bone],[10.041,green]]){
    if(c===bone){
      oriel(f,u,-4.095,3.306,c,true)
      sill(f,u,-.329,1.324,oak,'l')
    }else{
      sill(f,u,-4.212,1.277,c,'o')
      sash(f,u,-.493,1.279,2.302,c)
      metal(f,u,-.432,2.021,black,.67,c===green)
    }
    sash(f,u,2.617,1.117,1.901,c,c===bone?'o':'l')
    sash(f,u,5.204,.934,1.064,c)
  }
}

// Each row is a line of openings from bottom to top on a single axis.
// A house keeps level sills, even where its threshold drops a full step.
function stack(f,x,y,step,code,c,b=2.249){
  for(const [i,k]of [...code].entries()){
    const v=y+step*i
    if(k==='G'||k==='g')oriel(f,x,v,b,c,k==='G')
    if(k==='r'||k==='p'){
      sash(f,x,v+.068,1.194,2.177,c,i%2?'d':'')
      metal(f,x,v,b-.125,k==='p'?white:black,k==='p'?.713:.618,k==='p')
    }
    if(k==='h')sill(f,x,v+.264,1.251,c,'l')
    if(k==='s'||k==='o'||k==='l')sash(f,x,v+.397,1.106,1.848,c,k==='s'?'':k)
    if(k==='t'){
      f.box(x,v+1.004,.076,.956,1.343,.119,stone)
      surface(f,light,x,v+.458,.145,.794,1.126)
      for(const s of both){
        f.bar(x+s*.403,v+1.02,.168,.057,1.19,.062,c)
        f.bar(x,v+1.02+s*.571,.169,.82,.053,.063,c)
      }
      f.bar(x,v+1.02,.177,.038,1.142,.051,c)
      f.box(x,v+.397,.115,1.11,.108,.241,ivory)
    }
  }
}
function streetLevel(f){
  for(const o of rows){
    const {centre:x,width:b,height:h,col,r}=o
    const y=annaDoor(f,o,col,r)
    if(r){
      if(r>.68){
        arc(f,x,y+h-r,.183,b+.191,r+.093,.067,.192,stone)
        f.box(x,y+h+.128,.18,.177,.261,.221,ivory)
      }
      for(const s of both)f.box(x+s*(b+.17)*.5,y+h-r,.12,.271,.081,.25,stone)
    }else{
      ledge(f,x,y+h+.279,b+.673,.307)
      for(const s of both)f.box(x+s*(b+.207)*.5,y+.261,.112,.267,.546,.24,stone)
    }
    if(x===18.508||x===41.874||x===69.972)pediment(f,x,y+h+.342,b+.716,.316,false,.188)
    // Brass key shields and a shallow louvred service door.
    if(x>11&&x<69){
      const a=x-b/2-.421
      f.box(a,y+.814,.044,.276,.382,.107,0x706757)
      f.bar(a,y+.814,.104,.239,.347,.023,0xa19882)
      for(let j=-1;j<=1;j++)f.bar(a,y+.736+j*.029,.124,.137,.012,.024,slate)
    }
    for(const s of both){
      const u=x+s*b*.131
      f.bar(u,y+1.298,-o.depth+.144,.044,.127,.021,0xaa9159)
      f.ball(u,y+1.334,-o.depth+.164,.033,.035,.036,0xd6af65,6)
    }
  }
  for(const [x,b,h,dy]of [[4.218,.747,1.244,1.061],[8.245,.65,.527,.33],
    [12.69,.638,1.414,1.352],[16.288,.877,1.667,.858],[20.48,.612,.711,.392],
    [24.115,1.111,1.604,.958],[28.01,.74,1.02,.95],[35.426,1.242,1.98,.638],
    [39.663,.994,1.681,1.008],[43.677,.563,.77,.613],[48.119,.72,1.43,1.305],
    [51.839,1.064,1.816,.732],[55.767,.534,1.01,.721],[59.962,.659,.864,.591],
    [63.753,1.05,1.921,.941],[67.956,.821,1.326,1.179],[71.769,.553,.911,.401]]){
    const y=f.grade(x)+dy
    annaGrate(f,x,y,b,h,h>1.41)
    if(h>1.36){
      ledge(f,x,y-.04,b+.292,.245)
      f.box(x,y+h+.102,.104,b+.34,.121,.217,stone)
    }
  }
}

function downhill(f){
  // Thinner, lower terraces before the taller houses opposite il-Karmnu.
  stack(f,14.35,-5.786,3.07,'lgo',slate,2.231)
  stack(f,18.508,-5.786,3.07,'Gph',bone,3.218)
  stack(f,22.163,-6.223,3.18,'oro',pear)
  stack(f,26.063,-6.223,3.18,'ggs',oak,2.344)
  ledge(f,16.061,-6.068,8.017,.198)
  ledge(f,24.006,-6.393,7.821,.242)
  for(const [x,c,p]of [[29.914,green,'rgolt'],[33.222,bone,'loslt'],[37.684,pear,'Ggrst']])
    stack(f,x,-7.408,2.923,p,c,x>36?3.076:2.391)
  for(const x of [28.499,39.341]){
    const y=f.grade(x)
    f.box(x,(y+5.724)/2,.076,.336,5.724-y,.16,stone)
    for(const v of [-7.632,1.183,5.784])ledge(f,x,v,.54,.347)
  }
  for(const y of [-7.58,1.096])ledge(f,33.974,y,11.825,.21)
  stack(f,41.874,-8.086,3.196,'rgls',blue)
  stack(f,45.837,-8.086,3.196,'Ggos',bone,3.194)
  stack(f,49.97,-9.135,3.288,'opglt',umber,2.283)
  stack(f,53.847,-9.135,3.288,'ggrst',red,2.674)
  for(const x of [48.433,55.522]){
    const y=f.grade(x)
    for(let j=0;j<12;j++)f.box(x,y+(j+.5)*.389,.077,j%2?.534:.417,.372,.18,stone)
  }
  for(let i=0;i<3;i++)ledge(f,51.98,-9.396+i*3.288,7.981,.196)
  stack(f,57.928,-9.836,3.107,'rGgot',green,2.871)
  stack(f,61.643,-10.457,3.028,'oglot',teal,2.406)
  stack(f,65.859,-10.457,3.028,'pgrot',bone,2.68)
  stack(f,69.972,-11.602,3.085,'rghs',oak,2.232)
  stack(f,73.679,-11.602,3.085,'gglo',green,2.584)
  for(const y of [-11.801,-5.623,-2.556])ledge(f,71.975,y,7.965,.208)
  const y=f.grade(59.962)+.545
  f.box(59.962,y-.055,.166,.866,.107,.363,stone)
  pots(f,59.986,y,.176,.499)
}

export function zekkaSouth(w,face,id,edge,bays,piece){
  if(!owns(id,edge))return false
  const f={...face,w}
  f.bar=(x,y,d,b,h,t,c,a=0,k=0)=>piece&&!k?piece(face,x,y,d,b,h,t,c,Math.min(b,h)<.078,a):face.box(x,y,d,b,h,t,c,a,k)
  let l=0
  for(const [end,y]of profile){
    const r=end*f.L/bays.length,u=(r+l)*.5
    ledge(f,u,y-.11,r-l,.365)
    f.box(u,y+.181,.085,r-l,.442,.193,stone)
    f.box(u,y+.439,.085,r-l,.085,.29,ivory)
    l=r
  }
  streetLevel(f)
  upperCorner(f)
  downhill(f)
  for(const x of [7.741,15.579,23.152,32.086,40.604,47.504,56.584,62.735,68.668,74.961]){
    const y=f.grade(x),roof=bays[Math.floor(x*bays.length/f.L)].roof
    annaPipe(f,x,y,roof-y-.37,x<41?rust:slate)
  }
  for(const [a,b]of [[.05,11.93],[12.14,27.771],[28.162,39.807],[40.183,55.712],[56.352,67.823],[68.105,75.91]]){
    const p=Array.from({length:11},(_,i)=>{
      const x=a+(b-a)*i/10
      return [x,f.grade(x)+3.979-.058*(i%2),.198]
    })
    annaWire(f,p,.018,black,20)
    for(const i of [0,5,10])f.bar(p[i][0],p[i][1],.104,.046,.104,.208,slate)
  }
  annaUnit(f,20.351,-2.592)
  annaUnit(f,35.454,-5.975)
  annaUnit(f,63.67,-8.817)
  return true
}
