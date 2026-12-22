// Mounted alongside the game assets. No public route reads player submissions.
const maxBody=10240
// A short, per-isolate burst limit keeps one client from flooding the inbox.
// Only the host-supplied address is used. It is never stored in D1 or mailed.
const bursts=new Map()
function throttled(request,id){
  const address=request.headers.get('CF-Connecting-IP')
  if(!address)return false
  const now=Date.now()
  let burst=bursts.get(address)
  if(!burst||now>=burst.until){
    if(bursts.size>=512)bursts.delete(bursts.keys().next().value)
    burst={until:now+60000,ids:new Set()}
    bursts.set(address,burst)
  }
  if(burst.ids.has(id))return false
  if(burst.ids.size>=6)return true
  burst.ids.add(id)
  return false
}
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
const reply=(status,headers={})=>Response.json({ok:status===201||status===200},{
  status,headers:{'Cache-Control':'no-store',...headers}
})
// Keep the recipient in the host's private configuration. No visitor-supplied
// values are used as mail headers, destinations, or FormSubmit control fields.
async function sendNotice(env,id,topic,message){
  if(!env.FEEDBACK_RECIPIENT)return
  let status='unconfirmed'
  try{
    const kind={note:'Note',bug:'Problem',idea:'Idea'}[topic]
    const result=await fetch('https://formsubmit.co/ajax/'+env.FEEDBACK_RECIPIENT,{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(28000),
      headers:{'Content-Type':'application/json',Accept:'application/json',
        'User-Agent':'PlayValletta-Feedback/1.0 (+https://playvalletta.com/feedback)',
        Origin:'https://playvalletta.com',Referer:'https://playvalletta.com/feedback'},
      body:JSON.stringify({_subject:'Play Valletta feedback · '+kind,_url:'https://playvalletta.com/feedback',
        _template:'table',_captcha:'false',topic:kind,message})
    })
    const answer=await result.json()
    if(result.ok&&(answer.success===true||answer.success==='true'))status='accepted'
    else{
      // Store only a bounded reason code, never third-party response text.
      const reason=String(answer.message??answer.error??'')
      if(/activat|confirm/i.test(reason))status='activation'
      else {
        const category=[['web server|refer+er|origin','origin'],['captcha|bot|spam','filter'],
          ['invalid|email address','address'],['limit|too many','limit'],['denied|blocked|forbidden','denied'],
          ['post method|method=|request method','method'],['temporar|try again|unavailable','temporary']]
          .find(([pattern])=>new RegExp(pattern,'i').test(reason))?.[1]??'other'
        status='rejected-'+result.status+'-'+category
      }
    }
  }catch{
    // An interrupted request may already have reached the mail service.
    // Preserve the original in D1 without generating duplicate notifications.
  }
  await env.DB.prepare("UPDATE feedback SET delivery=?,attempted_at=CURRENT_TIMESTAMP WHERE id=?").bind(status,id).run()
}
async function submit(request,env,url,ctx){
  if(request.method!=='POST')return reply(405,{Allow:'POST'})
  const origin=request.headers.get('Origin')
  if(![url.origin,'https://playvalletta.com','https://play-valletta.philipmeng.chatgpt.site'].includes(origin)||
    !['same-origin',null].includes(request.headers.get('Sec-Fetch-Site')))return reply(403)
  if(request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase()!=='application/json')return reply(415)
  if(!request.body)return reply(400)
  if(Number(request.headers.get('Content-Length'))>maxBody)return reply(413)
  let data
  try{
    const reader=request.body.getReader(),decoder=new TextDecoder('utf-8',{fatal:true})
    let text='',length=0
    for(;;){
      const {done,value}=await reader.read()
      if(done)break
      length+=value.byteLength
      if(length>maxBody){reader.cancel().catch(()=>{});return reply(413)}
      text+=decoder.decode(value,{stream:true})
    }
    data=JSON.parse(text+decoder.decode())
  }catch{return reply(400)}
  const {id,topic,message,website}=data??{}
  if(typeof id!=='string'||!uuid.test(id)||!['note','idea','bug'].includes(topic)||website||
     typeof message!=='string'||message.length>1500||!message.trim()||message.includes('\0'))return reply(400)
  if(throttled(request,id))return reply(429,{'Retry-After':'60'})
  try{
    // The rolling cap and insert are one operation. Retries use the same random
    // id so a lost response never creates duplicate submissions.
    const result=await env.DB.prepare(
      "INSERT INTO feedback (id,topic,message) SELECT ?,?,? WHERE (SELECT count(*) FROM feedback WHERE created_at>=datetime('now','-1 minute'))<120 ON CONFLICT(id) DO NOTHING"
    ).bind(id,topic,message.trim()).run()
    if(!result.success) return reply(503)
    if(result.meta.changes===1){
      if(env.FEEDBACK_RECIPIENT)ctx.waitUntil(sendNotice(env,id,topic,message.trim()))
      return reply(201)
    }
    const duplicate=await env.DB.prepare('SELECT 1 AS saved FROM feedback WHERE id=? AND topic=? AND message=?').bind(id,topic,message.trim()).first()
    return duplicate?reply(200):reply(429,{'Retry-After':'60'})
  }catch{return reply(503)}
}
export default {
  async fetch(request,env,ctx){
    const url=new URL(request.url)
    if(url.pathname==='/api/feedback')return submit(request,env,url,ctx)
    if(url.pathname.startsWith('/api/'))return reply(404)
    if(request.method!=='GET'&&request.method!=='HEAD')return reply(405,{Allow:'GET, HEAD'})
    const html=documents[url.pathname]
    if(typeof html==='string'){
      return new Response(request.method==='HEAD'?null:html,{headers:{
        'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache',
        'Content-Security-Policy':"frame-ancestors 'self'",'X-Content-Type-Options':'nosniff'
      }})
    }
    return env.ASSETS?env.ASSETS.fetch(request):new Response('Not found',{status:404})
  }
}
// The release builder inserts two small HTML documents for the Worker routes.
// The large media files, fonts and bundle remain ordinary static assets.
const documents=/*HTML_DOCUMENTS*/{}
