import {parisotRing} from '../src/parisotPlan.js'
import {josephParking} from '../src/josephSteps.js'
import {terraceEdge,josephFlight,stairZ} from '../src/josephGrade.js'
import {lowerWalkers} from '../src/people.js'
import {westWall} from '../src/nicholasPlan.js'
import {climbParking} from '../src/nicholasClimb.js'
import {onPeninsula,onLand,contains} from '../src/coast.js'
import {sanitaryOffice} from '../src/sanitaryPlan.js'
import {harbourMaster,lascarisPier,lascarisShoulder} from '../src/harbourMasterPlan.js'
import test, {before} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {World} from '../src/world.js'
import {buildGate} from '../src/gate.js'
import {buildStreet} from '../src/architecture.js'
import {buildCity} from '../src/city.js'
import {buildGardens} from '../src/gardens.js'
import {allowed,collision,ground,move} from '../src/route.js'
import {details,locationAt} from '../src/explore.js'
import {bridgeStart,bridgeEnd} from '../src/fortPlan.js'
import {gatePoint,gateDepth,openingEdges} from '../src/victoriaPlan.js'
import {roamEdges,roamBlocks,sideStreets} from '../src/roaming.js'

let world
before(()=>{
  const previous=globalThis.document,load=T.TextureLoader.prototype.load
  try{
    const context=new Proxy({},{get:()=>()=>context})
    globalThis.document={createElement:()=>({getContext:()=>context})}
    T.TextureLoader.prototype.load=()=>new T.Texture()
    world=new World(new T.Scene())
    world.camera=new T.PerspectiveCamera()
    for(const build of [buildGate,buildStreet,buildCity,buildGardens]){
      build(world)
      world.flush()
    }
  }finally{
    if(previous===undefined)delete globalThis.document
    else globalThis.document=previous
    T.TextureLoader.prototype.load=load
  }
})

const clear=(x,z)=>allowed({x,z})&&!collision({x,z},world.colliders)

// The former coastline cut through the Saluting Battery. Isolate the
// three coping runs and the stone core behind the long retaining face.
// A cell only qualifies if it was previously clear to a pedestrian and
// lies inside stone now. Overlap and new player clearance earn no credit.
function batteryMasonry(step,visit){
  const battery=[[201.85,299.1,22.778,1.14],[177.15,323.6,60.733,1.14],
    [144.7,327.65,21.397,1.14],[175.4555,320.1541,60.733,7.68]].map(([x,z,width,depth])=>{
    const b=world.colliders.find(b=>Math.hypot(b.x-x,b.z-z)<.002&&
      Math.abs(b.a*2-width)<.002&&Math.abs(b.b*2-depth)<.002)
    assert.ok(b,'missing Saluting Battery wall at '+[x,z])
    return b
  })
  const previous=world.colliders.filter(b=>!battery.includes(b))
  let count=0
  for(let x=130;x<210;x+=step)for(let z=280;z<343;z+=step){
    const p={x,z}
    if(!collision(p,battery,.001)||!allowed(p)||collision(p,previous))continue
    visit(x,z)
    count++
  }
  assert.ok(collision({x:202,z:311},battery,.001))
  assert.ok(count*step**2>215&&count*step**2<=240,'unexpected battery footprint '+count*step**2)
  return count
}

// Reconstruct the old clear surface inside the surveyed outlines and
// around their new fixtures. The areas are disjoint, and each cell goes
// to the first matching polygon or collider exactly once. A nearby old
// barrier or the former waterline disqualifies a sample on either grid.
function harbourAndMarket(step,visit,t){
  const rings=[sanitaryOffice,harbourMaster,lascarisPier,lascarisShoulder,parisotRing]
  const tags=['sanitaryOffice','sanitaryReturn','lascarisPier','barbaraOlive','liesseTable','nixCheek',
    'parisot','lvant','infirmaryCoast']
  const added=world.colliders.filter(b=>tags.some(tag=>b[tag]))
  const earlier=world.colliders.filter(b=>!tags.some(tag=>b[tag]))
  const original=roamBlocks.filter(r=>!rings.includes(r))
  const plots=rings.map(()=>0),cleared=tags.map(()=>0),cores=tags.map(()=>0)
  assert.equal(original.length,roamBlocks.length-rings.length)
  const totals=tags.map(tag=>added.filter(b=>b[tag]).length)
  assert.deepEqual(totals,[6,1,15,20,2,4,5,4,47],'harbour and market collision perimeter or fixtures changed')
  // Counts are cells in ring order followed by tag order. The shade
  // and four chairs share the two terrace footprints.
  const [footprints,clearances,inside]=step===.5
    ? [[1281,720,1118,174,649],[149,28,256,73,32,81,50,20,597],[41,13,54,12,18,31,16,8,255]]
    : [[319,180,279,43,158],[40,6,70,18,9,20,15,4,147],[12,4,16,3,5,6,2,1,62]]
  for(const [left,right,top,bottom] of [[180,228,354,402],[650,696,349,376],[360,550,271,301],[285,296,325,334],
    [474,492,151,170],[511,516,154,167],[937,997,169,222]]){
    for(let x=left;x<=right;x+=step)for(let z=top;z<=bottom;z+=step){
      const p={x,z},i=rings.findIndex(r=>contains(r,x,z))
      const obstacle=collision(p,added)
      if(i<0&&!obstacle)continue
      if(!onLand(x,z)||original.some(r=>contains(r,x,z))||collision(p,earlier))continue
      assert.ok(!clear(x,z),'missing harbour solid at '+[x,z])
      visit(x,z)
      if(i>=0)plots[i]++
      else {
        const core=collision(p,added,.001)
        const j=tags.findIndex(tag=>(core||obstacle)[tag])
        cleared[j]++
        if(core)cores[j]++
      }
    }
  }
  assert.deepEqual(plots,footprints,'harbour plots on '+step+' m grid')
  assert.deepEqual(cleared,clearances,'harbour clearance on '+step+' m grid')
  assert.deepEqual(cores,inside,'harbour fixture cores on '+step+' m grid')
  const sum=cells=>cells.reduce((a,b)=>a+b,0),n=sum(plots)+sum(cleared)
  t.diagnostic(n*step**2+' m² of previously clear harbour and market surface on the '+step+' m grid ('+
    sum(plots)*step**2+' m² in plots, '+sum(cores)*step**2+' m² in other solids, '+
    (sum(cleared)-sum(cores))*step**2+' m² in pedestrian clearance)')
  return n
}

test('Valletta streets, gardens and named destinations connect to City Gate', t=>{
  // Flood the actual navigable space on a half-metre grid, independently
  // of both the automatic route finder and the original guide.
  const width=3060,height=1820
  const index=(x,z)=>Math.round((x+190)*2)+width*Math.round((z+460)*2)
  const seen=new Uint8Array(width*height)
  const queue=new Uint32Array(width*height)
  queue[0]=index(0,0)
  let size=1
  seen[queue[0]]=1
  for(let i=0;i<size;i++){
    const at=queue[i]
    for(const n of [at-width,at-1,at+1,at+width]){
      if(n<0||n>=seen.length||seen[n])continue
      const x=(n%width)/2-190,z=Math.floor(n/width)/2-460
      seen[n]=clear(x,z)?1:2
      if(seen[n]===1){
        if(!onPeninsula(x,z))assert.fail('Accessible point outside Valletta at '+[x,z])
        queue[size++]=n
      }
    }
  }
  const reachable=(x,z)=>seen[index(x,z)]===1
  // The old flood included the bare garden bed and the open parking
  // apron. Measure only the area now physically occupied by the garden,
  // parapet and cars. Do not credit the player radius, a trapped pocket
  // of pavement or any part of an OSM building as occupied ground.
  let occupied=0
  for(const [left,right,top,bottom] of [[579,594,-253,-236],[552,635,-331,-295]]){
    for(let z=top;z<=bottom;z+=.5)for(let x=left;x<=right;x+=.5){
      if(!allowed({x,z})||!collision({x,z},world.colliders,.001))continue
      assert.ok(!reachable(x,z))
      occupied++
    }
  }
  assert.ok(occupied/4<=330,'Unexpected footprint at the two new public spaces')
  // Before the surveyed infill, the half-metre flood counted 998 cells
  // in the missing house and its private light wells as public ground.
  // Bound this allowance to the measured pocket, without crediting any
  // of the street itself, the stop or the bar's terrace.
  const previousPocket=998
  for(let x=755.5;x<=783.5;x+=.5)for(let z=130;z<=160.5;z+=.5)
    assert.ok(!reachable(x,z),'open shortcut behind St Paul Street at '+[x,z])
  // Bound the change in standing clearance from the five parked cars,
  // including the 34 cm player radius on both sides. Check the continuous
  // free lane independently of this allowance.
  let parking=0
  for(const box of world.colliders){
    if(box.x<753||box.x>795||box.z<161||box.z>167||box.a!==3.596/2||box.b!==1.649/2)continue
    for(let z=161;z<=168;z+=.5)for(let x=754;x<=796;x+=.5){
      if(allowed({x,z})&&collision({x,z},[box]))parking++
    }
  }
  assert.ok(parking>0&&parking/4<=52)
  for(let x=746;x<804;x+=.5)assert.ok(reachable(x,164.5),'closed lane at '+x)
  const streetParking=new Set()
  assert.equal(climbParking.length,4)
  for(const [pos] of climbParking){
    const box=world.colliders.find(b=>b.x===westWall(pos)+1.177&&b.z===pos&&b.a===3.596/2&&b.b===1.649/2)
    assert.ok(box,'missing parked car near '+pos)
    for(let x=799;x<=805;x+=.5)for(let z=51;z<=78;z+=.5)
      if(allowed({x,z})&&collision({x,z},[box]))streetParking.add(x+','+z)
  }
  assert.ok(streetParking.size>0&&streetParking.size/4<=42)
  for(let z=50;z<=79;z+=.5)for(let x=803;x<=804;x+=.5)
    assert.ok(reachable(x,z),'closed lane at '+[x,z])
  // The St Ursula housing terrace occupies the previously empty strip
  // behind its wall. Count only cells of the unique measured slab.
  const terrace=world.colliders.find(b=>Math.abs(b.x-716.354)<.3&&Math.abs(b.z-221.44)<.2&&Math.abs(b.a-25.894)<.015)
  assert.ok(terrace)
  let bank=0
  for(let x=690;x<=743;x+=.5)for(let z=219;z<=224;z+=.5){
    if(allowed({x,z})&&collision({x,z},[terrace])){
      assert.ok(!reachable(x,z))
      bank++
    }
  }
  assert.ok(bank/4>63&&bank/4<=123,'unexpected St Ursula footprint '+bank/4)
  for(let x=686;x<=745;x+=.5)for(let z=216.5;z<=219;z+=.5)
    assert.ok(reachable(x,z),'closed street along St Ursula at '+[x,z])
  // Count the actual half-metre cells occupied by the five new wall
  // segments, eight cars, two handrails and the long Examination Centre
  // stair. A disconnected pocket beyond a parapet earns no allowance.
  const footprints=[]
  function match(x,z,width,depth){
    const b=world.colliders.find(b=>Math.hypot(b.x-x,b.z-z)<.025&&
      Math.abs(b.a*2-width)<.012&&Math.abs(b.b*2-depth)<.012)
    assert.ok(b,'missing feature at '+[x,z])
    footprints.push(b)
  }
  for(let i=1;i<terraceEdge.length;i++){
    const [x,z]=terraceEdge[i-1],[u,v]=terraceEdge[i]
    match((x+u)/2,(z+v)/2,Math.hypot(u-x,v-z),1.018)
  }
  const {from,to}=josephFlight
  for(const s of [-1,1])match((from+to)/2,stairZ((from+to)/2)+s*1.766,
    Math.hypot(to-from,stairZ(to)-stairZ(from)),.118)
  for(const [x,z] of josephParking)match(x,z,3.596,1.649)
  const exams=world.colliders.find(b=>Math.abs(b.x-993.712)<.15&&Math.abs(b.z-78.45)<.2&&
    Math.abs(b.a*2-34.287)<.01&&b.b===.889)
  assert.ok(exams,'missing external stair')
  footprints.push(exams)
  let fossa=0
  for(const [l,r,a,b] of [[959,1018,-83,-42],[991,996,59,98]])
    for(let x=l;x<=r;x+=.5)for(let z=a;z<=b;z+=.5){
      if(!allowed({x,z})||!collision({x,z},footprints))continue
      assert.ok(!reachable(x,z))
      fossa++
    }
  assert.ok(fossa/4>223&&fossa/4<=324,'unexpected area by the fort '+fossa/4)
  for(let x=941;x<1014;x+=.5){
    const z=x<991?-51.771-.068*(x-941):stairZ(Math.max(from,x))
    assert.ok(reachable(x,z),'St Joseph Street is closed at '+[x,z])
  }
  t.diagnostic(fossa/4+' m² of occupied ground around the St Joseph and exam centre steps')
  // The wall above Boat Street divides two walkable roads. Count only
  // sampled pavement directly obstructed by the new masonry and vehicles.
  const waterfront=world.colliders.filter(b=>b.bavaria)
  let curtain=0
  for(let z=-343;z< -88;z+=.5)for(let x=640;x<=890;x+=.5){
    if(!allowed({x,z})||!collision({x,z},waterfront))continue
    assert.ok(!reachable(x,z))
    curtain++
  }
  assert.ok(curtain/4>1925&&curtain/4<1950,'unexpected clearance at the English Curtain '+curtain/4)
  t.diagnostic(curtain/4+' m² of masonry, railings and vehicle clearance by the English Curtain')
  // The new parapet follows the seaward side of the mapped footway.
  // Both the road and the full length of the pavement remain accessible.
  for(let i=0;i<=136;i++){
    const x=648+.5*i,z=x<684.21?-304.24+.02473*(x-684.21):-304.24-.02325*(x-684.21)
    assert.ok(reachable(x,z)&&reachable(x,-297.5),'closed Marsamxett pavement at '+x)
    assert.ok(collision({x,z:-309},waterfront),'gap through the city wall at '+x)
  }
  const masonry=batteryMasonry(.5,(x,z)=>assert.ok(!reachable(x,z)))
  for(const [x,z] of [[143,333],[143,334],[144,336],[186.5,294]])
    assert.ok(reachable(x,z),'closed Battery approach at '+[x,z])
  t.diagnostic(masonry/4+' m² inside the Saluting Battery retaining wall')
  // Compare with the earlier open grid. Count only clearance newly
  // occupied by the two St Patrick piers, the planters, the post box
  // and the restaurant fittings. No credit for overlapping a wall.
  const centralFixtures=[[419.286,-185.376],[419.286,-191.534],[395.086,-113.293],
    [344.671,-116.679],[344.645,-114.782],[344.376,-117.524],[431.882,-116.778],[431.607,-125.782],
    [469.059,-175.936],[469.115,-178.571],[469.045,-179.115],[463.866,-176.05],
    [464.015,-181.447],[466.263,-182.853],[464.153,-185.849]]
  const added=world.colliders.filter(b=>centralFixtures.some(([x,z])=>Math.hypot(x-b.x,z-b.z)<.002))
  assert.equal(added.length,centralFixtures.length)
  const prior=world.colliders.filter(b=>!added.includes(b))
  let central=0
  for(let x=343;x<=471;x+=.5)for(let z=-193;z<=-111;z+=.5){
    if(!collision({x,z},added)||!allowed({x,z})||collision({x,z},prior))continue
    assert.ok(!reachable(x,z))
    central++
  }
  assert.ok(central/4>=23&&central/4<=26,'unexpected central footprint '+central/4)
  for(const z of [-189.5,-188.5,-187.5])for(let x=414;x<=425;x+=.5)
    assert.ok(reachable(x,z),'closed arch at '+[x,z])
  for(const x of [465,467.5])for(let z=-184.5;z<=-181;z+=.5)
    assert.ok(reachable(x,z),'blocked path around planter at '+[x,z])
  t.diagnostic(central/4+' m² of new central masonry and furniture clearance')
  // The portico, pillar box, shop counter and two pots are solid.
  // Subtract every old wall before comparing their measured clearance
  // with the earlier city. Require a through path beside each fixture.
  const fixtures=[[166.7923,-185.2444],[195.32,-220.04],[437.3646,-256.083],
    [498.0103,-227.2961],[498.5782,-227.2904]]
  const recent=world.colliders.filter(b=>fixtures.some(([x,z])=>Math.hypot(x-b.x,z-b.z)<.002))
  assert.equal(recent.length,fixtures.length)
  const oldWalls=world.colliders.filter(b=>!recent.includes(b))
  let fixtureCells=0
  for(const [a,b,count]of [[166,-185,36],[195,-220,6],[437,-256,3],[498,-227,4]]){
    let cells=0
    for(let x=a-4;x<=a+4;x+=.5)for(let z=b-4;z<=b+4;z+=.5){
      if(!collision({x,z},recent)||!allowed({x,z})||collision({x,z},oldWalls))continue
      assert.ok(!reachable(x,z))
      cells++
    }
    assert.equal(cells,count,'unexpected fixture clearance at '+[a,b])
    fixtureCells+=cells
  }
  for(let j=-4;j<=4;j+=.5)for(const [x,z]of [[164,-185+j],[195+j,-221.5],[434,-256+j],[498+j,-224]]){
    assert.ok(reachable(x,z),'blocked public pavement at '+[x,z])
  }
  t.diagnostic(fixtureCells/4+' m² at the portico, pillar box and West Street shops')
  // Clearance newly occupied by surveyed bridge masonry, terrace
  // furniture, benches, bollards and the supports of the three shelters.
  // Charge only previously unobstructed samples. The arcade itself adds
  // playable area and the independent movement probes below keep it open.
  let quay=0
  for(const [tag,left,right,top,bottom,n] of [
    ['quayDining',324,342,-341,-321,108],
    ['ferryLanding',366,394,-337,-308,64],
    ['markBridge',282,335,-322,-273,337],
    ['mandraggWall',402,492,-318,-272,653]
  ]){
    const additions=world.colliders.filter(b=>b[tag]),others=world.colliders.filter(b=>!b[tag])
    let cells=0
    for(let x=left;x<=right;x+=.5)for(let z=top;z<=bottom;z+=.5){
      const p={x,z}
      if(!allowed(p)||!collision(p,additions)||collision(p,others))continue
      assert.ok(!reachable(x,z))
      cells++
    }
    assert.equal(cells,n,'unexpected area at '+tag)
    quay+=cells
  }
  for(const [x,z] of [[315.5,-338],[319.5,-340.5],[324.5,-343],[376.5,-324.5],[385.5,-331]])
    assert.ok(reachable(x,z),'closed quay path at '+[x,z])
  t.diagnostic(quay/4+' m² of new fixture and wall clearance on the way to the ferry')
  const harbour=harbourAndMarket(.5,(x,z)=>assert.ok(!reachable(x,z)),t)
  for(const [x,z] of [[187,368],[191,367],[653,356.5],[648.5,358.5],[316,343]])
    assert.ok(reachable(x,z),'closed harbour passage at '+[x,z])
  parking+=streetParking.size+bank+fossa+curtain+central+fixtureCells+quay
  assert.ok((size+occupied+previousPocket+parking+masonry+harbour)/4>345000,'Unexpectedly small connected area on the peninsula')
  assert.ok((size+previousPocket+parking+masonry+harbour)/4>344700,'Too little unobstructed walking space')
  t.diagnostic(occupied/4+' m² occupied at Independence Square and the parking apron')
  for(const {name,points} of sideStreets){
    // Sample the whole extent. Allow a metre or so around the centre line
    // to pass a mapped bollard, lamppost or the chain at the far end.
    for(let i=1;i<points.length;i++){
      const [a,b]=points[i-1],[u,v]=points[i], steps=Math.ceil(Math.hypot(u-a,v-b)/7)
      for(let j=0;j<=steps;j++){
        const x=a+(u-a)*j/steps,z=b+(v-b)*j/steps
        assert.ok([[-1,0],[1,0],[0,-1],[0,1],[0,0]].some(([dx,dz])=>reachable(x+dx,z+dz)),
          name+' at '+x+', '+z)
      }
    }
  }
  for(const [x,z] of [[75,-9.5],[108,-9.5],[88,25],[88,58],[175,81],[400,19],
    [46,124],[120,62],[133,256],[138,304],[193,257],[186.5,294],
    [753,-1],[512,-94],[514,138],[705.5,331],[768,352.5],[797.5,363.5],
    [64.5,-158],[74.5,-324.5],[106.5,-316.5],[1056,40]]){
    assert.ok(reachable(x,z),'Unreachable at '+x+', '+z)
  }
  // At a close-up the nearest half-metre sample can lie in a bollard or
  // doorway. Walk the last fraction of a metre from the connected grid.
  const approach=(x,z)=>{
    for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
      const p={x:(Math.round(2*x)+j)/2,z:(Math.round(2*z)+k)/2}
      if(!reachable(p.x,p.z))continue
      move(p,x-p.x,z-p.z,world.colliders)
      if(Math.hypot(x-p.x,z-p.z)<1e-6)return true
    }
    return false
  }
  for(const {title,view,close} of details){
    for(const point of [view,close?.view]){
      if(!point)continue
      const {x,z}=point
      assert.ok(clear(x,z),title+' has a blocked viewpoint at '+[x,z])
      assert.ok(approach(x,z),title+' is disconnected from City Gate at '+[x,z])
    }
  }
  t.diagnostic(sideStreets.length+' named sections, ~'+Math.round(size/4)+' m² on a 0.5 m grid')
})

test('pedestrians in Triton Square, St Ursula and the Marsamxett streets stay on clear ground',()=>{
  for(const [x,z,a,b]of lowerWalkers){
    const n=Math.ceil(Math.hypot(a-x,b-z)*8)
    let previous=ground(x,z)
    for(let j=0;j<=n;j++){
      const p=x+(a-x)*j/n,q=z+(b-z)*j/n,h=ground(p,q)
      assert.ok(clear(p,q),'blocked pedestrian near '+[p,q])
      assert.ok(Math.abs(h-previous)<.058,'abrupt step near '+[p,q])
      previous=h
    }
  }
})

test('ordinary movement can complete long street loops in either direction',()=>{
  const loops=[
    // Take the left side of the tree and pass under the French Curtain.
    [[994.058,-88.876],[998.22,-98.35],[999.58,-100.33],[999.88,-104.44],[1001,-111]],
    [[745.5,105.5],[804,105.5],[804.6,164.7],[746,164.7],[745.5,105.5]],
    [[598.47,-.92],[680.4,-1.5],[742.6,-1.1],[740.7,-63.4],[678.2,-61.6],[598.32,-61.61],[598.47,-.92]],
    [[680.4,-1.5],[678.2,-61.6],[740.7,-63.4],[742.6,-1.1],[680.4,-1.5]],
    [[428,1.2],[490,0],[512,-1],[598.4,-1],[601,108],[557.24,108.68],[513.66,107.83],[428,109],[428,1.2]],
    [[428,1.2],[428.33,54.54],[472.35,54.86],[508.85,55.22],[514,55.17],[511.8,-.86],[428,1.2]],
    [[426.1,-61],[511.59,-61.27],[598.32,-61.61],[598.47,-.92],[511.8,-.86],[427.6,1.2],[426.1,-61]],
    [[55,1],[55,-9.58],[118.8,-9.58],[118.8,-56.7],[164.7,-57],[243.1,-59.7],
      [342.3,-60.6],[426.1,-61],[427.6,1.2],[343.3,3.1],[242.4,3.5],[164.5,2.6],[120.2,0],[55,1]],
    [[164.5,2.6],[243,3.5],[343.3,3.1],[428,1.2],[428,109],[343.3,109.9],
      [246,110.6],[151.1,113.1],[155,105],[162.2,72.6],[164.5,2.6]],
    [[88,1],[88,58],[116,45],[120,43],[120,73.1],[154,73.1],[161,74],[164,2],[88,1]]
  ]
  for(const route of loops)for(const path of [route,route.toReversed()]){
    const p={x:path[0][0],z:path[0][1]}
    assert.ok(clear(p.x,p.z))
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i],[u,v]=path[i-1]
      move(p,x-u,z-v,world.colliders)
      assert.ok(Math.hypot(p.x-x,p.z-z)<1e-5,'Blocked between '+[u,v]+' and '+[x,z])
    }
  }
})

test('saved points reject hollow shells, inaccessible light wells and ground outside the model',()=>{
  for(const [x,z] of [[81,91],[140,36],[179,144],[88,-31],[200,-17],[217,82],
    [178,22],[370,59],[397,40],[431.9,19],[163.1,263.7],[126.96,142.42],
    [-61,1],[-16,11],[-106,0],[38,10],[707,-23],[724,9],[693,18],[580,55],[489,50],[489,63],
    [533,131],[501,-35],[160,-141],[190,310],[712,332],[732,339],[748,347],
    [757,158],[765,155],[761,146],[779,136],[775.5,149.5],
    [1325,0],[-180,-405],[600,427],[512,-451],[NaN,22],[109,Infinity]]){
    assert.equal(allowed({x,z}),false,'Unexpected free position at '+[x,z])
  }
  for(const [a,b] of roamEdges){
    const p={x:(a[0]+b[0])/2,z:(a[1]+b[1])/2}
    assert.ok(collision(p,world.colliders),'Missing physical barrier at '+[p.x,p.z])
  }
  // Eight previous map ends now continue into the adjoining streets.
  for(const [x,z,dx,dz] of [[4,.8,-32,0],[730,-1,40,0],[679.8,-81,0,-35],[742.2,13,0,32],
    [165,-90,0,-50],[601,108,40,0],[511,-77,0,-40],[514,122,0,33]]){
    const p={x,z}
    assert.ok(clear(x,z))
    move(p,dx,dz,world.colliders)
    assert.ok(Math.hypot(p.x-x-dx,p.z-z-dz)<1e-5,'Street still closed at '+[x,z])
  }
  // Test both old walls and the new garden parapet, fenced pool, bastion
  // and viaduct. A movement must stop at real geometry inside the boundary.
  for(const [x,z,dx,dz] of [[245,220,0,50],[209,227,0,50],[246,152,50,0],[120,-32,-45,0],
    [705.5,331,15,0],[768,352.5,14,0],[74.5,-324.5,0,-40],[1056,40,0,24],[797.5,363.5,20,0]]){
    const p={x,z}
    assert.ok(clear(x,z))
    move(p,dx,dz,world.colliders)
    assert.ok(clear(p.x,p.z))
    assert.ok(Math.hypot(p.x-x-dx,p.z-z-dz)>5,'Walked through edge or wall at '+[x,z])
    assert.ok(collision(p,world.colliders,.48),'Stopped at an invisible boundary at '+[p.x,p.z])
  }
})

test('rendered pavement and standing clearance extend across the full peninsula', t=>{
  // Probe the actual batched triangles. Only visit the metre samples within
  // each triangle’s plan bounds, so adding streets does not require thousands
  // of whole-scene raycasts. Dynamic flags, people and boats are separate.
  const width=1512,height=872,left=-180,top=-446
  const samples=new Array(width*height)
  const ray=new T.Ray(new T.Vector3(),new T.Vector3(0,-1,0))
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),hit=new T.Vector3()
  let count=0
  for(let i=0;i<samples.length;i++){
    const x=left+i%width,z=top+Math.floor(i/width)
    if(!clear(x,z))continue
    samples[i]={x,z,y:ground(x,z),error:Infinity}
    count++
  }
  // Probe the newly closed strip too. It must have real coping or deck
  // triangles at the surveyed platform, not just an invisible collider.
  const masonry=batteryMasonry(1,(x,z)=>{
    const i=(z-top)*width+x-left
    assert.ok(!samples[i])
    samples[i]={x,z,y:-.89,masonry:true,error:Infinity}
  })
  world.scene.updateMatrixWorld(true)
  // A unit cube is not a solid at the city origin. Test the transformed
  // ironwork and window surrounds at each of their actual locations.
  const instance=new T.Matrix4(),transform=new T.Matrix4()
  const solids=new Set(world.groups)
  world.scene.traverse(mesh=>{if(mesh.isInstancedMesh)solids.add(mesh)})
  for(const mesh of solids){
    if(mesh.material.transparent||mesh.material.alphaTest)continue
    if(mesh.isInstancedMesh){
      for(let i=0;i<mesh.count;i++){
        mesh.getMatrixAt(i,instance)
        probe(mesh,transform.multiplyMatrices(mesh.matrixWorld,instance))
      }
    }else probe(mesh,mesh.matrixWorld)
  }
  function probe(mesh,matrix){
    const position=mesh.geometry.attributes.position,index=mesh.geometry.index.array
    for(let k=0;k<index.length;k+=3){
      a.fromBufferAttribute(position,index[k]).applyMatrix4(matrix)
      b.fromBufferAttribute(position,index[k+1]).applyMatrix4(matrix)
      c.fromBufferAttribute(position,index[k+2]).applyMatrix4(matrix)
      const low=Math.min(a.y,b.y,c.y),high=Math.max(a.y,b.y,c.y)
      if(high< -49||low>24)continue
      const x0=Math.max(left,Math.ceil(Math.min(a.x,b.x,c.x)))
      const x1=Math.min(left+width-1,Math.floor(Math.max(a.x,b.x,c.x)))
      const z0=Math.max(top,Math.ceil(Math.min(a.z,b.z,c.z)))
      const z1=Math.min(top+height-1,Math.floor(Math.max(a.z,b.z,c.z)))
      for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
        const p=samples[(z-top)*width+x-left]
        if(!p||high<p.y-.1||low>p.y+1.94)continue
        ray.origin.set(x,p.y+2,z)
        if(!ray.intersectTriangle(a,b,c,false,hit))continue
        const h=hit.y-p.y
        if(p.masonry){
          p.error=Math.min(p.error,Math.abs(h),Math.abs(h-.77))
          continue
        }
        if(h>.19&&h<1.94)assert.fail('Solid surface '+h.toFixed(2)+' m above '+[x,z])
        p.error=Math.min(p.error,Math.abs(h))
      }
    }
  }
  for(const p of samples)if(p&&p.error>.08)assert.fail('No pavement at '+[p.x,p.z])
  // The same two roads now have an impassable edge where the bridge
  // and curtain stand. Account for their measured player clearance, also
  // checking how many of those samples are physically inside the walls.
  let covered=0
  for(const [tag,leftX,rightX,z0,z1,n,inside] of [
    ['markBridge',282,335,-322,-273,83,44],
    ['mandraggWall',402,492,-318,-272,159,99]
  ]){
    const stone=world.colliders.filter(b=>b[tag]),earlier=world.colliders.filter(b=>!b[tag])
    let clearance=0,core=0
    for(let x=leftX;x<=rightX;x++)for(let z=z0;z<=z1;z++){
      const p={x,z}
      if(!allowed(p)||!collision(p,stone)||collision(p,earlier))continue
      assert.ok(!samples[(z-top)*width+x-left])
      clearance++
      if(collision(p,stone,.001))core++
    }
    assert.equal(core,inside,tag+' masonry')
    assert.equal(clearance,n,tag+' clearance')
    covered+=clearance
  }
  const harbour=harbourAndMarket(1,(x,z)=>assert.ok(!samples[(z-top)*width+x-left]),t)
  assert.ok(count+masonry+covered+harbour>345000)
  t.diagnostic(count+' floor and clearance checks and '+masonry+' battery stone checks and '+covered+' wall clearance checks on a 1 m grid')
})

test('indexed oriented-box collisions agree with exhaustive tests and notice appended walls',()=>{
  const boxes=world.colliders.slice()
  for(let i=0;i<boxes.length;i+=3){
    const b=boxes[i],a=b.a+.13,z=b.b+.25
    const p={x:b.x+a*b.c+z*b.s,z:b.z-a*b.s+z*b.c}
    const expected=boxes.find(box=>collision(p,[box]))
    assert.equal(collision(p,boxes),expected??null)
  }
  assert.equal(collision({x:300,z:1},boxes),null)
  const post={x:300,z:1,c:1,s:0,a:.1,b:.1,r:1.2}
  boxes.push(post)
  assert.equal(collision({x:300,z:1},boxes),post)
})

test('the fort bridge keeps its own place card and the sunken square has no walkable lid',()=>{
  for(let i=0;i<=93;i++){
    const [x,z]=bridgeStart.map((a,k)=>a+(bridgeEnd[k]-a)*i/100)
    assert.ok(clear(x,z))
    for(const yaw of [0,Math.PI])assert.equal(locationAt({x,z,yaw}).slug,'fort-st-elmo')
  }
  for(const [x,z] of [[981,1],[991,-9],[979,7]]){
    assert.ok(!allowed({x,z}))
    const hits=new T.Raycaster(new T.Vector3(x,ground(x,z)+2,z),new T.Vector3(0,-1,0),0,18)
      .intersectObjects(world.groups,false)
    assert.ok(hits.length>0&&hits[0].distance>7,'unexcavated ditch at '+[x,z])
  }
})

test('Victoria Gate has four passable bores separated by solid piers',()=>{
  for(let i=0;i+1<openingEdges.length;i++){
    const u=(openingEdges[i]+openingEdges[i+1])*.5
    for(let j=0;j<=64;j++){
      const [x,z]=gatePoint(u,-gateDepth*j/64)
      assert.equal(clear(x,z),i%2===1,'gate span '+i+' at '+[x,z])
    }
  }
})

test('the shrine ends Sqaq Toni Bajada without exposing the school courtyards',()=>{
  const p={x:947.804,z:32.76}
  move(p,0,12,world.colliders)
  assert.ok(p.z>37.11&&p.z<38.6)
  assert.ok(collision(p,world.colliders,.46))
  for(const [x,z] of [[947.82,39],[933,42],[936,67],[959,73]])assert.equal(allowed({x,z}),false)
  for(const z of [36,28,18,7,3,0,-3])assert.ok(clear(947.71,z),'no return through the lane at '+z)
})


import {alley,basinRadius,drop,kiosks,triton} from '../src/forecourtPlan.js'
import entranceMap from '../src/peninsula.json' with {type:'json'}

test('the gate opens to a complete circuit of the fountain within Valletta',()=>{
  const [x,z]=triton
  assert.ok(!allowed({x,z}))
  for(let j=0;j<96;j++){
    const a=j*Math.PI/48,dx=Math.cos(a),dz=Math.sin(a)
    const p={x:x+(basinRadius+1.7)*dx,z:z+(basinRadius+1.7)*dz}
    assert.ok(clear(p.x,p.z),'obstructed circuit '+[p.x,p.z])
    move(p,-dx*4,-dz*4,world.colliders)
    const radius=Math.hypot(p.x-x,p.z-z)
    assert.ok(radius>basinRadius&&radius<basinRadius+.7)
    // The fountain has a solid physical rim, also when jumping.
    assert.ok(collision({x:x+dx*basinRadius,z:z+dz*basinRadius},world.colliders))
  }
  for(const [i,a] of drop.entries()){
    const b=drop[(i+1)%drop.length]
    for(let j=0;j<91;j++)assert.ok(onPeninsula(a[0]+(b[0]-a[0])*j/91,a[1]+(b[1]-a[1])*j/91))
  }
  const jets=world.scene.getObjectByName('Triton Fountain · three tiers of jets')
  const pool=world.scene.getObjectByName('Triton Fountain · rippling lower pool')
  assert.ok(jets.isPoints&&pool.isMesh)
  assert.equal(jets.material.uniforms.time,pool.material.uniforms.time)
  assert.equal(jets.geometry.attributes.position.count,jets.geometry.attributes.velocity.count)
  for(const attr of Object.values(jets.geometry.attributes))assert.ok(attr.array.every(Number.isFinite))
})

test('both counterguard tunnels have real overhead stone, a graded floor and space below the vault',()=>{
  const up=new T.Vector3(0,1,0),down=up.clone().negate()
  const testRay=(x,y,z,dir,far)=>{
    const eye=new T.Vector3(x,y,z)
    const local=world.groups.filter(o=>o.geometry.boundingSphere.distanceToPoint(eye)<far&&!o.material.transparent)
    return new T.Raycaster(eye,dir,.001,far).intersectObjects(local,false)[0]
  }
  for(let i=1;i<alley.length;i++){
    const [x,z]=alley[i-1],[u,v]=alley[i]
    for(let j=1;j<20;j++){
      const a=x+(u-x)*j/20,b=z+(v-z)*j/20,h=ground(a,b)
      assert.ok(clear(a,b))
      assert.ok(Math.abs(h+(i===1?j/20:1)*3.15)<.03)
      const floor=testRay(a,h+1.68,b,down,2)
      assert.ok(floor&&Math.abs(floor.point.y-h)<.075,'missing floor at '+[a,b])
      const vault=testRay(a,h+.01,b,up,5.5)
      if(i===2)assert.equal(vault,undefined)
      else assert.ok(vault&&vault.distance>3.38&&vault.distance<4,'uncovered passage at '+[a,b])
    }
  }
})

test('the eleven former tower blocks at the terminus have one-storey roofs and solid walls',()=>{
  for(const id of kiosks){
    const ring=entranceMap.lots.find(l=>l[0]===id)[3]
    const [x,z]=ring.reduce(([x,z],p)=>[x+p[0]/ring.length,z+p[1]/ring.length],[0,0])
    assert.equal(allowed({x,z}),false)
    const eye=new T.Vector3(x,ground(x,z)+15,z)
    const local=world.groups.filter(o=>o.geometry.boundingSphere.distanceToPoint(eye)<16)
    const hits=new T.Raycaster(eye,new T.Vector3(0,-1,0),.001,15).intersectObjects(local,false)
    assert.ok(hits.some(h=>h.distance>11.68&&h.distance<12.81),'missing roof '+id)
    assert.ok(!hits.some(h=>h.distance<10.62&&['light','stone','dark'].includes(h.object.material.name)),'old building still standing '+id)
  }
})
