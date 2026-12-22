import * as T from 'three'
import {johnSurround,johnLantern,johnUpper} from './cathedralSquare.js'
import {annaFrame,annaWire} from './annaStreet.js'
import {shopText,trim} from './melitaShops.js'
import {glass,surface} from './storefront.js'

// The square itself owns the first arch round each corner. The north
// range also stops short of the two watch shop windows on Republic Street.
const spring=5.259, roof=18.4, opening=3.02, sides=[-1,1]
const grey=0x817e71,bronze=0x35342e,brass=0xb69a6e,ivory=0xeee8d7,black=0x242324
const north=[
  ['cafe',1.66,0x513c31],['roller',1.22,0x504e49],['oak',1.36,0x44372b],
  ['pharmacy',1.85,0x235447],['amber',1.494,0x383536]
]
const south=[
  ['fashion',1.47,0x2f2c2b],['entry',1.56,0x655549],['cards',1.43,0x84785e],
  ['roller',1.37,0x5a5a52],['green',1.7,0x38483d],['display',1.88,0x918f86]
]
function plan(id,e,L){
  const left=id===730430041&&e===4
  if(!left&&!(id===540662453&&e===10))return
  const a=left?0:4.3,b=L-(left?4.3:10.36),row=left?south:north
  // The doorway builder takes height above each sill. Allow for the
  // northern 1:12 slope, keeping the top joint underneath the first deck.
  const cuts=row.map(([,d],i)=>[a+(i+.5)*(b-a)/row.length,opening,d,left?5.205:6.19+i*.358])
  return {a,b,left,row,cuts,long:true}
}
export function johnApproachCuts(id,e,L){return plan(id,e,L)?.cuts}

// A small display on either side of the paired doors. These are modelled
// objects behind reflective panels, not photographs of another business.
function shelves(f,x,y,z,sign){
  const colours=sign?[ivory,0x91b6b0,0xb9c7b3,0xc17c51,0xdec285]:[0x66ada5,0x874734,0x405981,0xc89955,0x7f8660]
  const w=sign?.778:1.103
  for(const s of sides){
    const u=x+s*(1.397-w/2)
    f.bar(u,y+.331,z-.04,w,.492,.193,sign?ivory:grey)
    f.bar(u,y+1.429,z-.155,w,1.744,.055,sign?0xbfc2ad:0x383637)
    for(let k=0;k<4;k++){
      const h=y+.574+k*.392
      f.bar(u,h,z-.01,w,.041,.246,sign?ivory:0xcfcfc4)
      const count=sign?6:4
      for(let j=0;j<count;j++){
        const v=u+((j+.5)/count-.5)*(w-.038)
        const c=colours[(j*3+k+(s+1))%colours.length]
        const a=.137+.03*((j+k*3)%4)
        if(sign){
          f.bar(v,h+.022+a/2,z,.095,a,.087,c)
          f.bar(v,h+.074,z+.05,.096,.031,.008,j%2?0x459084:ivory)
        }else{
          f.ball(v,h+.105,z,.077,a*.487,.08,c,7)
          f.column(v,h+.152+a*.29,z,.032,.049,.087,c,8)
          f.column(v,h+.202+a*.29,z,.049,.033,.023,brass,8)
        }
      }
    }
  }
}
function pharmacy(f,x,y,d){
  const z=-d+.572
  f.bar(x,y+2.761,z,2.852,.494,.155,0x1c4f40)
  shopText(f,x+.143,y+2.757,z+.081,2.159,.235,'HONEST PHARMACY','#f9f5e8',null,'bold 1em Arial')
  for(const s of sides){
    f.bar(x,y+2.76+s*.216,z+.084,2.814,.014,.009,brass)
    f.bar(x-1.168,y+2.76,z+.086,s>0?.296:.104,s>0?.104:.296,.017,ivory)
  }
  // A small green cross set flat on the pier, away from pedestrian space.
  const u=x+2.124,h=y+3.28
  for(const s of sides){
    const b=s>0?.611:.209,t=s>0?.209:.611
    f.bar(u,h,.236,b+.073,t+.073,.155,0x203b33)
    f.bar(u,h,.317,b,t,.027,0x40965c)
    f.bar(u,h,.34,b-.06,t-.06,.018,0x95d797)
  }
  shelves(f,x,y,-d+.265,true)
}
function shop(f,p,i){
  const [x,b,d,height]=p.cuts[i],[type,,paint]=p.row[i]
  const r=b*.5,g=f.grade(x),apex=spring+r
  johnSurround(f,x,b,spring,d,g+height-spring)
  johnLantern(f,x,apex-.594,-Math.min(.544,d*.33))
  // The up-street half of a 3m threshold sits up to 13cm higher. Use
  // one level stone sill with a deeper skirt at the downhill jamb.
  const y=Math.max(f.grade(x-r),f.grade(x+r))+.028
  f.box(x,y-.197,-d*.5,b,.394,d+.079,'paving')
  f.box(x,y-.022,-d*.5,b-.025,.053,d+.101,'light')
  const back=-d+.061,z=-d+.355
  const med=type==='pharmacy',casework=type==='display'
  const shut=type==='roller',door=type==='oak'||type==='green'
  const head=y+(med?2.492:shut?2.86:door?2.671:2.48)
  f.box(x,(apex+y)/2,back-.034,b,apex-y,.056,0x242320)
  // Fanlight behind the stone intrados, with slim radial bronze glazing bars.
  const top=shut?0x34312f:0x38403d
  f.bar(x,(spring+head)/2,back+.023,b-.055,spring-head,.041,top)
  for(let j=1;j<10;j++){
    const a=Math.PI*j/10
    f.bar(x+.739*Math.cos(a),spring+.739*Math.sin(a),z-.067,1.486,.026,.039,paint,a)
  }
  f.bar(x,spring,z-.065,b-.02,.093,.071,paint)
  f.bar(x,head+.163,z-.036,b-.045,.328,.146,paint)
  if(head+.48<spring){
    for(const s of sides)f.bar(x+s*.49,(head+.324+spring)/2,z-.058,.036,spring-head-.324,.051,paint)
    if(spring-head>1.366)f.bar(x,(head+.324+spring)/2,z-.06,b-.084,.061,.052,paint)
  }
  for(const s of sides)f.bar(x+s*(r-.058),(spring+y)/2,z-.019,.093,spring-y,.116,paint)
  const h=head-y-.061
  if(shut){
    surface(f,'roller',x,y+.036,back+.039,b-.168,h)
    for(let k=1;k<26;k++)f.bar(x,y+.033+h*k/26,back+.056,b-.18,.013,.015,0x5a544c)
    f.bar(x,y+.057,back+.065,b-.077,.096,.049,bronze)
  }else if(door){
    const span=1.857
    for(const s of sides){
      f.box(x+s*(b+span)*.25,head-h*.5,back+.076,(b-span)*.5,h+.109,.184,'stone')
      f.bar(x+s*1.165,y+1.38,back+.188,.213,.326,.044,brass)
      for(let k=0;k<3;k++)f.bar(x+s*1.165,y+1.29+k*.087,back+.216,.156,.04,.014,black)
    }
    surface(f,type,x,y+.054,back+.106,span,h)
    trim(f,x,y+.054+h*.5,back+.161,span,h,.073,paint)
    for(const s of sides)f.ball(x+s*.112,y+1.134,back+.192,.045,.045,.059,brass)
  }else{
    const pane=med||casework?-d+.51:z
    surface(f,med?'entry':casework?'amber':type,x,y+.047,back+.019,b-.14,h)
    if(med)pharmacy(f,x,y,d)
    if(casework)shelves(f,x,y,back+.217,false)
    trim(f,x,y+.047+h*.5,pane,b-.164,h,.068,paint)
    const split=med?.59:casework?.267:type==='cards'?.778:.653
    for(const s of sides){
      f.bar(x+s*split,y+.044+h*.5,pane,.046,h,.061,paint)
      if(!casework)f.bar(x+s*.082,y+1.18,pane+.063,.026,.406,.044,brass)
    }
    f.bar(x,y+.04+h*.5,pane,.04,h,.06,paint)
    f.bar(x,y+.153,pane,b-.122,.146,.072,paint)
    glass(f.w,f,x,y+.053,pane-.037,b-.14,h)
    if(type==='cafe'){
      f.bar(x+.957,y+.516,back+.247,.718,.907,.268,0x805239)
      f.bar(x+.957,y+.983,back+.242,.768,.059,.294,ivory)
      surface(f,'board',x+.957,y+.251,back+.389,.508,.631)
    }
  }
}
function piers(f,p){
  for(let i=0;i<=p.cuts.length;i++){
    const l=p.cuts[i-1],r=p.cuts[i],a=l?l[0]+l[1]/2:p.a,b=r?r[0]-r[1]/2:p.b
    const u=(a+b)/2,g=Math.min(f.grade(a),f.grade(b))-.174
    // The joints of the ashlar stay level as the footway descends.
    const pitch=.466,n=Math.ceil((spring-g)/pitch)
    for(let j=0;j<n;j++){
      const y=spring-pitch*(j+.5)
      f.box(u,y,.073,b-a,pitch-.024,.19,j===n-1?'dark':(j+i)%6===2?'light':'stone')
    }
    for(let k=0;k<5;k++){
      const step=(7.032-spring)/5,h=step*(k+.5)
      const dx=Math.sqrt((opening/2+.391)**2-h*h)-opening/2
      const left=a+(l?dx:0),right=b-(r?dx:0)
      if(right>left)f.box((left+right)/2,spring+h,.053,right-left,step-.021,.132,'stone')
    }
    if(l&&r){
      for(const s of sides)f.bar(u+s*.286,11.658,.051,.161,.069,.041,bronze)
      if(i===1||i===4){
        f.bar(u,6.59,.205,.647,.361,.22,grey)
        for(let j=0;j<6;j++)f.bar(u,6.465+j*.046,.321,.556,.022,.021,bronze)
        for(const s of sides)f.bar(u+s*.193,6.381,.203,.032,.08,.298,bronze)
        annaWire(f,[[u-.267,6.487,.26],[u-.376,6.451,.21],[u-.428,6.778,.18],[u-.42,7.061,.201]],.011,bronze)
      }
    }
  }
}
export function johnApproach(w,face,id,e,top){
  const p=plan(id,e,face.L)
  if(!p)return false
  const f=annaFrame(w,face)
  if(top<roof)f.box((p.a+p.b)/2,(top+roof)/2,-4.273/2,p.b-p.a,roof-top,4.273,'stone')
  for(let i=0;i<p.cuts.length;i++)shop(f,p,i)
  piers(f,p)
  johnUpper(f,p)
  f.finish()
  if(p.left)coffeeKiosk(w)
  return true
}

// Way 418085456, on the Merchants Street end of the square. Unlike the
// northern newsstand, the hinged shutters make individual serving hatches.
function coffeeKiosk(w){
  const x=349.51,z=102.435,y=w.ground(x,z)
  const {PI,cos,sin}=Math,angle=.081,pine=0x143e34,lip=0x23564a,shade=0x102c26
  const gilt=0xcbae6e,cedar=0xdda94e,dark=0x151f1a
  const oct=(h,r,H,m,top=r)=>w.mesh(new T.CylinderGeometry(top,r,H,8),m,x,y+h,z,angle)
  // Four overlapping strips follow the octagon, including its centre.
  // Include the narrow oak shelves but leave a clear path around them.
  for(let i=0;i<4;i++){
    w.block(x,z,2.873,1.19,angle+PI/8+i*PI/4)
    if(w.colliders?.length)w.colliders.at(-1).lucianoKiosk=true
  }
  oct(.018,1.467,.151,0xb19560)
  oct(.612,1.327,1.066,pine)
  oct(1.698,1.018,1.201,dark)
  oct(2.522,1.304,.512,pine)
  oct(2.909,1.344,.276,shade)
  oct(3.119,1.345,.145,pine,1.485)
  for(const [h,r,H,m]of [[.173,1.364,.117,shade],[.974,1.375,.063,lip],[1.029,1.348,.046,shade],
    [2.743,1.376,.057,lip],[3.032,1.385,.087,pine],[3.206,1.499,.052,lip],[3.24,1.47,.031,gilt]])
    oct(h,r,H,m)
  const cap=new T.SphereGeometry(1,32,10,0,2*PI,0,PI/2).scale(1.332,1.059,1.332)
  w.mesh(cap,0x276456,x,y+3.227,z)
  for(let i=0;i<8;i++){
    const a=angle+PI/8+i*PI/4,c=cos(a),s=sin(a)
    const point=(u,d)=>[x+c*u+s*d,z-s*u+c*d]
    const f={solid(u,H,d,g,m){const [X,Z]=point(u,d);w.mesh(g,m,X,y+H,Z,a)}}
    const box=(u,h,d,b,H,t,m,tilt=0,slope=0)=>{
      const [X,Z]=point(u,d);w.box(X,y+h,Z,b,H,t,m,a,tilt,slope)
    }
    const col=(u,h,d,rt,rb,H,m)=>{
      const [X,Z]=point(u,d);w.cyl(X,y+h,Z,rt,rb,H,m,8)
    }
    // One recessed lower panel, one fluted ventilation grille and one
    // turned brass column per face. The shared corners own a single post.
    for(const [b,h,d,m]of [[.784,.558,1.234,lip],[.727,.493,1.25,shade],[.503,.314,1.261,lip],[.448,.254,1.278,pine]])
      box(0,.596,d,b,h,.042,m)
    box(0,2.498,1.214,.734,.419,.058,lip)
    box(0,2.498,1.247,.639,.326,.028,dark)
    for(let k=0;k<7;k++)box(0,2.363+.044*k,1.272,.598,.023,.034,lip,0,-.25)
    box(.506,1.448,1.189,.161,2.578,.159,pine)
    box(.514,.319,1.232,.183,.427,.143,lip)
    col(.514,1.898,1.249,.039,.045,1.546,gilt)
    for(const [h,rt,rb,H]of [[1.089,.064,.093,.092],[1.161,.052,.072,.044],[2.633,.064,.056,.054],[2.695,.091,.057,.083]])
      col(.514,h,1.249,rt,rb,H,gilt)
    if(i===2||i===3||i===4){
      box(0,1.684,1.137,.91,1.245,.106,pine)
      for(const h of [1.318,1.641,1.968])box(0,h,1.203,.763,.249,.044,shade)
      box(.323,1.576,1.248,.032,.201,.042,gilt)
    }else{
      // Black recess, small urns, stacked coffee cups and a lift-up panel.
      box(0,1.688,.95,.946,1.208,.094,dark)
      box(0,1.092,1.296,.863,.065,.437,cedar)
      box(0,2.255,1.531,.88,.053,.653,lip,0,.067)
      for(const side of sides){
        box(.409*side,1.672,1.095,.05,1.179,.268,pine)
        box(.408*side,2.036,1.463,.015,.551,.019,grey,0,.972)
      }
      box(0,1.876,1.117,.793,.045,.25,0x705037)
      box(0,2.067,1.025,.787,.316,.037,0x4c4238)
      for(let j=0;j<4;j++){
        const u=(j-1.5)*.177
        col(u,1.962,1.133,.065,.052,.123,j===1?0xb88449:ivory)
        col(u,2.066,1.135,.064,.053,.079,j===1?0xbda67e:ivory)
      }
      if(i%2===0){
        box(.084,1.339,1.062,.447,.406,.177,0x7e7770)
        box(.084,1.293,1.163,.356,.194,.086,black)
        box(.084,1.517,1.171,.455,.092,.073,grey)
        for(const side of sides)col(.083+.113*side,1.191,1.211,.061,.048,.137,ivory)
      }else for(let j=0;j<3;j++)col(.184*j-.179,1.213,1.208,.069,.056,.175,[0x7d3521,ivory,0xa46230][j])
    }
    // Pierced valance and gilt scrolls in front of the swept dome.
    for(let k=0;k<10;k++){
      const u=(k-4.5)*.101
      box(u,2.898,1.248,.065,.067,.019,dark,PI/4)
      box(u,2.79,1.244,.071,.071,.024,lip,PI/4)
    }
    for(const u of [-.313,0,.313]){
      const h=u===0?.365:.252
      box(u,3.252+h*.5,1.311,.019,h,.019,gilt)
      for(const side of sides){
        const spiral=[]
        for(let j=0;j<10;j++){
          const theta=j*.564,r=.109-j*.009
          spiral.push([u+side*(.084-r*cos(theta)),3.259+h*.332-r*sin(theta),1.304])
        }
        annaWire(f,spiral,.009,gilt,11)
      }
      box(u,3.255+h,1.313,.042,.044,.023,gilt,PI/4)
    }
    const rib=[]
    for(let j=0;j<=10;j++){
      const b=j*PI/20,r=1.342*sin(b)
      rib.push([r*sin(PI/8),3.23+1.066*cos(b),r*cos(PI/8)])
    }
    annaWire(f,rib,.021,pine,12)
  }
  w.cyl(x,y+4.319,z,.091,.167,.099,shade)
  w.ball(x,y+4.451,z,.141,.158,.141,lip,12)
  w.cyl(x,y+4.458,z,.149,.149,.027,gilt,16)
  w.cyl(x,y+4.666,z,.009,.062,.15,gilt,8)
}
