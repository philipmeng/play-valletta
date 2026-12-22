// The group between Ardnael and the ochre door. The small room above
// number 79 appears red in June. The two wider neighbouring rooms have
// different bracket profiles and different patterns of glazing.
import * as T from 'three'
import {surface,glass} from './storefront.js'
import {arc} from './merchantsStone.js'
const run=q=>['rp-run',521,926,q],row=q=>['rp-doors',926,521,q]
const S=[-1,1],pale='light',stone='stone',umber='dark',metal=0x292623
const red=0x9d2520,navy=0x1d2431,rose=0x8b3f4b,ivory=0xe4d6bd
const shutters=row([793,289,899,274,922,390,809,402])
// Downhill offsets. Trace in reverse order to follow the footprint.
const openings=[
  [5.541,1.188,.733,2.61],[8.383,1.366,.758,3.221],
  [10.982,1.084,.678,2.371],[13.14,1.661,.638,3.327],[16.28,1.473,.698,3.555]
]
export const paintedUpperCuts=L=>openings.map(([x,...dims])=>[L-x,...dims]).reverse()

function returnStone(f,x,y,d,pink){
  const a=new T.Shape()
  a.moveTo(0,0);a.lineTo(d,0);a.lineTo(d,-.11)
  if(pink){
    a.bezierCurveTo(d,-.593,.52*d,-.898,.22*d,-.861)
    a.lineTo(0,-.861)
  }else{
    a.lineTo(d*.896,-.137)
    a.bezierCurveTo(d*.817,-.528,d*.391,-.28,d*.299,-.692)
    a.lineTo(.295*d,-.761);a.lineTo(0,-.761)
  }
  a.closePath()
  const g=new T.ExtrudeGeometry(a,{depth:.276,curveSegments:8,bevelSize:.017,bevelThickness:.024,bevelSegments:2})
  g.rotateY(-Math.PI/2).translate(.138,0,0)
  f.solid(x,y,0,g,pink?stone:pale)
  if(!pink)f.box(x,y-.797,.156,.384,.084,.35,ivory)
  f.box(x,y-.036,d*.5,.351,.101,d+.029,pink?umber:pale)
}

function room(w,f,x,y,b,h,d,paint,n,front,end){
  const pink=paint===rose,small=paint===red,mid=small?.925:pink?.898:.839
  const {box}=f
  box(x,y+h/2,d*.475,b-.032,h-.033,d*.945,paint)
  if(front)surface(f,front,x,y+.022,d-.016,b-.033,h-.045)
  for(const s of S){
    const u=x+s*b/2
    if(end){
      surface({solid(v,z,t,g,m){
        const [X,Z]=f.at(u+s*t,d*.5-s*v)
        w.mesh(g,m,X,z,Z,f.yaw+s*Math.PI/2)
      }},end,0,y+.014,.004,d-.018,h-.033)
    }
    box(u,y+mid/2,d*.5,.078,mid,d,paint)
    if(small)box(u,y+(mid+h)*.5,d*.5,.045,h-mid,d-.08,0x40414a)
    for(const t of [.042,d-.032])box(u,y+h*.5,t,.1,h,.097,paint)
    for(const t of [.061,mid-.055,mid+.024,h-.083,...(paint===navy?[h-.579]:[])])
      box(u,y+t,d*.5,.109,.066,d+.086,paint)
  }
  for(let k=0;k<n;k++){
    const u=x+b*((k+.5)/n-.5),width=b/n
    if(small){
      surface(f,run([245,422,253,418,253,452,245,455]),u,y+mid,d-.005,width-.048,h-mid-.025)
      box(u,y+mid*.5,d-.014,width-.036,mid,.07,paint)
    }
    glass(w,f,u,y+mid+.025,d+.013,width-.063,h-mid-.132)
    if(!pink){
      for(const a of [.137,mid-.151])box(u,y+a,d+.037,width-.153,.042,.047,paint)
      for(const s of S)box(u+s*(width/2-.083),y+mid*.5,d+.037,.039,mid-.246,.048,paint)
    }else f.ball(u,y+.447,d+.016,.041,.039,.016,0xac7376,7)
  }
  for(let i=0;i<=n;i++){
    const u=x+b*(i/n-.5)
    box(u,y+(h+mid)/2,d+.028,i%n?.065:.096,h-mid,.074,paint)
    if(pink||i===0||i===n)box(u,y+mid/2,d+.021,.073,mid,.086,paint)
  }
  for(const a of [.048,mid-.081,mid+.018,h-.094,...(paint===navy?[h-.577]:[])])
    box(x,y+a,d+.033,b+.091,.068,.091,paint)
  for(const [t,ex,ht,m] of [[-.192,.073,.183,pink?stone:pale],[-.092,.183,.071,pink?stone:0xcab58c],
    [-.023,.089,.075,paint],[h,.126,.107,paint],[h+.087,.267,.067,paint],[h+.134,.303,.038,0x554436]])
    box(x,y+t,.5*d,b+ex,ht,d+.617*ex,m)
  for(const u of small?[-.355,.355]:[-.416,0,.416])returnStone(f,x+u*b,y-.257,d,pink)
  if(pink)for(let k=0;k<35;k++)box(x+(k-17)*b/34,y+h+.123,d+.088,.062,.067,.19,rose,0,.138)
}

function barred(f,x,y,b,h,picture,n=6,depth=.1){
  f.box(x,y+h*.5,depth-.034,b+.074,h+.062,.051,0x362c2a)
  surface(f,picture,x,y,depth,b,h)
  for(let i=0;i<n;i++){
    const a=x+b*(i/(n-1)-.5)
    f.box(a,y+h*.5,depth+.091,.021,h+.104,.023,metal)
    f.column(a,y+h+.089,depth+.091,.001,.04,.119,metal,5)
  }
  for(const t of [.024,h*.526,h-.026])f.box(x,y+t,depth+.089,b+.095,.029,.026,metal)
}

function doors(f,i){
  const [off,b,d,H]=openings[i],x=f.L-off,base=f.grade(x)
  const y=base+.139,back=.053-d,h=[2.338,2.332,2.191,2.347,2.322][i]
  const paint=[red,navy,0x78414d,0x7e3a4a,0x842034][i]
  const {box}=f,half=b/2
  const leaves=[null,run([289,630,306,630,306,772,287,763]),row([849,421,916,416,921,480,850,481]),
    row([655,363,743,357,765,518,669,518]),row([522,389,582,387,588,448,526,450])]
  box(x,y+h*.5,back-.031,b,h+.057,.062,paint)
  if(leaves[i])surface(f,leaves[i],x,y,back+.004,b-.04,h)
  for(const s of S)box(x+s*(half-.038),y+h*.5,back+.028,.083,h,.078,paint)
  box(x,y+h*.5,back+.021,.019,h,.037,i===0?0x641916:metal)
  box(x,y+h,back+.022,b,.065,.076,paint)
  if(i===0||i===2||i===4){
    for(const s of S){
      const u=x+s*b*.199
      f.ball(u,y+1.047,back+.064,.069,.07,.025,metal,9)
      f.ball(u,y+1.047,back+.12,.041,.043,.058,i===0||i===4?0x93734c:metal,9)
    }
  }
  if(i===1||i===4){
    const trim=i===4?stone:ivory,t=y+h,rise=half*.971
    const path=new T.Shape()
    path.moveTo(-half,H-h);path.lineTo(-half,0)
    path.absellipse(0,0,half,rise,Math.PI,0,true)
    path.lineTo(half,H-h);path.closePath()
    f.solid(x,t,-d,new T.ExtrudeGeometry(path,{depth:d+.018,curveSegments:15,bevelEnabled:false}),trim)
    f.solid(x,t,back,new T.CircleGeometry(half,32,0,Math.PI).scale(1,rise/half,1),0x141314)
    arc(f,x,t,.068,b,rise,.144,.18,trim)
    arc(f,x,t,.174,b+.132,rise+.062,.037,.059,pale)
    for(let j=-3;j<=3;j++){
      const x0=j*b/8
      const H=rise*Math.sqrt(1-(x0/half)**2)
      box(x+x0,t+H*.5,back+.054,.02,H,.022,metal)
      if(i===4&&Math.abs(j)<3)
        f.solid(x+x0,t+.285,back+.062,new T.TorusGeometry(.098,.014,5,12).scale(.835,1.46,1),metal)
    }
    for(const s of S){
      const u=x+s*(half+.12)
      box(u,y+h/2,.064,.246,h+.049,.188,trim)
      box(u,y+h/2,.169,.061,h,.053,pale)
      box(u,t-.024,.118,.347,.137,.273,pale)
      box(u,y+.187,.13,.308,.553,.302,trim)
      // Reverse curves run from the flat hood around the shoulders.
      const p=new T.Shape()
      p.moveTo(0,0);p.bezierCurveTo(.048,-.311,.176,-.452,.42,-.506)
      p.lineTo(.42,-.61);p.bezierCurveTo(.056,-.529,-.078,-.315,-.082,0);p.closePath()
      const g=new T.ExtrudeGeometry(p,{depth:.203,bevelEnabled:false}).scale(s,1,1)
      f.solid(x+s*(half-.267),t+rise+.337,-.006,g,trim)
    }
    for(const [v,a,h] of [[.265,.112,.129],[.38,.283,.087],[.447,.183,.046]])
      box(x,t+rise+v,.101,b+a,h,.321,trim)
    box(x+.126,y+1.517,back+.059,.338,.098,.051,i===4?0x917249:metal)
    box(x+.126,y+1.517,back+.09,.281,.049,.019,0x272323)
    if(i===1){
      box(x+.825,y+1.253,.197,.171,.309,.072,0xf7f2df)
      box(x+.825,y+1.314,.238,.084,.091,.021,metal)
      f.ball(x-.491,y+1.006,back+.066,.056,.053,.058,0xae8650,10)
    }
  }else{
    // Close the short head of each opening independently on the slope.
    const cap=H-h-.139
    box(x,y+h+cap/2,-d*.5,b,cap,d,i===2?umber:stone)
  }
  box(x,y-.137,.087-d/2,b+.092,.269,d+.267,i===1?umber:pale)
  box(x,y-.037,.018-d/2,b+.114,.081,d+.115,i===1?0x49413c:pale)
  return {x,y,h,back}
}

// The number and both fittings at 81 are on the original leaves.
// Only 79 needs a separate plaque, as its lintel is new plaster.
function address(f,{x,y,h}){
  const c=document.createElement('canvas')
  c.width=256;c.height=156
  const k=c.getContext('2d')
  k.textAlign='center';k.textBaseline='middle'
  k.font='bold 134px Georgia,serif'
  k.fillStyle='#f2e3c8';k.fillRect(0,0,256,156)
  k.fillStyle='#31241d';k.fillText('79',128,83,227)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const m=new T.MeshStandardMaterial({name:'Republic · 79',map,roughness:.77})
  f.solid(x,y+h+.139,.061,new T.PlaneGeometry(.212,.122),m)
}

// The upper floors step down at the party wall. The March view resolves
// the upper railing and a narrow sash beside the dark timber room.
function upper(f,top,blue,pink){
  const x=f.L-7.162,{box}=f,base=blue+3.397
  const pane=run([341,180,371,153,371,276,341,293])
  for(const [u,y,b,h,img] of [[x,base,1.301,2.917,pane],
    [f.L-5.528,blue+.508,.734,1.829,run([420,327,440,314,440,413,420,418])]]){
    box(u,y+h/2,.066,b+.068,h+.073,.099,0x232027)
    surface(f,img,u,y,.119,b,h)
    for(const s of S)box(u+s*(b+.16)*.5,y+h/2,.069,.147,h+.206,.174,stone)
    box(u,y+h+.102,.076,b+.358,.142,.214,pale)
    box(u,y-.091,.158,b+.466,.137,.433,pale)
    box(u,y+h/2,.153,.046,h,.061,navy)
    for(const v of [.319,.693])box(u,y+h*v,.151,b,.039,.069,navy)
  }
  for(let i=-6;i<=6;i++)box(x+i*.128,base+.519,.347,.021,1.096,.023,metal)
  for(const h of [.128,.963,1.062])box(x,base+h,.347,1.62,.031,.038,metal)
  for(const s of S)for(const h of [.128,1.062])box(x+s*.779,base+h,.18,.025,.031,.339,metal)
  for(const [u,y,b,h] of [[f.L-11.274,pink+3.216,.947,1.911],[f.L-15.783,pink+3.077,1.248,2.083]]){
    box(u,y+h/2,.075,b+.107,h+.099,.118,0x493b32)
    surface(f,shutters,u,y,.151,b,h)
    box(u,y-.05,.182,b+.308,.127,.396,pale)
    box(u,y+h+.104,.108,b+.201,.157,.227,stone)
  }
  const sx=f.L-10.117
  box(sx,(blue+top)/2,.116,.049,top-blue,.062,0x4a3d35)
  for(let i=0;i<5;i++)box(sx,blue+.838+i*1.661,.13,.111,.05,.085,metal)
  for(let i=0;i<10;i++)box(f.L-10.862-i*.68,top-.769,.128,.169,.201,.219,stone)
  // A slack cable crosses the weathered wall above the pink room.
  const cable=new T.CatmullRomCurve3([[10.135,blue+2.58],[12.253,pink+2.86],[16.743,pink+3.02],[17.811,pink+3.222]]
    .map(([off,h])=>new T.Vector3(f.L-off,h,.212)))
  f.solid(0,0,0,new T.TubeGeometry(cable,18,.012,4,false),metal)
}

export function paintedUpper(w,f,top){
  const {box,L}=f
  const [redDoor,black,hatch,tall,arch]=openings.map((_,i)=>doors(f,i))
  const blueY=black.y+4.291,pinkY=tall.y+4.915
  // The small projecting room and its neighbour have only a narrow gap.
  const r=redDoor.x
  room(w,f,r,redDoor.y+3.645,1.614,1.934,.695,red,2)
  box(r,redDoor.y+3.006,.041,1.116,.697,.093,0x2d2822)
  surface(f,run([345,580,365,579,365,621,346,616]),r,redDoor.y+2.691,.091,1.034,.63)
  for(const s of S)box(r+s*.498,redDoor.y+3.009,.107,.064,.684,.074,red)
  box(r+.818,redDoor.y+1.432,.072,.198,.289,.185,0xafa492)
  box(r+.818,redDoor.y+1.486,.169,.126,.033,.023,0x5b514d)
  const air=L-4.597
  for(let j=0;j<7;j++)box(air,f.grade(air)+.157+j*.066,.093,.481,.049,.107,0x333844,0,.301)
  // The white plaster only extends to the seam beyond the black door.
  for(const [a,b] of [[6.139,7.7],[9.066,10.158]]){
    const u=L-(a+b)/2,y=f.grade(u)-.377
    box(u,(y+blueY)/2,.007,b-a,blueY-y,.051,ivory)
  }
  box(black.x,blueY-.462,.003,1.371,.899,.054,ivory)
  room(w,f,L-8.281,blueY,3.531,2.829,1.052,navy,5,
    run([241,393,337,346,337,471,240,498]),run([342,349,381,356,379,476,342,469]))
  // Blind maroon hatch with exterior louvres. Keep the iron access
  // panel beside it separate from the shutters and mail slot.
  const h=hatch.y+2.371
  surface(f,shutters,hatch.x,h,.074,1.082,1.374)
  box(hatch.x,h+.692,.128,.042,1.384,.079,0x703942)
  box(hatch.x+.717,hatch.y+1.241,.126,.186,.298,.212,pale)
  box(hatch.x+.717,hatch.y+1.303,.24,.146,.045,.047,0x615248)
  const grille=row([642,285,729,275,746,342,651,352])
  barred(f,tall.x,tall.y+2.409,1.604,.948,grille,8,.055)
  const o=tall.y+3.977
  f.solid(tall.x,o,.067,new T.CircleGeometry(.373,27),0x241911)
  f.solid(tall.x,o,.108,new T.TorusGeometry(.403,.058,6,28),stone)
  f.solid(tall.x,o,.198,new T.TorusGeometry(.407,.019,5,28),metal)
  for(const s of S)for(let i=-2;i<=2;i++){
    const a=i*.143,angle=s*Math.PI/4
    box(tall.x+a*Math.cos(angle),o+a*Math.sin(angle),.203,.016,2*Math.sqrt(.413**2-a*a),.022,metal,angle)
  }
  const t=arch.y+3.886
  box(arch.x,t+.338,.059,1.271,.712,.094,0x281d17)
  surface(f,row([521,257,565,245,565,284,521,291]),arch.x,t,.111,1.28,.681)
  box(arch.x,t+.287,.147,1.302,.024,.044,metal)
  box(arch.x,t-.047,.123,1.448,.104,.268,stone)
  room(w,f,L-14.354,pinkY,5.777,2.664,1.128,rose,5,
    row([467,85,699,1,716,91,467,161]),run([197,433,228,438,227,518,196,515]))
  upper(f,top,blueY,pinkY)
  address(f,redDoor)
  // In the June photograph a loose festoon cuts across the timber
  // rooms. Its far support is out of frame. Keep it above the road.
  const p=t=>new T.Vector3(L-6.492-2.164*t,blueY+1.851+.426*t-2.092*t*(1-t),.043+8.787*t)
  const string=new T.CatmullRomCurve3([0,.25,.5,.75,1].map(p))
  f.solid(0,0,0,new T.TubeGeometry(string,20,.01,4,false),0x403c32)
  for(let i=0;i<9;i++){
    const {x,y,z}=p((i+.451)/9)
    f.column(x,y-.058,z,.019,.023,.134,metal,6)
    f.ball(x,y-.148,z,.043,.061,.043,0xf5e6c8,8)
  }
}
