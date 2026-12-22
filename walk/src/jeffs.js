import * as T from 'three'
import {paint} from './hospitalLower.js'
import {glass,surface} from './storefront.js'
import {annaFrame,annaWire} from './annaStreet.js'
import {ironBow} from './nicholasClimb.js'

// 147 Merchants Street, facing Breakwater Bar. Measurements on the
// visitor's frontal view were normalised to the width of the open door.
export const pastryDoor=[19.531,1.683,2.557,2.773]
const blue=0x155a8d,marine=0x153753,azure=0x236da5,silver=0xb5ada2
const cream=0xefe4cd,S=[-1,1],ink=0x28232a
const poster=(l,t,r,b)=>['shop-snacks',370,246,[l,t,r,t,r,b,l,b]]
const slices=[poster(3,2,123,82),poster(133,33,292,142),poster(224,134,369,245),
  poster(206,1,359,102),poster(66,95,211,166),poster(0,138,153,244)]
function sign(f,x,y){
  const m=paint(1536,390,'Jeff’s · painted fascia',c=>{
    c.fillStyle='#f7ad13';c.fillRect(0,0,1536,390)
    c.fillStyle='#1b1838'
    c.font='bold 312px Georgia, serif';c.fillText('JEFF’S',478,208,847)
    c.font='bold 106px Arial, sans-serif';c.fillText('PASTIZZERIA',1202,151,563)
    c.font='italic bold 77px cursive';c.fillText('by Seychell',1282,287,395)
  })
  f.box(x,y+3.238,.168,2.688,.704,.175,marine)
  f.solid(x,y+3.238,.261,new T.PlaneGeometry(2.691,.709),m)
  for(const s of S){
    f.box(x+s*1.218,y+2.82,.16,.062,.279,.18,silver)
    f.box(x+s*.903,y+2.652,.142,.065,.32,.311,marine)
  }
  f.box(x,y+2.788,.253,2.859,.077,.511,cream)
  for(let i=-11;i<=11;i++){
    f.bar(x+i*.122,y+2.725,.48,.124,.08,.037,cream)
    f.ball(x+i*.122,y+2.687,.481,.062,.031,.02,cream,6)
  }
  f.box(x,y+2.623,-.023,1.697,.126,.227,marine)
  for(let j=-1.5;j<=1.5;j++)f.column(x+j*.296,y+2.553,.055,.037,.032,.026,cream)
}
function leaf(f,x,y,s){
  // A tall blue shutter opens to each side. Three food panels are
  // mounted above the small stainless shelf on each one.
  const a=x+s*1.286
  f.box(a,y+1.408,.112,.857,2.487,.145,blue)
  for(const t of S)f.box(a+t*.412,y+1.398,.194,.056,2.497,.061,azure)
  for(let j=-2;j<=2;j++)f.bar(a+j*.138,y+.601,.196,.029,.694,.055,0x164b75)
  for(const z of [.238,.947,1.029,2.606])f.bar(a,y+z,.207,.83,.051,.057,azure)
  for(let j=0;j<3;j++){
    const t=y+1.089+j*.498
    surface(f,slices[j+(s>0?3:0)],a,t,.202,.758,.494)
    f.bar(a,t,.211,.764,.016,.022,cream)
  }
  f.box(a,y+1.038,.237,.811,.041,.246,azure)
  for(const h of [.482,1.555,2.391])f.bar(a-s*.428,y+h,.231,.089,.081,.066,marine)
}
function display(f,x,y){
  const light=new T.MeshBasicMaterial({name:'Pastry case lights',color:0xffefd0})
  const label=paint(896,84,'Pastry fillings',c=>{
    c.fillStyle='#ffde58';c.fillRect(0,0,896,84);c.fillStyle='#342314'
    c.font='bold 65px sans-serif'
    for(const [i,name] of ['CHICKEN','PEAS','CHEESE'].entries())c.fillText(name,(i+.5)*896/3,47,273)
  })
  f.box(x,y+.482,-1.146,1.621,.721,.722,0x726c68)
  for(let i=0;i<4;i++)f.box(x,y+.203+i*.147,-.763,1.573,.129,.053,i%2?0xb4aaa1:0x918b86)
  for(const s of S)f.box(x+s*.78,y+1.218,-.794,.041,.921,.073,silver)
  for(let j=0;j<3;j++){
    const a=y+.833+j*.292
    f.box(x,a,-1.14,1.592,.029,.761,silver)
    f.box(x,a+.256,-1.078,1.523,.019,.059,light)
    for(let t=-1;t<=1;t++){
      const u=x+t*.503
      surface(f,slices[(2*j+t+1)%6],u,a+.017,-1.156,.489,.183)
      for(let p=-1;p<=1;p++){
        const b=u+p*.143
        f.ball(b,a+.067,-.913,.081,.049,.11,0xc88035,6)
        for(const s of S)f.bar(b+s*.036,a+.093,-.898,.088,.027,.181,0xeba755,s*.449)
      }
      if(j===0)surface(f,[label,896,84,[(t+1)*298,0,(t+2)*298,0,(t+2)*298,84,(t+1)*298,84]],u,a+.01,-.766,.231,.066)
    }
  }
  f.box(x,y+1.692,-1.121,1.579,.052,.72,silver)
  glass(f.w,f,x,y+.841,-.742,1.543,.83)
  const cash=paint(300,125,'Counter notice',c=>{
    c.fillStyle='#3d3730';c.fillRect(0,0,300,125);c.fillStyle='white'
    c.font='bold 43px sans-serif';c.fillText('CASH ONLY',150,34,279);c.fillText('THANK YOU',150,92,273)
  })
  f.solid(x-.138,y+1.651,-.723,new T.PlaneGeometry(.228,.096),cash)
  for(let j=0;j<2;j++)f.box(x,y+2.664,-.627-j*1.29,.391,.036,.345,light)
}
export function pastryShop(w,face,x,y){
  const f=annaFrame(w,face),d=pastryDoor[2]
  f.box(x,y+1.351,-d+.054,1.677,2.705,.092,0x292428)
  f.box(x,y+.006,-d/2+.093,1.688,.215,d+.208,'paving')
  for(let k=-1;k<=1;k++)f.box(x+k*.542,y+.122,-.413,.536,.031,.925,0xd4cdc1)
  f.box(x,y+2.719,-d/2,1.681,.072,d,0x635d56)
  for(const s of S){
    for(let i=0;i<8;i++)f.box(x+s*.829,y+.289+.303*i,-.89,.037,.298,1.831,0xe4dfd5)
    leaf(f,x,y,s)
    f.box(x+s*.409,y+.052,.163,.805,.151,.308,'light')
  }
  f.box(x-.538,y+1.917,-1.96,.348,.61,.416,0x8d8782)
  for(let i=0;i<5;i++)f.box(x-.49,y+1.76+.026*i,-1.747,.207,.013,.029,ink)
  for(let j=0;j<6;j++)f.box(x-.764,y+1.764+.086*j,-1.358,.113,.112,.183,[0x9d2d25,0x852157,0xc68930][j%3])
  sign(f,x,y)
  display(f,x,y)
  const deck=y+3.889
  f.box(x,deck+1.239,.086,1.353,2.529,.187,0x89887d)
  for(let j=-1;j<=1;j++)f.bar(x+j*.589,deck+1.131,.212,.069,2.313,.061,cream)
  for(const a of [1.217,1.899,2.278])f.bar(x,deck+a,.209,1.266,.074,.052,cream)
  glass(w,f,x,deck+.276,.233,1.176,1.973)
  ironBow(f,x,deck,.993,.712,marine,true)
  annaWire(f,[[x-1.846,y+5.271,.097],[x-1.36,y+4.731,.103],[x-.982,y+4.696,.114],[x+.97,y+4.635,.119],[x+1.63,y+4.292,.171]],.016,ink)
  f.finish()
}
