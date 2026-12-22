import * as T from 'three'
import {glass} from './storefront.js'
import {frame,shutter,casement,balcony} from './theatreStreet.js'
import {gallery,returns,entry,house,lines} from './christopher.js'
import {crown} from './merchantsStone.js'

const point=298475102,palace=261426826
const ink=0x252220,red=0xba2828,edge=0x861f20,lime=0xece4d3,green=0x315343,blue=0x305268,stone='stone',S=[-1,1]
const shop=[6.19,5.275,2.743,3.106]
const doors=new Map([
  [point+'-2',[[2.637,1.285,.61,2.786],[6.815,1.972,.549,2.861]]],
  [point+'-3',[shop,[13.728,1.518,.653,2.94],[21.291,1.292,.487,2.83],[29.719,1.318,.538,2.621]]],
  [palace+'-1',[[3.254,1.368,.694,2.747],[12.55,1.373,.653,2.732],[22.648,1.279,.603,2.692],[31.34,1.341,.524,2.927]]]
])
export function portCuts(id,edge){
  return doors.get(id+'-'+edge)?.map(([centre,width,depth,height])=>({centre,width,depth,height}))
}
function fascia(w,f,x,y){
  const page=document.createElement('canvas')
  page.width=2048;page.height=256
  const c=page.getContext('2d')
  c.fillStyle='#212222';c.fillRect(0,0,2048,256)
  for(const [i,s] of ['Italian','S A L L Y','P O R T','Pizzeria'].entries()){
    const a=[0,656,1024,1392,2048],b=a[i+1]-a[i],plain=i===1||i===2
    c.lineWidth=14;c.strokeStyle='#a72929';c.strokeRect(a[i],0,b,256)
    c.font=plain?'bold 68px Georgia, serif':'italic 98px Georgia, serif'
    c.fillStyle='#f5dbab';c.textAlign='center';c.textBaseline='middle'
    c.fillText(s,a[i]+b/2,132,b-69)
  }
  const map=new T.CanvasTexture(page)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  w.mats.portType=new T.MeshStandardMaterial({map,side:T.DoubleSide,name:'Sally Port Pizzeria'})
  f.solid(x,y,.191,new T.PlaneGeometry(5.382,.511),'portType')
}
function pizzeria(w,f){
  const [x,b,d,h]=shop,y=returns(f,shop),{box}=f
  const g=Math.max(y,f.grade(x-b/2)-.073)
  box(x,g-.151,-d/2,b,.328,d,stone)
  box(x,g+1.272,-d+.061,b,2.548,.119,0x493326)
  box(x,g+2.598,-d/2,b,.188,d,ink)
  // The angled door leaves, bartop and fully open serving window are
  // separate objects. The striped canopy covers all four pieces of glass.
  for(const s of S){
    const u=x+s*1.739
    box(u,g+.442,.092,1.831,.906,.131,red)
    frame(f,u,g+.444,.182,1.699,.763,.049,edge,.065)
    box(u,g+.906,.183,1.872,.106,.339,edge)
    for(const r of [-.89,.89])box(u+r,g+1.192,.113,.132,2.394,.184,red)
    box(u+s*.684,g+1.641,.114,.489,1.341,.109,red)
    frame(f,u+s*.684,g+1.641,.214,.417,1.258,.045,edge)
    if(s<0)glass(w,f,u+.198,g+.957,.103,1.289,1.313)
    const theta=-s*.78,v=x+s*.59
    // Fold the leaves into the doorway so that the pavement stays clear.
    for(const a of [-.318,.318]){
      const q=new T.BoxGeometry(.103,2.311,.112).rotateY(theta)
      f.solid(v+a*Math.cos(theta),g+1.17,-.278-a*Math.sin(theta),q,red)
    }
    for(const [k,t] of [[.199,.4],[2.275,.151]])f.solid(v,g+k,-.278,new T.BoxGeometry(.729,t,.113).rotateY(theta),red)
    f.solid(v,g+1.277,-.278,new T.PlaneGeometry(.537,1.796).rotateY(theta),'shopGlass')
    box(u,g+1.007,-.927,1.8,.103,.722,0x795238)
    for(let j=0;j<4;j++)box(u,g+1.026+j*.369,-2.397,1.799,.056,.419,0xaa7145)
    for(let j=0;j<24;j++){
      const a=u+(j%8-3.5)*.213,k=g+1.061+Math.floor(j/8)*.369
      const tint=[0x395039,0x703b1e,0xb5934e,0x434129,0x792626][(j*j+j+13*s+18)%5]
      f.column(a,k+.096,-2.279,.041,.055,.199,tint,7)
      f.column(a,k+.226,-2.279,.021,.033,.076,tint,7)
      f.column(a,k+.103,-2.279,.055,.055,.064,j%3?lime:edge,7)
    }
  }
  box(x,g+2.558,.034,5.609,.638,.282,red)
  fascia(w,f,x,g+2.558)
  for(let j=0;j<43;j++){
    const u=x+(j-21)*.145,m=j%2?lime:red
    box(u,g+3.049,.937,.146,.059,1.81,m,0,.298)
    if(j%2===0)box(u,g+3.039,.953,.081,.081,1.801,edge,0,.298)
    box(u,g+2.675,1.788,.146,.262,.051,m)
    f.ball(u,g+2.551,1.789,.073,.053,.031,m)
  }
  for(const s of S){
    box(x+s*2.783,g+2.707,.957,.042,.057,1.58,ink)
    box(x+s*2.783,g+2.436,.96,.059,.037,1.658,ink,0,-.35)
  }
  balcony(f,x,g+3.792,7.439,.794,lime)
  for(let i=0;i<12;i++){
    const a=x+(i-5.5)*.555,l=g+4.004
    f.solid(a,l+.312,.803,new T.TorusGeometry(.207,.019,4,18),lime)
    box(a,l,.534,.554,.256,.371,0x744137)
    for(let j=0;j<4;j++){
      f.ball(a+(j-1.5)*.145,l+.176,.612,.137,.147,.195,0x40542b)
      f.ball(a+(j-1.5)*.16,l+.236,.786,.059,.061,.076,j%2?0xac2536:0x991d29)
    }
  }
}
export function portFront(w,f,id,edge,bays){
  const openings=doors.get(id+'-'+edge)
  if(!openings)return false
  const {L,grade}=f
  if(id===palace){
    // St Nicholas return. The stair turns just beyond the last dark
    // fanlight. Door spacing and colours away from the corner are inferred.
    for(const [i,a] of openings.entries()){
      const x=a[0],m=[green,0x684a31,0x213e4d,blue][i]
      const lo=[0,8.829,18.991,27.942][i],hi=[8.829,18.991,27.942,L][i]
      house(w,f,lo,hi,bays,m,[x,x+2.674],i<2?['go','rs','ss','sg']:['so','gr','ss','gs','ss'])
      entry(f,a,m,true)
      casement(w,f,x+2.718,grade(x+2.718)+.818,1.17,1.756,ink,'bars')
    }
    lines(f,.116,L-.16,3.12)
  }else if(edge===2){
    for(const [i,a] of openings.entries())entry(f,a,i?blue:green,true)
    house(w,f,0,L,bays[1].roof,blue,[2.637,6.815,9.368],['rso','sgs','oss'])
    shutter(f,9.265,grade(9.265)+.044,1.074,2.301,0x65665e)
  }else{
    pizzeria(w,f)
    const roof=bays[1].roof
    for(const x of [2.354,5.223,8.061])for(const y of [grade(shop[0])+4.489,roof-4.875])
      casement(w,f,x,y,1.105,2.035,0x31494a)
    crown(f,0,10.238,roof)
    for(const [i,a] of openings.slice(1).entries()){
      const [x]=a,y=grade(x),color=[blue,0x625044,green][i]
      entry(f,a,color,!i)
      gallery(w,f,x,y+3.876,2.118,2.408,color,4,.779)
      casement(w,f,x+2.478,y+.871,1.145,1.782,ink,'bars')
      casement(w,f,x+2.478,y+4.287,1.184,1.965,color)
      if(i<2)casement(w,f,x,y+7.714,1.161,1.923,color)
    }
  }
  return true
}
