import * as T from 'three'
import {surface,glass} from './storefront.js'

// Coordinates on the reduced survey proofs. A patch follows a single
// carved panel, window or reveal. The depth fields are in real metres.
const stone='stone',light='light',iron=0x272624,forest=0x1e3027,bronze=0x806436
const sides=[-1,1]
export const proof=(file,W,H)=>quad=>['mc-'+file,W,H,quad]
const paris=proof('gallery',568,424),lamp=proof('lamp',535,399)
const upper=proof('crossing',1280,1707),niche=proof('niche',459,692)
const james=proof('james',438,620),court=proof('court',475,614)
const truth=proof('truth',436,385),wing=proof('court-side',342,459)
const dorell=proof('dorell',500,373)
const mould=(a,b)=>Math.sin(a*Math.PI)*Math.sin(b*Math.PI)
const bell=(s,t,x,y,r)=>Math.exp(-((s-x)**2+(t-y)**2)/(r*r))
const carved=(a,b)=>mould(a,b)*(.09+.08*Math.cos(a*10*Math.PI)**2+.045*Math.sin(b*5*Math.PI))
export function arc(f,x,y,d,w,h,t,depth,mat,n=18){
  // Extrude the intrados and extrados as a continuous elliptical band.
  const path=new T.Shape()
  for(const side of [1,0])for(let i=0;i<=n;i++){
    const a=(side?i:n-i)*Math.PI/n
    const u=Math.cos(a)*(w/2+side*t),v=Math.sin(a)*(h+side*t)
    if(side&&i===0)path.moveTo(u,v)
    else path.lineTo(u,v)
  }
  path.closePath()
  f.solid(x,y,d-depth/2,new T.ExtrudeGeometry(path,{depth,bevelEnabled:false}),mat)
}
export function pediment(f,x,y,b,r,pointed,d=.227){
  f.box(x,y,d,b+.22,.111,d*1.71,light)
  f.box(x,y-.108,d*.77,b+.062,.119,d*1.49,stone)
  if(pointed){
    const l=Math.hypot(b/2,r)
    for(const side of sides){
      const a=-side*Math.atan2(2*r,b)
      f.box(x+side*b*.25,y+r*.5,d,l+.044,.143,d*1.81,light,a)
      f.box(x+side*b*.25,y+r*.5-.135,d*.84,l-.044,.092,d*1.56,stone,a)
    }
  }else{
    arc(f,x,y,d,b-.14,r-.065,.119,d*1.75,light)
    arc(f,x,y,d*.8,b-.26,r-.135,.068,d*1.54,stone)
  }
}
export function crown(f,a,b,y,overhang=.43){
  for(const [h,s,t,m]of [[-.49,.11,.55,stone],[-.345,.17,.62,light],[-.192,.108,.83,stone],[-.061,.134,1,light]]){
    f.box((a+b)/2,y+h,overhang*t*.46,b-a+.061,s,overhang*t,m)
  }
}
export function pier(f,x,y,h,b=.53,d=.24){
  f.box(x,y+h*.5,d*.42,b,h,d,light)
  for(const [dy,w,H,k]of [[.12,1.35,.24,1.44],[.31,1.21,.135,1.23],[.446,1.1,.085,1.18],
    [h-.72,1.11,.092,1.07],[h-.4,1.23,.41,1.25],[h-.146,1.54,.12,1.55],[h-.044,1.63,.096,1.65]])
    f.box(x,y+dy,d*k*.46,b*w,H,d*k,dy===.12?stone:light)
}
function grille(f,x,y,b,h,d){
  const n=Math.ceil(b/.19)
  for(let k=0;k<=n;k++){
    const u=x+(k/n-.5)*b
    f.box(u,y+h*.6,d,.023,h*.799,.026,iron)
    for(const [dy,offset,l,ang]of [[.156,.071,.126,-.78],[.085,.114,.08,0],[.027,.052,.145,.871]])
      f.box(u,y+h*dy,d+offset,.021,l*h,.025,iron,0,ang)
  }
  for(const a of [.029,.067,.142,.228,.4,.61,.817,.946])f.box(x,y+h*a,d+(a>.2?0:a>.06?.119:.066),b+.044,.027,.038,iron)
}
export function sash(f,x,y,b,h,sample,shade=forest,dp=.085){
  f.box(x,y+h*.5,dp-.06,b+.146,h+.17,.135,'dark')
  surface(f,sample,x,y,dp+.014,b,h)
  for(const side of sides)f.box(x+side*(b*.5+.026),y+h*.5,dp+.04,.102,h+.13,.11,light)
  f.box(x,y-.061,dp+.069,b+.32,.118,.321,light)
  f.box(x,y+h+.066,dp+.025,b+.316,.142,.19,stone)
  f.box(x,y+h*.5,dp+.036,.043,h,.054,shade)
}
const darkPane=paris([467,190,482,196,478,275,464,267])
const louvre=paris([122,4,153,18,151,95,118,84])
// The two openings in Zala's 2025 view interrupt the rank of bowed
// basement grilles. Assemble the doors and windows on one set of axes.
function castilleDoor(f,x,y){
  const r=1.145,h=3.47,d=.087
  f.box(x,y+h/2,d,2*r,h,.092,0x35291e)
  f.solid(x,y+h,d+.043,new T.CircleGeometry(r,32,0,Math.PI),0x293634)
  for(const side of sides){
    const u=x+side*r/2
    f.box(u,y+1.74,.151,r-.066,h-.092,.052,0x553d2a)
    for(let i=0;i<3;i++){
      f.box(u,y+.651+i*1.09,.187,.915,.905,.052,0x342a20)
      f.box(u,y+.651+i*1.09,.223,.804,.811,.031,0x624736)
    }
    f.ball(x+side*.169,y+1.47,.271,.071,.069,.058,bronze)
    pier(f,x+side*(r+.305),y,h+.096,.452,.318)
    f.box(x+side*(r+.3),y+h+.625,.142,.505,1.254,.331,stone)
  }
  for(let i=1;i<12;i++){
    const a=i*Math.PI/12
    f.box(x+Math.cos(a)*r/2,y+h+Math.sin(a)*r/2,.156,r,.035,.048,iron,a)
  }
  arc(f,x,y+h,.237,2*r,r,.236,.389,light)
  arc(f,x,y+h,.395,2*r+.24,r+.12,.091,.151,stone)
  f.box(x,y+h+r+.104,.364,.353,.48,.386,light)
  f.box(x,y+h+.008,.211,r*2+.42,.134,.282,stone)
  pediment(f,x,y+5.092,3.51,.552,true,.321)
  f.box(x,y+.051,.206,3.52,.109,.546,light)
}
export function castilleReturn(w,f){
  const y=f.grade(f.L/2)
  const vent=upper([1168,1033,1200,1039,1200,1148,1168,1140])
  const low=upper([1167,742,1204,729,1203,924,1167,920])
  const louvres=upper([1169,368,1204,340,1204,585,1169,604])
  const apron=upper([1140,674,1229,638,1229,700,1140,735])
  for(let j=0;j<11;j++){
    const x=2.33+j*(f.L-4.66)/10,door=j===3||j===7
    if(door)castilleDoor(f,x,y)
    else{
      surface(f,vent,x,y+.098,.063,1.11,1.01)
      for(let v=0;v<5;v++)f.box(x-.463+v*.23,y+.603,.091,.021,.973,.036,iron)
      f.box(x,y+1.19,.064,1.355,.138,.18,stone)
    }
    for(const [h,H,b,s] of [[1.97,3.41,1.798,low],[7.37,3.17,1.603,louvres],[13.02,3.54,1.785,louvres]]){
      if(door&&h<2)continue
      sash(f,x,y+h,b,H,s)
      f.box(x,y+h+H+.184,.135,b+.6,.162,.335,light)
      for(const a of sides){
        f.box(x+a*(b*.5+.214),y+h+H*.5,.102,.204,H+.56,.189,stone)
        f.ball(x+a*(b*.5+.186),y+h+H-.024,.164,.213,.32,.146,light)
      }
      if(h<2)grille(f,x,y+h,b,H,.206)
      if(h>10)pediment(f,x,y+h+H+.364,b+.667,.594,j%2===0)
      if(h>5)surface(f,apron,x,y+h-1.332,.162,2.306,1.137,carved)
    }
  }
  for(const yy of [11.14,16.32,23.62,25.42])f.box(f.L*.5,yy,.08,f.L,.168,.251,light)
  crown(f,0,f.L,25.712,.58)
}
export function parisio(w,f,top){
  const m=f.L/2,y=f.grade(m)
  crown(f,0,f.L,top,.588)
  const floor=y+7.76
  for(const h of [floor-.53,floor-.34,floor+4.73,floor+4.89])
    f.box(m,h,.11,f.L,.117,.277,light)
  for(let j=-3;j<=3;j++){
    const x=m+4.731*j
    if(j){
      const g=y+1.072
      sash(f,x,g,1.564,3.627,paris([93,287,151,303,148,383,83,367]))
      grille(f,x,g,1.61,3.66,.183)
      pediment(f,x,g+4.24,2.276,.613,false)
      sash(f,x,floor+.14,1.752,3.38,darkPane)
      for(const s of sides){
        surface(f,louvre,x+s*1.252,floor+.104,.193,.77,3.44)
        f.box(x+s*1.252,floor+1.774,.221,.793,.06,.053,forest)
      }
      pediment(f,x,floor+3.873,2.366,.51,false)
      f.box(x,y-.286,.064,1.09,.642,.142,'iron')
    }
    const attic=top-3.28
    sash(f,x,attic,1.236,1.324,darkPane)
    arc(f,x,attic+1.31,.127,1.597,.36,.111,.26,light)
  }
  // The gallery stands on two fully fluted columns. A lantern hangs in
  // front of the door, behind the edge of the shell and the foliage.
  const door=lamp([208,274,272,299,277,395,211,394])
  surface(f,door,m,y,.039,3.317,5.65)
  for(const s of sides){
    const x=m+2.14*s
    pier(f,x,y,6.16,.68,.332)
    f.column(x,y+3.14,.924,.339,.398,5.99,light,20)
    for(let k=0;k<14;k++){
      const a=2*Math.PI*k/14
      f.column(x+.356*Math.cos(a),y+3.17,.924+.356*Math.sin(a),.034,.049,4.671,stone,5)
    }
    f.box(x,y+.41,.921,.934,.815,.948,stone)
    for(const [h,r,t]of [[.87,.547,.124],[.982,.506,.106],[5.424,.427,.188],[5.58,.53,.123],[6.371,.61,.145]])
      f.column(x,y+h,.924,r,r,t,light,16)
    f.box(x,y+5.982,.911,.986,.742,.994,light)
    surface(f,lamp([374,145,456,173,450,252,384,235]),x,y+5.601,1.418,.993,.825,carved)
    w.block(...f.at(x,.902),1.15,1.246,f.yaw)
  }
  f.box(m,y+5.871,.196,3.91,.338,.455,light)
  f.box(m,y+6.014,.536,.698,.683,.934,stone)
  surface(f,lamp([281,152,359,163,345,260,290,240]),m,y+5.655,1.019,.713,.741,carved)
  f.column(m,y+5.229,.859,.013,.016,1.037,iron,6)
  f.column(m,y+4.465,.859,.193,.141,.478,0x9b7443,6)
  f.column(m,y+4.742,.859,.069,.234,.145,iron,6)
  f.ball(m,y+4.191,.859,.102,.082,.102,bronze)
  const base=y+6.646
  f.box(m,base-.122,.72,6.88,.252,1.59,light)
  f.box(m,base+1.527,.664,6.51,3.043,1.409,forest)
  surface(f,paris([287,99,408,154,410,240,283,187]),m,base+.109,1.381,6.409,2.816)
  glass(w,f,m,base+.879,1.437,6.303,1.969)
  for(let j=0;j<=8;j++)f.box(m+(j/8-.5)*6.393,base+1.539,1.429,.09,2.921,.12,forest)
  for(const h of [.058,.306,.784,2.391,2.99,3.151])f.box(m,base+h,1.401,6.647,.097,.26,forest)
  f.box(m,base+3.242,.731,6.969,.118,1.603,forest)
  // The corners of the gallery carry two canted masts. The cloth uses
  // the same Maltese and European emblems as the City Gate flags.
  for(const s of sides){
    const x=m+s*2.95
    f.solid(x,base+1.21,2.865,new T.CylinderGeometry(.032,.042,4.02,8).rotateX(.805),0x8f8170)
    const source=w.scene.getObjectByName(s<0?'Maltese flag':'European flag')
    if(!source)continue
    const cloth=new T.PlaneGeometry(1,1,24,12),{position,uv}=cloth.attributes
    const flag=new T.Mesh(cloth,source.material),[X,Z]=f.at(x,4.308)
    flag.position.set(X,base+2.592,Z);flag.rotation.y=f.yaw
    flag.name='Palazzo Parisio · '+source.name
    flag.castShadow=true;flag.receiveShadow=true
    cloth.boundingSphere=new T.Sphere(new T.Vector3(.84,-.87,-.393),1.974)
    w.scene.add(flag)
    const wave=time=>{
      for(let j=0;j<position.count;j++){
        const u=uv.getX(j),v=uv.getY(j)-1
        const phase=time*2.61-7.763*u+.741*v+s*.676
        const fold=(.18*Math.sin(phase)+.062*Math.cos(phase*2.271))*Math.sqrt(u)
        // The full hoist is pinned to the sloping staff.
        position.setXYZ(j,u*(1.889+.06*Math.cos(phase)),.89*v-.528*u*u-.61*fold,
          .923*v+.104*u+.79*fold)
      }
      position.needsUpdate=true;cloth.computeVertexNormals()
    }
    wave(0);w.tick(wave)
  }
}

export function stJames(w,f,top){
  const x=f.L/2,y=f.grade(x),split=y+10.195
  const capital=james([123,214,169,225,164,276,123,263])
  const relief=niche([146,116,205,144,205,249,144,227])
  const alcove=niche([138,387,187,401,189,509,132,499])
  crown(f,0,f.L,split,.745)
  crown(f,0,f.L,top,.673)
  for(const level of [y+.4,y+1.345,y+1.48,split-1.26,split-.741,top-1.106])
    f.box(x,level,.091,f.L,.14,.28,light)
  for(const side of sides){
    for(const axis of [3.308,7.766]){
      const u=x+axis*side
      f.box(u,y+.664,.192,1.57,1.86,.432,stone)
      for(const a of [-.287,.287]){
        pier(f,u+a,y+1.4,7.67,.531,.336)
        pier(f,u+a,split,top-split-.59,.533,.28)
        for(const [h,d] of [[y+7.886,.395],[top-1.639,.331]]){
          surface(f,capital,u+a,h,d,.646,.893,(s,t)=>carved(s,t)*.67)
          f.box(u+a,h-.025,d*.55,.652,.086,d+.061,light)
          f.box(u+a,h+.889,d*.55,.748,.122,d+.138,stone)
          for(const k of sides)f.ball(u+a+k*.242,h+.733,d+.016,.117,.129,.122,light,9)
        }
      }
      crown(f,u-.88,u+.88,split+.066,.96)
      crown(f,u-.88,u+.88,top+.041,.882)
    }
    const u=x+side*5.54
    // The lower niches are empty. Project their vaults into the curved
    // lining, leaving the sill and both projecting brackets in the round.
    surface(f,alcove,u,y+3.615,.05,2.01,3.66,(s,t)=>.224*(2*s-1)**2+.024*t,.734)
    arc(f,u,y+6.489,.253,1.732,.677,.195,.337,stone)
    pediment(f,u,y+7.428,2.292,.55,false)
    for(const a of sides){
      pier(f,u+a*.957,y+3.57,3.209,.238,.322)
      f.ball(u+a*.768,y+3.293,.371,.231,.303,.234,light)
      f.box(u+a*1.152,split+3.336,.092,.133,4.774,.206,light)
    }
    crown(f,u-1.112,u+1.112,y+3.67,.576)
    f.ball(u,y+3.038,.201,.43,.23,.236,stone)
    surface(f,relief,u,split+.976,.091,2.342,4.822,(s,t)=>.124*bell(s,t,.5,.5,.36))
    for(const h of [.927,5.837])f.box(u,split+h,.162,2.459,.127,.243,light)
  }
  for(let k=0;k<4;k++){
    const d=1.477-k*.316
    f.box(x,y-.123+.155*k,d/2,3.24-.07*k,.528,d,light)
  }
  w.block(...f.at(x,.666),3.22,1.461,f.yaw)
  surface(f,niche([283,475,334,488,337,662,292,669]),x,y+.602,.082,2.495,4.994)
  const lintel=niche([254,403,357,428,349,488,266,468])
  surface(f,lintel,x,y+5.51,.191,4.412,2.02,carved)
  for(const side of sides){
    for(let i=0;i<3;i++)f.box(x+side*(1.303+.124*i),y+3.298,.154+i*.054,.135,5.463+i*.235,.287,light)
    pier(f,x+side*1.838,y+.179,5.905,.38,.389)
    f.ball(x+side*.198,y+2.92,.173,.046,.067,.092,bronze)
  }
  pediment(f,x,y+7.502,4.434,1.28,true,.381)
  arc(f,x,y+7.498,.321,2.414,.708,.191,.386,light)
  surface(f,niche([266,208,310,229,311,316,269,293]),x,split+.074,.044,2.702,3.996)
  arc(f,x,split+3.85,.195,2.729,1.026,.246,.427,light)
  for(const side of sides){
    pier(f,x+side*1.662,split,3.962,.414,.271)
    f.box(x+side*1.849,top+.48,.124,1.754,.192,.301,light,-side*.51)
  }
  surface(f,niche([264,127,318,147,320,219,258,198]),x,split+4.486,.365,2.904,2.867,
    (s,t)=>.39*bell(s,t,.5,.58,.29)+carved(s,t))
  f.box(x,top+.48,-.44,1.856,1.102,1.21,stone)
  crown(f,x-1.089,x+1.089,top+1.074,.479)
}

function marbleDoor(w,f,x,y,roof){
  const floor=y+7.925,white=0xd2caba,warm=0xaca394
  f.box(x,(y+roof)/2,.053,8.72,roof-y,.194,warm)
  for(let j=0;j<18;j++)f.box(x,y+j*.441,.157,8.735,.422,.024,white)
  surface(f,court([183,379,285,383,286,586,185,586]),x,y+.094,.19,2.821,5.373,null,1.021)
  arc(f,x,y+4.42,.246,2.628,.987,.25,.274,white)
  for(const side of sides){
    f.box(x+side*1.416,y+2.286,.231,.257,4.404,.26,white)
    f.box(x+side*1.759,y+2.475,.216,.231,.325,.052,bronze)
    for(const [i,dp] of [[2.405,.447],[3.023,.613],[3.577,.751]]){
      const u=x+side*i
      f.box(u,y+3.542,dp*.5,.779,7.15,dp,white)
      f.box(u,y+.404,dp*.5,.937,.919,dp+.326,warm)
      for(const h of [.929,1.034,6.653,6.783,7.002,7.192])
        f.box(u,y+h,dp*.5,.941,.116,dp+.316,white)
      w.block(...f.at(u,dp/2),.87,dp+.216,f.yaw)
    }
    const u=x+side*1.432
    f.column(u,floor+2.115,.767,.327,.404,4.33,white,16)
    pier(f,u,floor,4.724,.773,.583)
    f.ball(u,floor+4.198,.912,.486,.364,.435,white,10)
    f.box(u-side*.388,floor+2.378,.998,.142,1.197,.116,side===1?0x28344f:0xa03837)
  }
  surface(f,court([186,318,289,320,282,377,184,375]),x,y+5.361,.271,3.009,1.702,carved)
  surface(f,court([207,169,264,169,265,272,206,272]),x,floor+.042,.208,1.931,3.917)
  for(let j=0;j<4;j++)f.box(x,floor+.109+j*1.131,.236,1.913,.077,.075,iron)
  f.box(x,floor+1.94,.236,.105,3.878,.08,iron)
  // Five separate ironwork sections follow the splayed returns. The
  // forward ends flare out over the rusticated pairs of marble piers.
  const widths=[-4.04,-2.14,-1.024,1.024,2.14,4.04]
  const ext=[1.861,1.638,1.184,1.184,1.638,1.861]
  for(let i=0;i<5;i++){
    const l=widths[i],r=widths[i+1],a=ext[i],b=ext[i+1]
    const u=x+(l+r)/2
    for(const [h,t,q] of [[-.52,.167,-.241],[-.386,.14,-.132],[-.195,.271,0],[-.021,.124,.067]])
      f.box(u,floor+h,(a+b)*.25,(r-l)+.073,t,(a+b)*.5+q,white)
    const s1=78+320*(l+4.04)/8.08,s2=78+320*(r+4.04)/8.08
    const panel=court([s1,217,s2,217,s2,269,s1,269])
    surface(f,panel,u,floor+.077,a,r-l,1.019,(s,t)=>s*(b-a)+.054*mould(s,t))
    for(let k=0;k<=6;k++){
      const d=a+(b-a)*k/6
      f.column(x+l+k*(r-l)/6,floor+.578,d+.037,.015,.022,1.108,iron,5)
      for(const h of [.124,1.104])f.box(x+l+k*(r-l)/6,floor+h,d+.037,(r-l)*.17,.053,.054,iron)
    }
    if(i%2===0)for(const s of sides)f.ball(u+(r-l)*s*.5,floor+1.153,(s<0?a:b)+.03,.081,.106,.079,bronze)
  }
  for(const s of sides){
    f.column(x+3.647*s,floor+.561,.928,.168,.22,1.159,white,10)
    f.ball(x+3.647*s,floor+1.35,.928,.241,.29,.246,white,10)
  }
  const tym=floor+4.772
  crown(f,x-2.206,x+2.206,tym+.094,.961)
  arc(f,x,tym+.38,.28,5.017,2.66,.23,.552,stone,32)
  surface(f,truth([19,5,423,5,426,259,12,257]),x,tym-.133,.425,5.187,3.452,
    (s,t)=>.58*bell(s,t,.789,.408,.168)+.58*bell(s,t,.199,.44,.18)+.147*bell(s,t,.476,.402,.296)+carved(s,t))
}
export function castellania(w,f,top){
  const m=39.209,y=f.grade(m),centreTop=y+16.12
  const window=wing([198,197,215,187,217,244,198,250])
  const screen=wing([205,301,221,296,221,328,206,333])
  const shutter=court([35,151,78,151,72,242,22,244])
  // A level entablature spans the five central axes. Where the wall
  // climbs towards Melita the court gives way to the house with a fanlight.
  const a=m-22.849,b=m+22.849
  crown(f,a,b,centreTop,.634)
  for(let k=0;k<51;k++)f.box(a+.45+k*.896,centreTop-.672,.224,.287,.353,.502,stone)
  f.box(m,y+7.775,.122,b-a,.295,.44,light)
  for(const side of sides){
    for(let j=0;j<4;j++){
      const x=m+side*(6.32+j*4.604),g=f.grade(x)
      const h=y+7.867
      sash(f,x,h,1.806,3.915,j%2?window:shutter)
      for(const s of sides)f.box(x+s*1.174,h+1.817,.123,.227,4.521,.294,stone)
      pediment(f,x,h+4.314,2.493,.769,!!(j%2))
      sash(f,x,y+5.26,1.246,1.38,screen)
      const high=y+4.537-g
      const arched=(side===1&&j===2)||(side<0&&j===0)
      const key=arched?'archway':side===1?['rings','lace','cafe','mannequins'][j]:['brass','enoteca','grille','rings'][j]
      const w0=arched?1.798:2.537
      for(const s of sides)f.box(x+s*(w0+.217)*.5,g+high/2,.117,.251,high,.334,light)
      f.box(x,g+high,.167,w0+.679,.219,.434,light)
      surface(f,key,x,g+.103,.047,w0,high-.17)
      if(arched)arc(f,x,g+high-.803,.161,w0-.1,.7,.171,.292,stone)
      else{
        glass(w,f,x,g+.19,.142,w0-.016,high-.469)
        f.box(x,g+high*.55,.177,.063,high-.527,.089,iron)
      }
    }
  }
  marbleDoor(w,f,m,y,centreTop)
  for(const [l,r,n] of [[0,a,4],[b,f.L,7]]){
    const gallery=l===b,level=f.grade((l+r)/2)+7.016
    const bays=(r-l)/n,count=gallery?n-2:n,end=l+count*bays
    const roof=Math.max(top,level+8.748)
    if(roof>top)f.box((l+end)/2,(roof+top)/2,-2.2,end-l,roof-top,4.4,stone)
    crown(f,l,end,roof)
    const pane=dorell([334,235,384,228,387,337,338,348])
    for(let j=0;j<count;j++){
      const x=l+(j+.5)*bays,g=f.grade(x),axis=gallery&&j===2
      sash(f,x,level+4.84,1.27,1.87,shutter)
      if(!axis)sash(f,x,level+.237,1.506,2.764,pane)
      if(axis){
        const gl=dorell([120,89,291,37,292,122,115,163])
        for(let k=-1;k<=1;k+=2)f.box(x+k*2.455,level+1.119,.62,.096,2.587,1.33,forest)
        for(const h of [level-.16,level+2.362])f.box(x,h,.721,5.23,.236,1.571,forest)
        surface(f,gl,x,level-.1,1.376,4.94,2.345)
        glass(w,f,x,level+.748,1.412,4.84,1.412)
        for(let k=-3;k<=3;k++)f.box(x+k*.813,level+1.063,1.435,.063,2.384,.075,forest)
        for(const k of [-1.979,-.653,.653,1.979])
          f.box(x+k,level-.732,.527,.272,1.161,.897,stone,0,-.557)
        surface(f,dorell([175,211,237,199,239,262,174,272]),x,level-2.118,.182,1.681,1.508,carved)
      }
      const h=Math.min(3.954,level-g-2.262)
      const d=gallery&&j>0&&j<4
      surface(f,axis?'green':d?pane:['fashion','mannequins','gold','brass'][j%4],x,g,.054,d?1.729:2.75,h)
      if(!d)glass(w,f,x,g+.177,.169,2.666,h-.259)
      pediment(f,x,g+h+.207,d?2.129:3.061,.227,true,.182)
    }
  }
}
