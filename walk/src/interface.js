import {streetLabels} from './streetLabels.js'
import {basinCuts} from './basins.js'
import city from './peninsula.json' with {type:'json'}
import {details,squareStops,markerPositions} from './explore.js'
import {tritonPool} from './forecourtPlan.js'
import {roamOutline,roamBlocks,roamEdges} from './roaming.js'
import {stops,route,along,length} from './route.js'
export const $=id=>document.getElementById(id)
const symbols={
 feedback:'<path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 3v-3H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M8 9h8m-8 4h5"/>',
 jump:'<path d="M4 20h16M12 16V3m-6 6 6-6 6 6"/>',
 map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16"/>',
 focus:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/><circle cx="12" cy="12" r="3"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
 shrink:'<path d="M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3zM15.7 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.5 2.6C12 12.4 12 13 12 14m0 3v.1"/>',
 book:'<path d="M12 6C8.8 4 5 4 2 5v14c3-1 6.8-1 10 1 3.2-2 7-2 10-1V5c-3-1-6.8-1-10 1v14"/>',
 camera:'<path d="M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 walk:'<circle cx="14" cy="4" r="2"/><path d="m7 21 4-7 4 3 2 5M5 12l2-4 5-1 3 4 4 1M12 7l-1 7"/>',
 play:'<path fill="currentColor" stroke="none" d="M6.1 4.7c0-1 1.1-1.6 2-1.1L20 10.9c.8.5.8 1.7 0 2.2L8.1 20.4c-.9.5-2-.1-2-1.1z"/>',
 pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
 gear:'<path d="M4 7h7m4 0h5M4 17h4m4 0h8"/><circle cx="13" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
 save:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
 pin:'<path d="M19 10c0 4-4 8.4-7 11-3-2.6-7-7-7-11a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.4"/>',
 back:'<path d="M3 11a9 9 0 1 1 2 7m-2-7V5m0 6h6"/>',
 check:'<path d="m4 13 5 5L20 6"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>'
}
export const icon=name=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+symbols[name]+'</svg>'
const cross='<svg viewBox="0 0 50 50" aria-hidden="true"><path fill="currentColor" d="M25 25 12 1 25 8 38 1 25 25 49 12 42 25 49 38 25 25 38 49 25 42 12 49 25 25 1 38 8 25 1 12Z"/></svg>'
export const action=(id,symbol,label)=>'<button class="icon" id="'+id+'" type="button" title="'+label+'" aria-label="'+label+'">'+icon(symbol)+'</button>'
export const keycap=k=>'<kbd>'+k+'</kbd>'
export function installUI(){
  $('ui').innerHTML=`
    <div id="shade"></div>
    <div id="intro">
      <div id="brand">${cross}<span>Malta</span></div>
      <main>
        <h1>Play Valletta</h1>
        <div class="subtitle">Explore Valletta from City Gate to Fort St Elmo</div>
        <div class="actions">
          <button id="enter" class="bright">${icon('walk')}Explore freely</button>
          <button id="guide" class="outline">${icon('play')}Guided walk</button>
        </div>
        <div class="intro-links"><button id="plan">City map</button><button id="lower">Fort St Elmo walk</button><button id="circuit">Palace circuit</button><button id="resume" hidden>Resume walk</button></div>
      </main>
    </div>
    <div class="tools" id="tools">
      <button id="feedback" class="pill" aria-label="Send feedback" title="Send feedback">${icon('feedback')}<span>Feedback</span></button>
      ${action('audio','sound','Sound on')}${action('help','help','Controls and settings')}${action('full','expand','Full screen')}
    </div>
    <section id="hud" hidden>
      <button id="place" title="View the photograph and place note"><span id="now"></span><span id="local"></span></button>
      <div id="nav"><button id="mini" title="City map (M)" aria-label="City map"><canvas width="320" height="320" id="radar"></canvas><span>${icon('map')}</span></button>
        <div id="next"></div></div>
      <div class="dock">
        <button id="auto" class="pill"></button>
        <button id="pace" class="pill" title="Change speed (1, 2, 4 or 8)" aria-label="Change speed, currently 1×">1×</button>
        ${action('jump','jump','Jump (Space)')}${action('shot','camera','Take a photograph (C)')}${action('journal','book','Photo journal (J)')}
      </div>
      <button id="tourCard" aria-label="Guided walk stops" hidden>
        <span id="tourMeta"></span><strong id="tourName"></strong><span id="tourNote"></span>
        <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 4l6 6-6 6"/></svg>
        <i id="tourLine"></i>
      </button>
      <div id="tip"></div><div id="stick"><i></i></div>
      <button id="salute" class="bright" hidden>Watch the noon salute</button>
      
    </section>
    <div id="notice" role="status"></div>
    <div id="flash"></div>
    <dialog id="panel" aria-labelledby="sectionTitle"><div id="page"></div></dialog>`
}
// Rotate the local city axes back to north-up. The inverse transform lets the
// player choose a place on any visible street without using a route waypoint.
const north=([x,z])=>[x*.8+z*.6,-x*.6+z*.8]
const bounds=roamOutline.map(north)
const extent=[0,1].map(i=>{
  const points=bounds.map(p=>p[i]),lo=Math.min(...points),hi=Math.max(...points)
  return {mid:(lo+hi)*.5,size:hi-lo}
})
export function mapProjection(W,H,pos,large,viewport={}){
  const cen=large?(viewport.centre??extent.map(e=>e.mid)):north([pos.x,pos.z])
  const sc=large?Math.min((W-64)/extent[0].size,(H-64)/extent[1].size)*(viewport.zoom??1):W/77
  const at=p=>{const [x,y]=north(p);return [W/2+(x-cen[0])*sc,H/2+(y-cen[1])*sc]}
  function point(u,v){
    const a=(u-W*.5)/sc+cen[0],b=(v-H*.5)/sc+cen[1]
    return {x:a*.8-b*.6,z:a*.6+b*.8}
  }
  return {at,point,sc,cen}
}
const mapLabels=[
  ['Republic Street',315,3,0],['Republic Street',851,-3,0],
  ['South Street',164,-143,1],['Melita Street',244,71,1],['Strait Street',334,-60,0],
  ['Merchants Street',356,109,0],['St Paul Street',457,175,0],['St Ursula Street',582,221,0],
  ['Strait Street',604,-61,0],['Old Bakery Street',362,-113,0],
  ['Old Mint Street',417,-173,0],['Old Theatre Street',512,-176,1],
  ['St Christopher Street',679,-130,1],['St Dominic Street',742,147,1],
  ['Hospital Street',852,126,1],['North Street',908,-118,1],['East Street',739,298,0]
]
export function drawMap(canvas,pos,yaw,large=false,selected=-1,guide=false,access=null,viewport={}){
  const ctx=canvas.getContext('2d'), W=canvas.width,H=canvas.height
  const {at,point,sc,cen}=mapProjection(W,H,pos,large,viewport)
  const zoom=viewport.zoom??1
  ctx.clearRect(0,0,W,H)
  ctx.save()
  const rot=-Math.atan2(.6,.8)
  const trace=ring=>{ctx.beginPath();ring.forEach((p,i)=>ctx[i?'lineTo':'moveTo'](...at(p)))}
  const fill=(ring,color,stroke)=>{trace(ring);ctx.closePath();ctx.fillStyle=color;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
  ctx.fillStyle='#a6c9cc';ctx.fillRect(0,0,W,H)
  ctx.lineJoin=ctx.lineCap='round'
  // Muted land west of the model keeps the land front distinct from
  // the two harbours. This layer has no interactive street data.
  fill([[12.13,-440.72],[-262,-455],[-476,-423],[-848,-413],[-792,554],[-271,486],
    [-144.36,397.68],[106.08,403.45],[242,210],[205,-80]],'#c9d1bf')
  fill(roamOutline,'#fffaf0','#637e78')
  ctx.save();trace(roamOutline);ctx.closePath();ctx.clip()
  for(const [id,ring] of city.parks)fill(ring,id===103079457?'#d8d2be':'#a9c5a3')
  fill([[135,235],[205,235],[197,291],[139,319],[124,270]],'#b8cbaa')
  fill([[471,4.8],[472,45],[508,46],[508,4.2]],'#e1e5cd')
  fill([[514,-35],[514,-5],[595,-5],[594,-38]],'#e1e5cd')
  fill([[543.65,-20.9],[543.79,-10.5],[566.78,-10.73],[566.64,-21.11]],'#80b4b6')
  fill([[517.3,124.36],[555.95,123.77],[557.24,108.68],[513.66,107.83]],'#e1e5cd')
  if(large){
    for(const [,name,,,surface,path] of city.streets){
      trace(path);ctx.lineWidth=(name?4.3:1.4)*sc
      ctx.strokeStyle=surface==='asphalt'?'#e4e2d6':'#fffdf6';ctx.stroke()
    }
    if(viewport.street)for(const path of viewport.street.lines){
      trace(path);ctx.lineWidth=Math.max(6,3.4*sc);ctx.strokeStyle='#d9873c';ctx.stroke()
    }
  }
  for(const ring of roamBlocks)fill(ring,'#d1bea2','#bca889')
  for(const ring of basinCuts)fill(ring,'#8ab7bc','#71989d')
  ctx.restore()
  fill(tritonPool,'#80babe','#457c7e')
  for(const edge of roamEdges){trace(edge);ctx.strokeStyle='#836452';ctx.lineWidth=large?2.5:5;ctx.stroke()}
  if(large){
    ctx.textAlign='center';ctx.textBaseline='middle'
    ctx.font='500 20px Inter,sans-serif';ctx.fillStyle='#354e4c';ctx.lineWidth=5;ctx.strokeStyle='#fffaf0f2'
    const names=zoom<1.75?[
      ['Republic Street',293,3,0],
      ['Grand Harbour',603,403,0],['Marsamxett Harbour',410,-423,0]
    ]:zoom<3.15?mapLabels:[]
    for(const [name,x,z,turn] of names){
      const [u,v]=at([x,z])
      if(u<0||u>W||v<0||v>H)continue
      ctx.save();ctx.translate(u,v);ctx.rotate(rot+turn*Math.PI/2)
      if(name.endsWith('Harbour')){
        ctx.font='italic 26px Georgia,serif';ctx.fillStyle='#35676e'
      }else{
        if(zoom<3&&name.length>20)ctx.font='500 17px Inter,sans-serif'
        ctx.strokeText(name,0,0)
      }
      ctx.fillText(name,0,0);ctx.restore()
    }
  }
  const line=(path,col,dashed=false)=>{
    const l=large?5:8
    ctx.save();trace(path.map(p=>[p.x,p.z]))
    ctx.strokeStyle='#fffcf3';ctx.lineWidth=l*1.8;ctx.stroke()
    if(dashed)ctx.setLineDash([l,l*1.15])
    ctx.lineWidth=l;ctx.strokeStyle=col;ctx.stroke();ctx.restore()
  }
  if(guide)line(route,'#ab4939')
  if(access?.length>1){
    line(access,'#146970',true)
    const end=access.at(-1)
    ctx.beginPath();ctx.arc(...at([end.x,end.z]),8,0,Math.PI*2)
    ctx.fillStyle='#16625d';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='white';ctx.stroke()
  }
  const markers=[]
  // Keep small junctions legible at overview scale. Their individual
  // viewpoints reappear as the user zooms in, and stay in the list.
  const crowded=(x,y)=>large&&markers.some(m=>Math.hypot(m.x-x,m.y-y)<37)

  stops.forEach((s,i)=>{
    const p=s.view??along(s.d),[x,y]=at([p.x,p.z]),r=large?(selected===i?19:16):6
    if(crowded(x,y))return
    markers.push({x,y,i})
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=selected===i?'#a43d2d':'#fffdf4';ctx.fill()
    ctx.strokeStyle='#a43d2d';ctx.lineWidth=large?2.8:3;ctx.stroke()
    if(large){ctx.fillStyle=selected===i?'white':'#7e3029';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 17px Inter,sans-serif';ctx.fillText(i+1,x,y+1)}
  })
  squareStops.forEach((id,i)=>{
    const target=details[id]
    const [x,y]=at(markerPositions[i])
    if(crowded(x,y))return
    markers.push({x,y,target})
    ctx.beginPath();ctx.arc(x,y,large?17:7,0,2*Math.PI)
    ctx.fillStyle='#165c5b';ctx.fill();ctx.strokeStyle='#fffaf0';ctx.lineWidth=large?3:2;ctx.stroke()
    if(large){
      ctx.fillStyle='#fffaf0';ctx.font='bold 17px Inter,sans-serif'
      ctx.fillText(String.fromCharCode(65+i),x,y+1)
    }
  })
  const [px,py]=at([pos.x,pos.z])
  if(large&&zoom>=3.15){
    // The overview keeps its lettered landmarks. When close enough, the
    // extra camera markers open the same two views as Street details.
    if(zoom>=4.2)for(const target of details){
      const [x,y]=at([target.view.x,target.view.z])
      if(x<14||x>W-14||y<14||y>H-14||crowded(x,y)||Math.hypot(px-x,py-y)<28)continue
      markers.push({x,y,target,photo:true})
      ctx.fillStyle='#fffaf0';ctx.strokeStyle='#1a5a59';ctx.lineWidth=2
      ctx.beginPath();ctx.arc(x,y,12.7,0,2*Math.PI);ctx.fill();ctx.stroke()
      ctx.fillStyle='#1a5a59';ctx.fillRect(x-8,y-4.5,16,10);ctx.fillRect(x-4,y-7,8,4)
      ctx.strokeStyle='#fffaf0';ctx.lineWidth=1.55;ctx.beginPath();ctx.arc(x,y+.5,3.25,0,Math.PI*2);ctx.stroke()
    }
    ctx.font='500 18px Inter,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
    const avoid=[...markers,{x:px,y:py},{x:W-37,y:46}]
    const labels=streetLabels(at,W,H,s=>ctx.measureText(s).width,avoid,viewport.street?.name)
    for(const {x,y,name,angle} of labels){
      ctx.save();ctx.translate(x,y);ctx.rotate(angle)
      ctx.lineWidth=5;ctx.strokeStyle='#fffaf0ee';ctx.fillStyle='#354e4c'
      ctx.strokeText(name,0,0);ctx.fillText(name,0,0);ctx.restore()
    }
  }
  ctx.save();ctx.translate(px,py);ctx.rotate(yaw+rot)
  const r=large?14:27
  ctx.beginPath();ctx.moveTo(r,0);ctx.lineTo(-r*.66,-r*.65);ctx.lineTo(-r*.38,0);ctx.lineTo(-r*.66,r*.65);ctx.closePath()
  ctx.strokeStyle='white';ctx.lineWidth=large?3:6;ctx.fillStyle='#193b43';ctx.fill();ctx.stroke();ctx.restore()
  ctx.font=large?'bold 23px Inter,sans-serif':'bold 28px Inter,sans-serif';ctx.fillStyle='#24444b';ctx.textAlign='center';ctx.fillText('N',large?W-37:W*.5,large?46:37)
  ctx.restore()
  return {markers,point,sc,cen}
}
export function panelHTML(title,body){
  return '<header><h2 id="sectionTitle">'+title+'</h2>'+action('close','close','Close')+'</header>'+body
}
export const pictures=[
  {title:'The city opens',clue:'From the bridge, frame the opening between the two stone walls.',d:4,yaw:.024,pitch:.115},
  {title:'Between the wings',clue:'On Republic Street, look through Parliament’s two wings toward St James Cavalier.',d:87,yaw:1.53,pitch:.17},
  {title:'Across the water',clue:'From the terrace, find Fort St Angelo across Grand Harbour.',d:length,yaw:1.18,pitch:-.14}
]
