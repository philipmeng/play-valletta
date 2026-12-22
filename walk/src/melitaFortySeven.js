import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {glass,surface} from './storefront.js'
import {arc} from './merchantsStone.js'
import {trim,shopText,shutters,ironRail} from './melitaShops.js'

// 730430040, edge 8. The three stacks run downhill from the Franciscans.
// Each sawcut passes the upper windows too. Smaller apertures are closed
// in with solid stone reveals rather than a dark rectangle on the surface.
export const melitaFortySevenCuts=[
  [2.962,2.095,1.907,19.78],
  [6.419,2.274,1.216,20.74],
  [9.922,3.222,1.687,19.7]
]
const [chemist,house,corner]=melitaFortySevenCuts
const S=[-1,1],pi=Math.PI,stone='stone',pale='light',old='dark',iron=0x282a26,
  bone=0xe7d4a7,white=0xede1c4,green=0x1d4139,pine=0x132f2b,leaf=0x426650,brass=0x9b7d4b,
  ebony=0x1b1f20,oak=0x583126,night=0x24292d,slate=0x4a555e
const pane=(q)=>['msh-tiffany',1267,1900,q]
const panes=[pane([395,835,409,825,409,879,395,889]),pane([693,654,728,651,730,715,690,718]),
  pane([836,669,860,674,863,737,842,731]),pane([177,1031,186,1023,186,1068,177,1077])]
function between(f,x,y0,y1,b,d,c=stone){
  if(y1>y0)f.box(x,(y0+y1)/2,-d/2,b,y1-y0,d,c)
}
// Fill the spandrels of an elliptical head to full reveal depth.
function opening(f,[x,b,d],base,h,width,rise=0){
  const y=base+h-rise
  if(width<b)for(const s of S)between(f,x+s*(width+b)/4,base,base+h,(b-width)/2,d)
  if(!rise)return
  const q=new T.Shape()
  q.moveTo(-width/2,rise+.014)
  for(let k=0;k<=22;k++){
    const a=pi*k/22
    q.lineTo(-width/2*Math.cos(a),rise*Math.sin(a))
  }
  q.lineTo(width/2,rise+.014)
  q.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:false}),pale)
}
function hood(f,x,y,w){
  for(const [dy,t,b,d,c]of [[0,.111,.08,.188,stone],[.1,.096,.19,.267,pale],[.193,.103,.327,.359,old],[.261,.048,.353,.369,pale]])
    f.box(x,y+dy,d*.44,w+b,t,d,c)
}
function sash(f,x,y,z,b,h,c,n=2,rise=0,lights=2){
  const t=h-rise
  f.bar(x,y+h*.5,z-.077,b+.015,h,.07,night)
  for(let i=0;i<n;i++){
    const u=x+((i+.5)/n-.5)*b
    surface(f,panes[i%4],u,y,z-.033,b/n,t)
    trim(f,u,y+t/2,z+.003,b/n-.043,t-.072,.066,c,.09)
    for(let j=1;j<lights;j++)f.bar(u,y+t*j/lights,z+.015,b/n,.037,.049,c)
  }
  glass(f.w,f,x,y,z-.018,b,t)
  if(rise){
    arc(f,x,y+t,z,b-.111,rise-.067,.076,.084,c)
    f.bar(x,y+t,z,b,.09,.085,c)
    for(const a of [pi*.214,pi*.5,pi*.786]){
      const w=b*.49*Math.cos(a),v=rise*.948*Math.sin(a)
      f.bar(x+w/2,y+t+v/2,z,.029,Math.hypot(w,v),.042,c,-Math.atan2(w,v))
    }
    arc(f,x,y+t,z+.025,b*.268,.127,.019,.026,c)
  }
}
function casement(f,bay,y,h,b,r=0){
  const x=bay[0]
  opening(f,bay,y,h,b,r)
  sash(f,x,y,-.236,b,h,bone,r?4:2,r,r?3:2)
  for(const [shift,w,d,c]of [[.068,.144,.125,pale],[.173,.076,.192,stone],[.229,.044,.149,pale],[.286,.081,.211,stone]]){
    for(const s of S)f.box(x+s*(b*.5+shift),y+(h-r)/2,d*.411,w,h-r,d,c)
    if(r)arc(f,x,y+h-r,d*.398,b+shift*2-w,r+shift-w*.5,w,d,c)
    else f.box(x,y+h+shift,d*.405,b+shift*2+w,w,d,c)
  }
  hood(f,x,y-.314,b+.423)
  if(!r)hood(f,x,y+h+.341,b+.416)
}
function threshold(f,[x,b,d]){
  const y=f.grade(x),v=Math.max(f.grade(x-b/2),f.grade(x+b/2))+.057
  between(f,x,y-.517,v,b,d,pale)
  f.box(x,v-.144,.038,b,.275,.132,stone)
  f.box(x,v-.027,.048,b+.033,.064,.156,pale)
  return v
}
// Empire Pharmacy, 46. Small light boxes, stepped shelves and a glazed
// entrance behind the projecting pharmacy cross and two rows of letters.
function pharmacy(f){
  const [x,b,d]=chemist,y=threshold(f,chemist),top=y+2.968
  for(const s of S){
    const u=x+s*(b*.5-.177)
    f.box(u,(y+top)/2,-1.117,.315,top-y,1.239,white)
    for(let i=0;i<5;i++){
      const v=y+.698+i*.363
      f.bar(u,v,-.536,.329,.051,.218,green)
      for(let j=0;j<3;j++){
        const t=u+(j-1)*.088,h=.13+((i+j)%3)*.034
        f.bar(t,v+.031+h*.5,-.468,.079,h,.079,0xf2eada)
        f.bar(t,v+.062,-.424,.077,.022,.005,[0x7599ab,0x7d9a76,0xbc774f][(i+j)%3])
      }
    }
    f.bar(u,y+.296,-.357,.359,.538,.058,0x386156)
    trim(f,u,y+1.465,-.316,.316,2.784,.038,brass)
    glass(f.w,f,u-.001,y+.23,-.304,.32,2.524)
  }
  // Tall clear centre of the entrance remains visible past the side cases.
  f.bar(x,y+1.44,-d+.051,b,2.886,.05,0x5a5547)
  for(let j=0;j<6;j++){
    f.bar(x,y+.635+j*.348,-d+.203,1.454,.054,.282,white)
    for(let i=0;i<11;i++){
      const t=x+(i-5)*.123,z=y+.763+j*.348
      f.bar(t,z,-d+.24,.108,.197,.129,(i+j)%4?white:0xb3c3b1)
      f.bar(t,z+.023,-d+.307,.101,.051,.01,[0x608796,0x43655a,0xbc744d,0x637792][(i+j)%4])
    }
  }
  glass(f.w,f,x,y+.067,-1.151,1.32,2.649)
  trim(f,x,y+1.383,-1.138,1.302,2.645,.078,green)
  f.bar(x,y+1.413,-1.12,.049,2.66,.066,green)
  for(const s of S)f.column(x+s*.122,y+1.146,-1.052,.019,.019,.503,brass)
  f.bar(x,top-.137,-.138,b,.252,.281,pine)
  f.bar(x,top-.222,-.153,b-.134,.019,.094,0xffedc2)
  for(const s of S)f.box(x+s*(b*.5+.062),y+1.778,.052,.136,3.573,.141,pale)
  for(const [i,str]of ['E M P I R E','P H A R M A C Y'].entries())
    shopText(f,x,top+.704-i*.347,.027,1.194+i*.438,.236,str,'#432d24',null,'bold 1em Georgia')
  // The cross is seen edge-on at the foot of VAL 1772.
  const u=x+1.604,v=y+3.426
  f.bar(u,v,.235,.097,.097,.495,iron)
  for(const [w,h]of [[.936,.305],[.305,.936]]){
    f.bar(u,v,.839,.104,h,w,iron)
    for(const s of S)f.bar(u+s*.056,v,.839,.015,h-.079,w-.079,0x36b761)
  }
  for(const s of S){
    for(let i=-5;i<=5;i++){
      f.bar(u+s*.066,v+.073*i,.84,.012,.029,.029,0xb7ef98)
      if(i)f.bar(u+s*.066,v,.84+.073*i,.012,.029,.029,0xb7ef98)
    }
  }
  return top
}
function entrance(f){
  const [x,b,d]=house,y=threshold(f,house),w=1.498,h=3.698,r=.673,v=y+h-r
  opening(f,house,y,h,w,r)
  for(const s of S){
    f.box(x+s*(w/2+.094),y+(h-r)/2,.051,.188,h-r,.177,pale)
    f.box(x+s*(w/2+.092),v-.032,.094,.255,.173,.242,stone)
  }
  for(const [z,a,t,c]of [[.068,.017,.173,pale],[.139,.188,.078,stone],[.16,.257,.067,pale]])
    arc(f,x,v,z,w+2*a,r+a,t,z+.066,c)
  f.bar(x,y+h*.5,-d+.046,w+.01,h,.053,ebony)
  for(const s of S){
    const u=x+s*w*.251
    f.bar(u,y+(h-r)/2,-d+.111,w*.498,h-r,.09,oak)
    for(const [a,H]of [[.609,.88],[1.993,1.579]]) {
      trim(f,u,y+a,-d+.167,.591,H,.046,0x75442e)
      trim(f,u,y+a,-d+.174,.514,H-.073,.022,0x382521)
    }
    f.ball(x+s*.126,y+1.255,-d+.236,.052,.052,.069,brass)
    annaWire(f,[[x+s*.532,v,-d+.164],[x+s*.546,v+.235,-d+.164],[x+s*.378,v+.362,-d+.164],
      [x+s*.221,v+.211,-d+.164],[x+s*.314,v+.094,-d+.164],[x+s*.395,v+.154,-d+.164]],.018,bone,16)
  }
  f.bar(x,v,-d+.159,w,.079,.084,oak)
  arc(f,x,v,-d+.129,w-.097,r-.058,.058,.072,bone)
  shopText(f,x-.901,y+1.992,.154,.171,.109,'47','#204166','#ece6ce','bold 1em Georgia')
  return y+h
}
// The later shop photographs show the same unequal cases and pilaster
// as the 2017 boutique. The business listing calls this 48, while the
// door labelled 48 across Strait is narrow. See melita-bakery-survey.md.
function display(f){
  const [x,b,d]=corner,y=threshold(f,corner),h=3.277
  const navy=0x1c2431,cream=0xe2d5b2,oak=0x5c3427,metal=0x9d7d4b
  const porcelain=[0x8eb3b0,0xf1e3c8,0x536c80,0x7b4f4b,0x527b6c]
  f.bar(x,y+h/2,-d+.028,b,h,.051,0x32261c)
  // The narrow shop passage sits behind two projecting mahogany cases.
  f.bar(x-.015,y+1.422,-d+.107,1.16,2.818,.075,0x675039)
  for(let j=0;j<4;j++){
    const v=y+.78+j*.376
    f.bar(x+.296,v,-d+.236,.478,.043,.271,oak)
    for(let i=0;i<3;i++)f.ball(x+.133+i*.147,v+.106,-d+.197,.053,.094,.061,porcelain[(i+j)%5],6)
  }
  f.ball(x,y+2.512,-1.137,.114,.127,.123,0xffe6ae)
  for(const [u,w,n,bottom] of [[x-1.082,.886,1,.123],[x+1.083,.938,2,.424]]){
    const a=y+bottom,H=2.64-bottom,z=-.048
    f.bar(u,a+H/2,-.337,w,H,.093,0xa99372)
    f.bar(u,y+bottom*.5,-.115,w,bottom,.298,cream)
    trim(f,u,a+H*.5,z,w,H,.087,oak,.121)
    if(n===2)f.bar(u,a+H*.5,z,.054,H,.117,oak)
    for(let i=0;i<5;i++){
      const v=a+.082+i*H/5
      f.bar(u,v,-.183,w-.084,.019,.227,0xb6c1b4)
      for(let j=0;j<2;j++){
        const p=u+(j-.5)*w*.458,t=(i+j+n)%5
        if((i+j)%2){
          const g=new T.CylinderGeometry(.119,.094,.027,16).rotateX(pi/2)
          f.solid(p,v+.137,-.194,g,porcelain[t])
          f.solid(p,v+.137,-.177,new T.TorusGeometry(.093,.008,4,16),metal)
          f.ball(p,v+.137,-.174,.038,.038,.011,porcelain[(t+2)%5],6)
        }else{
          f.bar(p,v+.149,-.231,.242,.279,.034,porcelain[t])
          trim(f,p,v+.149,-.201,.241,.277,.024,metal)
          f.bar(p,v+.15,-.206,.106,.137,.026,0xede0c2)
        }
      }
    }
    glass(f.w,f,u,a+.057,.013,w-.079,H-.119)
  }
  for(const s of S){
    f.box(x+s*.582,y+1.391,-.482,.102,2.79,1.16,pale)
    f.bar(x+s*(b*.5+.044),y+1.743,.082,.144,3.642,.236,navy)
  }
  f.bar(x,y+2.737,.01,b,.138,.374,cream)
  f.bar(x,y+3.182,.144,b+.24,.756,.316,navy)
  trim(f,x,y+3.18,.319,b+.141,.622,.042,0x38404c)
  for(const v of [2.795,3.574])f.bar(x,y+v,.178,b+.303,.097,.419,navy)
  shopText(f,x-1.006,y+3.166,.326,1.052,.534,'MALTA','#e6c78a',null,'1em Arial')
  shopText(f,x+.533,y+3.241,.326,1.897,.222,'ANTIQUES & COLLECTABLES','#f2d498',null,'1em Arial')
  return y+h
}
// The bottom gallery is a dark, four-light box. Above it the larger
// cream box has projecting awning lights and a fluted sheet-metal cap.
function oriel(f,y,cream){
  const x=corner[0],b=cream?2.853:2.748,h=cream?3.67:3.136,d=cream?1.136:.947
  const wood=cream?bone:green,edge=cream?white:leaf,base=cream?1.04:.88,head=h-.844
  if(cream){
    for(const m of [-1,0,1]){
      const u=x+m*1.141
      f.box(u,y-.413,.44,.255,.508,.962,stone)
      f.box(u,y-.301,.523,.278,.221,1.084,old)
      f.box(u,y-.542,.352,.224,.344,.719,pale)
    }
    for(const [v,t,w]of [[-.181,.133,.076],[-.056,.115,.164]])
      f.box(x,y+v,d*.487,b+w,t,d+w,stone)
  }
  f.bar(x,y+.5*h,d*.5,b,h,d-.028,wood)
  for(const [v,t,w,c]of [[.038,.094,.083,edge],[.13,.087,.044,wood],[base,.093,.134,edge],
    [base+.093,.063,.101,wood],[head,.068,.094,edge],[h-.173,.096,.079,edge],[h-.073,.113,.174,wood]])
    f.bar(x,y+v,d*.502,b+w,t,d+w,c)
  for(const s of S){
    const u=x+s*(b*.5+.017)
    for(const [v,H,c]of [[base*.507,base-.214,wood],[(base+head)*.5,head-base-.154,slate],
      [(head+h-.2)*.5,h-.269-head,cream?0x786f63:0x4f594c]]){
      f.bar(u,y+v,d*.5,.042,H,d-.112,c)
      for(const side of S){
        f.bar(u+s*.022,y+v,d*.5+side*(d-.176)*.5,.061,H,.066,edge)
        f.bar(u+s*.022,y+v+side*H*.5,d*.5,.047,.06,d-.112,edge)
      }
    }
    if(cream){
      // The street-side edge of the propped side panel is seen below
      // the shrine. Model the vertical return mullion independently.
      f.bar(u,y+(base+head)*.5,d*.493,.07,head-base,.057,white)
    }
  }
  for(const [offset,width]of cream?[[-.359,.187],[0,.456],[.359,.187]]:[[-.37,.201],[-.122,.201],[.122,.201],[.37,.201]]){
    const u=x+offset*b,W=width*b
    f.bar(u,y+base*.553,d+.006,W,base-.311,.054,wood)
    trim(f,u,y+base*.55,d+.057,W,base-.302,.048,edge,.048)
    trim(f,u,y+base*.55,d+.04,W-.109,base-.405,.022,cream?0xbba477:pine,.026)
  }
  const step=(b-.111)/4
  for(let k=0;k<4;k++){
    const u=x+(k-1.5)*step
    for(const [a,H]of [[base+.13,head-base-.162],[head+.047,h-head-.275]]){
      surface(f,panes[(k+(cream?1:2))%4],u,y+a,d+.009,step-.043,H)
      trim(f,u,y+a+H/2,d+.034,step-.048,H,.059,wood,.072)
    }
    if(cream&&k<3){
      const pitch=-[.262,.47,.35][k],H=.915
      const m=y+head-H/2*Math.cos(pitch),z=d+.068-H/2*Math.sin(pitch)
      f.bar(u,m,z,step-.056,H,.021,[0x858585,0x737880,0x677080][k],0,pitch)
      for(const side of S){
        f.bar(u+(step-.054)*.5*side,m,z,.042,H,.056,edge,0,pitch)
        f.bar(u,m+side*H*.5*Math.cos(pitch),z+side*H*.5*Math.sin(pitch),step,.044,.05,edge,0,pitch)
      }
    }
    if(!cream)for(let j=0;j<3;j++)f.bar(u+(j-1)*.171,y+h-.22,d+.081,.077,.144,.073,pine)
  }
  glass(f.w,f,x,y+base+.137,d+.035,b-.173,h-base-.378)
  const roof=cream?0x473527:pine
  f.bar(x,y+h+.047,d*.53,b+.311,.083,d+.336,roof,0,.064)
  if(cream)for(let i=0;i<22;i++)
    f.bar(x+((i+.5)/22-.5)*(b+.29),y+h+.103,d*.536,.058,.053,d+.328,roof,0,.064)
}
function diamond(f,x,y,b,h){
  const rise=1.368
  for(const s of S)for(let k=-5;k<=10;k++){
    const v=k*.312,l=Math.max(0,-v/rise),r=Math.min(b,(h-v)/rise)
    if(r-l<.03)continue
    f.bar(x+s*((l+r-b)/2),y+v+rise*(r+l)/2,.024+s*.01,
      Math.hypot(1,rise)*(r-l),.023,.026,0x514136,s*Math.atan(rise))
  }
}
// Bend the stone platform and its rail along the same half-ellipse.
// Three paired bands of S-scrolls can be seen above the diamond lattice.
function bow(f,x,y){
  const r=.867,t=.679
  const pt=(a,h=0)=>[x+r*Math.sin(a),y+h,.044+t*Math.cos(a)]
  const shape=new T.Shape()
  shape.moveTo(-r,0)
  for(let k=0;k<=28;k++){
    const a=(k/28-.5)*pi
    shape.lineTo(r*Math.sin(a),-t*Math.cos(a))
  }
  shape.closePath()
  for(const [v,b,H,m]of [[-.288,.948,.132,stone],[-.162,1,.087,old],[-.075,1.039,.077,pale]]){
    const g=new T.ExtrudeGeometry(shape,{depth:H,bevelEnabled:false}).rotateX(-pi/2).scale(b,1,b)
    f.solid(x,y+v,.04,g,m)
  }
  f.box(x,y-.581,.268,.285,.59,.535,stone)
  f.box(x,y-.41,.38,.334,.28,.744,pale)
  for(const v of [.064,.146,.377,.688,.949,1.026]){
    const path=Array.from({length:17},(_,i)=>pt((i/16-.5)*pi,v))
    annaWire(f,path,v>1?.029:.016,brass,20)
  }
  for(let j=0;j<=8;j++){
    const a=(j/8-.5)*pi,[u,v,z]=pt(a,.511)
    f.column(u,v,z,.016,.016,1.03,brass,6)
    if(j===8)break
    for(const [idx,H]of [.254,.524,.822].entries()){
      const p=[]
      for(let i=0;i<=14;i++){
        const k=i/14,A=a+pi/8*k,V=H+.094*Math.sin(2*pi*k)*(idx===1?1:-1)
        p.push(pt(A,V))
      }
      annaWire(f,p,.012,brass,13)
    }
  }
}
// The centre projects slightly at roof level. Curve the actual profile
// along z and lift its middle, so the arch reads against the afternoon sky.
function cornice(f,y){
  const x=house[0],half=1.794
  for(const [v,h,d,m]of [[-.72,.169,.18,pale],[-.541,.216,.143,old],[-.349,.166,.248,stone],
    [-.227,.083,.345,pale],[-.114,.153,.46,stone],[.006,.11,.49,pale]]){
    for(const [a,b]of [[.013,x-half],[x+half,11.804]])f.box((a+b)/2,y+v,d*.425,b-a,h,d,m)
    const g=new T.BoxGeometry(half*2,h,d,22,1,1),attr=g.attributes.position
    for(let i=0;i<attr.count;i++){
      const t=attr.getX(i)/half,s=1-t*t
      attr.setY(i,attr.getY(i)+s*.391)
      if(attr.getZ(i)>0)attr.setZ(i,attr.getZ(i)+s*.207)
    }
    g.computeVertexNormals()
    f.solid(x,y+v,d*.425,g,m)
  }
}
export function melitaFortySeven(w,face,top=14.08){
  const f=annaFrame(w,face),roof=top-3.18
  const [left,middle,right]=melitaFortySevenCuts.map(p=>p[0])
  const bottom=[pharmacy(f),entrance(f),display(f)]
  const start=[bottom[0]+1.04,-6.616,-7.114]
  const sills=[-1.227,4.069]
  for(const [i,bay]of melitaFortySevenCuts.entries()){
    const [x,b,d,H]=bay,h=f.grade(x)+H
    const ledge=start[i],height=[3.001,3.26,3.124][i]
    const width=[1.852,1.352,1.447][i]
    between(f,x,bottom[i],ledge,b,d)
    opening(f,bay,ledge,height,width,i?0:.693)
    if(i===0){
      sash(f,x,ledge,-.769,1.265,2.546,ebony,2,0,2)
      f.box(x,ledge+height*.5,-.957,width,height,.17,pale)
      for(const s of S){
        f.box(x+s*(width/2+.079),ledge+1.096,.048,.154,2.205,.166,pale)
        f.box(x+s*(width/2+.079),ledge+2.26,.06,.203,.106,.195,pale)
      }
      arc(f,x,ledge+height-.693,.049,width,.693,.128,.16,pale)
      f.box(x,ledge-.097,.396,2.495,.213,.951,pale)
      ironRail(f,x,ledge,2.408,.831)
      f.bar(1.206,ledge+1.645,.01,.536,.714,.053,night)
      trim(f,1.206,ledge+1.645,.055,.532,.722,.051,green)
    }else if(i===1){
      f.bar(x,ledge+height*.5,-.192,width,height,.072,night)
      shutters(f,x,ledge,-.083,width,height,green,false)
      f.box(x,ledge-.059,.023,width+.233,.122,.209,pale)
    }else{
      between(f,x,ledge,ledge+height,b,d)
      oriel(f,ledge,false)
    }
    between(f,x,ledge+height,sills[0],b,d)
    const midH=[3.425,3.89,3.567][i],upperH=[3.72,4.326,3.347][i]
    if(i===0){
      casement(f,bay,sills[0],midH,1.362)
      diamond(f,x,sills[0],1.365,midH)
      casement(f,bay,sills[1],upperH,1.411)
      bow(f,x,sills[1])
    }else if(i===1){
      for(const [a,H]of [[sills[0],midH],[sills[1],upperH]]){
        casement(f,bay,a,H,2.114,.763)
        arc(f,x,a+H-.76,.109,2.681,1.037,.109,.298,pale)
      }
      for(let k=-8;k<=8;k++)f.bar(x+k*.133,sills[1]+.432,.111,.019,.84,.016,brass)
      f.bar(x,sills[1]+.862,.111,2.319,.041,.055,brass)
    }else{
      between(f,x,sills[0],sills[0]+midH,b,d)
      oriel(f,sills[0]-.087,true)
      hood(f,x,sills[0]+midH+.215,2.425)
      casement(f,bay,sills[1],upperH,1.405)
      for(const s of S){
        const u=x+s*1.073,Y=sills[1]+upperH*.5
        f.bar(u,Y,.125,.677,upperH,.111,0xdeb978)
        trim(f,u,Y,.202,.652,upperH,.072,white)
        for(const m of S)f.bar(u,Y+m*upperH/6,.211,.647,.079,.062,white)
      }
    }
    between(f,x,sills[0]+midH,sills[1],b,d)
    between(f,x,sills[1]+upperH,h,b,d)
  }
  for(const [a,b]of [[.055,8.315],[11.502,11.808]]){
    f.box((a+b)/2,-2.454,.051,b-a,.246,.112,pale)
    f.box((a+b)/2,-2.313,.083,b-a,.051,.161,stone)
  }
  f.box(5.883,3.428,.035,11.734,.12,.118,stone)
  cornice(f,roof)
  f.box(5.886,top-.057,.043,11.733,.143,.163,stone)
  // Cable follows the two gallery consoles, looping clear of the e9 shrine.
  annaWire(f,[[.012,-2.062,.157],[3.836,-2.282,.176],[7.894,-2.407,.179],[8.167,-2.499,.15],
    [8.316,-2.918,.132],[9.934,-3.026,.162],[11.419,-2.89,.135],[11.586,-2.282,.121],[11.773,-2.169,.146]],.021,iron,27)
  f.finish()
  return true
}
