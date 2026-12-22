import * as T from 'three'
import {annaFrame,annaWire as wire} from './annaStreet.js'
import {glass,surface} from './storefront.js'
import {crown,arc} from './merchantsStone.js'
import {rim,label,voids,sash,railing,gallery,lamp,canopy,smallCase} from './melitaNorth.js'

// North side. The cadastral order runs uphill in house numbers going
// WEST, opposite to the edge coordinates. Capri remains on South Street.
const bank=547689919,hugo=547689920,next=547689921,gala=547689927,
  watch=547689932,tech=547689933
// Door axes, opening widths, depths, shop head heights and ground finish.
// Each vertical slot is reskinned around any clear upper storey lights.
const stock=[
  [bank,1,18.215216666666667,[
    [1.964,2.069,1.11,3.185,'office'],[5.463,2.217,.938,3.087,'bov'],
    [8.441,2.307,1.96,3.286,'hugo']
  ]],
  [hugo,1,16.15,[[1.499,2.336,2.357,3.299,'red'],[4.382,2.178,1.378,3.265,'tailor']]],
  [next,3,18.29,[
    [1.745,2.85,1.567,3.278,'fashion'],[5.043,2.721,2.618,3.324,'next'],
    [8.277,2.729,1.562,3.278,'case']
  ]],
  [gala,1,16.18,[
    [1.674,2.477,1.891,3.161,'micallef'],[4.017,1.317,.967,2.932,'lobby'],
    [6.291,2.441,1.787,2.933,'gala']
  ]],
  [watch,1,19.1,[
    [1.788,2.527,1.588,3.079,'gold'],[4.611,1.89,.847,3.316,'arch'],
    [6.997,1.826,1.416,3.151,'narrow']
  ]],
  [tech,3,16.59,[
    [1.727,2.39,1.591,3.295,'phones'],[4.326,1.548,1.243,3.147,'tech'],
    [6.648,2.132,1.219,3.117,'display']
  ]]
]
const lots=new Map(stock.map(([id,edge,top,plan])=>[id,{edge,top,plan}]))
export function zacharyWestRoof(id){return lots.get(id)?.top}
export function zacharyWestCuts(id,e){
  const lot=lots.get(id)
  if(!lot||lot.edge!==e)return
  return lot.plan.map(([x,b,d])=>[x,b,d,lot.top-3.316])
}
const S=[-1,1],pi=Math.PI,pale='light',stone='stone',ink=0x17191a,steel=0x898b86,
  ochre=0xa7875b,cream=0xe4d8bf,clay=0xbca47d,ice=0xece8dc,snow=0xfff7ea,peat=0x493932,
  bronze=0x74523c,brass=0xbd9755,gold=0xe5bf75,plum=0x672034,post=0x4a5047,
  pine=0x273b34,bone=0xc5b8a5,orange=0xeb5d20,red=0xb42325
const portrait=q=>['ss-climb',2592,3886,q]
const twoLights=portrait([497,1657,561,1697,542,1837,475,1808])
const upperPanel=portrait([513,1589,573,1629,564,1684,504,1645])

function bracket(f,x,y,d,b,m){
  // Curved undercut on both exposed sides of a deep stone console.
  const path=new T.Shape()
  path.moveTo(0,0);path.lineTo(d,0);path.lineTo(d,-.129)
  path.bezierCurveTo(.826*d,-.222,.667*d,-.459,.516*d,-.446)
  path.lineTo(.205*d,-.48);path.lineTo(0,-.657);path.closePath()
  const g=new T.ExtrudeGeometry(path,{depth:b,bevelEnabled:false}).rotateY(-pi/2)
  f.solid(x+b/2,y,0,g,m)
  f.box(x,y+.032,d*.476,b+.043,.093,d+.056,pale)
}
function plinth(f,x,y,b,d,n){
  for(const [k,v,j]of [[-.044,.103,.082],[-.153,.146,.009],[-.261,.083,-.064]])
    f.box(x,y+k,(d+j)/2,b+2*j,v,d+j,k===-.153?stone:pale)
  for(let i=0;i<n;i++)bracket(f,x+(i/(n-1)-.5)*(b-.528),y-.332,d-.074,.333,i%2?pale:stone)
}
// VAL 1792 shows the ironwork end-on. The base has opposing scrolls and
// a long cutout, the upper rods meet in intersecting cusps.
function laceRail(f,x,y,b,d,c,diamond=false,ends=true){
  const n=Math.round(b/.252),w=b/n
  for(const a of [.018,.138,.971,1.069]){
    f.bar(x,y+a,d,b+.062,.037,.049,c)
    if(ends)for(const s of S)f.bar(x+s*b/2,y+a,d*.5,.039,.039,d,c)
  }
  for(let i=0;i<=n;i++){
    const u=x+(i-n/2)*w
    f.bar(u,y+.546,d,.022,1.052,.022,c)
    if(i===n)continue
    if(diamond){
      for(const s of S)for(const a of [.462,.631])
        f.bar(u+w*.5,y+a,d,.176,.018,.024,c,s*pi*.255)
    }else{
      for(const s of S){
        const q=u+w*.5+s*w*.242
        f.solid(q,y+.208,d,new T.TorusGeometry(w*.218,.01,4,10,pi*1.784).rotateZ(s<0?0:pi*.662),c)
        wire(f,[[u+w*.5+s*w*.5,y+.656,d],[q,y+.856,d],[u+w*.5-s*w*.258,y+.933,d]],.011,c,5)
      }
      for(const h of [.311,.425,.532,.628])f.bar(u,y+h,d,.039,.085,.022,c,.39)
    }
  }
  if(ends)for(const s of S){
    const u=x+s*b/2,steps=Math.ceil(d/.239),j=d/steps
    for(let i=0;i<steps;i++){
      f.bar(u,y+.547,i*j,.021,1.063,.026,c)
      f.solid(u,y+.214,(i+.5)*j,new T.TorusGeometry(.063,.011,4,10).rotateY(pi/2),c)
      wire(f,[[u,y+.676,i*j],[u,y+.867,(i+.5)*j],[u,y+.676,(i+1)*j]],.012,c,6)
    }
  }
}
function openRail(f,x,y,b,d,m,diamond=false){
  plinth(f,x,y,b+.098,d+.04,b<2.5?2:4)
  laceRail(f,x,y,b,d,m,diamond)
}
function stoneRail(f,x,y,b){
  plinth(f,x,y,b+.117,.915,4)
  for(const dz of [.081,.86]){
    f.box(x,y+dz,.818,b+.056,.116,.21,pale)
    for(const s of S)f.box(x+s*(b/2-.068),y+dz,.398,.189,.119,.84,pale)
  }
  for(const s of S)f.box(x+s*(b/2-.088),y+.469,.81,.206,.701,.208,stone)
  const profile=[[.076,0],[.076,.076],[.046,.126],[.092,.206],[.091,.294],[.044,.472],[.044,.537],[.08,.588],[.082,.682]]
  const g=new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),9)
  const n=Math.round((b-.51)/.293)
  for(let i=0;i<=n;i++)f.solid(x+(i/n-.5)*(b-.509),y+.131,.825,g,pale)
  for(const s of S)for(const z of [.206,.514])f.solid(x+s*(b/2-.083),y+.131,z,g,pale)
}
function extendedCase(f,x,y,b,c,glassWidth){
  const gap=(b-glassWidth)/2
  gallery(f,x,y,glassWidth,2.463,c)
  for(const s of S){
    const u=x+s*(b/2-gap/2)
    f.box(u,y-.092,.474,gap+.011,.165,.989,stone)
    f.box(u,y-.183,.444,gap,.061,.898,pale)
    bracket(f,x+s*(b/2-.182),y-.257,.864,.34,pale)
    laceRail(f,u,y,gap-.012,.912,bone,false,false)
    const v=x+s*b*.5
    for(const dz of [.034,.146,.948,1.072])f.bar(v,y+dz,.456,.031,.036,.913,bone)
    for(let j=0;j<5;j++){
      f.bar(v,y+.553,.025+j*.213,.027,1.068,.026,bone)
      if(j<4){
        f.solid(v,y+.249,.131+j*.213,new T.TorusGeometry(.07,.012,4,11).rotateY(pi/2),bone)
        wire(f,[[v,y+.617,.025+j*.213],[v,y+.912,.131+j*.213],[v,y+.617,.238+j*.213]],.013,bone,6)
      }
    }
  }
}
function fenestration(f,id,lot){
  const {top,plan}=lot
  const y0=id===bank?6.426:id===watch?6.477:6.111
  const second=id===bank?10.221:id===watch?10.339:9.63
  const third=id===bank?14.024:id===watch?14.086:id===next?13.733:13.061
  for(const [i,[x,b,d,h,k]]of plan.entries()){
    const y=f.grade(x),high=y+top-3.316,base=y+h
    const w=Math.min(b-.131,id===next?1.792:id===bank?1.413:1.34)
    const panel=k==='micallef',arcade=k==='arch'
    const one=panel?y0+.392:y0,t=panel?1.615:id===next?2.55:2.242,r=panel?.182:arcade?.312:0
    voids(f,x,b,d,base,second-.516,[[x,w,one,one+t,r]])
    const sEnd=second+2.416,topY=third+Math.min(2.383,high-third-.024)
    voids(f,x,b,d,second-.516,third-.398,[[x,w,second,sEnd]])
    voids(f,x,b,d,third-.398,high,[[x,w,third,topY]])
    const m=id===next?ink:id===tech?pine:ice
    sash(f,x,w,one,t,panel?bone:m,panel?2:i%2?4:1,r)
    if(panel){
      for(const s of S)for(let q=.09;q<t-.165;q+=.087)
        f.bar(x+s*w*.227,one+q,-.153,w*.437,.038,.053,cream,0,-.348)
    }
    sash(f,x,w,second,sEnd-second,m,id===watch&&i===2?2:1)
    sash(f,x,w,third,topY-third,m,i===0&&id===tech?2:4)
    for(const v of [one+t,second+2.416,topY])f.box(x,v+.185,.061,w+.438,.071,.216,pale)
  }
  crown(f,.008,f.L-.008,top-.171,.326)
  f.box(f.L/2,top-.057,-.023,f.L,.172,.394,stone)
  for(let i=.146;i<f.L;i+=.342)f.box(i,top-.693,.103,.134,.159,.164,pale)
  const u=x=>plan[x][0]
  if(id===bank){
    // The horizontal courses carry round to the existing Capri façade.
    for(const y of [y0-.433,second-.481,third-.519]){
      f.box(f.L/2,y,.073,f.L,.123,.162,stone)
      f.box(f.L/2,y+.109,.086,f.L,.077,.192,pale)
    }
    for(const i of [0,2]){
      openRail(f,u(i),y0,1.783,.367,cream,true)
      railing(f,u(i),third,1.538,.14,ink)
    }
    gallery(f,u(1),second,3.247,2.698,ochre)
    gallery(f,u(1),third,3.355,2.732,cream)
    for(let i=0;i<2;i++){
      const z=i?third:second
      surface(f,twoLights,u(1)-1.156,z+.849,.944,.647,1.244)
      surface(f,upperPanel,u(1)-1.156,z+2.207,.944,.647,.364)
    }
    f.box(.146,(top+2.201)*.5,.057,.271,top-2.201,.136,pale)
    wire(f,[[.219,11.092,.121],[.623,8.592,.133],[.55,6.476,.096],[1.423,5.811,.106]],.017,ink)
  }else if(id===hugo){
    openRail(f,2.95,second,4.28,.746,post)
    extendedCase(f,2.95,third,4.455,cream,2.516)
  }else if(id===next){
    for(const j of [0,1,2]){
      const x=u(j)
      railing(f,x,y0,1.993,.269,ink)
      railing(f,x,second,1.923,.207,ink)
      f.box(x,second+2.673,.136,2.253,.136,.367,pale)
    }
    for(const q of [.175,3.423,6.661,9.846]){
      f.box(q,11.883,.052,.228,11.273,.138,pale)
      f.box(q,17.376,.109,.371,.316,.279,stone)
    }
    openRail(f,u(1),third,5.904,.671,post)
    f.bar(9.187,y0+.597,.315,.521,.256,.216,clay)
    for(let i=0;i<6;i++){
      const k=i*pi/3
      f.bar(9.172+Math.sin(k)*.139,y0+.811,.302+Math.cos(k)*.05,.089,.282,.09,0x627a5e,k*.53)
    }
  }else if(id===gala){
    openRail(f,u(2),y0,2.492,.826,bone)
    extendedCase(f,4.074,second,6.252,cream,3.139)
    openRail(f,4.067,third,6.216,.897,bone)
    wire(f,[[0,5.776,.157],[2.717,5.356,.117],[4.483,5.473,.109],[7.905,5.066,.146]],.017,ink)
  }else if(id===watch){
    gallery(f,u(0),y0,2.713,2.617,pine)
    stoneRail(f,u(1),second,3.692)
    stoneRail(f,u(1),third,3.651)
    f.box(4.347,top+.732,-4.38,5.651,1.476,3.452,pale)
    f.box(4.347,top+1.473,-4.38,5.819,.101,3.612,stone)
  }else{
    extendedCase(f,4.072,y0,5.361,pine,2.417)
    extendedCase(f,4.072,second,5.899,bone,2.987)
    openRail(f,4.072,third,6.034,.809,0x837970)
  }
}

function heading(f,x,y,b,word,m,fg,typ='bold 1em Arial',H=.487){
  f.bar(x,y,.094,b,H,.212,m)
  label(f,x,y,.209,b*.69,H*.78,word,fg,typ)
}
function sourceLight(f,x,y,depth){
  f.bar(x,y,depth,.26,.049,.214,ink)
  f.bar(x,y-.03,depth,.215,.021,.143,0xffe8b6)
}
function cash(f,x,y,b,d){
  const z=-d+.161
  f.bar(x,y+1.456,z,b,2.859,.143,plum)
  f.bar(x,y+1.336,z+.105,1.257,2.178,.084,0xa3a39d)
  f.bar(x,y+1.398,z+.162,1.104,1.723,.071,0x484849)
  f.bar(x,y+1.629,z+.219,.723,.495,.06,ink)
  f.bar(x,y+1.627,z+.255,.662,.434,.019,0x587176)
  label(f,x,y+1.668,z+.272,.357,.151,'BOV','#eee8db','bold 1em Georgia')
  for(const s of S)for(let j=0;j<4;j++)
    f.bar(x+s*.425,y+1.485+j*.086,z+.228,.085,.052,.04,bone)
  f.bar(x,y+1.183,z+.239,.727,.18,.101,steel)
  f.bar(x,y+1.193,z+.287,.419,.035,.032,ink)
  f.bar(x+.32,y+1.016,z+.241,.219,.042,.079,0xadca65)
  f.bar(x,y+.912,z+.182,1.176,.088,.381,steel)
  for(let i=0;i<3;i++)for(let j=0;j<4;j++)
    f.bar(x-.277+.068*i,y+.97,z+.151+j*.048,.052,.016,.041,j===3?0x667239:0xc2baa9)
  f.bar(x,y+2.713,z+.076,.649,.13,.072,0xfde2b6)
  heading(f,x,y+3.136,b+.177,'BOV',plum,'#f8f1dd','bold 1em Georgia',.519)
  for(const s of S)f.bar(x+s*(b/2-.044),y+1.444,.051,.104,2.898,.125,plum)
  f.bar(x,y+2.917,.172,b+.22,.071,.532,steel)
}
function entry(f,x,y,b,h,d,mode){
  const office=mode==='office',arched=mode==='arch'
  const z=-d+.102,m=office?0x352321:arched?post:0x77746b
  f.bar(x,y+h*.5,z,b,h,.12,m)
  for(const s of S){
    const u=x+s*b*.238
    for(let i=0;i<2;i++){
      const H=i?1.331:.612,Y=y+(i?1.64:.574)
      f.bar(u,Y,z+.071,b*.347,H,.051,i?0x34302d:peat)
      if(i)surface(f,arched?'grille':'oak',u,Y-H*.5,z+.107,b*.337,H)
      rim(f,u,Y,z+.115,b*.349,H,.041,office?bronze:bone)
    }
    f.bar(x+s*.075,y+1.186,z+.164,.031,.35,.048,office?brass:steel)
  }
  surface(f,'grille',x,y+h-.51,z+.083,b,.461)
  if(arched){
    arc(f,x,y+h-.556,.049,b,.446,.149,.155,pale,14)
    f.box(x,y+h+.069,.101,.217,.267,.21,stone)
  }else{
    f.box(x,y+h+.051,.116,b+.42,.136,.308,pale)
    f.box(x,y+h+.153,.131,b+.516,.079,.333,stone)
  }
  if(office){
    f.bar(x,y+h-.259,z+.107,b-.144,.414,.112,plum)
    label(f,x,y+h-.266,z+.171,1.501,.135,'BANK OF VALLETTA','#f8dfac','1em Georgia')
  }
  f.bar(x+b*.5+.131,y+1.223,.139,.127,.291,.073,steel)
  for(let j=0;j<3;j++)f.bar(x+b*.5+.131,y+1.142+j*.054,.184,.072,.021,.014,ink)
}
function suit(f,x,y,d,b,m){
  // Suspended jacket, contrasting lapels and folded hems, in the two
  // brushed-metal display cases. Width is the span at the shoulders.
  f.bar(x,y+1.296,d,b*.589,.792,.191,m)
  f.bar(x,y+1.571,d+.093,b*.213,.267,.037,ice)
  for(const s of S){
    f.bar(x+s*b*.346,y+1.297,d,b*.178,.773,.158,m,.196*s)
    f.bar(x+s*.061,y+1.53,d+.121,.057,.309,.032,m,-.36*s)
    f.bar(x+s*b*.203,y+1.132,d+.111,.117,.025,.031,steel)
    f.bar(x+s*b*.151,y+.623,d-.025,.147,.667,.142,post,.032*s)
  }
  f.bar(x,y+1.801,d,.035,.235,.035,steel)
  f.bar(x,y+1.848,d,b*.627,.037,.037,steel)
}
function attire(f,x,y,b,d,k){
  const redRoom=k==='red'||k==='hugo',z=-d+.064
  const theme=redRoom?0xb8b7b1:0xe6dac8
  f.bar(x,y+1.636,z,b,3.242,.052,theme)
  surface(f,k==='tailor'||k==='fashion'?'fashion':'mannequins',x,y+.129,z+.046,b-.1,2.73)
  const centre=k==='hugo'||k==='next'
  for(const s of S){
    const u=x+s*b*.366
    f.bar(u,y+1.559,z+.133,.137,2.764,.22,redRoom?steel:0x584939)
    f.bar(u,y+1.593,z+.246,.023,2.731,.027,0xffe7aa)
    if(centre)continue
    f.bar(x+s*b*.247,y+.186,-.557*d,.638,.163,.63,redRoom?steel:cream)
    suit(f,x+s*b*.247,y,-.653*d,.657,s<0?(redRoom?red:ochre):ink)
  }
  const frame=redRoom?steel:ink
  f.bar(x,y+1.928,-.646*d,b-.112,.033,.064,frame)
  f.bar(x,y+2.707,-.659*d,b-.136,.036,.134,ice)
  if(centre){
    for(const s of S){
      f.bar(x+s*.516,y+1.414,-.153,.048,2.556,.041,frame)
      f.bar(x+s*.497,y+1.296,-.091,.027,.688,.038,frame)
    }
    if(redRoom)heading(f,x,y+3.312,b+.158,'HUGO',red,'#fff7ef','900 1em Arial',.538)
    else heading(f,x,y+3.344,b+.168,'next',ink,'#f7efe1','1em Arial',.526)
  }else{
    f.bar(x,y+3.289,.08,b+.248,.392,.17,redRoom?0x9b9894:cream)
    if(redRoom){
      f.bar(x,y+2.458,z+.213,b-.378,.491,.043,red)
      label(f,x,y+2.449,z+.244,1.137,.363,'HUGO','#fff9ee','900 1em Arial')
    }
  }
}
function watches(f,x,y,b,d,k){
  const black=k==='micallef',z=-d+.025
  surface(f,black?'rings':'gold',x,y+.13,z+.064,b-.103,2.579)
  for(const s of S){
    const u=x+s*b*.347
    f.bar(u,y+.47,-d*.34,b*.245,.653,d*.608,peat)
    for(const t of [.842,1.31,1.799,2.267]){
      f.bar(u,y+t,-d*.363,b*.247,.034,d*.623,bronze)
      f.bar(u,y+t-.028,-d*.077,b*.229,.023,.026,0xffdfb3)
      for(let i=0;i<3;i++){
        const U=u+(i-1)*b*.067,D=-d*.168
        f.bar(U,y+t+.064,D,.115,.103,.114,cream)
        f.bar(U,y+t+.195,D+.013,.045,.201,.033,i===1?ink:steel)
        f.solid(U,y+t+.195,D+.032,new T.CircleGeometry(.043,10),ink)
        f.solid(U,y+t+.195,D+.035,new T.TorusGeometry(.042,.006,4,9),i===1?gold:steel)
      }
    }
    f.bar(u,y+2.608,-d*.369,b*.264,.097,d*.656,black?ink:peat)
    f.bar(u,y+2.57,-d*.225,b*.211,.062,.093,snow)
    f.bar(x+s*.226*b,y+1.347,-.094,.031,2.452,.042,steel)
  }
  if(black){
    // The dark grille over number 53 has a chamfered underside, short
    // slats at the exposed end, two little ceiling lamps and a dome.
    f.bar(x,y+3.081,.119,b+.167,.921,.273,0x251d1b)
    f.bar(x,y+3.434,.244,b+.258,.515,.487,0x241c1b,0,.203)
    for(let i=0;i<9;i++)f.bar(x,y+3.11+i*.066,.511,b+.218,.039,.043,i%3===1?0x4b3d34:0x352722)
    f.bar(x,y+3.713,.234,b+.281,.093,.651,0x231b19)
    for(const s of S){
      f.bar(x+s*(b*.5+.067),y+3.299,.278,.067,.826,.514,peat,0,.194)
      for(let j=0;j<8;j++)f.bar(x+s*(b*.5+.115),y+3.167+j*.063,.283,.033,.024,.411,ink)
      sourceLight(f,x+s*.313*b,y+2.604,.211)
    }
    label(f,x,y+2.829,.261,1.935,.154,'MICALLEF  WATCH  DEALER','#d2c7a7','1em Georgia')
    label(f,x-b*.423,y+2.773,.263,.129,.12,'53','#d8d4bd','1em Georgia')
    f.ball(x-b*.394,y+2.522,.355,.069,.097,.069,ice)
  }else{
    f.bar(x,y+3.067,.122,b+.335,.886,.291,0xe2cfaa)
    f.bar(x,y+3.537,.183,b+.523,.107,.392,cream)
    f.bar(x,y+2.679,.134,b-.053,.26,.177,bronze)
    for(const s of S){
      f.bar(x+s*b/2,y+1.623,.104,.18,2.91,.267,cream)
      f.bar(x+s*.087,y+3.319,.292,.037,.178,.037,bronze,.507*s)
    }
    f.bar(x,y+3.196,.292,.224,.031,.046,bronze)
    // The small upper letters don't resolve clearly enough to expand.
    for(const [v,n] of [[3.051,13],[2.912,6]])for(let i=0;i<n;i++){
      const u=x+(i-(n-1)/2)*.093
      f.bar(u,y+v,.289,.024,.084,.031,peat,i%4===2?.232:0)
      f.bar(u+.031,y+v-.021,.289,.032,.044,.031,bronze)
    }
    f.bar(x,y+3.479,.356,.089,.087,.091,brass,pi/4)
  }
}
function galaShop(f,x,y,b,d){
  // The cream inset case, printed yellow notices and red ornament are
  // visible in both the April 2024 and May 2025 street photographs.
  const z=-d+.094
  f.bar(x,y+1.561,z,b,2.919,.091,cream)
  f.bar(x,y+1.382,z+.066,b*.73,2.26,.056,0xba914f)
  f.bar(x,y+.751,z+.116,b*.692,.559,.062,0x865038)
  f.bar(x,y+1.931,z+.103,b*.697,.688,.065,0xe6c58c)
  f.bar(x,y+1.556,z+.153,b*.713,.064,.248,ice)
  for(const t of [.763,1.327,2.207])label(f,x,y+t,z+.162,.658,.226,'Gala',t===.763?'#eee3c9':'#992d24','italic bold 1em Georgia')
  f.bar(x-b*.359,y+1.496,-.311,b*.215,2.654,.068,ice)
  for(let i=0;i<5;i++){
    const u=x-b*.352,v=y+.523+i*.446
    f.bar(u,v,-.261,.213,.213,.013,plum,pi/4)
    f.bar(u,v,-.249,.131,.131,.019,ice,pi/4)
    f.bar(u,v,-.228,.074,.074,.019,plum,pi/4)
  }
  for(const s of S)f.bar(x+s*.446*b,y+1.497,-.036,.064,2.856,.072,cream)
  f.bar(x,y+2.956,.044,b+.248,.588,.144,0xd4bf98)
  label(f,x,y+2.967,.123,b*.684,.485,'Gala','#46312a','italic bold 1em Georgia')
  f.bar(x+b*.372,y+1.117,-.038,.024,.371,.042,bronze)
  f.bar(x+b*.526,y+3.081,.203,.061,.071,.394,ink)
  f.bar(x+b*.526,y+3.067,.404,.12,.118,.071,ink)
}
function devices(f,x,y,b,d){
  const z=-d+.064
  f.bar(x,y+1.558,z,b,2.924,.061,0xd5d0c3)
  for(const h of [.792,1.346,1.896]){
    f.bar(x,y+h,z+.306,b-.071,.043,.564,snow)
    f.bar(x,y+h-.028,z+.546,b-.134,.013,.038,0xe6d59d)
    const n=Math.floor(b/.315)
    for(let i=0;i<n;i++){
      const u=x+b*.89*((i+.5)/n-.5)
      f.bar(u,y+h+.162,z+.315,.136,.274,.077,ink,0,-.116)
      f.bar(u,y+h+.169,z+.361,.116,.227,.018,[0x537690,0xbf784b,steel,0x6b605c][i%4],0,-.116)
      f.bar(u,y+h+.036,z+.477,.096,.046,.051,ice)
    }
  }
  f.bar(x,y+2.492,z+.082,b*.535,.283,.042,orange)
  label(f,x,y+2.496,z+.113,.561,.169,'Xiaomi','#ffffff','bold 1em Arial')
}
function shop(f,[x,b,d,h,k]){
  const y=f.grade(x),H=y+h
  const plain=['office','arch','lobby'].includes(k),metal=['bov','red','hugo'].includes(k)
  const trim=plain?pale:metal?steel:k==='micallef'?peat:k==='next'?ink:cream
  f.bar(x,y+.062,-d/2,b,.132,d+.085,0xa9a397)
  f.bar(x,H-.055,-d/2,b,.103,d,ink)
  f.bar(x,y+h*.5,-d+.021,b,h,.036,0x7d6b59)
  for(const s of S){
    const u=x+s*(b/2-.021)
    f.bar(u,y+h/2,-d/2,.05,h,d,metal?steel:plain?clay:cream)
    f.box(x+s*(b/2+.079),y+h*.5,.039,.16,h+.043,.146,trim)
    f.box(x+s*(b/2+.069),y+.164,.067,.218,.319,.189,stone)
    sourceLight(f,x+s*b*.272,H-.14,-d*.42)
  }
  f.box(x,H+.039,.058,b+.293,.157,.211,trim)
  if(k==='bov'){cash(f,x,y,b,d);return}
  if(plain){entry(f,x,y,b,h,d,k);return}
  if(k==='micallef'||k==='gold')watches(f,x,y,b,d,k)
  else if(k==='gala')galaShop(f,x,y,b,d)
  else if(k==='phones'||k==='tech')devices(f,x,y,b,d)
  else if(k==='narrow'||k==='display'){
    surface(f,k==='display'?'fashion':'jeweller',x,y+.137,-d+.057,b-.049,h-.203)
    for(const s of S){
      f.bar(x+s*b*.33,y+.379,-d*.329,b*.262,.499,.637,post)
      if(k==='narrow')smallCase(f,x+s*b*.33,y+.611,-d*.582,b*.239,'gold',clay)
    }
  }else attire(f,x,y,b,d,k)
  glass(f.w,f,x,y+.137,-.059,b-.07,h-.206)
}
function board(f,x,y){
  // Keep the board against the pier to leave the full centre lane open.
  const z=.357,slope=-pi/2
  for(const s of S){
    f.bar(x+s*.093,y+.551,z,.039,1.126,.474,ink,s*.161)
    f.bar(x+s*.082,y+.688,z,.044,.474,.391,0xc88a3a,s*.161)
  }
  f.bar(x,y+.772,z,.046,.334,.355,ink)
  for(const [v,txt,b,h,c]of [[.771,'WE BUY',.271,.079,'#221a16'],[.669,'GOLD',.201,.086,'#221a16'],
    [.383,'We buy & Service',.343,.049,'#e8dfce'],[.309,'Rolex watches',.303,.073,'#f1e9dc']]){
    const u=x-.092-(.563-v)*.163
    label(f,u-.052,y+v,z,b,h,txt,c,'bold 1em Arial',slope)
  }
  f.w.block(...f.at(x,z),.379,.477,f.yaw)
}
function xiaomi(f){
  const z=.513,x=1.052,y=f.grade(x)+2.864
  f.bar(x,y,.144,.07,.253,.293,ink)
  f.bar(x,y,z,.131,.578,.614,orange)
  for(const s of S){
    const u=x+s*.072
    f.bar(u,y+.074,z,.025,.301,.342,snow)
    label(f,u+s*.016,y+.069,z,.251,.236,'mi','#ef5917','900 1em Arial',s*pi/2)
    label(f,u+s*.007,y-.17,z,.368,.106,'Xiaomi','#fffaee','bold 1em Arial',s*pi/2)
  }
  canopy(f,2.491,y+.701,4.252,.828,0xa28860,.158)
  canopy(f,6.718,y+.414,2.418,.664,post,.133)
  f.bar(6.036,y+.175,.583,.103,.408,.752,ink)
}
function alarms(f){
  const y=f.grade(0)
  for(const [v,c]of [[2.724,steel],[3.074,ice],[3.387,red]]){
    f.bar(.176,y+v,.116,.251,.268,.148,c)
    f.bar(.176,y+v-.097,.194,.221,.047,.03,ink)
  }
  f.bar(.176,y+3.086,.195,.201,.081,.027,ink)
  label(f,.176,y+3.09,.212,.17,.079,'next','#f4f2e6','1em Arial')
  f.ball(.149,y+3.645,.178,.071,.071,.081,red)
  wire(f,[[.115,y+3.685,.083],[.349,y+3.674,.092],[1.117,y+3.612,.081]],.012,post)
}
function flagstaff(f,x,y){
  const a=.848,L=2.71
  f.bar(x,y,.104,.131,.497,.197,steel)
  f.bar(x,y+Math.cos(a)*L*.5,Math.sin(a)*L*.5,.045,L,.045,ice,0,a)
  f.ball(x,y+Math.cos(a)*L,Math.sin(a)*L,.076,.063,.057,ice)
}
export function zacharyWest(w,face,id,e,top=zacharyWestRoof(id)){
  const lot=lots.get(id)
  if(!lot||e!==lot.edge)return false
  const f=annaFrame(w,face)
  for(const row of lot.plan)shop(f,row)
  fenestration(f,id,{...lot,top})
  if(id===gala)alarms(f)
  if(id===watch){
    lamp(f,3.096,6.713,1.017)
    flagstaff(f,.594,5.793)
    board(f,3.362,f.grade(3.362))
    wire(f,[[0,5.063,.147],[3.298,5.783,.116],[6.651,5.321,.117],[8.405,5.535,.196]],.015,ink)
    f.column(8.175,10.214,.113,.062,.062,15.659,0x855032,8)
    for(let i=0;i<6;i++)f.column(8.175,3.136+i*2.537,.113,.082,.082,.103,bronze,8)
  }
  if(id===tech){
    xiaomi(f);flagstaff(f,.408,5.214)
    wire(f,[[.187,5.864,.123],[3.018,5.478,.113],[5.534,5.391,.091],[7.991,5.666,.164]],.016,ink)
  }
  f.finish()
  return true
}
