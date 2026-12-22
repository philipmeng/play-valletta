import * as T from 'three'
import {surface} from './storefront.js'

// OSM way 15684588. Keep the Great Ward level even where the street falls.
// u follows the outline. The back of each opening is inside the footprint.
const stone='stone', pale='light', aged='dark', green=0x16483c, deep=0x112f29, bronze=0x624e36
const eave=-11.66
const shutter=['ic-balcony',1280,883,[1094,603,1181,570,1183,747,1094,745]]
const sash=['ic-portal',1280,1920,[540,1,741,1,741,345,539,345]]
const ventedSash=['ic-balcony',1280,883,[1117,375,1184,333,1184,473,1116,492]]
const casement=['ic-paul',1280,887,[309,105,434,96,428,272,303,280]]
const path=pts=>new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)))
function extrude(pts,depth,holes=[]){
  const s=path(pts)
  s.holes=holes.map(path)
  return new T.ExtrudeGeometry(s,{depth,steps:1,bevelEnabled:false})
}
function crown(b,h,r,n=12){
  const points=[]
  for(let j=0;j<=n;j++){
    const v=2*j/n-1
    points.push([b*.5*v,h+r*(1-v*v)])
  }
  return points
}
const outline=(b,h,r)=>[[-b/2,0],...(r?crown(b,h,r):[[-b/2,h],[b/2,h]]),[b/2,0]]
function prepare(f){
  const holes=[]
  function cut(u,y,b,h,r=0){
    holes.push(outline(b,h,r).map(([x,v])=>[u+x,y+v]))
  }
  function finish(upper,material){
    // Cut real holes rather than placing strips of black paint on a mass.
    // The infill at the back rides a few mm proud of the concealed core.
    const outer=[[0,-32],[f.L,-32],...upper]
    f.solid(0,0,-.68,extrude(outer,.68,holes),material)
  }
  return Object.assign(f,{cut,finish})
}
function archTrim(f,u,y,b,r,t,d,depth,m){
  const shape=[...crown(b,0,r),...crown(b+t*2,t,r).reverse()]
  f.solid(u,y,d,extrude(shape,depth),m)
}

// A splayed bevel exposes the actual ledge and the deep stone jambs. The
// photographed glazing lies behind these, never on top of the frame.
function windowBay(f,u,y,b,h,style='sash',r=0){
  const back=style==='rear',blind=style==='bar',lozenge=style==='vent'
  const d=back?-.148:blind?-.29:lozenge?-.04:-.49
  const trim=back?.061:blind?.081:lozenge?.05:.134
  f.cut(u,y,b,h,r)
  const occlusion=new T.ShapeGeometry(path(outline(b+.025,h+.015,r)))
  f.solid(u,y-.006,d-.018,occlusion,blind?0x1f211d:deep)
  if(!blind&&!lozenge){
    const pic=style==='sash'?(u===151.23?ventedSash:sash):back?casement:shutter
    const bw=back?b:b*.892,bh=back?h:h*.942
    surface(f,pic,u,y+(h-bh)/2,d,bw,bh)
    f.box(u,y+h*.5,d+.012,.039,h,.032,back?0x405a44:green)
    if(style==='sash'){
      for(const k of [1,2,3])f.box(u,y+(h-bh)/2+bh*k/4,d+.009,bw,.031,.035,deep)
    }else{
      for(const k of [1,2])f.box(u,y+h*k/3,d+.012,bw,.055,.033,back?0x516149:green)
    }
  }else{
    const n=Math.max(3,Math.round(b/.182))
    for(let i=1;i<n;i++){
      const v=2*i/n-1,hh=h+r*(1-v*v)
      f.box(u+b*v/2,y+hh/2,-.058,.022,hh,.036,'iron')
    }
    for(let v=.21;v<h;v+=.264)f.box(u,y+v,-.066,b,.027,.039,'iron')
  }
  if(blind||lozenge)return
  const housing=back?aged:stone
  for(const s of [-1,1])f.box(u+s*(b+trim)/2,y+h/2,.021,trim,h,.083,housing)
  f.box(u,y-trim/2,.039,b+trim*2,trim,.147,housing)
  if(r)archTrim(f,u,y+h,b,r,trim,0,.079,housing)
  else f.box(u,y+h+trim/2,.025,b+trim*2,trim,.095,housing)
  if(!back){
    f.box(u,y-.038,.074,b+trim*2,.047,.105,pale)
    for(const s of [-1,1])f.box(u+s*(b*.5+trim*.79),y+h/2,.072,.037,h+.131,.032,pale)
    if(!r)f.box(u,y+h+.091,.072,b+trim*2,.043,.045,pale)
  }
}
function door(f,u,b,h,r=0,carved=false,leaves=2){
  const y=f.grade(u)-.046
  f.cut(u,y,b,h,r)
  f.solid(u,y,-.219,extrude(outline(b+.014,h,r),.057),green)
  if(carved){
    surface(f,['ic-portal',1280,1920,[400,1018,885,1016,894,1827,400,1829]],u,y,-.149,b,h)
    f.box(u,y+h/2,-.141,.021,h,.018,deep)
  }else{
    const count=h>3?4:3,ww=b/leaves,hh=(h-.18)/count
    for(let j=0;j<leaves;j++){
      const mid=u-b/2+ww*(j+.5)
      if(j)f.box(mid-ww/2,y+h/2,-.126,.042,h,.08,deep)
      for(let k=0;k<count;k++){
        const cy=y+.152+hh*(k+.5)
        f.box(mid,cy,-.149,ww-.118,hh-.135,.062,deep)
        f.box(mid,cy,-.115,ww-.164,hh-.19,.051,green)
      }
    }
    f.box(u,y+h-.063,-.124,b,.107,.077,deep)
    for(const s of [-1,1])f.ball(u+s*.093,y+1.12,-.057,.047,.047,.046,bronze,7)
  }
  for(const s of [-1,1]){
    f.box(u+s*(b/2+.107),y+h*.5,.031,.214,h,.094,pale)
    f.box(u+s*(b/2+.233),y+h*.5,.054,.054,h,.125,stone)
  }
  if(r)archTrim(f,u,y+h,b,r,.261,-.021,.131,pale)
  else f.box(u,y+h+.128,.037,b+.519,.256,.123,pale)
  return y
}

// Follow the silhouette of a carved object. Texture coordinates reference
// the unchanged source file, including isolated envelopes around the relief.
function relief(f,u,y,d,b,t,key,W,H,poly){
  const xx=poly.map(q=>q[0]),yy=poly.map(q=>q[1])
  const mid=(Math.min(...xx)+Math.max(...xx))*.5,bt=Math.max(...yy),s=b/(Math.max(...xx)-Math.min(...xx))
  const shape=poly.map(([x,v])=>[(x-mid)*s,(bt-v)*s])
  f.solid(u,y,d,extrude(shape,t),pale)
  const g=new T.ShapeGeometry(path(shape)),p=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<p.count;i++)uv.setXY(i,(mid+p.getX(i)/s)/W,1-(bt-p.getY(i)/s)/H)
  f.solid(u,y,d+t+.003,g,key)
}
function consolePair(f,u,y,span){
  for(const s of [-1,1]){
    const x=u+s*span*.5
    f.box(x,y-.674,.132,.276,1.183,.282,stone)
    for(const du of [-.082,0,.082])f.box(x+du,y-1.121,.274,.024,.244,.019,0x90785e)
    for(const [v,b,h,t] of [[-.906,.293,.098,.362],[-.817,.29,.107,.443],[-.68,.298,.16,.497],[-.39,.304,.45,.533],[-.172,.373,.071,.598],[-.056,.531,.108,.717]]){
      f.box(x,y+v,t*.5,b,h,t,stone)
    }
    for(let j=-2;j<=2;j++)f.box(x+j*.086,y-.121,.325,.049,.087,.084,pale)
  }
}
function ceremonialDoor(f,u){
  const y=door(f,u,2.08,3.452,0,true)
  consolePair(f,u,y+4.312,2.88)
  f.box(u,y+4.306,.256,4.03,.143,.739,pale)
  f.box(u,y+4.393,.317,4.173,.064,.805,stone)
  // Curved cornice bends up over the shield. Each moulding has its own
  // soffit and projection so that the hood shades the stone tympanum.
  const half=[[0,1.362],[.135,1.331],[.274,1.241],[.38,1.131],[.432,1.04],[.705,.981],[.977,.899],[1.29,.762],[1.56,.604],[1.808,.398],[2.024,.18],[2.121,.051]]
  const curve=[...half.slice(1).reverse().map(([a,b])=>[-a,b]),...half]
  for(const [dh,d,scale] of [[.282,.36,.914],[.191,.485,.963],[.077,.621,1],[.032,.641,1.006]]){
    const points=[...curve.map(([a,b])=>[a*scale,b]),...curve.slice().reverse().map(([a,b])=>[a*scale,b-dh])]
    f.solid(u,y+4.411,0,extrude(points,d),dh<.05?aged:dh<.2?pale:stone)
  }
  relief(f,u,y+4.438,.037,.815,.302,'ic-portal',1280,1920,[
    [640,511],[680,519],[710,541],[726,596],[736,638],[730,678],[706,719],[681,749],[649,763],[611,753],[575,720],[551,677],[545,628],[554,582],[571,546],[601,522]
  ])
  windowBay(f,u,y+5.974,1.53,2.464,'sash',.432)
  for(const [a,q] of [[3.26,[721,594,761,594,761,618,721,618]],[11.58,[1028,595,1058,595,1058,616,1028,616]]]){
    f.box(a,y+2.585,.031,1.04,.653,.068,pale)
    surface(f,['ic-corner',1280,833,q],a,y+2.284,.071,.996,.599)
  }
  for(const a of [2.2,4.376,10.436,12.708]){
    f.column(a,y+1.956,.139,.017,.021,3.981,0x9c9f96)
    f.ball(a,y+3.965,.139,.058,.058,.058,0xc0beb1)
  }
}
function cornice(f,a,b,h){
  for(const [v,t,d,m] of [[-.492,.135,.211,stone],[-.337,.203,.294,pale],[-.191,.084,.403,stone],[-.069,.163,.472,pale],[.026,.045,.478,aged]]){
    f.box((a+b)/2,h+v,d*.5-.101,b-a+.027,t,d,m)
  }
}
function north(f){
  const a=14.76,u=a/2
  ceremonialDoor(f,u)
  const aperture=outline(1.28,1.94,.403).map(([x,y])=>[x+u,y+.834])
  f.solid(0,eave,-.871,extrude([[.324,-.003],[u,4.442],[a-.324,-.003]],.871,[aperture]),stone)
  archTrim(f,u,eave+2.774,1.28,.403,.125,.005,.091,pale)
  for(const side of [-1,1]){
    f.box(u+side*.703,eave+1.804,.045,.125,1.94,.095,pale)
    f.box(u+side*3.552,eave+2.251,-.341,8.43,.173,1.221,stone,-side*.559)
    f.box(u+side*3.572,eave+2.357,-.348,8.44,.046,1.225,aged,-side*.559)
  }
  f.box(u,eave+.766,.064,1.647,.14,.235,pale)
  for(const x of [.303,a-.299]){
    f.box(x,eave-5.768,.087,.677,10.852,.204,stone)
    for(const s of [-1,1])f.box(x+s*.248,eave-5.701,.208,.051,10.191,.052,pale)
    f.box(x,eave-.583,.15,.897,.148,.39,pale)
    f.box(x,eave-.394,.195,1.04,.216,.463,stone)
  }
  // The smaller cambered doorway and the bronze tablet are to the right.
  const x=16.973,y=door(f,x,1.749,2.969,.384)
  for(const s of [-1,1]){
    f.box(x+s*1.205,y+2.221,.111,.31,4.61,.238,stone)
    f.box(x+s*1.214,y+3.968,.38,.316,.657,.792,aged,0,.404)
  }
  f.box(x,y+4.322,.392,2.877,.228,.853,aged)
  f.box(x,y+4.51,.421,2.972,.161,.986,pale)
  f.box(x,y+5.062,.196,1.341,1.014,.41,stone)
  for(const s of [-1,1])f.ball(x+s*.276,y+5.062,.423,.236,.331,.081,pale,8)
  const v=x+2.077
  f.box(v,y+1.735,.037,.88,.626,.082,bronze)
  surface(f,['ic-plaque',1280,853,[305,237,992,237,994,730,306,728]],v,y+1.424,.084,.872,.621)
  for(const px of [373,507,615,657,721,784,846,960,1068]){
    const c=(px-35)*f.L/1195
    windowBay(f,c,eave-3.618,.996,2.333,px===1068?'sash':'shutter')
    if(px!==373)windowBay(f,c,eave-8.466,1.02,2.689,'shutter')
  }
  windowBay(f,55.894,eave-6.112,.578,.788,'vent')
  door(f,57.18,1.711,2.468)
  f.box(57.18,f.grade(57.18)+2.738,.175,2.111,.195,.428,pale)
  cornice(f,0,f.L,eave)
  f.box((f.L+a)/2,eave+1.517,-.191,f.L-a,.119,.705,stone)
  f.finish([[f.L,eave+1.464],[a,eave+1.464],[a,eave],[0,eave]],stone)
}

// The continuous balcony is a stone platform, with a row of deep S-shaped
// supports and a finer rhythm of turned spindles, square dies and flag sockets.
const spindle=new T.LatheGeometry([
  [.096,0],[.091,.067],[.058,.111],[.085,.21],[.095,.314],[.076,.414],[.052,.482],[.064,.516],[.122,.556],[.119,.628]
].map(p=>new T.Vector2(...p)),7)
function rail(f,a,b,y,d,n,perSpan=5){
  const pitch=(b-a)/n
  for(const [v,t,h,m] of [[.028,.404,.067,pale],[.759,.41,.123,stone],[.838,.448,.052,aged]]){
    f.box((a+b)/2,y+v,d,b-a+.36,h,t,m)
  }
  for(let j=0;j<=n;j++){
    const x=a+j*pitch
    f.box(x,y+.368,d,.399,.693,.367,stone)
    f.box(x,y+.378,d+.19,.27,.551,.046,pale)
    if(j===n)break
    for(let k=0;k<perSpan;k++)f.solid(x+.172+(pitch-.344)*(k+.5)/perSpan,y+.067,d,spindle,pale)
  }
}
function balcony(f){
  const a=58.16,b=148.3,h=-15.567,n=38
  for(const [y,v,d,m] of [[-.249,.126,1.49,stone],[-.161,.064,1.582,pale],[-.069,.12,1.634,stone]]){
    f.box((a+b)/2,h+y,d*.5,b-a+.446,v,d,m)
  }
  rail(f,a,b,h,1.38,n,5)
  const corbel=extrude([[0,0],[1.382,0],[1.346,-.27],[1.23,-.423],[1.114,-.516],[.869,-.609],[.636,-.63],[.445,-.677],[.286,-.806],[.193,-.959],[.173,-1.059],[0,-1.059]],.327)
  // Local x of the profile is the projection out from the wall.
  corbel.rotateY(-Math.PI/2)
  const pole=new T.CylinderGeometry(.019,.028,3.496,6).rotateX(.747)
  const tip=new T.CylinderGeometry(.068,.068,.021,8).rotateX(.747)
  for(let j=0;j<=n;j++){
    const x=a+(b-a)*j/n
    f.solid(x+.163,h-.42,.002,corbel,j===0||j===n?aged:stone)
    f.box(x,h-.364,.735,.419,.149,1.479,pale)
    f.box(x,h-.477,1.273,.345,.242,.302,stone)
    f.box(x,h-1.477,.076,.421,.135,.282,pale)
    f.box(x,h-1.574,.046,.377,.062,.243,stone)
    if(j<n&&j%2===0){
      f.solid(x,h+1.675,2.106,pole,0x979d97)
      f.solid(x,h+2.952,3.287,tip,0xb0afa4)
    }
  }
  for(const x of [a,b]){
    f.box(x,h+.781,.694,.419,.146,1.383,stone)
    for(const d of [.226,.525,.821,1.09])f.solid(x,h+.067,d,spindle,pale)
  }
}
function waterfront(f){
  cornice(f,0,f.L,eave)
  for(const x of [.362,f.L-.35]){
    f.box(x,eave-5.633,.07,.692,10.97,.195,stone)
    for(const side of [-1,1])f.box(x+side*.251,eave-5.584,.167,.055,10.08,.046,pale)
  }
  balcony(f)
  // Keep the uninterrupted stretches of masonry between openings. The
  // southwest end is deliberately sparser and has a tall service opening.
  for(const u of [5.32,13.72,22.24,30.85,39.33,47.89,56.5,64.72,77.07,89.28,101.54,113.68,125.82,138.12,151.23,159.74,168.18]){
    const inGallery=u>58&&u<148
    windowBay(f,u,inGallery?-15.46:-15.933,inGallery?1.32:1.788,inGallery?1.711:2.624,'sash')
  }
  for(const u of [5.32,13.72,39.33,47.89,64.72,101.54,113.68,125.82,138.12,151.23,159.74,168.18]){
    windowBay(f,u,-20.734,1.593,2.914,u===13.72||u===125.82?'sash':'shutter')
  }
  for(const [u,b,h,r,n] of [[22.24,1.64,4.437,0,2],[56.5,2.03,2.347,.217,4],[77.07,2.36,2.518,.434,4],[89.28,2.218,3.17,.466,2]]){
    const y=door(f,u,b,h,r,false,n)
    if(u===89.28){
      consolePair(f,u,y+4.218,3.001)
      f.box(u,y+4.218,.214,3.582,.116,.541,pale)
      f.box(u,y+4.327,.214,3.818,.103,.611,stone)
    }
  }
  for(const u of [9.84,31,43.5,69,96.4,108.22,119.54,132.03,144.38,155.4,164.32,171.93]){
    const y=f.grade(u)
    windowBay(f,u,y+.061,.966,.381,'vent',u>170?.217:0)
  }
  const spout=new T.CylinderGeometry(.092,.107,.647,9).rotateX(Math.PI/2)
  for(let i=0;i<15;i++){
    const u=4.1+11.696*i
    f.solid(u,eave-.207,.543,spout,stone)
    f.box(u,eave-.204,.872,.083,.088,.014,0x594532)
  }
  for(const u of [16.5,67.53,147.76]){
    f.box(u,eave+.603,-.571,.697,1.284,.624,stone)
    f.box(u,eave+1.278,-.556,.931,.19,.837,pale)
  }
  const p=78.42
  f.column(p,eave+2.757,-.75,.037,.061,6.341,0xb6b6aa)
  // A small Maltese flag, including the red edge of the George Cross.
  for(let i=0;i<8;i++){
    const dy=Math.sin(i*.716)*.078
    f.box(p+.112+i*.22,eave+5.184+dy,-.728+dy,.23,1.138,.044,i<4?0xf3efe4:0xc21e33)
  }
  for(const [a,b] of [[.277,.103],[.103,.277]]){
    f.box(p+.193,eave+5.576,-.6,a,b,.026,0xb33538)
    f.box(p+.193,eave+5.576,-.578,a-.028,b-.029,.023,0x9b9c93)
  }
  f.finish([[f.L,eave],[0,eave]],stone)
}
function chapel(f){
  // Inward-facing court, with the arched, iron-screened chapel light and
  // cross over its roof. The stone steps under the doors follow the grade.
  const u=f.L-3.432,y=door(f,u,3.021,2.02,1.057,false,4)
  const side=u-3.977
  windowBay(f,side,f.grade(side)-.05,1.65,2.427,'bar',.735)
  windowBay(f,u,y+4.081,2.069,2.681,'bar',.964)
  archTrim(f,u,y+6.762,2.069,.964,.168,0,.155,stone)
  for(const s of [-1,1])f.box(u+s*1.11,y+5.423,.049,.152,2.696,.16,pale)
  f.box(u,y+5.872,-.021,.062,3.562,.126,green)
  for(const v of [4.612,5.592,6.643])f.box(u,y+v,-.039,2.056,.084,.14,green)
  f.box(f.L-3.995,y+3.583,.091,8.017,.192,.319,pale)
  const a=f.L-8.038
  for(const x of [2.871,8.282,13.899,19.69,25.24]){
    windowBay(f,x,-15.557,1.566,2.172,'sash')
    if(x!==13.899)windowBay(f,x,f.grade(x)+1.018,1.371,2.545,'shutter')
  }
  const vy=door(f,13.899,2.394,3.232,.516)
  consolePair(f,13.899,vy+4.149,3.21)
  f.box(13.899,vy+4.266,.349,3.966,.222,.834,pale)
  cornice(f,0,a,eave)
  cornice(f,a,f.L,y+10.041)
  const v=y+10.014
  f.box(u,v+1.207,-.966,1.369,2.501,1.338,stone)
  f.box(u,v+1.276,-.254,.816,1.473,.092,pale)
  f.box(u,v+2.383,-.959,1.699,.242,1.717,pale)
  f.box(u,v+2.663,-.959,1.467,.313,1.491,stone)
  f.box(u,v+3.278,-.959,.088,1.013,.088,pale)
  f.box(u,v+3.393,-.959,.671,.088,.088,pale)
  f.finish([[f.L,eave],[0,eave]],stone)
}
function rearTerrace(f){
  // The balustrade is set above the sunken, grilled service windows.
  const h=-21.016
  rail(f,.447,f.L-.346,h,.254,16,8)
  f.box(f.L*.5,h-.104,.161,f.L,.216,.571,stone)
  f.box(f.L*.5,h-.301,.142,f.L,.164,.583,pale)
  f.box(f.L*.5,h-.436,.086,f.L,.108,.347,aged)
  for(const x of [2.498,10.211,17.974,25.75,33.65,41.333,48.671]){
    windowBay(f,x,-16.188,1.542,2.584,'sash')
    windowBay(f,x,f.grade(x)+.492,1.441,2.133,'bar')
    if(x>10.4)windowBay(f,x,h+.096,1.485,2.963,'shutter')
  }
  cornice(f,0,f.L,eave)
  f.finish([[f.L,eave],[0,eave]],stone)
}
function oldHospital(f){
  for(const [j,c] of [[0,2],[1,1],[2,8],[5,1],[6,6],[7,5],[10,2]]){
    const q=f[j]
    // The edge along the abutting block is a party wall.
    if(j!==1)for(let i=0;i<c;i++){
      const x=q.L*(i+.5)/c,z=q.grade(x)
      const old=j===6||j===7
      windowBay(q,x,old?-16.157:-15.417,old?1.151:1.293,old?1.679:1.958,old?'rear':'sash')
      if(j===6&&i===c-1)continue
      if(j===7&&i===2||j===6&&i===4||j===2&&i===5||j===10&&i===0){
        door(q,x,1.698,2.516,.447)
      }else if(old){
        windowBay(q,x,-20.12,1.045,1.704,i%3===1?'bar':'rear')
        if(i%2)windowBay(q,x,z+.657,1.003,1.111,'bar')
      }else if(j!==5)windowBay(q,x,z+.816,1.231,2.011,'shutter')
    }
    cornice(q,0,q.L,eave)
    q.finish([[q.L,eave],[0,eave]],j===6||j===7?aged:stone)
  }
}

function saintPaul(w,front,f,g){
  // The statue faces diagonally across the junction. Bridge the two sides
  // of the mapped corner with an actual battered face, dripstone and ledge.
  const a=f.at(f.L-.847,.039),b=g.at(.854,.039),q=front(a,b),u=q.L/2
  const y=f.grade(f.L),d=.591
  q.box(u,y+2.611,d*.5,q.L,5.569,d+.039,pale)
  q.box(u,y+5.482,d*.5,q.L+.082,.144,d+.169,stone)
  q.box(u,y+.226,d*.5,q.L+.123,.698,d+.159,aged)
  for(const side of [-1,1])q.box(u+side*.533,y+3.435,d+.082,.038,1.879,.044,0x77756a)
  relief(q,u,y+1.087,d+.014,1.109,.112,'ic-paul',1280,887,[
    [773,383],[791,411],[792,442],[804,467],[819,453],[830,457],[824,486],[816,495],[821,575],[835,591],[829,612],[818,625],
    [800,737],[797,755],[790,773],[772,773],[763,754],[754,734],[739,631],[720,603],[721,584],[748,566],[764,545],[767,495],[755,463],[751,418]
  ])
  q.box(u,y+2.685,d+.083,1.059,.076,.457,pale)
  q.box(u,y+2.559,d+.041,.92,.137,.354,stone)
  w.block(...q.at(u,d/2),q.L,d+.223,q.yaw)
  // Sloped, folded duct and cast pipe on opposite sides of the corner.
  const x=f.L-3.488,m=0x737b81
  f.box(x,y+3.287,.229,1.091,2.298,.481,m)
  f.box(x-.658,y+5.107,.229,1.092,2.325,.481,m,.695)
  f.box(x-1.321,y+8.946,.229,1.092,6.677,.481,m)
  for(const [v,h] of [[0,2.249],[0,4.195],[-1.321,6.033],[-1.321,8.596]])f.box(x+v,y+h,.223,1.144,.059,.546,0x6e5641)
  g.column(1.086,y+6.267,.106,.127,.127,12.61,'iron')
  for(let n=0;n<10;n++)g.column(1.086,y+1.207*n+.278,.106,.164,.164,.072,0x534739)
}
function approach(w,front,f){
  // The 2016 panorama and the mapped telephone point agree on the red
  // kiosk across North Street. Reuse just the glazing of the Valletta K6.
  const x=948.29,z=156.88,y=w.ground(x,z),red=0x9c201f
  const box=(b,h,v,m)=>w.box(x,y+v,z,b,h,b,m,f.yaw)
  box(.978,2.427,1.124,red)
  box(1.07,.293,.029,0x4b3430)
  box(1.046,.091,2.337,red)
  w.ball(x,y+2.348,z,.662,.183,.65,red,14)
  w.block(x,z,1.115,1.115,f.yaw)
  const pt=(a,b)=>[x+a*f.tx-b*f.tz,z+a*f.tz+b*f.tx]
  const faces=[pt(-.495,.495),pt(.495,.495),pt(.495,-.495),pt(-.495,-.495)]
  for(let j=0;j<4;j++){
    const k=front(faces[j],faces[(j+1)%4])
    surface(k,['sq-box',438,660,[126,182,256,185,255,221,125,219]],.495,y+2.117,.017,.894,.188)
    surface(k,['sq-box',438,660,[128,238,246,239,247,623,131,625]],.495,y+.19,.016,.829,1.877)
    for(const v of [.35,.64])k.box(v,y+1.11,.026,.04,1.853,.047,red)
    for(let i=1;i<8;i++)k.box(.495,y+.191+i*.234,.027,.823,.03,.052,red)
  }
  // The crossing is visible just below the carriage in the corner view.
  // Keep paint parallel to the road, draped on the actual sloping surface.
  const road=front([938.39,189.01],[955.04,177.26])
  const centre=(947.28-938.39)*road.tx+(182.67-189.01)*road.tz
  for(let j=-3;j<=3;j++){
    const g=new T.PlaneGeometry(2.826,.426,10,2),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const [a,b]=road.at(centre+p.getX(i),j*.847-p.getY(i))
      p.setXYZ(i,a-947.28,w.ground(a,b)+.026,b-182.67)
    }
    g.computeVertexNormals()
    w.mesh(g,0xe7e3d2,947.28,0,182.67)
  }
}
function core(w,ring,faces){
  // Offset the concealed core inside the wall linings, intersecting the
  // offset lines at every corner. This keeps the sky aperture truly open.
  const [x,z]=ring[0]
  const pts=ring.map(([a,b],i)=>{
    const l=faces[(i+faces.length-1)%faces.length],r=faces[i]
    const k=.634/(1+l.tx*r.tx+l.tz*r.tz)
    return [a-x+(l.tz+r.tz)*k,z-b+(l.tx+r.tx)*k]
  })
  w.mesh(extrude(pts,32+eave-.024).rotateX(-Math.PI/2),stone,x,-32,z)
}
export function buildInfirmary(w,front,ring){
  const faces=ring.map((p,i)=>prepare(front(p,ring[(i+1)%ring.length])))
  core(w,ring,faces)
  north(faces[9])
  waterfront(faces[8])
  chapel(faces[3])
  rearTerrace(faces[4])
  oldHospital(faces)
  saintPaul(w,front,faces[6],faces[7])
  approach(w,front,faces[9])
}
