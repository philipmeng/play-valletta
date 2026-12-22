// Check the static site as if it were served from a repository subdirectory.
// No renderer, browser, network calls or image library needed.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,readdirSync,statSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {gzipSync} from 'node:zlib'
import {photos} from '../src/photos.js'
import {streetPhotos,photoFile} from '../src/streetPhotos.js'
import {materials,photoRegions} from '../src/world.js'

const root=resolve(import.meta.dirname,'..')
const out=resolve(process.argv[2]??join(root,'web-dist'))
const sizes=new Map()
function inventory(dir=''){
  for(const item of readdirSync(join(out,dir),{withFileTypes:true})){
    const name=dir+item.name
    if(item.isDirectory())inventory(name+'/')
    else{
      assert(item.isFile(),'Unexpected path in hosted output: '+name)
      sizes.set(name,statSync(join(out,name)).size)
    }
  }
}
inventory()
const read=name=>readFileSync(join(out,name))
const base='https://test.invalid/project/'
function target(ref,from='index.html'){
  assert(typeof ref==='string'&&ref&&!/^(?:\/|[a-z][\w+.-]*:)|\\/i.test(ref),
    'Expected a relative URL in '+from+': '+ref)
  const url=new URL(ref,new URL(from,base))
  assert(url.href.startsWith(base),'URL outside the hosted directory: '+ref)
  const name=decodeURIComponent(url.pathname.slice(new URL(base).pathname.length))
  // Match exact casing even on a case-insensitive development filesystem.
  assert(sizes.get(name)>0,'Missing or empty target '+name+' from '+from)
  return name
}

const html=read(target('index.html')).toString()
assert(html.includes('Created by <strong>Philip Meng</strong>')&&html.includes('a 20-year-old student at Stanford University'),'Missing loading-screen credit')
assert(!/<base\b/i.test(html),'A base tag would override relative paths')
const assets=new Set(),share='play-valletta-share.jpg'
for(const [tag] of html.matchAll(/<(?:script|img|link)\b[^>]*>/gi)){
  const ref=tag.match(/\s(?:href|src)\s*=\s*["']([^"']+)["']/i)?.[1]
  if(!ref||ref.startsWith('data:'))continue
  if(/^<link\b/i.test(tag)&&/\srel=["']canonical["']/i.test(tag)){
    assert.equal(ref,'https://playvalletta.com/','Unexpected canonical address')
    continue
  }
  assets.add(target(ref))
}
for(const name of [share,'feedback.html'])
  assert(read(target(name)).equals(readFileSync(join(root,'public',name))),'Changed public file: '+name)
assert.equal(read(share).readUInt16BE(0),0xffd8,'Invalid social JPEG')
for(const key of ['og:image','twitter:image']){
  const tag=html.match(new RegExp('<meta\\b[^>]*["\']'+key+'["\'][^>]*>','i'))?.[0]
  assert(tag?.includes('https://playvalletta.com/'+share),'Missing share image for '+key)
}
for(const [,ref] of html.matchAll(/<a\s[^>]*?href\s*=\s*["']([^"']+)["']/gi)){
  if(!/^(?:#|https?:|mailto:)/i.test(ref))target(ref)
}
const js=new Set(),css=new Set(),fonts=new Set()
for(const name of assets){
  if(name.endsWith('.js')){
    js.add(name)
    const source=read(name).toString()
    for(const [,ref] of source.matchAll(/(?:\b(?:from|import)\s*\(?|new URL\()\s*["'`]([^"'`\s]+\.(?:js|css|woff2?))["'`]/g))
      assets.add(target(ref,name))
    // Static links on the guide are relative to the page, not the JS bundle.
    for(const [,ref] of source.matchAll(/["'`]((?:\.\.?\/|\/)[\w./-]+\.(?:txt|geojson|json))["'`]/g))target(ref)
  }else if(name.endsWith('.css')){
    css.add(name)
    for(const [,ref] of read(name).toString().matchAll(/(?:url\(\s*|@import\s+)["']?([^\s"')]+)/gi)){
      if(ref.startsWith('data:')||ref.startsWith('#'))continue
      assets.add(target(ref,name))
    }
  }else if(/\.woff2?$/.test(name))fonts.add(name)
}
assert(js.size&&css.size&&fonts.size,'Expected linked Vite scripts, styles and fonts')
for(const file of ['sources.txt','licenses.txt','landmarks.txt','walk.geojson','blocks.json','peninsula.json'])target(file)
assert(sizes.has('.nojekyll'),'Missing .nojekyll for GitHub Pages')

const embedded=html.match(/<script>\s*globalThis\.playValletta\s*=\s*(\{[\s\S]*?\})\s*;?\s*<\/script>/)
assert(embedded,'Missing hosted photo manifest')
const {files,atlas,cols,size}=JSON.parse(embedded[1])
const street=new Map(streetPhotos.map((p,i)=>[p.key,i]))
// Use the same requests as the renderer. Untiled material maps are required
// at startup. Gallery-only images and streamed detail are counted separately.
const materialKeys=new Set()
materials({loadKey(key){materialKeys.add(key);return {}}})
const expected=new Set([...materialKeys,...photos.map(p=>p.key),...street.keys()])
assert.deepEqual(new Set(Object.keys(files)),expected,'Image manifest differs from the photo and material inventory')
const media=new Set(),initial=new Set(),webp=new Set(),originals=new Set(),initialOriginals=new Set()
function image(ref,key,ext='webp'){
  const filename=target(ref)
  const bytes=read(filename)
  if(ext==='avif'){
    assert.equal(bytes.toString('ascii',4,12),'ftypavif','Invalid AVIF container: '+filename)
  }else{
    assert(bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP'&&
      bytes.readUInt32LE(4)+8===bytes.length,'Invalid WebP container: '+filename)
  }
  const hash=createHash('sha256').update(bytes).digest('hex').slice(0,16)
  assert.equal(filename,'media/'+key+'.'+hash+'.'+ext,'Wrong image key or hash: '+filename)
  media.add(filename)
  return bytes
}
const sheet=image(atlas,'preview')
initial.add(atlas)
webp.add(atlas)
assert(Number.isInteger(cols)&&cols>0&&Number.isInteger(size)&&size>0,'Invalid preview grid')
// The opaque preview sheet produced by web.mjs is a lossy VP8 frame.
assert.equal(sheet.toString('ascii',12,16),'VP8 ','Expected a VP8 preview atlas')
assert.equal(sheet.readUInt16LE(26)&0x3fff,cols*size,'Wrong atlas width')
assert.equal(sheet.readUInt16LE(28)&0x3fff,Math.ceil(street.size/cols)*size,'Wrong atlas height')
let crops=0,alternatives=0
for(const key of expected){
  const {file,detail,tile,avif}=files[key]
  if(tile!==undefined)assert(files[key].aspect>0,'Missing preview aspect for '+key)
  assert.equal(tile,street.get(key),'Incorrect atlas tile for '+key)
  assert.equal(detail!==undefined,street.has(key)&&!!photoRegions[key],'Incorrect detail coverage for '+key)
  image(file,key)
  if(detail!==undefined){image(detail,key+'-cut');crops++}
  if(avif){
    assert(key.endsWith('-normal')&&materialKeys.has(key)&&tile===undefined,'Unexpected alternate for '+key)
    image(avif,key,'avif')
    assert(sizes.get(avif)<sizes.get(file),'Larger alternate for '+key)
    assert(!assets.has(file),'Both formats preloaded for '+key)
    alternatives++
  }
  const source=photoFile(key)
  originals.add(source)
  if(materialKeys.has(key)&&tile===undefined){
    initial.add(avif??file)
    webp.add(file)
    initialOriginals.add(source)
  }
}
for(const name of sizes.keys()){
  if(name!==share&&(name.startsWith('media/')||/\.(?:webp|avif|jpe?g|png)$/i.test(name)))
    assert(media.has(name),'Unreferenced hosted image: '+name)
  if(name.startsWith('assets/'))assert(assets.has(name),'Unreferenced Vite asset: '+name)
}

const sum=(items,measure=name=>sizes.get(name))=>Array.from(items).reduce((n,item)=>n+measure(item),0)
const original=name=>statSync(join(root,'public',name)).size
const bytes=n=>n.toLocaleString('en-US')+' bytes'
const largest=[...sizes].reduce((a,b)=>a[1]>b[1]?a:b)
const shell=['index.html',...js,...css]
const compressed=new Map(shell.map(name=>[name,gzipSync(read(name)).length]))
const gzip=name=>compressed.get(name)
const modernFonts=[...fonts].filter(name=>name.endsWith('.woff2'))
console.log('Hosted check passed for '+sizes.size+' files, '+expected.size+' image keys, '+street.size+' preview tiles and '+crops+' detail crops.')
console.log('Site',bytes(sum(sizes.keys())),'· largest',largest[0],bytes(largest[1]))
console.log('JS',bytes(sum(js)),'· gzip',bytes(sum(js,gzip)),'· CSS',bytes(sum(css)),'· font URLs',fonts.size)
console.log('Public originals',bytes(sum(originals,original)),'· counterparts of startup maps',bytes(sum(initialOriginals,original)))
console.log('Hosted images',bytes(sum(media)),'· initial',bytes(sum(initial)),'('+initialOriginals.size+' maps '+bytes(sum(initial)-sizes.get(atlas))+' and atlas '+bytes(sizes.get(atlas))+') · deferred',bytes(sum(media)-sum(new Set([...initial,...webp]))))
console.log('Initial with WebP fallback',bytes(sum(webp)),'· saved with '+alternatives+' AVIF normal maps',bytes(sum(webp)-sum(initial)))
console.log('Bootstrap (HTML, JS, CSS and initial images)',bytes(sum(shell)+sum(initial)),'· with text gzip',bytes(sum(shell,gzip)+sum(initial)),'· optional WOFF2 up to',bytes(sum(modernFonts)))
