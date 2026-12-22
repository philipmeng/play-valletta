// Old Mint, St Patrick and the two sides of Carmel Street.
// u runs in metres along the original ring. Storey levels are relative
// to the local bridge datum and openings are measured from the pavement.
import * as T from 'three'
import {annaFrame,annaPipe,annaWire,annaDoor,annaRail,annaGrate,annaUnit} from './annaStreet.js'
import {sash,gallery,metal,ledge,pots} from './ursulaCentral.js'
import {surface,glass} from './storefront.js'
import {arc,pediment} from './merchantsStone.js'

const council=1180009616,steps=1180009615,mary=1180009614,arch=1180009613
const south=730429467,zekka=1237330365,east=730429486
const ivory=0xece6d5,navy=0x1c3a50,slate=0x545b60,forest=0x264a3f,green=0x1b5646
const pale='light',stone='stone',old='dark',black=0x252829,wine=0x652c29,tan=0xae803b
const bone=0xd3bf97,pine=0x253b32,oak=0x774333,grey=0x97978b,azure=0x235d95,clay=0x9d5135
const sides=[-1,1],pi=Math.PI
const photo=(key,q,h=720,b=960)=>[key,b,h,q]
const corner=q=>photo('lm-corner',q)
const passage=q=>photo('zk-patrick',q)
const lane=q=>photo('zk-carmel',q)
const field=(key,q)=>photo('zk-'+key,q,416,311)
const plans=new Map()
function row(id,e,profile,openings){
  plans.set(id*10+e,{profile,doors:openings.map(([centre,width,depth,height,col,r=0,kind])=>
    ({centre,width,depth,height,col,r,kind}))})
}
// The south side of Old Mint. The shallow shutter and ironwork are at
// the uphill corner. The larger opening follows the recorded shop point.
row(south,2,[[2,2.74],[5,.71],[7,1.46],[10,-1.51],[12,-7.61],[15,-3.92],[18,-5.63]],[
  [3.08,2.91,.366,3.23,ivory,0,'roller'],[6.994,1.42,.521,3.24,pine,.39],
  [10.475,1.463,.713,3.47,black],[13.696,1.28,.619,3.093,forest,.628],
  [17.925,2.042,.682,3.74,oak,.76],[22.24,1.382,.573,3.264,grey],
  [27.25,2.531,.843,3.428,pine,0,'joiner'],[30.318,1.42,.58,3.336,wine,.39],
  [34.244,1.783,.835,3.54,wine,.818],[37.436,1.369,.51,3.108,oak],
  [40.723,1.527,.606,3.078,forest,.693],[46.238,1.36,.45,3.053,ivory],
  [50.874,1.445,.552,3.512,green,.355],[54.33,2.35,.469,3.264,slate,0,'roller'],
  [58.62,1.388,.775,3.41,tan,.61],[63.519,1.56,.75,3.067,oak,.71],
  [68.067,1.504,.674,3.134,forest,.38],[73.03,1.601,.504,3.518,forest,.805]
])
row(council,3,[[4,-8.56],[6,.36]],[[2.54,1.422,.57,3.64,forest,.563],[11.927,1.585,.49,3.592,navy,.674],[18.032,1.46,.61,3.43,slate],[21.568,1.941,.75,3.802,wine,.735]])
row(steps,3,[[2,.86],[4,1.88]],[[2.93,1.753,.624,3.523,pine,.397],[6.345,1.48,.535,3.057,pine],[11.741,1.836,.739,3.747,oak,.862]])
row(mary,3,[[4,2.38]],[[2.98,1.42,.55,3.137,slate],[8.37,2.22,.842,3.651,forest,.61],[14.197,1.32,.629,3.168,slate]])
row(arch,0,[[2,.11],[5,-3.29]],[[2.78,1.698,.58,3.12,black,.796],[6.246,1.48,.664,3.63,oak,.541],[10.453,1.28,.537,3.29,oak]])
row(arch,1,[[3,-3.29]],[[9.185,1.341,.693,3.131,0xbc8f4d]])
row(arch,2,[[1,-3.29]],[])
row(arch,3,[[2,-3.29],[4,.11]],[[2.425,1.216,.463,2.706,forest],[6.473,1.339,.516,3.229,oak,.502],[12.747,1.712,.649,3.539,wine,.472]])
row(mary,1,[[4,2.38]],[[3.189,1.412,.628,3.215,navy],[9.114,1.95,.783,3.48,forest,.626],[14.276,1.323,.49,3.51,navy]])
row(steps,1,[[2,1.88],[4,.86]],[[2.455,1.517,.724,3.671,green,.586],[6.461,1.384,.53,3.137,green],[11.341,2.043,.652,3.603,pine,.787]])
row(council,1,[[1,.36],[2,-6.19],[6,-9.22]],[[3.872,1.71,.703,3.316,forest,.734],[16.48,1.213,.656,3.062,oak]])
row(council,2,[[2,-9.22],[6,-8.56]],[[4.91,1.545,.692,3.42,oak,.48],[16.493,1.926,.75,3.661,green,.786]])
row(zekka,0,[[2,4.54],[7,2.47]],[[2.534,1.281,.418,3.066,navy,0,'house'],[5.482,1.318,.568,3.055,forest],[11.277,1.655,.641,3.391,oak,.677],[17.564,1.59,.576,3.775,pine,.46],[21.863,1.321,.695,3.062,green],[25.836,1.536,.694,3.41,green,.731]])
row(zekka,1,[[4,2.47],[7,1.76],[11,-5.55]],[[9.633,1.372,.431,2.96,forest],[14.591,1.425,.593,3.138,green,.382],[18.71,1.646,.686,3.541,green,.655],[23.093,1.32,.478,3.127,oak],[27.728,1.344,.519,3.482,green,.627],[33.969,1.642,.536,3.46,navy,.711],[39.061,1.369,.44,3.108,pine],[42.453,1.313,.54,2.991,oak]])
row(zekka,3,[[4,-5.55],[5,-8.54],[7,-2.48],[9,.76],[11,4.54]],[
  [2.446,1.388,.527,3.121,slate,.546],[5.541,1.77,.624,3.68,oak,.773],[9.796,1.513,.612,3.305,tan,.517],
  [13.891,1.804,.68,3.628,oak,.742],[18.177,1.441,.56,3.312,grey],[22.091,1.671,.561,3.234,forest,.714],
  [26.713,1.334,.443,2.967,navy],[31.482,1.593,.566,3.594,forest,.741],[35.475,1.42,.524,3.238,pine],
  [38.821,1.212,.433,2.95,slate],[41.908,2.32,1.561,3.052,black,0,'food']
])
row(east,0,[[2,2.86],[4,4.73],[6,8.86],[8,7.56],[9,3.68]],[[2.934,1.533,.605,3.277,forest,.654],[7.063,1.365,.54,3.033,navy],[11.586,2.155,.762,3.691,black,.689],[15.87,1.287,.46,2.964,wine],[20.174,1.492,.631,3.263,forest,.42],[23.856,1.478,.633,3.558,forest,.654],[28.642,1.653,.531,3.266,oak,.666]])
row(east,3,[[3,-3.64],[5,.13],[8,.58],[11,2.86]],[[2.277,1.528,.52,3.087,forest,.501],[6.797,1.261,.445,3.213,navy],[10.44,1.589,.621,3.085,navy,.627],[15.427,1.336,.614,3.283,oak,.52],[20.534,1.786,.573,3.411,slate,.71],[26.352,1.58,.617,3.341,azure,.631],[30.705,1.272,.477,2.966,pine],[35.351,1.46,.512,3.262,oak,.721]])
export function zekkaCuts(id,e){return plans.get(id*10+e)?.doors}
export function zekkaRoofs(id,e,bays){
  const plan=plans.get(id*10+e)
  if(plan)for(const [i,bay] of bays.entries())bay.roof=plan.profile.find(([end])=>i<end)[1]
}

function surround(f){
  let a=0
  for(const [n,h]of f.plan.profile){
    const b=n*f.L/f.bays.length
    if(a<f.end){
      ledge(f,(a+b)/2,h-.311,b-a,.38)
      f.box((a+b)/2,h-.083,.051,b-a,.165,.195,stone)
      f.box((a+b)/2,h-.687,.077,b-a,.087,.203,pale)
    }
    if(a>0&&a<f.end){
      const x=[a-.131,a+.37,a-.76,a+.87].find(x=>f.plan.doors.every(o=>Math.abs(x-o.centre)>o.width*.5+.355))
      if(x)annaPipe(f,x,f.grade(x)+.109,Math.min(h,f.top(a-.5))-f.grade(x)-1.16)
    }
    a=b
  }
  for(const o of f.plan.doors){
    if(o.kind==='roller'||o.kind==='food')continue
    const y=annaDoor(f,o,o.col,o.r)
    if(o.kind==='house')house(f,o,y)
    if(o.kind==='joiner')for(const s of sides){
      const x=o.centre+s*o.width*.237
      f.bar(x,y+2.248,-o.depth+.157,.941,1.537,.045,0x343d3e)
      for(let k=-1;k<=1;k++)f.bar(x+k*.259,y+2.248,-o.depth+.197,.036,1.537,.048,o.col)
      f.bar(x,y+2.248,-o.depth+.198,.946,.054,.059,o.col)
    }
  }
}
// Each list describes a vertical stack from the bottom upward. An upper
// sash or gallery uses the floor of its own house, independent of the
// falling street and of the next roof mass.
function units(f,x,y,pattern,c,b=2.28,step=3.258){
  for(const [j,type]of [...pattern].entries()){
    const floor=y+j*step
    if(type==='-'||floor+2.42>f.top(x)-.23)continue
    if(type==='g'||type==='G')gallery(f,x,floor,b,c,type==='g'?3:5,type==='g'?2.47:2.59,type==='g'?.771:.923)
    else if(type==='s'||type==='l'||type==='o')sash(f,x,floor+.506,1.147,1.74,c,type)
    else{
      sash(f,x,floor+.082,1.197,2.365,c)
      if(type==='p')stoneRail(f,x,floor,b)
      else if(type==='w')metal(f,x,floor,b,ivory,.739)
      else if(type==='i')metal(f,x,floor,b,black,.707,true)
      else annaRail(f,x,floor,b,black,.406)
    }
  }
}
function stoneRail(f,x,y,b){
  f.box(x,y-.115,.395,b+.163,.224,.891,pale)
  f.box(x,y+.904,.772,b+.049,.143,.192,pale)
  f.box(x,y+.089,.772,b+.036,.161,.181,stone)
  for(const s of sides){
    f.box(x+s*(b/2-.095),y+.49,.763,.193,.788,.203,pale)
    f.box(x+s*(b/2-.095),y+.912,.394,.184,.127,.775,pale)
    f.box(x+s*(b/2-.149),y-.338,.314,.216,.361,.628,stone)
  }
  const n=Math.floor(b/.241)
  for(let i=1;i<n;i++){
    const u=x+(i/n-.5)*(b-.228)
    f.column(u,y+.492,.77,.042,.069,.658,pale,7)
    f.ball(u,y+.416,.77,.081,.132,.081,pale,6)
  }
}
function grille(f,x,b=.94,h=1.166){
  const y=f.grade(x)+1.158
  f.box(x,y+.47*h,.051,b+.238,h+.242,.099,stone)
  annaGrate(f,x,y,b,h)
  f.box(x,y-.068,.121,b+.216,.118,.227,pale)
}
function sign(f,x,y,d,width,height,draw){
  const canvas=document.createElement('canvas');canvas.width=768;canvas.height=Math.round(768*height/width)
  draw(canvas.getContext('2d'),canvas.width,canvas.height)
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  f.solid(x,y,d,new T.PlaneGeometry(width,height),new T.MeshStandardMaterial({map}))
}
function noEntry(f,x,y){
  f.bar(x,y,.254,.042,.042,.527,black)
  // Motor traffic sees both discs from St Lucia. The two street
  // walls face one another, so the brackets must turn opposite ways.
  const a=f.tx>0?1.326:-1.326
  f.solid(x,y,.561,new T.CylinderGeometry(.333,.333,.049,32).rotateX(pi/2).rotateY(a),0x787976)
  for(const [r,z,c]of [[.328,.027,ivory],[.302,.031,0xa51d25]])
    f.solid(x,y,.561,new T.CircleGeometry(r,32).translate(0,0,z).rotateY(a),c)
  f.solid(x,y,.561,new T.PlaneGeometry(.521,.124).translate(0,0,.034).rotateY(a),ivory)
}
function roller(f,o,sample){
  const {centre:x,height:h,width:b,depth:d}=o,y=f.grade(x)
  f.box(x,y+h/2,-d,b,h,.089,slate)
  if(sample)surface(f,sample,x,y+.063,.061-d,b-.118,h-.119)
  for(let j=0;j<=21;j++)f.bar(x,y+h*j/21,.074-d,b,sample?.014:.041,.031,sample?grey:0x707579)
  for(const s of sides)f.box(x+s*(b/2-.037),y+h/2,-.139,.087,h,.317,grey)
  f.box(x,y+.012,-d/2,b,.112,d+.057,'paving')
}

// St Lucia meets Old Mint at a battered pier. The front of the timber
// box and its return are separate faces, as are the three brackets.
function mintSlope(f){
  const y=f.grade(3.08),shutter=corner([293,421,330,421,330,522,291,540])
  roller(f,f.plan.doors[0],shutter)
  roller(f,f.plan.doors[13])
  for(let i=0;i<14;i++)f.box(.571,y+.188+i*.374,.063,1.152,.358,.123,stone)
  noEntry(f,.73,y+3.476)
  ledge(f,1.115,y+7.824,2.265,.294)
  sash(f,3.08,y+3.978,1.411,2.263,oak)
  metal(f,3.08,y+3.831,2.913,black,.827)
  for(const x of [1.974,3.078,4.182])f.box(x,y+3.557,.308,.21,.295,.61,stone)
  gallery(f,3.084,y+7.244,3.023,bone,5,2.64,.917)
  surface(f,corner([317,150,350,183,351,278,318,249]),3.084,y+7.323,.994,2.928,2.443)
  const patch=corner([295,141,316,143,317,248,296,246])
  const end=f.slice(0,f.L)
  // Picture the exposed west end perpendicular to the longer glazing.
  const endFace={solid:(u,v,d,g,m)=>end.solid(1.506-d,v,.493+u,g.rotateY(-pi/2),m)}
  surface(endFace,patch,0,y+7.34,.008,.819,2.424)
  units(f,3.076,y+10.73,'igw',oak,2.41)
  units(f,7.064,y+3.88,'igsl',ivory,2.25)
  units(f,10.475,y+3.27,'wgis',ivory,2.688)
  units(f,13.69,y+3.27,'siss',grey,1.86)
  units(f,17.917,y+3.27,'giwg',ivory,2.49)
  for(const x of [8.632,15.76,20.103,24.095,32.31,44.46,48.616,57.129,65.884,70.25])grille(f,x,.781,1.004)
  for(const [x,floor,p,c,b] of [
    [22.24,-14.15,'siwl',green,2.274],[27.25,-14.15,'GigG',0x5b2020,3.493],
    [30.318,-15.195,'iggi',wine,2.336],[34.24,-15.195,'ggiw',wine,2.396],
    [37.43,-15.195,'ssls',bone,2.277],[40.723,-15.195,'giwg',forest,2.513],
    [46.238,-15.841,'wgs',ivory,2.321],[50.874,-16.916,'isgg',green,2.134],
    [54.33,-16.916,'gisi',forest,2.642],[58.62,-16.916,'sgsw',tan,2.114],
    [63.52,-18.152,'igs',oak,2.32],[68.067,-18.152,'sgi',forest,2.435],[73.03,-18.152,'igw',forest,2.382]
  ])units(f,x,floor,p,c,b)
  // Fronts of the three consecutive boxes in the 2015 view. The small
  // white railing at left is on the opposite frontage.
  const fabric=photo('zk-rail',[252,85,285,55,286,116,252,133],237,416)
  surface(f,fabric,54.33,-16.12,.842,2.496,1.598)
  annaWire(f,[[.11,y+4.14,.164],[5.91,y+4.08,.203],[12.34,y+3.687,.181],[18.957,y+3.854,.174],[22.14,y+3.489,.156]],.018,black)
}
function northMint(f,id){
  if(id===council){
    for(const x of [5.28,8.02,14.522])grille(f,x,1.248,1.784)
    for(const x of [2.54,5.28,8.02,11.927,14.522])units(f,x,-18.54,x===11.927?'ios':'oss',forest,2.134,3.488)
    for(const x of [18.032,21.568])units(f,x,-17.291,x>19?'igiws':'sglsw',wine)
    ledge(f,7.946,-18.789,15.92)
    pediment(f,11.927,-19.29,1.838,.482,false)
  }else if(id===steps){
    grille(f,8.891)
    units(f,2.93,-17.254,'Giwss',pine,3.369)
    units(f,6.345,-17.254,'wigos',pine)
    units(f,8.891,-16.384,'slsos',ivory,1.81)
    units(f,11.741,-16.384,'igigw',oak,2.514)
    annaUnit(f,7.51,-13.313)
  }else if(id===mary){
    for(const x of [1.592,5.016,11.724,15.853])grille(f,x,.707,1.177)
    for(const x of [2.98,8.37,14.197])units(f,x,-15.829,x===8.37?'wiwiw':'gggig',forest,3.276)
    for(const x of [5.694,11.307])units(f,x,-15.829,'ososs',ivory,1.935)
    for(let j=0;j<5;j++)ledge(f,8.527,-15.981+j*3.258,17.04,.162)
    // Projecting drying rack at the nearest pair of windows.
    for(const s of sides)f.bar(2.98+s*1.32,-10.37,1.194,.044,.038,1.133,ivory)
    for(const d of [1.118,1.41,1.645])f.bar(2.98,-10.35,d,2.66,.012,.011,black)
    for(const [x,c,h]of [[1.963,slate,.808],[2.583,ivory,1.266],[3.106,navy,.633],[3.77,0xbc7778,.902]])f.bar(x,-10.353-h/2,1.413,.446,h,.039,c,.039)
  }else if(id===arch){
    units(f,2.78,-14.546,'gisi',ivory,2.381)
    units(f,6.246,-14.546,'pips',bone,2.534)
    for(const x of [10.453,14.43,17.561])units(f,x,-13.637,x>16?'ppp':'sps',ivory,2.115)
    for(const x of [12.523,15.944,17.586])grille(f,x,.97,1.505)
    for(const v of [-13.914,-10.671,-7.471])ledge(f,13.474,v,11.528,.182)
    f.box(18.022,f.grade(18)+.686,.152,1.743,1.279,.367,black)
    noEntry(f,18.765,f.grade(18.765)+3.48)
  }else if(id===zekka){
    for(const x of [2.534,5.482])units(f,x,-12.642,x===2.534?'-ssiw':'iiisi',x===2.534?navy:forest)
    for(const x of [8.478,14.695,19.716,23.919])grille(f,x,.877)
    for(const [x,p,c]of [[8.478,'slis',grey],[11.277,'gigg',oak],[14.695,'osls',oak],[17.564,'igig',pine],[21.863,'giis',green],[25.836,'sGis',green]])units(f,x,x>20?-9.703:x>15?-10.518:-11.687,p,c,2.359)
  }else{
    for(const [x,y,p,c]of [[2.934,-8.672,'iis',wine],[7.063,-8.672,'ggs',azure],[11.586,-7.126,'Gis',forest],[15.87,-7.126,'ogs',pine],[20.17,-6.367,'gigi',forest],[23.856,-6.367,'wiwi',ivory],[28.642,-6.187,'igwg',oak]])units(f,x,y,p,c,2.649)
    for(const x of [5.321,9.432,13.866,18.032,22.04,26.201,31.32])grille(f,x,.829,1.242)
    units(f,31.32,-6.187,'ssls',ivory,1.38)
  }
}

// House 115T. The plaques sit within two matching filigree grilles,
// just outside the moulded opening and inside the pair of box trees.
function house(f,o,y){
  const x=o.centre
  const base=-12.674
  sash(f,x,base+.016,1.21,2.226,navy)
  metal(f,x,base,2.696,ivory,.784)
  for(const s of sides){
    f.box(x+s*1.043,base-.264,.312,.2,.363,.623,pale)
    f.box(x+s*.784,y+1.539,.069,.156,3.093,.205,ivory)
    f.box(x+s*1.145,y+1.572,.153,.335,.993,.103,0x65584b)
    f.box(x+s*1.145,y+1.53,.227,.333,.231,.064,navy)
    f.box(x+s*1.145,y+.219,.386,.269,.439,.267,navy)
    f.column(x+s*1.145,y+.545,.392,.025,.026,.317,oak)
    f.ball(x+s*1.145,y+.789,.392,.136,.213,.131,forest,7)
    f.ball(x+s*1.145,y+2.209,.201,.082,.161,.079,ivory,6)
    for(const k of [-2,-1,1,2])f.solid(x+s*1.145,y+1.545+k*.161,.221,new T.TorusGeometry(.117,.012,4,12).scale(1,.714,1),ivory)
    for(let i=0;i<4;i++)f.bar(x+s*(.065+i*.149),y+.646,.079,.021,1.237,.024,ivory)
  }
  f.box(x,y+3.076,.097,1.721,.129,.237,ivory)
  f.bar(x,y+1.245,.083,1.236,.048,.054,ivory)
  for(let j=-2;j<=2;j++)f.solid(x+j*.195,y+1.262,.083,new T.TorusGeometry(.095,.011,4,12),ivory)
  for(let j=-1;j<=1;j++)f.solid(x+.242*j,y+2.737,.062-o.depth+.147,new T.TorusGeometry(.156,.014,4,18).scale(1.63,1,1),ivory)
  sign(f,x,y+3.285,.074,.446,.179,(k,b,h)=>{
    k.fillStyle='#142d41';k.fillRect(0,0,b,h);k.fillStyle='#f1ebdc';k.textAlign='center'
    k.font='bold 212px Georgia';k.fillText('115T',b/2,h*.738)
  })
}
function food(f,o){
  const x=o.centre,y=f.grade(x),d=o.depth,b=o.width
  f.box(x,y+1.492,-d,b,3.028,.127,0x42382c)
  f.box(x,y+.033,-d/2,b,.111,d,'paving')
  for(let j=0;j<5;j++){
    const v=y+.364+j*.443
    f.bar(x,v,-d+.161,b-.115,.044,.357,0xa08761)
    for(let i=0;i<11;i++){
      const u=x+(i-5)*.173
      f.column(u,v+.158,-d+.194,.051,.066,.264,[forest,green,oak,0x85332c,tan][(i+j*3)%5],7)
      f.bar(u,v+.153,-d+.258,.095,.109,.017,ivory)
      f.bar(u,v+.302,-d+.186,.049,.082,.047,black)
    }
  }
  for(const s of [-1,0,1])f.box(x+s*(b/2-.033),y+1.506,-.253,.072,3,.094,black)
  for(const a of [.134,2.883])f.box(x,y+a,-.257,b,.094,.128,black)
  glass(f.w,f,x,y+.082,-.211,b-.123,2.776)
  f.box(x,y+3.527,.118,b+.543,.785,.298,0xe2a32a)
  sign(f,x,y+3.527,.279,b+.446,.702,(k,b,h)=>{
    k.fillStyle='#eca921';k.fillRect(0,0,b,h)
    k.fillStyle='#17553c';k.beginPath();k.arc(102,h/2,85,0,pi*2);k.fill()
    k.fillStyle='#fffbe9';k.textAlign='center';k.font='italic bold 92px Georgia';k.fillText('My',101,h*.646)
    k.font='italic bold 91px Helvetica';k.fillText('Convenience',b*.603,h*.648,551)
  })
  const u=x+1.859
  f.box(u,y+1.963,.092,.87,1.656,.12,old)
  sign(f,u,y+1.963,.159,.779,1.578,(k,b,h)=>{
    k.fillStyle='#f6f3e8';k.fillRect(0,0,b,h)
    k.fillStyle='#b32c23';k.textAlign='center';k.font='bold 288px Helvetica';k.fillText('VIVA',b/2,285,699)
    k.fillText('VALLETTA',b/2,h-59,693)
    // A crowned lion with a staff, simplified from the opening photograph.
    k.fillStyle='#b42120';k.strokeStyle='#822922';k.lineWidth=16
    k.fillRect(119,438,24,715)
    k.beginPath();k.moveTo(132,314);k.lineTo(174,411);k.lineTo(131,483);k.lineTo(94,411);k.closePath();k.fill()
    k.beginPath();k.moveTo(257,412);k.lineTo(292,314);k.lineTo(362,383)
    k.lineTo(444,304);k.lineTo(480,407);k.lineTo(537,357);k.lineTo(524,484);k.closePath()
    k.fillStyle='#ecae31';k.fill();k.stroke()
    k.beginPath();k.moveTo(309,432);k.bezierCurveTo(530,353,619,518,586,693)
    k.lineTo(552,785);k.lineTo(593,939);k.lineTo(655,1128);k.lineTo(518,1136)
    k.lineTo(431,1009);k.lineTo(346,1129);k.lineTo(229,1139);k.lineTo(301,914)
    k.lineTo(237,764);k.lineTo(92,665);k.lineTo(155,586);k.lineTo(332,657)
    k.lineTo(253,553);k.lineTo(192,501);k.lineTo(252,456);k.closePath()
    k.fill();k.stroke();k.fillStyle='#98291c'
    k.beginPath();k.moveTo(322,431);k.bezierCurveTo(597,366,607,622,527,742)
    k.lineTo(494,657);k.lineTo(455,739);k.lineTo(429,602);k.lineTo(348,618)
    k.lineTo(386,529);k.lineTo(352,458);k.closePath();k.fill()
    k.fillRect(282,463,33,22);k.fillRect(196,494,34,27)
    k.font='bold italic 88px Helvetica';k.fillText('MyConvenience',b/2,1228,671)
  })
  for(const s of sides)f.ball(x+s*1.219,y+3.022,.266,.058,.073,.101,ivory)
}

// Looking west from St Lucia, the photo shows a deep square ceiling behind
// a short arched mouth. Only the walls and rails collide. The street under
// the upper rooms is the same ground surface as the approaches.
export function patrickArch(w,front){
  const f=annaFrame(w,front([421.77,-184.65],[421.77,-192.26]))
  const x=f.L/2,b=4.708,rise=2.079,g=-19.292,spring=g+1.957
  const h=4.968,lo=g-3.561,cap=g+4.351,top=-3.29
  const lime=0xe9e8e1
  for(const s of sides){
    const u=x+s*b/2,x0=(x+u+s*f.L/2)/2,wall=(f.L-b)/2
    f.box(x0,(lo+cap)/2,-h/2,wall,cap-lo,h,stone)
    f.box(u+s*.027,(cap+lo)/2,-h/2,.097,cap-lo,h+.012,lime)
    for(let j=0;j<13;j++)f.box(x0,g-1.151+j*.412,.038,wall+.017,.389,.095,stone)
    const blocks=s===1?[803,121,902,119,924,552,815,549]:[128,139,208,132,204,515,125,518]
    surface(f,passage(blocks),x0+s*.232,g-.14,.093,wall-.489,4.108)
    // The ring bears on two plain dressed stones. Carry its moulding
    // down to the pavement with the white inner return just behind it.
    for(let j=0;j<5;j++){
      const v=spring-(j+.5)*.466
      f.box(u+s*.243,v,.119,.485,.461,.164,pale)
      f.box(u-s*.012,v,.009,.045,.467,.319,lime)
    }
    f.box(u+s*.251,spring-.081,.136,.532,.155,.187,pale)
    f.box(x0,cap-.294,.102,wall,.132,.204,stone)
    w.block(...f.at(x0,-h/2),wall,h,f.yaw)
    for(const [z0,z1]of [[-.214,-1.961],[-2.558,-4.788]]){
      const a=u-s*.144,y=z=>w.ground(...f.at(a,z))+.927
      annaWire(f,[[a,y(z0)-.107,z0],[a,y(z0),z0-.124],[a,y(z0-.29),z0-.29],
        [a,y(z1+.218),z1+.218],[a,y(z1),z1+.057],[a,y(z1)-.138,z1]],.028,black,16)
      for(const dz of [z0-.246,z1+.227]){
        f.bar(u-s*.073,y(dz)-.103,dz,.162,.038,.042,black)
        f.bar(a,y(dz)-.046,dz,.035,.131,.035,black)
        f.box(u-s*.029,y(dz)-.103,dz,.028,.112,.073,black)
      }
    }
    for(const dz of [-2.63,-4.182]){
      const v=w.ground(...f.at(u,dz))+1.914
      f.box(u-s*.032,v,dz,.043,.816,.479,black)
      for(let j=-1;j<=1;j++)f.bar(u-s*.068,v,dz+j*.142,.035,.784,.022,slate)
    }
  }
  // One notice is on the left return. On the other side a diamond
  // grille sits above the lamp, with the small plaque below the cable.
  // Each face looks into the passage.
  const wallPlate=(side,z,y,width,height,sample)=>{
    const a=x+side*b/2
    const wall=front(f.at(a,z-.5*side),f.at(a,z+.5*side))
    wall.box(.5,y+height/2,.044,width+.028,height+.028,.057,slate)
    surface(wall,sample,.5,y,.081,width,height)
  }
  wallPlate(-1,-.757,g+1.144,.263,.711,passage([275,406,283,408,284,464,274,465]))
  wallPlate(1,-2.866,g+1.967,.393,.277,passage([625,392,634,389,634,406,625,410]))
  wallPlate(1,-3.614,g+2.973,.604,.753,passage([602,293,613,284,613,332,603,337]))
  const mouth=new T.Shape()
  mouth.moveTo(-b/2,cap-spring)
  for(let j=0;j<=36;j++)mouth.lineTo(-b/2*Math.cos(j*pi/36),rise*Math.sin(j*pi/36))
  mouth.lineTo(b/2,cap-spring);mouth.closePath()
  f.solid(x,spring,-.497,new T.ExtrudeGeometry(mouth,{depth:.588,bevelEnabled:false}),stone)
  arc(f,x,spring,-.227,b-.083,rise-.042,.117,.582,lime,36)
  arc(f,x,spring,.121,b,rise,.491,.162,pale,36)
  for(let j=1;j<17;j++){
    const a=pi*j/17
    f.bar(x+Math.cos(a)*(b/2+.249),spring+(rise+.252)*Math.sin(a),.209,.49,.014,.017,0xb19f81,a)
  }
  f.box(x,(top+cap)*.5,-h/2,f.L+.065,top-cap,h,stone)
  f.box(x,cap-.078,-h/2,b+.077,.166,h-.023,lime)
  f.box(x,cap-.592,-h+.24,b+.028,1.203,.463,lime)
  f.box(x,cap-.227,-2.382,b+.014,.326,.299,lime)
  // The small image is on the beam at the far end, clear of the lamp.
  f.box(x,cap-.748,-h+.486,.463,.844,.093,black)
  surface(f,passage([457,296,477,296,478,342,457,342]),x,cap-1.147,-h+.537,.426,.807)
  annaWire(f,[[x+2.326,cap-.982,-2.74],[x+2.184,cap-.736,-2.74],[x+.931,cap-.461,-2.73]],.033,black)
  f.box(x+.912,cap-.471,-2.735,.472,.064,.168,slate,-.189)
  f.box(x+.91,cap-.496,-2.733,.386,.026,.132,ivory,-.189)
  f.box(x+2.304,cap-.966,-2.745,.099,.366,.174,slate)
  annaWire(f,[[x+2.278,cap-.97,-2.733],[x+2.266,cap-1.467,-2.689],
    [x+2.282,cap-1.592,-2.484],[x+2.312,cap-.872,-2.358]],.012,black,12)
  const y=g+5.118
  for(const v of [y,y+3.529,y+6.978]){
    ledge(f,x,v-.176,f.L,.23)
    sash(f,x,v+.037,1.647,2.583,forest)
    stoneRail(f,x,v,3.03)
    for(const s of sides)sash(f,x+s*2.668,v+.483,1.036,1.812,forest,'l')
  }
  ledge(f,x,top-.316,f.L,.347)
  const back=annaFrame(w,front(f.at(f.L,-h),f.at(0,-h)))
  for(const v of [y,y+3.529,y+6.978]){
    sash(back,x,v+.142,1.413,2.209,pine)
    for(const s of sides)sash(back,x+s*2.317,v+.39,1.031,1.761,pine,'l')
  }
  annaRail(back,x,y,2.56,black,.634)
  back.finish()
  f.finish()
}

function stPatrick(f,id,e){
  if(id===arch&&e===1){
    for(const v of [-13.914,-10.671,-7.471])ledge(f,5.55,v,11.019,.182)
    const y=f.grade(3.418)
    surface(f,corner([790,388,860,388,861,473,793,475]),3.418,y+1.233,.109,1.394,1.615)
    for(const s of sides)f.bar(3.418+s*.706,y+2.044,.14,.07,1.713,.083,oak)
    for(const x of [3.418,6.329])for(const v of [-12.971,-9.717,-6.472]){
      f.box(x,v+.856,.053,1.449,1.883,.105,pale)
      surface(f,corner([782,210,844,205,848,281,786,283]),x,v,.115,1.268,1.726)
    }
    units(f,9.209,-14.109,'ppp',ivory,2.379,3.421)
    annaWire(f,[[.119,y+3.373,.204],[4.528,y+3.184,.196],[8.642,y+3.008,.169],[11.088,y+3.096,.211]],.026,black)
  }else if(id===arch){
    units(f,2.425,-17.598,'giws',green)
    units(f,6.473,-17.598,'wigi',bone)
    units(f,9.585,-17.598,'lsls',grey,1.78)
    units(f,12.747,-17.598,'iigss',wine)
    grille(f,9.583)
  }else if(id===mary){
    for(const [x,p]of [[3.189,'igisisg'],[6.25,'sososos'],[9.114,'giwggii'],[12.15,'sllosls'],[14.276,'iigigig']])units(f,x,-18.957,p,forest,2.25)
    for(const x of [6.25,12.15])grille(f,x)
  }else if(id===steps){
    for(const x of [2.455,6.461,11.341])units(f,x,-20.044,x>10?'i-gils':'giigsl',x>10?forest:green,2.452)
    grille(f,8.679)
    const x=6.461,y=-16.786
    f.box(x+1.13,y+1.766,.184,.42,.702,.274,oak)
    surface(f,field('linen',[177,74,211,95,210,161,179,142]),x+1.13,y+1.416,.331,.43,.716)
    for(const [u,c,h]of [[-.81,0x245c69,1.368],[-.303,0xbab09b,.861],[.18,ivory,1.1],[.693,navy,.832]])
      f.bar(x+u,y+1.536-h/2,.859,.424,h,.033,c,.061)
    f.bar(x,y+1.548,.867,2.375,.021,.022,slate)
  }else{
    // Surveyed drop in the limestone wall below the flag brackets.
    const length=f.L,offset=e===1?1.142:.438
    for(let j=0;j<7;j++){
      const x=offset+j*3.232,y=f.grade(x)
      if(f.plan.doors.every(o=>Math.abs(o.centre-x)>o.width*.5+.794))grille(f,x,j%2?1.013:.718,j%2?1.208:.828)
      const base=e===1?-21.151:-20.949
      units(f,x,base,(e===1&&j<2)?'sossi':'sls',pine,1.74,3.865)
      if(j%2===1){
        f.box(x,base+2.958,.329,.072,.084,.681,black)
        annaWire(f,[[x,base+2.575,.026],[x,base+2.76,.281],[x,base+2.936,.537]],.026,black)
      }
      if(j<6&&f.plan.doors.every(o=>Math.abs(o.centre-x-1.422)>o.width/2+.255))f.box(x+1.422,(y+f.top(x))/2,.048,.247,f.top(x)-y,.106,old)
    }
    ledge(f,length/2,-17.568,length,.281)
    if(e===1)surface(f,field('masonry',[41,290,84,307,85,351,42,332]),10.838,f.grade(10.838)+1.1,.145,1.064,1.115)
  }
}

// Small folded leaves and petal faces share one material in this street.
// Curved strips let the geraniums droop over the lip and the taller
// strap leaves catch sun on either side of their central vein.
const foliage=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
foliage.name='Carmel Street leaves and blossoms'
function spray(f,x,y,d,seed){
  const pos=[],colour=[],idx=[]
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  function blade(u,v,w,angle,length,width,rise,bend,tint,fold=.15){
    const cs=Math.cos(angle),sn=Math.sin(angle),c=new T.Color(tint)
    const n=pos.length/3
    for(let j=0;j<=5;j++){
      const t=j/5,half=(.018+Math.sin(pi*t)**.76)*width*.5
      const z=v+rise*t+4*bend*t*(1-t)
      for(let k=-1;k<=1;k++){
        const light=(.59+t*.54)*(k===0?1.075:k<0?.915:1)
        pos.push(u+cs*length*t-sn*half*k,z+(1-Math.abs(k))*width*fold,w+sn*length*t+cs*half*k)
        colour.push(c.r*light,c.g*light,c.b*light)
        if(k===1||j===5)continue
        const m=n+j*3+1+k
        idx.push(m,m+1,m+3,m+1,m+4,m+3)
      }
    }
  }
  function blossom(u,v,w,r,c){
    for(let i=0;i<5;i++)blade(u,v,w,1.257*i+v,r*(.87+rand()*.29),r*1.064,
      r*(rand()*.618-.17),-r*.193,c,.05)
    f.ball(x+u,y+v+.003,d+w,r*.282,r*.198,r*.274,0xf3bd48,5)
  }
  function finish(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setAttribute('color',new T.Float32BufferAttribute(colour,3))
    g.setIndex(idx);g.computeVertexNormals()
    f.solid(x,y,d,g,foliage)
  }
  return {blade,blossom,finish,rand}
}
const shadow=new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,vertexColors:true,opacity:.42})
shadow.name='Carmel Street planter shade'
function contact(f,x,d,r){
  // Lift the contact shadow off the sloping terrain in concentric bands.
  const y=f.w.ground(...f.at(x,d)),g=new T.RingGeometry(.019,r*1.55,24,4).rotateX(-pi/2)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getZ(i)
    p.setY(i,f.w.ground(...f.at(x+a,d+b))-y+.019)
    const t=Math.max(0,Math.min(1,(Math.hypot(a,b)/r-.633)/.86))
    g.attributes.uv.setXY(i,t*t*(3-2*t),.5)
  }
  // The world batch carries RGB only. Bake the falloff into a radial UV
  // and reuse one tiny shadow texture across all of the clay pots.
  if(!shadow.alphaMap){
    const data=new Uint8Array(64*4)
    for(let j=0;j<64;j++)data.fill(Math.round(255*(1-j/63)),4*j,4*j+4)
    shadow.alphaMap=new T.DataTexture(data,64,1)
    shadow.alphaMap.magFilter=T.LinearFilter;shadow.alphaMap.needsUpdate=true
    shadow.color.setHex(0x352922)
  }
  f.solid(x,y,d,g,shadow)
}
function shrub(f,x,d,r,h,flower=false){
  const y=f.w.ground(...f.at(x,d)),bowl=r>.47
  const m=spray(f,x,y+.372,d,Math.round(x*2716)),{blade,blossom,rand}=m
  const taper=bowl?.619:.697
  const ring=[[.028,-.038],[taper,-.038],[taper,.021],[taper+.072,.063],[.91,.236],
    [.947,.315],[1.03,.337],[1.042,.367],[.976,.385],[.916,.368],[.889,.307]]
  contact(f,x,d,r)
  f.solid(x,y,d,new T.LatheGeometry(ring.map(([a,b])=>new T.Vector2(a*r,b)),28),clay)
  f.column(x,y+.351,d,r*.913,r*.913,.012,0x433427,24)
  f.column(x,y+.329,d,r*1.01,r*.964,.016,0xbd6944,24)
  f.column(x,y-.038,d,r*taper,r*(taper-.017),.108,0x663424,24)
  if(bowl)f.column(x,y+.014,d,r*.89,r*.77,.058,0x573527,24)
  const greens=[0x476332,0x648544,0x3e622b,0x376639,0x597443,0x284f29]
  const red=[0xb3201f,0xd83417,0xf35a28,0xe94727,0xd5342f]
  const tall=h>1&&r>.226,count=bowl?13:tall?4:6
  for(let k=0;k<count;k++){
    const a=k*2.399+x,span=r*(tall?.314:.98)*Math.sqrt((k+.4)/count)
    const u=Math.cos(a)*span,v=Math.sin(a)*span
    const top=h*(1-.397*k/count+rand()*.224)
    const base=[x+u*.256,y+.344,d+v*.228]
    annaWire(f,[base,[x+u*.48,y+.344+top*.63,d+v*.42],[x+u,y+.372+top,d+v]],tall?.016:.011,tall?0x745037:0x4b5e2e,6)
    if(tall){
      for(let j=0;j<11;j++){
        const l=.213+rand()*.406
        blade(u,top-.133*rand(),v,j*2.4+k,l,.045+rand()*.036,l*(rand()-.56),l*.377,greens[j%6],.24)
      }
    }else{
      for(let j=0;j<13;j++){
        const t=.212+.762*j/13,angle=j*2.399+k*1.29
        const l=(.097+rand()*.166)*(bowl?1.113:.845)
        blade(u*t,top*t,v*t,angle,l,l*(.396+rand()*.356),l*(.712*rand()-.494),l*.179,greens[(j+k)%6])
      }
      if(flower)for(let j=0;j<4;j++)blossom(u+rand()*.142-.071,top+.041*rand(),v+rand()*.116-.058,.031+rand()*.033,red[(j+k)%5])
    }
  }
  m.finish()
  f.w.block(...f.at(x,d),r*1.66,r*1.66,f.yaw)
}
function garland(f,x,y){
  const m=spray(f,x,y,.519,5729),{blade,blossom,rand}=m
  const colours=[0xebe6d5,0xb53a2b,0x5a62ab,0xf7af3e,0xe3d8d2,0x993e5f]
  for(let j=0;j<21;j++){
    const u=(j-10)*.053,v=.095+rand()*.052
    blade(u,v,0,j*2.399,.107,.057,.051,.016,j%2?0x354f25:forest)
    blossom(u,v+.022,.037,.037+rand()*.039,colours[(j*7+Math.floor(rand()*5))%6])
  }
  for(const s of sides)for(let j=0;j<12;j++){
    const u=s*(.229+rand()*.154),v=-.439-rand()*.287,d=rand()*.13-.368
    blade(u,v,d,j*2.399,.076,.047,-.081,.014,pine)
    blossom(u,v+.018,d,.044,s===1?ivory:0x993329)
  }
  m.finish()
}
function carmel(f,e){
  if(e===1){
    // The planter is offset from the street centre. Keep both passages.
    shrub(f,1.433,.413,.313,1.057)
    shrub(f,6.832,.398,.232,1.183)
    shrub(f,8.306,2.602,.515,.723,true)
    shrub(f,11.236,.403,.278,.758,true)
    const base=f.grade(5.113)
    for(const x of [3.118,5.701,8.217]){
      sash(f,x,base+1.265,1.219,2.231,bone)
      ledge(f,x,base+3.799,2.574,.219)
      units(f,x,base+4.172,'ssl',forest,1.927)
    }
    surface(f,lane([4,102,80,138,79,318,4,328]),.534,f.grade(.534)+1.768,.085,.724,.964)
    for(const [x,y,p,c]of [[11.815,-10.464,'sgo',green],[14.591,-10.464,'Ggi',green],
      [18.71,-10.942,'gsi',green],[23.093,-10.942,'ggo',green],[27.728,-10.942,'gig',forest],
      [31.215,-13.108,'si',grey],[33.969,-13.108,'gi',azure],[39.061,-13.108,'sg',forest],[42.453,-13.108,'wi',oak]])units(f,x,y,p,c,2.226)
    for(const x of [11.815,16.791,20.886,25.52,31.215,36.771])grille(f,x,.799,1.173)
    return
  }
  for(const [x,y,p,c]of [[2.277,-13.327,'sig',forest],[6.797,-13.327,'giw',navy],[10.44,-12.822,'igs',azure],
    [15.427,-11.526,'gio',navy],[20.534,-11.526,'sgi',azure],[23.779,-10.757,'lsw',bone],
    [26.352,-10.757,'Gsg',azure],[30.705,-10.757,'iig',pine],[35.351,-10.021,'gws',azure]])units(f,x,y,p,c,2.48)
  for(const x of [4.509,8.51,13.051,17.779,23.779,28.581,33.141,37.734])grille(f,x,.81,.994)
  const floor=f.grade(42.668)
  for(const [a,b,y]of [[38.55,40.42,floor+2.208],[40.42,44.133,floor+2.804],[44.133,46.58,floor+3.391]]){
    f.box((a+b)/2,y-2.087,.037,b-a,4.174,.077,0xd3c7aa)
  }
  for(const x of [39.613,43.646])units(f,x,-7.374,'ils',wine,2.003)
  // Buff repair plaster meets the weathered stone in several campaigns.
  surface(f,lane([587,252,636,234,643,404,588,439]),41.293,floor-.69,.083,1.726,3.475)
  surface(f,lane([787,169,907,134,903,497,811,398]),45.44,floor-.18,.083,2.227,3.565)
  const u=39.616
  annaGrate(f,u,f.grade(u)+1.153,.955,1.182)
  surface(f,lane([548,126,578,121,576,245,549,252]),u,f.grade(u)+3.975,.134,1.038,1.851)
  for(let j=0;j<20;j++)f.bar(u,f.grade(u)+4.018+j*.091,.158,1.054,.019,.066,wine,0,.31)
  const x=43.712,y=f.grade(x)+2.637,blue=0x54899c
  f.box(x,y+.621,.171,1.046,1.183,.358,blue)
  for(const s of sides)f.box(x+s*.451,y+.627,.371,.124,1.175,.135,blue)
  f.box(x,y+1.283,.249,1.225,.13,.578,blue)
  f.box(x,y+.067,.245,1.209,.141,.569,blue)
  f.box(x,y+1.497,.216,.039,.338,.036,blue)
  f.box(x,y+1.545,.216,.215,.035,.036,blue)
  const tip=new T.Shape()
  tip.moveTo(-.525,0);tip.lineTo(.525,0);tip.lineTo(.039,-.727);tip.lineTo(-.039,-.727)
  tip.closePath()
  f.solid(x,y,.079,new T.ExtrudeGeometry(tip,{depth:.212,bevelEnabled:false}),blue)
  surface(f,field('niche',[78,120,223,117,228,268,76,267]),x,y+.11,.449,.974,1.115)
  f.box(x,y-.907,.107,.241,.226,.055,0x655449)
  garland(f,x,y)
  shrub(f,45.173,.476,.284,.798)
  shrub(f,42.538,.41,.189,1.021,true)
  shrub(f,41.994,.478,.203,.792)
  // Side panel of the first projecting blue box looking downhill.
  const patch=lane([445,118,483,119,482,219,447,218])
  surface({solid:(u,v,d,g,m)=>f.solid(36.652,v,.447-u,g.rotateY(pi/2),m)},patch,0,-9.978,0,.683,2.31)
}
function lucia(f){
  // Downhill along the east wall from the corner supermarket.
  food(f,f.plan.doors.at(-1))
  for(const x of [2.446,5.541,9.796,13.891])units(f,x,x>12?-17.64:-18.391,x===9.796?'s-gs':'igs',x===13.891?azure:bone,2.43)
  gallery(f,9.796,-15.134,3.86,bone,5,2.626,.876)
  surface(f,field('ochre',[130,120,211,94,211,188,129,212]),9.796,-15.038,.951,3.709,2.359)
  for(const x of [16.237,20.332,24.2,29.2,33.486,36.91])grille(f,x,.77,1.08)
  units(f,18.177,-17.083,'iwl',grey,2.247)
  units(f,22.091,-16.335,'giss',forest,2.727)
  units(f,26.713,-16.067,'isgs',navy,2.393)
  const floor=-15.024
  gallery(f,31.482,floor,3.355,pine,4,2.563,.888)
  surface(f,field('stair',[34,220,158,246,160,349,27,337]),31.482,floor+.093,.969,3.244,2.359)
  units(f,31.482,floor+3.347,'igs',bone,2.406)
  units(f,35.475,floor+.468,'i-ss',pine,2.23)
  gallery(f,35.475,floor+3.815,3.376,grey,4,2.594,.927)
  surface(f,field('stair',[161,113,259,157,261,243,164,207]),35.475,floor+3.929,1.008,3.297,2.368)
  units(f,38.821,-12.586,'slisw',ivory,1.917)
  units(f,41.908,-12.586,'pssiw',forest,2.794)
}
export function zekkaStreet(w,face,id,e,bays){
  const plan=plans.get(id*10+e)
  if(!plan)return false
  // The fourth edge of this arch block is behind the white passage wall.
  if(id===arch&&e===2)return true
  const f=annaFrame(w,face)
  f.bays=bays;f.plan=plan;f.end=id===east&&e===0?f.L-4.016:f.L
  f.top=x=>bays[Math.min(bays.length-1,Math.max(0,Math.floor(x*bays.length/f.L)))].roof
  surround(f)
  if(id===south)mintSlope(f)
  else if(id===zekka&&e===3)lucia(f)
  else if((id===zekka&&e===1)||(id===east&&e===3))carmel(f,e)
  else if((e===3&&id!==arch)||e===0)northMint(f,id)
  else stPatrick(f,id,e)
  f.finish()
  return true
}
