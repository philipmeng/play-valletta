// Build the hosted edition without copying hundreds of full-resolution
// originals into the public site. The offline pipeline keeps those intact.
import { build } from 'vite'
import sharp from 'sharp'
import { createHash } from 'node:crypto'
import { readFile, writeFile, mkdir, copyFile, stat, readdir } from 'node:fs/promises'
import { availableParallelism } from 'node:os'
import { streetPhotos, photoFile } from '../src/streetPhotos.js'
import { photos } from '../src/photos.js'
import { photoRegions } from '../src/world.js'

const out='web-dist', cache='.web-cache'
const hash=bytes=>createHash('sha256').update(bytes).digest('hex').slice(0,16)
const keys=streetPhotos.map(p=>p.key)
const size=128,cols=Math.ceil(Math.sqrt(keys.length))
const entries=[...keys,...photos.map(p=>p.key),...['stone','light','dark','paving','rough','street'].flatMap(n=>[n,n+'-normal'])]
const files={},thumbs=[]
await build({base:'./',publicDir:false,build:{outDir:out,emptyOutDir:true}})
await mkdir(out+'/media',{recursive:true})
await mkdir(cache,{recursive:true})
sharp.cache({memory:40,files:10,items:48})
sharp.concurrency(1)
const recipe=hash(await readFile(new URL(import.meta.url)))
const media=async(key,buf,ext='webp')=>{
  const file='media/'+key+'.'+hash(buf)+'.'+ext
  await writeFile(out+'/'+file,buf)
  return file
}
// Compare the decoded *directions* against the same 1024px source used
// by the WebP encoder. Colour error alone can hide bad surface lighting.
function normalError(source,decoded){
  if(source.length!==decoded.length)throw Error('Normal map dimensions changed')
  let error=0
  for(let i=0;i<source.length;i+=3){
    const x=source[i]-127.5,y=source[i+1]-127.5,z=source[i+2]-127.5
    const u=decoded[i]-127.5,v=decoded[i+1]-127.5,w=decoded[i+2]-127.5
    error+=1-(x*u+y*v+z*w)/Math.sqrt((x*x+y*y+z*z)*(u*u+v*v+w*w))
  }
  return error
}
const normalQuality={'rough-normal':57,'dark-normal':61,'paving-normal':66,
  'light-normal':65,'stone-normal':56}
async function smallerNormal(key,source,full,cached){
  const quality=normalQuality[key]
  if(!quality)return
  const resized=source.clone().resize({width:1024,height:1024,fit:'inside',withoutEnlargement:true})
  // Preserve the two tangent components at every pixel. Chroma subsampling
  // is particularly destructive on blue normal maps with fine green edges.
  const avif=await cached('normal',()=>resized.clone().avif({quality,effort:4,chromaSubsampling:'4:4:4'}).toBuffer(),'avif')
  if(avif.length>full.length*.90)return
  const pixels=await resized.removeAlpha().raw().toBuffer()
  const error=async bytes=>normalError(pixels,await sharp(bytes).removeAlpha().raw().toBuffer())
  const candidate=await error(avif),prior=await error(full)
  if(candidate>prior)return
  console.log(key,'saved',full.length-avif.length,'bytes, relative normal error',(candidate/prior).toFixed(3))
  return media(key,avif,'avif')
}
let pixels=0,originals=0
async function compile(key,i){
  const input=await readFile('public/'+photoFile(key))
  const region=photoRegions[key]
  const source=sharp(input).autoOrient()
  const info=await source.metadata()
  const {width,height}=info.autoOrient
  originals+=input.length
  pixels+=width*height
  const id=cache+'/'+key+'-'+hash(recipe+hash(input)+JSON.stringify(region))
  const cached=async(suffix,create,ext='webp')=>{
    const filename=id+suffix+'.'+ext
    try{return await readFile(filename)}
    catch(e){if(e.code!=='ENOENT')throw e}
    const data=await create()
    await writeFile(filename,data)
    return data
  }
  const street=i<keys.length
  const normal=key.endsWith('-normal'),base=i>=keys.length+photos.length
  const limit=street?1280:base?1024:1536
  const encode=(image,edge,quality)=>image.resize({width:edge,height:edge,fit:'inside',withoutEnlargement:true})
    .webp({quality,effort:4,smartSubsample:!normal}).toBuffer()
  const full=await cached('full',()=>encode(source.clone(),limit,normal?88:street?80:84))
  const file=await media(key,full)
  const avif=normal?await smallerNormal(key,source,full,cached):undefined
  let detail=file,aspect
  if(street){
    let texture=full
    if(region){
      const [u,v,w,h]=region
      const left=Math.floor(u*width),top=Math.floor(v*height)
      const rect={left,top,width:Math.min(width,Math.ceil((u+w)*width))-left,height:Math.min(height,Math.ceil((v+h)*height))-top}
      texture=await cached('crop',()=>encode(source.clone().extract(rect),1280,85))
      detail=await media(key+'-cut',texture)
    }
    const dims=await sharp(texture).metadata()
    aspect=Number((dims.width/dims.height).toFixed(4))
    const tile=await sharp(texture).resize(size,size,{fit:'fill'}).removeAlpha().raw().toBuffer()
    thumbs[i]={input:tile,raw:{width:size,height:size,channels:3},left:i%cols*size,top:Math.floor(i/cols)*size}
  }
  files[key]={file,...(avif?{avif}:{}),...(detail!==file?{detail}:{}),...(street?{tile:i,aspect}:{})}
}
let next=0
await Promise.all(Array.from({length:Math.min(5,Math.max(2,availableParallelism()-1))},async()=>{
  while(next<entries.length){
    const i=next++
    await compile(entries[i],i)
    if(i%100===0)console.log('Prepared',i+1,'of',entries.length,'images')
  }
}))
const sheet=await sharp({create:{width:size*cols,height:size*Math.ceil(keys.length/cols),channels:3,background:'#9e9383'}})
  .composite(thumbs).webp({quality:71,effort:4}).toBuffer()
const atlas=await media('preview',sheet)
const manifest={atlas,size,cols,files:Object.fromEntries(entries.map(k=>[k,files[k]]))}
const html=await readFile(out+'/index.html','utf8')
// Local filenames only. No third-party image service or analytics at runtime.
// The opening photograph is also a required City Gate texture. Use its
// fingerprinted URL for both so the browser only needs one copy.
// Start the largest critical resources while the program is in flight.
// Preload one format per image. Browsers without AVIF support skip that
// hint and let the picture element load its ordinary WebP fallback.
const early=[files.bridge.file,atlas,...['rough-normal','street-normal'].map(k=>files[k].avif??files[k].file)]
const hints=early.map(file=>'<link rel="preload" as="image" type="image/'+file.split('.').at(-1)+'" href="./'+file+'">').join('')
const splash=hints+`<style>
#loader{background:linear-gradient(#0d23363d,#061c2bbf 48%,#071e2ab8),url("./${files.bridge.file}") center/cover;color:#fff9ec;text-shadow:0 2px 14px #0a1e2299}
#loader .credit{position:absolute;bottom:max(18px,env(safe-area-inset-bottom));right:20px;color:inherit;font:11px/1.6 system-ui;letter-spacing:.015em;text-underline-offset:3px}
</style>`
const credit='<a class="credit" href="./sources.txt" target="_blank" rel="noopener">City Gate · Matthew Axiak · CC BY-SA 4.0</a>'
await writeFile(out+'/index.html',html.replace('</head>',splash+'<script>globalThis.playValletta='+JSON.stringify(manifest)+'</script></head>').replace('</small>','</small>'+credit))
for(const file of ['walk.geojson','peninsula.json','blocks.json','licenses.txt','landmarks.txt','play-valletta-share.jpg','feedback.html'])
  await copyFile('public/'+file,out+'/'+file)
const notes=await readFile('public/sources.txt','utf8')
await writeFile(out+'/sources.txt',notes+'\nWEB EDITION\nPlay Valletta uses resized WebP copies, preview tiles and selected detail crops. Original filenames and author credits above correspond by image key. Image derivatives retain their respective source licences. Full originals and model code are available at https://github.com/philipmeng/play-valletta\n')
await writeFile(out+'/.nojekyll','')
const stats=async path=>(await stat(out+'/'+path)).size
const sum=async names=>(await Promise.all(names.map(stats))).reduce((a,b)=>a+b,0)
const baseKeys=entries.slice(keys.length).filter(k=>!['opera4','barrakka-gallery','barrakka-battery-15'].includes(k))
const sizes={originals,pixels,preview:sheet.length,shared:await sum(baseKeys.map(k=>files[k].avif??files[k].file)),
  sharedWebP:await sum(baseKeys.map(k=>files[k].file)),media:await sum((await readdir(out+'/media')).map(k=>'media/'+k))}
console.log('Web image measurements (bytes, original pixel count)',JSON.stringify(sizes))
