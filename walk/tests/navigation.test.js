import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { World } from '../src/world.js'
import { allowed, along, collision, dist, ground, move, project } from '../src/route.js'
import { guideSpeed } from '../src/motion.js'
import { luciaPaulWalk, paulJohnWalk, paulMelitaWalk, batteryStepsWalk, melitaBatteryWalk, melitaDescentWalk, melitaPaulWalk, melitaRiseWalk, johnArcadesWalk, melitaWalk, zacharyWalk, johnSquareWalk, reginaWalk, friaryWalk, museumWalk, pilarWalk, germanWalk, pintoWalk, orthodoxWalk, tritonWalk, counterguardWalk, nelsonWalk, barrakkaLaneWalk, paolinaWalk, lvantWalk, mediterranWalk, ibjarWalk, shoreWalk, lascarisWalk, liesseWalk, boatsWalk, barbaraWalk, pixkerijaWalk, palaceCircuit, lowerRepublic, fortWalk, merchantsWalk, straitWalk, nicholasLoop, shopWalk, theatreWalk, christopherWalk, harbourWalk, vilhenaWalk, archbishopLoop, marsamxettWalk, bakeryLoop, eagleWalk, annaLoop, ursulaWalk, lucyWalk, johnWalk, fossaWalk, curtainLoop, evansWalk, francisWalk, paulWalk, nenuLoop, lowerUrsulaWalk, shrineLoop, josephWalk, examLoop, boatWalk, michaelWalk, bavariaWalk, stNicholasWalk, mintWalk, forniWalk, patrickWalk, carmelWalk, admiraltyWalk, falconeriaWalk, miceliWalk, ferryWalk, porticelloWalk, windmillWalk, spireWalk } from '../src/circuit.js'
import { details } from '../src/explore.js'
import { findPath } from '../src/navigation.js'
import { districtColliders } from './district.js'

const p=(x,z)=>({x,z})
const description=p=>'('+p.x.toFixed(3)+', '+p.z.toFixed(3)+')'

function verify(from,to,items,stride=.048){
  const path=findPath(from,to,items)
  assert.ok(path,'No return path from '+description(from))
  assert.deepEqual(path[0],{x:from.x,z:from.z,d:0})
  assert.equal(path.at(-1).x,to.x)
  assert.equal(path.at(-1).z,to.z)
  for(let k=1;k<path.length;k++){
    const a=path[k-1],b=path[k]
    assert.ok(b.d>a.d)
    assert.ok(Math.abs(b.d-a.d-dist(a,b))<1e-8)
  }
  if(path.length<2)return path
  const end=path.at(-1).d,player=p(from.x,from.z)
  for(let i=0;i<=Math.ceil(end/stride);i++){
    const q=along(i*stride,path)
    assert.ok(allowed(q),'Outside the district at '+description(q))
    assert.equal(collision(q,items),null,'Collision at '+description(q))
    move(player,q.x-player.x,q.z-player.z,items)
    assert.ok(dist(q,player)<1e-6,'Ordinary movement blocked at '+description(q))
  }
  return path
}

test('clear joins keep the exact free-roam position and discard unrelated route progress',()=>{
  const from=Object.freeze({x:2.117,z:.283,d:121.7}),to=Object.freeze({x:17.493,z:1.036,d:467})
  assert.equal(verify(from,to,[]).length,2)
  assert.deepEqual(verify(from,from,[]),[{x:from.x,z:from.z,d:0}])
  assert.equal(findPath(p(NaN,0),to,[]),null)
  assert.equal(findPath(from,p(9,19),[]),null)
  assert.equal(findPath(from,p(131,19),[]),null)
})

test('the shortcut test sweeps the pedestrian radius past thin and rotated railings',()=>{
  const w=new World(new T.Scene(),{})
  w.fence(10.5,-2.4,11.9,2.875,.037)
  assert.ok(verify(p(6.25,.73),p(16.08,.55),w.colliders,.008).length>2)

  // The centre line misses the post. The player's shoulder just clips it.
  const post=new World(new T.Scene(),{})
  post.block(15.527,1.327,.011,.011,Math.PI/4)
  assert.ok(verify(p(7.7,1),p(23.2,1),post.colliders,.003).length>2)
  assert.equal(findPath(p(15.527,1.327),p(20,1),post.colliders),null)
})

test('a narrow offset opening is traversable, then becomes unreachable when sealed',()=>{
  const w=new World(new T.Scene(),{})
  w.fence(10,-4.7,10,-.14,.02)
  w.fence(10,.64,10,6.3,.02)
  const from=p(6.2,-1.418),to=p(13.73,-1.663)
  const path=verify(from,to,w.colliders,.005)
  assert.ok(path.length>2)
  w.fence(10,-.14,10,.64,.02)
  assert.equal(findPath(from,to,w.colliders),null)
})

test('mapped holes in the walkable area still block shortcuts without a separate fence',()=>{
  const path=verify(p(120,142.7),p(136,142.7),[])
  assert.ok(path.length>2)
  assert.ok(path.at(-1).d>16)
})

test('the arcade, side streets, square and gardens all reconnect through the built district',t=>{
  const items=districtColliders()
  const starts=[
    [75,-9.42],[119,-84],[165,-104],[303.7,-54],[426,-60],[428,108],[427,169],
    [488.4,5.62],[555.215,-15.81],[536,116],[496,55.13],[610,107],[598.2,-83.12],
    [741.8,-1.44],[678.3,-60.7],[729.3,-63.46],[742.42,21.43],[692.04,-1.41],
    [46,124],[120.4,80],[114,142.7],[209,227],[240,226],[154,268],[165,271]
  ]
  let longest=0
  for(const [x,z] of starts){
    const from=p(x,z)
    const path=verify(from,project(from),items,.073)
    longest=Math.max(longest,path.at(-1).d)
    assert.ok(path.length<42,'Unsmoothed route from '+description(from))
  }
  t.diagnostic(starts.length+' returns through '+items.length+' obstacles, longest '+longest.toFixed(1)+' m')
})

test('the palace circuit closes and can be walked in either direction at 8×',t=>{
  const items=districtColliders(),tour=palaceCircuit(items)
  assert.ok(tour,'a tour waypoint is blocked')
  const {path,stops}=tour
  const end=path.at(-1).d
  assert.ok(end>450&&end<750)
  assert.ok(dist(path[0],path.at(-1))<.001)
  assert.equal(stops.at(-1).d,end)
  for(const s of stops)assert.ok(path.some(p=>p.d===s.d))
  for(const dir of [1,-1]){
    const player={...path[0]}
    // Check between render frames too, including where the guide turns.
    const stride=guideSpeed(8)/240
    for(let n=0;n<=Math.ceil(end/stride);n++){
      const dest=along(dir>0?n*stride:end-n*stride,path)
      assert.ok(allowed(dest)&&!collision(dest,items),'blocked at '+description(dest))
      move(player,dest.x-player.x,dest.z-player.z,items)
      assert.ok(dist(player,dest)<1e-5,'cannot reach '+description(dest))
    }
  }
  t.diagnostic(stops.length+' stages, '+end.toFixed(1)+' m through both squares and Treasury Street')
})

test('all new viewing positions connect to the original street network on foot',()=>{
  const items=districtColliders()
  for(const spot of details.slice(20)){
    verify(p(428,1.2),spot.view,items,.101)
    verify(spot.view,spot.close.view,items,.051)
  }
})


for(const [walk,distance,end] of [[lowerRepublic,218,'St Dominic Street'],[fortWalk,570,'Fort St Elmo'],[merchantsWalk,857,'Sacra Infermeria'],[straitWalk,674,'Borg Bakery'],[nicholasLoop,334,'Ardnael Filigree'],[shopWalk,286,'Madonna of the Rosary'],[theatreWalk,301,'St Paul’s Pro-Cathedral'],[christopherWalk,489,'Archbishop’s Palace'],[harbourWalk,534,'Lower Barrakka Gardens'],[vilhenaWalk,543,'Vilhena’s lion'],[archbishopLoop,808,'St George’s Square'],
  [marsamxettWalk,428,'Marsamxett'],[bakeryLoop,470,'St George’s Square'],
  [eagleWalk,578,'Toy Museum'],[annaLoop,498,'Ardnael Filigree'],[ursulaWalk,177,'Battery Street'],
  [luciaPaulWalk,61,'St Paul Street'],
  [paulJohnWalk,96,'MEME'],
  [paulMelitaWalk,101,'St John Street'],
  [melitaBatteryWalk,71,'Lascaris steps'],[batteryStepsWalk,55,'Melita Street'],
  [melitaDescentWalk,61,'Casa Asti'],
  [melitaPaulWalk,95,'Canberra House'],
  [melitaRiseWalk,64,'Tiffany’s'],
  [johnArcadesWalk,104,'Merchants Street'],
  [melitaWalk,116,'Church of St James'],[zacharyWalk,191,'St John’s Co-Cathedral'],
  [johnSquareWalk,102,'St Lucia Street'],[reginaWalk,62,'Republic Square'],
  [friaryWalk,41,'Auberge de Provence'],[museumWalk,106,'St John Street'],
  [pilarWalk,149,'Marsamxett balconies'],[germanWalk,407,'The octopus at Maori'],
  [pintoWalk,98,'The eastern arcade'],[orthodoxWalk,39,'The green shutter'],
  [tritonWalk,221,'City Gate bridge'],[counterguardWalk,171,'The powder magazine'],
  [nelsonWalk,181,'Stand A15'],[barrakkaLaneWalk,81,'The ochre rooms'],
  [paolinaWalk,174,'Archbishop Street'],[lvantWalk,124,'The blue cases'],
  [mediterranWalk,149,'St Paul at Wells Street'],[ibjarWalk,125,'The loggias'],
  [shoreWalk,171,'The shore steps'],
  [lascarisWalk,161,'Our Lady of Liesse'],[liesseWalk,213,'Barriera Wharf'],
  [boatsWalk,170,'Foot of the steps'],[barbaraWalk,142,'The ochre gallery'],
  [pixkerijaWalk,230,'The old sanitary office'],
  [ferryWalk,171,'Marsamxett ferry landing'],[porticelloWalk,69,'Quay arches'],
  [windmillWalk,305,'The lower battery'],[spireWalk,110,'The cathedral spire'],
  [admiraltyWalk,238,'Windmill Street'],[falconeriaWalk,332,'The St Patrick lantern'],[miceliWalk,122,'Miceli Store'],
  [patrickWalk,393,'The blue Madonna'],[carmelWalk,364,'West Street at Old Theatre'],
  [stNicholasWalk,344,'St Joseph Street corner'],[mintWalk,492,'Stacked iron balconies'],[forniWalk,596,'Toy Museum'],
  [boatWalk,524,'Maori on Boat Street'],[michaelWalk,692,'The house on the bend'],[bavariaWalk,169,'Ġendus'],
  [josephWalk,666,'Republic Street at Sqaq Toni Bajada'],[examLoop,241,'Three pale galleries'],
  [lowerUrsulaWalk,721,'St Christopher Street'],[shrineLoop,225,'St Francis of Paola'],
  [paulWalk,564,'St Stanislaus Kostka'],[nenuLoop,232,'St Dominic’s Basilica'],
  [evansWalk,680,'Evans Building'],[francisWalk,224,'St Francis of Paola'],
  [fossaWalk,666,'St Mary Magdalene'],[curtainLoop,253,'North Street crossing'],
  [johnWalk,186,'St Paul Street'],[lucyWalk,998,'St Lucy’s Church']]){
test('the walk reaches '+end+(walk===annaLoop?' by St Anne':'')+' at 8× in both directions without relying on the guide for clearance',t=>{
  const obstacles=districtColliders(),tour=walk(obstacles)
  assert.ok(tour)
  const {path,stops}=tour
  const length=path.at(-1).d
  assert.equal(Math.round(length),distance)
  assert.equal(stops.at(-1).title,end)
  if(walk===fortWalk||walk===lowerRepublic)
    assert.deepEqual(stops.slice(2,6).map(s=>s.title),['HSBC corner','Have A Look 2','Da Pablo','La Borsa'])
  if(walk===fortWalk){
    assert.equal(stops.length,45)
    assert.ok(dist(path.at(-1),p(1064.3,40.226))<.01)
    assert.ok(stops.some(s=>s.title==='Hospital Street'))
    for(const title of ['Number 229','The oak doorway','The green door at 90','Hollywood','Valletta FC flags','R. Grech Jewellers','The Silversmith’s Shop','St Elmo’s Fire','Ġugar','White Bridge','Galleries near Noni','Noni','Former Central Store','Green corner galleries','The six-light gallery','The ochre corner','Three pale galleries'])
      assert.ok(stops.some(s=>s.title===title),title)
  }
  if(walk===nicholasLoop){
    assert.equal(stops.length,19)
    assert.ok(dist(path[0],path.at(-1))<.001)
    for(const title of ['Black Friars Museum','St Dominic’s side chapels','Jeff’s Pastizzeria','Twin iron balconies','The Oyster Grotto','St Dominic’s shrine','121 St Nicholas Street','White Bridge'])
      assert.ok(stops.some(s=>s.title===title),title)
  }
  if(walk===marsamxettWalk||walk===bakeryLoop){
    const loop=walk===bakeryLoop
    assert.equal(stops.length,loop?21:25)
    assert.ok(dist(path.at(-1),loop?path[0]:details.find(q=>q.slug==='marsamxett').view)<.001)
    for(const title of ['Demajo House','Aaron’s Kitchen','The three fanlights',
      ...(loop?['Casa Scappi','Casa Bustro','Number 141','Drunken Dumpling']:
        ['Old Mint Street','Dun Mikiel Xerri and his companions','Auberge d’Aragon','The harbour steps'])])
      assert.ok(stops.some(q=>q.title===title),title)
    for(const {d,aim,title} of stops)if(aim){
      const {x,z}=along(d,path)
      assert.ok(aim.every(Number.isFinite)&&Math.hypot(x-aim[0],z-aim[1])<16,title)
    }
  }
  if(walk===vilhenaWalk||walk===archbishopLoop){
    const loop=walk===archbishopLoop
    assert.equal(stops.length,loop?38:32)
    if(!loop)assert.ok(stops.some(q=>q.title==='Our Lady of Damascus'))
    assert.ok(dist(path.at(-1),loop?path[0]:details.find(q=>q.slug==='vilhena').view)<.001)
    for(const title of ['Malta Postal Museum','The Pub','St Michael','St Ursula’s Church',
      'Palazzo Consiglia',loop?'Uptown Mini Market':'The Doric gate'])
      assert.ok(stops.some(s=>s.title===title),title)
    for(const {d,aim,title}of stops)if(aim){
      const q=along(d,path)
      assert.ok(aim.every(Number.isFinite)&&Math.hypot(q.x-aim[0],q.z-aim[1])<16,title)
    }
  }
  if(walk===harbourWalk){
    assert.equal(stops.length,29)
    assert.deepEqual(stops.slice(0,10),lowerRepublic(obstacles).stops.slice(0,10))
    assert.ok(dist(path.at(-1),details.find(q=>q.slug==='lower-barrakka').view)<.001)
    for(const {title,aim,d} of stops.slice(10)){
      const p=path.find(p=>p.d===d)
      assert.ok(aim?.every(Number.isFinite)&&Math.hypot(p.x-aim[0],p.z-aim[1])<16,title)
    }
    for(const title of ['Rosselli','St Francis Xavier','St Roque','City Bazaar','St Paul Shipwrecked','Lower Barrakka gate'])
      assert.ok(stops.some(s=>s.title===title),title)
  }
  if(walk===christopherWalk){
    assert.equal(stops.length,25)
    // Local sightlines for both crossings differ from the Old Theatre walk.
    for(const stage of stops.slice(9)){
      const point=path.find(p=>p.d===stage.d)
      assert.ok(stage.aim?.every(Number.isFinite)&&Math.hypot(point.x-stage.aim[0],point.z-stage.aim[1])<18,stage.title)
    }
    assert.ok(dist(path.at(-1),details.find(q=>q.slug==='archbishop-palace').view)<.001)
    assert.deepEqual(stops.slice(9,15).map(s=>s.title),['St Christopher Street','The Barrister Hotel',
      'Mysterium Fidei','Strait Street crossing','N Japanese Bistrot','Paul’s Store'])
    assert.ok(stops.some(s=>s.title==='Palais Le Brun')&&stops.some(s=>s.title==='Palazzo Carafa'))
  }
  if(walk===theatreWalk){
    assert.equal(stops.length,15)
    assert.ok(dist(path.at(-1),details.find(q=>q.slug==='st-pauls').view)<.001)
    for(const title of ['STR·EAT','Taproom','Pastaus','Teatru Manoel','St Elias','Carmelite oratory'])
      assert.ok(stops.some(s=>s.title===title),title)
  }
  if(walk===shopWalk){
    assert.equal(stops.length,19)
    assert.ok(dist(path.at(-1),details.find(q=>q.slug==='rosary-niche').view)<.001)
    for(const title of ['Useful Bazaar','PickQuick','Ħamrun Bar plaque','The corner niche','The Vincent','Valletta FC flags','Sqaq Toni Bajada','The teal door'])
      assert.ok(stops.some(s=>s.title===title),title)
  }
  if(walk===eagleWalk||walk===annaLoop){
    const loop=walk===annaLoop
    assert.equal(stops.length,loop?19:31)
    assert.ok(dist(path.at(-1),details.find(q=>q.slug===(loop?'filigree':'toy-museum')).view)<.001)
    for(const title of (loop?['St Dominic Steps','St Anne Steps','Sally Port Pizzeria','GiGi’s','St Joseph Street','Palazzo de La Salle']:
      ['The Eagle Street arch','Valletta Design Cluster','Malta School of Art','The paired galleries','Our Lady of the Grotto']))
      assert.ok(stops.some(s=>s.title===title),title)
  }
  if(walk===ursulaWalk){
    assert.equal(stops.length,10)
    assert.ok(dist(path.at(-1),details.find(s=>s.slug==='battery-street').close.view)<.001)
    assert.ok(stops.some(s=>s.title==='Casa Asti'))
  }
  if(walk===johnWalk||walk===lucyWalk){
    const short=walk===johnWalk
    assert.equal(stops.length,short?13:64)
    assert.ok(dist(path.at(-1),short?details.find(s=>s.slug==='lucia-niches').close.view:details.find(s=>s.slug==='st-lucy').view)<.001)
    for(const title of short?['Café Society','Luciano Al Porto','San Paolo Naufrago']:
      ['The red door at 79','Galleries near 83','Useful Bazaar','The carved mask at 98','PickQuick','The Vincent','Ursulino','The bowed balcony at 56','St Lucia steps'])
      assert.ok(stops.some(s=>s.title===title),title)
  }
  if(walk===fossaWalk||walk===curtainLoop){
    const main=walk===fossaWalk
    assert.equal(stops.length,main?48:12)
    for(const stop of main?['Palazzo de La Salle','The two grey boxes','Triq it-Turġien','The dogleg','St Joseph Street','Valletta Primary School']:
      ['Fountain Street','The four bridges','The niche of St Joseph','Former Central Store']){
      assert.ok(stops.some(s=>s.title===stop&&s.d>0),stop)
    }
    if(!main)assert.ok(dist(path[0],path.at(-1))<.001)
  }
  if(walk===evansWalk||walk===francisWalk){
    const evans=walk===evansWalk
    assert.equal(stops.length,evans?48:14)
    assert.ok(dist(path.at(-1),details.find(q=>q.slug===(evans?'evans-building':'francis-paola')).view)<.001)
    for(const title of ['Qadim','The propped sash','The Vincent','The green fanlight','The red shutter',
      ...evans?['Ħamrun Bar plaque','The arched windows','The school terrace','The carriage shelter']:['Camarata','The green door','Number 151']])
      assert.ok(stops.some(s=>s.title===title&&s.d>0),title)
  }
  if(walk===paulWalk||walk===nenuLoop){
    const long=walk===paulWalk
    assert.equal(stops.length,long?51:18)
    assert.ok(dist(path.at(-1),long?details.find(q=>q.slug==='stanislaus-kostka').view:path[0])<.001)
    for(const title of ['Breakwater Bar','St Francis of Paola','MyConvenience','The five-light gallery','Duminku',
      ...long?['Number 229','The green door at 90','Twin iron balconies','Da Pablo','Sphinx Pastizzeria','Palazzo de La Salle','Hollywood','Number 131','The door at 117']:['Ta’ Nenu','The bowed grilles','The arched entrance']])
      assert.ok(stops.some(s=>s.title===title&&s.d>0),title)
  }
  if(walk===lowerUrsulaWalk||walk===shrineLoop){
    const loop=walk===shrineLoop
    assert.equal(stops.length,loop?17:56)
    if(loop)assert.ok(dist(path[0],path.at(-1))<.001)
    const expected=loop?['MyConvenience','Duminku','The St Dominic descent','The corner at St Ursula','The star lamps']:
      ['Number 229','Ġugar','The green door at 90','White Bridge','Hollywood','The red shutter','Madonna of Lourdes','The Pietà','Number 123','The raised terrace']
    let prev=-1
    for(const title of expected){
      const next=stops.find(s=>s.title===title)?.d
      assert.ok(next>prev,title)
      prev=next
    }
  }
  if(walk===josephWalk||walk===examLoop){
    const loop=walk===examLoop
    const required=loop?['St Elmo Square','The external stair','Former Examination Centre','The service lane']:
      ['The blue-grey door at 171','The dark galleries','The old museum gate','St Joseph Street steps','Fountain Street']
    assert.equal(stops.length,loop?12:57)
    let distance=0
    for(const name of required){
      const stop=stops.find(s=>s.title===name)
      assert.ok(stop?.d>distance,name)
      distance=stop.d
    }
    if(loop)assert.equal(dist(path[0],path.at(-1)),0)
    else assert.equal(dist(path.at(-1),details.find(s=>s.slug==='ochre-corner').view),0)
  }
  if([stNicholasWalk,mintWalk,forniWalk].includes(walk)){
    const places=walk===stNicholasWalk?['Number 229','Toy Museum','St Elmo’s Fire','Hollywood','The St Nicholas tablet','The ochre cases']:
      walk===mintWalk?['Fondazione Manoel','Carmelite stonework','St Elias','The Xerri plaque','Casa Bolino','The West Street tablet']:
      ['The Coleridge','The carved gates','The Eagle Street arch','Madonna of All Souls','The roundel and grille','St Dominic Steps']
    let at=0
    for(const name of ['The carved palace bracket',...places,end]){
      const s=stops.find(t=>t.title===name)
      assert.ok(s?.d>at,name)
      at=s.d
    }
    for(const {title,d,aim} of stops)if(aim){
      const q=along(d,path)
      assert.ok(aim.every(Number.isFinite)&&Math.hypot(q.x-aim[0],q.z-aim[1])<16,title)
    }
  }
  if(walk===ferryWalk){
    const below=path.filter(p=>p.under)
    assert.ok(below.length&&below.every(p=>p.x>298&&p.x<320))
    assert.ok(stops.some(s=>s.title==='Under Great Siege Road'))
  }
  if(walk===porticelloWalk){
    for(const [x,z] of [[315.293,-337.881],[319.74,-340.472],[324.31,-342.847]])
      assert.ok(path.some(p=>dist(p,{x,z})<.01),'the walk must go through the vault')
  }
  if(walk===boatWalk||walk===bavariaWalk){
    assert.equal(path.some(p=>p.under),walk===boatWalk)
    assert.ok(stops.some(s=>s.title===(walk===boatWalk?'Jews’ Sally Port':'Above the sally port')))
  }
  if(walk===patrickWalk||walk===carmelWalk){
    const chain=walk===patrickWalk?['Rubino','Legligin','St Patrick arch','Under the white vault','The flag brackets']:
      ['The optician','Guzé','Old Mint balconies','Żekka House','The blue case','Carmelita']
    let last=0
    for(const title of chain){
      const stop=stops.find(o=>o.title===title)
      assert.ok(stop?.d>last&&stop.aim.every(Number.isFinite),title)
      last=stop.d
    }
  }
  const expected=new Map([
    [luciaPaulWalk,['lucia-descent','Cadena','The two Granos','Azzopardi’s','Marquis de Vissac','Piadina Caffè','Roll & Chill','The carved shield','The sacristy','Lucente','Cheers Wine & More','Sunday in Scotland','The orange shutters','St Paul Street']],
    [paulJohnWalk,["gang-stop","L-Arka","Salvu Caruana","Theuma House","The olive gallery","Joseph Galea","Meliton Place","Portelli","The navy door","The frame maker","Francis Meli","The Franciscan doorway","66 Saint Paul’s","Camilleri’s Store","Number 69","The blue boards","John the Baptist","The two statues","Number 74","Saulus","MEME"]],
    [paulMelitaWalk,["paul-dimitri","Kir Royal Café","Hypnos","Allied House","Dolceria Micallef","The red pair","Bluwash","Azzopardi Bros.","The dark gallery","Palazzo San Pawl","Bonnici’s Press","Palazzo Prince d’Orange","The bare landings","Excel Homes","The twin arches","Mettelina","The Masters","The blue galleries","St John Street"]],
    [melitaBatteryWalk,['casa-asti','The corner galleries','Dun Karm Decelis','Number 195','The arched entrance','The paired guards','The last doorway','Triq Melita','The drying line','The green galleries','V60','The arch at 61A','The passage to 62','Harbour Heights','Lascaris steps']],
    [batteryStepsWalk,['battery-ivory','The cobalt case','The hinged sash','The lower landing','The handrail','The green door at 51','The two grey doors','Number 54','Battery House','The five-light gallery','The green corner','The garden arches','The three posts','Melita Street']],
    [melitaDescentWalk,['melita-corner-gallery','The yellow gallery','The two brown cases','St Paul at 181','Volunteer Centre','The red gallery','The high green balcony','Number 184','Number 187','Sally Port Suites','The Bagel Hole','The blue galleries','Casa Asti']],
    [melitaPaulWalk,['st-james','Clarks','The lottery entrance','Number 169','Palazzo Melita','The red shutter','Ċekċik','China Cultural Centre','Chocolate District','The corner gallery','The curved hoods','The stacked galleries','Canberra House']],
    [melitaRiseWalk,['melita-niche','The pharmacy corner','The high transom','The bowed window','Number 138','The pointed doorway','Number 141','The optician','St Francis Cafeteria','Epic','Tiffany’s']],
    [johnArcadesWalk,['rolex-st-john','The return windows','Honest Pharmacy','The stone balconies','British Shoe Store','St John’s Square','The cathedral steps','Valletta Glass','The display window','The last arcade','Merchants Street']],
    [melitaWalk,['tiffanys','The six lights','Champ and A. Agius','Blanc du Nil','MUY Collection','Palazzo Rosaria','Evergreen','GB Jewellers','St Zachary Street','Gambrinus','Swiss Watch Club','Kirpo','The stationer','J. Agius & Bros','The sealed doorway','The paired pilasters','Church of St James']],
    [zacharyWalk,['capri','South Street','HUGO','Next','The museum screen','The goldsmith','The Swiss flag','The projecting signs','The iron balconies','The watch window','Melita Street','Darmanin','The carved head','Reno’s','Coliseum','Challenger','The consular entrance','The green galleries','The stone balustrades','The three arches','The café terraces','Enrico Mizzi','St John’s Co-Cathedral']],
    [johnSquareWalk,['john-kiosk','The cathedral towers','The lion fountain','The red boxes','The Savoy','Celio','The relief','L’Occitane','The six columns','St Lucia Street']],
    [reginaWalk,['lucia-arcade','Swarovski','Pavement lights','Yolé','Dr Juice','Cost. Borg','Kingsway','The corner arch','Republic Square']],
    [friaryWalk,['collis-williams','APS Bank','The friary door','St Francis of Assisi','The round balconies','The corner statue','Tiffany’s','Auberge de Provence']],
    [museumWalk,['provence-corner','The museum shops','The tall arch','The museum entrance','Gopaldas','Amorino','Solaris','Carts Street','Rjali','King’s Own','Frank Zampa','Royal Pharmacy','St John Street']],
    [pilarWalk,['pilar','Number 50','St Christopher Street','The West Street corner','St Michael Street','Marsamxett balconies']],
    [germanWalk,['capo-crudo','The old restaurant','German Curtain','Boat Street stores','The slipway','Below the Gunpost','The bend in the quay','Jews’ Sally Port','The octopus at Maori']],
    [pintoWalk,['pinto-wing','The barred windows','Iron galleries','Pinto Stores','The ground floor','The eastern arcade']],
    [orthodoxWalk,['greek-george','The copy shop','The gilded crosses','The stone scrolls','C. Camilleri Dolceria','The vine','The green shutter']],
    [tritonWalk,['triton','The scalloped drum','The western rim','VisitMalta','St John Bastion','City Gate bridge']],
    [counterguardWalk,['triton-bridge','Triton Square','The first arch','The lower path','Binja Laparelli','The second arch','Binja Ġlormu Cassar','The powder magazine']],
    [nelsonWalk,['triton','The timber kiosks','The ticket machines','The first ticket booth','The shelters','Stand A15']],
    [barrakkaLaneWalk,['barrakka-suites','The high fanlights','The blue gallery','The red canopy','St Anthony Street','The ochre rooms']],
    [paolinaWalk,['meme-perfumery','TEN-02','Il-Ġifen','The western belfry','St Paul’s Shipwreck','APS House','The oratory','Le Parisot','The market arches','Palazzo Paolina','Paulos Valletta','Snug Café','Archbishop Street']],
    [lvantWalk,['xemxi','The upper flight','The landing','St Ursula Street','The lower flight','East Street','The blue cases']],
    [mediterranWalk,['prison-flats','The garden side','The court','The Bell','St Paul at Wells Street']],
    [ibjarWalk,['nicholas-lamps','The washing lines','Arcipierku Mini Market','The blue gallery','The loggias']],
    [shoreWalk,['st-elmo-tickets','The Malta Experience','The visitor terrace','The green handrails','The side landing','The shore steps']],
    [lascarisWalk,['lascaris-annex','Barrakka Lift','St Publius','The Customs House','The road tunnel','The far arch','Our Lady of Liesse']],
    [liesseWalk,['liesse-church','The Harbour Club','The strapped door','Liesse Hill','Victoria Gate','Nix Mangiari','Barriera Wharf']],
    [boatsWalk,['barklori','The striped awnings','Barriera Stores','The open arch','Foot of the steps']],
    [barbaraWalk,['blue-galleries','The olive trees','The navy gallery at 26','The ochre gallery']],
    [pixkerijaWalk,['nix-mangiari','Below the bastion','The open balconies','Il-Pixkerija','The old sanitary office']],
    [ferryWalk,['fortifications-centre','The museum doors','Cockney’s','Boat Street','The ferry shelters','Marsamxett ferry landing']],
    [porticelloWalk,['marine-police','Porticello','Entrance to the vault','Under the vault','The sea doorway','Quay arches']],
    [windmillWalk,['sappers-corner','At the pub','The round gallery','House of Four Winds','South Street','The lower battery']],
    [spireWalk,['miceli-store','The harbour wall','The blue galleries','The cream balconies','The cathedral spire']],
    [admiraltyWalk,['melita-bevel','Admiralty House','Sotto','Osborne Hotel','Palazzo Laparelli','I Pupi','The blue galleries']],
    [falconeriaWalk,['osborne-hotel','Casa Scaglia','Vassalli steps','The Falconeria','San Bjaġju steps','The fortifications centre','St Mark Street','The carved head']],
    [miceliWalk,['west-madonna','The Britto plaque','Zizka Kitchen','The side counter','Miceli Store']]
  ]).get(walk)
  if(expected){
    let previous=0
    for(const title of expected.slice(1)){
      const stop=stops.find(s=>s.title===title)
      assert.ok(stop?.d>previous&&stop.aim.every(Number.isFinite),title)
      previous=stop.d
    }
  }
  const start=expected?expected[0]:walk===carmelWalk?'sacred-heart-bakery':walk===bavariaWalk?'marsamxett-corner':walk===examLoop?'three-galleries':walk===shrineLoop?'francis-paola':walk===nenuLoop?'dominican':walk===francisWalk?'hamrun-bar':walk===curtainLoop?'north-street':walk===johnWalk?'john-steps':walk===ursulaWalk?'grand-harbour-hotel':walk===shopWalk?'hollywood':(walk===nicholasLoop||walk===annaLoop)?'filigree':walk===straitWalk?'strait-street':walk===merchantsWalk?'italian-church':'st-georges'
  assert.ok(dist(path[0],details.find(q=>q.slug===start).view)<.001)
  if(walk===straitWalk){
    assert.ok(dist(path.at(-1),details.find(q=>q.slug==='borg-bakery').close.view)<.01)
    for(const title of ['Melita Street','The court arcade','The timber bridge','Tico-Tico','The Splendid','The glass lanterns'])
      assert.ok(stops.some(s=>s.title===title),title)
  }
  if(walk===merchantsWalk){
    assert.ok(dist(path.at(-1),details.find(q=>q.slug==='infirmary').view)<.01)
    for(const stop of ['Castellania','Old University','St Nicholas','No. 131'])
      assert.ok(stops.some(s=>s.title===stop),stop)
  }
  for(const s of stops)assert.ok(path.some(p=>p.d===s.d),s.title)
  for(const dir of [1,-1]){
    const player={...(dir>0?path[0]:path.at(-1))}
    const stride=guideSpeed(8)/120
    for(let i=0;i<=Math.ceil(length/stride);i++){
      const q=along(dir>0?i*stride:length-i*stride,path)
      assert.ok(allowed(q)&&!collision(q,obstacles),description(q))
      move(player,q.x-player.x,q.z-player.z,obstacles)
      assert.ok(dist(player,q)<.001,'Blocked at '+description(q))
    }
  }
  t.diagnostic(stops.length+' stages, '+length.toFixed(2)+' m on foot')
})
}

test('the steps meet Barriera Wharf without blocking the road or creating a ledge',()=>{
  const obstacles=districtColliders()
  const stair=[[372.2,281.35],[405.3,285.05],[422,286.92],[434.07,288.27],[440.26,295.53]]
  const road=[[409.86,292.18],[440.26,295.53],[561.59,306.77]]
  for(const points of [stair,road]){
    for(let j=1;j<points.length;j++){
      const [a,b]=points[j-1],[x,z]=points[j]
      const n=Math.ceil(Math.hypot(x-a,z-b)/.1)
      let y=ground(a,b)
      for(let k=1;k<=n;k++){
        const q={x:a+(x-a)*k/n,z:b+(z-b)*k/n}
        const h=ground(q.x,q.z)
        assert.ok(allowed(q)&&!collision(q,obstacles),description(q))
        assert.ok(Math.abs(h-y)<(points===stair?.063:.039),description(q))
        y=h
      }
    }
  }
  const [x,z]=stair[0],[u,v]=stair.at(-1)
  assert.ok(ground(x,z)-ground(u,v)>15)
  assert.ok(ground(422,279)-ground(422,286.92)>16)
})
