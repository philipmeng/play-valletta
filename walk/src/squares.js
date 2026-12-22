import * as T from 'three'
import {surface,glass} from './storefront.js'
import peninsula from './peninsula.json' with {type:'json'}
import {sprigs} from './gardens.js'
import {memorial} from './setteGiugno.js'

// Source coordinates are measured on 660 px Commons proofs. Project only
// the parts which lie in a single plane. Stone piers, railings, glazing and
// furniture have their own depth, so that the street reads from both sides.
const pale='light',stone='stone',iron=0x343531,oak=0x5d422f,green=0x26443c,brass=0xb69b61
const cream=0xeee7d6,shade=0x524238,ink=0x262825
const dimensions={corner:493,casino:660,regina:468,market:495,arches:493,link:440}
function patch(f,id,uv,u,y,d,b,h){
  surface(f,['sq-'+id,660,dimensions[id],uv],u,y,d,b,h)
}
// Clip a photograph to its arched reveal before drawing the raised stone
// surround. The four corners of a rectangular crop would overlap the wall.
function fanlight(f,id,uv,u,y,d,r,h){
  const [ax,ay,bx,by,cx,cy,dx,dy]=uv
  const g=new T.CircleGeometry(1,36,0,Math.PI),p=g.attributes.position,tex=g.attributes.uv
  for(let i=0;i<p.count;i++){
    const a=.5+.5*p.getX(i),b=1-p.getY(i)
    const sample=(x1,x2,x3,x4)=>(x1*(1-a)+x2*a)*(1-b)+(x4*(1-a)+x3*a)*b
    tex.setXY(i,sample(ax,bx,cx,dx)/660,1-sample(ay,by,cy,dy)/dimensions[id])
  }
  f.solid(u,y,d,g.scale(r,h,1),'sq-'+id)
}
function sign(w,f,text,u,y,d,b,h,paper='#253b36',gilt='#ede0bb',font='Georgia'){
  const c=document.createElement('canvas')
  c.width=768;c.height=Math.max(72,Math.round(c.width*h/b))
  const ctx=c.getContext('2d')
  ctx.fillStyle=paper;ctx.fillRect(0,0,c.width,c.height)
  ctx.strokeStyle=gilt;ctx.lineWidth=2;ctx.strokeRect(6,6,756,c.height-12)
  ctx.fillStyle=gilt;ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='bold '+Math.round(c.height*.56)+'px '+font;ctx.fillText(text,384,c.height*.53,726)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  f.solid(u,y,d,new T.PlaneGeometry(b,h),new T.MeshStandardMaterial({map,roughness:.8}))
}
function arch(f,u,y,d,r,rise,width,thick,m=stone,n=20){
  for(let j=0;j<n;j++){
    const a=j*Math.PI/n,b=(j+1)*Math.PI/n
    const x=r*Math.cos(a),z=rise*Math.sin(a),xx=r*Math.cos(b),zz=rise*Math.sin(b)
    f.box(u+(x+xx)/2,y+(z+zz)/2,d,Math.hypot(xx-x,zz-z)+.012,width,thick,m,Math.atan2(zz-z,xx-x))
  }
}
function course(f,y,h,d,t,m=pale){f.box(f.L/2,y,d,f.L+.04,h,t,m)}
function bracket(f,u,y,depth){
  for(const [dy,b,d,h] of [[-.07,.31,.98,.13],[-.21,.244,.81,.17],[-.38,.212,.566,.23],[-.53,.21,.361,.145],[-.63,.26,.32,.067]]){
    f.box(u,y+dy,d*depth/2,b,h,d*depth,pale)
  }
}
function rail(f,mid,y,d,b){
  for(const h of [.04,.925,.994])f.box(mid,y+h,d,b,.046,.055,iron)
  const n=Math.ceil(b/.127)
  for(let j=0;j<=n;j++)f.box(mid+b*(j/n-.5),y+.5,d,j%7?.018:.036,.954,.027,iron)
}
function lamp(f,u,y,d){
  f.box(u,y+.22,d,.063,.6,.084,iron)
  f.box(u,y+.44,d+.182,.043,.048,.4,iron)
  f.box(u,y+.283,d+.374,.191,.326,.19,0xe3bc78)
  for(const s of [-1,1])for(const t of [-1,1])f.box(u+s*.097,y+.283,d+.374+t*.097,.019,.336,.019,iron)
  for(const h of [.096,.462])f.box(u,y+h,d+.374,.256,.053,.256,iron)
  f.column(u,y+.556,d+.374,.033,.181,.156,iron,4)
}
export function casino(w,f,top){
  const {box,L,grade}=f,y=grade(L/2),span=L/9
  const deck=y+6.62
  course(f,y+.314,.62,.035,.13,'dark')
  course(f,deck-.12,.227,.53,1.17)
  course(f,deck-.254,.083,.51,1.117,stone)
  rail(f,L/2,deck,1.002,L-.03)
  for(const [offset,h,depth] of [[-.56,.13,.32],[-.32,.22,.58],[0,.43,.36],[.87,.138,.44]])course(f,top+offset,h,.092,depth)
  for(let i=0;i<93;i++){
    const u=(i+.5)*L/93
    f.column(u,top+.507,.083,.067,.098,.61,pale,6)
    f.column(u,top+.573,.083,.111,.076,.24,pale,6)
  }
  for(let j=0;j<9;j++){
    const u=(j+.5)*span
    for(const s of [-1,1])bracket(f,u+s*1.22,deck-.233,1.02)
    patch(f,'casino',[281,111,380,111,379,309,280,308],u,deck+.02,.032,2.28,4.096)
    box(u,deck+3.88,.148,2.082,.174,.312,pale)
    for(const s of [-1,1])box(u+.737*s,deck+1.727,.103,.071,3.38,.132,green)
    box(u,deck+1.687,.076,.047,3.309,.106,green)
    if(j===3){
      patch(f,'casino',[173,364,471,364,471,659,173,659],u,y,.071,5.85,5.945)
      box(u,deck-.107,.786,5.13,.221,1.585,pale)
      for(let k=-2;k<=2;k++)bracket(f,u+k*.786,deck-.205,1.546)
      rail(f,u,deck,1.54,5)
      for(const s of [-1,1]){
        box(u+s*1.918,y+2.529,.226,.49,5.045,.426,pale)
        box(u+s*1.91,y+5.231,.268,.889,.298,.546,pale)
        box(u+s*1.91,y+.251,.246,.784,.502,.592,pale)
      }
      arch(f,u,y+3.717,.194,1.458,1.555,.183,.248)
      patch(f,'casino',[466,476,517,477,517,542,466,542],u+2.86,y+2.076,.15,1.015,1.281)
    }else if(j===6||j===7){
      const right=j===7
      // The name and EST 1837 are already carved into the right lunette.
      // Trace the window, rolled blind and door separately on the 2016 view.
      fanlight(f,'corner',right?[127,344,188,331,188,373,128,384]:[80,363,109,354,109,386,80,391],u,y+3.473,.073,1.837,1.694)
      box(u,y+1.603,.065,3.445,3.206,.096,oak)
      const panels=right?
        [[140,409,152,406,151,426,141,423],[158,408,174,406,174,450,158,450],[179,403,189,400,189,451,179,451]]:
        [[85,417,94,414,94,424,85,422],[90,413,102,411,102,423,90,424],[96,414,106,411,106,448,96,448]]
      for(const [k,uv] of panels.entries()){
        const v=u+(k-1)*1.141
        patch(f,'corner',uv,v,y+.566,.119,1.029,2.495)
        box(v,y+.312,.158,.934,.38,.075,0x67432b)
        box(v,y+.31,.204,.79,.273,.026,0x765033)
        if(right&&k!==2)box(v+(k===0?.415:-.415),y+1.312,.227,.036,.563,.063,brass)
      }
      if(!right){
        // Low, angled display trays behind glass. The food detail comes
        // from the separately credited photograph of pastries in Valletta.
        for(let row=0;row<2;row++){
          const h=y+.629+row*.321
          box(u,h,.194,3.324,.067,.229,brass)
          for(let i=0;i<5;i++){
            const v=u+(i-2)*.648
            surface(f,['shop-snacks',370,246,[11+i*54,16+row*93,101+i*54,16+row*93,101+i*54,98+row*93,11+i*54,98+row*93]],v,h+.03,.231,.608,.241)
            box(v,h+.037,.249,.621,.069,.032,cream)
          }
        }
        const mid=u+span/2
        box(mid,y+1.942,.163,.538,1.527,.256,green)
        patch(f,'corner',[110,410,121,409,119,447,108,446],mid,y+1.226,.299,.495,1.413)
        patch(f,'corner',[115,382,123,380,122,405,115,406],mid,y+2.857,.169,.42,.882)
        lamp(f,mid,y+4.48,.193)
      }
      for(let k=-1;k<=1;k++)glass(w,f,u+k*1.141,y+.566,right?.158:.324,1.028,2.467)
      arch(f,u,y+3.48,.177,1.861,1.72,.153,.196)
      box(u,y+3.492,.256,3.68,.125,.535,stone)
      box(u,y+3.195,.334,3.573,.132,.654,cream,0,.218)
      patch(f,'corner',right?[127,401,186,393,186,402,127,409]:[79,406,103,404,103,410,79,412],u,y+2.842,.647,3.503,.302)
      for(let k=-1;k<=1;k++)box(u+k*1.666,y+3.198,.177,.052,.198,.55,iron)
    }else if(j===8){
      box(u,y+2.497,.023,3.778,4.994,.102,pale)
      patch(f,'corner',[225,392,312,373,313,486,225,480],u,y+.33,.097,3.38,3.559)
      glass(w,f,u,y+.33,.134,3.38,3.56)
      box(u,y+4.09,.312,3.623,.244,.704,0x293344)
      sign(w,f,'G U E S S',u,y+4.517,.185,2.888,.528,'#e1d5bd','#302921')
    }else{
      patch(f,'casino',[528,462,653,463,655,538,529,538],u,y+2.11,.064,2.701,1.514)
      fanlight(f,'casino',[524,435,659,435,659,464,524,464],u,y+3.607,.062,1.342,.682)
      box(u,y+2.082,.15,2.884,.117,.341,pale)
      for(let k=-2;k<=2;k++)box(u+.489*k,y+2.937,.092,.046,1.489,.067,ink)
      arch(f,u,y+3.607,.109,1.34,.679,.082,.086,iron)
    }
    if(j===5||j===7)lamp(f,u+span/2,y+3.561,.259)
  }
  for(const a of [.304,L-.304])for(let i=0;i<13;i++)box(a,y+.234+i*.48,.139,.62,.459,.298,stone)
}

// The west café fronts a row of round arches, above which each balcony
// has a different surround. The centre bays carry the two stone loggias.
export function regina(w,f,top){
  const {L,box,grade}=f,span=L/8
  course(f,top-.512,.31,.113,.52)
  course(f,top-.25,.124,.18,.661)
  course(f,top+.6,.116,.03,.32)
  for(let k=0;k<95;k++)f.column((k+.5)*L/95,top+.121,.058,.084,.114,.857,pale,6)
  for(let i=0;i<8;i++){
    const u=(i+.5)*span,y=grade(u),r=(span-.719)*.5
    // The last bay leads straight through to the St Lucia end.
    if(i!==7){
      box(u,y+2.27,.028,2*r,4.62,.072,shade)
      f.tile(u,y+.158,.099,r*1.883,4.08,3,i%2?4:0)
      for(let j=0;j<16;j++){
        const a=(j+.5)*Math.PI/16
        box(u+Math.cos(a)*r*.49,y+4.496+Math.sin(a)*r*.49,.068,r+.077,.421,.092,shade,a)
      }
    }
    arch(f,u,y+4.48,.307,r,2.03,.266,.562,pale)
    for(const s of [-1,1]){
      const v=u+s*(span/2-.175)
      box(v,y+2.275,.34,.393,4.699,.721,stone)
      box(v,y+4.397,.367,.551,.218,.84,pale)
      box(v,y+.369,.338,.492,.748,.788,'dark')
      w.block(...f.at(v,.358),.504,.809,f.yaw)
    }
    if(i%2)lamp(f,u+span/2,y+4.051,.65)
    const uv=i%3===1?[379,142,444,149,445,211,379,206]:i%3?[304,135,360,140,360,201,304,196]:[454,150,512,155,512,214,454,210]
    patch(f,'regina',uv,u,top-5.319,.064,3.388,4.05)
    box(u,top-5.279,.52,3.015,.223,1.093,pale)
    for(const s of [-1,1])bracket(f,u+.847*s,top-5.388,1.035)
    rail(f,u,top-5.146,1.033,2.9)
    for(const s of [-1,1])box(u+1.432*s,top-4.666,.528,.047,1,.988,iron)
    if(i===3||i===4)box(u,top-1.344,.479,3.151,.073,.98,0x406352,0,.123)
    box(u,top-1.166,.214,2.83,.186,.497,pale)
    box(u-span/2,top-4.821,.115,.402,8.48,.312,stone)
    box(u-span/2,top-.893,.175,.708,.459,.401,pale)
  }
}

export function treasury(w,frame,ring,rear,top){
  // Parallel to the shop walls, a shallow barrel vault covers Treasury Street.
  const spine=frame(ring[1],ring[2]),y=spine.grade(18)
  for(let j=0;j<20;j++){
    const a=(j+.5)*Math.PI/20
    spine.box(spine.L/2,y+2.57+1.56*Math.sin(a),1.55+1.55*Math.cos(a),
      spine.L+.08,.19,.256,j%3?'stone':'light',0,Math.PI/2-a)
  }
  for(let i=0;i<=7;i++){
    const u=.21+(spine.L-.42)*i/7
    for(const d of [.06,3.007]){
      spine.box(u,y+1.241,d,.33,2.564,.207,pale)
      spine.box(u,y+2.55,d,.54,.182,.347,pale)
    }
    for(let j=0;j<16;j++){
      const a=(j+.5)*Math.PI/16
      spine.box(u,y+2.57+1.49*Math.sin(a),1.552+1.515*Math.cos(a),.287,.214,.312,pale,0,Math.PI/2-a)
    }
    if(i===7)break
    const v=u+2.577
    spine.tile(v,y+.093,.035,2.18,2.467,3,i%2?5:0)
    const opposite=frame(rear[3],rear[0])
    opposite.tile(opposite.L-v,y+.048,.04,3.78,2.477,3,i%2?0:4)
    if(i%2===0){
      spine.column(v,y+3.82,1.515,.02,.02,.64,iron)
      spine.column(v,y+3.308,1.515,.153,.124,.395,0xffdc95,6)
      for(const h of [3.068,3.558])spine.column(v,y+h,1.515,.198,.168,.109,iron,6)
    }
  }
  const east=frame(rear[2],ring[3])
  for(const [dy,h,d] of [[-.31,.315,.42],[-.544,.12,.713],[-1.392,.11,.39],[-7.06,.217,.55]])course(east,top+dy,h,.125,d)
  for(let i=0;i<4;i++){
    const u=(i+.5)*east.L/4
    for(const [h,b] of [[7.616,1.709],[13.561,1.596]]){
      east.tile(u,y+h,.078,b,3.577,1,0)
      east.box(u,y+h-.056,.144,b+.433,.196,.388,pale)
      east.box(u,y+h+3.698,.167,b+.599,.178,.432,pale)
      for(const s of [-1,1])east.box(u+s*(b/2+.116),y+h+1.77,.115,.22,3.635,.25,pale)
    }
    if(i!==2)east.tile(u,y+.06,.1,2.212,3.729,3,0)
  }
  for(const a of [frame([472.35,53.32],[472.31,56.41]),frame(rear[3],ring[2])]){
    arch(a,a.L/2,y+2.563,.127,1.541,1.529,.209,.326,pale)
    a.box(a.L/2,y+4.109,.167,.384,.494,.395,pale)
    sign(w,a,'TRIQ IT-TEŻORERIJA',a.L/2,y+4.733,.116,2.43,.391,'#dfd8cb','#34312c')
  }
  // In Frank Vincentz’s photograph one upper bay spans the whole street.
  const bridge=frame([517.24,46.34],ring[3]),c=bridge.L/2,h=y+6.541
  for(let i=0;i<40;i++){
    const u=(i+.5)*bridge.L/40
    const base=h+3.618*Math.sqrt(Math.max(0,1-((u-c)/c)**2))
    bridge.box(u,(top-.753+base)/2,-3.84,bridge.L/40+.003,top-.753-base,7.68,stone)
  }
  for(const d of [.085,-7.79])arch(bridge,c,h,d,c,3.617,.502,.447,pale,32)
  patch(bridge,'link',[294,99,363,95,364,236,297,239],c,y+10.53,.021,6.627,8.893)
  for(const s of [-1,1]){
    bridge.box(c+s*1.473,y+13.947,.211,.326,4.995,.382,pale)
    bridge.box(c+s*3.571,y+18.411,.196,.629,1.893,.564,pale)
  }
  bridge.box(c,y+11.459,.285,3.911,.256,.664,pale)
  bridge.box(c,y+16.525,.285,3.901,.317,.674,pale)
  course(bridge,top-.688,.334,.05,.81)
  const pediment=new T.Shape([new T.Vector2(-c,0),new T.Vector2(c,0),new T.Vector2(0,1.266)])
  bridge.solid(c,top-.718,.168,new T.ExtrudeGeometry(pediment,{depth:.23,bevelEnabled:false}),pale)
  for(const s of [-1,1])bridge.box(c+s*c*.49,top-.04,.269,c*1.107,.301,.685,pale,-s*.254)
}

export function market(w,face,top){
  const f=face(3),{L,box}=f,y=f.grade(L/2)
  for(let k=0;k<4;k++){
    const a=face(k),bay=a.L/10
    for(const [off,h,t] of [[-.884,.134,.32],[-.44,.679,.49],[-.068,.141,.816],[.092,.182,.609]])course(a,top+off,h,.103,t,pale)
    for(let i=0;i<10;i++){
      const u=(i+.5)*bay,b=a.grade(u),end=!i||i===9,span=bay*(end?.544:.716)
      const height=top-.987-b,leg=height-(end?.172:span*.535)
      a.box(u,b+leg*.5,.05,span,leg,.13,ink)
      // Tracery above an iron transom, and a second reflecting plane in
      // front of the market windows. The arch ring casts its own shadow.
      const panel=i%2?[229,263,259,255,259,308,229,308]:[411,241,456,225,457,303,410,286]
      patch(a,'arches',panel,u,b+.208,.13,span,leg-.156)
      glass(w,a,u,b+.211,.172,span,leg-.145)
      for(const s of [-1,1]){
        w.block(...a.at(u+s*(span/2+.25),.416),.642,.854,a.yaw)
        a.box(u+s*(span/2+.259),b+leg/2,.342,.537,leg+.067,.721,stone)
        a.box(u+s*(span/2+.246),b+.268,.412,.636,.534,.849,pale)
        a.box(u+s*span*.477,b+leg/2,.217,.09,leg,.198,iron)
      }
      if(!end){
        const r=span*.5
        a.solid(u,b+leg,.164,new T.CircleGeometry(r,27,0,Math.PI),'glass')
        for(let j=0;j<9;j++){
          const th=Math.PI*(j+.5)/9
          a.box(u+Math.cos(th)*r*.487,b+leg+Math.sin(th)*r*.487,.201,r,.042,.056,iron,th)
        }
        arch(a,u,b+leg,.416,r+.128,r+.079,.324,.746,stone)
      }
      for(const dh of [leg,leg*.687,leg*.303])a.box(u,b+dh,.219,span,.126,.193,iron)
      for(const s of [-1,1])a.box(u+s*span/6,b+leg/2,.195,.046,leg,.086,iron)
    }
  }
  box(L/2,top+.661,-20,L-4.845,1.448,33.71,0x7b7365)
  box(L/2,top+1.377,-20,L-4.03,.203,34.319,0xc7bba2)
  for(const k of [0,1,2,3]){
    const a=face(k),span=(a.L-7.4)/13
    for(let i=0;i<13;i++){
      const u=3.7+(i+.5)*span
      const t=i/13,v=(i+1)/13
      patch(a,'market',[273+286*t,82+88*t,273+286*v,82+88*v,273+286*v,160+61*v,273+286*t,160+61*t],u,top+1.375,-3.4,span,4.574)
      glass(w,a,u,top+1.375,-3.32,span,4.576)
      a.box(u-span/2,top+3.651,-3.311,.088,4.624,.165,0x544e46)
      a.box(u,top+5.939,-3.374,span+.043,.114,.229,0x615b55)
    }
  }
  box(L/2,top+5.883,-20.46,L-6.59,.152,34.76,0x938d81)
  // Tables on the timber terrace. The central approach remains open from
  // Merchants Street, as do the two lanes down the sides of the market.
  for(const side of [-1,1]){
    const u=L/2+side*9.46
    box(u,y+.018,3.154,15.8,.169,5.323,0x98704d)
    box(u,y+.37,5.789,15.91,.802,.47,pale)
    for(let k=0;k<5;k++)box(u,y+.853+.093*k,5.799,15.76,.088,.423,k%2?0xb58558:0xc29667)
    w.block(...f.at(u,5.8),15.87,.52,f.yaw)
    for(let j=0;j<4;j++){
      const v=u+(j-1.5)*3.911
      const [x,z]=f.at(v,3.087)
      cafeSet(w,x,z,j+3,1.883,.068)
    }
  }
  // The two blackboards stand in front of the terrace in the June view.
  for(const [u,uv] of [[L*.179,[596,342,623,341,630,395,597,394]],[L*.805,[249,382,280,381,273,434,239,431]]]){
    const [x,z]=f.at(u,6.86),base=w.ground(x,z)
    box(u,base+.653,6.84,.756,1.002,.097,oak)
    for(const s of [-1,1]){
      box(u+s*.359,base+.571,6.874,.059,1.171,.078,oak)
      box(u+s*.359,base+.559,6.601,.058,1.197,.068,oak,0,.411)
    }
    patch(f,'market',uv,u,base+.209,6.903,.669,.913)
    w.block(x,z,.814,.634,f.yaw)
  }
  for(const s of [-1,1])lamp(f,L/2+s*1.873,y+3.317,.729)
}


// Taut canvas panels, a piped valance and a folding spider under each canopy.
// A single small table can be approached from either side between the chairs.
function cafeSet(w,x,z,i,r=1.79,lift=0){
  const y=w.ground(x,z)+lift,turn=.071*Math.sin(13*i),rim=y+2.584+.073*Math.sin(i*56),canvas=i%3?0xe9dfc8:0xe2d5bd
  const n=8,step=Math.PI*2/n
  w.cyl(x,(y+rim+.54)/2,z,.036,.053,rim+.54-y,oak,8)
  w.cyl(x,y+.069,z,.263,.31,.126,0x705948,8)
  if(x>493&&x<504&&(i%4===2||i===7||i===15)){
    // A row of tied parasols opposite the open western terrace.
    const folded=new T.CylinderGeometry(.086,.347,1.773,40,12,true)
    const p=folded.attributes.position
    for(let j=0;j<p.count;j++){
      const a=Math.atan2(p.getX(j),p.getZ(j)),t=.5+p.getY(j)/1.773
      const pleat=1+.213*Math.cos(10*a+t*.747)-.47*Math.exp(-(((t-.396)/.127)**2))
      p.setXYZ(j,p.getX(j)*pleat,p.getY(j)+.063*(1-t)*Math.sin(10*a),p.getZ(j)*pleat)
    }
    folded.computeVertexNormals()
    w.mesh(folded,0xc5bba5,x,rim-.366,z)
    w.cyl(x,rim+.549,z,.031,.137,.356,green,10)
    w.cyl(x,rim-.558,z,.158,.168,.093,0x7a705b,12)
    w.ball(x,rim+.753,z,.047,.061,.047,brass,6)
  }else openCanopy(w,x,z,rim,r,n,step,canvas,i)
  const metal=i%2?0x554f46:0x77756b,seat=x<484?0x375753:x<504?0x9a774a:0x574331
  placeChairs(w,x,y,z,i,lift,turn,metal,seat)
}
function openCanopy(w,x,z,rim,r,n,step,canvas,i){
  const g=new T.CylinderGeometry(.057,r,.577,64,5,true)
  const p=g.attributes.position
  for(let j=0;j<p.count;j++){
    const a=Math.atan2(p.getX(j),p.getZ(j)),s=.5-p.getY(j)/.577
    const t=Math.sin(a*4)**2
    p.setXYZ(j,p.getX(j)*(1-.066*t),p.getY(j)-s*(.048*t+.013*Math.cos(24*a)),p.getZ(j)*(1-.066*t))
  }
  g.computeVertexNormals()
  w.mesh(g,canvas,x,rim+.273,z)
  w.cyl(x,rim+.547,z,.092,.203,.093,cream,8)
  w.cyl(x,rim-.083,z,r,r,.153,i%3?0xe4d7ba:cream,n)
  w.ball(x,rim+.584,z,.071,.085,.071,brass,6)
  for(let j=0;j<n;j++){
    const a=step*j,b=a+step
    w.wall(x+Math.sin(a)*r,z+Math.cos(a)*r,x+Math.sin(b)*r,z+Math.cos(b)*r,rim-.175,.034,.031,cream)
    w.box(x+Math.sin(a)*r*.48,rim+.223,z+Math.cos(a)*r*.48,.027,.038,Math.hypot(.964*r,.577),oak,a,0,Math.atan2(.575,r))
    w.box(x+Math.sin(a)*r*.19,rim+.039,z+Math.cos(a)*r*.19,.023,.031,Math.hypot(.382*r,.611),oak,a,0,-Math.atan2(.61,.382*r))
  }
}
function placeChairs(w,x,y,z,i,lift,turn,metal,seat){
  w.cyl(x,y+.743,z,.551,.55,.069,i%2?0x45372b:0x544538,16)
  w.cyl(x,y+.776,z,.547,.547,.017,i%2?0x624b36:0x443b32,16)
  w.block(x,z,1.03,1.03,0,x>493&&x<504?0:.81+lift)
  for(let j=0;j<3;j++){
    const a=j*2*Math.PI/3+turn+i*.653,dx=Math.sin(a),dz=Math.cos(a)
    const d=.828+.083*Math.sin(i*97+j*5)
    const X=x+d*dx,Z=z+d*dz
    function part(u,h,v,b,height,t,m,tip=0){
      w.box(X+dz*u+dx*v,y+h,Z-dx*u+dz*v,b,height,t,m,a,0,tip)
    }
    for(const s of [-1,1]){
      part(.211*s,.226,-.187,.029,.461,.027,metal,.073)
      part(.211*s,.426,.193,.029,.839,.031,metal,.087)
      part(.211*s,.598,.02,.036,.038,.387,metal)
      part(.211*s,.529,-.123,.027,.152,.031,metal)
    }
    part(0,.442,0,.473,.051,.455,seat)
    for(let k=0;k<3;k++)part(0,.65+k*.082,.224+k*.009,.427,.069,.034,seat,.094)
    w.block(X,Z,.492,.531,a,.88+lift)
    if((i+j)%3!==0)continue
    const cx=x+.343*dx,cz=z+.343*dz
    w.cyl(cx,y+.797,cz,.11,.081,.022,cream,12)
    w.cyl(cx,y+.852,cz,.059,.039,.094,cream,12)
    w.cyl(cx,y+.903,cz,.052,.052,.002,0x3b2213,10)
    w.ball(cx+.062,y+.853,cz,.028,.03,.014,pale,6)
  }
}
function tree(w,x,z,clipped,sprig,rng){
  const y=w.ground(x,z),trunk=0x5f5143
  if(!clipped){
    for(let j=0;j<6;j++)w.box(x,y+.081+j*.124,z,1.68-.03*j,.113,1.496-.027*j,0xb3aa94)
    w.box(x,y+.769,z,1.52,.042,1.323,0x4a4031)
    for(let j=0;j<17;j++){
      const a=j*2.399,r=.36+.274*Math.sin(7*j)
      w.ball(x+Math.cos(a)*r,y+.862,z+Math.sin(a)*r,.139,.113,.153,j%2?0x697134:0x475333,5)
    }
    w.block(x,z,1.707,1.514,0,.97)
  }else{
    w.cyl(x,y+.118,z,.398,.55,.337,trunk,9)
    w.block(x,z,.721,.759)
  }
  const h=clipped?3.572:3.11
  w.cyl(x,y+h/2,z,clipped?.143:.064,clipped?.299:.094,h,trunk,8)
  for(let j=0;j<7;j++){
    const a=j*2.4,r=clipped?1.45:.602
    w.cyl(x+.5*r*Math.sin(a),y+h-.112,z+.5*r*Math.cos(a),.035,clipped?.113:.063,Math.hypot(1.822,r),trunk,6,-Math.atan2(Math.sin(a)*r,1.81),Math.atan2(Math.cos(a)*r,1.81))
  }
  // Stagger leaf sprays around a shaded core. Keep the straight top and
  // rounded corners left by the shears on the mature café trees.
  const X=clipped?1.82:1.27,Z=clipped?2.82:1.21,H=clipped?1.154:.927
  const cy=y+h+H
  if(clipped)w.box(x,cy,z,2*X-.46,2*H-.38,2*Z-.48,0x2d4021)
  else w.ball(x,cy,z,1.034,.756,.963,0x405628,10)
  const bend=t=>Math.sign(t)*Math.pow(Math.abs(t),clipped?.293:1)
  for(let j=0;j<(clipped?210:82);j++){
    const a=j*2.39996,k=rng()*2-1,v=(clipped?.94:Math.sqrt(1-k*k))*(.92+.119*rng())
    const u=bend(Math.cos(a)),b=bend(Math.sin(a))
    const yaw=clipped?Math.atan2(u**7,b**7):Math.PI/2-a
    sprig(x+v*X*u,cy+H*k,z+v*Z*b,.82+rng()*.457,.688+rng()*.427,j%2,
      yaw+rng()*.823-.412,-k*.645+(rng()-.5)*.846,rng()-.5)
    if(j%3===0&&clipped){
      const side=j%2?1:-1
      sprig(x+(rng()*2-1)*X,cy+side*(H-.043),z+(rng()*2-1)*Z,1.228,1.29,1,a,side*1.52,.022)
    }
  }
  if(!clipped)for(let j=0;j<19;j++){
    sprig(x+(rng()-.5)*1.239,y+.896,z+(rng()-.5)*1.05,.511,.363,j%4?1:2,j*2.4,-.17,.113)
  }
}
function bench(w,x,z,s){
  const y=w.ground(x,z)
  for(const a of [-1,1])w.box(x,y+.19,z+a*1.177,.72,.374,.216,0x585955)
  for(let j=-3;j<=3;j++)w.box(x+j*.119,y+.417,z,.109,.122,3.351,j%2?0x875a42:0x90624b)
  for(let j=0;j<3;j++)w.box(x-s*.388,y+.544+j*.117,z,.089,.109,1.817,0x805435)
  w.block(x,z,.92,3.387,0,.861)
}
function redBox(w,frame){
  const x=504.92,z=5.978,y=w.ground(x,z),red=0x9c1417
  w.box(x,y+1.162,z,.984,2.324,.983,red)
  w.box(x,y+.078,z,1.105,.174,1.105,0x482a20)
  const faces=[[[x+.5,z-.5],[x-.5,z-.5]],[[x-.5,z-.5],[x-.5,z+.5]],[[x-.5,z+.5],[x+.5,z+.5]],[[x+.5,z+.5],[x+.5,z-.5]]]
  for(let j=0;j<4;j++){
    const a=frame(...faces[j])
    surface(a,['sq-box',438,660,[126,182,256,185,255,221,125,219]],.5,y+2.128,.026,.91,.218)
    surface(a,['sq-box',438,660,j===0?[128,238,246,239,247,623,131,625]:[47,252,100,243,91,573,43,570]],.5,y+.191,.021,.825,1.884)
    glass(w,a,.5,y+.267,.038,.814,1.792)
    if(j!==0){
      for(let i=1;i<8;i++)a.box(.5,y+.213+.231*i,.051,.832,.022,.042,red)
      for(const u of [.348,.652])a.box(u,y+1.128,.051,.023,1.862,.049,red)
    }
    for(const u of [.041,.959])a.box(u,y+1.069,.049,.101,2.169,.095,red)
  }
  w.ball(x,y+2.325,z,.711,.209,.708,red,16)
  w.block(x,z,1.127,1.118)
  const X=506.14,Z=5.9
  w.cyl(X,y+.717,Z,.332,.332,1.404,red,20)
  w.cyl(X,y+.213,Z,.354,.354,.417,ink,20)
  w.cyl(X,y+1.438,Z,.389,.397,.089,red,24)
  w.ball(X,y+1.473,Z,.386,.092,.386,red,18)
  const f=frame([X+.32,Z-.332],[X-.32,Z-.332])
  surface(f,['sq-box',438,660,[307,389,356,386,355,476,309,476]],.32,y+.813,.014,.298,.525)
  w.block(X,Z,.721,.721)
}


// OSM 561360523 is a dry deck, so there is deliberately no basin collider.
// Set the jets in staggered lines. Each stream has a core and a wider skirt
// of ballistic droplets. Time runs at real speed even when walking at 8×.
function dancingWater(w){
  const seed=[],xyz=[],phase=[],jets=[],origin=new T.Vector3(555.215,w.ground(555.215,-15.8),-15.81)
  function particle(x,z,i,t,b){
    xyz.push(x,.022,z);seed.push(t,b);phase.push(i)
  }
  for(let k=-1;k<=1;k++)for(let j=0;j<(k===0?8:9);j++){
    const a=(j-(k===0?3.5:4))*2.514,b=k*3.971,x=a+b*.01,z=b-a*.01
    const X=origin.x+x,Z=origin.z+z,Y=origin.y
    w.cyl(X,Y+.008,Z,.232,.237,.016,0x817e74,16)
    w.cyl(X,Y+.022,Z,.18,.177,.022,0x343e3c,16)
    w.cyl(X,Y+.034,Z,.074,.077,.018,0x708786,12)
    w.cyl(X,Y+.045,Z,.039,.041,.012,ink,10)
    jets.push([x,z,k*1.36+j*.97])
    for(let m=0;m<246;m++)particle(x,z,k*1.36+j*.97,m/246,(m*13.1247)%1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('seed',new T.Float32BufferAttribute(seed,2))
  g.setAttribute('phase',new T.Float32BufferAttribute(phase,1))
  g.boundingSphere=new T.Sphere(new T.Vector3(),13)
  const shader=new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{time:{value:0},scale:{value:800}},
    vertexShader:`
      uniform float time,scale; attribute vec2 seed; attribute float phase;
      varying float opacity, tint;
      void main(){
        float pressure=.5+.5*sin(time*1.36+phase+.91*sin(time*.82-phase*.4));
        float show=smoothstep(-.86,-.14,sin(time*.53+phase*.16)+.49);
        float height=(.12+2.11*pressure*pressure)*show;
        float t=fract(time*(.849+.083*seed.y)+seed.x);
        float r=seed.y<.41?.017:.041+.323*seed.y*seed.y;
        float theta=seed.x*436.711+floor(time*(.849+.083*seed.y)+seed.x)*3.332;
        vec3 p=position;
        p.y+=height*(.87+.134*cos(seed.y*33.2))*4.*t*(1.-t);
        p.xz+=vec2(cos(theta),sin(theta))*(.014+r*t*sqrt(height));
        p.x+=.038*t*t*height;
        vec4 view=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(scale*(.025+.018*seed.y)/max(.3,-view.z),.93,16.);
        tint=seed.y;opacity=smoothstep(.035,.13,height)*mix(.57,.29,t);
      }`,
    fragmentShader:`
      varying float opacity,tint;
      void main(){
        vec2 uv=gl_PointCoord-.5;float d=dot(uv,uv);
        gl_FragColor=vec4(mix(vec3(.42,.68,.84),vec3(1.28,1.39,1.49),tint),opacity*(1.-smoothstep(.025,.25,d)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const spray=new T.Points(g,shader)
  spray.position.copy(origin);spray.name='Misraħ San Ġorġ • fountain jets'
  w.scene.add(spray)
  const stream=new T.CylinderGeometry(.047,.016,1,10,12,true)
  stream.translate(0,.5,0)
  const core=new T.InstancedMesh(stream,new T.MeshPhongMaterial({
    color:0x93c6d9,specular:0xfcffff,shininess:85,transparent:true,opacity:.46,depthWrite:false
  }),jets.length)
  core.name='Square • clear water columns'
  core.boundingSphere=g.boundingSphere.clone()
  core.position.copy(origin);core.instanceMatrix.setUsage(T.DynamicDrawUsage)
  const matrix=new T.Matrix4()
  w.scene.add(core)
  const film=wetSetts(w,origin,shader.uniforms.time)
  w.tick(t=>{
    spray.visible=!w.camera||w.camera.position.distanceToSquared(origin)<165*165
    core.visible=film.visible=spray.visible
    if(!spray.visible)return
    for(const [i,[x,z,a]] of jets.entries()){
      const p=.5+.5*Math.sin(1.36*t+a+.91*Math.sin(t*.82-a*.4))
      const v=T.MathUtils.smoothstep(Math.sin(t*.53+a*.16)+.49,-.86,-.14)
      const height=(.12+2.11*p*p)*v
      const r=.93+.12*Math.sin(24*t+a)
      matrix.makeScale(r,.001+.764*height,r).setPosition(x,.043,z)
      core.setMatrixAt(i,matrix)
    }
    core.instanceMatrix.needsUpdate=true
    shader.uniforms.scale.value=globalThis.innerHeight||800
    shader.uniforms.time.value=t
  })
}
// Reflect the two photographed elevations across the wet stone at grazing
// angles. The film lies under the nozzle plates and has no physical depth.
function wetSetts(w,origin,time){
  const mat=new T.ShaderMaterial({
    uniforms:{time,guard:{value:w.mats['mg-guard'].map},palace:{value:w.mats['gm-front'].map}},
    transparent:true,depthWrite:false,
    vertexShader:`
      varying vec3 pt;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        pt=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader:`
      uniform float time;
      uniform sampler2D guard,palace;
      varying vec3 pt;
      void main(){
        vec2 p=pt.xz-vec2(555.215,-15.81);
        vec2 v=vec2(p.x-.01*p.y,p.y+.01*p.x);
        float row=clamp(floor(v.y/3.971+.5),-1.,1.);
        vec2 local=vec2(mod(v.x+abs(row)*1.257,2.514)-1.257,v.y-3.971*row);
        float r=length(local),wave=sin(r*31.-time*9.)*exp(-1.39*r);
        float rough=sin(19.*p.y+4.*sin(5.*p.x+time))+sin(15.*p.x+time)*cos(24.*p.y);
        vec3 normal=normalize(vec3(.017*rough,1.,.023*wave+.012*rough));
        vec3 V=normalize(pt-cameraPosition),R=reflect(V,normal);
        float g=step(0.,-R.z);
        float t=abs(mix(3.71,-35.,g)-pt.z)/max(.001,abs(R.z));
        vec3 hit=pt+t*R;
        vec2 coord=vec2(.5+(hit.x-556.)/mix(-33.,26.,g),.091+(hit.y+1.6)/mix(16.5,10.,g));
        vec3 reflection=mix(texture2D(palace,coord).rgb,texture2D(guard,coord).rgb,g);
        float edge=max(abs(coord.x-.5)*2.,coord.y);
        reflection=mix(reflection,vec3(.46,.655,.785),smoothstep(.87,1.13,edge));
        vec3 color=mix(vec3(.027,.044,.05),reflection,.11+.41*pow(1.-abs(V.y),3.));
        color+=vec3(.11,.134,.152)*max(0.,wave);
        float rim=max(abs(v.x)-11.43,abs(v.y)-5.16);
        gl_FragColor=vec4(color,(1.-smoothstep(-.23,.02,rim))*(.52+.082*rough));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const film=new T.Mesh(new T.PlaneGeometry(23,10.42).rotateX(-Math.PI/2),mat)
  film.position.copy(origin);film.position.y+=.009;film.rotation.y=.01
  film.name='Square • reflections on the fountain paving';film.renderOrder=-1
  w.scene.add(film);return film
}

export function civicSquares(w,frame){
  let seed=52371
  const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const sprig=sprigs(w,rng)
  // Keep the processional aisle, monument, library loggia and street along
  // the palace open. The service gaps between tables can also be crossed.
  for(const [i,z] of [9.72,15.49,21.26,27.03,32.8,38.57].entries()){
    for(const x of [474.7,505.33])tree(w,x,z,true,sprig,rng)
    if(i===5)continue
    for(const [j,x] of [478.14,482.13,496.62,500.68].entries()){
      const id=i*4+j
      if(id===2||id===16)continue
      cafeSet(w,x+.126*Math.sin(id),z+.45+(j%2)*.148,id)
    }
  }
  redBox(w,frame)
  for(const [x,z] of [[515.55,-8.61],[515.55,-15.21],[515.55,-22.67],[515.55,-30.08],[581.97,-11.65],[582.28,-20.18]]){
    const side=x<545?1:-1
    bench(w,x,z,side);tree(w,x-.739*side,z+2.269,false,sprig,rng)
  }
  for(const [x,z] of [[511.25,19.36],[512,34.09]])bench(w,x,z,1)
  // The tall modern square lights are paired with the lower timber seats.
  for(const x of [516.61,583.88])for(const z of [-5.132,-26.332]){
    const y=w.ground(x,z)
    w.cyl(x,y+3.887,z,.061,.113,7.774,0x63645e,10)
    w.block(x,z,.309,.309)
    for(const s of [-1,1]){
      const Y=y+7.43+s*.428
      w.cyl(x,Y,z+s*.38,.039,.043,.818,0x525450,8,0,1.25*s)
      w.box(x,Y+.133,z+s*.791,.315,.145,.537,0x373d39,0,0,s*.23)
      w.box(x,Y+.071,z+s*.803,.285,.057,.494,0xefebe1,0,0,s*.23)
    }
  }
  dancingWater(w)
  memorial(w)
  waterfrontTrees(w,sprig,rng)
}

// Trunks follow OSM tree nodes. Approximate the crowns from the 2018
// surface returns around each point, with clearance over the quay paths.
// The southern cluster is part of the separate Lower Barrakka garden.
function waterfrontTrees(w,sprig,rng){
  const heights=new Map([[283,6],[337,6.6],[295,4.6],[688,9.4],[263,4.4],
    [272,4.2],[140,5.8],[147,5.1],[165,4.5]])
  for(const [x,z] of peninsula.trees){
    if(z>0)continue
    // On the bank below the curtain the uphill pavement reaches well
    // into the crown. Keep low branches on the level side of the bank.
    const crown=heights.get(Math.round(x))??4.5
    const y=w.ground(x,z),r=.034*crown,wood=0x695344
    const rise=Math.max(0,...Array.from({length:14},(_,j)=>w.ground(x+Math.cos(j*.449)*crown*.46,z+Math.sin(j*.449)*crown*.46)-y))
    const stem=2.78+.19*(crown-4)+rise,h=crown+rise
    w.cyl(x,y+(stem-.36)/2,z,r*.53,r,stem+.36,wood,10)
    w.block(x,z,r*2.12,r*2.12)
    const spread=Math.min(2.9,crown*.386)
    for(let j=0;j<7;j++){
      const a=j*2.4+.14*rng(),dx=Math.sin(a),dz=Math.cos(a)
      const b=spread*(.31+.41*rng()),rise=.64+.18*(h-stem)*rng()
      const branch=new T.CylinderGeometry(r*.127,r*.482,Math.hypot(b,rise),6)
      branch.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx*b,rise,dz*b).normalize()))
      w.mesh(branch,wood,x+dx*b/2,y+stem-.31+rise/2,z+dz*b/2)
      const mid=y+stem+(h-stem)*(.34+.18*rng())
      w.ball(x+dx*b,mid,z+dz*b,spread*.511,(h-stem)*.358,spread*.495,j%2?0x415929:0x354b21,8)
    }
    for(let j=0;j<127;j++){
      const a=2.39996*j,dy=rng()*2-1,d=Math.sqrt(1-dy*dy)*(.73+.39*rng())*spread
      const size=spread*(.51+.34*rng())
      sprig(x+d*Math.cos(a),y+stem+(h-stem)*(.5+dy*.426),z+d*Math.sin(a),
        size,size*.87,j%2,Math.PI/2-a,-dy*1.27,(rng()-.5)*.85)
    }
  }
}

