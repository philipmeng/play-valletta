import {streetPhotos} from '../src/streetPhotos.js'
// Pack the compiled client and every asset into a single portable document.
// The only external links left are optional citations that the player opens.
import {readFileSync,writeFileSync,readdirSync,openSync,closeSync,renameSync,statSync} from 'node:fs'
import {photos} from '../src/photos.js'
import {resolve} from 'node:path'
import {strict as assert} from 'node:assert'

const read=file=>readFileSync('dist/'+file,'utf8')
const uri=(mime,file)=>'data:'+mime+';base64,'+readFileSync('dist/'+file).toString('base64')
const files=readdirSync('dist')
const textures=new Map()
for(const file of files.filter(f=>/\.(jpg|webp)$/.test(f))){
  const key=file.slice(0,file.lastIndexOf('.'))
  assert.match(key,/^[a-z0-9_-]+$/i)
  assert(!textures.has(key),'Duplicate embedded texture '+key)
  textures.set(key,file)
}
for(const name of [...streetPhotos.map(p=>p.key),...photos.map(p=>p.key),...['stone','light','dark','paving','rough','street'].flatMap(n=>[n,n+'-normal'])]){
  assert.ok(textures.has(name), 'Missing embedded texture '+name)
}
const extras=['sources.txt','licenses.txt','walk.geojson','blocks.json','peninsula.json','landmarks.txt']
const documents=Object.fromEntries(extras.map(file=>[file,read(file)]))
for(const file of ['blocks.json','peninsula.json']){
  assert.equal(documents[file],readFileSync('src/'+file,'utf8'),'Stale map export '+file)
}
// The game opens Sources and data in its own tab. Keep the credits readable
// there and offer the actual data files, including the packed terrain grid.
// This function is embedded verbatim and must have no build-time dependencies.
function offlineSources(docs){
  const blob=(text,type)=>URL.createObjectURL(new Blob([text],{type:type+';charset=utf-8'}))
  const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const files=Object.entries(docs).map(([name,body])=>{
    const type=name.endsWith('.geojson')?'application/geo+json':name.endsWith('.json')?'application/json':'text/plain'
    return '<a download="'+name+'" href="'+blob(body,type)+'">'+name+'</a>'
  }).join(' ')
  const notes=escape(docs['sources.txt']).replace(/^https?:\/\/\S+$/gm,url=>'<a rel="noreferrer" href="'+url+'">'+url+'</a>')
  return blob(`<!doctype html><html lang="en"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Sources and data · Play Valletta</title>
    <style>
      body{max-width:54rem;margin:auto;padding:clamp(1rem,5vw,4rem);color:#163a3d;background:#fffaf0;font:1rem/1.55 system-ui,sans-serif}
      h1{margin:.2em 0;font:normal clamp(2rem,5vw,3.4rem) Georgia,serif}
      a{color:#86362b;text-underline-offset:3px}
      nav{display:flex;flex-wrap:wrap;gap:.55rem;padding:0 0 1.5rem;border-bottom:1px solid #c6bda9}
      nav a{padding:.55em .85em;border-radius:.3em;background:#163a3d;color:#fffaf0;text-decoration:none}
      nav a:hover,nav a:focus{background:#86362b}
      pre{white-space:pre-wrap;overflow-wrap:anywhere;font:inherit}
    </style></head><body><main><h1>Sources and data</h1>
    <p>Download the credits, licences and map files while the game is open.</p>
    <nav aria-label="Download files">${files}</nav><pre>${notes}</pre></main></body></html>`,'text/html')
}
const credits='globalThis.vallettaCredits=('+offlineSources.toString()+')('+JSON.stringify(documents)+');\n'
// Invoked synchronously by the HTML parser, before it runs the deferred
// game module. Each photo is inert text, never part of a giant JS literal.
// Free the parsed text after turning it into a URL shared by the game and
// the photo album. Even the Node packager only handles one image at a time.
function unpackPhoto(){
  const script=document.currentScript
  const photo=script.previousElementSibling
  const data=photo.textContent
  const raw=data.slice(data.indexOf(',')+1)
  let bytes
  if(Uint8Array.fromBase64)bytes=Uint8Array.fromBase64(raw)
  else{
    const binary=atob(raw)
    bytes=new Uint8Array(binary.length)
    for(let j=0;j<binary.length;j++)bytes[j]=binary.charCodeAt(j)
  }
  const type=data.slice(5,data.indexOf(';'))
  globalThis.vallettaAssets[photo.dataset.key]=URL.createObjectURL(new Blob([bytes],{type}))
  photo.remove()
  script.remove()
}
let html=read('index.html')
html=html.replace(/<link rel="stylesheet" crossorigin href="\/([^"]+)">/,(_,path)=>{
  const css=read(path).replace(/url\(\/(assets\/[^)]+\.(woff2?))\)/g,(_,file,ext)=>'url('+uri('font/'+ext,file)+')')
  return '<style>'+css+'</style>'
})
html=html.replace(/<script type="module" crossorigin src="\/([^"]+)"><\/script>/,(_,path)=>{
  const js=read(path)
  assert(js.includes('vallettaAssets')&&js.includes('vallettaCredits'))
  assert(!/\bimport\s*\(/.test(js),'Unexpected dynamic import')
  return '<script type="module">'+(credits+js).replace(/<\/script/gi,'<\\/script')+'</script>'
})
assert(!/<script[^>]+\bsrc=|<link rel="stylesheet"|url\(\/assets/.test(html))
const end=html.lastIndexOf('</body>')
assert(end>0&&html.includes('<script type="module">'),'Missing portable shell')
const out=resolve(process.argv[2]||'../Play Valletta.html')
const temporary=out+'.'+process.pid+'.tmp'
const fd=openSync(temporary,'wx')
try{
  writeFileSync(fd,html.slice(0,end))
  writeFileSync(fd,'<script>globalThis.vallettaAssets=Object.create(null);'+unpackPhoto.toString()+'</script>\n')
  for(const [key,file] of textures){
    const data=uri(file.endsWith('.webp')?'image/webp':'image/jpeg',file)
    writeFileSync(fd,'<script type="application/octet-stream" data-key="'+key+'">'+data+'</script><script>unpackPhoto()</script>\n')
  }
  writeFileSync(fd,html.slice(end))
}finally{
  closeSync(fd)
}
renameSync(temporary,out)
console.log('Wrote '+out+' ('+(statSync(out).size/1048576).toFixed(2)+' MiB, '+textures.size+' images)')
