import * as T from 'three'
import {annaDoor,annaWire,annaPipe,annaGrate,annaUnit} from './annaStreet.js'
import {sash,ledge} from './ursulaCentral.js'
import {surface,glass} from './storefront.js'
import {seaFlights,seaLevel} from './infirmaryCoastGrade.js'

const cafe=552448499,cinema=552448498,office=261426807,yard=261426825,flats=261426848
const old='dark',lime='light',stone='stone',iron=0x282c2c,verdigris=0x225048,
      bottle=0x21533b,linen=0xe5dac0,sand=0xc8aa74,ash=0x827e74,grey=0x646f6a,
      shadow=0x222221,ivory=0xe7e3d6,dust=0xb59770,red=0xb73534,S=[-1,1]
const byWall=new Map()
function plan(id,e,openings=[]){
  byWall.set(id+'-'+e,openings.map(([centre,width,depth,height])=>({centre,width,depth,height})))
}
for(const i of [0,1,2,3])for(const id of [office,cinema,cafe])plan(id,i)
plan(office,0,[[5.747,1.194,3.07,2.648]])
plan(office,1,[[8.786,1.12,.688,2.431]])
plan(cafe,2,[[2.189,1.385,.91,2.749],[8.55,1.91,1.24,2.722],[16.51,1.716,1.22,2.736]])
plan(cinema,0,[[2.483,1.437,1.455,2.611],[4.873,1.507,1.42,2.611]])
plan(cinema,3,[[2.062,1.903,.68,2.51],[11.07,1.38,.671,2.53],[25.88,1.48,.856,2.6]])
plan(yard,0,[[1.976,1.346,.578,2.678],[6.002,1.515,.597,2.597]])
plan(yard,1,[[6.315,2.861,.627,2.666]])
plan(yard,2);plan(yard,3)
plan(yard,4,[[3.411,1.324,.584,2.652],[9.876,1.593,.679,2.961]])
plan(yard,7,[[5.666,1.256,.583,2.782],[20.238,1.481,.583,2.861],[33.463,1.508,.624,2.729]])
plan(flats,0,[[4.262,1.28,.572,2.578],[13.867,1.272,.637,2.591],[23.385,1.289,.61,2.669],
              [32.698,1.289,.599,2.695],[42.118,1.283,.556,2.778]])
plan(flats,1,[[7.05,1.265,.583,2.682]])
export function infirmaryCoastCuts(id,e){return byWall.get(id+'-'+e)}
const surveyed=[[-9.574,-13.545,-15.53],[-15.53,-15.53,-14.413],[-14.413,-15.52],[-15.52],
                [-13.013,-13.013,-8.45,-8.45],null,null,[-8.45,-6.71,-6.71,-6.71,-6.71,-6.71,-6.71,-6.71,-9.574,-9.574]]
const top={[cafe]:-17.676,[cinema]:-17.757,[office]:-16.901,[flats]:-6.45}
export function infirmaryCoastRoofs(id,e,bays){
  if(!infirmaryCoastCuts(id,e))return
  const s=id===yard?surveyed[e]:null
  for(const [j,b]of bays.entries())b.roof=s?s[Math.floor(j*s.length/bays.length)]:top[id]
}
function span(w,[x,z],[u,v]){
  const L=Math.hypot(u-x,v-z),tx=(u-x)/L,tz=(v-z)/L,yaw=-Math.atan2(tz,tx)
  const at=(a,d=0)=>[x+a*tx-d*tz,z+a*tz+d*tx]
  function box(a,y,d,b,h,t,c,roll=0,pitch=0){const [i,j]=at(a,d);w.box(i,y,j,b,h,t,c,yaw,roll,pitch)}
  function solid(a,y,d,g,c){const [i,j]=at(a,d);w.mesh(g,c,i,y,j,yaw)}
  return {L,yaw,at,solid,w,tx,tz,grade:a=>w.ground(...at(a)),box,bar:box}
}
function block(f,x,d,b,t){
  f.w.block(...f.at(x,d),b,t,f.yaw)
  f.w.colliders.at(-1).infirmaryCoast=true
}
function fence(f,a,b,d,t=.097){block(f,(a+b)/2,d,b-a,t)}
function beam(f,u,y,d,v,h,b,t,c){
  f.box((u+v)/2,(y+h)/2,d,Math.hypot(v-u,h-y),b,t,c,Math.atan2(h-y,v-u))
}
function tube(f,x,y,d,u,h,r){
  const g=new T.CylinderGeometry(r,r,Math.hypot(u-x,h-y),7,1,true)
  g.rotateZ(Math.atan2(h-y,u-x)-Math.PI/2)
  f.solid((x+u)/2,(y+h)/2,d,g,verdigris)
}
function coping(f,u,y,b){
  f.box(u,y-.272,.031,b,.151,.115,old)
  f.box(u,y-.127,.076,b+.065,.186,.204,stone)
  f.box(u,y-.016,.086,b+.108,.066,.269,lime)
}
function slats(f,x,v,b,h,p=bottle){
  f.box(x,v+h/2,.05,b+.043,h+.051,.105,shadow)
  for(const s of S){
    const u=x+s*b*.25
    f.bar(u,v+h/2,.107,b*.492,h,.077,p)
    for(const k of S){
      const z=v+h*(.5+k*.232)
      f.bar(u,z,.15,b*.392,h*.401,.038,0x1d372e)
      for(let j=-4;j<=4;j++)f.box(u,z+j*h*.043,.173,b*.384,.027,.043,p,0,.449)
    }
    for(const k of S)f.bar(u+k*b*.202,v+h/2,.153,b*.078,h,.055,p)
    for(const j of [.045,.5,.955])f.bar(u,v+h*j,.159,b*.465,h*.084,.053,p)
  }
  f.box(x,v-.04,.055,b+.156,.078,.145,lime)
}
function sign(f,x,y,d,b,h,lines,bg='#252828',ink='#f4eddf',font='Arial'){
  const key='infirmary-'+lines.join('/')+bg
  if(!f.w.mats[key]){
    const c=document.createElement('canvas')
    c.width=Math.min(1024,Math.max(128,Math.round(512*b/h)));c.height=512
    const g=c.getContext('2d')
    g.fillStyle=bg;g.fillRect(0,0,c.width,512)
    g.fillStyle=ink;g.textBaseline='middle';g.textAlign='center'
    for(const [i,s] of lines.entries()){
      g.font='bold '+Math.floor((i?306:381)/lines.length)+'px '+font
      g.fillText(s,c.width/2,512*(i+.5)/lines.length,c.width*.885)
    }
    const tex=new T.CanvasTexture(c)
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
    f.w.mats[key]=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide})
  }
  f.solid(x,y,d,new T.PlaneGeometry(b,h),f.w.mats[key])
}

// Street to shore. The second and third intermediate landings are distributed
// between the measured side entrance and the end of the flight.
function shoreSteps(w){
  const f=span(w,[938.39,189.01],[960.51,218.27])
  for(const [i,[a,b,n]]of seaFlights.entries()){
    const pitch=(b-a)/n
    for(let j=0;j<n;j++){
      const u=a+(j+.5)*pitch,y=seaLevel(u)+.037
      f.box(u,y-.132,0,pitch+.006,.264,2.246,'paving')
      f.box(u+pitch/2-.027,y-.028,0,.059,.058,2.247,j%3===1?0xb3a999:0xa59f92)
    }
    const stop=i===3?37.78:seaFlights[i+1][0]
    f.box((b+stop)/2,seaLevel(b)-.091,0,stop-b+.01,.251,2.244,'paving')
    for(const s of S){
      // Keep the mapped path from the south-west clear on the first landing.
      const open=s>0&&i===0,end=open||i===3?b:stop
      const d=1.078*s
      fence(f,a,end,d,.128)
      if(s<0&&i<3)fence(f,a,end,-1.397,.519)
      const cross=[a,b]
      if(end>b)cross.push(end)
      const riser=s<0&&i<3
      for(const [k,u]of cross.entries())if(k){
        const v=cross[k-1],p=seaLevel(v),q=seaLevel(u)
        if(riser){
          const h=i===0?.482:i===1?1.507:2.879
          // The cliff closes behind the upper rail. Bed the retaining wall
          // between the outer nose of the steps and the café foundation.
          beam(f,v,p+h/2-.155,-1.399,u,q+h/2-.155,h,.507,old)
        }
        beam(f,v,p+.071,d,u,q+.071,.216,.157,stone)
        for(const h of [.482,.979])tube(f,v,p+h,d,u,q+h,.024)
      }
      const count=Math.ceil((b-a)/1.854)
      for(let j=0;j<=count;j++){
        const u=a+j*(b-a)/count
        tube(f,u,seaLevel(u)+.106,d,u,seaLevel(u)+.991,.026)
        f.box(u,seaLevel(u)+.172,d,.097,.021,.115,verdigris)
      }
      if(open||i===3||!i){
        const u=open||i===3?b:a,y=seaLevel(u),r=open||i===3?1:-1
        annaWire(f,[[u,y+.979,d],[u+r*.123,y+.974,d],[u+r*.183,y+.904,d],
          [u+r*.19,y+.568,d],[u+r*.131,y+.491,d],[u,y+.482,d]],.024,verdigris,12)
      }
    }
  }
  // A broken face of rock is visible on the left of the descent. Only
  // the rock itself is taken from the two photographs. The staircase,
  // kerb, railings and landings are independent, walkable geometry.
  for(const [i,[a,b,h]]of [[11.1,15.89,3.19],[15.89,21.4,5.56],[21.4,26.14,7.82],[26.14,29.85,7.13],[29.85,31.792,4.58]].entries()){
    const x=(a+b)/2,y=seaLevel(b)-.46,depth=-1.787
    const tex=i%2?['ic-shore',500,370,[346,173,383,161,383,209,348,218]]:['ic-steps',500,750,[463,488,498,437,499,580,461,604]]
    f.box(x,y+h/2,depth-.452,b-a+.007,h,.882,old)
    fence(f,a,b,depth-.418,1.039)
    surface(f,tex,x,y,depth,b-a+.005,h,(s,t)=>.083+.076*Math.sin(4.37*s+3*t)*Math.sin(s*13.1+t*5.67))
    f.box(x,y+h,depth-.436,b-a+.02,.115,1.048,stone)
  }
}

function mast(f,u,d,y,h,c,boards=[]){
  f.column(u,y+h*.5,d,.027,.046,h,iron,8)
  f.column(u,y+.127,d,.113,.151,.253,ash,8)
  f.bar(u+.431,y+h-.09,d,.967,.04,.046,iron)
  block(f,u,d,.092,.092)
  if(!boards.length)return
  // Narrow fabric banners hang from horizontal crossarms. The free lower
  // edge and crease keep them legible both edge on and from the street.
  const g=new T.PlaneGeometry(.869,2.281,11,6),p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const a=p.getX(i),b=p.getY(i)
    p.setZ(i,Math.sin(a*9.18+b*.79)*(.065-.045*b))
  }
  g.computeVertexNormals()
  f.solid(u+.488,y+h-1.248,d,g,c)
  const blue=c!==red
  sign(f,u+.488,y+h-.572,d+.064,.761,.556,boards,blue?'#e2e1db':'#b73534',blue?'#243b51':'#fff7e7')
  sign(f,u+.488,y+h-2.053,d+.116,.77,.31,blue?['WAR MUSEUM']:['FORT ST ELMO'],blue?'#233e66':'#b73534')
}
function ticketOffice(f,e,cuts){
  const r=top[office],L=f.L,b=5.747,v=f.grade(b),white=r-2.348
  coping(f,L/2,r,L)
  // Whitewash stops at a single level across the sloping return.
  let a=0
  for(const o of [...cuts,{centre:L,width:0}]){
    const end=o.centre-o.width/2
    f.bar((a+end)/2,white-1.606,.014,end-a,3.212,.036,ivory)
    a=end+o.width
  }
  if(e){
    if(cuts.length)annaDoor(f,cuts[0],bottle,0,true)
    for(const u of e===1?[2.107,5.462]:e===2?[3.29,7.179]:[2.976,8.043]){
      if(e===2){
        sash(f,u,r-2.806,1.419,1.607,ivory)
        annaGrate(f,u,r-2.762,1.281,1.53)
      }else slats(f,u,r-2.84,.866,1.342)
    }
    if(e===1||e===3)annaPipe(f,L-.31,f.grade(L)-.077,r-f.grade(L)-.108,grey)
    return
  }
  const roof=new T.Shape()
  roof.moveTo(-2.514,0);roof.lineTo(0,.682);roof.lineTo(2.514,0);roof.closePath()
  f.solid(b,r-.024,-.321,new T.ExtrudeGeometry(roof,{depth:.469,bevelEnabled:false}),stone)
  for(const s of S){
    beam(f,b,r+.678,.084,b+s*2.535,r+.013,.116,.289,lime)
    slats(f,b+s*2.981,r-2.825,.824,1.326,0x19673d)
    f.box(b+s*.633,v+1.536,.028,.077,2.236,.096,stone)
    f.bar(b+s*.594,v+2.564,.009,.076,.212,.066,dust,-s*.602)
  }
  f.box(b,v+2.749,.065,1.766,.216,.196,stone)
  f.box(b,v+.036,-1.429,1.19,.222,3.064,'paving')
  f.bar(b,v+1.324,-2.997,1.184,2.636,.058,0x413a30)
  for(const s of S){
    const u=b+s*.286
    f.bar(u,v+1.789,-2.924,.488,1.302,.033,0xaebcbd)
    for(const k of S)f.bar(u+k*.238,v+1.799,-2.881,.039,1.346,.049,ivory)
    for(let j=-1;j<=1;j++)f.bar(u,v+1.784+j*.45,-2.88,.486,.041,.042,ivory)
  }
  f.bar(b,v+.648,-2.281,1.177,.997,.501,0x29292a)
  f.bar(b,v+1.159,-2.259,1.184,.054,.614,0xa77448)
  f.bar(b-.337,v+1.26,-2.314,.248,.155,.171,iron)
  f.bar(b+.241,v+1.259,-2.213,.317,.124,.221,linen)
  glass(f.w,f,b,v+1.232,-2.114,1.164,1.39)
  sign(f,b+1.193,v+1.76,.087,.794,.496,['Heritage Malta','Reception'],'#b92633')
  sign(f,b-.908,v+1.821,.08,.244,.277,['i'],'#aa2031')

  // Shallow single riser, a level pad and the rail-lined sloping return.
  const p=b-.971,k=b+.919,t=L-.74,y=v+.129,end=f.grade(t)+.062
  f.box((p+k)/2,y-.153,.834,k-p,.306,1.704,'paving')
  beam(f,k,y-.134,.834,t,end-.134,.264,1.703,'paving')
  const rail=0x464d50
  for(const [a,q,s,h,d]of [[k,t,y,end,1.634],[k,t,y,end,.101]]){
    for(const z of [.321,.904])beam(f,a,s+z,d,q,h+z,.036,.037,rail)
    for(let j=0;j<=4;j++)f.box(a+(q-a)*j/4,s+(h-s)*j/4+.456,d,.044,.917,.043,rail)
    fence(f,a,q,d)
  }
  for(const d of [.118,1.628])f.column(p,y+.401,d,.023,.023,.811,rail)
  annaWire(f,[[p,y+.771,.118],[p,y+.908,.181],[p,y+.908,1.554],[p,y+.784,1.628]],.024,rail,16)
  block(f,p,.874,.073,1.519)
  for(const j of [1,3]){
    const u=k+(t-k)*j/4
    f.bar(u,y+(end-y)*j/4+.617,1.667,.833,.479,.021,ivory)
    for(const k of [-1,0,1])f.bar(u+k*.191,y+(end-y)*j/4+.617,1.68,.098,.153,.011,0xb2aea0)
  }
  for(const [i,u] of [4.08,7.917,10.39].entries())
    mast(f,u,2.441,f.w.ground(...f.at(u,2.441)),5.106,i===1?0x283d61:red,
      i===1?['NATIONAL','WAR MUSEUM']:['Heritage','Malta'])
  // The marked gate joins the ticket office to the low wall of the cinema.
  // Retain a clear two-way opening centred on the mapped access lane.
  const gate=span(f.w,[989.81,177.38],[993.82,184.2])
  for(const [l,r] of [[0,1.021],[4.284,gate.L]]){
    const m=(l+r)*.5,y=gate.grade(m)
    for(let u=l;u<r;u+=.135)gate.box(u,y+1.24,0,.031,2.517,.036,iron)
    for(const h of [.296,2.36])gate.box(m,y+h,0,r-l,.055,.059,iron)
    for(const x of [l,r])gate.box(x,y+1.275,0,.12,2.66,.14,grey)
    fence(gate,l,r,0,.109)
  }
}

function poster(f,x,y,d,b,h){
  f.bar(x,y,d,b,h,.057,0x322f2a)
  sign(f,x,y+h*.427,d+.032,b*.99,h*.117,['ENTRANCE'],'#262525')
  surface(f,'knights',x,y+.063*h,d+.034,b*.963,.306*h)
  sign(f,x,y-.067*h,d+.034,b*.99,.263*h,['THE MALTA','EXPERIENCE'],'#2b2825','#f3e8c5','Georgia')
  sign(f,x,y-.244*h,d+.035,b*.99,h*.097,['Sacra Infermeria'],'#572929','#f4dfbd','Georgia')
  const colours=[red,linen,0x3c5f82,red,0xd4a34e,0xd2ded8,0x27654d,red]
  for(let i=0;i<8;i++)f.bar(x+(i-3.5)*b/9,y-h*.329,d+.034,b*.096,.033*h,.013,colours[i])
  f.bar(x,y-h*.412,d+.032,b*.658,.097*h,.027,0x837969)
  f.bar(x,y-h*.412,d+.048,b*.565,.067*h,.019,shadow)
}
function lightDoor(f,o,col){
  const {centre:x,width:b,depth:d,height:h}=o,y=f.grade(x)
  f.box(x,y+.034,-d*.5,b,.119,d+.129,'paving')
  f.bar(x,y+h*.5,-d+.022,b,h,.033,0x282624)
  for(const v of [.179,.39,.649]){
    f.bar(x,y+v*h,-d+.094,b,.049,.181,0x795336)
    for(let j=-3;j<=3;j++)f.bar(x+b*j*.124,y+v*h+.138,-d+.11,.093,.225-.018*(j%3),.104,
      [0xc2b9a2,0x766046,0x365245,0xa47144][Math.abs(j)])
  }
  for(const k of [-1,0,1])f.bar(x+k*b*.464,y+h/2,-d*.613,.076,h,.078,col)
  for(const v of [.047,.266,.8,.98])f.bar(x,y+h*v,-d*.611,b,.082,.088,col)
  glass(f.w,f,x,y+.075,-d*.59,b-.077,h-.127)
  for(const s of S){
    f.bar(x+s*.091,y+1.124,-d*.541,.028,.46,.039,0xc4ba9c)
    f.box(x+s*(.5*b+.098),y+h/2,.082,.201,h,.181,stone)
  }
  f.box(x,y+h+.109,.116,b+.678,.207,.252,stone)
}
function table(f,u,d){
  const y=f.w.ground(...f.at(u,d))
  f.column(u,y+.385,d,.046,.061,.74,iron)
  f.column(u,y+.083,d,.223,.276,.086,iron)
  f.bar(u,y+.762,d,.708,.064,.668,0x493b2f)
  f.bar(u,y+.786,d,.73,.034,.685,0x87715c)
  for(let j=-3;j<=3;j++)f.bar(u+.089*j,y+.806,d,.006,.009,.657,0x655347)
  for(const s of S){
    const x=u+.629*s,z=f.w.ground(...f.at(x,d))
    for(const k of S){
      for(const p of S)f.bar(x+p*.186,z+.231,d+k*.202,.034,.464,.032,iron,-p*.068)
      f.bar(x+.193*s,z+.622,d+k*.201,.033,.561,.033,iron,-s*.115)
      f.bar(x,z+.637,d+k*.201,.434,.037,.032,iron)
      f.bar(x-.172*s,z+.531,d+k*.201,.03,.226,.034,iron)
    }
    for(let j=0;j<5;j++)f.bar(x+s*(.186+.009*j),z+.618+.064*j,d,.032,.054,.411,0x352d29)
    f.bar(x,z+.456,d,.418,.054,.43,0x3c3531)
  }
  f.column(u-.133,y+.892,d,.041,.046,.181,0xefe1c9)
  f.column(u-.133,y+.987,d,.034,.039,.025,0x716d58)
  f.column(u+.118,y+.853,d+.083,.068,.058,.103,ivory)
  block(f,u,d,1.692,.672)
}
function terrace(f){
  const gate=span(f.w,f.at(f.L,8.94),f.at(f.L,-.514)),outer=gate.L
  for(const x of [outer-4.238,outer]){
    const y=gate.grade(x)
    gate.box(x,y+1.487,0,.686,3.116,.664,stone)
    gate.box(x,y+2.921,0,.728,.135,.734,lime)
    gate.box(x,y+3.112,0,.862,.266,.843,stone)
    gate.box(x,y+3.271,0,.808,.074,.834,lime)
    poster(gate,x,y+1.612,.359,.657,2.161)
    block(gate,x,0,.684,.643)
  }
  const edge=outer-4.58,y=gate.grade(edge/2)
  gate.box(edge/2,y+.531,-.096,edge,1.331,.45,stone)
  gate.box(edge/2,y+1.194,-.096,edge+.073,.108,.531,lime)
  for(let j=0;j<25;j++){
    const x=(j+.5)*edge/25
    gate.box(x,y+1.843,-.086,.036,1.309,.042,iron)
    gate.box(x,y+2.514,-.086,.089,.089,.039,iron,Math.PI*.25)
  }
  for(const h of [1.399,2.303])gate.box(edge/2,y+h,-.089,edge,.043,.051,iron)
  fence(gate,0,edge,-.1,.484)
  gate.box(edge*.48,y+1.754,.052,edge*.91,1.152,.072,0x3c2221)
  surface(gate,'knights',edge*.48,y+1.288,.092,edge*.879,.796)
  sign(gate,edge*.48,y+2.214,.095,edge*.91,.27,['THE MALTA EXPERIENCE'],'#421f1d','#f7dcb2','Georgia')
  // Both gates fold back against the walls. The mapped footway entering
  // close to the right-hand post remains clear of the terrace furniture.
  for(const d of [-.123,3.414]){
    const a=f.L-1.91,b=f.L-.039
    for(let j=0;j<=12;j++){
      const x=a+j*(b-a)/12
      f.bar(x,y+1.298,d,.032,2.339,.04,iron)
      f.bar(x,y+2.472,d,.082,.082,.046,iron,.7854)
    }
    for(const z of [.242,1.044,2.368])f.bar((a+b)/2,y+z,d,b-a,.054,.052,iron)
    fence(f,a,b,d,.067)
  }
  for(const [i,d]of [4.182,6.918,-.635].entries()){
    const x=f.L-.365,g=f.w.ground(...f.at(x,d))
    mast(f,x,d,g,i===1?5.925:5.31,i===1?0x8c2e45:0x73312b,[])
    const flag=span(f.w,f.at(x,d),f.at(x,d-1.03))
    sign(flag,.472,g+(i===1?4.796:4.18),.021,.853,2.059,['THE MALTA','EXPERIENCE'],'#7d3546','#eee4d5','Georgia')
  }
  // The long wall of awning is suspended from the building, with the
  // two rows of tables outside the through route to the rear entrance.
  for(let j=0;j<3;j++){
    const x=6.617+j*4.012,h=-18.855
    f.box(x,h+.274,1.86,4.015,.061,3.773,0xeddfbd,0,.121)
    f.bar(x,h+.043,3.716,4.011,.234,.037,0xe2ce9d)
    for(let k=-7;k<=7;k++)f.bar(x+.264*k,h-.088,3.727,.253,.061,.04,linen)
    for(const s of S)f.box(x+s*1.936,h+.221,1.851,.053,.074,3.738,ivory,0,.121)
  }
  for(const u of [5.161,9.56,13.714,17.343])table(f,u,2.756)
  for(const u of [4.14,7.077,10.13,13.209,16.258,19.09])table(f,u,5.172)
  for(const x of [3.541,7.471,11.408,15.331,19.261]){
    const y=f.w.ground(...f.at(x,6.14))
    f.box(x,y+.182,6.14,3.824,.495,.447,0x4c4840)
    for(let k=-5;k<=5;k++){
      f.ball(x+k*.342,y+.697,6.132,.348,.344+.142*Math.cos(x*k),.299,k%2?0x657846:0x51653c,6)
    }
    block(f,x,6.14,3.824,.446)
  }
}
function kitchen(f,e,cuts){
  const L=f.L,h=top[cafe]
  coping(f,L/2,h,L)
  if(e===0){
    shoreSteps(f.w)
    for(const x of [2.303,6.713,11.391,15.736,19.009])annaGrate(f,x,h-1.431,.902,.489)
    for(const x of [.345,10.37,20.51])annaPipe(f,x,f.grade(x),h-f.grade(x)-.291)
  }else if(e===1||e===3){
    for(const x of [1.921,4.554,7.293])slats(f,x,h-2.93,1.147,1.704,e===3?bottle:verdigris)
    f.box(L/2,h-3.86,.031,L,.535,.077,old)
  }else{
    for(const o of cuts)lightDoor(f,o,bottle)
    for(const x of [5.328,12.371,14.371,18.781])slats(f,x,h-2.96,1.096,1.713)
    sign(f,8.55,h-.709,.199,2.677,.409,['ST ELMO KITCHEN'],'#284437','#efe6ce','Georgia')
    // OSM 7140825067 places the machine in the patio by the doors.
    const y=f.grade(10.742)
    f.bar(10.742,y+1.108,.103,.905,2.269,.221,0x3b4655)
    f.bar(10.742,y+1.401,.225,.63,.422,.089,0x1b2225)
    f.bar(10.742,y+1.397,.276,.502,.349,.027,0x6b8388)
    sign(f,10.742,y+1.966,.217,.932,.331,['ATM'],'#334579','#eed999')
    for(const h of [.76,1.101])f.bar(10.742,y+h,.217,.506,.064,.118,iron)
    terrace(f)
  }
}
function experience(f,e,cuts){
  const L=f.L,h=top[cinema]
  coping(f,L/2,h,L)
  for(const o of cuts)e===0?lightDoor(f,o,iron):annaDoor(f,o,verdigris,0,true)
  if(e===0){
    f.box(3.61,h+.292,-.322,4.436,.939,.279,0x212427)
    sign(f,3.61,h+.308,-.171,4.257,.838,['THE MALTA','EXPERIENCE'],'#252326','#ebd7bb','Georgia')
    poster(f,3.626,h-2.276,.109,.681,2.114)
    f.box(.782,h-2.721,.115,.877,1.913,.24,old)
    annaGrate(f,.786,h-2.961,.652,1.094)
  }else if(e===3){
    for(const x of [4.798,7.456,14.126,17.99,21.521])slats(f,x,h-2.159,1.159,1.498)
    for(const x of [.334,8.98,20.137,27.98])annaPipe(f,x,f.grade(x),h-f.grade(x)-.294)
  }else if(e===1){
    // This edge is effectively part of the outer retaining face.
    for(let i=0;i<6;i++){
      const x=(i+.5)*L/6
      f.box(x,h-5.81,.046,L/6-.033,10.762,.121,old)
      f.box(x,h-3.341,.122,L/6-.026,.237,.254,lime)
      annaGrate(f,x,h-1.543,1.106,.67)
    }
  }else slats(f,L/2,h-2.421,1.207,1.436)
}

// The rear of the Merchants Street block continues the floor lines and
// spacing of hospitalWest.js. Service lights rather than shopfronts face
// Beatu Nazju Falzon. Keep the alley and the existing opposite wall intact.
function homes(f,e,cuts){
  const r=top[flats],L=f.L
  ledge(f,L/2,r-.213,L,.327)
  ledge(f,L/2,r-.488,L,.202)
  for(const [i,o]of cuts.entries())annaDoor(f,o,i%2?0x395958:0x465050,0,true)
  const axes=e?[1.913,4.428,7.05,9.757,12.201]:
    [1.654,4.262,7.375,10.625,13.867,17.033,20.228,23.385,26.519,29.619,32.698,35.847,39.032,42.118,44.897]
  for(const [i,x]of axes.entries()){
    const doors=cuts.some(t=>Math.abs(t.centre-x)<.126)
    const y=f.grade(x)
    if(!doors)annaGrate(f,x,Math.max(y+.861,r-12.066),1.109,1.483,i%5===0)
    for(let k=0;k<3;k++){
      const balcony=doors&&(!e||k===1)||e&&(i===1||i===3)
      const v=r-9.267+k*3.069,c=(i+k)%5===3?grey:ivory
      sash(f,x,v+(balcony?.058:.483),1.111,balcony?2.149:1.568,c,(i+3*k)%11===2?'l':'')
      if(!balcony)continue
      const b=1.988,d=.718
      f.box(x,v-.089,d*.502,b+.111,.183,d+.166,lime)
      for(const s of S){
        f.box(x+s*.662,v-.273,.341,.214,.187,.626,stone)
        f.box(x+s*.662,v-.456,.198,.189,.231,.375,stone,0,.434)
      }
      const rail=k===2||e?iron:grey
      if(k===2||e){
        for(let j=-6;j<=6;j++)f.bar(x+j*b/12,v+.478,d,.023,.966,.031,rail)
      }else{
        surface(f,['hw-arches',800,1200,[48,455,89,474,82,511,44,494]],x,v+.077,d,b,.783)
        for(const j of [-1,0,1])f.bar(x+j*b/2,v+.488,d+.021,.054,.987,.053,rail)
      }
      for(const h of [.069,.886,.971]){
        f.bar(x,v+h,d,b+.031,.046,.054,rail)
        for(const s of S)f.bar(x+s*b/2,v+h,d/2,.036,.042,d,rail)
      }
    }
    if(i%4===2)annaUnit(f,x+.86,r-5.549,.341)
  }
  for(const x of e?[.376,10.806]:[.30,9.59,18.581,28.055,37.37,46.254])
    annaPipe(f,x,f.grade(x),r-f.grade(x)-.491,grey)
  // Each conduit stays on its own wall, above public head height.
  annaWire(f,[[.18,r-8.693,.168],[L*.241,r-8.984,.214],[L*.556,r-8.714,.164],
    [L*.77,r-8.948,.203],[L-.177,r-8.719,.16]],.018,iron,28)
}
function service(f,e,cuts,bays){
  const L=f.L,b=L/bays.length
  let a=0
  for(const [i,o]of bays.entries()){
    if(o.roof===bays[i+1]?.roof)continue
    const end=(i+1)*b
    coping(f,(a+end)/2,o.roof,end-a)
    if(o.roof>-12){
      f.bar((a+end)/2,o.roof-1.94,.053,end-a-.063,3.375,.092,0xdacdb2)
      f.box((a+end)/2,o.roof-3.56,.107,end-a,.153,.223,stone)
    }
    a=end
  }
  for(const [j,o]of cuts.entries()){
    if(e===1){
      const {centre:x,width:b,depth:d,height:h}=o,y=f.grade(x)
      f.bar(x,y+h/2,-d+.054,b,h,.089,grey)
      for(let i=0;i<23;i++)f.bar(x,y+.081+i*.109,-d+.109,b-.041,.018,.047,0x515956)
      f.box(x,y+h+.105,.072,b+.347,.231,.174,stone)
      for(const s of S)f.box(x+s*(b/2+.053),y+h/2,.066,.116,h,.151,old)
    }else annaDoor(f,o,j===1?0x416047:0x4e605c,0,true)
  }
  const axes=e===0?[1.976,6.002,10.172]:e===1?[1.979,6.315,10.912]:
    e===2?[1.959,5.826]:e===3?[2.39]:e===4?[1.347,3.411,6.28,9.876,12.452]:
    [2.394,5.666,8.915,12.012,15.207,17.785,20.238,23.296,26.722,30.046,33.463,36.904]
  for(const [i,x]of axes.entries()){
    const y=f.grade(x),r=bays[Math.floor(x/b)].roof
    if(!cuts.some(o=>Math.abs(o.centre-x)<.17)){
      const low=r-y<4.13
      annaGrate(f,x,y+(low?1.916:.919),low?1.203:1.081,low?.545:1.549,low?0:i%3===1)
    }
    for(let j=0;j<3;j++){
      const v=r-2.968-j*3.266
      if(v<y+3.118||e===0&&!j)break
      if(e===7&&i%4===2)slats(f,x,v,1.027,1.571,0x617064)
      else sash(f,x,v,1.119,1.664,j%2?grey:ivory)
    }
    if(e===7&&i%4===1)annaUnit(f,x+.992,y+3.469,.351)
  }
  for(const u of e===7?[.391,11.043,22.074,31.884,38.608]:[.303]){
    const y=f.grade(u)
    annaPipe(f,u,y,bays[Math.floor(u/b)].roof-y-.337,ash)
  }
}
export function infirmaryCoast(w,face,id,e,bays,piece){
  const cuts=infirmaryCoastCuts(id,e)
  if(!cuts)return false
  const f={...face,w}
  f.bar=(x,y,d,b,h,t,c,a=0,p=0)=>piece&&!p&&typeof c==='number'?
    piece(face,x,y,d,b,h,t,c,Math.min(b,h)<.077,a):face.box(x,y,d,b,h,t,c,a,p)
  if(id===office)ticketOffice(f,e,cuts)
  else if(id===cafe)kitchen(f,e,cuts)
  else if(id===cinema)experience(f,e,cuts)
  else if(id===flats)homes(f,e,cuts)
  else service(f,e,cuts,bays)
  return true
}
