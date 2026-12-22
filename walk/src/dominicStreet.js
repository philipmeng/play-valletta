import * as T from 'three'
import {glass,surface} from './storefront.js'
import plots from './peninsula.json' with {type:'json'}

// Triq San Duminku at Merchants Street. The three subjects face different
// ways. Keep their positions on the survey walls when the main block changes.
const stone='stone',pale='light',rough='rough',iron='iron'
const bone=0xe8dbbf,umber=0x5b3829,cream=0xf3ead2,old=0xb49b7a,shade=0x715748
const deep=0x6d191e,paint=0xa92125,dark=0x30251e,brass=0xc0914f
const both=[-1,1],pi=Math.PI
const lot=id=>plots.lots.find(v=>v[0]===id)[3]
const pane=['dm-niche',960,1280,[328,280,673,268,684,886,297,890]]
const board=['dm-plaque',1280,960,[210,135,1093,134,1051,721,278,795]]
const louvre=['do-corner',1280,1919,[58,523,121,423,113,782,32,871]]

function rod(f,a,b,r,m){
  const axis=new T.Vector3(...b).sub(new T.Vector3(...a))
  const g=new T.CylinderGeometry(r,r,axis.length(),5,1,true)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize()))
  f.solid(...a.map((x,i)=>(x+b[i])/2),g,m)
}
function bend(f,pts,r,m,n=14){
  const curve=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)))
  f.solid(0,0,0,new T.TubeGeometry(curve,n,r,5,false),m)
}

// The church in the glazing and the white hinges are visible in Pygar1954's
// oblique view. Re-project just the glass opening and give the robe, face,
// hand, book and dog slight depth behind an independently reflecting pane.
function niche(w,front){
  const ring=lot(730425532),[x,z]=ring[4],y=w.ground(x,z)+3.16
  const east=front(ring[3],ring[4]),north=front(ring[4],ring[5])
  for(const [wall,a] of [[east,east.L-.427],[north,.427]]){
    wall.box(a,y+1.21,.017,.853,6.89,.105,rough)
    for(let j=0;j<12;j++)wall.box(a,y-.54+j*.461,.074,.842,.429,.122,stone)
    wall.box(a,y+5.01,.116,.869,.114,.283,pale)
    wall.box(a,y+5.155,.127,.87,.196,.337,stone)
    wall.box(a,y+5.298,.157,.87,.095,.389,pale)
  }
  const a=Math.SQRT1_2,g=front([x+a,z+a],[x-a,z-a])
  const at=(u,v,d,b,h,t,m,r=0)=>g.box(1+u,y+v,d,b,h,t,m,r)
  // Return the sides deep enough to meet both original perimeter planes.
  at(0,.79,-.244,1.408,1.766,1.019,stone)
  for(const s of both){
    const u=.603*s
    at(u,.801,.262,.204,1.69,.108,old)
    for(let j=0;j<6;j++)at(u,.142+j*.267,.324,.184,.243,.079,stone)
    at(u,1.648,.331,.247,.074,.119,pale)
    at(s*.477,.819,.325,.069,1.668,.107,cream)
    at(s*.439,.819,.34,.015,1.612,.057,0xbba987)
    if(s>0)for(const v of [.22,1.44]){
      g.column(1.467,y+v,.393,.014,.014,.089,0xd8ccaf)
      at(.447,v,.381,.035,.038,.021,old)
    }
  }
  for(const v of [.026,1.626])at(0,v,.343,.979,.057,.078,cream)
  at(-.454,.707,.401,.015,.045,.027,iron)
  const relief=(u,v)=>{
    const bulge=(a,b,c,d)=>Math.exp(-(((u-a)/c)**2+((v-b)/d)**2))
    return .044*bulge(.55,.791,.082,.089)+.05*bulge(.55,.559,.32,.151)+
      .056*bulge(.456,.271,.18,.26)+.018*bulge(.13,.69,.1,.11)+.023*bulge(.719,.241,.16,.14)
  }
  surface(g,pane,1,y+.039,.271,.892,1.569,relief)
  glass(w,g,1,y+.047,.354,.884,1.565)
  for(const [v,h,b,d,m] of [[-.223,.15,1.607,.361,stone],[-.121,.063,1.698,.419,old],
    [-.061,.073,1.76,.454,pale],[-.009,.05,1.806,.494,shade],[1.723,.106,1.482,.387,stone],
    [1.793,.05,1.565,.404,pale]]){
    at(0,v,(d-.906)/2,b,h,d+.906,m)
  }
  // Paired stone consoles and a rounded shelf beneath the glazing.
  for(const s of both){
    const u=.653*s
    for(const [v,h,b,d] of [[-.341,.097,.313,.359],[-.448,.145,.26,.317],
      [-.568,.106,.25,.279],[-.686,.162,.246,.189],[-.811,.105,.23,.066],[-.895,.068,.21,.018]])
      at(u,v,(d-.713)*.5,b,h,d+.713,pale)
    for(const [v,r,d] of [[-.443,.084,.302],[-.622,.113,.213]])
      g.solid(1+u,y+v,d,new T.CylinderGeometry(r,r,.253,10).rotateZ(pi/2),pale)
    at(u,-.954,-.357,.244,.056,.738,old)
  }
  for(const [v,h,r,m] of [[-.212,.166,.289,stone],[-.12,.059,.326,old],[-.068,.066,.34,pale],[-.007,.048,.356,shade]])
    g.column(1,y+v,.251,r,r-.007,h,m,18)
  const roof=new T.Shape([[-.802,0],[.802,0],[0,.172]].map(p=>new T.Vector2(...p)))
  g.solid(1,y+1.801,-.739,new T.ExtrudeGeometry(roof,{depth:1.132,bevelEnabled:false}),pale)
  for(const s of both)for(const [v,h,t,m] of [[1.895,.048,1.227,pale],[1.941,.051,1.281,shade]])
    at(s*.405,v,-.184,.844,h,t,m,-s*.205)
  for(const [u,r] of [[1.885,.019],[1.914,.011]]){
    bend(g,[[u,y+4.97,-.693],[u+.06,y+3,-.695],[u,y+1.12,-.696],[u+.053,y+.32,-.694]],r,iron)
    for(let j=0;j<2;j++)g.solid(u+.066*j,y+.111,-.658,new T.TorusGeometry(.119,.009,4,15).scale(1,1.42,1),iron)
  }
}

function historyPanel(w,front){
  const ring=lot(141054695),g=front(ring[0],ring[1]).inset(1.15)
  const u=2.701,y=g.grade(u),metal=0x664233
  // The dark plate has one asymmetric foot and a pierced circular mark.
  g.box(u,y+1.054,.211,.846,.685,.058,metal)
  g.box(u+.206,y+.34,.211,.423,.774,.055,metal)
  g.box(u+.206,y+.015,.193,.445,.062,.259,metal)
  g.box(u,y+1.054,.247,.766,.573,.021,0xc5ae96)
  surface(g,board,u,y+.77,.261,.759,.569)
  g.solid(u+.248,y+.594,.243,new T.RingGeometry(.072,.089,18),0x382620)
  for(const s of both)g.box(u+.247+s*.028,y+.612,.244,.073,.018,.015,dark,-s*.87)
  g.box(u+.247,y+.556,.244,.017,.071,.017,dark)
}

function signs(w){
  const c=document.createElement('canvas'),k=c.getContext('2d')
  c.width=1024;c.height=768
  const ink='#242f39',rust='#9f2b30',ivory='#eee1be'
  k.textAlign='center';k.textBaseline='middle'
  const write=(txt,x,y,size,fill,max,family='Georgia')=>{
    k.font='bold '+size+'px '+family;k.fillStyle=fill;k.fillText(txt,x,y,max)
  }
  k.fillStyle=ivory;k.fillRect(0,0,1024,768)
  k.strokeStyle=rust;k.lineWidth=4;k.strokeRect(14,11,996,225)
  write('THE  OYSTER  GROTTO',512,104,96,ink,943)
  write('V A L L E T T A     •     M A L T A',512,191,36,rust,899)
  k.fillStyle=ink;k.fillRect(0,256,512,512)
  k.strokeStyle=ivory;k.lineWidth=6;k.beginPath();k.arc(256,512,235,0,2*pi);k.stroke()
  for(let i=-6;i<=6;i++){
    const t=i*.21
    k.beginPath();k.moveTo(256+i*1.86,584)
    k.quadraticCurveTo(256+105*Math.sin(t),559,256+122*Math.sin(t),540-102*Math.cos(t))
    k.stroke()
  }
  write('OYSTER',256,387,61,ivory,358)
  write('GROTTO',256,639,65,ivory,351)
  write('39B',637,351,122,ink,211)
  k.fillStyle='#ecede7';k.fillRect(525,451,489,308)
  k.fillStyle='#254881';k.fillRect(544,472,127,109)
  write('P',607,529,101,'white',116,'Arial')
  write('RESIDENTI',839,526,46,'#293a48',317,'Arial')
  for(let j=0;j<5;j++)for(let i=0;i<2;i++){
    k.fillStyle=j===0?rust:ink;k.fillRect(550+226*i,605+27*j,208-(j%3)*13,8)
  }
  const map=new T.CanvasTexture(c);map.anisotropy=8;map.colorSpace=T.SRGBColorSpace
  w.mats.dmSigns=new T.MeshStandardMaterial({map,side:T.DoubleSide,roughness:.83,name:'St Dominic Street lettering'})
}

function bottle(f,u,y,d,scale,i){
  const col=[0x52654a,0x383e20,0x6d3a27,0x2e433a][i%4]
  for(const [h,len,r,t,m] of [[.097,.194,.043,.043,col],[.207,.038,.018,.041,col],
    [.257,.069,.016,.017,col],[.294,.032,.018,.018,i%3?brass:deep],[.093,.083,.0437,.0437,i%3?cream:old]])
    f.column(u,y+h*scale,d,r*scale,t*scale,len*scale,m,7)
}
function tallTable(w,f,u,j){
  const d=.739,y=w.ground(...f.at(u,d)),tone=j?0x735039:0x876143
  const stool=0xd9d4c5
  for(const side of both){
    const v=u+.615*side,z=d+.062*Math.sin(u+side)
    const start=w.ground(...f.at(v,z))
    for(const a of both)for(const b of both){
      rod(f,[v+.152*a,start-.026,z+.152*b],[v+.103*a,start+.688,z+.103*b],.022,stool)
    }
    for(const s of both){
      f.box(v,start+.241,z+s*.132,.305,.035,.031,stool)
      f.box(v+s*.133,start+.248,z,.038,.03,.293,stool)
    }
    f.column(v,start+.709,z,.183,.177,.057,tone,12)
    f.column(v,start+.673,z,.161,.16,.019,stool,12)
  }
  for(const a of both)for(const b of both)f.box(u+.242*a,y+.492,d+.172*b,.053,1.038,.056,umber)
  for(const s of both)f.box(u,y+.277,d+s*.171,.517,.053,.039,umber)
  for(let k=-1;k<=1;k++)f.box(u,y+.998,d+.197*k,.759,.059,.193,k?tone:0x98704f)
  for(const s of both)f.box(u+s*.331,y+.945,d,.052,.067,.552,umber)
  // Tiny shell dishes, lemon, flutes and a bottle on separate surfaces.
  for(const s of both){
    const p=u+s*.219,r=d+.092*s
    f.column(p,y+1.037,r,.091,.068,.021,cream,10)
    for(const a of both)f.ball(p+.029*a,y+1.052,r,.028,.013,.041,0xa39a83,5)
    f.ball(p+.005,y+1.059,r-.046,.027,.015,.014,0xd9aa30,5)
    f.column(p,y+1.031,d-.142*s,.034,.034,.008,bone)
    f.column(p,y+1.075,d-.142*s,.005,.005,.088,bone,6)
    f.column(p,y+1.152,d-.142*s,.033,.02,.082,0xd1b46e,8)
    f.column(p,y+1.202,d-.142*s,.03,.033,.021,cream,8)
  }
  bottle(f,u,y+1.028,d-.08,.92,j)
  w.block(...f.at(u,d),1.65,.727,f.yaw)
}

// Flat leaf sprays are cut from triangles in local coordinates. The curved
// fronds, flowers and branch tips turn independently of the player's camera.
function greenery(w,f,u,d,climb=false){
  const y=w.ground(...f.at(u,d)),leafs=[0x344a2b,0x4a673b,0x657b42,0x3f603b]
  f.column(u,y+.207,d,.215,.148,.461,0x975736,12)
  f.column(u,y+.415,d,.238,.231,.079,0xad6541,12)
  f.column(u,y+.452,d,.212,.212,.013,0x3c3423)
  w.block(...f.at(u,d),.483,.482,f.yaw)
  if(!climb){
    for(let j=0;j<10;j++){
      const t=j*2.4,a=Math.cos(t),b=Math.sin(t),h=.644+(j%3)*.147
      const p=q=>[u+.459*a*q,y+.434+h*q*(2.37-1.48*q),d+.284*b*q]
      rod(f,p(0),p(.53),.016,leafs[j%4]);rod(f,p(.53),p(1),.011,leafs[(j+1)%4])
      for(let k=0;k<4;k++)for(const s of both){
        const [x,v,z]=p(.39+k*.147),l=.133-.012*k
        const q=new T.BufferGeometry()
        const vert=[x,v,z,x+l*a*.55-b*.021*s,v-.015,z+l*.55*b+a*.022*s,
          x+.136*a-l*b*s,v-.073,z+.081*b+.084*a*s]
        q.setAttribute('position',new T.Float32BufferAttribute(vert,3))
        f.solid(0,0,0,q,leafs[(j+k)%4])
      }
    }
    return
  }
  bend(f,[[u,y+.45,d],[u-.06,y+1.2,.347],[u+.06,y+2.086,.305],[u-.412,y+3.036,.321],
    [u-1.137,y+3.681,.368],[u-3.55,y+3.888,.329],[u-5.042,y+3.495,.29]],.029,umber,24)
  for(let j=0;j<53;j++){
    const t=j/52,v=y+1.51+2.3*Math.min(1,t*3.17)-Math.max(0,t-.73)*1.03
    const x=u-.09-5.085*t*t+.162*Math.sin(j*4.33),z=.392+.102*Math.sin(j*2.9)
    const p=v+.129*Math.sin(2.11*j)
    f.ball(x,p,z,.141,.112,.103,leafs[j%4],5)
    if(j%4>1||t<.24)continue
    for(let k=0;k<3;k++)f.ball(x+Math.cos(2.091*k)*.061,p-.092+.047*Math.sin(k*2.09),z+.074,.06,.051,.053,
      [0x9d2a52,0xc54169,0xdc607d][k],5)
  }
}

function redDoor(w,f,u){
  const y=f.grade(u),h=2.43,b=1.374
  const {box}=f
  box(u,y+1.242,.04,b+.39,2.64,.139,rough)
  box(u,y+h/2,.114,b,h,.043,0x211918)
  // Shelves are separate from the reflected street and recessed between
  // the two painted leaves. The rear of the business is outside the walk.
  for(const k of [0,1]){
    const v=y+1.128+.468*k
    box(u,v,.182,1.222,.047,.163,umber)
    box(u,v+.034,.181,1.209,.018,.173,brass)
    for(let j=-3;j<=3;j++)bottle(f,u+.156*j,v+.044,.18,1.022+.12*Math.cos(j*7),3+j+k)
  }
  box(u,y+.471,.171,1.232,.932,.119,umber)
  box(u,y+.934,.208,1.291,.062,.204,0xa3815a)
  for(let j=-5;j<=5;j++)box(u+j*.104,y+.447,.238,.036,.823,.021,0x6f452b)
  for(let j=-1;j<=1;j++){
    box(u+.372*j,y+2.316,.153,.009,.212,.011,iron)
    f.column(u+.372*j,y+2.2,.153,.04,.139,.131,brass,8)
    f.ball(u+.372*j,y+2.138,.159,.045,.052,.04,0xf7df98)
  }
  glass(w,f,u,y+.941,.293,1.245,1.436)
  for(const s of both){
    const a=u+s*(b/2+.369)
    box(u+s*.675,y+1.235,.212,.123,h+.061,.263,deep)
    box(u+s*.631,y+1.235,.312,.068,h+.033,.072,paint)
    box(a,y+h/2,.17,.61,h,.159,deep)
    box(a,y+h/2,.249,.573,h-.039,.055,paint)
    for(const [v,len] of [[.476,.767],[1.608,1.311]]){
      box(a,y+v,.277,.493,len,.027,deep)
      box(a,y+v,.294,.431,len-.061,.021,paint)
      for(const side of both)box(a+side*.206,y+v,.308,.015,len-.126,.012,0xb13433)
    }
    for(const v of [.296,2.13]){
      box(a-s*.173,y+v,.311,.219,.031,.022,dark)
      f.ball(a-s*.086,y+v,.323,.017,.017,.013,brass)
    }
    f.ball(a+s*.208,y+.927,.331,.028,.039,.028,brass)
  }
  box(u,y+.036,.175,b+.209,.139,.341,pale)
  box(u,y+2.435,.217,b+.153,.132,.278,paint)
  box(u,y+2.566,.149,b+.439,.163,.324,pale)
  box(u,y+2.667,.154,b+.556,.054,.38,old)
  box(u,y+2.715,.163,b+.631,.062,.436,stone)
  box(u-1.487,y+1.767,.112,.207,.146,.069,cream)
  surface(f,['dmSigns',1024,768,[522,259,765,259,765,444,522,444]],u-1.487,y+1.696,.15,.19,.144)
  // The rolled cloth is hung loose between two wall mounts.
  const cloth=new T.PlaneGeometry(2.294,.547,24,6),{position:p,uv}=cloth.attributes
  for(let j=0;j<p.count;j++){
    const s=uv.getX(j),v=uv.getY(j)
    p.setY(j,p.getY(j)-.046*Math.sin(pi*s));p.setZ(j,.026*Math.sin(s*33+v*.203)+.053*(1-v))
    uv.setXY(j,.003+.994*s,1-(5+(1-v)*236)/768)
  }
  cloth.computeVertexNormals()
  box(u,y+3.394,.255,2.521,.037,.038,iron)
  for(const s of both)box(u+s*1.226,y+3.393,.173,.04,.047,.29,iron)
  f.solid(u,y+3.127,.262,cloth,'dmSigns')
  const v=u+1.558,d=.679
  box(v,y+3.148,.053,.11,.639,.14,iron)
  box(v,y+3.388,.523,.042,.046,1.079,iron)
  rod(f,[v,y+3.051,.126],[v,y+3.392,.469],.022,iron)
  for(const s of both)box(v,y+3.307,d+s*.126,.017,.163,.017,iron)
  f.solid(v,y+2.951,d,new T.CylinderGeometry(.326,.326,.049,28).rotateZ(pi/2),brass)
  for(const s of both){
    const enamel=new T.CircleGeometry(.304,32),a=enamel.attributes.uv
    for(let j=0;j<a.count;j++)a.setXY(j,a.getX(j)*.492+.004,a.getY(j)*.656+.005)
    f.solid(v+s*.026,y+2.951,d,enamel.rotateY(s*pi/2),'dmSigns')
  }
}

function louvres(f,u,y,b,h,c,painted=false){
  const {box}=f
  box(u,y+h*.5,.082,b+.219,h+.179,.139,stone)
  box(u,y+h*.5,.16,b+.057,h+.061,.063,c)
  box(u,y+h*.5,.193,b-.108,h-.077,.029,0x2d2a25)
  if(painted){
    for(const s of both){
      const v=u+s*(b/4-.014)
      for(let j=0;j<16;j++)box(v,y+.107+j*(h-.197)/15,.215,b*.422,h*.042,.084,paint,0,.295)
      box(v,y+h*.465,.243,b*.443,.069,.078,deep)
    }
  }else surface(f,louvre,u,y+.042,.215,b-.082,h-.092)
  for(const k of [-1,0,1])box(u+k*(b/2-.016),y+h/2,.224,.059,h+.024,.074,c)
  for(const t of [0,h])box(u,y+t,.212,b+.061,.069,.083,c)
  box(u,y-.097,.132,b+.396,.134,.322,pale)
  box(u,y+h+.091,.111,b+.318,.147,.307,stone)
}
function home(f,u,y){
  const {box}=f,tone=0x486053
  box(u,y+1.371,.058,1.537,2.917,.166,stone)
  box(u,y+1.321,.151,1.319,2.66,.083,0x393028)
  for(const s of both){
    const a=u+.314*s
    box(a,y+1.164,.213,.614,2.321,.069,tone)
    for(const [v,h] of [[.428,.551],[1.498,1.257],[2.214,.077]]){
      box(a,y+v,.251,.474,h,.026,0x324439)
      box(a,y+v,.264,.418,h-.05,.023,tone)
    }
    f.solid(a,y+1.476,.312,new T.TorusGeometry(.063,.012,5,12),brass)
    f.ball(a,y+1.545,.302,.032,.032,.039,brass)
    for(const k of [-2,-1,0,1,2])box(a+k*.116,y+2.478,.214,.016,.331,.017,iron,.21)
  }
  box(u,y+2.343,.214,1.346,.086,.098,tone)
  box(u,y+2.739,.139,1.622,.114,.328,pale)
  box(u,y+.025,.162,1.454,.199,.354,rough)
}
function cornerHouse(w,f,top){
  // The weathered house has a fairly level roof above sloping thresholds.
  // Its exact light spacing and the adjoining residential door are inferred.
  const {box}=f,k=11.8
  box(k/2,(f.grade(k)+top)/2-.36,.006,k,top-f.grade(k)+.72,.034,stone)
  for(const [dy,h,d,m] of [[-.507,.088,.219,old],[-.369,.178,.302,pale],[-.212,.126,.355,stone],
    [-.077,.113,.396,pale],[.118,.308,.189,stone],[.318,.095,.238,pale]]){
    box(k/2,top+dy,d/2-.015,k+.028,h,d,m)
  }
  const u=2.943
  redDoor(w,f,u)
  louvres(f,u,f.grade(u)+4.117,1.269,1.622,deep,true)
  louvres(f,6.806,f.grade(6.806)+1.18,1.101,1.272,0x5f5d54)
  for(let j=-3;j<=3;j++)box(6.806+j*.166,f.grade(6.806)+1.812,.307,.023,1.32,.023,iron)
  for(const h of [1.23,2.38])box(6.806,f.grade(6.806)+h,.309,1.092,.038,.03,iron)
  home(f,9.956,f.grade(9.956))
  for(const v of [u,6.806,9.956])for(let j=0;j<3;j++){
    if(v===u&&!j)continue
    const y=top-10.049+j*3.238
    if(j===1&&v===9.956){
      for(const s of both){
        box(v+s*.812,y+.987,.416,.116,2.096,.839,0x655945)
        box(v+s*.866,y+1.307,.407,.046,1.239,.667,'glass')
        for(const d of [.107,.413,.704])box(v+s*.891,y+1.307,d,.041,1.303,.044,0x655945)
        box(v+s*.599,y-.202,.323,.231,.422,.698,pale)
        box(v+s*.599,y-.461,.173,.172,.179,.368,stone)
      }
      box(v,y-.046,.412,1.985,.168,.928,pale)
      box(v,y+.296,.445,1.728,.602,.825,0x716553)
      const g=f.inset(-.679)
      louvres(g,v,y+.617,1.596,1.375,0x706755)
      box(v,y+2.127,.464,1.981,.146,.981,0x615843)
    }else louvres(f,v,y,1.297,1.901,j?0x647276:0x536864)
  }
  bend(f,[[.033,top-7.253,.134],[2.2,top-7.365,.169],[5,top-7.482,.128],[9.113,top-7.38,.118],[k,top-7.26,.152]],.013,iron)
  for(const a of [8.395,8.497]){
    const y=f.grade(a)
    box(a,y+4.429,.109,.046,9.154,.054,a>8.4?old:shade)
    for(let j=0;j<5;j++)box(a,y+1.123+j*1.732,.131,.069,.039,.085,iron)
  }
  const y=f.grade(5.62)
  box(5.62,y+2.109,.151,.462,.313,.049,0x555251)
  surface(f,['dmSigns',1024,768,[526,453,1012,453,1012,756,526,756]],5.62,y+1.963,.18,.451,.295)
  tallTable(w,f,1.123,0);tallTable(w,f,4.837,1)
  greenery(w,f,6.013,.447,true);greenery(w,f,.292,.501)
}

export function dominicStreet(w,f,top,front){
  signs(w)
  cornerHouse(w,f,top)
  niche(w,front)
  historyPanel(w,front)
}
