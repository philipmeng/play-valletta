import * as T from 'three'
import {arc} from './merchantsStone.js'
import {annaFrame,annaWire} from './annaStreet.js'
import {glass,surface} from './storefront.js'
import {landing} from './whiteBridge.js'
import {paint} from './hospitalLower.js'

// At street level these are three different entries. Left to right in
// the frontal view: green at 90, Ġugar, then timber with a black wicket.
// The round grille rises clear of the gate and the shop's folded blind.
export const barOffset=39.852
const cuts=[[barOffset+3.212,1.129,.762,3.562],[barOffset,1.587,3.626,2.361],
  [barOffset-2.477,1.348,.846,3.523],[34.602,1.307,.806,2.98]]
export const gugarDoors=L=>cuts.map(([d,...rest])=>[L-d,...rest])
const S=[-1,1],dark=0x201b19,iron=0x282320,green=0x3e724e,oak=0x795033
const cream=0xefe4ca,stone='stone',light='light',brass=0xab7f43

function leaves(f,j,number){
  const [x,w,d,h]=gugarDoors(f.L)[j]
  const y=f.grade(x),back=.061-d,ivory=!j
  const c=ivory?green:oak,p=ivory?0x285235:0x926341
  const rise=ivory?2.597:2.891,foot=ivory?.113:.165
  f.box(x,y+.001,-d/2,w,.194,d+.077,'paving')
  f.box(x,y+.041,.095,w+.328,.19,.292,light)
  f.box(x,y+h/2,back-.038,w,h,.073,dark)
  for(const s of S){
    const t=x+s*w*.244
    f.box(t,y+rise/2,back,w*.483,rise,.061,c)
    if(ivory)continue
    const sections=[[.607,.786],[1.926,1.685]]
    for(const [v,a]of sections){
      f.box(t,y+v,back+.047,w*.361,a,.044,p)
      for(const k of S){
        f.bar(t+k*w*.186,y+v,back+.076,.028,a+.051,.028,c)
        f.bar(t,y+v+k*a/2,back+.072,w*.383,.034,.042,c)
      }
    }
    f.ball(x+s*.153,y+1.418,back+.12,.052,.052,.058,iron)
    f.box(x+s*(w/2+.085),y+rise/2,.082,.187,rise+.317,.195,stone)
    if(!ivory)for(const a of [.094,.16,.206])f.box(x+s*(w/2+a),y+(h+.083)/2,.169,.032,h+.247,.043,light)
  }
  const base=y+rise
  f.box(x,base,.044,w+.033,.098,.133,ivory?cream:oak)
  if(ivory){
    // Blank apex around the shallow fanlight, cut on the same curve
    // as the outer moulding and filled with diagonal black lattice.
    const crown=y+h-.23
    // Pale light reflected by the reveals makes the recessed grille
    // readable through the shadow of the timber balcony.
    f.box(x,base+.467,back+.059,w-.002,.92,.022,0x6b746b)
    for(const s of S){
      f.box(x+s*(w/2-.027),base+.396,back+.081,.057,.751,.081,cream)
      f.bar(x+s*.014,y+1.316,back+.039,.019,2.487,.025,0x2a503c)
    }
    f.box(x,base+.079,back+.09,w,.065,.07,cream)
    for(let k=-8;k<=8;k++){
      const u=k*w/17,high=.245*(1-Math.sqrt(1-(k/8.5)**2))+.022
      f.box(x+u,y+h-high/2,-.174,w/17+.002,high,.452,cream)
    }
    arc(f,x,crown,.131,w,.23,.151,.214,cream)
    arc(f,x,crown,.197,w+.301,.382,.054,.123,light)
    for(const s of S)f.box(x+s*(w/2+.078),base+.339,.12,.144,.741,.23,cream)
    const inside=t=>h-rise-.23+.222*Math.sqrt(1-(2*t/w)**2)
    for(let j=-6;j<=6;j++)for(const s of S){
      const v=t=>.474+s*(t-j*.156)
      let a,b
      for(let i=0;i<=100;i++){
        const t=(i/100-.5)*(w-.057)
        if(v(t)>.091&&v(t)<inside(t)){a??=t;b=t}
      }
      if(b>a)f.bar(x+(a+b)/2,base+(v(a)+v(b))/2,back+.109,(b-a)*Math.SQRT2,.018,.024,iron,s*Math.PI/4)
    }
    f.box(x-.319,y+1.164,back+.138,.316,.428,.16,0x231e1e)
    surface(f,number,x-.319,y+1.219,back+.226,.208,.121)
    f.bar(x-.31,y+1.338,back+.242,.266,.029,.09,dark)
    f.bar(x,y+.964,back+.102,.338,.031,.028,iron)
    for(const s of S){
      f.ball(x+s*.165,y+1.368,back+.107,.046,.047,.051,iron)
      f.box(x+s*(w/2+.085),y+rise/2,.077,.174,rise+.277,.191,cream)
    }
    // The stepped grate and two iron cheeks in the reverse view from
    // White Bridge. They frame a stoop just above the falling pavement.
    f.box(x,y+.087,.289,w+.133,.226,.611,stone)
    f.box(x,y+.203,.304,w+.172,.044,.626,light)
    for(let i=-10;i<=10;i++)f.bar(x+i*.059,y+.115,.607,.025,.122,.017,iron)
    for(const s of S){
      const a=x+s*.673
      for(const r of [.089,.586])f.bar(a,y+.662,r,.033,.924,.033,iron)
      for(const t of [.249,.362,.984,1.071])f.bar(a,y+t,.335,.022,.026,.526,iron)
      for(const t of [.299,1.025])for(let k=-2;k<=2;k++)f.solid(a,y+t,.339+k*.097,new T.TorusGeometry(.042,.009,4,10).rotateY(Math.PI/2),iron)
      for(const k of S)for(const r of S)f.bar(a,y+.671+k*.152,.34+r*.111,.021,.386,.021,iron,0,r*k*.612)
      f.ball(a,y+1.133,.584,.038,.042,.038,iron)
    }
    f.w.block(...f.at(x,.304),1.395,.632,f.yaw,1.14)
    for(const u of [x+.262,x-.57]){
      const t=landing(f.w,f,u,1.07)
      f.box(u,t-.009,1.07,.784,.029,.84,0x564f44)
      for(let k=-9;k<=9;k++)f.bar(u+k*.041,t+.012,1.07,.021,.014,.824,iron)
    }
    return
  }
  f.box(x,y+h+.082,.113,w+.481,.177,.32,light)
  f.box(x,base+.331,back+.058,w-.021,.599,.017,0x716c5c)
  for(const s of S)f.bar(x+s*w*.468,base+.317,back+.104,.051,.619,.037,oak)
  for(const s of S){
    f.solid(x+s*.179,base+.319,back+.123,new T.TorusGeometry(.127,.015,4,19).scale(1.18,1.59,1),iron)
    annaWire(f,[[x+s*.645,base+.094,back+.128],[x+s*.319,base+.24,back+.128],[x+s*.104,base+.494,back+.128],[x,base+.331,back+.128]],.018,iron)
    f.box(x+s*(w/2+.13),y+.357,.149,.292,.677,.312,stone)
  }
  // The outer grille has two independent leaves and a low row of loops.
  for(let i=-6;i<=6;i++){
    f.bar(x+i*.104,y+.567,.154,.017,.855,.032,iron)
    if(i!==6)f.solid(x+(i+.5)*.104,y+.838,.158,new T.TorusGeometry(.049,.009,4,10).scale(1,1.37,1),iron)
  }
  for(const a of [foot,.263,.736,.938,1.026])f.bar(x,y+a,.153,w,.025,.043,iron)
  f.bar(x-.382,y+1.621,back+.104,.224,.058,.052,iron)
  const o=y+4.571
  f.solid(x,o,.077,new T.CircleGeometry(.431,32),0x666151)
  for(const [r,k,m]of [[.469,.057,stone],[.533,.034,light],[.584,.024,stone]])
    f.solid(x,o,.128,new T.TorusGeometry(r,k,7,32),m)
  for(let j=-3;j<=3;j++)for(const s of S){
    const off=j*.104
    f.bar(x+off*.707,o+s*off*.707,.127,2*Math.sqrt(.431**2-off**2),.017,.023,iron,-s*.7854)
  }
  arc(f,x,o,.148,1.266,.684,.079,.191,light)
  f.box(x,o+.737,.204,.194,.234,.186,stone)
}
function backBar(f,u,y){
  const depth=cuts[1][2],b=cuts[1][1]
  const {box,bar}=f
  const lamp=new T.MeshBasicMaterial({color:0xffcd73,name:'Ġugar · shelf lighting'})
  box(u,y+.053,-depth/2,b,.181,depth+.11,'paving')
  box(u,y+1.222,-depth+.059,b,2.39,.092,0x412618)
  box(u,y+2.329,-depth/2,b,.057,depth,cream)
  for(let i=0;i<5;i++)box(u,y+2.28,-.341-i*.756,b,.112,.133,0x91542a)
  for(const s of S)box(u+s*.781,y+1.216,-depth/2,.025,2.273,depth,0xa85821)
  // A visitor view shows orange plaster, timber beams, a hand-painted
  // green chameleon and a refrigerated display. Redraw the wall motif.
  const art=paint(768,552,'Ġugar · orange plaster',c=>{
    c.fillStyle='#d07024';c.fillRect(0,0,768,552)
    let seed=9236
    const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
    const pigments=['#b43c2a','#8e4321','#eeb535','#562e22','#eeddbc','#4b6734','#984747']
    for(let j=0;j<78;j++){
      const x=random()*768,y0=110+random()*417,r0=random()*116
      c.strokeStyle=c.fillStyle=pigments[j%7];c.globalAlpha=.4+random()*.35
      c.lineWidth=.82+random()*1.9;c.beginPath()
      c.moveTo(x,y0);c.quadraticCurveTo(x+r0*.38,y0-r0*.431,x+r0,y0+r0*.093);c.stroke()
      for(let k=0;k<12;k++){
        const r=random()**4*5+.67
        c.fillRect(x+r0*random(),y0-r0*random()*.46,r,r)
      }
    }
    c.globalAlpha=1
    c.fillStyle='#498144';c.beginPath();c.ellipse(309,216,173,77,.29,0,Math.PI*2);c.fill()
    c.fillStyle='#6d9132';c.beginPath();c.ellipse(132,196,87,47,-.24,0,Math.PI*2);c.fill()
    c.strokeStyle='#2e6a39';c.lineWidth=17;c.beginPath()
    for(let i=0;i<115;i++){
      const t=i/11,r=151-i*1.172
      c.lineTo(460+r*Math.cos(t-1.68),377+r*Math.sin(t-1.68))
    }
    c.stroke()
    for(let j=0;j<6;j++){c.fillStyle=j%2?'#86a049':'#b6ac4c';c.beginPath();c.ellipse(193+j*44,194+j*9,12,39,.33,0,Math.PI*2);c.fill()}
    for(const [r,q]of [[25,'#d1c071'],[9,'#262b22']]){c.fillStyle=q;c.beginPath();c.arc(104,185,r,0,Math.PI*2);c.fill()}
  })
  art.emissive.setHex(0xffffff);art.emissiveMap=art.map;art.emissiveIntensity=.17
  f.solid(u-.763,y+1.223,-1.93,new T.PlaneGeometry(2.734,1.989).rotateY(Math.PI/2),art)
  // The menu hangs against the painted wall. Keep its writing and the
  // recessed cooler lit independently of the sunny pavement outside.
  const chalk=paint(348,460,'Ġugar · cocktail board',c=>{
    c.fillStyle='#292222';c.fillRect(0,0,348,460)
    c.fillStyle='#eadad2';c.font='bold 40px Georgia';c.fillText('COCKTAILS',176,49)
    for(let i=0;i<10;i++){
      c.fillStyle=['#b7c493','#c0c6bb','#cca46b','#d3a3ac'][i%4]
      let a=19
      for(let j=0;j<12;j++){
        const b=8+(i*23+j*31)%17
        c.fillRect(a,96+i*34+(j*13+i*3)%7,b,2+(i+j)%4);a+=b+4
      }
      c.fillRect(298,98+i*34,24,5)
    }
  })
  box(u-.745,y+1.696,-2.708,.06,.665,.481,oak)
  f.solid(u-.711,y+1.696,-2.708,new T.PlaneGeometry(.443,.616).rotateY(Math.PI/2),chalk)
  for(let i=0;i<6;i++){
    const x=u+.076+i*.111
    f.column(x,y+2.191,-2.784,.036,.029,.013,cream)
    f.column(x,y+2.149,-2.784,.006,.006,.087,cream,5)
    f.column(x,y+2.055,-2.784,.021,.046,.104,0xc4bdb0,7)
  }
  for(let j=0;j<3;j++){
    const h=y+1.213+j*.307
    box(u,h,-3.399,1.535,.048,.218,oak)
    box(u,h-.021,-3.284,1.403,.015,.016,lamp)
    for(let i=0;i<11;i++){
      const a=u+(i-5)*.132,t=.118+((j*4+i*7)%5)*.016
      const colour=[0x466448,0x6d391c,0x478489,0x9b5531][(i+j)%4]
      f.column(a,h+.029+t/2,-3.391,.037,.038,t,colour,7)
      f.column(a,h+.053+t,-3.391,.015,.037,.056,colour,7)
      f.column(a,h+.099+t,-3.391,.015,.015,.051,colour,7)
      bar(a,h+.109,-3.35,.059,.078,.011,i%2?cream:brass)
    }
  }
  const a=u+.203
  box(a,y+1.217,-2.274,1.069,.02,.036,lamp)
  box(a,y+.451,-2.633,1.111,.726,.61,0x8c846f)
  for(let j=0;j<3;j++){
    const h=y+.776+j*.257
    box(a,h,-2.598,1.129,.031,.68,0x969180)
    if(j===2)break
    for(let k=-3;k<=3;k++){
      const colour=(k+j)%2?0xd36929:0x668245
      f.ball(a+k*.142,h+.082,-2.437,.067,.062,.074,colour)
      f.column(a+k*.142,h+.053,-2.415,.072,.054,.047,cream)
    }
  }
  for(const s of S)box(a+s*.553,y+1.021,-2.284,.033,.54,.043,0xa1a5aa)
  glass(f.w,f,a,y+.782,-2.251,1.114,.478)
  box(a,y+1.248,-2.316,1.02,.016,.053,lamp)
  box(u-.557,y+.532,-1.287,.313,.062,.287,oak)
  for(const s of S)bar(u-.553+s*.114,y+.327,-1.273,.042,.378,.051,0x613720)
  for(const d of [-.761,-2.963]){
    f.column(u-.68,y+1.815,d,.086,.063,.159,lamp,5)
    f.column(u-.68,y+1.935,d,.032,.114,.082,iron,5)
  }
}
export function gugarEntries(w,face,u,y,number){
  const f=annaFrame(w,face)
  leaves(f,0,number)
  leaves(f,2)
  // The narrow white return between the oak entrance and the jeweller.
  // Only a sliver of the closed leaves is visible in the uphill view.
  const [x,b,d,h]=gugarDoors(f.L)[3],t=f.grade(x)
  f.box(x,t+.034,-d/2,b,.154,d+.082,light)
  f.box(x,t+h/2,.042-d,b,h,.08,0x524738)
  for(const s of S){
    f.box(x+s*.317,t+1.358,.099-d,.574,2.598,.072,0xbba887)
    for(const a of [.663,1.989])f.box(x+s*.318,t+a,.142-d,.442,1.019,.057,0xa39777)
    f.box(x+s*1.161,t+1.69,.046,1.009,3.699,.116,0xeee4d0)
    f.box(x+s*.77,t+1.534,.12,.166,3.084,.159,light)
  }
  for(const a of [.184,1.508])f.box(x-.872,t+a,.191,.117,.218,.052,iron)
  f.box(x,t+h+.299,.041,b+.072,.601,.127,0xeee4d0)
  f.box(x,t+h+.097,.133,b+.487,.136,.278,light)
  f.box(x,t+.115,.153,b+.215,.21,.34,light)
  backBar(f,u,y)
  f.finish()
}
