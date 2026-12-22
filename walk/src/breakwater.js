import * as T from 'three'
import {annaFrame,annaDoor,annaGrate,annaRail,annaPipe,annaWire} from './annaStreet.js'
import {sash,metal,ledge} from './ursulaCentral.js'
import {arc} from './merchantsStone.js'
import {paint,casework} from './hospitalLower.js'
import {surface,glass} from './storefront.js'

// Both elevations are read from the street. The short walls run towards
// Merchants, the long front from the bar uphill towards the basilica.
const iron=0x252427,ink=0x242522,wine=0x982438,pale='light',stone='stone',ivory=0xe0d4bc
const grey=0x757f80,cream=0xccbb9b,bone=0xd4c4b0,wood=0x73402b,oak=0x573222
const pine=0x25483e,walnut=0x67463a,greyBlue=0x526673,S=[-1,1]
const view=q=>['bw-merchant',1080,720,q]
const balcony=view([294,203,316,217,314,259,290,247])
const panel=view([335,276,363,294,362,315,333,301])
const roller=view([230,125,247,136,234,201,210,194])
const bar=730422575,inner=730422572,upper=730422576
// [roof datum, openings along this face]. The tall wall at the elbow is
// shared with the cream galleries at St Paul. Leave its corner pier intact.
const rows={
  '730422575-2':[[-.84,-.84,3.64],[
    [2.282,2.633,1.544,2.778,wood],[5.268,1.105,.532,2.235,oak],
    [7.835,1.196,.54,2.197,walnut],[10.986,1.612,.888,3.71,pine,.497]]],
  '730422572-2':[[3.64,3.64,3.64],[
    [2.217,1.487,.725,3.173,walnut,.571],[5.867,1.531,.682,3.227,ink,.554],[9.44,1.573,.716,3.073,pine,.519]]],
  '730422576-2':[[3.68,3.68],[
    [1.884,1.462,.719,3.08,wood,.592],[4.8,1.53,.79,3.208,ink,.48],[7.513,1.281,.681,2.98,greyBlue]]],
  '730422575-1':[[-.84,-.84],[[2.052,1.516,.752,2.856,pine,.662],[5.47,1.281,.615,2.674,walnut]]],
  '730422566-3':[[1.973],[[2.187,1.322,.65,2.831,wood,.612]]],
  '730422567-3':[[-2.203,-2.203],[[1.733,1.689,.671,3.139,grey],[5.933,1.291,.715,2.909,pine,.579]]],
  '730422568-3':[[-.521,-.521],[[1.879,1.244,.636,2.791,ink],[5.306,1.48,.658,3.052,greyBlue,.647]]],
  '730422569-3':[[2.289],[[1.388,1.337,.644,2.91,walnut,.61]]],
  '730422570-3':[[2.347],[[3.679,1.507,.738,3.219,pine,.692]]],
  '730422571-0':[[2.576,2.576,2.576],[
    [2.069,1.471,.721,3.062,grey],[5.697,1.291,.647,2.861,walnut,.594],[9.756,1.515,.667,3.273,greyBlue]]]
}
export function breakwaterCuts(id,edge){
  return rows[id+'-'+edge]?.[1].map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
export function breakwaterRoofs(id,edge,bays){
  const row=rows[id+'-'+edge]
  if(row)for(const [i,b]of bays.entries()){b.roof=row[0][i];b.seed=1}
}

function lantern(f,x,y,d,size){
  const b=.193*size
  f.box(x,y,d,b,.347*size,b,0xeed6ab)
  for(const s of S){
    f.bar(x,y+s*.184*size,d,b*1.22,.048*size,b*1.22,iron)
    for(const a of S)f.bar(x+s*b/2,y,d+a*b/2,.023*size,.374*size,.02*size,iron)
  }
  f.column(x,y+.257*size,d,.038*size,.177*size,.117*size,iron,4)
  f.ball(x,y-.247*size,d,.043*size,.062*size,.043*size,iron)
}
// A fan of thin bent cage bars in front of each first floor window.
// The hinges and open shutters below sit entirely behind the sidewalk.
function cage(f,x,g){
  sash(f,x,g+3.674,1.26,2.257,oak)
  for(let j=0;j<8;j++){
    const u=x+(j-3.5)*.178
    annaWire(f,[[u,g+3.52,.158],[u,g+3.645,.689],[u,g+4.081,.784],
      [u,g+4.868,.413],[u,g+5.78,.275],[u,g+6.04,.246]],.021,iron,14)
    if(j===7)continue
    for(let k=0;k<5;k++){
      const a=g+3.858+k*.378,d=[.811,.72,.524,.383,.315][k]
      f.solid(u+.089,a,d,new T.TorusGeometry(.086,.013,4,12).scale(1,1.25,1),iron)
    }
  }
  for(const [h,d]of [[3.649,.696],[4.229,.731],[4.957,.402],[5.873,.268]])
    f.bar(x,g+h,d,1.32,.038,.039,iron)
}
function cornerRooms(f,x,y){
  casework(f,x,y,2.947,2.736,bone,5,false,true)
  for(let k=0;k<5;k++)surface(f,balcony,x+(k-2)*.589,y+.844,.853,.489,1.13)
  surface(f,panel,x,y+.147,.89,1.335,.424)
}
function stools(f,u,d){
  const {w,bar}=f,[x,z]=f.at(u,d),y=w.ground(x,z)
  f.box(u,y+.733,d,.653,.057,.657,ink)
  f.column(u,y+.382,d,.045,.053,.684,ink,7)
  for(const s of S){
    f.bar(u,y+.043,d,.567,.055,.051,ink,s*.033)
    const a=u+s*.668,v=f.grade(a)
    for(let j=-2;j<=2;j++)bar(a,v+.429,d+j*.085,.421,.032,.073,ink)
    for(const t of S){
      bar(a+s*.227,v+.658,d+t*.21,.032,.551,.035,ink,s*-.112)
      bar(a,v+.236,d+t*.211,.037,.59,.037,ink,t*.795)
      bar(a,v+.239,d+t*.211,.037,.591,.038,ink,-t*.795)
    }
    for(const h of [.86,.927])bar(a+s*.246,v+h,d,.044,.062,.462,ink)
  }
  f.column(u,y+.786,d,.067,.061,.044,0x554b41,12)
  w.block(x,z,1.86,.731,f.yaw)
}
function hostelry(f,cut){
  const {centre:x,width:b,depth:d,height:h}=cut,g=f.grade(x),{bar,box}=f
  // The open centre goes all the way back to the bar. Side lights,
  // a timber sill and the two little black lanterns stay at the street.
  box(x,g+.059,-d*.5,b,.148,d+.285,0x975f44)
  box(x,g+1.349,-d+.033,b,2.642,.052,0x29221c)
  box(x,g+1.067,-1.315,b,.165,.291,wood)
  box(x,g+.597,-1.339,b,.883,.189,walnut)
  for(const v of [1.248,1.771,2.254]){
    bar(x,g+v,-1.43,2.311,.063,.163,wood)
    for(let k=0;k<12;k++){
      const a=x+(k-5.5)*.167,H=.172+.023*(k%4)
      f.column(a,g+v+H/2+.028,-1.394,.041,.051,H,[0x65442b,0x355242,0x4b2926,0x89502d][k%4],7)
      f.column(a,g+v+H+.061,-1.394,.014,.022,.096,0xd2aa67,5)
    }
  }
  for(const s of S){
    const u=x+s*1.419
    box(u,g+1.422,.131,.417,2.847,.238,wood)
    for(const t of [.221,.733,2.688])box(u,g+t,.203,.456,.075,.293,oak)
    for(const j of [-.14,.133])bar(u+j,g+1.492,.259,.025,2.26,.045,0x936047)
    lantern(f,u,g+2.089,.373,.816)
    const a=x+s*.991
    box(a,g+1.347,-.517,.561,2.39,.063,0x394341)
    surface(f,roller,a,g+.221,-.481,.531,2.127)
    glass(f.w,f,a,g+.227,-.398,.506,2.154)
    for(const j of [.692,1.28])bar(x+s*j,g+1.396,-.386,.093,2.61,.159,wood)
    for(const j of [.182,.708,2.411,2.63])bar(a,g+j,-.372,.619,.078,.138,wood)
  }
  box(x,g+h+.339,.244,3.343,.693,.305,oak)
  const board=paint(1152,240,'Breakwater Bar',c=>{
    c.fillStyle='#282624';c.fillRect(0,0,1152,240)
    c.strokeStyle='#b49666';c.lineWidth=5;c.strokeRect(8,9,1136,222)
    c.fillStyle='#eddbad';c.font='bold 142px "Old English Text MT", "UnifrakturMaguntia", Georgia, serif'
    c.fillText('Breakwater  Bar',576,129,1062)
  })
  f.solid(x,g+h+.341,.401,new T.PlaneGeometry(3.166,.592),board)
  for(let k=0;k<29;k++)bar(x+(k-14)*.118,g+3.609,.397,.114,.091,.75,k%2?ink:0x423429,0,.118)
  casework(f,x,g+3.924,2.595,2.714,wine,4,false,true,false)
  // All four timber sashes are propped out over the board in the 2024 view.
  for(let k=0;k<4;k++){
    const a=x+(k-1.5)*.649
    bar(a,g+5.476,1.288,.576,1.037,.031,0x797379,0,-.657)
    for(const s of S){
      bar(a+.306*s,g+5.476,1.288,.058,1.08,.074,wine,0,-.657)
      bar(a,g+5.476+s*.412,1.288-s*.316,.647,.064,.071,wine)
    }
  }
  for(const s of S)annaWire(f,[[x+s*1.239,g+4.274,.973],[x+s*1.424,g+5.271,1.673],[x+s*1.623,g+6.268,2.373]],.039,ivory)
  cornerRooms(f,x,g+7.436)
  annaWire(f,[[3.966,g+4.353,.106],[3.966,g+4.928,.329],[3.966,g+4.94,.869]],.038,iron)
  lantern(f,3.966,g+4.532,.852,1.339)
  for(const u of [1.562,4.022,6.568])stools(f,u,1.769)
}
function barFront(f,cuts){
  hostelry(f,cuts[0])
  const g=f.grade(6.517)
  for(const i of [1,2]){
    const a=cuts[i],x=a.centre,y=f.grade(x)
    f.box(x,y+1.098,-.488,a.width,2.197,.072,oak)
    for(const s of S){
      const u=x+s*(a.width*.5+.298)
      f.bar(u,y+1.119,.095,.531,2.119,.082,wood)
      for(const v of [.16,1.14,2.061])f.bar(u,y+v,.149,.514,.057,.087,iron)
      f.bar(u,y+1.107,.144,.043,2.06,.069,iron,s*.238)
    }
    cage(f,x,g)
    if(i===1){
      sash(f,x,g+7.438,1.195,2.039,ivory)
      surface(f,roller,x,g+7.543,.172,1.07,1.837)
    }
  }
  cornerRooms(f,7.828,g+7.079)
  const x=cuts[3].centre,y=f.grade(x)
  annaDoor(f,cuts[3],pine,.497)
  for(const s of S){
    f.box(x+s*1.082,y+2.816,.131,.304,5.688,.26,pale)
    f.box(x+s*1.082,y+5.665,.194,.451,.265,.339,stone)
  }
  sash(f,x,y+4.288,1.249,1.488,oak)
  arc(f,x,y+5.691,.289,2.32,.672,.173,.241,pale)
  arc(f,x,y+5.731,.375,2.53,.746,.089,.137,stone)
  for(const u of [7.751,10.965])sash(f,u,g+10.647,1.182,2.319,ivory)
  annaRail(f,9.318,g+10.508,5.307,iron,.815,true)
  sash(f,10.968,g+7.46,1.217,2.164,ivory)
  annaPipe(f,12.892,y+.126,14.93)
}
function uphill(f,id){
  const a=id===inner,mid=a?5.867:4.8,y=f.grade(mid)+3.889
  const b=a?3.592:2.864
  for(const s of S)for(let i=0;i<3;i++){
    const x=mid+s*b,v=y+i*3.487
    if(!a&&i===0){sash(f,x,v,1.113,2.086,walnut);metal(f,x,v,1.899,iron,.685)}
    else sash(f,x,v+.439,1.176,1.87,a?oak:ivory,i===1&&s===1?'l':'')
  }
  for(let j=0;j<2;j++)casework(f,mid,y+j*3.487,a?3.261:2.942,2.579,a?walnut:bone,5,j===1,true)
  sash(f,mid,y+7.16,1.272,2.215,a?walnut:ivory)
  annaRail(f,mid,y+6.974,2.382,iron,.697)
  if(a)for(let i=0;i<10;i++){
    const t=f.grade(0)+.114+i*.36
    for(const u of [.616,4.081,7.677,11.056])f.box(u,t,.062,u<1||u>10?1.16:1.226,.327,.14,stone)
  }
  for(const v of [y-.33,y+10.604])ledge(f,f.L/2,v,f.L,.315)
  annaPipe(f,.23,f.grade(.23)+.096,14.72)
}

// The two corners are visible in the crossing pictures. Between them
// the subdivision and roof terraces are surveyed, the joinery is inferred.
const side={
  730422575:[[1.924,'cii',pine],[5.512,'iic',walnut],[7.241,'wcc',bone]],
  730422566:[[2.179,'cwci',walnut]],
  730422567:[[1.733,'ici',grey],[3.872,'www',grey],[5.933,'icw',pine]],
  730422568:[[1.879,'cii',cream],[5.306,'iic',greyBlue]],
  730422569:[[1.388,'iiic',walnut],[3.929,'wcww',walnut]],
  730422570:[[1.283,'lwwl',ivory],[3.679,'icic',pine]],
  730422571:[[1.731,'wccw',0x869488],[5.697,'iwww',grey],[9.756,'icii',greyBlue]]
}
function towardsChurch(f,id,top){
  for(const [x,order,c]of side[id]){
    const y=f.grade(x)+3.299,step=Math.min(3.576,(top-y-.412)/order.length)
    for(let j=0;j<order.length;j++){
      const h=y+step*j,t=order[j]
      if(t==='c'){
        const b=id===bar?1.747:id===730422567?2.002:2.278
        casework(f,x,h,b,Math.min(step-.436,2.55),c,3,false,true)
      }else if(t==='i'){sash(f,x,h,1.032,2.099,c);metal(f,x,h,id===bar?1.476:1.667,iron,.673)}
      else sash(f,x,h+.363,1.082,1.739,c,t==='l'?'l':'')
    }
  }
  if(id===730422571){
    // Pale plate above the corner and the narrow ground-level light.
    annaGrate(f,3.981,f.grade(3.981)+1.26,.698,.879,1)
    annaGrate(f,7.528,f.grade(7.528)+.656,.77,1.254)
    f.box(.681,f.grade(.681)+2.995,.098,1.042,.402,.086,pale)
  }
  if(id===730422569||id===730422570||id===730422567){
    const x=id===730422569?3.889:id===730422570?1.236:3.828
    annaGrate(f,x,f.grade(x)+1.396,.909,1.133,1)
  }
  if(id!==bar)annaPipe(f,.247,f.grade(.247)+.112,top-f.grade(.247)-.567)
}
export function breakwater(w,face,id,edge,bays){
  const row=rows[id+'-'+edge]
  if(!row)return false
  const f=annaFrame(w,face),cuts=breakwaterCuts(id,edge)
  if(id===bar&&edge===2)barFront(f,cuts)
  else{
    for(const [i,c]of cuts.entries())annaDoor(f,c,row[1][i][4],row[1][i][5])
    if(id===upper||id===inner)uphill(f,id)
    else towardsChurch(f,id,bays[0].roof)
  }
  for(const {centre:x,roof:h,width:b}of bays)ledge(f,x,h-.247,b,.39)
  const a=f.grade(0)+3.181,b=f.grade(f.L)+3.181
  annaWire(f,[[0,a,.156],[f.L*.42,(a+b)/2-.172,.184],[f.L,b,.156]],.014,iron)
  f.finish()
  return true
}
