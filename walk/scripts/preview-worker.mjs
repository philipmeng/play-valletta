// Local-only smoke test using Node 22's in-memory SQLite and the real Worker.
import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {resolve,extname,sep} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {Readable} from 'node:stream'
const root=fileURLToPath(new URL('..',import.meta.url))
const dist=resolve(process.argv[2]||root+'worker-dist'),client=dist+'/client'
const {default:worker}=await import(pathToFileURL(dist+'/server/index.js'))
const db=new DatabaseSync(':memory:')
for(const name of readdirSync(root+'server/drizzle').filter(x=>x.endsWith('.sql')).sort())db.exec(readFileSync(root+'server/drizzle/'+name,'utf8'))
export const DB={prepare:sql=>({bind:(...args)=>({run:()=>({success:true,meta:db.prepare(sql).run(...args)}),first:()=>db.prepare(sql).get(...args)})})}
const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.woff2':'font/woff2','.avif':'image/avif','.webp':'image/webp','.json':'application/json'}
const ASSETS={fetch(request){
  const path=resolve(client,'.'+new URL(request.url).pathname)
  if(!path.startsWith(client+sep)||!existsSync(path))return new Response('Missing',{status:404})
  return new Response(readFileSync(path),{headers:{'Content-Type':mime[extname(path)]||'text/plain'}})
}}
const server=createServer(async(req,res)=>{
  try{
    const request=new Request('http://'+req.headers.host+req.url,{method:req.method,headers:req.headers,...(req.method==='POST'?{body:Readable.toWeb(req),duplex:'half'}:{})})
    const out=await worker.fetch(request,{DB,ASSETS})
    res.writeHead(out.status,Object.fromEntries(out.headers))
    res.end(Buffer.from(await out.arrayBuffer()))
  }catch{res.writeHead(500);res.end()}
})
server.listen(5197,'127.0.0.1',()=>console.log('http://127.0.0.1:5197/'))
