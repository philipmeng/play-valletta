import {parisotRing,parisotCuts} from '../src/parisot.js'
import test, { before } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import * as T from 'three'
import { createHash } from 'node:crypto'
import { photos,photoNote } from '../src/photos.js'
import { World, photoRegions } from '../src/world.js'
import { buildGate } from '../src/gate.js'
import { buildStreet } from '../src/architecture.js'
import { buildCity } from '../src/city.js'
import { buildGardens } from '../src/gardens.js'
import { buildPeople, cathedralLanes } from '../src/people.js'
import { Soundscape } from '../src/audio.js'
import { allowed, along, area, collision, dist, ground, length, move, project, route, stops, squarePath,squareExit } from '../src/route.js'

// Headless fixture. The browser paints text and loads JPEGs, but the actual
// geometry, mesh batching, animation callbacks and movement code all run here.
function canvas() {
  const noop = () => {}
  const gradient = () => ({ addColorStop: noop })
  const ctx = { createRadialGradient: gradient, createLinearGradient: gradient, measureText: text => ({ width: text.length * 42 }) }
  for (const operation of [
    'arc', 'beginPath', 'bezierCurveTo', 'clearRect', 'clip', 'closePath', 'ellipse', 'fill', 'fillRect',
    'fillText', 'lineTo', 'moveTo', 'quadraticCurveTo', 'rect', 'restore', 'rotate',
    'save', 'scale', 'setTransform', 'stroke', 'strokeRect', 'strokeText', 'transform', 'translate'
  ]) ctx[operation] = noop
  return { getContext: () => ctx }
}

let world
before(() => {
  const original = globalThis.document
  const load = T.TextureLoader.prototype.load
  try {
    globalThis.document = { createElement: canvas }
    T.TextureLoader.prototype.load = url => {
      assert.ok(statSync(new URL('../public/' + url, import.meta.url)).size > 0, 'Missing texture ' + url)
      return new T.Texture()
    }
    world = new World(new T.Scene())
    world.camera = new T.PerspectiveCamera()
    for (const build of [buildGate, buildStreet, buildCity, buildGardens, buildPeople]) {
      build(world)
      world.flush()
    }
    // Match draw() before the first frame. Boats are authored at local zero
    // and get their world transform when their simulation callback first runs.
    world.camera.position.set(0, 1.68, 0)
    for (const tick of world.callbacks) tick(0, 0)
  } finally {
    T.TextureLoader.prototype.load = load
    if (original === undefined) delete globalThis.document
    else globalThis.document = original
  }
})

function location(p) {
  return `${p.d.toFixed(2)} m at (${p.x.toFixed(2)}, ${p.z.toFixed(2)})`
}

test('the 473 m guide runs from City Gate to the Grand Harbour terrace', () => {
  assert.ok(Math.abs(length - 472.96) < .5, 'Unexpected guide length ' + length)
  assert.equal(ground(0, 0), 0)
  assert.equal(ground(186.65, 293.9), 6)
  assert.ok(dist(along(-1), { x: 0, z: 0 }) < .01)
  assert.ok(dist(along(length + 1), { x: 186.65, z: 293.9 }) < .01)
  for (const [i, p] of route.entries()) {
    if (i) assert.ok(p.d > route[i - 1].d, 'Duplicate vertex ' + i)
    assert.ok(dist(p, along(p.d)) < 1e-6, location(p))
    assert.ok(Math.abs(project(p).d - p.d) < 1e-6, location(p))
  }
})

test('all seven landmark spawns are permitted, unobstructed and in the right area', () => {
  assert.deepEqual(stops.map(s => s.title), [
    'City Gate', 'Parliament House', 'Royal Opera House', 'South Street',
    'Castille Square', 'Upper Barrakka Gardens', 'Grand Harbour'
  ])
  for (const [i, stop] of stops.entries()) {
    const p = stop.view??along(stop.d)
    assert.equal(area(stop.d), i, stop.title)
    assert.ok(allowed(p), stop.title)
    assert.equal(collision(p, world.colliders), null, stop.title)
    assert.ok([stop.yaw, stop.pitch, ground(p.x, p.z)].every(Number.isFinite), stop.title)
    assert.ok(Math.abs(project(p).d - stop.d) < 1e-5, stop.title)
  }
})

test('ordinary player movement follows the guide forwards and back without correction', () => {
  const steps = Math.ceil(length / .1)
  const player = along(0)
  let last = along(0)
  for (const direction of [1, -1]) {
    for (let k = 1; k <= steps; k++) {
      const target = along(length * (direction === 1 ? k : steps - k) / steps)
      // Apply the planned displacement, never teleport or snap back to the guide.
      move(player, target.x - last.x, target.z - last.z, world.colliders)
      assert.ok(dist(player, target) < 1e-5, 'Movement blocked at ' + location(target))
      assert.ok(allowed(player), location(target))
      assert.equal(collision(player, world.colliders), null, location(target))
      assert.ok(Math.abs(ground(target.x, target.z) - ground(last.x, last.z)) < .06,
        'Abrupt floor change at ' + location(target))
      last = target
    }
  }
})

test('large movements stop at railings, gate shoulders and the harbour boundary', () => {
  const tryMove = (d, dx, dz) => {
    const p = along(d)
    move(p, dx, dz, world.colliders)
    assert.ok(allowed(p), location(p))
    assert.equal(collision(p, world.colliders), null, location(p))
    return p
  }
  for (const side of [-1, 1]) {
    const bridge = tryMove(16, 0, side * 40)
    assert.ok(side * (bridge.z - .8) > 4.8 && side * (bridge.z - .8) < 5.6)
    const gate = tryMove(36, 0, side * 18)
    assert.ok(side * (gate.z - .8) > 3 && side * (gate.z - .8) < 4)
  }
  assert.ok(tryMove(length, 0, 25).z < 295)
  assert.ok(Math.abs(tryMove(0, -35, 0).x+35)<1e-5)
  const rim=tryMove(0,-79,0)
  assert.ok(rim.x< -44&&rim.x> -47,'Crossed the rim of Triton Fountain')

  // A large diagonal command must slide along a thin barrier, not tunnel through it.
  const fixture = new World(new T.Scene(), {})
  fixture.fence(55, 3, 90, 3, .06)
  const p = { x: 58, z: 0 }
  move(p, 17, 9, fixture.colliders)
  assert.ok(Math.abs(p.x - 75) < 1e-6 && p.z > 2.4 && p.z < 2.66)
})

// Index samples, not meshes. This lets us check the real triangles beneath
// each footfall without running thousands of whole-city raycasts.
function probePath(scene) {
  const stride = .2, cell = 2
  const samples = [], grid = new Map()
  const down = new T.Vector3(0, -1, 0)
  const key = (i, j) => i + ',' + j
  for (let k = 0; k <= Math.ceil(length / stride); k++) {
    const p = along(stride * k), y = ground(p.x, p.z), q = along(stride * (k + 1))
    const travel = new T.Vector3(q.x - p.x, ground(q.x, q.z) - y, q.z - p.z)
    const sample = {
      ...p, y, support: Infinity, obstruction: null,
      ray: new T.Ray(new T.Vector3(p.x, y + 2, p.z), down),
      run: travel.length(),
      across: new T.Ray(new T.Vector3(p.x, y + 1.53, p.z), travel.normalize())
    }
    samples.push(sample)
    const id = key(Math.floor(p.x / cell), Math.floor(p.z / cell))
    if (!grid.has(id)) grid.set(id, [])
    grid.get(id).push(sample)
  }
  const bounds = new T.Box3().setFromPoints(samples).expandByScalar(stride)
  const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3()
  const hit = new T.Vector3(), normal = new T.Vector3()
  scene.updateMatrixWorld(true)
  scene.traverse(mesh => {
    if (!mesh.isMesh || mesh.isInstancedMesh || mesh.material.transparent || mesh.material.alphaTest) return
    const { position } = mesh.geometry.attributes, index = mesh.geometry.index?.array
    for (let k = 0; k < (index?.length ?? position.count); k += 3) {
      a.fromBufferAttribute(position, index ? index[k] : k).applyMatrix4(mesh.matrixWorld)
      b.fromBufferAttribute(position, index ? index[k+1] : k+1).applyMatrix4(mesh.matrixWorld)
      c.fromBufferAttribute(position, index ? index[k+2] : k+2).applyMatrix4(mesh.matrixWorld)
      const low = Math.min(a.y, b.y, c.y), high = Math.max(a.y, b.y, c.y)
      if (low > bounds.max.y + 2 || high < bounds.min.y) continue
      const i0 = Math.floor(Math.max(bounds.min.x, Math.min(a.x, b.x, c.x) - stride) / cell)
      const i1 = Math.floor(Math.min(bounds.max.x, Math.max(a.x, b.x, c.x) + stride) / cell)
      const j0 = Math.floor(Math.max(bounds.min.z, Math.min(a.z, b.z, c.z) - stride) / cell)
      const j1 = Math.floor(Math.min(bounds.max.z, Math.max(a.z, b.z, c.z) + stride) / cell)
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
        const bucket = grid.get(key(i, j))
        if (!bucket) continue
        T.Triangle.getNormal(a, b, c, normal)
        for (const p of bucket) {
          if (high < p.y - .14 || low > p.y + 2) continue
          if (p.ray.intersectTriangle(a, b, c, false, hit)) {
            const h = hit.y - p.y
            if (Math.abs(normal.y) > .65) p.support = Math.min(p.support, Math.abs(h))
            if (h > .19 && h < 1.96) p.obstruction = mesh.name || mesh.material.name || 'solid mesh'
          }
          // A downward probe alone would miss a perfectly vertical wall.
          if (low < p.y + 1.59 && high > p.y + 1.47 &&
              p.across.intersectTriangle(a, b, c, false, hit) && hit.distanceTo(p.across.origin) <= p.run + .0001) {
            p.obstruction = mesh.name || mesh.material.name || 'wall'
          }
        }
      }
    }
  })
  return samples
}

test('rendered pavement supports the guide with clear headroom every 20 cm', t => {
  const samples = probePath(world.scene)
  for (const p of samples) {
    assert.ok(p.support < .08, 'Missing or misaligned ground at ' + location(p))
    assert.equal(p.obstruction, null, 'Solid geometry at ' + location(p))
  }
  const maxError = Math.max(...samples.map(p => p.support))
  t.diagnostic(`${samples.length} probes, maximum support error ${(100 * maxError).toFixed(2)} cm`)
})

test('animated geometry remains finite and within its instance buffers at every stop', () => {
  for (const p of [...stops.map(s=>along(s.d)),...details.slice(20).map(s=>({...s.view,d:s.d}))]) {
    world.camera.position.set(p.x, ground(p.x, p.z) + 1.68, p.z)
    for (const time of [0, 12.65, 84.7]) {
      for (const tick of world.callbacks) tick(time, 1 / 60)
      let visible = 0
      world.scene.traverse(mesh => {
        if (!mesh.isInstancedMesh || !mesh.visible) return
        assert.ok(mesh.count <= mesh.instanceMatrix.count, mesh.name)
        assert.ok(mesh.instanceMatrix.array.every(Number.isFinite), mesh.name)
        if(mesh.name.startsWith('Pedestrians'))visible += mesh.count
      })
      assert.ok(visible > 0, 'No pedestrians at ' + location(p))
    }
  }
})

// Stub only the Web Audio graph. The production synthesizers still write to
// actual Float32Arrays, including the delayed crowd and bell generation.
test('sound buffers stay finite, mute stops events, and one salute cannot fire twice', async () => {
  const buffers = [], events = []
  const prior = globalThis.AudioContext
  function node() {
    const n = {
      connect: target => target,
      disconnect() {},
      start(time) {
        assert.ok(Number.isFinite(time))
        events.push(this.buffer)
      }
    }
    for (const key of ['gain','frequency','Q','pan','playbackRate','threshold','knee','ratio','attack','release']) {
      n[key] = { cancelScheduledValues() {}, setTargetAtTime(v) { assert.ok(Number.isFinite(v)) } }
    }
    return n
  }
  class AudioFixture {
    currentTime = 0
    sampleRate = 48000
    state = 'suspended'
    destination = node()
    createGain = node
    createBufferSource = node
    createStereoPanner = node
    createBiquadFilter = node
    createConvolver = node
    createDynamicsCompressor = node
    async resume() { this.state = 'running' }
    async suspend() { this.state = 'suspended' }
    async close() { this.state = 'closed' }
    createBuffer(n, frames, hz) {
      const channels = Array.from({ length: n }, () => new Float32Array(frames))
      buffers.push(...channels)
      return { duration: frames / hz, getChannelData: i => channels[i] }
    }
  }
  const sound = new Soundscape()
  try {
    globalThis.AudioContext = AudioFixture
    sound.setEnabled(true)
    assert.equal(sound.ctx?.state, 'running')
    // The long samples are made outside the initial input handler.
    await new Promise(resolve => setTimeout(resolve, 550))
    assert.ok(sound.bell && sound.beds.some(b => b.kind === 'voices'))
    for (const channel of buffers) {
      assert.ok(channel.every(Number.isFinite), 'Non-finite synthesized audio sample')
      assert.ok(channel.some(value => value !== 0), 'Entirely silent sample')
    }
    const beforeWalking = events.length
    for (let frame = 0; frame < 180; frame++) {
      sound.ctx.currentTime = frame / 60
      sound.update(1 / 60, length * frame / 179, 1.6, 0, sound.ctx.currentTime)
    }
    assert.ok(events.length > beforeWalking)
    sound.shutter()
    const beforeShot = events.length
    sound.salute()
    assert.ok(events.length > beforeShot)
    const afterShot = events.length
    sound.salute()
    assert.equal(events.length, afterShot)
    sound.pause(true)
    sound.shutter()
    sound.update(1 / 60, length, 2, 0, 5)
    assert.equal(events.length, afterShot)
    sound.pause(false)
    sound.shutter()
    assert.equal(events.length, afterShot + 1)
    sound.setEnabled(false)
    sound.shutter()
    assert.equal(events.length, afterShot + 1)
  } finally {
    clearTimeout(sound.suspendTimer)
    if (prior === undefined) delete globalThis.AudioContext
    else globalThis.AudioContext = prior
  }
})

test('all stop photos and surface sources match their recorded hashes and credits', () => {
  const inventory=JSON.parse(readFileSync(new URL('../../planning/photo-sources.json',import.meta.url),'utf8'))
  const credits=readFileSync(new URL('../public/sources.txt',import.meta.url),'utf8')
  assert.equal(photos.length,8)
  for(const [i,p] of photos.entries()){
    const bytes=readFileSync(new URL('../public/'+p.key+'.jpg',import.meta.url))
    assert.equal(inventory[i].sha256,createHash('sha256').update(bytes).digest('hex'),p.key)
    assert.ok(credits.includes(p.url)&&credits.includes(p.author),p.key)
    if(i<stops.length){
      const html=photoNote(i)
      assert.ok(html.includes(p.key+'.jpg')&&html.includes(p.date)&&html.includes(p.url))
    }
  }
})

test('the square viewpoint faces the photographed entrance and has a walkable return around the fountain',()=>{
  const eye=stops[4].view
  const start=new T.Vector3(eye.x,ground(eye.x,eye.z)+1.68,eye.z)
  const door=new T.Vector3(152.5,10.88,144.3)
  const dir=door.clone().sub(start).normalize()
  world.scene.updateMatrixWorld(true)
  const sight=new T.Raycaster(start,dir,.1,45).intersectObjects(world.groups,false)
  assert.ok(sight.length>0)
  assert.equal(sight[0].object.material.name,'auberge')
  assert.ok(sight[0].point.distanceTo(door)<.6)
  const player={...eye}
  const total=squarePath.at(-1).d
  for(let i=1;i<=400;i++){
    const p=along(total*i/400,squarePath)
    assert.ok(allowed(p))
    assert.equal(collision(p,world.colliders,.63),null,location(p))
    assert.ok(dist(p,{x:126.96,z:142.42})>3.55)
    const prev=along(total*(i-1)/400,squarePath)
    move(player,p.x-prev.x,p.z-prev.z,world.colliders)
    assert.ok(dist(player,p)<1e-5)
  }
  assert.ok(dist(player,along(squareExit))<1e-6)
})

test('the opera arch is set behind the stonework and the photo-mapped walls have valid textures',()=>{
  const ray=new T.Raycaster(new T.Vector3(142.4,.52,2),new T.Vector3(0,0,1),0,10)
  const [entry]=ray.intersectObjects(world.groups,false)
  assert.ok(entry&&entry.point.z>9.95,'An outer wall conceals the arched gates')
  for(const key of ['rustication','auberge','fins','gatePhoto']){
    const pieces=world.groups.filter(g=>g.material===world.mats[key])
    assert.ok(pieces.length>0,key)
    for(const mesh of pieces){
      const uv=mesh.geometry.attributes.uv.array
      assert.ok(uv.every(v=>Number.isFinite(v)&&v>=0&&v<=1),key)
    }
  }
  assert.ok(world.mats.paving.republic.isTexture)
})

import {details,buildingGroups,buildingView,locationAt,restorePoint} from '../src/explore.js'
import {republicCuts} from '../src/museumRow.js'
import {streetPhotos,photoFile} from '../src/streetPhotos.js'
import {mapProjection} from '../src/interface.js'
import {roamOutline} from '../src/roaming.js'

test('only named street views and their close-ups can be opened from a link',()=>{
  for(const spot of details){
    assert.match(spot.slug,/^[a-z-]+$/)
    assert.equal(buildingView('?view='+spot.slug),spot)
    assert.equal(buildingView('?near=1&view='+spot.slug),spot.close)
  }
  for(const query of ['', '?view=unknown','?view=__proto__&near=1','?x=9&z=2'])assert.equal(buildingView(query),undefined)
})

test('the street list offers every building once and each view reopens its own comparison',()=>{
  const indices=buildingGroups.flatMap(([,entries])=>entries.map(([i])=>i))
  assert.deepEqual(indices.sort((a,b)=>a-b),details.map((_,i)=>i))
  for(const spot of details)assert.equal(locationAt(spot.view),spot,spot.title)
})

test('photo viewpoints are clear and reopen on the same street',()=>{
  for(const s of details){
    const p=restorePoint(s.view,world.colliders)
    assert.ok(p,'inaccessible photo viewpoint '+s.title+' '+s.view.z)
    assert.equal(locationAt(p.view).photo?.key,s.photo.key)
    assert.equal(p.yaw,s.yaw)
    assert.equal(p.pitch,s.pitch)
    assert.ok(photoNote(null,s.photo).includes(s.photo.rights))
  }
  for(const p of [{x:NaN,z:0},{x:1000,z:10},{x:147,z:-15},{x:126.96,z:142.42}]){
    assert.equal(restorePoint({...p,yaw:0,pitch:0},world.colliders),null)
  }
  assert.equal(locationAt({x:200,z:3}).title,'Republic Street')
  assert.equal(locationAt({x:190,z:-58}).title,'Strait Street')
})
test('the city map fits the district and converts clicks back to street positions',()=>{
  const {point,at}=mapProjection(980,900,{x:0,z:0},true)
  for(const p of roamOutline){
    const [u,v]=at(p),{x,z}=point(u,v)
    assert.ok(u>=30&&u<=950&&v>=30&&v<=870)
    assert.ok(Math.hypot(x-p[0],z-p[1])<1e-7)
  }
})
test('all additional photos are sampled by real surfaces with valid coordinates',()=>{
  for(const p of streetPhotos){
    const mat=world.mats[p.key],meshes=world.groups.filter(m=>m.material.map===mat.map)
    assert.ok(meshes.length&&mat.map?.isTexture,p.key)
    for(const mesh of meshes){
      const uv=mesh.geometry.attributes.uv
      assert.ok(uv.array.every(v=>Number.isFinite(v)&&v>=0&&v<=1),p.key)
      if(photoRegions[p.key]){
        const [left,top,width,height]=photoRegions[p.key]
        for(let i=0;i<uv.count;i++){
          const x=uv.getX(i),y=1-uv.getY(i)
          assert.ok(x>=left&&x<=left+width&&y>=top&&y<=top+height,
            `${p.key} samples outside its uploaded region at ${x}, ${y}`)
        }
      }
      assert.ok(Math.abs(uv.getX(0)-uv.getX(1))+Math.abs(uv.getY(0)-uv.getY(1))>1e-5,p.key)
    }
  }
  assert.ok(world.groups.some(m=>m.material.name==='Shop glass'&&m.material.transparent))
})

test('every street texture matches its photographic credit, licence and archived hash',()=>{
  const inventory=JSON.parse(readFileSync(new URL('../../planning/street-photo-sources.json',import.meta.url),'utf8'))
  const credits=readFileSync(new URL('../public/sources.txt',import.meta.url),'utf8')
  assert.equal(new Set(inventory.map(p=>p.key)).size,streetPhotos.length)
  for(const p of streetPhotos){
    const bytes=readFileSync(new URL('../public/'+photoFile(p.key),import.meta.url))
    const record=inventory.find(row=>row.key===p.key)
    assert.deepEqual(record,{...p,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')})
    for(const field of ['author','url','rights','license','caption'])assert.ok(credits.includes(p[field]),p.key+' '+field)
  }
})

import {Jump,guideSpeed} from '../src/motion.js'

test('close-up views clear the shop fixtures and every album page has its own credit',()=>{
  for(const spot of details){
    const {view,yaw,pitch}=spot.close
    assert.ok(restorePoint({...view,yaw,pitch},world.colliders),'blocked close-up '+spot.title)
    assert.equal(locationAt(view),spot,'place note at '+spot.title)
    for(const photo of [spot.photo,...spot.related]){
      assert.ok(photo?.author&&photo?.rights&&photoNote(null,photo).includes(photo.url),spot.title)
    }
  }
})

test('the church statue and the hotel balcony face the viewer without intervening walls',()=>{
  for(const [key,name,dx,h] of [['rc-barbara','rc-niche',207.68,11.51],['rc-west','rc-west',177.4,8.213]]){
    const {view}=details.find(s=>s.photo.key===key)
    const origin=new T.Vector3(view.x,ground(view.x,view.z)+1.68,view.z)
    const target=new T.Vector3(dx,ground(dx,9)+h,key==='rc-west'?8.84:8.71)
    const hits=new T.Raycaster(origin,target.sub(origin).normalize(),0,21).intersectObjects(world.groups,false)
    assert.equal(hits[0]?.object.material.map,world.mats[name].map,key)
  }
})

test('jumping in the assembled city clears the road and lands at 8× along the guided route',()=>{
  const jump=new Jump(world)
  for(const spot of details){
    const p=spot.view
    assert.ok(jump.launch(p),spot.title)
    for(let i=0;i<100;i++)jump.update(.01,p,ground(p.x,p.z))
    assert.equal(jump.height,0,spot.title)
    assert.ok(!jump.airborne)
  }
  for(let start=0;start<length-14;start+=12){
    let p=along(start),apex=0
    assert.ok(jump.launch(p),'takeoff at '+start)
    for(let i=1;i<=120;i++){
      const last=ground(p.x,p.z)
      p=along(start+i*guideSpeed(8)/120)
      jump.update(1/120,p,last)
      apex=Math.max(apex,jump.height)
    }
    assert.ok(apex>.15&&apex<1.3,'airborne at '+start)
    assert.equal(jump.height,0,'landing at '+start)
    assert.ok(!jump.airborne)
  }
})

test('projected shop lettering stays within the sign sheet, including its last row',()=>{
  for(const material of [world.mats.cornerType,world.mats.southNames,world.mats.capriType]){
    assert.ok(material?.map)
    const parts=world.groups.filter(m=>m.material===material)
    assert.ok(parts.length)
    for(const m of parts)assert.ok(m.geometry.attributes.uv.array.every(v=>v>=0&&v<=1),material.name)
  }
})

import {shopOpenings,stElmoOpening} from '../src/corner.js'
import district from '../src/blocks.json' with {type:'json'}

test('each recessed window on Republic Street and South Street has visible depth and a closed collision line',()=>{
  // Sample on both sides of the mullion, above the display stands. The
  // original Wembley corner cut used to leave solid stone across the café.
  const opaque=world.groups.filter(m=>!m.material.transparent&&!m.material.alphaTest)
  for(const [id,{edge,bays}] of shopOpenings){
    const ring=district.blocks.find(b=>b[0]===id)[3]
    const [x,z]=ring[edge],[x2,z2]=ring[(edge+1)%ring.length]
    const length=Math.hypot(x2-x,z2-z),tx=(x2-x)/length,tz=(z2-z)/length
    const normal=new T.Vector3(tz,0,-tx)
    for(const [u,width,depth] of bays(length)){
      const px=x+u*tx,pz=z+u*tz
      assert.ok(collision({x:px,z:pz},world.colliders),id+' threshold at '+u)
      for(const side of [-1,1]){
        const a=u+width*.115*side
        const start=new T.Vector3(x+a*tx-tz*.4,ground(px,pz)+1.823,z+a*tz+tx*.4)
        const hit=new T.Raycaster(start,normal,0,depth+.6).intersectObjects(opaque,false)[0]
        assert.ok(hit&&hit.distance>.92,id+' opening at '+u+' side '+side+' hit '+hit?.object.material.name+' at '+hit?.distance)
      }
    }
  }
})

test('the pharmacy comparison and the WebP texture point to the same local file',()=>{
  const photo=details.flatMap(s=>s.related).find(p=>p.key==='kg-aed')
  assert.ok(photoNote(null,photo).includes('src="./kg-aed.webp"'))
  const bytes=readFileSync(new URL('../public/'+photoFile(photo.key),import.meta.url))
  assert.equal(bytes.toString('ascii',8,12),'WEBP')
  assert.ok(photo.url.startsWith('https://openaedmap.org/'))
  assert.equal(photo.license,'CC0 1.0')
})

import {findPath} from '../src/navigation.js'
import {southBays} from '../src/republic.js'

test('the Zampa date switch changes the collision line and leaves every named pavement view reachable',()=>{
  const before=world.colliders.slice(),w=world.siteWorks
  const behindPanel={x:197.45,z:8.089}
  const zampa=buildingView('?view=zampa'),club=buildingView('?view=band-club')
  assert.equal(w.group.visible,false)
  assert.equal(collision(behindPanel,world.colliders),null)
  assert.ok(findPath(zampa.view,behindPanel,world.colliders))
  try{
    w.set(true)
    const size=world.colliders.length
    assert.ok(w.group.visible&&size>before.length)
    w.set(true)
    assert.equal(world.colliders.length,size)
    assert.ok(collision(behindPanel,world.colliders))
    assert.equal(findPath(zampa.view,behindPanel,world.colliders),null)
    for(const s of details)for(const p of [s,s.close]){
      assert.ok(!collision(p.view,world.colliders),s.slug+' blocked by scaffolding')
      assert.equal(locationAt({...p.view,yaw:p.yaw}),s,s.slug+' has wrong place card')
    }
    for(const s of [club,zampa,buildingView('?view=st-barbara')]){
      const path=findPath(zampa.view,s.close.view,world.colliders)
      assert.ok(path,s.slug+' missing free walk route')
      for(let d=0;d<path.at(-1).d;d+=.071)assert.equal(collision(along(d,path),world.colliders),null,s.slug)
    }
    const look={x:201.22,z:2.22}
    assert.equal(locationAt({...look,yaw:1.55}),zampa)
    assert.equal(locationAt({...look,yaw:-1.55}),club)
  }finally{w.set(false)}
  assert.deepEqual(world.colliders,before)
  assert.ok(findPath(zampa.view,behindPanel,world.colliders))
})

test('the jeweller name, 12 plaque, gallery, club hall and carved bottle are visible from the street',()=>{
  const face=(id,j,u,h,d)=>{
    const ring=district.blocks.find(row=>row[0]===id)[3]
    const [x,z]=ring[j],[x2,z2]=ring[(j+1)%ring.length]
    const len=Math.hypot(x2-x,z2-z),tx=(x2-x)/len,tz=(z2-z)/len
    const X=x+u*tx,Z=z+u*tz
    return new T.Vector3(X-d*tz,ground(X,Z)+h,Z+d*tx)
  }
  const opaque=world.groups.filter(m=>!m.material.transparent&&!m.material.alphaTest)
  const sample=(slug,end,close=false)=>{
    const p=buildingView('?view='+slug+(close?'&near=1':'')).view
    const source=new T.Vector3(p.x,ground(p.x,p.z)+1.68,p.z)
    const sight=new T.Raycaster(source,end.clone().sub(source).normalize(),0,end.distanceTo(source)+.12)
    return sight.intersectObjects(opaque,false)[0]?.object.material
  }
  for(const [u,y,d,near] of [[1.327,3.287,.366,true],[2.548,3.318,.459,true],[5.363,8.046,.924,false]]){
    assert.equal(sample('zampa',face(547689926,3,u,y,d),near)?.name,'rc-grech','2017 detail at '+u)
  }
  const x=201.298,z=-3.273
  for(const s of [-1,1]){
    const hall=new T.Vector3(x+s*.457,ground(x,z)+1.851,z-4.18)
    assert.equal(sample('band-club',hall,true)?.name,'rc-hall','glazed portal')
  }
  const pier=(southBays[6]+southBays[7])/2
  assert.equal(sample('trabuxu',face(6061482,2,pier,2.297,.532))?.name,'South Street timber')
  assert.equal(sample('impasta',face(6061482,2,southBays[5]-.36,4.157,.217))?.name,'South Street timber')
})

test('the library arcade, vault and dry fountain stay open to jumping at 8×',()=>{
  const jump=new Jump(world)
  for(const [x,z] of [[481,43.28],[482,54.92],[546,-15.84]]){
    const pos={x,z}
    assert.ok(!collision(pos,world.colliders)&&allowed(pos))
    assert.ok(jump.launch(pos))
    let high=0
    for(let k=0;k<216;k++){
      const y=ground(pos.x,pos.z)
      move(pos,guideSpeed(8)/240,0,world.colliders,jump.height)
      jump.update(1/240,pos,y)
      high=Math.max(high,jump.height)
    }
    assert.ok(Math.abs(pos.x-(x+.9*guideSpeed(8)))<.001)
    assert.ok(high>.58)
    assert.equal(jump.airborne,false)
    assert.equal(jump.height,0)
  }
})

test('the spray cycles while nearby and stops drawing when the player leaves',()=>{
  const jet=world.scene.getObjectByName('Square • clear water columns')
  const spray=world.scene.getObjectByName('Misraħ San Ġorġ • fountain jets')
  const film=world.scene.getObjectByName('Square • reflections on the fountain paving')
  assert.equal(jet.count,26)
  let prev
  for(const x of [555,552,45]){
    world.camera.position.set(x,0,-16)
    for(const tick of world.callbacks)tick(x/5,.016)
    for(const o of [jet,film,spray])assert.equal(o.visible,x>500)
    const values=jet.instanceMatrix.array
    assert.ok(values.every(Number.isFinite))
    if(x===552)assert.ok(values.some((n,i)=>Math.abs(n-prev[i])>.01))
    prev=values.slice()
  }
})


test('the sloping road, kerbs and landings use the same ground profile during 8× jumps',()=>{
  assert.ok(Math.abs(ground(600,-1)+1.6)<.01)
  assert.ok(Math.abs(ground(680,-1)+6.6)<.08)
  assert.ok(Math.abs(ground(740,-1)+14.6)<.08)
  for(let x=601;x<=749;x+=.25){
    const drop=ground(x-.25,-1.5)-ground(x,-1.5)
    assert.ok(drop>=0&&drop<.05,'grade break at '+x)
  }
  assert.ok(ground(695,1.55)-ground(695,-1.5)>.1)
  const jump=new Jump(world)
  for(const [x,dir] of [[685,1],[707,1],[735,-1]]){
    const p={x,z:-1.49}
    jump.reset()
    assert.ok(jump.launch(p))
    let peak=0
    const dx=guideSpeed(8)*dir/240
    for(let i=0;i<330;i++){
      const last=ground(p.x,p.z)
      move(p,dx,0,world.colliders,jump.height)
      jump.update(1/240,p,last)
      peak=Math.max(peak,jump.height)
    }
    assert.ok(Math.abs(p.x-(x+dx*330))<.001)
    assert.ok(!jump.airborne&&jump.height===0&&peak>.08)
  }
})

test('the stepped palace shells close both returns without filling the door recesses',()=>{
  world.scene.updateMatrixWorld(true)
  const hits=(x,y,z,dx,dz,distance)=>new T.Raycaster(new T.Vector3(x,y,z),new T.Vector3(dx,0,dz),.001,distance)
    .intersectObjects(world.groups,false).filter(hit=>!hit.object.material.transparent)
  // A crossed rear segment can leave the upper windows suspended over
  // the corner, even when every street-level collision test passes.
  for(const [x,z,y,dx] of [[680,5.74,5,1],[681,8.22,4.65,1],[680,9.5,8.48,-1],[600,13,6.05,1],[743,9,-3,-1]]){
    const wall=hits(x,y,z,dx,0,6.2)
    assert.ok(wall.some(hit=>['stone','light'].includes(hit.object.material.name)),'no masonry at '+[x,y,z])
  }
  for(const [x,z] of [[722.45,2.02],[693.6,2.25]]){
    const surfaces=hits(x,ground(x,z)+1.39,z-.31,0,1,4.1)
    assert.ok(surfaces.length&&surfaces[0].distance>.42,'sealed doorway at '+x)
    assert.ok(collision({x,z},world.colliders),'open collision line at '+x)
  }
})

test('the lower street cameras see the photographed ornament without clipping',()=>{
  for(const spot of details.slice(27)){
    for(const q of [spot,spot.close]){
      const {x,z}=q.view
      assert.equal(locationAt({x,z,yaw:q.yaw}).slug,spot.slug)
      const eye=new T.Vector3(x,ground(x,z)+1.68,z)
      const dir=new T.Vector3(Math.cos(q.yaw),Math.tan(q.pitch),Math.sin(q.yaw)).normalize()
      // The long view from Hastings crosses the ditch and the netting
      // to the surveyed centre circle. Check the target itself here.
      const pitch=spot.slug==='salinos'&&q===spot
      // At the foot of the steps the two arcades align more than
      // 65 metres away. A closer solid hit would block the arch.
      const arcade=spot.slug==='battery-arches'
      const [first]=new T.Raycaster(eye,dir,.01,pitch||arcade?97:37).intersectObjects(world.groups,false)
      if(arcade)assert.ok(first&&Math.abs(first.point.x-187.68)<.25,'inner arch obscured')
      if(pitch)assert.ok(first?.point.distanceTo(new T.Vector3(-78.99,-.949,-131.792))<1)
      assert.ok(first&&first.distance>1.1,spot.slug+' at '+x)
    }
  }
})


test('the display and doorway photos are visible on the street side of the masonry',()=>{
  world.scene.updateMatrixWorld(true)
  const through=(x,z,yaw,pitch)=>{
    const eye=new T.Vector3(x,ground(x,z)+1.68,z)
    const dir=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    return new T.Raycaster(eye,dir,.001,14).intersectObjects(world.groups,false)
  }
  for(const [slug,material] of [['filigree','rp-window'],['paired-doors','mc-doubles'],
    ['jasons','mc-jasons'],['muza','it-door'],['palazzo-parisio','mc-lamp'],
    ['st-james','mc-niche'],['old-university','ju-sign'],['eyla','mc-turn']]){
    const {view,yaw,pitch}=details.find(row=>row.slug===slug).close
    const [hit]=through(view.x,view.z,yaw,pitch)
    assert.equal(hit?.object.material.map,world.mats[material].map,slug)
  }
  const [court]=through(300.9,106.95,1.322,.279)
  assert.equal(court?.object.material.map,world.mats['mc-court'].map)
  // The two fixed sightlines now meet the fluted wall and pink passage.
  for(const v of [[599.41,6.81,.02,.14],[604.94,.24,1.55,.174]]){
    const hits=through(...v)
    assert.equal(hits[0]?.object.material,world.mats.shopGlass,'glazing on '+v)
    assert.ok(hits.find(h=>!h.object.material.transparent)?.distance>hits[0].distance+3.5,'open interior on '+v)
  }
  // Aim through both panes at the same raised badge behind the counter.
  // From the approach on Republic Street, look past the hanging front sign.
  const badge=new T.Vector3(606.248,1.633,6.42)
  for(const [x,z] of [[599.41,6.81],[602.05,.24]]){
    const eye=new T.Vector3(x,ground(x,z)+1.68,z)
    const dir=badge.clone().sub(eye).normalize()
    const hits=new T.Raycaster(eye,dir,.001,10).intersectObjects(world.groups,false)
    const sign=hits.find(h=>!h.object.material.transparent)
    assert.equal(hits[0]?.object.material,world.mats.shopGlass)
    assert.equal(sign?.object.material.name,'Republic Street corner signs')
    assert.ok(sign.point.distanceTo(badge)<.01,'obstruction before the menu wall at '+[x,z])
  }
  for(let z=4.5;z<10.4;z+=.09){
    const p={x:599.578,z}
    assert.ok(allowed(p)&&!collision(p,world.colliders),'blocked bakery terrace lane at '+z)
  }
})

import {straitStairs,bullStairs,patrickStairs,falconeriaStairs} from '../src/terrain.js'
test('Strait Street, Bull Street and the Falconeria stairways have risers and support running jumps in each direction',()=>{
  const jump=new Jump(world)
  const pavement=world.groups.filter(m=>m.material.name==='paving')
  assert.equal(straitStairs[0][4],46)
  for(const [x,z,u,v,count] of [...straitStairs,...bullStairs,...falconeriaStairs]){
    const run=(u-x)/count
    for(const n of [3,Math.floor(count/2),count-4]){
      const a=x+n*run,b=z+(v-z)*n/count
      const height=k=>{
        const p=new T.Vector3(a+k,ground(a+k,b)+.42,b)
        const [hit]=new T.Raycaster(p,new T.Vector3(0,-1,0),0,.8).intersectObjects(pavement,false)
        assert.ok(hit,'missing tread at '+a)
        assert.ok(Math.abs(hit.point.y-ground(a+k,b))<.14)
        return hit.point.y
      }
      assert.ok(height(-.044)-height(.014)>.016,'missing riser '+n)
    }
    for(const dir of [-1,1]){
      const start=dir===1?x+2.1:u-2.1,p={x:start,z:(z+v)/2}
      jump.reset()
      assert.ok(jump.launch(p))
      const dx=guideSpeed(8)*dir/240
      // The new San Bjaġju descent loses about 9 m under one 8×
      // jump. Allow time for a real landing, still on the same flight.
      const frames=x===falconeriaStairs[3][0]&&dir===1?436:364
      for(let n=0;n<frames;n++){
        const before=ground(p.x,p.z)
        move(p,dx,0,world.colliders,jump.height)
        jump.update(1/240,p,before)
      }
      assert.ok(Math.abs(p.x-(start+frames*dx))<.002,'jump blocked at '+p.x)
      assert.ok(!jump.airborne&&jump.height===0,'still airborne at '+p.x)
    }
  }
})
test('the forecourt, recesses and the jewellery cases are open to view',()=>{
  const opaque=world.groups.filter(m=>!m.material.transparent)
  for(const [x,z,a,key] of [[172.45,-57,-Math.PI/2,'shop-wine'],[292.12,-61.14,Math.PI/2,'sw-priory-west'],
    [306.96,-59,-Math.PI/2,'shop-rep15'],[197.78,-57,-Math.PI/2,'shop-oldshop']]){
    const [hit]=new T.Raycaster(new T.Vector3(x,ground(x,z)+1.6,z),new T.Vector3(Math.cos(a),0,Math.sin(a)),0,10)
      .intersectObjects(opaque,false)
    assert.equal(hit?.object.material.name,key,'sealed recess at '+x)
  }
  assert.ok(allowed({x:400.42,z:-4})&&!collision({x:400.42,z:-4},world.colliders))
  assert.ok(collision({x:400.42,z:-7},world.colliders))
  const s=details.find(d=>d.slug==='st-elmos-fire').close
  const [window]=new T.Raycaster(new T.Vector3(s.view.x,ground(s.view.x,s.view.z)+1.68,s.view.z),
    new T.Vector3(Math.cos(s.yaw),Math.tan(s.pitch),Math.sin(s.yaw)).normalize(),0,7)
    .intersectObjects(opaque,false)
  assert.equal(window?.object.material.name,'rp-run')
})


import {eastWall,westWall,cushions} from '../src/nicholasPlan.js'
test('the six openings from White Bridge past Ġugar retain their distinct depths',()=>{
  world.scene.updateMatrixWorld(true)
  const opaque=world.groups.filter(m=>!m.material.transparent)
  for(const [x,depth] of [[793.99,2.549],[791.502,.947],[789.208,1.071],[786,3.922],[783.52,1.155],[780.751,1.124]]){
    const z=2.52-(x-746.16)*1.17/50.71
    const eye=new T.Vector3(x,ground(x,z)+1.68,z-.4)
    const [hit]=new T.Raycaster(eye,new T.Vector3(0,0,1),.001,5).intersectObjects(opaque,false)
    assert.ok(Math.abs(hit?.distance-depth)<.03,'sealed or empty opening at '+x)
    assert.ok(collision({x,z},world.colliders),'missing threshold at '+x)
  }
})

test('both iron grates at 90 sit on their own treads and the rails stop a walking player',()=>{
  const surfaces=world.groups.filter(m=>m.material===world.mats.flat||m.material===world.mats.light||m.material===world.mats.street)
  const heights=[]
  for(const centre of [788.924,789.756]){
    for(const dx of [-.31,0,.31])for(const d of [.837,1.22]){
      const x=centre+dx,z=2.52-(x-746.16)*1.17/50.71-d
      const eye=new T.Vector3(x,ground(x,z)+.42,z)
      const hits=new T.Raycaster(eye,new T.Vector3(0,-1,0),0,.81)
        .intersectObjects(surfaces.filter(m=>m.geometry.boundingSphere.distanceToPoint(eye)<1),false)
      const grate=hits.find(h=>h.object.material===world.mats.flat)
      const tread=hits.find(h=>h.object.material!==world.mats.flat)
      assert.ok(grate&&tread,'missing grate or paving at '+[x,z])
      assert.ok(Math.abs(grate.point.y-tread.point.y-.0055)<.002,'unsupported grate at '+[x,z])
      if(!dx&&d<1)heights.push(grate.point.y)
    }
  }
  assert.ok(heights[0]>heights[1]+.061)
  assert.ok(collision({x:789.208,z:1.071},world.colliders))
})

test('the walkable pavement at 121 meets the street at both ends and clears the parking bays',()=>{
  world.scene.updateMatrixWorld(true)
  const opaque=world.groups.filter(m=>!m.material.transparent)
  for(const z of [3.411,14.25,32.6,43.07,47.796,79.25,98.25]){
    const x=eastWall(z)-.61,h=ground(x,z)
    const [hit]=new T.Raycaster(new T.Vector3(x,h+.25,z),new T.Vector3(0,-1,0),0,.6).intersectObjects(opaque,false)
    assert.ok(Math.abs(hit?.point.y-h)<.037,'unsupported pavement at '+z)
    assert.ok(allowed({x,z})&&!collision({x,z},world.colliders),'blocked pavement at '+z)
  }
  for(const z of [18.56,24.38,29.3,34.118,38.32,44.55]){
    assert.ok(collision({x:westWall(z)+1.036,z},world.colliders),'missing vehicle at '+z)
    assert.ok(!collision({x:westWall(z)+3.157,z},world.colliders),'blocked lane at '+z)
  }
})

test('the Old Hospital Street sign and route 133 plates face their viewing streets',()=>{
  world.scene.updateMatrixWorld(true)
  const opaque=world.groups.filter(m=>!m.material.transparent)
  const plate=(x,z,yaw,pitch,name)=>{
    const eye=new T.Vector3(x,ground(x,z)+1.68,z)
    const direction=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    const [hit]=new T.Raycaster(eye,direction,.005,12).intersectObjects(opaque,false)
    assert.equal(hit?.object.material.name,name,'plate hidden at '+x+', '+z)
  }
  const {view,yaw,pitch}=details.find(s=>s.slug==='central-store').close
  plate(view.x,view.z,yaw,pitch,'Central Store · painted plates')
  for(const pose of [[850.64,.891,1.951,.34],[850.372,7.921,-1.821,.188],[851.01,4.019,3.125,-.185]])
    plate(...pose,'Qadim · 3651')
})

test('the raised rubber follows the walkable profile on both sloping roads',()=>{
  const surfaces=world.groups.filter(m=>!m.material.transparent)
  for(const {x,z,tx,tz} of cushions)for(const u of [-.432,0,.432])for(const v of [-1.093,.369,1.093]){
    const a=x+u*tx-v*tz,b=z+u*tz+v*tx,h=ground(a,b)
    const [hit]=new T.Raycaster(new T.Vector3(a,h+.14,b),new T.Vector3(0,-1,0),0,.3).intersectObjects(surfaces,false)
    assert.ok(Math.abs(hit?.point.y-h)<.016,'misaligned rubber at '+a+', '+b)
  }
})

test('the shop passage, painted plates, gallery and Rosary case remain visible from the road',()=>{
  world.scene.updateMatrixWorld(true)
  const opaque=world.groups.filter(m=>!m.material.transparent)
  const through=(x,z,yaw,pitch)=>{
    const origin=new T.Vector3(x,ground(x,z)+1.68,z)
    const dir=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    return new T.Raycaster(origin,dir,.01,12).intersectObjects(opaque,false)[0]
  }
  const inside=through(806.19,-1.21,1.567,0)
  assert.equal(inside.object.material.name,'Hollywood · back cabinets')
  assert.ok(Math.abs(inside.distance-6.924)<.03,'the counter should leave a view of the cabinets')
  assert.ok(collision({x:806.19,z:1.152},world.colliders),'the display shop has no through passage')
  assert.equal(through(828.892,-2.03,1.57,.53).object.material.name,'Republic 92–104 · hand-painted signs and prints')
  for(const [name,material] of [['noni','Noni · lettering on glass'],
    ['hamrun-bar','Republic 92–104 · hand-painted signs and prints'],['vincent','The Vincent · lettering'],
    ['hospital-niche','hr-houses'],['rosary-niche','ee-rosary'],['valletta-flags','es-club']]){
    const {view,yaw,pitch}=details.find(v=>v.slug===name).close
    assert.equal(through(view.x,view.z,yaw,pitch)?.object.material.name,material,name)
  }
})

test('PickQuick and Noni have open sightlines to their displays and solid thresholds',()=>{
  const opaque=world.groups.filter(m=>!m.material.transparent)
  for(const [x,z,theta,d0,d1,label,threshold] of [
    [829.42,-4.68,-1.57,5.52,5.69,'shop-wine',-7.612],
    [829.54,-2.07,1.57,5.98,6.17,'PickQuick · warm plaster',1.153]
  ]){
    const ray=new T.Raycaster(new T.Vector3(x,ground(x,z)+1.68,z),new T.Vector3(Math.cos(theta),0,Math.sin(theta)),.01,8)
    const first=ray.intersectObjects(opaque,false)[0]
    assert.ok(first.distance>d0&&first.distance<d1,label)
    assert.equal(first.object.material.name,label)
    assert.ok(collision({x,z:threshold},world.colliders),label)
  }
  const {view,yaw,pitch}=details.find(s=>s.slug==='pickquick').close
  const {x,z}=view
  const ray=new T.Raycaster(new T.Vector3(x,ground(x,z)+1.68,z),
    new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize(),.01,8)
  assert.ok(ray.intersectObjects(opaque,false)[0].distance>5,'the camera should see the back counter')
})

test('both Valletta pennants stay pinned to their masts and keep the fabric length in gusts',()=>{
  world.camera.position.set(940.315,ground(940.315,-1.438)+1.68,-1.438)
  const pennants=['Valletta · lion flag','Valletta · striped flag'].map(name=>world.scene.getObjectByName(name))
  const frames=[]
  for(const t of [1,1.23,3.25,12.22]){
    for(const fn of world.callbacks)fn(t,1/60)
    frames.push(pennants.map(({geometry})=>{
      const {widthSegments:n,heightSegments:r}=geometry.parameters
      const p=geometry.attributes.position
      const point=i=>new T.Vector3().fromBufferAttribute(p,i)
      const length=Array.from({length:n},(_,i)=>point(i).distanceTo(point(i+1))).reduce((a,b)=>a+b,0)
      return {length,free:point(n),fixed:[point(0),point((n+1)*r)]}
    }))
  }
  for(let k=0;k<2;k++)for(const frame of frames.slice(1)){
    const a=frames[0][k],b=frame[k]
    assert.ok(Math.abs(a.length-b.length)<.00001)
    assert.deepEqual(a.fixed,b.fixed)
    assert.ok(a.free.distanceTo(b.free)>.005)
  }
})


import {theatreFaces} from '../src/theatreStreet.js'
import {exterior} from '../src/centreMap.js'
test('the Old Theatre openings show the rooms behind both sides of Strait Street',()=>{
  const opaque=world.groups.filter(m=>!m.material.transparent&&!m.material.alphaTest)
  let count=0
  for(const [id,{edge,cuts}] of theatreFaces){
    const ring=exterior(id,district.blocks.find(b=>b[0]===id)[3])
    const [x,z]=ring[edge],[a,b]=ring[edge+1]
    const L=Math.hypot(a-x,b-z),tx=(a-x)/L,tz=(b-z)/L
    const inward=new T.Vector3(tz,0,-tx)
    for(const [u,width,depth] of cuts){
      const px=x+u*tx,pz=z+u*tz
      assert.ok(collision({x:px,z:pz},world.colliders),'threshold at '+id+' / '+u)
      // The transom and side glazing have separate frames. The line on
      // the right of the doorway clears the fixed sash and table tops.
      const v=u+.11*width
      const eye=new T.Vector3(x+v*tx-.4*tz,ground(px,pz)+1.746,z+v*tz+.4*tx)
      const [hit]=new T.Raycaster(eye,inward,.003,depth+.61).intersectObjects(opaque,false)
      assert.ok(hit&&hit.distance>depth-.49,'closed or missing room at '+id+' / '+u+' ('+hit?.distance+')')
      count++
    }
  }
  assert.equal(count,16)
})

test('the close views on Old Theatre Street frame both photographed sculptures',()=>{
  for(const [name,texture] of [['st-elias','ce-elias relief'],['st-joseph','cs-joseph']]){
    const {view:{x,z},yaw,pitch}=details.find(s=>s.slug===name).close
    const eye=new T.Vector3(x,ground(x,z)+1.68,z)
    const dir=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    const [hit]=new T.Raycaster(eye,dir,.01,8).intersectObjects(world.groups.filter(m=>!m.material.transparent),false)
    assert.equal(hit?.object.material.name,texture,name)
  }
})

test('the St Christopher views look through the hotel doors and reach the photographed surfaces',()=>{
  world.scene.updateMatrixWorld(true)
  const hit=(slug,level=false)=>{
    const {view:{x,z},yaw,pitch}=details.find(d=>d.slug===slug).close
    const eye=new T.Vector3(x,ground(x,z)+1.68,z)
    const dir=new T.Vector3(Math.cos(yaw),level?0:Math.tan(pitch),Math.sin(yaw)).normalize()
    return new T.Raycaster(eye,dir,.001,22).intersectObjects(world.groups,false)
  }
  for(const [slug,key] of [['palazzo-carafa','ca-door'],['di-carafa','ca-letter'],['mint-fountain','mi-basin']]){
    const first=hit(slug)[0]
    assert.equal(first.object.material.map,world.mats[key].map,slug)
  }
  for(const slug of ['japanese-bistrot','pauls-store'])
    assert.equal(hit(slug)[0].object.material.name,'St Christopher · cloth, signs and address plates')
  // The close-up aims at the lantern half way down the passage.
  // A horizontal sightline just below it must also reach the rear door.
  assert.equal(hit('mysterium-fidei')[0].object.material.name,'Convent lantern')
  const back=hit('mysterium-fidei',true)[0]
  assert.ok(back.distance>6.13&&back.distance<6.31,'blocked convent passage')
  for(const [slug,d] of [['barrister',4.45],['palais-le-brun',6.08]]){
    const hits=hit(slug)
    assert.ok(hits[0]?.distance>d,'wall across the opening at '+slug)
    assert.ok(hits.some(h=>h.object.material.name==='Shop glass'),slug)
  }
  for(const [x,z] of [[675.1,-46.87],[682.738,-53.409],[681.348,-69.831],[659.62,-115.257],[698.806,-114.846]])
    assert.ok(collision({x,z},world.colliders),'unsealed doorstep '+x+','+z)
})

import {gardenSteps,laneDoors} from '../src/harbourLane.js'
import {dolceriaCuts} from '../src/dolceria.js'
import {rosselliDoors} from '../src/rosselli.js'

test('the two university figures, shop displays and inscription are visible at street level',()=>{
  world.scene.updateMatrixWorld(true)
  const cast=(name,close=true)=>{
    const spot=details.find(s=>s.slug===name)
    const {view:{x,z},yaw,pitch}=close?spot.close:spot
    const eye=new T.Vector3(x,ground(x,z)+1.68,z)
    const dir=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    return new T.Raycaster(eye,dir,.01,13).intersectObjects(world.groups,false).find(h=>!h.object.material.transparent)
  }
  for(const [name,material] of [['francis-xavier','ju-xavier'],['stanislaus-kostka','ju-kostka'],
    ['city-bazaar','St Christopher · letters'],['yellow-gallery','ro-crossing'],
    ['il-horza','Il-Ħorża · enamel, muslin and lettering'],['east-street','hz-east']])
    assert.equal(cast(name).object.material.name,material,name)
  assert.equal(cast('rosselli',false).object.material.name,'Rosselli and Grain lettering')
  assert.ok(cast('rosselli').distance>7.8,'masonry or shutters across the hotel entrance')
  assert.equal(world.scene.getObjectByName('Lower Barrakka • ripples').material.uniforms.garden.value,world.mats['lb-jet'].map)
})

test('the harbour route keeps recessed thresholds closed and the stairs walkable',()=>{
  const edges=[[laneDoors,[677.64,49.65],[676.64,2.99]],
    [dolceriaCuts,[686.13,100.56],[741.35,99.58]],
    [rosselliDoors.get(261426805),[685.09,53.64],[686.13,100.56]],
    [rosselliDoors.get(261427498),[677.95,101.24],[676.91,54.12]]]
  for(const [doors,[x,z],[X,Z]]of edges){
    const l=Math.hypot(X-x,Z-z)
    for(const [u]of doors)assert.ok(collision({x:x+u*(X-x)/l,z:z+u*(Z-z)/l},world.colliders),'open doorway at '+[x,z,u])
  }
  assert.equal(gardenSteps.reduce((n,flight)=>n+flight[4],0),15)
  for(const [x,z,X,Z]of gardenSteps)for(let i=0;i<61;i++){
    const f=i/60,p={x:x+(X-x)*f,z:z+(Z-z)*f}
    assert.ok(allowed(p)&&!collision(p,world.colliders),'handrail across stairs at '+[p.x,p.z])
  }
  for(let z=219;z<296;z+=.25){
    const x=686.2+.018*(z-220)
    assert.ok(Math.abs(ground(x+3.4,z)-ground(x-3.4,z))<.114,'excessive crossfall at '+z)
    assert.ok(Math.abs(ground(x,z)-ground(x,z+.25))<.063,'grade step at '+z)
  }
})

import {archbishopSteps} from '../src/vilhena.js'
import {postalDoors} from '../src/postal.js'

test('both approaches see the Vilhena lion, the museum plaque and St Michael clear of the walls',()=>{
  world.scene.updateMatrixWorld(true)
  for(const [slug,wide,close] of [['vilhena','ba-lion','ba-lion'],['postal-plaque','ba-plate','ba-plate'],
    ['postal-museum','ba-post','ba-lobby'],['michael','uh-michael','uh-michael'],
    ['roque-church','uh-roque','uh-roque'],['aloysius','pe-luigi','pe-luigi']]){
    const spot=details.find(q=>q.slug===slug)
    for(const [camera,id] of [[spot,wide],[spot.close,close]]){
      const {view:{x,z},yaw,pitch}=camera
      const dir=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
      const ray=new T.Raycaster(new T.Vector3(x,ground(x,z)+1.68,z),dir,.01,14)
      const visible=ray.intersectObjects(world.groups,false).find(h=>!h.object.material.transparent)
      assert.equal(visible?.object.material.name,id,slug+' at '+[x,z])
    }
  }
})

test('Archbishop Street has sealed thresholds, an open descent and 70 mapped steps',()=>{
  const length=Math.hypot(.77,34.69)
  for(const [u] of postalDoors){
    const p={x:603.56+.77*u/length,z:67.86+34.69*u/length}
    assert.ok(collision(p,world.colliders),'open threshold near '+p.z)
  }
  assert.equal(archbishopSteps.reduce((n,flight)=>n+flight[2],0),70)
  for(let z=220;z<280;z+=.1){
    const p={x:601.18,z}
    assert.ok(allowed(p)&&!collision(p,world.colliders),'blocked descent at '+z)
    assert.ok(Math.abs(ground(p.x,z+.1)-ground(p.x,z))<.04,'grade break at '+z)
  }
})

test('free walking circles the Xerri garden and descends all 44 treads to the harbour',()=>{
  const open=(x,z)=>allowed({x,z})&&!collision({x,z},world.colliders)
  // Independent of the tour. Trace the west, north, east and south sides
  // just beyond the railings, then try walking directly into the bed.
  const position=t=>({x:586.47+8.031*Math.cos(t),z:-244.49+9.436*Math.sin(t)})
  const p=position(0)
  for(let i=1;i<=160;i++){
    const q=position(i*Math.PI/80)
    assert.ok(open(q.x,q.z),'closed garden path '+[q.x,q.z])
    move(p,q.x-p.x,q.z-p.z,world.colliders)
    assert.ok(dist(p,q)<.001)
  }
  move(p,-10,0,world.colliders)
  assert.ok(p.x>592.87&&p.x<594,'the railing must stop the player')
  const step={x:598.79,z:-254.99}
  for(let i=1;i<=176;i++){
    const q={x:598.79-2.25*i/176,z:-254.99-49.12*i/176}
    assert.ok(open(q.x,q.z))
    assert.ok(Math.abs(ground(q.x,q.z)-ground(step.x,step.z))<.16,'abrupt drop on step '+Math.ceil(i/4))
    move(step,q.x-step.x,q.z-step.z,world.colliders)
    assert.ok(dist(q,step)<.001)
  }
  move(step,0,-22,world.colliders)
  assert.ok(step.z< -314&&step.z> -319,'missing parapet at the apron')
})

test('the Demajo entrance, church mosaic, bronze group and auberge tablet face the pavement',()=>{
  world.scene.updateMatrixWorld(true)
  for(const [slug,close,key] of [['demajo',true,'ak-portal'],['aragon-west',true,'ar-shutter'],
    ['xerri',false,'is-xerri'],['xerri',true,'is-xerri'],['canopy',false,'ak-madonna'],['oriel',false,'bn-oriel']]){
    const spot=details.find(p=>p.slug===slug)
    const {view:{x,z},yaw,pitch}=close?spot.close:spot
    const origin=new T.Vector3(x,ground(x,z)+1.68,z)
    const dir=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    const hit=new T.Raycaster(origin,dir,.01,32).intersectObjects(world.groups,false)
      .find(h=>!h.object.material.transparent&&!h.object.material.alphaTest)
    assert.equal(hit?.object.material.map,world.mats[key].map,slug)
  }
  const y=ground(602.8,58.23)
  const ray=new T.Raycaster(new T.Vector3(599.34,y+4.88,58.23),new T.Vector3(1,0,0),0,10)
  const first=ray.intersectObjects(world.groups,false)[0]
  assert.equal(first?.object.material.name,'gd-icon')
  assert.ok(first.distance>6.6,'the mosaic must be behind the portico')
})

import {bakeryFlights} from '../src/bakeryFlights.js'
test('the narrow stair streets have physical treads and open walking lines on each flight',()=>{
  const surfaces=world.groups.filter(m=>m.material.name==='paving')
  assert.equal(bakeryFlights.slice(-2).reduce((sum,[,,n])=>sum+n,0),30)
  for(const [[x,z],[u,v],n] of bakeryFlights){
    const p=t=>({x:x+(u-x)*t/n,z:z+(v-z)*t/n})
    // St Dominic has three clusters of pots on its centre line. Follow
    // the unobstructed lane on the school side for the length of both runs.
    const lane=x>740&&x<742?-1.11:0
    for(let i=0;i<=n;i+=.125){
      const q=p(i)
      q.x+=lane
      assert.ok(allowed(q)&&!collision(q,world.colliders),'blocked flight at '+JSON.stringify(q))
    }
    function tread(t){
      const a=p(t),y=ground(a.x,a.z)
      const ray=new T.Raycaster(new T.Vector3(a.x,y+.35,a.z),new T.Vector3(0,-1,0),0,.673)
      const [hit]=ray.intersectObjects(surfaces,false)
      assert.ok(hit&&Math.abs(hit.point.y-y)<.163,'tread near '+JSON.stringify(a))
      return hit.point.y
    }
    for(const i of [2,Math.floor(n/2),n-2]){
      assert.ok(tread(i-.105)>tread(i+.043)+.04,'riser at '+JSON.stringify(p(i)))
    }
  }
})
import {curtainZ} from '../src/barrieraGrade.js'
test('the stone coping follows the high pavement along the olive trees',()=>{
  const wall=world.groups.filter(m=>m.material.name==='light')
  for(const x of [379,401,422,436,464,488,512,533,543]){
    const z=curtainZ(x),level=ground(x,z-1.6)
    const [hit]=new T.Raycaster(new T.Vector3(x,level+1.5,z),new T.Vector3(0,-1,0),0,2).intersectObjects(wall,false)
    assert.ok(hit&&hit.point.y-level>.78&&hit.point.y-level<1.14,'coping at '+x)
  }
})

test('the St Barbara lookout rises from one parapet platform and ends at the dome',()=>{
  // An undifferentiated building on the round footprint used to rise
  // through the roof. Probe its centre, the dome, then the outer apron.
  const surfaces=world.groups.filter(m=>!m.material.transparent)
  for(const [r,low,high]of [[0,-14.91,-14.47],[1.42,-15.83,-15.39],[2.53,-20.77,-20.49]]){
    const start=new T.Vector3(368.579,1,279.172+r)
    const [hit]=new T.Raycaster(start,new T.Vector3(0,-1,0),0,42).intersectObjects(surfaces,false)
    assert.ok(hit&&hit.point.y>low&&hit.point.y<high,'lookout '+r+' m, height '+hit?.point.y)
  }
})

test('stone reveals and trees leave the new street photographs visible at eye height',()=>{
  const opaque=world.groups.filter(m=>!m.material.transparent)
  for(const [slug,near,key,min] of [['breakwater',true,'Breakwater Bar',3],
    ['paolina-blue',true,'lv-vestibule',6],['paulos',true,'lv-corridor',5],
    ['beati-paoli',true,'St Paul Street · signs',3],['paul-pair',false,'lv-pair',6],
    ['paul-pair',true,'lv-pair',5],['saint-pauls-entrance',false,'pj-portal',5],
    ['camilleri-store',true,'pj-camilleri',3],['joseph-galea',false,'pj-galea',8],
    ['franciscan-doors',true,'pj-friars',3],['paul-golden-halo',false,'slp-paul',5],
    ['shipwreck-doors',false,'pc-doors',5],['shipwreck-bells',true,'pc-tower',20],
    ['shipwreck-west',true,'pc-wing',10],['shipwreck-centre',false,'pc-paul',10],
    ['shipwreck-arch',false,'pc-arch',7.5],['shipwreck-feast',false,'pc-feast',10],
    ['shipwreck-oratory',true,'pc-oratory',6],
    ['azzopardi-corner',true,'slp-corner',5],['lucia-descent',true,'slp-ascent',2],
    ['paul-sacristy',true,'slp-door',3],['sacristy-crest',true,'slp-crest',3],
    ['sacristy-paul',true,'slp-statue',7],['sacristy-tablet',true,'slp-plaque',1.6],
    ['baptist-lamb',true,'slp-john',2],
    ['wells-paul',false,'mr-paul',8],['wells-paul',true,'mr-paul',5],
    ['arcipierku',false,'Arcipierku shop fascia',5],
    ['lascaris-annex',true,'lx-annex',14],['barrakka-lift',false,'lx-entry',16],
    ['barrakka-lift',true,'lx-lift',8],['customs-house',true,'lx-portal',11],
    ['st-publius',true,'lx-publius',3],['sultan-fountain',true,'le-fountain',7],
    ['liesse-church',false,'le-relief',17],['liesse-church',true,'le-relief',9],
    ['liesse-hill',true,'le-hill',4],['harbour-club',true,'br-terrace',3],
    ['strapped-door',true,'br-strap',4],['barklori',true,'br-boats',3],
    ['barriera-stores',true,'br-front',9],['nix-mangiari',true,'br-wharf',23],
    ['blue-galleries',true,'br-iniala',8],['barbara-navy',false,'br-navy',9],
    ['barbara-ochre',true,'br-open',7],['pixkerija',true,'px-hall',10],
    ['sanitary-office',false,'px-portal',9],['sanitary-office',true,'px-portal',7],
    ['marsamxett-ferry',false,'fl-boat',10],['marsamxett-ferry',true,'fl-boat',2.4],
    ['quay-arches',false,'pt-marsa',8],['marine-police',true,'Porticello · station',11],
    ['cockneys',true,'Cockney’s · St Mark Street',3.3],['boat-stores',true,'fl-quay',5],
    ['marsamxett-blue',true,'fl-blue',7],['marsamxett-cream',false,'fl-blue',8],
    ['windmill-round',false,'wm-round',11],['windmill-corbels',true,'wm-green',5],
    ['sappers-corner',true,'wm-piazza',11],['spencer-battery',true,'wm-rampart',5],
    ['admiralty-house',true,'ah-arms relief',11],['osborne-shutters',false,'sm-side',11],
    ['wine-gallery',false,'sm-bargain',7],['palazzo-laparelli',true,'sm-laparelli',3],
    ['hastings-store',true,'sm-hastings',3],['falconeria',true,'sm-oculus',3],
    ['st-mark-steps',true,'sm-name',2],['fortifications-centre',false,'sm-centre',12],['fortifications-centre',true,'fb-tablet',3.8],['patrick-mask',false,'mh-mask',3],
    ['delia-workshop',true,'sm-shield',6],['patrick-votive',false,'mh-votive',2],
    ['modern-buildings',false,'csh-modern',9],['west-madonna',false,'csh-madonna',7],
    ['west-madonna',true,'csh-britto',3],['zizka',false,'42A West Street',5],['miceli-store',true,'Miceli Store',5],
    ['sacred-heart-bakery',false,'lm-heart',10],['sacred-heart-bakery',true,'lm-heart',7],
    ['bakery-salon',false,'gzf-salon',8],['camilleri-optician',true,'gzf-spectacles',3],
    ['bakery-green',true,'rb-east',9],['rubino',true,'Lettering and window displays on Old Bakery Street',2],
    ['old-mint-crossing',true,'lm-corner',3],['lucia-colours',true,'zk-stair',4],
    ['patrick-linen',true,'zk-linen',7],['patrick-brackets',true,'zk-masonry',2],
    ['st-patrick-arch',false,'zk-patrick',9],['st-patrick-arch',true,'zk-patrick',4],
    ['mint-madonna',false,'zk-icon',3],['mint-madonna',true,'zk-icon',1.8],
    ['carmel-case',false,'zk-niche',3],['carmel-case',true,'zk-niche',2],
    ['carmelita',true,'Carmelita brass',3],
    ['carmel-carving',false,'mw-carving',14],['carmel-carving',true,'mw-carving',13],
    ['casa-bolino',true,'mw-bolino',2],['xerri-house',false,'mw-xerri',2],
    ['hollywood-display',false,'Republic 92–104 · hand-painted signs and prints',5],
    ['nicholas-tablet',false,'nr-tablet',6],['all-souls',true,'brt-souls',4],
    ['coleridge',true,'frt-ninetytwo',4],['forni-portals',false,'frt-portals',7],
    ['forni-iron',true,'bn-panels',3],['west-tablet',false,'mw-west',4],
    ['marsamxett-corner',false,'mk-corner',16],['st-michael',false,'mk-vault',14],
    ['west-arches',false,'bp-arches',12],['gunpost',true,'bv-gunpost',2.5],
    ['baviere-tablet',true,'bv-memorial',1.7],['auberge-baviere',true,'bv-portal',5],
    ['english-curtain',true,'bs-curtain',3.3],
    ['exam-centre',true,'St Elmo Exams Centre enamel sign',5],
    ['old-museum',false,'fj-museum',6],['curtain-passage',false,'fj-curtain',6],
    ['pieta',true,'sd-pieta',3.8],['pieta',false,'sd-pieta',5.8],
    ['lourdes',false,'su-lourdes',6.4],['lourdes',true,'su-lourdes',5],
    ['ursula-loggias',true,'su-corner',3.5],
    ['hollywood-counter',false,'Hollywood · back cabinets',7.2],
    ['nicholas-uphill',true,'sn-uphill',4],['nicholas-bows',true,'sn-uphill',4],
    ['turquoise-arch',true,'sn-uphill',3],['jeffs',true,'shop-snacks',3],
    ['gaspe-corner',false,'229 · worn timber shutters',4],
    ['ta-nenu',true,'nn-bakery',6],['paul-fanlights',true,'pm-uphill',4],['dominic-arch',false,'do-corner',6],
    ['kween-shutter',true,'hw-shutter',2],
    ['camarata-corner',true,'hw-crossing',2],['camarata',true,'hw-arches',3],
    ['paul-laundry',false,'hl-paul',16],['evans-building',false,'ev-front',34],['francis-paola',false,'hl-francis',6],
    ['arts-entrance',true,'ms-stairs',11],
    ['dominic-grotto',true,'dn-grotto relief',1.65],['brunet',false,'fr-art',9],
    ['design-cluster',true,'fr-bull',4],['mattia-preti',false,'md-preti',11],
    ['mattia-preti',true,'md-preti',3],['bowed-balcony',true,'uc-bow',4],
    ['decelis-house',true,'mb-decelis',2],['decelis-tablet',true,'mb-tablet',1],
    ['battery-tile',true,'mb-tile',1],['battery-ivory',false,'mb-victoria',8],
    ['battery-v-sixty',true,'Battery Street · V60',1],
    ['paul-dark-case',false,'pn-black',10],['paul-grey',true,'pn-grey',4],
    ['bonnici-press',true,'pn-press',7],['palazzo-san-pawl',true,'pn-pawl',4],
    ['prince-orange',true,'pn-prince',3],['peter-alcantara',true,'pn-peter',2],
    ['croce-bonaci',false,'su-harbour',9],['st-lucy',false,'ls-front',11],
    ['st-mary-flats',false,'un-flats',9],['john-steps',true,'gz-john',12],
    ['republic-cases',true,'hr-houses',8],['lucia-niches',true,'slp-john',5],
    ['pilar',true,'pi-angel',4],['harbour-rails',false,'pi-harbour',16],
    ['capo-crudo',false,'mx-dome',7],['boat-stores-east',true,'cp-curtain',4],
    ['boat-mural',false,'cp-blue',10],['boat-mural',true,'cp-blue',4],
    ['pinto-stores',false,'pt-pinto',17],['pinto-stores',true,'pt-grilles',10],
    ['pinto-gallery',false,'pt-pinto',18],['pinto-wing',true,'pt-pinto',7],
    ['elmo-watch',false,'cp-tower',9],['elmo-pair',true,'cp-tower',3],
    ['camilleri-dolceria',false,'Camilleri fascia and valance',8],['camilleri-dolceria',true,'me-light',5],
    ['greek-george',true,'me-door',4],['merchants-vine',true,'me-gallery',12],
    ['merchants-shutter',true,'me-light',2],['republic-ochre-door',true,'rp-doors',4]]){
    const spot=details.find(q=>q.slug===slug)
    const {view:{x,z},yaw,pitch}=near?spot.close:spot
    const dir=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    // The Evans view crosses the entire forecourt to the centre window.
    const [hit]=new T.Raycaster(new T.Vector3(x,ground(x,z)+1.68,z),dir,.01,Math.max(21,min+3)).intersectObjects(opaque,false)
    assert.equal(hit?.object.material.name,key,slug)
    assert.ok(hit.distance>min,slug)
  }
})

import {ursulaStairs} from '../src/streetStudies.js'
import {ursulaAxis,batteryBreaks,batteryAxis} from '../src/batteryGrade.js'
import {batteryCourses,batteryPoint,batteryPosts} from '../src/batterySteps.js'
import {batteryCuts} from '../src/batteryRow.js'
test('St Ursula has 142 worn nosings and an open walk from Melita to St John',()=>{
  const {start,end,count}=ursulaStairs
  assert.equal(count,142)
  const steps=world.groups.filter(m=>m.material.name==='su-harbour')
  const hitAt=t=>{
    const x=start+t*(end-start)/count,z=ursulaAxis(x),y=ground(x,z)
    const [hit]=new T.Raycaster(new T.Vector3(x,y+.275,z),new T.Vector3(0,-1,0),0,.531).intersectObjects(steps,false)
    assert.ok(hit&&Math.abs(hit.point.y-y)<.165,'missing tread '+t)
    return hit.point.y
  }
  for(let i=1;i<=count;i++){
    const x=start+i*(end-start)/count,z=ursulaAxis(x)
    for(const d of [-1,0,1])assert.ok(allowed({x,z:z+d})&&!collision({x,z:z+d},world.colliders),'obstruction on step '+i)
    const rise=hitAt(i-.071)-(i<count?hitAt(i+.027):ground(x,z))
    assert.ok(rise>.08&&rise<.179,'bad riser '+i+' ('+rise+')')
  }
})
test('Battery and Melita share a junction with a continuous grade from St Ursula',()=>{
  const road=x=>ground(x,batteryAxis(x))
  assert.ok(Math.abs(road(244.15)+3.33)<.02)
  assert.ok(Math.abs(road(290.8)+11.66)<.03)
  const mean=(road(244.15)-road(290.8))/46.65
  assert.ok(mean>.17&&mean<.19)
  for(let i=0;i<batteryCourses.length;i++){
    const a=batteryBreaks[i],b=batteryBreaks[i+1]
    const slope=(road(a)-road(b))/(b-a)
    assert.ok(i%2?slope>.014&&slope<.021:slope>.18&&slope<.245,'Battery section '+i)
    for(let s=a;s<b;s+=.1){
      assert.ok(Math.abs(road(s)-road(s-.1))<.025)
      for(const d of [-1.74,1.74])assert.ok(Math.abs(ground(...batteryPoint(s,d))-road(s))<.012)
    }
  }
  const melita=z=>ground(244.15+.73*(256.35-z)/28.67,z)
  assert.ok(Math.abs(melita(227.68)-1.8)<.05)
  for(let z=228;z<=256.35;z+=.1)assert.ok(Math.abs(melita(z)-melita(z-.1))<.026,'Melita grade at '+z)
})

test('the door surround leaves the entire Decelis inscription visible from Melita',()=>{
  const {x,z}=details.find(s=>s.slug==='decelis-tablet').close.view
  const eye=new T.Vector3(x,ground(x,z)+1.68,z)
  const wall=([u,d])=>[248.05-(.42*u+21.93*d)/Math.hypot(.42,21.93),
    229.86+(21.93*u-.42*d)/Math.hypot(.42,21.93)]
  const centre=ground(...wall([4.092,0]))+2.193
  const opaque=world.groups.filter(m=>!m.material.transparent&&m.geometry.boundingSphere.distanceToPoint(eye)<4)
  for(const s of [-.481,0,.481])for(const t of [-.109,.109]){
    const [a,b]=wall([4.092-1.493+s,.079])
    const dir=new T.Vector3(a,centre+t,b).sub(eye).normalize()
    const [first]=new T.Raycaster(eye,dir,.01,4).intersectObjects(opaque,false)
    assert.equal(first?.object.material.name,'mb-tablet','obstruction at '+[s,t])
  }
})

test('Battery has three flights, two level landings and space to pass the cast iron posts',()=>{
  const treads=world.groups.filter(m=>m.material.name==='Battery · limestone treads')
  assert.ok(treads.length)
  const sample=(s,d)=>{
    const [x,z]=batteryPoint(s,d),y=ground(x,z)
    const ray=new T.Raycaster(new T.Vector3(x,y+.5,z),new T.Vector3(0,-1,0),0,.65)
    const [hit]=ray.intersectObjects(treads,false)
    assert.ok(hit&&hit.point.y>y-.013&&hit.point.y<y+.145,'missing step '+s+' at '+d)
    return hit.point.y
  }
  let steps=0
  for(const [i,m]of batteryCourses.entries()){
    const a=batteryBreaks[i],b=batteryBreaks[i+1]
    for(let j=1;j<=m;j++){
      const s=a+(b-a)*j/m
      for(const d of [-1.18,.02,1.491]){
        const down=s===batteryBreaks.at(-1)?ground(...batteryPoint(s+.042,d)):sample(s+.042,d)
        const drop=sample(s-.042,d)-down
        assert.ok(i%2?Math.abs(drop)<.027:drop>.059&&drop<.148,'drop '+drop+' at '+s)
      }
      if(i%2===0)steps++
    }
  }
  assert.equal(steps,68)
  for(const [x,z]of batteryPosts)assert.ok(collision({x,z},world.colliders))
  for(const d of [-.822,1.551])for(let s=246.5;s<292.2;s+=.081){
    const [x,z]=batteryPoint(s,d)
    assert.ok(allowed({x,z})&&!collision({x,z},world.colliders),'blocked at '+[x,z])
  }
})

test('no coloured façade detail extends outside the city scene',()=>{
  // A missing depth used the tricolour plaque’s paint as its thickness.
  // Every vertex was finite, but the strips crossed several streets.
  for(const mesh of world.groups){
    if(mesh.material!==world.mats.flat)continue
    const bounds=mesh.geometry.boundingSphere
    assert.ok(bounds&&bounds.radius<1800&&bounds.center.length()<2100,
      'Out-of-scale detail near '+bounds?.center.toArray().join(',')+' with radius '+bounds?.radius)
  }
})

import peninsula from '../src/peninsula.json' with {type:'json'}
import {daPippoCuts} from '../src/daPippo.js'
import {streetWalls} from '../src/roaming.js'
import {giezuCuts,johnSteps} from '../src/giezu.js'
import {johnAxis,shortFlight} from '../src/ursulaGrade.js'
import {ursulaNorthCuts} from '../src/ursulaNorth.js'
import {luciaCuts} from '../src/luciaSteps.js'
import {ursulaCentralCuts} from '../src/ursulaCentral.js'
import {ursulaSouthCuts} from '../src/ursulaSouth.js'
import {republicDoorCuts} from '../src/republicHundred.js'

test('lower Republic and the stair streets have open reveals below the fanlights',()=>{
  // The west side of Santa Luċija uses the surveyed replacement wall.
  const lots=[...district.blocks,...peninsula.lots.filter(([id])=>id!==342702020),
    [342702020,0,0,streetWalls[6][0]]]
  const opaque=world.groups.filter(m=>!m.material.transparent)
  let checked=0
  for(const [id,,,ring] of lots)for(let j=0;j<ring.length;j++){
    const cuts=giezuCuts(id,j)??ursulaNorthCuts(id,j)??luciaCuts(id,j)??
      ursulaCentralCuts(id,j)??ursulaSouthCuts(id,j)??(id===261426808&&j===2?republicDoorCuts:[])
    if(!cuts.length)continue
    const [a,b]=ring[j],[u,v]=ring[(j+1)%ring.length]
    const L=Math.hypot(u-a,v-b),c=(u-a)/L,s=(v-b)/L
    for(const {centre:t,width,depth} of cuts){
      // Check both leaves as well as the centre stile of the five new
      // Lower Republic doors. Their shared wall used to fill the reveals.
      for(const offset of id===261426808?[-.22,0,.22]:[0]){
        const x=a+(t+offset*width)*c,z=b+(t+offset*width)*s
        // The bronze slot at 97 stands proud of the leaf. Cast above it.
        const eye=new T.Vector3(x-.73*s,ground(x,z)+(id===261426808?1.57:1.366),z+.73*c)
        const ray=new T.Raycaster(eye,new T.Vector3(s,0,-c),.001,4)
        const near=opaque.filter(m=>m.geometry.boundingSphere.distanceToPoint(eye)<4)
        const [hit]=ray.intersectObjects(near,false)
        const minDepth=id===261426808?depth-.21:.03
        assert.ok(hit&&hit.distance>.73+minDepth,'blocked opening '+[id,j,t,offset,hit?.object.material.name,hit?.distance])
      }
      checked++
    }
  }
  assert.equal(checked,182)
})
test('the 65 St John treads and 13 steps beside the church meet the walking surface',()=>{
  const [a,b,n]=johnSteps,[l,r,m]=shortFlight
  assert.deepEqual([n,m],[65,13])
  for(const [name,count,point] of [
    ['gz-john',n,t=>[johnAxis(a+t*(b-a)),a+t*(b-a)]],
    ['su-harbour',m,t=>[l+t*(r-l),224.4-.156*t]]
  ]){
    const stones=world.groups.filter(mesh=>mesh.material.name===name)
    let last=Infinity
    for(let i=0;i<count;i++){
      const [x,z]=point((i+.5)/count),y=ground(x,z)
      const ray=new T.Raycaster(new T.Vector3(x,y+.31,z),new T.Vector3(0,-1,0),0,.6)
      const [hit]=ray.intersectObjects(stones,false)
      assert.ok(hit&&Math.abs(hit.point.y-y)<.15&&last>hit.point.y,name+' tread '+i)
      last=hit.point.y
    }
  }
  // The crossfall of the long, rising road must not follow the cliff below.
  for(let x=450;x<=565;x++)assert.ok(Math.abs(ground(x,220)-ground(x,224))<.055,'crossfall at '+x)
})

import {sphinxOpening,casaOpening} from '../src/republicBank.js'
import {climbDoors} from '../src/nicholasClimb.js'
import {dominicFlankDoors} from '../src/dominicFlank.js'
import {lowerEastCuts} from '../src/nicholasLowerEast.js'
import {dominicHillCuts} from '../src/dominicHill.js'
import {ursulaHillCuts} from '../src/ursulaHill.js'
import {ursulaLowerCuts} from '../src/ursulaLower.js'
import {gugarDoors} from '../src/gugar.js'
import {pastryDoor} from '../src/jeffs.js'
import {paulLot} from '../src/paulPlan.js'
import {paulNorthCuts} from '../src/paulNorth.js'
import {paulMarketCuts} from '../src/paulMarket.js'
import {paulWestCuts} from '../src/paulWest.js'
import {nenuCuts} from '../src/nenu.js'
import {breakwaterCuts} from '../src/breakwater.js'
import {evansCuts} from '../src/evans.js'
import {hospitalEastCuts} from '../src/hospitalEast.js'
import {hospitalWestCuts} from '../src/hospitalWest.js'
import {hospitalLowerCuts} from '../src/hospitalLower.js'
import {bavariaCuts} from '../src/bavaria.js'
import {bavariaApproachCuts} from '../src/bavariaApproach.js'
import {forniReturnCuts} from '../src/forniReturn.js'
import {bullReturnCuts} from '../src/bullReturn.js'
import {nicholasReturnCuts} from '../src/nicholasReturn.js'
import {pilarCuts} from '../src/pilar.js'
import {pintoCuts} from '../src/pinto.js'
import {merchantsEndCuts} from '../src/merchantsEnd.js'
import {centralBankCuts} from '../src/centralBank.js'
import {landFrontCuts} from '../src/landFront.js'
import {barrakkaWestCuts} from '../src/barrakkaWest.js'
import {lvantCuts} from '../src/lvant.js'
import {mediterranCuts} from '../src/mediterran.js'
import {infirmaryCoastCuts} from '../src/infirmaryCoast.js'
import {ibjarCuts} from '../src/ibjar.js'
import {barrieraCuts} from '../src/barriera.js'
import {liesseCuts} from '../src/liesse.js'
import {lascarisCuts} from '../src/lascaris.js'
import {pixkerijaCuts} from '../src/pixkerija.js'
import {ferryLandingCuts} from '../src/ferryLanding.js'
import {windmillCuts} from '../src/windmill.js'
import {porticelloCuts} from '../src/porticello.js'
import {fortressBuildersCuts} from '../src/fortressBuilders.js'
import {stMarkCuts} from '../src/stMark.js'
import {mintHeadCuts} from '../src/mintHead.js'
import {admiraltyCuts} from '../src/admiralty.js'
import {carmelShoreCuts} from '../src/carmelShore.js'
import {carmelWestCuts} from '../src/carmelWest.js'
import {zekkaSouthCuts} from '../src/zekkaSouth.js'
import {johnMintCuts} from '../src/johnMint.js'
import {guzeCuts} from '../src/guze.js'
import {bakeryRubinoCuts} from '../src/bakeryRubino.js'
import {luciaMintCuts} from '../src/luciaMint.js'
import {zekkaCuts} from '../src/zekka.js'
import {mintWestCuts} from '../src/mintWest.js'
import {michaelCuts} from '../src/michael.js'
import {fortHomeCuts} from '../src/fortHomes.js'
import {elmoFlatsCuts} from '../src/elmoFlats.js'
import {josephCuts} from '../src/josephHouses.js'
import {josephFlight,stairZ,terraceEdge} from '../src/josephGrade.js'
import {fossaCuts} from '../src/fossa.js'
import {fossaFlights} from '../src/fossaFlights.js'
import {curtainLine} from '../src/fossaGrade.js'
import {northStepsCuts} from '../src/northSteps.js'
import {hospitalNorthCuts} from '../src/hospitalNorth.js'

test('the palace, North Street and the lower houses have open door reveals on both leaves',()=>{
  let count=0
  const opaque=world.groups.filter(m=>!m.material.transparent)
  for(const [id,,,ring]of [...district.blocks,...peninsula.lots,paulLot,[-2,null,null,parisotRing],['W3',null,null,streetWalls[3][0]],...[5,6,7].map(i=>['W'+i,null,null,streetWalls[i][0]])])for(let e=0;e<ring.length;e++){
    const [x,z]=ring[e],[a,b]=ring[(e+1)%ring.length],L=Math.hypot(a-x,b-z)
    const openings=(id==='W3'&&e===0?daPippoCuts:republicCuts(id,e,L))??(id===261426805&&e===0?dolceriaCuts:
      id===261426806?[null,null,[pastryDoor],climbDoors,[...gugarDoors(Math.hypot(50.71,1.17)),stElmoOpening(Math.hypot(50.71,1.17))],dominicFlankDoors][e]:
      !e&&(id===261426826?shopOpenings.get(id).bays():id===261427493?[sphinxOpening,casaOpening]:null))
    const doors=openings?openings.map(([centre,width,depth])=>({centre,width,depth})):
      dominicHillCuts(id,e)??ursulaHillCuts(id,e)??ursulaLowerCuts(id,e)??
      lowerEastCuts(id,e)??paulNorthCuts(id,e)??paulMarketCuts(id,e)??paulWestCuts(id,e)??nenuCuts(id,e)??breakwaterCuts(id,e)??
      evansCuts(id,e)??hospitalEastCuts(id,e)??hospitalWestCuts(id,e)??hospitalLowerCuts(id,e)??
      (ring===parisotRing&&e===1?parisotCuts:undefined)??
      pilarCuts(id,e,L)??pintoCuts(id,e,L)??merchantsEndCuts(id,e,L)??
      centralBankCuts(id,e,L)??landFrontCuts(id,e,L)??barrakkaWestCuts(id,e,L)??batteryCuts(id,e)??
      lvantCuts(id,e)??mediterranCuts(id,e,L)??infirmaryCoastCuts(id,e)??ibjarCuts(id,e,L)??
      barrieraCuts(id,e)??lascarisCuts(id,e,L)??liesseCuts(id,e)??pixkerijaCuts(id,e)??
      ferryLandingCuts(id,e)??windmillCuts(id,e)??porticelloCuts(id,e)??fortressBuildersCuts(id,e)??stMarkCuts(id,e)??mintHeadCuts(id,e)??admiraltyCuts(id,e)??carmelShoreCuts(id,e)??
      carmelWestCuts(id,e)??zekkaSouthCuts(id,e)??johnMintCuts(id,e)??guzeCuts(id,e)??
      bakeryRubinoCuts(id,e)??luciaMintCuts(id,e)??zekkaCuts(id,e)??
      forniReturnCuts(id,e)??bullReturnCuts(id,e)??nicholasReturnCuts(id,e)??mintWestCuts(id,e)??
      bavariaCuts(id,e)??bavariaApproachCuts(id,e)??michaelCuts(id,e)??
      fortHomeCuts(id,e)??josephCuts(id,e)??elmoFlatsCuts(id,e)??
      fossaCuts(id,e)??northStepsCuts(id,e)??hospitalNorthCuts(id,e)
    if(!doors?.length)continue
    const u=(a-x)/L,v=(b-z)/L
    for(const {centre,width,depth}of doors){
      for(const s of [-.14,.14]){
        const p=x+(centre+s*width)*u,q=z+(centre+s*width)*v
        // At Jeff’s the sightline must pass above the pastry display.
        // The two neighbouring entrances at Battery House share the
        // landing at the top of their four steps, above the main flight.
        const floor=id===551049888&&e===1&&[14.73,16.57].includes(centre)?
          ground(x+11.15*u,z+11.15*v)+.597:ground(p,q)
        const eye=new T.Vector3(p-.73*v,floor+(id===261426806&&e===2?2.033:1.696),q+.73*u)
        const ray=new T.Raycaster(eye,new T.Vector3(v,0,-u),.001,depth+1.94)
        const [hit]=ray.intersectObjects(opaque.filter(m=>m.geometry.boundingSphere.distanceToPoint(eye)<ray.far),false)
        assert.ok(hit&&hit.distance>.73+depth*.47,'blocked door '+[id,e,centre,s,hit?.distance])
      }
      count++
    }
  }
  assert.equal(count,2425)
})

test('the fixed display sits left of the glazed door at 183 and the sign projects over both',()=>{
  const ring=peninsula.lots.find(a=>a[0]===261426842)[3]
  const [x,z]=ring[2],[a,b]=ring[3],L=Math.hypot(a-x,b-z),u=(a-x)/L,v=(b-z)/L
  const {centre}=paulMarketCuts(261426842,2)[2],X=x+centre*u,Z=z+centre*v
  const ray=new T.Raycaster(),dir=new T.Vector3(v,0,-u)
  for(const [across,above,key,reach] of [[-.492,1.506,'pm-window',2.37],[.789,1.661,'pm-roundel',2.369],[0,3.313,'pm-Market',1.551]]){
    const origin=new T.Vector3(X+u*across-v*2,ground(X,Z)+above,Z+v*across+u*2)
    ray.set(origin,dir)
    const [hit]=ray.intersectObjects(world.groups.filter(g=>g.geometry.boundingSphere.distanceToPoint(origin)<3),false)
    assert.equal(hit.object.material.name,key)
    assert.ok(Math.abs(hit.distance-reach)<.012)
  }
})

test('the North Street and Steps Street treads land on the walking surface above St Joseph',()=>{
  const stones=world.groups.filter(m=>m.material.name==='fn-treads')
  assert.deepEqual(fossaFlights.map(a=>a[2]),[50,38,20])
  for(const [a,b,n,l,r,u,v]of fossaFlights){
    let last=Infinity
    for(let i=0;i<n;i++){
      const t=(i+.5)/n,x=(l+r+(u+v-l-r)*t)*.5,z=-a+(a-b)*t,y=ground(x,z)
      assert.ok(allowed({x,z})&&!collision({x,z},world.colliders))
      const ray=new T.Raycaster(new T.Vector3(x,y+.31,z),new T.Vector3(0,-1,0),0,.62)
      const [hit]=ray.intersectObjects(stones,false)
      assert.ok(hit&&Math.abs(hit.point.y-y)<.173&&last>hit.point.y,'tread '+[x,z,i,hit?.point.y,last])
      last=hit.point.y
    }
  }
  // The kerb at Merchants Street was previously cut by the last façade.
  for(let z=1;z<=102;z+=.125){
    const x=907.63+.032*z
    assert.ok(allowed({x,z})&&!collision({x,z},world.colliders),'pinch at '+z)
  }
})
test('Fountain Street stays open below the French Curtain with no shortcut through the wall',()=>{
  for(let x=854;x<952;x+=.5){
    const z=curtainLine(x)
    assert.ok(collision({x,z},world.colliders))
    assert.ok(!collision({x,z:z+3.2},world.colliders),'street obstructed at '+x)
    assert.ok(ground(x,z-2)-ground(x,z+3.2)>6.7)
  }
})

test('the Evans court gate and the open carriage shelter can be crossed on foot',()=>{
  const {colliders}=world
  for(const [x,z,X,Z]of [[956.37,160,955.843,143.705],[958.003,155.642,972.22,154.835]]){
    for(let i=0;i<=200;i++){
      const p={x:x+(X-x)*i/200,z:z+(Z-z)*i/200}
      assert.ok(allowed(p)&&!collision(p,colliders),'blocked '+JSON.stringify(p))
    }
  }
  for(const [x,z]of [[948,151.97],[965,150.83],[959.856,157.764],[945.31,154.32]])
    assert.ok(collision({x,z},colliders),'missing wall or post '+[x,z])
  const up=new T.Raycaster(new T.Vector3(965,ground(965,155)+1.68,155),new T.Vector3(0,1,0),0,3)
  const [roof]=up.intersectObjects(world.groups,false)
  assert.ok(roof?.distance>1.37&&roof.distance<1.99,'shelter headroom')
})

test('the approach to the green door follows the public road between the parked cars',()=>{
  let previous=ground(808,163)
  for(let i=1;i<=184;i++){
    const x=808+i*.25,z=163.569-(x-808)*.022,y=ground(x,z)
    assert.ok(allowed({x,z})&&!collision({x,z},world.colliders),'no walking line at '+x)
    assert.ok(Math.abs(y-previous)<.034,'abrupt change of slope at '+x)
    previous=y
  }
  const stop=details.find(q=>q.slug==='hospital-green-door')
  for(const {view:{x,z},yaw,pitch} of [stop,stop.close]){
    const dir=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    const [hit]=new T.Raycaster(new T.Vector3(x,ground(x,z)+1.68,z),dir,.01,23)
      .intersectObjects(world.groups.filter(m=>!m.material.transparent),false)
    assert.ok(hit&&hit.point.x>860&&hit.point.x<860.8&&Math.abs(hit.point.z-164.85)<.8,'sightline to the green door')
  }
})

test('St Joseph Street climbs between the rails on individual flagstones below the upper terrace',()=>{
  const {from,to,steps}=josephFlight,d=(to-from)/steps
  const flags=world.groups.filter(m=>m.material.name==='fn-treads')
  const up=x=>ground(x,stairZ(x))
  assert.ok(up(to)-up(from)>6&&up(to)-up(from)<6.4)
  for(const offset of [-1.15,0,1.15]){
    let previous=up(from)
    for(let j=0;j<steps;j++){
      const x=from+(j+.5)*d,z=stairZ(x)+offset,y=ground(x,z)
      assert.ok(allowed({x,z})&&!collision({x,z},world.colliders))
      const ray=new T.Raycaster(new T.Vector3(x,y+.29,z),new T.Vector3(0,-1,0),0,.52)
      const [hit]=ray.intersectObjects(flags,false)
      assert.ok(hit&&hit.point.y>previous+.14&&hit.point.y<previous+.19,'riser at '+[x,z,j,hit?.point.y,previous])
      assert.ok(Math.abs(hit.point.y-y)<.12)
      previous=hit.point.y
    }
  }
  for(let i=1;i<terraceEdge.length;i++){
    const [x,z]=terraceEdge[i-1],[a,b]=terraceEdge[i]
    for(let j=0;j<=40;j++)assert.ok(collision({x:x+(a-x)*j/40,z:z+(b-z)*j/40},world.colliders))
  }
  for(const x of [964,973,984]){
    const z=-64.74-(x-960.45)*1.83/26.99
    assert.ok(ground(x,z-1.25)-ground(x,z+1.25)>6.25,'terrace became a ramp at '+x)
  }
})

test('the St Patrick vault has usable headroom, sixteen descending treads and three clear walking lines',()=>{
  const [[x,z,u,,n]]=patrickStairs
  const pavement=world.groups.filter(m=>m.material.name==='paving')
  const nearby=world.groups.filter(m=>!m.material.transparent&&m.geometry.boundingSphere.distanceToPoint(new T.Vector3(419,-17,-188))<9)
  assert.equal(n,16)
  for(let i=1;i<n;i++){
    const a=x+(u-x)*i/n
    const height=offset=>{
      const p=new T.Vector3(a+offset,ground(a+offset,z)+.32,z)
      const [hit]=new T.Raycaster(p,new T.Vector3(0,-1,0),.01,.6).intersectObjects(pavement,false)
      assert.ok(hit,'missing tread '+i)
      return hit.point.y
    }
    assert.ok(height(.047)-height(-.017)>.061,'reversed riser '+i)
  }
  for(const dz of [-1.16,0,1.16])for(const dir of [-1,1]){
    const start=dir<0?424:414,p={x:start,z:z+dz}
    for(let j=0;j<80;j++){
      move(p,dir/8,0,world.colliders)
      assert.ok(Math.abs(p.x-start-dir*(j+1)/8)<.001)
      if(p.x<417.4||p.x>421.64)continue
      const eye=new T.Vector3(p.x,ground(p.x,p.z)+1.68,p.z)
      const [hit]=new T.Raycaster(eye,new T.Vector3(0,1,0),.01,8).intersectObjects(nearby,false)
      assert.ok(hit&&hit.distance>1.03,'low or missing vault at '+[p.x,p.z,hit?.distance])
    }
  }
})
test('St Lucia descends evenly at Legligin and both sides of the Carmel Street planter are open',()=>{
  let h=ground(427,-107)
  for(let j=1;j<=236;j++){
    const z=-107-j/4,g=ground(427,z)
    assert.ok(g<h&&h-g<.06)
    assert.ok(Math.abs(ground(423,z)-ground(431,z))<.13,'crossfall at '+z)
    h=g
  }
  const bowl={x:466.26,z:-182.86}
  assert.ok(collision(bowl,world.colliders))
  for(const x of [464.97,467.749])for(let i=0;i<=80;i++)
    assert.ok(!collision({x,z:-180.91-i*.05},world.colliders))
})

import {theatreFlights} from '../src/lvant.js'
import {seaFlights,seaAxis} from '../src/infirmaryCoastGrade.js'

test('Old Theatre and the infirmary shore flights have continuous paving and open landings',()=>{
  const shorePoint=u=>[938.39+seaAxis[0]*u,189.01+seaAxis[1]*u]
  const shore=seaFlights.map(([l,r,n])=>[shorePoint(l),shorePoint(r),n])
  const paving=world.groups.filter(m=>m.material.name==='paving')
  const down=new T.Vector3(0,-1,0)
  for(const [flights,count] of [[theatreFlights,129],[shore,63]]){
    assert.equal(flights.reduce((sum,f)=>sum+f[2],0),count)
    let previous
    for(const [[x,z],[u,v],n] of flights){
      const L=Math.hypot(u-x,v-z)
      if(previous){
        const [a,b]=previous
        for(let i=0;i<=12;i++){
          const p={x:a+(x-a)*i/12,z:b+(z-b)*i/12}
          assert.ok(allowed(p)&&!collision(p,world.colliders),'closed landing at '+[p.x,p.z])
        }
      }
      for(let j=0;j<n;j++){
        const t=(j+.5)/n,a=x+(u-x)*t,b=z+(v-z)*t
        for(const offset of [-.53,0,.53]){
          const p={x:a-(v-z)*offset/L,z:b+(u-x)*offset/L}
          assert.ok(allowed(p)&&!collision(p,world.colliders),'blocked step at '+[p.x,p.z])
        }
        const y=ground(a,b),eye=new T.Vector3(a,y+.29,b)
        const [hit]=new T.Raycaster(eye,down,.01,.478).intersectObjects(
          paving.filter(m=>m.geometry.boundingSphere.distanceToPoint(eye)<.48),false)
        assert.ok(hit&&Math.abs(hit.point.y-y)<.165,'missing paving at '+[a,b])
      }
      previous=[u,v]
    }
  }
})

import {reginaBays,arcadeDepth} from '../src/reginaPlan.js'
import {REGINA,newsstandCentre} from '../src/centreMap.js'

test('both end arches of Kingsway Palace stay open and the shop windows are recessed beyond the public passage',()=>{
  const [[x,z],[X,Z]]=district.blocks.find(([id])=>id===REGINA)[3]
  const L=Math.hypot(X-x,Z-z),tx=(X-x)/L,tz=(Z-z)/L
  const at=(u,d)=>({x:x+tx*u+tz*d,z:z+tz*u-tx*d})
  const opaque=world.groups.filter(o=>!o.material.transparent)
  function first(p,h,dir,limit){
    const origin=new T.Vector3(p.x,ground(p.x,p.z)+h,p.z)
    const close=opaque.filter(m=>m.geometry.boundingSphere.distanceToPoint(origin)<limit)
    return new T.Raycaster(origin,dir,.01,limit).intersectObjects(close,false)[0]
  }
  const up=new T.Vector3(0,1,0),into=new T.Vector3(tz,0,-tx)
  for(const d of [2.41,2.65,2.91]){
    const player=at(-2,d)
    for(let u=-2;u<L+2;u+=.12){
      const p=at(u,d)
      assert.ok(allowed(p)&&!collision(p,world.colliders),'blocked cross-section '+[u,d])
      move(player,p.x-player.x,p.z-player.z,world.colliders)
      assert.ok(dist(p,player)<.002)
    }
  }
  for(let u=.55;u<L-.42;u+=1.127){
    const h=first(at(u,2.583),.5,up,9.5)?.distance
    assert.ok(h>3.1&&h<8.7,'missing vault or low clearance at '+u+' m, hit '+h)
  }
  for(const [u,b,depth,,key]of reginaBays){
    for(const side of [-.14,.14]){
      const h=first(at(u+side*b,arcadeDepth-.737),1.67,into,depth+1.938)
      assert.ok(h&&h.distance>.737+.47*depth,'flat or hidden case at '+key)
    }
    assert.equal(allowed(at(u,arcadeDepth+.5)),false,'inside shop '+key)
  }
})

test('St John’s Square has a walkable canopy edge, a low kiosk and an unobstructed lion from both viewpoints',()=>{
  const [x,z]=newsstandCentre
  assert.equal(allowed({x,z}),false)
  const p={x,z:z-2.489}
  assert.ok(allowed(p)&&!collision(p,world.colliders))
  const sky=new T.Vector3(0,-1,0),top=new T.Vector3(x,ground(x,z)+9,z)
  const near=world.groups.filter(o=>!o.material.transparent&&o.geometry.boundingSphere.distanceToPoint(top)<18)
  const roof=new T.Raycaster(top,sky,0,9).intersectObjects(near,false)[0]
  assert.ok(roof&&9-roof.distance>=4&&9-roof.distance<4.5)
  const lion=buildingView('?view=john-lion')
  for(const {view,yaw,pitch}of [lion,lion.close]){
    const eye=new T.Vector3(view.x,ground(view.x,view.z)+1.68,view.z)
    const dir=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    const hit=new T.Raycaster(eye,dir,.01,8).intersectObjects(near,false)[0]
    assert.equal(hit?.object.material.name,'jsq-lion')
    assert.ok(hit.point.y-ground(357.62,12.81)>3)
  }
})

test('the carved bow, paired blue door and two sides of Mizzi face the pedestrian lane',()=>{
  const opaque=world.groups.filter(m=>!m.material.transparent)
  const look=(x,z,h,dx,dz,max=5)=>{
    const eye=new T.Vector3(x,ground(x,z)+h,z)
    return new T.Raycaster(eye,new T.Vector3(dx,0,dz),.01,max)
      .intersectObjects(opaque,false)[0]?.object.material.name
  }
  assert.equal(look(267.84,59.03,6.18,0,-1),'zak-bow')
  assert.equal(look(268.46,58.052,1.565,0,1),'zak-blue')
  assert.equal(look(332.58,58.9,2.51,-1,0),'pz-bronze')
  assert.equal(look(328.58,58.9,2.51,1,0),'pz-reverse')
  assert.equal(look(332.58,58.9,.638,-1,0),'pz-mizzi')
  assert.equal(look(328.58,58.9,1.43,1,0),'zak-axis')
  assert.ok(collision({x:330.58,z:58.9},world.colliders))
  for(const z of [57.36,60.65])for(let x=320;x<343;x+=.2)
    assert.ok(!collision({x,z},world.colliders),'terrace obstructs the passage at '+[x,z])
})

test('St John Street stays on the ridge between the square and Merchants Street',()=>{
  for(const x of [342.25,344,345.75]){
    let last=ground(x,75)
    for(let z=75;z<=106;z+=.25){
      const y=ground(x,z)
      assert.ok(Math.abs(y-last)<.035,'abrupt step at '+[x,z])
      assert.ok(Math.abs(y-ground(x,75))<.71,'ridge falls away at '+[x,z])
      last=y
    }
  }
})


test('pedestrians leave the Mizzi plinth and café planters clear throughout their crossing',()=>{
  for(const [x,z,X,Z] of cathedralLanes){
    const n=Math.ceil(Math.hypot(X-x,Z-z)/.1)
    for(let i=0;i<=n;i++){
      const p={x:x+(X-x)*i/n,z:z+(Z-z)*i/n}
      assert.ok(allowed(p)&&!collision(p,world.colliders,.41),'pedestrian meets masonry at '+[p.x,p.z])
    }
  }
})

test('the shrine on the pharmacy corner faces both streets and the climb meets the two crossings',()=>{
  const niche=world.colliders.filter(o=>o.melitaShrine)
  assert.equal(niche.length,1)
  assert.ok(Math.hypot(niche[0].x-237.92,niche[0].z+56.24)<.85)
  const opaque=world.groups.filter(m=>!m.material.transparent)
  for(const [x,z] of [[244.3,-56.22],[239,-60.41]]){
    const eye=new T.Vector3(x,ground(x,z)+1.68,z)
    const target=new T.Vector3(238.191,ground(237.92,-56.24)+3.79,-56.507)
    const ray=new T.Raycaster(eye,target.sub(eye).normalize(),.01,12)
    assert.equal(ray.intersectObjects(opaque,false)[0]?.object.material.name,'sw-melita')
  }
  for(let z=-60;z< -10;z++){
    const rise=ground(243,z+1)-ground(243,z)
    assert.ok(Math.abs(rise)<.28,'abrupt change at '+z+' of '+rise)
  }
})

test('the Melita crossing frames the shield at 49 and the restaurant sign opposite',()=>{
  const opaque=world.groups.filter(m=>!m.material.transparent)
  for(const [slug,close,name]of [['melita-crest',true,'sw-crest'],['da-pippo',false,'Republic Street · applied lettering']]){
    const item=details.find(o=>o.slug===slug)
    const {view:{x,z},yaw,pitch}=close?item.close:item
    const eye=new T.Vector3(x,ground(x,z)+1.68,z)
    const direction=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    const ray=new T.Raycaster(eye,direction,.01,12)
    assert.equal(ray.intersectObjects(opaque,false)[0]?.object.material.name,name,slug)
  }
})

test('Melita stays level between the crossings while the shops step down in height',()=>{
  const opaque=world.groups.filter(m=>!m.material.transparent)
  for(let z=121;z<=174;z+=.5)assert.ok(Math.abs(ground(245,z)-4.012)<.025,'Melita at '+z)
  // Sample the roof planes clear of the cornices and the gallery fronts.
  for(const [x,z,roof]of [[252,127,24.26],[252,138,12.24],[252,146,17.08],
    [238.8,145.93,18.30],[236,145.93,21],[210,165,18.30],[222,165,23.7082]]){
    const ray=new T.Raycaster(new T.Vector3(x,36,z),new T.Vector3(0,-1,0),.01,32)
    const hit=ray.intersectObjects(opaque,false)[0]
    assert.ok(hit&&Math.abs(hit.point.y-roof)<.04,[x,z,roof,hit?.point.y])
  }
  const item=details.find(s=>s.slug==='chocolate-district').close
  const {view:{x,z},yaw,pitch}=item
  const ray=new T.Raycaster(new T.Vector3(x,ground(x,z)+1.68,z),
    new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize(),.01,8)
  const hit=ray.intersectObjects(opaque,false)[0]
  assert.ok(hit?.point.x<239.71&&hit.point.x>237.3,'the counter or lit shelves must be visible through the door')
})

test('the overhanging galleries clear the sloping St Paul Street footway past the cultural centre',()=>{
  const solids=world.groups.filter(m=>!m.material.transparent&&!m.material.alphaTest)
  for(let j=0;j<21;j++){
    const x=265.216+(j+.5)*75.024/21,z=166.433-(x-265.216)*1.623/75.024+.707
    const eye=new T.Vector3(x,ground(x,z)+.2,z)
    const ray=new T.Raycaster(eye,new T.Vector3(0,1,0),.01,2.08)
    const near=solids.filter(m=>m.geometry.boundingSphere.distanceToPoint(eye)<ray.far)
    assert.ok(!ray.intersectObjects(near,false).length,'low obstruction at '+[x,z])
  }
})

import {melitaSteps,pavementEdge} from '../src/melitaPaving.js'
test('the worn treads by number 191 end at the kerb and leave a continuous carriageway',()=>{
  const paving=world.groups.filter(q=>q.material.name==='su-harbour')
  const tread=(x,z)=>{
    const y=ground(x,z)
    const ray=new T.Raycaster(new T.Vector3(x,y+.23,z),new T.Vector3(0,-1,0),0,.387)
    return ray.intersectObjects(paving,false)[0]?.point.y
  }
  for(const z of melitaSteps.slice(1,-1)){
    const x=pavementEdge(z)+.53
    const before=tread(x,z-.045),after=tread(x,z+.025)
    assert.ok(before-after>.014&&before-after<.14,'riser at '+[x,z,before,after])
    assert.equal(tread(pavementEdge(z)-.08,z+.05),undefined)
  }
  for(let z=180.32;z<224;z+=.11){
    for(const x of [244.19,245.64,pavementEdge(z)+.391]){
      assert.ok(allowed({x,z})&&!collision({x,z},world.colliders),'blocked on Melita at '+[x,z])
      assert.ok(Math.abs(ground(x,z)-ground(x,z-.11))<.031)
    }
  }
})

test('the sightlines from the street and close to 181 meet the photographed figure',()=>{
  const opaque=world.groups.filter(m=>!m.material.transparent)
  const s=details.find(o=>o.slug==='melita-paul-niche')
  for(const {view:{x,z},yaw,pitch}of [s,s.close]){
    const dir=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    const ray=new T.Raycaster(new T.Vector3(x,ground(x,z)+1.68,z),dir,.01,11)
    const hit=ray.intersectObjects(opaque,false)[0]
    assert.equal(hit?.object.material.name,'mp-paul')
    assert.ok(hit.point.y>8.35&&hit.point.y<10.43)
    assert.ok(Math.abs(hit.point.z-190.79)<.47)
  }
})

test('the two views at 191 show the hanging sign and look through the open door to the counter',()=>{
  const opaque=world.groups.filter(m=>!m.material.transparent)
  const shop=details.find(o=>o.slug==='bagel-hole')
  const centre=({view:{x,z},yaw,pitch})=>{
    const dir=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize()
    return new T.Raycaster(new T.Vector3(x,ground(x,z)+1.68,z),dir,.01,8).intersectObjects(opaque,false)[0]
  }
  assert.equal(centre(shop)?.object.material.name,'Melita · The Bagel Hole')
  const {point}=centre(shop.close)
  // At the counter top, 1.7 m into the shop. The wall and shutter are at x 248.39.
  assert.ok(point.x>250.05&&point.x<250.43&&Math.abs(point.z-217.835)<.46)
  assert.ok(Math.abs(point.y-ground(248.391,217.789)-.784)<.06)
})

import {paulCentre} from '../src/route.js'
import {paulParking} from '../src/paulStreet.js'
import {paulNorthRoofs} from '../src/melitaBlock.js'
import {paulSouthRoofs} from '../src/melitaDescent.js'
test('St Paul descends between level kerbs with a continuous lane and two accessible pavements',()=>{
  let previous=ground(260,paulCentre(260))
  for(let x=260;x<339;x+=.125){
    const z=paulCentre(x),h=ground(x,z)
    assert.ok(previous>=h&&previous-h<.017,'downhill gradient at '+x)
    assert.ok(Math.abs(ground(x,z-4.69)-ground(x,z+4.69))<.09,'crossfall at '+x)
    previous=h
    for(const d of [-.8,0,.8])assert.equal(collision({x,z:z+d},world.colliders),null,'lane at '+x)
  }
  assert.ok(previous< -4.49&&previous> -4.56)
  for(const [x]of paulParking){
    const z=166.77-.021628*(x-249.62)
    assert.ok(collision({x,z:z+2.241},world.colliders))
    assert.equal(collision({x,z:z+.743},world.colliders),null,'north pavement at '+x)
    assert.equal(collision({x,z:177.9-(x-250.5)*3/91.6-1.153},world.colliders),null,'south pavement at '+x)
  }
  for(const roofs of [paulNorthRoofs,paulSouthRoofs]){
    for(let j=1;j<roofs.length;j++)assert.equal(roofs[j][0],roofs[j-1][1])
  }
})
test('the open attic at The Masters frames sky between the two blue galleries and the coping',()=>{
  const {view:{x,z}}=details.find(p=>p.slug==='paul-attic')
  const eye=new T.Vector3(x,ground(x,z)+1.68,z),yaw=2.27904
  const aim=pitch=>new T.Raycaster(eye,new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw)).normalize(),
    .01,36).intersectObjects(world.groups,false)[0]
  assert.ok(aim(.65337))
  assert.equal(aim(.7011)?.distance,undefined)
  assert.ok(aim(.75858))
})

import {gangCentre} from '../src/route.js'
import {gangParking} from '../src/gangStreet.js'
import {gangNorthRoofs,gangSouthRoofs,gangCuts} from '../src/gangBlock.js'
test('the Gang stop and parked cars leave a clear lane between the St Paul doorways',()=>{
  for(const [roofs,cuts]of [[gangNorthRoofs,gangCuts(730430042,1)],[gangSouthRoofs,gangCuts('W6',3)]]){
    let last=0
    for(const [a,b]of roofs){
      assert.equal(a,last)
      assert.ok(b>a)
      last=b
    }
    for(const [u,b]of cuts)assert.ok(roofs.some(([l,r])=>l<=u-b/2&&u+b/2<=r),'door across roof seam '+u)
  }
  for(const [x]of gangParking){
    const z=166.92-(x-347.36)*1.64/79.78
    assert.ok(collision({x,z:z+1.986},world.colliders))
    assert.equal(collision({x,z:z+.693},world.colliders),null,'kerb at '+x)
  }
  for(let x=349;x<=423;x+=.125){
    const z=gangCentre(x)
    for(const d of [-.14,.69,1.49,2.81])
      assert.equal(collision({x,z:z+d},world.colliders),null,'through way at '+[x,d])
    if(x>352&&x<419){
      assert.ok(Math.abs(ground(x,z-3)-ground(x,z+3))<.06,'street crossfall '+x)
      assert.ok(Math.abs(ground(x+.125,z)-ground(x,z))<.01,'smooth grade '+x)
    }
  }
  for(let x=438;x<506;x+=.25){
    const z=168.914-(x-431.5)*.0212
    assert.ok(Math.abs(ground(x,z-2)-ground(x,z+2))<.058,'church crossfall '+x)
    assert.ok(ground(x+.25,z)>ground(x,z)&&ground(x+.25,z)-ground(x,z)<.036,'church slope '+x)
  }
})

import {luciaWestCuts,luciaWestRoofs} from '../src/luciaWest.js'
import {luciaEastCuts,luciaEastRoofs} from '../src/luciaEast.js'
import {luciaCentre,luciaLeft,luciaRight,luciaTables} from '../src/luciaLane.js'

test('the café lane descends continuously from Merchants and remains open through both pairs of posts',()=>{
  const levels=[[114,.7],[118,.1],[122,-.5],[126,-1.14],[130,-1.78],[134,-2.5],
    [138,-3.1],[142,-3.77],[146,-4.26],[150,-4.79],[154,-5.4],[158,-6],[162,-6.42],[166,-6.55]]
  for(const [z,y]of levels)assert.ok(Math.abs(ground(luciaCentre(z),z)-y)<.16,'St Lucia sample at '+z)
  for(const [x,y]of [[348,2],[392,1],[432,1],[472,2],[512,3]])
    assert.ok(Math.abs(ground(x,110)-y)<.53,'Merchants landing at '+x)
  for(let z=113;z<165.1;z+=.05){
    const x=luciaCentre(z),y=ground(x,z),dy=ground(luciaCentre(z+.05),z+.05)-y
    assert.ok(dy<=.00001&&dy>-.0095,'reversed or steep grade '+[z,dy])
    assert.ok(Math.abs(ground(luciaLeft(z),z)-ground(luciaRight(z),z))<.056,'crossfall '+z)
    for(const offset of [-.043,0,.043]){
      const p={x:x+offset,z}
      assert.ok(allowed(p)&&!collision(p,world.colliders),'obstructed lane at '+[p.x,z])
    }
  }
  for(const [s,z,d]of luciaTables){
    const x=(s<0?luciaLeft(z):luciaRight(z))-s*d
    assert.ok(collision({x,z},world.colliders),'table at '+[x,z])
  }
})

test('every diagonal paving course meets its neighbour and the new reveals stay inside their roof spans',()=>{
  for(const [roofs,cuts,start,end]of [[luciaWestRoofs,luciaWestCuts,8.4,Math.hypot(1.27,51.35)],
    [luciaEastRoofs,luciaEastCuts,0,44]]){
    let p=start
    for(const [a,b,h]of roofs){
      assert.equal(a,p)
      assert.ok(b>a&&h>11&&h<21)
      p=b
    }
    assert.equal(p,end)
    for(const [u,b]of cuts)assert.ok(roofs.some(([l,r])=>l<=u-b/2&&r>=u+b/2),'seam through opening '+u)
  }
  const lane=world.groups.filter(m=>m.material.name==='slp-ascent')
  for(let j=0;j<192;j++)for(const d of [-.983,.076,.997]){
    const z=114.52+50.69*(j+.389)/192,x=luciaCentre(z)+d,h=ground(x,z)
    const [hit]=new T.Raycaster(new T.Vector3(x,h+.3,z),new T.Vector3(0,-1,0),0,.35).intersectObjects(lane,false)
    assert.ok(hit&&hit.point.y>h+.009&&hit.point.y<h+.044,'missing flag at '+[x,z])
  }
})
