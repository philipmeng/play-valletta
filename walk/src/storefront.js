import * as T from 'three'

// Landmarks measured on 370 px long-edge proofs, clockwise from top left.
// The material samples the same coordinates on the bundled high-resolution
// photograph. Surfaces are cut at reveals, timber uprights and actual glass.
const samples={
  archway:['mercanti',370,246,[166,111,207,109,207,169,166,169]],
  roller:['mercanti',370,246,[86,115,142,114,142,175,86,175]],
  menu:['wine',370,246,[314,150,330,152,333,181,313,179]],
  enoteca:['wine',370,246,[265,119,286,113,287,159,265,154]],
  brass:['boutique',370,315,[56,138,144,138,144,235,56,235]],
  jeweller:['boutique',370,315,[232,134,274,134,274,243,232,243]],
  gold:['boutique',370,315,[290,139,319,138,320,237,290,237]],
  mannequins:['rep15',370,246,[130,57,273,37,273,239,130,215]],
  fashion:['rep15',370,246,[87,67,126,58,126,201,87,208]],
  lace:['south6',370,246,[97,84,314,54,315,173,97,167]],
  rings:['oldshop',370,246,[113,135,146,135,146,194,113,194]],
  amber:['oldshop',370,246,[186,136,227,136,227,194,186,194]],
  verdigris:['oldshop',370,246,[27,126,67,126,66,221,27,221]],
  oak:['oldshop',370,246,[275,121,320,121,319,216,275,216]],
  grille:['oldshop',370,246,[273,99,321,99,321,120,273,120]],
  green:['south7',370,246,[29,69,108,80,106,228,35,244]],
  fan:['south7',370,246,[19,0,117,7,114,60,22,41]],
  books:['gop',208,370,[53,141,153,147,153,243,52,249]],
  entry:['gop',208,370,[88,148,140,148,140,251,89,256]],
  cards:['gop',208,370,[22,195,60,194,71,290,36,299]],
  prints:['gop',208,370,[70,186,85,185,89,273,73,274]],
  cafe:['south8',370,246,[187,103,231,91,231,162,187,194]],
  board:['south8',370,246,[224,166,249,165,259,221,216,227]],
  crosses:['ornaments',277,370,[1,1,275,1,275,368,1,368]],
  knights:['f1600',370,246,[3,17,366,17,366,199,3,199]],
  pastizzi:['snacks',370,246,[2,1,368,1,368,244,2,244]],
  first:['wembley',261,370,[58,176,69,178,69,215,58,215]],
  balcony:['wembley',261,370,[36,98,81,113,81,151,36,143]],
  end:['wembley',261,370,[1,92,34,97,34,142,1,141]]
}
export function surface(f,sample,u,y,d,width,h,relief=null,archRise=0){
  const [key,W,H,pts]=Array.isArray(sample)?sample:samples[sample]
  const [ax,ay,bx,by,cx,cy,dx,dy]=pts
  const g=relief||archRise?new T.PlaneGeometry(width,h,32,28):new T.PlaneGeometry(width,h,8,6),uv=g.attributes.uv
  // Inverse perspective: map the unit rectangle onto a general quadrilateral.
  const a=bx-cx,b=dx-cx,c=by-cy,e=dy-cy
  const i=ax-bx+cx-dx,j=ay-by+cy-dy,k=a*e-b*c
  const p=(i*e-b*j)/k,q=(a*j-i*c)/k
  for(let n=0;n<uv.count;n++){
    // Trim the top edge at the intrados before projecting. This keeps
    // the masonry outside a fanlight from showing up on the stone arch.
    const s=uv.getX(n),limit=h-archRise*(1-2*Math.sqrt(s*(1-s)))
    const height=uv.getY(n)*limit,t=1-height/h,v=1+s*p+t*q
    if(archRise)g.attributes.position.setY(n,height-h/2)
    const co=(l,r,b)=>((r-l+r*p)*s+(b-l+b*q)*t+l)/v
    uv.setXY(n,co(ax,bx,dx)/W,1-co(ay,by,dy)/H)
    if(relief)g.attributes.position.setZ(n,relief(s,1-t))
  }
  if(relief)g.computeVertexNormals()
  f.solid(u,y+h/2,d,g,Array.isArray(sample)?key:'shop-'+key)
}
const brass=0xb29967,ebony=0x2a2622
// The glass sees a fragment of the opposite limestone street. The viewer's
// angle changes the reflection, while the merchandise stays behind the pane.
export function glass(w,f,u,y,d,width,h){
  if(!w.mats.shopGlass){
    w.mats.shopGlass=new T.ShaderMaterial({
      name:'Shop glass',transparent:true,depthWrite:false,
      uniforms:{buildings:{value:w.mats['rs-palace'].map}},
      vertexShader:`varying vec3 P,N;
        void main(){P=(modelMatrix*vec4(position,1.)).xyz;N=normalize(mat3(modelMatrix)*normal);
          gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
      fragmentShader:`uniform sampler2D buildings; varying vec3 P,N;
        void main(){
          vec3 eye=normalize(P-cameraPosition),r=reflect(eye,normalize(N));
          float fres=pow(1.-clamp(-dot(eye,N),0.,1.),3.);
          float az=dot(r,vec3(N.z,0.,-N.x));
          vec2 uv=vec2(.5+.42*az+.026*sin(dot(P.xz,vec2(.39))),.45+.46*r.y);
          vec3 sampleColor=texture2D(buildings,clamp(uv,vec2(.025,.28),vec2(.98,.96))).rgb;
          vec3 col=mix(sampleColor,vec3(.29,.48,.68),smoothstep(.46,.73,r.y));
          gl_FragColor=vec4(col*vec3(.78,.93,1.16),.056+.35*fres);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    })
  }
  f.solid(u,y+h/2,d,new T.PlaneGeometry(width,h),'shopGlass')
}

// Lettering shares one texture and is independent of the photographic panes.
// Each row names a trade, without assigning a present-day tenant to the bay.
const trades=[
  ['KOTBA','B O O K S   &   P R I N T S',0x4f3028,'books','entry'],
  ['FILIGRANA','D E H E B   U   F I D D A',0x433b31,'brass','jeweller'],
  ['MODA','V A L L E T T A',0x25282b,'mannequins','fashion'],
  ['PASTIZZERIA','F R I S K   K U L J U M',0x753b2e,'amber','cafe'],
  ['ATELIER','B R I D A L',0x453e3a,'lace','fashion'],
  ['VINI','E N O T E C A',0x632f29,'enoteca','entry'],
  ['RICORDI','M A L T A',0x2d4843,'knights','entry'],
  ['KAFÈ','E S P R E S S O',0x726245,'cafe','cafe'],
  ['FIDDA','S I L V E R',0x39444a,'gold','jeweller'],
  ['GELATERIA','A R T I G I A N A L E',0x42605b,'cafe','cafe'],
  ['BOUTIQUE','V A L L E T T A',0x62372c,'amber','oak'],
  ['CARTOLERIA','P A P E R   &   I N K',0x184941,'prints','archway']
]
function fascia(w,f,id,u,y,width){
  if(!w.mats.letters){
    const sheet=document.createElement('canvas')
    sheet.width=1024;sheet.height=2048
    const ctx=sheet.getContext('2d')
    trades.forEach(([name,sub,col],i)=>{
      const base=i*160
      const pearl=[1,8,9].includes(i),script=[4,5,7,9].includes(i),modern=[1,2,8,11].includes(i)
      const ink='#'+col.toString(16).padStart(6,'0')
      ctx.fillStyle=pearl?'#e6d8ba':ink;ctx.fillRect(0,base,1024,160)
      if(!script&&!modern){
        ctx.strokeStyle='#b9a478';ctx.lineWidth=2;ctx.strokeRect(9,base+9,1006,142)
      }
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=pearl?ink:'#fdf1d3'
      ctx.font=modern?'500 78px Helvetica,Arial,sans-serif':script?'italic 110px Georgia,serif':'500 81px Georgia,serif'
      ctx.letterSpacing=modern?'20px':script?'3px':'9px'
      ctx.fillText(script?name.slice(0,1)+name.slice(1).toLowerCase():name,512,base+(modern||script?83:62),910)
      if(!modern&&!script){
        ctx.letterSpacing='2px';ctx.font='21px sans-serif';ctx.fillStyle='#e9d29c'
        ctx.fillText(sub,512,base+122,800)
      }
    })
    const tex=new T.CanvasTexture(sheet)
    tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
    w.mats.letters=new T.MeshStandardMaterial({map:tex,roughness:.77,name:'Shop fascia'})
  }
  const g=new T.PlaneGeometry(width,.498),uv=g.attributes.uv
  for(let k=0;k<4;k++)uv.setY(k,1-(id*160+2+(1-uv.getY(k))*156)/2048)
  f.solid(u,y,.358,g,'letters')
}
function blind(f,u,base,ww,col,id){
  const {box}=f
  const cloth=[1,4,7,9].includes(id)?0xddcdb1:col
  box(u,base+2.848,.917,ww,.041,1.455,cloth,0,.309)
  box(u,base+2.543,1.605,ww,.173,.036,cloth)
  box(u,base+2.465,1.608,ww,.013,.04,0xc1a47c)
  for(const s of [-1,1]){
    box(u+s*(ww*.5-.086),base+2.51,.953,.032,.039,1.344,'iron',0,-.18)
    box(u+s*(ww*.5-.086),base+2.85,.914,.034,.059,1.479,'iron',0,.309)
  }
  for(let j=1;j<6;j++)box(u+ww*(j/6-.5),base+2.876,.915,.012,.009,1.455,0xb8a789,0,.309)
}
function rack(w,f,u,y){
  for(const s of [-1,1]){
    f.box(u+s*.28,y+.858,.75,.021,1.625,.03,'iron',0,-.14)
    f.box(u+s*.28,y+.053,.791,.042,.074,.527,'iron')
  }
  for(let i=0;i<6;i++){
    f.box(u,y+.28+i*.227,.859-i*.032,.594,.046,.122,'iron')
    const g=new T.PlaneGeometry(.545,.232),uv=g.attributes.uv
    for(let k=0;k<4;k++)uv.setXY(k,.128+uv.getX(k)*.18,.218+(i+uv.getY(k))*.041)
    f.solid(u,y+.403+i*.227,.864-i*.032,g,'shop-gop')
  }
  w.block(...f.at(u,.755),.59,.48,f.yaw)
}
function display(w,f,sample,x,y,ww,h,frame,id){
  const {box}=f
  const matte=id===4?0xe6d7c3:frame
  const dh=id===4?Math.min(1.66,h):h,yy=y+(h-dh)*.5
  box(x,y+h/2,.108,ww,h,.176,matte)
  box(x,yy+dh/2,.214,ww-.04,dh,.054,ebony)
  const cover=(s,offset=0,width=ww-.09)=>surface(f,s,x+offset,yy+.043,.244,width,dh-.086)
  if(id===8 || id===1){
    cover(sample)
    const skew=id===8?-.18:.26
    box(x+ww*skew,yy+.75,.281,.547,.823,.038,0x443330)
    surface(f,'crosses',x+ww*skew,yy+.364,.302,.491,.764)
    box(x+ww*skew,yy+.315,.295,.648,.078,.146,brass)
  }else if(id===6 || id===11){
    for(let j=0;j<2;j++){
      surface(f,j===0?sample:id===6?'books':'cards',x,yy+.05+j*dh/2,.245,ww-.09,dh/2-.077)
      box(x,yy+dh*.5,.27,ww,.044,.103,brass)
    }
  }else if(id===3){
    cover('rings')
    for(let j=0;j<3;j++){
      const b=yy+.14+j*.355
      const g=new T.PlaneGeometry(ww-.21,.302);g.rotateX(-.57)
      f.solid(x,b+.134,.315,g,'shop-snacks')
      box(x,b,.345,ww-.168,.065,.202,0x938470)
      box(x,b+.05,.437,ww-.16,.032,.018,0xd9ccad)
    }
  }else if(id===5){
    cover('enoteca')
    // Slender timber dividers sit in front of the darker wine-bar interior.
    for(const t of [-.25,0,.25])box(x+t*ww,yy+dh*.5,.325,.042,dh,.064,frame)
    box(x,yy+dh*.764,.331,ww,.054,.069,frame)
  }else if(id===10){
    cover('rings',-ww*.236,ww*.443);cover('amber',ww*.236,ww*.443)
    box(x,yy+dh*.5,.301,.091,dh,.138,frame)
  }else cover(sample)
  const d=id===3?.465:.347
  glass(w,f,x,yy,d,ww-.049,dh)
  for(const sign of [-1,1]){
    const sx=x+sign*(ww-.052)/2
    box(sx,yy+dh/2,d-.039,.077,dh,(d-.18)*2/3+.078,matte)
    box(sx-sign*.046,yy+dh/2,d+.013,.015,dh,.022,brass)
  }
  for(const by of [yy,yy+dh])box(x,by,d-.044,ww+.072,.074,.201,matte)
  box(x,yy-.069,d-.043,ww+.119,.063,.27,'light')
}
export function streetShop(w,f,u,y,span,id,awning=false,extra=false){
  const {box}=f,ww=Math.min(5.46,span*.874)
  const [,,frame,sample,door]=trades[id]
  if(id===4 || id===8){
    stoneBoutique(w,f,u,y,ww,id)
    return
  }
  const side=[0,2,6,8,10].includes(id)?-1:1
  const dw=Math.min(1.21,ww*.355),cw=ww-dw-.25
  const doorway=u+side*(ww*.5-.084-dw*.5),center=u-side*(dw*.5+.026)
  box(u,y+1.76,.058,ww,3.52,.11,frame)
  box(u,y+.047,.247,ww+.129,.118,.556,'light')
  box(u,y+3.311,.21,ww+.06,.568,.276,frame)
  fascia(w,f,id,u,y+3.31,ww-.083)
  for(const [h,th,depth,m] of [[3.025,.049,.411,brass],[3.602,.114,.593,frame],[3.681,.051,.65,'light']])
    box(u,y+h,depth*.47,ww+.184,th,depth,m)
  for(const s of [-1,1]){
    const x=u+s*(ww*.5-.02)
    box(x,y+1.534,.201,.134,2.979,.411,frame)
    box(x,y+.277,.265,.218,.468,.389,frame)
    for(const h of [.547,2.954])box(x,y+h,.228,.237,.053,.447,brass)
    box(x,y+1.73,.413,.025,2.281,.024,0xbba176)
  }
  // The threshold sits behind the glass plane so it reads as a recess in motion.
  surface(f,door,doorway,y+.1,.119,dw,2.846)
  for(const s of [-1,1])box(doorway+dw*.498*s,y+1.551,.227,.075,2.888,.261,frame)
  box(doorway,y+2.493,.216,dw,.064,.205,frame)
  box(doorway,y+.121,.208,dw,.049,.207,brass)
  const pull=doorway-side*dw*.39
  box(pull,y+1.221,.227,.035,.488,.045,brass)
  for(const h of [1.01,1.437])box(pull,y+h,.167,.042,.055,.155,brass)
  if(id!==10)glass(w,f,doorway,y+.14,.148,dw-.09,2.298)
  const sill=[.432,.451,.213,.569,.421,.56,.317,.367,.579,.47,.528,.463][id]
  box(center,y+sill*.5,.194,cw,sill,.22,frame)
  display(w,f,sample,center,y+sill,cw,2.971-sill,frame,id)
  if(awning)blind(f,u,y,ww+.13,frame,id)
  if((id===7||id===5||id===0) && (extra||id===5))blade(w,f,u+ww*.425,y+3.26,frame,id)
  w.block(...f.at(u,.185),ww+.109,.429,f.yaw)
  if(extra){
    if(id===0 || id===11)rack(w,f,center-side*.34,y)
    if(id===7 || id===5){
      const p=center-side*cw*.19
      for(const s of [-1,1])box(p+s*.291,y+.56,.851,.053,1.119,.089,0x72523a)
      for(const ht of [.16,1.064])box(p,y+ht,.851,.63,.059,.092,0x886849)
      box(p,y+.609,.846,.573,.916,.071,ebony)
      surface(f,id===5?'menu':'board',p,y+.184,.89,.538,.848)
      box(p,y+.583,.645,.521,1.029,.041,0x503a2f,0,.38)
      w.block(...f.at(p,.657),.64,.554,f.yaw)
    }
  }
}
export function entrance(f,u,y,width,type){
  const sample=['green','verdigris','oak'][type%3]
  surface(f,sample,u,y+.032,.106,width,2.727)
  for(const sign of [-1,1]){
    f.box(u+sign*width*.492,y+1.38,.136,.068,2.76,.078,0x39372b)
    if(sample==='green'){
      f.ball(u+sign*width*.22,y+1.535,.169,.058,.081,.056,0x443c2e)
      const ring=new T.TorusGeometry(.074,.012,6,14)
      f.solid(u+sign*width*.22,y+1.469,.202,ring,brass)
    }
  }
  surface(f,type%2?'grille':'fan',u,y+2.745,.129,width,1.005)
}

// The green corner as seen in the dated 2024 photograph. A continuous
// projecting gallery wraps both streets. The shopfront meets at a brass stile.
// A limestone portal with a continuous, much wider display aperture. The
// bridal shop in particular sells through a letterbox-shaped picture window.
function stoneBoutique(w,f,u,y,ww,id){
  const {box}=f,wide=id===4
  const width=wide?ww-.365:ww*.544,mid=wide?u:u-ww*.176
  const sill=wide?.872:.45,h=wide?1.604:2.336
  box(u,y+1.83,.094,ww,3.66,.185,'light')
  for(const side of [-1,1]){
    const x=u+side*(ww/2-.071)
    box(x,y+1.868,.153,.211,3.628,.249,'light')
    for(let k=0;k<8;k++)box(x,y+.239+k*.452,.206,.274,.423,.229,'stone')
  }
  if(wide){
    box(u,y+2.961,.213,ww-.256,.927,.152,0x332f2e)
    fascia(w,f,id,u,y+3.117,ww*.716)
    box(u,y+.288,.209,ww-.172,.564,.113,'stone')
    for(const s of [-1,1]){
      box(u+ww*s*.234,y+.386,.265,.447,.246,.033,0x342d26)
      for(let k=0;k<6;k++)box(u+ww*s*.234,y+.289+k*.039,.288,.453,.016,.03,0x695d4b)
    }
  }else{
    const x=u+ww*.281,dw=ww*.26
    surface(f,'jeweller',x,y+.124,.227,dw,2.644)
    glass(w,f,x,y+.135,.272,dw,2.61)
    box(x,y+.087,.31,dw+.28,.142,.561,'light')
    box(x+dw*.283,y+1.24,.323,.034,.483,.052,brass)
    fascia(w,f,id,u,y+3.179,ww*.663)
  }
  box(mid,y+sill+h/2,.214,width,h,.074,ebony)
  surface(f,wide?'lace':'brass',mid,y+sill+.039,.257,width-.085,h-.079)
  glass(w,f,mid,y+sill,.386,width,h)
  for(const side of [-1,1])box(mid+side*width/2,y+sill+h/2,.32,.054,h+.084,.194,wide?ebony:brass)
  box(mid,y+sill-.043,.323,width+.174,.121,.309,'light')
  box(mid,y+sill+h+.024,.312,width+.168,.072,.346,wide?ebony:brass)
  box(u,y+3.594,.199,ww+.15,.184,.435,'light')
  w.block(...f.at(u,.21),ww+.082,.448,f.yaw)
}

// Small shop signs face oncoming walkers. Their lettering is on both sides.
function blade(w,f,u,y,col,id){
  const {box}=f
  box(u,y+.295,.694,.041,.048,1.268,'iron')
  box(u,y+.149,.399,.037,.033,.792,'iron',0,-.49)
  for(const d of [.52,1.137])box(u,y+.164,d,.018,.26,.018,brass)
  box(u,y-.17,.82,.094,.527,.92,col)
  for(const dh of [-.403,.065])box(u,y+dh,.82,.108,.016,.879,brass)
  for(const side of [-1,1]){
    const g=new T.PlaneGeometry(.88,.265),uv=g.attributes.uv
    for(let k=0;k<4;k++)uv.setY(k,1-(id*160+22+(1-uv.getY(k))*110)/2048)
    g.rotateY(side*Math.PI/2)
    f.solid(u+side*.051,y-.17,.82,g,'letters')
  }
}

export function shuttered(f,u,y,span){
  const width=span*.636
  f.box(u,y+1.562,.076,width+.14,3.15,.147,0x776f60)
  surface(f,'roller',u,y+.021,.155,width,2.823)
  for(const s of [-1,1]){
    f.box(u+width*.515*s,y+1.636,.157,.153,3.27,.285,'stone')
    f.box(u+width*.515*s,y+.222,.19,.273,.481,.34,'light')
  }
  for(let k=0;k<29;k++)f.box(u,y+.063+k*.097,.175,width,.01,.016,0xaba292)
  f.box(u,y+2.891,.204,width+.19,.132,.334,0x746d60)
  f.box(u,y+3.182,.219,width+.29,.424,.271,'light')
  f.box(u,y+3.453,.201,width+.525,.144,.497,'stone')
}
// On the 2024 view, flags project diagonally from the shop side of Republic.
// The hoist follows the pole. Only the loose edge bends in the harbour breeze.
export function streetFlags(w,f,positions){
  const map=w.scene.getObjectByName('Maltese flag')?.material.map
  if(!map)return
  const fit=(a,b,r,material)=>{
    const vector=b.clone().sub(a),center=b.clone().add(a).multiplyScalar(.5)
    const geo=new T.CylinderGeometry(r,r*1.05,vector.length(),8)
    geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),vector.normalize()))
    w.mesh(geo,material,...center.toArray())
  }
  const cloth=new T.MeshLambertMaterial({map,side:T.DoubleSide})
  for(const [u,h,scale] of positions){
    const y=f.grade(u)+h
    const anchor=(depth,height)=>{
      const [x,z]=f.at(u,depth)
      return new T.Vector3(x,y+height,z)
    }
    const foot=anchor(.19,0),tip=anchor(2.27,2.16)
    f.box(u,y,.163,.255,.449,.296,'iron')
    fit(foot,tip,.033,0x63543c)
    fit(anchor(.16,1.137),anchor(1.331,1.17),.012,'iron')
    w.ball(tip.x,tip.y,tip.z,.071,.071,.071,brass)
    const g=new T.PlaneGeometry(1,1,21,10),{position,uv}=g.attributes
    const flag=new T.Mesh(g,cloth)
    flag.position.copy(tip);flag.rotation.y=f.yaw
    flag.name='Republic Street • angled flag'
    w.scene.add(flag)
    const wave=t=>{
      const phase=t*2.48+u
      for(let i=0;i<position.count;i++){
        const fly=uv.getX(i),hoist=uv.getY(i)-1
        const chord=phase-fly*7.12+.73*hoist
        const billow=.135*Math.sin(chord)+.061*Math.sin(1.89*chord-hoist)
        position.setXYZ(i,scale*(.42*fly+Math.sqrt(fly)*billow),
          scale*(.834*hoist-1.09*fly-.218*fly*fly+.083*fly*Math.cos(chord))-.11,
          scale*(.802*hoist+1.194*fly+.06*fly*Math.cos(chord))-.108)
      }
      position.needsUpdate=true;g.computeVertexNormals()
    }
    wave(0);g.boundingSphere=new T.Sphere(new T.Vector3(.17,-1.15,.21),1.88)
    w.tick(wave)
  }
}
