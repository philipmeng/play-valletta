import {annaFrame} from './annaStreet.js'
import {surface} from './storefront.js'
import {crown,pediment,pier} from './merchantsStone.js'
import {trim} from './melitaShops.js'

// Looking along Triq Melita towards Merchants Street. The front order
// returns around the corner. The wall by the crossing is better recorded
// than the sacristy end. The former lateral entrance is masonry throughout.
const proof=q=>['zak-pier',480,640,q]
const vent=proof([25,400,48,393,47,467,24,473])
const reveal=proof([49,174,79,163,76,236,45,249])
const capital=proof([141,286,171,276,170,328,141,339])
const toe=proof([62,536,88,536,88,606,60,606])
const stone='stone',pale='light',iron=0x272729,S=[-1,1]

function recess(f,x,y,b,h,sample,open){
  // A deep lining inside the projecting order, including the sloping sill.
  f.box(x,y+h*.5,.028,b+.292,h+.303,.086,stone)
  surface(f,sample,x,y,.079,b,h)
  for(const [z,t,w]of [[.116,.109,.097],[.173,.048,.034],[.216,.046,.092]]){
    for(const s of S){
      f.box(x+s*(b+t)*.5,y+h*.5,z,t,h+2*t,w,pale)
      f.box(x,y+h*.5+s*(h+t)*.5,z,b,t,w,stone)
    }
  }
  f.box(x,y-.128,.142,b+.39,.116,.365,pale,0,-.14)
  if(open){
    for(let i=1;i<=8;i++)f.bar(x+(i/9-.5)*b,y+h*.5,.147,.023,h,.028,iron)
    for(const t of [.19,.52,.85])f.bar(x,y+t*h,.153,b,.034,.04,iron)
  }
}

export function jamesSide(w,face,top){
  const f=annaFrame(w,face),x=f.L/2,base=w.ground(254.99,107.23),split=base+10.195
  crown(f,0,f.L,split,.755)
  crown(f,0,f.L,top,.677)
  for(const h of [base+.421,base+1.343,base+1.493,split-1.253,split-.746,top-1.113])
    f.box(x,h,.087,f.L,.133,.264,pale)
  f.box(x,base+.192,.066,f.L,.861,.193,stone)
  f.box(x,base+.817,.025,f.L,.81,.074,pale)
  for(const [j,u] of [.639,3.745,8.827,16.285,21.362,24.487].entries()){
    const outside=j===0||j===5
    for(const s of S){
      const a=u+s*.266
      pier(f,a,base+.39,8.63,.509,.329)
      pier(f,a,split,top-split-.606,.508,.244)
      for(const h of [base+7.918,top-1.643]){
        surface(f,capital,a,h,.372,.636,.927,(u,v)=>Math.sin(Math.PI*v)*(.084+.054*Math.cos(6*Math.PI*u)))
        for(const k of S)f.ball(a+k*.25,h+.691,.392,.106,.119,.102,pale,8)
        f.box(a,h+.865,.223,.724,.12,.487,pale)
      }
      if(outside)surface(f,toe,a,base+.913,.339,.497,2.16)
    }
    for(const h of [split,top])crown(f,u-.697,u+.697,h+.051,.842)
  }
  for(const u of [2.159,22.974]){
    recess(f,u,base+5.939,.449,.831,vent,true)
    recess(f,u,split+1.071,1.044,2.74,reveal,false)
    f.bar(u,base+3.284,.041,.137,.383,.097,iron)
  }
  for(const a of [6.312,18.808]){
    recess(f,a,base+3.876,1.711,2.701,vent,true)
    recess(f,a,split+1.01,1.795,2.826,reveal,false)
  }
  // The seams of the in-fill stop at the old jambs.
  for(let i=0;i<12;i++){
    const y=base+.176+i*.334
    f.box(x,y,.048,2.362,.322,.119,i%4===1?pale:stone)
    f.bar(x+(i%2?.36:-.218),y,.111,.012,.322,.012,0x887865)
  }
  for(const s of S){
    f.box(x+s*1.308,base+2.067,.097,.248,4.241,.242,stone)
    f.box(x+s*1.153,base+2.068,.126,.071,4.127,.285,pale)
  }
  crown(f,x-1.664,x+1.664,base+4.503,.422)
  pediment(f,x,base+4.546,3.22,.58,false,.239)
  recess(f,x,base+5.805,1.803,1.111,vent,true)
  recess(f,x,split+1.009,2.164,3.189,reveal,false)
  trim(f,x,base+6.354,.158,1.764,1.112,.04,iron)
  f.finish()
}
