import {barOffset,gugarEntries} from './gugar.js'
import {ursulaAxis} from './batteryGrade.js'
import * as T from 'three'
import {whiteBridge,landing} from './whiteBridge.js'
import {ardnael} from './ardnael.js'
import {paintedUpper} from './paintedUpper.js'
import {paintedLower} from './paintedLower.js'
import {surface,glass} from './storefront.js'

// Coordinates are on the long-edge 456 px proofs. Nothing is baked into a
// street-wide billboard. Each window, door, sign and gallery gets its own
// transform, and the rest of the source frame is left out of the scene.
const proof=(key,w,h)=>q=>[key,w,h,q]
const signDetail=proof('rp-filigree',518,920)
const silver=proof('rp-filigree',256,456),navy=proof('rp-run',256,456)
const doors=proof('rp-doors',456,256),red=proof('su-luciano',304,456)
const harbour=proof('su-harbour',304,456),sign=proof('su-sign',342,456)
const battery=proof('ba-blue',304,456),bays=proof('ba-rhythm',304,456)
const pale='light',stone='stone',iron='iron'
const sides=[-1,1]
const blue=0x789db2,ink=0x162a44,rose=0x813a47,saffron=0xb49156
const galleries=[
  [blue,silver([95,183,133,159,133,234,96,245]),silver([135,160,156,168,157,239,135,234])],
  [ink,navy([118,194,166,166,165,239,118,249]),navy([169,166,185,171,185,239,169,236])],
  [rose,doors([230,34,345,0,354,51,230,90]),navy([99,210,113,211,112,251,99,252])],
  [0x6988ae,doors([131,79,187,56,184,108,130,124]),doors([189,58,199,66,197,113,187,109])],
  [saffron,doors([80,111,110,100,106,145,76,148]),doors([112,100,125,103,120,152,108,145])],
  [blue,silver([87,106,143,46,143,117,87,158]),silver([144,42,166,53,168,124,145,116])],
  [0x84252d,red([198,220,235,229,234,267,198,260]),red([52,247,60,241,60,275,53,274])],
  [0x234e77,battery([89,220,196,218,198,304,88,306]),bays([77,88,93,88,93,159,78,157])],
  [0x2b5576,bays([94,92,124,115,122,176,93,159]),bays([51,189,64,189,64,252,52,252])],
  [0xc6b494,harbour([39,92,60,87,58,139,40,151]),harbour([61,85,78,89,79,158,60,141])]
]
function gallery(w,f,u,y,b,h,n,d=.93,lights=4){
  const [paint,front,side]=galleries[n]
  const {box}=f
  box(u,y+h*.5,d*.49,b,h,d*.98,paint)
  surface(f,front,u,y+.038,d+.005,b-.055,h-.066)
  // The boarded apron terminates at the sill. Only the panes reflect light.
  glass(w,f,u,y+h*.362,d+.015,b-.103,h*.556)
  for(const t of [0,.31,.356,.897,.974])box(u,y+t*h,d+.013,b+.056,.049,.086,paint)
  for(let k=0;k<=lights;k++){
    const x=u+b*(k/lights-.5)
    box(x,y+.622*h,d+.031,k===0||k===lights?.082:.044,h*.562,.068,paint)
    if(k===0||k===lights)box(x,y+.158*h,d+.031,.086,h*.315,.107,paint)
  }
  for(const s of sides){
    const x=u+s*(b/2+.008)
    const g=f.slice(x,x+1)
    // A transverse elevation reuses the measured return in the photograph.
    const at=(v,t)=>f.at(x+s*t,d*.5-s*v)
    surface({...g,solid:(v,a,t,geo,m)=>{
      const [X,Z]=at(v,t);w.mesh(geo,m,X,a,Z,f.yaw+s*Math.PI/2)
    }},side,0,y+.05,0,d-.1,h-.101)
    for(const t of [.032,.343,.92])
      box(x,y+t*h,d*.5,.071,.063,d+.044,paint)
    box(x,y+h*.5,d*.062,.09,h,.093,paint)
  }
  for(const [v,extra,ht,col] of [[-.233,.09,.128,stone],[-.113,.239,.133,pale],[-.019,.14,.087,paint],
    [h,.132,.099,paint],[h+.084,.28,.085,paint],[h+.148,.371,.045,0x464743]]){
    box(u,y+v,d/2,b+extra,ht,d+extra*.72,col)
  }
  for(const dx of [-.39,0,.39]){
    const x=u+b*dx
    box(x,y-.353,d*.42,.288,.151,d*.84,pale)
    box(x,y-.538,d*.29,.216,.289,d*.59,stone,0,.38)
    box(x,y-.721,.127,.206,.161,.298,pale)
    f.ball(x,y-.421,d*.717,.112,.118,.108,stone)
    f.ball(x,y-.68,.256,.092,.093,.124,pale)
  }
}
function surround(f,u,y,b,h,sample,colour=stone,door=false){
  f.box(u,y+h*.5,.043,b+.091,h+.091,.129,0x44372c)
  surface(f,sample,u,y,.117,b,h)
  for(const s of sides)f.box(u+s*(b*.5+.104),y+h*.49,.101,.163,h+.18,.223,colour)
  f.box(u,y+h+.115,.129,b+.375,.208,.245,colour)
  f.box(u,y+h+.247,.131,b+.52,.076,.363,pale)
  f.box(u,y-.036,.141,b+.377,.147,door?.364:.413,pale)
}
const sash=navy([169,92,183,79,183,133,169,142])
const shutters=doors([389,135,442,126,454,189,399,194])
const sideDoor=navy([165,317,184,312,185,388,165,380])
function cornice(f,top){
  for(const [v,h,t]of [[-.56,.151,.257],[-.33,.324,.325],[-.124,.109,.542],[.029,.184,.718]])
    f.box(f.L/2,top+v,.078,f.L+.089,h,t,v<-.3?stone:pale)
}
function blade(w,f,u,y,b,h,photo,depth=.94){
  f.box(u,y+h*.5,depth,.11,h+.098,b+.096,iron)
  for(const s of sides){
    const g={solid:(v,a,t,geo,m)=>{
      const [X,Z]=f.at(u+s*.063,depth);w.mesh(geo,m,X,a,Z,f.yaw+s*Math.PI/2)
    }}
    surface(g,photo,0,y,0,b,h)
  }
  for(const v of [.15,.86])f.box(u,y+h*v,depth*.5,.077,.068,depth,iron)
}

// No. 87, St Elmo's Fire. The full-resolution photographs resolve the
// lettering, blind, raised sash and display cases at the far left of both
// frames. Source coordinates here use the originals, before downsampling.
const shopRun=proof('rp-run',2252,4000),shopDoors=proof('rp-doors',3423,1927)
// The two hinged cases sit on the street face. A dark return and a narrow
// iron gate can be seen between them in Mortel’s March 2025 portrait. The
// shallow rear display only suggests the part hidden by the doorway.
function fireRecess(w,f,u,y){
  const {box}=f,frame=0x2b2320,bronze=0x977238,silver=0xc2bdab
  box(u,y+2.601,.047,1.082,.323,.095,0x242021)
  box(u,y+.104,-.963,1.041,.224,1.944,'paving')
  box(u,y+2.447,-.963,1.042,.04,1.943,0x493d33)
  box(u,y+1.316,-1.917,1.039,2.258,.041,0x34291e)
  for(const s of sides){
    const x=u+s*.509
    box(x,y+1.319,-.906,.025,2.264,2.056,frame)
    const cheek={solid:(v,h,t,g,m)=>{
      f.solid(x-s*t,h,-.327+s*v,g.rotateY(-s*Math.PI/2),m)
    }}
    surface(cheek,shopRun([178,2980,210,2974,203,3141,170,3121]),0,y+.232,.021,.956,2.174)
    glass(w,cheek,0,y+.263,.026,.912,2.114)
    for(const h of [.259,1.224,2.398])box(x-.027*s,y+h,-.321,.064,.041,.978,frame)
    for(const d of [.127,-.754])box(x-.028*s,y+1.34,d,.071,2.224,.058,frame)
    for(const i of [0,1,2]){
      const d=-.462-.121*i
      box(x-.059*s,y+1.317,d,.027,2.183,.021,0x191a19)
      if(i!==2)for(let j=0;j<4;j++)for(const a of sides)
        box(x-.062*s,y+.535+j*.524,d-.061,.018,.53,.013,0x191a19,0,a*.223)
    }
    for(const h of [.296,.817,1.347,1.859,2.378])box(x-.069*s,y+h,-.58,.016,.021,.302,iron)
    for(const h of [.948,1.432,1.938]){
      box(x-.053*s,y+h,-1.318,.116,.039,.945,bronze)
      for(let k=0;k<4;k++){
        const d=-1.627+.216*k
        box(x-s*.031,y+h+.164,d,.034,.257,.177,k%2?0x342422:0x302625)
        for(const a of sides)f.ball(x-s*.057,y+h+.159,d+.03*a,.011,.032,.017,k===1?bronze:silver,5)
      }
    }
  }
  for(const h of [.237,.473,2.387])box(u,y+h,-.829,1.033,.045,.058,frame)
  box(u+.281,y+1.313,-.826,.039,2.183,.043,frame)
  for(const h of [1.053,1.356])box(u+.332,y+h,-.784,.028,.025,.078,bronze)
  box(u+.332,y+1.205,-.746,.022,.317,.025,silver)
  glass(w,f,u,y+.255,-.809,.977,2.128)

  // Reflections on the narrow brass case reveal dark velvet, small stands
  // and glints of silver. No lettering or further entrance behind the case.
  const lamp=w.mats.elmoDisplay??=new T.MeshBasicMaterial({name:'St Elmo’s Fire · case lights',color:0xffe9ba})
  for(const h of [.837,1.462]){
    box(u,y+h+.243,-1.872,.927,.531,.058,0x25181b)
    box(u,y+h,-1.736,.963,.053,.343,0x745034)
    box(u,y+h+.021,-1.559,.961,.018,.017,0xbba361)
    box(u,y+h+.531,-1.647,.871,.018,.043,lamp)
  }
  box(u,y+2.099,-1.736,.963,.053,.343,0x745034)
  box(u,y+.512,-1.727,.976,.619,.378,0x664236)
  for(let i=0;i<6;i++){
    const x=u+(i%3-1)*.289,h=y+(i<3?.88:1.503)
    const velvet=i%2?0x443337:0xb69e7e
    box(x,h+.021,-1.698,.239,.044,.168,0x1f1d20)
    f.ball(x,h+.157,-1.715,.119,.162,.061,velvet,7)
    f.column(x,h+.288,-1.717,.066,.083,.134,velvet,8)
    const pts=[]
    for(let k=-3;k<=3;k++)pts.push(new T.Vector3(k*.024,.134+.139*(k/3)**2,.062-.018*(k/3)**2))
    f.solid(x,h,-1.705,new T.TubeGeometry(new T.CatmullRomCurve3(pts),8,.005,4,false),i===2?bronze:silver)
    f.solid(x,h+.116,-1.632,new T.TorusGeometry(.021,.006,4,9),silver)
  }
  glass(w,f,u,y+.875,-1.571,.933,1.239)
  box(u,y+2.301,-1.916,1.013,.292,.06,frame)
  for(const v of [-.27,0,.27])f.column(u+v,y+2.384,-1.355,.044,.061,.103,lamp,8)
}
function elmoFire(w,f,u,y){
  const {box}=f
  const chestnut=0x492a24,frame=0x2b2320,bronze=0x977238,silver=0xc2bdab
  const ash=0x6f797d,grey=0x546063,ochre=0xb38140
  fireRecess(w,f,u,y)
  box(u,y+.014,.168,2.086,.352,.327,'dark')
  box(u,y+.193,.175,2.126,.059,.348,pale)
  for(const s of sides){
    const x=u+s*.743
    box(x,y+1.291,.038,.45,2.903,.078,0x242021)
    box(u+s*1.083,y+1.203,.082,.183,3.159,.162,stone)
    box(x,y+1.383,.133,.485,2.413,.093,chestnut)
    box(x,y+1.347,.192,.482,1.774,.069,bronze)
    const tray=s<0?[138,2967,173,2967,152,3107,120,3106]:[215,2995,246,3021,226,3104,204,3080]
    surface(f,shopRun(tray),x,y+.489,.232,.433,1.707)
    for(const v of [-1,1])box(x+v*.225,y+1.35,.254,.033,1.758,.065,frame)
    for(let row=0;row<5;row++){
      const h=y+.518+row*.337
      box(x,h,.248,.446,.019,.048,bronze)
      // Silver and gold catches pick out the rows on the dark felt.
      for(let k=-2;k<=2;k++){
        const a=x+k*.079,b=h+.126+.027*(k*k%3)
        box(a,b,.245,.014,.053,.017,k===0?bronze:silver)
        f.ball(a,b-.028,.252,.015,.019,.013,(row+k)%3?silver:bronze,5)
      }
    }
    glass(w,f,x,y+.488,.278,.426,1.721)
    for(const h of [.332,2.33]){
      box(x+s*.208,y+h,.193,.164,.044,.061,iron)
      box(x+s*.261,y+h,.209,.024,.102,.032,iron)
    }
  }
  // Four folding ribs describe a shallow Dutch blind with closed triangular
  // ends. The projecting blade hangs above the leading edge of the blind.
  const rim=0xd4aa73,folds=[[.065,3.103],[.631,2.965],[1.055,2.726],[1.307,2.383]]
  for(let i=1;i<folds.length;i++){
    const [d,a]=folds[i-1],[e,b]=folds[i],pitch=Math.atan2(a-b,e-d),len=Math.hypot(e-d,a-b)
    box(u,y+(a+b)*.5,(d+e)*.5,2.438,.033,len+.011,i===3?0xc7975d:rim,0,pitch)
    for(const s of sides){
      const x=u+s*1.215,geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute([0,a,d,0,b,e,0,1.976,.065],3))
      geo.computeVertexNormals()
      f.solid(x,y,0,geo,i===1?0xb48040:i===2?0xc38d4a:ochre)
      box(x,y+(b+1.976)/2,(e+.065)/2,.029,.023,Math.hypot(e-.065,b-1.976),ochre,0,-Math.atan2(b-1.976,e-.065))
    }
    box(u,y+b,e,2.47,.026,.026,ochre)
  }
  box(u,y+2.333,1.314,2.466,.113,.025,rim)
  for(let i=-6;i<=6;i++)
    f.solid(u+.188*i,y+2.279,1.319,new T.CircleGeometry(.095,9,Math.PI,Math.PI).scale(1,.706,1),rim)

  const x=u+.69,d=1.337
  box(x,y+3.473,.924,.036,.046,1.827,frame)
  box(x,y+3.466,.064,.14,.233,.086,frame)
  f.ball(x,y+3.469,1.853,.041,.044,.092,iron)
  for(const v of [-.309,.309])box(x,y+3.411,d+v,.022,.127,.026,iron)
  box(x,y+3.104,d,.064,.528,1.005,frame)
  // Recover the faded title at reading distance. Keep the small original
  // lettering below it in the photograph, without guessing its text.
  const c=document.createElement('canvas');c.width=512;c.height=78
  const ctx=c.getContext('2d')
  ctx.fillStyle='#dfdfd9';ctx.fillRect(0,0,512,78)
  ctx.font='italic 55px Georgia,serif';ctx.fillStyle='#3c505e';ctx.textAlign='center'
  ctx.fillText('ST. ELMO’S FIRE',256,61,476)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const enamel=new T.MeshLambertMaterial({map,name:'St Elmo’s Fire lettering'})
  for(const s of sides){
    const facing={solid(v,h,t,g,m){
      g.rotateY(s*Math.PI/2);f.solid(x+s*t,h,d-s*v,g,m)
    }}
    surface(facing,shopDoors([246,1739,358,1732,344,1793,228,1802]),0,y+2.873,.035,.93,.464)
    facing.solid(0,y+3.259,.04,new T.PlaneGeometry(.927,.144),enamel)
  }
  // Low grey gallarija and the tilted sash over the cloth. The tall blue
  // gallery, one storey above this, is part of the original row.
  const base=y+3.986
  box(u,base+1.19,.384,2.405,2.38,.75,ash)
  for(const s of sides){
    const x=u+s*1.205
    box(x,base+1.481,.433,.083,1.702,.749,grey)
    const ret={solid(v,h,t,g,m){
      g.rotateY(s*Math.PI/2);f.solid(x+s*t,h,.416-s*v,g,m)
    }}
    surface(ret,shopDoors([754,1186,871,1208,839,1530,715,1510]),0,base+.063,.048,.715,2.258)
    box(u+s*.81,base-.224,.339,.274,.271,.676,pale,0,.424)
    box(u+s*.81,base-.386,.117,.294,.216,.249,pale)
  }
  surface(f,shopDoors([276,1535,392,1547,388,1632,248,1615]),u,base+.042,.765,2.392,.72)
  surface(f,shopDoors([337,1348,436,1340,399,1501,291,1497]),u,base+.791,.765,2.393,1.49)
  for(const [h,t,b]of [[-.035,.113,.921],[.058,.071,.871],[.74,.079,.871],[.858,.06,.86],
    [1.922,.058,.885],[2.318,.151,.886],[2.414,.064,.947]]){
    box(u,base+h,b/2-.017,2.491,t,b,h<0?pale:ash)
  }
  for(let k=-2;k<=2;k++)box(u+k*.588,base+1.549,.809,.055,1.506,.072,ash)
  for(let k=-1;k<=1;k++)box(u+k*.586,base+.405,.78,.041,.645,.062,grey)
  glass(w,f,u,base+.912,.799,2.304,1.368)
  const angle=-.648,dc=.861-Math.sin(angle)*.481,hc=base+1.872-Math.cos(angle)*.481
  for(const s of sides){
    box(u-.301+s*.267,hc,dc,.048,.986,.035,ash,0,angle)
    box(u-.301,hc+s*.463*Math.cos(angle),dc+s*.463*Math.sin(angle),.527,.042,.047,ash,0,angle)
  }
  const tilt={solid(v,a,t,g,m){g.rotateX(angle);f.solid(u-.301,hc,dc,g,m)}}
  surface(tilt,shopDoors([336,1413,347,1418,269,1499,257,1499]),0,0,0,.49,.881)

  // Short laundry rack just beyond the end of the grey case. A striped
  // towel hangs below the shorter pieces in the March 2025 photograph.
  const rack=base+1.166
  const linen=w.mats.elmoLaundry??=new T.MeshLambertMaterial({name:'Republic 87 · washing',
    vertexColors:true,side:T.DoubleSide})
  for(const off of [1.224,2.756]){
    box(u+off,rack,.642,.031,.041,1.282,grey)
    box(u+off,rack-.18,.335,.025,.029,.715,ash,0,-.522)
  }
  for(const d of [1.032,1.255])box(u+1.99,rack,d,1.57,.016,.018,grey)
  for(const [i,[du,b,h,col]]of [[1.432,.275,.849,0xb49e91],[1.749,.333,1.119,0x29594e],
    [2.074,.377,.767,0x939ea7],[2.413,.339,1.384,0x168fa0],[2.129,.569,1.818,0xe3e4d9]].entries()){
    const cloth=new T.PlaneGeometry(b,h,8,16),p=cloth.attributes.position
    const tint=[],c=new T.Color()
    for(let k=0;k<p.count;k++){
      const s=k%9/8,t=Math.floor(k/9)/16
      p.setXYZ(k,p.getX(k)+.035*t*Math.cos(5*s+i)-.071*t,
        p.getY(k)+t*.032*Math.cos(s*14+i),.038*Math.sin(11*s+i)+.066*Math.sin(t*4+i))
      c.setHex(i===4&&t>.675&&t<.934?(t>.833?0x9eba61:0xa8c9c5):col)
      tint.push(c.r,c.g,c.b)
    }
    cloth.setAttribute('color',new T.Float32BufferAttribute(tint,3))
    cloth.computeVertexNormals()
    f.solid(u+du,rack-h/2+.026,i===4?1.277:1.017,cloth,linen)
    for(const s of sides)box(u+du+b*.311*s,rack+.017,i===4?1.267:1.025,.019,.083,.035,0xa88c60,s*.169)
  }

  // The narrow grilled light and pots in Mortel's street-level view sit
  // in the remaining gap between the jewellery awning and the blue door.
  const win=u+2.14,h=f.grade(win)
  box(win,h+1.61,.06,.804,1.704,.097,0x232a26)
  surface(f,shopRun([390,2871,416,2883,398,3035,370,3028]),win,h+.77,.118,.76,1.669)
  for(let i=-3;i<=3;i++){
    const x=win+i*.121
    box(x,h+1.603,.189,.022,1.716,.026,sootBlack)
    for(const t of [1.073,1.642,2.146])f.ball(x,h+t,.191,.032,.055,.032,sootBlack,6)
  }
  for(const v of [.76,.885,1.618,2.325,2.45])box(win,h+v,.189,.811,.033,.033,sootBlack)
  box(win,h+.722,.147,.926,.077,.277,pale)
  for(const [i,off,r,ht,colour] of [[0,-.601,.207,.387,0x9a5431],[1,-.236,.14,.262,0x834124],
    [2,.082,.158,.298,0x654433],[3,.461,.212,.203,0x5c5951]]){
    const x=win+off,g=f.grade(x),d=.292
    f.column(x,g+ht*.455,d,r,r*.686,ht*1.1,colour,10)
    f.column(x,g+ht-.013,d,r*1.066,r*1.038,.058,colour,10)
    f.column(x,g+ht+.012,d,r*.96,r,.024,0x322921,10)
    for(let k=0;k<13;k++){
      const a=k*2.4,p=k/13,l=(.19+.106*(k%4))*(i===3?.54:i===0?1.54:.96)
      const leaf=new T.SphereGeometry(1,5,3)
      leaf.scale(.029,l/2,.014).translate(0,l/2,0).rotateZ(.16+p*.96).rotateY(a)
      f.solid(x+.055*Math.sin(a),g+ht,d+.055*Math.cos(a),leaf,[0x304733,0x526438,0x466048][k%3])
      if(i===3&&k%2===0)f.ball(x+.11*Math.cos(a),g+ht+.198,d+.108*Math.sin(a),.04,.038,.035,0xa14453,5)
    }
  }
  w.block(...f.at(win-.077,.266),1.503,.526,f.yaw)
  for(const a of [win-.514,win-.91]){
    const t=f.grade(a)+2.347
    box(a,t+.065,.174,.031,.033,.305,sootBlack)
    f.column(a,t,.295,.091,.055,.208,0xd2b988,4)
    f.column(a,t+.143,.295,.025,.136,.098,sootBlack,4)
    f.column(a,t-.135,.295,.069,.024,.083,sootBlack,4)
    for(const s of sides)box(a+.065*s,t,.337,.014,.232,.021,sootBlack,s*-.12)
  }
}
const sootBlack=0x292828
// Ġugar's boards change regularly. Repaint the short chalk messages and
// use original motifs for the layers of small stickers on each red leaf.
function gugarPaint(){
  const sheet=document.createElement('canvas');sheet.width=sheet.height=1024
  const c=sheet.getContext('2d')
  c.textAlign='center';c.textBaseline='middle'
  let state=89
  const random=()=>((state=Math.imul(state,1664525)+1013904223)>>>0)/4294967296
  const text=(x,y,str,size,ink,width,font='bold Georgia')=>{
    c.fillStyle=ink;c.font=font.replace(' ', ' '+size+'px ');c.fillText(str,x,y,width)
  }
  const red='#a42621',cream='#f4e6c7',coal='#262627'
  c.fillStyle=red;c.fillRect(0,0,1024,1024)
  for(let j=0;j<2;j++){
    const offset=j*246
    c.fillStyle=j?'#a92b20':'#a72722';c.fillRect(offset,0,246,1024)
    const palette=[cream,'#e6ff56',coal,'#28656b','#6b1827','#d65579','#f6e9cf','#507682']
    for(let i=0;i<115;i++){
      const x=offset+36+random()*170,y=33+random()*952
      const r=10+random()*24,round=random()>.51
      c.save();c.translate(x,y);c.rotate((random()-.5)*1.33)
      c.fillStyle=cream;c.strokeStyle='#351b18';c.lineWidth=1.7
      if(round){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();c.stroke()}
      else{c.fillRect(-r,-r*.57,2*r,r*1.14);c.strokeRect(-r,-r*.57,2*r,r*1.14)}
      const k=i%8,tint=palette[k]
      c.fillStyle=tint
      if(round){c.beginPath();c.arc(0,0,.89*r,0,Math.PI*2);c.fill()}
      else c.fillRect(-r+2,-r*.57+2,2*r-4,r*1.14-4)
      text(0,.037*r,['★','☼','✿','☮','●','♫','✦','✶','∞','•'][i%10],Math.round(r*1.25),k===0||k===1||k===6?coal:cream,r*1.72)
      c.restore()
    }
  }
  c.fillStyle='#701e20';c.fillRect(501,0,523,265)
  c.save();c.translate(762,147);c.rotate(-.072)
  text(2,5,'Ġugar!',111,'#51211c',421,'bold Georgia')
  text(0,0,'Ġugar!',111,'#f7b74a',421,'bold Georgia')
  c.restore()
  text(762,227,'H A N G O U T   &   B A R',23,cream,366,'bold Arial')
  for(let j=0;j<2;j++){
    const x=632+j*257
    c.fillStyle='#232b29';c.fillRect(x-125,282,250,385)
    c.strokeStyle='#738681';c.lineWidth=2;c.strokeRect(x-117,290,234,369)
    const lines=j?['MORE','Seating','DOWN','STAIRS','↓']:['We have','BEER','colder than','your ex’s','heart']
    const heights=j?[36,54,38,42,70]:[38,71,32,43,49]
    for(let i=0;i<lines.length;i++){
      c.save();c.translate(x,338+i*69);c.rotate((random()-.5)*.13)
      text(0,0,lines[i],heights[i],i===1||i===4?'#e0ba62':'#e8e6d1',213,i%2?'bold Georgia':'italic Georgia')
      c.restore()
    }
  }
  c.fillStyle='#f4ead5';c.fillRect(526,702,211,120)
  text(631,765,'89A',80,'#293b54',186)
  c.fillStyle='#f4ead5';c.fillRect(771,702,211,120)
  text(877,765,'90',84,'#293b54',186)
  const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const mat=new T.MeshStandardMaterial({map,name:'Ġugar timber and chalk',roughness:.84,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.11})
  return (a,b,width,h)=>[mat,1024,1024,[a,b,a+width,b,a+width,b+h,a,b+h]]
}

function gugar(w,f,u,y){
  const {box}=f,paint=gugarPaint(),red=0x9c2923,highlight=0xbe3d2b,rim=0x5b211c
  const soot=0x262829,weathered=0x856348,oak=0xb58453
  // The red entrance and crossed iron balcony are visible just downhill
  // of the ochre hood in Mortel's March view. Keep the blind furled.
  gugarEntries(w,f,u,y,paint(775,707,201,111))
  box(u,y-.029,.182,1.882,.264,.36,'dark')
  box(u,y+.121,.267,1.89,.064,.208,pale)
  box(u,y+.054,.114,1.791,.057,.141,'paving')
  const sign=paint(506,3,511,259)
  surface(f,sign,u,y+2.372,.215,1.764,.788,null,.701)
  for(let i=0;i<22;i++){
    const a=i*Math.PI/22,b=(i+1)*Math.PI/22
    const dx=.904*(Math.cos(b)-Math.cos(a)),dy=.718*(Math.sin(b)-Math.sin(a))
    const cx=u+.904*Math.cos(a)+dx/2,cy=y+2.454+.718*Math.sin(a)+dy/2
    box(cx,cy,.16,Math.hypot(dx,dy)+.012,.078,.191,red,Math.atan2(dy,dx))
  }
  box(u,y+2.391,.147,1.877,.097,.238,highlight)
  for(const s of sides){
    const a=u+s*1.119
    box(u+s*.864,y+1.244,.123,.094,2.326,.249,oak)
    box(u+s*.821,y+1.244,.219,.034,2.326,.069,weathered)
    box(a,y+1.286,.131,.503,2.243,.126,red)
    surface(f,paint(s<0?3:249,3,239,1014),a,y+.201,.201,.468,2.168)
    for(const t of sides){
      box(a+t*.239,y+1.285,.211,.035,2.244,.061,highlight)
      box(a,y+1.285+t*1.078,.21,.512,.058,.05,rim)
    }
    for(const h of [.358,.818,2.254])box(a-s*.214,y+h,.236,.151,.047,.048,soot)
    const h=y+(s<0?1.084:.995),board=s<0?u-1.785:a,b=s<0?.626:.439
    box(board,h+.347,.255,b+.038,.736,.054,weathered)
    surface(f,paint(s<0?510:767,286,243,377),board,h,.288,b,.697)
    for(const v of [-.012,.718])box(board,h+v,.294,b+.056,.033,.054,rim)
    // Side anchors below the rolled cream awning.
    box(u+s*1.25,y+3.221,.181,.062,.213,.344,iron)
    box(u+s*1.235,y+2.937,.195,.022,.705,.024,iron,0,.487)
  }
  const unit=u-1.842
  box(unit,y+2.696,.225,.832,.814,.404,0xc2b79d)
  box(unit,y+2.69,.434,.72,.68,.033,0x534f46)
  for(let j=0;j<16;j++)box(unit,y+2.38+j*.041,.463,.737,.023,.058,0xd4c9ae,0,.293)
  for(const s of sides)box(unit+s*.291,y+2.249,.244,.057,.054,.482,iron)
  box(u-1.527,y+2.106,.089,.228,.151,.107,pale)
  surface(f,paint(529,706,205,112),u-1.527,y+2.041,.15,.218,.131)
  const roll=new T.CylinderGeometry(.099,.099,2.632,10).rotateZ(Math.PI/2)
  f.solid(u,y+3.276,.326,roll,0xd4c7ac)
  for(let i=-8;i<=8;i++){
    box(u+i*.15,y+3.164,.389,.151,.123,.031,0xe3d7bf)
    f.ball(u+i*.15,y+3.099,.386,.077,.046,.025,0xe3d7bf,6)
  }
  // Short stone slab, crossed wrought-iron returns and central ring.
  const base=y+3.738
  surround(f,u,base+.063,1.28,2.623,shopRun([105,2628,124,2627,97,2778,79,2788]))
  for(let k=-9;k<=9;k++)box(u+k*.059,base+1.363,.14,.061,2.445,k%2?.034:.019,k%2?0xd8cfb9:0xbcb59f)
  for(const h of [.126,1.768,2.623])box(u,base+h,.18,1.244,.059,.049,0x594a35)
  for(const x of [-.603,0,.603])box(u+x,base+1.367,.178,.05,2.57,.048,0x68583e)
  glass(w,f,u,base+.172,.21,1.164,2.379)
  for(const s of sides){
    box(u+s*.913,base+1.317,.139,.512,2.57,.159,0x5f5236)
    for(let j=0;j<26;j++)box(u+s*.913,base+.125+j*.095,.242,.463,.081,.029,0x807051,0,.334)
    box(u+s*.807,base-.29,.242,.194,.226,.551,stone,0,.423)
    box(u+s*1.191,base+.516,.517,.038,1.012,.047,soot)
    for(const h of [.101,1.033])box(u+s*1.191,base+h,.504,.053,.048,.963,soot)
    for(const t of sides)box(u+s*1.191,base+.557,.514,.025,1.29,.028,soot,0,t*.78)
  }
  box(u,base-.089,.489,2.514,.195,1.094,stone)
  box(u,base+.012,.488,2.564,.063,1.134,pale)
  for(const h of [.108,.171,.958,1.042])box(u,base+h,.999,2.442,.041,.054,soot)
  for(const k of [-2,-1,1,2])box(u+k*.593,base+.544,1,.034,1.052,.038,soot)
  for(let k=-1.5;k<=1.5;k++)for(const sign of sides)
    box(u+k*.593,base+.561,1+sign*.012,.03,.984,.025,soot,sign*.643)
  f.solid(u,base+.56,1.041,new T.TorusGeometry(.132,.019,5,21),soot)
  // Stool and two small timber tables folded close to the house. Legs
  // meet the stepped paving independently on the downhill side.
  for(const [offset,height,width,tint]of [[1.594,.451,.315,0x427463],[-1.072,.442,.337,red],[-1.627,.558,.438,0x99372c]]){
    const x=u+offset,d=.264,z=landing(w,f,x,d)+height
    for(let i=-1;i<=1;i++)box(x+i*width/3,z,d,width/3-.005,.044,.368,tint)
    for(const s of sides){
      const v=x+s*(width/2-.061)
      for(const t of sides){
        const bottom=landing(w,f,v,d+t*.121)
        box(v,(z+bottom)/2,d+t*.121,.048,z-bottom,.049,weathered)
      }
      box(x,z-.083,d+s*.121,width-.052,.073,.046,weathered)
      box(v,z-.195,d,.045,.039,.274,weathered)
    }
    w.block(...f.at(x,d),width,.366,f.yaw,height+.033)
  }
}
export function silversmithRow(w,f,top){
  // The bright red door beside the silver workshop follows the June view.
  const {box,L}=f
  cornice(f,top)
  ardnael(w,f,top)
  whiteBridge(w,f,top)
  paintedUpper(w,f,top)
  paintedLower(w,f,top)
  // The corner photographs close the row with the café itself. The
  // round grille over the timber door takes up most of its first bay.
  for(const [offset,n,grille] of [
    [30.756,null,true],[34.602,3,false],[barOffset-2.477,null,true],
    [barOffset,null,false],[barOffset+3.212,0,false]
  ]){
    const x=L-offset,g=f.grade(x),sill=g+4.118
    if(offset===30.756)elmoFire(w,f,x,g)
    else if(offset===barOffset)gugar(w,f,x,g)
    if(n!==null)gallery(w,f,x,sill,2.681,2.767,n,.959,4)
    for(let a=sill+3.991;a<top-2.941;a+=3.731){
      if(offset===30.756&&a===sill+3.991)gallery(w,f,x,a,2.749,2.48,3,.845)
      else{
        surround(f,x,a,1.285,2.32,grille?sash:shutters,pale)
        if(grille){
          for(let k=-4;k<=4;k++)box(x+k*.163,a+.422,.276,.022,.859,.03,iron)
          box(x,a+.869,.274,1.49,.052,.073,iron)
        }
      }
    }
  }
}
// The street tablet, red direction plate and silver display are on the
// St Dominic return, not above the shop’s Republic Street entrance.
export function silversmithReturn(w,f,top){
  const y=f.grade(.25),{box}=f
  box(3.309,y+1.531,.01,6.615,3.323,.091,'light')
  for(const h of [3.284,3.443])box(3.309,y+h,.061,6.622,.125,.297,pale)
  for(const [x,h,b,t,q]of [
    [.658,4.058,.818,.438,[452,408,503,417,504,444,452,433]],
    [.585,2.401,.866,.737,[449,523,494,522,512,576,455,578]],
    [.77,1.249,.633,.986,[486,596,516,592,517,671,490,679]]
  ]){
    box(x,y+h+t/2,.122,b+.042,t+.045,.177,h<2?ink:stone)
    surface(f,signDetail(q),x,y+h,.219,b,t)
  }
  for(let j=0;j<2;j++){
    const x=3.126+j*2.339
    surround(f,x,f.grade(x)+.143,1.298,2.763,j?sideDoor:shutters)
    for(let z=y+4.35;z<top-2.72;z+=3.881)surround(f,x,z,1.24,2.261,j?sash:shutters)
  }
}
// St Ursula Street. The long enamel lettering faces the approaching
// pedestrian on either side of a narrow iron case.
export function harbourHotel(w,f,top){
  const {box}=f
  // The view up this same flight records the shaded upper shutters.
  const louvre=['va-steps',285,380,[45,84,53,93,53,116,45,110]]
  cornice(f,top)
  for(let i=0;i<5;i++){
    const x=(i+.5)*f.L/5,y=f.grade(x)
    const door=harbour(i===0?[28,192,65,187,61,313,24,332]:[78,248,105,246,104,303,76,308])
    surround(f,x,y+.099,1.65,3.175,door,pale,true)
    for(let g=y+4.24,k=0;g<top-2.917;g+=3.583,k++){
      if(k===0&&i!==2){
        gallery(w,f,x,g,2.644,2.421,9,.961)
        box(x,g+.318,.997,2.664,.748,.089,0xcab792)
      }else surround(f,x,g,1.302,2.227,i===2?louvre:sash)
    }
  }
  const x=4.892,y=f.grade(x)
  blade(w,f,x,y+7.693,1.021,.491,sign([68,19,107,5,102,22,68,34]),1.487)
  blade(w,f,x,y+3.715,.679,3.982,sign([68,38,93,30,89,180,66,179]),1.411)
  blade(w,f,x,y+3,.895,.509,sign([54,190,88,191,86,208,54,207]),1.408)
  blade(w,f,x,y+2.371,1.259,.304,sign([29,235,79,241,79,254,29,248]),.851)
}
// OSM way 699411791 records the full count. Keep the Melita and
// St John crossings level across the road. The exact tread spacing
// between these two landings is estimated from the photographed flight.
export const ursulaStairs={start:247.423,end:346.523,count:142}
export function ursulaPaving(w){
  const {start,end,count}=ursulaStairs
  const run=(end-start)/count,p=[],uv=[],indices=[]
  // Pixel rows in the 434 × 651 proof of su-harbour. Sample the flat
  // tread, chipped arris and riser separately on each course. Divide
  // the central worn path from the drier stone against the walls.
  const rows=[[599,626,630,637],[570,586,589,597],[545,559,562,569],
              [530,537,539,544],[514,521,523,527]]
  const right=x=>x<300.27?2.371-.0129*(x-248):
    x<321.03?1.719+.012*(x-300):2.112+.032*(x-321)
  function strip(i,d,side){
    const a=start+run*i,b=a+run
    const z=x=>ursulaAxis(x)+d
    const upper=w.ground(a,z(a))+.019,lower=w.ground(b,z(b))+.019
    const wear=(1-Math.min(1,Math.abs(d)/.921))*.015
    const lip=Math.min(upper-.009,lower+.143)-wear
    const edge=side?.005:0
    return [[a,upper-edge,z(a)],[b-.033,lip-edge,z(b-.033)],
      [b,lip-.016-edge,z(b)],[b,lower-.047,z(b)]]
  }
  for(let i=0;i<count;i++){
    const x=start+(i+.5)*run
    const [a,b,c,d]=rows[(i*13+Math.floor(i/7))%rows.length]
    const h=[a,b,c,d],flip=(i%4===0||i%4===3)
    // Interpolate through joints across the crown of the flight. The
    // ends extend just into the walls, including at the narrow bend.
    const layout=[[-2.99,284],[-2.066,423],[-1.097,352],[-.716,304],
      [-.338,248],[.076,185],[.506,117],[1.16,29],[right(x)-.094,111],[right(x)+.399,35]]
    for(let j=1;j<layout.length;j++){
      const [l,lu]=layout[j-1],[r,ru]=layout[j]
      const left=strip(i,l,j===1),rightEdge=strip(i,r,j===layout.length-1)
      for(let k=0;k<3;k++){
        const n=p.length/3
        p.push(...left[k],...rightEdge[k],...rightEdge[k+1],...left[k+1])
        for(const [u,v] of [[lu,h[k]],[ru,h[k]],[ru,h[k+1]],[lu,h[k+1]]])
          uv.push((flip?434-u:u)/434,1-v/651)
        indices.push(n,n+1,n+2,n,n+2,n+3)
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(indices);g.computeVertexNormals()
  w.mesh(g,'su-harbour')
}
