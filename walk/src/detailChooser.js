// Keep a street together when appending results. Search always runs against
// the complete index, including streets that haven't reached the DOM yet.
export function* streetPages(groups,found){
  let page=[],count=0
  for(const [name,rows] of groups){
    const group=rows.filter(([i])=>found.has(i))
    if(!group.length)continue
    if(count&&count+group.length>24){
      yield page
      page=[];count=0
    }
    page.push([name,group])
    count+=group.length
  }
  if(count)yield page
}

// A square atlas cell stores a stretched image. Undo the stretch when
// computing the centred cover crop. Offline materials already have their
// original proportions and can be sampled without a second image request.
export function drawPreview(canvas,key,web,materials){
  const file=web?.files[key],tile=file?.tile
  const atlas=tile!==undefined&&web.atlasImage
  const image=atlas||materials[key]?.map?.image
  if(!image)return
  const w=atlas?web.size:image.width,h=atlas?web.size:image.height
  const x=atlas?tile%web.cols*w:0,y=atlas?Math.floor(tile/web.cols)*h:0
  const ratio=atlas?file.aspect||1:w/h
  const target=76/53
  const sw=w*Math.min(1,target/ratio),sh=h*Math.min(1,ratio/target)
  canvas.width=152;canvas.height=106
  canvas.getContext('2d')?.drawImage(image,x+(w-sw)/2,y+(h-sh)/2,sw,sh,0,0,152,106)
}

export function installDetailChooser({matches,input,count,groups,details,search,visit,focus,materials,web}){
  let pages,remaining
  const visible=new Set()
  const more=document.createElement('button')
  more.className='detailMore'
  more.textContent='Show more street details'
  function release(slot){
    if(!visible.delete(slot))return
    slot.firstChild.width=0
    slot.replaceChildren()
  }
  // The dialog scrolls on phones, the results pane on wide screens. The
  // viewport observer honours both clipping ancestors and hidden tabs.
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting||!target.isConnected){release(target);continue}
      if(target===more){appendPage();continue}
      if(visible.has(target))continue
      const canvas=document.createElement('canvas')
      drawPreview(canvas,target.dataset.key,web,materials)
      target.append(canvas)
      visible.add(target)
    }
  })
  function appendPage(){
    if(more.hidden)return
    const focusNext=more===document.activeElement
    const batch=pages.next().value
    if(!batch){more.hidden=true;return}
    let first
    for(const [name,rows] of batch){
      const section=document.createElement('section')
      section.innerHTML='<h3>'+name+'</h3>'+rows.map(([i,caption])=>{
        const s=details[i]
        return '<button id="spot'+i+'" class="detailSpot" data-index="'+i+'">'+
          '<span class="detailThumb" aria-hidden="true" data-key="'+s.photo.key+'"></span>'+
          '<span>'+s.title+'<small>'+caption+'</small></span>'+focus+'</button>'
      }).join('')
      matches.insertBefore(section,more)
      first??=section
      remaining-=rows.length
      for(const slot of section.querySelectorAll('.detailThumb'))observer.observe(slot)
    }
    if(focusNext)first.querySelector('button').focus()
    more.hidden=remaining===0
  }
  function clear(){
    observer.disconnect()
    observer.takeRecords()
    visible.forEach(release)
  }
  function filter(){
    clear()
    const found=new Set(search(input.value))
    count.textContent=found.size?found.size+' / '+details.length:'No matches'
    count.setAttribute('aria-label',found.size+' of '+details.length+' viewpoints')
    pages=streetPages(groups,found)
    remaining=found.size
    matches.replaceChildren(more)
    matches.scrollTop=0
    more.hidden=false
    appendPage()
    observer.observe(more)
  }
  matches.onclick=e=>{
    const button=e.target.closest('.detailSpot')
    if(button)visit(details[button.dataset.index])
  }
  more.onclick=appendPage
  input.oninput=filter
  input.onkeydown=e=>{
    if(e.key==='Enter'&&!e.isComposing&&input.value.trim())matches.querySelector('.detailSpot')?.click()
  }
  filter()
  return clear
}
