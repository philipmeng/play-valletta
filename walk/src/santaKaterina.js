import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'
import {parked} from './parked.js'
import {conventSide} from './mysterium.js'
import {walks,lip} from './lowerGrade.js'
import {roadHeight} from './route.js'

const pale='light',stone='stone',iron='iron',slate=0x888888,ink=0x232925
const corner=p=>['sk-corner',538,760,p], portal=p=>['sk-portal',373,560,p]
const toys=p=>['ty-museum',760,506,p]
const sides=[-1,1]

// Profiled lintels, masonry bands and bent iron all live in the
// façade's local frame. The projecting details cast independent shadows.
function rail(f,points,r,material=iron){
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(curve,Math.max(6,points.length*2),r,6,false),material)
}
function arch(f,u,y,d,r,h,thick,material){
  const p=[]
  for(let i=0;i<=18;i++){
    const t=Math.PI*i/18
    p.push([u+r*Math.cos(t),y+h*Math.sin(t),d])
  }
  rail(f,p,thick,material)
}
function ledge(f,u,y,d,width){
  for(const [h,a,b,k] of [[-.128,.14,.13,-.04],[0,.134,.23,.065],[.114,.083,.31,.14]]){
    f.box(u,y+h,d+b/2,width+k,a,b,pale)
  }
}
function grille(f,u,y,d,width,h,n){
  for(let i=1;i<n;i++)f.box(u+width*(i/n-.5),y+h/2,d,.019,h,.031,iron)
  for(let i=1;i<4;i++)f.box(u,y+i*h*.2,d+.015,width,.026,.013,ink)
}

export function monastery(w,f,top,side){
  const {box,L}=f
  const g=f.grade(11.15)
  const frieze=top-2.41
  conventSide(w,side,top)
  {
    const face=f,n=9,step=face.L/n
    for(const [v,h,depth] of [[top,.19,.56],[top-.16,.14,.29],[frieze,.22,.6],[frieze-.24,.28,.45],[frieze-1,.12,.18]])
      face.box(face.L/2,v,depth*.37,face.L+.17,h,depth,pale)
    for(let i=0;i<n;i++){
      const u=step*(i+.5)
      if(i>0&&i<n-1){
        face.box(u,frieze+1.19,.022,1.84,1.03,.06,ink)
        face.box(u,frieze+1.19,.17,1.93,.99,.31,0x51483a)
        grille(face,u,frieze+.7,.355,1.93,.98,19)
        for(const v of [.65,1.69])face.box(u,frieze+v,.19,2.01,.08,.45,iron)
      }
    }
    const u=.43
    face.box(u,(frieze+g)/2,.127,.79,frieze-g+1,.305,pale)
    for(const v of [g+.72,frieze-1.12,frieze-.41])ledge(face,u,v,.085,.84)
    surface(face,corner([157,210,200,224,186,266,152,244]),u,frieze-1.78,.291,.85,.75)
  }
  // The grey frames have three different functions. The uphill one is
  // filled with stone, the next is glazed, and the axial portal is open.
  const bays=[2.12,4.77,7.61,10.53,13.57,16.73,19.61,22.58]
  for(const [i,u] of bays.entries()){
    const y=f.grade(u),base=g+.19
    const height=frieze-4.43
    surface(f,corner([282,314,330,342,329,407,283,395]),u,height,.095,1.47,1.96)
    box(u,height+.928,.06,.898,1.049,.13,0x68553e)
    grille(f,u,height+.4,.122,.84,1.04,6)
    for(const s of sides)box(u+s*.524,height+.89,.119,.074,1.1,.09,pale)
    box(u,height+.328,.135,1.2,.098,.25,pale)
    box(u,height+1.502,.11,1.12,.092,.199,stone)
    if(i===2||i===6){
      const bottom=y+.114,h=4.43
      surface(f,portal([72,96,293,96,287,429,75,429]),u,bottom,.131,3.13,h+.32)
      box(u,bottom+1.36,.103,1.54,2.73,.194,0x1b2e28)
      surface(f,portal([134,242,231,242,231,416,134,416]),u,bottom,.207,1.43,2.65)
      for(const s of sides){
        box(u+s*1.06,bottom+1.41,.185,.317,2.82,.211,slate)
        surface(f,portal([88,210,122,210,121,410,95,411]),u+s*1.06,bottom,.303,.366,2.98)
        f.ball(u+s*.115,bottom+1.25,.243,.04,.049,.047,0xba9957)
      }
      box(u,bottom+3.434,.177,2.88,.132,.294,slate)
      arch(f,u,bottom+4.074,.177,.584,.413,.07,slate)
      box(u,bottom-.088,.205,1.85,.245,.45,pale)
      surface(f,portal([66,288,92,288,92,326,66,326]),u-1.42,bottom+1.47,.079,.24,.34)
    }else if(i===4){
      const base=y+.175
      box(u,base+1.69,.052,1.73,3.38,.112,0x1e2a24)
      for(let j=-4;j<=4;j++)box(u+j*.184,base+1.59,.119,.023,3.12,.026,0x101915)
      for(const s of sides){
        box(u+s*1.033,base+1.667,.149,.391,3.45,.3,slate)
        for(const v of [.04,.27,3.16,3.39,4.04])box(u+s*1.033,base+v,.21,.506,.16,.421,0x939496)
      }
      arch(f,u,base+3.12,.19,.895,.919,.173,slate)
      for(const r of [.36,.62,.76])arch(f,u,base+3.12,.137,r,r,.029,ink)
      box(u,base+4.34,.174,2.84,.27,.407,slate)
      arch(f,u,base+4.55,.131,1.23,.614,.14,slate)
      box(u,base+4.99,.269,.68,.842,.31,stone)
      box(u,base-.087,.26,2.16,.204,.65,pale)
    }else{
      const h=3.28+Math.min(.5,(base-y)*.22)
      const sill=Math.max(y+.24,g+.874)
      box(u,sill+h/2,.046,1.36,h,.094,i?'iron':pale)
      if(i){
        surface(f,corner([379,558,401,563,404,668,382,671]),u,sill,.109,1.32,h)
        grille(f,u,sill,.13,1.28,h,6)
      }
      for(const s of sides)box(u+s*.723,sill+h/2,.107,.147,h+.13,.23,slate)
      for(const [r,k] of [[.758,.23],[.816,.49],[.86,.601]])arch(f,u,sill+h-.074,.154,r,k,.083,slate)
      box(u,sill-.065,.132,1.72,.147,.29,slate)
    }
  }
  // Mysterium Fidei banner and the little boss at the clipped corner.
  const y=f.grade(1.18)
  box(.465,y+5.391,.27,.777,2.52,.085,ink)
  surface(f,corner([215,393,247,384,243,488,212,494]),.465,y+4.131,.316,.777,2.52)
  f.ball(.46,y+8.43,.33,.212,.204,.17,iron)
  for(const u of [1.04,8.91,15.15,23.87])box(u,frieze-2.92,.049,.103,4.23,.104,pale)
}

// Map a set of horizontal control lines from the looking-up photograph
// onto a folded elevation. Each line pairs a model height with a pixel row
// and the quarter-width of the rectified photograph there. The jambs stay
// vertical while the two concave wings turn back into the limestone wall.
function moulding(f,key,W,H,rows,profile){
  const v=[],uv=[],indices=[],cols=profile.length
  for(let j=0;j<rows.length;j++){
    const [y,py,half,cx,depth]=rows[j]
    for(let i=0;i<cols;i++){
      const [k,z]=profile[i],u=f.L*(k+1)*.5
      v.push(u,y,z+depth)
      uv.push((cx+half*k)/W,1-py/H)
      const n=j*cols+i
      if(i&&j)indices.push(n-cols-1,n-cols,n,n-cols-1,n,n-1)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeVertexNormals()
  f.solid(0,0,0,g,key)
}
export function stCatherine(w,f,top){
  const u=f.L/2,base=f.grade(u)+.95
  const door=base+4.53,mid=base+8.08
  const ledges=[[-1,.063],[-.875,.108],[-.81,.255],[-.72,.239],[-.64,.132],[-.535,.13],[-.402,.353],[-.298,.428],[0,.466]]
  const profile=[...ledges,...ledges.slice(0,-1).reverse().map(([s,z])=>[-s,z])]
  // The lowest row in the source ends above the stair rail. Continue its
  // panelling below the crop. No blue sky or neighbouring roofs on the mesh.
  moulding(f,'sk-church',568,760,[
    [base+.989,715,270,285,0],[door,504,243,285,0],[mid-1.82,415,240,285,0],
    [mid-1.12,382,236,285,.12],[mid-.44,359,238,285,.126],
    [mid-.31,341,241,285,.374],[mid-.15,330,241,285,.405],
    [mid+.04,322,238,285,.104],[mid+1.73,266,215,285,0],
    [mid+2,253,211,285,.09],[mid+2.17,247,210,285,.007],
    [top-2.1,145,190,285,0],[top-.95,110,185,285,.045],
    [top-.48,99,181,285,.17],[top-.28,96,180,285,.308],[top,94,181,285,.323]
  ],profile)
  for(const s of sides){
    const offset=u+s*2.1
    // The paired pilasters and stepped toe wind around the lower wings.
    for(const [pos,depth] of [[2.02,.447],[4.62,.251]]){
      const a=u+s*pos,low=f.grade(a)-.65
      f.box(a,(low+base+1)/2,depth*.5,.73,base+1-low,depth,pale)
      for(const [y,k] of [[.252,.63],[.71,.576],[.861,.538]]){
        f.box(a,base+y,k*.5,.902,.135,k,stone)
      }
      f.box(a,mid-1.37,depth+.071,.784,.21,.232,pale)
      for(let i=-1;i<=1;i++)f.ball(a+i*.221,mid-1.536,depth+.17,.148,.127,.078,stone)
    }
    f.box(offset,base+.4,.143,1.26,1.18,.447,stone)
    f.box(u+s*1.66,base+2.24,.436,.131,4.61,.216,0x93969a)
    f.box(u+s*1.741,base+2.18,.41,.061,4.43,.17,pale)
    f.ball(u+s*.249,base+1.021,.563,.077,.091,.061,0x99805b)
    for(let i=0;i<5;i++){
      f.box(u+s*(2.42+.31*i),top+.815-.147*i,.187,.43,.273,.42,stone, -s*.421)
    }
  }
  f.box(u,base+2.145,.24,2.91,4.314,.498,0x123628)
  surface(f,['sk-church',568,760,[220,517,350,517,357,717,208,717]],u,base+.008,.497,2.86,4.371)
  for(const i of [-1,0,1])f.box(u+i*.71,base+2.11,.509,.053,4.14,.048,0x1f382f)
  for(const y of [.396,1.387,2.242,3.083,4.043])f.box(u,base+y,.509,2.82,.048,.047,0x1d352d)
  // The crest rises clear of the cornice. The two pitched shoulders
  // terminate either side of the central cross.
  f.box(u,top+.273,.133,2.26,.56,.479,pale)
  f.box(u,top+.82,.139,1.49,.625,.47,pale)
  f.ball(u,top+1.02,.181,.7,.592,.226,pale)
  surface(f,['sk-church',568,760,[266,35,305,35,311,72,258,72]],u,top+.124,.425,1.53,1.238)
  f.box(u,top+1.873,.19,.096,.969,.116,0x918268)
  f.box(u,top+2.071,.19,.672,.094,.116,0x918268)
  for(const s of sides)f.ball(u+s*.306,top+2.071,.19,.081,.078,.081,stone)
  const stairs=7
  for(let j=0;j<stairs;j++){
    const d=.43+(stairs-j)*.209,width=3.69-(j*.042)
    const y=base-(stairs-1-j)*.147
    f.box(u,y-.84,d/2,width,1.68,d,stone)
    f.box(u,y-.041,d-.099,width+.057,.098,.282,pale)
  }
  for(const s of sides){
    const bars=[]
    for(let i=0;i<=10;i++){
      const t=i/10,a=u+s*(1.566+.205*t*t),b=base-.917*t,c=.581+1.368*t
      bars.push([a,b+.925,c])
      f.column(a,b+.37,c,.019,.026,1.09,iron,7)
      if(i%2===0)f.ball(a,b+.673,c,.044,.079,.044,iron)
    }
    rail(f,bars,.036);rail(f,bars.map(([x,y,z])=>[x,y-.77,z]),.022)
  }
  w.block(...f.at(u,1.003),3.84,2.064,f.yaw)
}

// The two small plates and the estate office share a single draw.
// The office name runs out of the frame in the 2013 view. Its address and
// the separate 224 plaque are documented in planning/toy-front.md.
function republicLettering(w,f){
  if(!w.mats.pereiraLetters){
    const canvas=document.createElement('canvas')
    canvas.width=1024;canvas.height=320
    const pen=canvas.getContext('2d')
    pen.fillStyle='#f5f3ec';pen.fillRect(0,0,1024,320)
    pen.textAlign='center';pen.textBaseline='middle';pen.fillStyle='#1a1b1b'
    pen.font='bold 89px "Old English Text MT",Georgia,serif'
    pen.fillText('SIMON Estates',381,73,690)
    for(const [j,label] of ['Estate Agency','Agence immobilière','Immobilienbüro'].entries()){
      pen.font=j?'bold 21px Arial,sans-serif':'bold 26px Arial,sans-serif'
      pen.fillText(label,876,34+j*36,245)
    }
    pen.fillStyle='#131d42';pen.fillRect(0,155,220,165)
    pen.strokeStyle='#f5f3ec';pen.lineWidth=4;pen.strokeRect(8,162,204,149)
    pen.fillStyle='#fcf9f1';pen.font='bold 128px Georgia,serif';pen.fillText('224',110,245,192)
    pen.fillStyle='#e3e6e3';pen.fillRect(232,155,300,165)
    pen.fillStyle='#30486a';pen.font='bold 22px Georgia,serif';pen.fillText('CASA PEREIRA',382,183)
    pen.font='bold 92px Arial,sans-serif';pen.fillText('ażad',382,251)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    w.mats.pereiraLetters=new T.MeshStandardMaterial({name:'Pereira · lettering',map,roughness:.67})
  }
  return (u,y,d,width,h,x,t,right,bottom)=>surface(f,['pereiraLetters',1024,320,
    [x,t,right,t,right,bottom,x,bottom]],u,y,d,width,h)
}

// The panel faces and the long jamb rolls catch light from opposite sides
// of the sloping street. All depths are measured from the existing shell.
function pereira(f,letters,top){
  const {box}=f,u=2.77,y=f.grade(u)+.08
  const blue=0x1b2352,ridge=0x293669,gap=0x111737,brass=0xbb9450
  const mould=(x,v,d,width,h,thick,m)=>{
    for(const s of sides){
      box(x+s*(width-thick)/2,v,d,thick,h,.025,m)
      box(x,v+s*(h-thick)/2,d,width-2*thick,thick,.025,m)
    }
  }
  box(2.752,(top+y-.58)/2,.019,5.486,top-y+.58,.112,pale)
  box(u,y+1.896,.1,2.064,4.152,.106,gap)
  box(u,y+.006,.18,2.147,.159,.402,stone)
  for(const s of sides){
    const centre=u+s*.504
    box(centre,y+2.002,.154,.992,3.939,.061,blue)
    for(const [bottom,h] of [[.069,.705],[.806,.709],[1.547,.686],[2.27,.638],[2.946,.56],[3.533,.407]]){
      const c=bottom+h/2+y
      for(const [a,b] of [[.366,.626],[.834,.232]]){
        const x=u+s*a
        mould(x,c,.194,b,h-.04,.022,gap)
        mould(x,c,.207,b-.05,h-.091,.019,ridge)
        box(x,c,.186,b-.099,h-.132,.033,blue)
        if(b<.4)continue
        const p=new T.ConeGeometry(1,1,4,1,true).rotateY(Math.PI*.25).rotateX(Math.PI*.5).toNonIndexed()
        p.scale((b-.237)*.7071,(h-.239)*.7071,.078).computeVertexNormals()
        f.solid(x,c,.241,p,ridge)
      }
    }
    const xp=u+s*1.117
    box(xp,y+1.839,.154,.211,4.513,.303,pale)
    box(u+s*1.291,y+1.872,.163,.164,4.984,.332,pale)
    f.column(xp,y+2.114,.279,.093,.093,3.947,pale,14)
    f.column(u+s*1.229,y+2.154,.308,.031,.031,4.052,pale,10)
    box(u+s*1.484,y+2.73,.116,.295,6.374,.242,stone)
    box(u+s*1.315,y+.16,.192,.674,1.194,.392,stone)
    box(u+s*1.315,y+.755,.19,.686,.071,.424,pale)
    // A scroll with graduated leaf pendants flanks each side of the oval.
    const x=u+s*1.483
    for(let j=0;j<5;j++){
      const v=y+4.126-j*.13
      for(const k of sides)box(x+k*.047,v,.298,.074,.151,.107,pale,k*.508,-.259)
      f.ball(x,v-.025,.344,.044,.074,.051,stone,6)
    }
    f.solid(x,y+4.306,.342,new T.CylinderGeometry(.127,.127,.269,14).rotateZ(Math.PI/2),pale)
    for(const side of sides)f.solid(x+side*.137,y+4.306,.342,new T.TorusGeometry(.073,.019,5,13).rotateY(Math.PI/2),stone)
    rail(f,[[x,y+4.272,.352],[x,y+4.73,.44],[x,y+5.172,.76],[x,y+5.621,.86]],.127,pale)
    box(x,y+5.726,.501,.363,.261,.961,stone)
  }
  box(u,y+2.254,.214,2.025,.032,.068,gap)
  box(u,y+4.151,.162,2.746,.362,.324,pale)
  for(const [v,d,r]of[[4.054,.279,.093],[4.168,.304,.031]]){
    f.solid(u,y+v,d,new T.CylinderGeometry(r,r,2.179,14).rotateZ(Math.PI/2),pale)
  }
  box(u,y+4.293,.314,2.739,.121,.123,pale)
  const a=y+5.011
  f.solid(u,a,.108,new T.CircleGeometry(.789,32).scale(1,.74,1),'glass')
  for(const [r,d,t]of[[.776,.171,.082],[.913,.15,.039],[.978,.116,.028]])
    f.solid(u,a,d,new T.TorusGeometry(r,t,8,40).scale(1,.74,1),pale)
  for(const k of [-1,0,1])box(u+k*.458,a,.153,.059,k ? .89 : 1.093,.064,pale)
  box(u+.275,y+1.275,.296,.23,.028,.034,brass)
  for(const k of sides)f.ball(u+.275+k*.105,y+1.275,.27,.029,.031,.059,brass)
  box(u+.086,y+1.275,.228,.048,.061,.039,brass)
  box(u+1.062,y+1.272,.37,.08,.159,.049,0x666a68)
  for(let j=0;j<5;j++)box(u+1.062,y+1.25+j*.018,.397,.057,.007,.009,pale)
  letters(u+1.086,y+1.995,.387,.133,.119,2,156,218,318)
  letters(u+1.472,y+.477,.396,.283,.217,233,157,530,318)
  box(u-1.911,y+3.532,.141,.051,.468,.113,ink)
  for(const v of [3.351,3.704])box(u-1.911,y+v,.115,.116,.048,.159,ink)
  for(const [x,v,size]of[[4.611,3.089,.26],[4.825,3.048,.14]]){
    box(x,y+v,.146,size,.227,.149,0x9e9987)
    box(x,y+v,.214,size-.014,.195,.031,pale)
  }
  rail(f,[[4.274,y+3.189,.282],[4.492,y+3.119,.244],[4.659,y+3.061,.244],
    [4.821,y+3.012,.246],[4.882,y+3.471,.198],[4.871,y+6.022,.159]],.013,0x685843)
  // Only the lower spring of the balcony supports is in the close-up.
  ledge(f,u,y+5.987,.63,3.472)
  box(u,y+5.885,.423,3.47,.148,.914,pale)
  f.tile(u,y+6.137,.086,1.442,2.65,1,3)
  for(const s of sides)box(u+s*.765,y+7.464,.115,.107,2.766,.204,stone)
  for(const v of [.12,.915,.994])box(u,y+6.134+v,.879,3.42,.036,.052,ink)
  for(let i=0;i<21;i++){
    const x=u-1.669+i*.1669
    box(x,y+6.633,.871,.024,1.001,.031,ink)
    if(i%2===0)f.ball(x,y+6.647,.875,.041,.059,.041,iron,6)
  }
  for(const s of sides){
    for(const v of [.12,.994])box(u+s*1.669,y+6.134+v,.466,.041,.041,.829,ink)
    for(let j=1;j<5;j++)box(u+s*1.669,y+6.633,.868-j*.159,.023,1.001,.029,ink)
  }
  f.tile(u,top-3.599,.103,1.273,2.262,1,3)
  ledge(f,u,top-3.707,.092,1.477)
}

function turquoise(f,u,y,width,h,paint,museum){
  const {box}=f,n=museum?3:4
  for(let i=0;i<2;i++){
    const x=u+(i-.5)*(width-.36)
    if(museum){
      const p=new T.Shape()
      p.moveTo(.038,-.862);p.lineTo(.197,-.862)
      p.bezierCurveTo(.235,-.563,.582,-.766,.657,-.477)
      p.bezierCurveTo(.682,-.37,.808,-.338,.834,-.253)
      p.lineTo(.835,-.115);p.lineTo(.038,-.115);p.closePath()
      const shape=new T.ExtrudeGeometry(p,{depth:.264,bevelSegments:1,bevelSize:.01,bevelThickness:.009,curveSegments:7})
      f.solid(x+.132,y,0,shape.rotateY(-Math.PI/2),pale)
      box(x,y-.23,.46,.3,.124,.828,stone)
    }else for(const [offset,reach,high] of [[-.356,.418,.784],[-.26,.648,.424],[-.146,.829,.225]])
      box(x,y+offset,reach/2,.279,high,reach,stone)
  }
  box(u,y-.076,.449,width+.22,.193,1.05,pale)
  box(u,y+h/2,.433,width,h,.837,paint)
  const frame=museum?0x286758:0x255247
  for(const side of sides){
    box(u+side*width*.5,y+h*.624,.438,.087,h*.57,.706,0x486162)
    for(const v of [.117,.47,.807])box(u+side*width*.5,y+h*.624,v,.101,h*.57,.046,frame)
  }
  for(let i=0;i<n;i++){
    const center=u+width*((i+.5)/n-.5),len=width/n-.087
    if(!museum){
      box(center,y+.412,.866,len,.677,.034,0x11372e)
      box(center,y+.41,.882,len-.11,.554,.044,frame)
    }else{
      // The original pot is part of the photograph. Isolate clean boards
      // on either side so the modelled central pot doesn't sit on a copy.
      const rect=i===0?[504,75,585,74,585,161,502,162]:
        i===1?[611,122,689,122,689,167,611,167]:[716,74,790,74,795,162,716,162]
      surface(f,['ty-museum',1280,853,rect],center,y+.095,.867,len,.689)
      box(center,y+.314,.875,len,.013,.015,0x244d43)
      box(center,y+.781,.876,len+.017,.05,.05,frame)
    }
    for(let k=0;k<3;k++){
      const bottom=y+.887+k*(h-1.01)/3
      box(center,bottom+(h-1.01)/6,.856,len,(h-1.01)/3-.048,.054,[0x465655,0x566e70,0x7b8681][k])
      box(center,bottom+.016,.902,len,.044,.048,frame)
    }
  }
  for(let j=0;j<=n;j++)box(u+width*(j/n-.5),y+h/2,.882,.067,h,.091,frame)
  for(const [height,depth] of [[.024,.98],[.846,.98],[h-.039,1.012],[h+.11,1.101]]){
    box(u,y+height,depth/2,width+.221,.113,depth,frame)
  }
  if(museum){
    for(const [x,v,d]of[[u,.577,.965],[u-width*.5-.034,.491,.641],[u+width*.5+.034,.491,.641]]){
      f.column(x,y+v,d,.152,.084,.217,0xa65d42,14)
      f.column(x,y+v+.105,d,.168,.164,.036,0xc9845e,14)
      f.ball(x,y+v+.122,d,.132,.015,.132,0x493124)
    }
  }
}

function estateOffice(w,f,letters,shop,z){
  const {box}=f,forest=0x173328,dark=0x0f231b
  // The crested border extends beyond the shutters. The two openings
  // read as a single dark space behind a glazed, partly open leaf.
  box(shop,z+1.217,.028,4.021,3.191,.105,dark)
  surface(f,['ty-museum',1280,853,[5,371,142,371,142,561,5,570]],shop,z+.102,.093,1.896,2.497)
  for(const s of sides){
    const x=shop+s*1.457
    box(x,z+1.189,.131,1.024,3.011,.148,forest)
    for(const k of sides){
      const l=x+k*.236
      box(l,z+1.176,.211,.432,2.962,.053,dark)
      box(l,z+1.176,.23,.401,2.879,.046,forest)
      for(const h of [.31,1.21,2.515]){
        box(l+k*.089,z+h,.262,.209,.023,.021,ink)
        box(l+k*.174,z+h,.267,.031,.117,.031,ink)
      }
    }
    for(const k of sides)box(x+k*.455,z+1.201,.244,.059,3.037,.063,forest)
    box(x,z+1.186,.249,.042,2.943,.049,dark)
    f.ball(x-s*.06,z+1.29,.29,.023,.026,.039,brassTint)
    const g=f.grade(x)
    box(x,g+.044,.199,1.077,.224,.256,dark)
  }
  for(const [x,v,open]of[[shop-.523,.12,false],[shop+.397,.247,true]]){
    const pane={solid(a,b,d,geometry,m){
      if(open)geometry.rotateY(-.29)
      f.solid(x,b,v+d,geometry,m)
    }}
    glass(w,pane,0,z+.091,.009,.873,2.439)
    for(const h of [.127,2.544])f.solid(x,z+h,v,new T.BoxGeometry(.905,.069,.054).rotateY(open?-.29:0),forest)
    for(const k of sides)box(x+k*.426,z+1.329,v+(open?k*.124:0),.052,2.493,.056,forest)
  }
  box(shop+.782,z+1.075,.414,.022,.284,.043,brassTint)
  for(const j of [-1,1])box(shop+.782,z+1.075+j*.123,.389,.022,.021,.066,brassTint)
  box(shop,z+.004,.145,1.944,.174,.283,pale)
  box(shop,z+3.027,.179,4.124,.823,.342,forest)
  box(shop,z+3.112,.356,3.595,.528,.052,dark)
  letters(shop,z+2.899,.387,3.518,.43,2,3,1022,143)
  for(const [h,d,k]of[[2.594,.352,.053],[2.662,.413,.102],[2.79,.462,.063],[3.442,.428,.054]])
    box(shop,z+h,d/2,4.166,k,d,h<2.64||h===2.79?dark:forest)
  for(const s of sides){
    const x=shop+s*1.933
    box(x,z+3.118,.371,.165,.661,.094,forest)
    f.ball(x,z+3.374,.421,.045,.045,.054,ink)
  }
  // Printed listings are taped to the light stone pier outside the shutter.
  const pier=shop+2.421
  box(pier,z+1.456,.082,.753,3.893,.144,stone)
  for(const [a,b,v,top,bottom]of[[351,385,-.103,494,540],[390,424,.13,492,539],
    [351,385,-.103,553,580],[391,424,.13,551,588]]){
    const h=(bottom-top)*.0061
    surface(f,['ty-museum',1280,853,[a,top,b,top,b,bottom,a,bottom]],pier+v,z+1.766-(top-492)*.0061-h,.165,.214,h)
  }
}

const brassTint=0xb79d63

function museumCanopy(f,u,y){
  const cloth=0xe4d5b6
  // The brow curves down to a short hem, with a row of six shallow waves.
  const shape=t=>[1.236*Math.cos(t*1.563)+.061,.106+.587*Math.sin(t*1.563)]
  const base=y+2.459
  const canopy={solid(a,b,d,geo,m){
    const pos=geo.attributes.position
    for(let i=0;i<pos.count;i++){
      const t=pos.getY(i)+.5,[depth,h]=shape(t)
      pos.setXYZ(i,pos.getX(i),h,depth+.005*Math.cos(pos.getX(i)*10))
    }
    geo.computeVertexNormals()
    f.solid(u,base,0,geo,m)
  }}
  // Use the image only on the fabric. The pale sides, struts and green
  // lower seam sit on their own curved profiles.
  surface(canopy,['ty-museum',1280,853,[521,344,788,345,799,476,516,475]],0,0,0,1.919,1,()=>0)
  for(const s of sides){
    const x=u+s*.96,side=new T.Shape(),seam=[]
    side.moveTo(.057,.092)
    for(let j=0;j<=18;j++){
      const [depth,h]=shape(j/18)
      side.lineTo(depth,h);seam.push([x,base+h,depth])
    }
    side.closePath()
    f.solid(x,base,0,new T.ShapeGeometry(side).rotateY(-Math.PI/2),cloth)
    rail(f,seam,.012,cloth)
    f.box(x,base+.036,.684,.028,.026,1.206,iron,0,-.105)
    f.box(x,base+.261,.121,.061,.822,.059,iron)
  }
  const valance=new T.Shape(),points=[]
  valance.moveTo(-.959,.115);valance.lineTo(.959,.115)
  for(let i=0;i<=54;i++){
    const x=.959-1.918*i/54,h=.045+.027*Math.cos(i*Math.PI*12/54)
    valance.lineTo(x,h);points.push([u+x,base+h,1.297])
  }
  valance.closePath()
  f.solid(u,base,1.295,new T.ShapeGeometry(valance),cloth)
  rail(f,points,.012,0x28655a)
}

function museumBlade(f,m,y,shade){
  const {box}=f,d=1.253,b=y+3.89
  box(m,b,.988,.043,.035,1.858,ink)
  box(m,b-.184,.112,.082,.886,.101,ink)
  for(const h of [-.562,-.189,.203])f.ball(m,b+h,.166,.024,.024,.019,iron)
  // Five iron curls above the arm, two below and a double knee brace.
  const curl=[[0,0],[.094,.034],[.218,.111],[.274,.119],[.319,.093],
    [.331,.054],[.309,.013],[.268,.013],[.246,.04],[.258,.062],[.278,.058],[.28,.042]]
  function bent(p){rail(f,p.map(([r,h])=>[m,b+h,r]),.012,ink)}
  for(let i=0;i<5;i++)bent(curl.map(([r,h])=>[.122+i*.327+r,.013+h]))
  bent(curl.map(([r,h])=>[.502+r,-.014-h]))
  bent(curl.map(([r,h])=>[.123+r*.98,-.014-h*1.13]))
  bent([[.117,-.04],[.221,-.177],[.342,-.328],[.471,-.346],[.55,-.305],
    [.567,-.229],[.531,-.186],[.481,-.192],[.473,-.23],[.501,-.237]])
  bent([[.121,-.353],[.306,-.314],[.478,-.199],[.509,-.101],[.421,-.043]])
  bent([[.122,-.16],[.14,-.397],[.251,-.51],[.435,-.489],[.518,-.371],[.47,-.315]])
  const spear=new T.Shape()
  spear.moveTo(0,0);spear.lineTo(.081,.029);spear.lineTo(.203,0)
  spear.lineTo(.081,-.029);spear.closePath()
  f.solid(m+.012,b,1.904,new T.ExtrudeGeometry(spear,{depth:.024,bevelEnabled:false}).rotateY(-Math.PI/2),ink)
  for(const a of [1.87,1.913])f.ball(m,b,a,.027,.026,.021,ink)
  box(m,b-.511,d,.064,.868,.994,shade)
  for(const k of sides){
    const r=d+k*.316
    box(m,b-.035,r,.021,.083,.021,iron)
    f.solid(m,b-.072,r,new T.TorusGeometry(.024,.008,5,14).rotateY(Math.PI/2),iron)
    // The two faces read left to right from their respective approaches.
    const side={solid(a,h,t,g,material){
      g.rotateY(k*Math.PI/2);f.solid(m+k*t,h,d,g,material)
    }}
    surface(side,['ty-sign',1280,853,[424,258,842,246,875,641,410,650]],0,b-.931,.034,.959,.841)
    box(m,b-.508,d+k*.492,.08,.889,.026,shade)
    box(m,b-.51+k*.427,d,.08,.026,.984,shade)
  }
}

// No. 222. The swinging sign extends perpendicular to Republic Street.
// The two sides use the same reading direction when approached on foot.
export function toyMuseum(w,f,top){
  const {box,L}=f,u=11.87,y=f.grade(u),shade=0x235142
  const terrace=y+3.89
  const shop=7.82,z=f.grade(shop)
  const letters=republicLettering(w,f)
  box(10.314,(top+y+2.622)/2,.027,9.642,top-y-2.622,.08,'stone')
  pereira(f,letters,top)
  estateOffice(w,f,letters,shop,z)
  for(const c of [6.27,9.08,16.81]){
    const base=f.grade(c)
    if(c>14){
      f.tile(c,base,.098,1.66,3.01,3,0)
      for(const s of sides)box(c+s*.927,base+1.538,.14,.202,3.22,.294,pale)
      arch(f,c,base+2.967,.178,.919,.398,.108,pale)
      box(c,base+.008,.266,2.09,.099,.542,pale)
    }
    for(const h of [c>14?terrace+.33:z+3.752,top-3.6]){
      const mark=c>14
      if(h===terrace+.33&&mark){turquoise(f,c,terrace,2.12,2.87,0x173927,false);continue}
      f.tile(c,h,.104,1.349,2.212,c===9.08?0:1,mark?0:4)
      for(const s of sides)box(c+s*.752,h+1.124,.121,.113,2.38,.203,stone)
      box(c,h-.064,.168,1.68,.136,.351,pale)
      box(c,h+2.29,.146,1.69,.126,.325,pale)
    }
  }
  ledge(f,L/2,top-.312,.057,L)
  for(const c of [15.035,18.85]){
    const floor=f.grade(c)
    box(c,(floor+top)/2,.114,.461,top-floor+.18,.269,pale)
    box(c,floor+.973,.156,.521,.112,.375,stone)
  }
  // The projecting moulded ledge and little cable run break up the
  // plaster between the surviving low sash and the corner pilaster.
  rail(f,[[4.872,z+3.754,.191],[5.31,z+3.568,.154],[7.931,z+3.592,.125],
    [9.72,z+3.428,.134],[9.796,z+2.91,.129],[9.801,z+.18,.113]],.024,0x665746)
  f.column(14.717,y+3.68,.155,.061,.061,8.06,0x907d65,11)
  for(let i=0;i<5;i++)box(14.717,y+.523+i*1.62,.15,.162,.052,.161,iron)
  const blue=0x287166
  turquoise(f,u,terrace,2.073,2.862,blue,true)
  f.tile(u,top-3.58,.094,1.317,2.25,0,0)
  ledge(f,u,top-3.637,.042,1.72)
  // Painted surround, posters and glazed inner doorway below the awning.
  // The door is behind the reveal. The canopy, posters and hanging
  // board sit at three different distances from the face of the block.
  box(u,y+2.803,.114,1.65,.373,.16,0xc4a27d)
  box(u,y+.047,-.688,1.395,.147,1.429,'paving')
  surface(f,toys([340,289,434,290,433,427,341,377]),u,y+.106,-1.391,1.349,2.511)
  for(const s of sides){
    box(u+s*.639,y+1.336,-.643,.053,2.604,1.359,0xc4a27d)
    box(u+s*.568,y+1.332,-.491,.079,2.528,.103,shade)
    box(u+s*.126,y+1.082,-.407,.03,.396,.051,0xa57d4c)
  }
  box(u,y+1.328,-.481,.058,2.536,.097,shade)
  for(const h of [.29,2.154,2.555])box(u,y+h,-.49,1.187,.083,.091,shade)
  for(const s of sides){
    box(u+s*.716,y+1.324,.215,.174,2.661,.193,0xbf996b)
    box(u+s*.81,y+1.119,.231,.049,2.241,.235,pale)
  }
  glass(w,f,u,y+.114,-.501,1.187,2.419)
  box(u,y+.043,.233,1.693,.153,.482,pale)
  // Mount both posters at the same head height, as in the front view.
  box(u+1.31,y+1.84,.082,.694,.861,.142,0x82704b)
  surface(f,toys([475,293,529,293,529,365,475,364]),u+1.31,y+1.435,.157,.64,.811)
  box(u-1.17,y+2.006,.082,.423,.508,.137,shade)
  surface(f,toys([268,293,297,293,296,331,267,333]),u-1.17,y+1.764,.155,.383,.483)
  museumCanopy(f,u,y)
  museumBlade(f,u+1.561,y,shade)
}

// Each slab has the same crossfall and drop as the camera's walk surface.
// Rotate around the road tangent so the joints do not open up on steep runs.
export function lowerStreet(w){
  // Park parallel to the northern kerb, keeping the crossing, entrances
  // and camera sightlines clear. Vehicle positions vary in the photographs.
  parked(w,617.96,-3.365,Math.PI-.009,0x7d3636)
  parked(w,703.18,-3.406,.006,0xb4b8b3)
  parked(w,776.72,-4.123,.003,0x334757)
  // The 2012 uphill view shows a row on this side of North Street.
  parked(w,863.42,-5.84,Math.PI+.01,0xb4b8b7)
  parked(w,870.14,-5.91,.01,0x763b34)
  parked(w,881.12,-6.02,Math.PI+.01,0x414d60)
  for(const {x,z,end,side,width,slope} of walks){
    const n=Math.ceil((end-x)/.842),span=(end-x)/n
    const at=(u,d)=>[u,z+slope*(u-x)+side*d]
    const yaw=-Math.atan(slope)
    for(let j=0;j<n;j++){
      const a=x+span*j,b=a+span,u=(a+b)/2
      const h=q=>roadHeight(...at(q,.5))+lip(q)
      const delta=h(b)-h(a),y=(h(a)+h(b))*.5
      const run=Math.hypot(span,delta),tilt=Math.atan2(delta,span)
      const stepped=u>686&&u<736||u>746&&u<797&&side<0
      const slab=(d,offset,wid,thick,m,l=run-.005)=>{
        const tread=stepped&&d<width-.16
        const [X,Z]=at(u,d)
        // At the end of the street the crossfall is visible. Set each
        // course to its own local grade instead of extending a level slab.
        if(x>800){
          const dz=Math.min(.385,wid/2)
          const pitch=-Math.atan((roadHeight(X,Z+dz)-roadHeight(X,Z-dz))/(2*dz))
          const centre=roadHeight(X,Z)+lip(u)
          w.box(X,centre+offset,Z,l,thick,wid/Math.cos(pitch),m,yaw,tilt,pitch)
        }else w.box(X,y+offset,Z,tread?span-.006:l,thick,wid,m,yaw,tread?0:tilt)
      }
      slab(width*.5,-.127,width,.201,'dark',run+.025)
      for(let k=0;k<3;k++){
        const wid=(width-.173)/3
        slab(wid*(k+.5),-.084,wid-.005,.169,k===1?'street':pale)
      }
      slab(width-.084,-.097,.167,.205,'stone',run-.008)
      slab(width+.132,-lip(u)+.015,.062,.009,0xc59939,run+.002)
      if(j%19===6){
        slab(width+.201,-lip(u)+.021,.354,.031,0x44413d,.417)
        for(let k=-3;k<=3;k++)slab(width+.201+k*.042,-lip(u)+.038,.022,.011,0x857667,.401)
      }
    }
    for(let u=x+1.312;u<end-.68;u+=3.621){
      if(side<0&&u>709&&u<746||side>0&&u>745||u>801)continue
      if(side>0&&(Math.abs(u-714)<3.04||Math.abs(u-731.78)<1.3))continue
      if(u<676&&u>x+4&&u<end-4)continue
      const [a,b]=at(u,width-.172),h=w.ground(a,b)
      w.cyl(a,h+.34,b,.045,.072,.68,ink,10)
      for(const [v,r,k] of [[.078,.107,.158],[.21,.081,.069],[.596,.072,.04],[.7,.069,.057]])
        w.cyl(a,h+v,b,r,r,k,iron,10)
      w.ball(a,h+.773,b,.075,.085,.075,ink)
      w.block(a,b,.19,.19)
    }
  }
}

// Palazzo de La Salle on the north side of the junction. The
// oculus, iron screens, shutters and downhill gallery belong to this building.
import {buildArtsFront} from './artsFront.js'
export function artsPalace(f,top,w){
  artsVestibule(f,16.31,f.grade(16.31))
  buildArtsFront(f,top,w)
}

// The first bay is deep enough for the marble tablets and handrails to
// separate in parallax. The photograph closes the view at the second arch.
function artsVestibule(f,x,y){
  const hall=p=>['ms-stairs',500,373,p],{box}=f
  for(let i=0;i<5;i++){
    const r=i*.148+.093,d=-.179-.358*i
    box(x,y+r-.127,d,2.669,.246,.376,0x4d453d)
    box(x,y+r,d+.146,2.672,.036,.097,0x97897b)
  }
  box(x,y+.542,-3.736,2.686,.292,3.987,'paving')
  surface(f,hall([189,136,315,137,318,314,189,314]),x,y+.682,-5.689,2.674,3.274)
  for(const d of [-.812,-3.135,-5.292]){
    arc(f,x,y+3.008,d,2.358,.825,.191,.33,pale)
    box(x,y+3.011,d,2.469,.046,.042,0x755844)
    for(const s of sides){
      box(x+1.246*s,y+1.842,d,.181,2.441,.299,stone)
      box(x+1.227*s,y+2.962,d,.227,.127,.377,pale)
    }
  }
  for(const s of sides){
    const facing={solid:(a,h,d,g,m)=>f.solid(x+s*1.297,h,-1.912,g.rotateY(-s*Math.PI/2),m)}
    surface(facing,hall(s<0?[27,48,99,103,92,247,17,312]:[417,104,449,57,479,314,443,277]),0,y+1.312,0,1.841,1.454)
    rail(f,[[x+1.124*s,y+.88,-.069],[x+1.124*s,y+1.537,-1.687],[x+1.124*s,y+1.561,-2.979]],.024,0x5b5b55)
    for(const d of [-.199,-.924,-1.65,-2.619])box(x+1.212*s,y+.814+Math.min(1.617,-d)*.422,d,.195,.039,.031,0x514843)
    for(const i of [0,1,2])box(x+s*(1.366+.057*i),y+1.974,.106-i*.022,.074,4.013,.219,pale)
  }
  f.column(x,y+3.519,-3.941,.014,.014,.574,iron)
  f.ball(x,y+3.166,-3.941,.123,.167,.123,0xffdfa7)
}
