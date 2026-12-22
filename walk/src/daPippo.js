import * as T from 'three'
import {annaFrame} from './annaStreet.js'
import {glass,surface} from './storefront.js'
import {shopText,trim} from './melitaShops.js'

// W3 edge 0, from Old Bakery towards Strait. Node 5111037422 projects
// to u=24.212, between the door and window. Their spacing is a photo fit.
// Preserve bays 0–4, 7–8 and the second and higher floors in edges.js.
export const daPippoCuts=[[22.564,1.422,2.983,2.716],[25.982,1.741,1.958,2.593]]
const green=0x247440,leaf=0x195d37,dark=0x153c27,black=0x212123,red=0x762e27,
  white=0xeee7d7,ochre=0xbd8b4b,cane=0xd4a568,oiled=0x9e6638,steel=0x656661,
  brass=0xb18e57,stone='stone',sides=[-1,1],script='italic 1em Georgia'

function bottle(f,x,y,d,i){
  const c=[0x34452a,0x442826,0x38402c,0x262820][i%4]
  f.column(x,y+.11,d,.042,.044,.22,c,7)
  f.column(x,y+.238,d,.017,.042,.04,c,7)
  f.column(x,y+.292,d,.016,.017,.073,c,7)
  f.column(x,y+.326,d,.018,.018,.028,i%2?red:brass,7)
  f.column(x,y+.113,d,.045,.046,.114,[white,cane,red][i%3],7)
}
function room(f,x,y,b,d,h,entry){
  const z=.152-d
  f.box(x,y+.018,-d/2,b,.159,d+.034,'paving')
  f.bar(x,y+h-.053,-d/2,b,.103,d,white)
  f.box(x,y+h/2,z-.105,b,h,.129,'dark')
  f.bar(x,y+h-.142,-d/2,b,.083,d-.038,leaf)
  for(const s of sides){
    const u=x+s*(b/2-.027)
    f.bar(u,y+1.88,-d*.497,.043,.767,.501,oiled)
    f.bar(u-s*.031,y+1.88,-d*.497,.029,.679,.438,white)
    f.bar(u-s*.05,y+1.88,-d*.497,.023,.574,.368,s<0?0x456781:0xbb7952)
  }
  // Warm shelving behind the table and the glazed, bottle-lined opening.
  const rack=x+(entry?-.182:.056),width=entry?.94:1.422
  f.bar(rack,y+1.558,z,width,1.703,.116,0x38231b)
  for(let j=0;j<4;j++){
    const v=y+.746+j*.409,n=entry?7:10
    f.bar(rack,v,z+.11,width,.054,.259,0x754828)
    for(let i=0;i<n;i++)if(i!==j*3-2)bottle(f,rack+width*((i+.5)/n-.5),v+.027,z+.178,i+j)
  }
  trim(f,rack,y+1.558,z+.231,width,1.699,.059,0x744b32)
  if(entry){
    const t=-1.716
    // One green ladder-back chair and a checked tablecloth, visible
    // through the dark glass. Keep the centre of the view open.
    f.bar(x,y+.776,t,.926,.082,.843,white)
    f.bar(x,y+.647,t+.42,.945,.308,.032,0xb6c3a6)
    for(let k=-6;k<=6;k++)f.bar(x+k*.072,y+.645,t+.441,.036,.304,.013,0x658966)
    for(let k=0;k<4;k++)f.bar(x,y+.53+k*.071,t+.452,.939,.034,.011,0x6e8f70)
    for(const s of sides){
      f.bar(x+s*.342,y+.42,t-.256,.048,.704,.048,umber)
      f.bar(x-.288+s*.222,y+.637,t+.646,.046,1.155,.061,leaf)
      f.column(x+s*.198,y+.83,t+.044,.132,.102,.034,white,14)
    }
    for(let k=0;k<3;k++)f.bar(x-.288,y+.841+k*.153,t+.643,.451,.058,.037,green)
    f.bar(x-.288,y+.553,t+.534,.462,.058,.386,leaf)
    bottle(f,x+.27,y+.821,t-.251,0)
    f.column(x+.33,y+2.363,-1.563,.014,.016,.551,black,6)
    f.column(x+.33,y+2.126,-1.563,.042,.185,.133,brass,10)
    f.ball(x+.33,y+2.051,-1.563,.082,.082,.082,0xffe1a2)
  }
}
const umber=0x533523,inkGreen=0x19261d,pearl=0xe8e7dd
function shrub(f,x,d,h,clay){
  const y=f.w.ground(...f.at(x,d))
  f.column(x,y+.201,d,.222,.153,.43,clay,12)
  f.column(x,y+.399,d,.237,.233,.075,clay,12)
  f.column(x,y+.438,d,.207,.211,.011,umber,12)
  f.column(x,y+.404+h*.44,d,.017,.028,h*.91,umber,7)
  for(let j=0;j<24;j++){
    const a=2.4*j,k=(j+.5)/12-1,r=.231*Math.sqrt(1-k*k)
    f.ball(x+Math.cos(a)*r,y+h+.287+k*.233,d+Math.sin(a)*r,.1,.096,.084,
      [0x53673e,0x33462b,0x495b32,0x748054][j%4],5)
  }
}
function blade(f,x,y,z,b,h,c,legend){
  f.bar(x,y,z,.109,h,b,c)
  for(const s of sides){
    const turn=s*Math.PI/2,X=x+s*.059
    for(const [t,offset,w,H,color]of legend)shopText(f,X,y+offset,z,w,H,t,color,null,'bold 1em Arial',turn)
  }
}
function upper(f,x,y,index){
  const w=1.712
  f.box(x,y+1.428,.051,w+.324,2.971,.158,'light')
  f.bar(x,y+1.42,.146,w,2.741,.066,black)
  surface(f,['sw-priory',354,475,[97,153,135,177,135,299,96,293]],x,y+.151,.186,w,2.551)
  trim(f,x,y+1.43,.222,w,2.663,.066,white)
  f.bar(x,y+1.43,.221,.063,2.65,.047,index?white:0xc6c3b8)
  f.bar(x,y+1.994,.223,w,.052,.051,white)
  for(const s of sides)f.box(x+s*.973,y+.36,.246,.235,.806,.521,stone)
  for(let j=0;j<4;j++){
    const u=x+(j-1.5)*.406
    f.box(u,y+.35,.292,.172,.209,.187,'light')
    f.column(u,y+.51,.292,.164,.119,.245,'light',4)
    for(const v of [.133,.213,.652])f.box(u,y+v,.292,.264,.092,.255,'light')
  }
  f.box(x,y+.795,.225,2.178,.193,.576,'light')
  f.box(x,y+2.958,.124,2.195,.182,.292,stone)
}

export function daPippo(w,face,top){
  const f=annaFrame(w,face),[[x,b,d,h],[u,B,D,H]]=daPippoCuts
  const y=f.grade(x),v=f.grade(u),start=20.973,end=28.102,m=(start+end)/2
  for(const [l,r] of [[start,x-b/2],[x+b/2,u-B/2],[u+B/2,end]]){
    const n=Math.ceil((r-l)/.132),span=(r-l)/n
    f.box((l+r)/2,y+.378,.041,r-l,1.386,.141,'light')
    for(let j=0;j<n;j++)f.bar(l+(j+.5)*span,y+2.034,.061,span-.005,1.933,.107,
      [green,0x2c7944,0x29723e,0x267642][j%4])
  }
  for(const [i,[p,width,depth,height]] of daPippoCuts.entries()){
    const a=f.grade(p)
    room(f,p,a,width,depth,height,!i)
    for(const s of sides)f.bar(p+s*(width/2+.108),y+1.882,.107,.217,1.693,.166,ochre)
    f.bar(p,(a+height+y+3.041)/2,.112,width+.43,y+3.041-a-height,.19,ochre)
    f.bar(p,a+height+.059,.168,width+.189,.114,.128,cane)
    f.bar(p,a+height+.192,.206,.299,.423,.162,cane)
  }
  shopText(f,x,y+h+.2,.292,.195,.121,'136','#19503b')
  // The left-hand glazed leaf is closed across a view into the room.
  trim(f,x,y+1.387,-.174,b-.065,2.563,.089,inkGreen)
  glass(w,f,x,y+.128,-.174,b-.094,2.467)
  for(const s of sides){
    f.bar(x+s*(b/2-.077),y+1.34,-.464,.081,2.476,.804,leaf)
    f.bar(x+s*.572,y+1.327,-.087,.059,2.371,.052,inkGreen)
    for(const a of [.56,1.57,2.249])f.bar(x+s*.575,y+a,-.058,.111,.051,.063,green)
  }
  f.bar(x-.47,y+.996,-.051,.034,.254,.054,steel)
  f.bar(x+.028,y+2.11,-.074,.376,.211,.047,red)
  shopText(f,x+.028,y+2.11,-.047,.319,.178,'OPEN','#f5dfd5',null,'1em Georgia')
  f.box(u,v+.432,-.203,B,1.144,.679,'light')
  f.bar(u,v+.992,-.084,B,.086,.428,dark)
  trim(f,u,v+1.791,-.051,B-.065,1.559,.067,leaf)
  f.bar(u,v+1.817,-.024,B,.067,.063,leaf)
  f.bar(u+.057,v+1.823,-.026,.062,1.538,.071,leaf)
  glass(w,f,u,v+1.009,-.064,B-.061,1.533)
  for(let j=0;j<9;j++)bottle(f,u-.728+j*.172,v+1.027,-.217,j)

  // Enamel menu case, wine crate ends and the two narrow ledges.
  for(const [p,W] of [[24.221,1.493],[27.505,1.161]]){
    f.bar(p,y+1.571,.264,W,.081,.433,leaf)
    for(const s of sides)f.bar(p+s*W*.377,y+1.448,.217,.072,.303,.103,dark,-.015,-.765)
  }
  f.bar(23.88,y+1.98,.187,.557,.756,.096,steel)
  f.bar(23.88,y+1.98,.241,.429,.678,.021,white)
  shopText(f,23.88,y+2.241,.256,.318,.082,'Menu','#462d22',null,script)
  for(let j=0;j<11;j++)f.bar(23.88,y+2.159-j*.044,.257,.242+(j%3)*.039,.009,.009,umber)
  for(const [p,q,n] of [[21.261,2.193,1],[24.583,2.507,1],[27.477,2.164,2]]){
    for(let j=0;j<n*3;j++){
      const X=p+(j%n-(n-1)/2)*.597,Y=q+(Math.floor(j/n)-1)*.353
      f.bar(X,Y,.146,.585,.344,.047,[oiled,cane,0xb77c47][j%3])
      trim(f,X,Y,.172,.505,.273,.008,umber)
      f.solid(X,Y+.026,.179,new T.TorusGeometry(.061,.007,4,10),umber)
      f.bar(X,Y-.076,.182,.209,.016,.01,umber)
    }
  }
  f.bar(m,y+3.172,.083,end-start,.425,.219,ochre)
  const centre=24.107
  f.bar(centre,y+3.194,.258,4.985,.494,.167,oiled)
  for(const s of sides){
    f.solid(centre+s*2.488,y+3.194,.258,new T.CylinderGeometry(.247,.247,.161,20).rotateX(Math.PI/2),oiled)
    f.bar(centre+s*2.126,y+3.194,.418,.084,.078,.274,steel,0,.406)
    f.column(centre+s*2.126,y+3.116,.558,.042,.079,.182,steel,9,0,-.917)
    f.column(centre+s*2.126,y+3.058,.633,.063,.063,.015,0xffefbf,9,0,-.917)
  }
  shopText(f,centre,y+3.2,.352,3.978,.508,'Trattoria da Pippo','#382018',null,script)
  f.bar(26.72,y+3.191,.296,.437,.438,.155,0x202431)
  shopText(f,26.72,y+3.197,.38,.381,.162,'LAVAZZA')
  for(const [dy,t,r,col]of [[3.498,.11,.339,steel],[3.623,.157,.471,pearl],[3.744,.089,.521,white]])
    f.bar(m,y+dy,r/2,end-start+.09,t,r,col)
  for(const t of [4.561,6.816])f.bar(21.366,y+t,.611,.061,.051,1.184,black)
  blade(f,21.366,y+5.683,1.078,.449,2.368,dark,
    [...'DAPIPPO'].map((c,i)=>[c,.922-i*.308,.224,.334,'#dcddc2']))
  blade(f,24.923,y+5.158,.752,.947,.785,white,[
    ['THE',.24,.269,.119,'#514d4b'],['DOCUMENT',.092,.711,.125,'#514d4b'],
    ['COMPANY',-.066,.652,.138,'#514d4b'],['XEROX',-.249,.714,.232,'#a43430']])
  f.bar(24.923,y+5.158,.143,.067,.697,.28,white)
  const Y=Math.min(y+3.819,top-3.31)
  for(const [j,p] of [x,u].entries())upper(f,p,Y,j)
  f.box((start+end)/2,Y+.033,.163,end-start,.133,.351,'light')
  shrub(f,24.207,.429,.798,0x754838)
  shrub(f,25.052,.455,1.514,0xae6750)
  shrub(f,27.666,.418,.841,0x744936)
  f.finish()
}
