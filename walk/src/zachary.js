import {johnUpper} from './cathedralSquare.js'
import * as T from 'three'
import {annaFrame,annaPipe,annaWire} from './annaStreet.js'
import {glass,surface} from './storefront.js'
import {arc,crown,pediment,pier} from './merchantsStone.js'
import {shopText,trim,shutters,ironRail,consoleBracket,timberGallery,gallerySlab} from './melitaShops.js'

// St Zachary, the side facing Grand Harbour. At the mouth of the
// square the last four doors change to the rusticated arcade order.
const bowHouse=1245618278,arcade=1245618279,row=540662453
const plans={
  [bowHouse]:[
    [.986,1.143,.638,3.091,'door'],[2.972,2.298,1.286,3.233,'bazaar'],
    [5.321,2.013,3.317,3.338,'bap'],[7.85,1.796,1.071,3.207,'wood']
  ],
  [arcade]:[
    [1.19,1.722,1.312,3.334,'shop'],[4.162,3.592,.571,3.409,'gold'],
    [8.018,3.108,3.087,3.548,'coliseum'],[11.326,2.652,2.023,3.286,'geox'],
    [13.705,1.363,1.206,3.128,'challenger']
  ],
  [row]:[
    [1.832,3.188,2.076,3.278,'scent'],[4.431,1.129,.576,2.817,'door'],
    [6.847,2.633,1.981,3.272,'boutique'],[10.012,2.607,.697,3.286,'blush'],
    [13.102,2.478,.918,3.067,'linen'],[15.477,1.214,.675,2.721,'door'],
    [18.637,2.645,1.676,3.598,'arch'],[22.212,2.633,.712,3.55,'shutter'],
    [25.911,2.768,1.764,3.522,'arch'],[29.457,2.638,1.363,3.541,'shutter']
  ]
}
const S=[-1,1],stone='stone',pale='light',black=0x191919,umber=0x453a30,
  zinc=0x77746a,cream=0xece6d7,white=0xf9f7e9,gold=0xb59a63,pewter=0x525551,
  spruce=0x22423d,pine=0x375047,sage=0x676f55
const bow=q=>['zak-bow',769,1030,q]
const panes=[bow([260,93,337,124,343,195,259,161]),bow([347,133,408,158,411,223,347,201]),
  bow([219,383,300,398,293,505,206,491]),bow([363,443,449,454,452,537,361,534])]
const section=(id,e)=>e===(id===row?7:1)?plans[id]:undefined
export const zacharyRoof=id=>id===bowHouse?16.733:id===arcade?16.451:undefined
export const zacharyCuts=(id,e)=>section(id,e)?.map(a=>a.slice(0,4))

function aperture(f,x,y,b,h,open=false,col=spruce){
  f.box(x,y+h/2,.054,b+.131,h+.13,.139,'dark')
  surface(f,panes[Math.round(x)%4],x,y,.133,b,h)
  trim(f,x,y+h*.5,.145,b,h,.075,col)
  f.bar(x,y+h*.5,.158,.066,h,.072,col)
  f.bar(x,y+h*.67,.158,b,.046,.063,col)
  for(const s of S)f.box(x+s*(b/2+.107),y+h*.5,.056,.134,h+.235,.188,pale)
  f.box(x,y-.093,.121,b+.431,.176,.308,stone)
  f.box(x,y+h+.096,.092,b+.425,.153,.241,pale)
  if(col!==zinc)shutters(f,x,y,.224,b,h,col,open)
}

// Each profile is a continuous ogee in plan. Bend both the photographed
// joinery and the three projecting beads around the same bowed centre.
function bay(f,x,y){
  const b=3.41,h=2.831
  const bulge=t=>.361/(1+Math.exp((Math.abs(t-.5)-.204)*54))
  const d=t=>.822+bulge(t)
  function board(offset,ht,thick,c,extra=0){
    const geo=new T.BoxGeometry(b+extra,ht,thick,48,1,1),a=geo.attributes.position
    for(let j=0;j<a.count;j++)a.setZ(j,a.getZ(j)+d(.5+a.getX(j)/b))
    geo.computeVertexNormals()
    f.solid(x,y+offset,0,geo,c)
  }
  // The inner block closes the underside and the tip of the centre
  // console projects proud of the two scrolled side supports.
  f.box(x,y-.136,.407,b+.126,.239,.878,stone)
  board(-.146,.244,.821,pale,.175)
  board(-.026,.08,.927,stone,.247)
  for(const s of S){
    const u=x+s*1.42
    consoleBracket(f,u,y-.275,.906,.353,.5)
    f.column(u,y-.44,.741,.172,.128,.235,pale,12)
    for(const a of S)f.solid(u+a*.179,y-.401,.758,new T.TorusGeometry(.088,.024,6,16).rotateY(Math.PI/2),pale)
    f.ball(u,y-.701,.175,.126,.137,.121,pale,12)
  }
  consoleBracket(f,x,y-.237,1.23,.495,.62)
  // Sample just the carved stone, tapering around the hair and chin.
  // The dark underside of the slab must not appear on the silhouette.
  const profile=[
    [-.846,.057,1.017,.071,433,886,22],
    [-.769,.151,1.095,.106,438,865,41],
    [-.672,.182,1.108,.118,445,842,44],
    [-.614,.096,1.174,.092,462,836,21],
    [-.593,.121,1.159,.159,464,830,21],
    [-.544,.135,1.149,.177,463,819,23],
    [-.504,.148,1.139,.181,460,808,24],
    [-.437,.163,1.122,.155,458,797,28],
    [-.369,.165,1.117,.147,454,791,31],
    [-.312,.108,1.116,.096,454,787,21],
    [-.294,.018,1.104,.041,454,784,6]
  ]
  const g=new T.PlaneGeometry(1,1,22,50),{position,uv}=g.attributes
  for(let i=0;i<position.count;i++){
    const t=(uv.getX(i)-.5)*Math.PI,r=uv.getY(i)*10,k=Math.min(9,Math.floor(r))
    const [v,radius,z,depth,cx,cy,w]=profile[k].map((n,j)=>n+(r-k)*(profile[k+1][j]-n))
    const l=Math.sin(t),nose=.042*Math.exp(-((l/.19)**2+((v+.522)/.037)**2))
    position.setXYZ(i,radius*l,v,z+depth*Math.cos(t)+nose)
    uv.setXY(i,(cx+w*l)/769,1-cy/1030)
  }
  g.computeVertexNormals()
  // The proof was exposed for open sky. Recover the shaded limestone
  // independently of the painted timber, using the same original pixels.
  const relief=f.w.mats['zak-bow'].clone()
  relief.name='zak-bow · stone'
  relief.customProgramCacheKey=()=>'zachary-limestone'
  relief.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      float luma=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      diffuseColor.rgb=vec3(.88,.74,.52)*clamp(.18+2.18*sqrt(luma),.22,1.1);
    `)
  }
  f.solid(x,y,0,g,relief)
  f.ball(x,y-.543,1.051,.138,.245,.141,pale,14)
  for(const s of S)for(let j=0;j<6;j++)
    f.ball(x+s*(.128+.028*Math.sin(j)),y-.386-j*.056,1.097-j*.004,.051,.066,.065,stone,9)
  for(const [a,z,q] of [[.107,1.003,[164,510,658,671,688,786,143,662]],
    [1.053,2.735,[204,304,600,469,661,666,163,494]]])
    surface(f,bow(q),x,y+a,.424,b,z-a,t=>d(t))
  for(const [v,ht,t,c]of [[.041,.107,.923,spruce],[.16,.066,.916,spruce],[1.013,.131,.949,spruce],
    [2.097,.068,.928,spruce],[2.753,.142,.967,spruce],[2.903,.129,1.093,0x602f34]])board(v,ht,t,c)
  for(const t of [0,.226,.291,.505,.709,.774,1])
    f.bar(x+b*(t-.5),y+1.895,d(t)+.446,.069,1.715,.083,spruce)
  for(const s of S){
    const u=x+s*(b*.5-.023)
    f.bar(u,y+h*.5,.639,.077,h,1.274,pine)
    f.bar(u+s*.041,y+1.868,.663,.025,1.51,.959,0x555659)
    f.bar(u+s*.061,y+1.867,.68,.061,1.505,.052,spruce)
  }
}

function upper(f,id,top){
  const y=f.grade(2)
  if(id===bowHouse){
    for(const a of [.46,8.972])pier(f,a,y+3.281,top-y-3.626,.61,.176)
    for(const x of [2.032,7.973]){
      aperture(f,x,y+4.517,1.548,2.477)
      aperture(f,x,y+8.808,1.623,2.266,true,zinc)
      pediment(f,x,y+3.593,2.117,.301,false,.149)
      f.ball(x,y+7.399,.164,.121,.137,.101,pale,12)
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4
        f.ball(x+.203*Math.cos(a),y+7.399+.138*Math.sin(a),.141,.073,.078,.064,stone,9)
      }
    }
    crown(f,0,f.L,y+8.148,.321)
    bay(f,5.321,y+4.347)
    timberGallery(f,5.321,y+8.224,3.81,5,spruce,2)
    for(const x of [2.056,5.173,7.982])aperture(f,x,y+12.303,1.476,1.196,false,zinc)
  }else if(id===arcade){
    aperture(f,1.046,y+4.375,1.122,2.302,true)
    timberGallery(f,4.067,y+4.137,3.678,5,0x2f413e)
    aperture(f,8.052,y+4.074,1.548,2.48,false,pewter)
    gallerySlab(f,8.033,y+4.068,2.965,.639,2)
    // The white cast-iron guard between the two timber rooms.
    for(const h of [.041,.19,.984])f.bar(8.033,y+4.053+h,.708,2.945,.039,.042,cream)
    for(let i=0;i<=16;i++){
      const u=6.577+i*.182
      f.bar(u,y+4.566,.708,.023,.967,.025,cream)
      if(i<16)for(const v of [4.218,4.918])f.solid(u+.091,y+v,.713,new T.TorusGeometry(.081,.011,4,10),cream)
    }
    timberGallery(f,11.209,y+4.144,2.792,4,pine,2)
    for(const a of [1.558,4.412,11.385,13.722]){
      aperture(f,a,y+8.216,1.405,2.441,a!==13.722,pewter)
      ironRail(f,a,y+8.184,1.555,.281)
    }
    timberGallery(f,7.956,y+8.113,5.277,7,sage,2)
    for(const a of [1.499,4.334,7.976,11.307,13.596])aperture(f,a,y+11.848,1.206,1.28,false,zinc)
    pediment(f,11.371,y+10.934,2.079,.413,false)
    annaPipe(f,12.977,y,12.414)
  }else{
    // The high rim of the square continues west on this side of Zachary.
    f.box(f.L/2,(17.664+top)/2,-4.735,f.L,17.664-top,9.469,stone)
    for(const a of [4.317,10.643]){
      aperture(f,a,y+4.388,1.347,2.122,true,zinc)
      aperture(f,a,y+8.616,1.562,2.061,false,pine)
      ironRail(f,a,y+4.359,1.688,.481,true)
    }
    timberGallery(f,7.412,y+4.238,2.814,4,pine,2)
    timberGallery(f,7.452,y+8.133,3.783,5,sage,2)
    for(const a of [1.693,7.492,13.809])aperture(f,a,y+12.077,1.768,1.939,a===7.492,zinc)
    const join=16.8
    pier(f,join-.09,y+.003,14.624,.523,.191)
    crown(f,0,join,17.664,.412)
    crown(f,0,join,14.833,.294)
    f.box((join+f.L)/2,18.032,-4.735,f.L-join,.736,9.469,stone)
    johnUpper(f,{a:join,b:f.L,cuts:plans[row].slice(6),long:true,wing:false,end:false,left:false})
    return
  }
  crown(f,0,f.L,top,.412)
  crown(f,0,f.L,top-2.831,.294)
}

const signs={
  bazaar:['RIO BAZAAR','',0x675047,'#e5d6bc'],
  coliseum:['C O L I S E U M','SHOPPING   ARCADE',white,'#242120'],
  gold:['GOLD PRICE MALTA','We Buy Gold',0xedb91a,'#151416'],
  geox:['GEOX','',0x343432,'#cccac2'],challenger:['CHALLENGER','FITNESS CENTRE',0xcd1428,'#fff'],
  scent:['SCENTONIQ','',0x17191c,'#deb750'],blush:['Blush Babes','Lingerie',cream,'#b92852']
}
function sign(f,x,y,b,k){
  const spec=signs[k]
  if(!spec)return
  const [t,n,bg,fg]=spec,arcade=k==='coliseum',height=arcade?.831:k==='challenger'?.888:.629
  const w=b+(arcade?.251:.106),v=y+height*.5
  f.bar(x,v,.114,w,height,.257,bg)
  trim(f,x,v,.251,w-.06,height-.061,.027,bg)
  if(arcade){
    for(let i=0;i<4;i++)f.bar(x,v-.339+i*.215,.244,w-.07,.012,.012,0xa59b8d)
    for(const s of S)f.bar(x+s*(w*.5-.114),v+.444,.116,.27,.125,.244,bg,-s*.511)
  }
  shopText(f,x,v+(n?.132:0),.278,w*(k==='geox'?.559:.828),height*.66,t,fg,null,
    k==='blush'?'italic bold 1em Georgia':k==='bazaar'?'italic 1em Georgia':arcade?'bold 1em Georgia':k==='scent'?'1em Georgia':'bold 1em Arial')
  if(n)shopText(f,x,v-.167,.279,w*.659,.244,n,fg)
}
function cage(f,x,y,b,d,h){
  const n=Math.ceil(b/.233)
  for(let i=0;i<=n;i++){
    const u=x+b*(i/n-.5)
    f.bar(u,y+h*.5,-d,.029,h,.052,pewter)
    if(i===n)break
    for(let j=0;j<6;j++){
      const len=b/n,v=h/6
      f.bar(u+len/2,y+(j+.5)*v,-d+.024,.021,Math.hypot(len,v),.022,pewter,((j+i)%2?1:-1)*Math.atan2(len,v))
    }
  }
}

// The carved support above the historic sign locates the new entrance.
// The eight by three checkerboard stops at the folding door, ahead of
// the oak floor, low panelling and living wall of the entrance hall.
function bap(f,x,y,b,d){
  const sageTrim=0xb1b397,ivoryPaint=0xe1dacb,burgundy=0x531e19,porcelain=0xece6d9,merlot='#531e19',ebony=0x282220
  const tile=(b-.196)/8
  for(let i=0;i<8;i++)for(let j=0;j<3;j++)
    f.bar(x+(i-3.5)*tile,y+.071,-(j+.5)*tile,tile-.003,.046,tile-.003,(i+j)%2?0x96705a:porcelain)
  for(let i=0;i<12;i++)f.bar(x+(i-5.5)*b/12,y+.067,-(d+tile*3)*.5,b/12-.006,.043,d-tile*3,i%3?0x986341:0x895736)
  f.bar(x,y+.098,-1.141,1.257,.026,.536,0x45352b)
  // A folded leaf with a raised central vein. Stagger the rosettes
  // independently of the leaves at the two sides of the lettering.
  const leaf=new T.BufferGeometry()
  leaf.setAttribute('position',new T.Float32BufferAttribute([
    0,0,0, -.035,.061,.018, 0,.079,.041, .035,.061,.018,
    -.027,.114,.027, 0,.16,.004, .027,.114,.027
  ],3))
  leaf.setIndex([0,2,1,0,3,2,1,2,4,2,3,6,4,2,5,2,6,5])
  leaf.computeVertexNormals()
  function foliage(u,h,z,i){
    const [X,Z]=f.at(u,z)
    for(let k=0;k<6;k++){
      const a=k*2.4+i*1.115,r=.73+.42*Math.sin(i*52+k)**2
      const mat=[0x455c3d,0x23372b,0x707b4b,0x56603b,0x364531,0x2d443a][(k+i)%6]
      f.w.add(leaf,mat,X,h,Z,f.yaw,a,.39*Math.sin(k*19+i),r,r,r)
    }
    if(i%3===1)return
    const rose=i%5===0||i%5===2
    const v=u+.057*Math.sin(i*3.87),Y=h+.022*Math.cos(i*4.11)
    for(let k=0;k<7;k++){
      const a=i+k*.898
      f.ball(v+.029*Math.cos(a),Y+.029*Math.sin(a),z+.072+.006*Math.cos(3*a),
        .027,.028,.023,rose?0xdba6ad:0xe9deca,6)
    }
    f.ball(v,Y,z+.092,.03,.031,.026,rose?0xb97383:0xceae87,6)
  }
  for(const s of S){
    const u=x+s*(b*.5-.176)
    f.bar(u,y+1.196,-1.129,.079,2.21,.971,porcelain)
    for(const Y of [.21,.873,2.243])f.bar(u-s*.044,y+Y,-1.122,.035,.133,.929,ivoryPaint)
    for(const Y of [.35,1.36,2.083])f.bar(u,y+Y,-.623,.097,.133,.057,ebony)
    f.bar(u-s*.033,y+1.284,-1.244,.039,.639,.066,ebony)
    f.bar(u-s*.052,y+1.589,-1.126,.036,1.227,.733,0x928b74)
    const v=x+s*(b*.5-.071)
    f.bar(v,y+1.261,-.33,.119,2.443,.697,sageTrim)
    for(const offset of [.553,1.624])f.bar(v-s*.092,y+offset,.039,.159,.927,.136,0xdcc0ad)
    for(let i=0;i<9;i++){
      const t=i*.068
      foliage(v-s*t,y+3.213+.066*Math.cos(i*1.857),.377,i+(s>0?19:34))
    }
    f.bar(v,y+1.532,.143,.096,2.97,.124,0x243426)
    for(let j=0;j<36;j++){
      const a=j*2.4+s*.55
      foliage(v+.048*Math.sin(a),y+.117+j*.086,.233+.047*Math.cos(a),j+(s>0?42:79))
    }
  }
  // A return wall in perspective, with small brass lights in the greenery.
  f.bar(x,y+1.613,.158-d,b-.14,1.413,.117,0x39412a)
  for(let j=0;j<11;j++)for(let i=0;i<17;i++){
    const a=i*8.46+j*16.77
    f.bar(x+(i-8)*.122,y+1.05+j*.117,.242-d,.094,.169,.061,[0x586536,0x78804b,0x354b2f,0x465335][(j*3+i)%4],Math.sin(a))
  }
  for(const s of S){
    f.bar(x+s*.527,y+1.792,.306-d,.157,.243,.114,0x91623a)
    f.bar(x+s*.527,y+1.792,.376-d,.097,.186,.038,0xffe5a3)
  }
  f.bar(x,y+.524,.142-d,b-.124,.937,.114,0xc1b59c)
  for(const i of [-1,0,1])trim(f,x+i*.654,y+.529,.211-d,.596,.656,.033,porcelain)
  f.bar(x,y+.97,.237-d,b-.116,.084,.11,porcelain)
  f.bar(x,y+2.453,-d/2,b,.165,d+.083,ivoryPaint)
  for(const u of [-.63,0,.63])f.column(x+u,y+2.358,-.378,.044,.045,.029,0xffedcb,8)
  f.bar(x,y+2.832,.133,b+.118,.829,.289,porcelain)
  for(let i=0;i<24;i++){
    const t=(i+.5)/24-.5,rise=.127*Math.cos(t*Math.PI)
    f.bar(x+t*(b+.118),y+3.222+rise*.5,.133,(b+.118)/24+.001,.051+rise,.289,porcelain)
    f.bar(x+t*(b+.118),y+3.247+rise,.291,(b+.118)/24+.007,.057,.064,sageTrim,-.198*Math.sin(t*Math.PI))
  }
  for(const s of S)f.bar(x+s*(b*.5+.034),y+2.832,.296,.051,.856,.069,sageTrim)
  f.bar(x,y+2.418,.296,b+.127,.062,.083,sageTrim)
  f.bar(x+.791,y+1.374,.197,.24,.336,.066,ebony)
  shopText(f,x+.791,y+1.455,.238,.192,.061,'HAPPY HOUR')
  for(let k=0;k<4;k++)f.bar(x+.791,y+1.393-k*.037,.24,.114+k%2*.048,.008,.014,cream)
  shopText(f,x+.372,y+2.858,.347,1.016,.655,'BAP',merlot,null,'1em Georgia')
  for(const [Y,t]of [[2.804,'FILIPINO & KOREAN'],[2.724,'CUISINE']])
    shopText(f,x-.579,y+Y,.348,t.length>9?.612:.29,.082,t,merlot)
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4
    f.bar(x-.469+.044*Math.cos(a),y+2.953+.044*Math.sin(a),.35,.029,.075,.018,burgundy,a-1.571)
  }
  for(const s of S){
    f.column(x+.771*s,y+3.288,.417,.065,.061,.044,0x5e5f56,8)
    f.column(x+.771*s,y+3.264,.417,.049,.05,.012,0xfff8e6,8)
  }
  f.bar(x,y+3.433,.37,.14,.046,.098,0xfff6db)
  f.bar(x+.963,y+.533,.326,.024,1.082,.026,ebony)
  f.bar(x+.963,y+1.111,.336,.336,.42,.054,porcelain,0,-.24)
  shopText(f,x+.963,y+1.191,.381,.19,.09,'BAP',merlot)
  for(let j=0;j<6;j++)f.bar(x+.963,y+1.111-j*.023,.379+j*.006,.212-j%2*.045,.008,.008,umber)
}

function doorway(f,[x,b,d,h,k]){
  if(k==='bap')return bap(f,x,f.grade(x),b,d)

  const y=f.grade(x),closed=['shutter','blush','gold'].includes(k),arcade=k==='coliseum'
  const wood=['wood','door'].includes(k),glazed=!closed&&!wood&&!arcade
  const hue=k==='geox'?0x999790:k==='wood'?0x955c2b:k==='coliseum'?cream:black
  const arch=k==='geox'||k==='arch'||k==='shutter',rise=arch?.694:0
  f.box(x,y+.006,-d/2,b,.099,d+.053,arcade||wood?pale:'paving')
  f.bar(x,y+h*.5,-d+.038,b,h,.078,k==='challenger'?0x393536:0x52463c)
  for(const s of S){
    f.box(x+s*(b*.5+.07),y+(h-rise)*.5,.055,.14,h-rise,.213,arch||arcade?pale:stone)
    f.bar(x+s*(b*.5-.029),y+h*.5,-d*.5,.037,h,d,k==='scent'?black:wood?0x997f64:0xd0bda0)
    f.bar(x+s*(b*.5-.057),y+(h-rise)*.5,-.056,.078,h-rise,.134,hue)
  }
  if(arch){
    const spandrel=new T.Shape()
    spandrel.moveTo(-b/2,rise);spandrel.lineTo(b/2,rise)
    for(let i=0;i<=20;i++)spandrel.lineTo(b/2*Math.cos(i*Math.PI/20),rise*Math.sin(i*Math.PI/20))
    spandrel.closePath()
    f.solid(x,y+h-rise,-.36,new T.ExtrudeGeometry(spandrel,{bevelEnabled:false,depth:.389}),pale)
    arc(f,x,y+h-rise,.062,b,rise,.147,.266,stone)
  }
  if(closed){
    for(let i=0,N=Math.floor(h/.091);i<N;i++)
      f.bar(x,y+(i+.5)*h/N,-d+.151,b-.072,h/N-.007,.082,k==='gold'?0x787069:0x645e55,0,.135)
    f.bar(x,y+.053,-d+.198,b-.037,.065,.052,black)
  }else if(wood){
    const depth=-d+.113
    f.box(x,y+.104,-d/2,b,.279,d+.168,pale)
    surface(f,'oak',x,y+.224,depth,b-.081,h-.239)
    trim(f,x,y+h*.5,depth+.024,b-.08,h-.051,.068,hue)
    f.bar(x,y+h*.5,depth+.046,.04,h,.043,hue)
    for(const s of S)f.solid(x+s*b*.253,y+1.617,depth+.075,new T.TorusGeometry(.053,.012,5,12),black)
  }else{
    const hh=arcade?2.78:h-.316
    if(arcade){
      // Looking through the archway at the cream lobby and the ATM.
      f.box(x,y+1.513,-d+.091,b,3.027,.17,pale)
      for(const s of S){
        const u=x+s*.769
        f.bar(u,y+1.962,-d+.201,1.188,1.508,.054,white)
        trim(f,u,y+1.962,-d+.246,1.193,1.529,.036,umber)
        shopText(f,u,y+2.166,-d+.25,.945,.214,s<0?'COLISEUM':'WEDDINGBELLS','#886133',null,'1em Georgia')
      }
      f.bar(x+.728,y+.927,-d+.568,.903,1.869,.451,0x283955)
      f.bar(x+.728,y+1.206,-d+.809,.468,.379,.055,0x809ca7)
      shopText(f,x+.728,y+1.69,-d+.814,.532,.243,'ATM')
      for(const s of S)for(let i=0;i<3;i++)f.bar(x+s*1.331,y+1.387,-.219-i*.613,.322,2.781,.201,cream)
    }else{
      surface(f,k==='challenger'?'entry':k==='scent'?'gold':k==='geox'?'fashion':'mannequins',x,y+.102,-d+.089,b-.122,hh-.069)
      f.bar(x,y+.259,-d*.644,b-.148,.381,d*.525,umber)
      if(k==='scent'||k==='geox'||k==='shop'){
        for(let j=0;j<4;j++){
          const Y=y+.477+j*.434
          f.bar(x,Y,-d*.668,b-.166,.041,.413,cream)
          const n=Math.floor(b/(k==='scent'?.182:.463))
          for(let i=0;i<n;i++){
            const u=x+(i/(n-1)-.5)*(b-.486)
            if(k==='scent'){
              f.bar(u,Y+.116,-d*.668,.12,.188,.102,[gold,white,black,0xb47b4c][(i+j)%4])
              f.bar(u,Y+.234,-d*.668,.072,.052,.064,gold)
            }else{
              f.ball(u,Y+.096,-d*.611,.167,.064,.084,(i+j)%2?black:0xa36843,7)
              f.bar(u,Y+.041,-d*.611,.315,.035,.142,cream)
            }
          }
        }
      }
      if(k==='bazaar'){
        // The former grille folds away beside the clothing display.
        for(const s of S)cage(f,x+s*(b*.5-.184),y,.205,.126,h-.39)
        for(let j=0;j<4;j++){
          const u=x+(j-1.5)*.398,tint=[0x812237,0xe7d7b5,0xe5b9ab,0xd4c7ac][j]
          const base=y+.147+Math.sin(j*4.13)*.092
          f.column(u,base+.679,-.818,.123,.183,1.007,tint,9)
          f.ball(u,base+1.277,-.818,.194,.26,.101,tint,9)
          f.column(u,base+1.526,-.818,.061,.065,.124,cream,10)
          for(let i=0;i<11;i++)f.ball(u+.082*Math.sin(i*.445-2.225),base+1.39-.09*Math.cos(i*.445-2.225),-.915,.012,.014,.011,white,5)
        }
      }
      else if(glazed){
        glass(f.w,f,x,y+.108,-.097,b-.12,hh-.234)
        f.bar(x,y+hh*.5,-.092,.056,hh,.077,hue)
        f.bar(x,y+hh-.303,-.091,b-.099,.065,.104,hue)
        for(const s of S)f.bar(x+s*.081,y+1.106,-.036,.033,.522,.041,gold)
      }
    }
    for(let i=0;i<3;i++)f.column(x+b*(i-1)*.253,y+h-.114,-d*.531,.065,.076,.053,0xffedcb,8)
  }
  if(k==='geox'){
    surface(f,panes[2],x,y+h-rise,-.092,b,rise,null,rise)
    shopText(f,x,y+h-.387,.018,1.212,.417,'GEOX','#e0d9cc')
  }else sign(f,x,y+h-(k==='coliseum'?.559:.498),b,k)
  if(k==='gold')shopText(f,x+b*.5+.14,y+2.992,.171,.146,.188,'36','#282423')
}

export function zachary(w,face,id,e,top){
  const rows=section(id,e)
  if(!rows)return false
  const f=annaFrame(w,face)
  for(const r of rows)doorway(f,r)
  upper(f,id,top)
  // Lampholder above the shop line with the cable sagging between fixings.
  const x=id===bowHouse?.412:id===arcade?2.271:11.743,y=f.grade(x)+5.595
  annaWire(f,[[.034,y-.126,.171],[x,y,.218],[f.L-.053,y-.441,.157]],.014,black)
  f.bar(x,y+.248,.53,.037,.045,1.06,black)
  f.column(x,y+.106,1.018,.029,.027,.3,black)
  f.column(x,y-.046,1.018,.098,.26,.112,pewter,12)
  f.ball(x,y-.16,1.018,.12,.179,.12,cream,10)
  f.finish()
  return true
}
