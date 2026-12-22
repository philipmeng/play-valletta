// Run after build:web. Keep the server and database outside the public tree.
import {readFile,mkdir,cp,writeFile,rename,stat} from 'node:fs/promises'
import {resolve,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

const root=fileURLToPath(new URL('..',import.meta.url))
const dest=resolve(process.argv[2]||join(root,'worker-dist'))
const web=resolve(process.argv[3]||join(root,'web-dist'))
const read=file=>readFile(file,'utf8')
assert.notEqual(dest,web)
const [index,feedback,source]=await Promise.all([read(join(web,'index.html')),read(join(web,'feedback.html')),read(join(root,'server/worker.js'))])
assert(index.includes('og:image')&&feedback.includes('/api/feedback')&&source.includes('/*HTML_DOCUMENTS*/{}'))
const docs="const mainPage="+JSON.stringify(index)+", feedbackPage="+JSON.stringify(feedback)+";\n"
const code=docs+source.replace('/*HTML_DOCUMENTS*/{}',"{'/':mainPage,'/index.html':mainPage,'/feedback':feedbackPage,'/feedback/':feedbackPage,'/feedback.html':feedbackPage}")
const stage=dest+'.stage-'+process.pid
await mkdir(join(stage,'server'),{recursive:true})
await cp(web,join(stage,'client'),{recursive:true,filter:path=>!path.endsWith('/.nojekyll')})
await writeFile(join(stage,'server/index.js'),code)
if(await stat(dest).catch(()=>null))await rename(dest,dest+'.previous-'+Date.now())
await rename(stage,dest)
console.log('Worker with private feedback and static game ready in',dest)
