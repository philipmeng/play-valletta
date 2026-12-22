import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'
import {parked} from './parked.js'
import {east,west,kerb,lift} from './hospitalPlan.js'
import {roadHeight} from './route.js'

// The Vincent, on the rising side of Triq l-Isptar. See the frontal,
// oblique and detail views in planning/old-hospital.md. The hotel images
// serve as visual references. Only licensed street textures are applied.
const pair=[-1,1],stone='stone',limestone='light',old='dark'
const olive=0x627f3c,leaf=0x74914c,deep=0x344726,brass=0xb99e64,iron=0x322f29,ink=0x222525
const view=q=>['oh-street',q.map((v,i)=>v*960/(i%2?900:675))]
const glassPane=view([115,282,151,292,152,365,115,362])
const shade=view([164,303,183,323,185,387,165,377])
const boarded=view([112,383,158,396,158,434,114,426])
const reveal=view([153,554,182,551,183,671,154,672])
const stonePatch=view([69,710,95,696,96,783,69,791])
const greyLight=view([488,438,504,430,505,472,488,479])
const V=49.94

function lettering(f,u,y){
  const c=document.createElement('canvas')
  c.width=1024;c.height=1024
  const p=c.getContext('2d')
  p.fillStyle='#f6f3e8';p.fillRect(0,0,1024,1024)
  p.fillStyle=p.strokeStyle='#25323a';p.textBaseline='middle';p.textAlign='center'
  const label=(s,font,x,z,b)=>{p.font=font;p.fillText(s,x,z,b)}
  function monogram(x,a,r){
    p.beginPath();p.arc(x,a,r,0,Math.PI*2);p.lineWidth=r*.024;p.stroke()
    label('V','500 '+r*1.49+'px Georgia,serif',x,a+r*.074,r*1.58)
  }
  monogram(116,101,66)
  label('T H E   V I N C E N T','500 81px Georgia,serif',582,77,724)
  label('B O U T I Q U E   H O T E L','500 34px Arial,sans-serif',582,156,561)
  monogram(262,492,215)
  label('THE VINCENT','600 31px Georgia,serif',260,343,253)
  label('BOUTIQUE HOTEL','600 24px Arial,sans-serif',260,657,247)
  label('BW Premier','57px Georgia,serif',754,401,359)
  label('C O L L E C T I O N','28px Georgia,serif',754,456,317)
  p.fillRect(595,481,318,3);label('by BEST WESTERN','bold 21px Arial,sans-serif',754,515,269)
  label('Independently owned and operated','19px Arial,sans-serif',754,578,342)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const m=new T.MeshStandardMaterial({map,roughness:.55,name:'The Vincent · lettering'})
  const plaque=(geom,x,h,d,a,b,width,height)=>{
    const uv=geom.attributes.uv
    for(let i=0;i<uv.count;i++)uv.setXY(i,(a+width*uv.getX(i))/1024,1-(b+height*(1-uv.getY(i)))/1024)
    f.solid(x,h,d,geom,m)
  }
  // A painted fascia above the frosted lobby window and a blade sign.
  f.box(u,y+3.223,.129,2.317,.447,.074,0xe8dfc9)
  plaque(new T.PlaneGeometry(2.31,.439),u,y+3.223,.17,0,0,1024,205)
  const x=u-3.585,a=y+3.764
  f.box(x,a,.24,.074,.286,.482,ink)
  f.solid(x,a,.646,new T.CylinderGeometry(.361,.361,.104,44).rotateZ(Math.PI/2),ink)
  for(const s of pair)plaque(new T.CircleGeometry(.338,44).rotateY(s*Math.PI/2),x+s*.053,a,.646,29,259,466,466)
  f.box(u+2.163,y+1.807,.115,.591,.422,.204,limestone)
  f.box(u+2.163,y+1.807,.223,.489,.329,.045,0x44392d)
  plaque(new T.PlaneGeometry(.464,.306),u+2.163,y+1.807,.247,543,349,429,280)
}

function yucca(w,f,u,d,h){
  const [x,z]=f.at(u,d),y=w.ground(x,z)
  f.column(u,y+h*.49,d,h*.49,h*.347,h,0x977b5e,14)
  f.column(u,y+h*.951,d,h*.514,h*.505,.077,0xb39a73,14)
  f.column(u,y+h,d,h*.454,h*.456,.033,0x3c3020,14)
  // Three rings of tapered folded leaves, ranging from upright to arched.
  for(let i=0;i<26;i++){
    const a=i*2.39996,r=.171+.317*i/26,H=1.238-.704*i/26+.086*Math.cos(i*6.9)
    const ca=Math.cos(a),sa=Math.sin(a),verts=[],indices=[]
    for(let j=0;j<=5;j++){
      const t=j/5,span=r*t*(.711+.289*t),rise=H*t+.118*Math.sin(Math.PI*t)
      const half=.031*(1-t*t)+.009*Math.sin(Math.PI*t)+.0001
      for(const k of [-1,0,1])verts.push(span*ca-k*half*sa,rise+(k===0?.011:0),span*sa+k*half*ca)
      if(j<5)for(const v of [3*j,3*j+1])indices.push(v,v+3,v+1,v+1,v+3,v+4)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(indices)
    g.computeVertexNormals()
    const back=indices.slice().reverse()
    g.setIndex([...indices,...back])
    f.solid(u,y+h-.033,d,g,[0x31481a,0x456325,0x6d8333,0x294022,0x60792d][i%5])
  }
  w.block(x,z,.477,.477,f.yaw)
}

function knee(f,u,y,width=.318,r=.936){
  const s=new T.Shape()
  s.moveTo(0,0);s.lineTo(r,0);s.lineTo(r,-.131);s.lineTo(.89*r,-.224)
  s.bezierCurveTo(.418*r,-.27,.603*r,-.678,.079,-.714)
  s.lineTo(0,-.714);s.closePath()
  const g=new T.ExtrudeGeometry(s,{depth:width,curveSegments:6,bevelEnabled:false}).rotateY(-Math.PI/2)
  f.solid(u+width*.5,y,.013,g,stone)
  f.box(u,y-.06,r*.497,width+.068,.131,r+.062,limestone)
  for(const j of [-1,0,1])f.box(u+j*width*.247,y-.142,r,.017,.141,.023,limestone,0,.565)
}

// Narrow side doors bracket a continuous, much broader three-light bay.
// All heights below are relative to the centre of the ground floor.
function hotel(w,f,map){
  const {box}=f,u=V,y=f.grade(u),b=2.396
  const pane=(x,h,width,height,style=glassPane,tint=[.44,.41,.36],d=.109)=>{
    box(x,h+height/2,d-.035,width+.045,height+.041,.048,0x312e25)
    map(...style,x,h,d,width,height,{gain:tint,mirror:x<u})
    glass(w,f,x,h,d+.009,width,height)
  }
  for(const [a,width,base,H] of [[-2.506,1.083,-.074,3.45],[3.106,1.373,.156,3.592]]){
    const x=u+a,t=y+base
    box(x,t+H*.5,.071,width+.203,H+.171,.118,stone)
    pane(x,t,width,H,greyLight,[.61,.51,.42],.142)
    for(const s of pair)box(x+s*width*.5,t+H*.5,.167,.097,H+.052,.105,leaf)
    box(x,t+(H-.693)/2,.176,.072,H-.693,.111,olive)
    for(const q of [.057,.77,1.388,2.04,H-.656,H])box(x,t+q,.17,width+.072,q>2.6?.108:.063,.096,olive)
    for(const s of pair)box(x+s*.097,t+1.303,.249,.021,.263,.039,brass)
    box(x,t-.015,.181,width+.241,.155,.431,limestone)
    if(a>0){
      box(x,t-.133,.323,width+.243,.116,.666,stone)
      box(x,t+H+.208,.102,width+.257,.057,.314,limestone)
      box(x,t+H+.118,.115,width+.178,.099,.221,stone)
      // Long blank wall plaque with the scroll-cut shoulders.
      box(x+1.686,t+1.708,.152,1.071,3.436,.126,0x603825)
      box(x+1.686,t+1.711,.228,.968,3.32,.043,olive)
      f.solid(x+1.686,t+3.41,.187,new T.CircleGeometry(.271,17,0,Math.PI),0x66402b)
      f.solid(x+1.686,t+3.383,.217,new T.CircleGeometry(.232,17,0,Math.PI),olive)
    }
  }
  const arch=new T.Shape()
  arch.moveTo(-b/2,0);arch.absellipse(0,0,b/2,.736,Math.PI,0,true,0);arch.closePath()
  f.solid(u,y+3.456,.056,new T.ShapeGeometry(arch,24),deep)
  f.solid(u,y+3.456,.061,new T.ShapeGeometry(arch,24).scale(.927,.89,1),0x575d4b)
  for(const a of [-.51,0,.51]){
    const h=.66*Math.sqrt(1-(a/1.139)**2)
    box(u+a,y+3.451+h*.5,.085,.059,h,.074,olive)
  }
  box(u,y+1.654,.062,b+.094,3.588,.079,olive)
  for(const [a,wid] of [[-.882,.522],[0,1.104],[.882,.522]]){
    pane(u+a,y+.991,wid,2.082,a===0?greyLight:shade,a===0?[1.1,1.19,1.03]:[.5,.521,.436])
    for(const [q,h,m] of [[.604,.636,0xb5b4a0],[1.271,.609,0xbfc5b3],[1.933,.562,0x898d7f]])
      box(u+a,y+q,.141,wid,h,.038,m)
    glass(w,f,u+a,y+.296,.167,wid,1.917)
  }
  for(const h of [.21,.93,1.594,2.275,2.987,3.474])box(u,y+h,.177,b,.071,.053,olive)
  for(const a of [-1.168,-.585,.585,1.168])box(u+a,y+1.577,.161,.083,2.788,.105,leaf)
  box(u,y+.079,.149,b+.124,.255,.293,stone)
  for(const a of [-.91,0,.91]){
    box(u+a,y+4.186-.107*(a!==0),.174,.043,.105,.31,ink)
    f.column(u+a,y+4.148-.107*(a!==0),.293,.069,.092,.12,ink,10)
    f.column(u+a,y+4.083-.107*(a!==0),.293,.064,.064,.016,0xf8ecce,10)
  }
  lettering(f,u,y)
  for(const [a,h] of [[-3.38,.433],[-1.264,.509],[1.29,.532],[4.867,.611]])yucca(w,f,u+a,.394,h)
  const balcony=y+4.718
  box(u,balcony-.119,.369,2.94,.22,.853,limestone)
  box(u,balcony-.238,.364,2.759,.063,.796,stone)
  for(const s of pair)knee(f,u+s*1.245,balcony-.209,.167,.502)
  pane(u,balcony+.03,2.287,2.132,greyLight,[.732,.679,.45])
  for(const a of [-1.129,-.576,0,.576,1.129])box(u+a,balcony+1.074,.147,.069,2.183,.109,olive)
  for(const a of [.077,1.293,2.158])box(u,balcony+a,.148,2.302,.087,.131,olive)
  pane(u+2.524,balcony+.045,.657,2.196,shade)
  for(const s of pair)box(u+2.524+s*.34,balcony+1.11,.151,.061,2.247,.121,olive)
  for(const a of [.018,.927,1.657,2.222])box(u+2.524,balcony+a,.17,.693,.057,.088,olive)
  for(const [x,width,d] of [[u,2.737,.756],[u+2.524,.715,.238]]){
    for(const h of [.067,1.036])box(x,balcony+h,d,width,.041,.041,deep)
    const n=Math.round(width/.13)
    for(let i=0;i<=n;i++)box(x+width*(i/n-.5),balcony+.542,d,.021,1.013,.023,deep)
    for(const s of pair)box(x+s*width/2,balcony+1.035,d*.5,.034,.051,d,deep)
  }
  for(const a of [-.49,.508]){
    f.column(u+a,balcony+.359,.386,.31,.092,.074,0x453b27,16)
    f.column(u+a,balcony+.199,.386,.039,.053,.335,ink,9)
  }
  const x=u+.607,q=y+7.922,len=5.278,n=7
  box(x,q+1.322,.454,len,2.601,.899,olive)
  for(const s of pair){
    map(...shade,x+s*len*.5,q+.917,.491,.749,1.552,{side:s,gain:[.604,.744,.568]})
    for(const d of [.078,.872])box(x+s*len*.5,q+1.279,d,.075,2.593,.083,olive)
  }
  for(let j=0;j<n;j++){
    const a=x+(j-3)*len/n
    map(...boarded,a,q+.115,.911,len/n-.059,.786,{gain:[.824,.674,.326]})
    box(a,q+.507,.924,len/n-.126,.707,.034,olive)
    pane(a,q+1.015,len/n-.097,1.432,greyLight,[.834,.79,.61],.923)
    box(a,q+1.236,.934,.037,.498,.054,leaf)
  }
  for(let i=0;i<=n;i++)box(x+len*(i/n-.5),q+1.32,.95,.058,2.589,.105,leaf)
  for(const [h,t,delta,m] of [[-.23,.105,.023,stone],[-.115,.17,.09,limestone],[.053,.119,.08,olive],
    [.957,.089,.11,leaf],[1.946,.076,.081,olive],[2.526,.157,.106,olive],[2.635,.057,.183,leaf],[2.717,.113,.273,olive]])
    box(x,q+h,.488,len+delta,t,.976+delta,m)
  for(const a of [-2.306,-.762,.762,2.306])knee(f,x+a,q-.278)
  for(const a of [-1.081,2.042]){
    pane(u+a,y+11.526,.805,.826,shade)
    box(u+a,y+11.493,.154,1.005,.115,.321,limestone)
    for(const v of [-.419,0,.419])box(u+a+v,y+11.921,.145,.061,.883,.092,olive)
  }
  for(const [h,v,d] of [[13.46,.217,.311],[13.608,.102,.437],[13.794,.261,.289]])
    box(u+.621,y+h,.108,10.56,v,d,limestone)
}

// Only narrow strips of the two adjacent houses are in the frontal photo.
// Match the weathered doors, barred upper lights and tiny open balcony,
// then continue their rhythm to the two joins in the surface survey.
function neighbours(w,f,map){
  const {box,grade}=f
  const frame=(x,y,b,h,c,bars=false)=>{
    box(x,y+h/2,.081,b+.074,h+.052,.11,0x39322b)
    map(...(bars?reveal:greyLight),x,y,.151,b-.047,h-.067,{gain:bars?.82:.677})
    for(const s of pair){
      box(x+s*b*.5,y+h/2,.162,.083,h,.117,c)
      box(x+s*(b/2+.114),y+h/2,.09,.157,h+.147,.225,stone)
    }
    for(const a of [0,.709,1])box(x,y+h*a,.167,b+.049,.069,.085,c)
    box(x,y+h/2,.175,.062,h,.088,c)
    if(bars)for(let k=-3;k<=3;k++)box(x+k*b/8,y+h*.5,.233,.02,h,.024,iron)
    else glass(w,f,x,y+.047,.167,b-.089,h-.094)
    box(x,y-.079,.156,b+.34,.141,.276,limestone)
    box(x,y+h+.126,.122,b+.423,.216,.227,stone)
    box(x,y+h+.236,.156,b+.515,.078,.298,limestone)
  }
  for(const [x,tint,n] of [[38.981,0x804032,4],[41.993,0x3f6150,4],[44.743,0xb4a383,4],[56.617,0x465044,3],[59.431,0x314039,3],[61.647,0x947b62,3]]){
    const a=grade(x),left=x<V
    if(x===44.743||x===56.617){
      const b=x===44.743?1.577:1.283
      // Closed, panelled door on the lower side. On the uphill side the
      // small iron lattice and the blocked opening share one tall frame.
      box(x,a+1.212,.068,b,2.513,.116,iron)
      for(const s of pair){
        const p=x+s*.25*b
        box(p,a+1.17,.132,b/2-.023,2.344,.047,tint)
        for(const [v,h] of [[.437,.536],[1.323,1.043],[2.101,.311]]){
          box(p,a+v,.172,b*.397,h,.047,left?0xc5b494:0x344239)
          box(p,a+v,.201,b*.397-.074,h-.067,.021,tint)
        }
        box(x+s*(b*.5+.151),a+2.151,.126,.261,4.498,.22,old)
        f.ball(x+s*.086,a+1.117,.243,.037,.037,.045,brass,7)
      }
      frame(x,a+2.427,b,1.678,iron,true)
      if(!left){
        for(let j=1;j<5;j++)box(x,a+2.47+j*.326,.238,b,.033,.021,iron)
        frame(x,a+5.993,b,.864,0x998567,true)
      }
    }else frame(x,a+.325,1.221,2.729,tint,true)
    for(let j=0;j<n;j++){
      const y=a+4.733+j*3.676
      if(!left&&j===0&&x===56.617)continue
      if(x===44.743&&j===0)map(...stonePatch,x,y-.565,.023,2.084,3.651,{gain:1.086})
      frame(x,y,1.096+(x===44.743?.268:0),2.107,tint)
      if(x===41.993&&j===0){
        const b=1.179
        f.solid(x,y-.114,.037,new T.CylinderGeometry(b,b-.081,.197,22,1,false,-Math.PI/2,Math.PI).scale(1,1,.709),stone)
        for(let k=0;k<=22;k++){
          const angle=Math.PI*(k/22-.5)
          box(x+1.126*Math.sin(angle),y+.502,.793*Math.cos(angle)+.031,.027,1.081,.031,0x314d42)
        }
        const points=Array.from({length:17},(_,i)=>{
          const a=(i/16-.5)*Math.PI
          return new T.Vector3(x+1.126*Math.sin(a),y+1.032,.793*Math.cos(a)+.031)
        })
        f.solid(0,0,0,new T.TubeGeometry(new T.CatmullRomCurve3(points),21,.031,6,false),0x325044)
        knee(f,x,y-.173,.31,.797)
      }
    }
  }
  for(const x of [43.417,45.937,55.574,57.744]){
    const y=grade(x)
    f.column(x,y+6.772,.14,.041,.05,13.747,0x735d45,8)
    for(let i=0;i<6;i++)f.column(x,y+.234+i*2.419,.144,.062,.062,.093,0x52473c,8)
  }
}

export function oldHospital(w,f,bays){
  const map=sheet(w,f)
  neighbours(w,f,map)
  hotel(w,f,map)
  for(const {centre:x,width:b,roof:y} of bays.slice(9,15)){
    f.box(x,y-.249,.085,b+.011,.196,.29,stone)
    f.box(x,y-.105,.148,b+.006,.143,.362,limestone)
  }
}

export function hospitalPaving(w){
  // Use the same lift at every end joint for the camera and the kerb,
  // and use the road surface to measure the camber across each slab.
  const strip=(z,d,l,b,t,m,h=.124,raised=true)=>{
    const x=east(z)-d,dz=l*.5,r=east(z+1)-east(z)
    const level=v=>roadHeight(east(v)-d,v)+(raised?lift(v):0)
    const a=level(z-dz),e=level(z+dz),run=l*Math.hypot(1,r)
    const roll=Math.atan2(roadHeight(x+b*.5,z)-roadHeight(x-b*.5,z),b)
    w.box(x,(a+e-h)*.5+t,z,Math.hypot(run,e-a),h,b,m,-Math.atan2(1,r),Math.atan2(e-a,run),roll)
  }
  // The frame from Old Hospital Street shows cars on the far side of
  // the road. Leave the Qadim platform and the frontage of 84 open.
  for(const [z,finish] of [[19.07,0xb4b8b3],[25.71,0x274259],[73.59,0xddd9cc]])
    parked(w,west(z)+1.266,z,Math.atan2(1,-.048666),finish)
  const run=(99.68-1.48)/133
  for(let i=0;i<133;i++){
    const z=1.48+run*(i+.5)
    strip(z,kerb*.5,run+.004,kerb-.012,-.013,0x756a5d)
    strip(z,(kerb-.173)*.5,run-.006,kerb-.179,.002,i%3===0?stone:'paving')
    strip(z,kerb-.083,run-.007,.158,.003,limestone)
    if(i%14===1){
      strip(z,.772,.321,.323,.009,0x716b5b,.027)
      for(let j=-4;j<=4;j++)strip(z+j*.032,.772,.014,.27,.013,iron,.021)
    }
    if(z>40&&z<60){
      strip(z,1.319,run+.004,.072,.014,0xd0bd8d,.02,false)
      if(i%5===0)strip(z,1.604,.076,.511,.014,0xd5d0bc,.02,false)
    }
  }
}
