import {sideStreets} from './roaming.js'
import {$,drawMap,mapProjection} from './interface.js'

const orient=([x,z])=>[x*.8+z*.6,-x*.6+z*.8]
const clamp=(t,lo,hi)=>Math.min(hi,Math.max(lo,t))
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ħ/g,'h').replace(/[’'\-]/g,' ').replace(/\s+/g,' ')
const names=new Map()
for(const {name,mt,points} of sideStreets){
  if(!names.has(name))names.set(name,{name,mt,lines:[],match:fold(name+' '+mt)})
  names.get(name).lines.push(points)
}
const streets=[...names.values()].sort((a,b)=>a.name.localeCompare(b.name))
export function findStreets(term){
  const q=fold(term.trim())
  return q?streets.filter(s=>s.match.includes(q)):[]
}

// Keep house numbers searchable even where a newer occupant has
// replaced the shop in the photograph. Accept either Maltese or English.
export function detailIndex(groups,details){
  const rows=groups.flatMap(([group,items])=>items.map(([i,caption])=>{
    const s=details[i]
    // Keep the original word boundaries as well as the common spelling
    // without an apostrophe (Cockney’s / Cockneys, St Paul’s / St Pauls).
    const text=[s.title,s.mt,caption,group].join(' ')
    return [i,fold(text+' '+text.replace(/[’']/g,''))]
  }))
  return term=>{
    const keys=fold(term).split(/[^a-z0-9]+/).filter(Boolean)
    // A request for number 79 should skip 179. Keep letter suffixes
    // searchable when the visitor only knows the numeric part.
    const tests=keys.map(word=>{
      if(/^\d+[a-z]?$/.test(word)){
        const address=new RegExp('(?:^|[^a-z0-9])'+word+'(?![0-9])')
        return row=>address.test(row)
      }
      if(word==='gallery'||word==='galleries')return row=>/galler(?:y|ies)/.test(row)
      return row=>row.includes(word)
    })
    return rows.filter(([,row])=>tests.every(match=>match(row))).map(([i])=>i)
  }
}
export const mapTools=`
  <div class="mapSearch">
    <input id="streetName" type="search" placeholder="Find a street" aria-label="Find a street in English or Maltese" autocomplete="off" aria-controls="streetChoices">
    <button id="mapOut" aria-label="Zoom out">−</button>
    <button id="mapIn" aria-label="Zoom in">+</button>
    <button id="mapHome" aria-label="Show all of Valletta">Fit</button>
    <div id="streetChoices" hidden></div>
  </div>
  <canvas id="bigmap" width="980" height="900" aria-label="Map of Valletta. Drag to pan, zoom with the buttons and select an open street to walk there."></canvas>`

// All events live on elements owned by the dialog. Closing it discards
// the listeners, search results and the previous pan gesture together.
export function installMap(pos,yaw,selected,guided,line,walkTo,visit){
  const c=$('bigmap'),W=c.width,H=c.height,input=$('streetName'),results=$('streetChoices')
  const whole=mapProjection(W,H,pos,true),view={zoom:1}
  let map,grab
  function paint(){
    if(view.centre){
      const range=(1-1/view.zoom)/whole.sc
      view.centre=view.centre.map((v,i)=>{
        const limit=(i?H:W)*range/2
        return clamp(v,whole.cen[i]-limit,whole.cen[i]+limit)
      })
    }
    map=drawMap(c,pos,yaw,true,selected,guided,line,view)
    $('mapOut').disabled=view.zoom<=1
    $('mapIn').disabled=view.zoom>=10
  }
  function pixel(e){
    const r=c.getBoundingClientRect()
    return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]
  }
  function zoom(factor,x=W/2,y=H/2){
    const k=clamp(view.zoom*factor,1,10)
    const delta=1/map.sc-1/(k*whole.sc)
    view.centre=[map.cen[0]+(x-W/2)*delta,map.cen[1]+(y-H/2)*delta]
    view.zoom=k
    paint()
  }
  $('mapIn').onclick=()=>zoom(1.65)
  $('mapOut').onclick=()=>zoom(1/1.65)
  $('mapHome').onclick=()=>{
    view.zoom=1;view.centre=null;view.street=null;input.value=''
    results.hidden=true
    $('mapFeedback').textContent='Select a street to walk there, or choose a marker to visit a viewpoint.'
    paint()
  }
  c.addEventListener('wheel',e=>{
    if(e.ctrlKey||e.metaKey)return
    e.preventDefault()
    zoom(Math.exp(clamp(-e.deltaY*.0035,-.58,.58)),...pixel(e))
  },{passive:false})
  c.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    results.hidden=true
    c.setPointerCapture(e.pointerId)
    grab={id:e.pointerId,at:pixel(e),cen:map.cen,moved:false}
  }
  c.onpointermove=e=>{
    if(grab?.id!==e.pointerId)return
    const [x,y]=pixel(e),dx=x-grab.at[0],dy=y-grab.at[1]
    if(!grab.moved&&Math.hypot(dx,dy)<9)return
    grab.moved=true;c.classList.add('dragging')
    view.centre=[grab.cen[0]-dx/map.sc,grab.cen[1]-dy/map.sc];paint()
  }
  c.onlostpointercapture=()=>{grab=null;c.classList.remove('dragging')}
  c.onpointerup=e=>{
    if(grab?.id!==e.pointerId||grab.moved)return
    const [x,y]=pixel(e)
    const dist=m=>Math.hypot(m.x-x,m.y-y)
    const near=map.markers.reduce((best,m)=>!best||dist(m)<dist(best)?m:best,null)
    if(near&&dist(near)<21)visit(near)
    else walkTo(map.point(x,y))
  }
  function highlight(street){
    view.street=street
    const pts=street.lines.flat().map(orient)
    const box=[0,1].map(i=>{
      const axis=pts.map(p=>p[i]),a=Math.min(...axis),b=Math.max(...axis)
      return [(a+b)*.5,b-a]
    })
    view.centre=box.map(b=>b[0])
    view.zoom=clamp(Math.min((W-158)/(box[0][1]+5),(H-158)/(box[1][1]+5))/whole.sc,1,8)
    input.value=street.name;results.hidden=true
    $('mapFeedback').textContent=street.name+' · Select a point on the highlighted street to walk there.'
    paint()
  }
  input.oninput=()=>{
    results.replaceChildren()
    const matches=findStreets(input.value)
    for(const s of matches.slice(0,12)){
      const b=document.createElement('button')
      b.textContent=s.name
      if(s.mt&&s.mt!==s.name){
        const label=document.createElement('small')
        label.textContent=s.mt;b.append(label)
      }
      b.onclick=()=>highlight(s)
      results.append(b)
    }
    results.hidden=!input.value.trim()
    if(!matches.length&&input.value.trim())results.textContent='No matching streets in Valletta.'
    if(!input.value){view.street=null;paint()}
  }
  input.onkeydown=e=>{
    if(e.key==='Enter')results.querySelector('button')?.click()
    if(e.key==='ArrowDown')results.querySelector('button')?.focus()
    if(e.key==='Escape'&&!results.hidden){e.preventDefault();results.hidden=true}
  }
  input.onfocus=()=>{if(input.value)input.oninput()}
  input.parentElement.onfocusout=e=>{if(!input.parentElement.contains(e.relatedTarget))results.hidden=true}
  paint()
}
