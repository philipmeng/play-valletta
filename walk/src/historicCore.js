import {republicEastPlan} from './reginaPlan.js'
import {COURTS,courtFront,exterior,libraryRear,CASA,REGINA} from './centreMap.js'
import district from './blocks.json' with {type:'json'}

// Local metres, x along Republic and z towards the Grand Harbour. Derived from
// the same Malta extract as blocks.json. © OpenStreetMap contributors, ODbL.
// These coordinates preserve the grades and entrances of the original city centre.
export const roamOutline=[
  [-5.5,-4.63],[33.38,-4.63],[33.38,-3.2],[40.63,-3.2],
  [40.63,-5.2],[46,-5.2],[46,-45],[45,-45],[45,-98],
  [92,-98],[112,-116],[316,-116],[316,-93],[751,-93],[751,28],[611,28],[611,85],[620,85],[620,136],[490,136],[490,121],[436,121],
  [436,180],[344,180],[255,184],[255,233],
  [203,233],[203,237],[194.46,291.12],[140.58,316.96],[139.1,318.7],[124,270],[134,235],
  [139.4,235],[121.3,212.6],[108.7,196.7],[104.9,191.6],[103.7,189.8],
  [80.8,162.8],[72.6,150.4],[61.4,158.9],[45,131],[45,69.85],
  [45,46.5],[46,46.5],[46,6.8],[40.63,6.8],[40.63,4.8],
  [33.38,4.8],[33.38,6.23],[-5.5,6.23]
]

// Non-building frontages are inferred from mapped land-use boundaries and
// continued only far enough to complete the street wall. Match edges.js.
// Format: footprint, eaves height, indexes of faces onto the street.
export const streetWalls=[
  [[[124.1,-101.3],[124.1,-80.9],[131.9,-80.9],[131.9,-58.7],[161.9,-59.9],[162.8,-101.2]],14.6,[0,1,2,3,4,5]],
  [[[130.2,-149],[130.8,-110.4],[162,-110.7],[161.4,-149]],16.3,[0,1,2]],
  [[[243.5,-150],[244.2,-111.6],[271.2,-111.8],[270.6,-150]],14.8,[0,1,2]],
  [[[245.2,-101.8],[246.8,-64.8],[295.4,-64.9],[295.3,-77.8],[321.1,-77.6],[321.2,-64.9],[337.7,-65],[337.4,-102.2]],17.1,[0,1,5,6,7]],
  [[[344.6,-103.4],[345.1,-63.2],[422.8,-63.8],[422.3,-104]],15.8,[0,1,2]],
  [[[250.5,177.9],[248.3,216.5],[265.1,216.5],[265.1,206.3],[325.5,206.3],[325.5,178.7],[342.1,178],[342.1,174.9]],16.5,[0,7]],
  [[[346.8,174.2],[347.3,203.5],[424.9,198.4],[424.2,172.9]],15.5,[0,2,3]],
  [[[431.1,114.5],[431.5,165.3],[450.8,165.3],[450.8,131.2],[478.46,128.55],[478.08,115.34]],16.7,[0,1,5]],
  [[[478.46,128.55],[478.8,154],[501.3,154],[501.06,140.73],[497.24,140.82],[496.89,128.11]],15,[0,1]],
  [[[604.4,112.4],[605.5,164.2],[615.2,164.26],[614.06,112.38]],16.2,[0,3]]
]

const rect=(left,top,right,bottom)=>[[left,top],[left,bottom],[right,bottom],[right,top]]
const basin=(x,z,r)=>Array.from({length:32},(_,i)=>[x+r*Math.cos(i*Math.PI/16),z+r*Math.sin(i*Math.PI/16)])
// The map and position validation must agree with city.js. In particular,
// the colonnade's shop wall sits behind the upper storey mapped by OSM.
// Register solid interiors too. A perimeter fence alone lets a restored
// location or a return-path search occupy a hollow, inaccessible interior.
export function cornerCut(ring){
  const [x,z]=ring[1]
  return [ring[0],ring[2]].map(([a,b])=>{
    const fraction=1.45/Math.hypot(a-x,b-z)
    return [x+(a-x)*fraction,z+(b-z)*fraction]
  })
}
const buildings=district.blocks.filter(([id])=>id!==CASA).map(([id,,,ring])=>{
  if(id===REGINA)return republicEastPlan(exterior(id,ring)).perimeter
  if(id===COURTS)return courtFront(ring)
  if(id===404358689)return ring.map(([x,z])=>[x,z>-8?z-3.94:z])
  if(id===31233185||id===198197956)return ring.slice(0,4)
  if(id===730430040)return [ring[0],...cornerCut(ring),...ring.slice(2)]
  return exterior(id,ring)
})
export const roamBlocks=[
  ...buildings,libraryRear,
  // The cloister garden has no public entrance from the street.
  rect(686,-53,714,-10),rect(707,-50,725,-27),
  ...streetWalls.map(([ring])=>ring),
  // Theatre, two glazed lobbies and the low overhangs behind Parliament.
  rect(125.48,7.95,159.32,68.36), rect(59.46,15.61,67.68,23.83),
  rect(61.4,23.79,81.6,46.84),rect(95.4,21.09,114,39.84),
  rect(58.86,31.45,84.14,48.54),rect(92.86,33.45,116.54,41.54),
  [[65.8,74.6],[59.7,112.5],[92.9,133.4],[110.4,125.1],[127.9,114.7],[104.2,56]],
  // Castille and its rear elevation, the two basins, and the service
  // enclosures beside the Barrakka gateway. Leave both galleries open.
  rect(151.85,118.17,205.5,170.21),rect(146.1,137.24,152.55,151.36),
  basin(126.96,142.42,2.98),basin(163.1,263.7,4.67),
  rect(140.3,213.9,158.05,216.96),rect(134.3,234.75,141,235.1),rect(159,236.8,166.98,237.85),
  rect(169.94,236.8,176.85,237.85),
  // Sealed light wells. These are voids between adjoining parcels with no
  // street entrance, so they must never be offered as saved spawn points.
  rect(198.2,33.6,202.5,36.6),rect(203,30.8,215,33.1),rect(189.6,33.9,193,39.5),
  rect(190.5,21,196.1,28.2),rect(174.7,17,181.6,28.4),rect(207.3,39.4,211.6,45.4),
  rect(206.8,73,229.9,93),
  // The smaller return façades at St Lucia Street
  // are part of the rendered Republic vista, outside the OSM house rings.
  rect(460.98,-41.42,465.63,-32.12)
]

// Shortened street centre lines for labels only. They are never used as
// navigation rails, even on the narrowest alleys.
export const sideStreets=[
  ['Republic Street','Triq ir-Repubblika',[[40,.8],[49.7,1.6],[120.2,0],[164.5,2.6],[242.4,3.5],[343.3,3.1],[427.64,1.23],[474.77,-.39],[485.21,-.56],[511.8,-.86],[598.47,-.92],[680.4,-1.5],[742.6,-1.1],[751,-1.24]]],
  ['Ordnance Street','Triq l-Ordinanza',[[121.1,73.1],[120.2,0],[118.9,-56.7],[118.5,-94.6],[120.2,-101.6],[126.8,-107.1]]],
  ['South Street','Triq in-Nofsinhar',[[164.7,-116],[164.5,2.6],[163.1,60.7],[162.2,72.6],[158.2,98.4],[154.9,105.5]]],
  ['Melita Street','Triq Melita',[[241.4,-116],[243.1,-59.7],[242.4,3.5],[244.4,58.8],[246,110.6],[246,174.8],[244.9,233]]],
  ['St John Street','Triq San Ġwann',[[342.3,-93],[343.3,3.1],[343.9,59],[343.3,109.9],[344.1,173.4]]],
  ['St Lucia Street','Triq Santa Luċija',[[426.7,-93],[426.1,-61],[427.6,1.2],[428.3,54.5],[427.7,108.9],[429.4,169.5]]],
  ['Old Bakery Street','Triq l-Ifran',[[126.8,-107.1],[164.7,-106.6],[241.4,-105.6],[316,-106.3]]],
  ['Strait Street','Triq id-Dejqa',[[118.9,-56.7],[164.7,-57],[243.1,-59.7],[342.3,-60.6],[426.09,-60.99],[511.59,-61.27],[598.32,-61.61],[678.2,-61.6],[740.7,-63.4],[751,-63.51]]],
  ['St Zachary Street','Triq San Żakkarija',[[163.1,60.7],[189.5,61],[244.4,58.8],[343.9,59]]],
  ['Victory Street','Triq il-Vittorja',[[121.1,73.1],[162.2,72.6]]],
  ['Merchants Street','Triq il-Merkanti',[[151.1,113.1],[246,110.6],[343.3,109.9],[427.71,108.92],[513.66,107.83],[557.24,108.68],[600.94,107.92],[620,107.6]]],
  ['St Paul Street','Triq San Pawl',[[119.5,182.7],[130.8,174.5],[147.2,174.6],[165.3,176.2],[246,174.8],[344.1,173.4],[436,169.4]]],
  ['Castille Street','Triq Kastilja',[[118.9,192.4],[129.1,205],[168.3,205.6],[165.3,176.2]]],
  ['St Ursula Street','Triq Sant’ Ursola',[[167.5,213.8],[181.3,225.9],[244.9,227.7],[255,227.5]]],
  ['Pope Pius V Street','Triq il-Papa Piju V',[[48.3,-84.1],[49.7,1.6],[48.3,62.9],[53.6,72.2],[48.9,122],[53.3,129.2],[61,135.4],[77.5,143.9],[91.9,159.3],[113,184.3]]],
  ['St John Cavalier Street','Triq il-Kavallier San Ġwann',[[48.3,-84.1],[62.4,-82.8],[104.1,-75.7],[118.7,-74.8]]],
  ['Carts Street','Triq il-Karrijiet',[[303.7,3.4],[302.7,-60.4]]],
  ['Old Theatre Street','Triq it-Teatru l-Antik',[[511.64,-93],[511.59,-61.27],[511.14,-35.41],[511.7,-6.18],[511.8,-.86],[512.01,3.94],[513.98,49.93],[514,55.17],[513.66,107.83],[514.1,136]]],
  ['Archbishop Street','Triq l-Arċisqof',[[598.5,-93],[598.32,-61.61],[598.47,-.92],[600.14,55],[600.94,107.92],[600.91,136]]],
  ['St Christopher Street','Triq San Kristofru',[[678.41,-93],[678.2,-61.6],[680.4,-1.5],[681.22,28]]],
  ['St Dominic Street','Triq San Duminku',[[741.36,-93],[740.7,-63.4],[742.6,-1.1],[743.05,28]]],
  ['Treasury Street','Triq it-Teżorerija',[[428.33,54.54],[472.35,54.86],[508.85,55.22],[514,55.17]]],
  ['Triq Feliċ','Valletta',[[557.24,108.68],[557.64,136]]]
].map(([name,mt,points])=>({name,mt,points}))
