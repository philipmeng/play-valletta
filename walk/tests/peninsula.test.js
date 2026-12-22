import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mapProjection} from '../src/interface.js'
import {streetLabels} from '../src/streetLabels.js'
import city from '../src/peninsula.json' with {type:'json'}
import {findStreets,detailIndex} from '../src/mapControls.js'
import {onPeninsula} from '../src/coast.js'
import {sideStreets,allowed} from '../src/roaming.js'
import {details,buildingGroups,squareStops,markerPositions} from '../src/explore.js'
import {sceneRange} from '../src/sceneRange.js'
import * as T from 'three'

test('street search groups disconnected ways and accepts English and Maltese names',()=>{
  assert.equal(findStreets('Sptar')[0].name,'Hospital Street')
  assert.equal(findStreets('TRIQ IR-REPUBBLIKA')[0].name,'Republic Street')
  assert.equal(findStreets('TRIQ GNIEN IS-SULTAN')[0].name,'Triq Ġnien is-Sultan')
  assert.equal(findStreets('   ').length,0)
  for(const name of ['Sant’Anna','st anne']){
    const [street]=findStreets(name)
    assert.equal(street.name,'St Anne Street')
    assert.equal(street.lines.length,2)
  }
  for(const name of new Set(sideStreets.map(s=>s.name))){
    const hits=findStreets(name).filter(s=>s.name===name)
    assert.equal(hits.length,1,name)
    assert.equal(hits[0].lines.length,sideStreets.filter(s=>s.name===name).length)
  }
})
test('street markers, zoomed positions and both harbours use the same map frame',()=>{
  const view={centre:[633,-215],zoom:5.6}
  const {at,point}=mapProjection(980,900,{x:428,z:1.2},true,view)
  assert.equal(squareStops.length,markerPositions.length)
  for(const [x,z]of markerPositions){
    const q=point(...at([x,z]))
    assert.ok(Math.hypot(x-q.x,z-q.z)<1e-7)
    assert.ok(allowed(q))
  }
  for(const spot of details)for(const p of [spot.view,spot.close.view])assert.ok(onPeninsula(p.x,p.z))
  assert.ok(allowed({x:-12,z:1}),'The west end of City Gate is open onto the square')
  for(const [x,z] of [[-23,-308],[887,-111],[1350,-8],[-112,1],[-63,1],[761,417]])assert.equal(allowed({x,z}),false)
})
test('a distant wall can discard small mouldings and restores its original geometry on return',()=>{
  const scene=new T.Scene(),mats={stone:new T.MeshLambertMaterial()}
  const m=new T.Mesh(new T.BoxGeometry(1,1,1,12,12,12),mats.stone)
  m.matrixAutoUpdate=false;m.geometry.computeBoundingSphere()
  scene.add(m)
  const full=m.geometry,update=sceneRange({scene,mats,groups:[m]})
  update({x:500,z:0});assert.ok(!m.visible||m.geometry.index.count<full.index.count)
  update({x:37,z:10});assert.ok(m.visible);assert.equal(m.geometry,full)
})


import {photoCrop} from '../src/photoDetail.js'
test('the shop sign and the jewellery display are in frame on narrow and wide photo panels',()=>{
  for(const [key,w,h,x,y] of [['rp-doors',3423,1927,287,1763],['rp-run',2252,4000,183,3057]]){
    for(const [frame,limit] of [[280,215],[456,417]]){
      const s=Math.min(frame/w,limit/h)
      const c=photoCrop('st-elmos-fire',key,frame,h*s,w*s,h*s)
      assert.ok(c.scale>4)
      assert.ok(Math.abs(c.dx)<=c.maxX&&Math.abs(c.dy)<=c.maxY)
      assert.ok(Math.abs((x-w/2)*s*c.scale+c.dx)<frame*.47)
      assert.ok(Math.abs((y-h/2)*s*c.scale+c.dy)<h*s*.47)
      assert.equal(photoCrop('painted-galleries',key,frame,h*s,w*s,h*s).label,'Zoom in')
    }
  }
})


test('the map finds shops and house numbers in either address order',()=>{
  const search=detailIndex(buildingGroups,details)
  const byName=q=>search(q).map(i=>details[i].slug)
  assert.equal(search('').length,details.length)
  for(const [q,slug] of [['MEME 281','meme-perfumery'],['Saulus','saulus'],['Caruana 51','salvu-caruana'],
    ['Meliton Place','meliton-place'],['Francis Meli','francis-meli'],['Theuma','theuma-house'],
    ['79 republic','republic-red-door'],['83 gallery','republic-ochre-door'],['98 republic','republic-mask'],['101 iron','republic-iron'],['croce','croce-bonaci'],
    ['232 Sphinx','sphinx'],['100 breakwater','breakwater'],['143 nenu','ta-nenu'],['MyConvenience 183','my-convenience'],
    ['St Paul 117','paul-arch'],['135 Pawl','paul-overlap'],['Duminku curved','duminku'],
    ['151 St Paul','paul-laundry'],['Camarata arches','camarata'],['Old Hospital Kween','kween-shutter'],
    ['St Francis of Paola','francis-paola'],['Evans Building','evans-building'],['school terrace','school-terrace'],
    ['221c','paired-galleries'],['219 loggia','covered-loggia'],['Turġien','steps-street'],
    ['fountain bridges','fountain-bridges'],['Old Hospital Joseph','joseph-niche'],['Magdalene','magdalene'],
    ['Giezu','ta-giezu'],['Ursulino','ursulino'],['San Paolo','san-paolo'],['St Lucy','st-lucy'],
    ['Casa Asti','casa-asti'],['Da Mattia','da-mattia'],['Battery','battery-street'],['277','ursula-gallery'],['GiGi','gigis'],['Brunet','brunet'],['Eagle','eagle-landing'],['bridge 91b','white-bridge'],['199 republic','central-store'],
    ['san nikola 121','nicholas-doorway'],['six light','grey-gallery'],['gugar','gugar'],
    ['229 republic','gaspe-corner'],['90 green','green-stoop'],['147 pastizzeria','jeffs'],
    ['92 counter','hollywood-counter'],['160 pieta','pieta'],['madonna lourdes','lourdes'],['123 ursula','ursula-blue'],
    ['Triq ir-Repubblika 188','green-corner'],['Republic 92','hollywood'],
    ['153 Camilleri','camilleri-dolceria'],    ['Collis Williams','collis-williams'],['King’s Own Band Club','kings-own'],['Frank Zampa Jewellery','frank-zampa'],
    ['Auberge de Provence','provence-corner'],['National Museum of Archaeology','national-museum'],
['Our Lady of Pilar','pilar'],['Pinto Stores','pinto-stores'],['Capo Crudo','capo-crudo'],
    ['octopus','boat-mural'],['Greek Orthodox','greek-george'],['green shutter at St Dominic','merchants-shutter'],
    ['Triton Fountain','triton'],['Tallinja','tallinja'],['counterguard passage','counterguard-tunnel'],
    ['Binja Laparelli','laparelli'],['Central Bank of Malta','central-bank'],['VisitMalta','triton-office'],
    ['the former laundry','laundry'],['Barrakka Suites','barrakka-suites'],['The ochre upper rooms','sultan-galleries'],
    ['Paolina','paolina-blue'],['Paulos','paulos'],['Snug','snug-cafe'],['Beati Paoli','beati-paoli'],
    ['Le Parisot','le-parisot'],['Xemxi','xemxi'],['Old Theatre Street steps','theatre-descent'],
    ['Old Prison flats','prison-flats'],['Arcipierku Mini Market','arcipierku'],['The suspended lamps','nicholas-lamps'],
    ['Malta Experience','malta-experience'],['shore steps','infirmary-steps'],
    ['11 Iniala','blue-galleries'],['26 Barbara','barbara-navy'],['Lower Barrakka Lift','barrakka-lift'],
    ['Id-Dwana','customs-house'],['San Publiju','st-publius'],['Harbour Club','harbour-club'],
    ['barklori','barklori'],['dghajjes','barklori'],['Nix Mangiari','nix-mangiari'],
    ['Il-Pixkerija','pixkerija'],['old sanitary office','sanitary-office'],['Sultan','sultan-fountain'],
    ['54 Marsamxett','marsamxett-blue'],['Cockneys','cockneys'],['Cockney’s','cockneys'],
    ['Porticello','marine-police'],['the vault','quay-vault'],['Sliema ferry','marsamxett-ferry'],
    ['Fortress Builders','fortress-builders'],['Windmill round','windmill-round'],
    ['Noni Doorways','noni-doors'],['Old Hospital niche','hospital-niche'],['Vincent Old Hospital','vincent'],['hamrun','hamrun-bar'],['100 pickquick','pickquick'],
    ['94 bazaar','useful-bazaar'],['Rosary Bajada','rosary-niche'],['teal 15','teal-door'],
    ['240 Republic','have-a-look'],['64 Pablo','da-pablo'],['HSBC','bank-corner'],['Manoel 55','manoel-hotel'],
    ['195 Melita','decelis-house'],['Decelis','decelis-tablet'],['19 Battery','battery-house'],
    ['V60','battery-v-sixty'],['Harbour Heights','harbour-heights'],['61A Battery','battery-twin-arches'],
    ['Bagel Hole','bagel-hole'],['181 Melita','melita-paul-niche'],['Sally Port Suites','sally-port-suites'],
    ['Clarks','clarks'],['Palazzo Melita','palazzo-melita'],['Chocolate District','chocolate-district'],
    ['Ċekċik','cekcik'],['Canberra House','canberra-house'],['173 Melita','china-centre'],
    ['Enrico Mizzi','mizzi'],['Evergreen','evergreen'],['TUACO','tuaco'],['da pippo','da-pippo'],['49 Melita','melita-crest'],['antiques shop','melita-antiques'],['145 Melita','st-francis-cafe'],['Coliseum','coliseum'],['GB Jewellers','gb-jewellers'],
    ['53A Taproom','taproom'],['Kapitali 67','kapitali'],['Risette 81','risette'],['103 Kafe','gourmet-kafe'],['Joseph 127','st-joseph']]){
    assert.ok(byName(q).includes(slug),q)
  }
  assert.deepEqual(byName('79 republic'),['republic-red-door'])
  assert.deepEqual(byName('83 gallery'),['republic-ochre-door'])
  assert.deepEqual(search('nonexistent shop'),[])
})

import {streetFov} from '../src/render.js'
test('framing keeps the curved sign and both display cases visible in a tall panel',()=>{
  const {view,yaw,pitch}=details.find(v=>v.slug==='hollywood')
  const target=new T.Vector3(Math.cos(yaw),Math.tan(pitch),Math.sin(yaw))
  for(const [width,height,touch] of [[319,854,false],[390,844,true],[742,886,true],[1280,720,false]]){
    const fov=streetFov(width,height,touch)
    const camera=new T.PerspectiveCamera(fov,width/height,.055,3500)
    camera.position.set(view.x,1.68,view.z)
    camera.lookAt(camera.position.clone().add(target))
    camera.updateMatrixWorld()
    for(const x of [803.944,808.437])for(const y of [.12,3.51]){
      const v=new T.Vector3(x,y,.72).project(camera)
      assert.ok(Math.max(Math.abs(v.x),Math.abs(v.y))<1,JSON.stringify({width,height,x,y}))
    }
  }
  assert.equal(streetFov(1280,720,false),63)
  assert.equal(streetFov(1,844,true),100)
})


test('the panned map labels connected lanes once and keeps names clear of the camera markers',()=>{
  const width=980,height=900,zoom=8,centre=[740*.8-115*.6,-740*.6-115*.8]
  const {at}=mapProjection(width,height,{x:740,z:-115},true,{centre,zoom})
  const measure=name=>name.length*9
  const labels=streetLabels(at,width,height,measure,[])
  const names=new Set(labels.map(row=>row.name))
  assert.equal(names.size,labels.length)
  for(const name of ['Eagle Street','St Anne Street','Old Bakery Street','Bull Street','St Dominic Street'])
    assert.ok(names.has(name),name)
  const anchor=labels.find(r=>r.name==='St Dominic Street')
  for(const {x,y,angle,name} of streetLabels(at,width,height,measure,[anchor],anchor.name)){
    const dx=Math.cos(angle),dy=Math.sin(angle),r=measure(name)*.5
    for(let i=-r;i<=r;i+=4){
      const u=x+dx*i,v=y+dy*i
      assert.ok(u>0&&v>0&&u<width&&v<height,name)
      assert.ok(Math.hypot(anchor.x-u,anchor.y-v)>=35,name)
    }
  }
})

test('residential boundaries cannot replace surveyed façades at Mandraġġ or Battery Street',()=>{
  const lots=new Map(city.lots.map(l=>[l[0],l[4]]))
  for(const id of [21868423,342702021])assert.equal(lots.has(id),false)
  for(const [id,...edges] of [[1575025032,2,3],[1575025034,1,4],[1575025035,5],
    [1224769961,0],[1224769962,0],[1224769963,0]])
    for(const edge of edges)assert.ok(lots.get(id).some(([i,scan])=>edge===i&&scan.length),id+' / '+edge)
  const daMattia=city.shops.find(([id])=>id===5366669721)
  assert.equal(city.lots[daMattia[4]][0],21868422)
  assert.equal(daMattia[5],0)
  assert.ok(!city.shops.some(([,name])=>name==='Casa Asti'))
})
