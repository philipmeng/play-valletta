import {annaDoor,annaWire,annaPipe} from './annaStreet.js'
import {gallery,sash,metal,ledge} from './ursulaCentral.js'
import {arc,pediment} from './merchantsStone.js'
import {trim,shopText,consoleBracket} from './melitaShops.js'
import {bowRail} from './saintPaulCorner.js'
import {glass} from './storefront.js'

const ink=0x24292b,grey=0x829096,cream=0xe8e6df,green=0x224340,blue=0x273941
const red=0x8a1523,cherry=0xbb2c36,ox=0x581720,brown=0x402c23,ivory=0xeadbc0
const S=[-1,1]
export const memeDoors=[
  [65.517,1.984,1.129,3.592,green,.857],
  [69.621,1.923,1.927,3.458,brown],[73.184,1.257,.841,3.041,grey],
  [75.561,3.093,2.37,3.229,red],[78.343,1.268,.776,2.945,grey],
  [81.415,1.767,.532,3.178,brown]
]
// VAL 603–605. The showcases project each side of a recessed stair.
// The lettering, transom, glass sides and the goods behind them are
// independent so that a glimpse through the door changes with the angle.
function perfume(f,{centre:x,depth:d,width:b,height:h}){
  const y=f.grade(x),back=-d+.103
  f.box(x,y+.045,-d/2,b,.119,d+.076,'paving')
  f.box(x,y+h*.5,back-.061,b,h,.089,0x31231e)
  for(let i=0;i<3;i++)f.box(x,y+.083+i*.091,-.127-i*.335,1.085,.165,.337,i===2?'dark':'stone')
  for(let j=0;j<5;j++){
    f.bar(x,y+.548+j*.403,back+.096,2.76,.064,.266,brown)
    for(let n=-5;n<=5;n++)f.bar(x+n*.24,y+.708+j*.403,back+.109,.158,.247,.135,
      [0x624e36,0x936d5b,0x70423b,0x41342d][(j*3+n+6)%4])
  }
  for(const s of S){
    const u=x+s*1.052
    f.box(u,y+1.412,-.267,.908,2.698,.174,cream)
    for(const z of [.039,.279])for(const a of S)f.bar(u+a*.431,y+1.513,z,.068,2.953,.104,red)
    f.box(u,y+.342,.057,.904,.684,.584,red)
    trim(f,u,y+.353,.357,.789,.404,.047,cherry)
    for(const h of [.111,.639,.716,2.606])f.bar(u,y+h,.284,.982,.063,.227,h===.639?cherry:red)
    for(let j=0;j<5;j++){
      const h=y+.754+j*.367
      f.bar(u,h,.025,.839,.023,.408,0xd0cab9)
      for(let k=-3;k<=3;k++){
        const a=u+k*.109,n=(k+3+3*j+(s+1)*3)%8
        const colour=[0xd5c4a2,0xac9262,0xa2b4ba,0xe5d8c8,0xc06f4e,0xb29287,0x74858b,0xe0c9a4][n]
        const H=.107+.027*(n%5),z=.075+.028*(n%3)
        if(n%3===0)f.bar(a,h+.027+H*.5,z,.085,H,.071,colour)
        else{
          f.column(a,h+.021+H*.5,z,.033,.041,H,colour,7)
          f.column(a,h+.036+H,z,.021,.019,.042,n%2?ivory:ink,7)
        }
        f.bar(a,h+.03+H*.47,z+.043,.056,.044,.006,n%2?cream:ox)
      }
    }
    glass(f.w,f,u,y+.745,.287,.803,1.823)
    f.bar(u,y+2.848,.205,.954,.422,.271,red)
    trim(f,u,y+2.851,.356,.913,.31,.035,cherry)
    shopText(f,u,y+2.851,.379,.731,.218,'❦  281  ❦','#96623d','#ddc19c','bold 1em Georgia')
    for(const a of S){
      const t=u+a*.497
      f.bar(t,y+1.517,.331,.082,2.998,.106,red)
      for(const v of [2.677,2.824,2.946])f.ball(t,y+v,.412,.055,.069,.081,cherry,7)
      f.bar(t,y+3.021,.372,.133,.068,.227,ox)
    }
  }
  f.bar(x,y+2.843,.245,1.109,.42,.215,red)
  shopText(f,x,y+2.844,.364,.924,.219,'❦  MEME  ❦','#92623d','#e0c7a1','bold 1em Georgia')
  for(const [h,b,d,c]of [[3.08,3.362,.786,ox],[3.167,3.431,.873,red],[3.232,3.544,.96,cherry]])
    f.box(x,y+h,.055,b,.083,d,c)
}

function pizzeria(f,{centre:x,depth:d,width:b,height:h}){
  // The older pizzeria's arched stone surround survives above TEN-02.
  // A short tiled canopy covers a dark lattice and two projecting signs.
  const y=f.grade(x),slate=0x354850,trimGrey=0x53636a
  f.box(x,y+.069,-d/2,b,.152,d+.038,'paving')
  f.box(x,y+h*.5,-d+.066,b,h,.131,0x211914)
  f.box(x,y+h-.042,-d*.5,b,.1,d+.032,brown)
  for(const s of S){
    f.box(x+s*(b/2-.026),y+1.563,-d/2,.071,3.136,d+.074,0x795e48)
    f.bar(x+s*.792,y+1.595,.153,.098,3.15,.171,slate)
    f.bar(x+s*.693,y+1.152,-.493,.113,2.298,.835,0x614635)
    f.ball(x+s*.47,y+1.948,-1.264,.041,.056,.041,0xe9bc75)
  }
  f.box(x,y+2.744,.101,b+.177,1.174,.247,slate)
  trim(f,x,y+2.903,.251,b,.748,.046,trimGrey)
  f.bar(x,y+2.551,.266,1.581,.643,.038,ink)
  for(let j=-5;j<=5;j++)for(const s of S){
    const u=.157*j,t=Math.min(.316,.792-Math.abs(u)),offset=Math.max(0,.316-t)
    f.bar(x+u-Math.sign(u)*offset/2,y+2.551+s*Math.sign(u)*offset/2,.302,.026,
      Math.SQRT2*(.316+t),.026,0x9b9b93,s*Math.PI/4)
  }
  trim(f,x,y+2.55,.329,1.636,.699,.057,trimGrey)
  f.bar(x,y+3.122,.284,1.671,.409,.126,ink)
  shopText(f,x,y+3.114,.356,1.434,.321,'• TEN-02 •','#e4dbc7',null,'bold 1em Georgia')
  for(let j=-6;j<=6;j++)f.bar(x+j*.153,y+3.397,.154,.148,.069,.597,0x9a623e,0,.227)
  arc(f,x,y+h-.038,.092,b+.221,.678,.125,.239,'light')
  for(const [i,u]of [[0,x-1.119],[1,x+1.103]]){
    f.box(u,y+1.946,.121,.479,.584,.067,ink)
    trim(f,u,y+1.946,.16,.445,.536,.021,ivory)
    shopText(f,u,y+1.974,.188,.354,.117,'TEN-02','#fff2d1')
    shopText(f,u,y+1.821,.188,.301,.067,i?'PIZZERIA':'TRATTORIA','#fff2d1')
  }
}

function saulus(f,o){
  const x=o.centre,y=annaDoor(f,o,brown,.476)
  for(let i=0;i<32;i++)f.bar(x,y+.128+i*.07,-.223,o.width-.047,.059,.081,0x865447)
  f.box(x,y+2.601,.113,1.871,.63,.352,brown)
  trim(f,x,y+2.595,.306,1.77,.529,.039,0xa18367)
  shopText(f,x,y+2.593,.333,1.382,.421,'Saulus','#f4eee3',null,'bold 1em Georgia')
}

export function memeFront(f,doors){
  for(const [i,o]of doors.entries()){
    if(i===3)perfume(f,o)
    else if(i===1)pizzeria(f,o)
    else if(i===5)saulus(f,o)
    else{
      const y=annaDoor(f,o,o.c,o.r)
      if(!o.r){
        f.bar(o.centre,y+2.772,-.144,o.width,.45,.112,ink)
        for(let k=-2;k<=2;k++)for(const s of S)
          f.bar(o.centre+k*.235,y+2.771,-.077,.014,.418,.036,grey,s*.435)
      }
    }
  }
  // The green rooms above the bar and pizzeria share a single centre
  // line above the residential portal. Two shuttered wings frame it.
  const centre=65.517
  for(const [a,y,h]of [[0,-.023,3.061],[1,4.044,3.117]]){
    const b=a?4.755:3.977,c=0x23443d
    gallery(f,centre,y,b,c,6,h,.992)
    for(const s of S){
      consoleBracket(f,centre+s*(b*.5-.353),y-.201,1.068,.405,1.023,true)
      trim(f,centre+s*(b*.5-.411),y+.379,1.035,.592,.425,.034,0x36594d)
      const u=centre+s*4.179
      sash(f,u,y+.265,1.607,2.41,c,'l')
      for(const r of S)f.box(u+r*.952,y+1.427,.147,.131,2.621,.228,'light')
      pediment(f,u,y+2.809,2.046,.478,false)
    }
    for(let j=-7;j<=7;j++)f.bar(centre+j*b/15,y+h+.092,1.014,.147,.084,.171,0x36463e)
    if(!a)for(const j of [-1,0,1]){
      const u=centre+j*.637
      f.bar(u,y+.27,1.053,.592,.451,.082,c)
      trim(f,u,y+.276,1.099,.506,.372,.042,0x416557)
    }
  }
  const u=centre-.646
  f.column(u,1.916,1.146,.042,.056,11.324,0x86262a)
  f.ball(u,7.644,1.146,.077,.139,.077,0xb29953)
  for(const h of [-.477,3.755])f.bar(u,h,.861,.079,.063,.742,ink)
  for(const x of [60.982,65.517,69.756])sash(f,x,8.209,1.375,1.632,green,'l')
  for(const h of [-.602,3.701,7.803])f.box(64.543,h,.082,15.011,.135,.201,'stone')
  for(const x of [57.898,72.178])annaPipe(f,x,f.grade(x)+.102,10.148-f.grade(x),0x776956)

  for(const [x,y,b,n]of [[75.63,-2.008,3.29,4],[81.303,-2.008,2.834,3],[78.557,1.924,3.304,4]]){
    gallery(f,x,y,b,blue,n,2.793,1.013)
    for(const s of S){
      trim(f,x+s*(b-.515)*.5,y+.391,1.059,.39,.525,.037,0x52616c)
      consoleBracket(f,x+s*b*.366,y-.236,.935,.276,.673,true)
    }
    trim(f,x,y+.393,1.059,b-1.153,.521,.047,0x506473)
    for(let j=-6;j<=6;j++)f.bar(x+j*b/14,y+2.858,1.083,.137,.091,.117,ink)
  }
  sash(f,78.509,-1.596,.789,1.07,grey)
  for(const [x,y]of [[73.109,-1.985],[73.109,1.948],[75.594,1.948],[81.28,1.948]]){
    sash(f,x,y,1.268,2.464,cream)
    bowRail(f,x,y,1.751,0x484746)
  }
  ledge(f,77.848,5.954,10.192,.829)
  metal(f,77.848,6.031,10.102,ink,.776)
  for(const x of [73.632,76.418,79.233,81.996]){
    consoleBracket(f,x,5.722,.716,.283,.655)
    sash(f,x,6.157,1.425,2.318,cream)
  }
  f.box(77.867,-2.599,.114,10.712,.159,.264,'light')
  annaPipe(f,83.126,f.grade(83.126)+.104,15.978,0x696965)
  annaWire(f,[[65.77,-1.983,.269],[69.343,-2.195,.229],[72.245,-2.068,.226],[78.76,-2.625,.235],[83.361,-2.845,.243]],.014,ink)
}
