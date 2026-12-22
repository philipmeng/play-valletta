// Mattia Preti Square. The numbers here are metres along the clockwise
// public edges, including the small chamfer and the offset on West Street.
// The correspondence between the four blocks and their OSM IDs is important:
// 1575025033 is a house-number interpolation way, not another footprint.
import * as T from 'three'
const I=1575025035,II=1575025032,III=1575025034,IV=21868422
const roofs=new Map([[I,-10.39],[II,-8.79],[III,-10.85],[IV,-8.99]])
export function mandraggRoof(w,id){return roofs.get(id)}

// Full-height setbacks accommodate the matching stepped terraces under the
// two triple-light bays. The first and last few centimetres are solid returns.
const cuts=new Map()
function portals(id,edge,entries){
  cuts.set(id+'-'+edge,entries.map(([centre,width=1.34,depth=.385,height=2.54])=>
    ({centre,width,depth,height})))
}
portals(I,0,[[7.6],[26.3],[43.8]])
portals(I,1,[[3.36,2.06],[6.98,2.13],[10.6,2.14],[14.22,2.13],[17.84,2.15],[21.46,1.8,.154]])
portals(I,2,[[6.203,11.94,3.21,26]])
portals(I,4,[[12.2,1.66],[33.45,1.66]])
portals(I,5,[[16.04]])
portals(II,0,[[12.12],[34.93],[54.72]])
portals(II,1,[[10.18,1.65]])
portals(II,2,[[3.33],[7.76],[12.19],[16.62],[21.05],[25.48],[29.91],[34.34],[38.77],[43.2],[47.63],[52.06],[56.49],[64.96,11.94,3.21,26]])
portals(II,3,[[2.99,2.02,.17],[6.83,2.1],[10.67,2.18],[14.51,2.13],[18.35,2.13],[22.19,2.12]])
portals(III,0,[[6.88],[12.85],[18.82],[24.79],[30.76],[36.73],[42.7],[48.67]])
portals(III,1,[[5.25,1.61],[17.86,1.59],[30.74,1.61]])
portals(III,2,[[5.68,1.7],[16.65],[19.31],[22.19],[25.08],[27.83],[29.89],[32.31],[34.54],[36.69],[39.47],[42.43]])
portals(III,4,[[8.32,1.47],[23.5,1.47]])
portals(IV,0,[[5.3,1.43],[10.98,3.11,.57,2.77],[14.58],[19.94],[27.82,1.48]])
portals(IV,1,[[5.51],[8.72],[11.41],[19.14,1.13]])
portals(IV,2,[[1.75,1.22]])
portals(IV,3,[[2.38],[9.89],[12.12],[14.17],[22.59],[25.2],[27.42]])
portals(IV,4,Array.from({length:8},(_,i)=>[1.53+i*4.327]))
portals(IV,5,[[4.09],[8.41],[14.23],[18.13],[22.02],[25.92],[29.81],[33.7],[37.6],[41.49],[45.39],[49.28],[53.18]])
export function mandraggCuts(id,edge){return cuts.get(id+'-'+edge)}

const iron=0x394041,deep=0x1c2528,ivory=0xe7ddc4,beige=0xc4b293,sand=0xd7c5a1
const glass=[0x445259,0x566267,0x384348,0x39474b,0x333737,0x666d6b]
const sides=[-1,1],pace=3.162
const elevations=new Map([
  [I,[16,6,0,1,13,7]],[II,[18,7,16,7]],
  [III,[14,9,14,2,8]],[IV,[9,5,1,9,9,15]]
])
function sash(f,x,floor,d,b,tall,seed,frame=ivory){
  const h=tall?2.245:1.671,y=floor+(tall?.036:.799),p=f.p
  p(x,y+h*.5,d+.022,b+.115,h+.108,.048,deep)
  p(x,y+h*.5,d+.054,b-.05,h-.054,.027,glass[seed%6])
  for(const s of sides)p(x+s*(b-.04)*.5,y+h*.5,d+.082,.071,h,.072,frame)
  p(x,y+h-.031,d+.079,b,.075,.071,frame)
  p(x,y+.019,d+.092,b+.17,.068,.183,tall?beige:ivory)
  p(x,y+h*.48,d+.081,.053,h*.95,.042,frame,true)
  p(x,y+h-.409,d+.083,b,.043,.048,frame,true)
  if(seed%9===1||seed%13===9){
    const span=(seed%3===0?.78:.36)*h
    p(x,y+h-.048-span/2,d+.096,b-.113,span,.026,seed%4===0?0xa89e87:0xd1cebf,true)
  }
}
function balcony(f,x,y,b,d,seed){
  const p=f.p,projection=d+.012
  p(x,y-.085,projection*.5,b+.05,.186,projection,0xd5cabc)
  p(x,y-.133,d-.008,b+.091,.068,.082,ivory)
  p(x,y+.943,d-.04,b,.054,.049,iron)
  p(x,y+.138,d-.04,b,.036,.034,iron)
  for(const s of sides){
    const edge=x+s*(b/2-.025)
    p(edge,y+.478,d-.04,.054,.96,.052,iron)
    p(edge,y+.941,(d+.04)*.5,.045,.053,d-.127,iron)
    for(let q=.21;q<d-.1;q+=.185)p(edge,y+.448,q,.022,.899,.024,iron,true)
  }
  const n=Math.round(b/.164)
  for(let j=1;j<n;j++)p(x-b/2+j*b/n,y+.485,d-.039,.024,.872,.024,iron,true)
  if(seed%7===4){
    const xv=x+b*.159
    p(xv,y+.721,d-.015,.696,.497,.037,[0x576c7a,0xccb9a0,0xa96158,0xd0d9d5][seed%4],true)
    p(xv,y+.961,d-.066,.691,.057,.153,0xdacfc1,true)
  }
}

// The front of the two end bays is below roof level. A bank of three narrow
// lights stands at the back and a single staircase rises towards the lane.
function stairEnd(f,cut,sign,top){
  const {centre:x,width:b,depth:t}=cut,g=f.grade(x),p=f.p,back=-t+.038
  const floor=top-.93-pace*4,deck=Math.min(g+3.45,floor+.12)
  // The outer solid wall falls away with the stair. The open treads stay
  // entirely within the perimeter of the lot.
  const at=a=>x+sign*(a-b/2),run=5.22,flat=b-run,base=g-1.2
  f.box(x,(base+deck)*.5,-(t+1.38)/2,b,deck-base,t-1.38,'stone')
  f.box(at(flat/2),(base+deck+.87)*.5,-.687,flat,deck+.87-base,1.398,'stone')
  p(at(flat/2),deck+.91,.004,flat,.102,.263,0xe6dfcd)
  const n=19
  for(let j=0;j<n;j++){
    const u=flat+(j+.5)*run/n,h=deck-(deck-g)*(j+1)/n
    f.box(at(u),(h+base)/2,-.729,run/n+.003,h-base,1.327,'light')
    p(at(u),h,-.726,run/n+.019,.056,1.316,beige)
  }
  const h=deck-g,angle=-sign*Math.atan2(h,run)
  f.box(at(flat+run*.5),g+h*.5+.316,-.046,Math.hypot(h,run),1.08,.173,'stone',angle)
  p(at(flat+run*.5),g+h*.5+.92,-.041,Math.hypot(h,run)+.055,.085,.186,0x936851,false,angle)
  for(const u of [1.42,3.44,5.54]){
    p(at(u),g+1.526,.039,.426,.71,.061,0x514c42)
    for(let a=0;a<4;a++)p(at(u),g+1.28+a*.154,.077,.438,.044,.048,beige,true)
  }
  const axis=at(6.33)
  const field=top-deck-1.068
  let col=x-b/2
  for(let j=-1;j<=1;j++){
    const cx=axis+j*1.837,bw=j===0?1.276:.983
    const l=cx-bw*.5
    f.box((col+l)/2,deck+field*.5,back+.18,l-col,field,.423,'light')
    col=cx+bw*.5
    p(cx,deck+.5*field,back+.021,bw,field,.079,0xa38d7d)
    for(let k=0;k<4;k++)sash(f,cx,floor+k*pace-.217,back+.063,bw-.092,false,15+j+3*k,0x9b9da0)
  }
  f.box((col+x+b/2)*.5,deck+field/2,back+.18,x+b/2-col,field,.423,'light')
  f.box(x,top-.535,back+.18,b,1.07,.423,'light')
  p(x,top-.046,back+.225,b,.107,.476,ivory)
}
// The intervals between Preti's bust and the roof in October 2023 show
// two closed corner projections per alternate storey and a white ribbon
// between them, replacing the open steel railings visible in 2016.
function squareOriel(f,x,y,b,seed){
  const p=f.p,aluminium=0x332e2e,depth=.907
  p(x,y-.099,.477,b+.08,.226,.957,0xf2eee7)
  p(x,y+1.285,.51,b,2.572,.857,aluminium)
  p(x,y+.427,depth+.043,b-.106,.776,.035,0x625a56)
  p(x,y+1.526,depth+.041,b-.113,1.326,.038,[0x718189,0x84929a,0x5b707f][seed%3])
  p(x,y+2.361,depth+.041,b-.095,.271,.039,0x9eaaa9)
  for(const s of sides){
    p(x+s*b/6,y+1.279,depth+.068,.052,2.535,.04,aluminium)
    const u=x+s*(b/2+.01)
    p(u,y+1.524,.508,.03,1.325,.696,0x7b8281)
    p(u,y+2.362,.508,.03,.264,.696,0x9f9b8d)
    for(let j=0;j<9;j++)p(u,y+.121+j*.074,.508,.036,.026,.667,0x655f59,true)
  }
  p(x,y+2.615,.49,b+.175,.092,1.037,0xd8d4c8)
}
function squareReturn(f,top,flip){
  const p=f.p,first=top-.93-pace*4,at=u=>flip?f.L-u:u
  const far=f.L-2.97,near=5.038
  const terrace=first+.21
  f.box(f.L/2,terrace+.197,.108,f.L,.853,.159,'stone')
  p(f.L/2,terrace+.669,.155,f.L,.093,.264,ivory)
  for(let j=0;j<4;j++){
    const y=first+j*pace,project=j%2===1
    let a=project?near+1.605:near-1.365,b=project?far-1.605:far+1.365
    if(project){
      squareOriel(f,at(near),y,2.993,j)
      squareOriel(f,at(far),y,2.993,j+1)
    }
    if(j>0){
      p(at((a+b)/2),y+1.522,.074,b-a,1.843,.077,0xe3e4dc)
      for(let q=1;q<8;q++)p(at((a+b)/2),y+.6+q*.231,.119,b-a,.012,.015,0xacac9f,true)
    }
    const n=project?4:6
    for(let q=0;q<n;q++)sash(f,at(a+.973+(b-a-1.946)*q/(n-1)),y-.099,.125,1.068,false,2+j+q,0x4e575c)
  }
}
function entrance(f,cut,j,cafe){
  const {centre:x,width:b,depth:d,height:h}=cut,y=f.grade(x),p=f.p,back=-d+.046
  const frame=cafe?0x172438:[0x4e605b,0x515b5e,0x6c665b,0x797565,0x566468][j%5]
  p(x,y+h/2,back,b,h,.067,deep)
  const n=cafe?3:2,w=(b-.119)/n
  for(let i=0;i<n;i++){
    const u=x+(i-(n-1)/2)*w
    p(u,y+h*.455,back+.073,w-.027,h*.844,.053,frame)
    p(u,y+h*.577,back+.108,w-.103,h*.49,.021,cafe?0x52473b:0x263335)
    p(u,y+h*.196,back+.111,w-.121,h*.212,.032,cafe?0x453831:0x697270,true)
    p(u+((i%2)?-1:1)*(w*.5-.1),y+1.07,back+.152,.027,cafe?.588:.196,.05,0xb6ac96,true)
  }
  p(x,y+h-.135,back+.102,b-.113,.206,.053,0x414c4b)
  for(const s of sides){
    p(x+s*(b-.043)/2,y+h*.5,back+.073,.083,h,.12,frame)
    f.box(x+s*(b+.129)/2,y+h*.5,.068,.132,h,.122,'light')
  }
  p(x,y+h+.073,.082,b+.271,.142,.149,ivory)
  p(x,y+.043,(.167-d)/2,b+.058,.128,d+.167,beige)
  if(!cafe)return
  const sheet=document.createElement('canvas')
  sheet.width=512;sheet.height=80
  const ctx=sheet.getContext('2d')
  ctx.fillStyle='#17263d';ctx.fillRect(0,0,512,80)
  ctx.fillStyle='#dec290';ctx.font='bold 53px Georgia,serif';ctx.textAlign='left'
  ctx.fillText('Da Mattia',14,55,257)
  ctx.fillStyle='#efe6d1';ctx.font='19px Arial,sans-serif'
  ctx.fillText('Ristorante e Pizzeria',282,62,215)
  const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace
  const material=new T.MeshStandardMaterial({map,roughness:.84})
  material.name='Mattia Preti Square 1'
  p(x,y+h+.253,.174,b+.362,.53,.202,frame)
  f.solid(x,y+h+.251,.277,new T.PlaneGeometry(b+.276,.506),material)
  for(const sign of sides){
    p(x+sign*(b+.176)/2,y+h*.5,.143,.219,h,.156,frame)
    p(x+sign*(b+.176)/2,y+h*.49,.224,.127,h-.538,.068,0x263950)
    p(x,y+h+.254+sign*.26,.222,b+.424,.066,.177,frame)
  }
  f.column(x+b/2+.373,y+h/2,.119,.158,.179,h,'light',16)
  p(x+b/2+.373,y+h-.037,.159,.475,.186,.438,ivory)
  p(x,y+h+.704,.219,b+.976,.226,.467,ivory)
  const blade=document.createElement('canvas')
  blade.width=blade.height=256
  const t=blade.getContext('2d')
  t.fillStyle='#17263d';t.fillRect(0,0,256,256);t.strokeStyle='#c09961';t.lineWidth=6
  t.beginPath();t.arc(128,128,102,0,Math.PI*2);t.stroke()
  t.translate(128,128);t.rotate(.338);t.fillRect(-118,-28,236,56)
  t.fillStyle='#f0d4a0';t.textAlign='center';t.font='bold 43px Georgia,serif';t.fillText('Da Mattia',0,15,218)
  const faceMap=new T.CanvasTexture(blade);faceMap.colorSpace=T.SRGBColorSpace
  const logo=new T.MeshStandardMaterial({map:faceMap,roughness:.84})
  const pole=x-b/2-.428
  p(pole,y+2.398,.531,.103,.683,.683,frame)
  p(pole,y+2.686,.229,.075,.074,.439,iron)
  for(const sign of sides)f.solid(pole+sign*.054,y+2.398,.531,
    new T.PlaneGeometry(.653,.653).rotateY(sign*Math.PI/2),logo)
}

// Full-width open walkways, grouped in four stacked floors. The solid
// staircase bays at the ends separate the runs on the two sides of the square.
function longGallery(f,top,left,right){
  const p=f.p,b=right-left,x=(right+left)/2,first=top-.93-pace*4
  f.box(x,first+pace*2,.064,b,pace*4,.079,'light')
  const count=Math.max(3,Math.round((b-.8)/3.33))
  for(let k=0;k<4;k++){
    const floor=first+pace*k
    p(x,floor+pace*.5,.118,b-.193,pace-.065,.043,0xd9d4c8)
    for(let j=0;j<count;j++){
      const cx=left+(j+.5)*b/count
      sash(f,cx,floor,.16,1.136,j%3!==1,j+13*k,0xd8dbd5)
    }
    balcony(f,x,floor,b,1.215,k+3)
  }
  p(x,top-.893,.619,b+.142,.193,1.283,ivory)
  for(const s of sides){
    const u=x+s*(b/2+1.13),h=pace*4-.88
    p(u,first+h/2+.48,.081,.946,h,.124,0x736b59)
    p(u,first+h/2+.48,.154,.683,h-.226,.036,0x536262)
    for(let j=1;j<15;j++)p(u,first+.55+j*(h-.21)/15,.18,.689,.046,.044,beige,true)
    p(u,first+h/2+.48,.192,.051,h-.209,.061,beige,true)
    p(u,first+h+.52,.157,1.28,.14,.299,ivory)
    for(const sign of sides)p(u+sign*.584,first+h*.5+.47,.136,.129,h+.107,.221,ivory)
  }
}
function shellFinish(f,top,holes,grade){
  const p=f.p,lo=Math.min(...grade)-.65
  // One limestone elevation, with the entrances left open to the recessed
  // double leaves. Split the stringcourse at the tall square-end terraces.
  function panel(l,r,start,trim){
    if(r-l<.005||top<=start)return
    const u=(l+r)/2
    f.box(u,(start+top)/2,.032,r-l,top-start,.033,'light')
    if(trim){
      p(u,top-.864,.074,r-l,.079,.107,beige)
      p(u,top-.754,.087,r-l,.123,.143,ivory)
      p(u,top-.067,.095,r-l,.131,.206,0xd3c5a8)
    }
  }
  let a=0
  for(const {centre:u,width:b,height:h}of holes){
    panel(a,u-b/2,lo,true)
    panel(u-b/2,u+b/2,f.grade(u)+h,true)
    a=u+b/2
  }
  panel(a,f.L,lo,true)
}
function lobby(f,at,top){
  const p=f.p,low=top-pace*4-.571
  p(at,low+6.088,.089,1.271,12.176,.074,0xb0a78f)
  for(let j=0;j<4;j++){
    const y=low+.245+j*pace
    p(at,y+1.132,.141,.915,2.27,.061,0x576263)
    p(at,y+1.132,.18,.046,2.27,.073,ivory)
    for(const s of [-1,0,1])p(at,y+1.132+s*.556,.176,.915,.045,.071,ivory,true)
    p(at,y-.064,.171,1.092,.112,.219,sand)
  }
}
function bayPattern(id,e,j,n){
  const near=j===0||j===n-1
  if(id===I&&e===4)return j===0||j===5||j===10
  if(id===II&&e===2)return j===n-1||j===n-6||j===n-11
  if((id===I&&e===1)||(id===II&&e===3))return near||j===Math.floor(n/2)
  if(e===0&&id===II)return j%5===1||j%5===4
  if(e===2&&id===III)return j===1||j===5||j===8||j===12
  if(e===5&&id===IV)return j%4===1
  if(id===IV&&(e===1||e===3))return j%4===1
  return (j+e)%4===0&&n>2
}
export function mandragg(w,face,id,edge,bays,piece){
  const top=mandraggRoof(w,id)
  if(top==null)return false
  for(const bay of bays)bay.roof=top
  const f={...face,p:(u,y,d,b,h,t,c,fine=false,tilt=0)=>piece?
    piece(face,u,y,d,b,h,t,c,fine,tilt):face.box(u,y,d,b,h,t,c,tilt)}
  const p=f.p,holes=mandraggCuts(id,edge)??[],first=top-.93-pace*4
  shellFinish(f,top,holes,[f.grade(0),f.grade(f.L),...bays.map(b=>b.ground)])
  let width=f.L
  for(const [j,c]of holes.entries()){
    if(c.height>20){
      stairEnd(f,c,id===I?1:-1,top)
      width=id===I?0:c.centre-c.width/2-.15
    }else entrance(f,c,j+edge*3,id===IV&&edge===0&&j===1)
  }
  if(!width)return true
  if((id===I&&edge===1)||(id===II&&edge===3)){
    squareReturn(f,top,id===I)
    return true
  }
  const fullRun=(id===III&&edge===1)||(id===IV&&edge===0)
  const left=7.499,right=width-7.499
  if(fullRun)longGallery(f,top,left,right)
  let n=elevations.get(id)[edge]
  if(id===II&&edge===2)n=15
  const step=width/n
  for(let j=0;j<n;j++){
    const x=step*(j+.5),g=f.grade(x),seed=(id%13)+7*edge+5*j
    const isStack=bayPattern(id,edge,j,n)
    const room=holes.every(c=>Math.abs(c.centre-x)>c.width/2+.933)
    if(room){
      const sill=g+.758,base=1.475
      const b=Math.min(1.33,step*.46)
      sash(f,x,g-.041,.055,b,false,seed)
      if((j+id)%3===1){
        for(let a=-3;a<=3;a++)p(x+a*b/7,sill+base*.52,.198,.025,base+.128,.031,iron,true)
        for(let a=0;a<2;a++)p(x,sill+.377+a*.773,.202,b+.052,.039,.035,iron,true)
      }
    }
    if(fullRun&&x>left-2.011&&x<right+2.011)continue
    if(!fullRun&&n>7&&j===Math.floor(n/2)&&first>g+2.316&&!isStack){
      lobby(f,x,top);continue
    }
    const b=Math.min(1.326,step*.477)
    for(let k=0;k<4;k++){
      const y=first+k*pace
      if(y-g<1.999)continue
      const open=isStack&&(y-g>2.95)&&(!fullRun||k>0)
      if(open){
        p(x,y+1.182,.067,b+.516,2.661,.046,0xddd4bd)
        balcony(f,x,y,Math.min(2.184,step-.453),.887,seed+k)
      }
      sash(f,x,y,.093,b,open,seed+k*5,0xe2e1d6)
    }
  }
  return true
}
