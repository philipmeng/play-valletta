import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync,readdirSync} from 'node:fs'
import worker from '../server/worker.js'
const site='https://playvalletta.com'
const endpoint=site+'/api/feedback'
const sample={id:'9c7d9209-9d51-4738-971f-0cbed82689a3',topic:'bug',message:' Phone view · City Gate '}

function fixture(){
  const sqlite=new DatabaseSync(':memory:')
  const path=new URL('../server/drizzle/',import.meta.url)
  for(const file of readdirSync(path).filter(f=>f.endsWith('.sql')).sort())sqlite.exec(readFileSync(new URL(file,path),'utf8'))
  const env={DB:{prepare:sql=>({bind:(...args)=>({
    run:()=>({success:true,meta:sqlite.prepare(sql).run(...args)}),
    first:()=>sqlite.prepare(sql).get(...args)
  })})}}
  const jobs=[],ctx={waitUntil:work=>jobs.push(work)}
  const send=(data=sample,headers={})=>worker.fetch(new Request(endpoint,{method:'POST',headers:{Origin:site,'Content-Type':'application/json',...headers},body:typeof data==='string'?data:JSON.stringify(data)}),env,ctx)
  return {env,sqlite,send,jobs}
}
test('a retry saves one submission, with no public read endpoint',async()=>{
  const {env,sqlite,send}=fixture()
  assert.equal((await send()).status,201)
  assert.equal((await send()).status,200)
  const rows=sqlite.prepare('SELECT * FROM feedback').all()
  assert.equal(rows.length,1)
  assert.equal(rows[0].message,sample.message.trim())
  assert.equal(rows[0].topic,'bug')
  assert.equal((await send({...sample,message:'changed'})).status,429)
  const result=await worker.fetch(new Request(endpoint),env)
  assert.equal(result.status,405)
  assert.equal(result.headers.get('cache-control'),'no-store')
  assert.deepEqual(await result.json(),{ok:false})
})
test('non-JSON, oversized, automated, malformed and cross-origin posts cannot save',async()=>{
  const {send,sqlite}=fixture()
  for(const data of ['{','null',{...sample,message:' '},{...sample,message:3},{...sample,message:'x'.repeat(1501)},{...sample,topic:'other'},{...sample,website:'spam'},{...sample,id:'not a uuid'}])
    assert.equal((await send(data)).status,400)
  assert.equal((await send('x'.repeat(10241))).status,413)
  assert.equal((await send(sample,{Origin:site+'.example.org'})).status,403)
  assert.equal((await send(sample,{'Sec-Fetch-Site':'cross-site'})).status,403)
  assert.equal((await send(sample,{'Content-Type':'text/plain'})).status,415)
  assert.equal(sqlite.prepare('SELECT count(*) AS n FROM feedback').get().n,0)
})
test('an unavailable database never produces a false success',async()=>{
  const {env,send}=fixture()
  delete env.DB
  assert.equal((await send()).status,503)
})
test('only the first accepted submission triggers email and delivery state stays private',async t=>{
  const {env,sqlite,jobs,send}=fixture()
  env.FEEDBACK_RECIPIENT='owner@example.org'
  const calls=t.mock.method(globalThis,'fetch',async()=>Response.json({success:'true'}))
  const out=await send({...sample,_cc:'visitor@example.org',_subject:'override'})
  assert.equal(out.status,201)
  assert.deepEqual(await out.json(),{ok:true})
  await Promise.all(jobs)
  assert.equal((await send()).status,200)
  assert.equal(calls.mock.callCount(),1)
  const [address,request]=calls.mock.calls[0].arguments
  assert.equal(address,'https://formsubmit.co/ajax/owner@example.org')
  const sent=JSON.parse(request.body)
  assert.equal(sent.message,sample.message.trim())
  assert.equal(sent.reference,undefined)
  assert.equal(sent._cc,undefined)
  assert.equal(sent._subject,'Play Valletta feedback · Problem')
  assert.equal(sqlite.prepare('SELECT delivery FROM feedback').get().delivery,'accepted')
})
test('mail diagnostics keep only a fixed category and no provider response text',async t=>{
  const {env,sqlite,jobs,send}=fixture()
  env.FEEDBACK_RECIPIENT='owner@example.org'
  t.mock.method(globalThis,'fetch',async()=>Response.json({success:'false',message:'Open via a web server. Private data follows.'}))
  await send()
  await Promise.all(jobs)
  assert.equal(sqlite.prepare('SELECT delivery FROM feedback').get().delivery,'rejected-200-origin')
})
test('mail relay timeouts and pending activation still leave a readable private report',async t=>{
  const {env,sqlite,jobs,send}=fixture()
  env.FEEDBACK_RECIPIENT='owner@example.org'
  let i=0
  t.mock.method(globalThis,'fetch',async()=>{
    if(i++===0)throw Error('timeout')
    return Response.json({success:'false',message:'This form needs Activation.'})
  })
  for(const id of [sample.id,crypto.randomUUID()])assert.equal((await send({...sample,id})).status,201)
  await Promise.all(jobs)
  assert.deepEqual(sqlite.prepare('SELECT delivery FROM feedback ORDER BY rowid').all().map(r=>r.delivery),['unconfirmed','activation'])
})
test('the mobile form is independent of the game and the share art is valid',async()=>{
  const page=readFileSync(new URL('../public/feedback.html',import.meta.url),'utf8')
  assert(!/src=|@import|playValletta|@stanford|@gmail/.test(page))
  const {default:sharp}=await import('sharp')
  const image=await sharp(readFileSync(new URL('../public/play-valletta-share.jpg',import.meta.url))).metadata()
  assert.deepEqual([image.format,image.width,image.height],['jpeg',1200,630])
})
test('bursts are limited without saving addresses or blocking a retry',async()=>{
  const {send,sqlite}=fixture()
  const headers={'CF-Connecting-IP':'192.0.2.1'}
  for(let i=0;i<6;i++)assert.equal((await send({...sample,id:i?crypto.randomUUID():sample.id},headers)).status,201)
  assert.equal((await send({...sample,id:crypto.randomUUID()},headers)).status,429)
  assert.equal((await send(sample,headers)).status,200)
  assert(!JSON.stringify(sqlite.prepare('SELECT * FROM feedback').all()).includes('192.0.2.1'))
})
