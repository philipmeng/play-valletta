import {grandTour} from './grandTour.js'
import {joinTour,tourLength,advanceTour,tourCard} from './tourGuide.js'
import {mapTools,installMap,detailIndex} from './mapControls.js'
import {installDetailChooser} from './detailChooser.js'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-ext-500.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-ext-400.css'
import '@fontsource/inter/latin-500.css'
import './style.css'
import {initRenderer,frameSalute} from './render.js'
import {atBatteryRail} from './gardens.js'
import {installPhotoDetail} from './photoDetail.js'
import {photoNote} from './photos.js'
import {findPath} from './navigation.js'
import {luciaPaulWalk, paulJohnWalk, paulMelitaWalk, batteryStepsWalk, melitaBatteryWalk, melitaDescentWalk, melitaPaulWalk, melitaRiseWalk, johnArcadesWalk, melitaWalk, zacharyWalk, johnSquareWalk, reginaWalk, friaryWalk, museumWalk, pilarWalk, germanWalk, pintoWalk, orthodoxWalk, tritonWalk, counterguardWalk, nelsonWalk, barrakkaLaneWalk, paolinaWalk, lvantWalk, mediterranWalk, ibjarWalk, shoreWalk, lascarisWalk, liesseWalk, boatsWalk, barbaraWalk, pixkerijaWalk, palaceCircuit,lowerRepublic,fortWalk,merchantsWalk,straitWalk,nicholasLoop,shopWalk,theatreWalk,christopherWalk,harbourWalk,vilhenaWalk,archbishopLoop,marsamxettWalk,bakeryLoop,eagleWalk,annaLoop,ursulaWalk,lucyWalk,johnWalk,fossaWalk,curtainLoop,evansWalk,francisWalk,paulWalk,nenuLoop,lowerUrsulaWalk,shrineLoop,josephWalk,examLoop,boatWalk,michaelWalk,bavariaWalk,stNicholasWalk,mintWalk,forniWalk,patrickWalk,carmelWalk,admiraltyWalk,falconeriaWalk,miceliWalk,ferryWalk,porticelloWalk,windmillWalk,spireWalk} from './circuit.js'
import {details,squareStops,buildingGroups,buildingView,locationAt,restorePoint} from './explore.js'
import {Jump,paces,nextPace,guideSpeed,walkSpeed} from './motion.js'
import {Soundscape} from './audio.js'
import {along,project,squarePath,squareExit,ground,stops,allowed,collision,move,length,dist,mix,clamp,angle} from './route.js'
import {$,installUI,drawMap,icon,panelHTML,pictures,keycap} from './interface.js'

const game=$('game'),loader=$('loader')
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('vlt1:'+key))??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem('vlt1:'+key,JSON.stringify(value));return true}catch{return false}}
const fade=(v,b,rate,dt)=>mix(v,b,1-Math.exp(-rate*dt))
const quickLink='<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>'
const cards=pictures.map((_,i)=>{
  const val=read('photo'+i,null)
  return typeof val==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(val)?val:null
})
const touch=matchMedia('(pointer:coarse)').matches

async function main(){
  const r=await initRenderer(game,pct=>{
    loader.querySelector('progress').value=pct
    const label=pct<21?'City Gate':pct<48?'Republic Street':pct<55?'The squares':pct<77?'The side streets':pct<83?'The waterfront':pct<86?'Upper Barrakka Gardens':pct<93?'Street photographs':'Preparing the view'
    loader.querySelector('small').textContent=label+' · '+Math.floor(pct)+'%'
  })
  const {camera,w}=r
  installUI()
  const panel=$('panel'),audio=new Soundscape(),keys=new Set()
  let sound=read('sound',true),still=read('still',matchMedia('(prefers-reduced-motion:reduce)').matches)
  let showMap=read('map',true),q=read('q',globalThis.playValletta?0:1)
  r.quality(q)
  let playing=false,auto=false,pace=1,t=0,bob=0,sway=0,step=0,look=null,stick=null
  let d=0,yaw=.024,pitch=.086,vx=0,vz=0,speed=0,lastArea=-1,freeUntil=0,timer=0,tipUntil=-1
  let nextMap=0,nextSave=0,photoIndex=-1,lastPhoto=null
  let watching=false,fireAt=0,returnAt=0,hasFired=false
  const saluteDuration=6.1,cameraAim=camera.position.clone()
  let xAxis=0,yAxis=0,aimZoom=1,zoom=1,saveD=clamp(Number(read('d',0))||0,0,length)
  const pos=along(0),jump=new Jump(w)
  const linkedView=new URLSearchParams(location.search).get('view')==='salute'
    ?{...stops.at(-1),view:along(length)}:buildingView(location.search)
  const walks=[
    {button:'mapCircuit',metres:708,key:'palace',start:20,route:palaceCircuit,name:'Palace circuit',arrival:'Palace circuit complete'},
    {button:'mapLower',metres:218,key:'lower-republic',start:23,route:lowerRepublic,name:'Lower Republic Street'},
    {button:'mapFort',metres:570,key:'fort-st-elmo',start:23,route:fortWalk,name:'Republic Street to Fort St Elmo'},
    {button:'mapMerchants',metres:857,key:'merchants',start:57,route:merchantsWalk,name:'Merchants Street to Sacra Infermeria'},
    {button:'mapStrait',metres:674,key:'strait',start:77,route:straitWalk,name:'Strait Street to St Nicholas'},
    {button:'mapNicholas',metres:334,key:'st-nicholas',start:38,route:nicholasLoop,name:'St Dominic and St Nicholas loop'},
    {button:'mapShops',metres:286,key:'shopfronts',start:118,route:shopWalk,name:'Hollywood to the Rosary shrine'},
    {button:'mapTheatre',metres:301,key:'old-theatre',start:23,route:theatreWalk,name:'Old Theatre Street to St Paul’s'},
    {button:'mapChristopher',metres:489,key:'st-christopher',start:23,route:christopherWalk,name:'St Christopher Street to the Archbishop’s Palace'},
    {button:'mapHarbour',metres:534,key:'lower-barrakka',start:23,route:harbourWalk,name:'St George’s Square to Lower Barrakka'},
    {button:'mapBishop',metres:808,key:'archbishop-loop',start:23,route:archbishopLoop,name:'Republic Street and St Ursula loop'},
    {button:'mapVilhena',metres:543,key:'vilhena',start:23,route:vilhenaWalk,name:'St George’s Square to Vilhena’s lion'},
    {button:'mapMarsamxett',metres:428,key:'marsamxett',start:23,route:marsamxettWalk,name:'St George’s Square to Marsamxett'},
    {button:'mapBakery',metres:470,key:'old-bakery',start:23,route:bakeryLoop,name:'Old Bakery Street loop'},
    {button:'mapEagle',metres:578,key:'eagle-street',start:23,route:eagleWalk,name:'St George’s Square to the Toy Museum via Eagle Street'},
    {button:'mapAnne',metres:498,key:'st-anne',start:38,route:annaLoop,name:'St Dominic Steps and St Anne loop'},
    {button:'mapUrsula',metres:177,key:'st-ursula',start:49,route:ursulaWalk,name:'St Ursula steps to Battery Street'},
    {button:'mapLucy',metres:998,key:'st-lucy',start:23,route:lucyWalk,name:'Republic Street to St Lucy’s Church'},
    {button:'mapJohn',metres:186,key:'st-john',start:252,route:johnWalk,name:'St John steps to St Lucia Street'},
    {button:'mapFossa',metres:666,key:'il-fossa',start:23,route:fossaWalk,name:'Republic Street to St Mary Magdalene'},
    {button:'mapCurtain',metres:253,key:'fountain-street',start:52,route:curtainLoop,name:'North Street and Fountain Street loop'},
    {button:'mapEvans',metres:680,key:'evans',start:23,route:evansWalk,name:'Republic Street to the Evans Building'},
    {button:'mapFrancis',metres:224,key:'old-hospital',start:122,route:francisWalk,name:'Old Hospital Street to St Paul Street'},
    {button:'mapPaul',metres:564,key:'st-paul',start:23,route:paulWalk,name:'Republic Street to St Paul Street'},
    {button:'mapNenu',metres:232,key:'nenu',start:71,route:nenuLoop,name:'Ta’ Nenu and Breakwater Bar loop'},
    {button:'mapLowerUrsula',metres:721,key:'lower-ursula',start:23,route:lowerUrsulaWalk,name:'Republic Street to lower St Ursula Street'},
    {button:'mapShrines',metres:225,key:'three-shrines',start:287,route:shrineLoop,name:'Three shrines loop'},
    {button:'mapJoseph',metres:666,key:'st-joseph',start:23,route:josephWalk,name:'Republic Street to St Joseph Street steps'},
    {button:'mapExam',metres:241,key:'exam-centre',start:117,route:examLoop,name:'St Elmo Square and Examination Centre loop'},
    {button:'mapBoat',metres:524,key:'boat-street',start:23,route:boatWalk,name:'St Dominic Steps to Boat Street'},
    {button:'mapMichael',metres:692,key:'st-michael',start:23,route:michaelWalk,name:'St Charles Steps and the St Michael arch'},
    {button:'mapBavaria',metres:169,key:'bavaria',start:336,route:bavariaWalk,name:'Gunpost to Auberge de Bavière'},
    {button:'mapStNicholas',metres:344,key:'palace-shops',start:23,route:stNicholasWalk,name:'Palace to Hollywood and St Nicholas Street'},
    {button:'mapMint',metres:492,key:'old-mint',start:23,route:mintWalk,name:'Old Mint Street and Independence Square'},
    {button:'mapForni',metres:596,key:'forni',start:23,route:forniWalk,name:'Old Bakery Street to Bull Street and the Toy Museum'},
    {button:'mapCarmel',metres:364,key:'carmel',start:374,route:carmelWalk,name:'Guzé, Old Mint and Carmel Street'},
    {button:'mapPatrick',metres:393,key:'st-patrick',start:23,route:patrickWalk,name:'Rubino, Legligin and the St Patrick arch'},
    {button:'mapMiceli',metres:122,key:'west-street',start:420,route:miceliWalk,name:'West Street to Miceli Store'},
    {button:'mapAdmiralty',metres:238,key:'admiralty',start:400,route:admiraltyWalk,name:'Admiralty House, South Street and the blue galleries'},
    {button:'mapFalconeria',metres:332,key:'falconeria',start:403,route:falconeriaWalk,name:'The Osborne, Falconeria and St Mark Street'},
    {button:'mapWindmill',metres:305,key:'windmill',start:425,route:windmillWalk,name:'Windmill Street to the lower battery'},
    {button:'mapSpire',metres:110,key:'under-the-spire',start:422,route:spireWalk,name:'The blue galleries below St Paul’s spire'},
    {button:'mapPorticello',metres:69,key:'porticello',start:428,route:porticelloWalk,name:'Through the old Marine Police Station vault'},
    {button:'mapLanding',metres:171,key:'sliema-ferry',start:415,route:ferryWalk,name:'St Mark Street to the Sliema ferry'},
    {button:'mapLascaris',metres:161,key:'lascaris',start:436,route:lascarisWalk,name:'Lascaris Wharf to Our Lady of Liesse'},
    {button:'mapLiesse',metres:213,key:'liesse',start:440,route:liesseWalk,name:'Liesse Hill and the Nix Mangiari steps'},
    {button:'mapBoats',metres:170,key:'barriera',start:445,route:boatsWalk,name:'The water taxis and Barriera Stores'},
    {button:'mapBarbara',metres:142,key:'st-barbara',start:51,route:barbaraWalk,name:'The balconies of St Barbara Bastion'},
    {button:'mapPixkerija',metres:230,key:'pixkerija',start:447,route:pixkerijaWalk,name:'Barriera Wharf to the old fish market'},
    {button:'mapPaolina',metres:174,key:'paolina',start:687,route:paolinaWalk,name:'St Paul Street and the market hotels'},
    {button:'mapLvant',metres:124,key:'lvant',start:460,route:lvantWalk,name:'Old Theatre Street down to East Street'},
    {button:'mapMediterran',metres:149,key:'mediterran',start:463,route:mediterranWalk,name:'The Old Prison flats to Wells Street'},
    {button:'mapIbjar',metres:125,key:'ibjar',start:473,route:ibjarWalk,name:'St Nicholas Street to L-Arċipierku'},
    {button:'mapShore',metres:171,key:'infirmary-shore',start:469,route:shoreWalk,name:'Fort St Elmo to the shore steps'},
    {button:'mapFriary',metres:41,key:'friary',start:513,route:friaryWalk,name:'St Barbara’s to Melita Street'},
    {button:'mapMuseum',metres:106,key:'museum',start:520,route:museumWalk,name:'The museum to St John Street'},
    {button:'mapLuciaPaul',metres:61,key:'lucia-paul',start:698,route:luciaPaulWalk,name:'St Lucia Street from Merchants to St Paul'},
    {button:'mapPaulJohn',metres:96,key:'paul-john',start:662,route:paulJohnWalk,name:'St Paul Street from St John to St Lucia'},
    {button:'mapPaulMelita',metres:101,key:'paul-melita',start:638,route:paulMelitaWalk,name:'St Paul Street from Melita to St John'},
    {button:'mapMelitaBattery',metres:71,key:'melita-battery',start:244,route:melitaBatteryWalk,name:'Casa Asti to the Lascaris steps'},
    {button:'mapBatterySteps',metres:55,key:'battery-steps',start:627,route:batteryStepsWalk,name:'Up the Battery steps to Melita'},
    {button:'mapMelitaDescent',metres:61,key:'melita-ursula',start:600,route:melitaDescentWalk,name:'Melita Street down to St Ursula'},
    {button:'mapMelitaPaul',metres:95,key:'melita-paul',start:60,route:melitaPaulWalk,name:'St James to St Paul Street'},
    {button:'mapMelitaRise',metres:64,key:'melita-rise',start:80,route:melitaRiseWalk,name:'Melita Street from Strait to Republic'},
    {button:'mapJohnArcades',metres:104,key:'john-arcades',start:530,route:johnArcadesWalk,name:'St John Street to Merchants Street'},
    {button:'mapMelita',metres:116,key:'melita',start:519,route:melitaWalk,name:'Melita Street to St James'},
    {button:'mapZachary',metres:191,key:'zachary',start:8,route:zacharyWalk,name:'St Zachary Street to the cathedral'},
    {button:'mapJohnSquare',metres:102,key:'john-square',start:534,route:johnSquareWalk,name:'St John’s Square and the lion fountain'},
    {button:'mapRegina',metres:62,key:'kingsway',start:541,route:reginaWalk,name:'Kingsway arcade to Republic Square'},
    {button:'mapPilar',metres:149,key:'pilar',start:496,route:pilarWalk,name:'West Street to Marsamxett'},
    {button:'mapGerman',metres:407,key:'german-curtain',start:499,route:germanWalk,name:'Boat Street below the ramparts'},
    {button:'mapPinto',metres:98,key:'pinto',start:504,route:pintoWalk,name:'Lower St Elmo and the Pinto Stores'},
    {button:'mapOrthodox',metres:39,key:'greek-george',start:508,route:orthodoxWalk,name:'The Greek church to St Dominic Street'},
    {button:'mapTriton',metres:221,key:'triton',start:475,route:tritonWalk,name:'Triton Fountain and City Gate'},
    {button:'mapNelson',metres:181,key:'nelson',start:475,route:nelsonWalk,name:'Triton Square to the bus stands'},
    {button:'mapCounterguard',metres:171,key:'counterguard',start:481,route:counterguardWalk,name:'The St James Counterguard passages'},
    {button:'mapBarrakkaLane',metres:81,key:'barrakka-lane',start:490,route:barrakkaLaneWalk,name:'Battery Street to the Lascaris steps'}
  ]
  const walkKey=new URLSearchParams(location.search).get('walk')
  const linkedWalk=!linkedView&&walks.find(s=>s.key===walkKey)
  const linkedTour=!linkedView&&['grand-tour','barrakka'].includes(walkKey)
  const streetPlace=()=>locationAt({x:pos.x,z:pos.z,under:pos.under,yaw})
  function showWorks(on){
    w.siteWorks.set(on)
    r.renderer.shadowMap.needsUpdate=true
  }
  if(linkedView&&new URLSearchParams(location.search).get('works')==='2026')showWorks(true)
  const tap=(id,fn)=>$(id).onclick=fn
  function notice(msg,duration=2400){
    clearTimeout(timer);$('notice').textContent=msg;$('notice').classList.add('show')
    timer=setTimeout(()=>$('notice').classList.remove('show'),duration)
  }
  const title=(id,msg)=>{$(id).title=msg;$(id).setAttribute('aria-label',msg)}
  function setSound(){
    title('audio',sound?'Mute sound':'Enable sound')
    $('audio').innerHTML=icon(sound?'sound':'mute');$('audio').setAttribute('aria-pressed',sound)
  }
  function syncSound(){audio.pause(document.hidden||panel.open)}
  setSound()
  tap('audio',()=>{sound=!sound;setSound();audio.setEnabled(sound);write('sound',sound)})
  $('full').hidden=!document.fullscreenEnabled
  tap('full',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notice('Full screen is unavailable in this browser.')}})
  document.addEventListener('fullscreenchange',()=>{$('full').innerHTML=icon(document.fullscreenElement?'shrink':'expand');title('full',document.fullscreenElement?'Exit full screen':'Full screen')})
  function controlsReset(){
    keys.clear();look=stick=null;vx=vz=speed=xAxis=yAxis=0
    $('stick').classList.remove('held');$('stick').firstElementChild.style.transform=''
    game.classList.remove('held')
  }
  function present(name,html){
    controlsReset()
    $('page').innerHTML=panelHTML(name,html)
    if(!panel.open)panel.showModal()
    $('close').focus({preventScroll:true});panel.scrollTop=0
    tap('close',()=>panel.close());syncSound()
  }
  panel.onclose=()=>{syncSound();nextMap=0;if(!panel.open)$('page').replaceChildren()}
  panel.addEventListener('click',e=>{if(e.target===panel)panel.close()})
  // The same lightweight form also works by itself on phones without WebGL.
  // It loads only on request. The native dialog pauses the walk and sound.
  function feedback(){
    if(location.protocol==='file:'){
      window.open('https://playvalletta.com/feedback','_blank','noopener')
      return
    }
    present('Send feedback','<iframe id="feedbackForm" title="Feedback for Philip Meng" src="./feedback.html"></iframe><p id="feedbackLoading" role="status">Opening the form…</p>')
    const frame=$('feedbackForm')
    const loading=$('feedbackLoading')
    const fallback=setTimeout(()=>{
      loading.innerHTML='<a href="https://playvalletta.com/feedback" target="_blank" rel="noopener">Open feedback in a new tab</a>'
    },6500)
    function resize(){
      const content=frame.contentDocument?.querySelector('main')
      if(!content)return
      clearTimeout(fallback)
      loading.hidden=true
      frame.style.height=Math.ceil(content.getBoundingClientRect().height+8)+'px'
    }
    function receive(event){
      if(event.origin!==location.origin||event.source!==frame.contentWindow)return
      if(event.data?.feedback==='close')panel.close()
      if(event.data?.feedback==='resize'||event.data?.feedback==='sent')resize()
    }
    frame.addEventListener('load',resize)
    addEventListener('message',receive)
    panel.addEventListener('close',()=>{
      clearTimeout(fallback)
      removeEventListener('message',receive)
    },{once:true})
  }
  tap('feedback',feedback)
  // Auto travel is always opt-in. A map excursion stops at the selected
  // street, while joining a tour walks to its nearest point before continuing.
  let access=null,travel=0,joining=0,destination=null,itinerary=null
  const aims={
    'HSBC corner':[610.51,-5.85,3.26],
    'Have A Look 2':[621.36,-5.69,2.74],
    'Da Pablo':[625.58,3.88,2.501],
    'Casino Maltese':[507.72,-31.47,4.3],
    'STR·EAT':[507.48,-45.42,2.982],
    'Strait Street crossing':[511.52,-73.3,2.9],
    'Taproom':[508,-80.69,2.137],
    'Pastaus':[514.55,-91.72,2.931],
    'Old Bakery Street':[512.87,-114.6,5.427],
    'Ta’ Lonza':[508.13,-121.67,2.441],
    'Teatru Manoel':[512.21,-135.67,4.865],
    'Morels':[507.81,-142.64,2.727],
    'Zero Sei':[507.2,-154.28,2.38],
    'St Elias':[505.71,-174.46,4.313],
    'Risette':[505.67,-186.16,2.512],
    'Carmelite oratory':[510.63,-210.2,3.52],
    'West Street':[542,-225.75,4.75],
    'St Paul’s Pro-Cathedral':[557.02,-247.49,8.472],
    'Ferreria doors':[139.34,-54.13,3.38],
    'South Street':[172.45,-61.24,2.73],
    'Trabuxu Wine Bar':[172.45,-61.26,2.357],
    'Ortygia':[197.78,-62.14,2.53],
    'Melita Street':[235.91,-62.68,3.939],
    'The paired galleries':[263.75,-57,5.706],
    'The carved scrolls':[292.18,-57.63,7.01],
    'The Vintage Collection':[307.1,-64.87,2.497],
    'Yard 32':[364.02,-63.35,2.441],
    'The court arcade':[385.62,-56.39,4.11],
    'The Little Cucina':[398.79,-63.61,2.364],
    'Palazzo Preca':[437.15,-62.06,2.386],
    'The timber bridge':[480.54,-60.83,5.43],
    'Tico-Tico':[534.27,-63.84,2.95],
    'The Splendid':[593.3,-58.31,4.07],
    'The glass lanterns':[638.41,-61.66,4.197],
    'The Gut':[710.31,-65.48,2.17],
    'St Dominic crossing':[760.72,-65.7,3.812],
    'Borg Bakery':[789.8,-61.74,1.979],
    'National Library':[490,45,9],'Main Guard':[556,-35,5.64],
    'Grandmaster’s Palace':[569,4,5.77],'Sette Giugno':[590,-17,3.5],
    'Valletta Food Market':[536,124,6.16],'Republic Square':[489,41,10],
    'The Cake Box':[604.955,4.447,3.21],
    'La Borsa':[637.65,3.43,5.4],'Ministry for Tourism':[640.8,-5.49,5.69],
    'Palazzo Spinola':[664.83,2.97,6.4],'Casa Gaspe':[664.02,-5.3,5.65],
    'Messina Palace':[684.61,2.12,6.47],'Atilem Coffee & Wine':[693.62,2.17,2.79],'St Catherine’s Monastery':[702.65,-5.91,4.13],
    'St Catherine’s Church':[713.97,-5.79,6.2],'Casa Rocca Piccola':[722.43,2.02,4.95],
    'Toy Museum':[731.77,-5.74,3.93],'St Dominic Street':[762.26,-6.4,5.68],
    'The silverwork corner':[748.53,1.73,4.88],'Painted galleries':[760.46,1.27,4.88],
    'R. Grech Jewellers':[702.47,2.17,2.86],
    'The Silversmith’s Shop':[771.15,-6.23,2.614],
    'St Elmo’s Fire':[776.97,1.56,2.738],'Ġugar':[786.019,1.54,2.283],
    'White Bridge':[793.997,1.169,2.583],
    'Hollywood':[806.19,.84,2.51],'The white galleries':[809.67,.658,6.312],
    'Useful Bazaar':[813.06,.96,2.901],'PickQuick':[828.978,1.04,2.794],
    'Ħamrun Bar plaque':[844.253,1.00,2.74],'Qadim':[849.72,4.042,2.586],
    'The corner niche':[856.655,-.346,4.805],
    'The Vincent':[858.14,50.08,3.235],'The green gallery':[857.32,50.691,8.964],
    'Former Central Store':[858.679,-7.92,3.413],'Drying rails at 197':[873.19,-7.48,5.071],
    'The crimson gallery':[900.74,-7.962,4.264],'Green corner galleries':[913.739,-7.917,6.564],
    'The limestone balustrades':[936.711,1.509,4.792],'Valletta FC flags':[936.967,.813,4.023],
    'The white balcony':[948.87,8.241,4.264],'The teal door':[949.656,23.903,1.661],
    'Madonna of the Rosary':[947.842,38.19,3.202],
    'Noni':[829.27,-7.64,2.59],'The outer gate':[1046.21,41.31,3.82],
    'Fort St Elmo':[1069.52,39.89,3.21],
    'Auberge d’Italie':[215,106,5.3],'Palazzo Parisio':[223.64,117.96,6.38],
    'St James':[255,107.24,6.14],'The telephone box':[273.8,107,4.23],
    'Castellania':[302.33,113.87,6.55],'St John’s Square':[355,115,5.016],
    'Russian Cultural Centre':[407.5,114.3,2.74],'St Lucia Street':[425.35,114,6.88],
    'The green galleries':[440.57,104.32,5.53],'Coppini':[505,114.6,4.39],
    'The covered market':[536,124,6.16],'Jesuits’ Church':[625.91,112.2,8.66],
    'Old University':[645.7,111.5,6.11],'St Dominic’s Basilica':[762,99.6,6.573],
    'St Nicholas':[814,109.51,5.21],'No. 131':[850.21,99.8,3.11],
    'Sacra Infermeria':[941,175.6,6.32]}
  let tour=null,tourResume=null,shortWalk=false
  const remaining=()=>access?access.at(-1).d-travel:0
  const line=()=>access?[pos,...access.filter(p=>p.d>travel)]:null
  function guide(on,path=null){
    const near=project(pos)
    if(on&&collision(pos,w.colliders)){notice('Step down to start the guide.');return}
    if(on&&!path&&near.d>=length-.2&&near.gap<.25){openMap();return}
    if(!on&&tour)tourResume=tour.at-tour.offset
    tour=null
    $('tourCard').hidden=true
    access=null;destination=null;travel=0;itinerary=null
    if(on){
      if(path){
        access=path;destination=locationAt(path.at(-1)).title
      }else{
        joining=near.d
        // Preserve the curved walk around the Castille fountain only from
        // its actual viewpoint. An arbitrary start gets its own safe path.
        if(dist(pos,squarePath[0])<.005){
          access=squarePath;joining=squareExit
        }else if(near.gap>.001){
          access=findPath(pos,near,w.colliders)
          if(!access){notice('No clear approach here. Try a nearby street.');return}
        }
        if(!access||access.length<2){access=null;d=joining}
      }
      vx=vz=0;freeUntil=0;tipUntil=0;aimZoom=1
    }
    auto=on;nextMap=0
    $('auto').innerHTML=icon(on?'pause':'play')+'<span>'+(on?(destination?'Stop':'Pause'):'Guided walk')+'</span>'
    title('auto',on?(destination?'Stop walking (G)':'Pause guided walk (G)'):'Start guided walk (G)')
    if(!on&&tourResume!=null){
      $('auto').innerHTML=icon('play')+'<span>Resume tour</span>'
      title('auto','Resume guided walk (G)')
    }

  }
  function begin(target){
    if(panel.open)panel.close()
    if(!playing){playing=true;$('intro').hidden=true;$('hud').hidden=false
      document.body.classList.add('playing')
      if(linkedWalk||linkedTour||(linkedView&&target===linkedView)){
        // A direct view loads before the browser grants audio playback.
        const enable=()=>{
          removeEventListener('pointerdown',enable)
          removeEventListener('keydown',enable)
          audio.setEnabled(sound)
        }
        addEventListener('pointerdown',enable)
        addEventListener('keydown',enable)
      }else audio.setEnabled(sound)
      tipUntil=t+7
    }
    tour=null;tourResume=null;shortWalk=false
    controlsReset();guide(false);jump.reset();$('jump').classList.remove('airborne')
    if(target){
      d=target.d;Object.assign(pos,{under:false},target.view??along(d));yaw=target.yaw;pitch=target.pitch;tipUntil=0
    }
    bob=sway=step=0;aimZoom=zoom=1;freeUntil=t+1
    nextSave=nextMap=0;lastArea=-1;refreshHUD()
  }
  const saved=restorePoint(read('position',null),w.colliders)
  function save(){
    if(!playing||collision(pos,w.colliders))return
    // Opening a comparison alone should leave Resume at the last walk.
    if(linkedView&&dist(pos,linkedView.view)<.01)return
    write('position',{x:pos.x,z:pos.z,yaw,pitch,under:!!pos.under,tour:tour?tour.at-tour.offset:tourResume})
    write('d',d)
  }
  function resume(){
    if(saved){
      begin(saved)
      const at=read('position',null)?.tour
      if(Number.isFinite(at)&&at>=0&&at<tourLength&&dist(pos,along(at,grandTour.path))<.8){
        tourResume=at;guide(false)
      }
      return
    }
    const a=along(saveD),b=along(saveD+6)
    begin(saveD>length-6?stops.at(-1):{d:saveD,yaw:Math.atan2(b.z-a.z,b.x-a.x),pitch:.05})
  }
  $('resume').hidden=saved?dist(saved.view,along(0))<.01&&Math.abs(angle(saved.yaw-.024))<.05:saveD<6
  tap('resume',resume);tap('enter',()=>begin())
  function cityGuide(){
    if(collision(pos,w.colliders)){notice('Step down to start the guide.');return}
    const walk=joinTour(pos,w.colliders,tourResume)
    if(!walk){openTour();return}
    guide(true,walk.points)
    tour=walk
    travel=walk.at
    itinerary=walk.stages
    destination='Upper Barrakka Gardens · Grand Harbour'
    $('auto').innerHTML=icon('pause')+'<span>Pause</span>'
    title('auto','Pause guided walk (G)')
    refreshHUD()
  }
  function startTour(at=0){
    const view=along(at,grandTour.path)
    const f=along(Math.min(tourLength,at+4),grandTour.path)
    begin({view,d:project(view).d,yaw:Math.atan2(f.z-view.z,f.x-view.x),pitch:.07})
    tourResume=at
    cityGuide()
  }
  function toggleGuide(){
    if(auto)guide(false)
    else if(shortWalk)guide(true)
    else cityGuide()
  }
  function startShort(){
    begin(stops[0]);shortWalk=true;guide(true)
    notice('Short walk · City Gate to Upper Barrakka')
  }
  function openTour(){
    const rows=grandTour.stops.map((s,i)=>
      '<button class="tourStop" id="leg'+i+'"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+s.title+'</span><small>'+Math.round(s.d)+' m</small></button>').join('')
    const minutes=Math.round(tourLength/(guideSpeed(pace)*60)+grandTour.stops.length*3/60)
    present('Guided walk','<div class="tourList"><p>City Gate to Grand Harbour · '+(tourLength/1000).toFixed(2)+' km · about '+minutes+' min at '+pace+'×</p><p>Select a stop to start there. Move freely to leave the tour.</p>'+rows+'</div>')
    grandTour.stops.forEach((s,i)=>tap('leg'+i,()=>startTour(Math.max(0,s.d-10))))
  }
  tap('tourCard',openTour)
  tap('guide',()=>startTour())
  function startWalk(walk){
    const tour=walk.route(w.colliders)
    if(!tour){notice('The circuit is unavailable. Choose a street on the map.');return}
    begin(details[walk.start])
    guide(true,tour.path)
    itinerary=tour.stops
    // Kingsway and the Palace circuit both end in Republic Square.
    // A completion message belongs to its walk, not to the last location.
    destination=walk.arrival??itinerary.at(-1).title
    notice(walk.name+' · Move at any time to explore freely',3600)
  }
  tap('circuit',()=>startWalk(walks[0]))
  tap('lower',()=>startWalk(walks[2]))
  tap('auto',toggleGuide)
  function selectPace(value){
    pace=value
    $('pace').textContent=pace+'×'
    $('pace').setAttribute('aria-label','Change speed, currently '+pace+'×')
    if(document.body.classList.contains('clean'))notice('Speed · '+pace+'×',900)
  }
  tap('pace',()=>selectPace(nextPace(pace)))
  function takeOff(){
    if(!jump.launch(pos))return
    $('jump').classList.add('airborne')
    tipUntil=0
  }
  tap('jump',takeOff)
  tap('place',()=>{
    const s=streetPlace()
    if(!s.note){openMap();return}
    const album=s.photo?[s.photo,...s.related]:[]
    const nav=album.length>1?'<div class="photoNav"><button id="earlier" aria-label="Previous photograph">‹</button><span id="photoCount" aria-live="polite">1 / '+album.length+'</span><button id="later" aria-label="Next photograph">›</button></div>':''
    const links=[[s.reference,s.referenceName],[s.extraReference,s.extraReferenceName]]
      .filter(([href])=>href)
      .map(([href,label])=>'<a target="_blank" rel="noopener noreferrer" href="'+href+'">'+label+' ↗</a>')
    const reference=links.length?'<nav class="streetRefs" aria-label="Additional street references">'+links.join('')+'</nav>':''
    const context=s.context?'<p class="streetContext">'+s.context+'</p>':''
    const image='<div>'+context+'<div id="comparison">'+(s.photo?photoNote(null,s.photo):photoNote(s.index))+'</div>'+nav+reference+'</div>'
    const closer=s.close?'<button class="nearView" id="closer">'+icon('walk')+'Closer look</button>':''
    const works=s.slug==='zampa'?'<button class="nearView" id="compareWorks">'+(w.siteWorks.group.visible?'See the 2017 shops':'See the May 2026 works')+'</button>':''
    present(s.title,'<div class="onSiteGrid">'+image+'<div class="inner"><p class="sub">'+s.mt+'</p><p class="story">'+s.note+'</p><div class="viewChoice"><button class="primary" id="see">'+icon('focus')+'View in 3D</button>'+closer+works+'</div></div></div>')
    installPhotoDetail($('comparison'),s.slug,s.photo?.key)
    if(works)tap('compareWorks',()=>{
      const on=!w.siteWorks.group.visible
      showWorks(on)
      // Stay at the same sightline unless the new screen occupies it.
      begin(collision(pos,w.colliders)?s:{view:{...pos},yaw,pitch,d})
      notice(on?'Republic Street · 8 May 2026':'Republic Street · 6 October 2017')
    })
    if(closer)tap('closer',()=>begin(s.close))
    if(nav){
      let n=0
      const change=step=>{
        n=(n+step+album.length)%album.length
        $('comparison').innerHTML=photoNote(null,album[n])
        installPhotoDetail($('comparison'),s.slug,album[n].key)
        $('photoCount').textContent=(n+1)+' / '+album.length
      }
      tap('earlier',()=>change(-1));tap('later',()=>change(1))
    }
    tap('see',()=>begin(s))
  })
  function openMap(){
    const now=playing?(locationAt(pos).index??-1):-1
    const list=stops.map((s,i)=>'<button class="stop '+(now===i?'here':'')+'" id="stop'+i+'"><i>'+(i+1)+'</i><span>'+s.title+'<small>'+s.mt+'</small></span><em>'+Math.round(s.d)+' m</em></button>').join('')
    const squares=squareStops.map((id,i)=>{
      const s=details[id]
      return '<button class="stop square" id="square'+i+'"><i>'+String.fromCharCode(65+i)+'</i><span>'+s.title+'<small>'+s.mt+'</small></span>'+icon('focus')+'</button>'
    }).join('')
    // Use one list for the map, route links and handlers. Keep the
    // two original routes at the bottom, beside their landmark list.
    const walkButtons=walks.slice().reverse().map(({button,name,metres})=>
      '<button id="'+button+'">'+icon('walk')+name+' · '+metres+' m</button>').join('')
    present('City map','<div class="mapgrid"><div>'+mapTools+'<div class="credits">'+quickLink+' · ODbL</div></div><div><p class="map-instruction" id="mapFeedback" role="status">Select a street to walk there, or choose a marker to jump to a viewpoint.</p><div class="viewTabs"><button id="landmarkTab" aria-pressed="true">Landmarks</button><button id="detailTab" aria-pressed="false">Street details</button></div><div id="landmarkList"><button id="mapTour">'+icon('walk')+'Guided walk · '+grandTour.stops.length+' stops · '+(tourLength/1000).toFixed(2)+' km</button><button id="mapShort">'+icon('walk')+'Short walk to Upper Barrakka · 473 m</button>'+walkButtons+'<div class="stops">'+squares+'<h3>City Gate to Upper Barrakka</h3>'+list+'</div><p class="credits">Distances follow the short walk from City Gate.</p></div><div id="detailList" hidden><div class="mapSearch"><input id="shopName" type="search" placeholder="Find a building, shop or number" aria-label="Find a building, shop or number" autocomplete="off" aria-controls="detailMatches"><span id="detailCount" role="status"></span></div><div id="detailMatches"></div></div></div></div>')
    installMap(pos,yaw,now,auto&&!destination,line(),walkTo,m=>begin(m.target??stops[m.i]))
    tap('mapTour',openTour);tap('mapShort',startShort)
    for(const walk of walks)tap(walk.button,()=>startWalk(walk))
    squareStops.forEach((id,i)=>tap('square'+i,()=>begin(details[id])))
    stops.forEach((s,i)=>tap('stop'+i,()=>begin(s)))
    let loadedDetails=false
    function switchViews(show){
      if(show&&!loadedDetails){
        const clear=installDetailChooser({
          matches:$('detailMatches'),input:$('shopName'),count:$('detailCount'),
          groups:buildingGroups,details,search:detailIndex(buildingGroups,details),
          visit:begin,focus:icon('focus'),materials:w.mats,web:globalThis.playValletta
        })
        panel.addEventListener('close',clear,{once:true})
        loadedDetails=true
      }
      $('landmarkList').hidden=show;$('detailList').hidden=!show
      $('landmarkTab').setAttribute('aria-pressed',String(!show))
      $('detailTab').setAttribute('aria-pressed',String(show))
      $('mapFeedback').textContent=show?'Choose a photo to visit its 3D viewpoint. Select the place name to compare the original photograph.':'Select a street to walk there, or choose a marker to jump to a viewpoint.'
    }
    tap('landmarkTab',()=>switchViews(false));tap('detailTab',()=>switchViews(true))
    function walkTo(goal){
      // Allow a few pixels of imprecision on touchscreens, but never accept
      // an inaccessible courtyard or put the player inside a building.
      let target=null
      for(let radius=0;radius<=5&&!target;radius+=.5){
        for(let i=0;i<(radius?18:1);i++){
          const q={x:goal.x+radius*Math.cos(i*Math.PI/9),z:goal.z+radius*Math.sin(i*Math.PI/9)}
          if(allowed(q)&&!collision(q,w.colliders)){target=q;break}
        }
      }
      const path=target&&findPath(pos,target,w.colliders)
      if(!path){$('mapFeedback').textContent='Choose an open street in Valletta.';return}
      if(path.length<2){$('mapFeedback').textContent='You’re already here.';return}
      begin();guide(true,path)
    }
  }
  tap('mini',openMap);tap('plan',openMap)
  function help(){
    const items=[['W A S D','Walk and sidestep'],['↑ ↓','Walk forward or back'],['← →','Turn left or right'],['R F','Look up or down'],['Shift','Run'],['Space','Jump'],['G','Start or pause the guide'],['1 2 4 8','Choose walking speed'],['M','City map and viewpoints'],['C J','Take a photo or open journal'],['H','Hide or show the controls'],['Esc','Close this panel or pause']]
    const rows=items.map(([k,msg])=>'<div><span>'+msg+'</span><div>'+k.split(' ').map(keycap).join(' ')+'</div></div>').join('')
    present('Walking guide','<div class="inner"><p class="explain">Drag the scene to look around. Scroll to zoom. Use Space or the up-arrow button to jump. The speed button cycles from 1× to 8× for both manual and guided travel. On touchscreens, use the thumbstick to walk. Roam freely on the streets, in the arcades and across the squares. Select a street on the map to walk there. Guided walk explores both Barrakka gardens, St John’s, the palace and Fort St Elmo. Tap the tour caption to choose a stop. G pauses or rejoins the tour. The 473 m short walk is on the map. Palace circuit starts in Republic Square and loops past the palace and food market. Lower Republic Street goes downhill from St George’s Square to St Dominic Street. Open City map to continue to Fort St Elmo, follow Old Theatre Street to St Paul’s or take St Christopher Street in either direction. The St Michael walk passes the old workshops on its way to Marsamxett. To get to Boat Street, take St Dominic Steps through the sally port beneath St Sebastian Street. The south walk on St Christopher Street crosses Merchants Street and descends to Lower Barrakka Gardens. Any movement key or the thumbstick returns control to you.</p><div class="keys">'+rows+'</div><div class="settings"><label>Render detail<select id="detail"><option value="0">Auto</option><option value="1">High</option><option value="0.78">Balanced</option><option value="0.58">Light</option></select></label><label>Steady camera<input id="steady" type="checkbox"></label><label>Show minimap<input type="checkbox" id="showmap"></label></div><p class="explain">Select a landmark name for a dated street photograph. Elsewhere, the street name opens the map. Look for three views in your photo journal. Your pictures and progress stay in this browser.</p><div class="credits">A 3D reconstruction using street photography of Valletta. Building dimensions and grades are estimates. Some shop displays and architectural details come from other locations in Valletta. See the full photographic credits and licences in Sources and data. '+quickLink+' · ODbL. Elevations adapted from Malta Planning Authority, 2018, CC BY 4.0. Materials by Poly Haven, CC0. <a href="'+(globalThis.vallettaCredits ?? './sources.txt')+'" target="_blank" rel="noopener">Sources and data</a></div></div>')
    $('page').querySelector('.inner').insertAdjacentHTML('afterbegin','<button class="text" id="feedbackHelp">'+icon('feedback')+'Send feedback</button>')
    tap('feedbackHelp',feedback)
    $('detail').value=String(q);$('detail').onchange=()=>{q=Number($('detail').value);write('q',q);r.quality(q)}
    $('steady').checked=still;$('steady').onchange=()=>{still=$('steady').checked;write('still',still)}
    $('showmap').checked=showMap;$('showmap').onchange=()=>{showMap=$('showmap').checked;write('map',showMap);$('nav').hidden=!showMap}
  }
  tap('help',help)
  function matchFrame(){
    // Restrict each composition to clear views, including the narrow gap between the wings.
    if(pos.x<24&&Math.abs(pos.z)<5&&Math.abs(angle(yaw-Math.atan2(.79-pos.z,36-pos.x)))<.27/zoom&&Math.abs(pitch-.12)<.3/zoom)return 0
    const target=Math.atan2(32-pos.z,88.5-pos.x)
    if(pos.x>82&&pos.x<95&&pos.z<14&&pos.z>-4&&Math.abs(angle(yaw-target))<.21/zoom&&Math.abs(pitch-.17)<.23/zoom){
      const cross=pos.x+(88.5-pos.x)*(16.6-pos.z)/(32-pos.z)
      if(cross>84.3&&cross<92.7)return 1
    }
    if(d>462&&dist(pos,along(length))<10&&Math.abs(angle(yaw-1.18))<.4/zoom&&Math.abs(pitch+.14)<.32/zoom)return 2
    return -1
  }
  const count=()=>cards.filter(Boolean).length
  function openBook(){
    const html=pictures.map((s,i)=>'<article><div class="photo">'+(cards[i]?'<img alt="'+s.title+'" src="'+cards[i]+'">':icon('camera'))+'</div><div><h3>'+(cards[i]?icon('check'):'')+s.title+'</h3><p>'+s.clue+'</p><button class="text" id="line'+i+'">'+icon('focus')+'Frame view</button>'+(cards[i]?'<a class="text" href="'+cards[i]+'" download="Valletta-'+(i+1)+'.jpg">'+icon('save')+'Save</a>':'')+'</div></article>').join('')
    present('Photo journal','<div class="inner"><div class="sub">Three frames before noon · '+count()+' of 3</div><p class="explain">'+(count()===3?'Your collection is complete. Save each photograph or revisit a view to retake it.':'Find the three views, then press the camera button when it lights up. You can also use Frame view to line up a shot.')+'</p>'+html+(lastPhoto?'<a href="'+lastPhoto+'" class="primary" download="Valletta.jpg">'+icon('save')+'Save latest photo</a>':'')+'</div>')
    pictures.forEach((s,i)=>tap('line'+i,()=>{begin(s);notice('Press the camera button to take the photo.')}))
  }
  tap('journal',openBook)
  function shoot(){
    const i=matchFrame()
    const c=document.createElement('canvas'),sc=Math.min(1,1680/Math.max(game.width,game.height))
    c.width=Math.round(game.width*sc);c.height=Math.round(game.height*sc)
    r.draw(t,0);c.getContext('2d').drawImage(game,0,0,c.width,c.height)
    lastPhoto=c.toDataURL('image/jpeg',.9)
    if(!still)$('flash').animate([{opacity:.68},{opacity:0}],{duration:260})
    audio.shutter()
    if(i>=0){
      cards[i]=lastPhoto
      const stored=write('photo'+i,lastPhoto)
      notice(pictures[i].title+' · '+count()+'/3'+(stored?' in your journal':' · Save before leaving'),3300)
    }else notice('Photo taken · Open the journal to save it',3000)
    photoIndex=-1;nextMap=0;tipUntil=0
  }
  tap('shot',shoot)
  function leaveSalute(){
    watching=false;fireAt=0;nextMap=0
    $('ui').classList.remove('watching')
    $('notice').classList.remove('show')
    refreshHUD()
  }
  function salute(){
    if(watching){leaveSalute();return}
    if(!atBatteryRail(pos))return
    // The player's saved pose stays on the walk, even when the closest bay
    // is behind an arcade pier. Start each replay with a clear view.
    guide(false);controlsReset();tipUntil=0
    watching=true;fireAt=t+1.15;returnAt=fireAt+saluteDuration
    r.salute(null)
    $('ui').classList.add('watching')
    $('salute').innerHTML=icon('close')
    title('salute','Back to the walk (Esc)')
    notice('Noon at the Saluting Battery',1000)
  }
  tap('salute',salute)
  function refreshHUD(){
    const place=streetPlace()
    if(place!==lastArea){
      lastArea=place;$('now').textContent=place.title;$('local').textContent=place.slug==='zampa'?(w.siteWorks.group.visible?'8 May 2026 · Site works':'6 October 2017 · Shopfronts'):place.mt
      $('place').title=place.note?'View the photograph and place note':'Open the city map'
    }
    $('tourCard').hidden=!tour
    if(tour){
      const {stage,reading,distance}=tourCard(tour)
      const meta=(stage.index+1)+' / '+grandTour.stops.length+(reading?' · Guided walk':' · In '+distance+' m')
      if($('tourMeta').textContent!==meta)$('tourMeta').textContent=meta
      if($('tourName').textContent!==stage.title)$('tourName').textContent=stage.title
      const note=reading?stage.note:''
      if($('tourNote').textContent!==note)$('tourNote').textContent=note
      $('tourLine').style.transform='scaleX('+clamp((tour.at-tour.offset)/tourLength,0,1)+')'
    }
    $('nav').hidden=!showMap
    if(showMap){
      drawMap($('radar'),pos,yaw,false,-1,auto&&!destination,line())
      $('next').hidden=!auto||!!tour
      if(auto&&!tour){
        const here=access?joining:d
        const next=stops.find(s=>s.d>here+3)??stops.at(-1)
        const stage=itinerary?.find(s=>s.d>travel)
        const metres=stage?stage.d-travel:remaining()+(destination?0:next.d-here)
        $('next').innerHTML='<b>'+Math.max(0,Math.round(metres))+' m</b><span>'+(stage?.title||destination||next.title)+'</span>'
      }
    }
    const close=atBatteryRail(pos)
    $('salute').hidden=!close
    const label=hasFired?'Replay noon salute':'Watch the noon salute'
    $('salute').textContent=label;title('salute',label)
    $('auto').hidden=d>=length-.2&&dist(pos,along(length))<.25&&!auto
    const v=matchFrame()
    if(v!==photoIndex){
      photoIndex=v;$('shot').classList.toggle('ready',v>=0);title('shot',v>=0?'Photograph “'+pictures[v].title+'” (C)':'Take a photograph (C)')
    }
    const hint=t<tipUntil?(touch?'Use the stick to walk · Drag to look · Tap ↑ to jump':'W A S D to walk · Drag to look · Space to jump · 8 for 8×'):v>=0&&!cards[v]&&!close?'Photo opportunity · '+pictures[v].title:''
    $('tip').textContent=hint;$('tip').hidden=!hint||close||!!tour
  }
  // Keep touch movement separate from free look so two fingers can steer and walk.
  game.onpointerdown=e=>{
    if(e.button!==0||look||panel.open||watching)return
    look={id:e.pointerId,x:e.clientX,y:e.clientY};game.setPointerCapture(e.pointerId);game.classList.add('held')
  }
  game.onpointermove=e=>{
    if(!look||e.pointerId!==look.id)return
    const scale=(e.pointerType==='touch'?3.1:2.5)/Math.max(480,Math.min(innerWidth,innerHeight))/zoom
    yaw+=(e.clientX-look.x)*scale;pitch=clamp(pitch-(e.clientY-look.y)*scale,-1.44,1.44)
    look.x=e.clientX;look.y=e.clientY;freeUntil=t+3.5
  }
  game.onlostpointercapture=()=>{look=null;game.classList.remove('held')}
  game.addEventListener('wheel',e=>{if(playing&&!panel.open&&!watching){e.preventDefault();aimZoom=clamp(aimZoom*Math.exp(-e.deltaY*.0018),1,2.8)}},{passive:false})
  const pad=$('stick')
  function steer(e){
    if(stick!==e.pointerId)return
    const b=pad.getBoundingClientRect(),a=e.clientX-b.left-b.width/2,h=e.clientY-b.top-b.height/2,k=Math.max(b.width*.34,Math.hypot(a,h))
    xAxis=a/k;yAxis=-h/k;pad.firstElementChild.style.transform='translate('+xAxis*31+'px,'+(-yAxis*31)+'px)'
  }
  pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);stick=e.pointerId;pad.classList.add('held');steer(e)}
  pad.onpointermove=steer
  pad.onlostpointercapture=()=>{stick=null;xAxis=yAxis=0;pad.classList.remove('held');pad.firstElementChild.style.transform=''}
  const movement=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowRight','ArrowLeft','KeyR','KeyF']
  let keyboardFocus=false
  addEventListener('pointerdown',()=>{keyboardFocus=false},true)
  const hideUI=()=>document.body.classList.toggle('clean')
  addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey||panel.open)return
    const k=e.code
    if(k==='Tab'){keyboardFocus=true;return}
    if((k==='Enter'||keyboardFocus&&k==='Space')&&e.target.matches('button'))return
    if(movement.includes(k)||k==='Space')e.preventDefault()
    if(e.repeat)return
    if(watching){
      if(k==='Escape'){leaveSalute();return}
      if(!movement.includes(k)&&k!=='KeyM')return
      leaveSalute()
    }
    if(k==='Escape'&&document.body.classList.contains('clean')){hideUI();return}
    if(k==='KeyM'){openMap();return}
    if(k==='Escape'||k==='Slash'){e.preventDefault();help();return}
    if(!playing){
      if(k==='Enter'||k==='Space'||k==='KeyG'||movement.includes(k)||/^(Digit|Numpad)[1248]$/.test(k))begin()
      else return
    }
    // A quick key tap can begin and end between two frames.
    if(auto&&['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown'].includes(k))guide(false)
    if(k==='KeyH')hideUI()
    if(k==='KeyJ')openBook()
    if(k==='KeyC')shoot()
    if(k==='Space')takeOff()
    if(k==='KeyG')toggleGuide()
    if(k.startsWith('Digit')||k.startsWith('Numpad')){
      const rate=Number(k.at(-1))
      if(paces.includes(rate))selectPace(rate)
    }
    if(k==='Digit0')aimZoom=1
    keys.add(k)
  })
  addEventListener('keyup',e=>keys.delete(e.code))
  addEventListener('blur',controlsReset)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)save();controlsReset();syncSound()})
  const key=k=>Number(keys.has(k))
  function update(dt){
    if(watching){
      if(fireAt&&t>=fireAt){
        fireAt=0;hasFired=true
        r.salute(t);audio.salute();notice('The noon gun fires over Grand Harbour',2200)
      }
      audio.update(dt,d,0,1.674,t,pos)
      if(!fireAt&&t>=returnAt)leaveSalute()
      return
    }
    const x=key('KeyD')-key('KeyA')+xAxis,z=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'))+yAxis
    const turn=key('ArrowRight')-key('ArrowLeft'),tilt=key('KeyR')-key('KeyF')
    if(turn||tilt){yaw+=turn*dt*1.72/zoom;pitch=clamp(pitch+tilt*dt*1.24/zoom,-1.4,1.4);freeUntil=t+3}
    const prev={x:pos.x,z:pos.z,under:pos.under}
    if(Math.hypot(x,z)>.08&&auto)guide(false)
    if(auto&&access){
      const total=access.at(-1).d
      const finished=tour&&advanceTour(tour,dt,guideSpeed(pace))
      travel=tour?tour.at:Math.min(total,travel+guideSpeed(pace)*dt)
      Object.assign(pos,{under:false},along(travel,access));d=project(pos).d
      if(t>freeUntil&&!look){
        const a=along(travel-.72,access),b=destination||travel+3<total?along(travel+3,access):along(joining+travel+3-total)
        const dir=Math.atan2(b.z-a.z,b.x-a.x)
        // At the end of each leg let the player take in the destination.
        // A manual look always takes precedence over these gentle turns.
        // Keep aiming at the destination on the last rendered frame. At
        // 8× a single frame looking down the path can miss the portico.
        const stage=tour?(tour.stages[tour.index]??tour.stages.at(-1)):itinerary?.find(s=>s.d>=travel)
        const focus=still||access!==squarePath?0:.72*(1-clamp((travel-6)/18,0,1))
        let lookAt=dir+angle(Math.atan2(144.3-pos.z,152.4-pos.x)-dir)*focus
        const gradeAngle=pos.under||pos.x>598||Math.abs(pos.z+61)<9||Math.abs(pos.z-109)<13?Math.atan2(ground(b.x,b.z,b.under)-ground(a.x,a.z,a.under),Math.hypot(b.x-a.x,b.z-a.z)) : 0
        let elevation=.036+.28*focus+.67*gradeAngle
        if(stage&&!still){
          // Two routes can cross the same named street at different corners.
          const aim=stage.aim??aims[stage.title]
          if(aim){
            const arrival=stage===itinerary.at(-1)
            const advance=arrival?5:Math.min(1.34,.102*guideSpeed(pace))
            const amount=clamp(1-(stage.d-travel-advance)/17,0,1)
            lookAt+=angle(Math.atan2(aim[1]-pos.z,aim[0]-pos.x)-dir)*amount
            const dy=aim[2]-1.7+ground(aim[0],aim[1])-ground(pos.x,pos.z,pos.under)
            elevation=mix(elevation,.036+Math.atan2(dy,Math.hypot(aim[0]-pos.x,aim[1]-pos.z)),amount)
          }
        }
        yaw+=angle(lookAt-yaw)*(1-Math.exp(-dt*3.6*Math.sqrt(pace)))
        pitch=fade(pitch,elevation,2.4*Math.sqrt(pace),dt)
      }
      if(tour?finished:travel>=total){
        if(tour){tour=null;tourResume=null}
        access=null
        if(destination){
          const end=destination
          guide(false)
          notice(end)
        }
        else d=joining
      }
    }else if(auto){
      d=Math.min(length,d+guideSpeed(pace)*dt)
      Object.assign(pos,{under:false},along(d))
      if(t>freeUntil&&!look){
        const a=along(d-1),b=along(d+6.3)
        const bearing=Math.atan2(b.z-a.z,b.x-a.x)
        // Gentle glances at the parliament and theatre, and across Castille Square.
        const glance=(m,r)=>Math.exp(-(((d-m)/r)**2))
        const pan=(x,z,at,spread)=>angle(Math.atan2(z-pos.z,x-pos.x)-bearing)*glance(at,spread)
        const gaze=still?0:pan(88.5,34,86,12)+pan(142,12,122,10)+pan(152.4,144.3,308,11)
        const target=d>length-5?1.18:bearing+gaze
        yaw+=angle(target-yaw)*(1-Math.exp(-dt*3.6*Math.sqrt(pace)))
        pitch=fade(pitch,d>length-8?-.155:.036+.102*Math.abs(gaze)+(still?0:.228*glance(308,14)),2.4,dt)
      }
      if(d>=length){guide(false);notice('Upper Barrakka Gardens · Grand Harbour',3400)}
    }else{
      const v=walkSpeed(pace,key('ShiftLeft')||key('ShiftRight'))/Math.max(1,Math.hypot(x,z))
      vx=fade(vx,(Math.cos(yaw)*z-Math.sin(yaw)*x)*v,jump.airborne?6:13*Math.sqrt(pace),dt)
      vz=fade(vz,(Math.sin(yaw)*z+Math.cos(yaw)*x)*v,jump.airborne?6:13*Math.sqrt(pace),dt)
      if(Math.abs(vx)+Math.abs(vz)>.001){move(pos,vx*dt,vz*dt,w.colliders,jump.height);d=project(pos).d}
    }
    const impact=jump.update(dt,pos,ground(prev.x,prev.z,prev.under))
    if(impact>.05)audio.land(impact)
    $('jump').classList.toggle('airborne',jump.airborne)
    speed=jump.airborne?0:dist(pos,prev)/Math.max(.0001,dt)
    step+=Math.min(3.15,speed)*dt*3.95
    const f=still?0:Math.min(1,speed/1.6)
    bob=fade(bob,-Math.cos(step*2)*.024*f,19,dt)
    sway=fade(sway,Math.sin(step)*.02*f,19,dt)
    audio.update(dt,d,Math.min(speed,4.5),yaw,t,pos)
    if(t>=nextMap){refreshHUD();nextMap=t+.11}
    if(t>=nextSave){save();nextSave=t+1.5}
  }
  addEventListener('pagehide',save)
  let last=performance.now()
  function tick(now){
    if(globalThis.playValletta&&now!==last&&now-last<(playing?15.5:40)){
      requestAnimationFrame(tick)
      return
    }
    const dt=clamp((now-last)*.001,0,.09);last=now
    if(!document.hidden&&!panel.open){
      t+=dt
      if(playing){
        // Keep takeoffs, clearances and landings accurate even at 8× sprint.
        const n=Math.max(1,Math.ceil(dt*(jump.airborne?Math.max(90,pace*30):45)))
        for(let j=0;j<n;j++)update(dt/n)
      }
      if(watching){
        frameSalute(camera,t-returnAt+saluteDuration,still)
        // Ease the lens back only after the plume has cleared the gun.
        // Never sweep the eye through a column to reach a different bay.
        if(!still&&returnAt-t<.8){
          const n=clamp((returnAt-t)/.8,0,1),u=1-n*n*(3-2*n)
          camera.zoom=mix(camera.zoom,zoom,u);camera.updateProjectionMatrix()
          if(dist(pos,camera.position)<.65){
            const forward=camera.getWorldDirection(cameraAim)
            const a=Math.atan2(forward.z,forward.x),p=Math.asin(forward.y)
            camera.rotation.set(mix(p,pitch,u),-Math.PI/2-a-angle(yaw-a)*u,0,'YXZ')
            camera.position.x=mix(camera.position.x,pos.x,u)
            camera.position.z=mix(camera.position.z,pos.z,u)
          }
        }
      }
      else{
        zoom=fade(zoom,aimZoom,13,dt)
        if(Math.abs(camera.zoom-zoom)>.0005){camera.zoom=zoom;camera.updateProjectionMatrix()}
        camera.position.set(pos.x-Math.sin(yaw)*sway,ground(pos.x,pos.z,pos.under)+1.68+bob+jump.offset(still),pos.z+Math.cos(yaw)*sway)
        camera.rotation.set(pitch,-Math.PI/2-yaw,0,'YXZ')
      }
      r.draw(t,dt,playing)
    }
    requestAnimationFrame(tick)
  }
  if(linkedView)begin(linkedView)
  else if(linkedWalk)startWalk(linkedWalk)
  else if(linkedTour)walkKey==='barrakka'?startShort():startTour()
  tick(last);loader.hidden=true
}
main().catch(error=>{
  console.error(error)
  const reason=String(error?.message||error||'')
  loader.innerHTML='<p>Valletta could not open.</p><small></small><button>Reload walk</button><a class="reportLoad" href="https://playvalletta.com/feedback">Report a loading problem</a>'
  loader.querySelector('small').textContent=/webgl|graphics context/i.test(reason)
    ?'Enable WebGL 2 and hardware acceleration, then try again.'
    :reason.startsWith('Material missing:')
      ?'A street photograph could not load. Reload the walk to try again.'
      :reason.slice(0,180)||'Reload the walk to try again.'
  loader.querySelector('button').onclick=()=>location.reload()
})
