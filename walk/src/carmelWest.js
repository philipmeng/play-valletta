import * as T from 'three'
import {annaDoor,annaPipe,annaGrate,annaWire,annaRail} from './annaStreet.js'
import {gallery,sash,metal,ledge,pots} from './ursulaCentral.js'
import {arc} from './merchantsStone.js'
import {consoleStone} from './christopher.js'
import {surface,glass} from './storefront.js'

// Both south walls face north. Their local x runs downhill from right to
// left on the map, left to right in the view of 135 with its door open.
const low=1237330365,high=730429486,pi=Math.PI,S=[-1,1]
const pale='light',stone='stone',old='dark',ivory=0xe6e0c8,milk=0xf0ecd9
const metalwork=0x282b2b,brass=0xb18c58,pine=0x1d392e,green=0x294738
const black=0x242425,wine=0x56212a,olive=0x6e7662,wood=0x674731,honey=0xb99662
const sand=0xc4b08a,grey=0x596569,bronze=0x593f2c
const cuts=a=>a.map(([centre,width,depth,height,col,r])=>({centre,width,depth,height,col,r}))
const plans={
  [high]:{roof:[1.546,1.546,1.546,-.14,-.14,-2.883,-3.64,-3.64,-3.64],cuts:cuts([
    [13.682,1.353,.696,3.371,wood,.439],[16.517,1.447,.664,3.048,green],
    [19.762,1.685,.708,3.431,grey,.686],[23.757,1.513,.753,3.562,wood,.451],
    [25.948,1.199,.648,2.832,black],[28.312,1.399,.76,3.421,wine,.552],
    [30.347,1.098,.689,2.824,pine]
  ])},
  [low]:{roof:[-5.55,-5.55,-4.91,-4.91,-4.91,-5.55,-5.55],cuts:cuts([
    [4.562,1.256,.647,2.979,olive],[8.556,1.402,.703,3.033,wood],
    [10.998,1.084,.66,2.951,grey,.433],[13.635,1.39,.752,3.31,green,.637],
    [16.512,1.516,.746,3.74,0x52352a,.698],[20.721,1.53,.656,3.482,wood,.309],
    [23.216,1.18,.658,2.981,grey],[26.44,1.571,.732,3.426,pine,.728]
  ])}
}
export const carmelWestCuts=(id,e)=>e===2?plans[id]?.cuts:undefined
export function carmelWestRoofs(id,e,bays){
  if(e!==2||!plans[id])return
  bays.forEach((bay,i)=>{bay.roof=plans[id].roof[i]})
}

function trim(f,x,y,d,b,h,r,c){
  for(const s of S){
    f.bar(x,y+s*h/2,d,b+r,r,.033,c)
    f.bar(x+s*b/2,y,d,r,h,.034,c)
  }
}
function cornice(f,x,y,b){
  f.box(x,y-.603,.057,b,.091,.146,stone)
  ledge(f,x,y-.232,b,.321)
  f.box(x,y-.108,.082,b,.227,.188,pale)
  f.box(x,y+.037,.136,b,.095,.287,stone)
}
function pipe(f,x,top,c=bronze){
  const y=f.grade(x)+.169
  annaPipe(f,x,y,top-y-.379,c)
}
function diagonal(f,u,y,d,x,v,t,c){
  f.bar((u+x)/2,(y+v)/2,d,Math.hypot(u-x,y-v),t,.024,c,Math.atan2(v-y,x-u))
}
// Three small basement vents, a near-blank limewashed corner and the two
// runs of louvres are on the left of Balzan's view down West Street.
function blindWall(f){
  const b=12.057
  f.box(b/2,-6.612,.027,b,15.891,.017,pale)
  const blind=['cw-west',960,1280,[134,727,153,749,144,952,115,948]]
  const upper=['cw-west',960,1280,[187,252,213,281,201,425,176,403]]
  for(const [x,y,w,h]of [[2.462,-10.953,.802,1.039],[5.644,-10.949,.794,1.099],[7.953,-10.932,.804,1.071]]){
    f.box(x,y+h/2,.048,w+.083,h+.08,.054,0x594e3b)
    f.bar(x,y+h/2,.096,w,h,.068,black)
    for(let j=0;j<4;j++)f.bar(x+w*(j-1.5)*.228,y+h/2,.131,.021,h,.028,metalwork)
  }
  for(const [j,x]of [2.86,5.954,8.354,10.657].entries()){
    for(const i of [0,1]){
      const y=i?-3.747:-8.323,h=i?2.468:2.147,w=i?1.136:1.071
      f.box(x,y+h/2,.071,w+.103,h+.111,.118,stone)
      f.bar(x,y+h/2,.142,w,h,.051,grey)
      surface(f,i?upper:blind,x,y,.174,w,h)
      trim(f,x,y+h/2,.196,w,h,.051,ivory)
      f.bar(x,y+h/2,.197,.046,h,.036,ivory)
      for(let k=0;k<16;k++)f.bar(x,y+h*(k+.5)/16,.202,w-.061,.031,.028,j%2?0xddd6bd:0xe7dfc9)
      if(i){
        ledge(f,x,y+h+.211,w+.436,.278)
        f.box(x,y-.067,.146,w+.231,.127,.311,pale)
      }
    }
  }
  for(let i=0;i<37;i++)f.box(.161+.325*i,-.913,.152,.135,.181,.207,pale)
  ledge(f,b*.5,-.712,b,.413)
  f.box(.733,-7.678,.072,.883,.481,.114,0xd0c2a5)
  for(let j=0;j<2;j++)f.bar(.733,-7.632-j*.118,.135,j?.433:.689,.023,.012,0x797464)
  f.box(.359,-6.833,.084,.277,11.81,.167,pale)
  pipe(f,11.694,-.538,0x907758)
}
function meshVent(f,x,y,b,h){
  f.box(x,y+h/2,.049,b,h,.066,0x37312a)
  f.bar(x,y+h/2,.104,b*.752,h*.762,.027,black)
  trim(f,x,y+h/2,.138,b,h,.057,green)
  for(const s of S)for(let i=-b+.01;i<=h+.01;i+=.157){
    const a=Math.max(0,-i),e=Math.min(b,h-i)
    if(e>a)diagonal(f,x+s*(a-b/2),y+i+a,.152,x+s*(e-b/2),y+i+e,.011,metalwork)
  }
}
function number134(f,cut){
  const {centre:x,width:b,height:h,depth:t,r}=cut,g=f.grade(x),d=-t+.098
  const spring=g+h-r
  f.box(x,g+.12,-t/2,b,.264,t+.039,'paving')
  f.box(x,g+.016,.071,b+.061,.314,.196,stone)
  f.box(x,g+1.51,-t+.062,b,2.794,.079,wine)
  f.bar(x,g+1.522,d,.019,2.676,.026,black)
  for(const s of S){
    const a=x+.344*s
    f.bar(a,g+1.515,d+.027,.653,2.617,.028,wine)
    f.solid(a,g+1.733,d+.078,new T.TorusGeometry(.078,.014,6,14),bronze)
    f.ball(a,g+1.815,d+.066,.043,.044,.046,brass)
    f.box(x+s*(b*.5+.279),g+1.893,.071,.514,3.833,.113,pale)
    for(const [du,w,z]of [[.102,.207,.219],[.223,.071,.283],[.274,.036,.301]]){
      f.box(x+s*(b/2+du),g+1.447,z*.5,w,2.945,z,stone)
    }
    f.box(x+s*(b/2+.144),spring+.043,.152,.344,.131,.302,pale)
    f.box(x+s*(b/2+.157),g+.337,.143,.355,.807,.302,stone)
  }
  f.box(x,spring-.002,d,b,.106,.176,wine)
  f.solid(x,spring,d-.031,new T.CircleGeometry(1,26,0,pi).scale(b/2,r,1),black)
  const fill=new T.Shape()
  fill.moveTo(-b/2,r)
  for(let j=0;j<=22;j++)fill.lineTo(-b/2*Math.cos(pi*j/22),r*Math.sin(pi*j/22))
  fill.lineTo(b/2,r);fill.closePath()
  f.solid(x,spring,-t,new T.ExtrudeGeometry(fill,{depth:t+.042,bevelEnabled:false}),stone)
  for(const [a,k,z,m]of [[0,.072,.281,pale],[.072,.142,.221,stone],[.219,.046,.191,pale]])
    arc(f,x,spring,z*.5,b+a*2,r+a,k,z,m,21)
  for(let j=1;j<10;j++){
    const a=pi*j/10
    diagonal(f,x+.151*Math.cos(a),spring+.123*Math.sin(a),d+.023,x+.684*Math.cos(a),spring+.551*Math.sin(a),.019,ivory)
  }
  arc(f,x,spring,d+.016,.313,.122,.018,.046,ivory)
  arc(f,x,spring,d+.016,1.202,.477,.019,.042,ivory)
  for(const s of S)annaWire(f,[[x,spring+.052,d+.066],[x+s*.063,spring+.092,d+.068],[x+s*.103,spring+.039,d+.069],[x+s*.058,spring+.045,d+.067]],.012,ivory,6)
  for(const [v,z,w,t]of [[3.72,.194,2.058,.106],[3.846,.24,2.182,.156],[3.968,.319,2.323,.081],[4.032,.373,2.455,.068]])
    f.box(x,g+v,z/2,w,t,z,pale)
  // The small brass plate reads CARMELITA. No illuminated fascia.
  const canvas=document.createElement('canvas')
  canvas.width=384;canvas.height=238
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#af8c5d';ctx.fillRect(0,0,384,238)
  ctx.fillStyle='#f8e8bd';ctx.textAlign='center'
  ctx.font='60px Georgia';ctx.fillText('C',192,78)
  ctx.font='37px Georgia';ctx.fillText('CARMELITA',192,148)
  for(const a of S)for(const v of S){ctx.beginPath();ctx.arc(192+170*a,119+97*v,6,0,2*pi);ctx.fill()}
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  const plate=new T.MeshStandardMaterial({map:texture,roughness:.63});plate.name='Carmelita brass'
  f.box(x+.994,g+1.762,.305,.353,.225,.049,brass)
  f.solid(x+.994,g+1.762,.334,new T.PlaneGeometry(.347,.222),plate)
}
function maisonette(f,cut){
  const {centre:x,width:b,depth:t,height:h}=cut,g=f.grade(x),z=-t+.088
  f.box(x,g+.142,-t/2,b,.293,t+.053,pale)
  f.box(x,g+.062,.048,b,.348,.132,stone)
  f.box(x,g+h/2,z-.044,b,h,.083,pine)
  for(const s of S){
    const u=x+b*.245*s
    for(const [y,H]of [[.69,.477],[1.492,1.0],[2.251,.318]]){
      trim(f,u,g+y,z+.029,b*.361,H,.052,green)
      f.bar(u,g+y,z+.058,b*.29,H-.062,.035,pine)
    }
    f.ball(u+s*.045,g+1.814,z+.128,.041,.044,.046,brass)
    f.bar(x+s*(b/2-.021),g+h/2,z+.021,.057,h,.086,green)
    for(let j=0;j<2;j++){
      const a=x+s*(.065+.367*j)
      for(const v of S)f.solid(a,g+2.662+v*.062,z+.129,new T.TorusGeometry(.048,.008,5,10),black)
    }
  }
  f.bar(x,g+1.424,z+.036,.051,2.216,.032,green)
  f.bar(x-.288,g+.478,z+.092,.272,.088,.032,brass)
  f.bar(x-.288,g+.478,z+.112,.202,.022,.018,black)
  f.bar(x,g+2.665,z+.061,b,.289,.041,0x483f32)
  for(const s of S)f.bar(x,g+2.668,z+.112,b-.028,.019,.021,black,s*.189)
  for(const h of [2.515,2.831])f.bar(x,g+h,z+.112,b,.054,.054,pine)
  f.bar(x+.318,g+.086,.137,.21,.122,.034,black)
}
function windowPair(f,x,y){
  const b=.997,h=1.125
  f.box(x,y+h/2,.086,b+.148,h+.129,.129,pine)
  f.bar(x,y+h/2,.162,b,h,.047,0x666962)
  trim(f,x,y+h/2,.187,b,h,.052,milk)
  f.bar(x,y+h/2,.208,.062,h,.043,milk)
  for(const s of S)f.bar(x,y+h/2+s*h/6,.205,b,.047,.034,milk)
  glass(f.w,f,x,y,.209,b-.071,h-.057)
  for(const s of S){
    const v=x+s*.793
    f.bar(v,y+h/2,.137,.468,h+.018,.069,green)
    for(let j=0;j<16;j++)f.bar(v,y+(j+.5)*h/16,.181,.433,.044,.035,pine)
    trim(f,v,y+h/2,.201,.464,h,.048,green)
    f.bar(v,y+h/2,.219,.44,.048,.041,green)
  }
}

// Two five-light cases share a wide central panel between two small
// squares. The bottom case stands on two scrolls under a continuous slab.
function casework(f,x,y,top){
  const b=3.814,d=.879,h=2.757,N=5,pane=b/N,c=top?0x30463c:green
  f.box(x,y-.109,d/2,b+.152,.221,d+.106,pale)
  f.bar(x,y+h/2,d*.467,b,h,d*.909,0x3c4037)
  f.bar(x,y+.378,d/2,b,.761,d,c)
  for(const s of S){
    f.bar(x+s*b/2,y+1.742,d/2,.074,1.918,d-.101,0x7a817d)
    for(const k of [.049,.824,2.228,2.659])f.bar(x+s*b/2,y+k,d/2,.106,.073,d,c)
    for(const v of [.072,d-.037])f.bar(x+s*b/2,y+h/2,v,.099,h,.082,c)
  }
  for(const [a,w]of [[-1.473,.684],[0,2.077],[1.473,.684]]){
    trim(f,x+a,y+.383,d+.044,w,.512,.054,c)
    trim(f,x+a,y+.383,d+.062,w-.082,.423,.036,0x3e5646)
    const g=new T.ConeGeometry(1,.079,4,1,true).rotateY(pi/4).rotateX(pi/2)
    g.scale((w-.182)*.71,.211,1)
    f.solid(x+a,y+.383,d+.066,g,c)
  }
  for(let j=0;j<N;j++){
    const v=x+(j-2)*pane
    f.bar(v,y+1.724,d,pane-.054,1.861,.041,j===0?0x807c71:j===4?0x727975:0x53646a)
    f.bar(v,y+1.51,d+.074,pane-.044,.027,.041,0x334b3c)
    f.bar(v,y+2.469,d+.044,pane-.14,.279,.038,0x94988e)
  }
  glass(f.w,f,x,y+.843,d+.091,b-.107,1.817)
  for(let j=0;j<=N;j++)f.bar(x+(j-N/2)*pane,y+1.753,d+.105,.079,1.952,.081,c)
  for(const [k,t,z]of [[.042,.088,.091],[.757,.095,.125],[.824,.043,.087],[2.22,.108,.111],[2.654,.115,.147],[2.739,.082,.212]])
    f.bar(x,y+k,(d+z)/2,b+z*.885,t,d+z,c)
  if(!top){
    for(const s of S)consoleStone(f,x+s*.883,y-.223,d+.038)
    for(let i=0;i<28;i++){
      const g=new T.CylinderGeometry(.076,.076,d+.378,6,1,true,-pi/2,pi).rotateX(pi/2)
      f.solid(x+(i-13.5)*.15,y+2.875,.514,g,i%2?0x958771:0xa59781)
    }
  }
}
function carmelita(f){
  const x=31.539
  for(const u of [31.731,34.627]){
    windowPair(f,u,-14.064)
    const y=f.grade(u)+.26
    meshVent(f,u,y,u<33?1.019:.867,-15.235-y)
  }
  for(const [j,y]of [-11.463,-7.599].entries()){
    casework(f,x,y,j===1)
    for(const s of S){
      const u=x+s*3.16,h=j===0?2.212:2.283,w=1.207
      sash(f,u,y+.059,w,h,green)
      if(j===0){
        for(const t of S){
          f.box(u+t*.724,y+1.149,.202,.142,2.41,.124,milk)
          for(const z of [.013,2.37])f.box(u+t*.746,y+z,.224,.277,.16,.136,milk)
          for(let i=0;i<3;i++)f.box(u+t*.734+.081*(i-1),y-.112,.176,.054,.116,.148,milk)
        }
        f.box(u,y+2.41,.177,1.627,.147,.218,milk)
      }else{
        ledge(f,u,y+2.684,1.783,.288)
        for(const t of S){
          const v=u+t*.89
          f.bar(v,y+1.211,.14,.47,2.292,.086,green)
          trim(f,v,y+1.211,.206,.481,2.321,.058,green)
          for(let i=0;i<19;i++)f.bar(v,y+.136+i*.118,.211,.407,.06,.043,pine)
          for(const z of [.716,1.535])f.bar(v,y+z,.247,.47,.071,.05,green)
        }
      }
    }
  }
  for(const y of [-11.941,-8.078])ledge(f,31.624,y,8.958,.134)
  for(const u of [27.179,35.89]){
    f.box(u,-8.016,.06,.304,8.344,.118,stone)
    f.box(u,-4.36,.155,.47,.243,.286,pale)
  }
  pipe(f,35.757,-6.365,0x9a8062)
  f.box(35.36,-11.412,.129,.312,.341,.177,ivory)
  annaWire(f,[[35.372,-11.318,.19],[35.722,-11.077,.148],[35.9,-11.10,.127],[36.17,-11.181,.114]],.018,metalwork)
  annaWire(f,[[27.069,-11.544,.099],[29.365,-12.043,.112],[32.457,-12.169,.149],[35.747,-11.586,.146]],.013,0x796653)
}
function upper(f){
  blindWall(f)
  for(const [x,c,y]of [[13.896,wood,-8.796],[17.137,green,-9.091],[21.491,grey,-9.559],[25.009,pine,-10.213]]){
    if(x===13.896||x===21.491){
      sash(f,x,y+.072,1.376,2.604,c,'l')
      metal(f,x,y,2.161,metalwork,.599)
    }else gallery(f,x,y,2.797,c,4,2.572,.847)
    if(x===25.009)gallery(f,x,y+3.672,2.664,0x354339,4,2.751,.928)
    else sash(f,x,y+3.988,1.273,2.166,c,x===13.896?'o':'l')
    if(x<19)sash(f,x,y+6.961,1.302,.796,ivory)
  }
  annaGrate(f,21.872,f.grade(21.872)+1.012,.965,1.69,1)
  annaGrate(f,19.456,-8.307,.863,1.691)
  pipe(f,18.065,-1.048)
  pipe(f,26.732,-3.697,0x786146)
  carmelita(f)
}
// View through the return of Carmelite Lane in the Maisonette photograph.
// A thin ochre box, its lower partner and the recessed run of pale cases
// are separated by an exposed downpipe on a mostly blank stone wall.
function descending(f){
  const y=-17.866
  for(let i=0;i<13;i++){
    const h=-18.602+i*.348
    f.box(1.513,h,.045,2.956,.339,.077,i%4?old:stone)
  }
  annaGrate(f,1.297,y+.371,.974,1.008)
  f.box(1.406,-14.186,.081,1.448,1.631,.107,0xaa9275)
  f.box(1.406,-14.17,.133,1.281,1.448,.069,stone)
  f.box(1.407,-10.928,.083,1.278,2.773,.124,0x8d7655)
  gallery(f,1.477,-9.472,2.167,0xad895f,3,2.716,.784)
  consoleStone(f,1.477,-9.669,.787)
  pipe(f,2.783,-5.729)
  f.box(3.739,-11.563,.077,.841,.848,.107,0xb8a484)
  f.box(3.739,-11.563,.141,.723,.718,.063,stone)
  gallery(f,4.569,-14.89,2.551,0x9e9276,3,2.547,.837)
  sash(f,4.439,-10.063,1.246,2.144,olive,'l')
  sash(f,7.118,-12.684,1.211,1.791,wood)
  metal(f,8.772,-14.966,3.451,0x805c42,.867)
  for(const [i,x]of [8.226,11.57].entries()){
    gallery(f,x,-11.492,2.881,i?0xad9469:0xc2b190,4,2.856,.981)
    for(const s of S)consoleStone(f,x+s*.786,-11.689,.85)
    if(i)sash(f,x,-15.054,1.157,2.468,wood,'l')
    sash(f,x,-7.996,1.257,2.008,i?0xb9a78a:0xbfaf97)
  }
  for(const x of [9.628,10.099])pots(f,x,f.grade(x)+.018,.209,.428)
  f.bar(9.684,f.grade(9.684)+.144,.206,.283,.269,.316,0x385d77)
  pipe(f,12.223,-5.062,0x755242)
  // Beyond the laundry line the sightline is heavily foreshortened.
  // Keep the late bays residential and don't assign tenants or numbers.
  gallery(f,14.826,-15.68,3.804,honey,5,2.776,.919)
  for(const [x,c]of [[14.752,wood],[18.333,olive],[21.803,sand],[25.496,green]]){
    const offset=x>20?-.453:0
    if(x!==14.752){
      sash(f,x,-15.669+offset,1.336,2.541,c,'l')
      if(x>20)metal(f,x,-15.702+offset,2.309,metalwork,.638)
    }
    if(x===21.803)gallery(f,x,-11.839,3.111,0xa99275,4,2.495,.852)
    else sash(f,x,-11.517+offset,1.368,2.526,c,x>20?'o':'')
    sash(f,x,-7.797+offset,1.247,1.661,ivory,'l')
  }
  annaGrate(f,18.744,f.grade(18.744)+.858,1.374,2.081)
  annaGrate(f,24.725,f.grade(24.725)+1.279,.93,1.585,1)
  gallery(f,25.396,-18.991,3.139,0x66533d,4,2.514,.818)
  f.box(16.134,-15.388,.263,.189,.169,.451,metalwork)
  annaWire(f,[[16.111,-15.398,.334],[16.043,-15.379,1.513],[16.091,-15.5,2.287]],.025,metalwork)
  f.box(16.099,-15.531,2.264,.302,.171,.557,0x74736c)
  f.box(16.096,-15.622,2.27,.285,.051,.489,ivory)
  pipe(f,17.814,-5.416,0xa79b7c)
  pipe(f,27.808,-6.094,0x77726a)
  annaWire(f,[[.163,-8.46,.276],[2.893,-9.615,.131],[6.203,-10.048,.142],[7.578,-10.195,.163],[10.388,-10.643,.129],[14.019,-10.86,.209]],.013,metalwork)
  annaWire(f,[[12.354,-15.776,.201],[14.367,-15.961,.262],[15.892,-15.707,.127],[19.423,-16.69,.105],[23.115,-16.997,.132]],.018,0x524537)
}
export function carmelWest(w,face,id,e,bays,piece){
  const doors=carmelWestCuts(id,e)
  if(!doors)return false
  const f={...face,w,bar:(x,y,d,b,h,t,c,a=0,p=0)=>piece&&!p?piece(face,x,y,d,b,h,t,c,Math.min(b,h)<.072,a):face.box(x,y,d,b,h,t,c,a,p)}
  let a=0
  for(const [i,bay]of bays.entries()){
    if(bay.roof===bays[i+1]?.roof)continue
    const b=bay.centre+bay.width/2
    cornice(f,(a+b)/2,bay.roof,b-a)
    a=b
  }
  for(const cut of doors){
    if(id===high&&cut.centre===28.312)number134(f,cut)
    else if(id===high&&cut.centre===30.347)maisonette(f,cut)
    else annaDoor(f,cut,cut.col,cut.r)
  }
  if(id===high)upper(f)
  else descending(f)
  return true
}
