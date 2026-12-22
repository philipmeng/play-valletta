import * as T from 'three'
import {annaWire as wire} from './annaStreet.js'
import {glass,surface} from './storefront.js'

// Triq it-Tramuntana. Measurements scaled from the host's oblique street
// photograph. The other balcony is mentioned, but outside the frame.
const red=0x922630,shadow=0x5c1b21,white=0xeeeae1,pearl=0xc9c8be,coal=0x242425
const brass=0xbe8e48,glint=0xedc67d,both=[-1,1],pi=Math.PI
export const redCut=[97.154,1.069,.456,2.847]
const reflected=['nc-republic',1920,1276,[283,62,389,114,388,251,282,218]]

// Each guard panel has a round head and two mirrored pairs of iron curls.
// The returns use the same pattern in the plane normal to the wall.
function panel(f,at){
  const trace=(p,n)=>wire(f,p.map(([a,h])=>at(a,h)),.0095,white,n)
  trace([[-1,.134],[-1,.755],[-.71,.87],[0,.91],[.71,.87],[1,.755],[1,.134]],13)
  for(const s of both){
    const mirrored=(p,n)=>trace(p.map(([a,h])=>[a*s,h]),n)
    mirrored([[1,.765],[.64,.709],[.25,.689],[.18,.631],[.49,.604],[.72,.639],[.54,.66]],9)
    mirrored([[1,.332],[.71,.264],[.61,.174],[.31,.163],[.12,.2],[.32,.232],[.42,.215]],8)
  }
}
function bracket(f,x,y,short){
  // White vertical straps bolted through the ashlar. The second frontage
  // has shorter straps to pass over the slope of the old canvas canopy.
  const k=short?.55:1
  const line=(path,r,n)=>wire(f,path.map(([d,h])=>[x,y-h*k,d]),r,white,n)
  f.box(x,y-.498*k,.147,.055,.855*k,.043,pearl)
  f.box(x,y-.088,.506,.055,.05,.829,white)
  for(const h of [.506,.862]){
    f.box(x,y-h*k,.101,.213,.032,.14,pearl)
    f.box(x,y-h*k,.176,.038,.034,.022,0xb4ada1)
  }
  line([[.141,.356],[.252,.533],[.451,.497],[.701,.206],[.824,.136],[.868,.181],[.816,.21]],.022,14)
  line([[.325,.521],[.183,.433],[.203,.249],[.328,.21],[.42,.315],[.358,.401],[.298,.369],[.321,.322]],.017,15)
  line([[.732,.187],[.515,.261],[.458,.16],[.51,.107],[.561,.146]],.015,8)
  if(!short)line([[.146,.482],[.221,.648],[.191,.712],[.15,.663]],.015,7)
}
export function redBalcony(w,f,x,y,side=false){
  const bar=f.bar??f.box,n=side?9:10,b=n*.262,d=.924
  f.box(x,y+1.093,.098,1.344,2.341,.104,'light')
  f.box(x,y+1.051,.157,1.142,2.161,.032,shadow)
  f.box(x,y+.398,.185,1.026,.788,.058,red)
  for(const s of both){
    const a=x+s*.261
    surface(f,reflected,a,y+.749,.182,.452,1.292)
    glass(w,f,a,y+.75,.194,.453,1.29)
    bar(x+s*.534,y+1.057,.185,.077,2.111,.085,red)
    bar(x+s*.026,y+1.047,.193,.048,2.092,.08,red)
  }
  for(const v of [.752,2.071])bar(x,y+v,.193,1.124,.074,.072,red)
  f.box(x,y-.047,d/2,b+.071,.082,d,0x826959)
  for(const [v,h,c]of [[-.044,.076,white],[.021,.024,pearl],[.12,.025,white],[.929,.035,white],[1.012,.031,white]]){
    bar(x,y+v,d,b+.056,h,.047,c)
    for(const s of both)bar(x+s*b/2,y+v,d/2,.045,h,d,c)
  }
  for(let i=0;i<n;i++){
    const a=x+(i+.5-n/2)*b/n
    panel(f,(u,h)=>[a+u*b/n/2,y+h,d])
    if(i%2===0){
      bar(a,y-.093,d/2,.036,.033,d,pearl)
      const ring=new T.TorusGeometry(.041,.01,4,10)
      f.solid(a,y+.069,d,ring,white)
      f.solid(a,y+.973,d,ring,white)
    }
  }
  for(const s of both){
    const a=x+s*b/2
    for(let i=0;i<3;i++)panel(f,(u,h)=>[a,y+h,.105+(i+.5+u*.5)*.273])
    for(const z of [.104,d])bar(a,y+.46,z,.044,1.121,.047,white)
    wire(f,[[a,y+.28,.089],[a,y+.585,.468],[a,y+.939,.86]],.023,white,3)
    bar(a,y+.981,d+.126,.03,.031,.31,pearl)
    // Crossing feet of the folding bistro table visible behind the grille.
    if(!side)bar(x+.815,y+.35,.54,.028,.824,.033,coal,s*.575)
  }
  if(!side)f.column(x+.815,y+.721,.54,.239,.239,.026,coal,12)
  for(const s of [-1,0,1])bracket(f,x+s*(b/2-.104),y,side)
}
function urn(f,x){
  const y=f.grade(x),d=.239
  for(const [v,r,t,h]of [[.033,.102,.128,.071],[.111,.174,.096,.095],[.261,.181,.174,.22],[.389,.209,.171,.043]])
    f.column(x,y+v,d,r,t,h,white,12)
  f.column(x,y+.404,d,.164,.164,.02,0x423528,12)
  f.column(x,y+.53,d,.021,.028,.286,0x5c4429,6)
  for(let i=0;i<12;i++){
    const a=i*2.4,r=.132*Math.cos(i*.083)
    f.ball(x+.171*Math.cos(a),y+.244+.047*Math.cos(a*4),d+.171*Math.sin(a),.021,.035,.022,pearl,5)
    f.ball(x+r*Math.cos(a),y+.597+.021*i,d+r*Math.sin(a),.117,.119,.104,[0x405341,0x324a38,0x425e41,0x293e32][i%4],6)
  }
}
function knocker(f,x,y,d){
  // Pendant, beaded ring and escutcheon read separately at the threshold.
  f.ball(x,y+.08,d,.037,.078,.019,brass)
  f.ball(x,y+.078,d+.026,.029,.029,.023,glint)
  f.solid(x,y,d+.029,new T.TorusGeometry(.072,.011,6,24),brass)
  for(let i=0;i<24;i++){
    const a=i*pi/12
    f.ball(x+.072*Math.cos(a),y+.072*Math.sin(a),d+.039,.0056,.0056,.0056,glint,4)
  }
  f.box(x,y-.07,d+.032,.052,.028,.024,glint)
}
function number(f,x,y){
  // Painted 24 lies inside the reveal, perpendicular to the door leaves.
  for(const path of [[[0,0],[.009,.019],[.03,.021],[.037,.005],[.031,-.014],[.001,-.055],[.038,-.055]],
    [[.084,-.046],[.049,-.046],[.076,.019],[.076,-.061]]])
    wire(f,path.map(([a,h])=>[x,y+h,-.226+a]),.0053,shadow,14)
}
function grille(f,x,y){
  f.box(x,y,.071,.906,1.357,.117,shadow)
  f.box(x,y,.134,.787,1.18,.016,0x372e2b)
  for(const s of both){
    f.bar(x+s*.414,y,.139,.083,1.365,.067,red)
    f.bar(x,y+.639*s,.139,.874,.084,.068,red)
    // Clip both families of diamonds to the inside of the timber casing.
    for(let i=-3;i<=3;i++){
      const lo=Math.max(-.386,i*.258-.593*.648),hi=Math.min(.386,i*.258+.593*.648)
      if(hi<=lo)continue
      const m=(lo+hi)/2
      f.bar(x+m,y+s*(m-i*.258)/.648,.156,.021,(hi-lo)*Math.hypot(1,1/.648),.014,white,-s*Math.atan(.648))
    }
  }
  f.column(x,y-.506,.144,.124,.085,.164,pearl,8)
  for(let i=0;i<4;i++)f.ball(x+(i-1.5)*.063,y-.362+.042*Math.sin(i),.136,.075,.091,.042,0x41533d,5)
}
export function northEntrance(w,f,{centre:x,width:b,depth:d,height:h}){
  const y=f.grade(x),z=-d+.064,cap=h-.294,r=b/2
  // Pale flagstones run uninterrupted from the cellar grille to the corner.
  // Fit the strips to the falling road at both edges of the kerb.
  const step=(f.L-x+3.88)/12
  for(let i=0;i<12;i++){
    const u=f.L-step*(i+.5)
    for(const [a,c,lift,m] of [[0,1.055,.052,'light'],[1.055,1.283,.057,'stone']]){
      const stone=new T.BoxGeometry(step-.005,.16,c-a-.004)
      const p=stone.attributes.position
      for(let k=0;k<p.count;k++){
        const floor=w.ground(...f.at(u+p.getX(k),(a+c)/2+p.getZ(k)))
        p.setY(k,p.getY(k)+floor-y)
      }
      stone.computeVertexNormals()
      f.solid(u,y+lift-.08,(a+c)/2,stone,m)
    }
  }
  f.box(x,y+.042,-d/2,b,.102,d+.121,'paving')
  f.box(x,y-.051,.048,b+.022,.126,.109,'light')
  // A low segment of a circle rather than a semicircular arch. Carry its
  // underside back to the fanlight at the very back of the masonry cut.
  const shape=new T.Shape()
  shape.moveTo(-r,h+.004)
  for(let i=-10;i<=10;i++)shape.lineTo(r*i/10,h-.009-.151*(i/10)**2)
  shape.lineTo(r,h+.004);shape.closePath()
  f.solid(x,y,-d,new T.ExtrudeGeometry(shape,{depth:d+.019,bevelEnabled:false}),'stone')
  f.box(x,y+h/2,z-.05,b,h,.073,coal)
  f.box(x,y+(cap+.008)/2,z-.018,b-.002,cap-.007,.035,red)
  f.bar(x,y+cap/2,z+.003,.008,cap,.008,shadow)
  f.bar(x,y+.494,z+.006,b,.008,.009,0xbe5256)
  f.bar(x,y+cap-.015,z+.005,b,.038,.02,shadow)
  for(const s of both){
    knocker(f,x+s*.26,y+1.529,z+.025)
    for(let i=0;i<5;i++)f.box(x+s*(r+.104+(i%2)*.059),y+.151+i*.309,.007,.212+(i%2)*.118,.305,.029,'light')
    for(const a of [.07,.241,.408]){
      const k=1-.42*(a/r)**2
      wire(f,[[a+.079,.24],[a+.084,.058],[a,.01],[a-.068,.059],[a-.045,.143],[a+.023,.148],[a+.031,.085],[a-.008,.075]]
        .map(([u,v])=>[x+s*u,y+cap+v*k,z+.013]),.009,pearl,13)
    }
    wire(f,[[.152,.259],[.12,.179],[.048,.172],[.014,.223],[.063,.265],[.087,.214],[.061,.206]]
      .map(([u,v])=>[x+s*u,y+cap+v,z+.013]),.01,pearl,11)
    urn(f,x+s*1.024)
  }
  number(f,x+r-.013,y+2.334)
  f.bar(x-.264,y+1.991,z+.012,.268,.079,.024,brass)
  f.bar(x-.264,y+1.989,z+.028,.209,.043,.01,0x614029)
  f.bar(x-.266,y+2.003,z+.032,.215,.037,.009,glint)
  f.ball(x+.034,y+1.79,z+.008,.018,.019,.011,glint)
  f.bar(x-.293,y+1.814,z+.018,.051,.121,.028,coal)
  const lamp=x-.978
  f.ball(lamp,y+2.594,.07,.064,.072,.072,coal)
  f.bar(lamp,y+2.592,.154,.024,.021,.201,coal)
  f.column(lamp,y+2.574,.237,.033,.115,.062,coal,4)
  f.column(lamp,y+2.464,.237,.098,.098,.139,0xdeb985,4)
  f.column(lamp,y+2.389,.237,.111,.108,.02,coal,4)
  for(let i=0;i<4;i++)f.bar(lamp+.094*Math.sin(i*pi/2),y+2.466,.237+.094*Math.cos(i*pi/2),.014,.164,.014,coal)
  grille(f,x-2.246,y+2.089)
  const vent=x-2.695,v=f.grade(vent)+.504
  f.box(vent,v,.037,.533,.828,.06,0x554d41)
  for(let i=-6;i<=6;i++)f.bar(vent+i*.041,v,.081,.018,.838,.024,white)
  for(const k of [-1,0,1])f.bar(vent,v+k*.409,.087,.543,.025,.027,white)
  f.box(x+1.845,y+1.694,.041,.576,1.225,.053,0x655f54)
  f.box(x+1.845,y+1.694,.072,.525,1.169,.018,0x343835)
  for(let j=0;j<9;j++)f.bar(x+1.845,y+1.172+j*.13,.087,.518,.009,.014,0x464946)
  const a=f.L-.332,pilaster=f.top(a)-3.665-y
  f.box(a,y+pilaster/2-.03,.078,.661,pilaster+.06,.158,'light')
  for(const [h,t,p]of [[.492,1.104,.245],[1.062,.132,.281],[1.164,.082,.225]])
    f.box(a,y+h,p/2,.674,t,p,'stone')
  for(const [u,h]of [[x-3.674,4.388],[x-3.737,5.557],[x+2.284,3.286]]){
    f.bar(u,y+h,.079,.118,.14,.084,pearl)
    f.bar(u,y+h-.063,.166,.065,.059,.148,white,0,.267)
    f.bar(u,y+h-.085,.243,.057,.053,.016,coal,0,.267)
  }
  wire(f,[[x+1.089,y+5.259,.081],[x+1.089,y+6.492,.081],[x+1.039,y+6.568,.081],[x-.27,y+6.567,.081]],.018,0x9a9081,14)
  redBalcony(w,f,x,y+4.07)
}
