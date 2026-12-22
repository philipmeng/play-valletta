// South side of the stair, clockwise edges 3. Local U increases uphill.
// Photo order and the fit to the 2018 roof breaks are in ursula-west.md.
import * as T from 'three'
import {surface} from './storefront.js'
import {annaFrame,annaDoor,annaPipe,annaGrate,annaWire} from './annaStreet.js'
import {arc,crown} from './merchantsStone.js'
import {gallery,consoleStone} from './christopher.js'
import {casement,balcony} from './theatreStreet.js'

const high=551049888,middle=551049430,low=551049429
const pale='light',stone='stone',aged='dark',iron=0x292b2b
const pine=0x223d33,leaf=0x396455,cream=0xe2dbca
const navy=0x1b3352,blue=0x345c77,bark=0x4a4237,S=[-1,1]
const rows=new Map([
  [high,[[1.196,.867,.419,1.889,pine],[5.764,1.516,.867,3.636,pine,.79],
    [10.236,1.141,.553,2.8,pine],[13.984,1.44,.468,2.99,0x565654,.412],
    [20.893,1.193,.546,2.703,cream],[25.693,1.236,.476,2.666,bark],
    [29.893,1.143,.458,2.758,pine,.381]]],
  [middle,[[1.834,1.13,.481,2.914,navy],[5.114,1.37,.592,3.002,navy],
    [8.539,1.184,.493,2.743,navy]]],
  [low,[[1.922,1.23,.412,2.684,blue],[5.315,1.922,.826,3.359,navy,.764],
    [8.684,1.16,.466,2.665,blue]]]
])
for(const [id,row]of rows)rows.set(id,row.map(([centre,width,depth,height,colour,rise=0])=>
  ({centre,width,depth,height,colour,rise})))
export function ursulaWestCuts(id,edge){
  if(edge===3)return rows.get(id)?.map(({centre,width,depth,height})=>({centre,width,depth,height}))
}
const photo=quad=>['uw-green',960,1285,quad]
const bars=photo([537,716,636,703,655,1121,510,1105])
const plate=[photo([348,895,368,892,368,910,348,913]),photo([741,868,763,865,763,883,741,886])]
const glazing=photo([525,131,646,87,652,397,522,450])
const lattice=photo([728,689,870,672,882,764,742,775])
const frameColour=0x395347
// Alternating shallow concavities in the fascia run continuously around
// the belly of the oriel. The five panes above follow the chords.
const profile=u=>.895-.07*Math.cos(2*Math.PI*u)+.13*Math.cos(4*Math.PI*u)
function moulding(f,x,y,b,h,extra,material){
  const form=new T.Shape()
  form.moveTo(-b/2,0)
  for(let k=0;k<=48;k++){
    const u=k/48
    form.lineTo((u-.5)*b,-(profile(u)+extra))
  }
  form.lineTo(b/2,0);form.closePath()
  const g=new T.ExtrudeGeometry(form,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2)
  f.solid(x,y,0,g,material)
}
function oriel(f,x,y){
  const b=3.765,h=3.115
  for(const [dy,height,push,mat]of [[-.245,.184,.057,aged],[-.061,.076,.103,stone],[.015,.914,-.02,pine],
    [.923,.124,.047,leaf],[h-.194,.123,.087,pine],[h-.071,.1,.153,leaf],[h+.029,.057,.19,aged]]){
    moulding(f,x,y+dy,b,height,push,mat)
  }
  const apron=photo([226,492,473,441,474,557,221,616])
  surface(f,apron,x,y+.034,.015,b,.874,(t)=>profile(t))
  // The timber frame has splayed end lights and narrow glazed returns.
  const at=t=>x+b*(t-.5)
  const proofs=[[237,371,278,343,277,464,237,482],[304,350,355,326,355,439,304,455],[383,310,451,301,452,419,381,429]]
  for(let j=0;j<5;j++){
    const l=j/5,r=(j+1)/5,d1=profile(l),d2=profile(r)
    const pa=f.at(at(l),d1),pb=f.at(at(r),d2)
    const L=Math.hypot(pb[0]-pa[0],pb[1]-pa[1]),a=-Math.atan2(d2-d1,b/5)
    const u=at((j+.5)/5),D=(d1+d2)*.5
    const face={solid:(v,Y,z,g,m)=>f.solid(u,Y,D,g.translate(v,0,z).rotateY(a),m)}
    const panel=(Y,z,W,H,t,c)=>{
      const g=new T.BoxGeometry(W,H,t).translate(0,0,z).rotateY(a)
      f.solid(u,Y,D,g,c)
    }
    panel(y+1.936,-.043,L,1.965,.086,0x283638)
    surface(face,photo(proofs[j%3]),0,y+1.059,.011,L-.035,1.813)
    panel(y+1.925,.041,L,.042,.044,leaf)
    f.box(at(l),y+1.52,d1+.013,.079,2.961,.103,frameColour)
    f.box(at(l),y+.471,d1+.014,.098,.842,.114,leaf)
  }
  for(const s of S){
    const u=x+s*b/2,d=profile(0)
    f.box(u,y+1.537,d/2,.085,2.957,d,pine)
    f.box(u+s*.049,y+1.969,d/2,.038,1.753,d-.167,0x586362)
    f.box(u,y+1.934,d/2,.153,.043,d,leaf)
    f.box(u,y+1.54,d,.067,2.953,.081,pine)
  }
  for(const a of [-1.392,0,1.392])consoleStone(f,x+a,y-.189,profile(a/b+.5)+.126)
  for(let i=0;i<8;i++)f.ball(x-.8+i*.187,y+h+.095,.872,.129,.072+(i%3)*.028,.093,
    [0x607443,0x84984a,0x4f682e][i%3],6)
}
function barred(f,x,y){
  const b=1.167,h=2.194,green=0x385b52
  f.box(x,y+h/2,.021,b+.237,h+.169,.064,aged)
  surface(f,bars,x,y,.071,b,h)
  for(let j=0;j<=6;j++){
    const u=x+b*(j/6-.5)
    f.bar(u,y+h/2,.194,.03,h,.033,green,0,-.089)
    f.bar(u,y+.039,.169,.03,.029,.243,green)
  }
  for(let j=0;j<=12;j++)f.bar(x,y+j*h/12,.297-j*.0164,b+.093,.024,.029,green)
  f.box(x,y-.039,.106,b+.203,.099,.213,stone)
}
function oldHouse(f,top){
  const x=5.764,g=f.grade(x),w=f.w,y=g+4.829
  const {box}=f
  for(const [i,j]of [[0,1],[1,2]]){
    const c=rows.get(high)[j],h=f.grade(c.centre)
    const a=c.centre-c.width*.5+.013
    const gg=new T.PlaneGeometry(.171,.111).rotateY(Math.PI*.5)
    const uv=gg.attributes.uv,[key,W,H,q]=plate[i]
    for(let k=0;k<4;k++)uv.setXY(k,q[[0,2,6,4][k]]/W,1-q[[1,3,7,5][k]]/H)
    f.solid(a,h+1.641,-.234,gg,key)
  }
  surface(f,lattice,10.236,f.grade(10.236)+2.206,-.325,1.13,.493)
  const spring=g+2.846
  arc(f,x,spring,.117,1.534,.804,.232,.251,aged)
  arc(f,x,spring,.183,1.878,.981,.063,.122,stone)
  for(const s of S){
    const a=x+s*.932
    box(a,g+1.418,.143,.285,2.841,.293,aged)
    for(const [v,b,h]of [[.172,.44,.304],[.374,.398,.099],[2.73,.411,.128],[2.812,.458,.072]]){
      box(a,g+v,.174,b,h,.33,stone)
    }
    const u=x+s*2.679
    barred(f,u,g+1.063)
    annaGrate(f,u,g-.064,.968,.546)
    surface(f,glazing,u,y+.1,.084,1.396,2.678)
    for(const sign of S)box(u+sign*.748,y+1.449,.096,.093,2.811,.134,leaf)
    box(u,y+.015,.101,1.674,.145,.24,aged)
    box(u,y+2.875,.094,1.676,.115,.186,stone)
    casement(w,f,u,top-4.158,1.336,2.415,bark)
    box(u,top-1.418,.195,1.862,.155,.385,stone)
    for(const sign of S)box(u+sign*.619,top-1.612,.185,.184,.254,.314,aged)
  }
  for(const v of [y-.392,top-4.54])box(x,v,.109,10.98,.157,.191,stone)
  oriel(f,x,y)
  gallery(w,f,x,top-4.834,3.584,3.039,0x554e3d,4,.945)
  annaWire(f,[[.06,y-.465,.169],[2.66,y-.312,.169],[5.886,y-.455,.495],[8.747,y-.522,.194],[11.168,y-.457,.091]],.023,0x4a4035)
  box(9.519,y+.508,.153,.46,.439,.252,0xb6aa8e)
  box(9.6,y+2.2,.049,.595,.916,.134,aged)
  box(9.6,y+2.21,.123,.429,.682,.073,0x666961)
  annaPipe(f,11.073,f.grade(11.073),top-f.grade(11.073)-.418)
}

// Uphill of the two legible number tiles the views only show the ends
// of the projecting cases and a short iron rail. Keep the openings plain.
function melita(f,top){
  const {w,box}=f
  const bands=[[11.334,18.069,13.984,0x4d625d],[18.069,23.817,20.893,cream],[23.817,f.L,27.618,0xbbbbb0]]
  for(const [a,b,x,c]of bands){
    const g=f.grade(x),v=g+3.923,step=(top-v-.753)/2
    box((a+b)/2,v-.365,.079,b-a,.126,.169,pale)
    annaPipe(f,a+.166,f.grade(a),top-f.grade(a)-.379,0x7b6651)
    if(x<18)annaGrate(f,16.616,g+1.152,1.015,1.431)
    if(x>23)annaGrate(f,27.607,g+1.153,.877,1.195)
    for(let level=0;level<2;level++){
      const y=v+step*level
      if((x<18&&level===0)||(x>23&&level===1)){
        gallery(w,f,x,y,2.883,Math.min(2.717,step-.439),c,4,.871)
      }else{
        casement(w,f,x,y+.028,1.251,2.199,c)
        balcony(f,x,y,2.186,.713,iron)
      }
      if(b-a>6.5){
        const u=x<18?16.635:25.129
        casement(w,f,u,y+.489,.931,1.539,c,'blind')
      }
    }
  }
}
function blues(f,id,top){
  const {w,box}=f,m=id===middle,axes=m?[1.884,5.126,8.451]:[1.844,5.278,8.673]
  const first=f.grade(axes[1])+4.487,step=(top-first-.83)/3
  for(const s of S){
    const u=axes[1]+s*1.631
    annaGrate(f,u,f.grade(u)+.976,.636,1.731)
  }
  for(let level=0;level<3;level++){
    const y=first+level*step,big=!m&&level===0
    box(f.L*.5,y-.333,.093,f.L-.01,.123,.198,pale)
    if(big){
      gallery(w,f,axes[1],y,8.813,2.768,navy,12,.972)
      for(let j=-1;j<=1;j++)f.column(axes[1]+j*2.818,y-.305,.768,.077,.077,.022,cream)
      continue
    }
    if(m&&level===1){
      for(const x of axes)casement(w,f,x,y+.015,1.309,2.387,cream)
      balcony(f,axes[1],y,8.485,.933,iron)
      for(const x of axes){
        const cx=x-.31
        f.box(cx,y+1.239,1.067,.037,.392,.037,iron)
        f.box(cx,y+1.448,.683,.038,.033,.819,iron)
      }
      continue
    }
    for(let j=0;j<3;j++){
      const x=axes[j]
      if((j===1&&m&&level===0)||(j!==1&&!m&&level===2)){
        gallery(w,f,x,y,2.91,2.752,m?0x213a66:blue,4,.849)
      }else{
        casement(w,f,x,y+.158,1.293,2.038,m?navy:blue)
        if(level===2){
          box(x,y+2.457,.156,1.758,.127,.344,pale)
          for(const s of S)box(x+s*.542,y+2.292,.149,.174,.213,.254,stone)
        }
      }
    }
  }
  annaPipe(f,.218,f.grade(.218),top-f.grade(.218)-.456)
}
export function ursulaWest(w,face,id,edge,top){
  if(edge!==3||!rows.has(id))return false
  const f=annaFrame(w,face)
  for(const q of rows.get(id))annaDoor(f,q,q.colour,q.rise)
  crown(f,0,f.L,top,.366)
  if(id===high){oldHouse(f,top);melita(f,top)}
  else blues(f,id,top)
  f.finish()
  return true
}
