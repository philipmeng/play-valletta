import * as T from 'three'
import {sheet} from './republic.js'
import {glass} from './storefront.js'
export const greengrocer={centre:19.419,width:1.98,depth:2.75,height:2.85}

// Looking across Republic Street towards Due Balli. The local u axis runs
// uphill from Old Hospital Street. See planning/nicholas-east.md for the
// dates of the window displays, the sign restorations and the earlier row.
const stone='stone',ivory='light',old='dark',dark=0x292626,iron=0x262629
const spruce=0x15392e,sage=0x234639,white=0xe7e1d2,brass=0xa67e43,pair=[-1,1]
const shot=points=>points.map((x,i)=>x*960/(i%2?1276:1920))
const panes=[shot([1019,841,1059,834,1058,948,1018,945]),shot([1279,73,1331,67,1333,184,1284,186]),
  shot([1193,590,1235,575,1238,718,1195,737])]
const slats=shot([644,755,695,755,695,805,644,805])
const maps=new WeakMap()
function signs(w){
  if(maps.has(w))return maps.get(w)
  const c=document.createElement('canvas')
  c.width=c.height=2048
  const p=c.getContext('2d'),ink='#131518',milk='#f8f4d9'
  const field=(x,y,b,h,col)=>{p.fillStyle=col;p.fillRect(x,y,b,h)}
  const label=(str,x,y,h,b,t,font='bold 100px Arial, sans-serif')=>{
    p.save();p.translate(x,y);p.textAlign='center';p.textBaseline='middle';p.font=font
    const width=p.measureText?.(str)?.width||b
    p.scale(b/width,h/74);p.fillStyle=t;p.fillText(str,0,2);p.restore()
  }
  const dot=(x,y,r,fill)=>{p.fillStyle=fill;p.beginPath();p.arc(x,y,r,0,Math.PI*2);p.fill()}
  const road=(str,x,y,h,b,colour,off)=>{for(let i=off;i>=0;i--)label(str,x+i,y+i,h,b,i?colour:'#edeadd')}
  field(0,0,2048,2048,ink)
  // The old reverse-painted capitals have flat stems, square-ended Ls and
  // almost rectangular Os. Follow the widths on the December 2025 front
  // photograph. The curved mesh raises the tops above a level baseline.
  field(0,0,2048,441,'#201f24')
  const strokes={
    H:[[0,0],[20,0],[20,40],[79,40],[79,0],[99,0],[99,100],[79,100],[79,54],[20,54],[20,100],[0,100]],
    L:[[0,0],[24,0],[24,85],[99,85],[99,100],[0,100]],
    Y:[[0,0],[20,0],[49,45],[79,0],[99,0],[61,62],[61,100],[38,100],[38,62]],
    W:[[0,0],[18,0],[28,68],[48,0],[52,0],[73,68],[82,0],[100,0],[84,100],[68,100],[50,42],[32,100],[15,100]]
  }
  const oval=(a,b,w,h,r,t)=>{
    p.moveTo(a+r,b);p.lineTo(a+w-r,b);p.quadraticCurveTo(a+w,b,a+w,b+t)
    p.lineTo(a+w,b+h-t);p.quadraticCurveTo(a+w,b+h,a+w-r,b+h)
    p.lineTo(a+r,b+h);p.quadraticCurveTo(a,b+h,a,b+h-t)
    p.lineTo(a,b+t);p.quadraticCurveTo(a,b,a+r,b);p.closePath()
  }
  const gaps=[[222,298],[307,377],[390,463],[475,547],[549,620],[633,709],[721,789],[800,871],[885,956]]
  for(const [i,[a,b]]of gaps.entries()){
    const char='HOLLYWOOD'[i]
    for(let j=14;j>=0;j-=2){
      p.save();p.translate((a-196)*2.572+j,51+j*1.361);p.scale((b-a)*.02572,3.301)
      p.transform(1,0,(i-4)*-.025,1,(i-4)*1.17,0)
      p.beginPath()
      if(char==='O'){oval(0,0,99,100,39,29);oval(24,13,51,74,18,14)}
      else if(char==='D'){
        for(const [l,r,t,v]of [[0,99,0,100],[23,76,15,86]]){
          p.moveTo(l,t);p.lineTo(42,t);p.quadraticCurveTo(r,t,r,43);p.lineTo(r,57)
          p.quadraticCurveTo(r,v,42,v);p.lineTo(l,v);p.closePath()
        }
      }else{
        for(const [k,[x,y]]of strokes[char].entries())if(!k)p.moveTo(x,y);else p.lineTo(x,y)
        p.closePath()
      }
      p.fillStyle=j>8?'#405b51':j?'#728882':'#d9dfd3';p.fill('evenodd');p.restore()
    }
  }
  for(let i=0;i<2000;i++)field(i*557%2047,i*313%435,1+i%3,1+i%5,i%4?'#13121936':'#ffffff24')
  label('M',23,532,19,22,milk)
  for(const x of [107,1941])road('92',x,494,68,76,'#577063',5)
  road('OĠĠETTI SBIEĦ · BEAUTIFUL OBJECTS',1024,494,61,1640,'#415c50',5)
  field(0,565,2048,290,'#262625')
  for(const x of [71,1973])label('94',x,710,124,87,milk)
  for(let i=21;i>=0;i--)label('USEFUL BAZAAR',1021+i*.678,701+i,225,1714,
    i>13?'#8e7944':i?'#bba355':'#f4edd7')
  for(const [str,x,rad] of [['GAMES',172,-.651],['TOYS',529,.716]]){
    p.save();p.translate(x,1023);p.rotate(rad);road(str,0,0,90,331,'#675e47',5);p.restore()
  }
  // Weathering on the older reverse-painted glass and the grey timber.
  for(let i=0;i<4200;i++)field((i*167)%2047,575+i*127%259,1+i%3,2+i%7,i%3?'#191a1a3d':'#fffdec4a')
  field(720,872,984,164,'#ece8db')
  label('HAMRUN BAR',1212,954,119,908,'#14161c')
  field(1718,875,317,162,'#d6c49e')
  label('93',1875,958,116,236,'#423627','bold 100px Georgia,serif')
  field(725,1051,1300,367,'#e7e2cb')
  for(let j=0;j<5;j++)for(let k=0;k<23;k++){
    const x=745+k*56+(j%2)*21,y=1280+42*j-31*Math.cos(k*.633+j*.524)
    if(x>2003||y>1410)continue
    dot(x,y,24+k%7,['#a64324','#7c9539','#d39728','#78963c','#bebc67','#833528','#96442a'][(3*j+5*k)%7])
    dot(x-7,y-8,8,'#f3e1b56b');field(x-2,y-32,4,10,'#60532c')
  }
  label('PICKQUICK',1372,1163,182,1201,'#1a1917')
  field(0,1210,680,211,'#252722')
  label('Just',340,1271,62,258,'#e9dbb9','italic 100px Georgia,serif')
  label('beautiful objects',340,1352,34,489,milk,'italic 100px Georgia,serif')
  // Two almost erased lines on the white stone tablet beside the camera.
  field(1,1978,452,68,'#d4d5cf')
  label('TRIQ IR-REPUBBLIKA',226,1996,19,352,'#a5a8a2','100px Georgia,serif')
  label('REPUBLIC STREET',226,2028,20,322,'#999e9b','100px Georgia,serif')
  for(let i=0;i<1217;i++)field(2+(i*311)%445,1979+i*167%63,1+i%8,1+i%3,i%5?'#eeeeee66':'#69747730')
  // Small original prints on the two illuminated pegboards. Motifs and sizes
  // are individual, not photographic reproductions of artists' works.
  for(let i=0;i<12;i++){
    const x=8+i%6*223,y=1433+Math.floor(i/6)*276
    field(x,y,209,261,['#d98454','#242326','#34232c','#e1dcc9','#18292b','#888852',
      '#d0ae70','#8faea0','#e7ddc7','#294a51','#a23830','#e6dbc7'][i])
    if(i<=2)label('ART'[i],x+104,y+125,156,116,i===1?'#d9ab52':milk,i===0?'100px Georgia,serif':'bold 100px Arial')
    else if(i===3||i===8){
      label(i===3?'BELTIN':'MALTA',x+105,y+38,36,174,'#b0422e','bold 100px Georgia,serif')
      for(let k=0;k<16;k++){
        p.save();p.translate(x+16+k*11,y+163);p.rotate(Math.sin(k*6.725)*.43)
        field(-7,-68+8*Math.cos(k),16,138-k%5*8,['#24496c','#ac3223','#e0a134','#b8756b'][k%4]);p.restore()
      }
    }else if(i===4){
      for(let k=0;k<7;k++){
        field(x+19+k*13,y+23+k*14,169-k*22,212-k*22,k%2?'#112022':'#d4cfc2')
      }
    }else if(i===7){
      // A fish in a blue mount, high in the left-hand case.
      field(x,y,209,261,'#e7e3d3')
      p.fillStyle='#75a6a1';p.beginPath();p.ellipse(x+96,y+122,64,37,.09,0,Math.PI*2);p.fill()
      p.beginPath();p.moveTo(x+146,y+121);p.lineTo(x+188,y+93);p.lineTo(x+186,y+150);p.fill()
      for(let k=0;k<9;k++)field(x+49+k*11,y+122+12*Math.sin(k*.371),12,14,'#ced367')
      dot(x+55,y+110,7,'#263e45')
    }else if(i===5){
      for(let k=0;k<10;k++)dot(x+100+38*Math.sin(k*2),y+110+k*6,29,k%2?'#516742':'#335545')
      for(let k=0;k<5;k++)dot(x+105+67*Math.cos(k*1.26),y+122+46*Math.sin(k*1.26),15,'#d69a76')
    }else{
      field(x+7,y+12,194,237,'#eadbbb')
      for(let k=0;k<8;k++){
        p.save();p.translate(x+104,y+130);p.rotate(k*Math.PI/4)
        field(-19,-85,38,79,i%3?'#886b49':'#537782')
        dot(0,-69,14,'#ecd7b2');p.restore()
      }
      dot(x+104,y+130,30,i%2?'#b6633c':'#40808a')
    }
  }
  field(1347,1430,689,602,'#e9e5dc')
  for(let y=1450;y<2022;y+=27)for(let x=1367;x<2024;x+=38)dot(x,y,4.28,'#342d26')
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const m=new T.MeshStandardMaterial({name:'Republic 92–104 · hand-painted signs and prints',map,side:T.DoubleSide,
    roughness:.62,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.17})
  const panel=(f,rect,x,y,d,b,h,options={})=>{
    const [u,v,B,H]=rect
    const g=new T.PlaneGeometry(b,h,options.crown?48:1,1),{position:a,uv}=g.attributes
    for(let i=0;i<a.count;i++){
      const s=uv.getX(i),t=uv.getY(i)
      if(options.crown)a.setY(i,a.getY(i)+t*options.crown*(1-(2*s-1)**2))
      uv.setXY(i,(u+B*s)/2048,1-(v+H*(1-t))/2048)
    }
    if(options.crown)f.solid(x,y,d+.007,g.clone(),'shopGlass')
    if(options.tilt)g.rotateX(options.tilt)
    if(options.side)g.rotateY(options.side)
    f.solid(x,y,d,g,m)
  }
  maps.set(w,panel)
  return panel
}
function wire(f,pts,r=.012,m=iron,steps=12){
  const path=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
  f.solid(0,0,0,new T.TubeGeometry(path,steps,r,4,false),m)
}
function panel(f,x,y,d,b,h,border,inner){
  f.box(x,y,d,b,h,.048,border)
  f.box(x,y,d+.024,b-.059,h-.059,.048,inner)
}
function print(w,f,x,y,d,b,h,n,frame=dark){
  if(frame)panel(f,x,y,d,b+.056,h+.061,frame,white)
  signs(w)(f,[10+n%6*223,1436+Math.floor(n/6)*276,205,255],x,y,d+.057,b,h)
}
function display(w,f,u,y,s){
  const {box,ball}=f,x=u+s*1.31
  // A solid floor and panelled base below five separate fielded panels.
  box(x,y+1.285,.01,1.427,2.522,.646,spruce)
  box(x,y+1.489,.346,1.382,1.895,.041,0xf7de99)
  box(x,y+1.487,.376,1.304,1.813,.041,'hollywoodLiner')
  box(x,y+1.499,.397,1.102,1.612,.012,0xb4a589)
  signs(w)(f,[1350,1434,682,594],x,y+1.508,.405,1.094,1.6)
  for(let j=0;j<5;j++){
    const a=x+(j-2)*.262
    panel(f,a,y+.333,.425,.208,.193,0x0d261f,sage)
    for(let k=-1;k<=1;k++)box(a+k*.023,y+.333,.478,.008,.144,.017,spruce)
  }
  for(const v of [.136,.521,.561,2.446])box(x,y+v,.391,1.521,.043,.18,sage)
  for(const i of pair)box(x+i*.701,y+1.496,.428,.084,1.859,.108,spruce)
  for(const a of [-.642,.642])box(x+a,y+1.49,.406,.021,1.83,.057,0xfff4ce)
  const add=(dx,v,b,h,n,col)=>print(w,f,x+dx,y+v,.424,b,h,n,col)
  if(s>0){
    add(.31,2.088,.238,.273,1,iron);add(-.01,1.974,.205,.216,0,white)
    add(.34,1.731,.197,.207,2,iron);add(-.327,1.017,.27,.36,4,iron)
    add(.348,1.091,.247,.305,8,0);add(.238,1.004,.291,.24,3,0)
    box(x+.227,y+.845,.462,.594,.026,.211,white)
    // The five-armed red pendant, drops, little bag and a copper hand.
    for(let j=0;j<5;j++){
      const a=j*Math.PI*.4
      box(x-.405-.041*Math.sin(a),y+1.882+.041*Math.cos(a),.471,.028,.118,.021,0x8e4932,a)
    }
    for(const [dx,h,c] of [[-.362,2.054,0x464c42],[-.303,2.113,brass]])
      ball(x+dx,y+h,.478,.039,.059,.018,c)
    box(x-.314,y+1.384,.481,.256,.318,.027,0xa1b99e)
    wire(f,[[x-.361,y+1.515,.508],[x-.314,y+1.463,.508],[x-.267,y+1.515,.508]],.008,white,8)
    for(let j=0;j<4;j++){
      box(x-.02+j*.037,y+1.701,.458,.006,.178+.023*j,.015,brass)
      ball(x-.02+j*.037,y+1.604-.011*j,.467,.017,.026,.02,j%2?0xcc805d:0xb9aa87,5)
    }
    f.column(x+.052,y+.899,.491,.052,.098,.091,brass,9)
    ball(x+.056,y+1.021,.491,.054,.077,.025,0x904328)
    for(let j=0;j<4;j++)box(x+.016+j*.021,y+1.09,.494,.017,.108,.03,0xa85631,.051)
    // Folded cloth hangs clear of the pegboard.
    const cloth=new T.PlaneGeometry(.394,.205,9,7),p=cloth.attributes.position
    for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i)+.086*Math.sin(6*p.getY(i)),
      p.getY(i)+.116*Math.sin(9*p.getX(i)),.021*Math.cos(i%10*1.78))
    cloth.computeVertexNormals();f.solid(x-.327,y+1.588,.514,cloth,0xa2b5bf)
    ball(x+.425,y+1.41,.466,.082,.092,.054,0xe4dcc8)
    box(x+.42,y+1.329,.476,.119,.049,.069,0xe7ddc9)
    for(let i=0;i<9;i++){
      const a=i*.354-.082
      ball(x+.425+.069*Math.cos(a),y+1.434+.061*Math.sin(a),.493,.023,.025,.022,0xece7db,5)
    }
    ball(x+.404,y+1.419,.521,.015,.026,.015,white,5)
  }else{
    add(-.34,2.073,.226,.215,9,0x374a49);add(.034,2.073,.357,.23,7,0x334566)
    add(-.342,1.652,.197,.24,6,0x64482c);add(.012,1.641,.273,.267,8,0x60412e)
    add(.36,1.635,.221,.203,11,0x5d412e)
    add(.361,1.335,.181,.194,10,0x99553b);add(.313,1.027,.238,.271,5,0x373b30)
    for(let j=0;j<4;j++){
      const r=j===2?.153:.075,t=x-.378+j*.157,v=y+(j===2?1.276:1.826-.091*j)
      f.solid(t,v,.481,new T.CircleGeometry(r,16),j%2?0x898255:0xab8055)
      f.solid(t,v,.487,new T.TorusGeometry(r,.009,4,16),brass)
    }
    box(x-.227,y+1.445,.463,.629,.023,.18,white)
    // The two hanging tiles, narrow printed cloth and lower shelf.
    box(x-.124,y+1.012,.462,.663,.021,.168,white)
    for(const i of pair){
      f.column(x-.177+i*.104,y+1.056,.479,.088,.043,.062,i===1?0x457486:brass,10)
      f.column(x-.177+i*.104,y+1.089,.479,.074,.066,.011,white,10)
    }
    for(let i=0;i<11;i++){
      const a=i*.026
      box(x+.44-a*.13,y+2.128-a,.494,.141,.03,.087,
        i<4?0x384664:i<7?0xc0a54b:i<10?0xe4d9bb:0x9f6455,-.25)
    }
    // Green fabric bag and its two handles in front of the tile samples.
    box(x+.336,y+.968,.507,.223,.249,.054,0x245847,.101)
    for(const k of pair)wire(f,[[x+.251,y+1.051,.52],[x+.33,y+1.193,.516+k*.016],[x+.405,y+1.059,.517]],.009,0x254736,7)
    for(const [v,c] of [[-.413,0x8d5039],[-.324,0x425555]]){
      f.column(x+v,y+1.507,.492,.039,.044,.098,c,8)
      f.column(x+v,y+1.571,.492,.021,.038,.035,c,8)
    }
  }
  glass(w,f,x,y+.586,.558,1.358,1.805)
  for(const i of pair)box(x+i*.702,y+1.484,.553,.062,1.917,.055,sage)
  for(const v of [.563,2.418])box(x,y+v,.548,1.483,.068,.091,spruce)
}

// The front windows turn back into the vestibule. Each inner return has
// three recessed timber panels and a narrow glazed display facing the door.
function innerCase(w,f,u,y,s){
  const face={
    solid:(a,h,d,g,m)=>f.solid(u+s*(.602-d),h,.088+s*a,g.rotateY(-s*Math.PI/2),m),
    box:(a,h,d,b,t,z,m)=>f.box(u+s*(.602-d),h,.088+s*a,z,t,b,m)
  }
  const {box}=face
  box(0,y+1.305,-.094,.907,2.426,.171,spruce)
  box(0,y+1.489,-.003,.781,1.828,.031,'hollywoodLiner')
  signs(w)(face,[1354,1436,406,589],0,y+1.512,.015,.551,1.516)
  for(const k of pair){
    box(k*.413,y+1.29,.055,.061,2.424,.132,spruce)
    box(k*.369,y+1.488,.079,.025,1.846,.037,sage)
  }
  box(0,y+.323,.035,.87,.462,.105,spruce)
  for(let k=-1;k<=1;k++)panel(face,.265*k,y+.351,.072,.186,.196,0x0d261f,sage)
  for(const h of [.094,.542,.593,2.386,2.438])box(0,y+h,.076,.861,.042,.091,sage)
  print(w,face,0,y+2.052,.02,.276,.211,s<0?7:8,0xb69469)
  print(w,face,.015,y+1.311,.019,.233,.277,s<0?4:2,iron)
  face.solid(0,y+1.693,.057,new T.CircleGeometry(.148,18),s<0?0xbd9063:0x847350)
  face.solid(0,y+1.693,.063,new T.TorusGeometry(.134,.008,4,16),0xddb791)
  box(0,y+.899,.066,.546,.014,.1,white)
  for(let i=-2;i<=2;i++)box(i*.088,y+.966+(i+2)*.01,.062,.081,.112+(i+2)*.022,.064,
    [0x9a4f3e,0x346763,0xbd9d70,0xe1c993,0xd1c7ac][i+2])
  glass(w,face,0,y+.586,.115,.749,1.804)
  for(const a of [-.33,.377])box(a,y+1.179,.125,.019,.129,.02,brass)
}

// Irregular dark green and ivory marble fragments continue out from the
// display pedestals to the street. Use shared vertices for the grout lines.
function breccia(f,u,y){
  const c=document.createElement('canvas')
  c.width=768;c.height=960
  const ctx=c.getContext('2d')
  let state=913
  const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
  const grid=Array.from({length:35},(_,j)=>Array.from({length:29},(_,i)=>
    [(i-.77+random()*.69)*29,(j-.82+random()*.71)*30]))
  ctx.fillStyle='#aca391';ctx.fillRect(0,0,c.width,c.height)
  ctx.lineWidth=1.45;ctx.strokeStyle='#bfb6a7'
  for(let j=1;j<35;j++)for(let i=1;i<29;i++){
    const pts=[grid[j-1][i-1],grid[j-1][i],grid[j][i],grid[j][i-1]]
    if(random()<.5)pts.push(pts.shift())
    const tiles=random()<.51?[pts.slice(0,3),[pts[2],pts[3],pts[0]]]:[pts]
    for(const shape of tiles){
      const color=['#32453e','#37443c','#273c38','#d3ccc2','#dad3c8','#e1ddd4','#cecabf','#ebe5da','#d7cdc1','#e3dacc']
      ctx.fillStyle=color[Math.floor(random()*color.length)]
      ctx.beginPath();for(const v of shape)ctx.lineTo(...v)
      ctx.closePath();ctx.fill();ctx.stroke()
    }
  }
  for(let i=0;i<6800;i++){
    ctx.fillStyle=i%2?'#231f1818':'#eeeae022'
    ctx.fillRect(random()*768,random()*960,random()*9,1.2)
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  const floor=new T.MeshStandardMaterial({name:'Hollywood · marble mosaic',map,roughness:.44,
    emissive:0xfff1d5,emissiveMap:map,emissiveIntensity:.31})
  // Slight rise behind the threshold clears the sloping terrain mesh.
  const slab=new T.PlaneGeometry(3.958,4.976,1,10).rotateX(-Math.PI/2),p=slab.attributes.position
  for(let j=0;j<p.count;j++)p.setY(j,Math.max(0,-p.getZ(j)+1.853)*.047)
  slab.computeVertexNormals()
  f.solid(u,y+.129,-1.864,slab,floor)
}

// Looking from the door: the old Senglea bar at the back, marble stands
// to the left, plan chest and white display framework to the right.
function interior(w,f,u,y){
  const {box,ball,column}=f
  const walnut=0x69412d,mahogany=0x3b2520,trim=0x4e3125,porcelain=0xdbd7c8
  const walls=new T.MeshStandardMaterial({name:'Hollywood · back cabinets',color:0xd6cdbc,
    emissive:0xeac99c,emissiveIntensity:.205,roughness:.84})
  const light=new T.MeshBasicMaterial({name:'Hollywood · opal lamps',color:0xfff0d0})
  box(u,y+1.583,-4.374,3.959,3.012,.073,walls)
  box(u,y+3.037,-2.193,3.96,.086,4.397,walls)
  box(u,y+2.749,-.018,3.959,.657,.782,spruce)
  for(const s of pair){
    box(u+s*1.951,y+1.535,-2.213,.055,2.998,4.375,walls)
    box(u+s*1.313,y+1.295,-.219,1.352,2.575,.407,spruce)
    box(u+s*1.239,y+1.314,-.442,1.484,2.531,.049,walls)
    innerCase(w,f,u,y,s)
    // Glazed doors opened back into the room.
    const a=u+s*.529
    for(const d of [-.843,-.412])box(a,y+1.282,d,.054,2.378,.064,spruce)
    for(const h of [.148,.523,2.419])box(a,y+h,-.623,.056,.068,.492,spruce)
    box(a,y+.346,-.627,.043,.329,.407,spruce)
    f.solid(a,y+1.476,-.624,new T.PlaneGeometry(.414,1.807).rotateY(-s*Math.PI/2),'shopGlass')
  }
  // A recessed slatted soffit and the dark track with short spotlights.
  for(let i=-7;i<=7;i++)box(u+i*.062,y+2.466,.122,.036,.061,.961,0x32493c)
  for(const d of [-.959,-3.45]){
    box(u,y+2.802,d,3.174,.042,.038,iron)
    for(const [i,r] of [-.247,.075,.028,.152,-.23].entries()){
      const a=u+(i-2)*.654
      box(a,y+2.878,d,.014,.168,.014,iron)
      for(const [h,L,R,m] of [[2.697,.167,.043,0x25211f],[2.615,.008,.036,light]])
        f.solid(a+r*(2.785-h),y+h,d,new T.CylinderGeometry(R,R,L,8).rotateZ(r),m)
    }
  }
  for(const s of pair){
    box(u+s*1.565,y+2.802,-2.211,.038,.042,2.513,iron)
    for(const d of [-.828,-3.63]){
      const a=u+s*1.192
      for(const [r,h,m] of [[.203,2.978,white],[.133,2.947,porcelain],[.071,2.921,dark]])column(a,y+h,d,r,r,.03,m,12)
      ball(a,y+2.851,d,.081,.093,.081,light)
      for(let i=0;i<8;i++){
        const t=i*Math.PI/4
        ball(a+.201*Math.cos(t),y+2.969,d+.201*Math.sin(t),.044,.026,.045,porcelain,5)
      }
      box(u,y+2.978,d,2.393,.033,.037,porcelain)
    }
  }
  breccia(f,u,y)
  // Reused bar. A pale worktop runs across the pair of dark timber
  // panels between fluted uprights. Sliding doors are visible behind it.
  const back=-3.284
  box(u,y+.761,back,2.383,1.113,.542,mahogany)
  box(u,y+1.312,back,2.457,.044,.604,porcelain)
  box(u,y+.397,back+.269,2.384,.203,.057,0x30231f)
  for(const s of pair){
    panel(f,u+s*.561,y+.828,back+.282,.999,.546,0x281b19,trim)
    panel(f,u+s*.561,y+.825,back+.307,.895,.429,mahogany,0x372422)
    box(u+s*.861,y+1.619,-4.283,1.295,2.567,.103,walls)
    for(const t of [-1,0,1])box(u+s*.861+.645*t,y+1.618,-4.221,.011,2.573,.018,0x9d907b)
  }
  for(const h of [1.771,2.091,2.48,2.859])box(u,y+h,-4.262,.418,.027,.151,porcelain)
  for(const [a,h,b,t,col] of [[.023,1.841,.236,.119,0x454445],[-.095,2.197,.111,.179,0xabb6ad],
    [.092,2.197,.138,.18,0x443c2d],[.093,2.605,.161,.213,0xe6dfcd]]){
    box(u+a,y+h,-4.261,b,t,.116,col)
  }
  for(let j=0;j<4;j++)box(u-.164+j*.044,y+2.603,-4.261,.039,.217,.085,[sage,walnut,iron,brass][j])
  for(const a of [-1.118,0,1.118]){
    box(u+a,y+.773,back+.306,.139,1.004,.103,trim)
    for(const k of [-1,0,1])box(u+a+k*.033,y+.776,back+.36,.016,.549,.013,0x241918)
    box(u+a,y+1.232,back+.338,.159,.151,.106,mahogany)
    f.solid(u+a,y+1.233,back+.397,new T.TorusGeometry(.047,.011,4,8),trim)
  }
  for(const s of pair)box(u-.456+s*.094,y+1.354,back+.023,.194,.026,.247,white,s*.079)
  for(const [a,h,tint]of [[-.747,2.256,0x98a245],[-.484,2.419,0xf0d589]]){
    column(u+a,y+(h+2.9)/2,back,.005,.005,2.9-h,dark,5)
    column(u+a,y+h,back,.133,.156,.171,tint,12)
    column(u+a,y+h-.087,back,.134,.134,.012,light,10)
  }

  // The black velvet necklace stands are elevated on a group of unequal
  // plinths. The overlapping tables and the till leave a clear central aisle.
  const spindles=[[-.697,-1.826,1.403,.123,0xb9ac91],[-.403,-1.563,1.178,.109,0xc3b7a3],
    [-.922,-1.458,.934,.11,0xac835d],[-.764,-1.216,1.065,.089,0xd0c2b4],
    [-1.024,-1.854,1.23,.092,0x907e74],[-.583,-2.069,1.131,.106,0xad9281]]
  for(const [j,[a,d,h,r,m]]of spindles.entries()){
    const base=.124-.047*d,A=u+a
    column(A,y+(h+base)*.5,d,r*.69,r,h-base,m,10)
    for(const [v,b]of [[base+.021,1.236],[base+.088,1.101],[h-.087,.866],[h-.041,1.112]])
      column(A,y+v,d,r*b,r*(b+.044),.041,m,10)
    if(j%2===0)column(A,y+h,d,r*1.663,r*1.654,.048,porcelain,14)
    else box(A,y+h,d,.311,.039,.302,porcelain)
    if(j===0||j===5){
      const velvet=0x1c1a1e,scale=j?.805:1
      column(A,y+h+.056,d,.118,.14,.062,trim,10)
      column(A,y+h+.159,d,.119,.081,.194,velvet,10)
      ball(A,y+h+.248,d,.158,.071,.088,velvet)
      column(A,y+h+.301,d,.069,.056,.112,velvet,9)
      ball(A,y+h+.341+.091*scale,d,.078*scale,.119*scale,.081*scale,velvet)
      wire(f,[[A-.086,y+h+.299,d+.045],[A,y+h+.161,d+.104],[A+.092,y+h+.284,d+.036]],.006,brass,9)
      ball(A,y+h+.151,d+.109,.019,.024,.01,brass,6)
    }else if(j===1){
      for(let i=0;i<4;i++)box(A,y+h+.042+i*.037,d,.214,.034,.189,i%2?0xa44538:0xeedbc3)
    }else{
      column(A,y+h+.061,d,.091,.057,.071,j===3?0x374865:0xe2ccae,10)
      column(A,y+h+.1,d,.084,.083,.014,0x9b875c,10)
    }
  }
  const table=u-.449
  for(const s of pair)for(const t of pair)
    box(table+s*.161,y+.451,-1.159+t*.146,.031,.593,.032,trim,s*.095)
  column(table,y+.749,-1.16,.309,.31,.032,0x40736d,23)
  for(let j=-1;j<=1;j++){
    const a=table+j*.153
    column(a,y+.774,-1.069,.065,.063,.016,j===0?0xf1dbb1:0x4468a1,10)
    column(a,y+.784,-1.069,.055,.055,.005,j===0?0x917659:0xbad1ce,10)
    column(a,y+.836,-1.233,.034,.035,.139,j?0x25433b:0x986554,7)
    column(a,y+.924,-1.233,.012,.035,.041,0x2c3833,7)
  }
  // Plan chest with brass cup pulls and a pale runner, prints, bowls and books.
  const chest=u+.988
  box(chest,y+.581,-1.725,1.019,.837,.632,trim)
  for(let i=0;i<8;i++){
    const h=y+.286+i*.091
    box(chest,h,-1.399,.968,.081,.035,i%2?walnut:0x64412f)
    for(const s of pair)ball(chest+s*.26,h,-1.378,.057,.017,.016,brass,6)
  }
  box(chest,y+1.021,-1.725,1.064,.051,.681,walnut)
  box(chest+.085,y+1.053,-1.736,.877,.018,.566,0xd3c3ab)
  for(let i=0;i<3;i++){
    const a=chest-.177+i*.206
    column(a,y+1.103,-1.591,.074,.046,.081,i===1?0x516c77:porcelain,10)
    column(a,y+1.141,-1.591,.062,.063,.009,0x937753,10)
    print(w,f,a,y+1.193,-1.872,.142,.218,i+6,walnut)
  }
  // Small walnut units flank white steel shelves echoed in the old TV case.
  for(const s of pair){
    const side={
      solid:(a,h,d,g,m)=>f.solid(u+s*(1.899-d),h,s*a,g.rotateY(-s*Math.PI/2),m),
      box:(a,h,d,b,t,z,m)=>box(u+s*(1.899-d),h,s*a,z,t,b,m)
    }
    const v=-2.126*s
    side.box(v,y+1.394,0,2.349,2.292,.055,porcelain)
    for(const h of [1.097,1.754,2.399])side.box(v,y+h,.127,2.36,.028,.295,porcelain)
    for(let j=-2;j<=2;j++){
      side.box(v+j*.573,y+1.53,.256,.018,2.316,.018,white)
      print(w,side,v+j*.453,y+1.344,.083,.318,.387,(j+4)*2,walnut)
      print(w,side,v+j*.438,y+2.047,.067,.297,.292,(j+7)%12,iron)
    }
    if(s<0){
      side.box(v,y+.626,.151,1.999,.756,.354,walnut)
      for(let i=0;i<3;i++){
        side.box(v,y+.451+i*.209,.342,1.943,.185,.038,0x785239)
        for(const a of pair)side.box(v+a*.465,y+.461+i*.209,.37,.139,.039,.024,brass)
      }
    }
    const a=u+s*1.485
    for(const t of pair)box(a+t*.318,y+1.517,-3.444,.022,2.31,.031,porcelain)
    for(const h of [.69,1.027,1.464,1.918,2.599]){
      box(a,y+h,-3.567,.679,.028,.265,porcelain)
      if(h>2)continue
      print(w,f,a+.07,y+h+.184,-3.59,.261,.259,h>1?9:11,walnut)
    }
  }
}

function hollywood(w,f){
  const {box}=f,u=42.21,y=f.grade(u),mark=signs(w)
  w.mats.hollywoodLiner??=new T.MeshStandardMaterial({name:'Hollywood · warm case lining',
    color:0xffebbd,emissive:0xffdb92,emissiveIntensity:.79,roughness:.83})
  interior(w,f,u,y)
  for(const s of pair){
    display(w,f,u,y,s)
    box(u+s*2.104,y+1.295,.301,.12,2.526,.601,spruce)
    box(u+s*.524,y+1.295,.554,.12,2.526,.108,spruce)
    box(u+s*.541,y+1.284,.577,.044,2.551,.068,sage)
    box(u+s*2.083,y+1.284,.577,.044,2.551,.074,sage)
    for(let j=-1;j<=1;j++)box(u+s*(.525+.019*j),y+1.303,.618,.011,2.391,.018,sage)
    for(let j=-2;j<=2;j++)box(u+s*(2.09+.014*j),y+1.297,.615,.009,2.347,.014,sage)
    for(const v of [.937,1.452,1.943]){
      box(u+s*.571,y+v,.622,.029,.073,.024,0x102a20)
      f.ball(u+s*.57,y+v,.638,.013,.013,.014,brass,5)
    }
    // The marble sill is level. Its dark plinth widens downhill.
    box(u+s*1.317,y-.051,.294,1.601,.31,.628,0x413e39)
    box(u+s*1.317,y+.128,.318,1.615,.044,.672,0xdcdacf)
  }
  box(u,y+.067,.254,1.073,.091,.707,0xc9c4af)
  box(u,y+2.688,.305,4.359,.416,.604,spruce)
  mark(f,[0,443,2048,103],u,y+2.689,.623,4.131,.242)
  glass(w,f,u,y+2.574,.636,4.119,.235)
  for(const [v,b,h,t,m] of [[2.499,4.389,.051,.65,sage],[2.545,4.381,.046,.681,spruce],
    [2.861,4.417,.042,.671,sage],[2.917,4.455,.087,.691,spruce],[2.993,4.501,.066,.685,sage]]){
    box(u,y+v,t/2,b,h,t,m)
  }
  const crest=new T.Shape()
  crest.moveTo(-2.223,0);crest.lineTo(-2.303,.558)
  crest.quadraticCurveTo(0,1.263,2.303,.558);crest.lineTo(2.223,0);crest.closePath()
  f.solid(u,y+3.005,.137,new T.ExtrudeGeometry(crest,{depth:.457,bevelEnabled:false,curveSegments:23}),spruce)
  mark(f,[0,0,2048,439],u,y+3.293,.604,4.334,.448,{crown:.326})
  // Moulded bead around the old glass. The cap rises above the centre O.
  const bead=[]
  for(let i=-8;i<=8;i++)bead.push([u+i*.277,y+3.558+.329*(1-(i/8)**2),.61])
  wire(f,bead,.037,sage,35)
  wire(f,bead.map(([x,h,z])=>[x,h-.037,z+.014]),.013,0x456758,36)
  wire(f,bead.map(([x,h,z])=>[x,h+.029,z-.046]),.038,0x102c22,36)
  for(const v of [2.456,2.477,2.506,2.916,3.013])
    box(u,y+v,.666,4.326,.014,.024,0x0c281e)
  box(u,y+2.927,.705,4.094,.065,.038,sage)
  for(const s of pair)f.ball(u+s*2.047,y+2.927,.706,.036,.033,.021,sage)
  // Short carved end stops and the stone corner pier visible beyond the sign.
  for(const s of pair){
    for(const v of [2.844,3.028,3.504])box(u+s*(v>3.2?2.251:2.199),y+v,.398,.137,.052,.537,sage)
    f.solid(u+s*2.204,y+2.939,.659,new T.TorusGeometry(.042,.014,5,13),sage)
  }
  const pier=f.L-.405
  box(pier,y+1.937,.06,.773,4.07,.127,stone)
  for(const v of [1.527,1.592,3.932])box(pier,y+v,.119,.796,.059,.189,ivory)
  box(pier,y+3.466,.15,.626,.328,.047,0x9ca5a4)
  mark(f,[4,1980,446,64],pier,y+3.469,.176,.604,.307)
  box(u+2.394,y+2.913,.158,.059,.218,.178,iron)
  box(u+2.394,y+3.037,.351,.034,.034,.447,iron,0,-.374)
  for(const s of pair){
    box(u+s*2.209,y+3.262,.409,.093,.649,.48,spruce,-s*.127)
    box(u+s*2.161,y+2.684,.303,.082,.372,.639,sage)
    box(u+s*2.234,y+2.887,.329,.063,.249,.534,spruce)
  }
  f.solid(u+2.412,y+3.097,.551,new T.CylinderGeometry(.048,.056,.17,10).rotateX(1.872),0xdedddd)
  f.solid(u+2.412,y+3.068,.632,new T.CircleGeometry(.043,12).rotateX(.302),0x222023)
  wire(f,[[u+2.41,y+3.083,.536],[u+2.412,y+3.062,.261],[u+2.45,y+2.864,.205],
    [u+2.437,y+2.721,.175],[u+2.392,y+2.678,.161]],.009,0xe3dccc,11)
  // Follow the crossfall and the downhill gradient under the grate.
  for(let j=-17;j<=17;j++){
    const a=u+j*.0371
    const front=w.ground(...f.at(a,1.057)),back=w.ground(...f.at(a,.728))
    const pitch=-Math.atan2(front-back,.329),h=(front+back)*.5
    box(a,h+.005,.892,.038,.017,.334,0x252826,0,pitch)
    box(a,h+.018,.892,.014,.016,.321,0x625c4f,0,pitch)
  }
  // The pavement easel and bollard are offset from the open entrance.
  const a=u+2.154,z=1.109,g=w.ground(...f.at(a,z))
  for(const s of pair){
    box(a,g+.655,z+s*.198,.643,1.133,.06,spruce,0,-s*.311)
    for(const i of pair)box(a+i*.311,g+.608,z+s*.216,.041,1.288,.068,sage,0,-s*.311)
  }
  box(a,g+.696,z+.221,.536,.849,.045,0x2c2d29,0,-.311)
  for(const i of pair)box(a+i*.257,g+.695,z+.243,.028,.859,.033,brass,0,-.311)
  mark(f,[3,1219,674,196],a,g+.65,z+.266,.482,.436,{tilt:-.311})
  box(a,g+1.189,z,.697,.049,.132,0x80633f)
  const q=a+.45,post=z+.441,base=w.ground(...f.at(q,post))
  f.column(q,base+.312,post,.046,.077,.624,iron,9)
  for(const v of [.136,.514,.616])f.column(q,base+v,post,.089,.086,.039,iron,9)
  f.ball(q,base+.679,post,.086,.088,.086,iron,8)
  // Brass safety chain from easel to bollard. It stays inside the existing
  // two footprints and the narrow space between them.
  const line=new T.CatmullRomCurve3([new T.Vector3(a-.302,g+.283,z+.343),
    new T.Vector3(a+.167,g+.188,z+.441),new T.Vector3(q-.074,base+.225,post+.058),
    new T.Vector3(q+.048,base+.241,post+.072),new T.Vector3(q+.084,base+.242,post-.038),
    new T.Vector3(q-.051,base+.23,post-.068),new T.Vector3(a+.312,g+.247,z-.313)])
  const ring=new T.TorusGeometry(.014,.0028,3,7).scale(1.41,.81,1)
  for(let j=0,n=Math.ceil(line.getLength()/.029);j<n;j++){
    const v=line.getPointAt(j/n),t=line.getTangentAt(j/n)
    const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(1,0,0),t)
    f.solid(v.x,v.y,v.z,ring.clone().rotateX(j%2?1.28:-.13).applyQuaternion(q),brass)
  }
  w.block(...f.at(a,z+.021),.694,.863,f.yaw)
  w.block(...f.at(q,post),.178,.178,f.yaw)
}

export function nicholasShops(w,f,bays){
  hollywood(w,f)
  w.block(...f.at(42.21,.236),4.371,.758,f.yaw)
  bazaar(w,f)
  upperPair(w,f,bays)
}
export function hospitalShops(w,f,bays){
  oldHospital(w,f,bays)
}

function bazaar(w,f){
  const {box}=f,u=35.341,y=f.grade(u),black=0x29292b,grey=0x404043,sign=signs(w)
  box(u,y+1.414,.144,4.057,2.934,.258,black)
  const timber=[0x474748,0x424143,0x3d3c40,0x434346]
  for(let j=0;j<10;j++){
    const x=u+(j-4.5)*.391
    box(x,y+1.695,.287,.382,2.148,.073,timber[j%4])
    for(let k=0;k<3;k++)box(x-.126+.114*k,y+1.773+.19*Math.sin(9*j+k),.328,.008,.81+.46*Math.cos(k+j),.009,0x505053)
    for(const v of [.664,1.363])box(x,y+v,.363,.067,.141,.035,black)
  }
  for(let j=0;j<8;j++)panel(f,u+(j-3.5)*.481,y+.371,.284,.412,.328,0x17171a,grey)
  for(const h of [.083,.589,.647,1.336,2.789,2.837])
    box(u,y+h,.31,4.071,h===1.336?.042:.058,.149,h===1.336?black:0x363538)
  for(const s of pair)for(const x of [.429,1.969])box(u+s*x,y+1.42,.331,.067,2.776,.098,0x343338)
  box(u+.029,y+2.114,.367,.823,.053,.059,0x454344)
  f.solid(u-.335,y+2.068,.406,new T.TorusGeometry(.033,.008,5,9),0x806f54)
  box(u-.318,y+2.029,.414,.069,.06,.028,0xacaba6,.293)
  box(u,y+3.254,.20,4.142,.854,.357,black)
  sign(f,[0,571,2048,275],u,y+3.249,.384,2.484,.613)
  for(const s of pair){
    const x=u+s*1.649
    sign(f,[s<0?0:349,855,348,344],x,y+3.251,.386,.694,.656)
    for(const i of pair)box(x+i*.379,y+3.245,.364,.084,.714,.114,0x29282a)
    box(u+s*2.041,y+3.248,.225,.079,.87,.388,black,-.093*s)
  }
  for(const v of [2.893,2.937,3.597,3.646,3.687])box(u,y+v,.259,4.211,.044,.386,black)
  box(u,y+3.618,.489,.236,.111,.123,0x817f72)
  f.ball(u,y+3.609,.554,.113,.042,.031,0xe4ddbf)
  glass(w,f,u,y+2.949,.413,3.975,.609)
  const g=f.grade(u)
  box(u,g+.019,.573,1.272,.025,.327,iron)
  for(let j=-15;j<=15;j++)box(u+j*.039,g+.034,.567,.017,.013,.311,0x696456)
  w.block(...f.at(u,.181),4.136,.453,f.yaw)
}
function trim(f,x,y,b,d=.186){
  for(const [v,h,t,c] of [[0,.168,.022,stone],[.115,.066,.091,ivory],[.184,.072,.162,stone]])
    f.box(x,y+v,d/2,b+t,h,d+t,c)
}
function doorway(w,f,x,y){
  const {box}=f
  box(x,y+1.505,.055,1.537,3.136,.092,ivory)
  box(x,y+1.482,.108,1.301,2.926,.078,dark)
  for(const s of pair){
    const u=x+s*.303
    box(u,y+1.241,.16,.599,2.435,.065,0xd5d9d5)
    for(const [v,h] of [[.391,.478],[1.514,1.469]])panel(f,u,y+v,.21,.484,h,0xbcbdb6,0xe6e3d5)
    box(x+s*.694,y+1.492,.146,.084,2.974,.116,stone)
    f.solid(u,y+1.287,.278,new T.TorusGeometry(.059,.011,5,10).scale(1,1.48,1),iron)
    f.ball(u,y+1.354,.287,.03,.049,.038,iron,6)
    box(u,y+1.53,.263,.136,.059,.019,s>0?brass:0xd4d3c7)
  }
  for(let i=0;i<6;i++)f.solid(x+(i-2.5)*.202,y+2.68,.164,new T.TorusGeometry(.092,.01,4,14).scale(1,2.31,1),iron)
  for(const v of [2.454,2.962,3.024])box(x,y+v,.134,1.455,.063,.142,v<2.5?white:ivory)
  box(x,y+.057,.197,1.517,.12,.437,ivory)
  signs(w)(f,[1721,878,311,154],x+.803,y+2.152,.212,.177,.098)
}
function pane(w,f,x,y,b,h,open=false,ornate=false,blue=false){
  const {box}=f,map=sheet(w,f)
  box(x,y+h/2,.065,b+.246,h+.277,.084,stone)
  box(x,y+h/2,.121,b+.071,h+.055,.054,0x37342f)
  map('hr-houses',panes[1],x,y,.156,b,h,{gain:1.24})
  for(const s of pair){
    const u=x+s*b*(open?.75:.243)
    box(u,y+h*.5,.207,b*.495,h,.077,blue?0x8298b4:0xcac6b9)
    for(const k of [.25,.75])map('hr-houses',slats,u,y+h*(k-.221),.25,b*.391,h*.437,{gain:blue?[.634,1.12,2.571]:[1.316,1.845,2.719],sx:2,sy:2})
    for(let j=0;j<27;j++)box(u,y+h*(j+.5)/27,.26,b*.408,.022,.026,blue?0xb2c5df:0xd7d7d0,0,.28)
    box(u,y+h*.5,.26,b*.495,.061,.052,blue?0xb3c9df:white)
    box(x+s*(b*.5+.073),y+h/2,.139,.102,h+.151,.138,ivory)
  }
  box(x,y+h/2,.215,.051,h,.064,white)
  box(x,y+.021,.215,b+.229,.076,.194,ivory)
  box(x,y+h+.093,.151,b+.35,.114,.186,stone)
  if(!ornate)return
  trim(f,x,y+h+.492,b+.422,.329)
  for(const s of pair){
    const u=x+s*(b/2+.187)
    box(u,y+h+.192,.186,.13,.452,.203,stone)
    f.solid(u,y+h+.303,.296,new T.TorusGeometry(.079,.018,4,10),ivory)
    f.ball(u,y+h+.303,.301,.029,.031,.027,ivory,5)
  }
  for(let j=-5;j<=5;j++){
    const u=x+j*b*.085,v=y+h+.264+.039*Math.cos(j*2.089)
    for(const s of pair)box(u+.031*s,v,.241,.035,.083,.064,ivory,s*.742)
    f.ball(u,v+.051,.251,.026,.028,.034,stone,5)
  }
  box(x,y-.209,.078,b+.32,.45,.11,stone)
  panel(f,x,y-.21,.127,b+.068,.247,0xaa9269,0xc6ae84)
  for(const dx of [-.322,0,.322])box(x+dx,y-.023,.284,.027,.343,.019,iron,.076)
}
function bowed(f,x,y,b,m=iron){
  const {box}=f,r=b/2,depth=t=>.366+.292*(1-t*t)
  const curve=new T.Shape()
  curve.moveTo(-r,-.046);curve.lineTo(-r,-.366);curve.quadraticCurveTo(0,-.95,r,-.366)
  curve.lineTo(r,-.046);curve.closePath()
  f.solid(x,y-.138,0,new T.ExtrudeGeometry(curve,{depth:.14,curveSegments:9,bevelEnabled:false}).rotateX(-Math.PI/2),stone)
  box(x,y-.282,.215,.259,.352,.412,stone,0,-.221)
  for(const v of [.058,.884,.974]){
    const pts=[]
    for(let i=-5;i<=5;i++)pts.push([x+r*i/5,y+v,depth(i/5)])
    wire(f,pts,v>.9?.024:.016,m,17)
    for(const a of pair)box(x+r*a,y+v,.227,.032,.032,.287,m)
  }
  for(let i=-5;i<=5;i++){
    const u=x+r*i/5,v=depth(i/5)
    box(u,y+.511,v,.023,.933,.024,m)
    if(i===5)break
    for(const t of [.119,.823]){
      const a=(i+.5)/5
      f.solid(x+r*a,y+t,depth(a),new T.TorusGeometry(.051,.009,3,8).rotateY(Math.atan(.572*a/r)),m)
    }
  }
}
const knee=new T.Shape()
knee.moveTo(0,0);knee.lineTo(.92,0);knee.lineTo(.92,-.232);knee.lineTo(.787,-.232)
knee.bezierCurveTo(.483,-.233,.587,-.774,0,-.778);knee.closePath()
const consoleStone=new T.ExtrudeGeometry(knee,{depth:.219,bevelEnabled:false,curveSegments:4})
  .rotateY(-Math.PI/2).translate(.1095,0,0)
function gallery(w,f,x,y,b,h,n,c,d=.87,mode='plain',open=-1){
  const {box}=f,base=h*.327,line=h*.793,pitch=(b-.094)/n,map=sheet(w,f)
  const clean=mode==='white'
  box(x,y+h*.5,d*.494,b-.04,h-.044,d*.956,c)
  for(const s of pair){
    const u=x+s*b/2
    map('hr-houses',panes[clean?0:1],u,y+base,.51*d,d-.081,h-base-.08,{side:s,gain:clean?1.326:.951})
    box(u,y+h/2,.057,.066,h,.083,c)
    box(u,y+h/2,d-.01,.063,h,.071,c)
    box(u,y+base/2,.504*d,.043,base-.209,d-.19,clean?white:c)
    for(const t of [base,line])box(u,y+t,d/2,.054,.039,d,c)
  }
  for(let j=0;j<n;j++){
    const u=x+(j+.5-n/2)*pitch,v=line-base-.077,bare=mode==='worn'&&[1,2].includes(j)
    const shade=clean?(n===5?[1.39,1.31,1.306]:[1.52,.923,.396]):[1.007,.958,.901]
    map('hr-houses',panes[clean?0:1],u,y+line+.024,d,pitch-.073,h-line-.113,{gain:shade})
    if(j===open||bare||mode==='ochre'&&j===0){
      box(u,y+(line+base)*.5,d,pitch-.072,v,.034,0x171818)
      if(bare)box(u,y+(j===1?base+v*.29:line-v*.29),d+.023,pitch-.099,v*.54,.024,0x817e71)
      else{
        const a=mode==='ochre'?-.399:-.562,g=-Math.sin(a)*v,m=Math.cos(a)*v
        for(const s of pair)box(u+s*(pitch/2-.039),y+line-m/2,d+g/2,.039,v,.042,c,0,a)
        box(u,y+line-m,d+g,pitch-.037,.039,.056,c)
        box(u,y+line-m/2,d+g/2,pitch-.106,v-.023,.016,'glass',0,a)
      }
    }else map('hr-houses',panes[clean&&j!==2?0:j%2],u,y+base+.035,d,pitch-.057,v,
      {gain:clean&&j===2&&n===5?[.66,.93,1.55]:shade,mirror:j%2===0})
    if(j)box(u-pitch/2,y+(h+base)*.5,d+.029,.074,h-base,.073,c)
    if(clean)box(u-pitch/2+.089,y+base+.26,d+.067,.012,.221,.017,0x777974)
  }
  const count=clean?(n===5?3:1):n
  for(let j=0;j<count;j++){
    const B=clean&&count===3?(j===1?3*pitch:pitch):(b-.093)/count
    const u=clean&&count===3?x+(j-1)*pitch*2:x+(j+.5-count*.5)*B
    if(clean)panel(f,u,y+base*.5,d-.003,B-.119,base-.27,0xb5b0a4,c)
    else if(mode==='worn'){
      // Four sun-faded planked sections beneath the broken sashes.
      box(u,y+base*.5,d-.018,B-.026,base-.117,.066,0xb18c63)
      for(let k=0;k<3;k++)box(u,y+base*(.237+.253*k),d+.017,B-.082,base*.243,.019,
        [0xc6a176,0xbc9467,0xcca77e,0xb18c62][(k+j)%4])
      for(const s of pair){
        box(u+s*(B/2-.028),y+base*.5,d+.034,.042,base-.083,.049,0x917052)
        for(const v of [.118,base-.14])box(u+s*(B/2-.068),y+v,d+.039,.063,.048,.031,0x785b41)
      }
    }else{
      // Painted timber aprons, with their own rails and raised central field.
      const groove=mode==='shop'?0x827d72:mode==='stack'?0x9b845f:0x9f8368
      box(u,y+base*.5,d-.008,B-.022,base-.106,.052,c)
      panel(f,u,y+base*.5,d+.012,B-.126,base-.251,groove,c)
      for(const s of pair)box(u,y+base*.5+s*(base-.33)/2,d+.052,B-.212,.026,.032,c)
    }
  }
  glass(w,f,x,y+base+.022,d+.012,b-.088,h-base-.119)
  for(const [v,t,p,m] of [[-.177,.146,.112,stone],[-.083,.046,.186,ivory],[.008,.106,.121,c],
    [base-.043,.083,.127,c],[base+.042,.054,.088,c],[line,.055,.078,c],[h-.058,.103,.126,c],[h+.018,.051,.184,c]]){
    box(x,y+v,d*.499,b+p,t,d+p,m)
  }
  // The grocery name occupies the full lintel. The two short outer
  // supports sit above it, leaving every letter visible across the road.
  const grocery=mode==='shop',special=mode==='ochre',support=special||grocery?0:mode==='stack'?4:b>2.024?3:2
  if(special){
    // Two sashes run to the same stay on the ochre gallery in VAL 1476.
    box(x-pitch*.5,y+line-(line-base-.077)*.922,d+.46,b*.865,.026,.029,iron)
    for(const i of [-1,0])box(x+pitch*i,y+base+.209,d+.24,.023,.024,.487,iron,0,-.247)
    for(const [v,B,D,t] of [[-.199,2.197,.882,.136],[-.314,1.957,.731,.112],[-.405,1.697,.54,.158],[-.533,1.473,.36,.144]]){
      box(x,y+v,D*.5,B,t,D,0x916748)
    }
    for(const s of pair)box(x+s*.84,y-.535,.149,.141,.528,.238,0xa07451,s*.306)
  }
  if(grocery)for(const s of pair){
    // Slab-sided limestone ends extend back over the thinner entrance.
    const profile=new T.Shape()
    profile.moveTo(0,0);profile.lineTo(.84,0);profile.lineTo(.84,-.315)
    profile.lineTo(.497,-.598);profile.lineTo(.027,-.598);profile.closePath()
    const corbel=new T.ExtrudeGeometry(profile,{depth:.269,bevelEnabled:false})
    corbel.rotateY(-Math.PI/2).translate(.134,0,0)
    f.solid(x+s*(b/2-.12),y-.208,.018,corbel,0xaca99f)
  }
  for(let i=0;i<support;i++)f.solid(x+(i/(support-1)-.5)*(b-(grocery?.228:.386)),y-.224,.031,
    consoleStone.clone().scale(1,grocery?.433:mode==='stack'?.651:.874,d/.919),stone)
  const nSeg=Math.ceil(b/.143)*5
  const g=new T.PlaneGeometry(b+.443,1,nSeg,1),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setXYZ(i,p.getX(i),.102*p.getY(i)+.021*Math.sin(1.257*(i%(nSeg+1))),d/2-(d+.368)*p.getY(i))
  g.computeVertexNormals();f.solid(x,y+h+.131,0,g,clean?0x813f32:0x6b5844)
}
function upperPair(w,f,bays){
  const {box}=f,y=f.grade(38.873),u=38.746,low=y+4.352,high=y+8.829
  // The orange limewash fades around the gallery and beneath the eaves.
  // Only the upper storeys are overlaid, leaving the cut shop entrance clear.
  const extent=f.L-33.079,top=bays[9].roof-.342
  const cover=new T.PlaneGeometry(extent,top-low+.41,36,27),xyz=cover.attributes.position,col=[]
  const wash=w.mats.stone.clone();wash.vertexColors=true;wash.name='Due Balli · upper limewash'
  for(let j=0;j<xyz.count;j++){
    const x=xyz.getX(j),v=xyz.getY(j)
    const weather=.935+.123*Math.sin(.581*x+.291*v)+.051*Math.sin(j*83.595)
    const soot=.33*Math.exp(-((v-4.65)**2)/.217)+.169*Math.exp(-((v+.172)**2)/.044)
    const streak=.129*Math.cos(11*x+Math.cos(v)*.092)**10
    const k=weather-soot-streak
    col.push(k*1.121,k*.904,k*.695)
  }
  cover.setAttribute('color',new T.Float32BufferAttribute(col,3))
  f.solid(33.079+extent/2,(top+low-.41)/2,.022,cover,wash)
  // The slight change in stone colour follows the St Nicholas corner strip.
  for(const [a,b,h,v] of [[33.12,45.32,.196,low-.323],[33.12,45.32,.168,high-.231],
    [33.12,45.32,.122,bays[9].roof-1.15]]){
    box((a+b)/2,v,.091,b-a,h,.188,stone);box((a+b)/2,v+.098,.144,b-a,.043,.144,ivory)
  }
  doorway(w,f,u,y)
  gallery(w,f,u,low,2.806,3.022,4,0xd1d2c9,.858,'white',2)
  gallery(w,f,u,high,3.59,2.933,5,0xe1e2db,.993,'white')
  for(const a of [35.311,42.21]){
    const open=a<37
    pane(w,f,a,low+.074,1.148,2.643,open,false,!open)
    bowed(f,a,low,1.557)
    pane(w,f,a,high+.046,1.273,2.732,false,true)
    if(!open){
      // The only part of the pot that clears the sign in the 2025 view
      // is a sliver of its rim and the stiff tips of the succulent.
      f.column(a,low+.079,.463,.102,.064,.149,0x985b41,10)
      f.column(a,low+.15,.463,.112,.11,.033,0xb07856,10)
      for(let j=-3;j<=3;j++){
        const leaf=new T.ConeGeometry(.024,.218-.012*Math.abs(j),5)
        leaf.translate(0,.082,0).rotateZ(j*.373).rotateX(.156*Math.cos(j*3.73))
        f.solid(a,low+.164,.46+.02*Math.cos(j*2.18),leaf,j%2?0x798d43:0x425d33)
      }
    }
    if(open){
      const cloth=new T.PlaneGeometry(.756,.591,11,4),p=cloth.attributes.position
      for(let i=0;i<p.count;i++)p.setZ(i,.026*Math.sin((i%12)*1.396)-p.getY(i)*.025)
      cloth.computeVertexNormals();f.solid(a-.071,low+.413,.463,cloth,0x7f282c)
    }
  }
  wire(f,[[33.08,high-.262,.182],[36.43,high-.335,.196],[36.93,high-.727,.197],
    [36.989,high-1.294,.174],[38.473,high-1.355,.167]],.022,iron,21)
  wire(f,[[35.245,high-1.116,.181],[35.914,high-1.283,.172],[37.015,high-1.186,.171]],.009)
}

// Looking uphill from the red arched shutter at Old Hospital Street (VAL
// 1476). The term "bar" below refers to the little surviving enamel plate.
function arch(f,x,y,b,h,colour,rise,grille=false){
  const {box}=f,r=b/2
  const opening=new T.Shape()
  opening.moveTo(-r,0);opening.lineTo(-r,h);opening.absellipse(0,h,r,rise,Math.PI,0,true)
  opening.lineTo(r,0);opening.closePath()
  f.solid(x,y,.115,new T.ExtrudeGeometry(opening,{depth:.071,curveSegments:9,bevelEnabled:false}),colour)
  const rim=new T.Shape()
  rim.moveTo(-r-.128,0);rim.lineTo(-r-.128,h);rim.absellipse(0,h,r+.128,rise+.137,Math.PI,0,true)
  rim.lineTo(r+.128,0);rim.lineTo(r,0);rim.lineTo(r,h)
  rim.absellipse(0,h,r,rise,0,Math.PI,false);rim.lineTo(-r,0);rim.closePath()
  f.solid(x,y,.071,new T.ExtrudeGeometry(rim,{depth:.173,curveSegments:8,bevelEnabled:false}),stone)
  box(x,y+(h+rise)/2,.201,.029,h+rise,.027,0x38231e)
  for(const s of pair)f.ball(x+s*.081,y+1.053,.224,.031,.042,.044,brass,5)
  if(grille){
    f.solid(x,y+h,.196,new T.CircleGeometry(r,14,0,Math.PI).scale(1,rise/r,1),0x191a1a)
    box(x,y+h,.211,b+.092,.076,.081,colour)
    for(let i=1;i<8;i++){
      const t=i*Math.PI/8,u=r*Math.cos(t),v=rise*Math.sin(t)
      box(x+u/2,y+h+v/2,.215,.017,Math.hypot(u,v),.019,iron,-Math.atan2(u,v))
    }
    for(const s of pair)panel(f,x+b*s*.243,y+1.118,.212,b*.408,1.844,0x493226,colour)
  }
  box(x,y+.042,.164,b+.337,.106,.37,ivory)
}
function fan(f,x,y){
  const {box}=f
  box(x,y,.328,.957,.643,.557,0xbeb29c)
  box(x,y-.29,.611,.955,.054,.046,0x876342)
  f.solid(x-.12,y,.623,new T.CircleGeometry(.246,13),0x211f1c)
  for(let i=0;i<4;i++)f.solid(x-.12,y,.638,new T.TorusGeometry(.061+i*.058,.006,3,18),0x615847)
  for(let i=0;i<7;i++)box(x-.12,y,.644,.013,.469,.018,0x60594a,i*Math.PI/7)
  for(const s of pair)box(x+s*.322,y-.351,.337,.041,.078,.644,iron)
  for(let i=0;i<6;i++)box(x+.339,y+.112-.037*i,.613,.109,.015,.027,0x847b69)
  wire(f,[[x+.4,y-.303,.514],[x+.651,y-.563,.252],[x+.995,y-.41,.232]],.019,iron,7)
}
function through(f,x,y,b,h,colour=0x82796c){
  const {box}=f
  box(x,y+h*.5,.091,b+.18,h+.14,.094,old)
  box(x,y+h*.5,.142,b,h,.061,0x303538)
  for(const t of [-.485,0,.485])box(x+t*b,y+h*.5,.182,.047,h,.053,colour)
  for(const v of [0,.503,.982])box(x,y+h*v,.196,b,.046,.043,colour)
  box(x,y-.066,.128,b+.304,.136,.269,stone)
}
// VAL 1476 stops at the top of the open doors. The produce and fittings
// behind the threshold are an interpretation of a small greengrocer.
function produceTray(f,x,y,d,b,kind,seed){
  const {box,ball}=f
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/4294967296
  const woods=[0xa06d42,0xb88254,0xce9a66,0xb28856]
  const paint=woods[kind%4]
  box(x,y+.018,d,b,.044,.346,0x69452d)
  box(x,y+.049,d,b-.045,.026,.249,0x8c6940,0,kind===2?.108:.198)
  for(const s of pair){
    for(const t of [.057,.126]){
      box(x,y+t,d+s*.165,b,.052,.023,paint)
      box(x+s*(b/2-.019),y+t,d,.027,.052,.317,woods[(kind+2)%4])
    }
    for(const q of pair){
      box(x+s*(b/2-.036),y+.097,d+q*.139,.043,.194,.037,0x815430)
      box(x+s*(b/2-.05),y+.123,d+q*.182,.014,.014,.007,0x504235)
    }
  }
  const hues=[[0xab3822,0xbe4b29,0x9f2a1a,0xc66134],[0xe2a634,0xd98a24,0xcf962c,0xb49731],
    [0x728545,0x879042,0x788e50,0x97a457],[0x513448,0x512c3c,0x443142,0x553850],
    [0xb76020,0xc87425,0xdb8228,0xc75320]]
  const cabbage=kind===2,long=kind===3
  const n=Math.floor((b-.035)/(cabbage?.156:long?.114:.096))
  // Fruit touches both the bottom of the crate and its neighbours. A second
  // partial layer is offset into the spaces between the lower ones.
  const rows=cabbage?2:3
  for(let j=0;j<rows+1;j++)for(let i=0;i<n;i++){
    const top=j===rows
    if(top&&(cabbage||i===n-1||random()<.23))continue
    const a=x+((i+(top?.98:.5))/n-.5)*(b-.061)+(random()-.5)*.016
    const z=d+(top?.049:(j/(rows-1)-.5)*.204)+(random()-.5)*.021
    const r=(cabbage?.079:.048)*(.922+random()*.201),h=long?r*1.677:kind===1?r*1.192:r*.973
    const v=y+.042+h+.025*(rows-j-1)+(top?.114:0)
    const m=hues[kind][Math.floor(random()*4)]
    ball(a,v,z,r,h,r*.91,m,6)
    if(cabbage){
      for(const t of pair)box(a+t*r*.704,v+.013,z+.016,.019,r*1.414,.095,0x526a36,-t*.401)
      ball(a-.019,v+.039,z+.035,r*.753,r*.558,r*.621,0x98a852,5)
    }else if(long||top||j===0){
      box(a,v+h*.964,z,.016,.031,.015,0x59612a,.26-random()*.542)
      box(a+.009,v+h*.904,z,.049,.009,.026,0x697938,.514-random())
    }
  }
  if(kind===0||kind===2||kind===4){
    box(x-b*.238,y+.156,d+.187,.012,.204,.014,0x785331)
    box(x-b*.238,y+.239,d+.194,.118,.072,.009,0xf5e3b9,.052)
    for(let j=0;j<4;j++)box(x-b*.238+(j-1.5)*.015,y+.238,d+.201,.007,.018+.007*(j%3),.006,0x4e4331,j%2?.193:-.121)
  }
}
function groceryInterior(w,f,y){
  const {centre:u,width:b,depth:D,height:h}=greengrocer,{box}=f
  const wall=new T.MeshStandardMaterial({name:'PickQuick · warm plaster',color:0xd6c5a4,
    emissive:0xffdfab,emissiveIntensity:.267,roughness:.893})
  const enamel=new T.MeshStandardMaterial({name:'PickQuick · glazed tiles',color:0xa9beb0,
    emissive:0xafdbbc,emissiveIntensity:.167,roughness:.548})
  const lamp=new T.MeshBasicMaterial({name:'PickQuick · counter lights',color:0xffedc5})
  box(u,y+.076,-D/2,b,.153,D,0xbca98d)
  for(let i=0;i<6;i++)for(let j=0;j<8;j++)
    box(u+(i-2.5)*b/6,y+.157,-D*(j+.5)/8,b/6-.006,.015,D/8-.006,(i+j)%2?0x968271:0xcdbb9d)
  for(const s of pair){
    const a=u+s*(b/2-.018)
    box(a,y+h/2,-D/2,.036,h,D,wall)
    box(a-s*.022,y+.58,-D/2,.029,.852,D,enamel)
    box(a-s*.047,y+1.039,-D/2,.063,.042,D,0x4e665a)
    box(a-s*.022,y+h-.116,-D/2,.083,.167,D,0xac9672)
  }
  box(u,y+h/2,-D+.023,b,h,.046,wall)
  box(u,y+h-.039,-D/2,b,.075,D,0xae9d81)
  for(const z of [-.425,-1.985]){
    box(u,y+h-.128,z,1.316,.091,.19,0x655e4b)
    box(u,y+h-.177,z,1.234,.045,.143,lamp)
    for(const s of pair)box(u+s*.624,y+h-.136,z,.043,.094,.197,0x837c67)
  }
  // A stepped frame bears two low front trays and a deeper pair behind.
  // Leave the passage on the right open to the tiled floor and back counter.
  const a=u-.416
  for(const t of pair){
    for(const [z,high] of [[.191,.576],[-.147,.576],[-.235,.977],[-.645,.977]]){
      box(a+t*.463,y+(high+.159)/2,z,.049,high-.159,.053,0x5f4933)
    }
    box(a+t*.465,y+.511,-.217,.059,.057,.789,0x98734d)
    box(a+t*.465,y+.703,-.428,.053,.468,.458,0x755135)
  }
  for(const [v,z] of [[.295,.154],[.46,.154],[.823,-.216]]){
    box(a,y+v,z,.888,.066,.041,0xa27a4f)
  }
  for(const [v,z] of [[.58,.031],[.969,-.419]]){
    box(a,y+v,z,1.04,.067,.448,0x805b3a)
    box(a,y+v-.056,z+.19,1.003,.081,.067,0xa48659)
  }
  produceTray(f,a-.244,y+.613,.041,.464,0,361)
  produceTray(f,a+.238,y+.613,.038,.463,1,116)
  produceTray(f,a-.193,y+1.002,-.407,.563,2,718)
  produceTray(f,a+.308,y+1.002,-.403,.383,3,179)
  // A low narrow bin on the opposite reveal gives the stalls distinct depths.
  const r=u+.735
  box(r,y+.418,-.61,.418,.507,.446,0x5f694e)
  for(let j=0;j<4;j++)box(r,y+.239+j*.122,-.378,.441,.061,.035,0x95926d)
  box(r,y+.696,-.602,.46,.055,.473,0x8d6848)
  produceTray(f,r,y+.724,-.589,.435,4,166)
  // Rear counter, metal weighing pan, cream enamel scale with a dial.
  box(u,y+.563,-2.318,b-.121,.792,.654,0x618071)
  for(let i=-2;i<=2;i++)panel(f,u+i*.354,y+.567,-1.982,.313,.614,0x3f5d50,0x789083)
  box(u,y+.983,-2.289,b-.085,.082,.735,0xb88e61)
  box(u,y+1.029,-2.289,b-.066,.019,.742,0xc9c5ab)
  const scale=u+.289
  box(scale,y+1.079,-2.157,.418,.087,.284,0x575b58)
  box(scale,y+1.249,-2.152,.253,.296,.211,0xa9aa83)
  f.solid(scale,y+1.272,-2.022,new T.CircleGeometry(.155,18),0xeee5c9)
  f.solid(scale,y+1.272,-2.016,new T.TorusGeometry(.16,.014,4,19),iron)
  for(let j=-4;j<=4;j++)box(scale+.121*Math.sin(j*.543),y+1.272+.121*Math.cos(j*.543),-2.013,.009,.023,.006,dark,-j*.543)
  box(scale-.021,y+1.313,-2.009,.013,.117,.009,0xa24a32,.491)
  f.column(scale,y+1.468,-2.158,.245,.144,.076,0x999a8e,12)
  f.column(scale,y+1.51,-2.158,.244,.245,.011,0x6c6c60,12)
  // Wood shelves and packed preserves at the back and down the left wall.
  for(const [j,v] of [1.494,1.909,2.312].entries()){
    box(u,y+v,-2.561,1.799,.057,.252,0x886343)
    for(let i=0;i<10-j;i++){
      const x=u-.785+i*.164+.02*Math.sin(2.4*i+j),hh=.129+((i+3*j)%4)*.027
      f.column(x,y+v+.027+hh/2,-2.542,.048,.053,hh,[0x915035,0x5e6d41,0xa5793a,0x644a34][(i*j+j+i)%4],7)
      f.column(x,y+v+.033+hh,-2.542,.051,.051,.022,0xb6a274,7)
      box(x,y+v+.039+hh*.456,-2.489,.079,.064,.008,i%3?0xdbc59e:0xe4d8b9)
    }
  }
  for(const s of pair)box(u+s*.828,y+1.935,-2.612,.044,1.317,.06,0x665742)
  for(let j=0;j<3;j++){
    const v=y+1.205+j*.365
    box(u-.824,v,-1.391,.212,.045,1.309,0x916841)
    for(let i=0;i<6;i++){
      const h=.157+(i+j)%3*.024
      box(u-.85,v+h*.5+.023,-.892-i*.193,.125,h,.141,[0x8f6d40,0x8e5442,0x82734e,0xd5ba87][(i+j)%4])
      box(u-.784,v+.106,-.892-i*.193,.012,.059,.098,0xd6c69a)
    }
  }
}
function pickQuick(w,f){
  const {box}=f,u=greengrocer.centre,y=f.grade(u)
  groceryInterior(w,f,y)
  // Two boxed leaves at each side, black stiles around honey-coloured slats.
  for(const s of pair){
    const x=u+s*1.427
    box(x,y+1.412,.225,.609,2.802,.194,iron)
    for(const a of [.634,2.019]){
      box(x,y+a,.325,.498,1.163,.031,0x966130)
      for(let j=-3;j<=3;j++)box(x+j*.063,y+a,.347,.047,1.109,.018,j%2?0xaf7341:0xa36a35)
    }
    box(x,y+1.283,.329,.621,.076,.043,0x24251e)
    // The smaller opening is shaded in the photograph.
    box(u+s*1.047,y+1.462,.185,.13,2.77,.107,0x1c221f)
    box(u+s*1.717,y+1.496,.172,.047,2.842,.221,0x272829)
    for(const dy of [.505,2.164])box(u+s*1.655,y+dy,.356,.151,.051,.023,0x685539)
  }
  box(u,y+3.338,.115,2.509,.99,.213,0x393431)
  signs(w)(f,[728,1054,1295,359],u,y+3.333,.228,2.406,.904)
  glass(w,f,u,y+2.882,.239,2.401,.899)
  box(u,y+2.806,.089,2.325,.093,.226,0x302c26)
  box(u,y+.081,.231,2.469,.153,.398,ivory)
  w.block(...f.at(u,.182),3.513,.416,f.yaw)
}
// Each wrought-iron panel is a single indexed ribbon mesh. A square
// section keeps the iron legible edge-on, including the return bays.
function ironDrawing(f,x,y,colour,position){
  const xyz=[],indices=[]
  function line(points,r=.01){
    const base=xyz.length/3
    for(let i=0;i<points.length;i++){
      const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)]
      const l=r/Math.hypot(b[0]-a[0],b[1]-a[1]),sx=(a[1]-b[1])*l,sy=(b[0]-a[0])*l
      for(const [s,t] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        const [u,d]=position(points[i][0]+s*sx,t*r)
        xyz.push(u,points[i][1]+s*sy,d)
      }
      if(i===0)continue
      for(let j=0;j<4;j++){
        const p=base+(i-1)*4+j,q=base+(i-1)*4+(j+1)%4
        indices.push(p,q,q+4,p,q+4,p+4)
      }
    }
  }
  function finish(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(indices)
    g.computeVertexNormals()
    f.solid(x,y,0,g,colour)
  }
  return {line,finish}
}
function scrollBalcony(f,x,y){
  const {box}=f,paint=0x998271,depth=u=>.998-.392*u*u,b=.918
  const slab=new T.Shape()
  slab.moveTo(-b,0);slab.lineTo(-b,-.687);slab.quadraticCurveTo(0,-1.361,b,-.687)
  slab.lineTo(b,0);slab.closePath()
  f.solid(x,y-.142,0,new T.ExtrudeGeometry(slab,{depth:.15,curveSegments:11,bevelEnabled:false}).rotateX(-Math.PI/2),stone)
  for(const s of pair){
    f.solid(x+s*.637,y-.134,.013,consoleStone.clone().scale(1,.821,.786),stone)
    box(x+s*.894,y+.526,.641,.034,1.043,.038,0x625246)
    for(const h of [.052,.236,.922,1.038])box(x+s*.898,y+h,.362,.036,.034,.593,paint)
    for(let j=1;j<5;j++)box(x+s*.898,y+.519,j*.129,.022,.947,.023,paint)
  }
  const {line,finish}=ironDrawing(f,x,y,paint,(u,v)=>[u,depth(u)+v])
  for(const h of [.051,.241,.923,1.035])line(Array.from({length:16},(_,i)=>[-.9+i*.12,h]),h>1?.021:.013)
  const lo=.233,hi=.921,span=.225
  for(let j=0;j<8;j++){
    const u=(j-3.5)*span
    for(const h of [.143,.977])line([[u-span/2,h],[u,h+.055],[u+span/2,h],[u,h-.055],[u-span/2,h]],.008)
    line([[u-.111,.918],[u-.111,1.028]],.01)
    for(const s of pair){
      line([[u-s*.078,lo+.158],[u+s*.076,hi-.151],[u,hi-.292],[u-s*.078,lo+.158]],.008)
      for(const k of pair){
        const base=k>0?lo:hi
        const pts=[[u+s*.111,.581],[u+s*.093,base+k*.233],[u+s*.037,base+k*.147]]
        for(let n=0;n<=12;n++){
          const a=-1.181+n*.52,r=.072-.0038*n
          pts.push([u+s*(.053+r*Math.cos(a)),base+k*(.074-r*Math.sin(a))])
        }
        line(pts,.008)
      }
    }
    line([[u-.108,.053],[u+.108,.242],[u-.108,.242],[u+.108,.053]],.008)
  }
  finish()
  // Narrow folding table and a chair visible through the pair of doors.
  for(const s of pair){
    for(const i of pair)box(x-.145,y+.381,.449+s*.169,.024,.901,.026,iron,i*.59)
    for(const i of pair)box(x+.481,y+.244,.449+s*.146,.026,.603,.028,iron,i*.654)
    box(x+.651,y+.635,.447+s*.144,.022,.461,.026,iron,-.133)
  }
  for(let i=-3;i<=3;i++)box(x-.147,y+.76,.443+i*.078,.591,.038,.067,0x6c4c39)
  for(let i=-2;i<=2;i++)box(x+.485+i*.072,y+.49,.447,.063,.032,.362,0x83674d)
  for(const h of [.741,.839])box(x+.678,y+h,.447,.021,.066,.356,0x876a51)
  box(x,y+1.044,.224,1.495,2.029,.048,0x22211f)
  for(const s of pair){
    const a=x+s*.621
    for(const h of [.427,1.493])panel(f,a,y+h,.286,.214,.761,0x3c3024,0x73523d)
    box(a,y+1.027,.257,.262,2.049,.052,0x4c3b2c)
  }
}
function blackLace(f,x,y){
  const {box}=f,ink=0x212020
  box(x,y-.079,.504,2.957,.158,1.056,stone)
  for(const s of pair){
    box(x+s*1.083,y-.329,.432,.281,.374,.838,stone,0,.319)
    box(x+s*1.434,y+.527,1.012,.047,1.087,.049,ink)
  }
  for(const face of [0,-1,1]){
    const count=face?1:4,width=face?.911:2.862,pitch=width/count
    const {line,finish}=ironDrawing(f,x,y,ink,(u,v)=>face?[face*(1.435+v),.548-u*face]:[u,1.013+v])
    for(const k of [.023,.077,.975,1.031])line([[-width/2,k],[width/2,k]],.016)
    for(let i=0;i<count;i++){
      const u=(i+.5-count*.5)*pitch,r=pitch/2-.019,k=r-.127
      const draw=(p,t)=>line(p.map(([a,b])=>[u+a,.524+b]),t)
      for(const sign of pair){
        const s=sign
        draw([[s*r,-.489],[s*r,.489]],.013)
        draw([[s*k,-.352],[s*k,.352]],.011)
        for(let m=-2;m<=2;m++){
          const a=.135*m
          draw([[s*r,a-.065],[s*(k+.03),a-.065],[s*(k+.03),a+.031],[s*(r-.031),a+.031],
            [s*(r-.031),a-.02],[s*r,a-.02]],.008)
        }
        for(const v of pair)draw(Array.from({length:13},(_,j)=>[s*(r-.066)+.061*Math.cos(j*Math.PI/6),v*.388+.061*Math.sin(j*Math.PI/6)]),.009)
        for(const v of pair)draw([[0,v*.394],[s*k*.55,v*.177],[s*k*.75,v*.021],[s*k*.61,-v*.162],[0,-v*.242]],.009)
      }
      draw([[-k,0],[0,.338],[k,0],[0,-.338],[-k,0]],.011)
      draw([[-k,-.351],[k,-.351],[k,.351],[-k,.351],[-k,-.351]],.009)
      draw([[0,-.111],[.063,0],[0,.111],[-.063,0],[0,-.111]],.009)
    }
    finish()
  }
}
function oldHospital(w,f,bays){
  const {box,grade}=f,mark=signs(w),a=grade(2.448),b=grade(7.702),c=grade(13.094)
  const x=2.415
  for(let i=0;i<23;i++)box(.282,a+.176+i*.609,.066,.552,.592,.175,i%3?stone:old)
  arch(f,x,a+.018,2.113,2.221,0x712226,.919)
  box(4.147,a+2.736,.16,1.041,.274,.101,white)
  mark(f,[723,877,978,156],4.147,a+2.738,.217,.977,.226)
  through(f,5.225,a+.524,.731,2.312,0x725f4d)
  for(let i=-2;i<=2;i++)box(5.225+.139*i,a+1.69,.251,.028,2.332,.051,iron)
  fan(f,5.077,a+3.481)
  gallery(w,f,x,a+4.227,3.502,2.786,4,0x9d815f,.905,'worn')
  gallery(w,f,x,a+7.808,4.066,2.846,5,0xd6b98a,.956)
  through(f,5.147,a+7.673,1.244,2.526)
  through(f,x,a+11.512,1.253,1.759)
  through(f,5.076,a+11.511,1.134,1.738)
  box(.52,a+3.211,.121,.055,1.386,.116,iron)
  f.solid(.541,a+2.993,.208,new T.CircleGeometry(.267,23),white)
  f.solid(.541,a+2.993,.221,new T.CircleGeometry(.249,23),0x992328)
  box(.541,a+2.993,.238,.398,.078,.019,white)
  wire(f,[[.245,a+2.854,.221],[1.251,a+3.636,.22],[3.712,a+3.79,.21],[5.17,a+3.553,.267],[6.73,b+3.151,.226]],.018,0x70402a)
  arch(f,7.356,b+.057,1.687,2.293,0x812426,.887)
  gallery(w,f,7.33,b+4.174,2.763,2.741,3,0xcbafa0,.883)
  through(f,8.324,b+8.091,1.119,2.525)
  through(f,8.321,b+11.53,1.101,2.05)
  bowed(f,8.32,b+11.464,1.654,0x6f493a)
  const shutter=10.266
  arch(f,shutter,grade(shutter)+.067,1.419,2.284,0x6e472a,.817,true)
  // Bands of carved limestone and a small convex hood over the arched door.
  for(let j=0;j<3;j++){
    const arc=new T.TorusGeometry(.809+.087*j,.053,4,22,Math.PI)
    f.solid(shutter,grade(shutter)+2.376,.278+.026*j,arc,stone)
  }
  through(f,shutter,b+4.297,1.249,2.493)
  box(shutter,b+5.302,.225,1.109,1.844,.055,0x875c41)
  for(let i=0;i<11;i++)box(shutter-.553+.109*i,b+6.471,.245,.022,.477,.028,iron)
  const v=13.18
  arch(f,v,c+.062,1.84,2.424,0x73402b,.893,true)
  gallery(w,f,v,c+4.477,2.162,2.624,3,0xc3ac7a,.821,'ochre',1)
  arch(f,v,c+8.133,1.531,2.033,0xa79078,.79)
  scrollBalcony(f,v,c+8.138)
  gallery(w,f,v,c+12.464,2.258,2.65,3,0xbcb3a1,.819,'plain',2)
  through(f,15.845,c+1.048,1.103,1.671)
  for(let i=-2;i<=2;i++)box(15.845+i*.224,c+1.893,.265,.025,1.693,.027,iron)
  through(f,16.201,c+4.629,1.092,2.071)
  through(f,16.208,c+8.244,1.067,2.032)
  wire(f,[[6.02,b+8.578,.188],[7.614,b+7.745,.174],[11.91,c+7.618,.236],
    [12.178,c+8.242,.226],[12.501,c+8.446,.176],[14.44,c+7.985,.228],[17.068,c+7.363,.232]],.019)
  pickQuick(w,f)
  const u=20.53,g=grade(greengrocer.centre)
  gallery(w,f,u,g+4.68,2.408,2.57,3,0xcac5b9,.861,'shop')
  through(f,u,g+7.95,1.503,2.814)
  blackLace(f,u,g+7.899)
  // The upper bay steps back on the downhill side of the roof break.
  gallery(w,f,18.916,g+12.224,3.081,2.743,4,0xe2c799,.894,'stack',1)
  through(f,18.219,g+4.532,1.027,2.354)
  through(f,18.232,g+8.268,1.093,2.142)
  for(const a of [6.024,11.731,21.821]){
    const h=bays[Math.floor(a/bays[0].width)].roof-grade(a)-.719
    f.column(a,grade(a)+h/2,.167,.036,.038,h,0x736955,7)
  }
}
