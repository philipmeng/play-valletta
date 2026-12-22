import {boatStreet,shoreBuilding} from './capo.js'
import {merchantsEnd,merchantsEndCuts,merchantsEndRoofs} from './merchantsEnd.js'
import {pinto,pintoCuts,pintoRoofs} from './pinto.js'
import {pilar,pilarCuts,pilarRoofs} from './pilar.js'
import {barrakkaWest,barrakkaWestCuts,barrakkaWestRoofs} from './barrakkaWest.js'
import {landFront,landFrontCuts,landFrontRoofs} from './landFront.js'
import {centralBank,centralBankCuts,centralBankRoofs,centralBankHead} from './centralBank.js'
import {buildForecourt} from './forecourt.js'
import {parisot} from './parisot.js'
import {kiosks} from './forecourtPlan.js'
import {lvant,lvantCuts,lvantRoofs} from './lvant.js'
import {mediterran,mediterranCuts,mediterranRoofs} from './mediterran.js'
import {infirmaryCoast,infirmaryCoastCuts,infirmaryCoastRoofs} from './infirmaryCoast.js'
import {ibjar,ibjarCuts,ibjarRoofs} from './ibjar.js'
import {harbourTerrace} from './harbourTerrace.js'
import {barbaraOlives} from './barbaraOlives.js'
import {barklori} from './barklori.js'
import {barriera,barrieraCuts,barrieraRoofs} from './barriera.js'
import {liesse,liesseCuts,liesseRoofs} from './liesse.js'
import {lascaris,lascarisCuts,lascarisRoofs} from './lascaris.js'
import {pixkerija,pixkerijaCuts,pixkerijaRoofs} from './pixkerija.js'
import {mandraggWall} from './mandraggWall.js'
import {fortressBuilders,fortressBuildersCuts,fortressBuildersRoofs} from './fortressBuilders.js'
import {porticello,porticelloCuts,porticelloRoofs} from './porticello.js'
import {windmill,windmillCuts,windmillRoofs} from './windmill.js'
import {landing,ferryLanding,ferryLandingCuts,ferryLandingRoofs} from './ferryLanding.js'
import {arcadeParts,arcadeShell,arcadeLot,passageEnds} from './porticelloPlan.js'
import {stMark,stMarkCuts,stMarkRoofs} from './stMark.js'
import {mintHead,mintHeadCuts,mintHeadRoofs} from './mintHead.js'
import {admiralty,admiraltyCuts,admiraltyRoofs} from './admiralty.js'
import {carmelShore,carmelShoreCuts,carmelShoreRoofs} from './carmelShore.js'
import {carmelWest,carmelWestCuts,carmelWestRoofs} from './carmelWest.js'
import {zekkaSouth,zekkaSouthCuts,zekkaSouthRoofs} from './zekkaSouth.js'
import {johnMint,johnMintCuts,johnMintRoofs} from './johnMint.js'
import {guze,guzeCuts,guzeRoofs} from './guze.js'
import {luciaMint,luciaMintCuts,luciaMintRoofs} from './luciaMint.js'
import {bakeryRubino,bakeryRubinoCuts,bakeryRubinoRoofs} from './bakeryRubino.js'
import {zekkaStreet,patrickArch,zekkaCuts,zekkaRoofs} from './zekka.js'
import {gunpost} from './gunpost.js'
import {gendus} from './gendus.js'
import {bavaria,bavariaCuts,bavariaRoofs} from './bavaria.js'
import {bavariaApproach,bavariaApproachCuts,bavariaApproachRoofs} from './bavariaApproach.js'
import {bavariaShore,isBavariaShore} from './bavariaShore.js'
import {forniReturn,forniReturnRoofs,forniReturnCuts} from './forniReturn.js'
import {bullReturn,bullReturnRoofs,bullReturnCuts} from './bullReturn.js'
import {nicholasReturn,nicholasReturnRoofs,nicholasReturnCuts} from './nicholasReturn.js'
import {mintWest,mintWestRoofs,mintWestCuts} from './mintWest.js'
import {michaelHouses,michaelRoofs,michaelStreet,michaelCuts} from './michael.js'
import {dominicHill,dominicHillCuts,dominicHillRoofs} from './dominicHill.js'
import {ursulaHill,ursulaHillCuts,ursulaHillRoofs} from './ursulaHill.js'
import {ursulaLower,ursulaLowerCuts,ursulaLowerRoofs} from './ursulaLower.js'
import {lowerEastCuts,lowerEastRoofs,lowerEastFront} from './nicholasLowerEast.js'
import {paulLot} from './paulPlan.js'
import {paulNorth,paulNorthCuts,paulNorthRoofs} from './paulNorth.js'
import {paulMarket,paulMarketCuts,paulMarketRoofs} from './paulMarket.js'
import {paulWest,paulWestCuts,paulWestRoofs} from './paulWest.js'
import {nenu,nenuCuts,nenuRoofs} from './nenu.js'
import {breakwater,breakwaterCuts,breakwaterRoofs} from './breakwater.js'
import {fossaFront,fossaRoofs,fossaCuts} from './fossa.js'
import {hospitalNorth,hospitalNorthCuts} from './hospitalNorth.js'
import {northSteps,northStepsCuts,northStepsRoofs} from './northSteps.js'
import {luciaCuts,luciaFront} from './luciaSteps.js'
import {ursulaCentral,ursulaCentralCuts,ursulaCentralRoofs} from './ursulaCentral.js'
import {ursulaSouth,ursulaSouthCuts,ursulaSouthRoofs} from './ursulaSouth.js'
import {batteryCuts,batteryRow} from './batteryRow.js'
import {mandragg,mandraggCuts,mandraggRoof} from './mandragg.js'
import {gigi,gigiCuts} from './gigi.js'
import {annaStreet,annaCuts} from './annaStreet.js'
import {bullSteps,bullStepsCuts} from './bullSteps.js'
import {forniCuts,forniFront,forniRoofs} from './forni.js'
import {theatreWest,theatreWestCorner,theatreWestDoors} from './theatreWest.js'
import {harbourHouses,laneCuts} from './harbourLane.js'
import {ursulaHouses,ursulaHouseCuts} from './ursulaHouses.js'
import {ursulaChurch,ursulaCuts} from './ursulaChurch.js'
import {aragonCuts,aragonFront,aragonRoof} from './aragon.js'
import {bishopNorthCuts,bishopNorth} from './bishopNorth.js'
import {bakeryCuts,bakeryFront} from './oldBakery.js'
import {squareHouses} from './independence.js'
import {vilhenaFront,vilhenaCuts} from './vilhena.js'
import {paulCuts,paulEast} from './paulEast.js'
import {bishopHomes,bishopCuts} from './postal.js'
import {roqueStreet,roqueDoors} from './roqueStreet.js'
import {horza,horzaDoors} from './horza.js'
import {mintFountain,mintDoors,mintPalace} from './mintPalace.js'
import {christopherFront,christopherCuts,christopherRoofs} from './christopher.js'
import {ellul} from './ellul.js'
import {carmelShops,carmelEntrances,carmelReturn} from './carmelShops.js'
import {greengrocer} from './nicholasEast.js'
import {straitEastEnd} from './straitEast.js'
import * as T from 'three'
import city from './peninsula.json' with {type:'json'}
import {surface} from './storefront.js'
import {eastSouth} from './eastSouth.js'
import {elmoEnd} from './elmoEnd.js'
import {hospitalWest,hospitalWestCuts,hospitalWestRoofs} from './hospitalWest.js'
import {hospitalEast,hospitalEastCuts,hospitalEastRoofs} from './hospitalEast.js'
import {hospitalLower,hospitalLowerCuts,hospitalLowerRoofs} from './hospitalLower.js'
import {evans,evansCuts,evansRoofs} from './evans.js'
import {evansCourt} from './evansCourt.js'
import {elmoFlats,elmoFlatsCuts,elmoFlatsRoofs} from './elmoFlats.js'
import {sebastianBlock} from './sebastian.js'
import {josephHouses,josephCuts,josephRoofs} from './josephHouses.js'
import {fortHomes,fortHomeCuts} from './fortHomes.js'
import {republicHundred,republicDoorCuts} from './republicHundred.js'
import {oldUniversity} from './jesuits.js'
import {buildInfirmary} from './infirmary.js'
import {buildDominican,merchantsShops} from './dominican.js'
import {northCorner} from './northCorner.js'
import {greenCorner} from './greenCorner.js'
import {republicGrey} from './republicGrey.js'
import {centralReturn} from './centralStore.js'
import {nicholasEast} from './nicholasStreet.js'
import {noniRow,noniEntrance} from './noni.js'
import {archbishopPalace,archbishopNeighbour} from './archbishopPalace.js'

// Both display cases back onto the same room. The shop joinery narrows
// this cut to a single central entrance at the street face.
const hollywood={centre:42.21,width:3.96,depth:4.40,height:3.08}
const lowerShops=[greengrocer,...republicDoorCuts,hollywood] // in ascending distance along edge 2
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
const hash=n=>((Math.imul(n^(n>>>16),0x45d9f3b)>>>0)%10087)/10087
const timbers=[0x1b4238,0x294e58,0x6d3032,0x274c39,0x554941,0x25364d,0x78909a,0x315940,0x4a6559,0x814533,0xa5926a,0x36566d]
const sills=[0xc3ac8a,0xd4bfa1,0xc1a579,0xd1b68d,0xc0a786]
const retail=new Set(['guest_house','fast_food','restaurant','hotel','bakery','confectionery','convenience','cafe','bar','pub','butcher','hairdresser','pastry','clothes','hostel','greengrocer','hardware','cinema'])
const unit=new T.BoxGeometry()
const mat=new T.MeshLambertMaterial()
mat.name='Painted woodwork, stone and iron'
// Batch small repeated profiles per neighbourhood. Every balcony still has
// physical sides, a soffit and a cornice. Omit the fine sash bars at distance.
function profiles(w){
  const bins=new Map(),matrix=new T.Matrix4(),rotation=new T.Quaternion(),angles=new T.Euler()
  const position=new T.Vector3(),scale=new T.Vector3(),color=new T.Color()
  function piece(f,u,y,d,b,h,t,c,fine=false,tilt=0){
    const [x,z]=f.at(u,d)
    const key=Math.floor(x/92)+32*Math.floor(z/92)+(fine?2048:0)
    let bin=bins.get(key)
    if(!bin){bin={fine,items:[]};bins.set(key,bin)}
    bin.items.push(x,y,z,b,h,t,f.yaw,tilt,c)
  }
  function finish(){
    const nearby=[]
    for(const {fine,items} of bins.values()){
      const mesh=new T.InstancedMesh(unit,mat,items.length/9)
      for(let i=0;i<items.length;i+=9){
        position.fromArray(items,i);scale.fromArray(items,i+3)
        rotation.setFromEuler(angles.set(0,items[i+6],items[i+7],'YXZ'))
        mesh.setMatrixAt(i/9,matrix.compose(position,rotation,scale))
        mesh.setColorAt(i/9,color.setHex(items[i+8]))
      }
      mesh.name=fine?'Joinery and railings':'Loggias and cornices'
      mesh.castShadow=mesh.receiveShadow=true;mesh.computeBoundingSphere()
      mesh.matrixAutoUpdate=false;w.scene.add(mesh)
      nearby.push({mesh,limit:fine?114:267})
    }
    bins.clear()
    let lastX=Infinity,lastZ=Infinity
    w.tick(()=>{
      const {x,z}=w.camera.position
      if(Math.hypot(x-lastX,z-lastZ)<8)return
      for(const {mesh,limit} of nearby){
        const {center,radius}=mesh.boundingSphere
        mesh.visible=Math.hypot(center.x-x,center.z-z)<radius+limit
      }
      lastX=x;lastZ=z
    })
  }
  return {piece,finish}
}
// Storefront names are taken from nearby named map features. Lettering and
// display contents remain estimates where no close photograph is available.
function shopLetters(w){
  const sheet=document.createElement('canvas')
  sheet.width=2048;sheet.height=2048
  const ctx=sheet.getContext('2d')
  ctx.textAlign='center';ctx.textBaseline='middle'
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const material=new T.MeshStandardMaterial({map,roughness:.83})
  material.name='Mapped shop names'
  function sign(f,j,u,y,b,colour){
    const [id,name]=city.shops[j]
    const x=(j%4)*512,v=Math.floor(j/4)*64
    ctx.fillStyle='#'+colour.toString(16).padStart(6,'0');ctx.fillRect(x,v,512,64)
    ctx.fillStyle='#f5e7c6'
    ctx.font=id%3?'500 36px Georgia,serif':'600 33px Arial,sans-serif'
    ctx.fillText(id%2?name.toLocaleUpperCase('mt'):name,x+256,v+34,483)
    const g=new T.PlaneGeometry(b,.427)
    const uv=g.attributes.uv
    for(let k=0;k<uv.count;k++)uv.setXY(k,(x+2+uv.getX(k)*508)/2048,1-(v+62-uv.getY(k)*60)/2048)
    f.solid(u,y,.342,g,material)
  }
  return sign
}
const panes=[
  ['rp-doors',380,214,[325,123,358,112,370,158,333,169]],
  ['sp-turn',232,380,[181,127,195,130,194,167,181,166]],
  ['ba-blue',253,380,[104,85,130,85,130,127,104,127]],
  ['su-luciano',253,380,[145,120,159,126,159,149,145,143]],
  ['rp-doors',380,214,[145,138,154,133,154,158,145,162]],
  ['rp-run',214,380,[142,76,152,68,152,112,141,118]]
]
const doors=[
  ['rp-doors',380,214,[269,149,304,143,316,205,274,213]],
  ['rp-run',214,380,[140,262,155,264,155,321,140,314]],
  ['sp-turn',232,380,[188,299,211,298,219,345,190,350]],
  ['ba-blue',253,380,[77,294,164,294,167,367,74,367]],
  ['va-steps',285,380,[21,122,37,117,37,185,22,195]]
]
// A planar inset has four independent corners. Share the underlying image
// with the album without cloning its texture for every house in the district.
function insert(f,p,u,y,z,b,h){
  const [m,W,H,q]=p
  const g=new T.PlaneGeometry(b,h)
  for(const [i,k] of [[0,0],[1,2],[2,6],[3,4]])g.attributes.uv.setXY(i,q[k]/W,1-q[k+1]/H)
  f.solid(u,y+h/2,z,g,m)
}
function elevation(f,bay,sign,tenant,piece,kind,ground){
  const {centre:u,width:b,ground:y,roof,seed}=bay
  const at=(du,v,d,w,h,t,c,small=false,tilt=0)=>piece(f,u+du,v,d,w,h,t,c,small,tilt)
  const c=timbers[seed%timbers.length],stone=sills[(seed>>3)%sills.length]
  const capacity=roof-y,storeys=clamp(Math.round((capacity-3.01)/3.76),0,5)
  const w=Math.min(1.36,b*.56),h=Math.min(2.91,capacity-.78)
  const church=kind==='church'||kind==='cathedral'
  // Thin string courses follow the individual rooflines along sloping streets.
  at(0,roof-.195,.031,b+.025,.245,.53,stone)
  at(0,roof+.16,.022,b,.5,.257,0xbfa986)
  at(0,roof+.452,.02,b+.052,.095,.402,0xe1caa6)
  at(0,roof-.413,.081,b,.066,.322,0x917b61,true)
  if(b<1.45||h<1.6)return
  if(tenant!=null&&b>2.25){
    const cat=city.shops[tenant][2],width=b*.897
    const shopWidth=width*.61
    at(0,y+1.79,.052,width,3.53,.168,c)
    const view=cat==='bakery'||cat==='pastry'||cat==='fast_food'?'pastizzi':
      cat==='clothes'?'fashion':cat==='bar'||cat==='pub'||cat==='restaurant'?'enoteca':
      cat==='convenience'?'books':cat==='cafe'?'cafe':'brass'
    surface(f,view,u-width*.171,y+.502,.165,shopWidth,2.398)
    insert(f,doors[1],u+width*.317,y+.067,.175,width*.289,2.83)
    for(const du of [-.462,.156,.481])at(du*width,y+1.54,.183,.107,3.061,.135,c)
    at(0,y+3.187,.183,width+.151,.542,.296,c)
    at(0,y+3.513,.17,width+.258,.114,.592,stone)
    sign(f,tenant,u,y+3.194,width,c)
    at(0,y+.1,.121,width,.182,.34,stone)
  }else{
    const a=Math.min(w*1.14,1.89)
    const raised=seed%4===0||church
    const dy=raised?.79:.081,opening=Math.max(1.53,h-dy+.15)
    at(0,y+dy+opening/2,.027,a+.197,opening+.153,.109,0x40382c)
    if(seed%5===1&&!church)insert(f,doors[(seed>>4)%doors.length],u,y+dy,.09,a,opening)
    else f.tile(u,y+dy,.089,a,opening,raised?1:3,seed%6)
    for(const side of [-1,1])at(side*(a+.137)*.5,y+dy+opening*.5,.113,.151,opening+.235,.204,stone)
    at(0,y+dy+opening+.152,.116,a+.48,.168,.41,stone)
    at(0,y+dy-.03,.103,a+.345,.117,.292,stone)
    if(raised)for(let i=-2;i<=2;i++)at(i*a/5,y+dy+opening*.49,.181,.027,opening,.023,0x302d27,true)
    else if(seed%2)at(0,y+dy+.707,.136,.023,1.27,.035,0x58463a,true)
  }
  if(!storeys)return
  // On the waterfront a retaining wall can rise through a balcony
  // that would have had generous headroom on level ground.
  let clearance=y
  const reach=Math.min(1.86,b*.5)
  for(let step=-3;step<=3;step++)for(const d of [.44,.81,1.2])
    clearance=Math.max(clearance,ground(...f.at(u+reach*step/3,d)))
  const pitch=(capacity-3.71)/storeys
  for(let floor=0;floor<storeys;floor++){
    const base=y+3.884+floor*pitch
    const height=Math.min(2.37,pitch-.63)
    if(height<1.32)continue
    const style=(seed+floor*11)%13
    if(base>clearance+2.82&&!church&&((floor===0&&style<5)||(floor===1&&seed%6===0))&&b>2.47){
      const span=Math.min(3.45,b-.398),level=base+.19
      const reach=style%2?.865:.761
      at(0,level+height/2,reach*.493,span,height,.974*reach,c)
      f.tile(u,level+.038,reach+.008,span-.072,height-.083,2,seed%6)
      at(0,level-.131,reach*.56,span+.221,.211,reach+.25,stone)
      at(0,level+height+.037,reach*.591,span+.241,.159,reach+.234,c)
      for(const s of [-1,1]){
        f.tile(u+s*(span/2+.009),level+.046,reach*.499,reach-.077,height-.106,2,seed%6,s)
        at(s*span*.356,level-.364,.395,.186,.281,.751,stone)
        at(s*span*.356,level-.548,.233,.162,.28,.421,stone,true,-.05)
        at(s*span*.5,level+height*.5,reach,.089,height,.096,c)
      }
      for(let k=-1;k<=1;k++)at(k*span/4,level+height*.49,reach+.039,.042,height-.127,.042,c,true)
      for(const t of [.072,.328,.876])at(0,level+height*t,reach+.022,span+.087,.058,.084,c,true)
    }else{
      const height2=church?height*.88:height*.918
      at(0,base+height2*.5,.038,w+.173,height2+.23,.088,stone)
      if(style<6)insert(f,panes[(seed+floor)%panes.length],u,base,.092,w,height2)
      else f.tile(u,base,.103,w,height2,style%3?0:1,seed%6)
      at(0,base-.08,.116,w+.37,.124,.323,stone)
      at(0,base+height2+.1,.063,w+.316,.119,.249,stone,true)
      if(base>clearance+2.4&&!church&&style>9){
        const span=w+.61
        at(0,base-.121,.359,span,.152,.824,stone)
        at(0,base+.862,.731,span,.055,.063,0x372f2c)
        at(0,base+.135,.731,span,.042,.046,0x372f2c)
        for(let i=-5;i<=5;i++)at(i*span*.1,base+.405,.727,.028,.887,.032,0x302b28,true)
        for(const s of [-1,1])at(s*span*.5,base+.867,.385,.051,.054,.694,0x302b28)
      }else if(style%2){
        for(const s of [-1,1]){
          at(s*(w*.69),base+height2*.5,.1,w*.315,height2,.072,c,true)
          for(const t of [.115,.523,.911])at(s*w*.69,base+t*height2,.149,w*.303,.056,.047,0x282921,true)
        }
      }
    }
  }
}


// Find the first other plot edge behind a bay. In the local frame the
// inside is negative D. Clip each segment to the bay first so the depth
// respects narrow houses, diagonal rear walls and deep re-entrant corners.
function roofDepth(ring,edge,f){
  const [x,z]=ring[edge]
  const back=ring.map(([X,Z])=>[(X-x)*f.tx+(Z-z)*f.tz,(X-x)*f.tz-(Z-z)*f.tx])
  return (u,width)=>{
    const left=u-width*.5+.002,right=u+width*.5-.002
    let depth=7.2
    for(let j=0;j<back.length;j++){
      if(j===edge)continue
      let [a,b]=back[j],[c,d]=back[(j+1)%back.length]
      if(c<a){[a,b,c,d]=[c,d,a,b]}
      if(c<left||a>right||Math.max(b,d)<0)continue
      if(c-a<.0001)depth=Math.min(depth,b,d)
      else {
        const slope=(d-b)/(c-a)
        depth=Math.min(depth,b+slope*(Math.max(left,a)-a),d+slope*(Math.min(right,c)-c))
      }
    }
    return Math.max(.62,depth-.05)
  }
}

// Independent wall heights on opposite edges avoid raising an entire
// waterfront block to the height of the upper street behind it.
export function buildPeninsula(w,front){
  for(const _ of peninsulaSteps(w,front)){} // Synchronous editor and test builds.
}
export function* peninsulaSteps(w,front){
  buildForecourt(w,front)
  const seaFront=w.colliders?.length
  bavariaShore(w,front)
  gendus(w,front)
  michaelStreet(w,front)
  gunpost(w,front)
  for(const b of w.colliders?.slice(seaFront)??[])b.bavaria=true
  boatStreet(w,front)
  landing(w,front)
  mandraggWall(w,front)
  patrickArch(w,front)
  parisot(w,front)
  // These individual OSM outlines sit inside the two street blocks.
  // Their divisions are used by ursulaCentral and lvant. Extruding both would fill
  // the door reveals and superimpose a second line of generic balconies.
  const withinUrsula=new Set([1224769991,1224769992,1224769993,1224769994,1224769996,1224769997,
    1224770007,1224770008,1224770009,1224770010,1224770011,1224770012,1224770013,1224770014,1224770015,1224770016])
  const closed=new Set([31233248,33808113,33458937,730429489,141054695,139435732])
  const {piece,finish}=profiles(w)
  const sign=shopLetters(w)
  const names=new Map()
  city.shops.forEach((s,i)=>{
    if(!retail.has(s[2])||[13087423961,2471616059,6276977685,11930964669,10293664209].includes(s[0]))return
    const key=s[4]+'-'+s[5]
    if(!names.has(key))names.set(key,[])
    names.get(key).push(i)
  })
  for(const [index,[id,kind,name,ring,faces]] of [...city.lots,paulLot].entries()){
    if(index%6===0)yield 55+21*index/(city.lots.length+1)
    if(withinUrsula.has(id)||kiosks.includes(id))continue
    if(id===1433591519){evansCourt(w,front,ring);continue}
    if(id===1329348838)continue // Victoria Gate has four open passages.
    const corner=ring[0]
    const grade=ring.map(p=>w.ground(...p))
    const bottom=Math.min(...grade)-6
    for(const wall of id===arcadeLot?arcadeParts(ring):[ring]){
      for(let j=0;j<wall.length;j++)w.fence(...wall[j],...wall[(j+1)%wall.length],.26)
    }
    if(shoreBuilding(w,front,id,ring))continue
    if(id===139518745){centralBankHead(w,front,ring);continue}
    if(isBavariaShore(id)||id===1335990522||id===1335990520)continue
    if(sebastianBlock(w,front,id,ring))continue
    if(id===15684588){buildInfirmary(w,front,ring);continue}
    if(id===3968465){archbishopPalace(w,front,ring);continue}
    if(closed.has(id))continue
    const skin=id%5?'stone':'light'
    const rows=[]
    let roof=Infinity
    for(const [edge,scan] of faces){
      const f=front(ring[edge],ring[(edge+1)%ring.length])
      const width=f.L/scan.length,slots=new Map()
      for(const key of names.get(index+'-'+edge)??[]){
        const anchor=clamp(Math.floor(city.shops[key][6]/width),0,scan.length-1)
        for(const delta of [0,-1,1]){
          const n=anchor+delta
          if(n<0||n>=scan.length||slots.has(n))continue
          slots.set(n,key);break
        }
      }
      const bays=[]
      let last=-1,parcel=0
      for(let j=0;j<scan.length;j++){
        const u=(j+.5)*width,g=f.grade(u)
        const rise=scan[j]>=6?clamp(scan[j],6.25,kind==='church'?24:21.1):11.63+hash(id+edge)*3.26
        // The fountain is set into a low screen, not a residential bay.
        const candidate=id===298475115&&edge===5?f.grade(3.95)+5.55:g+rise
        if(!j||Math.abs(last-candidate)>2.1||Math.abs(last-candidate)>1.05&&j%3===0){
          parcel=j;last=candidate
        }
        const seed=Math.floor(hash(id*7+edge*163+parcel*71)*5000)+j%3
        last=aragonRoof(id,edge,u)??(id===730429490?-2.24:last)
        roof=Math.min(last,roof)
        bays.push({centre:u,width,ground:g,roof:last,seed})
      }
      christopherRoofs(id,edge,bays)
      forniReturnRoofs(id,edge,bays)
      bullReturnRoofs(id,edge,bays)
      nicholasReturnRoofs(id,edge,bays)
      mintWestRoofs(id,edge,bays)
      barrieraRoofs(id,edge,bays)
      lascarisRoofs(id,edge,bays,f.L)
      liesseRoofs(id,edge,bays)
      pixkerijaRoofs(id,edge,bays)
      ferryLandingRoofs(id,edge,bays)
      windmillRoofs(id,edge,bays)
      porticelloRoofs(id,edge,bays)
      fortressBuildersRoofs(id,edge,bays)
      stMarkRoofs(id,edge,bays)
      mintHeadRoofs(id,edge,bays)
      admiraltyRoofs(id,edge,bays)
      carmelShoreRoofs(id,edge,bays)
      carmelWestRoofs(id,edge,bays)
      zekkaSouthRoofs(id,edge,bays)
      johnMintRoofs(id,edge,bays)
      guzeRoofs(id,edge,bays)
      luciaMintRoofs(id,edge,bays)
      bakeryRubinoRoofs(id,edge,bays)
      zekkaRoofs(id,edge,bays)
      forniRoofs(id,edge,bays)
      if(id===261426804)for(const b of bays)b.roof=-12.9
      fossaRoofs(id,edge,bays)
      josephRoofs(id,edge,bays)
      elmoFlatsRoofs(id,edge,bays)
      bavariaRoofs(id,edge,bays)
      bavariaApproachRoofs(id,edge,bays)
      michaelRoofs(id,edge,bays)
      northStepsRoofs(id,edge,bays)
      ursulaCentralRoofs(id,edge,bays)
      ursulaSouthRoofs(id,edge,bays)
      hospitalEastRoofs(id,edge,bays)
      hospitalWestRoofs(id,edge,bays)
      pilarRoofs(id,edge,bays,f.L)
      pintoRoofs(id,edge,bays,f.L)
      merchantsEndRoofs(id,edge,bays,f.L)
      centralBankRoofs(id,edge,bays,f.L)
      landFrontRoofs(id,edge,bays,f.L)
      barrakkaWestRoofs(id,edge,bays,f.L)
      lvantRoofs(id,edge,bays,f.L)
      mediterranRoofs(id,edge,bays,f.L)
      infirmaryCoastRoofs(id,edge,bays,f.L)
      ibjarRoofs(id,edge,bays,f.L)
      hospitalLowerRoofs(id,edge,bays)
      evansRoofs(id,edge,bays)
      dominicHillRoofs(id,edge,bays)
      ursulaHillRoofs(id,edge,bays)
      ursulaLowerRoofs(id,edge,bays)
      lowerEastRoofs(id,edge,bays)
      paulNorthRoofs(id,edge,bays)
      paulMarketRoofs(id,edge,bays)
      paulWestRoofs(id,edge,bays)
      nenuRoofs(id,edge,bays)
      breakwaterRoofs(id,edge,bays)
      rows.push({f,bays,slots,edge})
    }
    if(!Number.isFinite(roof))roof=Math.max(...grade)+11
    roof=mandraggRoof(w,id)??roof
    // Use the podium or lowest surveyed terrace as the common shell.
    // In particular the old service yard is only one storey tall.
    if(rows.some(({edge,f})=>merchantsEndCuts(id,edge,f.L))||[139435728,298475116,298475104,247680420,908814596,908814597,261426820,
      699723936,1281173735,479020983,243915130,243915131,243915132,1334246748,1120043114,730429482,730429483,
      771286572,550906625,1224769965,1224769961,1224769962,1224769963,1224769964,
      342702011,261427489,1224770017,261427492,1224770001,1224770002,1224770003,
      552448499,552448498,261426807,386907434,1371061711,139518754,342702014,1184026651,349698655,332247566,139518728,400118215,400118206,
      139515342,139515332,342702013,1329328556,139435709,348844642,139518749,349698658,
      754363115,730429484,730430034,679993509,730429491,298475098,730429492,348844634,348844641,400118181,400118183,372943057,400118170,400118166,400118160,945767359,372943040,230189279,446785512,400118168,553336257,730429476,730429477,730429474,730429475,5760253,400118187,730429467,730429487,730429469,1180009613,1180009614,1180009615,1180009616,1237330365,730429486,540662213,540662217,298475109,33506481,540662215,298475105,298475115,298475111,298475097,1335597174,261426827,261426835,48179630,908814598,261426824,261426788,261426790,261426825,261426848,261426822,261426842,261426815,261426813,824472096,3509826,730422563,730422574,730422575,730422571].includes(id))
      roof=Math.min(...rows.flatMap(row=>row.bays.map(b=>b.roof)))
    // Way 1329348837 is the foundation of the round sentry box.
    // The street-facing drum and dome are built with the curtain.
    if(id===1329348837)roof=-20.77
    // Trace returns on each edge independently. A corner shop may have
    // its entrance on one road and a display window on the other. Neither
    // opening changes the collision perimeter of the original footprint.
    let shell=ring
    for(const row of rows){
      const {edge,f,bays}=row
      const cuts=id===261426808&&edge===2?lowerShops:
        id===261426847&&edge===0?[{centre:bays[6].centre,...noniEntrance}]:
        id===730429487&&edge===0?[...bakeryRubinoCuts(id,edge),...theatreWestDoors(0,f.L)]:
        id===730429487&&edge===1?theatreWestDoors(1,f.L):
        id===540662213&&edge===5?carmelEntrances:
        id===1447162842&&edge===2?mintDoors:
        id===1447162842&&edge===0?[...forniReturnCuts(id,edge),...christopherCuts(id,edge)]:
        pilarCuts(id,edge,f.L)??pintoCuts(id,edge,f.L)??merchantsEndCuts(id,edge,f.L)??
        centralBankCuts(id,edge,f.L)??landFrontCuts(id,edge,f.L)??barrakkaWestCuts(id,edge,f.L)??
        lvantCuts(id,edge)??mediterranCuts(id,edge,f.L)??infirmaryCoastCuts(id,edge)??ibjarCuts(id,edge,f.L)??
        barrieraCuts(id,edge)??lascarisCuts(id,edge,f.L)??liesseCuts(id,edge)??pixkerijaCuts(id,edge)??
        ferryLandingCuts(id,edge)??windmillCuts(id,edge)??porticelloCuts(id,edge)??fortressBuildersCuts(id,edge)??stMarkCuts(id,edge)??mintHeadCuts(id,edge)??admiraltyCuts(id,edge)??carmelShoreCuts(id,edge)??
        carmelWestCuts(id,edge)??zekkaSouthCuts(id,edge)??
        johnMintCuts(id,edge)??guzeCuts(id,edge)??luciaMintCuts(id,edge)??zekkaCuts(id,edge)??
        bullReturnCuts(id,edge)??nicholasReturnCuts(id,edge)??mintWestCuts(id,edge)??
        // The west face at St Lucia is a separate street wall in edges.js.
        bavariaCuts(id,edge)??bavariaApproachCuts(id,edge)??michaelCuts(id,edge)??
        dominicHillCuts(id,edge)??ursulaHillCuts(id,edge)??ursulaLowerCuts(id,edge)??
        lowerEastCuts(id,edge)??paulNorthCuts(id,edge)??paulMarketCuts(id,edge)??paulWestCuts(id,edge)??nenuCuts(id,edge)??breakwaterCuts(id,edge)??
        hospitalEastCuts(id,edge)??hospitalWestCuts(id,edge)??hospitalLowerCuts(id,edge)??evansCuts(id,edge)??
        elmoFlatsCuts(id,edge)??fortHomeCuts(id,edge)??josephCuts(id,edge)??
        fossaCuts(id,edge)??hospitalNorthCuts(id,edge)??northStepsCuts(id,edge)??(id===342702020?undefined:luciaCuts(id,edge))??ursulaCentralCuts(id,edge)??ursulaSouthCuts(id,edge)??
        batteryCuts(id,edge)??mandraggCuts(id,edge)??gigiCuts(id,edge)??annaCuts(id,edge)??bullStepsCuts(id,edge)??forniCuts(id,edge)??
        aragonCuts(id,edge)??bishopNorthCuts(id,edge)??bakeryCuts(id,edge)??
        vilhenaCuts(id,edge)??ursulaCuts(id,edge)??ursulaHouseCuts(id,edge)??paulCuts(id,edge)??bishopCuts(id,edge)??
        roqueDoors(id,edge)??horzaDoors(id,edge)??laneCuts(id,edge)??christopherCuts(id,edge)
      if(!cuts?.length)continue
      row.recesses=cuts
      const returns=[]
      for(const {centre,width,depth,height} of cuts){
        const a=centre-width/2,b=centre+width/2,lintel=f.grade(centre)+height
        returns.push(f.at(a),f.at(a,-depth),f.at(b,-depth),f.at(b))
        if(roof>lintel)f.box(centre,(roof+lintel)*.5,-depth*.5,width,roof-lintel,depth,skin)
      }
      if(shell===ring)shell=ring.slice()
      shell.splice(shell.indexOf(ring[edge])+1,0,...returns)
    }
    for(const part of id===arcadeLot?arcadeShell(ring,shell):[shell]){
      const shape=new T.Shape(part.map(([x,z])=>new T.Vector2(x-corner[0],corner[1]-z)))
      const g=new T.ExtrudeGeometry(shape,{depth:roof-bottom,bevelEnabled:false}).rotateX(-Math.PI/2)
      w.mesh(g,skin,corner[0],bottom,corner[1])
    }
    for(const {f,bays,slots,edge,recesses} of rows){
      if(id===540662213&&edge===5){carmelShops(w,f,bays,piece);continue}
      const priory=id===540662213&&edge===4
      if(priory)carmelReturn(w,f,bays,piece)
      const theatre=id===730429487&&edge===1,bakery=id===730429487&&edge===0
      const hotel=id===730429486&&edge===1
      if(theatre)theatreWest(w,f,bays,piece)
      if(bakery)theatreWestCorner(w,f,bays,piece)
      if(hotel)ellul(w,f,bays,piece)
      if(id===540662217&&edge===5)continue
      if(id===540662213&&edge===3){archbishopNeighbour(w,f,bays,roof);continue}
      if((id===261426803&&edge===2)||(id===261426829&&edge===0)){
        northCorner(w,f,bays,roof)
        continue
      }
      if(merchantsShops(w,f,id,edge,bays,roof))continue
      const bespoke=id===342702020||
        pilar(w,f,id,edge,bays,piece)||pinto(w,f,id,edge,bays,piece)||merchantsEnd(w,f,id,edge,bays,piece)||
        centralBank(w,f,id,edge,bays,piece)||landFront(w,f,id,edge,bays,piece)||barrakkaWest(w,f,id,edge,bays,piece)||
        lvant(w,f,id,edge,bays)||mediterran(w,f,id,edge,bays,piece)||
        infirmaryCoast(w,f,id,edge,bays,piece)||ibjar(w,f,id,edge,bays,piece)||
        barriera(w,f,id,edge,bays)||lascaris(w,f,id,edge,bays,piece)||
        liesse(w,f,id,edge,bays,piece)||pixkerija(w,f,id,edge,bays,piece)||
        ferryLanding(w,f,id,edge,bays,piece)||
        windmill(w,f,id,edge,bays,piece)||
        porticello(w,f,id,edge,bays,piece)||
        fortressBuilders(w,f,id,edge,bays,piece)||
        stMark(w,f,id,edge,bays,piece)||
        mintHead(w,f,id,edge,bays,piece)||
        admiralty(w,f,id,edge,bays,piece)||
        carmelShore(w,f,id,edge,bays,piece)||
        carmelWest(w,f,id,edge,bays,piece)||zekkaSouth(w,f,id,edge,bays,piece)||
        johnMint(w,f,id,edge,bays,piece)||guze(w,f,id,edge,bays,piece)||luciaMint(w,f,id,edge,bays,piece)||
        bakeryRubino(w,f,id,edge,bays,piece)||zekkaStreet(w,f,id,edge,bays)||
        forniReturn(w,f,id,edge,bays,piece)||bullReturn(w,f,id,edge,bays,piece)||
        nicholasReturn(w,f,id,edge,bays,piece)||mintWest(w,f,id,edge,bays)||
        bavaria(w,f,id,edge,bays,piece)||bavariaApproach(w,f,id,edge,bays,piece)||michaelHouses(w,f,id,edge)||
        elmoFlats(w,f,id,edge,bays,piece)||josephHouses(w,f,id,edge,bays)||
        dominicHill(w,f,id,edge,bays,piece)||ursulaHill(w,f,id,edge,bays,piece)||
        ursulaLower(w,f,id,edge,bays)||lowerEastFront(w,f,id,edge,bays,piece)||
        paulNorth(w,f,id,edge,bays,piece)||
        paulMarket(w,f,id,edge,bays,piece)||
        paulWest(w,f,id,edge,bays,piece)||
        nenu(w,f,id,edge,bays,piece)||
        breakwater(w,f,id,edge,bays,piece)||
        hospitalEast(w,f,id,edge,bays,piece)||hospitalWest(w,f,id,edge)||
        hospitalLower(w,f,id,edge,bays,piece)||evans(w,f,id,edge,bays,piece)||fossaFront(w,f,id,edge,bays)||hospitalNorth(w,f,id,edge,bays,piece)||northSteps(w,f,id,edge,bays,piece)||(luciaFront(w,f,id,edge,bays)||ursulaCentral(w,f,id,edge,bays,piece)||ursulaSouth(w,f,id,edge,bays,piece))||
        batteryRow(w,f,id,edge,bays)||mandragg(w,f,id,edge,bays,piece)||gigi(w,f,id,edge,bays)||annaStreet(w,f,id,edge,bays)||bullSteps(w,f,id,edge,bays,piece)||forniFront(w,f,id,edge,bays)||
        aragonFront(w,f,id,edge,bays)||bishopNorth(w,f,id,edge,bays,piece)||
        bakeryFront(w,f,id,edge,bays)||squareHouses(w,f,id,edge,bays)||vilhenaFront(w,f,id,edge,bays)||bishopHomes(w,f,id,edge,bays)||
        ursulaChurch(w,f,id,edge,bays,piece)||ursulaHouses(w,f,id,edge,bays,piece)||paulEast(w,f,id,edge,bays,piece)||
        roqueStreet(w,f,id,edge,bays,piece)||horza(w,f,id,edge,bays,piece)||harbourHouses(w,f,id,edge,bays,front)
      const mint=id===1447162842&&edge===2
      if(mint)mintPalace(w,f,bays)
      const fountain=id===298475115&&edge===5
      if(fountain)mintFountain(w,f)
      const from=christopherFront(w,f,id,edge,bays)
      const depthAt=roofDepth(ring,edge,f)
      const uni=id===3509832&&oldUniversity(w,f,edge,bays,piece,front)
      const eastEnd=straitEastEnd(w,f,id,edge,bays,piece)
      const atEastSouth=id===261426820&&edge===2
      if(atEastSouth)eastSouth(w,f,bays,piece)
      const endHomes=elmoEnd(w,f,id,edge,bays)||fortHomes(w,f,id,edge,bays,piece)
      const greenReturn=id===261426831&&edge===5
      if(id===261426831&&edge===0){
        greenCorner(w,f,edge,bays,roof)
        republicGrey(w,f,roof)
        continue
      }
      if(greenReturn)greenCorner(w,f,edge,bays,roof)
      const storeReturn=id===261426829&&edge===3
      if(storeReturn)centralReturn(w,f,bays)
      const at121=id===261426808&&edge===3
      if(at121)nicholasEast(w,f,bays)
      const atNoni=id===261426847&&edge===0
      if(atNoni)noniRow(w,f,bays,piece)
      const hundred=id===261426808&&edge===2
      if(hundred)republicHundred(w,f,bays,piece)
      for(const [j,bay] of bays.entries()){
        if(greenReturn&&j>=4)continue
        const {centre:u,width:b,roof:top,ground:y}=bay
        const low=Math.min(y-2.2,roof-.1,f.grade(u-b*.5)-.4,f.grade(u+b*.5)-.4)
        const finish=id%2===0&&bay.seed%5===0?'light':skin
        // Continue the upper storeys behind the parapet. Keep a consistent
        // 13.5 mm face offset for the photographed joinery and lettering.
        let depth=top>roof+.18?depthAt(u,b):.6335
        // The return wall also extends into this corner. Keep it behind
        // the left display so it cannot seal the doorway from the side.
        // Stop the two Old Bakery returns short of the Archbishop Street doors.
        if((id===1447162842&&edge===0&&j===0)||(id===540662217&&edge===2&&j===bays.length-1))depth=Math.min(depth,3.84)
        if(id===540662217&&edge===3&&j===0)depth=Math.min(depth,1.52)
        // Keep the adjoining roof strips behind the return door jambs.
        if(id===1447162842&&edge===3&&j===bays.length-1)depth=Math.min(depth,1.12)
        if(id===298475104&&(edge===3||(edge===2&&j===bays.length-1)||(edge===4&&!j)))depth=Math.min(depth,1.1)
        if(id===540662217&&((edge===3&&j===bays.length-1)||edge===4))depth=Math.min(depth,1.12)
        if(id===298475109||id===540662213)depth=Math.min(depth,1.12)
        if(id===730425514&&edge===5)depth=Math.min(depth,.745)
        // The Merchants Street returns back onto two deep North Street doors.
        if((id===261426803||id===386907434)&&edge===0&&j>=bays.length-2)depth=Math.min(depth,1.1)
        if((id===908814596&&edge===0)||(id===261426820&&edge===4))depth=Math.min(depth,1.1)
        // Side returns stop inside the party walls of 180 and 179.
        // The recesses on the splayed corner meet at an acute angle.
        if(id===1335597174&&edge===3&&j===bays.length-1)depth=Math.min(depth,.37)
        if(id===1335597174&&edge===4&&!j)depth=Math.min(depth,.7)
        if([33506481,540662215,298475105,298475115,298475111,298475097].includes(id))depth=Math.min(depth,1.1)
        if(id===261426827||id===261426835)depth=Math.min(depth,1.09)
        if(id===261426831||id===1335597174||id===261426845)depth=Math.min(depth,1.097)
        if(id===261426804||id===261426829||id===261426847||id===1473534908||id===1473549042||id===20163626)depth=Math.min(depth,1.14)
        // Keep the narrow St Paul returns behind the neighbouring entrances.
        if([48179630,908814598,730425523,730425512,730425511,730425528,730425529,730425517,261426822].includes(id))depth=Math.min(depth,.62)
        // Backing on the St Dominic return stops before the first
        // recessed shutter at the corner on Merchants Street.
        if(id===730425532&&edge===3&&j===bays.length-1)depth=Math.min(depth,1.14)
        if((id===730422567&&edge===0)||(id===730422576&&edge===1))depth=Math.min(depth,.62)
        if([730422574,730422575,730422571,730422563,261426842,261426815,261426813,824472096].includes(id)&&(j===0||j===bays.length-1))depth=Math.min(depth,1.08)
        if([261426788,261426790,261426825,261426848,261426808,261426803].includes(id)&&(j===0||j===bays.length-1))depth=Math.min(depth,1.08)
        if(at121&&u-b/2<hollywood.depth)depth=Math.min(depth,.68)
        // The returns meet at a short distance from the first door jamb.
        if(j===0||j===bays.length-1){
          if([1371061711,139518754,342702014,1184026651,349698655,332247566,139518728,400118215,400118206,
      139515342,139515332,342702013,1329328556,139435709,348844642,139518749,349698658,
      754363115,730429484,730430034,679993509,730429491,298475098,730429492,348844634,348844641,400118181,400118183,372943057,400118170,400118166,400118160,945767359,372943040,230189279,446785512,400118168,553336257,730429476,730429477,730429474,730429475,5760253,400118187].includes(id))depth=Math.min(depth,.82)
          if(id===730429467||id===730429487||id===730429469)depth=Math.min(depth,1.05)
          if((id>=1180009613&&id<=1180009616)||id===1237330365||id===730429486)depth=Math.min(depth,.82)
          if(id===730429487&&edge===3&&j===bays.length-1)depth=Math.min(depth,.77)
        }
        if(theatre&&j===0)depth=Math.min(depth,.64)
        if(bakery&&j===bays.length-1)depth=Math.min(depth,1.2)
        // Clip the skin on both sides of each joint. Splitting a window
        // across two surveyed roof bays must not fill half of the glass.
        // Protect the palace doors and hotel vestibule from perpendicular
        // roof infill where these two frontages meet on Old Bakery Street.
        if((id===1447162842&&edge===1&&j===0)||(id===298475104&&edge===4&&j===bays.length-1))depth=Math.min(depth,1.12)
        if(id===298475104&&edge===0&&j<=1)depth=Math.min(depth,6.842)
        // The stepped corner of the monastery crosses its own returns.
        // Stop the backing walls behind the side doors at that corner.
        // Leave the corner doors at Old Theatre, St Lucia and Uptown clear.
        if((id===1224770017&&edge===1&&j===bays.length-1)||(id===261427492&&edge===3&&!j)||
           (id===342702011&&(edge===0&&j===bays.length-1||edge===2&&!j))||
           (id===261427489&&(edge===3&&j===bays.length-1||edge===1&&!j)))depth=Math.min(depth,1.04)
        if(id===342702011&&edge===3&&j===bays.length-1)depth=Math.min(depth,.641)
        if(id===261427489&&!edge&&j===bays.length-1)depth=Math.min(depth,1.4)
        if(id===261427496&&edge===7&&j===0)depth=Math.min(depth,.621)
        if(id===298475114||id===298475118||id===298475102||id===261426810)depth=Math.min(depth,1.19)
        if(id===298475100||id===534789046||id===261427500||id===261427499)depth=Math.min(depth,1.52)
        if([754363115,348844634,348844641,400118181,400118183].includes(id))depth=Math.min(depth,.79)
        if([1371061711,139518754,349698658].includes(id))depth=Math.min(depth,.8)
        if((j===0||j===bays.length-1)&&[342702014,1184026651,349698655,332247566,139518728,
          400118215,400118206,139515342,139515332,342702013,1329328556,139435709,348844642,139518749].includes(id))
          depth=Math.min(depth,.82)
        // The prison and housing courts turn back towards the street.
        // Keep the roof bands behind both their long and short returns.
        if([824472096,3509826,342702011,261427489,1224770017,261427492].includes(id))depth=Math.min(depth,1.05)
        if((j===0||j===bays.length-1)&&(lvantCuts(id,edge)||infirmaryCoastCuts(id,edge)||ibjarCuts(id,edge,f.L)))
          depth=Math.min(depth,.82)
        if(pilarCuts(id,edge,f.L))depth=Math.min(depth,.82)
        if(pintoCuts(id,edge,f.L))depth=Math.min(depth,.68)
        if(merchantsEndCuts(id,edge,f.L))depth=Math.min(depth,.64)
        if(landFrontCuts(id,edge,f.L))depth=Math.min(depth,.64)
        if(centralBankCuts(id,edge,f.L))depth=Math.min(depth,.77)
        if(barrakkaWestCuts(id,edge,f.L))depth=Math.min(depth,1.08)
        const left=u-b*.5,right=u+b*.5
        const strip=(a,c,y)=>{
          if(c-a>.001&&top>y)f.box((a+c)/2,(y+top)*.5,(.0135-depth)*.5,c-a+.007,top-y,depth+.0135,finish)
        }
        const opening=id===arcadeLot&&passageEnds[edge]
        const face=opening?(a,c,y)=>{
          strip(a,Math.min(c,opening[0]),y)
          strip(Math.max(a,opening[1]),c,y)
        }:strip
        let cursor=left
        if(recesses)for(const {centre,width,height} of recesses){
          const l=Math.max(centre-width*.5,left),r=Math.min(centre+width*.5,right)
          if(l>=r)continue
          face(cursor,l,low)
          face(l,r,f.grade(centre)+height)
          cursor=r
        }
        face(cursor,right,low)
        if(j>=from||fountain||mint||bespoke)continue
        if(priory&&j>=bays.length-4)continue
        if(theatre||hotel||(bakery&&j===bays.length-1))continue
        if(id===730429486&&edge===0&&j===bays.length-1)continue
        if(atEastSouth)continue
        if(storeReturn&&j>=bays.length-4)continue
        if(atNoni||(at121&&j<13)||hundred||endHomes||uni||eastEnd)continue
        elevation(f,bay,sign,slots.get(j),piece,kind,w.ground)
      }
    }
    if(index%37===36)w.flush()
  }
  finish()
  buildDominican(w,front)
  harbourTerrace(w)
  barbaraOlives(w)
  barklori(w)
  coastWalls(w)
}

// Continue the quay and fortification faces down to the animated water.
// The bridge and Upper Barrakka have their own cut stone and open galleries.
export function coastWalls(w){
  for(let j=0;j<city.outline.length;j++){
    const a=city.outline[j],b=city.outline[(j+1)%city.outline.length]
    const x=(a[0]+b[0])*.5,z=(a[1]+b[1])*.5
    if(x<204&&x>=-6&&z> -99&&z<321)continue
    const L=Math.hypot(b[0]-a[0],b[1]-a[1])
    const n=Math.ceil(L/3)
    w.fence(...a,...b,.36)
    const at=k=>a.map((v,t)=>v+(b[t]-v)*k/n)
    for(let k=0;k<n;k++){
      const u=at(k),v=at(k+1),[mx,mz]=at(k+.5),y=w.ground(mx,mz)
      // A long outline edge runs diagonally through the gun platform.
      // Retain its lower retaining face and collision boundary. The battery
      // model supplies the parapet along its actual seaward rim.
      if(mx>137&&mx<206&&mz>287&&mz<339){
        w.wall(...u,...v,-50,Math.min(y+50.07,48.97),.52,'rough')
        continue
      }
      w.wall(...u,...v,-50,y+50.07,.52,'rough')
      w.wall(...u,...v,y-.11,.255,.67,'stone')
      // The open embarkation edge is lined with bollards and fenders.
      // Keep the shore collision boundary continuous behind the berth.
      if(mx>307&&mx<325&&mz>338&&mz<357)continue // water taxi berth
      if(a[0]===381.72&&a[1]===-333.12&&b[0]===367.16)continue
      if(y< -42){
        w.cyl(u[0],y+.384,u[1],.041,.065,.857,0x42473c,6)
        w.wall(...u,...v,y+.74,.082,.08,'iron')
      }else{
        w.wall(...u,...v,y-.26,1.143,.44,'stone')
        w.wall(...u,...v,y+.86,.123,.554,'light')
      }
    }
  }
}

