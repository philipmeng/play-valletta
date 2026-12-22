import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'
import {annaDoor,annaPipe,annaUnit,annaGrate,annaWire} from './annaStreet.js'
import {ursulaFrame,gallery,metal,sash,ledge,pots} from './ursulaCentral.js'

// Triq San Duminku. The east fronts run from Merchants towards St Paul,
// the six western fronts return in the other direction. Keep the glazed
// shrine and the existing frontage opposite the basilica on their own walls.
const stone='stone',old='dark',pale='light',pair=[-1,1]
const fir=0x285040,reed=0x717b66,slate=0x536170,silver=0xb0aaa0,black=0x252526
const gold=0xa98855,umber=0x72442c,ivory=0xd9d5b9,cream=0xeae2cd,bronze=0x6c5333
const ink=0x342f2c,merlot=0x761f29,red=0x8c2d34,reveal=0x4b161b,pearl=0xfff2dc
const baker=730422577,neighbour=730422573,quay=730422574,N=27.597
// [edge, surveyed roof groups in the original cell order, openings]
// The change of masonry immediately to the right of the bakery is where
// the long block meets the next footprint. No cuts cross a plot boundary.
const lots={
  [baker]:[3,[10.992,10.992,8.36,8.36,7.54,7.54,7.54],[
    [3.564,2.056,1.052,4.041,0x332920,1.014],[9.343,1.41,.89,3.283,0x495140,.568],
    [14.235,1.542,.804,3.11,reed,.364],[20.638,1.303,.872,2.926,0x70503b],
    [25.431,1.297,.752,2.822,umber],[N,2.003,4.181,2.416,merlot]]],
  [neighbour]:[4,[7.54,7.54],[[1.167,1.218,.78,2.688,slate,.581],[6.427,1.39,.859,2.988,fir,.37]]],
  [quay]:[0,[8.395,8.395,8.395],[[2.913,1.414,.829,3.158,0x534533,.638],[8.096,1.397,.805,2.891,slate]]],
  730425517:[2,[10.57],[[2.279,1.36,.799,3.023,fir,.488]]],
  730425530:[0,[10.57],[[1.611,1.449,.81,3.162,0x6d4534,.327]]],
  730425518:[0,[10.57,10.57],[[2.537,1.281,.768,2.792,0x30443d],[7.14,1.588,.858,3.273,0x4d423a,.696]]],
  730425519:[0,[10.57,10.57],[[1.535,1.273,.789,2.957,0x6c4836],[5.502,1.326,.846,3.093,slate,.554]]],
  730425531:[5,[10.57,10.57,10.57],[[2.11,1.501,.899,3.24,fir,.589],[8.448,1.339,.828,3.068,0x624233,.386]]],
  730425532:[3,[12.167,14.25,14.25,14.25],[[2.624,1.454,.819,3.311,0x5a4c42,.661],
    [7.141,1.325,.776,2.935,reed],[11.31,1.592,.913,3.527,0x513929,.766]]]
}
const match=(id,edge)=>lots[id]?.[0]===edge?lots[id]:undefined
export function nenuCuts(id,edge){
  return match(id,edge)?.[2].map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
export function nenuRoofs(id,edge,bays){
  const row=match(id,edge)
  if(!row)return
  for(const [i,bay] of bays.entries()){bay.roof=row[1][i]??row[1].at(-1);bay.seed=1}
}

const restaurant=q=>['nn-bakery',1280,960,q]
const corner=q=>['do-corner',1280,1919,q]
const plaster=restaurant([200,125,283,133,282,290,194,289])
const archRoom=restaurant([956,207,1123,196,1110,480,951,491])
const stoneLight=corner([869,424,922,440,922,590,874,572])
const blind=corner([962,697,1004,707,1003,793,962,793])
const timber=corner([1040,117,1064,97,1065,192,1041,219])
const edgeShade=corner([986,932,1037,940,1040,999,988,1000])

function shape(f,u,y,d,points,depth,c,holes=[]){
  const path=pts=>pts.map(([x,v])=>new T.Vector2(x,v))
  const s=new T.Shape(path(points))
  s.holes=holes.map(pts=>new T.Path(path(pts)))
  f.solid(u,y,d,new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:5}),c)
}

function panel(f,x,y,d,b,h,c,trim,t=.033){
  f.bar(x,y,d,b,h,.046,c)
  for(const s of pair){
    f.bar(x+s*(b-t)*.5,y,d+.032,t,h,.04,trim)
    f.bar(x,y+s*(h-t)*.5,d+.032,b,t,.04,trim)
  }
}

// Built-up lettering and the two half crosses stand clear of a shallow
// bowed fascia. The face photographed in 2026 supersedes the baker logo.
function nameboard(f,x,y){
  const h=.352,unit=.158,gap=.039
  const letters={
    T:[[0,1],[1,1],[1,.81],[.69,.81],[.69,0],[.306,0],[.306,.81],[0,.81]],
    A:[[0,0],[.249,1],[.755,1],[1,0],[.675,0],[.628,.214],[.362,.214],[.327,0]],
    "'":[[0,1],[.404,1],[.404,.824],[.09,.673],[0,.735],[.181,.823],[0,.823]],
    N:[[0,0],[0,1],[.329,1],[.673,.45],[.673,1],[1,1],[1,0],[.683,0],[.331,.55],[.331,0]],
    E:[[0,0],[0,1],[.945,1],[.945,.813],[.351,.813],[.351,.595],[.886,.595],[.886,.414],[.351,.414],[.351,.194],[.958,.194],[.958,0]],
    U:[[0,1],[.347,1],[.347,.259],[.407,.175],[.593,.175],[.648,.263],[.648,1],[1,1],[1,.201],[.888,.069],[.687,0],[.319,0],[.112,.069],[0,.201]]
  }
  let start=-.689
  for(const letter of "TA'NENU"){
    const path=a=>a.map(([i,j])=>[i*unit+j*.083,j*h])
    shape(f,x+start,y+.285,.469,path(letters[letter]),.044,pearl,
      letter==='A'?[path([[.412,.394],[.594,.394],[.496,.755]])]:[])
    start+=(letter==="'"?.403:1)*unit+gap
  }
  for(const s of pair){
    const half=[[0,.097],[.11,.186],[.147,.181],[.072,.057],[.218,.092],[.148,.006],[.221,-.092],[.071,-.047],[.136,-.179],[.102,-.18],[0,-.086]]
    shape(f,x+s*.948,y+.459,.469,half.map(([a,b])=>[-s*a,b]),.036,pearl)
  }
  const crown=(a,b)=>Array.from({length:19},(_,j)=>[(j/9-1)*1.038,a+b*(1-(j/9-1)**2)])
  const path=crown(.764,.109)
  shape(f,x,y,.075,[[-1.038,.089],[1.038,.089],...path.slice().reverse()],.394,merlot)
  for(const [v,t,d,c] of [[.746,.082,.063,red],[.814,.042,.093,reveal],[.848,.026,.124,merlot]]){
    const pts=crown(v,.109)
    shape(f,x,y,.427,[...pts,...pts.slice().reverse().map(([a,b])=>[a,b+t])],d,c)
  }
  f.bar(x,y+.142,.472,2.098,.064,.092,red)
  for(const s of pair)f.bar(x+s*.982,y+.448,.476,.068,.626,.089,red)
}

function herb(f,u,y,d,h,r){
  f.column(u,y+h*.491,d,r,r*.67,h,0xb18a5d,12)
  f.column(u,y+h*.931,d,r+.02,r+.017,.059,0xc5a575,12)
  f.column(u,y+h,d,r*.93,r*.935,.014,ink,12)
  f.column(u,y+h*1.5,d,.021,.033,h,0x674628,6)
  for(let i=0;i<11;i++){
    const a=i*2.4,v=(i%3)*.037
    f.ball(u+.109*Math.cos(a),y+h*2.04+v,d+.096*Math.sin(a),.089+v,.114,.102,
      [0x647033,0x455a2c,0x6f783c,0x354d24][i%4],6)
  }
}

// The sliding door and the woven threshold mat carry the same small
// semicircular stamp. Print it on the surfaces, separate from the relief
// lettering overhead. A soft amber wash takes the edge off the deep recess.
function lettering(f,x,y){
  const c=document.createElement('canvas')
  c.width=512;c.height=250
  const k=c.getContext('2d')
  k.textAlign='center';k.textBaseline='middle';k.fillStyle=k.strokeStyle='#ffffff'
  k.lineWidth=8;k.beginPath();k.arc(256,186,168,Math.PI*1.119,Math.PI*1.881);k.stroke()
  k.font='italic 900 106px Arial,sans-serif';k.fillText('TA’ NENU',256,161,467)
  k.font='bold 29px Georgia,serif';k.fillText('M A L T A',256,75,198)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  for(const mat of [true,false]){
    const g=mat?new T.PlaneGeometry(.901,.426).rotateX(-Math.PI/2):new T.PlaneGeometry(.45,.229)
    const m=new T.MeshLambertMaterial({name:mat?'Ta’ Nenu · threshold mat':'Ta’ Nenu · glass etching',
      map,color:mat?0xb44a36:0xffe6bb,transparent:true,depthWrite:false,opacity:mat?.828:.719})
    f.solid(x+(mat?0:.517),y+(mat?.082:1.55),mat?-.494:-1.814,g,m)
  }
  const lamp=document.createElement('canvas');lamp.width=lamp.height=96
  const p=lamp.getContext('2d'),g=p.createRadialGradient(48,48,0,48,48,48)
  g.addColorStop(0,'rgba(255,224,154,.89)');g.addColorStop(.157,'rgba(255,181,93,.42)')
  g.addColorStop(.5,'rgba(255,151,44,.1)');g.addColorStop(1,'rgba(255,128,45,0)')
  p.fillStyle=g;p.fillRect(0,0,96,96)
  const halo=new T.CanvasTexture(lamp);halo.colorSpace=T.SRGBColorSpace
  const m=new T.MeshBasicMaterial({name:'Ta’ Nenu · entrance lamps',map:halo,transparent:true,depthWrite:false,
    blending:T.AdditiveBlending,side:T.DoubleSide})
  for(const u of [-.667,0,.667])f.solid(x+u,y+2.296,.377,new T.PlaneGeometry(.481,.218),m)
  f.solid(x+.248,y+2.096,-3.902,new T.PlaneGeometry(1.05,1.248),m)
  f.solid(x-.741,y+1.934,-1.261,new T.PlaneGeometry(.584,.672).rotateY(.981),m)
}

function vestibule(f,x,y,b,d){
  const {box,bar}=f
  box(x,y+.012,-d*.495,b,.121,d+.018,0x47312a)
  box(x,y+.041,.142,b+.084,.117,.432,pale)
  box(x,y+.067,-.503,b-.31,.018,.796,0x4d2325)
  for(const s of pair){
    bar(x+s*(b-.351)*.5,y+.079,-.51,.015,.012,.737,0x89634d)
    bar(x,y+.079,-.509+s*.355,b-.342,.012,.017,0x89634d)
  }
  // The landing is glazed over the bakery display. The warm arch and bar
  // are on separate planes well behind a sliding sheet of glass.
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
    const u=x+(i-1)*.633,t=-1.223-j*.505
    box(u,y+.052,t,.614,.062,.49,0x81775e)
    bar(u,y+.086,t,.567,.015,.441,i===2?0xa48f61:0xc7b886)
  }
  for(const s of pair){
    box(x+s*(b*.5-.021),y+1.259,-2.092,.057,2.312,d-.03,stone)
    for(let i=0;i<5;i++)bar(x+s*(b*.5-.057),y+.346+i*.45,-2.062,.011,.011,d-.116,0x968363)
    bar(x+s*.945,y+.147,-2.091,.055,.147,d-.045,oldBrass)
  }
  const plinth=-d+.046
  box(x,y+1.216,plinth,b,2.401,.073,0x705333)
  surface(f,archRoom,x+.26,y+.116,plinth+.05,1.296,1.956,null,.588)
  arc(f,x+.26,y+1.487,plinth+.104,1.302,.584,.104,.116,pale)
  surface(f,plaster,x-.675,y+.081,plinth+.061,.555,2.246)
  for(const s of pair)bar(x+.26+s*.685,y+.796,plinth+.117,.105,1.524,.114,gold)
  bar(x+.241,y+2.188,plinth+.196,.33,.055,.123,0xffd582)
  box(x,y+2.345,-d*.51,b,.116,d-.09,0x866747)
  for(const v of [-1.946,-2.671,-3.413])bar(x,y+2.273,v,b,.072,.113,0x493629)
  const plaque=new T.PlaneGeometry(.341,.574,2,2).rotateY(Math.PI/2)
  const uv=plaque.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,(500+82*uv.getX(i))/1280,1-(370-143*uv.getY(i))/960)
  f.solid(x-.929,y+1.612,-1.261,plaque,'nn-bakery')
  bar(x-.851,y+1.987,-1.261,.174,.031,.261,bronze)
  bar(x-.776,y+1.964,-1.261,.047,.027,.225,0xffdaa7)
  herb(f,x-.699,y+.101,-2.421,.698,.192)
  herb(f,x-.357,y+.101,-2.219,.235,.142)
  const door=-1.838
  bar(x,y+2.168,door,b-.066,.092,.075,0x6e6557)
  bar(x,y+.116,door,b-.066,.029,.049,silver)
  glass(f.w,f,x+.443,y+.119,door,.943,2.019)
  bar(x+.443,y+.567,door,.94,.431,.016,0xb79d76)
  bar(x-.026,y+1.115,door,.019,1.997,.024,0x9e947d)
  for(const u of [x+.157,x+.216])bar(u,y+1.108,door+.047,.022,.41,.035,0xd8cfaf)
  f.column(x-.901,y+.512,-.168,.021,.029,.909,oldBrass,8)
  f.column(x-.901,y+.129,-.168,.095,.104,.048,bronze,10)
  f.ball(x-.901,y+.973,-.168,.043,.038,.043,gold,7)
}
const oldBrass=0x785b37

function entrance(f,cut){
  const {centre:x,width:b,depth:d,height:h}=cut,y=f.grade(x)
  const a=y+h,box=f.box,bar=f.bar
  vestibule(f,x,y,b,d)
  lettering(f,x,y)
  for(const s of pair){
    const u=x+s*1.196
    box(u,y+1.221,.153,.388,2.483,.356,merlot)
    panel(f,u,y+1.491,.342,.298,1.442,merlot,red,.036)
    arc(f,u,y+2.113,.37,.231,.138,.031,.066,red,9)
    bar(u,y+.354,.201,.409,.738,.431,merlot)
    for(const [v,k,z]of [[.706,.033,.474],[.741,.044,.436],[2.376,.035,.432]])
      bar(u,y+v,z*.447,.421,k,z,red)
    for(const t of pair)for(let j=0;j<3;j++)bar(u+t*(.132+.013*j),a-.109,.379-j*.029,.029,.203+j*.051,.079,red)
    for(const t of [-1,1])bar(u,a-.122,.384,.116,.028,.042,reveal,t*.788)
    box(u,a+.445,.227,.413,.816,.449,merlot)
    panel(f,u,a+.448,.447,.349,.657,reveal,red,.041)
    for(const [v,k,w,z,c]of [[.773,.059,.442,.49,red],[.824,.061,.471,.528,merlot],[.867,.039,.542,.601,reveal],[.899,.031,.572,.642,merlot]])
      bar(u,a+v,z*.473,w,k,z,c)
    // Paired security domes and small rectangular floodlights on the caps.
    box(u,a+1.018,.147,.186,.213,.145,0xc9c6b8)
    f.column(u,a+.989,.277,.097,.08,.078,0xddd9cc,9)
    f.ball(u,a+.954,.277,.066,.065,.065,ink,8)
    box(u+s*.188,a+.976,.318,.181,.129,.097,0x584f43,0,-.281)
    box(u+s*.188,a+.959,.374,.149,.085,.032,0xf7dfac,0,-.281)
  }
  for(const [v,k,w,z,c]of [[-.069,.064,2.708,.43,merlot],[-.019,.045,2.767,.475,reveal],
    [.022,.043,2.801,.511,red],[.074,.067,2.884,.571,merlot],[.119,.035,2.924,.622,red]])
    bar(x,a+v,z*.479,w,k,z,c)
  for(const u of [-.667,0,.667])f.column(x+u,a-.107,.312,.048,.053,.024,0xffedbe,12)
  nameboard(f,x,a)
  bar(x+.48,a-.161,-.068,.965,.138,.107,red)
  for(const u of [-.02,.02])f.ball(x+.487+u,a-.157,-.012,.015,.013,.011,ink,6)
  for(const [u,v,b,h]of [[x+1.396,3.999,.207,.36],[x+1.17,3.625,.227,.224],[x+1.497,2.779,.175,.213]]){
    box(u,y+v,.124,b,h,.174,0xdedcce)
    bar(u,y+v+.019,.218,b*.629,.035,.01,0x78766d)
  }
  annaWire(f,[[x+1.38,a+.552,.212],[x+1.372,y+3.715,.183],[x+1.329,y+4.052,.089],[x+1.292,y+5.707,.102]],.014,0x463d2e)
}

// Timber double door to the left. The later view shows varnished wood
// under the same scroll light as the green door in the earlier DINE view.
function number142(f,cut){
  const {centre:x,width:b,depth:d}=cut,y=f.grade(x),z=-d+.079
  const {box,bar}=f
  box(x,y+.069,-d*.449,b+.031,.158,d+.374,pale)
  box(x,y+1.492,z-.055,b,2.781,.09,ink)
  for(const s of pair){
    const u=x+s*b*.249
    bar(u,y+1.223,z,b*.492,2.184,.063,0x774926)
    for(let k=0;k<5;k++)bar(u+(k-2)*.113,y+.392,z+.044,.107,.476,.027,[0x885636,0x94613b,0x835130][k%3])
    for(const [v,h]of [[.865,.501],[1.756,.962]])panel(f,u,y+v,z+.051,.524,h,0x87512b,0x643e20,.053)
    for(const [v,t]of [[1.271,.205],[1.227,.179],[1.194,.146]]){
      f.solid(u,y+1.267,z+.133+(1.271-v),new T.TorusGeometry(t,.025,6,19),t===.179?0xa07040:0x6a3f1c)
    }
    f.solid(u,y+1.267,z+.123,new T.CircleGeometry(.16,18),0x8f5e32)
    f.ball(u,y+1.267,z+.188,.073,.072,.069,cream,9)
    bar(x+s*(b/2+.08),y+1.394,.045,.156,2.952,.153,0xd5c7a9)
    const v=y+2.55
    for(const t of pair){
      annaWire(f,[[x+s*.611,v+t*.16,z+.085],[x+s*.351,v+t*.206,z+.085],[x+s*.098,v+t*.118,z+.085],
        [x+s*.108,v+t*.047,z+.085],[x+s*.188,v+t*.068,z+.085],[x+s*.144,v+t*.105,z+.085]],.014,ironColour,10)
      bar(x+s*.322,v,z+.083,.688,.018,.026,0x927455,t*.469)
    }
  }
  bar(x,y+2.338,z+.015,b,.066,.096,0x624121)
  box(x,y+2.923,.057,b+.411,.213,.184,pale)
  const c=document.createElement('canvas')
  c.width=198;c.height=107
  const k=c.getContext('2d')
  k.fillStyle='#f4ebcf';k.fillRect(0,0,c.width,c.height)
  k.strokeStyle='#6c5645';k.lineWidth=4;k.strokeRect(6,6,186,95)
  k.font='italic bold 82px Georgia,serif';k.textAlign='center';k.fillStyle='#3a3529';k.fillText('142',99,82)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  f.solid(x,y+2.923,.156,new T.PlaneGeometry(.172,.103),new T.MeshStandardMaterial({map,name:'Baked enamel · 142'}))
}
const ironColour=0x4d4131

// A narrow chevron in coloured glass crosses the cream four-light windows.
// The paired lights immediately above 142–143 are visible in both 2026 views.
function chevron(f,x,y,w=1.698,h=1.81,closed=true){
  const {bar,box}=f,step=w/4
  box(x,y+h/2,.051,w+.287,h+.266,.087,pale)
  bar(x,y+h/2,.112,w,h,.066,0x4e473b)
  for(let j=0;j<4;j++){
    const a=x+(j-1.5)*step,s=j%2?-1:1
    if(closed||j!==1){
      bar(a,y+h/2,.161,step-.038,h-.019,.032,j%3===1?0xb48355:0x9a6941)
      for(let k=-1;k<2;k++)bar(a+k*.094,y+h/2,.18,.023,h-.023,.015,j%2?0x906242:0xad794e)
    }else surface(f,edgeShade,a,y,.151,step,h)
    bar(a,y+.627,.196,step+.028,.139,.029,0x855436,-s*.372)
    for(const v of [.559,.7])bar(a,y+v,.219,step+.028,.025,.038,cream,-s*.372)
  }
  glass(f.w,f,x,y+.039,.216,w-.061,h-.069)
  for(let j=0;j<=4;j++)bar(x+(j-2)*step,y+h/2,.227,j===2?.085:.061,h,.062,cream)
  for(const v of [0,h])bar(x,y+v,.223,w,.066,.083,cream)
  box(x,y-.056,.132,w+.329,.12,.282,0xc2b99e)
}

function brace(f,u,y,b=.239,d=.716){
  const p=new T.Shape()
  p.moveTo(.005,0);p.lineTo(d,0);p.lineTo(d,-.107)
  p.bezierCurveTo(.75*d,-.255,.693*d,-.367,.093,-.627)
  p.lineTo(.005,-.627);p.closePath()
  f.solid(u+b/2,y,.052,new T.ExtrudeGeometry(p,{depth:b,bevelEnabled:false,curveSegments:6}).rotateY(-Math.PI/2),stone)
  f.box(u,y-.061,d*.497,b+.057,.128,d+.117,pale)
}
function lace(f,x,y,w,c,d){
  const {bar}=f,n=12,t=w/n
  f.box(x,y-.075,d*.477,w+.211,.151,d+.107,stone)
  for(const s of pair){
    brace(f,x+s*(w*.5-.124),y-.135,.185,d*.867)
    for(let i=0;i<5;i++)bar(x+s*w*.5,y+.511,(i+.55)*d/5,.021,.987,.023,c)
    bar(x+s*w*.5,y+.944,d*.486,.033,.049,d,c)
  }
  for(const v of [.05,.257,.743,.948])bar(x,y+v,d,w+.03,v>.9?.052:.026,.044,c)
  for(let j=0;j<=n;j++){
    const a=x+(j-n*.5)*t
    bar(a,y+.494,d,.023,.919,.026,c)
    if(j===n)continue
    for(const v of [.146,.845])f.solid(a+t*.5,y+v,d,new T.TorusGeometry(t*.391,.012,3,8).scale(1,1.37,1),c)
    if(j%2===0)for(const s of pair)bar(a+t,y+.5,d,.027,.504,.024,c,s*.641)
  }
}

function merchantArch(f){
  const a=3.564,base=f.grade(a),{box,bar}=f,L=8.377
  surface(f,stoneLight,1.051,base+.117,.025,1.81,9.761)
  for(const v of [5.754,9.686,13.96])ledge(f,1.356,base+v,2.657,.179)
  for(const [v,b,t]of [[9.489,8.379,.117],[13.437,8.379,.104],[13.588,8.379,.149],[13.761,8.379,.098]])
    box(L/2,base+v,.086,b,t,.23,v===13.588?pale:stone)
  for(const s of pair){
    for(let j=0;j<8;j++)box(a+s*1.154,base+.178+j*.379,.117,.255,.365,.193,j===1||j===5?pale:stone)
    box(a+s*1.132,base+3.021,.175,.392,.108,.287,pale)
  }
  arc(f,a,base+3.027,.122,2.227,1.096,.179,.211,stone)
  arc(f,a,base+3.027,.207,2.416,1.195,.068,.085,pale)
  box(a,base+4.151,.202,.246,.271,.219,pale)
  for(let j=0;j<4;j++){
    const x=a-.025*j,t=base+4.941+4.066*j
    const h=j===0?2.684:2.448
    if(j<2){
      box(x,t+h*.5,.075,1.598,h+.241,.139,stone)
      surface(f,blind,x,t,.167,1.377,h)
      for(const k of [-1,0,1])bar(x+k*.664,t+h*.5,.192,.067,h,.073,0xa69368)
      for(let k=1;k<24;k++)bar(x,t+k*h/24,.191,1.355,.023,.031,0xaa9976)
    }else sash(f,x,t+.065,1.248,h-.101,j===2?0xb39e77:ivory)
    lace(f,x,t,1.932,j===0?0x937248:j===1?0xae8d52:j===2?0xbdaf88:0x8d7958,j<2?.549:.748)
    if(j===2)ledge(f,x,t+h+.267,1.739,.286)
    if(j===0||j===2)ledge(f,x,t-.134,2.319,.416)
    sash(f,7.011,t+.149,1.172,1.979,reed,j===1?'l':'')
    if(j>0)metal(f,7.011,t+.107,1.823,0x746248,.632)
  }
  annaGrate(f,6.971,base+.696,1.188,2.451)
  // The projecting ground-floor corner of the abutting palazzo is weathered
  // and almost blank. Keep the central carriageway clear of additional props.
  annaPipe(f,5.582,base+.01,19.659,0x5d4f43)
  annaWire(f,[[.107,base+5.867,.131],[1.646,base+5.817,.141],[2.319,base+6.116,.16],[2.755,base+7.417,.128]],.014,ink)
}

function lowerLights(f,x,h=1.574,b=1.12,base=.749){
  const y=f.grade(x)+base
  sash(f,x,y,b,h,slate)
  for(let j=-3;j<=3;j++)f.bar(x+j*b*.14,y+h*.5,.267,.022,h,.023,ink)
  for(const a of [.189,.838])f.bar(x,y+h*a,.265,b,.028,.035,ink)
}

function bakerWall(f){
  merchantArch(f)
  const {box}=f,y=f.grade(N)
  // The long cornice breaks at the junction between the older stone wall
  // and the lighter façade behind the restaurant.
  lowerLights(f,11.879,1.992,1.113)
  lowerLights(f,16.925,2.09,1.436)
  lowerLights(f,22.989,1.872,1.128,.736)
  for(const [u,b]of [[19.201,1.175],[21.919,.902],[23.921,1.247],[26.333,.401],[29.002,.422]]){
    box(u,y+1.631,.032,b,3.747,.034,0xc7bfa9)
  }
  box(23.991,y+3.423,.028,10.493,.792,.027,0xc5bfaf)
  box(23.991,y+3.849,.104,10.509,.099,.239,0xc1bcae)
  for(let j=0;j<4;j++){
    const a=y+3.939+j*3.135
    for(const [k,x]of [20.12,22.329,24.508,26.717].entries()){
      if(!j)chevron(f,x,a,k===3?1.776:1.743,1.937,k!==2)
      else{
        if(k===1&&j===1)gallery(f,x,a-.01,2.752,ivory,5,2.34,.746)
        else sash(f,x,a+.052,k===3?1.505:1.165,1.931,k===2?reed:ivory,(j+k)%4===2?'l':'')
        if(k===3&&j===2)metal(f,x,a,1.956,0x524f44,.485)
      }
    }
    const v=y+4.169+j*3.202
    if(j<3)gallery(f,14.237,v,2.603,[0x73513c,0x8a674d,0xb3a17d][j],4,2.45,.789)
    else sash(f,14.237,v,1.392,1.958,0x5c4b36,'o')
    sash(f,9.636,v+.081,1.132,2.116,0x536248,j===1?'o':'')
    sash(f,11.814,v+.197,.788,1.456,reed,j===0?'l':'')
    sash(f,16.922,v+.202,1.304,1.926,slate)
    if(j===1||j===2)metal(f,16.922,v,2.214,ink,.558,j===1)
  }
  annaPipe(f,18.051,y+.106,15.981,0x745341)
  annaPipe(f,8.386,y-.072,16.791,0x63533c)
  annaUnit(f,12.638,y+7.039)
  annaUnit(f,28.424,y+6.271)
  annaWire(f,[[18.346,y+3.807,.141],[24.319,y+3.736,.153],[28.968,y+3.796,.149]],.016,ink)
}

// Small pale-painted arch immediately on the St Paul side of the baker.
// The more recent oblique photograph shows grey leaves, with the earlier
// fan grille retained. No unconfirmed business names on the other houses.
function nextDoor(f){
  const {box,bar}=f,x=1.167,y=f.grade(x),v=y+2.107
  for(const s of pair){
    box(x+s*.724,y+1.071,.075,.223,2.214,.172,pale)
    bar(x+s*.713,y+1.054,.18,.197,2.111,.043,0xeee5cd)
    for(const k of [-1,1]){
      const u=x+s*(.222+.109*k)
      annaWire(f,[[u+s*.101,v+.021,-.61],[u+s*.065,v+.244,-.613],
        [u-s*.066,v+.245,-.616],[u-s*.069,v+.165,-.611],[u,v+.161,-.607]],.014,black,9)
    }
  }
  arc(f,x,v,.114,1.226,.586,.215,.189,0xeee5cd)
  box(x,y+.044,.178,1.339,.104,.435,0xb7ae99)
  lowerLights(f,3.792,1.62,1.273,1.006)
  annaGrate(f,8.271,y+.451,.772,1.621)
  for(let j=0;j<4;j++){
    const a=y+3.861+j*3.194
    sash(f,x,a+.291,1.377,j?1.941:1.328,silver,j===2?'l':'')
    sash(f,3.799,a+.185,1.021,1.921,slate,j===2?'o':'')
    if(!j||j===2)metal(f,3.799,a,1.916,ink,j?.738:.435,!j)
    if(j<2)gallery(f,6.827,a,2.815,j?ivory:0x536155,4,2.49,.825)
    else sash(f,6.827,a+.171,1.237,1.893,reed,j===2?'l':'')
  }
  annaPipe(f,8.777,y-.354,16.549,0x70574a)
  annaUnit(f,5.211,y+3.346)
}

function paulSide(f){
  const {box}=f,y=f.grade(10.38)
  // VAL 71. The iron balcony at +0.90 returns 2.56 m onto this wall.
  // Its swept deck and rail are single pieces in the St Paul model.
  for(let j=0;j<27;j++)box(f.L-.332,y+.154+.33*j,.065,.661,.311,.156,pale)
  for(const x of [1.026,5.558,10.323])lowerLights(f,x,x===1.026?1.797:1.991,x===1.026?.709:1.081,.725)
  for(let j=0;j<4;j++){
    const a=y+3.706+j*3.479
    sash(f,1.275,a+.196,.949,1.749,slate,j===0?'l':'')
    if(j===0||j===3){
      sash(f,3.161,a+.047,1.206,2.031,reed)
      if(j===0)metal(f,3.161,a,1.923,ink,.724,true)
    }else gallery(f,3.319,a,2.498,0x7b817c,4,2.55,.79)
    sash(f,5.714,a+.167,1.185,1.845,reed,j===2?'l':'')
    if(j===1)metal(f,5.714,a,1.771,0x7d776a,.523)
    if(j===3)gallery(f,7.891,a,2.619,0x554d3e,4,2.417,.801)
    else{
      sash(f,8.097,a+.013,1.166,2.144,ink,j===1?'l':'')
      if(j===0||j===2)metal(f,8.097,a,1.905,ink,.718)
    }
    if(j===2){
      sash(f,f.L-1.394,1.009,1.14,2.539,0x563e2e)
      ledge(f,f.L-1.394,3.766,1.635,.324)
    }else if(j<2)sash(f,10.441,a+.164,1.146,1.784,0x4c4741,j?'l':'')
  }
  annaPipe(f,6.913,y+.117,17.672)
  annaUnit(f,4.702,y+2.81)
  for(const h of [3.297,6.827])ledge(f,9.543,y+h,5.215,.208)
  for(const h of [6.338,7.675])ledge(f,f.L-1.352,h,2.704,.224)
}

// The western parcels have a common, level roof for most of their
// length. The tall house with the diagonal niche is a separate volume.
// First character on each line describes the first upper opening.
const west={
  730425517:[[2.269,'rssl',fir,1.824]],
  730425530:[[1.652,'sggs',0xb8b7a2,2.382]],
  730425518:[[2.536,'rrsl',0x777b68,2.083],[4.939,'slss',0x715743,1.184],[7.14,'gggs',0x694738,2.774]],
  730425519:[[1.521,'rrsl',0x636e65,2.161],[3.563,'slss',ivory,1.152],[5.471,'rgrs',0x445c58,2.295]],
  730425531:[[2.247,'gggs',fir,2.601],[5.317,'slss',0x4c5f59,1.136],[8.367,'grgs',0xc3b597,2.883]],
  730425532:[[2.624,'ssrs',reed,1.922],[6.676,'rgggs',ivory,2.712],[11.306,'rsGgs',0xe4dac1,3.109]]
}

function westSide(f,id){
  const {box,bar}=f,niche=id===730425532,big=id===730425517
  const y=f.grade(f.L/2)
  if(big){
    // Rustication of number 131 at St Paul continues under the high
    // return gallery. Leave room for its separate front-facing oriel.
    for(let k=0;k<36;k++)box(.328,y+.153+k*.318,.077,.649,.301,.172,pale)
    for(const a of [2.192,2.365,2.482,10.912])box(.333,y+a,.135,.775,.108,.316,pale)
  }
  if(id===730425518)lowerLights(f,4.927,1.092,1.132,1.069)
  if(id===730425519)annaGrate(f,3.562,y+.947,1.093,1.581,1)
  if(id===730425531){
    lowerLights(f,5.282,2.05,1.295)
    annaGrate(f,10.287,y+.644,.725,1.548)
  }
  if(niche){
    lowerLights(f,4.896,1.712,.902,1.012)
    annaGrate(f,9.218,y+.933,.997,1.946)
    // Continue the rustication beside the existing statue without
    // drawing a second shrine over the projecting glass-and-stone case.
    for(const [l,r]of [[.015,1.748],[3.494,4.274],[5.571,6.293],[7.986,8.42],[9.977,10.296],[12.319,13.545]]){
      for(let j=0;j<10;j++)box((l+r)/2,y+.122+j*.403,.038,r-l,.391,.081,pale)
    }
    for(const v of [4.023,8.074])ledge(f,8.798,y+v,9.343,.322)
    // Return immediately above the niche, seen at the edge of the
    // Merchants Street photograph. The gallery rests on heavy scrolls.
    surface(f,stoneLight,12.936,y+4.359,.048,1.024,3.561)
  }
  for(const [x,stack,c,b] of west[id]){
    const top=f.top(x)
    const step=(top-y-(niche?4.456:4.204))/stack.length
    for(const [j,t] of [...stack].entries()){
      const a=top-.402-(stack.length-j)*step
      if(t==='g'||t==='G'){
        const d=t==='G'?.979:.824
        gallery(f,x,a,b,c,b>2.72?5:4,Math.min(2.706,step-.61),d)
        if(t==='G'){
          const h=1.398
          for(const u of [10.131,11.31,12.536])brace(f,u,a-.184,.316,.919)
          for(let k=0;k<5;k++)surface(f,timber,x+(k-2)*(b-.097)/5,a+.832,d+.041,(b-.097)/5-.039,h)
          for(let k=0;k<=5;k++)bar(x+(k-2.5)*(b-.097)/5,a+1.519,d+.073,.058,h,.041,c)
          for(const s of pair){
            bar(x+s*.607,a+1.564,d+.284,.036,1.197,.043,ink,0,-.311)
            bar(x,a+1.565+s*.564,d+.278-s*.177,1.252,.039,.042,ink)
          }
        }
      }else{
        const h=t==='r'?2.344:1.997
        sash(f,x,a+(t==='r'?.063:.194),t==='r'?1.303:1.154,h,c,t==='l'?'l':'')
        if(t==='r'){
          metal(f,x,a,b,j===1?bronze:ink,.696,j===0&&id===730425519)
          if(j===0&&id===730425518)pots(f,x+.407,a+.892,.747,.654)
        }
      }
    }
  }
  if(!niche){
    ledge(f,f.L/2,10.57-3.936,f.L,.173)
    ledge(f,f.L/2,10.57-11.397,f.L,.132)
  }
  if(id===730425531||id===730425518)annaUnit(f,3.853,y+3.261)
  const u=niche?8.647:big?3.736:.212
  annaPipe(f,u,f.grade(u)+.083,f.top(u)-f.grade(u)-.245,0x624f3e)
}

export function nenu(w,face,id,edge,bays,piece){
  const row=match(id,edge)
  if(!row)return false
  const bands=[]
  for(const {centre:x,width:b,roof:y} of bays){
    if(bands.length&&bands.at(-1)[2]===y)bands.at(-1)[1]=x+b/2
    else bands.push([x-b/2,x+b/2,y])
  }
  const f=ursulaFrame(w,face,row[2],bays,piece,bands)
  for(const [j,cut] of f.cuts.entries()){
    const [x,,,,c,r]=row[2][j]
    if(id===baker&&x===N)entrance(f,cut)
    else if(id===baker&&x===25.431)number142(f,cut)
    else annaDoor(f,cut,c,r)
  }
  if(id===baker)bakerWall(f)
  else if(id===neighbour)nextDoor(f)
  else if(id===quay)paulSide(f)
  else westSide(f,id)
  if(id!==baker){
    const y=f.grade(0)+3.417,z=f.grade(f.L)+3.417
    annaWire(f,[[.03,y,.192],[f.L*.501,(y+z)*.5-.073,.224],[f.L-.027,z,.197]],.015,ink,8)
  }
  return true
}
