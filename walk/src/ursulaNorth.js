// St Ursula's uphill flight, north wall. Local u increases DOWN the steps.
// The two arched houses at the top and the shop below SU29 each cross a
// cadastral seam. Door cuts remain strictly within the owning polygon.
import * as T from 'three'
import {hotelGallery} from './batteryMid.js'
import {surface,glass} from './storefront.js'
import {annaFrame,annaDoor,annaPipe,annaWire,annaGrate,annaUnit,annaRail} from './annaStreet.js'
import {casement,frame} from './theatreStreet.js'
import {arc,crown} from './merchantsStone.js'
import {gallery,consoleStone} from './christopher.js'

const base=1224769900,stone='stone',pale='light',dark='dark',both=[-1,1]
const soot=0x242524,grey=0x49535a,linen=0xe2dac9,sand=0xb59a70,teak=0x734830
const bone=0xbfb3a0,iron=0x2d3030,coal=0x192123,ochre=0xb09461,leaf=0x203c32
// Absolute street cornices fitted to the 2018 surface, excluding the
// setback roofs. Entries are [centre, clear width, depth, height, paint, arch].
const plans=new Map([
  [69,[13.91,[[1.465,1.386,.616,4.213,0x5a4539,.685],[4.081,1.027,.502,2.62,teak],
    [7.065,1.552,.83,4.571,grey,.791]]]],
  [70,[13.91,[[5.314,.897,.329,1.657,bone,.121]]]],
  [71,[14.24,[[1.542,1.336,.621,3.496,0x424341],[4.685,1.456,.577,2.274,leaf,.27],
    [9.042,1.591,.708,3.886,0x936b3d,.301]]]],
  [72,[13.31,[[2.902,1.447,.626,3.527,0x514c3e,.29]]]],
  [73,[10.72,[[3.172,1.687,1.117,3.129,coal]]]],
  [74,[4.36,[]]],
  [75,[1.42,[[3.275,1.695,.832,3.849,coal],[8.651,2.218,.634,3.18,0x3a2d25]]]],
  [79,[.59,[[1.805,1.417,.511,3.119,0x484638],[5.854,1.319,.493,3.002,0x1e3545],
    [9.31,1.447,.597,3.175,0x484747],[13.046,1.905,.396,3.736,0x867c6a,.721]]]]
])
const british=551048891,uphill=551048892,below=551048894
const south=new Map([
  [british,{roof:6.69,
    3:[[2.03,1.108,.513,2.786,bone],[7.559,1.941,1.357,3.603,coal,.932],
      [11.839,1.127,.529,2.869,grey]],
    1:[[2.216,1.161,.565,2.657,bone],[5.794,2.763,.789,3.764,iron,1.283],
      [10.298,3.313,1.179,4.015,grey,1.621],[14.419,1.316,.707,3.109,teak]]}],
  [uphill,{roof:8.43,3:[[1.703,1.266,.594,2.985,leaf],[4.667,1.102,.362,2.517,grey]]}],
  [below,{roof:8.69,6:[[1.53,1.431,.567,3.187,0xb8b3a6],[5.507,1.246,.531,2.935,0x3f4c4c]]}]
])
function frontRow(id,edge){
  if(south.has(id))return south.get(id)[edge]
  const n=id-base
  return edge===(n===75?3:1)?plans.get(n)?.[1]:undefined
}
export function ursulaNorthRoof(id){return south.get(id)?.roof??plans.get(id-base)?.[0]}
export function ursulaNorthCuts(id,edge){
  return frontRow(id,edge)?.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
const flats=q=>['un-flats',960,1285,q],landing=q=>['su-harbour',960,1440,q]
const apartmentName=flats([330,995,619,988,620,1068,326,1071])
const fanwork=flats([301,1148,658,1143,675,1279,279,1279])
const panel=flats([228,144,706,140,722,247,206,251])
const reveal=flats([401,460,536,457,547,564,396,570])
const corbel=landing([772,614,848,611,862,667,780,699])
const faded=landing([792,809,845,768,863,1052,809,1034])
const screen=landing([762,201,803,133,813,288,773,329])

function hood(f,u,y,b){
  for(const [off,t,k,d,m] of [[.033,.135,.22,.143,dark],[.168,.097,.361,.193,stone],
    [.236,.079,.483,.232,pale]])f.box(u,y+off,d,b+k,t,d*1.96,m)
}
function recessTrim(f,u,y,b,h,r,rich=false){
  const spring=y+h-r
  for(const [add,t,d,m]of [[.091,.129,.126,stone],[.211,.051,.161,pale],[.264,.053,.143,dark],
    [.314,.075,.179,pale]])arc(f,u,spring,d,b+add*2,r+add,t,d*1.93,m)
  for(const s of both){
    const a=u+s*(b*.5+.223)
    f.box(a,y+(h-r)/2,.119,.291,h-r,.224,stone)
    f.box(a+s*.122,y+(h-r)/2,.237,.062,h-r,.065,pale)
    for(const [k,t,v]of [[0,.085,.527],[-.076,.067,.446],[-.131,.045,.391]]){
      f.box(a,spring+k,.184,v,t,.391,pale)
    }
    if(rich)f.box(a,y+.261,.172,.425,.526,.327,stone)
  }
}
function lattice(f,x,y,b,h){
  annaGrate(f,x,y,b,h)
  for(let j=1;j<9;j++)f.bar(x+b*(j/9-.5),y+h/2,.155,.018,h,.021,iron)
  for(let j=1;j<6;j++)f.bar(x,y+h*j/6,.158,b,.018,.022,iron)
}
function stMary(f,n,top){
  const {w,box,L,grade}=f,up=n===69,mid=7.065,g=grade(mid)
  // One composition with muted ochre and slate boxes, the third centred
  // over the inscription. The outer two fanlights are filled in.
  const x=up?4.081:2.091,a=up?1.465:5.314
  const floor=2.719,upper=8.312
  for(const y of [floor-.236,upper-.314,top-.874])
    box(L*.5,y,.103,L,.156,.238,y>10?dark:pale)
  const panelColour=up?0xad937c:grey
  gallery(w,f,x,floor,3.014,3.861,panelColour,4,1.013,up?null:panel)
  for(const s of both){
    const u=x+s*.984
    box(u,floor-.634,.704,.064,.284,.091,0xcfb798)
  }
  casement(w,f,x,upper+.232,1.48,2.93,grey)
  hood(f,x,upper+3.25,1.829)
  for(const s of both)box(x+s*.556,upper+3.154,.267,.177,.252,.389,stone)
  casement(w,f,a,floor+.61,1.272,2.144,up?bone:grey,'blind')
  casement(w,f,a,upper+.313,1.292,2.853,grey)
  hood(f,a,upper+3.25,1.653)
  if(!up){
    lattice(f,x,-1.708,.938,1.893)
    lattice(f,x,grade(x)+.112,.826,.909)
    const v=grade(a)+2.807
    casement(w,f,a,v,1.313,2.686,0x504335)
    recessTrim(f,a,v,1.496,3.658,.824)
    annaRail(f,a,v+.026,2.065,iron,.846,true)
    for(let k=-1;k<2;k++){
      f.bar(a,v+1.114+.071*k,.573,1.878,.009,.014,0xbba673)
    }
    annaPipe(f,L-.127,grade(L-.127),top-grade(L-.127)-.73,0x877260)
    return
  }
  recessTrim(f,a,grade(a),1.386,4.213,.685)
  recessTrim(f,mid,g,1.552,4.571,.791,true)
  f.solid(x+.156,grade(x)+3.632,.072,new T.CircleGeometry(.274,18),coal)
  f.solid(x+.156,grade(x)+3.632,.119,new T.TorusGeometry(.28,.066,5,20),stone)
  // Deep upper fanlight, separate recessed iron transom, inscribed plaque
  // and two hanging ring knockers on the lower pair of timber leaves.
  surface(f,fanwork,mid,g+2.793,-.63,1.478,.591)
  box(mid,g+3.592,.094,1.641,.529,.314,stone)
  frame(f,mid,g+3.596,.282,1.633,.511,.054,pale)
  surface(f,apartmentName,mid,g+3.402,.263,1.495,.392)
  for(const s of both){
    const u=mid+s*.383
    f.ball(u,g+1.48,-.636,.055,.076,.044,0x7a7d74)
    f.solid(u,g+1.403,-.583,new T.TorusGeometry(.08,.013,5,19),0xbebaaa)
  }
  box(mid,floor+1.476,.047,1.698,2.638,.124,dark)
  surface(f,reveal,mid,floor+.218,.119,1.516,2.508)
  frame(f,mid,floor+1.47,.152,1.565,2.551,.067,grey)
  gallery(w,f,mid,upper,3.965,3.473,grey,6,1.058,panel)
  annaWire(f,[[.037,.897,.111],[1.38,.93,.122],[3.989,.664,.084],[6.001,.382,.428],
    [7.52,.739,.466],[L,.66,.434]],.016,0x675c4e)
}

// The short rusty bay has a continuous curved guard and a fan on the
// return. The two ochre projecting cases start a full storey above it.
function bowedRail(f,x,y){
  const R=.89,D=.59,c=0x765037
  const pts=Array.from({length:17},(_,i)=>[x+R*Math.sin((i-8)*Math.PI/16),
    y,D*Math.cos((i-8)*Math.PI/16)+.106])
  for(const [u,v,d]of pts)f.bar(u,v+.55,d,.024,1.035,.022,c)
  for(const v of [.048,1.04])annaWire(f,pts.map(([a,b,d])=>[a,b+v,d]),.027,c,18)
  const path=new T.Shape()
  path.absellipse(0,0,R+.032,D+.079,Math.PI,Math.PI*2,false)
  path.closePath()
  f.solid(x,y-.077,.087,new T.ExtrudeGeometry(path,{depth:.088,bevelEnabled:false}).rotateX(-Math.PI/2),stone)
}
function twin(f,top){
  const {w,box,grade}=f,x=9.042,u=4.685,y=grade(u)+2.693
  casement(w,f,u,y,1.348,2.356,0x584c3a)
  bowedRail(f,u,y);annaUnit(f,3.068,y+.595,.213)
  const a=1.542
  lattice(f,a,grade(a)+2.709,1.278,.761)
  for(const [v,h]of [[grade(a)+4.41,2.382],[grade(a)+8.076,2.226],[grade(a)+11.842,2.61]]){
    casement(w,f,a,v,1.039,h,0x716959,'blind')
  }
  for(let i=0;i<3;i++){
    const v=y+3.525+i*3.228
    if(i<2){
      casement(w,f,u,v,1.231,2.197,0x695e50,'blind')
      for(let j=-1;j<=1;j+=2)for(let k=0;k<20;k++)
        f.bar(u+.292*j,v+.064+k*.108,.244,.503,.037,.046,0x756b58,0,.335)
    }else gallery(w,f,u,v,2.875,2.671,0x414846,4,.865)
  }
  gallery(w,f,x,grade(x)+5.157,3.775,3.326,0xb39a72,4,.951)
  gallery(w,f,x,grade(x)+9.269,3.795,3.291,ochre,5,.964)
  casement(w,f,x,top-5.234,1.496,2.619,linen,'blind')
  hood(f,x,top-2.481,1.501)
  surface(f,fanwork,x,grade(x)+2.856,-.526,1.519,.899,null,.247)
  for(const b of [1.24,1.27,1.508]){
    const k=b*1.57
    annaWire(f,[[.033,k+1.485,.124],[2.772,k+1.188,.136],[5.912,k+1.216,.166],
      [7.19,k+1.654,.141],[11.741,k+1.089,.145]],.014,0x544e40)
  }
  casement(w,f,u,top-3.125,1.176,1.695,0x8c8373,'blind')
  annaPipe(f,11.721,grade(11.721),top-grade(11.721)-.611)
  box(2.722,y-.55,.123,.308,.252,.196,0xc1ad87)
}
function narrow(f,n,top){
  const {w,grade,box}=f,hotel=n===73,x=hotel?3.172:2.902,g=grade(x)
  const start=g+(hotel?3.745:4.644),step=(top-start-.59)/5
  if(hotel){
    box(x,g+1.63,-.986,1.594,2.881,.043,0x3b3732)
    for(const s of both){
      box(x+s*.78,g+1.578,-.894,.086,3.092,.133,iron)
      box(x+s*.129,g+1.442,-.669,.039,.612,.071,0xab9c7a)
    }
    glass(w,f,x,g+.228,-.738,1.478,2.71)
    frame(f,x,g+1.578,-.769,1.579,2.827,.049,0x5e5549)
    box(x,g+1.561,-.766,.044,2.847,.058,iron)
    box(x+1.129,g+1.629,.125,.272,.359,.091,0x795e36)
    // Low pots are kept against the reveals clear of the flight.
    for(const s of both){
      const u=x+s*1.419,v=grade(u)
      f.column(u,v+.243,.217,.181,.143,.525,0x3c3931,9)
      for(let i=0;i<11;i++){
        const a=i*2.399,t=i/11
        f.ball(u+.116*Math.sin(a),v+.652+t*.677,.213+.103*Math.cos(a),
          .162-.047*t,.241,.116,[0x3c543d,0x647547,0x4e6033][i%3],6)
      }
    }
  }else{
    annaPipe(f,.266,grade(.266),top-grade(.266)-.59)
    lattice(f,5.12,g+.581,.68,1.282)
  }
  for(let i=0;i<5;i++){
    const v=start+step*i
    if(i===(hotel?1:0)||(!hotel&&i===2)){
      gallery(w,f,x,v,hotel?3.114:3.485,Math.min(2.788,step-.577),hotel?0xd5d4cc:linen,4,.865)
    }else{
      casement(w,f,x,v+.108,1.466,2.236,hotel?0xb7bab3:linen)
      if(hotel&&i!==4)annaRail(f,x,v,1.887,0x676864,.618,i===0)
    }
    if(i===4)hood(f,x,v+2.468,1.521)
  }
}

// The mixed-case proportions of the enamel letters are visible in the
// uphill photograph. Give each face its own orientation on the projecting
// cabinet. The wide foot says CROCE and is below the tall, narrow BONACI.
function enamel(f,x,y){
  const d=1.286
  for(const [dy,b,h,quad]of [[0,1.291,.369,[547,731,606,731,606,747,547,747]],
    [.43,.512,2.914,[562,598,582,599,585,727,564,728]]]){
    const v=y+dy
    f.box(x,v+h/2,d,.163,h+.044,b+.043,0x242124)
    for(const s of both){
      const blade={solid:(u,H,z,g,m)=>f.solid(x+s*.084,H,d,g.rotateY(s*Math.PI/2),m)}
      surface(blade,landing(quad),0,v,0,b,h)
      f.bar(x,v+.5*h,d+s*(b+.022)/2,.176,h+.029,.016,iron)
    }
  }
  for(const a of [.105,1.079,3.136]){
    f.bar(x,y+a,.58,.053,.048,1.217,iron)
    f.bar(x,y+a,.044,.191,.139,.111,iron)
    f.bar(x,y+a+.013,.613,.043,.036,1.238,iron,0,.317)
  }
}
function shopPrint(w){
  if(w.mats.dolceriaPrint)return w.mats.dolceriaPrint
  const canvas=document.createElement('canvas')
  canvas.width=768;canvas.height=256
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#8d1d24';ctx.fillRect(0,0,768,256)
  ctx.fillStyle='#f1dec6';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='93px Georgia,serif';ctx.fillText('D O L C E R I A',384,68,545)
  ctx.font='112px Georgia,serif';ctx.fillText('CROCE  BONACI',384,186,731)
  const map=new T.CanvasTexture(canvas);map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
  return w.mats.dolceriaPrint=new T.MeshStandardMaterial({name:'Dolceria • St Ursula',map,
    roughness:.55,emissiveMap:map,emissive:0xffe2cf,emissiveIntensity:.097})
}
function shopBox(f,x,y,b,d){
  const h=.647
  f.box(x,y+h/2,d/2,b,h,d,0xbbafa0)
  for(const s of both){
    for(let j=0;j<11;j++)f.bar(x+s*(b/2+.006),y+h/2,d*(j+.5)/11,.019,h,.019,0xe1d6be)
    f.bar(x,y+h/2+s*h/2,d/2,b+.091,.045,d+.088,s>0?iron:0xd2cabe)
    f.bar(x,y+h/2+s*(h-.036)/2,d+.008,b+.102,.034,.092,iron)
  }
  f.solid(x,y+h/2,d+.013,new T.PlaneGeometry(b-.047,h-.054),shopPrint(f.w))
}
function sugar(f,n,top){
  const {w,L,box,grade}=f,sales=n===75
  // The plaster stops just below the upper sills and behind the gallery.
  // Only lay it on the solid sections, preserving the deep cut reveals.
  const windows=sales?[8.619]:[1.376,5.836]
  const line=-5.636
  for(const [a,b]of sales?[[.01,2.425],[4.125,7.538],[9.763,L-.007]]:[[.006,L-.007]]){
    const lo=grade(b)-.495
    box((a+b)/2,(line+lo)/2,.009,b-a,line-lo,.038,pale)
  }
  box(L/2,line,.076,L,.096,.152,stone)
  for(const x of windows){
    casement(w,f,x,line+.271,1.541,2.994,bone)
    hood(f,x,line+3.535,1.774)
    if(n===74&&x<2){
      const g=grade(x)
      lattice(f,x,g+2.048,1.375,.737)
      box(x,g+.961,.057,1.421,1.758,.065,stone)
      box(x,g+.963,.111,1.267,1.611,.066,pale)
    }
  }
  if(!sales){
    lattice(f,6.221,grade(6.221)+1.746,.436,.633)
    for(const x of [1.376,5.836]){
      casement(w,f,x,top-3.167,1.126,1.668,0x706959,'blind')
      for(const s of both)box(x+s*.773,top-2.335,.197,.408,1.687,.163,0x756f66)
    }
    annaWire(f,[[.022,line-.153,.131],[3.988,line-.344,.167],[L,line-.157,.131]],.017,0x55473b)
    return
  }
  const x=3.275,g=grade(x),X=8.651,G=grade(X),middle=5.819
  for(const [a,b,y]of [[x,1.695,g+3.849],[X,2.218,G+3.18]])
    box(a,(line+y)/2,.011,b,line-y,.042,pale)
  // Broad cream six-light timber room on four straight corbels.
  const v=line+.29,d=.958,b=4.486,h=3.581
  box(x,v-.158,d*.464,b+.064,.317,d+.085,pale)
  for(const k of [-1.979,-.677,.677,1.979]){
    const support=new T.Shape()
    support.moveTo(0,0);support.lineTo(.987,0);support.lineTo(.938,-.176)
    support.lineTo(.362,-.483);support.lineTo(0,-.565);support.closePath()
    f.solid(x+k+.131,v-.297,0,new T.ExtrudeGeometry(support,{depth:.262,bevelEnabled:false}).rotateY(-Math.PI/2),pale)
  }
  box(x,v+h/2,d/2,b-.081,h,d-.147,0x2c302f)
  for(const s of both){
    const a=x+s*b*.5
    box(a,v+.486,d/2,.116,.972,d,sand)
    box(a,v+2.156,d/2,.116,2.316,d-.061,0x5d5748)
    for(const k of [.12,.928,2.667,h-.177])box(a,v+k,d/2,.159,.083,d+.039,sand)
    for(const z of [.051,d-.048])box(a,v+h/2,z,.147,h,.104,0xae915f)
  }
  for(let j=0;j<6;j++){
    const u=x+(j-2.5)*b/6
    box(u,v+.499,d-.031,b/6,.946,.122,0xc4a878)
    frame(f,u,v+.483,d+.051,b/6-.128,.696,.051,0xb09662)
    surface(f,reveal,u,v+1.004,d-.038,b/6-.032,2.37)
    glass(w,f,u,v+1.038,d+.014,b/6-.054,2.352)
    box(u,v+2.731,d+.036,b/6,.058,.065,0xab8b59)
    box(u,v+2.151,d+.054,.032,2.462,.048,0x96794c)
  }
  for(let j=0;j<7;j++)box(x+(j-3)*b/6,v+h/2,d+.041,.069,h,.123,0xb49560)
  for(const k of [.062,.949,1.035,h-.131,h])box(x,v+k,d/2,b+.193,.091,d+.27,k===h?0x6c5037:sand)
  lattice(f,middle,g+1.274,1.561,.929)
  for(let j=-3;j<=3;j++)for(const s of both){
    const u=middle+j*.212
    f.bar(u,g+1.734,.171,.018,.933,.021,iron,s*.195)
  }
  lattice(f,x,g+3.035,1.463,.698)
  lattice(f,X,G+3.881,1.246,1.49)
  for(const s of both){
    const u=X+s*.989
    box(u,G+4.629,.195,.629,1.492,.113,0x9a9382)
    for(let i=0;i<16;i++)f.bar(u,G+3.939+.091*i,.259,.583,.033,.044,0x625e51,0,.393)
  }
  shopBox(f,x,g+2.762,1.997,.756)
  shopBox(f,X,G+2.643,2.412,.684)
  enamel(f,middle,grade(middle)+3.455)
  annaWire(f,[[.007,line-.157,.131],[1.291,line-.291,.171],[5.558,line-.232,.177],
    [8.123,line-.416,.141],[L-.004,line-.223,.154]],.018,0x4a453c)
}

function ironBelly(f,x,y,b,d,railing=false){
  // Slender rods curve back under the rail, including both end returns.
  const profile=[[.008,0],[.117,.088],[.252,.115],[.511,.051],[.798,0],[1.041,0]]
  const span=railing?1.056:1.417,bracket=railing?d-.101:d
  const rod=(u,z,flip)=>annaWire(f,profile.map(([h,k])=>
    [u+k*flip,y+h*span,z+(flip?0:k)]),.013,iron,8)
  const count=Math.ceil(b/.157)
  for(let j=0;j<=count;j++)rod(x+(j/count-.5)*b,bracket,0)
  for(const k of [0,1.041]){
    f.bar(x,y+span*k,bracket,b+.095,.037,.046,iron)
    for(const s of both)f.bar(x+s*b/2,y+span*k,bracket/2,.041,.036,bracket,iron)
  }
  if(railing)for(const s of both)for(let j=0;j<5;j++)rod(x+s*b/2,bracket*j/5,s)
}
function washing(f,x,y){
  for(const s of both){
    f.bar(x+s*1.285,y,.726,.039,.044,1.451,0x716b5c)
    f.bar(x+s*1.285,y+.317,.637,.022,.032,1.432,iron,0,.457)
  }
  for(const z of [1.032,1.388]){
    annaWire(f,[[x-1.285,y,z],[x,y-.083,z],[x+1.285,y,z]],.008,0xc7bb9b)
  }
  for(let j=0;j<6;j++){
    const u=x+(j-2.53)*.403,h=[.887,.712,1.047,.633,.796,.978][j]
    const g=new T.PlaneGeometry(.415,h,7,6),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const a=p.getX(i),b=.5-p.getY(i)/h
      p.setXYZ(i,a+Math.sin(13*a+j)*b*.034,p.getY(i)+b*Math.cos(a*22)*.027,
        Math.cos(38*a+j)*.022*(b+.61)+b*b*.077)
    }
    g.computeVertexNormals()
    f.solid(u,y-h/2-.051,j%2?1.041:1.397,g,[0x172636,0x495765,0x24262a,0x6a3941,0x272a32,0x1d2329][j])
    for(const s of both)f.bar(u+s*.145,y-.036,j%2?1.063:1.419,.025,.099,.024,0xc3b389)
  }
}
function lower(f,top){
  const {w,box,grade}=f,x=13.046,g=grade(x),y=g+4.843
  const u=5.854,a=grade(u)+4.118
  // The battered, dark timber room with red inset panels and laundry sits
  // just uphill of the limestone balcony visible from the junction.
  gallery(w,f,u,a,3.514,3.466,0x2d3839,4,.957)
  for(let j=0;j<4;j++){
    const h=u+(j-1.5)*.878
    box(h,a+.337,1.019,.685,.453,.035,j===1?0x472c2e:0x813c47)
    frame(f,h,a+.336,1.053,.734,.498,.047,0x4e4842)
  }
  washing(f,u,a+.988)
  lattice(f,1.805,grade(1.805)+3.803,1.089,1.273)
  annaPipe(f,3.706,grade(3.706),top-grade(3.706)-.769,0x5c544b)
  // Arch, vertical planks and iron straps. The projecting sill over the
  // gate is on three large scrolled stone brackets.
  surface(f,faded,x,g+.202,-.234,1.804,3.355,null,.621)
  for(let j=-5;j<=5;j++)f.bar(x+j*.163,g+1.585,-.219,.012,2.791,.012,0x5d5748)
  for(const k of [.497,2.419])for(const s of both)
    f.bar(x+s*.485,g+k,-.189,.844,.067,.026,0x514536)
  box(x,g+1.605,-.208,.041,2.981,.048,0x645e4f)
  box(x,y-.147,.539,3.602,.307,1.142,stone)
  box(x,y-.036,.553,3.708,.113,1.171,pale)
  for(const j of [-1,0,1]){
    const a=x+j*1.405
    consoleStone(f,a,y-.242,1.029)
    const side={solid:(u,v,d,geom,m)=>f.solid(a+.164,v,.558,geom.rotateY(Math.PI/2),m)}
    surface(side,corbel,0,y-.571,0,.712,.293)
  }
  ironBelly(f,x,y,3.418,1.109,true)
  casement(w,f,x,y+.069,1.52,2.804,0x8e8267)
  arc(f,x,y+2.746,.129,1.632,.374,.157,.303,stone)
  const side=16.857
  casement(w,f,side,grade(side)+1.181,1.124,2.113,0x5e5b4d,'bars')
  casement(w,f,side,y+.271,1.612,2.411,0x5c5b55)
  ironBelly(f,side,y+.267,1.775,.367)
  casement(w,f,9.31,y+.377,1.253,2.37,bone)
  for(const q of [1.805,u,9.31,x,side]){
    const v=top-6.754+(q===u?1.12:0)
    casement(w,f,q,v,1.476,q===u?2.437:2.856,grey)
    if(q<9)hood(f,q,v+(q===u?2.656:3.161),1.713)
    if(q===x)surface(f,screen,q,v+.081,.235,1.311,2.619)
    if(q>9.31)ironBelly(f,q,v+.062,1.527,.344)
    if(q<9.31&&q!==u)casement(w,f,q,top-2.611,1.214,1.299,0x675d4c,'blind')
  }
  for(const y0 of [y+3.586,top-3.313])box(f.L/2,y0,.081,f.L,.111,.159,stone)
  annaWire(f,[[.021,a+4.142,.111],[4.613,a+3.927,.173],[8.859,a+3.512,.135],
    [13.423,a+3.121,.15],[18.728,a+2.834,.132]],.019,0x373633)
}

// Looking uphill from St John, the long black canopy is on the left.
// This side of the hotel has no photographic evidence of the large white
// Battery Street arches. Its narrow doors and shuttered side lights look
// onto the stairs, opposite the confectionery.
const navy=0x173449,blue=0x345d78,ivory=0xede7d9
const climb=q=>['su-sign',960,1280,q]
const creamReturn=climb([265,507,289,507,293,560,265,559])
const darkReturn=climb([317,331,347,335,347,396,317,391])
const lightReturn=climb([424,446,443,449,445,504,425,503])
function returnLights(f,x,y,b,h,d,tint,picture){
  for(const s of both){
    const v=y+.732,t=h-.957
    for(const [z1,z2]of [[.103,.456],[.545,.86]]){
      const dd=(z1+z2)*d/2
      surface({solid:(u,Y,z,g,m)=>f.solid(x+s*(b/2+.034),Y,dd,g.rotateY(s*Math.PI/2),m)},
        picture,0,v,0,(z2-z1)*d,t)
    }
    for(const j of [.069,.497,.921])f.bar(x+s*b/2,y+h/2,j*d,.134,h-.134,.054,tint)
    for(const k of [.697,.697+.69*(h-.853),h-.134])f.bar(x+s*b/2,y+k,d/2,.132,.058,d,tint)
  }
}
function projecting(f,x,y,b,h,colour,count=4,d=.929){
  gallery(f.w,f,x,y,b,h,colour,count,d)
  returnLights(f,x,y,b,h,d,colour,colour===navy?darkReturn:colour===blue?lightReturn:creamReturn)
}
function southNeighbours(f,id,top){
  const {w,box,L,grade}=f,down=id===below
  const mid=down?3.693:3.127,axes=down?[1.53,5.507]:[1.703,4.667]
  const first=grade(mid)+(down?4.961:4.68),count=down?5:4,step=(top-first-.681)/count
  const main=down?linen:blue
  crown(f,0,L,top,.339)
  for(const x of axes){
    const v=grade(x)
    if(down&&x<2){
      box(x,v+1.556,-.361,1.397,3.035,.048,0xccc1aa)
      for(const s of both){
        const a=x+s*.343
        for(let i=0;i<26;i++)f.bar(a,v+.175+.107*i,-.287,.603,.054,.095,0xc2baa9,0,.342)
        frame(f,a,v+1.539,-.251,.652,2.855,.069,ivory)
      }
    }else hood(f,x,v+(down?3.04:x<2?3.087:2.613),1.389)
  }
  lattice(f,mid,grade(mid)+1.221,.784,1.388)
  for(let k=0;k<count;k++){
    const y=first+k*step,h=Math.min(2.876,step-.397)
    const band=k===0||k===2
    if(band&&down){
      projecting(f,mid,y,4.356,h,k?ivory:linen,6,1.019)
    }else if(band){
      projecting(f,mid,y,4.474,h,main,6,1.018)
    }else{
      for(const x of axes)casement(w,f,x,y+.134,1.265,2.153,down?ivory:blue)
      if(k===1){
        annaRail(f,mid,y,down?5.625:4.941,down?0xb9b4a5:iron,.751)
        for(const q of [-1.947,0,1.947])consoleStone(f,mid+q,y-.158,.757)
      }
    }
  }
  const a=down?.323:L-.224
  annaPipe(f,a,grade(a),top-grade(a)-.649,0x755f4e)
  annaWire(f,[[.014,first-.879,.159],[mid,first-1.213,.108],[L-.009,first-.687,.112]],.015,0x524336)
}
function lightOnArm(f,x,y){
  const d=1.123
  f.box(x,y+.352,.084,.134,.433,.137,iron)
  annaWire(f,[[x,y+.325,.061],[x,y+.633,.474],[x,y+.657,.952],[x,y+.547,d]],.033,iron)
  f.column(x,y+.39,d,.04,.296,.184,iron,4)
  f.column(x,y+.079,d,.224,.15,.434,0xf0d9a2,4)
  f.column(x,y-.182,d,.193,.039,.117,iron,4)
  for(const s of both)for(const t of both)f.bar(x+s*.133,y+.087,d+t*.133,.029,.456,.029,iron)
  f.ball(x,y-.267,d,.046,.06,.046,iron)
}
function restaurantSide(f,top){
  const {box,L,w,grade}=f,x=7.559,g=grade(x)
  const a=4.744,b=10.374,high=10.67,cap=8.43
  // The roof survey steps twice along this parcel. Supplement only the
  // front six metres of the shell. Its opposite wall faces Battery Street.
  crown(f,0,a,top,.29)
  for(const [l,r,v]of [[a,b,high],[b,L-.063,cap]]){
    box((l+r)/2,(v+top)/2-.028,-3.018,r-l,v-top+.056,6.073,stone)
    crown(f,l,r,v,.391)
    box((l+r)/2,v+.051,-3.093,r-l+.023,.106,6.179,pale)
  }
  // Glazed arch in a black surround behind the deep, spotlit soffit.
  f.solid(x,g+2.671,-.938,new T.CircleGeometry(.928,22,0,Math.PI),0x222928)
  arc(f,x,g+2.671,.091,1.988,.995,.102,.247,0x403b32)
  box(x,g+1.417,-.932,1.904,2.547,.081,0x252823)
  glass(w,f,x,g+.222,-.788,1.809,2.492)
  for(const s of both){
    const u=x+s*.461
    frame(f,u,g+1.427,-.741,.904,2.584,.055,0x262d30)
    f.bar(u-s*.333,g+1.376,-.642,.038,.59,.057,0xc5ac80)
    box(x+s*1.108,g+1.361,.136,.231,2.724,.285,0x424038)
  }
  const fascia=g+3.987
  box(x,fascia,.614,5.498,.221,1.314,0x172128)
  box(x,fascia+.124,.622,5.569,.071,1.371,0x253138)
  for(let j=-1;j<=1;j++){
    const u=x+j*1.926
    box(u,fascia-.128,.827,.268,.031,.218,0x676967)
    box(u,fascia-.153,.827,.193,.024,.151,0xd1c6ac)
  }
  lightOnArm(f,x-2.248,fascia+.651)
  for(const s of both){
    const u=x+s*1.922
    lattice(f,u,grade(u)+1.485,.544,.959)
  }
  // Cream case downhill, long ink-blue case over the canopy, two
  // receding lighter blue cases uphill in the 2023 stair photograph.
  const row=grade(2.03)+4.521
  for(let i=0;i<4;i++){
    const y=row+i*(top-row-.565)/4
    if(i%2===0)projecting(f,2.251,y,3.221,2.819,linen,4,.915)
    else casement(w,f,2.251,y+.171,1.537,2.37,ivory)
  }
  const start=fascia+.278,step=(high-start-.594)/5
  // Straight dark fascia under the first window, with no stone volutes
  // passing through the canopy. The weather strip is a single long rail.
  const depth=1.034,width=5.113,H=2.764
  box(x,start+H*.5,depth/2,width,H,depth,navy)
  for(let j=0;j<8;j++){
    const u=x+(j-3.5)*width/8
    surface(f,darkReturn,u,start+.669,depth+.015,width/8-.045,H-.832)
    glass(w,f,u,start+.689,depth+.03,width/8-.055,H-.864)
    frame(f,u,start+.314,depth+.025,width/8-.087,.436,.035,0x345164)
    f.bar(u-width/16,start+H/2,depth+.064,.054,H,.091,navy)
  }
  for(const y of [.064,.637,2.073,H-.066])box(x,start+y,depth/2,width+.149,.11,depth+.206,navy)
  returnLights(f,x,start,width,H,depth,navy,darkReturn)
  for(let k=1;k<5;k++){
    const v=start+k*step
    if(k===2)projecting(f,x,v,4.496,2.71,navy,6,1.022)
    else for(const u of [x-1.157,x+1.157])casement(w,f,u,v+.062,1.376,2.326,navy)
  }
  const upper=12.525,v=grade(upper)+4.268
  for(let k=0;k<4;k++){
    const y=v+k*(cap-v-.691)/4
    if(k===0||k===2)projecting(f,upper,y,3.463,2.816,blue)
    else casement(w,f,upper,y+.119,1.583,2.516,blue,'blind')
  }
  for(const u of [a-.189,b+.188])annaPipe(f,u,grade(u),top-grade(u)-.415,0x7b6953)
}

// The car entrance photographed in August 2010 belongs on the harbour
// side. The lighted hotel name in that image predates the redevelopment.
function batterySide(f,top){
  const {box,w,grade,L}=f,x=10.298,y=grade(x),garage=5.794,G=grade(garage)
  const centre=8.021,b=8.493
  crown(f,0,L,top,.353)
  arc(f,garage,G+2.481,.139,2.793,1.308,.149,.269,pale)
  box(garage,G+1.316,-.548,2.764,2.374,.186,0x252523)
  for(let k=-8;k<=8;k++)f.bar(garage+k*.157,G+1.313,-.428,.039,2.333,.064,0x353431)
  const spring=y+2.394
  arc(f,x,spring,.122,3.331,1.633,.169,.261,stone)
  arc(f,x,spring,-.31,2.165,1.093,.399,.427,ivory)
  arc(f,x,spring,-.186,2.893,1.454,.182,.116,0xaaa385)
  for(const s of both){
    const u=x+s*1.294
    box(u,y+1.205,-.304,.41,2.426,.449,ivory)
    f.bar(u+s*.269,y+1.191,-.163,.136,2.427,.106,0xb8ad8e)
    box(x+s*.544,y+1.256,-.643,1.083,2.355,.143,0x464841)
    frame(f,x+s*.544,y+1.265,-.54,1.037,2.338,.108,0x665945)
    glass(w,f,x+s*.544,y+.207,-.464,.856,2.11)
    f.bar(x+s*.116,y+1.294,-.441,.063,.478,.072,0xac8444)
  }
  box(x,spring-.019,-.494,2.166,.157,.229,0x503f30)
  for(let i=-3;i<=3;i++){
    const angle=i*.405
    f.bar(x+Math.sin(angle)*1.541,spring+Math.cos(angle)*1.541,-.141,.047,.254,.082,iron,-angle)
  }
  const first=Math.max(y+4.604,G+4.424),rise=(top-first-.726)/5
  for(let j=0;j<5;j++){
    const v=first+j*rise
    box(centre,v-.171,.731,b+.227,.274,1.537,ivory)
    box(centre,v-.068,1.482,b+.267,.199,.174,iron)
    if(!j)for(const a of [-3.799,-3.234,-.631,.028,.682,3.137,3.712]){
      box(centre+a,v-.486,.629,.224,.367,1.316,pale)
      box(centre+a,v-.655,.549,.226,.065,1.113,stone)
    }
    const H=rise-1.066
    for(let k=0;k<8;k++){
      const u=centre+(k-3.5)*1.017
      box(u,v+H/2,.057,1.003,H,.121,0x2e393d)
      surface(f,reveal,u,v+.041,.137,.933,H-.075)
      frame(f,u,v+H/2,.171,1.026,H,.058,0x8e8576)
      glass(w,f,u,v+.071,.196,.908,H-.16)
      if(k===0||k===7)for(let j=0;j<21;j++)f.bar(u,v+.091+.109*j,.238,.901,.05,.066,0xb8ae99,0,.33)
    }
    box(centre,v+H+.346,.134,b-.108,.716,.275,0xb3a890)
    for(let i=0;i<68;i++)f.bar(centre+(i-33.5)*.121,v+H+.361,.287,.046,.687,.077,0x695b47)
    for(const s of both){
      const u=centre+s*2.196
      f.bar(u,v+H+.273,.444,.059,.059,.347,iron)
      f.ball(u,v+H+.284,.596,.144,.152,.144,0xf2dcab,8)
      const end=centre+s*b*.5
      f.bar(end,v+1.044,.774,.037,.052,1.441,iron)
      for(let k=0;k<7;k++)f.bar(end,v+.536,.183+k*.191,.019,1.013,.021,0x999891)
    }
    for(const h of [.047,.963,1.044])f.bar(centre,v+h,1.434,b,.052,.051,iron)
    for(let k=0;k<=56;k++){
      const u=centre+(k/56-.5)*b
      f.bar(u,v+.531,1.434,.024,.966,.021,iron)
      if(k%5===3)f.ball(u,v+.536,1.435,.058,.139,.035,0x918163,6)
    }
    // Four pale cases here complete the row of three stacks seen
    // from Victoria Gate in Vincentz's March 2013 photograph.
    if(j<4)hotelGallery(f,v+.162,j)
    else casement(w,f,1.773,v+.168,1.337,2.383,linen)
    if(j<3){
      const V=v+.162
      if(j===1)annaRail(f,14.328,v+.099,2.713,iron,.868)
      if(j===0)projecting(f,14.328,V,2.865,2.599,linen,4,.827)
      else casement(w,f,14.328,V,1.37,2.267,bone,'blind')
    }else casement(w,f,14.328,v+.168,1.337,2.383,linen)
  }
  annaPipe(f,L-.248,grade(L-.248),top-grade(L-.248)-.515)
}

export function ursulaNorth(w,face,id,edge,top){
  const row=frontRow(id,edge)
  if(!row)return false
  const f=annaFrame(w,face),n=id-base
  for(const [centre,width,depth,height,paint,arch=0]of row)
    annaDoor(f,{centre,width,depth,height},paint,arch)
  if(south.has(id)){
    if(id===british&&edge===3)restaurantSide(f,top)
    else if(id===british)batterySide(f,top)
    else southNeighbours(f,id,top)
    f.finish()
    return true
  }
  crown(f,0,f.L,top,n===75?.244:.372)
  if(n<71)stMary(f,n,top)
  else if(n===71)twin(f,top)
  else if(n<74)narrow(f,n,top)
  else if(n<79)sugar(f,n,top)
  else lower(f,top)
  f.finish()
  return true
}
