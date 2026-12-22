import * as T from 'three'
import {annaFrame,annaWire} from './annaStreet.js'
import {surface,glass} from './storefront.js'
import {shopText,trim,shutters,gallerySlab,timberGallery,ironRail} from './melitaShops.js'

// 730422131, Melita return at Strait. See VAL 393–394 and 1773–1774.
// The two outer cuts at 48–49 extend through the upper storey. Keep a
// separate entrance and shallow balcony to the right of the carved portal.
export const crestEnd=21.566
export const crestCuts=[
  [2.424,1.389,1.051,11.391],[6.57,1.516,1.258,4.032],[10.586,1.366,.79,11.31],
  [14.252,1.398,.853,3.357],[17.17,1.647,1.108,3.633],[20.036,1.324,.882,3.373]
]
const S=[-1,1],stone='stone',pale='light',old='dark',oak=0x674a3c,umber=0x493729,
  iron=0x292823,ash=0xaa8768,cream=0xc0a287,green=0x2d443a,black=0x1c2422
const sample=v=>['sw-crest',358,480,v]

function rim(f,x,y,b,h){
  for(const s of S){
    f.box(x+s*(b*.5+.103),y+h/2,.059,.208,h,.153,stone)
    f.box(x+s*(b*.5+.017),y+h/2,.138,.054,h,.074,pale)
  }
  for(const [v,B,d,H,c]of [[.107,.425,.178,.224,stone],[.278,.573,.238,.126,old],[.386,.679,.316,.104,pale]])
    f.box(x,y+h+v,d*.44,b+B,H,d,c)
}
function fill(f,[u,b,d],a,h){
  if(h>a)f.box(u,(a+h)*.5,-d/2,b,h-a,d,stone)
}
function door(f,i,h,paint){
  const bay=crestCuts[i],[x,b,d,H]=bay,g=f.grade(x)
  const y=Math.max(f.grade(x-b/2),f.grade(x+b/2))+.081,z=-d+.136,fan=h-.684
  fill(f,bay,g-.444,y)
  f.box(x,y-.068,.038,b+.149,.139,.168,pale)
  f.bar(x,y+h/2,z-.054,b,h,.114,paint)
  for(const s of S){
    const u=x+s*b*.237
    for(const [v,r]of [[.198,.293],[.576,.396],[.879,.095]]){
      f.bar(u,y+fan*v,z+.021,b*.379,fan*r,.043,paint)
      trim(f,u,y+fan*v,z+.049,b*.368,fan*r,.036,umber)
    }
    f.ball(x+s*.096,y+1.143,z+.123,.051,.051,.067,0xa88858,7)
  }
  f.bar(x,y+fan*.5,z+.041,.041,fan,.084,paint)
  f.bar(x,y+fan+.321,z+.026,b,.647,.064,black)
  if(i<2)surface(f,sample([131,350,180,352,181,378,131,377]),x,y+fan+.036,z+.063,b-.106,.598)
  for(let k=-2;k<=2;k++)for(const s of S)
    f.solid(x+k*b*.165,y+fan+.327+s*.13,z+.08,new T.TorusGeometry(.104,.012,4,12),iron)
  trim(f,x,y+fan+.33,z+.084,b-.064,.62,.069,paint)
  rim(f,x,y,b,h)
  if(i<2)shopText(f,x+(i? -1:1)*(b*.5+.111),y+2.15,.19,.159,.129,String(48+i),'#fff4dc','#34393b')
  fill(f,bay,y+h,g+(i===0?7.284:H))
  return y+h
}

// Contour traced around the helmet, shield and scrolls, in the same
// 358 × 480 coordinate frame as the photo. Outside it the wall is stone.
const edge=[[102,302],[114,296],[126,294],[138,297],[133,287],[136,279],[132,266],
  [139,263],[140,254],[147,249],[144,244],[163,246],[165,251],[161,254],
  [165,263],[174,266],[175,273],[171,283],[169,292],[162,299],[175,298],
  [193,303],[201,308],[177,308],[145,306],[103,304]]
function carvedDoor(f,h){
  const x=crestCuts[1][0],y=h+.473
  const shape=new T.Shape(edge.map(([u,v])=>new T.Vector2((u-152)*.0216,(305-v)*.0232)))
  const cap=new T.ShapeGeometry(shape),p=cap.attributes.position,uv=cap.attributes.uv
  for(let i=0;i<p.count;i++)uv.setXY(i,(152+p.getX(i)/.0216)/358,1-(305-p.getY(i)/.0232)/480)
  f.solid(x,y,.014,new T.ExtrudeGeometry(shape,{depth:.173,bevelEnabled:false}),old)
  f.solid(x,y,.194,cap,'sw-crest')
  surface(f,sample([120,319,195,323,193,343,121,339]),x,h+.004,.185,1.78,.33,
    (s,t)=>.06*Math.sin(Math.PI*s)*Math.sin(Math.PI*t))
  for(const s of S){
    f.box(x+s*.91,h-.219,.151,.209,.782,.327,old)
    for(const a of [0,.477])f.solid(x+s*.924,h-a,.338,new T.TorusGeometry(.085,.033,5,11),pale)
  }
}
function gallery(f,x,y){
  const b=3.537,d=1.018,h=3.182,c=b/5
  gallerySlab(f,x,y,b,d,4,true)
  const front=[
    [99,44,119,55,119,122,99,110],[124,57,145,69,145,136,124,124],
    [149,73,172,85,172,149,149,137],[176,85,197,97,197,162,176,150],
    [202,100,222,112,222,175,202,164]]
  for(let i=0;i<5;i++){
    const u=x+(i-2)*c
    f.bar(u,y+2.095,d-.113,c,2.092,.112,umber)
    surface(f,sample(front[i]),u,y+1.048,d-.051,c-.066,2.061)
    glass(f.w,f,u,y+1.062,d-.033,c-.077,2.024)
    f.bar(u,y+2.421,d+.019,c,.069,.096,ash)
  }
  for(let i=0;i<=5;i++){
    // The two inner mullions stop at the single broad central panel.
    const sill=i===2||i===3?1.048:0
    f.bar(x+(i-2.5)*c,y+(h+sill)*.5,d,i===0||i===5?.105:.077,h-sill,.094,cream)
  }
  for(const s of S){
    f.bar(x+s*(b*.5-.039),y+h*.5,d*.5,.087,h,d,ash)
    const u=x+s*(b*.5+.008)
    f.bar(u,y+2.066,d*.481,.025,1.976,d-.18,0x6b6960)
    f.bar(u,y+2.434,d*.5,.047,.067,d,cream)
    f.bar(u,y+.506,d*.5,.044,.59,d-.233,cream)
  }
  f.bar(x,y+.513,d-.095,b,1.036,.184,ash)
  for(const [u,w]of [[-2*c,c],[0,3*c],[2*c,c]]){
    trim(f,x+u,y+.516,d+.033,w-.112,.716,.064,oak)
    trim(f,x+u,y+.516,d+.063,w-.191,.629,.037,cream)
  }
  for(const [v,H,t,k]of [[.068,.134,.119,oak],[.974,.137,.086,cream],[1.058,.046,.153,oak],
    [3.105,.113,.084,cream],[3.227,.145,.163,ash],[3.319,.049,.236,umber]])
    f.bar(x,y+v,d*.505,b+t,H,d+t,k)
}
function sideWindows(f,y){
  for(const i of [0,2]){
    const [x,b,d,H]=crestCuts[i],a=f.grade(x)+H,y0=i?y+7.284:f.grade(x)+7.284
    f.bar(x,(a+y0)/2,-.356,b,a-y0,.123,black)
    shutters(f,x,y0,-.172,b,a-y0,0x8e7e68,false)
    for(const j of [1,2])f.bar(x,y0+(a-y0)*j/3,-.054,b,.098,.079,cream)
    rim(f,x,y0,b,a-y0)
    for(const v of [.058,.189])f.box(x,y0-v,.103,b+.456,.122,.302,pale)
  }
  const [x,b,d]=crestCuts[2],g=f.grade(x),lo=g+1.99,hi=lo+2.74
  f.bar(x,g+1.018,-d+.116,b,2.168,.094,green)
  trim(f,x,g+.918,-d+.195,b-.135,1.678,.065,black)
  f.bar(x,(lo+hi)/2,-.359,b,hi-lo,.13,green)
  for(const s of S)trim(f,x+s*b*.231,lo+1.337,-.275,b*.426,2.472,.06,black)
  rim(f,x,lo,b,hi-lo)
  fill(f,crestCuts[2],hi,y+7.284)
  f.box(x,lo-.128,.218,b+.178,.178,.589,stone)
  for(const a of [.051,.884,.983])f.bar(x,lo+a,.482,b+.048,.037,.042,0xc7c5ab)
  for(let j=-4;j<=4;j++){
    const u=x+j*.158
    f.bar(u,lo+.497,.482,.024,.924,.032,0xabae9f)
    if(j%2===0)for(const s of S)f.solid(u,lo+.494+s*.224,.482,new T.TorusGeometry(.069,.014,4,12),cream)
  }
}
export function melitaCrest(w,face,top){
  const f=annaFrame(w,face),x=crestCuts[1][0],y=f.grade(x)
  door(f,0,3.989,umber)
  carvedDoor(f,door(f,1,3.846,0x493c2f))
  sideWindows(f,y)
  gallery(f,x,y+7.532)
  for(const v of [.172,.332,.537])f.box(6.351,top-v,.107,12.77,.149,.279,old)
  // Near the next roof change the dark oriel sits a storey below the
  // open iron balcony. Only the top of the second house is in VAL 1773.
  for(let i=3;i<6;i++){
    const [u,b]=crestCuts[i]
    door(f,i,i===4?3.421:3.156,green)
    for(let j=0;j<3;j++){
      const a=y+4.199+j*3.281
      if(i===4&&j===0){timberGallery(f,u,a,2.523,4,black,2);continue}
      rim(f,u,a,b,2.323)
      f.bar(u,a+1.157,.027,b,2.325,.075,black)
      shutters(f,u,a,.076,b,2.319,green,false)
      if(i===4&&j===1){
        f.box(u,a-.098,.419,2.641,.187,1.031,stone)
        ironRail(f,u,a,2.448,.871,true)
      }
    }
  }
  for(const v of [.122,.359])f.box(17.117,top-v,.123,8.939,.201,.378,pale)
  // The cable fits between the helmet and the four stone corbels.
  annaWire(f,[[0,y+6.461,.153],[4.334,y+6.426,.161],[4.577,y+6.302,.134],[4.63,y+6.024,.137],
    [8.349,y+5.996,.132],[8.611,y+6.302,.157],[8.904,y+6.426,.15],[12.732,y+6.366,.154],
    [12.902,y+6.218,.146],[12.938,y+4.636,.148],[13.022,y+4.527,.075],[13.022,y+4.527,0]],.029,iron)
  annaWire(f,[[.902,y+12.782,.159],[.912,y+6.347,.16],[.86,y+5.422,.157],[.897,y+.038,.164]],.037,umber)
  f.solid(1.482,y+2.96,.259,new T.CircleGeometry(.245,20),0xa8382c)
  f.bar(1.482,y+2.956,.274,.331,.089,.021,0xf9f3e7)
  f.finish()
}
