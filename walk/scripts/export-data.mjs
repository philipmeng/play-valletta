// Keep the downloadable, attributed geography in step with the game data.
import {readFileSync,writeFileSync,copyFileSync} from 'node:fs'
import {route} from '../src/route.js'
import {streetPhotos,photoFile} from '../src/streetPhotos.js'
const read=p=>readFileSync(p,'utf8')
for(const file of ['blocks.json','peninsula.json'])copyFileSync('src/'+file,'public/'+file)
const input=JSON.parse(read('src/route.json'))
const line={...input,name:'Play Valletta · Game route',features:input.features.filter(f=>f.properties.category!=='stair test')}
const p=route.at(-1)
line.features.push({type:'Feature',properties:{name:'Final approach to the parapet',category:'modelled',status:'in-game endpoint'},geometry:{type:'LineString',coordinates:[line.features.at(-1).geometry.coordinates.at(-1),[14.5088112+(.8*p.x+.6*p.z)/90280,35.8959728-(-.6*p.x+.8*p.z)/110960]]}})
writeFileSync('public/walk.geojson',JSON.stringify(line,null,2)+'\n')
// Restrict the export to the geography, construction and photographic records.
const models=[
  'melitaLower','melitaLowerEast','melitaLowerWest',
  'paulAps','paulShipwreck','gangBlock','gangStreet','luciaEast','luciaWest','luciaLane','saintPaulCorner','paulGang','paulArka','paulHotel','paulMeme',
  'paulStreet','paulPaving','paulMicallef','paulMettelina','paulPrince','paulDimitri',
  'melitaDescent','melitaWeathered','melitaVolunteer','melitaBagel','melitaPaving',
  'melitaBlock','melitaClarks','melitaParisio','melitaCultural','melitaChocolate','melitaPaul','melitaCastille',
  'melitaCrest','daPippo','melitaFortySeven','museumMelita','melitaNorth','melitaWest','melitaEast','jamesSide','zacharyWest','zacharySouth','zachary',
  'cathedralSquare','mizzi','johnApproach',
  'savoy','reginaPlan','republicEast','johnSquare','johnFountain','museumRow','kingsOwn','provence','francis','melitaShops',
  'pilar','pinto','pintoGrade','merchantsEnd','dolceria','capo','boatGrade',
  'forecourtPlan','forecourt','nelsonBuses','triton','bankGrade','centralBank','landFront','barrakkaWest',
  'lvant','parisot','parisotPlan','mediterran','ibjar','infirmaryCoast','infirmaryCoastGrade',
  'barriera','barrieraGrade','barbaraOlives','barklori','harbourTerrace',
  'lascaris','lascarisGrade','harbourMasterPlan','liesse','liesseGrade','pixkerija','sanitaryPlan',
  'mandraggWall','mandraggGrade','stMarkBridge','stMarkGrade','ferryLanding','porticelloPlan','porticello','windmill','fortressBuilders',
  'stMark','mintHead','admiralty','carmelShore',
  'carmelWest','zekkaSouth','johnMint','guze','bakeryRubino','luciaMint','zekka',
  'forniReturn','bullReturn','nicholasReturn','mintWest','northCat','northRedDoor',
  'bavaria','bavariaApproach','bavariaShore','gunpost','gunpostGrade','bavariaGrade','passage','michael','gendus',
  'elmoFlats','sebastian','josephGrade','josephSteps','josephHouses',
  'dominicHill','ursulaHill','ursulaLower',
  'gugar','jeffs','nicholasClimb','nicholasLowerEast','dominicFlank',
  'paulPlan','paulNorth','paulMarket','paulWest','nenu','breakwater',
  'hospitalEast','hospitalWest','hospitalLower','evans','evansCourt',
  'artsFront','fossa','fossaGrade','fossaFlights','hospitalNorth','northSteps',
  'giezu','ursulaGrade','ursulaCentral','ursulaSouth','luciaSteps','ursulaNorth',
  'casaAsti','ursulaWest','batteryRow','batteryGrade','batterySteps','batteryMid','mandragg','preti','annaStreet','dominicNorth','bullSteps',
  'forni','bakeryFlights','sallyPort','gigi','oldBakery','bishopNorth','independence',
  'marsamxettLanding','aragon','vilhena','postal','paulEast','ursulaHouses','ursulaChurch',
  'route','roaming','historicCore','centreMap','coast','terrain','peninsula',
  'fortPlan','barrakkaPlan','lowerGrade','streetGrade','circuit','explore','world','lighting',
  'photos','photoDetail','streetPhotos','storefront','facade','city','edges',
  'damascus','demajo','demajoOpposite','dumpling',
  'barrister','mysterium','christopher','christopherEast','mintPalace','rosselli','roqueStreet','horza','harbourLane','shipwreck','haveALook','theatreStreet','theatreWest','ellul','carmelShops','eastSouth','elmoEnd','hospitalPlan','oldHospital','hospitalCorner','nicholasEast','greenCorner','republicGrey','utilityCar','qadim','centralStore','nicholasStreet','nicholasPlan','marina','whiteBridge','archbishopPalace','dominicStreet','republicSilver','republicRetail','straitUpper','straitCentre','straitGuard','straitEast','lawCourts','gardens','gate',
  'architecture','castille','opera','square','republic','south','terrace',
  'arcadeShops','palaceShops','southGround','corner','bandClub','grechElevation',
  'ardnael','paintedUpper','paintedLower','italianCorner','merchantsShops','merchantsStone','jesuits','dominican','infirmary',
  'squares','bibliotheca','mainGuard','mastersPalace','palaceSquareEast','setteGiugno',
  'parked','santaKaterina','republicBank','republicLombard','republicCasa',
  'victoriaPlan','victoria','stElmoSquare','fortHomes','revetments','basins','republicHundred','northCorner','noni','noniNeighbours','streetStudies','coCathedral','manoel','marsamxett','hastings','lowerBarrakka','fortElmo'
]
// A UTF-8 signature keeps Maltese names legible when a host serves these
// direct text links without a charset. Emit it once on every rebuild.
const utf8='\uFEFF'
const heading=utf8+`Play Valletta · Coordinates, reconstruction and photographic projections
Map data © OpenStreetMap contributors via Geofabrik, ODbL 1.0.
Terrain and surface data adapted from Planning Authority, Malta, 2018, CC BY 4.0.
See sources.txt for the coordinate system and individual photographic licences.
The data files accompanying these excerpts are blocks.json, peninsula.json and
walk.geojson. The latter contains the main route and its final approach.
`
writeFileSync('public/landmarks.txt',heading+models.map(k=>'\n// '+k+'.js\n'+read('src/'+k+'.js')).join('\n'))
writeFileSync('public/licenses.txt',utf8+['three','@fontsource/cormorant-garamond','@fontsource/inter'].map(name=>{
  const notice={'@fontsource/cormorant-garamond':'Copyright 2015 The Cormorant Project Authors',
    '@fontsource/inter':'Copyright 2016 The Inter Project Authors'}[name]
  return name+'\n\n'+(notice?notice+'\n':'')+read('node_modules/'+name+'/LICENSE')
}).join('\n\n'))

// Keep the same individual licences in the local download and offline build.
const marker='STREET AND SQUARE PHOTOGRAPHY'
const prefix=utf8+read('public/sources.txt').split(marker)[0].trim()
const usage=`The exterior studies span Republic, Merchants and South Streets, the palace and library,
St John’s Co-Cathedral, Teatru Manoel, the Marsamxett skyline, Hastings Gardens,
Lower Barrakka Gardens, Victoria Gate, the Siege Bell and Fort St Elmo.
The Melita and St Zachary crossings use 2024 and 2025 surveys. The
bowed gallery and blue door use 2016 close-ups. The doorway's exact
number is unknown. The sign at 38 follows the July 2026 BAP photograph.
St John's Square combines the October 2017 arcades and March 2025 café
terraces. The Mizzi portrait, shoulders, back and base use separate
2013–2025 photographs. Bay divisions and shop interiors are estimates.
From St John to St Lucia, street studies from 2015 to 2025 locate the
Gang stop, Meliton Place, 66 Saint Paul's, the Franciscan portal and the
shop cases. The photos span several tenancies. The 2013 corner figures
use separate curved surfaces. The Shipwreck church uses 2016, 2017 and
2024 views. Its western sculpture is a proxy. The APS House entrance,
TEN-02 lettering, shop contents and parking positions are reconstructed.
https://www.buildingsofmalta.com/valletta-triq-san-pawl-3
https://66saintpaulsmalta.com/contact/
https://victorpasmoregallery.com/the-space/
Between Melita and St John, St Paul Street uses 2017 photographs for
parts of the gallery joinery and palace entrances. The figure at the
corner follows Rhododendrites’ 2023 photograph. The street combines the
2022 palette of the palazzi, 2023 gallery survey, 2024 Kir Royal views
and a café entrance published in October 2026. The adjoining windows,
shop contents and car positions are estimates. Further comparisons
https://www.buildingsofmalta.com/valletta-triq-san-pawl-3
https://localsinsider.com/malta/mettelina-valletta-cupcakes-champagne-cafe/
https://img05.restaurantguru.com/r528-Kir-Royal-Cafe-exterior-2024-08.jpg
On the descent to St Ursula, the weathered galleries use the May 2023
survey. The 2019 St Paul photograph registers on the two galleries either
side of the Volunteer Centre. The cellar counter at 191 uses a 2026
entrance photograph alongside the earlier blue shutter and the architect's
views. These linked references are for visual comparison.
https://www.happycow.net/reviews/the-bagel-hole-valletta-292747
https://www.itsthefloatingworld.com/bagel-hole-valletta
https://images.happycow.net/venues/1024/29/27/hcmp292747_3816360.jpeg
https://images.happycow.net/venues/1024/29/27/hcmp292747_2447209.jpeg
The Melita stretch from Merchants to St Paul uses May 2024 elevations
and May 2016 views of the adjoining galleries. The October 2022
photographs show the rebuilt Canberra House beside Castille.
The Chocolate District
display and counter use undated ground-level photographs as a guide.
The following references informed the geometry and are not embedded.
https://www.buildingsofmalta.com/valletta-triq-san-pawl-1
https://www.clarks.com/en-mt/store-locator/MT/VALLETTA/223018
https://www.cekcik.com.mt/
https://chocolatedistrict.com/contact-us/
https://img02.restaurantguru.com/ceaf-Chocolate-District-Valletta-interior.jpg
https://img02.restaurantguru.com/c921-Cafe-Chocolate-District-design.jpg
https://maltaccc.org/en/about/
https://www.buildingsofmalta.com/valletta-triq-san-pawl
https://www.buildingsofmalta.com/valletta-triq-melita
https://www.buildingsofmalta.com/valletta-triq-san-zakkarija
https://www.buildingsofmalta.com/valletta-de-vallette-square
https://whatscookingmalta.com/bap-restaurant-review-korean-bbq-filipino-cuisine-valletta/
https://timesofmalta.com/article/new-thun-brand-store-opens-valletta.968476
https://www.pharmacy.mt/valletta/honest-pharmacy/
https://vallettaglass.com/contact-us/

The friary, St Francis, the shopfronts opposite and the Auberge de
Provence use 2025 street views with earlier details of doors, APS,
the two pharmacies, the band club and the St John Street corner.
Frank Zampa at 273 has its own curved display. The merchandise and
depth of each shop are illustrative. The kiosk and post box are based
on the 2017 walk. The dry fountain uses the November 2024 exposure.
https://www.apsbank.com.mt/branches-and-atms/
https://www.pharmacy.mt/valletta/collis-williams-pharmacy/
https://timesofmalta.com/article/A-battle-between-two-pharmacies.426965
https://www.buildingsofmalta.com/valletta-triq-irrepubblika-20172021
https://sem.gov.mt/contact-us/
https://www.sterling.com.mt/pages/our-stores
https://www.precakingsownvalletta.com/contact
https://frankzampa.com/boutique/
https://timesofmalta.com/article/pharmacies-open-today-february-23-2025.1105431
https://mt.loccitane.com/pages/stores
https://www.squaredeal.com.mt/en/our-stores
https://www.kantinamalta.com/
https://www.buildingsofmalta.com/valletta-triq-irrepubblika
https://timesofmalta.com/article/valletta-a-plaque-plague.30443
https://www.gov.mt/en/Government/DOI/Government%20Gazette/Court%20Notices/Pages/2020/06/CourtNotices2306.aspx
The public walkway at Kingsway Palace follows the eight arch bays.
Dr Juice and the glass pavement lights use the 2024 view, with Yolé
in the former Claire’s premises. Regency House across Republic Street
combines earlier records, including the 2013 and 2017 shop signs.
https://lista.mt/business/bubbles-shoes-accessories/

On West Street the Pilar corner follows the survey and a 2025 exterior view.
The Merchants Street church and the blue display at 153 use the October 2023
night view and earlier detail photographs. Pinto Stores uses the January
2026 courtyard photograph. The Malta shoreline combines dated views,
including the 2015 painted wall at Maori, the 2017 St Sebastian Curtain and
the 2024 glass terrace. Capo Crudo closed in 2025. The two Maori murals
represent different recorded appearances. The private yards, most rear
doors and the arrangement of the fort lookouts are approximate.
https://www.designmt.org/wp-content/uploads/2025/09/Our-Lady-of-Pilar-Chapel-Outside.jpg
https://www.exarmalta.com/contacts/
https://inizjamed.org/2016/08/21/2016-pre-festival-events/
https://theshiftnews.com/2025/11/22/e50000-planning-fine-still-pending-as-illegal-valletta-restaurant-shuts-its-doors/

At City Gate, the walking area includes Triton Square, the passenger side of
the Vjal Nelson platforms and the counterguard passages. The city boundary
is OSM relation 7510580. Distant scenery provides a horizon only. The basin,
bronzes, traffic, boarding signs, estimated shop displays and local slopes
are reconstructions. The bronze and travertine use the 2025 photographs.
The terminal includes the 2024 ticket machines. The City Gate side of the
Central Bank, the two lower annexes, the Salinos pitch and the terrace by
the Lascaris steps combine plans, height samples and photographs of various
dates. Some views of private grounds and adjoining streets are contextual.
The shorter station signs are illustrative. See also
https://ghrc.gov.mt/projects/triton-square
https://urbadis.com/en/project-item/triton-square-la-valeta-XNUMX/
https://www.publictransport.com.mt/busterminalaroundmalta/valletta-bus-terminal/
https://www.centralbankmalta.org/en/postal-addresses
https://www.buildingsofmalta.com/valletta-triq-ilbatterija
https://phoeniciamalta.com/blog/the-history-beneath-bastion-pool/
St Paul and Old Theatre Streets, Wells Street, the Mediterranean Street
housing blocks and the shore steps use building outlines, the 2018 surface
and terrain surveys, and photographs from 2010–2026. Hotel vestibules,
gallery fronts and St Paul at Wells Street use licensed photographs.
The present-day restaurants, the mini market and the visitor signs are
reconstructions. The street views show different years. Some show the
location or the next building where no matching exterior was available.
The Customs House, Barrakka Lift entrance, Liesse church, stores,
St Barbara Bastion, old fish market and sanitary office use photographs
taken between 2008 and 2026. They show different dates. Building heights,
the missing quay outlines and passage profiles also use the 2018 Maltese
terrain and surface models. Unseen doors, the position of number 26,
the terrace furniture, the olive trees, the boat moorings and the number
of stair treads are estimates. The lift is an exterior study only.
The ferry hull, Cockney’s sign and the upper galleries at 54–58 Marsamxett
Street are reconstructions. The two vessel photos date from September 2026.
The sculpture, inscriptions, doors and galleries combine photographs from
different years with reconstructed profiles. Some details repeat on unseen
sides. The 2014 theatre entrance photograph predates the restored portico.
Elsewhere, windows and balconies use repeated examples from Valletta. The
arcades, market terrace and fountain are reconstructions. Tenant details,
furnishings, grades and water timing are illustrative.

The Sette Giugno bronze combines CAPTAIN RAJU’s 2020 front view (CC BY-SA
4.0) with Frank Vincentz’s views of the same sculpture in Hastings Gardens
in 2013 and 2014 (CC BY-SA 3.0). The mapped details retain the respective
licences. The present setting follows photographs taken after the return
to St George’s Square.

The South Street and St Mark models combine the Osborne Hotel’s public
gallery with earlier views of Admiralty House, the Melita stores and the
workshop on St Mark. The enamel street plate was photographed in December
2025. The older sign on Windmill Street and furniture factory lettering
preserve previous uses. The exterior of I Pupi, the positions of several
houses and the stair counts are estimates. The location references below
are not distributed as photographic textures.
https://www.osbornehotel.com/gallery/
https://wareontheglobe.com/2019/08/06/my-best-meal-in-malta-sotto-pizzeria-in-valletta/
https://ipupipizzeriamalta.com/
https://www.buildingsofmalta.com/valletta-triq-san-mark
https://www.buildingsofmalta.com/valletta-triq-melita
https://attorneygeneral.mt/premises/
https://valletta-journal.de/shops/miceli.jpg

The central descent combines Panek’s street photographs of 14 May 2025,
the Sacred Heart and Carmel shrine views and earlier licensed balcony
studies. The St Patrick stair count and the spaces behind the shop windows
are estimated. The building survey, restaurant and hotel photographs
linked in the central street notes informed the models. Their pixels are
not distributed with the game.

At the palace the diagonal corbel follows the close-up published in the
Times of Malta in November 2026. The entrance at 224, the jeweller at 87
and the displays at 92 use 2025 and 2026 references. Older photographs
supply the Toy Museum sign and St Nicholas Street. The proposed conversion
at 213 is not shown. For Old Bakery, Bull, Old Mint and West streets,
the three-dimensional study combines dated photographs with estimated
openings, colours and upper floors where the views overlap or end.
The 2015, 2017 and 2020 views on West Street show the same grille and
inscription at 121. Paint colours in the night views are estimates.

The host's undated exterior and knocker photographs show 24 North Street
at the corner with Republic Street. They informed the red door, white iron
balcony, grilles, urns and cat. The arrangement of the second balcony facing
Republic Street is inferred. The photographs are linked from the street note.
https://www.airbnb.com/rooms/581675986708622373

At the Marsamxett bend two photographs by Panek from 14 May 2025
establish the gallery positions and supply timber, glass, fanlights,
weathered limestone and sign details. The blind panel above St Michael
Street uses Zsolt182's December 2022 view. Panek's Ġendus view supplies
the restored window frames at the auberge. The entrance, tablet, Gunpost
and the weathering at the sally port use older photographs. The 2015
West Street position, 47 St Charles treads, vault grade and hidden returns
are estimates. All photo projections retain the corresponding licence.
The house catalogue, workshop presentation and bar listing are linked
as visual references only.
https://www.buildingsofmalta.com/valletta-triq-san-karlu
https://www.buildingsofmalta.com/valletta-triq-san-kristofru
https://www.buildingsofmalta.com/valletta-triq-san-bastjan
https://www.urban-initiative.eu/sites/default/files/2024-11/Valletta%20Design%20Cluster_0.pdf#page=20
https://gaycation.eu/malta/valletta/bars/maori

The entrance at 171 Republic Street follows an undated property photograph.
The houses at 161 and 162 follow VAL 881 and 882 (April 2018) and VAL 1533
(April 2017). The photographs are linked at the corresponding street views.
The former Examination Centre sign follows the Times of Malta photographs
published in July 2026. The catalogue, listing and press images are not
included. The stairs, parking and hidden ground-floor openings are estimates.
The passages are walkable in the game. Real access may differ.

The St Joseph Street houses use two photographs taken by Txllxt TxllxT in
October 2017. The adapted surfaces share the photographs' CC BY-SA 4.0
licence. The former National War Museum gate uses Continentaleurope's
December 2015 photograph. Adapted surfaces use CC BY-SA 3.0. The image
register below gives the individual file links, authors and licences.

The Hollywood shop at 92 follows restoration views from December 2025
and June 2026. The positions of the sliding cabinets, fittings and stock
are estimated. On St Ursula Street the two sculpted groups and the
adjacent balcony details use the 2019 photographs of registered niches
00530 and 00531. The view towards the infirmary is based on VAL 312.
The openings hidden behind vehicles, the far galleries and the height
of the terrace are reconstructions. These observation references are
linked for comparison and excluded from the distributed images.
https://designdispatch.mt/hollywood-valletta/
https://popsa.com/perspectives/thomas-camilleri-malta-lazarus-tiles/
https://parlament.mt/media/126246/02958.pdf#page=44
https://www.buildingsofmalta.com/valletta-triq-sant-ursula
https://malta.guestybookings.com/en/properties/6878a5365a563c0013969391
https://gb-suites-triplex-apartment.maltahotel24.com/en/

The view up St Nicholas Street and the reverse photograph at 121 were
taken three seconds apart on 14 May 2025. The photographs supply parts
of the doors, windows, shrine, stone and shutters. The roof positions
follow the 2018 survey. Protected images in the following listings were
used only as visual references. The boarded premises beside 229 reflect
the October 2017 street survey. The positions at White Bridge follow
the stepped corner pier. Interior depths, ironwork, furniture, menu
boards and the pastry display at 147 Merchants Street are estimates.
https://www.buildingsofmalta.com/valletta-triq-irrepubblika
https://wanderlog.com/place/details/533106/%C4%A1ugar-hangout--bar
https://tripaligner.com/countries/malta-1/destinations/birkirkara-13195/places/white-bridge-25351118
https://wanderlog.com/place/details/6035882/jeffs-pastizzeria
https://ritafennell.substack.com/p/valletta-blackfriars-experience
https://blackfriarsmuseum.com/

The recessed counter at 232 Republic Street follows undated visitor views.
The St Paul Street block uses the November 2015 elevations and the view
uphill on 14 May 2025. A short missing frontage has been restored using
the 2018 surface and photographs. Its local key -1 is separate from the
OpenStreetMap extract. Openings in the middle of St Nicholas Street and
the shop interior at 183 St Paul Street are estimates. Ta’ Nenu combines
the 2026 exterior with a 2023 interior. The red Breakwater Bar entrance
comes from the 2024 exterior view. These are observation references.
https://wanderlog.com/place/details/1657572/sphinx-pastizzeria
https://www.buildingsofmalta.com/valletta-triq-san-pawl-1
https://tanenu.com/wp-content/uploads/2026/02/nenu_valletta_facade.jpg
https://my.mt/locations/
https://my.mt/app/uploads/2026/05/Valletta-1.png
https://restaurantguru.com/Breakwater-bar-Valletta

The entrance at 219 Republic Street uses the Malta Society of Arts
photographs. The School of Art follows the post-restoration view at
https://fts.mt/malta-school-of-art-2020-2021/
The flights leading to Bull Street use March and May 2025 photographs
and older views from above. On these walks the 30 steps at St Joseph
and 142 on St Ursula have mapped counts. The treads by the Grand Harbour
Hotel sample the January 2025 photograph. The gallery around 277–278
uses a December 2015 reference. The Mandraġġ study
uses the October 2023 Mattia Preti portrait and square views from 2016
and 2018. Exterior photographs consulted for the restaurant and Casa Asti
https://www.yellow.com.mt/da-mattia-pizzeria-e-trattoria/restaurants/
https://casaastimalta.com/gallery/
Lower Melita and the Battery steps
The two Continentaleurope photographs supply the fanlight, leaves, metal
number, plaque and vents at 195. Frank Vincentz's photographs supply
the Melita street lettering and light reflected in the ivory galleries.
The risers use separate patches from Alexey Komarov's Lascaris steps.
The centre flight has 17 visible risers. The other two counts, exact
opening positions and hidden details are estimates. Exterior views
consulted for the relief, stairs and fittings are linked below.
https://hotels-in-malta.com/data/Photos/1920x1080w/4125/412559/412559217/Melita-Corner-Apartment-Valletta-Exterior.JPEG
https://hotels-in-malta.com/data/Photos/1920x1080w/4160/416010/416010168/Melita-Corner-Apartment-Valletta-Exterior.JPEG
https://brunch.co.kr/@yjungin23/40
https://nobelmantrich.com/savy/wp-content/uploads/2023/03/00-Battery-Str-down-1-IMG_20220306_142336.webp
https://nobelmantrich.com/savy/wp-content/uploads/2023/03/00-Battery-Str-Up-3-Sun-.webp
https://nobelmantrich.com/savy/wp-content/uploads/2023/03/00-52-Battery-Vall-2-IMG_20220306_112117-1.webp
https://nobelmantrich.com/savy/wp-content/uploads/2023/03/s54-Door-Window-Facade-1.webp
https://hotels-in-malta.com/data/Photos/1200x675/17364/1736477/1736477420/Battery-House-Hotel-Valletta-Exterior.JPEG
https://images.trvl-media.com/lodging/107000000/106390000/106388700/106388681/af26f2c6.jpg?impolicy=resizecrop&ra=fill&rh=575&rw=575
https://hotels-in-malta.com/data/Photos/1200x675/16329/1632963/1632963947/Battery-House-Hotel-Valletta-Exterior.JPEG
https://www.eveandersson.com/photo-display/large/malta/valletta-battery-st-night.html
https://v60.com.mt/assets/img/gallery/IMG_5082.JPG
https://v60.com.mt/assets/img/gallery/DSC_3348.jpg
https://vallettacollection.com/wp-content/uploads/2024/12/93225-328632-eM-0QbUXurHY3CIxWjTPgRh3Bjqt4dRB0KiYMCbbLOc-67360bb872370-small.jpeg
https://vallettacollection.com/wp-content/uploads/2024/12/93225-328634-5o-MvY-VImouC10lrgFKTYO8u0oDUDWqiT-Few3eZew-67360ba908a1a-small.jpeg
https://portus-noir.maltahotel24.com/data/Photos/OriginalPhoto/17497/1749799/1749799686.JPEG
The shutter, glass and signs at 68C sample two images published by Kazuo ota
in January 2025. Both are used under the Unsplash License. Publication dates
do not establish when the exposures were made. The Toy Museum follows 2013
photographs. The model does not assert that tenants are still trading.
The bank and restaurant doors near St George's Square were checked
against street photographs. The display and position of the shop at 240
are partly inferred from the view across the street. The reference links
lead to exterior photographs. Publicity photographs are not bundled.
On St Christopher Street, a 2026 publication shows the monastery entrance.
The arches below Strait Street follow the VBL drawings. The adjacent house
fronts and the position of the door to Palais Le Brun are partly inferred.
The Palazzo Carafa reconstruction uses 2017 photographs and the exterior
published in July 2026. These dates do not establish who trades there today.
Towards Lower Barrakka, the two Old University corner sculptures follow
Pygar1954’s photographs from 2019 and 2022. The 2017 junction study and the
2023 St Roque view show earlier shopfronts. The model of San Pawl Nawfragu,
a bronze by Jennings Falzon, follows the unveiling photographs from 2024.
The 2025 garden views inform the columns, planting and fountain. Its water
uses an approximation of the reflected garden. The positions of treads,
some ironwork, shop contents and the kiosk are estimated.
On Old Theatre Street, undated and 2025–26 restaurant views supplement
older photographs. Some signs are based on map listings only. Wine cases,
artwork, cards, glass and menu illustrations reuse other Valletta photographs.
The two views of St Joseph from December 2022 also supply the blue woodwork
on the West Street and Old Theatre Street sides of the same corner.
The dated photographs on Triq id-Dejqa show different years. Shop displays
and the depth of particular recesses are estimated where a close view is
missing. The canopy is the seasonal glass installation seen in July 2020.
The St Christopher and Archbishop Street studies of May and August 2025 are
local construction references. Neither is a photograph of Borg Bakery.
At 91B the positions of White Bridge and the serving window follow the
photographs looking uphill towards the red doors of Ġugar. The image links
are for comparison only. Their filenames do not establish the capture dates.
At 199 Republic Street the former Central Store is shown closed, with
painted signs documented in April 2018. The 2025 map records a disused shop.
The houses at numbers 197, 194, 190, 188, 183, 180, 179 and 173 also follow
the April 2018 catalogue. Current paint and occupancy may differ.
The green gallery uphill of Noni spans several doors. The model leaves the
number of each entrance open.
Further architectural and business references used for observation only
https://ohmymalta.com.mt/2026/07/02/5-of-maltas-best-themed-bars-for-a-quirky-night-out/
https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/cf/c6/e7/caption.jpg?h=1100&s=1&w=1100
https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/78/07/05/new-friends-making-new.jpg?h=-1&s=1&w=1200
https://restaurantguru.com/White-bridge-Valletta
https://img05.restaurantguru.com/rfda-White-Bridge-interior-2025-08.jpg
https://img05.restaurantguru.com/r19d-White-Bridge-interior-2025-08-1.jpg
https://img05.restaurantguru.com/r9a1-White-Bridge-design-2025-08.jpg
https://www.buildingsofmalta.com/valletta-triq-irrepubblika
https://www.buildingsofmalta.com/valletta-triq-irrepubblika-20172021
https://www.openstreetmap.org/node/13207367827
https://www.publictransport.com.mt/route/133/
https://commons.wikimedia.org/wiki/File:Bus_stop_lascaris_6393.jpg
https://commons.wikimedia.org/wiki/File:Bus_stop_Mandragg.jpg
https://commons.wikimedia.org/wiki/File:Bus_stop_in_Birkirkara.jpg
https://www.germanmaltesecircle.org/messina-palace/
https://bianchi.com.mt/about-us/
https://church.mt/the-restoration-of-the-facade-of-the-archbishops-palace-in-valletta-inaugurated/
https://churchtrailsmalta.com/church/archbishops-palace-valletta/
https://www.buildingsofmalta.com/valletta-triq-iddeqja
https://trabuxu.com.mt/wine-bar/
https://www.ortygia.eu/
https://images.happycow.net/venues/1024/56/40/hcmp56406_2062303.jpeg
https://olodramma.com/templates/yootheme/cache/65/Gugar-65552bf1.jpeg
https://www.voyagesetevasions.com/shopping/malte/la-valette/the-silversmith-s-shop.jpg
https://ameblo.jp/peach00peach-sweetlove/entry-12933910780.html
https://www.yellow.com.mt/st-elmos-fire-jewellery_jewellers%2Bvalletta/
https://www.visitmalta.co.uk/business-directory/business/st-elmos-fire-jewellery
https://www.palazzoprecavalletta.com/location
https://www.apvalletta.eu/wp-content/uploads/AP-Valletta-Profile-2018.pdf#page=36
https://www.thegut.com.mt/establishments
https://aaronskitchenvalletta.com/contact-us/
https://spar.com.mt/spar-valletta/
https://whoswho.mt/en/spar-in-the-city-spar-express-opens-its-doors-at-savoy-arcade
Photographs supplied by Wikimedia Commons, Flickr, Unsplash and OpenAEDMap.
Each file below retains its own credit and licence. The source files are
unaltered. The game selects areas, straightens perspective, repeats or mirrors
some details, and applies simulated lighting, reflections and relief. Each
photographic surface adaptation is available under its source licence.
Attribution does not imply endorsement. See landmarks.txt for UV coordinates.
The higher-resolution ss-climb and the earlier opera4 depict the same view.

The 2024 Wembley Store photograph records the previous shopfront. The current
entrance and lettering also follow the June 2026 Timeless Treasures reference
https://whoswho.mt/en/timeless-treasures-takes-over-iconic-wembley-store-site-in-valletta
The model combines observations from several years. Some interiors, display
cases, shutters and ornaments use samples from other addresses in Valletta.
Unseen details and dimensions are estimates. The uncovered Zampa row is
shown as photographed on 6 October 2017. The alternative shows construction
on 8 May 2026. Neither establishes the final appearance after renovation.
Store addresses and the walk used to model the covered frontage
https://zampamalta.com/contact/
https://www.youtube.com/watch?v=eJ3rCc9TStY&t=637s
The Merchants Street walk includes the churches at Castille, Melita Street,
Archbishop Street, St Dominic Street and St Nicholas Street, the old university
and Sacra Infermeria. The Jasons shutters show a 2017–19 appearance. The café
windows at 21 follow a 2013 image. Historic signs and estimated displays
remain where no current close view could be matched.
Additional references used for observation only
The Cake Box at number 58, photograph at the opening on 2 November 2024
https://www.vassallogroupmalta.com/wp-content/uploads/2026/05/Rudi--scaled.jpg
https://www.vassallogroupmalta.com/blog/2024/11/06/the-cake-box-opens-its-4th-outlet-in-valletta/
Former Jasons Jewellery, 2025 planning proposal
https://timesofmalta.com/article/cafe-plans-disused-shop-valletta-spark-anger-among-neighbours.1109502
ImPASTA, February 2026 visit and the pasta display
https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/c2/44/df/caption.jpg?h=1100&s=1&w=1100
https://dynamic-media-cdn.tripadvisor.com/media/photo-o/22/ae/61/2b/impasta-valletta.jpg?h=1100&s=1&w=1100
Trabuxu Bistro, shared pier and dining room
https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/45/3e/13/trabuxu-bistro.jpg?h=1200&s=1&w=1200
https://trabuxu.com.mt/app/uploads/2023/05/VENUE-SET-UP-1-1024x633.jpg
C. Galea, ABC window, Linen & Co., Sterling and the band club approach
https://www.youtube.com/watch?v=6EXe8RhZvFk&t=541s
https://www.youtube.com/watch?v=6EXe8RhZvFk&t=593s
Giorgio’s, construction screens and the South Street corner
https://www.youtube.com/watch?v=uuiiSYtkBmM&t=324s
https://maltadaily.mt/articles/giorgio-s-cafe-and-bistro-opens-second-location-valletta
The pharmacy photo was linked in 2025. Its capture date is unknown.
https://www.openstreetmap.org/node/10018742746/history
These images cannot confirm every current tenant or display.
The physical street limits, furniture and closures are model elements.
`
const credits=streetPhotos.map(p=>[
  photoFile(p.key)+'    '+p.title,
  p.author+' · '+p.date+' · '+p.license,
  ...(p.key==='shop-oldshop'?['Photo by CEphoto, Uwe Aranas / CC-BY-SA-3.0']:[]),
  p.url,p.rights,p.caption
].join('\n')).join('\n\n')
const updated=[prefix,marker+'\n'+usage.trim(),credits].join('\n\n')+'\n'
if(updated!==read('public/sources.txt'))writeFileSync('public/sources.txt',updated)
