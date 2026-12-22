// Read a single image at a time. The full HTML can exceed V8's string limit.
import {createReadStream,readFileSync,readdirSync} from 'node:fs'
import {createInterface} from 'node:readline'
import assert from 'node:assert/strict'

const file=process.argv[2]||'../Play Valletta.html'
const lines=createInterface({input:createReadStream(file),crlfDelay:Infinity})
const pending=new Set(readdirSync('dist').filter(n=>/\.(jpg|webp)$/.test(n)))
const total=pending.size
let shell=false,unpacker=false,closed=false
for await(const line of lines){
  if(!line.startsWith('<script type="application/octet-stream"')){
    if(line.includes('<script type="module">globalThis.vallettaCredits='))shell=true
    if(line.includes('globalThis.vallettaAssets=Object.create(null);function unpackPhoto()'))unpacker=true
    if(line.trim()==='</body></html>')closed=true
    continue
  }
  assert(shell&&unpacker&&!closed,'Image outside the game shell')
  const tag=line.match(/^<script type="application\/octet-stream" data-key="([\w-]+)">data:image\/(jpeg|webp);base64,/)
  const end='</script><script>unpackPhoto()</script>'
  assert(tag&&line.endsWith(end),'Malformed portable image')
  const name=tag[1]+(tag[2]==='jpeg'?'.jpg':'.webp')
  assert(pending.delete(name),'Unexpected or duplicate photo '+name)
  const bytes=Buffer.from(line.slice(tag[0].length,-end.length),'base64')
  assert(bytes.equals(readFileSync('dist/'+name)),'Image differs from the built game '+name)
}
assert(shell&&unpacker&&closed,'Incomplete portable document')
assert(total>0&&!pending.size,'Missing photos '+[...pending].join(', '))
console.log('All '+total+' embedded images match the built game byte for byte.')
